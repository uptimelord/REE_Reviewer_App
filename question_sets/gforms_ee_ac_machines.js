window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "gforms_ee_ac_machines",
  "title": "G-Forms EE Terms — AC Circuits, Theorems, Transformers & AC Machines (Verified Practice)",
  "shortTitle": "G-Forms EE Pt 2",
  "subject": "EE Professional Subjects",
  "weekTag": "G-Forms · EE Part 2",
  "recommendedMinutes": 150,
  "description": "189 independently verified practice questions curated from Telegram community Google Forms (GF-EE-12 to GF-EE-23) covering AC fundamentals, series and parallel AC circuits, 3-phase systems, power factor, network theorems, transformers, alternators, synchronous motors, and induction motors. Practice review material only — never an official PRC board exam paper.",
  "codes": {
    "G-Forms Past Boards & Terms": "GF-EE-12–23"
  },
  "questions": [
    {
      "id": "gfee2-001",
      "number": 1,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "RMS Basis for Circuit Laws",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "When using standard AC circuit laws and power formulas (such as $V = IZ$ and $P = I^2 R$), which waveform value must be used?",
      "choices": [
        "Peak-to-peak value",
        "Average value",
        "Effective value",
        "Maximum value"
      ],
      "answerIndex": 2,
      "solution": "Standard AC circuit and power formulas ($P = I^2 R = V^2/R = VI\\cos\\theta$) hold directly without extra conversion factors only when voltages and currents are expressed in **effective (RMS) value** (Choice C), because RMS is defined by equivalent DC heating power. Choice D and Choice A require dividing by $\\sqrt{2}$ or $2\\sqrt{2}$ before computing power; Choice B is the rectified half-cycle mean and gives incorrect power and impedance-drop totals.",
      "calculatorTip": "All standard AC nameplate ratings (e.g., $230\\text{ V}$, $60\\text{ Hz}$) and digital multimeter readings are RMS (effective) values unless explicitly labeled peak or peak-to-peak.",
      "trap": "Plugging peak values directly into $P = VI\\cos\\theta$ without the $1/2$ factor doubles the true power—convert peak to RMS ($V_m/\\sqrt{2}$) first."
    },
    {
      "id": "gfee2-002",
      "number": 2,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Computation",
      "twistType": "AC Power Pulsation Rate",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "A $60\\text{ Hz}$ AC supply causes an electric lamp's current to pass through zero (turning on and off) how many times per second?",
      "choices": [
        "Turn on and off 60 times per second",
        "Turn on and off 180 times per second",
        "Flicker noticeably to the human eye",
        "Turn on and off 120 times per second"
      ],
      "answerIndex": 3,
      "solution": "Every full sinusoidal AC cycle reaches two power peaks (positive half-cycle and negative half-cycle) and crosses zero twice, so instantaneous power $p(t) = V_m I_m \\sin^2(\\omega t)$ pulsates at $2f = 2(60) = 120$ times per second (Choice D). Choice A counts only full cycles instead of half-cycle pulses; Choice B wrongly multiplies by $3$; Choice C is false because $120\\text{ Hz}$ pulsation is faster than human eye flicker fusion and thermal inertia smooths an incandescent filament's glow.",
      "calculatorTip": "Power pulse rate (zero-crossings per second) on a single-phase sine wave is always $2f$: $120/\\text{s}$ at $60\\text{ Hz}$ and $100/\\text{s}$ at $50\\text{ Hz}$.",
      "trap": "Each AC cycle has **two** half-cycles (positive and negative), both of which heat a lamp filament—do not confuse $60\\text{ cycles/s}$ with $60\\text{ pulses/s}$."
    },
    {
      "id": "gfee2-003",
      "number": 3,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Frequency vs Pole Pairs & Rev/s",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The relationship between AC frequency $f$, rotor speed in revolutions per second $n$, and number of pole pairs $p$ is given by:",
      "choices": [
        "$f = np$",
        "$f = n / (2p)$",
        "$f = 2np$",
        "$f = n / p$"
      ],
      "answerIndex": 0,
      "solution": "Each pair of magnetic poles (one North + one South) generates one full electrical cycle per mechanical revolution, so with $p$ pole pairs spinning at $n$ revolutions per second, $f = np$ (Choice A). Equivalently, substituting total poles $P = 2p$ and speed $N_{\\text{rpm}} = 60n$ into $f = PN_{\\text{rpm}}/120$ gives $f = (2p)(60n)/120 = np$. Choice D and Choice B invert the pole-pair dependence; Choice C double-counts the factor of $2$ because $p$ is already pole pairs, not total poles.",
      "calculatorTip": "Sanity check with a 4-pole ($p = 2$ pairs), $1{,}800\\text{ rpm}$ ($n = 30\\text{ rev/s}$) generator: $f = np = 30 \\times 2 = 60\\text{ Hz}$.",
      "trap": "Watch the exact definitions of the symbols: **total poles $P$ with RPM** uses $PN/120$, whereas **pole pairs $p$ with rev/s $n$** simplifies cleanly to $f = np$."
    },
    {
      "id": "gfee2-004",
      "number": 4,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Peak-to-Peak Definition",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The difference between the positive peak value and the negative peak value of an AC voltage is called the:",
      "choices": [
        "Effective value",
        "Peak-to-peak value",
        "Average value",
        "Maximum value"
      ],
      "answerIndex": 1,
      "solution": "Subtracting the negative peak ($-V_m$) from the positive peak ($+V_m$) gives $(+V_m) - (-V_m) = 2V_m$, which is the **peak-to-peak value** (Choice B). Choice D (maximum or peak value) measures only from zero to one peak ($V_m$); Choice C is the mean value over a half-cycle ($0.637 V_m$); Choice A is the RMS heating equivalent ($0.707 V_m$).",
      "calculatorTip": "For a pure sine wave, $V_{pp} = 2V_m = 2\\sqrt{2}\\,V_{\\text{rms}} \\approx 2.828\\,V_{\\text{rms}}$—always halve $V_{pp}$ before dividing by $\\sqrt{2}$.",
      "trap": "Oscilloscope screens often display $V_{pp}$ from bottom crest to top crest; never plug $V_{pp}$ directly into $V_{\\text{rms}} = V_m/\\sqrt{2}$ without dividing by $2$ first."
    },
    {
      "id": "gfee2-005",
      "number": 5,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Peak Amplitude Definition",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The greatest value attained by an alternating quantity during one half of a cycle is called the:",
      "choices": [
        "Average value",
        "Effective value",
        "RMS value",
        "Peak value"
      ],
      "answerIndex": 3,
      "solution": "The highest instantaneous magnitude reached during either positive or negative half-cycle is the **peak value** (also called maximum value or amplitude, $V_m$) (Choice D). Choice A is the mean across all instants of a half-cycle; Choice C and Choice B are synonyms for the DC-heating equivalent ($0.707 V_m$ for a sine wave), both strictly smaller than the peak.",
      "calculatorTip": "In $v(t) = V_m\\sin(\\omega t + \\phi)$, the front coefficient $V_m$ is directly the peak value.",
      "trap": "RMS value and effective value mean the exact same thing—whenever two choices are exact synonyms, neither can be the single unique answer."
    },
    {
      "id": "gfee2-006",
      "number": 6,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "RMS Synonym",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The root mean square (RMS) value of an alternating current is the same as its:",
      "choices": [
        "Maximum value",
        "Effective value",
        "Average value",
        "Instantaneous value"
      ],
      "answerIndex": 1,
      "solution": "The RMS value of an AC waveform equals the steady DC value that produces the exact same average heat in a resistor, which is why it is formally called the **effective value** (Choice B). Choice D changes at every instant $t$; Choice C is the rectified mean ($0.637 I_m$ for a sine wave); Choice A is the crest amplitude ($I_m$).",
      "calculatorTip": "Remember: $\\text{RMS} = \\text{Effective value} = I_m/\\sqrt{2} \\approx 0.707 I_m$ for a pure sinusoid.",
      "trap": "Do not confuse effective (RMS) value ($0.707 I_m$) with half-cycle average value ($0.637 I_m$)."
    },
    {
      "id": "gfee2-007",
      "number": 7,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Sine-Wave RMS Ratio",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The RMS value of a pure sine wave is equal to:",
      "choices": [
        "$0.637 \\times \\text{max. value}$",
        "$0.707 \\times \\text{max. value}$",
        "$1.414 \\times \\text{max. value}$",
        "$0.506 \\times \\text{max. value}$"
      ],
      "answerIndex": 1,
      "solution": "For a pure sine wave $v(t) = V_m\\sin(\\omega t)$, squaring and averaging over one cycle gives $V_{\\text{rms}} = \\sqrt{V_m^2 / 2} = V_m/\\sqrt{2} \\approx 0.707\\,V_m$ (Choice B). Choice A ($2/\\pi \\approx 0.637$) is the half-cycle **average** value; Choice C ($\\sqrt{2} \\approx 1.414$) converts RMS **up** to maximum value ($V_m = 1.414\\,V_{\\text{rms}}$), not the reverse; Choice D is an invalid factor.",
      "calculatorTip": "Key `1 / sqrt(2) = 0.7071`; to go from RMS back up to peak, multiply by `sqrt(2) = 1.4142`.",
      "trap": "RMS is always smaller than or equal to the peak value—any factor greater than $1$ (such as $1.414$) converts RMS to peak, never peak to RMS."
    },
    {
      "id": "gfee2-008",
      "number": 8,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Form Factor Definition",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "Form factor of an alternating waveform is defined as the ratio of:",
      "choices": [
        "RMS value / average value",
        "Effective value / RMS value",
        "RMS value / peak value",
        "Max. value / RMS value"
      ],
      "answerIndex": 0,
      "solution": "Form factor measures waveform peakedness relative to its mean and is defined as $\\text{FF} = V_{\\text{rms}} / V_{\\text{avg}}$ (Choice A). Choice D ($\\text{max} / \\text{RMS}$) is the **peak (crest) factor**; Choice C is the reciprocal of peak factor; Choice B is identically $1$ because effective value and RMS value are the same quantity.",
      "calculatorTip": "Pair both definitions cleanly: $\\text{Form Factor} = \\text{RMS}/\\text{Avg}$ ($1.11$ for sine) and $\\text{Peak (Crest) Factor} = \\text{Peak}/\\text{RMS}$ ($1.414$ for sine).",
      "trap": "Never swap Form Factor ($\\text{RMS}/\\text{Avg}$) and Crest/Peak Factor ($\\text{Peak}/\\text{RMS}$)—both are classic REE terminology checks."
    },
    {
      "id": "gfee2-009",
      "number": 9,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Computation",
      "twistType": "Sine-Wave Form Factor Value",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The value of the form factor for a pure sine wave is:",
      "choices": [
        "$0.637$",
        "$1.414$",
        "$1.11$",
        "$0.707$"
      ],
      "answerIndex": 2,
      "solution": "Form factor equals RMS value divided by half-cycle average value: $\\text{FF} = \\frac{V_m/\\sqrt{2}}{2V_m/\\pi} = \\frac{\\pi}{2\\sqrt{2}} \\approx \\frac{0.7071}{0.6366} \\approx 1.11$ (Choice C). Choice B ($\\sqrt{2}$) is the peak (crest) factor; Choice D ($1/\\sqrt{2}$) is the RMS-to-peak ratio; Choice A ($2/\\pi$) is the average-to-peak ratio.",
      "calculatorTip": "Key `pi / (2 * sqrt(2)) = 1.1107` (exact sine-wave form factor).",
      "trap": "Form factor of a pure sine wave is $1.11$—and multiplying $4 \\times 1.11 = 4.44$ is literally where the $4.44$ constant in $E = 4.44 f N \\Phi_m$ comes from!"
    },
    {
      "id": "gfee2-010",
      "number": 10,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Computation",
      "twistType": "Sine-Wave Peak Factor Value",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The value of the peak (crest) factor for a pure sine wave is:",
      "choices": [
        "$0.637$",
        "$0.707$",
        "$1.11$",
        "$1.414$"
      ],
      "answerIndex": 3,
      "solution": "Peak (crest) factor is defined as peak value divided by RMS value: $\\text{CF} = \\frac{V_m}{V_m/\\sqrt{2}} = \\sqrt{2} \\approx 1.414$ (Choice D). Choice B is its reciprocal ($V_{\\text{rms}}/V_m$); Choice A is $V_{\\text{avg}}/V_m$; Choice C is the form factor ($V_{\\text{rms}}/V_{\\text{avg}}$).",
      "calculatorTip": "Key `sqrt(2) = 1.4142`; peak factor is always $\\ge 1$ because peak magnitude cannot be less than RMS.",
      "trap": "Peak factor is vital for insulation design—a $230\\text{ V}_{\\text{rms}}$ sine wave actually stresses insulation up to $230 \\times 1.414 \\approx 325\\text{ V}$ at every crest."
    },
    {
      "id": "gfee2-011",
      "number": 11,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Quadrature Zero Real Power",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "If an AC current and voltage are out of phase by $90^\\circ$, the active (average) power is:",
      "choices": [
        "Zero",
        "Maximum",
        "$1.1\\,VI$",
        "Minimum"
      ],
      "answerIndex": 0,
      "solution": "Average active power in an AC circuit is $P = VI\\cos\\theta$. When $\\theta = 90^\\circ$ (purely inductive or purely capacitive load), $\\cos 90^\\circ = 0$, so $P = 0$ (Choice A)—energy simply bounces back and forth between the source and the magnetic or electric field with zero net energy consumed. Choice B occurs at $\\theta = 0^\\circ$ ($\\cos 0^\\circ = 1$); Choice D is wrong because active power can be negative (at $180^\\circ$ when delivering power back to a source), and $0$ is the exact quantitative value; Choice C is impossible since $\\cos\\theta \\le 1$.",
      "calculatorTip": "Check $\\cos 90^\\circ = 0 \\implies P = VI\\cos 90^\\circ = 0\\text{ W}$ (while reactive power is $Q = \\pm VI$).",
      "trap": "Even when both voltmeter ($V$) and ammeter ($I$) read large values, a $90^\\circ$ phase shift means a wattmeter reads exact **zero**."
    },
    {
      "id": "gfee2-012",
      "number": 12,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Average vs Peak Myth Check",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "Evaluate the statement: 'The average value of a sine wave is $\\sqrt{2}$ times its maximum value.'",
      "choices": [
        "False",
        "Partly true",
        "True",
        "Partly false"
      ],
      "answerIndex": 0,
      "solution": "The statement is completely **False** (Choice A). An average value can never exceed the maximum (peak) value of a waveform: for a pure sine wave, the half-cycle average is $\\frac{2}{\\pi}V_m \\approx 0.637\\,V_m$, and the full-cycle average is $0$. The factor $\\sqrt{2}$ actually relates peak to RMS ($V_m = \\sqrt{2}\\,V_{\\text{rms}}$), not average to maximum. Choice C, Choice B, and Choice D are all incorrect because no part of the claim holds.",
      "calculatorTip": "Order the three sine-wave values from smallest to largest: $V_{\\text{avg}}\\,(0.637\\,V_m) < V_{\\text{rms}}\\,(0.707\\,V_m) < V_m\\,(1.000\\,V_m)$.",
      "trap": "Any claimed average or RMS value larger than the peak ($> 1.0\\,V_m$) is immediately physically impossible."
    },
    {
      "id": "gfee2-013",
      "number": 13,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Computation",
      "twistType": "Inverse Frequency-Period Link",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "Which of the following frequencies has the longest period?",
      "choices": [
        "$100\\text{ kHz}$",
        "$1\\text{ kHz}$",
        "$1\\text{ Hz}$",
        "$10\\text{ Hz}$"
      ],
      "answerIndex": 2,
      "solution": "Period is inversely proportional to frequency ($T = 1/f$), so the **lowest** frequency has the **longest** period: $1\\text{ Hz}$ has $T = 1\\text{ s}$ (Choice C). By comparison, $10\\text{ Hz}$ gives $0.1\\text{ s}$ (Choice D), $1\\text{ kHz}$ gives $1\\text{ ms}$ (Choice B), and $100\\text{ kHz}$ gives $10\\,\\mu\\text{s}$ (Choice A).",
      "calculatorTip": "Compute $T = 1/f$: $1/1 = 1\\text{ s} > 1/10 = 0.1\\text{ s} > 1/10^3 = 1\\text{ ms} > 1/10^5 = 10\\,\\mu\\text{s}$.",
      "trap": "Do not confuse highest frequency with longest period—higher frequency packs more cycles into each second, making each single cycle shorter."
    },
    {
      "id": "gfee2-014",
      "number": 14,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Waveform with FF = 1",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The RMS value and the half-cycle mean (average) value are identical for a:",
      "choices": [
        "Square wave",
        "Half-wave rectified sine wave",
        "Sine wave",
        "Triangular wave"
      ],
      "answerIndex": 0,
      "solution": "A symmetrical **square wave** ($\\pm V_m$) stays at constant magnitude $|v(t)| = V_m$ throughout each half-cycle, so $V_{\\text{rms}} = V_{\\text{avg}} = V_m$ and $\\text{FF} = 1.00$ (Choice A). By contrast, a sine wave has $\\text{FF} = 1.11$ (Choice C), a triangular wave has $\\text{FF} = 2/\\sqrt{3} \\approx 1.155$ (Choice D), and a half-wave rectified sine wave has $\\text{FF} = \\pi/2 \\approx 1.57$ (Choice B).",
      "calculatorTip": "Square wave is the unique symmetrical AC waveform where $\\text{Peak} = \\text{RMS} = \\text{Avg}$ ($\\text{FF} = \\text{CF} = 1.00$).",
      "trap": "Remember the standard form-factor ladder: square ($1.00$) $<$ sine ($1.11$) $<$ triangle ($1.155$) $<$ half-wave sine ($1.57$)."
    },
    {
      "id": "gfee2-015",
      "number": 15,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Thermal Conductor Sizing",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "When the sole purpose of an alternating current is to produce heat, conductor selection is based on the:",
      "choices": [
        "Peak value of current",
        "Average value of current",
        "RMS value of current",
        "Any of the above"
      ],
      "answerIndex": 2,
      "solution": "Joule heating in a conductor obeys $P = I_{\\text{rms}}^2 R$, because **RMS value of current** is literally defined as the steady DC current producing the exact same average heat (Choice C). Choice B underestimates heating power for a sine wave by $1 - (0.637/0.707)^2 = 1 - 8/\\pi^2 \\approx 18.9\\%$ (giving only $81.1\\%$ of true heat); Choice A oversizes the conductor by $2\\times$ in heating power (peak governs insulation voltage stress, not thermal ampacity); Choice D is therefore false.",
      "calculatorTip": "Thermal rating / ampacity $\\to$ **RMS current** ($I^2 R$); dielectric insulation breakdown rating $\\to$ **peak voltage** ($V_m$).",
      "trap": "Never size wires for thermal heating using average current—even a spiky current waveform with low average can have a high RMS value that overheats conductors."
    },
    {
      "id": "gfee2-016",
      "number": 16,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "DC Supply Form Factor",
      "sourceTag": "G-Forms · GF-EE-12 (GF-EE-12-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The form factor of a steady DC supply voltage is always:",
      "choices": [
        "$0.5$",
        "Zero",
        "Infinite",
        "Unity"
      ],
      "answerIndex": 3,
      "solution": "For a constant DC voltage $V$, both its RMS value and its average value equal $V$, so $\\text{FF} = V_{\\text{rms}} / V_{\\text{avg}} = V / V = 1$ (**unity**) (Choice D). Choice C, Choice B, and Choice A are impossible because for any nonzero real waveform, by Cauchy–Schwarz / Jensen's inequality, $V_{\\text{rms}} \\ge V_{\\text{avg}}$, so form factor is always $\\ge 1$ and never $0$ or $0.5$.",
      "calculatorTip": "By mathematics, $\\text{FF} = \\text{RMS}/\\text{Avg} \\ge 1$ always, with equality ($\\text{FF} = 1$) only for constant DC or a flat-top square wave.",
      "trap": "Do not confuse DC **frequency** ($0\\text{ Hz}$) with DC **form factor** ($1.0$, unity)."
    },
    {
      "id": "gfee2-017",
      "number": 17,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RL Phase Angle",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The total voltage in a series $RL$ circuit ______ the current by an angle ______.",
      "choices": [
        "lags, of $90^\\circ$",
        "lags, between $0^\\circ$ and $90^\\circ$",
        "leads, between $90^\\circ$ and $180^\\circ$",
        "leads, between $0^\\circ$ and $90^\\circ$"
      ],
      "answerIndex": 3,
      "solution": "In a series $RL$ circuit with finite positive $R$ and $X_L$, impedance is $\\mathbf{Z} = R + jX_L$ with phase angle $\\theta = \\tan^{-1}(X_L/R)$ strictly between $0^\\circ$ and $90^\\circ$. Since $\\mathbf{V} = \\mathbf{I}\\mathbf{Z}$, total voltage **leads** the current by an angle between $0^\\circ$ and $90^\\circ$ (Choice D). Choice A and Choice B reverse the lead/lag direction (describing capacitive loads); Choice C is impossible for passive $R > 0$ because $\\theta$ cannot exceed $90^\\circ$.",
      "calculatorTip": "Use **CIVIL**: in an inductor (**L**), **V** leads **I**; adding series resistance $R$ pulls the angle down from $90^\\circ$ into $(0^\\circ, 90^\\circ)$.",
      "trap": "A **pure** inductor has a $90^\\circ$ phase shift, whereas a **series $RL$** circuit always has a phase angle strictly between $0^\\circ$ and $90^\\circ$."
    },
    {
      "id": "gfee2-018",
      "number": 18,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series Circuit Common Current",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In a series $RL$ circuit, the inductor current ______ the resistor current.",
      "choices": [
        "is negative relative to",
        "is equal to",
        "leads",
        "lags"
      ],
      "answerIndex": 1,
      "solution": "Because the resistor and inductor sit in a single **series** path with no branching junction between them, Kirchhoff's Current Law forces the exact same instantaneous current to flow through both—so the inductor current **is equal to** (and in phase with) the resistor current (Choice B). Choice D, Choice C, and Choice A confuse current phase with **voltage** phase ($V_L$ leads $V_R$ by $90^\\circ$, not the currents).",
      "calculatorTip": "In any **series** AC circuit, current $\\mathbf{I}$ is the common reference phasor (identical through every element); in **parallel**, voltage $\\mathbf{V}$ is common.",
      "trap": "Do not let the word 'inductor' trick you into picking 'lags'—in a series $RL$ circuit, inductor **voltage** leads resistor voltage by $90^\\circ$, while the **current** is identical everywhere in the loop."
    },
    {
      "id": "gfee2-019",
      "number": 19,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Impedance vs Voltage Triangle",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In a series AC circuit, the impedance triangle is similar to the ______ triangle, with the resistance phasor in place of the ______.",
      "choices": [
        "voltage, resistor voltage",
        "current, resistor current",
        "voltage, impedance",
        "current, resistor voltage"
      ],
      "answerIndex": 0,
      "solution": "In a series circuit, every element shares the same current $I$, so dividing each side of the **voltage** triangle ($V_R = IR$, $V_X = IX$, $V_T = IZ$) by $I$ yields the geometrically similar **impedance** triangle ($R$, $X$, $Z$) with $R$ corresponding directly to **resistor voltage** $V_R$ (Choice A). Choice B and Choice D wrongly refer to a current triangle (used in parallel circuits via admittance); Choice C pairs resistance with impedance instead of resistor voltage.",
      "calculatorTip": "Series scaling: $(V_R, V_X, V_T) = I \\cdot (R, X, Z)$, so all angles and side ratios match identically.",
      "trap": "Keep series and parallel triangles separate: **series** circuits use voltage & impedance triangles; **parallel** circuits use current & admittance triangles."
    },
    {
      "id": "gfee2-020",
      "number": 20,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Impedance Triangle Analogies",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In the impedance triangle of a series $RL$ circuit, the inductive reactance and impedance phasors are analogous to the ______ and ______ phasors, respectively, in the voltage triangle.",
      "choices": [
        "inductive current, resistive current",
        "inductive current, total current",
        "inductive voltage, resistive voltage",
        "inductive voltage, total voltage"
      ],
      "answerIndex": 3,
      "solution": "Multiplying the series impedance triangle $(R, X_L, Z)$ by the common series current $I$ produces the voltage triangle $(V_R, V_L, V_T)$: $X_L$ maps directly to **inductive voltage** ($V_L = I X_L$) and hypotenuse $Z$ maps directly to **total voltage** ($V_T = I Z$) (Choice D). Choice B and Choice A cite currents rather than voltages; Choice C maps hypotenuse $Z$ to the horizontal resistive leg $V_R$ instead of total voltage $V_T$.",
      "calculatorTip": "Vertical leg $X_L \\leftrightarrow V_L$; horizontal leg $R \\leftrightarrow V_R$; hypotenuse $Z \\leftrightarrow V_T$.",
      "trap": "Always pair hypotenuse with hypotenuse ($Z \\leftrightarrow V_T$) and vertical leg with vertical leg ($X_L \\leftrightarrow V_L$)."
    },
    {
      "id": "gfee2-021",
      "number": 21,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RL Phasor Correspondence",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In a series $RL$ circuit phasor diagram, total voltage may be represented (to scale) by the ______ phasor and the resistor voltage by the ______ phasor.",
      "choices": [
        "impedance, resistance",
        "current resistance, current",
        "impedance, inductance",
        "current, voltage"
      ],
      "answerIndex": 0,
      "solution": "Because $V_T = IZ$ and $V_R = IR$ share the exact same scalar factor $I$ and angle reference, the voltage phasor diagram has the same shape and phase angles as the impedance diagram: total voltage $V_T$ corresponds to **impedance** ($Z$) and resistor voltage $V_R$ corresponds to **resistance** ($R$) (Choice A). Choice D and Choice B mix current with voltage; Choice C maps resistor voltage to inductance instead of resistance.",
      "calculatorTip": "Dividing $\\mathbf{V}_T = \\mathbf{V}_R + \\mathbf{V}_L$ by reference current $I\\angle 0^\\circ$ directly gives $\\mathbf{Z} = R + jX_L$.",
      "trap": "Resistance ($R$) always aligns horizontally along the current axis just like resistor voltage ($V_R$); inductance ($L$) is not even in Ohms until multiplied by $\\omega$."
    },
    {
      "id": "gfee2-022",
      "number": 22,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RL Impedance Angle",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The phase angle of a series $RL$ circuit is the angle between the ______ phasor and the ______ phasor.",
      "choices": [
        "inductance, impedance",
        "resistance, inductive reactance",
        "inductive reactance, impedance",
        "resistance, impedance"
      ],
      "answerIndex": 3,
      "solution": "In the right-angled impedance triangle ($\\mathbf{Z} = R + jX_L$), the circuit phase angle $\\theta = \\cos^{-1}(R/Z) = \\tan^{-1}(X_L/R)$ sits directly between the horizontal **resistance** leg ($R$) and the hypotenuse **impedance** ($Z$) (Choice D). Choice B is always a fixed $90^\\circ$ right angle; Choice C is the complementary angle $90^\\circ - \\theta$; Choice A wrongly uses inductance $L$ (Henries) instead of resistance $R$ (Ohms).",
      "calculatorTip": "Since $\\text{PF} = \\cos\\theta = R/Z$, angle $\\theta$ is literally the angle touching both the adjacent side ($R$) and the hypotenuse ($Z$).",
      "trap": "Do not pick the angle between $X_L$ and $Z$—that is the complementary angle $(90^\\circ - \\theta)$, whose cosine is $\\sin\\theta$, not the power factor."
    },
    {
      "id": "gfee2-023",
      "number": 23,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Reactive Storage vs Dissipation",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "An ideal ______ stores and returns energy to a circuit, while a ______ dissipates energy as heat.",
      "choices": [
        "inductor, reactance",
        "resistor, impedance",
        "resistor, inductor",
        "inductor, resistor"
      ],
      "answerIndex": 3,
      "solution": "An ideal **inductor** stores energy in its magnetic field ($\\frac{1}{2}LI^2$) during one quarter-cycle and returns it to the source during the next, whereas a **resistor** irreversibly converts electrical energy into heat ($I^2R$) (Choice D). Choice B and Choice C reverse the roles of resistor and inductor; Choice A is wrong because pure reactance does not dissipate real power.",
      "calculatorTip": "Energy storage (zero net dissipation): ideal **$L$** (magnetic field) and **$C$** (electric field). Real dissipation: **$R$** ($P = I^2R$).",
      "trap": "Impedance $Z$ and reactance $X$ are circuit properties in Ohms—only the resistive component $R$ converts electrical energy into heat."
    },
    {
      "id": "gfee2-024",
      "number": 24,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Pure Capacitor Phase Shift",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The voltage across an ideal capacitor ______ the current through it by ______.",
      "choices": [
        "lags, $90^\\circ$",
        "leads, $90^\\circ$",
        "lags, $45^\\circ$",
        "leads, $0^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "From $i_C = C\\frac{dv_C}{dt}$, current peaks when voltage is rising fastest (at zero crossing), so current leads voltage by $90^\\circ$—meaning capacitor voltage **lags** the current by **$90^\\circ$** (Choice A). Choice B describes an ideal inductor (where voltage leads current by $90^\\circ$); Choice D describes a pure resistor ($0^\\circ$); Choice C occurs only in a series $RC$ circuit when $R = X_C$.",
      "calculatorTip": "Spell **C-I-V-I-L**: in a **C**apacitor, **I** comes before **V** (I leads V, so V lags I by $90^\\circ$).",
      "trap": "Read the subject of the sentence carefully: current **leads** voltage, which means **voltage lags current**—reversing subject and object flips lead into lag!"
    },
    {
      "id": "gfee2-025",
      "number": 25,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RC Resistance Sensitivity",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "If the resistance $R$ in a series $RC$ circuit is increased while capacitance and frequency remain fixed, the magnitude of the phase angle:",
      "choices": [
        "Changes in an indeterminate manner",
        "Decreases",
        "Remains the same",
        "Increases"
      ],
      "answerIndex": 1,
      "solution": "For a series $RC$ circuit, the phase angle magnitude is $|\\theta| = \\tan^{-1}(X_C / R)$. Increasing $R$ while keeping $X_C = 1/(2\\pi f C)$ fixed makes the ratio $X_C/R$ smaller, so $|\\theta|$ **decreases** toward $0^\\circ$ (making the circuit more resistive and raising power factor toward unity) (Choice B). Choice D would happen if $X_C$ increased or $R$ decreased; Choice C and Choice A ignore the exact monotonic dependence on $X_C/R$.",
      "calculatorTip": "Test with numbers: $X_C = 10\\,\\Omega$: at $R = 10\\,\\Omega$, $|\\theta| = 45^\\circ$; doubling $R = 20\\,\\Omega$ drops $|\\theta| = \\tan^{-1}(0.5) = 26.6^\\circ$.",
      "trap": "Adding resistance to either a series $RL$ or a series $RC$ circuit always pulls the phase angle **closer to $0^\\circ$** (smaller $|\\theta|$, higher power factor)."
    },
    {
      "id": "gfee2-026",
      "number": 26,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RC Lead Angle",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In a series $RC$ circuit, the current ______ the total voltage by an angle ______.",
      "choices": [
        "lags, of $45^\\circ$",
        "leads, between $0^\\circ$ and $90^\\circ$",
        "leads, of $90^\\circ$",
        "lags, of $0^\\circ$"
      ],
      "answerIndex": 1,
      "solution": "With both finite resistance $R > 0$ and capacitive reactance $X_C > 0$ in series, $\\mathbf{Z} = R - jX_C$ has a negative angle $-\\theta$ with $0^\\circ < \\theta < 90^\\circ$. Since $\\mathbf{I} = \\mathbf{V}/\\mathbf{Z}$, current **leads** total voltage by an angle **between $0^\\circ$ and $90^\\circ$** (Choice B). Choice C occurs only for a pure capacitor ($R = 0$); Choice A and Choice D wrongly say current lags (inductive behavior).",
      "calculatorTip": "Series $RC$ $\\implies$ capacitive $\\implies$ current leads voltage by $\\theta = \\tan^{-1}(X_C/R) \\in (0^\\circ, 90^\\circ)$.",
      "trap": "Do not pick '$90^\\circ$' unless the circuit is **purely** capacitive ($R = 0$); any nonzero series resistance keeps the angle strictly below $90^\\circ$."
    },
    {
      "id": "gfee2-027",
      "number": 27,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RC Impedance Phasor Plot",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In the impedance diagram of a series $RC$ circuit, the resistance phasor points to the right ($0^\\circ$). The capacitive reactance phasor points ______, and the diagonal of the rectangle formed by these two sides represents the ______.",
      "choices": [
        "left, current",
        "up, total voltage",
        "up, impedance",
        "down, impedance"
      ],
      "answerIndex": 3,
      "solution": "In complex impedance $\\mathbf{Z} = R - jX_C$, resistance $+R$ lies along the $+x$ axis (to the right), and capacitive reactance $-jX_C$ lies along the $-y$ axis (**down** at $-90^\\circ$). Their vector sum (the diagonal of the right rectangle) is the total **impedance** $\\mathbf{Z}$ (Choice D). Choice C and Choice B point up ($+jX_L$, which is inductive reactance, not capacitive); Choice A points left ($180^\\circ$) and wrongly names current.",
      "calculatorTip": "Complex-plane directions: $+R$ right ($0^\\circ$), $+jX_L$ up ($+90^\\circ$), $-jX_C$ down ($-90^\\circ$).",
      "trap": "Inductive reactance $+jX_L$ points **up**, while capacitive reactance $-jX_C$ points **down**—do not swap their vertical signs."
    },
    {
      "id": "gfee2-028",
      "number": 28,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Phase Angle Definition (RC)",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The phase angle for a series $RC$ circuit is defined as the angle between the ______ and the ______ phasors.",
      "choices": [
        "resistance voltage, capacitor voltage",
        "current, total voltage",
        "$R$, $X_C$",
        "current, resistance voltage"
      ],
      "answerIndex": 1,
      "solution": "A circuit's phase angle $\\theta$ is universally defined as the phase difference between supply **total voltage** and supply **current** (Choice B). Choice D is always $0^\\circ$ because current and resistor voltage are in phase; Choice A and Choice C are always fixed at $90^\\circ$ regardless of component values.",
      "calculatorTip": "Phase angle $\\theta = \\theta_V - \\theta_I$ (angle between total voltage $\\mathbf{V}$ and total current $\\mathbf{I}$).",
      "trap": "Never pick two orthogonal components ($V_R$ vs $V_C$ or $R$ vs $X_C$)—their angle is permanently $90^\\circ$, not the circuit phase angle $\\theta$."
    },
    {
      "id": "gfee2-029",
      "number": 29,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RC Impedance Angle",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "The phase angle for a series $RC$ circuit may be computed as the angle between the ______ and ______ phasors.",
      "choices": [
        "resistance, impedance",
        "impedance, reactance",
        "resistance, capacitance",
        "resistance, reactance"
      ],
      "answerIndex": 0,
      "solution": "In the series $RC$ impedance triangle ($\\mathbf{Z} = R - jX_C$), $\\cos\\theta = R/Z$, so the phase angle $\\theta$ is the angle between the **resistance** ($R$) and **impedance** ($Z$) phasors (Choice A). Choice D is always $90^\\circ$; Choice B is the complementary angle $90^\\circ - |\\theta|$; Choice C mixes resistance ($\\Omega$) with capacitance (F).",
      "calculatorTip": "Just like series $RL$, the series $RC$ impedance triangle puts $|\\theta|$ directly between adjacent leg $R$ and hypotenuse $Z$.",
      "trap": "Check the cosine rule: $\\cos\\theta = R/Z$ links $R$ and $Z$, never $X_C$ and $Z$."
    },
    {
      "id": "gfee2-030",
      "number": 30,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Series vs Parallel Resonance Current",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "In $RLC$ circuits, the supply current at resonance is:",
      "choices": [
        "Maximum in both circuits",
        "Minimum in both circuits",
        "Maximum in a series circuit and minimum in a parallel circuit",
        "Maximum in a parallel circuit and minimum in a series circuit"
      ],
      "answerIndex": 2,
      "solution": "At **series resonance** (acceptor circuit), $X_L = X_C$ cancels reactance so impedance drops to its minimum ($Z = R$) and current peaks at $I_{\\max} = V/R$. At **parallel resonance** (rejector/tank circuit), branch inductive and capacitive currents cancel in the supply line, so total impedance peaks and supply line current drops to a **minimum** (Choice C). Choice D reverses the two topologies; Choice A and Choice B ignore that series and parallel resonance are electrical duals.",
      "calculatorTip": "Series resonance = **min $Z$, max $I$** (acceptor); Parallel resonance = **max $Z$, min line $I$** (rejector).",
      "trap": "In parallel resonance, the **circulating** current inside the $L$–$C$ loop is large ($Q I_{\\text{line}}$), while the **supply line** current is at a minimum!"
    },
    {
      "id": "gfee2-031",
      "number": 31,
      "subtopic": "AC Fundamentals & Circuits",
      "category": "Concept/Twist",
      "twistType": "Parallel Resonance Branch Currents",
      "sourceTag": "G-Forms · GF-EE-13 (GF-EE-13-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "AC Fundamentals & Circuits"
      ],
      "prompt": "At ideal parallel $RLC$ resonance, the RMS current magnitudes flowing in the $L$ and $C$ branches are:",
      "choices": [
        "Infinite",
        "Different",
        "Zero",
        "Equal"
      ],
      "answerIndex": 3,
      "solution": "At ideal parallel resonance ($X_L = X_C$), both reactive branches sit across the exact same terminal voltage $V$, so $I_L = V/X_L$ and $I_C = V/X_C$ have **equal** RMS magnitudes (Choice D) while sitting $180^\\circ$ out of phase (so their vector sum $\\mathbf{I}_L + \\mathbf{I}_C = 0$ cancels out of the supply line). Choice C confuses the net reactive **line** current (zero) with the individual branch currents (which are large, $Q I_{\\text{line}}$); Choice A would require $X_L = X_C = 0$; Choice B holds only off resonance.",
      "calculatorTip": "At ideal parallel resonance: $I_L = I_C = Q I_{\\text{line}}$ in magnitude, with $\\mathbf{I}_L = -\\mathbf{I}_C$.",
      "trap": "Zero net reactive current in the supply line does **not** mean zero current inside the $L$ and $C$ branches—equal and opposite branch currents circulate inside the tank."
    },
    {
      "id": "gfee2-032",
      "number": 32,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Balanced Star Line Quantities",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In a balanced three-phase star-connected (Wye) circuit, the three line voltages are equal in magnitude:",
      "choices": [
        "to the line current",
        "to the phase voltage",
        "but the line currents are unequal",
        "and so are the three line currents"
      ],
      "answerIndex": 3,
      "solution": "By symmetry of a balanced three-phase star (Wye) system, all three line-to-line voltages share equal RMS magnitudes ($V_{AB} = V_{BC} = V_{CA} = V_L$) **and so do the three line currents** ($I_A = I_B = I_C = I_L$) (Choice D). Choice A equates voltage to current (dimensionally invalid); Choice B is false in star because $V_L = \\sqrt{3}\\,V_\\phi \\neq V_\\phi$; Choice C contradicts the definition of a balanced load.",
      "calculatorTip": "Balanced Wye: $V_{AB} = V_{BC} = V_{CA} = \\sqrt{3}\\,V_\\phi$ and $I_A = I_B = I_C = I_\\phi$, spaced $120^\\circ$ apart.",
      "trap": "Read sentence-completion stems carefully—'line voltages are equal' means equal **to each other**, not equal to phase voltage (which holds only in Delta)."
    },
    {
      "id": "gfee2-033",
      "number": 33,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Mixed Light & Power Distribution",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "The type of AC distribution system commonly used to supply both single-phase lighting and three-phase power loads is the:",
      "choices": [
        "Three-phase delta system",
        "Three-phase star system with neutral wire",
        "Three-phase star system without neutral wire",
        "Open-delta system"
      ],
      "answerIndex": 1,
      "solution": "A **three-phase, 4-wire star (Wye) system with neutral wire** (Choice B) simultaneously supplies two voltage levels: line-to-line voltage $V_L$ (e.g., $400\\text{ V}$) across the three lines for three-phase motors, and line-to-neutral voltage $V_\\phi = V_L/\\sqrt{3}$ (e.g., $230\\text{ V}$) between any phase and neutral for single-phase lighting and outlets, while keeping unbalanced phase voltages stable. Choice D, Choice A, and Choice C all lack a neutral conductor.",
      "calculatorTip": "4-wire Wye secondary (e.g., $400/230\\text{ V}$ or $208/120\\text{ V}$) = universal dual-voltage light-and-power feeder.",
      "trap": "A 3-wire star system **without** neutral cannot safely serve unbalanced single-phase lighting loads because the floating neutral shifts and overvolts lightly loaded phases."
    },
    {
      "id": "gfee2-034",
      "number": 34,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Symmetrical Polyphase Spacing",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "The electrical phase displacement between adjacent phasors in a symmetrical $n$-phase polyphase system ($n \\ge 3$) is:",
      "choices": [
        "$360^\\circ$ divided by the number of phases",
        "$90^\\circ$",
        "$30^\\circ$",
        "$120^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "A symmetrical $n$-phase system ($n \\ge 3$) divides one full $360^\\circ$ electrical cycle equally among its $n$ phases, giving a phase displacement of $360^\\circ / n$ (Choice A)—for example, $120^\\circ$ for 3-phase, $60^\\circ$ for 6-phase, and $30^\\circ$ for 12-phase. Choice B, Choice C, and Choice D give fixed numbers that apply only to one specific phase count ($4$-phase/$2$-phase, $12$-phase, or $3$-phase).",
      "calculatorTip": "General formula for $n \\ge 3$: $\\Delta\\phi = 360^\\circ / n$. (Note the classic special case: a conventional **2-phase** system uses $90^\\circ$ quadrature spacing rather than $180^\\circ$ so it can create a rotating magnetic field.)",
      "trap": "Do not pick $120^\\circ$ automatically just because 3-phase is most common—the prompt asks for a general **polyphase** system!"
    },
    {
      "id": "gfee2-035",
      "number": 35,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Star vs Delta Voltage Advantage",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "The advantage of a star (Wye) connection over a delta connection for the same phase voltage is that it gives:",
      "choices": [
        "Extra step-up current",
        "Extra step-up power",
        "Step-down current",
        "Extra step-up voltage"
      ],
      "answerIndex": 3,
      "solution": "For the same winding phase voltage $V_\\phi$ (same phase insulation level), Delta delivers line voltage $V_L = V_\\phi$, whereas Star delivers $V_L = \\sqrt{3}\\,V_\\phi \\approx 1.732\\,V_\\phi$—providing **extra step-up voltage** (Choice D) without increasing winding-to-neutral insulation stress. Choice A is backwards (Delta has $\\sqrt{3}\\times$ larger line current for a given phase current); Choice B is wrong because total power at the same $(V_\\phi, I_\\phi)$ is $3V_\\phi I_\\phi \\cos\\theta$ in both connections; Choice C is non-standard and does not describe the voltage boost per winding.",
      "calculatorTip": "Same $V_\\phi \\implies V_{L,Y} = \\sqrt{3}\\,V_{L,\\Delta}$; that is why high-voltage alternator stators and HV transformer secondaries are commonly Wye-connected.",
      "trap": "Do not confuse 'same **phase** voltage' ($V_{L,Y} = \\sqrt{3}\\,V_\\phi$) with 'same **line** voltage across identical load impedances' ($P_\\Delta = 3P_Y$)."
    },
    {
      "id": "gfee2-036",
      "number": 36,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Computation",
      "twistType": "Balanced Delta Line Current",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In a balanced delta-connected three-phase system, the line current magnitude is:",
      "choices": [
        "Equal to the phase current",
        "$1.732$ times the phase current",
        "$1.414$ times the phase current",
        "The phasor sum of two phase currents"
      ],
      "answerIndex": 1,
      "solution": "In a balanced delta system, KCL at each vertex gives the line current as the phasor **difference** of two adjacent $120^\\circ$-displaced phase currents ($\\mathbf{I}_A = \\mathbf{I}_{AB} - \\mathbf{I}_{CA}$), yielding magnitude $I_L = \\sqrt{3}\\,I_\\phi \\approx 1.732\\,I_\\phi$ (Choice B). Choice D is a classic trap because it says phasor **sum** instead of phasor difference; Choice A describes a star (Wye) connection ($I_L = I_\\phi$); Choice C uses $\\sqrt{2}$ (peak-to-RMS factor) instead of $\\sqrt{3}$.",
      "calculatorTip": "Delta: $V_L = V_\\phi$, $I_L = \\sqrt{3}\\,I_\\phi \\approx 1.732\\,I_\\phi$ (with $\\mathbf{I}_A$ lagging $\\mathbf{I}_{AB}$ by $30^\\circ$ in $ABC$ sequence).",
      "trap": "Watch the word 'sum' vs 'difference' in Choice D—around the closed Delta loop, $\\mathbf{I}_A = \\mathbf{I}_{AB} - \\mathbf{I}_{CA}$ is a phasor **difference**, whose magnitude is $\\sqrt{3}\\,I_\\phi$."
    },
    {
      "id": "gfee2-037",
      "number": 37,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Unbalanced Distribution Connection",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "For supplying unbalanced single-phase and three-phase loads, which connection is most suitable?",
      "choices": [
        "4-wire star connection",
        "3-wire open-delta connection",
        "3-wire star connection",
        "3-wire delta connection"
      ],
      "answerIndex": 0,
      "solution": "A **4-wire star (Wye) connection** (Choice A) includes a neutral wire that carries the unbalanced return current $\\mathbf{I}_N = -(\\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C)$ and anchors the star point so every phase maintains its steady rated phase-to-neutral voltage $V_L/\\sqrt{3}$. Choice C fails badly on unbalanced loads because the floating neutral shifts and causes dangerous overvoltage on lightly loaded phases; Choice B and Choice D have no neutral wire for phase-to-neutral single-phase loads.",
      "calculatorTip": "4-wire Wye: solid neutral pins $V_{AN} = V_{BN} = V_{CN} = V_L/\\sqrt{3}$ even when phase currents differ sharply.",
      "trap": "Never choose a **3-wire** star connection for unbalanced loads—an open/missing neutral lets lightly loaded phases surge toward full line voltage."
    },
    {
      "id": "gfee2-038",
      "number": 38,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "One-Wattmeter Balanced Load",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "What is the minimum number of wattmeters required to measure total power of a three-phase **balanced** load (with accessible neutral or artificial star point)?",
      "choices": [
        "1",
        "2",
        "0",
        "3"
      ],
      "answerIndex": 0,
      "solution": "Because all three phases of a **balanced** three-phase load draw identical power ($P_A = P_B = P_C = P_\\phi$), only **1** wattmeter is needed to measure one phase and multiply by $3$ ($P_{3\\phi} = 3W$) (Choice A). Choice B (two-wattmeter method) is the minimum for an arbitrary **unbalanced** 3-wire load (Blondel's theorem: $N - 1 = 2$); Choice D is required for an unbalanced 4-wire load; Choice C cannot measure power at all.",
      "calculatorTip": "Minimum wattmeters: **1** for balanced (with neutral/star point), **2** for any 3-wire (balanced or unbalanced), **3** for unbalanced 4-wire.",
      "trap": "Blondel's $N - 1$ rule gives the minimum for **unbalanced** systems; when the load is guaranteed **balanced**, symmetry lowers the minimum to just **1** wattmeter."
    },
    {
      "id": "gfee2-039",
      "number": 39,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Closed Delta Power Metering",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Total three-phase power is to be measured for a balanced delta-connected load whose internal phase terminals cannot be opened (only the three supply lines are accessible, using wattmeters alone). How many wattmeters do you need?",
      "choices": [
        "3",
        "4",
        "2",
        "1"
      ],
      "answerIndex": 2,
      "solution": "Because the delta load cannot be opened to insert a current coil in series with a single phase winding (and has no neutral terminal), only the 3 external supply lines are accessible. By Blondel's theorem for a 3-wire system, **2** wattmeters connected in the standard two-wattmeter arrangement measure total power directly ($P = W_1 + W_2$) (Choice C). Choice D cannot measure one delta phase directly without opening a leg or adding an external artificial star-box; Choice A and Choice B use more meters than required for 3 wires.",
      "calculatorTip": "Closed 3-wire Delta (no accessible phase terminals or neutral) $\\to$ standard **2-wattmeter method** ($P = W_1 + W_2$, $\\tan\\theta = \\sqrt{3}(W_1-W_2)/(W_1+W_2)$).",
      "trap": "Compare the two balanced 3-phase metering setups: a balanced load with accessible neutral needs only **1** wattmeter, whereas a sealed 3-wire Delta with only 3 external wires uses **2** wattmeters."
    },
    {
      "id": "gfee2-040",
      "number": 40,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Equal Readings",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In the two-wattmeter method on a balanced three-phase load, the readings of the two wattmeters are identical ($W_1 = W_2$) when:",
      "choices": [
        "The power factor is $0.5$",
        "The power factor is unity",
        "The load in one of the phases is zero",
        "The neutral is earthed"
      ],
      "answerIndex": 1,
      "solution": "For a balanced load, $W_1 = V_L I_L \\cos(30^\\circ - \\theta)$ and $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$. They are equal precisely when $\\theta = 0^\\circ$, i.e., when **the power factor is unity** ($\\cos 0^\\circ = 1$, giving $W_1 = W_2 = \\frac{\\sqrt{3}}{2} V_L I_L$) (Choice B). At $\\text{PF} = 0.5$ ($\\theta = 60^\\circ$), one meter reads zero (Choice A); zero load in one phase makes the system unbalanced (Choice C); earthing neutral does not force $\\theta = 0^\\circ$ (Choice D).",
      "calculatorTip": "Check $\\tan\\theta = \\sqrt{3}\\frac{W_1 - W_2}{W_1 + W_2}$: when $W_1 = W_2$, $\\tan\\theta = 0 \\implies \\theta = 0^\\circ \\implies \\text{PF} = 1.0$.",
      "trap": "Two-wattmeter landmarks: $W_1 = W_2 \\iff \\text{PF} = 1.0$; $W_2 = 0 \\iff \\text{PF} = 0.5$; $W_2 < 0 \\iff \\text{PF} < 0.5$."
    },
    {
      "id": "gfee2-041",
      "number": 41,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Blondel Scope (3-Wire)",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "The two-wattmeter method can be used to measure total three-phase active power for a 3-wire:",
      "choices": [
        "Balanced load only",
        "Unity power factor load only",
        "Balanced and unbalanced load",
        "Unbalanced load only"
      ],
      "answerIndex": 2,
      "solution": "By Blondel's Theorem, any 3-wire system requires at most $N - 1 = 2$ wattmeters to measure exact total active power ($P = W_1 + W_2$), regardless of whether the load is star or delta, **balanced or unbalanced**, and at any power factor (Choice C). Choice D, Choice A, and Choice B all wrongly restrict a universal 3-wire theorem.",
      "calculatorTip": "Active power $P = W_1 + W_2$ works for **both** balanced and unbalanced 3-wire loads; only the power-factor shortcut $\\tan\\theta = \\sqrt{3}(W_1-W_2)/(W_1+W_2)$ requires a **balanced** load!",
      "trap": "Students often confuse the **power-factor formula** (balanced loads only) with **total power $P = W_1 + W_2$** (works for balanced AND unbalanced 3-wire loads!)."
    },
    {
      "id": "gfee2-042",
      "number": 42,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Zero Reading",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In the two-wattmeter method on a balanced three-phase load, the reading of one wattmeter is zero when:",
      "choices": [
        "The power factor is $0.5$",
        "The load in one of the phases is zero",
        "A neutral wire is not provided",
        "The power factor is unity"
      ],
      "answerIndex": 0,
      "solution": "Since $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$, $W_2$ becomes zero when $30^\\circ + \\theta = 90^\\circ \\implies \\theta = 60^\\circ$, which corresponds to **$\\text{PF} = \\cos 60^\\circ = 0.5$** (Choice A) (and the other wattmeter reads all of the total power, $W_1 = P$). At unity PF (Choice D), both read equally; Choice B makes the load unbalanced; Choice C is the normal 3-wire condition for two wattmeters and does not make a meter zero.",
      "calculatorTip": "Plug $W_2 = 0$ into $\\tan\\theta = \\sqrt{3}\\frac{W_1 - 0}{W_1 + 0} = \\sqrt{3} \\implies \\theta = 60^\\circ \\implies \\text{PF} = \\cos 60^\\circ = 0.50$.",
      "trap": "One wattmeter reading zero does **not** mean zero power factor ($0$) or zero total power—it means $\\text{PF} = 0.50$ and the other wattmeter carries $100\\%$ of total power!"
    },
    {
      "id": "gfee2-043",
      "number": 43,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Unbalanced Phase Power Factors",
      "sourceTag": "G-Forms · GF-EE-14 (GF-EE-14-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "For a three-phase unbalanced load:",
      "choices": [
        "The power factor of at least one phase must be leading",
        "The power factor of each phase may be different",
        "The power factor of each phase is strictly proportional to its load magnitude",
        "The power factor of each phase must be the same"
      ],
      "answerIndex": 1,
      "solution": "In an unbalanced three-phase load, the three phase impedances $\\mathbf{Z}_A, \\mathbf{Z}_B, \\mathbf{Z}_C$ can differ in both magnitude and phase angle—for instance, Phase A could feed a resistive heater ($\\text{PF} = 1.0$) while Phase B feeds an induction motor ($\\text{PF} = 0.8$ lagging)—so **the power factor of each phase may be different** (Choice B). Choice D holds only when all three impedance angles happen to match; Choice C and Choice A invent nonexistent constraints.",
      "calculatorTip": "For unbalanced 3-phase loads, solve each phase individually ($P_T = P_A + P_B + P_C$) rather than assuming one shared $\\cos\\theta$.",
      "trap": "Never apply the balanced shortcut $P = \\sqrt{3}V_L I_L\\cos\\theta$ to an unbalanced load—each phase can have its own current magnitude and its own power factor."
    },
    {
      "id": "gfee2-044",
      "number": 44,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Pure Reactive Power Factor",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In a purely reactive AC circuit (pure inductance or pure capacitance), the power factor is:",
      "choices": [
        "Lagging (nonzero)",
        "Zero",
        "Unity",
        "Leading (nonzero)"
      ],
      "answerIndex": 1,
      "solution": "A purely reactive circuit has zero resistance ($R = 0$), so phase angle is $\\theta = \\pm 90^\\circ$ and $\\text{PF} = \\cos(\\pm 90^\\circ) = 0$ (**zero**) (Choice B). Choice C applies to a purely resistive circuit ($\\theta = 0^\\circ$); Choice A and Choice D give direction without specifying that the value collapses to zero (and a purely reactive circuit can be either inductive or capacitive).",
      "calculatorTip": "Pure $R \\implies \\text{PF} = 1$ ($Q = 0$); pure $L$ or pure $C \\implies \\text{PF} = 0$ ($P = 0$).",
      "trap": "Pure inductors and pure capacitors draw real RMS current without consuming net real watts, because $\\cos 90^\\circ = 0$."
    },
    {
      "id": "gfee2-045",
      "number": 45,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Power Factor Power Ratio",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Power factor is defined as the ratio of:",
      "choices": [
        "Watts to volt-amperes reactive",
        "Volt-amperes to watts",
        "Volt-amperes reactive to watts",
        "Watts to volt-amperes"
      ],
      "answerIndex": 3,
      "solution": "From the AC power triangle, $\\text{PF} = \\cos\\theta = P / S$, which is active power in **watts** divided by apparent power in **volt-amperes** (Choice D). Choice B is $1/\\text{PF}$ (always $\\ge 1$); Choice C is $Q/P = \\tan\\theta$; Choice A is $P/Q = \\cot\\theta$.",
      "calculatorTip": "Check bounds: since $P \\le S$, $\\text{PF} = \\text{W}/\\text{VA}$ is always between $0$ and $1$.",
      "trap": "Never invert the ratio to $\\text{VA}/\\text{W}$—a power factor can never exceed $1.0$."
    },
    {
      "id": "gfee2-046",
      "number": 46,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Series Circuit PF Ratio",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In a series circuit consisting of resistance and reactance, power factor is equal to the ratio of:",
      "choices": [
        "Reactance to resistance",
        "Resistance to reactance",
        "Reactance to impedance",
        "Resistance to impedance"
      ],
      "answerIndex": 3,
      "solution": "In a series circuit ($\\mathbf{Z} = R + jX$), the impedance triangle gives $\\text{PF} = \\cos\\theta = R / Z$, i.e., **resistance to impedance** (Choice D). Choice C is $X/Z = \\sin\\theta$ (reactive factor); Choice A is $X/R = \\tan\\theta$; Choice B is $R/X = \\cot\\theta$.",
      "calculatorTip": "Series $R$–$X$: $\\text{PF} = R / Z$ (with $R \\le Z$, so $R/Z \\le 1$).",
      "trap": "Watch topology: **series** $R$–$X$ gives $\\text{PF} = R/Z$, whereas **parallel** $R \\parallel X$ flips the ratio to $Z/R$!"
    },
    {
      "id": "gfee2-047",
      "number": 47,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Computation",
      "twistType": "Parallel Circuit PF Ratio",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "For a parallel circuit consisting of a pure resistor $R$ in parallel with a pure reactance $X$, the power factor is equal to the ratio of:",
      "choices": [
        "Impedance to resistance",
        "Impedance to reactance",
        "Reactance to impedance",
        "Resistance to impedance"
      ],
      "answerIndex": 0,
      "solution": "In a parallel $R \\parallel X$ circuit across voltage $V$, active current is $I_R = V/R$ and total line current is $I_T = V/Z$. Therefore $\\text{PF} = I_R / I_T = (V/R)/(V/Z) = Z / R$, which is **impedance to resistance** (Choice A). Choice D ($R/Z$) is the **series** formula (in parallel, $Z < R$, so $R/Z > 1$ is impossible!); Choice B ($Z/X$) equals $\\sin\\theta$ (reactive factor); Choice C ($X/Z$) exceeds $1$.",
      "calculatorTip": "Sanity check with $R = 30\\,\\Omega \\parallel j40\\,\\Omega$: $Z = 24\\,\\Omega < R = 30\\,\\Omega$, so $\\text{PF} = Z/R = 24/30 = 0.80 \\le 1$.",
      "trap": "In a **parallel** circuit, equivalent impedance $Z$ is always **smaller** than branch resistance $R$—so $R/Z$ would be $> 1$! Parallel PF is always **$Z/R$** (equivalently $G/Y$)."
    },
    {
      "id": "gfee2-048",
      "number": 48,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Parallel Current-Ratio PF",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Even without first computing equivalent impedance of a parallel AC circuit, power factor is directly obtained as the ratio of:",
      "choices": [
        "Reactive current to line current",
        "Line current to reactive current",
        "Line current to active current",
        "Active current to line current"
      ],
      "answerIndex": 3,
      "solution": "Decomposing total supply current $I_{\\text{line}}$ into its in-phase (active) component $I_p = I_{\\text{line}}\\cos\\theta$ and quadrature (reactive) component $I_q = I_{\\text{line}}\\sin\\theta$ immediately gives $\\text{PF} = \\cos\\theta = I_p / I_{\\text{line}}$, the ratio of **active current to line current** (Choice D). Choice A gives $\\sin\\theta$ (reactive factor); Choice C and Choice B invert the fractions and yield values $\\ge 1$.",
      "calculatorTip": "Parallel current triangle matches the power triangle directly: $\\cos\\theta = I_{\\text{active}} / I_{\\text{line}} = P / S$.",
      "trap": "Always place the smaller component ($I_{\\text{active}}$) in the numerator and total $I_{\\text{line}}$ in the denominator so $\\cos\\theta \\le 1$."
    },
    {
      "id": "gfee2-049",
      "number": 49,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Low Q/P Implies High PF",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In an AC circuit, a low value of reactive volt-amperes ($Q$) compared with watts ($P$) indicates a:",
      "choices": [
        "High power factor",
        "Leading power factor",
        "Unity power factor",
        "Low power factor"
      ],
      "answerIndex": 0,
      "solution": "Because $\\tan\\theta = |Q|/P$, a small $Q$ compared to $P$ means a small phase angle $\\theta$ and therefore $\\text{PF} = \\cos\\theta$ close to $1$—a **high power factor** (Choice A). Choice C requires $Q$ to be strictly **zero**, not merely low; Choice B cannot be inferred without knowing whether $Q$ is capacitive ($-$) or inductive ($+$); Choice D occurs when $Q$ is large compared to $P$.",
      "calculatorTip": "Check $\\text{PF} = 1 / \\sqrt{1 + (Q/P)^2}$: smaller $Q/P$ directly yields higher power factor.",
      "trap": "'Low reactive power' does **not** mean 'zero reactive power'—pick **high** power factor rather than strictly **unity** power factor."
    },
    {
      "id": "gfee2-050",
      "number": 50,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Unity PF Reactive Power",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "In an AC circuit operating at unity power factor, the reactive power $Q$ is:",
      "choices": [
        "Equal to $I^2 R$",
        "A maximum",
        "Minimum (nonzero)",
        "Zero"
      ],
      "answerIndex": 3,
      "solution": "At unity power factor, $\\cos\\theta = 1 \\implies \\theta = 0^\\circ$, so $Q = VI\\sin 0^\\circ = 0$ (**zero**) (Choice D). Choice B occurs at $\\theta = 90^\\circ$ ($\\text{PF} = 0$); Choice A ($I^2R$) is **real** active power $P$, not reactive power $Q$; Choice C is wrong because reactive power vanishes completely rather than remaining at a nonzero minimum.",
      "calculatorTip": "At $\\text{PF} = 1$: $\\theta = 0^\\circ \\implies Q = 0\\text{ VAR}$ and $S = P$.",
      "trap": "Do not confuse $I^2 R$ (active power in Watts) with $I^2 X$ (reactive power in VARs)—at unity PF, net $X = 0$, so $Q = 0$."
    },
    {
      "id": "gfee2-051",
      "number": 51,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "PF Capacitor Rating Unit",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Capacitor banks used for power factor correction are rated in terms of:",
      "choices": [
        "Voltage only",
        "kW",
        "VA",
        "kVAR"
      ],
      "answerIndex": 3,
      "solution": "Power-factor correction capacitors supply leading reactive power ($Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$) to cancel inductive lagging VARs, so their standard capacity rating is in **kVAR** (Choice D). Choice B measures real active power (an ideal capacitor draws zero kW); Choice A alone cannot specify bank capacity; Choice C is apparent power rather than the standard reactive power rating of PF capacitors.",
      "calculatorTip": "Sizing formula: $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$ in kVAR, and $C = Q_C / (2\\pi f V_{\\text{rms}}^2)$.",
      "trap": "Watch the difference in equipment ratings: transformers/alternators $\\to$ **kVA**, motors/heaters $\\to$ **kW / hp**, PF capacitor banks $\\to$ **kVAR**."
    },
    {
      "id": "gfee2-052",
      "number": 52,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Consequences of Poor PF (EXCEPT)",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Poor power factor results in all of the following **EXCEPT**:",
      "choices": [
        "Overloading of transformers",
        "Reduction in power losses",
        "Reduction in load-handling capacity of the electrical system",
        "Overloading of alternators"
      ],
      "answerIndex": 1,
      "solution": "For a fixed real load $P$ at rated voltage $V$, poor (low) power factor forces higher line current ($I = P/(V\\cdot\\text{PF})$), which **increases** $I^2 R$ copper losses dramatically—it never causes a **reduction in power losses** (Choice B). Because transformers, alternators, and feeders are kVA/current-limited, low PF genuinely causes transformer overloading (Choice A), alternator overloading (Choice D), and reduced usable kW capacity (Choice C).",
      "calculatorTip": "Copper loss scales as $I^2 R \\propto 1/\\text{PF}^2$: dropping PF from $1.0$ to $0.707$ doubles ($2\\times$) line $I^2R$ losses!",
      "trap": "Watch for the negative keyword **EXCEPT**—three choices describe real penalties of low PF, while the keyed answer is the single false claim."
    },
    {
      "id": "gfee2-053",
      "number": 53,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Low PF Increases Line Current",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "For the same real power load at constant voltage, if the power factor of the load is reduced, it will:",
      "choices": [
        "Draw less current",
        "Draw more current",
        "Draw less current but more power",
        "Draw the same current but less power"
      ],
      "answerIndex": 1,
      "solution": "From $P = VI\\cos\\theta$ (single-phase) or $P = \\sqrt{3}V_L I_L\\cos\\theta$ (three-phase), solving for current gives $I \\propto 1/\\text{PF}$ at fixed $P$ and $V$. Reducing power factor therefore forces the load to **draw more current** (Choice B). Choice A reverses the inverse relationship; Choice D and Choice C contradict the given constant real power load.",
      "calculatorTip": "Current ratio at constant $P$ and $V$: $I_2 / I_1 = \\text{PF}_1 / \\text{PF}_2$ (e.g., halving PF doubles current).",
      "trap": "Lower power factor never saves current—it forces extra reactive current through the wires to deliver the exact same usable watts."
    },
    {
      "id": "gfee2-054",
      "number": 54,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Incandescent Lamp Power Factor",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "The power factor of an incandescent filament lamp is approximately:",
      "choices": [
        "Unity",
        "Zero",
        "$0.8$ lagging",
        "$0.8$ leading"
      ],
      "answerIndex": 0,
      "solution": "An incandescent bulb heats a tungsten wire filament whose inductance and capacitance are negligible at $50/60\\text{ Hz}$, making it essentially a pure resistance with **unity** ($\\approx 1.0$) power factor (Choice A). Choice C is typical of induction motors or magnetic-ballast fluorescent lamps; Choice D corresponds to capacitive/over-excited synchronous loads; Choice B corresponds to a lossless pure inductor or capacitor.",
      "calculatorTip": "Resistive heating loads (incandescent lamps, electric irons, resistance furnaces) $\\implies \\text{PF} \\approx 1.0$ ($Q \\approx 0$).",
      "trap": "Do not confuse **incandescent** lamps ($\\text{PF} \\approx 1.0$) with uncorrected **magnetic-ballast fluorescent/discharge** lamps (lagging PF around $0.5\\text{–}0.8$)."
    },
    {
      "id": "gfee2-055",
      "number": 55,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Transformer Magnetizing Current PF",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "The power factor of the magnetizing component ($I_m$) of a transformer's no-load current is:",
      "choices": [
        "Unity",
        "$0.8$ leading",
        "Always leading",
        "Zero"
      ],
      "answerIndex": 3,
      "solution": "A transformer's no-load current $\\mathbf{I}_0 = \\mathbf{I}_c + \\mathbf{I}_m$ splits into the in-phase core-loss component $I_c$ (unity PF) and the purely inductive **magnetizing component** $I_m$ flowing through $X_m$, which lags applied voltage by $90^\\circ$—so its power factor is $\\cos 90^\\circ =$ **zero** (Choice D). Choice A describes the core-loss component $I_c$ alone; Choice B and Choice C wrongly claim leading (capacitive) current.",
      "calculatorTip": "No-load phasors: $I_c$ is in phase with $V_1$ ($\\text{PF} = 1$); $I_m$ lags $V_1$ by $90^\\circ$ ($\\text{PF} = 0$); total $I_0$ lags by $\\sim 75^\\circ\\text{–}85^\\circ$ ($\\text{PF} \\approx 0.1\\text{–}0.3$ lag).",
      "trap": "Read the exact phrase '**magnetizing component**'—total no-load current has a low nonzero lagging PF, whereas the pure magnetizing component $I_m$ alone has exact **zero** PF."
    },
    {
      "id": "gfee2-056",
      "number": 56,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Goal of PF Correction",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "One of the primary reasons for improving a facility's lagging power factor is:",
      "choices": [
        "To increase the real power consumed by the existing load",
        "To decrease the reactive power drawn from the supply",
        "To increase the reactive power drawn from the supply",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "Power factor correction supplies leading VARs locally (via shunt capacitors or over-excited synchronous motors) **to decrease the net reactive power drawn from the utility supply** (Choice B), which cuts apparent power $S$, line current, and $I^2R$ feeder losses. Choice C worsens power factor; Choice A is false because adding ideal PF correction leaves the existing load's real power $P$ unchanged; Choice D fails because Choice B is exact.",
      "calculatorTip": "Ideal shunt PF correction keeps $P$ constant while lowering net supply $Q$ and $S$.",
      "trap": "Improving PF does **not** change the motor's own real watts $P$—it only shrinks the useless reactive sloshing $Q$ on the supply feeder."
    },
    {
      "id": "gfee2-057",
      "number": 57,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "PF Improvement Equipment",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Power factor improvement in an industrial plant may be achieved by using a(n):",
      "choices": [
        "Synchronous motor",
        "Induction motor",
        "Long transmission line",
        "Short transmission line"
      ],
      "answerIndex": 0,
      "solution": "An over-excited **synchronous motor** (or unloaded synchronous condenser) draws leading current, supplying leading reactive power ($-Q$) that cancels lagging inductive VARs and improves plant power factor (Choice A). Choice B always draws lagging magnetizing current and **worsens** PF; Choice C and Choice D are power-delivery lines rather than plant PF-correction equipment.",
      "calculatorTip": "Two classic plant PF-improvement devices: **static shunt capacitor banks** and **over-excited synchronous motors / condensers**.",
      "trap": "Induction motors **always** run at lagging PF (they require magnetizing VARs from the grid)—only a DC-excited **synchronous** motor can run at leading PF."
    },
    {
      "id": "gfee2-058",
      "number": 58,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Static Capacitor Advantage",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "A key advantage of using static capacitors to improve power factor is that they:",
      "choices": [
        "Provide smooth, continuous change of power factor",
        "Are almost loss-free",
        "Are not continuously variable",
        "All of the above"
      ],
      "answerIndex": 1,
      "solution": "Static power-factor capacitors have no moving parts and extremely small dielectric losses (typically $< 0.5\\text{ W/kVAR}$), so they **are almost loss-free** compared with rotating synchronous condensers (Choice B). Choice C is a **disadvantage**, not an advantage; Choice A is false because static capacitors switch in discrete steps (continuous adjustment is a feature of synchronous condensers or STATCOMs); Choice D therefore fails.",
      "calculatorTip": "Static capacitors: very low loss, low maintenance, stepped kVAR. Synchronous condensers: higher loss, continuous smooth kVAR.",
      "trap": "Do not blindly select 'All of the above'—read Choice C and Choice A, which directly contradict each other!"
    },
    {
      "id": "gfee2-059",
      "number": 59,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Concept/Twist",
      "twistType": "Utility PF Penalty Threshold",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "Many industrial electric tariffs penalize consumers whose power factor falls:",
      "choices": [
        "Between $0.8$ and $0.95$",
        "Between $0.95$ and unity",
        "Below $0.8$",
        "Below unity"
      ],
      "answerIndex": 2,
      "solution": "Utilities impose power-factor surcharges on industrial accounts whose PF drops below a minimum benchmark—classically **$0.80$** (and $0.85$ in Philippine utilities such as Meralco)—so consumers falling **below $0.8$** (Choice C) are penalized. Choice D is impractical because virtually no real motor plant stays at exact $1.00$; Choice A and Choice B represent normal-to-excellent PF operating bands that typically avoid penalties or earn rebates.",
      "calculatorTip": "Optimal economic target PF is usually around $0.90\\text{–}0.95$ lagging—raising PF all the way to $1.00$ costs disproportionately more kVAR per kVA saved.",
      "trap": "Utilities do not penalize every customer below $1.00$; they set a lower threshold (typically $0.80\\text{–}0.85$ lagging)."
    },
    {
      "id": "gfee2-060",
      "number": 60,
      "subtopic": "3-Phase Systems & Power Factor",
      "category": "Computation",
      "twistType": "Power Triangle PF Calculation",
      "sourceTag": "G-Forms · GF-EE-15 (GF-EE-15-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "3-Phase Systems & Power Factor"
      ],
      "prompt": "A factory takes a real power load of $1{,}000\\text{ kW}$ and has a reactive power of $1{,}000\\text{ kVAR}$. Its power factor is closest to:",
      "choices": [
        "$0.7$",
        "$0.6$",
        "$0.8$",
        "Unity"
      ],
      "answerIndex": 0,
      "solution": "Compute apparent power from the power triangle: $S = \\sqrt{P^2 + Q^2} = \\sqrt{1{,}000^2 + 1{,}000^2} = 1{,}000\\sqrt{2} \\approx 1{,}414.2\\text{ kVA}$. Then $\\text{PF} = P / S = 1{,}000 / 1{,}414.2 = 1/\\sqrt{2} \\approx 0.707$, which rounds to **$0.7$** (Choice A). Choice D wrongly divides $1{,}000 / 1{,}000$ as if $Q$ were apparent power $S$; Choice B and Choice C match $3\\text{–}4\\text{–}5$ triangles ($Q/P = 4/3$ or $3/4$), not $Q = P$ ($\\theta = 45^\\circ$).",
      "calculatorTip": "Whenever $P = Q$, $\\tan\\theta = 1 \\implies \\theta = 45^\\circ \\implies \\text{PF} = \\cos 45^\\circ = 0.707 \\approx 0.7$.",
      "trap": "Never divide $P$ directly by $Q$ to get power factor—$P/Q$ is $\\cot\\theta$, not $\\cos\\theta$; compute $S = \\sqrt{P^2 + Q^2}$ first!"
    },
    {
      "id": "gfee2-061",
      "number": 61,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "KVL on Non-Linear Circuits",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Evaluate the statement: 'Kirchhoff's voltage law (KVL) is not valid for a non-linear network.'",
      "choices": [
        "Partly false",
        "False",
        "True",
        "Partly true"
      ],
      "answerIndex": 1,
      "solution": "The statement is **False** (Choice B). KVL follows from conservation of energy around any closed loop in a lumped-element circuit and holds equally for **both linear and non-linear** networks (such as diode rectifiers, transistor amplifiers, and saturable inductors). Choice C, Choice D, and Choice A wrongly confuse Kirchhoff's laws with linearity-dependent theorems like Superposition and Thevenin's theorem.",
      "calculatorTip": "KCL and KVL hold for **all** lumped circuits (linear or non-linear, time-varying or time-invariant); **Superposition, Thevenin, and Norton** require linearity!",
      "trap": "Do not lump KVL together with Superposition—you can always write KVL around a diode loop even though Superposition fails on diodes."
    },
    {
      "id": "gfee2-062",
      "number": 62,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Scope of Kirchhoff's Laws",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Kirchhoff's laws are applicable to:",
      "choices": [
        "DC circuits only",
        "AC as well as DC circuits",
        "AC circuits only",
        "Passive networks only"
      ],
      "answerIndex": 1,
      "solution": "Kirchhoff's current and voltage laws apply universally to lumped **AC as well as DC circuits** (Choice B)—using algebraic sums for DC or instantaneous values, and phasor (complex) sums for sinusoidal AC steady state. Choice C and Choice A wrongly exclude one domain; Choice D is false because Kirchhoff's laws apply to active networks with sources as well as passive ones.",
      "calculatorTip": "In AC steady state, write KVL/KCL with complex phasors ($\\sum \\mathbf{V} = 0$, $\\sum \\mathbf{I} = 0$)—never add RMS magnitudes arithmetically when phase angles differ!",
      "trap": "Kirchhoff's laws work in both AC and DC, but in AC they apply to **instantaneous** values or **phasors**, not plain scalar RMS magnitudes."
    },
    {
      "id": "gfee2-063",
      "number": 63,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Ideal Current Source Conductance",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "An ideal current source has zero:",
      "choices": [
        "Internal resistance",
        "Current",
        "Voltage on no load",
        "Internal conductance"
      ],
      "answerIndex": 3,
      "solution": "An ideal current source delivers constant current regardless of terminal voltage, which requires **infinite** parallel internal resistance ($R_{\\text{int}} = \\infty$) and therefore **zero internal conductance** ($G_{\\text{int}} = 1/R_{\\text{int}} = 0$) (Choice D). Choice A describes an ideal **voltage** source ($R_{\\text{int}} = 0$); Choice C is false because an open-circuited ideal current source theoretically builds infinite voltage; Choice B contradicts the source delivering current.",
      "calculatorTip": "Dual ideal sources: Voltage source $\\implies R_{\\text{int}} = 0, G_{\\text{int}} = \\infty$; Current source $\\implies R_{\\text{int}} = \\infty, G_{\\text{int}} = 0$.",
      "trap": "Watch the word **conductance** vs **resistance**—an ideal current source has **infinite resistance** and **zero conductance**!"
    },
    {
      "id": "gfee2-064",
      "number": 64,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Network Topology Terminology",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "A closed path made of several branches of an electrical network is known as a:",
      "choices": [
        "Loop",
        "Junction",
        "Division",
        "Branch"
      ],
      "answerIndex": 0,
      "solution": "In circuit topology, any closed conducting path starting and ending at the same node without passing through any intermediate node twice is called a **loop** (Choice A) (and a loop with no inner loops is a **mesh**). Choice B (junction/node) is a connection point where branches meet; Choice D is a single element or single path between two nodes; Choice C is not a standard topology term.",
      "calculatorTip": "Topology quick check: **Node** = meeting point, **Branch** = single element path, **Loop** = any closed path, **Mesh** = smallest window loop.",
      "trap": "Every mesh is a loop, but a larger outer closed path spanning two windows is still a **loop** (just not a mesh)."
    },
    {
      "id": "gfee2-065",
      "number": 65,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Ideal Voltage Source Property",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "An ideal voltage source is one which:",
      "choices": [
        "Has terminal voltage proportional to current",
        "Has zero internal resistance",
        "Has terminal voltage proportional to power",
        "Has terminal voltage proportional to load"
      ],
      "answerIndex": 1,
      "solution": "An ideal voltage source maintains a constant terminal voltage $V_t = E$ regardless of load current, which means zero internal voltage drop ($I R_{\\text{int}} = 0$)—i.e., it **has zero internal resistance** (Choice B). Choice A, Choice D, and Choice C all imply a varying terminal voltage rather than a fixed regulated voltage.",
      "calculatorTip": "Terminal voltage equation: $V_t = E - I R_{\\text{int}}$; setting $R_{\\text{int}} = 0$ locks $V_t = E$ at all loads.",
      "trap": "When deactivating an ideal voltage source to find $R_{\\text{th}}$, replacing it with its $0\\,\\Omega$ internal resistance means replacing it with a **short circuit**."
    },
    {
      "id": "gfee2-066",
      "number": 66,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Passive Network Definition",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "A passive network contains:",
      "choices": [
        "No source of EMF (voltage source only excluded)",
        "No source of current (current source only excluded)",
        "Neither a source of current nor a source of EMF",
        "None of these"
      ],
      "answerIndex": 2,
      "solution": "A **passive network** contains only passive elements ($R, L, C$) that cannot supply net continuous energy—it has **neither a source of current nor a source of EMF** (Choice C). Choice A and Choice B each exclude only one type of energy source (leaving the other allowed, which would make the network active); Choice D fails because Choice C is exact.",
      "calculatorTip": "Passive elements: $R, L, C$ (dissipate or store energy). Active elements: voltage/current sources, transistors, op-amps.",
      "trap": "A circuit with zero voltage sources but one current source is still an **active** network—both types of energy sources must be absent for a passive network."
    },
    {
      "id": "gfee2-067",
      "number": 67,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Bilateral vs Unilateral Network",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "The relationship between voltage and current is identical for both opposite directions of current in a:",
      "choices": [
        "Unilateral network",
        "Bilateral network",
        "Passive network",
        "Active network"
      ],
      "answerIndex": 1,
      "solution": "A **bilateral network** (composed of elements like resistors, inductors, and non-polarized capacitors) exhibits the exact same $V$–$I$ characteristic regardless of which direction current flows (Choice B). Choice A (such as a $p$–$n$ diode or rectifier) conducts differently in forward vs. reverse directions; Choice D and Choice C classify energy supply, not directional symmetry (a passive diode is still unilateral).",
      "calculatorTip": "**Bilateral** = same behavior both ways ($R, L, C$); **Unilateral** = one-way preference (diodes, BJTs, vacuum tubes).",
      "trap": "Do not pick 'passive network'—a semiconductor diode is passive yet strictly **unilateral**!"
    },
    {
      "id": "gfee2-068",
      "number": 68,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Active vs Passive Elements (NOT)",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Which of the following statements is **NOT** correct?",
      "choices": [
        "Resistance is a passive element.",
        "Conductance is a passive element.",
        "A voltage source is an active element.",
        "A current source is a passive element."
      ],
      "answerIndex": 3,
      "solution": "Both voltage sources and current sources can deliver continuous electrical energy to a circuit, so both are **active** elements—making the statement that **a current source is a passive element** false (Choice D). Choice C, Choice A, and Choice B are all correct (conductance $G = 1/R$ represents the same passive dissipative element as resistance).",
      "calculatorTip": "Test for active vs passive: can the component supply net continuous power ($P > 0$) on its own? Yes for both voltage and current sources $\\implies$ **active**.",
      "trap": "Read negative stems ('is **NOT** correct') carefully so you pick the false statement rather than a true one."
    },
    {
      "id": "gfee2-069",
      "number": 69,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Linearity Criteria",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "A network is said to be non-linear if it does not satisfy:",
      "choices": [
        "The associative condition",
        "The superposition (additivity) condition alone",
        "Both homogeneity and superposition",
        "The homogeneity condition alone"
      ],
      "answerIndex": 2,
      "solution": "By mathematical definition, a linear network must satisfy **both homogeneity** (scaling: $f(kx) = kf(x)$) **and additivity/superposition** ($f(x_1 + x_2) = f(x_1) + f(x_2)$); if it does not satisfy both conditions, it is **non-linear** (Choice C). Choice D and Choice B each state only half of the linearity requirement; Choice A is an algebraic law of addition/multiplication rather than the circuit linearity definition.",
      "calculatorTip": "Linearity = **Homogeneity** (scaling) + **Additivity** (superposition): $f(a x_1 + b x_2) = a f(x_1) + b f(x_2)$.",
      "trap": "A resistor's $V = IR$ is linear (passes both tests), whereas its power $P = I^2 R$ fails both homogeneity ($(2I)^2 R = 4P \\neq 2P$) and additivity—so Superposition fails for power!"
    },
    {
      "id": "gfee2-070",
      "number": 70,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Ideal Source Conductance (NOT)",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Which of the following statements is **NOT** correct?",
      "choices": [
        "An ideal current source is one whose internal conductance is zero.",
        "An ideal voltage source is one whose internal conductance is zero.",
        "An ideal voltage source is one whose generated voltage equals its terminal voltage.",
        "An ideal voltage source is one whose internal resistance is zero."
      ],
      "answerIndex": 1,
      "solution": "An ideal voltage source has zero internal resistance ($R_{\\text{int}} = 0$), which corresponds to **infinite** internal conductance ($G_{\\text{int}} = 1/R_{\\text{int}} = \\infty$)—so claiming its internal conductance is zero is **NOT** correct (Choice B). By contrast, Choice A holds for an ideal current source ($R_{\\text{int}} = \\infty \\implies G_{\\text{int}} = 0$), and Choice D and Choice C both accurately describe an ideal voltage source.",
      "calculatorTip": "Remember $G = 1/R$: zero resistance means **infinite** conductance, not zero conductance!",
      "trap": "Quickly skimming 'internal conductance is zero' can look right if your brain silently swaps 'conductance' for 'resistance'—read every word!"
    },
    {
      "id": "gfee2-071",
      "number": 71,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Linear vs Non-Linear Devices",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Which of the following is **NOT** a non-linear element (i.e., is a linear ohmic element at steady operating temperature)?",
      "choices": [
        "Electric arc with unlike electrodes",
        "Heater coil",
        "Transistor",
        "Diode"
      ],
      "answerIndex": 1,
      "solution": "A metallic resistance **heater coil** (such as nichrome wire at steady temperature) follows Ohm's law ($V = IR$) linearly, so it is **not** a non-linear element (Choice B). By contrast, a diode (Choice D, exponential $I$–$V$ curve), a transistor (Choice C, active switching/amplifying junction curves), and an electric arc (Choice A, negative dynamic resistance and asymmetric electrodes) are all strongly non-linear.",
      "calculatorTip": "Double negative decoded: 'NOT a non-linear element' = pick the **linear** (ohmic) element.",
      "trap": "Always simplify double negatives ('not non-linear' = linear) before scanning the four choices."
    },
    {
      "id": "gfee2-072",
      "number": 72,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Thevenin AC & DC Scope",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Thevenin's theorem is applicable to linear networks in:",
      "choices": [
        "AC circuits only",
        "DC circuits only",
        "Both AC and DC circuits",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "Thevenin's theorem holds for any linear circuit in **both AC and DC circuits** (Choice C): DC networks reduce to $V_{\\text{th}}$ in series with $R_{\\text{th}}$, and sinusoidal AC networks reduce identically to phasor $\\mathbf{V}_{\\text{th}}$ in series with complex impedance $\\mathbf{Z}_{\\text{th}}$. Choice A, Choice B, and Choice D all wrongly restrict its domain.",
      "calculatorTip": "In AC Thevenin problems, work with complex phasor $\\mathbf{V}_{\\text{th}}$ and impedance $\\mathbf{Z}_{\\text{th}} = R_{\\text{th}} + jX_{\\text{th}}$ (at a single operating frequency).",
      "trap": "Thevenin's theorem requires **linearity** (and single frequency per AC phasor equivalent), not DC-only operation."
    },
    {
      "id": "gfee2-073",
      "number": 73,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Thevenin Equivalent Model",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "According to Thevenin's theorem, the current in any load branch of a linear network is the same as if that branch were connected to a single generator of:",
      "choices": [
        "Low rating",
        "EMF $E_1$ and internal impedance $Z_1$",
        "Different rating",
        "EMF $E_1$ and zero internal impedance"
      ],
      "answerIndex": 1,
      "solution": "Thevenin's theorem states that any linear two-terminal network acts externally like a single voltage source of open-circuit **EMF $E_1$ ($V_{\\text{th}}$) in series with equivalent internal impedance $Z_1$ ($Z_{\\text{th}}$)** (Choice B), giving load current $I_L = E_1 / (Z_1 + Z_L)$. Choice D omits the series internal impedance (valid only if the entire network had zero impedance); Choice C and Choice A are vague non-technical distractors.",
      "calculatorTip": "Thevenin equivalent = single voltage source $V_{\\text{th}}$ ($E_1$) in **series** with $Z_{\\text{th}}$ ($Z_1$).",
      "trap": "Do not drop the internal impedance $Z_1$—without $Z_{\\text{th}}$ in series, load current would not depend on the rest of the network's resistance/reactance."
    },
    {
      "id": "gfee2-074",
      "number": 74,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Deactivating Independent Sources",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "In order to find Thevenin impedance $Z_{\\text{th}}$ in a network containing only independent sources:",
      "choices": [
        "All independent current sources are short-circuited and independent voltage sources are open-circuited",
        "All independent voltage sources are short-circuited and independent current sources are open-circuited",
        "All independent voltage and current sources are short-circuited",
        "All independent voltage and current sources are open-circuited"
      ],
      "answerIndex": 1,
      "solution": "To set an independent source to zero, replace every independent **voltage source with a short circuit** ($0\\text{ V}$ wire) and every independent **current source with an open circuit** ($0\\text{ A}$ gap) (Choice B). Choice A swaps the two rules; Choice C and Choice D apply the same action to both source types, producing wrong $Z_{\\text{th}}$.",
      "calculatorTip": "Kill independent sources by setting their value to zero: $V = 0 \\to$ **short**; $I = 0 \\to$ **open**. (Dependent sources stay active!)",
      "trap": "Swapping 'short' and 'open' on voltage vs. current sources is one of the fastest ways to miss a Thevenin problem—verify $V = 0$ is a wire and $I = 0$ is a break."
    },
    {
      "id": "gfee2-075",
      "number": 75,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Norton vs Thevenin Facts (NOT)",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "Regarding Norton's equivalent circuit, which of the following statements is **NOT** correct?",
      "choices": [
        "The load is connected in parallel with the Norton equivalent resistance and Norton current source.",
        "Norton's equivalent is the current equivalent of the network.",
        "Norton's equivalent is the voltage equivalent of the network.",
        "Norton's equivalent resistance is the same as the Thevenin equivalent resistance."
      ],
      "answerIndex": 2,
      "solution": "Norton's theorem reduces a linear network to a single **current source** $I_N = I_{\\text{sc}}$ in parallel with $R_N = R_{\\text{th}}$—so calling it **the voltage equivalent of the network** is **NOT** correct (Choice C, which describes Thevenin's equivalent!). Choice B, Choice D, and Choice A are all completely true statements about Norton's equivalent.",
      "calculatorTip": "**Thevenin** = series **voltage** source ($V_{\\text{th}}$ in series with $R_{\\text{th}}$); **Norton** = parallel **current** source ($I_N = V_{\\text{th}}/R_{\\text{th}}$ in parallel with $R_N = R_{\\text{th}}$).",
      "trap": "Notice that Choice C and Choice B directly contradict each other—so the false statement must be one of those two!"
    },
    {
      "id": "gfee2-076",
      "number": 76,
      "subtopic": "Network Theorems",
      "category": "Concept/Twist",
      "twistType": "Reciprocity Theorem Conditions",
      "sourceTag": "G-Forms · GF-EE-16 (GF-EE-16-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Network Theorems"
      ],
      "prompt": "The reciprocity theorem (swapping a single excitation source and response meter between two branches leaves the response-to-excitation ratio unchanged) is valid for a linear bilateral:",
      "choices": [
        "Both active and passive networks",
        "Active network only",
        "Passive network only",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "Reciprocity requires a linear, time-invariant, bilateral, **passive network** (containing no internal independent sources and no asymmetric dependent/active devices like transistors or op-amps) excited by a single movable source (Choice C). Active networks with internal sources or unilateral/asymmetric dependent sources generally violate reciprocity ($Z_{12} \\neq Z_{21}$), ruling out Choice B, Choice A, and Choice D.",
      "calculatorTip": "Reciprocity holds when the network matrix is symmetric ($Z_{ij} = Z_{ji}$): linear + bilateral + **passive** (single external excitation).",
      "trap": "Unlike Thevenin, Norton, and Superposition (which handle multi-source active linear networks), **Reciprocity** applies strictly to passive linear bilateral networks with a single excitation."
    },
    {
      "id": "gfee2-077",
      "number": 77,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Leakage Reactance Origin",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The series reactance (leakage reactance) of a transformer is determined primarily by its:",
      "choices": [
        "Permeability of the core material",
        "Common core flux",
        "Size of the core",
        "Leakage flux"
      ],
      "answerIndex": 3,
      "solution": "A transformer's equivalent series reactance ($X_1, X_2, X_{\\text{eq}}$) arises from **leakage flux**—the small fraction of flux that links only one winding and returns through air/oil rather than linking both windings (Choice D). Choice B (mutual core flux) transfers power and corresponds to the shunt magnetizing branch $X_m$, whose value depends on Choice C and Choice A, not the series leakage reactance.",
      "calculatorTip": "Mutual flux $\\Phi_m \\to$ voltage transformation & shunt $X_m$; **Leakage flux** $\\Phi_l \\to$ series leakage reactance $X_1, X_2$ (which governs voltage regulation and short-circuit current limit).",
      "trap": "Because leakage flux paths lie largely through non-magnetic oil/air, leakage reactance $X_{\\text{eq}}$ stays nearly linear even when the iron core nears saturation."
    },
    {
      "id": "gfee2-078",
      "number": 78,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer Working Principle",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The specific operating principle of a two-winding transformer is:",
      "choices": [
        "Static induction in a single coil",
        "Self-induction",
        "Mutual induction",
        "Dynamic induction"
      ],
      "answerIndex": 2,
      "solution": "A two-winding transformer transfers AC energy from primary to secondary through **mutual induction**—a changing current in the primary creates a changing mutual core flux that induces an EMF in the neighboring secondary coil (Choice C). Choice D requires mechanical motion of conductors/poles (like generators); Choice B and Choice A occur inside one isolated coil (like a choke/inductor) and cannot transfer power to a second isolated winding.",
      "calculatorTip": "Mutual induction is a specific branch of statically induced EMF involving **two magnetically coupled coils** sharing common flux.",
      "trap": "Do not pick self-induction—self-induction generates primary back EMF $E_1$, but power transfer to the secondary requires **mutual induction**."
    },
    {
      "id": "gfee2-079",
      "number": 79,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer Core Function",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "A power transformer is used primarily to change the level of:",
      "choices": [
        "Voltage",
        "Power factor",
        "Power",
        "Frequency"
      ],
      "answerIndex": 0,
      "solution": "A transformer steps AC **voltage** up or down ($V_1/V_2 = N_1/N_2$) while scaling current inversely ($I_2/I_1 = N_1/N_2$) (Choice A). Choice D never changes across a transformer ($f_1 = f_2$); Choice C stays essentially constant ($P_{\\text{out}} \\approx P_{\\text{in}}$ minus tiny losses); Choice B is governed by the connected load rather than transformed by the windings.",
      "calculatorTip": "Ideal transformer invariants: **frequency** ($f_1 = f_2$) and **apparent power** ($V_1 I_1 = V_2 I_2$).",
      "trap": "A step-up transformer increases **voltage** (and lowers current)—it never increases **power** or **frequency**!"
    },
    {
      "id": "gfee2-080",
      "number": 80,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Electromagnetic Power Transfer",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Electric power is transferred from the primary winding to the secondary winding in a two-winding transformer:",
      "choices": [
        "Electrically (by direct conduction)",
        "By a static magnetic field alone",
        "Electromagnetically",
        "Physically (mechanically)"
      ],
      "answerIndex": 2,
      "solution": "In a two-winding transformer, primary electrical energy creates a time-varying magnetic flux that induces an electric field/EMF in the secondary via Faraday's law—transferring power **electromagnetically** (Choice C) (energy flow in Maxwell's equations requires both $\\mathbf{E}$ and $\\mathbf{H}$ via the Poynting vector). Choice D fails because a transformer has no moving parts; Choice A fails because the two windings are electrically isolated; Choice B is incomplete because a static magnetic field transfers zero power ($d\\Phi/dt = 0$).",
      "calculatorTip": "Two-winding transformer = $100\\%$ **electromagnetic** transfer; autotransformer = partial electrical conduction ($V_L/V_H$) + partial electromagnetic induction ($1 - V_L/V_H$).",
      "trap": "A static magnet cannot transfer continuous power—time-varying **electromagnetic** induction is essential."
    },
    {
      "id": "gfee2-081",
      "number": 81,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer Operating Power Factor",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Under loaded conditions, a transformer operates:",
      "choices": [
        "Always at unity power factor",
        "Always at a power factor below a fixed limit",
        "At its own fixed internal power factor",
        "At a power factor depending on the power factor of the load"
      ],
      "answerIndex": 3,
      "solution": "Because load current dominates the tiny no-load exciting current, primary current mirrors secondary load current ($\\mathbf{I}_1 = \\mathbf{I}_0 + \\mathbf{I}_2'$), so a transformer operates **at a power factor depending on the power factor of the load** (Choice D). Choice A, Choice C, and Choice B wrongly treat the transformer as forcing its own fixed PF regardless of whether the load is resistive, inductive, or capacitive.",
      "calculatorTip": "That is why transformers are rated in **kVA** instead of kW—the manufacturer does not know what load PF the user will connect!",
      "trap": "At no load, a transformer has a low lagging PF ($\\approx 0.1\\text{–}0.3$), but once loaded, its PF tracks the **load's** power factor closely."
    },
    {
      "id": "gfee2-082",
      "number": 82,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Core Lamination Material",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Transformer core laminations are normally made from:",
      "choices": [
        "Low-carbon mild steel",
        "Silicon steel sheet",
        "Nickel-alloy steel stampings",
        "Chrome steel sheets"
      ],
      "answerIndex": 1,
      "solution": "Power and distribution transformer cores are stacked from thin **silicon steel sheets** (typically cold-rolled grain-oriented, CRGO steel with $\\sim 3\\text{–}4\\%$ silicon) (Choice B), which combine high magnetic permeability, narrow hysteresis loops, and high electrical resistivity to minimize core losses. Choice A has much higher hysteresis and eddy-current losses; Choice C (permalloy/mumetal) is reserved for specialty low-flux instrument/audio cores due to high cost and lower saturation flux; Choice D is used for permanent magnets/tools, not soft AC cores.",
      "calculatorTip": "Standard transformer core: **CRGO silicon steel**, laminated to $\\sim 0.30\\text{–}0.35\\text{ mm}$ thickness.",
      "trap": "Do not confuse permanent-magnet alloys (chrome/cobalt/alnico steel) with **soft** ferromagnetic silicon steel needed for AC transformer cores."
    },
    {
      "id": "gfee2-083",
      "number": 83,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Core Magnetic Properties",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The electrical steel used for transformer core construction is selected to have:",
      "choices": [
        "High permeability and high hysteresis loss",
        "High permeability and low hysteresis loss",
        "Low permeability and low hysteresis loss",
        "Low permeability and high hysteresis loss"
      ],
      "answerIndex": 1,
      "solution": "An efficient transformer core needs **high permeability** ($\\mu$) so magnetic reluctance $\\mathcal{R} = l/(\\mu A)$ and no-load magnetizing current stay tiny, and **low hysteresis loss** (a narrow $B$–$H$ loop) so continuous 24-hour core heating stays minimal (Choice B). Choice D and Choice C require excessive magnetizing current; Choice D and Choice A waste excessive energy as heat.",
      "calculatorTip": "Soft magnetic core checklist: **high $\\mu$**, **narrow $B$–$H$ loop (low hysteresis)**, **high resistivity $\\rho$ (low eddy loss)**, and **thin laminations**.",
      "trap": "High hysteresis (wide $B$–$H$ loop) is desirable only for **permanent magnets**, never for AC transformer cores."
    },
    {
      "id": "gfee2-084",
      "number": 84,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Dual Role of Silicon Steel",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Special silicon steel is used for transformer core laminations because:",
      "choices": [
        "Eddy-current losses alone are reduced",
        "Hysteresis losses alone are reduced",
        "Both hysteresis and eddy-current losses are reduced",
        "None of these"
      ],
      "answerIndex": 2,
      "solution": "Adding $\\sim 3\\text{–}4\\%$ silicon to electrical steel narrows the $B$–$H$ loop (cutting **hysteresis loss**) AND raises electrical resistivity $\\rho$ roughly $4\\times$ compared with plain iron (cutting **eddy-current loss** $P_e \\propto 1/\\rho$, further slashed by thin laminations)—so **both hysteresis and eddy-current losses are reduced** (Choice C). Choice B and Choice A each omit half of silicon's benefit; Choice D is false.",
      "calculatorTip": "Silicon steel hits both core losses at once: smaller Steinmetz coefficient $\\eta$ (hysteresis $\\downarrow$) + higher resistivity $\\rho$ (eddy currents $\\downarrow$).",
      "trap": "Remember both mechanisms—many students know laminations reduce eddy currents and silicon reduces hysteresis, forgetting that silicon's higher resistivity also directly reduces eddy currents!"
    },
    {
      "id": "gfee2-085",
      "number": 85,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Shared Circuit in a Transformer",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "What is common to the primary and secondary windings of a standard two-winding transformer?",
      "choices": [
        "Dielectric circuit",
        "Winding wire gauge",
        "Electric circuit",
        "Magnetic circuit"
      ],
      "answerIndex": 3,
      "solution": "In a standard two-winding transformer, primary and secondary windings are electrically insulated from each other and linked solely through a shared iron core—their **magnetic circuit** (Choice D). Choice C is separate (unlike an autotransformer); Choice B differs because the LV winding uses thicker wire for higher current while the HV winding uses thinner wire; Choice A is not the shared coupling path.",
      "calculatorTip": "Two-winding transformer: **two separate electric circuits**, **one common magnetic circuit**.",
      "trap": "Only an **autotransformer** shares part of its electric circuit between primary and secondary; a standard two-winding transformer shares only the **magnetic** circuit."
    },
    {
      "id": "gfee2-086",
      "number": 86,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Main Purpose of Iron Core",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The main function of the iron core in a power transformer is to:",
      "choices": [
        "Provide mechanical strength to the windings",
        "Decrease hysteresis loss",
        "Reduce eddy-current losses",
        "Decrease the reluctance of the magnetic path"
      ],
      "answerIndex": 3,
      "solution": "High-permeability iron provides a very low-reluctance path ($\\mathcal{R} = l/(\\mu A)$) linking the primary and secondary coils—its main function is to **decrease the reluctance of the magnetic path** (Choice D), ensuring tight flux coupling with tiny magnetizing current. By contrast, adding iron actually **introduces** hysteresis and eddy-current losses compared to an air core (making Choice B and Choice C false—laminating and silicon merely minimize the losses that iron introduces); Choice A is secondary.",
      "calculatorTip": "Air core = zero core loss but huge reluctance (weak coupling at $60\\text{ Hz}$); Iron core = **low reluctance** (tight coupling), then laminated silicon steel keeps the core losses tiny.",
      "trap": "Do not confuse why we **use an iron core** (to lower magnetic reluctance) with why we **laminate** the core (to reduce eddy currents)."
    },
    {
      "id": "gfee2-087",
      "number": 87,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Inter-Winding Insulation Resistance",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Preferably, the electrical resistance **between** the primary winding and the secondary winding of a two-winding transformer should be:",
      "choices": [
        "As low as possible",
        "Low for step-up and high for step-down",
        "As high as possible",
        "High for step-up and low for step-down"
      ],
      "answerIndex": 2,
      "solution": "The primary and secondary windings of a two-winding transformer must remain galvanically isolated for safety and proper voltage transformation, so the insulation resistance **between** them should be **as high as possible** (ideally $\\infty$, typically hundreds of megaohms on a Megger test) (Choice C). Choice A would indicate an insulation breakdown/short between HV and LV sides; Choice B and Choice D are wrong because isolation must be maximal regardless of step-up or step-down ratio.",
      "calculatorTip": "Careful distinction: resistance **along** each copper winding ($R_1, R_2$) should be **low**, whereas insulation resistance **between** primary and secondary should be **as high as possible** ($\\infty$)!",
      "trap": "Read the preposition **between**—winding wire resistance is low, but resistance **between** primary and secondary is **insulation resistance**, which must be huge!"
    },
    {
      "id": "gfee2-088",
      "number": 88,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Ideal Transformer Assumptions (NOT)",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Ideal transformer assumptions do **NOT** include:",
      "choices": [
        "Zero total reactance of the windings",
        "Zero resistance of the windings",
        "No saturation of the core",
        "No leakage flux"
      ],
      "answerIndex": 0,
      "solution": "An ideal transformer has **infinite** core permeability ($\\mu \\to \\infty$), which gives **infinite** magnetizing/self-inductive winding reactance ($X_m \\to \\infty$, keeping no-load current zero)—it does **NOT** assume **zero total reactance of the windings** (Choice A), because zero resistance plus zero reactance would short-circuit the AC supply! By contrast, zero winding resistance (Choice B), zero leakage flux / zero **leakage** reactance (Choice D), and linear non-saturating core (Choice C) are all standard ideal-transformer assumptions.",
      "calculatorTip": "Ideal transformer parameters: $R_1 = R_2 = 0$, leakage $X_{l1} = X_{l2} = 0$, core loss $R_c = \\infty$, and magnetizing reactance **$X_m = \\infty$** (never zero!).",
      "trap": "Do not confuse zero **leakage** reactance (already covered by 'no leakage flux') with zero **total/magnetizing** winding reactance—without inductive reactance, back EMF $E_1$ would vanish!"
    },
    {
      "id": "gfee2-089",
      "number": 89,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Typical Transformer Efficiency",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The full-load efficiency of a typical power or distribution transformer is normally in the range of:",
      "choices": [
        "$90\\%$ to $98\\%$",
        "$80\\%$ to $90\\%$",
        "$50\\%$ to $70\\%$",
        "$60\\%$ to $75\\%$"
      ],
      "answerIndex": 0,
      "solution": "Because transformers are static machines with zero friction or windage losses and low silicon-steel core and copper losses, their full-load efficiency is exceptionally high—normally **$90\\%$ to $98\\%$** (and up to $99\\%$+ for huge grid power transformers) (Choice A). Choice C, Choice D, and Choice B are far too low for normal power/distribution transformers (more typical of small rotating motors or thermal engines).",
      "calculatorTip": "Transformers are among the highest-efficiency machines in engineering: typically $95\\%\\text{–}99\\%$ at full load.",
      "trap": "If a transformer efficiency calculation ever produces $65\\%$ or $80\\%$, recheck your watt vs. kilowatt unit conversions—real power transformers sit in the $90\\%\\text{–}99\\%$ band!"
    },
    {
      "id": "gfee2-090",
      "number": 90,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "LV vs HV Winding Resistance",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The actual ohmic resistance of the low-voltage (LV) winding of a transformer:",
      "choices": [
        "May be greater or less than the HV winding regardless of turns ratio",
        "Is less than the resistance of its high-voltage winding",
        "Is equal to the resistance of its high-voltage winding",
        "Is greater than the resistance of its high-voltage winding"
      ],
      "answerIndex": 1,
      "solution": "The LV winding has fewer turns (shorter wire length $L$) and carries higher current (larger cross-sectional area $A$), so by $R = \\rho L/A$ its actual ohmic resistance **is less than the resistance of the high-voltage winding** (Choice B)—roughly scaled by $R_{\\text{LV}} \\approx R_{\\text{HV}}/a^2$ so both sides share comparable copper losses ($I_1^2 R_1 \\approx I_2^2 R_2$). Choice C holds only in a $1:1$ unit; Choice D and Choice A contradict physical winding scaling.",
      "calculatorTip": "Remember impedance reflection: $R_{\\text{HV}} \\approx a^2 R_{\\text{LV}}$ (for equal copper loss distribution), so the HV side always has much higher actual Ohms, while **per-unit $\\%R$** is equal on both sides!",
      "trap": "Higher voltage = more turns of **thinner** wire = **higher** ohmic resistance; lower voltage = fewer turns of **thicker** wire = **lower** ohmic resistance."
    },
    {
      "id": "gfee2-091",
      "number": 91,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Lamination Thickness vs Eddy Loss",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Eddy-current losses in a transformer core are reduced by:",
      "choices": [
        "Decreasing the air gap in the magnetic circuit",
        "Increasing the thickness of the laminations",
        "Using higher-gauge (thinner) wire for the windings",
        "Decreasing the thickness of the laminations"
      ],
      "answerIndex": 3,
      "solution": "Eddy-current power loss obeys $P_e = K_e B_m^2 f^2 t^2 V$, where $t$ is lamination thickness—so **decreasing the thickness of the laminations** (Choice D) cuts eddy-current paths and slashes $P_e$ quadratically (halving $t$ cuts $P_e$ to $1/4$). Choice B increases $P_e$ quadratically; Choice C increases winding **copper** loss $I^2R$ rather than cutting core eddy loss; Choice A lowers reluctance/magnetizing current, not eddy loss.",
      "calculatorTip": "Eddy loss scales with **$t^2$**: halving lamination thickness reduces eddy-current loss by $75\\%$ (to $1/4$).",
      "trap": "Do not confuse core **eddy-current** loss (reduced by thinner insulated laminations and higher steel resistivity) with winding **copper** loss (reduced by thicker wire)."
    },
    {
      "id": "gfee2-092",
      "number": 92,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Lamination Insulation Coating",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Eddy-current losses in a transformer core are minimized by laminating the steel sheets, with adjacent laminations insulated from each other by:",
      "choices": [
        "Thin sheets of mica",
        "A light coat of core-plate varnish (or thin oxide/phosphate film)",
        "Thick paper insulation",
        "Any one of the above"
      ],
      "answerIndex": 1,
      "solution": "To keep the core stacking factor high ($0.90\\text{–}0.95$) while electrically breaking inter-sheet eddy paths, silicon-steel laminations are insulated with **a light coat of core-plate varnish** (or thin inorganic phosphate/oxide coating) (Choice B). Choice A (mica) and Choice C (thick paper) would waste valuable core cross-section, drastically cut stacking factor, and fail thermally/mechanically in hot oil—ruling out Choice D as well.",
      "calculatorTip": "Inter-lamination voltages are tiny (millivolts), so a micron-thin varnish/oxide coat blocks eddy currents while keeping core iron fill above $90\\%$.",
      "trap": "Thick paper or mica belongs in high-voltage turn/layer/slot insulation—never between individual core laminations where iron cross-section must stay maximized."
    },
    {
      "id": "gfee2-093",
      "number": 93,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer EMF Equation Factors",
      "sourceTag": "G-Forms · GF-EE-17 (GF-EE-17-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The RMS induced EMF in a transformer secondary winding ($E_2$) depends upon:",
      "choices": [
        "Frequency of the supply only",
        "Maximum core flux and frequency only",
        "Number of turns in the secondary only",
        "Frequency, maximum core flux, and number of turns in the secondary"
      ],
      "answerIndex": 3,
      "solution": "By the transformer EMF equation $E_2 = 4.44\\,f N_2 \\Phi_m$, the secondary induced EMF is directly proportional to **frequency ($f$), maximum core flux ($\\Phi_m$), and number of secondary turns ($N_2$)** (Choice D). Choice B, Choice A, and Choice C each omit one or two of the three required factors.",
      "calculatorTip": "Memorize $E = 4.44\\,f N \\Phi_m = 4.44\\,f N B_m A_c$, where $\\Phi_m$ is **peak** flux in Webers (not RMS!).",
      "trap": "Missing any single factor in $4.44 f N \\Phi_m$ leaves the EMF incomplete—all three ($f$, $\\Phi_m$, $N_2$) directly scale $E_2$."
    },
    {
      "id": "gfee2-094",
      "number": 94,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Lenz's Law in Transformers",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "At every instant, the direction of secondary current in a transformer is such as to oppose the change in magnetic flux that produces it. This follows:",
      "choices": [
        "Lenz's law",
        "Coulomb's law",
        "Joule's law",
        "Faraday's law"
      ],
      "answerIndex": 0,
      "solution": "**Lenz's law** (the minus sign in $e = -N\\,d\\Phi/dt$) states that any induced current flows in a direction whose own magnetic field **opposes** the flux change producing it, enforcing conservation of energy (Choice A). Choice D gives the **magnitude** of induced EMF ($|e| = N|d\\Phi/dt|$); Choice C governs resistive heating ($I^2Rt$); Choice B gives electrostatic force between point charges.",
      "calculatorTip": "Faraday = **magnitude** ($N\\,d\\Phi/dt$); **Lenz** = **direction / opposition** (the minus sign).",
      "trap": "Whenever a question asks specifically about the **direction** or **opposing** nature of induced EMF/current, pick **Lenz's law** rather than Faraday's law."
    },
    {
      "id": "gfee2-095",
      "number": 95,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Constant Mutual Core Flux",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Under constant rated supply voltage and frequency, the magnitude of mutual core flux ($\\Phi_m$) in a power transformer is practically:",
      "choices": [
        "High at light loads and low at heavy loads",
        "Low at light loads and high at heavy loads",
        "The same at all load levels",
        "Variable at light loads and constant at heavy loads"
      ],
      "answerIndex": 2,
      "solution": "Because $V_1 \\approx E_1 = 4.44\\,f N_1 \\Phi_m$, holding $V_1$ and $f$ constant locks $\\Phi_m \\approx V_1 / (4.44 f N_1)$ practically **the same at all load levels** (Choice C)—whenever secondary load current $I_2$ tries to demagnetize the core, the primary instantaneously draws an exact counter-balancing load current $I_1' = (N_2/N_1)I_2$ to restore mutual flux! Choice B, Choice A, and Choice D all contradict this constant-flux self-balancing action (that is also why core loss $P_c$ is constant from no load to full load).",
      "calculatorTip": "Constant $V_1$ and $f$ $\\implies$ constant $\\Phi_m$ ($\\pm 1\\text{–}2\\%$ tiny drop from $I_1 Z_1$) $\\implies$ constant core loss $P_c$ at all loads!",
      "trap": "Many students mistakenly think heavier load means bigger core flux—in reality, load current cancels its own MMF ($N_1 I_1' = N_2 I_2$), leaving mutual core flux nearly unchanged!"
    },
    {
      "id": "gfee2-096",
      "number": 96,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Cross-Over Winding Application",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In transformer winding construction, cross-over coils are typically used for the:",
      "choices": [
        "Low-voltage winding of small-rating transformers",
        "High-voltage winding of large-rating transformers",
        "Low-voltage winding of large-rating transformers",
        "High-voltage winding of small-rating transformers"
      ],
      "answerIndex": 3,
      "solution": "**Cross-over windings** use small-gauge round insulated copper wire wound in multi-layer coil blocks connected in series, specifically suited for the **high-voltage winding of small-rating transformers** (where HV current is small, typically $\\le 20\\text{ A}$) (Choice D). By contrast, large HV windings use continuous **disc** coils (Choice B), while LV high-current windings use cylindrical or **helical** coils (Choice A, Choice C).",
      "calculatorTip": "Winding guide (Sawhney): **Cross-over** = small HV; **Continuous disc** = large HV; **Helical/cylindrical** = LV high current.",
      "trap": "Do not mix up cross-over coils (small HV ratings, thin round wire) with continuous disc coils (large HV power transformers, rectangular strip)."
    },
    {
      "id": "gfee2-097",
      "number": 97,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "No-Load Primary Voltage Balance",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In an ideal transformer at no load, the applied primary voltage $V_1$ is balanced directly by:",
      "choices": [
        "The secondary induced EMF",
        "The primary induced EMF",
        "The drop across winding resistances and leakage reactances",
        "The secondary terminal voltage"
      ],
      "answerIndex": 1,
      "solution": "In an ideal transformer ($R_1 = 0, X_{l1} = 0$), KVL around the primary loop gives $\\mathbf{V}_1 + \\mathbf{E}_1 = 0$ (so $V_1 = E_1$ in magnitude)—meaning applied primary voltage is balanced solely by **the primary induced EMF** (Choice B). Choice C is zero in an ideal transformer; Choice D and Choice A exist in the electrically separate secondary circuit and can be a completely different voltage magnitude ($V_2 = V_1/a$).",
      "calculatorTip": "This exact balance ($V_1 = E_1 = 4.44 f N_1 \\Phi_m$) is why DC ($f = 0 \\implies E_1 = 0$) leaves nothing to oppose $V_1$ and burns out the primary!",
      "trap": "Never say $V_1$ is balanced by $E_2$—in a $13{,}800/240\\text{ V}$ transformer, $240\\text{ V}$ cannot balance $13{,}800\\text{ V}$; it is primary back EMF $E_1$ that balances $V_1$."
    },
    {
      "id": "gfee2-098",
      "number": 98,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer Nameplate Rating Unit",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Transformers are rated in:",
      "choices": [
        "kVA",
        "kV",
        "kW",
        "kWh"
      ],
      "answerIndex": 0,
      "solution": "A transformer's thermal limit depends on iron loss (determined by voltage $V$) and copper loss (determined by current $I$), so total heating depends on the product $VI$—apparent power in **kVA** (Choice A), independent of the unknown load power factor. Choice C (kW) depends on load PF; Choice B specifies voltage class only; Choice D (kWh) is energy, not power capacity.",
      "calculatorTip": "Rated primary and secondary currents come straight from kVA: $I_1 = S/V_1$ and $I_2 = S/V_2$ (1-phase) or $S/(\\sqrt{3}V_L)$ (3-phase).",
      "trap": "Remember the thermal reason behind **kVA** rating: copper loss ($I^2R$) depends on total RMS current $I$, not on $\\cos\\theta$!"
    },
    {
      "id": "gfee2-099",
      "number": 99,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Combined Turns & Voltage Scaling",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In an ideal transformer, if the number of secondary turns $N_2$ is doubled while the primary applied voltage $V_1$ is simultaneously reduced by half (with $N_1$ unchanged), the secondary voltage $V_2$ will:",
      "choices": [
        "Not change",
        "Be halved",
        "Be reduced to a quarter",
        "Be four times as high"
      ],
      "answerIndex": 0,
      "solution": "By the ideal turns-ratio equation $V_2 = V_1(N_2 / N_1)$. Replacing $V_1 \\to \\frac{1}{2}V_1$ and $N_2 \\to 2N_2$ gives $V_2' = \\left(\\frac{1}{2}V_1\\right)\\frac{2N_2}{N_1} = V_1\\frac{N_2}{N_1} = V_2$, so secondary voltage will **not change** (Choice A). Choice B ignores doubling $N_2$; Choice D multiplies by $2$ twice instead of multiplying $2 \\times \\frac{1}{2}$; Choice C divides by $2$ twice.",
      "calculatorTip": "Quick ratio check: $V_2'/V_2 = (V_1'/V_1)(N_2'/N_2) = (0.5)(2.0) = 1.0$.",
      "trap": "Write both scaling factors explicitly as a product before deciding—halving $V_1$ cuts volts-per-turn in half, and doubling $N_2$ exactly restores $V_2$!"
    },
    {
      "id": "gfee2-100",
      "number": 100,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Power Transformer Cooling Method",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Which is the most common cooling method used for medium and large power transformers?",
      "choices": [
        "Natural air cooling only",
        "Air-blast cooling",
        "Oil cooling",
        "Dry air cooling"
      ],
      "answerIndex": 2,
      "solution": "Medium and large power transformers are immersed in mineral insulating oil using **oil cooling** (ONAN, ONAF, OFAF, or OFWF) (Choice C), because liquid oil conducts heat far more effectively than air while simultaneously boosting winding-to-tank dielectric strength. Choice D, Choice B, and Choice A (dry-type cooling) are restricted mainly to small or indoor low/medium-voltage distribution units.",
      "calculatorTip": "IEC cooling codes for oil units: **ONAN** (Oil Natural Air Natural), **ONAF** (adding fans), **OFAF** (oil pumps + fans).",
      "trap": "Do not confuse dry-type indoor building transformers (air-cooled for fire safety) with utility **power transformers** (almost universally oil-immersed)."
    },
    {
      "id": "gfee2-101",
      "number": 101,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Physical Effect of Eddy Currents",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Which of the following is a **correct** statement about eddy currents?",
      "choices": [
        "Eddy currents heat up conducting metal parts.",
        "Eddy currents are the mechanism used in electric arc welding.",
        "Eddy currents never oppose mechanical movement.",
        "Eddy currents improve the efficiency of an electric motor."
      ],
      "answerIndex": 0,
      "solution": "Eddy currents are circulating currents induced inside bulk conductors by changing magnetic flux; flowing through the metal's electrical resistance, they generate $I^2 R$ Joule heat and **heat up conducting metal parts** (Choice A) (a loss in transformer cores, or deliberately harnessed in induction furnaces!). Choice D is false because eddy losses **reduce** efficiency; Choice C is false because by Lenz's law eddy currents strongly oppose motion (eddy-current braking/damping); Choice B is false because arc welding relies on a high-current electric plasma arc, not eddy currents.",
      "calculatorTip": "Two real effects of eddy currents: (1) **$I^2R$ heating** (core loss / induction heating), and (2) **Lenz drag force** (magnetic braking & PMMC/energy-meter damping).",
      "trap": "Never confuse **induction heating** (uses eddy currents) with **arc welding** (uses ionized plasma arc)."
    },
    {
      "id": "gfee2-102",
      "number": 102,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Autotransformer Defining Feature",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Which of the following statements is **true** about an autotransformer?",
      "choices": [
        "It can only step down voltage.",
        "It is always preferred over a two-winding transformer for high-ratio power transformation.",
        "It has only one continuous winding (partly common to primary and secondary).",
        "It always has two electrically separate windings that never touch."
      ],
      "answerIndex": 2,
      "solution": "By definition, an **autotransformer has only one winding** with a tap (or sliding contact), so a common section carries the difference of primary and secondary currents (Choice C). Choice D describes a two-winding isolation transformer; Choice A is false because autotransformers can step voltage either up or down; Choice B is false because copper savings ($V_L/V_H$) shrink at large step ratios and the lack of electrical isolation poses a severe HV-to-LV fault hazard.",
      "calculatorTip": "Autotransformer sweet spot: voltage ratio close to $1:1$ (e.g., $V_L/V_H \\ge 0.5$) where electrical isolation is not required.",
      "trap": "Because primary and secondary share a single winding, an open fault in the common section puts full primary high voltage directly onto the secondary load!"
    },
    {
      "id": "gfee2-103",
      "number": 103,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Flux Density vs Weight per kVA",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In transformer core design, operating at a higher permissible flux density $B_m$ (within linear steel limits):",
      "choices": [
        "Decreases the weight per kVA",
        "Increases the weight per kVA",
        "Decreases the weight per kW only",
        "Increases the weight per kW only"
      ],
      "answerIndex": 0,
      "solution": "From $E = 4.44 f N B_m A_c$, increasing core flux density $B_m$ allows a smaller core cross-sectional area $A_c$ (and shorter mean turn length of copper) for the same voltage and kVA rating, which **decreases the weight per kVA** (Choice A). Choice B reverses the inverse relation $A_c \\propto 1/B_m$; Choice D and Choice C wrongly use kW instead of the standard transformer capacity basis kVA.",
      "calculatorTip": "Higher $B_m$ or higher $f$ $\\implies$ smaller core area $A_c$ $\\implies$ lighter, cheaper transformer per kVA (bounded by saturation and core-loss heating!).",
      "trap": "Transformers are sized by **kVA**, not kW—always match transformer weight/cost scaling metrics to kVA."
    },
    {
      "id": "gfee2-104",
      "number": 104,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer vs Motor Efficiency",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "How does the efficiency of a transformer compare with that of an electrical motor of the same power rating?",
      "choices": [
        "About the same",
        "Much smaller",
        "Somewhat smaller",
        "Much higher"
      ],
      "answerIndex": 3,
      "solution": "A transformer is a completely static electromagnetic device with zero bearing friction, zero windage loss, and no air-gap magnetizing penalty, so its efficiency ($95\\%\\text{–}99\\%$) is **much higher** than that of a rotating electrical motor of the same power rating (typically $80\\%\\text{–}93\\%$) (Choice D). Choice B, Choice C, and Choice A underestimate the extra rotational, rotor-slip, and stray losses present in motors.",
      "calculatorTip": "No moving parts = zero mechanical friction/windage losses $\\implies$ transformers consistently out-perform rotating machines in efficiency.",
      "trap": "Even a very large high-efficiency motor ($93\\%\\text{–}95\\%$) still trails an equivalently rated power transformer ($98\\%\\text{–}99.5\\%$)."
    },
    {
      "id": "gfee2-105",
      "number": 105,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Dual Role of Transformer Oil",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The mineral insulating oil inside a power transformer tank provides:",
      "choices": [
        "Insulation, cooling, and lubrication",
        "Insulation and cooling",
        "Cooling and lubrication",
        "Insulation and lubrication"
      ],
      "answerIndex": 1,
      "solution": "Transformer oil serves two essential roles: high dielectric **insulation** (impregnating paper insulation and preventing internal flashover) and convective **cooling** (carrying heat from the core and coils out to the tank fins/radiators) (Choice B). Because a transformer has no continuously rotating bearings or gears needing oil lubrication, Choice C, Choice D, and Choice A are all wrong.",
      "calculatorTip": "Transformer oil = **Insulation + Cooling** (zero lubrication role because a transformer is static!).",
      "trap": "Watch out for 'all-inclusive' distractors like Choice A—transformers have no spinning shaft, so 'lubrication' immediately disqualifies any choice containing it!"
    },
    {
      "id": "gfee2-106",
      "number": 106,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Autotransformer Typical Application",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Which of the following is a typical practical application of an autotransformer?",
      "choices": [
        "Toy transformer",
        "Control isolation transformer",
        "Variable AC transformer (Variac)",
        "Isolating transformer"
      ],
      "answerIndex": 2,
      "solution": "A **variable transformer (Variac)** uses a carbon brush sliding smoothly across the exposed turns of a single tapped winding to dial AC output continuously from $0$ to $100\\%+$ of input voltage—the classic application of an autotransformer (Choice C). Choice A, Choice B, and Choice D all strictly require galvanic electrical isolation between primary and secondary for safety, which an autotransformer cannot provide.",
      "calculatorTip": "Classic autotransformer uses: **Variac** (lab variable voltage), **reduced-voltage induction motor starters**, and **small-ratio HV grid tie banks** (e.g., $230/115\\text{ kV}$).",
      "trap": "Never use an autotransformer for toys, medical gear, or isolation—its shared primary-secondary copper path offers **zero electrical isolation**."
    },
    {
      "id": "gfee2-107",
      "number": 107,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Volts-Per-Turn Invariance",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In any two-winding transformer, the induced EMF per turn ($E/N$) in the primary and secondary windings is:",
      "choices": [
        "Always in the ratio of $k$",
        "Always the same",
        "Only sometimes the same",
        "Always different"
      ],
      "answerIndex": 1,
      "solution": "Both windings link the exact same mutual alternating core flux $\\Phi_m$ at the same frequency $f$, so $E_1 / N_1 = 4.44\\,f\\Phi_m = E_2 / N_2$—the induced voltage per turn is **always the same** in both primary and secondary (Choice B). Choice D, Choice A, and Choice C contradict Faraday's law applied to a common core flux.",
      "calculatorTip": "Volts-per-turn shortcut: $e_t = E_1/N_1 = E_2/N_2 = 4.44 f \\Phi_m$. Knowing $e_t$ gives $N_1 = E_1/e_t$ and $N_2 = E_2/e_t$ instantly!",
      "trap": "Total winding voltages ($E_1, E_2$) differ by the turns ratio, while **volts per single turn** ($E/N$) is identical on every coil sharing that core."
    },
    {
      "id": "gfee2-108",
      "number": 108,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Fractional-Load Copper Loss Scaling",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The full-load copper loss in a transformer is $400\\text{ W}$. At half load ($x = 0.5$), the copper loss will be:",
      "choices": [
        "$50\\text{ W}$",
        "$100\\text{ W}$",
        "$400\\text{ W}$",
        "$200\\text{ W}$"
      ],
      "answerIndex": 1,
      "solution": "Copper loss scales with the **square** of load fraction ($P_{\\text{cu}}(x) = x^2 P_{\\text{cu,fl}}$) because $P_{\\text{cu}} = I^2 R$. At half load ($x = 0.5$), $P_{\\text{cu}} = (0.5)^2 (400) = 0.25 \\times 400 = \\mathbf{100\\text{ W}}$ (Choice B). Choice D forgets to square $0.5$ (linear scaling); Choice C treats copper loss as constant like core loss; Choice A divides by $8$ instead of $4$.",
      "calculatorTip": "Key `0.5^2 * 400 = 100 W`. Remember: copper loss varies as **$x^2$**, while iron/core loss stays **$100\\%$ constant**.",
      "trap": "Cutting load in half cuts copper loss to **one-quarter ($1/4$)**, never one-half ($1/2$)!"
    },
    {
      "id": "gfee2-109",
      "number": 109,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Maximum Efficiency Loss Balance",
      "sourceTag": "G-Forms · GF-EE-18 (GF-EE-18-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "A transformer is operating at its maximum efficiency. If its constant iron (core) loss is $500\\text{ W}$, its copper loss at that load will be:",
      "choices": [
        "$350\\text{ W}$",
        "$250\\text{ W}$",
        "$300\\text{ W}$",
        "$500\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "Maximum efficiency in a transformer (as well as DC machines) occurs precisely when variable copper loss equals constant iron loss: $P_{\\text{cu}} = P_c = \\mathbf{500\\text{ W}}$ (Choice D). Choice C, Choice B, and Choice A all violate the equality condition $x^2 P_{\\text{cu,fl}} = P_c$ obtained by setting $d\\eta/dx = 0$.",
      "calculatorTip": "At max $\\eta$: $P_{\\text{cu}} = P_c$, so total losses equal $2 P_c$ (here $1{,}000\\text{ W}$).",
      "trap": "Notice the question asks for copper loss **at the maximum-efficiency load** ($= P_c = 500\\text{ W}$), not at full load!"
    },
    {
      "id": "gfee2-110",
      "number": 110,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Power vs Distribution Design Point",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Substation **power transformers** (which are switched into service near rated load) are designed to achieve maximum efficiency at:",
      "choices": [
        "No load",
        "Half load",
        "Near full load",
        "Slightly more than full load"
      ],
      "answerIndex": 2,
      "solution": "Generating-station and substation **power transformers** can be switched out during light-load periods, so they normally run heavily loaded and are designed for maximum efficiency **near full load** ($75\\%\\text{–}100\\%$ load, with $P_c \\approx P_{\\text{cu,fl}}$) (Choice C). Choice B (half load, $\\sim 50\\%$) is the design point for **distribution** transformers energized 24/7; Choice A has $0\\%$ efficiency; Choice D would overheat continuously.",
      "calculatorTip": "Contrast the two classic designs: **Power transformer** $\\to \\eta_{\\max}$ **near full load**; **Distribution transformer** $\\to \\eta_{\\max}$ around **half load** ($\\sim 50\\%$).",
      "trap": "Read the very first word—**Power** transformer (near full load) vs. **Distribution** transformer (around $50\\%$ load)!"
    },
    {
      "id": "gfee2-111",
      "number": 111,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Passive Transformer vs Active Amplifier",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "As compared to an electronic amplifier, a passive transformer **cannot**:",
      "choices": [
        "Decrease output current",
        "Increase output current",
        "Increase output voltage",
        "Increase output power"
      ],
      "answerIndex": 3,
      "solution": "A transformer has no external energy supply and obeys conservation of energy ($P_{\\text{out}} = \\eta P_{\\text{in}} \\le P_{\\text{in}}$), so unlike an active amplifier (which draws power from a DC rail to deliver power gain), a transformer **cannot increase output power** (Choice D). A step-down transformer readily increases current (Choice B), and a step-up transformer increases voltage (Choice C) while decreasing current (Choice A).",
      "calculatorTip": "Step-up: $V\\uparrow, I\\downarrow$; Step-down: $V\\downarrow, I\\uparrow$; in **every** passive transformer, $P_{\\text{out}} \\le P_{\\text{in}}$!",
      "trap": "Voltage gain or current gain alone is **not** power gain—whenever a transformer boosts $V$, it cuts $I$ by the exact same factor so $VI$ never increases."
    },
    {
      "id": "gfee2-112",
      "number": 112,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "All-Day Efficiency Optimization",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Pole/feeder distribution transformers achieve high all-day (24-hour energy) efficiency primarily through:",
      "choices": [
        "Low full-load copper loss",
        "Equal full-load copper and iron losses",
        "Zero load losses",
        "Low iron (core) loss"
      ],
      "answerIndex": 3,
      "solution": "Because a distribution transformer's primary stays energized 24 hours a day even during light-load or no-load nighttime hours, iron loss accumulates continuously as $24 P_c$ while copper loss drops quadratically ($x^2 P_{\\text{cu,fl}}$). Designers therefore prioritize **low iron (core) loss** (Choice D) (typically setting $P_c \\approx \\frac{1}{4} P_{\\text{cu,fl}}$ so $\\eta_{\\max}$ sits near $50\\%$ load). Choice A and Choice B describe power-transformer design priorities; Choice C is physically impossible.",
      "calculatorTip": "In $\\eta_{\\text{all-day}} = \\frac{E_{\\text{out}}}{E_{\\text{out}} + 24 P_c + \\sum x_i^2 P_{\\text{cu,fl}} t_i}$, the $24 P_c$ term dominates light-load cycles.",
      "trap": "Never forget that core loss ticks for all **24 hours** regardless of load—that is the sole engineering reason distribution transformers minimize iron loss first."
    },
    {
      "id": "gfee2-113",
      "number": 113,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Silica-Gel Breather Function",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In an oil-immersed power transformer, the purpose of the breather is to:",
      "choices": [
        "Extract moisture from incoming air",
        "Provide electrical insulation to the windings",
        "Provide cooling directly to the windings",
        "Pump insulating oil from the conservator"
      ],
      "answerIndex": 0,
      "solution": "As transformer oil heats up and cools down with load swings, the conservator tank breathes air out and back in; the **breather** (filled with hygroscopic silica gel) **extracts moisture from incoming air** (Choice A) so water cannot contaminate the oil and ruin its dielectric breakdown strength. Choice D is false (the conservator holds expansion oil by gravity); Choice C and Choice B are performed by the insulating oil and radiator tubes.",
      "calculatorTip": "Silica gel color indicator in classic breathers: **blue/orange** = dry/active; **pink/clear** = moisture-saturated (replace or reactivate!).",
      "trap": "Do not confuse the **conservator** (oil expansion reservoir), the **Buchholz relay** (gas/oil-surge internal fault detector), and the **breather** (moisture trap)."
    },
    {
      "id": "gfee2-114",
      "number": 114,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Parallel Transformer Load Sharing",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Two transformers of equal voltage ratio operating in parallel share the total load according to their:",
      "choices": [
        "Efficiency",
        "Leakage reactance alone",
        "Magnetizing current",
        "Per-unit impedance"
      ],
      "answerIndex": 3,
      "solution": "For equal-ratio parallel transformers, load sharing obeys $S_1/S_2 = (S_{r1}/Z_{\\text{pu},1}) / (S_{r2}/Z_{\\text{pu},2})$—so they share kVA inversely according to their **per-unit impedance** (Choice D) (equal $\\%Z$ lets both units reach $100\\%$ of their respective kVA ratings simultaneously!). Choice C and Choice A do not control load division; Choice B omits winding resistance $R_{\\text{eq}}$ (the full complex impedance $\\mathbf{Z}_{\\text{pu}}$ governs sharing).",
      "calculatorTip": "Equal-kVA parallel rule: the transformer with the **lower $\\%Z$** grabs the **larger share** of the load and overloads first!",
      "trap": "Two parallel transformers with identical kVA and voltage ratios still will NOT share load $50/50$ if their **per-unit impedances ($\\%Z$)** differ!"
    },
    {
      "id": "gfee2-115",
      "number": 115,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Concentric Winding Placement",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In a concentric core-type power transformer, which winding is normally placed nearer to the iron core?",
      "choices": [
        "Either the H.V. or L.V. winding at random",
        "The H.V. winding",
        "The L.V. winding",
        "Only an alternating sandwich of both windings"
      ],
      "answerIndex": 2,
      "solution": "The **L.V. winding** is placed directly next to the grounded iron core limb (Choice C) (with the H.V. winding wrapped concentrically outside it) because insulating the L.V. winding from the grounded core requires far less clearance and insulation thickness than insulating the H.V. winding from the core, while keeping H.V. leads and tap changers easily accessible on the outside. Choice B wastes insulation space; Choice A is bad practice; Choice D (sandwich coils) is typical of **shell-type**, not concentric core-type construction.",
      "calculatorTip": "Core-type concentric layout (inside $\\to$ out): **Grounded Core $\\to$ LV winding $\\to$ Main insulation $\\to$ HV winding (+ taps)**.",
      "trap": "Placing LV next to the core cuts required main-insulation barriers in half (only one HV barrier is needed between LV and HV, instead of two HV barriers!)."
    },
    {
      "id": "gfee2-116",
      "number": 116,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Effect of Raising Core Flux Density",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "If we design a transformer for a higher core flux density $B_m$ (at fixed voltage, frequency, and kVA):",
      "choices": [
        "The physical size of the transformer will reduce",
        "Wave-shape distortion from saturation will reduce",
        "Hysteresis and eddy-current losses per kg will reduce",
        "None of the above is true"
      ],
      "answerIndex": 0,
      "solution": "From $E = 4.44 f N B_m A_c$, increasing permissible $B_m$ reduces the required core cross-sectional area $A_c$, so **the physical size of the transformer will reduce** (Choice A). By contrast, pushing $B_m$ higher drives the steel closer to magnetic saturation—which **increases** harmonic distortion (ruling out Choice B) and **increases** specific hysteresis ($\\propto B_m^{1.6}$) and eddy-current ($\\propto B_m^2$) losses (ruling out Choice C, and hence Choice D).",
      "calculatorTip": "Design trade-off: higher $B_m \\implies$ smaller/cheaper core, **but** higher core losses per kg and stronger third-harmonic magnetizing distortion.",
      "trap": "Never think higher flux density lowers core losses—both $P_h$ and $P_e$ climb sharply with $B_m$!"
    },
    {
      "id": "gfee2-117",
      "number": 117,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Transformer Oil Purity Standards",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Good-quality insulating transformer oil should be completely free from:",
      "choices": [
        "Alkalies",
        "Moisture",
        "Sulfur",
        "All of the above"
      ],
      "answerIndex": 3,
      "solution": "Mineral insulating oil must be free of **all of the above** (Choice D): **moisture** (Choice B) drastically collapses dielectric breakdown strength (even tens of ppm of water can trigger flashover); corrosive **sulfur** (Choice C) reacts with copper windings to form conductive copper sulfide ($\\text{Cu}_2\\text{S}$); and **alkalies** (as well as acids, Choice A) accelerate oil sludging and degrade cellulose paper insulation.",
      "calculatorTip": "IEC 60296 / ASTM D3487 oil health checks: high dielectric breakdown voltage (BDV $> 30\\text{–}60\\text{ kV}$), low moisture (ppm), zero corrosive sulfur, and neutral acidity/alkalinity.",
      "trap": "Moisture is the most famous oil contaminant, so students often stop at Choice B—check whether corrosive sulfur and alkalies are also prohibited!"
    },
    {
      "id": "gfee2-118",
      "number": 118,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Why OC Power Equals Core Loss",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "In the open-circuit (no-load) test of a transformer, the no-load primary power input is practically equal to the iron (core) losses because:",
      "choices": [
        "The secondary current is small (nonzero)",
        "Both primary and secondary currents are small (nonzero)",
        "The no-load primary current is very small",
        "No-load input power is never equal to iron losses"
      ],
      "answerIndex": 2,
      "solution": "With the secondary left **open-circuited**, secondary current is identically **zero** ($I_2 = 0$, zero secondary copper loss), and **the no-load primary current $I_0$ is very small** ($\\sim 2\\%\\text{–}5\\%$ of rated), making primary copper loss $I_0^2 R_1$ negligible ($\\sim 0.04\\%\\text{–}0.25\\%$ of full-load copper loss) (Choice C). Choice A and Choice B inaccurately treat secondary current as merely 'small' rather than zero; Choice D contradicts the fundamental basis of the OC test.",
      "calculatorTip": "At $I_0 = 0.03\\,I_{\\text{fl}}$, primary copper loss is $(0.03)^2 = 0.0009$ ($0.09\\%$) of full-load copper loss—so $P_{\\text{oc}} \\approx P_{\\text{core}}$ cleanly!",
      "trap": "Remember: in the OC test, $I_2$ is **strictly zero** (open circuit), while $I_0$ is tiny—so $I_0^2 R_1$ is negligible and $P_{\\text{oc}}$ measures core loss directly."
    },
    {
      "id": "gfee2-119",
      "number": 119,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Mechanism of Energy Transfer",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "The transfer of electrical energy from the primary winding to the secondary winding of a transformer takes place because of:",
      "choices": [
        "The difference in the number of turns between primary and secondary",
        "Any changing currents in two independent coils",
        "The mutual magnetic flux linkage between the two windings",
        "None of these"
      ],
      "answerIndex": 2,
      "solution": "Power moves from primary to secondary strictly through **the alternating mutual magnetic flux linkage between the two windings** (Choice C). Choice A is false because a $1:1$ isolation transformer ($N_1 = N_2$, zero turn difference) still transfers $100\\%$ of its rated power; Choice B fails because changing currents in two uncoupled coils with zero shared flux transfer no energy between them; Choice D is false.",
      "calculatorTip": "Turns ratio $N_1/N_2$ sets the **voltage/current scaling**; shared **mutual flux linkage** is what actually transfers the **energy**.",
      "trap": "Test Choice A with a $1:1$ isolation transformer: $N_1 - N_2 = 0$, yet full energy transfers smoothly across the core!"
    },
    {
      "id": "gfee2-120",
      "number": 120,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Per-Unit Impedance Invariance",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "Identify the **correct** statement regarding power transformers:",
      "choices": [
        "The percent resistance, percent reactance, and percent impedance have the same value whether referred to the primary or secondary side.",
        "A good transformer must have voltage regulation as high as possible.",
        "At a leading power factor, voltage regulation of a transformer is higher than at a lagging power factor.",
        "None of the above is correct."
      ],
      "answerIndex": 0,
      "solution": "Per-unit and percentage impedances ($\\%R = \\frac{I R_{\\text{eq}}}{V}\\times 100\\%$, $\\%X$, $\\%Z$) are dimensionless ratios in which the $a^2$ impedance scaling cancels identically with $V_{\\text{base}}^2/S_{\\text{base}}$, so they **have the exact same value whether referred to primary or secondary** (Choice A). Choice B is backwards (good transformers have **low** voltage regulation); Choice C is backwards (leading PF gives lower, zero, or negative VR via $\\%R\\cos\\theta - \\%X\\sin\\theta$); Choice D therefore fails.",
      "calculatorTip": "In Ohms, $Z_{\\text{HV}} = a^2 Z_{\\text{LV}}$; in **per-unit / percent**, $\\%Z_{\\text{HV}} = \\%Z_{\\text{LV}}$ identically—no $a^2$ conversion needed!",
      "trap": "Never multiply a **per-unit or percent** impedance by $a^2$ when switching between primary and secondary sides—$a^2$ applies ONLY to actual **Ohms**!"
    },
    {
      "id": "gfee2-121",
      "number": 121,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Core Size Governing Parameters",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "For a given kVA and voltage rating, the required physical size of a transformer core depends directly on:",
      "choices": [
        "Permissible flux density of the core material alone",
        "Supply frequency alone",
        "Core area (which is itself the size)",
        "Both supply frequency and permissible flux density of the core material"
      ],
      "answerIndex": 3,
      "solution": "From $E = 4.44\\,f N B_m A_c$, required core area scales as $A_c \\propto \\frac{1}{f B_m}$, so core size depends inversely on **both supply frequency and permissible flux density of the core material** (Choice D). That is why $400\\text{ Hz}$ aircraft transformers are tiny compared to $60\\text{ Hz}$ units of the same kVA, and why high-$B_m$ CRGO steel shrinks core size. Choice B and Choice A each omit the other design variable; Choice C is circular because area **is** core size.",
      "calculatorTip": "Core cross-section scaling: $A_c \\propto \\frac{1}{f B_m}$ — raising either frequency $f$ or flux density $B_m$ reduces transformer core size.",
      "trap": "Do not pick just frequency or just flux density when both multiply together directly in $E = 4.44 f N B_m A_c$."
    },
    {
      "id": "gfee2-122",
      "number": 122,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Short-Circuit Test Setup",
      "sourceTag": "G-Forms · GF-EE-19 (GF-EE-19-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transformers"
      ],
      "prompt": "While conducting the standard short-circuit (SC) test on a transformer, which winding is normally short-circuited?",
      "choices": [
        "L.V. side",
        "Primary side regardless of voltage",
        "Secondary side regardless of voltage",
        "H.V. side"
      ],
      "answerIndex": 0,
      "solution": "The SC test requires rated current at only $\\sim 3\\%\\text{–}8\\%$ of rated voltage. Connecting the variable supply and meters to the **H.V. side** keeps rated current small and easy to measure safely with standard ammeters, which means the **L.V. side is short-circuited** with a thick copper jumper (Choice A). Choice D would force huge LV rated currents through the lab meters; Choice B and Choice C ignore that in a step-up transformer the primary is LV and secondary is HV.",
      "calculatorTip": "Standard lab test sides: **OC test** = meters on **LV**, **HV open**; **SC test** = meters on **HV**, **LV shorted**!",
      "trap": "Read whether the question asks which side is **short-circuited** (**LV side**) versus which side holds the **supply and meters** (**HV side**)!"
    },
    {
      "id": "gfee2-123",
      "number": 123,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Alternator VR Indirect Methods",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Among the standard indirect methods for predetermining an alternator's voltage regulation, the most accurate method is the:",
      "choices": [
        "Potier triangle (zero-power-factor) method",
        "MMF (ampere-turn) method",
        "EMF method",
        "Synchronous impedance method"
      ],
      "answerIndex": 0,
      "solution": "The **Potier triangle (zero-power-factor, ZPF) method** (Choice A) separately accounts for armature leakage reactance drop ($I_a X_l$) and demagnetizing armature-reaction MMF while tracking the actual nonlinear magnetic saturation curve—making it the most accurate indirect method. Choice D and Choice C are two names for the same **pessimistic** method (overestimates VR because it uses unsaturated $X_s$); Choice B is the **optimistic** method (underestimates VR).",
      "calculatorTip": "Alternator VR indirect-method accuracy ladder: **EMF / Synchronous Impedance** (pessimistic, too high) | **MMF** (optimistic, too low) | **Potier Triangle / ZPF** (most accurate!).",
      "trap": "Notice Choice D (synchronous impedance) and Choice C (EMF method) are literally synonyms for the exact same pessimistic method—neither can be uniquely correct!"
    },
    {
      "id": "gfee2-124",
      "number": 124,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Alternator Stator Frame Role",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Unlike the solid yoke of a DC machine, the outer stator frame of an AC alternator serves primarily:",
      "choices": [
        "To completely seal and protect the rotor from air",
        "As the magnetic return path for alternating flux",
        "To directly ventilate the armature without ducts",
        "To hold and support the laminated armature core stampings"
      ],
      "answerIndex": 3,
      "solution": "Because stator flux in an AC alternator is alternating, carrying it in a solid cast/welded outer frame would cause massive eddy-current losses. Instead, the **laminated silicon-steel core** carries all magnetic flux, while the outer **stator frame serves purely mechanically to hold and support the armature stampings** (and provide cooling passages) (Choice D). Choice B describes a **DC machine** yoke (steady DC flux); Choice A and Choice C misstate its mechanical/cooling design.",
      "calculatorTip": "**DC machine yoke** = mechanical support **AND** magnetic flux path. **Alternator outer frame** = mechanical support **ONLY** (laminated core carries flux!).",
      "trap": "Do not transfer DC-machine construction rules onto AC alternators—an alternator's outer steel frame does **not** carry main magnetic flux!"
    },
    {
      "id": "gfee2-125",
      "number": 125,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Faraday's Law in Rotating-Field Alternators",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Most modern alternators use a rotating field and stationary armature (opposite to conventional DC machines with stationary fields). Therefore, alternators:",
      "choices": [
        "Do not obey Lenz's law",
        "Do not obey Ohm's law",
        "Still work on Faraday's law of electromagnetic induction",
        "Do not obey Faraday's law"
      ],
      "answerIndex": 2,
      "solution": "Faraday's law ($e = -N\\,d\\Phi/dt$) depends strictly on the **relative motion** (rate of flux linkage change) between magnetic poles and armature conductors—whether the poles spin past stationary coils or coils spin past stationary poles, alternators **still work on Faraday's law** (Choice C). Choice D, Choice A, and Choice B falsely claim fundamental physical laws break when moving the reference frame.",
      "calculatorTip": "Relative flux cutting is identical whether field rotates (AC alternators) or armature rotates (DC generators).",
      "trap": "Rotating the field instead of the armature is a practical insulation and slip-ring engineering choice—it never alters Faraday's, Lenz's, or Ohm's laws."
    },
    {
      "id": "gfee2-126",
      "number": 126,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "High-Speed Rotor Construction",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "High-speed steam- or gas-turbine alternators (turbo-alternators) use a rotor construction of the:",
      "choices": [
        "Salient (projecting) pole type",
        "Silent-pole type",
        "Non-salient (cylindrical) pole type",
        "Commutator type similar to DC machines"
      ],
      "answerIndex": 2,
      "solution": "High-speed turbo-alternators ($1{,}500\\text{–}3{,}600\\text{ rpm}$, $2$ or $4$ poles) use solid forged steel **non-salient (cylindrical) rotors** (Choice C) with small diameter and long axial length to withstand intense centrifugal stresses safely and cut windage noise. Choice A (salient projecting poles) is suited for slow-speed hydro turbines; Choice D is for DC machines; Choice B is a distractor spelling.",
      "calculatorTip": "High-speed steam/gas ($2$–$4$ poles) $\\to$ **non-salient / cylindrical** (slim & long); Low-speed hydro (many poles) $\\to$ **salient-pole** (wide & short).",
      "trap": "Watch the spelling trap between **salient** (projecting poles, low speed), **non-salient** (smooth cylinder, high speed), and the fake word 'silent'!"
    },
    {
      "id": "gfee2-127",
      "number": 127,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Cylindrical Rotor Field Supply",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The excitation voltage applied to the rotor field winding of a rotating-field cylindrical-rotor alternator is:",
      "choices": [
        "High DC voltage",
        "Low DC voltage",
        "High AC voltage",
        "Low AC voltage"
      ],
      "answerIndex": 1,
      "solution": "The rotor electromagnet of a synchronous generator must produce steady magnetic North and South poles, requiring **DC** excitation—and one major advantage of the rotating-field layout is that field excitation uses **low DC voltage** (typically $125\\text{–}500\\text{ V}$ DC, $\\sim 1\\%\\text{–}2\\%$ of rated MVA) rather than the $13.8\\text{–}24\\text{ kV}$ AC stator output (Choice B). Choice C and Choice D wrongly apply AC (which would not create fixed DC rotor poles); Choice A is unnecessary and difficult to insulate on a spinning rotor.",
      "calculatorTip": "Alternator stator = **high-voltage 3-phase AC**; alternator rotor field = **low-voltage DC**.",
      "trap": "Never think an AC alternator excites its rotor with AC—a synchronous rotor needs steady **DC** to form fixed North and South poles!"
    },
    {
      "id": "gfee2-128",
      "number": 128,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Alternator Design Frequency",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Utility power-station alternators are designed to generate electricity at:",
      "choices": [
        "Definite (constant) frequencies",
        "A single fixed power factor regardless of load",
        "Continuously variable frequency",
        "Fixed definite currents regardless of load"
      ],
      "answerIndex": 0,
      "solution": "Grid alternators are built to spin at locked synchronous speed ($N_s = 120f/P$) and generate strictly regulated **definite frequencies** ($60\\text{ Hz}$ in the Philippines/US, $50\\text{ Hz}$ in Europe/Asia) (Choice A). Choice C would destabilize every grid clock and motor; Choice D and Choice B are false because output current and power factor vary continuously with customer load.",
      "calculatorTip": "Constant frequency is locked by $f = P N / 120$: governor holds speed $N$ tightly so grid $f$ stays fixed at $60.0\\text{ Hz}$ (or $50.0\\text{ Hz}$).",
      "trap": "An alternator fixes **frequency** (via speed) and **voltage** (via AVR/excitation), while **current** and **load PF** are dictated by connected consumers."
    },
    {
      "id": "gfee2-129",
      "number": 129,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Standard Alternator Architecture",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The standard modern practice in medium and large AC alternators is to construct them with a:",
      "choices": [
        "Rotating armature (stationary field)",
        "Either rotating field or rotating armature equally at all MVA ratings",
        "Rotating field (stationary armature)",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "Modern power alternators almost universally use a **rotating field with a stationary armature** (Choice C) so high-voltage ($13.8\\text{–}24\\text{ kV}$), high-current 3-phase windings sit solidly insulated and easily cooled on the stator without high-voltage slip rings, while only low-power DC excitation enters the rotor. Choice A is confined to very small low-voltage units (and brushless exciter armatures); Choice B and Choice D ignore this universal high-power design rule.",
      "calculatorTip": "Stationary stator armature benefits: easier HV insulation, direct busbar connection, rigid bracing against short-circuit forces, and only 2 small low-voltage DC slip rings (or brushless exciter).",
      "trap": "In **DC generators**, the armature rotates (required for the commutator); in **AC alternators**, the **field** rotates and the **armature** stays stationary!"
    },
    {
      "id": "gfee2-130",
      "number": 130,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Thermal Plant Alternator Pole Count",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "In steam-turbine thermal power generating stations, the usual number of poles employed in high-speed turbo-alternators is:",
      "choices": [
        "Twenty-four (24)",
        "Thirty-two (32)",
        "Forty-eight (48)",
        "None of these"
      ],
      "answerIndex": 3,
      "solution": "Steam turbines operate most efficiently at very high speeds ($3{,}600/1{,}800\\text{ rpm}$ at $60\\text{ Hz}$, or $3{,}000/1{,}500\\text{ rpm}$ at $50\\text{ Hz}$), so thermal turbo-alternators almost always have **2 poles or 4 poles**—meaning **none of these** (Choice D) is correct! High pole counts like 24 (Choice A), 48 (Choice C), and 32 (Choice B) belong to slow-speed **hydroelectric** salient-pole generators ($125\\text{–}300\\text{ rpm}$).",
      "calculatorTip": "Check $N_s = 120f/P$ at $60\\text{ Hz}$: $2\\text{ poles} = 3{,}600\\text{ rpm}$, $4\\text{ poles} = 1{,}800\\text{ rpm}$ (steam/gas); $24\\text{ poles} = 300\\text{ rpm}$ (hydro).",
      "trap": "Do not force a pick among large pole counts just because 'None of these' feels scary—thermal steam plants run fast ($2$ or $4$ poles), never $24\\text{–}48$ poles!"
    },
    {
      "id": "gfee2-131",
      "number": 131,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Turbo vs Hydro Rotor Diameter",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The rotor diameter of a high-speed turbo-alternator compared with a low-speed hydroelectric alternator of the same MVA rating is:",
      "choices": [
        "Smaller because speed is low",
        "Smaller because speed is high",
        "Larger because speed is high",
        "Larger because speed is low"
      ],
      "answerIndex": 1,
      "solution": "Centrifugal mechanical stress on a spinning rotor scales with peripheral velocity squared ($v^2 = (\\omega r)^2$), so a high-speed turbo-alternator ($1{,}800\\text{–}3{,}600\\text{ rpm}$) must have a **smaller diameter** (and longer axial length) **because its speed is high** (Choice B). Hydro generators spin slowly and have many poles, requiring a **large** diameter and short axial length. Choice A, Choice C, and Choice D mismatch speed and diameter.",
      "calculatorTip": "Turbo-alternator (high speed, $2$–$4$ poles) = **small $D$, long $L$** (cigar shape); Hydro-alternator (low speed, many poles) = **large $D$, short $L$** (pancake/flywheel shape).",
      "trap": "Peripheral tip speed $v = \\pi D N / 60$ is capped by steel strength—when $N$ is huge, $D$ MUST stay small!"
    },
    {
      "id": "gfee2-132",
      "number": 132,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Slip Ring Insulation Voltage",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The two slip rings mounted on the rotor shaft of a three-phase rotating-field alternator in a hydro station are insulated for:",
      "choices": [
        "Very high AC voltage",
        "Low voltage",
        "Extra-high-tension (EHT) voltage",
        "Full stator armature voltage"
      ],
      "answerIndex": 1,
      "solution": "Because a rotating-field hydro alternator generates its high AC voltage on the **stationary stator**, the rotor slip rings carry only the DC field excitation current at **low voltage** (typically $125\\text{–}250\\text{ V}$ DC) and need insulation only for **low voltage** (Choice B). Choice C, Choice D, and Choice A mistakenly assume stator output passes through the slip rings.",
      "calculatorTip": "Only **two** slip rings exist on a rotating-field 3-phase alternator (for DC $+$ and $-$ field excitation, NOT 3 AC phase rings!).",
      "trap": "Even on a $13.8\\text{ kV}$ or $22\\text{ kV}$ hydro alternator, the rotor slip rings see only a few hundred volts DC—never full armature voltage!"
    },
    {
      "id": "gfee2-133",
      "number": 133,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Speed-Frequency Proportionality",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "When the rotational speed of an isolated alternator increases, its generated frequency:",
      "choices": [
        "Decreases",
        "Remains the same",
        "Increases",
        "Becomes zero"
      ],
      "answerIndex": 2,
      "solution": "Generated frequency obeys $f = \\frac{P N}{120}$. Since the number of poles $P$ is fixed by construction, increasing rotational speed $N$ directly **increases** generated frequency $f$ proportionally (Choice C). Choice A reverses the proportionality; Choice B and Choice D contradict $f \\propto N$.",
      "calculatorTip": "Direct proportion: $f_2 / f_1 = N_2 / N_1$ (e.g., a $5\\%$ speed increase raises $60\\text{ Hz}$ to $63\\text{ Hz}$).",
      "trap": "Both generated **frequency** ($f \\propto N$) and open-circuit **EMF** ($E \\propto f\\Phi \\propto N\\Phi$) rise when an isolated alternator speeds up."
    },
    {
      "id": "gfee2-134",
      "number": 134,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Output Equation & Size vs Speed",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "For the same MVA output rating, steam-turbo alternators are much smaller in physical volume than low-speed water-turbine (hydro) alternators primarily because:",
      "choices": [
        "Steam-turbo alternators have longer rotors alone",
        "Steam-turbo alternators are built only in smaller capacities",
        "Steam-turbo alternators run at much higher speed",
        "All of these"
      ],
      "answerIndex": 2,
      "solution": "By the rotating-machine output equation $S = C_0 D^2 L N$, required active rotor volume $D^2 L \\propto S / N$. Because **steam-turbo alternators run at much higher speed** ($1{,}800\\text{–}3{,}600\\text{ rpm}$ vs. $100\\text{–}300\\text{ rpm}$ for hydro), they deliver the exact same MVA from a fraction of the physical iron and copper volume (Choice C). Choice B is false (steam units reach $1{,}000+\\text{ MVA}$); Choice A describes shape rather than why volume shrinks; Choice D therefore fails.",
      "calculatorTip": "Machine sizing law: $\\text{Power} = \\text{Torque} \\times \\omega \\implies$ at $10\\times$ higher speed, the same MW needs only $1/10$ the torque (hence much smaller physical machine!).",
      "trap": "Physical machine size tracks **torque** ($P/\\omega$), not raw power $P$—high speed dramatically shrinks physical size per MVA!"
    },
    {
      "id": "gfee2-135",
      "number": 135,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Pitch Factor Calculation (2/3 Pitch)",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "For an alternator armature coil having a span of $2/3$ of a full pole pitch, the coil span (pitch) factor $k_p$ is:",
      "choices": [
        "$0.866$",
        "$0.786$",
        "$0.800$",
        "$0.966$"
      ],
      "answerIndex": 0,
      "solution": "A full pole pitch equals $180^\\circ$ electrical. A coil spanning $\\frac{2}{3}$ of a pole pitch spans $\\frac{2}{3}(180^\\circ) = 120^\\circ$, so it is short-pitched by chording angle $\\alpha = 180^\\circ - 120^\\circ = 60^\\circ$. Therefore $k_p = \\cos(\\alpha/2) = \\cos(30^\\circ) = \\frac{\\sqrt{3}}{2} \\approx \\mathbf{0.866}$ (Choice A). Choice D ($\\cos 15^\\circ = 0.966$) corresponds to $5/6$ pitch ($\\alpha = 30^\\circ$); Choice C and Choice B do not match $\\cos 30^\\circ$.",
      "calculatorTip": "Key `cos((180 * (1 - 2/3)) / 2) = cos(30 deg) = 0.8660` (note: $2/3$ pitch also eliminates the 3rd harmonic completely since $\\cos(3 \\times 30^\\circ) = 0$!).",
      "trap": "Never plug the **coil span** ($120^\\circ$) directly into $\\cos(\\alpha/2)$—$\\alpha$ is the **short-pitch angle** ($180^\\circ - \\text{span} = 60^\\circ$), and you take **half** of $\\alpha$ ($\\cos 30^\\circ = 0.866$)!"
    },
    {
      "id": "gfee2-136",
      "number": 136,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Benefit of Distributed Windings",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Distributing the armature winding of an alternator across more than one slot per pole per phase results in:",
      "choices": [
        "Economy (reduction) of copper winding material",
        "Less total weight of the armature",
        "Reduction of harmonic irregularities in the generated voltage waveform",
        "Increase in generated EMF per phase"
      ],
      "answerIndex": 2,
      "solution": "Spreading each phase belt across several adjacent slots suppresses higher-order space harmonics more strongly than the fundamental, giving a **reduction of harmonic irregularities in the generated voltage waveform** (making it closely sinusoidal, while also improving cooling) (Choice C). Because $k_d < 1$, distributing the winding slightly **reduces** fundamental EMF per turn (ruling out Choice D) and requires slightly more copper/turns for the same voltage (ruling out Choice A and Choice B).",
      "calculatorTip": "Both short-pitching ($k_p < 1$) and distributing ($k_d < 1$) trade a tiny ($\\sim 4\\text{–}6\\%$) dip in fundamental voltage for a huge suppression of harmonic distortion.",
      "trap": "Because $k_d = \\frac{\\sin(n\\gamma/2)}{n\\sin(\\gamma/2)}$ is always $\\le 1$, distributing coils NEVER increases generated EMF per turn."
    },
    {
      "id": "gfee2-137",
      "number": 137,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Alternator Armature Reaction at UPF",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "When the power factor of the load connected to an alternator is unity ($\\text{PF} = 1.0$), the armature reaction flux is:",
      "choices": [
        "Square-wave shaped",
        "Purely demagnetizing",
        "Cross-magnetizing",
        "None of these"
      ],
      "answerIndex": 2,
      "solution": "Under the standard textbook idealization (neglecting the small internal power angle $\\delta$ so terminal and internal unity power factor coincide), armature current $\\mathbf{I}_a$ is in phase with internal EMF $\\mathbf{E}_f$ at unity load PF ($\\theta = 0^\\circ$), placing the armature MMF wave $90^\\circ$ electrical behind the main field poles—which distorts the air-gap field sideways (**cross-magnetizing**) without directly opposing or aiding main flux magnitude (Choice C). (Strictly, a nonzero $\\delta > 0$ at unity terminal PF adds a small demagnetizing component.) Choice B (demagnetizing) occurs at lagging (inductive) PF; Choice A and Choice D are incorrect.",
      "calculatorTip": "Alternator armature reaction map: **Unity PF $\\to$ Cross-magnetizing** | **Zero Lag PF $\\to$ Purely Demagnetizing** | **Zero Lead PF $\\to$ Purely Magnetizing**!",
      "trap": "Do not flip generator and motor armature-reaction rules—in an **alternator**, **lagging** current demagnetizes and **leading** current magnetizes (the exact opposite of a synchronous motor!)."
    },
    {
      "id": "gfee2-138",
      "number": 138,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Changing Alternator Frequency",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "An isolated alternator is delivering power at a fixed frequency. Its output frequency can be increased by:",
      "choices": [
        "Reversing the direction of rotation",
        "Reversing the DC field polarity",
        "Increasing the DC current supplied to the field electromagnets",
        "Increasing the rotational speed (relative armature/rotor speed)"
      ],
      "answerIndex": 3,
      "solution": "Since $f = P N / 120$ and pole count $P$ is fixed, frequency can be raised only by **increasing the rotational speed** $N$ (armature speed in a rotating-armature machine or rotor speed in a rotating-field machine) (Choice D). Choice C raises induced voltage magnitude $E_f$ (or lagging kVAR on a grid), not frequency; Choice A and Choice B merely reverse phase sequence/polarity without changing frequency.",
      "calculatorTip": "In an isolated alternator: **Speed $N$ $\\to$ Frequency $f$** (and $E \\propto N\\Phi$); **Field current $I_f$ $\\to$ Voltage $E$** only (never $f$!).",
      "trap": "Increasing DC field excitation boosts **voltage**, never **frequency**!"
    },
    {
      "id": "gfee2-139",
      "number": 139,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Infinite-Bus Excitation Increase",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "For an alternator synchronized to an AC bus (infinite bus), if the prime mover mechanical input is kept constant while DC field excitation is increased, then:",
      "choices": [
        "The alternator delivers leading kVA (under-excited)",
        "The alternator's power factor remains constant",
        "The alternator delivers lagging kVA (more lagging power factor)",
        "Real power output (kW) changes proportionally"
      ],
      "answerIndex": 2,
      "solution": "On a synchronized bus, fixed prime-mover input locks real power $P$ (kW) constant (ruling out Choice D). Increasing DC field excitation makes the alternator **over-excited** ($E_f \\cos\\delta > V_\\phi$), forcing it to export more lagging reactive power ($+Q$)—so its **kVA becomes more lagging** (lower lagging PF, Choice C). Choice A happens when excitation is **decreased** (under-excited); Choice B is false because reactive current changes while $P$ stays constant.",
      "calculatorTip": "Synchronized alternator decoupled controls: **Governor/Steam $\\to$ kW ($P$)**; **Field Excitation $\\to$ kVAR ($Q$) & PF** (Over-excited alternator supplies **lagging** current!).",
      "trap": "Never confuse **alternators** with **synchronous motors**: an over-excited **alternator** runs at **lagging** PF, whereas an over-excited **synchronous motor** draws **leading** current!"
    },
    {
      "id": "gfee2-140",
      "number": 140,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Parallel Real-Power Load Shift",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "For two alternators operating in parallel, if the real-power (kW) load carried by one alternator is to be increased, its field excitation and prime-mover torque should be:",
      "choices": [
        "Field excitation weakened while keeping input torque the same",
        "Field excitation strengthened while keeping input torque the same",
        "Field excitation kept constant while increasing prime-mover input torque",
        "Field excitation kept constant while decreasing prime-mover input torque"
      ],
      "answerIndex": 2,
      "solution": "In parallel AC alternators locked to the same bus frequency, real power share (kW) is controlled strictly by prime-mover governor torque—so to make one unit pick up more kW load, **keep field excitation constant and increase prime-mover input torque** (Choice C). Choice B and Choice A change only reactive power (kVAR) and power factor; Choice D reduces the unit's kW share.",
      "calculatorTip": "Parallel alternator rule: want more **MW** $\\to$ open the **governor/throttle** (input torque); want more **MVAR** $\\to$ raise **DC field current**.",
      "trap": "Unlike DC generators in parallel (where raising field current directly picks up kW load!), raising an **AC alternator's** field current only circulates reactive VARs and does NOT shift kW load!"
    },
    {
      "id": "gfee2-141",
      "number": 141,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Cross-Magnetizing PF Condition",
      "sourceTag": "G-Forms · GF-EE-20 (GF-EE-20-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The armature reaction of an alternator is purely cross-magnetizing if the load power factor is:",
      "choices": [
        "Less than unity (lagging or leading)",
        "Unity",
        "Greater than unity",
        "Zero leading"
      ],
      "answerIndex": 1,
      "solution": "Under the standard textbook idealization (neglecting small internal power angle $\\delta$ so terminal and internal unity PF coincide; strictly, purely cross-magnetizing flux requires $\\mathbf{I}_a$ in phase with internal EMF $\\mathbf{E}_f$), armature reaction in an alternator is purely **cross-magnetizing** (distorting main field flux without net magnetizing or demagnetizing action) at **unity** power factor (Choice B). Choice A adds a demagnetizing (lagging) or magnetizing (leading) component; Choice D (zero leading) is purely magnetizing; Choice C is mathematically impossible because $|\\cos\\theta| \\le 1$.",
      "calculatorTip": "Quick check on Choice C: power factor can NEVER exceed $1.0$—eliminate 'greater than unity' instantly!",
      "trap": "Zero lagging = purely demagnetizing; unity = purely cross-magnetizing; zero leading = purely magnetizing."
    },
    {
      "id": "gfee2-142",
      "number": 142,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Over-Excited Alternator PF",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "An alternator synchronized to a bus is said to be **over-excited** when it operates at:",
      "choices": [
        "Leading power factor",
        "Unity power factor",
        "Lagging power factor",
        "Zero voltage regulation"
      ],
      "answerIndex": 2,
      "solution": "An **over-excited alternator** ($E_f \\cos\\delta > V_\\phi$) supplies lagging reactive power ($+Q$) to inductive grid loads and therefore operates at a **lagging power factor** (Choice C). Choice A (leading PF) corresponds to an **under-excited** alternator (or an **over-excited synchronous motor**); Choice B corresponds to normal excitation; Choice D occurs only at a specific leading PF.",
      "calculatorTip": "Sign flip to memorize: **Over-excited Alternator $\\to$ Lagging PF** (supplies lagging VARs); **Over-excited Sync Motor $\\to$ Leading PF** (draws leading current = supplies VARs)!",
      "trap": "Both an over-excited alternator and an over-excited synchronous motor **deliver reactive power to the grid**, which appears as **lagging PF** on generator arrows and **leading PF** on motor arrows!"
    },
    {
      "id": "gfee2-143",
      "number": 143,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Stationary Stator Output Connection",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "High-voltage alternators are normally built as the rotating-field type. This means the generated high-voltage AC output is connected:",
      "choices": [
        "Through slip rings to the load",
        "Through slip rings of the rotating field",
        "Directly to the rotor shaft",
        "Directly to the load (via stationary busbars)"
      ],
      "answerIndex": 3,
      "solution": "In a rotating-field alternator, the 3-phase high-voltage armature windings sit permanently on the **stationary stator**, allowing the generated output to be bolted **directly to the load / station busbars** with zero sliding contacts (Choice D). Choice A and Choice B describe old rotating-armature designs (slip rings here carry only low-voltage DC excitation, not output power); Choice C is nonsensical.",
      "calculatorTip": "No sliding high-voltage brushes = less arcing, simpler cooling, and safe $13.8\\text{–}24\\text{ kV}$ stator terminals.",
      "trap": "Remember which circuit uses slip rings in a rotating-field alternator: the **low-voltage DC field**, NEVER the high-voltage AC output!"
    },
    {
      "id": "gfee2-144",
      "number": 144,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Thermal Current Limit of Alternators",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The maximum continuous current that can be safely supplied by an alternator depends fundamentally upon its:",
      "choices": [
        "Exciter voltage level",
        "Number of poles",
        "Magnetic field strength alone",
        "Maximum permissible heat dissipation (temperature rise)"
      ],
      "answerIndex": 3,
      "solution": "Just like transformers and motors, an alternator's continuous current rating is limited by the insulation's safe temperature ceiling under $I_a^2 R_a$ copper heating—i.e., **maximum permissible heat dissipation** (Choice D). Choice A and Choice C set generated voltage and reactive-power limits (with rotor heating limits); Choice B sets synchronous speed for a given frequency, not current ampacity.",
      "calculatorTip": "That is why giant steam turbo-alternators use pressurized **hydrogen cooling** or **direct water-cooled hollow stator bars** to boost continuous MVA ratings!",
      "trap": "Continuous electrical machine ratings (A and kVA) are always **thermal** limits, not short-circuit magnetic limits."
    },
    {
      "id": "gfee2-145",
      "number": 145,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Distribution Factor Definition",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Distribution (breadth) factor $k_d$ of an alternator winding is defined as the ratio of the EMF of a:",
      "choices": [
        "Concentrated winding to a distributed winding",
        "Distributed winding to a concentrated winding",
        "Full-pitch winding to a distributed winding",
        "Distributed winding to a full-pitch winding"
      ],
      "answerIndex": 1,
      "solution": "Distribution factor $k_d = \\frac{\\sin(n\\gamma/2)}{n\\sin(\\gamma/2)} \\le 1$ equals the vector sum of coil EMFs divided by their arithmetic sum—the ratio of the EMF of a **distributed winding to a concentrated winding** (Choice B). Choice A inverts the ratio (giving $> 1$); Choice D and Choice C mix pitch (span) terminology with distribution (slot-spread) terminology.",
      "calculatorTip": "Both winding factors are $\\le 1$: **$k_d$ = distributed / concentrated**; **$k_p$ = short-pitch / full-pitch**.",
      "trap": "Always put the **smaller** (phasor-summed) value on top so $k_d \\le 1$—never invert to concentrated / distributed!"
    },
    {
      "id": "gfee2-146",
      "number": 146,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Uniformly Distributed Winding kd",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "For a uniformly distributed three-phase alternator winding (continuous $60^\\circ$ phase belt, $n \\to \\infty$), the distribution factor $k_d$ is:",
      "choices": [
        "$0.955$",
        "Unity",
        "$0.866$",
        "$0.960$"
      ],
      "answerIndex": 0,
      "solution": "Taking the continuous limit $n \\to \\infty$ with phase spread $\\sigma = 60^\\circ = \\pi/3\\text{ rad}$ in $k_d = \\frac{\\sin(n\\gamma/2)}{n\\sin(\\gamma/2)}$ gives $k_d = \\frac{\\sin(\\sigma/2)}{\\sigma/2} = \\frac{\\sin(\\pi/6)}{\\pi/6} = \\frac{0.5}{\\pi/6} = \\frac{3}{\\pi} \\approx \\mathbf{0.9549 \\approx 0.955}$ (Choice A). Choice B ($1.0$) is for a concentrated winding ($n = 1$); Choice D ($0.960$) is for discrete $n = 3$ slots/pole/phase ($\\sin 30^\\circ / (3\\sin 10^\\circ) = 0.9598$); Choice C ($\\sqrt{3}/2$) is the pitch factor for $2/3$ pitch.",
      "calculatorTip": "Key `3 / pi = 0.95493` (exact continuous $60^\\circ$-belt distribution factor; note that as $n$ increases from $1 \\to 2 \\to 3 \\to \\infty$, $k_d$ drops smoothly: $1.000 \\to 0.966 \\to 0.960 \\to 0.955$!).",
      "trap": "When computing $\\frac{\\sin(\\sigma/2)}{\\sigma/2}$, remember the denominator $\\sigma/2$ MUST be in **radians** ($\\pi/6$), NOT degrees ($30$)!"
    },
    {
      "id": "gfee2-147",
      "number": 147,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Advantage of Short-Pitch Windings",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "One of the primary advantages of using a short-pitched (chorded) armature winding in an alternator is:",
      "choices": [
        "Reduction of circulating current in a single coil",
        "Elimination or suppression of specific harmonics",
        "Reduction of fundamental generated voltage",
        "Increasing armature inductance"
      ],
      "answerIndex": 1,
      "solution": "By choosing chording angle $\\alpha = 180^\\circ / h$, the $h$-th harmonic pitch factor $k_{p,h} = \\cos(h\\alpha/2) = \\cos(90^\\circ) = 0$ vanishes completely—so short-pitching achieves **elimination or suppression of specific harmonics** (while also shortening end-turns and saving copper) (Choice B). Choice C is a small **drawback**, not an advantage; Choice D and Choice A are not primary benefits of short-pitching.",
      "calculatorTip": "Target harmonic elimination: kill 5th harmonic $\\to \\alpha = 180^\\circ/5 = 36^\\circ$ ($4/5$ pitch); kill 7th $\\to \\alpha = 180^\\circ/7 \\approx 25.7^\\circ$; $5/6$ pitch ($\\alpha = 30^\\circ$) suppresses BOTH 5th and 7th strongly!",
      "trap": "Read the word **advantage**—short-pitching does reduce fundamental voltage slightly ($k_p < 1$), but that is a minor cost paid to gain harmonic elimination!"
    },
    {
      "id": "gfee2-148",
      "number": 148,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Pitch Factor Definition",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Pitch (chording) factor $k_p$ of an alternator winding is defined as the ratio of the induced EMF of a:",
      "choices": [
        "Full-pitch winding to a concentrated winding",
        "Full-pitch winding to a short-pitch winding",
        "Short-pitch coil to a full-pitch coil",
        "Distributed winding to a full-pitch winding"
      ],
      "answerIndex": 2,
      "solution": "Pitch factor $k_p = \\cos(\\alpha/2) \\le 1$ is defined as the ratio of the vector-summed EMF induced in a **short-pitch coil to that in a full-pitch coil** (Choice C). Choice B inverts the fraction (giving $\\ge 1$); Choice D and Choice A mix distribution factor terms with pitch factor terms.",
      "calculatorTip": "Check bounds: since short-pitch EMF $\\le$ full-pitch EMF, $k_p = \\text{short-pitch}/\\text{full-pitch} = \\cos(\\alpha/2) \\le 1$.",
      "trap": "Never confuse **pitch factor** (short-pitch / full-pitch) with **distribution factor** (distributed / concentrated)."
    },
    {
      "id": "gfee2-149",
      "number": 149,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronous Impedance Test Definition",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The synchronous impedance $Z_s$ of an alternator from open-circuit and short-circuit tests is defined as the ratio of:",
      "choices": [
        "Open-circuit phase voltage to short-circuit phase current for the same value of field excitation",
        "Open-circuit voltage to short-circuit current at different excitations",
        "Short-circuit voltage to short-circuit current",
        "Short-circuit current to no-load current"
      ],
      "answerIndex": 0,
      "solution": "From the open-circuit characteristic (OCC) and short-circuit characteristic (SCC) at rated speed, $Z_s = \\frac{V_{\\text{oc,phase}}}{I_{\\text{sc,phase}}}$ evaluated **for the exact same value of field excitation current $I_f$** (Choice A). Choice C is zero because short-circuit terminal voltage is $0\\text{ V}$; Choice B fails because $V_{\\text{oc}}$ and $I_{\\text{sc}}$ must correspond to the same $I_f$; Choice D divides two currents (dimensionless, not Ohms).",
      "calculatorTip": "In Wye alternators, always convert line-to-line OCC voltage to **per-phase** ($V_{\\text{oc,line}}/\\sqrt{3}$) before dividing by $I_{\\text{sc}}$ at the same $I_f$!",
      "trap": "Taking $V_{\\text{oc}}$ and $I_{\\text{sc}}$ at **different** field currents gives a meaningless ratio—always align them vertically on the OCC/SCC plot at the **same $I_f$**!"
    },
    {
      "id": "gfee2-150",
      "number": 150,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Components of Synchronous Reactance",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The synchronous reactance $X_s$ of an alternator consists of two components, namely:",
      "choices": [
        "Armature resistance and fictitious reactance",
        "Armature resistance and leakage reactance",
        "Leakage reactance and capacitive reactance",
        "Armature leakage reactance and fictitious (armature-reaction) reactance"
      ],
      "answerIndex": 3,
      "solution": "Synchronous reactance lumps two reactive voltage-drop mechanisms together: $X_s = X_l + X_{ar}$, consisting of true **armature leakage reactance ($X_l$)** plus **fictitious armature-reaction reactance ($X_{ar}$)** (Choice D). Choice B and Choice A wrongly put armature resistance $R_a$ inside reactance $X_s$ (combining $R_a + jX_s$ gives synchronous **impedance** $\\mathbf{Z}_s$); Choice C wrongly introduces capacitive reactance.",
      "calculatorTip": "Keep clean separation: $X_s = X_l + X_{ar}$ (both inductive reactances), and $\\mathbf{Z}_s = R_a + j X_s$.",
      "trap": "Armature **resistance** $R_a$ is part of synchronous **impedance** $Z_s$, NEVER part of synchronous **reactance** $X_s$!"
    },
    {
      "id": "gfee2-151",
      "number": 151,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Role of Fictitious Reactance Xar",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "In the synchronous-machine equivalent circuit, the fictitious (magnetizing) reactance component $X_{ar}$ of synchronous reactance accounts for:",
      "choices": [
        "Armature reaction",
        "Winding capacitance",
        "Armature copper losses",
        "Mechanical windage losses"
      ],
      "answerIndex": 0,
      "solution": "In a cylindrical-rotor synchronous generator, the **armature-reaction induced EMF** ($\\mathbf{E}_{ar} = -jX_{ar}\\mathbf{I}_a$) lags $\\mathbf{I}_a$ by $90^\\circ$, so in generator KVL ($\\mathbf{V}_\\phi = \\mathbf{E}_f + \\mathbf{E}_{ar} - \\mathbf{I}_a(R_a + jX_l) = \\mathbf{E}_f - \\mathbf{I}_a[R_a + j(X_l + X_{ar})]$) it acts identically to an inductive reactance voltage drop $+jX_{ar}\\mathbf{I}_a$ (leading $\\mathbf{I}_a$ by $90^\\circ$)—letting us fold **armature reaction** cleanly into $X_s = X_l + X_{ar}$ (Choice A). Choice C is modeled by $R_a$; Choice D is a mechanical loss; Choice B is negligible at $50/60\\text{ Hz}$.",
      "calculatorTip": "$X_s = X_l\\text{ (slot/end leakage)} + X_{ar}\\text{ (armature reaction)}$; typically $X_{ar} \\gg X_l$ (often $80\\%\\text{–}90\\%$ of total $X_s$!).",
      "trap": "Do not think $X_{ar}$ is a physical external inductor—it is a mathematical circuit representation of the air-gap **armature reaction** MMF!"
    },
    {
      "id": "gfee2-152",
      "number": 152,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Voltage Regulation Definition",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Voltage regulation of an alternator is defined as the rise in terminal ______ when full load is thrown off, expressed as a percentage of the rated full-load terminal ______ at constant field excitation and speed.",
      "choices": [
        "Current",
        "kVA rating",
        "Voltage",
        "Power factor"
      ],
      "answerIndex": 2,
      "solution": "By standard IEEE/IEC definition, $\\%\\text{VR} = \\frac{|E_f| - V_{\\text{FL}}}{V_{\\text{FL}}} \\times 100\\%$ measures the change (rise) in terminal **voltage** when rated load is removed, divided by full-load terminal **voltage** at fixed $I_f$ and speed (Choice C). Choice A, Choice B, and Choice D all measure different quantities.",
      "calculatorTip": "Always put **full-load** voltage $V_{\\text{FL}}$ in the denominator—never no-load voltage $E_f$!",
      "trap": "Alternator voltage regulation can be positive (lagging/unity PF), zero, or even **negative** (strongly leading PF where terminal voltage **drops** when load is removed!)."
    },
    {
      "id": "gfee2-153",
      "number": 153,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronization Meaning",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "In power-plant operation, synchronization of alternators specifically means:",
      "choices": [
        "Connecting an incoming alternator in parallel with a live bus or another alternator",
        "Transferring all load off a single isolated alternator",
        "Connecting alternators in series",
        "Adjusting the brush position of an alternator"
      ],
      "answerIndex": 0,
      "solution": "**Synchronization** is the process of matching voltage, frequency, phase sequence, and phase angle before closing the breaker to **connect an incoming alternator in parallel** with a live busbar or running alternator (Choice A). Choice C (series operation of alternators is unstable and not used in AC grids); Choice B and Choice D do not define synchronization.",
      "calculatorTip": "4 synchronizing conditions: same **$V_{\\text{rms}}$**, same **$f$**, same **phase sequence**, and **$0^\\circ$ phase difference** across the open breaker.",
      "trap": "Never confuse **synchronizing** (closing the breaker cleanly into parallel) with **load sharing** (adjusting governor/excitation **after** paralleling)."
    },
    {
      "id": "gfee2-154",
      "number": 154,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Local-Loop Phase Opposition Condition",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "To synchronize a single-phase incoming alternator with a live busbar, three essential conditions must be satisfied:",
      "choices": [
        "Same voltage ratio, different frequencies, and arbitrary phase relation",
        "Same voltage, same frequency, and voltages in phase opposition with respect to the local closed series loop",
        "Same voltage, same frequency, and voltages in phase opposition with respect to the external bus",
        "Same turns ratio, same frequency, and voltages in phase with respect to the external bus"
      ],
      "answerIndex": 1,
      "solution": "When two alternators are connected in parallel, their terminal voltages are **in phase** with respect to the external load—which means around the **local closed series loop** formed by the two armatures, their EMFs act **in phase opposition** ($\\mathbf{E}_1 - \\mathbf{E}_2 = 0$), keeping circulating current zero at breaker closure (Choice B). Choice D and Choice A wrongly specify 'voltage/turns ratio' (a transformer requirement) instead of actual terminal voltage (and Choice A has different frequencies); Choice C puts them in opposition at the external bus (which puts them **in phase** around the local loop—a catastrophic $2E$ dead short!).",
      "calculatorTip": "Trace KVL around the local loop of two parallel sources: $E_1 - E_2 = 0$ means **in phase** to the outside bus $\\equiv$ **in phase opposition** around the local loop!",
      "trap": "This is a classic REE conceptual twist: 'in phase with respect to the **external circuit**' and 'in **phase opposition** with respect to the **local series loop**' describe the exact same safe condition!"
    },
    {
      "id": "gfee2-155",
      "number": 155,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "3-Phase Synchronizing Sequence",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "In addition to equal voltage, equal frequency, and zero phase angle, synchronizing three-phase alternators adds the essential requirement that their phase sequence (phase rotation):",
      "choices": [
        "Must always be clockwise",
        "Must always be anti-clockwise",
        "Must be the same",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "Three-phase paralleling requires that the incoming generator and the live busbar have the exact same **phase sequence** ($ABC$ with $ABC$, or $ACB$ with $ACB$)—i.e., phase rotation **must be the same** (Choice C). If two phases are swapped, even if Phase A is aligned at $0^\\circ$, Phases B and C sit $120^\\circ$ apart and cause a massive short circuit! Choice A and Choice B wrongly restrict grids to one absolute direction; Choice D is false.",
      "calculatorTip": "Phase sequence is checked once during initial commissioning (e.g., with a phase-sequence meter or 3-lamp synchronizer: all 3 lamps blink together = same sequence!).",
      "trap": "Matching Phase A alone is NOT enough on a 3-phase generator—if Phases B and C are swapped, closing the breaker produces a violent phase-to-phase short circuit."
    },
    {
      "id": "gfee2-156",
      "number": 156,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Transferring Parallel Active Load",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "To shift real-power (MW) load onto an alternator operating in parallel with another alternator on a bus:",
      "choices": [
        "Its DC field current is increased",
        "Its steady-state synchronous speed is decreased",
        "Its DC field current is decreased",
        "Its prime-mover mechanical power input is increased"
      ],
      "answerIndex": 3,
      "solution": "Raising **prime-mover mechanical power input** (opening the steam valve or water wicket gate via the governor) advances the rotor's power angle $\\delta$ and transfers real power $P = \\frac{3 V_\\phi E_f}{X_s}\\sin\\delta$ onto that alternator (Choice D). Choice A and Choice C shift only reactive power (MVAR/PF), not real MW; Choice B is impossible in steady state because parallel alternators stay magnetically locked to the same grid frequency.",
      "calculatorTip": "To take an alternator completely off-line smoothly: first dial its **governor** down until $\\text{MW} \\approx 0$, adjust **field** until $\\text{MVAR} \\approx 0$, then open the breaker!",
      "trap": "Never try to shift MW load on a synchronized alternator by turning the field rheostat—that only swings reactive VARs and heats up the windings with circulating current."
    },
    {
      "id": "gfee2-157",
      "number": 157,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Parallel Excitation Effect",
      "sourceTag": "G-Forms · GF-EE-21 (GF-EE-21-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Adjusting the DC field excitation on one of two alternators operating in parallel on a fixed-frequency bus will primarily:",
      "choices": [
        "Decrease its active kW load",
        "Increase its active kW load",
        "Change its steady-state frequency",
        "Change its operating power factor (reactive kVAR share)"
      ],
      "answerIndex": 3,
      "solution": "With governor settings fixed, varying DC field current on one parallel alternator alters its internal EMF $E_f$, causing a reactive circulating current between the two machines that shifts kVAR and **changes its operating power factor** (Choice D) without changing its active kW share (Choice B, Choice A) or steady-state frequency (Choice C).",
      "calculatorTip": "Decoupled parallel control summary: **Field excitation $\\leftrightarrow$ PF & kVAR**; **Governor $\\leftrightarrow$ kW & frequency**.",
      "trap": "Changing excitation changes total armature current $I_a$ (via reactive current) and kVA, which fools students into thinking kW load changed—active **kW** stays unchanged!"
    },
    {
      "id": "gfee2-158",
      "number": 158,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronous Motor Speed Characteristic",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "From no load all the way up to its pull-out torque limit, a three-phase synchronous motor operates at:",
      "choices": [
        "High speed at low torque only",
        "Low speed at high torque only",
        "Constant speed",
        "A slight steady drop in speed at full load"
      ],
      "answerIndex": 2,
      "solution": "Because its DC rotor poles lock magnetically to the stator's rotating field, a synchronous motor runs at strictly **constant speed** ($N = N_s = 120f/P$, zero slip) at every load below pull-out torque (Choice C). Choice D describes an induction motor or DC shunt motor; Choice A and Choice B describe a DC series motor.",
      "calculatorTip": "Synchronous motor steady-state speed depends ONLY on $f$ and $P$ ($N_s = 120f/P$)—never on load torque (until overload causes it to lose synchronism and pull out!).",
      "trap": "A heavier shaft load increases a synchronous motor's **torque angle $\\delta$**, NOT its slip—average shaft speed remains exact $N_s$."
    },
    {
      "id": "gfee2-159",
      "number": 159,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Synchronous Speed Calculation",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The synchronous speed of a $50\\text{ Hz}$, 10-pole synchronous motor is:",
      "choices": [
        "$150\\text{ rpm}$",
        "$600\\text{ rpm}$",
        "$500\\text{ rpm}$",
        "$1{,}000\\text{ rpm}$"
      ],
      "answerIndex": 1,
      "solution": "Apply the synchronous speed formula $N_s = \\frac{120 f}{P} = \\frac{120 \\times 50}{10} = \\mathbf{600\\text{ rpm}}$ (Choice B). Choice C forgets the factor of $1.2$ ($50 \\times 10$); Choice A divides by $40$ instead of $10$; Choice D corresponds to a 6-pole $50\\text{ Hz}$ motor.",
      "calculatorTip": "Key `120 * 50 / 10 = 600 rpm` (watch the given frequency: $50\\text{ Hz}$ here, NOT $60\\text{ Hz}$!).",
      "trap": "Many REE candidates automatically plug $f = 60\\text{ Hz}$ out of habit ($120 \\times 60 / 10 = 720\\text{ rpm}$)—always read whether the prompt specifies $50\\text{ Hz}$ or $60\\text{ Hz}$!"
    },
    {
      "id": "gfee2-160",
      "number": 160,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Pole Count from Synchronous Speed",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "A synchronous motor connected to a $50\\text{ Hz}$ supply runs at $1{,}000\\text{ rpm}$. How many poles must it have?",
      "choices": [
        "8",
        "10",
        "6",
        "4"
      ],
      "answerIndex": 2,
      "solution": "Rearrange $N_s = \\frac{120 f}{P}$ to solve for pole count: $P = \\frac{120 f}{N_s} = \\frac{120 \\times 50}{1{,}000} = \\frac{6{,}000}{1{,}000} = \\mathbf{6\\text{ poles}}$ (Choice C). Check the distractors at $50\\text{ Hz}$: 4 poles gives $1{,}500\\text{ rpm}$ (Choice D), 8 poles gives $750\\text{ rpm}$ (Choice A), and 10 poles gives $600\\text{ rpm}$ (Choice B).",
      "calculatorTip": "Key `120 * 50 / 1000 = 6`. Note that pole count $P$ must always be an even positive integer ($2, 4, 6, 8, \\dots$).",
      "trap": "At $50\\text{ Hz}$, memorize the fast pole table: $2\\text{P} = 3{,}000$, $4\\text{P} = 1{,}500$, $6\\text{P} = 1{,}000$, $8\\text{P} = 750$, $10\\text{P} = 600\\text{ rpm}$."
    },
    {
      "id": "gfee2-161",
      "number": 161,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Pull-Out Power Angle",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Neglecting armature resistance, the maximum mechanical power developed by a cylindrical-rotor synchronous motor occurs at a coupling (torque) angle $\\delta$ of:",
      "choices": [
        "$90^\\circ$",
        "$180^\\circ$",
        "$0^\\circ$",
        "$45^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "Neglecting small $R_a$, developed power obeys $P = \\frac{3 V_\\phi E_f}{X_s}\\sin\\delta$, which reaches its maximum pull-out value when $\\sin\\delta = 1$, at **$\\delta = 90^\\circ$** (Choice A). At $0^\\circ$ (Choice C) and $180^\\circ$ (Choice B), $\\sin\\delta = 0$ gives zero developed power; at $45^\\circ$ (Choice D), power is only $0.707\\,P_{\\max}$.",
      "calculatorTip": "Pull-out limit (cylindrical rotor, $R_a \\approx 0$): $\\delta = 90^\\circ$, $P_{\\max} = \\frac{3 V_\\phi E_f}{X_s} = \\frac{V_L E_L}{X_s}$ (with finite $R_a$, peak occurs at $\\delta = \\tan^{-1}(X_s/R_a)$ slightly below $90^\\circ$).",
      "trap": "Beyond $\\delta = 90^\\circ$, further load torque reduces developed torque and the motor immediately loses synchronism (pulls out of step and stalls)!"
    },
    {
      "id": "gfee2-162",
      "number": 162,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Short-Pitch Alternator Factor",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "A 3-phase, 4-pole, 24-slot alternator has its armature coils short-pitched by 1 slot. Its pitch factor $k_p$ is:",
      "choices": [
        "$0.940$",
        "$1.000$",
        "$0.960$",
        "$0.966$"
      ],
      "answerIndex": 3,
      "solution": "Find slots per pole: $24 / 4 = 6\\text{ slots/pole}$. Electrical slot angle is $\\gamma = 180^\\circ / 6 = 30^\\circ/\\text{slot}$. Short-pitching by $1$ slot gives chording angle $\\alpha = 1 \\times 30^\\circ = 30^\\circ$, so $k_p = \\cos(\\alpha/2) = \\cos(15^\\circ) \\approx \\mathbf{0.9659 \\approx 0.966}$ (Choice D). Choice B is for full-pitch ($\\alpha = 0^\\circ$); Choice C and Choice A do not match $\\cos 15^\\circ$ (note $0.940 \\approx \\cos 20^\\circ$).",
      "calculatorTip": "Step-by-step: $\\text{slots/pole} = 24/4 = 6 \\implies \\gamma = 180^\\circ/6 = 30^\\circ \\implies \\alpha = 30^\\circ \\implies k_p = \\cos(30^\\circ/2) = \\cos 15^\\circ = 0.966$.",
      "trap": "Don't forget to divide $\\alpha$ by **$2$** inside $k_p = \\cos(\\alpha/2)$—plugging $\\cos(30^\\circ)$ gives $0.866$ instead of $0.966$!"
    },
    {
      "id": "gfee2-163",
      "number": 163,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronous Motor PF Flexibility",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "By adjusting its DC field excitation, a synchronous motor is capable of operating at:",
      "choices": [
        "Both lagging and leading power factors (as well as unity)",
        "Lagging power factor only",
        "Leading power factor only",
        "None of these"
      ],
      "answerIndex": 0,
      "solution": "Varying DC field current $I_f$ sweeps a synchronous motor smoothly across all power factors: under-excited gives **lagging** PF, normal excitation gives **unity** PF (minimum $I_a$), and over-excited gives **leading** PF—so it can operate at **both lagging and leading power factors** (Choice A). Choice B describes an induction motor; Choice C and Choice D are false.",
      "calculatorTip": "Synchronous motor V-curve: left of bottom = under-excited (**lagging**); bottom = normal (**unity**); right of bottom = over-excited (**leading**).",
      "trap": "Synchronous motors are famous for leading-PF correction, which tempts some students to pick 'leading only'—they can run lagging, unity, OR leading depending on $I_f$!"
    },
    {
      "id": "gfee2-164",
      "number": 164,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Why Synchronous Motors Need Starters",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "A pure synchronous motor (without damper windings or an external starter) is not inherently self-starting because:",
      "choices": [
        "Rotor inertia prevents any instantaneous torque from accelerating the rotor to synchronous speed in one half-cycle",
        "The rotating magnetic field is produced only by $50\\text{ Hz}$ currents",
        "The stator rotating magnetic field does not have enough poles",
        "External starting devices are absent from the supply panel"
      ],
      "answerIndex": 0,
      "solution": "At standstill, the stator magnetic field sweeps past the stationary DC rotor poles at full synchronous speed, creating alternating forward and reverse torque pulses whose average over a full cycle is zero—because of rotor inertia, **the force cannot accelerate the rotor to synchronous speed instantaneously** before the poles reverse (Choice A). Choice C and Choice B are physically false; Choice D is circular (it doesn't explain the physical reason **why** a starter is needed).",
      "calculatorTip": "Physical intuition: trying to lock a stationary DC magnet onto a $60\\text{ Hz}$ spinning stator field is like trying to jump onto a train moving at full speed—you must first spin the rotor up near $N_s$ (using **damper/amortisseur windings** as an induction start)!",
      "trap": "Remember: average starting torque of a pure synchronous motor is exact **zero** (pulses alternate $+$ and $-$ at $50/60\\text{ Hz}$)."
    },
    {
      "id": "gfee2-165",
      "number": 165,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Pole-Changing Speed Scaling",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "If the stator windings of a synchronous motor are reconnected so that the number of magnetic poles is cut in half (at fixed supply frequency), the rotor speed:",
      "choices": [
        "Decreases to half the original value",
        "Tends to become zero",
        "Increases to two times the original value",
        "Remains the same as the original value"
      ],
      "answerIndex": 2,
      "solution": "From $N_s = \\frac{120 f}{P}$, speed is **inversely** proportional to pole count $P$. Halving $P$ ($P' = P/2$) doubles synchronous speed: $N_s' = \\frac{120 f}{P/2} = 2 N_s$—it **increases to two times the original value** (Choice C). Choice A assumes direct proportionality instead of inverse; Choice D and Choice B contradict $N_s = 120f/P$.",
      "calculatorTip": "Example at $60\\text{ Hz}$: reconnecting from 4 poles ($1{,}800\\text{ rpm}$) to 2 poles ($3{,}600\\text{ rpm}$) doubles the speed.",
      "trap": "Fewer poles = **higher** speed; more poles = **lower** speed ($N_s \\propto 1/P$)."
    },
    {
      "id": "gfee2-166",
      "number": 166,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronous Motor Load Response Mechanism",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "In a synchronous motor running at constant field excitation, when mechanical shaft load increases, the motor draws more armature current because:",
      "choices": [
        "Speed drops continuously, reducing back EMF magnitude $|E_f|$",
        "The rotor shifts backward in phase (increasing torque angle $\\delta$), widening the net voltage $|\\mathbf{V}_\\phi - \\mathbf{E}_f|$",
        "Supply voltage automatically rises to match load",
        "The rotor strengthens the stator rotating magnetic field"
      ],
      "answerIndex": 1,
      "solution": "Unlike a DC or induction motor, a synchronous motor stays locked at exact speed $N_s$, so back EMF magnitude $|E_f|$ stays constant at fixed $I_f$ (ruling out Choice A). Instead, extra shaft load pulls **the rotor backward slightly in phase** (increasing torque angle $|\\delta|$), which widens the phasor difference $\\mathbf{E}_R = \\mathbf{V}_\\phi - \\mathbf{E}_f$ and draws larger armature current $\\mathbf{I}_a = \\mathbf{E}_R / \\mathbf{Z}_s$ (Choice B). Choice D and Choice C are physically false.",
      "calculatorTip": "Key contrast: **DC motor** takes load by slowing down ($|E_b|\\downarrow$); **Synchronous motor** keeps $N = N_s$ and $|E_f|$ fixed, taking load strictly by increasing **phase angle $\\delta$**!",
      "trap": "Do not pick Choice A—that describes a **DC shunt motor**, NOT a synchronous motor whose steady-state speed and $|E_f|$ remain fixed!"
    },
    {
      "id": "gfee2-167",
      "number": 167,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronizing Power Coefficient",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The synchronizing power (stiffness) coefficient $P_{\\text{syn}} = dP/d\\delta$ of a cylindrical-rotor synchronous machine is:",
      "choices": [
        "Equal to the synchronous reactance",
        "Inversely proportional to the synchronous reactance",
        "Directly proportional to the synchronous reactance",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "Differentiating the power-angle equation $P = \\frac{3 V_\\phi E_f}{X_s}\\sin\\delta$ with respect to $\\delta$ yields the synchronizing power coefficient $P_{\\text{syn}} = \\frac{dP}{d\\delta} = \\frac{3 V_\\phi E_f}{X_s}\\cos\\delta$, which is **inversely proportional to synchronous reactance $X_s$** (Choice B). Lower $X_s$ gives stronger synchronizing stiffness and higher stability margin. Choice A, Choice C, and Choice D contradict this formula.",
      "calculatorTip": "Lower $X_s$ (larger air gap / higher short-circuit ratio SCR) $\\implies$ stiffer synchronizing torque ($P_{\\text{syn}} \\propto 1/X_s$) and higher pull-out limit!",
      "trap": "Never think large reactance $X_s$ increases synchronizing strength—$X_s$ sits in the **denominator** of both $P_{\\max}$ and $P_{\\text{syn}}$!"
    },
    {
      "id": "gfee2-168",
      "number": 168,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Synchronous Motor Running Speed",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "In normal steady-state operation, a synchronous motor always runs at:",
      "choices": [
        "The exact synchronous speed",
        "A speed slightly less than synchronous speed",
        "A speed slightly greater than synchronous speed",
        "None of these"
      ],
      "answerIndex": 0,
      "solution": "Once pulled into synchronism, a synchronous motor stays magnetically locked to the stator rotating field and always runs at **the exact synchronous speed** $N_s = 120f/P$ (zero slip) (Choice A). Choice B describes an **induction motor**; Choice C describes an **induction generator**; Choice D is false.",
      "calculatorTip": "Speed signatures: **Induction motor** $N_r < N_s$; **Synchronous motor** $N_r = N_s$; **Induction generator** $N_r > N_s$.",
      "trap": "If a synchronous motor ever slows below $N_s$ steadily, it has lost synchronism (pulled out) and must be tripped off to avoid severe stator/damper overheating."
    },
    {
      "id": "gfee2-169",
      "number": 169,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Inherent Starting Capability",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "Pure three-phase synchronous motors (without auxiliary damper/starting windings) are inherently:",
      "choices": [
        "Not self-starting",
        "Essentially self-starting with high starting torque",
        "Self-starting",
        "None of these"
      ],
      "answerIndex": 0,
      "solution": "Without damper (amortisseur) bars, a pony motor, or a variable-frequency drive, a synchronous motor produces zero average torque at standstill and is inherently **not self-starting** (Choice A). Choice C, Choice B, and Choice D contradict this basic property (in practice, damper windings are embedded in the pole faces to start it like a squirrel-cage induction motor first).",
      "calculatorTip": "Dual job of **damper / amortisseur windings**: (1) make synchronous motors **self-starting** via induction torque, and (2) **damp out hunting** oscillations!",
      "trap": "3-phase **induction** motors are inherently self-starting; 3-phase **synchronous** motors are NOT inherently self-starting!"
    },
    {
      "id": "gfee2-170",
      "number": 170,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Over-Excited Synchronous Motor Current",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "An over-excited synchronous motor draws:",
      "choices": [
        "Lagging current",
        "Leading current",
        "Both lagging and leading current simultaneously",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "When DC field current is raised above normal excitation ($E_f \\cos\\delta > V_\\phi$), the phasor $\\mathbf{I}_a = (\\mathbf{V}_\\phi - \\mathbf{E}_f)/(jX_s)$ rotates ahead of $\\mathbf{V}_\\phi$, so an over-excited synchronous motor takes **leading current** (Choice B)—behaving like a rotating capacitor bank to improve plant power factor! Choice A occurs when the motor is **under-excited**; Choice C and Choice D are impossible at a single operating point.",
      "calculatorTip": "Over-excited synchronous motor = **leading current** (supplies VARs to the bus). Unloaded over-excited synchronous motor = **synchronous condenser**!",
      "trap": "Do not mix up generator vs. motor sign conventions: over-excited **motor** $\\to$ **leading** current; over-excited **alternator** $\\to$ **lagging** current."
    },
    {
      "id": "gfee2-171",
      "number": 171,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Loss of Excitation (Unloaded Salient Pole)",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "When the DC field excitation of an **unloaded salient-pole** synchronous motor is suddenly disconnected, the motor:",
      "choices": [
        "Continues to run at the same synchronous speed",
        "Runs steadily at a lower sub-synchronous speed",
        "Immediately stops",
        "Accelerates to a very high runaway speed"
      ],
      "answerIndex": 0,
      "solution": "A salient-pole rotor has unequal direct-axis and quadrature-axis reluctances ($X_d > X_q$), producing **reluctance torque** $T_{\\text{rel}} \\propto \\left(\\frac{1}{X_q} - \\frac{1}{X_d}\\right)\\sin(2\\delta)$ even when DC excitation drops to zero ($E_f = 0$). Because the motor is **unloaded**, reluctance torque easily overcomes friction and windage, so it **continues to run at the same synchronous speed** as a reluctance motor (Choice A). Choice C would happen under heavy load or on a cylindrical rotor; Choice B is false because reluctance torque is strictly synchronous; Choice D describes a **DC shunt/series motor**, never an AC synchronous motor!",
      "calculatorTip": "Watch the huge contrast: **DC shunt motor** losing field $\\to$ **runaway overspeed**; **unloaded salient-pole AC synchronous motor** losing field $\\to$ **keeps running at exact $N_s$** via reluctance torque!",
      "trap": "Do not pick 'very high speed' (Choice D)—that runaway hazard belongs to **DC** shunt motors ($N \\propto E_b/\\Phi$), NOT AC synchronous motors locked to grid frequency!"
    },
    {
      "id": "gfee2-172",
      "number": 172,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Salient-Pole Reluctance Operation",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "A 3-phase, $400\\text{ V}$, $50\\text{ Hz}$ salient-pole synchronous motor is running at no load. If a break occurs in its DC field excitation winding:",
      "choices": [
        "The motor will immediately stop",
        "The motor will continue running as a reluctance motor at the rated synchronous RPM",
        "The motor will run as a reluctance motor at a lower RPM",
        "The stator winding will immediately burn out at no load"
      ],
      "answerIndex": 1,
      "solution": "Even with zero DC excitation ($E_f = 0$), the projecting salient poles align with the minimum-reluctance axis of the stator's $50\\text{ Hz}$ rotating field, generating reluctance torque ($\\propto \\sin 2\\delta$) sufficient to carry no-load losses—so **the motor continues running as a reluctance motor at the rated synchronous RPM** (Choice B), drawing lagging magnetizing current from the AC supply. Choice A and Choice D fail at no load; Choice C is false because reluctance torque locks strictly to synchronous speed $N_s$.",
      "calculatorTip": "Salient-pole power equation: $P = \\frac{3 V E_f}{X_d}\\sin\\delta + \\frac{3 V^2}{2}\\left(\\frac{1}{X_q} - \\frac{1}{X_d}\\right)\\sin(2\\delta)$ — the second term survives when $E_f = 0$!",
      "trap": "A **reluctance motor** is a **synchronous** machine—it runs at exact rated synchronous speed $N_s$, never at a lower slip speed!"
    },
    {
      "id": "gfee2-173",
      "number": 173,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Concept/Twist",
      "twistType": "Reversing Synchronous Motor Field",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "A 3-phase synchronous motor is running clockwise. If the polarity (direction) of its DC rotor field current is reversed:",
      "choices": [
        "The motor will reverse and run counter-clockwise",
        "The motor will continue to run in the same clockwise direction",
        "The stator winding will immediately burn out",
        "The motor will permanently stop"
      ],
      "answerIndex": 1,
      "solution": "The direction of rotation of a 3-phase synchronous motor is fixed solely by the direction of the **stator rotating magnetic field** (set by the 3-phase supply sequence). Reversing DC field current merely swaps North and South poles on the rotor: the rotor briefly slips by one pole pitch ($180^\\circ$ electrical) to lock opposite poles onto the same clockwise stator field, and **the motor continues to run in the same clockwise direction** (Choice B). To reverse rotation (Choice A), you must swap any **two** 3-phase stator supply leads; Choice D and Choice C are false.",
      "calculatorTip": "To reverse ANY 3-phase AC motor (induction OR synchronous): **interchange any two stator supply phases**—reversing DC rotor excitation will NOT reverse rotation!",
      "trap": "Do not apply DC-motor reversal logic here—reversing field polarity reverses a **DC** motor, but a 3-phase **synchronous** motor keeps spinning in the direction of its stator rotating field!"
    },
    {
      "id": "gfee2-174",
      "number": 174,
      "subtopic": "Alternators & Synchronous Motors",
      "category": "Computation",
      "twistType": "Synchronous Motor Speed Regulation",
      "sourceTag": "G-Forms · GF-EE-22 (GF-EE-22-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Alternators & Synchronous Motors"
      ],
      "prompt": "The percent speed regulation of a three-phase synchronous motor (at constant supply frequency) is:",
      "choices": [
        "$5\\%$",
        "$1\\%$",
        "Zero",
        "$0.4\\%$"
      ],
      "answerIndex": 2,
      "solution": "Speed regulation is defined as $\\%\\text{SR} = \\frac{N_{\\text{NL}} - N_{\\text{FL}}}{N_{\\text{FL}}} \\times 100\\%$. Because a synchronous motor runs at the exact same synchronous speed at both no load and full load ($N_{\\text{NL}} = N_{\\text{FL}} = N_s$), $\\%\\text{SR} = \\frac{N_s - N_s}{N_s} \\times 100\\% = \\mathbf{0\\%}$ (**zero**) (Choice C). Choice A, Choice B, and Choice D correspond to motors with nonzero full-load slip/droop (such as induction or DC shunt motors).",
      "calculatorTip": "Zero slip from no load to full load $\\implies$ exact **$0\\%$ speed regulation** (perfect constant-speed drive!).",
      "trap": "Do not confuse synchronous motor **speed regulation** (always exact **$0\\%$**) with synchronous alternator **voltage regulation** (which is nonzero and depends on load PF)."
    },
    {
      "id": "gfee2-175",
      "number": 175,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Commutatorless Motor Identification",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "Which of the following electric motors does **NOT** have a commutator?",
      "choices": [
        "AC series (universal) motor",
        "Repulsion motor",
        "Induction motor",
        "DC shunt motor"
      ],
      "answerIndex": 2,
      "solution": "An **induction motor** transfers power inductively across the air gap to a squirrel-cage or slip-ring rotor and has **no commutator** (Choice C). By contrast, a repulsion motor (Choice B, shorted brushes on a commutator), a DC shunt motor (Choice D), and an AC series / universal motor (Choice A) all require a segmented copper commutator and carbon brushes.",
      "calculatorTip": "Brushless/commutatorless ruggedness is the #1 reason 3-phase squirrel-cage induction motors dominate industry.",
      "trap": "Remember that **repulsion motors** and **AC series (universal) motors** are single-phase AC **commutator** motors—only the **induction motor** has no commutator!"
    },
    {
      "id": "gfee2-176",
      "number": 176,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Air-Gap Rotor Power Transfer",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "The rotor of an induction motor receives its operating power from the stator via:",
      "choices": [
        "Slip rings feeding external power",
        "Electromagnetic (magnetic) induction",
        "Direct connection to the AC line voltage",
        "A centrifugal switch"
      ],
      "answerIndex": 1,
      "solution": "An induction motor operates like a rotating transformer: the stator's spinning magnetic field induces EMF and current in the rotor bars across the air gap by **electromagnetic (magnetic) induction** (Choice B), with no electrical supply wired to the rotor. Choice C is false; Choice A (slip rings on a wound-rotor motor) only inserts external starting resistance and does not supply power; Choice D merely disconnects a single-phase motor's auxiliary starting winding.",
      "calculatorTip": "That is literally why it is called an **induction** motor—rotor power ($P_{\\text{ag}}$) crosses the air gap purely by magnetic induction!",
      "trap": "Even in a **slip-ring (wound-rotor)** induction motor, the slip rings connect to an external **resistor bank**, NOT to the AC power line!"
    },
    {
      "id": "gfee2-177",
      "number": 177,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Induction Motor Phase Configurations",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "Induction motors are designed and manufactured for operation on:",
      "choices": [
        "Two-phase supplies",
        "Three-phase supplies",
        "Single-phase supplies",
        "All of the above"
      ],
      "answerIndex": 3,
      "solution": "Induction motors are built for **all of the above** (Choice D): **three-phase** units (Choice B) power industrial pumps, fans, and conveyors; **single-phase** units (Choice C, split-phase, capacitor-start, shaded-pole) power appliances and HVAC; and **two-phase** induction motors (Choice A) are used in AC control servomotors and legacy quadrature-phase systems.",
      "calculatorTip": "All three configurations use electromagnetic induction across an air gap—3-phase and 2-phase naturally generate a rotating field, while 1-phase uses an auxiliary/shaded starting winding.",
      "trap": "Do not overlook **two-phase** induction servomotors—induction motors exist in single-phase, two-phase, AND three-phase designs!"
    },
    {
      "id": "gfee2-178",
      "number": 178,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Induction Motor Sub-Synchronous Speed",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "During normal motoring operation, the rotor shaft speed $N_r$ of an induction motor is:",
      "choices": [
        "Equal to the synchronous speed",
        "Determined solely by frequency and number of poles",
        "Faster than the synchronous speed",
        "Slower than the synchronous speed"
      ],
      "answerIndex": 3,
      "solution": "An induction motor requires nonzero slip ($s = (N_s - N_r)/N_s > 0$) so the rotating stator field cuts the rotor conductors and induces rotor current and torque—therefore its rotor speed is always **slower than the synchronous speed** ($N_r = (1 - s)N_s < N_s$) (Choice D). Choice A gives zero induced rotor EMF and zero torque; Choice C ($N_r > N_s, s < 0$) corresponds to an **induction generator**; Choice B defines **synchronous speed** $N_s$, whereas $N_r$ also depends on shaft load (slip).",
      "calculatorTip": "Induction motor = **asynchronous motor**: always runs just below $N_s$ (typically $2\\%\\text{–}5\\%$ slip at full load).",
      "trap": "If $N_r$ ever reached $N_s$, relative speed $(N_s - N_r)$ would drop to zero, cutting rotor current and torque to zero!"
    },
    {
      "id": "gfee2-179",
      "number": 179,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Induction vs Synchronous Rotor Current",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "An induction motor differs fundamentally from a synchronous motor in that:",
      "choices": [
        "Current is directly conducted into its rotor from a DC exciter",
        "It does not require a rotating magnetic field",
        "Current is induced electromagnetically in its rotor",
        "It requires an external DC source for its rotor"
      ],
      "answerIndex": 2,
      "solution": "Both 3-phase induction and synchronous motors rely on a stator rotating magnetic field (ruling out Choice B), but they differ in how rotor current arises: a synchronous motor conducts DC excitation into its rotor (Choice D, Choice A), whereas in an induction motor **current is induced electromagnetically in its rotor** across the air gap (Choice C).",
      "calculatorTip": "Synchronous motor = **DC-excited rotor** ($N = N_s$); Induction motor = **magnetically induced rotor current** ($N < N_s$).",
      "trap": "Both motor families use the exact same 3-phase distributed **stator** producing a rotating magnetic field—the defining difference lives in the **rotor**!"
    },
    {
      "id": "gfee2-180",
      "number": 180,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Reversing 3-Phase Induction Motor",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "To reverse the direction of rotation of a three-phase induction motor, it is necessary to:",
      "choices": [
        "Reverse the polarity of the rotor bars",
        "Increase the resistance of the rotor circuit",
        "Interchange (cycle) all three supply line connections",
        "Interchange any two of the three supply line connections"
      ],
      "answerIndex": 3,
      "solution": "Swapping **any two of the three supply line connections** (e.g., swapping A and B) reverses the supply phase sequence ($ABC \\to ACB$), which immediately reverses the stator rotating magnetic field and reverses rotor rotation (Choice D). Choice C (cycling all three leads $A \\to B \\to C \\to A$) keeps the **exact same** phase sequence ($ABC = BCA = CAB$); Choice A is meaningless for induced AC rotor currents; Choice B changes torque/slip, not direction.",
      "calculatorTip": "Swapping **2 wires** reverses phase sequence ($ABC \\to ACB$); rotating all **3 wires** leaves phase sequence unchanged!",
      "trap": "Never pick 'interchange all three' (Choice C)—cyclic permutation of 3 phases preserves the rotation direction completely!"
    },
    {
      "id": "gfee2-181",
      "number": 181,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Squirrel-Cage vs Slip-Ring Hardware",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "A squirrel-cage induction motor differs structurally from a wound-rotor (slip-ring) induction motor in that the squirrel-cage motor has no:",
      "choices": [
        "Windings on the stator",
        "Rotating part",
        "Rotor conductors/winding",
        "Slip rings"
      ],
      "answerIndex": 3,
      "solution": "A squirrel-cage rotor uses permanently shorted aluminum or copper bars cast with end rings, so it has **no slip rings** (and no brushes or external rotor rheostat) (Choice D). Both types have a rotating rotor (Choice B), rotor conductors/winding (Choice C), and identical 3-phase stator windings (Choice A).",
      "calculatorTip": "**Squirrel-cage** = permanently shorted bars, **no slip rings**, rugged/low cost; **Wound-rotor** = 3-phase insulated rotor coils brought out to **3 slip rings** for external starting resistors.",
      "trap": "A squirrel-cage rotor **does** have a rotor winding (formed by the shorted cage bars and end rings)—what it lacks are **slip rings and brushes**!"
    },
    {
      "id": "gfee2-182",
      "number": 182,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Inferring Pole Count from No-Load Speed",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "If the no-load speed of a squirrel-cage induction motor connected to a three-phase, $50\\text{ Hz}$ supply is $740\\text{ rpm}$, how many poles does the motor have?",
      "choices": [
        "8 poles",
        "6 poles",
        "2 poles",
        "4 poles"
      ],
      "answerIndex": 0,
      "solution": "An induction motor runs just below its synchronous speed $N_s = 120f/P$. At $50\\text{ Hz}$, check the standard synchronous speeds: 2 poles $= 3{,}000\\text{ rpm}$ (Choice C), 4 poles $= 1{,}500\\text{ rpm}$ (Choice D), 6 poles $= 1{,}000\\text{ rpm}$ (Choice B), and **8 poles** $= \\frac{120(50)}{8} = \\mathbf{750\\text{ rpm}}$ (Choice A). Because $740\\text{ rpm}$ sits just below $750\\text{ rpm}$ ($s = (750 - 740)/750 = 1.33\\%$), the motor must have **8 poles** (Choice A).",
      "calculatorTip": "Shortcut: compute $120(50)/740 = 8.11$, then pick the nearest **even integer below** it ($\\mathbf{8}$ poles) so $N_s > N_r$!",
      "trap": "Because $N_r < N_s$, always round $120f/N_r$ **down** to the nearest even integer pole count (never up, which would make $N_s < N_r$)!"
    },
    {
      "id": "gfee2-183",
      "number": 183,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "DOL Squirrel-Cage Starting Trait",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "When started direct-on-line (DOL) at full voltage, a standard squirrel-cage induction motor typically exhibits:",
      "choices": [
        "Near-zero starting current",
        "Adjustable external rotor-resistance starting torque",
        "Zero starting torque",
        "Very high starting current"
      ],
      "answerIndex": 3,
      "solution": "At standstill ($s = 1$), rotor impedance is very low and no speed-dependent back EMF limits current, so direct-on-line starting of a squirrel-cage motor draws a **very high starting current** (typically $5\\times\\text{–}8\\times$ full-load current) (Choice D). Choice C describes a pure synchronous motor, not a 3-phase squirrel-cage motor; Choice A states the opposite of DOL inrush; Choice B is a feature of **wound-rotor (slip-ring)** motors, not squirrel-cage motors.",
      "calculatorTip": "High DOL inrush ($5\\text{–}8\\times I_{\\text{fl}}$) is why large squirrel-cage motors use **Y–$\\Delta$** ($I_{\\text{st}}/3$), **autotransformer** ($k^2 I_{\\text{DOL}}$), or **VFD/soft-starter** starting!",
      "trap": "Do not pick 'zero starting torque' (Choice C)—a 3-phase squirrel-cage induction motor is inherently self-starting with moderate starting torque ($\\sim 1.0\\text{–}1.5\\times T_{\\text{fl}}$), paired with **high starting current**."
    },
    {
      "id": "gfee2-184",
      "number": 184,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Induction Motor Speed-Load Droop",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "Just like a DC shunt motor, the rotor speed of a three-phase induction motor operating in its normal stable region ($0 < s < s_{\\max T}$):",
      "choices": [
        "Decreases slightly with an increase in shaft load",
        "Decreases with a decrease in shaft load",
        "Increases with an increase in shaft load",
        "None of the above is true"
      ],
      "answerIndex": 0,
      "solution": "In the stable motoring region, heavier shaft load torque briefly slows the rotor so relative flux-cutting speed $(N_s - N_r)$ widens—raising slip $s$, induced rotor current, and electromagnetic torque until equilibrium returns. Thus rotor speed **decreases slightly with an increase in shaft load** (Choice A) (typically $2\\%\\text{–}5\\%$ droop from no load to full load, matching a DC shunt motor). Choice C, Choice B, and Choice D reverse or deny this stable negative speed-torque slope.",
      "calculatorTip": "Load $\\uparrow \\implies N_r \\downarrow \\implies s \\uparrow \\implies f_r = sf \\uparrow, I_2 \\uparrow, T_{\\text{dev}} \\uparrow$ (while $N_s = 120f/P$ stays rock-steady!).",
      "trap": "Heavier load slightly slows the **rotor speed $N_r$**, NEVER the **synchronous speed $N_s$**!"
    },
    {
      "id": "gfee2-185",
      "number": 185,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Motoring Speed vs Stator Field",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "In a three-phase induction motor operating in the motoring mode:",
      "choices": [
        "The rotor runs at a speed always higher than the speed of the stator field",
        "The rotor runs at a speed equal to the speed of the stator field",
        "The rotor runs at a speed always less than the speed of the stator field",
        "The rotor can run either slower or faster than the stator field during motoring"
      ],
      "answerIndex": 2,
      "solution": "To absorb electrical power and produce forward motoring torque, an induction motor must have positive slip ($0 < s < 1$), meaning **the rotor always runs slower than the rotating stator magnetic field** ($N_r < N_s$) (Choice C). At $N_r = N_s$ (Choice B), torque drops to zero; at $N_r > N_s$ (Choice A, Choice D), slip turns negative and the machine acts as an **induction generator / regenerative brake** rather than a motor.",
      "calculatorTip": "Three slip zones: $0 < s \\le 1$ ($N_r < N_s$) = **Motoring**; $s < 0$ ($N_r > N_s$) = **Generating**; $s > 1$ ($N_r < 0$) = **Plugging/Braking**.",
      "trap": "Keep the operating mode straight—running above $N_s$ turns the machine into a **generator**, so as a **motor**, $N_r$ is strictly $< N_s$."
    },
    {
      "id": "gfee2-186",
      "number": 186,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Voltage-Squared Torque Law",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "At a given slip $s$ in a 3-phase induction motor (below magnetic saturation), the developed electromagnetic torque:",
      "choices": [
        "Decreases with an increase in supply voltage",
        "Either increases or decreases depending only on frequency",
        "Increases with an increase in supply voltage",
        "Has no relation to supply voltage"
      ],
      "answerIndex": 2,
      "solution": "Electromagnetic torque of an induction motor is proportional to the **square of the applied stator voltage** ($T \\propto V^2$) at any given slip—so developed torque (including starting and pull-out torque) **increases quadratically with an increase in supply voltage** (Choice C). Choice A, Choice D, and Choice B all contradict the fundamental $T \\propto V^2$ relation.",
      "calculatorTip": "Torque scaling check: a $10\\%$ voltage dip ($V_2 = 0.90 V_1$) drops torque to $0.90^2 = 81\\%$ (a $19\\%$ loss!); a $10\\%$ rise boosts torque capacity by $21\\%$.",
      "trap": "Remember the **square** on voltage ($T \\propto V^2$): induction motor torque is far more sensitive to supply voltage sags than linear scaling would suggest!"
    },
    {
      "id": "gfee2-187",
      "number": 187,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Maximum Torque Slip Condition",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "Neglecting stator impedance, the developed torque of a three-phase induction motor under running conditions reaches its maximum (pull-out) value at the slip $s$ that makes:",
      "choices": [
        "Running rotor reactance per phase greater than rotor resistance per phase",
        "Running rotor reactance per phase equal to rotor resistance per phase",
        "Running rotor reactance per phase less than rotor resistance per phase",
        "Slip independent of rotor resistance"
      ],
      "answerIndex": 1,
      "solution": "Setting $dT/ds = 0$ (neglecting stator $R_1, X_1$) gives breakdown slip $s_{\\max T} = R_2 / X_{20} \\iff s X_{20} = R_2$—meaning peak torque occurs when **running rotor reactance per phase ($s X_{20}$) equals rotor resistance per phase ($R_2$)** (Choice B) (giving a rotor phase angle of $45^\\circ$, $\\text{PF}_2 = 0.707$). Choice A and Choice C correspond to slips above or below breakdown; Choice D confuses breakdown **slip** (directly proportional to $R_2$) with breakdown **torque magnitude** $T_{\\max}$ (which is independent of $R_2$!).",
      "calculatorTip": "Clean breakdown rule: $s_{\\max T} = R_2 / X_{20} \\iff X_{r,\\text{run}} = R_2$ (to get $T_{\\max}$ right at startup $s = 1$, add external rotor resistance until $R_{2,\\text{tot}} = X_{20}$!).",
      "trap": "Do not confuse **$s_{\\max T}$** (proportional to $R_2$) with **$T_{\\max}$** (independent of $R_2$)—changing rotor resistance shifts **where** peak torque happens, not **how tall** it is!"
    },
    {
      "id": "gfee2-188",
      "number": 188,
      "subtopic": "Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Accidental Phase Swap Maintenance",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "Two of the three power supply leads to a 3-phase induction motor are accidentally interchanged during reconnection after maintenance. When re-energized, the motor will:",
      "choices": [
        "Rotate in the reverse direction compared to before maintenance",
        "Lock at standstill",
        "Rotate in the same direction as before maintenance",
        "Fail to rotate"
      ],
      "answerIndex": 0,
      "solution": "Interchanging any two of the three supply leads reverses the phase sequence ($ABC \\leftrightarrow ACB$), which reverses the direction of the rotating stator magnetic field—causing the motor to **rotate in the reverse direction compared to before maintenance** (Choice A). Choice D and Choice B would happen only if a phase were left open (single-phasing at standstill); Choice C happens only if all three leads were shifted cyclically without swapping a pair.",
      "calculatorTip": "Field commissioning rule: always bump-test (jog) a 3-phase pump, fan, or compressor after reconnection to verify rotation direction before coupling full load!",
      "trap": "Unlike a single-phase motor, swapping two wires on a **three-phase** motor immediately reverses its rotation—potentially damaging centrifugal pumps or directional compressors."
    },
    {
      "id": "gfee2-189",
      "number": 189,
      "subtopic": "Induction Motors",
      "category": "Computation",
      "twistType": "Induction Motor Slip Calculation",
      "sourceTag": "G-Forms · GF-EE-23 (GF-EE-23-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Induction Motors"
      ],
      "prompt": "A $400\\text{ kW}$, 3-phase, $440\\text{ V}$, $50\\text{ Hz}$, 6-pole induction motor runs at $950\\text{ rpm}$ at full load. The per-unit slip of the motor is:",
      "choices": [
        "$0.10$",
        "$0.04$",
        "$0.05$",
        "$0.06$"
      ],
      "answerIndex": 2,
      "solution": "First compute synchronous speed: $N_s = \\frac{120 f}{P} = \\frac{120 \\times 50}{6} = 1{,}000\\text{ rpm}$. Then compute per-unit slip: $s = \\frac{N_s - N_r}{N_s} = \\frac{1{,}000 - 950}{1{,}000} = \\frac{50}{1{,}000} = \\mathbf{0.05}$ ($5\\%$) (Choice C). Choice D, Choice A, and Choice B correspond to $940$, $900$, and $960\\text{ rpm}$ respectively (note the $400\\text{ kW}$ and $440\\text{ V}$ nameplate ratings are extra given data not needed for slip).",
      "calculatorTip": "Key `Ns = 120 * 50 / 6 = 1000`; `(1000 - 950) / 1000 = 0.05`.",
      "trap": "Always divide $(N_s - N_r)$ by **$N_s$** ($1{,}000$), never by $N_r$ ($950$, which would give $0.0526$)—and ignore distractor nameplate numbers like kW and V when computing slip!"
    }
  ]
});
