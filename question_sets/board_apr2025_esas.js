window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "board_apr2025_esas",
  "title": "April 2025 REE ESAS Practice (Examinee Recollection Reconstruction)",
  "shortTitle": "Apr 2025 ESAS Practice (Recollection)",
  "subject": "ESAS",
  "weekTag": "April 2025 Board Exam",
  "recommendedMinutes": 35,
  "description": "25 Python-verified ESAS practice items reconstructed from examinee recollections of the April 2025 REE exam cycle (practice reconstruction, not an official PRC examination paper), covering Thermodynamics, Fluids, Computer Fundamentals/Fortran, Engineering Economics, Safety/Management, Materials, and EE Laws (R.A. 7920 / R.A. 9136 / PEC).",
  "questions": [
    {
      "id": "apr25e-01",
      "number": 1,
      "subtopic": "Thermodynamics & Fluids",
      "category": "Concept/Twist",
      "twistType": "First Law Foundation",
      "sourceTag": "April 2025 Board Exam PDF — Page 8",
      "prompt": "The **first law of thermodynamics** is based on which of the following principles?",
      "choices": [
        "conservation of mass",
        "the enthalpy-entropy relationship",
        "action-reaction",
        "conservation of energy"
      ],
      "answerIndex": 3,
      "solution": "The **First Law of Thermodynamics** is simply the principle of **conservation of energy** applied to thermal systems: energy can neither be created nor destroyed, only converted between heat ($Q$), work ($W$), and stored energy ($\\Delta E$). For a closed system, $$Q - W = \\Delta U$$",
      "calculatorTip": "Quick law map: **Zeroth** = thermal equilibrium (temperature), **First** = conservation of energy, **Second** = entropy/direction of heat flow, **Third** = absolute zero entropy.",
      "trap": "Choice A (conservation of mass) is the fluid continuity principle; Choice B connects to the Second Law / property relations ($T\\,ds = dh - v\\,dp$); Choice C is Newton's Third Law of Motion.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Thermodynamics & Fluids"
      ]
    },
    {
      "id": "apr25e-02",
      "number": 2,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Computation",
      "twistType": "Binary GB vs. Mbps Download Time",
      "sourceTag": "April 2025 Board Exam PDF — Page 9",
      "prompt": "Determine the time spent in downloading the $2\\text{ GB}$ \"The Last Dance\" movie using a $27.5\\text{ Mbps}$ modem.",
      "choices": [
        "$9.93\\text{ minutes}$",
        "$8.84\\text{ minutes}$",
        "$7.75\\text{ minutes}$",
        "$6.69\\text{ minutes}$"
      ],
      "answerIndex": 0,
      "solution": "Convert the file size from **gigabytes (GB)** into **megabits (Mb)** using binary storage conversion ($1\\text{ GB} = 1024\\text{ MB}$ and $1\\text{ byte} = 8\\text{ bits}$): $$\\text{Size} = 2\\text{ GB} \\times 1024\\frac{\\text{MB}}{\\text{GB}} = 2{,}048\\text{ MB} = 2{,}048 \\times 8 = 16{,}384\\text{ Mb}$$ Divide by the modem speed of $27.5\\text{ Mb/s}$ and convert seconds to minutes: $$t = \\frac{16{,}384\\text{ Mb}}{27.5\\text{ Mb/s}} = 595.78\\text{ s} = \\frac{595.78}{60} \\approx 9.93\\text{ minutes}$$ (For reference, using decimal $1\\text{ GB} = 1000\\text{ MB}$ gives $2 \\times 1000 \\times 8 / (27.5 \\times 60) = 9.70\\text{ minutes}$, confirming the board exam used the $1024$ convention.)",
      "calculatorTip": "One-line calculator entry: `(2 × 1024 × 8) ÷ (27.5 × 60) = 9.9297` $\\to$ **$9.93\\text{ minutes}$**. Always remember uppercase **B** = bytes, lowercase **b** = bits ($1\\text{ B} = 8\\text{ b}$)!",
      "trap": "Forgetting the factor of $8$ (bytes vs. bits) gives $1.24\\text{ minutes}$; using $1000$ instead of $1024$ gives $9.70\\text{ minutes}$—if decimal $1000$ is slightly off on PRC computer items, immediately try $1024$.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-03",
      "number": 3,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Concept/Twist",
      "twistType": "Cascaded AND-Gate Logic (OCR Repaired)",
      "sourceTag": "April 2025 Board Exam PDF — Page 9 (OCR Typo '2' -> 'Z' Fixed)",
      "prompt": "$W$, $X$, and $Y$ are Boolean variables. $W$ and $X$ are inputs to an **AND gate** and its output combines with $Y$ in another **AND gate** resulting in $Z$. What values of $W$, $X$, and $Y$ will result in $Z = 1$?",
      "choices": [
        "`1, 0, 1`",
        "`1, 1, 1`",
        "`1, 1, 0`",
        "`0, 1, 1`"
      ],
      "answerIndex": 1,
      "solution": "The first AND gate outputs $W \\cdot X$. Feeding that output together with $Y$ into the second AND gate produces: $$Z = (W \\cdot X) \\cdot Y = W \\cdot X \\cdot Y$$ Just like switches wired in series, an AND chain outputs `1` **if and only if every single input is `1`**. Therefore $W = 1$, $X = 1$, and $Y = 1$ (`1, 1, 1`).",
      "calculatorTip": "AND = multiplication (`1 × 1 × 1 = 1`). Any single `0` anywhere in an AND chain forces the output to `0`.",
      "trap": "Note: The raw PDF OCR misread the variable `Z` as the digit `2` (`result in 2 = 1`). Restored cleanly to $Z = 1$; only `1, 1, 1` makes an AND cascade high.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-04",
      "number": 4,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Concept/Twist",
      "twistType": "Fortran DO-Loop Index Rule",
      "sourceTag": "April 2025 Board Exam PDF — Page 9",
      "prompt": "What is wrong with this Fortran program? `DO 20 I=1,5`, `A(I)=5.8`, `I=5`, `20 CONTINUE`",
      "choices": [
        "`A` cannot be a real number.",
        "`I` cannot be an integer.",
        "There is an excess comma in the `DO` statement.",
        "The value of `I` cannot be changed in the `DO` loop."
      ],
      "answerIndex": 3,
      "solution": "In standard Fortran, the **loop control variable (index `I`)** of a `DO` loop is managed exclusively by the loop header (`DO 20 I=1,5`). Writing `I=5` inside the loop body illegally attempts to **redefine or alter `I` while the `DO` loop is running**, which Fortran strictly forbids. Meanwhile, the other statements are completely legal: by Fortran's implicit typing rule (`I–N` = INTEGER, `A–H` and `O–Z` = REAL), `A` is a valid real array, `I` is a valid integer, and `I=1,5` uses standard comma syntax.",
      "calculatorTip": "Two classic Fortran rules for PRC ESAS: (1) Implicit integers start with **I, J, K, L, M, N** (think **IN**teger); (2) NEVER modify the `DO`-loop counter inside the loop body.",
      "trap": "Choice C is a decoy—`DO 20 I=1,5` NEEDS that comma between the start (`1`) and end (`5`) bounds (and an optional third parameter `,step`).",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-05",
      "number": 5,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Computation",
      "twistType": "Fortran DO-Loop Accumulation Trace",
      "sourceTag": "April 2025 Board Exam PDF — Page 9",
      "prompt": "What is the value of `A` after this Fortran program segment is performed? `A=0`, `DO 77 I=1,4`, `77 A=A+I`",
      "choices": [
        "`10`",
        "`5`",
        "`8`",
        "`4`"
      ],
      "answerIndex": 0,
      "solution": "The statement `DO 77 I=1,4` repeats every line through statement label `77` with `I` stepping through `1, 2, 3, 4` (**inclusive**): Start at `A = 0`. Pass 1 (`I = 1`): `A = 0 + 1 = 1`. Pass 2 (`I = 2`): `A = 1 + 2 = 3`. Pass 3 (`I = 3`): `A = 3 + 3 = 6`. Pass 4 (`I = 4`): `A = 6 + 4 = 10`. So the final value is $$A = 1 + 2 + 3 + 4 = 10$$",
      "calculatorTip": "Sum of $1$ to $n$: $\\dfrac{n(n+1)}{2} = \\dfrac{4 \\times 5}{2} = 10$. Statement label `77` is just a line address, NOT a number used in the math!",
      "trap": "Unlike Python's `range(1, 4)` (which stops at `3`), Fortran's `DO ... I=1,4` **includes** the endpoint `4`.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-06",
      "number": 6,
      "subtopic": "Engineering Management & Safety",
      "category": "Concept/Twist",
      "twistType": "MSDS Acronym Look-Alike",
      "sourceTag": "April 2025 Board Exam PDF — Page 10",
      "prompt": "This provides detailed information about a specific hazardous material and contains name of substance, physical hazards, health hazards, safe handling procedures, control measures, emergency first aid procedures, etc. What is this called?",
      "choices": [
        "Management Safety Duty Sheet",
        "Management Safety Data Sheet",
        "Material Signages Data Sheet",
        "Material Safety Data Sheet"
      ],
      "answerIndex": 3,
      "solution": "This standard workplace chemical-safety reference is called a **Material Safety Data Sheet (MSDS)**—also updated internationally under GHS as a **Safety Data Sheet (SDS)**. Manufacturers supply an MSDS/SDS for every hazardous substance to document its identity, physical and health hazards, PPE, storage rules, spill controls, and emergency first aid.",
      "calculatorTip": "Notice all four choices spell **MSDS**! Lock in **M = Material**, **S = Safety**, **D = Data**, **S = Sheet**.",
      "trap": "Choices A and B sneak in **Management** instead of **Material**—always read every word even when the acronym looks familiar.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Management & Safety"
      ]
    },
    {
      "id": "apr25e-07",
      "number": 7,
      "subtopic": "Engineering Management & Safety",
      "category": "Concept/Twist",
      "twistType": "Incident (Near-Miss) vs. Accident",
      "sourceTag": "April 2025 Board Exam PDF — Page 10",
      "prompt": "A jeepney driver is travelling from Philcoa to Quiapo when he hit the brakes but the brakes failed. Fortunately, he was able to stop the jeepney without hitting anyone. What do you call this?",
      "choices": [
        "Unsafe jeepney due to the brake's failure",
        "Unsafe act from the jeepney driver for failing to check the brakes beforehand",
        "Accident",
        "Incident"
      ],
      "answerIndex": 3,
      "solution": "In Occupational Safety and Health (OSH), an **incident** (specifically a **near-miss** incident) is an unplanned, undesired event that **could have** caused injury or property damage, but fortunately ended with **no injury and no damage**. An **accident**, by contrast, is an unplanned event that **actually causes** personal injury, illness, death, or property damage. Because the driver stopped safely without hitting anyone, this event is classified as an **Incident**.",
      "calculatorTip": "Safety rule of thumb: **Injury or damage happened** $\\to$ **Accident**; **Close call with zero injury/damage** $\\to$ **Incident** (near-miss).",
      "trap": "Choice C (`Accident`) is the #1 distractor—always check whether anyone was actually hurt or property was actually damaged. Choices A and B describe contributing causes (unsafe condition / unsafe act), not the event classification itself.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Management & Safety"
      ]
    },
    {
      "id": "apr25e-08",
      "number": 8,
      "subtopic": "Mechanics & Materials",
      "category": "Concept/Twist",
      "twistType": "Constrained Thermal Expansion Stress",
      "sourceTag": "April 2025 Board Exam PDF — Page 10",
      "prompt": "When a part is **constrained to move when heated**, it develops:",
      "choices": [
        "principal stress",
        "tensile stress",
        "compressive stress",
        "shear stress"
      ],
      "answerIndex": 2,
      "solution": "When you heat a material, it naturally tries to **expand** by $\\delta_T = \\alpha L \\Delta T$. If rigid walls or supports stop it from expanding, those walls push **inward** against the growing part, squeezing it and inducing **compressive stress** of magnitude: $$\\sigma = E \\alpha \\Delta T$$",
      "calculatorTip": "Mental picture: **Heated** + locked in place $\\to$ wants to push outward $\\to$ walls squeeze back $\\to$ **Compressive**. **Cooled** + locked in place $\\to$ wants to shrink $\\to$ walls pull it $\\to$ **Tensile**.",
      "trap": "Choice B (`tensile stress`) occurs when a constrained member is **cooled**, NOT heated—watch the direction of temperature change!",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Mechanics & Materials"
      ]
    },
    {
      "id": "apr25e-09",
      "number": 9,
      "subtopic": "Engineering Economics",
      "category": "Concept/Twist",
      "twistType": "Valuation Terminology",
      "sourceTag": "April 2025 Board Exam PDF — Page 10",
      "prompt": "The amount of property which a **willing buyer** will pay to a **willing seller** for the property when **neither one is under compulsion** to buy nor sell is called ____ value.",
      "choices": [
        "Goodwill",
        "Second-hand",
        "Market",
        "Fair"
      ],
      "answerIndex": 2,
      "solution": "By standard Engineering Economy definition, **Market value** is the price that a **willing buyer** will pay to a **willing seller** when **neither party is under compulsion** to buy or sell in an open market.",
      "calculatorTip": "Keyword pair: **willing buyer + willing seller + no compulsion** $\\to$ **Market value**.",
      "trap": "Choice D (`Fair value`) is the value judged reasonable by a **disinterested third party** (such as an appraiser or court) to be fair to both parties; Choice A (`Goodwill`) is intangible value from business reputation.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Economics"
      ]
    },
    {
      "id": "apr25e-10",
      "number": 10,
      "subtopic": "EE Laws & PEC",
      "category": "Concept/Twist",
      "twistType": "PRBEE Leadership (April 2025)",
      "sourceTag": "April 2025 Board Exam PDF — Pages 10–11",
      "prompt": "Who is the present **Chairman of the Board of Electrical Engineering (PRBEE)** (as of the April 2025 board exam)?",
      "choices": [
        "Jaime Mendoza",
        "Rodolfo Penalosa",
        "Francis Mapile",
        "Fortunato Leynes"
      ],
      "answerIndex": 2,
      "solution": "As of the April 2025 REE Licensure Examination, the Chairman of the Professional Regulatory Board of Electrical Engineering (PRBEE) is **Engr. Francis V. Mapile**, serving alongside PRBEE members Engr. Jaime V. Mendoza and Engr. Rodolfo R. Peñalosa.",
      "calculatorTip": "Memorize the April 2025 PRBEE roster: **Chairman = Francis Mapile**; **Members = Jaime Mendoza & Rodolfo Peñalosa**.",
      "trap": "Choices A (`Jaime Mendoza`) and B (`Rodolfo Penalosa`) are PRBEE Board **Members**, while Choice D (`Fortunato Leynes`) is a former PRBEE Chairman. Always verify current PRC/PRBEE appointees right before your exam date!",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "EE Laws & PEC"
      ]
    },
    {
      "id": "apr25e-11",
      "number": 11,
      "subtopic": "EE Laws & PEC",
      "category": "Concept/Twist",
      "twistType": "R.A. 10912 CPD Council Composition",
      "sourceTag": "April 2025 Board Exam PDF — Page 11",
      "prompt": "Which of the following is qualified as the **Chairman of the Continuing Professional Development (CPD) Council** for Electrical Engineering?",
      "choices": [
        "Representative from Association of Professional Organization",
        "PRBEE board member",
        "Representative from Academy",
        "PRC Commissioner"
      ],
      "answerIndex": 1,
      "solution": "Under **R.A. 10912** (Continuing Professional Development Act of 2016, Section 7), every profession's CPD Council has three seats: a **Chairperson** who must be a **member of the concerned Professional Regulatory Board** (for EE, a **PRBEE board member** chosen by the Board), a first member from the **AIPO** (IIEE), and a second member from the **academe**.",
      "calculatorTip": "CPD Council 3-seat lineup: **Chair** = PRB member (`PRBEE board member`); **Member 1** = AIPO (IIEE); **Member 2** = Academe.",
      "trap": "Don't get fooled by Choice D (`PRC Commissioner`)—PRC oversees all boards, whereas the profession-specific CPD Council is chaired by a **PRBEE board member**; Choices A and C are the two council members, not the chairperson.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "EE Laws & PEC"
      ]
    },
    {
      "id": "apr25e-12",
      "number": 12,
      "subtopic": "EE Laws & PEC",
      "category": "Concept/Twist",
      "twistType": "PEC Grounding Protection Rule",
      "sourceTag": "April 2025 Board Exam PDF — Page 11",
      "prompt": "In house wiring, **ground conductors** must **not** be ____.",
      "choices": [
        "Insulated",
        "Identified",
        "placed in a circuit",
        "fused"
      ],
      "answerIndex": 3,
      "solution": "Under the Philippine Electrical Code (PEC), ground/grounded conductors must **NEVER be fused**. If a fuse were placed on the ground conductor and blew during a fault, the safety return path to earth would open while the ungrounded (hot) conductor remained live—energizing metal appliance frames and creating an electrocution hazard.",
      "calculatorTip": "Overcurrent devices (fuses / single-pole breakers) go ONLY on the **ungrounded (hot/live)** conductors—NEVER on the ground conductor!",
      "trap": "Ground conductors CAN be insulated (green/white jacket, Choice A) and MUST be properly identified (Choice B); the forbidden practice is **fusing** them (Choice D).",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "EE Laws & PEC"
      ]
    },
    {
      "id": "apr25e-13",
      "number": 13,
      "subtopic": "Engineering Management & Safety",
      "category": "Concept/Twist",
      "twistType": "Management Planning Levels",
      "sourceTag": "April 2025 Board Exam PDF — Page 11",
      "prompt": "If you are appointed as a **division manager**, which of the following tasks are you **MOST likely** to do?",
      "choices": [
        "Determine the resources needed",
        "Develop strategies and tactics",
        "Set a standard",
        "Set goals"
      ],
      "answerIndex": 3,
      "solution": "In Roberto Medina's **Engineering Management** (Planning at Various Management Levels), a **division manager** is a **middle-level manager** responsible for **intermediate planning**—translating top management's company-wide strategic plan into clear, measurable **goals** for the division. Setting goals establishes what the division must accomplish before lower-level managers schedule daily resources or control standards.",
      "calculatorTip": "Classic Medina Engineering Management question: **Division manager** $\\to$ **Set goals** (Choice D).",
      "trap": "Choices A (`Determine resources`) and B (`Develop strategies and tactics`) are later steps in the planning process (and strategies belong primarily to top/strategic planning), while Choice C (`Set a standard`) belongs to the **controlling** function.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Management & Safety"
      ]
    },
    {
      "id": "apr25e-14",
      "number": 14,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Concept/Twist",
      "twistType": "Programming Language Acronym",
      "sourceTag": "April 2025 Board Exam PDF — Page 11",
      "prompt": "What does **BASIC** stand for?",
      "choices": [
        "Basic All-Purpose Symbolic Instruction Code",
        "Basic All-Purpose System Instruction Code",
        "Beginner's All-Purpose Symbolic Instruction Code",
        "Beginner's All-Purpose System Instruction Code"
      ],
      "answerIndex": 2,
      "solution": "**BASIC** (created in 1964 at Dartmouth College by John Kemeny and Thomas Kurtz) stands for **Beginner's All-Purpose Symbolic Instruction Code**—built specifically to give beginners an easy-to-learn general-purpose programming language.",
      "calculatorTip": "Remember two key words: **B = Beginner's** (not Basic!) and **S = Symbolic** (not System!).",
      "trap": "Choices A and B fail the classic acronym trap of repeating the word `Basic`; Choice D swaps `Symbolic` for `System`.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-15",
      "number": 15,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Concept/Twist",
      "twistType": "Early Computing History",
      "sourceTag": "April 2025 Board Exam PDF — Pages 11–12",
      "prompt": "It was the **first calculating device** used by the Egyptians during 1000 BC:",
      "choices": [
        "Abacus",
        "Sun dial",
        "Digital",
        "Slide rule"
      ],
      "answerIndex": 0,
      "solution": "The **Abacus**—a manual counting frame using sliding beads on wires or stones in grooves—is recognized as the **first calculating device** used by ancient civilizations (including the Egyptians, Babylonians, and Chinese) to add, subtract, multiply, and divide.",
      "calculatorTip": "Earliest mechanical/manual calculator in history = **Abacus**.",
      "trap": "A **sun dial** (Choice B) tells time of day, not arithmetic; the **slide rule** (Choice D) was invented much later in the 1620s based on Napier's logarithms.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-16",
      "number": 16,
      "subtopic": "Mechanics & Materials",
      "category": "Concept/Twist",
      "twistType": "Polymer Cross-Linking Process",
      "sourceTag": "April 2025 Board Exam PDF — Page 12",
      "prompt": "**Cross-linking of natural rubber** (using sulfur to increase strength and elasticity) is called:",
      "choices": [
        "Sulfurization",
        "Polymerization",
        "Vulcanization",
        "Rubberization"
      ],
      "answerIndex": 2,
      "solution": "**Vulcanization** (discovered by Charles Goodyear in 1839) heats natural rubber with **sulfur** so sulfur atoms form **cross-links** tying long polymer chains together. Those bridges prevent chains from sliding apart permanently—giving rubber much higher tensile strength, toughness, heat resistance, and snap-back elasticity.",
      "calculatorTip": "Rubber + Sulfur + Heat (cross-linking) = **Vulcanization** (think tire vulcanizing shop!).",
      "trap": "Choice A (`Sulfurization`) is a trap planted because sulfur is the reagent; Choice B (`Polymerization`) links monomers into chains initially, whereas cross-linking finished natural rubber chains is **Vulcanization**.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Mechanics & Materials"
      ]
    },
    {
      "id": "apr25e-17",
      "number": 17,
      "subtopic": "EE Laws & PEC",
      "category": "Concept/Twist",
      "twistType": "EPIRA Exact Statutory Title",
      "sourceTag": "April 2025 Board Exam PDF — Page 12",
      "prompt": "What does **R.A. 9136** stand for?",
      "choices": [
        "Electric Power Industry Reform Act of 2001",
        "Electrification Power Reform Act of 2001",
        "Energy Power Reform Act of 2001",
        "Energization Power Reform Act of 2001"
      ],
      "answerIndex": 0,
      "solution": "**Republic Act No. 9136** is the **Electric Power Industry Reform Act of 2001 (EPIRA)**, signed on June 8, 2001. It unbundled the Philippine electric power sector into Generation, Transmission, Distribution, and Supply, and established the Energy Regulatory Commission (ERC).",
      "calculatorTip": "Spell out **E-P-I-R-A**: **E**lectric **P**ower **I**ndustry **R**eform **A**ct of 2001. Only Choice A includes **Industry**!",
      "trap": "Choices B, C, and D drop the word `Industry` and alter `Electric` into `Electrification`, `Energy`, or `Energization`.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "EE Laws & PEC"
      ]
    },
    {
      "id": "apr25e-18",
      "number": 18,
      "subtopic": "EE Laws & PEC",
      "category": "Concept/Twist",
      "twistType": "R.A. 7920 Licensure Exam Weights",
      "sourceTag": "April 2025 Board Exam PDF — Page 12",
      "prompt": "What is the **weight percentage** of **Electrical Engineering Professional Subjects** in the PRC REE Board Exam?",
      "choices": [
        "$40$",
        "$35$",
        "$45$",
        "$25$"
      ],
      "answerIndex": 2,
      "solution": "Under **R.A. 7920** (New Electrical Engineering Law), the three REE licensure exam subjects are weighted to total $100\\%$: **Mathematics** = $25\\%$, **Engineering Sciences and Allied Subjects (ESAS)** = $30\\%$, and **Electrical Engineering Professional Subjects (EE)** = **$45\\%$**. $$25\\% + 30\\% + 45\\% = 100\\%$$",
      "calculatorTip": "Lock in the REE trilogy: **Math $25\\%$ + ESAS $30\\%$ + EE $45\\%$ = $100\\%$** (passing average $\\ge 70\\%$, no subject below $50\\%$).",
      "trap": "Choice D ($25$) is the weight of **Mathematics**, not EE Professional Subjects!",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "EE Laws & PEC"
      ]
    },
    {
      "id": "apr25e-19",
      "number": 19,
      "subtopic": "Engineering Management & Safety",
      "category": "Concept/Twist",
      "twistType": "Project Management Task-Switching",
      "sourceTag": "April 2025 Board Exam PDF — Page 12",
      "prompt": "Susie's department is implementing many projects. She finds herself **starting and stopping work on one task to go and work on another task, and then returning to the original task**. Susie is experiencing:",
      "choices": [
        "Poor scheduling",
        "Excess work burden",
        "Flexible tasking",
        "Multitasking"
      ],
      "answerIndex": 3,
      "solution": "Repeatedly interrupting an unfinished task to jump onto another task and then switching back to the original task is the classic project-management definition of **multitasking** (often discussed in Critical Chain Project Management as a major source of delay because context-switching adds setup time to every project).",
      "calculatorTip": "Trigger phrase: **starting and stopping one task $\\to$ jumping to another $\\to$ returning to the first** = **Multitasking**.",
      "trap": "Choices A (`Poor scheduling`) and B (`Excess work burden`) may be causes or symptoms, but the specific behavior described word-for-word is **Multitasking** (Choice D).",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Management & Safety"
      ]
    },
    {
      "id": "apr25e-20",
      "number": 20,
      "subtopic": "Computer Fundamentals & Logic",
      "category": "Concept/Twist",
      "twistType": "Modem Communication Function",
      "sourceTag": "April 2025 Board Exam PDF — Pages 12–13",
      "prompt": "What do you call the devices that allow computers to **communicate with other computers through telephone lines or radio frequency**?",
      "choices": [
        "Modems",
        "Disk",
        "Mouse",
        "Super computers"
      ],
      "answerIndex": 0,
      "solution": "**Modems** (**MO**dulators–**DEM**odulators) translate a computer's digital bits into analog audio or radio-frequency signals to transmit across telephone lines or wireless channels, and convert incoming signals back into digital bits for the receiving computer.",
      "calculatorTip": "**MO**dulate (digital $\\to$ analog/RF) + **DEM**odulate (analog/RF $\\to$ digital) = **Modem**.",
      "trap": "Disk = data storage, Mouse = pointing input device, Super computers = high-performance computers—only **Modems** bridge computers across phone/RF links.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Computer Fundamentals & Logic"
      ]
    },
    {
      "id": "apr25e-21",
      "number": 21,
      "subtopic": "Thermodynamics & Fluids",
      "category": "Concept/Twist",
      "twistType": "Axial (Propeller) vs. Radial Pump",
      "sourceTag": "April 2025 Board Exam PDF — Page 13",
      "prompt": "Which of the following is **TRUE** for a **propeller-type impeller** centrifugal pump?",
      "choices": [
        "The head developed cannot be determined by the rotation of the vanes.",
        "The head developed is due to the rotation of the impeller.",
        "The head developed is due to the push of the vanes and flow is almost entirely axial.",
        "The head developed is due to the action of centrifugal force."
      ],
      "answerIndex": 2,
      "solution": "A **propeller-type** (axial-flow) pump works like a marine propeller inside a casing: water enters and leaves **parallel to the shaft (almost entirely axial flow)**, and the pressure head is developed by the **direct hydrodynamic push/lift of the angled vanes** rather than throwing fluid radially outward.",
      "calculatorTip": "Pump impeller family: **Radial** = centrifugal force (high head, low flow); **Mixed** = both; **Propeller (Axial)** = vane push + axial flow (low head, very high flow).",
      "trap": "Choice D (`action of centrifugal force`) is true for a **radial-flow** centrifugal pump, NOT a propeller-type (axial-flow) impeller!",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Thermodynamics & Fluids"
      ]
    },
    {
      "id": "apr25e-22",
      "number": 22,
      "subtopic": "Engineering Economics",
      "category": "Computation",
      "twistType": "Simple Discount Future Amount",
      "sourceTag": "April 2025 Board Exam PDF — Page 13",
      "prompt": "A loan of ₱4,000 is made for a period of $16$ months at a **simple discount rate** of $7\\%$. What **future amount** is due at the end of the loan period?",
      "choices": [
        "₱3,635.18",
        "₱3,598.57",
        "₱4,446.22",
        "₱4,411.76"
      ],
      "answerIndex": 3,
      "solution": "Under **simple discount**, the discount $D = F d t$ is deducted upfront from the future maturity amount $F$, leaving loan proceeds $P = F(1 - d t)$. Here $P = 4{,}000$, $d = 0.07\\text{ per year}$, and $t = \\dfrac{16}{12} = \\dfrac{4}{3}\\text{ years}$: $$F = \\frac{P}{1 - d t} = \\frac{4{,}000}{1 - 0.07 \\left(\\dfrac{16}{12}\\right)} = \\frac{4{,}000}{1 - 0.093333\\ldots} = \\frac{4{,}000}{0.906667} \\approx 4{,}411.76$$ So the future amount due at maturity is **₱4,411.76**.",
      "calculatorTip": "Type directly: `4000 ÷ (1 - 0.07 × 16 ÷ 12) = 4411.7647` $\\to$ **₱4,411.76**. Always double-check: $F$ MUST be larger than $P = 4{,}000$!",
      "trap": "Choices A and B are LESS than the ₱4,000 borrowed—eliminate them immediately! Also don't mix up **simple discount** $F = P/(1 - dt)$ with **simple interest** $F = P(1 + rt)$, which would give ₱4,373.33.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Economics"
      ]
    },
    {
      "id": "apr25e-23",
      "number": 23,
      "subtopic": "Engineering Economics",
      "category": "Computation",
      "twistType": "Sinking Fund Inclusive Deposit Count",
      "sourceTag": "April 2025 Board Exam PDF — Page 13",
      "prompt": "How much must be deposited at $6\\%$ each year beginning on **January 1, Year 1**, in order to accumulate **₱5,000** on the **date of the last deposit, January 1, Year 6**?",
      "choices": [
        "₱728.99",
        "₱742.09",
        "₱716.81",
        "₱702.00"
      ],
      "answerIndex": 2,
      "solution": "Count the deposits carefully on a timeline: Jan 1 of Years 1, 2, 3, 4, 5, and 6 gives **$n = 6$ equal annual deposits**. Because the target accumulation of ₱5,000 is evaluated **right on the date of the 6th deposit** (so the last deposit earns $0$ years of interest and the first earns $5$ years), the standard ordinary-annuity future-value formula applies directly: $$F = A\\left[\\frac{(1 + i)^n - 1}{i}\\right] \\implies A = \\frac{5{,}000 \\times 0.06}{(1.06)^6 - 1} = \\frac{300}{0.418519} \\approx 716.81$$ So each annual deposit must be **₱716.81**.",
      "calculatorTip": "Calculator entry: `5000 × 0.06 ÷ (1.06^6 - 1) = 716.8131` $\\to$ **₱716.81**. Always count inclusive dates on your fingers: Year 1, 2, 3, 4, 5, 6 = **6 deposits**!",
      "trap": "Don't blindly subtract $6 - 1 = 5$ deposits (that forgets the Year 1 deposit and gives ₱886.98), and don't add an extra $(1.06)$ factor—the extra factor only applies if you wait one FULL year AFTER the last deposit!",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Economics"
      ]
    },
    {
      "id": "apr25e-24",
      "number": 24,
      "subtopic": "Thermodynamics & Fluids",
      "category": "Computation",
      "twistType": "Adiabatic Calorimetry Mixing",
      "sourceTag": "April 2025 Board Exam PDF — Page 13",
      "prompt": "Hot water at $100^\\circ\\text{C}$ is added to $300\\text{ g}$ of water initially at $0^\\circ\\text{C}$ until the mixture is at $40^\\circ\\text{C}$. The **minimum mass** of added hot water is:",
      "choices": [
        "$120\\text{ g}$",
        "$75\\text{ g}$",
        "$200\\text{ g}$",
        "$60\\text{ g}$"
      ],
      "answerIndex": 2,
      "solution": "The **minimum** hot water assumes zero heat escapes to the surroundings (adiabatic mixing), so all heat lost by the hot water equals the heat gained by the cold water: $$m_{\\text{hot}} \\, c \\, (100 - 40) = m_{\\text{cold}} \\, c \\, (40 - 0)$$ Cancel the specific heat $c$ (same substance—liquid water) and solve for $m_{\\text{hot}}$: $$60 \\, m_{\\text{hot}} = 300 \\times 40 = 12{,}000 \\implies m_{\\text{hot}} = \\frac{12{,}000}{60} = 200\\text{ g}$$",
      "calculatorTip": "Lever-arm shortcut for mixing the same liquid: $m_{\\text{hot}} = m_{\\text{cold}} \\times \\dfrac{T_f - T_c}{T_h - T_f} = 300 \\times \\dfrac{40}{60} = 200\\text{ g}$.",
      "trap": "Choice A ($120\\text{ g}$) comes from dividing $300 \\times 40$ by $100$ instead of $(100 - 40) = 60$! Remember the hot water cools down to $40^\\circ\\text{C}$, NOT to $0^\\circ\\text{C}$.",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Thermodynamics & Fluids"
      ]
    },
    {
      "id": "apr25e-25",
      "number": 25,
      "subtopic": "Thermodynamics & Fluids",
      "category": "Computation",
      "twistType": "Pipe Continuity Equation (Board Key Erratum!)",
      "sourceTag": "April 2025 Board Exam PDF — Page 14 (Board Key Erratum Documented)",
      "prompt": "A garden hose has a $2\\text{ cm}$ **diameter** with $1.4\\text{ m/s}$ water velocity at the opening. How fast does water leave the hose through a $0.5\\text{ cm}$ **diameter** outlet?",
      "choices": [
        "$6.5\\text{ m/s}$",
        "$5.6\\text{ m/s}$",
        "$11.2\\text{ m/s}$",
        "$13\\text{ m/s}$"
      ],
      "answerIndex": 1,
      "solution": "**CRITICAL TRANSPARENCY NOTE (True Physics vs. Printed Board Key):** By true circular-pipe continuity ($A_1 v_1 = A_2 v_2$ with circular area $A = \\frac{\\pi}{4}d^2 \\propto d^2$), halving a diameter multiplies velocity by $4$, and shrinking diameter by $4\\times$ multiplies velocity by $4^2 = 16$: $$v_{2,\\text{true}} = v_1 \\left(\\frac{d_1}{d_2}\\right)^2 = 1.4 \\left(\\frac{2}{0.5}\\right)^2 = 1.4 \\times 16 = 22.4\\text{ m/s}$$ However, **$22.4\\text{ m/s}$ does NOT appear in Choices A–D!** The printed April 2025 board key is **B ($5.6\\text{ m/s}$)**, which comes from applying a **linear ratio** without squaring—as if $2\\text{ cm}^2$ and $0.5\\text{ cm}^2$ were cross-sectional **areas** rather than diameters: $$v_{2,\\text{board key}} = 1.4 \\times \\frac{2}{0.5} = 1.4 \\times 4 = 5.6\\text{ m/s}$$",
      "calculatorTip": "Always compute true circular continuity FIRST: $v_2 = v_1 (d_1 / d_2)^2 = 22.4\\text{ m/s}$. Only when the squared answer is completely absent from all choices—as on this flawed April 2025 item—check whether the exam writer mistakenly treated the numbers as areas ($1.4 \\times 2 / 0.5 = 5.6\\text{ m/s}$).",
      "trap": "**Board-Exam Erratum Alert:** Real fluid mechanics gives **$22.4\\text{ m/s}$** because circular area scales with $d^2$, NOT $d$. Choice B (`5.6 m/s`) is retained here ONLY to match the April 2025 printed board key—never forget to square $d_1 / d_2$ on properly written problems!",
      "path": [
        "ESAS",
        "April 2025 Board Exam (Reconstructed)",
        "Thermodynamics & Fluids"
      ]
    }
  ],
  "codes": {}
});
