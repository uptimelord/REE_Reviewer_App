window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_ee10_illum_pec",
  "title": "EE 10: Illumination, PEC & Power Laws (Top-1 Drill)",
  "shortTitle": "Illumination, PEC & Power Laws",
  "subject": "EE Professional Subjects",
  "weekTag": "Top-1 Mastery · EE 10",
  "recommendedMinutes": 50,
  "description": "30 Python-verified REE board drills spanning illumination physics & Lumen-method design, PEC 2017 conductor sizing/derating/conduit fill/grounding/clearances/definitions, and Philippine power laws (R.A. 7920, R.A. 9136 EPIRA, R.A. 11285, R.A. 7832).",
  "codes": {
    "Illumination, PEC & Power Laws": "EE 10"
  },
  "questions": [
    {
      "id": "ee10-01",
      "number": 1,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "Inverse-Square Balance",
      "sourceTag": "Excel EE 10 · Q24 & Q34",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "Two point lamps rated $5\\text{ cd}$ and $20\\text{ cd}$ are placed $150\\text{ cm}$ apart facing a two-sided photometer screen between them. At what exact point between the two lamps will both sides of the screen receive **equal illumination**?",
      "choices": [
        "$50\\text{ cm}$ from the $20\\text{ cd}$ lamp",
        "$75\\text{ cm}$ from the $5\\text{ cd}$ lamp",
        "$50\\text{ cm}$ from the $5\\text{ cd}$ lamp",
        "$30\\text{ cm}$ from the $5\\text{ cd}$ lamp"
      ],
      "answerIndex": 2,
      "solution": "Let $x$ be the distance from the weaker $5\\text{ cd}$ lamp, so the distance from the $20\\text{ cd}$ lamp is $(150 - x)$. Set illuminances equal via the inverse-square law: $$\\frac{5}{x^2} = \\frac{20}{(150 - x)^2} \\implies \\frac{150 - x}{x} = \\sqrt{\\frac{20}{5}} = 2 \\implies 150 - x = 2x \\implies x = \\mathbf{50\\text{ cm}\\text{ from the }5\\text{ cd}\\text{ lamp}}.$$ (Intuition check: the screen MUST sit closer to the dimmer $5\\text{ cd}$ lamp—at $50\\text{ cm}$ vs $100\\text{ cm}$, the $4\\times$ stronger lamp sits $2\\times$ farther away so $1/2^2 = 1/4$ cancels exactly!)",
      "calculatorTip": "Fast formula: $x = \\frac{D}{1 + \\sqrt{I_2 / I_1}} = \\frac{150}{1 + \\sqrt{4}} = 50\\text{ cm}$ from Lamp 1 ($I_1$).",
      "trap": "Choice A (`50 cm from the 20 cd lamp`) puts the screen closer to the BRIGHTER bulb—always verify the dimmer bulb has the shorter distance!"
    },
    {
      "id": "ee10-02",
      "number": 2,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "Inverse-Square Scaling",
      "sourceTag": "Excel EE 10 · Photometry Core",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "A $100\\text{ cd}$ point lamp positioned $4.0\\text{ m}$ directly above a workbench gives the exact required illuminance. If it is replaced by a $225\\text{ cd}$ lamp, how far above the workbench should the new lamp be mounted to maintain the **same illuminance**?",
      "choices": [
        "$6.0\\text{ m}$",
        "$2.67\\text{ m}$",
        "$9.0\\text{ m}$",
        "$5.25\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "By the inverse-square law $E = I / r^2$, keeping $E$ constant requires $\\frac{I_1}{r_1^2} = \\frac{I_2}{r_2^2}$: $$r_2 = r_1\\sqrt{\\frac{I_2}{I_1}} = 4.0\\sqrt{\\frac{225}{100}} = 4.0(1.5) = \\mathbf{6.0\\text{ m}}.$$ (Physical sanity check: a brighter $225\\text{ cd}$ lamp MUST be mounted **farther away** than $4.0\\text{ m}$ to keep brightness unchanged!)",
      "calculatorTip": "Key `4 * sqrt(225 / 100) = 6.0`—always confirm $r_2 > r_1$ whenever $I_2 > I_1$!",
      "trap": "Inverting the ratio to $4\\sqrt{100/225} = 2.67\\text{ m}$ (Choice B) moves a brighter lamp closer, which would blast the desk with over $5\\times$ too much light!"
    },
    {
      "id": "ee10-03",
      "number": 3,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "Cosine-Cubed Law",
      "sourceTag": "Excel EE 10 · Q32",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "A lamp emitting $200\\text{ cd}$ uniformly below the horizontal plane is suspended $3\\text{ m}$ above a flat floor. Calculate the horizontal illuminance on the floor at a point $3\\text{ m}$ away from the vertical axis directly under the lamp.",
      "choices": [
        "$22.22\\text{ lux}$",
        "$11.11\\text{ lux}$",
        "$15.71\\text{ lux}$",
        "$7.86\\text{ lux}$"
      ],
      "answerIndex": 3,
      "solution": "With mounting height $h = 3\\text{ m}$ and horizontal offset $d = 3\\text{ m}$, the ray tilts at $\\theta = \\tan^{-1}(3/3) = 45^\\circ$ (slant distance $r = \\sqrt{3^2 + 3^2} = 4.243\\text{ m}$, $\\cos 45^\\circ = 0.7071$). By Lambert's Cosine Law for a horizontal surface: $$E_H = \\frac{I}{h^2}\\cos^3\\theta = \\frac{200}{3^2}\\left(\\frac{1}{\\sqrt{2}}\\right)^3 = 22.222(0.35355) \\approx \\mathbf{7.86\\text{ lux}}.$$",
      "calculatorTip": "Zero-trig shortcut: $E_H = \\frac{I\\,h}{(h^2 + d^2)^{3/2}} = \\frac{200 \\times 3}{18^{1.5}} = 7.86\\text{ lux}$!",
      "trap": "Using $\\cos\\theta$ instead of $\\cos^3\\theta$ gives $15.71\\text{ lux}$ (Choice C), and using $I/r^2$ without tilting gives $11.11\\text{ lux}$ (Choice B)!"
    },
    {
      "id": "ee10-04",
      "number": 4,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "Unit Conversion",
      "sourceTag": "Excel EE 10 · Q25",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "An inspection bench requires a maintained illuminance of $100\\text{ foot-candles (fc)}$. Express this required illuminance in SI units (**lux**).",
      "choices": [
        "$9.29\\text{ lux}$",
        "$1{,}076.4\\text{ lux}$",
        "$100.0\\text{ lux}$",
        "$328.1\\text{ lux}$"
      ],
      "answerIndex": 1,
      "solution": "Because $1\\text{ fc} = 1\\text{ lm/ft}^2$ and $1\\text{ m}^2 = (3.28084\\text{ ft})^2 = 10.7639\\text{ ft}^2$, we have **$1\\text{ fc} = 10.7639\\text{ lux}$**. Multiplying gives: $$E = 100\\text{ fc} \\times 10.7639\\frac{\\text{lux}}{\\text{fc}} = \\mathbf{1{,}076.4\\text{ lux}}.$$",
      "calculatorTip": "Remember **$1\\text{ fc} \\approx 10.76\\text{ lux}$**—multiply by $10.764$ going `fc -> lux`, divide going `lux -> fc`!",
      "trap": "Dividing by $10.764$ instead of multiplying gives $9.29\\text{ lux}$ (Choice A); multiplying by $3.281$ forgets to square the feet-per-meter conversion (Choice D)!"
    },
    {
      "id": "ee10-05",
      "number": 5,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "MSCP & Efficacy",
      "sourceTag": "Excel EE 10 · Notes & Q28",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "A $100\\text{ W}$ gas-filled incandescent lamp emits a total luminous flux of $1{,}256.6\\text{ lumens}$ uniformly in all directions. Calculate its **Mean Spherical Candle Power (MSCP)** and its **luminous efficacy**.",
      "choices": [
        "$\\text{MSCP} = 100.0\\text{ cd},\\; \\eta_L = 12.57\\text{ lm/W}$",
        "$\\text{MSCP} = 200.0\\text{ cd},\\; \\eta_L = 12.57\\text{ lm/W}$",
        "$\\text{MSCP} = 100.0\\text{ cd},\\; \\eta_L = 1.00\\text{ lm/W}$",
        "$\\text{MSCP} = 400.0\\text{ cd},\\; \\eta_L = 125.7\\text{ lm/W}$"
      ],
      "answerIndex": 0,
      "solution": "A full sphere contains $4\\pi$ steradians, so Mean Spherical Candle Power is: $$\\text{MSCP} = \\frac{\\Phi}{4\\pi} = \\frac{1{,}256.64}{4\\pi} = \\mathbf{100.0\\text{ cd}}.$$ Luminous efficacy (specific output) is total lumens divided by electrical Watts: $$\\eta_L = \\frac{\\Phi}{P} = \\frac{1{,}256.64\\text{ lm}}{100\\text{ W}} \\approx \\mathbf{12.57\\text{ lm/W}}.$$",
      "calculatorTip": "Spot the classic check: $4\\pi \\approx 12.566$, so $100\\text{ cd}$ isotropic emits $1{,}256.6\\text{ lm}$ (matching Excel's `~1,200 lm` benchmark for a `100 W` gas-filled lamp!).",
      "trap": "Dividing by $2\\pi$ instead of $4\\pi$ gives **MHSCP** ($200\\text{ cd}$, Choice B) rather than full-sphere **MSCP**!"
    },
    {
      "id": "ee10-06",
      "number": 6,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "Lumen Method",
      "sourceTag": "Excel EE 10 · Illumination Notes",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "A classroom measuring $15\\text{ m} \\times 10\\text{ m}$ requires a maintained illuminance of $400\\text{ lux}$. Each ceiling luminaire houses **2 lamps** rated $3{,}000\\text{ lumens}$ per lamp, with Coefficient of Utilization $\\text{CU} = 0.60$ and Maintenance Factor $\\text{MF} = 0.75$. What is the **minimum integer number of luminaires** required?",
      "choices": [
        "$45\\text{ luminaires}$",
        "$13\\text{ luminaires}$",
        "$23\\text{ luminaires}$",
        "$17\\text{ luminaires}$"
      ],
      "answerIndex": 2,
      "solution": "Room area is $A = 15 \\times 10 = 150\\text{ m}^2$. Apply the Lumen (Flux) Method: $$N = \\frac{E \\cdot A}{\\Phi_{\\text{lamp}} \\cdot n \\cdot \\text{CU} \\cdot \\text{MF}} = \\frac{400 \\times 150}{3{,}000 \\times 2 \\times 0.60 \\times 0.75} = \\frac{60{,}000}{2{,}700} = 22.22.$$ To guarantee at least $400\\text{ lux}$ maintained, always round UP to **$23\\text{ luminaires}$** (or a neat $4 \\times 6 = 24$ grid in practice).",
      "calculatorTip": "Double-check the denominator includes `$n = 2$` lamps per luminaire—forgetting $n = 2$ doubles the answer to `45` (Choice A)!",
      "trap": "Putting $\\text{MF} = 0.75$ in the **numerator** instead of the denominator shrinks the result to $12.5 \\to 13$ (Choice B) and severely under-lights the room!"
    },
    {
      "id": "ee10-07",
      "number": 7,
      "subtopic": "Illumination & Lighting Design",
      "category": "Computation",
      "twistType": "Room Index & SHR",
      "sourceTag": "Illumination Design Core",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "An office is $16\\text{ m}$ long by $12\\text{ m}$ wide, with luminaires mounted $h_m = 3.0\\text{ m}$ above the work plane. If the fixture's maximum Space-to-Height Ratio is $\\text{SHR}_{\\max} = 1.4$, compute the **Room Index ($K$)** and the **maximum permitted center-to-center spacing ($S_{\\max}$)** between adjacent fixtures.",
      "choices": [
        "$K = 2.18,\\; S_{\\max} = 4.20\\text{ m}$",
        "$K = 2.29,\\; S_{\\max} = 4.20\\text{ m}$",
        "$K = 2.29,\\; S_{\\max} = 2.14\\text{ m}$",
        "$K = 4.57,\\; S_{\\max} = 4.20\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Compute the Room Index $K$: $$K = \\frac{L \\cdot W}{h_m (L + W)} = \\frac{16 \\times 12}{3.0 (16 + 12)} = \\frac{192}{84} \\approx \\mathbf{2.29}.$$ From $\\text{SHR} = S / h_m \\le \\text{SHR}_{\\max}$, maximum allowed spacing is: $$S_{\\max} = \\text{SHR}_{\\max} \\times h_m = 1.4 \\times 3.0 = \\mathbf{4.20\\text{ m}}.$$",
      "calculatorTip": "Remember $K = \\frac{LW}{h_m(L+W)}$ and $\\text{RCR} = 5/K$; check $S_{\\max} = \\text{SHR}_{\\max} \\cdot h_m$ is larger than $h_m$ when $\\text{SHR}_{\\max} > 1$!",
      "trap": "Dividing $h_m$ by $\\text{SHR}_{\\max}$ ($3.0 / 1.4 = 2.14\\text{ m}$, Choice C) flips the Space-to-Height Ratio upside down!"
    },
    {
      "id": "ee10-08",
      "number": 8,
      "subtopic": "Illumination & Lighting Design",
      "category": "Concept / Tiebreaker",
      "twistType": "Lighting Theory Quartet",
      "sourceTag": "Excel EE 10 · Q21, Q22, Q26, Q33",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "Which statement about photometry and interior lighting quality is **COMPLETELY ACCURATE**?",
      "choices": [
        "A radiometer compares lamp candle powers; solid angle is in radians; ideal `10:3:1` brightness ratio is Background/Task/Surroundings.",
        "White phosphor inside a fluorescent tube only extends electrode life; solid angle is in steradians; `10:3:1` is Surroundings/Background/Task.",
        "White phosphor inside a fluorescent tube creates visible light by secondary emission; solid angle is in steradians; `10:3:1` is Task/Background/Surroundings.",
        "A photometer measures ballast watts directly; Lambert's cosine law says horizontal illuminance scales with the sine of the incidence angle."
      ],
      "answerIndex": 2,
      "solution": "Every single part of Choice C is verified directly in Excel EE 10: (1) **White phosphor powder** absorbs invisible UV from the mercury discharge and emits visible white light via **secondary emission** (Q26); (2) 3D **solid angle** is expressed in **steradians (sr)** (Q22) and candle powers are compared with a **photometer** (Q21); (3) The optimal visual luminance contrast of **`10 : 3 : 1`** puts the **Task** brightest (`10`), immediate **Background** mid-level (`3`), and general **Surroundings** softest (`1`) (Q33)!",
      "calculatorTip": "Lock in the descending visual hierarchy **`10 : 3 : 1` = Task $\\to$ Background $\\to$ Surroundings**—the work task is always the brightest object in view!",
      "trap": "Remember Excel Q27 as well: surface illumination is proportional to the **cosine** (NOT sine!) of the angle between the surface normal and the light ray!"
    },
    {
      "id": "ee10-09",
      "number": 9,
      "subtopic": "Illumination & Lighting Design",
      "category": "Concept / Tiebreaker",
      "twistType": "Maintenance Factor & Zonal Cavity",
      "sourceTag": "Excel EE 10 · Q29–30 & Notes",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Illumination & Lighting Design"
      ],
      "prompt": "In lighting design, what physical effects does the **Maintenance Factor (MF)** account for, and what is its typical range from clean, well-maintained interiors down to dirty, poorly cleaned spaces?",
      "choices": [
        "Depreciation in luminaire capital cost and utility wiring maintenance; typical range `0.9` down to `0.6`.",
        "Ballast warm-up delay, line voltage sag, and starter thermal losses only; typical range `0.6` down to `0.5`.",
        "Surface reflectance of room floor tiles and ceiling cavity absorption only; typical range `0.8` down to `0.6`.",
        "Dust/dirt accumulation plus gradual fall in lamp lumen output over life; typical range `0.8` down to `0.4`."
      ],
      "answerIndex": 3,
      "solution": "**Maintenance Factor (MF)** (also called Light Loss Factor, LLF) accounts for **effects of dust/dirt on lamps and room surfaces PLUS the natural drop in lamp lumen output during its operating life** (Excel EE 10 Q29). Typical design values run from about **`0.8`** for clean, well-maintained air-conditioned rooms down to **`0.4`** for dirty industrial environments with poor cleaning schedules (Excel EE 10 Q30).",
      "calculatorTip": "Also know the three stacked spaces in the **Zonal Cavity Method**: **Ceiling Cavity** (above luminaires), **Room Cavity** (luminaires to work plane), and **Floor Cavity** (work plane to floor).",
      "trap": "Maintenance Factor has **nothing** to do with financial/capital depreciation (Choice A)!"
    },
    {
      "id": "ee10-10",
      "number": 10,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "125% Continuous Rule",
      "sourceTag": "Excel EE 10 · PEC Q9 & Q26",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "A commercial feeder supplies a $20\\text{ A}$ **continuous lighting load** (running 10 hours daily) and a $12\\text{ A}$ **non-continuous appliance load**. Under PEC 2017, what is the minimum required feeder conductor ampacity?",
      "choices": [
        "$37.0\\text{ A}$",
        "$32.0\\text{ A}$",
        "$40.0\\text{ A}$",
        "$35.0\\text{ A}$"
      ],
      "answerIndex": 0,
      "solution": "PEC defines a **continuous load** as one expected to continue at maximum current for **$3\\text{ hours}$ or more**, requiring **$125\\%$** of the continuous load plus **$100\\%$** of the non-continuous load: $$I_{\\text{min}} = 1.25(20\\text{ A}) + 1.00(12\\text{ A}) = 25.0 + 12.0 = \\mathbf{37.0\\text{ A}}.$$ (Likewise, for a pure continuous $25\\text{ A}$ space heater—Excel PEC Q26—minimum branch rating is $1.25 \\times 25 = 31.25\\text{ A}$.)",
      "calculatorTip": "Always multiply ONLY the continuous portion by $1.25$ and keep the non-continuous portion at $1.00$!",
      "trap": "Multiplying the whole $32\\text{ A}$ by $1.25$ gives $40.0\\text{ A}$ (Choice C), while forgetting $1.25$ completely gives $32.0\\text{ A}$ (Choice B)!"
    },
    {
      "id": "ee10-11",
      "number": 11,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "Multi-Motor Feeder",
      "sourceTag": "PEC Article 4.30 · Motor Feeders",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "One feeder supplies three continuous-duty 3-phase induction motors with PEC table full-load currents (FLAs) of $34\\text{ A}$, $22\\text{ A}$, and $14\\text{ A}$. What is the **minimum required ampacity** of the feeder conductors under PEC?",
      "choices": [
        "$87.5\\text{ A}$",
        "$70.0\\text{ A}$",
        "$78.5\\text{ A}$",
        "$91.0\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "For a feeder supplying two or more motors, PEC requires **$125\\%$ of the SINGLE LARGEST motor FLA plus $100\\%$ of all remaining motors' FLAs**: $$I_{\\text{feeder}} = 1.25(34) + 22 + 14 = 42.5 + 36.0 = \\mathbf{78.5\\text{ A}}.$$",
      "calculatorTip": "Fast shortcut: add all FLAs ($34 + 22 + 14 = 70\\text{ A}$) and tack on $+25\\%$ of the biggest one ($0.25 \\times 34 = 8.5\\text{ A}$) $\\to 78.5\\text{ A}$!",
      "trap": "Applying $125\\%$ to ALL three motors ($1.25 \\times 70 = 87.5\\text{ A}$, Choice A) is the most common multi-motor exam error!"
    },
    {
      "id": "ee10-12",
      "number": 12,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "Motor + Heating Combo",
      "sourceTag": "Excel EE 10 · PEC Q21",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "A commercial appliance has a continuous-duty $10\\text{ A}$ motor load combined with a $12\\text{ A}$ continuous electric heating element on the same branch circuit. Under PEC rules, what is the minimum required ampacity of the branch circuit conductors?",
      "choices": [
        "$22.0\\text{ A}$",
        "$24.5\\text{ A}$",
        "$25.0\\text{ A}$",
        "$27.5\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Both the single motor ($125\\%$ of FLA) AND the continuous heating element ($125\\%$ of continuous load) require the $125\\%$ factor: $$I_{\\text{min}} = 1.25(10\\text{ A}) + 1.25(12\\text{ A}) = 12.5 + 15.0 = \\mathbf{27.5\\text{ A}}.$$ (Directly matches Excel PEC Q21!)",
      "calculatorTip": "When both loads are continuous/motor, $1.25(10 + 12) = 1.25(22) = 27.5\\text{ A}$ directly.",
      "trap": "Taking $125\\%$ on the motor only ($12.5 + 12 = 24.5\\text{ A}$, Choice B) ignores that fixed electric space/appliance heating loads are treated as continuous ($125\\%$)!"
    },
    {
      "id": "ee10-13",
      "number": 13,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "Motor Branch OCPD",
      "sourceTag": "Excel EE 10 · PEC Notes p.3",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "A 3-phase squirrel-cage induction motor has a PEC table full-load current of $24\\text{ A}$. Using standard PEC branch-circuit short-circuit and ground-fault percentages (`250%` inverse-time CB; `300%` non-time-delay fuse), what are the maximum allowable ratings before stepping up to a standard size?",
      "choices": [
        "$60\\text{ A}$ inverse-time CB and $72\\text{ A}$ (next standard $80\\text{ A}$) NTD fuse",
        "$30\\text{ A}$ inverse-time CB and $42\\text{ A}$ (next standard $45\\text{ A}$) NTD fuse",
        "$42\\text{ A}$ inverse-time CB and $60\\text{ A}$ NTD fuse",
        "$72\\text{ A}$ inverse-time CB and $60\\text{ A}$ NTD fuse"
      ],
      "answerIndex": 0,
      "solution": "Per PEC Table 4.30.4.2 (and Excel PEC Notes p.3) for squirrel-cage motors: Inverse-time (thermal-magnetic) circuit breaker: $250\\% \\times 24\\text{ A} = \\mathbf{60\\text{ A}}$ (already a standard rating!). Non-time-delay (NTD) fuse: $300\\% \\times 24\\text{ A} = \\mathbf{72\\text{ A}}$, which PEC allows stepping up to the next standard rating of **$80\\text{ A}$**.",
      "calculatorTip": "Memorize the 3 motor OCPD multipliers: **175%** dual-element time-delay fuse, **250%** inverse-time CB, **300%** non-time-delay fuse!",
      "trap": "Choice B ($30\\text{ A} = 125\\%$) sizes the **branch conductor**, NOT the short-circuit breaker—a $30\\text{ A}$ breaker would trip immediately on $6\\times$ motor starting inrush!"
    },
    {
      "id": "ee10-14",
      "number": 14,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "115% Generator & Hermetic Rule",
      "sourceTag": "Excel EE 10 · Q16 & PEC Q22, Q27",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "What is the PEC minimum conductor ampacity from a $25\\text{ A}$ nameplate **generator** to its first overcurrent device, AND the minimum branch **disconnecting means** rating for a $10\\text{ A}$ rated-load-current **hermetic motor-compressor**?",
      "choices": [
        "$28.75\\text{ A}$ (generator leads) and $11.5\\text{ A}$ (hermetic disconnect)",
        "$31.25\\text{ A}$ (generator leads) and $12.5\\text{ A}$ (hermetic disconnect)",
        "$28.75\\text{ A}$ (generator leads) and $12.5\\text{ A}$ (hermetic disconnect)",
        "$31.25\\text{ A}$ (generator leads) and $11.5\\text{ A}$ (hermetic disconnect)"
      ],
      "answerIndex": 0,
      "solution": "Both rules share the exact **`115%`** PEC multiplier! (1) Conductors from generator terminals to the first overcurrent device: $115\\% \\times 25\\text{ A} = \\mathbf{28.75\\text{ A}}$ (Excel EE 10 Q16). (2) Branch disconnecting means for a hermetic refrigerant motor-compressor: $115\\% \\times 10\\text{ A} = \\mathbf{11.5\\text{ A}}$ (Excel PEC Q22 & Q27).",
      "calculatorTip": "Tie these two together in memory: **Generator leads = `115%`** AND **Hermetic compressor disconnect = `115%`**!",
      "trap": "Reflexively applying the motor/continuous **`125%`** rule yields Choice B (`31.25 A` and `12.5 A`)—a favorite Top-1 tiebreaker trap!"
    },
    {
      "id": "ee10-15",
      "number": 15,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "3-Phase Voltage Drop",
      "sourceTag": "PEC Article 2.10 / 2.15 · Voltage Drop",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "A 3-phase, $400\\text{ V}$ balanced feeder carries $40\\text{ A}$ over a one-way length of $50\\text{ m}$ using $14\\text{ mm}^2$ copper conductors ($\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$, reactance neglected). Compute the line-to-line voltage drop and check compliance with PEC voltage drop recommendations.",
      "choices": [
        "$V_d = 4.91\\text{ V}$ ($1.23\\%$); exceeds the $1\\%$ feeder / $3\\%$ total PEC voltage-drop limit",
        "$V_d = 8.52\\text{ V}$ ($2.13\\%$); fails because PEC caps total feeder voltage drop at $2\\%$",
        "$V_d = 2.46\\text{ V}$ ($0.61\\%$); passes the $3\\%$ feeder / $5\\%$ total PEC voltage-drop limit",
        "$V_d = 4.26\\text{ V}$ ($1.06\\%$); safely passes the $3\\%$ feeder / $5\\%$ total PEC limits"
      ],
      "answerIndex": 3,
      "solution": "For a balanced 3-phase circuit, the voltage-drop multiplier is **$\\sqrt{3}$** (NOT $2$!): $$V_{d,3\\phi} = \\frac{\\sqrt{3}\\,\\rho L I}{A} = \\frac{\\sqrt{3}(1.72\\times 10^{-8})(50)(40)}{14\\times 10^{-6}} = \\mathbf{4.26\\text{ V}}.$$ Percentage voltage drop: $\\%V_d = \\frac{4.26}{400}\\times 100\\% = \\mathbf{1.06\\%}$. Under PEC Informational Notes, voltage drop should not exceed **$3\\%$** for a branch circuit or feeder alone, and **$5\\%$** combined total (feeder + branch)—so $1.06\\%$ passes cleanly!",
      "calculatorTip": "Compare the two multipliers carefully: **1-phase = $2\\rho L I / A$**, **3-phase = $\\sqrt{3}\\,\\rho L I / A$** (with one-way length $L$!).",
      "trap": "Using factor $2$ (1-phase formula) gives $4.91\\text{ V}$ (Choice A); doubling one-way $L$ gives $8.52\\text{ V}$ (Choice B)!"
    },
    {
      "id": "ee10-16",
      "number": 16,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "Temp & Bundle Derating",
      "sourceTag": "Excel EE 10 · Q11 + PEC 3.10",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "A $75^\\circ\\text{C}$ THWN copper wire has a base PEC table ampacity of $65\\text{ A}$ at $30^\\circ\\text{C}$ ambient. If **7 current-carrying conductors** (plus 1 green ground wire) are pulled together in one conduit running through a $40^\\circ\\text{C}$ mechanical room ($f_{\\text{temp}} = 0.88$, `7–9` wires $f_{\\text{bundle}} = 0.70$), what is its derated ampacity—and what is the maximum number of current-carrying wires allowed with **no** bundle derating?",
      "choices": [
        "$40.04\\text{ A}$; max `3` wires without derating",
        "$57.20\\text{ A}$; max `2` wires without derating",
        "$34.32\\text{ A}$; max `3` wires without derating",
        "$45.76\\text{ A}$; max `4` wires without derating"
      ],
      "answerIndex": 0,
      "solution": "First verify conductor count: the green equipment grounding conductor does **NOT** count as current-carrying, so there are **$7$** current-carrying conductors (`7–9` tier $\\to f_{\\text{bundle}} = 0.70$). Multiply base ampacity by BOTH temperature and bundle factors: $$I_{\\text{adj}} = 65\\text{ A} \\times 0.88 \\times 0.70 = \\mathbf{40.04\\text{ A}}.$$ Under PEC (and Excel EE 10 Q11), up to **`3`** current-carrying conductors in a raceway require **zero** bundle derating (`4+` wires trigger derating!).",
      "calculatorTip": "Memorize key PEC bundle tiers: `1–3` = `100%`, `4–6` = `80%`, `7–9` = `70%`, `10–20` = `50%`!",
      "trap": "Using the `4–6` tier (`0.80`) gives $45.76\\text{ A}$ (Choice D); skipping bundle derating gives $57.20\\text{ A}$ (Choice B)!"
    },
    {
      "id": "ee10-17",
      "number": 17,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "Conduit Fill 31% Paradox",
      "sourceTag": "PEC Chapter 9 Table 1",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "Exactly **2 insulated conductors**, each with an overall insulated cross-sectional area of $35\\text{ mm}^2$, are proposed to be pulled inside a $20\\text{ mm}$ conduit having an internal area of $214\\text{ mm}^2$. Calculate the percent conduit fill and state whether it passes PEC Chapter 9.",
      "choices": [
        "$32.7\\%$ — PASSES PEC because the 2-wire conduit fill limit is $35\\%$ of internal area",
        "$16.4\\%$ — PASSES PEC because the 2-wire conduit fill limit is $53\\%$ of internal area",
        "$32.7\\%$ — FAILS PEC because the 2-wire conduit fill limit is $31\\%$ of internal area",
        "$32.7\\%$ — PASSES PEC because all multi-conductor raceways allow up to $40\\%$ fill"
      ],
      "answerIndex": 2,
      "solution": "Compute actual conduit fill percentage: $$\\%\\text{Fill} = \\frac{2 \\times 35\\text{ mm}^2}{214\\text{ mm}^2} \\times 100\\% = \\frac{70}{214} \\times 100\\% = \\mathbf{32.7\\%}.$$ Under PEC Chapter 9 Table 1, maximum conduit fill is **`53%` for 1 wire**, **`31%` for 2 wires**, and **`40%` for 3 or more wires**. Because $32.7\\% > 31\\%$, this 2-wire pull **FAILS** PEC due to jamming risk around bends—you must use the next larger conduit!",
      "calculatorTip": "Lock in **`53% / 31% / 40%`** for `1 / 2 / 3+` conductors—2 wires have the STRICTEST fill limit!",
      "trap": "Assuming `40%` applies to `2` conductors (Choice D) is the #1 conduit-fill trap on the board exam!"
    },
    {
      "id": "ee10-18",
      "number": 18,
      "subtopic": "PEC Conductor Sizing & Protection",
      "category": "Computation",
      "twistType": "Lighting Area & Demand Factor",
      "sourceTag": "Excel EE 10 · PEC Notes p.3 & Q14",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Conductor Sizing & Protection"
      ],
      "prompt": "A single-family residential dwelling has a habitable floor area of $250\\text{ m}^2$ (excluding porches and garages). Using the PEC residential unit lighting load ($24\\text{ VA/m}^2$) and standard dwelling demand factors (`100%` for the first $3{,}000\\text{ VA}$, `35%` for the remainder up to $120{,}000\\text{ VA}$), find the **net demand general lighting load**.",
      "choices": [
        "$2{,}100\\text{ VA}$",
        "$4{,}400\\text{ VA}$",
        "$6{,}000\\text{ VA}$",
        "$4{,}050\\text{ VA}$"
      ],
      "answerIndex": 3,
      "solution": "Connected residential general lighting load: $250\\text{ m}^2 \\times 24\\text{ VA/m}^2 = 6{,}000\\text{ VA}$. Apply PEC dwelling demand factors (Table 2.20.3.3): First $3{,}000\\text{ VA}$ at $100\\% = 3{,}000\\text{ VA}$; remaining $(6{,}000 - 3{,}000) = 3{,}000\\text{ VA}$ at $35\\% = 1{,}050\\text{ VA}$. Total net demand load: $$3{,}000 + 1{,}050 = \\mathbf{4{,}050\\text{ VA}}.$$",
      "calculatorTip": "Memorize the 3 Excel PEC Table 2.20.2.3 unit loads: **Residential = `24 VA/m²`**, **Office = `28 VA/m²`**, **Industrial = `16 VA/m²`**!",
      "trap": "Applying `35%` to the entire $6{,}000\\text{ VA}$ ($2{,}100\\text{ VA}$, Choice A) forgets the mandatory `100%` tier on the first $3{,}000\\text{ VA}$!"
    },
    {
      "id": "ee10-19",
      "number": 19,
      "subtopic": "PEC Definitions, Grounding & Clearances",
      "category": "Concept / Tiebreaker",
      "twistType": "Official PEC Definitions",
      "sourceTag": "PEC 2017 · Article 1.1",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Definitions, Grounding & Clearances"
      ],
      "prompt": "Under Article 1.1 of the Philippine Electrical Code (PEC), which set of official definitions is matched **with 100% accuracy**?",
      "choices": [
        "Approved = suitable for a location; Identified = lab-stickered; Listed = contractor-signed; Labeled = acceptable to the AHJ.",
        "Approved = acceptable to the AHJ; Identified = suitable for a specific use; Listed = on a lab's published list; Labeled = bears an attached mark.",
        "Approved = published in a lab catalog; Identified = green-tagged; Listed = accepted by OBO; Labeled = reachable by ladder.",
        "Approved = accepted by the owner; Identified = rated below 600 V; Listed = inspected by the utility; Labeled = locked inside an enclosure."
      ],
      "answerIndex": 1,
      "solution": "Choice B matches PEC 2017 Article 1.1 word-for-word: **Approved** = acceptable to the Authority Having Jurisdiction (OBO/EE); **Identified** = recognizable as suitable for a specific purpose, use, or environment; **Listed** = included in a published list by an accredited testing/evaluation organization; **Labeled** = equipment bearing an attached label, symbol, or identifying mark of a certifying organization. And **Readily Accessible** means reachable **quickly without** climbing, removing obstacles, or using portable ladders!",
      "calculatorTip": "Use the 4 one-word memory anchors: **Approved = Authority**, **Identified = Suitable**, **Listed = Published List**, **Labeled = Physical Mark**.",
      "trap": "Students constantly confuse **Approved** (the local Building Official/AHJ) with **Listed/Labeled** (an accredited testing lab like UL/BPS)!"
    },
    {
      "id": "ee10-20",
      "number": 20,
      "subtopic": "PEC Definitions, Grounding & Clearances",
      "category": "Concept / Tiebreaker",
      "twistType": "Grounding vs Bonding Rules",
      "sourceTag": "Excel EE 10 · Q5 & PEC Q15, Q19, Q24–25",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Definitions, Grounding & Clearances"
      ],
      "prompt": "Which group of PEC grounding and bonding requirements is **completely correct**?",
      "choices": [
        "Single rod $\\le 50\\,\\Omega$; two-rod spacing $\\ge 900\\text{ mm}$; EGC color = White; Grounded conductor carries fault current only.",
        "Single rod $\\le 25\\,\\Omega$; two-rod spacing $\\ge 1{,}200\\text{ mm}$; EGC color = Gray; Grounding connections may be temporary if inspected yearly.",
        "Single rod $\\le 25\\,\\Omega$; two-rod spacing $\\ge 1{,}800\\text{ mm}$; EGC color = Green; Bonding = permanent joining of metal parts for continuity.",
        "Single rod $\\le 10\\,\\Omega$; two-rod spacing $\\ge 2{,}400\\text{ mm}$; EGC color = Yellow; Bonding = driving an isolated copper ground rod into soil."
      ],
      "answerIndex": 2,
      "solution": "Every item in Choice C is an exact PEC 2017 requirement tested in Excel's EE 10 & PEC drills: (1) Single rod/pipe/plate ground resistance must be **$25\\,\\Omega$ or less** (if $> 25\\,\\Omega$, add a second electrode); (2) Minimum distance between two grounding electrodes is **$1{,}800\\text{ mm}$** ($1.8\\text{ m}$); (3) Equipment Grounding Conductor (EGC) color is **Green** (white/gray is reserved for the **grounded** neutral conductor!); (4) All grounding connections must be **permanent and electrically continuous**, and **Bonding** permanently joins metallic parts into an electrically conductive fault path.",
      "calculatorTip": "Keep **Grounded (White/Gray neutral, carries normal return current)** strictly separate from **Grounding (Green EGC, safety fault path only)**!",
      "trap": "Confusing **White** (grounded neutral) with **Green** (equipment grounding conductor) is a classic PEC wording trap!"
    },
    {
      "id": "ee10-21",
      "number": 21,
      "subtopic": "PEC Definitions, Grounding & Clearances",
      "category": "Concept / Tiebreaker",
      "twistType": "Min Wire & Standard CB Table",
      "sourceTag": "Excel EE 10 · PEC Q10, Q17, Q23",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Definitions, Grounding & Clearances"
      ],
      "prompt": "Under PEC 2017, what is the minimum copper conductor size for general lighting branch circuits, the size at and above which conductors in raceways must be **stranded**, and which ampere rating is **NOT** a standard inverse-time circuit breaker rating in Table 2.40.1.6(A)?",
      "choices": [
        "$1.5\\text{ mm}^2$ lighting; $8.0\\text{ mm}^2$ stranded; `15 A` is not standard.",
        "$2.0\\text{ mm}^2$ lighting; $8.0\\text{ mm}^2$ stranded; `10 A` is not standard.",
        "$3.5\\text{ mm}^2$ lighting; $5.5\\text{ mm}^2$ stranded; `6000 A` is not standard.",
        "$2.0\\text{ mm}^2$ lighting; $8.0\\text{ mm}^2$ stranded; `5000 A` is not standard."
      ],
      "answerIndex": 1,
      "solution": "All three exact PEC numbers appear directly in Excel's PEC review drill: (1) Minimum general/lighting branch conductor = **$2.0\\text{ mm}^2$** (PEC Q10 & EE 10 Q3); (2) Conductors installed in raceways size **$8.0\\text{ mm}^2$ and larger** shall be **stranded** (PEC Q17; `$8.0\\text{ mm}^2$ Cu` is also the minimum overhead service drop/lateral!); (3) Standard ampere ratings for inverse-time CBs in PEC Table 2.40.1.6(A) begin at **`15 A`** and run up through **`5,000 A` and `6,000 A`**—so **`10 A`** is NOT a standard inverse-time CB rating (PEC Q23)!",
      "calculatorTip": "Memorize the triple: **`2.0 mm²` lighting**, **`8.0 mm²` stranded & service drop**, and **`10 A` = NOT standard CB**!",
      "trap": "Many students mistakenly pick `5,000 A` or `6,000 A` as 'too big to be standard', forgetting that PEC Table 2.40.1.6(A) goes all the way up to `6,000 A` while starting CBs at `15 A`!"
    },
    {
      "id": "ee10-22",
      "number": 22,
      "subtopic": "PEC Definitions, Grounding & Clearances",
      "category": "Concept / Tiebreaker",
      "twistType": "GFCI/AFCI & Outlet Clearances",
      "sourceTag": "Excel EE 10 · Q4, Q7, Q13 & PEC Q5, Q12–13",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Definitions, Grounding & Clearances"
      ],
      "prompt": "Which statement correctly pairs PEC protective devices and dwelling receptacle clearance limits?",
      "choices": [
        "GFCI protects against sustained motor overloads only; AFCI prevents shock at $5\\text{ mA}$; countertop max $300\\text{ mm}$; basin within $900\\text{ mm}$; wall outlet max $2{,}000\\text{ mm}$.",
        "GFCI trips only above $15\\text{ A}$ fault current; AFCI replaces the main service breaker; countertop max $750\\text{ mm}$; basin within $1{,}500\\text{ mm}$; wall outlet max $3{,}700\\text{ mm}$.",
        "AFCI prevents electric shock (also called ELCB); GFCI detects arcing waveforms; countertop max $500\\text{ mm}$; basin within $1{,}800\\text{ mm}$; wall outlet max $1{,}700\\text{ mm}$.",
        "GFCI prevents electric shock; AFCI detects arcing faults; countertop max $500\\text{ mm}$; basin within $900\\text{ mm}$; wall outlet max $1{,}700\\text{ mm}$."
      ],
      "answerIndex": 3,
      "solution": "Choice D nails five rapid-fire Excel PEC questions at once: **GFCI** (also known as ELCB/RCD, tripping at ~`4–6 mA`) protects individuals from **electric shock**; **AFCI** detects unique **arcing-fault current waveforms** to stop wiring fires; dwelling receptacles sit at most **$500\\text{ mm}$** above countertops (PEC Q12), at least one within **$900\\text{ mm}$** of the outside edge of a bathroom basin/tub (PEC Q13), and no higher than **$1{,}700\\text{ mm}$** above the floor (EE 10 Q13). Also remember **Overcurrent** is the umbrella term including overload, short circuit, AND ground fault!",
      "calculatorTip": "Picture a house from counter to ceiling: **`500 mm`** above kitchen counter, **`900 mm`** from bathroom sink, **`1,700 mm`** max floor height!",
      "trap": "Never swap **GFCI** (electric shock / ELCB) and **AFCI** (arcing-fault fire waveform), or invert **Overcurrent** vs **Overload**!"
    },
    {
      "id": "ee10-23",
      "number": 23,
      "subtopic": "PEC Definitions, Grounding & Clearances",
      "category": "Concept / Tiebreaker",
      "twistType": "Service Drop & Burial Depths",
      "sourceTag": "Excel EE 10 · PEC Notes p.2",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Definitions, Grounding & Clearances"
      ],
      "prompt": "According to PEC 2017 overhead service drop and underground service lateral rules, which set of minimum clearances and burial depths is **exact**?",
      "choices": [
        "Overhead: `2,000 mm` roof, `3,000 mm` pedestrian, `3,500 mm` driveway, `4,000 mm` public streets, `5,000 mm` pool; Underground: `150 mm` direct buried, `450 mm` PVC, `600 mm` RMC/IMC.",
        "Overhead: `2,500 mm` roof, `3,000 mm` pedestrian, `3,700 mm` driveway, `5,500 mm` public streets, `6,900 mm` pool; Underground: `600 mm` direct buried, `450 mm` PVC, `150 mm` RMC/IMC.",
        "Overhead: `3,000 mm` roof, `3,700 mm` pedestrian, `7,500 mm` driveway, `3,700 mm` public streets, `6,900 mm` pool; Underground: `450 mm` direct buried, `600 mm` PVC, `300 mm` RMC/IMC.",
        "Overhead: `2,500 mm` roof, `3,700 mm` pedestrian, `4,500 mm` driveway, `3,700 mm` public streets, `900 mm` pool; Underground: `600 mm` RMC/IMC, `450 mm` PVC, `150 mm` direct buried."
      ],
      "answerIndex": 1,
      "solution": "Choice B matches Excel's PEC Page 2 clearance sheet verbatim: **Overhead service drop:** `2,500 mm` above roof; `3,000 mm` pedestrian/drip loop ($\\le 150\\text{ V}$ to ground); `3,700 mm` residential driveways ($\\le 300\\text{ V}$); `4,500 mm` residential/commercial $> 300\\text{ V}$; `5,500 mm` public streets/truck traffic; `7,500 mm` railroad tracks; `900 mm` openable windows; `6,900 mm` swimming pool water level. **Underground service lateral burial:** `600 mm` direct-buried cable; `450 mm` approved PVC without concrete; `150 mm` Rigid/Intermediate Metal Conduit (RMC/IMC)!",
      "calculatorTip": "Underground trench logic is intuitive: bare cable needs the **deepest** earth cover (`600 mm`), plastic PVC is middle (`450 mm`), and tough steel RMC/IMC needs the **shallowest** (`150 mm`)!",
      "trap": "Notice `900 mm` is the clearance from openable **windows**, NOT swimming pools (`6,900 mm`)!"
    },
    {
      "id": "ee10-24",
      "number": 24,
      "subtopic": "PEC Definitions, Grounding & Clearances",
      "category": "Concept / Tiebreaker",
      "twistType": "PEC Rules & Hazardous Classes",
      "sourceTag": "Excel EE 10 · PEC Notes p.1 & p.3, Q2, Q10",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "PEC Definitions, Grounding & Clearances"
      ],
      "prompt": "Which statement about PEC 2017 rule enforceability, location types, and hazardous location classes is **FALSE**?",
      "choices": [
        "Class I hazardous locations involve flammable gases/vapors, Class II involve combustible dust, and Class III involve easily ignitable fibers/flyings.",
        "PEC Part I regulates installations inside automotive vehicles and aircraft, while excluding watercraft.",
        "Mandatory PEC rules use `shall` or `shall not`, whereas Fine Print Notes (FPNs) and Appendices are informational only and not enforceable.",
        "A Dry location is not normally subject to dampness, though it may be temporarily subject to dampness or wetness (such as a building under construction)."
      ],
      "answerIndex": 1,
      "solution": "Choice B is the **FALSE** statement because **PEC Part I** (Excel PEC Notes p.1) explicitly **COVERS watercraft**, buildings, substations, quarries, airfields, mobile homes, and dockyards—and explicitly **DOES NOT COVER** installations in **railway rolling stock, aircraft, or automotive vehicles**! Choices A, C, and D are all accurate PEC rules (note Excel EE 10 Q2 specifically tests that a **Dry** location may be **temporarily** wet during construction!).",
      "calculatorTip": "Quick scope check: **Boats (watercraft) = IN PEC Part I**; **Cars, trains & planes = OUT of PEC**! And **Class I = Gas, II = Dust, III = Fibers**.",
      "trap": "Many examinees assume 'temporarily damp or wet' describes a **Damp** location—under PEC Article 1.1, that exact phrase belongs to **Dry** location (Excel EE 10 Q2)!"
    },
    {
      "id": "ee10-25",
      "number": 25,
      "subtopic": "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)",
      "category": "Computation",
      "twistType": "R.A. 7920 RME Ceiling",
      "sourceTag": "R.A. 7920 · Scope of Practice & PEC Q7",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)"
      ],
      "prompt": "An industrial plant runs a 3-phase, $480\\text{ V}$ main feeder drawing $700\\text{ A}$. Compute the total kVA load and determine under **R.A. 7920** whether a **Registered Master Electrician (RME)** may legally operate and maintain it alone, AND who must sign and seal the **5 sets of electrical plans** for its Electrical Permit.",
      "choices": [
        "$582.0\\text{ kVA}$ — exceeds the RME $500\\text{ kVA}$ limit (needs REE/PEE); PEE signs & seals the 5 plan sets.",
        "$336.0\\text{ kVA}$ — falls within both the RME $500\\text{ kVA}$ and $600\\text{ V}$ limits; an REE signs & seals all 5 plan sets.",
        "$582.0\\text{ kVA}$ — permitted for an RME alone because supply voltage $480\\text{ V} \\le 600\\text{ V}$; PEE signs & seals the 5 plan sets.",
        "$582.0\\text{ kVA}$ — exceeds the RME $500\\text{ kVA}$ ceiling for operation; an RME may still sign & seal up to 3 sets of plans."
      ],
      "answerIndex": 0,
      "solution": "Compute 3-phase apparent power: $$S = \\frac{\\sqrt{3}\\,V_{LL}\\,I_L}{1{,}000} = \\frac{\\sqrt{3}(480)(700)}{1{,}000} \\approx \\mathbf{582.0\\text{ kVA}}.$$ Under **R.A. 7920**, an RME is restricted to installations **NOT exceeding BOTH $500\\text{ kVA}$ AND $600\\text{ V}$**. Even though $480\\text{ V} \\le 600\\text{ V}$, $582.0\\text{ kVA} > 500\\text{ kVA}$—so an **REE or PEE** is required for operation/maintenance! For an Electrical Permit (Excel PEC Q7), **5 sets of complete electrical plans and specifications must be signed and sealed by a PEE**.",
      "calculatorTip": "Check BOTH RME limits every time: **$S \\le 500\\text{ kVA}$ AND $V \\le 600\\text{ V}$**—failing either one disqualifies an RME!",
      "trap": "Forgetting $\\sqrt{3}$ gives $336.0\\text{ kVA}$ (Choice B), tricking you into thinking an RME qualifies!"
    },
    {
      "id": "ee10-26",
      "number": 26,
      "subtopic": "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)",
      "category": "Concept / Tiebreaker",
      "twistType": "R.A. 7920 Legal Provisions",
      "sourceTag": "R.A. 7920 · PRC BEE Res. No. 65 s. 2024 & Res. No. 07 s. 2025",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)"
      ],
      "prompt": "Under **R.A. 7920** (New Electrical Engineering Law) and official PRC Board of Electrical Engineering (BEE) resolutions, which statement accurately reflects the history and current governing status of the EE Code of Ethics, PEE dry seal, and statutory provisions?",
      "choices": [
        "The EE Code of Ethics remains governed by BEE Res. No. 08, s. 2011 after Res. No. 65, s. 2024 was repealed; R.A. 7920 Article III covers Sections 10–28; PRC BEE Res. No. 07, s. 2025 authorizes an REE to sign and seal high-rise electrical plans using a QR code instead of a PEE dry seal.",
        "The EE Code of Ethics began under BEE Res. No. 18, s. 1995 and still governs today without revision; R.A. 7920 Article III covers Sections 3–9; PRC BEE Res. No. 07, s. 2025 replaces the physical PEE dry seal with a mandatory digital QR code on all plans.",
        "The EE Code of Ethics began under BEE Res. No. 22, s. 1995, was revised by Res. No. 08, s. 2011, and is now governed by PRC BEE Res. No. 65, s. 2024; Article III spans Sections 10–30; Res. No. 07, s. 2025 allows an optional QR code supplementary to the mandatory PEE dry seal.",
        "The EE Code of Ethics was issued under BEE Res. No. 23, s. 1995 and updated by Res. No. 65, s. 2024 to remove confidentiality and environmental provisions; R.A. 7920 Article III spans Sections 10–20; only the DOE enforces the PEC inside commercial and residential buildings."
      ],
      "answerIndex": 2,
      "solution": "Choice C accurately states both the historical timeline and the current PRC BEE rules: (1) The EE **Code of Ethics** was originally promulgated under **BEE Resolution No. 22, Series of 1995** (often cited in older reviewers), revised under **Board Resolution No. 08, Series of 2011**, and is **currently governed by PRC BEE Resolution No. 65, Series of 2024** (adopted September 27, 2024; explicitly repeals Res. No. 08, s. 2011; adds modern provisions on social media, intellectual property, plagiarism, non-disclosure agreements, diversity and inclusion, and environmental and global responsibility). (2) **PRC BEE Resolution No. 07, Series of 2025** (May 7, 2025) introduces an **optional QR Code** supplementary to—never replacing—the mandatory PEE dry seal under R.A. 7920 Sec. 26 and IRR Rule 2. (3) Under R.A. 7920, **Article III** spans **Sections 10–30** (Examination and Registration), **Electric Plant** is an establishment or system for the production and modification of electric energy, BEE/PRC adopts PEC, and the Office of the Building Official (OBO)/EE enforces it.",
      "calculatorTip": "Timeline anchor for EE Ethics & Seals: **1995 (Res. 22) $\\to$ 2011 (Res. 08) $\\to$ 2024 (Res. 65, current)**; **2025 (Res. 07)** = optional QR code **supplementary** to the mandatory PEE dry seal; **Art. III = Sec. 10–30**.",
      "trap": "Older review sheets still quote BEE Res. No. 22, s. 1995 as if it were the current code—always distinguish the 1995 original, the 2011 revision, and the current **PRC BEE Res. No. 65, s. 2024** (and remember the 2025 QR code does NOT replace the dry seal)!"
    },
    {
      "id": "ee10-27",
      "number": 27,
      "subtopic": "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)",
      "category": "Concept / Tiebreaker",
      "twistType": "EPIRA 4 Sectors",
      "sourceTag": "R.A. 9136 · EPIRA Core",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)"
      ],
      "prompt": "Republic Act No. **9136** (EPIRA of 2001) restructured and unbundled the Philippine electric power industry into **four sectors**. What are those four sectors, and which two are **regulated common carriers** vs. **competitive**?",
      "choices": [
        "Generation, Transmission, Distribution, Supply — Generation & Transmission are regulated public utilities; Distribution & Supply are competitive.",
        "Production, Switching, Metering, Billing — all four sectors are fully deregulated.",
        "Generation, Transmission, Distribution, Utilization — Generation and Distribution are regulated; Transmission and Utilization are competitive.",
        "Generation, Transmission, Distribution, Supply — Transmission & Distribution are regulated common carriers; Generation & Supply are competitive."
      ],
      "answerIndex": 3,
      "solution": "**R.A. 9136 (EPIRA)** unbundled the power sector into four exact pillars: **Generation, Transmission, Distribution, and Supply**. The physical 'wires' businesses (**Transmission** via TRANSCO/NGCP and **Distribution** via private DUs and electric cooperatives) are natural monopolies classified as **regulated common carriers**, while the energy-trading businesses (**Generation**—explicitly declared **not** a public utility—and retail **Supply**) are **competitive**!",
      "calculatorTip": "Easy mental picture: **Wires (T & D) = Regulated**; **Power sellers (G & S) = Competitive**!",
      "trap": "EPIRA explicitly states that **Generation is NOT a public utility**—Choice A is a classic trap for students thinking power plants are regulated monopolies!"
    },
    {
      "id": "ee10-28",
      "number": 28,
      "subtopic": "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)",
      "category": "Concept / Tiebreaker",
      "twistType": "EPIRA Agencies & Thresholds",
      "sourceTag": "Excel EE 10 · Q38–40",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)"
      ],
      "prompt": "Under **R.A. 9136 (EPIRA)** and Energy Regulatory Commission (ERC) rules, what do **WESM** and **NPC–SPUG** stand for, and what is the ERC minimum demand threshold defining a **large (contestable) customer**?",
      "choices": [
        "WESM = Wholesale Electricity Spot Market; SPUG = Small Power Utilities Group (off-grid); Large customer $\\ge 1.0\\text{ MW}$.",
        "WESM = World Energy Spot Market; SPUG = System Power Users Group (grid peak-shaving); Large customer $\\ge 0.5\\text{ MW}$.",
        "WESM = Wholesale Energy Saving Market; SPUG = Small Power User Generator (rooftop solar); Large customer $\\ge 2.0\\text{ MW}$.",
        "WESM = Wholesale Electricity Spot Market; SPUG = System Power Utilities Generation (grid reserve); Large customer $\\ge 0.75\\text{ MW}$."
      ],
      "answerIndex": 0,
      "solution": "Choice A answers three consecutive Excel EE 10 items (Q38–40) verbatim: (1) **WESM** = **Wholesale Electricity Spot Market** (the real-time trading venue for bulk electricity); (2) **SPUG** = **Small Power Utilities Group**, the functional unit of NPC performing **missionary electrification** in off-grid islands and remote areas; (3) As specified by **ERC**, a **large customer** has a demand of at least **`1.0 MW`** (or the prevailing threshold set by ERC as retail competition expands).",
      "calculatorTip": "Also remember **PSALM** (Power Sector Assets and Liabilities Management Corp)—the EPIRA body created to privatize NPC plants and manage stranded debts.",
      "trap": "Watch the subtle word swaps in distractors: **Wholesale** (not World), **Electricity** (not Energy), and **Small Power Utilities Group** (not System Power Users)!"
    },
    {
      "id": "ee10-29",
      "number": 29,
      "subtopic": "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)",
      "category": "Concept / Tiebreaker",
      "twistType": "R.A. 11285 Designated Thresholds",
      "sourceTag": "R.A. 11285 · EEC Act of 2019",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)"
      ],
      "prompt": "Under **R.A. 11285** (Energy Efficiency and Conservation Act of 2019, led by the DOE), how are **Type 1** and **Type 2 Designated Establishments** classified by annual energy consumption, and what energy personnel/audits must they maintain?",
      "choices": [
        "Type 1: `100k–500k kWh/yr` (must appoint a CEM); Type 2: `> 500k kWh/yr` (mandatory annual energy audit every year).",
        "Type 1: `500k–4M kWh/yr` (appoint CECO); Type 2: `> 4M kWh/yr` (appoint CEM + energy audit every 3 years).",
        "Type 1: `> 10M kWh/yr` (regulated directly by ERC); Type 2: `< 500k kWh/yr` (completely exempt from DOE energy reporting).",
        "Type 1: residential homes over `10k kWh/yr` (monitored by LGU); Type 2: electric cooperatives only (audited by PRC every 5 years)."
      ],
      "answerIndex": 1,
      "solution": "**R.A. 11285** designates the **Department of Energy (DOE)** as lead agency and sets two mandatory annual consumption thresholds for commercial, industrial, and transport **Designated Establishments**: **Type 1** (`500,000` to `4,000,000 kWh/yr`) must appoint a Certified Energy Conservation Officer (**CECO**); **Type 2** (`> 4,000,000 kWh/yr`) must appoint a Certified Energy Manager (**CEM**) and submit an independent **energy audit every 3 years** (in addition to annual energy consumption and conservation reports).",
      "calculatorTip": "Memorize the clean ladder: **`500k–4M kWh` = Type 1 (CECO)** $\\to$ **`> 4M kWh` = Type 2 (CEM + 3-yr audit)**!",
      "trap": "Do not swap **CECO** (Type 1, smaller threshold) and **CEM** (Type 2, `> 4,000,000 kWh/yr`), or change the **3-year** audit cycle!"
    },
    {
      "id": "ee10-30",
      "number": 30,
      "subtopic": "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)",
      "category": "Computation",
      "twistType": "R.A. 7832 System Loss & Theft",
      "sourceTag": "R.A. 7832 · Anti-Pilferage Act",
      "path": [
        "EE Professional Subjects",
        "Illumination, PEC & Power Laws",
        "Philippine Power Laws (R.A. 7920, 9136, 11285, 7832)"
      ],
      "prompt": "A private distribution utility purchases $25{,}000\\text{ MWh}$ in a billing period and bills $22{,}250\\text{ MWh}$ to its customers. Compute its percent system loss and identify how **R.A. 7832** (Anti-Electricity Pilferage Act) treats this loss against the original statutory private-utility cap (`9.5%`) and unauthorized jumpers/tampered meters.",
      "choices": [
        "$12.36\\%$ loss — fully recoverable from captive customers under R.A. 7832; illegal jumpers require a final court conviction before disconnection.",
        "$8.90\\%$ loss — safely under the `9.5%` private-utility statutory cap; broken meter seals alone are never admissible as evidence of pilferage.",
        "$11.00\\%$ loss — exceeds the `9.5%` private-utility cap (excess absorbed by utility); jumpers/tampered meters are prima facie evidence of theft.",
        "$11.00\\%$ loss — safely below the `14%` private-utility statutory cap; R.A. 7832 covers household meters only and excludes transmission line hardware."
      ],
      "answerIndex": 2,
      "solution": "Compute percentage system loss (always divide lost energy by **total input energy**): $$\\%SL = \\frac{25{,}000 - 22{,}250}{25{,}000} \\times 100\\% = \\frac{2{,}750}{25{,}000} \\times 100\\% = \\mathbf{11.00\\%}.$$ Under **R.A. 7832** (Anti-Electricity and Electric Transmission Lines/Materials Pilferage Act of 1994), the statutory recoverable system-loss ceiling phased down to **`9.5%`** for **private utilities** (and **`14%`** for **electric cooperatives**, later tightened further by ERC)—so the excess above the cap **cannot** be passed on to customers. Furthermore, R.A. 7832 makes jumpers, tampered seals, reversed meters, and unauthorized connections **prima facie evidence** of power pilferage and explicitly penalizes theft of **transmission lines/materials** too!",
      "calculatorTip": "Check the denominator: dividing $2{,}750 / 22{,}250$ gives $12.36\\%$ (Choice A)—ALWAYS divide by $E_{\\text{in}} = 25{,}000\\text{ MWh}$!",
      "trap": "Remember the statutory R.A. 7832 cap split: **`9.5%` = Private Utilities**, **`14%` = Electric Cooperatives**—Choice D swaps them!"
    }
  ]
});
