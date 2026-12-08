window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "we5_03_esas01_03_chem_phys",
  "title": "ESAS 01–03: Chemistry, Physics 1 & Physics 2 Refresher",
  "shortTitle": "ESAS 01–03: Chem & Phys 1–2",
  "subject": "ESAS 01–03",
  "weekTag": "Weekly Exam 5 (Dec 12)",
  "recommendedMinutes": 40,
  "description": "25 Python-verified refresher items targeting high-yield traps across ESAS 01 Chemistry (8), ESAS 02 Physics 1 (9), and ESAS 03 Physics 2 (8): psig/Kelvin gas laws, molality vs. molarity, Faraday electrolysis, altitude-vs-radius gravitation, Kepler's 3rd law, inelastic collisions, sound dB & W/cm² traps, Physics Notes typos, TIR, corrective eye lenses, and illumination.",
  "questions": [
    {
      "id": "cp-01",
      "number": 1,
      "subtopic": "Solutions & Concentration",
      "category": "Concept/Twist",
      "twistType": "Temperature-Dependence Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Why do chemists and engineers prefer **molality ($m$)** over **molarity ($M$)** when measuring solution concentration across a wide temperature range?",
      "choices": [
        "Because molality uses mass of solvent (kg), which does not change with thermal expansion, whereas molarity uses solution volume (L), which changes with temperature.",
        "Because molarity depends on the solute's mass while molality depends on the solution's volume.",
        "Because molality is an extensive property that scales with sample size.",
        "Because molarity is always strictly greater than molality for every aqueous solution."
      ],
      "answerIndex": 0,
      "solution": "**Molarity** is $M = \\dfrac{\\text{mol solute}}{\\text{L solution}}$: heating expands the liquid volume, changing $M$ even though no solute was added. **Molality** is $m = \\dfrac{\\text{mol solute}}{\\text{kg solvent}}$: mass is completely unaffected by temperature, making molality temperature-independent. (Both $M$ and $m$ are **intensive** properties.)",
      "calculatorTip": "Key word hook: **molaLity = kg soLvent (mass $\\to$ T-independent)**; **molaRity = L solution (volume $\\to$ T-dependent)**.",
      "trap": "Choice B swaps the definitions; Choice C calls concentration 'extensive' (wrong—density, temperature, and concentration are all **intensive**).",
      "path": [
        "ESAS",
        "Chemistry",
        "Solutions & Concentration"
      ]
    },
    {
      "id": "cp-02",
      "number": 2,
      "subtopic": "Gas Laws",
      "category": "Computation",
      "twistType": "Gauge-Pressure & Kelvin Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A rigid, sealed $\\text{SF}_6$ breaker gas tank reads **$30.0\\text{ psig}$** at **$27^\\circ\\text{C}$**. If ambient heating raises the gas temperature to **$127^\\circ\\text{C}$**, what is the new **gauge pressure**? (Use $P_{\\text{atm}} = 14.7\\text{ psi}$ and $T(\\text{K}) = {}^\\circ\\text{C} + 273$.)",
      "choices": [
        "$40.0\\text{ psig}$",
        "$59.6\\text{ psig}$",
        "$44.9\\text{ psig}$",
        "$141.1\\text{ psig}$"
      ],
      "answerIndex": 2,
      "solution": "Gas laws ALWAYS require **absolute pressure** and **absolute temperature**: $$P_{1,\\text{abs}} = 30.0 + 14.7 = 44.7\\text{ psia}, \\qquad T_1 = 27 + 273 = 300\\text{ K}, \\qquad T_2 = 127 + 273 = 400\\text{ K}$$ By Gay-Lussac's Law ($V$ constant): $$P_{2,\\text{abs}} = 44.7\\left(\\frac{400}{300}\\right) = 59.6\\text{ psia}$$ Convert back to **gauge pressure**: $$P_{2,\\text{gauge}} = 59.6 - 14.7 = 44.9\\text{ psig}$$",
      "calculatorTip": "Two-step safety check: `+14.7` BEFORE the ratio, `-14.7` AFTER the ratio. Type `(30 + 14.7) × 400 ÷ 300 - 14.7 = 44.9`.",
      "trap": "Choice A ($40.0$) forgets to convert psig $\\to$ psia; Choice B ($59.6$) stops at absolute pressure without subtracting $14.7$; Choice D ($141.1$) plugs Celsius straight into $T_2/T_1$!",
      "path": [
        "ESAS",
        "Chemistry",
        "Gas Laws"
      ]
    },
    {
      "id": "cp-03",
      "number": 3,
      "subtopic": "Solutions & Concentration",
      "category": "Computation",
      "twistType": "Unit-Conversion Formula",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Battery electrolyte sulfuric acid ($\\text{H}_2\\text{SO}_4$, $\\text{MW} = 98\\text{ g/mol}$) is **$49\\%$ by mass** and has a density of **$\\rho = 1.38\\text{ g/mL}$**. What is its **Molarity ($M$)**?",
      "choices": [
        "$5.00\\text{ M}$",
        "$6.90\\text{ M}$",
        "$0.69\\text{ M}$",
        "$13.80\\text{ M}$"
      ],
      "answerIndex": 1,
      "solution": "Consider $1\\text{ L} = 1{,}000\\text{ mL}$ of solution: total mass $= 1{,}000 \\times 1.38 = 1{,}380\\text{ g}$. Mass of pure $\\text{H}_2\\text{SO}_4$ $= 0.49 \\times 1{,}380 = 676.2\\text{ g}$. Moles in $1\\text{ L}$: $$M = \\frac{676.2}{98} = 6.90\\text{ M}$$ (Shortcut formula: $M = \\dfrac{10 \\times (\\%\\text{ wt}) \\times \\rho}{\\text{MW}} = \\dfrac{10 \\times 49 \\times 1.38}{98} = 6.90\\text{ M}$.)",
      "calculatorTip": "Memorize `M = 10 × (%wt) × rho ÷ MW`. Notice `49 / 98 = 0.5`, so `10 × 0.5 × 1.38 = 6.90` cleanly!",
      "trap": "Choice A ($5.00\\text{ M}$) forgets density $\\rho$; Choice C ($0.69\\text{ M}$) drops the factor of $10$; Choice D ($13.80$) is the **Normality** ($2 \\times M$ for diprotic $\\text{H}_2\\text{SO}_4$).",
      "path": [
        "ESAS",
        "Chemistry",
        "Solutions & Concentration"
      ]
    },
    {
      "id": "cp-04",
      "number": 4,
      "subtopic": "Graham's Law",
      "category": "Computation",
      "twistType": "Inverse-Square-Root Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "At the same temperature and pressure, how many times faster does helium ($\\text{He}$, $M = 4\\text{ g/mol}$) effuse through a microscopic pinhole compared to sulfur dioxide ($\\text{SO}_2$, $M = 64\\text{ g/mol}$)?",
      "choices": [
        "$16$ times faster",
        "$0.25$ times faster",
        "$2$ times faster",
        "$4$ times faster"
      ],
      "answerIndex": 3,
      "solution": "By **Graham's Law of Effusion**, effusion rate is inversely proportional to the **square root** of molar mass: $$\\frac{r_{\\text{He}}}{r_{\\text{SO}_2}} = \\sqrt{\\frac{M_{\\text{SO}_2}}{M_{\\text{He}}}} = \\sqrt{\\frac{64}{4}} = \\sqrt{16} = 4$$ Helium effuses **$4$ times faster**.",
      "calculatorTip": "Press `√(64 ÷ 4) = 4`. Quick sanity check: lighter gas MUST move faster, so the ratio must be $> 1$.",
      "trap": "Choice A ($16$) forgets the square root; Choice B ($0.25$) puts the lighter gas in the numerator instead of using the inverse relation.",
      "path": [
        "ESAS",
        "Chemistry",
        "Graham's Law"
      ]
    },
    {
      "id": "cp-05",
      "number": 5,
      "subtopic": "Acids & pH",
      "category": "Concept/Twist",
      "twistType": "Logarithmic Scaling Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "If an industrial cooling water sample becomes more acidic so that its **pH drops from $5.0$ to $3.0$**, how does its hydrogen ion concentration $[H^+]$ change?",
      "choices": [
        "It increases by a factor of $2$.",
        "It decreases by a factor of $100$.",
        "It increases by a factor of $100$.",
        "It increases by a factor of $20$."
      ],
      "answerIndex": 2,
      "solution": "Since $\\text{pH} = -\\log_{10}[H^+]$, we have $[H^+] = 10^{-\\text{pH}}$. At $\\text{pH} = 5$, $[H^+] = 10^{-5}\\text{ M}$; at $\\text{pH} = 3$, $[H^+] = 10^{-3}\\text{ M}$. The ratio is: $$\\frac{10^{-3}}{10^{-5}} = 10^{2} = 100$$ So $[H^+]$ **increases by a factor of $100$**.",
      "calculatorTip": "Each 1-unit drop in pH multiplies $[H^+]$ by **10**; a 2-unit drop multiplies $[H^+]$ by $10^2 = 100$.",
      "trap": "Choice A treats the pH scale as linear; Choice B gets the direction backwards (lower pH = MORE acidic = HIGHER $[H^+]$).",
      "path": [
        "ESAS",
        "Chemistry",
        "Acids & pH"
      ]
    },
    {
      "id": "cp-06",
      "number": 6,
      "subtopic": "Electrochemistry",
      "category": "Engineering Application",
      "twistType": "Valence-Electron Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "During copper busbar electroplating from a $\\text{CuSO}_4$ bath ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$, atomic mass $M = 63.55\\text{ g/mol}$), a steady DC current of **$10\\text{ A}$** flows for **$1{,}930\\text{ s}$**. Using $F = 96{,}500\\text{ C/mol } e^-$, what mass of copper is deposited?",
      "choices": [
        "$6.36\\text{ g}$",
        "$12.71\\text{ g}$",
        "$3.18\\text{ g}$",
        "$0.10\\text{ g}$"
      ],
      "answerIndex": 0,
      "solution": "Apply **Faraday's Law of Electrolysis** with $n = 2$ moles of electrons per mole of $\\text{Cu}^{2+}$: $$m = \\frac{I \\, t \\, M}{n \\, F} = \\frac{(10)(1{,}930)(63.55)}{(2)(96{,}500)} = \\frac{19{,}300}{193{,}000} \\times 63.55 = 0.10 \\times 63.55 = 6.355\\text{ g} \\approx 6.36\\text{ g}$$",
      "calculatorTip": "Type `(10 × 1930 × 63.55) ÷ (2 × 96500) = 6.355`. Always check the ion charge ($n = 2$ for $\\text{Cu}^{2+}$, $n = 3$ for $\\text{Al}^{3+}$, $n = 1$ for $\\text{Ag}^+$)!",
      "trap": "Choice B ($12.71\\text{ g}$) forgets to divide by $n = 2$ electrons per copper ion; Choice D ($0.10$) reports moles instead of grams.",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry"
      ]
    },
    {
      "id": "cp-07",
      "number": 7,
      "subtopic": "Electrochemistry",
      "category": "Concept/Twist",
      "twistType": "Galvanic vs. Electrolytic Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Which statement holds true in **BOTH** a spontaneous galvanic cell (battery discharging) AND an externally driven electrolytic cell (battery charging / electroplating)?",
      "choices": [
        "The anode is always positively charged and the cathode is always negatively charged.",
        "Oxidation always occurs at the anode, and reduction always occurs at the cathode.",
        "Electrons always flow through the external wire from the cathode to the anode.",
        "Electrical energy is always converted into chemical energy."
      ],
      "answerIndex": 1,
      "solution": "The signs ($+/-$) of the electrodes **flip** between galvanic cells (anode is $-$, cathode is $+$) and electrolytic cells (anode is $+$, cathode is $-$). However, by definition, **Oxidation ALWAYS occurs at the Anode (AN OX)** and **Reduction ALWAYS occurs at the Cathode (RED CAT)**, and electrons always leave the anode toward the cathode through the external wire.",
      "calculatorTip": "Never memorize electrodes by `$+$` or `$-$`; memorize **AN OX / RED CAT** (both vowels, both consonants).",
      "trap": "Choice A only holds for electrolytic cells; Choice C reverses electron flow direction.",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry"
      ]
    },
    {
      "id": "cp-08",
      "number": 8,
      "subtopic": "Stoichiometry",
      "category": "Computation",
      "twistType": "Limiting-Reagent Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Consider the fuel-cell reaction $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$. If **$6.0\\text{ mol }\\text{H}_2$** and **$2.0\\text{ mol }\\text{O}_2$** react and actually produce **$3.2\\text{ mol }\\text{H}_2\\text{O}$**, what is the **percent yield**?",
      "choices": [
        "$53.3\\%$",
        "$40.0\\%$",
        "$64.0\\%$",
        "$80.0\\%$"
      ],
      "answerIndex": 3,
      "solution": "First find the **limiting reagent**: $6.0\\text{ mol }\\text{H}_2$ could make $6.0\\text{ mol }\\text{H}_2\\text{O}$, whereas $2.0\\text{ mol }\\text{O}_2$ can make at most $2.0 \\times 2 = 4.0\\text{ mol }\\text{H}_2\\text{O}$. Thus **$\\text{O}_2$ is limiting** and Theoretical Yield $= 4.0\\text{ mol }\\text{H}_2\\text{O}$: $$\\%\\text{ Yield} = \\frac{\\text{Actual}}{\\text{Theoretical}} \\times 100\\% = \\frac{3.2}{4.0} \\times 100\\% = 80.0\\%$$",
      "calculatorTip": "Always test BOTH reactants to find the **smaller** theoretical product amount before computing `% Yield`!",
      "trap": "Choice A ($53.3\\%$) divides $3.2$ by $6.0\\text{ mol}$ (the excess reactant $\\text{H}_2$ instead of limiting $\\text{O}_2$).",
      "path": [
        "ESAS",
        "Chemistry",
        "Stoichiometry"
      ]
    },
    {
      "id": "cp-09",
      "number": 9,
      "subtopic": "Kinematics",
      "category": "Concept/Twist",
      "twistType": "Velocity vs. Speed Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An autonomous substation inspection robot drives around one complete circular perimeter track of radius **$50\\text{ m}$** in **$40\\text{ s}$**, stopping at the exact point where it started. What are its **average speed** and **average velocity** for the lap?",
      "choices": [
        "Average speed $= 7.85\\text{ m/s}$; average velocity $= 0\\text{ m/s}$",
        "Average speed $= 7.85\\text{ m/s}$; average velocity $= 7.85\\text{ m/s}$",
        "Average speed $= 0\\text{ m/s}$; average velocity $= 7.85\\text{ m/s}$",
        "Average speed $= 1.25\\text{ m/s}$; average velocity $= 1.25\\text{ m/s}$"
      ],
      "answerIndex": 0,
      "solution": "**Average speed** uses total distance traveled: $v_{\\text{avg, speed}} = \\dfrac{2\\pi(50)}{40} = 7.85\\text{ m/s}$. **Average velocity** uses net displacement $\\Delta \\vec{r}$: since the robot returns to its exact starting point, $\\Delta \\vec{r} = 0$, so **average velocity $= 0\\text{ m/s}$**!",
      "calculatorTip": "Type `2 × π × 50 ÷ 40 = 7.85`. Whenever an object ends where it started, net displacement and average velocity are ALWAYS zero.",
      "trap": "Choice B equates average speed with average velocity; Choice D divides radius $50\\text{ m}$ by $40\\text{ s}$ instead of circumference $2\\pi R$.",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics"
      ]
    },
    {
      "id": "cp-10",
      "number": 10,
      "subtopic": "Kinematics",
      "category": "Computation",
      "twistType": "Missing-Factor-of-2 Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A utility service truck traveling at **$20\\text{ m/s}$** applies uniform braking at **$-4.0\\text{ m/s}^2$** until it comes to a complete stop. How far does the truck travel while braking?",
      "choices": [
        "$100\\text{ m}$",
        "$5\\text{ m}$",
        "$50\\text{ m}$",
        "$25\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Use the time-independent kinematics equation $v^2 = v_0^2 + 2 a \\Delta x$ with $v = 0$: $$0 = 20^2 + 2(-4.0)\\Delta x \\implies 8\\Delta x = 400 \\implies \\Delta x = 50\\text{ m}$$ (Check via average velocity: stopping time $t = 20/4 = 5\\text{ s}$, so $\\Delta x = \\frac{20+0}{2}(5) = 50\\text{ m}$.)",
      "calculatorTip": "Press `20^2 ÷ (2 × 4) = 50`. Double-check by finding $t = v_0/a = 5\\text{ s}$ and multiplying by average speed $10\\text{ m/s}$.",
      "trap": "Choice A ($100\\text{ m}$) forgets the `2` in $2 a \\Delta x$ (or multiplies $v_0 \\times t = 20 \\times 5$ instead of average speed); Choice B ($5$) is stopping time in seconds!",
      "path": [
        "ESAS",
        "Physics 1",
        "Kinematics"
      ]
    },
    {
      "id": "cp-11",
      "number": 11,
      "subtopic": "Newton's Laws",
      "category": "Engineering Application",
      "twistType": "Apparent-Weight Sign Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An **$80\\text{ kg}$** switchgear crate sits on a floor load cell inside a freight elevator accelerating **upward** at **$2.2\\text{ m/s}^2$**. Using $g = 9.8\\text{ m/s}^2$, what apparent weight does the load cell read?",
      "choices": [
        "$608\\text{ N}$",
        "$784\\text{ N}$",
        "$176\\text{ N}$",
        "$960\\text{ N}$"
      ],
      "answerIndex": 3,
      "solution": "Apply Newton's 2nd Law vertically (upward positive): $$N - mg = ma \\implies N = m(g + a) = 80(9.8 + 2.2) = 80(12.0) = 960\\text{ N}$$ Because the floor pushes extra hard to accelerate the crate upward, the scale reads heavier than its static weight ($784\\text{ N}$).",
      "calculatorTip": "Intuition check: when an elevator starts going UP, your knees feel heavier ($g + a$); when accelerating DOWN, you feel lighter ($g - a$).",
      "trap": "Choice A ($608\\text{ N}$) subtracts $g - a$ (downward acceleration); Choice B ($784\\text{ N}$) gives static weight $mg$; Choice C ($176\\text{ N}$) gives only $ma$.",
      "path": [
        "ESAS",
        "Physics 1",
        "Newton's Laws"
      ]
    },
    {
      "id": "cp-12",
      "number": 12,
      "subtopic": "Gravitation & Orbits",
      "category": "Computation",
      "twistType": "Altitude vs. Radius Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A weather satellite weighs **$900\\text{ N}$** on Earth's surface (distance $R_E$ from Earth's center). What is its weight when orbiting at an **altitude of $2 R_E$ above Earth's surface**?",
      "choices": [
        "$225\\text{ N}$",
        "$100\\text{ N}$",
        "$300\\text{ N}$",
        "$450\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "Altitude $h = 2 R_E$ is measured **above the surface**, so the distance from Earth's **center** is: $$r = R_E + h = R_E + 2 R_E = 3 R_E$$ By Newton's inverse-square law of gravitation ($W \\propto 1/r^2$): $$W = W_0\\left(\\frac{R_E}{3 R_E}\\right)^2 = \\frac{900}{9} = 100\\text{ N}$$",
      "calculatorTip": "Always underline the word **altitude** vs. **distance from center**! Altitude $h \\implies r = R_E + h$. Type `900 ÷ (1 + 2)^2 = 100`.",
      "trap": "Choice A ($225\\text{ N} = 900/2^2$) is the classic ESAS 02 trap—using $2 R_E$ instead of $R_E + 2 R_E = 3 R_E$; Choice C ($300\\text{ N}$) forgets to square the radius ratio.",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation & Orbits"
      ]
    },
    {
      "id": "cp-13",
      "number": 13,
      "subtopic": "Gravitation & Orbits",
      "category": "Concept/Twist",
      "twistType": "Power-Law Scaling Twist",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Two communication satellites orbit the same planet in circular orbits. If Satellite B's orbital radius is **$4$ times** Satellite A's orbital radius ($R_B = 4 R_A$), how does Satellite B's orbital period $T_B$ compare to $T_A$?",
      "choices": [
        "$T_B = 8\\,T_A$",
        "$T_B = 4\\,T_A$",
        "$T_B = 16\\,T_A$",
        "$T_B = 2\\,T_A$"
      ],
      "answerIndex": 0,
      "solution": "By **Kepler's Third Law**, $T^2 \\propto R^3$: $$\\left(\\frac{T_B}{T_A}\\right)^2 = \\left(\\frac{R_B}{R_A}\\right)^3 = 4^3 = 64 \\implies \\frac{T_B}{T_A} = \\sqrt{64} = 8$$",
      "calculatorTip": "Remember $T \\propto R^{3/2}$: take the square root first ($\\sqrt{4} = 2$), then cube it ($2^3 = 8$)!",
      "trap": "Choice C ($16$) assumes $T \\propto R^2$; Choice B ($4$) assumes linear scaling.",
      "path": [
        "ESAS",
        "Physics 1",
        "Gravitation & Orbits"
      ]
    },
    {
      "id": "cp-14",
      "number": 14,
      "subtopic": "Work & Energy",
      "category": "Concept/Twist",
      "twistType": "Sign-Convention Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A $3.0\\text{ kg}$ motor housing slides across a workshop floor with **$45\\text{ J}$** of kinetic energy and is gradually brought to a complete stop by friction. What is the **net work** done on the housing to stop it?",
      "choices": [
        "$+45\\text{ J}$",
        "$0\\text{ J}$",
        "$-45\\text{ J}$",
        "$-135\\text{ J}$"
      ],
      "answerIndex": 2,
      "solution": "By the **Work-Energy Theorem**, $W_{\\text{net}} = \\Delta KE = KE_f - KE_i$: $$W_{\\text{net}} = 0 - 45\\text{ J} = -45\\text{ J}$$ Friction acts opposite to the direction of motion, removing energy from the object, so the work done on the object is **negative**.",
      "calculatorTip": "Slowing down $\\implies \\Delta KE < 0 \\implies W_{\\text{net}}$ is **negative**! Mass ($3.0\\text{ kg}$) is extra distractor data.",
      "trap": "Choice A ($+45\\text{ J}$) drops the negative sign; Choice D ($-135\\text{ J}$) multiplies $45\\text{ J}$ by the $3.0\\text{ kg}$ mass unnecessarily.",
      "path": [
        "ESAS",
        "Physics 1",
        "Work & Energy"
      ]
    },
    {
      "id": "cp-15",
      "number": 15,
      "subtopic": "Momentum & Collisions",
      "category": "Computation",
      "twistType": "Inelastic Energy-Loss Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A **$4.0\\text{ kg}$** cable trolley moving at **$6.0\\text{ m/s}$** collides and locks together with a stationary **$2.0\\text{ kg}$** trolley on a frictionless rail. How much **kinetic energy is lost** during the collision?",
      "choices": [
        "$48\\text{ J}$",
        "$24\\text{ J}$",
        "$0\\text{ J}$",
        "$72\\text{ J}$"
      ],
      "answerIndex": 1,
      "solution": "Momentum is conserved in a perfectly inelastic collision: $$(4)(6) + (2)(0) = (4 + 2)v_f \\implies v_f = \\frac{24}{6} = 4.0\\text{ m/s}$$ Compare initial and final kinetic energies: $$KE_i = \\frac{1}{2}(4)(6^2) = 72\\text{ J}, \\qquad KE_f = \\frac{1}{2}(6)(4^2) = 48\\text{ J}$$ $$\\Delta KE_{\\text{lost}} = 72 - 48 = 24\\text{ J}$$",
      "calculatorTip": "Check: in ANY sticking collision, kinetic energy is NEVER conserved (converted to heat/sound/deformation). Compute $v_f$ from momentum first, then $KE_i - KE_f$.",
      "trap": "Choice A ($48\\text{ J}$) gives the **final** kinetic energy instead of the kinetic energy **lost**; Choice C ($0\\text{ J}$) mistakenly treats a sticking collision as elastic.",
      "path": [
        "ESAS",
        "Physics 1",
        "Momentum & Collisions"
      ]
    },
    {
      "id": "cp-16",
      "number": 16,
      "subtopic": "Simple Harmonic Motion",
      "category": "Concept/Twist",
      "twistType": "Amplitude-Independence Twist",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A mass-spring system oscillates in Simple Harmonic Motion (SHM) with amplitude $A$, frequency $f$, and maximum speed $v_{\\max}$. If you pull the mass back twice as far so the amplitude doubles to **$2A$** (within Hooke's law), how do $f$ and $v_{\\max}$ change?",
      "choices": [
        "Both $f$ and $v_{\\max}$ double.",
        "$f$ halves and $v_{\\max}$ stays unchanged.",
        "Both $f$ and $v_{\\max}$ stay unchanged.",
        "$f$ stays unchanged and $v_{\\max}$ doubles."
      ],
      "answerIndex": 3,
      "solution": "For an ideal spring-mass oscillator, frequency depends ONLY on stiffness $k$ and mass $m$: $$f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$$ So **$f$ (and $\\omega = 2\\pi f$) is completely independent of amplitude $A$**. Meanwhile, $v_{\\max} = \\omega A$, so doubling $A$ **doubles $v_{\\max}$**.",
      "calculatorTip": "Remember: bigger amplitude = farther to travel, but spring pulls proportionally harder, so the trip takes the exact same period $T$!",
      "trap": "Choice A assumes a wider swing takes longer or runs faster in frequency—both period and frequency are invariant in ideal SHM.",
      "path": [
        "ESAS",
        "Physics 1",
        "Simple Harmonic Motion"
      ]
    },
    {
      "id": "cp-17",
      "number": 17,
      "subtopic": "Rotational Motion",
      "category": "Engineering Application",
      "twistType": "Missing-Half & Time-Division Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A backup generator flywheel with moment of inertia **$I = 50\\text{ kg}\\cdot\\text{m}^2$** spins up from rest to **$\\omega = 20\\text{ rad/s}$** in **$10\\text{ s}$**. What average mechanical power is delivered to the flywheel?",
      "choices": [
        "$1.0\\text{ kW}$",
        "$2.0\\text{ kW}$",
        "$10.0\\text{ kW}$",
        "$0.05\\text{ kW}$"
      ],
      "answerIndex": 0,
      "solution": "Rotational kinetic energy gained from rest: $$KE_{\\text{rot}} = \\frac{1}{2} I \\omega^2 = \\frac{1}{2}(50)(20^2) = 10{,}000\\text{ J} = 10.0\\text{ kJ}$$ Divide by the spin-up time $t = 10\\text{ s}$ to get average power: $$P_{\\text{avg}} = \\frac{10{,}000\\text{ J}}{10\\text{ s}} = 1{,}000\\text{ W} = 1.0\\text{ kW}$$",
      "calculatorTip": "Press `0.5 × 50 × 20^2 ÷ 10 = 1000 W` $\\to$ `1.0 kW`.",
      "trap": "Choice B ($2.0\\text{ kW}$) omits the $\\frac{1}{2}$ in rotational KE; Choice C ($10.0\\text{ kW}$) confuses energy ($10\\text{ kJ}$) with power; Choice D ($0.05\\text{ kW}$) forgets to square $\\omega$.",
      "path": [
        "ESAS",
        "Physics 1",
        "Rotational Motion"
      ]
    },
    {
      "id": "cp-18",
      "number": 18,
      "subtopic": "Waves",
      "category": "Concept/Twist",
      "twistType": "Boundary-Invariance Rule",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "When a monochromatic laser beam passes from air ($n = 1.0$) into glass fiber ($n = 1.5$), which wave property **remains unchanged**?",
      "choices": [
        "Wavelength $\\lambda$",
        "Frequency $f$",
        "Propagation speed $v$",
        "Both speed $v$ and wavelength $\\lambda$"
      ],
      "answerIndex": 1,
      "solution": "When any wave crosses a boundary into a new medium, its **frequency $f$** is locked by the source and **never changes**. Inside glass ($n = 1.5$), both speed ($v = c/n$) and wavelength ($\\lambda = \\lambda_0/n$) shrink by a factor of $1.5$ so that $v = f\\lambda$ stays consistent.",
      "calculatorTip": "Universal wave rule (light, sound, water): crossing media keeps **frequency constant**; $v$ and $\\lambda$ scale together.",
      "trap": "Students often assume wavelength stays fixed because color is commonly quoted in nanometers (that nanometer figure is the vacuum wavelength!).",
      "path": [
        "ESAS",
        "Physics 2",
        "Waves"
      ]
    },
    {
      "id": "cp-19",
      "number": 19,
      "subtopic": "Sound & Decibels",
      "category": "Concept/Twist",
      "twistType": "Notes Typo Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "What is the correct physical definition and SI unit of **sound intensity ($I$)**?",
      "choices": [
        "Power divided by Time ($\\text{W/s}$)",
        "Energy divided by Area ($\\text{J/m}^2$)",
        "Power divided by Area ($\\text{W/m}^2$)",
        "Force divided by Time ($\\text{N/s}$)"
      ],
      "answerIndex": 2,
      "solution": "**Sound intensity** is the average acoustic **power** transmitted per unit perpendicular **area**: $$I = \\frac{P}{A} \\quad \\left(\\text{units: }\\text{W/m}^2\\right)$$ (Watch out: Excel's `Notes - Physics - Page 04.pdf` has a typo printing `Power / Time`—always remember Power per unit **Area**!)",
      "calculatorTip": "Verify against the threshold of hearing $I_0 = 10^{-12}\\text{ W/m}^2$—its unit immediately tells you $I = \\text{Power / Area}$!",
      "trap": "Choice A (`Power / Time`) is the exact typo printed in Excel's Physics Notes Page 04!",
      "path": [
        "ESAS",
        "Physics 2",
        "Sound & Decibels"
      ]
    },
    {
      "id": "cp-20",
      "number": 20,
      "subtopic": "Sound & Decibels",
      "category": "Engineering Application",
      "twistType": "cm²-to-m² Unit Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An acoustic sensor next to a substation transformer measures a sound intensity of **$1.0 \\times 10^{-8}\\text{ W/cm}^2$**. Using threshold intensity $I_0 = 10^{-12}\\text{ W/m}^2$, what is the sound intensity level in **decibels (dB)**?",
      "choices": [
        "$40\\text{ dB}$",
        "$60\\text{ dB}$",
        "$100\\text{ dB}$",
        "$80\\text{ dB}$"
      ],
      "answerIndex": 3,
      "solution": "First convert $\\text{W/cm}^2$ to $\\text{W/m}^2$. Since $1\\text{ m}^2 = (100\\text{ cm})^2 = 10^4\\text{ cm}^2$: $$I = (1.0 \\times 10^{-8}\\text{ W/cm}^2) \\times 10^4 = 1.0 \\times 10^{-4}\\text{ W/m}^2$$ Now compute the decibel level: $$\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right) = 10\\log_{10}\\left(\\frac{10^{-4}}{10^{-12}}\\right) = 10\\log_{10}(10^8) = 80\\text{ dB}$$",
      "calculatorTip": "Always check the area unit before dividing by $I_0 = 10^{-12}\\text{ W/m}^2$! Multiply $\\text{W/cm}^2$ by $10^4$ first.",
      "trap": "Choice A ($40\\text{ dB}$) forgets to convert $\\text{cm}^2 \\to \\text{m}^2$ (exact trap in Excel's ESAS 03 Q20!); Choice B ($60\\text{ dB}$) multiplies by $100$ instead of $100^2 = 10^4$.",
      "path": [
        "ESAS",
        "Physics 2",
        "Sound & Decibels"
      ]
    },
    {
      "id": "cp-21",
      "number": 21,
      "subtopic": "Sound & Decibels",
      "category": "Computation",
      "twistType": "20-log vs. 10-log Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Standing **$5\\text{ m}$** from an outdoor diesel generator (modeled as a point source in an open field), a meter reads **$95\\text{ dB}$**. What is the sound level when you walk to **$50\\text{ m}$** away?",
      "choices": [
        "$75\\text{ dB}$",
        "$85\\text{ dB}$",
        "$9.5\\text{ dB}$",
        "$115\\text{ dB}$"
      ],
      "answerIndex": 0,
      "solution": "Sound intensity drops as $1/r^2$, so the decibel change with distance uses **$20\\log_{10}$** (not $10\\log_{10}$): $$\\beta_2 = \\beta_1 + 20\\log_{10}\\left(\\frac{r_1}{r_2}\\right) = 95 + 20\\log_{10}\\left(\\frac{5}{50}\\right) = 95 + 20(-1) = 75\\text{ dB}$$ Increasing distance by $10\\times$ cuts intensity by $100\\times$, dropping sound level by **$20\\text{ dB}$**.",
      "calculatorTip": "Memorize two instant sound benchmarks: $2\\times$ distance $\\to -6\\text{ dB}$; $10\\times$ distance $\\to -20\\text{ dB}$.",
      "trap": "Choice B ($85\\text{ dB}$) uses $10\\log_{10}(5/50)$ instead of $20\\log_{10}$; Choice C ($9.5\\text{ dB}$) divides decibels linearly by $10$.",
      "path": [
        "ESAS",
        "Physics 2",
        "Sound & Decibels"
      ]
    },
    {
      "id": "cp-22",
      "number": 22,
      "subtopic": "Refraction & TIR",
      "category": "Computation",
      "twistType": "Trig-Inverse Look-Alike",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Light travels inside an optical fiber core ($n_1 = 1.60$) surrounded by cladding ($n_2 = 1.20$). What is the **critical angle $\\theta_c$** for total internal reflection at the core-cladding boundary?",
      "choices": [
        "$36.87^\\circ$",
        "$48.59^\\circ$",
        "$41.41^\\circ$",
        "$53.13^\\circ$"
      ],
      "answerIndex": 1,
      "solution": "Total internal reflection occurs going from higher $n_1$ to lower $n_2$ when $\\theta_r = 90^\\circ$ in Snell's Law ($n_1\\sin\\theta_c = n_2\\sin 90^\\circ$): $$\\sin\\theta_c = \\frac{n_2}{n_1} = \\frac{1.20}{1.60} = 0.75 \\implies \\theta_c = \\arcsin(0.75) = 48.59^\\circ$$",
      "calculatorTip": "Make sure calculator is in **DEG** mode! Press `SHIFT sin (1.2 ÷ 1.6) = 48.59°`. Remember: smaller $n$ ALWAYS goes on top so $\\sin\\theta_c \\le 1$.",
      "trap": "Choice A ($36.87^\\circ$) uses $\\arctan(0.75)$ (Brewster's angle formula instead of critical angle!); Choice C ($41.41^\\circ$) uses $\\arccos(0.75)$.",
      "path": [
        "ESAS",
        "Physics 2",
        "Refraction & TIR"
      ]
    },
    {
      "id": "cp-23",
      "number": 23,
      "subtopic": "Mirrors & Lenses",
      "category": "Concept/Twist",
      "twistType": "Universal Diverging Rule",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A wide-angle **convex security mirror** is mounted at a blind warehouse intersection. For ANY real object placed anywhere in front of this convex mirror, what are the characteristics of the image formed?",
      "choices": [
        "Real, inverted, and reduced",
        "Virtual, upright, and magnified",
        "Virtual, upright, and reduced",
        "Real, upright, and magnified"
      ],
      "answerIndex": 2,
      "solution": "A **convex mirror** (just like a **concave/diverging lens**) has a negative focal length ($f < 0$). Because $\\frac{1}{q} = \\frac{1}{f} - \\frac{1}{p} < 0$ for every positive object distance $p > 0$, we ALWAYS get $q < 0$ (**virtual**) and $0 < M = -q/p < 1$ (**upright and reduced**).",
      "calculatorTip": "Think of a passenger side-view car mirror ('Objects in mirror are closer than they appear'): always **Virtual, Upright, Reduced**!",
      "trap": "Choice B ('virtual, upright, magnified') is a **concave** (makeup/shaving) mirror when $p < f$, NOT a convex mirror.",
      "path": [
        "ESAS",
        "Physics 2",
        "Mirrors & Lenses"
      ]
    },
    {
      "id": "cp-24",
      "number": 24,
      "subtopic": "Mirrors & Lenses",
      "category": "Computation",
      "twistType": "Virtual-Image Sign & Meter Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A far-sighted (hyperopic) technician has a near point of **$100\\text{ cm}$** and wants to read a wiring diagram clearly at **$25\\text{ cm}$**. What corrective lens power (in **diopters**) is needed?",
      "choices": [
        "$+3.0\\text{ D}$",
        "$+5.0\\text{ D}$",
        "$-3.0\\text{ D}$",
        "$+0.03\\text{ D}$"
      ],
      "answerIndex": 0,
      "solution": "The lens must take an object at $p = 25\\text{ cm} = 0.25\\text{ m}$ and form a **virtual** image on the same side at the eye's near point, so $q = -100\\text{ cm} = -1.00\\text{ m}$ (negative because virtual!). Power in diopters requires **meters**: $$P = \\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q} = \\frac{1}{0.25} + \\frac{1}{-1.00} = 4.0 - 1.0 = +3.0\\text{ D}$$",
      "calculatorTip": "Convert to **meters** FIRST (`0.25` and `-1.00`) and keep $q$ **negative** for virtual eye images! Positive D = converging lens (hyperopia).",
      "trap": "Choice B ($+5.0\\text{ D}$) forgets the minus sign on $q = -1.00\\text{ m}$; Choice D ($+0.03\\text{ D}$) leaves distances in centimeters; Choice C ($-3.0\\text{ D}$) prescribes a nearsighted diverging lens.",
      "path": [
        "ESAS",
        "Physics 2",
        "Mirrors & Lenses"
      ]
    },
    {
      "id": "cp-25",
      "number": 25,
      "subtopic": "Illumination",
      "category": "Engineering Application",
      "twistType": "Slant-Distance & Cosine³ Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A workshop lamp with luminous intensity **$I = 400\\text{ cd}$** hangs **$h = 2.0\\text{ m}$** directly above point $A$ on a horizontal workbench. Find the horizontal illuminance $E_B$ at point $B$ on the same bench where the light ray hits at **$\\theta = 60^\\circ$** from the vertical normal.",
      "choices": [
        "$50.0\\text{ lx}$",
        "$25.0\\text{ lx}$",
        "$100.0\\text{ lx}$",
        "$12.5\\text{ lx}$"
      ],
      "answerIndex": 3,
      "solution": "Use the corrected illuminance formula $E = \\dfrac{I}{s^2}\\cos\\theta$ (note: Excel Physics Notes Page 05 misprints capital $I$ as `1`). First find the **slant distance** $s$ from the lamp to point $B$: $$s = \\frac{h}{\\cos\\theta} = \\frac{2.0}{\\cos 60^\\circ} = \\frac{2.0}{0.5} = 4.0\\text{ m}$$ Now substitute $s$ and $\\cos 60^\\circ$: $$E_B = \\frac{400}{(4.0)^2}\\cos 60^\\circ = \\frac{400}{16}(0.5) = 12.5\\text{ lx}$$ (Equivalently: $E_B = \\dfrac{I}{h^2}\\cos^3\\theta = \\dfrac{400}{4}(0.5)^3 = 12.5\\text{ lx}$.)",
      "calculatorTip": "Memorize the direct horizontal-plane shortcut: `E = (I ÷ h²) × cos³(θ)`. Type `400 ÷ 2^2 × (cos 60)^3 = 12.5`!",
      "trap": "Choice A ($50.0\\text{ lx}$) uses vertical height $h = 2\\text{ m}$ instead of slant distance $s = 4\\text{ m}$; Choice B ($25.0\\text{ lx}$) uses $s = 4\\text{ m}$ but drops $\\cos 60^\\circ$; Choice C ($100\\text{ lx}$) is illuminance directly below at point $A$.",
      "path": [
        "ESAS",
        "Physics 2",
        "Illumination"
      ]
    }
  ],
  "codes": {
    "Chemistry": "ESAS 01",
    "Physics 1": "ESAS 02",
    "Physics 2": "ESAS 03"
  },
  "mockExam": "Weekly Exam 5 · Sat, Dec 12"
});
