window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "tg_board_2024_ee_esas",
  "title": "2024 & 2019–2022 REE Board Practice (Examinee Recollections)",
  "shortTitle": "2024 & 2019–22 Board Practice",
  "subject": "Cross-Subject Past Boards",
  "codes": {},
  "weekTag": "Past Boards 2024 & 2019–22",
  "recommendedMinutes": 110,
  "description": "90 Python-verified practice items reconstructed from examinee recollections and community review compilations (not an official PRC examination paper), covering April 2024 ESAS (28 items), August 2024 EE (42 items), and 2019–2022 ESAS & EE recalls (20 items), routed to their true REE subjects with source typos and unit errata corrected.",
  "questions": [
    {
      "id": "tg24-001",
      "number": 1,
      "subtopic": "Optics & Instrumentation",
      "category": "Concept/Twist",
      "twistType": "Microscope Image Defects",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 1",
      "prompt": "Defects or optical distortions seen in images formed by an optical or electron microscope are called ____.",
      "choices": [
        "Alteration",
        "Aberration",
        "Atomization",
        "Deformation"
      ],
      "answerIndex": 1,
      "solution": "**Aberration** (such as spherical aberration or chromatic aberration) refers to optical or electron-lens imperfections that cause light rays or electron beams to fail to converge to a single sharp focal point, producing blurred or distorted microscope images.",
      "calculatorTip": "Link **lens/microscope defect $\\to$ Aberration** (spherical, chromatic, astigmatism).",
      "trap": "Don't pick 'Deformation' (mechanical shape change under load) or 'Atomization' (breaking liquid into fine droplets).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-002",
      "number": 2,
      "subtopic": "Computer Fundamentals & Security",
      "category": "Concept/Twist",
      "twistType": "E-Commerce Integrity Violation",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 1",
      "prompt": "Which of the following is an example of an **integrity violation** in e-commerce security?",
      "choices": [
        "A website is not actually operated by the entity the customer believes it to be",
        "A merchant uses customer information in a manner not intended by the customer",
        "A customer denies that he or she is the person who placed the order",
        "An unauthorized person intercepts an online communication and changes its content"
      ],
      "answerIndex": 3,
      "solution": "In information security (**CIA triad + non-repudiation**), **integrity** ensures that data is not altered or tampered with in transit or storage. Intercepting a message and **changing its content** directly violates integrity! By contrast, A is an **authenticity** violation, B is a **privacy/confidentiality** violation, and C is a **repudiation** issue.",
      "calculatorTip": "Match security terms: **Altering data = Integrity**; **Impersonating = Authenticity**; **Denying action = Non-repudiation**.",
      "trap": "Choosing Choice A or B confuses integrity (tampering with content) with authenticity or privacy.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-003",
      "number": 3,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "RA 11361 Hazardous Activities",
      "sourceTag": "APRIL-2024-ESAS.pdf — Pages 1–2",
      "prompt": "Under **R.A. 11361** (Anti-Obstruction of Power Lines Act), what refers to burning of waste and other materials, excavation, quarrying, construction, and other activities of the same nature performed partially or wholly inside a power line corridor that threaten the continuous conveyance of electricity?",
      "choices": [
        "Hazardous improvements",
        "Hazardous activities",
        "Power line obstruction",
        "Unsafe act"
      ],
      "answerIndex": 1,
      "solution": "Section 4(e) of **R.A. 11361** defines **hazardous activities** as actions such as burning of waste/materials, excavation, quarrying, construction, and similar operations performed inside a power line corridor that endanger the uninterrupted conveyance of electricity. (By contrast, **hazardous improvements** refers to physical structures/buildings erected inside the corridor.)",
      "calculatorTip": "Key cue in the prompt: '...and other **activities** of the same nature' $\\to$ **Hazardous activities**!",
      "trap": "Don't confuse **hazardous activities** (actions like burning, excavating, quarrying) with **hazardous improvements** (permanent physical structures).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-004",
      "number": 4,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "RA 11361 Uprating Definition",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 2",
      "prompt": "Under **R.A. 11361** / Philippine power-line regulations, what refers to the process of increasing the electrical properties and/or characteristics of a power line and its associated facilities to accommodate present and future requirements of the system or grid?",
      "choices": [
        "Uprating",
        "Upgrading",
        "Research & Development",
        "Improvement"
      ],
      "answerIndex": 0,
      "solution": "**Uprating** specifically refers to increasing the electrical rating/capacity (such as voltage level or current-carrying capability) and associated electrical characteristics of an existing power line to meet present and future grid demands.",
      "calculatorTip": "Notice the electrical cue: increasing electrical **rating** / properties $\\to$ **Uprating** (not generic 'Upgrading').",
      "trap": "Choice B ('Upgrading') is the #1 distractor—in Philippine power-line statutes, raising a line's electrical capacity is formally termed **Uprating**.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-005",
      "number": 5,
      "subtopic": "Engineering Economy",
      "category": "Concept/Twist",
      "twistType": "Material Purchase Price Variance",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 2",
      "prompt": "In standard cost accounting, how is the **material purchase price variance** defined?",
      "choices": [
        "$(\\text{quantity purchased})(\\text{actual price}) - (\\text{quantity purchased})(\\text{standard price})$",
        "$(\\text{actual price} - \\text{standard price})(\\text{quantity used})$",
        "$(\\text{quantity issued} - \\text{standard price})(\\text{standard price})$",
        "$(\\text{quantity purchased} - \\text{quantity used})(\\text{actual price})$"
      ],
      "answerIndex": 0,
      "solution": "The **material purchase price variance** isolates the cost effect of paying a different unit price than budgeted on all units bought, holding volume fixed at **quantity purchased**: $$\\text{MPPV} = Q_{\\text{purchased}}(P_{\\text{actual}} - P_{\\text{standard}}) = Q_{\\text{purchased}} P_{\\text{actual}} - Q_{\\text{purchased}} P_{\\text{standard}}$$",
      "calculatorTip": "Price variance always multiplies $(P_{\\text{actual}} - P_{\\text{standard}})$ by **quantity purchased**; usage/quantity variance multiplies $(Q_{\\text{actual}} - Q_{\\text{std}})$ by **standard price**.",
      "trap": "Choice B uses 'quantity used' instead of 'quantity purchased', which mixes purchase-price variance with material-usage variance.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-006",
      "number": 6,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "MATLAB Symbolic Variables",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 2",
      "prompt": "Which **MATLAB** command correctly declares `x`, `y`, and `z` as symbolic variables in a single statement?",
      "choices": [
        "`sym (x, y, z)`",
        "`syms x y z`",
        "`sym x, y, z`",
        "`syms x, y, z`"
      ],
      "answerIndex": 1,
      "solution": "In MATLAB's Symbolic Math Toolbox, the plural command **`syms`** uses command-style space-separated syntax with **no commas and no parentheses** to declare multiple symbolic variables at once: `syms x y z`.",
      "calculatorTip": "Remember: **`syms` = plural, space-separated, NO commas** (`syms x y z`).",
      "trap": "Adding commas (`syms x, y, z`, Choice D) throws a MATLAB syntax error!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-007",
      "number": 7,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "USB Acronym",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 3",
      "prompt": "In computer hardware, the acronym **USB** stands for ____.",
      "choices": [
        "Unique Serial Bus",
        "Universal Serial Bus",
        "Unary Serial Bus",
        "Universal Secondary Bus"
      ],
      "answerIndex": 1,
      "solution": "**USB** stands for **Universal Serial Bus**, an industry-standard serial interface designed to connect peripherals and deliver both data and DC power over a standardized cable.",
      "calculatorTip": "Standard expansion: **U**niversal **S**erial **B**us.",
      "trap": "Watch out for look-alike distractors swapping 'Universal' with 'Unique' or 'Serial' with 'Secondary'.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-008",
      "number": 8,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "MATLAB Profiler Purpose",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 3",
      "prompt": "In **MATLAB**, what does the built-in **Profiler** tool primarily track?",
      "choices": [
        "execution time",
        "syntax errors",
        "command history",
        "the value of variables"
      ],
      "answerIndex": 0,
      "solution": "The MATLAB **Profiler** (`profile on` / `profile viewer`) measures how much **execution time** is spent in each function and line of code so you can locate performance bottlenecks and speed up your scripts.",
      "calculatorTip": "Think: **Profiler = performance / execution time**; **Debugger = breakpoints & variable values**.",
      "trap": "Choice B ('errors') is handled by the Code Analyzer/Debugger, not the Profiler.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-009",
      "number": 9,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "Scratchpad Memory",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 3",
      "prompt": "What is the term for a small, high-speed internal memory used directly by a processor to store temporary intermediate data so that it can be retrieved very quickly?",
      "choices": [
        "Video memory",
        "Scratchpad memory",
        "Cache memory",
        "Volatile memory"
      ],
      "answerIndex": 1,
      "solution": "**Scratchpad memory** is a dedicated, high-speed on-chip memory block explicitly managed for temporary storage of small working calculations and intermediate results so the processor can access them in minimal clock cycles.",
      "calculatorTip": "Board-exam keyword trigger: `'high-speed memory used to store a small amount of data temporarily'` $\\to$ **Scratchpad memory**!",
      "trap": "Choice C (**Cache memory**) is a strong distractor, because cache automatically mirrors main-memory blocks transparently, whereas **scratchpad memory** is explicitly keyed here as temporary working storage.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-010",
      "number": 10,
      "subtopic": "Mechanics of Materials",
      "category": "Concept/Twist",
      "twistType": "Simply Supported Beam Max Moment",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 3",
      "prompt": "The maximum bending moment in a **simply supported beam** of span $L$ carrying a single concentrated load $W$ at its midpoint is ____.",
      "choices": [
        "$\\dfrac{WL}{4}$",
        "$\\dfrac{WL}{2}$",
        "$WL$",
        "$\\dfrac{WL}{8}$"
      ],
      "answerIndex": 0,
      "solution": "By symmetry, each end support carries reaction $R_A = R_B = \\frac{W}{2}$. Walking to the center of the beam ($x = \\frac{L}{2}$), the maximum bending moment is: $$M_{\\max} = R_A \\cdot \\frac{L}{2} = \\frac{W}{2} \\cdot \\frac{L}{2} = \\frac{WL}{4}$$",
      "calculatorTip": "Compare simply supported beam formulas: **Midpoint point load $W \\implies M_{\\max} = \\frac{WL}{4}$**; **Total uniform load $W \\implies M_{\\max} = \\frac{WL}{8}$** (or $\\frac{wL^2}{8}$).",
      "trap": "Choice D ($\\frac{WL}{8}$) is for a **uniformly distributed** total load $W$, NOT a concentrated point load!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-011",
      "number": 11,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "Bootstrap Program in ROM",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 4",
      "prompt": "What do you call a small program stored in **ROM** that initializes hardware and loads the operating system when a computer powers on?",
      "choices": [
        "Bootstrap program",
        "BIOS program",
        "Bootsector program",
        "CMOS program"
      ],
      "answerIndex": 0,
      "solution": "In computer architecture and operating-systems textbooks (Silberschatz), the initial startup routine stored in ROM/firmware that initializes system registers/devices and loads the OS kernel into RAM is formally called the **bootstrap program** (or bootstrap loader).",
      "calculatorTip": "Remember 'booting up' literally comes from **bootstrap program** stored in ROM.",
      "trap": "Although BIOS implements bootstrapping on legacy PCs, the exact textbook/PRC ESAS definition `'program stored in ROM that loads and initializes the operating system'` is keyed as **Bootstrap program** (Choice A).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-012",
      "number": 12,
      "subtopic": "Fluid Mechanics",
      "category": "Concept/Twist",
      "twistType": "Reynolds Number Ratio Direction",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 4",
      "prompt": "Which of the following fluid mechanics statements is **FALSE**?",
      "choices": [
        "Steady flows do not change with time at any fixed point.",
        "The Reynolds number is the ratio of the viscous force to the inertial force.",
        "The Navier–Stokes equation is the equation of motion for a viscous Newtonian fluid.",
        "Bernoulli's equation applies along a streamline (for steady, incompressible, inviscid flow)."
      ],
      "answerIndex": 1,
      "solution": "Statement B is **FALSE** because it flips the ratio upside down! The **Reynolds number** is the ratio of **inertial force to viscous force** ($Re = \\frac{\\rho v D}{\\mu} = \\frac{\\text{inertial}}{\\text{viscous}}$)—high speed/inertia produces high $Re$ (turbulent), while high viscosity lowers $Re$ (laminar).",
      "calculatorTip": "Check the direction: big velocity $v$ in the numerator $\\implies$ **Inertial on TOP, Viscous on BOTTOM**!",
      "trap": "Reading too fast makes Choice B look right because both words ('viscous' and 'inertial') are present—always verify which force is on **top**!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-013",
      "number": 13,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "RA 7920 Examination Retake Limit",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 4",
      "prompt": "Under **R.A. 7920** (New Electrical Engineering Law), how many total times is an applicant permitted to retake the Registered Electrical Engineer (REE) licensure examination?",
      "choices": [
        "Three",
        "No limit",
        "Four",
        "Six"
      ],
      "answerIndex": 1,
      "solution": "Under **R.A. 7920**, there is **no limit** on the total number of times an applicant may take the REE licensure examination (unlike some other engineering laws that mandate a refresher course after three failures). Note: under Sec. 19, an examinee who achieves a general average of $\\ge 70\\%$ with a single subject below $50\\%$ only retakes that failed subject within **two years**.",
      "calculatorTip": "R.A. 7920 exam attempts: **No limit** (passing = $70\\%$ general average with no subject below $50\\%$).",
      "trap": "Don't apply the 'three tries then refresher' rule from other PRC boards—R.A. 7920 places **no numerical limit** on REE retakes!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-014",
      "number": 14,
      "subtopic": "Materials Science",
      "category": "Concept/Twist",
      "twistType": "Melting Point Definition",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 5",
      "prompt": "What physical property of a material refers to the temperature at which the material liquefies upon heating or solidifies upon cooling?",
      "choices": [
        "Refractive index",
        "Melting point",
        "Controlling",
        "Organizing"
      ],
      "answerIndex": 1,
      "solution": "The **melting point** (also equal to the freezing point for a pure crystalline substance at fixed pressure) is the temperature at which solid and liquid phases coexist in equilibrium—liquefying as heat is added and solidifying as heat is removed.",
      "calculatorTip": "Solid $\\leftrightarrow$ Liquid phase boundary = **Melting point**.",
      "trap": "Refractive index measures how light bends in a medium; Choices C and D are management functions.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-015",
      "number": 15,
      "subtopic": "Engineering Management",
      "category": "Concept/Twist",
      "twistType": "Characteristics of a Project",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 5",
      "prompt": "All of the following are defining characteristics of a **project** **EXCEPT**:",
      "choices": [
        "Repeats itself every month",
        "Consists of interrelated activities",
        "Has a definite beginning and end",
        "Is temporary in nature"
      ],
      "answerIndex": 0,
      "solution": "By PMI and Engineering Management standards, a **project** is a **temporary** endeavor with a **definite beginning and end** consisting of **interrelated activities** to produce a unique product or result. Work that **repeats itself every month** (Choice A) is ongoing **operations**, NOT a project!",
      "calculatorTip": "Contrast: **Project = temporary & unique**; **Operations = ongoing & repetitive**.",
      "trap": "Remember the word **EXCEPT**—all three other choices (B, C, D) are core textbook definitions of a project.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-016",
      "number": 16,
      "subtopic": "Engineering Management",
      "category": "Concept/Twist",
      "twistType": "Handling Supplier Delay",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 5",
      "prompt": "You receive notification that a major item you are purchasing for a project will be delayed. What is the **best first thing** to do?",
      "choices": [
        "Immediately replan the entire project schedule on your own to accommodate the delay.",
        "Immediately tell the customer about the delay and discuss options before checking alternatives.",
        "Meet with the project team to assess the impact and identify alternatives.",
        "Escalate immediately to your manager without analyzing solutions."
      ],
      "answerIndex": 2,
      "solution": "When a procurement delay hits, best project-management practice is to **meet with the team first to analyze schedule/critical-path impact and identify workarounds or alternate suppliers** before escalating or presenting revised options to the customer.",
      "calculatorTip": "PM situational rule: **Analyze & brainstorm options with your team FIRST**, before jumping straight to the sponsor or customer empty-handed.",
      "trap": "Escalating to the customer (B) or manager (D) without first evaluating alternatives with your team leaves you with no solution to propose.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-017",
      "number": 17,
      "subtopic": "Materials Science",
      "category": "Concept/Twist",
      "twistType": "Effects of Cold Working Metals",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 6",
      "prompt": "Which of the following does **cold working** (plastic deformation below the recrystallization temperature) of a metal cause?",
      "choices": [
        "Elongation of grains in the flow direction, an increase in dislocation density, and an overall increase in internal energy of the metal",
        "Elongation of grains in the flow direction, a decrease in dislocation density, and an overall decrease in internal energy of the metal",
        "Elongation of grains in the flow direction, a decrease in dislocation density, and an overall increase in internal energy of the metal",
        "Shortening of grains in the flow direction, a decrease in dislocation density, and an overall decrease in internal energy of the metal"
      ],
      "answerIndex": 0,
      "solution": "Plastically deforming a metal at low temperature (**cold working / strain hardening**) stretches the crystal grains along the working direction, multiplies and tangles **dislocations** (increasing dislocation density, strength, and hardness while reducing ductility), and stores part of the mechanical work as **increased internal strain energy** (which later drives recrystallization during annealing).",
      "calculatorTip": "Cold working = **Elongated grains + MORE dislocations + MORE stored energy** (all go UP except ductility!).",
      "trap": "Don't mix up cold working with **annealing** (heating), which **decreases** dislocation density and relieves internal strain energy.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-018",
      "number": 18,
      "subtopic": "Engineering Economy",
      "category": "Computation",
      "twistType": "Present Worth of Two Deferred Payments",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 6",
      "prompt": "What is the **present worth** of two ₱2,000 payments made at the end of the **third** and **fourth** years if the annual interest rate is $8\\%$?",
      "choices": [
        "₱3,057.72",
        "₱3,507.27",
        "₱3,705.72",
        "₱3,075.27"
      ],
      "answerIndex": 0,
      "solution": "Discount each future ₱2,000 payment back to time $t = 0$ using $P = F(1 + i)^{-n}$ with $i = 0.08$: $$P = \\frac{2{,}000}{(1.08)^3} + \\frac{2{,}000}{(1.08)^4} = 1{,}587.664 + 1{,}470.060 = 3{,}057.72\\text{ PHP}$$",
      "calculatorTip": "Press `2000/1.08^3 + 2000/1.08^4 = 3057.72`.",
      "trap": "Look closely at the transposed digits across all four choices (`3,057.72` vs `3,075.27` vs `3,507.27`)—read your calculator screen digit by digit!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-019",
      "number": 19,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "PRBEE Powers & Foreign Special Permits",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 7",
      "prompt": "Under **R.A. 7920**, which of the following is **NOT** a power and duty of the Board of Electrical Engineering (PRBEE)?",
      "choices": [
        "Issue special permits to any foreign electrical engineers and electricians for any projects and for an indefinite duration of time",
        "Prosecute or institute criminal action against any violator of the Act and/or the rules and regulations of the Board",
        "Determine and evaluate the qualifications of applicants for registration with or without licensure examinations and for special permits",
        "Prescribe, amend, or revise the requirements for PEE and subjects in the REE/RME licensure examinations and their relative weights, subject to Commission approval"
      ],
      "answerIndex": 0,
      "solution": "Under Section 4(i) of **R.A. 7920**, the Board may issue special permits to foreign electrical engineers and electricians ONLY for **specific projects** and for a **definite/limited duration of time**—NEVER for 'any projects' and 'an indefinite duration of time'! Choices B, C, and D are exact statutory powers of the Board.",
      "calculatorTip": "Red-flag phrase in law questions: **'any projects'** and **'indefinite duration'** for foreign permits is ALWAYS illegal under R.A. 7920!",
      "trap": "All four options sound legally formal—spot the subtle poison words `'any projects'` and `'indefinite duration'` in Choice A!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-020",
      "number": 20,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Computation",
      "twistType": "MATLAB Logical Indexing Output",
      "sourceTag": "APRIL-2024-ESAS.pdf — Pages 7–8",
      "prompt": "What is the set of **possible values** that array `a` may contain after executing the following **MATLAB** code? `a = randi(10, [1, 10]); a(3) = 11; a(a>2) = 12;`",
      "choices": [
        "`3, 4, 5, 6, 7, 8, 9, 10, 11, 12`",
        "`1, 2, 12`",
        "`2, 11, 12`",
        "`1, 12`"
      ],
      "answerIndex": 1,
      "solution": "Trace line by line: (1) `randi(10, [1, 10])` creates a $1 \\times 10$ row vector of random integers from `1` to `10`. (2) `a(3) = 11` sets the 3rd element to `11`. (3) `a(a>2) = 12` uses logical indexing to overwrite **every element strictly greater than 2**—including `3..10` AND the `11` at index 3—with `12`! Only values `1` and `2` survive untouched, so every element in `a` must be in **`{1, 2, 12}`**.",
      "calculatorTip": "Check the strict inequality `a > 2`: `1` stays `1`, `2` stays `2`, and EVERYTHING $\\ge 3$ (even `11`!) becomes `12`.",
      "trap": "Choice C (`2, 11, 12`) forgets that `11 > 2` gets overwritten by `12` on the third line, and Choice D forgets that `2 > 2` is **false** so `2` survives!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-021",
      "number": 21,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "MATLAB Built-in Imaginary Unit",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 8 (Case-Sensitivity Note Added)",
      "prompt": "In **MATLAB**, what built-in mathematical definition does lowercase `i` (printed as `\\\"I\\\"` in the source sheet) have by default?",
      "choices": [
        "basic imaginary unit ($\\sqrt{-1}$)",
        "index function",
        "infinity",
        "index variable"
      ],
      "answerIndex": 0,
      "solution": "In MATLAB, both lowercase **`i`** and **`j`** are built-in functions returning the **basic imaginary unit** $\\sqrt{-1}$ (unless shadowed by a user variable). (Infinity is `Inf`, not `i`.)",
      "calculatorTip": "MATLAB built-in constants: **`i` or `j` = $\\sqrt{-1}$**, **`pi` = $3.14159\\ldots$**, **`Inf` = $\\infty$**, **`NaN` = Not-a-Number**.",
      "trap": "Source PDF note: MATLAB is strictly case-sensitive—lowercase `i` is the built-in imaginary unit, whereas uppercase `I` is undefined! The April 2024 ESAS sheet accidentally auto-capitalized `\\\"I\\\"` in the prompt.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-022",
      "number": 22,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "MATLAB Char Array vs String Comparison",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 8",
      "prompt": "In **MATLAB**, given `a = 'stand'` and `b = \\\"stand\\\"`, which statement returns logical `1` (true)?",
      "choices": [
        "`a == b`",
        "`ischar(b)`",
        "`length(a) == length(b)`",
        "`class(a) == class(b)`"
      ],
      "answerIndex": 0,
      "solution": "In MATLAB, single quotes create a **character vector** (`a = 'stand'`, class `'char'`, `length(a) = 5`), while double quotes create a **string scalar** (`b = \\\"stand\\\"`, class `'string'`, `length(b) = 1`). Comparing them with **`a == b`** promotes `a` to a string and compares text equality, returning scalar logical **`1` (true)**! Meanwhile `ischar(b)` is `0`, `length(a) == length(b)` is `5 == 1` (`0`), and `class(a) == class(b)` errors on mismatched char lengths (`4` vs `6`).",
      "calculatorTip": "MATLAB quotes trap: `'stand'` is a `1x5 char` (`length = 5`), `\\\"stand\\\"` is a `1x1 string` (`length = 1`), yet **`a == b` is `1` (true)**!",
      "trap": "Students from Python/C expect `length(a) == length(b)` to be true—in MATLAB, `length(\\\"stand\\\")` is **`1`** (one string element), whereas `strlength(\\\"stand\\\")` is `5`!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-023",
      "number": 23,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "Video Card VGA Fallback Cause",
      "sourceTag": "APRIL-2024-ESAS.pdf — Pages 8–9",
      "prompt": "A technician has installed a new video card and the computer will now only boot into basic **VGA mode**. Which of the following is the most likely cause of the problem?",
      "choices": [
        "There is an operating system incompatibility.",
        "The external monitor is not compatible.",
        "The new card is not DVI compatible.",
        "The incorrect graphics drivers are installed."
      ],
      "answerIndex": 3,
      "solution": "When a newly installed GPU lacks the proper device driver—or still has the old card's **incorrect drivers installed**—the operating system falls back to its generic, low-resolution standard **VGA mode** until the matching GPU driver is installed.",
      "calculatorTip": "Hardware troubleshooting rule: **New GPU stuck in low-res VGA mode $\\to$ Wrong or missing graphics driver**.",
      "trap": "Don't blame the OS or DVI cable when a fresh card displays video cleanly in basic VGA—hardware works, software driver is mismatched.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-024",
      "number": 24,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "Overlaying Multiple MATLAB Plots",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 9",
      "prompt": "How do you plot **multiple graphs on the same set of axes** sequentially in **MATLAB** without erasing the previous curve?",
      "choices": [
        "Using the `hold` function (`hold on`)",
        "Using the `mplot` function",
        "Using the `mstem` function",
        "It cannot be done in MATLAB"
      ],
      "answerIndex": 0,
      "solution": "Calling **`hold on`** retains the existing plot and axes properties so subsequent `plot(...)` commands overlay new curves on the same figure instead of clearing it (`hold off` restores default overwriting behavior). Neither `mplot` nor `mstem` is a standard MATLAB function.",
      "calculatorTip": "MATLAB plotting basics: **`hold on`** = overlay curves on one axes; **`subplot(m,n,p)`** = separate side-by-side axes.",
      "trap": "`mplot` and `mstem` are fabricated distractors—stick to MATLAB's real `hold on` command.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-025",
      "number": 25,
      "subtopic": "Electricity & Physics",
      "category": "Concept/Twist",
      "twistType": "Divergence-Free Magnetic Flux Lines",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 9",
      "prompt": "Which of the following statements about **magnetic flux lines** is **TRUE**?",
      "choices": [
        "Magnetic flux lines have sinks only.",
        "Magnetic flux lines have sources only.",
        "Magnetic flux lines have both sources and sinks.",
        "Magnetic flux lines do not have sources or sinks."
      ],
      "answerIndex": 3,
      "solution": "By Gauss's Law for Magnetism ($\\nabla \\cdot \\mathbf{B} = 0$), isolated magnetic monopoles do not exist—every magnetic flux line forms a **continuous closed loop** with **no beginning (source) and no end (sink)**.",
      "calculatorTip": "Contrast the two Gauss laws: Electric field lines start on $+$ charges (sources) and end on $-$ charges (sinks); **Magnetic flux lines ALWAYS close on themselves (no sources, no sinks)**.",
      "trap": "Don't confuse magnetic poles (N and S) with sources/sinks—inside a bar magnet, flux lines continue right through from S back to N to close the loop!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-026",
      "number": 26,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "Intel Pentium Architecture Width",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 9",
      "prompt": "The original **Intel Pentium** microprocessor (introduced on March 22, 1993) was a ____-bit CPU architecture.",
      "choices": [
        "$16$",
        "$32$",
        "$64$",
        "$128$"
      ],
      "answerIndex": 1,
      "solution": "The original **Intel Pentium** (P5, released March 22, 1993) was a superscalar **32-bit** x86 microprocessor (32-bit internal registers and address bus, paired with a 64-bit external data bus).",
      "calculatorTip": "Intel x86 timeline: `8086/286` = 16-bit; `386/486/`**`Pentium`** = **32-bit**; modern `Core/x86-64` = 64-bit.",
      "trap": "Don't be tripped up by the Pentium's 64-bit external data bus—as an instruction-set/CPU architecture, the original Pentium is strictly a **32-bit** processor.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-027",
      "number": 27,
      "subtopic": "Engineering Management",
      "category": "Concept/Twist",
      "twistType": "Critical Path Method Fact",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 10",
      "prompt": "Which of the following statements about the **Critical Path Method (CPM)** is **CORRECT**?",
      "choices": [
        "The critical path helps determine how long the project will take.",
        "A project network can have only one critical path.",
        "The network diagram structure must change every time the end date changes.",
        "A project can never have a negative float (slack)."
      ],
      "answerIndex": 0,
      "solution": "The **critical path** is the longest-duration sequence of dependent activities through a project network, so its total duration directly determines the minimum time required to finish the project! Choices B, C, and D are all false: a project can have **multiple** tied critical paths, schedule dates don't alter logical precedence, and **negative float** occurs whenever the required deadline is earlier than the calculated finish date.",
      "calculatorTip": "Remember: **Critical path = longest path = project duration** (zero slack on schedule; negative slack if behind a hard deadline).",
      "trap": "Choice B ('only one critical path') and Choice D ('never negative float') are classic PMP/ESAS traps—both are **false**!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-028",
      "number": 28,
      "subtopic": "Engineering Mechanics",
      "category": "Computation",
      "twistType": "Leaning Tower of Pisa Fall Time",
      "sourceTag": "APRIL-2024-ESAS.pdf — Page 11",
      "prompt": "The Leaning Tower of Pisa is $54.5\\text{ m}$ tall. Neglecting air resistance, how long (in seconds) does it take an object dropped from rest at the top to reach the ground?",
      "choices": [
        "$3.48\\text{ s}$",
        "$3.33\\text{ s}$",
        "$34.8\\text{ s}$",
        "$33.3\\text{ s}$"
      ],
      "answerIndex": 1,
      "solution": "From free-fall kinematics $h = \\frac{1}{2}gt^2$ with $h = 54.5\\text{ m}$ and $g = 9.81\\text{ m/s}^2$: $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2(54.5)}{9.81}} = \\sqrt{11.111} = 3.333\\text{ s} \\approx 3.33\\text{ s}$$",
      "calculatorTip": "Press `sqrt(2 * 54.5 / 9.81) = 3.333 s`.",
      "trap": "Notice how April 2024 ESAS asked for **fall time ($3.33\\text{ s}$)** from $54.5\\text{ m}$, whereas April 2026 ESAS asked for **impact speed ($32.85\\text{ m/s}$)** from $55\\text{ m}$—always check whether the prompt asks for **time** or **speed**!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2024 ESAS"
      ]
    },
    {
      "id": "tg24-029",
      "number": 29,
      "subtopic": "Power Plants",
      "category": "Concept/Twist",
      "twistType": "Fastest Cold-Start Power Plant",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 1 (Q3)",
      "prompt": "Which of the following power plants takes the **least time** to start up from cold condition to full-load operation?",
      "choices": [
        "Gas turbine plant",
        "Hydro-electric power plant",
        "Nuclear power plant",
        "Thermal (steam) power plant"
      ],
      "answerIndex": 1,
      "solution": "A **hydro-electric power plant** requires no boiler warm-up, combustion, or steam-pressure buildup—opening the penstock wicket gates brings the turbine-generator from standstill to full load in roughly **1 to 3 minutes**, making hydro the fastest cold-start plant (followed by diesel/gas turbines, while steam and nuclear plants take hours).",
      "calculatorTip": "Startup speed ranking (fastest $\\to$ slowest): **Hydro (mins) $\\to$ Diesel/Gas Turbine $\\to$ Coal/Steam $\\to$ Nuclear (hours/days)**.",
      "trap": "Gas turbines (Choice A) start quickly (~10–20 min), which makes Choice A a tempting trap—but **hydro-electric** is faster from cold standstill!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-030",
      "number": 30,
      "subtopic": "Power Plants",
      "category": "Concept/Twist",
      "twistType": "100 MW Single-Unit Limitation",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 1 (Q4)",
      "prompt": "Which of the following types of power plants **cannot** practically be built with a **single generating unit rated at $100\\text{ MW}$**?",
      "choices": [
        "Diesel power plant",
        "Hydro power plant",
        "Steam power plant",
        "Nuclear power plant"
      ],
      "answerIndex": 0,
      "solution": "Because reciprocating internal-combustion pistons face severe mechanical, thermal, and size constraints, individual **diesel generator sets** are typically limited to a few megawatts (up to ~15–20 MW for huge marine/stationary engines)—they **cannot** come as a single $100\\text{ MW}$ unit. Hydro, steam, and nuclear units routinely exceed $100\\text{ MW}$ to $1{,}000+\\text{ MW}$ per single unit.",
      "calculatorTip": "Unit-size check: **Diesel = small/peaking/standby units**; Hydro, Steam, Nuclear = massive $100\\text{–}1{,}500\\text{ MW}$ single units.",
      "trap": "A diesel **station** can reach $100\\text{ MW}$ only by paralleling many smaller engines—the prompt specifically says a **single unit**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-031",
      "number": 31,
      "subtopic": "Transmission Lines",
      "category": "Computation",
      "twistType": "Transposed Line Inductance per km",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 1 (Q5)",
      "prompt": "A $69\\text{ kV}$ three-phase transposed line uses one ACSR $336{,}400\\text{ cmil}$ $26/7$ Linnet conductor per phase in a horizontal configuration with spacings $D_{12} = 5\\text{ ft}$, $D_{23} = 5\\text{ ft}$, and $D_{13} = 10\\text{ ft}$. If the conductor has a GMR of $0.0243\\text{ ft}$, find the **inductance per phase per kilometer** of the line.",
      "choices": [
        "$1.0963\\text{ mH/km}$",
        "$1.1116\\text{ mH/km}$",
        "$1.1505\\text{ mH/km}$",
        "$1.1233\\text{ mH/km}$"
      ],
      "answerIndex": 1,
      "solution": "First compute the Geometric Mean Distance ($\\text{GMD}$) of the transposed horizontal arrangement: $$\\text{GMD} = \\sqrt[3]{D_{12}\\,D_{23}\\,D_{13}} = \\sqrt[3]{5 \\times 5 \\times 10} = \\sqrt[3]{250} = 6.2996\\text{ ft}$$ Since $\\text{GMD}$ and $\\text{GMR}$ are both in feet, their ratio is dimensionless! Plug straight into $L = 0.2\\ln(\\text{GMD}/\\text{GMR})\\text{ mH/km}$: $$L = 0.2\\ln\\!\\left(\\frac{6.2996}{0.0243}\\right) = 0.2\\ln(259.243) = 1.1116\\text{ mH/km}$$",
      "calculatorTip": "Press `0.2 * ln((5*5*10)^(1/3) / 0.0243) = 1.1116 mH/km`—NO foot-to-meter conversion needed inside $\\ln(\\text{GMD}/\\text{GMR})$!",
      "trap": "Using the conductor radius ($0.36\\text{ in} = 0.03\\text{ ft}$) instead of the given $\\text{GMR} = 0.0243\\text{ ft}$ underestimates inductance (and the diameter `0.72 in` is extra info when GMR is already given!).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-032",
      "number": 32,
      "subtopic": "AC Circuits & Power",
      "category": "Computation",
      "twistType": "Supply Voltage with Leading Load",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 2 (Q7)",
      "prompt": "A single-phase load consisting of a resistance $R$ in parallel with a capacitive reactance $X$ is fed through a line of impedance $Z_{\\text{line}} = 8.4 + j11.2\\ \\Omega$. The load terminal voltage is $1{,}200\\angle 0^\\circ\\text{ V}_{\\text{rms}}$, and the load takes $30\\text{ kVA}$ at **$0.8$ power factor leading**. Find the **supply voltage** $V_S$.",
      "choices": [
        "$1.2 + j0.35\\text{ kV}$",
        "$1.2 - j0.35\\text{ kV}$",
        "$1.536 - j0.098\\text{ kV}$",
        "$1.536 + j0.098\\text{ kV}$"
      ],
      "answerIndex": 0,
      "solution": "Find the load current phasor—because the power factor is **$0.8$ leading**, the current angle is **positive** ($+\\arccos 0.8 = +36.87^\\circ$): $$I = \\frac{30{,}000}{1{,}200}\\angle +36.87^\\circ = 25\\angle +36.87^\\circ = 20 + j15\\text{ A}$$ Now add the line drop $I Z_{\\text{line}}$ to $V_L = 1{,}200 + j0\\text{ V}$: $$I Z_{\\text{line}} = (20 + j15)(8.4 + j11.2) = (168 - 168) + j(224 + 126) = 0 + j350\\text{ V}$$ $$V_S = 1{,}200 + j350\\text{ V} = 1.2 + j0.35\\text{ kV}$$",
      "calculatorTip": "In CMPLX mode: `1200 + (25∠36.87)*(8.4 + 11.2i) = 1200 + 350i V = 1.2 + j0.35 kV`!",
      "trap": "Using a **lagging** angle ($-36.87^\\circ$) instead of **leading** ($+36.87^\\circ$) produces $1.536 + j0.098\\text{ kV}$ (Choice D)—the #1 sign trap!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-033",
      "number": 33,
      "subtopic": "Power Systems & Per-Unit",
      "category": "Computation",
      "twistType": "Per-Unit Shunt Admittance",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 2 (Q9)",
      "prompt": "A three-phase, $345\\text{ kV}$ transmission line has a shunt admittance of $Y_{\\text{sh}} = j2 \\times 10^{-3}\\text{ S}$. Using **$100\\text{ MVA}$** and **$345\\text{ kV}$** as base values, calculate the **per-unit shunt admittance** of the line.",
      "choices": [
        "$j4.76\\text{ pu}$",
        "$j2.38\\text{ pu}$",
        "$j3.57\\text{ pu}$",
        "$j5.95\\text{ pu}$"
      ],
      "answerIndex": 1,
      "solution": "First compute the base impedance $Z_{\\text{base}}$: $$Z_{\\text{base}} = \\frac{V_{\\text{base}}^2}{S_{\\text{base}}} = \\frac{345^2}{100} = 1{,}190.25\\ \\Omega$$ Since $Y_{\\text{base}} = 1 / Z_{\\text{base}}$, converting actual admittance to per-unit means **multiplying** by $Z_{\\text{base}}$: $$Y_{\\text{pu}} = \\frac{Y_{\\text{actual}}}{Y_{\\text{base}}} = Y_{\\text{actual}} \\cdot Z_{\\text{base}} = (j2 \\times 10^{-3})(1{,}190.25) = j2.3805\\text{ pu} \\approx j2.38\\text{ pu}$$",
      "calculatorTip": "Remember: $Z_{\\text{pu}} = Z / Z_{\\text{base}}$, while **$Y_{\\text{pu}} = Y \\times Z_{\\text{base}}$**! Press `2e-3 * 345^2 / 100 = 2.3805`.",
      "trap": "Dividing by $Z_{\\text{base}}$ instead of multiplying gives a tiny $1.68 \\times 10^{-6}\\text{ pu}$—always multiply admittance by $Z_{\\text{base}}$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-034",
      "number": 34,
      "subtopic": "DC Circuits",
      "category": "Computation",
      "twistType": "Two-Wire Feeder Power Loss",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 3 (Q10)",
      "prompt": "A generator supplies a load through a **pair of line wires**, each having a resistance of $0.06\\ \\Omega$. If the load voltage is $120\\text{ V}$ and the load absorbs $4.8\\text{ kW}$, calculate the total **power loss in the line wires**.",
      "choices": [
        "$96\\text{ W}$",
        "$198\\text{ W}$",
        "$192\\text{ W}$",
        "$99\\text{ W}$"
      ],
      "answerIndex": 2,
      "solution": "Find the line current from the load rating: $$I = \\frac{P_L}{V_L} = \\frac{4{,}800\\text{ W}}{120\\text{ V}} = 40\\text{ A}$$ Because current travels out through one wire and returns through the second wire (**pair of wires**), total line resistance is $R_{\\text{line}} = 2 \\times 0.06 = 0.12\\ \\Omega$: $$P_{\\text{loss}} = I^2 R_{\\text{line}} = 40^2 \\times 0.12 = 1{,}600 \\times 0.12 = 192\\text{ W}$$",
      "calculatorTip": "Press `(4800/120)^2 * (2 * 0.06) = 192 W`.",
      "trap": "Forgetting the factor of **$2$** for the return wire gives $40^2 \\times 0.06 = 96\\text{ W}$ (Choice A)—the classic two-wire trap!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-035",
      "number": 35,
      "subtopic": "Circuit Analysis",
      "category": "Computation",
      "twistType": "3-Variable Nodal System",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 3 (Q13)",
      "prompt": "Given the following linear nodal equations for a circuit: $$2V_1 + V_2 = 5, \\qquad -V_1 + 3V_2 + 2V_3 = 1, \\qquad -V_1 + 2V_3 = 3$$ Determine the value of **$V_1$**.",
      "choices": [
        "$-0.667\\text{ V}$",
        "$2.916\\text{ V}$",
        "$2.833\\text{ V}$",
        "$1.333\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "Spot the instant shortcut: the second and third equations share the exact same $(-V_1 + 2V_3)$ block! Substitute $-V_1 + 2V_3 = 3$ straight into the second equation: $$3 + 3V_2 = 1 \\implies 3V_2 = -2 \\implies V_2 = -\\frac{2}{3}\\text{ V}$$ Plug $V_2 = -\\frac{2}{3}$ into the first equation $2V_1 + V_2 = 5$: $$2V_1 = 5 - \\left(-\\frac{2}{3}\\right) = \\frac{17}{3} \\implies V_1 = \\frac{17}{6} = 2.833\\text{ V}$$",
      "calculatorTip": "Use `EQN -> Simultaneous 3 Unknowns` (coefficients `[2,1,0,5]`, `[-1,3,2,1]`, `[-1,0,2,3]`) to verify $V_1 = 2.833\\text{ V}$ and $V_2 = -0.667\\text{ V}$.",
      "trap": "Choice A (`-0.667 V`) is **$V_2$**, not $V_1$! Always double-check which unknown the prompt asks for.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-036",
      "number": 36,
      "subtopic": "AC Circuits & Resonance",
      "category": "Computation",
      "twistType": "LC Resonance Unit-Erratum Check",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 3 (Q14 — Source Unit Erratum Caught!)",
      "prompt": "An ideal $LC$ circuit has an oscillation frequency of $f = 10^5\\text{ Hz}$ ($100\\text{ kHz}$). If $C = 0.1\\ \\mu\\text{F}$, what is the exact required inductance $L$?",
      "choices": [
        "$25.3\\ \\mu\\text{H}$",
        "$25.3\\text{ mH}$",
        "$1.0\\text{ mH}$",
        "$2.53\\text{ mH}$"
      ],
      "answerIndex": 0,
      "solution": "From the resonant frequency formula $f = \\frac{1}{2\\pi\\sqrt{LC}}$, solve directly for $L$: $$L = \\frac{1}{(2\\pi f)^2 C} = \\frac{1}{(2\\pi \\times 10^5)^2 (0.1 \\times 10^{-6})} = 2.533 \\times 10^{-5}\\text{ H} = 25.33\\ \\mu\\text{H}$$",
      "calculatorTip": "Press `1 / ((2*pi*10^5)^2 * 0.1e-6) = 2.533e-5 H = 25.3 uH`.",
      "trap": "Source Erratum Flag: the raw August 2024 PDF listed `A. 25 mH`—a **$1{,}000\\times$ unit typo** (`mH` instead of `μH`)! Note also that `1 mH` (Choice C) comes from forgetting $2\\pi$ (treating $10^5$ as $\\omega\\text{ rad/s}$ instead of $f\\text{ Hz}$).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-037",
      "number": 37,
      "subtopic": "Magnetics & Inductors",
      "category": "Computation",
      "twistType": "Self-Inductance L2 of Coupled Coils",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 4 (Q15)",
      "prompt": "When coil 1 of a symmetrical magnetically coupled pair carries $I_1 = 5\\text{ A}$, the resulting leakage flux is $\\Phi_{11} = 0.4\\text{ mWb}$ and mutual flux is $\\Phi_{12} = 0.8\\text{ mWb}$. If the turns are $N_1 = 500$ and $N_2 = 1{,}500$ (with equal coupling factor $k$), find the self-inductance **$L_2$** of coil 2.",
      "choices": [
        "$60\\text{ mH}$",
        "$120\\text{ mH}$",
        "$1{,}080\\text{ mH}$",
        "$240\\text{ mH}$"
      ],
      "answerIndex": 2,
      "solution": "Because both coils sit on the same magnetic path, self-inductance scales with the **square of the turns ratio** ($L \\propto N^2$)! First find $L_1$ from total flux $\\Phi_1 = 0.4 + 0.8 = 1.2\\text{ mWb}$: $$L_1 = \\frac{N_1 \\Phi_1}{I_1} = \\frac{500(1.2 \\times 10^{-3})}{5} = 120\\text{ mH}$$ Since $N_2 / N_1 = 1{,}500 / 500 = 3$: $$L_2 = L_1\\left(\\frac{N_2}{N_1}\\right)^2 = 120 \\times 3^2 = 1{,}080\\text{ mH}$$ Equivalently, $k = 0.8/1.2 = \\frac{2}{3}$, $M = 240\\text{ mH}$, and $L_2 = \\frac{M^2}{k^2 L_1} = \\frac{240^2}{(4/9)(120)} = 1{,}080\\text{ mH}$.",
      "calculatorTip": "Lightning shortcut: $L_1 = 120\\text{ mH}$, turns ratio $= 3$, so $L_2 = 120 \\times 3^2 = 1{,}080\\text{ mH}$!",
      "trap": "Choice B (`120 mH`) is $L_1$ and Choice D (`240 mH`) is mutual inductance $M$—check which parameter ($L_1$, $M$, or $L_2$) the question asks for!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-038",
      "number": 38,
      "subtopic": "Transmission Lines",
      "category": "Computation",
      "twistType": "Max Power over Short Line with VR Limit",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 4 (Q16)",
      "prompt": "What is the **maximum three-phase real power** that can be transmitted over a short transmission line having a per-phase impedance of $Z = 0.3 + j0.4\\ \\Omega$ if the receiving-end voltage is $6{,}351\\text{ V}$ per phase and the voltage regulation must not exceed $5\\%$?",
      "choices": [
        "$108.9\\text{ MW}$",
        "$120.3\\text{ MW}$",
        "$112.7\\text{ MW}$",
        "$106.2\\text{ MW}$"
      ],
      "answerIndex": 0,
      "solution": "Maximum regulation of $5\\%$ caps the sending-end phase voltage at $V_S = 1.05 V_R = 1.05(6{,}351) = 6{,}668.55\\text{ V}$. The impedance magnitude is $|Z| = \\sqrt{0.3^2 + 0.4^2} = 0.5\\ \\Omega$. Apply the short-line maximum-receiving-power equation (at $\\delta = \\theta_Z$): $$P_{R,\\max} = 3\\left(\\frac{V_S V_R}{|Z|} - \\frac{V_R^2 R}{|Z|^2}\\right) = 3\\left(\\frac{6{,}668.55 \\times 6{,}351}{0.5} - \\frac{6{,}351^2 \\times 0.3}{0.25}\\right)$$ $$P_{R,\\max} = 3(84.704 - 48.402)\\text{ MW} = 3(36.302) = 108.91\\text{ MW} \\approx 108.9\\text{ MW}$$",
      "calculatorTip": "Press `3 * (1.05*6351^2/0.5 - 6351^2*0.3/0.25) / 1e6 = 108.91 MW`.",
      "trap": "Notice $6{,}351\\text{ V/ph}$ is $11\\text{ kV}/\\sqrt{3}$! Forgetting the resistance subtraction term $-\\frac{V_R^2 R}{Z^2}$ wildly overestimates power; note also the raw PDF dropped the `j` in `(0.3 + 0.4)`.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-039",
      "number": 39,
      "subtopic": "Switchgear & Protection",
      "category": "Concept/Twist",
      "twistType": "SF6 Circuit Breaker Drawbacks",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 4 (Q17)",
      "prompt": "Which of the following are well-known operational drawbacks of **$\\text{SF}_6$ (sulfur hexafluoride) circuit breakers**? (I) Sealing problems preventing gas leaks; (II) Ingress of moisture into the gas system is dangerous (forming corrosive toxic byproducts under arcing).",
      "choices": [
        "I only",
        "Either I or II",
        "II only",
        "Both I and II"
      ],
      "answerIndex": 3,
      "solution": "**Both I and II** are major practical drawbacks of $\\text{SF}_6$ breakers: high-pressure gas joints require precision **sealing** (and leaked $\\text{SF}_6$ is a potent greenhouse gas), and **moisture ingress** reacts with arced $\\text{SF}_6$ decomposition products to form corrosive hydrofluoric acid ($\\text{HF}$) and toxic fluorides that damage internal insulation.",
      "calculatorTip": "Remember both $\\text{SF}_6$ hazards: **Sealing (gas leaks)** AND **Moisture (corrosive/toxic arc byproducts)** $\\to$ **Both I and II**.",
      "trap": "Don't dismiss sealing problems as minor—gas pressure monitoring and leak tightness are top maintenance concerns in every $\\text{SF}_6$ substation.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-040",
      "number": 40,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Step-Up Transformer Power Scaling",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 4 (Q18)",
      "prompt": "The primary of an ideal **$1:3$ step-up transformer** (step-up voltage ratio $3$) is connected to a voltage source, and a resistor $R$ connected across the secondary dissipates power $P$. If that same resistor $R$ is instead connected **directly across the source**, what power will it dissipate?",
      "choices": [
        "$9P$",
        "$P$",
        "$\\dfrac{P}{9}$",
        "$\\dfrac{P}{3}$"
      ],
      "answerIndex": 2,
      "solution": "With a $3\\times$ step-up transformer, the voltage across the resistor is $V_2 = 3 V_S$, so it dissipates $P = \\frac{(3 V_S)^2}{R} = 9\\frac{V_S^2}{R}$. Connecting $R$ directly to the source applies only $V_S$ (one-third of the secondary voltage), cutting power by $3^2 = 9$: $$P_{\\text{direct}} = \\frac{V_S^2}{R} = \\frac{P}{9}$$",
      "calculatorTip": "Power scales as **$V^2$**: removing a $3\\times$ step-up drops voltage by $3\\times$ and drops power by $3^2 = 9\\times \\implies P/9$!",
      "trap": "Choice A ($9P$) reverses step-up and step-down; Choice D ($P/3$) forgets to **square** the turns ratio! (Note: the raw PDF wrote '3:1 step up' meaning $3\\times$ step-up.)",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-041",
      "number": 41,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Negligible Core Loss in SC Test",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 4 (Q19)",
      "prompt": "Why are **core losses** (hysteresis and eddy-current losses) negligible during a **short-circuit test** conducted on a power transformer?",
      "choices": [
        "Power factor is high",
        "Frequency is low",
        "The mutual core flux is very small",
        "Current is high"
      ],
      "answerIndex": 2,
      "solution": "During a short-circuit test, only about **$5\\%$ to $10\\%$ of rated voltage** is applied to circulate full-load current. Because core flux $\\Phi_m$ is proportional to applied voltage ($V \\propto f\\Phi_m$) and core loss scales roughly as $\\Phi_m^2$, a $10\\%$ voltage produces roughly $(0.10)^2 = 1\\%$ of normal core loss—**the mutual flux is very small**, so the wattmeter measures virtually pure full-load copper loss!",
      "calculatorTip": "Test contrast: **OC test** = rated $V$ (full flux $\\to$ **core loss**); **SC test** = tiny $V$, rated $I$ (tiny flux $\\to$ **copper loss**).",
      "trap": "Choice D ('Current is high') explains why **copper** loss is large, NOT why **core** loss is tiny—core loss depends on **voltage/flux**, not load current!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-042",
      "number": 42,
      "subtopic": "Power Plants & Energy",
      "category": "Computation",
      "twistType": "Exponential Energy Growth Quadrupling",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 5 (Q20)",
      "prompt": "If the continuous growth rate of a country's energy consumption is $6.9\\%$ per year, in approximately how many years will energy consumption **quadruple** ($4\\times$)?",
      "choices": [
        "$16\\text{ years}$",
        "$22\\text{ years}$",
        "$19.1\\text{ years}$",
        "$20.1\\text{ years}$"
      ],
      "answerIndex": 3,
      "solution": "Using continuous exponential growth $E(t) = E_0 e^{rt}$ with $r = 0.069$ and $E/E_0 = 4$: $$e^{0.069 t} = 4 \\implies t = \\frac{\\ln 4}{0.069} = \\frac{1.3863}{0.069} = 20.09\\text{ years} \\approx 20.1\\text{ years}$$ (Notice the Rule of 70 shortcut: doubling time $\\approx \\frac{69.3}{6.9} \\approx 10.04\\text{ yr}$, so quadrupling takes two doublings $\\approx 20.1\\text{ yr}$!)",
      "calculatorTip": "Press `ln(4) / 0.069 = 20.09 years`.",
      "trap": "Using discrete annual compounding $(1.069)^t = 4$ yields $20.78\\text{ yr}$; energy-growth board problems from physics/power texts use continuous compounding $e^{rt}$ (`20.1 years`, Choice D).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-043",
      "number": 43,
      "subtopic": "Power System Protection",
      "category": "Concept/Twist",
      "twistType": "IEEE Device 51",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 5 (Q21)",
      "prompt": "What is the standard **IEEE / ANSI device function number** for an **AC time overcurrent relay**?",
      "choices": [
        "$67$",
        "$51$",
        "$52$",
        "$27$"
      ],
      "answerIndex": 1,
      "solution": "**IEEE Device 51** designates an **AC time overcurrent relay** (inverse-time or definite-time delay before tripping). Meanwhile, `50` is instantaneous overcurrent, `52` is an AC circuit breaker, `67` is AC directional overcurrent, and `27` is undervoltage.",
      "calculatorTip": "Easy pair: **`50`** = instant overcurrent (zero wait); **`51`** = time overcurrent (+1 step delay); **`52`** = AC circuit breaker!",
      "trap": "Mixing up `51` (time OC relay) with `52` (AC circuit breaker) or `50` (instantaneous OC) is a frequent slip.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-044",
      "number": 44,
      "subtopic": "Communications",
      "category": "Concept/Twist",
      "twistType": "Basic Communication System Elements",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 5 (Q22)",
      "prompt": "Which of the following is **NOT** one of the three fundamental blocks included in every basic electronic communication system?",
      "choices": [
        "Antenna",
        "Transmitter",
        "Communication channel (medium)",
        "Receiver"
      ],
      "answerIndex": 0,
      "solution": "Every electronic communication system—wired or wireless—requires three universal blocks: a **transmitter**, a **communication channel (medium)**, and a **receiver**. An **antenna** is only needed for **wireless/RF** links (fiber-optic and copper-cable systems do not use antennas).",
      "calculatorTip": "Shannon's 3 universal blocks: **Transmitter $\\to$ Channel $\\to$ Receiver** (antenna is wireless-only).",
      "trap": "Because radio diagrams always draw antennas, students forget that wired systems (Ethernet, fiber, telephone) are basic communication circuits without any antenna!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-045",
      "number": 45,
      "subtopic": "Transients",
      "category": "Computation",
      "twistType": "RC Time Constant from Half-Charge Time",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 6 (Q27)",
      "prompt": "An initially uncharged capacitor in series with a resistor is connected to a DC source. At $t = 10\\text{ ms}$, its charge reaches **half** of its final steady-state value. What is the **time constant** $\\tau$ of this RC circuit?",
      "choices": [
        "$2.3\\text{ ms}$",
        "$10\\text{ ms}$",
        "$14.4\\text{ ms}$",
        "$6.9\\text{ ms}$"
      ],
      "answerIndex": 2,
      "solution": "Capacitor charging follows $q(t) = Q_f\\left(1 - e^{-t/\\tau}\\right)$. Setting $q(10\\text{ ms}) = 0.5\\,Q_f$: $$1 - e^{-10/\\tau} = 0.5 \\implies e^{-10/\\tau} = 0.5 \\implies \\frac{10}{\\tau} = \\ln 2 \\implies \\tau = \\frac{10}{\\ln 2} = 14.43\\text{ ms}$$",
      "calculatorTip": "Remember: half-life $t_{1/2} = \\tau \\ln 2 \\approx 0.693\\,\\tau$, so **$\\tau = t_{1/2} / 0.693 = 10 / 0.693 = 14.4\\text{ ms}$**!",
      "trap": "Multiplying $10 \\times 0.693 = 6.93\\text{ ms}$ (Choice D) goes backwards—since a capacitor reaches $63.2\\%$ at $t = 1\\tau$, reaching only $50\\%$ happens **before** $1\\tau$, so $\\tau$ MUST be **larger** than $10\\text{ ms}$! (Raw PDF rounded `14.4 ms` to `14`.)",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-046",
      "number": 46,
      "subtopic": "AC Circuits & Transients",
      "category": "Computation",
      "twistType": "Capacitor Current from Energy Waveform",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 6 (Q28)",
      "prompt": "The instantaneous energy stored in a $25\\ \\mu\\text{F}$ capacitor is $W(t) = 12\\sin^2(377t)\\text{ J}$. Determine the instantaneous **current** $i(t)$ in amperes flowing through the capacitor.",
      "choices": [
        "$9.23\\sin(377t)\\text{ A}$",
        "$9.23\\cos(377t)\\text{ A}$",
        "$6\\cos(377t)\\text{ A}$",
        "$6\\sin(377t)\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "Relate stored energy to capacitor voltage via $W(t) = \\frac{1}{2}C v(t)^2$: $$v(t) = \\sqrt{\\frac{2 W(t)}{C}} = \\sqrt{\\frac{24}{25 \\times 10^{-6}}}\\,\\sin(377t) = 979.80\\sin(377t)\\text{ V}$$ Now differentiate to get capacitor current $i(t) = C\\frac{dv}{dt}$: $$i(t) = (25 \\times 10^{-6})(979.80)(377)\\cos(377t) = 9.235\\cos(377t)\\text{ A} \\approx 9.23\\cos(377t)\\text{ A}$$",
      "calculatorTip": "Clean shortcut: $I_{\\text{peak}} = \\omega\\sqrt{2 C W_{\\max}} = 377\\sqrt{2(25\\times 10^{-6})(12)} = 9.235\\text{ A}$, and $\\frac{d}{dt}\\sin(\\omega t) = \\omega\\cos(\\omega t)$!",
      "trap": "Choice A (`9.23 sin 377t`) has the exact right amplitude but forgets that differentiating $\\sin(377t)$ turns it into **$\\cos(377t)$**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-047",
      "number": 47,
      "subtopic": "DC Circuits",
      "category": "Computation",
      "twistType": "Max Operating Temp for 20% R Rise",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 7 (Q30)",
      "prompt": "A copper wire has a resistance of $25\\ \\Omega$ at $10^\\circ\\text{C}$, where its temperature coefficient of resistance is $\\alpha_{10} = 0.00405\\ ^\\circ\\text{C}^{-1}$. What is the **maximum operating temperature** if its resistance is allowed to increase by at most $20\\%$?",
      "choices": [
        "$60.13^\\circ\\text{C}$",
        "$59.24^\\circ\\text{C}$",
        "$58.80^\\circ\\text{C}$",
        "$59.38^\\circ\\text{C}$"
      ],
      "answerIndex": 3,
      "solution": "A $20\\%$ increase means $R_2 / R_1 = 1.20$. Using $R_2 = R_1\\left[1 + \\alpha_1(T_2 - T_1)\\right]$: $$1.20 = 1 + 0.00405(T_2 - 10) \\implies T_2 - 10 = \\frac{0.20}{0.00405} = 49.38^\\circ\\text{C}$$ Add the starting temperature $T_1 = 10^\\circ\\text{C}$: $$T_2 = 10 + 49.38 = 59.38^\\circ\\text{C}$$",
      "calculatorTip": "Press `10 + 0.20 / 0.00405 = 59.38 C`—notice the initial $25\\ \\Omega$ value cancels out completely!",
      "trap": "Using the inferred-zero-resistance approximation $T_0 = 234.5^\\circ\\text{C}$ instead of the given $\\alpha_{10} = 0.00405$ shifts the answer to $58.9^\\circ\\text{C}$ (near Choice C)—always use the explicitly given $\\alpha$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-048",
      "number": 48,
      "subtopic": "Power Plants",
      "category": "Computation",
      "twistType": "Hydro Reservoir Potential Energy",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 7 (Q31 — Source Unit Typo Caught!)",
      "prompt": "Two million cubic meters ($2 \\times 10^6\\text{ m}^3$) of water is stored in a reservoir feeding a hydro turbine with its center of mass $50\\text{ m}$ above the turbine. If losses are negligible and water density is $993\\text{ kg/m}^3$, how much total energy (in **$\\text{MWh}$**) will that volume of water produce?",
      "choices": [
        "$260\\text{ MWh}$",
        "$271\\text{ MWh}$",
        "$265\\text{ MWh}$",
        "$280\\text{ MWh}$"
      ],
      "answerIndex": 1,
      "solution": "Compute gravitational potential energy $E = mgh = (\\rho V) g h$: $$E = (993\\text{ kg/m}^3)(2 \\times 10^6\\text{ m}^3)(9.81\\text{ m/s}^2)(50\\text{ m}) = 9.7413 \\times 10^{11}\\text{ J}$$ Convert joules to megawatt-hours using $1\\text{ MWh} = 3.6 \\times 10^9\\text{ J}$: $$E = \\frac{9.7413 \\times 10^{11}}{3.6 \\times 10^9} = 270.59\\text{ MWh} \\approx 271\\text{ MWh}$$",
      "calculatorTip": "Press `2e6 * 993 * 9.81 * 50 / 3.6e9 = 270.6 MWh`.",
      "trap": "Source Erratum Flag: the raw August 2024 PDF misprinted the asked unit as `'kWh/cu.m'` (which would be $0.135\\text{ Wh/m}^3$), whereas the numerical choices (`260, 271, 265, 280`) are clearly total energy in **$\\text{MWh}$** ($270.6 \\approx 271\\text{ MWh}$)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-049",
      "number": 49,
      "subtopic": "Power System Protection",
      "category": "Concept/Twist",
      "twistType": "Lightning Arrester Placement",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 7 (Q33)",
      "prompt": "Where should a **surge (lightning) arrester** be physically installed in a substation to provide maximum insulation protection?",
      "choices": [
        "Far away from the transformer",
        "As close as possible (near) to the transformer",
        "Near the circuit breaker only",
        "Away from the circuit breaker"
      ],
      "answerIndex": 1,
      "solution": "A lightning arrester must be installed **as close as physically possible to the power transformer** terminals so that traveling surge waves do not reflect and double in voltage along the lead length between the arrester and the transformer bushings (protecting the most expensive substation asset!).",
      "calculatorTip": "Substation golden rule: **Arrester hugs the Transformer** (minimizing separation distance and reflected surge overvoltage).",
      "trap": "Placing the arrester far away lets fast-front lightning waves bounce up to nearly $2\\times$ the arrester's discharge voltage at the transformer bushing!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-050",
      "number": 50,
      "subtopic": "PEC & Philippine Grid Code",
      "category": "Concept/Twist",
      "twistType": "PGC Red Alert Notice",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 7 (Q34)",
      "prompt": "Under the **Philippine Grid Code (PGC)**, which alert notice is issued by the System Operator when the **power supply is insufficient** to meet the transmission grid's consumer demand and regulating reserve requirement (zero contingency reserve / imminent load dropping)?",
      "choices": [
        "Red Alert",
        "Yellow Alert",
        "Blue Alert",
        "Security Alert"
      ],
      "answerIndex": 0,
      "solution": "In the Philippine Grid Code: **Red Alert** signals that the available power supply is **insufficient** to meet consumer demand and regulating reserve (zero contingency reserve; manual load dropping / rotating brownouts may occur). By contrast, **Yellow Alert** warns that operating reserve has fallen below the required contingency reserve margin (grid is tight, no supply deficit yet), and **Blue Alert** warns of an approaching weather/tropical disturbance.",
      "calculatorTip": "PGC alert colors: **Blue = incoming storm/typhoon**, **Yellow = low reserve margin**, **Red = insufficient supply (blackout risk)**.",
      "trap": "Don't mix up **Yellow Alert** (thin reserve margin) with **Red Alert** (actual supply insufficiency)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-051",
      "number": 51,
      "subtopic": "Transformers & DC Circuits",
      "category": "Computation",
      "twistType": "Series Dropping Resistor on Transformer Secondary",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 8 (Q37)",
      "prompt": "An ideal transformer has a voltage rating of $2{,}300 / 230\\text{ V}$. A motor connected to the secondary draws $30\\text{ A}$ at $200\\text{ V}$ (unity PF). What series resistance must be inserted on the secondary side to maintain $200\\text{ V}$ across the motor?",
      "choices": [
        "$0.67\\ \\Omega$",
        "$1.0\\ \\Omega$",
        "$0.75\\ \\Omega$",
        "$10\\ \\Omega$"
      ],
      "answerIndex": 1,
      "solution": "The transformer secondary supplies $230\\text{ V}$ while the motor needs $200\\text{ V}$, so the series dropping resistor must absorb $230 - 200 = 30\\text{ V}$ while carrying the $30\\text{ A}$ load current: $$R = \\frac{V_{\\text{drop}}}{I} = \\frac{230 - 200}{30} = \\frac{30}{30} = 1.0\\ \\Omega$$",
      "calculatorTip": "Press `(230 - 200) / 30 = 1 ohm`.",
      "trap": "Choice D (`10 Ω`) divides $2300 - 2000$ by $30$ (forgetting primary current is $3\\text{ A}$, not $30\\text{ A}$—on the primary side the referred resistance would be $1 \\times 10^2 = 100\\ \\Omega$).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-052",
      "number": 52,
      "subtopic": "AC Circuits & Power",
      "category": "Computation",
      "twistType": "Complex Power of Parallel Load",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 8 (Q39)",
      "prompt": "Two loads connected in parallel across a single-phase $240\\text{ V}_{\\text{rms}}$ source draw a **total real power** of $400\\text{ kW}$ at **$0.80$ power factor lagging**. One load draws $120\\text{ kW}$ at **$0.96$ power factor leading**. Find the **complex power** $S_2$ of the other load.",
      "choices": [
        "$280 - j265\\text{ kVA}$",
        "$280 + j265\\text{ kVA}$",
        "$280 - j335\\text{ kVA}$",
        "$280 + j335\\text{ kVA}$"
      ],
      "answerIndex": 3,
      "solution": "Compute total complex power ($0.80$ lag $\\implies Q_{\\text{tot}} > 0$) and Load 1's complex power ($0.96$ lead $\\implies Q_1 < 0$): $$Q_{\\text{tot}} = 400\\tan(\\arccos 0.80) = 400(0.75) = +300\\text{ kvar}$$ $$Q_1 = -120\\tan(\\arccos 0.96) = -120\\left(\\frac{0.28}{0.96}\\right) = -35\\text{ kvar}$$ Subtract Load 1 from the total to get Load 2: $$P_2 = 400 - 120 = 280\\text{ kW}, \\qquad Q_2 = +300 - (-35) = +335\\text{ kvar}$$ Therefore, **$S_2 = 280 + j335\\text{ kVA}$**.",
      "calculatorTip": "Watch the double minus! `Q2 = 400*tan(acos(0.8)) - (-120*tan(acos(0.96))) = 300 + 35 = +335 kvar`.",
      "trap": "Choice B (`280 + j265 kVA`) makes the #1 board-exam error: treating the **leading** load's reactive power as $+35\\text{ kvar}$ instead of $-35\\text{ kvar}$ ($300 - 35 = 265$)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-053",
      "number": 53,
      "subtopic": "DC Circuits",
      "category": "Computation",
      "twistType": "Parallel-Series Resistor Voltage",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 9 (Q44) & Page 10 (Q49)",
      "prompt": "A $3\\ \\Omega$ resistor and a $1.5\\ \\Omega$ resistor are wired in **parallel**, and this combination is wired in **series** with a $4\\ \\Omega$ resistor and a $10\\text{ V}$ DC source. What is the voltage across the **$3\\ \\Omega$ resistor**?",
      "choices": [
        "$8.0\\text{ V}$",
        "$0.67\\text{ V}$",
        "$2.0\\text{ V}$",
        "$4.0\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "First collapse the parallel pair ($3\\ \\Omega \\parallel 1.5\\ \\Omega$): $$R_p = \\frac{3 \\times 1.5}{3 + 1.5} = \\frac{4.5}{4.5} = 1.0\\ \\Omega$$ Now apply the voltage-divider rule across $R_p = 1.0\\ \\Omega$ in series with $4\\ \\Omega$: $$V_p = 10 \\times \\frac{1.0}{1.0 + 4.0} = 2.0\\text{ V}$$ Because the $3\\ \\Omega$ and $1.5\\ \\Omega$ resistors are in parallel, BOTH have the exact same **$2.0\\text{ V}$** across them!",
      "calculatorTip": "Press `10 * 1 / (1 + 4) = 2 V` (note $3 \\parallel 1.5 = 1\\ \\Omega$ in your head!).",
      "trap": "Choice A (`8.0 V`) is the voltage across the **$4\\ \\Omega$** series resistor, and Choice B (`0.67`) is the **current in amperes** ($2\\text{ V}/3\\ \\Omega = 0.67\\text{ A}$) through the $3\\ \\Omega$ resistor—not its voltage!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-054",
      "number": 54,
      "subtopic": "Electrical Machines",
      "category": "Concept/Twist",
      "twistType": "Household Food Mixer Motor",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 11 (Q51)",
      "prompt": "Which type of single-phase electric motor is generally used in **household food mixers**, blenders, and vacuum cleaners?",
      "choices": [
        "Shaded-pole motor",
        "Universal motor",
        "Split-phase motor",
        "Capacitor-start motor"
      ],
      "answerIndex": 1,
      "solution": "A **universal motor** (AC/DC series-wound commutator motor) delivers very high starting torque and high operating speeds well above $3{,}600\\text{ rpm}$ in a compact, lightweight frame—making it the standard motor for **food mixers, blenders, hand drills, and vacuum cleaners**.",
      "calculatorTip": "Appliance motor cheat sheet: **Food mixers/drills/vacuums = Universal**; **Desk fans/small blowers = Shaded-pole or PSC**; **Compressors/pumps = Capacitor-start**.",
      "trap": "Shaded-pole motors (Choice A) have very low starting torque and low efficiency—they are for tiny fans/clocks, never heavy mixing blades!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-055",
      "number": 55,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "OLTC Tap Placement on HV Side",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 11 (Q52)",
      "prompt": "In an **on-load tap-changing (OLTC)** power transformer, voltage taps are normally provided on which winding?",
      "choices": [
        "LV side",
        "HV side",
        "Both LV and HV equally",
        "Tertiary winding only"
      ],
      "answerIndex": 1,
      "solution": "Tappings are placed on the **high-voltage (HV) winding** for three practical reasons: (1) the HV winding carries **much lower current**, so tap-changer switch contacts can be smaller and suffer far less arcing; (2) the HV winding has **more turns**, enabling finer step-by-step voltage resolution; and (3) the HV winding is physically wound on the **outside** of the LV winding, making tap leads far easier to bring out!",
      "calculatorTip": "Lock in: **Tap changer = HV side** (Lower current $\\to$ less arcing + more turns $\\to$ finer steps + outer winding $\\to$ easy access!).",
      "trap": "Students sometimes guess LV side thinking 'that's where the load voltage is adjusted'—actually, switching heavy LV load currents under load would require massive, expensive contacts!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-056",
      "number": 56,
      "subtopic": "Transmission Lines",
      "category": "Computation",
      "twistType": "Equilateral 3-Phase Line Inductance",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 12 (Q55)",
      "prompt": "The conductors of a three-phase transmission line are arranged at the corners of an **equilateral triangle** with sides of $6\\text{ m}$ each. If the solid round conductors have a diameter of **$500\\text{ mils}$** and the line is **$50\\text{ km}$** long, what is the total **inductance per phase**?",
      "choices": [
        "$35\\text{ mH}$",
        "$45\\text{ mH}$",
        "$71\\text{ mH}$",
        "$57\\text{ mH}$"
      ],
      "answerIndex": 2,
      "solution": "Convert the $500\\text{ mil}$ diameter to radius in meters: $$d = 500 \\times 10^{-3}\\text{ in} = 0.5\\text{ in} \\implies r = 0.25\\text{ in} \\times 0.0254\\text{ m/in} = 6.35 \\times 10^{-3}\\text{ m}$$ For a solid round conductor, include internal flux via $r' = e^{-1/4} r = 0.7788\\,r = 4.945 \\times 10^{-3}\\text{ m}$. Now multiply per-km inductance by $50\\text{ km}$: $$L = 50 \\times 0.2\\ln\\!\\left(\\frac{6.0}{4.945 \\times 10^{-3}}\\right) = 10\\ln(1{,}213.3) = 71.01\\text{ mH} \\approx 71\\text{ mH}$$",
      "calculatorTip": "Press `50 * 0.2 * ln(6 / (0.7788 * 0.25 * 0.0254)) = 71.01 mH`.",
      "trap": "Two classic slips: forgetting to divide diameter ($500\\text{ mils}$) by $2$ to get radius, and forgetting the **$0.7788$** internal-flux GMR factor!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-057",
      "number": 57,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Ohmmeter Across Two-Winding Transformer",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 12 (Q57)",
      "prompt": "One lead of an ohmmeter is connected to the primary terminal and the other lead to the secondary terminal of a healthy **two-winding transformer**. What will the ohmmeter read?",
      "choices": [
        "Infinity (open circuit)",
        "Equal to the primary winding resistance",
        "Zero or infinity",
        "Zero (short circuit)"
      ],
      "answerIndex": 0,
      "solution": "In a healthy **two-winding transformer**, the primary and secondary windings are **galvanically (electrically) isolated** from each other by heavy insulation and are linked **magnetically only**. Therefore, DC continuity between primary and secondary is zero, and an ohmmeter reads **infinity** ($\\infty\\ \\Omega$).",
      "calculatorTip": "Two-winding transformer = **electrical isolation** between primary & secondary $\\implies R = \\infty$ (only an **autotransformer** shows low resistance between primary and secondary!).",
      "trap": "A zero reading between primary and secondary would indicate a dangerous **inter-winding insulation fault (short)**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-058",
      "number": 58,
      "subtopic": "Polyphase Circuits",
      "category": "Computation",
      "twistType": "Balanced 3-Phase Wye Power",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 12 (Q58)",
      "prompt": "A balanced three-phase load consists of a $10\\ \\Omega$ resistor in each phase connected in **wye (Y)** across a $220\\text{ V}$ (line-to-line) three-phase supply. Calculate the total **power absorbed** by the load.",
      "choices": [
        "$19.36\\text{ kW}$",
        "$14.52\\text{ kW}$",
        "$9.68\\text{ kW}$",
        "$4.84\\text{ kW}$"
      ],
      "answerIndex": 3,
      "solution": "For a balanced wye load, the phase voltage is $V_{\\text{ph}} = \\frac{V_L}{\\sqrt{3}}$, so total 3-phase power simplifies cleanly to $V_L^2 / R$: $$P_Y = 3\\frac{V_{\\text{ph}}^2}{R} = 3\\frac{(V_L/\\sqrt{3})^2}{R} = \\frac{V_L^2}{R} = \\frac{220^2}{10} = 4{,}840\\text{ W} = 4.84\\text{ kW}$$",
      "calculatorTip": "Golden 3-phase resistive power formulas: **Wye $P_Y = \\frac{V_L^2}{R}$** (`220^2/10 = 4.84 kW`); **Delta $P_\\Delta = \\frac{3 V_L^2}{R}$** (`14.52 kW`, exactly $3\\times$ higher!).",
      "trap": "Choice B (`14.52 kW`) is the power if the three $10\\ \\Omega$ resistors were connected in **Delta** instead of **Wye**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-059",
      "number": 59,
      "subtopic": "Polyphase Circuits",
      "category": "Concept/Twist",
      "twistType": "Star System Line Voltage Relation",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 12 (Q59)",
      "prompt": "In a balanced three-phase **star (wye)** connected system, any line-to-line voltage (such as $V_{ab}$) is equal to:",
      "choices": [
        "$1.414$ times the phase voltage",
        "$0.707$ times the phase voltage",
        "the phasor sum of two phase voltages",
        "the phasor difference of two phase voltages"
      ],
      "answerIndex": 3,
      "solution": "By Kirchhoff's Voltage Law around two wye branches, the line-to-line voltage between terminals $a$ and $b$ is the **phasor difference of the two phase-to-neutral voltages**: $$V_{ab} = V_{an} - V_{bn}$$ Because $V_{an}$ and $V_{bn}$ are $120^\\circ$ apart, subtracting them produces magnitude $\\sqrt{3}\\,V_{\\text{ph}}$ ($1.732\\,V_{\\text{ph}}$), NOT $1.414\\,V_{\\text{ph}}$.",
      "calculatorTip": "Remember: **Wye line voltage $V_{ab} = V_{an} - V_{bn}$ (phasor difference)**; similarly **Delta line current $I_a = I_{ab} - I_{ca}$ (phasor difference)**!",
      "trap": "Taking the phasor **sum** (Choice C) of two balanced $120^\\circ$-apart phasors gives magnitude $1.0\\,V_{\\text{ph}}$, NOT $\\sqrt{3}\\,V_{\\text{ph}}$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-060",
      "number": 60,
      "subtopic": "Wiring & PEC",
      "category": "Computation",
      "twistType": "PEC Space Heating Branch Ampacity",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 13 (Q61)",
      "prompt": "Under the **Philippine Electrical Code (PEC)**, what is the minimum required calculated **ampacity of branch-circuit conductors** supplying a $25\\text{ A}$ fixed electric **space-heating** unit?",
      "choices": [
        "$31.25\\text{ A}$",
        "$25\\text{ A}$",
        "$33.5\\text{ A}$",
        "$30\\text{ A}$"
      ],
      "answerIndex": 0,
      "solution": "Per **PEC Article 4.24** (Fixed Electric Space-Heating Equipment), fixed electric space-heating loads are classified as **continuous loads**, so branch-circuit conductors and overcurrent devices must be sized at not less than **$125\\%$** of the total heating load: $$I_{\\text{ampacity}} = 1.25 \\times 25\\text{ A} = 31.25\\text{ A}$$",
      "calculatorTip": "Press `25 * 1.25 = 31.25 A` (PEC continuous-load multiplier = **$125\\%$**!).",
      "trap": "Choice B (`25 A`) forgets the mandatory PEC $125\\%$ continuous-load sizing rule for fixed space heating.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-061",
      "number": 61,
      "subtopic": "DC Circuits",
      "category": "Computation",
      "twistType": "Two Resistors from Series & Parallel Totals",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 13 (Q62)",
      "prompt": "When two resistors $R_1$ and $R_2$ are connected in **series**, their equivalent resistance is $72\\ \\Omega$; when connected in **parallel**, their equivalent resistance is $16\\ \\Omega$. Find the resistance of each resistor.",
      "choices": [
        "$26\\ \\Omega,\\; 44\\ \\Omega$",
        "$26\\ \\Omega,\\; 46\\ \\Omega$",
        "$24\\ \\Omega,\\; 48\\ \\Omega$",
        "$22\\ \\Omega,\\; 50\\ \\Omega$"
      ],
      "answerIndex": 2,
      "solution": "We have $R_1 + R_2 = 72$ and $\\frac{R_1 R_2}{R_1 + R_2} = 16 \\implies R_1 R_2 = 16 \\times 72 = 1{,}152$. Solve the quadratic $R^2 - 72R + 1{,}152 = 0$: $$(R - 24)(R - 48) = 0 \\implies R_1 = 24\\ \\Omega,\\; R_2 = 48\\ \\Omega$$ Check: $24 + 48 = 72\\ \\Omega$ and $\\frac{24 \\times 48}{72} = 16\\ \\Omega$!",
      "calculatorTip": "Fastest exam method: test each choice's product divided by $72$: `24 * 48 / 72 = 16` (done in 4 seconds!).",
      "trap": "Choice A doesn't even add to $72$ ($26 + 44 = 70$); Choices B and D add to $72$ but give parallel equivalents of $16.61\\ \\Omega$ and $15.28\\ \\Omega$.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-062",
      "number": 62,
      "subtopic": "Power Factor Correction",
      "category": "Computation",
      "twistType": "Parallel Capacitor for PF Improvement",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 14 (Q65)",
      "prompt": "An induction motor draws $50\\text{ kW}$ at a **$0.60$ lagging** power factor from a single-phase $480\\text{ V}$, $60\\text{ Hz}$ source. What parallel capacitance $C$ is needed to raise the overall power factor to **$0.90$ lagging**?",
      "choices": [
        "$532\\ \\mu\\text{F}$",
        "$489\\ \\mu\\text{F}$",
        "$704\\ \\mu\\text{F}$",
        "$582\\ \\mu\\text{F}$"
      ],
      "answerIndex": 1,
      "solution": "Find the required reactive power reduction $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$: $$Q_C = 50\\left[\\tan(\\arccos 0.60) - \\tan(\\arccos 0.90)\\right] = 50(1.3333 - 0.4843) = 42.45\\text{ kvar}$$ Convert $Q_C$ to parallel capacitance across $480\\text{ V}$ at $60\\text{ Hz}$ ($Q_C = 2\\pi f C V^2$): $$C = \\frac{42{,}450}{2\\pi(60)(480)^2} = 488.7\\ \\mu\\text{F} \\approx 489\\ \\mu\\text{F}$$",
      "calculatorTip": "Press `50000*(tan(acos(0.6)) - tan(acos(0.9))) / (2*pi*60*480^2) * 1e6 = 488.7 uF`.",
      "trap": "Don't multiply $50\\text{ kW}$ by $\\sin\\theta$ instead of $\\tan\\theta$! When **kW** ($P$) is fixed, reactive power is $Q = P\\tan\\theta$, NOT $P\\sin\\theta$.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-063",
      "number": 63,
      "subtopic": "Polyphase Circuits",
      "category": "Computation",
      "twistType": "3-Phase Wye Leading Load Capacitance",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 14 (Q66)",
      "prompt": "A balanced three-phase wye-connected series $RC$ load absorbs $150\\text{ kW}$ and takes a **leading line current** of $100\\text{ A}$ from a $2{,}400\\text{ V}$, $60\\text{ Hz}$ line. What is the **capacitance per phase**?",
      "choices": [
        "$21\\text{ mF}$",
        "$21\\ \\mu\\text{F}$",
        "$205\\text{ mF}$",
        "$205\\ \\mu\\text{F}$"
      ],
      "answerIndex": 3,
      "solution": "Find the power factor and per-phase impedance magnitude: $$\\text{PF} = \\frac{P}{\\sqrt{3} V_L I_L} = \\frac{150{,}000}{\\sqrt{3}(2{,}400)(100)} = 0.36084 \\implies \\theta = \\arccos(0.36084) = 68.85^\\circ$$ $$|Z_{\\text{ph}}| = \\frac{V_{\\text{ph}}}{I_{\\text{ph}}} = \\frac{2{,}400/\\sqrt{3}}{100} = 13.856\\ \\Omega$$ For a series $RC$ phase branch, $X_C = |Z_{\\text{ph}}|\\sin\\theta = 13.856\\sin(68.85^\\circ) = 12.923\\ \\Omega$: $$C = \\frac{1}{2\\pi f X_C} = \\frac{1}{2\\pi(60)(12.923)} = 205.26\\ \\mu\\text{F} \\approx 205\\ \\mu\\text{F}$$",
      "calculatorTip": "Press `1 / (2*pi*60 * (2400/sqrt(3)/100) * sin(acos(150000/(sqrt(3)*2400*100)))) * 1e6 = 205.3 uF`.",
      "trap": "Watch the unit trap between Choice C (`205 mF`) and Choice D (`205 μF`)—a $1{,}000\\times$ factor! Note also that a **parallel** $RC$ per-phase model would give $178.5\\ \\mu\\text{F}$, confirming this classic board item uses the series $RC$ phase model.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-064",
      "number": 64,
      "subtopic": "AC Circuits & Resonance",
      "category": "Computation",
      "twistType": "FM Radio Tuning Band Inductor",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 15 (Q70)",
      "prompt": "The commercial FM radio band spans $88\\text{ MHz}$ to $108\\text{ MHz}$. If the variable tuning capacitor in an FM receiver ranges from $10.9\\text{ pF}$ to $16.4\\text{ pF}$, what fixed **inductor** $L$ makes the $LC$ circuit resonate across the FM band?",
      "choices": [
        "$2\\ \\mu\\text{H}$",
        "$2\\text{ nH}$",
        "$0.2\\text{ mH}$",
        "$0.2\\ \\mu\\text{H}$"
      ],
      "answerIndex": 3,
      "solution": "Higher frequency ($108\\text{ MHz}$) pairs with the smaller capacitance ($10.9\\text{ pF}$), and lower frequency ($88\\text{ MHz}$) pairs with the larger capacitance ($16.4\\text{ pF}$). Solve $L = \\frac{1}{(2\\pi f)^2 C}$: $$L = \\frac{1}{(2\\pi \\times 108 \\times 10^6)^2 (10.9 \\times 10^{-12})} = 1.993 \\times 10^{-7}\\text{ H} \\approx 0.20\\ \\mu\\text{H}$$ Checking the low end ($88\\text{ MHz}, 16.4\\text{ pF}$) gives the exact same $0.199\\ \\mu\\text{H} \\approx 0.2\\ \\mu\\text{H}$!",
      "calculatorTip": "Press `1 / ((2*pi*108e6)^2 * 10.9e-12) = 1.99e-7 H = 0.2 uH`.",
      "trap": "Watch your engineering prefixes: $10^{-7}\\text{ H} = 0.1\\ \\mu\\text{H}$, so $2 \\times 10^{-7}\\text{ H} = 0.2\\ \\mu\\text{H}$ (Choice D), NOT $2\\ \\mu\\text{H}$ (Choice A) or $0.2\\text{ mH}$ (Choice C)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-065",
      "number": 65,
      "subtopic": "DC Circuits & Appliances",
      "category": "Computation",
      "twistType": "240 V Appliance on 120 V Outlet",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 14 (Q68 — Source Erratum Caught!)",
      "prompt": "A European coffee maker rated to deliver **$720\\text{ W}$** on a **$240\\text{ V}_{\\text{ac}}$** supply is plugged into a **$120\\text{ V}_{\\text{ac}}$** outlet. Assuming constant heating-coil resistance, what power will it deliver?",
      "choices": [
        "$191\\text{ W}$",
        "$180\\text{ W}$",
        "$171\\text{ W}$",
        "$314\\text{ W}$"
      ],
      "answerIndex": 1,
      "solution": "For a resistive heating element ($P = V^2 / R$), cutting the supply voltage in half cuts the delivered power to **one-fourth** ($(\\frac{1}{2})^2 = \\frac{1}{4}$): $$R = \\frac{240^2}{720} = 80\\ \\Omega \\implies P_{120} = \\frac{120^2}{80} = \\frac{720}{4} = 180\\text{ W}$$",
      "calculatorTip": "Instant scaling rule: **Half the voltage $\\implies$ Quarter the power** (`720 / 4 = 180 W`)!",
      "trap": "Source Erratum Flag: the raw August 2024 PDF had two typos—printing `'5 Ω'` instead of $80\\ \\Omega$ (note $240^2/5 = 11{,}520\\text{ W}$, impossible for a coffee maker!) and listing `'176 Watts (nearest to 180W)'` in Choice B. The exact physical answer is **$180\\text{ W}$**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-066",
      "number": 66,
      "subtopic": "Transformers",
      "category": "Concept/Twist",
      "twistType": "Purpose of Core Laminations",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 14 (Q67)",
      "prompt": "Thin insulated steel **laminations** are used in transformer cores primarily to reduce ____.",
      "choices": [
        "Copper loss",
        "Core weight",
        "Eddy-current loss",
        "Counter EMF"
      ],
      "answerIndex": 2,
      "solution": "Slicing the iron core into thin electrically insulated sheets (**laminations**) parallel to the magnetic flux breaks up large circulating current loops inside the iron, dramatically increasing path resistance and reducing **eddy-current loss** ($P_e \\propto t^2$). (By contrast, adding silicon to the steel reduces **hysteresis loss**.)",
      "calculatorTip": "Core-loss split: **Laminations $\\to$ cut Eddy-current loss**; **Silicon steel $\\to$ cut Hysteresis loss**.",
      "trap": "Laminations do NOT reduce copper ($I^2 R$) loss—copper loss occurs in the windings, not the iron core!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-067",
      "number": 67,
      "subtopic": "Illumination",
      "category": "Concept/Twist",
      "twistType": "Scope of Illumination Engineering",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 14 (Q69)",
      "prompt": "The engineering study of **illumination** fundamentally involves the:",
      "choices": [
        "study of residential wiring systems only",
        "design of structural ceilings only",
        "calculation of feeder conductor sizes only",
        "study of photometry and its practical lighting applications"
      ],
      "answerIndex": 3,
      "solution": "**Illumination engineering** is rooted in **photometry**—the science of measuring visible light as perceived by the human eye (luminous flux in lumens, luminous intensity in candelas, illuminance in lux, and luminance)—and applying those principles to lighting design.",
      "calculatorTip": "Keyword confirmed across both August 2024 EE (Q69) and April 2026 EE recall: **Illumination $\\leftrightarrow$ Photometry and its application**!",
      "trap": "Choices A–C narrow illumination to wiring/structural subtasks rather than its defining discipline of **photometry**.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-068",
      "number": 68,
      "subtopic": "Wiring & PEC",
      "category": "Concept/Twist",
      "twistType": "PEC Lighting & Receptacle Load Classification",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 15 (Q71)",
      "prompt": "Based on the **Philippine Electrical Code (PEC)** general branch-circuit load tables (e.g., $\\text{VA/m}^2$ unit lighting loads), general lighting and general-use receptacle loads are specified as ____ loads.",
      "choices": [
        "Maximum",
        "Minimum",
        "Effective",
        "Average"
      ],
      "answerIndex": 1,
      "solution": "Under **PEC Article 2.20** (Branch-Circuit, Feeder, and Service Calculations), the table of general lighting loads by occupancy ($\\text{VA/m}^2$) establishes the **minimum** unit load that must be used in load calculations—actual connected lighting may exceed it, in which case the larger value governs.",
      "calculatorTip": "Remember: PEC unit lighting tables ($\\text{VA/m}^2$) set the legal **minimum** floor for load calculations.",
      "trap": "Students often guess 'Maximum' thinking of demand limits—the PEC table explicitly titles them **Minimum Lighting Loads**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-069",
      "number": 69,
      "subtopic": "Power Distribution & PDC",
      "category": "Concept/Twist",
      "twistType": "PDC Technical Performance Standards",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 12 (Q56)",
      "prompt": "Which of the following does **NOT** belong to the **technical performance standards** of a distribution utility under the Philippine Distribution Code?",
      "choices": [
        "Plant efficiency",
        "Load distribution (voltage/power quality)",
        "Reliability",
        "Collection efficiency"
      ],
      "answerIndex": 3,
      "solution": "**Collection efficiency** (percentage of billed customer revenue successfully collected) is a **financial/commercial** metric, NOT an electrical **technical performance standard** (unlike reliability indices SAIFI/SAIDI, power quality, and system efficiency).",
      "calculatorTip": "Spot the money metric: **Collection efficiency = financial/billing**, NOT technical engineering!",
      "trap": "Note: the raw PDF mistakenly wrote 'Philippine Electrical Code' instead of 'Philippine Distribution Code'—either way, **Collection efficiency** is purely financial, not technical!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-070",
      "number": 70,
      "subtopic": "Polyphase Circuits",
      "category": "Concept/Twist",
      "twistType": "Balanced Delta Line vs Phase Current",
      "sourceTag": "EE-AUGUST-2024.pdf — Page 10 (Q46)",
      "prompt": "What is the exact relationship between line current $I_L$ and phase (coil) current $I_{\\text{ph}}$ in a balanced three-phase **delta ($\\Delta$)** system?",
      "choices": [
        "They are equal ($I_L = I_{\\text{ph}}$)",
        "Line current is the phasor difference of two adjacent phase currents ($I_L = \\sqrt{3}\\,I_{\\text{ph}}$)",
        "$I_L = 1.414\\,I_{\\text{ph}}$",
        "$I_L = I_{\\text{ph}} / 1.732$"
      ],
      "answerIndex": 1,
      "solution": "At each corner of a balanced **delta** load, KCL gives the line current as the **phasor difference** of the two phase currents meeting at that node ($I_a = I_{ab} - I_{ca}$), whose magnitude is $\\sqrt{3}\\,I_{\\text{ph}} \\approx 1.732\\,I_{\\text{ph}}$ (lagging $I_{ab}$ by $30^\\circ$ for $abc$ sequence).",
      "calculatorTip": "Delta vs Wye mirror: **Wye** $\\to V_L = \\sqrt{3}\\,V_{\\text{ph}}$ (phasor difference of phase voltages); **Delta** $\\to I_L = \\sqrt{3}\\,I_{\\text{ph}}$ (phasor difference of phase currents).",
      "trap": "Choice C uses $\\sqrt{2} = 1.414$ instead of $\\sqrt{3} = 1.732$, and Choice D divides by $\\sqrt{3}$ instead of multiplying! (Note: the raw PDF had a small typo writing 'phase voltage' instead of 'phase currents' in Choice B.)",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2024 EE"
      ]
    },
    {
      "id": "tg24-071",
      "number": 71,
      "subtopic": "Analytic Geometry",
      "category": "Concept/Twist",
      "twistType": "Parabola Opening Direction",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q10)",
      "prompt": "The parabola defined by the equation $9y^2 + 36x = 0$ opens in which direction?",
      "choices": [
        "To the right",
        "Downward",
        "To the left",
        "Upward"
      ],
      "answerIndex": 2,
      "solution": "Solve for $y^2$ to put the parabola in standard vertex form $y^2 = 4px$: $$9y^2 = -36x \\implies y^2 = -4x$$ Because $y$ is squared, the parabola opens **horizontally**; and because $4p = -4 < 0$ (meaning $x = -\\frac{y^2}{4} \\le 0$ for all real $y$), it opens **to the left**.",
      "calculatorTip": "Quick sign test: plug $y = 2 \\implies x = -1$ (negative $x$-side), so the curve opens **to the left**!",
      "trap": "Seeing $+36x$ on the left side tricks students into picking 'To the right'—always isolate $y^2$ on one side first ($y^2 = -4x$)!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-072",
      "number": 72,
      "subtopic": "Analytic Geometry",
      "category": "Concept/Twist",
      "twistType": "Latus Rectum Definition",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q20)",
      "prompt": "What is the chord passing through the **focus** of a parabola and **perpendicular to its axis of symmetry** called?",
      "choices": [
        "Axis",
        "Latus rectum",
        "Directrix",
        "Translated axis"
      ],
      "answerIndex": 1,
      "solution": "The **latus rectum** (Latin for 'straight side') is the chord through the focus perpendicular to the principal axis of a conic section. For a parabola $y^2 = 4px$, its total length is always $|4p|$.",
      "calculatorTip": "Conic vocabulary: **Latus rectum** = focal chord $\\perp$ axis (length $|4p|$ for parabola, $\\frac{2b^2}{a}$ for ellipse/hyperbola).",
      "trap": "Don't confuse the **latus rectum** (a chord passing through the focus) with the **directrix** (a line outside the parabola opposite the focus).",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-073",
      "number": 73,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "PRC Modernization Act Number",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q13)",
      "prompt": "Which Republic Act is formally known as the **PRC Modernization Act of 2000**?",
      "choices": [
        "R.A. 8819",
        "R.A. 7819",
        "R.A. 7981",
        "R.A. 8981"
      ],
      "answerIndex": 3,
      "solution": "**R.A. 8981** (approved December 5, 2000) is the **PRC Modernization Act of 2000**, which repealed Presidential Decree No. 223 and modernized the powers, licensure exam administration, and regulatory structure of the Professional Regulation Commission.",
      "calculatorTip": "Notice the palindrome-like pattern in **R.A. 8981** (eight-nine-eight-one) = PRC Modernization Act!",
      "trap": "All three distractors scramble the exact digits `8, 9, 8, 1` (`8819`, `7819`, `7981`)—lock in **8-9-8-1**!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-074",
      "number": 74,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "PSALM Acronym in EPIRA",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q17)",
      "prompt": "Under **R.A. 9136 (EPIRA)**, what does **PSALM** stand for?",
      "choices": [
        "Private Sector Assets and Liabilities Management",
        "Private Section Assets and Liabilities Management",
        "Power Sector Assets and Liabilities Management",
        "Power Section Assets and Liabilities Management"
      ],
      "answerIndex": 2,
      "solution": "**PSALM** stands for **Power Sector Assets and Liabilities Management Corporation**, the government-owned corporation created by R.A. 9136 (EPIRA) to manage the privatization of NPC generation assets and liquidate NPC's financial obligations.",
      "calculatorTip": "Word-by-word check: **Power** (not Private!) + **Sector** (not Section!) + **Assets and Liabilities Management**.",
      "trap": "Choices A, B, and D swap 'Power' with 'Private' and 'Sector' with 'Section'—read every single word carefully!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-075",
      "number": 75,
      "subtopic": "Engineering Economy",
      "category": "Computation",
      "twistType": "Annual Capital Recovery Cost",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q21)",
      "prompt": "A company will relocate a factory in $3$ years and is evaluating loading-dock equipment with an initial cost of $\\text{USD }20{,}000$ and a salvage value of $\\text{USD }8{,}000$ after $3$ years. At a $10\\%$ annual rate of return, what is the annual **capital recovery** cost?",
      "choices": [
        "USD 4,810/year",
        "USD 4,950/year",
        "USD 5,210/year",
        "USD 5,630/year"
      ],
      "answerIndex": 3,
      "solution": "Use the standard capital-recovery formula $\\text{CR} = (P - S)(A/P, i, n) + S\\,i$ with $P = 20{,}000$, $S = 8{,}000$, $i = 0.10$, and $n = 3$: $$(A/P, 10\\%, 3) = \\frac{0.10(1.10)^3}{(1.10)^3 - 1} = \\frac{0.1331}{0.331} = 0.402115$$ $$\\text{CR} = (20{,}000 - 8{,}000)(0.402115) + 8{,}000(0.10) = 4{,}825.38 + 800 = \\text{USD }5{,}625.38/\\text{yr} \\approx \\text{USD }5{,}630/\\text{yr}$$",
      "calculatorTip": "Press `(20000 - 8000) * (0.1*1.1^3 / (1.1^3 - 1)) + 8000*0.1 = 5625.38` (nearest choice: `USD 5,630/year`).",
      "trap": "Forgetting the $+S \\cdot i$ ($+\\text{USD }800/\\text{yr}$) interest tied up in the salvage value drops the answer to $\\text{USD }4{,}825/\\text{yr}$ (right next to Choice A `USD 4,810/year`!)!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-076",
      "number": 76,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Computation",
      "twistType": "Modem File Download Time",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q22)",
      "prompt": "Matt downloads an $800\\text{ kB}$ file from the Internet using a $28.5\\text{ kbps}$ ($28{,}500\\text{ bits/s}$) modem. Using the binary storage convention ($1\\text{ kB} = 1{,}024\\text{ bytes}$), how long (in minutes) will the download take?",
      "choices": [
        "$0.46\\text{ min}$",
        "$3.7\\text{ min}$",
        "$3.8\\text{ min}$",
        "$4.1\\text{ min}$"
      ],
      "answerIndex": 2,
      "solution": "Convert $800\\text{ kB}$ into **bits** ($1\\text{ kB} = 1{,}024\\text{ B}$, $1\\text{ B} = 8\\text{ bits}$), divide by $28{,}500\\text{ bits/s}$, and convert seconds to minutes: $$t = \\frac{800 \\times 1{,}024 \\times 8\\text{ bits}}{28{,}500\\text{ bits/s} \\times 60\\text{ s/min}} = \\frac{6{,}553{,}600}{1{,}710{,}000} = 3.83\\text{ min} \\approx 3.8\\text{ min}$$",
      "calculatorTip": "Press `800 * 1024 * 8 / (28500 * 60) = 3.83 min`.",
      "trap": "Choice A (`0.46 min`) forgets to multiply bytes by **$8$ bits/byte**! Note also the subtle binary-vs-decimal split: `1,000 B/kB` gives $3.74\\text{ min}$ (`3.7 min`, Choice B), while the classic binary `1,024 B/kB` gives $3.83\\text{ min}$ (`3.8 min`, keyed Choice C).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-077",
      "number": 77,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "PEC Flexible Metallic Conduit Support",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q23)",
      "prompt": "Under the **Philippine Electrical Code (PEC)**, flexible metal conduit (FMC) shall be securely fastened and supported at intervals **not exceeding** ____.",
      "choices": [
        "$1{,}000\\text{ mm}$",
        "$1{,}300\\text{ mm}$",
        "$1{,}500\\text{ mm}$",
        "$2{,}000\\text{ mm}$"
      ],
      "answerIndex": 1,
      "solution": "Under **PEC 2017 Article 3.48 (3.48.2.21(A))**, Flexible Metal Conduit (Type FMC) must be secured within $300\\text{ mm}$ of every box/fitting and supported at intervals not exceeding **$1{,}400\\text{ mm}$** ($4.5\\text{ ft} \\approx 1{,}372\\text{ mm}$). Because $1{,}400\\text{ mm}$ is not listed among the choices, the historical board MCQ key selects **$1{,}300\\text{ mm}$** (the closest option not exceeding the PEC 2017 limit).",
      "calculatorTip": "PEC conduit support landmarks: **FMC = $1{,}300\\text{ mm}$** ($300\\text{ mm}$ from box); **EMT/RMC/IMC = $3{,}000\\text{ mm}$** ($900\\text{ mm}$ from box).",
      "trap": "**PEC 2017 vs. Historical Board Key:** Current **PEC 2017** specifies **$1{,}400\\text{ mm}$** ($4.5\\text{ ft}$), while older board MCQ keys round down to **$1{,}300\\text{ mm}$**. Don't mix up flexible metal conduit ($1{,}400\\text{ mm}$ / keyed $1{,}300\\text{ mm}$) with rigid metal conduit ($3{,}000\\text{ mm}$) or nonmetallic-sheathed cable.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-078",
      "number": 78,
      "subtopic": "Engineering Economy",
      "category": "Computation",
      "twistType": "Future Worth of a Quarterly Annuity Due",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q42)",
      "prompt": "A student receives ₱3,000 at the **beginning** of each 3-month quarter for $4$ years. What is the accumulated sum of this annuity at the **end of the 4th year** if interest is $6\\%$ compounded quarterly?",
      "choices": [
        "₱45,604",
        "₱54,604",
        "₱64,620",
        "₱46,690"
      ],
      "answerIndex": 1,
      "solution": "There are $n = 4 \\times 4 = 16$ quarterly payments with periodic rate $i = \\frac{6\\%}{4} = 1.5\\% = 0.015$. Because payments happen at the **beginning** of each quarter (**annuity due**), multiply the ordinary-annuity future worth by $(1 + i)$: $$F = A\\left[\\frac{(1 + i)^n - 1}{i}\\right](1 + i) = 3{,}000\\left[\\frac{(1.015)^{16} - 1}{0.015}\\right](1.015) = 54{,}604.07\\text{ PHP} \\approx 54{,}604\\text{ PHP}$$",
      "calculatorTip": "Press `3000 * ((1.015^16 - 1)/0.015) * 1.015 = 54604.07`.",
      "trap": "Omitting the annuity-due factor $(1.015)$ gives ₱53,797 (ordinary annuity, payments at the **end** of each quarter)!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-079",
      "number": 79,
      "subtopic": "Engineering Economy",
      "category": "Computation",
      "twistType": "Finding Compounding Frequency",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q45)",
      "prompt": "A bank advertises a nominal annual rate of $9.5\\%$ that yields an **effective annual interest rate** of $9.84\\%$. How often is interest compounded?",
      "choices": [
        "Monthly",
        "Bimonthly",
        "Quarterly",
        "Annually"
      ],
      "answerIndex": 2,
      "solution": "Test the effective annual rate formula $i_{\\text{eff}} = \\left(1 + \\frac{r}{m}\\right)^m - 1$ with $r = 0.095$: for **$m = 4$ (quarterly)**, $$i_{\\text{eff}} = \\left(1 + \\frac{0.095}{4}\\right)^4 - 1 = (1.02375)^4 - 1 = 0.098438 = 9.84\\%$$ (Monthly $m = 12$ yields $9.92\\%$; bimonthly $m = 6$ yields $9.88\\%$; annually $m = 1$ yields $9.50\\%$.)",
      "calculatorTip": "Test `m = 4`: `(1 + 0.095/4)^4 - 1 = 0.09844 -> 9.84%` exact match!",
      "trap": "Notice how close $m = 4$ ($9.84\\%$) and $m = 6$ ($9.88\\%$) are—always plug the exact candidates into $(1 + r/m)^m - 1$ rather than guessing!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-080",
      "number": 80,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "AI Logic Programming Language",
      "sourceTag": "ESAS_2019_2022_Past_board_exam_questions_in_Engineering_Sciences.pdf — April 2022 (Q49)",
      "prompt": "Which of the following classical computer programming languages was specifically designed for **artificial intelligence (AI)** and symbolic logic reasoning?",
      "choices": [
        "FORTRAN",
        "PROLOG",
        "C",
        "COBOL"
      ],
      "answerIndex": 1,
      "solution": "**PROLOG** (**PRO**gramming in **LOG**ic) is a declarative logic programming language built around formal logic rules and inference engines specifically for **artificial intelligence**, expert systems, and natural-language processing. (By contrast, FORTRAN is for scientific/numerical computing, COBOL is for business data processing, and C is for systems programming.)",
      "calculatorTip": "Classic language purposes: **FORTRAN = scientific math**, **COBOL = business**, **PROLOG / LISP = AI**, **C = systems/OS**.",
      "trap": "Don't confuse PROLOG (AI logic) with FORTRAN (Formula Translation—scientific calculation).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-081",
      "number": 81,
      "subtopic": "AC Circuits & Transients",
      "category": "Computation",
      "twistType": "LC Oscillator Capacitor Voltage from Energy",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q2)",
      "prompt": "A capacitor in an ideal $LC$ oscillator has a maximum potential difference of $15\\text{ V}$ and a maximum stored energy of $360\\ \\mu\\text{J}$. At an instant when the energy stored in the capacitor is $40\\ \\mu\\text{J}$, what is the potential difference across the capacitor?",
      "choices": [
        "$0\\text{ V}$",
        "$10\\text{ V}$",
        "$5\\text{ V}$",
        "$15\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "Because capacitor energy is proportional to the **square** of voltage ($U = \\frac{1}{2}CV^2 \\propto V^2$), take the square root of the energy ratio: $$\\frac{V}{V_{\\max}} = \\sqrt{\\frac{U}{U_{\\max}}} = \\sqrt{\\frac{40}{360}} = \\sqrt{\\frac{1}{9}} = \\frac{1}{3} \\implies V = \\frac{15\\text{ V}}{3} = 5\\text{ V}$$",
      "calculatorTip": "Energy ratio $= 40/360 = 1/9 \\implies$ voltage ratio $= \\sqrt{1/9} = 1/3 \\implies 15/3 = 5\\text{ V}$!",
      "trap": "Dividing $15\\text{ V}$ by $9$ instead of $\\sqrt{9} = 3$ forgets that energy depends on $V^2$, not $V$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-082",
      "number": 82,
      "subtopic": "Electromagnetics",
      "category": "Computation",
      "twistType": "Rotating Coil Maximum Induced EMF",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q3)",
      "prompt": "A $10$-turn circular conducting loop of radius $3.0\\text{ cm}$ spins at $60\\text{ revolutions per second}$ in a uniform magnetic field of $0.50\\text{ T}$. What is the **maximum EMF** generated in the loop?",
      "choices": [
        "$0.014\\text{ V}$",
        "$5.3\\text{ V}$",
        "$0.53\\text{ V}$",
        "$18\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "By Faraday's Law for a rotating coil, $E_{\\max} = N B A \\omega$, where $A = \\pi r^2 = \\pi(0.03)^2 = 2.8274 \\times 10^{-3}\\text{ m}^2$ and $\\omega = 2\\pi f = 2\\pi(60) = 376.99\\text{ rad/s}$: $$E_{\\max} = (10)(0.50)\\left(\\pi \\cdot 0.03^2\\right)(2\\pi \\cdot 60) = 5.33\\text{ V} \\approx 5.3\\text{ V}$$",
      "calculatorTip": "Press `10 * 0.50 * pi * 0.03^2 * 2 * pi * 60 = 5.33 V`.",
      "trap": "Choice C (`0.53 V`) forgets the $10$ turns ($N = 10$); forgetting $2\\pi$ when converting $60\\text{ rev/s}$ to $\\omega$ gives $0.85\\text{ V}$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-083",
      "number": 83,
      "subtopic": "AC Circuits & Power",
      "category": "Computation",
      "twistType": "Parallel Inductive Branch Reactance",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q7)",
      "prompt": "An inductive load consisting of a resistance $R$ and inductive reactance $X$ in **parallel** is supplied by a $2.4\\text{ kV}_{\\text{rms}}$ source and absorbs $288\\text{ kW}$ at **$0.80$ lagging** power factor. What is the value of **$X$** in ohms?",
      "choices": [
        "$9.6\\ \\Omega$",
        "$28.67\\ \\Omega$",
        "$26.67\\ \\Omega$",
        "$8.6\\ \\Omega$"
      ],
      "answerIndex": 2,
      "solution": "First compute the reactive power absorbed by the parallel inductive branch: $$Q = P\\tan(\\arccos 0.80) = 288\\text{ kW} \\times 0.75 = 216\\text{ kvar}$$ Because $X$ is directly across the full $2{,}400\\text{ V}$ supply in a **parallel** load ($Q = V^2 / X$): $$X = \\frac{V^2}{Q} = \\frac{2{,}400^2}{216{,}000} = \\frac{5{,}760{,}000}{216{,}000} = 26.67\\ \\Omega$$",
      "calculatorTip": "Press `2400^2 / (288000 * 0.75) = 26.67 ohm`! (And notice $R = V^2/P = 20\\ \\Omega$.)",
      "trap": "Choice A (`9.6 Ω`) is the **series-equivalent** reactance $X_s = |Z|\\sin\\theta = 16 \\times 0.6 = 9.6\\ \\Omega$—always check whether the prompt says **parallel** ($V^2/Q$) or **series**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-084",
      "number": 84,
      "subtopic": "Illumination",
      "category": "Computation",
      "twistType": "Inverse-Square Cosine Law Illuminance",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q9)",
      "prompt": "A horizontal tabletop lies $4\\text{ m}$ below and $3\\text{ m}$ horizontally to the left of an isotropic point lamp emitting $1{,}800\\text{ lumens}$ uniformly in all directions. What **illuminance** (in lux) is provided on the horizontal surface of the table?",
      "choices": [
        "$4.58\\text{ lux}$",
        "$5.35\\text{ lux}$",
        "$5.09\\text{ lux}$",
        "$4.84\\text{ lux}$"
      ],
      "answerIndex": 0,
      "solution": "First convert total lumens to uniform luminous intensity in candelas: $$I = \\frac{\\Phi}{4\\pi} = \\frac{1{,}800}{4\\pi} = 143.24\\text{ cd}$$ From the $3\\text{–}4\\text{–}5$ right triangle, the slant distance is $d = \\sqrt{3^2 + 4^2} = 5\\text{ m}$ and $\\cos\\theta = \\frac{h}{d} = \\frac{4}{5} = 0.80$. Apply the point-by-point horizontal illuminance law: $$E = \\frac{I\\cos\\theta}{d^2} = \\frac{143.24 \\times 0.80}{5^2} = 4.58\\text{ lux}$$",
      "calculatorTip": "Press `(1800 / (4*pi)) * (4/5) / 5^2 = 4.584 lux` (or $E = I h / d^3$!).",
      "trap": "Forgetting the $\\cos\\theta = 4/5$ slant factor gives $5.73\\text{ lux}$; using $h = 4\\text{ m}$ instead of slant distance $d = 5\\text{ m}$ gives $8.95\\text{ lux}$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-085",
      "number": 85,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Additional Unity-PF Load on Transformer",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q13)",
      "prompt": "A transformer rated at $50\\text{ kVA}$ currently supplies a $25\\text{ kW}$ load at $0.75$ power factor lagging. How many **additional kW** of load at **unity power factor** may be added without exceeding the transformer's $50\\text{ kVA}$ rating?",
      "choices": [
        "$24\\text{ kW}$",
        "$25\\text{ kW}$",
        "$29\\text{ kW}$",
        "$20\\text{ kW}$"
      ],
      "answerIndex": 3,
      "solution": "Adding a **unity-PF** load increases real power $P$ while leaving reactive power $Q$ completely unchanged! First find the existing reactive power: $$Q = 25\\tan(\\arccos 0.75) = 25(0.8819) = 22.05\\text{ kvar}$$ At the $50\\text{ kVA}$ limit, the maximum total real power is: $$P_{\\max} = \\sqrt{S_{\\text{rated}}^2 - Q^2} = \\sqrt{50^2 - 22.05^2} = \\sqrt{2{,}013.9} = 44.88\\text{ kW}$$ Subtract the existing $25\\text{ kW}$ load: $$\\Delta P = 44.88 - 25 = 19.88\\text{ kW} \\approx 20\\text{ kW}$$",
      "calculatorTip": "Press `sqrt(50^2 - (25*tan(acos(0.75)))^2) - 25 = 19.88 kW`.",
      "trap": "Choice B (`25 kW`) wrongly subtracts $50 - 25 = 25$ as if kVA and kW could be subtracted linearly while ignoring the $22.05\\text{ kvar}$ reactive component!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-086",
      "number": 86,
      "subtopic": "Transmission Lines & Cables",
      "category": "Computation",
      "twistType": "Cable Wave Propagation Velocity",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q17)",
      "prompt": "An underground power cable has distributed inductance $L = 0.201\\ \\mu\\text{H/m}$ and capacitance $C = 196.2\\text{ pF/m}$. Find the **velocity of wave propagation** through the cable.",
      "choices": [
        "$0.0312\\text{ m/s}$",
        "$159.24\\text{ m/s}$",
        "$32\\text{ m/s}$",
        "$159.24\\text{ m/}\\mu\\text{s}$"
      ],
      "answerIndex": 3,
      "solution": "The lossless traveling-wave propagation speed is $v = \\frac{1}{\\sqrt{LC}}$: $$v = \\frac{1}{\\sqrt{(0.201 \\times 10^{-6}\\text{ H/m})(196.2 \\times 10^{-12}\\text{ F/m})}} = \\frac{1}{6.2798 \\times 10^{-9}} = 1.5924 \\times 10^8\\text{ m/s}$$ Since $10^6\\text{ m/s} = 1\\text{ m/}\\mu\\text{s}$, this equals **$159.24\\text{ m/}\\mu\\text{s}$** (roughly $53\\%$ of the speed of light—typical for solid-dielectric cables!).",
      "calculatorTip": "Press `1 / sqrt(0.201e-6 * 196.2e-12) = 1.5924e8 m/s = 159.24 m/us`.",
      "trap": "Choice B (`159.24 m/s`) is off by a factor of **$1{,}000{,}000$**! Always check the unit suffix (`m/μs` vs `m/s`)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-087",
      "number": 87,
      "subtopic": "Transmission Lines",
      "category": "Concept/Twist",
      "twistType": "Ferranti Effect",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q24)",
      "prompt": "The phenomenon of a **rise in receiving-end voltage** above the sending-end voltage on an open-circuited or lightly loaded long transmission line is called the ____.",
      "choices": [
        "Raman effect",
        "Seebeck effect",
        "Ferranti effect",
        "Skin effect"
      ],
      "answerIndex": 2,
      "solution": "Under light load or open-circuit conditions, a long transmission line's shunt capacitance draws a leading **charging current** that flows through the line's series inductance, causing the receiving-end voltage to rise **higher** than the sending-end voltage—known as the **Ferranti effect** (counteracted by connecting shunt reactors).",
      "calculatorTip": "Memory hook: **Ferranti = Free/open end voltage Rises** (shunt capacitance + series inductance; fixed with shunt reactors).",
      "trap": "Don't confuse Ferranti effect (voltage rise at open end) with **Skin effect** (AC current crowding near conductor surface) or **Seebeck effect** (thermocouple EMF).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-088",
      "number": 88,
      "subtopic": "Electrical Machines",
      "category": "Computation",
      "twistType": "DC Series Motor Current from Torque",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q36)",
      "prompt": "A $240\\text{ V}$ DC series motor develops a shaft torque of $200\\text{ N}\\cdot\\text{m}$ at $92\\%$ overall efficiency while running at $600\\text{ rpm}$. Calculate the **motor input current**.",
      "choices": [
        "$62.09\\text{ A}$",
        "$52.36\\text{ A}$",
        "$48.17\\text{ A}$",
        "$56.91\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "First find shaft mechanical output power $P_{\\text{out}} = T\\omega = T\\left(\\frac{2\\pi N}{60}\\right)$: $$P_{\\text{out}} = 200 \\times \\frac{2\\pi(600)}{60} = 4{,}000\\pi = 12{,}566.37\\text{ W}$$ Divide by efficiency $\\eta = 0.92$ to get electrical input power, then divide by $240\\text{ V}$: $$P_{\\text{in}} = \\frac{12{,}566.37}{0.92} = 13{,}659.10\\text{ W} \\implies I = \\frac{13{,}659.10}{240} = 56.91\\text{ A}$$",
      "calculatorTip": "Press `(200 * 2 * pi * 600 / 60) / (0.92 * 240) = 56.91 A`.",
      "trap": "Choice B (`52.36 A`) forgets to divide by $0.92$ (giving $P_{\\text{out}}/V$); Choice C (`48.17 A`) multiplies by $0.92$ instead of dividing—a motor's input power MUST exceed its shaft output power!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-089",
      "number": 89,
      "subtopic": "AC Circuits & Transients",
      "category": "Computation",
      "twistType": "LC Circuit Peak Current from Initial Charge",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q49)",
      "prompt": "At $t = 0$, the charge on a $50\\ \\mu\\text{F}$ capacitor in an ideal $LC$ circuit is $15\\ \\mu\\text{C}$ and the current is zero. If the inductance is $20\\text{ mH}$, what is the **maximum current** reached during oscillation?",
      "choices": [
        "$15\\text{ nA}$",
        "$15\\ \\mu\\text{A}$",
        "$6.7\\text{ mA}$",
        "$15\\text{ mA}$"
      ],
      "answerIndex": 3,
      "solution": "By conservation of energy in a lossless $LC$ circuit, peak inductive energy equals initial capacitive energy ($\\frac{1}{2}L I_{\\max}^2 = \\frac{q_0^2}{2C}$), giving $I_{\\max} = \\omega_0 q_0 = \\frac{q_0}{\\sqrt{LC}}$: $$\\sqrt{LC} = \\sqrt{(20 \\times 10^{-3})(50 \\times 10^{-6})} = \\sqrt{10^{-6}} = 10^{-3}\\text{ s}$$ $$I_{\\max} = \\frac{15 \\times 10^{-6}\\text{ C}}{10^{-3}\\text{ s}} = 15 \\times 10^{-3}\\text{ A} = 15\\text{ mA}$$",
      "calculatorTip": "Press `15e-6 / sqrt(20e-3 * 50e-6) = 0.015 A = 15 mA`!",
      "trap": "Look carefully at the powers of 10 in Choices A (`nA`), B (`μA`), and D (`mA`)—dividing $\\mu\\text{C}$ ($10^{-6}$) by $\\text{ms}$ ($10^{-3}$) yields $\\text{mA}$ ($10^{-3}$)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    },
    {
      "id": "tg24-090",
      "number": 90,
      "subtopic": "Electrical Machines",
      "category": "Computation",
      "twistType": "Wave-Wound DC Generator EMF",
      "sourceTag": "EE_2019_2022_Past_board_exam_questions_in_Electrical_Engineering.pdf — April 2022 (Q50)",
      "prompt": "A $4$-pole DC generator has $500$ armature conductors and runs at $1{,}200\\text{ rpm}$. If the armature is **simplex wave-wound** and the total flux per pole is $10^6\\text{ lines}$ ($0.01\\text{ Wb}$), find the average generated EMF between brushes.",
      "choices": [
        "$200\\text{ V}$",
        "$120\\text{ V}$",
        "$100\\text{ V}$",
        "$250\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "Convert flux to Webers ($1\\text{ Wb} = 10^8\\text{ maxwells/lines} \\implies \\Phi = 10^6 / 10^8 = 0.01\\text{ Wb}$). For a simplex **wave winding**, the number of parallel paths is always **$a = 2$** (independent of poles!). Apply $E = \\frac{P Z \\Phi N}{60 a}$: $$E = \\frac{4 \\times 500 \\times 0.01 \\times 1{,}200}{60 \\times 2} = \\frac{24{,}000}{120} = 200\\text{ V}$$",
      "calculatorTip": "Press `4 * 500 * 0.01 * 1200 / (60 * 2) = 200 V`.",
      "trap": "Choice C (`100 V`) mistakenly uses $a = P = 4$ (which is for **lap** winding, NOT **wave** winding—wave always has $a = 2$ for simplex)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "2019–2022 Past Boards"
      ]
    }
  ]
});
