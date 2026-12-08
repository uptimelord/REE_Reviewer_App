window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "tg_alien_looksfam_drive",
  "title": "2026 Alien Terms, Lindeburg, Concept & RME PEC Bank",
  "shortTitle": "Alien Terms, Concept & RME Bank",
  "subject": "Cross-Subject Deep Cuts",
  "weekTag": "Alien Terms & GDrive Concepts",
  "recommendedMinutes": 120,
  "description": "100 Python-verified Cross-Subject items spanning ESAS, EE Professional Subjects, and Mathematics, mined from Lindeburg Objectives, ESAS 4th Refresher, Power Systems Objectives, Engineering Management & Materials, Concept Drive (Machines, Apparatus, Illumination, MATLAB, Math), PEC 2017 & Highlights, and RME Drive Solved Physics (with transparent errata corrections; prank/scanned files excluded).",
  "codes": {},
  "questions": [
    {
      "id": "tgal-001",
      "number": 1,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Capital Recovery vs Sinking Fund Identity",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Engineering Economics Q1",
      "prompt": "In Engineering Economics, how is the **capital recovery factor** $(A/P,\\; i,\\; n)$ exactly related to the **uniform-series sinking fund factor** $(A/F,\\; i,\\; n)$ for effective annual rate $i$ and $n$ periods?",
      "choices": [
        "$(A/P,\\; i,\\; n) = (A/F,\\; i,\\; n) + i$",
        "$(A/P,\\; i,\\; n) = (A/F,\\; i,\\; n) - i$",
        "$(A/P,\\; i,\\; n) = (A/F,\\; i,\\; n) / i$",
        "$(A/P,\\; i,\\; n) = (A/F,\\; i,\\; n) \\cdot (1 + i)$"
      ],
      "answerIndex": 0,
      "solution": "Write both closed-form formulas explicitly: $(A/P,\\; i,\\; n) = \\frac{i(1+i)^n}{(1+i)^n - 1}$ and $(A/F,\\; i,\\; n) = \\frac{i}{(1+i)^n - 1}$. Subtracting them gives: $$\\frac{i(1+i)^n - i}{(1+i)^n - 1} = \\frac{i\\big[(1+i)^n - 1\\big]}{(1+i)^n - 1} = i$$ Therefore, **$(A/P,\\; i,\\; n) = (A/F,\\; i,\\; n) + i$**. Plain-English intuition: repaying a loan of $1$ unit now requires saving enough each year to rebuild the principal at the end ($(A/F)$) **plus** paying annual interest $i$ on the borrowed unit every year!",
      "calculatorTip": "Test with $i = 0.08$, $n = 10$: $(A/F) = 0.06903$, $(A/P) = 0.14903$, and $0.06903 + 0.08 = 0.14903$ — exact to every digit!",
      "trap": "Choice B subtracts $i$ instead of adding it — remember $(A/P)$ is ALWAYS larger than $(A/F)$ by exactly $i$ because recovering present capital costs annual interest on top of the sinking-fund deposit.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-002",
      "number": 2,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "EOQ Formula Sensitivity",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Engineering Economics Q12",
      "prompt": "In the classic Economic Order Quantity (EOQ) inventory model with no shortages, which change will cause the **optimal order lot size $Q^*$** to **increase**?",
      "choices": [
        "A decrease in annual demand $D$",
        "Either an increase in annual demand $D$ or a decrease in unit carrying cost $H$",
        "An increase in unit inventory carrying cost $H$",
        "A decrease in fixed setup/ordering cost $S$"
      ],
      "answerIndex": 1,
      "solution": "The classic EOQ formula is $$Q^* = \\sqrt{\\frac{2DS}{H}}$$ where $D$ is annual demand, $S$ is fixed cost per order, and $H$ is annual holding (carrying) cost per unit. Because $D$ sits in the numerator and $H$ sits in the denominator, **increasing demand $D$** OR **decreasing carrying cost $H$** makes $Q^*$ larger — it becomes cheaper to hold bigger batches when storage costs drop or usage rises.",
      "calculatorTip": "Look at $Q^* = \\sqrt{2DS/H}$: bigger numerator ($D$ or $S$) or smaller denominator ($H$) $\\implies$ larger order batch $Q^*$.",
      "trap": "Picking only demand or only carrying cost misses that **both** raising $D$ and lowering $H$ push $Q^*$ upward!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-003",
      "number": 3,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "LIFO vs FIFO Under Inflation",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Engineering Economics Q21",
      "prompt": "Companies A and B are identical except that Company A uses **LIFO** (Last-In, First-Out) inventory accounting while Company B uses **FIFO** (First-In, First-Out). During an **inflationary** period (rising unit prices), how do their financial statements compare?",
      "choices": [
        "Company A reports higher profit and higher ending inventory book value than Company B.",
        "Company B reports higher profit but lower ending inventory book value than Company A.",
        "Company B (FIFO) reports both higher profit and higher ending inventory book value than Company A (LIFO).",
        "Both companies report identical profits and identical ending inventory book values."
      ],
      "answerIndex": 2,
      "solution": "When prices are rising, **FIFO** (Company B) sells off the **older, cheaper** stock first, leaving a lower Cost of Goods Sold (COGS) and therefore **higher reported profit** — while the **newer, more expensive** units stay on the shelf, giving **higher ending inventory book value**. By contrast, LIFO (Company A) expenses the newest, costliest units first (lower profit, lower taxes, and lower book value of remaining inventory).",
      "calculatorTip": "Inflation memory hook: **FIFO = Fat Income, Fat Inventory** (higher profit + higher inventory book value); **LIFO = Lower Income, Lower Taxes**.",
      "trap": "Don't think higher profit and higher inventory pull in opposite directions — under FIFO during inflation, charging old cheap items to COGS pushes **both** net profit and remaining inventory valuation **up** together!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-004",
      "number": 4,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Accounting Classification of Work-in-Process",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Engineering Economics Q14 & Q8",
      "prompt": "In manufacturing accounting, how is **'work-in-process' (WIP)** classified on a company's balance sheet?",
      "choices": [
        "An operating expense",
        "A current liability",
        "Deferred revenue",
        "A current asset (inventory)"
      ],
      "answerIndex": 3,
      "solution": "**Work-in-process (WIP)** represents partially completed goods sitting on the factory floor — containing real raw materials, direct labor, and overhead value that will be finished and sold. On the balance sheet, WIP is one of the three inventory accounts (alongside raw materials and finished goods), so it is classified as a **current asset**, NOT an expense until the finished product is actually sold.",
      "calculatorTip": "Three balance-sheet inventory assets: **Raw Materials + Work-in-Process (WIP) + Finished Goods** $\\to$ all **Assets** until sold (then they become COGS expense).",
      "trap": "Choice A (expense) traps engineers who assume money already spent on factory labor is immediately an expense — under accrual accounting it sits as an **asset** until sold!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-005",
      "number": 5,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Fundamental Definition of a Fluid",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Fluid Statics & Dynamics Q1 & Q4",
      "prompt": "Which statement accurately defines a **fluid**, and what ratio defines its **dynamic viscosity $\\mu$** in a Newtonian fluid?",
      "choices": [
        "A fluid cannot sustain a shear stress while at rest; $\\mu$ is the ratio of shear stress to the spatial velocity gradient ($du/dy$).",
        "A fluid can never sustain any shear stress even while flowing; $\\mu$ is the ratio of shear stress to the time derivative of pressure.",
        "A fluid refers exclusively to liquids (not gases); $\\mu$ is the ratio of shear stress to density.",
        "A fluid has a rigid crystal lattice; $\\mu$ is the ratio of pressure to velocity."
      ],
      "answerIndex": 0,
      "solution": "By definition, a **fluid** (both liquids and gases) deforms continuously under even the tiniest shear force — meaning it **cannot sustain a shear stress at rest** (unlike a solid, which resists shear statically). Once moving, real fluids DO resist shear via Newton's law of viscosity $\\tau = \\mu \\frac{du}{dy}$, so dynamic viscosity $\\mu$ is the proportionality constant between shear stress $\\tau$ and the **spatial derivative of velocity** ($du/dy$).",
      "calculatorTip": "Key phrase to spot on Lindeburg exams: 'cannot sustain a shear force **at rest**' (NOT 'cannot sustain a shear force' period — moving honey clearly exerts shear!).",
      "trap": "Choice B omits the critical words **'at rest'** — a classic Lindeburg distractor! Only an **inviscid** ideal fluid has zero shear while moving.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-006",
      "number": 6,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Laminar Pipe Darcy Friction Factor",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Fluid Statics & Dynamics Q20 & Q23",
      "prompt": "For fully developed **laminar flow** in a smooth circular pipe at Reynolds number $\\text{Re} = 1{,}000$, what is the Darcy–Weisbach friction factor $f$, and what fraction of the centerline maximum velocity $v_{\\max}$ is the average velocity $v_{\\text{avg}}$?",
      "choices": [
        "$f = 0.008$, and $v_{\\text{avg}} = \\frac{3}{4}v_{\\max}$",
        "$f = 0.064$, and $v_{\\text{avg}} = \\frac{1}{2}v_{\\max}$",
        "$f = 0.016$, and $v_{\\text{avg}} = \\frac{1}{2}v_{\\max}$",
        "$f = 0.064$, and $v_{\\text{avg}} = \\frac{1}{4}v_{\\max}$"
      ],
      "answerIndex": 1,
      "solution": "Because $\\text{Re} = 1{,}000 < 2{,}100$, the pipe flow is strictly laminar, where the exact Hagen–Poiseuille Darcy friction factor depends ONLY on $\\text{Re}$ (independent of pipe roughness): $$f = \\frac{64}{\\text{Re}} = \\frac{64}{1{,}000} = \\mathbf{0.064}$$ Furthermore, the velocity profile across a circular pipe in laminar flow is parabolic ($v(r) = v_{\\max}[1 - (r/R)^2]$), whose cross-sectional average is exactly **$v_{\\text{avg}} = \\frac{1}{2}v_{\\max}$**.",
      "calculatorTip": "Laminar circular pipe twin facts: Darcy $f = 64/\\text{Re}$ (`64/1000 = 0.064`, Fanning $f_F = 16/\\text{Re} = 0.016$), and $v_{\\text{avg}} = \\frac{1}{2}v_{\\max}$.",
      "trap": "Choice C ($0.016$) gives the **Fanning** friction factor ($16/\\text{Re}$, one-fourth of the Darcy factor $64/\\text{Re}$)! On REE/Lindeburg exams, 'friction factor' without prefix means the **Darcy** factor $64/\\text{Re}$.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-007",
      "number": 7,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Bulk Average vs Point Velocity Flow Meters",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Fluid Statics & Dynamics Q22",
      "prompt": "Which pair of flow-measuring instruments measures the **average bulk velocity** (total volumetric flow rate) across a pipe rather than the local velocity at a single point?",
      "choices": [
        "Pitot tube and hot-wire anemometer",
        "Pitot tube and impact tube",
        "Venturi meter and orifice plate meter",
        "Hot-wire anemometer and laser Doppler velocimeter"
      ],
      "answerIndex": 2,
      "solution": "Obstruction meters like a **Venturi meter** and an **orifice plate meter** force the entire pipe flow through a constricted throat and measure the bulk pressure drop $\\Delta P$, directly yielding total discharge $Q$ and **average velocity** $v_{\\text{avg}} = Q/A$. By contrast, a **Pitot tube**, **impact tube**, and **hot-wire anemometer** probe only one tiny spot inside the flow stream to measure **local point velocity**.",
      "calculatorTip": "Group by geometry: **Full-pipe constriction** (Venturi, orifice, nozzle) $\\to$ **average flow**; **Tiny needle/probe** (Pitot, hot-wire) $\\to$ **point velocity**.",
      "trap": "Choice A (Pitot + hot-wire) is the exact opposite pair — both are classic **local point** velocity probes!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-008",
      "number": 8,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "FCC vs BCC Common Slip Planes",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Material Science Q15 & Q19",
      "prompt": "In metallic crystal plasticity, what are the most common **slip planes** for **face-centered cubic (FCC)** and **body-centered cubic (BCC)** crystals, respectively?",
      "choices": [
        "FCC: $(1\\,1\\,0)$; BCC: $(1\\,1\\,1)$",
        "FCC: $(1\\,0\\,0)$; BCC: $(1\\,1\\,0)$",
        "FCC: $(1\\,1\\,1)$; BCC: $(1\\,0\\,0)$",
        "FCC: $(1\\,1\\,1)$; BCC: $(1\\,1\\,0)$"
      ],
      "answerIndex": 3,
      "solution": "Dislocations glide most easily along the most densely packed atomic planes. In **FCC** metals (such as Cu, Al, Au), the close-packed planes are the **$\\{1\\,1\\,1\\}$** diagonal planes (with close-packed $\\langle 1\\,1\\,0\\rangle$ directions). In **BCC** metals (such as $\\alpha$-Fe, Cr, W), there is no truly close-packed plane, and the densest primary slip planes are **$\\{1\\,1\\,0\\}$** (with close-packed $\\langle 1\\,1\\,1\\rangle$ directions).",
      "calculatorTip": "Notice the neat mirror swap between plane and direction: **FCC** slips on **$(1\\,1\\,1)$** along $[1\\,1\\,0]$; **BCC** slips on **$(1\\,1\\,0)$** along $[1\\,1\\,1]$!",
      "trap": "Choice A reverses FCC and BCC — remember **FCC = $(1\\,1\\,1)$** (three ones, like the triangular close-packed face connecting 3 face-centered atoms)!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-009",
      "number": 9,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Point vs Line vs Planar Crystal Defects",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Material Science Q18 & Q19",
      "prompt": "Which crystal imperfection is classified as a **one-dimensional (line) defect** inside a metallic lattice?",
      "choices": [
        "Screw dislocation",
        "Vacancy",
        "Schottky imperfection",
        "Tilt grain boundary"
      ],
      "answerIndex": 0,
      "solution": "Crystal defects are classified by dimension: **0D (point) defects** include vacancies, interstitials, and Schottky/Frenkel pairs; **1D (line) defects** are **edge and screw dislocations** (responsible for why real metals deform at much lower stresses than ideal defect-free crystals!); and **2D (planar/surface) defects** include grain boundaries and tilt/twin boundaries.",
      "calculatorTip": "Defect dimension ladder: **0D** = Vacancy/Interstitial/Schottky; **1D** = Edge & Screw **Dislocations**; **2D** = Grain/Tilt **Boundaries**.",
      "trap": "Choice C (Schottky imperfection) is a paired cation–anion **point** defect in ionic ceramics, and Choice D (tilt boundary) is a **2D planar** boundary — only **dislocations** are 1D line defects!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-010",
      "number": 10,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Arrhenius Thermally Activated Rate Law",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Material Science Q22",
      "prompt": "What is the **Arrhenius equation** governing the rate of a thermally activated process (such as solid-state diffusion or chemical reaction), where $A$ is the pre-exponential constant, $Q$ is activation energy, $R$ is the universal gas constant, and $T$ is absolute temperature?",
      "choices": [
        "$\\text{rate} = A e^{+Q/(RT)}$",
        "$\\text{rate} = A e^{-Q/(RT)}$",
        "$\\text{rate} = A e^{-QRT}$",
        "$\\text{rate} = A e^{+QRT}$"
      ],
      "answerIndex": 1,
      "solution": "Thermal activation requires atoms to overcome an energy barrier $Q$ using thermal energy $RT$, so the fraction of successful jumps follows the Boltzmann exponential: $$\\text{rate} = \\mathbf{A\\,e^{-Q/(RT)}}$$ Check the physical limits: raising temperature $T$ shrinks the negative exponent $-Q/(RT)$ toward $0$, making the rate **increase rapidly** — just as diffusion and corrosion speed up when heated!",
      "calculatorTip": "Physical sanity check: as $T \\uparrow$, the rate MUST go UP; as activation barrier $Q \\uparrow$, the rate MUST go DOWN. Only $e^{-Q/(RT)}$ satisfies both!",
      "trap": "Choice A ($e^{+Q/(RT)}$) predicts that higher barriers $Q$ make reactions faster and heating slows them down — completely backwards!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-011",
      "number": 11,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Creep vs Slip vs Twinning",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Material Science Q26 & Q31",
      "prompt": "Under conditions of **high temperature** and **sustained low stress** (even well below the normal room-temperature yield stress), a metal turbine blade or busbar slowly undergoes permanent time-dependent plastic deformation. What is this phenomenon called?",
      "choices": [
        "Strain hardening",
        "Twinning",
        "Creep",
        "Fatigue"
      ],
      "answerIndex": 2,
      "solution": "**Creep** is slow, continuous, permanent plastic deformation under a constant load held at elevated temperature (typically above $0.4\\,T_m$ in Kelvin). By contrast, **fatigue** requires repeated cyclic loading/unloading, **strain hardening** (work hardening) is strengthening as dislocations tangle during cold working, and **twinning** is an abrupt mirror-image crystal shear.",
      "calculatorTip": "Contrast the two classic time-failure modes: **Constant load + High temperature** $\\to$ **Creep**; **Repeated cyclic load** (even at room temp) $\\to$ **Fatigue**.",
      "trap": "Choice D (Fatigue) is driven by **cyclic** stress reversals, NOT a steady constant load at high temperature!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-012",
      "number": 12,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "FORTRAN Scientific Notation & Constant Syntax",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — Computer Science Q9 & Q17",
      "prompt": "In classic FORTRAN, what value is assigned to `D8 = 1.0E8 - 1.5E6`, and why is `237,100` **rejected** as a FORTRAN integer constant?",
      "choices": [
        "$-0.5 \\times 10^2$; rejected because it exceeds six digits",
        "$10.5 \\times 10^7$; rejected because it lacks a decimal point",
        "$9.85 \\times 10^7$; rejected because the first character is not a letter",
        "$9.85 \\times 10^7$; rejected because integer constants cannot contain commas"
      ],
      "answerIndex": 3,
      "solution": "Write both numbers at the same power of $10$: $$1.0 \\times 10^8 - 1.5 \\times 10^6 = 100 \\times 10^6 - 1.5 \\times 10^6 = 98.5 \\times 10^6 = \\mathbf{9.85 \\times 10^7}$$ And in FORTRAN source code, commas separate list items and function arguments, so an integer literal like `237,100` is **illegal because it contains a comma** (it must be written `237100`).",
      "calculatorTip": "Type `1.0E8 - 1.5E6 = 98500000 = 9.85E7`. Remember FORTRAN integer **constants** must have ONLY digits and optional `+/-` sign (no commas, no decimal points!).",
      "trap": "Choice C confuses integer **constant** syntax with integer **variable name** rules (implicit integer variables start with letters `I` through `N`, like `I, J, K, L, M, N`, NOT constants!).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-013",
      "number": 13,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Management Planning Levels",
      "sourceTag": "ESAS_Objectives_Engineering_Management_Materials_260813_012911.pdf — Management Q24 & Q25",
      "prompt": "In engineering management hierarchy, **strategic planning** is primarily carried out by ______, whereas **intermediate planning** is carried out by ______.",
      "choices": [
        "top management; middle management",
        "middle management; lower management",
        "top management; lower management",
        "lower management; middle management"
      ],
      "answerIndex": 0,
      "solution": "Engineering management aligns planning horizon with organizational tier: **Top management** sets long-range **strategic planning** (overall company direction and multi-year goals), **Middle management** translates those into **intermediate planning** (departmental programs and resource allocation), and **Lower (supervisory) management** runs day-to-day **operational planning**.",
      "calculatorTip": "Three-tier pyramid from top down: **Top = Strategic** $\\to$ **Middle = Intermediate** $\\to$ **Lower = Operational**.",
      "trap": "Don't confuse **intermediate** (middle tier) with **operational** (first-line supervisors).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-014",
      "number": 14,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Effectiveness vs Efficiency Distinction",
      "sourceTag": "ESAS_Objectives_Engineering_Management_Materials_260813_012911.pdf — Management Q34–Q36",
      "prompt": "An engineer finishes a substation retrofit within the required $20\\text{-day}$ deadline (meeting the goal), while a second engineer achieves the exact same output using **fewer labor hours and materials**. Respectively, the first engineer demonstrated ______, and the second demonstrated higher ______.",
      "choices": [
        "efficiency; effectiveness",
        "effectiveness; efficiency",
        "departmentalization; reliability",
        "span of control; delegation"
      ],
      "answerIndex": 1,
      "solution": "**Effectiveness** is 'doing the right things' — accomplishing the stated objective or deadline. **Efficiency** is 'doing things right' — achieving the same output with **less input** (labor, money, materials, or energy), i.e., maximizing the output-to-input ratio.",
      "calculatorTip": "Everyday memory hook: **Effective** = hits the **Effect/Goal**; **Efficient** = uses less **Fuel/Input** per unit output.",
      "trap": "Choice A flips the two words — a super common trap in ESAS Engineering Management!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-015",
      "number": 15,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Line vs Staff vs Functional Authority",
      "sourceTag": "ESAS_Objectives_Engineering_Management_Materials_260813_012911.pdf — Management Q39 & Q40",
      "prompt": "When a technical specialist has the formal right to **oversee lower-level personnel** on project-specific technical matters regardless of their home department, that is **______ authority**; when a specialist only **gives advice** to a superior, that is **______ authority**.",
      "choices": [
        "line; functional",
        "staff; line",
        "functional; staff",
        "line; staff"
      ],
      "answerIndex": 2,
      "solution": "Organizations use three distinct authority types: **Line authority** is the direct supervisor-to-subordinate chain of command; **Staff authority** is purely advisory (offering expert recommendations to superiors without issuing direct orders); and **Functional authority** grants a specialist limited right to oversee specific processes or personnel across departmental lines (such as a safety or quality engineer enforcing standards).",
      "calculatorTip": "Quick keyword map: **Line** = direct boss; **Staff** = advisor/consultant; **Functional** = specialist oversight across departments.",
      "trap": "Choice D mixes up **functional authority** (cross-department specialist oversight) with **line authority** (standard direct command).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-016",
      "number": 16,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Standing vs Ad Hoc Committee",
      "sourceTag": "ESAS_Objectives_Engineering_Management_Materials_260813_012911.pdf — Management Q33 & Q38",
      "prompt": "What is a **short-term committee** created by an organization to solve one specific temporary problem (and dissolved once finished), and what training program combines **on-the-job experience with classroom instruction**?",
      "choices": [
        "Standing committee; vestibule school",
        "Ad hoc committee; in-basket training",
        "Standing committee; apprenticeship program",
        "Ad hoc committee; apprenticeship program"
      ],
      "answerIndex": 3,
      "solution": "An **ad hoc committee** (Latin for 'for this specific purpose') is formed temporarily for a single mission, unlike a permanent **standing committee**. Meanwhile, an **apprenticeship program** formally blends hands-on on-the-job training with structured classroom instruction (unlike a **vestibule school**, which trains workers off-line on duplicate equipment).",
      "calculatorTip": "Latin clue: **Ad hoc** = 'for this one task only' (temporary); **Standing** = permanent/recurring.",
      "trap": "Choice A picks **standing committee** (which is permanent, the exact opposite of short-term) and **vestibule school** (simulated off-floor training).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-017",
      "number": 17,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Polymer Generic Names & Wood Natural Binder",
      "sourceTag": "ESAS_Objectives_Engineering_Management_Materials_260813_012911.pdf — Materials Q23 & Q25",
      "prompt": "What is the generic polymer family name for **nylon**, and what natural polymer bonds chains of **cellulose** molecules together inside wood?",
      "choices": [
        "Polyamide; lignin",
        "Polyester; elastomer",
        "Polyacetal; resin",
        "Polyethylene; lignin"
      ],
      "answerIndex": 0,
      "solution": "Commercially famous **nylon** belongs to the synthetic polymer family **polyamides** (linked by amide bonds $-\\text{CONH}-$), widely used in cable ties, insulating bushings, and wear-resistant gears. In natural wood (a biological composite), strong fibrous **cellulose** strands are glued together by a natural polymeric matrix called **lignin**.",
      "calculatorTip": "Pair hooks: **Nylon = Polyamide** (think of the `a-m-i-d-e` links); **Wood = Cellulose fibers + Lignin glue**.",
      "trap": "Don't confuse **polyamide** (nylon) with **polyester** (PET/Dacron, Choice B) or **polyethylene** (PE cable jacketing, Choice D).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-018",
      "number": 18,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Polymer Forming Processes — Extrusion vs Thermoforming",
      "sourceTag": "ESAS_Objectives_Engineering_Management_Materials_260813_012911.pdf — Materials Q27 & Q28",
      "prompt": "Which manufacturing process forces molten polymer continuously through a **shaped metal die** to produce long constant-cross-section products like PVC conduits and cable jackets?",
      "choices": [
        "Thermoforming",
        "Extrusion",
        "Calendering",
        "Blow molding"
      ],
      "answerIndex": 1,
      "solution": "**Extrusion** pushes softened or molten plastic continuously through a shaped metal die (much like squeezing toothpaste from a tube), making it the primary method for producing electrical conduits, pipes, wire insulation, and tubing. By contrast, **thermoforming** softens a flat sheet and vacuum-draws it over a mold, **calendering** rolls plastic into thin sheets/films, and **blow molding** inflates hollow bottles.",
      "calculatorTip": "Match product shape to process: **Long pipes/conduits/wire jackets** $\\to$ **Extrusion**; **Hollow bottles** $\\to$ **Blow molding**; **Flat thin film** $\\to$ **Calendering**; **Clamped heated sheet over mold** $\\to$ **Thermoforming**.",
      "trap": "Choice A (thermoforming) starts with a pre-made flat sheet rather than pushing molten polymer continuously through a die.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-019",
      "number": 19,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Heating Rate & Entropy Generation",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q2",
      "prompt": "Air ($c_p = 1.0\\text{ kJ/kg}\\cdot\\text{K}$) of mass $100\\text{ g}$ is heated at constant pressure by a $1{,}500\\text{ W}$ electric heater. Which statements are TRUE? (I) The air heats up at $15\\text{ K/s}$; (II) The air reaches a final temperature of $1{,}500\\text{ K}$; (III) The air undergoes a **non-isentropic** process.",
      "choices": [
        "I only",
        "I and II",
        "I and III",
        "I, II, and III"
      ],
      "answerIndex": 2,
      "solution": "Use the heating power relation $\\dot{Q} = m c_p \\frac{dT}{dt}$ with $m = 0.100\\text{ kg}$, $c_p = 1{,}000\\text{ J/(kg}\\cdot\\text{K)}$, and $\\dot{Q} = 1{,}500\\text{ W}$: $$\\frac{dT}{dt} = \\frac{1{,}500}{0.100 \\times 1{,}000} = \\mathbf{15\\text{ K/s}}$$ So **I is TRUE**. Statement II is **FALSE** because neither the initial temperature nor heating duration is given (and $1{,}500$ is Watts, not Kelvin!). Statement III is **TRUE** because adding heat ($\\delta Q > 0$) increases entropy ($dS \\ge \\delta Q/T > 0$), so the process cannot be isentropic ($dS = 0$).",
      "calculatorTip": "Check units carefully: `100 g = 0.1 kg` and `1 kJ = 1000 J`, so `1500 / (0.1 * 1000) = 15 K/s`.",
      "trap": "Choice A misses Statement III — remember **isentropic** means both adiabatic ($\\delta Q = 0$) and reversible, so any process with active electric heating is automatically **non-isentropic**!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-020",
      "number": 20,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Bytes vs Bits & Binary GiB Download Time",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q6",
      "prompt": "Determine the time (in minutes) required to download a $2\\text{ GB}$ video file over a $27.5\\text{ Mbps}$ modem connection (using standard OS binary sizing $1\\text{ GB} = 1{,}024\\text{ MB}$ and $1\\text{ byte} = 8\\text{ bits}$).",
      "choices": [
        "$8.84\\text{ minutes}$",
        "$7.75\\text{ minutes}$",
        "$6.69\\text{ minutes}$",
        "$9.93\\text{ minutes}$"
      ],
      "answerIndex": 3,
      "solution": "Convert the file size from bytes to megabits (Mb): $2\\text{ GB} = 2 \\times 1{,}024\\text{ MB} = 2{,}048\\text{ MB}$, and multiplying by $8\\text{ bits/byte}$ gives $2{,}048 \\times 8 = 16{,}384\\text{ Mb}$. Divide by the transfer rate $27.5\\text{ Mb/s}$ and convert seconds to minutes: $$t = \\frac{16{,}384\\text{ Mb}}{27.5\\text{ Mb/s} \\times 60\\text{ s/min}} = \\frac{595.78\\text{ s}}{60} \\approx \\mathbf{9.93\\text{ minutes}}$$",
      "calculatorTip": "Never forget the **$\\times 8$** converting capital-**B** (Bytes) to lowercase-**b** (bits): `(2 * 1024 * 8) / (27.5 * 60) = 9.9297 min`!",
      "trap": "Using decimal $1\\text{ GB} = 1{,}000\\text{ MB}$ gives $9.70\\text{ min}$, while forgetting the $\\times 8$ byte-to-bit factor drops the answer by $8\\times$ to $1.24\\text{ min}$!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-021",
      "number": 21,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Thin-Lens Equation Real Image Focal Length",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q53",
      "prompt": "A small lamp placed **$60\\text{ cm}$** in front of a thin converging lens forms a sharp real image on a screen **$30\\text{ cm}$** away on the opposite side of the lens. What is the **focal length** of the lens?",
      "choices": [
        "$20\\text{ cm}$",
        "$25\\text{ cm}$",
        "$35\\text{ cm}$",
        "$45\\text{ cm}$"
      ],
      "answerIndex": 0,
      "solution": "Apply the thin-lens equation $\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}$ with object distance $d_o = +60\\text{ cm}$ and real image distance $d_i = +30\\text{ cm}$: $$\\frac{1}{f} = \\frac{1}{60} + \\frac{1}{30} = \\frac{1 + 2}{60} = \\frac{3}{60} = \\frac{1}{20} \\implies f = \\mathbf{20\\text{ cm}}$$",
      "calculatorTip": "Treat thin-lens focal length exactly like **two parallel resistors**: `f = (60 * 30) / (60 + 30) = 1800 / 90 = 20 cm`!",
      "trap": "Choice D ($45\\text{ cm}$) averages $60$ and $30$ instead of taking the reciprocal sum — remember a real image on a screen requires $f$ to be **smaller** than both $d_o$ and $d_i$!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-022",
      "number": 22,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Gage vs Absolute Pressure Ideal Gas Trap",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q39",
      "prompt": "An automobile tire with internal volume $V = 0.60\\text{ m}^3$ is inflated to a **gage pressure** of $200\\text{ kPa}$ at $20^\\circ\\text{C}$. Using $R_{\\text{air}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ and standard atmospheric pressure $101.3\\text{ kPa}$, find the **mass of air** inside the tire.",
      "choices": [
        "$1.42\\text{ kg}$",
        "$2.15\\text{ kg}$",
        "$1.78\\text{ kg}$",
        "$2.49\\text{ kg}$"
      ],
      "answerIndex": 1,
      "solution": "Always convert **both** pressure and temperature to **absolute** units before plugging into $PV = mRT$: $$P_{\\text{abs}} = 200 + 101.325 = 301.325\\text{ kPa}, \\qquad T_{\\text{abs}} = 20 + 273.15 = 293.15\\text{ K}$$ Solve for mass $m$: $$m = \\frac{P_{\\text{abs}} V}{R T_{\\text{abs}}} = \\frac{301.325 \\times 0.60}{0.287 \\times 293.15} = \\frac{180.80}{84.13} \\approx \\mathbf{2.15\\text{ kg}}$$",
      "calculatorTip": "Ideal gas checklist: **Gage $+ 101.325 \\to$ Absolute kPa**, **$^\\circ\\text{C} + 273.15 \\to$ Kelvin**! `(301.325 * 0.6) / (0.287 * 293.15) = 2.149 kg` (source prints $2.14\\text{ kg}$ using $P_{\\text{atm}} = 100\\text{ kPa}$).",
      "trap": "Choice A ($1.42\\text{ kg}$) is the classic deadly trap from plugging **gage pressure** ($200\\text{ kPa}$) directly into $PV = mRT$ without adding $101.3\\text{ kPa}$ atmospheric pressure!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-023",
      "number": 23,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Free-Fall Time on Lunar Gravity",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q28",
      "prompt": "A feather is dropped from rest on the Moon from a height of $1.40\\text{ m}$. Given the Moon's surface gravitational acceleration $g_{\\text{moon}} = 1.67\\text{ m/s}^2$ (and zero air drag), how long does it take the feather to hit the lunar surface?",
      "choices": [
        "$0.92\\text{ s}$",
        "$0.41\\text{ s}$",
        "$1.29\\text{ s}$",
        "$1.68\\text{ s}$"
      ],
      "answerIndex": 2,
      "solution": "With zero initial velocity and zero air resistance on the Moon, $h = \\frac{1}{2}g t^2$, so $$t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2(1.40)}{1.67}} = \\sqrt{1.6766} \\approx \\mathbf{1.29\\text{ s}}$$",
      "calculatorTip": "Type `√(2 * 1.40 / 1.67) = 1.2949 s ≈ 1.29 s`.",
      "trap": "Choice A ($0.92\\text{ s}$) forgets the factor of **$2$** inside $\\sqrt{2h/g}$ (`√(1.40/1.67) = 0.916 s`), while Choice D ($1.68\\text{ s}$) forgets to take the square root!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-024",
      "number": 24,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Virtual Memory Page Thrashing",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q22",
      "prompt": "In operating systems, what is the exact term for the severe performance collapse that occurs when there is too little real RAM to hold a program's active pages, causing the system to spend almost all its time swapping pages to and from disk on nearly every instruction?",
      "choices": [
        "Paging",
        "Handshaking",
        "Scanning",
        "Thrashing"
      ],
      "answerIndex": 3,
      "solution": "**Thrashing** occurs when the working set of active processes exceeds available physical RAM: the OS constantly triggers page faults, swapping pages in and out of disk storage so furiously that CPU useful work plummets near zero. **Paging** itself is the normal virtual-memory mechanism; **handshaking** is a communications synchronization protocol.",
      "calculatorTip": "Picture a computer 'thrashing' wildly back and forth to the hard drive instead of getting actual computation done $\\to$ **Thrashing**.",
      "trap": "Choice A (**Paging**) is normal healthy virtual-memory operation; the pathological runaway page-fault loop is specifically called **Thrashing**!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-025",
      "number": 25,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Poisson Count vs Exponential Inter-Arrival Time",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q41",
      "prompt": "In a standard queueing process where customers arrive independently at a constant average rate $\\lambda$, which probability distribution governs the **continuous waiting time between consecutive arrivals**?",
      "choices": [
        "Exponential distribution",
        "Poisson distribution",
        "Normal distribution",
        "Uniform distribution"
      ],
      "answerIndex": 0,
      "solution": "In a Poisson arrival process, the **number of arrivals** $N$ occurring in a fixed window follows the discrete **Poisson distribution**, whereas the **continuous time gap $T$ between consecutive arrivals** follows the **Exponential distribution** ($f(t) = \\lambda e^{-\\lambda t}$), famous for its memoryless property.",
      "calculatorTip": "Lock in the Poisson–Exponential twin rule: **Count of events** in a window $\\to$ **Poisson**; **Time between events** $\\to$ **Exponential**!",
      "trap": "Choice B (Poisson distribution) is the #1 trap — Poisson counts discrete **arrivals**, NOT the continuous **time between** them!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-026",
      "number": 26,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Conductor Volume Scaling With Transmission Voltage",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q1 & Q6",
      "prompt": "If the operating voltage of a transmission line is increased **$n$ times** while delivering the same power over the same distance at the **same transmission efficiency** (same percentage $I^2 R$ loss), how does the required conductor cross-sectional area change?",
      "choices": [
        "Reduced to $\\frac{1}{n}$ of the original size",
        "Reduced to $\\frac{1}{n^2}$ of the original size",
        "Increased to $n$ times the original size",
        "Increased to $n^2$ times the original size"
      ],
      "answerIndex": 1,
      "solution": "For fixed power $P = V I \\cos\\phi$, raising voltage by $n\\times$ cuts line current by $\\frac{1}{n}$. Line loss is $P_{\\text{loss}} = I^2 R = \\left(\\frac{P}{V\\cos\\phi}\\right)^2 \\frac{\\rho L}{A}$. Solving for conductor area $A$ at constant $P_{\\text{loss}}$ gives $A \\propto \\frac{1}{V^2}$, so raising voltage $n$ times slashes conductor cross-section (and copper weight!) to **$\\frac{1}{n^2}$ of the original** — which is why high-voltage grids exist!",
      "calculatorTip": "Memorize the two voltage-squared power grid laws: **Conductor volume $\\propto 1/V^2$** (at fixed loss) and **Power transfer capacity $\\propto V^2$** (at fixed line reactance $X$)!",
      "trap": "Choice A ($\\frac{1}{n}$) forgets that resistive loss depends on **$I^2$**, not $I$, giving a quadratic $n^2$ copper savings!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-027",
      "number": 27,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "3-Phase Line Voltage vs Per-Phase Power Limit",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q2 & Q4",
      "prompt": "For a lossless three-phase transmission line with $V_S = V_R = 33\\text{ kV}$ (line-to-line) and series inductive reactance $X = 13\\;\\Omega/\\text{phase}$, what is the **maximum steady-state power transfer per phase** (occurring at torque angle $\\delta = 90^\\circ$)?",
      "choices": [
        "$84\\text{ MW}$",
        "$60\\text{ MW}$",
        "$28\\text{ MW}$",
        "$30\\text{ MW}$"
      ],
      "answerIndex": 2,
      "solution": "Convert the line-to-line voltage to per-phase voltage: $V_{\\text{ph}} = \\frac{33\\text{ kV}}{\\sqrt{3}} \\approx 19.053\\text{ kV}$. Maximum steady-state power occurs at $\\delta = \\frac{\\pi}{2}$ ($\\sin 90^\\circ = 1$): $$P_{\\max,\\text{ph}} = \\frac{V_{\\text{ph}}^2}{X} = \\frac{(33/\\sqrt{3})^2}{13} = \\frac{1{,}089}{3 \\times 13} = \\frac{363}{13} \\approx 27.92\\text{ MW} \\approx \\mathbf{28\\text{ MW}}$$",
      "calculatorTip": "Fast check: total 3-phase max power is $V_L^2 / X = 33^2 / 13 = 83.77\\text{ MW}$, so **per-phase** max power is one-third of that: `83.77 / 3 = 27.92 MW ≈ 28 MW`!",
      "trap": "Choice A ($84\\text{ MW}$) is the **total three-phase** limit $V_L^2/X$ — always read whether the prompt asks for **per phase** or **total 3-phase**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-028",
      "number": 28,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Computation",
      "twistType": "Per-Unit Reactance Fault Current Multiple",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q7",
      "prompt": "A power transformer has a per-unit leakage reactance of $X = 0.04\\text{ pu}$ (neglecting resistance). If its secondary is bolted short-circuited with nominal $1.0\\text{ pu}$ voltage maintained on the primary, what is the symmetrical short-circuit current in multiples of full-load current?",
      "choices": [
        "$4$ times full-load current",
        "$16$ times full-load current",
        "$20$ times full-load current",
        "$25$ times full-load current"
      ],
      "answerIndex": 3,
      "solution": "In per-unit, nominal voltage is $V = 1.0\\text{ pu}$ and full-load current is $1.0\\text{ pu}$. With a bolted fault directly on the secondary: $$I_{\\text{sc,pu}} = \\frac{V_{\\text{pu}}}{X_{\\text{pu}}} = \\frac{1.0}{0.04} = \\mathbf{25\\text{ pu}} = \\mathbf{25\\text{ times full-load current}}$$",
      "calculatorTip": "Instant mental shortcut: $I_{\\text{sc}} / I_{\\text{FL}} = 100 / (\\%Z) = 100 / 4 = 25\\times$!",
      "trap": "Choice A ($4\\times$) forgets to invert $0.04$ (`1 / 0.04 = 25`), confusing $4\\%$ impedance with $4\\times$ current.",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-029",
      "number": 29,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Buchholz Relay Protected Equipment",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q10",
      "prompt": "Where is a **Buchholz relay** installed, and what equipment does it protect?",
      "choices": [
        "Installed in the pipe between an oil-immersed transformer tank and its conservator to protect against internal faults",
        "Installed on generator stator leads to protect alternators against external short circuits",
        "Installed on synchronous motor shafts to detect loss of synchronism",
        "Installed at transmission line towers to trip on lightning surges"
      ],
      "answerIndex": 0,
      "solution": "A **Buchholz relay** is a gas-and-oil-surge-actuated mechanical relay mounted in the inclined pipe connecting an **oil-immersed power transformer's** main tank to its overhead conservator tank. Slow incipient internal faults decompose insulating oil into gas bubbles (tilting an upper alarm float), while severe internal arcs create a sudden oil surge (tripping a lower baffle flap to open the circuit breaker).",
      "calculatorTip": "Memory hook: **Buchholz = Bubbles in Oil** $\\implies$ strictly for **oil-immersed transformers with a conservator** (never dry-type transformers or rotating machines!).",
      "trap": "A Buchholz relay ONLY detects **internal** faults inside the oil tank — it will not operate for external bus faults or dry-type transformers!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-030",
      "number": 30,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Fuse Wire Material Properties",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q9",
      "prompt": "What combination of physical properties is ideal for a **fuse wire element**?",
      "choices": [
        "High melting point and high specific resistance",
        "Low melting point and low specific resistance (high conductivity)",
        "High melting point and low specific resistance",
        "Low melting point and very high specific resistance"
      ],
      "answerIndex": 1,
      "solution": "A good fuse wire should carry normal load current with minimal heating and voltage drop — requiring **low specific resistance** (good conductivity, such as silver, copper, tin, or lead–tin alloys) — yet melt quickly and cleanly during an overcurrent fault — requiring a **low melting point** so it clears before damaging conductors or producing excessive arc energy.",
      "calculatorTip": "Compare two wire elements: **Heater wire** (Nichrome) = **High** resistance + **High** melting point; **Fuse wire** = **Low** resistance + **Low** melting point!",
      "trap": "Choice D (low melting point + high resistivity) sounds tempting, but high resistivity wastes $I^2R$ heat during normal everyday operation — textbook power-system design specifies **low melting point and low specific resistance**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-031",
      "number": 31,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "CT Connection for Differential Protection of Y-Y Transformer",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q13",
      "prompt": "To provide differential protection for a **Wye–Wye ($Y\\text{–}Y$) grounded-neutral** power transformer without false tripping from zero-sequence through-fault currents, how should the **current transformers (CTs)** on both sides be connected?",
      "choices": [
        "$Y\\text{–}Y$ connection",
        "$Y\\text{–}\\Delta$ connection",
        "$\\Delta\\text{–}\\Delta$ connection",
        "$\\Delta\\text{–}Y$ connection"
      ],
      "answerIndex": 2,
      "solution": "In transformer differential protection (`IEEE 87T`), CTs on a **Wye-connected** transformer winding are wired in **Delta ($\\Delta$)** so that zero-sequence ground-fault currents circulating outside the protected zone get trapped inside the CT delta loop and never reach the differential relay coil! Because **both** windings of a $Y\\text{–}Y$ transformer are Wye (zero phase shift between them), the CTs on both sides are wired **$\\Delta\\text{–}\\Delta$**.",
      "calculatorTip": "Universal CT differential rule: **Opposite of the power winding!** Power $Y \\to$ CT $\\Delta$; Power $\\Delta \\to$ CT $Y$. So $Y\\text{–}Y$ transformer $\\implies$ **$\\Delta\\text{–}\\Delta$ CTs** (and $Y\\text{–}\\Delta$ transformer $\\implies \\Delta\\text{–}Y$ CTs)!",
      "trap": "Choice A ($Y\\text{–}Y$ CTs) passes external zero-sequence ground current straight into the relay, causing false trips on outside faults!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-032",
      "number": 32,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Series Capacitor vs Shunt Capacitor Function",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q18, Q22 & Q38",
      "prompt": "What is the primary purpose of installing a **series capacitor** on a long high-voltage transmission line, and how does it affect system stability?",
      "choices": [
        "Compensates for line shunt capacitance; reduces transient stability",
        "Absorbs excess reactive power at light load; replaces shunt reactors",
        "Injects reactive power only at the substation bus without altering line impedance",
        "Compensates for line inductive reactance ($X_L$), increasing power transfer limit and improving both steady-state and transient stability"
      ],
      "answerIndex": 3,
      "solution": "Inserting a **series capacitor** directly cancels part of the transmission line's series inductive reactance ($X_{\\text{net}} = X_L - X_C$). Because maximum transferable power is $P_{\\max} = \\frac{V_S V_R}{X_{\\text{net}}}$, reducing $X_{\\text{net}}$ raises $P_{\\max}$, shrinks the operating angle $\\delta$, improves voltage regulation, and strengthens **both steady-state and transient stability**.",
      "calculatorTip": "Contrast quickly: **Series capacitor** = cancels line $X_L$ (boosts $P_{\\max}$ and stability); **Shunt capacitor** = injects VARs at load bus (boosts PF & voltage); **Shunt reactor** = absorbs VARs at light load (stops Ferranti rise).",
      "trap": "Don't confuse a **series capacitor** (directly lowers net reactance $X$) with a **shunt reactor** (Choice B, used for light-load Ferranti overvoltage).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-033",
      "number": 33,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Distance Relay Matching by Line Length",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q25 & Q27",
      "prompt": "Which type of distance relay is best suited for **long high-voltage transmission lines** (because its circular characteristic through the origin is least affected by power swings), and which relay protects **generators** against unbalanced stator currents?",
      "choices": [
        "Mho (admittance) relay; negative-sequence relay",
        "Reactance relay; Buchholz relay",
        "Overcurrent relay; ground relay",
        "Impedance relay; reverse-power relay"
      ],
      "answerIndex": 0,
      "solution": "Distance relay selection by transmission-line length follows a classic REE trio: **Reactance relay** for **short** lines (immune to high arc resistance), **Impedance relay** for **medium** lines, and **Mho (admittance) relay** for **long** lines (inherently directional and tightest on the $R\\text{–}X$ plane so it resists false tripping during synchronizing power swings). Meanwhile, **negative-sequence relays (`IEEE 46`)** protect **generators** from double-frequency rotor-surface heating caused by unbalanced stator phase currents.",
      "calculatorTip": "Length ladder (S-M-L $\\to$ R-I-M): **Short = Reactance**, **Medium = Impedance**, **Long = Mho**!",
      "trap": "Choice B picks **Reactance relay**, which is for **short** lines (it has an infinite horizontal reach along the $R$-axis and easily mis-trips during power swings on long lines!).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-034",
      "number": 34,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Surge Impedance Matching & Tower Height vs Sag",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q20 & Q37",
      "prompt": "An overhead transmission line of surge impedance $600\\;\\Omega$ connects to a cable section with **zero wave reflection** at the junction; what must the cable's surge impedance be? Separately, if a $50\\text{ m}$ span has $1.0\\text{ m}$ sag and the supporting tower height is raised by $20\\%$ (same span, weight, and tension), what is the new sag?",
      "choices": [
        "$300\\;\\Omega$; new sag $= 1.2\\text{ m}$",
        "$600\\;\\Omega$; new sag $= 1.0\\text{ m}$ (unchanged)",
        "$600\\;\\Omega$; new sag $= 1.2\\text{ m}$",
        "$60\\;\\Omega$; new sag $= 1.25\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "The reflection coefficient at a junction between surge impedances $Z_1$ and $Z_2$ is $\\Gamma = \\frac{Z_2 - Z_1}{Z_2 + Z_1}$, which equals zero **only when $Z_2 = Z_1 = 600\\;\\Omega$**. For transmission-line sag $S = \\frac{w L^2}{8T}$, sag depends ONLY on conductor unit weight $w$, span length $L$, and horizontal tension $T$ — **not** on tower height! Raising tower height by $20\\%$ increases ground clearance, leaving the sag **unchanged at $1.0\\text{ m}$**.",
      "calculatorTip": "Check the sag formula $S = wL^2/(8T)$: notice tower height $H$ does not appear anywhere in the equation!",
      "trap": "Choice C ($1.2\\text{ m}$) falls for the distractor of multiplying sag by $1.20$ when tower height rises — tower height changes **ground clearance**, NOT **sag**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-035",
      "number": 35,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Insulator Glazing & Petticoats Function",
      "sourceTag": "Electrical_Power_Systems_Objectives-1.pdf — Q44 & Q45",
      "prompt": "Why are high-voltage **porcelain insulators** coated with a smooth glaze and shaped with umbrella-like **petticoats (sheds)** underneath?",
      "choices": [
        "Glazing increases mechanical tensile strength; petticoats protect the pin from sunlight.",
        "Glazing improves visual appearance; petticoats reduce line capacitance.",
        "Glazing prevents absorption of moisture/gases and helps shed dirt; petticoats keep an underside dry and lengthen the surface leakage (creepage) path.",
        "Glazing lowers breakdown voltage; petticoats reduce conductor sag."
      ],
      "answerIndex": 2,
      "solution": "Porous unglazed ceramic would soak up rainwater and industrial moisture, turning into a leaky conductor. **Glazing** seals the porcelain surface against moisture and gas absorption while making rain wash dust off easily. **Petticoats (rain sheds)** drip rainwater clear and dramatically **increase the creepage (surface leakage) path** from live conductor to grounded pin so wet flashover cannot occur.",
      "calculatorTip": "Remember the two insulator defenses against wet flashover: **Glaze** = waterproof glass skin; **Petticoats/sheds** = longer dry creepage path.",
      "trap": "Glazing does NOT meaningfully raise tensile strength (Choice A) — porcelain's mechanical strength comes from its vitrified body and compression-loaded design.",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-036",
      "number": 36,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "DC Moving-Coil Galvanometer on 60 Hz AC",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — EE-AC Electricity Q1",
      "prompt": "A pure $60\\text{ Hz}$ sinusoidal alternating current is passed directly through a permanent-magnet **moving-coil (D'Arsonval) DC galvanometer**. What will the pointer indicate?",
      "choices": [
        "The RMS value of the AC current",
        "The peak value of the AC current",
        "The half-wave rectified value",
        "Zero (a negligible reading equal to the full-cycle average value)"
      ],
      "answerIndex": 3,
      "solution": "A permanent-magnet moving-coil (PMMC) instrument produces torque proportional to instantaneous current $i(t)$. On $60\\text{ Hz}$ AC, the torque reverses direction $120$ times per second — far too fast for the mechanical pointer to follow — so the pointer responds only to the **full-cycle average value**, which for a pure sine wave is **zero** (at best a tiny quiver around zero).",
      "calculatorTip": "Meter rule: **PMMC (moving-coil)** reads **average (DC)** $\\to$ reads **$0$ on pure AC**; **Moving-iron** and **electrodynamometer** have torque $\\propto i^2 \\to$ read **RMS** on both DC and AC!",
      "trap": "Choice A (RMS value) applies to moving-iron or true-RMS meters, NOT to a plain DC moving-coil galvanometer!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-037",
      "number": 37,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Pole Pitch & Thyrite Lightning Arrester",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — EE-DC Electricity Q12 & Q16",
      "prompt": "In rotating electrical machines, what is **pole pitch**, and how does a **Thyrite (silicon-carbide varistor) surge arrester** protect a high-voltage DC line from lightning?",
      "choices": [
        "Pole pitch is the peripheral stator/armature space allocated to one pole; Thyrite has very high resistance at normal voltage and drops to very low resistance during a high-voltage surge without melting a fusible link.",
        "Pole pitch is the space allocated to two poles; Thyrite melts a sacrificial fuse wire on every lightning strike.",
        "Pole pitch is the angle between brushes; Thyrite maintains constant resistance at all voltages.",
        "Pole pitch is the mica slot liner thickness; Thyrite acts as an open circuit during lightning surges."
      ],
      "answerIndex": 0,
      "solution": "**Pole pitch** is the circumferential distance (or number of slots, $\\text{slots}/P$) around the armature/stator corresponding to **one pole** ($180^\\circ$ electrical). A **Thyrite** (nonlinear resistor) lightning arrester acts like an automatic pressure-relief valve: at normal line voltage its resistance is huge (negligible leakage), during a lightning overvoltage its resistance plunges to divert surge current safely to ground, and once voltage returns to normal it rapidly recovers high resistance — **no fusible link melts**!",
      "calculatorTip": "Pole pitch $= \\frac{\\text{Total Slots}}{P}$ = **1 pole** ($180^\\circ$ electrical). Thyrite/ZnO arresters are **reusable nonlinear resistors**, NOT one-shot melting fuses!",
      "trap": "Choice B confuses pole pitch ($1$ pole) with a pole pair ($2$ poles) and falsely claims Thyrite melts like a fuse!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-038",
      "number": 38,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Squirrel-Cage Induction Motor Power Factor Fact",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — EE-AC Electricity Q4 & Q7",
      "prompt": "Which statement about **squirrel-cage induction motors** and **AC synchronous generators** is **FALSE**?",
      "choices": [
        "Squirrel-cage induction motors have no slip rings, no brushes, and no separate DC field excitation.",
        "Squirrel-cage induction motors are installed specifically to raise (improve) a plant's lagging power factor.",
        "Large steam-turbine AC generators typically use 2-pole cylindrical rotors to match high turbine speeds.",
        "AC synchronous generators use slip rings (not mechanical commutators) to feed DC excitation to the rotating field."
      ],
      "answerIndex": 1,
      "solution": "Induction motors ALWAYS draw lagging magnetizing reactive current from the AC supply to create their air-gap magnetic field — so they **worsen (lower)** a plant's lagging power factor, especially at light load! The rotating machine used to **improve** power factor is an **over-excited synchronous motor** (synchronous condenser), NOT an induction motor.",
      "calculatorTip": "Power-factor rule: **Induction motor = always lagging** (consumes VARs); **Over-excited synchronous motor = leading** (supplies VARs to raise PF!).",
      "trap": "Choice B flips induction motors and synchronous condensers — one of Lindeburg's favorite 'which statement is FALSE' checks!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-039",
      "number": 39,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Single-Phase Capacitor-Start Induction Motor",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — EE-AC Electricity Q5",
      "prompt": "A single-phase induction motor is not inherently self-starting because a single stator winding produces only a pulsating magnetic field. How does a **capacitor-start** motor solve this?",
      "choices": [
        "It connects a capacitor in series with the main running winding permanently to lower starting torque.",
        "It connects a capacitor across the squirrel-cage rotor bars via slip rings.",
        "It connects a capacitor in series with an auxiliary starting winding to shift its current nearly $90^\\circ$ ahead of the main winding, producing a rotating field and high starting torque, then disconnects it via a centrifugal switch near running speed.",
        "It converts the AC supply into pure DC before feeding the stator."
      ],
      "answerIndex": 2,
      "solution": "Placing a starting capacitor in series with the auxiliary winding shifts the auxiliary current so it is nearly **$90^\\circ$ out of phase** with the main-winding current, creating a true **two-phase rotating magnetic field** with strong starting torque (higher than split-phase resistance-start motors!). Once the rotor reaches roughly $75\\text{–}80\\%$ of rated speed, a centrifugal switch disconnects the short-duty electrolytic starting capacitor.",
      "calculatorTip": "Remember: **Capacitor-start** = capacitor in series with **starting (auxiliary)** winding $\\to$ nearly $90^\\circ$ phase split $\\to$ **high** starting torque!",
      "trap": "Lindeburg Q5 tests the false claim that capacitor motors have **lower** starting torque — in reality, capacitor-start motors deliver **much higher** starting torque than comparable split-phase single-phase motors!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-040",
      "number": 40,
      "subtopic": "2026 Alien Terms & Lindeburg",
      "category": "Concept/Twist",
      "twistType": "Reduced-Voltage Starting of Squirrel-Cage Motors",
      "sourceTag": "Lindeburg-LAGI-NAG-PAPAKITA.pdf — EE-AC Electricity Q6",
      "prompt": "Large squirrel-cage induction motors draw heavy inrush current ($5\\text{–}7\\times$ FLA) when started directly across the line. Which action below will **NOT** reduce this excessive starting current?",
      "choices": [
        "Using an autotransformer starter to step down starting line voltage",
        "Using a Wye–Delta starter (starting in Wye at $58\\%$ phase voltage, then switching to Delta)",
        "Inserting a series primary resistor/reactor during starting",
        "Switching to a NEMA Design Class A squirrel-cage motor started directly across the line"
      ],
      "answerIndex": 3,
      "solution": "Autotransformer starters, Wye–Delta starters (which apply $1/\\sqrt{3} \\approx 57.7\\%$ voltage per phase and cut line starting current to $1/3$!), and primary series resistors all actively throttle starting current. By contrast, a **NEMA Design Class A** squirrel-cage motor has **low rotor resistance and low leakage reactance**, giving it **normal-to-HIGH** locked-rotor starting current — it does NOT solve excessive inrush!",
      "calculatorTip": "NEMA motor designs: **Class A** = low rotor $R$, **high** starting current; **Class B** = standard general purpose (normal starting current); **Class C/D** = higher rotor $R$, high starting torque with **lower** starting current.",
      "trap": "Choice B ($58\\%$) is a real reduced-voltage method ($1/\\sqrt{3} = 0.577 \\approx 58\\%$) — don't get fooled into thinking $58\\%$ is a typo!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "2026 Alien Terms & Lindeburg"
      ]
    },
    {
      "id": "tgal-041",
      "number": 41,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Concentric Transformer Winding Placement + Source-Key Erratum Alert",
      "sourceTag": "Concept Drive: EE-Actual-and-Preboard-Objectives-5_watermark.pdf — Q1 (Key Corrected)",
      "prompt": "In a concentric-winding core-type power transformer, which winding is placed **closest to the laminated iron core**, and why?",
      "choices": [
        "The low-voltage (low-tension) winding is placed near the core to minimize the thickness and cost of insulation between the winding and the grounded iron core.",
        "The high-voltage (high-tension) winding is placed near the core to reduce copper losses.",
        "Both high- and low-voltage windings are interleaved randomly with no insulation clearance.",
        "The high-voltage winding is bolted directly to the grounded core without insulation."
      ],
      "answerIndex": 0,
      "solution": "In concentric-winding core-type transformers, the **low-voltage (LV / low-tension) winding** is ALWAYS wound **closest to the grounded steel core**, and the **high-voltage (HV / high-tension) winding** is placed outside over it. That way, only a thin LV insulation barrier is needed next to the core, and a single HV barrier separates LV from HV — instead of needing two heavy HV insulation layers!",
      "calculatorTip": "Physical insulation rule: **Grounded Core $\\to$ LV winding (inside) $\\to$ HV winding (outside)**. Bonus: putting HV on the outside also makes tapping switches much easier to access!",
      "trap": "Source-PDF erratum caught: `EE-Actual-and-Preboard-Objectives-5_watermark.pdf` Q1 accidentally starred 'high tension winding is used near the core' — that is **physically backwards**! Every standard textbook (Chapman, Theraja, Electrical Power Systems Q17) confirms **low-tension winding goes near the core**.",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-042",
      "number": 42,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "ACSR Concentric Layer Strand Formula",
      "sourceTag": "Concept Drive: EE-Actual-and-Preboard-Objectives-5_watermark.pdf — Q17",
      "prompt": "A concentric-lay stranded overhead conductor has $(n - 1)$ hexagonal wire layers wrapped around its single center strand (so $n = 1$ is a single wire, $n = 2$ has $1$ layer around center $= 7$ strands). What is the exact formula for the **total number of strands**?",
      "choices": [
        "$3n^2 + 3n + 1$",
        "$3n^2 - 3n + 1$",
        "$3n^2 - 3n - 1$",
        "$3n^2 + 3n - 1$"
      ],
      "answerIndex": 1,
      "solution": "Each successive concentric layer adds $6, 12, 18, \\dots, 6(n - 1)$ strands around the single center wire: $$N = 1 + 6\\big(1 + 2 + \\cdots + (n - 1)\\big) = 1 + 6\\cdot\\frac{(n - 1)n}{2} = \\mathbf{3n^2 - 3n + 1}$$ Check famous standard cable strand counts: $n = 1 \\to 1$, $n = 2 \\to 7$, $n = 3 \\to 19$, $n = 4 \\to 37$, $n = 5 \\to 61$!",
      "calculatorTip": "Plug $n = 2$ (a 7-strand wire!) into the choices: only Choice B gives $3(4) - 3(2) + 1 = 7$! (Watch the index: if $x = n - 1$ is the number of layers around center, the formula is $3x^2 + 3x + 1$.)",
      "trap": "Choice A ($3n^2 + 3n + 1$) holds when $n$ counts the **outer layers** (excluding center), NOT when there are **$(n - 1)$** layers around center! Always test $n = 1 \\to 1$ strand.",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-043",
      "number": 43,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "DC Armature Dummy Coil Purpose",
      "sourceTag": "Concept Drive: EE-Actual-and-Preboard-Objectives-5_watermark.pdf — Q38",
      "prompt": "In wave-wound DC machine armatures, what is the purpose of inserting a **dummy coil** (an inactive coil placed in leftover slots and left unconnected to the commutator)?",
      "choices": [
        "To eliminate armature reaction distortion",
        "To cancel commutator reactance voltage",
        "To maintain mechanical balance of the rotating armature",
        "To suppress third-harmonic EMF in the output"
      ],
      "answerIndex": 2,
      "solution": "Sometimes a standard pre-slotted armature core has a couple of extra coil sides that do not fit the exact wave-winding symmetry formula $Y_c = \\frac{C \\pm 1}{P/2}$. An electrically dead **dummy coil** (insulated and taped off from the commutator) is packed into those empty slots solely to give the fast-spinning rotor **mechanical weight balance** and prevent vibration.",
      "calculatorTip": "Keyword lock: **Dummy coil = electrically dead, mechanically essential** (mechanical balance only!).",
      "trap": "Choices A and B describe **interpoles** and **compensating windings**, NOT dummy coils — a dummy coil carries **zero current**, so it cannot cancel any magnetic field!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-044",
      "number": 44,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Base-Load vs Peak-Load Plant Economics",
      "sourceTag": "Concept Drive: EE-Actual-and-Preboard-Objectives-5_watermark.pdf — Q11, Q12 & Q34",
      "prompt": "How do **base-load power plants** (such as nuclear or large coal/geothermal units) compare economically with **peak-load power plants** (such as gas-turbine or diesel peaking units)?",
      "choices": [
        "Base-load plants have low capital cost and high operating cost; peak-load plants have high capital cost and low operating cost.",
        "Both base-load and peak-load plants prioritize minimum capital cost over fuel efficiency.",
        "Base-load plants have low capital cost and low operating cost; peak-load plants have high capital cost and high operating cost.",
        "Base-load plants have high capital cost and low operating cost; peak-load plants have low capital cost and high operating cost."
      ],
      "answerIndex": 3,
      "solution": "**Base-load plants** run $24/7$ at high load factor, so it pays to invest in **high capital (fixed) cost** equipment that delivers **low fuel/operating cost** per kWh and high thermal efficiency. **Peak-load plants** run only a few hours a day during demand spikes, so utilities choose **low capital cost**, quick-start machines even though their **operating/fuel cost is high** (efficiency is a secondary consideration).",
      "calculatorTip": "Think of buying a car: **Daily high-mileage commuter** (Base load) $\\to$ expensive hybrid with cheap fuel/km; **Rare weekend rental** (Peak load) $\\to$ low upfront cost, higher fuel cost per km.",
      "trap": "Choice A reverses the two — never put an expensive low-fuel-cost plant on standby for 2 hours a day, and never run an expensive-fuel diesel peaker 24/7!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-045",
      "number": 45,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Open Shunt Field Runaway Speed & IEEE Device 32",
      "sourceTag": "Concept Drive: EE-Actual-and-Preboard-Objectives-5_watermark.pdf — Q32 & Q36",
      "prompt": "What happens if the **shunt field circuit opens accidentally** while a DC shunt motor is running lightly loaded, and what does **IEEE Device Function Number 32** designate?",
      "choices": [
        "The motor accelerates to a dangerously high (runaway) speed; IEEE 32 is a directional power (reverse-power) relay.",
        "The motor immediately coasts to a stop; IEEE 32 is an instantaneous overcurrent relay.",
        "The motor runs smoothly at rated speed; IEEE 32 is a differential protective relay.",
        "The motor reverses direction slowly; IEEE 32 is a distance relay."
      ],
      "answerIndex": 0,
      "solution": "In a DC motor, speed obeys $N \\propto \\frac{V - I_a R_a}{\\Phi}$. If the shunt field opens, main flux $\\Phi$ collapses down to tiny residual magnetism, driving $N \\propto 1/\\Phi$ toward a **dangerously high runaway speed** (potentially bursting the armature!). Separately, **IEEE Device 32** is a **directional power relay** (commonly used as an anti-motoring reverse-power relay on synchronous generators).",
      "calculatorTip": "Lock in both high-yield items: $N \\propto 1/\\Phi$ (loss of field $\\implies$ **runaway speed**), and **IEEE 32 = Directional Power** (while `21 = Distance`, `50/51 = Overcurrent`, `87 = Differential`).",
      "trap": "Students often think 'cut the field wire = turn motor off' (Choice B) — on a DC shunt motor, cutting the field wire while armature voltage stays live causes **catastrophic overspeed**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-046",
      "number": 46,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Ideal Full-Wave Rectifier Theoretical Efficiency",
      "sourceTag": "Concept Drive: EE-Actual-and-Preboard-Objectives-5_watermark.pdf — Q37",
      "prompt": "An ideal single-phase **full-wave rectifier** feeds a purely resistive load with zero diode or transformer losses. What is its maximum theoretical rectification efficiency ($\\eta = P_{\\text{DC}} / P_{\\text{AC}}$)?",
      "choices": [
        "$40.6\\%$",
        "$81.2\\%$ (often rounded to $80\\%$ in board choices)",
        "$90.0\\%$",
        "$100\\%$"
      ],
      "answerIndex": 1,
      "solution": "For a full-wave rectified sine wave of peak $I_m$, the DC average current is $I_{\\text{DC}} = \\frac{2 I_m}{\\pi}$ and the RMS current is $I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}}$. Because load power is $I^2 R$: $$\\eta_{\\max} = \\frac{I_{\\text{DC}}^2 R}{I_{\\text{rms}}^2 R} = \\frac{(2/\\pi)^2}{(1/\\sqrt{2})^2} = \\frac{8}{\\pi^2} \\approx \\mathbf{0.8106 \\approx 81.1\\%}$$ (Half-wave is exactly half of this: $4/\\pi^2 \\approx 40.5\\%$.)",
      "calculatorTip": "Calculate `8 / π^2 = 0.8106` (81.1% full-wave) and `4 / π^2 = 0.4053` (40.5% half-wave). In Telegram/PRC exams with $10\\%$-step choices (`70%, 80%, 90%, 100%`), pick **$80\\%$**!",
      "trap": "Choice D ($100\\%$) assumes 'zero diode loss = $100\\%$ DC efficiency' — false! Even ideal diodes pass AC ripple power into the resistor, capping DC conversion efficiency at $8/\\pi^2 \\approx 81.1\\%$!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-047",
      "number": 47,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Synchronous Machine Damper Bars & Leading PF Armature Reaction",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q2 & Q3",
      "prompt": "During **hunting** of a synchronous machine, when the rotor briefly swings **faster than synchronous speed**, what torque do the damper (amortisseur) bars develop? Also, at **leading power factor**, how does armature flux affect the main rotor flux of an alternator?",
      "choices": [
        "Induction motor torque; opposes (demagnetizes) rotor flux",
        "DC motor torque; does not affect rotor flux",
        "Induction generator (braking) torque; aids (magnetizes) rotor flux",
        "Synchronous motor torque; distorts rotor flux with zero magnetizing effect"
      ],
      "answerIndex": 2,
      "solution": "When the rotor exceeds synchronous speed ($N > N_s$, negative slip), the copper damper bars cut stator flux backwards and act as an **induction generator**, producing a **braking torque** that pulls the rotor back down to $N_s$ (and when $N < N_s$, they act as an induction motor pushing it back up). In an alternator, **leading PF** armature reaction **aids (magnetizes)** the main rotor flux — causing terminal voltage to rise (negative voltage regulation)!",
      "calculatorTip": "Alternator armature reaction rule: **Lagging PF $\\to$ Demagnetizes** (opposes field, voltage drops); **Leading PF $\\to$ Magnetizes** (aids field, voltage rises); **Unity PF $\\to$ Cross-magnetizes** (distorts).",
      "trap": "Choice A reverses leading vs. lagging PF and motor vs. generator damping torque — above $N_s$, an induction cage ALWAYS generates power (brakes)!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-048",
      "number": 48,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Transformer Flux Density V/f Ratio",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q32",
      "prompt": "The applied voltage on a transformer primary is **increased by $50\\%$** while the supply frequency is **reduced by $50\\%$**. How does the **maximum magnetic flux density $B_{\\max}$** in the core change?",
      "choices": [
        "Remains the same",
        "Becomes $1.5$ times the original",
        "Becomes $2.0$ times the original",
        "Becomes $3.0$ times the original"
      ],
      "answerIndex": 3,
      "solution": "From the transformer EMF equation $E = 4.44\\,f N A B_{\\max}$, peak core flux density is directly proportional to the volts-per-hertz ratio: $$B_{\\max} \\propto \\frac{V}{f}$$ Increasing voltage by $50\\%$ gives $V_2 = 1.5\\,V_1$, and cutting frequency by $50\\%$ gives $f_2 = 0.5\\,f_1$, so $$\\frac{B_{\\max,2}}{B_{\\max,1}} = \\frac{1.5}{0.5} = \\mathbf{3.0\\text{ times}}$$ (In practice, $3\\times$ rated flux density would drive the steel core deep into severe magnetic saturation!)",
      "calculatorTip": "Memorize $B_{\\max} \\propto V/f$: type `1.5 / 0.5 = 3`!",
      "trap": "Choice A ('same') mistakes adding $50\\%$ and subtracting $50\\%$ as canceling out — multiplying by $1.5$ and dividing by $0.5$ both push $B_{\\max}$ **upward** to $3\\times$!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-049",
      "number": 49,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Open-Delta (V-V) to Closed-Delta Capacity Gain",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q30",
      "prompt": "When an **open-delta ($V\\text{–}V$)** bank of two identical transformers is upgraded to a full **closed-delta ($\\Delta\\text{–}\\Delta$)** bank by adding a third identical transformer, by what **percentage does the 3-phase kVA capacity increase**?",
      "choices": [
        "$73.2\\%$",
        "$57.7\\%$",
        "$86.6\\%$",
        "$50.0\\%$"
      ],
      "answerIndex": 0,
      "solution": "If each single-phase unit is rated $S$, an open-delta ($V\\text{–}V$) bank delivers $\\sqrt{3}\\,S$, while a closed-delta ($\\Delta\\text{–}\\Delta$) bank delivers $3S$. The fractional increase when upgrading from $V\\text{–}V$ to $\\Delta\\text{–}\\Delta$ is: $$\\frac{3S - \\sqrt{3}\\,S}{\\sqrt{3}\\,S} = \\frac{3}{\\sqrt{3}} - 1 = \\sqrt{3} - 1 \\approx 0.7321 = \\mathbf{73.2\\%}$$ Notice adding just $50\\%$ more hardware ($2 \\to 3$ units) unlocks a $73.2\\%$ jump in usable kVA!",
      "calculatorTip": "Keep all three open-delta percentages crystal clear: $V\\text{–}V / \\Delta\\text{–}\\Delta = 1/\\sqrt{3} = \\mathbf{57.7\\%}$; utilization of 2 units $= \\sqrt{3}/2 = \\mathbf{86.6\\%}$; upgrade gain $V\\text{–}V \\to \\Delta\\text{–}\\Delta = \\sqrt{3} - 1 = \\mathbf{73.2\\%}$!",
      "trap": "Choice B ($57.7\\%$) is the ratio of $V\\text{–}V$ to $\\Delta\\text{–}\\Delta$, Choice C ($86.6\\%$) is the utilization factor of the two transformers, and Choice D ($50\\%$) assumes linear scaling with the number of units!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-050",
      "number": 50,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Two-Wattmeter Reading Ratio 2:1 Power Factor",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q36",
      "prompt": "The power of a balanced three-phase load is measured using the **two-wattmeter method**, and one wattmeter reads **twice as much** as the other ($W_2 : W_1 = 2 : 1$, both positive). What is the **power factor** of the load?",
      "choices": [
        "$0.707$",
        "$0.866$",
        "$0.820$",
        "$0.500$"
      ],
      "answerIndex": 1,
      "solution": "Use the standard two-wattmeter phase-angle formula with $W_2 = 2$ and $W_1 = 1$: $$\\tan\\phi = \\sqrt{3}\\left(\\frac{W_2 - W_1}{W_2 + W_1}\\right) = \\sqrt{3}\\left(\\frac{2 - 1}{2 + 1}\\right) = \\frac{\\sqrt{3}}{3} = \\frac{1}{\\sqrt{3}} \\implies \\phi = 30^\\circ$$ Therefore, the power factor is $$\\text{PF} = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} \\approx \\mathbf{0.866}$$",
      "calculatorTip": "Memorize the 3 two-wattmeter anchor ratios: $W_2 = W_1 \\implies \\text{PF} = \\mathbf{1.0}$; $W_2 = 2W_1 \\implies \\text{PF} = \\mathbf{0.866}$; $W_1 = 0 \\implies \\text{PF} = \\mathbf{0.500}$!",
      "trap": "Don't compute $\\frac{1}{2} = 0.500$ (Choice D) — $\\text{PF} = 0.500$ happens when one wattmeter reads **zero**, NOT half of the other!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-051",
      "number": 51,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Diversity Factor Capacity Savings & Breaker Clearing Time",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q9 & Q37",
      "prompt": "A **diversity factor of $2.0$** across customer groups reduces the required peak generating-station capacity by what percentage? Separately, in a circuit breaker, what is the duration from **fault initiation to final arc extinction** called?",
      "choices": [
        "$33\\%$ saving; operating time",
        "$67\\%$ saving; lag time",
        "$50\\%$ saving; total clearing time",
        "$75\\%$ saving; lead time"
      ],
      "answerIndex": 2,
      "solution": "Diversity factor is $\\text{DF} = \\frac{\\sum \\text{Individual Max Demands}}{\\text{Coincident Group Max Demand}} = 2.0$. That means the plant only needs $\\frac{1}{2} = 50\\%$ of the sum of individual peaks — a **$50\\%$ capacity saving**! In switchgear timing, **total clearing time** = relay pickup time + breaker opening (interrupting) time = full interval from **fault inception until arc extinction**.",
      "calculatorTip": "Capacity fraction needed $= 1/\\text{DF} = 1/2 = 50\\%$, so saving $= 1 - 1/\\text{DF} = 50\\%$. Remember $\\text{DF}$ is ALWAYS $\\ge 1.0$!",
      "trap": "Choice A mixes up diversity saving ($50\\%$) with **operating time** (which only runs up to contact parting, before the arc is actually extinguished!).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-052",
      "number": 52,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Sodium Vapor Lamp Starting Gas & General Diffuse Lighting",
      "sourceTag": "Concept Drive: Objectives-EE.pdf — Q10 & Q32",
      "prompt": "Which inert starting gas fills the inner discharge tube of a **sodium vapor lamp** (giving it its initial reddish-pink glow before sodium vaporizes), and what interior lighting system directs **roughly equal percentages ($40\\text{–}60\\%$)** of light upward and downward?",
      "choices": [
        "Argon; direct lighting",
        "Nitrogen; semi-indirect lighting",
        "Helium; indirect lighting",
        "Neon; general diffuse lighting"
      ],
      "answerIndex": 3,
      "solution": "Solid metallic sodium cannot strike an arc while cold, so a **sodium vapor lamp** contains low-pressure **neon** gas inside its U-shaped discharge tube. At turn-on, neon ignites with a characteristic reddish-orange glow, warming the tube for $10\\text{–}15\\text{ minutes}$ until sodium vaporizes and radiates intense yellow light ($589\\text{ nm}$). In illumination classification, **general diffuse** luminaires emit roughly equal ($40\\text{–}60\\%$) upward and downward flux.",
      "calculatorTip": "Lamp starting-gas pair: **Sodium vapor $\\to$ Neon** (pink startup); **Fluorescent / Mercury vapor $\\to$ Argon**.",
      "trap": "Choice A picks **argon**, which is the starting gas in fluorescent and mercury-vapor tubes, NOT low-pressure sodium vapor lamps!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-053",
      "number": 53,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Isotropic 1-Candela Total Luminous Flux & Carbon NTC",
      "sourceTag": "Concept Drive: Objectives-EE.pdf — Q39 & 770 MCQs P15 — Q99",
      "prompt": "A uniform point source of **$1$ standard candle ($1\\text{ cd}$)** radiates equally in all directions in 3D space. What total luminous flux (in lumens) does it emit, and how does the resistance of a **carbon-filament** lamp change as applied voltage (and temperature) increases?",
      "choices": [
        "$12.57\\text{ lm}$; resistance decreases (negative temperature coefficient)",
        "$6.28\\text{ lm}$; resistance increases (positive temperature coefficient)",
        "$3.14\\text{ lm}$; resistance stays constant",
        "$12.57\\text{ lm}$; resistance increases (positive temperature coefficient)"
      ],
      "answerIndex": 0,
      "solution": "A full sphere subtends $4\\pi$ steradians of solid angle, so a uniform $1\\text{ cd}$ point source emits $$\\Phi = 4\\pi I = 4\\pi(1) \\approx \\mathbf{12.57\\text{ lumens}}$$ Unlike tungsten metal filaments (which have a positive temperature coefficient), **carbon** is a non-metal semiconductor whose resistance **decreases** as temperature rises (negative temperature coefficient, NTC)!",
      "calculatorTip": "Lock in `1 cd isotropic = 4π = 12.566 lm`! And contrast lamp filaments: **Tungsten = PTC** (hot $R \\gg$ cold $R$); **Carbon = NTC** (hot $R <$ cold $R$).",
      "trap": "Choice D nails $12.57\\text{ lm}$ but treats carbon like tungsten metal — remember **carbon, semiconductors, and electrolytes** all have **negative** temperature coefficients!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-054",
      "number": 54,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Series-Connected Lamps Brightness Reversal",
      "sourceTag": "Concept Drive: 11. Electrical Engineering Most Important 770 MCQs.pdf — Q95",
      "prompt": "Two incandescent lamps rated **$100\\text{ W},\\; 230\\text{ V}$** and **$40\\text{ W},\\; 230\\text{ V}$** are wired in **SERIES** across a single $230\\text{ V}$ AC supply. Which lamp glows **brighter**?",
      "choices": [
        "The $100\\text{ W}$ lamp glows brighter because of its higher wattage rating.",
        "The $40\\text{ W}$ lamp glows brighter because it has higher resistance and dissipates more $I^2 R$ power in series.",
        "Both lamps glow with identical brightness since the same current passes through both.",
        "Neither lamp lights because $230\\text{ V}$ is below the sum of their rated voltages."
      ],
      "answerIndex": 1,
      "solution": "Compute each lamp's resistance from $R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$: $R_{100} = \\frac{230^2}{100} = 529\\;\\Omega$ and $R_{40} = \\frac{230^2}{40} = 1{,}322.5\\;\\Omega$ — the **lower-wattage ($40\\text{ W}$) lamp has $2.5\\times$ higher resistance**! In **series**, both carry the exact same current $I$, so power dissipated is $P = I^2 R \\propto R$: the **$40\\text{ W}$ lamp** takes $2.5\\times$ more voltage and power, so it **glows noticeably brighter**!",
      "calculatorTip": "Golden lamp rule: in **parallel** (same $V$, $P = V^2/R$), **higher-wattage** bulb is brighter; in **series** (same $I$, $P = I^2 R$), **lower-wattage** bulb is brighter!",
      "trap": "Choice A is the universal everyday-intuition trap — nameplate wattage ($100\\text{ W}$) only applies at full parallel voltage ($230\\text{ V}$), NOT when two bulbs share the same series current!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-055",
      "number": 55,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Constant-Volume Wire Drawing Resistance Scaling",
      "sourceTag": "Concept Drive: 11. Electrical Engineering Most Important 770 MCQs.pdf — Q104",
      "prompt": "A cylindrical copper wire of resistance $R$ is drawn through a die to **$3$ times its original length** with **no change in volume**. What is the wire's new resistance?",
      "choices": [
        "$\\frac{1}{9}R$",
        "$3R$",
        "$9R$",
        "$6R$"
      ],
      "answerIndex": 2,
      "solution": "Because total copper volume $\\mathcal{V} = A L$ stays constant, tripling the length ($L_2 = 3L_1$) automatically thins the cross-sectional area to one-third ($A_2 = A_1 / 3$). Substitute both changes into $R = \\rho \\frac{L}{A}$: $$R_2 = \\rho \\frac{3L_1}{A_1 / 3} = 3^2 \\left(\\rho\\frac{L_1}{A_1}\\right) = \\mathbf{9R}$$",
      "calculatorTip": "Constant-volume wire-drawing shortcut: stretching length by factor $k$ scales resistance by **$k^2$** (`3^2 = 9`); cutting diameter by factor $k$ scales resistance by **$k^4$**!",
      "trap": "Choice B ($3R$) forgets that stretching a wire **also shrinks its cross-sectional area** — it's NOT like splicing three identical wires end-to-end!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-056",
      "number": 56,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Voltage-Dropping Ballast Resistor Sizing",
      "sourceTag": "Concept Drive: 11. Electrical Engineering Most Important 770 MCQs.pdf — Q14",
      "prompt": "A lamp rated **$200\\text{ W},\\; 100\\text{ V}$** must be operated safely at its rated current from a **$250\\text{ V}$** DC supply. What value of **series dropping resistor** must be connected with the lamp?",
      "choices": [
        "$125\\;\\Omega$",
        "$50\\;\\Omega$",
        "$25\\;\\Omega$",
        "$75\\;\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "First find the lamp's rated current: $I = \\frac{P}{V_{\\text{lamp}}} = \\frac{200\\text{ W}}{100\\text{ V}} = 2.0\\text{ A}$. The series resistor must absorb the excess voltage $V_R = 250 - 100 = 150\\text{ V}$ while carrying that exact $2.0\\text{ A}$ current: $$R_{\\text{series}} = \\frac{V_R}{I} = \\frac{150\\text{ V}}{2.0\\text{ A}} = \\mathbf{75\\;\\Omega}$$",
      "calculatorTip": "Two steps: `I = 200/100 = 2 A`, then `R = (250 - 100)/2 = 75 Ω`.",
      "trap": "Choice A ($125\\;\\Omega$) divides the entire supply voltage $250\\text{ V}$ by $2\\text{ A}$ (which is total resistance $R_{\\text{lamp}} + R_{\\text{series}} = 50 + 75 = 125\\;\\Omega$), forgetting to subtract the lamp's own $50\\;\\Omega$ resistance!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-057",
      "number": 57,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "3-Capacitor Topology & Plate-Thickness Independence",
      "sourceTag": "Concept Drive: 11. Electrical Engineering Most Important 770 MCQs.pdf — Q161 & Q162",
      "prompt": "You have **three identical capacitors**, each of capacitance $C$. How must you connect them to obtain an equivalent capacitance of **$\\frac{2}{3}C$**, and which physical dimension does **NOT** affect a parallel-plate capacitor's capacitance?",
      "choices": [
        "Two in parallel, with the third in series with that pair; plate thickness does not affect capacitance.",
        "Two in series, with the third in parallel across that pair; plate separation does not affect capacitance.",
        "All three in series; plate area does not affect capacitance.",
        "All three in parallel; dielectric permittivity does not affect capacitance."
      ],
      "answerIndex": 0,
      "solution": "Combining two capacitors in **parallel** gives $C_{12} = C + C = 2C$. Putting the third capacitor $C$ in **series** with $2C$ yields $$C_{\\text{eq}} = \\frac{(2C)(C)}{2C + C} = \\frac{2C^2}{3C} = \\mathbf{\\frac{2}{3}C}$$ (By contrast, two in series + one in parallel gives $\\frac{1}{2}C + C = \\frac{3}{2}C$.) From $C = \\frac{\\varepsilon A}{d}$, capacitance depends on dielectric $\\varepsilon$, plate area $A$, and separation $d$ — **never on metal plate thickness**!",
      "calculatorTip": "All 4 distinct combinations of three equal capacitors $C$: all series $= C/3$, 2-parallel-1-series $= \\mathbf{2C/3}$, 2-series-1-parallel $= 3C/2$, all parallel $= 3C$.",
      "trap": "Remember capacitors add **opposite** to resistors: parallel adds ($2C$) and series takes product-over-sum ($2C/3$)! Choice B gives $\\frac{3}{2}C$, not $\\frac{2}{3}C$.",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-058",
      "number": 58,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "Schering Bridge, Manganin & Equalizer Bar Trio",
      "sourceTag": "Concept Drive: A-Thousands-Terms-EE.pdf — Q1, Q46 & Q76",
      "prompt": "Match three classic electrical engineering concepts: (1) Which AC bridge measures **capacitance and dielectric loss ($\\tan\\delta$)**? (2) Which alloy has **nearly zero temperature coefficient** for precision shunts/resistors? (3) What makes parallel operation of **two over-compounded DC generators** stable?",
      "choices": [
        "(1) Maxwell–Wien bridge; (2) Copper; (3) Interpoles",
        "(1) Schering bridge; (2) Manganin; (3) Equalizer bar",
        "(1) Anderson bridge; (2) Carbon; (3) Dummy coil",
        "(1) Hay bridge; (2) Nichrome; (3) Conservator tank"
      ],
      "answerIndex": 1,
      "solution": "Each of these three is a perennial REE terms favorite: **(1) Schering bridge** accurately measures high-voltage cable capacitance and dielectric dissipation factor ($\\tan\\delta$); **(2) Manganin** (copper–manganese–nickel alloy) has a near-zero temperature coefficient of resistance so precision instrument resistors stay stable as they warm; **(3) Equalizer bar** connects the series-field junctions of parallel over-compounded DC generators to prevent runaway load hogging and make parallel operation **stable**.",
      "calculatorTip": "AC bridge quick map: **Maxwell/Hay/Anderson $\\to$ Inductance ($L$)**; **Schering/De Sauty $\\to$ Capacitance ($C$)**; **Wien $\\to$ Frequency ($f$)**!",
      "trap": "Choice A picks **Maxwell–Wien** (used for medium-$Q$ **inductance**, NOT high-voltage dielectric loss!) and copper (large positive tempco $\\approx 0.0039/^\\circ\\text{C}$).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-059",
      "number": 59,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB Character Encoding & Memory Copy-on-Write",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q5, Q7 & Q19",
      "prompt": "In MATLAB, characters are stored numerically in memory using their **______** code values, and which statement correctly prints the literal text `Question 2` in the Command Window?",
      "choices": [
        "Hexadecimal; `disp(Question 2)`",
        "Binary-coded decimal; `display('Question 2')`",
        "ASCII; `disp('Question 2')`",
        "Octal; `Question 2`"
      ],
      "answerIndex": 2,
      "solution": "MATLAB stores standard single-byte character arrays using their **ASCII** numeric codes (e.g., `'A'` $= 65$, `'a'` $= 97$), and to print plain text without variable-name clutter you pass a quoted string literal into **`disp('Question 2')`**. (As an internal memory optimization, MATLAB also uses **delayed copy / copy-on-write** when passing large matrices into functions so RAM is not duplicated unless modified.)",
      "calculatorTip": "Always wrap literal text inside single quotes `'...'` when calling **`disp('...')`** — omitting quotes causes MATLAB to look for an undefined variable!",
      "trap": "Choice A (`disp(Question 2)`) fails with a syntax error because unquoted words are parsed as variable names, NOT strings!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-060",
      "number": 60,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB Comment Prefix & Echo Command",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q2 & P5 Q3",
      "prompt": "Which character starts a **single-line comment** in a MATLAB `.m` file, and which command makes MATLAB display each line (including comments) of a script as it executes?",
      "choices": [
        "`//` for comments; `show %` to display script lines",
        "`#` for comments; `comment on` to display script lines",
        "`;` for comments; `disp on` to display script lines",
        "`%` for comments; `echo on` to display script lines"
      ],
      "answerIndex": 3,
      "solution": "MATLAB uses the percent sign **`%`** to begin comments (unlike C/Java `//` or Python `#`; a semicolon `;` at the end of a line suppresses command-window output instead). Running **`echo on`** displays script commands and comments in the Command Window as the `.m` file runs.",
      "calculatorTip": "Compare comment symbols across languages: **C/C++/JS = `//`**, **Python = `#`**, **MATLAB = `%`**!",
      "trap": "Choice C confuses `;` (output suppression at the **end** of a MATLAB statement) with `%` (comments).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-061",
      "number": 61,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB isnumeric Return Value & help vs lookfor",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q14 & P6 Q5",
      "prompt": "In MATLAB, what value is assigned to `ans` when you execute `isnumeric(32)`, and which documentation command searches **all function help summaries by keyword** (even when you don't know the exact function name)?",
      "choices": [
        "`1` (logical true); `lookfor`",
        "`0` (logical false); `help`",
        "`32`; `doc`",
        "`'yes'`; `which`"
      ],
      "answerIndex": 0,
      "solution": "Boolean test functions in MATLAB like `isnumeric`, `isnan`, and `ischar` return a logical **`1`** for true and **`0`** for false, so `isnumeric(32)` returns **`1`**. When searching documentation, `help` requires the exact function or toolbox name, whereas **`lookfor`** scans the first comment line (H1 line) of every `.m` file on the path for a matching **keyword**!",
      "calculatorTip": "Remember: MATLAB logical outputs print as **`1` (true)** or **`0` (false)**, and **`lookfor`** = keyword search when you forgot the exact function name!",
      "trap": "Choice C (`32`) assumes `isnumeric` echoes its input argument instead of returning a logical `1`/`0` flag.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-062",
      "number": 62,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB 1-Based Indexing vs C/Python 0-Based",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q11",
      "prompt": "In MATLAB, how do you access the **first element** of a non-empty vector named `v`?",
      "choices": [
        "`v(0)`",
        "`v(1)`",
        "`v[0]`",
        "`v(:, 0)`"
      ],
      "answerIndex": 1,
      "solution": "Unlike C, Java, and Python (which start array indices at `0` using square brackets `[]`), **MATLAB** uses **1-based indexing with round parentheses `()`** — matching standard linear-algebra matrix notation $v_1, v_2, \\dots, v_n$! Thus the very first element is **`v(1)`**, and typing `v(0)` throws an index error.",
      "calculatorTip": "MATLAB = **MAT**rix **LAB**oratory: indices start at **`1`** just like matrix entries $a_{11}$ in math class, and use **`()`** parentheses!",
      "trap": "Choice A (`v(0)`) is the #1 bug for programmers crossing over from C/C++/Python into MATLAB!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-063",
      "number": 63,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "MATLAB size() Output Order (Rows First, Columns Second)",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q13",
      "prompt": "Suppose you enter `M = [1 2 3 4; 11 24 92 100; 345 65 90 1]` in MATLAB and then execute `[a, b] = size(M)`. What values are assigned to `a` and `b`?",
      "choices": [
        "`a = 4`, `b = 3`",
        "`a = 12`, `b = 1`",
        "`a = 3`, `b = 4`",
        "`a = 1`, `b = 12`"
      ],
      "answerIndex": 2,
      "solution": "Semicolons `;` start new **rows** in MATLAB matrix literals, so `M` has **$3$ rows** and **$4$ columns** (a $3 \\times 4$ matrix). Calling `[a, b] = size(M)` returns `[numRows, numCols]`, giving **`a = 3`** and **`b = 4`**.",
      "calculatorTip": "Standard math order applies everywhere in MATLAB: **Rows $\\times$ Columns** (`R` before `C`, like `RC` circuit)!",
      "trap": "Choice A (`4, 3`) swaps columns and rows, while Choice B (`12`) is `numel(M)` (total element count).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-064",
      "number": 64,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB sprintf vs fprintf vs disp",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q15 & Q17",
      "prompt": "In MATLAB, you want to build a **formatted string** and **save it into a variable in memory without printing it** to the Command Window. Which function should you use, and what does the escape sequence `\\n` do inside format strings?",
      "choices": [
        "`fprintf`; `\\n` inserts a horizontal tab",
        "`disp`; `\\n` inserts a blank space",
        "`echo`; `\\n` deletes the current comment",
        "`sprintf`; `\\n` inserts a newline (line break)"
      ],
      "answerIndex": 3,
      "solution": "**`sprintf`** ('string' print formatted) formats numbers and text into a **character string stored in a variable** without displaying it directly (when terminated with `;`), whereas `fprintf` writes formatted output to the Command Window or a file. Inside either format string, **`\\n`** inserts a **newline** (line break), while `\\t` inserts a tab and `%g` selects compact default numeric formatting.",
      "calculatorTip": "Prefix mnemonic: **`s`printf = store in `s`tring**; **`f`printf = print to `f`ile/screen**; **`\\n` = `n`ewline**!",
      "trap": "Choice A (`fprintf`) prints directly to the screen or an open file handle instead of returning a saved string in memory.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-065",
      "number": 65,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB Loop Control — continue vs break",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q9",
      "prompt": "Inside a MATLAB `for` or `while` loop, which keyword immediately **skips the remaining statements of the current pass** and jumps straight to the **next iteration** of the loop?",
      "choices": [
        "`continue`",
        "`break`",
        "`goto`",
        "`return`"
      ],
      "answerIndex": 0,
      "solution": "**`continue`** abandons only the rest of the **current** loop body and immediately advances to the next iteration of that enclosing `for` or `while` loop. By contrast, **`break`** terminates and exits the entire loop early, and `return` exits the whole function.",
      "calculatorTip": "Contrast cleanly: **`continue`** = skip this turn, keep looping; **`break`** = smash out of the loop completely!",
      "trap": "Choice B (`break`) ends the loop altogether instead of moving to the next iteration!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-066",
      "number": 66,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB Built-In Predefined Constants",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q3 & Esas 4th refresher Q50",
      "prompt": "Which of the following is **NOT** a built-in predefined constant/variable in MATLAB?",
      "choices": [
        "`pi`",
        "`gravity`",
        "`inf`",
        "`i`"
      ],
      "answerIndex": 1,
      "solution": "MATLAB predefines mathematical constants such as **`pi`** ($\\approx 3.14159$), **`inf`** ($\\infty$), **`NaN`** (Not-a-Number), **`eps`** (machine epsilon), and **`i` / `j`** (imaginary unit $\\sqrt{-1}$). Physical constants like **`gravity`** ($9.81\\text{ m/s}^2$) are **NOT** predefined — you must define `g = 9.81` yourself!",
      "calculatorTip": "Remember MATLAB is a pure math engine: built-in constants are mathematical (`pi, inf, NaN, eps, i, j`), NOT physical constants like `gravity` or `c`!",
      "trap": "Don't pick `i` (Choice D) — both `i` and `j` are built-in imaginary units in MATLAB (which is why careful engineers avoid naming loop counters `i` when working with complex phasors!).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-067",
      "number": 67,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB Figure Window Cleanup & Equality Operator",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q12 & P7 Q7",
      "prompt": "Which MATLAB command **closes all open plot/figure windows**, and which operator tests **element-by-element equality** between two values?",
      "choices": [
        "`delete graphs`; `=`",
        "`close graphs`; `!=`",
        "`close all`; `==`",
        "`end all`; `~=`"
      ],
      "answerIndex": 2,
      "solution": "Calling **`close all`** shuts down every open figure window created by `plot`, `stem`, or `surf`. For comparing whether two values are equal, MATLAB uses double equals **`==`** (while single `=` is assignment, and `~=` — NOT `!=` — tests 'not equal'!).",
      "calculatorTip": "MATLAB relational quirks: equal is **`==`**, not-equal is **`~=`** (tilde-equals, NOT `!=`!), and closing plots is **`close all`**.",
      "trap": "Choice A uses single `=` (which overwrites a variable instead of comparing!) and Choice D uses `~=` (not-equal).",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-068",
      "number": 68,
      "subtopic": "Concept Drive Highlights",
      "category": "Concept/Twist",
      "twistType": "MATLAB String Conversion & Horizontal Concatenation",
      "sourceTag": "Concept Drive: MATLAB-objectives.pdf — Q21, Q23 & Q24",
      "prompt": "In MATLAB, what does `num2str` do, and what is the exact output of `['cat' 'dog']` (joining strings with square brackets)?",
      "choices": [
        "Converts a string to a number; outputs `'cat dog'` with a space",
        "Concatenates two vectors; outputs `'cat&dog'`",
        "Converts a number to binary; outputs `'CatDog'`",
        "Converts a number to a character string; outputs `'catdog'` with no automatic space"
      ],
      "answerIndex": 3,
      "solution": "**`num2str`** ('number to string') converts numeric values into text characters so they can be concatenated into labels or titles. Wrapping character arrays inside square brackets **`['cat' 'dog']`** performs **horizontal string concatenation** directly end-to-end without inserting any automatic space, producing **`'catdog'`**!",
      "calculatorTip": "Read the function name literally: `num` **2** `str` = number to string (inverse is `str2num` or `str2double`). And `['a' 'b']` glues `'ab'` tightly unless you explicitly add `' '`!",
      "trap": "Choice A assumes spaces between `'cat'` and `'dog'` inside brackets put a space into the output — in MATLAB, spaces inside `[...]` only separate array entries, so `'cat'` and `'dog'` fuse directly into `'catdog'`!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-069",
      "number": 69,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Harmonic Mean of a Fraction and Integer",
      "sourceTag": "Concept Drive: Guidebook in Mathematics by Jumawa & Paala — Q1",
      "prompt": "Find the exact **harmonic mean** between the two numbers $\\frac{3}{8}$ and $4$.",
      "choices": [
        "$\\frac{24}{35}$",
        "$\\frac{35}{24}$",
        "$\\frac{35}{34}$",
        "$\\frac{42}{35}$"
      ],
      "answerIndex": 0,
      "solution": "The harmonic mean of two numbers $a$ and $b$ is the reciprocal of the average of their reciprocals, which simplifies to $\\text{HM} = \\frac{2ab}{a + b}$: $$\\text{HM} = \\frac{2\\left(\\frac{3}{8}\\right)(4)}{\\frac{3}{8} + 4} = \\frac{3}{\\frac{3 + 32}{8}} = \\frac{3}{\\frac{35}{8}} = \\mathbf{\\frac{24}{35}}$$",
      "calculatorTip": "Type `2 / (8/3 + 1/4)` in fraction mode — returns exact `24/35` ($\\approx 0.686$, safely between $0.375$ and $4$!).",
      "trap": "Choice B ($\\frac{35}{24}$) forgets the final reciprocal flip! Check quickly: $\\frac{35}{24} = 1.46$, whereas the harmonic mean is always weighted close to the smaller number ($\\frac{3}{8} = 0.375$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-070",
      "number": 70,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Equal-Time Upstream vs Downstream Stream Speed",
      "sourceTag": "Concept Drive: Guidebook in Mathematics by Jumawa & Paala — Q6",
      "prompt": "A ship whose speed in still water is $25\\text{ mph}$ travels $4.2\\text{ miles}$ upstream in the **exact same time** it takes to travel $5.8\\text{ miles}$ downstream. Find the speed of the river current.",
      "choices": [
        "$6\\text{ mph}$",
        "$4\\text{ mph}$",
        "$8\\text{ mph}$",
        "$10\\text{ mph}$"
      ],
      "answerIndex": 1,
      "solution": "Let $c$ be the stream speed. Equating travel times $t = \\frac{d}{v}$ upstream ($25 - c$) and downstream ($25 + c$): $$\\frac{4.2}{25 - c} = \\frac{5.8}{25 + c} \\implies 4.2(25 + c) = 5.8(25 - c)$$ $$105 + 4.2c = 145 - 5.8c \\implies 10c = 40 \\implies c = \\mathbf{4\\text{ mph}}$$ Quick check: $\\frac{4.2}{21} = 0.20\\text{ hr}$ and $\\frac{5.8}{29} = 0.20\\text{ hr}$!",
      "calculatorTip": "Equal-time current shortcut: $c = v_{\\text{boat}}\\cdot\\frac{d_{\\text{down}} - d_{\\text{up}}}{d_{\\text{down}} + d_{\\text{up}}} = 25\\cdot\\frac{5.8 - 4.2}{5.8 + 4.2} = 25\\cdot\\frac{1.6}{10} = 4\\text{ mph}$!",
      "trap": "Watch the signs when cross-multiplying: moving $-5.8c$ to the left adds $4.2c + 5.8c = 10c$, NOT $5.8c - 4.2c = 1.6c$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-071",
      "number": 71,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Two-Stage Work Rate With Relative Speed",
      "sourceTag": "Concept Drive: Guidebook in Mathematics by Jumawa & Paala — Q7",
      "prompt": "Jose works **$3$ times as fast** as Bong. On a job, Jose and Bong work together for $4\\text{ hours}$, after which Bong leaves and Jose finishes the remaining work alone in $2\\text{ hours}$. How many hours would it take **Bong alone** to do the entire job?",
      "choices": [
        "$18\\text{ hours}$",
        "$16\\text{ hours}$",
        "$22\\text{ hours}$",
        "$31\\text{ hours}$"
      ],
      "answerIndex": 2,
      "solution": "Let Bong's work rate be $r$ (jobs/hour), so Jose's rate is $3r$. During the $4\\text{ hours}$ together their combined rate is $3r + r = 4r$, completing $4(4r) = 16r$ of the job. In the last $2\\text{ hours}$ alone, Jose completes $2(3r) = 6r$. Setting total work equal to $1$ full job: $$16r + 6r = 1 \\implies 22r = 1 \\implies t_{\\text{Bong}} = \\frac{1}{r} = \\mathbf{22\\text{ hours}}$$",
      "calculatorTip": "Count everything in 'Bong-hours': Jose worked $6\\text{ hr} \\times 3 = 18$ Bong-hours, plus Bong's own $4$ Bong-hours $= 22$ Bong-hours total!",
      "trap": "Choice A ($18\\text{ hr}$) counts only Jose's equivalent contribution ($6 \\times 3 = 18$) and forgets Bong's own $4\\text{ hours}$ of work!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-072",
      "number": 72,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Cubic Factoring 0/0 Indeterminate Limit",
      "sourceTag": "Concept Drive: Engineering Mathematics by Besavilla Vol 1 — Q5",
      "prompt": "Evaluate the limit $$\\lim_{x \\to 2} \\frac{x^3 - 2x^2 - x + 2}{x^2 - 4}$$",
      "choices": [
        "$\\infty$",
        "$\\frac{2}{5}$",
        "$\\frac{4}{7}$",
        "$\\frac{3}{4}$"
      ],
      "answerIndex": 3,
      "solution": "Plugging $x = 2$ yields $\\frac{8 - 8 - 2 + 2}{4 - 4} = \\frac{0}{0}$. Factor the numerator by grouping: $x^2(x - 2) - 1(x - 2) = (x - 2)(x^2 - 1)$, and factor the denominator as $(x - 2)(x + 2)$. Cancel the common $(x - 2)$ factor and substitute $x = 2$: $$\\lim_{x \\to 2} \\frac{x^2 - 1}{x + 2} = \\frac{2^2 - 1}{2 + 2} = \\mathbf{\\frac{3}{4}}$$ (L'Hôpital check: $\\frac{3(4) - 4(2) - 1}{2(2)} = \\frac{3}{4}$.)",
      "calculatorTip": "L'Hôpital's rule takes 2 seconds: differentiate top (`3x^2 - 4x - 1`) and bottom (`2x`) and plug $x = 2$: `(12 - 8 - 1) / 4 = 3/4`!",
      "trap": "Seeing $x^2 - 4 = 0$ in the denominator tricks hurried readers into picking $\\infty$ (Choice A) without checking that the numerator ALSO vanishes at $x = 2$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-073",
      "number": 73,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Difference of Cubes 0/0 Limit",
      "sourceTag": "Concept Drive: Engineering Mathematics by Besavilla Vol 1 — Q9",
      "prompt": "Evaluate the limit $$\\lim_{x \\to 2} \\frac{x - 2}{x^3 - 8}$$",
      "choices": [
        "$\\frac{1}{12}$",
        "$\\infty$",
        "$0$",
        "$\\frac{2}{3}$"
      ],
      "answerIndex": 0,
      "solution": "At $x = 2$ this is $\\frac{0}{0}$. Factor the difference of cubes $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ and cancel $(x - 2)$: $$\\lim_{x \\to 2} \\frac{1}{x^2 + 2x + 4} = \\frac{1}{4 + 4 + 4} = \\mathbf{\\frac{1}{12}}$$ (Or by L'Hôpital's rule: $\\frac{1}{3x^2}\\Big|_{x=2} = \\frac{1}{3(4)} = \\frac{1}{12}$.)",
      "calculatorTip": "Recall the derivative of $x^n$ at $x = a$ is $n a^{n-1}$, so $\\lim_{x \\to a}\\frac{x - a}{x^n - a^n} = \\frac{1}{n a^{n-1}} = \\frac{1}{3(2^2)} = \\frac{1}{12}$!",
      "trap": "Don't guess $0$ (Choice C) or $\\infty$ (Choice B) on $\\frac{0}{0}$ forms — plug $x = 2.0001$ on your calculator to see `0.08333 = 1/12` immediately!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-074",
      "number": 74,
      "subtopic": "Concept Drive Highlights",
      "category": "Computation",
      "twistType": "Trig Limit Sign Check + Source-Book Sign Typo Alert",
      "sourceTag": "Concept Drive: Engineering Mathematics by Besavilla Vol 1 — Q11 (Sign Verified)",
      "prompt": "Evaluate the exact trigonometric limit $$\\lim_{x \\to 0} \\frac{1 - \\sec^2 x}{\\cos x - 1}$$",
      "choices": [
        "$-2$",
        "$+2$",
        "$0$",
        "$+1$"
      ],
      "answerIndex": 1,
      "solution": "Use the Pythagorean identity $1 - \\sec^2 x = -\\tan^2 x = -\\frac{\\sin^2 x}{\\cos^2 x}$ and $\\sin^2 x = 1 - \\cos^2 x = (1 - \\cos x)(1 + \\cos x)$: $$\\frac{1 - \\sec^2 x}{\\cos x - 1} = \\frac{-(1 - \\cos x)(1 + \\cos x)}{\\cos^2 x \\cdot (\\cos x - 1)} = \\frac{1 + \\cos x}{\\cos^2 x}$$ Notice the two minus signs **cancel** because $-(1 - \\cos x) = (\\cos x - 1)$! Taking $x \\to 0$ ($\\cos 0 = 1$) gives: $$\\frac{1 + 1}{1^2} = \\mathbf{+2}$$",
      "calculatorTip": "Verify instantly in RADIAN mode at $x = 0.01$: `(1 - 1/cos(0.01)^2) / (cos(0.01) - 1) = +2.00015` — unmistakably **positive $+2$**!",
      "trap": "Source-PDF erratum caught by Python: `Besavilla Vol 1 Q11` prints choices `{-2, ∞, 0, 1}` (dropping the positive sign on $+2$ because both numerator $1 - \\sec^2 x < 0$ and denominator $\\cos x - 1 < 0$ are **negative** near $x = 0$, so their ratio MUST be **positive $+2$**!).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Concept Drive Highlights"
      ]
    },
    {
      "id": "tgal-075",
      "number": 75,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC Adequacy Clause + Source-Key Erratum Alert",
      "sourceTag": "PEC-2017.pdf P1 (Sec. 1.0.1.1) & Concept Drive 3-Objectives-3-answers Q22",
      "prompt": "According to **PEC 2017 Part 1 Section 1.0.1.1 (Adequacy)**, strict compliance with the Philippine Electrical Code and proper maintenance guarantees an installation that is: (I) essentially **free from hazard**; (II) necessarily **adequate for good electrical service and future expansion**; (III) necessarily **energy-efficient**.",
      "choices": [
        "I, II, and III",
        "I and II only",
        "I only (essentially free from hazard, but NOT necessarily efficient, convenient, or adequate for future expansion)",
        "II and III only"
      ],
      "answerIndex": 2,
      "solution": "PEC 2017 Part 1 Page 1 explicitly states verbatim: 'Compliance therewith and proper maintenance will result in an installation that is **essentially free from hazard**, but **not necessarily efficient, convenient, or adequate for good service or future expansion** of electrical use.' The PEC is strictly a **minimum electrical safety and fire-prevention standard**, NOT an energy-efficiency or convenience handbook!",
      "calculatorTip": "Lock in the verbatim PEC 1.0.1.1 rule: **PEC = Safety / Free from Hazard ONLY** (NOT efficiency, NOT convenience, NOT guaranteed future expansion!).",
      "trap": "Source-PDF erratum caught directly against official `PEC-2017.pdf` Page 1: `3-Objectives-3-answers.pdf` Q22 wrongly keyed `I, II and III`! The official PEC text explicitly contradicts II and III.",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-076",
      "number": 76,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Three-Level Interpretation Ladder",
      "sourceTag": "PEC-2017-EDITION-HIGHLIGHTS-AND-IMPACTS-1.pdf — P22 & P23 (Engr. Jaime V. Mendoza)",
      "prompt": "Under **PEC 2017 Section 1.0.1.6 (Interpretation)**, if conflicting interpretations of a Code provision arise and remain unresolved even after review by the PEC Part 1 Committee, which body renders the **final binding decision**?",
      "choices": [
        "Office of the Building Official (OBO)",
        "Department of Energy (DOE)",
        "Energy Regulatory Commission (ERC)",
        "Board of Electrical Engineering (PRC–BEE)"
      ],
      "answerIndex": 3,
      "solution": "PEC 2017 Section 1.0.1.6 establishes a clear **three-level interpretation ladder**: (1) initial interpretation is by **Licensed Electrical Practitioners**; (2) conflicting interpretations are referred to the **PEC Part 1 Committee**; and (3) if disagreement persists, the **Board of Electrical Engineering (BEE)** renders the **final decision**.",
      "calculatorTip": "3-step ladder: **Licensed Practitioner $\\to$ PEC Part 1 Committee $\\to$ Board of Electrical Engineering (final authority)**! (Meanwhile, the **Office of the Building Official (OBO)** handles local field **enforcement** and electrical permits.)",
      "trap": "Choice A (OBO) enforces the Code locally and issues permits, but it is NOT the final national interpreter of controversial PEC clauses — that authority belongs solely to the **Board of Electrical Engineering**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-077",
      "number": 77,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Article 1.3(F) New Mandatory Design Analysis",
      "sourceTag": "PEC-2017-EDITION-HIGHLIGHTS-AND-IMPACTS-1.pdf — P27–P30 (Engr. Jaime V. Mendoza)",
      "prompt": "Compared with PEC 2009, which **two brand-new mandatory engineering analyses** were added to **PEC 2017 Article 1.3(F) (Design Analysis)** for electrical plans and specifications (required for OBO approval)?",
      "choices": [
        "Protection coordination of overcurrent devices, and Arc-Flash Hazard Analysis (for non-dwelling places to determine required PPE)",
        "Illumination foot-candle calculations, and residential appliance warranty lists",
        "Power-factor penalty forecasts, and utility tariff rate comparisons",
        "Structural wind-load calculations, and architectural floor-finish schedules"
      ],
      "answerIndex": 0,
      "solution": "PEC 2017 Article 1.3(F) expanded the mandatory Design Analysis beyond branch/feeder sizing, voltage drop, and short-circuit interrupting-capacity calculations by adding items (5) **Protection coordination of overcurrent protective devices** and (6) **Arc-Flash Hazard Analysis** to determine the required personal protective equipment (PPE) in other-than-dwelling establishments.",
      "calculatorTip": "Remember the **2 major 2017 Design Analysis additions** highlighted by BEE Member Engr. Mendoza: **(5) Protection Coordination** + **(6) Arc-Flash Hazard Analysis (non-dwelling PPE)**!",
      "trap": "Single-family dwellings are exempt from the Arc-Flash Hazard Analysis requirement, and OBO will reject commercial/industrial electrical plans lacking Technical Design Analysis!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-078",
      "number": 78,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Available Fault Current Field Marking",
      "sourceTag": "PEC-2017-EDITION-HIGHLIGHTS-AND-IMPACTS-1.pdf — P40",
      "prompt": "Under **PEC 2017 (NEC 110.24 — Available Fault Current)**, what durable field marking must be legibly placed on **service equipment in other-than-dwelling units**?",
      "choices": [
        "The electric utility's monthly kWh tariff rate and meter serial number",
        "The maximum available fault current at the service AND the date the fault-current calculation was performed",
        "Only the building architect's license number and date of construction",
        "The average daily power factor and transformer oil temperature"
      ],
      "answerIndex": 1,
      "solution": "NEC 110.24 / PEC 2017 requires service equipment in non-dwelling facilities to be durably field-marked with the **maximum available fault current** and the **date the fault-current calculation was performed** — and updated whenever system modifications alter available fault current — so inspectors and electricians can instantly verify that breaker interrupting ratings (AIC) are safe!",
      "calculatorTip": "Two things on the durable service-equipment fault label: **(1) Max Available Fault Current** + **(2) Date of Calculation** (non-dwellings only!).",
      "trap": "Forgetting that the **date of calculation** is mandatory alongside the fault-current amps is a favorite PEC 2017 detail check!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-079",
      "number": 79,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Code Lineage & New Modern Articles",
      "sourceTag": "PEC-2017-EDITION-HIGHLIGHTS-AND-IMPACTS-1.pdf — P6, P8 & P43",
      "prompt": "Which US National Electrical Code edition is **PEC Part 1 (2017 Edition)** based upon, and which set lists **newly added modern articles** introduced with the 2017 edition?",
      "choices": [
        "Based on NEC 2005; added only residential knob-and-tube wiring articles",
        "Based on NEC 2011; deleted grounding and bonding rules",
        "Based on NEC 2017 (NFPA 70); added Articles for Large-Scale PV (6.91), Energy Storage Systems (7.6), Stand-Alone Systems (7.10), and DC Microgrids (7.12)",
        "Based on IEC 60038 only; added no new renewable-energy articles"
      ],
      "answerIndex": 2,
      "solution": "While PEC 2009 was based on NEC 2005, **PEC Part 1 (2017 Edition)** is based on **NEC 2017 (NFPA 70)** (which is revised every 3 years). Among the five brand-new 2017 articles highlighted by the Board of EE are **Article 4.25** (Fixed Industrial Process Heating), **Article 6.91** (Large-Scale PV Electric Power Production), **Article 7.6** (Energy Storage Systems), **Article 7.10** (Stand-Alone Systems), and **Article 7.12** (DC Microgrids).",
      "calculatorTip": "Code edition link: **PEC 2009 $\\leftarrow$ NEC 2005**; **PEC 2017 $\\leftarrow$ NEC 2017 (NFPA 70)** (every 3-year NEC cycle). And 2017 brought **PV, ESS, Stand-Alone, and DC Microgrids**!",
      "trap": "Choice A mixes up PEC 2017 with the older PEC 2009 edition (which was derived from NEC 2005).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-080",
      "number": 80,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC 2017 Bonding Purpose & Expanded Non-Dwelling GFCI",
      "sourceTag": "PEC-2017-EDITION-HIGHLIGHTS-AND-IMPACTS-1.pdf — P49–P52",
      "prompt": "Under **PEC 2017**, what is the concise definition of **Bonded (Bonding)**, and which non-dwelling areas received newly expanded **GFCI personnel protection** requirements under Section 2.10.1.8(b)?",
      "choices": [
        "Connecting wires strictly to plastic conduit; GFCI limited solely to dry office bedrooms",
        "Isolating metallic enclosures so fault current cannot flow; GFCI removed from kitchens",
        "Driving extra copper rods into soil without connecting them; GFCI required only above $600\\text{ V}$",
        "Connected to establish electrical continuity and conductivity (to carry fault current safely and minimize voltage differences); GFCI expanded to commercial/institutional kitchens and outdoor public spaces"
      ],
      "answerIndex": 3,
      "solution": "PEC 2017 simplified the definition of **Bonded (Bonding)** to 'Connected to establish electrical continuity and conductivity' — ensuring a low-impedance fault-current path to trip breakers quickly and equalizing touch voltage between metal parts. Section 2.10.1.8(b) also expanded mandatory **GFCI personnel protection** to **commercial/institutional kitchens** (any area with a sink and permanent cooking facilities) and **outdoor public spaces**.",
      "calculatorTip": "Keep **Bonding** vs **Grounding** crystal clear: **Bonding** ties metal parts **together** for fault-current continuity; **Grounding** connects the system to **earth**!",
      "trap": "Choice B confuses bonding with electrical isolation — bonding intentionally joins conductive parts together so a breaker trips instantaneously if any enclosure becomes live!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-081",
      "number": 81,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC Emergency Lighting Storage Battery Duration",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q1",
      "prompt": "Under PEC emergency systems rules, a **storage battery** supplying emergency lighting and power must be rated to maintain **not less than $87.5\\%$ of full system voltage** at total load for a minimum period of:",
      "choices": [
        "$1.5\\text{ hours}$",
        "$1.0\\text{ hour}$",
        "$2.0\\text{ hours}$",
        "$2.5\\text{ hours}$"
      ],
      "answerIndex": 0,
      "solution": "For emergency exit lighting and life-safety systems (PEC Article 7.0 / NEC 700.12), storage batteries must be sized to maintain at least **$87.5\\%$ of full rated voltage** while supplying the total emergency load for a minimum of **$1.5\\text{ hours}$ ($90\\text{ minutes}$)** — giving occupants ample time to evacuate safely during a building blackout.",
      "calculatorTip": "Lock in the twin emergency-battery numbers: **$\\ge 87.5\\%$ voltage** for at least **$1.5\\text{ hours}$ (90 min)**!",
      "trap": "Choices B ($1.0\\text{ hr}$) and C ($2.0\\text{ hr}$) are close round numbers — memorize the exact Code value **$1.5\\text{ hours}$**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-082",
      "number": 82,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Motor Disconnecting Means (115%) vs Branch Conductor (125%)",
      "sourceTag": "PEC-2017.pdf P395–396 (Art. 4.30) & Esas 4th refresher .docx — Q5",
      "prompt": "Under **PEC 2017 Article 4.30**, the **disconnecting means** for a motor circuit rated $600\\text{ V}$ nominal or less must have an ampere rating of **at least what percentage** of the motor's full-load current (FLC)?",
      "choices": [
        "$125\\%$",
        "$115\\%$",
        "$150\\%$",
        "$200\\%$"
      ],
      "answerIndex": 1,
      "solution": "PEC 2017 Article 4.30 (verified verbatim on Pages 395–396) mandates that a motor **disconnecting means** ($\\le 600\\text{ V}$) must have an ampere rating of **at least $115\\%$** of the motor's full-load current rating — distinct from the motor branch-circuit **conductor ampacity**, which must be at least **$125\\%$** of FLC!",
      "calculatorTip": "Motor sizing numbers side-by-side: **Disconnect switch $\\ge 115\\%$ FLC** (same as generator conductors!); **Motor branch conductor $\\ge 125\\%$ FLC**!",
      "trap": "Choice A ($125\\%$) is the #1 exam trap — $125\\%$ is for **branch-circuit conductors** (and standard overload relays for $\\text{SF} \\ge 1.15$), whereas the **disconnecting means** minimum is **$115\\%$**!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-083",
      "number": 83,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Branch-Circuit 80% Continuous Load & 3% Feeder Voltage Drop",
      "sourceTag": "Concept Drive: EE-TERMS-OBJECTIVES-7_watermark.pdf — P1 & P2",
      "prompt": "Under PEC wiring design practice, what is the **maximum continuous load percentage** allowed on a standard branch circuit (not listed for $100\\%$ continuous operation), and what is the recommended **maximum voltage drop on a feeder** supplying lighting/power loads?",
      "choices": [
        "$70\\%$ max continuous load; $5\\%$ max feeder voltage drop",
        "$100\\%$ max continuous load; $2\\%$ max feeder voltage drop",
        "$80\\%$ max continuous load; $3\\%$ max feeder voltage drop",
        "$50\\%$ max continuous load; $10\\%$ max feeder voltage drop"
      ],
      "answerIndex": 2,
      "solution": "Because standard overcurrent devices and conductors are sized at $125\\%$ of continuous loads (loads running $3\\text{ hours}$ or more), the continuous load cannot exceed $\\frac{1}{1.25} = \\mathbf{80\\%}$ of the branch-circuit rating (e.g., max $16\\text{ A}$ continuous on a $20\\text{ A}$ circuit). For voltage drop (PEC FPN), a **feeder** (or branch circuit individually) should not exceed **$3\\%$**, and **combined feeder + branch circuit** total drop should not exceed **$5\\%$**.",
      "calculatorTip": "Twin PEC percentages: **Continuous load $\\le 80\\%$** ($1/1.25$), and **Voltage drop $\\le 3\\%$** (feeder OR branch) / **$\\le 5\\%$** (total combined)!",
      "trap": "Choice A mixes up the **$5\\%$ total combined** voltage drop (feeder + branch) with the **$3\\%$ feeder-only** recommendation!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-084",
      "number": 84,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC Grounding Rod Minimum Diameter & Two-Rod Spacing",
      "sourceTag": "PEC-2017.pdf P121–122 (Art. 2.50) & EE-TERMS-OBJECTIVES-7 P3 / Actual-5 Q19",
      "prompt": "Under **PEC 2017 Article 2.50 (Grounding & Bonding)**, when two driven ground rods are installed in parallel, what is the **minimum horizontal separation** between them, and what is the standard minimum diameter of a steel/iron grounding rod?",
      "choices": [
        "$1{,}500\\text{ mm}$ separation; $12\\text{ mm}$ diameter",
        "$2{,}400\\text{ mm}$ separation; $20\\text{ mm}$ diameter",
        "$1{,}200\\text{ mm}$ separation; $15\\text{ mm}$ diameter",
        "$1{,}800\\text{ mm}$ separation; $16\\text{ mm}$ diameter"
      ],
      "answerIndex": 3,
      "solution": "PEC 2017 Article 2.50 (verified on Pages 121–122) specifies that when more than one driven rod/pipe grounding electrode is installed, they must be spaced **not less than $1{,}800\\text{ mm}$ ($6\\text{ ft}$)** apart so their earth-resistance hemispheres do not overlap excessively (and rods must be driven at least $2{,}400\\text{ mm} = 8\\text{ ft}$ deep). Standard galvanized iron/steel ground rods require a minimum diameter of **$16\\text{ mm}$ ($\\frac{5}{8}\\text{ in}$)**.",
      "calculatorTip": "Memorize the 3 ground-rod metric dimensions: **Diameter $\\ge 16\\text{ mm}$**, **Spacing $\\ge 1{,}800\\text{ mm}$ ($6\\text{ ft}$)**, **Buried length $\\ge 2{,}400\\text{ mm}$ ($8\\text{ ft}$)**!",
      "trap": "Choice B ($2{,}400\\text{ mm}$) is the minimum **buried length** of a ground rod, NOT the minimum **spacing between two rods** ($1{,}800\\text{ mm}$)!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-085",
      "number": 85,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Conduit Maximum 360-Degree Bends & RMC Support Spacing",
      "sourceTag": "PEC-2017.pdf P224 & Concept Drive: Actual-5 Q5 / 3-Objectives-3 Q13",
      "prompt": "In rigid metal conduit (RMC) wiring between two pull points (boxes or fittings), what is the **maximum total angle of bends** permitted, and what is the standard maximum interval between conduit supports?",
      "choices": [
        "$360^\\circ$ (4 quarter bends); supported at least every $3{,}000\\text{ mm}$ ($3\\text{ m}$)",
        "$270^\\circ$ (3 quarter bends); supported at least every $2{,}000\\text{ mm}$ ($2\\text{ m}$)",
        "$180^\\circ$ (2 quarter bends); supported at least every $2{,}500\\text{ mm}$ ($2.5\\text{ m}$)",
        "$540^\\circ$ (6 quarter bends); supported at least every $3{,}500\\text{ mm}$ ($3.5\\text{ m}$)"
      ],
      "answerIndex": 0,
      "solution": "To keep wire-pulling tension from damaging conductor insulation, the PEC limits any single conduit run between pull boxes or outlets to no more than the equivalent of **four quarter bends ($4 \\times 90^\\circ = 360^\\circ$ total)**, including offsets! In standard **rigid metal conduit (RMC)** runs, conduits must be securely fastened within $900\\text{ mm}$ of each box and supported at intervals **not exceeding $3{,}000\\text{ mm}$ ($10\\text{ ft}$)**.",
      "calculatorTip": "Easy numbers to remember: **Max bends = full circle ($360^\\circ$ = 4 quarter bends)**, and **RMC support = every $3\\text{ m}$ ($3{,}000\\text{ mm}$)**!",
      "trap": "Don't confuse $360^\\circ$ total bends (which can be four $90^\\circ$ bends OR eight $45^\\circ$ bends!) with Choice B ($270^\\circ$).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-086",
      "number": 86,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC Megger Minimum Insulation Resistance Table (201–400 A)",
      "sourceTag": "Concept Drive: 3-Objectives-3-answers.pdf — Q2 & Q7",
      "prompt": "Under PEC wiring installation testing rules, what is the **minimum insulation resistance** required for circuits rated **$201\\text{ A}$ to $400\\text{ A}$**, and what is the minimum insulation level for neutral conductors of a solidly grounded system?",
      "choices": [
        "$100{,}000\\;\\Omega$; $300\\text{ V}$",
        "$25{,}000\\;\\Omega$; $600\\text{ V}$",
        "$50{,}000\\;\\Omega$; $500\\text{ V}$",
        "$12{,}500\\;\\Omega$; $1{,}000\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "The classic PEC insulation-resistance ladder halves as current capacity climbs: $25\\text{–}50\\text{ A} \\to 250{,}000\\;\\Omega$; $51\\text{–}100\\text{ A} \\to 100{,}000\\;\\Omega$; $101\\text{–}200\\text{ A} \\to 50{,}000\\;\\Omega$; **$201\\text{–}400\\text{ A} \\to 25{,}000\\;\\Omega$**; $401\\text{–}800\\text{ A} \\to 12{,}500\\;\\Omega$; $>800\\text{ A} \\to 5{,}000\\;\\Omega$. Meanwhile, neutral conductors of solidly grounded systems must have a minimum insulation rating of **$600\\text{ V}$**.",
      "calculatorTip": "Quick halving table: `51–100 A → 100 kΩ`, `101–200 A → 50 kΩ`, **`201–400 A → 25 kΩ`**, `401–800 A → 12.5 kΩ`! Bigger current $\\implies$ larger wire/parallel runs $\\implies$ lower total insulation resistance floor.",
      "trap": "Choice C ($50{,}000\\;\\Omega$) is for $101\\text{–}200\\text{ A}$, and Choice D ($12{,}500\\;\\Omega$) is for $401\\text{–}800\\text{ A}$ — notice the clean $2\\times$ step every bracket!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-087",
      "number": 87,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC Heavy-Duty Lampholder (660 W) & IMC Max Trade Size (100 mm)",
      "sourceTag": "PEC-2017.pdf P744 & Concept Drive: 3-Objectives-3-answers.pdf — Q12 & Q16",
      "prompt": "Under **PEC 2017**, a **heavy-duty lampholder** (such as an admedium or mogul socket) must have a rating of **not less than how many watts**, and what is the **maximum electrical trade size of Intermediate Metal Conduit (IMC)**?",
      "choices": [
        "$500\\text{ W}$; $150\\text{ mm}$",
        "$600\\text{ W}$; $125\\text{ mm}$",
        "$660\\text{ W}$; $100\\text{ mm}$",
        "$450\\text{ W}$; $200\\text{ mm}$"
      ],
      "answerIndex": 2,
      "solution": "PEC 2017 (verified on Page 744 and Article 2.10) requires heavy-duty lampholders (and standard lampholders on circuits under $50\\text{ V}$) to have a rating of **not less than $660\\text{ W}$** (or $750\\text{ W}$ for other than admedium types). Meanwhile, **Intermediate Metal Conduit (IMC)** is manufactured up to a maximum trade size of **$100\\text{ mm}$ ($4\\text{ in}$)** (unlike RMC and PVC, which extend up to $150\\text{ mm} = 6\\text{ in}$).",
      "calculatorTip": "Contrast max conduit trade sizes: **EMT / IMC max = $100\\text{ mm}$ ($4\\text{ in}$)**; **RMC / Rigid PVC max = $150\\text{ mm}$ ($6\\text{ in}$)**! And heavy-duty lampholder = **$660\\text{ W}$**.",
      "trap": "Choice A ($150\\text{ mm}$) is the max trade size of **RMC/PVC**, NOT **IMC** ($100\\text{ mm}$ max)!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-088",
      "number": 88,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "PEC Grounding Color Code & Standard Branch Circuit Ratings",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q7 & Q34",
      "prompt": "In PEC color coding, which wire color is reserved strictly for the **equipment grounding conductor (EGC)**, and which current rating below is **NOT** a standard PEC multi-outlet branch-circuit rating?",
      "choices": [
        "White; $15\\text{ A}$",
        "Gray; $30\\text{ A}$",
        "Yellow; $40\\text{ A}$",
        "Green (or green with yellow stripe); $25\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Under PEC color conventions, **White or Gray** is reserved for the **grounded (neutral)** conductor, while **Green** (or green with one or more yellow stripes, or bare copper) is reserved exclusively for the **equipment grounding conductor (EGC)**. Meanwhile, PEC Article 2.10 recognizes **five standard branch-circuit ratings**: **$15\\text{ A}, 20\\text{ A}, 30\\text{ A}, 40\\text{ A}$, and $50\\text{ A}$** — notice **$25\\text{ A}$ is NOT** a standard branch-circuit rating (even though $25\\text{ A}$ is a standard breaker frame size under Art. 2.40)!",
      "calculatorTip": "Standard **branch circuits** (Art. 2.10): **`15, 20, 30, 40, 50 A`** (NO `25 A`!). Color hook: **Green = Ground (grass/earth)**; **White/Gray = Neutral**.",
      "trap": "Many examinees confuse standard **overcurrent device** ratings (`15, 20, 25, 30, 35, 40, 45, 50 A`) with the five standard **branch-circuit** ratings (`15, 20, 30, 40, 50 A`)!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-089",
      "number": 89,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Parallel Transformer Per-Unit Impedance Sharing + Source-Key Erratum Alert",
      "sourceTag": "Concept Drive: EE-TERMS-OBJECTIVES-7_watermark.pdf — P2 (Key Corrected)",
      "prompt": "Two single-phase distribution transformers A and B (same kVA rating and voltage ratio) operate **in parallel** supplying a shared load. If the **per-unit impedance $Z_{A,\\text{pu}}$ of Transformer A is increased** while $Z_{B,\\text{pu}}$ stays fixed, what happens to the share of load carried by Transformer A?",
      "choices": [
        "The load carried by Transformer A decreases (shifting more load onto lower-impedance Transformer B).",
        "The load carried by Transformer A increases.",
        "Both transformers continue sharing the load equally ($50/50$).",
        "Transformer A immediately trips on reverse power."
      ],
      "answerIndex": 0,
      "solution": "Parallel transformers share total load $S_L$ **inversely in proportion to their per-unit impedances** (just like parallel resistors carry current inversely to resistance!): $$S_A = S_L \\cdot \\frac{Z_{B,\\text{pu}}}{Z_{A,\\text{pu}} + Z_{B,\\text{pu}}}$$ Increasing $Z_{A,\\text{pu}}$ enlarges the denominator, so Transformer A's share **$S_A$ decreases** while the lower-impedance Transformer B picks up more of the load!",
      "calculatorTip": "Think of parallel paths for electricity: **higher impedance = more resistance to flow = LESS load carried**! (That's why the **lower**-$\\%Z$ transformer overloads first in parallel banks!)",
      "trap": "Source-PDF erratum caught: `EE-TERMS-OBJECTIVES-7_watermark.pdf` P2 wrongly starred 'increase load on transformer A'! Always verify by Ohm's current-divider physics: higher $Z_A$ ALWAYS **decreases** $I_A$ and $S_A$!",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-090",
      "number": 90,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Practical Switching (4-Way Switch) & PEC Hallway Receptacle Rule",
      "sourceTag": "Concept Drive: SET-B-Electrical-Engineering-OBJECTIVE.pdf — Q29 & Q42",
      "prompt": "In practical building wiring, a **4-way switch** (wired between two 3-way switches) allows a lamp to be controlled from at least how many different locations? Also, under PEC dwelling-unit rules, a hallway of **$3.0\\text{ m}$ or more** in length must have at least how many receptacle outlets?",
      "choices": [
        "$2$ locations; at least $2$ receptacles",
        "$3$ locations; at least $1$ receptacle",
        "$4$ locations; at least $3$ receptacles",
        "$1$ location; no receptacle required"
      ],
      "answerIndex": 1,
      "solution": "To control a light from **$2$ locations**, you use two 3-way switches. To control it from **$3$ locations** (or more), you insert one (or more) **4-way switches** in the traveler wires between the two end 3-way switches! Under PEC Article 2.10 (Dwelling Unit Receptacle Outlets), every hallway **$3.0\\text{ m}$ ($10\\text{ ft}$) or longer** requires **at least $1$ receptacle outlet**.",
      "calculatorTip": "Switch-location count: **1 location** = single-pole (2-way); **2 locations** = two 3-way switches; **3+ locations** = two 3-way switches + $(N-2)$ **4-way** switches!",
      "trap": "Choice C ('4 locations') gets fooled by the name '**4-way** switch' — '4-way' refers to its **4 screw terminals**, NOT 4 minimum locations (it starts working at **3 locations**!).",
      "path": [
        "EE Professional Subjects",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-091",
      "number": 91,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Computation",
      "twistType": "SHM Spring Constant & Oscillation Period",
      "sourceTag": "RME Drive: 3000 solved problems in physics.pdf — Ch. 14 Prob. 14.51",
      "prompt": "A $2.0\\text{ kg}$ steel ball is fastened to the top of a clamped elastic spring-steel strip. A horizontal force of $8.0\\text{ N}$ is required to deflect the ball $20\\text{ cm}$ to one side. When released to vibrate in simple harmonic motion, what are the effective spring constant $k$ and the oscillation period $T$?",
      "choices": [
        "$k = 0.40\\text{ N/m},\\; T = 14.0\\text{ s}$",
        "$k = 40\\text{ N/m},\\; T = 0.70\\text{ s}$",
        "$k = 40\\text{ N/m},\\; T = 1.40\\text{ s}$",
        "$k = 160\\text{ N/m},\\; T = 0.70\\text{ s}$"
      ],
      "answerIndex": 2,
      "solution": "Convert displacement to meters ($x = 20\\text{ cm} = 0.20\\text{ m}$) and apply Hooke's law: $$k = \\frac{F}{x} = \\frac{8.0\\text{ N}}{0.20\\text{ m}} = \\mathbf{40\\text{ N/m}}$$ Now compute the simple harmonic oscillation period $T = 2\\pi\\sqrt{\\frac{m}{k}}$: $$T = 2\\pi\\sqrt{\\frac{2.0}{40}} = 2\\pi\\sqrt{0.05} \\approx 2\\pi(0.2236) \\approx \\mathbf{1.40\\text{ s}}$$",
      "calculatorTip": "Watch the `cm → m` conversion (`0.20 m`)! Then type `2π * √(2 / 40) = 1.405 s ≈ 1.40 s`.",
      "trap": "Choice A forgets to convert $20\\text{ cm}$ to $0.20\\text{ m}$ ($8/20 = 0.40$), while Choice B divides by $2$ or forgets the $2\\pi$ vs $\\pi$ factor!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-092",
      "number": 92,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Pump Hydraulic Power Cubic Flow-Rate Scaling",
      "sourceTag": "RME Drive: 3000 solved problems in physics.pdf — Ch. 16 Prob. 16.29",
      "prompt": "A pump draws water from rest in a reservoir and discharges it through a fixed horizontal hose at volumetric flow rate $\\Phi$, requiring power $P$ (neglecting friction). If a larger pump is installed to push water through the **same hose** at **double the flow rate ($\\Phi' = 2\\Phi$)**, what power $P'$ must it deliver?",
      "choices": [
        "$2P$",
        "$4P$",
        "$6P$",
        "$8P$"
      ],
      "answerIndex": 3,
      "solution": "In a fixed-area hose, doubling the flow rate $\\Phi = A v$ **doubles both** the water velocity ($v' = 2v$) AND the mass discharged per second ($\\dot{m}' = 2\\dot{m}$). Because kinetic power delivered to the jet is $$P = \\frac{1}{2}\\dot{m} v^2 = \\frac{1}{2}(\\rho A v)v^2 = \\frac{1}{2}\\rho A v^3 \\propto \\Phi^3$$ doubling the flow rate scales the required pump power by $2^3 = \\mathbf{8P}$! (This is the exact same cubic **pump affinity law** used in industrial HVAC and cooling-water pumps!)",
      "calculatorTip": "Pump & fan affinity cubic law: **Power $\\propto (\\text{Flow Rate})^3 \\propto (\\text{RPM})^3$**, so $2\\times$ flow $\\implies 2^3 = 8\\times$ power!",
      "trap": "Choice B ($4P$) squares the velocity ($v^2$) but forgets that **twice as much mass per second** is also being accelerated ($2 \\times 2^2 = 8$)!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-093",
      "number": 93,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "U-Tube Liquid Oscillation Equivalent Pendulum Length",
      "sourceTag": "RME Drive: 3000 solved problems in physics.pdf — Ch. 16 Prob. 16.30",
      "prompt": "A uniform open U-tube contains a total column length $L$ of a frictionless, incompressible liquid. If the liquid is displaced slightly and released to oscillate up and down, its oscillation period equals that of a simple pendulum of what **effective length**?",
      "choices": [
        "$\\frac{L}{2}$",
        "$L$",
        "$2L$",
        "$\\frac{L}{4}$"
      ],
      "answerIndex": 0,
      "solution": "When one side drops by distance $x$, the opposite side rises by $x$, creating a total height imbalance of **$2x$**! That unbalanced column weighs $F = -\\rho g A (2x) = -kx$, while the entire moving liquid column has mass $M = \\rho A L$. Thus: $$T = 2\\pi\\sqrt{\\frac{M}{k}} = 2\\pi\\sqrt{\\frac{\\rho A L}{2\\rho g A}} = 2\\pi\\sqrt{\\frac{L/2}{g}}$$ Comparing with a simple pendulum $T = 2\\pi\\sqrt{\\frac{L_{\\text{eff}}}{g}}$ shows **$L_{\\text{eff}} = \\frac{L}{2}$** (independent of fluid density or tube diameter!).",
      "calculatorTip": "Remember the **$2x$ height difference** when one arm drops $x$ and the other rises $x$: that extra factor of $2$ halves the effective pendulum length to **$L/2$**!",
      "trap": "Choice B ($L$) forgets that depressing one side by $x$ creates a **$2x$** vertical level difference between the two arms of the U-tube!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-094",
      "number": 94,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Computation",
      "twistType": "Carnot Efficiency Celsius-to-Kelvin Conversion",
      "sourceTag": "RME Drive: 3000 solved problems in physics.pdf — Ch. 22 Prob. 22.10",
      "prompt": "An ideal Carnot heat engine operates between a hot reservoir at **$317^\\circ\\text{C}$** and a cold reservoir at **$67^\\circ\\text{C}$**. What is its theoretical thermal efficiency?",
      "choices": [
        "$78.9\\%$",
        "$42.4\\%$",
        "$57.6\\%$",
        "$21.1\\%$"
      ],
      "answerIndex": 1,
      "solution": "Convert both temperatures to **absolute Kelvin** ($T(\\text{K}) = T(^\\circ\\text{C}) + 273$): $T_H = 317 + 273 = 590\\text{ K}$ and $T_C = 67 + 273 = 340\\text{ K}$. Apply the Carnot efficiency formula: $$\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H} = \\frac{590 - 340}{590} = \\frac{250}{590} \\approx \\mathbf{0.4237 = 42.4\\%}$$",
      "calculatorTip": "Notice the neat Schaum's numbers (`317 + 273 = 590 K`, `67 + 273 = 340 K`): `250 / 590 = 42.4%`!",
      "trap": "Choice A ($78.9\\%$) is the fatal mistake of plugging **$^\\circ\\text{C}$ directly** (`(317 - 67)/317 = 78.9%`) instead of converting to **Kelvin** first!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-095",
      "number": 95,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Computation",
      "twistType": "Carnot Maximum Work Per Kilocalorie Input",
      "sourceTag": "RME Drive: 3000 solved problems in physics.pdf — Ch. 22 Prob. 22.12",
      "prompt": "What is the **maximum mechanical work** (in kilojoules) that a Carnot engine can perform for every **$1\\text{ kcal}$** ($4.184\\text{ kJ}$) of heat absorbed at **$427^\\circ\\text{C}$** if it rejects waste heat at **$177^\\circ\\text{C}$**?",
      "choices": [
        "$2.45\\text{ kJ}$",
        "$2.69\\text{ kJ}$",
        "$1.49\\text{ kJ}$",
        "$0.89\\text{ kJ}$"
      ],
      "answerIndex": 2,
      "solution": "Convert temperatures to Kelvin: $T_H = 427 + 273 = 700\\text{ K}$ and $T_C = 177 + 273 = 450\\text{ K}$. The Carnot efficiency is $$\\eta = \\frac{700 - 450}{700} = \\frac{250}{700} = \\frac{5}{14} \\approx 35.71\\%$$ Multiply by the heat input $Q_H = 1\\text{ kcal} = 4.184\\text{ kJ}$: $$W_{\\max} = \\eta Q_H = \\frac{5}{14}(4.184\\text{ kJ}) \\approx \\mathbf{1.49\\text{ kJ}}$$",
      "calculatorTip": "One line: `4.184 * (700 - 450) / 700 = 1.494 kJ ≈ 1.49 kJ`! Memorize `1 kcal = 4.184 kJ`.",
      "trap": "Choice B ($2.69\\text{ kJ}$) is the **waste heat rejected** ($Q_C = 4.184 - 1.49 = 2.69\\text{ kJ}$), while Choice A ($2.45\\text{ kJ}$) forgets to convert Celsius to Kelvin!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-096",
      "number": 96,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Computation",
      "twistType": "Light Speed, Wavelength & Transit Delay in Refractive Media",
      "sourceTag": "RME Drive: 3000 solved problems in physics.pdf — Ch. 34 Prob. 34.2 & 34.8",
      "prompt": "Light with vacuum wavelength $\\lambda_0 = 500\\text{ nm}$ enters diamond ($n = 2.4$); what are its **speed $v$ and wavelength $\\lambda$** inside diamond? Also, how much longer does light take to cross a $20\\text{ m}$ tank of carbon disulfide ($n_2 = 1.63$) than glycerin ($n_1 = 1.47$)?",
      "choices": [
        "$v = 7.20 \\times 10^8\\text{ m/s},\\; \\lambda = 1{,}200\\text{ nm}$; $\\Delta t = 1.07 \\times 10^{-8}\\text{ s}$",
        "$v = 1.25 \\times 10^8\\text{ m/s},\\; \\lambda = 500\\text{ nm}$; $\\Delta t = 2.13 \\times 10^{-8}\\text{ s}$",
        "$v = 3.00 \\times 10^8\\text{ m/s},\\; \\lambda = 208\\text{ nm}$; $\\Delta t = 0.53 \\times 10^{-8}\\text{ s}$",
        "$v = 1.25 \\times 10^8\\text{ m/s},\\; \\lambda = 208\\text{ nm}$; $\\Delta t = 1.07 \\times 10^{-8}\\text{ s}$"
      ],
      "answerIndex": 3,
      "solution": "When light enters a medium of index $n$, its **frequency stays unchanged**, while BOTH its speed and wavelength shrink by factor $n$: $$v = \\frac{c}{n} = \\frac{3.0 \\times 10^8}{2.4} = \\mathbf{1.25 \\times 10^8\\text{ m/s}}, \\qquad \\lambda = \\frac{\\lambda_0}{n} = \\frac{500\\text{ nm}}{2.4} \\approx \\mathbf{208\\text{ nm}}$$ Across length $L = 20\\text{ m}$, transit time is $t = \\frac{L}{c/n} = \\frac{n L}{c}$, so the time difference is $$\\Delta t = \\frac{L(n_2 - n_1)}{c} = \\frac{20(1.63 - 1.47)}{3.0 \\times 10^8} = \\frac{3.2}{3.0 \\times 10^8} \\approx \\mathbf{1.07 \\times 10^{-8}\\text{ s}}$$",
      "calculatorTip": "Optical medium rule: **Frequency $f$ is fixed**; **Speed $v = c/n$**; **Wavelength $\\lambda = \\lambda_0/n$**; **Travel time $t = nL/c$**!",
      "trap": "Choice B wrongly assumes wavelength stays $500\\text{ nm}$ inside diamond — it is **frequency** (not wavelength!) that stays invariant across media!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-097",
      "number": 97,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "DOLE OSHS Rule 1210 & PEC Part 1 vs Part 2 Service Point Boundary",
      "sourceTag": "PEC-2017-EDITION-HIGHLIGHTS-AND-IMPACTS-1.pdf — P3, P4 & P11",
      "prompt": "Under the **DOLE Occupational Safety and Health Standards (OSHS)**, which specific Rule adopts the Philippine Electrical Code as the national workplace electrical safety standard, and where is the boundary between **PEC Part 1** and **PEC Part 2**?",
      "choices": [
        "Rule 1210 (Electrical Safety); the Service Point (PEC Part 1 excludes service drop/lateral conductors under exclusive utility control).",
        "Rule 1080 (PPE); the main living-room light switch inside the house.",
        "Rule 1040 (Safety Committee); the power plant generator bus only.",
        "Rule 1960 (Health Services); PEC Part 1 covers all utility transmission towers up to $500\\text{ kV}$."
      ],
      "answerIndex": 0,
      "solution": "The Bureau of Working Conditions (BWC–DOLE) adopts the PEC in the Occupational Safety and Health Standards under **Rule 1210 — Electrical Safety**. Meanwhile, the exact jurisdictional boundary between utility-side **PEC Part 2** and premises-side **PEC Part 1** is the **Service Point** — PEC Part 1 explicitly does **NOT** apply to service drop or service lateral conductors under the exclusive control of the electric utility.",
      "calculatorTip": "Lock in the two high-yield regulatory facts: **DOLE OSHS Rule 1210 = Electrical Safety (PEC)**, and **Service Point = PEC 1 / PEC 2 boundary**!",
      "trap": "Choice B (`Rule 1080`) covers Personal Protective Equipment (PPE) in OSHS, NOT Electrical Safety (`Rule 1210`)!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-098",
      "number": 98,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "SAIFI vs SAIDI, Large Customer (1 MW) & Grid Management Committee",
      "sourceTag": "Concept Drive: EE-TERMS-OBJECTIVES-7 P3 & Esas 4th refresher .docx — Q14",
      "prompt": "Under the **Philippine Distribution Code (PDC)** and **Philippine Grid Code (PGC)**, what reliability index equals the **total number of sustained customer interruptions divided by total customers served**, what is the minimum demand threshold for a **Large Customer**, and what does **GMC** stand for?",
      "choices": [
        "SAIDI; $10\\text{ MW}$; Generation Management Corporation",
        "SAIFI; $1.0\\text{ MW}$; Grid Management Committee",
        "MAIFI; $100\\text{ MW}$; Grid Market Commission",
        "SAIFI; $100\\text{ kW}$; Generator Management Committee"
      ],
      "answerIndex": 1,
      "solution": "**SAIFI** (System Average Interruption **Frequency** Index) counts the average **number** of sustained interruptions per customer (whereas **SAIDI** measures average **duration** in minutes/hours, and **MAIFI** counts **momentary** interruptions). Under the PDC, a **Large Customer** is a user with a demand of **at least $1.0\\text{ MW}$** (or connected at high/sub-transmission voltage). Finally, **GMC** stands for the **Grid Management Committee**, created by the ERC to monitor Grid Code compliance.",
      "calculatorTip": "Decode the middle letter: SAI**F**I = **F**requency (count of outages); SAI**D**I = **D**uration (minutes of outage); **M**AIFI = **M**omentary!",
      "trap": "Choice A confuses **SAIDI** (duration) with **SAIFI** (frequency/count) and inflates the PDC Large Customer threshold $10\\times$ from $1.0\\text{ MW}$ to $10\\text{ MW}$!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-099",
      "number": 99,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "EPIRA Agency Abolition (ERB -> ERC) & DOE Philippine Energy Plan",
      "sourceTag": "ANGELEAKAGE-1 (1).pdf — P1 & Concept Drive: SET-B Q12",
      "prompt": "Under **R.A. 9136 (EPIRA of 2001)**, which former government regulatory board was **abolished** with its quasi-judicial functions transferred to the newly created **Energy Regulatory Commission (ERC)**, and what is the overall annual energy blueprint submitted by the DOE to Congress under **R.A. 7638**?",
      "choices": [
        "National Electrification Administration (NEA); Philippine Electrification Plan",
        "Board of Electrical Engineering (BEE); Philippine Grid Code",
        "Energy Regulatory Board (ERB); Philippine Energy Plan (PEP)",
        "Department of Energy (DOE); Philippine Distribution Plan"
      ],
      "answerIndex": 2,
      "solution": "EPIRA (**R.A. 9136**) abolished the old **Energy Regulatory Board (ERB)** and established the independent, quasi-judicial **Energy Regulatory Commission (ERC)** in its place. Meanwhile, under **R.A. 7638** (Department of Energy Act of 1992), the DOE formulates and updates yearly the **Philippine Energy Plan (PEP)** for submission to Congress.",
      "calculatorTip": "Clean timeline: **R.A. 7638 (1992)** created DOE & **Philippine Energy Plan (PEP)**; **R.A. 9136 (2001, EPIRA)** replaced **ERB $\\to$ ERC**!",
      "trap": "Choice A wrongly claims NEA was abolished — NEA still exists to supervise electric cooperatives; it was **ERB** that was abolished and replaced by **ERC**!",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    },
    {
      "id": "tgal-100",
      "number": 100,
      "subtopic": "RME & PEC Practical Bank",
      "category": "Concept/Twist",
      "twistType": "Safety Signage Colors, MSDS & Anti-Obstruction Power Line Law",
      "sourceTag": "Esas 4th refresher .docx — Engr. Pako Q15, Q43 & Q49",
      "prompt": "In industrial workplace safety and Philippine power-line protection: (1) Which standard **safety color** marks the location of **first-aid kits and emergency safety equipment**? (2) What document details chemical hazards and first-aid procedures? (3) Under **R.A. 11361** (Anti-Obstruction of Power Lines Act), burning waste, quarrying, or unauthorized construction inside a power line corridor is defined as what?",
      "choices": [
        "(1) Red; (2) Management Safety Duty Sheet; (3) Unsafe act",
        "(1) Violet; (2) Material Signages Data Sheet; (3) Hazardous improvements",
        "(1) White; (2) Management Safety Data Sheet; (3) Power line obstruction",
        "(1) Green; (2) Material Safety Data Sheet (MSDS / SDS); (3) Hazardous activities"
      ],
      "answerIndex": 3,
      "solution": "Standard ANSI/OSHS safety color coding assigns **Green** to **first-aid stations, emergency showers, and safety equipment** (Red = fire/stop/danger; Yellow = caution; Orange = dangerous machine parts; Blue = mandatory/notice; Violet/Purple = radiation). Chemical hazard dossiers are called **Material Safety Data Sheets (MSDS)** (now harmonized globally as **SDS**). Under R.A. 11361, active threats such as burning waste, excavation, quarrying, or construction inside a power line corridor are legally defined as **hazardous activities** (distinct from physical trees/structures called hazardous improvements).",
      "calculatorTip": "Safety color flashcard: **Red = Fire/Stop**, **Yellow = Caution**, **Green = Go / First Aid / Safety Equipment**, **Purple/Magenta = Radiation**!",
      "trap": "Choice A picks **Red** (reserved for fire protection equipment and danger/stop — NOT first-aid safety kits, which are **Green**!) and confuses **Material** Safety Data Sheet with 'Management'.",
      "path": [
        "ESAS",
        "Telegram Preboards & High-Yield Terms",
        "RME & PEC Practical Bank"
      ]
    }
  ]
});
