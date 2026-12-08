window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_esas04_05_mech_str",
  "title": "ESAS 04 & 05: Engineering Mechanics & Strength of Materials",
  "shortTitle": "ESAS 04–05: Mechanics & Strength",
  "subject": "ESAS",
  "recommendedMinutes": 55,
  "description": "30 Python-verified high-yield board items covering ESAS 04 Statics (9), ESAS 04 Dynamics (8), and ESAS 05 Strength of Materials (13): parallelogram 120° rule, triangular loads, Lami's theorem, truss zero-force members, self-adjusting static friction, ladder & belt friction, trapezoid centroids, parallel-axis theorem, calculus kinematics, projectiles, curves, hanging chain, rebound impulse, restitution, rotational kinetics, punching shear, self-weight elongation, composite columns, thermal stress, elastic constants, pressure vessels, torsion, helical springs, beam flexure & transverse shear, Mohr's circle, and Euler weak-axis buckling.",
  "codes": {
    "Engineering Mechanics & Strength of Materials": "ESAS 04–05"
  },
  "questions": [
    {
      "id": "es45-01",
      "number": 1,
      "subtopic": "Resultants & Parallelogram Law",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Resultants & Parallelogram Law"
      ],
      "category": "Concept/Twist",
      "twistType": "Parallelogram Sign-Convention Trap",
      "sourceTag": "Excel ESAS 04-1 Q40",
      "prompt": "Two equal guy-wire tensions of **$150\\text{ N}$** each pull on a pole bracket. If their combined **resultant force** also has an exact magnitude of **$150\\text{ N}$**, what is the angle $\\theta$ between the two tensions?",
      "choices": [
        "$60^\\circ$",
        "$90^\\circ$",
        "$120^\\circ$",
        "$150^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "Apply the **Parallelogram Law** ($R^2 = F_1^2 + F_2^2 + 2 F_1 F_2 \\cos\\theta$) with $F_1 = F_2 = R = F$: $$F^2 = F^2 + F^2 + 2 F^2 \\cos\\theta \\implies 2\\cos\\theta = -1 \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = 120^\\circ$$",
      "calculatorTip": "Memorize this board favorite cold: two equal forces give $R = F$ at **$\\theta = 120^\\circ$** (and $R = \\sqrt{3}\\,F$ at $60^\\circ$, $R = \\sqrt{2}\\,F$ at $90^\\circ$)!",
      "trap": "Choice A ($60^\\circ$) uses a minus sign ($-2F_1F_2\\cos\\theta$) from the triangle cosine law instead of the parallelogram `+` sign!"
    },
    {
      "id": "es45-02",
      "number": 2,
      "subtopic": "Moments & Distributed Loads",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Moments & Distributed Loads"
      ],
      "category": "Computation",
      "twistType": "Triangular Load 1/3-Centroid Trap",
      "sourceTag": "Excel ESAS 04-1 Q11 & Q24",
      "prompt": "A **$6.0\\text{ m}$** simply supported horizontal beam (pin at left end $A$, roller at right end $B$) carries a **triangular distributed load** increasing linearly from **$0\\text{ kN/m}$** at $A$ to **$6.0\\text{ kN/m}$** at $B$. What is the vertical reaction **$R_B$** at roller $B$?",
      "choices": [
        "$12.0\\text{ kN}$",
        "$9.0\\text{ kN}$",
        "$6.0\\text{ kN}$",
        "$18.0\\text{ kN}$"
      ],
      "answerIndex": 0,
      "solution": "Replace the triangular load with its equivalent concentrated load equal to its area: $$W = \\frac{1}{2} w L = \\frac{1}{2}(6.0)(6.0) = 18.0\\text{ kN}$$ A triangle's centroid sits **$1/3$ from the tall end $B$** (so **$2/3$ from $A$**, i.e., $4.0\\text{ m}$ from $A$). Taking moments about pin $A$ ($\\sum M_A = 0$): $$R_B(6.0) = 18.0(4.0) \\implies R_B = 12.0\\text{ kN}$$",
      "calculatorTip": "Fast beam shortcut: for a triangle peaking at $B$, **$2/3$** of the total load goes to the heavy end $B$ ($12\\text{ kN}$) and **$1/3$** goes to the pointy end $A$ ($6\\text{ kN}$)!",
      "trap": "Choice B ($9.0\\text{ kN}$) places the resultant at the beam midpoint $L/2$; Choice C ($6.0\\text{ kN}$) places the centroid $1/3$ from the pointy tip instead of the tall end; Choice D ($18.0\\text{ kN}$) is the total load."
    },
    {
      "id": "es45-03",
      "number": 3,
      "subtopic": "2D Equilibrium & Lami's Theorem",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "2D Equilibrium & Lami's Theorem"
      ],
      "category": "Computation",
      "twistType": "Opposite-Angle Lami's Theorem",
      "sourceTag": "Excel ESAS 04-1 Q21",
      "prompt": "A **$600\\text{ N}$** substation fixture hangs in equilibrium from two overhead cables: Cable 1 rises **$30^\\circ$** above the horizontal to the left, and Cable 2 rises **$60^\\circ$** above the horizontal to the right. What is the tension in **Cable 2** (the steeper $60^\\circ$ cable)?",
      "choices": [
        "$300.0\\text{ N}$",
        "$519.6\\text{ N}$",
        "$600.0\\text{ N}$",
        "$346.4\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "Because $30^\\circ + 60^\\circ = 90^\\circ$, the two cables meet at a **$90^\\circ$ angle** (angle opposite the $600\\text{ N}$ weight). The angle opposite Cable 2 (between vertical weight and Cable 1) is $90^\\circ + 30^\\circ = 120^\\circ$. By **Lami's Theorem**: $$\\frac{T_2}{\\sin 120^\\circ} = \\frac{600}{\\sin 90^\\circ} \\implies T_2 = 600\\sin 120^\\circ = 600(0.8660) = 519.6\\text{ N}$$",
      "calculatorTip": "Intuition check: the **steeper** cable ($60^\\circ$) ALWAYS carries MORE of the hanging weight than the flatter cable ($30^\\circ \\to 300\\text{ N}$)!",
      "trap": "Choice A ($300\\text{ N}$) gives the tension in Cable 1 ($30^\\circ$ cable) by swapping opposite angles."
    },
    {
      "id": "es45-04",
      "number": 4,
      "subtopic": "Trusses & Zero-Force Members",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Trusses & Zero-Force Members"
      ],
      "category": "Concept/Twist",
      "twistType": "Truss Zero-Force Member Rule",
      "sourceTag": "ESAS 04 Core",
      "prompt": "At an interior pin joint $C$ of a transmission-tower truss, **three** structural bars meet with **NO external load and NO support reaction** applied at joint $C$. Bars $AC$ and $BC$ lie along the exact same horizontal straight line, while bar $CD$ connects vertically downward at $90^\\circ$. What must be true about bar $CD$?",
      "choices": [
        "Bar $CD$ carries the sum of the forces in $AC$ and $BC$.",
        "Bars $AC$ and $BC$ must both be zero-force members.",
        "Bar $CD$ is a zero-force member ($F_{CD} = 0$), and $F_{AC} = F_{BC}$.",
        "All three bars must carry equal compressive force."
      ],
      "answerIndex": 2,
      "solution": "Apply vertical equilibrium ($\\sum F_y = 0$) directly at unloaded joint $C$. Because horizontal bars $AC$ and $BC$ have **zero vertical component**, bar $CD$ is the ONLY vertical force at joint $C$, forcing **$F_{CD} = 0$** (a **zero-force member**). Then horizontal equilibrium ($\\sum F_x = 0$) forces **$F_{AC} = F_{BC}$**!",
      "calculatorTip": "Remember the 2-second truss rule: **3 bars at an unloaded joint + 2 in a straight line $\\implies$ the 3rd angled bar = ZERO force**!",
      "trap": "Choice B confuses the 3-bar collinear rule with the 2-bar non-collinear rule (where BOTH bars are zero-force)."
    },
    {
      "id": "es45-05",
      "number": 5,
      "subtopic": "Static & Kinetic Friction",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Static & Kinetic Friction"
      ],
      "category": "Concept/Twist",
      "twistType": "Self-Adjusting Static Friction Trap",
      "sourceTag": "Excel ESAS 04-1 Q08 & Q26",
      "prompt": "An **$80\\text{ kg}$** switchgear crate rests stationary on a flat concrete floor ($\\mu_s = 0.45$, $\\mu_k = 0.30$). A technician pushes horizontally on the crate with a steady **$280\\text{ N}$** force. Using $g = 9.81\\text{ m/s}^2$, what is the **actual friction force** exerted by the floor on the crate?",
      "choices": [
        "$353.2\\text{ N}$",
        "$235.4\\text{ N}$",
        "$73.2\\text{ N}$",
        "$280.0\\text{ N}$"
      ],
      "answerIndex": 3,
      "solution": "First check the maximum static grip available: $$f_{s,\\max} = \\mu_s N = (0.45)(80)(9.81) = 353.2\\text{ N}$$ Because the applied push ($280\\text{ N}$) is **less** than $353.2\\text{ N}$, the crate **does not move**. Static friction self-adjusts to exactly balance the horizontal push: $$f_s = P = 280.0\\text{ N}$$",
      "calculatorTip": "NEVER blindly report $\\mu_s N$! Always compare applied push $P$ to $\\mu_s N$ first: if $P < \\mu_s N$, actual friction equals **$P$**!",
      "trap": "Choice A ($353.2\\text{ N}$) is the **maximum possible** static friction $\\mu_s N$; Choice B ($235.4\\text{ N}$) uses kinetic friction $\\mu_k N$ even though the crate isn't sliding!"
    },
    {
      "id": "es45-06",
      "number": 6,
      "subtopic": "Leaning Ladder Friction",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Leaning Ladder Friction"
      ],
      "category": "Computation",
      "twistType": "Ladder Half-Cotangent Formula",
      "sourceTag": "Excel ESAS 04-1 Q31 & Q35",
      "prompt": "A uniform maintenance ladder leans against a **smooth (frictionless)** vertical wall. If the coefficient of static friction between the ladder's feet and the horizontal floor is **$\\mu_s = 0.40$**, what is the smallest angle **$\\theta$** (measured from the **horizontal floor**) at which the ladder can rest without slipping?",
      "choices": [
        "$51.34^\\circ$",
        "$21.80^\\circ$",
        "$68.20^\\circ$",
        "$38.66^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "Taking moments about the base of a uniform ladder against a smooth wall gives $N_{\\text{wall}}(L\\sin\\theta) = W(\\tfrac{L}{2}\\cos\\theta) \\implies N_{\\text{wall}} = \\tfrac{1}{2}W\\cot\\theta$. Since horizontal floor friction $f_s = \\mu_s W$ balances $N_{\\text{wall}}$: $$\\mu_s = \\frac{1}{2}\\cot\\theta \\implies \\tan\\theta = \\frac{1}{2\\mu_s} = \\frac{1}{2(0.40)} = 1.25 \\implies \\theta = \\arctan(1.25) = 51.34^\\circ$$",
      "calculatorTip": "Memorize the classic ladder identity: **$\\mu_{\\min} = 0.5\\cot\\theta$** $\\implies \\theta = \\arctan(1 / (2\\mu_s))$! Press `SHIFT tan (1 ÷ 0.8) = 51.34°`.",
      "trap": "Choice B ($21.80^\\circ = \\arctan 0.40$) uses angle of repose directly; Choice C ($68.20^\\circ$) drops the `0.5` factor; Choice D ($38.66^\\circ$) is the angle from the vertical wall!"
    },
    {
      "id": "es45-07",
      "number": 7,
      "subtopic": "Belt & Capstan Friction",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Belt & Capstan Friction"
      ],
      "category": "Engineering Application",
      "twistType": "Wrap-Angle Radians & Direction Trap",
      "sourceTag": "Excel ESAS 04-1 Q07",
      "prompt": "A cable pulling a **$500\\text{ N}$** transformer coil is wrapped **$1.5$ full turns** around a fixed round steel drum ($\\mu_s = 0.25$). What is the **minimum holding pull ($T_2$)** a worker must apply on the free end just to prevent the $500\\text{ N}$ load from sliding downward?",
      "choices": [
        "$227.97\\text{ N}$",
        "$47.39\\text{ N}$",
        "$343.64\\text{ N}$",
        "$103.94\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "Convert $1.5$ full turns into **RADIANS**: $\\theta = 1.5 \\times 2\\pi = 3\\pi\\text{ rad}$. Since the $500\\text{ N}$ weight tries to drop, it is the tight side ($T_1 = 500\\text{ N}$). By the belt-friction law $T_1 / T_2 = e^{\\mu\\theta}$: $$T_2 = \\frac{T_1}{e^{\\mu\\theta}} = \\frac{500}{e^{0.25(3\\pi)}} = \\frac{500}{10.551} = 47.39\\text{ N}$$",
      "calculatorTip": "Press `500 ÷ e^(0.25 × 3 × π) = 47.39`. Always convert turns to **radians** ($\\times 2\\pi$) before typing `e^(μθ)`!",
      "trap": "Choice A ($227.97\\text{ N}$) uses only half a turn ($\\pi$); Choice C ($343.64\\text{ N}$) plugs `1.5` directly without $\\times 2\\pi$; Choice D ($103.94\\text{ N}$) uses only $1$ turn ($2\\pi$)."
    },
    {
      "id": "es45-08",
      "number": 8,
      "subtopic": "Centroids of Composite Shapes",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Centroids of Composite Shapes"
      ],
      "category": "Computation",
      "twistType": "Trapezoid Centroid Formula",
      "sourceTag": "Excel ESAS 04-1 Q03",
      "prompt": "A trapezoidal concrete transformer pad has parallel bottom base **$b_1 = 6.0\\text{ m}$**, top base **$b_2 = 3.0\\text{ m}$**, and height **$h = 4.5\\text{ m}$**. How far is the trapezoid's **centroid ($\\bar{y}$)** measured **up from the longer bottom base ($b_1$)**?",
      "choices": [
        "$2.25\\text{ m}$",
        "$2.50\\text{ m}$",
        "$2.00\\text{ m}$",
        "$1.50\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Use the trapezoid centroid formula measured from base $b_1$: $$\\bar{y} = \\frac{h}{3}\\left(\\frac{b_1 + 2 b_2}{b_1 + b_2}\\right) = \\frac{4.5}{3}\\left(\\frac{6.0 + 2(3.0)}{6.0 + 3.0}\\right) = 1.5\\left(\\frac{12}{9}\\right) = 2.00\\text{ m}$$",
      "calculatorTip": "Intuition check: a trapezoid is heavier near its wider bottom base ($b_1 = 6\\text{ m}$), so $\\bar{y}$ MUST sit **below** the midpoint $h/2 = 2.25\\text{ m}$ (ruling out $2.25$ and $2.50$ instantly)!",
      "trap": "Choice A ($2.25\\text{ m}$) picks the midpoint $h/2$; Choice B ($2.50\\text{ m}$) swaps $b_1$ and $b_2$ (measuring from the shorter top base); Choice D ($1.50\\text{ m}$) treats it as a triangle ($h/3$)."
    },
    {
      "id": "es45-09",
      "number": 9,
      "subtopic": "Parallel-Axis Theorem",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Parallel-Axis Theorem"
      ],
      "category": "Computation",
      "twistType": "Centroid-Only Transfer Trap",
      "sourceTag": "Excel Mechanics Notes p.2",
      "prompt": "A solid rectangular cross-section is **$b = 10\\text{ cm}$** wide and **$h = 12\\text{ cm}$** tall. Find its area moment of inertia **$I$** about a horizontal axis parallel to the width located **$4.0\\text{ cm}$ below its bottom edge**.",
      "choices": [
        "$3{,}360\\text{ cm}^4$",
        "$7{,}680\\text{ cm}^4$",
        "$5{,}760\\text{ cm}^4$",
        "$13{,}440\\text{ cm}^4$"
      ],
      "answerIndex": 3,
      "solution": "The **Parallel-Axis Theorem** ($I = I_c + A d^2$) MUST start from the shape's **centroidal** inertia $I_c$! First compute $I_c$ and area $A$: $$I_c = \\frac{b h^3}{12} = \\frac{10(12^3)}{12} = 1{,}440\\text{ cm}^4, \\qquad A = 10(12) = 120\\text{ cm}^2$$ The centroid sits $h/2 = 6\\text{ cm}$ above the bottom edge, so its distance to an axis $4\\text{ cm}$ **below** the bottom edge is $d = 6 + 4 = 10\\text{ cm}$: $$I = 1{,}440 + 120(10^2) = 1{,}440 + 12{,}000 = 13{,}440\\text{ cm}^4$$",
      "calculatorTip": "ALWAYS measure transfer distance $d$ from the **CENTROID** (never from the base edge)! Type `10×12^3÷12 + 120×(6+4)^2 = 13440`.",
      "trap": "Choice A ($3{,}360$) uses $d = 4\\text{ cm}$ instead of $10\\text{ cm}$; Choice B ($7{,}680$) illegally transfers from the base $I_{\\text{base}} + A(4^2)$ instead of starting at the centroid $I_c$!"
    },
    {
      "id": "es45-10",
      "number": 10,
      "subtopic": "Rectilinear Kinematics",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Rectilinear Kinematics"
      ],
      "category": "Computation",
      "twistType": "Position-to-Velocity Derivative",
      "sourceTag": "Excel ESAS 04-2 Q40–41",
      "prompt": "A motorized trolley moves along a straight rail with position $x(t) = 4t^2 - 6t - 40$ (meters, for $t \\ge 0$ in seconds). What is the trolley's **velocity** at the exact instant it passes through the **origin ($x = 0$)**?",
      "choices": [
        "$26\\text{ m/s}$",
        "$22\\text{ m/s}$",
        "$32\\text{ m/s}$",
        "$14\\text{ m/s}$"
      ],
      "answerIndex": 0,
      "solution": "First find the positive time $t$ when $x(t) = 0$: $$4t^2 - 6t - 40 = 0 \\implies 2t^2 - 3t - 20 = 0 \\implies (2t + 5)(t - 4) = 0 \\implies t = 4\\text{ s}$$ Differentiate $x(t)$ to get velocity $v(t) = dx/dt = 8t - 6$, and plug in $t = 4\\text{ s}$: $$v(4) = 8(4) - 6 = 26\\text{ m/s}$$",
      "calculatorTip": "Check `4(4)^2 - 6(4) - 40 = 64 - 24 - 40 = 0`, then derivative `v(4) = 8(4) - 6 = 26` (you can also verify directly with calculator `d/dx`!).",
      "trap": "Choice C ($32\\text{ m/s}$) forgets the $-6$ term in $v(t) = 8t - 6$; Choice D ($14\\text{ m/s}$) evaluates at the wrong time."
    },
    {
      "id": "es45-11",
      "number": 11,
      "subtopic": "Projectile Motion",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Projectile Motion"
      ],
      "category": "Computation",
      "twistType": "2D Vector Speed Combination Trap",
      "sourceTag": "Excel ESAS 04-2 Q19",
      "prompt": "A stone is thrown **horizontally** at **$30.0\\text{ m/s}$** off a high bridge. Neglecting air resistance ($g = 9.81\\text{ m/s}^2$), what is the stone's **total speed** when it hits the water **$4.0\\text{ s}$** later?",
      "choices": [
        "$69.24\\text{ m/s}$",
        "$49.39\\text{ m/s}$",
        "$39.24\\text{ m/s}$",
        "$30.00\\text{ m/s}$"
      ],
      "answerIndex": 1,
      "solution": "Horizontal velocity stays constant ($v_x = 30.0\\text{ m/s}$), while vertical speed builds from zero under gravity: $$v_y = g t = (9.81)(4.0) = 39.24\\text{ m/s}$$ Because $v_x$ and $v_y$ are perpendicular, combine them via the Pythagorean theorem: $$v = \\sqrt{v_x^2 + v_y^2} = \\sqrt{30.0^2 + 39.24^2} = \\sqrt{2{,}439.8} = 49.39\\text{ m/s}$$",
      "calculatorTip": "Notice the near $3$–$4$–$5$ triangle ($30$ and $\\approx 40 \\to \\approx 50\\text{ m/s}$)! Press `√(30^2 + (9.81 × 4)^2) = 49.39`.",
      "trap": "Choice A ($69.24\\text{ m/s}$) adds $30 + 39.24$ linearly as scalars; Choice C ($39.24$) forgets the horizontal velocity $v_x = 30\\text{ m/s}$."
    },
    {
      "id": "es45-12",
      "number": 12,
      "subtopic": "Curvilinear Motion & Curves",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Curvilinear Motion & Curves"
      ],
      "category": "Computation",
      "twistType": "Unbanked Curve Maximum Speed",
      "sourceTag": "Excel ESAS 04-2 Q47",
      "prompt": "What is the **maximum safe speed** at which a utility truck can round a flat (**unbanked**) horizontal curve of radius **$r = 80\\text{ m}$** without skidding if tire-to-road static friction is **$\\mu_s = 0.50$**? ($g = 9.81\\text{ m/s}^2$)",
      "choices": [
        "$28.01\\text{ m/s}$",
        "$6.32\\text{ m/s}$",
        "$19.81\\text{ m/s}$",
        "$14.01\\text{ m/s}$"
      ],
      "answerIndex": 2,
      "solution": "On a flat unbanked road, inward static friction supplies the required centripetal force ($\\mu_s m g = m v^2 / r$). Notice mass $m$ cancels out completely: $$v_{\\max} = \\sqrt{\\mu_s g r} = \\sqrt{(0.50)(9.81)(80)} = \\sqrt{392.4} = 19.81\\text{ m/s}$$",
      "calculatorTip": "Press `√(0.5 × 9.81 × 80) = 19.81`. Remember: unbanked safe speed $v_{\\max} = \\sqrt{\\mu_s g r}$ does NOT depend on vehicle mass!",
      "trap": "Choice A ($28.01\\text{ m/s}$) forgets $\\mu_s = 0.50$; Choice B ($6.32\\text{ m/s}$) forgets $g = 9.81$."
    },
    {
      "id": "es45-13",
      "number": 13,
      "subtopic": "Newton's Laws & D'Alembert",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Newton's Laws & D'Alembert"
      ],
      "category": "Computation",
      "twistType": "Incline Normal-Force & Friction Direction",
      "sourceTag": "Excel ESAS 04-1 Q38",
      "prompt": "A **$15\\text{ kg}$** transformer crate is dragged **UP** a rough **$30^\\circ$** ramp ($\\mu_k = 0.25$) at **constant velocity** by a cable pulling parallel to the ramp. Using $g = 9.81\\text{ m/s}^2$, what cable pull $P$ is required?",
      "choices": [
        "$41.7\\text{ N}$",
        "$110.4\\text{ N}$",
        "$73.6\\text{ N}$",
        "$105.4\\text{ N}$"
      ],
      "answerIndex": 3,
      "solution": "At constant velocity, acceleration $a = 0$, so $P$ must overcome BOTH the downhill weight component ($mg\\sin 30^\\circ$) AND kinetic friction pointing **down** the ramp ($f_k = \\mu_k N = \\mu_k mg\\cos 30^\\circ$): $$P = mg(\\sin 30^\\circ + \\mu_k\\cos 30^\\circ) = 15(9.81)(0.500 + 0.25 \\times 0.8660) = 105.4\\text{ N}$$",
      "calculatorTip": "Press `15 × 9.81 × (sin 30 + 0.25 × cos 30) = 105.4`. Moving **UP** $\\implies$ gravity AND friction BOTH pull down (`+` sign)!",
      "trap": "Choice A ($41.7\\text{ N}$) subtracts friction instead of adding; Choice B ($110.4\\text{ N}$) uses $N = mg$ instead of $mg\\cos 30^\\circ$; Choice C ($73.6\\text{ N}$) ignores friction."
    },
    {
      "id": "es45-14",
      "number": 14,
      "subtopic": "Work–Energy Theorem",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Work–Energy Theorem"
      ],
      "category": "Computation",
      "twistType": "Hanging Chain Center-of-Gravity Trap",
      "sourceTag": "Excel ESAS 04-1 Q15",
      "prompt": "A uniform steel cable chain of total length **$2.0\\text{ m}$** and total mass **$4.0\\text{ kg}$** lies on a smooth horizontal workbench with **$0.60\\text{ m}$** hanging freely over the edge. Using $g = 9.81\\text{ m/s}^2$, how much **work** is needed to pull the hanging portion completely onto the bench?",
      "choices": [
        "$3.53\\text{ J}$",
        "$7.06\\text{ J}$",
        "$11.77\\text{ J}$",
        "$23.54\\text{ J}$"
      ],
      "answerIndex": 0,
      "solution": "Only the **$0.60\\text{ m}$** hanging piece needs to be lifted. Its mass is proportional to its length fraction: $$m_{\\text{hang}} = 4.0\\left(\\frac{0.60}{2.0}\\right) = 1.20\\text{ kg}$$ Its center of gravity sits **halfway down** the hanging segment ($h_{\\text{cg}} = 0.60 / 2 = 0.30\\text{ m}$), so: $$W = m_{\\text{hang}}\\,g\\,h_{\\text{cg}} = (1.20)(9.81)(0.30) = 3.53\\text{ J}$$",
      "calculatorTip": "Memorize the hanging-chain shortcut: $W = m_{\\text{hang}} g (L_{\\text{hang}} / 2)$! Press `1.2 × 9.81 × 0.30 = 3.53`.",
      "trap": "Choice B ($7.06\\text{ J}$) lifts the hanging mass the full $0.60\\text{ m}$ instead of its midpoint $0.30\\text{ m}$; Choice C ($11.77\\text{ J}$) lifts the entire $4.0\\text{ kg}$ chain!"
    },
    {
      "id": "es45-15",
      "number": 15,
      "subtopic": "Impulse & Momentum",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Impulse & Momentum"
      ],
      "category": "Computation",
      "twistType": "Rebound Velocity Sign-Flip Trap",
      "sourceTag": "ESAS 04 Core",
      "prompt": "A **$0.40\\text{ kg}$** test ball flying horizontally at **$+25\\text{ m/s}$** strikes a rigid concrete wall and rebounds straight backward at **$-15\\text{ m/s}$**. If wall contact lasts **$0.020\\text{ s}$**, what is the magnitude of the **average force** exerted by the wall on the ball?",
      "choices": [
        "$200\\text{ N}$",
        "$800\\text{ N}$",
        "$500\\text{ N}$",
        "$16\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "Apply the **Impulse–Momentum Theorem** ($F_{\\text{avg}} \\Delta t = m(v_2 - v_1)$), keeping the **negative sign** on the rebound velocity: $$J = (0.40)(-15 - 25) = (0.40)(-40) = -16.0\\text{ N}\\cdot\\text{s}$$ Divide magnitude by impact duration $\\Delta t = 0.020\\text{ s}$: $$F_{\\text{avg}} = \\frac{16.0}{0.020} = 800\\text{ N}$$",
      "calculatorTip": "Reversing direction means speeds **ADD** in $|\\Delta v|$ ($25 + 15 = 40\\text{ m/s}$)! Press `0.40 × 40 ÷ 0.020 = 800`.",
      "trap": "Choice A ($200\\text{ N}$) subtracts $25 - 15 = 10\\text{ m/s}$ instead of accounting for direction reversal; Choice D ($16$) is impulse in $\\text{N}\\cdot\\text{s}$ without dividing by $\\Delta t$!"
    },
    {
      "id": "es45-16",
      "number": 16,
      "subtopic": "Coefficient of Restitution",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Coefficient of Restitution"
      ],
      "category": "Computation",
      "twistType": "Square-Root Bounce Height Trap",
      "sourceTag": "ESAS 04 Core",
      "prompt": "A steel bearing dropped from rest from a height of **$h_0 = 5.0\\text{ m}$** onto a massive fixed steel anvil rebounds to **$h_1 = 3.2\\text{ m}$** on its first bounce. What is the **coefficient of restitution ($e$)**, and how high will it reach on its **second bounce ($h_2$)**?",
      "choices": [
        "$e = 0.64$; $h_2 = 2.05\\text{ m}$",
        "$e = 0.80$; $h_2 = 2.56\\text{ m}$",
        "$e = 0.80$; $h_2 = 2.05\\text{ m}$",
        "$e = 0.64$; $h_2 = 1.31\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Because impact speed scales with $\\sqrt{h}$, the coefficient of restitution against a fixed floor is $e = \\sqrt{h_1 / h_0}$: $$e = \\sqrt{\\frac{3.2}{5.0}} = \\sqrt{0.64} = 0.80$$ Every subsequent bounce multiplies height by **$e^2$** ($0.64$), so the 2nd bounce reaches: $$h_2 = e^2 h_1 = (0.64)(3.2) = 2.048\\text{ m} \\approx 2.05\\text{ m}$$",
      "calculatorTip": "Memorize: **$e = \\sqrt{h_1 / h_0}$** (take the square root!), while **$h_n = e^{2n} h_0$** (square $e$ for every bounce)!",
      "trap": "Choice A & D report $h_1 / h_0 = 0.64$ as $e$ (forgetting the square root!); Choice B multiplies $h_1$ by $e$ instead of $e^2$!"
    },
    {
      "id": "es45-17",
      "number": 17,
      "subtopic": "Rotational Kinematics & Kinetics",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Rotational Kinematics & Kinetics"
      ],
      "category": "Engineering Application",
      "twistType": "Missing-Factor-of-2 Angular Kinetics",
      "sourceTag": "Excel ESAS 04-2 Q33",
      "prompt": "A motor flywheel with mass moment of inertia **$I = 12\\text{ kg}\\cdot\\text{m}^2$** accelerates uniformly from rest to **$\\omega = 20\\text{ rad/s}$** while turning through an angular displacement of **$\\theta = 25\\text{ rad}$**. What constant net **torque ($\\tau$)** was applied?",
      "choices": [
        "$192\\text{ N}\\cdot\\text{m}$",
        "$9.6\\text{ N}\\cdot\\text{m}$",
        "$48\\text{ N}\\cdot\\text{m}$",
        "$96\\text{ N}\\cdot\\text{m}$"
      ],
      "answerIndex": 3,
      "solution": "Find angular acceleration $\\alpha$ using $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$: $$\\alpha = \\frac{20^2 - 0}{2(25)} = \\frac{400}{50} = 8.0\\text{ rad/s}^2$$ Apply rotational kinetics $\\tau = I\\alpha$: $$\\tau = (12)(8.0) = 96\\text{ N}\\cdot\\text{m}$$ (Work-energy cross-check: $\\tau\\theta = \\tfrac{1}{2}I\\omega^2 \\implies \\tau = \\tfrac{1}{2}(12)(400)/25 = 96\\text{ N}\\cdot\\text{m}$!)",
      "calculatorTip": "Press `0.5 × 12 × 20^2 ÷ 25 = 96` (instant rotational work-energy shortcut: $\\tau = \\frac{1}{2}I\\omega^2 / \\theta$!).",
      "trap": "Choice A ($192\\text{ N}\\cdot\\text{m}$) forgets the `2` in $2\\alpha\\theta$; Choice B ($9.6\\text{ N}\\cdot\\text{m}$) forgets to square $\\omega = 20$."
    },
    {
      "id": "es45-18",
      "number": 18,
      "subtopic": "Axial & Punching Shear Stress",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Axial & Punching Shear Stress"
      ],
      "category": "Engineering Application",
      "twistType": "Punch Compression vs. Plate Shear Area",
      "sourceTag": "Excel ESAS 05 Q25",
      "prompt": "A cylindrical steel punch can safely sustain a maximum compressive stress of **$\\sigma_c = 600\\text{ MPa}$**. What is the **smallest circular hole diameter ($d$)** it can punch through a **$t = 12\\text{ mm}$** thick steel panelboard plate whose ultimate shear strength is **$\\tau_u = 300\\text{ MPa}$**?",
      "choices": [
        "$24.0\\text{ mm}$",
        "$6.0\\text{ mm}$",
        "$96.0\\text{ mm}$",
        "$12.0\\text{ mm}$"
      ],
      "answerIndex": 0,
      "solution": "The punch fails in **compression** over its circular cross-section ($A_c = \\tfrac{\\pi}{4}d^2$), while the plate shears around the cylindrical hole rim ($A_s = \\pi d t$). Equating forces ($P_{\\text{punch}} = P_{\\text{shear}}$): $$\\sigma_c\\left(\\frac{\\pi}{4}d^2\\right) = \\tau_u(\\pi d t) \\implies d_{\\min} = \\frac{4 t \\tau_u}{\\sigma_c} = \\frac{4(12)(300)}{600} = 24.0\\text{ mm}$$",
      "calculatorTip": "Memorize the punching-die shortcut: **$d_{\\min} = 4 t \\tau_u / \\sigma_c$**! Press `4 × 12 × 300 ÷ 600 = 24`.",
      "trap": "Choice B ($6.0\\text{ mm}$) drops the factor of `4` from $\\pi/4$; Choice C ($96.0\\text{ mm}$) flips $\\tau_u$ and $\\sigma_c$!"
    },
    {
      "id": "es45-19",
      "number": 19,
      "subtopic": "Hooke's Law & Self-Weight Stretch",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Hooke's Law & Self-Weight Stretch"
      ],
      "category": "Computation",
      "twistType": "Hanging Rod Half-Weight Factor Trap",
      "sourceTag": "Excel ESAS 05 Q13 & Q23",
      "prompt": "A uniform **$L = 30\\text{ m}$** steel riser rod ($\\rho = 7{,}850\\text{ kg/m}^3$, $E = 200\\text{ GPa}$) hangs vertically from a ceiling bracket with **no load attached at its bottom tip**. Using $g = 9.81\\text{ m/s}^2$, how much does the rod elongate under **its own weight**?",
      "choices": [
        "$0.347\\text{ mm}$",
        "$0.173\\text{ mm}$",
        "$0.087\\text{ mm}$",
        "Cannot be determined without knowing the cross-sectional area $A$"
      ],
      "answerIndex": 1,
      "solution": "Because tension grows linearly from $0$ at the free bottom end to $W = \\rho g A L$ at the top ceiling, average axial force is $W/2$, so area **$A$ cancels out completely**: $$\\delta_{\\text{self}} = \\frac{W L}{2 A E} = \\frac{\\rho g L^2}{2 E} = \\frac{(7{,}850)(9.81)(30^2)}{2(200 \\times 10^9)} = 1.733 \\times 10^{-4}\\text{ m} = 0.173\\text{ mm}$$",
      "calculatorTip": "Press `7850 × 9.81 × 30^2 ÷ (2 × 200e9) × 1000 = 0.173 mm`. Notice diameter/area is NEVER needed for pure self-weight stretch!",
      "trap": "Choice A ($0.347\\text{ mm}$) forgets the factor of `2` in the denominator; Choice D wrongly thinks area $A$ is required."
    },
    {
      "id": "es45-20",
      "number": 20,
      "subtopic": "Composite Axial Members",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Composite Axial Members"
      ],
      "category": "Engineering Application",
      "twistType": "Parallel Strain Compatibility",
      "sourceTag": "Excel ESAS 05 Q15",
      "prompt": "A **$2.0\\text{ m}$** long composite post consists of a steel core ($A_s = 2{,}000\\text{ mm}^2$, $E_s = 200\\text{ GPa}$) tightly bonded inside a bronze sleeve ($A_b = 3{,}000\\text{ mm}^2$, $E_b = 100\\text{ GPa}$). What total compressive axial load **$P$** shortens the combined post by **$\\delta = 1.0\\text{ mm}$**?",
      "choices": [
        "$200\\text{ kN}$",
        "$150\\text{ kN}$",
        "$350\\text{ kN}$",
        "$500\\text{ kN}$"
      ],
      "answerIndex": 2,
      "solution": "Because both materials compress together in **parallel**, they share the exact same shortening $\\delta = 1.0\\text{ mm}$ over $L = 2{,}000\\text{ mm}$ (strain $\\varepsilon = 1.0 / 2{,}000 = 5 \\times 10^{-4}$), and their forces add ($P = P_s + P_b$): $$P_s = \\varepsilon E_s A_s = (5 \\times 10^{-4})(200{,}000)(2{,}000) = 200{,}000\\text{ N} = 200\\text{ kN}$$ $$P_b = \\varepsilon E_b A_b = (5 \\times 10^{-4})(100{,}000)(3{,}000) = 150{,}000\\text{ N} = 150\\text{ kN}$$ $$P = 200 + 150 = 350\\text{ kN}$$",
      "calculatorTip": "Remember $1\\text{ GPa} = 1{,}000\\text{ MPa} = 1\\text{ kN/mm}^2$! Compute strain `1 ÷ 2000 = 0.0005`, then `0.0005 × (200×2000 + 100×3000) = 350 kN`.",
      "trap": "Choice A ($200\\text{ kN}$) and Choice B ($150\\text{ kN}$) only account for one material; Choice D ($500\\text{ kN}$) applies steel's $200\\text{ GPa}$ to the bronze sleeve too."
    },
    {
      "id": "es45-21",
      "number": 21,
      "subtopic": "Thermal Stress",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Thermal Stress"
      ],
      "category": "Computation",
      "twistType": "Constrained Heating Sign & Free-Expansion Trap",
      "sourceTag": "Excel ESAS 05 Q05 & Q23",
      "prompt": "A continuous steel crane rail ($\\alpha = 12 \\times 10^{-6}/^\\circ\\text{C}$, $E = 200\\text{ GPa}$) is welded solidly between immovable end stops with **zero expansion gap**. If afternoon sunlight heats the rail by **$\\Delta T = +25^\\circ\\text{C}$**, what thermal stress develops in the rail?",
      "choices": [
        "$60.0\\text{ MPa}$ tension",
        "$0\\text{ MPa}$ (thermal heating never causes stress)",
        "$120.0\\text{ MPa}$ compression",
        "$60.0\\text{ MPa}$ compression"
      ],
      "answerIndex": 3,
      "solution": "Because the rigid end stops **block** the rail from expanding freely, thermal stress develops independently of rail length: $$\\sigma_T = E \\alpha \\Delta T = (200{,}000\\text{ MPa})(12 \\times 10^{-6}/^\\circ\\text{C})(25^\\circ\\text{C}) = 60.0\\text{ MPa}$$ Because the rail tries to grow longer and the end stops push **inward** to hold it back, the stress is **COMPRESSION**!",
      "calculatorTip": "Lock in the sign pair: **Blocked Heating = COMPRESSION**; **Blocked Cooling = TENSION**; **Free Expansion = ZERO stress**!",
      "trap": "Choice A ($60.0\\text{ MPa}$ tension) flips the stress sign (that's for constrained **cooling**!); Choice B confuses blocked rails with a free-expanding rod."
    },
    {
      "id": "es45-22",
      "number": 22,
      "subtopic": "Poisson's Ratio & Elastic Constants",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Poisson's Ratio & Elastic Constants"
      ],
      "category": "Computation",
      "twistType": "E-G-ν Identity Rearrangement",
      "sourceTag": "ESAS 05 Core",
      "prompt": "Lab tensile and torsion tests on an isotropic metal alloy give Young's modulus **$E = 210\\text{ GPa}$** and shear modulus (modulus of rigidity) **$G = 84\\text{ GPa}$**. What is the alloy's **Poisson's ratio ($\\nu$)**?",
      "choices": [
        "$0.25$",
        "$0.40$",
        "$0.50$",
        "$1.50$"
      ],
      "answerIndex": 0,
      "solution": "Use the fundamental isotropic elastic relation $E = 2 G(1 + \\nu)$: $$1 + \\nu = \\frac{E}{2 G} = \\frac{210}{2(84)} = \\frac{210}{168} = 1.25 \\implies \\nu = 1.25 - 1 = 0.25$$",
      "calculatorTip": "Press `210 ÷ (2 × 84) - 1 = 0.25`. Sanity check: for all normal engineering metals, $\\nu$ MUST sit strictly between `0` and `0.5` (instantly killing Choice D = `1.50`!).",
      "trap": "Choice D ($1.50$) forgets the `2` in $2G(1 + \\nu)$ ($210/84 - 1 = 1.50$, physically impossible for an isotropic solid!)."
    },
    {
      "id": "es45-23",
      "number": 23,
      "subtopic": "Thin-Walled Pressure Vessels",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Thin-Walled Pressure Vessels"
      ],
      "category": "Computation",
      "twistType": "Hoop vs. Longitudinal Design Trap",
      "sourceTag": "Excel ESAS 05 Q01 & Q07",
      "prompt": "A thin-walled **cylindrical** compressed-air tank has an inner diameter of **$d = 600\\text{ mm}$** and wall thickness **$t = 15\\text{ mm}$**. If the allowable tensile stress in the steel wall is **$120\\text{ MPa}$**, what is the **maximum safe internal pressure ($p$)** the tank can hold?",
      "choices": [
        "$12.0\\text{ MPa}$",
        "$6.0\\text{ MPa}$",
        "$3.0\\text{ MPa}$",
        "$9.0\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "In a cylindrical pressure vessel, **hoop (circumferential) stress** ($\\sigma_h = pd/(2t)$) is **TWICE** longitudinal stress ($\\sigma_L = pd/(4t)$), so hoop stress ALWAYS governs the safe pressure limit: $$\\sigma_h = \\frac{p d}{2 t} \\implies p_{\\max} = \\frac{2 t \\sigma_{\\text{allow}}}{d} = \\frac{2(15)(120)}{600} = 6.0\\text{ MPa}$$",
      "calculatorTip": "Press `2 × 15 × 120 ÷ 600 = 6.0`. Always design cylinders using **hoop stress** ($2t$), NEVER longitudinal ($4t$)!",
      "trap": "Choice A ($12.0\\text{ MPa}$) uses the longitudinal/spherical formula $pd/(4t)$—which overstresses the hoop walls to $240\\text{ MPa}$ and bursts the tank lengthwise! Choice C ($3.0\\text{ MPa}$) confuses diameter $d$ with radius $r$ in $pr/t$."
    },
    {
      "id": "es45-24",
      "number": 24,
      "subtopic": "Torsion Shear Stress",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Torsion Shear Stress"
      ],
      "category": "Computation",
      "twistType": "16T/(πd³) Diameter vs. Radius Trap",
      "sourceTag": "Excel ESAS 05 Q16 & Q19",
      "prompt": "A solid circular generator drive shaft of diameter **$d = 50\\text{ mm}$** transmits a steady twisting torque of **$T = 2.5\\text{ kN}\\cdot\\text{m}$**. What is the **maximum shear stress ($\\tau_{\\max}$)** at the outer surface of the shaft?",
      "choices": [
        "$203.72\\text{ MPa}$",
        "$50.93\\text{ MPa}$",
        "$101.86\\text{ MPa}$",
        "$814.87\\text{ MPa}$"
      ],
      "answerIndex": 2,
      "solution": "For a solid circular shaft ($J = \\tfrac{\\pi}{32}d^4$, $r = d/2$), maximum outer-surface torsional shear stress is $\\tau_{\\max} = \\dfrac{16 T}{\\pi d^3}$: $$\\tau_{\\max} = \\frac{16(2{,}500\\text{ N}\\cdot\\text{m})}{\\pi(0.05\\text{ m})^3} = \\frac{40{,}000}{3.927 \\times 10^{-4}} = 101.86 \\times 10^6\\text{ Pa} = 101.86\\text{ MPa}$$",
      "calculatorTip": "Press `16 × 2500 ÷ (π × 0.05^3) ÷ 1e6 = 101.86` (or in mm: `16 × 2.5e6 ÷ (π × 50^3) = 101.86 MPa`).",
      "trap": "Choice A ($203.72\\text{ MPa}$) uses $32$ instead of $16$ in the numerator; Choice D ($814.87\\text{ MPa}$) plugs radius $r = 0.025\\text{ m}$ into $d^3$!"
    },
    {
      "id": "es45-25",
      "number": 25,
      "subtopic": "Torsion Angle of Twist",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Torsion Angle of Twist"
      ],
      "category": "Computation",
      "twistType": "Radians-to-Degrees Twist Trap",
      "sourceTag": "Excel ESAS 05 Q03 & Q17",
      "prompt": "A solid steel drive shaft of diameter **$d = 60\\text{ mm}$** and length **$L = 4.0\\text{ m}$** ($G = 80\\text{ GPa}$) carries a torque of **$T = 3.0\\text{ kN}\\cdot\\text{m}$**. What is the total **angle of twist ($\\theta$)** in **degrees**?",
      "choices": [
        "$0.12^\\circ$",
        "$13.51^\\circ$",
        "$3.38^\\circ$",
        "$6.75^\\circ$"
      ],
      "answerIndex": 3,
      "solution": "First compute polar moment of inertia $J = \\dfrac{\\pi d^4}{32}$: $$J = \\frac{\\pi(0.06)^4}{32} = 1.2723 \\times 10^{-6}\\text{ m}^4$$ Now compute angle of twist $\\theta = \\dfrac{T L}{J G}$ (which comes out strictly in **RADIANS**!) and convert to degrees: $$\\theta = \\frac{(3{,}000)(4.0)}{(1.2723 \\times 10^{-6})(80 \\times 10^9)} = 0.11789\\text{ rad} \\times \\frac{180^\\circ}{\\pi} = 6.75^\\circ$$",
      "calculatorTip": "One-shot keystroke for solid shafts: `(32 × T × L) ÷ (π × d^4 × G) × 180 ÷ π` $\\to$ `6.75°`!",
      "trap": "Choice A ($0.12^\\circ$) reports the raw radian value without converting to degrees; Choice B ($13.51^\\circ$) uses bending inertia $\\pi d^4 / 64$ instead of polar $J = \\pi d^4 / 32$!"
    },
    {
      "id": "es45-26",
      "number": 26,
      "subtopic": "Helical Springs",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Helical Springs"
      ],
      "category": "Computation",
      "twistType": "Coil-Radius³ vs. Wire-Diameter⁴ Formula",
      "sourceTag": "Excel ESAS 05 Q04",
      "prompt": "A close-coiled helical spring is wound with **$n = 20$** active turns of **$d = 10\\text{ mm}$** diameter steel wire ($G = 80\\text{ GPa}$) at a mean coil radius of **$R = 80\\text{ mm}$**. How much does the spring elongate under an axial load of **$P = 500\\text{ N}$**?",
      "choices": [
        "$409.6\\text{ mm}$",
        "$204.8\\text{ mm}$",
        "$51.2\\text{ mm}$",
        "$819.2\\text{ mm}$"
      ],
      "answerIndex": 0,
      "solution": "Apply the close-coiled helical spring deflection formula $\\delta = \\dfrac{64 P R^3 n}{G d^4}$ (keep $R$ = coil radius, $d$ = wire diameter): $$\\delta = \\frac{64(500)(0.08^3)(20)}{(80 \\times 10^9)(0.01^4)} = \\frac{327.68}{800} = 0.4096\\text{ m} = 409.6\\text{ mm}$$",
      "calculatorTip": "Watch `64 P R^3 n / (G d^4)` vs. `8 P D^3 n / (G d^4)` (since $D = 2R \\implies D^3 = 8R^3$)! Here $R = 80\\text{ mm}$ is radius, so use **`64`**!",
      "trap": "Choice C ($51.2\\text{ mm}$) plugs coil radius $R$ into the coil-diameter formula $8 P D^3 n / (G d^4)$ (off by $8\\times$!); Choice B ($204.8\\text{ mm}$) uses `32` instead of `64`."
    },
    {
      "id": "es45-27",
      "number": 27,
      "subtopic": "Beam Bending (Flexure)",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Beam Bending (Flexure)"
      ],
      "category": "Computation",
      "twistType": "Section Modulus Orientation & Moment Trap",
      "sourceTag": "ESAS 05 Core",
      "prompt": "A simply supported rectangular timber beam of span **$L = 6.0\\text{ m}$**, width **$b = 100\\text{ mm}$**, and vertical depth **$h = 300\\text{ mm}$** carries a concentrated center load of **$P = 24\\text{ kN}$**. What is the **maximum bending normal stress ($\\sigma_{\\max}$)** in the beam?",
      "choices": [
        "$72.0\\text{ MPa}$",
        "$24.0\\text{ MPa}$",
        "$12.0\\text{ MPa}$",
        "$96.0\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "For a simply supported beam with a mid-span point load $P$, maximum bending moment is $M_{\\max} = \\dfrac{P L}{4}$: $$M_{\\max} = \\frac{(24\\text{ kN})(6.0\\text{ m})}{4} = 36\\text{ kN}\\cdot\\text{m} = 36{,}000\\text{ N}\\cdot\\text{m}$$ Compute rectangular section modulus $S = \\dfrac{b h^2}{6}$ (depth $h$ gets squared!): $$S = \\frac{(0.10)(0.30^2)}{6} = 1.5 \\times 10^{-3}\\text{ m}^3 \\implies \\sigma_{\\max} = \\frac{M_{\\max}}{S} = \\frac{36{,}000}{1.5 \\times 10^{-3}} = 24.0\\text{ MPa}$$",
      "calculatorTip": "Press `(24000 × 6 ÷ 4) ÷ (0.10 × 0.30^2 ÷ 6) ÷ 1e6 = 24.0`. Always square the **vertical depth $h$**!",
      "trap": "Choice A ($72.0\\text{ MPa}$) swaps $b$ and $h$ in $S = bh^2/6$ (laying the beam flat!); Choice C ($12.0\\text{ MPa}$) uses the uniform-load formula $PL/8$; Choice D ($96.0\\text{ MPa}$) uses cantilever $PL$."
    },
    {
      "id": "es45-28",
      "number": 28,
      "subtopic": "Transverse Shear in Beams",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Transverse Shear in Beams"
      ],
      "category": "Computation",
      "twistType": "1.5x Neutral-Axis Peak Trap",
      "sourceTag": "ESAS 05 Core",
      "prompt": "A solid rectangular steel beam ($b = 80\\text{ mm}$ wide by $h = 200\\text{ mm}$ deep) carries a vertical shear force of **$V = 48\\text{ kN}$**. What is the **maximum transverse shear stress ($\\tau_{\\max}$)**, and **where** on the cross-section does it occur?",
      "choices": [
        "$3.0\\text{ MPa}$ at the outer top and bottom edges",
        "$3.0\\text{ MPa}$ uniformly across the entire cross-section",
        "$4.5\\text{ MPa}$ at the neutral axis",
        "$4.5\\text{ MPa}$ at the outer top and bottom edges"
      ],
      "answerIndex": 2,
      "solution": "For a solid rectangular beam, transverse shear stress follows a parabolic profile that is **zero at the top and bottom edges** and peaks at **$1.5\\times$ the average shear right at the neutral axis**: $$\\tau_{\\text{avg}} = \\frac{V}{A} = \\frac{48{,}000\\text{ N}}{(80\\text{ mm})(200\\text{ mm})} = 3.0\\text{ MPa}$$ $$\\tau_{\\max} = \\frac{3}{2}\\tau_{\\text{avg}} = 1.5(3.0) = 4.5\\text{ MPa} \\quad (\\text{at the neutral axis})$$",
      "calculatorTip": "Memorize the two exact beam shear multipliers at the **neutral axis**: **Rectangle = $3V/(2A) = 1.5\\tau_{\\text{avg}}$**; **Circle = $4V/(3A) = 1.333\\tau_{\\text{avg}}$**!",
      "trap": "Choice A & B forget the $3/2$ factor; Choice D places maximum shear at the outer edges (that's where **bending** peaks—shear is $0$ at outer edges!)."
    },
    {
      "id": "es45-29",
      "number": 29,
      "subtopic": "Mohr's Circle & Principal Stresses",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Mohr's Circle & Principal Stresses"
      ],
      "category": "Computation",
      "twistType": "Compressive Sign-Convention Trap",
      "sourceTag": "ESAS 05 Core",
      "prompt": "A stressed steel plate element experiences **$\\sigma_x = +90\\text{ MPa}$** (tension), **$\\sigma_y = -30\\text{ MPa}$** (compression), and in-plane shear **$\\tau_{xy} = 80\\text{ MPa}$**. Using Mohr's circle, find the **principal stresses ($\\sigma_1, \\sigma_2$)** and **maximum in-plane shear stress ($\\tau_{\\max}$)**.",
      "choices": [
        "$\\sigma_1 = 145.4\\text{ MPa}$, $\\sigma_2 = -25.4\\text{ MPa}$, $\\tau_{\\max} = 85.4\\text{ MPa}$",
        "$\\sigma_1 = 170\\text{ MPa}$, $\\sigma_2 = -110\\text{ MPa}$, $\\tau_{\\max} = 140\\text{ MPa}$",
        "$\\sigma_1 = 110\\text{ MPa}$, $\\sigma_2 = -50\\text{ MPa}$, $\\tau_{\\max} = 80\\text{ MPa}$",
        "$\\sigma_1 = 130\\text{ MPa}$, $\\sigma_2 = -70\\text{ MPa}$, $\\tau_{\\max} = 100\\text{ MPa}$"
      ],
      "answerIndex": 3,
      "solution": "Keep the **minus sign** on compressive $\\sigma_y = -30\\text{ MPa}$! Compute Mohr's circle center $C$ and radius $R$: $$C = \\frac{\\sigma_x + \\sigma_y}{2} = \\frac{90 + (-30)}{2} = 30\\text{ MPa}$$ $$R = \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2} = \\sqrt{\\left(\\frac{90 - (-30)}{2}\\right)^2 + 80^2} = \\sqrt{60^2 + 80^2} = 100\\text{ MPa}$$ Thus $\\tau_{\\max} = R = 100\\text{ MPa}$, $\\sigma_1 = 30 + 100 = 130\\text{ MPa}$, and $\\sigma_2 = 30 - 100 = -70\\text{ MPa}$!",
      "calculatorTip": "Watch the double negative inside $\\sigma_x - \\sigma_y$: `90 - (-30) = 120`, half is `60`, and `60–80–100` is a clean 3-4-5 right triangle!",
      "trap": "Choice A ($145.4, -25.4$) drops the minus sign on compressive $\\sigma_y = -30\\text{ MPa}$; Choice C thinks $\\tau_{\\max} = \\tau_{xy} = 80\\text{ MPa}$."
    },
    {
      "id": "es45-30",
      "number": 30,
      "subtopic": "Euler Column Buckling",
      "path": [
        "ESAS",
        "Engineering Mechanics & Strength of Materials",
        "Euler Column Buckling"
      ],
      "category": "Engineering Application",
      "twistType": "Weak-Axis I_min Buckling Trap",
      "sourceTag": "ESAS 05 Core",
      "prompt": "An unbraced **$L = 4.0\\text{ m}$** long pinned-pinned ($K = 1.0$) steel column ($E = 200\\text{ GPa}$) has a solid rectangular cross-section of **$50\\text{ mm} \\times 100\\text{ mm}$**. What is its **Euler critical buckling load ($P_{cr}$)**?",
      "choices": [
        "$128.51\\text{ kN}$",
        "$514.04\\text{ kN}$",
        "$32.13\\text{ kN}$",
        "$257.02\\text{ kN}$"
      ],
      "answerIndex": 0,
      "solution": "An unbraced column ALWAYS buckles sideways about its **weakest axis ($I_{\\min}$)**—where the **smaller** dimension ($50\\text{ mm}$) is cubed! $$I_{\\min} = \\frac{(0.10)(0.05)^3}{12} = 1.0417 \\times 10^{-6}\\text{ m}^4$$ Now apply Euler's buckling formula with $L_e = K L = 1.0(4.0) = 4.0\\text{ m}$: $$P_{cr} = \\frac{\\pi^2 E I_{\\min}}{L_e^2} = \\frac{\\pi^2(200 \\times 10^9)(1.0417 \\times 10^{-6})}{4.0^2} = 128{,}511\\text{ N} = 128.51\\text{ kN}$$",
      "calculatorTip": "Press `π^2 × 200e9 × (0.10 × 0.05^3 ÷ 12) ÷ 4^2 ÷ 1000 = 128.51 kN`. Always cube the **SMALLER** side for unbraced columns!",
      "trap": "Choice B ($514.04\\text{ kN}$) uses the strong axis $I_{\\max} = \\tfrac{1}{12}(0.05)(0.10^3)$ (overpredicts safe load by $4\\times$!); Choice C ($32.13\\text{ kN}$) uses cantilever $K = 2.0$ instead of pinned-pinned $K = 1.0$."
    }
  ]
});
