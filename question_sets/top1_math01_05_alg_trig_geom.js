window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_math01_05_alg_trig_geom",
  "title": "Math 01–05: Algebra, Trigonometry & Geometry",
  "shortTitle": "Math 01–05: Alg, Trig & Geom",
  "subject": "Mathematics",
  "weekTag": "Top-1 Mastery Pack",
  "recommendedMinutes": 45,
  "description": "30 Python-verified REE board-exam questions covering Algebra (logs, quadratics, polynomials, binomials, progressions, word & clock problems), Plane & Spherical Trigonometry (identities, Mollweide, bearings, Napier), Plane & Solid Geometry, and 2D/3D Analytic Geometry.",
  "codes": {
    "Algebra, Trigonometry & Geometry": "Math 01–05"
  },
  "questions": [
    {
      "id": "m15-01",
      "number": 1,
      "subtopic": "Logarithms",
      "category": "Computation",
      "twistType": "Reciprocal Base Flip",
      "sourceTag": "Excel Math 01 — Algebra 1",
      "prompt": "Find the positive value of $a$ that satisfies the logarithmic equation $$\\frac{1}{\\log_2 a} + \\frac{1}{\\log_3 a} + \\frac{1}{\\log_5 a} = 1$$",
      "choices": [
        "$10$",
        "$15$",
        "$30$",
        "$60$"
      ],
      "answerIndex": 2,
      "solution": "Use the reciprocal change-of-base identity $\\frac{1}{\\log_b a} = \\log_a b$ so all three terms share the exact same base $a$: $$\\log_a 2 + \\log_a 3 + \\log_a 5 = 1$$ Combine the sum of logs into a product: $\\log_a(2 \\times 3 \\times 5) = \\log_a(30) = 1$, which immediately gives $a = 30^1 = 30$.",
      "calculatorTip": "Multiply the three bases directly: `2 × 3 × 5 = 30`. You can also verify by typing `1/log_2(30) + 1/log_3(30) + 1/log_5(30) = 1`.",
      "trap": "Choice A ($10$) adds the bases ($2 + 3 + 5$) instead of multiplying them—remember added logs turn into a **product**, NOT a sum!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Logarithms"
      ]
    },
    {
      "id": "m15-02",
      "number": 2,
      "subtopic": "Quadratic Equations",
      "category": "Computation",
      "twistType": "Reciprocal Roots Sign Trap",
      "sourceTag": "Excel Weekly Exam 1 — Q4 Style",
      "prompt": "Find the quadratic equation with integer coefficients whose roots are the **reciprocals** of the roots of $3x^2 - 5x - 2 = 0$.",
      "choices": [
        "$2x^2 - 5x - 3 = 0$",
        "$2x^2 + 5x - 3 = 0$",
        "$3x^2 + 5x - 2 = 0$",
        "$2x^2 + 5x + 3 = 0$"
      ],
      "answerIndex": 1,
      "solution": "To invert the roots of $Ax^2 + Bx + C = 0$, swap $A$ and $C$ (replacing $x$ by $1/x$ and multiplying by $x^2$): $$-2x^2 - 5x + 3 = 0$$ Multiply every term by $-1$ so the leading coefficient is positive: **$2x^2 + 5x - 3 = 0$**. Quick check: original roots are $2$ and $-1/3$; new roots are $1/2$ and $-3$ (sum $= -5/2$, product $= -3/2$).",
      "calculatorTip": "Swap first and last numbers WITH their signs (`3, -5, -2` $\\to$ `-2, -5, 3`), then flip ALL three signs (`2, +5, -3`).",
      "trap": "Choice A ($2x^2 - 5x - 3 = 0$) forgets that multiplying $-2x^2 - 5x + 3 = 0$ by $-1$ MUST flip the middle sign from $-5x$ to $+5x$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Quadratic Equations"
      ]
    },
    {
      "id": "m15-03",
      "number": 3,
      "subtopic": "Polynomials & Remainder Theorem",
      "category": "Computation",
      "twistType": "Non-Monic Divisor Sign",
      "sourceTag": "Excel Weekly Exam 1 — Q7 Style",
      "prompt": "Find the remainder when the polynomial $P(y) = 4y^3 + 12y^2 - 5y + 7$ is divided by $(2y + 3)$.",
      "choices": [
        "$28$",
        "$40$",
        "$14$",
        "$-14$"
      ],
      "answerIndex": 0,
      "solution": "By the Remainder Theorem, set the linear divisor equal to zero: $2y + 3 = 0 \\implies y = -\\frac{3}{2} = -1.5$. Plug $y = -1.5$ straight into $P(y)$: $$R = 4(-1.5)^3 + 12(-1.5)^2 - 5(-1.5) + 7 = -13.5 + 27 + 7.5 + 7 = 28$$",
      "calculatorTip": "Type `4X^3 + 12X^2 - 5X + 7`, press `CALC`, enter `-1.5 =` $\\to$ `28` in 3 seconds!",
      "trap": "Choice B ($40$) plugs in $+1.5$ instead of $-1.5$—always solve $2y + 3 = 0$ carefully for the sign!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Polynomials & Remainder Theorem"
      ]
    },
    {
      "id": "m15-04",
      "number": 4,
      "subtopic": "Binomial Theorem",
      "category": "Computation",
      "twistType": "Constant Term & Sign Power",
      "sourceTag": "Excel Math 01 — Algebra 3",
      "prompt": "Find the **constant term** (the term independent of $x$) in the binomial expansion of $$\\left(x^2 - \\frac{2}{x}\\right)^6$$",
      "choices": [
        "$-240$",
        "$60$",
        "$120$",
        "$240$"
      ],
      "answerIndex": 3,
      "solution": "The general term ($k = r - 1$) is $T_{k+1} = \\binom{6}{k}(x^2)^{6-k}(-2x^{-1})^k = \\binom{6}{k}(-2)^k x^{12 - 3k}$. For the constant term, set the exponent of $x$ to zero: $12 - 3k = 0 \\implies k = 4$. Thus the constant term is $\\binom{6}{4}(-2)^4 = 15 \\times 16 = 240$.",
      "calculatorTip": "Press `6 nCr 4 × (-2)^4 = 240`. Because $k = 4$ is even, $(-2)^4 = +16$ is positive!",
      "trap": "Choice A ($-240$) keeps the minus sign from $-2/x$ even though the power $k = 4$ is even; Choice B ($60$) uses $k = 2$ by mistake.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Binomial Theorem"
      ]
    },
    {
      "id": "m15-05",
      "number": 5,
      "subtopic": "Progressions",
      "category": "Computation",
      "twistType": "Missing First Term",
      "sourceTag": "Excel Weekly Exam 1 — Q6 Style",
      "prompt": "The 2nd term of a geometric progression (GP) is $\\frac{6}{5}$ and the 5th term is $\\frac{162}{5}$. What is the **first term** of this progression?",
      "choices": [
        "$\\frac{2}{5}$",
        "$\\frac{1}{5}$",
        "$\\frac{3}{5}$",
        "$\\frac{4}{5}$"
      ],
      "answerIndex": 0,
      "solution": "Divide the 5th term by the 2nd term to isolate the common ratio $r$: $$\\frac{a_5}{a_2} = r^{5 - 2} = r^3 = \\frac{162/5}{6/5} = 27 \\implies r = 3$$ Now step back one term from $a_2 = a_1 r$: $$a_1 = \\frac{a_2}{r} = \\frac{6/5}{3} = \\frac{2}{5}$$",
      "calculatorTip": "Divide `162 ÷ 6 = 27`, take cube root `∛27 = 3`, then divide `6/5 ÷ 3 = 2/5`.",
      "trap": "Watch the gap in indices: from $a_2$ to $a_5$ is $5 - 2 = 3$ multiplications ($r^3$), NOT $r^4$ or $r^5$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Progressions"
      ]
    },
    {
      "id": "m15-06",
      "number": 6,
      "subtopic": "Progressions",
      "category": "Computation",
      "twistType": "Bouncing Ball Double-Rebound",
      "sourceTag": "Excel Math 01 — Algebra 4",
      "prompt": "A rubber test ball is dropped from a height of $18\\text{ m}$ onto a concrete floor. On every bounce, it rebounds to $\\frac{2}{3}$ of its previous height. What is the **total vertical distance** the ball travels before coming to rest?",
      "choices": [
        "$54\\text{ m}$",
        "$72\\text{ m}$",
        "$90\\text{ m}$",
        "$108\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "The ball falls $18\\text{ m}$ **once**, then every rebound travels **twice** (up AND back down): $12 + 12 + 8 + 8 + \\dots$. Using the infinite GP formula on the rebounds ($a_1 = 12, r = 2/3$): $$D = 18 + 2\\left(\\frac{12}{1 - 2/3}\\right) = 18 + 2(36) = 90\\text{ m}$$ Shortcut: $D = h\\frac{1 + r}{1 - r} = 18 \\cdot \\frac{5/3}{1/3} = 90\\text{ m}$.",
      "calculatorTip": "Memorize $h\\frac{1+r}{1-r}$: `18 × (1 + 2/3) ÷ (1 - 2/3) = 90`.",
      "trap": "Choice A ($54\\text{ m}$) computes only $h/(1 - r)$ and completely forgets that every bounce goes BOTH up and down; Choice D ($108\\text{ m}$) accidentally doubles the initial $18\\text{ m}$ drop!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Progressions"
      ]
    },
    {
      "id": "m15-07",
      "number": 7,
      "subtopic": "Word Problems",
      "category": "Computation",
      "twistType": "Solute Balance",
      "sourceTag": "Excel Weekly Exam 1 — Q10 Style",
      "prompt": "A battery maintenance lab needs $40\\text{ L}$ of a $35\\%$ sulfuric acid solution by mixing a $20\\%$ acid stock with a $60\\%$ acid stock. How many liters of the **$20\\%$ acid solution** must be used?",
      "choices": [
        "$15\\text{ L}$",
        "$20\\text{ L}$",
        "$25\\text{ L}$",
        "$30\\text{ L}$"
      ],
      "answerIndex": 2,
      "solution": "Let $x$ be the liters of $20\\%$ solution and $(40 - x)$ be the liters of $60\\%$ solution. Match total pure acid: $$0.20x + 0.60(40 - x) = 0.35(40)$$ $$0.20x + 24 - 0.60x = 14 \\implies 0.40x = 10 \\implies x = 25\\text{ L}$$ (And $15\\text{ L}$ of the $60\\%$ solution.)",
      "calculatorTip": "Fast alligation ratio: gaps from $35\\%$ are $|60-35| = 25$ and $|35-20| = 15$, summing to $40\\text{ L}$—instantly giving $25\\text{ L}$ of the $20\\%$ stock!",
      "trap": "Choice A ($15\\text{ L}$) is the amount of the **$60\\%$** solution—always re-read which concentration the prompt asks for!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Word Problems"
      ]
    },
    {
      "id": "m15-08",
      "number": 8,
      "subtopic": "Word Problems",
      "category": "Computation",
      "twistType": "Clock Hands Opposite",
      "sourceTag": "Excel Weekly Exam 1 — Q14 Style",
      "prompt": "At what exact time between **2:00 p.m. and 3:00 p.m.** are the hour hand and minute hand of an analog clock directly opposite each other (exactly $180^\\circ$ apart)?",
      "choices": [
        "2:40.00 p.m.",
        "2:43.64 p.m.",
        "2:45.00 p.m.",
        "2:49.09 p.m."
      ],
      "answerIndex": 1,
      "solution": "Use the clock hands formula $M = \\frac{2}{11}(30H \\pm \\theta)$ with $H = 2$ and $\\theta = 180^\\circ$. Since $30(2) - 180 < 0$ is invalid, take the `+` sign: $$M = \\frac{2}{11}(60 + 180) = \\frac{480}{11} = 43.64\\text{ min}$$ So the hands are directly opposite at **2:43.64 p.m.**",
      "calculatorTip": "Press `2 ÷ 11 × (30 × 2 + 180) = 43.636...` $\\to$ `2:43.64`.",
      "trap": "Choice A ($2:40$) ignores that the hour hand moves forward while the minute hand sweeps around—the minute hand must travel past the `8` mark to catch up to exact opposition!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Word Problems"
      ]
    },
    {
      "id": "m15-09",
      "number": 9,
      "subtopic": "Algebra Concepts & Theorems",
      "category": "Concept/Twist",
      "twistType": "Theorem Look-Alike Trap",
      "sourceTag": "Excel Weekly Exam 1 — Q8 & Q11",
      "prompt": "Which statement correctly pairs the theorem stating that 'every non-constant polynomial with real or complex coefficients has at least one root in the complex plane' with the sum of exponents of $x$ and $y$ in any single term of $(x + y)^n$?",
      "choices": [
        "Fundamental Theorem of Arithmetic; sum of exponents $= n + 1$",
        "Fundamental Theorem of Algebra; sum of exponents $= n$",
        "Fundamental Theorem of Algebra; sum of exponents $= n + 1$",
        "Fundamental Theorem of Number Theory; sum of exponents $= n$"
      ],
      "answerIndex": 1,
      "solution": "Polynomial roots in $\\mathbb{C}$ belong to the **Fundamental Theorem of Algebra** (whereas the Fundamental Theorem of Arithmetic is about unique prime factorization of integers). In any single term $\\binom{n}{k}x^{n-k}y^k$ of $(x + y)^n$, the exponents sum to $(n - k) + k = n$ (while $n + 1$ is the **total number of terms**).",
      "calculatorTip": "Conceptual pair check: Algebra = polynomial roots; single term exponent sum = $n$; total term count = $n + 1$.",
      "trap": "Both halves are exact Weekly Exam 1 traps: confusing Algebra with Arithmetic (Q8) and confusing exponent sum $n$ with term count $n + 1$ (Q11)!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Algebra Concepts & Theorems"
      ]
    },
    {
      "id": "m15-10",
      "number": 10,
      "subtopic": "Trigonometric Functions",
      "category": "Concept/Twist",
      "twistType": "Half-Angle Sign & Even Function",
      "sourceTag": "Excel Weekly Exam 1 — Q26 & Q29",
      "prompt": "In the half-angle identity $\\sin\\!\\left(\\frac{x}{2}\\right) = \\pm\\sqrt{\\frac{1 - \\cos x}{2}}$, what determines the $\\pm$ sign—and which basic trigonometric function is **even** ($f(-x) = f(x)$)?",
      "choices": [
        "The quadrant of angle $x$; sine",
        "The sign of $\\cos x$; tangent",
        "The quadrant in which angle $\\frac{x}{2}$ terminates; sine",
        "The quadrant in which angle $\\frac{x}{2}$ terminates; cosine"
      ],
      "answerIndex": 3,
      "solution": "Because the formula computes $\\sin(x/2)$, its `+` or `-` sign depends strictly on the **quadrant in which $x/2$ terminates** (NOT the quadrant of $x$). Among the six trig functions, only **cosine** (and its reciprocal **secant**) is **even** ($\\cos(-x) = \\cos x$); sine, tangent, cosecant, and cotangent are all odd.",
      "calculatorTip": "Test with $-30^\\circ$ on your calculator: $\\cos(-30^\\circ) = +\\cos(30^\\circ)$ (even!), while $\\sin(-30^\\circ) = -\\sin(30^\\circ)$ (odd!).",
      "trap": "Checking the quadrant of $x$ instead of $x/2$ gives the wrong sign whenever $x$ lies in QIII or QIV (where $x/2$ lands in QII with positive sine!).",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometric Functions"
      ]
    },
    {
      "id": "m15-11",
      "number": 11,
      "subtopic": "Trigonometric Identities",
      "category": "Computation",
      "twistType": "Quadrant Sign Trap",
      "sourceTag": "Excel Math 03 — Trigonometry",
      "prompt": "If $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ lies in **Quadrant II** ($90^\\circ < \\theta < 180^\\circ$), find the exact values of $\\sin(2\\theta)$ and $\\cos(2\\theta)$.",
      "choices": [
        "$\\sin(2\\theta) = -\\frac{24}{25},\\; \\cos(2\\theta) = \\frac{7}{25}$",
        "$\\sin(2\\theta) = \\frac{24}{25},\\; \\cos(2\\theta) = \\frac{7}{25}$",
        "$\\sin(2\\theta) = -\\frac{24}{25},\\; \\cos(2\\theta) = -\\frac{7}{25}$",
        "$\\sin(2\\theta) = \\frac{24}{25},\\; \\cos(2\\theta) = -\\frac{7}{25}$"
      ],
      "answerIndex": 0,
      "solution": "In Quadrant II, cosine is **negative**, so $\\cos\\theta = -\\sqrt{1 - (3/5)^2} = -\\frac{4}{5}$. Now apply the double-angle formulas: $$\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = 2\\left(\\frac{3}{5}\\right)\\left(-\\frac{4}{5}\\right) = -\\frac{24}{25}$$ $$\\cos(2\\theta) = 1 - 2\\sin^2\\theta = 1 - 2\\left(\\frac{9}{25}\\right) = \\frac{7}{25}$$",
      "calculatorTip": "Find $\\theta = 180^\\circ - \\arcsin(3/5) = 143.13^\\circ$, then evaluate $\\sin(2\\theta) = -0.96 = -24/25$ and $\\cos(2\\theta) = +0.28 = +7/25$.",
      "trap": "Choice B forgets that $\\cos\\theta$ is **negative** in QII (taking $+4/5$ instead of $-4/5$); Choice C miswrites $\\cos 2\\theta$ as $\\sin^2\\theta - \\cos^2\\theta$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometric Identities"
      ]
    },
    {
      "id": "m15-12",
      "number": 12,
      "subtopic": "Oblique Triangles",
      "category": "Concept/Twist",
      "twistType": "Six-Part Check Identification",
      "sourceTag": "Excel Weekly Exam 1 — Q32",
      "prompt": "Which trigonometric equations are uniquely prized for checking the **complete solution of an oblique plane triangle** because they simultaneously involve **all six parts** (all three sides and all three angles) in a single relation?",
      "choices": [
        "Heron's formulas",
        "Napier's analogies",
        "Euler's equations",
        "Mollweide's equations"
      ],
      "answerIndex": 3,
      "solution": "**Mollweide's equations**, $\\frac{a-b}{c} = \\frac{\\sin\\frac{A-B}{2}}{\\cos\\frac{C}{2}}$ and $\\frac{a+b}{c} = \\frac{\\cos\\frac{A-B}{2}}{\\sin\\frac{C}{2}}$, contain all three sides ($a, b, c$) AND all three angles ($A, B, C$) together—so any single arithmetic error breaks the equality immediately.",
      "calculatorTip": "Memory hook: **M**ollweide = **M**asters all 6 parts of a plane triangle; **N**apier = spherical triangles; **H**eron = area from 3 sides only.",
      "trap": "On Weekly Exam 1 (Q32), students often confuse Mollweide's equations with Napier's analogies (spherical trig) or Euler's equations.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Oblique Triangles"
      ]
    },
    {
      "id": "m15-13",
      "number": 13,
      "subtopic": "Angles of Elevation",
      "category": "Computation",
      "twistType": "Two-Sight Line of Sight",
      "sourceTag": "Excel Math 03 — Trigonometry",
      "prompt": "From point $A$ on level ground, the angle of elevation to the top of a transmission tower is $30^\\circ$. Walking $60\\text{ m}$ straight toward the base of the tower to point $B$, the angle of elevation increases to $45^\\circ$. Find the height of the tower.",
      "choices": [
        "$43.92\\text{ m}$",
        "$60.00\\text{ m}$",
        "$81.96\\text{ m}$",
        "$103.92\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Both sights lie on the same side of the tower, so the two ground distances are $h\\cot 30^\\circ$ and $h\\cot 45^\\circ$ with difference $d = 60\\text{ m}$: $$h = \\frac{d}{\\cot 30^\\circ - \\cot 45^\\circ} = \\frac{60}{\\sqrt{3} - 1} = \\frac{60}{0.73205} = 81.96\\text{ m}$$",
      "calculatorTip": "In DEG mode, press `60 ÷ (1/tan(30) - 1/tan(45)) = 81.96`.",
      "trap": "Choice A uses $\\cot 30^\\circ + \\cot 45^\\circ$ (wrong! plus is for points on **opposite** sides of the tower); Choice D multiplies $60\\sqrt{3}$ directly.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Angles of Elevation"
      ]
    },
    {
      "id": "m15-14",
      "number": 14,
      "subtopic": "Bearings & Navigation",
      "category": "Computation",
      "twistType": "Bearing-to-Interior-Angle Conversion",
      "sourceTag": "Excel Weekly Exam 1 — Q28 Style",
      "prompt": "Points $A$ and $B$ lie $800\\text{ m}$ apart along a straight East–West highway, with $B$ due East of $A$. From $A$, the bearing of a microwave tower $C$ is $\\text{N } 35^\\circ \\text{ E}$, and from $B$, the bearing of $C$ is $\\text{N } 25^\\circ \\text{ W}$. Find the **shortest perpendicular distance** from tower $C$ to the highway.",
      "choices": [
        "$485.20\\text{ m}$",
        "$732.15\\text{ m}$",
        "$542.40\\text{ m}$",
        "$685.80\\text{ m}$"
      ],
      "answerIndex": 3,
      "solution": "Convert each North-referenced bearing into the interior angle against the East–West highway: at $A$, $\\alpha = 90^\\circ - 35^\\circ = 55^\\circ$; at $B$, $\\beta = 90^\\circ - 25^\\circ = 65^\\circ$. Dropping perpendicular height $h$ from $C$ splits the $800\\text{ m}$ base into $h\\cot 55^\\circ + h\\cot 65^\\circ = 800$: $$h = \\frac{800}{\\cot 55^\\circ + \\cot 65^\\circ} = \\frac{800}{0.70021 + 0.46631} = 685.80\\text{ m}$$",
      "calculatorTip": "Press `800 ÷ (1/tan(55) + 1/tan(65)) = 685.80`. Remember bearings from North are **complements** of angles against an East–West line!",
      "trap": "Plugging $35^\\circ$ and $25^\\circ$ straight into $\\cot 35^\\circ + \\cot 25^\\circ$ (forgetting to subtract from $90^\\circ$) gives a wildly wrong $223.9\\text{ m}$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Bearings & Navigation"
      ]
    },
    {
      "id": "m15-15",
      "number": 15,
      "subtopic": "Spherical Trigonometry",
      "category": "Computation",
      "twistType": "Spherical Excess Area",
      "sourceTag": "Excel Math 03 — Spherical Trig",
      "prompt": "A spherical triangle on a sphere of radius $R = 10\\text{ m}$ has interior angles $A = 110^\\circ$, $B = 85^\\circ$, and $C = 75^\\circ$. Find the surface area of this spherical triangle.",
      "choices": [
        "$78.54\\text{ m}^2$",
        "$157.08\\text{ m}^2$",
        "$314.16\\text{ m}^2$",
        "$471.24\\text{ m}^2$"
      ],
      "answerIndex": 1,
      "solution": "First compute the **spherical excess** $E$ (how much the angle sum exceeds $180^\\circ$): $$E = A + B + C - 180^\\circ = 110^\\circ + 85^\\circ + 75^\\circ - 180^\\circ = 90^\\circ$$ Then apply the spherical area formula: $$A_{\\text{sph}} = \\frac{\\pi R^2 E}{180^\\circ} = \\frac{\\pi (10^2)(90^\\circ)}{180^\\circ} = 50\\pi = 157.08\\text{ m}^2$$",
      "calculatorTip": "Press `π × 10^2 × 90 ÷ 180 = 157.08`. Notice $E = 90^\\circ$ covers exact $1/8$ of the sphere's total area $4\\pi R^2 = 1256.64\\text{ m}^2$!",
      "trap": "Choice A ($78.54\\text{ m}^2$) divides by $360^\\circ$ instead of $180^\\circ$; Choice D ($471.24\\text{ m}^2$) forgets to subtract $180^\\circ$ when computing $E$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Spherical Trigonometry"
      ]
    },
    {
      "id": "m15-16",
      "number": 16,
      "subtopic": "Spherical Trigonometry",
      "category": "Computation",
      "twistType": "Napier's Rules Right Spherical",
      "sourceTag": "Excel Math 03 — Spherical Trig",
      "prompt": "In a right spherical triangle ($C = 90^\\circ$) with legs $a = 40^\\circ$ and $b = 50^\\circ$, use **Napier's rules** to find the hypotenuse $c$.",
      "choices": [
        "$60.50^\\circ$",
        "$64.03^\\circ$",
        "$49.24^\\circ$",
        "$71.35^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "On Napier's 5-part circle ($a, b, \\text{co-}A, \\text{co-}c, \\text{co-}B$), $\\text{co-}c$ sits opposite $a$ and $b$. Applying $\\sin(\\text{mid}) = \\prod\\cos(\\text{opp})$: $$\\sin(90^\\circ - c) = \\cos a \\cos b \\implies \\cos c = \\cos 40^\\circ \\cos 50^\\circ = 0.49240$$ Taking $\\arccos(0.49240)$ gives **$c = 60.50^\\circ$**.",
      "calculatorTip": "Memorize the spherical Pythagorean law $\\cos c = \\cos a \\cos b$: press `cos⁻¹(cos(40) × cos(50)) = 60.50°`.",
      "trap": "Choice B ($64.03^\\circ$) wrongly applies the flat-plane Pythagorean theorem $\\sqrt{40^2 + 50^2} = 64.03^\\circ$—curved spheres obey $\\cos c = \\cos a \\cos b$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Spherical Trigonometry"
      ]
    },
    {
      "id": "m15-17",
      "number": 17,
      "subtopic": "Plane Geometry — Triangles",
      "category": "Computation",
      "twistType": "Heron + Inradius",
      "sourceTag": "Excel Weekly Exam 1 — Q16 Style",
      "prompt": "A triangular steel gusset plate has sides $13\\text{ cm}$, $14\\text{ cm}$, and $15\\text{ cm}$. Find the **radius of the largest circle** that can be inscribed inside it (its inradius $r$).",
      "choices": [
        "$3.50\\text{ cm}$",
        "$4.00\\text{ cm}$",
        "$4.50\\text{ cm}$",
        "$8.13\\text{ cm}$"
      ],
      "answerIndex": 1,
      "solution": "First find the semi-perimeter: $s = \\frac{13 + 14 + 15}{2} = 21\\text{ cm}$. By Heron's formula, $$A = \\sqrt{21(21 - 13)(21 - 14)(21 - 15)} = \\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056} = 84\\text{ cm}^2$$ Now compute inradius $r = \\frac{A}{s} = \\frac{84}{21} = 4.00\\text{ cm}$.",
      "calculatorTip": "Type `√(21 × 8 × 7 × 6) ÷ 21 = 4`.",
      "trap": "Choice D ($8.13\\text{ cm}$) is the **circumradius** $R = \\frac{abc}{4A}$ (the circle OUTSIDE the triangle), NOT the inscribed radius $r = A/s$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Plane Geometry — Triangles"
      ]
    },
    {
      "id": "m15-18",
      "number": 18,
      "subtopic": "Plane Geometry — Medians",
      "category": "Computation",
      "twistType": "Bisected Side Selection",
      "sourceTag": "Excel Weekly Exam 1 — Q17 Style",
      "prompt": "A triangular substation lot has sides measuring $26\\text{ m}$, $36\\text{ m}$, and $38\\text{ m}$. A straight fence is drawn from the opposite vertex to **bisect the longest side**. Find the exact length of this fence (median).",
      "choices": [
        "$25.0\\text{ m}$",
        "$24.0\\text{ m}$",
        "$26.5\\text{ m}$",
        "$32.0\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "The longest side being bisected is $c = 38\\text{ m}$, and the other two sides are $a = 26\\text{ m}, b = 36\\text{ m}$. Apply the median length formula: $$m_c = \\frac{1}{2}\\sqrt{2a^2 + 2b^2 - c^2} = \\frac{1}{2}\\sqrt{2(26^2) + 2(36^2) - 38^2} = \\frac{1}{2}\\sqrt{2500} = 25.0\\text{ m}$$",
      "calculatorTip": "Press `0.5 × √(2×26^2 + 2×36^2 - 38^2) = 25`.",
      "trap": "Always subtract the square of the **bisected** side ($38^2$)—putting $26^2$ after the minus sign computes the wrong median ($33.4\\text{ m}$)!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Plane Geometry — Medians"
      ]
    },
    {
      "id": "m15-19",
      "number": 19,
      "subtopic": "Plane Geometry — Triangle Centers",
      "category": "Concept/Twist",
      "twistType": "Four Centers Match-Up",
      "sourceTag": "Excel Weekly Exam 1 — Q18",
      "prompt": "In any plane triangle, the point of concurrency of the **perpendicular bisectors of the three sides** is called the _____, and it is equidistant from all three _____.",
      "choices": [
        "incenter; sides",
        "orthocenter; vertices",
        "centroid; midpoints",
        "circumcenter; vertices"
      ],
      "answerIndex": 3,
      "solution": "The three **perpendicular bisectors** meet at the **circumcenter**, which sits at equal distance $R$ from all three **vertices** (making it the center of the circumscribed circle). By contrast: angle bisectors $\\to$ incenter (equidistant from sides); medians $\\to$ centroid; altitudes $\\to$ orthocenter.",
      "calculatorTip": "Memory hook: **Circum**center = **Circum**scribed circle touching the 3 **vertices**.",
      "trap": "Students frequently swap circumcenter (perpendicular bisectors $\\to$ vertices) with incenter (angle bisectors $\\to$ sides) or orthocenter (altitudes).",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Plane Geometry — Triangle Centers"
      ]
    },
    {
      "id": "m15-20",
      "number": 20,
      "subtopic": "Plane Geometry — Circles",
      "category": "Computation",
      "twistType": "Half-Chord Doubling",
      "sourceTag": "Excel Weekly Exam 1 — Q35 Style",
      "prompt": "Two circles, each with a radius of $10\\text{ cm}$, intersect such that the distance between their centers is $12\\text{ cm}$. What is the total length of their **common chord**?",
      "choices": [
        "$8\\text{ cm}$",
        "$12\\text{ cm}$",
        "$18\\text{ cm}$",
        "$16\\text{ cm}$"
      ],
      "answerIndex": 3,
      "solution": "Because both circles have the same radius $r = 10\\text{ cm}$, the common chord perpendicularly bisects the $12\\text{ cm}$ center-to-center line at distance $12/2 = 6\\text{ cm}$ from each center. By Pythagoras, half the chord is $\\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\text{ cm}$. Doubling gives full chord length $= 2(8) = 16\\text{ cm}$.",
      "calculatorTip": "Spot the scaled $3\\text{–}4\\text{–}5$ right triangle (`6-8-10`) and double the leg `8 × 2 = 16 cm`!",
      "trap": "Choice A ($8\\text{ cm}$) is only **half** the common chord—never forget to multiply by `2` for the full chord!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Plane Geometry — Circles"
      ]
    },
    {
      "id": "m15-21",
      "number": 21,
      "subtopic": "Plane Geometry — Similarity",
      "category": "Computation",
      "twistType": "Area-to-Length Square-Root Scaling",
      "sourceTag": "Excel Weekly Exam 1 — Q30 Style",
      "prompt": "An equilateral triangle has all three sides equal to $6\\text{ m}$ (with one side lying horizontally). The triangle is scaled down uniformly without changing its angles until its **new area is exactly half** of the original area. What is the **new height** of the triangle?",
      "choices": [
        "$2.60\\text{ m}$",
        "$3.00\\text{ m}$",
        "$3.67\\text{ m}$",
        "$4.24\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Original height of the $6\\text{ m}$ equilateral triangle is $h_1 = \\frac{\\sqrt{3}}{2}(6) = 3\\sqrt{3} \\approx 5.196\\text{ m}$. Because similar areas scale as $k^2$, cutting area in half ($A_2 / A_1 = 1/2$) scales every linear dimension by $k = \\frac{1}{\\sqrt{2}}$: $$h_2 = \\frac{3\\sqrt{3}}{\\sqrt{2}} = 3\\sqrt{1.5} = 3.67\\text{ m}$$",
      "calculatorTip": "Press `3 × √3 ÷ √2 = 3.674` $\\to$ `3.67 m`.",
      "trap": "Choice A ($2.60\\text{ m}$) wrongly divides the height by `2` instead of $\\sqrt{2}$; Choice D ($4.24\\text{ m}$) scales the side $6/\\sqrt{2}$ instead of the height!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Plane Geometry — Similarity"
      ]
    },
    {
      "id": "m15-22",
      "number": 22,
      "subtopic": "Solid Geometry — Frustums",
      "category": "Computation",
      "twistType": "Frustum Cross-Term Rr",
      "sourceTag": "Excel Math 04 — Solid Geometry",
      "prompt": "Find the volume of a frustum of a right circular cone having bottom radius $R = 6\\text{ cm}$, top radius $r = 3\\text{ cm}$, and perpendicular height $h = 8\\text{ cm}$.",
      "choices": [
        "$376.99\\text{ cm}^3$",
        "$527.79\\text{ cm}^3$",
        "$603.19\\text{ cm}^3$",
        "$753.98\\text{ cm}^3$"
      ],
      "answerIndex": 1,
      "solution": "Apply the conical frustum volume formula $V = \\frac{\\pi h}{3}(R^2 + r^2 + Rr)$: $$V = \\frac{\\pi (8)}{3}\\left(6^2 + 3^2 + 6 \\cdot 3\\right) = \\frac{8\\pi}{3}(36 + 9 + 18) = \\frac{8\\pi}{3}(63) = 168\\pi = 527.79\\text{ cm}^3$$",
      "calculatorTip": "Press `π × 8 ÷ 3 × (36 + 9 + 18) = 527.79`.",
      "trap": "Choice A ($376.99\\text{ cm}^3$) drops the middle geometric-mean term $Rr = 18$; Choice C ($603.19\\text{ cm}^3$) wrongly averages the two base areas $(B_1 + B_2)/2 \\times h$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Solid Geometry — Frustums"
      ]
    },
    {
      "id": "m15-23",
      "number": 23,
      "subtopic": "Solid Geometry — Spheres",
      "category": "Computation",
      "twistType": "Diameter vs. Radius Trap",
      "sourceTag": "Excel Math 04 — Math 05 Q1 Style",
      "prompt": "A spherical water storage tank has an inner **diameter** of $6\\text{ m}$. If water fills the bottom of the tank to a vertical depth of $h = 1\\text{ m}$, what is the volume of water inside the tank?",
      "choices": [
        "$8.38\\text{ m}^3$",
        "$17.80\\text{ m}^3$",
        "$25.13\\text{ m}^3$",
        "$56.55\\text{ m}^3$"
      ],
      "answerIndex": 0,
      "solution": "First convert diameter to radius: $R = 6/2 = 3\\text{ m}$. Now apply the one-base spherical segment volume formula $V = \\frac{\\pi h^2}{3}(3R - h)$: $$V = \\frac{\\pi (1^2)}{3}(3(3) - 1) = \\frac{8\\pi}{3} = 8.38\\text{ m}^3$$",
      "calculatorTip": "Press `π × 1^2 ÷ 3 × (9 - 1) = 8.38`.",
      "trap": "Choice B ($17.80\\text{ m}^3$) plugs diameter $D = 6$ in place of radius $R = 3$ into $(3R - h)$—ALWAYS halve diameter first!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Solid Geometry — Spheres"
      ]
    },
    {
      "id": "m15-24",
      "number": 24,
      "subtopic": "Analytic Geometry — Lines",
      "category": "Computation",
      "twistType": "Parallel Lines Sign Trap",
      "sourceTag": "Excel Math 05 — Analytic Geom 1 Q2",
      "prompt": "Find the perpendicular distance between the two parallel straight lines $15x - 8y - 10 = 0$ and $15x - 8y + 58 = 0$.",
      "choices": [
        "$2.82$",
        "$4.00$",
        "$5.20$",
        "$6.80$"
      ],
      "answerIndex": 1,
      "solution": "Both lines already share $A = 15$ and $B = -8$, with $C_1 = -10$ and $C_2 = +58$. Apply the parallel-line distance formula: $$d = \\frac{|C_2 - C_1|}{\\sqrt{A^2 + B^2}} = \\frac{|58 - (-10)|}{\\sqrt{15^2 + (-8)^2}} = \\frac{68}{\\sqrt{289}} = \\frac{68}{17} = 4.00$$",
      "calculatorTip": "Spot the `8-15-17` Pythagorean triple in the denominator: `|58 - (-10)| ÷ 17 = 68 ÷ 17 = 4`!",
      "trap": "Choice A ($2.82$) computes $|58 - 10|/17 = 48/17$ by dropping the minus sign on $C_1 = -10$—opposite-side lines ADD their $|C|$ distances!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Analytic Geometry — Lines"
      ]
    },
    {
      "id": "m15-25",
      "number": 25,
      "subtopic": "Analytic Geometry — Segment Division",
      "category": "Computation",
      "twistType": "Directed Fraction From Start",
      "sourceTag": "Excel Weekly Exam 1 — Q37 Style",
      "prompt": "Determine the coordinates of the point that lies **three-fifths of the way** from $P_1(-2, 5)$ to $P_2(8, -10)$.",
      "choices": [
        "$(4, -4)$",
        "$(2, -1)$",
        "$(3, -2.5)$",
        "$(4, 4)$"
      ],
      "answerIndex": 0,
      "solution": "Find the directed step $(\\Delta x, \\Delta y) = (8 - (-2),\\; -10 - 5) = (10, -15)$. Multiply by $k = \\frac{3}{5}$ and add to starting point $P_1(-2, 5)$: $$x = -2 + \\frac{3}{5}(10) = 4, \\qquad y = 5 + \\frac{3}{5}(-15) = -4$$ So the point is **$(4, -4)$**.",
      "calculatorTip": "Step $x$: `-2 + 0.6 × 10 = 4`; step $y$: `5 + 0.6 × (-15) = -4`.",
      "trap": "Choice B ($(2, -1)$) goes three-fifths of the way from $P_2$ back to $P_1$ (using $k = 2/5$); Choice C ($(3, -2.5)$) is the midpoint ($k = 1/2$).",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Analytic Geometry — Segment Division"
      ]
    },
    {
      "id": "m15-26",
      "number": 26,
      "subtopic": "Analytic Geometry — Circles",
      "category": "Computation",
      "twistType": "Axis-Tangency Radius Trap",
      "sourceTag": "Excel Weekly Exam 1 — Q42 Style",
      "prompt": "Find the general equation of the circle centered at $(-3, 4)$ that is **tangent to the $y$-axis**.",
      "choices": [
        "$x^2 + y^2 + 6x - 8y + 9 = 0$",
        "$x^2 + y^2 - 6x + 8y + 16 = 0$",
        "$x^2 + y^2 + 6x - 8y + 16 = 0$",
        "$x^2 + y^2 + 6x - 8y + 25 = 0$"
      ],
      "answerIndex": 2,
      "solution": "Because the circle touches the vertical **$y$-axis** ($x = 0$), its radius is the horizontal distance from center $(-3, 4)$ to $x = 0$: $r = |-3| = 3$. Expand $(x + 3)^2 + (y - 4)^2 = 3^2$: $$x^2 + 6x + 9 + y^2 - 8y + 16 = 9 \\implies x^2 + y^2 + 6x - 8y + 16 = 0$$",
      "calculatorTip": "Quick constant check: $F = h^2 + k^2 - r^2 = 9 + 16 - 9 = +16$ (notice $h^2$ cancels $r^2$, leaving exact $k^2 = 16$!).",
      "trap": "Choice A ($+9$) wrongly uses $r = |k| = 4$ (tangent to the **$x$-axis** instead of the $y$-axis!); Choice B flips the signs of $(h, k)$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Analytic Geometry — Circles"
      ]
    },
    {
      "id": "m15-27",
      "number": 27,
      "subtopic": "Analytic Geometry — Parabolas",
      "category": "Computation",
      "twistType": "Complete the Square & Focus Shift",
      "sourceTag": "Excel Math 05 — Analytic Geom 2",
      "prompt": "Find the **focus** and **latus rectum length** of the parabola $y^2 - 6y - 12x + 33 = 0$.",
      "choices": [
        "Focus $(-1, 3)$, $\\text{LR} = 12$",
        "Focus $(5, 3)$, $\\text{LR} = 12$",
        "Focus $(2, 6)$, $\\text{LR} = 12$",
        "Focus $(5, 3)$, $\\text{LR} = 6$"
      ],
      "answerIndex": 1,
      "solution": "Complete the square in $y$: $(y^2 - 6y + 9) = 12x - 33 + 9 \\implies (y - 3)^2 = 12(x - 2)$. This horizontal parabola opens **right** with vertex $(h, k) = (2, 3)$ and $4p = 12 \\implies p = 3$. Stepping $+3$ units right from the vertex puts the focus at **$(2 + 3, 3) = (5, 3)$**, and $\\text{LR} = |4p| = 12$.",
      "calculatorTip": "Check: $(y-3)^2 = 12(x-2)$ has $h=2, k=3, p=12/4=3$; focus adds $p$ to the **unsquared** variable ($x$): $(5, 3)$.",
      "trap": "Choice A ($(-1, 3)$) steps left onto the **directrix** ($x = 2 - 3 = -1$) instead of the focus; Choice C adds $p$ to $y$ instead of $x$!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Analytic Geometry — Parabolas"
      ]
    },
    {
      "id": "m15-28",
      "number": 28,
      "subtopic": "Analytic Geometry — Ellipses",
      "category": "Computation",
      "twistType": "Focus-to-Directrix Geometry",
      "sourceTag": "Excel Math 05 — Analytic Geom 2 Q1",
      "prompt": "An ellipse has one focus at the origin $(0, 0)$, its corresponding directrix at the vertical line $x = 6$, and eccentricity $e = 0.5$. Find the length of its **semi-major axis $a$**.",
      "choices": [
        "$2.0$",
        "$3.0$",
        "$4.0$",
        "$6.0$"
      ],
      "answerIndex": 2,
      "solution": "For an ellipse, the distance from the center to a focus is $c = ae$ and from the center to the corresponding directrix is $a/e$. Therefore, the gap between the focus ($x = 0$) and its nearer directrix ($x = 6$) is: $$\\frac{a}{e} - ae = 6 \\implies a\\left(\\frac{1}{0.5} - 0.5\\right) = 6 \\implies 1.5a = 6 \\implies a = 4.0$$",
      "calculatorTip": "Use the direct focus-to-directrix formula $d_{FD} = a\\frac{1 - e^2}{e} \\implies a = \\frac{6(0.5)}{1 - 0.25} = \\frac{3}{0.75} = 4.0$.",
      "trap": "Choice B ($3.0$) wrongly sets $a/e = 6$ (treating the origin as the **center** instead of the **focus**!).",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Analytic Geometry — Ellipses"
      ]
    },
    {
      "id": "m15-29",
      "number": 29,
      "subtopic": "Analytic Geometry — Conic Classification",
      "category": "Concept/Twist",
      "twistType": "Discriminant & Hyperbola Axis Vocab",
      "sourceTag": "Excel Weekly Exam 1 — Q36, Q48 & Q50",
      "prompt": "For the general second-degree conic $Ax^2 + Bxy + Cy^2 + Dx + Ey + F = 0$, if $B^2 - 4AC > 0$, what conic section is formed—and what is the segment of length $2b$ through its center perpendicular to the transverse axis called?",
      "choices": [
        "Ellipse; minor axis",
        "Parabola; directrix",
        "Hyperbola; latus rectum",
        "Hyperbola; conjugate axis"
      ],
      "answerIndex": 3,
      "solution": "A positive conic discriminant **$B^2 - 4AC > 0$** identifies a **hyperbola** (with eccentricity $e > 1$). In a hyperbola, the axis through the foci of length $2a$ is the **transverse axis**, while the perpendicular segment of length $2b$ through the center is the **conjugate axis**.",
      "calculatorTip": "Memory check: $B^2 - 4AC < 0 \\to$ Ellipse ($0 < e < 1$); $= 0 \\to$ Parabola ($e = 1$); $> 0 \\to$ Hyperbola ($e > 1$, transverse + conjugate axes).",
      "trap": "Never call the $2b$ segment of a hyperbola the 'minor axis'—major/minor belong to ellipses, while transverse/conjugate belong to hyperbolas!",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Analytic Geometry — Conic Classification"
      ]
    },
    {
      "id": "m15-30",
      "number": 30,
      "subtopic": "3D Analytic Geometry",
      "category": "Computation",
      "twistType": "Direction Cosines Sum of Squares",
      "sourceTag": "Excel Weekly Exam 1 — Q44 Style",
      "prompt": "A straight steel guy wire in 3D space makes an angle $\\alpha = 60^\\circ$ with the positive $x$-axis and $\\beta = 45^\\circ$ with the positive $y$-axis. What **acute angle $\\gamma$** does it make with the positive $z$-axis?",
      "choices": [
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$",
        "$75^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "The sum of the squares of the three 3D direction cosines ALWAYS equals `1`: $$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$$ Plug in $\\cos 60^\\circ = \\frac{1}{2}$ and $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$: $$\\frac{1}{4} + \\frac{1}{2} + \\cos^2\\gamma = 1 \\implies \\cos^2\\gamma = \\frac{1}{4} \\implies \\cos\\gamma = +\\frac{1}{2} \\implies \\gamma = 60^\\circ$$",
      "calculatorTip": "Press `cos⁻¹(√(1 - cos(60)^2 - cos(45)^2)) = 60°`.",
      "trap": "Choice D ($75^\\circ$) wrongly assumes the three 3D axis angles sum to $180^\\circ$ ($180 - 60 - 45 = 75^\\circ$)—they do NOT! Always use $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "3D Analytic Geometry"
      ]
    }
  ]
});
