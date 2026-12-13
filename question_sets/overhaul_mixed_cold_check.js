window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "overhaul_mixed_cold_check",
  "title": "Cold Mixed Drills — No Topic Hints (EE, ESAS & Math)",
  "shortTitle": "Cold Mixed Check (60)",
  "subject": "Cross-Subject Cold Drills",
  "weekTag": "Cold Mixed Check",
  "recommendedMinutes": 90,
  "description": "60 fresh, Python-verified cross-topic items with zero topic hints (20 EE [60% concept / 40% calc], 20 ESAS [75% concept / 25% calc], 20 Math [40% concept / 60% calc]), testing principle selection, reversed unknowns, condition changes, and failure cases across PRC BEE Res. No. 40, s. 2024 Annex A.",
  "questions": [
    {
      "id": "omix-01",
      "number": 1,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "AC Machinery — Negative Slip & Induction Generator",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A 4-pole, $60\\text{ Hz}$ three-phase squirrel-cage machine stays tied to a stiff $460\\text{ V}$ utility bus while driving a downhill mine conveyor. Heavy ore pushes the rotor speed from $1{,}764\\text{ rpm}$ up to $1{,}836\\text{ rpm}$. What happens to its operating mode and power exchange?",
      "choices": [
        "Slip turns negative ($-2\\%$); it generates real power into the bus while still drawing lagging VARs.",
        "Slip drops to zero ($0\\%$); electromagnetic torque disappears and the rotor freewheels with zero current.",
        "Slip turns negative ($-2\\%$); it exports both real power and leading reactive VARs without bus excitation.",
        "Slip stays positive ($+2\\%$); it continues motoring at reduced current while absorbing real power from the bus."
      ],
      "answerIndex": 0,
      "solution": "For a 4-pole, $60\\text{ Hz}$ machine, synchronous speed is $N_s = 120(60)/4 = 1{,}800\\text{ rpm}$. At $1{,}836\\text{ rpm} > N_s$, slip is $s = (1{,}800 - 1{,}836)/1{,}800 = -0.02 = -2\\%$. Because the rotor spins faster than the stator field, torque reverses (regenerative braking) and active power flows **out** into the grid, yet the cage still has no DC field winding so it **must draw lagging magnetizing reactive power** from the bus (**Choice A**). **Choice B** describes operation exactly at $N_s = 1{,}800\\text{ rpm}$, not $1{,}836\\text{ rpm}$. **Choice C** wrongly assigns leading-VAR export to an induction cage (that requires an over-excited synchronous generator or parallel capacitor bank). **Choice D** misses the sign flip of $(N_s - N_r)$ above $1{,}800\\text{ rpm}$.",
      "calculatorTip": "Speed landmark for 4-pole $60\\text{ Hz}$: $N_s = 1{,}800\\text{ rpm}$. Below $N_s \\to$ motor ($s > 0$); above $N_s \\to$ induction generator ($s < 0$, real power out, lagging VARs still in).",
      "trap": "Choice C is the #1 machine-theory trap—an induction generator delivers real watts to the grid, NOT magnetizing VARs!",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-02",
      "number": 2,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Instrumentation — Voltmeter Loading Effect",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Two $100\\text{ k}\\Omega$ resistors are wired in series across an ideal $20\\text{ V}$ DC supply. A technician measures the voltage across the lower resistor using an analog voltmeter set on its $15\\text{ V}$ range with rated sensitivity $20\\text{ k}\\Omega/\\text{V}$. What voltage does the meter read?",
      "choices": [
        "$8.89\\text{ V}$",
        "$6.67\\text{ V}$",
        "$8.57\\text{ V}$",
        "$10.00\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "An analog voltmeter's input resistance equals sensitivity multiplied by the **selected full-scale range** (not the supply voltage): $R_m = (20\\text{ k}\\Omega/\\text{V})(15\\text{ V}) = 300\\text{ k}\\Omega$. Connecting the meter places $R_m$ in parallel with the lower $100\\text{ k}\\Omega$ resistor: $$R_p = \\frac{100 \\times 300}{100 + 300} = 75\\text{ k}\\Omega$$ By voltage division: $$V_{\\text{meas}} = 20 \\times \\frac{75}{100 + 75} = \\frac{1{,}500}{175} = 8.57\\text{ V}$$ matching **Choice C**. **Choice D** ($10.00\\text{ V}$) ignores voltmeter loading completely (ideal infinite-impedance meter). **Choice A** ($8.89\\text{ V}$) mistakenly multiplies sensitivity by the $20\\text{ V}$ source instead of the $15\\text{ V}$ range ($R_m = 400\\text{ k}\\Omega$). **Choice B** ($6.67\\text{ V}$) uses $R_m = 100\\text{ k}\\Omega$ (forgetting to multiply by the full-scale range).",
      "calculatorTip": "Always compute $R_m = S \\times V_{\\text{range}}$ FIRST, then put $R_m \\parallel R_{\\text{measured}}$ before applying voltage division.",
      "trap": "Choice A ($8.89\\text{ V}$) catches examinees who multiply $20\\text{ k}\\Omega/\\text{V}$ by the source voltage ($20\\text{ V}$) instead of the meter's selected scale ($15\\text{ V}$).",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-03",
      "number": 3,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Power System Analysis — Sequence Network & Worst Fault",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "At a solidly grounded generating-station bus (neglecting resistance and prefault load current), the zero-sequence reactance is noticeably smaller than the equal positive- and negative-sequence reactances ($X_0 < X_1 = X_2$). Which bolted fault yields the largest phase fault current, and how are its sequence networks joined?",
      "choices": [
        "Single-line-to-ground fault; positive-, negative-, and zero-sequence networks connected in parallel.",
        "Line-to-line fault; positive- and zero-sequence networks connected in parallel without negative sequence.",
        "Balanced three-phase fault; positive-, negative-, and zero-sequence networks connected in parallel.",
        "Single-line-to-ground fault; positive-, negative-, and zero-sequence networks connected in series."
      ],
      "answerIndex": 3,
      "solution": "For a balanced 3-phase fault, $I_{f,3\\phi} = E / X_1$. For a single-line-to-ground (SLG) fault, the three sequence networks connect in **series**, giving $I_{f,\\text{SLG}} = 3 I_{a1} = \\frac{3E}{X_1 + X_2 + X_0}$. Whenever $X_1 = X_2$ and $X_0 < X_1$, the denominator $2X_1 + X_0 < 3X_1$, so $I_{f,\\text{SLG}} > E/X_1 = I_{f,3\\phi}$ (**Choice D**). **Choice C** fails twice: $3\\phi$ fault is smaller here AND involves only the positive-sequence network. **Choice B** misstates a line-to-line fault (which connects positive and negative sequences in parallel with zero sequence absent, giving $I_{f,LL} = \\frac{\\sqrt{3}}{2} I_{f,3\\phi} < I_{f,3\\phi}$). **Choice A** confuses the series SLG connection with the parallel double-line-to-ground (DLG) connection.",
      "calculatorTip": "Sequence wiring check: **SLG = Series** ($I_f = 3E/(X_1+X_2+X_0)$); **LL = Pos $\\parallel$ Neg** (no $X_0$); **DLG = All 3 in Parallel**; **3$\\phi$ = Pos only**. Whenever $X_0 < X_1$ (with $X_1 = X_2$), SLG beats 3$\\phi$!",
      "trap": "Choice C falls for the myth that a 3-phase fault is always the heaviest fault—at a solidly grounded generator bus where $X_0 < X_1$, SLG fault current exceeds 3-phase fault current!",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-04",
      "number": 4,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Electrical Machinery 1 — Maximum Transformer Efficiency Load",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A $50\\text{ kVA}$, $2{,}400/240\\text{ V}$, $60\\text{ Hz}$ single-phase transformer has $400\\text{ W}$ core loss and $900\\text{ W}$ full-load copper loss. At what kVA load does it achieve maximum efficiency, and what is that maximum efficiency at unity power factor?",
      "choices": [
        "$33.33\\text{ kVA}$; $96.25\\%$",
        "$50.00\\text{ kVA}$; $97.47\\%$",
        "$33.33\\text{ kVA}$; $97.66\\%$",
        "$22.22\\text{ kVA}$; $97.66\\%$"
      ],
      "answerIndex": 2,
      "solution": "Maximum efficiency occurs when variable copper loss equals fixed core loss ($x^2 P_{\\text{cu,fl}} = P_c$): $$x = \\sqrt{\\frac{P_c}{P_{\\text{cu,fl}}}} = \\sqrt{\\frac{400}{900}} = \\frac{2}{3} \\implies S_{\\max\\eta} = \\frac{2}{3}(50) = 33.33\\text{ kVA}$$ At that load, $P_{\\text{cu}} = P_c = 400\\text{ W}$, so total loss is $800\\text{ W}$ and unity-PF efficiency is: $$\\eta_{\\max} = \\frac{33{,}333.33}{33{,}333.33 + 800} \\times 100\\% = 97.66\\%$$ giving **Choice C**. **Choice D** ($22.22\\text{ kVA}$) drops the square root ($50 \\times 400/900$). **Choice A** ($96.25\\%$) forgets to scale copper loss down to $400\\text{ W}$ and uses full-load losses $400 + 900 = 1{,}300\\text{ W}$. **Choice B** ($50.00\\text{ kVA}$) evaluates efficiency at rated full load rather than peak-efficiency load.",
      "calculatorTip": "Check: at peak efficiency, **total loss is simply $2 P_c$** ($800\\text{ W}$ here), never $P_c + P_{\\text{cu,fl}}$!",
      "trap": "Choice A ($96.25\\%$) nails the optimal load $33.33\\text{ kVA}$ but forgets that copper loss drops to match core loss ($400\\text{ W}$) at that operating point.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-05",
      "number": 5,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Feedback Control — Effect of Adding Integral Action",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A unity-feedback industrial furnace loop currently uses proportional-only control ($K_p$). It settles smoothly with $5\\%$ overshoot but holds a steady $4^\\circ\\text{C}$ offset after a step temperature setpoint change. If the engineer adds an integral term ($K_i/s$) while keeping $K_p$ fixed, what is the expected combined effect?",
      "choices": [
        "Steady-state step error drops to zero, while phase margin widens and overshoot disappears completely.",
        "Steady-state step error doubles to $8^\\circ\\text{C}$, because integral action eliminates ramp error rather than step error.",
        "Steady-state step error drops to zero, while phase margin shrinks and overshoot typically increases.",
        "Steady-state step error remains $4^\\circ\\text{C}$, while rise time speeds up without changing stability margin."
      ],
      "answerIndex": 2,
      "solution": "Adding $K_i/s$ introduces a pole at the origin ($s = 0$), raising the open-loop system type by $1$ and forcing the position error constant $K_p^{\\text{sys}} \\to \\infty$, so **steady-state step error becomes zero**. However, an integrator adds up to $-90^\\circ$ of phase lag, which **reduces phase margin**, lowers damping, and generally **increases overshoot and settling time** (**Choice C**). **Choice A** confuses integral action with derivative action (adding $K_d s$ adds phase lead to improve damping and reduce overshoot). **Choice D** ignores the pole at the origin that removes step offset. **Choice B** is backwards—a single integrator eliminates step error and makes ramp error finite, never doubling step offset.",
      "calculatorTip": "PID tradeoff summary: **I-term** kills steady-state step error but adds phase lag (more overshoot); **D-term** adds phase lead (less overshoot, faster damping) but amplifies high-frequency sensor noise.",
      "trap": "Choice A assumes adding integral control improves every performance metric at once—in feedback control, zeroing steady-state error via $1/s$ always costs phase margin.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-06",
      "number": 6,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electronics — Zener Regulator Failure Boundaries",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A shunt Zener diode voltage regulator uses a fixed DC source $V_s > V_Z$ and a series limiting resistor $R_s$ to power a variable load $R_L$. How does voltage regulation fail at the two extreme load conditions: when $R_L$ becomes **too small** versus when $R_L$ is **disconnected (open circuit)**?",
      "choices": [
        "Too small an $R_L$ drops Zener current below $I_{ZK}$ (dropout); an open load forces full series current into the Zener (overheating).",
        "Too small an $R_L$ forces maximum current into the Zener (overheating it); an open load drops the Zener below $I_{ZK}$ so output voltage collapses to zero.",
        "Both extremes cause the Zener current to drop to zero because $R_s$ fixes total load current independently of $R_L$.",
        "Too small an $R_L$ forces the Zener into forward conduction, while an open load raises the output voltage above $V_s$."
      ],
      "answerIndex": 0,
      "solution": "While the Zener regulates at $V_Z$, the series resistor fixes total current at $I_s = (V_s - V_Z)/R_s$, shared as $I_s = I_Z + I_L$. When $R_L$ becomes **too small**, load current $I_L = V_Z/R_L$ steals almost all of $I_s$, pushing $I_Z$ below knee current $I_{ZK}$ so the Zener turns off and output voltage sags below $V_Z$. Conversely, when $R_L$ is **open** ($I_L = 0$), **100% of $I_s$ dumps into the Zener** ($I_Z = I_s$), causing maximum Zener power $V_Z I_s$ and potential thermal destruction if $I_s > I_{Z,\\max}$ (**Choice A**). **Choice B** reverses the two failure boundaries completely. **Choice C** forgets that $I_s$ splits between Zener and load. **Choice D** is physically impossible in a passive resistor-Zener divider.",
      "calculatorTip": "Shunt-regulator seesaw ($I_Z + I_L = I_s$): **Heavy load (small $R_L$) $\\to$ low $I_Z$ (dropout risk)**; **No load (open $R_L$) $\\to$ max $I_Z$ (burnout risk)**.",
      "trap": "Choice B is the classic reversal—engineers instinctively fear heavy loads overheating the Zener, when in fact a **no-load open circuit** produces the worst Zener heating!",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-07",
      "number": 7,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Electric Circuits 2 — Reversed Series-Resonance Parameters",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A series $RLC$ filter resonates at $f_0 = 1{,}000\\text{ Hz}$ with quality factor $Q_0 = 25$. At resonance, the inductive reactance is $X_L = 500\\;\\Omega$. What are the series resistance $R$ and the half-power bandwidth $\\text{BW}$?",
      "choices": [
        "$R = 12.5\\text{ k}\\Omega$; $\\text{BW} = 25\\text{ kHz}$",
        "$R = 20\\;\\Omega$; $\\text{BW} = 40\\text{ Hz}$",
        "$R = 50\\;\\Omega$; $\\text{BW} = 40\\text{ Hz}$",
        "$R = 20\\;\\Omega$; $\\text{BW} = 250\\text{ Hz}$"
      ],
      "answerIndex": 1,
      "solution": "For a series $RLC$ circuit at resonance, $Q_0 = \\dfrac{X_L}{R} = \\dfrac{f_0}{\\text{BW}}$. Solving for both unknowns directly: $$R = \\frac{X_L}{Q_0} = \\frac{500}{25} = 20\\;\\Omega, \\qquad \\text{BW} = \\frac{f_0}{Q_0} = \\frac{1{,}000}{25} = 40\\text{ Hz}$$ matching **Choice B**. **Choice D** divides $f_0$ by $4$ instead of $Q_0 = 25$. **Choice C** computes $R = 1{,}000 / 20$ or misreads $500/25 = 50$. **Choice A** multiplies by $Q_0$ instead of dividing (which would correspond to a parallel-$RLC$ relation $Q_0 = R/X_L$, NOT a series branch!).",
      "calculatorTip": "Series vs Parallel $Q_0$ check: **Series** needs **small** $R$ for high $Q_0$ ($Q_0 = X_L/R$); **Parallel** needs **large** $R$ for high $Q_0$ ($Q_0 = R/X_L$). Both obey $\\text{BW} = f_0/Q_0$.",
      "trap": "Choice A applies the **parallel** $RLC$ formula $R = Q_0 X_L$ to a **series** circuit and multiplies $f_0 \\times Q_0$ instead of dividing.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-08",
      "number": 8,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electrical Apparatus — Open-CT Secondary Hazard",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An energized $13.8\\text{ kV}$ distribution feeder carries $400\\text{ A}$ through a $600:5\\text{ A}$ current transformer (CT) wired to a panel ammeter. Before disconnecting the ammeter leads for replacement while the feeder remains live, what procedure is mandatory and why?",
      "choices": [
        "Short the CT secondary first; opening it removes opposing MMF and induces dangerous peak voltages.",
        "Insert a high-ohm series resistor before removing the ammeter, because CTs require high secondary impedance to avoid core saturation.",
        "Open-circuit the CT secondary fuse first, because shorting any instrument transformer secondary creates destructive fault current.",
        "Disconnect the CT secondary grounding wire first so that no return path exists while unbolting the panel ammeter."
      ],
      "answerIndex": 0,
      "solution": "A CT's primary current is dictated strictly by the main feeder load ($400\\text{ A}$), NOT by its secondary burden. Normally, secondary current produces an opposing MMF that keeps net core flux small. Opening an energized CT secondary drops secondary MMF to zero, driving the entire primary MMF into core magnetization—saturating the iron sharply twice each cycle and inducing **lethal high-voltage spikes** plus severe core overheating! Therefore you must **close the CT shorting block first** (**Choice A**). **Choice C** confuses a CT with a **potential transformer (PT)**—a PT must NEVER be shorted, whereas a CT must NEVER be opened! **Choice B** makes the hazard worse because higher burden impedance increases secondary voltage. **Choice D** removes the safety ground needed to protect personnel from primary-to-secondary insulation breakdown.",
      "calculatorTip": "Opposite instrument-transformer rules: **PT = never SHORT** (fixed voltage); **CT = never OPEN** (fixed load current—always short before unhooking!).",
      "trap": "Choice C applies the voltage-transformer (PT) rule to a current transformer (CT)—reversing those two rules is a classic board-exam and field-safety fatal error.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-09",
      "number": 9,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Electronic Communications — FM Carson's Rule When fm Doubles",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An FM broadcast signal has peak frequency deviation $\\Delta f = 60\\text{ kHz}$ when modulated by a $10\\text{ kHz}$ sinusoidal audio tone. If the audio tone frequency is doubled to $20\\text{ kHz}$ while its **voltage amplitude stays constant**, what is the new Carson's-rule FM bandwidth?",
      "choices": [
        "$140\\text{ kHz}$",
        "$160\\text{ kHz}$",
        "$280\\text{ kHz}$",
        "$40\\text{ kHz}$"
      ],
      "answerIndex": 1,
      "solution": "In **frequency modulation (FM)**, peak frequency deviation $\\Delta f = k_f A_m$ depends **only on the modulating signal's amplitude** $A_m$—NOT on its frequency $f_m$! (Doubling $f_m$ cuts modulation index $\\beta = \\Delta f / f_m$ in half from $6$ to $3$, while leaving $\\Delta f = 60\\text{ kHz}$ unchanged.) By Carson's rule: $$\\text{BW}_{\\text{new}} = 2(\\Delta f + f_m') = 2(60 + 20) = 160\\text{ kHz}$$ matching **Choice B**. **Choice C** ($280\\text{ kHz}$) wrongly doubles $\\Delta f$ to $120\\text{ kHz}$ (which happens in **phase modulation (PM)** where $\\Delta f \\propto f_m A_m$, NOT FM!). **Choice A** ($140\\text{ kHz}$) computes the original bandwidth $2(60 + 10)$ before $f_m$ doubled. **Choice D** ($40\\text{ kHz}$) uses the AM bandwidth formula $2 f_m'$.",
      "calculatorTip": "FM vs PM deviation rule: **FM** $\\to \\Delta f$ depends ONLY on amplitude $A_m$; **PM** $\\to \\Delta f \\propto f_m A_m$. Plug unchanged $\\Delta f$ into $\\text{BW} = 2(\\Delta f + f_m)$.",
      "trap": "Choice C ($280\\text{ kHz}$) assumes constant modulation index $\\beta = 6$ when $f_m$ doubles—true for PM, false for FM at fixed amplitude!",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-10",
      "number": 10,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electromagnetism — Adding an Air Gap at Fixed MMF",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A toroidal ferromagnetic core wound with $N$ turns carries a constant DC current $I$. If a narrow $1\\text{ mm}$ air gap is cleanly cut across the ring while $N$ and $I$ remain unchanged (operating in the linear region), how do total reluctance $\\mathcal{R}$, core flux $\\Phi$, and coil inductance $L$ change?",
      "choices": [
        "Total reluctance decreases slightly, while both magnetic flux $\\Phi$ and self-inductance $L$ increase.",
        "Total reluctance increases sharply, while both magnetic flux $\\Phi$ and self-inductance $L$ decrease significantly.",
        "Total reluctance increases sharply, magnetic flux $\\Phi$ decreases, and self-inductance $L$ increases due to gap energy storage.",
        "Total reluctance increases sharply, while magnetic flux $\\Phi$ stays constant because magnetomotive force $NI$ is unchanged."
      ],
      "answerIndex": 1,
      "solution": "Because free-space permeability $\\mu_0$ is thousands of times smaller than ferromagnetic permeability $\\mu_{\\text{core}}$, even a $1\\text{ mm}$ air gap adds a large series reluctance $\\mathcal{R}_g = \\ell_g/(\\mu_0 A)$, driving total reluctance $\\mathcal{R}_{\\text{tot}} = \\mathcal{R}_c + \\mathcal{R}_g$ sharply upward. With fixed $\\text{MMF} = NI$, magnetic Ohm's law gives $\\Phi = NI/\\mathcal{R}_{\\text{tot}}$ (drops sharply) and $L = N\\Phi/I = N^2/\\mathcal{R}_{\\text{tot}}$ (also drops sharply!) (**Choice B**). **Choice D** forgets that fixed MMF is like fixed voltage—raising resistance cuts current (flux). **Choice A** inverts permeability ($\\mu_0 < \\mu_{\\text{core}}$). **Choice C** confuses higher saturation current capability (why gapped inductors tolerate bigger DC current without saturating) with higher inductance $L$—for the same turns $N$, $L = N^2/\\mathcal{R}_{\\text{tot}}$ always drops when an air gap is added!",
      "calculatorTip": "Remember the twin formulas $\\Phi = NI/\\mathcal{R}$ and $L = N^2/\\mathcal{R}$: an air gap **raises $\\mathcal{R}$**, so at fixed $N$ and $I$ it **lowers both $\\Phi$ and $L$** (while raising the saturation current limit).",
      "trap": "Choice C confuses 'air gaps store magnetic energy' with 'higher inductance'—at constant $N$, adding a gap strictly lowers $L = N^2/\\mathcal{R}$.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-11",
      "number": 11,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "PEC Wiring Design — Main Panel vs Subpanel Neutral-Ground Bond",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "During commissioning of a commercial building's electrical distribution system under the Philippine Electrical Code (PEC), why must the grounded (neutral) bus and equipment grounding bus be bonded **only at the main service disconnect** and kept isolated at all downstream subpanels?",
      "choices": [
        "Bonding at subpanels raises the ground-fault loop impedance too high for branch circuit breakers to trip during a line-to-case fault.",
        "Isolating neutral at subpanels is optional unless feeder voltage exceeds $600\\text{ V}$ line-to-line.",
        "Subpanel bonding diverts normal neutral load current onto metal conduits and enclosures, causing shock hazards.",
        "Subpanels operate as ungrounded delta systems where neutral conductors carry zero current under normal single-phase loads."
      ],
      "answerIndex": 2,
      "solution": "Connecting neutral to the equipment grounding bus at a downstream subpanel creates a **parallel return path** for normal unbalanced neutral load current through the equipment grounding conductor (EGC), steel conduits, panel cabinets, and building water pipes. That puts continuous current and touch voltage on exposed metallic parts and can blind ground-fault relays (**Choice C**). **Choice A** is backwards—an extra parallel path actually lowers impedance slightly while creating the dangerous stray-current path. **Choice D** is false—standard commercial subpanels carry 120/240 V or 230/400 V grounded neutral loads. **Choice B** is false—single-point neutral-ground bonding applies strictly to standard low-voltage building wiring (e.g., $230\\text{ V}$ / $400\\text{ V}$), not just $>600\\text{ V}$.",
      "calculatorTip": "PEC grounding rule: **One single neutral-to-ground bond per separately derived system** (at the main service disconnect), then keep neutral and EGC strictly separate in every subpanel.",
      "trap": "Choice A sounds technically plausible on impedance, but the actual reason for isolating subpanel neutral is preventing **objectionable neutral return current** from riding on grounded metal enclosures.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-12",
      "number": 12,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Power Plants — Load Factor to Capacity Factor Conversion",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A $25\\text{ MW}$ rated diesel generating station records an annual maximum demand of $20\\text{ MW}$ and an annual load factor of $60\\%$ over a $365\\text{-day}$ ($8{,}760\\text{-hour}$) year. What are its annual **capacity factor** and total annual energy output?",
      "choices": [
        "$60.0\\%$; $131{,}400\\text{ MWh}$",
        "$75.0\\%$; $164{,}250\\text{ MWh}$",
        "$48.0\\%$; $131{,}400\\text{ MWh}$",
        "$48.0\\%$; $105{,}120\\text{ MWh}$"
      ],
      "answerIndex": 3,
      "solution": "First find average load from **load factor** (which divides by **maximum demand**, NOT plant rating): $$P_{\\text{avg}} = \\text{LF} \\times P_{\\max} = 0.60 \\times 20\\text{ MW} = 12.0\\text{ MW}$$ Next compute **capacity factor** using installed **plant capacity** ($25\\text{ MW}$) and annual energy: $$\\text{CF} = \\frac{P_{\\text{avg}}}{P_{\\text{rated}}} = \\frac{12.0}{25.0} = 48.0\\%, \\qquad E = 12.0\\text{ MW} \\times 8{,}760\\text{ h} = 105{,}120\\text{ MWh}$$ matching **Choice D**. **Choice A** wrongly multiplies $0.60 \\times 25\\text{ MW} = 15\\text{ MW}$ (confusing load factor with capacity factor). **Choice C** gets $\\text{CF} = 48\\%$ right via $0.60 \\times (20/25)$ but still computes energy from $15\\text{ MW}$ instead of $12\\text{ MW}$. **Choice B** inverts the utilization ratio ($0.60 \\times 25/20 = 75\\%$).",
      "calculatorTip": "Denominator distinction: **Load Factor $= P_{\\text{avg}} / P_{\\max}$**; **Capacity Factor $= P_{\\text{avg}} / P_{\\text{rated}}$**. Thus $\\text{CF} = \\text{LF} \\times (P_{\\max}/P_{\\text{rated}}) \\le \\text{LF}$ always!",
      "trap": "Choice A ($131{,}400\\text{ MWh}$) multiplies the $60\\%$ load factor by plant rating ($25\\text{ MW}$) instead of peak demand ($20\\text{ MW}$).",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-13",
      "number": 13,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Instrumentation — True-RMS Meter Movement for Distorted AC",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A plant engineer must measure the true RMS line current drawn by a variable-frequency drive whose $60\\text{ Hz}$ waveform contains heavy 3rd and 5th harmonics. Which analog meter movement naturally indicates **true RMS current** regardless of waveform distortion?",
      "choices": [
        "Moving-iron (or electrodynamometer) movement, whose deflecting torque is proportional to the mean of $i^2(t)$.",
        "Electrostatic deflection movement, whose deflecting torque is proportional to the square of line voltage $v^2(t)$.",
        "Plain DC permanent-magnet moving-coil (PMMC) movement, whose deflecting torque tracks instantaneous $i(t)$.",
        "Rectifier-type PMMC movement, whose scale is calibrated using the $1.11$ sinusoidal form factor."
      ],
      "answerIndex": 0,
      "solution": "To read true RMS on a nonsinusoidal waveform containing harmonics, a meter must physically respond to the **time average of $i^2(t)$**. Both **moving-iron** and **electrodynamometer** (and thermocouple) ammeters develop deflecting torque $T_d \\propto \\overline{i^2(t)}$, so their scales read **true RMS** even on distorted VFD currents (**Choice A**). **Choice D** measures the rectified **average** value and multiplies by the pure-sine form factor $1.11$, introducing large reading errors on harmonic-rich waveforms. **Choice C** responds to the algebraic average $\\overline{i(t)}$, which is **zero** for symmetric AC! **Choice B** measures high voltage (not current).",
      "calculatorTip": "Meter-waveform map: **PMMC** = DC average (reads 0 on AC); **Rectifier PMMC** = average $\\times 1.11$ (pure sine ONLY); **Moving-Iron / Electrodynamometer / Thermocouple** = true RMS ($\\propto i^2$).",
      "trap": "Choice D (rectifier PMMC) works on clean utility sine waves, which lulls examinees into thinking it reads true RMS on distorted VFD waveforms too.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-14",
      "number": 14,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Electric Circuits 1 — Maximum Power Transfer & Efficiency",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A linear DC network measured at output terminals $a\\text{–}b$ yields open-circuit voltage $V_{\\text{oc}} = 24\\text{ V}$ and short-circuit current $I_{\\text{sc}} = 4\\text{ A}$. A variable resistor $R_L$ is connected across $a\\text{–}b$ and tuned for maximum power transfer. Find the required $R_L$, the maximum load power $P_{\\max}$, and the power transfer efficiency.",
      "choices": [
        "$R_L = 6\\;\\Omega$; $P_{\\max} = 24\\text{ W}$; $\\eta = 50\\%$",
        "$R_L = 6\\;\\Omega$; $P_{\\max} = 48\\text{ W}$; $\\eta = 50\\%$",
        "$R_L = 12\\;\\Omega$; $P_{\\max} = 24\\text{ W}$; $\\eta = 66.7\\%$",
        "$R_L = 6\\;\\Omega$; $P_{\\max} = 96\\text{ W}$; $\\eta = 100\\%$"
      ],
      "answerIndex": 0,
      "solution": "The Thévenin equivalent has $V_{\\text{th}} = V_{\\text{oc}} = 24\\text{ V}$ and $R_{\\text{th}} = V_{\\text{oc}} / I_{\\text{sc}} = 24 / 4 = 6\\;\\Omega$. Maximum power transfers when $R_L = R_{\\text{th}} = 6\\;\\Omega$. Then $I = 24 / (6 + 6) = 2\\text{ A}$, giving load power: $$P_{\\max} = I^2 R_L = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{24^2}{4(6)} = 24\\text{ W}$$ Because $R_L = R_{\\text{th}}$, half the total generated power ($24\\text{ W}$) is lost inside $R_{\\text{th}}$ and half goes to $R_L$, so efficiency is exactly $\\eta = 50\\%$ (**Choice A**). **Choice B** ($48\\text{ W}$) reports total power drawn from the Thévenin source ($V_{\\text{th}} I = 48\\text{ W}$) instead of load power. **Choice D** ($96\\text{ W}$) forgets the factor of $4$ in $V_{\\text{th}}^2/(4R_{\\text{th}})$ and ignores internal loss. **Choice C** sets $R_L = 2R_{\\text{th}}$, which lowers load power to $21.33\\text{ W}$ even though efficiency rises to $66.7\\%$.",
      "calculatorTip": "Quick check: $P_{\\max} = \\frac{1}{4} V_{\\text{oc}} I_{\\text{sc}} = \\frac{1}{4}(24)(4) = 24\\text{ W}$, and DC resistive max-power efficiency is ALWAYS $50\\%$ (never for bulk power grids!).",
      "trap": "Choice B ($48\\text{ W}$) computes total source output $V_{\\text{th}} I$ instead of the load's half—remember $50\\%$ of $48\\text{ W}$ is dissipated inside $R_{\\text{th}}$.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-15",
      "number": 15,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "AC Machinery — Synchronous Motor Over-Excitation (V-Curve)",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A three-phase synchronous motor drives a constant mechanical compressor torque from an infinite bus while initially running at unity power factor. If the operator increases the DC rotor field current $I_f$ (over-exciting the field) with shaft torque unchanged, how do speed, power factor, and armature current respond?",
      "choices": [
        "Speed stays fixed at synchronous speed $N_s$, power factor shifts to lagging, and armature current increases.",
        "Speed increases slightly above $N_s$, power factor shifts to leading, and armature current decreases.",
        "Speed stays fixed at synchronous speed $N_s$, power factor stays at unity, and armature current drops below its minimum.",
        "Speed stays fixed at synchronous speed $N_s$, power factor shifts to leading, and armature current increases."
      ],
      "answerIndex": 3,
      "solution": "A synchronous motor stays magnetically locked to the bus frequency at exact synchronous speed $N_s = 120f/P$ regardless of field excitation (until pull-out). At constant real shaft power $P$, unity power factor corresponds to the **bottom (minimum)** of the motor's **V-curve** ($I_a$ vs. $I_f$). Increasing $I_f$ above unity-PF excitation (**over-exciting**) makes $E_f$ larger, shifting the motor onto the right branch of the V-curve: **power factor becomes leading** (exporting VARs like a capacitor) and **armature current $I_a$ rises** to carry the extra leading reactive component (**Choice D**). **Choice B** forgets that excitation never changes synchronous motor speed. **Choice A** confuses over-excitation (leading) with under-excitation (lagging). **Choice C** is impossible because unity PF already minimizes $I_a$ for fixed real power $P$.",
      "calculatorTip": "Synchronous motor V-curve anchor: **Under-excited $\\to$ lagging PF**; **Normal $\\to$ unity PF (minimum $I_a$)**; **Over-excited $\\to$ leading PF ($I_a$ rises again)**. Speed is ALWAYS $N_s$!",
      "trap": "Choice B mixes up a synchronous motor with a DC shunt motor (where changing field current changes speed)—in an AC synchronous motor on an infinite bus, $I_f$ controls **power factor**, not speed!",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-16",
      "number": 16,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Research Methods — Convenience Sampling & External Validity",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An electrical engineering team studies residential peak-shaving savings using 40 volunteer households from a single affluent gated subdivision, then generalizes the measured percentage savings to all Philippine residential utility customers. What primary research validity is compromised?",
      "choices": [
        "Internal validity, because the smart-meter kilowatt-hour instruments automatically lose calibration when used in gated communities.",
        "External validity, because non-representative convenience sampling prevents generalizing results to the broader national population.",
        "Face validity, because residential electricity consumption cannot be quantified using kilowatt-hour meter readings.",
        "Test-retest reliability, because measuring 40 households instead of 100 always makes repeated readings inconsistent."
      ],
      "answerIndex": 1,
      "solution": "**External validity** measures whether study findings can legitimately be generalized beyond the tested sample to other populations, settings, or times. Drawing volunteers solely from one high-income gated subdivision introduces severe **selection/convenience bias** (different appliances, air-conditioning share, and tariff responsiveness than typical Philippine households), directly undermining **external validity** (**Choice B**). **Choice A** invents an instrument calibration error unrelated to sampling design (internal validity concerns cause-and-effect confounding **within** the tested group). **Choice D** confuses sample representativeness with measurement repeatability (reliability). **Choice C** is false because kWh metering is directly appropriate for measuring energy savings.",
      "calculatorTip": "Validity split: **Internal validity** = 'Did $X$ truly cause $Y$ inside this experiment?'; **External validity** = 'Can we generalize this sample's result to the wider population?'",
      "trap": "Choice A (internal validity) is the classic mix-up—when a study's flaw is a biased, unrepresentative sample being generalized nationwide, the violated criterion is **external validity**.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-17",
      "number": 17,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Power System Analysis — Per-Unit Impedance Base Change",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A synchronous generator has subtransient reactance $X''_d = 0.18\\text{ pu}$ rated on its own base of $50\\text{ MVA}$ and $13.8\\text{ kV}$. Convert $X''_d$ to a common system base of $100\\text{ MVA}$ and $13.2\\text{ kV}$ at the generator bus.",
      "choices": [
        "$0.3294\\text{ pu}$",
        "$0.0984\\text{ pu}$",
        "$0.3600\\text{ pu}$",
        "$0.3935\\text{ pu}$"
      ],
      "answerIndex": 3,
      "solution": "Apply the per-unit base-change formula with **new MVA on top** and **old kV on top** (squared): $$X_{\\text{new}} = X_{\\text{old}} \\left(\\frac{S_{\\text{base,new}}}{S_{\\text{base,old}}}\\right) \\left(\\frac{V_{\\text{base,old}}}{V_{\\text{base,new}}}\\right)^2 = 0.18 \\left(\\frac{100}{50}\\right) \\left(\\frac{13.8}{13.2}\\right)^2 = 0.36 \\times 1.092975 = 0.3935\\text{ pu}$$ matching **Choice D**. **Choice A** ($0.3294\\text{ pu}$) inverts the voltage ratio to $(13.2/13.8)^2$. **Choice C** ($0.3600\\text{ pu}$) omits the voltage-base adjustment completely. **Choice B** ($0.0984\\text{ pu}$) inverts the MVA ratio to $50/100$.",
      "calculatorTip": "Direction sanity check: **bigger $S_{\\text{base,new}} \\implies$ bigger $X_{\\text{pu}}$**; **smaller $V_{\\text{base,new}} \\implies$ bigger $X_{\\text{pu}}$** (since $Z_{\\text{base}} = V^2/S$ shrinks!). Both changes push $X_{\\text{pu}}$ UP above $0.36$ here!",
      "trap": "Choice A ($0.3294\\text{ pu}$) puts $(V_{\\text{new}}/V_{\\text{old}})^2$ instead of $(V_{\\text{old}}/V_{\\text{new}})^2$—always verify the direction using $Z_{\\text{base}} = V^2/S$.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-18",
      "number": 18,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Industrial Electronics — Power Switch Selection for PWM Inverter",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A drive engineer needs a single controllable power switch for a $480\\text{ V}$, $150\\text{ A}$ DC-link PWM inverter switching at $10\\text{ kHz}$ that supports **both turn-on and turn-off via a low-power voltage gate signal**. Which semiconductor device fits best?",
      "choices": [
        "TRIAC, because its bidirectional structure switches high-current DC links efficiently at $10\\text{ kHz}$.",
        "Unijunction Transistor (UJT), because it handles hundreds of amperes with negligible conduction voltage drop.",
        "Silicon Controlled Rectifier (SCR), because its gate terminal turns off DC inverter current cleanly at $10\\text{ kHz}$.",
        "Insulated-Gate Bipolar Transistor (IGBT), combining a voltage-controlled MOS gate with low-drop high-current conduction."
      ],
      "answerIndex": 3,
      "solution": "An **IGBT** merges the **high-impedance voltage-driven gate** of a MOSFET (requiring minimal gate power for rapid $10\\text{ kHz}$ PWM turn-on and turn-off) with the **low on-state voltage drop** of a bipolar junction at high voltage and current ($480\\text{ V}$, $150\\text{ A}$) (**Choice D**). **Choice C** fails because an **SCR** is a latching semi-controlled switch—a gate pulse turns it ON, but it **cannot** turn OFF by gate signal on a DC bus without bulky external commutation circuits. **Choice A** fails because a **TRIAC** is a low-frequency AC line-commutated switch ($50/60\\text{ Hz}$) with poor $dv/dt$ and turn-off capability. **Choice B** fails because a **UJT** is a tiny low-power triggering oscillator device, never a $150\\text{ A}$ power switch.",
      "calculatorTip": "Power switch map: **MOSFET** = lowest voltage, highest frequency ($>50\\text{ kHz}$); **IGBT** = medium-high voltage/current PWM drives ($1\\text{–}20\\text{ kHz}$); **SCR** = highest power line-commutated AC/HVDC (turn-on only).",
      "trap": "Choice C forgets that an SCR lacks gate turn-off capability on a DC link—once latched ON, removing the gate signal does nothing until anode current drops below holding current.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-19",
      "number": 19,
      "subtopic": "EE Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Illumination — Inverse-Square & Cosine-Cubed Law",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A street luminaire approximated as a uniform point source of luminous intensity $I = 2{,}500\\text{ cd}$ is mounted $5\\text{ m}$ directly above a flat roadway. Compute the **horizontal illuminance** on the pavement at a spot $5\\text{ m}$ horizontally away from the pole base.",
      "choices": [
        "$50.00\\text{ lux}$",
        "$100.00\\text{ lux}$",
        "$35.36\\text{ lux}$",
        "$70.71\\text{ lux}$"
      ],
      "answerIndex": 2,
      "solution": "At height $h = 5\\text{ m}$ and horizontal offset $d = 5\\text{ m}$, slant distance squared is $r^2 = 5^2 + 5^2 = 50\\text{ m}^2$ ($r = 5\\sqrt{2}\\text{ m}$) and the incidence angle satisfies $\\cos\\theta = h/r = 5/(5\\sqrt{2}) = 1/\\sqrt{2}$. Applying the inverse-square law with horizontal cosine projection: $$E_h = \\frac{I}{r^2}\\cos\\theta = \\frac{2{,}500}{50}\\left(\\frac{1}{\\sqrt{2}}\\right) = 25\\sqrt{2} \\approx 35.36\\text{ lux}$$ matching **Choice C**. **Choice A** ($50.00\\text{ lux}$) computes the normal illuminance $I/r^2$ without multiplying by $\\cos\\theta$. **Choice D** ($70.71\\text{ lux}$) multiplies $I/h^2$ by only a single $\\cos\\theta$ instead of $\\cos^3\\theta$. **Choice B** ($100.00\\text{ lux}$) evaluates $I/h^2$ directly underneath the pole ($d = 0$).",
      "calculatorTip": "Horizontal illuminance shortcut: $E_h = \\dfrac{I\\,h}{(h^2 + d^2)^{3/2}} = \\dfrac{2500 \\times 5}{50^{1.5}} = 35.36\\text{ lx}$. Never forget the exponent **$3/2$** (which bundles $1/r^2$ AND $\\cos\\theta = h/r$!).",
      "trap": "Choice A ($50.00\\text{ lux}$) forgets that slanted rays spread across a larger horizontal pavement footprint by factor $\\cos\\theta = 0.7071$.",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-20",
      "number": 20,
      "subtopic": "EE Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Substation Design — Busbar Scheme Selection",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A bulk $230\\text{ kV}$ transmission substation must keep **every feeder and transformer continuously energized** while ANY single circuit breaker is taken out for maintenance, yet cost less than a full double-breaker-double-bus layout ($2$ breakers per circuit). Which busbar scheme meets this specification?",
      "choices": [
        "Single-bus single-breaker scheme, where one main bus connects all outgoing feeders through individual breakers.",
        "Breaker-and-a-half bus scheme, where two circuits share three circuit breakers between two energized main buses.",
        "Sectionalized single-bus scheme without transfer bus, where a bus-tie breaker divides one bus into two halves.",
        "Radial stub-bus scheme, where each incoming transformer feeds a dedicated non-interconnected load bus."
      ],
      "answerIndex": 1,
      "solution": "In a **breaker-and-a-half** layout, each bay serves **two** outgoing circuits through **three** series breakers strung between two main buses ($1.5$ breakers/circuit). Any single breaker (or even an entire main bus!) can be opened for maintenance while both circuits remain continuously fed through the remaining closed breakers—delivering high reliability at lower breaker cost than double-breaker-double-bus (**Choice B**). **Choice A** drops a circuit whenever its breaker is removed and fails completely on a bus fault. **Choice D** provides zero alternate path during breaker or transformer maintenance. **Choice C** still disconnects a circuit whenever its own feeder breaker is taken out of service.",
      "calculatorTip": "Substation reliability ladder (cost & continuity): Single Bus < Sectionalized Single Bus < Main & Transfer < Ring Bus < **Breaker-and-a-Half ($1.5$ CB/bay)** < Double-Breaker Double-Bus ($2$ CB/bay).",
      "trap": "Choice C (sectionalized single bus) limits the impact of a bus fault to half the substation, but taking any individual feeder breaker out for maintenance still de-energizes that feeder!",
      "path": [
        "EE Professional Subjects",
        "Cold Mixed Drills (No Hints)",
        "EE Mixed — Method & Principle Selection"
      ]
    },
    {
      "id": "omix-21",
      "number": 21,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "EE Laws (R.A. 7920) — PEE vs REE Plan Signing Scope",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A licensed Registered Electrical Engineer (REE) with six years of industrial experience drafts the complete electrical plans and specifications for a new $650\\text{ kVA}$, $13.8\\text{ kV}$ manufacturing facility and prepares to sign and seal them for LGU building-permit approval. Under **R.A. 7920**, what is required?",
      "choices": [
        "The REE may sign and seal the plans alone because six years of practice exceeds the four-year experience mark.",
        "A Professional Electrical Engineer (PEE) must sign and seal the plans; REEs cannot seal permit plans.",
        "The REE and a Registered Master Electrician (RME) may co-sign the plans jointly in place of a PEE.",
        "The REE may sign and seal up to $500\\text{ kVA}$ alone, so only the excess $150\\text{ kVA}$ portion needs a PEE signature."
      ],
      "answerIndex": 1,
      "solution": "Under **R.A. 7920 (New Electrical Engineering Law)**, the exclusive authority to **sign and seal electrical plans, designs, and specifications** belongs strictly to a **Professional Electrical Engineer (PEE)** (**Choice B**). An REE is licensed to supervise installation, operation, repair, and maintenance of electrical equipment of any rating (and prepare design work under PEE responsibility), never to independently seal permit plans. **Choice A** confuses the 4-year experience prerequisite to apply for the PEE technical upgrade with automatic PEE authority. **Choice D** mixes up the **$500\\text{ kVA} / 600\\text{ V}$ RME installation-supervision ceiling** with plan signing. **Choice C** has no legal basis under R.A. 7920.",
      "calculatorTip": "R.A. 7920 scope split: **PEE** = sole signer/sealer of electrical plans; **REE** = supervision/operation/maintenance (no kVA/V cap, no plan sealing); **RME** = supervision/installation up to **$500\\text{ kVA}$ and $600\\text{ V}$**.",
      "trap": "Choice D blends the $500\\text{ kVA}$ RME limit into REE plan signing—an REE cannot sign and seal permit plans at ANY kVA level until upgraded to PEE!",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-22",
      "number": 22,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Code of Ethics (PRC BEE Res. 65 s. 2024) — Safety vs Confidentiality",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "While auditing a factory's switchgear room, an REE uncovers an undocumented feeder jumper bypassing overcurrent protection and creating an imminent fire and electrocution risk. The client cites a Non-Disclosure Agreement (NDA) and orders the engineer to omit the defect from all reports. Under **PRC BEE Resolution No. 65, s. 2024**, what is the proper ethical course?",
      "choices": [
        "Continue signing off on safe operation because BEE Res. No. 22, s. 1995 places plant safety exclusively on the facility owner.",
        "Upload photographs of the client's proprietary switchgear wiring directly to public social media to force immediate compliance.",
        "Refuse to hide the hazard, report it formally to the client, and escalate to authorities if life safety stays at risk.",
        "Honor the NDA strictly by omitting the defect from the written audit report, since client confidentiality overrides all other provisions."
      ],
      "answerIndex": 2,
      "solution": "Under the **Revised Code of Ethics for Licensed Electrical Engineering Practitioners (PRC BEE Res. No. 65, s. 2024**, which repealed Res. No. 08 s. 2011), **Article I** requires honest technical reporting, due diligence, and safeguarding human life, safety, and property—duties that override commercial secrecy whenever public safety is at imminent risk (**Choice C**). **Choice D** misapplies Article II's NDA/confidentiality clause to cover up an active hazard and falsify a technical report. **Choice B** violates Article I's **Social Media Conduct** and Article II's **Confidentiality/IP** provisions (escalation must follow lawful professional/regulatory channels, not reckless public posting). **Choice A** cites the long-superseded 1995 resolution and wrongly abdicates the engineer's safety duty.",
      "calculatorTip": "Res. 65 s. 2024 hierarchy: **Public life/safety & truthful technical reports > Client NDA**, while escalation must remain lawful and professional (not social-media shaming).",
      "trap": "Choice D uses the real NDA section of Res. 65 s. 2024 as bait—confidentiality protects legitimate business secrets, never falsified safety reports.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-23",
      "number": 23,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "PRC BEE Res. No. 07, s. 2025 — PEE Dry Seal vs Optional QR Code",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A city Office of the Building Official (OBO) refuses to accept a PEE's properly signed, PTR-stamped, and dry-sealed electrical permit drawings solely because no QR code appears beside the seal. Under **PRC BEE Resolution No. 07, s. 2025**, how should this rejection be evaluated?",
      "choices": [
        "Invalid rejection — the QR code is strictly an optional supplementary feature, and its omission does not affect plan validity.",
        "Invalid rejection — neither a physical dry seal nor a QR code is required once plans include the PEE's PRC license number.",
        "Valid rejection — QR codes are optional for residential dwellings but strictly mandatory for all commercial and industrial permits.",
        "Valid rejection — Res. No. 07, s. 2025 replaced the physical embossed PEE dry seal with a mandatory digital QR code."
      ],
      "answerIndex": 0,
      "solution": "**PRC BEE Resolution No. 07, s. 2025** (May 7, 2025) introduced the **Optional Use of a QR Code as a Supplementary Feature to the PEE Dry Seal**. It explicitly affirms that the physical embossed **PEE dry seal** mandated by R.A. 7920 Sec. 26 remains the primary legal authentication feature, that adding a QR code is **optional** (placed adjacent without obscuring the dry seal), and that **non-use of a QR code does NOT affect the validity** of signed and sealed electrical documents (**Choice A**). **Choice D** and **Choice C** falsely turn an optional trial supplement into a mandatory replacement. **Choice B** violates R.A. 7920 Sec. 26 by claiming the mandatory dry seal is unnecessary.",
      "calculatorTip": "Res. 07 s. 2025 in one line: **PEE Dry Seal = MANDATORY primary authentication; QR Code = OPTIONAL supplementary add-on** (non-use never invalidates plans).",
      "trap": "Choice D mirrors a widespread misconception that QR verification replaced physical PEE dry seals—Res. 07 s. 2025 explicitly keeps the dry seal mandatory.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-24",
      "number": 24,
      "subtopic": "ESAS Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Engineering Economics — Incremental B/C Ratio Decision",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A utility must choose between two **mutually exclusive** feeder automation designs with equal study lives and MARR. Design X yields present worth of benefits $B_X = \\text{₱}12\\text{ M}$ at cost $C_X = \\text{₱}8\\text{ M}$ ($B/C = 1.50$). Design Y yields $B_Y = \\text{₱}16\\text{ M}$ at cost $C_Y = \\text{₱}11\\text{ M}$ ($B/C = 1.45$). Using proper **incremental $B/C$ analysis**, which design should be chosen and what is $\\Delta B / \\Delta C$?",
      "choices": [
        "Select Design Y, because its standalone ratio $1.45 > 1.0$ automatically beats any cheaper project.",
        "Select Design Y, because incremental $\\Delta B / \\Delta C = 1.33 > 1.0$.",
        "Select Design X, because incremental $\\Delta B / \\Delta C = 0.75 < 1.0$.",
        "Select Design X, because its standalone ratio $1.50$ exceeds Design Y's $1.45$."
      ],
      "answerIndex": 1,
      "solution": "For **mutually exclusive** alternatives, never pick simply by highest standalone $B/C$ ratio! Rank by ascending cost (Design X: $\\text{₱}8\\text{ M}$, then Design Y: $\\text{₱}11\\text{ M}$). First verify X is acceptable ($12/8 = 1.50 \\ge 1.0$). Next test the **extra investment** from X to Y: $$\\frac{\\Delta B}{\\Delta C} = \\frac{16 - 12}{11 - 8} = \\frac{4}{3} = 1.33 > 1.0$$ Because the extra $\\text{₱}3\\text{ M}$ earns $\\text{₱}4\\text{ M}$ in extra benefits (net gain $+\\text{₱}1\\text{ M}$ over X, raising NPW from $\\text{₱}4\\text{ M}$ to $\\text{₱}5\\text{ M}$), **Design Y is justified** (**Choice B**). **Choice D** falls for the classic highest-ratio fallacy. **Choice C** inverts the incremental fraction as $\\Delta C / \\Delta B = 3/4 = 0.75$. **Choice A** uses an invalid shortcut—if $B_Y$ had been $\\text{₱}13.5\\text{ M}$, standalone $B/C_Y = 1.23 > 1.0$ yet incremental $\\Delta B/\\Delta C = 1.5/3 = 0.50 < 1.0$, making X better!",
      "calculatorTip": "Quick NPW sanity check: $\\text{NPW}_X = 12 - 8 = \\text{₱}4\\text{ M}$ vs. $\\text{NPW}_Y = 16 - 11 = \\text{₱}5\\text{ M}$. Incremental $B/C > 1$ ALWAYS agrees with higher NPW!",
      "trap": "Choice D picks the higher standalone $B/C$ ($1.50$ vs. $1.45$)—that mistake throws away $\\text{₱}1\\text{ M}$ of extra net present worth on mutually exclusive options.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-25",
      "number": 25,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "BOSH & R.A. 11058 — LOTO vs Control Stop Pushbutton",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Before replacing a faulty starter contactor inside a $480\\text{ V}$ motor control center, a foreman tells a technician to press the door-mounted red STOP pushbutton and tape a paper warning note over it instead of locking out the upstream feeder breaker. Why does this violate electrical safety standards and R.A. 11058?",
      "choices": [
        "A taped warning note legally satisfies Lockout/Tagout (LOTO) whenever the upstream breaker is located inside the same electrical room.",
        "A red STOP pushbutton already isolates all three supply phases mechanically, so only insulating rubber gloves are additionally required.",
        "A control pushbutton does not positively isolate line power, and a paper note lacks a personal physical lock plus zero-energy verification.",
        "Pressing the STOP pushbutton counts as hazard elimination under the Hierarchy of Controls, making upstream disconnection redundant."
      ],
      "answerIndex": 2,
      "solution": "A STOP pushbutton interrupts only a low-voltage **control circuit**—full $480\\text{ V}$ line voltage remains live on the contactor line lugs, and a stuck relay or remote PLC start command can re-energize the motor at any moment! Proper **Lockout/Tagout (LOTO)** requires opening the **physical energy-isolating disconnect**, applying each worker's **personal padlock and danger tag**, and verifying absence of voltage with a tested voltmeter (**live-dead-live** test) (**Choice C**). **Choice B** and **Choice D** misclassify a control switch as full mechanical isolation/elimination. **Choice A** ignores that tags alone (without locks) cannot physically stop accidental re-energization.",
      "calculatorTip": "Electrical LOTO sequence: **Isolate upstream disconnect $\\to$ Lock + Tag (personal key) $\\to$ Try start $\\to$ Test zero voltage (Live-Dead-Live)**.",
      "trap": "Choice B treats PPE (gloves) + STOP button as a substitute for Lockout/Tagout—PPE is the LAST resort in the Hierarchy of Controls, never a replacement for de-energizing and locking out.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-26",
      "number": 26,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Technopreneurship 101 — Patent vs Trademark vs Copyright",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An electrical engineering startup develops (1) a novel solid-state arc-fault tripping circuit topology, (2) a distinctive stylized lightning-bolt brand logo, and (3) original embedded C firmware source code. Which intellectual property tools match items (1), (2), and (3), respectively?",
      "choices": [
        "Trademark; Patent; Copyright",
        "Patent; Trademark; Copyright",
        "Patent; Copyright; Trade Secret only",
        "Copyright; Trademark; Patent"
      ],
      "answerIndex": 1,
      "solution": "Match each IP mechanism to what it legally protects: (1) a new, inventive, industrially applicable technical device or circuit topology is protected by a **Patent**; (2) a distinctive brand name, symbol, or logo identifying commercial origin is protected by a **Trademark**; and (3) original written expression—including software/firmware source code—is protected by **Copyright** (**Choice B**). **Choice D** swaps Patent and Copyright (copyright protects source code expression, not functional hardware inventions). **Choice A** swaps Trademark and Patent. **Choice C** misclassifies a commercial brand logo as Copyright alone and wrongly limits firmware protection to Trade Secret only.",
      "calculatorTip": "Technopreneurship IP trio: **Patent** = functional invention/process; **Trademark** = brand name/logo; **Copyright** = original written/artistic work & source code.",
      "trap": "Choice D trips engineers who think software is patented by default and circuit schematics are copyrighted—functional technical inventions take **patents**, whereas source code takes **copyright**.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-27",
      "number": 27,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Environmental Engineering — Philippine Laws & COD vs BOD5",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An industrial battery-recycling plant discharges treated effluent into a river while storing spent lead-acid electrolyte drums on site. Which Philippine environmental laws govern **wastewater discharge** and **hazardous-waste storage**, respectively, and how does Chemical Oxygen Demand ($\\text{COD}$) compare with 5-day Biochemical Oxygen Demand ($\\text{BOD}_5$)?",
      "choices": [
        "R.A. 9275 and R.A. 9003; $\\text{BOD}_5 > \\text{COD}$ because aerobic bacteria oxidize inert inorganic salts faster than dichromate.",
        "R.A. 6969 and R.A. 8749; $\\text{COD} = \\text{BOD}_5$ for all industrial wastewaters regardless of toxic heavy-metal content.",
        "R.A. 8749 and R.A. 9003; $\\text{COD} \\ge \\text{BOD}_5$ because chemical oxidation requires five full days of microbial incubation.",
        "R.A. 9275 and R.A. 6969; $\\text{COD} \\ge \\text{BOD}_5$ since chemical oxidation captures non-biodegradable organics too."
      ],
      "answerIndex": 3,
      "solution": "Water effluent falls under **R.A. 9275** (Philippine Clean Water Act of 2004), while spent acid and lead-contaminated battery wastes fall under **R.A. 6969** (Toxic Substances and Hazardous and Nuclear Wastes Control Act of 1990). Analytically, **$\\text{COD} \\ge \\text{BOD}_5$** because a strong chemical oxidant (potassium dichromate) oxidizes nearly **all** organic compounds (both biodegradable and recalcitrant) in ~2 hours, whereas $\\text{BOD}_5$ measures only the fraction microbes digest in 5 days (**Choice D**). **Choice C** cites R.A. 8749 (Clean Air Act) and R.A. 9003 (Ecological Solid Waste Management — non-hazardous municipal solid waste). **Choice A** cites R.A. 9003 for hazardous waste and reverses $\\text{COD}$ vs. $\\text{BOD}_5$. **Choice B** swaps the acts and ignores that heavy metals inhibit $\\text{BOD}_5$ bacteria.",
      "calculatorTip": "Philippine Env Law quartet: **8749 = Air**, **9275 = Water**, **9003 = Solid Waste**, **6969 = Toxic/Hazardous**. And always **$\\text{COD} \\ge \\text{BOD}_5$**!",
      "trap": "Choice A puts spent acid drums under R.A. 9003 (Solid Waste)—hazardous/toxic industrial wastes belong strictly under **R.A. 6969**, never R.A. 9003.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-28",
      "number": 28,
      "subtopic": "ESAS Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Microprocessor Systems — Address Bus Width to Memory Capacity",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An embedded microprocessor has a $20\\text{-bit}$ address bus and an $8\\text{-bit}$ ($1\\text{-byte}$) data bus in a byte-addressable memory architecture. What is the maximum memory capacity the processor can directly address?",
      "choices": [
        "$256\\text{ KiB}$ ($262{,}144\\text{ bytes}$)",
        "$1\\text{ MiB}$ ($1{,}048{,}576\\text{ bytes}$)",
        "$8\\text{ MiB}$ ($8{,}388{,}608\\text{ bytes}$)",
        "$64\\text{ KiB}$ ($65{,}536\\text{ bytes}$)"
      ],
      "answerIndex": 1,
      "solution": "An $n$-bit address bus generates $2^n$ distinct addresses. With $n = 20$ bits and $1\\text{ byte}$ per addressable location (8-bit data width): $$\\text{Max Memory} = 2^{20}\\text{ locations} \\times 1\\text{ byte/location} = 1{,}048{,}576\\text{ bytes} = 1{,}024\\text{ KiB} = 1\\text{ MiB}$$ matching **Choice B**. **Choice D** ($64\\text{ KiB}$) corresponds to a $16\\text{-bit}$ address bus ($2^{16}$). **Choice C** ($8\\text{ MiB}$) mistakenly multiplies $1\\text{ MiB}$ by $8$ (confusing $8\\text{ bits} = 1\\text{ byte}$ with $8\\text{ bytes}$ per location!). **Choice A** ($256\\text{ KiB}$) corresponds to an $18\\text{-bit}$ address bus ($2^{18}$).",
      "calculatorTip": "Binary power anchors: $2^{10} = 1\\text{ KiB}$, $2^{16} = 64\\text{ KiB}$, **$2^{20} = 1\\text{ MiB}$**, $2^{24} = 16\\text{ MiB}$, $2^{32} = 4\\text{ GiB}$. Check whether the data width is $8\\text{ bits}$ ($= 1\\text{ byte}$, NOT $8\\text{ bytes}$!).",
      "trap": "Choice C ($8\\text{ MiB}$) multiplies $2^{20}$ by $8$—forgetting that an $8\\text{-bit}$ data bus holds $1\\text{ byte}$ per address, yielding $8\\text{ Mibit} = 1\\text{ MiB}$!",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-29",
      "number": 29,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Microprocessor Architecture — Interrupts & Harvard Architecture",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A digital protection-relay CPU must respond within microseconds when an external overcurrent trip pin fires (without wasting CPU loops checking the pin), while also fetching its next instruction and reading a data sample in the **same clock cycle**. Which I/O mechanism and memory architecture satisfy both needs?",
      "choices": [
        "Hardware interrupt; Von Neumann architecture (single shared memory bus).",
        "Programmed polling; Von Neumann architecture (single shared memory bus).",
        "Programmed polling; Harvard architecture (separate instruction and data buses).",
        "Hardware interrupt; Harvard architecture (separate instruction and data buses)."
      ],
      "answerIndex": 3,
      "solution": "A **hardware interrupt** lets the CPU run background metering tasks at full speed and jump immediately to an Interrupt Service Routine (ISR) the instant the trip pin asserts—eliminating busy-wait polling overhead. Meanwhile, **Harvard architecture** separates program memory and data memory onto independent buses, permitting simultaneous instruction fetch and data read in a single clock cycle (eliminating the Von Neumann bus bottleneck) (**Choice D**). **Choice B** and **Choice C** use **polling**, which wastes CPU cycles continuously reading the status bit. **Choice A** uses **Von Neumann architecture**, whose single shared bus cannot fetch an instruction and load operand data over the same bus on the same cycle.",
      "calculatorTip": "Architecture pair: **Von Neumann** = 1 shared bus (code + data share memory); **Harvard** = 2 separate buses (simultaneous fetch + data access, popular in DSPs/MCUs).",
      "trap": "Choice A gets the hardware interrupt right but picks Von Neumann—remember the classic 'Von Neumann bottleneck' prevents simultaneous instruction and data transfers on one bus.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-30",
      "number": 30,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Energy Efficiency Law (R.A. 11285) — Type 1 CECO vs Type 2 CEM",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "After expanding its cold-storage wing, a food-processing plant's annual electricity usage rises from $1{,}200{,}000\\text{ kWh}$ to $4{,}600{,}000\\text{ kWh}$. Under **R.A. 11285 (Energy Efficiency and Conservation Act)**, how do its Designated Establishment tier and mandatory energy-officer credential change?",
      "choices": [
        "It upgrades from Type 2 (requiring a CECO) to Type 1 (requiring a CEM) once usage crosses $4{,}000{,}000\\text{ kWh/yr}$.",
        "It moves from Type 1 (CECO required) to Type 2 (CEM required) upon exceeding $4{,}000{,}000\\text{ kWh/yr}$.",
        "It moves from exempt to Type 1 (requiring a CECO), because Type 2 starts only above $10{,}000{,}000\\text{ kWh/yr}$.",
        "It remains Type 1 with no personnel change, because R.A. 11285 mandates a CEM only for electric distribution utilities."
      ],
      "answerIndex": 1,
      "solution": "Under **R.A. 11285** and its DOE IRR, Designated Establishments are classified by annual energy consumption: **Type 1** spans **$500{,}000\\text{ kWh}$ to $4{,}000{,}000\\text{ kWh}$** per year and must designate a **Certified Energy Conservation Officer (CECO)**; **Type 2** exceeds **$4{,}000{,}000\\text{ kWh}$** per year and must appoint a **Certified Energy Manager (CEM)** (**Choice B**). Moving from $1.2\\text{ M kWh}$ to $4.6\\text{ M kWh}$ crosses the $4.0\\text{ M kWh}$ boundary from Type 1 to Type 2. **Choice C** misstates both the $500\\text{k kWh}$ entry floor and the $4\\text{M kWh}$ Type 2 boundary. **Choice A** flips Type 1 and Type 2 labels. **Choice D** wrongly excludes industrial/commercial energy consumers.",
      "calculatorTip": "R.A. 11285 thresholds: **$0.5\\text{–}4.0\\text{ M kWh/yr} \\to$ Type 1 (CECO)**; **$> 4.0\\text{ M kWh/yr} \\to$ Type 2 (CEM)** (plus mandatory energy audits!).",
      "trap": "Choice A swaps Type 1 and Type 2 numbering—higher energy tier is **Type 2** (managed by a **CEM**), while lower tier is **Type 1** (**CECO**).",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-31",
      "number": 31,
      "subtopic": "ESAS Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Chemistry — Faraday's Law Electrolysis Valency Trap",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A copper electrorefining cell passes a steady DC current of $10.0\\text{ A}$ for $965\\text{ seconds}$ through an aqueous $\\text{CuSO}_4$ solution ($\\text{Cu}^{2+}$ ions). Taking atomic mass of $\\text{Cu} = 63.55\\text{ g/mol}$ and Faraday's constant $F = 96{,}500\\text{ C/mol}$, what mass of metallic copper plates onto the cathode at $100\\%$ current efficiency?",
      "choices": [
        "$31.78\\text{ g}$",
        "$1.59\\text{ g}$",
        "$3.18\\text{ g}$",
        "$6.36\\text{ g}$"
      ],
      "answerIndex": 2,
      "solution": "Total charge passed is $Q = I\\,t = (10.0\\text{ A})(965\\text{ s}) = 9{,}650\\text{ C}$, which equals $9{,}650 / 96{,}500 = 0.10\\text{ mol}$ of electrons. Each copper ion requires **$n = 2$ electrons** to plate out ($\\text{Cu}^{2+} + 2e^- \\to \\text{Cu}$): $$m = \\frac{Q \\cdot M}{n \\cdot F} = \\frac{9{,}650 \\times 63.55}{2 \\times 96{,}500} = 0.05 \\times 63.55 = 3.1775 \\approx 3.18\\text{ g}$$ matching **Choice C**. **Choice D** ($6.36\\text{ g}$) forgets the ion charge $n = 2$ (computing as if copper were monovalent $\\text{Cu}^+$). **Choice B** ($1.59\\text{ g}$) erroneously divides by $n = 4$. **Choice A** ($31.78\\text{ g}$) slips a factor of $10$ in $9{,}650/96{,}500$.",
      "calculatorTip": "Faraday shortcut: $m = (I t M) / (n F)$. Always check the ion's oxidation state $n$ (**$\\text{Ag}^+ \\to 1$, $\\text{Cu}^{2+} \\to 2$, $\\text{Al}^{3+} \\to 3$**).",
      "trap": "Choice D ($6.36\\text{ g}$) is the #1 electrochemistry mistake—dropping the $2$ electrons per $\\text{Cu}^{2+}$ ion doubles the calculated mass!",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-32",
      "number": 32,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Physics — Dimensional Analysis of Magnetic Energy Density",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Using SI units—magnetic flux density $B$ in tesla ($\\text{T} = \\text{N}/(\\text{A}\\cdot\\text{m})$) and free-space permeability $\\mu_0$ in $\\text{N}/\\text{A}^2$—which expression is **dimensionally consistent** with energy per unit volume ($\\text{J}/\\text{m}^3 = \\text{N}/\\text{m}^2$)?",
      "choices": [
        "$u = \\dfrac{B^2}{2\\mu_0}$",
        "$u = \\dfrac{B}{2\\mu_0}$",
        "$u = \\dfrac{\\mu_0 B^2}{2}$",
        "$u = \\dfrac{B^2 \\mu_0^2}{2}$"
      ],
      "answerIndex": 0,
      "solution": "Check SI dimensions directly: $[B^2] = \\text{N}^2 / (\\text{A}^2\\cdot\\text{m}^2)$ and $[\\mu_0] = \\text{N}/\\text{A}^2$. Dividing $[B^2]/[\\mu_0]$ cancels $\\text{A}^2$ and one factor of $\\text{N}$: $$\\left[\\frac{B^2}{2\\mu_0}\\right] = \\frac{\\text{N}^2 / (\\text{A}^2\\cdot\\text{m}^2)}{\\text{N}/\\text{A}^2} = \\frac{\\text{N}}{\\text{m}^2} = \\frac{\\text{N}\\cdot\\text{m}}{\\text{m}^3} = \\frac{\\text{J}}{\\text{m}^3}$$ matching **Choice A**! **Choice C** gives $\\text{N}^3/(\\text{A}^4\\text{m}^2)$ (confusing magnetic $B^2/(2\\mu_0)$ with electric $\\frac{1}{2}\\varepsilon_0 E^2$, where $\\varepsilon_0$ is in the numerator!). **Choice B** gives $\\text{A}/\\text{m}$, which is magnetic field intensity $H$, NOT energy density. **Choice D** gives $\\text{N}^4/(\\text{A}^6\\text{m}^2)$.",
      "calculatorTip": "Notice the mirror-image trap: electric energy density puts $\\varepsilon_0$ **on top** ($\\frac{1}{2}\\varepsilon_0 E^2$), while magnetic energy density puts $\\mu_0$ **on bottom** ($\\frac{B^2}{2\\mu_0}$)—unit cancellation verifies it in 5 seconds!",
      "trap": "Choice C ($\\frac{1}{2}\\mu_0 B^2$) copies the shape of $\\frac{1}{2}\\varepsilon_0 E^2$ blindly without checking units—remember $\\frac{1}{2}\\mu_0 H^2$ has $\\mu_0$ on top, whereas $\\frac{B^2}{2\\mu_0}$ has $\\mu_0$ on bottom.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-33",
      "number": 33,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Electrical Standards — IEC 60529 IP Enclosure Rating",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A coastal wastewater pumping station requires an outdoor motor junction box that is **completely dust-tight** and withstands **powerful direct water jets from any direction** during washdown (without needing continuous underwater immersion). Which IEC 60529 IP code is the exact minimum match?",
      "choices": [
        "IP46 (first digit 4 = solids $>1\\text{ mm}$; second digit 6 = powerful water jets)",
        "IP65 (first digit 6 = dust-tight; second digit 5 = low-pressure water jets)",
        "IP54 (first digit 5 = dust-protected; second digit 4 = splashing water)",
        "IP66 (first digit 6 = dust-tight; second digit 6 = powerful water jets)"
      ],
      "answerIndex": 3,
      "solution": "In **IEC 60529** (`IP XY`), the first digit `X` rates **solid/dust ingress** (`5` = dust-protected with limited harmless entry; **`6` = completely dust-tight**), and the second digit `Y` rates **liquid ingress** (`4` = splashing, `5` = low-pressure water jets, **`6` = powerful water jets**, `7` = temporary immersion). Thus **IP66** is the exact minimum match (**Choice D**). **Choice C** (`IP54`) fails both requirements (neither dust-tight nor jet-rated). **Choice B** (`IP65`) handles only low-pressure nozzle jets, not powerful direct washdown jets. **Choice A** (`IP46`) blocks wires $>1\\text{ mm}$ but offers zero dust protection.",
      "calculatorTip": "Quick IP anchor: **First digit = Solids (`6` = dust-tight)**; **Second digit = Water (`4` splash, `5` light jet, `6` powerful jet, `7/8` immersion)**.",
      "trap": "Choice B (`IP65`) is the most tempting look-alike—remember `5` is low-pressure water jets while `6` specifically designates **powerful water jets** / heavy seas.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-34",
      "number": 34,
      "subtopic": "ESAS Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Basic Thermodynamics — Carnot Heat Pump vs Refrigerator COP",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A reversible Carnot **heat pump** maintains an industrial drying chamber at $47^\\circ\\text{C}$ by extracting ambient heat from outdoor air at $7^\\circ\\text{C}$. What is its theoretical Coefficient of Performance ($\\text{COP}_{\\text{HP}}$)?",
      "choices": [
        "$8.00$",
        "$0.125$",
        "$7.00$",
        "$1.18$"
      ],
      "answerIndex": 0,
      "solution": "Convert both temperatures to **absolute Kelvin** first: $T_H = 47 + 273 = 320\\text{ K}$ and $T_L = 7 + 273 = 280\\text{ K}$ (using $273.15$ gives $320.15/40 = 8.004 \\approx 8.00$ as well). Because a **heat pump's** desired output is heat delivered to the **hot** space ($Q_H$), its Carnot COP puts **$T_H$ in the numerator**: $$\\text{COP}_{\\text{HP}} = \\frac{T_H}{T_H - T_L} = \\frac{320}{320 - 280} = \\frac{320}{40} = 8.00$$ matching **Choice A**. **Choice C** ($7.00$) uses $T_L/(T_H - T_L) = 280/40$, which is the **refrigerator** $\\text{COP}_R$ (always exactly $1$ less than $\\text{COP}_{\\text{HP}}$!). **Choice D** ($1.18$) forgets to convert Celsius to Kelvin ($47/40 = 1.175$). **Choice B** ($0.125$) computes Carnot heat-engine efficiency $(T_H - T_L)/T_H = 40/320$.",
      "calculatorTip": "Unbreakable identity: **$\\text{COP}_{\\text{HP}} = \\text{COP}_R + 1$** ($8 = 7 + 1$). Always convert $^\\circ\\text{C} \\to \\text{K}$ before dividing!",
      "trap": "Choice C ($7.00$) calculates refrigerator cooling COP instead of heat-pump heating COP—always check whether the machine is heating ($T_H$ on top) or cooling ($T_L$ on top).",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-35",
      "number": 35,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Fluid Mechanics — Hot-Water Pump Cavitation Mechanism",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A centrifugal cooling-water pump suddenly begins rattling like gravel and loses discharge head when inlet water temperature rises sharply, even though suction elevation and flow rate stayed constant. What phenomenon started, and why did warmer water trigger it?",
      "choices": [
        "Water hammer — warmer water increases fluid density and bulk modulus, sending acoustic pressure shockwaves back down the pipe.",
        "Air-binding — warmer water dissolves far more atmospheric oxygen, releasing extra gas pockets at the discharge flange.",
        "Cavitation — warmer water raises vapor pressure $P_v$, cutting $\\text{NPSH}_A$ below $\\text{NPSH}_R$ so bubbles implode.",
        "Laminar stalling — warmer water becomes dramatically more viscous, dropping the Reynolds number below $2{,}300$ inside the impeller."
      ],
      "answerIndex": 2,
      "solution": "The gravel-like noise and abrupt head drop signal **cavitation**: at the low-pressure suction eye of the impeller, local static pressure falls to the liquid's **vapor pressure $P_v$**, boiling water into vapor bubbles that collapse violently in higher-pressure impeller zones (pitting metal). Heating water **raises its vapor pressure $P_v$ sharply**, which directly shrinks Net Positive Suction Head Available ($\\text{NPSH}_A = \\frac{P_{\\text{atm}} - P_v}{\\gamma} - z_s - h_f$) until $\\text{NPSH}_A < \\text{NPSH}_R$ (**Choice C**). **Choice A** (water hammer) is caused by rapid valve closure or pump trip, not steady warm inlet water. **Choice D** is backwards—heating liquids **lowers** viscosity (raising Reynolds number). **Choice B** is chemically backwards—gas solubility in water **decreases** as temperature rises.",
      "calculatorTip": "Cavitation prevention checklist: raise suction tank pressure/level, cut suction pipe friction losses, or **cool the liquid** (lower $P_v$) so $\\text{NPSH}_A > \\text{NPSH}_R$.",
      "trap": "Choice D confuses liquid viscosity with gas viscosity—heating **liquids** makes them **less** viscous, while heating **gases** makes them **more** viscous.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-36",
      "number": 36,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Deformable Bodies — Euler Buckling End-Condition Scaling",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A long slender steel substation gantry column originally pinned at both ends (effective length factor $K = 1.0$) is structurally modified so both ends are rigidly fixed against rotation ($K = 0.5$), keeping material, cross-section, and length identical. How does its theoretical Euler critical buckling load $P_{\\text{cr}}$ change?",
      "choices": [
        "It remains unchanged, because Euler buckling depends solely on Young's modulus $E$, moment of inertia $I$, and length $L$.",
        "It drops to one-fourth of its original critical load, because multiplying $K^2$ by $0.25$ lowers the numerator.",
        "It increases to four times its original critical load, because $P_{\\text{cr}}$ varies inversely with $(K L)^2$.",
        "It increases to twice its original critical load, because halving the effective length factor $K$ doubles stiffness linearly."
      ],
      "answerIndex": 2,
      "solution": "Euler's elastic buckling formula is: $$P_{\\text{cr}} = \\frac{\\pi^2 E I}{(K L)^2}$$ Because $K$ sits **squared in the denominator**, changing end supports from pinned–pinned ($K = 1.0$) to fixed–fixed ($K = 0.5$) divides the denominator by $(0.5)^2 = 1/4$, multiplying $P_{\\text{cr}}$ by **$4\\times$** (**Choice C**). **Choice D** forgets the square on $K L$. **Choice A** ignores end-restraint boundary conditions completely. **Choice B** puts $K^2$ in the numerator instead of the denominator.",
      "calculatorTip": "Euler $K$-factors to lock in: **Fixed–Fixed = $0.5$ ($4\\times$ load)**; **Fixed–Pinned = $0.7$ ($\\approx 2\\times$)**; **Pinned–Pinned = $1.0$ ($1\\times$)**; **Fixed–Free flagpole = $2.0$ ($1/4\\times$ load)**.",
      "trap": "Choice D ($2\\times$) forgets the exponent $2$ in $(KL)^2$—cutting effective length in half quadruples buckling strength!",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-37",
      "number": 37,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Chemistry & Energy — Temperature Effect on Silicon Solar PV",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "At noon under constant solar irradiance ($1{,}000\\text{ W/m}^2$), the cell temperature of a rooftop crystalline-silicon photovoltaic (PV) module climbs from $25^\\circ\\text{C}$ to $65^\\circ\\text{C}$. How do the panel's open-circuit voltage $V_{\\text{oc}}$ and maximum power output $P_{\\max}$ respond?",
      "choices": [
        "Both $V_{\\text{oc}}$ and $P_{\\max}$ decrease noticeably, because higher temperature sharply lowers silicon junction voltage.",
        "Both $V_{\\text{oc}}$ and $P_{\\max}$ increase noticeably, because hotter cells absorb more thermal energy and generate extra electricity.",
        "Open-circuit voltage $V_{\\text{oc}}$ stays constant while $P_{\\max}$ rises slightly due to higher short-circuit current $I_{\\text{sc}}$.",
        "Short-circuit current $I_{\\text{sc}}$ drops to nearly zero while $V_{\\text{oc}}$ climbs above its $25^\\circ\\text{C}$ rating."
      ],
      "answerIndex": 0,
      "solution": "A silicon solar cell is a semiconductor $p\\text{–}n$ junction diode. Raising cell temperature shrinks the silicon band gap slightly (giving a tiny $+0.05\\%/^\\circ\\text{C}$ bump in $I_{\\text{sc}}$) while causing reverse saturation current $I_0$ to surge exponentially—pulling **$V_{\\text{oc}}$ down sharply** (typically $-0.30\\%$ to $-0.35\\%/^\\circ\\text{C}$) and dragging **maximum power $P_{\\max}$ down** roughly $-0.35\\%$ to $-0.45\\%/^\\circ\\text{C}$ (**Choice A**). That is why cool, bright mornings produce higher PV voltage (critical for PEC inverter max-voltage sizing!) and ventilated panel mounting improves yield. **Choice B** confuses solar **PV** (photons, hates heat) with solar **thermal** collectors. **Choice C** and **Choice D** miss the strong negative temperature coefficient of $V_{\\text{oc}}$.",
      "calculatorTip": "Silicon PV temperature rule: **Hotter panel $\\implies$ lower $V_{\\text{oc}}$ and lower $P_{\\max}$**; **Coldest morning $\\implies$ highest $V_{\\text{oc}}$** (used to verify inverter input voltage limit!).",
      "trap": "Choice B reflects everyday intuition ('hotter sunny day = more solar power')—in reality, PV power loves **bright sunlight** and **cool air**, NOT high cell heat.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-38",
      "number": 38,
      "subtopic": "ESAS Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Project Management — CPM Total Float & Crashing Non-Critical Task",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "In a substation upgrade CPM schedule, Activity M has Earliest Start $\\text{ES} = 4\\text{ days}$, Earliest Finish $\\text{EF} = 9\\text{ days}$, Latest Start $\\text{LS} = 8\\text{ days}$, and Latest Finish $\\text{LF} = 13\\text{ days}$. What is Activity M's **total float**, and if overtime crashes Activity M from $5\\text{ days}$ down to $3\\text{ days}$, by how many days does the **overall project duration** shorten?",
      "choices": [
        "$9\\text{ days}$ total float; shortens overall project by $2\\text{ days}$.",
        "$4\\text{ days}$ total float; shortens overall project by $2\\text{ days}$.",
        "$5\\text{ days}$ total float; shortens overall project by $0\\text{ days}$.",
        "$4\\text{ days}$ total float; shortens overall project by $0\\text{ days}$."
      ],
      "answerIndex": 3,
      "solution": "Total float (slack) is the schedule cushion before delaying the project finish: $$\\text{TF} = \\text{LS} - \\text{ES} = 8 - 4 = 4\\text{ days} \\quad (\\text{also } \\text{LF} - \\text{EF} = 13 - 9 = 4\\text{ days})$$ Because $\\text{TF} = 4 > 0$, Activity M is **NOT on the critical path**. Spending overtime money to crash a non-critical activity only adds more idle slack to its branch while the parallel critical path still governs completion—so total project duration shortens by **$0\\text{ days}$** (**Choice D**). **Choice B** wrongly assumes crashing any activity cuts overall schedule time. **Choice C** confuses Activity M's duration ($\\text{EF} - \\text{ES} = 5\\text{ days}$) with its float. **Choice A** confuses $\\text{EF} = 9$ with float and misapplies crashing.",
      "calculatorTip": "CPM crashing rule: **ONLY crash activities on the critical path ($\\text{TF} = 0$)**, starting with the lowest crash cost per day!",
      "trap": "Choice B gets the $4\\text{-day}$ float right but still deducts $2\\text{ days}$ from project completion—crashing a non-critical task wastes money for zero schedule reduction.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-39",
      "number": 39,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Materials Science — Quenched Martensite vs Tempering",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "High-strength carbon-steel bolts for transmission towers are austenitized and rapidly water-quenched into martensite, then immediately subjected to **tempering** before service. Why is as-quenched martensite rarely put into structural service without tempering?",
      "choices": [
        "Water quenching removes all carbon from the steel surface; tempering diffuses fresh carbon atoms back into the core.",
        "Water quenching creates a porous coarse-grained structure; tempering melts and re-solidifies the steel into an FCC copper-like lattice.",
        "As-quenched martensite is too soft and ductile to carry bolt tension; tempering raises its ultimate hardness to the maximum possible value.",
        "As-quenched martensite is brittle and stressed; tempering restores toughness and ductility with slight softening."
      ],
      "answerIndex": 3,
      "solution": "Rapid quenching traps carbon in a distorted body-centered tetragonal (BCT) **martensite** lattice—extremely hard and strong, yet dangerously **brittle** and loaded with quench-induced residual stresses that can snap bolts under shock loads. **Tempering** (reheating below the lower critical temperature $A_1$, typically $200\\text{–}600^\\circ\\text{C}$) precipitates fine carbides, relieves internal stresses, and **dramatically increases toughness and ductility** with only a controlled reduction in hardness (**Choice D**). **Choice C** reverses the hardness/toughness effect of tempering. **Choice A** describes **carburizing** (case-hardening), not tempering. **Choice B** is completely false—tempering stays far below the melting point and produces fine ferrite + cementite (tempered martensite), not FCC steel.",
      "calculatorTip": "Steel heat-treatment pair: **Quench** = maximum hardness + high brittleness; **Temper** = controlled softening to gain **toughness & shock resistance**.",
      "trap": "Choice C misreads everyday English 'tempering' as 'making harder'—in metallurgy, tempering actually **reduces** excessive quench hardness slightly to eliminate brittle fracture.",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-40",
      "number": 40,
      "subtopic": "ESAS Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Engineering Economics — Inflation & Real vs Market Discount Rate",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "During an investment study with positive annual inflation, an engineer projects future revenues in **actual (then-current, inflated) pesos** but discounts them using the lower **real (inflation-free) interest rate** instead of the combined market rate. What systematic error does this create in the project's Net Present Worth (NPW)?",
      "choices": [
        "It artificially overstates NPW, because inflated future pesos must be discounted at the higher combined market interest rate.",
        "It artificially understates NPW, because using a lower discount rate shrinks the present value of distant future inflows.",
        "It leaves NPW unchanged and distorts only the undiscounted simple payback period.",
        "It produces zero error in NPW, because inflation affects both cash inflows and discount factors equally regardless of which rate is used."
      ],
      "answerIndex": 0,
      "solution": "Inflation consistency requires matching cash-flow units to the discount rate: **constant-peso (real) cash flows** pair with the **real rate $i_r$**, while **actual/then-current (inflated) cash flows** pair with the higher **market (combined) rate** $i_m = i_r + f + i_r f$. Discounting inflated future pesos with the **smaller** rate $i_r$ under-discounts future benefits, **systematically overstating NPW** and making marginal projects appear artificially attractive (**Choice A**). **Choice B** gets discounting backwards—a lower discount rate **increases** present value, never shrinks it! **Choice D** ignores the core cash-flow/rate consistency rule. **Choice C** is false because NPW directly depends on the discount rate.",
      "calculatorTip": "Inflation pairing rule: **Real pesos $\\leftrightarrow$ Real rate $i_r$**; **Actual (inflated) pesos $\\leftrightarrow$ Market rate $i_m = i_r + f + i_r f$**. Never mix the two!",
      "trap": "Choice B forgets the inverse relationship between discount rate and present value—dividing by a **too-small** $(1 + i_r)^n$ inflates NPW upward!",
      "path": [
        "ESAS",
        "Cold Mixed Drills (No Hints)",
        "ESAS Mixed — Decision & Principle Selection"
      ]
    },
    {
      "id": "omix-41",
      "number": 41,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Numerical Methods — Bisection Minimum Iteration Count",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A root of a continuous function $f(x)$ lies inside the sign-changing bracket $[1.0,\\; 3.0]$. What is the **minimum number of bisection iterations $n$** required so that the final bracket width $(b_n - a_n) = (b - a)/2^n$ is strictly less than $0.001$?",
      "choices": [
        "$10$",
        "$11$",
        "$12$",
        "$9$"
      ],
      "answerIndex": 1,
      "solution": "The initial bracket width is $b - a = 3.0 - 1.0 = 2.0$. We require: $$\\frac{2.0}{2^n} < 0.001 \\iff 2^n > 2{,}000 \\iff n > \\log_2(2{,}000) = \\frac{\\ln 2{,}000}{\\ln 2} \\approx 10.966$$ Since $n$ must be an integer, rounding UP gives **$n = 11$** ($2^{11} = 2{,}048 > 2{,}000$, final width $= 0.000977 < 0.001$) (**Choice B**). **Choice A** ($10$) leaves bracket width $2/1{,}024 = 0.001953 > 0.001$ (happens if you forget $b - a = 2$ and test $2^n > 1{,}000$!). **Choice C** ($12$) adds one unnecessary iteration beyond the minimum. **Choice D** ($9$) leaves width $0.00391$.",
      "calculatorTip": "Always check the initial interval width $b - a$ first: `ln((3 - 1) / 0.001) / ln(2) = 10.966 → ceil = 11`.",
      "trap": "Choice A ($10$) is the #1 bisection trap—memorizing '$10$ iterations for $10^{-3}$' works ONLY when initial width $b - a = 1$, NOT when $b - a = 2$!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-42",
      "number": 42,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Engineering Data Analysis — Hypergeometric vs Binomial Selection",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A quality inspector draws $5$ fuses **without replacement** from a small carton containing $20$ fuses ($4$ defective, $16$ good) to find the exact probability of drawing exactly $2$ defective fuses. Which probability model is exact here, and why is the Binomial distribution inaccurate?",
      "choices": [
        "Hypergeometric distribution, because sampling $25\\%$ of a small carton without replacement changes defect probability after each draw.",
        "Poisson distribution, because counting defective items in a finite batch of $5$ draws always follows a continuous rate parameter.",
        "Geometric distribution, because it models the exact number of defectives observed inside a fixed sample size of $5$.",
        "Binomial distribution, because every fuse is either defective or good regardless of whether fuses are replaced."
      ],
      "answerIndex": 0,
      "solution": "Drawing **without replacement** from a small finite lot ($n/N = 5/20 = 25\\% > 5\\%$) makes consecutive draws **dependent**—for example, if the first fuse is defective, only $3$ defectives remain among $19$ fuses ($p$ drops from $4/20$ to $3/19$). The exact discrete model is the **Hypergeometric distribution**: $P(X=2) = \\frac{\\binom{4}{2}\\binom{16}{3}}{\\binom{20}{5}}$ (**Choice A**). **Choice D** violates the Binomial requirement of independent trials with constant $p$. **Choice B** confuses fixed-lot sampling with rare arrivals in continuous time/space (Poisson). **Choice C** confuses total defects in $n$ draws with waiting time until the **first** defect (Geometric).",
      "calculatorTip": "Discrete distribution selector: **With replacement (or $n < 0.05 N$) $\\to$ Binomial**; **Without replacement from small lot $\\to$ Hypergeometric**; **Trials until 1st hit $\\to$ Geometric**; **Rare rate per time/area $\\to$ Poisson**.",
      "trap": "Choice D sees two outcomes ('defective' vs 'good') and jumps straight to Binomial—always check whether draws are **without replacement** from a small lot!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-43",
      "number": 43,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Engineering Data Analysis — Regression SST/SSR/SSE & R-Squared",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A linear regression of transformer top-oil temperature versus load current across $n = 12$ test readings yields Total Sum of Squares $\\text{SST} = 400$ and Error (Residual) Sum of Squares $\\text{SSE} = 64$. Find the Regression Sum of Squares $\\text{SSR}$ and the coefficient of determination $R^2$.",
      "choices": [
        "$\\text{SSR} = 464$; $R^2 = 0.84$",
        "$\\text{SSR} = 336$; $R^2 = 0.16$",
        "$\\text{SSR} = 336$; $R^2 = 0.84$",
        "$\\text{SSR} = 336$; $R^2 = 0.9165$"
      ],
      "answerIndex": 2,
      "solution": "In ordinary least-squares linear regression with an intercept, total variation splits cleanly as $\\text{SST} = \\text{SSR} + \\text{SSE}$: $$\\text{SSR} = \\text{SST} - \\text{SSE} = 400 - 64 = 336$$ The coefficient of determination $R^2$ is the fraction of total variance **explained** by the regression model: $$R^2 = \\frac{\\text{SSR}}{\\text{SST}} = 1 - \\frac{\\text{SSE}}{\\text{SST}} = \\frac{336}{400} = 0.84$$ matching **Choice C**. **Choice B** ($0.16$) computes the **unexplained** error fraction $\\text{SSE}/\\text{SST}$ instead of $1 - \\text{SSE}/\\text{SST}$. **Choice D** ($0.9165$) takes $\\sqrt{0.84}$, which is the correlation magnitude $|r|$, NOT $R^2$! **Choice A** ($464$) adds $\\text{SST} + \\text{SSE}$ instead of subtracting.",
      "calculatorTip": "Regression anchor: **$\\text{SST} = \\text{SSR} + \\text{SSE}$** (so $\\text{SSR} \\le \\text{SST}$ always!) and **$R^2 = \\text{SSR}/\\text{SST}$** (do NOT take the square root unless asked for $|r|$!).",
      "trap": "Choice D ($0.9165$) computes correlation $|r| = \\sqrt{R^2}$ instead of the coefficient of determination $R^2$.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-44",
      "number": 44,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Calculus 1 — L'Hôpital's Rule Non-Indeterminate Failure",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "To evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{\\cos x}{x + 1}$, a student differentiates numerator and denominator separately to get $\\displaystyle \\lim_{x \\to 0} \\frac{-\\sin x}{1} = 0$. Why is this result incorrect?",
      "choices": [
        "The denominator approaches $0$ as $x \\to 0$, making the true limit $+\\infty$ instead of $0$.",
        "The numerator $\\cos x$ fails to be differentiable at $x = 0$, breaking the smoothness condition of L'Hôpital's Rule.",
        "L'Hôpital's Rule requires applying the quotient rule to the whole fraction rather than differentiating top and bottom separately.",
        "Direct substitution gives $1/1 = 1$ (not $0/0$ or $\\infty/\\infty$), so L'Hôpital's Rule is invalid here."
      ],
      "answerIndex": 3,
      "solution": "**L'Hôpital's Rule is valid ONLY for true indeterminate forms** ($0/0$ or $\\pm\\infty/\\pm\\infty$). Always try direct substitution first: at $x = 0$, $\\cos(0) = 1$ and $0 + 1 = 1$, so the limit immediately equals $1/1 = 1$! Blindly differentiating a determinate fraction produces a bogus answer ($0 \\ne 1$) (**Choice D**). **Choice C** states the exact opposite of L'Hôpital's Rule (when valid, L'Hôpital **does** differentiate top and bottom separately, not by quotient rule). **Choice B** is false because $\\cos x$ is infinitely differentiable everywhere. **Choice A** misreads $x + 1$ at $x = 0$ (which equals $1$, not $0$).",
      "calculatorTip": "Mandatory Step 0 on EVERY limit: **plug in $x_0$ first!** Use L'Hôpital ONLY after confirming $0/0$ or $\\infty/\\infty$.",
      "trap": "Choice C catches students who half-remember 'don't use the quotient rule' and blame the differentiation rule instead of the missing $0/0$ precondition.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-45",
      "number": 45,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Numerical Methods — Simpson's 1/3 Rule Exactness on Cubics",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Evaluate $\\displaystyle \\int_0^4 x^3\\,dx$ using **Simpson's $1/3$ rule** with $n = 2$ equal subintervals ($h = 2$), and state its error compared with the exact integral.",
      "choices": [
        "$80.0$ (overestimates exact value by $16.0$)",
        "$64.0$ (exact; error $= 0$)",
        "$64.0$ (approximate; nonzero error $= 4.0$)",
        "$48.0$ (underestimates exact value by $16.0$)"
      ],
      "answerIndex": 1,
      "solution": "With $a = 0$, $b = 4$, $n = 2$, step size $h = 2$ gives nodes $x_0 = 0, x_1 = 2, x_2 = 4$ and values $f(0) = 0, f(2) = 8, f(4) = 64$. Simpson's $1/3$ rule computes: $$I_{\\text{S1/3}} = \\frac{h}{3}\\bigl[f(0) + 4f(2) + f(4)\\bigr] = \\frac{2}{3}\\bigl[0 + 4(8) + 64\\bigr] = \\frac{2}{3}(96) = 64.0$$ The exact integral is $\\left[\\frac{x^4}{4}\\right]_0^4 = 64.0$, so the error is **identically zero**—a celebrated property of Simpson's $1/3$ rule whose error term $-\\frac{(b-a)h^4}{180}f^{(4)}(\\xi)$ vanishes for every polynomial up to **degree $3$** (**Choice B**)! **Choice A** ($80.0$) is the Trapezoidal rule result $\\frac{2}{2}[0 + 2(8) + 64] = 80$. **Choice D** ($48.0$) drops the midpoint weight $4$ down to $1$, using uniform weights $(1, 1, 1)$ with $\\frac{h}{3}$ ($\\frac{2}{3}[0 + 8 + 64] = 48.0$, or equivalently using prefactor $h/4$ instead of $h/3$). **Choice C** misses that $f^{(4)}(x) = 0$ for $x^3$ makes Simpson's $1/3$ exact.",
      "calculatorTip": "Degree of exactness bonus: **Trapezoidal** = exact up to degree $1$ (lines); **Simpson's $1/3$ & $3/8$** = exact up to **degree $3$ (cubics!)**, even though $1/3$ fits parabolas!",
      "trap": "Choice A ($80.0$) uses Trapezoidal weights `(1, 2, 1)` instead of Simpson's `(1, 4, 1)`—and Choice C wrongly assumes a quadratic-fit rule must have error on a cubic.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-46",
      "number": 46,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Numerical Methods — Necessary vs Sufficient Convergence of Gauss-Seidel",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "When solving a linear system $Ax = b$ using the iterative **Gauss–Seidel** method, which condition is **both necessary and sufficient** to guarantee convergence from **any** initial guess $x^{(0)}$?",
      "choices": [
        "The coefficient matrix $A$ must be symmetric with all entries strictly positive.",
        "The spectral radius of the Gauss–Seidel iteration matrix satisfies $\\rho(T_{\\text{GS}}) < 1$.",
        "The determinant of $A$ must be nonzero ($\\det A \\ne 0$) so the system has a unique solution.",
        "The coefficient matrix $A$ must be strictly diagonally dominant in every single row."
      ],
      "answerIndex": 1,
      "solution": "Writing Gauss–Seidel in fixed-point form $x^{(k+1)} = T_{\\text{GS}} x^{(k)} + c$, convergence for **every** starting guess $x^{(0)}$ holds **if and only if** the spectral radius (largest eigenvalue magnitude) satisfies **$\\rho(T_{\\text{GS}}) < 1$** (**Choice B**). **Choice D** states a ***sufficient*** condition, NOT a necessary one—many symmetric positive-definite (SPD) matrices fail strict diagonal dominance yet still converge via Gauss–Seidel (Ostrowski–Reich theorem). **Choice C** guarantees a unique algebraic solution exists, NOT that Gauss–Seidel will converge to it (many invertible matrices diverge!). **Choice A** confuses positive entries with positive definiteness—for example, $\\begin{pmatrix}1 & 2\\\\2 & 1\\end{pmatrix}$ is symmetric with all positive entries yet is indefinite and diverges under Gauss–Seidel!",
      "calculatorTip": "Distinguish cleanly: **Necessary & Sufficient** = $\\rho(T) < 1$; **Sufficient guarantees** = Strictly diagonally dominant (Jacobi & GS) OR Symmetric Positive Definite (GS).",
      "trap": "Choice D is the most common board-exam blur—strict diagonal dominance is a quick **sufficient** check, NOT a strict **necessary** requirement!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-47",
      "number": 47,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Calculus 2 — Volume of Revolution About Y-Axis (Shell vs Disk)",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "The first-quadrant region bounded by the parabola $y = x^2$, the $x$-axis ($y = 0$), and the vertical line $x = 2$ is revolved around the **$y$-axis**. What is the exact volume of the resulting solid?",
      "choices": [
        "$\\dfrac{32\\pi}{5}$",
        "$16\\pi$",
        "$4\\pi$",
        "$8\\pi$"
      ],
      "answerIndex": 3,
      "solution": "Revolving vertical strips of height $h = x^2$ and radius $r = x$ around the **$y$-axis** makes the **cylindrical shell method** immediate: $$V = 2\\pi \\int_0^2 x \\cdot (x^2)\\,dx = 2\\pi \\left[\\frac{x^4}{4}\\right]_0^2 = 2\\pi(4) = 8\\pi$$ (Cross-check via washers in $y$: $\\pi\\int_0^4 (2^2 - (\\sqrt{y})^2)\\,dy = \\pi[4y - y^2/2]_0^4 = 8\\pi$!) Matching **Choice D**. **Choice A** ($\\frac{32\\pi}{5}$) revolves around the **$x$-axis** instead of the $y$-axis ($\\pi\\int_0^2 x^4\\,dx$). **Choice C** ($4\\pi$) drops the factor of $2$ in the shell circumference $2\\pi r$. **Choice B** ($16\\pi$) is the full cylinder $\\pi (2^2)(4)$ without hollowing out the inner paraboloid.",
      "calculatorTip": "Method selector: curve given as $y = f(x)$ rotated around **$x$-axis $\\to$ Disk/Washer** ($\\pi\\int y^2 dx$); rotated around **$y$-axis $\\to$ Shell** ($2\\pi\\int x y\\,dx$)!",
      "trap": "Choice A ($\\frac{32\\pi}{5}$) automatically applies $\\pi\\int y^2\\,dx$ without noticing the axis of rotation is the **$y$-axis**, not the $x$-axis.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-48",
      "number": 48,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Engineering Data Analysis — True Meaning of a 95% Confidence Interval",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A metrology lab measures $40$ resistors from a production lot and computes a **$95\\%$ confidence interval** for the true population mean resistance $\\mu$ as $[99.4\\;\\Omega,\\; 100.6\\;\\Omega]$. Which statement correctly interprets this interval?",
      "choices": [
        "After observing this interval, there is a $95\\%$ probability that the population mean $\\mu$ randomly varies inside $[99.4, 100.6]$.",
        "Exactly $95\\%$ of all individual resistors manufactured in the entire lot have resistances between $99.4\\;\\Omega$ and $100.6\\;\\Omega$.",
        "The interval comes from a sampling method that captures the fixed unknown mean $\\mu$ in $95\\%$ of repeated random samples of size $40$.",
        "At least $38$ of the $40$ measured resistors in this sample must lie inside the interval $[99.4\\;\\Omega,\\; 100.6\\;\\Omega]$."
      ],
      "answerIndex": 2,
      "solution": "In frequentist statistics, the population mean $\\mu$ is a **fixed** (non-random) constant, while the **randomness lives in the sample interval** $[\\bar{x} - E, \\bar{x} + E]$. A **$95\\%$ confidence level** means that if you repeated the sampling-and-interval procedure many times, $95\\%$ of the constructed intervals would trap the true $\\mu$ (**Choice C**). **Choice B** confuses a confidence interval for the **mean $\\mu$** (which shrinks as $1/\\sqrt{n}$) with a tolerance/prediction interval for **individual units**. **Choice A** misplaces randomness onto the fixed constant $\\mu$. **Choice D** confuses the confidence interval for the sample average with the spread of the 40 individual readings.",
      "calculatorTip": "Confidence-interval trap filter: reject any answer claiming '$95\\%$ of individual items fall inside' (that's individual spread, NOT the uncertainty of the **mean** $\\mu$!).",
      "trap": "Choice B is the most widespread engineering misinterpretation—a $95\\%$ CI for $\\mu$ gets arbitrarily narrow as $n \\to \\infty$, whereas individual resistor spread stays wide.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-49",
      "number": 49,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Differential Equations — Repeated-Root IVP Evaluation",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Find the value of $y(1)$ for the solution of the initial-value problem $y'' + 4y' + 4y = 0$ subject to $y(0) = 3$ and $y'(0) = -2$.",
      "choices": [
        "$7e^{-2} \\approx 0.9473$",
        "$e^{-2} \\approx 0.1353$",
        "$3e^{-2} \\approx 0.4060$",
        "$11e^{-2} \\approx 1.4887$"
      ],
      "answerIndex": 0,
      "solution": "The characteristic equation $r^2 + 4r + 4 = (r + 2)^2 = 0$ has a **repeated real root** $r = -2$, so the general solution requires a $t$-factor: $$y(t) = (C_1 + C_2 t)e^{-2t}$$ Applying $y(0) = 3$ gives $C_1 = 3$. Differentiating with the product rule: $$y'(t) = \\bigl(C_2 - 2C_1 - 2C_2 t\\bigr)e^{-2t} \\implies y'(0) = C_2 - 2(3) = -2 \\implies C_2 = 4$$ Thus $y(t) = (3 + 4t)e^{-2t}$, and at $t = 1$: $y(1) = 7e^{-2} \\approx 0.9473$ (**Choice A**). **Choice C** ($3e^{-2}$) omits the second linearly independent term $C_2 t e^{-2t}$! **Choice B** ($e^{-2}$) forgets the product-rule derivative $-2C_1$ and wrongly sets $C_2 = y'(0) = -2$. **Choice D** ($11e^{-2}$) makes a sign error setting $C_2 = 6 + 2 = 8$.",
      "calculatorTip": "Laplace cross-check: $(s^2+4s+4)Y - 3s - (-2) - 4(3) = 0 \\implies Y = \\frac{3s + 10}{(s+2)^2} = \\frac{3}{s+2} + \\frac{4}{(s+2)^2} \\implies (3 + 4t)e^{-2t}$!",
      "trap": "Choice B ($e^{-2}$) sets $C_2 = y'(0)$ directly, forgetting that differentiating $C_1 e^{-2t}$ contributes $-2C_1 = -6$ to $y'(0)$!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-50",
      "number": 50,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Calculus 1 — Gradient Magnitude & Maximum Directional Derivative",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A flat plate has temperature distribution $T(x, y) = 3x^2 y - y^3$ (in $^\\circ\\text{C}$, with $x, y$ in meters). What is the **maximum rate of increase** of temperature at the point $(1, 2)$?",
      "choices": [
        "$19.21\\;^\\circ\\text{C/m}$",
        "$21\\;^\\circ\\text{C/m}$",
        "$3\\;^\\circ\\text{C/m}$",
        "$15\\;^\\circ\\text{C/m}$"
      ],
      "answerIndex": 3,
      "solution": "The maximum directional derivative of a differentiable scalar field equals the **magnitude of its gradient** $\\|\\nabla T\\|$. Compute both partial derivatives at $(1, 2)$: $$T_x = 6xy \\implies T_x(1, 2) = 12, \\qquad T_y = 3x^2 - 3y^2 \\implies T_y(1, 2) = 3(1) - 3(4) = -9$$ Therefore $\\nabla T(1, 2) = \\langle 12, -9 \\rangle$ and its magnitude is: $$\\|\\nabla T(1, 2)\\| = \\sqrt{12^2 + (-9)^2} = \\sqrt{144 + 81} = \\sqrt{225} = 15\\;^\\circ\\text{C/m}$$ matching **Choice D**. **Choice A** ($19.21$) flips the minus sign in $T_y$ ($3 + 12 = 15 \\to \\sqrt{12^2+15^2}$). **Choice B** ($21$) adds $|12| + |-9|$ instead of taking the Euclidean norm. **Choice C** ($3$) sums the components algebraically ($12 - 9 = 3$).",
      "calculatorTip": "Multivariable cue: **Direction of fastest increase** $= \\nabla T$; **Magnitude of fastest increase** $= \\|\\nabla T\\| = \\sqrt{T_x^2 + T_y^2}$ (notice $12, 9, 15$ is a $3\\text{–}4\\text{–}5$ triangle $\\times 3$!).",
      "trap": "Choice C ($3$) adds partial derivatives directly instead of taking the vector magnitude $\\sqrt{T_x^2 + T_y^2}$.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-51",
      "number": 51,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Numerical Methods — Newton-Raphson Breakdown & Failure Cases",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "While solving $f(x) = 0$ with the **Newton–Raphson** iteration $x_{n+1} = x_n - f(x_n)/f'(x_n)$, which condition causes immediate divergence or degrades convergence from quadratic to linear?",
      "choices": [
        "Approaching a flat turning point ($f'(x_n) \\approx 0$) or converging toward a multiple root where $f'(r) = 0$.",
        "Applying the method to a smooth transcendental equation containing exponential or trigonometric terms.",
        "Starting close to a simple root where $f'(r) \\ne 0$ and the second derivative $f''(x)$ is continuous.",
        "Choosing an initial guess $x_0$ on the side of the root where $f(x_0)$ and $f'(x_0)$ share the same sign."
      ],
      "answerIndex": 0,
      "solution": "Because Newton–Raphson divides by $f'(x_n)$ at every step, hitting a near-horizontal tangent ($f'(x_n) \\approx 0$) flings $x_{n+1}$ wildly away (or crashes on division by zero). Moreover, if the true root $r$ has multiplicity $m \\ge 2$ ($f(r) = f'(r) = 0$), standard Newton–Raphson loses its signature quadratic convergence and drops to slow **linear** convergence (**Choice A**). **Choice C** states the exact ideal condition where Newton–Raphson achieves guaranteed local quadratic convergence. **Choice B** is false—Newton–Raphson handles smooth transcendental equations effortlessly. **Choice D** is completely harmless (having $f(x_0)$ and $f'(x_0)$ of the same sign simply steps $x_1$ leftward toward the root!).",
      "calculatorTip": "Newton–Raphson failure checklist: **$f'(x_n) \\approx 0$** (horizontal tangent blow-up), **inflection point oscillation**, **bad far-off guess**, or **multiple root ($f'(r)=0$, slows to linear)**.",
      "trap": "Choice D invents a fake sign restriction—Newton–Raphson does NOT need opposite signs between $f$ and $f'$; only $f'(x_n) \\ne 0$ near a well-behaved simple root.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-52",
      "number": 52,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Calculus 2 — Power Series Radius of Convergence",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Find the **radius of convergence $R$** of the power series $\\displaystyle \\sum_{n=1}^{\\infty} \\frac{(x - 3)^n}{n \\cdot 5^n}$.",
      "choices": [
        "$R = 5$",
        "$R = 8$",
        "$R = 3$",
        "$R = \\dfrac{1}{5}$"
      ],
      "answerIndex": 0,
      "solution": "Apply the Ratio Test to $a_n = \\dfrac{(x - 3)^n}{n \\cdot 5^n}$: $$L = \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n \\to \\infty} \\left|\\frac{x - 3}{5}\\right| \\cdot \\frac{n}{n + 1} = \\frac{|x - 3|}{5}$$ Convergence requires $L < 1 \\iff |x - 3| < 5$, so the **radius of convergence is $R = 5$** (centered at $x = 3$, spanning $(-2, 8)$) (**Choice A**). **Choice D** ($1/5$) forgets to invert the coefficient ratio $c_{n+1}/c_n = 1/5$. **Choice C** ($3$) reports the series **center** $a = 3$ instead of the radius. **Choice B** ($8$) reports the upper endpoint $3 + 5 = 8$ instead of the radius $5$.",
      "calculatorTip": "Fast Ratio-Test check: $|x - a| < R$. The factor $1/n$ only affects endpoint convergence ($x = -2$ converges, $x = 8$ diverges)—it NEVER changes the radius $R = 5$!",
      "trap": "Choice D ($1/5$) is the classic inversion slip: $R = \\lim |c_n / c_{n+1}|$, NOT $|c_{n+1} / c_n|$!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-53",
      "number": 53,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Engineering Data Analysis — Exponential Reliability & MTBF",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A digital relay module exhibits a constant failure rate $\\lambda = 0.0005\\text{ failures/hour}$ (exponential lifetime distribution). What are its Mean Time Between Failures ($\\text{MTBF}$) and its probability of operating $1{,}000\\text{ hours}$ without failure?",
      "choices": [
        "$\\text{MTBF} = 2{,}000\\text{ h}$; $R(1{,}000) = 39.35\\%$",
        "$\\text{MTBF} = 500\\text{ h}$; $R(1{,}000) = 60.65\\%$",
        "$\\text{MTBF} = 2{,}000\\text{ h}$; $R(1{,}000) = 60.65\\%$",
        "$\\text{MTBF} = 2{,}000\\text{ h}$; $R(1{,}000) = 50.00\\%$"
      ],
      "answerIndex": 2,
      "solution": "For a constant-hazard exponential reliability model, $\\text{MTBF} = 1/\\lambda = 1 / 0.0005 = 2{,}000\\text{ hours}$, and survival reliability at time $t$ is: $$R(t) = e^{-\\lambda t} = e^{-(0.0005)(1{,}000)} = e^{-0.5} \\approx 0.6065 = 60.65\\%$$ matching **Choice C**. **Choice A** ($39.35\\%$) computes the **failure** probability $F(t) = 1 - e^{-0.5}$ instead of survival reliability $R(t)$. **Choice D** ($50.00\\%$) wrongly assumes a linear survival curve ($1 - 1{,}000/2{,}000 = 50\\%$; in fact, at $t = \\text{MTBF}$, exponential reliability is $e^{-1} = 36.8\\%$, NOT $50\\%$!). **Choice B** ($500\\text{ h}$) miscalculates $1/0.0005$.",
      "calculatorTip": "Exponential reliability landmarks: **$R(t) = e^{-t/\\text{MTBF}}$**; survival at $t = \\text{MTBF}$ is ALWAYS **$e^{-1} \\approx 36.8\\%$** (never $50\\%$!).",
      "trap": "Choice A ($39.35\\%$) returns the CDF failure probability $1 - e^{-\\lambda t}$ instead of the survival probability $e^{-\\lambda t}$.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-54",
      "number": 54,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Differential Equations — Selecting the Right 1st-Order ODE Method",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Given the first-order differential equation $\\dfrac{dy}{dx} + \\dfrac{2}{x}y = x^3$ for $x > 0$, which solving method applies directly without prior nonlinear substitution?",
      "choices": [
        "Undetermined coefficients with a constant-coefficient characteristic polynomial $r + 2 = 0$.",
        "Direct exact-differential integration as written, because $\\frac{\\partial}{\\partial y}(2y/x - x^3)$ already equals $\\frac{\\partial}{\\partial x}(1)$.",
        "Direct separation of variables, because all $y$-terms and $x$-terms factor cleanly into $g(y)\\,dy = h(x)\\,dx$.",
        "First-order linear integrating factor $\\mu(x) = e^{\\int (2/x)\\,dx} = x^2$, converting the left side into $\\frac{d}{dx}(x^2 y)$."
      ],
      "answerIndex": 3,
      "solution": "The ODE has standard **first-order linear form** $y' + P(x)y = Q(x)$ with $P(x) = 2/x$ and $Q(x) = x^3$. Multiplying through by the integrating factor $\\mu(x) = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = x^2$ turns the equation directly into $\\frac{d}{dx}(x^2 y) = x^5$, which integrates immediately to $x^2 y = \\frac{x^6}{6} + C$ (**Choice D**). **Choice C** fails because $y' = x^3 - (2/x)y$ cannot factor into $f(x)g(y)$. **Choice A** fails because the coefficient $2/x$ is variable, not constant. **Choice B** fails the exactness check before multiplying by $\\mu(x) = x^2$ ($\\partial M/\\partial y = 2/x \\ne 0 = \\partial N/\\partial x$).",
      "calculatorTip": "1st-order ODE triage: check **Separable** $\\to$ **Linear $y' + P(x)y = Q(x)$ (Integrating Factor $\\mu = e^{\\int P dx}$)** $\\to$ **Exact ($M_y = N_x$)** $\\to$ **Bernoulli ($y^n$)**.",
      "trap": "Choice B skips the exactness test ($M_y = N_x$)—an integrating factor is precisely what converts this non-exact linear ODE into an exact derivative.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-55",
      "number": 55,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Numerical Methods — Heun's Predictor-Corrector Step",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Given the initial-value problem $\\dfrac{dy}{dt} = t + y$ with $y(0) = 1$ and step size $h = 0.2$, compute the approximate value of $y(0.2)$ using one step of **Heun's method** (improved Euler / 2nd-order Runge–Kutta).",
      "choices": [
        "$1.22$",
        "$1.28$",
        "$1.20$",
        "$1.24$"
      ],
      "answerIndex": 3,
      "solution": "Heun's method averages the initial slope $k_1$ and the predicted endpoint slope $k_2$: (1) Initial slope $k_1 = f(0, 1) = 0 + 1 = 1.0$. (2) Euler predictor $\\tilde{y}_1 = y_0 + h k_1 = 1 + 0.2(1.0) = 1.20$. (3) Endpoint slope $k_2 = f(0.2, 1.20) = 0.2 + 1.20 = 1.40$. (4) Corrector update: $$y_1 = y_0 + \\frac{h}{2}(k_1 + k_2) = 1 + \\frac{0.2}{2}(1.0 + 1.40) = 1 + 0.24 = 1.24$$ matching **Choice D** (very close to the exact value $2e^{0.2} - 1.2 = 1.2428$!). **Choice C** ($1.20$) stops at basic Forward Euler without running the corrector. **Choice B** ($1.28$) uses $k_2$ alone ($1 + 0.2 \\times 1.4$) instead of averaging $(k_1 + k_2)/2$. **Choice A** ($1.22$) evaluates $k_2 = f(0.2, 1.0) = 1.2$ using the old $y_0$ instead of the predicted $\\tilde{y}_1 = 1.20$.",
      "calculatorTip": "Heun 3-step rhythm: **`k1 = f(t0, y0)` $\\to$ `y_pred = y0 + h*k1` $\\to$ `k2 = f(t0+h, y_pred)` $\\to$ `y1 = y0 + (h/2)*(k1 + k2)`**.",
      "trap": "Choice A ($1.22$) forgets to plug the Euler predictor $\\tilde{y}_1 = 1.20$ into $k_2$ and leaves $y = 1.0$ frozen.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-56",
      "number": 56,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Numerical Methods — Runge Oscillation vs Piecewise Cubic Splines",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "An engineer fits a smooth curve through $25$ evenly spaced sensor calibration points. Switching from a piecewise **cubic spline** to a single global **degree-24 Lagrange polynomial** produces wild ringing oscillations near both ends of the data range. What is this failure called, and why do splines avoid it?",
      "choices": [
        "Gibbs's phenomenon — cubic splines avoid it by dropping continuity of the first and second derivatives at every interior node.",
        "Runge's phenomenon — piecewise cubic splines stay degree $3$ locally with $C^2$ smoothness, avoiding edge ringing.",
        "Aliasing error — cubic splines eliminate it by fitting one global degree-3 polynomial that ignores most of the 25 data points.",
        "Machine underflow — high-degree Lagrange polynomials always converge monotonically everywhere except at the single midpoint."
      ],
      "answerIndex": 1,
      "solution": "Fitting a single high-degree polynomial through many equally spaced points causes severe edge ringing known as **Runge's phenomenon** (even for smooth bell-shaped functions like $1/(1+25x^2)$). **Piecewise cubic splines** avoid this by stitching together separate low-degree (cubic) polynomials between adjacent nodes while matching values, 1st derivatives, and 2nd derivatives ($C^2$ smoothness) at each interior knot (**Choice B**). **Choice A** confuses polynomial edge ringing with Fourier-series jump overshoot (Gibbs) and wrongly states splines drop derivative continuity. **Choice D** misdiagnoses an analytic interpolation instability as floating-point underflow. **Choice C** describes least-squares regression, not interpolating splines (splines pass through all 25 nodes).",
      "calculatorTip": "Interpolation rule: **Many evenly spaced points $\\implies$ NEVER use one giant Lagrange/Newton polynomial** (Runge ringing); use **piecewise cubic splines** (or Chebyshev nodes).",
      "trap": "Choice A (Gibbs phenomenon) is the classic look-alike—**Gibbs** belongs to Fourier series at jump discontinuities, while **Runge** belongs to high-degree evenly spaced polynomial interpolation!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-57",
      "number": 57,
      "subtopic": "Math Cold Check",
      "category": "Concept/Twist",
      "questionMode": "concept",
      "twistType": "Engineering Data Analysis — Selecting t vs z vs Chi-Square vs F",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A wire manufacturer tests $n = 15$ conductor strands drawn from a normal population to check whether the mean breaking strength differs from $500\\text{ MPa}$. The true population standard deviation $\\sigma$ is **unknown**, so only the sample standard deviation $s$ is calculated. Which test distribution applies?",
      "choices": [
        "$F$-distribution with $(1, 14)$ degrees of freedom, because a single-sample mean test compares two independent batch variances.",
        "Chi-square ($\\chi^2$) distribution with $\\nu = 14$ degrees of freedom, because $\\sigma$ is unknown and must be estimated by $s$.",
        "Student's $t$-distribution with $\\nu = 14$ degrees of freedom, accounting for extra uncertainty from estimating $\\sigma$ with $s$.",
        "Standard normal $z$-distribution, because the underlying population of breaking strengths is already normally distributed."
      ],
      "answerIndex": 2,
      "solution": "When testing a single population mean $\\mu$ from a normal population with **unknown $\\sigma$** replaced by sample standard deviation $s$ (especially at small sample size $n = 15$), the standardized statistic $t = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}$ follows **Student's $t$-distribution** with $\\nu = n - 1 = 14$ degrees of freedom, whose heavier tails reflect the extra randomness in $s$ (**Choice C**). **Choice D** requires $\\sigma$ to be **known** (normality alone does not make $t$ into $z$ when $s$ replaces $\\sigma$!). **Choice B** ($\\chi^2$) tests a single **variance** or categorical goodness-of-fit, not a population mean. **Choice A** ($F$) compares two variances or 3+ group means in ANOVA.",
      "calculatorTip": "Test selector: **1 mean, $\\sigma$ known $\\to z$**; **1 mean, $\\sigma$ unknown $\\to t$ ($\\text{df}=n-1$)**; **1 variance / contingency $\\to \\chi^2$**; **2 variances / ANOVA $\\to F$**.",
      "trap": "Choice D grabs $z$ simply because the stem says 'normal population'—the real $z$-vs-$t$ gatekeeper is whether **$\\sigma$ is known** or **estimated by $s$**!",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-58",
      "number": 58,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Analytic Geometry — Perpendicular Point-to-Line Distance",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "A substation sits at map coordinates $P(3, -2)$ (in kilometers), and a straight transmission corridor follows the line $4x - 3y + 7 = 0$. What is the shortest perpendicular distance from the substation to the corridor?",
      "choices": [
        "$5.0\\text{ km}$",
        "$2.6\\text{ km}$",
        "$3.57\\text{ km}$",
        "$25.0\\text{ km}$"
      ],
      "answerIndex": 0,
      "solution": "Use the point-to-line perpendicular distance formula $d = \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}$ with $A = 4, B = -3, C = 7$ and $(x_0, y_0) = (3, -2)$: $$d = \\frac{|4(3) - 3(-2) + 7|}{\\sqrt{4^2 + (-3)^2}} = \\frac{|12 + 6 + 7|}{\\sqrt{25}} = \\frac{25}{5} = 5.0\\text{ km}$$ matching **Choice A**. **Choice B** ($2.6\\text{ km}$) drops the double minus sign in $-3(-2)$ and evaluates $|12 - 6 + 7|/5 = 13/5$. **Choice C** ($3.57\\text{ km}$) divides by $|A| + |B| = 7$ instead of $\\sqrt{A^2 + B^2} = 5$. **Choice D** ($25.0\\text{ km}$) forgets to normalize by $\\sqrt{A^2 + B^2}$.",
      "calculatorTip": "Watch double negatives: `-3 × (-2) = +6`, giving numerator `12 + 6 + 7 = 25`, divided by the 3–4–5 hypotenuse `5` -> `5.0 km`!",
      "trap": "Choice B ($2.6\\text{ km}$) misses the sign flip on $-3(-2) = +6$—always wrap negative coordinates in parentheses when substituting.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-59",
      "number": 59,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Advanced Math — De Moivre's Theorem Complex Power",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "Compute the exact value of $(1 + j)^8$, where $j = \\sqrt{-1}$.",
      "choices": [
        "$-16$",
        "$16$",
        "$256$",
        "$16j$"
      ],
      "answerIndex": 1,
      "solution": "Convert $1 + j$ into polar form: magnitude $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ and angle $\\theta = \\arctan(1/1) = 45^\\circ$. By De Moivre's theorem: $$(1 + j)^8 = (\\sqrt{2})^8 \\angle (8 \\times 45^\\circ) = 2^4 \\angle 360^\\circ = 16 \\angle 0^\\circ = 16$$ (Quick algebraic cross-check: $(1 + j)^2 = 1 + 2j - 1 = 2j$, so $(1 + j)^8 = (2j)^4 = 16 j^4 = 16$!) Matching **Choice B**. **Choice A** ($-16$) uses $j^4 = -1$ (confusing $j^4 = +1$ with $j^2 = -1$). **Choice D** ($16j$) misreads $360^\\circ$ as $90^\\circ$. **Choice C** ($256$) forgets the square root in $r = \\sqrt{2}$ and computes $2^8 = 256$.",
      "calculatorTip": "Fastest Casio/mental trick for $(1 + j)^n$: remember **$(1 + j)^2 = 2j$**, so $(1 + j)^8 = (2j)^4 = 16(+1) = 16$ in 3 seconds!",
      "trap": "Choice C ($256$) uses $r = 2$ instead of $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$—always take the square root when finding complex modulus.",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    },
    {
      "id": "omix-60",
      "number": 60,
      "subtopic": "Math Cold Check",
      "category": "Computation",
      "questionMode": "computation",
      "twistType": "Engineering Data Analysis — Reversed One-Tailed Normal Quantile",
      "sourceTag": "REE Overhaul — Cold Mixed Check (Python-Verified)",
      "prompt": "The mechanical breaking load of porcelain suspension insulators is normally distributed with mean $\\mu = 80\\text{ kN}$ and standard deviation $\\sigma = 4\\text{ kN}$. Using the lower $5\\%$ standard normal quantile $z_{0.05} = -1.645$, below what threshold load do the **weakest $5\\%$** of insulators fail?",
      "choices": [
        "$76.00\\text{ kN}$",
        "$86.58\\text{ kN}$",
        "$73.42\\text{ kN}$",
        "$72.16\\text{ kN}$"
      ],
      "answerIndex": 2,
      "solution": "Invert the $z$-score formula $z = (x - \\mu)/\\sigma$ to solve for the **lower-tail** threshold $x$: $$x = \\mu + z_{0.05}\\,\\sigma = 80 + (-1.645)(4) = 80 - 6.58 = 73.42\\text{ kN}$$ matching **Choice C**. **Choice D** ($72.16\\text{ kN}$) uses the two-tailed $95\\%$ critical value $z = -1.96$ (which cuts off only the weakest $2.5\\%$, NOT $5\\%$!). **Choice B** ($86.58\\text{ kN}$) uses $+1.645\\sigma$, giving the cutoff for the **strongest** $5\\%$ instead of the weakest $5\\%$. **Choice A** ($76.00\\text{ kN}$) subtracts only $1.0\\sigma$ (cutting off the lowest $15.9\\%$).",
      "calculatorTip": "One-tail vs Two-tail $z$ anchor: **Lower $5\\%$ (one-tail) $\\to z = -1.645$**; **Middle $95\\%$ ($2.5\\%$ each tail) $\\to z = \\pm 1.96$**.",
      "trap": "Choice D ($72.16\\text{ kN}$) reflexively plugs in $1.96$ whenever seeing $5\\%$ or $95\\%$—always check whether the $5\\%$ sits in **one tail** ($1.645$) or split across **two tails** ($1.96$).",
      "path": [
        "Mathematics",
        "Cold Mixed Drills (No Hints)",
        "Math Mixed — Method & Failure-Case Selection"
      ]
    }
  ],
  "codes": {}
});
