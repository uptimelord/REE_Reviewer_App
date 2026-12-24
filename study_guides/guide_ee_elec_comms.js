window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-elec-comms",
  "subject": "EE Professional Subjects",
  "code": "EE 12",
  "title": "Electronics, Industrial Electronics & Communications",
  "subtitle": "Semiconductors, diodes, Zener regulators, rectifiers, bipolar junction transistors (BJTs), metal-oxide-semiconductor field-effect transistors (MOSFETs), and operational amplifiers; silicon controlled rectifier (SCR), triode for alternating current (TRIAC), and insulated-gate bipolar transistor (IGBT) power switching, choppers, and inverters; plus amplitude modulation (AM), frequency modulation (FM), decibels, antennas, transmission lines, and digital and optical-fiber communications.",
  "examTag": "PRC 2024-40 Topics D & E · EE Professional Core",
  "readMinutes": 38,
  "practiceHash": "#/EE%20Professional%20Subjects/Electronics%2C%20Industrial%20Electronics%20%26%20Communications",
  "intro": "Professional Regulation Commission (PRC) Board Resolution 2024-40 Topics D and E cover the electronic backbone of modern electrical and plant engineering. They bring together analog semiconductor circuits from Electronics 1 and 2, high-power switching drives from Industrial Electronics, and signal transmission from Electronic Communications. Every operating region, failure boundary, power converter formula, and modulation rule below is explained step by step in plain everyday English so you can trace each calculation with confidence.",
  "sections": [
    {
      "id": "elec-semicon-diodes",
      "heading": "1. Semiconductors, Diodes, Rectifiers & Zener Regulation",
      "lead": "Every electronic circuit starts by carefully adding trace impurities to silicon to build one-way P-N junctions, which engineers then use to convert alternating current (AC) to direct current (DC), hold voltages steady, or tune radio-frequency (RF) circuits.",
      "blocks": [
        {
          "type": "concept",
          "title": "Doping, P-N Junctions, Rectifiers & Zener Voltage Regulators",
          "body": "Pure, undoped (**intrinsic**) silicon has an equal number of free electrons and mobile empty spots called holes ($n = p = n_i$). Adding tiny, controlled amounts of impurity atoms (**doping**) creates either **N-type** silicon using five-valence-electron **donor** atoms such as phosphorus, arsenic, or antimony (where electrons become the majority carriers) or **P-type** silicon using three-valence-electron **acceptor** atoms such as boron, gallium, or indium (where holes become the majority carriers). Joining a P-type region and an N-type region builds an internal electric barrier. As an everyday analogy (not a literal mechanical mechanism), think of a diode like a spring-loaded one-way check valve in a water pipe: flow starts easily once forward pressure overcomes the spring, and shuts off in reverse—though unlike a physical valve, a diode relies on an electric-field barrier of roughly **$0.7\\text{ V}$** for silicon (**$0.3\\text{ V}$** for germanium) and will break down if reverse voltage climbs too high.",
          "formulas": [
            {
              "label": "Mass-Action Law & Silicon Diode Forward Drop",
              "eq": "n \\cdot p = n_i^2, \\quad I_D = \\frac{V_S - V_F}{R} \\;\\;\\left(V_F \\approx 0.7\\text{ V for Si},\\; 0.3\\text{ V for Ge}\\right)",
              "vars": [
                [
                  "$n, p, n_i$",
                  "free electron concentration, hole concentration, and intrinsic carrier concentration (in $\\text{cm}^{-3}$); raising the majority carrier count automatically lowers the minority carrier count so their product stays equal to $n_i^2$"
                ],
                [
                  "$V_F$",
                  "forward barrier knee voltage required to turn the diode on (approximately $0.7\\text{ V}$ for silicon, $0.3\\text{ V}$ for germanium, and $0.2\\text{ to }0.3\\text{ V}$ for a Schottky metal-semiconductor diode)"
                ],
                [
                  "$I_D$",
                  "forward diode current once the source voltage $V_S$ exceeds $V_F$ (current is essentially zero when the diode is reverse-biased below its breakdown voltage)"
                ]
              ],
              "steps": [
                "Check the bias polarity before calculating any current. If the anode (P side) is more positive than the cathode (N side) by at least the knee voltage $V_F$, the diode is **forward-biased (ON)**; otherwise, it is **reverse-biased (OFF)** and acts like an open switch.",
                "For a conducting silicon diode, replace the diode in your circuit sketch with a fixed $0.7\\text{ V}$ voltage drop opposing the source, find the remaining voltage across the series resistor ($V_R = V_S - V_F$), and apply Ohm's Law ($I_D = V_R / R$).",
                "Keep temperature behavior in mind for conceptual questions: semiconductors have a **negative temperature coefficient (NTC)** of resistance because heat frees more charge carriers, and a silicon diode's forward voltage drop $V_F$ decreases by about **$-2\\text{ mV}/^\\circ\\text{C}$** as temperature increases."
              ],
              "variations": [
                "**Depletion-region width:** Forward bias pushes majority carriers toward the junction and **narrows** the insulating depletion layer so current can cross. Reverse bias pulls carriers away and **widens** the depletion layer, making the junction act like a voltage-controlled capacitor (the working principle of a **varactor diode**).",
                "**Reverse saturation current ($I_S$):** Even when a diode is reverse-biased, thermally generated minority carriers create a tiny leakage current that roughly **doubles for every $10^\\circ\\text{C}$** rise in junction temperature.",
                "**Ideal versus practical diode model:** The ideal diode model treats $V_F = 0\\text{ V}$ (a perfect short circuit when ON and a perfect open circuit when OFF), whereas the practical silicon model includes the $0.7\\text{ V}$ forward barrier drop."
              ],
              "example": "Suppose a $10\\text{ V}$ direct-current (DC) supply feeds a forward-biased silicon diode ($V_F = 0.7\\text{ V}$) in series with a $930\\,\\Omega$ resistor. Subtracting the diode drop leaves $V_R = 10\\text{ V} - 0.7\\text{ V} = 9.3\\text{ V}$ across the resistor, so the current is $I_D = 9.3\\text{ V} / 930\\,\\Omega = 0.010\\text{ A} = \\mathbf{10\\text{ mA}}$.",
              "trap": "N-type silicon is electrically **neutral**, never negatively charged! Every five-valence-electron donor atom enters the silicon crystal as a neutral atom—it contributes one free electron along with one fixed positive proton inside its nucleus, so the net electric charge of the crystal stays exactly zero.",
              "problem": "A $10\\text{ V}$ DC source is connected in series with a forward-biased silicon diode ($V_F = 0.7\\text{ V}$) and a $930\\,\\Omega$ resistor. Find the circuit current, and state whether N-type doped silicon carries a net negative electric charge.",
              "answer": "**$I_D = 10\\text{ mA}$**; N-type silicon is electrically **neutral** (it does not carry a net negative charge).",
              "walkthrough": "1. List the given quantities and check the diode state: we have a direct-current (DC) supply $V_S = 10\\text{ V}$, a forward-biased silicon diode with barrier voltage $V_F = 0.7\\text{ V}$, and a series resistance $R = 930\\,\\Omega$. Because $10\\text{ V} > 0.7\\text{ V}$ and the polarity is forward, the diode conducts and we use the practical series-loop formula $I_D = (V_S - V_F)/R$.\n2. Find the voltage left across the series resistor by subtracting the diode's $0.7\\text{ V}$ barrier drop from the source voltage: $V_R = 10\\text{ V} - 0.7\\text{ V} = 9.3\\text{ V}$.\n3. Apply Ohm's Law to find the current in amperes, then convert to milliamperes by multiplying by $1{,}000$: $I_D = \\frac{9.3\\text{ V}}{930\\,\\Omega} = 0.010\\text{ A} = \\mathbf{10\\text{ mA}}$.\n4. Check the charge neutrality of N-type silicon: doping adds electrically neutral pentavalent donor atoms into a neutral silicon crystal. Each extra free electron is matched by one extra proton fixed inside the donor atom's nucleus, so N-type silicon remains electrically **neutral** overall."
            },
            {
              "label": "Half-Wave versus Full-Wave Rectifiers, Peak Inverse Voltage & Capacitor Ripple",
              "eq": "V_{\\text{dc,half}} = \\frac{V_m}{\\pi}, \\quad V_{\\text{dc,full}} = \\frac{2V_m}{\\pi}, \\quad V_{r,\\text{pp}} \\approx \\frac{I_{\\text{dc}}}{f_r C}",
              "diagram": {
                "id": "elec-diode-rectifier",
                "caption": "Four-diode full-wave bridge rectifier with shunt filter capacitor $C$ alongside the alternating-current (AC) input sine wave, full-wave rectified pulses, and smoothed direct-current (DC) output showing peak-to-peak ripple $V_{r,\\text{pp}}$."
              },
              "vars": [
                [
                  "$V_m = \\sqrt{2}\\,V_{\\text{rms}}$",
                  "peak alternating-current (AC) secondary voltage (if practical silicon diode drops are counted, subtract $0.7\\text{ V}$ for half-wave or center-tapped full-wave, and subtract $1.4\\text{ V}$ for a four-diode bridge)"
                ],
                [
                  "$f_r$",
                  "fundamental ripple frequency of the rectified output ($f_r = f_{\\text{in}}$ for a half-wave rectifier, and **$f_r = 2 f_{\\text{in}}$** for any full-wave rectifier because every negative half-cycle is flipped upward)"
                ],
                [
                  "$\\text{PIV}$",
                  "Peak Inverse Voltage that each blocking diode must safely withstand without breaking down ($V_m$ for half-wave and bridge rectifiers, but **$2V_m$** for a center-tapped full-wave rectifier)"
                ],
                [
                  "$V_{r,\\text{pp}}, I_{\\text{dc}}, C$",
                  "approximate peak-to-peak ripple voltage (volts), direct-current (DC) load current (amperes), and smoothing filter capacitance (farads)"
                ]
              ],
              "steps": [
                "Convert the transformer secondary root-mean-square (RMS) voltage into peak voltage first using $V_m = \\sqrt{2}\\,V_{\\text{rms}}$, because all rectifier average-voltage and peak-inverse-voltage formulas use the peak value $V_m$.",
                "Match the circuit topology to its exact output rules: a **half-wave** rectifier gives $V_{\\text{dc}} = V_m/\\pi$, ripple frequency $f_r = f_{\\text{in}}$, peak inverse voltage $\\text{PIV} = V_m$, and maximum ideal efficiency $4/\\pi^2 \\approx 40.5\\%$ (often rounded to $40.6\\%$ in exam tables). A **center-tapped full-wave** rectifier gives $V_{\\text{dc}} = 2V_m/\\pi$, $f_r = 2f_{\\text{in}}$, and $\\text{PIV} = 2V_m$. A **full-wave bridge** gives $V_{\\text{dc}} = 2V_m/\\pi$, $f_r = 2f_{\\text{in}}$, $\\text{PIV} = V_m$, and maximum ideal efficiency $8/\\pi^2 \\approx 81.1\\%$ (often rounded to $81.2\\%$).",
                "When a smoothing capacitor $C$ is connected across the load, estimate the peak-to-peak ripple voltage using $V_{r,\\text{pp}} \\approx I_{\\text{dc}} / (f_r C)$, making sure $I_{\\text{dc}}$ is in amperes, $f_r$ is in hertz, and $C$ is in farads."
              ],
              "variations": [
                "**Why a bridge rectifier usually beats a center-tapped rectifier:** A bridge rectifier needs no bulky center-tapped transformer winding and cuts each diode's required peak inverse voltage rating in half ($V_m$ instead of $2V_m$). Its only tradeoff is that current flows through **two** diodes in series during each half-cycle, creating a $1.4\\text{ V}$ drop instead of $0.7\\text{ V}$ in practical silicon circuits.",
                "**How filter ripple responds to circuit changes:** Doubling the filter capacitance $C$, or upgrading from a $60\\text{ Hz}$ half-wave rectifier to a $120\\text{ Hz}$ full-wave rectifier, cuts the peak-to-peak ripple voltage in **half**. Conversely, drawing a heavier load current $I_{\\text{dc}}$ discharges the capacitor faster between peaks and makes the ripple larger."
              ],
              "example": "A $60\\text{ Hz}$, $20\\text{ V}_{\\text{rms}}$ transformer secondary feeds an ideal full-wave bridge rectifier. First convert to peak voltage: $V_m = 20\\sqrt{2} \\approx 28.28\\text{ V}$. The average direct-current output is $V_{\\text{dc}} = 2(28.284)/\\pi \\approx \\mathbf{18.01\\text{ V}}$, the ripple frequency doubles to **$120\\text{ Hz}$**, and each blocking diode must withstand $\\text{PIV} \\ge \\mathbf{28.28\\text{ V}}$.",
              "trap": "Always convert **root-mean-square (RMS) voltage to peak voltage ($\\times\\sqrt{2}$)** before plugging into $V_m/\\pi$ or $2V_m/\\pi$. Also remember that a **center-tapped** full-wave rectifier subjects its blocking diode to **$\\text{PIV} = 2V_m$**, whereas a bridge rectifier only subjects each diode to $V_m$.",
              "problem": "A $60\\text{ Hz}$ transformer with a $20\\text{ V}_{\\text{rms}}$ secondary feeds an ideal single-phase **full-wave bridge** rectifier with a purely resistive load. Find the average DC output voltage $V_{\\text{dc}}$, ripple frequency $f_r$, and required diode PIV.",
              "answer": "**$V_{\\text{dc}} = 18.01\\text{ V}$**, **$f_r = 120\\text{ Hz}$**, and **$\\text{PIV} = 28.28\\text{ V}$**.",
              "walkthrough": "1. List what is given and identify the topology: the alternating-current (AC) line frequency is $f_{\\text{in}} = 60\\text{ Hz}$, the secondary root-mean-square (RMS) voltage is $V_{\\text{rms}} = 20\\text{ V}$, and the circuit is an ideal single-phase **full-wave bridge** rectifier (meaning zero diode voltage drop and both half-cycles rectified).\n2. Convert the secondary RMS voltage into peak voltage $V_m$ so it can enter the rectifier equations: $V_m = \\sqrt{2}\\,V_{\\text{rms}} = 1.41421 \\times 20\\text{ V} \\approx 28.284\\text{ V}$.\n3. Compute the average direct-current (DC) output voltage using the full-wave formula $V_{\\text{dc}} = \\frac{2V_m}{\\pi}$: substitute $V_m = 28.284\\text{ V}$ to get $V_{\\text{dc}} = \\frac{2 \\times 28.284\\text{ V}}{3.14159} = \\frac{56.569\\text{ V}}{3.14159} \\approx \\mathbf{18.01\\text{ V}}$.\n4. Determine the ripple frequency and diode peak inverse voltage (PIV): because full-wave rectification flips every negative half-cycle into a positive pulse, there are two output pulses per input cycle, so $f_r = 2 f_{\\text{in}} = 2(60\\text{ Hz}) = \\mathbf{120\\text{ Hz}}$. In a bridge topology, each reverse-biased diode stands across the full secondary peak voltage only once, so the required rating is $\\text{PIV} = V_m \\approx \\mathbf{28.28\\text{ V}}$."
            },
            {
              "label": "Zener Shunt Voltage Regulator & Failure Boundaries",
              "eq": "I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = I_Z + I_L, \\quad I_{Z,\\min} \\le I_Z \\le I_{Z,\\max} = \\frac{P_{Z,\\max}}{V_Z}",
              "vars": [
                [
                  "$V_Z$",
                  "regulated Zener reverse-breakdown voltage held steady across the parallel load resistor $R_L$"
                ],
                [
                  "$I_S, I_L, I_Z$",
                  "total supply current flowing through the series resistor $R_S$, load current $V_Z / R_L$, and excess current shunted through the Zener diode ($I_Z = I_S - I_L$)"
                ],
                [
                  "$I_{Z,\\min}, I_{Z,\\max}$",
                  "minimum knee current required to keep the Zener in breakdown, and maximum safe current set by its thermal power rating ($P_{Z,\\max} / V_Z$)"
                ]
              ],
              "steps": [
                "**Verify that the Zener diode is actually turned ON before using $V_{\\text{out}} = V_Z$.** Mentally lift the Zener out of the circuit and calculate the open-circuit Thevenin voltage divider $V_{\\text{Th}} = V_{\\text{in}} \\frac{R_L}{R_S + R_L}$. If $V_{\\text{Th}} < V_Z$, the Zener stays OFF like an open switch and does not regulate.",
                "Once you confirm $V_{\\text{Th}} \\ge V_Z$, lock the load voltage at $V_{\\text{out}} = V_Z$. Next compute the total series current $I_S = (V_{\\text{in}} - V_Z) / R_S$, the load current $I_L = V_Z / R_L$, and the Zener shunt current $I_Z = I_S - I_L$.",
                "Check both safe operating boundaries: the Zener must stay above its minimum knee current ($I_Z \\ge I_{Z,\\min}$) to hold regulation, and its heat dissipation $P_Z = V_Z I_Z$ must stay at or below its maximum wattage rating $P_{Z,\\max}$."
              ],
              "variations": [
                "**Worst-case heat stress (when a Zener burns out):** Maximum Zener power occurs at **maximum input voltage $V_{\\text{in}}$ combined with minimum load current** (the lightest load, or an open-circuited load where $I_L = 0$). With nowhere else to go, every milliampere of $I_S$ dumps directly into the Zener diode.",
                "**Worst-case dropout (when regulation fails):** Regulation collapses at **minimum input voltage $V_{\\text{in}}$ combined with maximum load current** (the smallest load resistor $R_L$). A heavy load steals too much current from the node until $I_Z$ drops below $I_{Z,\\min}$ and output voltage sags below $V_Z$."
              ],
              "example": "Suppose $V_{\\text{in}} = 18\\text{ V}$, $V_Z = 10\\text{ V}$, $R_S = 200\\,\\Omega$, and $R_L = 500\\,\\Omega$. The unloaded divider gives $V_{\\text{Th}} = 18(500 / 700) \\approx 12.86\\text{ V} > 10\\text{ V}$, proving the Zener is ON. Then $I_S = (18 - 10)/200 = 40\\text{ mA}$, $I_L = 10/500 = 20\\text{ mA}$, $I_Z = 40 - 20 = \\mathbf{20\\text{ mA}}$, and $P_Z = 10\\text{ V} \\times 0.020\\text{ A} = \\mathbf{0.20\\text{ W}}$.",
              "trap": "Never assume a Zener diode is regulating without checking $V_{\\text{Th}} \\ge V_Z$ first! If the load resistance $R_L$ is too small, the voltage divider pulls the node below $V_Z$, the Zener shuts OFF, and the output voltage simply follows the ordinary $R_S$-to-$R_L$ voltage divider.",
              "problem": "A shunt regulator uses $V_{\\text{in}} = 18\\text{ V}$, $R_S = 200\\,\\Omega$, a $10\\text{ V}$ Zener diode, and a $500\\,\\Omega$ load resistor. Find $I_S$, $I_L$, $I_Z$, and Zener power dissipation $P_Z$—and identify which load condition stresses Zener power the most.",
              "answer": "**$I_S = 40\\text{ mA}$**, **$I_L = 20\\text{ mA}$**, **$I_Z = 20\\text{ mA}$**, and **$P_Z = 0.20\\text{ W}$**; worst-case Zener heating occurs at **no-load (an open-circuited $R_L$)** combined with maximum $V_{\\text{in}}$.",
              "walkthrough": "1. List the given circuit values and test whether the Zener diode conducts: $V_{\\text{in}} = 18\\text{ V}$, $R_S = 200\\,\\Omega$, $V_Z = 10\\text{ V}$, and $R_L = 500\\,\\Omega$. Remove the Zener temporarily and compute the open-circuit Thevenin voltage divider: $V_{\\text{Th}} = 18\\text{ V} \\times \\frac{500\\,\\Omega}{200\\,\\Omega + 500\\,\\Omega} = 18\\text{ V} \\times \\frac{500}{700} \\approx 12.86\\text{ V}$. Since $12.86\\text{ V} > 10\\text{ V}$, the Zener diode is firmly in reverse breakdown and holds the output at $10\\text{ V}$.\n2. Calculate the series resistor current $I_S$ and the load current $I_L$ using Ohm's Law: $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = \\frac{18\\text{ V} - 10\\text{ V}}{200\\,\\Omega} = \\frac{8\\text{ V}}{200\\,\\Omega} = 0.040\\text{ A} = \\mathbf{40\\text{ mA}}$, and $I_L = \\frac{V_Z}{R_L} = \\frac{10\\text{ V}}{500\\,\\Omega} = 0.020\\text{ A} = \\mathbf{20\\text{ mA}}$.\n3. Apply Kirchhoff's Current Law at the output node to find the Zener shunt current: $I_Z = I_S - I_L = 40\\text{ mA} - 20\\text{ mA} = \\mathbf{20\\text{ mA}} = 0.020\\text{ A}$.\n4. Compute the Zener heat dissipation using $P_Z = V_Z I_Z$ (with current converted from milliamperes to amperes): $P_Z = 10\\text{ V} \\times 0.020\\text{ A} = \\mathbf{0.20\\text{ W}}$. If the load resistor is disconnected (no-load condition, $I_L = 0$), all $40\\text{ mA}$ of series current must pass through the Zener, doubling its heat dissipation to $10\\text{ V} \\times 0.040\\text{ A} = 0.40\\text{ W}$—making no-load at maximum $V_{\\text{in}}$ the worst thermal stress."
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
              "Holds a nearly constant voltage $V_Z$ across wide current swings, making it ideal for shunt voltage regulators and voltage reference clamps."
            ],
            [
              "**Schottky Diode**",
              "Forward",
              "Uses a metal-to-N-type-semiconductor junction for a **low forward drop ($V_F \\approx 0.2\\text{ to }0.3\\text{ V}$)** and zero minority-carrier charge storage, allowing ultra-fast switching in switch-mode power supplies (SMPS)."
            ],
            [
              "**Varactor (Varicap)**",
              "**Reverse**",
              "Increasing reverse voltage widens its depletion layer and reduces junction capacitance ($C_j \\propto 1/V_R^n$), turning it into a voltage-controlled capacitor for radio-frequency (RF) tuning and voltage-controlled oscillators (VCOs)."
            ],
            [
              "**Tunnel (Esaki)**",
              "Small forward",
              "Heavily doped junction exhibits **negative differential resistance** ($dI/dV < 0$) through quantum tunneling, allowing ultra-fast microwave oscillators."
            ],
            [
              "**Light-Emitting Diode (LED)**",
              "Forward",
              "Made from direct-bandgap compounds such as gallium arsenide (GaAs) or gallium nitride (GaN) that release light photons when electrons and holes recombine; the bandgap energy ($E_g = hf$) sets the light color."
            ],
            [
              "**Photodiode & Solar Cell**",
              "**Reverse** (sensor) or zero bias (photovoltaic)",
              "Incoming light photons create a reverse photocurrent proportional to light intensity, powering fiber-optic receivers (reverse-biased) and photovoltaic (PV) solar panels (zero external bias)."
            ]
          ],
          "problem": "Which special-purpose diode operates in **reverse bias** as an electronic tuning capacitor in radio receivers, versus which diode uses a **metal-semiconductor junction** for ultra-fast, low-drop SMPS switching?",
          "answer": "A **varactor (varicap) diode** provides electronic radio-frequency (RF) tuning under reverse bias, while a **Schottky diode** uses a metal-semiconductor junction for ultra-fast, low-drop switch-mode power supply (SMPS) switching.",
          "walkthrough": "1. Match the electronic tuning requirement to junction physics: a **varactor (varicap) diode** is intentionally operated in **reverse bias** so that changing the reverse DC control voltage widens or narrows its insulating depletion region. Because wider plate spacing lowers capacitance, adjusting that reverse voltage smoothly shifts the resonant frequency of a radio-frequency (RF) tuning circuit without mechanical moving parts.\n2. Match the fast, low-drop switching requirement: a **Schottky barrier diode** joins a metal directly to N-type silicon rather than forming a P-N junction. It conducts using majority electrons alone, which eliminates slow minority-carrier storage delay during turn-off and lowers the forward voltage drop to roughly $0.2\\text{ to }0.3\\text{ V}$—ideal for high-frequency switch-mode power supplies (SMPS)."
        }
      ]
    },
    {
      "id": "elec-bjt-mosfet-opamp",
      "heading": "2. BJTs, MOSFETs, Amplifiers & Operational Amplifiers",
      "lead": "Transistors amplify weak signals or act as fast electronic switches, while negative-feedback operational amplifiers let two simple resistors set exact gain regardless of internal transistor variations.",
      "blocks": [
        {
          "type": "concept",
          "title": "Bipolar Junction Transistor (BJT), Field-Effect Transistor (FET) & Ideal Operational Amplifier (Op-Amp) Rules",
          "body": "Comparing the two major transistor families side by side makes their behavior easy to remember. A **bipolar junction transistor (BJT)** is a **current-controlled bipolar** device (it uses both electrons and holes, and a small base current $I_B$ controls a much larger collector current $I_C$). By contrast, a **junction field-effect transistor (JFET)** or **metal-oxide-semiconductor field-effect transistor (MOSFET)** is a **voltage-controlled unipolar** device (the gate-to-source voltage $V_{GS}$ controls a single-carrier conducting channel while drawing virtually zero gate current).",
          "formulas": [
            {
              "label": "Bipolar Junction Transistor (BJT) Current Gains ($\\beta, \\alpha$) & Operating Regions",
              "eq": "I_E = I_B + I_C, \\quad I_C = \\beta I_B, \\quad \\alpha = \\frac{I_C}{I_E} = \\frac{\\beta}{\\beta + 1}, \\quad \\beta = \\frac{\\alpha}{1 - \\alpha}",
              "diagram": {
                "id": "elec-bjt-loadline",
                "caption": "Collector characteristic curves and direct-current load line for a bipolar junction transistor showing the cutoff, linear active (Q-point), and saturation operating regions."
              },
              "vars": [
                [
                  "$\\beta$ ($h_{FE}$)",
                  "common-emitter direct-current (DC) current gain, typically ranging from $50$ to $300$"
                ],
                [
                  "$\\alpha$",
                  "common-base direct-current (DC) current gain, which is always slightly less than $1$ (typically $0.98\\text{ to }0.995$)"
                ],
                [
                  "$I_E, I_C, I_B$",
                  "emitter current (always the largest, because it carries the sum of the other two), collector current, and base current (always the smallest)"
                ]
              ],
              "steps": [
                "Identify the bipolar junction transistor (BJT) operating region from its two P-N junctions: in **cutoff**, both base-emitter (BE) and collector-base (CB) junctions are reverse-biased (OFF switch, $I_C \\approx 0$); in **active** mode, BE is forward-biased and CB is reverse-biased (linear amplifier where $I_C = \\beta I_B$ holds); in **saturation**, both BE and CB are forward-biased (closed ON switch with $V_{CE,\\text{sat}} \\approx 0.2\\text{ V}$, and $I_C$ is strictly less than $\\beta I_B$).",
                "Convert all currents to matching units (such as milliamperes or microamperes) before adding $I_E = I_B + I_C$, and use $\\alpha = \\beta / (\\beta + 1)$ or $\\beta = \\alpha / (1 - \\alpha)$ to convert between gains.",
                "Match the three single-stage amplifier configurations to their signature traits: **common-emitter (CE)** gives high voltage gain, high current gain, and a **$180^\\circ$ phase inversion**; **common-collector (CC, also called an emitter follower)** gives unity voltage gain ($A_v \\approx 1$), $0^\\circ$ phase shift, high input impedance, and low output impedance for impedance buffering; **common-base (CB)** gives current gain slightly under $1$, $0^\\circ$ phase shift, low input impedance, and wide radio-frequency (RF) bandwidth."
              ],
              "variations": [
                "**Thermal runaway in BJTs:** As a bipolar junction transistor warms up, its collector current rises, which produces even more heat and can destroy the device. Voltage-divider biasing with an emitter resistor $R_E$ stabilizes the quiescent operating point (Q-point) by introducing automatic negative DC feedback.",
                "**How to test for saturation:** Calculate the circuit's maximum possible collector current $I_{C,\\text{sat}} = (V_{CC} - 0.2\\text{ V}) / R_C$. If $\\beta I_B$ exceeds $I_{C,\\text{sat}}$, the external resistor caps the current and the transistor is **saturated**—so stop using $I_C = \\beta I_B$!"
              ],
              "example": "An NPN bipolar junction transistor operating in its active region has $\\beta = 99$ and base current $I_B = 40\\,\\mu\\text{A}$ ($0.040\\text{ mA}$). Its collector current is $I_C = 99 \\times 0.040\\text{ mA} = \\mathbf{3.96\\text{ mA}}$, its emitter current is $I_E = 0.040\\text{ mA} + 3.96\\text{ mA} = \\mathbf{4.00\\text{ mA}}$, and its common-base gain is $\\alpha = 99 / 100 = \\mathbf{0.99}$.",
              "trap": "In **saturation**, the formula $I_C = \\beta I_B$ is no longer valid! Once saturated, collector current is limited solely by the supply voltage and external collector resistor ($I_{C,\\text{sat}} < \\beta I_B$), no matter how much extra base current you push in.",
              "problem": "An active-region silicon BJT has $\\beta = 99$ and base current $I_B = 40\\,\\mu\\text{A}$. Calculate $I_C$, $I_E$, and $\\alpha$—and state which single-stage BJT amplifier provides **high input impedance, low output impedance, and $0^\\circ$ phase shift**.",
              "answer": "**$I_C = 3.96\\text{ mA}$**, **$I_E = 4.00\\text{ mA}$**, and **$\\alpha = 0.99$**; the **common-collector (emitter follower)** configuration.",
              "walkthrough": "1. List the given values and convert units consistently: this silicon bipolar junction transistor (BJT) is in its **active region** with current gain $\\beta = 99$ and base current $I_B = 40\\,\\mu\\text{A}$. Convert microamperes to milliamperes by dividing by $1{,}000$: $I_B = 40 \\times 10^{-6}\\text{ A} = 0.040\\text{ mA}$. Because the transistor is active, $I_C = \\beta I_B$ applies.\n2. Calculate the collector current $I_C$: multiply $\\beta$ by $I_B$ to get $I_C = 99 \\times 0.040\\text{ mA} = \\mathbf{3.96\\text{ mA}}$ (equivalently $3{,}960\\,\\mu\\text{A}$).\n3. Find the emitter current $I_E$ by adding the base and collector currents in the same unit (milliamperes): $I_E = I_B + I_C = 0.040\\text{ mA} + 3.96\\text{ mA} = \\mathbf{4.00\\text{ mA}}$.\n4. Compute the common-base current gain $\\alpha$: $\\alpha = \\frac{\\beta}{\\beta + 1} = \\frac{99}{99 + 1} = \\frac{99}{100} = \\mathbf{0.99}$ (which also checks directly against $I_C / I_E = 3.96 / 4.00 = 0.99$).\n5. Identify the amplifier topology: only the **common-collector (emitter follower)** provides high input impedance, low output impedance, near-unity voltage gain ($A_v \\approx 1$), and $0^\\circ$ phase shift, making it the standard impedance-matching buffer."
            },
            {
              "label": "Junction Field-Effect Transistor (JFET) Shockley Equation & Enhancement MOSFET Saturation",
              "eq": "I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2 \\;(\\text{JFET}), \\quad I_D = k(V_{GS} - V_{\\text{th}})^2 \\;(\\text{enhancement MOSFET saturation})",
              "vars": [
                [
                  "$I_{DSS}, V_P$",
                  "junction field-effect transistor (JFET) maximum drain current when $V_{GS} = 0\\text{ V}$, and pinch-off voltage (negative for an N-channel JFET)"
                ],
                [
                  "$V_{\\text{th}}$",
                  "enhancement metal-oxide-semiconductor field-effect transistor (MOSFET) threshold voltage needed before a conducting channel forms"
                ],
                [
                  "$I_G \\approx 0$",
                  "gate current is virtually zero in direct-current (DC) operation because a MOSFET gate is insulated by silicon dioxide ($\\text{SiO}_2$) and a JFET gate junction is kept reverse-biased"
                ]
              ],
              "steps": [
                "For an N-channel junction field-effect transistor (JFET), both $V_{GS}$ and $V_P$ are negative numbers (with $V_{GS}$ between $0$ and $V_P$). Divide $V_{GS}$ by $V_P$ first—the two minus signs cancel to yield a positive fraction between $0$ and $1$—then subtract from $1$, square the result, and multiply by $I_{DSS}$.",
                "For an N-channel enhancement metal-oxide-semiconductor field-effect transistor (MOSFET), check first whether $V_{GS} > V_{\\text{th}}$ (if not, the device is in cutoff and $I_D = 0$). Then verify $V_{DS} \\ge V_{GS} - V_{\\text{th}}$ to confirm it sits in its constant-current saturation (pinch-off) amplifier region."
              ],
              "variations": [
                "**Critical naming inversion between BJTs and MOSFETs:** In a bipolar junction transistor (BJT), saturation means a closed ON switch (low $V_{CE}$) and active means linear amplifier. In a MOSFET, the labels flip—**saturation** (pinch-off) is the constant-current **linear amplifier** region, while **triode (ohmic)** is the low-resistance **closed switch** region!",
                "**Why power MOSFETs share current safely in parallel:** A MOSFET's on-state resistance $R_{DS(\\text{on})}$ has a **positive temperature coefficient (PTC)**. If one parallel MOSFET gets hotter than its neighbors, its resistance rises automatically and nudges current over to the cooler devices, preventing thermal runaway."
              ],
              "example": "An N-channel junction field-effect transistor (JFET) with $I_{DSS} = 12\\text{ mA}$ and pinch-off voltage $V_P = -4\\text{ V}$ is biased at $V_{GS} = -2\\text{ V}$. The voltage ratio is $(-2)/(-4) = 0.5$, so the drain current is $I_D = 12\\text{ mA} \\times (1 - 0.5)^2 = 12\\text{ mA} \\times 0.25 = \\mathbf{3.0\\text{ mA}}$.",
              "trap": "A **junction field-effect transistor (JFET)** is normally ON at $V_{GS} = 0\\text{ V}$ (it works only in depletion mode), whereas an **enhancement MOSFET** is normally OFF at $V_{GS} = 0\\text{ V}$ and requires $V_{GS} > V_{\\text{th}}$ before any drain current flows.",
              "problem": "An N-channel JFET has $I_{DSS} = 12\\text{ mA}$ and pinch-off voltage $V_P = -4\\text{ V}$. Find drain current $I_D$ at $V_{GS} = -2\\text{ V}$, and state which MOSFET operating region corresponds to a **linear amplifier** versus a **closed switch**.",
              "answer": "**$I_D = 3.0\\text{ mA}$**; a MOSFET acts as a **linear amplifier** in its **saturation** region and as a **closed switch** in its **triode (ohmic)** region.",
              "walkthrough": "1. List the given junction field-effect transistor (JFET) parameters: maximum saturation current $I_{DSS} = 12\\text{ mA}$, pinch-off voltage $V_P = -4\\text{ V}$, and applied gate-to-source voltage $V_{GS} = -2\\text{ V}$. Because $V_{GS}$ lies between $0\\text{ V}$ and $V_P = -4\\text{ V}$, the channel is partially pinched and Shockley's quadratic equation $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$ applies.\n2. Evaluate the ratio $V_{GS}/V_P$ carefully so the minus signs cancel cleanly: $\\frac{V_{GS}}{V_P} = \\frac{-2\\text{ V}}{-4\\text{ V}} = +0.5$.\n3. Subtract from $1$ and square the difference: $(1 - 0.5)^2 = (0.5)^2 = 0.25$.\n4. Multiply by $I_{DSS}$ to obtain the drain current: $I_D = 12\\text{ mA} \\times 0.25 = \\mathbf{3.0\\text{ mA}}$.\n5. Recall the metal-oxide-semiconductor field-effect transistor (MOSFET) operating-region naming rule: unlike a bipolar junction transistor, a MOSFET operates as a constant-current **linear amplifier** in its **saturation** (pinch-off) region and as a low-resistance **closed switch** in its **triode (ohmic)** region."
            },
            {
              "label": "Ideal Operational Amplifier (Op-Amp) Closed-Loop Gains, Gain-Bandwidth Product, Slew Rate & CMRR",
              "eq": "A_{v,\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}}, \\quad A_{v,\\text{non}} = 1 + \\frac{R_f}{R_1}, \\quad \\text{GBW} = |A_v|\\,f_c, \\quad \\text{SR} = 2\\pi f_{\\max} V_p",
              "diagram": {
                "id": "elec-opamp-configs",
                "caption": "Side-by-side wiring of the inverting amplifier ($A_v = -R_f / R_1$) and non-inverting amplifier ($A_v = 1 + R_f / R_1$) showing how negative feedback to the inverting input enforces a virtual short so external resistors set exact voltage gain."
              },
              "vars": [
                [
                  "$R_f, R_{\\text{in}}, R_1$",
                  "feedback resistor and input or ground resistors that precisely set the closed-loop voltage gain of an operational amplifier (op-amp)"
                ],
                [
                  "$\\text{GBW}$",
                  "Gain-Bandwidth Product (constant for internally compensated operational amplifiers: doubling the closed-loop gain cuts the $-3\\text{ dB}$ bandwidth in half)"
                ],
                [
                  "$\\text{SR}$",
                  "Slew Rate (in $\\text{V}/\\mu\\text{s}$), which is the fastest rate of change ($dV_o/dt$) the output voltage can achieve before large sine waves distort into triangles"
                ],
                [
                  "$\\text{CMRR}_{\\text{dB}}$",
                  "Common-Mode Rejection Ratio, defined as $20\\log_{10}(|A_d|/|A_{cm}|)$, measuring how strongly the op-amp rejects unwanted noise shared equally by both inputs"
                ]
              ],
              "steps": [
                "Verify that **negative feedback** is present (meaning the output feeds back to the inverting `−` input terminal). Only when negative feedback is active and the output is not clipped can you apply the two ideal golden rules: **zero input currents ($I_+ = I_- = 0$)** and **virtual short ($v_+ = v_-$)**.",
                "If the feedback returns to the non-inverting `+` terminal (positive feedback) or if no feedback path exists at all, the op-amp acts as a **comparator or Schmitt trigger** whose output slams hard against the positive or negative saturation rail ($\\pm V_{\\text{sat}}$)—never assume $v_+ = v_-$ in those circuits.",
                "Always check the power-supply rails at the end of a linear calculation: if your formula predicts an $18\\text{ V}$ output from an op-amp powered by $\\pm 15\\text{ V}$ rails, the real output clips near $\\pm 13.5\\text{ to }14\\text{ V}$."
              ],
              "variations": [
                "**Voltage follower (unity-gain buffer):** Wiring the output directly to the inverting `−` terminal ($R_f = 0$, $R_1 = \\infty$) produces $A_v = +1$, ultra-high input impedance, and near-zero output impedance—ideal for isolating delicate sensors from heavy loads.",
                "**Input impedance difference between inverting and non-inverting amplifiers:** A non-inverting amplifier presents a massive input impedance (megohms to teraohms), whereas an inverting amplifier's input impedance equals simply **$R_{\\text{in}}$** because the `−` terminal is held at **virtual ground** ($0\\text{ V}$)."
              ],
              "example": "A non-inverting operational amplifier uses $R_1 = 2\\text{ k}\\Omega$, $R_f = 18\\text{ k}\\Omega$, and has a gain-bandwidth product of $\\text{GBW} = 1\\text{ MHz}$. Its closed-loop voltage gain is $A_v = 1 + 18/2 = \\mathbf{+10}$, and its $-3\\text{ dB}$ cutoff bandwidth is $f_c = 1{,}000\\text{ kHz} / 10 = \\mathbf{100\\text{ kHz}}$.",
              "trap": "Never apply the virtual-short rule ($v_+ = v_-$) when an operational amplifier is operating in **open loop**, under **positive feedback**, or **saturated against its supply rails**!",
              "problem": "A non-inverting op-amp uses $R_1 = 2\\text{ k}\\Omega$ and $R_f = 18\\text{ k}\\Omega$, with unity-gain bandwidth $\\text{GBW} = 1\\text{ MHz}$. Find its closed-loop voltage gain $A_v$ and $-3\\text{ dB}$ bandwidth $f_c$.",
              "answer": "**$A_v = +10$** and **$f_c = 100\\text{ kHz}$**.",
              "walkthrough": "1. List the given operational amplifier (op-amp) values: it is wired in the **non-inverting** configuration with ground resistor $R_1 = 2\\text{ k}\\Omega$, feedback resistor $R_f = 18\\text{ k}\\Omega$, and unity-gain gain-bandwidth product $\\text{GBW} = 1\\text{ MHz} = 1{,}000\\text{ kHz}$. Because both resistors are in kilohms, the kilohm units cancel cleanly in their ratio.\n2. Substitute $R_f$ and $R_1$ into the non-inverting closed-loop gain formula $A_v = 1 + R_f / R_1$: first divide $\\frac{18\\text{ k}\\Omega}{2\\text{ k}\\Omega} = 9$, then add $1$ to get $A_v = 1 + 9 = \\mathbf{+10}$ (positive because a non-inverting amplifier keeps the input phase unchanged).\n3. Use the constant gain-bandwidth product relation $\\text{GBW} = |A_v| \\cdot f_c$ to solve for the $-3\\text{ dB}$ cutoff frequency $f_c$: divide $1{,}000\\text{ kHz}$ by the closed-loop gain of $10$ to get $f_c = \\frac{1{,}000\\text{ kHz}}{10} = \\mathbf{100\\text{ kHz}}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Power Amplifier Classes (A, B, AB, C) & Sine-Wave Oscillators",
          "headers": [
            "Class / Circuit",
            "Conduction / Feedback",
            "Maximum Efficiency & Key Tradeoff"
          ],
          "rows": [
            [
              "**Class A**",
              "$360^\\circ$ (conducts over the entire cycle)",
              "Maximum $25\\%$ (resistor-capacitor coupled) or **$50\\%$** (transformer coupled); offers the lowest distortion but wastes heavy standby heat even with no input signal."
            ],
            [
              "**Class B** (Push-Pull)",
              "$180^\\circ$ per transistor",
              "Maximum **$78.5\\%$** ($\\pi/4$); draws zero idle power, but suffers **crossover distortion** across the $\\pm 0.7\\text{ V}$ dead zone near zero volts."
            ],
            [
              "**Class AB**",
              "Slightly greater than $180^\\circ$ per transistor",
              "Efficiency sits between $50\\%$ and $78.5\\%$; a tiny trickle bias eliminates Class B crossover distortion, making it the standard design for audio power amplifiers."
            ],
            [
              "**Class C**",
              "Less than $180^\\circ$ (narrow current pulses)",
              "Exceeds **$85\\text{ to }90\\%$**; produces severe harmonic distortion, so it must drive a resonant inductor-capacitor (LC) tank circuit to restore a pure sine wave—used in radio-frequency (RF) transmitters only."
            ],
            [
              "**Barkhausen Criterion**",
              "Positive-feedback oscillator rule",
              "Sustained sinusoidal oscillation requires a closed-loop gain magnitude of **$|A\\beta| = 1$** combined with a total loop phase shift of **$0^\\circ$ (or $360^\\circ$)**."
            ],
            [
              "**Hartley, Colpitts, Wien & Crystal**",
              "Inductor-capacitor, resistor-capacitor & piezo oscillators",
              "**Hartley** uses a tapped inductor ($L_1, L_2$); **Colpitts** uses a tapped capacitor ($C_1, C_2$); **Wien Bridge** uses a resistor-capacitor (RC) network for audio frequencies; **Crystal** uses piezoelectric quartz with an ultra-high quality factor ($Q$) for top frequency stability."
            ]
          ],
          "problem": "Compare **Class B** and **Class AB** push-pull amplifiers on crossover distortion and efficiency, and state the **Barkhausen criterion** plus how **Hartley** differs from **Colpitts** oscillators.",
          "answer": "**Class B** reaches $78.5\\%$ maximum efficiency but creates **crossover distortion**; **Class AB** adds a small idle bias to remove crossover distortion at a slight efficiency cost. The **Barkhausen criterion** requires $|A\\beta| = 1$ and $0^\\circ$ (or $360^\\circ$) total phase shift; **Hartley** uses a **tapped inductor**, whereas **Colpitts** uses a **tapped capacitor**.",
          "walkthrough": "1. Contrast Class B and Class AB push-pull amplifiers: in pure **Class B**, neither silicon transistor turns on until the input signal exceeds $\\pm 0.7\\text{ V}$, which leaves a flat step right through every zero crossing (**crossover distortion**), even though zero idle current allows $78.5\\%$ peak efficiency. **Class AB** applies a small quiescent bias so both transistors stay barely conducting at zero input, wiping out crossover distortion while keeping efficiency far above Class A.\n2. Recall the oscillator rules: the **Barkhausen criterion** states that a feedback loop sustains a steady sine wave only when loop gain magnitude equals unity ($|A\\beta| = 1$) and net loop phase shift equals $0^\\circ$ (or $360^\\circ$). To tell the two classic inductor-capacitor (LC) radio-frequency oscillators apart, link **C**olpitts to a split **C**apacitor divider ($C_1, C_2$), leaving **Hartley** with the split or tapped inductor ($L_1, L_2$)."
        },
        {
          "type": "concept",
          "title": "555 Timer Circuits (Monostable & Astable)",
          "body": "The classic **555 timer integrated circuit (IC)** uses two internal comparators (set at $\\frac{1}{3}V_{CC}$ and $\\frac{2}{3}V_{CC}$), a flip-flop, and a discharge transistor to build accurate timing pulses or square-wave clocks using just external resistors and a capacitor. In **monostable (one-shot)** mode, one trigger pulse creates one fixed-width output pulse. In **astable (free-running)** mode, it re-triggers itself endlessly to generate a continuous rectangular wave.",
          "formulas": [
            {
              "label": "555 Timer Monostable Pulse Width & Astable Frequency",
              "eq": "\\begin{aligned}T_{\\text{mono}} &= 1.1\\,R C \\\\t_H &= 0.693\\,(R_A + R_B)C, \\quad t_L = 0.693\\,R_B C \\\\f_{\\text{ast}} &= \\frac{1.44}{(R_A + 2R_B)C}, \\quad D = \\frac{R_A + R_B}{R_A + 2R_B}\\end{aligned}",
              "vars": [
                [
                  "$T_{\\text{mono}}$",
                  "single output pulse duration in **monostable (one-shot)** mode (seconds, with $R$ in $\\Omega$ and $C$ in $\\text{F}$)"
                ],
                [
                  "$t_H, t_L$",
                  "HIGH charging interval (through $R_A + R_B$) and LOW discharging interval (through $R_B$ only) in **astable** mode (note $0.693 \\approx \\ln 2$)"
                ],
                [
                  "$f_{\\text{ast}}, D$",
                  "free-running oscillation frequency in hertz (using standard datasheet constant $1.44 \\approx 1/\\ln 2$) and duty cycle $D = t_H / (t_H + t_L)$ (always **$> 50\\%$** in the basic astable circuit)"
                ]
              ],
              "steps": [
                "Convert resistances into ohms ($1\\text{ k}\\Omega = 10^3\\,\\Omega$) and capacitance into farads ($1\\,\\mu\\text{F} = 10^{-6}\\text{ F}$) so the $RC$ product is cleanly in seconds.",
                "For **monostable** mode, multiply $1.1 \\times R \\times C$ (note $1.1 \\approx \\ln 3$ because the capacitor charges from $0$ up to $\\frac{2}{3}V_{CC}$).",
                "For **astable** mode, remember $R_B$ is doubled in $(R_A + 2R_B)C$ because the capacitor charges through **both** $R_A + R_B$ and discharges through $R_B$ alone; divide $1.44$ by $(R_A + 2R_B)C$ for frequency in hertz."
              ],
              "variations": [
                "**Achieving a duty cycle under $50\\%$:** Place a signal diode across $R_B$ so charging bypasses $R_B$ (passing through $R_A$ alone), letting engineers dial duty cycle below $50\\%$."
              ],
              "example": "A **monostable** 555 with $R = 100\\text{ k}\\Omega$ and $C = 10\\,\\mu\\text{F}$ gives $RC = 1.0\\text{ s}$ and $T_{\\text{mono}} = \\mathbf{1.10\\text{ s}}$. An **astable** 555 with $R_A = 10\\text{ k}\\Omega$, $R_B = 20\\text{ k}\\Omega$, and $C = 0.01\\,\\mu\\text{F}$ has $(R_A + 2R_B)C = 50{,}000 \\times 10^{-8} = 5\\times 10^{-4}\\text{ s}$, giving $f_{\\text{ast}} = 1.44 / (5\\times 10^{-4}) = \\mathbf{2.88\\text{ kHz}}$ and duty cycle $D = 30/50 = \\mathbf{60.0\\%}$.",
              "trap": "Never forget the **`2`** on **$R_B$** in $(R_A + 2R_B)C$! Because $R_B$ carries current during *both* charge and discharge, swapping $R_A$ and $R_B$ changes both the frequency and duty cycle.",
              "problem": "Calculate (a) the pulse width of a **555 monostable** timer using $R = 100\\text{ k}\\Omega$ and $C = 10\\,\\mu\\text{F}$, and (b) the frequency and duty cycle of a **555 astable** timer using $R_A = 10\\text{ k}\\Omega$, $R_B = 20\\text{ k}\\Omega$, and $C = 0.01\\,\\mu\\text{F}$.",
              "answer": "(a) **$T_{\\text{mono}} = 1.10\\text{ s}$**; (b) **$f_{\\text{ast}} = 2{,}880\\text{ Hz}$ ($2.88\\text{ kHz}$)** and duty cycle **$D = 60.0\\%$**.",
              "walkthrough": "1. **Solve the monostable pulse width:** Convert $R = 100\\text{ k}\\Omega = 10^5\\,\\Omega$ and $C = 10\\,\\mu\\text{F} = 10^{-5}\\text{ F}$. Multiply to get $RC = 10^5 \\times 10^{-5} = 1.0\\text{ s}$, then multiply by $1.1$: $T_{\\text{mono}} = 1.1 \\times 1.0\\text{ s} = \\mathbf{1.10\\text{ s}}$.\n2. **Solve the astable resistance-capacitance sum:** Convert $R_A = 10{,}000\\,\\Omega$, $R_B = 20{,}000\\,\\Omega$, and $C = 0.01\\,\\mu\\text{F} = 1.0 \\times 10^{-8}\\text{ F}$. Compute $R_A + 2R_B = 10{,}000 + 2(20{,}000) = 50{,}000\\,\\Omega$, then multiply by $C$: $50{,}000 \\times 10^{-8} = 5.0 \\times 10^{-4}\\text{ s}$.\n3. **Compute frequency and duty cycle:** Using the standard datasheet formula, $f_{\\text{ast}} = \\frac{1.44}{5.0 \\times 10^{-4}\\text{ s}} = \\mathbf{2{,}880\\text{ Hz}} = \\mathbf{2.88\\text{ kHz}}$ (exact $\\ln 2$ gives $2{,}885.4\\text{ Hz}$). Duty cycle is $D = \\frac{R_A + R_B}{R_A + 2R_B} = \\frac{10 + 20}{10 + 40} = \\frac{30}{50} = 0.60 = \\mathbf{60.0\\%}$ (always above $50\\%$ without a bypass diode)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Active Filter Responses: Butterworth vs. Chebyshev vs. Bessel",
          "headers": [
            "Filter Alignment",
            "Passband Flatness & Ripple",
            "Roll-Off Steepness & Phase / Pulse Behavior"
          ],
          "rows": [
            [
              "**Butterworth**",
              "**Maximally flat** passband (zero ripple)",
              "Balanced, moderate roll-off (**$-20n\\text{ dB/decade}$** for filter order $n$); the go-to general-purpose audio and anti-aliasing filter."
            ],
            [
              "**Chebyshev** (Type I / Type II)",
              "Allows **intentional ripple** (Type I: passband ripple; Type II: stopband ripple)",
              "**Steepest roll-off** near cutoff for a given filter order $n$, making it ideal for tight radio-frequency (RF) channel separation—but introduces heavier phase distortion and step-response ringing."
            ],
            [
              "**Bessel** (Thomson)",
              "Smooth, **rounded knee** (no ripple)",
              "**Linear phase (constant group delay)**—every frequency component travels through with the same time delay, giving the **best square-wave/pulse shape preservation** with minimal overshoot, at the cost of the gentlest roll-off."
            ]
          ],
          "note": "Remember the classic filter tradeoff triad: **Butterworth = Flat amplitude**, **Chebyshev = Sharpest cliff (with ripple)**, **Bessel = Cleanest pulses (linear phase)**.",
          "problem": "Compare **Butterworth**, **Chebyshev**, and **Bessel** active filters: which gives a **maximally flat passband**, which achieves the **steepest transition roll-off** for a fixed order (at the expense of ripple), and which best preserves **square-wave pulse shape**?",
          "answer": "**Butterworth** = maximally flat passband (zero ripple); **Chebyshev** = steepest roll-off for a given order (trades ripple for steepness); **Bessel** = best pulse shape preservation (linear phase / constant group delay).",
          "walkthrough": "1. **Match flatness and steepness priorities:** When an engineer wants zero gain variation inside the passband, **Butterworth** delivers a maximally flat magnitude curve with moderate $-20n\\text{ dB/decade}$ roll-off. When the top priority is slicing off an unwanted nearby frequency as sharply as possible without adding extra op-amp stages, **Chebyshev** achieves the steepest roll-off by accepting passband ripple (Type I) or stopband ripple (Type II).\n2. **Match time-domain pulse fidelity:** Sharp frequency-domain filters delay different sine-wave harmonics unequally, causing square waves to ring and overshoot. **Bessel** optimizes **linear phase (constant group delay)** so all harmonics emerge together in time, keeping digital pulses crisp."
        }
      ]
    },
    {
      "id": "ind-elec-power",
      "heading": "3. Industrial & Power Electronics: Thyristors, Converters & Drives",
      "lead": "Power electronics replaces wasteful heat-dissipating resistors with rapid semiconductor switches, controlling kilowatts of motor speed, lighting, and direct-current (DC) power with very little wasted energy.",
      "blocks": [
        {
          "type": "concept",
          "title": "Silicon Controlled Rectifiers (SCRs), DC Choppers & Pulse-Width Modulation (PWM) Inverters",
          "body": "A **silicon controlled rectifier (SCR)** is a four-layer (`PNPN`) latching power switch. Once its anode is positive relative to its cathode and a short current pulse hits the gate, the SCR snaps ON and **latches** closed. Even after you remove the gate signal, it stays locked ON until the main anode current drops below its **holding current ($I_H$)**.",
          "formulas": [
            {
              "label": "Single-Phase Full-Wave Silicon Controlled Rectifier (SCR) Phase Control ($\\alpha$)",
              "eq": "V_{\\text{dc}} = \\frac{V_m}{\\pi}(1 + \\cos\\alpha) \\;(\\text{resistive load}), \\quad V_{\\text{dc}} = \\frac{2V_m}{\\pi}\\cos\\alpha \\;(\\text{continuous inductive load})",
              "vars": [
                [
                  "$\\alpha$",
                  "**firing (delay) angle** measured from the alternating-current (AC) zero crossing ($\\alpha = 0^\\circ$ acts like a full-ON diode bridge; $\\alpha = 180^\\circ$ blocks the entire wave)"
                ],
                [
                  "$V_m = \\sqrt{2}\\,V_{\\text{rms}}$",
                  "peak alternating-current (AC) supply voltage"
                ],
                [
                  "$I_L > I_H$",
                  "**latching current ($I_L$)** needed during turn-ON is always larger than **holding current ($I_H$)** needed to keep the silicon controlled rectifier (SCR) conducting"
                ]
              ],
              "steps": [
                "Inspect the load type carefully before picking a formula. A **purely resistive load** (or an inductive load protected by a **freewheeling diode**) shuts off cleanly at $180^\\circ$ and uses $V_{\\text{dc}} = \\frac{V_m}{\\pi}(1 + \\cos\\alpha)$.",
                "A **highly inductive load without a freewheeling diode** forces continuous current past $180^\\circ$ into the negative portion of the AC wave and uses $V_{\\text{dc}} = \\frac{2V_m}{\\pi}\\cos\\alpha$. Notice that when $\\alpha > 90^\\circ$, $\\cos\\alpha$ turns negative, meaning $V_{\\text{dc}} < 0$ and the bridge operates as a regenerative **inverter** returning power to the AC grid.",
                "If the problem specifies a **half-wave** controlled rectifier feeding a resistive load, simply take half of the full-wave expression: $V_{\\text{dc,half}} = \\frac{V_m}{2\\pi}(1 + \\cos\\alpha)$."
              ],
              "variations": [
                "**Why a freewheeling diode protects inductive loads:** Connected backward across an inductive coil, a freewheeling diode gives the coil's stored magnetic energy ($\\frac{1}{2}LI^2$) a safe circulating path when the SCR blocks. This prevents destructive $L\\,di/dt$ voltage spikes and stops the load voltage from swinging negative.",
                "**Natural versus forced commutation:** On an AC supply, the voltage naturally reverses every half-cycle and drops current below $I_H$ automatically (**natural or line commutation**). On a DC supply, current never reverses by itself, so an SCR requires extra turn-off circuitry (**forced commutation**) or replacement with a self-commutated switch such as an insulated-gate bipolar transistor (IGBT) or power metal-oxide-semiconductor field-effect transistor (MOSFET)."
              ],
              "example": "A single-phase full-wave silicon controlled rectifier (SCR) bridge drives a purely resistive heater from an AC peak voltage of $V_m = 311\\text{ V}$ at a firing angle of $\\alpha = 60^\\circ$. Using $\\cos 60^\\circ = 0.5$, the average direct-current output is $V_{\\text{dc}} = \\frac{311}{\\pi}(1 + 0.5) = \\frac{466.5}{3.14159} \\approx \\mathbf{148.5\\text{ V}}$.",
              "trap": "Once a standard silicon controlled rectifier (SCR) is latched ON, removing the gate voltage or even driving the gate negative will **not** turn it OFF! Only dropping the main anode current below the holding current $I_H$ (commutation) turns an ordinary SCR off.",
              "problem": "A single-phase full-wave SCR bridge drives a resistive load from an AC source with peak voltage $V_m = 311\\text{ V}$ at firing angle $\\alpha = 60^\\circ$. Compute the average DC output voltage $V_{\\text{dc}}$, and state what happens if the gate trigger signal is removed immediately after turn-on.",
              "answer": "**$V_{\\text{dc}} = 148.5\\text{ V}$**; the SCR **stays latched ON** until the AC zero crossing drops anode current below its holding current $I_H$.",
              "walkthrough": "1. Identify the given values and choose the matching phase-control formula: we have a single-phase full-wave silicon controlled rectifier (SCR) bridge feeding a **purely resistive** load, with peak alternating-current (AC) voltage $V_m = 311\\text{ V}$ (already a peak value, so do not multiply by $\\sqrt{2}$) and firing angle $\\alpha = 60^\\circ$. Because the load is purely resistive, current stops at each $180^\\circ$ zero crossing, so $V_{\\text{dc}} = \\frac{V_m}{\\pi}(1 + \\cos\\alpha)$ applies.\n2. Evaluate the cosine factor: $\\cos(60^\\circ) = 0.5$, so $1 + \\cos(60^\\circ) = 1 + 0.5 = 1.5$.\n3. Substitute $V_m = 311\\text{ V}$ and compute every arithmetic step: $V_{\\text{dc}} = \\frac{311\\text{ V} \\times 1.5}{\\pi} = \\frac{466.5\\text{ V}}{3.14159} \\approx \\mathbf{148.5\\text{ V}}$.\n4. Explain gate removal: once anode current rises above the SCR's latching current $I_L$, internal regenerative feedback inside the four-layer `PNPN` structure holds the switch closed. Removing the gate pulse has no effect—the SCR stays ON until the AC supply reaches zero and drops anode current below the holding current $I_H$."
            },
            {
              "label": "Direct-Current (DC-DC) Converters (Buck, Boost, Buck-Boost) & Variable-Frequency Drive (VFD) $V/f$ Control",
              "eq": "V_{o,\\text{buck}} = D\\,V_{\\text{in}}, \\quad V_{o,\\text{boost}} = \\frac{V_{\\text{in}}}{1 - D}, \\quad |V_{o,\\text{buck-boost}}| = \\frac{D}{1 - D}\\,V_{\\text{in}}",
              "vars": [
                [
                  "$D = t_{\\text{on}} / T$",
                  "**duty cycle** ($0 < D < 1$), representing the fraction of each switching period the transistor stays ON under pulse-width modulation (PWM)"
                ],
                [
                  "$V_{\\text{in}}, V_o$",
                  "input direct-current (DC) bus voltage and average filtered output DC voltage in continuous conduction mode"
                ],
                [
                  "$V / f = \\text{constant}$",
                  "variable-frequency drive (VFD) inverter control rule that keeps an induction motor's air-gap magnetic flux and rated torque steady across speeds"
                ]
              ],
              "steps": [
                "Match the converter name to its voltage conversion behavior: a **Buck** converter steps voltage **down** ($V_o < V_{\\text{in}}$), a **Boost** converter steps voltage **up** ($V_o > V_{\\text{in}}$), and a **Buck-Boost** converter can step voltage either up or down while **inverting the output polarity**.",
                "Plug the decimal duty cycle $D$ (for example, $25\\% = 0.25$) into the matching formula to find $V_o$, or rearrange to solve for the needed duty cycle (such as $D = 1 - V_{\\text{in}} / V_o$ for a Boost converter).",
                "For an ideal lossless converter, input power equals output power ($V_{\\text{in}} I_{\\text{in}} = V_o I_o$). Stepping voltage UP automatically steps average output current DOWN, just like an ideal alternating-current (AC) transformer."
              ],
              "variations": [
                "**The four power-converter families:** A **rectifier** converts AC to DC, an **inverter** converts DC to AC, a **chopper (DC-DC converter)** converts fixed DC to variable DC, and a **cycloconverter or AC voltage controller** converts AC to AC.",
                "**Real-world Boost converter ceiling:** In theory $V_{\\text{in}} / (1 - D)$ grows toward infinity as $D$ approaches $1$, but in a real circuit inductor winding resistance causes heavy $I^2 R$ drops and excessive peak switch currents if you push $D$ close to $1$."
              ],
              "example": "An ideal **Buck** converter stepping down $48\\text{ V}$ at duty cycle $D = 0.25$ produces $V_o = 0.25 \\times 48\\text{ V} = \\mathbf{12\\text{ V}}$. An ideal **Boost** converter stepping up $12\\text{ V}$ at duty cycle $D = 0.60$ produces $V_o = 12\\text{ V} / (1 - 0.60) = 12\\text{ V} / 0.40 = \\mathbf{30\\text{ V}}$.",
              "trap": "Never mix up a **rectifier** (AC to DC) with an **inverter** (DC to AC), and do not forget that a basic **Buck-Boost** converter produces a **negative (inverted)** output voltage relative to common ground!",
              "problem": "An ideal **Buck** chopper runs from $48\\text{ V}$ at duty cycle $D = 0.25$, while an ideal **Boost** chopper runs from $12\\text{ V}$ at $D = 0.60$. Find both output voltages, and state why a VFD inverter holds **$V/f$ constant** below base speed.",
              "answer": "Buck output **$V_o = 12\\text{ V}$**; Boost output **$V_o = 30\\text{ V}$**; holding **$V/f$ constant** maintains steady motor air-gap magnetic flux, preventing both iron-core saturation and torque loss.",
              "walkthrough": "1. Solve the **Buck** (step-down) direct-current (DC-DC) chopper: we are given $V_{\\text{in}} = 48\\text{ V}$ and duty cycle $D = 0.25$. In continuous conduction mode, $V_{o,\\text{buck}} = D\\,V_{\\text{in}} = 0.25 \\times 48\\text{ V} = \\mathbf{12\\text{ V}}$ (confirming it stepped down below $48\\text{ V}$).\n2. Solve the **Boost** (step-up) chopper: we are given $V_{\\text{in}} = 12\\text{ V}$ and duty cycle $D = 0.60$. First compute the denominator $1 - D = 1 - 0.60 = 0.40$. Then divide: $V_{o,\\text{boost}} = \\frac{12\\text{ V}}{0.40} = \\mathbf{30\\text{ V}}$ (confirming it stepped up above $12\\text{ V}$).\n3. Explain the variable-frequency drive (VFD) constant-$V/f$ rule: from Faraday's Law for an induction motor stator ($E \\approx 4.44 f N \\Phi$), magnetic air-gap flux is proportional to $E/f \\approx V/f$. If the drive lowers frequency $f$ to slow the motor without lowering voltage $V$ in the same ratio, magnetic flux spikes, saturating the steel core and overheating the windings; lowering voltage too much starves flux and collapses motor torque."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Power Semiconductor Device Selector (Industrial Electronics Tiebreaker)",
          "headers": [
            "Device",
            "Control & Conduction",
            "Turn-Off Behavior & Typical Role"
          ],
          "rows": [
            [
              "**Silicon Controlled Rectifier (SCR)**",
              "Current-pulse gate; **unidirectional** current flow",
              "Latches ON and turns OFF only through **commutation** ($I_A < I_H$). Used in multi-megawatt high-voltage direct-current (HVDC) links and heavy controlled rectifiers."
            ],
            [
              "**Triode for Alternating Current (TRIAC)**",
              "Gate pulse; **bidirectional** (conducts on both AC half-cycles)",
              "Acts like two silicon controlled rectifiers wired back-to-back in anti-parallel; used in light dimmers, AC fan speed controls, and low-to-medium-power heaters."
            ],
            [
              "**Diode for Alternating Current (DIAC)**",
              "**No gate**; bidirectional breakover diode",
              "Breaks over symmetrically around $\\pm 30\\text{ V}$ to deliver sharp, matched trigger pulses to a TRIAC on both positive and negative AC half-cycles."
            ],
            [
              "**Gate Turn-Off Thyristor (GTO)**",
              "Positive current pulse turns ON; **negative** gate pulse turns OFF",
              "Eliminates bulky forced-commutation capacitor banks in high-power rail traction drives and large industrial inverters."
            ],
            [
              "**Power Metal-Oxide-Semiconductor Field-Effect Transistor (Power MOSFET)**",
              "**Voltage-driven** insulated gate; unipolar device",
              "Fully gate-controlled ON and OFF at the **highest switching speeds** ($100\\text{ kHz}$ to several megahertz); ideal for low-to-medium-voltage switch-mode power supplies (SMPS) and DC-DC choppers."
            ],
            [
              "**Insulated-Gate Bipolar Transistor (IGBT)**",
              "**Voltage-driven** insulated gate plus a bipolar power path",
              "Fully gate-controlled ON and OFF; merges a **MOSFET's easy voltage drive** with a **bipolar transistor's low voltage drop at high voltage and current**—the number-one switch for **variable-frequency drives (VFDs), electric vehicles (EVs), and solar inverters** ($1\\text{ to }50\\text{ kHz}$)."
            ]
          ],
          "problem": "Why is the **IGBT** preferred over both **Power MOSFETs** and **SCRs** in medium-to-high-power Variable Frequency Drives (VFDs), and what pairs with a **TRIAC** to trigger AC dimmers symmetrically?",
          "answer": "An **insulated-gate bipolar transistor (IGBT)** combines easy voltage-controlled switching (full gate turn-on and turn-off, unlike an SCR) with low conduction voltage drop at high voltage and current (unlike high-voltage silicon MOSFETs). A **diode for alternating current (DIAC)** triggers a **triode for alternating current (TRIAC)** symmetrically.",
          "walkthrough": "1. Compare the three power switches for a medium-to-high-power variable-frequency drive (VFD) operating around $480\\text{ V}$ to $1{,}200\\text{ V}$ and tens or hundreds of amperes: standard silicon **power MOSFETs** suffer steeply rising on-state resistance $R_{DS(\\text{on})}$ at high blocking voltages, wasting excessive $I^2 R$ heat. Standard **silicon controlled rectifiers (SCRs)** cannot be turned off by their gate, making pulse-width modulation (PWM) impractical. The **insulated-gate bipolar transistor (IGBT)** solves both problems by pairing a simple voltage-driven MOS gate with a low-drop bipolar output stage.\n2. Match the alternating-current (AC) dimmer trigger device: a **diode for alternating current (DIAC)** has no gate terminal and breaks over at the same threshold voltage in both polarities, sending symmetrical firing pulses into the gate of a **triode for alternating current (TRIAC)** on every positive and negative half-cycle."
        },
        {
          "type": "table",
          "caption": "Linear Regulators (78xx / 79xx) vs. Switching DC–DC Converters (Buck, Boost, Buck–Boost)",
          "headers": [
            "Regulator Family",
            "Output Equation / Polarity",
            "Efficiency, Heat Loss & Best Use"
          ],
          "rows": [
            [
              "**78xx Series** (Linear, Positive)",
              "Fixed **positive** step-down (`7805` = $+5\\text{ V}$, `7812` = $+12\\text{ V}$)",
              "Acts like an automatic series resistor burning $P_{\\text{loss}} = (V_{\\text{in}} - V_{\\text{out}})I_o$ as heat; efficiency $\\eta \\approx V_{\\text{out}}/V_{\\text{in}}$ (poor for big drops), **zero switching ripple**, ultra-simple for low-current analog rails."
            ],
            [
              "**79xx Series** (Linear, Negative)",
              "Fixed **negative** step-down (`7905` = $-5\\text{ V}$, `7912` = $-12\\text{ V}$)",
              "Mirror counterpart of `78xx` for negative op-amp supply rails (input must be at least $\\sim 2\\text{–}2.5\\text{ V}$ more negative than output to cover dropout voltage)."
            ],
            [
              "**Buck Converter** (Switching)",
              "$V_o = D\\,V_{\\text{in}}$ (**step-down**, same polarity)",
              "High-frequency pulse-width modulation (PWM) + LC filter gives **$85\\text{–}95\\%$ efficiency** with tiny heat loss; standard for stepping `12 V` or `24 V` down to `5 V` or `3.3 V`."
            ],
            [
              "**Boost Converter** (Switching)",
              "$V_o = \\frac{V_{\\text{in}}}{1 - D}$ (**step-up**, same polarity)",
              "Stores energy in an inductor and boosts voltage above $V_{\\text{in}}$ at high efficiency; used in solar maximum power point tracking (MPPT) stages and battery-powered LED drivers."
            ],
            [
              "**Buck–Boost Converter** (Switching)",
              "$V_o = -V_{\\text{in}}\\frac{D}{1 - D}$ (**inverting** step-up or step-down)",
              "Steps magnitude **down** ($D < 0.5$) or **up** ($D > 0.5$) while **inverting output polarity** (negative relative to ground); useful when a battery swings above and below the target rail magnitude."
            ]
          ],
          "note": "As an everyday analogy (not a literal mechanical valve), a **linear regulator** wastes excess voltage like partially squeezing a garden-hose nozzle to slow flow (turning pressure drop into heat), whereas a **switching converter** pulses full flow on and off rapidly and smooths the pulses in a reservoir (inductor + capacitor) so very little energy turns into heat—the analogy stops short because water pipes lack magnetic induction energy storage.",
          "problem": "A circuit needs $+5\\text{ V}$ at $1.0\\text{ A}$ from a $+12\\text{ V}$ DC battery. Compare heat wasted and efficiency using a **`7805` linear regulator** versus a **`90%`-efficient Buck converter**, and state what **`7912`** outputs plus what voltage an ideal **Buck–Boost** gives for $V_{\\text{in}} = +12\\text{ V}, D = 0.40$.",
          "answer": "`7805`: **$7.0\\text{ W}$ wasted as heat, $\\eta = 41.7\\%$**. `90%` Buck: **$0.56\\text{ W}$ heat** ($12.6\\times$ less heat!). **`7912`** outputs **$-12\\text{ V}$**. Ideal Buck–Boost ($V_{\\text{in}} = 12\\text{ V}, D = 0.40$) outputs **$-8.0\\text{ V}$**.",
          "walkthrough": "1. **Calculate `7805` linear-regulator loss and efficiency:** Output power is $P_o = 5\\text{ V} \\times 1.0\\text{ A} = 5.0\\text{ W}$. Because the `7805` draws the same $1.0\\text{ A}$ from the $12\\text{ V}$ battery, input power is $P_{\\text{in}} = 12\\text{ V} \\times 1.0\\text{ A} = 12.0\\text{ W}$. Excess power burns directly as heat: $P_{\\text{heat}} = (12 - 5)(1.0) = \\mathbf{7.0\\text{ W}}$, giving efficiency $\\eta = 5.0 / 12.0 = \\mathbf{41.7\\%}$.\n2. **Compare with a `90%`-efficient Buck converter:** For the same $P_o = 5.0\\text{ W}$, input power drops to $P_{\\text{in}} = 5.0 / 0.90 = 5.56\\text{ W}$, so wasted heat is only $5.56 - 5.0 = \\mathbf{0.56\\text{ W}}$ (roughly $7.0 / 0.556 = \\mathbf{12.6\\times}$ less heat than the `7805`!).\n3. **Verify `7912` and Buck–Boost polarity:** The **`79xx`** prefix denotes fixed **negative** linear regulators, so **`7912`** outputs **$-12\\text{ V}$** (requiring an input more negative than about $-14.5\\text{ V}$). For the inverting Buck–Boost at $V_{\\text{in}} = 12\\text{ V}, D = 0.40$: $V_o = -12\\left(\\frac{0.40}{1 - 0.40}\\right) = -12\\left(\\frac{0.40}{0.60}\\right) = \\mathbf{-8.0\\text{ V}}$."
        }
      ]
    },
    {
      "id": "comms-analog-mod",
      "heading": "4. Electronic Communications: Decibels, Noise, AM & FM",
      "lead": "Sending voice or data reliably across miles of air or cable requires boosting weak signals above thermal noise and shifting low-frequency baseband messages onto high-frequency radio-frequency (RF) carriers.",
      "blocks": [
        {
          "type": "concept",
          "title": "Decibels, Thermal Noise, Amplitude Modulation (AM) & Frequency Modulation (FM)",
          "body": "Modulation places a low-frequency message signal ($f_m$, such as voice or audio) onto a high-frequency radio-frequency (RF) carrier wave ($f_c$). This keeps antennas down to practical physical sizes (since a half-wave antenna needs length $L = \\lambda / 2$) and lets dozens of stations share the airwaves on separate frequency channels without interfering with one another.",
          "formulas": [
            {
              "label": "Decibels (dB, dBm, dBW), Thermal Noise & Friis Noise Figure",
              "eq": "G_{\\text{dB}} = 10\\log_{10}\\frac{P_2}{P_1} = 20\\log_{10}\\frac{V_2}{V_1}, \\quad P_{\\text{dBm}} = 10\\log_{10}\\frac{P}{1\\text{ mW}}, \\quad N = k T B",
              "vars": [
                [
                  "$P_{\\text{dBm}}, P_{\\text{dBW}}$",
                  "absolute power referenced to **$1\\text{ mW}$** (`dBm`) or **$1\\text{ W}$** (`dBW`); because $1\\text{ W} = 1{,}000\\text{ mW}$ ($+30\\text{ dB}$), **$P_{\\text{dBm}} = P_{\\text{dBW}} + 30$**"
                ],
                [
                  "$k, T, B$",
                  "Boltzmann's constant ($1.38 \\times 10^{-23}\\text{ J/K}$), absolute temperature in kelvin ($\\text{K}$), and receiver noise bandwidth in hertz ($\\text{Hz}$)"
                ],
                [
                  "$F_{\\text{tot}}$ (Friis formula)",
                  "$F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2} + \\cdots$, proving that the **first receiver stage (the low-noise amplifier, LNA)** dominates overall system noise"
                ]
              ],
              "steps": [
                "Choose the correct logarithm multiplier: use **$10\\log_{10}$** for **power** ratios and **$20\\log_{10}$** for **voltage or current** ratios (provided both measurements are taken across equal impedances).",
                "Cascade amplifier gains and cable losses along a link by simple **addition and subtraction in decibels** (`+3 dB` roughly doubles power, `+10 dB` multiplies power by $10$, and `-3 dB` cuts power in half).",
                "Before plugging numbers into Friis's cascaded noise factor equation $F_{\\text{tot}}$, always convert every stage's decibel gain and noise figure back into **linear ratios** using $10^{\\text{dB}/10}$."
              ],
              "variations": [
                "**Handy absolute power anchors:** `0 dBm = 1 mW`, `10 dBm = 10 mW`, `20 dBm = 100 mW`, and `30 dBm = 1 W = 0 dBW`.",
                "**Why engineers mount a low-noise amplifier (LNA) right next to the antenna:** In Friis's formula, noise from stage 2 ($F_2 - 1$) is divided by the first-stage power gain $G_1$. Putting a high-gain, low-noise amplifier ahead of a lossy coaxial feedline prevents the cable loss from ruining the receiver's total noise figure."
              ],
              "example": "A $50\\text{ mW}$ transmitter outputs $10\\log_{10}(50 / 1) \\approx 16.99\\text{ dBm}$. Passing through a coaxial cable with $7.0\\text{ dB}$ of loss reduces the signal to $16.99 - 7.0 = 9.99\\text{ dBm} \\approx \\mathbf{10.0\\text{ dBm}}$, which converts back to $10^{9.99/10} \\approx 9.98\\text{ mW} \\approx \\mathbf{10\\text{ mW}}$.",
              "trap": "Never add two absolute power levels directly in dBm as if they were gains (for example, `10 dBm + 10 dBm` is **not** `20 dBm`)! Convert to milliwatts first: $10\\text{ mW} + 10\\text{ mW} = 20\\text{ mW}$, which equals $10\\log_{10}(20) \\approx \\mathbf{13.0\\text{ dBm}}$ (a $+3\\text{ dB}$ doubling), not $100\\text{ mW}$ (`20 dBm`).",
              "problem": "A wireless transceiver outputs $50\\text{ mW}$ into a coaxial cable with $7\\text{ dB}$ attenuation. Find the output power in **dBm** and **mW**, and explain why the **first stage** of a receiver dominates cascaded Noise Figure.",
              "answer": "**$10.0\\text{ dBm}$ ($10\\text{ mW}$)**; by **Friis's formula**, noise added by later stages is divided by the gain of the first stage ($G_1$), so the first stage's noise factor ($F_1$) dominates total noise.",
              "walkthrough": "1. List the given quantities: transceiver output power is $P_{\\text{in}} = 50\\text{ mW}$ and coaxial cable attenuation (loss) is $L_{\\text{dB}} = 7.0\\text{ dB}$. Converting $P_{\\text{in}}$ into decibels referenced to one milliwatt (`dBm`) lets us subtract the cable loss directly.\n2. Convert $50\\text{ mW}$ into `dBm`: $P_{\\text{in,dBm}} = 10\\log_{10}\\left(\\frac{50\\text{ mW}}{1\\text{ mW}}\\right) = 10(1.69897) = 16.99\\text{ dBm}$.\n3. Subtract the $7.0\\text{ dB}$ cable attenuation: $P_{\\text{out,dBm}} = 16.99\\text{ dBm} - 7.0\\text{ dB} = 9.99\\text{ dBm} \\approx \\mathbf{10.0\\text{ dBm}}$.\n4. Convert back from `dBm` to milliwatts using the inverse base-10 logarithm: $P_{\\text{out}} = 10^{9.9897/10}\\text{ mW} = 10^{0.99897}\\text{ mW} \\approx 9.98\\text{ mW} \\approx \\mathbf{10\\text{ mW}}$ (an exact $7\\text{ dB}$ loss divides linear power by $10^{0.7} \\approx 5.012$, and $50 / 5.012 = 9.98\\text{ mW}$).\n5. Explain cascaded noise using Friis's formula $F_{\\text{tot}} = F_1 + \\frac{F_2 - 1}{G_1} + \\frac{F_3 - 1}{G_1 G_2} + \\cdots$: because stage 1's noise factor $F_1$ enters directly without division while every downstream stage is suppressed by the first-stage power gain $G_1$, the front-end low-noise amplifier (LNA) dominates total receiver noise."
            },
            {
              "label": "Amplitude Modulation (AM): Index, Sideband Power & Single-Sideband (SSB)",
              "eq": "m = \\frac{V_{\\max} - V_{\\min}}{V_{\\max} + V_{\\min}}, \\quad P_t = P_c\\left(1 + \\frac{m^2}{2}\\right), \\quad \\text{BW}_{\\text{AM}} = 2 f_{m,\\max}",
              "vars": [
                [
                  "$m$",
                  "amplitude modulation (AM) modulation index ($0 \\le m \\le 1$); pushing **$m > 1$** causes **overmodulation**, clipping the envelope and splattering interference into neighboring channels"
                ],
                [
                  "$P_c, P_t$",
                  "unmodulated carrier power and total transmitted AM power (combined sideband power equals $P_c m^2 / 2$, split evenly so each individual sideband carries $P_c m^2 / 4$)"
                ],
                [
                  "$f_c \\pm f_m$",
                  "upper sideband ($\\text{USB} = f_c + f_m$) and lower sideband ($\\text{LSB} = f_c - f_m$) flanking the carrier frequency $f_c$"
                ]
              ],
              "steps": [
                "Find the modulation index $m$ either from the oscilloscope envelope peaks via $(V_{\\max} - V_{\\min}) / (V_{\\max} + V_{\\min})$, from the voltage ratio $V_m / V_c$, or by converting a stated modulation percentage into a decimal (such as $80\\% \\to m = 0.80$).",
                "Calculate total transmitted power with $P_t = P_c(1 + m^2 / 2)$ (or total antenna current with $I_t = I_c\\sqrt{1 + m^2 / 2}$). Subtract $P_c$ from $P_t$ to find total sideband power, then divide by $2$ to get the power in one single sideband.",
                "Calculate required bandwidth by multiplying the **highest** modulating audio frequency $f_{m,\\max}$ by $2$ for standard double-sideband full-carrier (DSB-FC) AM, or by $1$ for single-sideband (SSB)."
              ],
              "variations": [
                "**Power efficiency at $100\\%$ modulation ($m = 1$):** Total power reaches $P_t = 1.5 P_c$. That means **$2/3$ ($66.7\\%$)** of the transmitter's power sits in the constant carrier carrying zero message information, while only **$1/3$ ($33.3\\%$)** carries intelligence inside the two sidebands.",
                "**Single-sideband suppressed-carrier (SSB-SC) savings:** Because the upper and lower sidebands are mirror copies and the carrier holds no audio, suppressing the carrier and one sideband cuts required bandwidth in **half** ($\\text{BW} = f_{m,\\max}$) and saves **$83.3\\%$** of transmitted power at $m = 1$ (since one sideband is $0.25 P_c$, which is only $1/6$ of $1.5 P_c$)."
              ],
              "example": "An amplitude modulation (AM) transmitter with carrier power $P_c = 10\\text{ kW}$ modulated at $m = 0.8$ radiates $P_t = 10(1 + 0.8^2 / 2) = 10(1.32) = \\mathbf{13.2\\text{ kW}}$, split into $10\\text{ kW}$ of carrier power, $1.6\\text{ kW}$ in the upper sideband (USB), and $1.6\\text{ kW}$ in the lower sideband (LSB).",
              "trap": "Standard amplitude modulation (AM) bandwidth depends **only on the highest modulating audio frequency $f_{m,\\max}$**—it never depends on the carrier frequency $f_c$ and never changes with modulation index $m$ (so long as $m \\le 1$).",
              "problem": "An AM broadcast station transmits an unmodulated carrier of $P_c = 10\\text{ kW}$ and modulates it with a $5\\text{ kHz}$ tone to $80\\%$ modulation ($m = 0.8$). Find total transmitted power $P_t$, power in **one** sideband, and required AM bandwidth.",
              "answer": "**$P_t = 13.2\\text{ kW}$**, power in one sideband is **$1.6\\text{ kW}$**, and required bandwidth is **$10\\text{ kHz}$**.",
              "walkthrough": "1. List the given amplitude modulation (AM) parameters and convert the percentage to a decimal: unmodulated carrier power $P_c = 10\\text{ kW}$, modulating tone frequency $f_m = 5\\text{ kHz}$, and modulation index $m = 80\\% = 0.80$. Since $m \\le 1$, there is no overmodulation and standard double-sideband full-carrier AM equations apply.\n2. Compute total transmitted power using $P_t = P_c(1 + m^2 / 2)$: first square the modulation index ($0.80^2 = 0.64$), divide by $2$ ($0.64 / 2 = 0.32$), add $1$ ($1 + 0.32 = 1.32$), and multiply by the carrier power: $P_t = 10\\text{ kW} \\times 1.32 = \\mathbf{13.2\\text{ kW}}$.\n3. Find the power in a single sideband: subtract the unchanged carrier power from total power to get combined sideband power ($P_{\\text{SB}} = 13.2\\text{ kW} - 10\\text{ kW} = 3.2\\text{ kW}$), then divide evenly between the upper sideband (USB) and lower sideband (LSB): $P_{\\text{one sideband}} = \\frac{3.2\\text{ kW}}{2} = \\mathbf{1.6\\text{ kW}}$.\n4. Calculate the required AM channel bandwidth: $\\text{BW}_{\\text{AM}} = 2 f_m = 2(5\\text{ kHz}) = \\mathbf{10\\text{ kHz}}$."
            },
            {
              "label": "Frequency Modulation (FM): Modulation Index & Carson's Rule",
              "eq": "m_f = \\frac{\\Delta f}{f_m}, \\quad \\text{BW}_{\\text{Carson}} = 2(\\Delta f + f_m) = 2 f_m (m_f + 1)",
              "diagram": {
                "id": "comms-am-fm-spectrum",
                "caption": "Frequency-spectrum comparison showing an amplitude-modulated signal with a single carrier plus one upper and one lower sideband alongside a frequency-modulated signal that spreads constant total power across multiple sideband pairs inside Carson's bandwidth."
              },
              "vars": [
                [
                  "$\\Delta f$",
                  "peak frequency deviation in hertz or kilohertz, proportional to the **amplitude** (loudness) of the modulating audio signal"
                ],
                [
                  "$f_m$",
                  "highest modulating audio frequency in hertz or kilohertz"
                ],
                [
                  "$m_f$ (also written $\\beta$)",
                  "frequency modulation (FM) modulation index, which **can freely exceed $1$** without causing distortion (narrowband FM uses $m_f \\ll 1$; wideband broadcast FM uses $m_f > 1$)"
                ]
              ],
              "steps": [
                "Ensure peak frequency deviation $\\Delta f$ and modulating frequency $f_m$ share the same frequency unit (both in kilohertz or both in hertz), then compute the FM modulation index $m_f = \\Delta f / f_m$.",
                "Apply **Carson's Rule**, $\\text{BW}_{\\text{Carson}} = 2(\\Delta f + f_m)$, which estimates the practical channel width holding roughly $98\\%$ of the FM signal's sideband power.",
                "Remember the fundamental power contrast with AM: total transmitted **FM power stays strictly constant** whether modulation is off or on, because FM keeps the carrier envelope amplitude constant and simply redistributes fixed carrier power into multiple Bessel sideband pairs."
              ],
              "variations": [
                "**Doubling the modulating message amplitude:** In amplitude modulation (AM), bandwidth stays unchanged (as long as $m \\le 1$), whereas in frequency modulation (FM), louder audio **doubles the peak frequency deviation $\\Delta f$**, doubling $m_f$ and noticeably widening Carson's bandwidth.",
                "**Doubling the modulating frequency $f_m$ (at fixed amplitude):** In AM, bandwidth doubles directly ($2 f_m$). In FM, peak deviation $\\Delta f$ stays fixed so $m_f = \\Delta f / f_m$ is **cut in half**, although Carson's bandwidth $2(\\Delta f + f_m)$ still rises modestly because $f_m$ increased.",
                "**Phase modulation (PM) contrast:** Unlike pure FM (where $\\Delta f$ tracks audio amplitude alone), in **phase modulation (PM)** the frequency deviation increases with **both** the amplitude and the frequency $f_m$ of the modulating signal.",
                "**Standard commercial FM broadcast benchmark:** Commercial stations use maximum deviation $\\Delta f = 75\\text{ kHz}$ and maximum audio frequency $f_m = 15\\text{ kHz}$, yielding $m_f = 5$ and Carson's bandwidth of $180\\text{ kHz}$ tucked comfortably inside each $200\\text{ kHz}$ broadcast channel (leaving $10\\text{ kHz}$ guard bands on each side)."
              ],
              "example": "A commercial frequency modulation (FM) station with peak deviation $\\Delta f = 75\\text{ kHz}$ and maximum audio frequency $f_m = 15\\text{ kHz}$ has modulation index $m_f = 75 / 15 = \\mathbf{5}$ and Carson's bandwidth $\\text{BW} = 2(75 + 15) = 2(90) = \\mathbf{180\\text{ kHz}}$.",
              "trap": "An FM modulation index greater than $1$ (such as $m_f = 5$) is completely **normal** for wideband FM—never call $m_f > 1$ overmodulation! The overmodulation ceiling ($m > 1$) belongs strictly to **amplitude modulation (AM)**.",
              "problem": "A commercial FM transmitter has maximum frequency deviation $\\Delta f = 75\\text{ kHz}$ and maximum audio frequency $f_m = 15\\text{ kHz}$. Find $m_f$ and Carson's bandwidth—and explain what happens to total transmitted power when modulation turns ON.",
              "answer": "**$m_f = 5$** and **$\\text{BW} = 180\\text{ kHz}$**; total transmitted FM power stays **constant** because the carrier amplitude never changes.",
              "walkthrough": "1. List the given frequency modulation (FM) parameters and verify matching units: peak frequency deviation is $\\Delta f = 75\\text{ kHz}$ and maximum modulating audio frequency is $f_m = 15\\text{ kHz}$. Because both are in kilohertz, we can substitute directly into the FM modulation index and Carson's bandwidth equations.\n2. Calculate the FM modulation index $m_f$: divide peak deviation by modulating frequency to get $m_f = \\frac{\\Delta f}{f_m} = \\frac{75\\text{ kHz}}{15\\text{ kHz}} = \\mathbf{5}$ (wideband FM, completely normal without distortion).\n3. Calculate Carson's Rule bandwidth: add $\\Delta f + f_m = 75\\text{ kHz} + 15\\text{ kHz} = 90\\text{ kHz}$, then multiply by $2$ to capture both sides of the carrier: $\\text{BW}_{\\text{Carson}} = 2(90\\text{ kHz}) = \\mathbf{180\\text{ kHz}}$ (which checks against $2 f_m (m_f + 1) = 2(15)(6) = 180\\text{ kHz}$).\n4. State the effect on total transmitted power: because FM encodes audio purely in instantaneous frequency swings while keeping the carrier wave's peak amplitude constant, total radiated power stays **unchanged** when modulation turns ON—fixed power simply shifts out of the carrier line and into the surrounding Bessel sidebands."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Superheterodyne Receiver & Analog Modulation Comparison",
          "headers": [
            "Feature",
            "Amplitude Modulation (AM) Broadcast",
            "Single-Sideband Suppressed-Carrier (SSB-SC)",
            "Frequency Modulation (FM) Broadcast"
          ],
          "rows": [
            [
              "**Standard Intermediate Frequency (IF)**",
              "**$455\\text{ kHz}$**",
              "Custom crystal or mechanical filter intermediate frequency",
              "**$10.7\\text{ MHz}$**"
            ],
            [
              "**Image Frequency** (high-side local oscillator)",
              "$f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$",
              "$f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$",
              "$f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$"
            ],
            [
              "**Channel Bandwidth**",
              "$2 f_m$ (narrow)",
              "$f_m$ (narrowest of all three)",
              "$2(\\Delta f + f_m)$ (wide)"
            ],
            [
              "**Noise Immunity**",
              "Poor, because electrical noise adds directly to signal amplitude",
              "Moderate (narrower bandwidth admits half as much noise as standard AM)",
              "**Excellent**, aided by an amplitude limiter, capture effect, and pre-emphasis with de-emphasis"
            ],
            [
              "**Total Power as Modulation Rises**",
              "Increases up to $1.5 P_c$ at $m = 1$",
              "Proportional to voice energy only (zero during silence)",
              "**Constant** regardless of modulation index $m_f$"
            ]
          ],
          "note": "In a superheterodyne receiver using a high-side local oscillator ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), only the tuned **radio-frequency (RF) preselector amplifier** placed **before** the mixer can block the unwanted **image frequency** $f_s + 2f_{\\text{IF}}$.",
          "problem": "An AM superheterodyne receiver ($f_{\\text{IF}} = 455\\text{ kHz}$, high-side LO) is tuned to a station at $f_s = 1{,}000\\text{ kHz}$. Find the local oscillator frequency $f_{\\text{LO}}$ and the **image frequency** $f_{\\text{img}}$, and name the receiver stage that rejects it.",
          "answer": "**$f_{\\text{LO}} = 1{,}455\\text{ kHz}$** and **$f_{\\text{img}} = 1{,}910\\text{ kHz}$**; it is rejected by the **radio-frequency (RF) preselector amplifier** placed before the mixer.",
          "walkthrough": "1. List the given receiver values: desired amplitude modulation (AM) station frequency is $f_s = 1{,}000\\text{ kHz}$, standard intermediate frequency (IF) is $f_{\\text{IF}} = 455\\text{ kHz}$, and the receiver uses **high-side local oscillator (LO) injection**, meaning the local oscillator tracks above the incoming station by $f_{\\text{IF}}$.\n2. Compute the local oscillator frequency: $f_{\\text{LO}} = f_s + f_{\\text{IF}} = 1{,}000\\text{ kHz} + 455\\text{ kHz} = \\mathbf{1{,}455\\text{ kHz}}$.\n3. Compute the unwanted image frequency using $f_{\\text{img}} = f_s + 2 f_{\\text{IF}}$: first double the intermediate frequency ($2 \\times 455\\text{ kHz} = 910\\text{ kHz}$), then add the desired station frequency ($1{,}000\\text{ kHz} + 910\\text{ kHz} = \\mathbf{1{,}910\\text{ kHz}}$). Notice why this frequency causes trouble: when $1{,}910\\text{ kHz}$ mixes with $1{,}455\\text{ kHz}$, their difference is $1{,}910 - 1{,}455 = 455\\text{ kHz}$, landing squarely inside the IF filter.\n4. Identify the rejecting stage: once the image reaches the mixer, it becomes indistinguishable from the real station inside the $455\\text{ kHz}$ intermediate-frequency strip, so only the tuned **radio-frequency (RF) preselector amplifier** ahead of the mixer can attenuate it."
        },
        {
          "type": "concept",
          "title": "Class-C / Diode AM LC Tuned Tank Flywheel Effect",
          "body": "A high-efficiency **Class-C** radio-frequency (RF) amplifier conducts for **less than $180^\\circ$** of each carrier cycle—pushing short, chopped current pulses rather than a full sine wave—and a **diode AM modulator** passes only one polarity. To turn those brief pulses back into a clean, continuous sinusoidal RF carrier (including its missing **negative RF half-cycle**), engineers connect a parallel inductor-capacitor (**LC**) resonant **tank circuit** across the output. As an everyday analogy (not a literal spinning rotor), this **flywheel effect** works like tapping a playground swing once per cycle: the inductor's magnetic field and the capacitor's electric field trade stored energy back and forth continuously so the missing negative swing completes smoothly on its own—unlike a frictionless mechanical flywheel, real coil resistance gradually damps each oscillation unless fresh carrier pulses top it up.",
          "formulas": [
            {
              "label": "Parallel LC Tuned Tank Resonant Frequency (Flywheel Restoration)",
              "eq": "f_r = \\frac{1}{2\\pi\\sqrt{L C}}",
              "vars": [
                [
                  "$f_r$",
                  "resonant carrier frequency of the parallel LC tank circuit (Hz)"
                ],
                [
                  "$L, C$",
                  "tank inductance (henrys, H) and capacitance (farads, F)"
                ]
              ],
              "steps": [
                "Convert tank inductance to henrys ($1\\,\\mu\\text{H} = 10^{-6}\\text{ H}$) and capacitance to farads ($1\\text{ pF} = 10^{-12}\\text{ F}$).",
                "Multiply $L \\times C$, take the square root, multiply by $2\\pi$, and take the reciprocal to obtain resonant frequency $f_r$ in hertz.",
                "Tune $f_r$ equal to the desired AM carrier frequency $f_c$ so the tank presents high impedance at $f_c$, rejects harmonics, and supplies the missing negative RF half-cycle via stored magnetic-electric energy exchange."
              ],
              "variations": [
                "**Why high quality factor ($Q$) matters:** A high-$Q$ tank loses very little energy per cycle, preserving a nearly pure sine wave envelope even when driven by narrow Class-C current pulses."
              ],
              "example": "A parallel LC tank using $L = 100\\,\\mu\\text{H} = 10^{-4}\\text{ H}$ and $C = 253.3\\text{ pF} = 2.533 \\times 10^{-10}\\text{ F}$ has $LC = 2.533 \\times 10^{-14}\\text{ s}^2$, $\\sqrt{LC} = 1.5915 \\times 10^{-7}\\text{ s}$, and $f_r = 1 / [2\\pi(1.5915 \\times 10^{-7})] = \\mathbf{1{,}000\\text{ kHz}} = \\mathbf{1.00\\text{ MHz}}$—right in the AM broadcast band.",
              "trap": "Do not mistake a diode/Class-C AM tank's output for a half-wave rectified sine wave—the **LC flywheel** actively supplies the **negative half-cycle** using energy stored during the brief positive pulse.",
              "problem": "A Class-C AM transmitter drives a parallel LC tuned tank with $L = 100\\,\\mu\\text{H}$ and $C = 253.3\\text{ pF}$. Find its resonant carrier frequency $f_r$, and explain what circuit action supplies the **negative RF half-cycle** even though the transistor conducts for less than $180^\\circ$.",
              "answer": "**$f_r \\approx 1.00\\text{ MHz}$ ($1{,}000\\text{ kHz}$)**; the **LC tank flywheel effect** continuously swaps stored energy between the inductor's magnetic field and the capacitor's electric field to generate the missing negative RF half-cycle.",
              "walkthrough": "1. **Convert LC components to base SI units:** $L = 100\\,\\mu\\text{H} = 1.0 \\times 10^{-4}\\text{ H}$, and $C = 253.3\\text{ pF} = 2.533 \\times 10^{-10}\\text{ F}$.\n2. **Compute $LC$ and its square root:** Multiply $1.0 \\times 10^{-4} \\times 2.533 \\times 10^{-10} = 2.533 \\times 10^{-14}\\text{ s}^2$. Taking the square root yields $\\sqrt{LC} = 1.59154 \\times 10^{-7}\\text{ s}$.\n3. **Solve resonant frequency $f_r$:** Multiply by $2\\pi$: $2\\pi(1.59154 \\times 10^{-7}) = 9.9999 \\times 10^{-7}\\text{ s}$. Taking the reciprocal gives $f_r = \\mathbf{1{,}000{,}010\\text{ Hz} \\approx 1.00\\text{ MHz}}$.\n4. **Explain the negative half-cycle mechanism:** During the brief positive pulse, current charges the capacitor and energizes the inductor's magnetic field. When the transistor or diode shuts off, the collapsing magnetic field reverses current flow through the capacitor in the **opposite polarity**, supplying the full negative RF half-cycle cleanly."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Communications Transmission Modes: Simplex vs. Half-Duplex vs. Full-Duplex",
          "headers": [
            "Mode",
            "Direction of Signal Flow",
            "Everyday Examples & Key Distinction"
          ],
          "rows": [
            [
              "**Simplex**",
              "**One-way only** (transmitter $\\to$ receiver; never reverses)",
              "Commercial FM/AM radio broadcast, television broadcast, paging—the listener cannot talk back over the same channel."
            ],
            [
              "**Half-Duplex**",
              "**Both ways, one side at a time** (alternating turns)",
              "Two-way walkie-talkies / push-to-talk (PTT) radios, citizen's band (CB) radio, older shared Ethernet hubs—speaking while receiving causes a collision."
            ],
            [
              "**Full-Duplex**",
              "**Both ways simultaneously** at the exact same instant",
              "Landline and mobile telephone calls, switched Ethernet, optical-fiber backbone links—uses separate wires, frequencies, or time/wavelength channels for transmit and receive."
            ]
          ],
          "note": "Board exams sometimes test duplex wording on power-line carrier (PLC) and utility radio dispatch: push-to-talk maintenance radios are **half-duplex**, whereas SCADA telemetry polling over separate TX/RX microwave frequencies is **full-duplex**.",
          "problem": "Classify the transmission mode (Simplex, Half-Duplex, or Full-Duplex) of (a) a commercial FM broadcast tower, (b) a utility crew's push-to-talk handheld radio, and (c) a standard mobile phone call.",
          "answer": "(a) **Simplex** (one-way only); (b) **Half-Duplex** (two-way, one speaker at a time); (c) **Full-Duplex** (two-way simultaneously).",
          "walkthrough": "1. **Commercial FM broadcast tower:** Audio travels strictly one direction from the station antenna to listeners' receivers, with zero return path over that radio channel—making it **Simplex**.\n2. **Push-to-talk (PTT) handheld radio:** Both crew members can speak and listen over the same single frequency, but they must take turns pressing the talk button (**one direction at a time**)—making it **Half-Duplex**.\n3. **Standard mobile phone call:** Both callers can talk and hear each other **at the exact same instant** using paired separate uplink and downlink frequency/time slots—making it **Full-Duplex**."
        }
      ]
    },
    {
      "id": "comms-lines-digital",
      "heading": "5. Transmission Lines, Antennas, Digital Communications & Optical Fiber",
      "lead": "High-frequency signals travel as electromagnetic waves along cables, open space, or glass fibers, where impedance mismatches bounce power backward and sampling and capacity theorems set strict digital speed limits.",
      "blocks": [
        {
          "type": "concept",
          "title": "Voltage Standing Wave Ratio (VSWR), Nyquist-Shannon Limits, Antennas & Fiber Optics",
          "body": "At radio frequencies, even a short coaxial cable behaves like a distributed network of tiny inductors and capacitors with a **characteristic impedance $Z_0 = \\sqrt{L/C}$** (commonly $50\\,\\Omega$ for radio-frequency coaxial cable and $75\\,\\Omega$ for television and video). As an everyday analogy (not an identical physical equation), matching the load impedance to the cable ($Z_L = Z_0$) is like water waves entering a wide open harbor with no seawall—$100\\%$ of the wave energy passes smoothly into the load, whereas a mismatch acts like a wall that bounces part of the wave backward toward the transmitter.",
          "formulas": [
            {
              "label": "Transmission Line Reflection Coefficient ($\\Gamma$), Voltage Standing Wave Ratio (VSWR) & Quarter-Wave Match",
              "eq": "\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}, \\quad \\text{VSWR} = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}, \\quad \\frac{P_{\\text{ref}}}{P_{\\text{inc}}} = |\\Gamma|^2, \\quad Z_q = \\sqrt{Z_0 Z_L}",
              "vars": [
                [
                  "$Z_0, Z_L$",
                  "transmission-line characteristic impedance and terminating load impedance (in ohms, $\\Omega$)"
                ],
                [
                  "$\\Gamma$",
                  "voltage reflection coefficient ($0$ for a perfect match, $+1$ for a pure open circuit, and $-1$ for a pure short circuit)"
                ],
                [
                  "$\\text{VSWR}$",
                  "Voltage Standing Wave Ratio (always $\\ge 1$, ideally **$1:1$** for a perfect match, and approaching $\\infty$ for a pure open or short circuit)"
                ],
                [
                  "$Z_q$",
                  "required characteristic impedance of a quarter-wavelength ($\\lambda/4$) impedance-matching line section placed between two pure resistances"
                ]
              ],
              "steps": [
                "Calculate the voltage reflection coefficient $\\Gamma = (Z_L - Z_0) / (Z_L + Z_0)$ and take its magnitude $|\\Gamma|$. For purely resistive $Z_L$ and $Z_0$, a handy cross-check is that $\\text{VSWR}$ equals the larger resistance divided by the smaller resistance: $\\text{VSWR} = \\max(Z_L/Z_0,\\; Z_0/Z_L)$.",
                "Square the magnitude $|\\Gamma|$ to find the **reflected power fraction** ($|\\Gamma|^2$), and subtract that fraction from $1$ to find the fraction of incident power actually delivered to the load ($1 - |\\Gamma|^2$).",
                "To match two unequal pure resistances $Z_0$ and $Z_L$ at a single operating frequency, insert a quarter-wavelength ($\\lambda/4$) line section whose characteristic impedance is the geometric mean $Z_q = \\sqrt{Z_0 Z_L}$."
              ],
              "variations": [
                "**Working backward from VSWR to $|\\Gamma|$:** Rearranging the standing-wave formula gives $|\\Gamma| = \\frac{\\text{VSWR} - 1}{\\text{VSWR} + 1}$. For instance, $\\text{VSWR} = 3$ immediately implies $|\\Gamma| = 2/4 = 0.5$, meaning $0.5^2 = 25\\%$ of the transmitted power bounces back.",
                "**Quarter-wave stub inversion behavior:** A quarter-wavelength ($\\lambda/4$) line terminated in a **short circuit** looks like an **open circuit** ($\\infty\\,\\Omega$) at its input terminals, while a quarter-wavelength line terminated in an **open circuit** looks like a **short circuit** ($0\\,\\Omega$)."
              ],
              "example": "A $50\\,\\Omega$ coaxial cable feeding a $150\\,\\Omega$ resistive load has reflection coefficient $\\Gamma = (150 - 50) / (150 + 50) = 100 / 200 = \\mathbf{+0.5}$, voltage standing wave ratio $\\text{VSWR} = (1 + 0.5) / (1 - 0.5) = \\mathbf{3.0}$, and reflected power fraction $0.5^2 = 0.25 = \\mathbf{25\\%}$ (leaving $75\\%$ delivered to the load).",
              "trap": "The fraction of reflected **power** is $|\\Gamma|^2$ (squared!), **not** $|\\Gamma|$! When $|\\Gamma| = 0.5$, half of the incident **voltage** reflects back, which carries only $0.5^2 = \\mathbf{25\\%}$ of the incident power.",
              "problem": "A lossless $50\\,\\Omega$ coaxial cable feeds a $150\\,\\Omega$ resistive antenna load. Find the reflection coefficient $\\Gamma$, the **VSWR**, and the percentage of incident power reflected back to the transmitter.",
              "answer": "**$\\Gamma = +0.5$**, **$\\text{VSWR} = 3.0$**, and **$25\\%$** reflected power ($75\\%$ delivered to the antenna).",
              "walkthrough": "1. List the given transmission-line values: characteristic impedance is $Z_0 = 50\\,\\Omega$ and the purely resistive antenna load is $Z_L = 150\\,\\Omega$. Because $Z_L \\neq Z_0$, part of the wave reflects back toward the source.\n2. Calculate the voltage reflection coefficient using $\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}$: compute the numerator $150\\,\\Omega - 50\\,\\Omega = 100\\,\\Omega$ and the denominator $150\\,\\Omega + 50\\,\\Omega = 200\\,\\Omega$, then divide to get $\\Gamma = \\frac{100\\,\\Omega}{200\\,\\Omega} = \\mathbf{+0.5}$.\n3. Calculate the voltage standing wave ratio (VSWR) using $\\text{VSWR} = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|}$: substitute $|\\Gamma| = 0.5$ to get $\\text{VSWR} = \\frac{1 + 0.5}{1 - 0.5} = \\frac{1.5}{0.5} = \\mathbf{3.0}$ (matching the purely resistive shortcut $150\\,\\Omega / 50\\,\\Omega = 3.0$).\n4. Find the reflected power percentage by squaring $|\\Gamma|$ and multiplying by $100\\%$: $\\frac{P_{\\text{ref}}}{P_{\\text{inc}}} = |\\Gamma|^2 = (0.5)^2 = 0.25 = \\mathbf{25\\%}$, which means the remaining $100\\% - 25\\% = 75\\%$ is delivered into the antenna."
            },
            {
              "label": "Nyquist Sampling, Pulse-Code Modulation (PCM) Bit Rate & Shannon-Hartley Channel Capacity",
              "eq": "f_s \\ge 2 f_{\\max}, \\quad R_b = n \\cdot f_s, \\quad C = B \\log_2(1 + \\text{SNR})",
              "vars": [
                [
                  "$f_s, f_{\\max}$",
                  "sampling frequency and highest frequency present in the analog signal (the minimum **Nyquist rate** equals $2 f_{\\max}$)"
                ],
                [
                  "$n, R_b$",
                  "number of bits per pulse-code modulation (PCM) sample (providing $2^n$ quantization levels) and total serial bit rate in bits per second (bps)"
                ],
                [
                  "$C, B, \\text{SNR}$",
                  "maximum theoretical error-free channel capacity (bps), channel bandwidth (Hz), and **linear** signal-to-noise power ratio (never in decibels!)"
                ]
              ],
              "steps": [
                "Apply the Nyquist sampling theorem first: the sampling frequency $f_s$ must be at least twice the highest analog signal frequency ($f_s \\ge 2 f_{\\max}$), and an analog **anti-aliasing low-pass filter** must sit ahead of the sampler to block frequencies above $f_s / 2$.",
                "Compute the pulse-code modulation (PCM) serial bit rate by multiplying bits per sample $n$ by the sampling frequency $f_s$ ($R_b = n \\cdot f_s$). If multiple voice channels share one link using time-division multiplexing (TDM), multiply by the number of channels.",
                "For Shannon-Hartley channel capacity, check the unit of the signal-to-noise ratio (SNR) carefully: if SNR is given in **decibels (dB)**, convert it to a linear power ratio first using $\\text{SNR} = 10^{\\text{SNR}_{\\text{dB}} / 10}$, then evaluate $C = B \\log_2(1 + \\text{SNR})$ (using $\\log_2 x = \\ln x / \\ln 2$ on a standard calculator)."
              ],
              "variations": [
                "**Bit rate versus baud rate:** **Bit rate** ($R_b$, in bits per second) counts raw binary bits sent each second, whereas **baud rate** (symbols per second) counts how many times the signal state changes each second. When a modulation scheme encodes $k$ bits per symbol ($M = 2^k$ distinct states, such as quadrature phase-shift keying where $M = 4$ and $k = 2$), bit rate equals $R_b = k \\times \\text{Baud}$.",
                "**Quantization signal-to-noise gain in PCM:** Adding each extra bit ($+1$ bit per sample) cuts quantization step size in half and improves the pulse-code modulation signal-to-quantization-noise ratio (SQNR) by roughly **$+6.02\\text{ dB}$**, following $\\text{SQNR}_{\\text{dB}} \\approx 6.02 n + 1.76$."
              ],
              "example": "Standard digital telephony limits voice audio to $4\\text{ kHz}$, samples at the Nyquist rate $f_s = 8\\text{ kHz}$, and encodes each sample with $n = 8$-bit pulse-code modulation (PCM), giving $R_b = 8 \\times 8\\text{ kHz} = \\mathbf{64\\text{ kbps}}$. Separately, a $10\\text{ kHz}$ channel with linear signal-to-noise ratio $\\text{SNR} = 15$ has a Shannon-Hartley capacity of $C = 10{,}000 \\log_2(1 + 15) = 10{,}000(4) = \\mathbf{40\\text{ kbps}}$.",
              "trap": "Never plug a signal-to-noise ratio stated in **decibels (dB)** straight into $C = B\\log_2(1 + \\text{SNR})$! Always convert $\\text{SNR}_{\\text{dB}}$ to a linear ratio ($10^{\\text{dB}/10}$) before adding $1$ and taking $\\log_2$.",
              "problem": "A $4\\text{ kHz}$ voice signal is sampled at the Nyquist rate and encoded with $8$-bit PCM. Find its PCM bit rate $R_b$. Separately, find the Shannon capacity $C$ of a $10\\text{ kHz}$ channel with linear $\\text{SNR} = 15$.",
              "answer": "**$R_b = 64\\text{ kbps}$**; Shannon capacity **$C = 40\\text{ kbps}$**.",
              "walkthrough": "1. Solve the pulse-code modulation (PCM) bit rate: the highest voice frequency is $f_{\\max} = 4\\text{ kHz}$ and each sample uses $n = 8\\text{ bits}$. At the minimum Nyquist rate, the sampling frequency must be twice $f_{\\max}$: $f_s = 2 \\times 4\\text{ kHz} = 8\\text{ kHz} = 8{,}000\\text{ samples/s}$.\n2. Multiply the sampling rate by $8\\text{ bits/sample}$: $R_b = n \\cdot f_s = 8\\text{ bits/sample} \\times 8{,}000\\text{ samples/s} = 64{,}000\\text{ bps} = \\mathbf{64\\text{ kbps}}$.\n3. Solve the Shannon-Hartley channel capacity: we are given bandwidth $B = 10\\text{ kHz} = 10{,}000\\text{ Hz}$ and a signal-to-noise ratio (SNR) that is already stated as a **linear** power ratio ($\\text{SNR} = 15$, so no decibel conversion is needed).\n4. Substitute into $C = B \\log_2(1 + \\text{SNR})$: first add $1 + 15 = 16$. Since $2^4 = 16$, we have $\\log_2(16) = 4\\text{ bits/s per Hz}$. Multiply by bandwidth: $C = 10{,}000\\text{ Hz} \\times 4 = 40{,}000\\text{ bps} = \\mathbf{40\\text{ kbps}}$."
            },
            {
              "label": "Wavelength, Half-Wave Dipole, Radio Propagation & Optical Fiber Numerical Aperture (NA)",
              "eq": "\\lambda = \\frac{c}{f}, \\quad L_{\\lambda/2} = \\frac{\\lambda}{2}, \\quad \\text{NA} = \\sqrt{n_1^2 - n_2^2} = n_0\\sin\\theta_a \\;(= \\sin\\theta_a \\text{ in air})",
              "vars": [
                [
                  "$c, f, \\lambda$",
                  "speed of light in free space ($3 \\times 10^8\\text{ m/s}$), radio frequency in hertz (Hz), and free-space wavelength in meters (m)"
                ],
                [
                  "$L_{\\lambda/2}$",
                  "ideal half-wave dipole antenna length (feed impedance $\\approx 73\\,\\Omega$, gain $= 1.64$ or $2.15\\text{ dBi}$); a vertical Marconi monopole over ground uses one-quarter wavelength ($\\lambda / 4$)"
                ],
                [
                  "$n_1, n_2, \\text{NA}$",
                  "optical fiber core refractive index ($n_1$), cladding refractive index ($n_2$, with $n_1 > n_2$), and **numerical aperture (NA)** measuring the fiber's light-gathering cone"
                ]
              ],
              "steps": [
                "Convert the carrier frequency into hertz and divide into the speed of light ($\\lambda = 3 \\times 10^8 / f$), or use the quick megahertz shortcut $\\lambda_{\\text{meters}} = 300 / f_{\\text{MHz}}$. Then divide $\\lambda$ by $2$ for an ideal half-wave dipole, or by $4$ for a quarter-wave vertical monopole.",
                "Match the operating frequency band to its dominant radio propagation mode: **ground (surface) wave** for low-frequency (LF) and medium-frequency (MF) daytime amplitude modulation (AM) broadcasts below $3\\text{ MHz}$; **sky wave** for high-frequency (HF, $3\\text{ to }30\\text{ MHz}$) shortwave radio bouncing off the ionosphere; and **space wave (line-of-sight, LOS)** for very high frequency (VHF), ultra-high frequency (UHF), and microwave links above $30\\text{ MHz}$.",
                "For step-index optical fiber, verify that the core refractive index exceeds the cladding index ($n_1 > n_2$) so total internal reflection traps light inside the core. Compute $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$; when light enters from air ($n_0 = 1$), the acceptance half-angle is $\\theta_a = \\arcsin(\\text{NA})$."
              ],
              "variations": [
                "**Antenna reciprocity:** Any passive antenna displays the exact same directional radiation pattern, gain, and feed-point impedance whether it is transmitting or receiving.",
                "**Advantages of glass optical fiber:** Optical fibers are completely immune to electromagnetic interference (EMI), carry terabits per second over one strand using wavelength-division multiplexing (WDM), and lose as little as $0.2\\text{ dB/km}$ at the $1{,}550\\text{ nm}$ infrared window."
              ],
              "example": "At a radio frequency of $f = 150\\text{ MHz}$, the free-space wavelength is $\\lambda = 300 / 150 = \\mathbf{2.0\\text{ m}}$, so an ideal half-wave dipole antenna has a physical length of $L_{\\lambda/2} = 2.0\\text{ m} / 2 = \\mathbf{1.0\\text{ m}}$.",
              "trap": "In every optical fiber, the inner **core ($n_1$)** must have a **higher** refractive index than the surrounding **cladding ($n_2$)**! Without $n_1 > n_2$, total internal reflection cannot happen and light leaks straight out of the fiber walls.",
              "problem": "Calculate the free-space wavelength $\\lambda$ and ideal physical length of a **half-wave dipole** operating at $150\\text{ MHz}$, and identify which radio wave propagation mode dominates at this VHF frequency.",
              "answer": "**$\\lambda = 2.0\\text{ m}$**, ideal half-wave dipole length is **$1.0\\text{ m}$**, and **space wave (line-of-sight)** propagation dominates.",
              "walkthrough": "1. List the given values and convert megahertz into hertz: carrier frequency is $f = 150\\text{ MHz} = 150 \\times 10^6\\text{ Hz} = 1.5 \\times 10^8\\text{ Hz}$, and the free-space speed of light is $c = 3.0 \\times 10^8\\text{ m/s}$.\n2. Compute the free-space wavelength using $\\lambda = c / f$: substitute both values to get $\\lambda = \\frac{3.0 \\times 10^8\\text{ m/s}}{1.5 \\times 10^8\\text{ Hz}} = \\mathbf{2.0\\text{ m}}$ (matching the megahertz shortcut $300 / 150 = 2.0\\text{ m}$).\n3. Find the ideal half-wave dipole length by dividing the wavelength by $2$: $L_{\\lambda/2} = \\frac{\\lambda}{2} = \\frac{2.0\\text{ m}}{2} = \\mathbf{1.0\\text{ m}}$.\n4. Identify the dominant propagation mode: $150\\text{ MHz}$ falls inside the very high frequency (VHF) band ($30\\text{ to }300\\text{ MHz}$). Waves above $30\\text{ MHz}$ pass straight through the ionosphere instead of bouncing back to Earth, so communication relies on **space-wave (line-of-sight, LOS)** propagation."
            }
          ]
        },
        {
          "type": "alert",
          "title": "Digital Modulation & Multiplexing Cheat Sheet",
          "body": "Board exam objective questions routinely pair digital modulation methods, channel-sharing techniques, and transmission directions:",
          "bullets": [
            "**Digital Modulation:** **Amplitude-shift keying (ASK)** varies carrier amplitude; **frequency-shift keying (FSK)** varies carrier frequency; **phase-shift keying (PSK)**—including binary phase-shift keying (BPSK) and quadrature phase-shift keying (QPSK, which packs **2 bits per symbol**)—varies carrier phase; and **quadrature amplitude modulation (QAM)** varies **both** amplitude and phase simultaneously to achieve high data rates in Wi-Fi, 5G, and cable modems.",
            "**Multiplexing (Sharing One Link):** **Frequency-division multiplexing (FDM)** assigns each user a separate frequency band; **time-division multiplexing (TDM)** assigns each user repeating time slots; **code-division multiple access (CDMA)** assigns unique orthogonal spreading codes so users share the same band and time; and **wavelength-division multiplexing (WDM)** sends multiple distinct laser wavelengths (colors) down a single optical fiber.",
            "**Duplex Modes (Direction of Flow):** **Simplex** travels strictly one way (such as commercial frequency modulation (FM) radio broadcast); **half-duplex** travels both ways, one side at a time (such as two-way push-to-talk radios); and **full-duplex** sends and receives in both directions at the same instant (such as telephones and Ethernet)."
          ]
        },
        {
          "type": "concept",
          "title": "Wireless, Satellite & Radar Link Budgets",
          "body": "When signals travel through open air or space instead of cables, signal strength weakens rapidly with distance. Engineers track radio links using **Effective Isotropic Radiated Power (EIRP)**, **Friis Free-Space Path Loss (FSPL)**, **geostationary (GEO) satellite orbit geometry**, and the **fourth-root Radar Range Equation**.",
          "formulas": [
            {
              "label": "EIRP & Friis Free-Space Path Loss (FSPL)",
              "eq": "\\begin{aligned}\\text{EIRP}_{\\text{dBm}} &= P_{t,\\text{dBm}} - L_{\\text{tx,dB}} + G_{t,\\text{dBi}} \\\\\\text{FSPL} &= \\left(\\frac{4\\pi d}{\\lambda}\\right)^2, \\quad \\text{FSPL}_{\\text{dB}} = 20\\log_{10}(d_{\\text{km}}) + 20\\log_{10}(f_{\\text{MHz}}) + 32.44 \\\\P_{r,\\text{dBm}} &= \\text{EIRP}_{\\text{dBm}} - \\text{FSPL}_{\\text{dB}} + G_{r,\\text{dBi}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{EIRP}$",
                  "**Effective Isotropic Radiated Power**: equivalent power an ideal omnidirectional (isotropic) antenna would need to radiate to match the actual transmitter's peak focused beam ($P_t G_t$ in linear watts)"
                ],
                [
                  "$\\text{FSPL}$",
                  "**Friis Free-Space Path Loss**: geometric spreading loss over clear line-of-sight distance $d$ (in km) at carrier frequency $f$ (in MHz); derived from $P_r = P_t G_t G_r \\left(\\frac{\\lambda}{4\\pi d}\\right)^2$ with $c = 3 \\times 10^8\\text{ m/s}$"
                ],
                [
                  "$G_{t,\\text{dBi}}, G_{r,\\text{dBi}}, L_{\\text{tx,dB}}$",
                  "transmit and receive antenna gains referenced to an isotropic radiator (`dBi`) and transmit feedline cable loss (`dB`)"
                ]
              ],
              "steps": [
                "Find **EIRP** first by adding transmit antenna gain (`dBi`) to transmitter power (`dBm` or `dBW`) and subtracting transmit cable/connector losses (`dB`).",
                "Plug distance in **kilometers** ($d_{\\text{km}}$) and frequency in **megahertz** ($f_{\\text{MHz}}$) into $\\text{FSPL}_{\\text{dB}} = 20\\log_{10}(d_{\\text{km}}) + 20\\log_{10}(f_{\\text{MHz}}) + 32.44$ (doubling either distance or frequency adds **`+6.02 dB`** of path loss).",
                "Subtract path loss from EIRP and add receiving antenna gain $G_{r,\\text{dBi}}$ (minus any receive cable loss) to get received power $P_r$."
              ],
              "variations": [
                "**Why Friis gives $-6\\text{ dB}$ when doubling frequency:** Even though free space itself does not absorb radio waves, a fixed-gain reference antenna shrinks in physical capture area ($A_e \\propto \\lambda^2 \\propto 1/f^2$) as frequency climbs."
              ],
              "example": "A $6\\text{ GHz}$ ($6{,}000\\text{ MHz}$) microwave hop over $d = 10\\text{ km}$ with $P_t = 30\\text{ dBm}$, $L_{\\text{tx}} = 2\\text{ dB}$, $G_t = 30\\text{ dBi}$, and $G_r = 30\\text{ dBi}$ has $\\text{EIRP} = 30 - 2 + 30 = \\mathbf{58\\text{ dBm}}$. Its path loss is $\\text{FSPL}_{\\text{dB}} = 20\\log_{10}(10) + 20\\log_{10}(6{,}000) + 32.44 = 20 + 75.56 + 32.44 = \\mathbf{128.00\\text{ dB}}$, yielding received power $P_r = 58 - 128.00 + 30 = \\mathbf{-40.00\\text{ dBm}}$.",
              "trap": "Always match the exact constant **`32.44`** to **$d$ in kilometers** and **$f$ in megahertz** (using meters and hertz swaps the constant to $-147.56$, and using miles and MHz uses `36.58`).",
              "problem": "A $6{,}000\\text{ MHz}$ microwave link spans $10\\text{ km}$ with transmitter power $P_t = 30\\text{ dBm}$ ($1\\text{ W}$), transmit cable loss $2\\text{ dB}$, transmit dish gain $30\\text{ dBi}$, and receive dish gain $30\\text{ dBi}$. Find **EIRP**, **Friis Free-Space Path Loss (dB)**, and received power $P_r$ (dBm).",
              "answer": "**$\\text{EIRP} = 58\\text{ dBm}$**, **$\\text{FSPL} \\approx 128.00\\text{ dB}$**, and **$P_r \\approx -40.00\\text{ dBm}$**.",
              "walkthrough": "1. **Compute Effective Isotropic Radiated Power (EIRP):** Start with transmitter power $30\\text{ dBm}$, subtract the $2\\text{ dB}$ feedline loss, and add the $30\\text{ dBi}$ transmit dish gain: $\\text{EIRP} = 30 - 2 + 30 = \\mathbf{58\\text{ dBm}}$.\n2. **Compute Friis Free-Space Path Loss (FSPL):** Substitute $d = 10\\text{ km}$ and $f = 6{,}000\\text{ MHz}$ into $\\text{FSPL}_{\\text{dB}} = 20\\log_{10}(d_{\\text{km}}) + 20\\log_{10}(f_{\\text{MHz}}) + 32.44$. Evaluate each term: $20\\log_{10}(10) = 20.00\\text{ dB}$ and $20\\log_{10}(6{,}000) = 20(3.77815) = 75.563\\text{ dB}$. Sum all three: $20.00 + 75.563 + 32.44 = \\mathbf{128.00\\text{ dB}}$ (exact $20\\log_{10}(4\\pi d / \\lambda)$ at $c = 3 \\times 10^8\\text{ m/s}$ is $128.005\\text{ dB}$).\n3. **Solve received power $P_r$:** Subtract path loss and add the receive dish gain: $P_{r,\\text{dBm}} = 58 - 128.00 + 30 = \\mathbf{-40.00\\text{ dBm}}$ ($0.1\\,\\mu\\text{W}$)."
            },
            {
              "label": "Geostationary (GEO) Orbit & Radar Range Equation",
              "eq": "h_{\\text{GEO}} = 35{,}786\\text{ km}\\;(T \\approx 24\\text{ hr}), \\quad R_{\\max} = \\left[\\frac{P_t G^2 \\lambda^2 \\sigma}{(4\\pi)^3 P_{r,\\min}}\\right]^{1/4} \\propto P_t^{1/4}",
              "vars": [
                [
                  "$h_{\\text{GEO}}$",
                  "altitude of a **geostationary (GEO)** satellite directly above Earth's **equator** ($35{,}786\\text{ km}$ above the surface, $42{,}164\\text{ km}$ from Earth's center), matching Earth's rotation period of one sidereal day ($23\\text{ h }56\\text{ min} \\approx \\mathbf{24\\text{ hr}}$) so dishes stay fixed in one direction"
                ],
                [
                  "$R_{\\max}$",
                  "maximum target detection range of a monostatic radar (meters)"
                ],
                [
                  "$P_t, G, \\lambda, \\sigma, P_{r,\\min}$",
                  "radar transmit power (W), antenna gain (linear), wavelength (m), target **radar cross-section** ($\\text{m}^2$), and minimum detectable echo power (W)"
                ]
              ],
              "steps": [
                "Lock in the three defining **geostationary (GEO)** facts: **equatorial** circular plane ($0^\\circ$ inclination), **$35{,}786\\text{ km}$** altitude, and **$\\approx 24\\text{-hour}$** orbital period (minimum one-way light delay $35{,}786\\text{ km} / 3 \\times 10^5\\text{ km/s} \\approx 119.3\\text{ ms}$; ground-to-satellite-to-ground $\\approx 239\\text{ ms}$).",
                "For **radar power scaling**, use $R_{\\max} \\propto P_t^{1/4}$—equivalently $P_t \\propto R_{\\max}^4$. To multiply maximum range by factor $k$, you must multiply transmitter power by **$k^4$**!"
              ],
              "variations": [
                "**Why received radar echo drops as $1 / R^4$:** Transmitted energy spreads as $1 / R^2$ going **out** to the target, and the reflected echo spreads as $1 / R^2$ coming **back** to the radar—multiplying those gives $1 / R^4$."
              ],
              "example": "Doubling a radar's maximum range from $50\\text{ km}$ to $100\\text{ km}$ ($k = 2$) multiplies required transmit power by $2^4 = \\mathbf{16}$: if $P_{t1} = 10\\text{ kW}$, you need $P_{t2} = 10 \\times 16 = \\mathbf{160\\text{ kW}}$.",
              "trap": "Never square power ($\\times 4$) when doubling radar range! One-way radio links follow $1/R^2$, but two-way **radar** echoes follow **$1/R^4$**, so doubling range always demands **$16\\times$** transmit power.",
              "problem": "A monostatic radar detects a target out to $50\\text{ km}$ using $10\\text{ kW}$ peak power. What peak power is needed to **double** its detection range to $100\\text{ km}$? Also state a **GEO** satellite's altitude, orbit plane, period, and minimum one-way propagation delay.",
              "answer": "**$160\\text{ kW}$** ($16\\times$ higher power). A **GEO** satellite sits **$35{,}786\\text{ km}$** above the **equator** with a **$\\approx 24\\text{-hr}$** period and **$\\approx 119.3\\text{ ms}$** minimum one-way delay.",
              "walkthrough": "1. **Apply fourth-power scaling to the Radar Range Equation:** Because $R_{\\max} \\propto P_t^{1/4}$, raising both sides to the 4th power gives $\\frac{P_{t2}}{P_{t1}} = \\left(\\frac{R_2}{R_1}\\right)^4$. Here $R_2 / R_1 = 100\\text{ km} / 50\\text{ km} = 2$.\n2. **Solve for required peak power:** Compute $2^4 = 16$, then multiply initial power by $16$: $P_{t2} = 10\\text{ kW} \\times 16 = \\mathbf{160\\text{ kW}}$ (because the wave spreads as $1/R^2$ going out and again as $1/R^2$ returning).\n3. **State GEO satellite properties and minimum one-way delay:** A **geostationary (GEO)** satellite orbits directly above Earth's **equator** at altitude **$h_{\\text{GEO}} = 35{,}786\\text{ km}$** with a period of roughly **$24\\text{ hours}$** (one sidereal day, $23\\text{ h }56\\text{ min}$). Dividing $35{,}786\\text{ km}$ by the speed of light ($3 \\times 10^5\\text{ km/s}$) yields minimum straight-up one-way delay $t = \\frac{35{,}786}{300{,}000} = 0.11929\\text{ s} \\approx \\mathbf{119.3\\text{ ms}}$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts-ee12",
      "heading": "6. Deep-Cut Tiebreakers & Equipment Traps (EE 12)",
      "lead": "Thirteen high-yield electronics, industrial power, and communications distinctions that separate confident problem solving from guesswork on board exams.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "EE 12 Rapid-Fire Tiebreakers",
          "intro": "Each card untangles a classic look-alike pair or hidden failure mode across analog electronics, industrial power switching, and radio-frequency (RF) communications.",
          "items": [
            {
              "term": "Zener Breakdown versus Avalanche Breakdown",
              "tag": "Diodes",
              "meaning": "**Zener breakdown** dominates below about $5\\text{ V}$ in heavily doped, very narrow junctions, where an intense electric field pulls electrons straight out of their crystal bonds; it has a **negative temperature coefficient** (breakdown voltage drops slightly as temperature rises). **Avalanche breakdown** dominates above about $6\\text{ V}$ in lightly doped, wider junctions, where fast electrons knock loose extra carriers by impact ionization; it has a **positive temperature coefficient**.",
              "application": "Precision voltage references are often built right around $5.6\\text{ V}$ because the negative Zener temperature coefficient and positive avalanche temperature coefficient nearly cancel each other out, yielding almost zero temperature drift.",
              "twist": "Commercial \"Zener diodes\" rated above $6\\text{ V}$ (such as a $12\\text{ V}$ Zener regulator) actually operate mainly through **avalanche breakdown**, even though datasheets and engineers still refer to the entire product family as Zener diodes.",
              "problem": "Below roughly $5\\text{ V}$ versus above $6\\text{ V}$, which physical breakdown mechanism dominates a reverse-biased regulator diode, and how do their **temperature coefficients** differ?",
              "answer": "Below $5\\text{ V}$, **Zener breakdown** dominates (with a **negative** temperature coefficient); above $6\\text{ V}$, **avalanche breakdown** dominates (with a **positive** temperature coefficient)."
            },
            {
              "term": "BJT Saturation versus MOSFET Saturation (Naming Inversion)",
              "tag": "Transistors",
              "meaning": "In a **bipolar junction transistor (BJT)**, **saturation** means both junctions are forward-biased and the device behaves like a **closed ON switch** ($V_{CE} \\approx 0.2\\text{ V}$). In a **metal-oxide-semiconductor field-effect transistor (MOSFET)**, **saturation** means the conducting channel is pinched off so drain current stays nearly constant despite changes in $V_{DS}$, making it the **linear amplifier** region.",
              "application": "MOSFET motor switches and power converters run in the **triode (ohmic)** region to achieve the lowest on-state resistance $R_{DS(\\text{on})}$, whereas analog MOSFET audio and radio-frequency amplifiers are biased in the **saturation** region.",
              "twist": "Always check **which transistor family** the question names before linking the word \"saturation\" to a switch or an amplifier—the two device families use opposite conventions!",
              "problem": "If a board question asks which region a **MOSFET** must operate in to act as a **linear small-signal amplifier**, is the answer Triode or Saturation?",
              "answer": "The **saturation** (pinch-off) region—the exact opposite naming convention from a bipolar junction transistor (BJT)."
            },
            {
              "term": "Op-Amp Slew Rate versus Gain-Bandwidth Product (GBW)",
              "tag": "Operational Amplifiers",
              "meaning": "For an operational amplifier (op-amp), the **gain-bandwidth product (GBW)** limits **small-signal** sinusoidal bandwidth according to $f_c = \\text{GBW} / |A_v|$. The **slew rate (SR, in $\\text{V}/\\mu\\text{s}$)** limits the **steepest output slope** ($dV_o / dt$) during **large-signal** swings, capping undistorted sine frequency at $f_{\\max} = \\text{SR} / (2\\pi V_p)$.",
              "application": "An audio op-amp may reproduce a tiny $10\\text{ mV}$ sine wave cleanly at $100\\text{ kHz}$ (well inside its GBW limit) yet warp a big $10\\text{ V}$ peak sine wave at $30\\text{ kHz}$ into a jagged triangle wave because the output cannot swing fast enough.",
              "twist": "Small-signal bandwidth depends on closed-loop gain $|A_v|$ (regardless of signal amplitude), whereas slew-rate distortion depends directly on **output peak amplitude $V_p$**!",
              "problem": "Why can an op-amp distort a **large-amplitude** high-frequency sine wave into a **triangular wave** even when the frequency is well below its small-signal GBW limit?",
              "answer": "Because of **slew-rate limiting** ($2\\pi f V_p > \\text{SR}$): the internal current available to charge the op-amp's compensation capacitor sets a hard ceiling on output slope $dV_o / dt$."
            },
            {
              "term": "SCR Latching Current ($I_L$) versus Holding Current ($I_H$)",
              "tag": "Thyristors",
              "meaning": "For a silicon controlled rectifier (SCR), **latching current ($I_L$)** is the minimum anode current required during **turn-ON** so the device stays locked ON after the gate trigger pulse ends. **Holding current ($I_H$)** is the lower threshold below which anode current must fall during **turn-OFF** for the SCR to unlatch and block again.",
              "application": "Because current rises slowly in an inductive direct-current (DC) motor field winding, programmable logic controller (PLC) gate drivers emit a wide trigger pulse or rapid pulse train until anode current safely climbs past $I_L$.",
              "twist": "**Latching current $I_L$ is always greater than holding current $I_H$** (typically $2\\text{ to }3$ times larger)—never reverse their order!",
              "problem": "Between an SCR's **latching current ($I_L$)** and **holding current ($I_H$)**, which is larger and which governs turn-ON versus turn-OFF?",
              "answer": "**$I_L > I_H$** always: **latching current ($I_L$)** governs **turn-ON**, while **holding current ($I_H$)** governs **turn-OFF** commutation."
            },
            {
              "term": "Freewheeling Diode & Resistor-Capacitor (RC) Snubber Protection",
              "tag": "Power Safety",
              "meaning": "A **freewheeling (flyback) diode** wired anti-parallel across an inductive load gives stored coil current a safe circulating path the instant the main power switch opens, stopping destructive $L\\,di/dt$ voltage spikes. A **resistor-capacitor (RC) snubber** wired across a silicon controlled rectifier (SCR) slows down sudden voltage rises (**$dv/dt$**) that could falsely fire the SCR without any gate command.",
              "application": "Relay coils, direct-current (DC) motor choppers, and inductive controlled rectifiers rely on freewheeling diodes, while industrial thyristor stacks combine RC snubbers across anode-to-cathode with small series inductors for $di/dt$ protection.",
              "twist": "Keep the exact protection pair straight: an **RC snubber** guards against false **$dv/dt$** turn-on, while a **series inductor** guards against destructive **$di/dt$** current hot spots during turn-on.",
              "problem": "What is the primary function of an **RC snubber circuit** connected across an SCR's anode and cathode terminals?",
              "answer": "To limit the rate of voltage rise (**$dv/dt$**) across the silicon controlled rectifier (SCR) and prevent false turn-on from sudden voltage transients."
            },
            {
              "term": "Pre-Emphasis & De-Emphasis in Frequency Modulation (FM) Broadcasting",
              "tag": "FM Communications",
              "meaning": "Because frequency modulation (FM) demodulator noise grows linearly with audio frequency (forming a triangular noise spectrum), high-pitched treble audio suffers the worst hiss. **Pre-emphasis**—a high-pass boost placed at the **transmitter**—lifts high audio frequencies before modulation, and a matching **de-emphasis** low-pass filter at the **receiver** restores flat audio while cutting down high-frequency noise at the same time.",
              "application": "Commercial FM broadcasting uses a $75\\,\\mu\\text{s}$ resistor-capacitor (RC) time constant in North America and the Philippines, and a $50\\,\\mu\\text{s}$ time constant in Europe.",
              "twist": "Pre-emphasis always sits at the **transmitter** (boosting treble), and de-emphasis always sits at the **receiver** (cutting treble and noise together)—never swap their locations!",
              "problem": "Where are **pre-emphasis** and **de-emphasis** circuits placed in an FM system, and why do they improve FM signal-to-noise ratio?",
              "answer": "**Pre-emphasis** boosts high audio frequencies at the **transmitter**, and **de-emphasis** brings them back to normal at the **receiver** while simultaneously attenuating high-frequency FM demodulator noise."
            },
            {
              "term": "Capture Effect & Amplitude Limiter in Frequency Modulation (FM) Receivers",
              "tag": "FM Communications",
              "meaning": "Because frequency modulation (FM) carries its message purely inside **frequency variations**, an **amplitude limiter** ahead of the FM detector slices off amplitude noise spikes cleanly without harming the audio. The **capture effect** makes an FM receiver lock onto the **stronger** of two stations sharing the same frequency and suppress the weaker one almost completely.",
              "application": "When two amplitude modulation (AM) stations overlap on the same frequency, you hear garbled chatter from both simultaneously; when two FM stations overlap, the stronger station takes over cleanly.",
              "twist": "An AM receiver can **never** place an amplitude limiter before its detector—clipping the amplitude envelope would erase the AM audio message itself!",
              "problem": "Why can an **FM receiver** use an **amplitude limiter** before demodulation to strip away impulse noise, whereas an **AM receiver** cannot?",
              "answer": "In **frequency modulation (FM)**, the message resides in frequency changes rather than amplitude, so clipping amplitude removes noise without hurting the audio; in **amplitude modulation (AM)**, clipping amplitude destroys the message."
            },
            {
              "term": "Nyquist Aliasing versus Quantization Noise in Pulse-Code Modulation (PCM)",
              "tag": "Digital Communications",
              "meaning": "**Aliasing** is irreversible frequency overlap caused by sampling an analog signal **too slowly** ($f_s < 2 f_{\\max}$), making high frequencies masquerade as false low frequencies. **Quantization noise** is amplitude rounding error caused by encoding each sample with **too few bits ($n$)** inside the analog-to-digital converter (ADC).",
              "application": "Digital protective relays and supervisory control and data acquisition (SCADA) recorders always place an analog low-pass **anti-aliasing filter** ahead of the ADC and use $12\\text{ to }16$ bits (or nonlinear companding such as $\\mu$-law or A-law in voice telephony) to keep quantization error tiny.",
              "twist": "Adding more ADC bits ($n$) reduces **quantization noise** by about $6\\text{ dB}$ per bit, but it can **never** cure **aliasing**—only raising the sampling rate $f_s$ or low-pass filtering the input before sampling prevents aliasing.",
              "problem": "A digital audio recorder suffers from **aliasing** because a $12\\text{ kHz}$ tone was sampled at $16\\text{ kHz}$. Will upgrading the ADC from $8$-bit to $16$-bit eliminate the aliasing?",
              "answer": "**No.** Adding more bits only lowers quantization noise. Preventing aliasing requires **sampling at $f_s \\ge 24\\text{ kHz}$** or placing an analog **anti-aliasing low-pass filter** before the sampler."
            },
            {
              "term": "Single-Mode versus Multimode Optical Fiber & Modal Dispersion",
              "tag": "Fiber Optics",
              "meaning": "**Multimode fiber** uses a wide glass core ($50\\text{ to }62.5\\,\\mu\\text{m}$) that allows light rays to bounce along many zigzag paths; rays following steeper paths travel farther and arrive later, smearing sharp digital pulses (**modal dispersion**) and limiting cable length. **Single-mode fiber** uses a tiny core (about $8\\text{ to }10\\,\\mu\\text{m}$) that allows **only one straight axial light path**, eliminating modal dispersion completely.",
              "application": "Short campus or substation local area network (LAN) links use lower-cost light-emitting-diode (LED) multimode fiber, while long-distance telecommunications and undersea cables use laser-driven single-mode fiber.",
              "twist": "Graded-index multimode fiber reduces modal dispersion by speeding outer rays through lower-index outer glass, but only **single-mode fiber** removes modal dispersion altogether.",
              "problem": "Why does **single-mode optical fiber** support far longer transmission distances and higher bit rates than step-index **multimode fiber**?",
              "answer": "Its narrow core (around $8\\text{ to }10\\,\\mu\\text{m}$) carries only a **single light propagation path**, completely eliminating **modal dispersion** (pulse smearing caused by different light paths arriving at different times)."
            },
            {
              "term": "Thermal (Johnson) Noise versus Shot Noise",
              "tag": "Noise",
              "meaning": "**Thermal (Johnson-Nyquist) noise** ($N = kTB$) comes from random heat-driven motion of electrons inside any conductor or resistor and exists even when **zero current** flows. **Shot noise** arises because electric current consists of individual discrete electrons crossing a potential barrier (such as a P-N junction in a diode or transistor), so it requires **direct-current (DC) flow** ($I_n = \\sqrt{2q I_{\\text{dc}} B}$).",
              "application": "Satellite ground-station low-noise amplifiers (LNAs) are cooled to cryogenic temperatures to slash thermal noise $kTB$. Both thermal noise and shot noise are **white noise**, meaning their power density stays flat across frequency.",
              "twist": "An ordinary resistor sitting disconnected on a laboratory bench still generates **thermal noise**, whereas **shot noise** disappears completely whenever DC current drops to zero.",
              "problem": "Which internal electronic noise exists in a resistor even at **zero current** ($N = kTB$), versus which noise arises from discrete charge carriers crossing a biased PN junction?",
              "answer": "**Thermal (Johnson-Nyquist) noise** exists even at zero current, whereas **shot noise** requires direct-current (DC) carriers crossing a junction barrier."
            },
            {
              "term": "Varactor Diode Tuning, Barkhausen Criterion & Class AB Biasing",
              "tag": "Electronics 1 & 2",
              "meaning": "A **varactor (varicap) diode** works in **reverse bias** so its voltage-dependent depletion capacitance $C_j$ electronically tunes resonant inductor-capacitor (LC) tank circuits inside amplitude modulation (AM) radio receivers. Sinusoidal oscillators must satisfy the **Barkhausen criterion**: closed-loop gain magnitude $|A\\beta| = 1$ and total loop phase shift of $0^\\circ$ (or $360^\\circ$). Audio power amplifiers use **Class AB** biasing (conduction slightly wider than $180^\\circ$) to eliminate the **crossover distortion** of pure Class B.",
              "application": "Raising the reverse bias voltage across a varactor widens its depletion zone, which **decreases** junction capacitance $C_j$ and **raises** the tank's resonant frequency $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$.",
              "twist": "In operational amplifier (op-amp) circuits, pair small-signal gain-bandwidth product $\\text{GBW} = A_{\\text{noise}} \\cdot f_{-3\\text{dB}}$ (where noise gain is $1 + R_f / R_1$) with the large-signal slew-rate ceiling $f_{\\max} = \\frac{\\text{SR}}{2\\pi V_{\\text{peak}}}$.",
              "problem": "Which diode tunes an AM receiver tank circuit under reverse bias, and what two conditions define the Barkhausen criterion?",
              "answer": "A **varactor (varicap) diode** tunes the tank under reverse bias. The **Barkhausen criterion** requires loop gain magnitude $|A\\beta| = 1$ and total loop phase shift of $0^\\circ$ (or $360^\\circ$)."
            },
            {
              "term": "Superheterodyne Image Frequency ($f_{\\text{im}} = f_s + 2 f_{\\text{IF}}$)",
              "tag": "RF Receivers",
              "meaning": "In a superheterodyne radio receiver using **high-side local oscillator (LO) injection** ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), an unwanted station sitting at **$f_{\\text{im}} = f_s + 2 f_{\\text{IF}}$** also mixes with the local oscillator to produce $|f_{\\text{im}} - f_{\\text{LO}}| = f_{\\text{IF}}$. Once mixed down, it sails right through the intermediate-frequency (IF) strip unless the front-end radio-frequency (RF) preselector filter blocks it beforehand.",
              "application": "A standard amplitude modulation (AM) broadcast receiver ($f_{\\text{IF}} = 455\\text{ kHz}$) tuned to $f_s = 1{,}000\\text{ kHz}$ runs its local oscillator at $f_{\\text{LO}} = 1{,}455\\text{ kHz}$, placing its image frequency at $f_{\\text{im}} = 1{,}000 + 2(455) = 1{,}910\\text{ kHz}$.",
              "twist": "The image frequency always lies exactly **$2 f_{\\text{IF}}$** away from the tuned station—at $+2 f_{\\text{IF}}$ for high-side local oscillator injection and at $-2 f_{\\text{IF}}$ for low-side injection.",
              "problem": "With high-side LO injection ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), where does the image frequency lie?",
              "answer": "At **$f_{\\text{im}} = f_s + 2 f_{\\text{IF}}$**."
            },
            {
              "term": "Power-Switch Tradeoffs: SCR Latching ($I_L > I_H$) & IGBT versus MOSFET",
              "tag": "Industrial Electronics",
              "meaning": "In a silicon controlled rectifier (SCR), **latching current ($I_L$)** is the higher minimum anode current required during **turn-ON** to remain latched after the gate pulse stops, while **holding current ($I_H$)** is the lower threshold below which the SCR turns **OFF** ($I_L > I_H$, typically $2\\text{ to }3$ times larger). For high-voltage ($600\\text{ to }1{,}700\\text{ V}$), medium-frequency ($2\\text{ to }20\\text{ kHz}$) motor drives, **insulated-gate bipolar transistors (IGBTs)** outperform power metal-oxide-semiconductor field-effect transistors (MOSFETs) by pairing an easy insulated MOS gate with a low bipolar conduction drop ($V_{\\text{CE(sat)}}$).",
              "application": "Choose **power MOSFETs** for low-to-medium-voltage, very high-frequency ($> 100\\text{ kHz}$) switch-mode power supplies; choose **IGBTs** for high-voltage variable-frequency drives (VFDs) and utility solar inverters.",
              "twist": "Keep both rules clear: SCR **latching** ($I_L$, turn-ON) always exceeds **holding** ($I_H$, turn-OFF), and an ordinary SCR gate can only turn the switch ON—never OFF.",
              "problem": "Which SCR threshold is larger—latching current $I_L$ or holding current $I_H$—and why is an IGBT preferred over a MOSFET in $1{,}200\\text{ V}$ VFDs?",
              "answer": "**$I_L > I_H$** (latching current at turn-ON is larger than holding current at turn-OFF). An **insulated-gate bipolar transistor (IGBT)** pairs an easy voltage-controlled MOS gate with low bipolar conduction loss at high voltage."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
