window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_math06_07_calculus",
  "title": "Math 06–07: Differential & Integral Calculus",
  "shortTitle": "Math 06–07: Diff & Integ Calc",
  "subject": "Mathematics",
  "weekTag": "Top-1 Mastery Pack",
  "recommendedMinutes": 45,
  "description": "30 Python-verified REE board-exam questions covering Differential Calculus (limits, L'Hôpital, chain/implicit/log derivatives, tangents/normals, curvature, cylinder/boat/beam optimization, related rates) and Integral Calculus (substitution, parts, trig sub, partial fractions, Wallis's formula, improper integrals, areas, washer/shell volumes, Pappus's theorems, arc length, centroids, moments of inertia).",
  "codes": {
    "Differential & Integral Calculus": "Math 06–07"
  },
  "questions": [
    {
      "id": "m67-01",
      "number": 1,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Double L'Hôpital Trig Limit",
      "sourceTag": "Excel Math 08 — Diff Calc Q4 Style",
      "prompt": "Evaluate the limit $$\\lim_{x \\to 0} \\frac{1 - \\cos(6x)}{x^2}$$",
      "choices": [
        "$6$",
        "$12$",
        "$36$",
        "$18$"
      ],
      "answerIndex": 3,
      "solution": "Direct substitution gives $\\frac{1 - 1}{0} = \\frac{0}{0}$, so apply L'Hôpital's Rule twice: $$\\lim_{x \\to 0} \\frac{1 - \\cos(6x)}{x^2} = \\lim_{x \\to 0} \\frac{6\\sin(6x)}{2x} = \\lim_{x \\to 0} \\frac{36\\cos(6x)}{2} = \\frac{36(1)}{2} = 18$$ Shortcut: $\\lim_{x \\to 0}\\frac{1 - \\cos(ax)}{x^2} = \\frac{a^2}{2} = \\frac{36}{2} = 18$.",
      "calculatorTip": "In RAD mode, plug $x = 0.001$: `(1 - cos(0.006)) ÷ 0.001^2 = 17.9999` $\\to$ `18`.",
      "trap": "Choice C ($36$) forgets to divide by $2$ from $\\frac{d^2}{dx^2}(x^2) = 2$; Choice A ($6$) forgets to square the inner Chain Rule factor!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Limits & L'Hôpital's Rule"
      ]
    },
    {
      "id": "m67-02",
      "number": 2,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Indeterminate Power 1^∞",
      "sourceTag": "Excel Math 08 — Diff Calc Limits",
      "prompt": "Evaluate the exact exponential limit $$\\lim_{x \\to \\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$$",
      "choices": [
        "$e^3$",
        "$e^5$",
        "$1$",
        "$e^6$"
      ],
      "answerIndex": 3,
      "solution": "Direct substitution gives the indeterminate form $1^\\infty$. Take the natural log: $$\\ln L = \\lim_{x \\to \\infty} 2x \\ln\\!\\left(1 + \\frac{3}{x}\\right) = \\lim_{x \\to \\infty} \\frac{2\\ln(1 + 3/x)}{1/x}$$ Applying L'Hôpital's Rule gives $\\lim_{x \\to \\infty} \\frac{2\\cdot(-3/x^2)/(1 + 3/x)}{-1/x^2} = 6$, so $L = e^6 \\approx 403.43$. Shortcut: $\\lim (1 + a/x)^{bx} = e^{ab} = e^{3 \\times 2} = e^6$.",
      "calculatorTip": "Test $x = 10{,}000$: `(1 + 3/10000)^20000 = 403.25`, matching `e^6 = 403.43`!",
      "trap": "Choice C ($1$) wrongly treats $1^\\infty$ as exact $1$; Choice B ($e^5$) adds $3 + 2$ instead of multiplying $3 \\times 2$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Limits & L'Hôpital's Rule"
      ]
    },
    {
      "id": "m67-03",
      "number": 3,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "Non-Indeterminate L'Hôpital Trap",
      "sourceTag": "Board Exam Concept Check",
      "prompt": "A student attempts to evaluate $\\lim_{x \\to 1} \\frac{x^2 + 5}{x + 1}$ by differentiating numerator and denominator separately via L'Hôpital's Rule and gets $\\frac{2(1)}{1} = 2$. Why is this answer **wrong**, and what is the true limit?",
      "choices": [
        "The Quotient Rule should have been used instead; true limit is $1$.",
        "Direct substitution is NOT an indeterminate form ($\\frac{6}{2}$), so L'Hôpital's Rule does not apply; true limit is $3$.",
        "L'Hôpital's Rule only applies as $x \\to 0$ or $x \\to \\infty$; true limit is $3$.",
        "The answer $2$ is actually correct because both functions are differentiable at $x = 1$."
      ],
      "answerIndex": 1,
      "solution": "Always plug in first! At $x = 1$, $\\frac{1^2 + 5}{1 + 1} = \\frac{6}{2} = 3$. Because direct substitution gives a finite determinate fraction ($\\frac{6}{2}$, NOT $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$), **L'Hôpital's Rule is invalid** here and produces a bogus result ($2 \\ne 3$).",
      "calculatorTip": "Rule #1 of limits: ALWAYS plug $x = c$ in first before taking a single derivative!",
      "trap": "Choice C is a subtle trap—L'Hôpital works at ANY finite point $x \\to c$ (like $x \\to 1$), PROVIDED substitution gives $0/0$ or $\\infty/\\infty$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Limits & L'Hôpital's Rule"
      ]
    },
    {
      "id": "m67-04",
      "number": 4,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Log-Simplification Speedhack",
      "sourceTag": "Excel Math 08 — Diff Calc",
      "prompt": "Find the exact value of $\\frac{dy}{dx}$ at $x = \\frac{1}{2}$ for the function $$y = \\ln\\!\\sqrt{\\frac{1 + x}{1 - x}}$$",
      "choices": [
        "$\\frac{2}{3}$",
        "$2$",
        "$\\frac{3}{4}$",
        "$\\frac{4}{3}$"
      ],
      "answerIndex": 3,
      "solution": "Expand using logarithm laws BEFORE differentiating: $$y = \\frac{1}{2}\\ln(1 + x) - \\frac{1}{2}\\ln(1 - x)$$ Now differentiate cleanly (watch the chain rule minus sign on $1 - x$!): $$\\frac{dy}{dx} = \\frac{1}{2}\\left(\\frac{1}{1 + x} - \\frac{-1}{1 - x}\\right) = \\frac{1}{2}\\left(\\frac{2}{1 - x^2}\\right) = \\frac{1}{1 - x^2}$$ Plugging in $x = \\frac{1}{2}$ gives $\\frac{1}{1 - 1/4} = \\frac{4}{3}$.",
      "calculatorTip": "Use the calculator's `d/dx` key at $x = 0.5$: `d/dx(ln(√((1+X)/(1-X))), 0.5) = 1.3333 = 4/3`!",
      "trap": "Forgetting the inner derivative $-1$ on $\\frac{d}{dx}\\ln(1 - x) = \\frac{-1}{1 - x}$ turns the sum into a difference and destroys the answer!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differentiation Rules"
      ]
    },
    {
      "id": "m67-05",
      "number": 5,
      "subtopic": "Logarithmic Differentiation",
      "category": "Computation",
      "twistType": "Variable-to-Variable Exponent",
      "sourceTag": "Excel Math 08 — Diff Calc",
      "prompt": "If $y = x^{2x}$ for $x > 0$, find the exact value of $\\frac{dy}{dx}$ at $x = 1$.",
      "choices": [
        "$0$",
        "$1$",
        "$2$",
        "$4$"
      ],
      "answerIndex": 2,
      "solution": "Because $x$ sits in BOTH the base and the exponent, take $\\ln$ of both sides first: $$\\ln y = 2x \\ln x$$ Differentiate implicitly with respect to $x$: $$\\frac{1}{y}\\frac{dy}{dx} = 2\\ln x + 2x\\left(\\frac{1}{x}\\right) = 2(1 + \\ln x) \\implies \\frac{dy}{dx} = 2 x^{2x}(1 + \\ln x)$$ At $x = 1$ ($\\ln 1 = 0, 1^2 = 1$): $y'(1) = 2(1)(1 + 0) = 2$.",
      "calculatorTip": "Press `d/dx(X^(2X), 1) = 2`.",
      "trap": "Choice A ($0$) comes from wrongly using the exponential rule $2 x^{2x}\\ln x$ (missing the $+1$ term from differentiating $2x$); NEVER skip taking $\\ln$ first!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Logarithmic Differentiation"
      ]
    },
    {
      "id": "m67-06",
      "number": 6,
      "subtopic": "Tangent & Normal Lines",
      "category": "Computation",
      "twistType": "Normal vs. Tangent Trap",
      "sourceTag": "Excel Math 08 — Diff Calc",
      "prompt": "Find the equation of the **normal line** to the curve $y = x^3 - 2x + 4$ at the point where $x = 1$.",
      "choices": [
        "$x - y + 2 = 0$",
        "$x + y - 4 = 0$",
        "$x + y - 2 = 0$",
        "$2x + y - 5 = 0$"
      ],
      "answerIndex": 1,
      "solution": "At $x_0 = 1$, $y_0 = 1^3 - 2(1) + 4 = 3$, so the point on the curve is $(1, 3)$. The tangent slope is $m_T = y'(1) = [3x^2 - 2]_{x=1} = 1$. The **normal** line is perpendicular to the tangent, so $m_N = -\\frac{1}{m_T} = -1$: $$y - 3 = -1(x - 1) \\implies x + y - 4 = 0$$",
      "calculatorTip": "Quick check: plug $(1, 3)$ into every choice—only B ($1+3-4=0$) and A ($1-3+2=0$) pass through $(1,3)$, and B has slope $-1$ (normal) while A has slope $+1$ (tangent)!",
      "trap": "Choice A ($x - y + 2 = 0$) is the **tangent line**—planted specifically for students who forget to take the negative reciprocal $-1/m_T$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Tangent & Normal Lines"
      ]
    },
    {
      "id": "m67-07",
      "number": 7,
      "subtopic": "Curvature & Radius of Curvature",
      "category": "Computation",
      "twistType": "Exponent 3/2 & Reciprocal Check",
      "sourceTag": "Excel Math 08 — Diff Calc",
      "prompt": "Find the **radius of curvature $\\rho$** of the parabola $y = x^2$ at the point $(1, 1)$.",
      "choices": [
        "$0.18$",
        "$1.12$",
        "$5.59$",
        "$11.18$"
      ],
      "answerIndex": 2,
      "solution": "Differentiate twice: $y' = 2x \\implies y'(1) = 2$, and $y'' = 2$. Plug into the radius of curvature formula: $$\\rho = \\frac{\\left[1 + (y')^2\\right]^{3/2}}{|y''|} = \\frac{(1 + 2^2)^{3/2}}{2} = \\frac{5^{3/2}}{2} = \\frac{5\\sqrt{5}}{2} = 5.59$$",
      "calculatorTip": "Press `(1 + 2^2)^1.5 ÷ 2 = 5.5902`.",
      "trap": "Choice A ($0.18$) is the **curvature $\\kappa = 1/\\rho$** (upside down!); Choice B ($1.12$) uses exponent $1/2$ instead of $3/2$; Choice D ($11.18$) forgets to divide by $y'' = 2$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Curvature & Radius of Curvature"
      ]
    },
    {
      "id": "m67-08",
      "number": 8,
      "subtopic": "Maxima, Minima & Inflection",
      "category": "Concept/Twist",
      "twistType": "Inconclusive Second Derivative",
      "sourceTag": "Board Exam Concept Check",
      "prompt": "For the function $f(x) = x^4$, both $f'(0) = 0$ and $f''(0) = 0$. Which statement accurately describes the point $(0, 0)$?",
      "choices": [
        "It is a local minimum and NOT an inflection point, because $f''(x) = 12x^2 > 0$ on both sides of $x = 0$.",
        "It is a local maximum because $f'(0) = 0$.",
        "It is an inflection point because $f''(0) = 0$.",
        "It is neither an extremum nor an inflection point."
      ],
      "answerIndex": 0,
      "solution": "An **inflection point** requires concavity ($f''$) to **change sign** across $x = 0$. Here $f''(x) = 12x^2$ stays strictly positive on BOTH the left ($x < 0$) and right ($x > 0$), so concavity never flips! Meanwhile $f'(x) = 4x^3$ changes from negative to positive, proving $(0, 0)$ is a **local (and global) minimum**.",
      "calculatorTip": "Check signs around $x = 0$: $f(-0.1) = +0.0001$, $f(0) = 0$, $f(+0.1) = +0.0001$ — clearly the bottom of a U-valley!",
      "trap": "Choice C is the classic calculus myth that '$f''(c) = 0$ automatically means inflection point'—ALWAYS test whether $f''$ actually changes sign!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Maxima, Minima & Inflection"
      ]
    },
    {
      "id": "m67-09",
      "number": 9,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Closed vs. Open Cylinder Ratio",
      "sourceTag": "Excel Diff Calc / Apr 2025 Pattern",
      "prompt": "A **closed** cylindrical steel storage tank (including both top and bottom circular lids) must hold a fixed volume of $54\\pi\\text{ m}^3$. To **minimize total sheet-metal surface area**, what should be the tank's height $h$?",
      "choices": [
        "$3.00\\text{ m}$",
        "$3.78\\text{ m}$",
        "$6.00\\text{ m}$",
        "$9.00\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "For a **closed** right circular cylinder ($S = 2\\pi r^2 + 2\\pi r h$) at fixed volume $V = \\pi r^2 h$, setting $dS/dr = 0$ yields the classic optimal proportion **$h = 2r$** (height equals diameter). Substitute $h = 2r$ into $V = 54\\pi$: $$\\pi r^2(2r) = 54\\pi \\implies 2r^3 = 54 \\implies r^3 = 27 \\implies r = 3\\text{ m}$$ Therefore **$h = 2r = 6.00\\text{ m}$**.",
      "calculatorTip": "Closed cylinder shortcut: $r = \\sqrt[3]{V/(2\\pi)} = \\sqrt[3]{27} = 3$, then $h = 2r = 6\\text{ m}$!",
      "trap": "Choice A ($3.00\\text{ m}$) gives the radius $r$ instead of height $h$; Choice B ($3.78\\text{ m} = 54^{1/3}$) uses the **open-top** formula ($h = r$) instead of the **closed** formula ($h = 2r$)!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Optimization"
      ]
    },
    {
      "id": "m67-10",
      "number": 10,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Still-Water vs. Ground Speed",
      "sourceTag": "Excel Diff Calc / Apr 2025 Q14-Q15 Pattern",
      "prompt": "The hourly fuel cost of running a patrol boat is proportional to the **cube** of its speed in still water. If the boat travels directly upstream against a steady river current of $6\\text{ km/h}$, at what **still-water speed** is the total fuel cost for the trip minimized?",
      "choices": [
        "$3.0\\text{ km/h}$",
        "$8.0\\text{ km/h}$",
        "$12.0\\text{ km/h}$",
        "$9.0\\text{ km/h}$"
      ],
      "answerIndex": 3,
      "solution": "Total fuel cost for distance $D$ is $C(v) = (kv^3)\\left(\\frac{D}{v - c}\\right)$. Setting $C'(v) = 0$ gives $3v^2(v - c) - v^3 = 0 \\implies 2v = 3c \\implies v = 1.5c$. With river current $c = 6\\text{ km/h}$: $$v_{\\text{opt}} = 1.5(6) = 9.0\\text{ km/h}$$",
      "calculatorTip": "Instant board shortcut for cube fuel law ($v^3$): multiply current by `1.5`: `1.5 × 6 = 9 km/h`!",
      "trap": "Choice A ($3.0\\text{ km/h}$) is the net upstream speed relative to the bank ($v - c = 9 - 6$), NOT the still-water speed $v$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Optimization"
      ]
    },
    {
      "id": "m67-11",
      "number": 11,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Symmetric Width 2x Trap",
      "sourceTag": "Excel Math 08 — Diff Calc",
      "prompt": "Find the **maximum possible area** of a rectangle inscribed with its base on the $x$-axis and its upper two corners lying on the downward parabola $y = 27 - x^2$.",
      "choices": [
        "$54\\text{ sq. units}$",
        "$81\\text{ sq. units}$",
        "$108\\text{ sq. units}$",
        "$162\\text{ sq. units}$"
      ],
      "answerIndex": 2,
      "solution": "Because the parabola is symmetric across the $y$-axis, the rectangle spans from $-x$ to $+x$, giving full width $2x$ and height $y = 27 - x^2$. Maximize $A(x) = 2x(27 - x^2) = 54x - 2x^3$: $$A'(x) = 54 - 6x^2 = 0 \\implies x^2 = 9 \\implies x = 3$$ Height $y = 27 - 9 = 18$, full width $2x = 6$, so $A_{\\max} = 6 \\times 18 = 108\\text{ sq. units}$.",
      "calculatorTip": "Verify: at $x = 3$, $2(3)(27 - 9) = 108$; at $x = 2.9$, $107.82$; at $x = 3.1$, $107.82$.",
      "trap": "Choice A ($54$) forgets to double $x$ for the full symmetric width ($2x$) and only computes the first-quadrant half of the rectangle!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Optimization"
      ]
    },
    {
      "id": "m67-12",
      "number": 12,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Stiffest vs. Strongest Beam",
      "sourceTag": "Excel Notes — Diff Calc 04",
      "prompt": "The **stiffness** of a rectangular timber beam is proportional to $b h^3$ (breadth times the cube of depth). What is the **depth $h$** of the stiffest rectangular beam that can be cut from a circular log of diameter $20\\text{ cm}$?",
      "choices": [
        "$10.00\\text{ cm}$",
        "$14.14\\text{ cm}$",
        "$16.33\\text{ cm}$",
        "$17.32\\text{ cm}$"
      ],
      "answerIndex": 3,
      "solution": "The inscribed rectangle satisfies $b^2 + h^2 = 20^2 = 400$. Maximizing stiffness $S = k b h^3$ (or $b^2 h^6 = (400 - h^2)h^6 = 400h^6 - h^8$): $$\\frac{d}{dh}(400h^6 - h^8) = 2400h^5 - 8h^7 = 0 \\implies h^2 = 300 \\implies h = 10\\sqrt{3} = 17.32\\text{ cm}$$ (With breadth $b = 10\\text{ cm}$, confirming the Excel Diff Calc 04 rule $h = \\sqrt{3}\\,b$!)",
      "calculatorTip": "Stiffest beam ($bh^3$) has $h = \\frac{\\sqrt{3}}{2}D = 0.866 \\times 20 = 17.32\\text{ cm}$ (strongest $bh^2$ has $h = \\sqrt{2/3}D = 16.33\\text{ cm}$).",
      "trap": "Choice C ($16.33\\text{ cm}$) is the **strongest** beam ($bh^2 \\implies h = \\sqrt{2}\\,b$), and Choice B ($14.14\\text{ cm}$) is the **largest-area square** ($h = b$)!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Optimization"
      ]
    },
    {
      "id": "m67-13",
      "number": 13,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Conical Sand Pile Proportion",
      "sourceTag": "Excel Diff Calc / Apr 2025 Q28 Pattern",
      "prompt": "Dry sand pours onto a conical pile at a constant rate of $12\\pi\\text{ cm}^3/\\text{s}$ in such a way that the base **radius is always half the height** ($r = \\frac{h}{2}$). How fast is the height rising when $h = 4\\text{ cm}$?",
      "choices": [
        "$3.00\\text{ cm/s}$",
        "$1.50\\text{ cm/s}$",
        "$0.75\\text{ cm/s}$",
        "$6.00\\text{ cm/s}$"
      ],
      "answerIndex": 0,
      "solution": "Substitute the fixed proportion $r = h/2$ into cone volume FIRST: $$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi\\left(\\frac{h}{2}\\right)^2 h = \\frac{\\pi}{12}h^3$$ Differentiate with respect to time $t$: $$\\frac{dV}{dt} = \\frac{\\pi}{4}h^2 \\frac{dh}{dt}$$ Now plug in $\\frac{dV}{dt} = 12\\pi$ and $h = 4$: $$12\\pi = \\frac{\\pi}{4}(16)\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt} \\implies \\frac{dh}{dt} = 3.00\\text{ cm/s}$$",
      "calculatorTip": "Cancel $\\pi$ immediately: `12 ÷ (0.25 × 16) = 12 ÷ 4 = 3 cm/s`.",
      "trap": "Swapping $r = h/2$ into $r = 2h$ shrinks your answer by $16\\times$ to $0.1875\\text{ cm/s}$—always read the ratio direction twice!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Related Rates"
      ]
    },
    {
      "id": "m67-14",
      "number": 14,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Shadow Tip vs. Shadow Length Rate",
      "sourceTag": "Excel Math 08 — Diff Calc Q1 Style",
      "prompt": "A $1.8\\text{ m}$ tall technician walks directly away from a $5.4\\text{ m}$ tall substation light pole at a steady speed of $1.2\\text{ m/s}$. How fast is the **tip of the technician's shadow** moving along the ground?",
      "choices": [
        "$0.60\\text{ m/s}$",
        "$1.20\\text{ m/s}$",
        "$1.80\\text{ m/s}$",
        "$2.40\\text{ m/s}$"
      ],
      "answerIndex": 2,
      "solution": "Let $x$ be the technician's distance from the pole and $s$ be the shadow length, so the shadow tip sits at total distance $L = x + s$ from the pole. By similar triangles: $$\\frac{5.4}{L} = \\frac{1.8}{L - x} \\implies 3(L - x) = L \\implies 2L = 3x \\implies L = 1.5x$$ Differentiating with respect to time $t$: $$\\frac{dL}{dt} = 1.5\\frac{dx}{dt} = 1.5(1.2) = 1.80\\text{ m/s}$$",
      "calculatorTip": "Shortcut: tip speed $= \\frac{H}{H - h}\\frac{dx}{dt} = \\frac{5.4}{3.6}(1.2) = 1.8\\text{ m/s}$ (constant—independent of distance $x$!).",
      "trap": "Choice A ($0.60\\text{ m/s}$) is $\\frac{ds}{dt}$—how fast the **length of the shadow** grows! Adding the person's walk speed ($1.2 + 0.6$) gives the **tip** speed ($1.8\\text{ m/s}$)!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Related Rates"
      ]
    },
    {
      "id": "m67-15",
      "number": 15,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Sliding Ladder Sign",
      "sourceTag": "Excel Math 08 — Diff Calc",
      "prompt": "A $10\\text{ m}$ insulated fiberglass ladder leans against a vertical substation wall. The bottom of the ladder slides horizontally away from the wall at $0.8\\text{ m/s}$. How fast is the top of the ladder **sliding down** the wall at the instant the bottom is $6\\text{ m}$ from the wall?",
      "choices": [
        "$0.45\\text{ m/s}$",
        "$1.07\\text{ m/s}$",
        "$0.80\\text{ m/s}$",
        "$0.60\\text{ m/s}$"
      ],
      "answerIndex": 3,
      "solution": "By the Pythagorean theorem, $x^2 + y^2 = 10^2 = 100$. Differentiate with respect to time $t$: $$2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$$ When $x = 6\\text{ m}$, $y = \\sqrt{10^2 - 6^2} = 8\\text{ m}$ (`6-8-10` triangle), so $$\\frac{dy}{dt} = -\\frac{6}{8}(0.8) = -0.60\\text{ m/s}$$ Thus the top slides **down** at **$0.60\\text{ m/s}$**.",
      "calculatorTip": "Type `6 ÷ 8 × 0.8 = 0.60` (minus sign simply confirms downward motion).",
      "trap": "Choice B ($1.07\\text{ m/s}$) flips the ratio to $y/x = 8/6$ instead of $x/y = 6/8$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Related Rates"
      ]
    },
    {
      "id": "m67-16",
      "number": 16,
      "subtopic": "u-Substitution",
      "category": "Computation",
      "twistType": "Hidden Arcsine Substitution",
      "sourceTag": "Excel Math 09 — Integ Calc 1 Q1 Style",
      "prompt": "Evaluate the indefinite integral $$\\int \\frac{e^x\\,dx}{\\sqrt{1 - 9e^{2x}}}$$",
      "choices": [
        "$\\frac{1}{3}\\arcsin(3e^x) + C$",
        "$\\arcsin(3e^x) + C$",
        "$\\frac{1}{3}\\arccos(3e^x) + C$",
        "$\\frac{1}{9}\\arcsin(3e^x) + C$"
      ],
      "answerIndex": 0,
      "solution": "Rewrite $9e^{2x} = (3e^x)^2$ and let $u = 3e^x$, so $du = 3e^x\\,dx \\implies e^x\\,dx = \\frac{1}{3}du$. Substitute directly: $$\\int \\frac{\\frac{1}{3}du}{\\sqrt{1 - u^2}} = \\frac{1}{3}\\arcsin u + C = \\frac{1}{3}\\arcsin(3e^x) + C$$",
      "calculatorTip": "Quick check: differentiate your chosen answer! $\\frac{d}{dx}\\left[\\frac{1}{3}\\arcsin(3e^x)\\right] = \\frac{1}{3}\\cdot\\frac{3e^x}{\\sqrt{1 - 9e^{2x}}}$ — the $3$s cancel cleanly!",
      "trap": "Choice B forgets the $\\frac{1}{3}$ from $du = 3e^x\\,dx$; Choice C misses the minus sign of $\\frac{d}{du}(\\arccos u) = -\\frac{1}{\\sqrt{1-u^2}}$; Choice D divides by $9$ instead of $\\sqrt{9} = 3$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "u-Substitution"
      ]
    },
    {
      "id": "m67-17",
      "number": 17,
      "subtopic": "Integration by Parts",
      "category": "Computation",
      "twistType": "LIATE Definite Evaluation",
      "sourceTag": "Excel Math 09 — Integ Calc 1",
      "prompt": "Evaluate the definite integral $$\\int_0^1 x e^{2x}\\,dx$$",
      "choices": [
        "$\\frac{e^2 - 1}{4}$",
        "$\\frac{e^2 + 1}{4}$",
        "$\\frac{e^2 + 1}{2}$",
        "$\\frac{3e^2 - 1}{4}$"
      ],
      "answerIndex": 1,
      "solution": "Use Integration by Parts with $u = x$ ($du = dx$) and $dv = e^{2x}\\,dx$ ($v = \\frac{1}{2}e^{2x}$): $$\\int_0^1 x e^{2x}\\,dx = \\left[\\frac{1}{2}x e^{2x}\\right]_0^1 - \\frac{1}{2}\\int_0^1 e^{2x}\\,dx = \\left[\\frac{1}{2}x e^{2x} - \\frac{1}{4}e^{2x}\\right]_0^1$$ At $x = 1$: $\\frac{1}{2}e^2 - \\frac{1}{4}e^2 = \\frac{1}{4}e^2$. At $x = 0$: $0 - \\frac{1}{4}(1) = -\\frac{1}{4}$. Subtracting gives $\\frac{1}{4}e^2 - \\left(-\\frac{1}{4}\\right) = \\frac{e^2 + 1}{4} \\approx 2.097$.",
      "calculatorTip": "Evaluate numerically on your calculator: `∫(X·e^(2X), 0, 1) = 2.0973`, matching `(e^2 + 1)/4 = 2.0973`!",
      "trap": "Choice A ($\\frac{e^2 - 1}{4}$) drops the double-negative when subtracting the lower limit $x = 0$: remember $e^0 = 1$, NOT $0$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integration by Parts"
      ]
    },
    {
      "id": "m67-18",
      "number": 18,
      "subtopic": "Trigonometric Substitution",
      "category": "Concept/Twist",
      "twistType": "Radical Pattern Match & Area Check",
      "sourceTag": "Excel Notes — Integ Calc 02",
      "prompt": "Which trigonometric substitution eliminates the radical in $\\int \\frac{dx}{(x^2 - 9)^{3/2}}$, and what is the exact value of $\\int_0^2 \\sqrt{4 - x^2}\\,dx$?",
      "choices": [
        "$x = 3\\sec\\theta$; value $= \\pi$",
        "$x = 3\\tan\\theta$; value $= 2\\pi$",
        "$x = 3\\sin\\theta$; value $= \\pi$",
        "$x = 3\\sec\\theta$; value $= 2\\pi$"
      ],
      "answerIndex": 0,
      "solution": "Because $x^2 - 9 = x^2 - 3^2$ has the variable squared **minus** the constant squared ($\\sqrt{u^2 - a^2}$), use **$x = 3\\sec\\theta$** (since $\\sec^2\\theta - 1 = \\tan^2\\theta$). For $\\int_0^2 \\sqrt{4 - x^2}\\,dx$, the curve is the upper-right quarter of circle $x^2 + y^2 = 2^2$, whose exact area is $\\frac{1}{4}\\pi(2^2) = \\pi$.",
      "calculatorTip": "Pattern key: $a^2 - x^2 \\to a\\sin\\theta$; $a^2 + x^2 \\to a\\tan\\theta$; $x^2 - a^2 \\to a\\sec\\theta$.",
      "trap": "Choice D ($2\\pi$) gives the area of a **semicircle** ($[-2, 2]$) instead of the **quarter-circle** ($[0, 2]$)!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Trigonometric Substitution"
      ]
    },
    {
      "id": "m67-19",
      "number": 19,
      "subtopic": "Partial Fractions",
      "category": "Computation",
      "twistType": "Log Quotient Combination",
      "sourceTag": "Excel Math 09 — Integ Calc 1",
      "prompt": "Evaluate the definite integral using partial fractions: $$\\int_2^4 \\frac{2\\,dx}{x^2 - 1}$$",
      "choices": [
        "$\\ln\\!\\left(\\frac{3}{5}\\right)$",
        "$\\ln\\!\\left(\\frac{15}{4}\\right)$",
        "$\\ln\\!\\left(\\frac{5}{3}\\right)$",
        "$\\ln\\!\\left(\\frac{9}{5}\\right)$"
      ],
      "answerIndex": 3,
      "solution": "Factor $x^2 - 1 = (x - 1)(x + 1)$ and decompose: $$\\frac{2}{(x - 1)(x + 1)} = \\frac{1}{x - 1} - \\frac{1}{x + 1}$$ Integrate and combine logs: $$\\left[\\ln\\frac{x - 1}{x + 1}\\right]_2^4 = \\ln\\frac{3}{5} - \\ln\\frac{1}{3} = \\ln\\!\\left(\\frac{3/5}{1/3}\\right) = \\ln\\!\\left(\\frac{9}{5}\\right) \\approx 0.5878$$",
      "calculatorTip": "Check on calculator: `∫(2/(X^2 - 1), 2, 4) = 0.5878`, matching `ln(9/5) = 0.5878`.",
      "trap": "Choice A ($\\ln(3/5)$) evaluates only the upper limit $x = 4$ and forgets to subtract $\\ln(1/3)$ at the lower limit $x = 2$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Partial Fractions"
      ]
    },
    {
      "id": "m67-20",
      "number": 20,
      "subtopic": "Wallis's Formula",
      "category": "Computation",
      "twistType": "Even-Even α = π/2 Factor",
      "sourceTag": "Excel Notes — Integ Calc 02",
      "prompt": "Using **Wallis's Formula**, find the exact value of $$\\int_0^{\\pi/2} \\sin^4 x \\cos^2 x\\,dx$$",
      "choices": [
        "$\\frac{1}{16}$",
        "$\\frac{\\pi}{32}$",
        "$\\frac{\\pi}{16}$",
        "$\\frac{3\\pi}{32}$"
      ],
      "answerIndex": 1,
      "solution": "Here $m = 4$ (even) and $n = 2$ (even), so BOTH exponents are even and $\\alpha = \\frac{\\pi}{2}$: $$\\int_0^{\\pi/2} \\sin^4 x \\cos^2 x\\,dx = \\frac{(3 \\cdot 1)(1)}{6 \\cdot 4 \\cdot 2} \\cdot \\frac{\\pi}{2} = \\frac{3}{48}\\cdot\\frac{\\pi}{2} = \\frac{1}{16}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{32}$$",
      "calculatorTip": "In RAD mode, `∫(sin(X)^4 cos(X)^2, 0, π/2) = 0.09817`, exact match to `π/32 = 0.09817`!",
      "trap": "Choice A ($\\frac{1}{16}$) forgets the **$\\alpha = \\pi/2$** factor required whenever BOTH $m$ and $n$ are even!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Wallis's Formula"
      ]
    },
    {
      "id": "m67-21",
      "number": 21,
      "subtopic": "Wallis's Formula",
      "category": "Computation",
      "twistType": "Odd-Even α = 1 Factor",
      "sourceTag": "Excel Notes — Integ Calc 02",
      "prompt": "Using **Wallis's Formula**, find the exact value of $$\\int_0^{\\pi/2} \\sin^5 x \\cos^2 x\\,dx$$",
      "choices": [
        "$\\frac{4\\pi}{105}$",
        "$\\frac{8}{105}$",
        "$\\frac{16}{105}$",
        "$\\frac{2}{35}$"
      ],
      "answerIndex": 1,
      "solution": "Here $m = 5$ (**odd**) and $n = 2$ (even). Because at least one exponent is odd, **$\\alpha = 1$** (NO $\\pi/2$!): $$\\int_0^{\\pi/2} \\sin^5 x \\cos^2 x\\,dx = \\frac{(4 \\cdot 2)(1)}{7 \\cdot 5 \\cdot 3 \\cdot 1} \\cdot 1 = \\frac{8}{105} \\approx 0.0762$$",
      "calculatorTip": "Multiply top `4 × 2 × 1 = 8` and bottom `7 × 5 × 3 = 105` $\\to$ `8/105` in 5 seconds!",
      "trap": "Choice A ($\\frac{4\\pi}{105}$) falls for multiplying by $\\pi/2$ even though $m = 5$ is **odd**—remember $\\alpha = \\pi/2$ is ONLY for even-even!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Wallis's Formula"
      ]
    },
    {
      "id": "m67-22",
      "number": 22,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "p-Integral Convergence vs. Divergence",
      "sourceTag": "Excel Math 09 — Integ Calc 1 Q2 Style",
      "prompt": "Evaluate the improper integral $\\int_1^\\infty \\frac{dx}{x^3}$, and state which companion integral is **divergent (unbounded)**.",
      "choices": [
        "Value $= \\frac{1}{2}$; $\\int_1^\\infty \\frac{dx}{x}$ diverges.",
        "Value $= \\frac{1}{2}$; $\\int_1^\\infty \\frac{dx}{x^2}$ diverges.",
        "Value $= \\frac{1}{3}$; $\\int_1^\\infty \\frac{dx}{x}$ diverges.",
        "Value $= \\infty$ (diverges); $\\int_1^\\infty \\frac{dx}{x^2}$ converges."
      ],
      "answerIndex": 0,
      "solution": "For $\\int_1^\\infty x^{-p}\\,dx$, the integral converges iff **$p > 1$** and diverges for $p \\le 1$. Thus $\\int_1^\\infty \\frac{dx}{x}$ ($p = 1$, giving $\\ln x \\to \\infty$) **diverges**, whereas for $p = 3 > 1$: $$\\int_1^\\infty x^{-3}\\,dx = \\lim_{b \\to \\infty}\\left[-\\frac{1}{2x^2}\\right]_1^b = 0 - \\left(-\\frac{1}{2}\\right) = \\frac{1}{2}$$",
      "calculatorTip": "Remember the power-rule denominator is $p - 1$ for $\\int_1^\\infty x^{-p}dx = \\frac{1}{p - 1}$ when $p > 1$: here $\\frac{1}{3 - 1} = \\frac{1}{2}$!",
      "trap": "Choice C ($\\frac{1}{3}$) divides by $p = 3$ instead of $p - 1 = 2$! And $\\int_1^\\infty \\frac{dx}{x}$ ($p = 1$) is the exact boundary case that **diverges**.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Improper Integrals"
      ]
    },
    {
      "id": "m67-23",
      "number": 23,
      "subtopic": "Area Between Curves",
      "category": "Computation",
      "twistType": "Parabola-Line Enclosed Area",
      "sourceTag": "Excel Math 10 — Integ Calc 2",
      "prompt": "Find the total area of the plane region enclosed between the parabola $y = 6x - x^2$ and the straight line $y = 2x$.",
      "choices": [
        "$8.00\\text{ sq. units}$",
        "$10.67\\text{ sq. units}$",
        "$16.00\\text{ sq. units}$",
        "$21.33\\text{ sq. units}$"
      ],
      "answerIndex": 1,
      "solution": "Find intersections by setting $6x - x^2 = 2x \\implies 4x - x^2 = x(4 - x) = 0 \\implies x = 0$ and $x = 4$. On $[0, 4]$, the parabola sits above the line: $$A = \\int_0^4 \\left[(6x - x^2) - 2x\\right]dx = \\int_0^4 (4x - x^2)\\,dx = \\left[2x^2 - \\frac{x^3}{3}\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3} = 10.67$$",
      "calculatorTip": "Archimedes parabola-line shortcut: $A = \\frac{|a|}{6}(x_2 - x_1)^3 = \\frac{1}{6}(4 - 0)^3 = \\frac{64}{6} = 10.67$ in 3 seconds!",
      "trap": "Choice D ($21.33$) doubles the enclosed area; Choice C ($16.00$) uses half of $32$ without properly subtracting $\\int_0^4 x^2\\,dx = \\frac{64}{3}$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Area Between Curves"
      ]
    },
    {
      "id": "m67-24",
      "number": 24,
      "subtopic": "Volumes — Washer Method",
      "category": "Computation",
      "twistType": "R² − r² vs. (R − r)² Trap",
      "sourceTag": "Excel Math 10 — Integ Calc 2",
      "prompt": "Find the exact volume generated by revolving the first-quadrant region bounded by $y = \\sqrt{x}$ and $y = x^2$ about the **$x$-axis**.",
      "choices": [
        "$\\frac{3\\pi}{10}$",
        "$\\frac{\\pi}{6}$",
        "$\\frac{\\pi}{10}$",
        "$\\frac{3\\pi}{5}$"
      ],
      "answerIndex": 0,
      "solution": "The curves intersect where $\\sqrt{x} = x^2 \\implies x = 0$ and $x = 1$. On $[0, 1]$, outer radius is $R = \\sqrt{x}$ and inner radius is $r = x^2$. Apply the Washer Method: $$V = \\pi \\int_0^1 \\left[(\\sqrt{x})^2 - (x^2)^2\\right]dx = \\pi \\int_0^1 (x - x^4)\\,dx = \\pi\\left[\\frac{x^2}{2} - \\frac{x^5}{5}\\right]_0^1 = \\frac{3\\pi}{10}$$",
      "calculatorTip": "Press `π × (1/2 - 1/5) = 0.3π = 3π/10`.",
      "trap": "NEVER compute $\\pi \\int (\\sqrt{x} - x^2)^2\\,dx$ (that gives $\\frac{9\\pi}{70}$, completely wrong!)—a washer ALWAYS subtracts squared radii: $R^2 - r^2$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Volumes — Washer Method"
      ]
    },
    {
      "id": "m67-25",
      "number": 25,
      "subtopic": "Volumes — Shell Method",
      "category": "Computation",
      "twistType": "Parallel Strip Around y-Axis",
      "sourceTag": "Excel Notes — Integ Calc 03",
      "prompt": "Find the exact volume of the solid formed by revolving the region bounded by $y = 3x - x^2$ and the $x$-axis ($0 \\le x \\le 3$) about the **$y$-axis**.",
      "choices": [
        "$\\frac{9\\pi}{2}$",
        "$\\frac{27\\pi}{4}$",
        "$\\frac{27\\pi}{2}$",
        "$27\\pi$"
      ],
      "answerIndex": 2,
      "solution": "Using vertical strips parallel to the $y$-axis (**Cylindrical Shell Method**), shell radius is $r = x$ and shell height is $h = 3x - x^2$: $$V = 2\\pi \\int_0^3 x(3x - x^2)\\,dx = 2\\pi \\int_0^3 (3x^2 - x^3)\\,dx = 2\\pi\\left[x^3 - \\frac{x^4}{4}\\right]_0^3 = 2\\pi\\left(27 - \\frac{81}{4}\\right) = \\frac{27\\pi}{2}$$",
      "calculatorTip": "Quick check via Pappus's 2nd Theorem! Area $= \\frac{1}{6}(3^3) = 4.5$, centroid sits at midpoint $\\bar{x} = 1.5$, so $V = 2\\pi(1.5)(4.5) = 13.5\\pi = \\frac{27\\pi}{2}$!",
      "trap": "Choice B ($\\frac{27\\pi}{4}$) uses $\\pi$ instead of **$2\\pi$** in the Shell formula!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Volumes — Shell Method"
      ]
    },
    {
      "id": "m67-26",
      "number": 26,
      "subtopic": "Pappus's Theorems",
      "category": "Computation",
      "twistType": "Torus Volume via Centroid Distance",
      "sourceTag": "Apr 2025 Q11 Style — Pappus 2nd",
      "prompt": "Find the volume of the torus (donut) formed by revolving the circular disk $(x - 5)^2 + (y - 2)^2 \\le 4$ completely around the **$y$-axis** ($x = 0$).",
      "choices": [
        "$16\\pi^2$",
        "$20\\pi^2$",
        "$40\\pi^2$",
        "$80\\pi^2$"
      ],
      "answerIndex": 2,
      "solution": "The circle has center $(5, 2)$ and radius $a = \\sqrt{4} = 2$, so its area is $A = \\pi(2^2) = 4\\pi$. Since $5 > 2$, the $y$-axis ($x = 0$) lies completely outside the circle, at perpendicular distance $\\bar{r} = 5$ from its centroid. By **Pappus's Second Theorem**: $$V = 2\\pi \\bar{r} A = 2\\pi(5)(4\\pi) = 40\\pi^2 \\approx 394.78$$",
      "calculatorTip": "Torus volume $= 2\\pi^2 R a^2 = 2\\pi^2(5)(2^2) = 40\\pi^2$—takes 5 seconds with zero calculus!",
      "trap": "Choice A ($16\\pi^2$) uses the $y$-coordinate $\\bar{r} = 2$ (that would revolve around the **$x$-axis** instead of the **$y$-axis**!); Choice D ($80\\pi^2$) plugs $a = 4$ instead of $\\sqrt{4} = 2$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Pappus's Theorems"
      ]
    },
    {
      "id": "m67-27",
      "number": 27,
      "subtopic": "Pappus's Theorems",
      "category": "Computation",
      "twistType": "Pappus 1st Theorem & Non-Crossing Axis",
      "sourceTag": "Excel Notes — Integ Calc 03",
      "prompt": "A straight wire segment joining $(0, 8)$ to $(6, 0)$ is revolved around the **$y$-axis** to form a conical lamp shade. Using **Pappus's First Theorem**, find the curved surface area—and recall the required geometric condition for Pappus's Theorems to hold.",
      "choices": [
        "$60\\pi$; the axis of rotation must not cross the interior of the generating curve/region.",
        "$120\\pi$; the axis of rotation must pass through the centroid.",
        "$80\\pi$; the generating curve must be closed.",
        "$60\\pi$; the axis of rotation must always be the $x$- or $y$-axis."
      ],
      "answerIndex": 0,
      "solution": "The line segment has length $L = \\sqrt{6^2 + 8^2} = 10$ (`6-8-10` triangle), and its midpoint (wire centroid) sits at $(3, 4)$, which is distance $\\bar{r} = 3$ from the $y$-axis. By **Pappus's First Theorem**: $$S = 2\\pi \\bar{r} L = 2\\pi(3)(10) = 60\\pi \\approx 188.50$$ (Matches $\\pi r \\ell = \\pi(6)(10) = 60\\pi$!) Both Pappus theorems require that the rotation axis **does not intersect/cut through the interior** of the curve or region (any slanted non-crossing line works!).",
      "calculatorTip": "Midpoint $\\bar{r} = (0 + 6)/2 = 3$, length $L = 10 \\implies 2\\pi(3)(10) = 60\\pi$.",
      "trap": "Choice B ($120\\pi$) uses the endpoint distance $6$ instead of centroid distance $3$; Choice D wrongly limits Pappus to coordinate axes (slanted axes work cleanly too!).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Pappus's Theorems"
      ]
    },
    {
      "id": "m67-28",
      "number": 28,
      "subtopic": "Arc Length",
      "category": "Computation",
      "twistType": "1 + (y')² Simplification",
      "sourceTag": "Excel Math 10 — Integ Calc 2 Q4 Style",
      "prompt": "Find the exact arc length of the curve $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 8$.",
      "choices": [
        "$\\frac{48}{3} = 16.00$",
        "$\\frac{52}{3} = 17.33$",
        "$\\frac{54}{3} = 18.00$",
        "$\\frac{26}{3} = 8.67$"
      ],
      "answerIndex": 1,
      "solution": "Differentiate: $y' = \\frac{2}{3}\\cdot\\frac{3}{2}x^{1/2} = \\sqrt{x}$, so $1 + (y')^2 = 1 + x$. Integrate the arc-length element: $$L = \\int_0^8 \\sqrt{1 + x}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^8 = \\frac{2}{3}\\left(9^{3/2} - 1^{3/2}\\right) = \\frac{2}{3}(27 - 1) = \\frac{52}{3} = 17.33$$",
      "calculatorTip": "Press `2 ÷ 3 × (9^1.5 - 1) = 17.3333`.",
      "trap": "Choice C ($18.00$) forgets to subtract the lower limit $x = 0$ where $(1 + 0)^{3/2} = 1 \\ne 0$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Arc Length"
      ]
    },
    {
      "id": "m67-29",
      "number": 29,
      "subtopic": "Centroids",
      "category": "Computation",
      "twistType": "First-Moment y/2 Factor",
      "sourceTag": "Excel Math 10 — Integ Calc 2",
      "prompt": "Find the centroid coordinates $(\\bar{x}, \\bar{y})$ of the first-quadrant area bounded by the parabola $y = x^2$, the vertical line $x = 4$, and the $x$-axis.",
      "choices": [
        "$(2.00,\\; 4.80)$",
        "$(3.00,\\; 4.80)$",
        "$(3.00,\\; 9.60)$",
        "$(2.67,\\; 5.33)$"
      ],
      "answerIndex": 1,
      "solution": "Compute area $A = \\int_0^4 x^2\\,dx = \\frac{64}{3}$. Then: $$\\bar{x} = \\frac{1}{A}\\int_0^4 x(x^2)\\,dx = \\frac{64}{64/3} = 3.00$$ $$\\bar{y} = \\frac{1}{A}\\int_0^4 \\frac{y}{2}(y\\,dx) = \\frac{1}{64/3}\\cdot\\frac{1}{2}\\int_0^4 x^4\\,dx = \\frac{3}{128}\\left(\\frac{1024}{5}\\right) = \\frac{24}{5} = 4.80$$ Instant spandrel check ($n = 2, b = 4, h = 16$): $\\bar{x} = \\frac{3}{4}(4) = 3.00$ and $\\bar{y} = \\frac{3}{10}(16) = 4.80$!",
      "calculatorTip": "Memorize parabolic spandrel ($y = kx^2$): $\\bar{x} = \\frac{3}{4}b = 3.0$ and $\\bar{y} = \\frac{3}{10}h = 4.8$!",
      "trap": "Choice C ($(3.00, 9.60)$) forgets the **$\\frac{1}{2}$** midpoint factor ($y_c = y/2$) when integrating $M_x$, doubling $\\bar{y}$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Centroids"
      ]
    },
    {
      "id": "m67-30",
      "number": 30,
      "subtopic": "Moments of Inertia",
      "category": "Computation",
      "twistType": "Second Moment About y-Axis",
      "sourceTag": "Excel Notes — Integ Calc 03",
      "prompt": "Find the **moment of inertia $I_y$** about the $y$-axis of the first-quadrant plane area bounded by the parabola $y = 9 - x^2$, the $x$-axis, and the $y$-axis ($0 \\le x \\le 3$).",
      "choices": [
        "$18.00$",
        "$20.25$",
        "$32.40$",
        "$48.60$"
      ],
      "answerIndex": 2,
      "solution": "Use vertical differential strips of area $dA = y\\,dx = (9 - x^2)\\,dx$, each lying at uniform distance $x$ from the $y$-axis: $$I_y = \\int_0^3 x^2\\,dA = \\int_0^3 x^2(9 - x^2)\\,dx = \\int_0^3 (9x^2 - x^4)\\,dx = \\left[3x^3 - \\frac{x^5}{5}\\right]_0^3$$ $$I_y = 3(27) - \\frac{243}{5} = 81 - 48.6 = 32.40$$",
      "calculatorTip": "Press `∫(X^2 × (9 - X^2), 0, 3) = 32.4`.",
      "trap": "Choice A ($18.00$) is the plain area $A = \\int_0^3 (9 - x^2)\\,dx$; Choice B ($20.25$) is the **first moment** $M_y = \\int_0^3 x(9 - x^2)\\,dx$ instead of the **second moment** $x^2\\,dA$!",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Moments of Inertia"
      ]
    }
  ]
});
