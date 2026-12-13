window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "gforms_ee_emag_dc",
  "title": "G-Forms EE Terms — Current, Emag, Batteries & DC Machines (Verified Practice)",
  "shortTitle": "G-Forms EE Pt 1",
  "subject": "EE Professional Subjects",
  "weekTag": "G-Forms · EE Terms Pt 1",
  "recommendedMinutes": 120,
  "description": "177 independently verified practice questions (172 Concept/Twist + 5 Computation) curated from Telegram community Google Forms (GF-EE-01 to GF-EE-11) covering Current Electricity, Magnetism & Electromagnetism, Electromagnetic Induction, Electrostatics, Electrolysis & Storage Batteries, DC Generators, and DC Motors (31 defective, ambiguous, or near-duplicate source candidates quarantined). Practice only — never an official PRC licensure exam paper.",
  "codes": {
    "G-Forms Past Boards & Terms": "GF-EE 01–11"
  },
  "questions": [
    {
      "id": "gfee1-001",
      "number": 1,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Minimum Circuit Requirements",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "What are the minimum requirements to cause the flow of current?",
      "choices": [
        "A voltage source, a switch, and a resistor",
        "A voltage source, a conductor, and an insulator",
        "A voltage source and a conductor",
        "A voltage source, an ammeter, a conductor, and an insulator"
      ],
      "answerIndex": 2,
      "solution": "To push electric charges around a loop, you only need two things: a voltage source (electromotive force) to create potential difference and a closed conducting path (conductor) for charge to move through. Choice A adds a switch and resistor, which control or limit current rather than being minimum requirements; Choice B includes an insulator, which is useful for safety but is not required for current to flow; Choice D adds an ammeter and an insulator, which measure or isolate current rather than causing it to flow.",
      "calculatorTip": "Think of a simple loop: driving pressure (voltage source) plus a closed path (conductor) is sufficient for $I = V/R$.",
      "trap": "Practical circuits use switches, insulation, and meters for safety and control, but the bare physical minimum to produce current is just a source and a closed conductor."
    },
    {
      "id": "gfee1-002",
      "number": 2,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Conductor vs Ceramic Insulators",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Out of the following, select the best conductor of electricity.",
      "choices": [
        "China clay",
        "Graphite",
        "Porcelain",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "Among the listed materials, graphite is the only electrical conductor—its layered carbon structure contains delocalized electrons that move easily, which is why graphite is used in motor brushes, dry-cell electrodes, and arc-furnace electrodes. Choice A is a ceramic clay (kaolin) used as an electrical insulator; Choice C is a vitrified ceramic insulator used on high-voltage line insulators and bushings; Choice D misses that graphite is a genuine conductor and the clear best choice among the listed options.",
      "calculatorTip": "Compare the listed candidates directly: graphite conducts ($\\sigma \\sim 10^4\\text{–}10^5\\text{ S/m}$), while ceramics like porcelain and china clay insulate.",
      "trap": "Do not pick 'None of these' just because silver or copper is absent—the stem specifically asks for the best conductor 'out of the following'."
    },
    {
      "id": "gfee1-003",
      "number": 3,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Definition of Resistance",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Which of the following statements is correct?",
      "choices": [
        "Resistance does not play an important role in electrical engineering.",
        "The resistance of a wire does not depend upon its material.",
        "The resistance of a conductor is the hindrance by which the conductor opposes the flow of current.",
        "The resistance of most materials is independent of temperature."
      ],
      "answerIndex": 2,
      "solution": "By definition, electrical resistance $R = V/I$ measures how strongly a conductor opposes (hinders) the steady flow of electric current. Choice A is false because resistance governs losses, voltage drop, heating, and current limiting across all circuits; Choice B is false because $R = \\rho L / A$ depends directly on the material's resistivity $\\rho$; Choice D is false because almost all real conductors and semiconductors change resistance with temperature.",
      "calculatorTip": "Check every property against $R = \\rho(T)\\frac{L}{A}$: resistance depends on material $\\rho$, temperature $T$, length $L$, and area $A$.",
      "trap": "Only special precision alloys like manganin have near-zero temperature variation; ordinary conductors vary strongly with temperature."
    },
    {
      "id": "gfee1-004",
      "number": 4,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Resistance Geometry Scaling",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Resistance of a conductor increases when:",
      "choices": [
        "both length and area increase",
        "its length increases",
        "its cross-sectional area increases",
        "specific resistance is kept constant"
      ],
      "answerIndex": 1,
      "solution": "From $R = \\rho L / A$, resistance is directly proportional to length $L$. Making a wire longer forces current to travel through more resistive material, increasing $R$. Choice A is indeterminate because $R$ rises, drops, or stays unchanged depending on whether $L/A$ grows or shrinks; Choice C decreases resistance because a wider cross-section $A$ gives current more room to flow; Choice D does not by itself change resistance unless length or area also changes.",
      "calculatorTip": "Use $R = \\rho \\frac{L}{A}$: longer $L$ raises $R$; larger area $A$ lowers $R$.",
      "trap": "Increasing both $L$ and $A$ together does not guarantee higher $R$—if $A$ doubles while $L$ increases by only $10\\%$, resistance actually drops."
    },
    {
      "id": "gfee1-005",
      "number": 5,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Intrinsic Nature of Resistivity",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "At a given (constant) temperature, the specific resistance $\\rho$ depends upon:",
      "choices": [
        "the area of cross-section of the conductor",
        "the nature of the material of the conductor only",
        "the area of cross-section and the length of the conductor",
        "the material of the conductor, its area of cross-section, and its length"
      ],
      "answerIndex": 1,
      "solution": "Specific resistance (resistivity $\\rho$) is an intrinsic property of a material (at a fixed temperature). Cutting a copper wire longer or thicker changes its resistance $R$, never the resistivity $\\rho$ of copper itself. Choice A lists cross-sectional area, which affects $R$ rather than $\\rho$; Choice C lists geometric dimensions ($A$ and $L$) that affect resistance $R$ but not intrinsic resistivity $\\rho$; Choice D wrongly mixes geometric factors ($A$ and $L$) into an intrinsic material constant.",
      "calculatorTip": "Distinguish $R$ (extrinsic: depends on $\\rho, L, A$) from $\\rho$ (intrinsic: depends on material and temperature, not shape).",
      "trap": "Students often read $\\rho = RA/L$ and think $\\rho$ depends on $A$ and $L$—in reality $R$ adjusts proportionally so $\\rho$ stays constant for the same material."
    },
    {
      "id": "gfee1-006",
      "number": 6,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "SI Definition of Resistivity",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The specific resistance $\\rho$ is defined as the:",
      "choices": [
        "resistance of any conductor at $25^\\circ\\text{C}$",
        "resistance of a conductor which has a length of $1\\text{ m}$ and cross-section of $1\\text{ cm}^2$ at $20^\\circ\\text{C}$",
        "resistance of any conductor at $20^\\circ\\text{C}$",
        "resistance of a conductor which has a length of $1\\text{ m}$ and cross-section of $1\\text{ m}^2$ at $20^\\circ\\text{C}$"
      ],
      "answerIndex": 3,
      "solution": "Setting $L = 1\\text{ m}$ and $A = 1\\text{ m}^2$ in $R = \\rho L / A$ makes $R = \\rho$ numerically in SI units ($\\Omega\\cdot\\text{m}$), conventionally referenced to room temperature ($20^\\circ\\text{C}$). Choice A omits the unit dimensions ($1\\text{ m}$ length and $1\\text{ m}^2$ area) needed to separate $\\rho$ from $R$; Choice B mixes meters and square centimeters ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$), which does not yield standard SI resistivity; Choice C likewise omits the unit cube geometry, describing ordinary resistance instead of resistivity.",
      "calculatorTip": "Check unit consistency: $\\rho = R \\frac{A}{L}$ has units $\\Omega \\cdot \\frac{\\text{m}^2}{\\text{m}} = \\Omega\\cdot\\text{m}$.",
      "trap": "Watch the area unit closely—$1\\text{ m}$ by $1\\text{ cm}^2$ is off by a factor of $10{,}000$ from the SI unit-cube definition."
    },
    {
      "id": "gfee1-007",
      "number": 7,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "PTC of Metallic Conductors",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The resistance of a pure metallic conductor, when its temperature is increased:",
      "choices": [
        "decreases",
        "remains constant",
        "drops to zero",
        "increases"
      ],
      "answerIndex": 3,
      "solution": "Pure metallic conductors (such as copper and aluminum) have a positive temperature coefficient of resistance ($\\alpha > 0$). Higher temperature makes lattice atoms vibrate more vigorously, scattering conduction electrons more often and increasing resistance according to $R_t = R_0(1 + \\alpha_0 t)$. Choice A describes semiconductors, electrolytes, and carbon (negative temperature coefficient), not pure metallic conductors; Choice B is false for real metallic conductors, whose resistance rises noticeably as they heat up; Choice C is false—heating increases scattering rather than eliminating resistance (zero resistance occurs only in superconductors cooled below their critical temperature).",
      "calculatorTip": "Pure metals: $\\alpha > 0$ (hotter $\\implies$ higher $R$). Semiconductors, carbon, and electrolytes: $\\alpha < 0$ (hotter $\\implies$ lower $R$).",
      "trap": "Do not confuse metallic conductors with carbon or silicon—when EE questions say 'a conductor', they refer to a metallic conductor with positive $\\alpha$."
    },
    {
      "id": "gfee1-008",
      "number": 8,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Joule's Law of Heating",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "It was experimentally found by James Prescott Joule that the heat produced in a current-carrying conductor is proportional to:",
      "choices": [
        "inversely proportional to time",
        "the square of resistance",
        "the square of the current",
        "the current"
      ],
      "answerIndex": 2,
      "solution": "Joule's law states that thermal energy produced in a conductor is $Q = I^2 R t$ (in joules), which is directly proportional to the square of the current ($I^2$), the resistance ($R$), and the time ($t$). Choice A reverses the time dependence—running current longer produces proportionally more heat, not less; Choice B wrongly squares resistance instead of current (heat is linear in $R$ at fixed $I$); Choice D misses the squaring of current—doubling current quadruples heat production, not doubles it.",
      "calculatorTip": "Memorize $Q = I^2 R t$: $I$ is squared, while $R$ and $t$ enter to the first power.",
      "trap": "At fixed current $I$, heat scales with $I^2 R$—never square $R$ when using the current form of Joule's law."
    },
    {
      "id": "gfee1-009",
      "number": 9,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Mechanical Equivalent of Heat",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The value of Joule's mechanical equivalent of heat, $J$, is equal to:",
      "choices": [
        "4.2 calories per joule",
        "4.2 joules",
        "4.2 joules per calorie",
        "2.4 joules per calorie"
      ],
      "answerIndex": 2,
      "solution": "One thermochemical calorie equals $4.184\\text{ J}$ (commonly rounded to $4.2\\text{ J}$ in EE problems). Thus the conversion constant $J = W/H$ is $4.2\\text{ joules per calorie}$. Choice A inverts the unit ratio—a calorie is larger than a joule, so $1\\text{ J} \\approx 0.239\\text{ cal}$, not $4.2\\text{ cal}$; Choice B gives an energy unit (joules) instead of a conversion ratio (joules per calorie); Choice D transposes the digits of $4.2$ into $2.4$.",
      "calculatorTip": "Recall $1\\text{ kcal} = 4.184\\text{ kJ}$, so $J = 4.184\\text{ J/cal} \\approx 4.2\\text{ J/cal}$.",
      "trap": "Check the unit denominator: since $1\\text{ cal} \\approx 4.2\\text{ J}$, the value $4.2$ always carries units of $\\text{J/cal}$, never $\\text{cal/J}$."
    },
    {
      "id": "gfee1-010",
      "number": 10,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Temperature Coefficient Definition",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Temperature coefficient of a conductor is defined as the:",
      "choices": [
        "increase in resistance per degree centigrade",
        "increase in resistance per ohm per degree centigrade",
        "increase in resistance per degree absolute",
        "decrease in resistance per ohm per degree centigrade"
      ],
      "answerIndex": 1,
      "solution": "From $R_t = R_0(1 + \\alpha_0 t)$, solving gives $\\alpha_0 = \\frac{R_t - R_0}{R_0 \\cdot t}$. In plain words, $\\alpha_0$ is the fractional rise in resistance—the increase in ohms per ohm of original resistance per degree Celsius ($^\\circ\\text{C}^{-1}$). Choice A omits dividing by the original resistance ('per ohm'), which would depend on conductor size rather than material; Choice C also omits the 'per ohm' normalization needed for a dimensionless-resistance ratio per degree; Choice D uses the wrong sign—metallic conductors increase in resistance with temperature, not decrease.",
      "calculatorTip": "Units of $\\alpha$: $\\frac{\\Omega}{\\Omega \\cdot ^\\circ\\text{C}} = ^\\circ\\text{C}^{-1}$ (per ohm of initial resistance per $^\\circ\\text{C}$).",
      "trap": "Do not drop the 'per ohm' clause—without dividing by $R_0$, a $100\\,\\Omega$ coil would appear to have a $100\\times$ larger $\\alpha$ than a $1\\,\\Omega$ coil of the same copper."
    },
    {
      "id": "gfee1-011",
      "number": 11,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Useful vs Undesirable Heating",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The heating effect of current has an undesirable side effect in:",
      "choices": [
        "vacuum cleaner",
        "electric oven",
        "electric iron",
        "immersion heater"
      ],
      "answerIndex": 0,
      "solution": "A vacuum cleaner uses an electric motor to create mechanical suction, so any $I^2 R$ heat generated in its windings is wasted energy that lowers efficiency and risks insulation damage. Choice B deliberately relies on resistive $I^2 R$ heating to bake or cook food; Choice C intentionally converts electrical energy into heat to press clothes; Choice D is specifically designed to convert electrical current into heat to warm water.",
      "calculatorTip": "Ask what the appliance's desired output is: thermal appliances want $I^2 R$ heat; motor-driven appliances lose efficiency to it.",
      "trap": "Read carefully for the word 'undesirable'—three of the four choices are pure resistive heaters."
    },
    {
      "id": "gfee1-012",
      "number": 12,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "NTC Behavior of Carbon Filament",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The resistance of carbon (filament in carbon-filament lamps) when its temperature is decreased:",
      "choices": [
        "increases enormously",
        "increases",
        "decreases",
        "remains the same"
      ],
      "answerIndex": 1,
      "solution": "Carbon has a small negative temperature coefficient of resistance ($\\alpha \\approx -0.0005\\text{ }^\\circ\\text{C}^{-1}$). Therefore, when its temperature decreases, its resistance increases smoothly (about $5\\%$ per $100^\\circ\\text{C}$ drop), not enormously. Choice A exaggerates the effect—carbon's $|\\alpha| \\approx 0.0005/^\\circ\\text{C}$ gives a moderate rise rather than an enormous jump; Choice C describes a metallic filament like tungsten (positive $\\alpha$), which is opposite to carbon; Choice D ignores carbon's negative temperature coefficient of resistance.",
      "calculatorTip": "Check magnitude: with $\\alpha = -0.0005/^\\circ\\text{C}$ and $\\Delta T = -100^\\circ\\text{C}$, $R_2/R_1 = 1 + (-0.0005)(-100) = 1.05$ ($+5\\%$).",
      "trap": "Watch both direction AND magnitude: carbon rises when cooled, but 'increases enormously' is an overstatement for $\\alpha \\approx -0.0005/^\\circ\\text{C}$."
    },
    {
      "id": "gfee1-013",
      "number": 13,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Ohm's Law V-I Curve",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The curve representing Ohm's law is:",
      "choices": [
        "a hyperbola",
        "a sine function",
        "a parabola",
        "linear"
      ],
      "answerIndex": 3,
      "solution": "Ohm's law states $V = I R$ with constant resistance $R$. Plotting voltage $V$ against current $I$ produces a straight line passing through the origin—a linear graph whose slope equals $R$ (or $1/R$ if $I$ is plotted against $V$). Choice A represents an inverse relation like $I = P/V$ at constant power, not constant resistance; Choice B describes an AC waveform over time rather than a resistive $V\\text{–}I$ characteristic; Choice C represents a quadratic relation such as $P = I^2 R$, not $V = IR$.",
      "calculatorTip": "Linear $V = IR$ passes through $(0,0)$ with constant slope $dV/dI = R$.",
      "trap": "Do not confuse the $V\\text{–}I$ curve of Ohm's law (linear) with the $P\\text{–}I$ power curve (parabola)."
    },
    {
      "id": "gfee1-014",
      "number": 14,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Physical Condition of Ohm's Law",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The condition in Ohm's law is that:",
      "choices": [
        "the ratio $V/I$ should be constant",
        "current should be proportional to voltage",
        "the temperature should remain constant",
        "the temperature should vary"
      ],
      "answerIndex": 2,
      "solution": "Ohm's law states that current through a conductor is directly proportional to applied voltage provided that temperature and other physical conditions remain constant. Keeping temperature constant is the condition; constant $V/I$ is the resulting conclusion. Choice A states the result (definition of constant resistance) rather than the physical prerequisite; Choice B states the law's main conclusion rather than the condition required for it to hold; Choice D breaks Ohm's law because varying temperature alters resistivity and makes $V/I$ drift.",
      "calculatorTip": "Separate premise from conclusion: IF $T = \\text{constant}$ (condition), THEN $I \\propto V$ and $V/I = R = \\text{constant}$ (result).",
      "trap": "Many test-takers jump to '$V/I$ should be constant', missing the key word 'condition' in the question stem."
    },
    {
      "id": "gfee1-015",
      "number": 15,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Non-Ohmic Devices",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Ohm's law is applicable to:",
      "choices": [
        "rectifying devices",
        "electric arc",
        "gas discharge lamps",
        "none of these"
      ],
      "answerIndex": 3,
      "solution": "Ohm's law requires a linear, bilateral $V\\text{–}I$ relationship with constant $R$. Electric arcs (negative dynamic resistance), gas discharge lamps (nonlinear ionization curve), and rectifiers (unidirectional diode curve) are all non-ohmic, so none of them obey Ohm's law. Choice A conducts strongly in one polarity and blocks in the other, violating bilateral linearity; Choice B has a nonlinear, negative-resistance characteristic where voltage falls as current rises; Choice C exhibits nonlinear gas ionization and requires a ballast to limit runaway current.",
      "calculatorTip": "Check the two rules of ohmic elements: linear ($V/I = \\text{const}$) AND bilateral (same curve in reverse polarity).",
      "trap": "Do not assume Ohm's law applies to every electrical component—arcs, discharge lamps, and diodes are classic textbook exceptions."
    },
    {
      "id": "gfee1-016",
      "number": 16,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Detecting Electric Current",
      "sourceTag": "G-Forms · GF-EE-01 (GF-EE-01-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The presence of an electric current is made known by:",
      "choices": [
        "effects produced",
        "cracking",
        "electric shock",
        "flashing"
      ],
      "answerIndex": 0,
      "solution": "Because moving electrons inside a wire cannot be seen directly, we detect electric current through the observable physical effects it produces—namely heating, magnetic, and chemical effects (for example, deflecting a meter needle or warming a resistor). Choice B is an acoustic fault/corona noise rather than a general indicator of current; Choice C is a hazardous physiological consequence of body current, never a general or safe means of detection; Choice D occurs only during arcing or fault discharge, not during normal steady current flow.",
      "calculatorTip": "All ammeters and detectors exploit one of current's three core effects: magnetic deflection, heating, or chemical deposition.",
      "trap": "Normal safe current in a closed wire makes no flash, crack, or shock—only its physical effects reveal it."
    },
    {
      "id": "gfee1-017",
      "number": 17,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Three Effects of Current",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The presence of current is made known by the effects it produces. Three important effects are:",
      "choices": [
        "heating, magnetic, and chemical",
        "heating, electric shock, and generation",
        "generation, chemical, and electric shock",
        "heating, magnetic, and electric shock"
      ],
      "answerIndex": 0,
      "solution": "Standard electrical engineering classifies the three primary physical effects of electric current as: (1) heating effect (heaters, fuses), (2) magnetic effect (motors, relays, electromagnets), and (3) chemical effect (electroplating, battery charging). Choice B replaces the fundamental magnetic and chemical effects with electric shock and generation; Choice C replaces heating and magnetic effects with generation and electric shock; Choice D replaces the chemical effect with electric shock, which is a safety hazard rather than a core physical effect class.",
      "calculatorTip": "Remember the textbook triad: Heating ($I^2 R$), Magnetic ($\\mathbf{B}$ field), and Chemical (electrolysis).",
      "trap": "Electric shock is a biological hazard caused by current through tissue, not one of the three classical physical effects of current."
    },
    {
      "id": "gfee1-018",
      "number": 18,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Role of Applied Voltage",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Voltage applied across a circuit acts as:",
      "choices": [
        "a mass of electrons",
        "a force",
        "a component of current",
        "negative ions"
      ],
      "answerIndex": 1,
      "solution": "Voltage (electromotive force) establishes an electric field along the conductor that pushes free charges around the circuit. As a helpful analogy, it acts like electrical pressure or driving force (strictly speaking, potential difference is energy per unit charge in $\\text{J/C}$, and its spatial gradient produces the electric force $F = qE$). Choice A describes physical matter (electron mass) rather than electrical potential difference; Choice C confuses voltage (the cause) with current (the resulting flow of charge); Choice D names charge carriers in electrolytes/gases, not the driving potential across a circuit.",
      "calculatorTip": "Cause vs. effect: voltage ($V$) drives the circuit; current ($I = V/R$) is the resulting rate of charge flow.",
      "trap": "While voltage is often nicknamed electrical 'force' (EMF), remember in strict physics units that $1\\text{ V} = 1\\text{ J/C}$, not newtons."
    },
    {
      "id": "gfee1-019",
      "number": 19,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Parallel Branch Voltage",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "In a parallel circuit, the potential difference across each resistance:",
      "choices": [
        "is always constant",
        "is sometimes constant",
        "varies from branch to branch",
        "is different from the applied voltage"
      ],
      "answerIndex": 0,
      "solution": "All parallel branches connect directly across the same pair of nodes, so every parallel resistor experiences the exact same potential difference—equal to the applied source voltage (constant across all branches). Choice B incorrectly implies the equality holds only sometimes rather than always in an ideal parallel connection; Choice C describes voltage drops across unequal resistors in a series circuit, not a parallel circuit; Choice D violates KVL around each parallel branch loop, which forces $V_{\\text{branch}} = V_{\\text{supply}}$.",
      "calculatorTip": "Parallel = same voltage across every branch, currents add ($I_T = I_1 + I_2 + \\dots$). Series = same current, voltages add.",
      "trap": "Never split source voltage across parallel branches—current divides in parallel, while voltage divides in series."
    },
    {
      "id": "gfee1-020",
      "number": 20,
      "subtopic": "Current Electricity",
      "category": "Computation",
      "twistType": "Parallel Current Ratio",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Resistances $R_1$ and $R_2$ are connected in parallel. The ratio of their resistances $R_1 : R_2$ is $4 : 1$. The ratio of their currents $I_1 : I_2$ will be equal to:",
      "choices": [
        "$4 : 4$",
        "$1 : 4$",
        "$4 : 1$",
        "$1 : 1$"
      ],
      "answerIndex": 1,
      "solution": "Because parallel branches share the same voltage $V$, branch current is inversely proportional to resistance ($I = V/R$). Therefore, $\\frac{I_1}{I_2} = \\frac{V/R_1}{V/R_2} = \\frac{R_2}{R_1} = \\frac{1}{4}$, giving $1 : 4$. Choice A reduces to $1 : 1$ and ignores the $4 : 1$ resistance ratio; Choice C uses direct proportionality instead of inverse proportionality, wrongly assigning more current to the larger resistor; Choice D would hold only if both resistances were equal ($R_1 = R_2$).",
      "calculatorTip": "In parallel, current takes the easier path: $\\frac{I_1}{I_2} = \\frac{R_2}{R_1}$ (simply invert the resistance ratio).",
      "trap": "Do not copy the $4 : 1$ ratio directly—the larger resistor ($R_1$) always receives the smaller share of parallel current."
    },
    {
      "id": "gfee1-021",
      "number": 21,
      "subtopic": "Current Electricity",
      "category": "Computation",
      "twistType": "Parallel Unknown Resistor",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "A resistance of $4\\,\\Omega$ is connected across a $100\\text{ V}$ supply. When another resistor $R$ is connected in parallel with the $4\\,\\Omega$ resistor, the total current taken from the supply is $50\\text{ A}$. The value of resistance $R$ is:",
      "choices": [
        "$3\\,\\Omega$",
        "$5\\,\\Omega$",
        "$4\\,\\Omega$",
        "$2\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "The $4\\,\\Omega$ branch draws $I_1 = \\frac{100\\text{ V}}{4\\,\\Omega} = 25\\text{ A}$. Since total supply current is $50\\text{ A}$, the parallel resistor $R$ must carry $I_R = 50 - 25 = 25\\text{ A}$ across the same $100\\text{ V}$. Hence $R = \\frac{100\\text{ V}}{25\\text{ A}} = 4\\,\\Omega$. Choice A would draw $33.3\\text{ A}$ and raise total current to $58.3\\text{ A}$; Choice B would draw $20\\text{ A}$ and produce only $45\\text{ A}$ total current; Choice D gives the total equivalent resistance $R_{\\text{eq}} = 100/50 = 2\\,\\Omega$ instead of the unknown branch resistor $R$.",
      "calculatorTip": "Fast shortcut: $R_{\\text{eq}} = V/I_T = 100/50 = 2\\,\\Omega$. Two identical $4\\,\\Omega$ resistors in parallel halve to $2\\,\\Omega$, so $R = 4\\,\\Omega$ immediately.",
      "trap": "Stopping at $R_{\\text{eq}} = 100/50 = 2\\,\\Omega$ is the classic trap—$2\\,\\Omega$ is the combined parallel resistance, not the added branch $R$."
    },
    {
      "id": "gfee1-022",
      "number": 22,
      "subtopic": "Current Electricity",
      "category": "Computation",
      "twistType": "Quadratic Voltage-Power Drop",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The voltage applied across an electric press is reduced by $50\\%$. The power consumed by the press will be reduced by:",
      "choices": [
        "$75\\%$",
        "$25\\%$",
        "$50\\%$",
        "$60\\%$"
      ],
      "answerIndex": 0,
      "solution": "For a fixed heating-element resistance $R$, power varies as the square of voltage: $P = V^2/R$. Reducing voltage by $50\\%$ leaves $V_2 = 0.5 V_1$, so the new power is $P_2 = (0.5)^2 P_1 = 0.25 P_1$ ($25\\%$ of original). Thus power is reduced by $100\\% - 25\\% = 75\\%$. Choice B is the remaining power ($25\\%$ of original), not the percentage reduction; Choice C wrongly assumes power drops linearly with voltage instead of with $V^2$; Choice D does not match the quadratic scaling $(0.5)^2 = 0.25$.",
      "calculatorTip": "Check wording carefully: 'becomes' = $(V_2/V_1)^2 = 25\\%$; 'reduced by' = $1 - (V_2/V_1)^2 = 75\\%$.",
      "trap": "The #1 mistake is picking $25\\%$—always check whether the prompt asks for the new value ($25\\%$) or the reduction ($75\\%$)."
    },
    {
      "id": "gfee1-023",
      "number": 23,
      "subtopic": "Current Electricity",
      "category": "Computation",
      "twistType": "Parallel Branch Current Ratio",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Two electric presses are connected in parallel. The resistance of the first press is $100\\,\\Omega$ and that of the second is $300\\,\\Omega$. The total current taken by both presses is $4\\text{ A}$. The ratio of current taken by the first to the second will be equal to:",
      "choices": [
        "$2 : 3$",
        "$3 : 1$",
        "$1.2 : 3$",
        "$1 : 3$"
      ],
      "answerIndex": 1,
      "solution": "In parallel, both presses share the same voltage, so currents divide inversely with resistance: $\\frac{I_1}{I_2} = \\frac{R_2}{R_1} = \\frac{300\\,\\Omega}{100\\,\\Omega} = 3 : 1$ (explicitly, $I_1 = 3\\text{ A}$ and $I_2 = 1\\text{ A}$, summing to $4\\text{ A}$). Choice A does not match the inverse resistance ratio $300/100$; Choice C is an arbitrary decimal ratio unrelated to $300 : 100$; Choice D inverts the ratio by writing $R_1 : R_2$ instead of $R_2 : R_1$.",
      "calculatorTip": "Current ratio in parallel equals inverse resistance ratio: $I_1 : I_2 = R_2 : R_1 = 300 : 100 = 3 : 1$ (notice the $4\\text{ A}$ total is extra check data: $3\\text{ A} + 1\\text{ A} = 4\\text{ A}$).",
      "trap": "Remember the smaller resistor ($100\\,\\Omega$) draws the larger current ($3\\text{ A}$), so 'first : second' is $3 : 1$, not $1 : 3$."
    },
    {
      "id": "gfee1-024",
      "number": 24,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Series Power Ranking",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Four resistances $R_1$, $R_2$, $R_3$, and $R_4$ are connected in series across a $220\\text{ V}$ supply such that $R_1 > R_2 > R_3 > R_4$. The least power consumption will be in:",
      "choices": [
        "resistor $R_4$",
        "resistor $R_2$",
        "resistor $R_1$",
        "resistor $R_3$"
      ],
      "answerIndex": 0,
      "solution": "In a series circuit, the exact same current $I$ flows through every resistor. Using $P = I^2 R$, power dissipated is directly proportional to resistance $R$, so the smallest resistor ($R_4$) consumes the least power. Choice B is larger than both $R_3$ and $R_4$, so it cannot have the least power consumption; Choice C is the largest resistor and therefore consumes the greatest power in series ($I^2 R_1$); Choice D is larger than $R_4$, so it dissipates more power than $R_4$.",
      "calculatorTip": "Series (same $I$) $\\implies$ use $P = I^2 R \\propto R$ (smallest $R$ = least power). Parallel (same $V$) $\\implies$ use $P = V^2/R \\propto 1/R$ (largest $R$ = least power).",
      "trap": "Do not apply the parallel formula $P = V^2/R$ with the full $220\\text{ V}$ to a series resistor—each resistor drops only a fraction of $220\\text{ V}$."
    },
    {
      "id": "gfee1-025",
      "number": 25,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Parallel Conductance Addition",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Three elements having conductances $G_1$, $G_2$, and $G_3$ are connected in parallel. Their combined conductance will be:",
      "choices": [
        "$G_1 + G_2 + G_3$",
        "$G_1 + G_1 + G_1$",
        "$G + G + G$",
        "$G_3 + G_3 + G_3$"
      ],
      "answerIndex": 0,
      "solution": "Conductance is the reciprocal of resistance ($G = 1/R$). In parallel, $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$, which directly becomes $G_{\\text{eq}} = G_1 + G_2 + G_3$. Choice B triples $G_1$ while ignoring $G_2$ and $G_3$; Choice C assumes three identical unspecified conductances $G$ instead of distinct $G_1, G_2, G_3$; Choice D triples $G_3$ while ignoring $G_1$ and $G_2$.",
      "calculatorTip": "Resistances add in series; conductances ($G = 1/R$) add in parallel.",
      "trap": "Never take reciprocals of conductances when combining parallel branches—conductance already is the reciprocal of resistance."
    },
    {
      "id": "gfee1-026",
      "number": 26,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Heater Coil vs Supply Wire",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "When current flows through a heater coil it glows, whereas the supply wiring does not glow because:",
      "choices": [
        "supply wiring is covered with an insulation layer",
        "current through the supply line flows at a slower speed",
        "supply wires are made of superior material",
        "the resistance of the heater coil is much greater than that of the supply wires"
      ],
      "answerIndex": 3,
      "solution": "The supply wiring and the heater coil are in series, so they carry the exact same current $I$. By $P = I^2 R$, the high-resistance nichrome heater coil generates intense heat and glows red-hot, while low-resistance copper supply wires dissipate negligible heat. Choice A is false—insulation traps heat rather than preventing a wire from glowing if it had high $I^2 R$ loss; Choice B is physically wrong because the same series current passes through both wires and heater coil; Choice C is vague and imprecise—what physically governs the heating difference is the lower electrical resistance.",
      "calculatorTip": "Same series $I \\implies P_{\\text{coil}}/P_{\\text{wire}} = R_{\\text{coil}}/R_{\\text{wire}} \\gg 1$.",
      "trap": "Remember that series elements always carry the same current; the huge temperature contrast comes purely from $R_{\\text{coil}} \\gg R_{\\text{wire}}$."
    },
    {
      "id": "gfee1-027",
      "number": 27,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Power Circuit Resistors",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "Resistors commonly used in power circuits are:",
      "choices": [
        "wire-wound resistors",
        "carbon resistors",
        "etched circuit resistors",
        "deposited metal resistors"
      ],
      "answerIndex": 0,
      "solution": "Wire-wound resistors are built by winding resistive alloy wire (such as nichrome or manganin) onto a heat-resistant ceramic core, allowing them to safely dissipate tens to hundreds of watts in power circuits. Choice B refers to low-wattage ($\\frac{1}{8}\\text{ W}$ to $2\\text{ W}$) components used in small-signal electronics; Choice C refers to miniature low-power printed/PCB resistors unsuitable for high-power dissipation; Choice D refers to precision low-power film resistors designed for accuracy rather than heavy wattage.",
      "calculatorTip": "Match resistor type to job: high power $\\to$ wire-wound; low-cost signal $\\to$ carbon; tight tolerance $\\to$ metal film.",
      "trap": "Carbon and metal-film resistors overheat and fail in high-wattage power circuits—wire-wound ceramic-core units are built for heavy thermal load."
    },
    {
      "id": "gfee1-028",
      "number": 28,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Historical International Ohm",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The international ohm is defined in terms of the resistance of:",
      "choices": [
        "a cube of copper",
        "a cube of carbon",
        "a unit length of metal wire",
        "a column of mercury"
      ],
      "answerIndex": 3,
      "solution": "Historically (1908 London International Conference), the International Ohm was defined as the resistance to an unvarying current offered by a uniform column of pure mercury at $0^\\circ\\text{C}$, $106.300\\text{ cm}$ long and $14.4521\\text{ g}$ in mass. Choice A is not the historical standard; pure liquid mercury was chosen because it could be purified and cast without work-hardening defects; Choice B was never used as the international ohm standard because carbon's resistivity varies strongly with form and density; Choice C is unspecified in both material and cross-sectional area, so it cannot define a reproducible standard.",
      "calculatorTip": "Key historical anchor: International Ohm $\\to$ $106.3\\text{ cm}$ mercury column at $0^\\circ\\text{C}$ (superseded in 1948 by the absolute SI ohm).",
      "trap": "Do not confuse copper (used for the IACS conductivity standard) with mercury (used to define the historical International Ohm)."
    },
    {
      "id": "gfee1-029",
      "number": 29,
      "subtopic": "Current Electricity",
      "category": "Concept/Twist",
      "twistType": "Factors Affecting Fuse Capacity",
      "sourceTag": "G-Forms · GF-EE-02 (GF-EE-02-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Current Electricity"
      ],
      "prompt": "The current-carrying capacity of a fuse material depends on its:",
      "choices": [
        "length",
        "material",
        "cross-sectional area",
        "all of these"
      ],
      "answerIndex": 3,
      "solution": "A fuse wire's fusing current depends on its material (resistivity and melting point via Preece's constant $k$), its cross-sectional area/diameter ($I \\propto d^{3/2}$ for long wires), and its length (shorter fuse wires conduct heat rapidly to the end terminals, raising the current needed to melt them). Choice A is only one contributing factor (terminal end-cooling effect on short links); Choice B sets melting point and resistivity ($k$) but cannot determine capacity without area and length; Choice C is essential ($d^{3/2}$ scaling) but incomplete without material and length.",
      "calculatorTip": "Preece's law $I_f = k d^{3/2}$ covers material ($k$) and area ($d$), while practical fuse design also accounts for length (end-cooling) and enclosure.",
      "trap": "Do not ignore length—although Preece's ideal equation omits $L$, short fuse elements lose significant heat to the terminals, raising their fusing current."
    },
    {
      "id": "gfee1-030",
      "number": 30,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Natural Magnet Identification",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "A natural magnet is called:",
      "choices": [
        "magnetism",
        "lodestone",
        "soft iron",
        "steel"
      ],
      "answerIndex": 1,
      "solution": "Lodestone is naturally magnetized magnetite ore ($\\text{Fe}_3\\text{O}_4$), the only common mineral found in nature already acting as a permanent magnet. Choice A is the physical phenomenon itself, not a natural magnetic rock; Choice C is a refined soft magnetic material used for temporary electromagnet cores; Choice D is a manufactured iron-carbon alloy used for artificial magnets, not a natural magnet.",
      "calculatorTip": "Natural magnet = lodestone (magnetite, $\\text{Fe}_3\\text{O}_4$); artificial magnets = steel, Alnico, ferrite, NdFeB.",
      "trap": "Do not confuse a material that can be magnetized (steel or soft iron) with a rock found naturally magnetized (lodestone)."
    },
    {
      "id": "gfee1-031",
      "number": 31,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Ferromagnetic Materials",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "A magnet is able to attract:",
      "choices": [
        "iron, copper, and nickel",
        "nickel, cobalt, and steel",
        "iron, aluminum, and brass",
        "iron, cobalt, and zinc"
      ],
      "answerIndex": 1,
      "solution": "Strong magnetic attraction occurs in ferromagnetic materials: iron (and steel, an iron alloy), nickel, and cobalt. Only the triad nickel, cobalt, and steel consists entirely of ferromagnetic metals. Choice A includes copper, which is diamagnetic and not attracted by a magnet; Choice C includes aluminum (paramagnetic) and brass (diamagnetic), which magnets do not noticeably attract; Choice D includes zinc, which is diamagnetic and weakly repelled by a magnet.",
      "calculatorTip": "Memorize the Big 3 ferromagnetic elements: Iron ($\\text{Fe}$, plus steel), Nickel ($\\text{Ni}$), and Cobalt ($\\text{Co}$).",
      "trap": "Read every item in each triplet—the distractors pair real ferromagnetic metals with non-ferromagnetic metals like copper, zinc, brass, or aluminum."
    },
    {
      "id": "gfee1-032",
      "number": 32,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "External Magnetic Flux Direction",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Externally, magnetic lines of force travel:",
      "choices": [
        "north to south",
        "south to north",
        "negative to positive",
        "in both directions"
      ],
      "answerIndex": 0,
      "solution": "By convention, magnetic flux lines form continuous closed loops that emerge from the North pole, travel externally through space to the South pole, and return internally from South back to North. Choice B describes the return path inside the magnet, not externally; Choice C uses electric charge polarity terminology rather than magnetic poles; Choice D is false because magnetic field lines have a single defined vector direction at every point.",
      "calculatorTip": "Outside the magnet: $\\text{N} \\to \\text{S}$ (just like a compass north needle points). Inside the magnet: $\\text{S} \\to \\text{N}$.",
      "trap": "Watch the first word 'Externally'—if the stem said 'Internally', the answer would flip to South to North."
    },
    {
      "id": "gfee1-033",
      "number": 33,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Magnetic Shielding Material",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "A material commonly used for shielding or screening magnetism is:",
      "choices": [
        "soft iron",
        "brass",
        "aluminum",
        "copper"
      ],
      "answerIndex": 0,
      "solution": "Magnetic fields cannot be 'blocked' by an insulator; instead, magnetic shielding works by surrounding the sensitive space with a high-permeability, low-reluctance material like soft iron (or Mu-metal), which diverts flux lines through the shield wall and away from the interior. Choice B is non-magnetic ($\\mu_r \\approx 1$), so static magnetic flux passes straight through it; Choice C has $\\mu_r \\approx 1$ and cannot divert low-frequency or static magnetic flux; Choice D is diamagnetic ($\\mu_r \\approx 1$) and shields high-frequency electric/RF fields, not static magnetic fields.",
      "calculatorTip": "Magnetic shielding = low-reluctance flux bypass path $\\implies$ needs high permeability $\\mu_r$ (soft iron, silicon steel, Mu-metal).",
      "trap": "Do not confuse electrostatic shielding (any conductor like copper/aluminum works) with static magnetic shielding (requires high-$\\mu_r$ ferromagnetic material)."
    },
    {
      "id": "gfee1-034",
      "number": 34,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Residual Magnetism Definition",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "The magnetism that remains in a magnet after the magnetizing force has been removed is called:",
      "choices": [
        "saturation",
        "permeability",
        "residual",
        "induction"
      ],
      "answerIndex": 2,
      "solution": "When the external magnetizing field $H$ drops back to zero on a ferromagnetic hysteresis loop, the flux density left behind ($B_r$) is called residual magnetism (or remanence). Choice A is the upper limit where almost all magnetic domains are aligned and $B$ stops rising steeply with $H$; Choice B measures how easily a material conducts magnetic flux ($\\mu = B/H$), not leftover magnetization; Choice D refers to inducing magnetism or EMF, not the retained magnetization at $H = 0$.",
      "calculatorTip": "On the $B\\text{–}H$ hysteresis loop: $B$-intercept at $H = 0$ is residual magnetism ($B_r$); $H$-intercept at $B = 0$ is coercivity ($H_c$).",
      "trap": "Residual magnetism is essential for self-excited DC generators to start building up voltage from zero."
    },
    {
      "id": "gfee1-035",
      "number": 35,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Magnetic Induction",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Iron becomes magnetized by induction when it is:",
      "choices": [
        "heated",
        "suspended east and west",
        "treated with some chemicals",
        "placed near one end of a magnet"
      ],
      "answerIndex": 3,
      "solution": "Placing unmagnetized iron inside the magnetic field near a magnet's pole aligns its internal magnetic domains temporarily, magnetizing the iron by magnetic induction without even needing physical contact. Choice A actually destroys magnetization—heating past the Curie temperature randomizes magnetic domains; Choice B aligns iron perpendicular to Earth's north-south magnetic field, preventing geomagnetic induction; Choice C causes chemical reactions or corrosion, not magnetic domain alignment.",
      "calculatorTip": "Magnetic induction induces the opposite pole on the near end of the iron piece, which is why magnets attract unmagnetized iron.",
      "trap": "Heating demagnetizes ferromagnetic materials (especially above the Curie temperature); it never magnetizes them."
    },
    {
      "id": "gfee1-036",
      "number": 36,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Magnetic Flux Terminology",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Magnetic lines of force are called:",
      "choices": [
        "flux",
        "current",
        "hysteresis",
        "magnetomotive force"
      ],
      "answerIndex": 0,
      "solution": "The total collection of magnetic lines of force passing through a region or core is called magnetic flux ($\\Phi$), measured in webers ($\\text{Wb}$). Choice B is the flow of electric charge in an electric circuit, not magnetic lines of force; Choice C is the lagging of flux density $B$ behind magnetizing force $H$ in ferromagnetic cores; Choice D is the magnetic driving force ($\\mathcal{F} = NI$) that produces flux, not the lines themselves.",
      "calculatorTip": "Magnetic circuit dictionary: $\\text{MMF} = NI$ (cause), $\\text{flux } \\Phi$ (lines of force), $\\text{reluctance } \\mathcal{R}$ (opposition).",
      "trap": "Do not confuse the cause (magnetomotive force) with the resulting field lines (magnetic flux)."
    },
    {
      "id": "gfee1-037",
      "number": 37,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Inverse-Square Magnetic Pole Force",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "The force between two magnetic poles varies with the distance between them. The variation is:",
      "choices": [
        "in inverse proportion to the distance",
        "in direct proportion to the distance",
        "in inverse proportion to the square of the distance",
        "in direct proportion to the square of the distance"
      ],
      "answerIndex": 2,
      "solution": "By Coulomb's inverse-square law for magnetic poles, $F = \\frac{m_1 m_2}{4\\pi\\mu d^2}$, so the force between two poles decreases inversely with the square of the distance $d$ separating them (doubling distance cuts force to one-fourth). Choice A drops too slowly ($1/d$ instead of $1/d^2$); Choice B falsely claims force grows stronger as poles move farther apart; Choice D falsely claims force grows as $d^2$ with increasing separation.",
      "calculatorTip": "Inverse-square law: $F \\propto 1/d^2$, identical in distance scaling to electrostatic force and gravity.",
      "trap": "Note that the inverse-square law applies to isolated/long pole ends; for complete short bar magnets (dipoles) far apart, force falls off even faster ($1/d^4$)."
    },
    {
      "id": "gfee1-038",
      "number": 38,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Magnetic Potential and MMF",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "The magnetic potential in a magnetic circuit can be measured in terms of:",
      "choices": [
        "M.M.F.",
        "farads",
        "reluctance",
        "none of these"
      ],
      "answerIndex": 0,
      "solution": "Magnetic potential difference between two points in a magnetic circuit corresponds directly to magnetomotive force (M.M.F., $\\mathcal{F} = \\int \\mathbf{H}\\cdot d\\mathbf{l} = NI$), measured in ampere-turns ($\\text{At}$ or $\\text{A}$). Choice B is the SI unit of electrical capacitance, unrelated to magnetic potential; Choice C is the magnetic opposition to flux ($\\mathcal{R} = \\mathcal{F}/\\Phi$), analogous to resistance rather than potential; Choice D is incorrect because M.M.F. directly measures magnetic potential difference.",
      "calculatorTip": "Magnetic Ohm's law: $\\mathcal{F}\\text{ (MMF)} = \\Phi \\mathcal{R}$, directly paralleling $V\\text{ (EMF)} = IR$.",
      "trap": "Both M.M.F. and magnetic scalar potential drop $H l$ share the exact same unit: ampere-turns ($\\text{At}$)."
    },
    {
      "id": "gfee1-039",
      "number": 39,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Magnetic-Electric Analogy (Permeance)",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Permeance is analogous to:",
      "choices": [
        "reluctance",
        "conductance",
        "resistance",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "Permeance ($\\mathcal{P} = 1/\\mathcal{R} = \\mu A / l$) measures how easily a magnetic path permits flux, making it the exact magnetic counterpart of electrical conductance ($G = 1/R = \\sigma A / l$). Choice A is the reciprocal magnetic quantity itself ($\\mathcal{R} = 1/\\mathcal{P}$), not an electric-circuit analog; Choice C is analogous to reluctance ($\\mathcal{R}$), the reciprocal of permeance; Choice D is incorrect because conductance is the exact electric-circuit analog of permeance.",
      "calculatorTip": "Pair the reciprocals: Reluctance $\\mathcal{R} \\leftrightarrow$ Resistance $R$; Permeance $\\mathcal{P} \\leftrightarrow$ Conductance $G$; Permeability $\\mu \\leftrightarrow$ Conductivity $\\sigma$.",
      "trap": "Do not confuse permeance (analogous to conductance, depends on geometry) with permeability (analogous to conductivity, material property)."
    },
    {
      "id": "gfee1-040",
      "number": 40,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Physical Meaning of Permeability",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "The permeability of a material means:",
      "choices": [
        "the magnetization left in the iron after the exciting field has been removed",
        "the strength of a permanent magnet",
        "the strength of an electromagnet",
        "the conductivity of a material for magnetic lines of force"
      ],
      "answerIndex": 3,
      "solution": "Permeability ($\\mu = B/H$) expresses how readily a material allows magnetic lines of force (flux) to be established inside it—analogous to electrical conductivity for current. Higher $\\mu$ produces greater flux density $B$ for the same magnetizing force $H$. Choice A defines residual magnetism (retentivity/remanence), not permeability; Choice B refers to pole strength or magnetic moment of a permanent magnet, not material permeability; Choice C depends on coil ampere-turns $NI$ as well as core geometry, not permeability alone.",
      "calculatorTip": "Permeability $\\mu = B/H = \\mu_0 \\mu_r$ ($\\text{H/m}$): higher $\\mu$ means easier passage for magnetic flux.",
      "trap": "Do not mix up permeability (ease of establishing flux while $H$ is applied) with retentivity (flux left behind after $H$ is removed)."
    },
    {
      "id": "gfee1-041",
      "number": 41,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Paramagnetic Relative Permeability",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "The relative permeability of a paramagnetic substance is:",
      "choices": [
        "equal to 1",
        "slightly greater than 1",
        "slightly less than 1",
        "very much greater than 1"
      ],
      "answerIndex": 1,
      "solution": "Paramagnetic materials (such as aluminum, oxygen, and platinum) have small positive magnetic susceptibility ($\\chi_m \\approx 10^{-5}\\text{ to }10^{-3}$), so their relative permeability $\\mu_r = 1 + \\chi_m$ is slightly greater than $1$. Choice A gives the relative permeability of vacuum (free space), whereas paramagnetic materials sit slightly above $1$; Choice C describes diamagnetic materials (such as copper, bismuth, and water) where $\\chi_m < 0$; Choice D describes ferromagnetic materials (such as iron, nickel, cobalt, and silicon steel) where $\\mu_r \\gg 1$.",
      "calculatorTip": "Four benchmarks for $\\mu_r$: diamagnetic $< 1$; vacuum $= 1$; paramagnetic slightly $> 1$; ferromagnetic $\\gg 1$.",
      "trap": "Remember 'para-' means 'alongside/aiding' (slightly $> 1$), whereas 'dia-' means 'opposing' (slightly $< 1$)."
    },
    {
      "id": "gfee1-042",
      "number": 42,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Definition of Magnetization",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "The sum of the magnetic moments in unit volume of a solid is called:",
      "choices": [
        "field strength",
        "permeability",
        "magnetization",
        "susceptibility"
      ],
      "answerIndex": 2,
      "solution": "Magnetization $\\mathbf{M}$ is formally defined as the net magnetic dipole moment per unit volume of a material: $\\mathbf{M} = \\frac{\\sum \\mathbf{m}}{\\Delta V}$ (units of $\\text{A/m}$), entering $\\mathbf{B} = \\mu_0(\\mathbf{H} + \\mathbf{M})$. Choice A refers to the external magnetizing intensity $\\mathbf{H}$ produced by free currents, not the material's dipole density; Choice B is the ratio $\\mu = B/H$ relating total flux density to field intensity; Choice D is the dimensionless ratio $\\chi_m = M/H$, not the dipole moment per unit volume itself.",
      "calculatorTip": "Check units: magnetic moment $m = IA$ ($\\text{A}\\cdot\\text{m}^2$) divided by volume ($\\text{m}^3$) gives $M$ in $\\text{A/m}$.",
      "trap": "Both $\\mathbf{H}$ and $\\mathbf{M}$ have units of $\\text{A/m}$, but $\\mathbf{M}$ specifically measures the bound atomic magnetic moments per unit volume."
    },
    {
      "id": "gfee1-043",
      "number": 43,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Absence of Permanent Dipoles",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Which of the following materials does not have a permanent magnetic dipole?",
      "choices": [
        "antiferromagnetic",
        "paramagnetic",
        "diamagnetic",
        "ferrimagnetic"
      ],
      "answerIndex": 2,
      "solution": "In diamagnetic materials, electron spins and orbital motions pair up and cancel inside each atom, leaving zero permanent magnetic dipole moment. An external magnetic field only induces a tiny opposing dipole moment (Lenz-like orbital response). Choice A possesses permanent dipoles aligned antiparallel in equal opposing sublattices; Choice B possesses permanent atomic dipoles that align weakly with an external field; Choice D possesses permanent dipoles aligned antiparallel with unequal magnitudes, giving net magnetization.",
      "calculatorTip": "Only diamagnetic materials lack permanent atomic dipoles; para-, ferro-, antiferro-, and ferrimagnetic materials all have them.",
      "trap": "Do not mistake antiferromagnetic (zero net magnetization due to canceling permanent dipoles) for diamagnetic (no permanent dipoles at all)."
    },
    {
      "id": "gfee1-044",
      "number": 44,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Non-Interacting Dipoles in Paramagnets",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Interaction between neighboring magnetic dipoles is negligible in the case of a:",
      "choices": [
        "paramagnetic material",
        "antiferromagnetic material",
        "diamagnetic material",
        "ferrimagnetic material"
      ],
      "answerIndex": 0,
      "solution": "Paramagnetic materials contain permanent atomic magnetic dipoles whose mutual exchange interaction with neighboring dipoles is negligible, so each dipole responds independently to the applied field against thermal agitation (Curie's law). Choice B has strong negative exchange coupling that locks neighboring dipoles in opposite directions; Choice C does not possess permanent magnetic dipoles in the first place; Choice D has strong antiparallel exchange interaction between unequal neighboring sublattice dipoles.",
      "calculatorTip": "Dipole coupling map: none (paramagnetic) vs. strong parallel (ferromagnetic) vs. strong antiparallel (antiferro-/ferrimagnetic).",
      "trap": "Paramagnetic is the textbook case of independent permanent dipoles; diamagnetic atoms have no permanent dipoles to interact."
    },
    {
      "id": "gfee1-045",
      "number": 45,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Curie Temperature",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Each ferromagnetic material has a characteristic temperature above which its properties are quite different from those below that temperature. This temperature is called the:",
      "choices": [
        "Faraday's temperature",
        "transition temperature",
        "Curie temperature",
        "demagnetization temperature"
      ],
      "answerIndex": 2,
      "solution": "Above its Curie temperature $T_C$ (for example, $770^\\circ\\text{C}$ for iron), thermal agitation overcomes exchange coupling between domains and the ferromagnetic material loses spontaneous magnetization, becoming paramagnetic. Choice A is not a recognized magnetic temperature threshold; Choice B is a generic term (often used for superconductors' critical temperature) rather than the specific ferromagnetic threshold; Choice D is not the standard scientific name for this ferromagnetic-to-paramagnetic threshold.",
      "calculatorTip": "Remember two key magnetic temperatures: Curie temperature $T_C$ (ferromagnets/ferrimagnets) and Néel temperature $T_N$ (antiferromagnets).",
      "trap": "Below $T_C$ a ferromagnet shows hysteresis and high $\\mu_r$; above $T_C$ it turns paramagnetic, and cooling it back down restores ferromagnetism."
    },
    {
      "id": "gfee1-046",
      "number": 46,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Permanent Magnet Materials",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Which of the following materials is used for making permanent magnets?",
      "choices": [
        "Alnico V",
        "carbon steel",
        "platinum cobalt",
        "all of these"
      ],
      "answerIndex": 3,
      "solution": "Permanent magnets require magnetically hard materials with high coercivity and high retentivity. Carbon steel (classical permanent magnets), platinum-cobalt alloy (high-coercivity precision magnets), and Alnico V (aluminum-nickel-cobalt alloy with high energy product) are all established permanent-magnet materials. Choice A is a famous permanent-magnet alloy, yet carbon steel and platinum-cobalt are also used; Choice B is used for permanent magnets, but is not the only listed permanent-magnet alloy; Choice C is a real high-coercivity permanent-magnet alloy, but omitting the others makes it incomplete.",
      "calculatorTip": "Hard magnetic alloys (wide hysteresis loop, high $H_c$): carbon/tungsten steel, Alnico, Pt-Co, ceramic ferrites, SmCo, NdFeB.",
      "trap": "Do not pick only Alnico V just because it is the most famous—carbon steel and platinum-cobalt are also classic permanent-magnet alloys."
    },
    {
      "id": "gfee1-047",
      "number": 47,
      "subtopic": "Magnetism & Electromagnetism",
      "category": "Concept/Twist",
      "twistType": "Highest Permeability Alloy",
      "sourceTag": "G-Forms · GF-EE-03 (GF-EE-03-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Magnetism & Electromagnetism"
      ],
      "prompt": "Which of the following has the highest value of relative permeability $\\mu_r$?",
      "choices": [
        "supermalloy",
        "iron",
        "$4\\%\\text{ Si–Fe}$",
        "Mu-metal"
      ],
      "answerIndex": 0,
      "solution": "Supermalloy ($\\approx 79\\%\\text{ Ni}, 16\\%\\text{ Fe}, 5\\%\\text{ Mo}$, specially annealed) achieves an extraordinarily high maximum relative permeability of roughly $800{,}000\\text{ to }1{,}000{,}000$, far exceeding Mu-metal ($\\sim 100{,}000$), silicon steel ($\\sim 7{,}000\\text{–}40{,}000$), and ordinary iron ($\\sim 5{,}000$). Choice B has a typical $\\mu_r$ on the order of $1{,}000\\text{–}5{,}000$, orders of magnitude below supermalloy; Choice C is transformer silicon steel ($\\mu_r \\sim 7{,}000\\text{–}40{,}000$), chosen for low loss and high saturation rather than peak $\\mu_r$; Choice D is a very high-permeability nickel-iron shielding alloy ($\\mu_r \\sim 80{,}000\\text{–}100{,}000$), still roughly $10\\times$ lower than supermalloy.",
      "calculatorTip": "Permeability hierarchy: Supermalloy ($\\sim 10^6$) $>$ Mu-metal ($\\sim 10^5$) $>$ Silicon steel ($\\sim 10^4$) $>$ Pure iron ($\\sim 5\\times 10^3$).",
      "trap": "Mu-metal is famous for magnetic shielding, but supermalloy sits an order of magnitude higher in maximum $\\mu_r$."
    },
    {
      "id": "gfee1-048",
      "number": 48,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Negative-Stem Induction Audit",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "Which of the following statements is incorrect?",
      "choices": [
        "Whenever the flux linking a coil or circuit changes, an EMF is produced.",
        "The direction of dynamically induced EMF can be determined by Fleming's right-hand rule.",
        "The coefficient of self-inductance is proportional to the square of the number of turns on the coil.",
        "The coefficient of coupling for a tightly coupled coil pair is zero."
      ],
      "answerIndex": 3,
      "solution": "The coefficient of coupling $k = M/\\sqrt{L_1 L_2}$ ranges from $0$ (no shared flux, uncoupled) to $1$ (all flux shared, ideal tight coupling). Claiming $k = 0$ for tightly coupled coils is completely backwards, making it the incorrect statement. Choice A matches Faraday's law of electromagnetic induction ($e = -N\\,d\\Phi/dt$), so it is a valid statement; Choice B matches Fleming's right-hand rule for dynamically induced EMF direction, so it is a valid statement; Choice C matches $L = N^2 / \\mathcal{R} \\propto N^2$ for a fixed magnetic path, so it is a valid statement.",
      "calculatorTip": "Coupling scale: $k = 0$ (no coupling) $\\to k \\approx 1$ (tight coupling, like an iron-core transformer).",
      "trap": "Notice the negative stem 'incorrect'—three statements are solid textbook laws, and only the $k = 0$ claim is false."
    },
    {
      "id": "gfee1-049",
      "number": 49,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Nature of Inductance",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "Which of the following statements about the inductance of a coil is true?",
      "choices": [
        "Inductance is a characteristic of a coil occurring only in the case of AC.",
        "Inductance characterizes the magnetic properties of a coil that govern the self-induced voltage generated due to a current change in the coil.",
        "Inductance appears only if the coil has an iron core.",
        "Inductance is only another expression for self-induced voltage."
      ],
      "answerIndex": 1,
      "solution": "Inductance $L$ (in henrys) is a physical property determined by a coil's turns, geometry, and core permeability; it quantifies the self-induced voltage generated whenever current changes ($e = L\\,di/dt$). Choice A is false because inductance exists in DC circuits too and governs switch-on/switch-off transients; Choice C is false because air-core coils still have inductance $L = \\mu_0 N^2 A / l$; Choice D is false because inductance $L$ (henrys) is a circuit parameter, whereas self-induced voltage $e = L\\,di/dt$ is in volts.",
      "calculatorTip": "Inductance $L = N\\Phi/I$ is fixed by coil geometry and core $\\mu$, regardless of whether the applied supply is AC or DC.",
      "trap": "A steady DC current produces zero induced voltage ($di/dt = 0$), which tricks students into thinking $L$ vanishes in DC—$L$ is still there, waiting for any current change."
    },
    {
      "id": "gfee1-050",
      "number": 50,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Lenz's Law on Collapsing Flux",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "A collapsing magnetic field around a coil:",
      "choices": [
        "tends to aid current flow reversal",
        "helps the decay of coil current",
        "tends to oppose the decay of coil current",
        "does not affect the coil current flow"
      ],
      "answerIndex": 2,
      "solution": "By Lenz's law, when current falls and the magnetic field collapses, the coil's self-induced EMF acts in the same direction as the existing current to keep it flowing, thereby opposing the decay of coil current. Choice A is opposite to reality—the induced EMF sustains the original forward current direction rather than reversing it; Choice B violates Lenz's law and energy conservation by accelerating the collapse instead of opposing it; Choice D ignores Faraday's law ($e = -L\\,di/dt$), which produces a strong voltage whenever flux collapses.",
      "calculatorTip": "Think of inductance as electrical inertia: rising current is opposed; falling current is propped up.",
      "trap": "Lenz's law opposes the CHANGE in current, not the current itself—so during decay, the induced EMF actually pushes in the same direction as the decaying current."
    },
    {
      "id": "gfee1-051",
      "number": 51,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Conductor Parallel to B-Field",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "A conductor of length $L$ carrying current $I$ is placed parallel to a strong magnetic field $B$. The force experienced by the conductor will be:",
      "choices": [
        "$B L^2 I$",
        "$B^2 L I$",
        "$BLI$",
        "zero"
      ],
      "answerIndex": 3,
      "solution": "The magnetic force on a straight current-carrying conductor is $F = B I L \\sin\\theta$, where $\\theta$ is the angle between the current and the magnetic field. When the conductor is parallel to the field, $\\theta = 0^\\circ$ (or $180^\\circ$), so $\\sin\\theta = 0$ and the force is zero. Choice A is dimensionally wrong because force is linear in conductor length $L$, not quadratic; Choice B is dimensionally wrong because magnetic force is linear in $B$, not quadratic; Choice C is the maximum force occurring when the conductor is perpendicular ($\\theta = 90^\\circ$), not parallel.",
      "calculatorTip": "Always check the angle in $F = B I L \\sin\\theta$: parallel ($0^\\circ$) $\\implies 0$; perpendicular ($90^\\circ$) $\\implies BIL$.",
      "trap": "Seeing 'strong magnetic field' tempts students to pick $BLI$, overlooking the crucial word 'parallel'."
    },
    {
      "id": "gfee1-052",
      "number": 52,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Faraday's Law of Induction",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "Whenever a conductor cuts magnetic flux, an EMF is induced in that conductor. This statement is due to:",
      "choices": [
        "Joule's law",
        "Coulomb's law",
        "Faraday's law",
        "Weber and Ewing's theory"
      ],
      "answerIndex": 2,
      "solution": "Faraday's law of electromagnetic induction establishes that any change in magnetic flux linkage—including a conductor cutting across magnetic flux lines—induces an EMF proportional to the rate of flux cutting ($e = B L v$). Choice A governs thermal heating ($I^2 R t$) in a resistor, not induced EMF; Choice B gives the electrostatic force between stationary electric charges; Choice D is the molecular/domain theory explaining magnetization of ferromagnetic materials.",
      "calculatorTip": "Faraday = magnitude/existence of induced EMF; Lenz = polarity/direction opposing the cause.",
      "trap": "Do not mix up Faraday's law (why EMF is induced) with Weber-Ewing theory (why iron magnetizes)."
    },
    {
      "id": "gfee1-053",
      "number": 53,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Fleming's Left-Hand Rule Quantities",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "Fleming's left-hand rule correlates:",
      "choices": [
        "magnetic field, electric field, and direction of force on a conductor",
        "self-induction, mutual induction, and direction of force on a conductor",
        "current, induced EMF, and direction of force on a conductor",
        "current, magnetic field, and direction of force on a conductor"
      ],
      "answerIndex": 3,
      "solution": "Fleming's left-hand rule (the motor rule) links three mutually perpendicular quantities in $\\mathbf{F} = I\\mathbf{L} \\times \\mathbf{B}$: Forefinger = magnetic Field, Middle finger = Current, and Thumb = Force (motion) on the conductor. Choice A replaces conductor current with electric field, which is not part of Fleming's left-hand rule; Choice B lists inductance phenomena rather than the three perpendicular vector directions of motor force; Choice C includes induced EMF (associated with Fleming's right-hand generator rule) instead of magnetic field.",
      "calculatorTip": "Mnemonic for Left-Hand (Motor) Rule: thuMb = Motion/Force, Forefinger = Field, seCond finger = Current.",
      "trap": "Keep the two hands straight: Left hand = Motor (Force from Field + Current); Right hand = Generator (Induced EMF/Current from Field + Motion)."
    },
    {
      "id": "gfee1-054",
      "number": 54,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Thumb in Fleming's Left-Hand Rule",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "In Fleming's left-hand rule, the thumb always represents:",
      "choices": [
        "direction of force on the conductor",
        "current",
        "magnetic field",
        "voltage"
      ],
      "answerIndex": 0,
      "solution": "With the thumb, forefinger, and middle finger of the left hand held mutually perpendicular, the thumb points in the direction of the mechanical force (or motion) acting on the current-carrying conductor. Choice B is represented by the middle (second) finger, not the thumb; Choice C is represented by the forefinger (index finger), not the thumb; Choice D is not one of the three spatial vectors in Fleming's left-hand rule.",
      "calculatorTip": "In BOTH Fleming's rules (left and right), Thumb = Motion/Force and Forefinger = Field; only the middle finger changes meaning (supplied Current vs. induced EMF).",
      "trap": "Do not confuse the thumb with the magnetic field—Forefinger starts with 'F' for Field, while thuMb carries 'M' for Motion (force)."
    },
    {
      "id": "gfee1-055",
      "number": 55,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Coefficient of Coupling Formula",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "The coefficient of coupling between two air-core coils depends on:",
      "choices": [
        "self-inductance of the two coils only",
        "mutual inductance and self-inductance of the two coils",
        "mutual inductance between the two coils only",
        "none of the above"
      ],
      "answerIndex": 1,
      "solution": "By definition, the coupling coefficient is $k = \\frac{M}{\\sqrt{L_1 L_2}}$, so its value is determined jointly by the mutual inductance $M$ between the coils and the individual self-inductances $L_1$ and $L_2$. Choice A omits mutual inductance $M$, which measures how much flux actually links the second coil; Choice C omits $L_1$ and $L_2$, which normalize $M$ into a dimensionless fraction between $0$ and $1$; Choice D is incorrect because $k = M / \\sqrt{L_1 L_2}$ directly uses both $M$ and $L_1, L_2$.",
      "calculatorTip": "Formula check: $k = \\frac{M}{\\sqrt{L_1 L_2}}$ with $0 \\le k \\le 1$.",
      "trap": "Knowing $M$ alone cannot tell you whether coupling is tight or loose until you compare $M$ against $\\sqrt{L_1 L_2}$."
    },
    {
      "id": "gfee1-056",
      "number": 56,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Magnetic-Electric Analogy (Flux)",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "While comparing magnetic and electric circuits, the flux of a magnetic circuit is compared with which parameter of an electric circuit?",
      "choices": [
        "current",
        "EMF",
        "current density",
        "conductivity"
      ],
      "answerIndex": 0,
      "solution": "In Hopkinson's magnetic-circuit law $\\Phi = \\mathcal{F}/\\mathcal{R}$, magnetic flux $\\Phi$ plays the exact mathematical role of electric current $I$ in Ohm's law $I = E/R$. Choice B corresponds to magnetomotive force (MMF), not magnetic flux; Choice C corresponds to magnetic flux density $B = \\Phi/A$, not total flux $\\Phi$; Choice D corresponds to magnetic permeability $\\mu$, not flux.",
      "calculatorTip": "Analogy table: $\\Phi \\leftrightarrow I$, $B \\leftrightarrow J$, $\\text{MMF} \\leftrightarrow \\text{EMF}$, $\\mathcal{R} \\leftrightarrow R$, $\\mu \\leftrightarrow \\sigma$.",
      "trap": "Distinguish total flux $\\Phi$ (analogous to current $I$) from flux density $B = \\Phi/A$ (analogous to current density $J = I/A$)."
    },
    {
      "id": "gfee1-057",
      "number": 57,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Inductor in Steady-State DC",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "The effect of the inductance of a coil on a constant direct current is that:",
      "choices": [
        "it strengthens the current",
        "it does not affect the constant direct current",
        "it causes a higher voltage drop",
        "it decreases the current"
      ],
      "answerIndex": 1,
      "solution": "For a steady, constant direct current, the rate of change is zero ($di/dt = 0$ and $f = 0\\text{ Hz}$). Hence the inductive voltage $v_L = L\\,di/dt = 0$ and inductive reactance $X_L = 2\\pi f L = 0$, so pure inductance has no effect on steady DC (only the coil's wire resistance limits DC current). Choice A is false because passive inductance can never amplify steady DC current; Choice C is false because an ideal inductor acts as a short circuit ($v_L = 0$) in steady DC; Choice D applies only during the transient rise or in AC circuits, not once DC is constant.",
      "calculatorTip": "Steady-state DC rules: ideal inductor $\\to$ short circuit ($X_L = 0$); ideal capacitor $\\to$ open circuit ($X_C = \\infty$).",
      "trap": "Do not confuse a coil's wire resistance (which always drops $IR$ in DC) with its inductance (which drops zero volts once DC becomes steady)."
    },
    {
      "id": "gfee1-058",
      "number": 58,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Inductive Choke Smoothing",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "A good smoothing factor of a filter coil (choke) depends on the:",
      "choices": [
        "cross-sectional area of the wire of the coil",
        "inductance of the coil",
        "terminal voltage",
        "property of the wire of the coil"
      ],
      "answerIndex": 1,
      "solution": "In a rectifier smoothing filter, a series choke blocks AC ripple because its inductive reactance $X_L = 2\\pi f L$ opposes changing current while passing steady DC freely. Higher inductance $L$ directly gives better ripple smoothing. Choice A sets current-carrying capacity and DC resistance rather than the inductive smoothing reactance; Choice C sets operating level but does not determine the choke's ripple-attenuation factor; Choice D mainly affects DC copper loss rather than AC ripple reactance.",
      "calculatorTip": "Filter choke ripple attenuation scales with $X_L = \\omega L$, so larger inductance $L$ yields smoother DC output.",
      "trap": "Wire gauge limits heat and DC drop, but inductance $L$ is what actually suppresses AC ripple."
    },
    {
      "id": "gfee1-059",
      "number": 59,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Hopkinson's Leakage Factor",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "The magnetic leakage factor is:",
      "choices": [
        "zero",
        "equal to unity",
        "less than unity",
        "more than unity"
      ],
      "answerIndex": 3,
      "solution": "Hopkinson's leakage factor (leakage coefficient) is defined as $\\lambda = \\frac{\\text{total flux produced}}{\\text{useful flux in air gap}} = \\frac{\\Phi_t}{\\Phi_u}$. Because some flux always leaks through surrounding air ($\\Phi_t > \\Phi_u$), $\\lambda$ is always greater than $1$ (typically $1.1\\text{ to }1.25$ in DC machines). Choice A would imply zero total flux; Choice B would require zero magnetic leakage, unattainable in real machines because air cannot insulate magnetic flux; Choice C would mean useful flux exceeds total flux, which is physically impossible.",
      "calculatorTip": "Watch numerator vs. denominator: $\\lambda = \\Phi_{\\text{total}} / \\Phi_{\\text{useful}} > 1$ (do not confuse with coupling factor $k \\le 1$).",
      "trap": "Students often confuse leakage factor $\\lambda > 1$ with coupling coefficient $k \\le 1$—leakage factor puts total flux on top!"
    },
    {
      "id": "gfee1-060",
      "number": 60,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Discovery of Lenz's Law",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "The law stating that induced EMF and current always oppose the cause producing them was discovered by:",
      "choices": [
        "Faraday",
        "Maxwell",
        "Ohm",
        "Lenz"
      ],
      "answerIndex": 3,
      "solution": "Heinrich Lenz formulated this polarity law in 1834, providing the minus sign in $e = -N\\,d\\Phi/dt$ and guaranteeing that electromagnetic induction obeys conservation of energy. Choice A discovered electromagnetic induction and the magnitude relation $e \\propto d\\Phi/dt$, not the opposing-polarity law; Choice B unified electricity and magnetism into Maxwell's equations; Choice C formulated the linear voltage-current law $V = IR$ for conductors.",
      "calculatorTip": "Faraday = how big ($N\\,d\\Phi/dt$); Lenz = which way (the minus sign opposing the change).",
      "trap": "Because Faraday's equation is often written with Lenz's minus sign, keep clear which physicist discovered the opposition rule (Lenz)."
    },
    {
      "id": "gfee1-061",
      "number": 61,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Statement of Lenz's Law",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "According to Lenz's law, the direction of induced EMF and hence induced current:",
      "choices": [
        "is determined by the rate of cutting flux",
        "always opposes the cause producing it",
        "may be found by the left-hand rule",
        "may be found by the right-hand rule"
      ],
      "answerIndex": 1,
      "solution": "Lenz's law states directly that the polarity of an induced EMF (and any resulting induced current) always acts to oppose the flux change or motion that produced it. Choice A describes the magnitude of induced EMF from Faraday's law, not its direction; Choice C refers to Fleming's left-hand motor rule for force on a current-carrying conductor; Choice D refers to Fleming's right-hand rule, a separate hand-geometry mnemonic for motional EMF.",
      "calculatorTip": "Read 'According to Lenz's law' $\\to$ immediately look for 'opposes the cause producing it'.",
      "trap": "Do not confuse how magnitude is found (rate of cutting flux) with Lenz's physical principle for direction (opposition to cause)."
    },
    {
      "id": "gfee1-062",
      "number": 62,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Inductive Switching Arc",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "Sparking occurs when a load is switched off because the circuit has high:",
      "choices": [
        "impedance",
        "capacitance",
        "inductance",
        "resistance"
      ],
      "answerIndex": 2,
      "solution": "Opening a switch forces current to drop very rapidly (huge negative $di/dt$). In a circuit with high inductance $L$, the stored magnetic energy $\\frac{1}{2}LI^2$ generates a large inductive voltage spike $e = -L\\,di/dt$ across the separating switch contacts, ionizing the air gap and creating a spark or arc. Choice A is a general AC opposition measure that does not specify the inductive energy storage causing turn-off arcing; Choice B opposes sudden voltage changes rather than generating high turn-off voltage spikes when opening a current path; Choice D stores no magnetic energy and produces no inductive kick when interrupted.",
      "calculatorTip": "Switch-off arc $\\to$ high inductance ($v = -L\\,di/dt$). Switch-on inrush $\\to$ discharged capacitance ($i = C\\,dv/dt$).",
      "trap": "Remember the duality: interrupting current in an inductor spikes voltage (spark on switch-off); switching voltage onto a capacitor spikes current."
    },
    {
      "id": "gfee1-063",
      "number": 63,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Purpose of Air Gap in Inductor Core",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "An air gap in the iron core of an inductor prevents:",
      "choices": [
        "hysteresis loss",
        "core saturation",
        "transformer action",
        "flux change"
      ],
      "answerIndex": 1,
      "solution": "Air has a much higher reluctance than iron and never saturates magnetically. Inserting a small air gap in series with the iron core increases total reluctance and linearizes the flux-vs-current curve, allowing much higher current before the iron reaches core saturation (and storing most of the magnetic energy in the gap). Choice A still occurs inside the iron portion whenever flux alternates; hysteresis loss is reduced by choosing soft silicon steel; Choice C is unrelated to adding an air gap in a single-winding inductor; Choice D is false—an inductor needs flux to change with current in order to provide inductance.",
      "calculatorTip": "Air gap in an inductor $\\implies$ higher linear reluctance $\\implies$ prevents core saturation under DC bias or high peak current.",
      "trap": "Do not think an air gap eliminates core losses—its primary job in chokes and DC-biased inductors is preventing magnetic saturation."
    },
    {
      "id": "gfee1-064",
      "number": 64,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "RL Current Growth Curve",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "The growth of current in an inductive ($R\\text{–}L$) circuit follows:",
      "choices": [
        "exponential law",
        "hyperbolic law",
        "Ohm's law",
        "linear law"
      ],
      "answerIndex": 0,
      "solution": "Solving the first-order differential equation $V = Ri + L\\frac{di}{dt}$ for a DC step gives $i(t) = \\frac{V}{R}\\left(1 - e^{-(R/L)t}\\right)$, so current rises smoothly toward $V/R$ following an exponential law. Choice B describes inverse curves like $y = k/x$, not first-order $R\\text{–}L$ transients; Choice C gives only the final steady-state value $I_{\\infty} = V/R$, not the transient rise curve; Choice D would occur only if resistance were zero ($di/dt = V/L = \\text{constant}$).",
      "calculatorTip": "All first-order $R\\text{–}L$ and $R\\text{–}C$ step transients follow exponential curves with $e^{-t/\\tau}$ ($63.2\\%$ at $t = \\tau$, $>99\\%$ at $t = 5\\tau$).",
      "trap": "Current rises linearly only for a pure ideal inductor ($R = 0$); any practical $R\\text{–}L$ circuit rises exponentially."
    },
    {
      "id": "gfee1-065",
      "number": 65,
      "subtopic": "Electromagnetic Induction",
      "category": "Concept/Twist",
      "twistType": "Inductive Time Constant",
      "sourceTag": "G-Forms · GF-EE-04 (GF-EE-04-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electromagnetic Induction"
      ],
      "prompt": "The time constant of an inductive ($R\\text{–}L$) circuit is defined as the ratio:",
      "choices": [
        "$R/L$",
        "$Lt/R$",
        "$Rt/L$",
        "$L/R$"
      ],
      "answerIndex": 3,
      "solution": "The time constant of a series $R\\text{–}L$ circuit is $\\tau = L/R$ (in seconds)—the time required for current to reach $1 - e^{-1} \\approx 63.2\\%$ of its final steady value $V/R$. Choice A inverts the ratio, giving units of $\\text{s}^{-1}$ (the decay rate constant) instead of seconds; Choice B multiplies by time $t$, giving units of $\\text{s}^2$ instead of seconds; Choice C is the dimensionless exponent $t/\\tau$ in $e^{-Rt/L}$, not the time constant itself.",
      "calculatorTip": "Unit check: $\\frac{\\text{H}}{\\Omega} = \\frac{\\text{V}\\cdot\\text{s/A}}{\\text{V/A}} = \\text{s}$. Compare $\\tau_{RL} = L/R$ vs. $\\tau_{RC} = RC$.",
      "trap": "Never invert $L/R$ to $R/L$—larger inductance slows the transient down, so $L$ must sit in the numerator."
    },
    {
      "id": "gfee1-066",
      "number": 66,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Shorted Capacitor Ohmmeter Check",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The ohmmeter reading for a shorted capacitor is:",
      "choices": [
        "infinity",
        "zero",
        "a few kilohms",
        "a few megaohms"
      ],
      "answerIndex": 1,
      "solution": "A shorted capacitor has a broken-down dielectric creating a direct low-resistance path between its plates, so an ohmmeter immediately reads zero ohms (and stays at zero). Choice A corresponds to an open capacitor (or a healthy capacitor after full DC charging); Choice C indicates a leaky capacitor rather than a dead short; Choice D corresponds to a healthy (or slightly leaky) capacitor once fully charged by the meter battery.",
      "calculatorTip": "Ohmmeter capacitor test: good $\\to$ jumps low then climbs to $\\infty$; open $\\to$ stays at $\\infty$; shorted $\\to$ stays at $0\\,\\Omega$.",
      "trap": "Always discharge a capacitor before touching it with an ohmmeter, and watch whether the reading stays at zero (shorted) rather than dipping momentarily as a healthy capacitor charges."
    },
    {
      "id": "gfee1-067",
      "number": 67,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Permittivity of Free Space",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The absolute permittivity of vacuum ($\\varepsilon_0$) is taken as:",
      "choices": [
        "$8.854 \\times 10^{-9}\\text{ F/m}$",
        "$8.854 \\times 10^{12}\\text{ F/m}$",
        "$8.854 \\times 10^{-12}\\text{ F/m}$",
        "$8.854 \\times 10^{-6}\\text{ F/m}$"
      ],
      "answerIndex": 2,
      "solution": "The permittivity of free space is $\\varepsilon_0 = \\frac{1}{\\mu_0 c^2} \\approx 8.854 \\times 10^{-12}\\text{ F/m}$ ($8.854\\text{ pF/m}$). Choice A is off by $10^3$ (nanofarads per meter instead of picofarads per meter); Choice B drops the minus sign on the exponent, giving an unphysically huge value; Choice D is off by $10^6$ (microfarads per meter instead of picofarads per meter).",
      "calculatorTip": "Verify from Coulomb's constant: $\\varepsilon_0 = \\frac{1}{4\\pi k_e} \\approx \\frac{1}{4\\pi(8.988\\times 10^9)} = 8.854\\times 10^{-12}\\text{ F/m}$.",
      "trap": "Watch the exponent sign and prefix: $\\varepsilon_0 \\approx 8.854\\text{ pF/m}$ (pico = $10^{-12}$), while $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H/m}$."
    },
    {
      "id": "gfee1-068",
      "number": 68,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Relative Permittivity of Vacuum",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The relative permittivity ($\\varepsilon_r$) of vacuum is:",
      "choices": [
        "$9 \\times 10^{9}\\text{ F/m}$",
        "$8.854 \\times 10^{-6}\\text{ F/m}$",
        "unity",
        "zero"
      ],
      "answerIndex": 2,
      "solution": "Relative permittivity is the dimensionless ratio $\\varepsilon_r = \\varepsilon / \\varepsilon_0$. For vacuum itself, $\\varepsilon = \\varepsilon_0$, so $\\varepsilon_r = 1$ (unity). Choice A confuses dimensionless $\\varepsilon_r$ with the numerical value of Coulomb's constant $k_e \\approx 9\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$; Choice B has units of $\\text{F/m}$ and is even the wrong power of $10$ for $\\varepsilon_0$; Choice D would imply zero electric flux density and zero capacitance in free space.",
      "calculatorTip": "Relative permittivity $\\varepsilon_r$ is ALWAYS dimensionless and $\\ge 1$ for standard dielectrics (vacuum $= 1$, air $\\approx 1.0006$).",
      "trap": "Do not confuse absolute permittivity $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$ with relative permittivity $\\varepsilon_r = 1$."
    },
    {
      "id": "gfee1-069",
      "number": 69,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Definition of Electric Potential",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "In an electric field, the electric potential at a point is the work done in joules:",
      "choices": [
        "to bring any charge from any point to infinity",
        "to bring a positive charge of one coulomb from infinity to that point",
        "in moving a unit positive charge from one point to another point",
        "to bring any charge from infinity to that point"
      ],
      "answerIndex": 1,
      "solution": "Absolute electric potential $V$ at a point is defined as the work done per unit positive charge ($1\\text{ C}$) in bringing it slowly from infinity (zero-potential reference) to that point against the electric field ($V = W/q$, in $\\text{J/C} = \\text{V}$). Choice A uses any arbitrary charge and reverses the reference path toward infinity; Choice C defines potential DIFFERENCE between two finite points rather than absolute potential at a point; Choice D omits dividing by the charge ('any charge' gives total potential energy $W$, not potential $V = W/q$).",
      "calculatorTip": "Absolute potential at point $P$: $V_P = W_{\\infty \\to P} / (+1\\text{ C})$. Potential difference: $V_{AB} = W_{B \\to A} / (+1\\text{ C})$.",
      "trap": "Watch both key details: it must be a UNIT positive charge ($+1\\text{ C}$) AND it must start from infinity."
    },
    {
      "id": "gfee1-070",
      "number": 70,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "SI Unit of Electric Field Intensity",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The SI unit of electric field intensity is:",
      "choices": [
        "newtons/coulomb",
        "$\\text{newtons/m}^2$",
        "coulomb",
        "$\\text{coulomb/m}^2$"
      ],
      "answerIndex": 0,
      "solution": "Electric field intensity is defined as the electrostatic force per unit positive test charge, $E = F/q$, so its SI unit is newtons per coulomb ($\\text{N/C}$), which is identically equal to volts per meter ($\\text{V/m}$). Choice B is the unit of mechanical pressure or stress (pascals), not electric field; Choice C is the unit of electric charge $Q$ (and electric flux $\\Psi$), not field intensity; Choice D is the unit of electric flux density $D = \\Psi/A$ (and surface charge density $\\rho_s$).",
      "calculatorTip": "Unit identity: $1\\text{ N/C} = 1\\text{ (J/m)/C} = 1\\text{ (J/C)/m} = 1\\text{ V/m}$.",
      "trap": "Do not confuse electric field intensity $E$ ($\\text{N/C}$ or $\\text{V/m}$) with electric flux density $D$ ($\\text{C/m}^2$)."
    },
    {
      "id": "gfee1-071",
      "number": 71,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Coulomb vs Gravitation Analogy",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "Coulomb's law for the force between electric charges most closely resembles:",
      "choices": [
        "the law of conservation of energy",
        "Newton's laws of motion",
        "Gauss's theorem",
        "Newton's law of gravitation"
      ],
      "answerIndex": 3,
      "solution": "Coulomb's law $F = k_e \\frac{q_1 q_2}{r^2}$ has the exact same mathematical structure as Newton's law of universal gravitation $F = G \\frac{m_1 m_2}{r^2}$: both are central, inverse-square forces proportional to the product of the two source quantities. Choice A is a scalar energy-accounting principle, not an inverse-square pairwise force law; Choice B relates net force to acceleration and action-reaction pairs in general rather than specifying an inverse-square force formula; Choice C relates closed-surface flux to enclosed charge ($\\oint \\mathbf{D}\\cdot d\\mathbf{S} = Q_{\\text{enc}}$) rather than pairwise point-to-point force.",
      "calculatorTip": "Compare forms side by side: $F_e = k_e q_1 q_2 / r^2$ vs. $F_g = G m_1 m_2 / r^2$ (main difference: charge has two signs, so $F_e$ can attract or repel).",
      "trap": "While Gauss's law is mathematically equivalent to Coulomb's law in electrostatics, its integral form looks completely different from the pairwise inverse-square force formula."
    },
    {
      "id": "gfee1-072",
      "number": 72,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Factors Affecting Dielectric Strength",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The dielectric strength of an insulating material depends on:",
      "choices": [
        "moisture content",
        "thickness",
        "temperature",
        "all of these"
      ],
      "answerIndex": 3,
      "solution": "Practical dielectric breakdown strength ($\\text{kV/mm}$) is not a fixed constant: absorbed moisture drastically lowers it, higher temperature weakens it (promoting thermal breakdown), and thicker specimens exhibit lower breakdown field per millimeter due to poorer heat dissipation and a greater chance of microscopic voids. Choice A is a major factor (wet insulation fails far earlier), but temperature and thickness also matter; Choice B affects breakdown stress (thinner films withstand higher $\\text{kV/mm}$), but is incomplete alone; Choice C lowers breakdown strength as materials heat up, but is not the sole factor.",
      "calculatorTip": "Dielectric strength drops with moisture, high temperature, aging, impurities, and increasing specimen thickness.",
      "trap": "Do not think dielectric strength ($\\text{kV/mm}$) is independent of thickness—total breakdown voltage rises with thickness, but voltage per millimeter actually decreases for thicker slabs."
    },
    {
      "id": "gfee1-073",
      "number": 73,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Dielectric Breakdown Puncture",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "What will happen to a solid insulating medium if a voltage greater than its breakdown voltage is applied?",
      "choices": [
        "It will become magnetic.",
        "It will get punctured.",
        "It will melt.",
        "Its molecular structure will change."
      ],
      "answerIndex": 1,
      "solution": "Exceeding the dielectric breakdown voltage rips bound electrons free in an avalanche, punching a permanent conductive discharge channel through a solid insulator—a failure known as dielectric puncture. Choice A is physically false—dielectric breakdown is an electrostatic ionization failure, not magnetization; Choice C is a bulk thermal phase change, whereas electrical breakdown immediately punctures a localized conductive track; Choice D does not describe the characteristic localized conductive breakdown channel (puncture) that pierces a solid dielectric.",
      "calculatorTip": "Solid insulation breakdown = permanent puncture; gas/liquid insulation (air, transformer oil) can self-heal once the arc clears.",
      "trap": "Watch the distinction between puncture (through the solid dielectric) and flashover (arcing across the outer surface of an insulator)."
    },
    {
      "id": "gfee1-074",
      "number": 74,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Highest Dielectric Strength",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "Which of the following insulating media has the highest value of dielectric strength?",
      "choices": [
        "glass",
        "porcelain",
        "mica",
        "quartz"
      ],
      "answerIndex": 2,
      "solution": "Mica has an exceptionally high dielectric strength (typically $50\\text{–}200\\text{ kV/mm}$ for thin sheets), well above glass ($10\\text{–}40\\text{ kV/mm}$), fused/crystalline quartz ($8\\text{–}40\\text{ kV/mm}$), and porcelain ($4\\text{–}16\\text{ kV/mm}$). Choice A typically breaks down around $10\\text{–}40\\text{ kV/mm}$, much lower than mica; Choice B has a relatively modest dielectric strength of roughly $4\\text{–}16\\text{ kV/mm}$; Choice D has a dielectric strength around $8\\text{–}40\\text{ kV/mm}$, well below mica.",
      "calculatorTip": "High-voltage insulation champion among classic mineral dielectrics: mica ($>50\\text{ kV/mm}$, used between commutator segments and in high-voltage capacitors).",
      "trap": "Porcelain is common on outdoor overhead lines because of weather and mechanical durability, not because it beats mica in raw $\\text{kV/mm}$ dielectric strength."
    },
    {
      "id": "gfee1-075",
      "number": 75,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Field of a Stationary Charge",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "A region around a stationary electric charge has:",
      "choices": [
        "an electric field",
        "both electric and magnetic fields",
        "a magnetic field",
        "neither an electric nor a magnetic field"
      ],
      "answerIndex": 0,
      "solution": "A stationary charge produces only an electrostatic electric field $\\mathbf{E}$ radiating around it. A magnetic field $\\mathbf{B}$ requires moving charges (electric current) or a time-varying electric field. Choice B applies to a moving charge (steady current produces both $\\mathbf{E}$ and $\\mathbf{B}$), not a stationary one; Choice C requires moving charges (current), which do not exist when the charge is stationary; Choice D contradicts Coulomb's law—every nonzero charge creates an electric field in surrounding space.",
      "calculatorTip": "Charge motion cheat sheet: stationary $\\to \\mathbf{E}$ only; constant velocity $\\to \\mathbf{E} + \\mathbf{B}$; accelerating $\\to \\mathbf{E} + \\mathbf{B} +$ EM radiation.",
      "trap": "Do not pick 'both electric and magnetic fields' unless the charge is actually moving."
    },
    {
      "id": "gfee1-076",
      "number": 76,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Field Inside Hollow Conductor",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "Inside a hollow spherical conductor (with no charge enclosed in the cavity):",
      "choices": [
        "the electric field changes with distance from the center of the sphere",
        "the electric field is zero",
        "the electric field is unity",
        "the electric field is nonzero and constant"
      ],
      "answerIndex": 1,
      "solution": "In electrostatic equilibrium, all net charge on a hollow conductor resides on its outer surface. By Gauss's law, any concentric Gaussian sphere inside the hollow cavity encloses zero charge ($Q_{\\text{enc}} = 0$), so by symmetry the electric field inside is zero (Faraday cage shielding). Choice A describes the field outside the sphere ($E \\propto 1/r^2$), not inside the hollow cavity; Choice C invents an arbitrary value ($1\\text{ V/m}$) with no physical basis; Choice D confuses electric potential (which IS constant and nonzero inside) with electric field ($E = -dV/dr = 0$).",
      "calculatorTip": "Inside a hollow charged conducting sphere: $E = 0$ everywhere, while potential $V = k_e Q / R$ stays constant (equal to the surface potential).",
      "trap": "The classic exam trap is mixing up $E$ and $V$ inside a hollow sphere: $E = 0$, whereas $V$ is constant and NOT zero!"
    },
    {
      "id": "gfee1-077",
      "number": 77,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Capacitor AC vs DC Behavior",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "Capacitors are said to:",
      "choices": [
        "pass both AC and DC",
        "block AC and pass DC",
        "block DC and pass AC",
        "block both AC and DC"
      ],
      "answerIndex": 2,
      "solution": "Capacitive reactance is $X_C = \\frac{1}{2\\pi f C}$. For steady DC ($f = 0$), $X_C \\to \\infty$, so the capacitor acts as an open circuit and blocks steady DC. For AC ($f > 0$), $X_C$ is finite, allowing alternating charging/discharging current to pass. Choice A wrongly implies steady DC can cross the insulating dielectric gap; Choice B reverses the behavior—that describes an ideal inductor (passes DC, opposes high-frequency AC); Choice D ignores that alternating voltage continually charges and discharges the plates, carrying AC current.",
      "calculatorTip": "Check $X_C = \\frac{1}{2\\pi f C}$: $f = 0 \\implies X_C = \\infty$ (blocks DC); higher $f \\implies$ lower $X_C$ (passes AC).",
      "trap": "Remember the exact opposite behavior for an inductor ($X_L = 2\\pi f L$): inductors pass DC and oppose AC, while capacitors block DC and pass AC."
    },
    {
      "id": "gfee1-078",
      "number": 78,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Parallel-Plate Capacitance Factors",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "Which group of factors determines the capacitance of a parallel-plate capacitor?",
      "choices": [
        "area of the plates, thickness of the plates, and the rate of charge",
        "distance between the plates, area of the plates, and dielectric",
        "area of the plates, dielectric, and the rate of charge",
        "distance between the plates, dielectric, and thickness of the plates"
      ],
      "answerIndex": 1,
      "solution": "From $C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}$, capacitance depends strictly on the overlapping plate area $A$, the separation distance $d$ between the plates, and the permittivity $\\varepsilon_r$ of the dielectric medium between them. Choice A includes plate thickness and charging rate, neither of which changes ideal capacitance $C$; Choice C includes the rate of charge (current), which does not alter the physical parameter $C$; Choice D includes plate thickness instead of plate area (surface charges sit on the facing inner surfaces regardless of plate thickness).",
      "calculatorTip": "Memorize $C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}$: three factors only—dielectric ($\\varepsilon_r$), plate area ($A$), and plate spacing ($d$).",
      "trap": "Watch out for 'thickness of the plates'—what matters is the distance BETWEEN the plates ($d$), never how thick the metal sheets themselves are."
    },
    {
      "id": "gfee1-079",
      "number": 79,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Role of Dielectric in a Capacitor",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The effect of inserting a dielectric between the plates of an air capacitor is to:",
      "choices": [
        "decrease the capacitance",
        "increase the capacitance",
        "increase the distance between the plates",
        "reduce the working voltage"
      ],
      "answerIndex": 1,
      "solution": "Every solid or liquid dielectric has relative permittivity $\\varepsilon_r > 1$. Inserting it between the plates polarizes bound dipoles that oppose the internal electric field, raising capacitance by a factor of $\\varepsilon_r$ ($C = \\varepsilon_r C_0$). Choice A is opposite to $C = \\varepsilon_r C_0$ since $\\varepsilon_r > 1$ for all real dielectrics; Choice C is false—a dielectric fills the existing gap rather than forcing plate spacing to grow; Choice D is generally false—solid dielectrics like mica or polyester have higher breakdown strength than air, raising working voltage.",
      "calculatorTip": "Inserting a dielectric multiplies $C$ by $\\varepsilon_r > 1$ and typically increases breakdown voltage as well.",
      "trap": "Do not confuse what drops when a dielectric is inserted into an isolated capacitor (electric field $E$ and voltage $V$ drop by $\\varepsilon_r$) with capacitance $C$ (which ALWAYS increases by $\\varepsilon_r$)."
    },
    {
      "id": "gfee1-080",
      "number": 80,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Electrolytic Capacitor Drawbacks",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "An electrolytic capacitor is widely used for large capacitance values, but it has two notable disadvantages, namely:",
      "choices": [
        "high capacitance and high insulation resistance",
        "high capacitance and low insulation resistance",
        "low insulation resistance and suitability for DC only",
        "high insulation resistance and suitability for AC only"
      ],
      "answerIndex": 2,
      "solution": "Standard aluminum or tantalum electrolytic capacitors rely on an ultra-thin anodized oxide layer, which gives them relatively high leakage current (low insulation resistance) and strict polarity—making standard polarized electrolytics suitable for DC only (reverse voltage destroys the oxide film). Choice A lists two advantages (high capacitance and high insulation resistance), not disadvantages; Choice B lists high capacitance as a disadvantage when high capacitance-per-volume is actually the electrolytic capacitor's main advantage; Choice D is completely backwards—electrolytics have low insulation resistance and are polarized for DC, not AC.",
      "calculatorTip": "Electrolytic capacitor trade-off: Pros = huge $\\mu\\text{F}$ per volume; Cons = polarized (DC only), higher leakage (low insulation $R$), limited lifetime.",
      "trap": "Check that BOTH halves of your chosen pair are genuine disadvantages—high capacitance is an advantage!"
    },
    {
      "id": "gfee1-081",
      "number": 81,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Radio Gang Condenser Type",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "In a radio receiver, a gang condenser (tuning capacitor) is a type of:",
      "choices": [
        "air capacitor",
        "ceramic capacitor",
        "electrolytic capacitor",
        "paper capacitor"
      ],
      "answerIndex": 0,
      "solution": "A radio gang condenser consists of multiple sets of rotating metal rotor plates meshing with stationary stator plates on a shared shaft, using air as the dielectric so the overlapping area—and thus resonant tuning frequency—can be varied smoothly with very low loss. Choice B is typically a small fixed disc/SMD capacitor (though tiny trimmer ceramics exist, classic radio gang tuners are multi-plate air capacitors); Choice C is a polarized high-capacitance fixed DC filter capacitor unsuitable for RF tuning; Choice D is a fixed tubular/foil capacitor using waxed paper dielectric, not a mechanically variable tuner.",
      "calculatorTip": "Variable air-dielectric gang capacitor: turning the dial varies plate overlap area $A$ in $C = \\varepsilon_0 A / d$ to tune $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$.",
      "trap": "Remember 'condenser' is the classic EE term for 'capacitor', and 'gang' means multiple variable air capacitors mounted on one common tuning shaft."
    },
    {
      "id": "gfee1-082",
      "number": 82,
      "subtopic": "Electrostatics",
      "category": "Computation",
      "twistType": "Maximum Potential of Isolated Sphere",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "An isolated conducting sphere of $1\\text{ m}$ radius in air can attain a maximum potential of approximately:",
      "choices": [
        "$1{,}000\\text{ V}$",
        "$30\\text{ kV}$",
        "$3\\text{ million volts}$",
        "$3\\text{ kV}$"
      ],
      "answerIndex": 2,
      "solution": "At the surface of an isolated sphere of radius $R$, the electric field and potential are related by $E_s = \\frac{V}{R}$. Standard dry air breaks down at $E_{\\max} \\approx 3 \\times 10^6\\text{ V/m}$ ($30\\text{ kV/cm}$ or $3\\text{ kV/mm}$). Therefore, for $R = 1\\text{ m}$, $V_{\\max} = E_{\\max} R = (3 \\times 10^6\\text{ V/m})(1\\text{ m}) = 3 \\times 10^6\\text{ V} = 3\\text{ million volts}$. Choice A is $3{,}000\\times$ too small compared with air's $3\\text{ MV/m}$ breakdown strength; Choice B mistakenly multiplies $30\\text{ kV/cm}$ by $1$ instead of converting $1\\text{ m} = 100\\text{ cm}$ ($30\\text{ kV/cm} \\times 100\\text{ cm} = 3{,}000\\text{ kV}$); Choice D mistakenly uses $3\\text{ kV/mm}$ without multiplying by $1{,}000\\text{ mm/m}$.",
      "calculatorTip": "Isolated sphere identity: $V_{\\max} = E_{\\text{air}} R = (3\\times 10^6\\text{ V/m})(1\\text{ m}) = 3\\text{ MV}$. That is why Van de Graaff domes have large smooth radii!",
      "trap": "Watch your length units! Air breakdown is $3\\text{ kV/mm} = 30\\text{ kV/cm} = 3\\text{ MV/m}$—do not forget to convert $1\\text{ m}$ to match your chosen unit."
    },
    {
      "id": "gfee1-083",
      "number": 83,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "Ideal Capacitor Average Power",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "The average power dissipated in a pure (ideal) capacitor is:",
      "choices": [
        "maximum",
        "minimum but nonzero",
        "zero",
        "dependent on the capacitor size and voltage"
      ],
      "answerIndex": 2,
      "solution": "In a pure capacitor, AC current leads voltage by exactly $90^\\circ$, so average real power is $P = V I \\cos 90^\\circ = 0\\text{ W}$. Energy stored in the electric field during one quarter-cycle is returned completely to the source during the next quarter-cycle. Choice A applies to a pure resistor at $\\cos 0^\\circ = 1$, not a pure capacitor; Choice B describes a real lossy capacitor with dielectric dissipation factor, not a pure ideal capacitor; Choice D describes reactive power $Q_C = \\omega C V^2$ (in $\\text{VAR}$) or peak stored energy $\\frac{1}{2}CV^2$, not average dissipated power in watts.",
      "calculatorTip": "Pure reactive elements ($L$ or $C$): phase angle $\\theta = \\pm 90^\\circ \\implies P = VI\\cos(\\pm 90^\\circ) = 0\\text{ W}$.",
      "trap": "Do not confuse reactive power $Q = VI$ (energy sloshing back and forth) with real dissipated power $P = 0\\text{ W}$."
    },
    {
      "id": "gfee1-084",
      "number": 84,
      "subtopic": "Electrostatics",
      "category": "Concept/Twist",
      "twistType": "SI Definition of One Farad",
      "sourceTag": "G-Forms · GF-EE-05 (GF-EE-05-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrostatics"
      ],
      "prompt": "One farad is equal to:",
      "choices": [
        "one volt per coulomb",
        "one joule per volt",
        "one coulomb-joule",
        "one coulomb per volt"
      ],
      "answerIndex": 3,
      "solution": "Capacitance is defined as the charge stored per unit voltage across the plates: $C = Q/V$. Thus $1\\text{ farad} = 1\\text{ coulomb per volt}$ ($1\\text{ F} = 1\\text{ C/V}$). Choice A inverts the ratio to $V/Q = 1/C$ (elastance in darafs, not farads); Choice B equals $1\\text{ coulomb}$ (since $W = QV \\implies W/V = Q$), not $1\\text{ farad}$; Choice C multiplies charge and energy, which is dimensionally unrelated to capacitance.",
      "calculatorTip": "From $Q = CV$, solve for $C = Q/V \\implies \\text{F} = \\text{C/V}$.",
      "trap": "Keep $Q$ in the numerator ($C = Q/V$): inverting to $\\text{V/C}$ is the classic distractor."
    },
    {
      "id": "gfee1-085",
      "number": 85,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Electrochemical Equivalent Definition",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Electrochemical equivalent (ECE) is defined as the:",
      "choices": [
        "ratio of atomic weight of an element to the atomic weight of hydrogen",
        "ratio of atomic weight to valency",
        "mass of the element liberated per unit quantity of hydrogen",
        "none of the above"
      ],
      "answerIndex": 3,
      "solution": "By Faraday's first law ($m = Z Q = Z I t$), the electrochemical equivalent $Z$ is the mass of a substance liberated or deposited at an electrode per unit quantity of ELECTRICITY ($1\\text{ coulomb}$), measured in $\\text{kg/C}$ or $\\text{g/C}$. None of the first three options states that definition correctly. Choice A defines relative atomic weight, not electrochemical equivalent; Choice B defines chemical equivalent ($E = A/v$), which still must be divided by Faraday's constant $F = 96{,}485\\text{ C/mol}$ to obtain ECE; Choice C says 'per unit quantity of hydrogen' instead of 'per unit quantity of electricity (1 coulomb)'.",
      "calculatorTip": "Keep the two equivalents separate: Chemical equivalent $= A/v$; Electrochemical equivalent $Z = \\frac{A}{v F}$ (mass per coulomb of electricity).",
      "trap": "Read every word carefully! The trap swaps 'electricity' for 'hydrogen' and offers chemical equivalent ($A/v$) as bait."
    },
    {
      "id": "gfee1-086",
      "number": 86,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Faraday's First & Second Laws",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The mass of material deposited over an electrode during electrolysis is:",
      "choices": [
        "proportional to time only",
        "proportional to quantity of electricity and electrochemical equivalent",
        "proportional to current only",
        "proportional to voltage"
      ],
      "answerIndex": 1,
      "solution": "Combining Faraday's first and second laws of electrolysis gives $m = Z Q = Z I t$, so the deposited mass $m$ is directly proportional to both the quantity of electricity ($Q = It$) and the substance's electrochemical equivalent ($Z$). Choice A ignores current $I$ and the substance's electrochemical equivalent $Z$; Choice C ignores duration $t$ and the substance's electrochemical equivalent $Z$; Choice D is false—deposition depends directly on total charge $Q = It$, not applied voltage.",
      "calculatorTip": "Master formula of electrolysis: $m = Z Q = Z I t$ ($Q$ in coulombs, $Z$ in $\\text{g/C}$ or $\\text{kg/C}$).",
      "trap": "Never pick 'time only' or 'current only'—charge $Q = It$ requires BOTH current and time, plus $Z$ for the material."
    },
    {
      "id": "gfee1-087",
      "number": 87,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Faraday's First Law of Electrolysis",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The mass of an ion liberated at an electrode is directly proportional to the quantity of electricity which passes through the electrolyte. This statement is associated with:",
      "choices": [
        "laws of electrolysis",
        "Gauss's theorem",
        "Laplace's law",
        "Weber and Ewing's theory"
      ],
      "answerIndex": 0,
      "solution": "This is the exact verbal statement of Faraday's First Law of Electrolysis ($m \\propto Q$), one of the two fundamental laws of electrolysis. Choice B relates closed-surface electric flux to enclosed charge in electrostatics; Choice C refers to the Biot-Savart/Laplace differential magnetic-field law for a current element; Choice D explains molecular domain alignment in ferromagnetic materials, not ionic deposition.",
      "calculatorTip": "Faraday's two laws of electrolysis: (1) $m \\propto Q$; (2) for the same $Q$, $m \\propto$ chemical equivalent $A/v$.",
      "trap": "Do not let Faraday's name being absent fool you—'laws of electrolysis' directly names Faraday's electrolysis laws."
    },
    {
      "id": "gfee1-088",
      "number": 88,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Electrolytic Cell Polarity",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "In electroplating, the positive electrode is called the:",
      "choices": [
        "terminal",
        "anode",
        "iontrap",
        "cathode"
      ],
      "answerIndex": 1,
      "solution": "In an electrolytic cell (such as an electroplating bath), external DC drives the reaction: the positive electrode connected to the positive supply terminal is the anode (where oxidation/dissolution of plating metal occurs), and the negative workpiece being plated is the cathode (where reduction/deposition occurs). Choice A is a generic external connection point, not the specific electrochemical electrode name; Choice C is not an electroplating electrode term; Choice D is the negative electrode in an electrolytic cell (the article receiving the metal coating).",
      "calculatorTip": "Universal chemistry rule: ANode = OXidation, REDuction = CAThode. In electrolytic cells (charging/plating), anode is positive (+); in galvanic cells (discharging battery), anode is negative (-).",
      "trap": "Do not assume the anode is always negative—that is only true for a discharging galvanic battery; in electroplating/electrolysis, the anode is POSITIVE."
    },
    {
      "id": "gfee1-089",
      "number": 89,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Local Action in Cells",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Impurities in a cell electrode or electrolyte can cause an internal short-circuit condition called:",
      "choices": [
        "local action",
        "polarization",
        "depolarization",
        "electrolysis"
      ],
      "answerIndex": 0,
      "solution": "Metallic or mineral impurities (such as specks of iron or carbon on zinc) form tiny parasitic galvanic cells inside the main cell, continuously circulating wasteful local currents and eating away the zinc even on open circuit—a defect called local action. Choice B is the accumulation of insulating hydrogen bubbles on the positive electrode during discharge, not an impurity short circuit; Choice C is the beneficial chemical removal of hydrogen gas bubbles from the positive electrode; Choice D is the intended decomposition of an electrolyte driven by an external electric current.",
      "calculatorTip": "Two primary-cell defects: Local action (impurities $\\to$ internal short circuits, fixed by zinc amalgamation) vs. Polarization ($\\text{H}_2$ bubbles $\\to$ high resistance/back EMF, fixed by $\\text{MnO}_2$ depolarizer).",
      "trap": "Keep the two defects straight: impurities = local action; hydrogen bubbles = polarization."
    },
    {
      "id": "gfee1-090",
      "number": 90,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Purpose of Distilled Water in Batteries",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Distilled or approved water is used in battery electrolytes because it:",
      "choices": [
        "speeds up electrochemical action",
        "prevents polarization",
        "improves specific gravity",
        "prevents or slows down local action"
      ],
      "answerIndex": 3,
      "solution": "Ordinary tap or well water contains dissolved minerals and metal ions (iron, chlorine, calcium) that deposit on battery plates and trigger parasitic local action (self-discharge and corrosion). Pure distilled water eliminates those impurities and prevents local action. Choice A is false—distilled water removes harmful impurities rather than accelerating the normal reaction; Choice B is false—polarization is prevented by chemical depolarizers like $\\text{MnO}_2$, not by distilled water; Choice C is false—adding water dilutes acid and lowers specific gravity back to normal, never raising it above acid strength.",
      "calculatorTip": "Impure tap water $\\to$ dissolved metal ions $\\to$ local action & self-discharge. Always top up flooded cells with distilled/deionized water.",
      "trap": "Do not confuse restoring electrolyte level (distilled water prevents local action) with raising specific gravity (charging releases acid back into solution)."
    },
    {
      "id": "gfee1-091",
      "number": 91,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Measuring Electrolyte Condition",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The condition (state of charge) of a liquid storage-battery electrolyte is measured in terms of its:",
      "choices": [
        "acid content",
        "specific gravity",
        "voltage output",
        "current value"
      ],
      "answerIndex": 1,
      "solution": "Because sulfuric acid is consumed during discharge and regenerated during charging, the condition of a liquid lead-acid electrolyte is directly measured in terms of its specific gravity (typically $\\approx 1.26\\text{–}1.28$ fully charged down to $\\approx 1.15$ discharged) using a hydrometer. Choice A is inferred from the reading rather than being the direct physical metric measured by a hydrometer; Choice C measures overall cell electrical potential rather than directly measuring the liquid electrolyte itself; Choice D depends on the connected external load rather than measuring the electrolyte's condition.",
      "calculatorTip": "Hydrometer $\\to$ measures specific gravity (SG) of liquid $\\text{H}_2\\text{SO}_4$ electrolyte (remember: rule of thumb $V_{\\text{cell, OC}} \\approx \\text{SG} + 0.84$).",
      "trap": "Always measure electrolyte strength with a hydrometer (specific gravity), never by shorting the terminals."
    },
    {
      "id": "gfee1-092",
      "number": 92,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Factors Determining Cell EMF",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "One factor affecting the open-circuit voltage (EMF) of a primary cell is the:",
      "choices": [
        "area of the plates",
        "distance between the plates",
        "types of plates and electrolyte",
        "thickness of the plates"
      ],
      "answerIndex": 2,
      "solution": "A cell's open-circuit EMF is governed solely by electrochemistry—specifically the standard electrode potentials of the plate materials and the chemical nature/concentration of the electrolyte (Nernst equation). That is why a tiny AAA cell and a huge D cell of the same chemistry both produce $1.5\\text{ V}$. Choice A changes ampere-hour capacity and internal resistance, not open-circuit voltage; Choice B affects internal resistance, not the electrochemical EMF; Choice D changes active material mass (capacity and life), not cell voltage.",
      "calculatorTip": "Chemistry sets voltage (AAA = AA = C = D = $1.5\\text{ V}$); plate geometry/size sets ampere-hour capacity and internal resistance.",
      "trap": "Bigger plates give more current capacity and longer runtime, NEVER a higher open-circuit voltage per cell."
    },
    {
      "id": "gfee1-093",
      "number": 93,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Preventing Local Action in Zinc Cells",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Local action in a primary voltaic cell can be rectified by:",
      "choices": [
        "using the cell for just a few minutes",
        "converting it to a dry cell only",
        "charging the cell",
        "amalgamating the zinc electrode with mercury"
      ],
      "answerIndex": 3,
      "solution": "Coating (amalgamating) commercial zinc with a thin layer of mercury dissolves pure zinc at the surface while covering iron/carbon impurity specks and raising hydrogen overpotential, stopping parasitic local-action currents. Choice A does not eliminate impurities—local action continues eating the zinc even when the cell sits idle; Choice B is not the remedy—zinc cans in older dry cells still suffered local action unless pure zinc or amalgamation/inhibitors were used; Choice C does not work because primary cells are non-rechargeable and charging does not remove metallic impurities.",
      "calculatorTip": "Classic pairing: Local action $\\to$ amalgamate zinc with mercury (or use ultra-pure zinc); Polarization $\\to$ add $\\text{MnO}_2$ depolarizer.",
      "trap": "Do not confuse local action (fixed at the zinc negative plate via amalgamation) with polarization (fixed at the positive carbon/copper plate via depolarizer)."
    },
    {
      "id": "gfee1-094",
      "number": 94,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Energy Conversion in a Dry Cell",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The action of a dry cell is to convert:",
      "choices": [
        "chemical energy into electrical energy",
        "electrical energy into magnetic energy",
        "chemical energy into mechanical energy",
        "electrical energy into mechanical energy"
      ],
      "answerIndex": 0,
      "solution": "A dry cell is a galvanic electrochemical cell that converts stored chemical energy from spontaneous redox reactions directly into electrical energy (DC voltage and current). Choice B describes an electromagnet or inductor coil; Choice C describes an internal combustion engine or muscle, not a battery; Choice D describes an electric motor.",
      "calculatorTip": "Discharging battery/cell: chemical $\\to$ electrical. Charging secondary battery: electrical $\\to$ chemical.",
      "trap": "Keep energy-conversion devices distinct: battery = chemical $\\to$ electrical; motor = electrical $\\to$ mechanical; generator = mechanical $\\to$ electrical."
    },
    {
      "id": "gfee1-095",
      "number": 95,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Eliminating Dry-Cell Polarization",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Polarization in a dry cell is eliminated by:",
      "choices": [
        "coating the electrodes of the cell",
        "discharging the cell",
        "chemical means",
        "disposing of the cell"
      ],
      "answerIndex": 2,
      "solution": "Polarization occurs when hydrogen gas bubbles coat the positive carbon rod, raising internal resistance and creating an opposing EMF. Dry cells eliminate it by chemical means—packing manganese dioxide ($\\text{MnO}_2$) around the carbon rod to oxidize hydrogen into harmless water. Choice A describes zinc amalgamation used against local action, not dry-cell depolarization; Choice B actually produces more hydrogen gas and worsens polarization; Choice D throws away the cell instead of solving polarization chemically during operation.",
      "calculatorTip": "Polarization remedy in Leclanché/dry cells = chemical depolarizer ($\\text{MnO}_2$) oxidizing $\\text{H}_2$ to $\\text{H}_2\\text{O}$.",
      "trap": "Do not confuse chemical depolarization (removing $\\text{H}_2$ gas at the positive rod) with amalgamating the zinc electrode (preventing local action)."
    },
    {
      "id": "gfee1-096",
      "number": 96,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Primary vs Secondary Cell Defects",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The two main defects of a primary cell are:",
      "choices": [
        "polarization and sulphation",
        "local action and polarization",
        "sulphation and buckling",
        "buckling and polarization"
      ],
      "answerIndex": 1,
      "solution": "Classic electrical technology identifies two principal defects of primary cells: local action (parasitic self-discharge due to impurities in zinc) and polarization (hydrogen gas bubble buildup on the positive electrode). Choice A includes sulphation, which is a defect of lead-acid secondary storage batteries; Choice C lists two lead-acid secondary battery defects rather than primary cell defects; Choice D includes buckling, which is mechanical warping of lead-acid storage-battery plates.",
      "calculatorTip": "Defect sort: Primary cell $\\to$ local action + polarization. Lead-acid secondary cell $\\to$ sulphation, buckling, sedimentation, corrosion.",
      "trap": "Watch for 'primary cell' vs. 'lead-acid battery'—sulphation and plate buckling belong strictly to lead-acid secondary cells."
    },
    {
      "id": "gfee1-097",
      "number": 97,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Nominal Dry Cell Voltage",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "An average carbon-zinc dry cell gives an approximate voltage of:",
      "choices": [
        "$1.5\\text{ V}$",
        "$1.7\\text{ V}$",
        "$1.1\\text{ V}$",
        "$1.3\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "A standard Leclanché (carbon-zinc) or alkaline dry cell has a nominal open-circuit voltage of approximately $1.5\\text{ V}$. Choice B exceeds the nominal EMF of a standard carbon-zinc dry cell; Choice C is close to a Daniell cell ($1.1\\text{ V}$) or a nearly dead dry cell under load; Choice D is close to a mercury-oxide cell ($1.35\\text{ V}$), not a standard dry cell.",
      "calculatorTip": "Nominal cell voltages to memorize: Carbon-zinc/alkaline $= 1.5\\text{ V}$; Ni-Cd/NiMH $= 1.2\\text{ V}$; Lead-acid $= 2.0\\text{ V}$; Li-ion $\\approx 3.6\\text{–}3.7\\text{ V}$.",
      "trap": "Do not mix up rechargeable Ni-Cd ($1.2\\text{ V}$) or lead-acid ($2.0\\text{ V}$) with standard $1.5\\text{ V}$ dry cells."
    },
    {
      "id": "gfee1-098",
      "number": 98,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "High-Voltage Magnesium Dry Cell",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "To obtain a relatively high voltage of about $1.9\\text{ V}$ from a single dry cell, one would use a:",
      "choices": [
        "nickel-cadmium cell",
        "Leclanché cell",
        "Weston standard cell",
        "magnesium cell"
      ],
      "answerIndex": 3,
      "solution": "A magnesium-manganese dioxide ($\\text{Mg–MnO}_2$) dry cell uses magnesium's strongly negative electrode potential to deliver a nominal voltage of about $1.9\\text{–}2.0\\text{ V}$ per cell, roughly $0.4\\text{ V}$ higher than a standard zinc dry cell. Choice A is a rechargeable alkaline secondary cell delivering about $1.2\\text{ V}$; Choice B is the standard carbon-zinc dry cell delivering about $1.5\\text{ V}$; Choice C is a precision laboratory voltage reference delivering $1.0186\\text{ V}$, not $1.9\\text{ V}$.",
      "calculatorTip": "Voltage check: Weston $= 1.0186\\text{ V}$, Ni-Cd $= 1.2\\text{ V}$, Leclanché $= 1.5\\text{ V}$, Magnesium dry cell $\\approx 1.9\\text{–}2.0\\text{ V}$.",
      "trap": "Weston standard cell is famous in instrumentation, but its reference EMF is only $1.0186\\text{ V}$—nearly half of $1.9\\text{ V}$."
    },
    {
      "id": "gfee1-099",
      "number": 99,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Parallel Connection of Cells",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Identical cells are connected in parallel to:",
      "choices": [
        "increase the current capacity",
        "increase the internal resistance",
        "increase the voltage output",
        "decrease the current capacity"
      ],
      "answerIndex": 0,
      "solution": "Connecting $n$ identical cells in parallel keeps terminal voltage equal to one cell ($E$) while dividing total internal resistance by $n$ ($r/n$) and multiplying the available current and ampere-hour capacity by $n$. Choice B is opposite—parallel connection REDUCES equivalent internal resistance to $r/n$; Choice C is achieved by connecting cells in SERIES, not in parallel; Choice D is opposite—parallel branches share load current, increasing total current capacity.",
      "calculatorTip": "Parallel cells ($n$): $E_T = E$, $I_T = n I_{\\text{cell}}$, $r_T = r/n$. Series cells ($n$): $E_T = nE$, $I_T = I_{\\text{cell}}$, $r_T = nr$.",
      "trap": "Never wire cells of different voltages in parallel—the higher-voltage cell will dump damaging circulating current into the lower-voltage cell."
    },
    {
      "id": "gfee1-100",
      "number": 100,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Series Connection of Cells",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Cells are connected in series to:",
      "choices": [
        "decrease the internal resistance",
        "increase the current capacity",
        "decrease the voltage output",
        "increase the voltage output"
      ],
      "answerIndex": 3,
      "solution": "Connecting $n$ cells in series (positive to negative) adds their individual EMFs ($E_{\\text{tot}} = n E$), increasing total output voltage while current capacity stays equal to that of a single cell. Choice A describes parallel connection—series connection INCREASES total internal resistance ($r_T = nr$); Choice B describes parallel connection, not series connection; Choice C is false for series-aiding cells (voltages add rather than subtract).",
      "calculatorTip": "Example: six $2\\text{ V}$ lead-acid cells in series make one $12\\text{ V}$ automotive battery.",
      "trap": "Series raises voltage AND internal resistance ($n r$), while leaving the Ah rating equal to a single cell."
    },
    {
      "id": "gfee1-101",
      "number": 101,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Depolarizer Reaction in Carbon-Zinc Cell",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The function of the depolarizer in a carbon-zinc cell is that:",
      "choices": [
        "it synthesizes the decomposed electrolyte",
        "it absorbs the oxygen produced in the cell",
        "it converts the produced hydrogen into water",
        "it prevents fast chemical action on the zinc container"
      ],
      "answerIndex": 2,
      "solution": "During discharge of a carbon-zinc cell, hydrogen ions reduce at the carbon rod and would form an insulating blanket of $\\text{H}_2$ gas. The depolarizer ($\\text{MnO}_2$) is oxygen-rich and reacts with that hydrogen to form water ($2\\text{MnO}_2 + 2\\text{H}^+ + 2e^- \\to \\text{Mn}_2\\text{O}_3 + \\text{H}_2\\text{O}$), preventing polarization. Choice A is false—the depolarizer consumes hydrogen rather than rebuilding $\\text{NH}_4\\text{Cl}$; Choice B reverses the gas involved—hydrogen (not oxygen) causes polarization at the cathode; Choice D describes local-action protection (zinc purity/inhibitors), not the depolarizer around the carbon rod.",
      "calculatorTip": "Depolarizer job: $\\text{MnO}_2$ supplies oxygen to turn troublesome $\\text{H}_2$ bubbles into $\\text{H}_2\\text{O}$.",
      "trap": "Remember the depolarizer removes HYDROGEN gas by converting it to water—do not pick 'absorbs oxygen'."
    },
    {
      "id": "gfee1-102",
      "number": 102,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Dry Cell Depolarizer Material",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Which of the following acts as the depolarizer in a carbon-zinc dry cell?",
      "choices": [
        "ammonium chloride",
        "manganese dioxide",
        "zinc chloride",
        "carbon powder"
      ],
      "answerIndex": 1,
      "solution": "Manganese dioxide ($\\text{MnO}_2$) packed around the central carbon electrode acts as the oxidizing depolarizer, converting hydrogen into water to maintain steady cell voltage. Choice A is the primary electrolyte paste (sal ammoniac, $\\text{NH}_4\\text{Cl}$), not the depolarizer; Choice C acts as a hygroscopic paste/electrolyte additive that helps absorb ammonia and hold moisture; Choice D is mixed with $\\text{MnO}_2$ solely to lower internal electrical resistance (improve conductivity).",
      "calculatorTip": "Dry-cell parts list: Zinc can = negative electrode; Carbon rod = positive electrode; $\\text{NH}_4\\text{Cl} + \\text{ZnCl}_2$ = electrolyte; $\\text{MnO}_2$ = depolarizer; Carbon powder = conductivity booster.",
      "trap": "Each listed ingredient is really inside a dry cell! Know each ingredient's exact role so you don't confuse the electrolyte ($\\text{NH}_4\\text{Cl}$) with the depolarizer ($\\text{MnO}_2$)."
    },
    {
      "id": "gfee1-103",
      "number": 103,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Defining Advantage of Secondary Cells",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "One key advantage of a secondary cell over a primary cell is that it:",
      "choices": [
        "cannot be recharged",
        "can be recharged",
        "is always more compact and easier to carry",
        "can be used for portable equipment"
      ],
      "answerIndex": 1,
      "solution": "A secondary cell (storage battery or accumulator) uses a reversible chemical reaction, so sending DC current backward through it restores its active materials—meaning it can be recharged and reused for hundreds of cycles. Choice A describes a primary cell, the exact opposite of a secondary cell; Choice C is generally false—classic lead-acid secondary cells are heavier and bulkier than primary dry cells; Choice D applies equally well to primary dry cells, which actually dominate disposable portable devices.",
      "calculatorTip": "Primary = irreversible (single-use); Secondary = reversible (rechargeable accumulator).",
      "trap": "Do not confuse 'secondary' with 'backup/less useful'—in battery terminology, secondary specifically means rechargeable."
    },
    {
      "id": "gfee1-104",
      "number": 104,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Lead-Acid Secondary Cell Composition",
      "sourceTag": "G-Forms · GF-EE-06 (GF-EE-06-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The composition of a classic lead-acid secondary cell (when fully charged) is:",
      "choices": [
        "zinc, carbon, and dilute sulfuric acid",
        "zinc, copper, and dilute boric acid",
        "lead, lead peroxide, and dilute sulfuric acid",
        "zinc, copper, and dilute sulfuric acid"
      ],
      "answerIndex": 2,
      "solution": "A charged lead-acid storage cell consists of a spongy lead ($\\text{Pb}$) negative plate, a lead peroxide/dioxide ($\\text{PbO}_2$) positive plate, and dilute sulfuric acid ($\\text{H}_2\\text{SO}_4$) as the electrolyte. Choice A describes a carbon-zinc primary setup rather than a reversible lead-acid accumulator; Choice B is not a standard secondary battery chemistry; Choice D describes a simple voltaic primary cell, not a secondary storage cell.",
      "calculatorTip": "Charged lead-acid cell: Positive = chocolate-brown $\\text{PbO}_2$; Negative = slate-gray spongy $\\text{Pb}$; Electrolyte = dilute $\\text{H}_2\\text{SO}_4$. Discharged: both plates turn toward whitish $\\text{PbSO}_4$.",
      "trap": "Do not confuse the simple voltaic primary cell (zinc + copper + dilute $\\text{H}_2\\text{SO}_4$) with the lead-acid secondary cell ($\\text{Pb} + \\text{PbO}_2 + \\text{H}_2\\text{SO}_4$)."
    },
    {
      "id": "gfee1-105",
      "number": 105,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Nickel-Cadmium Cell Advantage",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Nickel-cadmium sealed cells became popular in power supplies for portable electronics like calculators because:",
      "choices": [
        "they have a standard shape",
        "they are rechargeable",
        "they are dry",
        "they are easily manufactured"
      ],
      "answerIndex": 1,
      "solution": "A nickel-cadmium (Ni-Cd) cell is a sealed secondary cell whose defining advantage over disposable carbon-zinc or alkaline dry cells is that it is rechargeable for many cycles. Choice A is shared by ordinary disposable dry cells (AA/AAA) and is not unique to Ni-Cd; Choice C is also true of standard non-rechargeable dry cells and does not explain choosing Ni-Cd; Choice D is false—sealed Ni-Cd cells are more complex and costly to manufacture than disposable dry cells.",
      "calculatorTip": "Ni-Cd ($1.2\\text{ V/cell}$) = sealed rechargeable alkaline secondary cell with low internal resistance and high cycle life.",
      "trap": "Disposable alkaline cells are also dry and come in standard shapes; rechargeability is what sets Ni-Cd apart."
    },
    {
      "id": "gfee1-106",
      "number": 106,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Gassing During Charging",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Gassing occurs in the process of:",
      "choices": [
        "discharging an accumulator",
        "charging a primary dry cell",
        "charging an accumulator",
        "discharging a dry cell"
      ],
      "answerIndex": 2,
      "solution": "As a lead-acid accumulator approaches full charge (around $2.35\\text{–}2.4\\text{ V/cell}$), almost all $\\text{PbSO}_4$ has already converted back to $\\text{Pb}$ and $\\text{PbO}_2$, so extra charging current electrolyzes water in the electrolyte into bubbles of hydrogen and oxygen—a phenomenon called gassing. Choice A converts active materials into $\\text{PbSO}_4$ and water rather than electrolyzing water into gas; Choice B is unsafe because standard primary dry cells are not meant to be recharged; Choice D may cause polarization in simple cells, not the open-vent water-electrolysis gassing of accumulators.",
      "calculatorTip": "Free gassing near $2.4\\text{–}2.7\\text{ V/cell}$ is a classic sign that a lead-acid battery is nearing full charge (and demands ventilation!).",
      "trap": "Gassing happens during CHARGING (especially near the end of charge), never during normal discharging."
    },
    {
      "id": "gfee1-107",
      "number": 107,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Checking Secondary Cell Condition",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The condition (state of charge) of a flooded lead-acid secondary cell is best determined by checking:",
      "choices": [
        "the color of the electrolyte",
        "its terminal voltage alone",
        "the level of the electrolyte",
        "the terminal voltage and the strength (specific gravity) of the electrolyte"
      ],
      "answerIndex": 3,
      "solution": "Checking BOTH terminal voltage (under load/open circuit) and electrolyte strength (specific gravity via hydrometer) reliably reveals a lead-acid cell's state of charge and health—open-circuit voltage alone can be misleading due to surface charge or high internal resistance. Choice A gives no quantitative measure of state of charge (healthy acid is clear regardless of charge level); Choice B can give a false 'good' reading if a weak cell holds surface voltage on open circuit; Choice C only shows whether water has evaporated, not how charged the plates are.",
      "calculatorTip": "Standard battery check = hydrometer (specific gravity) + voltmeter (especially high-rate load voltage).",
      "trap": "Do not rely on open-circuit terminal voltage alone—pairing voltage with electrolyte specific gravity is the gold standard for flooded cells."
    },
    {
      "id": "gfee1-108",
      "number": 108,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Recharge Threshold Specific Gravity",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "A lead-acid accumulator should be recharged when the specific gravity of its electrolyte drops to about:",
      "choices": [
        "$1.25$",
        "$1.15$",
        "$1.80$",
        "$1.35$"
      ],
      "answerIndex": 1,
      "solution": "A fully charged lead-acid battery typically has an electrolyte specific gravity around $1.25\\text{–}1.28$. As it discharges, $\\text{H}_2\\text{SO}_4$ is consumed and SG falls; recharging should begin when SG drops to about $1.15\\text{–}1.18$ (corresponding to $\\approx 1.8\\text{ V/cell}$) to prevent permanent plate sulfation. Choice A corresponds to a nearly or fully charged battery, not one needing recharge; Choice C is close to pure concentrated sulfuric acid ($1.84$), far too strong for any battery electrolyte; Choice D exceeds normal full-charge battery electrolyte gravity and risks corroding the plates and separators.",
      "calculatorTip": "Lead-acid SG window: $\\sim 1.25\\text{–}1.28$ (full charge) down to $\\sim 1.15\\text{–}1.18$ (discharged $\\to$ recharge immediately).",
      "trap": "Do not confuse $1.80\\text{ V}$ (discharge cutoff voltage per cell!) with $1.80$ specific gravity (concentrated acid!)."
    },
    {
      "id": "gfee1-109",
      "number": 109,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Safe Electrolyte Dilution Procedure",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The electrolyte of a lead-acid storage battery is safely prepared by slowly adding:",
      "choices": [
        "sulfuric acid to water",
        "water to sulfuric acid",
        "hydrochloric acid to water",
        "water to hydrochloric acid"
      ],
      "answerIndex": 0,
      "solution": "Lead-acid batteries use dilute sulfuric acid ($\\text{H}_2\\text{SO}_4$). Because mixing concentrated $\\text{H}_2\\text{SO}_4$ and water is intensely exothermic, you must ALWAYS pour acid slowly into a larger volume of water while stirring so the water absorbs the heat safely. Choice B is dangerously wrong—pouring water onto dense concentrated sulfuric acid causes flash boiling and violent acid splatter; Choice C uses hydrochloric acid instead of sulfuric acid; Choice D uses the wrong acid (hydrochloric acid ruins lead plates) AND uses the unsafe pouring order.",
      "calculatorTip": "Lab safety rhyme: 'Do as you oughta—add acid to water!' (Never water to acid, and always $\\text{H}_2\\text{SO}_4$ for lead-acid cells).",
      "trap": "Both chemistry (sulfuric acid, not hydrochloric) AND order (acid into water) are tested at once—double-check the word order before clicking."
    },
    {
      "id": "gfee1-110",
      "number": 110,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Topping Up Low Battery Electrolyte",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "When the electrolyte level of a flooded lead-acid storage battery is low due to normal use, it is proper to:",
      "choices": [
        "top up with distilled water",
        "charge the battery for a short time before adding electrolyte",
        "drain the battery completely and fill it with fresh electrolyte",
        "add a special weak acid solution"
      ],
      "answerIndex": 0,
      "solution": "During normal operation and charging, electrolyte level drops solely because water evaporates or splits into $\\text{H}_2$ and $\\text{O}_2$ gas—the sulfuric acid stays behind. Therefore, only pure distilled water should be added to restore the level. Choice B charges exposed dry plate tops (increasing heat and explosion risk) instead of first covering them with distilled water; Choice C is unnecessary and hazardous unless the electrolyte was spilled or contaminated; Choice D adds extra acid that was never lost, making the electrolyte overly concentrated and damaging the plates.",
      "calculatorTip": "Evaporation/gassing loses $\\text{H}_2\\text{O}$ only $\\to$ top up with distilled water (add acid ONLY after an actual physical acid spill).",
      "trap": "Never add sulfuric acid just because the level looks low—acid does not evaporate."
    },
    {
      "id": "gfee1-111",
      "number": 111,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Preventing Terminal Corrosion",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "To keep the terminals of a lead-acid storage battery free from corrosion, it is advisable to:",
      "choices": [
        "clean the terminals frequently",
        "keep the electrolyte level low",
        "apply petroleum jelly",
        "charge the battery at frequent intervals"
      ],
      "answerIndex": 2,
      "solution": "Coating clean, tightened lead-acid battery terminals with a thin layer of petroleum jelly (Vaseline) forms an airtight moisture-and-acid barrier that actively prevents acid mist from reaching the metal and causing corrosion. Choice A only removes corrosion after it has already formed instead of sealing the metal against acid fumes; Choice B exposes the top of the plates to air, damaging the battery without stopping terminal corrosion; Choice D actually generates more acid mist during gassing and does nothing to shield external terminals.",
      "calculatorTip": "Battery terminal maintenance: neutralize deposits with baking soda + water, rinse/dry, tighten clamps, then coat with petroleum jelly.",
      "trap": "Apply petroleum jelly AFTER tightening the cable clamp (not inside the bare contact surfaces where grease could impede contact)."
    },
    {
      "id": "gfee1-112",
      "number": 112,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Internal Resistance vs State of Charge",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "The internal resistance of a discharged lead-acid battery compared with a fully charged one:",
      "choices": [
        "remains the same",
        "is less",
        "is negative",
        "is more"
      ],
      "answerIndex": 3,
      "solution": "As a lead-acid cell discharges, both plates become coated with poorly conducting lead sulfate ($\\text{PbSO}_4$) and the sulfuric acid electrolyte dilutes toward water (lower ionic conductivity), causing internal resistance to increase substantially. Choice A ignores the major chemical transformation of the plates and electrolyte during discharge; Choice B is opposite—a fully charged battery has active porous $\\text{Pb}/\\text{PbO}_2$ and conductive acid, giving lower internal resistance; Choice C is physically impossible for a passive electrochemical cell's DC internal resistance.",
      "calculatorTip": "Discharged cell $\\implies$ higher $\\text{PbSO}_4$ coating + weaker acid $\\implies$ higher $r_{\\text{int}}$ and steeper voltage sag under load.",
      "trap": "Higher internal resistance is why a discharged car battery may read near $12\\text{ V}$ with no load yet collapse immediately when you turn the starter key."
    },
    {
      "id": "gfee1-113",
      "number": 113,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Lead-Acid Sulfation Mechanism",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "It is not desirable to leave a lead-acid storage battery in a discharged state for a long time mainly because:",
      "choices": [
        "the electrolyte will attack the container",
        "the acid will evaporate",
        "the electrolyte will become weak",
        "the plates will become sulphated"
      ],
      "answerIndex": 3,
      "solution": "When a lead-acid battery sits discharged, the soft, finely divided lead sulfate ($\\text{PbSO}_4$) formed on both plates slowly recrystallizes into hard, coarse, insulating crystals—a damaging condition called hard sulphation that permanently reduces capacity and makes recharging very difficult. Choice A is false—a discharged electrolyte is actually weaker (more water), and battery cases are acid-resistant polypropylene/ebonite; Choice B is false—sulfuric acid is non-volatile and does not evaporate at room temperature; Choice C already happens during normal discharge and is reversible if recharged promptly, unlike long-term hard sulphation.",
      "calculatorTip": "Discharged lead-acid battery left idle $\\to$ hard $\\text{PbSO}_4$ crystals $\\to$ permanent sulphation. Always recharge promptly!",
      "trap": "Do not confuse normal reversible $\\text{PbSO}_4$ formed during short discharge with irreversible hard sulphation formed when left discharged for weeks."
    },
    {
      "id": "gfee1-114",
      "number": 114,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Recharging with DC Voltage",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "A partially discharged lead-acid storage battery may be brought back to full charge by:",
      "choices": [
        "adding sulfuric acid",
        "applying AC voltage across the terminals",
        "applying DC voltage across the terminals",
        "adding distilled water"
      ],
      "answerIndex": 2,
      "solution": "Recharging requires driving current backward (positive charger lead to positive battery terminal) using a controlled DC voltage higher than the battery's EMF so $\\text{PbSO}_4$ converts chemically back into $\\text{Pb}$, $\\text{PbO}_2$, and $\\text{H}_2\\text{SO}_4$. Choice A raises specific gravity artificially without converting the $\\text{PbSO}_4$ plates back to active material; Choice B reverses polarity every half-cycle, achieving zero net recharge while heating and damaging the battery; Choice D only restores evaporated water level and does not restore stored electrical energy.",
      "calculatorTip": "Charging equation: $V_{\\text{DC, charger}} = E_{\\text{batt}} + I_{\\text{ch}} r_{\\text{int}}$ (strictly DC, positive-to-positive!).",
      "trap": "Never try to 'recharge' a battery by pouring in acid—only DC electrical charging reverses the plate chemistry."
    },
    {
      "id": "gfee1-115",
      "number": 115,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Primary vs Secondary Battery Types",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Which of the following is a primary (non-rechargeable) cell?",
      "choices": [
        "lead-acid",
        "mercury oxide",
        "nickel-cadmium-alkaline",
        "nickel-iron-alkaline"
      ],
      "answerIndex": 1,
      "solution": "The mercury-oxide cell ($\\text{Zn/HgO}$, famous for its flat $1.35\\text{ V}$ discharge curve in vintage meters and hearing aids) is a primary, non-rechargeable cell. The other three are classic secondary (rechargeable) storage batteries. Choice A is the most common rechargeable secondary storage battery; Choice C is a widely used rechargeable alkaline secondary battery; Choice D is the Edison rechargeable alkaline secondary battery.",
      "calculatorTip": "Secondary classics: Lead-acid, Edison Ni-Fe, Ni-Cd, NiMH, Li-ion. Primary classics: Carbon-zinc, Alkaline ($\\text{Zn–MnO}_2$), Mercury-oxide, Silver-oxide, Lithium primary.",
      "trap": "Recognize both Ni-Fe (Edison) and Ni-Cd as alkaline SECONDARY accumulators, leaving mercury oxide as the only primary cell."
    },
    {
      "id": "gfee1-116",
      "number": 116,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Electrolyte Strength During Charging",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Charging a lead-acid cell causes the electrolyte to become:",
      "choices": [
        "water",
        "weaker",
        "stable",
        "stronger"
      ],
      "answerIndex": 3,
      "solution": "During charging, the reverse reaction $2\\text{PbSO}_4 + 2\\text{H}_2\\text{O} \\to \\text{PbO}_2 + \\text{Pb} + 2\\text{H}_2\\text{SO}_4$ consumes water and releases sulfuric acid back into solution, making the electrolyte stronger (higher acid concentration and higher specific gravity). Choice A is the opposite limit—electrolyte dilutes toward water during DISCHARGING, not charging; Choice B occurs during discharging as acid converts into water and lead sulfate; Choice C describes alkaline Ni-Fe/Ni-Cd cells (where KOH density stays nearly stable), NOT lead-acid cells.",
      "calculatorTip": "Lead-acid trend: Charging $\\to$ acid gets STRONGER (SG rises); Discharging $\\to$ acid gets WEAKER (SG falls).",
      "trap": "Do not confuse lead-acid (electrolyte SG changes sharply with charge) with alkaline Ni-Cd/Ni-Fe (electrolyte SG stays nearly constant)."
    },
    {
      "id": "gfee1-117",
      "number": 117,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Role of Battery Separators",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Separators in a storage battery cell are designed to prevent the positive and negative plates from:",
      "choices": [
        "touching the outer container",
        "shorting to the bottom sediment",
        "shorting together",
        "touching the electrolyte"
      ],
      "answerIndex": 2,
      "solution": "Battery plates are packed very closely together to minimize internal resistance. Thin, porous insulating sheets called separators sit between adjacent positive and negative plates to stop them from touching and shorting together while still letting electrolyte ions pass freely. Choice A is prevented by the case geometry and spacing, not the inter-plate separators; Choice B is prevented by bottom sediment ribs (mud space) supporting the plates above the container floor; Choice D is false—plates MUST be bathed in electrolyte for electrochemical reactions to happen, which is why separators are porous.",
      "calculatorTip": "Separator requirements: electrically insulating (prevents plate-to-plate short) + microporous (lets ions flow) + acid-resistant.",
      "trap": "Sediment shorting at the bottom is prevented by raised bottom ribs (mud space), whereas separators sit vertically between adjacent plates."
    },
    {
      "id": "gfee1-118",
      "number": 118,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Factors Affecting Lead-Acid Capacity",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "Which of the following affects the ampere-hour capacity of a lead-acid battery?",
      "choices": [
        "discharge time (rate of discharge)",
        "temperature",
        "specific gravity",
        "all of these"
      ],
      "answerIndex": 3,
      "solution": "Delivered ampere-hour capacity of a lead-acid battery depends on all three: colder temperature slows acid diffusion and slashes capacity; faster discharge (shorter discharge time) lowers available Ah via Peukert's effect; and electrolyte specific gravity sets acid availability and reaction rate. Choice A strongly affects capacity (higher discharge rate yields fewer Ah), yet temperature and specific gravity also matter; Choice B strongly affects capacity (cold weather cuts cranking Ah), but is not the only factor listed; Choice C influences acid availability and conductivity, but is incomplete without temperature and discharge rate.",
      "calculatorTip": "Standard lead-acid rating is quoted at a specific rate (e.g., $10\\text{-hr}$ or $20\\text{-hr}$ rate) and temperature ($25^\\circ\\text{C}$) precisely because all three factors change Ah.",
      "trap": "A $100\\text{ Ah}$ battery at the $20\\text{-hour}$ rate ($5\\text{ A}$) delivers significantly LESS than $100\\text{ Ah}$ if drained in $1\\text{ hour}$ or in freezing weather."
    },
    {
      "id": "gfee1-119",
      "number": 119,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Fuel Cell Energy Conversion",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "A fuel cell converts _______ energy directly into electrical energy.",
      "choices": [
        "mechanical",
        "magnetic",
        "solar",
        "chemical"
      ],
      "answerIndex": 3,
      "solution": "A fuel cell electrochemically reacts a continuously supplied fuel (such as hydrogen) and oxidant (oxygen/air), converting chemical energy directly into DC electrical energy without combustion or moving turbines. Choice A is converted by an electric generator, not a fuel cell; Choice B is stored in inductors/magnets rather than being the fuel input of a fuel cell; Choice C is converted directly into electricity by a photovoltaic (solar) cell, not a fuel cell.",
      "calculatorTip": "Fuel cell vs. battery: both convert chemical $\\to$ electrical energy, but a fuel cell runs continuously as long as external fuel ($\\text{H}_2$) and oxidant ($\\text{O}_2$) are supplied.",
      "trap": "Do not confuse fuel cells (chemical $\\to$ electrical) with solar cells (radiant/light $\\to$ electrical)."
    },
    {
      "id": "gfee1-120",
      "number": 120,
      "subtopic": "Electrolysis & Storage Batteries",
      "category": "Concept/Twist",
      "twistType": "Battery Charging Room Safety",
      "sourceTag": "G-Forms · GF-EE-07 (GF-EE-07-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrolysis & Storage Batteries"
      ],
      "prompt": "While charging lead-acid accumulators, one should:",
      "choices": [
        "keep them in a well-ventilated space",
        "short the cells to see if they are fully charged",
        "check the acid level with a lighted match",
        "connect and disconnect them with the charger supply switched on"
      ],
      "answerIndex": 0,
      "solution": "Charging lead-acid accumulators evolves highly flammable hydrogen gas (which forms an explosive mixture with air above $4\\%$ by volume). Keeping the charging area well ventilated safely disperses hydrogen before it can accumulate. Choice B draws huge fault current, creates sparks near hydrogen gas, and can destroy the plates; Choice C introduces an open flame directly into explosive hydrogen gas, risking a violent battery explosion; Choice D creates switching sparks at the terminals right where hydrogen gas escapes—always switch the charger OFF before connecting or disconnecting leads.",
      "calculatorTip": "Battery room safety rule: ventilate to disperse $\\text{H}_2$, keep sparks/flames away, and switch the charger OFF before connecting/disconnecting clamps.",
      "trap": "Even a tiny spark from disconnecting a live charger clip can ignite hydrogen hovering over battery vents."
    },
    {
      "id": "gfee1-121",
      "number": 121,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Single-Loop DC Generator Waveform",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The output voltage of a single-loop DC generator is:",
      "choices": [
        "pulsating AC",
        "steady DC",
        "steady AC",
        "pulsating DC"
      ],
      "answerIndex": 3,
      "solution": "A single rotating armature loop induces a sinusoidal AC voltage internally, and the two-segment split-ring commutator flips every negative half-cycle upward—producing unidirectional half-sine humps (full-wave rectified pulsating DC) that drop to zero twice per revolution. Choice A is incorrect because the split-ring commutator keeps polarity unidirectional rather than alternating; Choice B requires many distributed armature coils and multi-segment commutator bars to smooth out the ripple; Choice C is not a valid output of a split-ring commutator DC generator (nor a standard waveform term).",
      "calculatorTip": "Single loop + slip rings $\\to$ sinusoidal AC. Single loop + split-ring commutator $\\to$ pulsating DC ($|\\sin\\theta|$). Many coils + many commutator bars $\\to$ nearly steady DC.",
      "trap": "A single-loop DC generator produces unidirectional DC, NOT smooth/steady DC—it still pulses to zero every $180^\\circ$."
    },
    {
      "id": "gfee1-122",
      "number": 122,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Reversing Conductor Motion Direction",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "What effect on current flow does reversing the direction of movement of a conductor in the magnetic field of a generator have?",
      "choices": [
        "It reverses the direction of current flow.",
        "It has no effect on the voltage.",
        "It has no effect on current.",
        "It neutralizes the current flow."
      ],
      "answerIndex": 0,
      "solution": "By Fleming's right-hand rule (or the vector motional EMF $\\mathbf{E} = \\mathbf{v} \\times \\mathbf{B}$), reversing the velocity $\\mathbf{v}$ while keeping the magnetic field $\\mathbf{B}$ unchanged flips the polarity of the induced EMF and therefore reverses the direction of current flow. Choice B is false because reversing motion reverses the polarity of the induced voltage as well; Choice C ignores that induced EMF polarity depends directly on the direction of motion; Choice D is false—flux is still being cut at the same rate, so current flows at equal magnitude in the opposite direction.",
      "calculatorTip": "Check $\\mathbf{v} \\times \\mathbf{B}$: flip $\\mathbf{v}$ alone $\\implies$ flip polarity; flip $\\mathbf{B}$ alone $\\implies$ flip polarity; flip BOTH $\\implies$ polarity stays unchanged.",
      "trap": "Only reversing BOTH motion and magnetic field simultaneously keeps induced current in the same direction."
    },
    {
      "id": "gfee1-123",
      "number": 123,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Fundamental Generator Induction Principle",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In most electromagnetic generators, the output voltage is induced by:",
      "choices": [
        "converting chemical energy into electrical energy",
        "relative motion between the field and the armature coils",
        "converting electrical energy into mechanical energy",
        "rotating a magnetic field past stationary coils only"
      ],
      "answerIndex": 1,
      "solution": "Faraday's law requires flux cutting via relative motion between the magnetic field and the armature conductors—whether the armature spins inside stationary poles (DC generators) or field poles spin inside a stationary armature (large AC alternators). Choice A describes a battery or fuel cell, not an electromagnetic generator; Choice C describes an electric motor, the exact reverse of a generator; Choice D describes only revolving-field AC alternators and excludes standard DC generators, where the armature rotates inside stationary field poles.",
      "calculatorTip": "DC generator = stationary field, rotating armature. Large AC alternator = rotating field, stationary armature. Both rely on relative motion.",
      "trap": "Be careful not to pick 'rotating magnetic field past stationary coils' when the question covers generators broadly (including DC machines)."
    },
    {
      "id": "gfee1-124",
      "number": 124,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Self-Excited DC Generator Classification",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "What classification is given to a DC generator that receives its field excitation current from its own internal armature output?",
      "choices": [
        "controlled excitation",
        "internally excited",
        "separately excited",
        "self-excited"
      ],
      "answerIndex": 3,
      "solution": "DC generators are divided into two standard excitation classes: separately excited (field powered by an external DC source) and self-excited (field energized by the generator's own armature—shunt, series, or compound). Choice A is not one of the standard DC generator excitation classifications; Choice B is non-standard phrasing—textbooks and standards universally call this class 'self-excited'; Choice C refers to a generator whose field winding is energized by an independent external DC source.",
      "calculatorTip": "DC generator taxonomy: Separately excited vs. Self-excited (shunt, series, short-shunt compound, long-shunt compound).",
      "trap": "Do not fall for the literal-sounding distractor 'internally excited'—the established engineering classification is 'self-excited'."
    },
    {
      "id": "gfee1-125",
      "number": 125,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Need for Residual Magnetism",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "Residual magnetism is necessary in a:",
      "choices": [
        "separately excited generator",
        "self-excited generator",
        "both of these",
        "none of these"
      ],
      "answerIndex": 1,
      "solution": "A self-excited DC generator starts with zero field current at rest; it relies on small residual magnetism in its iron field poles to induce a tiny initial EMF that drives field current, builds up stronger flux, and bootstraps voltage to rated level. Choice A receives full field excitation immediately from an external DC battery or exciter, so it needs no residual magnetism; Choice C wrongly requires residual magnetism in a separately excited machine; Choice D ignores that without residual magnetism a self-excited shunt generator fails to build up voltage.",
      "calculatorTip": "Four build-up conditions for a DC shunt generator: (1) residual magnetism present, (2) field connected aiding residual flux, (3) $R_f < R_{\\text{crit}}$, (4) speed $N > N_{\\text{crit}}$.",
      "trap": "If a self-excited DC generator loses its residual magnetism, technicians briefly 'flash the field' with an external DC battery to restore it."
    },
    {
      "id": "gfee1-126",
      "number": 126,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Lap-Wound Pole Scaling of EMF",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "If the number of poles in a simplex lap-wound DC generator is increased by a factor of $2$ (with flux per pole, total armature conductors, and speed held constant), the generated EMF will:",
      "choices": [
        "increase by a factor of 4",
        "increase by a factor of 2",
        "remain the same",
        "decrease by a factor of 2"
      ],
      "answerIndex": 2,
      "solution": "Generated EMF is $E_g = \\frac{P \\Phi Z N}{60 A}$. In a simplex lap winding, the number of parallel paths always equals the number of poles ($A = P$), so $P/A = 1$ cancels out: $E_g = \\frac{\\Phi Z N}{60}$. Doubling $P$ simultaneously doubles $A$, leaving $E_g$ unchanged. Choice A wrongly squares the pole multiplier; Choice B would happen in a simplex WAVE-wound generator (where $A = 2$ stays fixed while $P$ doubles), not a lap-wound generator; Choice D misapplies the cancellation by dividing by $2$ instead of canceling $P/A = 1$.",
      "calculatorTip": "Check $A$ first! Simplex Lap: $A = P \\implies E_g = \\Phi Z N / 60$ (independent of $P$). Simplex Wave: $A = 2 \\implies E_g \\propto P$.",
      "trap": "Always spot 'lap-wound' vs. 'wave-wound' before scaling $E_g = \\frac{P\\Phi Z N}{60A}$—in lap winding, $P$ and $A$ cancel identically!"
    },
    {
      "id": "gfee1-127",
      "number": 127,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Two Effects of Armature Reaction",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The armature magnetic field (armature reaction) in a DC generator has the effect that:",
      "choices": [
        "it demagnetizes or weakens the main flux",
        "it cross-magnetizes or distorts the main flux",
        "it magnetizes or strengthens the main flux",
        "both A and B"
      ],
      "answerIndex": 3,
      "solution": "Armature current sets up a cross-field perpendicular to the main poles that distorts (cross-magnetizes) the air-gap flux and shifts the magnetic neutral axis; because pole tips saturate and brushes are shifted forward, it also produces a net demagnetizing (flux-weakening) effect—so both cross-magnetization and demagnetization occur. Choice A captures only the flux-weakening effect and misses the primary cross-magnetizing distortion; Choice B captures only the distortion effect and misses the net demagnetizing reduction in flux; Choice C is opposite to reality—armature reaction weakens rather than strengthens net main flux.",
      "calculatorTip": "Armature reaction = TWO bad effects: (1) cross-magnetizing (flux distortion + MNA shift $\\to$ sparking) and (2) demagnetizing (weaker net flux $\\to$ lower $E_g$).",
      "trap": "Do not stop after seeing one true effect—read all choices when a combined 'both A and B' option is present."
    },
    {
      "id": "gfee1-128",
      "number": 128,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Brush Placement Along MNA",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In a DC machine, brushes are always placed along the:",
      "choices": [
        "geometric neutral axis (GNA)",
        "axis perpendicular to MNA",
        "magnetic neutral axis (MNA)",
        "axis perpendicular to GNA"
      ],
      "answerIndex": 2,
      "solution": "Brushes must sit on the magnetic neutral axis (MNA)—the plane where armature conductors move parallel to the resultant magnetic flux and induce zero EMF—so that short-circuiting a coil during commutation does not produce heavy circulating currents and sparking. Choice A coincides with the MNA only at no-load; under load, armature reaction shifts the MNA away from the GNA (unless interpoles/compensating windings hold it there); Choice B places brushes under the centers of the main poles where induced EMF is maximum, causing severe short-circuit arcing; Choice D likewise puts brushes directly along the main polar axis where EMF is maximum.",
      "calculatorTip": "GNA = fixed mechanical symmetry line midway between poles. MNA = electrical zero-EMF line perpendicular to resultant flux (where brushes must sit!).",
      "trap": "At no-load GNA and MNA overlap, which makes students carelessly pick GNA—under load, brushes always follow the MNA."
    },
    {
      "id": "gfee1-129",
      "number": 129,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Angle Between MNA and Resultant Flux",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The magnetic neutral axis (MNA) makes an angle of _________ with the resultant magnetic flux passing through the armature.",
      "choices": [
        "$45^\\circ$",
        "$0^\\circ$",
        "$90^\\circ$",
        "$180^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "By definition, conductors on the magnetic neutral axis move parallel to the resultant flux lines (cutting zero flux, $e = 0$). Because a conductor on a circular armature moves tangentially—perpendicular to its radius—the radial MNA plane lies at exactly $90^\\circ$ to the resultant magnetic flux. Choice A is an arbitrary intermediate angle where coils still cut significant flux; Choice B corresponds to the main polar axis aligned with the flux, where conductors cut flux perpendicularly and induce maximum EMF; Choice D also lies along the main polar axis (opposite pole), giving maximum induced EMF instead of zero.",
      "calculatorTip": "MNA $\\perp$ resultant flux ($90^\\circ$): when armature reaction tilts the resultant flux by angle $\\theta$, the MNA rotates by the same angle $\\theta$.",
      "trap": "Do not confuse conductor VELOCITY on the MNA ($0^\\circ$ / parallel to flux) with the MNA AXIS itself ($90^\\circ$ / perpendicular to flux)."
    },
    {
      "id": "gfee1-130",
      "number": 130,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "DC Generator Pole-Tip Flux Distortion",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In a DC generator under load, the magnetic flux is _________ at the trailing pole tips and _________ at the leading pole tips.",
      "choices": [
        "weakened, weakened",
        "unchanged, unchanged",
        "weakened, crowded",
        "crowded, weakened"
      ],
      "answerIndex": 3,
      "solution": "Applying Fleming's right-hand rule (or $\\mathbf{v} \\times \\mathbf{B}$) and Ampère's right-hand grip rule to the armature conductors of a DC generator shows that armature MMF aids the main field at the trailing pole tips (crowding/strengthening flux there) and opposes the main field at the leading pole tips (weakening flux there). Choice A misses the cross-magnetizing asymmetry—armature MMF aids one pole tip while opposing the other; Choice B ignores armature reaction entirely, which only holds at zero armature current (no-load); Choice C gives the DC MOTOR pattern (where armature current flows opposite to $E_b$, crowding leading tips and weakening trailing tips), not a DC generator.",
      "calculatorTip": "Generator vs. Motor pole-tip rule: Generator $\\to$ MNA shifts FORWARD, flux CROWDED at TRAILING tip; Motor $\\to$ MNA shifts BACKWARD, flux CROWDED at LEADING tip.",
      "trap": "Read the blank order twice! Here 'trailing' comes FIRST and 'leading' comes SECOND, so generator = 'crowded, weakened'."
    },
    {
      "id": "gfee1-131",
      "number": 131,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Compensating Winding Purpose",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The primary function of a compensating winding embedded in the main pole faces of a DC machine is to neutralize the:",
      "choices": [
        "demagnetizing effect of armature reaction",
        "reactance voltage generated as a consequence of commutation",
        "cross-magnetizing effect of armature reaction",
        "all of these"
      ],
      "answerIndex": 2,
      "solution": "Compensating windings are embedded in slots cut into the main pole faces and connected in series with the armature so they carry equal and opposite current right across from the armature conductors—directly canceling the cross-magnetizing armature reaction flux under the pole faces (preventing pole-tip crowding and commutator flashover). Choice A is countered by adding extra main field ampere-turns rather than pole-face compensating windings; Choice B is the primary duty of INTERPOLES (commutating poles) in the interpolar zone, not main-pole compensating windings; Choice D wrongly assigns interpole and main-field duties to the compensating winding.",
      "calculatorTip": "Know who fights what: Compensating winding (in pole faces) $\\to$ cancels cross-magnetizing flux under poles; Interpoles (between poles) $\\to$ cancel reactance voltage + interpolar armature MMF.",
      "trap": "Because both compensating windings and interpoles are wired in series with the armature, keep their locations and primary roles distinct."
    },
    {
      "id": "gfee1-132",
      "number": 132,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "What Reverses During Commutation",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In the commutation process of a DC generator, it is primarily the:",
      "choices": [
        "current that is getting reversed",
        "terminal voltage that is getting reversed",
        "both of these",
        "none of these"
      ],
      "answerIndex": 0,
      "solution": "Commutation specifically refers to the brief interval when a brush short-circuits an armature coil as it crosses the MNA, during which the current in that coil must reverse smoothly from $+I_c$ to $-I_c$ (preventing inductive sparking as the segment leaves the brush). Choice B is false—terminal output voltage stays unidirectional DC; commutation reverses the coil CURRENT as it moves from one parallel path to the next; Choice C wrongly claims terminal voltage reverses alongside coil current; Choice D contradicts the definition of commutation as coil-current reversal under the brush.",
      "calculatorTip": "Commutation = reversal of coil current from $+I_c$ to $-I_c$ within commutation period $T_c$, opposed by coil inductance $L$ via reactance voltage $L\\frac{2I_c}{T_c}$.",
      "trap": "Do not think terminal voltage reverses—the commutator exists specifically so external voltage stays DC while internal coil current reverses."
    },
    {
      "id": "gfee1-133",
      "number": 133,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Condition for Maximum Induced EMF",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In any DC generator, the instantaneous EMF generated in an armature coil is maximum when the:",
      "choices": [
        "flux linked with the conductor is minimum",
        "rate of change of flux is maximum",
        "flux linked with the conductor is maximum",
        "rate of change of flux linked is minimum"
      ],
      "answerIndex": 1,
      "solution": "By Faraday's law, $e = -N\\frac{d\\Phi}{dt}$. Therefore, instantaneous generated EMF reaches its peak precisely when the rate of change (rate of cutting) of flux is maximum (when conductors pass directly under the pole centers, cutting flux lines perpendicularly). Choice A does not by itself guarantee maximum EMF—minimum algebraic flux ($-\\Phi_m$) gives $d\\Phi/dt = 0$, and even at zero flux linkage a stationary coil induces zero EMF; Choice C occurs when the coil plane is perpendicular to the field so $d\\Phi/dt = 0$ and induced EMF is actually ZERO; Choice D produces minimum (zero) induced EMF, occurring on the magnetic neutral axis.",
      "calculatorTip": "Sinusoidal flux linkage $\\Phi = \\Phi_m \\cos(\\omega t) \\implies e = -N d\\Phi/dt = N\\omega\\Phi_m \\sin(\\omega t)$: maximum $e$ happens where $\\Phi = 0$ and $|d\\Phi/dt|$ is maximum!",
      "trap": "Maximum flux linkage means ZERO rate of change ($e = 0$)! Always link peak EMF to peak RATE OF CHANGE of flux."
    },
    {
      "id": "gfee1-134",
      "number": 134,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Simple Method to Raise DC Generator EMF",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "A simple method of increasing the generated voltage of a DC generator is:",
      "choices": [
        "to increase the speed of rotation",
        "to decrease the speed of rotation",
        "to decrease the air-gap flux density",
        "to increase the length of the armature"
      ],
      "answerIndex": 0,
      "solution": "From the EMF equation $E_g = \\frac{P \\Phi Z N}{60 A}$, generated voltage is directly proportional to rotational speed $N$ and flux $\\Phi$. Increasing the prime mover's speed of rotation (or increasing field excitation) simply and directly raises $E_g$. Choice B reduces speed $N$ and lowers generated voltage $E_g$; Choice C reduces flux $\\Phi$ and therefore lowers generated voltage $E_g$; Choice D would require physically redesigning and rebuilding the entire machine rather than a simple operational adjustment.",
      "calculatorTip": "In an already-built DC generator ($P, Z, A$ fixed), only two operational knobs raise $E_g$: increase speed $N$ or increase field flux $\\Phi$.",
      "trap": "Although a longer armature core could hold more flux in a new design, it is not a 'simple method' for operating an existing generator."
    },
    {
      "id": "gfee1-135",
      "number": 135,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Dual Function of Interpoles (Compoles)",
      "sourceTag": "G-Forms · GF-EE-08 (GF-EE-08-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The function of an interpole (commutating pole or compole) is:",
      "choices": [
        "to neutralize the cross-magnetizing effect of armature reaction in the interpolar zone",
        "to neutralize the reactance voltage and help in the commutation process",
        "to neutralize the demagnetizing effect of the armature under the main poles",
        "both A and B"
      ],
      "answerIndex": 3,
      "solution": "Interpoles sit midway between the main poles and carry armature current in series with the armature. Their MMF is slightly stronger than the interpolar armature MMF so they perform TWO jobs simultaneously: (1) cancel the cross-magnetizing armature reaction in the interpolar zone, and (2) inject a slight reversing flux that induces an EMF canceling the coil's inductive reactance voltage for sparkless commutation. Choice A covers only neutralizing interpolar cross-magnetizing flux and omits generating the commutating EMF that cancels reactance voltage; Choice B covers only reactance-voltage neutralization and omits neutralizing cross-magnetizing flux in the interpolar zone; Choice C is false—interpoles sit in the interpolar gap and cannot neutralize demagnetization under the main pole faces.",
      "calculatorTip": "Interpole MMF = (cancel interpolar cross-field) + (extra commutating flux to cancel reactance voltage $L\\,di/dt$).",
      "trap": "Interpoles have the polarity of the NEXT main pole ahead in rotation for a generator (and PREVIOUS main pole behind for a motor)."
    },
    {
      "id": "gfee1-136",
      "number": 136,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Devices Countering Armature Reaction",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "Which of the following helps in reducing the effect of armature reaction in a DC generator?",
      "choices": [
        "interpoles",
        "compensating windings",
        "both A and B",
        "neither A nor B"
      ],
      "answerIndex": 2,
      "solution": "Both compensating windings (embedded in the main pole faces to neutralize cross-magnetizing flux beneath the poles) and interpoles (placed between main poles to cancel armature MMF in the interpolar zone) reduce the effects of armature reaction. Choice A handles armature reaction in the interpolar zone but omits compensating windings; Choice B handles armature reaction under the pole faces but omits interpoles, which cancel it in the interpolar zone; Choice D wrongly denies both primary armature-reaction countermeasures.",
      "calculatorTip": "Complete armature-reaction defense on heavy DC machines: compensating windings (pole face) + interpoles (interpolar zone), both wired in series with the armature.",
      "trap": "Do not think interpoles help ONLY with commutation—to produce clean commutating flux, they first cancel armature reaction in the interpolar zone."
    },
    {
      "id": "gfee1-137",
      "number": 137,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Function of Equalizer Rings in Lap Armatures",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The function of an equalizer ring in a multipolar lap-wound DC generator is:",
      "choices": [
        "to avoid unequal distribution of current at the brushes",
        "to help achieve sparkless commutation",
        "both of these",
        "none of these"
      ],
      "answerIndex": 2,
      "solution": "In a multipolar lap-wound armature ($A = P$), tiny air-gap asymmetries cause unequal EMFs among parallel paths, driving heavy circulating currents through the brushes and causing sparking. Equalizer rings connect equipotential armature points directly inside the rotor so balancing AC currents bypass the brushes—preventing unequal brush current AND promoting sparkless commutation. Choice A mentions only avoiding unequal brush current while omitting the resulting sparkless commutation; Choice B mentions only sparkless commutation while omitting the underlying prevention of unequal current sharing among brushes; Choice D wrongly rejects both textbook functions of lap-winding equalizer rings.",
      "calculatorTip": "Lap winding ($A = P$) needs equalizer rings; Wave winding ($A = 2$) naturally spans all poles equally and does NOT need equalizer rings.",
      "trap": "Do not confuse armature equalizer RINGS (inside a single lap-wound machine) with an external equalizer BUSBAR (connecting paralleled compound/series generators)."
    },
    {
      "id": "gfee1-138",
      "number": 138,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Advantages of Parallel Generator Operation",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "DC generators are often preferred to be run in parallel because of the advantages of:",
      "choices": [
        "greater reliability",
        "better operating efficiency at varying loads",
        "meeting greater load demand",
        "all of the above"
      ],
      "answerIndex": 3,
      "solution": "Running multiple smaller generators in parallel improves continuity of service (reliability if one unit trips or needs maintenance), allows units to be switched on/off so active machines run near peak efficiency, and lets plants expand capacity to meet growing load demand. Choice A covers only service continuity (redundancy during outages) and omits efficiency and load scalability; Choice B covers only matching online units to load for better efficiency while omitting reliability and capacity; Choice C covers only expanding station capacity while omitting reliability and operating efficiency.",
      "calculatorTip": "Parallel operation big 4 benefits: Reliability (continuity), Efficiency (load matching), Maintenance flexibility, and Easy expansion for higher load.",
      "trap": "Whenever reliability, efficiency, and load capacity all appear together for parallel generators, 'all of the above' captures the full engineering rationale."
    },
    {
      "id": "gfee1-139",
      "number": 139,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Best DC Generator for Parallel Operation",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "Which of the following DC generators is most suitable for running in parallel operation?",
      "choices": [
        "shunt generator",
        "series generator",
        "compound generator",
        "all of these are equally suitable"
      ],
      "answerIndex": 0,
      "solution": "A DC shunt generator has a naturally drooping external voltage characteristic (terminal voltage falls as load rises). This makes parallel operation inherently stable without extra equalizer bars: if one generator momentarily grabs extra load, its voltage droops and automatically shifts load back to the other unit. Choice B has a rising voltage characteristic and is inherently unstable in parallel without an equalizer connection; Choice C is unstable in parallel when over-compounded unless equipped with an external equalizer busbar; Choice D is false because drooping-characteristic machines (shunt) share load stably whereas rising-characteristic machines (series/over-compound) suffer runaway load transfer.",
      "calculatorTip": "Golden stability rule for parallel DC generators: DROOPING $V\\text{–}I$ curve (shunt) = naturally stable; RISING $V\\text{–}I$ curve (series, over-compound) = unstable without equalizer bar.",
      "trap": "Do not pick 'compound generator'—although compound generators CAN be paralleled using an equalizer bar, shunt generators are the most inherently suitable."
    },
    {
      "id": "gfee1-140",
      "number": 140,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "DC Shunt Generator Voltage Range",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "DC shunt generators are used where the main requirement is a nearly constant:",
      "choices": [
        "voltage over a wide load range",
        "current and voltage simultaneously",
        "current",
        "voltage over a narrow load range"
      ],
      "answerIndex": 3,
      "solution": "Because a DC shunt generator's terminal voltage droops gradually as load current grows (due to $I_a R_a$ drop, armature reaction, and resulting reduction in field current), it provides nearly constant voltage over a relatively narrow load range (for example, battery charging and DC excitation). Choice A requires a flat-compound DC generator (whose series field compensates for voltage drop across wide load swings); Choice B is impossible for a varying load impedance (constant $V$ implies $I = V/R_L$ must vary with load); Choice C describes a differential compound generator (like an arc-welding generator), not a shunt generator.",
      "calculatorTip": "Constant $V$ over NARROW load range $\\to$ Shunt generator. Constant $V$ over WIDE load range $\\to$ Flat-compound generator. Rising $V$ to offset feeder drop $\\to$ Over-compound generator.",
      "trap": "Watch 'narrow load range' vs. 'wide load range'—shunt voltage droops too much at heavy loads unless compounded."
    },
    {
      "id": "gfee1-141",
      "number": 141,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Interpole Commutation Objective",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The function of an interpole in a DC generator is to:",
      "choices": [
        "increase the armature reaction and thus obtain ideal commutation",
        "neutralize the cross-field of armature reaction and thus obtain under-commutation",
        "increase the armature reaction and thus obtain over-commutation",
        "neutralize the cross-field of armature reaction and obtain ideal commutation"
      ],
      "answerIndex": 3,
      "solution": "Interpoles cancel the cross-magnetizing armature reaction flux in the interpolar zone and inject the exact reversing EMF needed to neutralize coil reactance voltage, yielding linear (ideal, sparkless) commutation across all load levels. Choice A gets the direction backwards—interpoles oppose and neutralize armature reaction rather than increasing it; Choice B aims for under-commutation, which leaves unreversed current and causes sparking at the trailing brush edge; Choice C both increases armature reaction wrongly and targets over-commutation, which also causes sparking.",
      "calculatorTip": "Ideal commutation = straight-line (linear) reversal of coil current from $+I_c$ to $-I_c$ with zero sparking; both under- and over-commutation spark.",
      "trap": "Neither under-commutation nor over-commutation is desirable—interpoles are designed for IDEAL (linear) commutation."
    },
    {
      "id": "gfee1-142",
      "number": 142,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Lap vs Wave Winding Applications",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In DC generators, lap winding is used for:",
      "choices": [
        "low voltage, high current",
        "high voltage, high current",
        "high voltage, low current",
        "low voltage, low current"
      ],
      "answerIndex": 0,
      "solution": "In a simplex lap winding, the armature conductors split into $A = P$ parallel paths (more paths in parallel, fewer conductors in series per path), giving higher total current capacity at a lower terminal voltage—ideal for low-voltage, high-current machines (such as electroplating and welding generators). Choice B cannot be maximized simultaneously with a fixed armature copper budget—more parallel paths trade voltage for current; Choice C describes WAVE winding ($A = 2$ parallel paths $\\to$ more conductors in series $\\to$ high voltage, low current); Choice D wastes the high current capability of $A = P$ parallel paths.",
      "calculatorTip": "Easy memory hook: **L**ap = **L**ow voltage, high current ($A = P$); **W**ave = high voltage, lo**W** current ($A = 2$).",
      "trap": "Do not invert lap and wave—more parallel paths always mean MORE current and LESS voltage per fixed set of conductors."
    },
    {
      "id": "gfee1-143",
      "number": 143,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Generator for Automobile Battery Charging",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The DC generator preferred for charging automobile batteries is a:",
      "choices": [
        "short-shunt compound generator",
        "shunt generator",
        "long-shunt compound generator",
        "series generator"
      ],
      "answerIndex": 1,
      "solution": "A DC shunt generator provides a nearly constant charging voltage AND stays safe if the generator speed drops below battery voltage: reverse current from the battery still enters the shunt field in the same polarity, preventing polarity reversal (it simply motors weakly in the same direction rather than reversing polarity and shorting the battery). Choice A likewise contains a series field winding that reverses polarity if the battery discharges back into the generator; Choice C contains a series field winding whose polarity reverses under back-feed current from the battery, causing a dangerous short circuit; Choice D has wildly varying voltage with load and reverses magnetic polarity immediately if battery current flows backward into it.",
      "calculatorTip": "Battery charging rule: NEVER use a generator with a series field (series or compound)—use a SHUNT generator so reverse current cannot flip field polarity.",
      "trap": "Even though flat-compound generators hold voltage steadier under general loads, their series field makes them dangerous for battery charging if generator EMF dips below battery voltage."
    },
    {
      "id": "gfee1-144",
      "number": 144,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Component Providing DC Output",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "Which of the following components of a DC generator plays the vital role of providing direct current at the external terminals?",
      "choices": [
        "dummy coils",
        "commutator",
        "eyebolt",
        "equalizer rings"
      ],
      "answerIndex": 1,
      "solution": "Armature coils always generate alternating EMF internally as they rotate past North and South poles. The commutator acts as a mechanical rectifier, switching coil connections at the brushes every half-cycle so the external terminals receive unidirectional direct current. Choice A refers to electrically unconnected coils placed in empty wave-winding slots solely for mechanical balance; Choice C is merely a lifting ring bolted to the top of the frame for hoisting the machine during installation; Choice D equalizes unequal path voltages inside lap-wound armatures rather than rectifying AC to DC.",
      "calculatorTip": "Commutator dual role: mechanical rectifier (AC $\\to$ DC) in a DC generator; mechanical inverter (DC $\\to$ AC in armature coils) in a DC motor.",
      "trap": "Do not confuse equalizer rings (balancing current in lap windings) or dummy coils (mechanical balance) with the commutator (rectification)."
    },
    {
      "id": "gfee1-145",
      "number": 145,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Reducing DC Generator Ripple",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In a DC generator, the ripples in the direct EMF generated are reduced by:",
      "choices": [
        "using equalizer rings",
        "using carbon brushes of superior quality",
        "using a commutator with a large number of segments",
        "using compensating windings"
      ],
      "answerIndex": 2,
      "solution": "Each commutator segment corresponds to an armature coil offset in angle around the rotor. Using a commutator with a large number of segments (and coils) sums many closely spaced, phase-shifted sine peaks in series, dramatically reducing voltage ripple to a nearly flat DC output. Choice A prevents unequal brush currents in lap windings rather than smoothing geometric waveform ripple; Choice B improves brush wear and resistance commutation without reducing geometric EMF ripple; Choice D neutralizes cross-magnetizing armature reaction under the pole faces rather than smoothing commutator ripple.",
      "calculatorTip": "More armature coils + more commutator segments $\\implies$ higher ripple frequency and much smaller peak-to-peak voltage ripple.",
      "trap": "Brush quality helps sparkless commutation, NOT smoothing the underlying EMF waveform ripple."
    },
    {
      "id": "gfee1-146",
      "number": 146,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Load-Dependent vs Constant Losses",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "Which loss in a DC generator varies with the load current (variable loss)?",
      "choices": [
        "windage loss",
        "hysteresis loss",
        "eddy-current loss",
        "copper loss"
      ],
      "answerIndex": 3,
      "solution": "Armature (and series-field) copper loss equals $I_a^2 R_a$, which increases as the square of the load current—making copper loss the variable (load-dependent) loss of a DC generator. Choice A is mechanical air-friction loss depending on rotational speed, independent of electrical load; Choice B depends on flux density and speed ($P_h \\propto B_m^{1.6} f$), staying nearly constant from no-load to full-load; Choice C depends on flux density squared and speed squared ($P_e \\propto B_m^2 f^2$), staying nearly constant at constant speed and voltage.",
      "calculatorTip": "Loss split for maximum-efficiency rule: Constant losses (core + friction/windage + shunt field) $=$ Variable copper loss ($I_a^2 R_a$).",
      "trap": "Note that SHUNT field copper loss ($V^2/R_f$) is roughly constant in a shunt generator, while ARMATURE copper loss ($I_a^2 R_a$) varies strongly with load."
    },
    {
      "id": "gfee1-147",
      "number": 147,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Causes of Rapid Brush Wear",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In a DC generator, the cause of rapid brush wear may be:",
      "choices": [
        "imperfect contact",
        "a rough commutator surface",
        "severe sparking",
        "any of the above"
      ],
      "answerIndex": 3,
      "solution": "All three conditions rapidly destroy carbon brushes: imperfect contact (chatter or poor seating) causes localized heating and micro-arcing; severe sparking electrically erodes the brush face; and a rough or high-mica commutator mechanically abrades the softer carbon. Choice A accelerates brush wear via localized heating/arcing, but sparking and roughness do too; Choice B mechanically grinds down the brushes quickly, but is not the only listed cause; Choice C rapidly pits and burns the brush face, yet mechanical roughness and poor contact also cause rapid wear.",
      "calculatorTip": "Brush wear has TWO enemies: electrical erosion (sparking/poor contact) and mechanical abrasion (rough commutator/high mica/excess spring pressure).",
      "trap": "Do not pick only 'rough commutator surface'—severe electrical sparking can chew through brushes even faster than mechanical roughness."
    },
    {
      "id": "gfee1-148",
      "number": 148,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Voltage Build-Up Limit in Shunt Generator",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "In a self-excited DC shunt generator, the voltage build-up is generally limited (restricted) by:",
      "choices": [
        "brush wear",
        "armature heating",
        "saturation of iron",
        "speed limitation"
      ],
      "answerIndex": 2,
      "solution": "During self-excitation, rising voltage drives more field current, which builds more flux and even higher voltage—a positive feedback loop that would climb indefinitely if the magnetic circuit were linear. Magnetic saturation of the iron poles bends the open-circuit characteristic (OCC) over until it intersects the straight field-resistance line ($V = I_f R_f$), stabilizing the no-load voltage. Choice A is a mechanical maintenance issue unrelated to the OCC intersection point; Choice B is a thermal rating constraint under load, not the electromagnetic mechanism that caps no-load build-up; Choice D sets the slope of the OCC, but at any fixed speed above critical speed it is core saturation that stops voltage from climbing further.",
      "calculatorTip": "Graphical view: No-load steady voltage = intersection of the curved magnetization OCC (bent by iron saturation) and the straight line $E = I_f R_f$.",
      "trap": "Without iron saturation, a straight-line OCC above the $R_f$ line would never intersect it—saturation is actually essential for a stable self-excited operating voltage!"
    },
    {
      "id": "gfee1-149",
      "number": 149,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Armature Core Lamination Purpose",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "The armature core of a DC generator is laminated to:",
      "choices": [
        "reduce eddy-current loss",
        "provide passages for cooling air",
        "insulate the core from the shaft",
        "reduce the bulk"
      ],
      "answerIndex": 0,
      "solution": "Because the armature core spins through stationary North and South poles, its iron experiences alternating magnetic flux that induces circulating eddy currents. Slicing the core into thin insulated silicon-steel laminations breaks up the eddy-current loops and slashes eddy-current loss ($P_e \\propto t^2$). Choice B is the job of dedicated radial or axial ventilating ducts, not thin laminations themselves; Choice C is not the purpose—the core is mechanically keyed to the shaft while laminations insulate sheet-to-sheet axially; Choice D is false—insulation varnish between laminations actually slightly reduces the iron stacking factor rather than reducing bulk.",
      "calculatorTip": "Core loss remedies: Laminations $\\to$ cut eddy-current loss ($P_e \\propto t^2$); Silicon-steel alloy $\\to$ cut hysteresis loss (narrow $B\\text{–}H$ loop) AND raise resistivity.",
      "trap": "Never say laminations reduce hysteresis loss—laminations reduce EDDY-CURRENT loss, while material selection (silicon steel) reduces hysteresis loss."
    },
    {
      "id": "gfee1-150",
      "number": 150,
      "subtopic": "DC Generators",
      "category": "Concept/Twist",
      "twistType": "Preferred Voltage Regulation Percentage",
      "sourceTag": "G-Forms · GF-EE-09 (GF-EE-09-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Generators"
      ],
      "prompt": "For a constant-voltage DC generator, which of the following voltage regulations is preferred?",
      "choices": [
        "infinite regulation",
        "$1\\%$ regulation",
        "$50\\%$ regulation",
        "$100\\%$ regulation"
      ],
      "answerIndex": 1,
      "solution": "Voltage regulation is $\\text{VR} = \\frac{V_{NL} - V_{FL}}{V_{FL}} \\times 100\\%$. A smaller percentage means terminal voltage stays nearly steady from no-load to full-load, so $1\\%$ regulation is far superior to $50\\%$, $100\\%$, or infinite regulation. Choice A means full-load voltage collapses to zero ($V_{FL} = 0$), unusable for a constant-voltage supply; Choice C means terminal voltage sags dramatically as load is applied, causing poor equipment performance; Choice D means no-load voltage is double full-load voltage ($V_{NL} = 2 V_{FL}$), unacceptable for normal loads.",
      "calculatorTip": "Rule of thumb for BOTH voltage regulation and speed regulation: LOWER percentage = BETTER (closer to ideal $0\\%$ regulation).",
      "trap": "Do not confuse regulation with efficiency! High efficiency ($95\\%$) is good, whereas LOW regulation ($1\\%$) is good."
    },
    {
      "id": "gfee1-151",
      "number": 151,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Physical Effects in an Electric Motor",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "What physical effects are produced by an operating electric motor?",
      "choices": [
        "magnetic effect only",
        "heating as well as chemical effect",
        "magnetic as well as heating effect",
        "heating effect only"
      ],
      "answerIndex": 2,
      "solution": "An electric motor produces torque through the magnetic effect of electric current ($\\mathbf{F} = I\\mathbf{L} \\times \\mathbf{B}$), while the same current flowing through the finite resistance of its windings inevitably produces $I^2 R$ heating (plus core-loss heat)—so both magnetic and heating effects occur. Choice A ignores the unavoidable $I^2 R$ Joule heating produced in all real motor windings; Choice B includes a chemical effect (electrolysis/batteries), which does not occur in a standard motor; Choice D describes a pure electric heater and misses the magnetic torque that makes a motor turn.",
      "calculatorTip": "Every practical motor produces intended magnetic torque PLUS unintended $I^2 R$ winding heat (which is why motors carry temperature-rise insulation ratings and cooling fans).",
      "trap": "Do not pick 'magnetic effect only'—in real electrical machines, winding current ALWAYS produces heating alongside the magnetic field."
    },
    {
      "id": "gfee1-152",
      "number": 152,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Rotating Part of a DC Motor",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The rotating part of a conventional DC motor is known as the:",
      "choices": [
        "armature",
        "stator",
        "carbon brush",
        "pole"
      ],
      "answerIndex": 0,
      "solution": "In a conventional DC motor, the field poles are mounted on the stationary outer frame (stator/yoke), while the current-carrying armature (slotted laminated rotor core with coils and commutator) is the rotating part. Choice B is by definition the stationary outer assembly of the machine; Choice C is held stationary inside brush holders pressing against the spinning commutator; Choice D is bolted to the stationary stator yoke to produce the main magnetic field.",
      "calculatorTip": "Conventional DC machine layout: Stator = yoke + field poles + brushes; Rotor = armature core + armature winding + commutator.",
      "trap": "In AC synchronous generators the armature is usually stationary and the field rotates, whereas in conventional DC motors and generators the ARMATURE rotates."
    },
    {
      "id": "gfee1-153",
      "number": 153,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "DC Motor Speed Proportionality",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The speed of a DC motor is:",
      "choices": [
        "directly proportional to back EMF as well as flux",
        "inversely proportional to back EMF as well as flux",
        "inversely proportional to back EMF and directly proportional to flux",
        "directly proportional to back EMF and inversely proportional to flux"
      ],
      "answerIndex": 3,
      "solution": "From the back EMF equation $E_b = \\frac{P \\Phi Z N}{60 A} = k \\Phi N$, solving for rotational speed gives $N = \\frac{E_b}{k \\Phi} \\propto \\frac{E_b}{\\Phi}$—directly proportional to back EMF $E_b$ and inversely proportional to magnetic flux per pole $\\Phi$. Choice A wrongly puts flux $\\Phi$ in the numerator—stronger flux actually slows a DC motor down at constant $E_b$; Choice B wrongly puts $E_b$ in the denominator—higher supply voltage/back EMF speeds a DC motor up; Choice C completely inverts the speed equation ($\\Phi / E_b$ instead of $E_b / \\Phi$).",
      "calculatorTip": "Master DC motor speed law: $N = \\frac{V - I_a R_a}{k \\Phi} = \\frac{E_b}{k \\Phi}$. Weakening $\\Phi$ speeds the motor UP!",
      "trap": "The counterintuitive fact students miss: REDUCING field flux makes a DC motor spin FASTER (because it must spin faster to generate the same back EMF $E_b \\approx V$)."
    },
    {
      "id": "gfee1-154",
      "number": 154,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Location of Iron Losses in DC Motor",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "In a DC motor, iron (core) losses occur primarily in:",
      "choices": [
        "the armature",
        "the field poles",
        "the yoke",
        "none of these"
      ],
      "answerIndex": 0,
      "solution": "Iron losses (hysteresis and eddy-current losses) require time-varying or reversing magnetic flux. In a DC motor, the armature core rotates past stationary alternating North and South poles, subjecting the armature iron to cyclic flux reversals—whereas the yoke and field poles carry steady DC flux. Choice B carries steady DC field flux (only tiny localized pole-face tooth-ripple losses occur, negligible compared with the armature core); Choice C carries steady unidirectional DC flux, producing virtually zero hysteresis or eddy-current loss; Choice D misses that the rotating laminated armature core is the seat of DC machine iron losses.",
      "calculatorTip": "Iron losses need alternating flux: in DC machines only the rotating ARMATURE sees alternating flux, which is why the armature core is laminated.",
      "trap": "Even though a DC motor runs on DC supply, the iron inside the spinning armature experiences AC flux reversals at frequency $f = PN/120$!"
    },
    {
      "id": "gfee1-155",
      "number": 155,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Purpose of Dummy Coils",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "A dummy coil in DC machines is used to:",
      "choices": [
        "bring about mechanical balance of the armature",
        "eliminate harmonics developed in the machine",
        "eliminate armature reaction",
        "eliminate reactance voltage"
      ],
      "answerIndex": 0,
      "solution": "In certain wave-wound armatures, the required number of active coils does not evenly fill all available rotor slots, leaving one or more slots empty. A dummy coil (identical in shape and mass but left electrically disconnected from the commutator) is placed in the empty slot purely to maintain mechanical rotor balance. Choice B is achieved by distributed/short-pitched windings and skewed slots, not dummy coils; Choice C is handled by compensating windings and interpoles, not dummy coils; Choice D is handled by interpoles (commutating poles), not electrically dead dummy coils.",
      "calculatorTip": "Dummy coil = electrically dead, mechanically alive (fills leftover wave-winding slots so the spinning rotor won't vibrate).",
      "trap": "Because a dummy coil is taped off and never connected to the commutator, it can NEVER perform any electrical or magnetic job!"
    },
    {
      "id": "gfee1-156",
      "number": 156,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Back EMF vs Speed in Shunt Motor",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "If the speed of a DC shunt motor increases (at constant field flux), the back EMF:",
      "choices": [
        "decreases",
        "decreases and then increases",
        "increases",
        "remains constant"
      ],
      "answerIndex": 2,
      "solution": "Back EMF is $E_b = \\frac{P \\Phi Z N}{60 A} = k \\Phi N$. In a DC shunt motor with constant field excitation ($\\Phi = \\text{constant}$), back EMF is directly proportional to rotational speed $N$, so increasing speed directly increases $E_b$. Choice A reverses the direct proportionality $E_b \\propto N$; Choice B has no physical basis for a linear $E_b = k\\Phi N$ relation; Choice D would only hold if flux were simultaneously weakened in exact inverse proportion to speed.",
      "calculatorTip": "Direct check: $E_b = k \\Phi N$. Higher speed $\\implies$ armature conductors cut flux faster $\\implies$ higher induced back EMF $E_b$.",
      "trap": "Back EMF is literally generator action inside a spinning motor—spinning faster always cuts more flux per second."
    },
    {
      "id": "gfee1-157",
      "number": 157,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "DC Shunt Motor Speed-Load Curve",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "As the mechanical load is increased from no-load to full-load, the speed of a DC shunt motor will:",
      "choices": [
        "reduce slightly",
        "remain strictly constant",
        "increase slightly",
        "increase proportionately"
      ],
      "answerIndex": 0,
      "solution": "From $N = \\frac{V - I_a R_a}{k \\Phi}$, adding mechanical load draws higher armature current $I_a$, increasing the small internal voltage drop $I_a R_a$ (typically $5\\text{–}10\\%$ of $V$) while shunt flux $\\Phi$ stays nearly constant—so speed reduces slightly. Choice B is only an ideal zero-resistance approximation; real shunt motors have a small $I_a R_a$ droop; Choice C occurs only in an unstable differential compound motor (or severe uncompensated armature reaction), not a standard shunt motor; Choice D is completely opposite to normal shunt-motor behavior (rising speed under load is unstable).",
      "calculatorTip": "DC shunt motor = 'nearly constant speed' motor (actually droops slightly by $\\sim 5\\text{–}10\\%$ from no-load to full-load).",
      "trap": "Pick 'reduce slightly' over 'remain strictly constant' whenever both appear—the $I_a R_a$ drop always causes a modest speed droop under load."
    },
    {
      "id": "gfee1-158",
      "number": 158,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Definition of Motor Torque",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The torque of an electric motor is:",
      "choices": [
        "the force in N-m acting on the rotor",
        "the electrical power in kW",
        "the product of the tangential force on the rotor and its radius",
        "the mechanical power delivered to the driven load"
      ],
      "answerIndex": 2,
      "solution": "Torque is the turning (twisting) moment about the shaft axis, defined mathematically as $T = F_t \\cdot r$—the product of the tangential electromagnetic force $F_t$ (in newtons) acting at the rotor surface and the rotor radius $r$ (in meters), giving units of $\\text{N}\\cdot\\text{m}$. Choice A wrongly calls torque a 'force' (force is measured in $\\text{N}$, whereas torque is a moment measured in $\\text{N}\\cdot\\text{m}$); Choice B is electrical input power ($P = VI$), not rotational torque; Choice D is shaft output power ($P_{\\text{out}} = T \\omega$), which equals torque multiplied by angular speed rather than torque itself.",
      "calculatorTip": "Torque vs. Power: $T = F_t r$ ($\\text{N}\\cdot\\text{m}$); $P = T\\omega = \\frac{2\\pi N T}{60}$ ($\\text{W}$).",
      "trap": "Read closely! Calling torque 'the force in N-m' is a classic dimension/definition trap—torque is a turning moment ($F \\times r$), never a force."
    },
    {
      "id": "gfee1-159",
      "number": 159,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Armature Current vs Load Torque",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The armature current drawn by a DC motor is primarily governed by:",
      "choices": [
        "the torque required",
        "the speed of the motor",
        "the flux required in the motor",
        "the voltage applied to the motor"
      ],
      "answerIndex": 0,
      "solution": "Electromagnetic torque is $T = k \\Phi I_a$, so $I_a = \\frac{T}{k \\Phi}$. In a constant-flux (shunt or separately excited) DC motor, armature current is directly proportional to the required load torque (and in a series motor it still rises monotonically with torque as $I_a \\propto \\sqrt{T}$). Choice B actually drops slightly as armature current rises under heavier load, rather than driving $I_a$ proportionally; Choice C appears in the denominator ($I_a = T / (k\\Phi)$), so armature current is inversely related to flux at fixed torque; Choice D does not determine steady-state $I_a$ directly because $I_a = (V - E_b)/R_a$ adjusts automatically via $E_b$ to match load torque.",
      "calculatorTip": "Self-regulating mechanism of a DC motor: higher load torque $\\to$ motor slows slightly $\\to E_b$ drops $\\to I_a = (V - E_b)/R_a$ rises until $T = k\\Phi I_a$ matches load!",
      "trap": "Do not apply naive Ohm's law $I_a = V/R_a$ to a running motor—back EMF $E_b$ opposes $V$, leaving load torque in charge of how much $I_a$ the motor draws."
    },
    {
      "id": "gfee1-160",
      "number": 160,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Motor Mechanical Output Point",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The useful output power of any electrical motor is taken from:",
      "choices": [
        "the coupling mounted on the shaft",
        "the stator poles",
        "the field conductors",
        "the armature windings"
      ],
      "answerIndex": 0,
      "solution": "A motor converts electrical input power into useful mechanical rotational power delivered out of the rotating shaft through the shaft coupling (or pulley/gear) to the driven load, after deducting copper, iron, friction, and windage losses. Choice B refers to stationary poles that only react the opposing torque into the motor mounting base; Choice C creates the stationary magnetic field and delivers no mechanical output; Choice D develops gross internal electromagnetic power ($E_b I_a$), which still suffers iron, friction, and windage losses before reaching the shaft.",
      "calculatorTip": "Power flow in a DC motor: $P_{\\text{in}} (VI) \\to$ minus copper losses $\\to P_{\\text{dev}} (E_b I_a) \\to$ minus core & rotational losses $\\to P_{\\text{out}}$ at shaft coupling.",
      "trap": "Distinguish developed armature power ($E_b I_a$) from net useful output power ($P_{\\text{shaft}}$ taken at the shaft coupling)."
    },
    {
      "id": "gfee1-161",
      "number": 161,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Motor Nameplate Power Rating",
      "sourceTag": "G-Forms · GF-EE-10 (GF-EE-10-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The power stated on the nameplate of any electric motor is always:",
      "choices": [
        "the input power drawn in kW",
        "the gross electromagnetic power",
        "the output power at the shaft",
        "the input power drawn in kVA"
      ],
      "answerIndex": 2,
      "solution": "By international standards (IEC/NEMA/PEC), a motor's nameplate power rating (in $\\text{hp}$ or $\\text{kW}$) always specifies the continuous rated mechanical OUTPUT power available at the shaft—so input electrical power is $P_{\\text{in}} = P_{\\text{nameplate}} / \\eta$. Choice A is electrical input power ($P_{\\text{out}}/\\eta$), which is always larger than the nameplate rating; Choice B is internal developed power ($E_b I_a$) before subtracting core, friction, and windage losses; Choice D is used for transformers and AC generators (apparent power), not motor nameplate shaft rating.",
      "calculatorTip": "Critical REE calculation step: a '$10\\text{ kW}$, $85\\%$ efficient motor' delivers $10\\text{ kW}$ at the shaft and draws $P_{\\text{in}} = 10 / 0.85 = 11.76\\text{ kW}$ from the line!",
      "trap": "Never treat a motor's nameplate kW or hp as input power—forgetting to divide by efficiency $\\eta$ is one of the most common board-exam mistakes."
    },
    {
      "id": "gfee1-162",
      "number": 162,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Machine Efficiency Principle",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The efficiency of any electrical machine or apparatus will be high if:",
      "choices": [
        "the applied voltage is constant",
        "its losses are minimum",
        "the current drawn is minimum",
        "its losses are more"
      ],
      "answerIndex": 1,
      "solution": "Efficiency is $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{P_{\\text{out}}}{P_{\\text{out}} + P_{\\text{losses}}}$. Keeping internal losses (copper, core, and mechanical) as small as possible pushes $\\eta$ closest to $100\\%$. Choice A does not by itself guarantee high efficiency if internal losses are large; Choice C occurs at no-load, where useful output power is zero and efficiency is actually $0\\%$; Choice D directly lowers efficiency because more input power is wasted as heat.",
      "calculatorTip": "Efficiency formula: $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{out}} + P_{\\text{loss}}}$. Notice that minimum current (no-load) gives $P_{\\text{out}} = 0 \\implies \\eta = 0\\%$!",
      "trap": "Do not confuse minimum current (which happens at no-load where efficiency is ZERO) with minimum losses relative to output."
    },
    {
      "id": "gfee1-163",
      "number": 163,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Laminated Motor Armature Core",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The armature core of a DC motor is laminated:",
      "choices": [
        "to reduce the inductance of the armature",
        "to reduce the mass of the armature",
        "to reduce eddy-current losses",
        "to reduce hysteresis losses"
      ],
      "answerIndex": 2,
      "solution": "As the DC motor armature rotates through stationary magnetic poles, the alternating flux induces circulating eddy currents inside the iron core. Building the core from thin, insulated steel laminations raises the electrical resistance of the eddy-current paths and drastically cuts eddy-current loss ($P_e \\propto t^2$). Choice A is not the purpose of laminating the iron core; Choice B is false—the thin varnish layers do not meaningfully cut mass and slightly reduce iron volume; Choice D is reduced by selecting low-coercivity silicon steel (narrow hysteresis loop), NOT by slicing into laminations.",
      "calculatorTip": "Memorize the exact split: Laminations $\\to$ eddy-current loss; Silicon steel $\\to$ hysteresis loss (and higher core resistivity).",
      "trap": "Hysteresis loss depends on iron volume and material loop area, so laminating the same iron does not eliminate hysteresis loss—only eddy-current loss!"
    },
    {
      "id": "gfee1-164",
      "number": 164,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "DC Series Motor Construction & Traits",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "Which of the following is a correct statement about a DC series motor?",
      "choices": [
        "It has an almost constant speed across loads.",
        "Its field winding consists of thicker wire and fewer turns.",
        "It can run safely without a load.",
        "It has a poor starting torque."
      ],
      "answerIndex": 1,
      "solution": "Because the series field winding is wired directly in series with the armature, it must carry the full heavy armature current $I_a$. Therefore it is wound with thick, low-resistance copper wire and relatively few turns so that $I_a^2 R_{se}$ loss and voltage drop stay small while still producing large ampere-turns ($N I_a$). Choice A describes a DC shunt motor; a series motor has a strongly variable speed that drops sharply with load; Choice C is dangerously false—a DC series motor accelerates toward destructive runaway speed at no-load; Choice D is completely backwards—a series motor produces the HIGHEST starting torque ($T \\propto I_a^2$).",
      "calculatorTip": "Field winding contrast: Series field = THICK wire, FEW turns (low $R$, carries full $I_a$). Shunt field = THIN wire, MANY turns (high $R$, carries tiny $I_f$).",
      "trap": "Never mix up shunt and series field windings—shunt gets full line voltage $V$ (needs high $R$ = thin/many turns), whereas series carries full line current $I_a$ (needs low $R$ = thick/few turns)."
    },
    {
      "id": "gfee1-165",
      "number": 165,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Best Speed Regulation Among DC Motors",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "Which of the following DC motors has the least drop in speed between no-load and nominal (full) load?",
      "choices": [
        "shunt motor with commutating poles",
        "series motor with commutating poles",
        "series motor without commutating poles",
        "cumulative compound motor without commutating poles"
      ],
      "answerIndex": 0,
      "solution": "Because a DC shunt motor maintains nearly constant field flux from no-load to full-load, its speed drops only slightly (typically $5\\text{–}10\\%$, due mainly to the small $I_a R_a$ drop), giving far smaller speed droop than a cumulative compound motor ($15\\text{–}25\\%$) or a series motor (steep variable-speed droop). Choice B still exhibits the steep series-motor speed-load characteristic despite having commutating poles; Choice C has an extremely steep speed drop as load rises because flux grows directly with load current; Choice D adds series-field flux under load, increasing total $\\Phi$ and making speed droop more than a shunt motor.",
      "calculatorTip": "Speed droop ranking (least to most): Shunt ($\\sim 5\\text{–}10\\%$) $<$ Cumulative compound ($\\sim 15\\text{–}25\\%$) $<$ Series (huge drop).",
      "trap": "Do not get distracted by 'with/without commutating poles'—the motor's field connection (shunt vs. compound vs. series) determines its speed-load droop."
    },
    {
      "id": "gfee1-166",
      "number": 166,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "DC Series Motor No-Load Speed",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The theoretical speed of a DC series motor at no-load is:",
      "choices": [
        "$3{,}000\\text{ rpm}$",
        "$3{,}600\\text{ rpm}$",
        "zero",
        "infinity"
      ],
      "answerIndex": 3,
      "solution": "In a DC series motor, field flux is proportional to armature current ($\\Phi \\propto I_a$). At no-load, $I_a \\to 0$ so $\\Phi \\to 0$, and by $N = \\frac{E_b}{k\\Phi}$ the speed tends theoretically toward infinity—which is why a series motor must NEVER be started or run uncoupled from its mechanical load. Choice A is the synchronous speed of a 2-pole $50\\text{ Hz}$ AC motor, unrelated to a DC series motor; Choice B is the synchronous speed of a 2-pole $60\\text{ Hz}$ AC motor, unrelated to a DC series motor; Choice C is false—a series motor accelerates violently rather than stopping when load is removed.",
      "calculatorTip": "Series motor speed law: $N \\propto \\frac{V - I_a(R_a + R_{se})}{I_a} \\to \\infty$ as $I_a \\to 0$. Always direct-couple (never belt-drive!) a large series motor.",
      "trap": "Do not pick $3{,}000$ or $3{,}600\\text{ rpm}$—those are AC synchronous speeds ($120f/P$), whereas a DC series motor has no synchronous speed ceiling!"
    },
    {
      "id": "gfee1-167",
      "number": 167,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Series Motor Speed vs Field Flux",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The speed of a DC series motor decreases if the flux in the field winding:",
      "choices": [
        "increases",
        "remains constant",
        "decreases",
        "none of these"
      ],
      "answerIndex": 0,
      "solution": "By the fundamental DC motor speed equation $N = \\frac{E_b}{k\\Phi}$, speed is inversely proportional to field flux $\\Phi$. When field flux increases (for example, under heavier load current), the armature needs a lower speed to induce the same back EMF, so speed decreases. Choice B keeps speed roughly constant (ignoring minor $IR$ drop) rather than decreasing it; Choice C makes speed INCREASE (field weakening), the exact opposite effect; Choice D is incorrect because increasing flux directly lowers motor speed.",
      "calculatorTip": "Inverse rule for ALL DC motors: $\\Phi \\uparrow \\implies N \\downarrow$; $\\Phi \\downarrow \\implies N \\uparrow$.",
      "trap": "Always pause before answering flux-speed questions—stronger magnetic flux slows a DC motor down, NOT speeds it up!"
    },
    {
      "id": "gfee1-168",
      "number": 168,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Constant-Speed Motor Application",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "Which of the following DC motors is used to drive constant-speed line shafting, lathes, blowers, and fans?",
      "choices": [
        "differential compound motor",
        "cumulative compound motor",
        "DC shunt motor",
        "DC series motor"
      ],
      "answerIndex": 2,
      "solution": "A DC shunt motor maintains nearly constant speed from no-load to full-load and provides moderate starting torque—making it the textbook choice for machine tools (lathes), line shafting, centrifugal pumps, blowers, and fans. Choice A is unstable under heavy loads (flux weakens and speed rises dangerously) and is rarely used in industry; Choice B is built for heavy intermittent peak loads (presses, shears, rolling mills) where higher speed droop is acceptable; Choice D has wildly varying speed and risks dangerous runaway if a fan belt snaps or a lathe runs unloaded.",
      "calculatorTip": "Application match: Constant speed (lathes, fans, blowers, line shafts) $\\to$ Shunt; High starting torque (traction, cranes) $\\to$ Series; Intermittent heavy peaks (presses, rolling mills) $\\to$ Cumulative compound.",
      "trap": "See 'constant speed' + 'lathes, blowers, fans' $\\to$ immediately think DC shunt motor."
    },
    {
      "id": "gfee1-169",
      "number": 169,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Role of Back EMF in Limiting Current",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "If the back EMF in a DC motor is completely absent while rated voltage is applied across the armature, then the:",
      "choices": [
        "motor will not run at all",
        "motor will run at very low speed",
        "motor will run at very high speed",
        "motor will burn"
      ],
      "answerIndex": 3,
      "solution": "Armature current is $I_a = \\frac{V - E_b}{R_a}$. Because armature resistance $R_a$ is very small (typically a fraction of an ohm), if back EMF $E_b = 0$ at full supply voltage $V$, the current surges to $I_a = V/R_a$ ($10\\text{–}20\\times$ rated current), generating massive $I_a^2 R_a$ heat that rapidly burns out the armature winding. Choice A misses the primary electrical consequence—full voltage across tiny $R_a$ without counter-EMF drives destructive fault-level current that burns out the windings; Choice B still leaves $I_a \\approx V/R_a$ catastrophically high without a starting resistor; Choice C is impossible because high speed generates a HIGH back EMF ($E_b = k\\Phi N$), not zero back EMF.",
      "calculatorTip": "Numeric sanity check: $V = 220\\text{ V}$, $R_a = 0.5\\,\\Omega$. Running ($E_b = 210\\text{ V}$): $I_a = 20\\text{ A}$. Absent $E_b = 0$: $I_a = 220/0.5 = 440\\text{ A}$ ($484\\times$ normal copper heat!).",
      "trap": "That exact surge ($I_a = V/R_a$ when $E_b = 0$ at standstill) is why every large DC motor requires a starting resistor (3-point or 4-point starter)!"
    },
    {
      "id": "gfee1-170",
      "number": 170,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Field Flux Speed Control Range",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "Field flux control (weakening the field flux) of a DC motor is used to achieve:",
      "choices": [
        "speeds lower than rated speed",
        "speeds fixed strictly at rated speed",
        "speeds higher than rated speed",
        "none of these"
      ],
      "answerIndex": 2,
      "solution": "At rated voltage, the field poles are already near magnetic saturation, so you cannot raise flux much above rated—you control flux by inserting field resistance to WEAKEN $\\Phi$. Because $N \\propto E_b / \\Phi$, weakening flux gives speeds HIGHER than rated (base) speed. Choice A is achieved by armature voltage control or armature rheostat resistance control (reducing $E_b$), NOT field flux weakening; Choice B defeats the purpose of speed control, which adjusts speed above base speed; Choice D is incorrect because field-weakening control specifically delivers above-rated speeds.",
      "calculatorTip": "DC motor speed-control zones: Below base speed $\\to$ Armature voltage/resistance control (constant torque); Above base speed $\\to$ Field flux weakening (constant power).",
      "trap": "Keep the two zones straight: Armature control = BELOW rated speed; Field flux control = ABOVE rated speed!"
    },
    {
      "id": "gfee1-171",
      "number": 171,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Series Field Diverter Speed Control",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "By connecting a variable resistance (diverter) in parallel across the series field of a DC series motor, speeds above normal can be obtained because:",
      "choices": [
        "flux is reduced",
        "line current decreases",
        "armature current decreases",
        "none of these"
      ],
      "answerIndex": 0,
      "solution": "A field diverter resistor placed in parallel with the series field winding bypasses (shunts) part of the armature current around the field coils. With less current passing through the series field, magnetic flux $\\Phi$ is reduced, raising motor speed $N \\propto E_b / \\Phi$ above normal. Choice B is false—line current equals armature current in a series motor and actually increases under weaker flux at constant load torque; Choice C is false—at constant load torque, weaker flux actually requires HIGHER armature current ($I_a = T/(k\\Phi)$); Choice D is incorrect because reducing series-field flux is the exact reason speed rises.",
      "calculatorTip": "Series field diverter = parallel bypass resistor across series field $\\implies I_{\\text{se}} \\downarrow \\implies \\Phi \\downarrow \\implies N \\uparrow$ (above normal speed).",
      "trap": "Contrast the two diverters on a series motor: FIELD diverter weakens flux (speeds UP above normal); ARMATURE diverter shunts armature current (slows DOWN below normal)."
    },
    {
      "id": "gfee1-172",
      "number": 172,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Starting Series Motor Without Load",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "A DC series motor is started without any mechanical load coupled to its shaft. The effect is that:",
      "choices": [
        "the back EMF decreases to zero",
        "the speed increases rapidly",
        "the current drawn increases rapidly",
        "the torque increases rapidly"
      ],
      "answerIndex": 1,
      "solution": "With no load torque opposing the rotor, the series motor draws a very small current $I_a$, making its series field flux $\\Phi \\propto I_a$ extremely weak. To build back EMF up to match supply voltage ($E_b = k\\Phi N \\approx V$), the armature accelerates rapidly toward dangerous centrifugal runaway speed. Choice A is opposite—back EMF climbs close to supply voltage $V$ as the rotor overspeeds; Choice C is opposite—no-load current is tiny (it is precisely that tiny current that weakens flux and triggers runaway); Choice D is opposite—with tiny no-load current, developed torque $T \\propto I_a^2$ is very small, just exceeding friction.",
      "calculatorTip": "No-load series motor chain: Tiny load $\\implies$ tiny $I_a \\implies$ tiny $\\Phi \\implies N \\approx V/(k\\Phi)$ skyrockets!",
      "trap": "Do not think a runaway series motor draws huge current—it actually runs away BECAUSE its current (and thus flux) is too small!"
    },
    {
      "id": "gfee1-173",
      "number": 173,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Motor for Intermittent High-Torque Loads",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "The DC motor best suited for intermittent, high-torque loads (such as punches, shears, and presses) is the:",
      "choices": [
        "cumulative compound motor",
        "differential compound motor",
        "DC series motor",
        "DC shunt motor"
      ],
      "answerIndex": 0,
      "solution": "Intermittent high-torque machines experience heavy torque spikes alternating with idle no-load intervals. A cumulative compound motor combines a series field (delivering high peak torque and allowing a flywheel to slow slightly and release energy) with a shunt field (maintaining definite flux so the motor never runs away during no-load intervals). Choice B loses flux under heavy current spikes, becoming speed-unstable and even risking torque reversal; Choice C would accelerate to dangerous runaway speed during every no-load interval between intermittent strokes; Choice D lacks the heavy starting/peak torque boost and steep speed-dip needed for flywheel-assisted shock loads.",
      "calculatorTip": "Intermittent heavy peaks + idle intervals (punches, shears, presses, rolling mills) $\\to$ Cumulative compound motor (high torque + safe no-load speed limit).",
      "trap": "Do not automatically pick 'DC series motor' just because you see 'high torque'—the word 'intermittent' means periodic no-load intervals where a series motor would overspeed!"
    },
    {
      "id": "gfee1-174",
      "number": 174,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Open Shunt Field Fault",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "If the field circuit of a lightly loaded running DC shunt motor is accidentally opened:",
      "choices": [
        "the motor will immediately stop",
        "the speed of the motor will become very high",
        "the speed of the motor will decrease",
        "it will continue to run at its rated speed"
      ],
      "answerIndex": 1,
      "solution": "Opening the shunt field cuts field current to zero, causing flux $\\Phi$ to collapse down to tiny residual magnetism ($\\Phi_{\\text{res}}$). By $N \\approx V / (k\\Phi)$, the motor tries to accelerate to an extremely high, destructive speed (which is why 3-point starters include a no-volt release coil in series with the shunt field). Choice A would happen only if the motor were heavily overloaded so residual torque couldn't move it (in which case fuses blow/armature burns); on light/no load it races dangerously; Choice C reverses the inverse speed-flux relation ($\\Phi \\downarrow \\implies N \\uparrow$); Choice D ignores the collapse of $\\Phi$ in $N = E_b / (k\\Phi)$.",
      "calculatorTip": "Open shunt field $\\implies \\Phi \\to \\Phi_{\\text{res}} \\approx 0 \\implies N = E_b/(k\\Phi)$ races dangerously high! (Never put a fuse directly in the shunt field circuit alone.)",
      "trap": "Many students think 'no field current = motor stops'—in reality, tiny residual magnetism keeps torque alive while slashing $\\Phi$, causing dangerous overspeed!"
    },
    {
      "id": "gfee1-175",
      "number": 175,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "DC Motor for Rolling Mills",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "Which of the following DC motors is characteristically used for heavy rolling mills?",
      "choices": [
        "DC series motor",
        "DC cumulative compound motor",
        "DC shunt motor",
        "DC differential compound motor"
      ],
      "answerIndex": 1,
      "solution": "Heavy rolling mills experience sudden, massive load surges when steel billets enter the rolls followed by light/no-load intervals between passes. A DC cumulative compound motor handles those peak torque shocks smoothly (working with a flywheel as speed droops) while its shunt winding guarantees a safe no-load ceiling speed. Choice A would dangerously overspeed between rolling passes when the mill runs unloaded; Choice C tries to hold speed rigid during sudden slab impact, drawing excessive line-current spikes instead of letting the flywheel share the shock; Choice D is unstable under sudden heavy load surges because its series field opposes the shunt field.",
      "calculatorTip": "Classic cumulative compound motor list: rolling mills, punch presses, shears, heavy planers, elevators, and compressors.",
      "trap": "Remember why cumulative compound beats shunt on rolling mills: its deliberate speed droop lets a heavy flywheel dump kinetic energy during peak impact, smoothing line current."
    },
    {
      "id": "gfee1-176",
      "number": 176,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Origin of Armature Reaction",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "Armature reaction in a DC machine is attributed to:",
      "choices": [
        "copper loss in the armature",
        "the effect of the magnetic field set up by back EMF",
        "the effect of the magnetic field set up by the field current",
        "the effect of the magnetic field set up by the armature current"
      ],
      "answerIndex": 3,
      "solution": "Armature reaction is defined as the disturbing effect of the magnetic field produced by current flowing in the armature conductors upon the distribution and strength of the main field flux. Choice A is resistive $I_a^2 R_a$ heating in the armature coils, not a magnetic-field distortion; Choice B confuses voltage (back EMF) with current—magnetic fields are produced by currents, specifically armature current $I_a$; Choice C produces the intended main working magnetic field, not the armature reaction disturbance.",
      "calculatorTip": "Cause of armature reaction = armature MMF from load current $I_a$. Zero load ($I_a \\approx 0$) $\\implies$ negligible armature reaction.",
      "trap": "Only armature CURRENT creates armature reaction—back EMF is a voltage, not a source of magnetic flux."
    },
    {
      "id": "gfee1-177",
      "number": 177,
      "subtopic": "DC Motors",
      "category": "Concept/Twist",
      "twistType": "Reversing Supply Polarity of Shunt Motor",
      "sourceTag": "G-Forms · GF-EE-11 (GF-EE-11-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "DC Motors"
      ],
      "prompt": "What will happen if the two DC supply terminals connected to a DC shunt motor are interchanged?",
      "choices": [
        "The motor will run at its normal speed in the same direction as it was running.",
        "The direction of rotation will reverse.",
        "The motor will stop.",
        "The motor will run at a speed lower than normal in the same direction."
      ],
      "answerIndex": 0,
      "solution": "Interchanging the external supply leads simultaneously reverses BOTH the armature current ($I_a \\to -I_a$) and the shunt field current ($I_f \\to -I_f$, reversing $\\Phi \\to -\\Phi$). Because motor torque is $T = k\\Phi I_a$, the two minus signs cancel: $k(-\\Phi)(-I_a) = +k\\Phi I_a$, so the motor continues running at normal speed in the exact same direction. Choice B would occur ONLY if you reversed either the armature leads OR the field leads individually—never both together; Choice C is false—both field and armature remain fully energized with full forward torque; Choice D is false because neither supply voltage magnitude nor field flux magnitude has changed.",
      "calculatorTip": "Sign check on $T = k\\Phi I_a$: reverse supply $\\implies (-\\Phi)(-I_a) = +T$ (SAME direction!). To reverse a DC motor, reverse EITHER armature OR field—not both.",
      "trap": "This is one of the highest-yield REE board questions: swapping the two main supply terminals of ANY DC shunt or series motor does NOT reverse its rotation!"
    }
  ]
});
