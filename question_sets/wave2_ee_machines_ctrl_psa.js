window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_ee_machines_ctrl_psa",
  "title": "Wave 2 EE Pack: AC Machinery, Inst/Control/Research, Electronics/Comms, Apparatus & PSA",
  "shortTitle": "Wave 2 EE: Mach, Ctrl, Elec & PSA",
  "subject": "EE Professional Subjects",
  "codes": {
    "DC Machines, Transformers & AC Machinery": "EE 07",
    "Instrumentation, Feedback Control & Research Methods": "EE 11",
    "Electronics, Industrial Electronics & Communications": "EE 12",
    "Apparatus, Protection & ETDS": "EE 08–09"
  },
  "weekTag": "Wave 2 Gap Closure",
  "recommendedMinutes": 180,
  "description": "132 Python-verified REE board-exam items closing Wave 2 EE Professional gaps (79 concept/twist + 53 computation): AC Machinery (41), Instrumentation/Control/Research (46), Electronics & Comms (17), Apparatus & Industrial Electronics (8), and Power System Analysis (20).",
  "questions": [
    {
      "id": "w2ee2-001",
      "number": 1,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Slip & Rotor Frequency",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A 60 Hz three-phase induction motor runs stably under light load at a slip of $s = 0.02$. What happens to the frequency of the rotor currents if mechanical load increases until the slip doubles to $s = 0.04$?",
      "choices": [
        "Rotor current frequency doubles to 2.4 Hz",
        "Rotor current frequency stays fixed at 60 Hz",
        "Rotor current frequency halves from 2.4 Hz to 1.2 Hz",
        "Rotor current frequency drops to zero at higher load"
      ],
      "answerIndex": 0,
      "solution": "Rotor electrical frequency is $f_r = s f_s$. Doubling slip from $0.02$ to $0.04$ at $f_s = 60\\text{ Hz}$ doubles $f_r$ from $0.02(60)=1.2\\text{ Hz}$ to $0.04(60)=2.4\\text{ Hz}$. Therefore, **Choice A** is correct. Choice B fails because 60 Hz is the stator supply frequency; rotor frequency equals 60 Hz only at standstill ($s=1$). Choice C fails because rotor frequency is directly proportional to slip $s$, not inversely proportional. Choice D fails because zero rotor frequency occurs only at synchronous speed ($s=0$), where no torque is induced.",
      "calculatorTip": "Use $f_r = s f_s$: small slip means very low rotor frequency (typically $1\\text{–}3\\text{ Hz}$ at full load).",
      "trap": "Do not confuse rotor **speed** (which decreases as slip rises) with rotor **frequency** (which increases proportionally with slip).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "slip",
        "rotor frequency"
      ],
      "variantGroupId": "vg-ac-im-01"
    },
    {
      "id": "w2ee2-002",
      "number": 2,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Starting Method Comparison",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "Compared to direct-on-line (DOL) starting of a squirrel-cage induction motor, what is the exact effect of starting the motor with a wye-delta ($Y\\text{-}\\Delta$) starter?",
      "choices": [
        "Line starting current drops to one-third while starting torque doubles",
        "Line starting current drops to $1/\\sqrt{3}$ while starting torque drops to one-half",
        "Line starting current and starting torque both drop to one-third of DOL values",
        "Line starting current drops to one-half while starting torque stays unchanged"
      ],
      "answerIndex": 2,
      "solution": "In wye connection, each stator phase receives $V_L/\\sqrt{3}$, reducing phase current by $\\sqrt{3}$ and line current by $3$ compared to delta, while starting torque $T_{\\text{st}} \\propto V_{\\text{ph}}^2$ also falls to $(1/\\sqrt{3})^2 = 1/3$. Therefore, **Choice C** is correct. Choice A fails because reducing phase voltage lowers starting torque rather than increasing it. Choice B fails because phase current drops by $1/\\sqrt{3}$, but line current in wye equals phase current whereas delta line current is $\\sqrt{3} I_{\\text{ph}}$, giving a net $1/3$ line-current ratio. Choice D fails because a 50% current reduction corresponds to an autotransformer tap at 70.7%, not a wye-delta switch.",
      "calculatorTip": "For $Y\\text{-}\\Delta$ starting: $I_{L,\\text{st},Y} = \\frac{1}{3} I_{L,\\text{st},\\Delta}$ and $T_{\\text{st},Y} = \\frac{1}{3} T_{\\text{st},\\Delta}$.",
      "trap": "Remember that $Y\\text{-}\\Delta$ gives a $1/3$ ratio on **line** current, not $1/\\sqrt{3}$, because $\\Delta$ line current is $\\sqrt{3}$ times phase current.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "wye-delta",
        "starting torque"
      ],
      "variantGroupId": "vg-ac-im-02"
    },
    {
      "id": "w2ee2-003",
      "number": 3,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Rotor Resistance Effect",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "In a wound-rotor induction motor, adding external resistance to the rotor circuit during startup improves starting performance primarily because it:",
      "choices": [
        "increases the maximum pull-out torque $T_{\\max}$ proportionally to $R_2$",
        "raises the synchronous speed of the stator rotating magnetic field",
        "eliminates rotor copper losses during full-load steady-state running",
        "increases starting torque up to $T_{\\max}$ and lowers current"
      ],
      "answerIndex": 3,
      "solution": "Adding rotor resistance increases rotor impedance (lowering starting current) and shifts the slip at maximum torque $s_{\\max} = R_2/X_2$ toward $s = 1$, boosting starting torque and improving starting power factor. Therefore, **Choice D** is correct. Choice A fails because maximum torque $T_{\\max} \\propto V^2/(2 X_{\\text{eq}})$ is independent of rotor resistance $R_2$. Choice B fails because synchronous speed $N_s = 120f/P$ depends only on supply frequency and pole count. Choice C fails because external resistance increases $I^2R$ loss if left in circuit, which is why it is shorted out after startup.",
      "calculatorTip": "Adding $R_{\\text{ext}}$ shifts $s_{\\max} = R_2/X_2$ right toward $s=1$ without changing the peak height $T_{\\max}$.",
      "trap": "External rotor resistance changes the **slip** at which $T_{\\max}$ occurs, NOT the magnitude of $T_{\\max}$ itself.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "wound rotor",
        "torque-slip"
      ],
      "variantGroupId": "vg-ac-im-03"
    },
    {
      "id": "w2ee2-004",
      "number": 4,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Plugging & Braking",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "To bring a running three-phase induction motor to a rapid stop by **plugging**, what electrical change is applied to the stator terminals?",
      "choices": [
        "A DC voltage is injected into two stator phases while the third is left open",
        "Any two stator supply leads are interchanged to reverse the rotating field",
        "The stator winding is switched from delta to wye while keeping phase sequence fixed",
        "All three stator leads are disconnected and shorted together through resistors"
      ],
      "answerIndex": 1,
      "solution": "Plugging (reverse-current braking) swaps any two of the three stator supply phases, reversing the rotating magnetic field direction so slip jumps to $s = 2 - s_{\\text{run}} > 1$ and produces strong braking torque. Therefore, **Choice B** is correct. Choice A fails because injecting DC into the stator is **dynamic (DC injection) braking**, not plugging. Choice C fails because switching delta to wye merely reduces phase voltage without reversing torque direction. Choice D fails because disconnecting and shorting stator leads alone does not maintain a rotating field for plugging.",
      "calculatorTip": "Plugging = swap 2 phase leads ($s > 1$); power must be cut at zero speed or the motor will accelerate backward.",
      "trap": "Do not confuse **plugging** (phase reversal) with **dynamic braking** (DC injection) or **regenerative braking** ($N > N_s$, $s < 0$).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "plugging",
        "braking"
      ],
      "variantGroupId": "vg-ac-im-04"
    },
    {
      "id": "w2ee2-005",
      "number": 5,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Crawling & Harmonics",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A squirrel-cage induction motor fails to accelerate past roughly one-seventh of its synchronous speed and emits a loud hum. Which phenomenon and harmonic cause this **crawling** behavior?",
      "choices": [
        "Excessive rotor skewing eliminating the fundamental air-gap flux wave",
        "A backward-rotating 3rd time harmonic doubling the stator core eddy-current loss",
        "Zero-sequence 9th harmonic currents circulating inside a wye-connected stator",
        "A forward-rotating 7th space harmonic creating a stable dip in the torque-speed curve"
      ],
      "answerIndex": 3,
      "solution": "Slot and winding mmf harmonics produce a forward-rotating 7th space harmonic whose synchronous speed is $N_s/7$; its torque curve superimposes on the fundamental, causing a dip near $N_s/7$ where the motor can lock (**crawl**). Therefore, **Choice D** is correct. Choice A fails because rotor skewing is a design remedy that **suppresses** crawling and cogging rather than causing it. Choice B fails because triplen harmonics (3rd, 9th) cancel in balanced three-phase air-gap mmf and do not produce a $N_s/7$ saddle. Choice C fails because zero-sequence 9th harmonics cannot flow in an ungrounded wye stator and do not rotate at $N_s/7$.",
      "calculatorTip": "Crawling occurs near **$N_s / 7$** due to the **7th space harmonic**; **skewing** rotor bars and fractional-pitch windings prevent it.",
      "trap": "Do not confuse **crawling** (locking at $N_s/7$ while running) with **cogging** (failing to start at $N=0$ when stator and rotor slot counts align).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "crawling",
        "space harmonics"
      ],
      "variantGroupId": "vg-ac-im-05"
    },
    {
      "id": "w2ee2-006",
      "number": 6,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Double-Cage Rotor",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "How does a **double-cage** squirrel-cage induction motor achieve both high starting torque and high full-load running efficiency?",
      "choices": [
        "Outer cage handles startup via reactance; inner cage runs at low slip",
        "Outer bars have higher inductance so starting current is forced into the inner copper cage",
        "Both cages are connected to slip rings so external resistors can be inserted at startup",
        "Inner bars are switched out by a centrifugal switch once the rotor reaches 75% speed"
      ],
      "answerIndex": 0,
      "solution": "At startup ($f_r = f_s$), the deeply embedded inner cage has high leakage reactance ($X = 2\\pi f_r L$), forcing current into the high-resistance, low-reactance outer cage for high starting torque; at small running slip ($f_r \\approx 2\\text{ Hz}$), reactance drops and current shifts to the low-resistance inner cage for low $I^2R$ loss. Therefore, **Choice A** is correct. Choice B fails because outer bars sit near the air gap and have **lower** leakage reactance than the deeply buried inner bars. Choice C fails because squirrel-cage rotors have shorted end rings and no slip rings. Choice D fails because double-cage rotors have no centrifugal switch; current transfer is purely electromagnetic via frequency-dependent reactance.",
      "calculatorTip": "Startup ($f_r = 60\\text{ Hz}$): high-$R$, low-$X$ outer cage dominates. Running ($f_r \\approx 2\\text{ Hz}$): low-$R$ inner cage dominates.",
      "trap": "Remember: deep slots = **high** leakage inductance; surface slots = **low** leakage inductance.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "double-cage",
        "NEMA design C"
      ],
      "variantGroupId": "vg-ac-im-06"
    },
    {
      "id": "w2ee2-007",
      "number": 7,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Voltage Sensitivity",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "If the supply voltage to a three-phase induction motor drops by 10% while driving a constant-torque load at rated frequency, how does its **maximum (pull-out) torque** change?",
      "choices": [
        "Maximum torque stays constant because frequency is unchanged",
        "Maximum torque drops by 19% because $T_{\\max} \\propto V^2$",
        "Maximum torque drops by 10% because torque is linear with voltage",
        "Maximum torque drops by 27.1% because $T_{\\max} \\propto V^3$"
      ],
      "answerIndex": 1,
      "solution": "In an induction motor, torque is proportional to the square of stator voltage ($T \\propto V^2$). At $0.90 V$, $T_{\\max}$ becomes $(0.90)^2 = 0.81$ of rated, a $19\\%$ drop. Therefore, **Choice B** is correct. Choice A fails because fixed frequency preserves $N_s$, not torque capability when voltage sags. Choice C fails because linear scaling ($0.90$) underestimates voltage sensitivity; both air-gap flux and rotor current scale with $V$. Choice D fails because cubic scaling ($0.90^3 = 0.729$) applies to fan power vs. speed, not induction motor torque vs. voltage.",
      "calculatorTip": "Compute $(0.90)^2 = 0.81 \\implies 1 - 0.81 = 19\\%$ drop.",
      "trap": "A 10% voltage sag causes a **19%** torque drop (not 10%) and forces the motor to draw higher slip and higher current for a constant-torque load.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "voltage sag",
        "pull-out torque"
      ],
      "variantGroupId": "vg-ac-im-07"
    },
    {
      "id": "w2ee2-008",
      "number": 8,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Concept/Twist",
      "twistType": "Single-Phasing Fault",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A three-phase induction motor is running at 70% of rated load when one of its three supply fuses blows (**single-phasing**). What is the immediate operating consequence?",
      "choices": [
        "The motor immediately coasts to a stop because a single phase produces zero torque at any speed",
        "The motor reverses direction to align with the remaining single-phase pulsating field",
        "The motor keeps running with severe overheating due to excessive current in the remaining two lines",
        "The motor speed doubles to compensate for the lost phase power"
      ],
      "answerIndex": 2,
      "solution": "Once already spinning, a single-phase pulsating field resolves into forward and backward components; the forward torque exceeds backward torque at small slip, so the motor keeps running—but the two remaining lines draw roughly $\\sqrt{3}$ times normal current, causing rapid thermal damage. Therefore, **Choice C** is correct. Choice A fails because zero starting torque occurs at **standstill** ($N=0$), not while the motor is already spinning. Choice B fails because forward torque dominates backward torque in the direction of existing rotation, so it does not reverse. Choice D fails because synchronous speed $120f/P$ does not double when one phase is lost.",
      "calculatorTip": "Single-phasing: **cannot start** from rest, **keeps running** if already spinning—and burns out unless protected by phase-loss/overload relays.",
      "trap": "Do not assume a blowing fuse automatically stops a running 3-phase motor; it keeps spinning and overheats.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "single-phasing",
        "motor protection"
      ],
      "variantGroupId": "vg-ac-im-08"
    },
    {
      "id": "w2ee2-009",
      "number": 9,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Computation",
      "twistType": "Synchronous Speed & Slip",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A 6-pole, 60 Hz three-phase induction motor operates at a full-load slip of $3.5\\%$. What is its rotor shaft speed in rpm?",
      "choices": [
        "1,116 rpm",
        "1,200 rpm",
        "1,737 rpm",
        "1,158 rpm"
      ],
      "answerIndex": 3,
      "solution": "Synchronous speed is $N_s = \\frac{120 f}{P} = \\frac{120(60)}{6} = 1{,}200\\text{ rpm}$. Rotor speed is $N_r = N_s(1 - s) = 1{,}200(1 - 0.035) = 1{,}158\\text{ rpm}$. Therefore, **Choice D** is correct. Choice A fails because 1,116 rpm uses double the slip ($7\\%$) instead of $3.5\\%$. Choice B fails because 1,200 rpm is the synchronous speed $N_s$ at zero slip, neglecting the 3.5% slip. Choice C fails because 1,737 rpm mistakenly uses a 4-pole synchronous speed ($1{,}800\\text{ rpm}$).",
      "calculatorTip": "Calculate $N_s = 120(60)/6 = 1{,}200$, then $1{,}200 \\times 0.965 = 1{,}158\\text{ rpm}$.",
      "trap": "Always check pole count $P$ first ($6\\text{ poles} \\to 1{,}200\\text{ rpm}$, $4\\text{ poles} \\to 1{,}800\\text{ rpm}$ at $60\\text{ Hz}$).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "synchronous speed",
        "slip"
      ],
      "variantGroupId": "vg-ac-im-09"
    },
    {
      "id": "w2ee2-010",
      "number": 10,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Computation",
      "twistType": "Induction Motor Power Flow",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A 3-phase induction motor transfers $40.0\\text{ kW}$ across the air gap ($P_{\\text{ag}}$) to the rotor while running at a slip of $s = 0.04$. What are the rotor copper loss $P_{\\text{rcu}}$ and the gross mechanical power developed $P_{\\text{conv}}$?",
      "choices": [
        "$P_{\\text{rcu}} = 3.20\\text{ kW}$, $P_{\\text{conv}} = 36.80\\text{ kW}$",
        "$P_{\\text{rcu}} = 1.60\\text{ kW}$, $P_{\\text{conv}} = 38.40\\text{ kW}$",
        "$P_{\\text{rcu}} = 0.80\\text{ kW}$, $P_{\\text{conv}} = 39.20\\text{ kW}$",
        "$P_{\\text{rcu}} = 1.67\\text{ kW}$, $P_{\\text{conv}} = 40.00\\text{ kW}$"
      ],
      "answerIndex": 1,
      "solution": "Using the exact induction-motor rotor power ratio $P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{conv}} = 1 : s : (1 - s)$, we get $P_{\\text{rcu}} = 0.04(40.0) = 1.60\\text{ kW}$ and $P_{\\text{conv}} = 0.96(40.0) = 38.40\\text{ kW}$. Therefore, **Choice B** is correct. Choice A fails because 3.20 kW and 36.80 kW correspond to $s = 0.08$, double the given slip. Choice C fails because 0.80 kW and 39.20 kW correspond to $s = 0.02$, half the given slip. Choice D fails because 1.67 kW divides $40\\text{ kW}$ by $(1-s)$ and incorrectly sets $P_{\\text{conv}} = P_{\\text{ag}}$.",
      "calculatorTip": "Memorize the $1 : s : (1 - s)$ power-flow ratio: $P_{\\text{rcu}} = s P_{\\text{ag}}$ and $P_{\\text{conv}} = (1 - s) P_{\\text{ag}}$.",
      "trap": "Do not subtract friction and windage from $P_{\\text{ag}}$ to get $P_{\\text{rcu}}$; $P_{\\text{ag}}$ splits purely into $P_{\\text{rcu}}$ and $P_{\\text{conv}}$.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "air-gap power",
        "rotor copper loss"
      ],
      "variantGroupId": "vg-ac-im-10"
    },
    {
      "id": "w2ee2-011",
      "number": 11,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Computation",
      "twistType": "Shaft Torque Calculation",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A $25\\text{ hp}$ ($1\\text{ hp} = 746\\text{ W}$), 4-pole, 60 Hz induction motor delivers rated shaft power at $1{,}750\\text{ rpm}$. What is the full-load shaft torque?",
      "choices": [
        "$136.4\\text{ N}\\cdot\\text{m}$",
        "$98.9\\text{ N}\\cdot\\text{m}$",
        "$101.8\\text{ N}\\cdot\\text{m}$",
        "$104.7\\text{ N}\\cdot\\text{m}$"
      ],
      "answerIndex": 2,
      "solution": "Convert output power to watts: $P_{\\text{out}} = 25 \\times 746 = 18{,}650\\text{ W}$. Angular speed is $\\omega = \\frac{2\\pi (1{,}750)}{60} = 183.26\\text{ rad/s}$, giving $T_{\\text{shaft}} = \\frac{18{,}650}{183.26} = 101.77\\text{ N}\\cdot\\text{m} \\approx 101.8\\text{ N}\\cdot\\text{m}$. Therefore, **Choice C** is correct. Choice A fails because 136.4 N·m treats $25\\text{ hp}$ as $25\\text{ kW}$ instead of $25 \\times 746\\text{ W}$. Choice B fails because 98.9 N·m mistakenly uses synchronous speed $1{,}800\\text{ rpm}$ instead of $1{,}750\\text{ rpm}$. Choice D fails because 104.7 N·m uses $1{,}700\\text{ rpm}$ instead of $1{,}750\\text{ rpm}$.",
      "calculatorTip": "Use $T = \\frac{9.5493 \\cdot P_{\\text{W}}}{N_{\\text{rpm}}} = \\frac{9.5493 \\times 18{,}650}{1{,}750} = 101.8\\text{ N}\\cdot\\text{m}$.",
      "trap": "Always use actual rotor speed $N_r$ ($1{,}750\\text{ rpm}$) for **shaft** torque, not synchronous speed $N_s$.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "shaft torque",
        "horsepower conversion"
      ],
      "variantGroupId": "vg-ac-im-11"
    },
    {
      "id": "w2ee2-012",
      "number": 12,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Computation",
      "twistType": "Autotransformer Starter Current",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "A three-phase induction motor draws $240\\text{ A}$ from the line during direct-on-line (DOL) starting. If an autotransformer starter set to the $65\\%$ voltage tap is used, what is the **line** current drawn from the supply at startup?",
      "choices": [
        "156.0 A",
        "101.4 A",
        "124.8 A",
        "80.0 A"
      ],
      "answerIndex": 1,
      "solution": "With an autotransformer tap $x = 0.65$, motor phase current drops to $0.65 I_{\\text{DOL}}$, and the transformer turns ratio steps supply line current down by another factor of $x$, giving $I_{\\text{line}} = x^2 I_{\\text{DOL}} = (0.65)^2(240) = 101.4\\text{ A}$. Therefore, **Choice B** is correct. Choice A fails because 156.0 A is $0.65 \\times 240$, which is the **motor** current, not the **supply line** current. Choice C fails because 124.8 A uses $0.52 \\times 240$ instead of $0.65^2 = 0.4225$. Choice D fails because 80.0 A corresponds to a wye-delta starter ($240/3$), not a 65% autotransformer tap.",
      "calculatorTip": "Autotransformer starter rule: both supply line current and starting torque scale as **$x^2$** ($0.65^2 \\times 240 = 101.4\\text{ A}$).",
      "trap": "Distinguish **motor** current ($x I_{\\text{DOL}}$) from **supply line** current ($x^2 I_{\\text{DOL}}$).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "autotransformer starter",
        "inrush current"
      ],
      "variantGroupId": "vg-ac-im-12"
    },
    {
      "id": "w2ee2-013",
      "number": 13,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Computation",
      "twistType": "Blocked-Rotor Test",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "During a blocked-rotor test on a wye-connected three-phase induction motor, total three-phase input power is $1{,}944\\text{ W}$ at a line current of $18.0\\text{ A}$. What is the per-phase equivalent resistance $R_{\\text{eq}}$?",
      "choices": [
        "$6.00\\,\\Omega$",
        "$1.00\\,\\Omega$",
        "$3.46\\,\\Omega$",
        "$2.00\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Total three-phase copper loss is $P_{\\text{br}} = 3 I_{\\text{ph}}^2 R_{\\text{eq}}$. Since the stator is wye-connected ($I_{\\text{ph}} = I_L = 18.0\\text{ A}$), $R_{\\text{eq}} = \\frac{1{,}944}{3(18.0)^2} = \\frac{1{,}944}{972} = 2.00\\,\\Omega$. Therefore, **Choice D** is correct. Choice A fails because 6.00 Ω forgets the factor of 3 for three phases ($1{,}944 / 18^2 = 6.00\\,\\Omega$). Choice B fails because 1.00 Ω divides by $6 I^2$ as if measuring line-to-line DC resistance half-value twice. Choice C fails because 3.46 Ω mistakenly multiplies by $\\sqrt{3}$.",
      "calculatorTip": "Per-phase resistance from 3-phase test: $R_{\\text{eq}} = \\frac{P_{3\\phi}}{3 I_{\\text{ph}}^2}$.",
      "trap": "Remember to divide total three-phase power by $3$, and confirm whether $I_{\\text{ph}} = I_L$ (wye) or $I_L/\\sqrt{3}$ (delta).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "blocked-rotor test",
        "equivalent circuit"
      ],
      "variantGroupId": "vg-ac-im-13"
    },
    {
      "id": "w2ee2-014",
      "number": 14,
      "subtopic": "Three-Phase Induction Motors",
      "category": "Computation",
      "twistType": "Torque-Slip Ratio",
      "sourceTag": "PRC Topic G — Induction Motors",
      "prompt": "An induction motor with negligible stator resistance ($R_1 \\approx 0$) develops its maximum torque $T_{\\max}$ at a slip of $s_{\\max} = 0.20$. What is the ratio of starting torque to maximum torque ($T_{\\text{st}} / T_{\\max}$)?",
      "choices": [
        "0.500",
        "0.385",
        "0.200",
        "0.400"
      ],
      "answerIndex": 1,
      "solution": "With $R_1 \\approx 0$, $\\frac{T}{T_{\\max}} = \\frac{2}{(s/s_{\\max}) + (s_{\\max}/s)}$. At startup ($s = 1$), $\\frac{T_{\\text{st}}}{T_{\\max}} = \\frac{2}{(1/0.20) + (0.20/1)} = \\frac{2}{5.20} = 0.3846 \\approx 0.385$. Therefore, **Choice B** is correct. Choice A fails because 0.500 omits the $(1/s_{\\max})$ term or uses $2/(2+2)$. Choice C fails because 0.200 simply repeats the slip $s_{\\max}$ instead of evaluating the torque-slip ratio. Choice D fails because 0.400 uses $2 s_{\\max}$, ignoring the $+ s_{\\max}$ term in the denominator $1/s_{\\max} + s_{\\max}$.",
      "calculatorTip": "At $s=1$: $T_{\\text{st}}/T_{\\max} = \\frac{2 s_{\\max}}{1 + s_{\\max}^2} = \\frac{2(0.20)}{1 + 0.04} = 0.3846$.",
      "trap": "Never drop the $s_{\\max}^2$ term in $\\frac{2 s_{\\max}}{1 + s_{\\max}^2}$ when $s_{\\max}$ is $0.20$ or larger.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Three-Phase Induction Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "torque-slip",
        "starting torque"
      ],
      "variantGroupId": "vg-ac-im-14"
    },
    {
      "id": "w2ee2-015",
      "number": 15,
      "subtopic": "Single-Phase & Fractional-HP Motors",
      "category": "Concept/Twist",
      "twistType": "Starting Torque Principle",
      "sourceTag": "PRC Topic G — Single-Phase Motors",
      "prompt": "Why does a single-phase induction motor with only a main stator winding produce **zero starting torque** at standstill?",
      "choices": [
        "The main winding produces a pure DC magnetic field until the rotor spins",
        "Its rotor squirrel-cage bars are insulated from the end rings at zero speed",
        "Its pulsating field splits into two equal opposite-rotating fields whose standstill torques cancel",
        "Single-phase AC cannot induce any voltage in a stationary rotor winding"
      ],
      "answerIndex": 2,
      "solution": "By double-revolving field theory, a stationary pulsating field equals two half-amplitude fields rotating in opposite directions at $\\pm N_s$. At $N = 0$ ($s_f = s_b = 1$), both produce equal and opposite torques that sum to zero. Therefore, **Choice C** is correct. Choice A fails because AC excitation creates an alternating pulsating field, not a DC field. Choice B fails because squirrel-cage bars are permanently shorted to end rings at all speeds. Choice D fails because transformer action induces large rotor currents at $N=0$; the two opposite torques simply cancel.",
      "calculatorTip": "At $N=0$: forward slip $s_f=1$ and backward slip $s_b=1$, so $T_f = T_b$ and net torque is zero.",
      "trap": "An auxiliary starting winding displaced by $90^\\circ$ electrically (with phase-shifted current) is required to break the symmetry at startup.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Single-Phase & Fractional-HP Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "double-revolving field",
        "zero starting torque"
      ],
      "variantGroupId": "vg-ac-1ph-01"
    },
    {
      "id": "w2ee2-016",
      "number": 16,
      "subtopic": "Single-Phase & Fractional-HP Motors",
      "category": "Concept/Twist",
      "twistType": "Shaded-Pole Motor",
      "sourceTag": "PRC Topic G — Single-Phase Motors",
      "prompt": "In a small **shaded-pole** single-phase induction motor, in which direction does the rotor turn relative to the salient pole?",
      "choices": [
        "From the unshaded portion of the pole toward the shaded portion",
        "Opposite to the supply frequency phase sequence",
        "From the shaded portion of the pole toward the unshaded portion",
        "In whichever direction the rotor is manually spun at startup"
      ],
      "answerIndex": 0,
      "solution": "The shorted copper shading coil delays the magnetic flux buildup in the shaded part of the pole, creating a weak flux sweep from the unshaded side (leading flux) toward the shaded side (lagging flux), dragging the rotor in that direction. Therefore, **Choice A** is correct. Choice B fails because single-phase supply has no three-phase sequence. Choice C fails because flux in the shaded section lags behind the unshaded section, so rotation moves unshaded-to-shaded. Choice D fails because a shaded-pole motor is self-starting (though low torque) in a fixed direction determined by the shading ring.",
      "calculatorTip": "Shaded-pole rule: flux shifts **unshaded $\\to$ shaded**, and the rotor follows it.",
      "trap": "A standard shaded-pole motor cannot be reversed electrically because the shading coil is permanently embedded in the pole face.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Single-Phase & Fractional-HP Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "shaded-pole",
        "rotation direction"
      ],
      "variantGroupId": "vg-ac-1ph-02"
    },
    {
      "id": "w2ee2-017",
      "number": 17,
      "subtopic": "Single-Phase & Fractional-HP Motors",
      "category": "Concept/Twist",
      "twistType": "Capacitor-Start vs Split-Phase",
      "sourceTag": "PRC Topic G — Single-Phase Motors",
      "prompt": "Why does a **capacitor-start** single-phase motor develop much higher starting torque than a resistance **split-phase** motor of the same rating?",
      "choices": [
        "The capacitor doubles the line voltage applied across the main running winding",
        "The capacitor remains permanently in circuit to boost full-load power factor",
        "The series capacitor shifts auxiliary-winding current to near $90^\\circ$ ahead of main-winding current",
        "The capacitor eliminates backward-rotating slip losses during full-load operation"
      ],
      "answerIndex": 2,
      "solution": "Starting torque is proportional to $\\sin(\\alpha)$, where $\\alpha$ is the phase angle between main and auxiliary currents. A capacitor brings $\\alpha$ close to $90^\\circ$ ($\\sin 90^\\circ = 1$), whereas resistance split-phase achieves only $25^\\circ\\text{–}30^\\circ$. Therefore, **Choice C** is correct. Choice A fails because the capacitor is in series with the auxiliary winding, not boosting main-winding line voltage. Choice B fails because staying permanently in circuit describes a **permanent-split capacitor (PSC)** motor, not capacitor-start. Choice D fails because a capacitor-start motor disconnects the capacitor via a centrifugal switch at ~75% speed, so it does not affect running slip.",
      "calculatorTip": "Starting torque $\\propto I_m I_a \\sin\\alpha$: capacitor pushes $\\alpha \\to 90^\\circ$ for maximum $\\sin\\alpha$.",
      "trap": "Do not confuse **capacitor-start** (high starting torque, electrolytic cap switched out) with **PSC** (moderate torque, oil cap stays in).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Single-Phase & Fractional-HP Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "capacitor-start",
        "split-phase"
      ],
      "variantGroupId": "vg-ac-1ph-03"
    },
    {
      "id": "w2ee2-018",
      "number": 18,
      "subtopic": "Single-Phase & Fractional-HP Motors",
      "category": "Concept/Twist",
      "twistType": "Universal Motor",
      "sourceTag": "PRC Topic G — Single-Phase Motors",
      "prompt": "Which type of single-phase fractional-horsepower motor can operate on **both AC and DC** supplies and achieve speeds well above $3{,}600\\text{ rpm}$ at $60\\text{ Hz}$?",
      "choices": [
        "Reluctance-start induction motor",
        "Universal (AC/DC series) motor",
        "Permanent-split capacitor (PSC) induction motor",
        "Hysteresis synchronous motor"
      ],
      "answerIndex": 1,
      "solution": "A universal motor is a laminated-stator DC series motor. Because both field and armature currents reverse simultaneously on AC, unidirectional torque is maintained, and its speed is not limited by $120f/P = 3{,}600\\text{ rpm}$. Therefore, **Choice B** is correct. Choice A fails because reluctance motors cannot operate on DC and are limited to synchronous/sub-synchronous speeds. Choice C fails because pSC induction motors cannot run on DC and are bounded below synchronous speed. Choice D fails because hysteresis synchronous motors lock strictly to $N_s = 120f/P \\le 3{,}600\\text{ rpm}$ at 60 Hz.",
      "calculatorTip": "Universal motor = laminated series commutator motor: runs on AC or DC, high speed ($>3{,}600\\text{ rpm}$), used in drills and blenders.",
      "trap": "Never run an unloaded universal motor at full voltage—like a DC series motor, its no-load speed can reach dangerous levels.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Single-Phase & Fractional-HP Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "universal motor",
        "high speed"
      ],
      "variantGroupId": "vg-ac-1ph-04"
    },
    {
      "id": "w2ee2-019",
      "number": 19,
      "subtopic": "Single-Phase & Fractional-HP Motors",
      "category": "Computation",
      "twistType": "Double-Revolving Field Slip",
      "sourceTag": "PRC Topic G — Single-Phase Motors",
      "prompt": "A 4-pole, 60 Hz single-phase induction motor runs at $1{,}710\\text{ rpm}$. Using double-revolving field theory, what are its forward slip $s_f$ and backward slip $s_b$?",
      "choices": [
        "$s_f = 0.05$, $s_b = 0.95$",
        "$s_f = 0.05$, $s_b = -0.05$",
        "$s_f = 0.05$, $s_b = 1.95$",
        "$s_f = 0.95$, $s_b = 1.05$"
      ],
      "answerIndex": 2,
      "solution": "Synchronous speed is $N_s = 120(60)/4 = 1{,}800\\text{ rpm}$. Forward slip is $s_f = \\frac{1{,}800 - 1{,}710}{1{,}800} = 0.05$, and backward slip is $s_b = 2 - s_f = 2 - 0.05 = 1.95$. Therefore, **Choice C** is correct. Choice A fails because 0.95 uses $1 - s_f$ instead of $2 - s_f$ for the counter-rotating field. Choice B fails because -0.05 applies to a 3-phase generator running above synchronous speed, not a backward field. Choice D fails because 0.95 and 1.05 confuse speed ratio $N/N_s$ with forward slip.",
      "calculatorTip": "Always check: $s_f + s_b = 2$! So $s_b = 2 - s_f = 1.95$.",
      "trap": "Backward-field rotor frequency is $s_b f_s \\approx 117\\text{ Hz}$, which causes extra rotor core and $I^2R$ losses.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Single-Phase & Fractional-HP Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "double-revolving field",
        "backward slip"
      ],
      "variantGroupId": "vg-ac-1ph-05"
    },
    {
      "id": "w2ee2-020",
      "number": 20,
      "subtopic": "Single-Phase & Fractional-HP Motors",
      "category": "Computation",
      "twistType": "Split-Phase Winding Angle",
      "sourceTag": "PRC Topic G — Single-Phase Motors",
      "prompt": "At startup, the main winding current of a single-phase capacitor-start motor lags the supply voltage by $60^\\circ$, while the auxiliary-winding current leads the supply voltage by $15^\\circ$. What is the phase displacement angle $\\alpha$ between the two currents and the value of $\\sin\\alpha$?",
      "choices": [
        "$\\alpha = 75^\\circ$, $\\sin\\alpha = 0.966$",
        "$\\alpha = 75^\\circ$, $\\sin\\alpha = 0.259$",
        "$\\alpha = 105^\\circ$, $\\sin\\alpha = 0.966$",
        "$\\alpha = 45^\\circ$, $\\sin\\alpha = 0.707$"
      ],
      "answerIndex": 0,
      "solution": "One current lags by $60^\\circ$ ($-60^\\circ$) and the other leads by $15^\\circ$ ($+15^\\circ$), so the total phase separation is $\\alpha = 15^\\circ - (-60^\\circ) = 75^\\circ$, giving $\\sin 75^\\circ = 0.9659 \\approx 0.966$. Therefore, **Choice A** is correct. Choice B fails because 0.259 computes $\\cos 75^\\circ$ instead of $\\sin 75^\\circ$. Choice C fails because 105° adds $180^\\circ - 75^\\circ$, which does not match $+15^\\circ$ minus $-60^\\circ$. Choice D fails because 45° subtracts $60^\\circ - 15^\\circ$ as if both currents lagged the voltage.",
      "calculatorTip": "Lead minus lag: $+15^\\circ - (-60^\\circ) = 75^\\circ$, and $\\sin 75^\\circ = 0.966$.",
      "trap": "Always keep track of **lag ($-$)** vs **lead ($+$)** signs when computing the angle between two phasors.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Single-Phase & Fractional-HP Motors"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "phase angle",
        "capacitor-start"
      ],
      "variantGroupId": "vg-ac-1ph-06"
    },
    {
      "id": "w2ee2-021",
      "number": 21,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Concept/Twist",
      "twistType": "Alternator Power Control",
      "sourceTag": "April 2026 Lead & PRC Topic G — Alternators",
      "prompt": "When an alternator is synchronized to an infinite bus, which adjustment directly increases its **real power ($\\text{kW}$) output**?",
      "choices": [
        "Increasing governor fuel or steam valve setting",
        "Switching a shunt capacitor bank onto the generator busbar",
        "Inserting series reactance between the stator and the bus",
        "Increasing the DC field excitation current to the rotor"
      ],
      "answerIndex": 0,
      "solution": "On an infinite bus (fixed $V$ and $f$), real power $P = \\frac{E_f V}{X_s}\\sin\\delta$ is governed by the prime mover's mechanical torque input via the **governor** (increasing torque angle $\\delta$). Changing DC excitation only shifts reactive power ($Q$) and power factor. Therefore, **Choice A** is correct. Choice B fails because shunt capacitors supply local reactive power but cannot add mechanical shaft power. Choice C fails because adding series reactance $X_s$ reduces power transfer capacity rather than increasing kW output. Choice D fails because DC field excitation adjusts internal EMF $E_f$, which controls **reactive power ($\\text{kVAR}$)** and power factor, not real power.",
      "calculatorTip": "Infinite-bus rule: **Governor = Real Power (kW / $\\delta$)**; **Field Excitation = Reactive Power (kVAR / PF)**.",
      "trap": "Do not confuse **governor** control (real power, frequency on isolated bus) with **AVR/field** control (reactive power, voltage on isolated bus).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "governor",
        "infinite bus"
      ],
      "variantGroupId": "vg-ac-alt-01"
    },
    {
      "id": "w2ee2-022",
      "number": 22,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Concept/Twist",
      "twistType": "Armature Reaction & PF",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "In a synchronous generator supplying a purely **leading** power-factor load, what is the effect of **armature reaction** on the main air-gap magnetic field?",
      "choices": [
        "It reverses the direction of rotor rotation",
        "It is magnetizing (aiding the main field), tending to raise terminal voltage",
        "It is demagnetizing (opposing the main field), causing terminal voltage to sag",
        "It is purely cross-magnetizing, leaving terminal voltage magnitude unchanged"
      ],
      "answerIndex": 1,
      "solution": "In a **generator**, a leading current leads $E_f$ by $90^\\circ$, placing the armature mmf in phase with the rotor pole mmf (**magnetizing**). This boosts air-gap flux and causes terminal voltage $V_t$ to rise above $E_f$ (negative voltage regulation). Therefore, **Choice B** is correct. Choice A fails because armature reaction alters flux magnitude and waveform, not rotation direction. Choice C fails because demagnetizing armature reaction occurs in a **generator** at **lagging** power factor (or a motor at leading PF). Choice D fails because purely cross-magnetizing armature reaction occurs at **unity** power factor.",
      "calculatorTip": "Generator armature reaction: **Lagging PF = Demagnetizing** (high $+\\text{VR}$); **Leading PF = Magnetizing** (negative VR).",
      "trap": "Remember that generator and motor armature reaction effects are **opposite** for the same lagging/leading power factor.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "armature reaction",
        "voltage regulation"
      ],
      "variantGroupId": "vg-ac-alt-02"
    },
    {
      "id": "w2ee2-023",
      "number": 23,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Concept/Twist",
      "twistType": "Parallel Synchronization",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "Before closing the breaker to synchronize an incoming alternator with an energized busbar, which set of conditions must all be satisfied?",
      "choices": [
        "Equal kVA rating, equal synchronous reactance, and equal prime-mover governor droop",
        "Equal frequency and matching phase sequence, regardless of instantaneous phase angle",
        "Incoming voltage 10% higher than bus voltage with identical field resistance",
        "Equal voltage, frequency, phase sequence, and zero phase-angle difference"
      ],
      "answerIndex": 3,
      "solution": "Safe paralleling requires: (1) equal line voltage magnitudes, (2) equal frequencies, (3) identical phase sequence, and (4) zero phase-angle difference (in-phase) at the instant of breaker closure. Therefore, **Choice D** is correct. Choice A fails because machines of different kVA ratings and $X_s$ can parallel safely as long as voltage, frequency, sequence, and phase match. Choice B fails because closing out of phase ($\\Delta\\theta \\ne 0$) causes violent synchronizing current and shaft torque shock. Choice C fails because a 10% voltage mismatch drives large reactive circulating currents upon closure.",
      "calculatorTip": "4 sync checks: **Voltage, Frequency, Phase Sequence, Phase Angle** (synchroscope at 12 o'clock).",
      "trap": "Equal kVA rating is **not** required for paralleling alternators (or transformers).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "synchronization",
        "paralleling"
      ],
      "variantGroupId": "vg-ac-alt-03"
    },
    {
      "id": "w2ee2-024",
      "number": 24,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Concept/Twist",
      "twistType": "Short-Pitch Winding",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "Why are alternator stator coils commonly wound **short-pitched (fractional-pitch)**—such as $5/6$ of a pole pitch—instead of full-pitch?",
      "choices": [
        "To double the fundamental induced EMF per coil",
        "To eliminate the need for a DC exciter on the rotor",
        "To suppress odd harmonics (5th and 7th) and shorten end-turns",
        "To convert a salient-pole rotor into a cylindrical rotor"
      ],
      "answerIndex": 2,
      "solution": "Short-pitching by angle $\\beta$ introduces pitch factor $k_p = \\cos(\\beta/2)$ for the fundamental and $\\cos(n\\beta/2)$ for the $n$-th harmonic; choosing a $5/6$ pitch ($\\beta = 30^\\circ$) strongly attenuates the 5th and 7th harmonics while reducing end-winding copper. Therefore, **Choice C** is correct. Choice A fails because short-pitching slightly **reduces** the fundamental EMF ($k_p < 1$), trading a small fundamental loss for cleaner waveform. Choice B fails because stator coil pitch does not replace DC field excitation. Choice D fails because rotor geometry (salient vs. cylindrical) is independent of stator coil span.",
      "calculatorTip": "To eliminate the $n$-th harmonic completely, set $n\\beta/2 = 90^\\circ \\implies \\beta = 180^\\circ/n$.",
      "trap": "Short-pitching **reduces** fundamental EMF slightly ($k_p < 1$), never increases it.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "pitch factor",
        "harmonics"
      ],
      "variantGroupId": "vg-ac-alt-04"
    },
    {
      "id": "w2ee2-025",
      "number": 25,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Concept/Twist",
      "twistType": "Short-Circuit Ratio (SCR)",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "A synchronous generator designed with a **high Short-Circuit Ratio (SCR)** exhibits which electrical characteristic compared to a low-SCR machine?",
      "choices": [
        "Lower per-unit $X_s$, smaller voltage regulation, and higher stability",
        "Higher per-unit synchronous reactance $X_s$ and larger voltage drop under load",
        "Lower air-gap reluctance and narrower air gap",
        "Higher short-circuit fault current at the generator terminals with poorer stability"
      ],
      "answerIndex": 0,
      "solution": "For an unsaturated machine, $\\text{SCR} \\approx 1 / X_{s(\\text{pu})}$. A high SCR means a wider air gap and smaller per-unit $X_s$, giving less voltage variation with load and higher synchronizing power $P_{\\max} = E_f V / X_s$. Therefore, **Choice A** is correct. Choice B fails because SCR is inversely proportional to $X_{s(\\text{pu})}$, so high SCR means **lower** $X_s$. Choice C fails because high SCR requires a **wider** air gap (higher air-gap reluctance) to limit armature reaction. Choice D fails because lower $X_s$ increases steady-state stability rather than hurting it.",
      "calculatorTip": "Remember: $\\text{SCR} \\approx 1 / X_{s(\\text{pu})}$. High SCR = low $X_s$ = stiffer voltage and higher stability (at higher machine cost).",
      "trap": "Do not invert the relationship: high SCR corresponds to **low** per-unit synchronous reactance.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "short-circuit ratio",
        "synchronous reactance"
      ],
      "variantGroupId": "vg-ac-alt-05"
    },
    {
      "id": "w2ee2-026",
      "number": 26,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Concept/Twist",
      "twistType": "Salient vs Cylindrical Rotor",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "Why are low-speed hydroelectric alternators built with **salient-pole** rotors whereas high-speed steam-turbine alternators use **cylindrical (non-salient)** rotors?",
      "choices": [
        "Low-speed hydro needs many poles; high-speed steam needs 2–4 strong poles",
        "Salient-pole rotors produce zero windage loss at 3,600 rpm",
        "Cylindrical rotors cannot carry DC field windings at 60 Hz",
        "Salient-pole rotors have higher $d$-axis reluctance than $q$-axis reluctance"
      ],
      "answerIndex": 0,
      "solution": "Hydro turbines spin slowly (e.g., 100–300 rpm), requiring many poles ($P = 120f/N$) accommodated by large-diameter salient-pole wheels. Steam turbines spin at 1,800 or 3,600 rpm, where centrifugal stress demands a compact, solid-forged 2- or 4-pole cylindrical rotor. Therefore, **Choice A** is correct. Choice B fails because salient poles create huge windage noise and centrifugal stress at 3,600 rpm. Choice C fails because cylindrical rotors carry distributed DC field windings in milled slots. Choice D fails because salient-pole rotors have **lower** reluctance (higher $X_d$) along the $d$-axis (pole center) than the $q$-axis ($X_d > X_q$).",
      "calculatorTip": "Low speed + many poles = **salient-pole** (hydro); High speed + 2/4 poles = **cylindrical** (steam/gas).",
      "trap": "Remember $X_d > X_q$ for salient-pole machines because the air gap is smallest along the direct pole axis.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "salient-pole",
        "cylindrical rotor"
      ],
      "variantGroupId": "vg-ac-alt-06"
    },
    {
      "id": "w2ee2-027",
      "number": 27,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Computation",
      "twistType": "Winding Factor Calculation",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "A 3-phase alternator has $12\\text{ slots per pole}$ and coils wound with a span of $10\\text{ slots}$. What is the total winding factor $k_w = k_p k_d$?",
      "choices": [
        "0.866",
        "0.925",
        "0.966",
        "0.958"
      ],
      "answerIndex": 1,
      "solution": "Slot angle is $\\gamma = 180^\\circ/12 = 15^\\circ$ and $q = 12/3 = 4$ slots/pole/phase, so $k_d = \\frac{\\sin(4 \\cdot 15^\\circ/2)}{4\\sin(15^\\circ/2)} = 0.9577$. Short-pitching by $12 - 10 = 2$ slots gives $\\beta = 2(15^\\circ) = 30^\\circ$ and $k_p = \\cos(30^\\circ/2) = 0.9659$. Thus $k_w = 0.9659 \\times 0.9577 = 0.925$. Therefore, **Choice B** is correct. Choice A fails because 0.866 uses $\\cos 30^\\circ$ for $k_p$ instead of $\\cos(\\beta/2) = \\cos 15^\\circ$. Choice C fails because 0.966 is only the pitch factor $k_p$, omitting the distribution factor $k_d$. Choice D fails because 0.958 is only the distribution factor $k_d$, omitting the pitch factor $k_p$.",
      "calculatorTip": "Compute $\\gamma = 180^\\circ/(\\text{slots/pole})$, $k_d = \\frac{\\sin(q\\gamma/2)}{q\\sin(\\gamma/2)}$, $k_p = \\cos(\\beta/2)$, then multiply.",
      "trap": "Always divide both $q\\gamma$ and $\\beta$ by **$2$** inside the sine and cosine arguments.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "winding factor",
        "pitch factor"
      ],
      "variantGroupId": "vg-ac-alt-07"
    },
    {
      "id": "w2ee2-028",
      "number": 28,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Computation",
      "twistType": "Alternator Voltage Regulation",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "A wye-connected alternator has rated phase voltage $V_{\\text{ph}} = 2{,}400\\text{ V}$, $R_a = 0.40\\,\\Omega/\\text{phase}$, and $X_s = 3.00\\,\\Omega/\\text{phase}$. At rated load of $100\\text{ A}$ and $0.80$ power factor lagging, what is the percentage voltage regulation?",
      "choices": [
        "9.20%",
        "8.83%",
        "4.50%",
        "14.17%"
      ],
      "answerIndex": 0,
      "solution": "Using $V_{\\text{ph}} = 2{,}400\\angle 0^\\circ\\text{ V}$ and $I_a = 100(0.80 - j0.60) = 80 - j60\\text{ A}$, internal EMF is $E_f = 2{,}400 + (80 - j60)(0.40 + j3.00) = 2{,}612 + j216\\text{ V}$, giving $|E_f| = 2{,}620.9\\text{ V}$ and $\\text{VR} = \\frac{2{,}620.9 - 2{,}400}{2{,}400} \\times 100\\% = 9.20\\%$. Therefore, **Choice A** is correct. Choice B fails because 8.83% drops the imaginary component $+j216$ instead of taking the phasor magnitude $|E_f|$. Choice C fails because 4.50% uses $R_a$ and $X_s$ at half current or omits the $I_a X_s \\sin\\theta$ term. Choice D fails because 14.17% adds $|I_a Z_s|$ algebraically to $V_{\\text{ph}}$ without considering power factor angle.",
      "calculatorTip": "Use complex mode on your calculator: `2400 + (80 - 60i)*(0.4 + 3i)`, take `Abs`, then `(Ef - 2400)/2400 * 100`.",
      "trap": "Never add $I_a Z_s$ scalarly to $V_{\\text{ph}}$; phase angle $\\theta$ determines how much $I_a X_s$ adds in-phase.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "voltage regulation",
        "synchronous impedance"
      ],
      "variantGroupId": "vg-ac-alt-08"
    },
    {
      "id": "w2ee2-029",
      "number": 29,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Computation",
      "twistType": "Parallel Droop Load Sharing",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "Two 60 Hz alternators operate in parallel with identical no-load frequencies of $61.2\\text{ Hz}$. Unit A is rated $600\\text{ kW}$ with $4\\%$ governor droop ($2.4\\text{ Hz}$ drop from no-load to full-load), and Unit B is rated $900\\text{ kW}$ with $3\\%$ droop ($1.8\\text{ Hz}$ drop). If they supply a combined load of $1{,}200\\text{ kW}$, how much real power does each unit carry?",
      "choices": [
        "Unit A = 300 kW, Unit B = 900 kW",
        "Unit A = 600 kW, Unit B = 600 kW",
        "Unit A = 400 kW, Unit B = 800 kW",
        "Unit A = 480 kW, Unit B = 720 kW"
      ],
      "answerIndex": 2,
      "solution": "Governor slopes are $s_{P,A} = 600/2.4 = 250\\text{ kW/Hz}$ and $s_{P,B} = 900/1.8 = 500\\text{ kW/Hz}$. Total slope is $750\\text{ kW/Hz}$, so frequency drops by $\\Delta f = 1{,}200/750 = 1.60\\text{ Hz}$ (to $59.6\\text{ Hz}$), giving $P_A = 250(1.60) = 400\\text{ kW}$ and $P_B = 500(1.60) = 800\\text{ kW}$. Therefore, **Choice C** is correct. Choice A fails because 300 kW and 900 kW assumes Unit B hits full load before Unit A reaches 400 kW. Choice B fails because 600 kW and 600 kW splits the load equally regardless of both rating and droop. Choice D fails because 480 kW and 720 kW splits the 1,200 kW load strictly by kW rating ($600:900$), ignoring that Unit B has a stiffer 3% droop.",
      "calculatorTip": "Compute slope $s_P = P_{\\text{rated}} / \\Delta f_{\\text{FL}}$ for each unit, then $\\Delta f = P_{\\text{tot}} / \\sum s_P$.",
      "trap": "The unit with the **smaller** percentage droop (stiffer governor) picks up a larger share of load changes.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "governor droop",
        "parallel alternators"
      ],
      "variantGroupId": "vg-ac-alt-09"
    },
    {
      "id": "w2ee2-030",
      "number": 30,
      "subtopic": "Synchronous Generators (Alternators)",
      "category": "Computation",
      "twistType": "Power-Angle Torque Angle",
      "sourceTag": "PRC Topic G — Alternators",
      "prompt": "A cylindrical-rotor synchronous generator with $X_s = 0.80\\text{ p.u.}$ delivers $P = 0.78125\\text{ p.u.}$ to an infinite bus at $V = 1.00\\text{ p.u.}$ when excited to $E_f = 1.25\\text{ p.u.}$ What is its power (torque) angle $\\delta$?",
      "choices": [
        "$51.3^\\circ$",
        "$23.6^\\circ$",
        "$38.7^\\circ$",
        "$30.0^\\circ$"
      ],
      "answerIndex": 3,
      "solution": "Using $P = \\frac{E_f V}{X_s}\\sin\\delta$, we have $\\sin\\delta = \\frac{P X_s}{E_f V} = \\frac{0.78125 \\times 0.80}{1.25 \\times 1.00} = 0.500$, so $\\delta = \\arcsin(0.500) = 30.0^\\circ$. Therefore, **Choice D** is correct. Choice A fails because 51.3° takes $\\arccos(0.625)$ instead of $\\arcsin(0.500)$. Choice B fails because 23.6° divides by $1.25^2$ instead of $1.25$. Choice C fails because 38.7° omits $X_s = 0.80$ and computes $\\arcsin(0.78125/1.25)$.",
      "calculatorTip": "Rearrange $P = \\frac{E_f V}{X_s}\\sin\\delta$ to $\\sin\\delta = \\frac{P X_s}{E_f V}$.",
      "trap": "Steady-state stability limit occurs at $\\delta = 90^\\circ$ for a cylindrical-rotor machine.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Generators (Alternators)"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "power angle",
        "infinite bus"
      ],
      "variantGroupId": "vg-ac-alt-10"
    },
    {
      "id": "w2ee2-031",
      "number": 31,
      "subtopic": "Synchronous Motors & Condensers",
      "category": "Concept/Twist",
      "twistType": "V-Curve & Excitation",
      "sourceTag": "PRC Topic G — Synchronous Motors",
      "prompt": "A synchronous motor drives a constant mechanical load on an infinite bus. If its DC field excitation is **increased above normal (over-excited)**, how do its power factor and armature current change?",
      "choices": [
        "Power factor becomes lagging and armature current decreases",
        "Power factor becomes leading and armature current drops to zero",
        "Power factor stays at unity while rotor speed increases",
        "Power factor becomes leading and armature current increases"
      ],
      "answerIndex": 3,
      "solution": "In a synchronous motor, over-excitation ($E_b \\cos\\delta > V$) forces the motor to draw **leading** current (acting like a capacitor on the grid). Moving away from unity PF (minimum $I_a$ at the bottom of the V-curve) increases $I_a$ for the same real power $P$. Therefore, **Choice D** is correct. Choice A fails because lagging PF occurs when the motor is **under-excited**, not over-excited. Choice B fails because armature current reaches its **minimum** at unity PF (normal excitation), never zero under load. Choice C fails because synchronous motor speed is locked to $N_s = 120f/P$ regardless of field excitation.",
      "calculatorTip": "Motor V-curve rule: **Over-excited = Leading PF** (supplies kVAR); **Under-excited = Lagging PF** (absorbs kVAR).",
      "trap": "Remember: over-exciting a **motor** gives **leading** PF, whereas over-exciting a **generator** gives **lagging** PF.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Motors & Condensers"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "V-curves",
        "power factor correction"
      ],
      "variantGroupId": "vg-ac-sm-01"
    },
    {
      "id": "w2ee2-032",
      "number": 32,
      "subtopic": "Synchronous Motors & Condensers",
      "category": "Concept/Twist",
      "twistType": "Damper Windings & Starting",
      "sourceTag": "PRC Topic G — Synchronous Motors",
      "prompt": "What are the **two** primary functions of **amortisseur (damper) windings** embedded in the pole faces of a synchronous motor?",
      "choices": [
        "To carry the main DC field current and reduce stator core hysteresis loss",
        "To provide induction-motor starting torque and damp rotor hunting oscillations",
        "To step down line voltage during wye-delta starting and prevent single-phasing",
        "To double the pull-out torque at synchronous speed and eliminate armature reaction"
      ],
      "answerIndex": 1,
      "solution": "At standstill, the shorted copper damper bars act like a squirrel-cage rotor to accelerate the motor near $N_s$. Once synchronized, if a sudden load change causes rotor speed to oscillate around $N_s$ (**hunting**), induced currents in the damper bars oppose the oscillation. Therefore, **Choice B** is correct. Choice A fails because main DC field current flows in the rotor field coils around the pole bodies, not the shorted damper bars. Choice C fails because damper windings sit in the rotor pole faces and do not act as a stator voltage-reducing starter. Choice D fails because at exact synchronous speed ($s=0$), damper bars carry zero current and do not change steady-state pull-out torque.",
      "calculatorTip": "Damper (amortisseur) bars = **self-starting** (induction torque) + **anti-hunting** (damping speed swings).",
      "trap": "A pure synchronous machine without damper bars has **zero** induction starting torque at standstill.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Motors & Condensers"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "damper windings",
        "hunting"
      ],
      "variantGroupId": "vg-ac-sm-02"
    },
    {
      "id": "w2ee2-033",
      "number": 33,
      "subtopic": "Synchronous Motors & Condensers",
      "category": "Concept/Twist",
      "twistType": "Synchronous Condenser",
      "sourceTag": "PRC Topic G — Synchronous Motors",
      "prompt": "How is a synchronous machine operated when used as a **synchronous condenser** at a substation?",
      "choices": [
        "Running at no mechanical shaft load and over-excited to supply reactive power (kVAR)",
        "Running at full mechanical shaft load and under-excited to absorb real power",
        "Driven by a diesel prime mover at 5% slip to regulate grid frequency",
        "Connected with its DC field winding shorted to act as a static capacitor bank"
      ],
      "answerIndex": 0,
      "solution": "A synchronous condenser runs unloaded (zero mechanical load, drawing only small friction/core losses) with over-excitation so it injects adjustable leading reactive power (kVAR) into the bus for voltage support and power factor correction. Therefore, **Choice A** is correct. Choice B fails because under-excited operation absorbs reactive power instead of supplying leading kVAR. Choice C fails because synchronous machines run at exact synchronous speed ($s = 0$), not at 5% slip. Choice D fails because shorting the DC field removes excitation control; a synchronous condenser requires adjustable DC excitation.",
      "calculatorTip": "Synchronous condenser = **unloaded + over-excited synchronous motor** = adjustable kVAR generator.",
      "trap": "Under-exciting an unloaded synchronous machine makes it act like an **inductor** (absorbing kVAR) rather than a capacitor.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Motors & Condensers"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "synchronous condenser",
        "kVAR support"
      ],
      "variantGroupId": "vg-ac-sm-03"
    },
    {
      "id": "w2ee2-034",
      "number": 34,
      "subtopic": "Synchronous Motors & Condensers",
      "category": "Computation",
      "twistType": "Synchronous Motor PF Correction",
      "sourceTag": "PRC Topic G — Synchronous Motors",
      "prompt": "An industrial plant draws $400\\text{ kW}$ at $0.7071$ power factor lagging. A synchronous motor drawing $100\\text{ kW}$ is added to raise the overall plant power factor to $0.90$ lagging. At what kVA and power factor must the synchronous motor operate?",
      "choices": [
        "186.9 kVA at 0.535 leading",
        "157.8 kVA at 0.634 leading",
        "186.9 kVA at 0.535 lagging",
        "261.2 kVA at 0.383 leading"
      ],
      "answerIndex": 0,
      "solution": "Existing plant reactive power is $Q_1 = 400\\tan(\\arccos 0.7071) = 400.0\\text{ kVAR}$. With the motor, $P_{\\text{tot}} = 500\\text{ kW}$, so target $Q_{\\text{tot}} = 500\\tan(\\arccos 0.90) = 242.16\\text{ kVAR}$. The motor must supply $Q_{\\text{sm}} = 400.0 - 242.16 = 157.84\\text{ kVAR}$ leading, giving $S_{\\text{sm}} = \\sqrt{100^2 + 157.84^2} = 186.85\\text{ kVA}$ and $\\text{PF} = 100/186.85 = 0.535$ leading. Therefore, **Choice A** is correct. Choice B fails because 157.8 kVA omits the motor's $100\\text{ kW}$ real power when computing apparent power $S = \\sqrt{P^2+Q^2}$. Choice C fails because lagging PF would add more inductive kVAR and worsen the plant power factor. Choice D fails because 261.2 kVA uses $400\\text{ kW}$ instead of $500\\text{ kW}$ or miscalculates $Q_{\\text{tot}}$.",
      "calculatorTip": "Always add real power first ($P_{\\text{tot}} = 400 + 100 = 500\\text{ kW}$) before finding $Q_{\\text{tot}} = P_{\\text{tot}}\\tan\\theta_{\\text{new}}$.",
      "trap": "Do not forget that the synchronous motor adds its own **kW** to the plant total while subtracting **kVAR**.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Motors & Condensers"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "power factor correction",
        "power triangle"
      ],
      "variantGroupId": "vg-ac-sm-04"
    },
    {
      "id": "w2ee2-035",
      "number": 35,
      "subtopic": "Synchronous Motors & Condensers",
      "category": "Computation",
      "twistType": "Pull-Out Power Limit",
      "sourceTag": "PRC Topic G — Synchronous Motors",
      "prompt": "A wye-connected, $480\\text{ V}$ (line-to-line) three-phase cylindrical-rotor synchronous motor has $X_s = 2.50\\,\\Omega/\\text{phase}$ and is excited to a per-phase back EMF of $E_b = 320\\text{ V}$ (negligible $R_a$). What is the maximum three-phase pull-out power?",
      "choices": [
        "61.4 kW",
        "35.5 kW",
        "106.4 kW",
        "184.3 kW"
      ],
      "answerIndex": 2,
      "solution": "Per-phase terminal voltage is $V_{\\text{ph}} = 480/\\sqrt{3} = 277.13\\text{ V}$. Maximum power occurs at $\\delta = 90^\\circ$: $P_{\\max,3\\phi} = 3 \\frac{V_{\\text{ph}} E_b}{X_s} = 3 \\frac{(277.13)(320)}{2.50} = 106{,}417\\text{ W} \\approx 106.4\\text{ kW}$. Therefore, **Choice C** is correct. Choice A fails because 61.4 kW uses $\\sqrt{3} V_L E_b / X_s$ with $E_b$ treated as a line value. Choice B fails because 35.5 kW gives only the single-phase power instead of multiplying by 3. Choice D fails because 184.3 kW forgets to divide line voltage $480\\text{ V}$ by $\\sqrt{3}$ to get $V_{\\text{ph}}$.",
      "calculatorTip": "Use per-phase $V_{\\text{ph}} = V_L/\\sqrt{3}$ and multiply single-phase $V_{\\text{ph}} E_b / X_s$ by $3$.",
      "trap": "Mix-ups between line voltage $V_L$ and phase voltage $V_{\\text{ph}}$ cause a $\\sqrt{3}$ error.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Synchronous Motors & Condensers"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "pull-out torque",
        "cylindrical rotor"
      ],
      "variantGroupId": "vg-ac-sm-05"
    },
    {
      "id": "w2ee2-036",
      "number": 36,
      "subtopic": "Transformers & Special AC Machines",
      "category": "Concept/Twist",
      "twistType": "Transformer Short-Circuit Test",
      "sourceTag": "April 2026 Lead & PRC Topic G — Transformers",
      "prompt": "To measure full-load **copper losses** and equivalent series impedance of a power transformer, which test is performed and how are the windings configured?",
      "choices": [
        "Short-circuit test with rated voltage applied to the high-voltage winding",
        "Short-circuit test (LV shorted, reduced voltage on HV)",
        "Open-circuit test with rated voltage applied to the high-voltage winding",
        "Open-circuit test with the low-voltage winding shorted and rated current injected"
      ],
      "answerIndex": 1,
      "solution": "The **short-circuit test** shorts the low-voltage side and applies a small reduced voltage (typically $5\\text{–}10\\%$ of rated) to the high-voltage side until rated current flows; core flux is tiny, so core loss is negligible and the wattmeter reads full-load **copper loss**. Therefore, **Choice B** is correct. Choice A fails because applying full rated voltage to a shorted transformer would cause a destructive dead short circuit. Choice C fails because the open-circuit test applies rated voltage at no load to measure **core (iron) loss**, not copper loss. Choice D fails because an open-circuit test leaves the secondary open, not shorted.",
      "calculatorTip": "Short-circuit test = **rated current**, low voltage $\\to$ **copper loss ($I^2R$)** + $Z_{\\text{eq}}$. Open-circuit test = **rated voltage**, no load $\\to$ **core loss**.",
      "trap": "Always short the **LV** side and meter the **HV** side in the SC test because HV rated current is smaller and easier to meter.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Transformers & Special AC Machines"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "short-circuit test",
        "copper loss"
      ],
      "variantGroupId": "vg-ac-xfmr-01"
    },
    {
      "id": "w2ee2-037",
      "number": 37,
      "subtopic": "Transformers & Special AC Machines",
      "category": "Concept/Twist",
      "twistType": "Autotransformer Construction",
      "sourceTag": "April 2026 Lead & PRC Topic G — Transformers",
      "prompt": "What distinguishes an **autotransformer** from a conventional two-winding isolation transformer?",
      "choices": [
        "It can only step voltage down and cannot step voltage up",
        "It eliminates all core hysteresis and eddy-current losses at 60 Hz",
        "It has two electrically isolated windings connected only through a DC link",
        "One continuous tapped winding shared by primary and secondary"
      ],
      "answerIndex": 3,
      "solution": "An autotransformer has **one continuous winding** with a tap; part of the winding is common to primary and secondary. Because power transfers both **conductively** and **inductively**, it achieves a higher kVA rating and efficiency for small voltage ratios—at the cost of losing electrical isolation. Therefore, **Choice D** is correct. Choice A fails because autotransformers can operate as either step-down or step-up depending on which side is fed. Choice B fails because autotransformers still use a laminated iron core and therefore still have hysteresis and eddy-current losses. Choice C fails because electrical isolation is the defining feature of a two-winding transformer, whereas an autotransformer lacks isolation.",
      "calculatorTip": "Autotransformer = **single winding**, **no electrical isolation**, conductive + inductive power transfer.",
      "trap": "Never use an autotransformer where safety requires galvanic isolation between primary and secondary.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Transformers & Special AC Machines"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "autotransformer",
        "conductive transfer"
      ],
      "variantGroupId": "vg-ac-xfmr-02"
    },
    {
      "id": "w2ee2-038",
      "number": 38,
      "subtopic": "Transformers & Special AC Machines",
      "category": "Concept/Twist",
      "twistType": "Motor Shaft Alignment",
      "sourceTag": "April 2026 Lead & PRC Topic G — AC Machinery Maintenance",
      "prompt": "Which precision instrument is mounted on a motor coupling to check for radial and angular **shaft misalignment** between an AC motor and its driven pump?",
      "choices": [
        "Megohmmeter",
        "Tachometer",
        "Clamp-on ammeter",
        "Dial indicator"
      ],
      "answerIndex": 3,
      "solution": "A **dial indicator** (or laser alignment tool) measures thousandths-of-an-inch radial offset and angular face runout across the coupling as the shafts are rotated together. Therefore, **Choice D** is correct. Choice A fails because a megohmmeter tests winding insulation resistance, not mechanical shaft alignment. Choice B fails because a tachometer measures rotational speed (rpm), not shaft alignment. Choice C fails because a clamp-on ammeter measures AC line current, not coupling runout.",
      "calculatorTip": "Mechanical coupling runout/misalignment = **dial indicator**; insulation = **megger**; speed = **tachometer**.",
      "trap": "Do not confuse electrical troubleshooting meters (megger, clamp meter) with mechanical alignment tools (dial indicator, feeler gauge).",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Transformers & Special AC Machines"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "shaft alignment",
        "dial indicator"
      ],
      "variantGroupId": "vg-ac-xfmr-03"
    },
    {
      "id": "w2ee2-039",
      "number": 39,
      "subtopic": "Transformers & Special AC Machines",
      "category": "Computation",
      "twistType": "Transformer kVA Capacity",
      "sourceTag": "April 2026 Lead & PRC Topic G — Transformers",
      "prompt": "A $50\\text{ kVA}$ transformer already supplies a $25\\text{ kW}$ load at $0.75$ power factor lagging. How much additional **unity-power-factor** load ($\\text{kW}$) can the transformer carry without exceeding its $50\\text{ kVA}$ rating?",
      "choices": [
        "19.88 kW",
        "22.05 kW",
        "16.67 kW",
        "25.00 kW"
      ],
      "answerIndex": 0,
      "solution": "The existing load has $Q_1 = 25\\tan(\\arccos 0.75) = 22.05\\text{ kVAR}$. Adding a unity-PF load keeps $Q_{\\text{tot}} = 22.05\\text{ kVAR}$, so maximum total real power is $P_{\\text{tot}} = \\sqrt{50^2 - 22.05^2} = 44.88\\text{ kW}$. Additional unity-PF load is $44.88 - 25.00 = 19.88\\text{ kW}$. Therefore, **Choice A** is correct. Choice B fails because 22.05 kW is the existing reactive power $Q_1$, not the additional real power. Choice C fails because 16.67 kW subtracts $S_1 = 25/0.75 = 33.33\\text{ kVA}$ linearly from $50\\text{ kVA}$, forgetting that unity-PF kW adds orthogonally to $Q_1$. Choice D fails because 25.00 kW subtracts $25\\text{ kW}$ directly from $50\\text{ kVA}$, ignoring the $22.05\\text{ kVAR}$ reactive component.",
      "calculatorTip": "Never subtract kVA linearly at different power factors: find $Q_1$, then $P_{\\text{tot}} = \\sqrt{S_{\\text{rated}}^2 - Q_1^2}$.",
      "trap": "Subtracting $S_1 = 33.33\\text{ kVA}$ from $50\\text{ kVA}$ is a classic trap—vectors at different angles do not add scalarly.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Transformers & Special AC Machines"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "kVA rating",
        "power triangle"
      ],
      "variantGroupId": "vg-ac-xfmr-04"
    },
    {
      "id": "w2ee2-040",
      "number": 40,
      "subtopic": "Transformers & Special AC Machines",
      "category": "Computation",
      "twistType": "Open-Delta (V-V) Capacity",
      "sourceTag": "PRC Topic G — Transformers",
      "prompt": "Three single-phase $50\\text{ kVA}$ transformers are connected in a $150\\text{ kVA}$ closed-delta ($\\Delta\\text{-}\\Delta$) bank. If one transformer fails and is removed to operate the remaining two in **open-delta ($V\\text{-}V$)**, what is the maximum balanced three-phase kVA the bank can supply without overloading?",
      "choices": [
        "100.0 kVA",
        "57.7 kVA",
        "86.6 kVA",
        "75.0 kVA"
      ],
      "answerIndex": 2,
      "solution": "In an open-delta bank, each of the two remaining transformers carries full line current $I_L$, so $S_{V\\text{-}V} = \\sqrt{3} V_L I_L = \\sqrt{3} S_{1\\phi} = \\sqrt{3}(50\\text{ kVA}) = 86.6\\text{ kVA}$ ($57.7\\%$ of the $150\\text{ kVA}$ closed-delta bank). Therefore, **Choice C** is correct. Choice A fails because 100.0 kVA assumes two $50\\text{ kVA}$ units deliver $2 \\times 50\\text{ kVA}$, ignoring the $30^\\circ$ phase shift between $V_L$ and $I_L$. Choice B fails because 57.7 kVA is the percentage ($57.7\\%$) of $150\\text{ kVA}$ expressed as kVA instead of $0.577 \\times 150 = 86.6\\text{ kVA}$. Choice D fails because 75.0 kVA halves the closed-delta capacity instead of multiplying by $1/\\sqrt{3}$.",
      "calculatorTip": "Open-delta capacity = $\\sqrt{3} \\times S_{\\text{unit}} = 0.577 \\times S_{\\Delta\\text{-}\\Delta}$.",
      "trap": "Each unit in an open-delta bank operates at $0.866$ internal power factor even when the three-phase load is at unity PF.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Transformers & Special AC Machines"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "open-delta",
        "three-phase banks"
      ],
      "variantGroupId": "vg-ac-xfmr-05"
    },
    {
      "id": "w2ee2-041",
      "number": 41,
      "subtopic": "Transformers & Special AC Machines",
      "category": "Computation",
      "twistType": "Maximum Efficiency Load",
      "sourceTag": "PRC Topic G — Transformers",
      "prompt": "A $100\\text{ kVA}$ distribution transformer has a constant core loss of $1.20\\text{ kW}$ and a full-load copper loss of $2.70\\text{ kW}$. At what kVA load does the transformer achieve its **maximum efficiency**?",
      "choices": [
        "75.0 kVA",
        "44.4 kVA",
        "66.7 kVA",
        "81.6 kVA"
      ],
      "answerIndex": 2,
      "solution": "Maximum efficiency occurs when variable copper loss equals constant core loss ($k^2 P_{\\text{cu,FL}} = P_{\\text{core}}$), so $k = \\sqrt{P_{\\text{core}}/P_{\\text{cu,FL}}} = \\sqrt{1.20/2.70} = \\sqrt{4/9} = 2/3$. Thus $S_{\\text{opt}} = \\frac{2}{3}(100\\text{ kVA}) = 66.7\\text{ kVA}$. Therefore, **Choice C** is correct. Choice A fails because 75.0 kVA guesses a three-quarter load without solving $k = \\sqrt{P_{\\text{core}}/P_{\\text{cu,FL}}}$. Choice B fails because 44.4 kVA omits the square root ($1.20/2.70 = 0.444$). Choice D fails because 81.6 kVA computes $\\sqrt{2/3}$ instead of $2/3$.",
      "calculatorTip": "Always take the **square root**: $S_{\\text{max}\\,\\eta} = S_{\\text{rated}} \\sqrt{P_{\\text{core}} / P_{\\text{cu,FL}}}$.",
      "trap": "Forgetting the square root on $P_{\\text{core}}/P_{\\text{cu,FL}}$ is the most common mistake on efficiency-peak problems.",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "AC Machinery",
        "Transformers & Special AC Machines"
      ],
      "prcTopic": "G. Electrical Machinery 2 (AC Machinery)",
      "secondaryTags": [
        "maximum efficiency",
        "transformer losses"
      ],
      "variantGroupId": "vg-ac-xfmr-06"
    },
    {
      "id": "w2ee2-042",
      "number": 42,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Meter Mechanism & AC/DC",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "Which analog meter movement inherently responds to the **average (DC)** value of current and therefore reads **zero** when connected directly to a symmetrical $60\\text{ Hz}$ AC waveform?",
      "choices": [
        "Electrodynamometer movement",
        "PMMC (d'Arsonval) movement",
        "Thermocouple RF ammeter movement",
        "Moving-iron attraction/repulsion vane movement"
      ],
      "answerIndex": 1,
      "solution": "A PMMC movement has a constant permanent-magnet field, so deflecting torque $T_d \\propto i(t)$ reverses every half-cycle on $60\\text{ Hz}$ AC; mechanical inertia averages the torque to zero. Therefore, **Choice B** is correct. Choice A fails because electrodynamometers pass the same AC current through fixed and moving coils ($T_d \\propto i^2$), reading true RMS. Choice C fails because thermocouple meters sense $I^2R$ heating, reading true RMS from DC up to RF frequencies. Choice D fails because moving-iron vanes develop torque proportional to $i^2$, so they deflect upscale on both DC and true-RMS AC.",
      "calculatorTip": "PMMC = **DC average** only ($\\propto I$); Moving-iron, Electrodynamometer, and Thermocouple = **true RMS** ($\\propto I^2$).",
      "trap": "A PMMC movement can measure AC **only** if paired with a diode rectifier bridge (and then it reads $1.11 \\times |v|_{\\text{avg}}$, not true RMS on non-sine waves).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "PMMC",
        "true-RMS"
      ],
      "variantGroupId": "vg-ic-inst-01"
    },
    {
      "id": "w2ee2-043",
      "number": 43,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Zero Reading",
      "sourceTag": "April 2026 Lead & PRC Topic H — Instrumentation",
      "prompt": "In a balanced three-phase load measured by the **two-wattmeter method**, one wattmeter reads $P_1 = 42\\text{ kW}$ while the second wattmeter reads **exactly zero** ($P_2 = 0$). What is the load power factor?",
      "choices": [
        "0.50 (phase angle $60^\\circ$)",
        "0.866 (phase angle $30^\\circ$)",
        "0.00 (phase angle $90^\\circ$)",
        "1.00 (phase angle $0^\\circ$)"
      ],
      "answerIndex": 0,
      "solution": "The two wattmeters read $W_1 = V_L I_L \\cos(30^\\circ - \\theta)$ and $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$. One reading becomes zero when $30^\\circ + \\theta = 90^\\circ \\implies \\theta = 60^\\circ$, giving $\\text{PF} = \\cos 60^\\circ = 0.50$. Therefore, **Choice A** is correct. Choice B fails because 0.866 ($\\theta = 30^\\circ$) gives a $2:1$ ratio between the two wattmeters, not a zero reading. Choice C fails because 0.00 ($\\theta = 90^\\circ$) makes the two wattmeters read equal and opposite ($W_1 = -W_2 \\ne 0$). Choice D fails because 1.00 ($\\theta = 0^\\circ$) makes both wattmeters read equal positive values ($W_1 = W_2$).",
      "calculatorTip": "Two-wattmeter landmarks: **PF = 1.0** ($W_1=W_2$); **PF = 0.866** ($W_1=2W_2$); **PF = 0.50** (one is $0$); **PF < 0.50** (one is negative).",
      "trap": "If one wattmeter reads negative at $\\text{PF} < 0.50$, reverse its current or potential coil leads and **subtract** its magnitude from the other reading.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "two-wattmeter",
        "power factor"
      ],
      "variantGroupId": "vg-ic-inst-02"
    },
    {
      "id": "w2ee2-044",
      "number": 44,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Bridge Selection",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "Which bridge circuit is specifically designed to eliminate lead and contact resistance errors when measuring **very low resistances** (below $1\\,\\Omega$, such as busbar joints or motor windings)?",
      "choices": [
        "Kelvin double bridge",
        "Schering bridge",
        "Wien bridge",
        "Wheatstone bridge"
      ],
      "answerIndex": 0,
      "solution": "The **Kelvin double bridge** uses a second pair of ratio arms and four-terminal (Kelvin) connections so lead and contact resistances drop out of the balance equation, enabling micro-ohm to milli-ohm accuracy. Therefore, **Choice A** is correct. Choice B fails because a Schering bridge is an AC bridge for measuring capacitance and dielectric loss factor ($\\tan\\delta$). Choice C fails because a Wien bridge is an AC bridge for measuring frequency (or audio oscillation). Choice D fails because a standard Wheatstone bridge includes lead and contact resistance in series with the unknown, ruining sub-ohm measurements.",
      "calculatorTip": "Bridge map: **Kelvin double** = low $R$ ($<1\\,\\Omega$); **Wheatstone** = medium $R$; **Megger** = high $R$; **Schering** = $C$ & $\\tan\\delta$; **Maxwell/Hay** = $L$.",
      "trap": "Do not pick Wheatstone bridge for sub-ohm shunt or winding measurements—contact resistance alone can exceed $0.05\\,\\Omega$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Kelvin double bridge",
        "low resistance"
      ],
      "variantGroupId": "vg-ic-inst-03"
    },
    {
      "id": "w2ee2-045",
      "number": 45,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "AC Inductance Bridges",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "Why is a **Hay bridge** preferred over a **Maxwell-Wien bridge** when measuring an iron-core inductor with a **high quality factor** ($Q > 10$)?",
      "choices": [
        "Hay bridge measures frequency independently without needing any capacitor",
        "Maxwell-Wien bridge cannot balance any inductor whose $Q$ exceeds 1",
        "Hay bridge operates on DC so core eddy-current losses are completely eliminated",
        "Series RC arm uses a smaller, practical resistor at high $Q$"
      ],
      "answerIndex": 3,
      "solution": "In a Maxwell-Wien bridge, $Q = \\omega R_1 C_1$, so high-$Q$ coils demand an impractically large parallel resistor $R_1$. Hay bridge places $R_1$ and $C_1$ in **series**, giving $Q = 1/(\\omega R_1 C_1)$ so $R_1$ stays small and practical for $Q > 10$. Therefore, **Choice D** is correct. Choice A fails because hay bridge still uses a standard capacitor $C_1$ and its balance depends slightly on frequency. Choice B fails because maxwell-Wien works well for medium-$Q$ coils ($1 < Q < 10$); it just becomes inconvenient at high $Q$. Choice C fails because both Maxwell-Wien and Hay bridges are **AC** bridges; DC cannot measure inductance.",
      "calculatorTip": "Inductance bridges: **Maxwell-Wien** (parallel $RC$) = medium $Q$ ($1\\text{–}10$); **Hay** (series $RC$) = high $Q$ ($>10$).",
      "trap": "Remember: Maxwell's inductance formula is frequency-independent, whereas Hay's exact inductance formula has a $1 + (1/Q)^2$ term (negligible when $Q > 10$).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Hay bridge",
        "Maxwell bridge"
      ],
      "variantGroupId": "vg-ic-inst-04"
    },
    {
      "id": "w2ee2-046",
      "number": 46,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Current Transformer Safety",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "Why must the secondary winding of an energized **current transformer (CT)** NEVER be left open-circuited while primary load current is flowing?",
      "choices": [
        "Core saturates and induces dangerous high-voltage spikes",
        "Secondary current rises to infinity and melts the ammeter shunt",
        "The CT core permanently demagnetizes and loses its turns ratio",
        "The primary circuit immediately trips open because CT impedance drops to zero"
      ],
      "answerIndex": 0,
      "solution": "With the secondary open ($I_2 = 0$), there is no opposing secondary mmf ($N_2 I_2 = 0$). The entire primary current acts as magnetizing current, driving the core into deep saturation; the steep flux change induces lethal high-voltage spikes across the open secondary and overheats the core. Therefore, **Choice A** is correct. Choice B fails because when the secondary is open, secondary current is zero, not infinite. Choice C fails because deep saturation causes overheating and overvoltage rather than permanent demagnetization. Choice D fails because an open CT secondary actually raises reflected primary impedance slightly, not to zero, and does not trip the main line.",
      "calculatorTip": "Always **short** a CT secondary before disconnecting its ammeter or relay; never fuse a CT secondary.",
      "trap": "Opposite safety rules: **CT secondary = NEVER open** (must be shorted); **PT secondary = NEVER short** (must be fused).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "current transformer",
        "instrumentation safety"
      ],
      "variantGroupId": "vg-ic-inst-05"
    },
    {
      "id": "w2ee2-047",
      "number": 47,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Ayrton Universal Shunt",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "What safety advantage does an **Ayrton (universal) shunt** provide over individual switch-selected shunts in a multi-range DC ammeter?",
      "choices": [
        "It converts a DC PMMC movement into a true-RMS AC ammeter",
        "Keeps a shunt loop permanently across the coil during switching",
        "It eliminates the need for a series swamping resistor on copper coils",
        "It allows the ammeter to measure line voltage without a multiplier resistor"
      ],
      "answerIndex": 1,
      "solution": "In a conventional multi-shunt ammeter, a break-before-make switch briefly disconnects all shunts during switching, sending full line current through the delicate meter coil. An Ayrton shunt keeps a tapped loop permanently across the coil at all times. Therefore, **Choice B** is correct. Choice A fails because a passive resistor loop cannot rectify AC or measure true RMS. Choice C fails because ayrton shunts protect against range-switch overcurrent, not copper temperature drift (which requires a swamping resistor). Choice D fails because an ammeter shunt still cannot be connected across a voltage source.",
      "calculatorTip": "Ayrton shunt = permanent parallel loop with taps $\\to$ **zero risk of unshunted coil** while switching ranges.",
      "trap": "When calculating Ayrton shunt tap values, remember the **unused** shunt sections sit in **series with the meter coil** on higher current ranges.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Ayrton shunt",
        "ammeter design"
      ],
      "variantGroupId": "vg-ic-inst-06"
    },
    {
      "id": "w2ee2-048",
      "number": 48,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Thermocouple vs RTD",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "In industrial temperature instrumentation, how does a **thermocouple** differ fundamentally from a **Platinum RTD (Pt100)**?",
      "choices": [
        "A thermocouple has a perfectly linear output without needing cold-junction compensation",
        "An RTD has a much wider upper temperature range (up to 1,800 °C) than any thermocouple",
        "Thermocouple is active (Seebeck mV); RTD is passive (resistance)",
        "A thermocouple requires an external DC bridge excitation, whereas an RTD is self-generating"
      ],
      "answerIndex": 2,
      "solution": "A thermocouple uses the **Seebeck effect** between two dissimilar metals to generate a small voltage ($\\text{mV}$) proportional to the temperature difference between hot and reference (cold) junctions. An RTD changes resistance ($R_T = R_0[1 + \\alpha \\Delta T]$) and needs an excitation current. Therefore, **Choice C** is correct. Choice A fails because thermocouples are slightly nonlinear and **require** cold-junction compensation (CJC). Choice B fails because thermocouples (e.g., Type K/S/B) reach higher temperatures ($1{,}200\\text{–}1{,}800^\\circ\\text{C}$) than standard Pt100 RTDs ($\\approx 650\\text{–}850^\\circ\\text{C}$). Choice D fails because this reverses active vs. passive: the thermocouple is self-generating; the RTD needs bridge/current excitation.",
      "calculatorTip": "Thermocouple = **active mV (Seebeck)** + CJC; RTD = **passive $\\Omega$** + high accuracy/linearity; Thermistor = **semiconductor NTC** (high sensitivity, narrow range).",
      "trap": "Never extend thermocouple leads with plain copper wire—use matching extension-grade thermocouple wire up to the CJC terminal.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "thermocouple",
        "RTD"
      ],
      "variantGroupId": "vg-ic-inst-07"
    },
    {
      "id": "w2ee2-049",
      "number": 49,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "LVDT Position Transducer",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "How does a **Linear Variable Differential Transformer (LVDT)** indicate both the **magnitude** and **direction** of linear displacement?",
      "choices": [
        "Voltage amplitude gives distance; $0^\\circ$/$180^\\circ$ phase gives direction",
        "Output DC resistance increases linearly in one direction and drops to zero in the other",
        "Output frequency shifts above or below 60 Hz depending on core direction",
        "The primary coil physically rotates to follow the moving ferromagnetic core"
      ],
      "answerIndex": 0,
      "solution": "An LVDT has one primary and two identical series-opposing secondaries ($V_{\\text{out}} = V_{s1} - V_{s2}$). At the null center, $V_{\\text{out}} = 0$; moving the core left or right produces an AC amplitude proportional to displacement with a $180^\\circ$ phase flip across null. Therefore, **Choice A** is correct. Choice B fails because an LVDT is an inductive AC transformer, not a resistive potentiometer. Choice C fails because output frequency stays equal to the primary AC excitation frequency. Choice D fails because only the lightweight ferromagnetic core moves—frictionless and wear-free.",
      "calculatorTip": "LVDT = **amplitude** $\\to$ distance from null; **phase ($0^\\circ$ vs $180^\\circ$)** $\\to$ direction (requires a phase-sensitive demodulator for signed DC).",
      "trap": "Without a phase-sensitive detector, an AC voltmeter reads the same positive magnitude on both sides of the null.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "LVDT",
        "displacement transducer"
      ],
      "variantGroupId": "vg-ic-inst-08"
    },
    {
      "id": "w2ee2-050",
      "number": 50,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Optical Measurement Instruments",
      "sourceTag": "April 2026 Lead & PRC Topic H — Instrumentation",
      "prompt": "In lighting engineering, what is the technical distinction between a **photometer** (for luminous intensity in candelas) and an **illumination / lux meter**?",
      "choices": [
        "Both instruments measure total electrical current drawn by a ballast",
        "Lux meter reads surface illuminance; photometer reads source intensity",
        "A lux meter measures only UV radiation, whereas a photometer measures infrared heat",
        "A photometer measures electrical power factor, whereas a lux meter measures lamp wattage"
      ],
      "answerIndex": 1,
      "solution": "An **illumination (lux) meter** uses a cosine-corrected, eye-response-filtered photocell to measure **illuminance** ($E$ in lux or foot-candles) arriving at a work plane. A **photometer** (such as a Bunsen grease-spot or goniophotometer) measures **luminous intensity** ($I$ in candelas) or luminous flux of a source. Therefore, **Choice B** is correct. Choice A fails because clamp ammeters measure ballast current; optical meters measure light. Choice C fails because both operate in the visible spectrum weighted by the photopic human eye curve, not UV or IR. Choice D fails because neither instrument measures electrical power factor or lamp wattage.",
      "calculatorTip": "Surface light density (lux) = **illumination / lux meter**; Source intensity (cd) = **photometer**.",
      "trap": "Board exams sometimes use 'illumination meter' loosely; know the exact unit distinction: **cd** (intensity) vs **lux** (illuminance).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "lux meter",
        "photometer"
      ],
      "variantGroupId": "vg-ic-inst-09"
    },
    {
      "id": "w2ee2-051",
      "number": 51,
      "subtopic": "Instrumentation & Measurement",
      "category": "Concept/Twist",
      "twistType": "Q-Meter Distributed Capacitance",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "When measuring an inductor on a **Q-meter**, why is the **indicated $Q$** slightly lower than the coil's **true $Q$** at high frequencies?",
      "choices": [
        "The thermocouple voltmeter loads the oscillator with zero impedance",
        "The tuning capacitor behaves as a pure inductor above 100 Hz",
        "The Q-meter's series injection resistor adds $10\\text{ M}\\Omega$ in series with the coil",
        "The coil's own self-capacitance $C_d$ shunts the tuning capacitor, reducing the effective $Q$ by $1 + C_d/C$"
      ],
      "answerIndex": 3,
      "solution": "Distributed self-capacitance $C_d$ in parallel with the main tuning capacitor $C$ reduces the required external $C$, so $Q_{\\text{true}} = Q_{\\text{meas}}(1 + C_d/C) > Q_{\\text{meas}}$. Therefore, **Choice D** is correct. Choice A fails because the VTVM/FET voltmeter across $C$ has very high input impedance to avoid loading the tank. Choice B fails because a precision air tuning capacitor remains capacitive across normal Q-meter RF bands. Choice C fails because a Q-meter uses a tiny series injection resistor (typically $0.02\\text{–}0.04\\,\\Omega$), not $10\\text{ M}\\Omega$.",
      "calculatorTip": "True $Q$ correction: $Q_{\\text{true}} = Q_{\\text{meas}}\\left(1 + \\frac{C_d}{C}\\right)$.",
      "trap": "Always check whether the problem asks for **effective (indicated)** $Q$ or **true** $Q$ when $C_d$ is given.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Q-meter",
        "distributed capacitance"
      ],
      "variantGroupId": "vg-ic-inst-10"
    },
    {
      "id": "w2ee2-052",
      "number": 52,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Two-Wattmeter Power Factor",
      "sourceTag": "April 2026 Lead & PRC Topic H — Instrumentation",
      "prompt": "Two wattmeters connected to measure the total power of a balanced three-phase load read $W_1 = 30\\text{ kW}$ and $W_2 = 55\\text{ kW}$. What is the power factor of the load?",
      "choices": [
        "0.545",
        "0.891",
        "0.800",
        "0.945"
      ],
      "answerIndex": 1,
      "solution": "Using $\\tan\\theta = \\sqrt{3}\\frac{W_2 - W_1}{W_2 + W_1} = \\sqrt{3}\\frac{55 - 30}{55 + 30} = 0.5094$, we get $\\theta = 27.00^\\circ$ and $\\text{PF} = \\cos(27.00^\\circ) = 0.891$. Therefore, **Choice B** is correct. Choice A fails because 0.545 is the ratio $W_1/W_2 = 30/55$, not the power factor. Choice C fails because 0.800 omits the $\\sqrt{3}$ factor in $\\tan\\theta$ or misreads $25/85$. Choice D fails because 0.945 divides by $\\sqrt{3}$ instead of multiplying by $\\sqrt{3}$.",
      "calculatorTip": "Formula: $\\theta = \\arctan\\!\\left(\\sqrt{3}\\frac{W_2 - W_1}{W_2 + W_1}\\right)$, then $\\text{PF} = \\cos\\theta$.",
      "trap": "Always multiply $\\frac{W_2 - W_1}{W_2 + W_1}$ by $\\sqrt{3}$ before taking $\\arctan$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "two-wattmeter",
        "power factor"
      ],
      "variantGroupId": "vg-ic-inst-11"
    },
    {
      "id": "w2ee2-053",
      "number": 53,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Quarter-Bridge Strain Gauge",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "A $120\\,\\Omega$ strain gauge with gauge factor $G_F = 2.0$ forms one active arm of a balanced $120\\,\\Omega$ Wheatstone quarter-bridge excited by $V_{\\text{ex}} = 10.0\\text{ V}$. When the specimen undergoes a tensile strain of $1{,}000\\,\\mu\\varepsilon$ ($1000 \\times 10^{-6}$), what is the approximate bridge output voltage?",
      "choices": [
        "20.0 mV",
        "2.50 mV",
        "10.0 mV",
        "5.00 mV"
      ],
      "answerIndex": 3,
      "solution": "Fractional resistance change is $\\frac{\\Delta R}{R} = G_F \\varepsilon = 2.0(1000 \\times 10^{-6}) = 0.002$. For a quarter-bridge, $V_{\\text{out}} \\approx \\frac{V_{\\text{ex}}}{4}\\left(\\frac{\\Delta R}{R}\\right) = \\frac{10.0}{4}(0.002) = 0.005\\text{ V} = 5.00\\text{ mV}$. Therefore, **Choice D** is correct. Choice A fails because 20.0 mV omits the factor of $1/4$, which applies only to a four-active-arm full bridge. Choice B fails because 2.50 mV forgets the gauge factor $G_F = 2.0$. Choice C fails because 10.0 mV uses $1/2$, which applies to a two-active-arm half bridge.",
      "calculatorTip": "Bridge multiplier: Quarter = $\\frac{1}{4}$, Half = $\\frac{1}{2}$, Full = $1 \\times V_{\\text{ex}} G_F \\varepsilon$.",
      "trap": "Check how many arms are **active** ($N = 1, 2, 4$) before applying $V_{\\text{out}} \\approx \\frac{N}{4} V_{\\text{ex}} G_F \\varepsilon$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "strain gauge",
        "Wheatstone bridge"
      ],
      "variantGroupId": "vg-ic-inst-12"
    },
    {
      "id": "w2ee2-054",
      "number": 54,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Limiting Error Propagation",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "Power dissipated in a resistor is computed from $P = I^2 R$ using $I = 5.00\\text{ A} \\pm 1.5\\%$ and $R = 20.0\\,\\Omega \\pm 2.0\\%$. What is the worst-case **percentage limiting error** in $P$?",
      "choices": [
        "$\\pm 7.0\\%$",
        "$\\pm 3.5\\%$",
        "$\\pm 5.0\\%$",
        "$\\pm 3.6\\%$"
      ],
      "answerIndex": 2,
      "solution": "For products and powers $P = I^2 R$, relative limiting errors add weighted by their exponents: $e_P = 2 e_I + e_R = 2(1.5\\%) + 2.0\\% = \\pm 5.0\\%$. Therefore, **Choice C** is correct. Choice A fails because ±7.0% squares the $2.0\\%$ resistor error instead of the current error. Choice B fails because ±3.5% forgets to multiply $e_I$ by the exponent 2 ($1.5\\% + 2.0\\%$). Choice D fails because ±3.6% uses root-sum-square $\\sqrt{(2\\cdot 1.5)^2 + 2.0^2}$, which gives probable random uncertainty rather than worst-case **limiting** error.",
      "calculatorTip": "Limiting error of $X^a Y^b$: $e = |a|e_X + |b|e_Y$ (always add magnitudes directly).",
      "trap": "Distinguish **limiting error** (linear worst-case sum) from **standard/probable error** (root-sum-square).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "limiting error",
        "error propagation"
      ],
      "variantGroupId": "vg-ic-inst-13"
    },
    {
      "id": "w2ee2-055",
      "number": 55,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Oscilloscope Lissajous Phase",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "An oscilloscope in X-Y mode displays an elliptical Lissajous figure tilted in the first and third quadrants. Its vertical $y$-intercept is $\\pm 4.0\\text{ divisions}$ and its peak vertical deflection is $\\pm 8.0\\text{ divisions}$. What is the phase angle between the X and Y signals?",
      "choices": [
        "$26.6^\\circ$",
        "$60.0^\\circ$",
        "$30.0^\\circ$",
        "$45.0^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "For a centered Lissajous ellipse, $\\sin\\phi = \\frac{y_{\\text{int}}}{y_{\\max}} = \\frac{4.0}{8.0} = 0.500$. Since the major axis lies in quadrants I and III (positive slope), $\\phi$ is acute: $\\phi = \\arcsin(0.500) = 30.0^\\circ$. Therefore, **Choice C** is correct. Choice A fails because 26.6° uses $\\arctan(0.5)$ instead of $\\arcsin(0.5)$. Choice B fails because 60.0° uses $\\arccos(0.5)$ instead of $\\arcsin(0.5)$. Choice D fails because 45.0° assumes $y_{\\text{int}}/y_{\\max} = 0.707$.",
      "calculatorTip": "Lissajous phase formula: $\\phi = \\arcsin(y_0 / y_{\\max})$; Quadrants I & III $\\implies 0^\\circ\\text{–}90^\\circ$, Quadrants II & IV $\\implies 90^\\circ\\text{–}180^\\circ$.",
      "trap": "Always check the **tilt quadrants** of the ellipse: I & III give acute $\\phi$, while II & IV give $180^\\circ - \\phi$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Lissajous",
        "oscilloscope"
      ],
      "variantGroupId": "vg-ic-inst-14"
    },
    {
      "id": "w2ee2-056",
      "number": 56,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "ADC Quantization Step",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "A 12-bit analog-to-digital converter (ADC) operates over a unipolar $0\\text{ to }5.00\\text{ V}$ input span. What is its voltage resolution ($1\\text{ LSB}$ step size)?",
      "choices": [
        "2.44 mV",
        "1.22 mV",
        "4.88 mV",
        "0.61 mV"
      ],
      "answerIndex": 1,
      "solution": "A 12-bit ADC has $2^{12} = 4{,}096$ quantization levels, so the step size is $\\Delta V = \\frac{V_{\\text{FS}}}{2^N} = \\frac{5.00\\text{ V}}{4{,}096} = 0.001221\\text{ V} = 1.22\\text{ mV}$. Therefore, **Choice B** is correct. Choice A fails because 2.44 mV corresponds to an 11-bit ADC ($5/2{,}048$) or a $\\pm 5\\text{ V}$ bipolar span. Choice C fails because 4.88 mV corresponds to a 10-bit ADC ($5/1{,}024$). Choice D fails because 0.61 mV corresponds to a 13-bit ADC ($5/8{,}192$).",
      "calculatorTip": "ADC resolution: $1\\text{ LSB} = \\frac{V_{\\text{span}}}{2^N}$.",
      "trap": "Check whether the input range is **unipolar** ($0\\text{–}5\\text{ V}$, span $= 5\\text{ V}$) or **bipolar** ($\\pm 5\\text{ V}$, span $= 10\\text{ V}$).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "ADC resolution",
        "quantization"
      ],
      "variantGroupId": "vg-ic-inst-15"
    },
    {
      "id": "w2ee2-057",
      "number": 57,
      "subtopic": "Instrumentation & Measurement",
      "category": "Computation",
      "twistType": "Voltmeter Loading Calculation",
      "sourceTag": "PRC Topic H — Instrumentation",
      "prompt": "Two $30\\text{ k}\\Omega$ resistors are connected in series across a $12.0\\text{ V}$ DC source. A $1{,}000\\,\\Omega/\\text{V}$ analog voltmeter set to its $10\\text{ V}$ range is connected across one of the $30\\text{ k}\\Omega$ resistors. What voltage does the meter read?",
      "choices": [
        "6.00 V",
        "2.40 V",
        "3.00 V",
        "4.00 V"
      ],
      "answerIndex": 1,
      "solution": "The unloaded voltage is $V_{\\text{th}} = 6.00\\text{ V}$ with $R_{\\text{th}} = 30\\text{ k}\\Omega \\parallel 30\\text{ k}\\Omega = 15\\text{ k}\\Omega$. The voltmeter resistance is $R_v = 1{,}000(10) = 10\\text{ k}\\Omega$, so $V_{\\text{meas}} = 6.00 \\frac{10}{15 + 10} = 2.40\\text{ V}$. Therefore, **Choice B** is correct. Choice A fails because 6.00 V is the ideal unloaded voltage, ignoring the meter's $10\\text{ k}\\Omega$ shunting effect. Choice C fails because 3.00 V places $R_v = 10\\text{ k}\\Omega$ in divider with $30\\text{ k}\\Omega$ ($12 \\times 10/40$) without paralleling it with the lower $30\\text{ k}\\Omega$ resistor. Choice D fails because 4.00 V uses $R_v = 30\\text{ k}\\Omega$ instead of $10\\text{ k}\\Omega$.",
      "calculatorTip": "Either parallel $R_v$ with the measured resistor first, or use Thevenin: $V_{\\text{meas}} = V_{\\text{th}} \\frac{R_v}{R_{\\text{th}} + R_v}$.",
      "trap": "Do not forget that the other $30\\text{ k}\\Omega$ resistor is in **parallel** with the measured resistor in the Thevenin equivalent ($R_{\\text{th}} = 15\\text{ k}\\Omega$, not $30\\text{ k}\\Omega$).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Instrumentation & Measurement"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "loading error",
        "Thevenin equivalent"
      ],
      "variantGroupId": "vg-ic-inst-16"
    },
    {
      "id": "w2ee2-058",
      "number": 58,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Closed-Loop Sensitivity",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "What is the primary benefit of applying **negative feedback** around a high-gain forward plant $G(s)$ with feedback sensor $H(s)$?",
      "choices": [
        "It increases the overall forward gain by a factor of $1 + G(s)H(s)$",
        "It eliminates the need for any feedback sensor calibration",
        "It guarantees absolute stability for any plant regardless of phase lag",
        "It dramatically reduces closed-loop sensitivity to parameter variations in $G(s)$ and rejects plant disturbances"
      ],
      "answerIndex": 3,
      "solution": "Closed-loop sensitivity to forward-path gain $G$ is $S_G^T = \\frac{1}{1 + GH}$. When $|GH| \\gg 1$, plant drift in $G$ is attenuated by $1 + GH$, and $T(s) \\approx 1/H(s)$. Therefore, **Choice D** is correct. Choice A fails because negative feedback **reduces** overall gain by $1 + GH$ in exchange for stability, bandwidth, and robustness. Choice B fails because because $T \\approx 1/H$, the system is **directly** sensitive to sensor $H(s)$ calibration errors. Choice C fails because excessive negative feedback gain in high-order systems can actually cause **instability** (oscillation).",
      "calculatorTip": "Negative feedback trades excess gain for **low sensitivity to $G$** ($S_G^T = \\frac{1}{1+GH}$) and wider bandwidth—but keep $H(s)$ accurate!",
      "trap": "Closed-loop accuracy relies heavily on **sensor $H(s)$ accuracy**, because $S_H^T \\approx -1$ when $|GH| \\gg 1$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "negative feedback",
        "sensitivity"
      ],
      "variantGroupId": "vg-ic-ctrl-01"
    },
    {
      "id": "w2ee2-059",
      "number": 59,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "System Type & Steady-State Error",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A unity-feedback control system has an open-loop transfer function $G(s) = \\frac{20(s+3)}{s^2(s+5)(s+8)}$. What is its **steady-state error** to a unit **step** input and a unit **ramp** input (assuming closed-loop stability)?",
      "choices": [
        "Finite nonzero error to unit step, infinite error to unit ramp",
        "Infinite error to both unit step and unit ramp",
        "Zero error to unit step, finite nonzero error to unit ramp",
        "Zero error to both unit step and unit ramp inputs"
      ],
      "answerIndex": 3,
      "solution": "The factor $s^2$ at the origin makes this a **Type 2** system (two pure integrators). Type 2 systems have $K_p = \\infty$ and $K_v = \\infty$, yielding $e_{\\text{ss,step}} = 0$ and $e_{\\text{ss,ramp}} = 0$ (and finite error only to a parabolic input). Therefore, **Choice D** is correct. Choice A fails because finite step error with infinite ramp error describes a **Type 0** system (no poles at the origin). Choice B fails because infinite error for both step and ramp does not occur for a stable Type 2 system. Choice C fails because zero step error with finite ramp error describes a **Type 1** system (single $1/s$ pole).",
      "calculatorTip": "Count poles at $s = 0$ (Type $N$): **Type 0** tracks step with finite error; **Type 1** tracks step with 0 error & ramp with finite error; **Type 2** tracks both with 0 error.",
      "trap": "Steady-state error formulas ($1/(1+K_p)$, $1/K_v$, $1/K_a$) are valid **only** if the closed-loop system is stable!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "system type",
        "steady-state error"
      ],
      "variantGroupId": "vg-ic-ctrl-02"
    },
    {
      "id": "w2ee2-060",
      "number": 60,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "PID Controller Actions",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "In a PID controller, which single control action is specifically added to **eliminate steady-state offset** for a constant setpoint, and what potential side effect does it introduce?",
      "choices": [
        "Derivative (D) action eliminates steady-state error, but amplifies low-frequency drift",
        "Proportional (P) action eliminates steady-state error completely at any finite gain",
        "Integral (I) action eliminates steady-state error, but adds phase lag that can increase overshoot and reduce stability margin",
        "Integral (I) action eliminates steady-state error while speeding up rise time without phase lag"
      ],
      "answerIndex": 2,
      "solution": "Integral action ($K_i / s$) adds a pole at the origin, raising the system Type by 1 to drive steady-state step error to zero—at the cost of $-90^\\circ$ phase lag, which reduces phase margin and can cause windup/overshoot. Therefore, **Choice C** is correct. Choice A fails because derivative action responds to rate of change ($s K_d$), so its output is zero on a constant steady-state error. Choice B fails because proportional control alone always leaves a finite steady-state offset on a Type 0 plant. Choice D fails because integral action adds $-90^\\circ$ phase **lag**, never zero phase lag.",
      "calculatorTip": "PID roles: **P** = speed/gain; **I** = zero steady-state error (adds lag); **D** = damping/anticipatory (adds lead, amplifies high-frequency noise).",
      "trap": "Never use pure **D** action without low-pass filtering on noisy sensor signals—differentiation amplifies high-frequency noise.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "PID control",
        "integral action"
      ],
      "variantGroupId": "vg-ic-ctrl-03"
    },
    {
      "id": "w2ee2-061",
      "number": 61,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Damping & Pole Locations",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "In the $s$-plane, what happens to the step response of a second-order system if its complex-conjugate poles move radially outward along a **constant damping-ratio ray** (fixed angle $\\theta$ from the negative real axis)?",
      "choices": [
        "Natural frequency $\\omega_n$ stays constant while damped frequency drops to zero",
        "Both percent overshoot and settling time double",
        "Percent overshoot increases while settling time stays constant",
        "Percent overshoot stays constant while settling time becomes shorter"
      ],
      "answerIndex": 3,
      "solution": "A constant ray angle $\\theta$ fixes $\\zeta = \\cos\\theta$, so $\\%\\text{OS} = 100 e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}$ remains **constant**. Moving radially outward increases $|\\sigma| = \\zeta\\omega_n$, which shortens settling time $T_s \\approx 4/(\\zeta\\omega_n)$. Therefore, **Choice D** is correct. Choice A fails because radial distance from the origin **is** $\\omega_n$, so moving outward increases $\\omega_n$ and $\\omega_d$. Choice B fails because moving farther into the left-half plane speeds up decay, reducing $T_s$ rather than doubling it. Choice C fails because percent overshoot depends strictly on $\\zeta$ (ray angle), not radial distance $\\omega_n$.",
      "calculatorTip": "s-plane geometry: **Ray angle** = $\\zeta$ (\\%OS); **Vertical line** ($-\\sigma$) = $T_s$; **Horizontal line** ($\\omega_d$) = $T_p$; **Circle** = $\\omega_n$.",
      "trap": "To speed up a system ($\\downarrow T_s$) **without** changing its overshoot, move poles **left** along a constant-$\\zeta$ ray.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "s-plane poles",
        "second-order response"
      ],
      "variantGroupId": "vg-ic-ctrl-04"
    },
    {
      "id": "w2ee2-062",
      "number": 62,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Routh-Hurwitz Sign Changes",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "When constructing a Routh array for a closed-loop characteristic polynomial, what does the number of **sign changes in the first column** tell you?",
      "choices": [
        "The number of roots located strictly on the $j\\omega$-axis",
        "The exact number of closed-loop poles located in the open right-half $s$-plane (unstable poles)",
        "The system Type number for steady-state ramp error",
        "The number of open-loop zeros on the negative real axis"
      ],
      "answerIndex": 1,
      "solution": "By the Routh-Hurwitz criterion, the number of sign changes in the first column equals the exact number of roots with positive real parts (right-half $s$-plane poles). A system is stable iff all first-column entries are strictly positive (or all strictly negative). Therefore, **Choice B** is correct. Choice A fails because roots on the $j\\omega$-axis appear as an **all-zero row**, handled via the auxiliary polynomial, not as sign changes. Choice C fails because system Type is the number of open-loop poles at $s = 0$, not Routh sign changes. Choice D fails because routh-Hurwitz analyzes the closed-loop characteristic denominator $1 + GH = 0$, not open-loop zeros.",
      "calculatorTip": "First column sign changes = **RHP poles**. All-zero row = **symmetric roots** (often $j\\omega$-axis marginal stability).",
      "trap": "If a single zero appears in the first column (with nonzero entries in that row), replace it with $+\\epsilon$ and take the limit $\\epsilon \\to 0^+$ rather than stopping.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Routh-Hurwitz",
        "stability"
      ],
      "variantGroupId": "vg-ic-ctrl-05"
    },
    {
      "id": "w2ee2-063",
      "number": 63,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Bode Gain & Phase Margin",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "On a Bode plot of a minimum-phase open-loop transfer function $G(j\\omega)H(j\\omega)$, how are **phase margin (PM)** and **gain margin (GM)** defined for a stable closed-loop system?",
      "choices": [
        "Both PM and GM must be negative decibels and negative degrees for stability",
        "PM is $\\angle GH$ at $\\omega = 0$; GM is the DC gain in decibels",
        "PM is $180^\\circ + \\angle GH$ at the $0\\text{ dB}$ gain crossover; GM is $-20\\log_{10}|GH|$ at the $-180^\\circ$ phase crossover",
        "PM is $180^\\circ + \\angle GH$ at the $-180^\\circ$ crossover; GM is $|GH|$ at $0\\text{ dB}$"
      ],
      "answerIndex": 2,
      "solution": "Gain crossover $\\omega_{\\text{gc}}$ is where $|GH| = 1$ ($0\\text{ dB}$), and $\\text{PM} = 180^\\circ + \\angle GH(j\\omega_{\\text{gc}})$. Phase crossover $\\omega_{\\text{pc}}$ is where $\\angle GH = -180^\\circ$, and $\\text{GM}_{\\text{dB}} = 0 - |GH(j\\omega_{\\text{pc}})|_{\\text{dB}}$. Both must be positive for minimum-phase stability. Therefore, **Choice C** is correct. Choice A fails because negative GM (dB) or negative PM means the Nyquist plot encircles $-1$, indicating **instability**. Choice B fails because DC values at $\\omega = 0$ determine steady-state error, not frequency-domain stability margins. Choice D fails because evaluating PM at $-180^\\circ$ would always give $0^\\circ$, and $|GH|$ at $0\\text{ dB}$ is always $1$.",
      "calculatorTip": "Cross-pair rule: **Phase** margin is read at **Gain** crossover ($0\\text{ dB}$); **Gain** margin is read at **Phase** crossover ($-180^\\circ$).",
      "trap": "A system with positive GM and PM is stable only if the open-loop system is minimum-phase (otherwise use the full Nyquist criterion).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Bode plot",
        "phase margin"
      ],
      "variantGroupId": "vg-ic-ctrl-06"
    },
    {
      "id": "w2ee2-064",
      "number": 64,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Lead vs Lag Compensator",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "When a control designer needs to **speed up transient response** and **increase phase margin** without degrading high-frequency noise immunity excessively, which compensator is chosen?",
      "choices": [
        "Pure integrator placed in series with the feedback sensor",
        "Phase-lead compensator (zero closer to the origin than the pole)",
        "Phase-lag compensator (pole closer to the origin than the zero)",
        "Positive-feedback gain block"
      ],
      "answerIndex": 1,
      "solution": "A **lead compensator** $C(s) = K\\frac{s + z}{s + p}$ with $z < p$ contributes positive phase angle (phase lead) around the crossover frequency, raising phase margin, pushing closed-loop poles left, and increasing bandwidth/speed. Therefore, **Choice B** is correct. Choice A fails because adding an integrator adds $-90^\\circ$ phase lag, reducing phase margin. Choice C fails because a **lag** compensator ($p < z$) improves **steady-state error** at low frequency while attenuating high frequencies, slightly slowing response. Choice D fails because positive feedback usually destabilizes typical plants.",
      "calculatorTip": "**Lead** ($z < p$, PD-like) = faster transient + higher PM; **Lag** ($p < z$, PI-like) = better steady-state accuracy.",
      "trap": "Remember alphabetical/pole-zero order: in L**ea**d, the z**e**ro is closer to $0$ ($z < p$); in L**a**g, the pole is closer to $0$ ($p < z$).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "lead compensator",
        "lag compensator"
      ],
      "variantGroupId": "vg-ic-ctrl-07"
    },
    {
      "id": "w2ee2-065",
      "number": 65,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Root Locus Real-Axis Rule",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "For a standard negative-feedback root locus ($1 + K G(s)H(s) = 0,\\; K > 0$), which segments of the **real axis** belong to the root locus?",
      "choices": [
        "Only segments located between two adjacent open-loop zeros",
        "Segments to the left of an odd total number of real open-loop poles and zeros",
        "All segments of the negative real axis regardless of pole/zero count",
        "Segments to the left of an even total number of real open-loop poles and zeros"
      ],
      "answerIndex": 1,
      "solution": "A point on the real axis satisfies the $180^\\circ$ angle condition for $K > 0$ if and only if the total count of finite real open-loop poles and zeros to its **right** is **odd** (complex-conjugate pairs contribute $0^\\circ$ net angle on the real axis). Therefore, **Choice B** is correct. Choice A fails because a segment between two zeros may or may not be on the locus depending on how many poles lie to the right. Choice C fails because segments with an even count to the right are never on the $K > 0$ locus. Choice D fails because segments with an even number of poles/zeros to the right have $0^\\circ$ net angle (belonging to the $0^\\circ$ complementary root locus for $K < 0$).",
      "calculatorTip": "Stand on a real-axis test point and look **right**: **Odd** count of real poles + zeros = **ON** the root locus ($K > 0$).",
      "trap": "Complex-conjugate poles/zeros cancel each other's angle on the real axis—ignore them when counting real-axis segments.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "root locus",
        "real-axis segments"
      ],
      "variantGroupId": "vg-ic-ctrl-08"
    },
    {
      "id": "w2ee2-066",
      "number": 66,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Nyquist Stability Criterion",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "An open-loop transfer function $G(s)H(s)$ has **$P = 1$ pole in the right-half $s$-plane**. If the Nyquist plot of $G(j\\omega)H(j\\omega)$ encircles the $-1 + j0$ point **once counterclockwise** ($N = -1$), what is the stability of the closed-loop system?",
      "choices": [
        "Closed-loop unstable with $Z = 1$ RHP closed-loop pole",
        "Closed-loop unstable with $Z = 2$ RHP closed-loop poles",
        "Marginally stable with poles on the $j\\omega$-axis",
        "Closed-loop stable ($Z = N + P = 0$ RHP closed-loop poles)"
      ],
      "answerIndex": 3,
      "solution": "By the Nyquist criterion $Z = N + P$ (with $N$ counting **clockwise** encirclements of $-1+j0$), one counterclockwise encirclement gives $N = -1$. With $P = 1$, $Z = -1 + 1 = 0$ RHP closed-loop poles, so the closed-loop system is **stable**. Therefore, **Choice D** is correct. Choice A fails because z = 1 occurs if there are zero encirclements ($N = 0 \\implies Z = 0 + 1 = 1$). Choice B fails because z = 2 occurs if the encirclement is **clockwise** ($N = +1 \\implies Z = 1 + 1 = 2$). Choice C fails because encircling $-1+j0$ does not put poles on the $j\\omega$-axis; passing **through** $-1+j0$ does.",
      "calculatorTip": "Nyquist formula: **$Z = N + P$** (clockwise $N > 0$, counterclockwise $N < 0$). Stable iff **$Z = 0$**.",
      "trap": "Always check sign convention: in $Z = N + P$, **clockwise** encirclements of $-1$ are positive.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Nyquist criterion",
        "encirclements"
      ],
      "variantGroupId": "vg-ic-ctrl-09"
    },
    {
      "id": "w2ee2-067",
      "number": 67,
      "subtopic": "Feedback Control Systems",
      "category": "Concept/Twist",
      "twistType": "Sampling & Aliasing",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "In a digital control loop, a $40\\text{ Hz}$ mechanical vibration rides on a sensor signal sampled at $f_s = 60\\text{ Hz}$ without an anti-aliasing filter. At what apparent frequency does the vibration appear in the sampled controller data?",
      "choices": [
        "20 Hz (aliased foldback)",
        "0 Hz (DC offset)",
        "100 Hz (sum frequency)",
        "40 Hz (unaltered)"
      ],
      "answerIndex": 0,
      "solution": "By the Nyquist-Shannon sampling theorem, $f_{\\text{Nyq}} = f_s/2 = 30\\text{ Hz}$. Because $40\\text{ Hz} > 30\\text{ Hz}$, it folds back into the baseband at $|f_s - f| = |60 - 40| = 20\\text{ Hz}$. Therefore, **Choice A** is correct. Choice B fails because 0 Hz alias occurs only when $f$ is an exact integer multiple of $f_s = 60\\text{ Hz}$. Choice C fails because 100 Hz is $f_s + f$, which lies outside the $0\\text{–}30\\text{ Hz}$ Nyquist baseband. Choice D fails because only frequencies below $f_s/2 = 30\\text{ Hz}$ appear unaltered.",
      "calculatorTip": "Aliased frequency: $f_{\\text{alias}} = |f - k f_s|$ folded into $[0, f_s/2]$.",
      "trap": "Always place an **analog** low-pass anti-aliasing filter **before** the ADC—digital filtering after sampling cannot remove an alias.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Nyquist sampling",
        "aliasing"
      ],
      "variantGroupId": "vg-ic-ctrl-10"
    },
    {
      "id": "w2ee2-068",
      "number": 68,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Second-Order Overshoot",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A unity-feedback system has open-loop transfer function $G(s) = \\frac{25}{s(s + 6)}$. What are its closed-loop damping ratio $\\zeta$ and percent overshoot ($\\%\\text{OS}$) to a unit step input?",
      "choices": [
        "$\\zeta = 0.60$, $\\%\\text{OS} = 16.3\\%$",
        "$\\zeta = 0.30$, $\\%\\text{OS} = 37.2\\%$",
        "$\\zeta = 0.60$, $\\%\\text{OS} = 9.48\\%$",
        "$\\zeta = 0.80$, $\\%\\text{OS} = 1.52\\%$"
      ],
      "answerIndex": 2,
      "solution": "The closed-loop characteristic equation is $s^2 + 6s + 25 = 0$, so $\\omega_n = \\sqrt{25} = 5\\text{ rad/s}$ and $2\\zeta\\omega_n = 6 \\implies \\zeta = 6/(2\\cdot 5) = 0.60$. Percent overshoot is $\\%\\text{OS} = 100\\exp\\!\\left(-\\frac{\\pi(0.60)}{\\sqrt{1 - 0.60^2}}\\right) = 9.48\\%$. Therefore, **Choice C** is correct. Choice A fails because 16.3% corresponds to $\\zeta = 0.50$, not $\\zeta = 0.60$. Choice B fails because 0.30 forgets the factor of 2 in $2\\zeta\\omega_n = 6$ or uses $\\omega_n = 10$. Choice D fails because 0.80 confuses $\\sqrt{1 - \\zeta^2} = 0.80$ with $\\zeta$.",
      "calculatorTip": "Form $s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0$ first, then $\\%\\text{OS} = 100 e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}$.",
      "trap": "Remember to close the loop ($\\frac{G}{1+G}$) before reading $\\omega_n$ and $\\zeta$—do not read them from $G(s)$ directly!",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "percent overshoot",
        "damping ratio"
      ],
      "variantGroupId": "vg-ic-ctrl-11"
    },
    {
      "id": "w2ee2-069",
      "number": 69,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Settling & Peak Time",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A second-order control system has closed-loop poles at $s = -2 \\pm j4$. Using the $2\\%$ criterion, what are its settling time $T_s$ and peak time $T_p$?",
      "choices": [
        "$T_s = 2.00\\text{ s}$, $T_p = 0.393\\text{ s}$",
        "$T_s = 2.00\\text{ s}$, $T_p = 0.785\\text{ s}$",
        "$T_s = 1.50\\text{ s}$, $T_p = 1.571\\text{ s}$",
        "$T_s = 1.00\\text{ s}$, $T_p = 0.785\\text{ s}$"
      ],
      "answerIndex": 1,
      "solution": "From $s = -\\sigma \\pm j\\omega_d = -2 \\pm j4$, we have $\\sigma = 2$ and $\\omega_d = 4\\text{ rad/s}$. Thus $T_s(2\\%) = \\frac{4}{\\sigma} = \\frac{4}{2} = 2.00\\text{ s}$ and $T_p = \\frac{\\pi}{\\omega_d} = \\frac{\\pi}{4} = 0.785\\text{ s}$. Therefore, **Choice B** is correct. Choice A fails because 0.393 s divides $\\pi$ by $2\\omega_d$ instead of $\\omega_d$. Choice C fails because 1.50 s uses the 5% settling formula ($3/\\sigma$) while 1.571 s divides $\\pi$ by $\\sigma = 2$ instead of $\\omega_d = 4$. Choice D fails because 1.00 s divides $2$ by $\\sigma$ instead of $4$ by $\\sigma$.",
      "calculatorTip": "Read directly from poles $-\\sigma \\pm j\\omega_d$: **$T_s(2\\%) = 4/\\sigma$**, **$T_p = \\pi/\\omega_d$**.",
      "trap": "Always check whether the question specifies the **$2\\%$** ($4/\\sigma$) or **$5\\%$** ($3/\\sigma$) settling criterion.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "settling time",
        "peak time"
      ],
      "variantGroupId": "vg-ic-ctrl-12"
    },
    {
      "id": "w2ee2-070",
      "number": 70,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Routh-Hurwitz Gain Limit",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A unity-feedback system has $G(s) = \\frac{K}{(s+1)(s+2)(s+3)}$. Using Routh-Hurwitz, what is the maximum positive gain $K_{\\max}$ for stability, and at what frequency $\\omega$ does it oscillate at $K = K_{\\max}$?",
      "choices": [
        "$K_{\\max} = 60$, $\\omega = 3.32\\text{ rad/s}$",
        "$K_{\\max} = 30$, $\\omega = 6.00\\text{ rad/s}$",
        "$K_{\\max} = 60$, $\\omega = 2.45\\text{ rad/s}$",
        "$K_{\\max} = 66$, $\\omega = 3.32\\text{ rad/s}$"
      ],
      "answerIndex": 0,
      "solution": "Expanding $(s+1)(s+2)(s+3) + K = s^3 + 6s^2 + 11s + (6 + K) = 0$. The $s^1$ Routh row entry is $\\frac{6(11) - 1(6 + K)}{6} = \\frac{60 - K}{6} > 0 \\implies K_{\\max} = 60$. At $K = 60$, the auxiliary $s^2$ equation is $6s^2 + 66 = 0 \\implies s = \\pm j\\sqrt{11} = \\pm j3.317\\text{ rad/s}$. Therefore, **Choice A** is correct. Choice B fails because 30 halves the true gain limit of 60. Choice C fails because 2.45 rad/s takes $\\sqrt{6}$ instead of $\\sqrt{66/6} = \\sqrt{11}$. Choice D fails because 66 forgets to subtract the constant term $6$ from $6 \\times 11 = 66$.",
      "calculatorTip": "For $s^3 + a_2 s^2 + a_1 s + a_0 = 0$: stable iff all $a_i > 0$ and **$a_2 a_1 > a_0$**, with $\\omega_{\\text{osc}} = \\sqrt{a_1}$.",
      "trap": "The constant term is $6 + K$, not $K$ alone—so $6(11) > 6 + K$ gives $K < 60$, not $66$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Routh-Hurwitz",
        "marginal stability"
      ],
      "variantGroupId": "vg-ic-ctrl-13"
    },
    {
      "id": "w2ee2-071",
      "number": 71,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Velocity Error Constant",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A stable unity-feedback system has $G(s) = \\frac{40(s + 2)}{s(s + 4)(s + 5)}$. What is its steady-state error to a ramp input $r(t) = 2t\\,u(t)$?",
      "choices": [
        "0.25",
        "0.00",
        "0.50",
        "4.00"
      ],
      "answerIndex": 2,
      "solution": "Velocity error constant is $K_v = \\lim_{s \\to 0} s G(s) = \\frac{40(2)}{(4)(5)} = 4.0\\text{ s}^{-1}$. For a ramp of slope $A = 2$, $e_{\\text{ss}} = \\frac{A}{K_v} = \\frac{2}{4.0} = 0.50$. Therefore, **Choice C** is correct. Choice A fails because 0.25 assumes a unit ramp ($A = 1$) instead of $r(t) = 2t$. Choice B fails because 0.00 would require a Type 2 system ($s^2$ at the origin), whereas this system is Type 1. Choice D fails because 4.00 is the velocity constant $K_v$ itself rather than $A / K_v$.",
      "calculatorTip": "Scale by the input amplitude $A$: for $r(t) = A t$, $e_{\\text{ss}} = A / K_v$.",
      "trap": "Do not forget the ramp slope $A = 2$ in the numerator of $e_{\\text{ss}} = A/K_v$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "velocity constant",
        "ramp error"
      ],
      "variantGroupId": "vg-ic-ctrl-14"
    },
    {
      "id": "w2ee2-072",
      "number": 72,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Root Locus Asymptotes",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "For $G(s)H(s) = \\frac{K(s + 1)}{s(s + 3)(s + 5)(s + 7)}$, what are the **asymptote angles** and **real-axis centroid $\\sigma_a$** of the root locus as $K \\to \\infty$?",
      "choices": [
        "$\\pm 60^\\circ, 180^\\circ$ centered at $\\sigma_a = -4.67$",
        "$\\pm 60^\\circ, 180^\\circ$ centered at $\\sigma_a = -5.33$",
        "$\\pm 45^\\circ, \\pm 135^\\circ$ centered at $\\sigma_a = -4.67$",
        "$\\pm 90^\\circ$ centered at $\\sigma_a = -3.50$"
      ],
      "answerIndex": 0,
      "solution": "There are $n = 4$ poles ($0, -3, -5, -7$) and $m = 1$ zero ($-1$), leaving $n - m = 3$ asymptotes at $\\frac{(2k+1)180^\\circ}{3} = \\pm 60^\\circ, 180^\\circ$. The centroid is $\\sigma_a = \\frac{\\sum p_i - \\sum z_j}{n - m} = \\frac{(0 - 3 - 5 - 7) - (-1)}{3} = -\\frac{14}{3} = -4.67$. Therefore, **Choice A** is correct. Choice B fails because -5.33 adds $-1$ instead of subtracting $-1$ in the numerator: $(-15 - 1)/3 = -5.33$. Choice C fails because ±45°, ±135° corresponds to $n - m = 4$ asymptotes instead of $3$. Choice D fails because ±90° corresponds to $n - m = 2$ asymptotes instead of $3$.",
      "calculatorTip": "Centroid formula: $\\sigma_a = \\frac{\\sum \\text{poles} - \\sum \\text{zeros}}{n - m}$; watch the double negative on $-(-1) = +1$!",
      "trap": "Remember to **subtract** the zero locations from the pole locations—missing the minus sign on $-1$ flips $-14/3$ to $-16/3$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "root locus",
        "asymptotes"
      ],
      "variantGroupId": "vg-ic-ctrl-15"
    },
    {
      "id": "w2ee2-073",
      "number": 73,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Block Diagram Reduction",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "In a negative-feedback loop, a gain block $G_1 = 4$ feeds two parallel summing blocks $G_2 = 3$ and $G_3 = 2$ (both positive). The combined output is fed back through $H = 0.25$ to a negative summing junction at the input. What is the overall closed-loop gain $C/R$?",
      "choices": [
        "0.95",
        "3.33",
        "2.86",
        "4.00"
      ],
      "answerIndex": 1,
      "solution": "The parallel branches sum to $G_2 + G_3 = 3 + 2 = 5$, so total forward gain is $G = 4 \\times 5 = 20$. With negative feedback $H = 0.25$, $T = \\frac{G}{1 + GH} = \\frac{20}{1 + 20(0.25)} = \\frac{20}{6} = 3.33$. Therefore, **Choice B** is correct. Choice A fails because 0.95 assumes unity feedback $H = 1$ ($20/21$). Choice C fails because 2.86 multiplies $G_2$ and $G_3$ ($4 \\times 6 = 24$, $24/(1+6)=3.43$) or uses $G=12$. Choice D fails because 4.00 omits the $+1$ in the denominator ($20 / (20 \\cdot 0.25)$).",
      "calculatorTip": "Parallel blocks **add** ($G_2 + G_3$), cascade blocks **multiply**, and negative feedback uses $G / (1 + GH)$.",
      "trap": "Always confirm whether the feedback summing junction is **negative** ($1 + GH$) or **positive** ($1 - GH$).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "block diagram",
        "closed-loop gain"
      ],
      "variantGroupId": "vg-ic-ctrl-16"
    },
    {
      "id": "w2ee2-074",
      "number": 74,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "Phase Margin Calculation",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A unity-feedback system has $G(s) = \\frac{20}{s(s + 3)}$. Given that its gain crossover frequency is $\\omega_{\\text{gc}} = 4.0\\text{ rad/s}$ (where $|G(j4)| = 1$), what is the **phase margin**?",
      "choices": [
        "$143.1^\\circ$",
        "$126.9^\\circ$",
        "$36.9^\\circ$",
        "$53.1^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "At $\\omega = 4.0\\text{ rad/s}$, $\\angle G(j4) = -90^\\circ - \\arctan(4/3) = -90^\\circ - 53.13^\\circ = -143.13^\\circ$. Thus $\\text{PM} = 180^\\circ + (-143.13^\\circ) = 36.87^\\circ \\approx 36.9^\\circ$. Therefore, **Choice C** is correct. Choice A fails because 143.1° is the magnitude of the phase angle itself rather than $180^\\circ - |\\angle G|$. Choice B fails because 126.9° computes $180^\\circ - 53.1^\\circ$, omitting the $-90^\\circ$ integrator phase. Choice D fails because 53.1° is $\\arctan(4/3)$, forgetting the $-90^\\circ$ phase from the integrator pole $1/s$.",
      "calculatorTip": "At $\\omega_{\\text{gc}}$: $\\text{PM} = 180^\\circ + \\angle G(j\\omega_{\\text{gc}}) = 90^\\circ - \\arctan(\\omega_{\\text{gc}}/3)$.",
      "trap": "Do not forget the $-90^\\circ$ phase lag contributed by every $1/s$ integrator at all frequencies.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "phase margin",
        "Bode plot"
      ],
      "variantGroupId": "vg-ic-ctrl-17"
    },
    {
      "id": "w2ee2-075",
      "number": 75,
      "subtopic": "Feedback Control Systems",
      "category": "Computation",
      "twistType": "First-Order Step Response",
      "sourceTag": "PRC Topic H — Feedback Control",
      "prompt": "A thermal process is modeled by $G(s) = \\frac{5}{2s + 1}$. If a step input of magnitude $3.0$ is applied at $t = 0$ (starting from zero initial state), what is the output $y(t)$ at $t = 2.0\\text{ s}$?",
      "choices": [
        "15.00",
        "5.52",
        "3.16",
        "9.48"
      ],
      "answerIndex": 3,
      "solution": "The DC gain is $K = 5$ and the time constant is $\\tau = 2.0\\text{ s}$. Steady-state output is $y_{\\text{ss}} = K \\cdot A = 5(3.0) = 15.0$. At $t = \\tau = 2.0\\text{ s}$, $y(2) = 15.0(1 - e^{-1}) = 15.0(0.6321) = 9.48$. Therefore, **Choice D** is correct. Choice A fails because 15.00 is the final steady-state value at $t \\to \\infty$, not at $t = \\tau$. Choice B fails because 5.52 computes $15.0 \\cdot e^{-1}$, which is the remaining error rather than the rising step response. Choice C fails because 3.16 omits the step amplitude $A = 3.0$ ($5 \\times 0.6321 = 3.16$).",
      "calculatorTip": "At $t = \\tau$, a first-order step response always reaches **$63.2\\%$** of its final change ($1 - e^{-1} = 0.6321$).",
      "trap": "Identify $\\tau$ from $(\\tau s + 1)$ in the denominator—only when the constant term is $1$ is the coefficient of $s$ equal to $\\tau$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Feedback Control Systems"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "time constant",
        "first-order response"
      ],
      "variantGroupId": "vg-ic-ctrl-18"
    },
    {
      "id": "w2ee2-076",
      "number": 76,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Experimental vs Quasi-Experimental",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "What single design feature strictly distinguishes a **true experimental** engineering study from a **quasi-experimental** study?",
      "choices": [
        "Use of statistical hypothesis testing such as a $t$-test or ANOVA",
        "Random assignment of test units to treatment and control groups",
        "Presence of a pre-test measurement before applying the intervention",
        "Collection of quantitative numerical measurements rather than survey opinions"
      ],
      "answerIndex": 1,
      "solution": "Both true and quasi-experiments manipulate an independent variable and compare groups, but only a **true experiment** uses **random assignment** to ensure groups are probabilistically equivalent before treatment, minimizing selection bias. Therefore, **Choice B** is correct. Choice A fails because statistical tests like $t$-tests and ANOVA are used in both experimental and quasi-experimental designs. Choice C fails because pre-tests are common in quasi-experimental designs (such as non-equivalent control group designs). Choice D fails because quantitative data can be collected in descriptive, correlational, quasi-experimental, or true experimental studies.",
      "calculatorTip": "True experiment = **manipulation** + **control** + **random assignment**.",
      "trap": "Do not confuse **random sampling** (selecting from a population for external validity) with **random assignment** (splitting participants into groups for internal validity).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "experimental design",
        "random assignment"
      ],
      "variantGroupId": "vg-ic-res-01"
    },
    {
      "id": "w2ee2-077",
      "number": 77,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Sampling Techniques",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "A utility researcher wants to evaluate smart-meter accuracy across three distinct customer tiers (residential, commercial, industrial) by randomly drawing proportional samples from each tier. Which **probability sampling** method is this?",
      "choices": [
        "Cluster sampling",
        "Purposive (judgmental) sampling",
        "Convenience sampling",
        "Stratified random sampling"
      ],
      "answerIndex": 3,
      "solution": "**Stratified random sampling** divides the population into homogeneous non-overlapping strata (customer tiers) and draws random samples from **every** stratum, guaranteeing representation of all subgroups. Therefore, **Choice D** is correct. Choice A fails because cluster sampling randomly selects entire geographic groups/clusters and samples all units within only the chosen clusters. Choice B fails because purposive sampling is a non-probability method based on researcher judgment rather than random selection. Choice C fails because convenience sampling is a non-probability method picking whoever is easiest to reach.",
      "calculatorTip": "**Stratified** = divide into strata, sample from **all** of them; **Cluster** = divide into groups, sample **all units in a few** randomly chosen groups.",
      "trap": "Cluster sampling saves travel cost across regions; stratified sampling reduces sampling variance across known subgroups.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "stratified sampling",
        "probability sampling"
      ],
      "variantGroupId": "vg-ic-res-02"
    },
    {
      "id": "w2ee2-078",
      "number": 78,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Measurement Scales",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "Which level of measurement applies to **temperature in degrees Celsius ($^\\circ\\text{C}$)**, where differences are meaningful ($20^\\circ\\text{C} - 10^\\circ\\text{C} = 10^\\circ\\text{C}$) but $0^\\circ\\text{C}$ is an arbitrary reference rather than a true absence of thermal energy?",
      "choices": [
        "Interval scale",
        "Ordinal scale",
        "Ratio scale",
        "Nominal scale"
      ],
      "answerIndex": 0,
      "solution": "An **interval scale** has equal unit intervals and meaningful differences, but lacks a true absolute zero (so $40^\\circ\\text{C}$ is NOT twice as hot as $20^\\circ\\text{C}$). Kelvin (K), voltage, mass, and length are **ratio** scales because $0$ means total absence. Therefore, **Choice A** is correct. Choice B fails because ordinal scales only rank order without equal numerical spacing between ranks. Choice C fails because ratio scales require a true absolute zero (like Kelvin, resistance in $\\Omega$, or current in A). Choice D fails because nominal scales classify categories/labels without any numerical order.",
      "calculatorTip": "NOIR hierarchy: **Nominal** (labels) < **Ordinal** (ranks) < **Interval** (equal steps, arbitrary 0 like $^\\circ\\text{C}$) < **Ratio** (true 0, ratios valid like K, V, A).",
      "trap": "Never compute ratios (\"twice as much\") on Celsius or Fahrenheit temperatures—only on Kelvin or Rankine.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "measurement scales",
        "NOIR"
      ],
      "variantGroupId": "vg-ic-res-03"
    },
    {
      "id": "w2ee2-079",
      "number": 79,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Internal Validity Threats",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "During a plant energy-conservation trial, operators work more carefully simply because they know engineers are observing and logging their shift data. What threat to **internal/external validity** is this?",
      "choices": [
        "Instrumentation decay",
        "Maturation threat",
        "Hawthorne effect (reactivity)",
        "Statistical regression to the mean"
      ],
      "answerIndex": 2,
      "solution": "The **Hawthorne effect** occurs when human subjects alter their behavior because they are aware of being studied or observed, rather than because of the experimental treatment itself. Therefore, **Choice C** is correct. Choice A fails because instrumentation refers to changes in the calibration or scoring of the measuring tool over time. Choice B fails because maturation refers to natural biological or time-dependent changes (such as aging or fatigue) unrelated to observation. Choice D fails because regression to the mean occurs when extreme initial scores naturally move closer to the average on retesting.",
      "calculatorTip": "People changing behavior because they are **watched** = **Hawthorne effect**; extreme scores drifting back to average = **regression to the mean**.",
      "trap": "Blinding or unobtrusive automated logging helps prevent the Hawthorne effect in workplace studies.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Hawthorne effect",
        "validity"
      ],
      "variantGroupId": "vg-ic-res-04"
    },
    {
      "id": "w2ee2-080",
      "number": 80,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Reliability vs Validity",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "A questionnaire measuring engineering student burnout yields a Cronbach's alpha of $\\alpha = 0.91$, yet several items actually ask about math anxiety rather than burnout. How should this instrument be characterized?",
      "choices": [
        "Both high construct validity and high external validity",
        "High internal-consistency reliability, but poor construct validity",
        "Low reliability and low validity due to random measurement error",
        "High construct validity, but poor internal-consistency reliability"
      ],
      "answerIndex": 1,
      "solution": "Cronbach's $\\alpha = 0.91$ ($> 0.70$) indicates the items correlate tightly with each other (**high internal consistency/reliability**). However, measuring the wrong concept (math anxiety instead of burnout) is a **construct validity** failure. Therefore, **Choice B** is correct. Choice A fails because external validity concerns generalizability to other populations/settings, not whether items match the intended construct. Choice C fails because $\\alpha = 0.91$ indicates very low random error (high reliability), not low reliability. Choice D fails because high Cronbach's alpha demonstrates reliability, not validity; an instrument can be consistently off-target.",
      "calculatorTip": "Reliability = **consistency** (Cronbach's $\\alpha$, test-retest); Validity = **measuring what you claim** (content, construct, criterion).",
      "trap": "Reliability is **necessary** for validity, but **not sufficient**—a consistently wrong instrument is reliable yet invalid.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Cronbach alpha",
        "construct validity"
      ],
      "variantGroupId": "vg-ic-res-05"
    },
    {
      "id": "w2ee2-081",
      "number": 81,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Type I vs Type II Error",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "In quality-control hypothesis testing where $H_0$ states \"the transformer insulation meets specification,\" what does a **Type I error** ($\\alpha$) represent?",
      "choices": [
        "Misrecording a voltage reading during laboratory testing",
        "Using a sample size that is too large for the population",
        "Accepting a defective batch of transformers that actually fails specification (missed defect)",
        "Rejecting a good batch of transformers that actually meets specification (false alarm)"
      ],
      "answerIndex": 3,
      "solution": "A **Type I error** ($\\alpha$) is rejecting a true null hypothesis $H_0$—here, falsely condemning a compliant transformer batch (producer's risk / false positive). Therefore, **Choice D** is correct. Choice A fails because misrecording a value is a gross measurement error, not a Type I statistical decision error. Choice B fails because excessive sample size increases statistical power and reduces Type II error, rather than being an error type. Choice C fails because failing to reject a false $H_0$ (accepting a defective batch) is a **Type II error** ($\\beta$, consumer's risk).",
      "calculatorTip": "**Type I ($\\alpha$)** = false positive (reject true $H_0$); **Type II ($\\beta$)** = false negative (fail to reject false $H_0$). **Power** $= 1 - \\beta$.",
      "trap": "Lowering $\\alpha$ (e.g., from $0.05$ to $0.01$) **increases** $\\beta$ unless sample size $n$ is also increased.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Type I error",
        "hypothesis testing"
      ],
      "variantGroupId": "vg-ic-res-06"
    },
    {
      "id": "w2ee2-082",
      "number": 82,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Statistical Test Selection",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "An engineer compares the mean breaking strength of **four** different insulator resin formulations using independent random samples from each formulation (assuming normality and equal variances). Which parametric test should be used?",
      "choices": [
        "One-way Analysis of Variance (ANOVA)",
        "Paired-samples $t$-test",
        "Chi-square ($\\chi^2$) test of independence",
        "Pearson correlation coefficient $r$"
      ],
      "answerIndex": 0,
      "solution": "**One-way ANOVA** tests for differences among the means of **three or more** independent groups using an $F$-statistic while controlling family-wise Type I error. Therefore, **Choice A** is correct. Choice B fails because a paired $t$-test compares only two related/matched measurements, not four independent groups. Choice C fails because chi-square tests categorical frequency counts, not continuous numerical means. Choice D fails because pearson $r$ measures linear association between two continuous variables, not group mean differences.",
      "calculatorTip": "2 independent groups $\\to$ **independent $t$-test**; 2 paired $\\to$ **paired $t$-test**; $3+$ groups $\\to$ **ANOVA**; categorical counts $\\to$ **Chi-square**.",
      "trap": "Running multiple pairwise $t$-tests across 4 groups inflates Type I error; use ANOVA first, then post-hoc tests (e.g., Tukey).",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "ANOVA",
        "statistical test"
      ],
      "variantGroupId": "vg-ic-res-07"
    },
    {
      "id": "w2ee2-083",
      "number": 83,
      "subtopic": "Research Methods",
      "category": "Concept/Twist",
      "twistType": "Research Ethics & Data Integrity",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "An engineer runs 15 laboratory trials, quietly deletes the 3 trials that contradict the desired hypothesis without any documented equipment malfunction, and reports only the remaining 12 trials. How is this ethical violation classified?",
      "choices": [
        "Data falsification",
        "Self-plagiarism",
        "Informed consent violation",
        "Standard outlier trimming"
      ],
      "answerIndex": 0,
      "solution": "Intentionally omitting or altering valid data so the research record does not accurately reflect the findings is **falsification**, a severe breach of research integrity (alongside fabrication and plagiarism). Therefore, **Choice A** is correct. Choice B fails because self-plagiarism is reusing one's own previously published text or data as if it were new. Choice C fails because informed consent applies to human-subjects participation, not laboratory equipment trials. Choice D fails because legitimate outlier handling requires pre-specified statistical criteria or documented instrument faults—never deleting data simply because it disagrees with a hypothesis.",
      "calculatorTip": "FFP misconduct: **Fabrication** (making up data), **Falsification** (altering/omitting data), **Plagiarism** (stealing ideas/words).",
      "trap": "Never discard anomalous lab readings without a documented physical fault or pre-registered outlier rule.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "research ethics",
        "falsification"
      ],
      "variantGroupId": "vg-ic-res-08"
    },
    {
      "id": "w2ee2-084",
      "number": 84,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Slovin's Sample Size",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "Using Slovin's formula $n = \\frac{N}{1 + N e^2}$, what minimum sample size $n$ is required from a population of $N = 2{,}500$ electrical contractors at a $5\\%$ ($e = 0.05$) margin of error?",
      "choices": [
        "333",
        "400",
        "345",
        "125"
      ],
      "answerIndex": 2,
      "solution": "Substituting $N = 2{,}500$ and $e = 0.05$: $n = \\frac{2{,}500}{1 + 2{,}500(0.05)^2} = \\frac{2{,}500}{1 + 6.25} = \\frac{2{,}500}{7.25} = 344.83$, which rounds up to $345$. Therefore, **Choice C** is correct. Choice A fails because 333 rounds down or uses $N = 2{,}000$ instead of $2{,}500$. Choice B fails because 400 computes $1/e^2 = 1/0.0025$, ignoring the finite population $N$ correction. Choice D fails because 125 simply takes $5\\%$ of $2{,}500$ ($0.05 \\times 2{,}500$) instead of applying Slovin's formula.",
      "calculatorTip": "Slovin's formula: $n = \\frac{N}{1 + N e^2}$; always round **up** to the next whole integer.",
      "trap": "Do not forget to **square** the margin of error $e = 0.05$ ($e^2 = 0.0025$) before multiplying by $N$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "Slovin formula",
        "sample size"
      ],
      "variantGroupId": "vg-ic-res-09"
    },
    {
      "id": "w2ee2-085",
      "number": 85,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Sample Standard Deviation",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "Five replicate measurements of a relay pickup current yield $10, 12, 14, 16,$ and $18\\text{ A}$. What is the **sample standard deviation** $s$?",
      "choices": [
        "3.16 A",
        "2.83 A",
        "10.00 A",
        "2.40 A"
      ],
      "answerIndex": 0,
      "solution": "The sample mean is $\\bar{x} = 14\\text{ A}$. Sum of squared deviations is $(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 40$. Dividing by $n - 1 = 4$ gives sample variance $s^2 = 10$, so $s = \\sqrt{10} = 3.16\\text{ A}$. Therefore, **Choice A** is correct. Choice B fails because 2.83 A divides by $n = 5$ ($\\sqrt{40/5} = \\sqrt{8}$), which is the **population** standard deviation $\\sigma$, not sample $s$. Choice C fails because 10.00 A is the sample **variance** $s^2$, forgetting the square root. Choice D fails because 2.40 A is the mean absolute deviation ($12/5$), not the standard deviation.",
      "calculatorTip": "Sample standard deviation uses **$n - 1$** (Bessel's correction) in the denominator: $s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n - 1}}$.",
      "trap": "On calculator `STAT` mode, pick **`sx`** ($n-1$), not **`σx`** ($n$), when computing sample standard deviation.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "standard deviation",
        "Bessel correction"
      ],
      "variantGroupId": "vg-ic-res-10"
    },
    {
      "id": "w2ee2-086",
      "number": 86,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "95% Confidence Interval",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "A random sample of $n = 36$ insulators has a mean breakdown voltage of $\\bar{x} = 120.0\\text{ kV}$ and standard deviation $s = 18.0\\text{ kV}$. Using $z_{0.025} = 1.96$, what is the $95\\%$ confidence interval for the population mean?",
      "choices": [
        "$120.0 \\pm 35.28\\text{ kV}$ ($84.72\\text{ to }155.28\\text{ kV}$)",
        "$120.0 \\pm 3.00\\text{ kV}$ ($117.00\\text{ to }123.00\\text{ kV}$)",
        "$120.0 \\pm 0.98\\text{ kV}$ ($119.02\\text{ to }120.98\\text{ kV}$)",
        "$120.0 \\pm 5.88\\text{ kV}$ ($114.12\\text{ to }125.88\\text{ kV}$)"
      ],
      "answerIndex": 3,
      "solution": "Standard error is $\\text{SE} = s/\\sqrt{n} = 18.0/\\sqrt{36} = 3.00\\text{ kV}$. Margin of error is $\\text{ME} = z \\cdot \\text{SE} = 1.96(3.00) = 5.88\\text{ kV}$, giving $120.0 \\pm 5.88\\text{ kV}$. Therefore, **Choice D** is correct. Choice A fails because ±35.28 kV forgets to divide $s = 18.0$ by $\\sqrt{n} = 6$. Choice B fails because ±3.00 kV is only one standard error ($z = 1$) instead of $z = 1.96$. Choice C fails because ±0.98 kV divides $s$ by $n = 36$ instead of $\\sqrt{n} = 6$.",
      "calculatorTip": "Confidence interval: $\\bar{x} \\pm z \\frac{s}{\\sqrt{n}}$ (with $z = 1.96$ for 95%).",
      "trap": "Always divide $s$ by **$\\sqrt{n}$**, never by $n$, to get the standard error of the mean.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "confidence interval",
        "standard error"
      ],
      "variantGroupId": "vg-ic-res-11"
    },
    {
      "id": "w2ee2-087",
      "number": 87,
      "subtopic": "Research Methods",
      "category": "Computation",
      "twistType": "Chi-Square Statistic",
      "sourceTag": "PRC Topic H — Research Methods",
      "prompt": "A plant logs $90$ relay trips across three 8-hour shifts: $24$ on Shift 1, $30$ on Shift 2, and $36$ on Shift 3. Testing the null hypothesis of equal trip rates across shifts ($E = 30$ per shift), what is the chi-square statistic $\\chi^2$ and its degrees of freedom?",
      "choices": [
        "$\\chi^2 = 72.0$, $\\text{df} = 2$",
        "$\\chi^2 = 1.20$, $\\text{df} = 2$",
        "$\\chi^2 = 2.40$, $\\text{df} = 3$",
        "$\\chi^2 = 2.40$, $\\text{df} = 2$"
      ],
      "answerIndex": 3,
      "solution": "Using $\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i} = \\frac{(24-30)^2}{30} + \\frac{(30-30)^2}{30} + \\frac{(36-30)^2}{30} = \\frac{36}{30} + 0 + \\frac{36}{30} = 2.40$, with $\\text{df} = k - 1 = 3 - 1 = 2$. Therefore, **Choice D** is correct. Choice A fails because 72.0 omits dividing each $(O_i - E_i)^2$ term by $E_i = 30$. Choice B fails because 1.20 includes only one of the two nonzero $(O_i - E_i)^2/E_i$ terms. Choice C fails because df = 3 forgets to subtract 1 from the number of categories $k = 3$.",
      "calculatorTip": "Chi-square goodness-of-fit: $\\chi^2 = \\sum \\frac{(O - E)^2}{E}$ with $\\text{df} = k - 1$.",
      "trap": "Degrees of freedom for $k$ categories with fixed total $N$ is **$k - 1$**, not $k$.",
      "path": [
        "EE Professional Subjects",
        "Instrumentation, Feedback Control & Research Methods",
        "Research Methods"
      ],
      "prcTopic": "H. Instrumentation & Control, Feedback Control & Research Methods",
      "secondaryTags": [
        "chi-square",
        "degrees of freedom"
      ],
      "variantGroupId": "vg-ic-res-12"
    },
    {
      "id": "w2ee2-088",
      "number": 88,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Varactor Diode Tuning",
      "sourceTag": "April 2026 Lead & PRC Topic D — Electronics",
      "prompt": "Which semiconductor diode is operated in **reverse bias** so that its voltage-variable depletion capacitance tunes the resonant frequency of an AM radio receiver tank circuit?",
      "choices": [
        "Varactor (varicap) diode",
        "Tunnel (Esaki) diode",
        "Zener voltage-reference diode",
        "Schottky barrier diode"
      ],
      "answerIndex": 0,
      "solution": "A **varactor diode** exploits the reverse-biased PN junction depletion width $W \\propto \\sqrt{V_R}$, making junction capacitance $C_j = \\varepsilon A / W$ vary smoothly with reverse tuning voltage to shift $f_r = \\frac{1}{2\\pi\\sqrt{LC}}$. Therefore, **Choice A** is correct. Choice B fails because a tunnel diode uses heavy doping for negative differential resistance in microwave oscillators, not capacitive tuning. Choice C fails because a Zener diode is operated in reverse breakdown to clamp a constant DC voltage, not as a variable capacitor. Choice D fails because a Schottky diode is a metal-semiconductor fast-switching rectifier with low forward drop.",
      "calculatorTip": "Varactor = **var**iable re**actor** (capacitor) under **reverse** bias ($V_R \\uparrow \\implies W \\uparrow \\implies C_j \\downarrow \\implies f_r \\uparrow$).",
      "trap": "Increasing reverse bias on a varactor **widens** the depletion region and **decreases** capacitance, raising resonant frequency.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "varactor diode",
        "AM tuning"
      ],
      "variantGroupId": "vg-d-elec-01"
    },
    {
      "id": "w2ee2-089",
      "number": 89,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "BJT Operating Regions",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "In a silicon NPN bipolar junction transistor (BJT), what junction bias states correspond to the **active (linear amplification)** region?",
      "choices": [
        "Both base-emitter and base-collector junctions reverse-biased",
        "Both base-emitter and base-collector junctions forward-biased",
        "Base-emitter junction reverse-biased and base-collector junction forward-biased",
        "Base-emitter junction forward-biased and base-collector junction reverse-biased"
      ],
      "answerIndex": 3,
      "solution": "For linear amplification in the **forward-active** region, the emitter injects carriers across a forward-biased BE junction ($V_{BE} \\approx 0.7\\text{ V}$) and the collector sweeps them across a reverse-biased BC junction ($V_{CE} > V_{CE,\\text{sat}}$). Therefore, **Choice D** is correct. Choice A fails because both junctions reverse-biased puts the BJT into **cutoff** (open switch). Choice B fails because both junctions forward-biased puts the BJT into **saturation** (closed switch). Choice C fails because bE reverse-biased and BC forward-biased is the **reverse-active** mode with very low current gain.",
      "calculatorTip": "BJT regions: **Cutoff** (Rev/Rev), **Active** (Fwd/Rev), **Saturation** (Fwd/Fwd).",
      "trap": "Never use $I_C = \\beta I_B$ when the BJT is in **saturation**—in saturation, $I_C$ is set by the external collector circuit.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "BJT regions",
        "biasing"
      ],
      "variantGroupId": "vg-d-elec-02"
    },
    {
      "id": "w2ee2-090",
      "number": 90,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "MOSFET vs BJT Input",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "Why does an enhancement-mode **MOSFET** draw virtually zero steady-state DC gate current compared to a BJT base?",
      "choices": [
        "It operates exclusively on majority-carrier recombination inside the gate",
        "Its drain and source are shorted internally by the substrate",
        "Its gate-source junction is a reverse-biased PN junction with $0.7\\text{ V}$ barrier",
        "Gate is insulated from the channel by a thin $\\text{SiO}_2$ layer"
      ],
      "answerIndex": 3,
      "solution": "In a MOSFET, the gate sits atop an insulating $\\text{SiO}_2$ dielectric layer; an electric field across the oxide induces the conducting channel without DC carrier flow into the gate ($R_{\\text{in}} > 10^{12}\\,\\Omega$). Therefore, **Choice D** is correct. Choice A fails because no DC recombination current flows through the oxide insulator. Choice B fails because drain and source are separated by the channel unless an inversion layer is formed by $V_{GS} > V_{\\text{th}}$. Choice C fails because a reverse-biased PN junction gate describes a **JFET**, not an insulated-gate MOSFET.",
      "calculatorTip": "MOSFET = **voltage-controlled** via insulated $\\text{SiO}_2$ gate ($I_G \\approx 0$); BJT = **current-controlled** forward BE junction.",
      "trap": "Even though DC gate current is zero, high-speed switching MOSFETs require transient gate drive current to charge $C_{\\text{iss}}$.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "MOSFET",
        "input impedance"
      ],
      "variantGroupId": "vg-d-elec-03"
    },
    {
      "id": "w2ee2-091",
      "number": 91,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Op-Amp Barkhausen Criterion",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "For a sinusoidal RC or LC feedback oscillator to start and sustain steady-state oscillations at frequency $\\omega_0$, what must the **Barkhausen criterion** satisfy?",
      "choices": [
        "$|A\\beta| = 1$ and loop phase shift equals $0^\\circ$ (or $360^\\circ$)",
        "Loop gain magnitude $|A\\beta| = 0$ and loop phase shift equal to $180^\\circ$",
        "Loop gain magnitude $|A\\beta| < 1$ and loop phase shift equal to $90^\\circ$",
        "Open-loop gain $A = 1$ with negative feedback phase shift of $180^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "Sustained oscillation requires positive feedback at $\\omega_0$: the signal must return in phase ($0^\\circ$ or $360^\\circ$ total loop phase) with unity loop gain ($|A\\beta| = 1$; slightly $> 1$ at startup so noise grows into oscillation before limiting). Therefore, **Choice A** is correct. Choice B fails because zero loop gain cannot sustain any output signal. Choice C fails because loop gain $|A\\beta| < 1$ causes oscillations to decay exponentially to zero. Choice D fails because net $180^\\circ$ loop phase is negative feedback, which suppresses oscillation.",
      "calculatorTip": "Barkhausen criterion: **$|A\\beta| = 1$** and **$\\angle A\\beta = 0^\\circ \\pmod{360^\\circ}$**.",
      "trap": "In a Wien-bridge oscillator, the non-inverting amplifier has $0^\\circ$ phase shift, so the RC network must give $0^\\circ$ at $f_0 = \\frac{1}{2\\pi RC}$ with $A_v = 3$.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "Barkhausen criterion",
        "oscillators"
      ],
      "variantGroupId": "vg-d-elec-04"
    },
    {
      "id": "w2ee2-092",
      "number": 92,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Power Amplifier Classes",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "Why is a **Class B** push-pull audio amplifier modified into **Class AB** by adding a small diode/resistor quiescent bias?",
      "choices": [
        "To allow the transistors to conduct for the full $360^\\circ$ cycle like Class A",
        "To raise theoretical maximum efficiency from 78.5% to 100%",
        "To eliminate crossover distortion near the zero-crossing of the input waveform",
        "To convert the linear audio amplifier into a tuned RF Class C multiplier"
      ],
      "answerIndex": 2,
      "solution": "In pure Class B, each transistor remains OFF until $|v_{\\text{in}}|$ exceeds its $\\approx 0.7\\text{ V}$ $V_{BE}$ deadband, creating **crossover distortion** at zero crossings. Class AB biases both transistors slightly ON ($> 180^\\circ$ conduction) to remove that deadband. Therefore, **Choice C** is correct. Choice A fails because full $360^\\circ$ conduction defines Class A (max efficiency $25\\%$–$50\\%$). Choice B fails because class B max theoretical efficiency is $78.5\\%$ ($\\pi/4$); Class AB has slightly **lower** efficiency than pure Class B due to small idle bias current. Choice D fails because class C conducts for $< 180^\\circ$ and requires a resonant tank for RF, not audio.",
      "calculatorTip": "Class **A** = $360^\\circ$ (linear, low $\\eta$); **B** = $180^\\circ$ (crossover distortion); **AB** = slightly $>180^\\circ$ (no crossover); **C** = $<180^\\circ$ (tuned RF).",
      "trap": "Adding quiescent bias in Class AB trades a tiny bit of standby power to completely cure crossover distortion.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "Class AB",
        "crossover distortion"
      ],
      "variantGroupId": "vg-d-elec-05"
    },
    {
      "id": "w2ee2-093",
      "number": 93,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "AM vs FM Noise & Bandwidth",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "Why does **Frequency Modulation (FM)** offer markedly superior immunity to atmospheric and electrical impulse noise compared to **Amplitude Modulation (AM)**?",
      "choices": [
        "FM signals occupy less RF bandwidth than AM signals for the same audio",
        "Signal is in frequency, so a limiter clips off amplitude noise",
        "FM waves propagate strictly by skywave ionospheric reflection without attenuation",
        "FM transmitters radiate 100% of their power only in the carrier with zero sidebands"
      ],
      "answerIndex": 1,
      "solution": "Atmospheric and ignition noise adds primarily amplitude spikes to a received RF wave. Because an FM signal's message resides in frequency deviations, an **amplitude limiter** before the discriminator strips off amplitude noise without distorting the message. Therefore, **Choice B** is correct. Choice A fails because wideband FM actually requires **much wider** RF bandwidth (Carson's rule) than AM ($2 f_m$). Choice C fails because commercial FM (88–108 MHz) propagates by line-of-sight space wave, whereas AM (535–1605 kHz) uses ground/skywave. Choice D fails because FM information resides in its sidebands ($J_n(\\beta)$), not in an unmodulated carrier.",
      "calculatorTip": "FM advantage: **amplitude limiter** + **capture effect** + pre-emphasis/de-emphasis $\\implies$ high SNR at the cost of wider bandwidth.",
      "trap": "Do not confuse FM's noise immunity with narrow bandwidth—FM trades **extra bandwidth** for **higher SNR**.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "FM",
        "noise immunity"
      ],
      "variantGroupId": "vg-d-elec-06"
    },
    {
      "id": "w2ee2-094",
      "number": 94,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Quarter-Wave Matching",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "To match a $50\\,\\Omega$ coaxial feedline to a $200\\,\\Omega$ resonant antenna at a single operating frequency with zero reflection, what impedance and electrical length must a **quarter-wave ($\\lambda/4$) transformer** have?",
      "choices": [
        "$Z_0' = 250\\,\\Omega$ and length $\\lambda/4$",
        "$Z_0' = 100\\,\\Omega$ and length $\\lambda/4$",
        "$Z_0' = 100\\,\\Omega$ and length $\\lambda/2$",
        "$Z_0' = 125\\,\\Omega$ and length $\\lambda/2$"
      ],
      "answerIndex": 1,
      "solution": "A lossless $\\lambda/4$ transmission-line section transforms load $Z_L$ to $Z_{\\text{in}} = (Z_0')^2 / Z_L$. Setting $Z_{\\text{in}} = Z_0 = 50\\,\\Omega$ gives $Z_0' = \\sqrt{Z_0 Z_L} = \\sqrt{50 \\times 200} = \\sqrt{10{,}000} = 100\\,\\Omega$. Therefore, **Choice B** is correct. Choice A fails because 250 Ω is the sum $50 + 200$, not the geometric mean $\\sqrt{50 \\times 200}$. Choice C fails because a $\\lambda/2$ section acts as a 1:1 impedance repeater regardless of its characteristic impedance. Choice D fails because 125 Ω is the arithmetic mean $(50+200)/2$, and a $\\lambda/2$ line simply repeats $Z_L$ ($Z_{\\text{in}} = Z_L$).",
      "calculatorTip": "Quarter-wave matching impedance = **geometric mean** $Z_0' = \\sqrt{Z_0 Z_L}$ (never arithmetic mean!).",
      "trap": "Remember: a **$\\lambda/2$** line repeats $Z_L$ unchanged, whereas a **$\\lambda/4$** line inverts it as $(Z_0')^2/Z_L$.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "quarter-wave transformer",
        "impedance matching"
      ],
      "variantGroupId": "vg-d-elec-07"
    },
    {
      "id": "w2ee2-095",
      "number": 95,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Fiber-Optic Dispersion",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "Why can **single-mode** optical fiber carry high-bit-rate signals over much longer distances than **step-index multimode** fiber?",
      "choices": [
        "Tiny core ($\\approx 9\\,\\mu\\text{m}$) supports one mode, avoiding modal dispersion",
        "Single-mode fiber completely eliminates glass attenuation and Rayleigh scattering",
        "Multimode fiber cannot transmit infrared wavelengths above 850 nm",
        "Single-mode fiber has a larger core diameter ($62.5\\,\\mu\\text{m}$) that captures more LED light"
      ],
      "answerIndex": 0,
      "solution": "In step-index multimode fiber, light rays enter at many angles and travel different path lengths, smearing pulses (**intermodal dispersion**). Single-mode fiber restricts propagation to the fundamental $\\text{LP}_{01}$ mode, eliminating modal dispersion. Therefore, **Choice A** is correct. Choice B fails because single-mode fiber still experiences glass attenuation (Rayleigh scattering, $\\approx 0.2\\text{ dB/km}$ at $1550\\text{ nm}$) and chromatic dispersion. Choice C fails because multimode fiber routinely operates at $850\\text{ nm}$ and $1300\\text{ nm}$. Choice D fails because single-mode cores are much **smaller** ($8\\text{–}10\\,\\mu\\text{m}$), not larger than multimode ($50\\text{–}62.5\\,\\mu\\text{m}$).",
      "calculatorTip": "Single-mode = **small core** ($\\sim 9\\,\\mu\\text{m}$), **zero modal dispersion**, long-haul laser links.",
      "trap": "Single-mode eliminates **modal** dispersion, but **chromatic** (material + waveguide) dispersion still remains.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "optical fiber",
        "modal dispersion"
      ],
      "variantGroupId": "vg-d-elec-08"
    },
    {
      "id": "w2ee2-096",
      "number": 96,
      "subtopic": "Electronic Communications",
      "category": "Concept/Twist",
      "twistType": "Superheterodyne Image Frequency",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "In a superheterodyne AM receiver using **high-side local oscillator injection** ($f_{\\text{LO}} = f_s + f_{\\text{IF}}$), where does the unwanted **image frequency** $f_{\\text{im}}$ lie?",
      "choices": [
        "At $f_s - 2 f_{\\text{IF}}$",
        "At $f_s / 2$",
        "At $f_s + 2 f_{\\text{IF}}$",
        "At $f_s + f_{\\text{IF}}$"
      ],
      "answerIndex": 2,
      "solution": "With $f_{\\text{LO}} = f_s + f_{\\text{IF}}$, any signal at $f_{\\text{im}} = f_{\\text{LO}} + f_{\\text{IF}} = f_s + 2 f_{\\text{IF}}$ also mixes with $f_{\\text{LO}}$ to produce $|f_{\\text{im}} - f_{\\text{LO}}| = f_{\\text{IF}}$, entering the IF amplifier unless rejected by RF preselection. Therefore, **Choice C** is correct. Choice A fails because $f_s - 2 f_{\\text{IF}}$ applies to **low-side** injection ($f_{\\text{LO}} = f_s - f_{\\text{IF}}$), not high-side injection. Choice B fails because $f_s / 2$ is a subharmonic, not the superheterodyne image frequency. Choice D fails because $f_s + f_{\\text{IF}}$ is the local oscillator frequency $f_{\\text{LO}}$ itself, not the image frequency.",
      "calculatorTip": "Image frequency is always separated from the desired station by **$2 f_{\\text{IF}}$**: $f_{\\text{im}} = f_s + 2f_{\\text{IF}}$ (high-side LO).",
      "trap": "A high IF ($f_{\\text{IF}}$) pushes the image frequency farther away, making RF front-end image rejection easier.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "superheterodyne",
        "image frequency"
      ],
      "variantGroupId": "vg-d-elec-09"
    },
    {
      "id": "w2ee2-097",
      "number": 97,
      "subtopic": "Electronics 1 & 2",
      "category": "Concept/Twist",
      "twistType": "Op-Amp Gain-Bandwidth Product",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "An op-amp has a unity-gain bandwidth (gain-bandwidth product) of $\\text{GBW} = 2.0\\text{ MHz}$. If it is wired as a non-inverting amplifier with a closed-loop DC gain of $A_v = 20$, what happens to its $-3\\text{ dB}$ closed-loop bandwidth?",
      "choices": [
        "It stays fixed at 2.0 MHz regardless of closed-loop gain",
        "It drops to 10 kHz",
        "It drops to 100 kHz",
        "It increases to 40 MHz"
      ],
      "answerIndex": 2,
      "solution": "For a dominant-pole compensated op-amp, $\\text{Gain} \\times \\text{Bandwidth} = \\text{GBW}$ is constant. At $A_v = 20$, $f_{-3\\text{dB}} = \\frac{2.0\\text{ MHz}}{20} = 100\\text{ kHz}$. Therefore, **Choice C** is correct. Choice A fails because 2.0 MHz is the bandwidth only at unity gain ($A_v = 1$). Choice B fails because 10 kHz corresponds to a closed-loop gain of $200$, not $20$. Choice D fails because 40 MHz multiplies $\\text{GBW}$ by $A_v$ instead of dividing by $A_v$.",
      "calculatorTip": "Constant GBW rule: $A_{\\text{CL}} \\cdot f_{-3\\text{dB}} = \\text{GBW}$ (higher gain = narrower bandwidth).",
      "trap": "For an **inverting** amplifier of gain $-R_f/R_{\\text{in}}$, use the **noise gain** $1 + R_f/R_{\\text{in}}$ (not $|A_v|$) when dividing $\\text{GBW}$!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "op-amp",
        "gain-bandwidth product"
      ],
      "variantGroupId": "vg-d-elec-10"
    },
    {
      "id": "w2ee2-098",
      "number": 98,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "Op-Amp Gain & Slew Rate",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "A non-inverting op-amp uses $R_f = 36\\text{ k}\\Omega$ and $R_1 = 4\\text{ k}\\Omega$ with an op-amp slew rate of $\\text{SR} = 1.57\\text{ V}/\\mu\\text{s}$. For a sinusoidal input of $0.50\\text{ V}$ peak, what are the closed-loop voltage gain $A_v$ and the maximum undistorted output frequency $f_{\\max}$?",
      "choices": [
        "$A_v = 9$, $f_{\\max} = 55.5\\text{ kHz}$",
        "$A_v = 10$, $f_{\\max} = 314\\text{ kHz}$",
        "$A_v = 10$, $f_{\\max} = 25.0\\text{ kHz}$",
        "$A_v = 10$, $f_{\\max} = 50.0\\text{ kHz}$"
      ],
      "answerIndex": 3,
      "solution": "Non-inverting gain is $A_v = 1 + \\frac{R_f}{R_1} = 1 + \\frac{36}{4} = 10$, giving peak output $V_p = 10(0.50) = 5.0\\text{ V}$. Full-power bandwidth is $f_{\\max} = \\frac{\\text{SR}}{2\\pi V_p} = \\frac{1.57 \\times 10^6}{2\\pi (5.0)} = 50.0\\text{ kHz}$. Therefore, **Choice D** is correct. Choice A fails because av = 9 uses the inverting gain magnitude $R_f/R_1$ instead of $1 + R_f/R_1$. Choice B fails because 314 kHz omits the $2\\pi$ factor in $f_{\\max} = \\text{SR}/(2\\pi V_p)$. Choice C fails because 25.0 kHz uses peak-to-peak voltage ($10\\text{ V}$) instead of peak voltage ($5.0\\text{ V}$).",
      "calculatorTip": "Non-inverting gain $= 1 + R_f/R_1$; slew-rate limit $f_{\\max} = \\frac{\\text{SR}}{2\\pi V_{\\text{peak}}}$.",
      "trap": "Always use **peak** output voltage $V_p$ (not RMS or peak-to-peak) in $f_{\\max} = \\text{SR}/(2\\pi V_p)$.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "slew rate",
        "op-amp"
      ],
      "variantGroupId": "vg-d-elec-11"
    },
    {
      "id": "w2ee2-099",
      "number": 99,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "BJT Voltage-Divider Bias",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "An NPN BJT voltage-divider bias circuit has $V_{CC} = 12.0\\text{ V}$, $R_1 = 30\\text{ k}\\Omega$, $R_2 = 15\\text{ k}\\Omega$, $R_E = 1.0\\text{ k}\\Omega$, $R_C = 2.0\\text{ k}\\Omega$, $\\beta = 100$, and $V_{BE} = 0.7\\text{ V}$. Using exact Thevenin analysis, what is the collector current $I_C$?",
      "choices": [
        "2.97 mA",
        "4.00 mA",
        "2.68 mA",
        "3.30 mA"
      ],
      "answerIndex": 0,
      "solution": "Base Thevenin parameters are $V_{\\text{Th}} = 12.0\\frac{15}{30+15} = 4.00\\text{ V}$ and $R_{\\text{Th}} = 30\\parallel 15 = 10.0\\text{ k}\\Omega$. Then $I_B = \\frac{4.00 - 0.7}{10.0 + (100+1)(1.0)} = \\frac{3.30}{111} = 0.02973\\text{ mA}$, so $I_C = 100 I_B = 2.97\\text{ mA}$. Therefore, **Choice A** is correct. Choice B fails because 4.00 mA forgets to subtract $V_{BE} = 0.7\\text{ V}$ as well as $I_B R_{\\text{Th}}$. Choice C fails because 2.68 mA mistakenly uses $R_{\\text{Th}} = 45\\text{ k}\\Omega$ (series) or omits $V_{BE}$. Choice D fails because 3.30 mA neglects the voltage drop across $R_{\\text{Th}} = 10\\text{ k}\\Omega$ ($3.30\\text{ V}/1.0\\text{ k}\\Omega$).",
      "calculatorTip": "Exact BJT Thevenin: $I_B = \\frac{V_{\\text{Th}} - 0.7}{R_{\\text{Th}} + (\\beta+1)R_E}$, then $I_C = \\beta I_B$.",
      "trap": "Here $\\beta R_E = 100\\text{ k}\\Omega$ is only $10 R_{\\text{Th}}$ (not $\\gg 10 R_{\\text{Th}}$), so exact Thevenin gives $2.97\\text{ mA}$ vs $3.30\\text{ mA}$ approximate.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "BJT biasing",
        "Thevenin analysis"
      ],
      "variantGroupId": "vg-d-elec-12"
    },
    {
      "id": "w2ee2-100",
      "number": 100,
      "subtopic": "Electronics 1 & 2",
      "category": "Computation",
      "twistType": "Zener Shunt Regulator",
      "sourceTag": "PRC Topic D — Electronics",
      "prompt": "A shunt regulator uses $V_{\\text{in}} = 20.0\\text{ V}$, series resistor $R_S = 250\\,\\Omega$, a $10.0\\text{ V}$ Zener diode, and load $R_L = 500\\,\\Omega$. What are the Zener current $I_Z$ and Zener power dissipation $P_Z$?",
      "choices": [
        "$I_Z = 0.0\\text{ mA}$, $P_Z = 0.00\\text{ W}$",
        "$I_Z = 60.0\\text{ mA}$, $P_Z = 0.60\\text{ W}$",
        "$I_Z = 20.0\\text{ mA}$, $P_Z = 0.20\\text{ W}$",
        "$I_Z = 40.0\\text{ mA}$, $P_Z = 0.40\\text{ W}$"
      ],
      "answerIndex": 2,
      "solution": "Open-Zener check: $V_{\\text{Th}} = 20(500/750) = 13.33\\text{ V} > 10\\text{ V}$, so the Zener conducts. Total current is $I_S = (20 - 10)/250 = 40.0\\text{ mA}$, load current is $I_L = 10/500 = 20.0\\text{ mA}$, so $I_Z = 40.0 - 20.0 = 20.0\\text{ mA}$ and $P_Z = 10.0(0.020) = 0.20\\text{ W}$. Therefore, **Choice C** is correct. Choice A fails because 0.0 mA assumes the Zener is OFF, even though $V_{\\text{Th}} = 13.33\\text{ V} > 10.0\\text{ V}$. Choice B fails because 60.0 mA adds $I_S + I_L$ instead of subtracting $I_L$ from $I_S$. Choice D fails because 40.0 mA and 0.40 W represent the no-load ($R_L = \\infty$) Zener current, forgetting $I_L = 20\\text{ mA}$.",
      "calculatorTip": "Always check $V_{\\text{Th}} \\ge V_Z$ first, then $I_Z = \\frac{V_{\\text{in}} - V_Z}{R_S} - \\frac{V_Z}{R_L}$.",
      "trap": "If $R_L$ were $200\\,\\Omega$, $V_{\\text{Th}}$ would be $8.89\\text{ V} < 10\\text{ V}$ and the Zener would turn OFF!",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronics 1 & 2"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "Zener diode",
        "voltage regulation"
      ],
      "variantGroupId": "vg-d-elec-13"
    },
    {
      "id": "w2ee2-101",
      "number": 101,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "AM Modulation Power",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "An AM broadcast transmitter radiates an unmodulated carrier power of $P_c = 1{,}000\\text{ W}$. When modulated by a single-tone sinusoid at modulation index $m = 0.80$, what are the total transmitted power $P_t$ and total sideband power $P_{\\text{SB}}$?",
      "choices": [
        "$P_t = 1{,}160\\text{ W}$, $P_{\\text{SB}} = 160\\text{ W}$",
        "$P_t = 1{,}800\\text{ W}$, $P_{\\text{SB}} = 800\\text{ W}$",
        "$P_t = 1{,}640\\text{ W}$, $P_{\\text{SB}} = 640\\text{ W}$",
        "$P_t = 1{,}320\\text{ W}$, $P_{\\text{SB}} = 320\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "Total AM power is $P_t = P_c\\left(1 + \\frac{m^2}{2}\\right) = 1{,}000\\left(1 + \\frac{0.80^2}{2}\\right) = 1{,}320\\text{ W}$, so total sideband power (USB + LSB) is $P_{\\text{SB}} = 1{,}320 - 1{,}000 = 320\\text{ W}$. Therefore, **Choice D** is correct. Choice A fails because 1,160 W gives only one sideband ($160\\text{ W}$) instead of both USB and LSB ($320\\text{ W}$). Choice B fails because 1,800 W uses $m$ linearly instead of $m^2/2$. Choice C fails because 1,640 W omits the division by 2 in $m^2/2$.",
      "calculatorTip": "AM power: $P_t = P_c(1 + m^2/2)$, with each sideband carrying $P_c m^2 / 4$.",
      "trap": "At $100\\%$ modulation ($m=1$), only $1/3$ of total AM power ($500\\text{ W}$ out of $1{,}500\\text{ W}$) sits in the information-bearing sidebands.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "AM modulation",
        "sideband power"
      ],
      "variantGroupId": "vg-d-comm-01"
    },
    {
      "id": "w2ee2-102",
      "number": 102,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "FM Carson's Rule",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "A commercial FM station uses a peak frequency deviation of $\\Delta f = 75\\text{ kHz}$ with a maximum modulating audio frequency of $f_m = 15\\text{ kHz}$. Using **Carson's rule**, what are the modulation index $\\beta$ and approximate FM bandwidth?",
      "choices": [
        "$\\beta = 5.0$, $\\text{BW} = 180\\text{ kHz}$",
        "$\\beta = 0.2$, $\\text{BW} = 150\\text{ kHz}$",
        "$\\beta = 5.0$, $\\text{BW} = 90\\text{ kHz}$",
        "$\\beta = 5.0$, $\\text{BW} = 30\\text{ kHz}$"
      ],
      "answerIndex": 0,
      "solution": "FM modulation index is $\\beta = \\frac{\\Delta f}{f_m} = \\frac{75}{15} = 5.0$. Carson's rule gives $\\text{BW} = 2(\\Delta f + f_m) = 2(75 + 15) = 180\\text{ kHz}$. Therefore, **Choice A** is correct. Choice B fails because 0.2 inverts the modulation index as $f_m / \\Delta f$, and 150 kHz uses $2\\Delta f$ alone. Choice C fails because 90 kHz forgets the factor of 2 in Carson's rule $2(\\Delta f + f_m)$. Choice D fails because 30 kHz computes $2 f_m$, which is the **AM** bandwidth rather than FM bandwidth.",
      "calculatorTip": "Carson's rule: $\\text{BW} \\approx 2(\\Delta f + f_m) = 2 f_m(\\beta + 1)$.",
      "trap": "Always multiply $(\\Delta f + f_m)$ by **$2$** because FM sidebands spread symmetrically above and below the carrier.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "Carson rule",
        "FM bandwidth"
      ],
      "variantGroupId": "vg-d-comm-02"
    },
    {
      "id": "w2ee2-103",
      "number": 103,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "Shannon-Hartley Capacity",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "A noisy telephone channel has a bandwidth of $B = 4.0\\text{ kHz}$ and a linear signal-to-noise power ratio of $\\text{SNR} = 31$. What is its theoretical **Shannon-Hartley** maximum data capacity?",
      "choices": [
        "19.8 kbps",
        "124.0 kbps",
        "6.02 kbps",
        "20.0 kbps"
      ],
      "answerIndex": 3,
      "solution": "Using the Shannon-Hartley theorem $C = B \\log_2(1 + \\text{SNR}) = 4{,}000 \\log_2(1 + 31) = 4{,}000 \\log_2(32) = 4{,}000(5) = 20{,}000\\text{ bps} = 20.0\\text{ kbps}$. Therefore, **Choice D** is correct. Choice A fails because 19.8 kbps drops the $+1$ inside $\\log_2(31)$. Choice B fails because 124.0 kbps multiplies $B \\times \\text{SNR}$ directly instead of taking $\\log_2(1 + \\text{SNR})$. Choice C fails because 6.02 kbps uses $\\log_{10}(32)$ instead of $\\log_2(32)$.",
      "calculatorTip": "Convert $\\text{SNR}_{\\text{dB}}$ to linear $\\text{SNR} = 10^{\\text{dB}/10}$ if given in dB, then compute $C = B \\frac{\\ln(1+\\text{SNR})}{\\ln 2}$.",
      "trap": "Never plug **decibels** directly into $1 + \\text{SNR}$—Shannon's formula strictly requires the **linear** power ratio.",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "Shannon-Hartley",
        "channel capacity"
      ],
      "variantGroupId": "vg-d-comm-03"
    },
    {
      "id": "w2ee2-104",
      "number": 104,
      "subtopic": "Electronic Communications",
      "category": "Computation",
      "twistType": "Transmission Line VSWR",
      "sourceTag": "PRC Topic D — Electronic Communications",
      "prompt": "A lossless $50\\,\\Omega$ coaxial transmission line is terminated in a purely resistive $150\\,\\Omega$ load. What are the voltage reflection coefficient magnitude $|\\Gamma|$ and the **VSWR**?",
      "choices": [
        "$|\\Gamma| = 0.33$, $\\text{VSWR} = 2.00$",
        "$|\\Gamma| = 0.67$, $\\text{VSWR} = 5.00$",
        "$|\\Gamma| = 0.50$, $\\text{VSWR} = 1.50$",
        "$|\\Gamma| = 0.50$, $\\text{VSWR} = 3.00$"
      ],
      "answerIndex": 3,
      "solution": "Reflection coefficient is $\\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0} = \\frac{150 - 50}{150 + 50} = 0.50$, giving $\\text{VSWR} = \\frac{1 + |\\Gamma|}{1 - |\\Gamma|} = \\frac{1 + 0.50}{1 - 0.50} = 3.00$. Therefore, **Choice D** is correct. Choice A fails because 0.33 divides $(Z_L - Z_0)$ by $Z_L$ instead of $(Z_L + Z_0)$. Choice B fails because 0.67 and 5.00 correspond to $Z_L = 250\\,\\Omega$, not $150\\,\\Omega$. Choice C fails because 1.50 computes $(1 + 0.50)/1.0$ without the $(1 - |\\Gamma|)$ denominator.",
      "calculatorTip": "Shortcut for purely resistive $Z_L$: $\\text{VSWR} = \\max(Z_L/Z_0,\\; Z_0/Z_L) = 150/50 = 3.00$.",
      "trap": "VSWR is always $\\ge 1$ ($1.0$ = perfect match, $\\infty$ = open/short).",
      "path": [
        "EE Professional Subjects",
        "Electronics, Industrial Electronics & Communications",
        "Electronic Communications"
      ],
      "prcTopic": "D. Electronic Communications, Electronics 1 & 2",
      "secondaryTags": [
        "VSWR",
        "reflection coefficient"
      ],
      "variantGroupId": "vg-d-comm-04"
    },
    {
      "id": "w2ee2-105",
      "number": 105,
      "subtopic": "Electrical Apparatus & Devices",
      "category": "Concept/Twist",
      "twistType": "Circuit Breaker Ratings",
      "sourceTag": "April 2026 Lead & PRC Topic E — Electrical Apparatus",
      "prompt": "Which circuit breaker current rating specifies the maximum asymmetrical RMS (or peak) fault current the breaker must **withstand mechanically and thermally immediately after a fault occurs** (first half-cycle), before its contacts part?",
      "choices": [
        "Momentary (short-time withstand / making) current rating",
        "Continuous thermal current rating",
        "Nominal rated magnetizing current",
        "Symmetrical interrupting current rating at contact parting"
      ],
      "answerIndex": 0,
      "solution": "During the first half-cycle after a fault, DC offset creates maximum electromagnetic forces ($F \\propto i^2$). The breaker's **momentary current** (typically $\\approx 1.6 \\times I_{\\text{sym}}$ RMS) rates its ability to close onto and carry that initial peak without welding or bursting before contacts open. Therefore, **Choice A** is correct. Choice B fails because continuous current rating applies to normal steady-state load current without overheating. Choice C fails because magnetizing current applies to transformers at no load, not circuit breaker fault withstand. Choice D fails because interrupting current is evaluated later at contact-parting time (typically 2–5 cycles) after the DC offset has partially decayed.",
      "calculatorTip": "Breaker fault timeline: **Momentary** (1st half-cycle peak/asymmetrical) $>$ **Interrupting** (at contact part, 2–5 cycles) $\\gg$ **Continuous** (steady load).",
      "trap": "Do not confuse **momentary** withstand current (first cycle) with **interrupting** capacity (at arc extinction).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Electrical Apparatus & Devices"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "circuit breaker",
        "momentary current"
      ],
      "variantGroupId": "vg-e-app-01"
    },
    {
      "id": "w2ee2-106",
      "number": 106,
      "subtopic": "Electrical Apparatus & Devices",
      "category": "Concept/Twist",
      "twistType": "Transformer Oil Testing",
      "sourceTag": "April 2026 Lead & PRC Topic E — Electrical Apparatus",
      "prompt": "In preventive maintenance of oil-immersed power transformers, which specialized test set measures the **acidity / chemical degradation** or **dielectric breakdown voltage** of insulating oil samples?",
      "choices": [
        "Stroboscopic tachometer",
        "Phase-rotation indicator",
        "Oil dielectric breakdown / acidity tester",
        "Earth-ground fall-of-potential tester"
      ],
      "answerIndex": 2,
      "solution": "Insulating oil degrades via oxidation and moisture, lowering its dielectric strength and raising acidity; an **oil dielectric breakdown tester** (ASTM D877/D1816 cup) and **oil acid tester** directly assess oil purity and insulation health. Therefore, **Choice C** is correct. Choice A fails because a stroboscopic tachometer measures rotating shaft speed in rpm. Choice B fails because a phase-rotation indicator checks ABC vs ACB phase sequence on 3-phase buses. Choice D fails because a fall-of-potential tester measures substation ground-grid resistance in ohms.",
      "calculatorTip": "Oil health checks: **BDV cup tester** (dielectric kV), **acidity/TAN kit** (chemical impurities), **DGA** (dissolved gases for incipient faults).",
      "trap": "Moisture and carbon particles drastically drop oil breakdown voltage even in tiny amounts.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Electrical Apparatus & Devices"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "transformer oil",
        "dielectric test"
      ],
      "variantGroupId": "vg-e-app-02"
    },
    {
      "id": "w2ee2-107",
      "number": 107,
      "subtopic": "Electrical Apparatus & Devices",
      "category": "Concept/Twist",
      "twistType": "Buchholz Relay Protection",
      "sourceTag": "PRC Topic E — Electrical Apparatus",
      "prompt": "Where is a **Buchholz relay** physically installed, and what types of transformer faults does it detect?",
      "choices": [
        "In the conservator pipe, detecting internal gas and oil surges",
        "In series with the high-voltage bushing, detecting external lightning surges",
        "Inside the low-voltage switchgear cabinet, detecting overfrequency",
        "Across the neutral grounding resistor, detecting ground-fault voltage"
      ],
      "answerIndex": 0,
      "solution": "A **Buchholz relay** is a gas- and oil-actuated mechanical relay mounted in the inclined pipe connecting the main tank to the conservator: slow incipient arcing releases gas that trips the upper **alarm** float, while severe internal faults cause a violent oil surge that trips the lower **breaker-trip** flap. Therefore, **Choice A** is correct. Choice B fails because external lightning surges are diverted by surge arresters at the bushings, not by a Buchholz relay. Choice C fails because switchgear relays are electrical, whereas Buchholz is a mechanical gas/oil-flow device on oil-filled conservator transformers. Choice D fails because neutral grounding protection uses a 51N/59N voltage or current relay.",
      "calculatorTip": "Buchholz relay = **conservator pipe**; slow gas = **alarm**; violent oil surge = **trip** (internal faults only).",
      "trap": "Dry-type and sealed nitrogen-blanketed transformers without a conservator tank **cannot** use a Buchholz relay.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Electrical Apparatus & Devices"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "Buchholz relay",
        "transformer protection"
      ],
      "variantGroupId": "vg-e-app-03"
    },
    {
      "id": "w2ee2-108",
      "number": 108,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "SCR Latching vs Holding",
      "sourceTag": "PRC Topic E — Industrial Electronics",
      "prompt": "When triggering a Silicon Controlled Rectifier (SCR) into conduction, how does **latching current ($I_L$)** compare to **holding current ($I_H$)**?",
      "choices": [
        "Latching current is the gate current needed to turn the SCR OFF",
        "Latching current $I_L$ is the minimum anode current needed to keep the SCR ON after gate pulse removal, and $I_L > I_H$",
        "Both $I_L$ and $I_H$ are identical zero-current thresholds",
        "Holding current $I_H$ is always larger than latching current $I_L$ ($I_H > I_L$)"
      ],
      "answerIndex": 1,
      "solution": "**Latching current ($I_L$)** is associated with **turn-ON** (minimum anode current required to sustain conduction once the gate trigger is removed). **Holding current ($I_H$)** is associated with **turn-OFF** (minimum anode current below which the SCR turns off), and typically $I_L \\approx 2\\text{–}3\\,I_H$. Therefore, **Choice B** is correct. Choice A fails because a standard SCR cannot be turned OFF by a gate pulse; it turns off only by natural or forced anode-current commutation below $I_H$. Choice C fails because $I_L$ and $I_H$ are nonzero milliampere thresholds and $I_L > I_H$. Choice D fails because it is always harder to latch an SCR ON than to keep it ON once latched, so $I_L > I_H$ (never $I_H > I_L$).",
      "calculatorTip": "Turn-**ON** = **Latching** ($I_L$, larger); Turn-**OFF** = **Holding** ($I_H$, smaller). Mnemonic: **L**atching comes **L**arge at startup.",
      "trap": "On inductive loads, if the gate pulse is too short, anode current $di/dt$ may not reach $I_L$ before the gate pulse ends, causing misfiring.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Industrial & Power Electronics"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "SCR",
        "latching current"
      ],
      "variantGroupId": "vg-e-ind-01"
    },
    {
      "id": "w2ee2-109",
      "number": 109,
      "subtopic": "Industrial & Power Electronics",
      "category": "Concept/Twist",
      "twistType": "IGBT vs MOSFET Switching",
      "sourceTag": "PRC Topic E — Industrial Electronics",
      "prompt": "Why is an **IGBT** preferred over a power **MOSFET** in high-voltage ($600\\text{–}1{,}700\\text{ V}$), medium-frequency ($2\\text{–}20\\text{ kHz}$) industrial motor drives (VFDs)?",
      "choices": [
        "An IGBT has a purely resistive $R_{\\text{DS(on)}}$ that drops below $1\\,\\text{m}\\Omega$ at $1{,}200\\text{ V}$",
        "An IGBT is a current-controlled thyristor that latches ON without gate drive",
        "An IGBT switches faster than a MOSFET above 500 kHz with zero tail current",
        "An IGBT combines an insulated MOS gate with low BJT-like on-state conduction loss at high blocking voltages"
      ],
      "answerIndex": 3,
      "solution": "High-voltage silicon MOSFETs suffer from rapidly rising $R_{\\text{DS(on)}} \\propto V_{\\text{BR}}^{2.5}$, causing huge conduction losses. An **IGBT** uses minority-carrier conductivity modulation for a low, nearly flat $V_{\\text{CE(sat)}}$ ($1.5\\text{–}2.5\\text{ V}$) while retaining easy voltage-controlled MOS gate drive. Therefore, **Choice D** is correct. Choice A fails because resistive $R_{\\text{DS(on)}}$ characterizes MOSFETs, whereas IGBTs have a bipolar diode-like saturation drop $V_{\\text{CE(sat)}}$. Choice B fails because an IGBT is a voltage-controlled transistor (not a latching thyristor) and turns OFF when $V_{GE}$ drops below threshold. Choice C fails because MOSFETs switch **faster** than IGBTs because IGBTs exhibit minority-carrier **tail current** during turn-off.",
      "calculatorTip": "High voltage + medium frequency (VFDs) = **IGBT**; Low/medium voltage + very high frequency (SMPS) = **MOSFET**.",
      "trap": "Remember: IGBT = **MOSFET input** + **BJT output** (and its turn-off tail current limits switching frequency).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Industrial & Power Electronics"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "IGBT",
        "VFD drives"
      ],
      "variantGroupId": "vg-e-ind-02"
    },
    {
      "id": "w2ee2-110",
      "number": 110,
      "subtopic": "Industrial & Power Electronics",
      "category": "Computation",
      "twistType": "Controlled Rectifier Average Voltage",
      "sourceTag": "PRC Topic E — Industrial Electronics",
      "prompt": "A single-phase **full-wave controlled bridge rectifier** is fed from a $230\\text{ V}_{\\text{rms}}$, $60\\text{ Hz}$ AC supply and drives a highly inductive DC motor load (continuous conduction) at a firing delay angle $\\alpha = 60^\\circ$. What is the average DC output voltage $V_{\\text{dc}}$?",
      "choices": [
        "103.5 V",
        "207.1 V",
        "73.2 V",
        "155.3 V"
      ],
      "answerIndex": 0,
      "solution": "Peak AC voltage is $V_m = 230\\sqrt{2} = 325.27\\text{ V}$. For a full-wave controlled bridge in continuous conduction, $V_{\\text{dc}} = \\frac{2V_m}{\\pi}\\cos\\alpha = \\frac{2(325.27)}{\\pi}\\cos 60^\\circ = 207.07(0.50) = 103.5\\text{ V}$. Therefore, **Choice A** is correct. Choice B fails because 207.1 V is the uncontrolled ($\\alpha = 0^\\circ$) full-wave DC voltage, forgetting $\\cos 60^\\circ$. Choice C fails because 73.2 V forgets to convert $230\\text{ V}_{\\text{rms}}$ to peak $230\\sqrt{2}$ before multiplying by $2\\cos\\alpha/\\pi$. Choice D fails because 155.3 V uses $\\frac{1 + \\cos\\alpha}{2}$ (which applies to a **resistive** load or half-controlled bridge, not continuous inductive load).",
      "calculatorTip": "Continuous-conduction full bridge: $V_{\\text{dc}} = \\frac{2V_m}{\\pi}\\cos\\alpha$ (can invert into negative $V_{\\text{dc}}$ for $\\alpha > 90^\\circ$!).",
      "trap": "Always check load type: **continuous inductive** uses $\\cos\\alpha$, whereas **purely resistive** uses $\\frac{1 + \\cos\\alpha}{2}$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Industrial & Power Electronics"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "controlled rectifier",
        "firing angle"
      ],
      "variantGroupId": "vg-e-ind-03"
    },
    {
      "id": "w2ee2-111",
      "number": 111,
      "subtopic": "Industrial & Power Electronics",
      "category": "Computation",
      "twistType": "Boost Converter Duty Cycle",
      "sourceTag": "PRC Topic E — Industrial Electronics",
      "prompt": "An ideal DC-DC **boost converter** operating in continuous conduction mode steps a $24.0\\text{ V}$ battery bus up to a regulated $60.0\\text{ V}$ DC output. What switching duty cycle $D$ is required?",
      "choices": [
        "28.6%",
        "60.0%",
        "40.0%",
        "71.4%"
      ],
      "answerIndex": 1,
      "solution": "For an ideal boost converter in CCM, $V_{\\text{out}} = \\frac{V_{\\text{in}}}{1 - D}$, so $1 - D = \\frac{V_{\\text{in}}}{V_{\\text{out}}} = \\frac{24.0}{60.0} = 0.40$, yielding $D = 1 - 0.40 = 0.60 = 60.0\\%$. Therefore, **Choice B** is correct. Choice A fails because 28.6% uses the buck-boost formula $D/(1+D)$ instead of $1/(1-D)$. Choice C fails because 40.0% is $V_{\\text{in}}/V_{\\text{out}} = 1 - D$ (which would be the duty cycle of a **buck** converter stepping $60\\text{ V}$ down to $24\\text{ V}$). Choice D fails because 71.4% uses the buck-boost ratio $V_{\\text{out}}/(V_{\\text{in}} + V_{\\text{out}}) = 60/84$.",
      "calculatorTip": "CCM converter ratios: **Buck** $V_o = D V_i$; **Boost** $V_o = \\frac{V_i}{1-D}$; **Buck-Boost** $|V_o| = \\frac{D}{1-D}V_i$.",
      "trap": "Never use the buck formula $D = V_{\\text{in}}/V_{\\text{out}}$ on a boost converter—that gives $1 - D$ instead of $D$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Industrial & Power Electronics"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "boost converter",
        "duty cycle"
      ],
      "variantGroupId": "vg-e-ind-04"
    },
    {
      "id": "w2ee2-112",
      "number": 112,
      "subtopic": "Electrical Apparatus & Devices",
      "category": "Computation",
      "twistType": "Breaker Symmetrical & Momentary Current",
      "sourceTag": "PRC Topic E — Electrical Apparatus",
      "prompt": "A $13.8\\text{ kV}$ three-phase switchgear bus has a symmetrical three-phase short-circuit capacity of $500\\text{ MVA}$. Using the standard $1.6$ asymmetry multiplier, what are the symmetrical fault current and required breaker **momentary** current rating?",
      "choices": [
        "$I_{\\text{sym}} = 20.92\\text{ kA}$, $I_{\\text{mom}} = 33.47\\text{ kA}$",
        "$I_{\\text{sym}} = 36.23\\text{ kA}$, $I_{\\text{mom}} = 57.97\\text{ kA}$",
        "$I_{\\text{sym}} = 20.92\\text{ kA}$, $I_{\\text{mom}} = 20.92\\text{ kA}$",
        "$I_{\\text{sym}} = 12.08\\text{ kA}$, $I_{\\text{mom}} = 19.32\\text{ kA}$"
      ],
      "answerIndex": 0,
      "solution": "Symmetrical fault current is $I_{\\text{sym}} = \\frac{S_{\\text{sc}}}{\\sqrt{3}\\,V_L} = \\frac{500\\text{ MVA}}{\\sqrt{3}(13.8\\text{ kV})} = 20.92\\text{ kA}$. Applying the $1.6$ asymmetrical momentary multiplier gives $I_{\\text{mom}} = 1.6(20.919) = 33.47\\text{ kA}$. Therefore, **Choice A** is correct. Choice B fails because 36.23 kA omits $\\sqrt{3}$ in $S / (\\sqrt{3} V_L)$. Choice C fails because 20.92 kA for momentary current forgets to apply the $1.6$ DC-offset asymmetry factor. Choice D fails because 12.08 kA divides by $3 V_L$ instead of $\\sqrt{3} V_L$.",
      "calculatorTip": "Always divide 3-phase MVA by $\\sqrt{3}\\,V_{L\\text{ (kV)}}$ to get $\\text{kA}$, then multiply by $1.6$ for momentary withstand.",
      "trap": "Keep units matched: $\\text{MVA} / \\text{kV} = \\text{kA}$ directly!",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Electrical Apparatus & Devices"
      ],
      "prcTopic": "E. Electrical Apparatus & Devices, Industrial Electronics",
      "secondaryTags": [
        "fault MVA",
        "momentary current"
      ],
      "variantGroupId": "vg-e-app-04"
    },
    {
      "id": "w2ee2-113",
      "number": 113,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Concept/Twist",
      "twistType": "Fortescue a-Operator Identity",
      "sourceTag": "April 2026 Lead & PRC Topic K — Power System Analysis",
      "prompt": "In Fortescue's symmetrical components, the phase-shift operator is defined as $a = 1\\angle 120^\\circ = -0.5 + j0.866$. Which identity is identically true?",
      "choices": [
        "$1 + a + a^2 = 3$",
        "$a^2 - a = 0$",
        "$1 - a + a^2 = 0$",
        "$1 + a + a^2 = 0$"
      ],
      "answerIndex": 3,
      "solution": "Because $a = 1\\angle 120^\\circ$ and $a^2 = 1\\angle 240^\\circ = 1\\angle -120^\\circ$, the three unit phasors $1, a, a^2$ form a balanced three-phase star separated by $120^\\circ$, so their vector sum is $1 + (-0.5 + j0.866) + (-0.5 - j0.866) = 0$. Therefore, **Choice D** is correct. Choice A fails because 3 is $1 + a^3 + a^6$, not $1 + a + a^2$. Choice B fails because $a^2 - a = -j\\sqrt{3} \\ne 0$. Choice C fails because $1 - a + a^2 = 2 - j\\sqrt{3} \\ne 0$.",
      "calculatorTip": "Key $a$-operator identities: **$a^3 = 1$**, **$1 + a + a^2 = 0$**, **$a - a^2 = j\\sqrt{3}$**.",
      "trap": "Do not confuse $1 + a + a^2 = 0$ with $a - a^2 = j\\sqrt{3}$ (used in line-to-line fault conversions).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "a-operator",
        "symmetrical components"
      ],
      "variantGroupId": "vg-k-sym-01"
    },
    {
      "id": "w2ee2-114",
      "number": 114,
      "subtopic": "Power System Protection",
      "category": "Concept/Twist",
      "twistType": "IEEE/ANSI Device Numbers",
      "sourceTag": "April 2026 Lead & PRC Topic K — Power System Protection",
      "prompt": "In IEEE/ANSI C37.2 standard device numbering, which device number designates a **differential protective relay** (comparing entering and leaving currents of a transformer or bus), and what is device **50**?",
      "choices": [
        "50 is Differential Protective Relay; 87 is Instantaneous Overcurrent Relay",
        "87 is Differential Protective Relay; 50 is Instantaneous Overcurrent Relay",
        "87 is Undervoltage Relay; 50 is Circuit Breaker",
        "87 is Distance Relay; 50 is Inverse-Time Overcurrent Relay"
      ],
      "answerIndex": 1,
      "solution": "In IEEE/ANSI C37.2, **87** is the **Differential Protective Relay** (operating on Kirchhoff's Current Law difference $\\vec{I}_1 - \\vec{I}_2$), while **50** is the **Instantaneous Overcurrent Relay** (no intentional time delay). Therefore, **Choice B** is correct. Choice A fails because this swaps 87 and 50. Choice C fails because undervoltage relay is **27**, and AC circuit breaker is **52**. Choice D fails because distance relay is **21**, and inverse-time overcurrent relay is **51**.",
      "calculatorTip": "Must-know ANSI numbers: **21** Distance, **27** Undervoltage, **50** Inst OC, **51** Time OC, **52** AC Breaker, **59** Overvoltage, **87** Differential.",
      "trap": "Many relays combine **50/51** (instantaneous + time overcurrent) or **87T/87B** (transformer/bus differential).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power System Protection"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "ANSI 87",
        "ANSI 50"
      ],
      "variantGroupId": "vg-k-prot-01"
    },
    {
      "id": "w2ee2-115",
      "number": 115,
      "subtopic": "Power System Protection",
      "category": "Concept/Twist",
      "twistType": "Differential Relay Principle",
      "sourceTag": "April 2026 Lead & PRC Topic K — Power System Protection",
      "prompt": "Which fundamental circuit law forms the operating basis of a **differential protective relay (87)** protecting a generator or busbar?",
      "choices": [
        "Thevenin's Theorem: relay measures open-circuit bus impedance",
        "Faraday's Law of Electromagnetic Induction: relay trips only on $dV/dt$",
        "KCL: net current entering equals net current leaving the zone",
        "Kirchhoff's Voltage Law (KVL): sum of bus voltages around a loop is zero"
      ],
      "answerIndex": 2,
      "solution": "A differential relay compares CT secondary currents on all terminals of the protected zone. By **KCL**, $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ for normal load or external through-faults (spill current $\\approx 0$); an **internal** fault breaks KCL balance and sends difference current through the operating coil. Therefore, **Choice C** is correct. Choice A fails because measuring apparent impedance ($V/I$) is the principle of a **distance (21)** relay, not a differential (87) relay. Choice B fails because faraday's law governs transformer voltage induction, not current-balance zone comparison. Choice D fails because KVL governs voltage loops, whereas differential relaying sums terminal **currents**.",
      "calculatorTip": "Differential (87) = **KCL current balance** around a closed zone; Distance (21) = **$V/I$ impedance**.",
      "trap": "Percentage-restraint differential relays (87) use a restraint coil so heavy **external** faults with slight CT mismatch do not false-trip.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power System Protection"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "differential relay",
        "KCL"
      ],
      "variantGroupId": "vg-k-prot-02"
    },
    {
      "id": "w2ee2-116",
      "number": 116,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Concept/Twist",
      "twistType": "Sequence Network Connections",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "When analyzing an **unbalanced single-line-to-ground (SLG)** fault at a bus using symmetrical components, how are the positive-, negative-, and zero-sequence Thevenin networks interconnected?",
      "choices": [
        "Only the positive-sequence network is used; negative and zero are shorted",
        "All three sequence networks are connected in parallel",
        "All three sequence networks (positive, negative, zero) are connected in series",
        "Positive and negative networks are in parallel, while zero-sequence is open"
      ],
      "answerIndex": 2,
      "solution": "At an SLG fault on phase $a$ ($I_b = I_c = 0$), symmetrical transformation yields $I_{a1} = I_{a2} = I_{a0} = I_a / 3$ and $V_{a1} + V_{a2} + V_{a0} = 3 Z_f I_{a0}$—which is the exact KVL/KCL signature of a **series** connection of all three networks. Therefore, **Choice C** is correct. Choice A fails because positive-sequence alone represents a **balanced three-phase** fault. Choice B fails because parallel connection of all three networks represents a **double-line-to-ground (DLG)** fault. Choice D fails because positive and negative in parallel with zero open represents a **line-to-line (LL)** fault (no ground path).",
      "calculatorTip": "Fault sequence networks: **3$\\phi$** = Pos only; **SLG** = Pos + Neg + Zero in **series**; **LL** = Pos $\\parallel$ Neg (no Zero); **DLG** = Pos $\\parallel$ Neg $\\parallel$ Zero.",
      "trap": "If the SLG fault has fault impedance $Z_f$, insert **$3 Z_f$** in series with the three sequence networks!",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "SLG fault",
        "sequence networks"
      ],
      "variantGroupId": "vg-k-sym-02"
    },
    {
      "id": "w2ee2-117",
      "number": 117,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Concept/Twist",
      "twistType": "Zero-Sequence Transformer Path",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "Through which three-phase transformer connection can **zero-sequence** currents ($I_0$) flow from the primary system into the secondary system?",
      "choices": [
        "Delta to ungrounded-wye ($\\Delta\\text{-}Y$)",
        "Grounded-wye to grounded-wye ($Y_g\\text{-}Y_g$)",
        "Ungrounded-wye to grounded-wye ($Y\\text{-}Y_g$)",
        "Delta to delta ($\\Delta\\text{-}\\Delta$)"
      ],
      "answerIndex": 1,
      "solution": "Zero-sequence currents are in-phase across all three phases ($I_a = I_b = I_c = I_0$) and therefore require a neutral-to-ground return path on **both** sides to enter and leave the transformer—which only **$Y_g\\text{-}Y_g$** provides. Therefore, **Choice B** is correct. Choice A fails because in $\\Delta\\text{-}Y$, neither side has a ground return, so zero-sequence is blocked completely. Choice C fails because in $Y\\text{-}Y_g$, the ungrounded $Y$ primary blocks $I_0$, so no balancing $I_0$ can flow in the $Y_g$ secondary either. Choice D fails because in $\\Delta\\text{-}\\Delta$, zero-sequence currents can circulate inside the closed delta but cannot enter or leave the external lines.",
      "calculatorTip": "Zero-sequence through-path requires **ground on both sides** ($Y_g\\text{-}Y_g$); in $\\Delta\\text{-}Y_g$, $I_0$ enters the $Y_g$ side and circulates inside the $\\Delta$ without exiting to the $\\Delta$ lines.",
      "trap": "In a $\\Delta\\text{-}Y_g$ transformer, the $Y_g$ side acts as a **zero-sequence source** to ground faults while isolating the $\\Delta$ side from $I_0$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "zero-sequence",
        "transformer grounding"
      ],
      "variantGroupId": "vg-k-sym-03"
    },
    {
      "id": "w2ee2-118",
      "number": 118,
      "subtopic": "Power Flow & Grid Operations",
      "category": "Concept/Twist",
      "twistType": "Load Flow Bus Types",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "In an AC power-flow (load-flow) study, what two quantities are **specified (known)** at a **PV (voltage-controlled / generator) bus**, and what two quantities are solved?",
      "choices": [
        "Specified: $P$ and $Q$; Solved: $|V|$ and $\\delta$",
        "Specified: $Q$ and $\\delta$; Solved: $P$ and $|V|$",
        "Specified: $P$ and $|V|$; Solved: $Q$ and $\\delta$ (voltage angle)",
        "Specified: $|V|$ and $\\delta$; Solved: $P$ and $Q$"
      ],
      "answerIndex": 2,
      "solution": "At a **PV (generator)** bus, the turbine governor fixes real power $P$ and the AVR holds terminal voltage magnitude $|V|$, leaving reactive power $Q$ and bus voltage angle $\\delta$ to be computed by the power-flow solver. Therefore, **Choice C** is correct. Choice A fails because specifying $P$ and $Q$ (solving $|V|$ and $\\delta$) defines a **PQ (load)** bus. Choice B fails because $Q$ and $\\delta$ are never specified together as a standard bus type. Choice D fails because specifying $|V|$ and $\\delta$ (typically $1.0\\angle 0^\\circ$) defines the **slack (swing)** bus.",
      "calculatorTip": "Bus types: **Slack** ($|V|, \\delta$ known); **PV** ($P, |V|$ known); **PQ** ($P, Q$ known).",
      "trap": "If a PV bus hits its reactive limit ($Q_{\\max}$ or $Q_{\\min}$) during Newton-Raphson iterations, it is converted into a **PQ** bus.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power Flow & Grid Operations"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "load flow",
        "PV bus"
      ],
      "variantGroupId": "vg-k-pf-01"
    },
    {
      "id": "w2ee2-119",
      "number": 119,
      "subtopic": "Power Flow & Grid Operations",
      "category": "Concept/Twist",
      "twistType": "Newton-Raphson vs Gauss-Seidel",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "Why is the **Newton-Raphson** method preferred over **Gauss-Seidel** for large transmission power-flow studies?",
      "choices": [
        "Quadratic convergence in 3–6 iterations regardless of grid size",
        "Newton-Raphson uses only DC linear approximations and ignores reactive power",
        "Gauss-Seidel always converges faster on ill-conditioned grids",
        "Newton-Raphson requires zero matrix inversions per iteration"
      ],
      "answerIndex": 0,
      "solution": "Because **Newton-Raphson** uses the full Jacobian matrix of partial derivatives, it achieves **quadratic convergence**, typically converging in $3\\text{–}6$ iterations regardless of bus count—whereas Gauss-Seidel converges linearly and its iteration count grows rapidly with grid size. Therefore, **Choice A** is correct. Choice B fails because full AC Newton-Raphson solves both $P$ and $Q$ nonlinear equations; DC power flow is a separate linear approximation. Choice C fails because gauss-Seidel struggles or diverges on ill-conditioned systems and systems with negative series reactances (series capacitors). Choice D fails because newton-Raphson solves a linear Jacobian system each iteration (requiring matrix factorization/inversion), unlike Gauss-Seidel.",
      "calculatorTip": "**Newton-Raphson** = quadratic convergence, 3–6 iterations, best for large grids; **Gauss-Seidel** = simple per step, slow linear convergence.",
      "trap": "Fast-Decoupled Load Flow (FDLF) speeds up Newton-Raphson by exploiting weak $P\\text{-}|V|$ and $Q\\text{-}\\delta$ coupling.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power Flow & Grid Operations"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "Newton-Raphson",
        "Gauss-Seidel"
      ],
      "variantGroupId": "vg-k-pf-02"
    },
    {
      "id": "w2ee2-120",
      "number": 120,
      "subtopic": "Transmission & Stability",
      "category": "Concept/Twist",
      "twistType": "Equal-Area Criterion",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "In the **equal-area criterion** for transient stability of a synchronous generator connected to an infinite bus, what condition guarantees the machine will remain synchronized after a fault is cleared?",
      "choices": [
        "Mechanical input power $P_m$ must be doubled instantaneously during the fault",
        "Accelerating area $A_1$ during the fault must be larger than maximum decelerating area $A_2$",
        "Rotor torque angle $\\delta$ must exceed $180^\\circ$ before the circuit breaker opens",
        "Available decelerating area $A_2$ above $P_m$ is at least as large as accelerating area $A_1$ gained during the fault"
      ],
      "answerIndex": 3,
      "solution": "During a fault, electrical output $P_e$ drops below mechanical input $P_m$, accelerating the rotor and storing kinetic energy proportional to area $A_1$. After clearing, $P_e > P_m$ decelerates the rotor; stability is preserved if available decelerating area $A_2 \\ge A_1$ before $\\delta$ passes the critical angle $\\delta_{\\max} = 180^\\circ - \\delta_0$. Therefore, **Choice D** is correct. Choice A fails because raising $P_m$ during a fault would increase accelerating area $A_1$ and worsen instability. Choice B fails because if $A_1 > A_2$, the rotor cannot shed its excess kinetic energy and pulls out of step (unstable). Choice C fails because passing $\\delta_{\\max} < 180^\\circ$ (specifically $180^\\circ - \\delta_0$ for post-fault curve) causes loss of synchronism.",
      "calculatorTip": "Equal-Area Criterion: **$A_{\\text{decel}} \\ge A_{\\text{accel}}$** ($A_2 \\ge A_1$). Fast fault clearing shrinks $A_1$ and boosts stability!",
      "trap": "The **critical clearing angle** $\\delta_{\\text{cr}}$ is the fault clearing angle at which $A_1$ exactly equals the maximum available $A_2$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Transmission & Stability"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "equal-area criterion",
        "transient stability"
      ],
      "variantGroupId": "vg-k-stab-01"
    },
    {
      "id": "w2ee2-121",
      "number": 121,
      "subtopic": "Transmission & Stability",
      "category": "Concept/Twist",
      "twistType": "Ferranti Effect",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "What causes the **Ferranti effect**, where the receiving-end voltage $V_R$ of a long high-voltage transmission line rises **above** the sending-end voltage $V_S$?",
      "choices": [
        "Excessive inductive motor load at the receiving end drawing lagging current",
        "Skin effect increasing the DC resistance of ACSR conductors",
        "Corona discharge dissipating real power along the phase conductors",
        "Line shunt charging capacitance drawing leading current through the line's series inductance at no load or light load"
      ],
      "answerIndex": 3,
      "solution": "Under open-circuit or light-load conditions, the distributed shunt capacitance $C$ draws leading charging current $I_c$ through series inductance $L$. The voltage drop $j\\omega L I_c$ subtracts in phase with $-V_S$, making $|V_R| > |V_S|$ (approx. $V_R \\approx V_S / \\cos(\\beta \\ell)$). Therefore, **Choice D** is correct. Choice A fails because heavy lagging inductive load causes $V_R$ to drop **below** $V_S$, the opposite of the Ferranti effect. Choice B fails because skin effect raises series AC resistance, which does not cause receiving-end overvoltage. Choice C fails because corona loss attenuates voltage and wastes real power rather than raising $V_R$.",
      "calculatorTip": "Ferranti effect ($V_R > V_S$) = **long line** + **light/no load** + **shunt capacitance**. Remedy: switch in **shunt reactors**!",
      "trap": "Shunt **capacitors** boost voltage under heavy load, whereas shunt **reactors** absorb excess charging VARs to cure Ferranti overvoltage at light load.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Transmission & Stability"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "Ferranti effect",
        "shunt reactors"
      ],
      "variantGroupId": "vg-k-line-01"
    },
    {
      "id": "w2ee2-122",
      "number": 122,
      "subtopic": "Power Flow & Grid Operations",
      "category": "Concept/Twist",
      "twistType": "Economic Dispatch Criterion",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "Neglecting transmission losses, what condition achieves **minimum total fuel cost** when dispatching two thermal generating units in parallel (neither at its MW limits)?",
      "choices": [
        "The unit with higher heat rate carries 100% of the system load",
        "Both units operate at equal average fuel cost ($C_1/P_1 = C_2/P_2$)",
        "Both units operate at equal incremental fuel cost ($\\frac{dC_1}{dP_1} = \\frac{dC_2}{dP_2} = \\lambda$)",
        "Both units operate at equal total megawatt output ($P_1 = P_2$)"
      ],
      "answerIndex": 2,
      "solution": "By Lagrange multipliers, minimizing $C_1(P_1) + C_2(P_2)$ subject to $P_1 + P_2 = P_D$ requires $\\frac{dC_1}{dP_1} = \\frac{dC_2}{dP_2} = \\lambda$ (equal incremental cost in $\\text{\\$/MWh}$). Therefore, **Choice C** is correct. Choice A fails because a higher heat rate means **lower** thermal efficiency (more fuel per kWh), and loading one unit to 100% ignores rising incremental cost. Choice B fails because average cost ($C/P$) does not minimize total cost; marginal (incremental) cost $dC/dP$ does. Choice D fails because equal MW output ignores differences in unit efficiency and fuel cost curves.",
      "calculatorTip": "Economic dispatch (lossless): **equal incremental cost $\\lambda = dC_i/dP_i$**; with losses, equalize **$L_i \\frac{dC_i}{dP_i} = \\lambda$** (penalty factor $L_i$).",
      "trap": "If a unit hits its $P_{\\max}$ or $P_{\\min}$ limit, clamp it at that limit and equalize $\\lambda$ among the remaining unconstrained units.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power Flow & Grid Operations"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "economic dispatch",
        "incremental cost"
      ],
      "variantGroupId": "vg-k-econ-01"
    },
    {
      "id": "w2ee2-123",
      "number": 123,
      "subtopic": "Transmission & Stability",
      "category": "Concept/Twist",
      "twistType": "Bundled Conductors Rationale",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "What are the **two** primary electrical benefits of using **bundled conductors** (2, 3, or 4 subconductors per phase) on EHV ($\\ge 230\\text{ kV}$) transmission lines?",
      "choices": [
        "Doubles the line's DC resistance per kilometer to damp fault currents",
        "Decreases GMR to raise series inductance $L$ and increase surge impedance",
        "Eliminates the need for overhead shield wires and tower grounding",
        "Increases GMR to reduce series inductive reactance $X_L$ and lowers surface electric-field gradient to suppress corona loss"
      ],
      "answerIndex": 3,
      "solution": "Spacing subconductors apart increases the phase's geometric mean radius (**GMR**), which lowers inductance $L \\propto \\ln(\\text{GMD}/\\text{GMR})$ (boosting power transfer $P_{\\max} = V_S V_R / X$), and increases effective radius to cut surface voltage gradient below the corona inception threshold. Therefore, **Choice D** is correct. Choice A fails because parallel subconductors **reduce** (halve/quarter) effective DC resistance rather than doubling it. Choice B fails because bundling **increases** GMR, which **lowers** $L$ and **lowers** surge impedance $Z_c = \\sqrt{L/C}$. Choice C fails because overhead shield wires are still required for lightning protection.",
      "calculatorTip": "Bundling $\\implies$ $\\uparrow\\text{GMR}$ $\\implies$ $\\downarrow X_L$ ($\\uparrow P_{\\max}$), $\\uparrow C$, $\\downarrow Z_c$, and $\\downarrow E_{\\text{surface}}$ (less corona).",
      "trap": "Always distinguish **GMD** (spacing **between** different phases) from **GMR** (effective radius **within** one phase).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Transmission & Stability"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "bundled conductors",
        "corona"
      ],
      "variantGroupId": "vg-k-line-02"
    },
    {
      "id": "w2ee2-124",
      "number": 124,
      "subtopic": "Power Flow & Grid Operations",
      "category": "Concept/Twist",
      "twistType": "Ybus Sparsity & Impedance",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "In a 100-bus power network, why is the nodal admittance matrix **$Y_{\\text{bus}}$** sparse while the bus impedance matrix **$Z_{\\text{bus}} = Y_{\\text{bus}}^{-1}$** is dense (full)?",
      "choices": [
        "Because $Y_{\\text{bus}}$ is always a diagonal identity matrix for every grid",
        "Because $Y_{\\text{bus}}$ sets all diagonal self-admittances $Y_{ii}$ equal to zero",
        "An off-diagonal entry $Y_{ij}$ is nonzero only if a direct branch connects bus $i$ to bus $j$, whereas $Z_{ij}$ reflects network-wide paths",
        "Because $Z_{\\text{bus}}$ ignores all shunt elements and transformer tap ratios"
      ],
      "answerIndex": 2,
      "solution": "Each bus in a real grid connects directly to only 2–4 neighbors, so most off-diagonal entries $Y_{ij} = -y_{ij}$ are zero (**sparse**). Inverting $Y_{\\text{bus}}$ couples every bus to every other bus through multi-hop paths, making $Z_{\\text{bus}}$ completely **full**. Therefore, **Choice C** is correct. Choice A fails because $Y_{\\text{bus}}$ has nonzero off-diagonals for every transmission line or transformer branch. Choice B fails because diagonal self-admittances $Y_{ii} = \\sum y_{ij} + y_{i0}$ are always nonzero. Choice D fails because $Z_{\\text{bus}}$ is the exact inverse of $Y_{\\text{bus}}$ and therefore includes all shunt and transformer elements.",
      "calculatorTip": "**$Y_{\\text{bus}}$** = sparse (great for load flow); **$Z_{\\text{bus}}$** = full, with $Z_{kk} = Z_{\\text{Th}}$ at bus $k$ (great for fault studies).",
      "trap": "Remember the sign convention: $Y_{ii} = +\\sum y_{\\text{connected}}$, while off-diagonal $Y_{ij} = -y_{ij}$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power Flow & Grid Operations"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "Ybus",
        "Zbus"
      ],
      "variantGroupId": "vg-k-pf-03"
    },
    {
      "id": "w2ee2-125",
      "number": 125,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Computation",
      "twistType": "Z-Matrix 3-Phase Fault",
      "sourceTag": "April 2026 Lead & PRC Topic K — Power System Analysis",
      "prompt": "A four-bus power network has a positive-sequence bus impedance matrix $Z_{\\text{bus}}$ whose diagonal element at Bus 3 is $Z_{33} = j0.30\\text{ p.u.}$ (and off-diagonal $Z_{13} = j0.18\\text{ p.u.}$). Neglecting prefault load currents with $V_f = 1.00\\angle 0^\\circ\\text{ p.u.}$, what is the subtransient three-phase fault current at Bus 3?",
      "choices": [
        "$-j5.56\\text{ p.u.}$",
        "$-j3.33\\text{ p.u.}$",
        "$-j2.08\\text{ p.u.}$",
        "$-j0.30\\text{ p.u.}$"
      ],
      "answerIndex": 1,
      "solution": "For a bolted three-phase fault at Bus $k$, the Thevenin driving-point impedance is simply the diagonal element $Z_{kk}$. Thus $I_{f,3} = \\frac{V_f}{Z_{33}} = \\frac{1.00\\angle 0^\\circ}{j0.30} = -j3.33\\text{ p.u.}$ Therefore, **Choice B** is correct. Choice A fails because -j5.56 p.u. divides by the transfer impedance $Z_{13} = j0.18$ instead of the driving-point impedance $Z_{33} = j0.30$. Choice C fails because -j2.08 p.u. adds $Z_{33} + Z_{13} = j0.48$ before dividing. Choice D fails because -j0.30 p.u. reports $Z_{33}$ instead of its reciprocal $1/Z_{33}$.",
      "calculatorTip": "Bolted fault at Bus $k$: $I_{f,k} = V_f / Z_{kk}$ (use the **diagonal** $Z_{kk}$!). Then Bus $i$ post-fault voltage is $V_i = V_f - Z_{ik} I_{f,k}$.",
      "trap": "Off-diagonal $Z_{ik}$ is used to find **post-fault voltages** at other buses, NOT to compute the fault current at Bus $k$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "Z-matrix",
        "3-phase fault"
      ],
      "variantGroupId": "vg-k-sym-04"
    },
    {
      "id": "w2ee2-126",
      "number": 126,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Computation",
      "twistType": "Per-Unit Base Conversion",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "A generator has a subtransient reactance of $X_d'' = 0.090\\text{ p.u.}$ on its own nameplate base of $30\\text{ MVA},\\; 13.2\\text{ kV}$. What is its reactance on a system base of $100\\text{ MVA},\\; 13.8\\text{ kV}$?",
      "choices": [
        "0.328 p.u.",
        "0.029 p.u.",
        "0.274 p.u.",
        "0.300 p.u."
      ],
      "answerIndex": 2,
      "solution": "Using $Z_{\\text{pu,new}} = Z_{\\text{pu,old}} \\left(\\frac{S_{\\text{new}}}{S_{\\text{old}}}\\right)\\left(\\frac{V_{\\text{old}}}{V_{\\text{new}}}\\right)^2 = 0.090\\left(\\frac{100}{30}\\right)\\left(\\frac{13.2}{13.8}\\right)^2 = 0.300(0.9149) = 0.2745 \\approx 0.274\\text{ p.u.}$ Therefore, **Choice C** is correct. Choice A fails because 0.328 p.u. inverts the voltage ratio to $(13.8/13.2)^2$. Choice B fails because 0.029 p.u. inverts the MVA ratio to $(30/100)$. Choice D fails because 0.300 p.u. ignores the voltage-base ratio $(13.2/13.8)^2$.",
      "calculatorTip": "Base change: **$S_{\\text{new}}/S_{\\text{old}}$** (linear) $\\times$ **$(V_{\\text{old}}/V_{\\text{new}})^2$** (inverted & squared!).",
      "trap": "Double-check the direction: **new** MVA on top, **old** kV on top (squared).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "per-unit",
        "base change"
      ],
      "variantGroupId": "vg-k-pu-01"
    },
    {
      "id": "w2ee2-127",
      "number": 127,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Computation",
      "twistType": "SLG Fault Current",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "A solidly grounded synchronous generator has sequence reactances $X_1 = 0.20\\text{ p.u.}$, $X_2 = 0.20\\text{ p.u.}$, and $X_0 = 0.05\\text{ p.u.}$ With prefault voltage $E_a = 1.00\\angle 0^\\circ\\text{ p.u.}$, what is the magnitude of a bolted **single-line-to-ground (SLG)** fault current at its terminals?",
      "choices": [
        "2.22 p.u.",
        "6.67 p.u.",
        "20.00 p.u.",
        "5.00 p.u."
      ],
      "answerIndex": 1,
      "solution": "For an SLG fault, sequence currents are equal: $I_{a1} = I_{a2} = I_{a0} = \\frac{E_a}{j(X_1 + X_2 + X_0)} = \\frac{1.00}{j(0.20 + 0.20 + 0.05)} = -j2.222\\text{ p.u.}$ Total fault current is $I_f = 3 I_{a0} = 3(2.222) = 6.67\\text{ p.u.}$ Therefore, **Choice B** is correct. Choice A fails because 2.22 p.u. is only the sequence current $I_{a0}$, forgetting to multiply by 3 for total phase fault current $I_f = 3 I_{a0}$. Choice C fails because 20.00 p.u. divides by $X_0 = 0.05$ alone. Choice D fails because 5.00 p.u. is the balanced three-phase fault current ($1.00 / 0.20$).",
      "calculatorTip": "SLG fault: $I_f = \\frac{3 E_a}{Z_1 + Z_2 + Z_0 + 3 Z_f}$ (note that when $X_0 < X_1$, SLG fault current $6.67\\text{ p.u.}$ actually **exceeds** 3-phase fault current $5.00\\text{ p.u.}$!).",
      "trap": "Never forget the factor of **$3$** in $I_f = 3 I_{a0}$!",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "SLG fault",
        "fault current"
      ],
      "variantGroupId": "vg-k-sym-05"
    },
    {
      "id": "w2ee2-128",
      "number": 128,
      "subtopic": "Symmetrical Components & Faults",
      "category": "Computation",
      "twistType": "Sequence Current Decomposition",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "The line currents of an ungrounded three-phase load are $I_a = 12\\angle 0^\\circ\\text{ A}$, $I_b = 6\\angle 180^\\circ\\text{ A}$, and $I_c = 6\\angle 180^\\circ\\text{ A}$. What are the zero-sequence ($I_{a0}$) and positive-sequence ($I_{a1}$) currents?",
      "choices": [
        "$I_{a0} = 0\\text{ A}$, $I_{a1} = 6.0\\angle 0^\\circ\\text{ A}$",
        "$I_{a0} = 0\\text{ A}$, $I_{a1} = 4.0\\angle 0^\\circ\\text{ A}$",
        "$I_{a0} = 4.0\\angle 0^\\circ\\text{ A}$, $I_{a1} = 6.0\\angle 0^\\circ\\text{ A}$",
        "$I_{a0} = 8.0\\angle 0^\\circ\\text{ A}$, $I_{a1} = 2.0\\angle 0^\\circ\\text{ A}$"
      ],
      "answerIndex": 0,
      "solution": "Zero-sequence current is $I_{a0} = \\frac{1}{3}(I_a + I_b + I_c) = \\frac{1}{3}(12 - 6 - 6) = 0\\text{ A}$. Using $a + a^2 = -1$, positive-sequence current is $I_{a1} = \\frac{1}{3}[12 + a(-6) + a^2(-6)] = \\frac{1}{3}[12 - 6(-1)] = \\frac{18}{3} = 6.0\\angle 0^\\circ\\text{ A}$. Therefore, **Choice A** is correct. Choice B fails because 4.0 A for $I_{a1}$ divides $12\\text{ A}$ by 3 while dropping the $a I_b + a^2 I_c$ terms. Choice C fails because 4.0 A subtracts $(12 - 6)$ without including $I_c = -6$, or ignores the $180^\\circ$ phase angle. Choice D fails because 8.0 A adds magnitudes $12 + 6 + 6 = 24$ divided by 3, ignoring the $180^\\circ$ signs.",
      "calculatorTip": "Use $1 + a + a^2 = 0 \\implies a + a^2 = -1$ whenever $I_b = I_c$ for an instant mental shortcut!",
      "trap": "Always treat $I_a, I_b, I_c$ as **phasors** (complex numbers), never scalar magnitudes.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Symmetrical Components & Faults"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "sequence currents",
        "a-operator"
      ],
      "variantGroupId": "vg-k-sym-06"
    },
    {
      "id": "w2ee2-129",
      "number": 129,
      "subtopic": "Transmission & Stability",
      "category": "Computation",
      "twistType": "Composite Conductor GMR",
      "sourceTag": "April 2026 Lead & PRC Topic K — Power System Analysis",
      "prompt": "A composite stranded conductor consists of **three** identical solid cylindrical strands of radius $r$ stacked touching each other in a straight **vertical** line ($d_{12} = d_{23} = 2r,\\; d_{13} = 4r$, with single-strand $r' = 0.7788r$). What is the geometric mean radius (GMR) of this 3-strand conductor?",
      "choices": [
        "$2.0000r$",
        "$2.1767r$",
        "$1.4605r$",
        "$1.7036r$"
      ],
      "answerIndex": 3,
      "solution": "Taking the $3^2 = 9$-th root of all 9 pairwise distances among the 3 strands: $\\text{GMR} = \\left[(0.7788r)^3 (2r)^4 (4r)^2\\right]^{1/9} = r\\left[0.4724 \\times 16 \\times 16\\right]^{1/9} = r(120.92)^{1/9} = 1.7036r$. Therefore, **Choice D** is correct. Choice A fails because 2.0000r takes the arithmetic radius without self-GMR $0.7788r$ and mutual distances. Choice B fails because 2.1767r corresponds to a **7-strand** concentric conductor, not a 3-strand vertical conductor. Choice C fails because 1.4605r corresponds to a **3-strand equilateral triangle** formation ($[(0.7788r)^3(2r)^6]^{1/9}$).",
      "calculatorTip": "For $n$ strands, multiply all $n^2$ distances ($n$ self-terms $0.7788r$ + $n(n-1)$ mutual center distances) and take the $n^2$-th root.",
      "trap": "Do not confuse 3-strand **vertical** ($1.7036r$, with $d_{13}=4r$) with 3-strand **equilateral** ($1.4605r$, all $d_{ij}=2r$).",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Transmission & Stability"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "GMR",
        "stranded conductor"
      ],
      "variantGroupId": "vg-k-line-03"
    },
    {
      "id": "w2ee2-130",
      "number": 130,
      "subtopic": "Transmission & Stability",
      "category": "Computation",
      "twistType": "Radial Feeder Voltage Drop",
      "sourceTag": "April 2026 Lead & PRC Topic K — Power System Analysis",
      "prompt": "A $6{,}000\\text{ V}$ DC radial feeder has a loop resistance of $0.05\\,\\Omega/\\text{km}$ and serves three loads measured from the sending end: $75\\text{ A}$ at $4\\text{ km}$ (Load A), $25\\text{ A}$ at $6\\text{ km}$ (Load B), and $50\\text{ A}$ at $10\\text{ km}$ (Load C). What is the voltage at **Load B**?",
      "choices": [
        "5,925.0 V",
        "5,962.5 V",
        "5,947.5 V",
        "5,970.0 V"
      ],
      "answerIndex": 1,
      "solution": "Section 1 ($0\\text{ to }4\\text{ km}$) carries $75 + 25 + 50 = 150\\text{ A}$, dropping $150(0.05)(4) = 30.0\\text{ V}$ ($V_A = 5{,}970.0\\text{ V}$). Section 2 ($4\\text{ to }6\\text{ km}$, length $2\\text{ km}$) carries $25 + 50 = 75\\text{ A}$, dropping $75(0.05)(2) = 7.5\\text{ V}$, so $V_B = 5{,}970.0 - 7.5 = 5{,}962.5\\text{ V}$. Therefore, **Choice B** is correct. Choice A fails because 5,925.0 V carries all $150\\text{ A}$ over the entire $10\\text{ km}$ length. Choice C fails because 5,947.5 V uses the full $6\\text{ km}$ distance from the source for Section 2 instead of the incremental $6 - 4 = 2\\text{ km}$. Choice D fails because 5,970.0 V is the voltage at Load A ($4\\text{ km}$), omitting the $4\\text{ to }6\\text{ km}$ drop.",
      "calculatorTip": "Sum cumulative current in each **segment** and multiply by the **incremental** segment distance ($\\Delta x$), never total distance from the source.",
      "trap": "Always check whether the given $\\Omega/\\text{km}$ is **one-way** (multiply by 2 for DC loop) or already **loop** resistance.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Transmission & Stability"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "radial feeder",
        "voltage drop"
      ],
      "variantGroupId": "vg-k-line-04"
    },
    {
      "id": "w2ee2-131",
      "number": 131,
      "subtopic": "Transmission & Stability",
      "category": "Computation",
      "twistType": "Line Power Transfer Limit",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "A lossless $230\\text{ kV}$ three-phase transmission line has a series inductive reactance of $X = 40.0\\,\\Omega/\\text{phase}$. If sending- and receiving-end line voltages are held at $V_S = 230\\text{ kV}$ and $V_R = 220\\text{ kV}$, what is the theoretical steady-state three-phase power transfer limit $P_{\\max}$?",
      "choices": [
        "2,191 MW",
        "1,265 MW",
        "730.3 MW",
        "421.7 MW"
      ],
      "answerIndex": 1,
      "solution": "Using line-to-line voltages directly in the three-phase power-angle formula, $P_{\\max,3\\phi} = \\frac{V_{S,LL} V_{R,LL}}{X_{\\text{ph}}} = \\frac{230 \\times 220}{40.0} = 1{,}265\\text{ MW}$ (occurring at $\\delta = 90^\\circ$). Therefore, **Choice B** is correct. Choice A fails because 2,191 MW multiplies by $\\sqrt{3}$. Choice C fails because 730.3 MW divides by $\\sqrt{3}$, mixing line-to-line and phase formulas. Choice D fails because 421.7 MW divides by 3 as if $V_{S,LL} V_{R,LL} / X$ were single-phase.",
      "calculatorTip": "When using **line-to-line** kV, the factor of $3$ cancels $(\\sqrt{3})^2$: $P_{\\max,3\\phi} = \\frac{V_{S,LL} V_{R,LL}}{X_{\\text{ph}}}$ directly in MW!",
      "trap": "Never multiply $\\frac{V_{S,LL} V_{R,LL}}{X_{\\text{ph}}}$ by $3$ or $\\sqrt{3}$—the $3$ is already built in.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Transmission & Stability"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "power transfer limit",
        "transmission line"
      ],
      "variantGroupId": "vg-k-stab-02"
    },
    {
      "id": "w2ee2-132",
      "number": 132,
      "subtopic": "Power System Protection",
      "category": "Computation",
      "twistType": "Current-Limiting Reactor Sizing",
      "sourceTag": "PRC Topic K — Power System Analysis",
      "prompt": "A $13.8\\text{ kV}$ substation bus has a bolted three-phase short-circuit level of $1{,}000\\text{ MVA}$. What series **current-limiting reactor** reactance (in ohms per phase) must be installed on an outgoing feeder to limit a feeder fault to $400\\text{ MVA}$?",
      "choices": [
        "$0.476\\,\\Omega$",
        "$0.190\\,\\Omega$",
        "$0.286\\,\\Omega$",
        "$0.114\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "On a $100\\text{ MVA}$ base ($Z_{\\text{base}} = 13.8^2 / 100 = 1.9044\\,\\Omega$), source reactance is $X_{\\text{sys}} = 100/1{,}000 = 0.10\\text{ p.u.}$ and target total reactance is $X_{\\text{tot}} = 100/400 = 0.25\\text{ p.u.}$ Required reactor reactance is $X_r = 0.25 - 0.10 = 0.15\\text{ p.u.} = 0.15(1.9044) = 0.286\\,\\Omega$. Therefore, **Choice C** is correct. Choice A fails because 0.476 Ω uses the total required $0.25\\text{ p.u.}$ without subtracting the existing $0.10\\text{ p.u.}$ source reactance. Choice B fails because 0.190 Ω uses only $X_{\\text{sys}} = 0.10\\text{ p.u.}$. Choice D fails because 0.114 Ω divides $100/1{,}400$ or miscalculates $Z_{\\text{base}}$.",
      "calculatorTip": "Shortcut in ohms: $X_{\\text{reactor}} = V_{LL,\\text{kV}}^2 \\left(\\frac{1}{S_{\\text{target,MVA}}} - \\frac{1}{S_{\\text{bus,MVA}}}\\right)$.",
      "trap": "Never forget to **subtract** the upstream system impedance $1/S_{\\text{bus}}$ from the total required impedance $1/S_{\\text{target}}$.",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis",
        "Power System Protection"
      ],
      "prcTopic": "K. Power System Analysis",
      "secondaryTags": [
        "current-limiting reactor",
        "fault MVA"
      ],
      "variantGroupId": "vg-k-prot-03"
    }
  ]
});
