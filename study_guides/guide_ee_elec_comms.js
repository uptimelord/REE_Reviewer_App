window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-elec-comms",
  "subject": "EE Professional Subjects",
  "code": "EE 12",
  "title": "Electronics, Industrial Electronics & Communications",
  "subtitle": "Semiconductors, diodes, Zener regulators, rectifiers, BJTs, MOSFETs, and op-amps; SCR/TRIAC/IGBT power switching, choppers, and inverters; plus AM/FM modulation, decibels, antennas, transmission lines, and digital/fiber communications.",
  "examTag": "PRC 2024-40 Topics D & E · EE Professional Core",
  "readMinutes": 34,
  "practiceHash": "#/EE%20Professional%20Subjects/Electronics%2C%20Industrial%20Electronics%20%26%20Communications",
  "intro": "PRC 2024-40 Topics D and E span the electronic backbone of modern power and plant engineering: analog semiconductor circuits (Electronics 1 & 2), high-power switching drives (Industrial Electronics), and signal transmission (Electronic Communications). Every key operating region, failure limit, power converter relation, and modulation rule is presented in clear everyday language.",
  "sections": [
    {
      "id": "elec-semicon-diodes",
      "heading": "1. Semiconductors, Diodes, Rectifiers & Zener Regulation",
      "lead": "Every electronic circuit begins with doping silicon to build one-way PN junctions—then using them to rectify AC, hold voltages steady, or tune RF circuits.",
      "blocks": [
        {
          "type": "concept",
          "title": "Doping, PN Junctions, Rectifiers & Zener Voltage Regulators",
          "body": "Pure (**intrinsic**) silicon has equal electrons and holes ($n = p = n_i$). Adding trace impurities (**doping**) creates **N-type** silicon (pentavalent **donors** like P, As, Sb $\\to$ majority electrons) or **P-type** silicon (trivalent **acceptors** like B, Ga, In $\\to$ majority holes). Joining P and N forms a one-way valve with a barrier voltage of roughly **$0.7\\text{ V}$** for Silicon (**$0.3\\text{ V}$** for Germanium).",
          "formulas": [
            {
              "label": "Mass-Action Law & Silicon Diode Forward Drop",
              "eq": "n \\cdot p = n_i^2, \\quad I_D = \\frac{V_S - V_F}{R} \\;\\;\\left(V_F \\approx 0.7\\text{ V Si},\\; 0.3\\text{ V Ge}\\right)",
              "vars": [
                [
                  "$n, p, n_i$",
                  "free electron, hole, and intrinsic carrier concentrations ($\\text{cm}^{-3}$); raising majority carriers suppresses minority carriers!"
                ],
                [
                  "$V_F$",
                  "forward barrier knee voltage ($\\approx 0.7\\text{ V}$ Silicon, $\\approx 0.3\\text{ V}$ Germanium, $\\approx 0.2\\text{–}0.3\\text{ V}$ Schottky)"
                ],
                [
                  "$I_D$",
                  "forward diode current once $V_S > V_F$ (zero when reverse-biased below breakdown)"
                ]
              ],
              "steps": [
                "Verify bias polarity first: anode more positive than cathode by at least $V_F$ = **forward biased (ON)**; otherwise **reverse biased (OFF)**.",
                "Replace a conducting silicon diode with a $0.7\\text{ V}$ voltage drop and apply Ohm's Law across the series resistor.",
                "Remember temperature behavior: semiconductors have a **negative temperature coefficient (NTC)** of resistance, and $V_F$ drops by about **$-2\\text{ mV}/^\\circ\\text{C}$** as temperature rises."
              ],
              "variations": [
                "**Depletion-region width:** Forward bias **narrows** the depletion layer (lower barrier); reverse bias **widens** it (acting like a voltage-variable capacitor—the principle of a **varactor diode**!).",
                "**Reverse saturation current ($I_S$):** Tiny leakage driven by minority carriers; roughly **doubles every $10^\\circ\\text{C}$** rise in temperature.",
                "**Ideal vs. practical diode:** Ideal diode assumes $V_F = 0\\text{ V}$ (pure short when ON, pure open when OFF); practical silicon model uses $0.7\\text{ V}$."
              ],
              "example": "A $10\\text{ V}$ DC supply feeds a forward-biased silicon diode ($V_F = 0.7\\text{ V}$) in series with a $930\\,\\Omega$ resistor. The current is $I_D = (10 - 0.7) / 930 = \\mathbf{10\\text{ mA}}$.",
              "trap": "N-type silicon is electrically **NEUTRAL**, NOT negatively charged! Every donor atom adds one free electron AND one fixed positive ion in the crystal lattice.",
              "problem": "A $10\\text{ V}$ DC source is connected in series with a forward-biased silicon diode ($V_F = 0.7\\text{ V}$) and a $930\\,\\Omega$ resistor. Find the circuit current, and state whether N-type doped silicon carries a net negative electric charge.",
              "answer": "**$I_D = 10\\text{ mA}$**; N-type silicon is electrically **neutral** (not negatively charged).",
              "walkthrough": "1. Subtract the silicon barrier drop: $V_R = 10 - 0.7 = 9.3\\text{ V}$, so $I_D = 9.3 / 930 = \\mathbf{10\\text{ mA}}$.\n2. Pentavalent donor atoms enter the silicon crystal as neutral atoms (each extra free electron is balanced by an extra proton in the donor nucleus), so doped N-type and P-type blocks remain electrically **neutral**."
            },
            {
              "label": "Half-Wave vs. Full-Wave Rectifiers, PIV & Capacitor Ripple",
              "eq": "V_{\\text{dc,HW}} = \\frac{V_m}{\\pi}, \\quad V_{\\text{dc,FW}} = \\frac{2V_m}{\\pi}, \\quad V_{r,\\text{pp}} \\approx \\frac{I_{\\text{dc}}}{f_r C}",
              "vars": [
                [
                  "$V_m = \\sqrt{2}\\,V_{\\text{rms}}$",
                  "peak AC secondary voltage (subtract $0.7\\text{ V}$ for CT or $1.4\\text{ V}$ for silicon bridge if non-ideal)"
                ],
                [
                  "$f_r$",
                  "fundamental ripple frequency ($f_r = f_{\\text{in}}$ for half-wave; **$f_r = 2 f_{\\text{in}}$** for full-wave!)"
                ],
                [
                  "$\\text{PIV}$",
                  "Peak Inverse Voltage each blocking diode must withstand ($V_m$ for HW & Bridge; **$2V_m$** for Center-Tapped FW!)"
                ]
              ],
              "steps": [
                "Convert transformer secondary RMS voltage to peak voltage: $V_m = \\sqrt{2}\\,V_{\\text{rms}}$.",
                "Identify rectifier topology: Half-wave ($V_m/\\pi$, $f_r = f$, $\\eta_{\\max} = 40.6\\%$), Center-Tapped Full-wave ($2V_m/\\pi$, $f_r = 2f$, $\\text{PIV} = 2V_m$), or Bridge Full-wave ($2V_m/\\pi$, $f_r = 2f$, $\\text{PIV} = V_m$, $\\eta_{\\max} = 81.2\\%$).",
                "For capacitor-filtered supplies, estimate peak-to-peak ripple via $V_{r,\\text{pp}} \\approx I_{\\text{dc}} / (f_r C)$."
              ],
              "variations": [
                "**Why bridge beats center-tapped:** Bridge needs no bulky center-tapped transformer and halves diode PIV rating ($V_m$ vs $2V_m$); its only penalty is **two** diode drops ($1.4\\text{ V}$) in series per half-cycle.",
                "**How ripple changes:** Doubling filter capacitance $C$ or switching from half-wave ($60\\text{ Hz}$) to full-wave ($120\\text{ Hz}$) cuts peak-to-peak ripple in **half**; heavier load current $I_{\\text{dc}}$ increases ripple."
              ],
              "example": "A $60\\text{ Hz}$, $20\\text{ V}_{\\text{rms}}$ secondary feeds an ideal full-wave bridge rectifier: $V_m = 20\\sqrt{2} \\approx 28.28\\text{ V}$, $V_{\\text{dc}} = 2(28.28)/\\pi \\approx \\mathbf{18.01\\text{ V}}$, ripple frequency is **$120\\text{ Hz}$**, and each diode needs $\\text{PIV} \\ge \\mathbf{28.28\\text{ V}}$.",
              "trap": "Always convert **RMS to peak ($\\times\\sqrt{2}$)** before plugging into $V_m/\\pi$ or $2V_m/\\pi$, and remember **center-tapped** full-wave diodes face **$\\text{PIV} = 2V_m$**, not $V_m$!",
              "problem": "A $60\\text{ Hz}$ transformer with a $20\\text{ V}_{\\text{rms}}$ secondary feeds an ideal single-phase **full-wave bridge** rectifier with a purely resistive load. Find the average DC output voltage $V_{\\text{dc}}$, ripple frequency $f_r$, and required diode PIV.",
              "answer": "**$V_{\\text{dc}} = 18.01\\text{ V}$**, **$f_r = 120\\text{ Hz}$**, **$\\text{PIV} = 28.28\\text{ V}$**.",
              "walkthrough": "1. Peak secondary voltage: $V_m = 20\\sqrt{2} \\approx 28.28\\text{ V}$.\n2. Average DC voltage: $V_{\\text{dc}} = \\frac{2V_m}{\\pi} = \\frac{2(28.284)}{\\pi} \\approx \\mathbf{18.01\\text{ V}}$.\n3. Full-wave rectification flips negative half-cycles, doubling ripple frequency to **$120\\text{ Hz}$**; bridge PIV equals **$V_m = 28.28\\text{ V}$**."
            },
            {
              "label": "Zener Shunt Voltage Regulator & Failure Boundaries",
              "eq": "I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L, \\quad I_{Z,\\min} \\le I_Z \\le I_{Z,\\max} = \\frac{P_{Z,\\max}}{V_Z}",
              "vars": [
                [
                  "$V_Z$",
                  "regulated Zener breakdown voltage held across the parallel load $R_L$"
                ],
                [
                  "$I_S, I_L, I_Z$",
                  "total series current through $R_S$, load current $V_Z / R_L$, and Zener shunt current $I_S - I_L$"
                ],
                [
                  "$I_{Z,\\min}, I_{Z,\\max}$",
                  "knee current (minimum to stay in breakdown) and thermal limit $P_{Z,\\max} / V_Z$"
                ]
              ],
              "steps": [
                "**First verify the Zener is ON!** Temporarily remove the Zener and compute unloaded voltage divider $V_{\\text{Th}} = V_{\\text{in}} \\frac{R_L}{R_S + R_L}$. If $V_{\\text{Th}} < V_Z$, the Zener is **OFF** and does not regulate!",
                "If $V_{\\text{Th}} \\ge V_Z$, fix $V_{\\text{out}} = V_Z$, find $I_S = (V_{\\text{in}} - V_Z)/R_S$, $I_L = V_Z/R_L$, and $I_Z = I_S - I_L$.",
                "Check both boundaries: $I_Z \\ge I_{Z,\\min}$ (regulation preserved) and $P_Z = V_Z I_Z \\le P_{Z,\\max}$ (safe thermal dissipation)."
              ],
              "variations": [
                "**When Zener burns out (worst-case power):** Occurs at **maximum $V_{\\text{in}}$ AND minimum load current** (lightest load / open-circuit $I_L = 0$), because all of $I_S$ dumps straight into the Zener!",
                "**When Zener drops out of regulation:** Occurs at **minimum $V_{\\text{in}}$ AND maximum load current** (smallest $R_L$), which steals current until $I_Z < I_{Z,\\min}$ and $V_{\\text{out}}$ sags below $V_Z$."
              ],
              "example": "With $V_{\\text{in}} = 18\\text{ V}$, $V_Z = 10\\text{ V}$, $R_S = 200\\,\\Omega$, and $R_L = 500\\,\\Omega$: unloaded divider $18(500/700) = 12.86\\text{ V} > 10\\text{ V}$ (Zener ON!). Then $I_S = (18-10)/200 = 40\\text{ mA}$, $I_L = 10/500 = 20\\text{ mA}$, $I_Z = \\mathbf{20\\text{ mA}}$, and $P_Z = 10(0.02) = \\mathbf{0.20\\text{ W}}$.",
              "trap": "Never assume a Zener is regulating without checking $V_{\\text{Th}} \\ge V_Z$ first! If $R_L$ is too small (too heavy a load), the Zener turns OFF and the output voltage simply follows the plain $R_S\\text{–}R_L$ divider.",
              "problem": "A shunt regulator uses $V_{\\text{in}} = 18\\text{ V}$, $R_S = 200\\,\\Omega$, a $10\\text{ V}$ Zener diode, and a $500\\,\\Omega$ load resistor. Find $I_S$, $I_L$, $I_Z$, and Zener power dissipation $P_Z$—and identify which load condition stresses Zener power the most.",
              "answer": "**$I_S = 40\\text{ mA}$**, **$I_L = 20\\text{ mA}$**, **$I_Z = 20\\text{ mA}$**, **$P_Z = 0.20\\text{ W}$**; worst-case Zener heat occurs at **no-load (open $R_L$)** and maximum $V_{\\text{in}}$.",
              "walkthrough": "1. Open-Zener check: $V_{\\text{Th}} = 18 \\times \\frac{500}{200+500} = 12.86\\text{ V} > 10\\text{ V}$ (Zener conducts).\n2. $I_S = (18 - 10)/200 = 40\\text{ mA}$; $I_L = 10/500 = 20\\text{ mA}$; $I_Z = 40 - 20 = \\mathbf{20\\text{ mA}}$.\n3. $P_Z = V_Z I_Z = 10(0.020) = \\mathbf{0.20\\text{ W}}$. Disconnecting the load sends the full $40\\text{ mA}$ into the Zener ($0.40\\text{ W}$)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Special-Purpose Diodes (Operating Bias & Board Exam Roles)",
          "headers": [
            "Diode Type",
            "Normal Bias",
            "Key Physical Trait & Application"
          ],
          "rows": [
            [
              "**Zener Diode**",
              "**Reverse** breakdown",
              "Maintains nearly constant voltage $V_Z$ across wide current swings; shunt voltage regulators & reference clamps."
            ],
            [
              "**Schottky Diode**",
              "Forward",
              "Metal-to-N-semiconductor junction; **low $V_F$ ($0.2\\text{–}0.3\\text{ V}$)** and zero minority-carrier storage $\\implies$ ultra-fast SMPS rectifiers."
            ],
            [
              "**Varactor (Varicap)**",
              "**Reverse**",
              "Depletion width widens with reverse voltage ($C_j \\propto 1/V_R^n$); voltage-controlled capacitor for FM/AM RF tuning & VCOs."
            ],
            [
              "**Tunnel (Esaki)**",
              "Small forward",
              "Heavily doped junction exhibits **negative differential resistance** ($dI/dV < 0$) via quantum tunneling; microwave oscillators."
            ],
            [
              "**LED**",
              "Forward",
              "Direct-bandgap compound (GaAs, GaN) emits photons on carrier recombination; color set by bandgap energy $E_g = hf$."
            ],
            [
              "**Photodiode / Solar**",
              "**Reverse** (sensor) / 0 bias (PV)",
              "Incident photons generate reverse photocurrent linearly proportional to light intensity; fiber-optic receivers & solar cells."
            ]
          ],
          "problem": "Which special-purpose diode operates in **reverse bias** as an electronic tuning capacitor in radio receivers, versus which diode uses a **metal-semiconductor junction** for ultra-fast, low-drop SMPS switching?",
          "answer": "**Varactor (varicap) diode** for electronic RF tuning; **Schottky diode** for fast, low-drop metal-semiconductor switching.",
          "walkthrough": "Increasing reverse voltage across a **varactor** widens its depletion region and lowers junction capacitance electronically. A **Schottky** barrier diode conducts via majority carriers only (metal-to-N silicon), eliminating minority-carrier recovery delay and cutting $V_F$ to $\\approx 0.25\\text{ V}$."
        }
      ]
    },
    {
      "id": "elec-bjt-mosfet-opamp",
      "heading": "2. BJTs, MOSFETs, Amplifiers & Operational Amplifiers",
      "lead": "Transistors amplify weak signals or switch power cleanly, while negative-feedback op-amps let two simple resistors set exact gain regardless of internal transistor quirks.",
      "blocks": [
        {
          "type": "concept",
          "title": "BJT, FET & Ideal Op-Amp Analysis Rules",
          "body": "Compare the two great transistor families side by side: a **BJT** is a **current-controlled bipolar** device (uses both electrons and holes; base current $I_B$ controls $I_C$), whereas a **JFET / MOSFET** is a **voltage-controlled unipolar** device (gate voltage $V_{GS}$ modulates a single-carrier channel with virtually zero gate current!).",
          "formulas": [
            {
              "label": "BJT Current Gains ($\\beta, \\alpha$) & Operating Regions",
              "eq": "I_E = I_B + I_C, \\quad I_C = \\beta I_B, \\quad \\alpha = \\frac{I_C}{I_E} = \\frac{\\beta}{\\beta + 1}, \\quad \\beta = \\frac{\\alpha}{1 - \\alpha}",
              "vars": [
                [
                  "$\\beta$ ($h_{FE}$)",
                  "common-emitter DC current gain (typically $50\\text{–}300$)"
                ],
                [
                  "$\\alpha$",
                  "common-base DC current gain (always slightly less than $1$, e.g., $0.98\\text{–}0.995$)"
                ],
                [
                  "$I_E, I_C, I_B$",
                  "emitter (largest), collector, and base (smallest) terminal currents"
                ]
              ],
              "steps": [
                "Check BJT region: **Cutoff** (BE & CB both reverse $\\to$ OFF switch); **Active** (BE forward, CB reverse $\\to$ linear amplifier, $I_C = \\beta I_B$); **Saturation** (BE & CB both forward $\\to$ ON switch, $V_{CE,\\text{sat}} \\approx 0.2\\text{ V}$, and $I_C < \\beta I_B$!).",
                "Match amplifier topology: **CE** (high $A_v$, high $A_i$, **$180^\\circ$ phase inversion**); **CC / Emitter Follower** ($A_v \\approx 1$, $0^\\circ$, high $Z_{\\text{in}}$, low $Z_{\\text{out}}$ impedance buffer); **CB** ($A_i < 1$, $0^\\circ$, low $Z_{\\text{in}}$, wide RF bandwidth)."
              ],
              "variations": [
                "**Thermal runaway in BJTs:** Higher temperature raises $I_C$, which heats the BJT further. Voltage-divider bias with an emitter resistor $R_E$ provides negative DC feedback to stabilize the Q-point.",
                "**Checking saturation:** Compute $I_{C,\\text{sat}} = (V_{CC} - 0.2)/R_C$. If $\\beta I_B > I_{C,\\text{sat}}$, the transistor is **saturated**—stop using $I_C = \\beta I_B$!"
              ],
              "example": "An NPN transistor in the active region has $\\beta = 99$ and $I_B = 40\\,\\mu\\text{A}$: $I_C = 99(40\\,\\mu\\text{A}) = \\mathbf{3.96\\text{ mA}}$, $I_E = 3.96 + 0.04 = \\mathbf{4.00\\text{ mA}}$, and $\\alpha = 99/100 = \\mathbf{0.99}$.",
              "trap": "In **saturation**, $I_C = \\beta I_B$ is NO LONGER TRUE—collector current is capped by the external collector resistor and supply ($I_{C,\\text{sat}} < \\beta I_B$)!",
              "problem": "An active-region silicon BJT has $\\beta = 99$ and base current $I_B = 40\\,\\mu\\text{A}$. Calculate $I_C$, $I_E$, and $\\alpha$—and state which single-stage BJT amplifier provides **high input impedance, low output impedance, and $0^\\circ$ phase shift**.",
              "answer": "**$I_C = 3.96\\text{ mA}$**, **$I_E = 4.00\\text{ mA}$**, **$\\alpha = 0.99$**; **Common-Collector (Emitter Follower)**.",
              "walkthrough": "1. $I_C = \\beta I_B = 99(40\\,\\mu\\text{A}) = 3.96\\text{ mA}$; $I_E = I_B + I_C = 4.00\\text{ mA}$; $\\alpha = \\beta / (\\beta + 1) = 99/100 = 0.99$.\n2. Only the **Common-Collector (Emitter Follower)** acts as a unity-voltage-gain ($A_v \\approx 1$), non-inverting impedance buffer."
            },
            {
              "label": "JFET Shockley Equation & Enhancement MOSFET Saturation",
              "eq": "I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2 \\;(\\text{JFET}), \\quad I_D = k(V_{GS} - V_{\\text{th}})^2 \\;(\\text{e-MOSFET sat.})",
              "vars": [
                [
                  "$I_{DSS}, V_P$",
                  "JFET maximum drain current at $V_{GS} = 0$ and pinch-off voltage (negative for N-channel)"
                ],
                [
                  "$V_{\\text{th}}$",
                  "enhancement MOSFET threshold voltage needed to induce a conducting channel"
                ],
                [
                  "$I_G \\approx 0$",
                  "gate draws virtually zero DC current (insulated $\\text{SiO}_2$ gate on MOSFET; reverse-biased junction on JFET)"
                ]
              ],
              "steps": [
                "For an N-channel JFET, $V_{GS}$ is negative (between $0$ and $V_P$); substitute the ratio $V_{GS}/V_P$ (positive fraction!) into $(1 - V_{GS}/V_P)^2$.",
                "For an N-channel enhancement MOSFET, verify $V_{GS} > V_{\\text{th}}$ (else cutoff, $I_D = 0$), and check $V_{DS} \\ge V_{GS} - V_{\\text{th}}$ for the constant-current (saturation/pinch-off) amplifier region."
              ],
              "variations": [
                "**Naming inversion trap (BJT vs. MOSFET):** In a **BJT**, saturation = closed ON switch (low $V_{CE}$) and active = amplifier. In a **MOSFET**, **saturation** = constant-current **amplifier** region, while **triode/ohmic** = closed ON switch!",
                "**Why power MOSFETs parallel easily:** MOSFET $R_{DS(\\text{on})}$ has a **positive temperature coefficient (PTC)**—if one MOSFET gets hotter, its resistance rises and pushes current to cooler neighbors (preventing thermal runaway)."
              ],
              "example": "An N-channel JFET with $I_{DSS} = 12\\text{ mA}$ and $V_P = -4\\text{ V}$ biased at $V_{GS} = -2\\text{ V}$ conducts $I_D = 12\\left(1 - \\frac{-2}{-4}\\right)^2 = 12(0.5)^2 = \\mathbf{3.0\\text{ mA}}$.",
              "trap": "A **JFET** is normally ON at $V_{GS} = 0$ (depletion-only), whereas an **enhancement MOSFET** is normally OFF at $V_{GS} = 0$ and needs $V_{GS} > V_{\\text{th}}$ to turn ON!",
              "problem": "An N-channel JFET has $I_{DSS} = 12\\text{ mA}$ and pinch-off voltage $V_P = -4\\text{ V}$. Find drain current $I_D$ at $V_{GS} = -2\\text{ V}$, and state which MOSFET operating region corresponds to a **linear amplifier** versus a **closed switch**.",
              "answer": "**$I_D = 3.0\\text{ mA}$**; MOSFET **saturation** = amplifier, MOSFET **triode (ohmic)** = closed switch.",
              "walkthrough": "1. Shockley's equation: $I_D = 12\\text{ mA}\\left(1 - \\frac{-2}{-4}\\right)^2 = 12(0.25) = \\mathbf{3.0\\text{ mA}}$.\n2. Unlike BJTs, a MOSFET amplifies in its **saturation** (pinch-off) region and acts as a low-$R_{DS(\\text{on})}$ switch in its **triode (ohmic)** region."
            },
            {
              "label": "Ideal Op-Amp Closed-Loop Gains, GBW, Slew Rate & CMRR",
              "eq": "A_{v,\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}}, \\quad A_{v,\\text{non}} = 1 + \\frac{R_f}{R_1}, \\quad \\text{GBW} = |A_v|\\,f_c, \\quad \\text{SR} = 2\\pi f_{\\max} V_p",
              "vars": [
                [
                  "$R_f, R_{\\text{in}}, R_1$",
                  "feedback resistor and input/ground resistors setting exact closed-loop gain"
                ],
                [
                  "$\\text{GBW}$",
                  "Gain-Bandwidth Product (constant for internally compensated op-amps: raising gain lowers bandwidth proportionally!)"
                ],
                [
                  "$\\text{SR}$",
                  "Slew Rate ($\\text{V}/\\mu\\text{s}$): max output rate of change before sine waves distort into triangles"
                ],
                [
                  "$\\text{CMRR}_{\\text{dB}}$",
                  "Common-Mode Rejection Ratio $= 20\\log_{10}(|A_d|/|A_{cm}|)$ (measures ability to reject shared noise)"
                ]
              ],
              "steps": [
                "Confirm **negative feedback** (output wired back to the inverting `−` terminal). Only then apply the two ideal golden rules: **$I_+ = I_- = 0$** and **virtual short ($v_+ = v_-$)**.",
                "If feedback goes to the `+` terminal (positive feedback) or no feedback exists, the op-amp is a **comparator / Schmitt trigger** whose output slams to $\\pm V_{\\text{sat}}$—NEVER assume $v_+ = v_-$!",
                "Check output saturation: an ideal linear answer like $18\\text{ V}$ clips near $\\pm 14\\text{ V}$ if the op-amp runs on $\\pm 15\\text{ V}$ rails."
              ],
              "variations": [
                "**Voltage follower (buffer):** Wire output directly to `−` ($R_f = 0$, $R_1 = \\infty$): $A_v = +1$, ultra-high $Z_{\\text{in}}$, near-zero $Z_{\\text{out}}$.",
                "**Inverting input impedance trap:** Non-inverting amp has huge $Z_{\\text{in}}$ (M$\\Omega$–T$\\Omega$), whereas an inverting amp's input impedance is simply **$R_{\\text{in}}$** because the `−` node sits at **virtual ground** ($0\\text{ V}$)!"
              ],
              "example": "A non-inverting op-amp with $R_1 = 2\\text{ k}\\Omega$, $R_f = 18\\text{ k}\\Omega$, and $\\text{GBW} = 1\\text{ MHz}$ has closed-loop gain $A_v = 1 + 18/2 = \\mathbf{10}$ and $-3\\text{ dB}$ bandwidth $f_c = 1\\text{ MHz} / 10 = \\mathbf{100\\text{ kHz}}$.",
              "trap": "Never use virtual short ($v_+ = v_-$) when the op-amp is in **open loop**, **positive feedback**, or **saturated at the supply rails**!",
              "problem": "A non-inverting op-amp uses $R_1 = 2\\text{ k}\\Omega$ and $R_f = 18\\text{ k}\\Omega$, with unity-gain bandwidth $\\text{GBW} = 1\\text{ MHz}$. Find its closed-loop voltage gain $A_v$ and $-3\\text{ dB}$ bandwidth $f_c$.",
              "answer": "**$A_v = +10$** and **$f_c = 100\\text{ kHz}$**.",
              "walkthrough": "1. Non-inverting gain: $A_v = 1 + R_f / R_1 = 1 + 18/2 = \\mathbf{+10}$.\n2. Constant GBW trades gain for bandwidth directly: $f_c = \\text{GBW} / A_v = 1\\text{ MHz} / 10 = \\mathbf{100\\text{ kHz}}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Power Amplifier Classes (A, B, AB, C) & Sine-Wave Oscillators",
          "headers": [
            "Class / Circuit",
            "Conduction / Feedback",
            "Max Efficiency & Key Tradeoff"
          ],
          "rows": [
            [
              "**Class A**",
              "$360^\\circ$ (full cycle)",
              "$25\\%$ (RC-coupled) / **$50\\%$** (transformer-coupled); lowest distortion, high standby heat."
            ],
            [
              "**Class B** (Push-Pull)",
              "$180^\\circ$ per transistor",
              "**$78.5\\%$** ($\\pi/4$); zero idle power, suffers **crossover distortion** near $0\\text{ V}$."
            ],
            [
              "**Class AB**",
              "Slightly $> 180^\\circ$",
              "Between $50\\%$ and $78.5\\%$; tiny trickle bias eliminates Class B crossover distortion (standard audio amp)."
            ],
            [
              "**Class C**",
              "$< 180^\\circ$ (narrow pulse)",
              "**$> 85\\text{–}90\\%$**; requires an LC tuned tank circuit to restore sine wave $\\implies$ RF transmitters only!"
            ],
            [
              "**Barkhausen Criterion**",
              "Oscillator condition",
              "Sustained oscillation requires loop gain **$|A\\beta| = 1$** AND total loop phase shift **$0^\\circ$ (or $360^\\circ$)**."
            ],
            [
              "**Hartley / Colpitts / Crystal**",
              "LC & Piezo oscillators",
              "**Hartley** = tapped inductor ($L_1, L_2$); **Colpitts** = tapped capacitor ($C_1, C_2$); **Wien Bridge** = audio RC; **Crystal** = highest frequency stability (high $Q$)."
            ]
          ],
          "problem": "Compare **Class B** and **Class AB** push-pull amplifiers on crossover distortion and efficiency, and state the **Barkhausen criterion** plus how **Hartley** differs from **Colpitts** oscillators.",
          "answer": "**Class B** hits $78.5\\%$ efficiency but has **crossover distortion**; **Class AB** adds small bias to remove crossover distortion. **Barkhausen**: $|A\\beta| = 1$ and $0^\\circ$ phase shift; **Hartley** uses a **tapped inductor**, **Colpitts** uses a **tapped capacitor**.",
          "walkthrough": "Class B transistors stay OFF across the $\\pm 0.7\\text{ V}$ deadband, creating crossover distortion; biasing slightly into conduction creates Class AB. In RF oscillators, **H**artley uses a split/tapped inductor (coil), while **C**olpitts uses a split **C**apacitor divider."
        }
      ]
    },
    {
      "id": "ind-elec-power",
      "heading": "3. Industrial & Power Electronics: Thyristors, Converters & Drives",
      "lead": "Power electronics replaces wasteful rheostats with rapid semiconductor switches—controlling kilowatts of motor speed, lighting, and DC power with minimal heat loss.",
      "blocks": [
        {
          "type": "concept",
          "title": "Controlled Rectifiers (SCRs), DC Choppers & PWM Inverters",
          "body": "An **SCR (Silicon Controlled Rectifier)** is a 4-layer (`PNPN`) latched switch: once forward-biased and fired by a brief gate pulse, it locks ON (**latches**) and ignores the gate until anode current drops below its **holding current ($I_H$)**.",
          "formulas": [
            {
              "label": "Single-Phase Full-Wave SCR Phase Control ($\\alpha$)",
              "eq": "V_{\\text{dc}} = \\frac{V_m}{\\pi}(1 + \\cos\\alpha) \\;(\\text{R load}), \\quad V_{\\text{dc}} = \\frac{2V_m}{\\pi}\\cos\\alpha \\;(\\text{continuous L load})",
              "vars": [
                [
                  "$\\alpha$",
                  "**firing (delay) angle** measured from AC zero crossing ($0^\\circ$ = full ON like diode bridge; $180^\\circ$ = OFF)"
                ],
                [
                  "$V_m = \\sqrt{2}\\,V_{\\text{rms}}$",
                  "peak AC supply voltage"
                ],
                [
                  "$I_L > I_H$",
                  "**Latching current ($I_L$)** needed during turn-on always exceeds **Holding current ($I_H$)** needed to stay ON"
                ]
              ],
              "steps": [
                "Check the load type carefully: a **purely resistive** load (or an inductive load with a **freewheeling diode**) turns off at $180^\\circ$, using $\\frac{V_m}{\\pi}(1 + \\cos\\alpha)$.",
                "A **highly inductive** load with **no freewheeling diode** forces continuous conduction past $180^\\circ$ into the negative voltage half-cycle, using $\\frac{2V_m}{\\pi}\\cos\\alpha$ (note: for $\\alpha > 90^\\circ$, $V_{\\text{dc}}$ becomes **negative** = regenerative **inverter** mode returning energy to the AC grid!).",
                "Remember **half-wave** controlled rectifier with R load is half of full-wave: $V_{\\text{dc,HW}} = \\frac{V_m}{2\\pi}(1 + \\cos\\alpha)$."
              ],
              "variations": [
                "**Role of the freewheeling diode:** Connected anti-parallel across an inductive load, it gives stored magnetic energy ($\\frac{1}{2}LI^2$) a safe circulating loop when the SCR blocks—preventing destructive $L\\,di/dt$ spikes and keeping output voltage non-negative.",
                "**Natural vs. Forced commutation:** AC lines reverse every half-cycle, turning SCRs off automatically (**natural/line commutation**); DC choppers need auxiliary turn-off circuits (**forced commutation**) or self-commutated switches (IGBT/MOSFET/GTO)."
              ],
              "example": "A single-phase full-wave SCR bridge feeds a purely resistive heater from $V_m = 311\\text{ V}$ at firing angle $\\alpha = 60^\\circ$: $V_{\\text{dc}} = \\frac{311}{\\pi}(1 + \\cos 60^\\circ) = \\frac{311}{\\pi}(1.5) \\approx \\mathbf{148.5\\text{ V}}$.",
              "trap": "Once an SCR is latched ON, making the gate voltage zero or negative does **NOT** turn it OFF! Only dropping anode current below $I_H$ (commutation) turns a standard SCR off.",
              "problem": "A single-phase full-wave SCR bridge drives a resistive load from an AC source with peak voltage $V_m = 311\\text{ V}$ at firing angle $\\alpha = 60^\\circ$. Compute the average DC output voltage $V_{\\text{dc}}$, and state what happens if the gate trigger signal is removed immediately after turn-on.",
              "answer": "**$V_{\\text{dc}} = 148.5\\text{ V}$**; the SCR **stays latched ON** until AC zero crossing drops anode current below $I_H$.",
              "walkthrough": "1. Resistive full-wave formula: $V_{\\text{dc}} = \\frac{V_m}{\\pi}(1 + \\cos\\alpha) = \\frac{311}{\\pi}(1 + 0.5) \\approx \\mathbf{148.5\\text{ V}}$.\n2. Because the SCR has internal regenerative PNPN feedback, removing the gate pulse does not turn it off once $I_A > I_L$."
            },
            {
              "label": "DC-DC Converters (Buck, Boost, Buck-Boost) & VFD $V/f$ Control",
              "eq": "V_{o,\\text{buck}} = D\\,V_{\\text{in}}, \\quad V_{o,\\text{boost}} = \\frac{V_{\\text{in}}}{1 - D}, \\quad |V_{o,\\text{buck-boost}}| = \\frac{D}{1 - D}\\,V_{\\text{in}}",
              "vars": [
                [
                  "$D = t_{\\text{on}} / T$",
                  "**duty cycle** ($0 < D < 1$), adjusted via Pulse-Width Modulation (PWM)"
                ],
                [
                  "$V_{\\text{in}}, V_o$",
                  "input DC bus voltage and average filtered output DC voltage (continuous conduction mode)"
                ],
                [
                  "$V / f = \\text{const}$",
                  "Variable-Frequency Drive (VFD) inverter rule keeping induction motor air-gap flux and rated torque constant"
                ]
              ],
              "steps": [
                "Match converter type to voltage direction: **Buck** (step-down, $V_o < V_{\\text{in}}$), **Boost** (step-up, $V_o > V_{\\text{in}}$), **Buck-Boost** (step up or down with **inverted polarity**).",
                "Solve for $V_o$ or rearrange for duty cycle $D$ (e.g., for Boost, $D = 1 - V_{\\text{in}}/V_o$).",
                "For an ideal lossless converter, power balances: $V_{\\text{in}} I_{\\text{in}} = V_o I_o$ (stepping voltage UP steps average current DOWN!)."
              ],
              "variations": [
                "**Four converter families:** **Rectifier** (AC $\\to$ DC), **Inverter** (DC $\\to$ AC), **Chopper / DC-DC** (DC $\\to$ DC), **Cycloconverter / AC Voltage Controller** (AC $\\to$ AC).",
                "**Boost limit:** Never run a real boost converter near $D \\to 1$—winding resistance drops output voltage dramatically and peak switch current explodes!"
              ],
              "example": "A lossless **Buck** converter stepping down $48\\text{ V}$ at $D = 0.25$ outputs $48(0.25) = \\mathbf{12\\text{ V}}$. A **Boost** converter stepping up $12\\text{ V}$ at $D = 0.60$ outputs $12 / (1 - 0.60) = \\mathbf{30\\text{ V}}$.",
              "trap": "Do not swap **Rectifier** (AC to DC) with **Inverter** (DC to AC), or forget that **Buck-Boost** outputs an **inverted (negative)** voltage relative to common ground!",
              "problem": "An ideal **Buck** chopper runs from $48\\text{ V}$ at duty cycle $D = 0.25$, while an ideal **Boost** chopper runs from $12\\text{ V}$ at $D = 0.60$. Find both output voltages, and state why a VFD inverter holds **$V/f$ constant** below base speed.",
              "answer": "Buck **$V_o = 12\\text{ V}$**; Boost **$V_o = 30\\text{ V}$**; holding **$V/f$ constant** keeps motor magnetic flux constant (avoiding core saturation or torque loss).",
              "walkthrough": "1. Buck: $V_o = D V_{\\text{in}} = 0.25(48) = \\mathbf{12\\text{ V}}$.\n2. Boost: $V_o = V_{\\text{in}}/(1 - D) = 12 / 0.40 = \\mathbf{30\\text{ V}}$.\n3. Since stator flux $\\Phi \\propto E/f \\approx V/f$, lowering frequency without proportionally lowering voltage saturates the motor core and overheats windings."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Power Semiconductor Device Selector (Industrial Electronics Tiebreaker)",
          "headers": [
            "Device",
            "Control & Conduction",
            "Turn-Off & Typical Role"
          ],
          "rows": [
            [
              "**SCR (Thyristor)**",
              "Current-pulse gate; **unidirectional** DC/AC",
              "Latches ON; turns OFF only via **commutation** ($I_A < I_H$). High-MW HVDC, heavy controlled rectifiers."
            ],
            [
              "**TRIAC**",
              "Gate pulse; **bidirectional** (both AC halves)",
              "Equivalent to two anti-parallel SCRs; light dimmers, AC fan speed controls, small heaters (low/medium power)."
            ],
            [
              "**DIAC**",
              "**No gate**; bidirectional breakover diode",
              "Symmetric breakover ($\\approx 30\\text{ V}$); fires TRIACs cleanly on both AC half-cycles."
            ],
            [
              "**GTO**",
              "Current pulse turn-ON **and** negative pulse turn-OFF",
              "Gate Turn-Off thyristor; high-power traction/inverters without forced-commutation capacitors."
            ],
            [
              "**Power MOSFET**",
              "**Voltage-driven** insulated gate; unipolar",
              "Fully gate-controlled ON/OFF; **fastest** ($100\\text{ kHz}\\text{–MHz}$); low/medium voltage SMPS & DC-DC choppers."
            ],
            [
              "**IGBT**",
              "**Voltage-driven** MOS gate + BJT power path",
              "Fully gate-controlled ON/OFF; combines **MOSFET easy drive** + **BJT low drop at high V/I**; #1 choice for **VFDs, EVs & solar inverters** ($1\\text{–}50\\text{ kHz}$)."
            ]
          ],
          "problem": "Why is the **IGBT** preferred over both **Power MOSFETs** and **SCRs** in medium-to-high-power Variable Frequency Drives (VFDs), and what pairs with a **TRIAC** to trigger AC dimmers symmetrically?",
          "answer": "**IGBT** combines easy voltage-controlled switching (MOSFET gate, full gate turn-off unlike SCR) with low conduction loss at high voltage/current (BJT output). A **DIAC** triggers a **TRIAC** symmetrically.",
          "walkthrough": "At $480\\text{ V}$–$1{,}200\\text{ V}$ and tens/hundreds of amps, silicon MOSFET $R_{DS(\\text{on})}$ losses grow huge while SCRs cannot turn off via the gate for PWM; the **IGBT** hits the sweet spot. A **DIAC** has no gate and breaks over symmetrically in both polarities to deliver sharp trigger pulses to a **TRIAC**."
        }
      ]
    },
    {
      "id": "comms-analog-mod",
      "heading": "4. Electronic Communications: Decibels, Noise, AM & FM",
      "lead": "Sending voice or data across miles of air or cable requires boosting weak signals above thermal noise and shifting baseband audio onto high-frequency RF carriers.",
      "blocks": [
        {
          "type": "concept",
          "title": "Decibels, Thermal Noise, AM Modulation & FM Carson Bandwidth",
          "body": "Modulation impresses a low-frequency message ($f_m$) onto a high-frequency carrier ($f_c$) so antennas stay practical in size (recall $L = \\lambda/2$!) and multiple stations share the spectrum without colliding.",
          "formulas": [
            {
              "label": "Decibels (dB, dBm, dBW), Thermal Noise & Friis Noise Figure",
              "eq": "G_{\\text{dB}} = 10\\log_{10}\\frac{P_2}{P_1} = 20\\log_{10}\\frac{V_2}{V_1}, \\quad P_{\\text{dBm}} = 10\\log_{10}\\frac{P}{1\\text{ mW}}, \\quad N = k T B",
              "vars": [
                [
                  "$P_{\\text{dBm}}, P_{\\text{dBW}}$",
                  "absolute power referenced to **$1\\text{ mW}$** (`dBm`) or **$1\\text{ W}$** (`dBW`); note **$P_{\\text{dBm}} = P_{\\text{dBW}} + 30$**"
                ],
                [
                  "$k, T, B$",
                  "Boltzmann's constant $1.38 \\times 10^{-23}\\text{ J/K}$, absolute temperature (K), and noise bandwidth (Hz)"
                ],
                [
                  "$F_{\\text{tot}}$ (Friis)",
                  "$F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2} + \\cdots$ — the **first stage (LNA)** dominates total receiver noise!"
                ]
              ],
              "steps": [
                "Use **$10\\log_{10}$** for **power** ratios and **$20\\log_{10}$** for **voltage or current** ratios (across equal impedances!).",
                "Chain gains and cable losses by simple **addition/subtraction** in dB (`+3 dB` $\\approx 2\\times$ power, `+10 dB` $= 10\\times$ power, `-3 dB` $\\approx 0.5\\times$ power).",
                "For Friis cascade noise factor $F$, always convert every stage's dB gain and noise figure back to **linear ratios** before plugging in!"
              ],
              "variations": [
                "**Quick power anchors:** `0 dBm = 1 mW`, `10 dBm = 10 mW`, `20 dBm = 100 mW`, `30 dBm = 1 W = 0 dBW`.",
                "**Why LNA sits right at the antenna:** Because $F_2 - 1$ is divided by first-stage gain $G_1$, putting a high-gain, low-noise amplifier (**LNA**) ahead of a lossy cable keeps total system Noise Figure low!"
              ],
              "example": "A $50\\text{ mW}$ transmitter outputs $10\\log_{10}(50) \\approx \\mathbf{17.0\\text{ dBm}}$. Passing through a $7\\text{ dB}$ lossy coax drops it to $17.0 - 7.0 = \\mathbf{10.0\\text{ dBm}} = \\mathbf{10\\text{ mW}}$.",
              "trap": "NEVER add two absolute power levels like `10 dBm + 10 dBm = 20 dBm`! Adding two equal $10\\text{ mW}$ signals gives $20\\text{ mW} = \\mathbf{13\\text{ dBm}}$ (`+3 dB`), NOT $100\\text{ mW}$ (`20 dBm`)!",
              "problem": "A wireless transceiver outputs $50\\text{ mW}$ into a coaxial cable with $7\\text{ dB}$ attenuation. Find the output power in **dBm** and **mW**, and explain why the **first stage** of a receiver dominates cascaded Noise Figure.",
              "answer": "**$10.0\\text{ dBm}$ ($10\\text{ mW}$)**; by **Friis's formula**, later-stage noise is divided by the cumulative gain of earlier stages ($G_1$), so stage 1 ($F_1$) dominates.",
              "walkthrough": "1. Input power: $10\\log_{10}(50\\text{ mW}/1\\text{ mW}) = 16.99\\text{ dBm}$.\n2. Subtract $7\\text{ dB}$ cable loss: $16.99 - 7.0 = 9.99\\text{ dBm} \\implies 10^{9.99/10} \\approx \\mathbf{10\\text{ mW}}$.\n3. In $F_{\\text{tot}} = F_1 + (F_2 - 1)/G_1 + \\cdots$, a high-gain, low-noise LNA at stage 1 suppresses downstream noise."
            },
            {
              "label": "Amplitude Modulation (AM): Index, Sideband Power & SSB",
              "eq": "m = \\frac{V_{\\max} - V_{\\min}}{V_{\\max} + V_{\\min}}, \\quad P_t = P_c\\left(1 + \\frac{m^2}{2}\\right), \\quad \\text{BW}_{\\text{AM}} = 2 f_{m,\\max}",
              "vars": [
                [
                  "$m$",
                  "AM modulation index ($0 \\le m \\le 1$; **$m > 1$** = overmodulation causing envelope distortion & adjacent splatter!)"
                ],
                [
                  "$P_c, P_t$",
                  "unmodulated carrier power and total transmitted AM power (total sidebands $= P_c m^2 / 2$, each sideband $= P_c m^2 / 4$)"
                ],
                [
                  "$f_c \\pm f_m$",
                  "Upper Sideband ($\\text{USB} = f_c + f_m$) and Lower Sideband ($\\text{LSB} = f_c - f_m$)"
                ]
              ],
              "steps": [
                "Find $m$ from envelope peaks $(V_{\\max} - V_{\\min})/(V_{\\max} + V_{\\min})$ or voltage ratio $V_m / V_c$.",
                "Compute total power $P_t = P_c(1 + m^2/2)$ (or current $I_t = I_c\\sqrt{1 + m^2/2}$).",
                "For bandwidth, multiply the **highest** modulating audio frequency by $2$ (for standard DSB-FC AM) or $1$ (for SSB)."
              ],
              "variations": [
                "**100% AM power efficiency ($m = 1$):** $P_t = 1.5 P_c$, meaning **$2/3$ ($66.7\\%$)** of total power sits uselessly in the carrier and only **$1/3$ ($33.3\\%$)** carries information in the two sidebands!",
                "**SSB-SC advantage:** Suppressing the carrier AND one redundant sideband cuts required bandwidth in **half** ($\\text{BW} = f_{m,\\max}$) and saves **$83.3\\%$** of transmitted power at $m = 1$ (since 1 sideband is $1/6$ of $1.5 P_c$)."
              ],
              "example": "An AM transmitter with $P_c = 10\\text{ kW}$ modulated at $m = 0.8$ radiates $P_t = 10(1 + 0.8^2/2) = 10(1.32) = \\mathbf{13.2\\text{ kW}}$, split into $10\\text{ kW}$ carrier + $1.6\\text{ kW}$ USB + $1.6\\text{ kW}$ LSB.",
              "trap": "AM bandwidth depends **ONLY on modulating frequency $f_m$**—NEVER on carrier frequency $f_c$ and NEVER on modulation index $m$ (as long as $m \\le 1$)!",
              "problem": "An AM broadcast station transmits an unmodulated carrier of $P_c = 10\\text{ kW}$ and modulates it with a $5\\text{ kHz}$ tone to $80\\%$ modulation ($m = 0.8$). Find total transmitted power $P_t$, power in **one** sideband, and required AM bandwidth.",
              "answer": "**$P_t = 13.2\\text{ kW}$**, single sideband **$1.6\\text{ kW}$**, bandwidth **$10\\text{ kHz}$**.",
              "walkthrough": "1. Total power: $P_t = P_c(1 + m^2/2) = 10(1 + 0.64/2) = \\mathbf{13.2\\text{ kW}}$.\n2. Total sideband power $= 13.2 - 10 = 3.2\\text{ kW}$, split equally between USB and LSB ($\\mathbf{1.6\\text{ kW}}$ each).\n3. Standard AM bandwidth $= 2 f_m = 2(5\\text{ kHz}) = \\mathbf{10\\text{ kHz}}$."
            },
            {
              "label": "Frequency Modulation (FM): Modulation Index & Carson's Rule",
              "eq": "m_f = \\frac{\\Delta f}{f_m}, \\quad \\text{BW}_{\\text{Carson}} = 2(\\Delta f + f_m) = 2 f_m (m_f + 1)",
              "vars": [
                [
                  "$\\Delta f$",
                  "peak frequency deviation (Hz), proportional to **modulating signal amplitude**"
                ],
                [
                  "$f_m$",
                  "highest modulating audio frequency (Hz)"
                ],
                [
                  "$m_f$ ($\\beta$)",
                  "FM modulation index (**can exceed 1** with zero distortion! Narrowband FM: $m_f \\ll 1$; Wideband FM: $m_f > 1$)"
                ]
              ],
              "steps": [
                "Compute FM modulation index $m_f = \\Delta f / f_m$ (watch units: match kHz with kHz).",
                "Apply **Carson's Rule** $\\text{BW} = 2(\\Delta f + f_m)$ to capture $\\approx 98\\%$ of FM sideband power.",
                "Remember FM transmitted power stays **CONSTANT** regardless of modulation index (unlike AM, modulating FM just redistributes fixed carrier power into sidebands!)."
              ],
              "variations": [
                "**AM vs. FM behavior when message amplitude or $f_m$ changes:**\n  - Doubling **modulating amplitude** leaves AM bandwidth unchanged, but **doubles $\\Delta f$** and widens FM bandwidth!\n  - Doubling **modulating frequency $f_m$** (same amplitude) doubles AM bandwidth, while in FM it **halves $m_f = \\Delta f/f_m$** (though Carson's $2(\\Delta f + f_m)$ still increases modestly).\n  - In **Phase Modulation (PM)**, $\\Delta f$ rises with BOTH modulating amplitude AND frequency $f_m$.",
                "**Commercial FM broadcast numbers:** Peak deviation $\\Delta f = 75\\text{ kHz}$, audio $f_m = 15\\text{ kHz}$, $m_f = 5$, Carson's $\\text{BW} = 180\\text{ kHz}$ inside a $200\\text{ kHz}$ allocated channel."
              ],
              "example": "Commercial FM with $\\Delta f = 75\\text{ kHz}$ and $f_m = 15\\text{ kHz}$ has $m_f = 75 / 15 = \\mathbf{5}$ and Carson's bandwidth $\\text{BW} = 2(75 + 15) = \\mathbf{180\\text{ kHz}}$.",
              "trap": "FM modulation index $m_f > 1$ is completely **normal** (wideband FM!)—NEVER call $m_f = 5$ overmodulation! Overmodulation ($m > 1$) is an **AM** rule.",
              "problem": "A commercial FM transmitter has maximum frequency deviation $\\Delta f = 75\\text{ kHz}$ and maximum audio frequency $f_m = 15\\text{ kHz}$. Find $m_f$ and Carson's bandwidth—and explain what happens to total transmitted power when modulation turns ON.",
              "answer": "**$m_f = 5$**, **$\\text{BW} = 180\\text{ kHz}$**; total FM transmitted power stays **constant** (envelope amplitude never changes).",
              "walkthrough": "1. $m_f = \\Delta f / f_m = 75 / 15 = \\mathbf{5}$.\n2. Carson's rule: $\\text{BW} = 2(\\Delta f + f_m) = 2(75 + 15) = \\mathbf{180\\text{ kHz}}$.\n3. Because FM keeps carrier amplitude constant, total radiated power stays unchanged; power simply shifts from the carrier into Bessel sidebands."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Superheterodyne Receiver & Analog Modulation Comparison",
          "headers": [
            "Feature",
            "AM Broadcast",
            "SSB-SC",
            "FM Broadcast"
          ],
          "rows": [
            [
              "**Standard IF**",
              "**$455\\text{ kHz}$**",
              "Custom / crystal filter",
              "**$10.7\\text{ MHz}$**"
            ],
            [
              "**Image Frequency** (high-side LO)",
              "$f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$",
              "$f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$",
              "$f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$"
            ],
            [
              "**Bandwidth**",
              "$2 f_m$ (narrow)",
              "$f_m$ (narrowest!)",
              "$2(\\Delta f + f_m)$ (wide)"
            ],
            [
              "**Noise Immunity**",
              "Poor (noise adds to amplitude)",
              "Moderate",
              "**Excellent** (amplitude limiter + capture effect + pre/de-emphasis)"
            ],
            [
              "**Total Power vs. $m$**",
              "Rises up to $1.5 P_c$",
              "Proportional to voice only",
              "**Constant** regardless of $m_f$"
            ]
          ],
          "note": "In a superheterodyne receiver with high-side local oscillator ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), the **RF preselector amplifier** BEFORE the mixer is what rejects the unwanted **image frequency** $f_s + 2f_{\\text{IF}}$!",
          "problem": "An AM superheterodyne receiver ($f_{\\text{IF}} = 455\\text{ kHz}$, high-side LO) is tuned to a station at $f_s = 1{,}000\\text{ kHz}$. Find the local oscillator frequency $f_{\\text{LO}}$ and the **image frequency** $f_{\\text{img}}$, and name the receiver stage that rejects it.",
          "answer": "**$f_{\\text{LO}} = 1{,}455\\text{ kHz}$**, **$f_{\\text{img}} = 1{,}910\\text{ kHz}$**; rejected by the **RF amplifier / preselector** (before the mixer).",
          "walkthrough": "1. High-side LO: $f_{\\text{LO}} = f_s + f_{\\text{IF}} = 1{,}000 + 455 = \\mathbf{1{,}455\\text{ kHz}}$.\n2. Image frequency: $f_{\\text{img}} = f_s + 2f_{\\text{IF}} = 1{,}000 + 910 = \\mathbf{1{,}910\\text{ kHz}}$ (since $1{,}910 - 1{,}455 = 455\\text{ kHz}$ too!).\n3. Once the image passes the mixer, it sits right inside the $455\\text{ kHz}$ IF passband, so only the **RF tuned stage** ahead of the mixer can block it."
        }
      ]
    },
    {
      "id": "comms-lines-digital",
      "heading": "5. Transmission Lines, Antennas, Digital Comms & Optical Fiber",
      "lead": "High-frequency signals travel as waves along cables, free space, or glass fibers—where impedance mismatches bounce power back and sampling/capacity theorems govern digital bit rates.",
      "blocks": [
        {
          "type": "concept",
          "title": "VSWR, Nyquist-Shannon Limits, Antennas & Fiber Optics",
          "body": "At radio frequencies, even a short cable acts as a distributed network with **characteristic impedance $Z_0 = \\sqrt{L/C}$** (commonly $50\\,\\Omega$ for RF coax, $75\\,\\Omega$ for video/TV). Matching $Z_L = Z_0$ sends $100\\%$ of wave power cleanly into the load.",
          "formulas": [
            {
              "label": "Transmission Line Reflection Coefficient ($\\Gamma$), VSWR & Quarter-Wave Match",
              "eq": "\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\quad \\text{VSWR} = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}, \\quad \\frac{P_{\\text{ref}}}{P_{\\text{inc}}} = |\\Gamma|^2, \\quad Z_q = \\sqrt{Z_0 Z_L}",
              "vars": [
                [
                  "$Z_0, Z_L$",
                  "transmission-line characteristic impedance and terminating load impedance ($\\Omega$)"
                ],
                [
                  "$\\Gamma$",
                  "voltage reflection coefficient ($0$ = perfect match; $+1$ = open circuit; $-1$ = short circuit)"
                ],
                [
                  "$\\text{VSWR}$",
                  "Voltage Standing Wave Ratio ($\\ge 1$; ideally **$1:1$**; $\\infty$ for pure open/short)"
                ],
                [
                  "$Z_q$",
                  "characteristic impedance of a $\\lambda/4$ impedance-matching transformer section"
                ]
              ],
              "steps": [
                "Compute $\\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$ (for purely resistive $Z_L$ and $Z_0$, a fast shortcut is $\\text{VSWR} = \\max(Z_L/Z_0,\\; Z_0/Z_L)$!).",
                "Find fraction of reflected power via $|\\Gamma|^2$ and delivered power fraction via $1 - |\\Gamma|^2$.",
                "To match two pure resistances $Z_0$ and $Z_L$ at one frequency, insert a $\\lambda/4$ line of impedance $Z_q = \\sqrt{Z_0 Z_L}$."
              ],
              "variations": [
                "**Reverse VSWR to $|\\Gamma|$:** $|\\Gamma| = \\frac{\\text{VSWR} - 1}{\\text{VSWR} + 1}$ (e.g., $\\text{VSWR} = 3 \\implies |\\Gamma| = 2/4 = 0.5 \\implies 25\\%$ reflected power!).",
                "**Open vs. short stub input impedance:** A $\\lambda/4$ shorted stub looks like an **open circuit** ($\\infty\\,\\Omega$), while a $\\lambda/4$ open stub looks like a **short circuit** ($0\\,\\Omega$)."
              ],
              "example": "A $50\\,\\Omega$ coax feeding a $150\\,\\Omega$ load has $\\Gamma = (150 - 50)/(150 + 50) = \\mathbf{0.5}$, $\\text{VSWR} = (1 + 0.5)/(1 - 0.5) = \\mathbf{3.0}$, and reflected power fraction $0.5^2 = \\mathbf{25\\%}$ ($75\\%$ delivered).",
              "trap": "Reflected **power** fraction is $|\\Gamma|^2$ (squared!), NOT $|\\Gamma|$! At $|\\Gamma| = 0.5$, half the **voltage** bounces back, which is only **$25\\%$ of the power**.",
              "problem": "A lossless $50\\,\\Omega$ coaxial cable feeds a $150\\,\\Omega$ resistive antenna load. Find the reflection coefficient $\\Gamma$, the **VSWR**, and the percentage of incident power reflected back to the transmitter.",
              "answer": "**$\\Gamma = +0.5$**, **$\\text{VSWR} = 3.0$**, and **$25\\%$** reflected power ($75\\%$ delivered).",
              "walkthrough": "1. $\\Gamma = \\frac{150 - 50}{150 + 50} = \\frac{100}{200} = \\mathbf{+0.5}$.\n2. $\\text{VSWR} = \\frac{1 + 0.5}{1 - 0.5} = \\mathbf{3.0}$ (quick check for resistive loads: $150/50 = 3.0$).\n3. Reflected power $= |\\Gamma|^2 = 0.5^2 = 0.25 = \\mathbf{25\\%}$."
            },
            {
              "label": "Nyquist Sampling, PCM Bit Rate & Shannon-Hartley Channel Capacity",
              "eq": "f_s \\ge 2 f_{\\max}, \\quad R_b = n \\cdot f_s, \\quad C = B \\log_2(1 + \\text{SNR})",
              "vars": [
                [
                  "$f_s, f_{\\max}$",
                  "sampling frequency and highest analog signal frequency (Nyquist rate $= 2 f_{\\max}$!)"
                ],
                [
                  "$n, R_b$",
                  "bits per PCM sample ($2^n$ quantization levels) and serial bit rate (bps)"
                ],
                [
                  "$C, B, \\text{SNR}$",
                  "maximum error-free channel capacity (bps), bandwidth (Hz), and **LINEAR** signal-to-noise power ratio!"
                ]
              ],
              "steps": [
                "Check Nyquist first: sample at $f_s \\ge 2 f_{\\max}$ (and place an analog **anti-aliasing low-pass filter** before the sampler!).",
                "Multiply $n \\times f_s$ to get PCM bit rate $R_b$ (and multiply by number of TDM channels if multiplexed).",
                "For Shannon capacity, if SNR is given in **dB**, ALWAYS convert first via $\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}}/10}$, then compute $B \\log_2(1 + \\text{SNR})$ (using $\\log_2 x = \\ln x / \\ln 2$)."
              ],
              "variations": [
                "**Bit rate vs. Baud rate:** **Bit rate** ($R_b$, bps) = bits per second; **Baud rate** (symbols/s) = signal changes per second. For $M$-ary schemes ($M = 2^k$ levels, e.g., QPSK has $M=4, k=2$), $R_b = k \\times \\text{Baud}$!",
                "**Quantization SNR in PCM:** Each extra bit ($+1$ bit/sample) improves PCM signal-to-quantization-noise ratio by approximately **$+6.02\\text{ dB}$** ($\\text{SQNR}_{\\text{dB}} \\approx 6.02 n + 1.76$)."
              ],
              "example": "Standard telephony limits voice to $4\\text{ kHz}$, samples at $f_s = 8\\text{ kHz}$ with $n = 8$-bit PCM $\\implies R_b = 8 \\times 8\\text{ kHz} = \\mathbf{64\\text{ kbps}}$. A $10\\text{ kHz}$ channel with linear $\\text{SNR} = 15$ has Shannon capacity $C = 10{,}000\\log_2(16) = 10{,}000(4) = \\mathbf{40\\text{ kbps}}$.",
              "trap": "NEVER plug SNR in **dB** directly into $C = B\\log_2(1 + \\text{SNR})$! Always convert $\\text{SNR}_{\\text{dB}}$ to a linear power ratio ($10^{\\text{dB}/10}$) first!",
              "problem": "A $4\\text{ kHz}$ voice signal is sampled at the Nyquist rate and encoded with $8$-bit PCM. Find its PCM bit rate $R_b$. Separately, find the Shannon capacity $C$ of a $10\\text{ kHz}$ channel with linear $\\text{SNR} = 15$.",
              "answer": "**$R_b = 64\\text{ kbps}$**; Shannon capacity **$C = 40\\text{ kbps}$**.",
              "walkthrough": "1. Nyquist sampling rate: $f_s = 2(4\\text{ kHz}) = 8\\text{ kHz}$, so $R_b = n f_s = 8 \\times 8\\text{ kHz} = \\mathbf{64\\text{ kbps}}$.\n2. Shannon-Hartley limit: $C = 10{,}000 \\log_2(1 + 15) = 10{,}000 \\log_2(16) = 10{,}000(4) = \\mathbf{40\\text{ kbps}}$."
            },
            {
              "label": "Wavelength, Half-Wave Dipole, Propagation & Optical Fiber NA",
              "eq": "\\lambda = \\frac{c}{f}, \\quad L_{\\lambda/2} = \\frac{\\lambda}{2}, \\quad \\text{NA} = \\sqrt{n_1^2 - n_2^2} = n_0\\sin\\theta_a \\;(= \\sin\\theta_a \\text{ in air})",
              "vars": [
                [
                  "$c, f, \\lambda$",
                  "speed of light ($3 \\times 10^8\\text{ m/s}$), RF frequency (Hz), and free-space wavelength (m)"
                ],
                [
                  "$L_{\\lambda/2}$",
                  "ideal half-wave dipole length (feed impedance $\\approx 73\\,\\Omega$, gain $= 1.64 = 2.15\\text{ dBi}$); Marconi $\\lambda/4$ vertical monopole $= \\lambda/4$"
                ],
                [
                  "$n_1, n_2, \\text{NA}$",
                  "optical fiber core index ($n_1 > n_2$), cladding index, and **Numerical Aperture** (light-gathering ability)"
                ]
              ],
              "steps": [
                "Find wavelength $\\lambda = (3 \\times 10^8)/f$ (handy shortcut: $\\lambda_{\\text{m}} = 300 / f_{\\text{MHz}}$!), then divide by $2$ for a half-wave dipole or $4$ for a quarter-wave monopole.",
                "Match propagation mode to band: **Ground/Surface wave** (LF/MF AM daytime, $< 3\\text{ MHz}$); **Sky wave** (HF $3\\text{–}30\\text{ MHz}$ shortwave reflecting off ionosphere); **Space / Line-of-Sight (LOS)** (VHF/UHF/microwave $> 30\\text{ MHz}$).",
                "For optical fiber, total internal reflection requires **$n_1 > n_2$** (core denser than cladding); compute $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$ and, in air ($n_0 = 1$), acceptance half-angle $\\theta_a = \\arcsin(\\text{NA})$."
              ],
              "variations": [
                "**Antenna reciprocity:** Any passive antenna has the exact same radiation pattern, directivity, and impedance whether transmitting or receiving!",
                "**Fiber optic immunity:** Glass optical fiber is completely immune to electromagnetic interference (EMI), carries terabits/s via WDM, and loses as little as $0.2\\text{ dB/km}$ at $1550\\text{ nm}$."
              ],
              "example": "At $f = 150\\text{ MHz}$, free-space wavelength is $\\lambda = 300 / 150 = \\mathbf{2.0\\text{ m}}$, so an ideal half-wave dipole measures $L = \\lambda/2 = \\mathbf{1.0\\text{ m}}$.",
              "trap": "In optical fibers, the **core ($n_1$)** MUST have a **HIGHER** refractive index than the **cladding ($n_2$)** so light reflects back inward by Total Internal Reflection!",
              "problem": "Calculate the free-space wavelength $\\lambda$ and ideal physical length of a **half-wave dipole** operating at $150\\text{ MHz}$, and identify which radio wave propagation mode dominates at this VHF frequency.",
              "answer": "**$\\lambda = 2.0\\text{ m}$**, dipole length **$1.0\\text{ m}$**; **Space wave (Line-of-Sight)** propagation.",
              "walkthrough": "1. $\\lambda = c / f = (3 \\times 10^8)/(150 \\times 10^6) = \\mathbf{2.0\\text{ m}}$, so $L_{\\lambda/2} = \\mathbf{1.0\\text{ m}}$.\n2. Because $150\\text{ MHz}$ lies in the VHF band ($30\\text{–}300\\text{ MHz}$), signals punch straight through the ionosphere and travel by **line-of-sight (space wave)**."
            }
          ]
        },
        {
          "type": "alert",
          "title": "Digital Modulation & Multiplexing Cheat Sheet",
          "body": "Board exam objective questions frequently pair modulation schemes and channel-sharing methods:",
          "bullets": [
            "**Digital Modulation:** **ASK** (varies amplitude), **FSK** (varies frequency), **PSK / BPSK / QPSK** (varies phase—QPSK packs **2 bits/symbol**), **QAM** (varies **both** amplitude and phase for high-speed Wi-Fi/5G/cable).",
            "**Multiplexing:** **FDM** (separate frequency bands), **TDM** (separate time slots), **CDMA** (unique orthogonal spreading codes sharing the same band and time), **WDM** (multiple laser wavelengths/colors on one optical fiber).",
            "**Duplex Modes:** **Simplex** (one-way only, e.g., FM radio broadcast), **Half-Duplex** (two-way, one at a time, e.g., walkie-talkie), **Full-Duplex** (simultaneous two-way, e.g., telephone/Ethernet)."
          ]
        }
      ]
    },
    {
      "id": "deep-cuts-ee12",
      "heading": "6. Deep-Cut Tiebreakers & Equipment Traps (EE 12)",
      "lead": "Ten high-yield electronics, industrial power, and communication distinctions that separate top scorers from guesswork.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "EE 12 Rapid-Fire Tiebreakers",
          "intro": "Each card resolves a classic look-alike pair or hidden failure mode across analog, power, and RF engineering.",
          "items": [
            {
              "term": "Zener Breakdown vs. Avalanche Breakdown",
              "tag": "Diodes",
              "meaning": "**Zener breakdown** ($V_Z < 5\\text{ V}$, heavily doped narrow junction) rips electrons from bonds by strong electric field and has a **negative temperature coefficient**. **Avalanche breakdown** ($V_Z > 6\\text{ V}$, lightly doped wider junction) multiplies carriers by high-speed impact ionization and has a **positive temperature coefficient**.",
              "application": "Precision voltage references often sit near $5.6\\text{ V}$ because the negative Zener tempco and positive Avalanche tempco cancel out near zero drift!",
              "twist": "Commercial \"Zener diodes\" rated above $6\\text{ V}$ (e.g., $12\\text{ V}$ Zener) actually operate primarily by **avalanche breakdown**—even though everyone still calls them Zener diodes!",
              "problem": "Below roughly $5\\text{ V}$ versus above $6\\text{ V}$, which physical breakdown mechanism dominates a reverse-biased regulator diode, and how do their **temperature coefficients** differ?",
              "answer": "$<5\\text{ V}$ = **Zener breakdown** (negative tempco); $>6\\text{ V}$ = **Avalanche breakdown** (positive tempco)."
            },
            {
              "term": "BJT Saturation vs. MOSFET Saturation (Naming Inversion)",
              "tag": "Transistors",
              "meaning": "In a **BJT**, **saturation** means both junctions are forward-biased and the transistor acts as a **closed ON switch** ($V_{CE} \\approx 0.2\\text{ V}$). In a **MOSFET**, **saturation** means the channel is pinched off so drain current stays nearly constant with $V_{DS}$—making it the **linear amplifier** region!",
              "application": "MOSFET motor switches operate in the **triode (ohmic)** region (lowest $R_{DS(\\text{on})}$), whereas analog MOSFET audio/RF amps bias in the **saturation** region.",
              "twist": "Always check **which device** the question names before matching \"saturation\" to switch vs. amplifier!",
              "problem": "If a board question asks which region a **MOSFET** must operate in to act as a **linear small-signal amplifier**, is the answer Triode or Saturation?",
              "answer": "**Saturation** (pinch-off) region—the opposite naming convention of a BJT!"
            },
            {
              "term": "Op-Amp Slew Rate vs. Gain-Bandwidth Product (GBW)",
              "tag": "Op-Amps",
              "meaning": "**GBW** limits **small-signal** sinusoidal bandwidth ($f_c = \\text{GBW}/|A_v|$). **Slew Rate ($\\text{SR}$, $\\text{V}/\\mu\\text{s}$)** limits the **maximum slope** ($dV_o/dt$) of **large-signal** output swings ($f_{\\max} = \\text{SR}/(2\\pi V_p)$).",
              "application": "An audio op-amp may pass a tiny $10\\text{ mV}$ sine wave cleanly at $100\\text{ kHz}$ (within GBW) yet twist a $10\\text{ V}$ peak sine wave at $30\\text{ kHz}$ into a triangle wave (slew-rate limiting)!",
              "twist": "GBW depends on closed-loop gain $|A_v|$ (independent of signal amplitude); Slew-Rate limit depends on **output amplitude $V_p$**!",
              "problem": "Why can an op-amp distort a **large-amplitude** high-frequency sine wave into a **triangular wave** even when the frequency is well below its small-signal GBW limit?",
              "answer": "**Slew-rate limiting** ($2\\pi f V_p > \\text{SR}$)—internal charging current caps the maximum output slope $dV_o/dt$."
            },
            {
              "term": "SCR Latching Current ($I_L$) vs. Holding Current ($I_H$)",
              "tag": "Thyristors",
              "meaning": "**Latching current ($I_L$)** is the minimum anode current required during **turn-ON** so the SCR stays conducting after the gate pulse ends. **Holding current ($I_H$)** is the lower threshold below which anode current must fall during **turn-OFF** to unlatch the SCR.",
              "application": "Inductive DC motor fields rise slowly when fired, so PLC gate drivers send a wide pulse (or pulse train) until current crosses $I_L$.",
              "twist": "**$I_L$ is ALWAYS greater than $I_H$** (typically $I_L \\approx 2\\text{ to }3 \\times I_H$)—never reverse them!",
              "problem": "Between an SCR's **latching current ($I_L$)** and **holding current ($I_H$)**, which is larger and which governs turn-ON versus turn-OFF?",
              "answer": "**$I_L > I_H$** always: **$I_L$** governs **turn-ON** latching, while **$I_H$** governs **turn-OFF** commutation."
            },
            {
              "term": "Freewheeling Diode & RC Snubber Protection",
              "tag": "Power Safety",
              "meaning": "A **freewheeling (flyback) diode** placed across an inductive load provides a safe path for stored coil current when the main switch opens, preventing deadly $L\\,di/dt$ voltage spikes. An **RC snubber** across an SCR limits excessive **$dv/dt$** (rate of voltage rise) that could falsely trigger the SCR without a gate pulse!",
              "application": "Relay coils, DC motor choppers, and inductive SCR rectifiers use freewheeling diodes; industrial thyristor stacks add RC snubbers across anode-cathode and series inductors for $di/dt$ protection.",
              "twist": "Remember the exact pair: **RC snubber** protects against false **$dv/dt$** turn-on; series **inductor** protects against destructive **$di/dt$** hot spots during turn-on!",
              "problem": "What is the primary function of an **RC snubber circuit** connected across an SCR's anode and cathode terminals?",
              "answer": "To limit **$dv/dt$** across the SCR and prevent false turn-on from rapid voltage transients."
            },
            {
              "term": "Pre-Emphasis & De-Emphasis in FM Broadcasting",
              "tag": "FM Comms",
              "meaning": "FM demodulator noise rises linearly with audio frequency (triangular noise spectrum), hurting high-pitched treble audio. **Pre-emphasis** (a high-pass boost at the **transmitter**) lifts high audio frequencies before modulation; matching **De-emphasis** (a low-pass cut at the **receiver**) restores flat audio while slashing high-frequency noise!",
              "application": "Standard FM broadcast uses a $75\\,\\mu\\text{s}$ time constant (North America/Philippines) or $50\\,\\mu\\text{s}$ (Europe).",
              "twist": "Pre-emphasis lives at the **transmitter** (high-pass boost); De-emphasis lives at the **receiver** (low-pass cut)—never flip their locations!",
              "problem": "Where are **pre-emphasis** and **de-emphasis** circuits placed in an FM system, and why do they improve FM signal-to-noise ratio?",
              "answer": "**Pre-emphasis** boosts high audio frequencies at the **transmitter**; **de-emphasis** cuts them back at the **receiver**, simultaneously attenuating high-frequency FM demodulator noise."
            },
            {
              "term": "Capture Effect & Amplitude Limiter in FM Receivers",
              "tag": "FM Comms",
              "meaning": "Because FM encodes intelligence purely in **frequency**, an **amplitude limiter** ahead of the FM discriminator clips off amplitude noise spikes cleanly. The **capture effect** causes an FM receiver to lock onto the **stronger** of two co-channel signals and suppress the weaker one completely.",
              "application": "Two overlapping AM stations produce audible garbled chatter together, whereas two overlapping FM stations let the stronger transmitter take over cleanly.",
              "twist": "AM receivers CANNOT use an amplitude limiter—clipping the amplitude would wipe out the AM audio message itself!",
              "problem": "Why can an **FM receiver** use an **amplitude limiter** before demodulation to strip away impulse noise, whereas an **AM receiver** cannot?",
              "answer": "In **FM**, the message sits in frequency variations (not amplitude), so clipping amplitude removes noise without harming audio; in **AM**, clipping amplitude destroys the message."
            },
            {
              "term": "Nyquist Aliasing vs. Quantization Noise in PCM",
              "tag": "Digital Comms",
              "meaning": "**Aliasing** is irreversible spectral overlap caused by sampling **too slowly** ($f_s < 2 f_{\\max}$)—high frequencies masquerade as false lower frequencies. **Quantization noise** is rounding error caused by using **too few bits ($n$)** per sample to represent continuous amplitudes.",
              "application": "Digital protective relays and SCADA recorders place an analog low-pass **anti-aliasing filter** BEFORE the ADC and use $12\\text{–}16$ bits (or companding like $\\mu$-law/A-law in telephony) to keep quantization noise low.",
              "twist": "Increasing bit depth ($n$) reduces **quantization noise** ($+6\\text{ dB/bit}$) but CANNOT fix **aliasing**—only raising $f_s$ or filtering input frequencies before sampling prevents aliasing!",
              "problem": "A digital audio recorder suffers from **aliasing** because a $12\\text{ kHz}$ tone was sampled at $16\\text{ kHz}$. Will upgrading the ADC from $8$-bit to $16$-bit eliminate the aliasing?",
              "answer": "**No**—upgrading bits only cuts quantization noise. Preventing aliasing requires **sampling at $f_s \\ge 24\\text{ kHz}$** or placing an analog **anti-aliasing low-pass filter** before the sampler."
            },
            {
              "term": "Single-Mode vs. Multimode Optical Fiber & Modal Dispersion",
              "tag": "Fiber Optics",
              "meaning": "**Multimode fiber** has a wide core ($50\\text{–}62.5\\,\\mu\\text{m}$) that lets light bounce along many zig-zag paths; rays taking longer paths arrive later, smearing pulses (**modal dispersion**) and capping distance. **Single-mode fiber** has a tiny core ($\\approx 8\\text{–}10\\,\\mu\\text{m}$) supporting **only one axial path**, completely eliminating modal dispersion!",
              "application": "Short campus/substation LAN runs use cheaper LED-driven multimode fiber; long-haul telecom and submarine cables use laser-driven single-mode fiber.",
              "twist": "Graded-index multimode fiber reduces modal dispersion by curving outer rays faster through lower-index glass, but only **single-mode fiber** eliminates modal dispersion completely.",
              "problem": "Why does **single-mode optical fiber** support far longer transmission distances and higher bit rates than step-index **multimode fiber**?",
              "answer": "Its narrow core ($\\sim 9\\,\\mu\\text{m}$) propagates only a **single light path**, eliminating **modal dispersion** (pulse spreading from rays arriving at different times)."
            },
            {
              "term": "Thermal (Johnson) Noise vs. Shot Noise",
              "tag": "Noise",
              "meaning": "**Thermal (Johnson-Nyquist) noise** ($N = kTB$) comes from random heat agitation of electrons inside any conductor or resistor—present even with **zero current**! **Shot noise** arises from discrete electrons crossing a potential barrier (PN junctions, diodes, transistors) and requires **DC current flow** ($I_n = \\sqrt{2q I_{\\text{dc}} B}$).",
              "application": "Satellite ground-station LNAs are cryogenically cooled to slash thermal noise $kTB$, and both thermal and shot noise are **white noise** (flat power spectral density across frequency).",
              "twist": "Resistors have **thermal noise** even unplugged on a bench; **shot noise** vanishes when DC current drops to zero!",
              "problem": "Which internal electronic noise exists in a resistor even at **zero current** ($N = kTB$), versus which noise arises from discrete charge carriers crossing a biased PN junction?",
              "answer": "**Thermal (Johnson) noise** exists at zero current; **Shot noise** requires DC current crossing a junction barrier."
            },
            {
              "term": "Varactor Diode Tuning, Barkhausen Criterion & Class AB Biasing",
              "tag": "Electronics 1 & 2",
              "meaning": "A **varactor (varicap) diode** is operated in **reverse bias** so its voltage-controlled depletion capacitance $C_j$ tunes resonant LC tanks (such as AM radio receivers). Sinusoidal oscillators satisfy the **Barkhausen criterion**: loop gain $|A\\beta| = 1$ and net loop phase shift $= 0^\\circ$ (or $360^\\circ$). Power amplifiers use **Class AB** (small idle bias $> 180^\\circ$ conduction) to eliminate **crossover distortion** found in pure Class B.",
              "application": "Increasing reverse voltage on a varactor widens the depletion layer, **decreasing** $C_j$ and **raising** the tank's resonant frequency $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$.",
              "twist": "In op-amp circuits, remember $\\text{GBW} = A_{\\text{CL}} \\cdot f_{-3\\text{dB}}$ (using noise gain $1 + R_f/R_1$) and slew-rate limit $f_{\\max} = \\frac{\\text{SR}}{2\\pi V_{\\text{peak}}}$.",
              "problem": "Which diode tunes an AM receiver tank circuit under reverse bias, and what two conditions define the Barkhausen criterion?",
              "answer": "A **varactor diode** tunes under reverse bias. The **Barkhausen criterion** requires $|A\\beta| = 1$ and net loop phase shift $= 0^\\circ$ (or $360^\\circ$)."
            },
            {
              "term": "Superheterodyne Image Frequency ($f_{\\text{im}} = f_s + 2 f_{\\text{IF}}$)",
              "tag": "RF Receivers",
              "meaning": "In a superheterodyne receiver with **high-side local oscillator injection** ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), an undesired station at **$f_{\\text{im}} = f_s + 2 f_{\\text{IF}}$** also mixes with $f_{\\text{LO}}$ to produce $|f_{\\text{im}} - f_{\\text{LO}}| = f_{\\text{IF}}$, passing into the IF strip unless attenuated by the front-end RF preselector filter.",
              "application": "A standard AM broadcast receiver ($f_{\\text{IF}} = 455\\text{ kHz}$) tuned to $f_s = 1{,}000\\text{ kHz}$ has $f_{\\text{LO}} = 1{,}455\\text{ kHz}$ and image frequency $f_{\\text{im}} = 1{,}000 + 2(455) = 1{,}910\\text{ kHz}$.",
              "twist": "Image frequency is always **$2 f_{\\text{IF}}$** away from the desired station ($+2 f_{\\text{IF}}$ for high-side LO, $-2 f_{\\text{IF}}$ for low-side LO).",
              "problem": "With high-side LO injection ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), where does the image frequency lie?",
              "answer": "At **$f_{\\text{im}} = f_s + 2 f_{\\text{IF}}$**."
            },
            {
              "term": "SCR Latching vs. Holding Current ($I_L > I_H$) & IGBT vs. MOSFET",
              "tag": "Industrial Electronics",
              "meaning": "For an SCR, **latching current ($I_L$)** is the minimum anode current required during **turn-ON** to stay conducting after gate removal, while **holding current ($I_H$)** is the lower threshold below which the SCR turns **OFF** ($I_L > I_H$, typically $2\\text{–}3\\times$). For high-voltage ($600\\text{–}1{,}700\\text{ V}$), medium-frequency ($2\\text{–}20\\text{ kHz}$) motor drives, **IGBTs** beat MOSFETs because they combine an insulated MOS gate with low BJT-like $V_{\\text{CE(sat)}}$ conduction loss.",
              "application": "Use **MOSFETs** for low/medium-voltage, very high-frequency ($> 100\\text{ kHz}$) switching supplies; use **IGBTs** for high-voltage VFDs and solar inverters.",
              "twist": "Never confuse SCR **latching** (turn-ON, larger $I_L$) with **holding** (turn-OFF, smaller $I_H$); also an SCR gate cannot turn the SCR OFF.",
              "problem": "Which SCR threshold is larger—latching current $I_L$ or holding current $I_H$—and why is an IGBT preferred over a MOSFET in $1{,}200\\text{ V}$ VFDs?",
              "answer": "**$I_L > I_H$** (latching at turn-ON is larger than holding at turn-OFF). An **IGBT** offers an insulated MOS gate plus low bipolar $V_{\\text{CE(sat)}}$ conduction loss at high voltage."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
