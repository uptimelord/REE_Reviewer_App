window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "gforms_ee_inst_power",
  "title": "G-Forms EE Terms — Instruments, Breakers, Power Plants, T&D & Illumination (Verified Practice)",
  "shortTitle": "G-Forms EE Pt 3",
  "subject": "EE Professional Subjects",
  "weekTag": "G-Forms · EE Part 3",
  "recommendedMinutes": 150,
  "description": "187 independently verified practice questions curated from Telegram community Google Forms (GF-EE-24 to GF-EE-33) covering Electrical Measuring Instruments, Circuit Breakers, Power Generation & Economics, Transmission & Distribution, and Illumination — practice only, never an official PRC exam paper. 31 defective, ambiguous, or duplicate source candidates were quarantined.",
  "codes": {
    "G-Forms Past Boards & Terms": "G-Forms"
  },
  "questions": [
    {
      "id": "gfee3-001",
      "number": 1,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electrical Testing Safety First",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "When using any instrument for measurement or testing an electrical circuit, your ________ should be considered first.",
      "choices": [
        "Theoretical knowledge",
        "Dress",
        "Personal safety",
        "Surroundings"
      ],
      "answerIndex": 2,
      "solution": "Before touching probes to any energized or potentially energized circuit, **personal safety** (**Choice C**) is always the top priority (verifying meter CAT rating, probe insulation, de-energizing/LOTO, and PPE). Choice A guides how you interpret readings, Choice D is part of hazard assessment, and Choice B is only one subset of personal protective precautions—all serve the overarching priority of personal safety.",
      "calculatorTip": "Safety first rule: inspect probe leads, verify meter voltage/CAT category, and test-before-touch every single time.",
      "trap": "Do not overthink safety-priority questions—electrical codes (PEC/BOSH/NFPA 70E) always place personal safety ahead of equipment or theory."
    },
    {
      "id": "gfee3-002",
      "number": 2,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Instrument Resolution Definition",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "The resolution of an indicating instrument is:",
      "choices": [
        "The smallest change in the output reading due to drifting of the pointer",
        "The smallest change in applied stimulus that will indicate a detectable change in deflection",
        "The difference between various readings for different applied stimuli",
        "The difference between various readings for the same applied stimulus"
      ],
      "answerIndex": 1,
      "solution": "**Resolution** is the smallest incremental change in the measured input (applied stimulus) that produces a detectable change in the instrument's output deflection (**Choice B**). Choice A describes zero or span drift (an error, not resolution); Choice D describes lack of repeatability/precision for a fixed input; Choice C simply compares readings at unrelated input levels.",
      "calculatorTip": "Resolution = smallest detectable input step (for digital meters, 1 least significant digit/LSB); threshold = smallest detectable input starting from zero.",
      "trap": "Do not confuse **resolution** (smallest detectable step anywhere on the scale) with **repeatability/precision** (scatter among repeated readings of the same input)."
    },
    {
      "id": "gfee3-003",
      "number": 3,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "IEC / IS Accuracy Classes",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "What are the standard accuracy classes of industrial indicating measuring instruments (per IEC 60051 / IS 1248)?",
      "choices": [
        "Accuracy classes $1.0$, $0.2$, and $0.5$",
        "Accuracy classes $0.5$ and $1.0$",
        "Accuracy classes $0.5$, $1.0$, $1.5$, $2.5$, and $5$",
        "Accuracy classes $1.0$, $1.5$, $2.5$, and $5$"
      ],
      "answerIndex": 2,
      "solution": "Under IEC 60051 (and IS 1248), direct-acting indicating instruments span laboratory/precision classes ($0.05, 0.1, 0.2$) and industrial/switchboard classes **$0.5$, $1.0$, $1.5$, $2.5$, and $5$** (**Choice C**), where the class index states the maximum permissible error as a percentage of full scale. Choice A includes laboratory class $0.2$ while dropping common panel classes $1.5, 2.5, 5$; Choice B omits standard panel grades; Choice D omits precision industrial class $0.5$.",
      "calculatorTip": "Remember the IEC 60051 ladder: Lab standards ($0.05, 0.1, 0.2$) vs. Industrial/Switchboard ($0.5, 1.0, 1.5, 2.5, 5$). Lower number = tighter accuracy.",
      "trap": "A higher class number (like Class 5) means a WIDER error limit ($\\pm 5\\%$ of full scale), NOT better accuracy."
    },
    {
      "id": "gfee3-004",
      "number": 4,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Anti-Parallax Mirror Scale",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "What is the purpose of providing a mirror strip behind the pointer in analog measuring instruments?",
      "choices": [
        "Reading errors due to inclined observation are eliminated by removing parallax between the pointer and its image in the mirror",
        "With the help of the mirror it can be seen whether the pointer is bent or not",
        "The scale is illuminated through the mirror",
        "The mirror is semi-transparent so as to allow observation of the interior of the instrument"
      ],
      "answerIndex": 0,
      "solution": "Looking at an analog needle from an angle creates **parallax error** because the needle sits slightly above the printed dial. Lining up the knife-edge pointer directly over its reflection in the mirror forces your line of sight perpendicular to the scale, eliminating parallax error (**Choice A**). Choice C, Choice B, and Choice D invent non-existent illumination, bending-check, or see-through roles.",
      "calculatorTip": "Zero parallax rule: align your eye until the pointer completely hides its own mirror image before reading the scale.",
      "trap": "Parallax error is an observational (human/gross) reading error—not an electrical calibration error inside the coil."
    },
    {
      "id": "gfee3-005",
      "number": 5,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Ideal Meter Internal Resistance",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Which of the following statements about the internal resistance of measuring instruments is true?",
      "choices": [
        "The internal resistance of both ammeters and voltmeters should be very high",
        "The internal resistance of ammeters should be very small and that of voltmeters very high",
        "The internal resistance of both ammeters and voltmeters should be very small",
        "The internal resistance of ammeters should be very high and that of voltmeters very small"
      ],
      "answerIndex": 1,
      "solution": "An **ammeter** connects in **series**, so its internal resistance must be **very small** (ideally $0\\,\\Omega$) to avoid dropping voltage or reducing circuit current. A **voltmeter** connects in **parallel**, so its internal resistance must be **very high** (ideally $\\infty$) to avoid drawing shunt current and loading the circuit (**Choice B**). Choice D reverses both roles; Choice C causes heavy voltmeter loading; Choice A inserts huge resistance in series with the circuit.",
      "calculatorTip": "Ideal ammeter (series) = $R_a \\to 0$ (short circuit); ideal voltmeter (parallel) = $R_v \\to \\infty$ (open circuit).",
      "trap": "Never connect a low-resistance ammeter in parallel across a voltage source—it creates a direct short circuit and blows the fuse or meter."
    },
    {
      "id": "gfee3-006",
      "number": 6,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Full-Scale Accuracy Basis",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "The guaranteed accuracy specification of an analog indicating meter is referenced to its:",
      "choices": [
        "Full-scale deflection",
        "One-tenth of full-scale deflection",
        "One-fourth of full-scale deflection",
        "Half-scale deflection"
      ],
      "answerIndex": 0,
      "solution": "Manufacturers specify analog indicating meter accuracy as a percentage of **full-scale deflection (FSD)** (**Choice A**), giving a fixed maximum absolute error $\\Delta_{\\max} = (\\%\\,\\text{FS}) \\times \\text{FS}$ across the range. Choice D, Choice C, and Choice B are lower-scale operating points where the **relative** percentage error actually grows larger ($2\\times$, $4\\times$, and $10\\times$ the FSD rating).",
      "calculatorTip": "Fixed error band $\\Delta_{\\max} = (\\%\\,\\text{FS}) \\times \\text{FS}$; reading near the upper third of the scale minimizes percentage error.",
      "trap": "Never multiply a full-scale accuracy rating by the measured reading—always multiply by the full-scale range first, then divide by the reading."
    },
    {
      "id": "gfee3-007",
      "number": 7,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Instrument Reliability Definition",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "In instrumentation terminology, the reliability of an instrument refers to:",
      "choices": [
        "The extent to which the input-output characteristics remain linear",
        "The degree to which repeatability continues to remain within specified limits",
        "The total operating life of the instrument",
        "All of these"
      ],
      "answerIndex": 1,
      "solution": "In classical measurement specifications, **reliability** describes the **degree to which an instrument's repeatability (and specified performance) continues to remain within specified limits** under stated operating conditions (**Choice B**). Choice C refers solely to service life/durability; Choice A defines **linearity**, not reliability; therefore Choice D is wrong.",
      "calculatorTip": "Match definitions cleanly: Linearity = straight-line response; Repeatability = close agreement on repeated trials; Reliability = maintaining specified limits consistently over time.",
      "trap": "Beware reflexive 'All of these' traps—linearity is an entirely separate static characteristic from reliability."
    },
    {
      "id": "gfee3-008",
      "number": 8,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Threshold of Sensitivity",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Threshold of sensitivity with respect to measuring instruments is:",
      "choices": [
        "The value of sensitivity on the highest scale",
        "The value of sensitivity on the lowest scale",
        "The smallest signal that results in a detectable output",
        "The maximum signal which can be measured"
      ],
      "answerIndex": 2,
      "solution": "**Threshold** (threshold of sensitivity) is the **smallest input signal starting from zero that produces a measurable/detectable output** (**Choice C**). Choice D defines the upper range limit (full-scale span), while Choice A and Choice B refer to sensitivity slope on different ranges rather than the minimum detectable input.",
      "calculatorTip": "Threshold = minimum detectable input from zero; Resolution = minimum detectable input increment anywhere on the scale.",
      "trap": "Do not confuse threshold (minimum input from zero) with full-scale range (maximum measurable signal)."
    },
    {
      "id": "gfee3-009",
      "number": 9,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Recording Instrument Sensitivity Error",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Sensitivity inaccuracy of a recording instrument means:",
      "choices": [
        "The smallest signal required to produce a detectable output",
        "The maximum error in sensitivity displayed by a pen",
        "The degree to which the instrument is not sensitive enough to repeat readings",
        "The amount of input required to produce unit pen deflection"
      ],
      "answerIndex": 1,
      "solution": "**Sensitivity inaccuracy** (sensitivity/span error) of a pen recorder is **the maximum error (deviation) in sensitivity displayed by the recording pen** relative to its nominal calibration slope (**Choice B**). Choice D defines **inverse sensitivity** (deflection factor); Choice A defines **threshold**; Choice C confuses sensitivity error with poor repeatability.",
      "calculatorTip": "Sensitivity $= \\Delta\\text{output}/\\Delta\\text{input}$; Inverse sensitivity $= \\Delta\\text{input}/\\Delta\\text{output}$; Sensitivity inaccuracy = max deviation in that slope.",
      "trap": "Read the exact noun: 'input per unit deflection' is inverse sensitivity, NOT sensitivity inaccuracy."
    },
    {
      "id": "gfee3-010",
      "number": 10,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Damping vs. Controlling Torque",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "In an analog indicating instrument, damping provides:",
      "choices": [
        "Starting torque on the meter pointer",
        "Good static calibration accuracy",
        "Braking action on the meter pointer",
        "Counter torque opposing the steady deflecting torque"
      ],
      "answerIndex": 2,
      "solution": "**Damping torque** acts **only while the pointer is moving**, providing a smooth **braking action** (**Choice C**) so the needle settles rapidly at its final reading without oscillating back and forth. Choice D describes **controlling torque** (hairsprings or gravity), which balances steady deflecting torque; Choice A describes **deflecting torque**; Choice B is incorrect because damping vanishes at rest and does not set final calibration accuracy.",
      "calculatorTip": "Three analog meter torques: Deflecting (moves needle) + Controlling (opposes & sets final stop) + Damping (brakes oscillation while moving).",
      "trap": "The #1 exam trap here is picking 'counter torque to deflecting torque'—that is the **controlling** spring's job, NOT damping's job!"
    },
    {
      "id": "gfee3-011",
      "number": 11,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "PMMC Aluminum Former Damping",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "In permanent-magnet moving-coil (PMMC) meters, damping is provided by:",
      "choices": [
        "The aluminum frame (former)",
        "A mechanical damping vane",
        "A damping vane in an airtight chamber",
        "None of these"
      ],
      "answerIndex": 0,
      "solution": "In a PMMC meter, the moving coil is wound on a light, closed **aluminum frame (former)** (**Choice A**). As the coil rotates inside the strong permanent magnet's field, eddy currents are induced in the conductive aluminum former; by Lenz's law, those currents oppose the motion and provide clean eddy-current damping. Choice B and Choice C describe air-friction damping used in moving-iron and electrodynamometer meters (which lack strong permanent magnets); Choice D is false.",
      "calculatorTip": "PMMC = strong permanent magnet + aluminum coil former $\\to$ built-in **eddy-current damping**.",
      "trap": "Air-vane chambers belong to **moving-iron** and **electrodynamometer** instruments—PMMC relies on its conductive aluminum former."
    },
    {
      "id": "gfee3-012",
      "number": 12,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "PMMC DC-Only Operation",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Permanent-magnet moving-coil (PMMC) instruments are used:",
      "choices": [
        "In both AC and DC circuits directly",
        "In DC circuits only",
        "In AC circuits only",
        "For measuring voltage only"
      ],
      "answerIndex": 1,
      "solution": "A PMMC movement produces torque directly proportional to instantaneous current ($\\tau_d = NBIA$). On pure $50/60\\text{ Hz}$ AC, the torque reverses every half-cycle so mechanical inertia averages the pointer deflection to zero; therefore, plain PMMC instruments measure **DC circuits only** (**Choice B**). Choice C and Choice A fail without an added rectifier bridge; Choice D fails because PMMC movements measure DC current (with shunts), voltage (with multipliers), and resistance (in ohmmeters).",
      "calculatorTip": "PMMC = **DC average only** (to read AC with a PMMC, you must add a diode rectifier bridge).",
      "trap": "Do not confuse PMMC (moving coil in a permanent magnet, DC only) with moving-iron or electrodynamometer meters (which work on both AC and DC)."
    },
    {
      "id": "gfee3-013",
      "number": 13,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Minimizing Voltmeter Loading",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "To reduce the loading effect of a voltmeter upon the circuit under test, we should:",
      "choices": [
        "Use an instrument with a higher internal resistance",
        "Use an AC meter with a rectifier",
        "Decrease the multiplier resistance",
        "Connect a resistor in parallel with the meter"
      ],
      "answerIndex": 0,
      "solution": "Voltmeter loading happens when the meter draws current away from the tested branch, pulling the node voltage down ($V_{\\text{meas}} = V_{\\text{th}} R_v/(R_{\\text{th}} + R_v)$). Choosing a **voltmeter with higher internal resistance** $R_v$ (e.g., higher $\\Omega/\\text{V}$ sensitivity or a $10\\text{ M}\\Omega$ DMM) minimizes shunt current and loading error (**Choice A**). Choice C and Choice D both **lower** $R_v$ and make loading worse; Choice B does not increase internal input resistance.",
      "calculatorTip": "Loading error stays under $1\\%$ whenever voltmeter resistance $R_v \\ge 100\\,R_{\\text{th}}$.",
      "trap": "Loading error always pulls a voltmeter reading **lower** than the true unloaded voltage—never higher."
    },
    {
      "id": "gfee3-014",
      "number": 14,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Voltmeter Series Multiplier",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "To increase the measuring range of a voltmeter:",
      "choices": [
        "A low resistance is connected in parallel",
        "A high resistance is connected in parallel",
        "A high resistance is connected in series",
        "A low resistance is connected in series"
      ],
      "answerIndex": 2,
      "solution": "To extend a voltmeter's voltage range, a **high-value multiplier resistor is connected in series** with the meter coil (**Choice C**), dropping the excess voltage ($R_s = R_m(n - 1)$) while limiting current to $I_{\\text{FS}}$. Choice A describes an ammeter shunt (low resistance in parallel); Choice D would allow destructive excess current; Choice B in parallel does not limit voltage across the coil.",
      "calculatorTip": "Voltmeter = **Series High-$R$ Multiplier** ($R_s = S V_{\\text{FS}} - R_m$); Ammeter = **Parallel Low-$R$ Shunt** ($R_{\\text{sh}} = R_m/(m-1)$).",
      "trap": "Never swap shunt (parallel, low $\\Omega$, ammeter) and multiplier (series, high $\\Omega$, voltmeter)."
    },
    {
      "id": "gfee3-015",
      "number": 15,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Multimeter Zero-Adjust Function",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "What is the function of the zero-adjust control in an analog multimeter?",
      "choices": [
        "It serves to conduct the load current",
        "The zero point of the pointer is corrected with the help of this control",
        "With this control, the sensitivity of the meter can be changed",
        "The moving parts can be tightened to the casing with the help of this control screw"
      ],
      "answerIndex": 1,
      "solution": "The **zero-adjust control** sets the needle accurately onto the **zero reference mark** (**Choice B**)—mechanically adjusting spring tension for zero volts/amps at rest, or trimming the internal ohmmeter rheostat to zero ohms when test leads are shorted (compensating for battery aging). Choice A, Choice C, and Choice D describe unrelated functions.",
      "calculatorTip": "On an analog VOM, check mechanical zero at rest (left side) and re-zero the ohms knob (right side) every time you change resistance ranges.",
      "trap": "Skipping zero-adjust injects a repeatable systematic zero-offset error into every subsequent reading."
    },
    {
      "id": "gfee3-016",
      "number": 16,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Moving-Iron Polarity Independence",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "If a moving-iron type ammeter is connected to a DC circuit and we interchange its two terminal connections, then:",
      "choices": [
        "It will burn out",
        "It will deflect in the opposite direction",
        "Its reading will not change",
        "It will give no deflection"
      ],
      "answerIndex": 2,
      "solution": "In a moving-iron meter, deflecting torque is proportional to the **square of the current** ($\\tau_d = \\frac{1}{2} I^2 \\frac{dL}{d\\theta}$). Reversing the leads changes $I$ to $-I$, leaving $(-I)^2 = +I^2$ positive—so the pointer deflects upscale by the exact same amount and **its reading will not change** (**Choice C**). Choice B happens in a PMMC meter (where $\\tau_d \\propto I$), not a moving-iron meter; Choice D and Choice A are false.",
      "calculatorTip": "Moving-iron torque $\\propto I^2 \\ge 0$ $\\to$ works on AC and DC and does not care about lead polarity.",
      "trap": "Do not apply the PMMC downscale-deflection rule to a moving-iron meter—only polarized permanent-magnet movements reverse direction when leads are swapped."
    },
    {
      "id": "gfee3-017",
      "number": 17,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "PMMC Damping Method",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Which of the following damping methods is most common in permanent-magnet moving-coil (PMMC) instruments?",
      "choices": [
        "Eddy-current damping",
        "Fluid-friction damping",
        "Spring damping",
        "Air-friction damping"
      ],
      "answerIndex": 0,
      "solution": "Because a PMMC instrument already has a powerful permanent magnet, winding the coil on a lightweight aluminum former automatically produces smooth, compact, maintenance-free **eddy-current damping** (**Choice A**). Choice D is typical of moving-iron and electrodynamometer meters; Choice B is used in heavy vertical electrostatic voltmeters; Choice C is not a damping method (springs provide controlling torque, not damping).",
      "calculatorTip": "Strong permanent magnet present (PMMC, induction watt-hour meter) $\\to$ **eddy-current damping**; weak field (MI, dynamometer) $\\to$ **air-friction damping**.",
      "trap": "Springs provide **controlling** torque—there is no such standard mechanism as 'spring damping' in analog meters."
    },
    {
      "id": "gfee3-018",
      "number": 18,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Role of Meter Hairsprings",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "The main reason for using hairsprings in an analog measuring instrument is:",
      "choices": [
        "To hold the pivot in position",
        "To control the pointer movement",
        "To minimize vibration of the pointer",
        "Only to conduct current to the coils"
      ],
      "answerIndex": 1,
      "solution": "The primary function of phosphor-bronze hairsprings is to provide **controlling torque** ($\\tau_c = K\\theta$) that opposes the deflecting torque so the pointer settles at a repeatable deflection proportional to the measured quantity and returns to zero when de-energized (**Choice B**). While springs also serve as current leads in PMMC meters, they are used in moving-iron meters too where no current enters the moving vane, so Choice D is secondary; Choice A is done by jewel bearings; Choice C is the job of damping.",
      "calculatorTip": "Spring control gives $\\tau_c = K\\theta$, making the instrument usable in any orientation (unlike gravity control, which must stay vertical).",
      "trap": "Do not confuse spring control (restoring/controlling torque) with damping (stopping pointer oscillation/vibration)."
    },
    {
      "id": "gfee3-019",
      "number": 19,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Moving-Iron Scale Characteristic",
      "sourceTag": "G-Forms · GF-EE-24 (GF-EE-24-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "A moving-iron type indicating instrument inherently has:",
      "choices": [
        "Its deflection directly proportional to current",
        "A linear (uniform) scale",
        "A nonlinear (cramped at zero) scale",
        "Its deflection directly proportional to voltage"
      ],
      "answerIndex": 2,
      "solution": "With spring control ($\\tau_c = K\\theta$) and moving-iron deflecting torque $\\tau_d = \\frac{1}{2} I^2 \\frac{dL}{d\\theta}$, steady deflection obeys $\\theta \\propto I^2$, producing a **nonlinear (square-law) scale** cramped near zero and spread out near full scale (**Choice C**). Choice B, Choice A, and Choice D describe a linear PMMC instrument ($\\theta \\propto I$), not a moving-iron meter.",
      "calculatorTip": "Scale tiebreaker: PMMC = **linear** ($\\theta \\propto I$); Moving-Iron = **nonlinear/square-law** ($\\theta \\propto I^2$).",
      "trap": "Do not mistake shaped-vane partial scale linearization for an inherently linear mechanism—moving-iron torque is fundamentally quadratic ($I^2$)."
    },
    {
      "id": "gfee3-020",
      "number": 20,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "PMMC Linear Scale",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "In permanent-magnet moving-coil (PMMC) instruments, the scale used is a:",
      "choices": [
        "Linear (uniform) scale",
        "Logarithmic scale",
        "Nonlinear scale",
        "Square-law scale"
      ],
      "answerIndex": 0,
      "solution": "In a PMMC movement, the radial permanent-magnet field $B$ is constant across the air gap, so deflecting torque $\\tau_d = NBIA$ is strictly proportional to $I$. Balancing against spring torque $\\tau_c = K\\theta$ gives $\\theta = (NBA/K)I$, producing an evenly spaced **linear (uniform) scale** (**Choice A**). Choice C and Choice D apply to moving-iron and electrodynamometer voltmeters/ammeters ($\\theta \\propto I^2$); Choice B applies to decibel/special-purpose meters.",
      "calculatorTip": "Constant $B$ + spring control $\\implies \\theta \\propto I \\implies$ perfectly **uniform linear scale**.",
      "trap": "Only PMMC (and electrodynamometer **wattmeters**) have uniform linear scales—moving-iron and hot-wire meters follow a square law."
    },
    {
      "id": "gfee3-021",
      "number": 21,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Full-Scale Current vs. Sensitivity",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Two analog meter movements $X$ and $Y$ require $40\\text{ mA}$ and $50\\text{ mA}$, respectively, to give full-scale deflection. Which statement is true?",
      "choices": [
        "Both have equal sensitivity",
        "$Y$ is more sensitive",
        "$X$ is more sensitive",
        "Sensitivity cannot be judged from the given information"
      ],
      "answerIndex": 2,
      "solution": "Voltmeter sensitivity is the reciprocal of full-scale deflection current: $S = 1/I_{\\text{FS}}$. Meter $X$ has $S_X = 1/0.040 = 25\\,\\Omega/\\text{V}$ while Meter $Y$ has $S_Y = 1/0.050 = 20\\,\\Omega/\\text{V}$. Because $X$ reaches full-scale deflection with **less current**, **$X$ is more sensitive** (**Choice C**). Choice B flips the inverse relationship; Choice A and Choice D ignore $S = 1/I_{\\text{FS}}$.",
      "calculatorTip": "Sensitivity shortcut: $S = 1 / I_{\\text{FS}}$ (smaller full-scale current = HIGHER sensitivity in $\\Omega/\\text{V}$).",
      "trap": "Do not think a larger full-scale current ($50\\text{ mA}$) means higher sensitivity—it takes MORE current to move the needle, making it LESS sensitive!"
    },
    {
      "id": "gfee3-022",
      "number": 22,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Ammeter Shunt Function",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "The function of a shunt resistor in an ammeter is to:",
      "choices": [
        "Bypass the excess current around the meter coil",
        "Increase the voltage drop across the circuit",
        "Increase the current flowing through the meter coil",
        "Increase the total meter resistance"
      ],
      "answerIndex": 0,
      "solution": "A delicate meter coil can safely carry only a tiny current ($I_m$, often microamps to milliamps). Connecting a low-resistance **shunt** in parallel provides an alternate path to **bypass the bulk of the line current** ($I_{\\text{sh}} = I - I_m$) safely around the coil (**Choice A**). Choice C would burn out the coil; Choice B and Choice D are the opposite of what a parallel low-resistance shunt actually does.",
      "calculatorTip": "By current division, $I_{\\text{sh}} = I - I_m$ and $R_{\\text{sh}} = R_m / (m - 1)$ where $m = I / I_m$.",
      "trap": "Adding a parallel shunt **decreases** total ammeter resistance—it never increases meter resistance or coil current."
    },
    {
      "id": "gfee3-023",
      "number": 23,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Shunt vs. Coil Resistance",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "The shunt resistance in an ammeter is usually:",
      "choices": [
        "Of any arbitrary value",
        "Less than the meter coil resistance",
        "Greater than the meter coil resistance",
        "Equal to the meter coil resistance"
      ],
      "answerIndex": 1,
      "solution": "From $R_{\\text{sh}} = R_m / (m - 1)$, whenever an ammeter's range is extended by more than $2\\times$ (typically $m = 10$ to $10{,}000$), the shunt must carry almost all of the current, so **$R_{\\text{sh}}$ is much less than the meter coil resistance $R_m$** (**Choice B**). Choice D would only double the range ($m = 2$); Choice C would send most current through the fragile coil; Choice A would destroy calibration.",
      "calculatorTip": "Check $R_{\\text{sh}} = R_m/(m-1)$: for $m = 100$, $R_{\\text{sh}}$ is $99\\times$ smaller than $R_m$!",
      "trap": "Do not confuse an ammeter shunt (much smaller than $R_m$) with a voltmeter series multiplier (much larger than $R_m$)."
    },
    {
      "id": "gfee3-024",
      "number": 24,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "External Shunt Current Threshold",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "External shunts are generally used with DC ammeters for measuring currents greater than about:",
      "choices": [
        "$5\\text{ A}$",
        "$15\\text{ A}$",
        "$30\\text{ A}$",
        "$10\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "For lower currents, compact Manganin shunts fit directly inside the meter casing. Above roughly **$30\\text{ A}$** (**Choice C**; some manufacturers draw the line at $30\\text{–}50\\text{ A}$), $I^2 R$ heat dissipation and heavy terminal lugs become too bulky for the meter case, so precision **external shunts** are mounted outside in open air with calibrated millivolt leads to the meter. Choice A, Choice D, and Choice B are routinely handled by internal shunts.",
      "calculatorTip": "High-current DC ammeters ($> 30\\text{–}50\\text{ A}$) use an external Manganin shunt (standard $50\\text{ mV}$ or $75\\text{ mV}$ drop) feeding a panel millivoltmeter.",
      "trap": "External shunts are used for heavy **DC** currents; for heavy **AC** currents in switchgear, engineers use **Current Transformers (CTs)** instead."
    },
    {
      "id": "gfee3-025",
      "number": 25,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Voltmeter Sensitivity Units",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Sensitivity of an analog voltmeter is expressed in:",
      "choices": [
        "Ohms/volt ($\\Omega/\\text{V}$)",
        "Inverse ohm-volts ($1/(\\Omega\\cdot\\text{V})$)",
        "Volts/ohm ($\\text{V}/\\Omega$)",
        "Ohm-volts ($\\Omega\\cdot\\text{V}$)"
      ],
      "answerIndex": 0,
      "solution": "Voltmeter sensitivity equals total voltmeter resistance divided by full-scale voltage: $S = R_v / V_{\\text{FS}} = 1 / I_{\\text{FS}}$, giving units of **ohms per volt ($\\Omega/\\text{V}$)** (**Choice A**). Choice C equals current in amperes ($I_{\\text{FS}}$), the reciprocal of sensitivity; Choice D and Choice B do not correspond to $R_v / V_{\\text{FS}}$.",
      "calculatorTip": "Check dimensions: $R_v = S \\cdot V_{\\text{FS}} \\implies \\Omega = (\\Omega/\\text{V}) \\times \\text{V}$.",
      "trap": "Do not invert the units to $\\text{V}/\\Omega$—higher $\\Omega/\\text{V}$ means higher input resistance and less circuit loading."
    },
    {
      "id": "gfee3-026",
      "number": 26,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Low Reading on High Range",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "A low voltage is measured on a much higher range scale of an analog voltmeter. The measurement would have:",
      "choices": [
        "Low resolution",
        "Low precision",
        "Low accuracy",
        "All of these"
      ],
      "answerIndex": 3,
      "solution": "Reading a small voltage near the bottom of a high analog range degrades **all three** (**Choice D**): fixed full-scale error $\\Delta_{\\max}$ becomes a large percentage error (**low accuracy**, Choice C), each tiny dial graduation represents a large voltage step (**low resolution**, Choice A), and visual reading scatter is magnified as a fraction of the small value (**low precision**, Choice B).",
      "calculatorTip": "Rule of thumb: always pick the lowest safe range that keeps the pointer in the **upper third** of the scale.",
      "trap": "Do not pick only 'low accuracy'—resolution and fractional reading precision also suffer badly near the bottom of an oversized range."
    },
    {
      "id": "gfee3-027",
      "number": 27,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electrodynamometer AC & DC Capability",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "An electrodynamometer instrument can be used to measure:",
      "choices": [
        "DC as well as AC voltage",
        "DC voltage directly, but rectification is required for AC voltage",
        "DC voltage only",
        "AC voltage only"
      ],
      "answerIndex": 0,
      "solution": "In an electrodynamometer voltmeter, the fixed and moving coils are connected in series so the same current reverses simultaneously in both coils on AC, keeping deflecting torque positive ($\\tau_d \\propto i^2$). Thus it measures **both DC and AC (true RMS) voltage** (**Choice A**) and serves as a classic AC–DC transfer standard. Choice D and Choice C unduly restrict its capability; Choice B describes a rectifier-type PMMC meter, not an electrodynamometer.",
      "calculatorTip": "True-RMS AC + DC analog meters: **Moving-Iron**, **Electrodynamometer**, **Thermocouple**, and **Electrostatic**.",
      "trap": "An electrodynamometer needs NO rectifier for AC—only PMMC movements require a diode bridge to read AC."
    },
    {
      "id": "gfee3-028",
      "number": 28,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electrodynamometer Limitations",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Which of the following is a disadvantage associated with an electrodynamometer instrument?",
      "choices": [
        "Its usable frequency range is low",
        "It has a low torque-to-weight ratio",
        "It consumes relatively high power",
        "All of these"
      ],
      "answerIndex": 3,
      "solution": "Because an electrodynamometer is air-cored (avoiding iron hysteresis and eddy-current errors), its magnetic field is weak. Producing enough deflecting torque requires larger coil currents—causing **higher power consumption** (Choice C), a **low torque-to-weight ratio** with higher friction error (Choice B), and coil inductance/eddy-current limits that restrict it to a **low frequency range** (roughly DC to ~125–200 Hz, Choice A). Thus **Choice D** is correct.",
      "calculatorTip": "Electrodynamometer tradeoff: ultra-accurate AC/DC transfer standard & wattmeter, but power-hungry, low torque/weight, and low frequency.",
      "trap": "Do not assume air-core construction solves every weakness—removing iron kills hysteresis error at the cost of weak flux and higher coil power."
    },
    {
      "id": "gfee3-029",
      "number": 29,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Megger Primary Application",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "A Megger is an instrument designed to measure:",
      "choices": [
        "The inductance of a coil",
        "Insulation resistance",
        "The quality factor ($Q$) of a coil",
        "Very low resistance"
      ],
      "answerIndex": 1,
      "solution": "A **Megger** applies a high DC test voltage (commonly $500\\text{ V}$, $1{,}000\\text{ V}$, or $2{,}500\\text{ V}$) to measure very high **insulation resistance** in megaohms ($> 1\\text{ M}\\Omega$) on cables, motor windings, and transformers (**Choice B**). Choice D is measured by a **Kelvin double bridge** ($< 1\\,\\Omega$); Choice C is measured by a **$Q$-meter**; Choice A is measured by a **Maxwell-Wien** or **Hay AC bridge**.",
      "calculatorTip": "Resistance ladder: $< 1\\,\\Omega$ $\\to$ **Kelvin double bridge**; $1\\,\\Omega\\text{–}1\\text{ M}\\Omega$ $\\to$ **Wheatstone bridge**; $> 1\\text{ M}\\Omega$ $\\to$ **Megger**.",
      "trap": "Never confuse Kelvin double bridge (very low resistance) with Megger (very high insulation resistance)."
    },
    {
      "id": "gfee3-030",
      "number": 30,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Megger Classification",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "A Megger is essentially a:",
      "choices": [
        "Megohmmeter",
        "Series-type ohmmeter",
        "Shunt-type ohmmeter",
        "Electrodynamometer"
      ],
      "answerIndex": 0,
      "solution": "The name **Megger** comes directly from **mega-ohm-meter (megohmmeter)** (**Choice A**)—a self-contained high-voltage DC insulation resistance tester combining a DC voltage source with a crossed-coil ratiometer calibrated directly in megaohms ($\\text{M}\\Omega$). Choice C is for low resistances; Choice B is a basic battery-powered VOM resistance circuit; Choice D is an AC/DC transfer/power instrument.",
      "calculatorTip": "Megger = high-voltage DC generator + crossed-coil ratiometer = portable **megohmmeter**.",
      "trap": "A standard low-voltage multimeter ohmmeter cannot replace a Megger because weak $3\\text{–}9\\text{ V}$ batteries cannot stress insulation for breakdown/leakage defects."
    },
    {
      "id": "gfee3-031",
      "number": 31,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Megger Meter Mechanism",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "In its operating principle, an analog Megger is based upon a:",
      "choices": [
        "Electrostatic meter",
        "Moving-iron meter",
        "Electrodynamometer",
        "Moving-coil meter"
      ],
      "answerIndex": 3,
      "solution": "An analog Megger uses a permanent-magnet **moving-coil** (crossed-coil ratiometer) movement (**Choice D**) whose deflection depends on the ratio of current in its deflecting (current) coil to its controlling (pressure) coil, making the reading independent of hand-crank speed variations. Choice B, Choice C, and Choice A are different meter principles not used in standard Megger movements.",
      "calculatorTip": "Megger movement = permanent-magnet crossed-**moving-coil** ratiometer (no hairsprings needed for controlling torque!).",
      "trap": "Because the Megger uses a crossed-coil ratiometer, moderate changes in hand-cranking speed cancel out of the voltage/current ratio."
    },
    {
      "id": "gfee3-032",
      "number": 32,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Megger Internal Components",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "Which of the following components is NOT part of a classic hand-cranked Megger?",
      "choices": [
        "Gear-box DC generator",
        "A coil of high inductance",
        "Moving-coil meter movement",
        "Hand crank"
      ],
      "answerIndex": 1,
      "solution": "A classic hand-driven Megger consists of a **hand crank** (Choice D), a **step-up gearbox and permanent-magnet DC generator** (Choice A), current-limiting protection resistors, and a crossed **moving-coil meter** (Choice C). It operates strictly on steady DC and does **not** use **a coil of high inductance** (**Choice B**).",
      "calculatorTip": "Classic Megger block diagram: Hand crank $\\to$ Gearbox + DC magneto ($500\\text{–}2{,}500\\text{ V}$) $\\to$ Protective resistors + Crossed moving-coil meter.",
      "trap": "Watch the negative stem ('NOT a part')—three choices are real Megger subsystems while the high-inductance coil does not belong in a DC insulation tester."
    },
    {
      "id": "gfee3-033",
      "number": 33,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Multimeter (AVO) Functions",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "A standard electrical multimeter consists of a:",
      "choices": [
        "Current meter and ohmmeter only",
        "Voltmeter and current meter only",
        "Voltmeter, current meter, and ohmmeter",
        "Voltmeter and ohmmeter only"
      ],
      "answerIndex": 2,
      "solution": "A multimeter—historically called an **AVO meter** (Ampere–Volt–Ohm)—combines a **voltmeter, current meter (ammeter), and ohmmeter** in a single switchable instrument (**Choice C**). Choice D, Choice B, and Choice A each omit one of the three core multimeter measurement functions.",
      "calculatorTip": "AVO = **A**mmeter (current) + **V**oltmeter (voltage) + **O**hmmeter (resistance).",
      "trap": "Make sure you pick the complete three-function option rather than a partial two-function subset."
    },
    {
      "id": "gfee3-034",
      "number": 34,
      "subtopic": "Electrical Measuring Instruments",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Audio-Frequency Bridge Null Detector",
      "sourceTag": "G-Forms · GF-EE-25 (GF-EE-25-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Electrical Measuring Instruments"
      ],
      "prompt": "The simplest and most convenient form of null detector used in an AC Wheatstone-type bridge operating in the audio frequency range ($250\\text{ Hz}$ to $4\\text{ kHz}$) is a:",
      "choices": [
        "DC galvanometer",
        "Pair of headphones",
        "Cathode-ray tube indicator",
        "Vibration galvanometer"
      ],
      "answerIndex": 1,
      "solution": "Across the **audio frequency range** ($250\\text{ Hz}$ to $3\\text{–}4\\text{ kHz}$), a **pair of headphones** (**Choice B**) is the simplest, most convenient, and highly sensitive acoustic null detector—the operator adjusts the bridge until the audible tone fades to silence. Choice A only detects DC; Choice D is used at power and low frequencies ($< 200\\text{ Hz}$); Choice C (oscilloscope/tuned amplifier) is bulkier and mainly used above the audio range.",
      "calculatorTip": "Bridge detector frequency map: DC $\\to$ D'Arsonval galvanometer; $< 200\\text{ Hz}$ AC $\\to$ Vibration galvanometer; $250\\text{ Hz–}4\\text{ kHz}$ $\\to$ **Headphones**; $> 4\\text{ kHz}$ $\\to$ Tuned amplifier/CRO.",
      "trap": "Do not pick 'vibration galvanometer' for mid-audio frequencies—mechanical resonance makes vibration galvanometers best below $200\\text{ Hz}$."
    },
    {
      "id": "gfee3-035",
      "number": 35,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Protective Relay Trip Role",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The primary function of a protective relay operating with a circuit breaker is:",
      "choices": [
        "To close its trip contacts when the actuating quantity reaches a predetermined pickup value",
        "To directly limit arcing current inside the circuit breaker interrupter",
        "To earth any stray voltages on the enclosure",
        "To serve solely as a manual backup handle for the circuit breaker"
      ],
      "answerIndex": 0,
      "solution": "A **protective relay** acts as the sensing brain of the switchgear: when the monitored actuating quantity (such as fault current, undervoltage, or impedance) crosses its **predetermined pickup value**, the relay **closes its trip contacts** to energize the circuit breaker's DC trip coil (**Choice A**). Choice C is the job of equipment grounding; Choice B is performed by the breaker's arc-quenching chamber or current-limiting reactors; Choice D misstates automatic fault sensing.",
      "calculatorTip": "Protection chain: **CT/PT** (eyes) $\\to$ **Protective Relay** (brain closes trip contacts at pickup) $\\to$ **Circuit Breaker** (muscle opens & quenches arc).",
      "trap": "A protective relay does NOT interrupt the main fault current itself—it closes a low-energy trip circuit that tells the circuit breaker to open."
    },
    {
      "id": "gfee3-036",
      "number": 36,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "IEC / PEC Low-Voltage Threshold",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Under IEC and PEC voltage classifications, low-voltage circuit breakers have rated AC voltages of less than or equal to:",
      "choices": [
        "$220\\text{ V}$",
        "$1{,}000\\text{ V}$",
        "$10{,}000\\text{ V}$",
        "$400\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Under IEC 60947-2, IEC 60038, and PEC 2017 Article 1.1, **low-voltage (LV)** AC systems and low-voltage circuit breakers (MCBs, MCCBs, LV ACBs) cover rated voltages up to **$1{,}000\\text{ V}$ AC** (**Choice B**). Choice A ($220\\text{ V}$) and Choice D ($400\\text{ V}$) are common nominal utilization voltages inside the LV band, not the upper boundary; Choice C ($10\\text{ kV}$) lies firmly in the **medium-voltage (MV)** class.",
      "calculatorTip": "Standard voltage boundaries: **LV $\\le 1{,}000\\text{ V}$ AC** (note: older NEC/ANSI rules sometimes cut at $600\\text{ V}$, updated to $1{,}000\\text{ V}$ in NEC 2014+ / PEC 2017).",
      "trap": "Do not stop at $220\\text{ V}$ or $400\\text{ V}$—industrial $480\\text{ V}$ and $690\\text{ V}$ switchgear are still classified as low-voltage circuit breakers."
    },
    {
      "id": "gfee3-037",
      "number": 37,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Static Relay Definition",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "A protective relay in which measurement and comparison are performed by a stationary electronic circuit with no moving mechanical parts is known as a:",
      "choices": [
        "Differential relay",
        "Instantaneous relay",
        "Time-delay relay",
        "Static relay"
      ],
      "answerIndex": 3,
      "solution": "A **static relay** uses stationary solid-state electronic components (transistors, op-amps, comparators, or microprocessors) with **no moving armatures or induction discs** to perform its measuring and logic functions (**Choice D**). Choice A, Choice B, and Choice C describe functional operating principles (zone comparison or timing) that can be built using either electromechanical or static hardware.",
      "calculatorTip": "Relay hardware generations: **Electromechanical** (moving disc/plunger) $\\to$ **Static** (analog solid-state, no moving parts) $\\to$ **Numerical/Microprocessor** (digital).",
      "trap": "Do not confuse relay **construction** (static vs. electromechanical) with relay **function** (differential, instantaneous, or time-overcurrent)."
    },
    {
      "id": "gfee3-038",
      "number": 38,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "HV Breaker Mechanical Endurance Test",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In classic HV AC circuit-breaker type testing (per IEC 56 / IS 2516), mechanical endurance testing verifies at least how many opening-closing operations?",
      "choices": [
        "$100$ opening-closing operations",
        "$10$ opening-closing operations",
        "$1{,}000$ opening-closing operations",
        "$5$ opening-closing operations"
      ],
      "answerIndex": 2,
      "solution": "Mechanical endurance type testing proves that a high-voltage AC circuit breaker's operating mechanism, linkages, and contacts withstand repeated no-load switching without excessive wear—classically **at least $1{,}000$ opening-closing operations** under IEC 56 / IS 2516 (and $2{,}000$ for IEC 62271-100 Class M1) (**Choice C**). Choice A, Choice B, and Choice D are far too few operations to qualify mechanical durability over a 25–30 year substation life.",
      "calculatorTip": "Endurance test = **no-load mechanical life** ($\\ge 1{,}000$ cycles, Class M1 = $2{,}000$, Class M2 = $10{,}000$), unlike short-circuit breaking tests which involve only a few fault shots.",
      "trap": "Do not confuse mechanical endurance test counts ($1{,}000+$ no-load operations) with an auto-reclosing duty cycle (`O - 0.3 s - CO - 3 min - CO`)."
    },
    {
      "id": "gfee3-039",
      "number": 39,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Rated Short-Time Withstand Duration",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "For high-voltage AC circuit breakers, the standard classic rated short-time (short-circuit) withstand current duration is:",
      "choices": [
        "$3\\text{ s}$",
        "$0.01\\text{ s}$",
        "$0.1\\text{ s}$",
        "$30\\text{ s}$"
      ],
      "answerIndex": 0,
      "solution": "A circuit breaker must safely carry rated short-circuit current while closed—without contact welding or thermal damage—long enough for downstream backup relays to coordinate. The classic IEC/IS standard rated short-time withstand duration for HV AC breakers is **$3\\text{ seconds}$** (IEC 62271-100 also permits $1\\text{ s}$ for fast systems) (**Choice A**). Choice B and Choice C are shorter than typical backup coordination delays ($0.3\\text{–}1.5\\text{ s}$); Choice D ($30\\text{ s}$) would require unrealistically massive buswork.",
      "calculatorTip": "Remember **$3\\text{ s}$** for classic HV breaker rated short-time current withstand (as covered in the Power Systems & Protection study guide).",
      "trap": "Do not confuse **total clearing time** (about $0.03\\text{–}0.08\\text{ s}$, or $2\\text{–}5$ cycles) with **rated short-time withstand duration** ($3\\text{ s}$ while held closed)."
    },
    {
      "id": "gfee3-040",
      "number": 40,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Contactor Interrupting Media",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The arc-interrupting medium used in an electrical power contactor may be:",
      "choices": [
        "Air",
        "Oil",
        "$\\text{SF}_6$ gas",
        "Any of the above"
      ],
      "answerIndex": 3,
      "solution": "Depending on rated voltage, switching duty, and installation environment, electrical power contactors are manufactured using **air** (standard LV/MV air-break contactors, Choice A), **oil** (legacy/hazardous-area oil-immersed starters, Choice B), or **$\\text{SF}_6$ gas** (compact MV gas-insulated contactors, Choice C), as well as vacuum. Therefore **Choice D** is correct.",
      "calculatorTip": "Contactors handle frequent **normal load/motor switching** and come in Air, Oil, Vacuum, and $\\text{SF}_6$ designs.",
      "trap": "Do not assume contactors only exist in low-voltage air-break form—medium-voltage motor starters also use vacuum, oil, and $\\text{SF}_6$ contactors."
    },
    {
      "id": "gfee3-041",
      "number": 41,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Air-Blast Breaker Operating Pressure",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In high-voltage air-blast circuit breakers, the compressed air pressure is typically of the order of:",
      "choices": [
        "$100\\text{ mmHg}$",
        "$200\\text{ to }300\\text{ kg/cm}^2$",
        "$20\\text{ to }30\\text{ kg/cm}^2$",
        "$1\\text{ kg/cm}^2$"
      ],
      "answerIndex": 2,
      "solution": "Air-blast circuit breakers sweep ionized arc plasma out of the contact gap within a single half-cycle using a supersonic jet of dry compressed air stored at roughly **$20\\text{ to }30\\text{ kg/cm}^2$** (about $20\\text{–}30\\text{ bar}$ or $2\\text{–}3\\text{ MPa}$) (**Choice C**). Choice A is below atmospheric pressure ($760\\text{ mmHg}$); Choice D ($\\approx 1\\text{ atm}$) cannot drive a high-velocity blast; Choice B is ten times higher than practical substation compressed-air receivers.",
      "calculatorTip": "Compare switchgear pressures: **Air-blast CB $\\approx 20\\text{–}30\\text{ kg/cm}^2$** vs. **$\\text{SF}_6$ CB $\\approx 3\\text{–}5\\text{ kg/cm}^2$** (about $6\\times$ lower pressure!).",
      "trap": "Do not mix up air-blast pressure ($20\\text{–}30\\text{ kg/cm}^2$) with $\\text{SF}_6$ gas pressure ($3\\text{–}5\\text{ kg/cm}^2$)."
    },
    {
      "id": "gfee3-042",
      "number": 42,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "SF6 Gas Physical Density",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Sulfur hexafluoride ($\\text{SF}_6$) insulating gas:",
      "choices": [
        "Has a density about $5$ times that of air",
        "Is lighter than air",
        "Has a density about $2$ times that of air",
        "Is lighter than hydrogen"
      ],
      "answerIndex": 0,
      "solution": "By molar mass comparison, $\\text{SF}_6$ has molar mass $32.065 + 6(18.998) = 146.06\\text{ g/mol}$ compared to dry air at $28.96\\text{ g/mol}$: $146.06 / 28.96 \\approx \\mathbf{5.04}$, meaning $\\text{SF}_6$ is **about $5$ times denser than air** at the same temperature and pressure (**Choice A**). Choice D, Choice B, and Choice C all understate its heavy molecular weight.",
      "calculatorTip": "Quick chemistry check: $\\text{SF}_6$ molar mass ($146\\text{ g/mol}$) $\\div$ air ($29\\text{ g/mol}$) $\\approx \\mathbf{5}$—that is why leaked $\\text{SF}_6$ settles in low substation cable trenches (asphyxiation hazard!).",
      "trap": "Because $\\text{SF}_6$ is $5\\times$ heavier than air, GIS substations require low-level floor ventilation and oxygen-deficiency alarms."
    },
    {
      "id": "gfee3-043",
      "number": 43,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "SF6 Breaker Gas Pressure",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The operating gas pressure in a typical $\\text{SF}_6$ circuit breaker is of the order of:",
      "choices": [
        "$30\\text{ to }50\\text{ kg/cm}^2$",
        "$1\\text{ kg/cm}^2$",
        "$3\\text{ to }5\\text{ kg/cm}^2$",
        "$100\\text{ mmHg}$"
      ],
      "answerIndex": 2,
      "solution": "Because $\\text{SF}_6$ is strongly electronegative (capturing free electrons to form heavy slow negative ions), it achieves superior dielectric and arc-quenching strength at modest pressures of roughly **$3\\text{ to }5\\text{ kg/cm}^2$** (about $3\\text{–}6\\text{ bar}$ gauge in typical puffer breakers) (**Choice C**). Choice D is sub-atmospheric; Choice B gives lower dielectric strength than pressurized HV tanks; Choice A would liquefy $\\text{SF}_6$ at normal ambient temperatures!",
      "calculatorTip": "Keep the pair straight: **$\\text{SF}_6$ CB = $3\\text{–}5\\text{ kg/cm}^2$** (never liquefies); **Air-blast CB = $20\\text{–}30\\text{ kg/cm}^2$**.",
      "trap": "Pressurizing $\\text{SF}_6$ up to $30\\text{–}50\\text{ kg/cm}^2$ is impossible in normal ambient air because $\\text{SF}_6$ condenses into liquid around $21\\text{ bar}$ at $20^\\circ\\text{C}$."
    },
    {
      "id": "gfee3-044",
      "number": 44,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lowest-Voltage Circuit Breaker Type",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Out of the following circuit breaker types, which one has the lowest rated voltage range?",
      "choices": [
        "Air-break circuit breaker",
        "$\\text{SF}_6$ circuit breaker",
        "Air-blast circuit breaker",
        "Tank-type (bulk) oil circuit breaker"
      ],
      "answerIndex": 0,
      "solution": "An **air-break circuit breaker (ACB)** quenches arcs in atmospheric air using arc chutes and magnetic blowout coils, restricting it to **low voltage ($\\le 1\\text{ kV}$) and lower medium voltage (up to $\\sim 15\\text{ kV}$)** (**Choice A**). Choice D (bulk oil) serves $11\\text{–}230\\text{ kV}$, while Choice C (air-blast) and Choice B ($\\text{SF}_6$) handle HV/EHV transmission up to $400\\text{–}765\\text{ kV}+$.",
      "calculatorTip": "Voltage ladder: **Air-break (LV / up to 15 kV)** $<$ **Vacuum (MV 5–38 kV)** $<$ **Bulk Oil (up to 230 kV)** $<$ **Air-Blast & $\\text{SF}_6$ (EHV 230–765 kV+)**.",
      "trap": "Do not confuse **air-break** (open atmospheric air, lowest voltage) with **air-blast** (high-pressure $20\\text{–}30\\text{ bar}$ compressed air, EHV $400\\text{ kV}$)."
    },
    {
      "id": "gfee3-045",
      "number": 45,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "400 kV EHV Breaker Selection",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Which of the following circuit breakers can be installed on a $400\\text{ kV}$ EHV transmission line?",
      "choices": [
        "Miniature circuit breaker (MCB)",
        "Air-blast circuit breaker",
        "Vacuum circuit breaker (VCB)",
        "Tank-type oil circuit breaker"
      ],
      "answerIndex": 1,
      "solution": "Among the listed options, only an **air-blast circuit breaker** (alongside $\\text{SF}_6$ breakers, not listed here) is rated for **$400\\text{ kV}$ EHV transmission** (**Choice B**). Choice A (MCB) is strictly low-voltage ($\\le 1\\text{ kV}$); Choice C (VCB) dominates medium voltage ($5\\text{–}38\\text{ kV}$, rarely beyond $72\\text{ kV}$); Choice D (tank-type bulk oil) becomes prohibitively huge and fire-hazardous above $\\sim 230\\text{ kV}$.",
      "calculatorTip": "EHV ($230\\text{–}500\\text{ kV}+$) breakers: modern **$\\text{SF}_6$** and legacy **Air-Blast** (multi-interrupter heads in series).",
      "trap": "Vacuum breakers dominate **medium voltage ($13.8\\text{–}34.5\\text{ kV}$)**—never pick VCB for a $400\\text{ kV}$ EHV line."
    },
    {
      "id": "gfee3-046",
      "number": 46,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "HRC Fuse Arcing Time",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In a high-rupturing-capacity (HRC) fuse, the time interval between current cut-off (element melting) and final current zero is known as the:",
      "choices": [
        "Arcing time",
        "Pre-arcing time",
        "Total operating time",
        "Any of the above"
      ],
      "answerIndex": 0,
      "solution": "An HRC fuse clears a fault in two back-to-back intervals: **pre-arcing (melting) time** runs from fault inception until the silver element melts and initiates an arc (cut-off), and **arcing time** runs **from cut-off to final current zero** while quartz sand quenches the arc (**Choice A**). Choice B comes **before** cut-off; Choice C is the sum of pre-arcing time plus arcing time; thus Choice D is incorrect.",
      "calculatorTip": "Exact fuse timeline: Fault start $\\xrightarrow{\\text{Pre-arcing}}$ Element melts (cut-off) $\\xrightarrow{\\text{Arcing}}$ Current zero. Total = Pre-arcing + Arcing.",
      "trap": "Read the exact endpoints: 'cut-off to final current zero' is strictly the **arcing time**, not the total operating time."
    },
    {
      "id": "gfee3-047",
      "number": 47,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Unsuitable Arc-Quenching Medium",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "There is a definite engineering objection to using which of the following media for extinguishing arcs in modern power circuit breakers?",
      "choices": [
        "$\\text{SF}_6$ gas",
        "Air",
        "Water",
        "Vacuum"
      ],
      "answerIndex": 2,
      "solution": "**Water** (**Choice C**) is rejected as a modern power circuit-breaker medium because trace dissolved ions destroy its dielectric strength, it causes severe contact corrosion, and it freezes at $0^\\circ\\text{C}$ (creating explosive steam/ice hazards). By contrast, Choice B (air-break / air-blast), Choice D (vacuum), and Choice A ($\\text{SF}_6$) are all standard, proven arc-extinguishing media.",
      "calculatorTip": "Standard arc-quenching media: **Air**, **Oil**, **Vacuum**, and **$\\text{SF}_6$**—never water.",
      "trap": "Even though historical 'water expansion' breakers were briefly tried in the 1930s, water's conductivity, freezing point, and corrosion make it unsuitable in modern switchgear."
    },
    {
      "id": "gfee3-048",
      "number": 48,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Low Breaker Insulation Resistance Causes",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In a circuit breaker, if the measured insulation resistance between a phase terminal and the earthed frame is below the specified limit, the probable cause could be:",
      "choices": [
        "A dirty or contaminated insulation surface",
        "Carbon or copper particles adhering to the internal insulating surface",
        "Moisture ingress",
        "Any of the above"
      ],
      "answerIndex": 3,
      "solution": "Insulation resistance from live phase terminals to the grounded frame drops whenever conductive leakage paths form across bushings or interrupter supports. **Moisture** (Choice C), **surface dirt/pollution** (Choice A), and **carbonized oil/arc soot or metallic copper spatter** from repeated fault interruptions (Choice B) all create leakage paths—so **Choice D** is correct.",
      "calculatorTip": "Low Megger reading on switchgear = check for the '3 C's/M': **Moisture**, **Contamination (dirt)**, and **Carbon/Copper arc deposits**.",
      "trap": "Do not pick only moisture—arc-deposited carbon and copper droplets inside an interrupter tank equally ruin insulation resistance."
    },
    {
      "id": "gfee3-049",
      "number": 49,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Restriking vs. Recovery Voltage",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The high-frequency transient voltage that appears across circuit-breaker contacts at the exact instant of arc extinction is called:",
      "choices": [
        "Restriking voltage",
        "Peak voltage",
        "Supply voltage",
        "Recovery voltage"
      ],
      "answerIndex": 0,
      "solution": "At the exact instant an AC fault arc goes out at current zero, stored energy in system inductance $L$ and stray capacitance $C$ rings at a high natural frequency ($f_n = \\frac{1}{2\\pi\\sqrt{LC}}$), producing a **transient** voltage surge across the contacts called the **restriking voltage** (or Transient Recovery Voltage, TRV) (**Choice A**). Choice D (**recovery voltage**) is the normal steady power-frequency RMS voltage remaining **after** the transient dies out; Choice C and Choice B are general terms.",
      "calculatorTip": "Keyword cue: **Transient** at instant of arc extinction = **Restriking voltage (TRV)**; **Steady power-frequency** after extinction = **Recovery voltage**.",
      "trap": "Do not confuse restriking voltage (high-frequency transient) with recovery voltage (steady 50/60 Hz voltage)—the word 'transient' locks in **restriking voltage**."
    },
    {
      "id": "gfee3-050",
      "number": 50,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Active Recovery Voltage Factors",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In an AC circuit breaker, the active recovery voltage at current zero depends upon:",
      "choices": [
        "Generator armature reaction",
        "System circuit and grounding conditions",
        "Circuit power factor",
        "All of the above"
      ],
      "answerIndex": 3,
      "solution": "The instantaneous active recovery voltage at current zero follows $V_a = K_1 K_2 K_3 V_{\\max}\\sin\\phi$: $\\sin\\phi$ depends directly on fault **power factor** (worst at zero PF lagging, Choice C), $K_1$ accounts for demagnetizing **armature reaction** reducing generator internal emf (Choice A), and $K_2, K_3$ reflect **circuit conditions** such as neutral grounding and first-pole-to-clear factor (Choice B). Therefore **Choice D** is correct.",
      "calculatorTip": "Active recovery voltage $V_a = K_1 K_2 K_3 V_{\\max}\\sin\\phi$ $\\implies$ depends on **PF**, **armature reaction**, and **circuit/grounding conditions**.",
      "trap": "Do not stop at 'power factor' alone—armature reaction and neutral grounding (first-pole-to-clear factor $1.5$ ungrounded vs. $1.3$ grounded) both scale $V_a$."
    },
    {
      "id": "gfee3-051",
      "number": 51,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "HRC Fuse Protection Strength",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The best protection is provided by an HRC (high-rupturing-capacity) fuse in the case of:",
      "choices": [
        "Slight sustained overloads",
        "Short circuits",
        "Open circuits",
        "None of the above"
      ],
      "answerIndex": 1,
      "solution": "**HRC fuses** excel at clearing **heavy short circuits** (**Choice B**): their silver element melts so rapidly during high fault currents that it introduces a current-limiting cut-off before the first prospective fault peak is even reached. Choice C draws zero current so a fuse cannot detect it; Choice A is better handled by a thermal overload relay because HRC fuses have relatively sluggish response near $1.1\\text{–}1.25\\times$ rated current; Choice D is false.",
      "calculatorTip": "Motor starter pairing: **HRC Fuse / Instantaneous CB** clears **short circuits**; **Thermal Relay (IEEE 49)** clears **overloads**.",
      "trap": "Fuses are current-limiting short-circuit specialists—never rely on an HRC fuse alone for tight motor overload protection."
    },
    {
      "id": "gfee3-052",
      "number": 52,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Fuse Inverse-Time Characteristic",
      "sourceTag": "G-Forms · GF-EE-26 (GF-EE-26-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "A fuse wire inherently possesses:",
      "choices": [
        "Inverse time-current characteristics",
        "Direct (positive-slope) time-current characteristics",
        "Definite (constant) time-current characteristics independent of fault magnitude",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "A fuse melts when accumulated Joule heat $I^2 R t$ reaches its melting energy ($I^2 t = \\text{constant}$). Therefore, **larger overcurrents melt the fuse in a shorter time**, giving an **inverse time-current characteristic** (**Choice A**). Choice B would mean higher faults take longer to clear (unsafe and unphysical); Choice C describes a fixed-timer definite-time relay rather than thermal fuse melting; Choice D is false.",
      "calculatorTip": "Constant melting energy $I^2 t = k \\implies t \\propto 1/I^2$ (strictly **inverse** time characteristic).",
      "trap": "Inverse time means **higher current = shorter time**—never confuse 'inverse' with 'slow'."
    },
    {
      "id": "gfee3-053",
      "number": 53,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Motor Overload Thermal Relay",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "A protective relay specifically used for protecting electric motors against sustained overload is a:",
      "choices": [
        "Impedance relay",
        "Electromagnetic attraction-type instantaneous relay",
        "Buchholz relay",
        "Thermal relay"
      ],
      "answerIndex": 3,
      "solution": "A **thermal overload relay** (IEEE Device `49`, bimetallic strip or electronic thermal-model relay) mimics the heating curve ($I^2 t$) of motor windings, allowing brief high locked-rotor starting currents to pass while tripping on sustained **motor overloads** (**Choice D**). Choice A protects transmission lines; Choice B trips instantaneously on short circuits; Choice C protects oil-immersed power transformers with conservator tanks.",
      "calculatorTip": "Match relay to equipment: **Thermal relay (49)** $\\to$ motor overload; **Buchholz** $\\to$ oil transformer; **Impedance/Mho (21)** $\\to$ transmission line.",
      "trap": "Instantaneous electromagnetic relays would nuisance-trip on normal $6\\times$ motor starting inrush—thermal inertia is required for motor overload protection."
    },
    {
      "id": "gfee3-054",
      "number": 54,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Classical Rewirable Fuse Rating Limit",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In classic low-voltage switchgear practice (V.K. Mehta), ordinary rewirable fuse protection is generally used for current ratings up to:",
      "choices": [
        "$50\\text{ A}$",
        "$100\\text{ A}$",
        "$10\\text{ A}$",
        "$20\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "Under classical switchgear guidelines (V.K. Mehta), simple low-cost rewirable fuse protection is generally employed up to **$100\\text{ A}$** (**Choice B**), above which circuit breakers are preferred for reliable arc interruption, three-phase simultaneous tripping, and resettable operation. (Note: in PEC/NEC Article 240 industrial practice, specialized current-limiting HRC/cartridge fuses are manufactured well above $100\\text{ A}$, up to $6{,}000\\text{ A}$.) Choice C, Choice D, and Choice A are well below the classic $100\\text{ A}$ threshold.",
      "calculatorTip": "Classic Mehta switchgear cutoff: ordinary fuse protection up to **$100\\text{ A}$**; modern PEC/NEC cartridge/HRC fuses extend up to $6{,}000\\text{ A}$ when engineered for high fault duty.",
      "trap": "Distinguish classic Mehta rewirable-fuse thresholds ($100\\text{ A}$) from PEC Article 240 standard fuse ratings (which go up to $6{,}000\\text{ A}$)."
    },
    {
      "id": "gfee3-055",
      "number": 55,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Ideal Fuse Wire Properties",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "An ideal fuse wire material should have:",
      "choices": [
        "High specific resistance and high melting point",
        "Low specific resistance and high melting point",
        "High specific resistance and low melting point",
        "Low specific resistance and low melting point"
      ],
      "answerIndex": 3,
      "solution": "A good fuse wire must carry normal load current with minimal $I^2 R$ heat loss and voltage drop (**low specific resistance / high conductivity**), yet melt quickly and cleanly before circuit insulation overheats during a fault (**low melting point**) (**Choice D**). Choice B fails because a high melting point delays clearing and risks fire; Choice A describes a heating element (like Nichrome), not a fuse; Choice C causes excessive power loss and bulky wire size during normal load.",
      "calculatorTip": "Contrast two wires: **Fuse wire** = **LOW** resistivity + **LOW** melting point (silver/tin-lead); **Heater wire** (Nichrome) = **HIGH** resistivity + **HIGH** melting point!",
      "trap": "The #1 exam trap is choosing 'high specific resistance'—high resistivity wastes energy and overheats at normal load; a fuse needs **LOW** resistivity and **LOW** melting point."
    },
    {
      "id": "gfee3-056",
      "number": 56,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Preferred EHV Circuit Breaker",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "For extra-high-voltage (EHV, $230\\text{–}500\\text{ kV}+$) transmission lines, which circuit breaker is preferred in modern substations?",
      "choices": [
        "Bulk oil circuit breaker",
        "Vacuum circuit breaker",
        "$\\text{SF}_6$ gas circuit breaker",
        "Minimum oil circuit breaker"
      ],
      "answerIndex": 2,
      "solution": "**$\\text{SF}_6$ gas circuit breakers** (**Choice C**) dominate modern HV and EHV ($230\\text{–}500\\text{ kV}+$) substations because electronegative $\\text{SF}_6$ gas combines ultra-high dielectric recovery, quiet closed-cycle operation, compact footprint (AIS and GIS), and zero fire hazard. Choice B (VCB) is best at medium voltage ($5\\text{–}38\\text{ kV}$); Choice A and Choice D (oil breakers) carry fire/explosion hazards and heavy maintenance and are obsolete at EHV.",
      "calculatorTip": "Modern breaker dominance: **LV ($\\le 1\\text{ kV}$)** $\\to$ MCB/MCCB/ACB; **MV ($5\\text{–}38\\text{ kV}$)** $\\to$ **Vacuum**; **HV/EHV ($69\\text{–}500\\text{ kV}+$) $\\to$ $\\text{SF}_6$**.",
      "trap": "Never pick oil or vacuum circuit breakers for modern EHV transmission—$\\text{SF}_6$ is the universal modern EHV standard."
    },
    {
      "id": "gfee3-057",
      "number": 57,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "HV Circuit Breaker Operating Cycles",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Among the following options, the number of AC power cycles in which a classic high-speed HV circuit breaker completes its fault-clearing operation is:",
      "choices": [
        "$20\\text{ to }30\\text{ cycles}$",
        "$3\\text{ to }8\\text{ cycles}$",
        "$10\\text{ to }18\\text{ cycles}$",
        "$40\\text{ to }50\\text{ cycles}$"
      ],
      "answerIndex": 1,
      "solution": "Standard HV circuit breakers are classically rated for **$3\\text{ to }8\\text{ cycles}$** (standard IEEE 3-, 5-, and 8-cycle breaker classes, or $\\approx 50\\text{–}133\\text{ ms}$ at $60\\text{ Hz}$; note that ultra-high-speed EHV breakers now reach $1\\text{–}2\\text{ cycles}$) (**Choice B**). Choice C, Choice A, and Choice D ($10\\text{–}50\\text{ cycles}$) are far too slow to preserve transient stability during transmission faults.",
      "calculatorTip": "At $60\\text{ Hz}$, $1\\text{ cycle} = 16.67\\text{ ms}$, so $3\\text{–}8\\text{ cycles} = 50\\text{–}133\\text{ ms}$ (and modern ultra-fast $2\\text{-cycle}$ EHV breakers clear in $33\\text{ ms}$).",
      "trap": "Always choose the fastest standard rating band—slow 10–50 cycle clearing would let generators fall out of synchronism."
    },
    {
      "id": "gfee3-058",
      "number": 58,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Best Fuse Element Metal",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "From a purely electrical and metallurgical standpoint, the material best suited for manufacturing precision HRC fuse elements is:",
      "choices": [
        "Aluminum",
        "Lead",
        "Silver",
        "Copper"
      ],
      "answerIndex": 2,
      "solution": "**Silver** (**Choice C**) is the best material for precision HRC fuse elements because it has the lowest resistivity (highest conductivity) of any metal, does not deteriorate progressively from oxidation (silver oxide decomposes back into silver when heated), and vaporizes cleanly without explosive spatter. Choice D (copper) and Choice A (aluminum) oxidize over time, raising resistance and causing premature nuisance blowing; Choice B (lead) has high resistivity and requires thick wires.",
      "calculatorTip": "Best fuse metal = **Silver** (used inside HRC fuses despite higher cost because only a tiny strip is needed).",
      "trap": "Do not pick copper just because it is common—copper oxidizes at elevated temperatures, whereas silver stays stable across years of load cycling."
    },
    {
      "id": "gfee3-059",
      "number": 59,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Breaking Current Definition",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In a circuit breaker, the RMS fault current that exists at the instant of contact separation is known as the:",
      "choices": [
        "Surge current",
        "Breaking current",
        "Recovery current",
        "Restriking current"
      ],
      "answerIndex": 1,
      "solution": "By IEC/IEEE and Mehta definitions, **breaking (interrupting) current** is the RMS value of fault current that the circuit breaker is capable of interrupting **at the instant of contact separation** (**Choice B**). Choice D and Choice C mix up current with **restriking voltage** and **recovery voltage**; Choice A refers to transient lightning/switching surges rather than rated breaker interruption.",
      "calculatorTip": "Three breaker current terms: **Breaking current** (RMS at contact separation) vs. **Making current** (peak on closing onto a fault, $\\approx 2.55\\,I_{\\text{sym}}$) vs. **Short-time current** (held closed for $3\\text{ s}$).",
      "trap": "'Restriking' and 'recovery' describe **voltages** across contacts—never currents."
    },
    {
      "id": "gfee3-060",
      "number": 60,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "400 kV Air-Blast Operating Time",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Air-blast circuit breakers for $400\\text{ kV}$ power systems are designed to operate in approximately:",
      "choices": [
        "$50\\text{ milliseconds}$",
        "$500\\text{ milliseconds}$",
        "$50\\text{ seconds}$",
        "$50\\text{ microseconds}$"
      ],
      "answerIndex": 0,
      "solution": "At $50/60\\text{ Hz}$, a fast $2.5\\text{- to }3\\text{-cycle}$ EHV air-blast breaker opens and clears the fault in about **$50\\text{ milliseconds}$** ($0.050\\text{ s} = 3.0\\text{ cycles}$ at $60\\text{ Hz}$, or $2.5\\text{ cycles}$ at $50\\text{ Hz}$) (**Choice A**). Choice D ($50\\,\\mu\\text{s}$) is physically impossible for mechanical contacts; Choice B ($0.5\\text{ s} = 30\\text{ cycles}$) and Choice C ($50\\text{ s}$) are far too slow for EHV grid stability.",
      "calculatorTip": "Unit check: $3\\text{ cycles} / 60\\text{ Hz} = 0.050\\text{ s} = \\mathbf{50\\text{ ms}}$!",
      "trap": "Watch the prefix: $50\\,\\mu\\text{s}$ vs. **$50\\text{ ms}$** vs. $500\\text{ ms}$—mechanical HV breakers always operate in the tens-of-milliseconds range."
    },
    {
      "id": "gfee3-061",
      "number": 61,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Breaking Capacity Units (MVA)",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In classical power-system practice, the breaking capacity of a three-phase HV circuit breaker is usually expressed in terms of:",
      "choices": [
        "Volts",
        "MW",
        "MVA",
        "Amperes"
      ],
      "answerIndex": 2,
      "solution": "Classically (Mehta / REE board exams), three-phase breaker **breaking capacity** is expressed as apparent short-circuit power in **MVA**: $S_{\\text{CB}} = \\sqrt{3}\\,V_{LL}\\,I_{\\text{breaking}}$ (**Choice C**). (Note: modern IEC 62271-100 also specifies rated symmetrical breaking current directly in **kA** alongside rated kV.) Choice B (**MW**) is wrong because short circuits are largely inductive (very low power factor, not real power); Choice D and Choice A alone omit either voltage or current from a power-capacity rating.",
      "calculatorTip": "Breaking capacity in MVA $= \\sqrt{3} \\times V_{LL\\,(\\text{kV})} \\times I_{\\text{break}\\,(\\text{kA})}$.",
      "trap": "Never express breaker breaking capacity in **MW**—fault current lags by nearly $90^\\circ$, so fault duty is always apparent power (**MVA** or **kA** at rated kV)."
    },
    {
      "id": "gfee3-062",
      "number": 62,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Contact Force vs. Contact Resistance",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "As the mechanical clamping force pressing two closed electrical contacts together is increased, the contact resistance will:",
      "choices": [
        "Increase linearly",
        "Increase exponentially",
        "Remain unaltered",
        "Decrease"
      ],
      "answerIndex": 3,
      "solution": "Microscopically, even smooth metal contacts touch only at tiny high spots (asperities). Increasing the clamping force crushes more asperities together and breaks thin surface oxide films, enlarging the true metal-to-metal conducting area—so **contact resistance decreases** ($R_c \\propto F^{-n}$) (**Choice D**). Choice A, Choice B, and Choice C contradict contact physics.",
      "calculatorTip": "More contact pressure $\\implies$ larger true contact area $\\implies$ **lower $R_c$** $\\implies$ less $I^2 R_c$ contact heating.",
      "trap": "Weak breaker contact springs are dangerous precisely because lower force **increases** $R_c$ and causes contacts to overheat and weld."
    },
    {
      "id": "gfee3-063",
      "number": 63,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Joule Heat Generation at Contacts",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The heat produced at a closed electrical contact point due to the passage of current will LEAST depend on the:",
      "choices": [
        "Contact resistance",
        "Time duration during which the current flows",
        "Temperature of the surrounding medium",
        "Magnitude of the current flowing"
      ],
      "answerIndex": 2,
      "solution": "By Joule's law, heat **produced** at the contact equals $H = I^2 R_c t$, which depends directly on **current $I$** (Choice D), **contact resistance $R_c$** (Choice A), and **flow duration $t$** (Choice B). The **temperature of the surrounding medium** (**Choice C**) governs heat **dissipation** (cooling) and final temperature rise rather than directly generating Joule heat.",
      "calculatorTip": "Write the formula first: $H = I^2 R_c t$ contains $I$, $R_c$, and $t$—ambient temperature is not in the heat-generation equation!",
      "trap": "Read carefully: heat **produced** ($I^2 R_c t$) vs. final **temperature** (which depends on ambient cooling)."
    },
    {
      "id": "gfee3-064",
      "number": 64,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Minimum Arcing Voltage Physics",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The minimum arcing voltage for platinum contacts is $16\\text{ V}$. It can therefore be concluded that when the circuit voltage across opening platinum contacts stays strictly below $16\\text{ V}$:",
      "choices": [
        "It will not be possible to pass current through closed contacts",
        "It will be possible to interrupt current without sustaining a stable electric arc",
        "It will not be possible to interrupt the circuit",
        "It will be possible to interrupt current without separating the contacts"
      ],
      "answerIndex": 1,
      "solution": "Every contact metal has a characteristic **minimum arcing voltage** ($V_{\\min} \\approx 16\\text{ V}$ for platinum) needed to ionize metal vapor and sustain a cathode spot. If the voltage across the opening gap stays below $16\\text{ V}$ (in a non-inductive circuit), an arc cannot sustain itself, so **current can be interrupted without sustained arcing** (**Choice B**). Choice C, Choice A, and Choice D are physically nonsensical.",
      "calculatorTip": "Below a contact metal's minimum arcing voltage ($\\approx 12\\text{–}16\\text{ V}$), contact separation breaks a resistive circuit cleanly with no sustained plasma arc.",
      "trap": "Watch out for inductive loads in real circuits—an opening inductive circuit can generate an $L\\,di/dt$ spike far above the $12\\text{ V}$ battery voltage and still draw an arc!"
    },
    {
      "id": "gfee3-065",
      "number": 65,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Arc Extinction Methods",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Which of the following is NOT a method of arc dispersion or extinction in switchgear?",
      "choices": [
        "Use of rectifiers",
        "Oil immersion of contacts",
        "Magnetic blow-out of the arc",
        "Deionization of the arc path"
      ],
      "answerIndex": 0,
      "solution": "**Rectifiers** (**Choice A**) convert AC into unidirectional DC—they do **not** disperse or extinguish arcs (in fact, DC is harder to interrupt because it lacks natural current zeros!). By contrast, Choice B (cooling/hydrogen bubble in oil), Choice C (deflecting and stretching the arc into chutes), and Choice D (sweeping out ions with air blast, vacuum, or $\\text{SF}_6$) are all core arc-extinction methods.",
      "calculatorTip": "Real arc-extinction levers: lengthen/split arc (magnetic blowout + chute), cool arc (oil/air/$\\text{SF}_6$), and deionize the gap rapidly at current zero.",
      "trap": "Watch the negative stem ('NOT a method')—rectification changes waveform type rather than quenching plasma."
    },
    {
      "id": "gfee3-066",
      "number": 66,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Contact Spark Suppression Snubber",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Sparking between opening relay or switch contacts in an inductive circuit can be reduced by:",
      "choices": [
        "Inserting an inductor in series with the contacts",
        "Inserting extra resistance in the power supply line only",
        "Inserting a capacitor (or RC snubber) in parallel with the contacts",
        "Inserting a capacitor in series with the contacts"
      ],
      "answerIndex": 2,
      "solution": "Connecting a **capacitor (often with a small series damping resistor as an RC snubber) in parallel across the contacts** (**Choice C**) provides a momentary bypass path for inductive load current as the contacts part, absorbing stored magnetic energy ($\\frac{1}{2}LI^2$) and limiting voltage rise $dv/dt$ so sparks cannot jump the opening gap. Choice D would block DC completely; Choice A **adds** inductive energy and makes sparking worse; Choice B wastes continuous load power.",
      "calculatorTip": "Classic ignition/relay snubber rule: put the spark-quenching **capacitor in PARALLEL across the contacts**.",
      "trap": "Never insert a series inductor to suppress sparking—an inductor opposes sudden current drop ($v = L\\,di/dt$) and creates much **worse** arcing!"
    },
    {
      "id": "gfee3-067",
      "number": 67,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Magnetic Blow-Out Field Direction",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "For magnetic blow-out of an electric arc in an air-break circuit breaker, the magnetic field is produced:",
      "choices": [
        "At $45^\\circ$ with respect to the axis of the arc",
        "Far away inside the remote load circuit",
        "Parallel to the axis of the arc",
        "At right angles ($90^\\circ$) to the axis of the arc"
      ],
      "answerIndex": 3,
      "solution": "An electric arc carries current $I$ like a flexible conductor and experiences the Lorentz force $\\mathbf{F} = I\\,\\mathbf{L} \\times \\mathbf{B}$ with magnitude $F = BIL\\sin\\theta$. Force is maximized ($\\sin 90^\\circ = 1$) when the blow-out magnetic field $\\mathbf{B}$ is **at right angles ($90^\\circ$) to the axis of the arc** (**Choice D**), driving the arc upward into the splitter plates of the arc chute. Choice C gives zero force ($\\sin 0^\\circ = 0$); Choice A wastes $29\\%$ of the force; Choice B cannot act on the contacts.",
      "calculatorTip": "Lorentz force $F = BIL\\sin\\theta$ peaks at $\\theta = \\mathbf{90^\\circ}$ (perpendicular $\\mathbf{B}$ pushes the arc straight into the arc chute).",
      "trap": "A magnetic field **parallel** to the arc axis creates zero deflecting force ($\\mathbf{L} \\times \\mathbf{B} = \\mathbf{0}$)."
    },
    {
      "id": "gfee3-068",
      "number": 68,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Preset Automatic Sensing Device",
      "sourceTag": "G-Forms · GF-EE-27 (GF-EE-27-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "An automatic protective or control device that operates when an electrical quantity reaches a preset value is known as a:",
      "choices": [
        "Mercury switch",
        "Relay",
        "Contactor",
        "Fuse"
      ],
      "answerIndex": 1,
      "solution": "A **relay** (**Choice B**) is an automatic electrically operated device configured with a **preset** pickup threshold (current, voltage, frequency, or time) that actuates its contacts whenever that preset value is reached. Choice A is a tilt-operated mechanical switch; Choice D is a sacrificial one-shot melting link without adjustable pickup contacts; Choice C is a remotely commanded load switch actuated by an external coil signal.",
      "calculatorTip": "Preset pickup threshold + automatic contact actuation = **Relay**.",
      "trap": "Unlike a one-shot fuse, a protective relay is an adjustable, reusable sensing device calibrated to an exact preset pickup value."
    },
    {
      "id": "gfee3-069",
      "number": 69,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Circuit Breaker Core Function",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "During fault interruption, the essential arc-handling function of a circuit breaker is to:",
      "choices": [
        "Ionize the surrounding air permanently",
        "Transmit system voltage across the arc continuously",
        "Sustain and amplify the electric arc",
        "Extinguish the arc safely"
      ],
      "answerIndex": 3,
      "solution": "When live contacts part under load or short-circuit current, an arc inevitably forms; the circuit breaker's essential job is to **extinguish the arc safely** (**Choice D**) at a current zero and restore dielectric strength so current cannot restrike. Choice C, Choice A, and Choice B describe the exact failure mode (arc persistence/reignition) that a circuit breaker is built to prevent.",
      "calculatorTip": "An **isolator** just opens a gap under no-load; a **circuit breaker** has an arc-quenching interrupter specifically to **extinguish the arc** under fault.",
      "trap": "Opening contacts under fault automatically creates an arc—interrupting the circuit succeeds only once the breaker **extinguishes** that arc."
    },
    {
      "id": "gfee3-070",
      "number": 70,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Power Factor of an Electric Arc",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The power factor of the electric arc itself inside an AC circuit breaker is:",
      "choices": [
        "Always unity",
        "Always leading",
        "Always zero",
        "Always lagging"
      ],
      "answerIndex": 0,
      "solution": "An electric arc column behaves electrically as a **purely resistive** (though nonlinear) plasma path—its arc voltage reverses polarity in exact step with arc current, keeping arc voltage and arc current **in phase**, so the arc power factor is **always unity ($\\cos 0^\\circ = 1$)** (**Choice A**). Choice C, Choice D, and Choice B confuse the **arc** power factor with the **faulted power-system** power factor (which is nearly zero lagging).",
      "calculatorTip": "Critical contrast: **Faulted circuit PF $\\approx 0$ lagging** (inductive lines/generators), whereas **Arc column PF $= 1.0$ (unity)** (purely resistive plasma!).",
      "trap": "This is a classic REE trick—do NOT confuse the inductive **power-system** fault power factor (near zero lagging) with the **arc itself** (unity!)."
    },
    {
      "id": "gfee3-071",
      "number": 71,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Flameproof Switchgear Application",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Flameproof (explosion-proof) switchgear is especially required and preferred:",
      "choices": [
        "In standard outdoor air-insulated substations",
        "On open-air low-voltage overhead transmission lines",
        "In underground mines and explosive-gas atmospheres",
        "In all high-MVA outdoor switching yards"
      ],
      "answerIndex": 2,
      "solution": "**Flameproof (explosion-proof) switchgear** uses rugged sealed enclosures with precision flame-quenching flanges so that any internal switching spark or arc cannot ignite surrounding flammable gas (such as methane/firedamp) or combustible coal dust—making it mandatory **in underground mines** and hazardous chemical plants (**Choice C**). Choice B, Choice A, and Choice D are open-air non-hazardous locations where standard weatherproof switchgear is used.",
      "calculatorTip": "Flameproof enclosure = contains any internal arc explosion so hot gases cool before exiting into flammable atmospheres (**mines**, refineries, Class I/II hazardous zones).",
      "trap": "Flameproof switchgear does not stop sparks **inside** the breaker—it prevents internal sparks from igniting explosive gas **outside**."
    },
    {
      "id": "gfee3-072",
      "number": 72,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Air-Blast Compressed Air Quality",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Compressed air used inside an air-blast circuit breaker:",
      "choices": [
        "Must contain maximum carbon dioxide",
        "Must be free from moisture",
        "Must be pre-ionized before opening",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "Compressed air in an air-blast circuit breaker **must be thoroughly dried and free from moisture** (**Choice B**): moisture degrades dielectric strength across insulators, causes internal corrosion, and can freeze into ice inside high-velocity expansion nozzles during sudden depressurization. Choice C would ruin arc interruption (the blast must **deionize**, not ionize); Choice A and Choice D are false.",
      "calculatorTip": "Substation dielectric golden rule: keep BOTH **air-blast compressed air** AND **transformer/breaker insulating oil** strictly **free from moisture**!",
      "trap": "Never pick 'must be ionized'—ionization makes air conductive and keeps the arc burning."
    },
    {
      "id": "gfee3-073",
      "number": 73,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Circuit Breaker Protection Time",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In switchgear timing terminology, the duration from the instant a fault occurs to the instant the circuit breaker's trip coil is energized is known as the:",
      "choices": [
        "Lead time",
        "Lag time",
        "Total operating time",
        "Protection time"
      ],
      "answerIndex": 3,
      "solution": "By standard switchgear timing definitions, the interval from **fault inception to energizing the breaker trip coil** is the **protection time** (also called **relay time**) (**Choice D**). Following that, breaker opening time runs until contacts part, and arcing time runs until final arc extinction. Choice B and Choice A are not breaker timing standards; Choice C includes mechanical opening time after the trip coil is energized.",
      "calculatorTip": "Timing chain: Fault $\\xrightarrow{\\text{Protection (relay) time}}$ Trip coil energized $\\xrightarrow{\\text{Opening time}}$ Contacts part $\\xrightarrow{\\text{Arcing time}}$ Arc extinguished.",
      "trap": "Watch the exact stop point: 'energizing of the trip coil' ends **protection (relay) time**, before the breaker contacts even start separating."
    },
    {
      "id": "gfee3-074",
      "number": 74,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Circuit Breaker Reclosing Time",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In auto-reclosing switchgear terminology, the time duration from the fault/opening initiation until the circuit breaker automatically re-closes its contacts is known as the:",
      "choices": [
        "Gross time",
        "Reclosing time",
        "Total clearing time",
        "Recycle time"
      ],
      "answerIndex": 1,
      "solution": "Overhead transmission and distribution faults are mostly temporary (lightning flashover or tree branch); an auto-recloser (IEEE `79`) trips to extinguish the arc and then automatically closes the breaker back in after a dead-time pause—the interval up to contact re-closure is the **reclosing time** (**Choice B**). Choice C ends at arc extinction (opening), not re-closing; Choice D and Choice A are not standard IEEE/IEC breaker timing terms.",
      "calculatorTip": "IEEE `79` = AC Reclosing Relay; **Reclosing time** measures until the breaker contacts automatically **close** again.",
      "trap": "Do not confuse **total clearing time** (opening + extinguishing the fault) with **reclosing time** (bringing the line back into service)."
    },
    {
      "id": "gfee3-075",
      "number": 75,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Ultra-High-Speed Breaker Clearing Time",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "For a modern high-speed EHV circuit breaker, the total clearing time is nearly:",
      "choices": [
        "$5\\text{ to }10\\text{ cycles}$",
        "$20\\text{ to }50\\text{ cycles}$",
        "$10\\text{ to }15\\text{ cycles}$",
        "$1\\text{ to }2\\text{ cycles}$"
      ],
      "answerIndex": 3,
      "solution": "Modern high-speed EHV circuit breakers (such as fast puffer $\\text{SF}_6$ and air-blast units) achieve a **total clearing time of nearly $1\\text{ to }2\\text{ cycles}$** (roughly $17\\text{–}33\\text{ ms}$ at $60\\text{ Hz}$) (**Choice D**), isolating major transmission faults fast enough to preserve grid stability. Choice A ($5\\text{–}10\\text{ cycles}$) represents slower distribution/legacy breakers; Choice C ($10\\text{–}15\\text{ cycles}$) and Choice B ($20\\text{–}50\\text{ cycles}$) are far too slow for high-speed EHV protection.",
      "calculatorTip": "High-speed EHV clearing = **$1\\text{–}2\\text{ cycles}$** ($\\approx 17\\text{–}33\\text{ ms}$ at $60\\text{ Hz}$); classic standard HV classes run $3\\text{–}8\\text{ cycles}$.",
      "trap": "Do not pick $5\\text{–}10\\text{ cycles}$ or slower ranges for a modern **high-speed** EHV breaker—ultra-fast clearing takes just **$1\\text{ to }2\\text{ cycles}$** to keep generators in synchronism."
    },
    {
      "id": "gfee3-076",
      "number": 76,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Automatic Fault Operation of CB",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In normal automatic protective service, a circuit breaker trips to open the circuit:",
      "choices": [
        "Only when the line is scheduled for routine checking",
        "Whenever normal power is to be supplied",
        "Whenever a fault occurs on the protected line",
        "Only when a manual switch is turned on"
      ],
      "answerIndex": 2,
      "solution": "Although a circuit breaker can also be operated manually for maintenance switching, its defining protective duty is to **trip automatically whenever a fault (short circuit or overload) occurs on the protected line** (**Choice C**), isolating the faulted section before equipment is damaged. Choice D, Choice A, and Choice B describe routine non-fault states.",
      "calculatorTip": "A circuit breaker stays closed during normal load supply and trips automatically via its protective relay when a **fault occurs**.",
      "trap": "Do not confuse routine switching (which a load-break switch can do) with automatic fault clearing (the core mission of a circuit breaker)."
    },
    {
      "id": "gfee3-077",
      "number": 77,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lowest Arc Energy Among Breakers",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Which of the following circuit breakers produces the LEAST arc energy during fault interruption?",
      "choices": [
        "Plain-break bulk oil circuit breaker",
        "Air-blast circuit breaker",
        "Minimum oil circuit breaker",
        "All will produce the exact same arc energy"
      ],
      "answerIndex": 1,
      "solution": "Arc energy equals $E_{\\text{arc}} = \\int v_{\\text{arc}}(t)\\,i(t)\\,dt$ over the arcing duration. Because an **air-blast circuit breaker** sweeps out ionized plasma at high velocity and extinguishes the arc rapidly—often at the very first current zero—its arcing time is shortest and it releases the **least arc energy** (**Choice B**). Choice A (plain oil) has the longest uncontrolled arcing time and highest arc energy; Choice C improves on plain oil but still arcs longer than an air-blast interrupter; Choice D is false.",
      "calculatorTip": "Shorter arcing time $\\implies$ less $\\int v_{\\text{arc}} i\\,dt$ arc energy $\\implies$ less contact erosion (**Air-blast** $<$ Minimum oil $<$ Plain oil).",
      "trap": "Plain-break oil breakers rely on self-generated gas pressure and burn the arc for several half-cycles, producing far MORE arc energy than forced air-blast quenching."
    },
    {
      "id": "gfee3-078",
      "number": 78,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Mho Relay Application",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "A Mho (admittance distance) relay (IEEE Device `21`) is primarily used to protect:",
      "choices": [
        "Power rectifiers",
        "Short low-voltage domestic feeders",
        "Long high-voltage transmission lines",
        "Circuit breaker mechanisms"
      ],
      "answerIndex": 2,
      "solution": "A **Mho relay** is a voltage-restrained directional distance relay whose circular operating characteristic passes through the origin of the $R\\text{–}X$ plane. Because it is inherently directional and covers a narrow zone around the line impedance angle—making it least prone to false trips during power swings—it is the classic choice for **long high-voltage transmission lines** (**Choice C**). Choice A, Choice D, and Choice B do not use distance relays.",
      "calculatorTip": "Distance relay line-length rule: **Short line $\\to$ Reactance relay**; **Medium line $\\to$ Impedance relay**; **Long line $\\to$ Mho relay**.",
      "trap": "Remember the mnemonic **S-M-L = R-I-M** (Short = Reactance, Medium = Impedance, Long = Mho)!"
    },
    {
      "id": "gfee3-079",
      "number": 79,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Merz-Price Protection Application",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Among the following options, Merz-Price circulating-current differential protection (IEEE Device `87`) is specifically used to protect:",
      "choices": [
        "Large AC generators (alternators)",
        "Shunt capacitor banks",
        "Entire outdoor distribution substations as a single relay",
        "Small squirrel-cage induction motors"
      ],
      "answerIndex": 0,
      "solution": "**Merz-Price circulating-current protection** (percentage differential protection, IEEE `87G` / `87T`) compares currents entering and leaving the stator windings via matched CTs on both ends, providing fast unit protection for internal phase-to-phase and earth faults in **large AC generators (alternators)** (**Choice A**) as well as large power transformers. Choice B uses unbalance/overvoltage relays; Choice D uses thermal/overcurrent relays; Choice C misstates unit-zone protection.",
      "calculatorTip": "Merz-Price (`IEEE 87`) = high-speed unit differential protection for **alternators (generators)** and **power transformers** (never long overhead lines).",
      "trap": "Merz-Price requires pilot wires linking CTs on both sides of the protected zone—practical on compact generators, transformers, and busbars, not long feeders."
    },
    {
      "id": "gfee3-080",
      "number": 80,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Thevenin Fault Current Determinants",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "The magnitude of the short-circuit fault current at a point in a power system depends on:",
      "choices": [
        "The pre-fault voltage at the fault point only",
        "The total equivalent impedance up to the fault point only",
        "Both the voltage at the fault point and the total impedance up to the fault",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "By Thevenin's theorem, the bolted short-circuit current at any bus equals $I_f = V_{\\text{th}} / Z_{\\text{th}}$, so it depends directly on **both the pre-fault voltage at the fault point and the total equivalent system impedance up to the fault** (**Choice C**). Choice A and Choice B each name only half of Ohm's/Thevenin's ratio; Choice D is false.",
      "calculatorTip": "Thevenin fault law: $I_f = V_{\\text{pre-fault}} / Z_{\\text{eq}}$—higher source voltage increases $I_f$, while higher impedance up to the fault reduces $I_f$.",
      "trap": "Do not ignore pre-fault bus voltage—fault current scales linearly with $V_{\\text{th}}$ and inversely with $Z_{\\text{th}}$."
    },
    {
      "id": "gfee3-081",
      "number": 81,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Benefits of Neutral Grounding",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Which of the following is an advantage of neutral earthing (grounding) in a three-phase power system?",
      "choices": [
        "Overvoltages due to lightning can be discharged safely to earth",
        "Simplified and reliable design of earth-fault protection",
        "Freedom from persistent arcing grounds",
        "All of the above"
      ],
      "answerIndex": 3,
      "solution": "Grounding the system neutral provides **all three** major benefits (**Choice D**): it allows sufficient ground-fault current for **simple, fast earth-fault relaying** (Choice B), provides a path for **lightning/static overvoltages to discharge to earth** (Choice A), and holds healthy-phase voltages down so **persistent arcing grounds cannot build destructive overvoltages** (Choice C).",
      "calculatorTip": "Neutral grounding wins: kills arcing grounds, keeps healthy phase voltages near $V_{LN}$, discharges static/lightning surges, and makes earth-fault relays trip cleanly.",
      "trap": "In an **ungrounded** system, a single ground fault lets healthy phases climb to $\\sqrt{3}\\,V_{LN}$ and can trigger repetitive $3\\text{–}5\\times$ arcing-ground overvoltages."
    },
    {
      "id": "gfee3-082",
      "number": 82,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Plasma Arc Conduction",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Which of the following is an electrically conducting medium for carrying current across a circuit-breaker contact gap?",
      "choices": [
        "Plasma",
        "Low-temperature neutral gas",
        "Electrically neutral dissociated gas",
        "Moderately warm un-ionized gas"
      ],
      "answerIndex": 0,
      "solution": "A **plasma** (**Choice A**) is a superheated, **ionized** gas containing free electrons and positive ions that move freely under an electric field, turning the contact gap into a low-resistance conducting arc column. Choice B, Choice D, and Choice C contain neutral molecules or neutral atoms without free charge carriers and therefore behave as electrical insulators.",
      "calculatorTip": "Neutral gas (even dissociated into neutral atoms) = **insulator**; **ionized gas (Plasma)** = **conductor**.",
      "trap": "Do not confuse molecular **dissociation** (splitting $\\text{O}_2 \\to 2\\text{O}$ neutral atoms) with **ionization** (stripping free electrons to form conductive **plasma**)."
    },
    {
      "id": "gfee3-083",
      "number": 83,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lightning Protection Measures",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Protection against overvoltages due to lightning on overhead transmission lines and substations is provided by:",
      "choices": [
        "Use of surge diverters (lightning arresters)",
        "Maintaining low tower footing resistance",
        "Use of overhead ground (shield) wires",
        "Any of the above"
      ],
      "answerIndex": 3,
      "solution": "Effective lightning protection combines multiple coordinated defenses: **overhead ground (shield) wires** intercept direct strokes before they hit phase conductors (Choice C), **low tower footing resistance** prevents back-flashovers from tower to phase during a strike (Choice B), and **surge diverters (arresters)** clamp traveling surges at substations before they damage transformers (Choice A). Thus **Choice D** is correct.",
      "calculatorTip": "Three-layer lightning defense: **Shield wire** catches the strike $\\to$ **Low footing $R$** drains it cleanly to earth $\\to$ **Surge arrester** clips residual waves at the substation.",
      "trap": "Overhead ground wires without low tower footing resistance can actually cause **back-flashover** across insulators when $I_{\\text{strike}} R_{\\text{footing}}$ spikes above BIL."
    },
    {
      "id": "gfee3-084",
      "number": 84,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Switching vs. Lightning Surges at EHV/UHV",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q23)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Internal switching overvoltages become more hazardous and govern insulation design more strongly than lightning surges in the case of:",
      "choices": [
        "EHV and UHV transmission systems",
        "$11\\text{ kV}$ medium-voltage systems",
        "Low-voltage distribution systems",
        "Lightly loaded unbalanced low-voltage feeders"
      ],
      "answerIndex": 0,
      "solution": "Lightning surge voltages are relatively independent of nominal line voltage, whereas **switching overvoltages** scale directly as a multiple ($\\approx 2\\text{–}3\\text{ pu}$) of the operating line voltage. Above roughly $345\\text{–}400\\text{ kV}$—in **EHV and UHV systems** (**Choice A**)—switching surges exceed lightning surge levels and dictate tower air clearances and breaker closing resistors. On Choice C and Choice B systems, lightning surges dominate insulation design; Choice D is unrelated.",
      "calculatorTip": "Insulation design crossover (~300–400 kV): below $\\sim 300\\text{ kV}$ $\\to$ **Lightning** dominates; **EHV/UHV ($\\ge 400\\text{ kV}$)** $\\to$ **Switching surges** dominate!",
      "trap": "Because switching surge voltage scales with $V_{\\text{rated}}$ while lightning amplitude does not, switching surges overtake lightning specifically at **EHV and UHV** levels."
    },
    {
      "id": "gfee3-085",
      "number": 85,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Contact Gap Ionization Mechanisms",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "In circuit breakers, the contact space during arc initiation and burning is ionized by:",
      "choices": [
        "Thermionic (thermal) emission of electrons from hot contact surfaces",
        "Field emission of electrons from contact surfaces under intense electric gradient",
        "Thermal ionization of the gas between contacts",
        "Any of the above"
      ],
      "answerIndex": 3,
      "solution": "As circuit-breaker contacts part, multiple physical mechanisms supply free electrons and ions to the gap: intense micro-gap electric fields pull electrons off the cathode via **field emission** (Choice B), incandescent contact tips boil off electrons via **thermionic emission** (Choice A), and extreme arc temperatures ($6{,}000\\text{–}20{,}000\\text{ K}$) sustain **thermal ionization of the gas** (Choice C). Therefore **Choice D** is correct.",
      "calculatorTip": "Arc ignition & maintenance trio: **Field emission** (tiny initial gap) + **Thermionic emission** (hot cathode) + **Thermal gas ionization** (hot plasma column).",
      "trap": "All three ionization mechanisms act together across the arc lifecycle—do not pick just one."
    },
    {
      "id": "gfee3-086",
      "number": 86,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Current-Limiting Reactor Construction",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q24)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Power-system current-limiting reactors may be constructed as:",
      "choices": [
        "Air-cooled, air-cored (dry-type) reactors",
        "Oil-immersed, non-magnetically shielded reactors",
        "Oil-immersed, magnetically shielded reactors",
        "Any of the above"
      ],
      "answerIndex": 3,
      "solution": "Current-limiting reactors are built without a closed iron core (so they never saturate during massive short circuits!) and come in three standard constructions (Mehta Ch. 17): **dry air-cooled air-cored** (concrete/fiberglass cast, Choice A), **oil-immersed magnetically shielded** (laminated iron packets around the tank to guide stray flux, Choice C), and **oil-immersed non-magnetically shielded** (copper/aluminum tank rings to oppose stray flux, Choice B). Therefore **Choice D** is correct.",
      "calculatorTip": "Why reactors are **air-cored**: iron saturates under huge fault currents and loses inductance, whereas air-core reactance stays linear right through maximum fault current!",
      "trap": "Do not think 'magnetically shielded' means an iron **core**—the magnetic shield only lines the outer oil tank wall to stop eddy-current heating in the steel tank."
    },
    {
      "id": "gfee3-087",
      "number": 87,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Role of Series Current-Limiting Reactors",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q25)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Series current-limiting reactors are installed at strategic locations (generator leads, busbar tie sections, or outgoing feeders) in a power system to:",
      "choices": [
        "Inject neutralizing surges of opposite polarity",
        "Bring down the short-circuit fault level within the interrupting capacity of the switchgear",
        "Discharge shunt capacitor banks during maintenance",
        "Directly divert lightning surges straight to ground"
      ],
      "answerIndex": 1,
      "solution": "Adding a high-reactance, low-resistance **series reactor** increases total system reactance $X_{\\text{th}}$ seen by a short circuit, cutting fault current $I_f = V/X_{\\text{th}}$ so existing circuit breakers stay safely **within their rated interrupting (breaking) capacity** (**Choice B**) while also helping maintain busbar voltage during a feeder fault. Choice D is the role of surge arresters; Choice A and Choice C are unrelated.",
      "calculatorTip": "Series reactor = adds $j X_r$ to **limit fault MVA**; Shunt reactor = absorbs charging VARs to cure **Ferranti light-load overvoltage**!",
      "trap": "Never mix up **series reactors** (fault-current limiting) with **shunt reactors** (light-load Ferranti voltage control)."
    },
    {
      "id": "gfee3-088",
      "number": 88,
      "subtopic": "Circuit Breakers",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Sources of Power System Overvoltages",
      "sourceTag": "G-Forms · GF-EE-28 (GF-EE-28-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Circuit Breakers"
      ],
      "prompt": "Overvoltage surges in an electrical power system may be caused by:",
      "choices": [
        "System resonance or ferroresonance (internal surges)",
        "Circuit switching operations (internal surges)",
        "Lightning strokes (external surges)",
        "Any of the above"
      ],
      "answerIndex": 3,
      "solution": "Power-system overvoltages fall into two main categories: **external surges** caused by **lightning** (Choice C), and **internal surges** caused by **switching** lines, transformers, or capacitor banks (Choice B), arcing grounds, or **resonance** ($X_L = X_C$) (Choice A). Therefore **Choice D** is correct.",
      "calculatorTip": "Two surge families: **External** = Lightning; **Internal** = Switching, Resonance, Arcing grounds, Insulation faults.",
      "trap": "Do not assume only lightning creates hazardous overvoltages—on EHV grids ($\\ge 345\\text{ kV}$), internal **switching surges** actually govern insulation design!"
    },
    {
      "id": "gfee3-089",
      "number": 89,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Plant Operating/Running Cost Comparison",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following conventional generating stations has the highest running (fuel and operating) cost per kWh generated?",
      "choices": [
        "Thermal (coal/oil steam) power station",
        "Nuclear power station",
        "Hydroelectric power station",
        "None of these"
      ],
      "answerIndex": 0,
      "solution": "Among thermal, nuclear, and hydroelectric stations, a **thermal (fossil-fuel steam) power station** (**Choice A**) has the **highest running cost** per kWh because it continuously burns massive tonnages of coal, oil, or gas and handles ash/emissions. Choice C (hydro) has virtually zero fuel cost (lowest running cost); Choice B (nuclear) has high capital cost but low fuel cost per kWh because a tiny mass of uranium yields huge energy; Choice D is false.",
      "calculatorTip": "Running cost ranking (highest to lowest): Diesel/Gas Turbine $>$ **Thermal Steam (Coal)** $>$ Nuclear $>$ **Hydro** (lowest running cost!).",
      "trap": "Do not confuse **capital cost** (building the plant—high for hydro & nuclear) with **running cost** (fuel burned per kWh—highest for fossil thermal plants)."
    },
    {
      "id": "gfee3-090",
      "number": 90,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Seawater Tidal Power Generation",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following named methods of generating electric power directly from coastal sea water is commercially established and predictable?",
      "choices": [
        "Generic fresh water power",
        "Tidal power",
        "Uncontrolled open-ocean power",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "**Tidal power** (**Choice B**) harnesses the periodic, astronomically predictable rise and fall of coastal sea tides through tidal barrages or tidal stream turbines (such as the La Rance and Sihwa Lake stations). Choice A refers generically to inland freshwater hydro; Choice C is a vague umbrella term rather than a specific proven commercial method; Choice D is false.",
      "calculatorTip": "Tidal energy advantage: unlike wind or solar, lunar tidal cycles are **100% predictable** years in advance.",
      "trap": "Match 'sea water' directly to **tidal power**—inland hydroelectric stations run on freshwater rivers, not sea water."
    },
    {
      "id": "gfee3-091",
      "number": 91,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Conventional vs. Unconventional Energy",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In standard power-generation classification, which one of the following is NOT classified as an unconventional (non-conventional) renewable source of energy?",
      "choices": [
        "Geothermal power",
        "Wind energy",
        "Tidal power",
        "Nuclear energy"
      ],
      "answerIndex": 3,
      "solution": "Classical power-plant textbooks classify **coal/oil/gas thermal, large hydro, and nuclear fission** as **conventional** utility energy sources, whereas **tidal** (Choice C), **geothermal** (Choice A), **wind** (Choice B), solar, and biomass are grouped as **unconventional (non-conventional / renewable)** sources. Therefore **Choice D** (nuclear energy) is NOT an unconventional renewable source.",
      "calculatorTip": "Conventional big three = **Fossil Thermal, Hydro, Nuclear**; Non-conventional renewables = **Solar, Wind, Tidal, Geothermal, Biomass**.",
      "trap": "Watch the double negative ('NOT unconventional' = **conventional**)—nuclear fission is non-renewable and grouped with conventional utility generation."
    },
    {
      "id": "gfee3-092",
      "number": 92,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Steam Power Plant Thermodynamic Cycle",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Coal-fired steam thermal power plants operate closely on which thermodynamic cycle?",
      "choices": [
        "Brayton cycle",
        "Otto cycle",
        "Rankine cycle",
        "Binary vapor cycle"
      ],
      "answerIndex": 2,
      "solution": "A coal-fired steam power station pumps liquid water to high pressure, boils and superheats it into steam, expands the steam through a turbine, and condenses it back to water—the classic **Rankine vapor power cycle** (**Choice C**). Choice D uses two coupled fluids (e.g., mercury-steam or geothermal ORC); Choice B is for spark-ignition gasoline engines; Choice A is for gas turbines.",
      "calculatorTip": "Cycle map: **Steam/Coal/Nuclear $\\to$ Rankine**; **Gas Turbine $\\to$ Brayton**; **Gasoline IC $\\to$ Otto**; **Diesel IC $\\to$ Diesel**.",
      "trap": "Never pick Brayton for a steam turbine—Brayton is the gas-turbine air cycle, whereas Rankine is the vapor-steam cycle."
    },
    {
      "id": "gfee3-093",
      "number": 93,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Improving Steam Plant Efficiency",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "The thermal efficiency of a steam power plant improves with:",
      "choices": [
        "The use of higher boiler steam pressures (and temperatures)",
        "Pumping a larger quantity of cooling water without raising steam conditions",
        "Simply burning an increased quantity of coal",
        "Operating the plant continuously at a very low load"
      ],
      "answerIndex": 0,
      "solution": "Raising **boiler steam pressure** (and superheat temperature) increases the average temperature at which heat enters the Rankine cycle, directly lifting thermal efficiency (**Choice A**). Choice C only increases fuel input proportionally to output (not efficiency); Choice D actually **reduces** efficiency due to fixed no-load/auxiliary losses; Choice B increases auxiliary pumping power without raising steam-side cycle pressure.",
      "calculatorTip": "Carnot intuition: Rankine efficiency rises when you **raise** heat-addition temperature (higher boiler pressure/superheat) or **lower** heat-rejection temperature (deeper condenser vacuum).",
      "trap": "Burning more coal makes more megawatts, NOT higher **efficiency**—efficiency is work out divided by heat in."
    },
    {
      "id": "gfee3-094",
      "number": 94,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Rankine Cycle Efficiency Enhancements",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following contributes to improving the practical thermal efficiency of a Rankine cycle in a thermal power plant?",
      "choices": [
        "Regenerative extraction of steam for preheating boiler feedwater",
        "Reheating steam at an intermediate turbine stage",
        "Use of high boiler steam pressures",
        "All of the above"
      ],
      "answerIndex": 3,
      "solution": "Modern steam power stations combine **all three** Rankine improvements (**Choice D**): **high boiler pressure** raises boiling temperature (Choice C), **regeneration** bleeds partially expanded steam to preheat cold feedwater so less external fuel heats cold water (Choice A), and **intermediate reheating** raises mean expansion temperature while keeping low-pressure turbine exhaust steam dry (Choice B).",
      "calculatorTip": "Big three Rankine upgrades: **High Pressure/Superheat** + **Regeneration** (feedwater heaters) + **Reheat** (prevents wet-steam blade erosion too!).",
      "trap": "All three are standard real-world steam-plant upgrades—do not pick just one when 'All of the above' is offered."
    },
    {
      "id": "gfee3-095",
      "number": 95,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "High-Pressure vs. Fire-Tube Boilers",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following is NOT a high-pressure water-tube boiler?",
      "choices": [
        "Lancashire boiler",
        "La Mont boiler",
        "Loeffler boiler",
        "Velox boiler"
      ],
      "answerIndex": 0,
      "solution": "The **Lancashire boiler** (**Choice A**) is a classic horizontal twin-flue **fire-tube** shell boiler limited to low/medium pressures (typically $\\le 15\\text{–}16\\text{ bar}$). By contrast, **Loeffler** (Choice C, $\\sim 140\\text{ bar}$), **Velox** (Choice D, pressurized combustion $\\sim 80\\text{ bar}$), and **La Mont** (Choice B, forced-circulation $\\sim 130\\text{ bar}$) are famous high-pressure water-tube boilers.",
      "calculatorTip": "Low-pressure fire-tube boilers (shell around fire tubes): **Lancashire, Cornish, Cochran, Locomotive**; High-pressure water-tube boilers: **Benson, La Mont, Loeffler, Velox, Babcock-Wilcox**.",
      "trap": "Remember why fire-tube boilers cannot go high-pressure: thick large-diameter outer drums would burst under $100+\\text{ bar}$ steam pressure."
    },
    {
      "id": "gfee3-096",
      "number": 96,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Steam Station Overall Efficiency",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "The overall thermal efficiency of a modern coal-fired steam power station is typically in the range of:",
      "choices": [
        "$68\\text{–}79\\%$",
        "$44\\text{–}62\\%$",
        "$18\\text{–}24\\%$",
        "$30\\text{–}40\\%$"
      ],
      "answerIndex": 3,
      "solution": "Accounting for boiler, turbine, condenser latent-heat rejection (the single largest loss!), generator, and auxiliary losses, a utility steam power station achieves an **overall thermal efficiency around $30\\text{–}40\\%$** (roughly $32\\text{–}38\\%$ subcritical, up to $\\sim 40\\text{–}42\\%$ supercritical) (**Choice D**). Choice C reflects obsolete 1940s small plants; Choice B corresponds to **combined-cycle gas turbine (CCGT)** plants ($55\\text{–}62\\%$); Choice A exceeds practical Carnot limits for steam plants.",
      "calculatorTip": "Efficiency benchmarks: Simple Steam/Coal $\\approx \\mathbf{30\\text{–}40\\%}$; Combined-Cycle Gas (CCGT) $\\approx 55\\text{–}62\\%$; Hydroelectric $\\approx 80\\text{–}90\\%$.",
      "trap": "Most lost heat in a steam power plant ($\\sim 50\\%$) is rejected in the **condenser** as latent heat of vaporization—keeping overall thermal efficiency around $30\\text{–}40\\%$."
    },
    {
      "id": "gfee3-097",
      "number": 97,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lowest Pressure Point in Rankine Cycle",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In a condensing steam turbine power plant cycle, the lowest steam pressure occurs in the:",
      "choices": [
        "Superheater",
        "Boiler",
        "Condenser",
        "Turbine inlet"
      ],
      "answerIndex": 2,
      "solution": "The **condenser** (**Choice C**) operates under deep **vacuum** (typically $5\\text{–}10\\text{ kPa}$ absolute, far below atmospheric pressure!) as cold circulating water condenses exhaust steam back into liquid water—creating the lowest pressure in the entire Rankine loop so steam expands maximally through the turbine. Choice B and Choice A sit at the highest pressure of the cycle; Choice D receives high-pressure live steam from the superheater.",
      "calculatorTip": "Pressure profile around the Rankine loop: Pump raises to **HIGHEST** (Boiler $\\to$ Superheater $\\to$ Turbine inlet) $\\to$ Turbine drops pressure down to **LOWEST vacuum inside the Condenser**!",
      "trap": "Even if an option says 'turbine exhaust/outlet', steam flows **from** the turbine exhaust **into** the condenser only because the **condenser** holds the deepest vacuum."
    },
    {
      "id": "gfee3-098",
      "number": 98,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Ultimate vs. Proximate Coal Analysis",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "The exact elemental chemical composition of coal (percent carbon, hydrogen, oxygen, nitrogen, sulfur, and ash) is determined by:",
      "choices": [
        "Proximate analysis",
        "Ultimate analysis",
        "Orsat analysis",
        "All of the above"
      ],
      "answerIndex": 1,
      "solution": "**Ultimate analysis** (**Choice B**) breaks coal down by weight into its individual **chemical elements** ($\\text{C, H, O, N, S}$, plus moisture and ash) needed for stoichiometric air–fuel combustion calculations. Choice A (**proximate analysis**) measures only physical heating fractions (moisture, volatile matter, fixed carbon, ash); Choice C (**Orsat analysis**) analyzes dry **flue gas** ($\\text{CO}_2, \\text{O}_2, \\text{CO}$), not raw coal; Choice D is false.",
      "calculatorTip": "Three fuel/combustion tests: **Proximate** = physical coal fractions; **Ultimate** = **elemental chemical composition** of coal; **Orsat** = dry **flue gas** composition.",
      "trap": "Do not confuse Proximate (moisture/volatiles/fixed carbon/ash) with **Ultimate** (chemical elements C, H, O, N, S)."
    },
    {
      "id": "gfee3-099",
      "number": 99,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Low-Head High-Flow Hydro Turbine",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "For a hydroelectric site with low water head ($< 30\\text{ m}$) and very high river discharge, the hydraulic turbine used is a:",
      "choices": [
        "Kaplan turbine",
        "Jonval turbine",
        "Francis turbine",
        "Pelton wheel"
      ],
      "answerIndex": 0,
      "solution": "A **Kaplan turbine** (**Choice A**) is an axial-flow propeller reaction turbine with pitch-adjustable runner blades engineered specifically for **low head ($< 30\\text{ m}$) and large discharge** while maintaining high efficiency across variable river flows. Choice C (Francis) serves **medium heads** ($30\\text{–}300\\text{ m}$); Choice D (Pelton) serves **high heads** ($> 300\\text{ m}$) with small flow; Choice B is an obsolete 19th-century axial turbine.",
      "calculatorTip": "Hydro head ladder (high to low): **Pelton** (high head, low flow, impulse) $\\to$ **Francis** (medium head, reaction) $\\to$ **Kaplan** (low head, high flow, reaction).",
      "trap": "Remember the specific-speed trend: **Pelton** = lowest specific speed (high head); **Kaplan** = highest specific speed (low head, huge discharge)."
    },
    {
      "id": "gfee3-100",
      "number": 100,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Hydrograph Definition",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In hydroelectric engineering, a graphical plot of river water discharge ($Q$) versus time is known as a:",
      "choices": [
        "Topograph",
        "Monograph",
        "Hectograph",
        "Hydrograph"
      ],
      "answerIndex": 3,
      "solution": "A **hydrograph** (**Choice D**) plots volumetric water flow rate (discharge in $\\text{m}^3/\\text{s}$) against time (hours, days, or months); the area beneath a hydrograph gives the total volume of water available for reservoir storage and energy estimation. Choice B (treatise), Choice C (duplicating machine), and Choice A (terrain map) are unrelated words.",
      "calculatorTip": "Hydro plots: **Hydrograph** = Discharge vs. Time; **Flow-duration curve** = Discharge sorted from highest to lowest vs. % of time; **Mass curve** = Cumulative volume vs. Time.",
      "trap": "Do not confuse a **hydrograph** (discharge vs. chronological time) with a **load curve** (MW demand vs. time)."
    },
    {
      "id": "gfee3-101",
      "number": 101,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Francis Turbine Classification",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A Francis hydraulic turbine is classified as an:",
      "choices": [
        "Outward-flow reaction turbine",
        "Inward-flow (mixed-flow) reaction turbine",
        "Inward-flow impulse turbine",
        "Outward-flow impulse turbine"
      ],
      "answerIndex": 1,
      "solution": "In a **Francis turbine**, pressurized water enters the spiral scroll case around the outer perimeter, flows **radially inward** through guide vanes and runner blades, and exits axially into a draft tube—making it an **inward-flow (modern mixed-flow) reaction turbine** (**Choice B**). Choice D and Choice C wrongly call it an impulse turbine; Choice A describes a Fourneyron turbine (outward flow), not Francis.",
      "calculatorTip": "Francis turbine = medium head + **inward/mixed flow** + **reaction** + uses a **draft tube**.",
      "trap": "Water enters a Francis runner from the **outside** moving **inward** (never outward), and remains pressurized across the runner (reaction, never impulse)."
    },
    {
      "id": "gfee3-102",
      "number": 102,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Spouting Velocity Definition",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In hydraulic turbine mechanics, spouting velocity ($\\sqrt{2gH}$) is defined as the:",
      "choices": [
        "Average water velocity inside the tailrace channel",
        "$50\\%$ of the ideal velocity of a water jet",
        "Actual measured velocity of a water jet including nozzle friction",
        "Ideal (frictionless theoretical) velocity of a water jet under head $H$"
      ],
      "answerIndex": 3,
      "solution": "**Spouting velocity** equals $v_s = \\sqrt{2gH}$—the **ideal theoretical velocity of a free jet** converting $100\\%$ of available head $H$ into kinetic energy with zero friction losses (**Choice D**). Choice C is the actual jet velocity $v_1 = C_v\\sqrt{2gH}$ (slightly lower due to nozzle velocity coefficient $C_v \\approx 0.97\\text{–}0.99$); Choice B is the optimal Pelton **bucket peripheral speed** ($u \\approx 0.45\\text{–}0.50\\,v_1$), not spouting velocity; Choice A is tailrace velocity.",
      "calculatorTip": "Speed ratio $\\phi = u / \\sqrt{2gH}$ compares runner peripheral speed $u$ to the **spouting (ideal jet) velocity** $\\sqrt{2gH}$.",
      "trap": "Do not confuse optimal Pelton bucket speed ($\\approx 0.5\\,v_{\\text{jet}}$) with spouting velocity ($\\sqrt{2gH}$, the full ideal jet speed)."
    },
    {
      "id": "gfee3-103",
      "number": 103,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Kaplan Turbine Classification",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A Kaplan hydraulic turbine is a:",
      "choices": [
        "Outward-flow reaction turbine",
        "High-head mixed-flow turbine",
        "Low-head axial-flow reaction turbine",
        "Inward-flow impulse turbine"
      ],
      "answerIndex": 2,
      "solution": "A **Kaplan turbine** (**Choice C**) is a **low-head, axial-flow reaction turbine** whose water flows parallel to the runner shaft across adjustable propeller blades. Choice B describes high/medium-head Francis units; Choice D and Choice A give wrong flow directions and turbine types.",
      "calculatorTip": "Kaplan = **Low head** + **Axial flow** + **Adjustable blades** + **Reaction** (uses a draft tube).",
      "trap": "Do not confuse Kaplan (adjustable axial blades) with a fixed-blade propeller turbine—both are low-head axial reaction turbines, while Kaplan adjusts blade pitch for high part-load efficiency."
    },
    {
      "id": "gfee3-104",
      "number": 104,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Impulse Turbine Energy Conversion",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which statement correctly describes a hydraulic impulse turbine (such as a Pelton wheel)?",
      "choices": [
        "It is best suited for very low-head, high-discharge river sites",
        "Its runner must always operate completely submerged in tailrace water",
        "It relies on a vacuum draft tube to recover exit pressure head",
        "It operates by converting all available water pressure head into kinetic energy in the nozzle before striking the runner"
      ],
      "answerIndex": 3,
      "solution": "In a hydraulic **impulse turbine**, the stationary nozzle **converts $100\\%$ of available pressure head into a high-speed atmospheric jet (kinetic energy)** before the jet strikes the runner buckets (**Choice D**). Because the runner spins freely in atmospheric air above the tailrace, it is **not submerged** (Choice B false), uses **no draft tube** (Choice C false, reaction turbines use draft tubes), and is suited for **high head**, not low head (Choice A false).",
      "calculatorTip": "Impulse vs. Reaction: **Impulse** = all pressure becomes velocity inside nozzle, runs in air, no draft tube; **Reaction** = pressurized casing + runner + draft tube.",
      "trap": "Never assign a draft tube or submerged runner to a Pelton impulse wheel—submerging a Pelton wheel creates severe churning drag."
    },
    {
      "id": "gfee3-105",
      "number": 105,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Gas Turbine Thermodynamic Cycle",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "An open- or closed-cycle gas turbine power plant operates on the:",
      "choices": [
        "Carnot cycle",
        "Rankine cycle",
        "Brayton (Joule) cycle",
        "Dual combustion cycle"
      ],
      "answerIndex": 2,
      "solution": "A **gas turbine** compresses air adiabatically, adds heat at constant pressure in the combustor, expands hot gas through the turbine, and rejects heat at constant pressure—the **Brayton (Joule) cycle** (**Choice C**). Choice A is the theoretical reversible ceiling; Choice D models high-speed diesel piston engines; Choice B is for steam vapor power plants.",
      "calculatorTip": "Gas turbine = **Brayton cycle** (two isentropics + two constant-pressure isobars).",
      "trap": "Do not confuse Rankine (phase-change steam cycle) with Brayton (single-phase gas-turbine cycle)."
    },
    {
      "id": "gfee3-106",
      "number": 106,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Nuclear Power Reactor Reaction",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q21)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Commercial nuclear power reactors currently generate thermal energy by employing:",
      "choices": [
        "Nuclear fission",
        "Both nuclear fusion and fission equally in the same core",
        "Nuclear fusion",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "Every commercial nuclear power plant (PWR, BWR, CANDU, etc.) releases heat through controlled **nuclear fission** (**Choice A**)—splitting heavy nuclei such as $^{235}\\text{U}$ or $^{239}\\text{Pu}$ with thermal neutrons in a sustained chain reaction. Choice C (fusing light nuclei like deuterium/tritium) remains experimental for commercial grid generation; Choice B and Choice D are false.",
      "calculatorTip": "**Fission** = splitting heavy uranium atoms (today's nuclear reactors); **Fusion** = joining light hydrogen isotopes (the sun & experimental tokamaks).",
      "trap": "Do not mix up the similar-sounding words **fission** (divide/split = commercial reactors) and **fusion** (fuse/join = stars)."
    },
    {
      "id": "gfee3-107",
      "number": 107,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Diesel Air-Standard Efficiency Parameter",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q23)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Among the following parameters, the ideal air-standard thermal efficiency of a Diesel cycle depends directly on the:",
      "choices": [
        "Brand of fuel oil used",
        "Shaft output torque",
        "Engine rotational speed (rpm)",
        "Compression ratio"
      ],
      "answerIndex": 3,
      "solution": "The air-standard thermal efficiency of the Diesel cycle is $\\eta_{\\text{Diesel}} = 1 - \\frac{1}{r^{\\gamma - 1}}\\left[\\frac{\\rho^{\\gamma} - 1}{\\gamma(\\rho - 1)}\\right]$, which depends strictly on the **compression ratio $r$** (**Choice D**), cutoff ratio $\\rho$, and specific-heat ratio $\\gamma$. Choice C, Choice A, and Choice B do not appear in the ideal air-standard efficiency equation.",
      "calculatorTip": "Higher compression ratio $r$ raises efficiency for BOTH Otto ($1 - r^{1-\\gamma}$) and Diesel cycles—while larger cutoff ratio $\\rho$ slightly lowers Diesel efficiency at the same $r$.",
      "trap": "Air-standard cycles model ideal air as the working fluid, so fuel type, rpm, and torque do not enter the ideal efficiency formula."
    },
    {
      "id": "gfee3-108",
      "number": 108,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Highest Air-Fuel Ratio Engine",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q24)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following prime movers operates with the highest overall air-to-fuel mass ratio?",
      "choices": [
        "Spark-ignition gas engine",
        "Spark-ignition petrol (gasoline) engine",
        "Gas turbine",
        "Compression-ignition diesel engine"
      ],
      "answerIndex": 2,
      "solution": "A **gas turbine** (**Choice C**) operates with a very high overall air-fuel mass ratio of roughly **$50:1$ to $100:1$** because large amounts of excess cooling air must dilute the hot combustion gases to keep turbine inlet blade temperatures within metallurgical limits. By contrast, Choice B (petrol $\\approx 14.7:1$), Choice A (gas engine $\\approx 15\\text{–}17:1$), and Choice D (diesel $\\approx 18\\text{–}30:1$) run much richer overall mixtures.",
      "calculatorTip": "Air-fuel ratio ladder: Petrol ($\\sim 15:1$) $<$ Diesel ($\\sim 20\\text{–}30:1$) $\\ll$ **Gas Turbine ($\\sim 60:1$ to $100:1$)**.",
      "trap": "Do not confuse high **compression ratio** (diesel engine) with highest **air-fuel ratio** (**gas turbine**, needed for blade cooling)."
    },
    {
      "id": "gfee3-109",
      "number": 109,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "External vs. Internal Combustion Cycles",
      "sourceTag": "G-Forms · GF-EE-29 (GF-EE-29-Q25)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Internal combustion (IC) engines NEVER operate on the:",
      "choices": [
        "Dual combustion cycle",
        "Diesel cycle",
        "Otto cycle",
        "Rankine cycle"
      ],
      "answerIndex": 3,
      "solution": "The **Rankine cycle** (**Choice D**) is a closed-loop **external-combustion** vapor power cycle where fuel burns outside a boiler to convert liquid water into steam for a turbine—never inside an internal-combustion cylinder. Choice B (Diesel), Choice C (Otto), and Choice A (Dual) are all classic air-standard **internal combustion** piston-engine cycles.",
      "calculatorTip": "IC cycles (air-standard): **Otto, Diesel, Dual**; External vapor cycle (water/steam): **Rankine**.",
      "trap": "Watch the negative stem ('never work on')—Rankine is the lone external-combustion steam cycle."
    },
    {
      "id": "gfee3-110",
      "number": 110,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Load Factor Formula",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "The load factor of a power system or generating station during a given period is defined as:",
      "choices": [
        "$\\dfrac{\\text{Maximum load}}{\\text{Installed capacity}}$",
        "$\\dfrac{\\text{Maximum load}}{\\text{Average load}}$",
        "$\\dfrac{\\text{Average load}}{\\text{Maximum load (peak demand)}}$",
        "$\\dfrac{\\text{Average load}}{\\text{Installed capacity}}$"
      ],
      "answerIndex": 2,
      "solution": "**Load factor** equals **Average load divided by Maximum demand** over a period ($\\text{LF} = \\frac{P_{\\text{avg}}}{P_{\\max}} \\le 1$) (**Choice C**). Choice D defines **Plant Capacity Factor (PCF)**; Choice A defines **Plant Utilization Factor**; Choice B is the reciprocal of load factor ($\\ge 1$).",
      "calculatorTip": "Keep the three denominators straight: **Load Factor** $\\div$ Peak Demand; **Capacity Factor** $\\div$ Installed Capacity; **Demand Factor** = Peak Demand $\\div$ Connected Load.",
      "trap": "Do not mix up Load Factor (average/peak) with Plant Capacity Factor (average/installed capacity)—they match ONLY when reserve capacity is zero."
    },
    {
      "id": "gfee3-111",
      "number": 111,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Load Curve Definition",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A chronological load curve of a power station is a plot of:",
      "choices": [
        "Electrical load versus generator current",
        "Electrical load (kW or MW) versus time",
        "Electrical load versus installed capacity",
        "Electrical load versus cost of generation"
      ],
      "answerIndex": 1,
      "solution": "A **load curve** plots **instantaneous power demand (kW or MW) on the vertical axis against chronological time (hours, days, or months) on the horizontal axis** (**Choice B**). The area under the load curve equals total energy generated (kWh or MWh), and dividing that area by total hours gives the average load. Choice D, Choice A, and Choice C plot other relationships.",
      "calculatorTip": "Key load-curve facts: Peak height = **Max Demand**; Area under curve = **Total Energy (kWh)**; Area $\\div$ Time = **Average Load**.",
      "trap": "Do not confuse a chronological **load curve** (ordered by clock time) with a **load-duration curve** (same loads re-sorted from highest to lowest)."
    },
    {
      "id": "gfee3-112",
      "number": 112,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Seasonal Peak Demand (Tropical/Hot Cities)",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In tropical and hot-climate cities (such as Philippine and South Asian urban grids), during which season is the electrical load on a power plant supplying a city typically highest?",
      "choices": [
        "Summer (dry hot season)",
        "Rainy season",
        "Cool winter season",
        "Autumn"
      ],
      "answerIndex": 0,
      "solution": "In tropical and warm-climate cities (including Metro Manila and most Philippine/South Asian grids), heavy residential and commercial air-conditioning, refrigeration, and fan cooling push electrical demand to its annual peak during **summer** (**Choice A**). (Note: in cold high-latitude cities with electric heating, peak demand can occur in winter instead.) Choice B, Choice C, and Choice D see lower cooling loads in warm-climate cities.",
      "calculatorTip": "In the Philippines (NGCP grid), annual peak demand hits in **April–May (hot dry summer)** when cooling loads surge and hydro output is low.",
      "trap": "Remember climate context: tropical/hot cities are **summer-peaking** due to air conditioning."
    },
    {
      "id": "gfee3-113",
      "number": 113,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Driver of Summer Peak Load",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "During hot summer months in urban grids, the sharp increase in electrical demand is primarily due to:",
      "choices": [
        "School vacations in academic institutions",
        "Increased municipal water supply only",
        "Increased nighttime commercial street lighting",
        "Increased use of electric fans and air conditioners"
      ],
      "answerIndex": 3,
      "solution": "Space cooling—specifically the **increased operation of air conditioners, chillers, and electric fans** (**Choice D**)—is the dominant driver of summer urban load spikes. Choice A actually reduces school/campus demand; Choice B and Choice C are minor compared to widespread building air-conditioning load (and summer days have **more** daylight, not less).",
      "calculatorTip": "Cooling motors (AC compressors + fans) also pull heavy **lagging reactive power (kVAR)**, making summer voltage support critical.",
      "trap": "School vacations lower institutional load rather than raising system peak—air conditioning and fans drive summer peaks."
    },
    {
      "id": "gfee3-114",
      "number": 114,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Typical Ceiling Fan Power Rating",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "The electrical power load drawn by a typical residential ceiling fan is approximately:",
      "choices": [
        "$100\\text{ to }200\\text{ W}$",
        "$40\\text{ to }50\\text{ W}$",
        "$10\\text{ W}$",
        "$250\\text{ to }2{,}000\\text{ W}$"
      ],
      "answerIndex": 1,
      "solution": "A standard residential ceiling fan draws roughly **$40\\text{ to }50\\text{ W}$** (up to $\\sim 60\\text{–}75\\text{ W}$ for larger older AC induction-motor fans, and $25\\text{–}35\\text{ W}$ for modern BLDC fans) (**Choice B**). Choice C ($10\\text{ W}$) is far too small (closer to an LED bulb); Choice A ($100\\text{–}200\\text{ W}$) exceeds typical home ceiling fans; Choice D corresponds to heavy heating appliances like irons or kettles.",
      "calculatorTip": "Quick home load benchmarks: LED lamp $\\approx 10\\text{ W}$; **Ceiling fan $\\approx 40\\text{–}75\\text{ W}$**; Refrigerator $\\approx 150\\text{–}350\\text{ W}$; Electric iron $\\approx 1{,}000\\text{ W}$.",
      "trap": "Do not overestimate small single-phase fan motors—a ceiling fan draws well under $100\\text{ W}$."
    },
    {
      "id": "gfee3-115",
      "number": 115,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Domestic Appliance Power Comparison",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following common domestic appliances typically has the highest electrical power rating (watts)?",
      "choices": [
        "Electric flat iron",
        "Home refrigerator",
        "Ceiling fan",
        "Kitchen mixer-grinder (blender)"
      ],
      "answerIndex": 0,
      "solution": "Resistive heating appliances draw the largest wattage in a household: a standard **electric flat iron** is rated at **$750\\text{–}1{,}500\\text{ W}$** (**Choice A**). By comparison, Choice C draws $\\sim 40\\text{–}75\\text{ W}$, Choice D draws $\\sim 300\\text{–}600\\text{ W}$ intermittently, and Choice B draws $\\sim 150\\text{–}400\\text{ W}$ while its compressor runs.",
      "calculatorTip": "Rule of thumb: **Heating appliances** (iron, kettle, water heater, oven, rice cooker) almost always carry much higher watt ratings than small fan or fridge motors.",
      "trap": "A refrigerator uses more **daily kWh** because it runs 24 hours a day, but an **electric iron** has a much higher **instantaneous power rating (W)**!"
    },
    {
      "id": "gfee3-116",
      "number": 116,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Diesel Plant Primary Role",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In power system planning, a diesel-engine generating plant is classically best suited as a:",
      "choices": [
        "Primary high-capacity utility peaking plant",
        "Standby (emergency backup) plant",
        "Continuous utility base-load plant",
        "General-purpose bulk transmission plant"
      ],
      "answerIndex": 1,
      "solution": "Because diesel units start quickly with minimal standby losses and small unit sizes ($< 15\\text{–}20\\text{ MW}$), yet suffer high fuel/lubricant costs and shorter service life, they are classically best suited as **standby (emergency backup) plants** for hospitals, substations, and factories (**Choice B**) (though small units can also help with local peaking). Choice C and Choice D require cheap fuel and huge unit ratings; Choice A at utility bulk scale is better served by gas turbines or pumped-storage hydro.",
      "calculatorTip": "Classic role match: **Nuclear/Coal/Geo $\\to$ Base load**; **Gas Turbine $\\to$ Utility Peak load**; **Diesel $\\to$ Standby/Emergency**.",
      "trap": "Although diesel gensets can run briefly on small isolated peaks, their quintessential textbook role alongside gas turbines is **standby** backup power."
    },
    {
      "id": "gfee3-117",
      "number": 117,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Gas Turbine Plant Dispatch Role",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A simple open-cycle gas turbine power plant is usually best suited for:",
      "choices": [
        "Zero-fuel renewable run",
        "Continuous 24/7 base-load operation",
        "Peak-load operation",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "A simple open-cycle **gas turbine** has low capital cost per MW, compact footprint, and fast start-up/ramp-up, but higher fuel cost and lower thermal efficiency than steam or combined-cycle stations—making it ideal for **peak-load operation** running only a few hours per day (**Choice C**). Choice B belongs to low-fuel-cost plants (nuclear, coal, geothermal, or high-efficiency combined-cycle); Choice A and Choice D are false.",
      "calculatorTip": "Low capital cost + fast start + higher fuel cost $\\implies$ **Peak-load plant** (Open-cycle Gas Turbine).",
      "trap": "Do not confuse an **open-cycle** gas turbine (peaking plant) with a **combined-cycle** gas turbine (CCGT, 60% efficiency, used for intermediate/base load)."
    },
    {
      "id": "gfee3-118",
      "number": 118,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Single-Unit 100 MW Feasibility",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following power plant types CANNOT practically be built as a single generating unit rated at $100\\text{ MW}$?",
      "choices": [
        "Nuclear power plant",
        "Steam thermal power plant",
        "Hydroelectric power plant",
        "Diesel-engine power plant"
      ],
      "answerIndex": 3,
      "solution": "Reciprocating **diesel engine** generators hit mechanical inertia, cylinder size, and vibration limits well below $100\\text{ MW}$ (largest stationary marine/power diesels top out near $\\sim 15\\text{–}25\\text{ MW}$ per unit; very rare low-speed two-stroke giants reach $\\sim 80\\text{ MW}$ max) (**Choice D**). By contrast, single units of Choice C (hydro, up to $700\\text{–}1{,}000\\text{ MW}$), Choice B (steam, $100\\text{–}1{,}000\\text{ MW}$), and Choice A (nuclear, $600\\text{–}1{,}600\\text{ MW}$) routinely exceed $100\\text{ MW}$.",
      "calculatorTip": "Diesel stations requiring large total capacity achieve it by paralleling **multiple smaller engine-generator sets**, never one $100\\text{ MW}$ piston engine.",
      "trap": "Rotary turbines (hydro, steam, nuclear) scale easily to hundreds of MW per shaft; reciprocating diesel engines do not."
    },
    {
      "id": "gfee3-119",
      "number": 119,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Useful Life of Diesel Power Plant",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In power-plant engineering economics (V.K. Mehta), the expected useful service life of a diesel-engine power plant is approximately:",
      "choices": [
        "$1\\text{ year}$",
        "$15\\text{ years}$",
        "$50\\text{ years}$",
        "$5\\text{ years}$"
      ],
      "answerIndex": 1,
      "solution": "Because high-speed reciprocating pistons, valves, and bearings endure continuous cyclic mechanical and thermal wear, standard utility economics tables assign a **diesel power plant** a useful life of roughly **$15\\text{ years}$** (**Choice B**). Choice D and Choice A are far too short for industrial gensets; Choice C ($50\\text{ years}$) is characteristic of civil hydroelectric dams, not reciprocating engines.",
      "calculatorTip": "Useful-life ladder (Mehta Ch. 3): **Diesel $\\approx 15\\text{ yr}$** $<$ **Steam thermal $\\approx 25\\text{–}30\\text{ yr}$** $<$ **Hydroelectric $\\approx 50\\text{–}100\\text{ yr}$**.",
      "trap": "Shorter useful life ($15\\text{ yr}$) means diesel plants carry a higher annual **depreciation rate** than steam or hydro stations."
    },
    {
      "id": "gfee3-120",
      "number": 120,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Longest Expected Power Plant Life",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following power plant types is expected to have the longest useful service life?",
      "choices": [
        "Hydroelectric power plant",
        "Steam thermal power plant",
        "Diesel power plant",
        "All have equal useful life"
      ],
      "answerIndex": 0,
      "solution": "**Hydroelectric power plants** (**Choice A**) operate at ambient water temperatures with low-speed rugged turbines and massive concrete/masonry civil dams, yielding the **longest service life—typically $50\\text{ to }100\\text{ years}$**. Choice B (steam, $25\\text{–}30\\text{ yr}$) and Choice C (diesel, $\\sim 15\\text{ yr}$) experience high-temperature thermal fatigue and corrosion; Choice D is false.",
      "calculatorTip": "No combustion + ambient temperature + slow rugged turbines $\\implies$ **Hydroelectric** wins on useful life ($50\\text{–}100\\text{ yr}$).",
      "trap": "Hydroelectric has the **longest life** and **lowest running cost**, offsetting its high upfront civil-works capital cost."
    },
    {
      "id": "gfee3-121",
      "number": 121,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Negligible Power Plant Cost Item",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In the operating budget of a utility electric power generating station, expenditure on which of the following items is expected to be negligible?",
      "choices": [
        "Operator wages and salaries",
        "Publicity and commercial advertising",
        "Taxes",
        "Equipment insurance"
      ],
      "answerIndex": 1,
      "solution": "Electricity is an essential regulated utility commodity dispatched through the grid rather than marketed competitively to retail buyers like consumer goods, so **publicity/advertising expenditure is negligible** (**Choice B**). By contrast, Choice C (taxes), Choice A (staff wages), and Choice D (plant insurance) are substantial, recurring fixed and semi-fixed generation costs.",
      "calculatorTip": "Power-plant fixed/semi-fixed costs include capital interest, depreciation, **taxes, insurance, and wages**—not retail publicity.",
      "trap": "Eliminate mandatory utility financial obligations (taxes, wages, insurance) immediately."
    },
    {
      "id": "gfee3-122",
      "number": 122,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Nuclear Plant Base-Load Operation",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A nuclear power plant is almost invariably operated as a:",
      "choices": [
        "Spinning-reserve peaking plant",
        "Peak-load plant",
        "Base-load plant",
        "Standby emergency plant"
      ],
      "answerIndex": 2,
      "solution": "A **nuclear power plant** combines very high capital cost, very low fuel cost per kWh, and slow thermal/xenon-poisoning load-following ramp rates—making it economically and technically mandatory to run continuously at near-rated output as a **base-load plant** (**Choice C**). Choice B, Choice D, and Choice A require rapid start/stop cycling that is poorly suited to nuclear reactors.",
      "calculatorTip": "High fixed capital cost + very low variable fuel cost + slow ramping = **Base-load plant** (run at high capacity factor $> 80\\%$).",
      "trap": "Never dispatch a nuclear plant for quick daily peaking—frequent power swings cause thermal stress and xenon-135 reactivity transients."
    },
    {
      "id": "gfee3-123",
      "number": 123,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Peak-Load vs. Base-Load Efficiency Priority",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "High thermal efficiency is a secondary consideration compared to low capital cost and fast start-up in the case of:",
      "choices": [
        "Peak-load plants",
        "Base-load plants",
        "Both peak-load and base-load plants equally",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "**Peak-load plants** (**Choice A**) run only a few hours per day during brief demand spikes, so total annual fuel burned is small while capital charges are spread over very few kWh. Consequently, **low capital cost, quick start-up, and low standby losses** matter much more than peak thermal efficiency. By contrast, Choice B (base-load plants) run 24/7 where even a $1\\%$ efficiency gain saves huge annual fuel expense; Choice C and Choice D are false.",
      "calculatorTip": "Economic selection rule: **Base load** prioritizes **high efficiency / low fuel cost**; **Peak load** prioritizes **low capital cost & fast start-up**.",
      "trap": "Do not assume high thermal efficiency is always the #1 criterion—paying extra capital for high efficiency on a plant that runs only 2 hours a day loses money."
    },
    {
      "id": "gfee3-124",
      "number": 124,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Fastest Cold-Start Power Plant",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Which of the following power plants takes the LEAST time to start from cold standstill conditions and reach full-load operation?",
      "choices": [
        "Steam thermal power plant",
        "Hydroelectric power plant",
        "Nuclear power plant",
        "Gas turbine power plant"
      ],
      "answerIndex": 1,
      "solution": "A **hydroelectric power plant** (**Choice B**) needs **zero boiler warm-up or combustion purge**—simply opening the wicket gates/nozzle spins the turbine from cold standstill to synchronized full load in roughly **$1\\text{ to }3\\text{ minutes}$** (making hydro ideal for black-start and sudden frequency drops!). Choice D (gas turbine) is the fastest **thermal** plant at roughly $5\\text{–}15\\text{ minutes}$ from cold; Choice A (steam) takes several hours to warm boilers safely; Choice C (nuclear) takes many hours to days.",
      "calculatorTip": "Cold-start speed ranking (fastest to slowest): **Hydro ($1\\text{–}3\\text{ min}$)** $<$ Gas Turbine ($5\\text{–}15\\text{ min}$) $<$ Steam ($4\\text{–}12\\text{ hr}$) $<$ Nuclear ($1\\text{–}2+\\text{ days}$).",
      "trap": "Do not jump to 'gas turbine' without checking if **hydroelectric** is in the list—hydro requires zero thermal warm-up and starts fastest of all!"
    },
    {
      "id": "gfee3-125",
      "number": 125,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Load Shedding Mechanism",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "During emergency load shedding on an overloaded power grid:",
      "choices": [
        "Selected non-critical consumer loads/feeders are intentionally switched off",
        "System power factor is artificially reversed",
        "System frequency is intentionally reduced below safe turbine limits",
        "System voltage is deliberately cut in half across all feeders"
      ],
      "answerIndex": 0,
      "solution": "**Load shedding** (manual or automatic via Under-Frequency Load Shedding, UFLS, IEEE `81`) **intentionally disconnects selected non-critical distribution feeders** (**Choice A**) whenever total demand exceeds available generation, instantly restoring power balance so frequency and voltage recover before the entire grid collapses into a blackout. Choice D, Choice B, and Choice C describe hazardous grid failure conditions that load shedding is designed to **prevent**.",
      "calculatorTip": "Load shedding sacrifices a few feeders briefly to **save the whole grid** from an under-frequency cascading blackout.",
      "trap": "Load shedding is triggered **by** falling frequency—it does NOT intentionally lower frequency; it switches off loads so frequency climbs back to $60\\text{ Hz}$!"
    },
    {
      "id": "gfee3-126",
      "number": 126,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Low Plant Utilization Factor Meaning",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A very low utilization factor ($\\text{Max Demand} / \\text{Installed Capacity}$) for a generating plant typically indicates that the:",
      "choices": [
        "Plant is used strictly for continuous base load",
        "Plant is permanently broken under maintenance",
        "Plant is fully loaded for both peak load and base load",
        "Plant is used mainly for standby or reserve purposes"
      ],
      "answerIndex": 3,
      "solution": "**Utilization factor** equals $\\frac{\\text{Maximum Demand on Plant}}{\\text{Rated Installed Capacity}}$. A very low utilization factor means only a tiny fraction of the plant's rated capacity is normally called upon—characteristic of a **standby or backup reserve plant** (**Choice D**). Choice A and Choice C produce high utilization factors near $0.8\\text{–}1.0$; Choice B refers to availability/outage status rather than low utilization.",
      "calculatorTip": "High utilization factor $\\to$ heavily used base/active plant; very low utilization factor $\\to$ **standby/reserve** plant sitting ready for emergencies.",
      "trap": "Do not confuse low utilization factor (light loading relative to nameplate capacity) with equipment failure."
    },
    {
      "id": "gfee3-127",
      "number": 127,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Utility Response to Generation Deficit",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q21)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "When a power plant or utility grid is unable to meet the real-time electricity demand of consumers, system operators must resort to:",
      "choices": [
        "Simply billing high-load consumers more next month",
        "Lowering power factor at the generators",
        "Load shedding",
        "Routine boiler efficiency testing"
      ],
      "answerIndex": 2,
      "solution": "Because electrical power must be generated at the exact instant it is consumed, when available generation cannot meet real-time demand, operators must perform **load shedding** (rotating brownouts or UFLS feeder trips) (**Choice C**) to keep generation equal to load and prevent system collapse. Choice D and Choice A cannot solve an immediate real-time MW deficit; Choice B worsens current draw and voltage stability.",
      "calculatorTip": "Real-time grid law: Generation MW MUST equal Load MW + Losses every second—when generation falls short, **load shedding** restores balance.",
      "trap": "Commercial tariff penalties act over months, never in real time during an active generation shortfall."
    },
    {
      "id": "gfee3-128",
      "number": 128,
      "subtopic": "Power Generation & Economics",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Comparing Four Depreciation Book Values",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q22)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "A power plant has an initial fixed cost of $\\text{USD }40{,}000$ and a salvage value of $\\text{USD }4{,}000$ at the end of a useful life of $20\\text{ years}$. Assuming an annual interest rate of $6\\%$ compounded annually, the depreciated (book) value of the plant at the end of $10\\text{ years}$ will be LEAST when calculated by the:",
      "choices": [
        "Straight-line method",
        "Sum-of-years-digits (SYD) method",
        "Sinking fund method",
        "Diminishing value (declining balance) method"
      ],
      "answerIndex": 3,
      "solution": "Compute the exact book value at $t = 10\\text{ years}$ ($P = 40{,}000$, $S = 4{,}000$, $n = 20$, $i = 6\\%$) across all four methods:\n1. **Diminishing value (declining balance):** $r = 1 - (S/P)^{1/20} = 1 - (0.1)^{0.05} = 10.875\\%$, so $BV_{10} = P(1 - r)^{10} = \\sqrt{P\\,S} = \\sqrt{40{,}000 \\times 4{,}000} = \\mathbf{\\text{USD }12{,}649.11}$.\n2. **Sum-of-years-digits (SYD):** Sum of digits $= 20(21)/2 = 210$; first 10 years $= 155$; $BV_{10} = 40{,}000 - 36{,}000(155/210) = \\mathbf{\\text{USD }13{,}428.57}$.\n3. **Straight-line:** $BV_{10} = 40{,}000 - 10(36{,}000/20) = \\mathbf{\\text{USD }22{,}000.00}$.\n4. **Sinking fund ($6\\%$):** $BV_{10} = 40{,}000 - 36{,}000\\frac{(1.06)^{10}-1}{(1.06)^{20}-1} = \\mathbf{\\text{USD }27{,}100.69}$.\nTherefore, the **diminishing value method** (**Choice D**) gives the **least** book value ($12{,}649.11 < 13{,}428.57 < 22{,}000.00 < 27{,}100.69$). Choice B, Choice A, and Choice C all leave higher book values at midpoint.",
      "calculatorTip": "Midpoint shortcut for constant-percentage diminishing value at $t = n/2$: $BV_{n/2} = \\sqrt{P \\cdot S}$ (geometric mean!) vs. Straight-line $(P + S)/2$ (arithmetic mean!). Since $\\sqrt{PS} < (P+S)/2$, diminishing value drops fastest early on!",
      "trap": "Do not guess SYD without checking $\\sqrt{PS}$—because $S/P = 0.1$ is small, diminishing value ($12{,}649$) drops even lower than SYD ($13{,}429$), while Sinking Fund ($27{,}101$) always leaves the **highest** book value."
    },
    {
      "id": "gfee3-129",
      "number": 129,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Highest-Maintenance Steam Plant Component",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q23)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "In a coal-fired steam power plant, which component requires the maximum maintenance attention?",
      "choices": [
        "Steam turbine",
        "Boiler",
        "Condenser",
        "Water treatment plant"
      ],
      "answerIndex": 1,
      "solution": "The **boiler** (**Choice B**) endures the harshest combination of extreme flame temperatures, high internal steam pressure, abrasive coal ash/slag fouling, soot buildup, external fireside corrosion, and internal water-tube scaling—making it the component requiring the **highest maintenance effort and outage time** in a steam station. Choice C, Choice A, and Choice D require periodic servicing but face far less combustion slagging and tube erosion than the boiler.",
      "calculatorTip": "Boiler = highest temperature + highest pressure + corrosive ash/flue gas $\\implies$ **maximum maintenance**.",
      "trap": "Although turbines spin at high speed, they run on clean superheated steam—the **boiler** takes the direct punishment of fire, ash, and slag."
    },
    {
      "id": "gfee3-130",
      "number": 130,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Book Value + Depreciation Fund Identity",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q24)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "At any year during a power plant's useful life, the current depreciated (book) value of the plant plus the accumulated amount in its depreciation fund should ideally equal the:",
      "choices": [
        "Scrap (salvage) value alone",
        "Annual sinking fund deposit alone",
        "Annual obsolescence rate",
        "Original invested capital cost"
      ],
      "answerIndex": 3,
      "solution": "By the fundamental accounting identity of depreciation, $\\text{Book Value}(t) + \\text{Accumulated Depreciation}(t) = P$, the **original invested capital cost** (**Choice D**)—ensuring that the utility's original capital remains intact at all times for eventual plant replacement. Choice B is only one year's deposit; Choice A is the remaining value only at the end of life ($t = n$); Choice C is a rate, not a capital sum.",
      "calculatorTip": "Accounting conservation law: $\\text{Depreciated Book Value} + \\text{Depreciation Reserve} = \\text{Original Capital Cost } P$ at every year $t$.",
      "trap": "Do not confuse **total depreciation over the full life** ($P - S$) with **book value plus accumulated depreciation at any year** ($P$)."
    },
    {
      "id": "gfee3-131",
      "number": 131,
      "subtopic": "Power Generation & Economics",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Total Sinking Fund Target Amount",
      "sourceTag": "G-Forms · GF-EE-30 (GF-EE-30-Q25)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Power Generation & Economics"
      ],
      "prompt": "Over the useful life of a power plant, the total depreciation reserve accumulated by a sinking fund is equal to:",
      "choices": [
        "Capital cost minus annual operating cost",
        "Periodical maintenance minus breakdown maintenance",
        "Initial capital value minus Salvage value ($P - S$)",
        "Capital cost divided by useful life"
      ],
      "answerIndex": 2,
      "solution": "At the end of useful life $n$, selling the retired equipment recovers its salvage value $S$, so the sinking fund must accumulate the remaining replacement shortfall: **Initial value minus Salvage value ($P - S$)** (**Choice C**). Choice D ignores both salvage value and compound interest (giving unadjusted straight-line annual charge only when $S = 0$); Choice A and Choice B subtract unrelated cost categories.",
      "calculatorTip": "Total depreciable cost = $P - S$ (Initial cost minus Salvage value); annual sinking-fund deposit is $A = (P - S)\\frac{i}{(1+i)^n - 1}$.",
      "trap": "Do not forget to subtract **salvage value $S$**—you do not need to save for the scrap value you recover when retiring the plant."
    },
    {
      "id": "gfee3-132",
      "number": 132,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Standard Generator Terminal Voltages",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q01)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Which of the following is NOT a standard utility alternator generating voltage?",
      "choices": [
        "$6.6\\text{ kV}$",
        "$9.9\\text{ kV}$",
        "$13.2\\text{ kV}$",
        "$11\\text{ kV}$"
      ],
      "answerIndex": 1,
      "solution": "Standard three-phase utility generator terminal voltages include **$13.2\\text{ kV}$** and $13.8\\text{ kV}$ (common on Philippine/ANSI $60\\text{ Hz}$ grids, Choice C) as well as **$6.6\\text{ kV}$** (Choice A), **$11\\text{ kV}$** (Choice D), and $15.75\\text{–}22\\text{ kV}$ (common on IEC $50\\text{ Hz}$ systems). **$9.9\\text{ kV}$** (**Choice B**) is not a recognized utility generating voltage standard.",
      "calculatorTip": "Standard generating voltage classes: $6.6\\text{ kV}$, $11\\text{ kV}$, **$13.2\\text{ / }13.8\\text{ kV}$** (PH standard), $15.75\\text{ kV}$, $18\\text{–}25\\text{ kV}$—never $9.9\\text{ kV}$.",
      "trap": "Watch the negative stem ('NOT the generating voltage')—both $60\\text{ Hz}$ ($13.2\\text{ kV}$) and $50\\text{ Hz}$ ($6.6\\text{ kV}, 11\\text{ kV}$) standards are real generating voltages."
    },
    {
      "id": "gfee3-133",
      "number": 133,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Skin Effect Definition",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The tendency of alternating current to concentrate near the outer surface of a conductor rather than flowing uniformly through its core is known as:",
      "choices": [
        "Skin effect",
        "Permeability",
        "Corona",
        "Unsymmetrical fault"
      ],
      "answerIndex": 0,
      "solution": "**Skin effect** (**Choice A**) happens because inner strands of an AC conductor link more internal magnetic flux than outer strands, giving the core higher inductive reactance ($X_L$) and pushing AC current toward the outer 'skin'—raising effective AC resistance $R_{\\text{AC}} > R_{\\text{DC}}$. Choice C is high-voltage air ionization around the wire; Choice B is a magnetic material property; Choice D is a phase-unbalanced short circuit.",
      "calculatorTip": "Skin effect increases with frequency $f$, diameter squared $d^2$, and permeability $\\mu$—and is **strictly zero in steady DC** ($f = 0$)!",
      "trap": "Skin effect is also why ACSR (Aluminum Conductor Steel-Reinforced) works so well: the central steel core carries tensile sag load while outer aluminum carries almost all the AC current."
    },
    {
      "id": "gfee3-134",
      "number": 134,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Transmission Efficiency vs. V and PF",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For transmitting a fixed real power $P$ over a given overhead line, transmission efficiency increases as:",
      "choices": [
        "Voltage decreases while power factor increases",
        "Voltage and power factor both decrease",
        "Voltage increases while power factor decreases",
        "Voltage and power factor both increase"
      ],
      "answerIndex": 3,
      "solution": "Line current equals $I = \\frac{P}{\\sqrt{3}\\,V\\,\\cos\\phi}$, so three-phase $I^2 R$ loss equals $P_{\\text{loss}} = 3 I^2 R = \\frac{P^2 R}{V^2 \\cos^2\\phi}$. When **both transmission voltage $V$ and load power factor $\\cos\\phi$ increase** (**Choice D**), line current drops, copper losses plummet as $1/(V^2\\cos^2\\phi)$, and efficiency $\\eta = P/(P + P_{\\text{loss}})$ rises. Choice B, Choice C, and Choice A each reduce either $V$ or $\\cos\\phi$, driving current and losses up.",
      "calculatorTip": "Loss scaling for fixed $P$ and $R$: $P_{\\text{loss}} \\propto \\frac{1}{V^2 \\cos^2\\phi}$—higher $V$ AND higher PF (closer to $1.0$) always cut losses and lift efficiency.",
      "trap": "Do not ignore power factor—cutting PF from $1.0$ to $0.707$ doubles $I^2 R$ line losses even at the exact same voltage!"
    },
    {
      "id": "gfee3-135",
      "number": 135,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Skin Effect Diameter Scaling",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "At power frequencies, the AC skin effect in a solid round conductor increases approximately in proportion to:",
      "choices": [
        "$(\\text{diameter of conductor})^3$",
        "$(\\text{diameter of conductor})^2$",
        "$(\\text{diameter of conductor})^{1/2}$",
        "Diameter of conductor"
      ],
      "answerIndex": 1,
      "solution": "At power frequency ($50/60\\text{ Hz}$), the dimensionless skin-effect severity parameter $(r/\\delta)^2 = \\frac{\\pi f \\mu}{4\\rho}\\,d^2$ (comparing conductor cross-sectional area to skin-depth area, where $\\delta = \\sqrt{\\frac{\\rho}{\\pi f \\mu}}$) scales directly with **$d^2$**, frequency $f$, and permeability $\\mu$—the basis of Mehta's classic power-system rule that skin effect increases with **$(\\text{diameter of conductor})^2$** (**Choice B**). (More precisely, exact low-frequency Bessel expansion gives $R_{\\text{AC}}/R_{\\text{DC}} - 1 \\approx \\frac{1}{48}(r/\\delta)^4$, transitioning to $\\propto d$ at high frequencies when $r \\gg \\delta$.) Choice D, Choice A, and Choice C give incorrect powers of diameter.",
      "calculatorTip": "Power-frequency skin effect grows strongly with conductor size ($\\propto d^2$), frequency $f$, and magnetic permeability $\\mu$ (which is why large conductors are stranded or hollow).",
      "trap": "Larger cross-section ($A \\propto d^2$) lowers DC resistance but makes the **percentage** AC skin-effect penalty bigger."
    },
    {
      "id": "gfee3-136",
      "number": 136,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Primary Electrical Effect of Corona",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "On a high-voltage overhead transmission line, the primary electrical disadvantage of corona discharge is:",
      "choices": [
        "Increased self-inductance of the conductor",
        "Increased inductive reactance of the line",
        "Increased energy (power) loss",
        "All of the above"
      ],
      "answerIndex": 2,
      "solution": "**Corona discharge** ionizes air around EHV conductors whenever surface electric stress exceeds air breakdown strength, dissipating real power as glow, hiss, ozone, and heat—causing **increased energy (power) loss** (**Choice C**), plus radio/TV interference. Corona actually forms a conductive ionized air sheath that **increases** effective conductor diameter, which slightly **reduces** (not increases) inductance and reactance—so Choice B, Choice A, and Choice D are false.",
      "calculatorTip": "Corona effects: **Power loss** ($P_c \\propto (f+25)(V - V_d)^2$), violet glow, hissing noise, corrosive **ozone**, non-sinusoidal 3rd-harmonic current, and radio interference.",
      "trap": "Beware 'All of the above'—corona does NOT increase line inductance or inductive reactance; it slightly widens effective conductor radius!"
    },
    {
      "id": "gfee3-137",
      "number": 137,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Corona Current Waveform",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The current drawn by a high-voltage transmission line due to corona losses is:",
      "choices": [
        "A pure square wave",
        "A pure triangular wave",
        "Purely sinusoidal",
        "Non-sinusoidal"
      ],
      "answerIndex": 3,
      "solution": "Corona ionization ignites **only during the peaks of each AC half-cycle** when instantaneous voltage $|v(t)|$ exceeds the disruptive critical threshold $V_d$, and shuts off near zero crossings. This threshold switching produces a spiky, **non-sinusoidal** current rich in **third harmonics** (**Choice D**). Choice C fails because corona is strongly nonlinear; Choice A and Choice B are idealized geometric waves, not corona pulses.",
      "calculatorTip": "Threshold conduction above $V_d$ $\\implies$ **non-sinusoidal** corona current with prominent **3rd-harmonic** distortion (causing telephone/radio interference).",
      "trap": "Even when the applied supply voltage is a pure sine wave, corona current is **non-sinusoidal** because air ionizes nonlinearly only above $V_d$."
    },
    {
      "id": "gfee3-138",
      "number": 138,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Corona Ozone Corrosion Hazard",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The presence of ozone gas ($\\text{O}_3$) produced as a chemical by-product of corona discharge is harmful on overhead lines primarily because:",
      "choices": [
        "It lowers the load power factor",
        "It merely gives off a faint odor",
        "It chemically corrodes the conductor and hardware materials",
        "It directly short-circuits energy to the ground"
      ],
      "answerIndex": 2,
      "solution": "Corona discharges split oxygen molecules ($\\text{O}_2$) into highly reactive **ozone ($\\text{O}_3$)** (and nitric acid in humid air), which aggressively **oxidizes and corrodes aluminum/copper conductors, steel hardware, and organic insulator seals** (**Choice C**). Choice B is merely a detectable symptom, not the engineering damage; Choice D and Choice A are physically inaccurate.",
      "calculatorTip": "Corona chemistry: ionized air $\\to$ **Ozone ($\\text{O}_3$)** $\\to$ accelerated **corrosion** of conductors and fittings.",
      "trap": "Do not dismiss ozone as just a bad smell—its real engineering harm is chemical corrosion of line metals and rubber/polymer seals."
    },
    {
      "id": "gfee3-139",
      "number": 139,
      "subtopic": "Transmission & Distribution",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Suspension Insulator Disc Count (66 kV)",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Using standard $11\\text{ kV}$ porcelain suspension insulator units, the number of insulator discs typically used per string on a $66\\text{ kV}$ three-phase overhead transmission line is:",
      "choices": [
        "$8$",
        "$12$",
        "$3$",
        "$5$"
      ],
      "answerIndex": 3,
      "solution": "Each suspension string insulates one phase conductor to the grounded tower, so it withstands the **line-to-neutral phase voltage**: $V_{\\text{ph}} = \\frac{66\\text{ kV}}{\\sqrt{3}} = 38.11\\text{ kV}$. Dividing by $11\\text{ kV}$ per standard disc gives $38.11 / 11 = 3.46 \\to 4$ discs, plus $1$ extra disc for non-uniform string voltage distribution and safety margin, giving **$5$ discs** (**Choice D**). (Similarly, Philippine $69\\text{ kV}$ subtransmission lines typically use $5$ suspension discs.) Choice C ($3$ discs) fits $33\\text{ kV}$; Choice A ($8\\text{–}10$ discs) fits $110\\text{–}132\\text{ kV}$; Choice B ($12$ discs) fits $\\sim 138\\text{–}161\\text{ kV}$.",
      "calculatorTip": "Suspension disc formula: $N \\approx \\lceil V_{LL}/(\\sqrt{3} \\times 11\\text{ kV}) \\rceil + 1$ safety disc! Check: $33\\text{ kV} \\to 3$, **$66/69\\text{ kV} \\to 5$**, $132/138\\text{ kV} \\to 9\\text{–}10$, $220/230\\text{ kV} \\to 15\\text{–}16$.",
      "trap": "Always divide line-to-line kV by **$\\sqrt{3}$** first before dividing by $11\\text{ kV/disc}$—forgetting $\\sqrt{3}$ gives $66/11 = 6+1 = 7\\text{–}8$ discs (too high!)."
    },
    {
      "id": "gfee3-140",
      "number": 140,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Overhead Transmission Line Surge Impedance",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Among the following options, the surge (characteristic) impedance $Z_c = \\sqrt{L/C}$ of a standard unbundled overhead transmission line is closest to:",
      "choices": [
        "$250\\,\\Omega$",
        "$500\\,\\Omega$",
        "$50\\,\\Omega$",
        "$100\\,\\Omega$"
      ],
      "answerIndex": 1,
      "solution": "For standard single-conductor (unbundled) overhead HV transmission lines, $Z_c = \\sqrt{L/C}$ falls in the classic textbook range of **$400\\text{–}600\\,\\Omega$** (typically $\\sim 380\\text{–}450\\,\\Omega$), making **$500\\,\\Omega$** (**Choice B**) the standard textbook value among these options. (Note: heavily bundled EHV lines drop closer to $250\\text{–}300\\,\\Omega$ because bundling lowers $L$ and raises $C$.) Choice C ($50\\,\\Omega$) is the surge impedance of **underground cables** ($40\\text{–}60\\,\\Omega$); Choice D ($100\\,\\Omega$) is too low for overhead lines; Choice A applies only to heavily multi-bundled EHV lines rather than general unbundled lines.",
      "calculatorTip": "Memorize the surge-impedance contrast: **Overhead lines $\\approx 400\\text{–}500\\,\\Omega$** ($\\sim 250\\text{–}300\\,\\Omega$ bundled EHV) vs. **Underground cables $\\approx 40\\text{–}60\\,\\Omega$**.",
      "trap": "Do not confuse underground cable surge impedance ($40\\text{–}60\\,\\Omega$) with overhead transmission line surge impedance ($400\\text{–}500\\,\\Omega$)."
    },
    {
      "id": "gfee3-141",
      "number": 141,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Standing Wave Ratio (VSWR) Definition",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For transmission lines, the voltage standing wave ratio (VSWR) is defined as the ratio of:",
      "choices": [
        "Peak voltage to RMS voltage",
        "Maximum reactance to minimum reactance",
        "Maximum voltage to minimum voltage",
        "Maximum current to minimum voltage"
      ],
      "answerIndex": 2,
      "solution": "When a transmission line is not matched to its characteristic impedance $Z_0$, reflected waves interfere with incident waves to form standing waves; the **standing wave ratio (VSWR)** is **$V_{\\max} / V_{\\min}$** ($= \\frac{1 + |\\Gamma|}{1 - |\\Gamma|} \\ge 1$) (**Choice C**). Choice D has units of admittance, not a dimensionless ratio; Choice B is unrelated; Choice A defines **crest factor** ($\\sqrt{2}$ for a sine wave), not VSWR.",
      "calculatorTip": "Perfect match ($Z_L = Z_0$) $\\implies \\Gamma = 0 \\implies \\text{VSWR} = V_{\\max}/V_{\\min} = \\mathbf{1.0}$.",
      "trap": "Do not confuse **VSWR** ($V_{\\max}/V_{\\min}$ along a line) with **crest factor** ($V_{\\text{peak}}/V_{\\text{rms}}$ of a waveform)."
    },
    {
      "id": "gfee3-142",
      "number": 142,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Long Transmission Line Distance Relay",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The distance protective relay specifically preferred for long high-voltage transmission lines is a:",
      "choices": [
        "Mho relay",
        "Plain impedance relay",
        "Reactance relay",
        "No protective relay is used"
      ],
      "answerIndex": 0,
      "solution": "A **Mho (admittance) relay** (**Choice A**) is inherently directional and encloses only a compact circle aligned with the transmission line impedance angle, making it far less susceptible to false tripping during heavy load swings on **long transmission lines**. Choice C (reactance relay) is used for **short** lines where arc resistance matters most; Choice B (impedance relay) is used for **medium** lines; Choice D is unsafe.",
      "calculatorTip": "Lock in **S-M-L = R-I-M**: **S**hort $\\to$ **R**eactance; **M**edium $\\to$ **I**mpedance; **L**ong $\\to$ **M**ho.",
      "trap": "Never pick reactance relay for a long line—reactance relays cover huge areas of the $R\\text{–}X$ plane and trip falsely on power swings."
    },
    {
      "id": "gfee3-143",
      "number": 143,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electric Power Delivery Stages",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The three sequential stages in delivering electrical energy from power plants to consumers are:",
      "choices": [
        "Generation and transmission only",
        "Generation, distribution, and transmission",
        "Generation, dissipation, and distribution",
        "Generation, transmission, and distribution"
      ],
      "answerIndex": 3,
      "solution": "Electrical energy flows in exact order through three stages: **generation** (power stations), bulk high-voltage **transmission** (grid lines/substations), and local **distribution** (feeders, pole transformers, and service drops to consumers) (**Choice D**). Choice A omits consumer distribution; Choice B reverses transmission and distribution; Choice C replaces transmission with 'dissipation'.",
      "calculatorTip": "Exact order: **G $\\to$ T $\\to$ D** (**Generation $\\to$ Transmission $\\to$ Distribution**)—the same unbundled sectors defined under EPIRA (R.A. 9136)!",
      "trap": "Check the sequence carefully—'Generation, distribution, and transmission' swaps transmission and distribution."
    },
    {
      "id": "gfee3-144",
      "number": 144,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Purpose of an Interconnected Grid",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The fundamental purpose of a power grid system is to:",
      "choices": [
        "Interconnect multiple power stations and load centers into one unified network",
        "Supply power exclusively to isolated off-grid villages",
        "Eliminate the need for protective switchgear",
        "Deliver extra-high voltage directly into residential appliances"
      ],
      "answerIndex": 0,
      "solution": "A **grid system** **interconnects generating stations (hydro, thermal, geothermal, solar, etc.) and major load centers** (**Choice A**) so plants can share spinning reserve, exchange cheap surplus energy (economic dispatch), improve diversity factor, and maintain continuity of supply if one station trips. Choice B describes microgrids/off-grid systems; Choice D is lethal (consumers receive stepped-down low voltage); Choice C is false.",
      "calculatorTip": "Interconnected grid wins: shared reserve capacity, higher reliability, better diversity factor, and economic dispatch across all plants.",
      "trap": "Extra-high voltage is strictly for bulk transmission—it is never delivered directly to consumers without step-down substations."
    },
    {
      "id": "gfee3-145",
      "number": 145,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Line Loss Direction vs. V and PF",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For a given transmitted power and fixed conductor current density $J$, the ohmic line loss of a transmission line varies:",
      "choices": [
        "Directly with supply voltage and power factor",
        "Inversely with supply voltage and power factor",
        "Directly with supply voltage and inversely with power factor",
        "Directly with power factor and inversely with supply voltage"
      ],
      "answerIndex": 1,
      "solution": "With fixed current density $J = I / A$, conductor resistance is $R = \\rho\\ell / A = \\rho\\ell J / I$, so 3-phase line loss is $P_{\\text{loss}} = 3 I^2 R = 3 \\rho\\ell J I = \\frac{\\sqrt{3}\\,\\rho\\ell J P}{V\\cos\\phi}$—strictly **inversely proportional to both supply voltage $V$ and power factor $\\cos\\phi$** (**Choice B**). (Note: for a fixed conductor cross-section/resistance $R$, loss drops even faster as $1/(V^2\\cos^2\\phi)$!) Choice A, Choice C, and Choice D each show the wrong direction for $V$, $\\cos\\phi$, or both.",
      "calculatorTip": "Both ways point the same direction: raising $V$ and $\\cos\\phi$ cuts line loss—as $1/(V\\cos\\phi)$ at fixed $J$, and as $1/(V^2\\cos^2\\phi)$ at fixed $R$!",
      "trap": "Never forget the $1/V^2$ distinction when solving numerical problems with a fixed wire size ($R$ constant) vs. constant current density ($J$ constant)."
    },
    {
      "id": "gfee3-146",
      "number": 146,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Conductor Volume vs. V and PF",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For a given transmitted power and fixed conductor current density $J$, the volume of conductor material (copper/aluminum) required for a transmission line varies:",
      "choices": [
        "Directly with supply voltage and inversely with power factor",
        "Directly with supply voltage and power factor",
        "Inversely with supply voltage and power factor",
        "Directly with power factor and inversely with supply voltage"
      ],
      "answerIndex": 2,
      "solution": "At fixed current density $J$, required wire area is $A = I/J = \\frac{P}{\\sqrt{3}\\,J\\,V\\cos\\phi}$, so total conductor volume $\\text{Vol} = 3 A \\ell = \\frac{\\sqrt{3}\\,\\ell P}{J\\,V\\cos\\phi}$—**inversely proportional to both supply voltage $V$ and power factor $\\cos\\phi$** (**Choice C**). (Under Mehta's equal-percentage-loss criterion instead of fixed $J$, conductor volume drops even faster as $1/(V^2\\cos^2\\phi)$!) Choice B, Choice A, and Choice D reverse the inverse dependence on $V$ or $\\cos\\phi$.",
      "calculatorTip": "Higher $V$ and higher PF always save conductor metal: $\\text{Vol} \\propto 1/(V\\cos\\phi)$ for fixed $J$, and $\\text{Vol} \\propto 1/(V^2\\cos^2\\phi)$ for fixed power loss $W$!",
      "trap": "Make sure you check whether a calculation holds current density $J$ constant ($\\propto 1/V$) or holds power loss $W$ constant ($\\propto 1/V^2$)."
    },
    {
      "id": "gfee3-147",
      "number": 147,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Overhead Conductor Comparison Basis",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q23)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "In V.K. Mehta's conductor-economy comparison of different overhead transmission systems (DC vs. AC), the systems are compared on the basis of equal:",
      "choices": [
        "RMS voltage between conductor and earth",
        "Maximum (peak) voltage between conductor and earth",
        "RMS voltage between conductors",
        "Maximum (peak) voltage between conductors"
      ],
      "answerIndex": 1,
      "solution": "On an **overhead** transmission tower, each phase conductor hangs from its own porcelain insulator string attached to the grounded steel cross-arm, and insulator flashover depends on **peak (maximum)** voltage stress to ground. Therefore overhead systems are fairly compared on equal **maximum voltage between conductor and earth** (**Choice B**). Choice D is the comparison basis for **underground multi-core cables**; Choice C and Choice A use RMS voltage, which ignores the $\\sqrt{2}$ AC peak stress on insulation.",
      "calculatorTip": "Mehta Ch. 7 insulation rule: **Overhead lines** $\\to$ equal **max $V$ to earth**; **Underground cables** $\\to$ equal **max $V$ between conductors**.",
      "trap": "Insulation always breaks down on **peak (maximum)** voltage, never RMS—eliminate RMS choices immediately."
    },
    {
      "id": "gfee3-148",
      "number": 148,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Underground Cable Comparison Basis",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q24)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For comparing conductor material economy across different underground cable transmission systems, the comparison is made on the basis of equal:",
      "choices": [
        "Maximum (peak) voltage between conductors",
        "Maximum (peak) voltage between conductor and earth",
        "RMS voltage between conductors",
        "RMS voltage between conductor and earth"
      ],
      "answerIndex": 0,
      "solution": "Inside a multi-core **underground cable**, the tightest dielectric stress sits directly across the thin insulation separating adjacent live cores, and insulation breakdown is governed by **peak (maximum)** voltage. Hence underground systems are compared on equal **maximum voltage between conductors** (**Choice A**). Choice B applies to overhead tower strings; Choice C and Choice D wrongly use RMS voltage.",
      "calculatorTip": "Pair with overhead: **Underground cables = max $V$ between conductors**; **Overhead towers = max $V$ between conductor and earth**.",
      "trap": "Do not swap overhead (conductor-to-earth) and underground (conductor-to-conductor) comparison criteria."
    },
    {
      "id": "gfee3-149",
      "number": 149,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Most Uneconomical AC Transmission System",
      "sourceTag": "G-Forms · GF-EE-31 (GF-EE-31-Q25)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For AC power transmission, whether overhead or underground, the most unsuitable (most copper-hungry) polyphase/AC system among the following is:",
      "choices": [
        "Single-phase, 2-wire (midpoint earthed)",
        "3-phase, 4-wire",
        "3-phase, 3-wire",
        "2-phase, 3-wire"
      ],
      "answerIndex": 3,
      "solution": "Comparing exact conductor volumes relative to a base DC 2-wire system (Mehta Ch. 7): **2-phase, 3-wire** requires **$1.457 / \\cos^2\\phi$** overhead and **$2.914 / \\cos^2\\phi$** underground—the **highest copper volume of all four systems** because its common neutral must carry $\\sqrt{2}\\,I$ and be sized $\\sqrt{2}\\times$ thicker (**Choice D**). By comparison, Choice C ($0.50/\\cos^2\\phi$ overhead, $1.50/\\cos^2\\phi$ underground), Choice B ($0.583$ overhead, $1.75$ underground), and Choice A ($0.50$ overhead, $2.00$ underground) all need substantially less copper.",
      "calculatorTip": "Mehta Ch. 7 worst AC copper hog: **2-phase, 3-wire** ($1.457/\\cos^2\\phi$ overhead; $2.914/\\cos^2\\phi$ underground)—plus unbalanced phase voltages!",
      "trap": "Do not guess single-phase midpoint-earthed—its overhead copper ratio ($0.50/\\cos^2\\phi$) is almost $3\\times$ better than 2-phase, 3-wire ($1.457/\\cos^2\\phi$)."
    },
    {
      "id": "gfee3-150",
      "number": 150,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Overhead Copper Economy Equality",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Purely on the basis of conductor volume required for an overhead transmission line (equal power, distance, loss, and equal maximum voltage to earth), a 3-phase, 3-wire system is:",
      "choices": [
        "Superior in copper economy over a single-phase, 2-wire midpoint-earthed system only",
        "Not superior in copper economy over single-phase, 2-wire (midpoint-earthed) or 2-phase, 4-wire systems (all three require identical copper volume)",
        "Superior in copper economy over a 2-phase, 4-wire system only",
        "Never used in practical power transmission"
      ],
      "answerIndex": 1,
      "solution": "Deriving exact conductor volumes on the overhead basis (equal max voltage $V_m$ to earth, relative to DC 2-wire one-earthed $= 1.0$) proves:\n- Single-phase, 2-wire midpoint-earthed $= \\mathbf{0.50/\\cos^2\\phi}$\n- Two-phase, 4-wire $= \\mathbf{0.50/\\cos^2\\phi}$\n- Three-phase, 3-wire $= \\mathbf{0.50/\\cos^2\\phi}$\nAll three require the **exact same conductor volume**, so purely on copper volume, 3-phase 3-wire is **not superior over the other two** (**Choice B**). (In real engineering, 3-phase 3-wire still wins overwhelmingly because it delivers constant instantaneous power, creates a rotating magnetic field for motors, and needs fewer wires than 2-phase 4-wire!) Choice A, Choice C, and Choice D are false.",
      "calculatorTip": "Classic Mehta Ch. 7 surprise: on **overhead** max $V$ to earth, `1-ph mid-earthed`, `2-ph 4-wire`, and `3-ph 3-wire` ALL tie at **$0.50/\\cos^2\\phi$**! (On **underground** max $V$ between lines, `3-ph 3-wire` wins: $1.50$ vs. $2.00$!)",
      "trap": "Most students instinctively pick 'superior' without checking the algebra—on equal max voltage to earth, all three tie at $0.50/\\cos^2\\phi$!"
    },
    {
      "id": "gfee3-151",
      "number": 151,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Limiting Factor of DC Transmission",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The greatest economy of conductor material is achieved by DC transmission, especially when AC power factor is low. Historically and practically, the primary factor limiting widespread DC transmission has been:",
      "choices": [
        "RMS voltage not existing for DC",
        "Higher resistive voltage drop than AC at the same voltage",
        "No simple, inexpensive static way of stepping DC voltage up or down (like an AC transformer)",
        "DC resistance being higher than AC resistance"
      ],
      "answerIndex": 2,
      "solution": "Unlike AC—which steps easily from $13.8\\text{ kV}$ up to $500\\text{ kV}$ and back down using simple, cheap, $99\\%$-efficient transformers—**DC cannot pass through a transformer**, so obtaining high-voltage DC requires expensive power-electronic HVDC converter stations (and historically DC generators faced commutator voltage limits) (**Choice C**). Choice B is false (DC has zero inductive $IX$ drop); Choice D is backwards (AC resistance is **higher** due to skin effect); Choice A is false (DC value equals its RMS value).",
      "calculatorTip": "Why AC won the grid: **Transformers** make stepping AC up/down trivial; **HVDC** only beats AC economically on very long bulk point-to-point lines ($> 600\\text{ km}$) or long undersea cables (like the Philippine Leyte–Luzon HVDC link!).",
      "trap": "Remember the Philippines' real HVDC examples: the **Leyte–Luzon $350\\text{ kV}$ monopolar HVDC** link ($440\\text{ MW}$) and the **Mindanao–Visayas $\\pm 350\\text{ kV}$ bipolar HVDC** link (MVIP) both rely on costly converter stations to cross undersea straits without excessive AC cable charging currents."
    },
    {
      "id": "gfee3-152",
      "number": 152,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Three Fundamental AC Line Parameters",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The electrical performance of an AC power transmission line is fundamentally governed by three distributed line parameters arising from:",
      "choices": [
        "Alternating electrostatic field, resistance, and line length (omitting magnetic field)",
        "Alternating electrostatic field, alternating electromagnetic field, and line length (omitting resistance)",
        "Alternating electromagnetic field, resistance, and line length (omitting electrostatic field)",
        "Conductor resistance, alternating electrostatic field (capacitance), and alternating electromagnetic field (inductance)"
      ],
      "answerIndex": 3,
      "solution": "Every AC transmission line is governed by three physical electrical constants: **resistance ($R$)** causing $I^2 R$ heat loss, **inductance ($L$)** from the **alternating electromagnetic (magnetic) field**, and **capacitance ($C$)** from the **alternating electrostatic (electric) field** (**Choice D**). Choice A omits inductance ($L$); Choice B omits resistance ($R$); Choice C omits capacitance ($C$).",
      "calculatorTip": "Translate physical fields to circuit symbols: Resistance = **$R$**; Alternating magnetic field = **$L$**; Alternating electric field = **$C$**.",
      "trap": "Do not pick any choice that drops one of the three core $R, L, C$ line parameters."
    },
    {
      "id": "gfee3-153",
      "number": 153,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Short Transmission Line Length Limit",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "In standard power-system analysis, short transmission lines are defined as having a length not exceeding:",
      "choices": [
        "$80\\text{ km}$",
        "$20\\text{ km}$",
        "$100\\text{ km}$",
        "$40\\text{ km}$"
      ],
      "answerIndex": 0,
      "solution": "Under Stevenson/Grainger and V.K. Mehta, a **short transmission line** has length up to **$80\\text{ km}$** (about $50\\text{ miles}$, and typically $< 20\\text{–}69\\text{ kV}$), where shunt capacitance is small enough to neglect (**Choice A**). Choice D and Choice B are well below the $80\\text{ km}$ boundary; Choice C ($100\\text{ km}$) already falls into the **medium line** class ($80\\text{–}250\\text{ km}$).",
      "calculatorTip": "Line length boundaries: **Short $< 80\\text{ km}$** ($50\\text{ mi}$); **Medium $80\\text{–}250\\text{ km}$** ($50\\text{–}150\\text{ mi}$); **Long $> 250\\text{ km}$** ($> 150\\text{ mi}$).",
      "trap": "Watch units: **$80\\text{ km}$** equals **$50\\text{ miles}$**—do not confuse kilometers with miles."
    },
    {
      "id": "gfee3-154",
      "number": 154,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Neglected Parameter in Short Lines",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Which fundamental distributed line parameter is neglected when modeling a short transmission line ($< 80\\text{ km}$)?",
      "choices": [
        "Series impedance",
        "Resistance",
        "Inductance",
        "Capacitance"
      ],
      "answerIndex": 3,
      "solution": "On a short overhead line ($< 80\\text{ km}$), line-to-neutral **capacitance ($C$)** and its charging current are so small that **capacitance is neglected** (**Choice D**), reducing the line model to pure lumped series resistance and inductance ($Z = R + j X_L$, with $A = D = 1, B = Z, C = 0$). Choice C, Choice B, and Choice A are kept because series $R$ and $X_L$ drive voltage drop and copper loss.",
      "calculatorTip": "Short line model: keep **$R$ and $L$** ($Z = R + jX_L$); drop **shunt capacitance $C$** ($Y = 0$).",
      "trap": "Never neglect series inductance $L$ on a short overhead line—$X_L$ is typically larger than $R$ even on short distribution/subtransmission lines."
    },
    {
      "id": "gfee3-155",
      "number": 155,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Distribution System Definition",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The term ________ covers the network of cables, lines, and associated control and protective equipment required to deliver electrical energy directly to utilization points on consumers' premises.",
      "choices": [
        "Distribution",
        "Generation and bulk transmission",
        "Bulk transmission",
        "Generation"
      ],
      "answerIndex": 0,
      "solution": "The **distribution** system (**Choice A**) is the final utility delivery stage connecting distribution substations through feeders, distributors, transformers, and service mains right to consumers' premises. Choice D produces power at generating stations; Choice C carries bulk EHV/HV power between power plants and major grid substations; Choice B stops before consumer delivery.",
      "calculatorTip": "Key phrase 'supplying to consumer's premises' always identifies **Distribution**.",
      "trap": "Transmission links power plants to substations; **distribution** links substations to actual end-use customers."
    },
    {
      "id": "gfee3-156",
      "number": 156,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Three Parts of a Distribution System",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "A standard low-tension (secondary) electrical distribution system consists of three main components:",
      "choices": [
        "Transmission lines, distributors, and EHV circuit breakers",
        "Feeders, generator step-up transformers, and busbars",
        "EHV transmission lines, step-up transformers, and circuit branches",
        "Feeders, distributors, and service mains"
      ],
      "answerIndex": 3,
      "solution": "Per V.K. Mehta (Ch. 12), every distribution network consists of three parts: **feeders** (carry bulk current from substation to load areas with no customer taps), **distributors** (run along streets with taps taken off for customers), and **service mains** (short drops linking the distributor to each consumer's meter/intake) (**Choice D**). Choice C, Choice B, and Choice A mix in bulk transmission or generation hardware.",
      "calculatorTip": "Distribution trio in exact flow order: **Feeder** (no taps) $\\to$ **Distributor** (customer taps) $\\to$ **Service Main** (into the house).",
      "trap": "Make sure all three components are present: Feeders, Distributors, and Service Mains."
    },
    {
      "id": "gfee3-157",
      "number": 157,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Feeder vs. Distributor Design Criterion",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "A feeder in an electrical distribution system is designed primarily from the point of view of its:",
      "choices": [
        "Permissible voltage drop along intermediate customer taps",
        "Consumer appliance voltage tolerance alone",
        "Current-carrying capacity (ampacity)",
        "Number of residential service drops tapped along its length"
      ],
      "answerIndex": 2,
      "solution": "Because **no customer loads are tapped along a feeder**, its current stays constant from end to end and voltage drop at the receiving feeding point can easily be compensated by substation tap changers/regulators; therefore a **feeder** is designed primarily for **current-carrying capacity (ampacity)** (**Choice C**). By contrast, a **distributor** has customer taps along its run and is designed primarily for **permissible voltage drop** (Choice A). Choice B and Choice D describe distributors, not feeders.",
      "calculatorTip": "Classic REE distinction: **Feeder $\\to$ Current-carrying capacity (ampacity)**; **Distributor $\\to$ Voltage drop**!",
      "trap": "Do not swap the two! Feeders have NO tappings, so **ampacity** governs feeders while **voltage drop** governs distributors."
    },
    {
      "id": "gfee3-158",
      "number": 158,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Why Statutory Voltage Tolerance Exists",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Electric distribution utilities are legally permitted a small voltage variation band (e.g., $\\pm 5\\%$ under PDC) at consumers' terminals primarily:",
      "choices": [
        "Because varying loads inevitably cause voltage drops along the distributor",
        "Because AC voltage alternates polarity every half-cycle",
        "Because generators cannot hold constant terminal frequency",
        "Only because of transformer core hysteresis"
      ],
      "answerIndex": 0,
      "solution": "As hundreds of customers switch appliances on and off along a street distributor, the changing currents create fluctuating $IR$ and $IX$ **voltage drops along the distributor** (**Choice A**)—making it physically impossible to hold every customer at the exact same constant volt at every instant. Hence grid codes (such as the Philippine Distribution Code $\\pm 5\\%$ steady-state band) allow a bounded tolerance. Choice B, Choice C, and Choice D do not explain terminal RMS voltage spread along a street feeder.",
      "calculatorTip": "PDC voltage limits: normal steady-state within $\\pm 5\\%$; undervoltage $\\le 90\\%$; overvoltage $\\ge 110\\%$.",
      "trap": "RMS voltage stays constant despite AC cycling—the allowed variation band exists because of **load-dependent voltage drops along the distributor**."
    },
    {
      "id": "gfee3-159",
      "number": 159,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Consumer Main Switchgear Placement",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For safety and rapid emergency isolation, a consumer's main switchgear (main disconnecting means) is located:",
      "choices": [
        "Deep in the geometric center of the house",
        "Directly above the kitchen sink",
        "At the service intake position (nearest the point of entrance)",
        "High out of normal human reach"
      ],
      "answerIndex": 2,
      "solution": "Both PEC Article 2.30 and international wiring codes require the consumer's **main switchgear / service disconnecting means** to be installed at a readily accessible location **at the intake position (nearest the point of entrance of the service conductors)** (**Choice C**), minimizing unprotected unfused service cable inside the building. Choice A runs long unfused conductors indoors; Choice D violates ready accessibility; Choice B is an obvious wet-location electrocution hazard.",
      "calculatorTip": "PEC 2.30 rule: service disconnecting means goes **nearest the point of entrance** (intake position), readily accessible and away from wet areas/bathrooms.",
      "trap": "Never place main service switchgear out of reach or near water—emergency responders must be able to cut power immediately at the intake."
    },
    {
      "id": "gfee3-160",
      "number": 160,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Limits on Raising Distribution Voltage",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "Despite the conductor and loss savings gained by raising voltage, the practical factors limiting how high distribution voltage can be raised are:",
      "choices": [
        "Higher line power loss and higher line voltage drop",
        "Higher line power loss and the cost of higher-voltage cable",
        "Higher line voltage drop and the cost of higher-voltage cable",
        "Disproportionately greater cost of higher-voltage cables/insulation and the need to supply consumers at safe utilization voltage"
      ],
      "answerIndex": 3,
      "solution": "Raising distribution voltage **decreases** both voltage drop and power loss—so Choice C, Choice B, and Choice A are all physically backwards! The real limiting constraints are the **disproportionately rising cost of higher-voltage cables, insulation, and switchgear** plus the requirement that power **must ultimately be stepped down to safe consumer utilization voltage** (e.g., $230\\text{ V}$) (**Choice D**).",
      "calculatorTip": "Voltage economics tradeoff: higher $V$ cuts copper & $I^2 R$ loss, while raising insulation, transformer, and switchgear cost—an economic optimum exists for every distance/MW.",
      "trap": "Eliminate any choice claiming higher voltage **increases** power loss or voltage drop—higher voltage always **reduces** both."
    },
    {
      "id": "gfee3-161",
      "number": 161,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "3-Wire vs. 2-Wire DC Distribution",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "A 3-wire DC distribution system (e.g., $\\pm 220\\text{ V}$ with neutral) is preferred over a 2-wire DC system ($220\\text{ V}$) because it:",
      "choices": [
        "Requires thicker conductors and eliminates voltage drop",
        "Results in substantial copper savings and makes two different voltages available (e.g., $220\\text{ V}$ lighting and $440\\text{ V}$ motors)",
        "Saves copper and eliminates line resistance completely",
        "Only provides one voltage while cutting insulation requirements in half"
      ],
      "answerIndex": 1,
      "solution": "A **3-wire DC system** operates at $2V$ between the two outer wires (cutting line current in half and copper volume to roughly $31.25\\%$ of a 2-wire $V$ system when neutral has half cross-section!) **while providing two voltages simultaneously**—$V$ between either outer and neutral for lighting, and $2V$ between the two outers for heavy motors (**Choice B**). Choice C, Choice A, and Choice D make false claims about zero resistance, thicker wires, or single voltage.",
      "calculatorTip": "3-wire DC wins (same dual-voltage principle as modern single-phase 3-wire $120/240\\text{ V}$): **saves $\\sim 68.75\\%$ copper** AND gives **two voltages ($V$ and $2V$)**!",
      "trap": "Under balanced loads on both sides of a 3-wire DC system, neutral current drops to **zero**, giving maximum copper economy."
    },
    {
      "id": "gfee3-162",
      "number": 162,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Primary Distribution System Topologies",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The two classic basic layout topologies used for distribution feeders are:",
      "choices": [
        "Ring main and delta",
        "Radial and star",
        "Ring main and radial",
        "Radial and delta"
      ],
      "answerIndex": 2,
      "solution": "Distribution network connection schemes are classified as **radial**, **ring main**, and interconnected—so the two classic primary distribution system types are **ring main and radial** (**Choice C**). **Delta** and **star (wye)** in Choice D, Choice B, and Choice A are three-phase transformer/load winding connections, not distribution feeder topologies.",
      "calculatorTip": "Distribution topologies: **Radial** (single tree path) $\\to$ **Ring main** (closed loop) $\\to$ **Interconnected** (multiple substations).",
      "trap": "Do not mix up 3-phase winding connections (star/delta) with distribution network layouts (radial/ring main)."
    },
    {
      "id": "gfee3-163",
      "number": 163,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lowest-Drop Distribution Layout",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "To minimize voltage drop and maximize reliability at heavily loaded feeding points across a city network, the distribution system preferred is:",
      "choices": [
        "An ungrounded single-phase radial spur",
        "A single-end radial feeder",
        "A single-substation ring main",
        "An interconnected distribution system"
      ],
      "answerIndex": 3,
      "solution": "In an **interconnected distribution system** (**Choice D**), the feeder ring/grid is energized from **two or more generating stations or substations** simultaneously, shortening current paths, lowering feeder impedance, giving the **lowest voltage drop**, and ensuring continuity even if an entire substation trips. Choice B and Choice A have the highest voltage drop; Choice C feeds from only one substation.",
      "calculatorTip": "Voltage drop & reliability ranking: Radial (worst) $<$ Ring Main (1 substation loop) $<$ **Interconnected (2+ substations, lowest voltage drop & highest reliability!)**.",
      "trap": "Whenever an exam compares radial, ring main, and interconnected for **lowest voltage drop** or **highest reliability**, **interconnected** wins."
    },
    {
      "id": "gfee3-164",
      "number": 164,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Distributor Fed at Both Ends Benefit",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q18)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For a given distributed loading along a street distributor, feeding the distributor from BOTH ends instead of one end is better because it gives:",
      "choices": [
        "Greater required conductor cross-sectional area and minimum voltage drop",
        "Continuity of supply and greater required conductor cross-sectional area",
        "Minimum copper loss and minimum voltage drop",
        "Greater required conductor cross-sectional area and minimum loss"
      ],
      "answerIndex": 2,
      "solution": "Feeding a distributor from **both ends** splits the load current between two parallel paths (cutting maximum voltage drop on a uniformly loaded line to **$1/4$** of the single-end value!), which produces **minimum $I^2 R$ copper loss and minimum voltage drop** (**Choice C**) while allowing a **smaller** conductor cross-section. Choice D, Choice B, and Choice A all wrongly claim it requires a **greater** conductor cross-sectional area.",
      "calculatorTip": "Uniformly loaded distributor drop comparison: Fed at **one end** $\\to \\frac{1}{2} i r L^2$; Fed at **both equal ends** $\\to \\frac{1}{8} i r L^2$ (**$4\\times$ less voltage drop**!).",
      "trap": "Feeding from both ends REDUCES required conductor cross-section—immediately eliminate every option saying 'greater cross-sectional area'."
    },
    {
      "id": "gfee3-165",
      "number": 165,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "3-Wire DC Distributor Neutral Drop Sign",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q19)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For a 3-wire DC distributor fed at one end, if the total forward voltage drop in the neutral wire (from feeding end toward load end, i.e., negative side more heavily loaded) is positive ($v_N > 0$), how does $v_N$ combine with the outer-wire drops?",
      "choices": [
        "Deducted from the positive-outer drop only (no effect on negative side)",
        "Added to the negative-outer drop only (no effect on positive side)",
        "Added to the positive-outer drop and deducted from the negative-outer drop",
        "Deducted from the positive-outer drop and added to the negative-outer drop"
      ],
      "answerIndex": 3,
      "solution": "Apply KVL from the feeding end $A$ to the load end $B$ with forward neutral drop $v_N > 0$ (meaning $V_N(B) = V_N(A) - v_N$, which occurs when the negative side carries heavier load $I_2 > I_1$ so neutral current flows $A \\to B$):\n- Positive outer: $V_+(B) = V_+(A) - v_+$, so $V_{+N}(B) = (V_+(A) - V_N(A)) - (v_+ - v_N)$ $\\implies$ total positive-side drop is **$v_+ - v_N$** (**deducted** from the positive drop!).\n- Negative outer: $V_-(B) = V_-(A) + v_-$, so $V_{N-}(B) = (V_N(A) - V_-(A)) - (v_- + v_N)$ $\\implies$ total negative-side drop is **$v_- + v_N$** (**added** to the negative drop!).\nThus **Choice D** is exact by KVL. Choice C reverses the sign convention; Choice B and Choice A ignore the opposite side.",
      "calculatorTip": "Quick sanity check: if the **negative** side is more heavily loaded ($v_N > 0$ along $A \\to B$), the heavier side must suffer the **worse** voltage drop ($v_- + v_N$) while the lighter positive side gets a boost ($v_+ - v_N$)!",
      "trap": "Verify with a concrete numerical test (`+240 V / 0 / -240 V`, heavier negative load): the neutral shifts downward toward negative, shrinking negative-side voltage (adding drop) and widening positive-side voltage (deducting drop)."
    },
    {
      "id": "gfee3-166",
      "number": 166,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Maximum Drop Point in Doubly-Fed Distributor",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q20)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "With concentrated point loads along a distributor fed at both ends, in order to determine the maximum voltage drop it is necessary to locate the point of:",
      "choices": [
        "Smallest individual point load",
        "Minimum potential (voltage)",
        "Maximum potential (voltage)",
        "Largest individual point load automatically"
      ],
      "answerIndex": 1,
      "solution": "In a distributor fed from both ends, voltage slopes downward from both feeding points toward a single lowest-voltage valley—the **point of minimum potential (voltage)** (**Choice B**), where the voltage drop below the feeding end reaches its **maximum** value. Choice D is not always where minimum voltage occurs (a smaller load far from both feeds can sit at lower voltage than a big load right next to a substation); Choice C is at the feeding end itself; Choice A is false.",
      "calculatorTip": "Doubly-fed distributor rule: **Maximum voltage drop ALWAYS occurs at the point of minimum potential**, where current reverses direction.",
      "trap": "Do not assume maximum drop sits at the single largest load—always solve feeding currents $I_A, I_B$ by moments to find the exact node where section current changes sign!"
    },
    {
      "id": "gfee3-167",
      "number": 167,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Current Flow at Minimum Potential Point",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q21)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "At the point of minimum potential in a distributor fed from both ends, the load tapped at that point is:",
      "choices": [
        "Supplied jointly from both the left-hand and right-hand feeding points",
        "Supplied exclusively from the right-hand feeding point",
        "Always zero (minimal)",
        "Supplied exclusively from the left-hand feeding point"
      ],
      "answerIndex": 0,
      "solution": "Because current always flows downhill from higher potential to lower potential, current arrives at the **point of minimum potential** from **both sides**—so the load connected right at that node is **supplied simultaneously from both the left-hand and right-hand feeding points** (**Choice A**). (Splitting that node into two parts shows the distributor behaves like two separate one-end-fed distributors!) Choice D, Choice B, and Choice C violate KCL at the minimum-potential node.",
      "calculatorTip": "Water-valley analogy (for intuition): water flows into the lowest point of a trough from BOTH ends—so the load sitting at the minimum-voltage node draws current from BOTH feeders.",
      "trap": "At a concentrated point load, the current changes sign **across** that node—meaning BOTH sides feed into that exact load."
    },
    {
      "id": "gfee3-168",
      "number": 168,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Approximate AC Distributor Drop Method",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q22)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "For AC distributors, individual load power factors make exact phasor voltage-drop calculations tedious. The standard approximate method (accurate within about $\\pm 5\\%$ of actual voltage drop) involves calculating:",
      "choices": [
        "The average power factor, point of minimum potential, and resistance and reactance per double run",
        "The center of gravity of the load, resistance and reactance per double run, and average power factor",
        "The center of gravity of the load, point of minimum potential, and average power factor (without line $R$ and $X$)",
        "Only the center of gravity of the load and average power factor"
      ],
      "answerIndex": 1,
      "solution": "To approximate AC distributor voltage drop via $\\Delta V \\approx I_{\\text{tot}}(R_{\\text{cg}}\\cos\\phi_{\\text{avg}} + X_{\\text{cg}}\\sin\\phi_{\\text{avg}})$ within $\\pm 5\\%$, you replace the distributed taps by a single equivalent load at the **center of gravity (CG) of the load** using the **average power factor** and the **line resistance and reactance per double run** up to that CG (**Choice B**). Choice D and Choice C omit line resistance and reactance ($R$ and $X$), without which no voltage drop in volts can be computed; Choice A omits the load center of gravity.",
      "calculatorTip": "You CANNOT compute AC voltage drop $I(R\\cos\\phi + X\\sin\\phi)$ without **$R$ and $X$**—that eliminates half the choices immediately!",
      "trap": "Remember the three ingredients of the CG shortcut: **Load CG distance** + **$R$ & $X$ per double run** + **average power factor**."
    },
    {
      "id": "gfee3-169",
      "number": 169,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Uniformly Loaded Distributor Midpoint Rule",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q23)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The total voltage drop at the far end of a uniformly loaded DC distributor fed at one end is calculated by assuming the entire distributed load is concentrated at the:",
      "choices": [
        "Middle point (midpoint $L/2$)",
        "Far end of the distributor ($x = L$)",
        "Feeding point ($x = 0$)",
        "Quarter-length point ($L/4$)"
      ],
      "answerIndex": 0,
      "solution": "Integrating a uniform current tapping $i\\text{ (A/m)}$ over length $L$ with loop resistance $r\\text{ (}\\Omega/\\text{m)}$ gives $V_{\\text{drop}} = \\int_0^L i(L - x)\\,r\\,dx = \\frac{1}{2} i r L^2 = (i L)\\cdot\\left(r \\frac{L}{2}\\right) = \\frac{1}{2} I_{\\text{tot}} R_{\\text{tot}}$—identical to concentrating the entire total load $I_{\\text{tot}} = i L$ at the **middle point ($L/2$)** (**Choice A**). Choice C gives zero drop; Choice B doubles the true voltage drop; Choice D halves it.",
      "calculatorTip": "Uniformly loaded distributor shortcuts: Fed at **one end** $\\to V_{\\text{drop}} = \\frac{1}{2} I_{\\text{tot}} R_{\\text{tot}}$ (load at **$L/2$**); Fed at **both equal ends** $\\to V_{\\text{drop,max}} = \\frac{1}{8} I_{\\text{tot}} R_{\\text{tot}}$!",
      "trap": "Never multiply $I_{\\text{tot}} \\times R_{\\text{tot}}$ without the $\\frac{1}{2}$ factor—current tapers linearly from $I_{\\text{tot}}$ at the feed to $0$ at the far end."
    },
    {
      "id": "gfee3-170",
      "number": 170,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Unequal Feeding-Point Potentials (Moments)",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q24)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "In practice, the voltages at the two feeding points $A$ and $B$ ($V_A > V_B$) of a doubly-fed DC distributor are often unequal. When locating the minimum-potential point by the ampere-meter moment method, the potential difference $(V_A - V_B)$ is:",
      "choices": [
        "Simply subtracted directly from the final voltage drop without shifting currents",
        "Converted into ampere-meters $(V_A - V_B)/r$ so the cumulative moments from the lower feeding point start from this initial value",
        "Converted into ampere-meters and subtracted from the lower feeding point's moments",
        "Simply added directly to the final voltage drop without converting to ampere-meters"
      ],
      "answerIndex": 1,
      "solution": "By KVL from higher feed $A$ and lower feed $B$ down to the minimum-potential point $C$: $V_A - V_C = r\\,M_{A \\to C}$ and $V_B - V_C = r\\,M_{B \\to C}$. Subtracting gives $M_{A \\to C} = M_{B \\to C} + \\frac{V_A - V_B}{r}$. Notice $(V_A - V_B)/r$ has units of $\\text{V}/(\\Omega/\\text{m}) = \\text{A}\\cdot\\text{m}$ (**ampere-meters**), and balancing moments from both ends means the **moments from the lower feeding point $B$ start from this initial offset value $(V_A - V_B)/r$** (**Choice B**). Choice D and Choice A ignore how unequal end voltages redistribute current toward the lower-voltage end; Choice C has the wrong sign.",
      "calculatorTip": "Exact KVL check: $I_A L = \\sum I_k(L - x_k) + \\frac{V_A - V_B}{r}$—the extra ampere-meter term $\\frac{V_A - V_B}{r}$ adds directly to moments taken from the **lower-voltage end $B$** (boosting $I_A$ and reducing $I_B$!).",
      "trap": "Physical direction check: higher voltage at $A$ pushes MORE current out of $A$, shifting the minimum-voltage point **closer to the lower-voltage end $B$**."
    },
    {
      "id": "gfee3-171",
      "number": 171,
      "subtopic": "Transmission & Distribution",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Kelvin's Law for Economical Conductor Size",
      "sourceTag": "G-Forms · GF-EE-32 (GF-EE-32-Q25)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Transmission & Distribution"
      ],
      "prompt": "The most economical cross-sectional area of a feeder or transmission conductor is determined by applying:",
      "choices": [
        "Lenz's law",
        "Faraday's law",
        "Kelvin's law",
        "Ohm's law"
      ],
      "answerIndex": 2,
      "solution": "**Kelvin's law** (**Choice C**) states that the most economical conductor cross-section $A$ is the size where the **annual fixed capital cost of the variable conductor material equals the annual cost of energy wasted in $I^2 R$ line losses** ($C_2 A = C_3 / A \\implies A_{\\text{opt}} = \\sqrt{C_3 / C_2}$). Choice D relates $V, I, R$; Choice B and Choice A govern electromagnetic induction, not conductor economics.",
      "calculatorTip": "Kelvin's law optimization: Total annual cost $= C_1 + C_2 A + C_3/A$; setting $dC/dA = 0$ gives **Variable Capital Cost ($C_2 A$) = Annual Loss Cost ($C_3 / A$)**!",
      "trap": "Remember the modified Kelvin's law nuance: fixed tower/right-of-way cost $C_1$ (independent of wire area $A$) drops out of the derivative—only the **variable** part of annual capital charge equals annual $I^2 R$ loss cost."
    },
    {
      "id": "gfee3-172",
      "number": 172,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Luminous Flux Definition",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q02)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "Total visible light energy radiated per second (continuously in the form of light waves) from a luminous body is called:",
      "choices": [
        "Luminous flux",
        "Illumination",
        "Luminous intensity",
        "Lumen"
      ],
      "answerIndex": 0,
      "solution": "**Luminous flux ($\\Phi$)** is the rate of flow of visible light energy radiated continuously from a source in the form of light waves (**Choice A**). Choice D (**lumen**) is the **SI unit** of luminous flux, not the physical quantity itself; Choice C is flux per unit solid angle in a specific direction (candelas); Choice B (illuminance) is flux landing per unit area on a surface (lux).",
      "calculatorTip": "Quantity vs. Unit: **Luminous flux ($\\Phi$)** is measured in **lumens (lm)**; **Luminous intensity ($I$)** in **candelas (cd)**; **Illuminance ($E$)** in **lux ($\\text{lm/m}^2$)**.",
      "trap": "Do not pick the **unit** (lumen) when the question asks for the **physical quantity** (luminous flux)."
    },
    {
      "id": "gfee3-173",
      "number": 173,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Definition of One Lumen",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q03)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "The luminous flux emitted within a unit solid angle ($1\\text{ sr}$) by a uniform point source having a luminous intensity of $1\\text{ candela}$ is called one:",
      "choices": [
        "Illumination",
        "Lux",
        "Luminance",
        "Lumen"
      ],
      "answerIndex": 3,
      "solution": "From $\\Phi = I \\cdot \\Omega$, a uniform $1\\text{ cd}$ source radiating into a $1\\text{ steradian}$ solid angle emits exactly $1\\text{ cd}\\cdot\\text{sr} = \\mathbf{1\\text{ lumen}}$ (**Choice D**). Choice B (**lux**) is $1\\text{ lumen per square meter}$ (illuminance); Choice A is a physical quantity (illuminance), not a flux unit; Choice C is surface brightness in $\\text{cd/m}^2$.",
      "calculatorTip": "Remember $1\\text{ lm} = 1\\text{ cd} \\times 1\\text{ sr}$, so an isotropic $1\\text{ cd}$ lamp emits $4\\pi \\approx 12.57\\text{ lm}$ total across a full sphere.",
      "trap": "Do not confuse **lumen** (light leaving a source inside a solid angle) with **lux** (light landing per square meter on a surface)."
    },
    {
      "id": "gfee3-174",
      "number": 174,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Luminous Intensity Definition",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q04)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "Luminous intensity ($I$) is defined as:",
      "choices": [
        "Candela per unit solid angle",
        "Lumens per square meter",
        "Luminous flux per unit solid angle",
        "Illumination per square meter"
      ],
      "answerIndex": 2,
      "solution": "**Luminous intensity** in a given direction is **$I = \\Phi / \\Omega$**, i.e., **luminous flux per unit solid angle** (lumens per steradian = candela) (**Choice C**). Choice B defines **illuminance** (lux); Choice D and Choice A combine photometric quantities in physically invalid ratios.",
      "calculatorTip": "Intensity $I = \\Phi / \\Omega$ (cd = lm/sr); Illuminance $E = \\Phi / A$ (lux = $\\text{lm/m}^2$).",
      "trap": "Solid angle ($\\Omega$, steradians) goes with **intensity**; flat surface area ($A$, $\\text{m}^2$) goes with **illuminance**."
    },
    {
      "id": "gfee3-175",
      "number": 175,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "SI Unit of Luminous Intensity",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q05)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "The luminous intensity of a lamp is expressed in:",
      "choices": [
        "Lux",
        "Candela",
        "Lumens",
        "Watts"
      ],
      "answerIndex": 1,
      "solution": "The SI base unit of **luminous intensity** is the **candela ($\\text{cd}$)** (**Choice B**). Choice D (**watts**) measures electrical or radiant power; Choice A (**lux**) measures illuminance ($\\text{lm/m}^2$); Choice C (**lumens**) measures total luminous flux.",
      "calculatorTip": "Candela is one of the 7 SI base units—$1\\text{ cd} = 1\\text{ lm/sr}$.",
      "trap": "Do not confuse lamp power (watts), total light output (lumens), and directional intensity (candelas)."
    },
    {
      "id": "gfee3-176",
      "number": 176,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Polar Distribution Curve",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q06)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "A polar curve of a filament lamp:",
      "choices": [
        "Directly determines the electrical efficiency of the lamp",
        "Shows the distribution of illuminance (lux) on every wall",
        "Gives only the reflectance of the reflector used for a lamp",
        "Shows the luminous intensity in all directions in one plane around the light source"
      ],
      "answerIndex": 3,
      "solution": "A **polar curve** (vertical or horizontal candlepower distribution curve) plots a lamp's **luminous intensity ($I$, in candelas) radially against angle in a single plane** around the lamp (**Choice D**). Choice B confuses intensity (cd, a source property) with illuminance (lux, which also depends on room distance); Choice A and Choice C are not what a polar curve directly displays.",
      "calculatorTip": "Polar curve = radial plot of **candelas $I(\\theta)$** in one plane (vertical or horizontal) through the lamp center.",
      "trap": "A polar curve plots **luminous intensity (cd)**, NOT surface illuminance (lux)."
    },
    {
      "id": "gfee3-177",
      "number": 177,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Non-Uniform Lamp Intensity Lookup",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q07)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "When the light distribution from a lamp or luminaire is non-uniform, the correct value of luminous intensity $I(\\theta)$ in a particular direction is:",
      "choices": [
        "Given by the sine law",
        "Given by the overall average MSCP value",
        "Taken from the luminaire's polar curve",
        "Given by the inverse-square law alone"
      ],
      "answerIndex": 2,
      "solution": "Real lamps with reflectors or diffusers emit different intensities at different angles. Before applying $E = I(\\theta)\\cos\\theta / r^2$, you must read the directional candela value $I(\\theta)$ directly **from the polar curve** (**Choice C**). Choice B (MSCP) only works for a uniform isotropic source; Choice D and Choice A do not tell you how a fixture shapes its beam.",
      "calculatorTip": "Point-by-point lighting workflow: find angle $\\theta$ $\\to$ look up $I(\\theta)$ from the **polar curve** $\\to$ compute $E_H = I(\\theta)\\cos^3\\theta / h^2$.",
      "trap": "Using average MSCP for a directional downlight or streetlamp gives wildly wrong lux values directly underneath the beam."
    },
    {
      "id": "gfee3-178",
      "number": 178,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Inverse-Square Law of Illumination",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q08)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "According to the inverse-square law, the illumination (illuminance) of a surface normal to the rays from a point source is:",
      "choices": [
        "Inversely proportional to the square of its distance from the source",
        "Directly proportional to the square of the distance from the source",
        "Inversely proportional to the distance from the source",
        "Directly proportional to the distance from the source"
      ],
      "answerIndex": 0,
      "solution": "As light spreads from a point source onto spheres of area $4\\pi r^2$, illuminance obeys the **inverse-square law** $E = I / r^2$—**inversely proportional to the square of the distance $r$** (**Choice A**). Doubling the distance cuts illuminance to $1/4$. Choice D, Choice C, and Choice B give incorrect distance scaling.",
      "calculatorTip": "Inverse-square check: $E_2 / E_1 = (r_1 / r_2)^2$. Moving $2\\times$ farther away drops lux by $4\\times$; moving $3\\times$ farther drops lux by $9\\times$.",
      "trap": "Do not forget the exponent $2$—distance enters squared ($1/r^2$), not linearly ($1/r$)."
    },
    {
      "id": "gfee3-179",
      "number": 179,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lambert's Cosine Law",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q09)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "The illumination of a surface at any point is proportional to the ________ of the angle between the normal to the surface at that point and the direction of the incident luminous flux.",
      "choices": [
        "Cotangent",
        "Tangent",
        "Sine",
        "Cosine"
      ],
      "answerIndex": 3,
      "solution": "By **Lambert's cosine law**, tilting a surface by angle $\\theta$ from the normal spreads the same light beam over a larger area ($A/\\cos\\theta$), so illuminance scales with **$\\cos\\theta$**: $E = (I/r^2)\\cos\\theta$ (**Choice D**). Choice C, Choice B, and Choice A fail the boundary check at perpendicular incidence ($\\theta = 0^\\circ$, where $\\cos 0^\\circ = 1$ gives maximum illuminance while $\\sin 0^\\circ = 0$).",
      "calculatorTip": "Boundary sanity check: straight-on light ($\\theta = 0^\\circ$ to the surface normal) must give maximum brightness $\\implies \\cos 0^\\circ = 1$.",
      "trap": "Remember the angle $\\theta$ is measured from the **normal** to the surface—and when using vertical height $h$ on a horizontal floor, $E_H = (I/h^2)\\cos^3\\theta$."
    },
    {
      "id": "gfee3-180",
      "number": 180,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Interior Lighting Design Factors",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q10)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "In interior artificial lighting design (Lumen method), the first objective is to provide adequate illumination on the working surface. For proper design, the effects of the surroundings on light utilization must be taken into account, and the key factors are:",
      "choices": [
        "Finish of ceiling and walls, proportions of the room, and place of work",
        "Height of light fittings, room temperature, and color of ceiling and walls",
        "Color of ceiling and walls, proportions of the room, and window space",
        "Finish of windows, proportions of the room, and room temperature"
      ],
      "answerIndex": 0,
      "solution": "In interior artificial lighting design (Lumen method), useful light reaching the work plane depends on the **finish/reflectance of the ceiling and walls** (inter-reflections), the **proportions of the room** (Room Index / RCR), and the **place/height of work** (work-plane location) (**Choice A**). Choice D and Choice B wrongly include room temperature (which does not determine photometric utilization); Choice C substitutes window space (daylighting) instead of the working plane.",
      "calculatorTip": "Coefficient of Utilization (CU) lookup requires: (1) Ceiling/wall reflectance finish, (2) Room Index $K = LW/[h_m(L+W)]$, and (3) Mounting height above the work plane.",
      "trap": "In the Lumen method, Coefficient of Utilization depends on ceiling/wall reflectance, room proportions, and work-plane height—room temperature is irrelevant, and window space pertains to daylighting rather than artificial CU lookup."
    },
    {
      "id": "gfee3-181",
      "number": 181,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Lumen Method Design Sequence",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q11)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "To use the lumen method of interior lighting design, you must first find the:",
      "choices": [
        "Room index and then the total lumens directly without CU",
        "Coefficient of utilization and then the room index",
        "Room index and then the coefficient of utilization",
        "Light distribution from a polar curve and then the coefficient of utilization"
      ],
      "answerIndex": 2,
      "solution": "In the Lumen (flux) method, you first compute the **Room Index** $K = \\frac{L \\cdot W}{h_m(L + W)}$ (or IES Room Cavity Ratio $\\text{RCR} = 5/K$) from room dimensions, and **then look up the Coefficient of Utilization (CU)** from the luminaire manufacturer's table (**Choice C**). Choice B reverses the dependency (you cannot look up CU before knowing $K$); Choice A omits CU; Choice D confuses point-by-point polar-curve design with the Lumen method.",
      "calculatorTip": "Lumen method order: Geometry $\\to$ **Room Index $K$** (or RCR) $\\to$ **CU table** $\\to$ $N = (EA)/(\\Phi\\,n\\,\\text{CU}\\,\\text{MF})$.",
      "trap": "You always compute Room Index **before** looking up CU—never the other way around."
    },
    {
      "id": "gfee3-182",
      "number": 182,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Maintenance Factor Purpose",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q12)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "In lighting design, the maintenance factor (also called light loss factor) takes account of:",
      "choices": [
        "The financial depreciation in capital cost of the lighting installation",
        "The effects of dust, dirt, and the fall in light output of the lamp during its life",
        "The ambient temperature of the room and the type of lamp used",
        "The effects of dust, dirt, and the electrical wattage of the lamp"
      ],
      "answerIndex": 1,
      "solution": "As a lighting system ages in service, **dust and dirt accumulate on lamps/reflectors/walls and lamp lumen output declines over operating hours**; the **maintenance factor (MF $< 1$)** accounts for these combined optical losses so maintained illuminance still meets the target (**Choice B**). Choice A confuses optical light depreciation with accounting depreciation; Choice D and Choice C omit lamp lumen aging.",
      "calculatorTip": "Maintenance Factor (MF, $< 1$) goes in the **denominator** of $N = EA/(\\Phi n \\cdot \\text{CU} \\cdot \\text{MF})$; if a textbook gives Depreciation Factor $\\text{DF} = 1/\\text{MF} > 1$, put DF in the **numerator**.",
      "trap": "Do not confuse optical light depreciation (dust + dirt + lamp aging) with financial capital depreciation of building equipment."
    },
    {
      "id": "gfee3-183",
      "number": 183,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Typical Maintenance Factor Range",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q13)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "Typical values of maintenance factor (MF) range from about ________ for clean, well-maintained conditions down to ________ for dirty conditions with poor maintenance and cleaning.",
      "choices": [
        "$0.8,\\; 0.4$",
        "$0.9,\\; 0.6$",
        "$0.8,\\; 0.6$",
        "$0.6,\\; 0.5$"
      ],
      "answerIndex": 0,
      "solution": "Standard lighting-design practice (and REE illumination benchmarks) uses a maintenance factor of about **$0.8$** for clean, air-conditioned spaces with regular cleaning, dropping down to about **$0.4$** for dirty industrial environments (such as foundries or workshops) with poor cleaning (**Choice A**). Choice B overstates clean maintenance; Choice C and Choice D understate the drop in heavily soiled areas.",
      "calculatorTip": "Memorize the clean-to-dirty MF span: **$0.8$ (clean office) down to $0.4$ (dirty shop)**.",
      "trap": "Smaller MF means **more** dirt/aging loss and therefore requires **more** initial lamp lumens ($N \\propto 1/\\text{MF}$)."
    },
    {
      "id": "gfee3-184",
      "number": 184,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Recommended Brightness Ratio 10:3:1",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q14)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "A key requirement of a comfortable lighting scheme is that the principal object of attention is the brightest element in the visual field without harsh glare. An illumination/brightness ratio of $10 : 3 : 1$ is recommended for:",
      "choices": [
        "Background : surroundings : task",
        "Background : task : surroundings",
        "Task : background : surroundings",
        "Surroundings : background : task"
      ],
      "answerIndex": 2,
      "solution": "To guide the eye naturally onto the work without fatiguing contrast, IES and REE illumination guidelines recommend a luminance/illumination ratio of **$10 : 3 : 1$** for **Task : Immediate Background : General Surroundings** (**Choice C**)—making the task brightest ($10$), its immediate background moderate ($3$), and distant surroundings soft ($1$). Choice B, Choice A, and Choice D make the background or surroundings brighter than the task itself, causing glare and distraction.",
      "calculatorTip": "Order from brightest ($10$) to dimmest ($1$): **Task (10) $\\to$ Background (3) $\\to$ Surroundings (1)**.",
      "trap": "Check the direction of the ratio—the prompt itself gives away that the principal object (the **task**) must carry the largest number ($10$)."
    },
    {
      "id": "gfee3-185",
      "number": 185,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "100 W Incandescent Lumen Output",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q15)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "The luminous flux output of a standard $230\\text{ V}$, $100\\text{ W}$ gas-filled incandescent filament lamp is approximately:",
      "choices": [
        "$1{,}500\\text{ lm}$",
        "$1{,}200\\text{ lm}$",
        "$1{,}000\\text{ lm}$",
        "$700\\text{ lm}$"
      ],
      "answerIndex": 1,
      "solution": "A standard $230\\text{ V}$, $100\\text{ W}$ coiled-coil gas-filled tungsten incandescent lamp has a luminous efficacy of roughly $12\\text{ lm/W}$, producing about $100\\text{ W} \\times 12\\text{ lm/W} \\approx \\mathbf{1{,}200\\text{ lm}}$ (**Choice B**). Choice D ($7\\text{ lm/W}$) is typical of small low-wattage vacuum bulbs; Choice C is low for gas-filled coiled-coil $100\\text{ W}$ lamps; Choice A ($15\\text{ lm/W}$) is closer to lower-voltage $120\\text{ V}$ lamps or tungsten-halogen bulbs.",
      "calculatorTip": "Benchmark efficacies: $230\\text{ V}, 100\\text{ W}$ incandescent $\\approx 12\\text{ lm/W} \\to \\mathbf{1{,}200\\text{ lm}}$ (note: $120\\text{ V}$ thicker-filament $100\\text{ W}$ bulbs run slightly higher, ~1,600 lm).",
      "trap": "Notice the rated voltage **$230\\text{ V}$** (standard Philippine & IEC utilization voltage)—higher-voltage filaments are thinner and slightly lower in lm/W than $120\\text{ V}$ bulbs, landing right at $1{,}200\\text{ lm}$."
    },
    {
      "id": "gfee3-186",
      "number": 186,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "High-Pressure Mercury Vapor Principle",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q16)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "The basic operating principle of a clear high-pressure mercury-vapor (HPMV) discharge lamp is that:",
      "choices": [
        "Visible radiation is produced directly by the high-pressure mercury arc discharge",
        "All visible radiation is produced solely by the starting argon gas",
        "An ultra-high voltage above $10\\text{ kV}$ is required to start the discharge",
        "Ultraviolet radiation from a low-pressure discharge excites a white fluorescent phosphor coating"
      ],
      "answerIndex": 0,
      "solution": "In a clear **high-pressure mercury-vapor (HPMV)** lamp, raising mercury vapor pressure to several atmospheres shifts emission into strong visible spectral lines (blue-green-white), so **visible light is emitted directly by the mercury arc discharge** (**Choice A**). Choice D describes a **low-pressure fluorescent tube** (where UV strikes inner white phosphor); Choice B is false because argon only assists initial ignition/warm-up; Choice C is false because HPMV lamps start at normal mains voltage using an auxiliary starting electrode.",
      "calculatorTip": "Compare discharge lamps: **Fluorescent** = low-pressure Hg UV $\\to$ **phosphor** emits visible light; **Clear HPMV** = high-pressure Hg arc emits visible light **directly**.",
      "trap": "Although color-corrected HPMV variants add a phosphor layer to boost red tones, the fundamental light-production mechanism of HPMV is direct visible emission from the high-pressure mercury arc."
    },
    {
      "id": "gfee3-187",
      "number": 187,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Initial Lamp Lumens Formula",
      "sourceTag": "G-Forms · GF-EE-33 (GF-EE-33-Q17)",
      "path": [
        "EE Professional Subjects",
        "G-Forms Past Boards & Terms",
        "Illumination"
      ],
      "prompt": "Using the Lumen method, the total initial lumens output required from the lamps when new is equal to:",
      "choices": [
        "$\\dfrac{\\text{Total lumens required} \\times \\text{Maintenance factor}}{\\text{Coefficient of utilization}}$",
        "$\\dfrac{\\text{Total lumens required}}{\\text{Maintenance factor} \\times \\text{Coefficient of utilization}}$",
        "$\\dfrac{\\text{Coefficient of utilization} \\times \\text{Maintenance factor}}{\\text{Total lumens required}}$",
        "$\\dfrac{\\text{Total lumens required} \\times \\text{Coefficient of utilization}}{\\text{Maintenance factor}}$"
      ],
      "answerIndex": 1,
      "solution": "Only the fraction $\\text{CU} \\times \\text{MF}$ of initial lamp lumens actually arrives on the work plane over the installation's maintained life: $\\Phi_{\\text{useful}} = \\Phi_{\\text{new}} \\cdot \\text{CU} \\cdot \\text{MF}$. Solving for initial lumens when new divides by **both** fractions: $\\Phi_{\\text{new}} = \\dfrac{\\text{Total lumens required}}{\\text{MF} \\times \\text{CU}}$ (**Choice B**). Because $\\text{CU} < 1$ and $\\text{MF} < 1$, initial lumens must be **larger** than useful lumens—which Choice D, Choice C, and Choice A violate.",
      "calculatorTip": "Sanity check: since $\\text{CU} < 1$ and $\\text{MF} < 1$, putting both in the **denominator** guarantees $\\Phi_{\\text{new}} > E \\cdot A$ (you always buy more lamp lumens than reach the desk).",
      "trap": "Never multiply by CU or MF ($< 1$) in the numerator when solving for initial lamp lumens—that shrinks required lumens instead of compensating for optical losses."
    }
  ]
});
