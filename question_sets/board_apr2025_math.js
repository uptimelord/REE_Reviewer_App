window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "board_apr2025_math",
  "title": "April 2025 REE Math Practice (Examinee Recollection Reconstruction)",
  "shortTitle": "Apr 2025 Math Practice (Recollection)",
  "subject": "Mathematics",
  "weekTag": "April 2025 Board Exam",
  "recommendedMinutes": 55,
  "description": "37 Python-verified Mathematics practice items reconstructed from examinee recollections of the April 2025 REE exam cycle (practice reconstruction, not an official PRC examination paper), with math repairs, plain-English solutions, and corrected source answer-key errata.",
  "questions": [
    {
      "id": "apr25m-01",
      "number": 1,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Immediate Variable Update",
      "sourceTag": "April 2025 Math PDF — Page 1",
      "prompt": "Which iterative numerical method updates each variable **immediately** as soon as its new value is computed?",
      "choices": [
        "Jacobi method",
        "Gauss–Seidel method",
        "Newton–Raphson method",
        "Bisection method"
      ],
      "answerIndex": 1,
      "solution": "In the **Gauss–Seidel method** for linear systems $Ax = b$, as soon as you compute a new value for $x_1$, you plug it straight into the equation for $x_2$ inside the **very same pass**. By contrast, the **Jacobi method** waits and uses only the previous iteration's values until the whole sweep finishes.",
      "calculatorTip": "Memory hook: **G**auss–**S**eidel = **G**rab **S**traightaway (uses fresh values immediately).",
      "trap": "Choice A (Jacobi) delays all updates until the end of the pass; Choices C and D find roots of $f(x) = 0$, not linear systems.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Numerical Methods"
      ]
    },
    {
      "id": "apr25m-02",
      "number": 2,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Jacobi vs. Gauss–Seidel",
      "sourceTag": "April 2025 Math PDF — Page 1 (Recall Item; Distractors Added)",
      "prompt": "What is the main operational difference between the **Jacobi method** and the **Gauss–Seidel method**?",
      "choices": [
        "Gauss–Seidel updates each variable immediately using the newest values within the same iteration.",
        "Jacobi requires computing the first derivative $f'(x)$ at every step.",
        "Gauss–Seidel solves nonlinear equations directly in a single step without iterating.",
        "Jacobi always converges twice as fast as Gauss–Seidel on diagonally dominant systems."
      ],
      "answerIndex": 0,
      "solution": "Both Jacobi and Gauss–Seidel solve linear systems $Ax = b$ by rewriting each row for its diagonal unknown. The defining difference is **when updates take effect**: Gauss–Seidel plugs newly solved values in **immediately** within the same pass, which often converges in fewer iterations than Jacobi (roughly half as many for many common symmetric positive-definite or consistently ordered 2-cyclic systems, though not universally faster for every matrix).",
      "calculatorTip": "Same algebra setup, different timing: **Jacobi = batch update**, **Gauss–Seidel = immediate update**.",
      "trap": "Note: The source PDF preserved only the recalled answer ('Updates immediately'); Choices B–D are standard distractors testing method roles and convergence speed.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Numerical Methods"
      ]
    },
    {
      "id": "apr25m-03",
      "number": 3,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Method Classification",
      "sourceTag": "April 2025 Math PDF — Page 1",
      "prompt": "Which of the following numerical methods is **NOT** used in root finding ($f(x) = 0$)?",
      "choices": [
        "Secant method",
        "Gaussian elimination",
        "Bisection method",
        "Newton–Raphson method"
      ],
      "answerIndex": 1,
      "solution": "**Gaussian elimination** is a **direct linear-system solver** for $Ax = b$ (using row operations to reach upper-triangular form). Secant, Bisection, and Newton–Raphson are all **root-finding methods** for solving $f(x) = 0$.",
      "calculatorTip": "Sort by problem shape: $f(x)=0 \\to$ Bisection / False Position / Secant / Newton–Raphson; $Ax=b \\to$ Gaussian elimination / LU / Jacobi / Gauss–Seidel.",
      "trap": "Don't confuse **Gaussian elimination** (linear systems) with root-finding methods just because both appear in Numerical Methods.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Numerical Methods"
      ]
    },
    {
      "id": "apr25m-04",
      "number": 4,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Chart Data Types",
      "sourceTag": "April 2025 Math PDF — Page 1",
      "prompt": "Which of the following types of data is used in **Bar Graphs**?",
      "choices": [
        "Categorical Data",
        "Quantitative Data",
        "Historical Data",
        "Both Categorical and Quantitative Data"
      ],
      "answerIndex": 3,
      "solution": "A **bar graph** pairs **categorical data** (the named groups or labels along one axis, such as motor brands or fault types) with **quantitative data** (the numerical counts, averages, or totals represented by each bar's height/length), so it uses **both categorical and quantitative data**.",
      "calculatorTip": "Bar graph axes: **Categories** on one axis + **Quantities (bar lengths)** on the other $\\to$ **Both**.",
      "trap": "Choosing only A or only B misses the other axis! (By contrast, a **histogram** bins a single continuous quantitative variable with touching bars.) Note: Some introductory statistics taxonomies classify bar graphs under 'categorical data charts' (after the grouping variable), even though bar heights represent quantitative values.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "apr25m-05",
      "number": 5,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Newton–Raphson Requirement",
      "sourceTag": "April 2025 Math PDF — Page 1 (Recall Item; Distractors Added)",
      "prompt": "What mathematical input is strictly required to evaluate each step of the **Newton–Raphson method**?",
      "choices": [
        "Derivatives ($f'(x)$)",
        "Two starting points whose function values have opposite signs",
        "An inverted coefficient matrix $A^{-1}$",
        "Equally spaced Simpson integration panels"
      ],
      "answerIndex": 0,
      "solution": "Newton–Raphson steps along the tangent line using $$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$ Because $f'(x_n)$ sits right in the denominator, you MUST know the **derivative** of the function (and $f'(x_n)$ cannot be zero).",
      "calculatorTip": "Remember the update fraction: $x_{\\text{new}} = x - f/f'$ $\\to$ needs the **derivative** $f'$.",
      "trap": "Choice B describes Bisection/False Position (which need NO derivatives); if $f'(x)$ is unavailable, switch to the **Secant method**.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Numerical Methods"
      ]
    },
    {
      "id": "apr25m-06",
      "number": 6,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Smoothness Condition",
      "sourceTag": "April 2025 Math PDF — Page 1 (Recall Item; Distractors Added)",
      "prompt": "In order to use the **Newton–Raphson method** on $f(x) = 0$, what condition must the function $f(x)$ satisfy near the root?",
      "choices": [
        "It must be differentiable.",
        "It must be a polynomial of degree $2$ or less.",
        "It must be strictly positive everywhere.",
        "It must be periodic with constant amplitude."
      ],
      "answerIndex": 0,
      "solution": "Because Newton–Raphson computes $f'(x_n)$ at every step to draw a tangent line to the $x$-axis, the function $f(x)$ must be **differentiable** (smooth with a well-defined nonzero slope) in the neighborhood of the root.",
      "calculatorTip": "Sharp corners, jumps, or vertical tangents break $f'(x)$ $\\to$ Newton–Raphson needs a **differentiable** function.",
      "trap": "Notice the April 2025 board exam tested this same idea in two consecutive wordings (Q5: 'Derivatives', Q6: 'Differentiable').",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Numerical Methods"
      ]
    },
    {
      "id": "apr25m-07",
      "number": 7,
      "subtopic": "Differential Equations",
      "category": "Computation",
      "twistType": "Variable Separable ODE",
      "sourceTag": "April 2025 Math PDF — Pages 1–2",
      "prompt": "Find the general solution of the differential equation $$\\frac{dy}{dx} = \\frac{y}{x}$$",
      "choices": [
        "$y = cx$",
        "$y = c$",
        "$y = \\dfrac{c}{x}$",
        "$y = x$"
      ],
      "answerIndex": 0,
      "solution": "Separate $y$ and $x$ onto opposite sides: $$\\frac{dy}{y} = \\frac{dx}{x}$$ Integrate both sides: $$\\ln|y| = \\ln|x| + C_1 \\implies |y| = e^{C_1}|x| \\implies y = cx$$ Quick derivative check: if $y = cx$, then $y' = c = y/x$.",
      "calculatorTip": "Fast board-exam check: differentiate each choice! For $y = cx$, $dy/dx = c$ and $y/x = cx/x = c$ — exact match.",
      "trap": "Choice C ($y = c/x$) solves $dy/dx = -y/x$ (with a minus sign!); Choice D ($y = x$) drops the arbitrary constant $c$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential Equations"
      ]
    },
    {
      "id": "apr25m-08",
      "number": 8,
      "subtopic": "Differential Equations",
      "category": "Concept/Twist",
      "twistType": "Zero-Slope ODE",
      "sourceTag": "April 2025 Math PDF — Page 2",
      "prompt": "What is the general solution of the differential equation $$\\frac{dy}{dx} = 0$$",
      "choices": [
        "$y = 0$",
        "$y = c$",
        "$y = x$",
        "$y = 1$"
      ],
      "answerIndex": 1,
      "solution": "If a function's rate of change (slope) is zero everywhere, the function never changes—it stays equal to **any constant $c$**: $$y = \\int 0\\,dx = c$$",
      "calculatorTip": "Zero slope = flat horizontal line at ANY height $c$ ($y = c$).",
      "trap": "Choices A ($y = 0$) and D ($y = 1$) are only single particular solutions; a **general** solution of a 1st-order ODE must carry one arbitrary constant $c$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential Equations"
      ]
    },
    {
      "id": "apr25m-09",
      "number": 9,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Histogram Definition",
      "sourceTag": "April 2025 Math PDF — Page 2",
      "prompt": "Which of the following **BEST** describes the purpose of a **histogram**?",
      "choices": [
        "To show the relationship between two variables",
        "To show variation in weight over time",
        "To show the distribution of continuous data",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "A **histogram** groups a single **continuous numerical variable** (like resistor tolerances, line voltages, or heights) into touching class intervals (bins) so you can immediately see its **distribution shape**—center, spread, skewness, and peaks.",
      "calculatorTip": "Match the chart: **Scatter plot** = 2 variables; **Line chart** = change over time; **Histogram** = distribution of continuous data.",
      "trap": "Choice A describes a scatter plot; Choice B describes a time-series line graph.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "apr25m-10",
      "number": 10,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Optimization Ratio",
      "sourceTag": "April 2025 Math PDF — Page 2",
      "prompt": "A cylindrical container **open at the top** is designed to have **minimum surface area** for a given fixed volume. What is the relationship of its radius $r$ to its height $h$?",
      "choices": [
        "$\\text{Radius} = \\text{height}$",
        "$\\text{Radius} = 2 \\times \\text{height}$",
        "$\\text{Radius} = \\text{height}/2$",
        "$\\text{Radius} = 3 \\times \\text{height}$"
      ],
      "answerIndex": 0,
      "solution": "For an open-top cylinder, volume is $V = \\pi r^2 h \\implies h = \\dfrac{V}{\\pi r^2}$. Surface area (bottom circle + side wall) is: $$S = \\pi r^2 + 2\\pi r h = \\pi r^2 + \\frac{2V}{r}$$ Set $\\dfrac{dS}{dr} = 0$: $$2\\pi r - \\frac{2V}{r^2} = 0 \\implies V = \\pi r^3$$ Since $V = \\pi r^2 h$, equate both: $\\pi r^2 h = \\pi r^3 \\implies r = h$ (**Radius = height**).",
      "calculatorTip": "Classic board-exam pair to memorize: **Open-top can** $\\to r = h$ (diameter $= 2h$); **Closed can (with lid)** $\\to h = 2r$ (diameter $= h$).",
      "trap": "Choice C ($r = h/2$, i.e. $h = 2r$) is the answer for a **CLOSED** cylinder (with both top and bottom lids)—always check whether the top is open or closed!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-11",
      "number": 11,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Pappus Second Theorem (Torus Volume)",
      "sourceTag": "April 2025 Math PDF — Page 2 (OCR Repaired)",
      "prompt": "Find the volume (in cubic units) generated by rotating the circle $$x^2 + y^2 + 6x + 4y + 12 = 0$$ about the $y$-axis.",
      "choices": [
        "$47.23$",
        "$59.22$",
        "$62.11$",
        "$88.88$"
      ],
      "answerIndex": 1,
      "solution": "Complete the square to find the circle's center and radius: $$(x + 3)^2 + (y + 2)^2 = 9 + 4 - 12 = 1$$ So the circle has radius $r = 1$ (area $A = \\pi r^2 = \\pi$) and center $(-3, -2)$. The distance from the center to the **$y$-axis** is $\\bar{x} = |-3| = 3$. By **Pappus's Second Theorem** ($V = 2\\pi \\bar{d} A$): $$V = (2\\pi \\cdot 3)(\\pi \\cdot 1^2) = 6\\pi^2 \\approx 59.2176 \\approx 59.22\\text{ cubic units}$$",
      "calculatorTip": "Torus shortcut: $V = 2\\pi^2 R r^2$. Here $R = 3$, $r = 1 \\implies 2 \\times \\pi^2 \\times 3 \\times 1 = 6\\pi^2 = 59.22$.",
      "trap": "Don't use $\\bar{y} = 2$ (that's the distance to the $x$-axis, giving $4\\pi^2 = 39.48$). Note: the raw PDF OCR merged `+ 12 = 0` into `120`; exact original Choice D (`88.88`) is preserved from unblurred Page 2.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-12",
      "number": 12,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Disk Method About Shifted Vertical Line",
      "sourceTag": "April 2025 Math PDF — Pages 2–3",
      "prompt": "The area bounded by the curve $y^2 = 12x$ and the line $x = 3$ is revolved about the line $x = 3$. What is the volume generated?",
      "choices": [
        "$186$",
        "$179$",
        "$181$",
        "$184$"
      ],
      "answerIndex": 2,
      "solution": "First find where $y^2 = 12x$ meets the vertical boundary $x = 3$: $$y^2 = 12(3) = 36 \\implies y = \\pm 6$$ Take a horizontal strip perpendicular to the axis of revolution $x = 3$. Its radius from $x = 3$ to the parabola $x = \\dfrac{y^2}{12}$ is $R(y) = 3 - \\dfrac{y^2}{12}$. By the **Disk Method** (using symmetry about the $x$-axis): $$V = \\pi \\int_{-6}^{6} \\left(3 - \\frac{y^2}{12}\\right)^2 dy = 2\\pi \\int_{0}^{6} \\left(9 - \\frac{y^2}{2} + \\frac{y^4}{144}\\right) dy$$ Evaluate: $$V = 2\\pi \\left[9y - \\frac{y^3}{6} + \\frac{y^5}{720}\\right]_{0}^{6} = 2\\pi (54 - 36 + 10.8) = 57.6\\pi \\approx 180.96 \\approx 181$$",
      "calculatorTip": "Parabolic-segment Pappus shortcut: $A = \\frac{2}{3}(\\text{width})(\\text{height}) = \\frac{2}{3}(3)(12) = 24$, centroid sits $\\frac{2}{5}$ of the width from the base $x = 3$ ($\\bar{d} = 1.2$), so $V = 2\\pi(1.2)(24) = 57.6\\pi = 180.96 \\approx 181$!",
      "trap": "Don't revolve about $x = 0$ by accident (that uses radius $3$ minus hole $y^2/12$, giving a completely different washer volume). Here the axis is right on the flat edge $x = 3$, so it's a solid disk of radius $3 - y^2/12$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-13",
      "number": 13,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Sum & Product to Quadratic",
      "sourceTag": "April 2025 Math PDF — Page 3",
      "prompt": "Find the complex numbers whose sum is $4$ and whose product is $8$.",
      "choices": [
        "$1 \\pm 2i$",
        "$2 \\pm i$",
        "$1 \\pm i$",
        "$2 \\pm 2i$"
      ],
      "answerIndex": 3,
      "solution": "Two numbers with sum $S = 4$ and product $P = 8$ are the roots of the quadratic equation: $$z^2 - Sz + P = 0 \\implies z^2 - 4z + 8 = 0$$ Apply the quadratic formula: $$z = \\frac{4 \\pm \\sqrt{4^2 - 4(1)(8)}}{2} = \\frac{4 \\pm \\sqrt{-16}}{2} = \\frac{4 \\pm 4i}{2} = 2 \\pm 2i$$ Check: $(2 + 2i) + (2 - 2i) = 4$ and $(2 + 2i)(2 - 2i) = 2^2 + 2^2 = 8$.",
      "calculatorTip": "Instant check on any conjugate pair $a \\pm bi$: sum $= 2a$ and product $= a^2 + b^2$. We need $2a = 4 \\implies a = 2$, and $2^2 + b^2 = 8 \\implies b = 2 \\implies 2 \\pm 2i$.",
      "trap": "Remember $(a + bi)(a - bi) = a^2 + b^2$ (PLUS, not minus!). Choice B ($2 \\pm i$) has sum $4$ but product $2^2 + 1^2 = 5 \\ne 8$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Complex Numbers"
      ]
    },
    {
      "id": "apr25m-14",
      "number": 14,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Economic Speed Optimization",
      "sourceTag": "April 2025 Math PDF — Page 3",
      "prompt": "The cost per hour of running a boat is proportional to the cube of the speed of the boat. At what speed will the boat run against a current of $8\\text{ kph}$ in order to go a given distance most economically?",
      "choices": [
        "15 kph",
        "14 kph",
        "13 kph",
        "12 kph"
      ],
      "answerIndex": 3,
      "solution": "Let $v$ be the boat's speed in still water and $c = 8\\text{ kph}$ be the opposing current. Running upstream, the boat's net ground speed is $(v - c)$, so the time to cover distance $D$ is $t = \\dfrac{D}{v - c}$. Total trip cost is: $$C(v) = (\\text{cost/hr}) \\times t = k v^3 \\cdot \\frac{D}{v - c} = kD \\frac{v^3}{v - c}$$ Differentiate and set $C'(v) = 0$: $$\\frac{3v^2(v - c) - v^3(1)}{(v - c)^2} = 0 \\implies v^2(2v - 3c) = 0 \\implies v = \\frac{3}{2}c = 1.5c$$ Plug in $c = 8\\text{ kph}$: $$v = 1.5(8) = 12\\text{ kph}$$",
      "calculatorTip": "Memorize this classic REE board-exam shortcut: when hourly cost $\\propto v^n$ against current $c$, optimal still-water speed is $v = \\dfrac{n}{n - 1} c$. For $n = 3$: $v = 1.5c = 1.5(8) = 12\\text{ kph}$!",
      "trap": "Make sure you use the net upstream speed $(v - c)$ in the time denominator—if you forget to subtract the current, there's no finite optimum above $8\\text{ kph}$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-15",
      "number": 15,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Economic Speed Optimization",
      "sourceTag": "April 2025 Math PDF — Page 3",
      "prompt": "The cost per hour of running a boat is proportional to the cube of the speed of the boat. At what speed will the boat run against a current of $4\\text{ kph}$ in order to go a given distance most economically?",
      "choices": [
        "6 kph",
        "12 kph",
        "20 kph",
        "24 kph"
      ],
      "answerIndex": 0,
      "solution": "With hourly operating cost $k v^3$ and opposing current $c = 4\\text{ kph}$, total cost for a fixed distance $D$ is $$C(v) = kD \\frac{v^3}{v - 4}$$ Setting $\\dfrac{dC}{dv} = 0$ gives $3v^2(v - 4) - v^3 = 0 \\implies 2v = 12 \\implies v = \\dfrac{3}{2}c = 1.5(4) = 6\\text{ kph}$.",
      "calculatorTip": "Same $v = 1.5c$ rule from Q14: $1.5 \\times 4 = 6\\text{ kph}$ in 2 seconds!",
      "trap": "Notice the April 2025 board exam included two variants of this exact problem back-to-back on Page 3 (Q14 with $c = 8\\text{ kph} \\to 12\\text{ kph}$, and Q15 with $c = 4\\text{ kph} \\to 6\\text{ kph}$).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-16",
      "number": 16,
      "subtopic": "Engineering Data Analysis",
      "category": "Computation",
      "twistType": "Binomial Distribution Variance",
      "sourceTag": "April 2025 Math PDF — Page 3",
      "prompt": "From past experience, it is known $90\\%$ of one-year-old children can distinguish their mother's voice from the voice of a similar-sounding female. A random sample of $20$ one-year-olds are given this voice recognition test. Let the random variable $x$ denote the number of children who do **NOT** recognize their mother's voice. Find the variance.",
      "choices": [
        "$2$",
        "$1.8$",
        "$4.2$",
        "$1.5$"
      ],
      "answerIndex": 1,
      "solution": "Each child is an independent yes/no trial, so $x$ follows a **Binomial distribution** with $n = 20$. Because $x$ counts children who do **NOT** recognize their mother's voice: $$p = 1 - 0.90 = 0.10, \\quad q = 1 - p = 0.90$$ The Binomial variance is: $$\\sigma^2 = npq = 20(0.10)(0.90) = 1.8$$",
      "calculatorTip": "Binomial variance is symmetric in $p$ and $q$: `20 × 0.10 × 0.90 = 1.8`.",
      "trap": "Choice A ($2$) is the **mean** $\\mu = np = 20(0.10) = 2$, NOT the variance! Always multiply by the extra factor $q$ for variance $\\sigma^2 = npq$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "apr25m-17",
      "number": 17,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Hyperbola from Focus & Asymptote",
      "sourceTag": "April 2025 Math PDF — Page 4",
      "prompt": "What is the equation of the hyperbola with a focus at $(-3 - 3\\sqrt{13},\\; 1)$, asymptotes intersecting at $(-3, 1)$, and one asymptote passing through the point $(1, 7)$?",
      "choices": [
        "$4x^2 - 9y^2 + 54x + 8y - 247 = 0$",
        "$4x^2 + 9y^2 + 54x - 8y - 247 = 0$",
        "$9x^2 - 4y^2 + 54x + 8y - 247 = 0$",
        "$9x^2 + 9y^2 + 54x - 8y + 284 = 0$"
      ],
      "answerIndex": 2,
      "solution": "Asymptotes intersect at the **center** $(h, k) = (-3, 1)$. Because the focus $(-3 - 3\\sqrt{13}, 1)$ shares the same $y = 1$, the transverse axis is **horizontal** with $c = 3\\sqrt{13}$, so $c^2 = 117$. The asymptote through $(-3, 1)$ and $(1, 7)$ has slope: $$m = \\frac{7 - 1}{1 - (-3)} = \\frac{6}{4} = \\frac{3}{2} = \\frac{b}{a}$$ Using $c^2 = a^2 + b^2$ with $b = \\frac{3}{2}a$: $$a^2 + \\frac{9}{4}a^2 = \\frac{13}{4}a^2 = 117 \\implies a^2 = 36,\\quad b^2 = 81$$ Standard form: $$\\frac{(x + 3)^2}{36} - \\frac{(y - 1)^2}{81} = 1$$ Multiply through by $324$: $$9(x^2 + 6x + 9) - 4(y^2 - 2y + 1) - 324 = 0 \\implies 9x^2 - 4y^2 + 54x + 8y - 247 = 0$$",
      "calculatorTip": "Instant elimination: Choices B and D have $+$ between $x^2$ and $y^2$ (ellipses/circles, NOT hyperbolas!). Between A and C, $b/a = 3/2 \\implies b^2/a^2 = 9/4$, so $9$ must multiply $x^2$ $\\to$ Choice C.",
      "trap": "Choice A swaps $a^2$ and $b^2$ (putting $4$ on $x^2$ and $-9$ on $y^2$, which gives asymptote slope $2/3$ instead of $3/2$).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-18",
      "number": 18,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Line Segment Extension",
      "sourceTag": "April 2025 Math PDF — Page 4 (OCR Minus Sign Fixed)",
      "prompt": "The line segment from $(-1, 4)$ to $(2, -2)$ is extended **three times its own length** beyond $(2, -2)$. What is the terminal point?",
      "choices": [
        "$(11, -18)$",
        "$(11, -24)$",
        "$(11, -20)$",
        "$(-11, -20)$"
      ],
      "answerIndex": 2,
      "solution": "First find the step vector from $P_1(-1, 4)$ to $P_2(2, -2)$: $$\\Delta x = 2 - (-1) = 3, \\quad \\Delta y = -2 - 4 = -6$$ Extending the segment **three times its own length** past $P_2$ adds $3(\\Delta x, \\Delta y)$ to $P_2$: $$x = 2 + 3(3) = 11, \\quad y = -2 + 3(-6) = -20$$ So the terminal point is **$(11, -20)$**.",
      "calculatorTip": "Think in steps: starting from $P_1$, total distance is $1 + 3 = 4$ steps: $-1 + 4(3) = 11$ and $4 + 4(-6) = -20$.",
      "trap": "Choice A $(11, -18)$ adds $3(-6) = -18$ to $0$ instead of to $-2$. (Note: The raw PDF OCR dropped the minus sign on `-2`, printing `(2, 2)`; this same classic item appears cleanly as `(2, -2)` on your Weekly Exam 1 Q40.)",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-19",
      "number": 19,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Complex Limit Cancellation",
      "sourceTag": "April 2025 Math PDF — Page 4 (OCR Exponents Repaired)",
      "prompt": "Evaluate the complex limit $$\\lim_{z \\to 1 + i} \\frac{(z - 1 - i)^2}{(z^2 - 2z + 2)^2}$$",
      "choices": [
        "$-\\dfrac{1}{4}$",
        "$-12 + 6i$",
        "$-\\dfrac{4}{341}$",
        "$\\dfrac{\\sqrt{2}(1 + i)}{2}$"
      ],
      "answerIndex": 0,
      "solution": "Factor the quadratic inside the denominator using the quadratic formula (or completing the square): $$z^2 - 2z + 2 = (z - 1)^2 + 1 = (z - 1 - i)(z - 1 + i)$$ Square that factorization and cancel the common $(z - 1 - i)^2$ factor: $$\\frac{(z - 1 - i)^2}{(z - 1 - i)^2 (z - 1 + i)^2} = \\frac{1}{(z - 1 + i)^2}$$ Now plug in $z = 1 + i$: $$\\frac{1}{((1 + i) - 1 + i)^2} = \\frac{1}{(2i)^2} = \\frac{1}{-4} = -\\frac{1}{4}$$",
      "calculatorTip": "Always factor $(z - z_0)$ out of the denominator first! Remember $(2i)^2 = 4i^2 = -4$.",
      "trap": "Plugging $z = 1 + i$ straight in gives $0/0$—don't guess $0$ or $1$! Also remember $i^2 = -1$, giving a negative real result ($-1/4$).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Complex Numbers"
      ]
    },
    {
      "id": "apr25m-20",
      "number": 20,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Complex Double-Angle Identity",
      "sourceTag": "April 2025 Math PDF — Page 4",
      "prompt": "For a complex variable $z$, if $\\cos z = 2$, find the exact value of $\\cos 2z$.",
      "choices": [
        "$7$",
        "$14$",
        "$21$",
        "$26$"
      ],
      "answerIndex": 0,
      "solution": "For complex numbers, $|\\cos z|$ can be larger than $1$, and ALL standard trig identities still hold identically! Apply the double-angle identity: $$\\cos 2z = 2\\cos^2 z - 1$$ Plug in $\\cos z = 2$: $$\\cos 2z = 2(2)^2 - 1 = 8 - 1 = 7$$",
      "calculatorTip": "You do NOT need to solve for $z$! Just punch `2 × 2^2 - 1 = 7`.",
      "trap": "Many students freeze when seeing $\\cos z = 2$ because real cosines stay in $[-1, 1]$—for complex $z$, $\\cos z$ is unbounded and $2\\cos^2 z - 1$ works directly.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Complex Numbers"
      ]
    },
    {
      "id": "apr25m-21",
      "number": 21,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Geometric Progression Sum",
      "sourceTag": "April 2025 Math PDF — Page 4 (OCR Typo 720 -> 729 Fixed)",
      "prompt": "There are **four geometric means** inserted between $3$ and $729$. Find the **sum** of the resulting geometric progression.",
      "choices": [
        "$1092$",
        "$1094$",
        "$1082$",
        "$1084$"
      ],
      "answerIndex": 0,
      "solution": "Inserting $4$ geometric means between $a_1 = 3$ and the last term $729$ creates $n = 4 + 2 = 6$ terms total: $$a_6 = a_1 r^{5} \\implies 729 = 3r^5 \\implies r^5 = 243 \\implies r = 3$$ The 6 terms are $3,\\; 9,\\; 27,\\; 81,\\; 243,\\; 729$. Sum formula: $$S_6 = \\frac{a_1(r^6 - 1)}{r - 1} = \\frac{3(3^6 - 1)}{3 - 1} = \\frac{3(728)}{2} = 1092$$",
      "calculatorTip": "Fast check: $3 + 9 + 27 + 81 + 243 + 729 = 1092$ (or shortcut $S = \\dfrac{r a_n - a_1}{r - 1} = \\dfrac{3(729) - 3}{2} = 1092$).",
      "trap": "Four means between two endpoints means **$6$ terms total** (not $4$ or $5$!). Also note: the raw PDF had an OCR typo printing `720` instead of `729`.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-22",
      "number": 22,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Linear Word Problem",
      "sourceTag": "April 2025 Math PDF — Page 5",
      "prompt": "Michael has $16$ CDs. This is **four more than twice** the amount that Kathleen has. How many CDs does Kathleen have?",
      "choices": [
        "$10$",
        "$6$",
        "$12$",
        "$18$"
      ],
      "answerIndex": 1,
      "solution": "Let $K$ be the number of CDs Kathleen has. Translate 'four more than twice $K$' as $2K + 4$: $$2K + 4 = 16 \\implies 2K = 12 \\implies K = 6$$ Check: twice $6$ is $12$, and four more than $12$ is $16$.",
      "calculatorTip": "Undo the sentence in reverse order: $(16 - 4) \\div 2 = 6$.",
      "trap": "Choice A ($10$) comes from adding $4$ instead of subtracting: $(16 + 4)/2 = 10$. Always plug your answer back into the wording!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-23",
      "number": 23,
      "subtopic": "Engineering Data Analysis",
      "category": "Computation",
      "twistType": "Chebyshev's Theorem Bound",
      "sourceTag": "April 2025 Math PDF — Page 5 (OCR Typo 11.18 -> 11.1% Fixed)",
      "prompt": "A college placement office conducted a survey of $100$ engineers who graduated from Stanford University. Their mean salary was **USD 72,000** with a standard deviation of **USD 8,000**. Without assuming a Normal distribution, the percentage of these engineers who earn **more than USD 96,000 or less than USD 48,000** is:",
      "choices": [
        "approximately $0\\%$",
        "at least $5.6\\%$ ($1/18$ of the engineers)",
        "at most $5.6\\%$ ($1/18$ of the engineers)",
        "at most $11.1\\%$ ($1/9$ of the engineers)"
      ],
      "answerIndex": 3,
      "solution": "Find how many standard deviations $k$ the cutoffs lie away from the mean: $$k = \\frac{96{,}000 - 72{,}000}{8{,}000} = \\frac{24{,}000}{8{,}000} = 3, \\quad \\frac{72{,}000 - 48{,}000}{8{,}000} = 3$$ Because the problem does **not** state the salaries are Normally distributed, apply **Chebyshev's Theorem**: at least $1 - \\dfrac{1}{k^2}$ lies inside $\\mu \\pm k\\sigma$, so **at most $\\dfrac{1}{k^2}$** lies outside both tails: $$\\text{Outside fraction} \\le \\frac{1}{3^2} = \\frac{1}{9} \\approx 11.1\\%$$",
      "calculatorTip": "Unknown shape $\\to$ **Chebyshev**! Inside $\\pm k\\sigma$: **at least** $1 - 1/k^2$. Outside $\\pm k\\sigma$: **at most** $1/k^2 = 1/9 = 11.1\\%$.",
      "trap": "Choice A ($0\\%$) mistakenly applies the Normal empirical rule ($99.7\\%$ inside $\\pm 3\\sigma$); Choices B and C mistakenly divide $1/9$ by $2$ (that only applies to a symmetric single tail, whereas the question asks for BOTH tails: $> 96{,}000$ OR $< 48{,}000$).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "apr25m-24",
      "number": 24,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Engineering Graph Application",
      "sourceTag": "April 2025 Math PDF — Page 5",
      "prompt": "In electrical circuit design, what does a **scatter plot** help reveal when analyzing two variables, such as input voltage and output current?",
      "choices": [
        "The impedance of the circuit",
        "The time delay between signals",
        "The correlation between the two variables",
        "The total harmonic distortion"
      ],
      "answerIndex": 2,
      "solution": "A **scatter plot** graphs paired measurements $(x_i, y_i)$—such as input voltage on the $x$-axis and output current on the $y$-axis—so you can visually spot whether there is a linear, nonlinear, positive, negative, or zero **correlation** between the two variables.",
      "calculatorTip": "Two continuous variables plotted as $(x, y)$ dots $\\to$ **scatter plot** $\\to$ checks **correlation**.",
      "trap": "Choices A, B, and D are electrical metrics you compute from AC waveforms or phasors, not what a general scatter plot reveals.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "apr25m-25",
      "number": 25,
      "subtopic": "Differential Equations",
      "category": "Concept/Twist",
      "twistType": "First-Order Linear ODE Integrating Factor",
      "sourceTag": "April 2025 Math PDF — Page 5 (OCR Exponents Repaired)",
      "prompt": "The integrating factor for the solution of a linear differential equation $$\\frac{dy}{dx} + P(x)y = Q(x)$$ is:",
      "choices": [
        "$e^{\\int P(x)Q(x)\\,dx}$",
        "$e^{\\int Q(x)P(x)\\,dx}$",
        "$e^{\\int Q(x)\\,dx}$",
        "$e^{\\int P(x)\\,dx}$"
      ],
      "answerIndex": 3,
      "solution": "Multiply both sides of $\\dfrac{dy}{dx} + P(x)y = Q(x)$ by $\\mu(x) = e^{\\int P(x)\\,dx}$. Because $\\mu'(x) = \\mu(x) P(x)$, the left-hand side collapses cleanly into a single product-rule derivative: $$\\frac{d}{dx}\\left[y\\,e^{\\int P(x)\\,dx}\\right] = Q(x)\\,e^{\\int P(x)\\,dx}$$ Notice the integrating factor depends **only** on $P(x)$ (the coefficient of $y$ when $\\frac{dy}{dx}$ has coefficient $1$).",
      "calculatorTip": "Always put the ODE in standard form FIRST ($y' + P(x)y = Q(x)$) so you read the exact $P(x)$—then $\\text{IF} = e^{\\int P(x)\\,dx}$.",
      "trap": "Choice C uses $Q(x)$ instead of $P(x)$, and Choices A & B multiply both $P(x)$ and $Q(x)$ together—$Q(x)$ NEVER enters the integrating factor!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential Equations"
      ]
    },
    {
      "id": "apr25m-26",
      "number": 26,
      "subtopic": "Differential Equations",
      "category": "Computation",
      "twistType": "Elimination of Arbitrary Constant",
      "sourceTag": "April 2025 Math PDF — Pages 5–6",
      "prompt": "Find the differential equation of the family of straight lines passing through the origin.",
      "choices": [
        "$x\\,dx - y\\,dy = 0$",
        "$x\\,dy + y\\,dx = 0$",
        "$y\\,dx + x\\,dy = 0$",
        "$y\\,dx - x\\,dy = 0$"
      ],
      "answerIndex": 3,
      "solution": "Every non-vertical straight line through the origin has the form $y = mx$, where $m$ is an arbitrary constant slope. Isolate $m$ first: $$\\frac{y}{x} = m$$ Differentiate both sides (quotient rule) to eliminate $m$: $$\\frac{x\\,dy - y\\,dx}{x^2} = 0 \\implies x\\,dy - y\\,dx = 0 \\iff y\\,dx - x\\,dy = 0$$",
      "calculatorTip": "Quick shortcut: $y = mx \\implies y' = m = y/x \\implies dy/dx = y/x \\implies y\\,dx - x\\,dy = 0$.",
      "trap": "Choices B and C ($x\\,dy + y\\,dx = 0$, i.e. $d(xy) = 0$) represent rectangular hyperbolas $xy = c$, NOT straight lines through the origin!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential Equations"
      ]
    },
    {
      "id": "apr25m-27",
      "number": 27,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Average Rate of Change from Table",
      "sourceTag": "April 2025 Math PDF — Page 6",
      "prompt": "A man is running around a circular track, $200\\text{ m}$ in circumference. An observer uses a stopwatch to time each lap, obtaining the data: $(30\\text{ s}, 200\\text{ m})$, $(68\\text{ s}, 400\\text{ m})$, $(114\\text{ s}, 600\\text{ m})$, $(168\\text{ s}, 800\\text{ m})$, $(230\\text{ s}, 1000\\text{ m})$, $(300\\text{ s}, 1200\\text{ m})$, $(378\\text{ s}, 1400\\text{ m})$. What is the man's **average speed** between $68\\text{ sec}$ and $168\\text{ sec}$?",
      "choices": [
        "3 m/s",
        "8 m/s",
        "4 m/s",
        "1.82 m/s"
      ],
      "answerIndex": 2,
      "solution": "Read the cumulative distances at the two endpoint times directly from the table: - At $t_1 = 68\\text{ s}$: $s_1 = 400\\text{ m}$. - At $t_2 = 168\\text{ s}$: $s_2 = 800\\text{ m}$. Compute average speed as total distance covered divided by elapsed time: $$v_{\\text{avg}} = \\frac{\\Delta s}{\\Delta t} = \\frac{800 - 400}{168 - 68} = \\frac{400\\text{ m}}{100\\text{ s}} = 4\\text{ m/s}$$",
      "calculatorTip": "Ignore the extra rows—average speed over $[t_1, t_2]$ uses ONLY the two endpoints: `(800 - 400) / (168 - 68) = 4`.",
      "trap": "Choice B ($8\\text{ m/s}$) divides $800\\text{ m}$ by $100\\text{ s}$ without subtracting the $400\\text{ m}$ already run before $t = 68\\text{ s}$!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-28",
      "number": 28,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Related Rates (Cone Volume + Unit Conversion)",
      "sourceTag": "April 2025 Math PDF — Page 6",
      "prompt": "Sand is being poured into a conical pile in such a way that the height is always $1/3$ of the radius. At what rate is sand being added to the pile when it is $4\\text{ ft}$ high if the height is increasing at $2\\text{ in/min}$?",
      "choices": [
        "$100{,}132.88\\text{ in}^3/\\text{min}$",
        "$53{,}288.13\\text{ in}^3/\\text{min}$",
        "$300{,}288.13\\text{ in}^3/\\text{min}$",
        "$130{,}288.13\\text{ in}^3/\\text{min}$"
      ],
      "answerIndex": 3,
      "solution": "Convert the height into **inches** so every unit matches $\\text{in}^3/\\text{min}$: $h = 4\\text{ ft} \\times 12 = 48\\text{ in}$, and $\\dfrac{dh}{dt} = 2\\text{ in/min}$. Since height is $1/3$ of the radius, $h = \\dfrac{r}{3} \\implies r = 3h$. Substitute into the cone volume formula: $$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi (3h)^2 h = 3\\pi h^3$$ Differentiate both sides with respect to time $t$: $$\\frac{dV}{dt} = 9\\pi h^2 \\frac{dh}{dt} = 9\\pi (48)^2 (2) = 41{,}472\\pi \\approx 130{,}288.13\\text{ in}^3/\\text{min}$$",
      "calculatorTip": "Punch directly once converted to inches: `9 × π × 48^2 × 2 = 130288.13`.",
      "trap": "Two classic traps here: (1) forgetting to convert $4\\text{ ft} \\to 48\\text{ in}$, and (2) flipping $r = 3h$ into $r = h/3$ (read carefully: height is $1/3$ of radius, so the cone is wide and flat: $r = 3h$!).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-29",
      "number": 29,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Definite Trigonometric Integral",
      "sourceTag": "April 2025 Math PDF — Page 6",
      "prompt": "Evaluate the definite integral $$\\int_{\\pi/4}^{\\pi/2} \\cos x\\,dx$$",
      "choices": [
        "$0.423$",
        "$0.293$",
        "$0.923$",
        "$0.329$"
      ],
      "answerIndex": 1,
      "solution": "The antiderivative of $\\cos x$ is $+\\sin x$. Apply the Fundamental Theorem of Calculus: $$\\int_{\\pi/4}^{\\pi/2} \\cos x\\,dx = \\Big[\\sin x\\Big]_{\\pi/4}^{\\pi/2} = \\sin\\frac{\\pi}{2} - \\sin\\frac{\\pi}{4} = 1 - \\frac{\\sqrt{2}}{2} \\approx 1 - 0.7071 = 0.2929 \\approx 0.293$$",
      "calculatorTip": "Switch your calculator to **RAD** mode before using the numerical integral key $\\int(\\cos X, \\pi/4, \\pi/2) = 0.2929 \\approx 0.293$!",
      "trap": "Leaving the calculator in **DEG** mode while entering $\\pi/4$ and $\\pi/2$ as limits is the #1 reason students miss simple trig definite integrals.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-30",
      "number": 30,
      "subtopic": "Differential Equations",
      "category": "Computation",
      "twistType": "Separable Trig ODE",
      "sourceTag": "April 2025 Math PDF — Page 7",
      "prompt": "Find the general solution of the differential equation $$y' = y \\sec x$$",
      "choices": [
        "$y = c(\\sec x + \\tan x)$",
        "$y = c(\\sec x - \\tan x)$",
        "$y = c(\\sec x \\tan x)$",
        "$y = c(\\sec^2 x + \\tan x)$"
      ],
      "answerIndex": 0,
      "solution": "Separate variables: $$\\frac{dy}{y} = \\sec x\\,dx$$ Integrate both sides using the standard integral $\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C_1$: $$\\ln|y| = \\ln|\\sec x + \\tan x| + C_1 \\implies y = c(\\sec x + \\tan x)$$",
      "calculatorTip": "Verify by differentiating Choice A: $y' = c(\\sec x \\tan x + \\sec^2 x) = c(\\sec x + \\tan x)\\sec x = y\\sec x$. Exact match!",
      "trap": "Choice C confuses the **derivative** of $\\sec x$ ($\\sec x\\tan x$) with its **integral** ($\\ln|\\sec x + \\tan x|$).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential Equations"
      ]
    },
    {
      "id": "apr25m-31",
      "number": 31,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Word-to-Equation Translation (Source Key Corrected!)",
      "sourceTag": "April 2025 Math PDF — Page 7 (Source PDF Errata Corrected)",
      "prompt": "If $1$ is added to the difference when $10x$ is subtracted from $18x$, the result is $57$. What is the value of $x$?",
      "choices": [
        "$7$",
        "$2$",
        "$-2$",
        "$-7$"
      ],
      "answerIndex": 0,
      "solution": "Translate the sentence carefully—'$10x$ subtracted **from** $18x$' means $18x - 10x$: $$(18x - 10x) + 1 = 57$$ Simplify and solve: $$8x + 1 = 57 \\implies 8x = 56 \\implies x = 7$$ Check: $(18(7) - 10(7)) + 1 = (126 - 70) + 1 = 57$.",
      "calculatorTip": "Plug your answer straight back into the words: $18(7) - 10(7) + 1 = 56 + 1 = 57$.",
      "trap": "**Warning (Source PDF Error):** The source April 2025 PDF wrongly printed `Ans. C` ($-2$)—plugging $x = -2$ gives $8(-2) + 1 = -15 \\ne 57$. The true Python-verified answer is **A ($x = 7$)**.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-32",
      "number": 32,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Nested Word Arithmetic",
      "sourceTag": "April 2025 Math PDF — Page 7",
      "prompt": "Four is added to the quantity **two minus the sum of negative seven and six**. This answer is then multiplied by three. What is the result?",
      "choices": [
        "$57$",
        "$-21$",
        "$15$",
        "$21$"
      ],
      "answerIndex": 3,
      "solution": "Work cleanly from the innermost phrase outward: 1. Sum of negative seven and six: $(-7) + 6 = -1$. 2. Two minus that sum: $2 - (-1) = 2 + 1 = 3$. 3. Four added to that quantity: $4 + 3 = 7$. 4. Multiply by three: $7 \\times 3 = 21$.",
      "calculatorTip": "Type directly with parentheses: `3 * (4 + (2 - (-7 + 6))) = 21`.",
      "trap": "Choice C ($15$) forgets the double negative in $2 - (-1)$ and computes $2 - 1 = 1$, giving $3(4 + 1) = 15$!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-33",
      "number": 33,
      "subtopic": "Analytic Geometry, Geometry & Algebra",
      "category": "Computation",
      "twistType": "Geometric Area Ratio",
      "sourceTag": "April 2025 Math PDF — Page 7 (OCR Typo size -> side Fixed)",
      "prompt": "A line segment is the side of a square and also the **hypotenuse** of an isosceles right triangle. What is the ratio of the **area of the square** to the **area of the triangle**?",
      "choices": [
        "$2:1$",
        "$4:1$",
        "$1:1$",
        "$3:2$"
      ],
      "answerIndex": 1,
      "solution": "Let the shared segment have length $s$. - **Square area:** $A_{\\text{square}} = s^2$. - **Isosceles right triangle** (45°–45°–90°) with hypotenuse $s$: each leg has length $a = \\dfrac{s}{\\sqrt{2}}$, so $$A_{\\text{triangle}} = \\frac{1}{2} a^2 = \\frac{1}{2}\\left(\\frac{s}{\\sqrt{2}}\\right)^2 = \\frac{s^2}{4}$$ Take the ratio: $$\\frac{A_{\\text{square}}}{A_{\\text{triangle}}} = \\frac{s^2}{s^2/4} = 4:1$$",
      "calculatorTip": "Visual trick: cut a square along BOTH diagonals—it splits into **$4$ identical isosceles right triangles** whose hypotenuses are the square's sides $\\to 4:1$ instantly!",
      "trap": "Choice A ($2:1$) happens when the shared segment is a **leg** of the right triangle instead of the **hypotenuse**!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Analytic Geometry, Geometry & Algebra"
      ]
    },
    {
      "id": "apr25m-34",
      "number": 34,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Washer Method Volume",
      "sourceTag": "April 2025 Math PDF — Page 8",
      "prompt": "Find the volume generated by revolving the area bounded by $y = 2x + 3$ and $y = x^2$ about the **$x$-axis**.",
      "choices": [
        "$422$",
        "$308$",
        "$228$",
        "$300$"
      ],
      "answerIndex": 2,
      "solution": "First find where the line and parabola intersect: $$x^2 = 2x + 3 \\implies x^2 - 2x - 3 = 0 \\implies (x - 3)(x + 1) = 0$$ So $x$ runs from $-1$ to $3$. Inside $[-1, 3]$, the upper curve is $y_{\\text{top}} = 2x + 3$ and the lower curve is $y_{\\text{bot}} = x^2$ (both $\\ge 0$). Use the **Washer Method** about the $x$-axis: $$V = \\pi \\int_{-1}^{3} \\left[(2x + 3)^2 - (x^2)^2\\right] dx = \\pi \\left[\\frac{(2x + 3)^3}{6} - \\frac{x^5}{5}\\right]_{-1}^{3}$$ Evaluate: $$V = \\pi \\left[\\left(\\frac{729}{6} - \\frac{243}{5}\\right) - \\left(\\frac{1}{6} + \\frac{1}{5}\\right)\\right] = \\pi \\left(\\frac{728}{6} - \\frac{244}{5}\\right) = \\frac{1088\\pi}{15} \\approx 227.87 \\approx 228$$",
      "calculatorTip": "On a scientific calculator with numerical integration: type `π × ∫((2X+3)^2 - X^4, -1, 3) = 227.87` $\\to$ **228**.",
      "trap": "Don't compute $\\pi\\int[(2x+3) - x^2]^2\\,dx$ (squaring the difference instead of taking $R^2 - r^2$ is the #1 washer-method error!).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-35",
      "number": 35,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Complex Exponential Magnitude (PDF Modulus Notation Fixed)",
      "sourceTag": "April 2025 Math PDF — Page 8 (Modulus Bars Restored)",
      "prompt": "If $z = 6e^{i\\pi/3}$, evaluate the magnitude $|e^{iz}|$.",
      "choices": [
        "$e^{3i\\sqrt{3}}$",
        "$e^{-3\\sqrt{3}}$",
        "$e^{\\sqrt{3}}$",
        "$e^{-\\sqrt{3}}$"
      ],
      "answerIndex": 1,
      "solution": "First convert $z$ from polar to rectangular form using Euler's formula ($\\pi/3 = 60^\\circ$): $$z = 6\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right) = 6\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 3 + 3\\sqrt{3}\\,i$$ Multiply by $i$ (remember $i^2 = -1$): $$iz = i(3 + 3\\sqrt{3}\\,i) = 3i + 3\\sqrt{3}\\,i^2 = -3\\sqrt{3} + 3i$$ Exponentiate: $$e^{iz} = e^{-3\\sqrt{3} + 3i} = e^{-3\\sqrt{3}} \\cdot e^{3i}$$ Because the phase factor $e^{3i} = \\cos 3 + i\\sin 3$ always has magnitude $1$, the modulus is: $$|e^{iz}| = e^{-3\\sqrt{3}}$$",
      "calculatorTip": "Rule for any complex exponent $e^{a + bi}$: its magnitude is ALWAYS $e^{a}$ (the real part only!), while $e^{bi}$ just rotates the angle. Here $\\operatorname{Re}(iz) = -\\operatorname{Im}(z) = -6\\sin 60^\\circ = -3\\sqrt{3}$.",
      "trap": "**PDF Notation Errata:** The raw April 2025 PDF wrote 'evaluate $e^{iz}$' without modulus bars (`|...|`), even though the exact complex value is $e^{-3\\sqrt{3}} e^{3i}$ and Choice B ($e^{-3\\sqrt{3}}$) is specifically its magnitude $|e^{iz}|$.",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Complex Numbers"
      ]
    },
    {
      "id": "apr25m-36",
      "number": 36,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Pappus Second Theorem (Quarter-Circle)",
      "sourceTag": "April 2025 Math PDF — Page 8",
      "prompt": "The area in the **second quadrant** of the circle $x^2 + y^2 = 36$ is revolved about the line $y + 10 = 0$. What is the volume generated?",
      "choices": [
        "2932 c.u.",
        "2392 c.u.",
        "2229 c.u.",
        "2292 c.u."
      ],
      "answerIndex": 2,
      "solution": "The circle $x^2 + y^2 = 36$ is centered at $(0, 0)$ with radius $r = 6$. For the **quarter-circle in Quadrant II** ($x \\le 0, y \\ge 0$): - Area: $A = \\dfrac{1}{4}\\pi r^2 = \\dfrac{1}{4}\\pi (36) = 9\\pi$. - Centroid height above the $x$-axis: $\\bar{y} = \\dfrac{4r}{3\\pi} = \\dfrac{4(6)}{3\\pi} = \\dfrac{8}{\\pi} \\approx 2.5465$. The axis of revolution is $y + 10 = 0 \\implies y = -10$ (ten units below the $x$-axis), so the distance from the centroid to the axis is: $$\\bar{d} = \\bar{y} - (-10) = 10 + \\frac{8}{\\pi}$$ Apply **Pappus's Second Theorem** ($V = 2\\pi \\bar{d} A$): $$V = 2\\pi\\left(10 + \\frac{8}{\\pi}\\right)(9\\pi) = 180\\pi^2 + 144\\pi \\approx 1776.53 + 452.39 = 2228.92 \\approx 2229\\text{ c.u.}$$",
      "calculatorTip": "Quarter-circle centroid formula to lock in: $\\bar{x}, \\bar{y} = \\dfrac{4r}{3\\pi}$. Punch `2 × π × (10 + 8/π) × 9π = 2228.92` $\\to$ **2229 c.u.**",
      "trap": "Watch the sign of the axis! The line $y + 10 = 0$ is at $y = -10$ (below the $x$-axis), while Quadrant II is ABOVE the $x$-axis ($y > 0$), so you ADD $10 + \\dfrac{8}{\\pi}$ (subtracting $10 - \\dfrac{8}{\\pi}$ gives the wrong answer for $y = +10$!).",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    },
    {
      "id": "apr25m-37",
      "number": 37,
      "subtopic": "Differential & Integral Calculus",
      "category": "Computation",
      "twistType": "Moment of Inertia of Plane Area",
      "sourceTag": "April 2025 Math PDF — Page 8",
      "prompt": "Find the **moment of inertia** of the area bounded by the parabola $y^2 = 4x$ and the line $x = 1$ with respect to the **$x$-axis**.",
      "choices": [
        "$2.133$",
        "$1.333$",
        "$3.333$",
        "$4.333$"
      ],
      "answerIndex": 0,
      "solution": "Find where $y^2 = 4x$ intersects the vertical line $x = 1$: $y^2 = 4 \\implies y = \\pm 2$. Choose a **horizontal strip** parallel to the $x$-axis so every point on the strip sits at the same distance $|y|$ from the $x$-axis. The strip's length is $L(y) = 1 - x = 1 - \\dfrac{y^2}{4}$, giving area $dA = \\left(1 - \\dfrac{y^2}{4}\\right)dy$. Integrate $I_x = \\int y^2\\,dA$ using symmetry about the $x$-axis: $$I_x = 2\\int_{0}^{2} y^2\\left(1 - \\frac{y^2}{4}\\right) dy = 2\\left[\\frac{y^3}{3} - \\frac{y^5}{20}\\right]_{0}^{2} = 2\\left(\\frac{8}{3} - \\frac{32}{20}\\right) = 2\\left(\\frac{8}{3} - \\frac{8}{5}\\right) = \\frac{32}{15} \\approx 2.133$$",
      "calculatorTip": "Rule of thumb for $I_x$: take a strip **parallel to the $x$-axis** (horizontal, $dy$) so you just integrate $y^2\\,dA$ directly without the $\\frac{1}{3}y^3\\,dx$ formula! Punch `2 × ∫(Y^2*(1 - Y^2/4), 0, 2) = 2.1333`.",
      "trap": "Choice B ($1.333 = 4/3$) is half the total **area** ($A = 8/3 = 2.667$), or forgetting the factor of $2$ for the symmetric lower half below the $x$-axis ($16/15 = 1.067$). Always integrate from $y = -2$ to $y = +2$!",
      "path": [
        "Mathematics",
        "April 2025 Board Exam (Reconstructed)",
        "Differential & Integral Calculus"
      ]
    }
  ],
  "codes": {
    "April 2025 Board Exam (Reconstructed)": "Apr 2025"
  }
});
