window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "overhaul_ee_elec_comms",
  "title": "EE 12 Mastery Pack: Electronics, Industrial Electronics & Communications",
  "shortTitle": "EE 12: Electronics & Comms",
  "subject": "EE Professional Subjects",
  "codes": {
    "Electronics, Industrial Electronics & Communications": "EE 12"
  },
  "weekTag": "PRC 2024-40 Topics D & E Closure",
  "recommendedMinutes": 65,
  "description": "40 Python-verified REE board-exam items closing PRC 2024-40 Topics D & E (24 concept/judgment + 16 computation): Electronics 1 & 2 (13), Industrial & Power Electronics (9), and Electronic Communications (18).",
  "questions": [
    {
      "id": "oeeec-01",
      "number": 1,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Doping & Charge Neutrality",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "Pure intrinsic silicon is doped with pentavalent phosphorus atoms to produce **N-type** semiconductor material. Which statement accurately describes its majority carriers and net electric charge?",
      "choices": [
        "Electrons are majority carriers, giving the N-type block a net negative electric charge",
        "Holes are majority carriers, and the doped crystal carries a net positive electric charge",
        "Electrons are majority carriers, and the doped crystal remains electrically neutral",
        "Electrons and holes stay equal in count because doping only lowers the bandgap energy"
      ],
      "answerIndex": 2,
      "solution": "Pentavalent **donor** atoms (P, As, Sb) contribute loosely bound valence electrons as **majority carriers** while leaving fixed positive donor ions in the lattice—so the entire N-type silicon block stays **electrically neutral**. Therefore, **Choice C** is correct. Choice A fails because each neutral phosphorus atom brings one extra proton in its nucleus along with its extra valence electron, keeping net charge zero. Choice B fails because pentavalent donors supply free electrons (N-type), not holes (which come from trivalent acceptors in P-type silicon). Choice D fails because doping raises majority electrons by orders of magnitude while suppressing minority holes via $n\\,p = n_i^2$.",
      "calculatorTip": "Memory hook: **N**-type = pentavalent donors = majority electrons, **N**eutral net charge!",
      "trap": "Never let the 'N' in N-type trick you into saying the crystal has a net negative charge—it is strictly neutral.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-02",
      "number": 2,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Special Diode Selection",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "Why are **Schottky barrier diodes** chosen over ordinary silicon PN junction diodes for the output rectification stage of a $100\\text{ kHz}$ low-voltage switched-mode power supply (SMPS)?",
      "choices": [
        "Majority-carrier conduction avoids recovery lag, giving fast switching and low $0.25\\text{ V}$ drop",
        "Heavy junction doping creates quantum tunneling with negative differential resistance at $100\\text{ kHz}$",
        "Reverse-biased depletion capacitance varies cleanly with DC bias to track switching frequency",
        "Controlled avalanche breakdown clamps the SMPS output directly without needing a feedback loop"
      ],
      "answerIndex": 0,
      "solution": "A **Schottky diode** joins metal directly to N-type silicon, conducting almost exclusively via majority electrons. With virtually zero stored minority-carrier charge, it switches cleanly at $100\\text{ kHz}+$ while cutting conduction drop from $0.7\\text{ V}$ down to **$0.2\\text{–}0.3\\text{ V}$**. Therefore, **Choice A** is correct. Choice B fails because that describes a **Tunnel (Esaki) diode**, used in microwave oscillators rather than SMPS power rectification. Choice C fails because voltage-variable reverse capacitance defines a **Varactor (varicap) diode** for RF tuning, not rectification. Choice D fails because voltage clamping in reverse breakdown defines a **Zener diode**, not a fast forward rectifier.",
      "calculatorTip": "Diode tiebreaker: **Schottky** = fast low-$V_F$ SMPS; **Varactor** = RF tuning; **Tunnel** = negative resistance; **Zener** = voltage regulation.",
      "trap": "Remember Schottky's tradeoff: ultra-fast with low $V_F$, but lower reverse breakdown voltage and higher reverse leakage than silicon PN diodes.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-03",
      "number": 3,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Zener Failure Modes",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "In a shunt **Zener diode voltage regulator** ($V_{\\text{in}}$, series resistor $R_S$, parallel Zener $V_Z$, and variable load $R_L$), under which two operating extremes does regulation fail?",
      "choices": [
        "Heaviest load (lowest $R_L$) causes Zener burnout; lightest load (open $R_L$) starves $I_Z$ below knee current",
        "Both thermal burnout and loss of regulation occur simultaneously when $R_L$ is disconnected",
        "Regulation fails only when $V_{\\text{in}}$ drops below $0.7\\text{ V}$ regardless of load resistance $R_L$",
        "Heaviest load (lowest $R_L$) starves $I_Z$ below knee current; lightest load (open $R_L$) risks thermal burnout"
      ],
      "answerIndex": 3,
      "solution": "Because $I_S = I_Z + I_L$, a **heavy load (small $R_L$, large $I_L$)** steals current until $I_Z < I_{Z,\\min}$ and $V_{\\text{out}}$ sags below $V_Z$. Conversely, a **light or open load ($I_L = 0$)** pushes all of $I_S$ straight through the Zener—creating worst-case heat $P_Z = V_Z I_S$! Therefore, **Choice D** is correct. Choice A fails because it reverses both limits—connecting a heavy load diverts current AWAY from the Zener, while removing the load dumps ALL current into it. Choice B fails because disconnecting $R_L$ drives $I_Z$ to its maximum ($I_S$), keeping $V_{\\text{out}} = V_Z$ unless the Zener overheats and opens. Choice C fails because regulation already fails the moment the unloaded $R_S\\text{–}R_L$ divider falls below $V_Z$, well above $0.7\\text{ V}$.",
      "calculatorTip": "Zener extremes: **Open load + high $V_{\\text{in}}$** = max Zener heat; **Heavy load + low $V_{\\text{in}}$** = dropout!",
      "trap": "Always test a Zener design at BOTH extremes—sizing $R_S$ only for full load can burn up the diode the instant the load unplugs!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-04",
      "number": 4,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Zener vs. Avalanche Breakdown",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "How do the physical **Zener breakdown** mechanism (below $\\sim 5\\text{ V}$) and **Avalanche breakdown** mechanism (above $\\sim 6\\text{ V}$) differ in their temperature coefficients?",
      "choices": [
        "Zener breakdown has a positive tempco ($V_Z$ rises with $T$); avalanche has a negative tempco ($V_Z$ falls)",
        "Zener breakdown has a negative tempco ($V_Z$ falls as $T$ rises); avalanche has a positive tempco ($V_Z$ rises)",
        "Both Zener and avalanche breakdown exhibit identical $-2\\text{ mV}/^\\circ\\text{C}$ negative temperature coefficients",
        "Neither breakdown voltage varies with temperature because reverse current is controlled purely by $R_S$"
      ],
      "answerIndex": 1,
      "solution": "Below $\\approx 5\\text{ V}$, strong-field quantum tunneling (**Zener effect**) has a **negative temperature coefficient**; above $\\approx 6\\text{ V}$, carrier impact ionization (**Avalanche effect**) has a **positive temperature coefficient**. Right around $5.6\\text{ V}$, both mechanisms balance to nearly zero temperature drift! Therefore, **Choice B** is correct. Choice A fails because it flips both signs—thermal lattice vibrations scatter carriers in avalanche (needing HIGHER voltage), whereas rising $T$ narrows the bandgap in Zener tunneling (needing LOWER voltage). Choice C fails because $-2\\text{ mV}/^\\circ\\text{C}$ is the **forward-biased** silicon diode tempco, not avalanche reverse breakdown. Choice D fails because junction temperature directly alters both tunneling barrier height and impact-ionization mean free path.",
      "calculatorTip": "Anchor: **Zener ($<5\\text{ V}$)** = negative tempco; **Avalanche ($>6\\text{ V}$)** = positive tempco; **$5.6\\text{ V}$** = near-zero drift.",
      "trap": "Remember: commercial '12 V Zener diodes' actually rely on **avalanche** breakdown and drift slightly upward as they warm up!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-05",
      "number": 5,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "BJT vs. MOSFET Naming Inversion",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "In transistor circuit design, which operating regions must a **BJT** and an **enhancement MOSFET** use respectively to function as a **linear small-signal amplifier** (not a closed switch)?",
      "choices": [
        "BJT in the active region; MOSFET in the saturation (pinch-off) region",
        "BJT in the saturation region; MOSFET in the triode (ohmic) region",
        "BJT in the active region; MOSFET in the triode (ohmic) region",
        "BJT in the saturation region; MOSFET in the cutoff region"
      ],
      "answerIndex": 0,
      "solution": "Watch the famous naming flip: a **BJT** amplifies linearly in its **active** region (BE forward, CB reverse) and acts as a closed switch in **saturation**. A **MOSFET** amplifies linearly in its **saturation (pinch-off)** region ($V_{DS} \\ge V_{GS} - V_{\\text{th}}$) and acts as a closed switch in its **triode (ohmic)** region! Therefore, **Choice A** is correct. Choice B fails because those are the exact **closed ON-switch** regions for both devices, where output voltage is clamped low. Choice C fails because in the triode (ohmic) region, a MOSFET behaves like a voltage-controlled resistor/switch rather than a constant-current amplifier. Choice D fails because BJT saturation is a closed switch and MOSFET cutoff is an open OFF switch ($I_D = 0$).",
      "calculatorTip": "Table to lock in: **Amplifier** = BJT Active / MOSFET Saturation; **Closed Switch** = BJT Saturation / MOSFET Triode.",
      "trap": "Never assume the word 'saturation' means the same thing for BJTs and MOSFETs—their meanings are inverted!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-06",
      "number": 6,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "BJT Topology Selection",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "A high-output-impedance piezo microphone must drive a low-impedance $600\\,\\Omega$ audio line without loading down the microphone or inverting signal phase. Which single-stage BJT amplifier configuration is specifically suited for this buffer role?",
      "choices": [
        "Common-Emitter, giving high voltage gain, medium input impedance, and $180^\\circ$ phase inversion",
        "Common-Base, giving very low input impedance, high output impedance, and $0^\\circ$ phase shift",
        "Common-Collector (Emitter Follower), giving high $Z_{\\text{in}}$, low $Z_{\\text{out}}$, and $0^\\circ$ phase",
        "Common-Emitter with unbypassed emitter resistor, giving $180^\\circ$ phase shift and maximum output impedance"
      ],
      "answerIndex": 2,
      "solution": "The **Common-Collector (Emitter Follower)** takes output from the emitter: it provides **high input impedance** (preventing sensor loading), **low output impedance** (driving $600\\,\\Omega$ cleanly), unity voltage gain ($A_v \\approx 1$), high current gain, and **$0^\\circ$ phase shift**. Therefore, **Choice C** is correct. Choice A fails because CE inverts signal phase by $180^\\circ$ and has much higher output impedance ($\\approx R_C$) than an emitter follower. Choice B fails because CB has the **lowest** input impedance of all three topologies—the exact opposite of what a high-impedance sensor needs! Choice D fails because unbypassed CE still inverts phase by $180^\\circ$ and retains a high output impedance set by $R_C$.",
      "calculatorTip": "BJT trio: **CE** = main voltage amp ($180^\\circ$); **CC** = impedance buffer (high $Z_{\\text{in}}$, low $Z_{\\text{out}}$, $0^\\circ$); **CB** = RF wideband (low $Z_{\\text{in}}$, $0^\\circ$).",
      "trap": "Whenever an exam asks for an impedance-matching **buffer**, the answer is **Common-Collector (Emitter Follower)** (or MOSFET Source Follower / Op-Amp Voltage Follower)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-07",
      "number": 7,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Op-Amp Virtual Short Limit",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "An op-amp Schmitt trigger wires its output back to the **non-inverting (`+`) input** via a resistor divider. Why does applying the ideal **virtual short rule ($v_+ = v_-$)** yield a completely wrong answer for this circuit?",
      "choices": [
        "The virtual short rule applies exclusively to inverting amplifiers and never to non-inverting op-amp circuits",
        "Positive feedback saturates the output at $\\pm V_{\\text{sat}}$; virtual short needs negative feedback",
        "Connecting a resistor to the `+` input forces infinite input bias current into the non-inverting terminal",
        "Schmitt triggers operate only above the op-amp's unity-gain bandwidth where open-loop gain drops to zero"
      ],
      "answerIndex": 1,
      "solution": "The **virtual short ($v_+ = v_-$)** exists ONLY when **negative feedback** (output wired to the `−` terminal) stabilizes the op-amp in its linear region. Wiring feedback to the **`+` terminal (positive feedback)** creates regenerative hysteresis that slams the output hard against $+V_{\\text{sat}}$ or $-V_{\\text{sat}}$, making $v_+ \\neq v_-$! Therefore, **Choice B** is correct. Choice A fails because virtual short ($v_+ = v_-$) holds cleanly for BOTH inverting and non-inverting linear amplifiers because both use negative feedback. Choice C fails because ideal op-amp input terminals still draw virtually zero input current ($I_+ \\approx 0$) even in positive feedback. Choice D fails because a Schmitt trigger saturates at DC and low frequencies due to regenerative positive feedback, not bandwidth roll-off.",
      "calculatorTip": "Check feedback polarity BEFORE writing $v_+ = v_-$: feedback to `−` = linear amp; feedback to `+` = comparator/Schmitt trigger!",
      "trap": "Even under negative feedback, virtual short breaks down if the computed output exceeds the power supply rails (saturation).",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-08",
      "number": 8,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Amplifier Class Tiebreaker",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "Why do high-fidelity audio output stages use **Class AB** push-pull biasing instead of pure **Class B** or pure **Class A**?",
      "choices": [
        "Class AB conducts for less than $90^\\circ$ per cycle, reaching over $90\\%$ efficiency with an LC tuned tank",
        "Class AB eliminates all standby power dissipation so idle current is strictly zero like Class B",
        "Class AB increases maximum theoretical efficiency above $78.5\\%$ while matching Class A linearity",
        "Slight idle bias removes Class B crossover distortion while beating Class A efficiency"
      ],
      "answerIndex": 3,
      "solution": "Pure **Class B** ($180^\\circ$ conduction, max $\\eta = 78.5\\%$) turns both transistors OFF inside the $\\pm 0.7\\text{ V}$ base-emitter deadband, causing harsh **crossover distortion**. **Class AB** adds a tiny diode/resistor bias (slightly $>180^\\circ$ conduction) to erase crossover distortion while keeping much higher efficiency than Class A. Therefore, **Choice D** is correct. Choice A fails because conducting for $<180^\\circ$ with a tuned LC tank describes a **Class C** RF transmitter amplifier, useless for wideband audio. Choice B fails because Class AB intentionally draws a small trickle quiescent current to keep both transistors slightly ON past the $\\pm 0.7\\text{ V}$ deadband. Choice C fails because adding trickle bias lowers Class AB efficiency slightly below Class B's $78.5\\%$ ceiling (though still vastly above Class A's $25\\text{–}50\\%$).",
      "calculatorTip": "Audio class summary: **A** ($360^\\circ$, hot/clean) $\\to$ **B** ($180^\\circ$, crossover glitch) $\\to$ **AB** ($>180^\\circ$, best audio fix) $\\to$ **C** ($<180^\\circ$, RF only).",
      "trap": "Remember the exact cause of Class B crossover distortion: the $\\pm 0.7\\text{ V}$ silicon $V_{BE}$ turn-on deadzone near zero crossing!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-09",
      "number": 9,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "Center-Tapped Rectifier PIV",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "A $60\\text{ Hz}$ center-tapped transformer delivers $15\\text{ V}_{\\text{rms}}$ across **each half** of its secondary winding to an ideal two-diode **full-wave center-tapped rectifier** feeding a resistive load. Find the average DC output voltage $V_{\\text{dc}}$ and minimum required diode **PIV**.",
      "choices": [
        "$V_{\\text{dc}} = 13.50\\text{ V}$ and $\\text{PIV} = 21.21\\text{ V}$",
        "$V_{\\text{dc}} = 6.75\\text{ V}$ and $\\text{PIV} = 21.21\\text{ V}$",
        "$V_{\\text{dc}} = 9.55\\text{ V}$ and $\\text{PIV} = 30.00\\text{ V}$",
        "$V_{\\text{dc}} = 13.50\\text{ V}$ and $\\text{PIV} = 42.43\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Convert half-secondary RMS to peak voltage: $V_m = 15\\sqrt{2} \\approx 21.21\\text{ V}$. For an ideal center-tapped full-wave rectifier: $$V_{\\text{dc}} = \\frac{2V_m}{\\pi} = \\frac{2(21.213)}{\\pi} \\approx 13.50\\text{ V}, \\quad \\text{PIV} = 2V_m = 2(21.213) \\approx 42.43\\text{ V}$$ Therefore, **Choice D** is correct. Choice A fails because it uses the bridge-rectifier rule $\\text{PIV} = V_m$; a **center-tapped** diode must block **$2V_m$**! Choice B fails because it applies half-wave formulas ($V_m/\\pi$ and $\\text{PIV} = V_m$) instead of center-tapped full-wave formulas. Choice C fails because it plugs $V_{\\text{rms}} = 15\\text{ V}$ directly into $2V/\\pi$ and $2V$, forgetting to convert RMS to peak ($\\times\\sqrt{2}$).",
      "calculatorTip": "Press `15 × √2 = 21.213`, then `2 × Ans ÷ π = 13.50 V`, and `2 × 21.213 = 42.43 V`.",
      "trap": "Two traps in one: multiply RMS by $\\sqrt{2}$ first, AND remember center-tapped diodes face **$\\text{PIV} = 2V_m$** (twice bridge PIV)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-10",
      "number": 10,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "Zener Minimum Load Resistance",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "A Zener shunt regulator has $V_{\\text{in}} = 27\\text{ V}$, series resistor $R_S = 300\\,\\Omega$, and a $15\\text{ V}$ Zener diode requiring a minimum knee current of $I_{Z,\\min} = 10\\text{ mA}$ to maintain regulation. What is the **minimum allowable load resistance $R_{L,\\min}$** before the Zener drops out of regulation?",
      "choices": [
        "$375\\,\\Omega$",
        "$500\\,\\Omega$",
        "$300\\,\\Omega$",
        "$1{,}500\\,\\Omega$"
      ],
      "answerIndex": 1,
      "solution": "When regulating at $V_Z = 15\\text{ V}$, total series current is fixed at: $$I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = \\frac{27 - 15}{300} = 40\\text{ mA}$$ To keep $I_Z \\ge 10\\text{ mA}$, maximum load current is $I_{L,\\max} = 40 - 10 = 30\\text{ mA}$, so minimum load resistance is: $$R_{L,\\min} = \\frac{V_Z}{I_{L,\\max}} = \\frac{15\\text{ V}}{0.030\\text{ A}} = 500\\,\\Omega$$ Therefore, **Choice B** is correct. Choice A fails because it sets $I_{Z,\\min} = 0\\text{ mA}$ ($I_{L,\\max} = 40\\text{ mA}$), ignoring the mandatory $10\\text{ mA}$ knee current. Choice C fails because it adds $I_{Z,\\min}$ to $I_S$ ($50\\text{ mA}$) instead of subtracting $I_{Z,\\min}$ from $I_S$. Choice D fails because it divides $15\\text{ V}$ by $I_{Z,\\min} = 10\\text{ mA}$ instead of by $I_{L,\\max} = I_S - I_{Z,\\min} = 30\\text{ mA}$.",
      "calculatorTip": "Press `(27 - 15) ÷ 300 = 0.040 A`, subtract `0.010` $\\to$ `0.030 A`, then `15 ÷ 0.030 = 500 ohm`.",
      "trap": "Remember: **minimum $R_L$** means **maximum load current $I_{L,\\max} = I_S - I_{Z,\\min}$**!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-11",
      "number": 11,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "BJT Saturation Trap",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "An NPN silicon BJT switch ($\\beta = 100$, $V_{CE,\\text{sat}} = 0.2\\text{ V}$) is connected with $V_{CC} = 12\\text{ V}$ and collector resistor $R_C = 2.0\\text{ k}\\Omega$ (emitter grounded). If the base drive supplies $I_B = 120\\,\\mu\\text{A}$, what are the actual collector current $I_C$ and operating region?",
      "choices": [
        "$I_C = 5.90\\text{ mA}$ (saturated)",
        "$I_C = 12.00\\text{ mA}$ (active)",
        "$I_C = 6.00\\text{ mA}$ (active)",
        "$I_C = 0.00\\text{ mA}$ (cutoff)"
      ],
      "answerIndex": 0,
      "solution": "First check the maximum current the $12\\text{ V}$ supply and $2.0\\text{ k}\\Omega$ resistor can push at saturation ($V_{CE,\\text{sat}} = 0.2\\text{ V}$): $$I_{C,\\text{sat}} = \\frac{V_{CC} - V_{CE,\\text{sat}}}{R_C} = \\frac{12.0 - 0.2}{2{,}000} = 5.90\\text{ mA}$$ Since $\\beta I_B = 100(0.12\\text{ mA}) = 12.0\\text{ mA} > I_{C,\\text{sat}}$, the transistor is **deeply saturated** and $I_C$ clamps at **$5.90\\text{ mA}$**! Therefore, **Choice A** is correct. Choice B fails because it blindly multiplies $\\beta I_B = 100(120\\,\\mu\\text{A}) = 12\\text{ mA}$, which would require a $24\\text{ V}$ drop across $R_C$ from a $12\\text{ V}$ supply! Choice C fails because it ignores $V_{CE,\\text{sat}} = 0.2\\text{ V}$ and wrongly calls a collector-clamped switch 'active'. Choice D fails because a positive $120\\,\\mu\\text{A}$ base current drives the BJT deep ON, never into cutoff.",
      "calculatorTip": "Always check `I_C,sat = (Vcc - 0.2) ÷ Rc = 5.90 mA` BEFORE trusting `β × Ib = 12 mA`!",
      "trap": "Never accept $I_C = \\beta I_B$ when $I_C R_C > V_{CC}$—that negative $V_{CE}$ is your instant red flag for **saturation**!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-12",
      "number": 12,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "JFET Shockley Equation",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "An N-channel JFET has datasheet ratings $I_{DSS} = 16\\text{ mA}$ and pinch-off voltage $V_P = -6.0\\text{ V}$. Find its drain current $I_D$ when biased in the pinch-off region at $V_{GS} = -1.5\\text{ V}$.",
      "choices": [
        "$12.0\\text{ mA}$",
        "$4.0\\text{ mA}$",
        "$9.0\\text{ mA}$",
        "$25.0\\text{ mA}$"
      ],
      "answerIndex": 2,
      "solution": "Apply Shockley's quadratic transfer equation $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2$: $$I_D = 16\\text{ mA}\\left(1 - \\frac{-1.5}{-6.0}\\right)^2 = 16(1 - 0.25)^2 = 16(0.75)^2 = 16(0.5625) = 9.0\\text{ mA}$$ Therefore, **Choice C** is correct. Choice A fails because it forgets to square $(1 - V_{GS}/V_P)$, computing $16 \\times 0.75$ linearly. Choice B fails because it computes $I_{DSS}(V_{GS}/V_P) = 16(0.25) = 4.0\\text{ mA}$ (or uses $(1 - 0.5)^2$) instead of $(1 - 0.25)^2 = 0.5625$. Choice D fails because it uses a plus sign inside $(1 + 0.25)^2$, exceeding $I_{DSS} = 16\\text{ mA}$ (impossible for a JFET!).",
      "calculatorTip": "Press `16 × (1 - 1.5 ÷ 6)² = 9.0 mA`. Notice $I_D$ must ALWAYS sit between $0$ and $I_{DSS}$!",
      "trap": "Watch the double minus sign: $(-1.5)/(-6.0) = +0.25$, so $(1 - 0.25) = 0.75$ (never $1.25$)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-13",
      "number": 13,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "Op-Amp Inverting & Slew Rate",
      "sourceTag": "PRC 2024-40 Topics D & E — Electronics",
      "prompt": "An ideal inverting op-amp uses $R_{\\text{in}} = 5\\text{ k}\\Omega$ and $R_f = 20\\text{ k}\\Omega$ to amplify a sinusoidal input of $1.0\\text{ V}$ peak. If the op-amp has a **Slew Rate** of $\\text{SR} = 5.0\\text{ V}/\\mu\\text{s}$, what is the maximum undistorted output frequency $f_{\\max}$ (full-power bandwidth)?",
      "choices": [
        "$795.8\\text{ kHz}$",
        "$198.9\\text{ kHz}$",
        "$159.2\\text{ kHz}$",
        "$1{,}250\\text{ kHz}$"
      ],
      "answerIndex": 1,
      "solution": "First find the inverting closed-loop gain magnitude $|A_v| = R_f / R_{\\text{in}} = 20/5 = 4$, giving output peak voltage $V_p = 4(1.0\\text{ V}) = 4.0\\text{ V}$. Apply the slew-rate limit $\\text{SR} = 2\\pi f_{\\max} V_p$: $$f_{\\max} = \\frac{\\text{SR}}{2\\pi V_p} = \\frac{5.0 \\times 10^6\\text{ V/s}}{2\\pi(4.0\\text{ V})} \\approx 198.9\\text{ kHz}$$ Therefore, **Choice B** is correct. Choice A fails because it plugs input peak $1.0\\text{ V}$ instead of amplified **output** peak $V_p = |A_v| v_{\\text{in}} = 4.0\\text{ V}$ into $f_{\\max} = \\text{SR}/(2\\pi V_p)$. Choice C fails because it uses the non-inverting gain $1 + 20/5 = 5$ ($V_p = 5.0\\text{ V}$) instead of inverting gain $|A_v| = 20/5 = 4$. Choice D fails because it omits the $2\\pi$ radian-to-hertz conversion factor, computing $\\text{SR} / V_p$ directly.",
      "calculatorTip": "Press `5E6 ÷ (2 × π × 4) = 198,944 Hz` ($198.9\\text{ kHz}$).",
      "trap": "Always plug the **OUTPUT** peak amplitude $V_p = |A_v| V_{\\text{in,p}}$ into $f_{\\max} = \\text{SR}/(2\\pi V_p)$—and check inverting ($R_f/R_{\\text{in}}$) vs. non-inverting ($1 + R_f/R_1$)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ]
    },
    {
      "id": "oeeec-14",
      "number": 14,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "SCR Latching & Turn-Off",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "A DC-fed **SCR** has latching current $I_L = 40\\text{ mA}$ and holding current $I_H = 15\\text{ mA}$. Once a brief gate trigger raises anode current to $1.5\\text{ A}$, what happens when the gate pulse is removed (set to $0\\text{ V}$)?",
      "choices": [
        "The SCR turns OFF immediately because gate drive is required to sustain forward conduction",
        "The SCR turns OFF as soon as anode current falls below the $40\\text{ mA}$ latching current ($I_L$)",
        "Removing the gate signal forces the SCR into reverse breakdown unless a DIAC is wired in series",
        "The SCR stays latched ON until external commutation reduces anode current below $15\\text{ mA}$ ($I_H$)"
      ],
      "answerIndex": 3,
      "solution": "Once an SCR's anode current exceeds **latching current ($I_L = 40\\text{ mA}$)**, internal PNPN regeneration locks it ON and the gate loses control. Turning off a standard SCR requires reducing anode current below **holding current ($I_H = 15\\text{ mA}$)** via AC natural commutation or DC forced commutation. Therefore, **Choice D** is correct. Choice A fails because unlike a BJT or MOSFET, an SCR has internal PNPN regenerative latching and ignores the gate once ON. Choice B fails because $I_L$ governs turn-ON latching only; once conducting, the SCR stays ON all the way down to the lower **holding current $I_H = 15\\text{ mA}$**. Choice C fails because removing gate current leaves the SCR safely forward-conducting and does not trigger reverse breakdown.",
      "calculatorTip": "Remember: **$I_L > I_H$** always—$I_L$ to **L**atch ON, $I_H$ to **H**old ON (drop below $I_H$ to turn OFF).",
      "trap": "Only a **GTO** (Gate Turn-Off thyristor), **IGBT**, or **MOSFET** can be turned OFF directly from the gate!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-15",
      "number": 15,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "Power Switch Selection",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "Which power semiconductor switch is the modern industry standard for a $480\\text{ V}$, $50\\text{ kW}$ **Variable-Frequency Drive (VFD)** PWM inverter operating at $8\\text{ kHz}$, and why?",
      "choices": [
        "Standard SCR, because its gate terminal provides instant PWM turn-off at $8\\text{ kHz}$ with zero snubbers",
        "TRIAC, because its bidirectional structure switches three-phase DC-bus PWM voltages up to $1{,}200\\text{ V}$",
        "IGBT, combining an easy voltage-driven MOS gate with low BJT-like saturation loss at high voltage and current",
        "Silicon power MOSFET, because MOSFETs always have lower conduction loss than IGBTs at $480\\text{ V}$, $100\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "The **IGBT (Insulated-Gate Bipolar Transistor)** marries a MOSFET's high-impedance voltage-controlled gate (simple low-power gate drive + full turn-off control) with a BJT's low on-state collector-emitter saturation drop at high voltage ($600\\text{–}1{,}700\\text{ V}$) and high current—ideal for $1\\text{–}50\\text{ kHz}$ PWM VFDs. Therefore, **Choice C** is correct. Choice A fails because standard SCRs cannot turn off via the gate and are far too slow for $8\\text{ kHz}$ PWM inverters. Choice B fails because TRIACs are slow, low-to-medium-power AC phase switches with poor $dv/dt$ ratings, unsuitable for high-power VFDs. Choice D fails because high-voltage silicon MOSFET $R_{DS(\\text{on})}$ rises steeply with voltage rating, giving much higher conduction loss than an IGBT here.",
      "calculatorTip": "Power switch map: **MOSFET** = fast low/med-V SMPS; **IGBT** = VFDs/EVs/solar inverters; **SCR** = multi-MW line-commutated rectifiers.",
      "trap": "IGBT = **MOSFET input** (voltage controlled) + **BJT output** (low drop at high power).",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-16",
      "number": 16,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "TRIAC & DIAC Pairing",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "In a single-phase AC incandescent light dimmer or universal-motor speed controller, why is a **DIAC** commonly placed in series with the gate of a **TRIAC**?",
      "choices": [
        "It is a gateless bidirectional breakover diode giving symmetric pulses on both AC halves",
        "A DIAC rectifies AC into smooth DC so the TRIAC only conducts during the positive half-cycle",
        "A DIAC provides optical isolation between the $230\\text{ V}$ AC line and a low-voltage PLC output",
        "A DIAC turns the TRIAC off mid-cycle by injecting a negative gate commutation current"
      ],
      "answerIndex": 0,
      "solution": "A **TRIAC** acts like two anti-parallel SCRs sharing one gate, controlling both halves of an AC sine wave. Because a TRIAC's own gate sensitivity differs slightly between polarities, pairing it with a gateless symmetric **DIAC** (breakover $\\approx 30\\text{ V}$) delivers crisp, equal trigger pulses on both AC half-cycles. Therefore, **Choice A** is correct. Choice B fails because both the DIAC and TRIAC are bidirectional AC devices designed to conduct on **both** positive and negative half-cycles. Choice C fails because optical isolation is provided by an **opto-triac / optocoupler**, not a two-terminal DIAC. Choice D fails because neither a DIAC nor a TRIAC gate can force turn-off mid-cycle; the TRIAC turns off naturally at AC zero crossing.",
      "calculatorTip": "Pair to memorize: **TRIAC** (bidirectional AC switch) + **DIAC** (gateless bidirectional trigger diode).",
      "trap": "Never say a DIAC has a gate terminal—**DI**AC = 2-terminal **Di**ode AC switch; **TRI**AC = 3-terminal **Tri**ode AC switch!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-17",
      "number": 17,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "Freewheeling Diode vs. Snubber",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "In an industrial SCR motor drive, what distinct protection roles do a **freewheeling diode** (across the inductive load) and an **RC snubber** (across the SCR anode-cathode) perform?",
      "choices": [
        "Freewheeling diode limits anode $dv/dt$ to prevent false turn-on; RC snubber circulates inductive motor current",
        "Freewheeling diode carries inductive current ($L\\,di/dt$); RC snubber limits SCR $dv/dt$",
        "Both components exist solely to improve input displacement power factor to unity at all firing angles",
        "Freewheeling diode turns off the SCR during DC faults; RC snubber regulates output DC voltage linearly"
      ],
      "answerIndex": 1,
      "solution": "When a switch opens in series with an inductive load, stored magnetic energy ($\\frac{1}{2}LI^2$) generates destructive $L\\,di/dt$ voltage spikes unless a **freewheeling (flyback) diode** gives the current a circulating path. Meanwhile, an **RC snubber** wired directly across an SCR limits rapid voltage rise (**$dv/dt$**) that could falsely trigger the SCR without a gate pulse. Therefore, **Choice B** is correct. Choice A fails because it swaps the two devices' exact electrical roles. Choice C fails because neither corrects AC supply power factor to unity; they protect semiconductors from inductive spikes and $dv/dt$ transients. Choice D fails because a freewheeling diode protects the load/switch rather than forcing DC commutation, and an RC snubber is a transient damper, not a linear regulator.",
      "calculatorTip": "Protection duo: **Freewheeling diode** = inductive current path across **load**; **RC snubber** = **$dv/dt$** protection across **SCR**.",
      "trap": "Remember the third protection item too: a small series **inductor** limits turn-on **$di/dt$** hot-spot stress in an SCR!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-18",
      "number": 18,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "VFD Constant V/f Principle",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "When a **Variable-Frequency Drive (VFD)** lowers supply frequency to slow a $60\\text{ Hz}$ three-phase induction motor down to $30\\text{ Hz}$, why must it also reduce stator voltage proportionally to keep the **$V/f$ ratio constant**?",
      "choices": [
        "To keep air-gap magnetic flux constant so the stator core does not magnetically saturate and overheat",
        "To keep motor slip speed strictly equal to zero at all mechanical shaft loads",
        "To maintain constant synchronous speed while halving the motor's rated shaft torque",
        "To convert the PWM inverter output from alternating current into pure DC braking current"
      ],
      "answerIndex": 0,
      "solution": "Since induced stator EMF obeys $E \\approx 4.44 f N \\Phi_{\\max}$, air-gap magnetic flux is proportional to **$V/f$**. If frequency drops from $60\\text{ Hz}$ to $30\\text{ Hz}$ at full $460\\text{ V}$, flux doubles—driving the iron core into severe magnetic saturation, huge magnetizing current, and winding burnout. Keeping **$V/f$ constant** holds flux and rated torque steady! Therefore, **Choice A** is correct. Choice B fails because an induction motor always needs nonzero slip to develop torque; constant $V/f$ regulates flux, not zero slip. Choice C fails because lowering frequency directly halves synchronous speed ($N_s = 120f/P$) while constant $V/f$ preserves **constant rated torque**. Choice D fails because the VFD continues feeding variable-frequency three-phase AC to spin the motor smoothly at $30\\text{ Hz}$.",
      "calculatorTip": "VFD rule below base speed: **Constant $V/f$ $\\implies$ Constant Flux $\\implies$ Constant Rated Torque**!",
      "trap": "Above base frequency ($>60\\text{ Hz}$), voltage hits the line ceiling and stays fixed while $f$ rises—that is the **field-weakening (constant-power)** region!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-19",
      "number": 19,
      "subtopic": "Industrial & Power Electronics",
      "category": "Computation",
      "twistType": "SCR Resistive vs. Inductive Trap",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "A single-phase full-wave SCR bridge feeds a **purely resistive** heating element from a $120\\text{ V}_{\\text{rms}}$, $60\\text{ Hz}$ supply. If the SCRs are fired at delay angle $\\alpha = 90^\\circ$, what is the average DC output voltage $V_{\\text{dc}}$?",
      "choices": [
        "$0.00\\text{ V}$",
        "$108.04\\text{ V}$",
        "$38.20\\text{ V}$",
        "$54.02\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Peak AC supply voltage is $V_m = 120\\sqrt{2} \\approx 169.71\\text{ V}$. Because the load is **purely resistive**, current drops to zero at each $180^\\circ$ zero crossing, so: $$V_{\\text{dc}} = \\frac{V_m}{\\pi}(1 + \\cos\\alpha) = \\frac{169.706}{\\pi}(1 + \\cos 90^\\circ) = \\frac{169.706}{\\pi}(1) \\approx 54.02\\text{ V}$$ Therefore, **Choice D** is correct. Choice A fails because that comes from the continuous inductive-load formula $\\frac{2V_m}{\\pi}\\cos 90^\\circ = 0$; a **resistive** load turns off at $180^\\circ$ and never goes negative! Choice B fails because that is the uncontrolled full-wave voltage at $\\alpha = 0^\\circ$ ($2V_m/\\pi$), ignoring the $90^\\circ$ firing delay. Choice C fails because it plugs $V_{\\text{rms}} = 120\\text{ V}$ directly into $V/\\pi$ without multiplying by $\\sqrt{2}$ to get peak $V_m$.",
      "calculatorTip": "Press `120 × √2 ÷ π × (1 + cos 90°) = 54.02 V`. At $\\alpha = 90^\\circ$, a resistive bridge delivers exactly HALF of full voltage!",
      "trap": "Classic exam trap: at $\\alpha = 90^\\circ$, **$V_{\\text{dc}} = 0\\text{ V}$** ONLY for continuous inductive load (no freewheeling diode)—for a resistive load it is **$V_m / \\pi$**!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-20",
      "number": 20,
      "subtopic": "Industrial & Power Electronics",
      "category": "Computation",
      "twistType": "SCR Regenerative Inverter Mode",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "A single-phase fully controlled SCR bridge feeds a **highly inductive** DC motor armature (continuous load current, **no** freewheeling diode) from an AC source of peak voltage $V_m = 200\\text{ V}$. What is the average DC output voltage at firing angle $\\alpha = 120^\\circ$?",
      "choices": [
        "$+31.83\\text{ V}$ (rectifier mode)",
        "$+63.66\\text{ V}$ (rectifier mode)",
        "$-63.66\\text{ V}$ (regenerative inverter mode)",
        "$-110.27\\text{ V}$ (regenerative inverter mode)"
      ],
      "answerIndex": 2,
      "solution": "With continuous current and no freewheeling diode, each SCR pair conducts for a full $180^\\circ$ from $\\alpha$ to $\\pi + \\alpha$, giving: $$V_{\\text{dc}} = \\frac{2V_m}{\\pi}\\cos\\alpha = \\frac{2(200)}{\\pi}\\cos 120^\\circ = \\frac{400}{\\pi}(-0.5) \\approx -63.66\\text{ V}$$ Because $V_{\\text{dc}} < 0$ while $I_{\\text{dc}} > 0$, power reverses back into the AC line (**line-commutated inverter mode**)! Therefore, **Choice C** is correct. Choice A fails because it uses the resistive-load formula $\\frac{V_m}{\\pi}(1 + \\cos 120^\\circ)$ instead of the continuous inductive formula $\\frac{2V_m}{\\pi}\\cos\\alpha$. Choice B fails because it drops the negative sign of $\\cos 120^\\circ = -0.5$. Choice D fails because it uses $\\sin 120^\\circ = 0.866$ instead of $\\cos 120^\\circ = -0.5$.",
      "calculatorTip": "Press `2 × 200 ÷ π × cos(120°) = -63.66 V`.",
      "trap": "For a fully controlled bridge with continuous current: $0^\\circ \\le \\alpha < 90^\\circ$ = **Rectifier** ($V_{\\text{dc}} > 0$); $90^\\circ < \\alpha \\le 180^\\circ$ = **Inverter** ($V_{\\text{dc}} < 0$)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-21",
      "number": 21,
      "subtopic": "Industrial & Power Electronics",
      "category": "Computation",
      "twistType": "Buck-Boost Polarity & Gain",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "An ideal continuous-conduction **Buck-Boost** DC-DC converter operates from a $+24\\text{ V}$ battery bus at a PWM duty cycle of $D = 0.60$. What is its regulated output voltage $V_o$ relative to common ground?",
      "choices": [
        "$-36.0\\text{ V}$",
        "$+14.4\\text{ V}$",
        "$+60.0\\text{ V}$",
        "$+36.0\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "An ideal Buck-Boost converter satisfies: $$V_o = -V_{\\text{in}}\\frac{D}{1 - D} = -24\\left(\\frac{0.60}{1 - 0.60}\\right) = -24(1.5) = -36.0\\text{ V}$$ For $D > 0.5$, it steps voltage **up** in magnitude with **inverted (negative)** polarity. Therefore, **Choice A** is correct. Choice B fails because that is a **Buck** converter output ($D V_{\\text{in}} = 0.60 \\times 24$), ignoring the Buck-Boost gain and inversion. Choice C fails because that is a **Boost** converter output ($V_{\\text{in}}/(1 - D) = 24 / 0.40$). Choice D fails because it computes the right magnitude $24(0.6/0.4) = 36\\text{ V}$ but forgets that a standard Buck-Boost **inverts output polarity**!",
      "calculatorTip": "Press `-24 × 0.60 ÷ (1 - 0.60) = -36.0 V`.",
      "trap": "Always watch the **minus sign** on a standard Buck-Boost converter: $D < 0.5$ steps down, $D > 0.5$ steps up, BOTH inverted!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-22",
      "number": 22,
      "subtopic": "Industrial & Power Electronics",
      "category": "Computation",
      "twistType": "Lossless Boost Duty & Current",
      "sourceTag": "PRC 2024-40 Topics D & E — Industrial Electronics",
      "prompt": "An ideal lossless **Boost** DC-DC converter steps a $20\\text{ V}$ solar battery bank up to $80\\text{ V}$ while delivering $2.0\\text{ A}$ to a DC load. Calculate the required PWM duty cycle $D$ and the average battery input current $I_{\\text{in}}$.",
      "choices": [
        "$D = 0.25$ and $I_{\\text{in}} = 8.0\\text{ A}$",
        "$D = 0.75$ and $I_{\\text{in}} = 0.5\\text{ A}$",
        "$D = 0.75$ and $I_{\\text{in}} = 2.0\\text{ A}$",
        "$D = 0.75$ and $I_{\\text{in}} = 8.0\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "From the ideal Boost relation $V_o = \\frac{V_{\\text{in}}}{1 - D}$: $$1 - D = \\frac{20}{80} = 0.25 \\implies D = 0.75$$ By conservation of power ($P_{\\text{in}} = P_o = 80\\text{ V} \\times 2.0\\text{ A} = 160\\text{ W}$): $$I_{\\text{in}} = \\frac{160\\text{ W}}{20\\text{ V}} = 8.0\\text{ A}$$ Therefore, **Choice D** is correct. Choice A fails because it computes $V_{\\text{in}}/V_o = 0.25$ instead of $D = 1 - V_{\\text{in}}/V_o = 0.75$. Choice B fails because it divides load current by $4$ instead of multiplying by $4$—power conservation forces higher current on the lower-voltage side! Choice C fails because it assumes input and output currents are equal, violating conservation of energy ($P_{\\text{in}} = P_o = 160\\text{ W}$).",
      "calculatorTip": "Press `1 - 20 ÷ 80 = 0.75` and `80 × 2 ÷ 20 = 8.0 A`.",
      "trap": "Remember the DC transformer check: stepping voltage **UP** $4\\times$ ALWAYS steps average input current **UP** $4\\times$ (from $2\\text{ A}$ load to $8\\text{ A}$ source)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Industrial & Power Electronics"
      ]
    },
    {
      "id": "oeeec-23",
      "number": 23,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "AM vs. FM Bandwidth Sensitivity",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A single sinusoidal audio test tone modulates both an **AM** transmitter (staying below $100\\%$ modulation) and an **FM** transmitter. If you **double the audio tone's amplitude** while holding its frequency $f_m$ fixed, how do the **AM bandwidth** and **FM Carson bandwidth** respond?",
      "choices": [
        "Both AM bandwidth and FM bandwidth double proportionally with modulating amplitude",
        "AM bandwidth stays unchanged ($2f_m$), while FM peak deviation doubles and FM bandwidth widens",
        "AM bandwidth doubles while FM bandwidth stays strictly constant regardless of deviation",
        "Both AM bandwidth and FM bandwidth remain unchanged because $f_m$ did not change"
      ],
      "answerIndex": 1,
      "solution": "In **AM**, bandwidth equals $2 f_m$—raising modulating amplitude increases modulation index $m$ and sideband power, leaving bandwidth **unchanged** (for $m \\le 1$). In **FM**, peak deviation $\\Delta f$ is directly proportional to modulating **amplitude**, so doubling amplitude doubles $\\Delta f$ and widens Carson's bandwidth $2(\\Delta f + f_m)$! Therefore, **Choice B** is correct. Choice A fails because standard AM bandwidth is strictly $2f_m$ (independent of modulating amplitude as long as $m \\le 1$). Choice C fails because it reverses AM and FM—AM bandwidth ignores amplitude, whereas FM Carson bandwidth $2(\\Delta f + f_m)$ widens when $\\Delta f$ doubles. Choice D fails because in FM, modulating amplitude directly controls peak frequency deviation $\\Delta f$, which expands Carson's bandwidth.",
      "calculatorTip": "Contrast rule: **Amplitude $\\uparrow$** $\\implies$ AM BW **fixed**, FM BW **wider**!",
      "trap": "Never forget that AM bandwidth depends ONLY on $f_m$, whereas FM bandwidth depends on BOTH $\\Delta f$ (amplitude) and $f_m$!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-24",
      "number": 24,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "FM vs. PM Modulation Index",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "An FM modulator and a PM (Phase Modulation) modulator are both driven by a test tone whose **frequency $f_m$ is doubled** while its **amplitude is kept constant**. What happens to the **FM modulation index ($m_f$)** versus the **PM modulation index ($m_p$)**?",
      "choices": [
        "FM modulation index $m_f$ doubles, while PM modulation index $m_p$ is cut in half",
        "Both $m_f$ and $m_p$ remain unchanged because modulating signal amplitude stayed constant",
        "FM modulation index $m_f$ is cut in half, while PM modulation index $m_p$ stays constant",
        "Both $m_f$ and $m_p$ are cut in half whenever modulating frequency $f_m$ doubles"
      ],
      "answerIndex": 2,
      "solution": "In **FM**, peak frequency deviation $\\Delta f = k_f V_m$ stays fixed when amplitude is fixed, so $m_f = \\Delta f / f_m$ is **halved** when $f_m$ doubles. In **PM**, peak phase deviation $m_p = k_p V_m$ is directly set by amplitude alone, so $m_p$ stays **constant** (while PM's equivalent frequency deviation $\\Delta f = m_p f_m$ doubles)! Therefore, **Choice C** is correct. Choice A fails because it inverts $m_f = \\Delta f / f_m$—since $\\Delta f$ depends only on amplitude in FM, doubling $f_m$ halves $m_f$. Choice B fails because in FM, $m_f = \\Delta f / f_m$ varies inversely with $f_m$, so doubling $f_m$ at fixed $\\Delta f$ cuts $m_f$ in half. Choice D fails because in PM, peak phase deviation $m_p = k_p V_m$ depends ONLY on modulating amplitude (not on $f_m$), so $m_p$ stays constant!",
      "calculatorTip": "Key comparison: **FM**: $\\Delta f$ fixed vs $f_m$, $m_f \\propto 1/f_m$. **PM**: $m_p$ fixed vs $f_m$, $\\Delta f \\propto f_m$.",
      "trap": "This FM-vs-PM $f_m$ scaling contrast is one of the highest-yield tiebreakers in Electronic Communications!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-25",
      "number": 25,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "AM vs. SSB-SC Efficiency",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "At $100\\%$ modulation ($m = 1$) in standard full-carrier **AM (DSB-FC)**, what fraction of total transmitted power actually carries message information in the sidebands, and what two gains come from switching to **SSB-SC**?",
      "choices": [
        "Exactly $2/3$ ($66.7\\%$) sits in the sidebands; SSB-SC doubles bandwidth and raises carrier efficiency",
        "Exactly $50\\%$ sits in the sidebands; SSB-SC keeps bandwidth at $2f_m$ while removing envelope distortion",
        "Only $1/6$ ($16.7\\%$) sits in both sidebands combined; SSB-SC eliminates the need for carrier recovery at the receiver",
        "Only $1/3$ ($33.3\\%$) sits in the sidebands; SSB-SC halves bandwidth to $f_m$ and saves $83.3\\%$ power at $m = 1$"
      ],
      "answerIndex": 3,
      "solution": "At $m = 1$, $P_t = P_c(1 + 1^2/2) = 1.5 P_c$: $1.0 P_c$ (**$2/3 = 66.7\\%$**) is uninformative carrier, and $0.5 P_c$ (**$1/3 = 33.3\\%$**) is split equally into two identical sidebands ($1/6 = 16.7\\%$ each). **SSB-SC** transmits just ONE sideband, cutting bandwidth from $2f_m$ to **$f_m$** and saving $5/6 =$ **$83.3\\%$** of total power at $m = 1$! Therefore, **Choice D** is correct. Choice A fails because it flips carrier ($2/3$) and sidebands ($1/3$) and reverses SSB's bandwidth reduction. Choice B fails because at $m=1$, $P_t = 1.5 P_c$, so sidebands carry $0.5/1.5 = 33.3\\%$ (not $50\\%$), and SSB halves bandwidth to $f_m$. Choice C fails because each single sideband is $1/6$ (both together are $1/3$), and suppressing the carrier makes SSB receivers **more** complex (requiring local carrier reinsertion).",
      "calculatorTip": "100% AM pie chart: **$66.7\\%$ carrier** + **$16.7\\%$ USB** + **$16.7\\%$ LSB**.",
      "trap": "Watch the wording carefully: **both** sidebands = $33.3\\%$; **one** sideband = $16.7\\%$ (hence SSB saves $100 - 16.7 = 83.3\\%$)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-26",
      "number": 26,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "FM Pre-Emphasis & De-Emphasis",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "Why do commercial FM broadcast systems insert a **pre-emphasis** network at the transmitter and a matching **de-emphasis** network at the receiver?",
      "choices": [
        "Pre-emphasis boosts treble at the transmitter; de-emphasis restores it and cuts FM noise",
        "Pre-emphasis attenuates loud bass tones at the receiver; de-emphasis boosts treble at the transmitter",
        "Pre-emphasis widens the allocated $200\\text{ kHz}$ FM channel; de-emphasis prevents adjacent-channel image interference",
        "Pre-emphasis converts narrowband AM signals into wideband FM; de-emphasis restores the suppressed carrier"
      ],
      "answerIndex": 0,
      "solution": "FM discriminator output noise rises linearly with audio frequency (triangular noise spectrum), degrading high-pitched treble audio. **Pre-emphasis** (high-pass boost at the **transmitter**) lifts treble above the noise floor, and complementary **de-emphasis** (low-pass cut at the **receiver**) restores flat audio while strongly attenuating high-frequency noise. Therefore, **Choice A** is correct. Choice B fails because it reverses both locations and filter shapes—pre-emphasis is at the **transmitter** (high-pass boost) and de-emphasis is at the **receiver** (low-pass cut). Choice C fails because neither network changes the $200\\text{ kHz}$ channel allocation or replaces RF image filtering. Choice D fails because pre/de-emphasis are simple RC audio frequency-shaping filters ($75\\,\\mu\\text{s}$), not modulation converters.",
      "calculatorTip": "Placement lock: **Pre**-emphasis = **Transmitter** (boosts highs); **De**-emphasis = **Receiver** (cuts highs + noise).",
      "trap": "Never swap transmitter and receiver placement—putting de-emphasis at the transmitter would ruin high-frequency SNR!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-27",
      "number": 27,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "FM Limiter & Capture Effect",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "Why can an **FM receiver** place an **amplitude limiter** directly ahead of the demodulator to slice off impulse static noise cleanly, whereas an **AM receiver** cannot?",
      "choices": [
        "AM signals carry constant peak amplitude, so a limiter would have zero effect on AM noise spikes",
        "FM signals operate at lower carrier frequencies where atmospheric static noise cannot penetrate",
        "FM encodes intelligence solely in frequency variations, whereas clipping an AM wave destroys its amplitude-encoded message",
        "Amplitude limiters eliminate FM bandwidth sidebands so only the bare unmodulated carrier enters the detector"
      ],
      "answerIndex": 2,
      "solution": "Because **FM** keeps carrier amplitude constant and carries audio exclusively in instantaneous frequency shifts, clipping amplitude spikes with a **limiter** wipes out additive impulse noise without harming the audio. Doing the same to **AM** would literally slice off the audio envelope itself! Therefore, **Choice C** is correct. Choice A fails because FM (not AM) has constant envelope amplitude; AM varies its envelope continuously to carry the message. Choice B fails because FM operates at much HIGHER frequencies (VHF $88\\text{–}108\\text{ MHz}$) than AM ($535\\text{–}1{,}705\\text{ kHz}$), and noise still hits FM envelopes before limiting. Choice D fails because an FM limiter strips amplitude variations while preserving the zero-crossing timing (instantaneous frequency) and sideband information.",
      "calculatorTip": "FM noise weapons: (1) **Amplitude limiter**, (2) **Pre/De-emphasis**, (3) **Capture effect** (stronger co-channel station suppresses weaker one).",
      "trap": "Remember: **Capture effect** is unique to FM—two co-channel AM stations mix into audible overlapping chatter.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-28",
      "number": 28,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Superheterodyne Image Rejection",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "In a superheterodyne radio receiver with high-side local oscillator injection ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), which receiver stage is solely responsible for rejecting the unwanted **image frequency** ($f_{\\text{img}} = f_s + 2f_{\\text{IF}}$)?",
      "choices": [
        "The narrowband IF amplifier filter located immediately AFTER the mixer",
        "The tuned RF amplifier / preselector stage located BEFORE the mixer",
        "The audio envelope detector or FM ratio discriminator after the IF stage",
        "The automatic gain control (AGC) loop controlling IF amplifier bias voltage"
      ],
      "answerIndex": 1,
      "solution": "Both the desired station ($f_s$) and its image ($f_{\\text{img}} = f_s + 2f_{\\text{IF}}$) mix with $f_{\\text{LO}}$ to produce the **exact same IF frequency**. Therefore, only the tuned **RF preselector / RF amplifier BEFORE the mixer** can reject the image frequency! Therefore, **Choice B** is correct. Choice A fails because once the image enters the mixer, $|f_{\\text{img}} - f_{\\text{LO}}| = f_{\\text{IF}}$ lands dead center inside the IF passband—the IF filter can NEVER remove it! Choice C fails because by the detector stage, the image interference has already mixed down onto the exact same IF frequency as the desired station. Choice D fails because AGC adjusts overall gain to stabilize fading signals; it cannot separate a desired signal from an image sharing the exact same IF.",
      "calculatorTip": "Superhet rule: **RF stage** (before mixer) = **Image rejection**; **IF stage** (after mixer) = **Adjacent-channel selectivity**!",
      "trap": "This is the #1 superheterodyne trap: IF filters provide sharp adjacent-channel selectivity, NEVER image rejection!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-29",
      "number": 29,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Friis Noise Figure Rule",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "In a satellite dish ground station, why is the **Low-Noise Amplifier (LNA)** mounted directly at the antenna feedhorn **ahead** of the $30\\text{ m}$ lossy coaxial cable rather than inside the building after the cable?",
      "choices": [
        "Mounting the LNA first lowers the cable's physical temperature so thermal noise $kTB$ drops to zero",
        "Placing a lossy cable first cancels the LNA's noise factor because dB losses subtract from noise figure",
        "First-stage noise dominates Friis's formula while later noise is divided by LNA gain",
        "Friis's formula shows that the final demodulator stage always dominates cascaded receiver noise figure"
      ],
      "answerIndex": 2,
      "solution": "Friis's cascaded noise formula $F_{\\text{tot}} = F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2} + \\cdots$ proves that Stage 1's noise factor $F_1$ enters directly while Stage 2's noise ($F_2 - 1$, such as coax loss) is **divided by $G_1$**. Placing a high-gain, low-noise LNA first keeps total noise figure tiny! Therefore, **Choice C** is correct. Choice A fails because mounting an LNA at the dish does not refrigerate the cable; it boosts signal power before cable attenuation occurs. Choice B fails because a passive lossy cable ahead of the receiver ADDS its entire dB loss straight onto the system noise figure! Choice D fails because Friis's formula $F_{\\text{tot}} = F_1 + \\frac{F_2 - 1}{G_1} + \\cdots$ shows the **FIRST** stage dominates, while final stages are heavily suppressed by cumulative gain.",
      "calculatorTip": "Friis insight: Put **lowest Noise Figure + high Gain** at **Stage 1 (antenna)**; NEVER put a lossy cable before the first amplifier!",
      "trap": "A $6\\text{ dB}$ lossy cable placed **before** the LNA immediately worsens system Noise Figure by a full $+6\\text{ dB}$!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-30",
      "number": 30,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Thermal vs. Shot Noise",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "How does internal **thermal (Johnson-Nyquist) noise** differ physically from **shot noise** in electronic communication receivers?",
      "choices": [
        "Shot noise exists in unbiased passive resistors at room temperature; thermal noise occurs only in forward-biased diodes",
        "Thermal noise concentrates only at low frequencies ($1/f$); shot noise increases linearly with frequency",
        "Thermal noise depends directly on DC bias current; shot noise depends only on Boltzmann's constant and temperature",
        "Thermal noise comes from heat agitation in resistors even at zero current; shot noise requires DC current crossing a junction barrier"
      ],
      "answerIndex": 3,
      "solution": "**Thermal (Johnson) noise** ($N = kTB$) results from random thermal motion of electrons in any resistive conductor—even unplugged with **zero current**. **Shot noise** ($I_n = \\sqrt{2 q I_{\\text{dc}} B}$) arises from discrete electrons randomly crossing a PN junction or potential barrier and requires **DC current flow**. Therefore, **Choice D** is correct. Choice A fails because it reverses both mechanisms—resistors have thermal noise with zero current, while shot noise vanishes when DC junction current is zero. Choice B fails because both thermal noise ($N = kTB$) and shot noise ($I_n = \\sqrt{2qI_{\\text{dc}}B}$) are **white noise** (flat power density across frequency); $1/f$ is **flicker (pink) noise**. Choice C fails because thermal noise power $N = kTB$ is independent of current, whereas shot noise depends on $I_{\\text{dc}}$ and not directly on $T$.",
      "calculatorTip": "Noise trio: **Thermal** = $kTB$ (zero current OK); **Shot** = $\\sqrt{2qI_{\\text{dc}}B}$ (needs DC current + junction); **Flicker** = $1/f$ low-frequency noise.",
      "trap": "Notice that thermal noise power $N = kTB$ depends on temperature and bandwidth—NOT on resistance value $R$ (though open-circuit noise **voltage** $\\sqrt{4kTRB}$ does)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-31",
      "number": 31,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Aliasing vs. Quantization Noise",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A digital telemetry link samples an unfiltered analog signal containing a $9\\text{ kHz}$ tone at a sampling rate of $f_s = 12\\text{ kHz}$ using an $8$-bit PCM encoder, producing severe **aliasing**. Will upgrading the ADC from $8$-bit to $16$-bit eliminate this aliasing?",
      "choices": [
        "Yes; doubling bit depth doubles the effective Nyquist frequency from $6\\text{ kHz}$ to $12\\text{ kHz}$",
        "No; extra bits cut quantization noise only—fixing aliasing requires $f_s \\ge 18\\text{ kHz}$ or pre-filtering",
        "Yes; $16$-bit resolution adds $+48\\text{ dB}$ of SQNR that digitally separates overlapped frequency spectra",
        "No; aliasing is cured only by adding a digital low-pass filter inside the microprocessor AFTER the ADC"
      ],
      "answerIndex": 1,
      "solution": "**Aliasing** occurs whenever $f_s < 2 f_{\\max}$ (here $12\\text{ kHz} < 18\\text{ kHz}$, folding $9\\text{ kHz}$ down to a false $12 - 9 = 3\\text{ kHz}$ tone). Upgrading from $8$ bits to $16$ bits cuts **quantization noise** ($\\approx 6\\text{ dB/bit}$) but CANNOT fix undersampling—only raising $f_s \\ge 2f_{\\max}$ or placing an **analog low-pass anti-aliasing filter before the sampler** prevents aliasing. Therefore, **Choice B** is correct. Choice A fails because bit depth $n$ controls amplitude levels ($2^n$) and has zero effect on the Nyquist frequency $f_s / 2$. Choice C fails because once spectral overlap (aliasing) happens during sampling, the false $3\\text{ kHz}$ alias is permanently indistinguishable from a real $3\\text{ kHz}$ signal. Choice D fails because filtering AFTER sampling cannot remove an alias that has already folded inside the baseband—the anti-aliasing filter must be **analog BEFORE the ADC**!",
      "calculatorTip": "PCM error pair: **Aliasing** = too slow $f_s$ (fix BEFORE ADC); **Quantization noise** = too few bits $n$ (fix with more bits or companding).",
      "trap": "Once aliasing folds into the sampled data, NO post-ADC digital filter or extra bit depth can ever undo it!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-32",
      "number": 32,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Radio Wave Propagation Modes",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "Match the three classic radio-wave propagation modes—**Ground (Surface) wave**, **Sky wave**, and **Space (Line-of-Sight) wave**—to the frequency bands where each primarily dominates.",
      "choices": [
        "Ground wave: LF/MF ($<3\\text{ MHz}$); Sky wave: HF ($3\\text{–}30\\text{ MHz}$); Space wave: VHF/UHF/Microwave ($>30\\text{ MHz}$)",
        "Ground wave: VHF/UHF ($>30\\text{ MHz}$); Sky wave: LF/MF ($<3\\text{ MHz}$); Space wave: HF ($3\\text{–}30\\text{ MHz}$)",
        "Ground wave: HF ($3\\text{–}30\\text{ MHz}$); Sky wave: VHF/UHF ($30\\text{–}3{,}000\\text{ MHz}$); Space wave: LF/MF ($<3\\text{ MHz}$)",
        "Ground wave: LF/MF ($<3\\text{ MHz}$); Sky wave: Microwave ($>3\\text{ GHz}$); Space wave: HF ($3\\text{–}30\\text{ MHz}$)"
      ],
      "answerIndex": 0,
      "solution": "- **Ground wave** hugs Earth's conductive surface at **LF/MF ($<3\\text{ MHz}$)** (daytime AM broadcast).\n- **Sky wave** refracts off ionized atmospheric layers in **HF ($3\\text{–}30\\text{ MHz}$)** (long-distance shortwave radio).\n- **Space / Line-of-Sight wave** travels directly through the troposphere (or to satellites) at **VHF, UHF, and Microwave ($>30\\text{ MHz}$)**. Therefore, **Choice A** is correct. Choice B fails because ground-wave attenuation grows severe above $3\\text{ MHz}$, while VHF/UHF penetrates the ionosphere instead of hugging the Earth. Choice C fails because VHF/UHF passes straight through the ionosphere (used for satellites and LOS towers), whereas HF bounces off the ionosphere. Choice D fails because microwave beams pass cleanly through the ionosphere for satellite links rather than refracting back as sky waves.",
      "calculatorTip": "Band ladder: **LF/MF** $\\to$ Ground; **HF (3–30 MHz)** $\\to$ Sky (ionosphere); **VHF+ (>30 MHz)** $\\to$ Line-of-Sight / Space!",
      "trap": "Remember why shortwave broadcasts (like VOA) use the **HF ($3\\text{–}30\\text{ MHz}$)** band: ionospheric sky-wave hops cross oceans!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-33",
      "number": 33,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Single-Mode Optical Fiber",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "Why do long-haul fiber-optic telecom trunks use **single-mode fiber** instead of step-index **multimode fiber**, and what refractive-index condition is required for **Total Internal Reflection (TIR)**?",
      "choices": [
        "Single-mode's narrow core eliminates modal dispersion; TIR requires core index $n_1$ to exceed cladding index $n_2$",
        "Single-mode's wide $62.5\\,\\mu\\text{m}$ core accepts cheaper LEDs; TIR requires cladding index $n_2$ to exceed core index $n_1$",
        "Single-mode eliminates all chromatic and attenuation losses; TIR requires $n_1 = n_2$ to avoid reflection",
        "Single-mode reflects light off an outer copper shield; TIR requires cladding index $n_2$ higher than core index $n_1$"
      ],
      "answerIndex": 0,
      "solution": "In step-index multimode fiber (wide core), light rays bouncing at steep angles travel farther than axial rays, spreading digital pulses (**modal dispersion**). **Single-mode fiber** shrinks the core to $\\approx 8\\text{–}10\\,\\mu\\text{m}$ so only **one axial mode** propagates, eliminating modal dispersion—guided by **Total Internal Reflection** requiring **$n_{\\text{core}} > n_{\\text{cladding}}$ ($n_1 > n_2$)**. Therefore, **Choice A** is correct. Choice B fails because a wide $62.5\\,\\mu\\text{m}$ core describes multimode fiber, and TIR strictly requires $n_1 > n_2$ (denser core). Choice C fails because if $n_1 = n_2$, light escapes straight out of the fiber—and single-mode eliminates **modal** dispersion (chromatic dispersion still exists). Choice D fails because optical fibers are dielectric glass/plastic waveguides with no metallic mirror needed, and always require $n_1 > n_2$.",
      "calculatorTip": "Fiber rules: **$n_1 > n_2$** (core denser than cladding); **Single-mode** = narrow core, laser source, **zero modal dispersion**!",
      "trap": "Do not confuse **modal dispersion** (eliminated by single-mode) with **chromatic dispersion** (still present in single-mode due to finite laser spectral width).",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-34",
      "number": 34,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "dBm Cascade Link Budget",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A wireless RF module outputs $+20\\text{ dBm}$ into an amplifier with $+13\\text{ dB}$ power gain, followed by a coaxial feed cable with $6\\text{ dB}$ attenuation. What is the final output power in **dBm** and **milliwatts (mW)**?",
      "choices": [
        "$+27\\text{ dBm}$ ($50.1\\text{ mW}$)",
        "$+39\\text{ dBm}$ ($7{,}943\\text{ mW}$)",
        "$+27\\text{ dBm}$ ($501\\text{ mW}$)",
        "$+27\\text{ dBm}$ ($270\\text{ mW}$)"
      ],
      "answerIndex": 2,
      "solution": "Add gains and subtract losses directly in decibels: $$P_{\\text{out,dBm}} = 20\\text{ dBm} + 13\\text{ dB} - 6\\text{ dB} = +27\\text{ dBm}$$ Convert $+27\\text{ dBm}$ back to milliwatts ($0\\text{ dBm} = 1\\text{ mW}$): $$P_{\\text{out}} = 10^{27/10}\\text{ mW} = 10^{2.7}\\text{ mW} \\approx 501\\text{ mW}$$ (Quick mental check: $30\\text{ dBm} = 1{,}000\\text{ mW}$, and $-3\\text{ dB}$ halves it to $\\approx 500\\text{ mW}$!) Therefore, **Choice C** is correct. Choice A fails because it divides by $10$ when converting $27\\text{ dBm}$ ($10^{2.7}\\text{ mW} \\approx 501\\text{ mW}$) into milliwatts. Choice B fails because it adds the $6\\text{ dB}$ cable loss instead of subtracting it. Choice D fails because it multiplies $27$ by $10$ linearly instead of computing the logarithmic power $10^{27/10}\\text{ mW}$.",
      "calculatorTip": "Mental shortcut: `30 dBm = 1000 mW`, so `27 dBm` (`3 dB` lower) $= 1000 / 2 \\approx 500\\text{ mW}$ (`10^2.7 = 501.2 mW`).",
      "trap": "You CAN add/subtract relative **dB** gains/losses onto an absolute **dBm** level, yielding an absolute **dBm** result!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-35",
      "number": 35,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "AM Envelope & Total Power",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "An oscilloscope displays a standard AM broadcast waveform with maximum envelope peak $V_{\\max} = 80\\text{ V}$ and minimum envelope trough $V_{\\min} = 20\\text{ V}$. If the unmodulated carrier power is $P_c = 500\\text{ W}$, find the modulation index $m$ and total transmitted power $P_t$.",
      "choices": [
        "$m = 0.60$ and $P_t = 680\\text{ W}$",
        "$m = 0.75$ and $P_t = 640.6\\text{ W}$",
        "$m = 0.60$ and $P_t = 650\\text{ W}$",
        "$m = 0.60$ and $P_t = 590\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "Compute modulation index from the envelope peaks: $$m = \\frac{V_{\\max} - V_{\\min}}{V_{\\max} + V_{\\min}} = \\frac{80 - 20}{80 + 20} = \\frac{60}{100} = 0.60$$ Now calculate total transmitted AM power: $$P_t = P_c\\left(1 + \\frac{m^2}{2}\\right) = 500\\left(1 + \\frac{0.60^2}{2}\\right) = 500(1.18) = 590\\text{ W}$$ Therefore, **Choice D** is correct. Choice A fails because it omits the denominator `$2$` in $P_t = P_c(1 + m^2/2)$, computing $500(1 + 0.36) = 680\\text{ W}$. Choice B fails because it computes $(V_{\\max} - V_{\\min})/V_{\\max} = 60/80 = 0.75$ instead of dividing by $V_{\\max} + V_{\\min} = 100$. Choice C fails because it forgets to square $m$ inside $m^2/2$, computing $500(1 + 0.60/2) = 650\\text{ W}$.",
      "calculatorTip": "Press `(80 - 20) ÷ (80 + 20) = 0.6`, then `500 × (1 + 0.6² ÷ 2) = 590 W`.",
      "trap": "Remember the exact denominator of $m$: it is **$V_{\\max} + V_{\\min}$** (not $V_{\\max}$), and $P_t$ uses **$m^2/2$** (squared and halved)!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-36",
      "number": 36,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "FM Modulation Index & Carson BW",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "An industrial FM telemetry transmitter is modulated by an $8\\text{ kHz}$ baseband signal producing a peak frequency deviation of $\\Delta f = 40\\text{ kHz}$. Find its modulation index $m_f$ and approximate required bandwidth using **Carson's Rule**.",
      "choices": [
        "$m_f = 5.0$ and $\\text{BW} = 48\\text{ kHz}$",
        "$m_f = 5.0$ and $\\text{BW} = 96\\text{ kHz}$",
        "$m_f = 5.0$ and $\\text{BW} = 80\\text{ kHz}$",
        "$m_f = 0.20$ and $\\text{BW} = 16\\text{ kHz}$"
      ],
      "answerIndex": 1,
      "solution": "Calculate FM modulation index $m_f = \\Delta f / f_m = 40\\text{ kHz} / 8\\text{ kHz} = 5.0$. Apply Carson's Rule: $$\\text{BW}_{\\text{Carson}} = 2(\\Delta f + f_m) = 2(40 + 8) = 96\\text{ kHz}$$ Therefore, **Choice B** is correct. Choice A fails because it computes $\\Delta f + f_m = 48\\text{ kHz}$ and forgets the leading factor of $2$ for both upper and lower sidebands. Choice C fails because it computes $2\\Delta f = 80\\text{ kHz}$ and omits the $+2f_m$ term in Carson's rule. Choice D fails because it inverts the modulation index to $f_m / \\Delta f$ and uses AM bandwidth $2f_m = 16\\text{ kHz}$.",
      "calculatorTip": "Press `40 ÷ 8 = 5` and `2 × (40 + 8) = 96 kHz`.",
      "trap": "Never forget the outer factor of **$2$** in Carson's rule—FM sidebands extend symmetrically BOTH above and below $f_c$!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-37",
      "number": 37,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "FM Superheterodyne Image Frequency",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A standard commercial FM superheterodyne receiver (intermediate frequency $f_{\\text{IF}} = 10.7\\text{ MHz}$, high-side local oscillator injection) is tuned to a broadcast station at $f_s = 98.5\\text{ MHz}$. Find the local oscillator frequency $f_{\\text{LO}}$ and the **image frequency $f_{\\text{img}}$**.",
      "choices": [
        "$f_{\\text{LO}} = 87.8\\text{ MHz}$ and $f_{\\text{img}} = 77.1\\text{ MHz}$",
        "$f_{\\text{LO}} = 109.2\\text{ MHz}$ and $f_{\\text{img}} = 109.2\\text{ MHz}$",
        "$f_{\\text{LO}} = 109.2\\text{ MHz}$ and $f_{\\text{img}} = 119.9\\text{ MHz}$",
        "$f_{\\text{LO}} = 98.955\\text{ MHz}$ and $f_{\\text{img}} = 99.41\\text{ MHz}$"
      ],
      "answerIndex": 2,
      "solution": "With high-side local oscillator injection: $$f_{\\text{LO}} = f_s + f_{\\text{IF}} = 98.5 + 10.7 = 109.2\\text{ MHz}$$ The image frequency sits equally far on the opposite side of $f_{\\text{LO}}$: $$f_{\\text{img}} = f_s + 2 f_{\\text{IF}} = 98.5 + 2(10.7) = 119.9\\text{ MHz}$$ (Check: $119.9 - 109.2 = 10.7\\text{ MHz} = f_{\\text{IF}}$!) Therefore, **Choice C** is correct. Choice A fails because that assumes low-side injection ($f_s - f_{\\text{IF}}$) instead of the stated **high-side** local oscillator. Choice B fails because it forgets to add a **second** $f_{\\text{IF}}$—the image lies $2 f_{\\text{IF}}$ away from $f_s$! Choice D fails because it uses the AM intermediate frequency ($455\\text{ kHz}$) instead of the standard FM IF ($10.7\\text{ MHz}$).",
      "calculatorTip": "Press `98.5 + 10.7 = 109.2 MHz`, then `+ 10.7 = 119.9 MHz`.",
      "trap": "Remember the two standard IFs: **AM = $455\\text{ kHz}$**, **FM = $10.7\\text{ MHz}$**—and image separation is ALWAYS **$2 f_{\\text{IF}}$**!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-38",
      "number": 38,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "VSWR, Reflected Power & Matching",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A lossless $75\\,\\Omega$ coaxial feedline connects directly to a $300\\,\\Omega$ resistive folded-dipole antenna. Find the **VSWR**, percentage of **reflected power**, and required impedance $Z_q$ of a quarter-wave matching section to eliminate reflections.",
      "choices": [
        "$\\text{VSWR} = 4.0$, reflected power $= 36\\%$, and $Z_q = 150\\,\\Omega$",
        "$\\text{VSWR} = 4.0$, reflected power $= 60\\%$, and $Z_q = 150\\,\\Omega$",
        "$\\text{VSWR} = 4.0$, reflected power $= 36\\%$, and $Z_q = 187.5\\,\\Omega$",
        "$\\text{VSWR} = 2.5$, reflected power $= 18\\%$, and $Z_q = 150\\,\\Omega$"
      ],
      "answerIndex": 0,
      "solution": "First compute voltage reflection coefficient $\\Gamma = \\frac{300 - 75}{300 + 75} = \\frac{225}{375} = 0.60$. Then: $$\\text{VSWR} = \\frac{1 + 0.60}{1 - 0.60} = 4.0, \\quad \\frac{P_{\\text{ref}}}{P_{\\text{inc}}} = |\\Gamma|^2 = 0.60^2 = 36\\%, \\quad Z_q = \\sqrt{75 \\times 300} = \\sqrt{22{,}500} = 150\\,\\Omega$$ Therefore, **Choice A** is correct. Choice B fails because it uses $|\\Gamma| = 0.60$ directly as reflected power instead of squaring it ($|\\Gamma|^2 = 0.36 = 36\\%$). Choice C fails because it takes the arithmetic mean $(75 + 300)/2$ instead of the geometric mean $\\sqrt{Z_0 Z_L}$ for $Z_q$. Choice D fails because it miscomputes $\\Gamma$ as $225/525$ instead of $(300-75)/(300+75) = 0.60$.",
      "calculatorTip": "Quick check for resistive loads: `VSWR = 300 ÷ 75 = 4`, `Γ = (4-1)÷(4+1) = 0.6`, `0.6² = 36%`, `√(75×300) = 150 ohm`!",
      "trap": "Watch TWO classic mistakes: reflected power is **$|\\Gamma|^2$** (squared!), and quarter-wave $Z_q$ is the **geometric mean $\\sqrt{Z_0 Z_L}$**!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-39",
      "number": 39,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "Shannon Capacity with dB SNR Trap",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A radio data channel has an analog bandwidth of $B = 5.0\\text{ kHz}$ and operates at a signal-to-noise ratio of **$\\text{SNR} = 20\\text{ dB}$**. Using the **Shannon-Hartley theorem**, compute its theoretical maximum error-free bit rate $C$.",
      "choices": [
        "$21.96\\text{ kbps}$",
        "$10.02\\text{ kbps}$",
        "$17.30\\text{ kbps}$",
        "$33.29\\text{ kbps}$"
      ],
      "answerIndex": 3,
      "solution": "First convert $\\text{SNR}_{\\text{dB}} = 20\\text{ dB}$ into a **linear power ratio**: $$\\text{SNR} = 10^{20/10} = 10^2 = 100$$ Now evaluate Shannon-Hartley capacity using $\\log_2(x) = \\ln(x)/\\ln(2)$: $$C = B\\log_2(1 + \\text{SNR}) = 5{,}000 \\times \\frac{\\ln(101)}{\\ln(2)} = 5{,}000(6.6582) \\approx 33.29\\text{ kbps}$$ Therefore, **Choice D** is correct. Choice A fails because it plugs $20\\text{ dB}$ directly into $5{,}000\\log_2(1 + 20)$ without converting $20\\text{ dB}$ to linear power ratio $100$! Choice B fails because it uses base-10 $\\log_{10}(101)$ instead of base-2 $\\log_2(101) = \\ln(101)/\\ln(2)$. Choice C fails because it converts $20\\text{ dB}$ using $10^{20/20} = 10$ (voltage factor) instead of $10^{20/10} = 100$ (power ratio), giving $5{,}000\\log_2(1 + 10) \\approx 17.30\\text{ kbps}$.",
      "calculatorTip": "Press `10^(20÷10) = 100`, then `5000 × ln(101) ÷ ln(2) = 33,291 bps` ($33.29\\text{ kbps}$).",
      "trap": "NEVER plug decibels straight into $\\log_2(1 + \\text{SNR})$—always convert $\\text{SNR}_{\\text{dB}}$ to a linear **power** ratio via $10^{\\text{dB}/10}$!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    },
    {
      "id": "oeeec-40",
      "number": 40,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "Optical Fiber NA & Acceptance Angle",
      "sourceTag": "PRC 2024-40 Topics D & E — Communications",
      "prompt": "A step-index glass optical fiber has a core refractive index of $n_1 = 1.50$ and a cladding refractive index of $n_2 = 1.44$ (surrounded by air, $n_0 = 1.00$). Compute its **Numerical Aperture (NA)** and maximum **acceptance half-angle $\\theta_a$**.",
      "choices": [
        "$\\text{NA} = 0.060$ and $\\theta_a = 3.44^\\circ$",
        "$\\text{NA} = 0.420$ and $\\theta_a = 24.83^\\circ$",
        "$\\text{NA} = 0.176$ and $\\theta_a = 10.16^\\circ$",
        "$\\text{NA} = 0.420$ and $\\theta_a = 49.67^\\circ$"
      ],
      "answerIndex": 1,
      "solution": "Compute Numerical Aperture via $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$: $$\\text{NA} = \\sqrt{1.50^2 - 1.44^2} = \\sqrt{2.25 - 2.0736} = \\sqrt{0.1764} = 0.420$$ In air ($n_0 = 1.00$), the acceptance half-angle is: $$\\theta_a = \\arcsin(\\text{NA}) = \\arcsin(0.420) \\approx 24.83^\\circ$$ Therefore, **Choice B** is correct. Choice A fails because it takes the plain difference $n_1 - n_2 = 0.06$ instead of $\\sqrt{n_1^2 - n_2^2}$. Choice C fails because it computes $n_1^2 - n_2^2 = 0.1764$ and forgets to take the square root. Choice D fails because it reports the **full acceptance cone angle ($2\\theta_a$)** instead of the requested acceptance **half-angle $\\theta_a$**.",
      "calculatorTip": "Press `√(1.50² - 1.44²) = 0.42`, then `sin⁻¹(0.42) = 24.83°` (set calculator to **DEG** mode!).",
      "trap": "Watch the wording: **acceptance half-angle** $= \\arcsin(\\text{NA})$; **total acceptance cone angle** $= 2\\arcsin(\\text{NA})$!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ]
    }
  ]
});
