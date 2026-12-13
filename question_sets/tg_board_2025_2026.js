window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "tg_board_2025_2026",
  "title": "August 2025 & April 2026 REE Board Practice (Examinee Recollections)",
  "shortTitle": "Aug 2025 & Apr 2026 Board Practice",
  "subject": "Cross-Subject Past Boards",
  "codes": {
    "Past Board Exams (2024–2026)": "2024–26"
  },
  "weekTag": "Past Boards 2025–2026",
  "recommendedMinutes": 120,
  "description": "100 Python-verified practice items reconstructed from examinee recollections and community review compilations for the August 2025 (57 items) and April 2026 (43 items) REE exam cycles (not an official PRC examination paper), routed across Mathematics, ESAS, and EE Professional Subjects with numerical solutions checked in Python and source errata flagged.",
  "questions": [
    {
      "id": "tg2526-001",
      "number": 1,
      "subtopic": "Algebra",
      "category": "Computation",
      "twistType": "Linear Word Translation",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 1",
      "prompt": "The difference between six times the quantity $(6x + 1)$ and three times the quantity $(x - 1)$ is $108$. What is the value of $x$?",
      "choices": [
        "$35/11$",
        "$3$",
        "$12$",
        "$12/11$"
      ],
      "answerIndex": 1,
      "solution": "Translate the sentence straight into an equation: $$6(6x + 1) - 3(x - 1) = 108$$ Expand carefully—remember that subtracting $-3$ gives $+3$: $$36x + 6 - 3x + 3 = 108 \\implies 33x + 9 = 108$$ Subtract $9$ from both sides to get $33x = 99$, so $x = 3$.",
      "calculatorTip": "Type `6(6X+1)-3(X-1)=108` and press `SHIFT CALC =` to get `3` instantly.",
      "trap": "Dropping the minus sign on $-3(-1)$ produces $33x + 3 = 108 \\implies x = 35/11$ (Choice A)!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-002",
      "number": 2,
      "subtopic": "Logarithms",
      "category": "Computation",
      "twistType": "Logarithm Decomposition",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 1",
      "prompt": "If $\\log 2 = x$ and $\\log 3 = y$, express $\\log 1.2$ in terms of $x$ and $y$.",
      "choices": [
        "$3x + y$",
        "$3x + 2y$",
        "$2x + y - 1$",
        "$x + y - 1$"
      ],
      "answerIndex": 2,
      "solution": "Rewrite the decimal $1.2$ as a fraction using only factors of $2$, $3$, and $10$: $$1.2 = \\frac{12}{10} = \\frac{2^2 \\cdot 3}{10}$$ Take the base-10 logarithm and split products into sums and quotients into differences: $$\\log(1.2) = 2\\log 2 + \\log 3 - \\log 10 = 2x + y - 1$$",
      "calculatorTip": "Store `log(2) -> A`, `log(3) -> B`, check `log(1.2) = 0.07918`, and test `2A+B-1 = 0.07918`.",
      "trap": "Forgetting the power of $2$ in $12 = 4 \\times 3 = 2^2 \\times 3$ leads straight to the distractor $x + y - 1$ (Choice D).",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-003",
      "number": 3,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Modulus Squared",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 1 (Recall Item; Distractors Added)",
      "prompt": "If $Z = 4 + 3i$, what is the value of $|Z|^2$?",
      "choices": [
        "$5$",
        "$7$",
        "$25$",
        "$7 + 24i$"
      ],
      "answerIndex": 2,
      "solution": "The modulus (magnitude) of a complex number $a + bi$ is $|Z| = \\sqrt{a^2 + b^2}$, so squaring it simply removes the square root: $$|Z|^2 = 4^2 + 3^2 = 16 + 9 = 25$$ Notice that $|Z|^2 = Z \\cdot Z^*$ is always a non-negative real number.",
      "calculatorTip": "In CMPLX mode, compute `Abs(4+3i)^2 = 25`.",
      "trap": "Choice D ($7 + 24i$) is $Z^2$, NOT $|Z|^2$! Choice A ($5$) forgets to square the modulus. (Note: source PDF preserved only the recalled answer `25`; distractors were added for 4-choice drill.)",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-004",
      "number": 4,
      "subtopic": "Sequences & Series",
      "category": "Computation",
      "twistType": "Arithmetic Series Recovery",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 1–2",
      "prompt": "In an arithmetic series, the first term is $3$, the last term is $136$, and the sum of all terms is $1{,}390$. What are the first three terms of the series?",
      "choices": [
        "$3,\\; 10,\\; 17$",
        "$3,\\; 23,\\; 43$",
        "$3,\\; 36.3,\\; 70$",
        "$3,\\; 69,\\; 136$"
      ],
      "answerIndex": 0,
      "solution": "First find the number of terms $n$ using the arithmetic-sum formula $S_n = \\frac{n}{2}(a_1 + a_n)$: $$1{,}390 = \\frac{n}{2}(3 + 136) = \\frac{139n}{2} \\implies n = 20$$ Now find the common difference $d$ from $a_n = a_1 + (n - 1)d$: $$136 = 3 + 19d \\implies d = \\frac{133}{19} = 7$$ Starting at $3$ and adding $7$ each step gives **$3, 10, 17$**.",
      "calculatorTip": "Compute `n = 2*1390/(3+136) = 20`, then `d = (136-3)/(20-1) = 7`.",
      "trap": "Dividing $133$ by $n = 20$ instead of $n - 1 = 19$ gives $d = 6.65$, missing the clean integer spacing.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-005",
      "number": 5,
      "subtopic": "Trigonometry",
      "category": "Computation",
      "twistType": "Two-Angle Elevation",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 2",
      "prompt": "Find the height of a tree if the angle of elevation of its top changes from $20^\\circ$ to $40^\\circ$ as an observer advances $23\\text{ m}$ directly toward the base.",
      "choices": [
        "$16.78\\text{ m}$",
        "$14.78\\text{ m}$",
        "$13.78\\text{ m}$",
        "$15.78\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Let $h$ be the tree's height. The horizontal distance from the tree base is $h\\cot 20^\\circ$ initially and $h\\cot 40^\\circ$ after walking $23\\text{ m}$ closer: $$h(\\cot 20^\\circ - \\cot 40^\\circ) = 23$$ Solve directly for $h$: $$h = \\frac{23}{\\frac{1}{\\tan 20^\\circ} - \\frac{1}{\\tan 40^\\circ}} = \\frac{23}{2.7475 - 1.1918} = 14.78\\text{ m}$$",
      "calculatorTip": "In DEG mode: `23 / (1/tan(20) - 1/tan(40)) = 14.784` (or note the isosceles triangle shortcut: $23\\sin 40^\\circ = 14.78\\text{ m}$ since $40^\\circ = 2 \\times 20^\\circ$!).",
      "trap": "Watch the calculator mode (must be DEG, not RAD) and remember that because $40^\\circ = 2(20^\\circ)$, the slanted line to the closer point has length $23\\text{ m}$, giving a 2-second check: $23\\sin 40^\\circ = 14.78\\text{ m}$.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-006",
      "number": 6,
      "subtopic": "Differential Calculus",
      "category": "Computation",
      "twistType": "1^infinity Indeterminate Limit",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 2",
      "prompt": "Evaluate the limit $$\\lim_{x \\to 1} (2 - x)^{\\tan\\left(\\frac{\\pi x}{2}\\right)}$$",
      "choices": [
        "$\\infty$",
        "$e^{2/\\pi}$",
        "$e^2$",
        "$1$"
      ],
      "answerIndex": 1,
      "solution": "Plugging in $x = 1$ gives the indeterminate form $1^\\infty$. Let $L$ be the limit and take the natural log: $$\\ln L = \\lim_{x \\to 1} \\frac{\\ln(2 - x)}{\\cot(\\pi x / 2)}$$ Both numerator and denominator approach $0$, so apply L'Hôpital's Rule (differentiate top and bottom): $$\\ln L = \\lim_{x \\to 1} \\frac{\\frac{-1}{2 - x}}{-\\frac{\\pi}{2}\\csc^2(\\pi x / 2)} = \\frac{-1}{-\\frac{\\pi}{2}(1)} = \\frac{2}{\\pi}$$ Exponentiating gives $L = e^{2/\\pi}$.",
      "calculatorTip": "In RAD mode, test $x = 1.0001$: `(2 - 1.0001)^tan(pi*1.0001/2) = 1.8901`, then check `e^(2/pi) = 1.8901`!",
      "trap": "Assuming '$1$ to any power is $1$' picks Choice D and falls straight into the $1^\\infty$ indeterminate trap!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-007",
      "number": 7,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Common Complex Logarithm",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 3",
      "prompt": "Compute the principal value of the common (base-10) logarithm $\\log_{10}(3 - 2i)$.",
      "choices": [
        "$0.5570 - 0.2554i$",
        "$1.6575 + 0.8554i$",
        "$0.2575 - 0.3545i$",
        "$0.7580 + 0.7580i$"
      ],
      "answerIndex": 0,
      "solution": "Convert $z = 3 - 2i$ to polar form: $$r = \\sqrt{3^2 + (-2)^2} = \\sqrt{13} \\approx 3.6056, \\qquad \\theta = \\arctan\\!\\left(\\frac{-2}{3}\\right) \\approx -0.5880\\text{ rad}$$ First take the natural log $\\ln z = \\ln r + i\\theta$, then divide by $\\ln 10$ to convert to base 10: $$\\log_{10}(3 - 2i) = \\log_{10}(\\sqrt{13}) + i\\frac{-0.5880}{\\ln 10} = 0.5570 - 0.2554i$$",
      "calculatorTip": "In RAD mode: `log(sqrt(13)) = 0.5570` for the real part, and `atan(-2/3)/ln(10) = -0.2554` for the imaginary part.",
      "trap": "Forgetting to convert $\\theta$ into **radians** or forgetting to divide $\\theta$ by $\\ln 10$ gives the wrong imaginary part (natural log is $1.2825 - 0.5880i$).",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-008",
      "number": 8,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Modulus Limit at Infinity",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 3",
      "prompt": "Evaluate the limit $$\\lim_{n \\to \\infty} \\frac{|(n^2 + 1)(n + i)|}{|i n^3 + 3n + 4 - i|}$$",
      "choices": [
        "$1$",
        "$0$",
        "$\\pi$",
        "$1 - i$"
      ],
      "answerIndex": 0,
      "solution": "Expand the leading (highest-power) term of both numerator and denominator as $n \\to \\infty$: in the numerator, $(n^2 + 1)(n + i) = n^3 + i n^2 + n + i$, whose dominant term has modulus $|n^3| = n^3$. In the denominator, $i n^3 + 3n + 4 - i$ has dominant term $i n^3$, whose modulus is $|i|\\cdot n^3 = 1 \\cdot n^3$. Dividing top and bottom by $n^3$ leaves: $$\\lim_{n \\to \\infty} \\frac{|1 + i/n + 1/n^2 + i/n^3|}{|i + 3/n^2 + (4 - i)/n^3|} = \\frac{|1|}{|i|} = \\frac{1}{1} = 1$$",
      "calculatorTip": "Test $n = 1000$: top is $\\sqrt{1000001^2 \\cdot 1000001} \\approx 10^9$ and bottom is $\\approx 10^9$, ratio $= 1$.",
      "trap": "Choice D ($1 - i$) is impossible right away because a ratio of two moduli $|A|/|B|$ must be a real non-negative number!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-009",
      "number": 9,
      "subtopic": "Integral Calculus",
      "category": "Concept/Twist",
      "twistType": "Area Under One Cycloid Arch",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 3",
      "prompt": "Find the area bounded by the $x$-axis and one complete arch of the cycloid $x = a(\\theta - \\sin\\theta)$ and $y = a(1 - \\cos\\theta)$.",
      "choices": [
        "$2\\pi a^{2/3}$",
        "$\\pi a^2$",
        "$3\\pi a^2$",
        "$2\\pi a^2$"
      ],
      "answerIndex": 2,
      "solution": "One arch runs from $\\theta = 0$ to $\\theta = 2\\pi$, with $dx = a(1 - \\cos\\theta)\\,d\\theta$. Integrate $A = \\int_0^{2\\pi} y\\,dx$: $$A = \\int_0^{2\\pi} a^2(1 - \\cos\\theta)^2\\,d\\theta = a^2\\int_0^{2\\pi} \\left(1 - 2\\cos\\theta + \\frac{1 + \\cos 2\\theta}{2}\\right)d\\theta$$ The cosine terms integrate to $0$ over a full $2\\pi$ period, leaving: $$A = a^2 \\left(\\frac{3}{2}\\right)(2\\pi) = 3\\pi a^2$$ That is exactly **three times** the area of the rolling generating circle ($\\pi a^2$).",
      "calculatorTip": "Memorize the famous cycloid trio for radius $a$: **Area $= 3\\pi a^2$**, **Arc length $= 8a$**, **Centroid height $\\bar{y} = \\frac{5}{6}a$**.",
      "trap": "Confusing the cycloid arch area ($3\\pi a^2$) with the generating circle's area ($\\pi a^2$, Choice B) is the classic board-exam miss.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-010",
      "number": 10,
      "subtopic": "Analytic Geometry",
      "category": "Computation",
      "twistType": "Complex-Plane Triangle Area",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 4",
      "prompt": "Find the area of a triangle in the complex plane whose vertices are at $-4 - i$, $1 + 2i$, and $4 - 3i$.",
      "choices": [
        "$15$",
        "$16$",
        "$17$",
        "$18$"
      ],
      "answerIndex": 2,
      "solution": "Convert the three complex numbers into Cartesian coordinates: $(-4, -1)$, $(1, 2)$, and $(4, -3)$. Apply the shoelace (determinant) formula: $$A = \\frac{1}{2}\\left|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\\right|$$ Plugging in the vertices: $$A = \\frac{1}{2}\\left|-4(2 - (-3)) + 1(-3 - (-1)) + 4(-1 - 2)\\right| = \\frac{1}{2}\\left|-20 - 2 - 12\\right| = \\frac{34}{2} = 17$$",
      "calculatorTip": "Shift one vertex to the origin by subtracting $(-4, -1)$: vectors are $(5, 3)$ and $(8, -2)$, so $A = \\frac{1}{2}|5(-2) - 3(8)| = \\frac{1}{2}|-34| = 17$.",
      "trap": "Forgetting the $\\frac{1}{2}$ factor gives $34$ (the parallelogram area); a single sign slip on $-3 - (-1) = -2$ shifts the result to $15$ or $18$.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-011",
      "number": 11,
      "subtopic": "Differential Calculus",
      "category": "Computation",
      "twistType": "Max Cylinder in a Cone",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 4",
      "prompt": "What percentage of the volume of a right circular cone is occupied by the **largest right circular cylinder** that can be inscribed in it?",
      "choices": [
        "$24\\%$",
        "$32\\%$",
        "$44\\%$",
        "$54\\%$"
      ],
      "answerIndex": 2,
      "solution": "For a cone of base radius $R$ and height $H$, similar triangles relate an inscribed cylinder's radius $r$ and height $h$ by $\\frac{h}{H} = 1 - \\frac{r}{R}$. The cylinder volume is: $$V_{\\text{cyl}} = \\pi r^2 H\\left(1 - \\frac{r}{R}\\right)$$ Setting $\\frac{dV_{\\text{cyl}}}{dr} = 0$ gives $2r - \\frac{3r^2}{R} = 0 \\implies r = \\frac{2}{3}R$ and $h = \\frac{1}{3}H$. Comparing to $V_{\\text{cone}} = \\frac{1}{3}\\pi R^2 H$: $$\\frac{V_{\\text{cyl,max}}}{V_{\\text{cone}}} = \\frac{\\pi (\\frac{2}{3}R)^2 (\\frac{1}{3}H)}{\\frac{1}{3}\\pi R^2 H} = \\frac{4}{9} \\approx 44.44\\% \\approx 44\\%$$",
      "calculatorTip": "Remember the universal optimization ratio: **Max cylinder in a cone $= \\frac{4}{9} = 44.44\\%$** (and **max cone in a sphere $= \\frac{8}{27} = 29.63\\%$**).",
      "trap": "Picking $r = R/2, h = H/2$ gives $V_{\\text{cyl}}/V_{\\text{cone}} = 3/8 = 37.5\\%$, which is smaller than the true optimum at $r = \\frac{2}{3}R$.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-012",
      "number": 12,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Complex Quadratic Roots",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 4",
      "prompt": "Solve the quadratic equation $5z^2 + 2z + 10 = 0$ for complex $z$.",
      "choices": [
        "$1 - i,\\; 1 - 2i$",
        "$1 + i,\\; 1 - 2i$",
        "$\\frac{1 \\pm 7i}{5}$",
        "$\\frac{-1 \\pm 7i}{5}$"
      ],
      "answerIndex": 3,
      "solution": "Apply the quadratic formula $z = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$ with $a = 5$, $b = 2$, and $c = 10$: $$z = \\frac{-2 \\pm \\sqrt{2^2 - 4(5)(10)}}{2(5)} = \\frac{-2 \\pm \\sqrt{-196}}{10} = \\frac{-2 \\pm 14i}{10} = \\frac{-1 \\pm 7i}{5}$$",
      "calculatorTip": "Use `EQN -> Poly Degree 2` with `a=5, b=2, c=10` to read `-0.2 + 1.4i` and `-0.2 - 1.4i`, which equal $\\frac{-1 \\pm 7i}{5}$.",
      "trap": "Source PDF note: the raw PDF had an OCR typo `5z\\\"` for $5z^2$ and accidentally duplicated Choice B (`1+i, 1-2i`) into Choice C; Choice C was replaced here with the sign-error distractor $\\frac{1 \\pm 7i}{5}$.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-013",
      "number": 13,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Bisection Method Purpose",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 4 (Recall Item; Distractors Added)",
      "prompt": "What is the **Bisection Method** primarily used for in numerical analysis?",
      "choices": [
        "Finding roots of continuous functions across an interval with a sign change",
        "Solving systems of linear algebraic equations $Ax = b$ by matrix factoring",
        "Approximating definite integrals using parabolic arcs",
        "Interpolating unequally spaced experimental data points"
      ],
      "answerIndex": 0,
      "solution": "The **Bisection Method** is a bracketing **root-finding** algorithm. Given a continuous function $f(x)$ on $[a, b]$ where $f(a)$ and $f(b)$ have opposite signs ($f(a)\\cdot f(b) < 0$), the Intermediate Value Theorem guarantees at least one root inside $[a, b]$, and repeatedly halving the interval traps that root with guaranteed convergence.",
      "calculatorTip": "Bracketing check: **Opposite signs at endpoints $\\implies$ root trapped inside**, error halved every step.",
      "trap": "Choices B, C, and D describe LU/Gauss elimination, Simpson's rule, and Lagrange/Newton interpolation—not Bisection. (Source PDF preserved only Choice A; distractors B–D added.)",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-014",
      "number": 14,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Outlier Sensitivity",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 5",
      "prompt": "Which of the following measures of central tendency is **most affected by outliers** in a data set?",
      "choices": [
        "Mode",
        "Variance",
        "Median",
        "Mean"
      ],
      "answerIndex": 3,
      "solution": "The **arithmetic mean** adds up every single value in the dataset and divides by $n$, so one extreme outlier pulls the mean strongly toward itself. By contrast, the **median** depends only on the middle position and the **mode** depends only on the most frequent value, making both resistant to outliers.",
      "calculatorTip": "Quick test: `{1, 2, 3}` has mean `2`, median `2`; change `3` to `300` -> median stays `2`, mean jumps to `101`!",
      "trap": "Choice B (**Variance**) is heavily affected by outliers too, **but variance is a measure of dispersion (spread), NOT central tendency**!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-015",
      "number": 15,
      "subtopic": "Integral Calculus",
      "category": "Computation",
      "twistType": "Log-Base-e Definite Integral",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 5",
      "prompt": "Evaluate the definite integral $$\\int_{1}^{10} \\frac{2\\log_{10} e}{x}\\,dx$$",
      "choices": [
        "$2.0$",
        "$49.7$",
        "$3.0$",
        "$5.12$"
      ],
      "answerIndex": 0,
      "solution": "Pull the constant $2\\log_{10} e$ outside the integral: $$I = 2\\log_{10}(e)\\int_{1}^{10}\\frac{1}{x}\\,dx = 2\\log_{10}(e)\\cdot\\Big[\\ln x\\Big]_1^{10} = 2\\log_{10}(e)\\cdot \\ln(10)$$ By the change-of-base identity, $\\log_{10}(e) = \\frac{1}{\\ln 10}$, so the two log factors cancel completely: $$I = 2 \\cdot \\frac{1}{\\ln 10} \\cdot \\ln 10 = 2.0$$",
      "calculatorTip": "Calculator check: `∫(2*log(e)/X, 1, 10) = 2` directly—or recognize $\\log_{10}(e)\\ln(10) = 1$ in 3 seconds!",
      "trap": "Confusing $\\log_{10}(e) \\approx 0.4343$ with $\\ln(e) = 1$ gives $2\\ln(10) \\approx 4.605$, missing the exact cancellation.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-016",
      "number": 16,
      "subtopic": "Integral Calculus",
      "category": "Computation",
      "twistType": "Trig Identity Integral",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 5 (Recall Item; Distractors Added)",
      "prompt": "Evaluate the indefinite integral $$\\int \\tan^2 x\\,dx$$",
      "choices": [
        "$\\tan x - x + C$",
        "$\\sec^2 x + C$",
        "$\\frac{1}{3}\\tan^3 x + C$",
        "$\\tan x + x + C$"
      ],
      "answerIndex": 0,
      "solution": "Use the Pythagorean identity $\\tan^2 x = \\sec^2 x - 1$ so each term integrates directly: $$\\int \\tan^2 x\\,dx = \\int (\\sec^2 x - 1)\\,dx = \\tan x - x + C$$",
      "calculatorTip": "Check by differentiating Choice A: $\\frac{d}{dx}(\\tan x - x) = \\sec^2 x - 1 = \\tan^2 x$.",
      "trap": "Choice C ($\\frac{1}{3}\\tan^3 x$) wrongly applies the power rule without having $\\sec^2 x\\,dx$ present for $u$-substitution!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-017",
      "number": 17,
      "subtopic": "Differential Equations",
      "category": "Computation",
      "twistType": "First-Order Linear DE",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 6 (Recall Item; Distractors Added)",
      "prompt": "Find the general solution of the differential equation $$(y - \\sqrt{x})\\,dx - x\\,dy = 0$$",
      "choices": [
        "$y = \\frac{2}{3}x^{3/2} + Cx$",
        "$y = 2\\sqrt{x} + Cx$",
        "$y = \\sqrt{x} + Cx$",
        "$y = -2\\sqrt{x} + \\frac{C}{x}$"
      ],
      "answerIndex": 1,
      "solution": "Rewrite the equation in standard first-order linear form $\\frac{dy}{dx} + P(x)y = Q(x)$ by dividing by $x\\,dx$: $$\\frac{dy}{dx} - \\frac{1}{x}y = -x^{-1/2}$$ The integrating factor is $\\mu(x) = e^{\\int (-1/x)\\,dx} = \\frac{1}{x}$. Multiplying through turns the left side into $\\frac{d}{dx}(y/x)$: $$\\frac{d}{dx}\\!\\left(\\frac{y}{x}\\right) = -x^{-3/2} \\implies \\frac{y}{x} = \\int -x^{-3/2}\\,dx = 2x^{-1/2} + C$$ Multiply both sides by $x$: $y = 2\\sqrt{x} + Cx$.",
      "calculatorTip": "Plug $x = 4, C = 1$ into Choice B: $y = 8$, $y' = 1.5$; check $(y - \\sqrt{x}) - x y' = (8 - 2) - 4(1.5) = 0$!",
      "trap": "Dropping the negative sign when integrating $-x^{-3/2}$ produces $-2\\sqrt{x} + Cx$; always verify by differentiating back!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-018",
      "number": 18,
      "subtopic": "Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Temperature Scale Conversion",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 6",
      "prompt": "Which equation correctly converts temperature from degrees Celsius ($T_C$) to degrees Fahrenheit ($T_F$)?",
      "choices": [
        "$T_F = \\frac{9}{5}T_C + 32$",
        "$T_F = \\frac{5}{9}T_C + 32$",
        "$T_F = \\frac{9}{5}T_C - 32$",
        "$T_F = \\frac{5}{9}T_C - 32$"
      ],
      "answerIndex": 0,
      "solution": "Water freezes at $0^\\circ\\text{C} = 32^\\circ\\text{F}$ and boils at $100^\\circ\\text{C} = 212^\\circ\\text{F}$. Because a $100^\\circ\\text{C}$ span equals a $180^\\circ\\text{F}$ span, each Celsius degree is $\\frac{180}{100} = \\frac{9}{5}$ Fahrenheit degrees, starting from the $+32^\\circ\\text{F}$ offset: $$T_F = \\frac{9}{5}T_C + 32$$",
      "calculatorTip": "Sanity-check $T_C = 100^\\circ\\text{C}$: $\\frac{9}{5}(100) + 32 = 212^\\circ\\text{F}$ (boiling point of water).",
      "trap": "Flipping the fraction to $\\frac{5}{9}$ (Choice B) mixes up the reverse conversion $T_C = \\frac{5}{9}(T_F - 32)$.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-019",
      "number": 19,
      "subtopic": "Electricity & Physics",
      "category": "Computation",
      "twistType": "Parallel Conductors Diameter Scaling",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 6",
      "prompt": "Nine identical wires, each of diameter $d$ and length $L$, are connected in **parallel**. The combination has the same resistance as a single wire of the same material and length $L$ whose diameter is ____ times $d$.",
      "choices": [
        "$3$",
        "$1/9$",
        "$9$",
        "$1/3$"
      ],
      "answerIndex": 0,
      "solution": "Connecting $9$ identical wires of length $L$ in parallel multiplies the total conducting cross-sectional area by $9$: $$A_{\\text{eq}} = 9 A_1$$ Since circular area scales with the **square** of diameter ($A = \\frac{\\pi}{4}d^2$): $$d_{\\text{eq}}^2 = 9 d^2 \\implies d_{\\text{eq}} = \\sqrt{9}\\,d = 3d$$",
      "calculatorTip": "Quick rule: $N$ identical wires in parallel have equivalent diameter $\\sqrt{N}\\,d$ (here $\\sqrt{9} = 3$).",
      "trap": "Picking Choice C ($9$) forgets that area scales as $d^2$, not $d$!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-020",
      "number": 20,
      "subtopic": "Optics (Physics)",
      "category": "Computation",
      "twistType": "Thin-Lens Equation",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 6",
      "prompt": "A lamp placed $60\\text{ cm}$ from a lens forms a sharp image on a screen $30\\text{ cm}$ away from the lens on the opposite side. What is the focal length of the lens?",
      "choices": [
        "$15\\text{ cm}$",
        "$10\\text{ cm}$",
        "$20\\text{ cm}$",
        "$25\\text{ cm}$"
      ],
      "answerIndex": 2,
      "solution": "Because the image is captured on a screen on the opposite side of the lens, it is a real image ($d_i = +30\\text{ cm}$) with object distance $d_o = +60\\text{ cm}$. Apply the thin-lens equation: $$\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i} = \\frac{1}{60} + \\frac{1}{30} = \\frac{3}{60} = \\frac{1}{20} \\implies f = 20\\text{ cm}$$",
      "calculatorTip": "Exact same formula as parallel resistors: `60 * 30 / (60 + 30) = 20 cm`!",
      "trap": "Subtracting $\\frac{1}{30} - \\frac{1}{60}$ wrongly treats the real image as virtual and gives $60\\text{ cm}$.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-021",
      "number": 21,
      "subtopic": "Engineering Management",
      "category": "Concept/Twist",
      "twistType": "Project Network Acronym",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 6–7",
      "prompt": "For a project manager to effectively identify and communicate planned activities and their interrelationships, a network technique known as **CPM** is widely used. What does **CPM** stand for?",
      "choices": [
        "Critical Plan Method",
        "Critical Path Method",
        "Critical Project Method",
        "Coordinated Plan Method"
      ],
      "answerIndex": 1,
      "solution": "**CPM** stands for **Critical Path Method**, a deterministic project-scheduling technique that identifies the longest sequence of dependent activities (the critical path) that dictates the minimum total duration of a project.",
      "calculatorTip": "Pair the two classic project network acronyms: **CPM = Critical Path Method** (deterministic), **PERT = Program Evaluation and Review Technique** (probabilistic 3-time estimate).",
      "trap": "Don't get tricked by 'Critical Plan' or 'Critical Project'—the 'P' specifically refers to the **Path** through the activity network.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-022",
      "number": 22,
      "subtopic": "Thermodynamics",
      "category": "Concept/Twist",
      "twistType": "Adiabatic Path Independence",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 7",
      "prompt": "Which law states that for all **adiabatic processes** between two specified states of a closed system, the net work done is the same regardless of the nature of the closed system and the details of the process?",
      "choices": [
        "Fourth Law of Thermodynamics",
        "Second Law of Thermodynamics",
        "First Law of Thermodynamics",
        "Third Law of Thermodynamics"
      ],
      "answerIndex": 2,
      "solution": "In an **adiabatic** process, heat transfer is zero ($Q = 0$). By the **First Law of Thermodynamics** ($\\Delta E = Q - W$), setting $Q = 0$ gives $W_{\\text{adiabatic}} = -\\Delta E$. Because total energy $E$ is a **state property** depending only on the end states, the adiabatic work between any two fixed states must be identical regardless of the path!",
      "calculatorTip": "Link **adiabatic work = $-\\Delta E$ (state function)** directly to the **First Law** (conservation of energy).",
      "trap": "Students often guess the Second Law because 'adiabatic' appears in Carnot/entropy chapters, but path-independence of adiabatic work is literally how the **First Law** defines internal energy $E$!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-023",
      "number": 23,
      "subtopic": "Optics (Physics)",
      "category": "Concept/Twist",
      "twistType": "Full-Length Plane Mirror",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 7",
      "prompt": "How tall does a vertical flat wall mirror have to be for a person of height $h$ standing a distance $d$ away to see their entire body from head to toe?",
      "choices": [
        "$L = \\frac{1}{5}h$",
        "$L = \\frac{1}{4}h$",
        "$L = \\frac{1}{2}h$",
        "$L = \\frac{1}{3}h$"
      ],
      "answerIndex": 2,
      "solution": "By the law of reflection ($\\theta_i = \\theta_r$), light from your feet reflects to your eyes at a mirror point halfway between your eyes and feet, while light from the top of your head reflects halfway between your eyes and crown. Adding those two halves gives a minimum mirror height of **$L = \\frac{1}{2}h$**, completely independent of how far ($d$) you stand from the mirror!",
      "calculatorTip": "Remember: **Plane mirror full-body rule = half your height ($h/2$)**, and distance $d$ cancels out.",
      "trap": "Stepping backward (increasing $d$) does NOT let you see more of yourself in a flat mirror—the required length is always $h/2$.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-024",
      "number": 24,
      "subtopic": "Fluid Mechanics",
      "category": "Concept/Twist",
      "twistType": "Laminar-Turbulent Boundary",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 7",
      "prompt": "What term describes the threshold (critical Reynolds number / velocity) that marks the transition boundary between **laminar flow** and **turbulent flow**?",
      "choices": [
        "Critical",
        "Continuous",
        "Laminar",
        "Turbulent"
      ],
      "answerIndex": 0,
      "solution": "The transition point where smooth, layered **laminar flow** breaks down into chaotic eddies (**turbulent flow**) is defined by the **critical** Reynolds number ($Re_{\\text{crit}} \\approx 2{,}100$ to $2{,}300$ in circular pipes) and its corresponding **critical** velocity.",
      "calculatorTip": "Pipe-flow landmarks: $Re < 2{,}100$ laminar, $Re \\approx 2{,}100\\text{–}4{,}000$ critical/transitional, $Re > 4{,}000$ turbulent.",
      "trap": "Source PDF note: the raw PDF had an OCR typo `'discartion'` for `'distinction / demarcation'`; the board answer is **Critical** (Choice A).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-025",
      "number": 25,
      "subtopic": "Engineering Mechanics",
      "category": "Computation",
      "twistType": "Static Equilibrium of a Uniform Log",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 7 (Recall Distractors C–D Added)",
      "prompt": "Abe and Mary carry a uniform log of length $6\\text{ m}$ and weight $150\\text{ N}$. Abe holds the log $1\\text{ m}$ from one end and Mary holds it $2\\text{ m}$ from the other end. What weight does each person support?",
      "choices": [
        "Abe $= 75\\text{ N}$, Mary $= 75\\text{ N}$",
        "Abe $= 50\\text{ N}$, Mary $= 100\\text{ N}$",
        "Abe $= 70\\text{ N}$, Mary $= 80\\text{ N}$",
        "Abe $= 100\\text{ N}$, Mary $= 50\\text{ N}$"
      ],
      "answerIndex": 1,
      "solution": "A uniform $6\\text{ m}$ log has its center of gravity right at the midpoint, $3\\text{ m}$ from either end. Measuring from Abe's end: Abe is at $x = 1\\text{ m}$, the weight acts at $x = 3\\text{ m}$, and Mary is at $x = 6 - 2 = 4\\text{ m}$. Take moments about Abe ($x = 1\\text{ m}$): $$R_M(4 - 1) = 150(3 - 1) \\implies 3 R_M = 300 \\implies R_M = 100\\text{ N}$$ From vertical force balance, $R_A = 150 - 100 = 50\\text{ N}$.",
      "calculatorTip": "Lever-arm intuition: Mary is only $1\\text{ m}$ from the center while Abe is $2\\text{ m}$ away, so Mary carries twice as much: $100\\text{ N}$ vs $50\\text{ N}$.",
      "trap": "Swapping the two people (Choice D) forgets that the person **closer** to the center of gravity always bears the **heavier** share!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-026",
      "number": 26,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "RA 11361 Tall-Growing Plants",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 8",
      "prompt": "Under **R.A. 11361** (Anti-Obstruction of Power Lines Act), **tall-growing plants** refer to plants, vines, and other plant species that grow or have the potential to grow more than ____ meters in height from the ground.",
      "choices": [
        "$2$",
        "$3$",
        "$5$",
        "$4$"
      ],
      "answerIndex": 1,
      "solution": "Section 4(o) of **R.A. 11361** (Anti-Obstruction of Power Lines Act) explicitly defines **tall-growing plants** as plants, vines, and other plant species that grow or have the potential to grow more than **3 meters** in height from the ground—which are prohibited inside power line corridors to prevent flashovers and outages.",
      "calculatorTip": "Lock in **RA 11361 = 3 meters** for tall-growing plants!",
      "trap": "Don't mix this up with PEC vertical conductor clearances (like $3.7\\text{ m}$ or $5.5\\text{ m}$ above driveways)—the statutory plant-height definition is strictly **$3\\text{ m}$**.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-027",
      "number": 27,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "Philippine Electrical Code Definition",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 8–9",
      "prompt": "What refers to the set of rules that provides for safety in electrical installation, construction, operation, maintenance, and the utilization of electricity in the Philippines?",
      "choices": [
        "Philippine Electrical Code",
        "National Electricity Code",
        "Philippine Distribution Code",
        "Philippine Grid Code"
      ],
      "answerIndex": 0,
      "solution": "The **Philippine Electrical Code (PEC)** establishes the mandatory safety rules for designing, installing, constructing, operating, maintaining, and utilizing electrical systems inside buildings and premises across the Philippines.",
      "calculatorTip": "Distinguish the three Philippine codes: **PEC = safety of installations/wiring**, **PDC = distribution utility performance**, **PGC = high-voltage transmission grid**.",
      "trap": "Choice B ('National Electricity Code') is a distractor phrasing of the U.S. NEC (National Electrical Code), whereas the Philippine statutory code is the **PEC**.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-028",
      "number": 28,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "MATLAB Workspace Clear",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 9",
      "prompt": "Which **MATLAB** command clears all data and variables stored in workspace memory?",
      "choices": [
        "`clc`",
        "`clear`",
        "`delete`",
        "`deallocate`"
      ],
      "answerIndex": 1,
      "solution": "In MATLAB, **`clear`** removes all variables and data from the workspace memory. By contrast, `clc` only wipes the visible text in the Command Window (leaving variables intact), and `delete` erases files on disk or graphics objects.",
      "calculatorTip": "MATLAB cleanup trio: **`clear`** = wipe variables from RAM; **`clc`** = clean Command Window text; **`close all`** = close figure windows.",
      "trap": "Choice A (`clc`) is the #1 trap—it only clears the screen text, NOT the variables stored in memory!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-029",
      "number": 29,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Computation",
      "twistType": "Fractional Binary to Decimal",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 9",
      "prompt": "What is the decimal equivalent of the binary number $(1001.0101)_2$?",
      "choices": [
        "$9.2513$",
        "$5.0625$",
        "$9.3125$",
        "$5.3125$"
      ],
      "answerIndex": 2,
      "solution": "Sum the integer place values ($2^3, 2^2, 2^1, 2^0$) and fractional place values ($2^{-1}, 2^{-2}, 2^{-3}, 2^{-4}$): $$(1001)_2 = 1(8) + 0(4) + 0(2) + 1(1) = 9$$ $$(0.0101)_2 = 0(0.5) + 1(0.25) + 0(0.125) + 1(0.0625) = 0.3125$$ Adding both parts gives **$9.3125$**.",
      "calculatorTip": "Quick binary fractions to memorize: $.1_2 = 0.5$, $.01_2 = 0.25$, $.001_2 = 0.125$, $.0001_2 = 0.0625$. Here $0.25 + 0.0625 = 0.3125$.",
      "trap": "Reading `1001` as `5` ($101_2$) picks Choice D ($5.3125$); always count 4 bits ($8 + 1 = 9$).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-030",
      "number": 30,
      "subtopic": "Electricity & Physics",
      "category": "Concept/Twist",
      "twistType": "Parallel Capacitors Formula",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 8",
      "prompt": "Capacitors $C_1$ and $C_2$ are connected in **parallel**. What is their equivalent capacitance?",
      "choices": [
        "$\\dfrac{C_1 C_2}{C_1 + C_2}$",
        "$\\dfrac{C_1 + C_2}{C_1 C_2}$",
        "$\\dfrac{1}{C_1 + C_2}$",
        "$C_1 + C_2$"
      ],
      "answerIndex": 3,
      "solution": "When capacitors are connected in **parallel**, both share the same voltage $V$ and their stored charges add ($Q_{\\text{total}} = Q_1 + Q_2 = (C_1 + C_2)V$), so parallel capacitances simply **add directly**: $$C_{\\text{eq}} = C_1 + C_2$$",
      "calculatorTip": "Capacitors behave **opposite** to resistors: **parallel capacitors ADD** ($C_1 + C_2$), **series capacitors use product-over-sum**.",
      "trap": "Choice A ($\\frac{C_1 C_2}{C_1 + C_2}$) is the **series** capacitor formula (which appeared on the April 2025 EE exam—always read whether the prompt says SERIES or PARALLEL!).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-031",
      "number": 31,
      "subtopic": "AC Circuits",
      "category": "Computation",
      "twistType": "Reactive Power from Admittance",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 9",
      "prompt": "When a current of $3\\text{ A}$ (rms) flows through a circuit with an input admittance of $Y = 0.4 + j0.5\\text{ S}$, what reactive power $Q$ does the circuit consume?",
      "choices": [
        "$8.7\\text{ var}$",
        "$11\\text{ var}$",
        "$-8.7\\text{ var}$",
        "$-11\\text{ var}$"
      ],
      "answerIndex": 3,
      "solution": "First invert the admittance $Y = 0.4 + j0.5\\text{ S}$ to find the impedance $Z$: $$Z = \\frac{1}{0.4 + j0.5} = \\frac{0.4 - j0.5}{0.4^2 + 0.5^2} = \\frac{0.4 - j0.5}{0.41} = 0.9756 - j1.2195\\ \\Omega$$ Because the reactance $X = -1.2195\\ \\Omega$ is negative (capacitive), the circuit **delivers** (consumes negative) reactive power: $$Q = I^2 X = 3^2(-1.2195) = -10.98\\text{ var} \\approx -11\\text{ var}$$",
      "calculatorTip": "In CMPLX mode: `9 * (0.4 + 0.5i)^-1 = 8.78 - 10.98i` -> $P = +8.8\\text{ W}$, $Q = -11\\text{ var}$!",
      "trap": "Positive susceptance $+j0.5\\text{ S}$ means a **capacitive** circuit ($X < 0 \\implies Q < 0$)! Choosing $+11\\text{ var}$ (Choice B) misses the sign flip when inverting $Y$ to $Z$; Choice C ($-8.7$) swaps $R$ and $X$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-032",
      "number": 32,
      "subtopic": "DC Circuits",
      "category": "Computation",
      "twistType": "Series-Parallel Voltage Divider",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 9–10",
      "prompt": "A $15\\ \\Omega$ resistor is connected in parallel with a series combination of $8\\ \\Omega$ and $12\\ \\Omega$ resistors. If the voltage drop across the $8\\ \\Omega$ resistor is $48\\text{ V}$, what is the total voltage applied to the circuit?",
      "choices": [
        "$110\\text{ V}$",
        "$120\\text{ V}$",
        "$130\\text{ V}$",
        "$140\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Because the $8\\ \\Omega$ and $12\\ \\Omega$ resistors are in series, they carry the exact same branch current: $$I_{\\text{branch}} = \\frac{48\\text{ V}}{8\\ \\Omega} = 6\\text{ A}$$ The total voltage across that series branch is $V_{\\text{total}} = I_{\\text{branch}}(8 + 12) = 6 \\times 20 = 120\\text{ V}$. Since the $15\\ \\Omega$ resistor is simply in parallel across the same supply terminals, the total applied voltage is **$120\\text{ V}$**.",
      "calculatorTip": "Shortcut: $V_{\\text{total}} = 48 \\times \\frac{8 + 12}{8} = 120\\text{ V}$—the parallel $15\\ \\Omega$ resistor is pure extra information!",
      "trap": "Wasting time combining $15\\ \\Omega \\parallel 20\\ \\Omega$ isn't needed for the supply voltage (it only matters if asked for total supply current).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-033",
      "number": 33,
      "subtopic": "Magnetics & Inductors",
      "category": "Computation",
      "twistType": "Mutual Inductance Formula",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 10",
      "prompt": "Find the mutual inductance $M$ between a $6.0\\text{ H}$ inductor and a $4.0\\text{ H}$ inductor having a coefficient of coupling $k = 0.9$.",
      "choices": [
        "$3.3\\text{ H}$",
        "$2.2\\text{ H}$",
        "$4.4\\text{ H}$",
        "$5.6\\text{ H}$"
      ],
      "answerIndex": 2,
      "solution": "Use the standard mutual inductance relation $M = k\\sqrt{L_1 L_2}$: $$M = 0.9\\sqrt{6.0 \\times 4.0} = 0.9\\sqrt{24} = 4.409\\text{ H} \\approx 4.4\\text{ H}$$",
      "calculatorTip": "Press `0.9 * sqrt(6 * 4) = 4.409`.",
      "trap": "Forgetting the square root or using the average $(6+4)/2 = 5$ gives wrong answers like $4.5\\text{ H}$ or $21.6\\text{ H}$.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-034",
      "number": 34,
      "subtopic": "Magnetics & Inductors",
      "category": "Computation",
      "twistType": "Coupling Coefficient from Fluxes",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 10",
      "prompt": "Two magnetically coupled coils have leakage flux $\\Phi_{11} = 0.50\\text{ mWb}$ and mutual flux $\\Phi_{12} = 0.75\\text{ mWb}$ when coil 1 is energized. If the turns are $N_1 = 100$ and $N_2 = 300$, what is the coefficient of coupling $k$?",
      "choices": [
        "$0.50$",
        "$0.40$",
        "$0.60$",
        "$0.70$"
      ],
      "answerIndex": 2,
      "solution": "Total flux produced by coil 1 splits into leakage flux ($\\Phi_{11}$, linking only coil 1) and mutual flux ($\\Phi_{12}$, linking coil 2): $$\\Phi_1 = \\Phi_{11} + \\Phi_{12} = 0.50 + 0.75 = 1.25\\text{ mWb}$$ The coefficient of coupling is the fraction of total flux that reaches the second coil: $$k = \\frac{\\Phi_{12}}{\\Phi_1} = \\frac{0.75}{1.25} = 0.60$$",
      "calculatorTip": "Press `0.75 / (0.50 + 0.75) = 0.60`—the turns $N_1, N_2$ are distractors when both flux components are already given!",
      "trap": "Dividing $\\Phi_{11}/\\Phi_{12} = 0.67$ or forgetting to add $\\Phi_{11} + \\Phi_{12}$ in the denominator is the classic coupled-coil mistake.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-035",
      "number": 35,
      "subtopic": "DC Circuits",
      "category": "Computation",
      "twistType": "Two-Resistor Voltage Divider",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 10",
      "prompt": "A two-resistor voltage divider has a total series resistance of $50\\ \\Omega$. If the output voltage is $10\\%$ of the input voltage, what are the values of the two resistors?",
      "choices": [
        "$49.5\\ \\Omega$ and $0.5\\ \\Omega$",
        "$40\\ \\Omega$ and $10\\ \\Omega$",
        "$42.55\\ \\Omega$ and $7.5\\ \\Omega$",
        "$45\\ \\Omega$ and $5\\ \\Omega$"
      ],
      "answerIndex": 3,
      "solution": "In a simple voltage divider, $V_{\\text{out}} / V_{\\text{in}} = R_2 / (R_1 + R_2) = 0.10$. Since $R_1 + R_2 = 50\\ \\Omega$: $$R_2 = 0.10 \\times 50 = 5\\ \\Omega, \\qquad R_1 = 50 - 5 = 45\\ \\Omega$$",
      "calculatorTip": "10% of $50\\ \\Omega$ is $5\\ \\Omega$, leaving $45\\ \\Omega$ for the upper resistor.",
      "trap": "Picking Choice B ($40\\ \\Omega$ and $10\\ \\Omega$) confuses '$10\\%$' with '$10\\ \\Omega$' ($10/50$ is actually $20\\%$, not $10\\%$!).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-036",
      "number": 36,
      "subtopic": "AC Circuits",
      "category": "Concept/Twist",
      "twistType": "Series RLC Resonance Current",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 11",
      "prompt": "In a **series RLC circuit**, the circuit current at resonance is ____.",
      "choices": [
        "zero",
        "maximum",
        "minimum",
        "infinity"
      ],
      "answerIndex": 1,
      "solution": "At series resonance ($X_L = X_C$), the inductive and capacitive reactances cancel completely, leaving the minimum possible impedance $Z = R$. With impedance at its minimum, the current $I = V / R$ reaches its **maximum** finite value.",
      "calculatorTip": "Contrast the two resonances: **Series RLC = min $Z$, MAX $I$**; **Parallel RLC = max $Z$, MIN $I$**.",
      "trap": "Choice D ('infinity') only happens in an impossible zero-resistance ideal circuit—in a real RLC circuit containing $R > 0$, current is finite and **maximum**.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-037",
      "number": 37,
      "subtopic": "Communications",
      "category": "Concept/Twist",
      "twistType": "Two-Way Simultaneous Communication",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 11",
      "prompt": "In which type of electronic communication does information travel in **both directions simultaneously**?",
      "choices": [
        "Multiplex",
        "Full duplex",
        "Bicomm",
        "Half duplex"
      ],
      "answerIndex": 1,
      "solution": "In **full-duplex** communication (such as a standard telephone call), both ends can transmit and receive at the **exact same time**. By contrast, **half-duplex** (walkie-talkie) allows two-way flow only one direction at a time, and **simplex** (TV/radio broadcast) is strictly one-way.",
      "calculatorTip": "Three modes: **Simplex = 1-way**, **Half-duplex = 2-way taking turns**, **Full-duplex = 2-way simultaneously**.",
      "trap": "Note: the recalled PDF stem omitted the word 'simultaneously'—in standard REE/Frenzel communications exams, two-way simultaneous communication is always **Full duplex** (Choice B).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-038",
      "number": 38,
      "subtopic": "Power Plants",
      "category": "Computation",
      "twistType": "Fuel Reserve in Quads",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 11",
      "prompt": "A stock of fuel can supply $3 \\times 10^{-3}\\text{ quads}$ of thermal energy to a power plant operating at $30\\%$ overall efficiency. If the average electrical load over a $24$-hour period is $60\\text{ MW}$, for how many **days** will the fuel last?",
      "choices": [
        "$180$",
        "$175$",
        "$183$",
        "$185$"
      ],
      "answerIndex": 2,
      "solution": "Recall that $1\\text{ quad} = 10^{15}\\text{ BTU}$ and $1\\text{ BTU} \\approx 1{,}055.06\\text{ J}$. First compute the total usable electrical energy in joules: $$E_{\\text{elec}} = (3 \\times 10^{-3} \\times 10^{15}\\text{ BTU})(1{,}055.06\\text{ J/BTU})(0.30) = 9.4955 \\times 10^{14}\\text{ J}$$ Divide by the daily electrical energy consumption ($60 \\times 10^6\\text{ W} \\times 86{,}400\\text{ s/day} = 5.184 \\times 10^{12}\\text{ J/day}$): $$\\text{Days} = \\frac{9.4955 \\times 10^{14}}{5.184 \\times 10^{12}} = 183.17\\text{ days} \\approx 183\\text{ days}$$",
      "calculatorTip": "Shortcut: `(3e12 * 1055.06 * 0.30) / (60e6 * 86400) = 183.17 days`.",
      "trap": "Remember **$1\\text{ quad} = 10^{15}\\text{ BTU}$** (quadrillion BTU) and don't forget to multiply by the $30\\%$ efficiency (dividing by $0.30$ gives a wildly huge number).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-039",
      "number": 39,
      "subtopic": "Magnetics & Inductors",
      "category": "Computation",
      "twistType": "Self-Inductance from Flux",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 11",
      "prompt": "When one coil of a magnetically coupled pair carries a current of $5\\text{ A}$, the resulting leakage flux is $\\Phi_{11} = 0.4\\text{ mWb}$ and the mutual flux is $\\Phi_{12} = 0.8\\text{ mWb}$. If the coils have $N_1 = 500$ turns and $N_2 = 1{,}500$ turns, find the self-inductance $L_1$.",
      "choices": [
        "$20\\text{ mH}$",
        "$40\\text{ mH}$",
        "$60\\text{ mH}$",
        "$120\\text{ mH}$"
      ],
      "answerIndex": 3,
      "solution": "Self-inductance $L_1$ depends on the **total** flux produced by coil 1, which is the sum of its leakage flux and mutual flux: $$\\Phi_1 = \\Phi_{11} + \\Phi_{12} = 0.4 + 0.8 = 1.2\\text{ mWb}$$ Now apply $L_1 = \\frac{N_1 \\Phi_1}{I_1}$: $$L_1 = \\frac{500 \\times (1.2 \\times 10^{-3}\\text{ Wb})}{5\\text{ A}} = 0.120\\text{ H} = 120\\text{ mH}$$",
      "calculatorTip": "Press `500 * (0.4 + 0.8) / 5 = 120 mH` (keeping mWb directly yields mH!).",
      "trap": "Using only $\\Phi_{11} = 0.4\\text{ mWb}$ gives $40\\text{ mH}$ (Choice B), which is merely the leakage inductance, NOT the total self-inductance $L_1$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-040",
      "number": 40,
      "subtopic": "DC Circuits",
      "category": "Concept/Twist",
      "twistType": "Specific Resistance Definition",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 11–12",
      "prompt": "The **specific resistance (resistivity)** $\\rho$ of a conductor material is classically defined as the:",
      "choices": [
        "resistance of any conductor at $20^\\circ\\text{C}$",
        "resistance of a conductor having a length of $1\\text{ m}$ and cross-section of $1\\text{ m}^2$ at $25^\\circ\\text{C}$",
        "resistance of any conductor at $25^\\circ\\text{C}$",
        "resistance of a conductor having a length of $1\\text{ m}$ and cross-section of $1\\text{ m}^2$ at $20^\\circ\\text{C}$"
      ],
      "answerIndex": 3,
      "solution": "From $R = \\rho \\frac{L}{A}$, setting unit length $L = 1\\text{ m}$ and unit cross-sectional area $A = 1\\text{ m}^2$ gives $R = \\rho$. Standard electrical engineering tables reference conductor resistivity at **$20^\\circ\\text{C}$** (room reference temperature for annealed copper, IACS standard).",
      "calculatorTip": "Unit cube rule: **$L = 1\\text{ m}$, $A = 1\\text{ m}^2$, $T = 20^\\circ\\text{C}$**.",
      "trap": "Source PDF erratum: the raw August 2025 PDF misprinted `1 m³` instead of `1 m²` in Choice D (cross-sectional area must be in $\\text{m}^2$, not $\\text{m}^3$), and Choice B uses the wrong reference temperature $25^\\circ\\text{C}$.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-041",
      "number": 41,
      "subtopic": "Electrical Machines",
      "category": "Concept/Twist",
      "twistType": "Motor Plugging",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 12",
      "prompt": "What is the **rapid stopping** of an electric motor achieved by momentarily reconnecting it to run in the **reverse direction**?",
      "choices": [
        "Plugging",
        "Jogging",
        "Inching",
        "Sequence operation"
      ],
      "answerIndex": 0,
      "solution": "**Plugging** (reverse-current braking) stops a running motor rapidly by reversing its supply polarity (or swapping two stator phases on a 3-phase motor) to create a strong braking torque, then disconnecting power right as speed reaches zero.",
      "calculatorTip": "Control terms: **Plugging = reverse to brake fast**; **Jogging/Inching = brief tap to move small increments**.",
      "trap": "Don't confuse **Plugging** (stopping) with **Jogging/Inching** (short momentary forward pulses used to position a load).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-042",
      "number": 42,
      "subtopic": "Power Plants",
      "category": "Concept/Twist",
      "twistType": "Non-Renewable Energy Source",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 12",
      "prompt": "Which of the following power plant energy sources is classified as **non-renewable**?",
      "choices": [
        "Wind energy",
        "Nuclear energy",
        "Geothermal energy",
        "Solar energy"
      ],
      "answerIndex": 1,
      "solution": "**Nuclear energy** relies on finite mined fissile isotopes (primarily uranium-235) that cannot be naturally replenished on human timescales, making it a **non-renewable** resource—even though it produces low direct greenhouse-gas emissions. Wind, geothermal, and solar are all renewable.",
      "calculatorTip": "Renewable = naturally replenished (solar, wind, hydro, geothermal, biomass); Non-renewable = finite fuel (coal, oil, gas, **nuclear uranium**).",
      "trap": "Students sometimes misclassify nuclear as renewable because it is 'carbon-free'—low-carbon does NOT mean renewable!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-043",
      "number": 43,
      "subtopic": "Power System Protection",
      "category": "Concept/Twist",
      "twistType": "Undervoltage Relay Application",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 12–13",
      "prompt": "**Undervoltage relays** (IEEE device 27) are most widely used for ____.",
      "choices": [
        "Transformer protection",
        "Bus bar protection",
        "Motor protection",
        "Feeder protection"
      ],
      "answerIndex": 2,
      "solution": "When supply voltage drops severely, an induction motor draws excessive current to maintain shaft torque (risking rapid overheating) and could also restart unexpectedly when power returns. Therefore, **undervoltage relays** are primarily used for **motor protection**.",
      "calculatorTip": "IEEE 27 = Undervoltage relay -> protects **motors** from low-voltage stall/overheating and unsafe automatic restart.",
      "trap": "Transformers and busbars rely primarily on **differential (87)** and **overcurrent (50/51)** relays rather than undervoltage protection.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-044",
      "number": 44,
      "subtopic": "High Voltage & Protection",
      "category": "Concept/Twist",
      "twistType": "Sparkover vs Flashover",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 13",
      "prompt": "What is the term for a **disruptive discharge between the electrodes** of a measuring gap, voltage-control gap, or surge-protective device?",
      "choices": [
        "Flashover",
        "Sparkover",
        "Corona",
        "Fireover"
      ],
      "answerIndex": 1,
      "solution": "Per IEEE/PEC standard high-voltage terminology, a disruptive discharge through air **between the electrodes of a gap or protective device** (such as a sphere gap or arrester gap) is called **sparkover**. By contrast, **flashover** is a disruptive discharge **around or over the surface** of a solid or liquid insulator.",
      "calculatorTip": "Memory split: **Sparkover = across an air gap between electrodes**; **Flashover = over the surface of an insulator**; **Corona = partial localized glow**.",
      "trap": "Choice A (**Flashover**) is the #1 distractor—flashover specifically occurs along an insulator's surface, not across a protective/measuring gap!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-045",
      "number": 45,
      "subtopic": "Power Systems & Faults",
      "category": "Concept/Twist",
      "twistType": "Subtransient Reactance",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 13",
      "prompt": "Which reactance of a rotating synchronous machine determines the initial highest current that circuit breakers must withstand and interrupt to clear a short-circuit fault?",
      "choices": [
        "Subtransient",
        "Synchronous",
        "Transient",
        "Steady state"
      ],
      "answerIndex": 0,
      "solution": "Immediately after a fault occurs (first few cycles), damper windings trap rotor flux, giving the lowest machine reactance—the **subtransient reactance ($X''_d$)**—and therefore the **largest initial fault current**. Circuit breaker momentary and interrupting ratings are checked using $X''_d$ (with $X'_d$ sometimes used for slower breakers).",
      "calculatorTip": "Reactance ordering: **$X''_d < X'_d < X_d$**, so fault current ordering is **$I'' > I' > I_{\\text{ss}}$**.",
      "trap": "Using synchronous reactance $X_d$ (Choice B) drastically underestimates initial short-circuit current and would dangerously undersize the circuit breaker!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-046",
      "number": 46,
      "subtopic": "Power Systems & Faults",
      "category": "Concept/Twist",
      "twistType": "Positive-Sequence-Only Fault",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 13",
      "prompt": "Which type of power-system fault uses **only the equivalent positive-sequence impedance** ($Z_1$) in short-circuit calculations?",
      "choices": [
        "Three-phase fault",
        "Line-to-line fault",
        "Single-line-to-ground fault",
        "Double-line-to-ground fault"
      ],
      "answerIndex": 0,
      "solution": "A **balanced three-phase fault** preserves 3-phase symmetry across all phases, so negative-sequence and zero-sequence currents are both identically zero ($I_2 = I_0 = 0$). Only the **positive-sequence** network ($I_f = V_f / Z_1$) is needed!",
      "calculatorTip": "Fault sequence cheat sheet: **3-phase = $Z_1$ only**; **L–L = $Z_1 + Z_2$**; **SLG = $Z_1 + Z_2 + Z_0$**; **DLG = $Z_1 + (Z_2 \\parallel Z_0)$**.",
      "trap": "All unsymmetrical faults (L–L, SLG, DLG) require negative-sequence impedance $Z_2$, and ground faults also require $Z_0$.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-047",
      "number": 47,
      "subtopic": "Power Systems & Faults",
      "category": "Computation",
      "twistType": "Positive-Sequence Current Ia1",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 13",
      "prompt": "The unbalanced phase currents of a wye-connected transformer load are $I_a = 10\\angle -30^\\circ\\text{ A}$, $I_b = 12\\angle 215^\\circ\\text{ A}$, and $I_c = 15\\angle 82^\\circ\\text{ A}$. Find the **positive-sequence component** of phase-$a$ current, $I_{a1}$.",
      "choices": [
        "$13.4\\angle -32.2^\\circ\\text{ A}$",
        "$10.2\\angle 240^\\circ\\text{ A}$",
        "$12.27\\angle 208.4^\\circ\\text{ A}$",
        "$12.27\\angle -31.6^\\circ\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Use the Fortescue positive-sequence operator $a = 1\\angle 120^\\circ$ and $a^2 = 1\\angle 240^\\circ$: $$I_{a1} = \\frac{1}{3}\\left(I_a + a I_b + a^2 I_c\\right)$$ Rotate $I_b$ by $+120^\\circ$ and $I_c$ by $+240^\\circ$: $$a I_b = 12\\angle(215^\\circ + 120^\\circ) = 12\\angle 335^\\circ = 12\\angle -25^\\circ$$ $$a^2 I_c = 15\\angle(82^\\circ + 240^\\circ) = 15\\angle 322^\\circ = 15\\angle -38^\\circ$$ Notice all three vectors point near $-31^\\circ$! Adding them in rectangular form and dividing by $3$: $$I_{a1} = \\frac{(8.66 - j5.00) + (10.88 - j5.07) + (11.82 - j9.23)}{3} = 10.45 - j6.43 = 12.27\\angle -31.6^\\circ\\text{ A}$$",
      "calculatorTip": "In CMPLX + DEG mode: `(10∠-30 + 12∠(215+120) + 15∠(82+240)) / 3 -> 12.27∠-31.62°`.",
      "trap": "Choice C ($12.27\\angle 208.4^\\circ$) has the exact same magnitude but is flipped by $240^\\circ$ (mixing up phase $b$ or phase $c$ with phase $a$!).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-048",
      "number": 48,
      "subtopic": "Electrical Machines",
      "category": "Concept/Twist",
      "twistType": "Reversing a DC Motor",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 14",
      "prompt": "The direction of rotation of a **DC motor** may be reversed by:",
      "choices": [
        "reversing the main supply line connections to the motor",
        "reversing either the armature or the field connections (but not both)",
        "reversing both the armature and field connections simultaneously",
        "shifting the brushes opposite to the direction of rotation"
      ],
      "answerIndex": 1,
      "solution": "Electromagnetic torque in a DC motor is proportional to the product of field flux and armature current ($T = k\\,\\Phi\\,I_a$). Reversing **either** the field polarity ($\\Phi \\to -\\Phi$) **or** the armature current ($I_a \\to -I_a$) flips the sign of torque and reverses rotation. Reversing the supply lines (Choice A) reverses **both** at once, leaving $(-\\Phi)(-I_a) = +\\Phi I_a$ unchanged!",
      "calculatorTip": "Sign rule: **$T \\propto \\Phi I_a$** -> flip **ONE** sign to reverse; flipping both leaves direction unchanged!",
      "trap": "Choice A is the most common real-world mistake—swapping the DC supply leads to a shunt or series motor reverses BOTH field and armature, so it keeps spinning the **same way**!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-049",
      "number": 49,
      "subtopic": "Power Systems & Faults",
      "category": "Computation",
      "twistType": "Z-Bus 3-Phase Fault Current",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 14–15",
      "prompt": "A symmetrical positive-sequence four-bus impedance matrix ($Z_{\\text{bus}}$) has entries $z_{11} = j0.27$, $z_{12} = j0.24$, $z_{13} = j0.17$, $z_{14} = j0.20$, $z_{22} = j0.29$, $z_{23} = j0.20$, $z_{24} = j0.24$, $z_{33} = j0.30$, $z_{34} = j0.26$, and $z_{44} = j0.38$, all in per-unit. Assuming a $1.0\\angle 0^\\circ\\text{ pu}$ prefault voltage, what is the three-phase fault current at **Bus 2**?",
      "choices": [
        "$-j3.70\\text{ pu}$",
        "$-j3.45\\text{ pu}$",
        "$-j3.33\\text{ pu}$",
        "$-j2.85\\text{ pu}$"
      ],
      "answerIndex": 1,
      "solution": "In $Z_{\\text{bus}}$ fault analysis, the diagonal entry $z_{kk}$ is directly the Thevenin equivalent impedance seen looking into Bus $k$. For a bolted 3-phase fault at **Bus 2**, ignore all other matrix entries and divide the $1.0\\text{ pu}$ prefault voltage by $z_{22} = j0.29\\text{ pu}$: $$I_{f2} = \\frac{1.0}{z_{22}} = \\frac{1.0}{j0.29} = -j3.448\\text{ pu} \\approx -j3.45\\text{ pu}$$",
      "calculatorTip": "3-second $Z_{\\text{bus}}$ rule: **Fault at Bus $k \\implies I_{fk} = 1 / z_{kk}$**. Here `1 / 0.29 = 3.448` with `-j`!",
      "trap": "Note: Choice A (`-j3.70`) is Bus 1 ($1/0.27$), Choice C (`-j3.33`) is Bus 3 ($1/0.30$, where the raw PDF had a typo `j3.0`), and the raw PDF truncated `-j3.448` to `-j3.44` instead of `-j3.45`.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-050",
      "number": 50,
      "subtopic": "AC Circuits",
      "category": "Computation",
      "twistType": "Element Identification from Phasors",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 15",
      "prompt": "Determine the single circuit element and its component value if the terminal voltage and current are $v(t) = 120\\sin(377t - 30^\\circ)\\text{ V}$ and $i(t) = 4\\sin(377t + 60^\\circ)\\text{ A}$.",
      "choices": [
        "$X_C = 30\\ \\Omega$ and $C = 66.31\\ \\mu\\text{F}$",
        "$X_C = 40\\ \\Omega$ and $C = 66.31\\ \\mu\\text{F}$",
        "$X_C = 30\\ \\Omega$ and $C = 88.42\\ \\mu\\text{F}$",
        "$X_C = 40\\ \\Omega$ and $C = 88.42\\ \\mu\\text{F}$"
      ],
      "answerIndex": 2,
      "solution": "Compare the phase angles: the current angle ($+60^\\circ$) **leads** the voltage angle ($-30^\\circ$) by exactly $60^\\circ - (-30^\\circ) = 90^\\circ$, which identifies a **pure capacitor** ('ICE'). Next compute reactance and capacitance using $\\omega = 377\\text{ rad/s}$: $$X_C = \\frac{V_m}{I_m} = \\frac{120}{4} = 30\\ \\Omega, \\qquad C = \\frac{1}{\\omega X_C} = \\frac{1}{377 \\times 30} = 88.42\\ \\mu\\text{F}$$",
      "calculatorTip": "Press `1 / (377 * 30) = 8.842e-5 F = 88.42 uF`.",
      "trap": "Dividing $V_m$ by $\\sqrt{2}$ without also dividing $I_m$ by $\\sqrt{2}$ messes up $X_C$; for ratio $V/I$, peak/peak equals rms/rms!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-051",
      "number": 51,
      "subtopic": "Electrical Machines",
      "category": "Computation",
      "twistType": "Compound Generator Equalizer Current",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 15",
      "prompt": "Two compound DC generators operate in parallel with an equalizer bar. Generator A has a series-field resistance of $0.0015\\ \\Omega$ and carries $30\\%$ of the load current, while Generator B has a series-field resistance of $0.001\\ \\Omega$ and carries the remainder. Find the current flowing in the **equalizer** when the total load is $230\\text{ kW}$ at $230\\text{ V}$.",
      "choices": [
        "$300\\text{ A}$",
        "$100\\text{ A}$",
        "$400\\text{ A}$",
        "$200\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "First find total load current: $I_L = \\frac{230{,}000\\text{ W}}{230\\text{ V}} = 1{,}000\\text{ A}$. The generator armatures deliver $I_A = 0.30(1{,}000) = 300\\text{ A}$ and $I_B = 700\\text{ A}$. Because the equalizer connects both series fields strictly in **parallel**, total current divides inversely with series-field resistance: $$I_{\\text{se},A} = 1{,}000 \\times \\frac{0.001}{0.0015 + 0.001} = 400\\text{ A}, \\qquad I_{\\text{se},B} = 600\\text{ A}$$ At Generator A's junction, $300\\text{ A}$ enters from Armature A while $400\\text{ A}$ flows into Series Field A, so the equalizer supplies the difference: $$I_{\\text{eq}} = 400 - 300 = 100\\text{ A}\\;\\text{(from B to A)}$$",
      "calculatorTip": "Current-divider check: `I_seA = 1000 * 0.001 / 0.0025 = 400 A`; difference `|400 - 300| = 100 A`.",
      "trap": "Source PDF note: the raw August 2025 PDF mistakenly duplicated `100 A` in both Choices B and D; Choice D was replaced with `200 A` here. Watch out for Choice C (`400 A`), which is the series-field current, not the equalizer current!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-052",
      "number": 52,
      "subtopic": "Electrical Machines",
      "category": "Computation",
      "twistType": "Synchronous Speed",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 15",
      "prompt": "What is the synchronous speed of a **$4$-pole**, **$60\\text{ Hz}$** synchronous machine?",
      "choices": [
        "$1{,}800\\text{ rpm}$",
        "$3{,}000\\text{ rpm}$",
        "$2{,}400\\text{ rpm}$",
        "$3{,}600\\text{ rpm}$"
      ],
      "answerIndex": 0,
      "solution": "Use the synchronous speed formula $N_s = \\frac{120 f}{P}$: $$N_s = \\frac{120 \\times 60}{4} = 1{,}800\\text{ rpm}$$",
      "calculatorTip": "60 Hz speed ladder: $2\\text{ poles} = 3{,}600$, **$4\\text{ poles} = 1{,}800$**, $6\\text{ poles} = 1{,}200$, $8\\text{ poles} = 900\\text{ rpm}$.",
      "trap": "Using $50\\text{ Hz}$ gives $1{,}500\\text{ rpm}$; picking $3{,}600\\text{ rpm}$ (Choice D) corresponds to $2$ poles, not $4$.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-053",
      "number": 53,
      "subtopic": "Power Distribution",
      "category": "Computation",
      "twistType": "Radial Feeder Voltage at Load A",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 15",
      "prompt": "A $6{,}000\\text{ V}$ feeder supplies three loads $A$, $B$, and $C$ located $4\\text{ km}$, $6\\text{ km}$, and $10\\text{ km}$ from the source, drawing $I_A = 75\\text{ A}$, $I_B = 25\\text{ A}$, and $I_C = 50\\text{ A}$, respectively. If the feeder loop resistance is $0.05\\ \\Omega/\\text{km}$, what is the voltage delivered at **Load A**?",
      "choices": [
        "$5{,}979\\text{ V}$",
        "$5{,}975\\text{ V}$",
        "$5{,}970\\text{ V}$",
        "$5{,}972\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "The first $4\\text{ km}$ section from the source to Load A carries the **sum of all three load currents**: $$I_{0\\text{–}A} = 75 + 25 + 50 = 150\\text{ A}$$ Its resistance is $R_{0\\text{–}A} = 4\\text{ km} \\times 0.05\\ \\Omega/\\text{km} = 0.20\\ \\Omega$, so the voltage drop to Load A is: $$\\Delta V_A = 150\\text{ A} \\times 0.20\\ \\Omega = 30\\text{ V} \\implies V_A = 6{,}000 - 30 = 5{,}970\\text{ V}$$",
      "calculatorTip": "Press `6000 - (75+25+50) * (4 * 0.05) = 5970 V`.",
      "trap": "Using only $I_A = 75\\text{ A}$ on the first segment forgets that Load B and Load C currents ALSO travel through the first $4\\text{ km}$ of wire!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-054",
      "number": 54,
      "subtopic": "Power Distribution",
      "category": "Computation",
      "twistType": "Radial Feeder Voltage at Load B",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 16",
      "prompt": "For the same $6{,}000\\text{ V}$ feeder ($0.05\\ \\Omega/\\text{km}$ loop resistance) supplying loads $A$ ($4\\text{ km}, 75\\text{ A}$), $B$ ($6\\text{ km}, 25\\text{ A}$), and $C$ ($10\\text{ km}, 50\\text{ A}$), what is the voltage delivered at **Load B**?",
      "choices": [
        "$5{,}979\\text{ V}$",
        "$5{,}975\\text{ V}$",
        "$5{,}970\\text{ V}$",
        "$5{,}962.5\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Starting from $V_A = 5{,}970\\text{ V}$ at $4\\text{ km}$, the next section from Load A ($4\\text{ km}$) to Load B ($6\\text{ km}$) has length $6 - 4 = 2\\text{ km}$ and resistance $R_{A\\text{–}B} = 2 \\times 0.05 = 0.10\\ \\Omega$. It carries both Load B and Load C currents ($I_{A\\text{–}B} = 25 + 50 = 75\\text{ A}$): $$\\Delta V_{A\\text{–}B} = 75 \\times 0.10 = 7.5\\text{ V} \\implies V_B = 5{,}970 - 7.5 = 5{,}962.5\\text{ V}$$",
      "calculatorTip": "Compute cumulatively: `5970 - (25+50)*(2*0.05) = 5962.5 V`.",
      "trap": "Source PDF note: the raw August 2025 PDF truncated $5{,}962.5\\text{ V}$ to `5962 volts` in Choice D. Also watch out for using $6\\text{ km}$ instead of the **incremental** $6 - 4 = 2\\text{ km}$ distance!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-055",
      "number": 55,
      "subtopic": "Wiring & PEC",
      "category": "Concept/Twist",
      "twistType": "Power Cable Conductor Sizing",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 16",
      "prompt": "The cross-sectional size of a conductor used in power cables primarily depends on the:",
      "choices": [
        "operating voltage",
        "power factor",
        "current to be carried",
        "type of insulation used"
      ],
      "answerIndex": 2,
      "solution": "Conductor **cross-sectional area** is sized to limit $I^2 R$ heating and voltage drop, so it primarily depends on the **current to be carried** (ampacity). By contrast, **insulation thickness** primarily depends on the **operating voltage**.",
      "calculatorTip": "Golden cable rule: **Conductor size $\\leftrightarrow$ Current**; **Insulation thickness $\\leftrightarrow$ Voltage**.",
      "trap": "Choosing Choice A (operating voltage) confuses conductor metal cross-section with insulation thickness!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-056",
      "number": 56,
      "subtopic": "Transformers",
      "category": "Computation",
      "twistType": "Open-Delta (V-V) Capacity Ratio",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Page 16",
      "prompt": "As compared to a closed **$\\Delta$–$\\Delta$** bank of three identical single-phase transformers, the three-phase kVA capacity of an **open-delta ($V$–$V$)** bank using two of those transformers is ____ percent.",
      "choices": [
        "$57.7\\%$",
        "$66.7\\%$",
        "$50\\%$",
        "$86.6\\%$"
      ],
      "answerIndex": 0,
      "solution": "Removing one transformer from a 3-unit $\\Delta$–$\\Delta$ bank forces the remaining two units to carry line current directly instead of $I_L / \\sqrt{3}$. Thus the $V$–$V$ capacity drops to $\\frac{1}{\\sqrt{3}}$ of the original $\\Delta$–$\\Delta$ rating: $$\\frac{S_{V\\text{–}V}}{S_{\\Delta\\text{–}\\Delta}} = \\frac{\\sqrt{3} V_L I_{\\text{rated}}}{3 V_L I_{\\text{rated}}} = \\frac{1}{\\sqrt{3}} \\approx 0.5774 = 57.7\\%$$",
      "calculatorTip": "Never mix up the two $V$–$V$ percentages: **$57.7\\%$** = vs original 3-unit $\\Delta$–$\\Delta$ bank; **$86.6\\%$** = utilization factor of the 2 remaining units.",
      "trap": "Choice B ($66.7\\% = 2/3$) ignores the $30^\\circ$ internal phase shift in open delta; Choice D ($86.6\\%$) answers the wrong ratio (capacity vs sum of the 2 units' ratings).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-057",
      "number": 57,
      "subtopic": "Communications",
      "category": "Concept/Twist",
      "twistType": "Cellular Frequency Band",
      "sourceTag": "AUGUST-18-19-2025-1.pdf — Pages 16–17",
      "prompt": "Cellular mobile telephones classically operate in which radio-frequency band?",
      "choices": [
        "EHF",
        "VHF",
        "UHF",
        "SHF"
      ],
      "answerIndex": 2,
      "solution": "Traditional cellular telephone bands ($700\\text{ MHz}$, $850\\text{ MHz}$, $900\\text{ MHz}$, $1{,}800\\text{ MHz}$, $1{,}900\\text{ MHz}$, and $2{,}100\\text{ MHz}$) lie squarely inside the **UHF (Ultra High Frequency)** band ($300\\text{ MHz}$ to $3\\text{ GHz}$).",
      "calculatorTip": "RF band ladder: VHF $= 30\\text{–}300\\text{ MHz}$ (FM radio/TV), **UHF $= 300\\text{ MHz–}3\\text{ GHz}$ (cellular, Wi-Fi 2.4 GHz, GPS)**, SHF $= 3\\text{–}30\\text{ GHz}$ (satellites/radar).",
      "trap": "Although 5G millimeter-wave extends higher, classic PRC/REE board exams always key cellular mobile phones as **UHF**.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "August 2025 Board"
      ]
    },
    {
      "id": "tg2526-058",
      "number": 58,
      "subtopic": "Multivariable Calculus",
      "category": "Computation",
      "twistType": "Mixed Second Partial Derivative",
      "sourceTag": "REELE 2026 QS.docx — Math #1 (Recall Distractors Added)",
      "prompt": "Find the mixed second partial derivative $\\dfrac{\\partial^2 f}{\\partial x\\,\\partial y}$ of $f(x, y) = e^{2x}\\sin y$.",
      "choices": [
        "$4e^{2x}\\sin y$",
        "$e^{2x}\\cos y$",
        "$2e^{2x}\\cos y$",
        "$-2e^{2x}\\sin y$"
      ],
      "answerIndex": 2,
      "solution": "Differentiate with respect to one variable at a time while holding the other constant. First take $\\frac{\\partial f}{\\partial y}$ (holding $e^{2x}$ constant): $$\\frac{\\partial f}{\\partial y} = e^{2x}\\cos y$$ Next differentiate with respect to $x$ (holding $\\cos y$ constant): $$\\frac{\\partial^2 f}{\\partial x\\,\\partial y} = 2e^{2x}\\cos y$$ By Clairaut's theorem, differentiating in the reverse order gives the exact same result.",
      "calculatorTip": "Separate factors: $(\\frac{d}{dx} e^{2x}) \\cdot (\\frac{d}{dy}\\sin y) = (2e^{2x})(\\cos y) = 2e^{2x}\\cos y$.",
      "trap": "Choice A ($4e^{2x}\\sin y$) is $f_{xx}$ instead of the mixed derivative $f_{xy}$; Choice B forgets the chain-rule factor of $2$ from $e^{2x}$.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-059",
      "number": 59,
      "subtopic": "Plane Geometry",
      "category": "Computation",
      "twistType": "Intersecting Chords Theorem",
      "sourceTag": "REELE 2026 QS.docx — Math #4 (Recall Distractors Added)",
      "prompt": "Chord $AB$ intersects chord $CD$ inside a circle at point $E$. If $AE = 8$, $EB = x$, $CE = 4$, and $ED = 6$, find $x$.",
      "choices": [
        "$2$",
        "$3$",
        "$4$",
        "$12$"
      ],
      "answerIndex": 1,
      "solution": "By the **Intersecting Chords Theorem** (power of an interior point), the products of the segments of each chord are equal: $$AE \\cdot EB = CE \\cdot ED \\implies 8x = 4 \\times 6 = 24 \\implies x = 3$$",
      "calculatorTip": "Multiply the two known segments on the complete chord and divide by the known part of the other: `4 * 6 / 8 = 3`.",
      "trap": "Adding segments ($8 + x = 4 + 6 \\implies x = 2$, Choice A) instead of multiplying them is the classic geometry trap.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-060",
      "number": 60,
      "subtopic": "Laplace Transforms",
      "category": "Concept/Twist",
      "twistType": "Derivative of a Laplace Transform",
      "sourceTag": "REELE 2026 QS.docx — Math #5 (Recall Distractors Added)",
      "prompt": "If $F(s) = \\mathcal{L}\\{f(t)\\}$ is the Laplace transform of $f(t)$, what is the first derivative $F'(s) = \\dfrac{d}{ds}F(s)$?",
      "choices": [
        "$\\mathcal{L}\\{-t\\,f(t)\\}$",
        "$\\mathcal{L}\\{t\\,f(t)\\}$",
        "$s F(s) - f(0)$",
        "$\\mathcal{L}\\{f'(t)\\}$"
      ],
      "answerIndex": 0,
      "solution": "Differentiating inside the Laplace integral $\\int_0^\\infty e^{-st}f(t)\\,dt$ with respect to $s$ brings down a factor of $-t$: $$F'(s) = \\frac{d}{ds}\\int_0^\\infty e^{-st}f(t)\\,dt = \\int_0^\\infty (-t)\\,e^{-st}f(t)\\,dt = \\mathcal{L}\\{-t\\,f(t)\\}$$ Equivalently, multiplying by $t$ in the time domain corresponds to $-\\frac{d}{ds}$ in the $s$-domain.",
      "calculatorTip": "Remember the minus sign: **$\\mathcal{L}\\{t^n f(t)\\} = (-1)^n F^{(n)}(s)$**, so for $n = 1$, $F'(s) = \\mathcal{L}\\{-t\\,f(t)\\}$.",
      "trap": "Choice C ($sF(s) - f(0)$) is the transform of the **time derivative** $f'(t)$, NOT the **$s$-domain derivative** $F'(s)$!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-061",
      "number": 61,
      "subtopic": "Algebra",
      "category": "Computation",
      "twistType": "Absolute Value Inequality",
      "sourceTag": "REELE 2026 QS.docx — Math #6 (Recall Distractors Added)",
      "prompt": "Given the inequality $|x - 3| > 12$, what is the solution set for $x > 0$?",
      "choices": [
        "$x > 9$",
        "$x > 15$",
        "$0 < x < 15$",
        "$x > 12$"
      ],
      "answerIndex": 1,
      "solution": "An absolute-value inequality $|u| > a$ splits into two rays: $u > a$ or $u < -a$. Here: $$x - 3 > 12 \\implies x > 15 \\qquad \\text{or} \\qquad x - 3 < -12 \\implies x < -9$$ Since the problem restricts to $x > 0$, only the branch **$x > 15$** remains.",
      "calculatorTip": "Plug in $x = 16$: $|16 - 3| = 13 > 12$ (true), whereas $x = 14$ gives $|14 - 3| = 11 \\not> 12$.",
      "trap": "Subtracting $3$ from $12$ to get $x > 9$ (Choice A) moves $-3$ to the right side with the wrong sign!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-062",
      "number": 62,
      "subtopic": "Vector Calculus",
      "category": "Computation",
      "twistType": "Gradient Vector at a Point",
      "sourceTag": "REELE 2026 QS.docx — Math #7 (Recall Distractors Added)",
      "prompt": "Find the gradient vector $\\nabla \\Phi$ of the scalar field $\\Phi(x, y, z) = x^3 + yz$ evaluated at the point $P(1, 1, 1)$.",
      "choices": [
        "$3\\mathbf{i} + 2\\mathbf{j} + 2\\mathbf{k}$",
        "$6\\mathbf{i} + \\mathbf{j} + \\mathbf{k}$",
        "$3\\mathbf{i} + \\mathbf{j} + \\mathbf{k}$",
        "$\\mathbf{i} + \\mathbf{j} + \\mathbf{k}$"
      ],
      "answerIndex": 2,
      "solution": "Compute the three partial derivatives to form $\\nabla \\Phi = \\frac{\\partial \\Phi}{\\partial x}\\mathbf{i} + \\frac{\\partial \\Phi}{\\partial y}\\mathbf{j} + \\frac{\\partial \\Phi}{\\partial z}\\mathbf{k}$: $$\\frac{\\partial \\Phi}{\\partial x} = 3x^2, \\qquad \\frac{\\partial \\Phi}{\\partial y} = z, \\qquad \\frac{\\partial \\Phi}{\\partial z} = y$$ Substituting $(x, y, z) = (1, 1, 1)$ gives: $$\\nabla \\Phi(1, 1, 1) = 3(1)^2\\mathbf{i} + 1\\mathbf{j} + 1\\mathbf{k} = 3\\mathbf{i} + \\mathbf{j} + \\mathbf{k}$$",
      "calculatorTip": "Differentiate term by term for each coordinate: `x^3 -> 3x^2 = 3`, `yz -> z = 1`, `yz -> y = 1`.",
      "trap": "Remember the gradient of a scalar field is a **vector** pointing in the direction of steepest increase—don't add its components into a scalar!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-063",
      "number": 63,
      "subtopic": "Plane Geometry",
      "category": "Computation",
      "twistType": "Segment Addition Postulate",
      "sourceTag": "REELE 2026 QS.docx — Math #8 (Recall Distractors Added)",
      "prompt": "Point $M$ lies on line segment $ST$. If $ST = 45\\text{ units}$, $SM = 3x - 5$, and $MT = x + 10$, find the value of $x$.",
      "choices": [
        "$8$",
        "$10$",
        "$12.5$",
        "$15$"
      ],
      "answerIndex": 1,
      "solution": "By the Segment Addition Postulate, $SM + MT = ST$: $$(3x - 5) + (x + 10) = 45 \\implies 4x + 5 = 45 \\implies 4x = 40 \\implies x = 10$$ Check: $SM = 25$ and $MT = 20$, and $25 + 20 = 45$.",
      "calculatorTip": "Solve `(3X-5)+(X+10)=45` -> `X = 10`.",
      "trap": "Setting $SM = MT$ ($3x - 5 = x + 10 \\implies x = 7.5$) wrongly assumes $M$ is the **midpoint** when the problem never says it is!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-064",
      "number": 64,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Regression Residual Definition",
      "sourceTag": "REELE 2026 QS.docx — Math #10 (Recall Distractors Added)",
      "prompt": "In regression analysis, what is the difference between an **observed data value** ($y_i$) and its **predicted (approximate) value** ($\\hat{y}_i$) from the regression model called?",
      "choices": [
        "Residual",
        "Correlation coefficient",
        "Leverage",
        "Standard score ($z$-score)"
      ],
      "answerIndex": 0,
      "solution": "The vertical discrepancy $e_i = y_i - \\hat{y}_i$ between the actual observed response $y_i$ and the model's predicted value $\\hat{y}_i$ is called the **residual** (or sample error). Ordinary least-squares regression chooses the line that minimizes the sum of squared residuals ($\\text{SSE} = \\sum e_i^2$).",
      "calculatorTip": "Think: **Residual = Observed minus Predicted** ($e_i = y_i - \\hat{y}_i$); literally 'what is left over'.",
      "trap": "Don't confuse the **residual** ($y_i - \\hat{y}_i$) with the **coefficient of determination** $R^2 = 1 - \\text{SSE}/\\text{SST}$, which summarizes overall fit across all points.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-065",
      "number": 65,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Secant vs Newton-Raphson",
      "sourceTag": "REELE 2026 QS.docx — Math #11 (Recall Distractors Added)",
      "prompt": "What is the main practical advantage of the **Secant Method** over the **Newton–Raphson Method**?",
      "choices": [
        "It requires only a single initial guess $x_0$",
        "It does not require computing or evaluating the analytical derivative $f'(x)$",
        "It always converges quadratically faster than Newton–Raphson",
        "It guarantees convergence on every continuous function without diverging"
      ],
      "answerIndex": 1,
      "solution": "The **Secant Method** replaces the analytical derivative $f'(x_n)$ in Newton–Raphson with a finite-difference slope through the two most recent points, $\\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$. That eliminates the need to derive or evaluate $f'(x)$—huge when $f(x)$ is messy or comes from a simulation!",
      "calculatorTip": "Compare: **Newton–Raphson** needs $1$ guess + $f'(x)$ (order $2$); **Secant** needs $2$ guesses + NO derivative (order $1.618$).",
      "trap": "Choice C is false (Secant converges at golden-ratio order $1.618 < 2$), Choice D is false (both are open methods that can diverge), and Choice A describes Newton–Raphson, not Secant.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-066",
      "number": 66,
      "subtopic": "Laplace Transforms",
      "category": "Computation",
      "twistType": "Second-Order IVP via Laplace",
      "sourceTag": "REELE 2026 QS.docx — Math #12 (Recall Distractors Added)",
      "prompt": "Solve the initial-value problem using Laplace transforms: $$y'' + 4y = 0, \\qquad y(0) = 2,\\quad y'(0) = 0$$",
      "choices": [
        "$y(t) = 2\\cos(2t)$",
        "$y(t) = 2\\sin(2t)$",
        "$y(t) = 2\\cos(4t)$",
        "$y(t) = 2e^{-2t}$"
      ],
      "answerIndex": 0,
      "solution": "Take the Laplace transform of both sides using $\\mathcal{L}\\{y''\\} = s^2 Y(s) - s y(0) - y'(0)$: $$\\left[s^2 Y(s) - 2s - 0\\right] + 4Y(s) = 0 \\implies (s^2 + 4)Y(s) = 2s$$ Divide by $s^2 + 4 = s^2 + 2^2$: $$Y(s) = 2\\cdot\\frac{s}{s^2 + 2^2}$$ Taking the inverse Laplace transform immediately yields **$y(t) = 2\\cos(2t)$**.",
      "calculatorTip": "Quick check without Laplace: test $y(0) = 2$ (eliminates B), $y'(0) = 0$ (eliminates D), and $y'' = -4y$ (eliminates C since $\\frac{d^2}{dt^2}\\cos(4t) = -16\\cos(4t)$)!",
      "trap": "Using $\\omega = 4$ instead of $\\omega = \\sqrt{4} = 2$ lands on Choice C ($2\\cos 4t$); always take the square root of the $y$ coefficient!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-067",
      "number": 67,
      "subtopic": "Numerical Methods",
      "category": "Computation",
      "twistType": "Bisection Iteration Count",
      "sourceTag": "REELE 2026 QS.docx — Math #13",
      "prompt": "What is the **minimum number of iterations** required for the **Bisection Method** to guarantee an error tolerance of $10^{-3}$ on the interval $[1, 2]$?",
      "choices": [
        "$9$",
        "$10$",
        "$11$",
        "$12$"
      ],
      "answerIndex": 1,
      "solution": "After $n$ bisections of an interval $[a, b]$, the maximum error bound is $\\frac{b - a}{2^n}$. Require this to be at most $10^{-3}$ for $[1, 2]$ ($b - a = 1$): $$\\frac{1}{2^n} \\le 10^{-3} \\implies 2^n \\ge 1{,}000$$ Taking base-2 logarithms: $$n \\ge \\log_2(1{,}000) = \\frac{\\ln 1{,}000}{\\ln 2} \\approx 9.966$$ Because $n$ must be a whole number of iterations, round **up** to **$n = 10$** ($2^{10} = 1{,}024 \\ge 1{,}000$).",
      "calculatorTip": "Press `ln((2-1)/10^-3) / ln(2) = 9.966` -> always round **UP** to `10`!",
      "trap": "Rounding down to $9$ (Choice A) leaves error $1/512 \\approx 0.00195$, which still exceeds $0.001$!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-068",
      "number": 68,
      "subtopic": "Infinite Series",
      "category": "Computation",
      "twistType": "Radius of Convergence",
      "sourceTag": "REELE 2026 QS.docx — Math #14 (Verified via Embedded Equation Image)",
      "prompt": "What is the **radius of convergence** $R$ of the power series $$\\sum_{n=1}^{\\infty} \\frac{x^n}{n\\,4^n}$$",
      "choices": [
        "$\\dfrac{1}{4}$",
        "$4$",
        "$\\dfrac{1}{2}$",
        "$2$"
      ],
      "answerIndex": 1,
      "solution": "Apply the Ratio Test to the general term $a_n = \\frac{x^n}{n 4^n}$: $$\\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n \\to \\infty} \\left|\\frac{x^{n+1}}{(n+1)4^{n+1}} \\cdot \\frac{n 4^n}{x^n}\\right| = \\lim_{n \\to \\infty} \\frac{n}{n+1}\\cdot\\frac{|x|}{4} = \\frac{|x|}{4}$$ For convergence, $\\frac{|x|}{4} < 1 \\implies |x| < 4$, so the radius of convergence is **$R = 4$**.",
      "calculatorTip": "Shortcut: $\\frac{x^n}{4^n} = \\left(\\frac{x}{4}\\right)^n$ converges when $|x/4| < 1 \\implies R = 4$ (the polynomial factor $1/n$ never changes $R$, only the endpoints).",
      "trap": "Flipping the Ratio Test result gives $1/4$ (Choice A)—remember the series converges when $|x|/4 < 1$, NOT $|x| < 1/4$!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-069",
      "number": 69,
      "subtopic": "Advanced Engineering Math",
      "category": "Computation",
      "twistType": "Gamma Function Half-Integer",
      "sourceTag": "REELE 2026 QS.docx — Math #15 & Actual Ques -- April 2026.docx",
      "prompt": "Evaluate $\\Gamma\\!\\left(\\dfrac{5}{2}\\right)$ given that $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}$.",
      "choices": [
        "$\\dfrac{3\\sqrt{\\pi}}{4}$",
        "$\\dfrac{15\\sqrt{\\pi}}{8}$",
        "$\\dfrac{\\sqrt{\\pi}}{2}$",
        "$\\dfrac{5\\sqrt{\\pi}}{2}$"
      ],
      "answerIndex": 0,
      "solution": "Use the fundamental Gamma recurrence $\\Gamma(n + 1) = n\\,\\Gamma(n)$ step by step: $$\\Gamma\\!\\left(\\frac{5}{2}\\right) = \\frac{3}{2}\\,\\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{3}{2}\\cdot\\frac{1}{2}\\,\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\frac{3}{4}\\sqrt{\\pi}$$",
      "calculatorTip": "Step down by $1$ each time until reaching $\\frac{1}{2}$: $\\frac{5}{2} \\to \\frac{3}{2} \\times \\frac{1}{2} \\times \\sqrt{\\pi} = \\frac{3\\sqrt{\\pi}}{4}$.",
      "trap": "Board-exam note: examinees reported a typo on the April 2026 sheet omitting the square-root sign on $\\pi$ in the given; mathematically $\\Gamma(1/2) = \\sqrt{\\pi}$ and $\\Gamma(5/2) = \\frac{3\\sqrt{\\pi}}{4}$. (Choice B is $\\Gamma(7/2)$; Choice C is $\\Gamma(3/2)$.)",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-070",
      "number": 70,
      "subtopic": "Plane Geometry",
      "category": "Computation",
      "twistType": "Area of a Circular Sector",
      "sourceTag": "REELE 2026 QS.docx — Math #17 (Recall Distractors Added)",
      "prompt": "Find the area of a sector of a circle having a radius of $10\\text{ cm}$ and a central angle of $15^\\circ$.",
      "choices": [
        "$750\\text{ cm}^2$",
        "$6.54\\text{ cm}^2$",
        "$13.09\\text{ cm}^2$",
        "$26.18\\text{ cm}^2$"
      ],
      "answerIndex": 2,
      "solution": "Take the fraction $\\frac{15^\\circ}{360^\\circ}$ of the full circle's area $\\pi r^2$ (or use $A = \\frac{1}{2}r^2\\theta_{\\text{rad}}$): $$A = \\frac{15^\\circ}{360^\\circ}\\pi(10)^2 = \\frac{100\\pi}{24} = \\frac{25\\pi}{6} \\approx 13.09\\text{ cm}^2$$",
      "calculatorTip": "Press `(15/360) * pi * 10^2 = 13.09`.",
      "trap": "Plugging $15^\\circ$ straight into $\\frac{1}{2}r^2\\theta$ without converting degrees to radians explodes to $750$ (Choice A)! Choice D ($26.18$) forgets the $\\frac{1}{2}$ factor.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-071",
      "number": 71,
      "subtopic": "Numerical Methods",
      "category": "Computation",
      "twistType": "Lagrange Linear Interpolation",
      "sourceTag": "REELE 2026 QS.docx — Math #18 (Recall Distractors Added)",
      "prompt": "Given the two data points $f(2) = 1$ and $f(3) = 2$, use **Lagrange interpolation** to estimate $f(2.5)$.",
      "choices": [
        "$1.25$",
        "$1.50$",
        "$1.75$",
        "$2.00$"
      ],
      "answerIndex": 1,
      "solution": "With two points $(x_0, y_0) = (2, 1)$ and $(x_1, y_1) = (3, 2)$, the first-order Lagrange polynomial is: $$P_1(x) = y_0\\frac{x - x_1}{x_0 - x_1} + y_1\\frac{x - x_0}{x_1 - x_0}$$ Evaluate at $x = 2.5$: $$P_1(2.5) = 1\\cdot\\frac{2.5 - 3}{2 - 3} + 2\\cdot\\frac{2.5 - 2}{3 - 2} = 1(0.5) + 2(0.5) = 1.50$$",
      "calculatorTip": "With 2 points, Lagrange interpolation is simply a straight line—midpoint $x = 2.5$ lands at the average $(1 + 2)/2 = 1.50$.",
      "trap": "Mixing up numerator $(x - x_1)$ with $(x - x_0)$ swaps the weights on unequal intervals—always verify that $L_0(x_0) = 1$ and $L_0(x_1) = 0$.",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-072",
      "number": 72,
      "subtopic": "Numerical Methods",
      "category": "Concept/Twist",
      "twistType": "Midpoint vs Trapezoidal Error",
      "sourceTag": "REELE 2026 QS.docx — Math #19 (Recall Distractors Added)",
      "prompt": "How does the truncation error of the **Midpoint Rule** compare to the truncation error of the **Trapezoidal Rule** for the same step size $h$ on a smooth function $f(x)$?",
      "choices": [
        "Both rules have identical truncation error formulas and identical signs",
        "The Trapezoidal Rule is $O(h^4)$ while the Midpoint Rule is only $O(h)$",
        "The Midpoint Rule error is twice the magnitude of the Trapezoidal Rule error",
        "The Midpoint Rule error is about half the magnitude (and opposite in sign) of the Trapezoidal Rule error"
      ],
      "answerIndex": 3,
      "solution": "Compare the composite error formulas over $[a, b]$ with step size $h$: $$E_{\\text{Trap}} = -\\frac{(b - a)}{12}h^2 f''(\\xi), \\qquad E_{\\text{Mid}} = +\\frac{(b - a)}{24}h^2 f''(\\eta)$$ Both methods are second-order accurate ($O(h^2)$), **but the Midpoint Rule's error constant ($1/24$) is half as large as the Trapezoidal Rule's ($1/12$) and carries the opposite sign** (which is why $\\frac{2\\text{Mid} + \\text{Trap}}{3}$ cancels the $h^2$ error and produces Simpson's Rule!).",
      "calculatorTip": "Remember the denominators: **Midpoint $= 1/24$** (more accurate!), **Trapezoidal $= -1/12$** (twice as big, opposite sign).",
      "trap": "Intuition tricks many students into thinking slanting trapezoids beat flat midpoint rectangles—actually, the midpoint rectangle cancels first-order slope errors and cuts the curvature error in half!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-073",
      "number": 73,
      "subtopic": "Probability & Statistics",
      "category": "Computation",
      "twistType": "Geometric Distribution Inspection",
      "sourceTag": "REELE 2026 QS.docx — Math #21 (Recall Distractors Added)",
      "prompt": "A quality-control inspector examines machines one by one independently. The probability that any given machine is defective is $0.1$. What is the probability that the **first defective machine** is found on the **3rd inspection**?",
      "choices": [
        "$0.001$",
        "$0.243$",
        "$0.081$",
        "$0.300$"
      ],
      "answerIndex": 2,
      "solution": "For the first defective machine to appear on the 3rd inspection, the first two inspections must be non-defective ($q = 1 - 0.1 = 0.9$ each) and the 3rd must be defective ($p = 0.1$). By the Geometric distribution: $$P(X = 3) = q^2 p = (0.9)^2(0.1) = 0.81 \\times 0.1 = 0.081$$",
      "calculatorTip": "Press `0.9^2 * 0.1 = 0.081`.",
      "trap": "Choice B ($0.243 = 3 \\times 0.9^2 \\times 0.1$) is the **Binomial** probability of getting 1 defect in **any** of 3 positions—here order is fixed (Good, Good, Defective), so do NOT multiply by $\\binom{3}{1}$!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-074",
      "number": 74,
      "subtopic": "Probability & Statistics",
      "category": "Computation",
      "twistType": "Poisson At-Least-Two",
      "sourceTag": "REELE 2026 QS.docx — Math #23 (Recall Distractors Added)",
      "prompt": "The average number of defective items produced by a machine is $2.5$ per day. Using the **Poisson distribution**, what is the probability that **at least 2** defective items will be produced on a given day?",
      "choices": [
        "$0.7127$",
        "$0.5438$",
        "$0.2565$",
        "$0.2873$"
      ],
      "answerIndex": 0,
      "solution": "Use the complement rule so you only sum $k = 0$ and $k = 1$ with $\\lambda = 2.5$: $$P(X \\ge 2) = 1 - \\left[P(X = 0) + P(X = 1)\\right] = 1 - e^{-2.5}\\left(\\frac{2.5^0}{0!} + \\frac{2.5^1}{1!}\\right)$$ $$P(X \\ge 2) = 1 - 3.5 e^{-2.5} = 1 - 0.2873 = 0.7127$$",
      "calculatorTip": "Press `1 - e^(-2.5)*(1 + 2.5) = 0.7127`.",
      "trap": "Choice D ($0.2873$) is $P(X \\le 1)$ (forgot to subtract from $1$), and Choice C ($0.2565$) is $P(X = 2)$ ('exactly 2', not 'at least 2')!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-075",
      "number": 75,
      "subtopic": "Trigonometry",
      "category": "Computation",
      "twistType": "Earth Surface Arc Length",
      "sourceTag": "REELE 2026 QS.docx — Math #24 (Recall Distractors Added)",
      "prompt": "Assuming the Earth is a sphere of radius $6{,}400\\text{ km}$, find the distance traveled by an airplane flying along a $3^\\circ$ great-circle arc on the Earth's surface.",
      "choices": [
        "$167.55\\text{ km}$",
        "$335.10\\text{ km}$",
        "$19{,}200\\text{ km}$",
        "$670.21\\text{ km}$"
      ],
      "answerIndex": 1,
      "solution": "Use the arc-length formula $s = R\\theta$ with $\\theta$ converted into **radians**: $$s = 6{,}400 \\times \\left(3^\\circ \\times \\frac{\\pi}{180^\\circ}\\right) = \\frac{6{,}400\\pi}{60} = 335.10\\text{ km}$$",
      "calculatorTip": "Press `6400 * 3 * pi / 180 = 335.10 km`.",
      "trap": "Forgetting to convert $3^\\circ$ to radians gives $6{,}400 \\times 3 = 19{,}200\\text{ km}$ (Choice C)—nearly halfway around the planet!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-076",
      "number": 76,
      "subtopic": "Differential Equations",
      "category": "Computation",
      "twistType": "Newton's Law of Cooling Constant",
      "sourceTag": "REELE 2026 QS.docx — Math #26 (Source Recall Erratum Caught!)",
      "prompt": "A body at an initial temperature of $80^\\circ\\text{C}$ is placed in a room held at a constant ambient temperature of $30^\\circ\\text{C}$. After $10\\text{ minutes}$, the body cools to $60^\\circ\\text{C}$. Using $T(t) = (T_0 - T_s)e^{-kt} + T_s$, what is the exact cooling constant $k$?",
      "choices": [
        "$\\dfrac{1}{10}\\ln\\!\\left(\\dfrac{4}{3}\\right)$",
        "$\\dfrac{1}{10}\\ln(2)$",
        "$\\dfrac{1}{10}\\ln\\!\\left(\\dfrac{5}{3}\\right)$",
        "$\\dfrac{1}{10}\\ln(1.5)$"
      ],
      "answerIndex": 2,
      "solution": "Plug $T_0 = 80^\\circ\\text{C}$, $T_s = 30^\\circ\\text{C}$, $t = 10\\text{ min}$, and $T(10) = 60^\\circ\\text{C}$ into Newton's Law of Cooling: $$60 = (80 - 30)e^{-10k} + 30 \\implies 30 = 50 e^{-10k} \\implies e^{-10k} = \\frac{3}{5}$$ Invert both sides ($e^{10k} = \\frac{5}{3}$) and take the natural log: $$k = \\frac{1}{10}\\ln\\!\\left(\\frac{5}{3}\\right) \\approx 0.0511\\text{ min}^{-1}$$",
      "calculatorTip": "Remember: $k = \\frac{1}{t}\\ln\\!\\left(\\frac{T_0 - T_s}{T(t) - T_s}\\right) = \\frac{1}{10}\\ln\\!\\left(\\frac{50}{30}\\right) = \\frac{1}{10}\\ln(5/3)$.",
      "trap": "Source Erratum Flag: the raw Telegram recall file (`REELE 2026 QS.docx`) listed `1/10 ln(1.5)` (Choice D), which is actually the answer when ambient room temperature is $T_s = 20^\\circ\\text{C}$ ($\\frac{80-20}{60-20} = \\frac{60}{40} = 1.5$). For the stated $T_s = 30^\\circ\\text{C}$, Python confirms the exact answer is $\\frac{1}{10}\\ln(5/3)$!",
      "path": [
        "Mathematics",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-077",
      "number": 77,
      "subtopic": "Engineering Mechanics",
      "category": "Computation",
      "twistType": "Free-Fall Impact Speed",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "An object is dropped from rest from the top of the Leaning Tower of Pisa, which is $55\\text{ m}$ high. Neglecting air resistance, what is the speed of the object the instant before it strikes the ground?",
      "choices": [
        "$16.42\\text{ m/s}$",
        "$46.46\\text{ m/s}$",
        "$23.23\\text{ m/s}$",
        "$32.85\\text{ m/s}$"
      ],
      "answerIndex": 3,
      "solution": "Apply the timeless kinematics equation $v^2 = v_0^2 + 2gh$ with $v_0 = 0$, $g = 9.81\\text{ m/s}^2$, and $h = 55\\text{ m}$: $$v = \\sqrt{2(9.81)(55)} = \\sqrt{1{,}079.1} = 32.85\\text{ m/s}$$",
      "calculatorTip": "Press `sqrt(2 * 9.81 * 55) = 32.85 m/s`.",
      "trap": "Forgetting the factor of $2$ inside $\\sqrt{2gh}$ gives $\\sqrt{9.81 \\times 55} = 23.23\\text{ m/s}$ (Choice C)!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-078",
      "number": 78,
      "subtopic": "Engineering Mechanics",
      "category": "Computation",
      "twistType": "Jaguar Skid-Mark Initial Speed",
      "sourceTag": "REELE 2026 QS.docx & Actual Ques -- April 2026.docx — ESAS",
      "prompt": "A Jaguar left skid marks measuring $290\\text{ m}$ in length while braking to a complete stop at a constant deceleration of $-3.90\\text{ m/s}^2$. Determine the speed of the Jaguar right before it began to skid.",
      "choices": [
        "$52.40\\text{ m/s}$",
        "$47.56\\text{ m/s}$",
        "$23.78\\text{ m/s}$",
        "$33.63\\text{ m/s}$"
      ],
      "answerIndex": 1,
      "solution": "Use $v_f^2 = v_0^2 + 2as$ with final speed $v_f = 0$, $a = -3.90\\text{ m/s}^2$, and $s = 290\\text{ m}$: $$0 = v_0^2 + 2(-3.90)(290) \\implies v_0 = \\sqrt{2(3.90)(290)} = \\sqrt{2{,}262} = 47.56\\text{ m/s}$$",
      "calculatorTip": "Press `sqrt(2 * 3.90 * 290) = 47.56 m/s`.",
      "trap": "Omitting the $2$ gives $33.63\\text{ m/s}$ (Choice D); this exact Physics Classroom problem is a classic repeat confirmed in both April 2026 Telegram files!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-079",
      "number": 79,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "Volatile vs Non-Volatile Memory",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "Which of the following is **NOT** an example of **non-volatile memory** in a computer system?",
      "choices": [
        "ROM (Read-Only Memory)",
        "Flash memory (SSD / USB drive)",
        "EEPROM",
        "RAM (Random Access Memory)"
      ],
      "answerIndex": 3,
      "solution": "**Non-volatile memory** keeps its stored data even after power is turned off (ROM, Flash/SSD, EEPROM, hard disks). **RAM** (both DRAM and SRAM) is **volatile**—its contents vanish as soon as electrical power is removed.",
      "calculatorTip": "Memory hook: **RAM = volatile (loses data on power-off)**; **ROM / Flash / SSD / EEPROM = non-volatile**.",
      "trap": "Read the double-negative wording carefully: '**NOT** non-volatile' simply means '**volatile**' $\\to$ **RAM**!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-080",
      "number": 80,
      "subtopic": "Materials Science",
      "category": "Concept/Twist",
      "twistType": "Atomic Bonding in Brass",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "What primary type of interatomic bonding is expected in **brass** (an alloy of copper and zinc)?",
      "choices": [
        "Van der Waals bonding",
        "Ionic bonding",
        "Covalent bonding",
        "Metallic bonding"
      ],
      "answerIndex": 3,
      "solution": "Both copper ($\\text{Cu}$) and zinc ($\\text{Zn}$) are metals with loosely bound valence electrons. When alloyed into **brass**, their positive ion cores share a delocalized 'sea of electrons'—classic **metallic bonding**, which gives brass high electrical/thermal conductivity and ductility.",
      "calculatorTip": "Metal + Metal = **Metallic**; Metal + Nonmetal = **Ionic**; Nonmetal + Nonmetal = **Covalent**.",
      "trap": "Even though brass is a two-element compound/alloy, both elements are metals, so it is **metallic** (never ionic!).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-081",
      "number": 81,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Computation",
      "twistType": "Decimal to Binary Conversion",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "What is the binary (base-2) equivalent of the decimal integer $118_{10}$?",
      "choices": [
        "$1101110_2$",
        "$1111010_2$",
        "$1110110_2$",
        "$1110100_2$"
      ],
      "answerIndex": 2,
      "solution": "Break $118$ into powers of $2$ (or repeatedly divide by $2$ and read remainders from bottom to top): $$118 = 64 + 32 + 16 + 0(8) + 4 + 2 + 0(1) = 1110110_2$$ Quick check: $64 + 32 + 16 + 4 + 2 = 118$.",
      "calculatorTip": "Use calculator `BASE-N` mode: enter `118` in `DEC`, press `BIN` -> `1110110`.",
      "trap": "Since $118$ is even, the last bit must be `0`, and $127 - 118 = 9 = 8 + 1$ tells you bits $2^3$ and $2^0$ are the only zeros in a 7-bit number!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-082",
      "number": 82,
      "subtopic": "Engineering Economy",
      "category": "Concept/Twist",
      "twistType": "Payback Period Definition",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "What is the length of time (usually in years) required for the **cumulative net annual profit** to equal the **initial investment** called?",
      "choices": [
        "Capital recovery period",
        "Economic life",
        "Depreciation life",
        "Payback period"
      ],
      "answerIndex": 3,
      "solution": "The **payback period** (or payout period) is the simple breakeven duration $\\text{Initial Cost} / \\text{Annual Net Savings}$ needed to recover the initial capital outlay from cumulative net cash inflows.",
      "calculatorTip": "Memory hook: **How long until it pays itself back? $\\to$ Payback period**.",
      "trap": "Don't confuse payback period with **economic life** (the lifespan minimizing equivalent uniform annual cost).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-083",
      "number": 83,
      "subtopic": "Engineering Economy",
      "category": "Computation",
      "twistType": "Monthly Sinking Fund Deposit",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "The president of an engineering firm plans to give each of his $50$ employees a year-end holiday bonus of ₱10,000. How much must be invested **at the end of each month** for $1$ year at $12\\%$ nominal interest compounded monthly to accumulate the exact bonus fund?",
      "choices": [
        "₱39,424.39",
        "₱41,666.67",
        "₱44,424.39",
        "₱37,083.33"
      ],
      "answerIndex": 0,
      "solution": "The future target sum is $F = 50 \\times 10{,}000 = 500{,}000\\text{ PHP}$. With $n = 12$ monthly deposits and monthly interest rate $i = \\frac{12\\%}{12} = 1\\% = 0.01$, apply the sinking-fund factor $(A/F, i, n)$: $$A = F\\left[\\frac{i}{(1 + i)^n - 1}\\right] = 500{,}000\\left[\\frac{0.01}{(1.01)^{12} - 1}\\right] = 39{,}424.39\\text{ PHP}$$",
      "calculatorTip": "Press `500000 * 0.01 / (1.01^12 - 1) = 39424.39`.",
      "trap": "Choice B (₱41,666.67 = $500{,}000/12$) ignores interest earned during the year; Choice C (₱44,424.39) mistakenly uses the capital-recovery formula $(A/P)$ instead of the sinking-fund formula $(A/F)$!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-084",
      "number": 84,
      "subtopic": "PEC & Philippine Laws",
      "category": "Concept/Twist",
      "twistType": "REE Board Exam Subject Weight",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "Under **R.A. 7920**, what is the percentage weight of **Mathematics** in the Registered Electrical Engineer (REE) Licensure Examination?",
      "choices": [
        "$45\\%$",
        "$20\\%$",
        "$25\\%$",
        "$30\\%$"
      ],
      "answerIndex": 2,
      "solution": "Under Section 17 of **R.A. 7920** (New Electrical Engineering Law), the three REE licensure exam subjects carry official weights of **Mathematics = $25\\%$**, **Engineering Sciences and Allied Subjects (ESAS) = $30\\%$**, and **Electrical Engineering Professional Subjects = $45\\%$** (total $= 100\\%$).",
      "calculatorTip": "Lock in the REE weight trio: **25% Math — 30% ESAS — 45% EE**.",
      "trap": "The April 2025 exam asked for EE ($45\\%$); April 2026 switched to **Mathematics ($25\\%$)**—always read which subject is named!",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-085",
      "number": 85,
      "subtopic": "Engineering Economy",
      "category": "Computation",
      "twistType": "Equivalent Quarterly Nominal Rate",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "What nominal annual interest rate **compounded quarterly** is equivalent to $15\\%$ compounded annually?",
      "choices": [
        "$15.87\\%$",
        "$14.55\\%$",
        "$13.98\\%$",
        "$14.22\\%$"
      ],
      "answerIndex": 3,
      "solution": "Equate the annual effective growth factors: $$\\left(1 + \\frac{r}{4}\\right)^4 = 1 + 0.15 = 1.15$$ Take the 4th root and solve for the nominal rate $r$: $$1 + \\frac{r}{4} = (1.15)^{1/4} = 1.035558 \\implies r = 4(0.035558) = 0.14223 = 14.22\\%$$",
      "calculatorTip": "Press `4 * (1.15^(1/4) - 1) * 100 = 14.223%`.",
      "trap": "Choice A ($15.87\\%$) goes the **wrong direction**—computing $(1 + 0.15/4)^4 - 1$ as if $15\\%$ were already nominal quarterly! A more-frequently compounded nominal rate must be **smaller** than its effective annual equivalent.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-086",
      "number": 86,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Concept/Twist",
      "twistType": "FORTRAN DO Loop Increment",
      "sourceTag": "REELE 2026 QS.docx — ESAS (Recall Distractors Added)",
      "prompt": "Which of the following **FORTRAN** `DO` statements correctly counts `J` from `1` to `11` in increments of `2`?",
      "choices": [
        "`DO 10 J = 1.11.2`",
        "`DO 10 J = 1, 11, 2`",
        "`DO 10 J = 1, 2, 11`",
        "`DO 10, J = 1, 11, 2`"
      ],
      "answerIndex": 1,
      "solution": "Standard FORTRAN `DO` loop syntax is `DO label var = start, stop, step` with **no comma** right after the statement label and commas separating the three parameters. Thus `DO 10 J = 1, 11, 2` steps `J` through `1, 3, 5, 7, 9, 11`.",
      "calculatorTip": "FORTRAN order: **`start, stop, step`** (unlike MATLAB's `start:step:stop`!).",
      "trap": "Choice C puts step before stop (`1, 2, 11`, which is MATLAB's order, NOT FORTRAN's!), and Choice D slips in an illegal comma after the line label `10`.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-087",
      "number": 87,
      "subtopic": "Engineering Management",
      "category": "Concept/Twist",
      "twistType": "Essential Project Manager Attribute",
      "sourceTag": "REELE 2026 QS.docx & Actual Ques -- April 2026.docx — ESAS",
      "prompt": "What is widely considered the **most essential attribute** of an effective **project manager**?",
      "choices": [
        "Leadership",
        "Charisma",
        "Communication skill",
        "Knowledge"
      ],
      "answerIndex": 0,
      "solution": "In standard Engineering Management / REE board exams, **leadership**—the ability to align, motivate, and guide cross-functional teams toward shared project goals—is keyed as the single most essential attribute of a project manager (encompassing communication and technical judgment).",
      "calculatorTip": "Board-confirmed repeat (appears in both `REELE 2026 QS` and `Actual Ques -- April 2026`): most essential PM attribute = **Leadership**.",
      "trap": "Choice C (Communication skill) is very tempting in general PMI discussions, but standard PRC ESAS management keys specifically answer **Leadership** (Choice A).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-088",
      "number": 88,
      "subtopic": "Fluid Mechanics",
      "category": "Concept/Twist",
      "twistType": "Pascal's Principle",
      "sourceTag": "REELE 2026 QS.docx — ESAS",
      "prompt": "\\\"Pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and to the walls of the containing vessel.\\\" This statement is known as:",
      "choices": [
        "Bernoulli's Principle",
        "Torricelli's Principle",
        "Archimedes' Principle",
        "Pascal's Principle"
      ],
      "answerIndex": 3,
      "solution": "**Pascal's Principle** (or Pascal's Law) states that any external pressure change applied to an enclosed, incompressible fluid at rest is transmitted equally and undiminished in all directions throughout the fluid—the operating principle of hydraulic jacks and brakes ($F_1/A_1 = F_2/A_2$).",
      "calculatorTip": "Fluid-law quartet: **Pascal = enclosed pressure**, **Archimedes = buoyant force**, **Bernoulli = flow energy**, **Torricelli = orifice jet speed $\\sqrt{2gh}$**.",
      "trap": "Don't mix up Pascal's Principle (static enclosed pressure) with Bernoulli's Principle (moving fluid pressure–velocity trade-off).",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-089",
      "number": 89,
      "subtopic": "Computer Fundamentals & MATLAB",
      "category": "Computation",
      "twistType": "Fractional Binary Conversion",
      "sourceTag": "Actual Ques -- April 2026.docx — ESAS (Recall Distractors Added)",
      "prompt": "Convert the binary number $(10111.111)_2$ to its exact decimal equivalent.",
      "choices": [
        "$23.875$",
        "$27.875$",
        "$23.750$",
        "$21.875$"
      ],
      "answerIndex": 0,
      "solution": "Evaluate the integer bits ($16 + 0 + 4 + 2 + 1 = 23$) and fractional bits ($0.5 + 0.25 + 0.125 = 0.875$) separately, then add: $$(10111.111)_2 = 23 + 0.875 = 23.875$$",
      "calculatorTip": "Fast shortcut: `.111` in binary is $7/8 = 0.875$, and `10111` is $16 + 7 = 23$ -> **$23.875$**!",
      "trap": "Reading `10111` as `21` (dropping the $2^1$ bit) picks Choice D ($21.875$); always check place weights right to left: $1, 2, 4, 8, 16$.",
      "path": [
        "ESAS",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-090",
      "number": 90,
      "subtopic": "Electrical Machines & Work",
      "category": "Computation",
      "twistType": "Hoisting Energy in kWh",
      "sourceTag": "REELE 2026 QS.docx — EE (Long-Ton Convention Verified)",
      "prompt": "Find the electrical work (in $\\text{kWh}$) required to lift a $1\\text{-ton}$ load (British long ton $= 2{,}240\\text{ lb}$) vertically to a height of $55\\text{ ft}$ in $10\\text{ s}$ if the motor-gear drive efficiency is $51\\%$.",
      "choices": [
        "$91\\text{ kWh}$",
        "$0.91\\text{ kWh}$",
        "$0.091\\text{ kWh}$",
        "$910\\text{ kWh}$"
      ],
      "answerIndex": 2,
      "solution": "Mechanical output work depends only on weight and vertical lift—the $10\\text{ s}$ time affects **power**, NOT total **work (energy)**: $$W_{\\text{out}} = 2{,}240\\text{ lb} \\times 55\\text{ ft} = 123{,}200\\text{ ft}\\cdot\\text{lb}$$ Convert $\\text{ft}\\cdot\\text{lb}$ to $\\text{kWh}$ using $1\\text{ kWh} = 2{,}655{,}224\\text{ ft}\\cdot\\text{lb}$, and divide by efficiency $\\eta = 0.51$: $$W_{\\text{in}} = \\frac{123{,}200}{2{,}655{,}224 \\times 0.51} = 0.09098\\text{ kWh} \\approx 0.091\\text{ kWh}$$",
      "calculatorTip": "Convert via metric check too: $1\\text{ metric ton} = 1{,}000\\text{ kg}$, $55\\text{ ft} = 16.764\\text{ m}$ -> `(1000*9.81*16.764)/(3.6e6*0.51) = 0.0896 ≈ 0.090 kWh`—order of magnitude unmistakably nails `0.091`!",
      "trap": "The `10 s` time is a classic distractor (you only divide by $10\\text{ s}$ if asked for **kW**!). Note also that a U.S. short ton ($2{,}000\\text{ lb}$) gives $0.081\\text{ kWh}$, whereas the source exam's `0.091 kWh` matches the British long ton ($2{,}240\\text{ lb}$).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-091",
      "number": 91,
      "subtopic": "Power System Protection",
      "category": "Concept/Twist",
      "twistType": "IEEE Device 87",
      "sourceTag": "REELE 2026 QS.docx — EE (Recall Distractors Added)",
      "prompt": "What is the standard **IEEE / ANSI device function number** for a **differential protective relay**?",
      "choices": [
        "$50$",
        "$51$",
        "$67$",
        "$87$"
      ],
      "answerIndex": 3,
      "solution": "**IEEE Device 87** denotes a **differential protective relay** (e.g., `87T` for transformers, `87G` for generators, `87B` for busbars), which compares currents entering and leaving a protected zone and trips immediately if their vector difference exceeds a threshold.",
      "calculatorTip": "High-yield IEEE relay numbers: **27** undervoltage, **50** inst. OC, **51** time OC, **67** directional OC, **87** differential.",
      "trap": "Don't mix up `87` (differential) with `50/51` (overcurrent) or `67` (directional overcurrent).",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-092",
      "number": 92,
      "subtopic": "Distribution Lines",
      "category": "Concept/Twist",
      "twistType": "Wooden Pole Preservative",
      "sourceTag": "REELE 2026 QS.docx — EE",
      "prompt": "Which of the following substances is commonly used to treat and protect wooden utility poles against **termites** and decay?",
      "choices": [
        "Lime water",
        "Creosote oil",
        "Sodium hydroxide",
        "Bleach"
      ],
      "answerIndex": 1,
      "solution": "**Creosote oil** (a heavy coal-tar distillate applied under pressure) deeply penetrates wood fibers, protecting transmission and distribution wooden poles from termite attack, fungi, and moisture rot for decades.",
      "calculatorTip": "Pole preservative keyword: **Creosote oil** (raw docx had minor spelling typo `'Creosite Oil'`).",
      "trap": "Sodium hydroxide (caustic soda) and bleach damage wood cellulose rather than preserving it.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-093",
      "number": 93,
      "subtopic": "Communications",
      "category": "Concept/Twist",
      "twistType": "Half-Duplex Communication",
      "sourceTag": "REELE 2026 QS.docx — EE (Recall Distractors Added)",
      "prompt": "What type of two-way electronic communication allows **only one party to transmit at a time**?",
      "choices": [
        "Simplex",
        "Multiplex",
        "Full duplex",
        "Half duplex"
      ],
      "answerIndex": 3,
      "solution": "In **half-duplex** communication (such as two-way push-to-talk radios / walkie-talkies), both parties can send and receive over the channel, **but only one side can transmit at any given moment** while the other listens.",
      "calculatorTip": "Think walkie-talkie ('over!'): **2-way, one at a time = Half duplex**.",
      "trap": "Compare all three past-board appearances: April 2025 asked **Simplex** (1-way only), August 2025 asked **Full duplex** (2-way simultaneous), and April 2026 asked **Half duplex** (1 at a time)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-094",
      "number": 94,
      "subtopic": "Power Systems & Per-Unit",
      "category": "Computation",
      "twistType": "Parallel Generators Equivalent Reactance",
      "sourceTag": "REELE 2026 QS.docx — EE (Recall Distractors Added)",
      "prompt": "Three generators are connected in parallel to a common bus: Generator A is rated $50\\text{ MVA}, 13.8\\text{ kV}, X = 20\\%$; Generator B is rated $20\\text{ MVA}, 13.2\\text{ kV}, X = 24\\%$; and Generator C is rated $80\\text{ MVA}, 13.8\\text{ kV}, X = 12\\%$. Using a common base of **$100\\text{ MVA}$ and $13.8\\text{ kV}$**, determine the total equivalent per-unit reactance at the bus.",
      "choices": [
        "$0.0992\\text{ pu}$",
        "$0.0914\\text{ pu}$",
        "$0.1000\\text{ pu}$",
        "$0.1500\\text{ pu}$"
      ],
      "answerIndex": 0,
      "solution": "Convert each generator's reactance to the common base using $X_{\\text{new}} = X_{\\text{old}}\\left(\\frac{S_{\\text{new}}}{S_{\\text{old}}}\\right)\\left(\\frac{V_{\\text{old}}}{V_{\\text{new}}}\\right)^2$: $$X_A = 0.20\\left(\\frac{100}{50}\\right)(1)^2 = 0.4000\\text{ pu}$$ $$X_B = 0.24\\left(\\frac{100}{20}\\right)\\left(\\frac{13.2}{13.8}\\right)^2 = 1.20(0.91493) = 1.0979\\text{ pu}$$ $$X_C = 0.12\\left(\\frac{100}{80}\\right)(1)^2 = 0.1500\\text{ pu}$$ Combine all three in parallel at the common bus: $$X_{\\text{eq}} = \\left(\\frac{1}{0.4000} + \\frac{1}{1.0979} + \\frac{1}{0.1500}\\right)^{-1} = \\frac{1}{10.0775} = 0.0992\\text{ pu}\\;(9.92\\%)$$",
      "calculatorTip": "Press `(1/0.4 + 1/(1.2*(13.2/13.8)^2) + 1/0.15)^-1 = 0.09923 pu`.",
      "trap": "Forgetting the voltage-base ratio $(13.2/13.8)^2$ on Generator B gives $X_B = 1.20$ and $X_{\\text{eq}} = 0.1000\\text{ pu}$ (Choice C)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-095",
      "number": 95,
      "subtopic": "Magnetics & Inductors",
      "category": "Computation",
      "twistType": "Mutual Inductance from Mutual Flux",
      "sourceTag": "REELE 2026 QS.docx — EE (Recall Distractors Added)",
      "prompt": "When one coil of a magnetically coupled pair carries a current of $5\\text{ A}$, the resulting fluxes are $\\Phi_{11} = 0.4\\text{ mWb}$ (leakage) and $\\Phi_{12} = 0.8\\text{ mWb}$ (mutual). If the coils have $N_1 = 500$ turns and $N_2 = 1{,}500$ turns, find the **mutual inductance** $M$.",
      "choices": [
        "$80\\text{ mH}$",
        "$360\\text{ mH}$",
        "$240\\text{ mH}$",
        "$120\\text{ mH}$"
      ],
      "answerIndex": 2,
      "solution": "Mutual inductance equals the flux linkage induced in coil 2 per ampere of current in coil 1: $$M = \\frac{N_2 \\Phi_{12}}{I_1} = \\frac{1{,}500 \\times (0.8 \\times 10^{-3}\\text{ Wb})}{5\\text{ A}} = 0.240\\text{ H} = 240\\text{ mH}$$",
      "calculatorTip": "Notice the classic 3-question coupled-coil family across board exams: $L_1 = N_1(\\Phi_{11}+\\Phi_{12})/I_1 = 120\\text{ mH}$, **$M = N_2\\Phi_{12}/I_1 = 240\\text{ mH}$**, $L_2 = 1{,}080\\text{ mH}$.",
      "trap": "Using total flux $\\Phi_1 = 1.2\\text{ mWb}$ instead of mutual flux $\\Phi_{12} = 0.8\\text{ mWb}$ gives $360\\text{ mH}$ (Choice B); using $N_1 = 500$ instead of $N_2 = 1{,}500$ gives $80\\text{ mH}$ (Choice A)!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-096",
      "number": 96,
      "subtopic": "Polyphase & Measurements",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Zero Reading",
      "sourceTag": "REELE 2026 QS.docx — EE (Recall Distractors Added)",
      "prompt": "In the **two-wattmeter method** of measuring balanced three-phase power, the reading of **one of the wattmeters will be zero** when the load power factor is ____.",
      "choices": [
        "$1.00$ ($\\theta = 0^\\circ$)",
        "$0.00$ ($\\theta = 90^\\circ$)",
        "$0.866$ ($\\theta = 30^\\circ$)",
        "$0.50$ ($\\theta = 60^\\circ$)"
      ],
      "answerIndex": 3,
      "solution": "For a balanced 3-phase load, the two wattmeters read $W_1 = V_L I_L \\cos(30^\\circ - \\theta)$ and $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$. One reading hits zero when $\\cos(30^\\circ \\pm \\theta) = 0 \\implies 30^\\circ + \\theta = 90^\\circ \\implies \\theta = 60^\\circ$, which corresponds to **$\\text{PF} = \\cos 60^\\circ = 0.50$** (lagging or leading).",
      "calculatorTip": "Two-wattmeter milestones: **PF = 1.0** ($W_1 = W_2$), **PF = 0.5** (one reads **0**), **PF < 0.5** (one reads **negative**), **PF = 0** ($W_1 = -W_2$).",
      "trap": "April 2025 asked when both readings are **equal** (PF = 1.0); April 2026 asked when one reading is **zero** (PF = 0.50)—always read the condition carefully!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-097",
      "number": 97,
      "subtopic": "Electrical Machines",
      "category": "Computation",
      "twistType": "DC Shunt Motor Starting Resistor",
      "sourceTag": "REELE 2026 QS.docx — EE (2 V Brush Drop Verified)",
      "prompt": "A $120\\text{ V}$ DC shunt motor has an armature resistance of $200\\text{ m}\\Omega$ and a full-load armature current of $75\\text{ A}$. Assuming a standard $2\\text{ V}$ total brush voltage drop, find the starting resistance needed to limit the starting armature current to $150\\%$ of its full-load value.",
      "choices": [
        "$0.804\\ \\Omega$",
        "$0.822\\ \\Omega$",
        "$0.849\\ \\Omega$",
        "$0.862\\ \\Omega$"
      ],
      "answerIndex": 2,
      "solution": "At standstill, back EMF $E_b = 0$. The maximum allowable starting armature current is: $$I_{a,\\text{start}} = 1.50 \\times 75 = 112.5\\text{ A}$$ Subtracting the standard $2\\text{ V}$ brush voltage drop from the $120\\text{ V}$ supply gives the voltage across $(R_a + R_{\\text{st}})$: $$R_a + R_{\\text{st}} = \\frac{120 - 2}{112.5} = 1.0489\\ \\Omega \\implies R_{\\text{st}} = 1.0489 - 0.200 = 0.8489\\ \\Omega \\approx 0.849\\ \\Omega$$",
      "calculatorTip": "Press `(120 - 2) / (1.5 * 75) - 0.2 = 0.8489 ohm`.",
      "trap": "Key REE insight: the raw board stem (`REELE 2026 QS.docx` & `EE-AUGUST-2024.pdf` Q11) did NOT explicitly state the $2\\text{ V}$ brush drop—omitting it gives $120/112.5 - 0.2 = 0.867\\ \\Omega$, whereas including the standard $2\\text{ V}$ carbon-brush drop hits Choice C (`0.849 Ω`) to 3 decimal places!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-098",
      "number": 98,
      "subtopic": "Magnetics & Inductors",
      "category": "Computation",
      "twistType": "Series Aiding vs Opposing Inductors",
      "sourceTag": "REELE 2026 QS.docx — EE",
      "prompt": "Two coupled inductors have a total inductance of $40\\text{ mH}$ when connected **series aiding**, and $17.5\\text{ mH}$ when connected **series opposing**. What is their mutual inductance $M$?",
      "choices": [
        "$5.375\\text{ mH}$",
        "$5.256\\text{ mH}$",
        "$5.75\\text{ mH}$",
        "$5.625\\text{ mH}$"
      ],
      "answerIndex": 3,
      "solution": "For series-aiding and series-opposing coupled coils, $L_{\\text{aid}} = L_1 + L_2 + 2M$ and $L_{\\text{opp}} = L_1 + L_2 - 2M$. Subtracting the two equations eliminates $L_1 + L_2$: $$L_{\\text{aid}} - L_{\\text{opp}} = 4M \\implies M = \\frac{40 - 17.5}{4} = \\frac{22.5}{4} = 5.625\\text{ mH}$$",
      "calculatorTip": "Instant formula: **$M = (L_{\\text{aid}} - L_{\\text{opp}}) / 4$** -> `(40 - 17.5) / 4 = 5.625 mH`.",
      "trap": "Dividing by $2$ instead of $4$ gives $11.25\\text{ mH}$—remember $L_{\\text{aid}}$ has $+2M$ and $L_{\\text{opp}}$ has $-2M$, so their difference is $4M$!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-099",
      "number": 99,
      "subtopic": "AC Circuits",
      "category": "Computation",
      "twistType": "Series Complex Impedances Applied Voltage",
      "sourceTag": "REELE 2026 QS.docx — EE (Recall Distractors Added)",
      "prompt": "Three impedances $Z_1 = 2.12 + j2.12\\ \\Omega$, $Z_2 = 10 + j10\\ \\Omega$, and $Z_3 = -j5\\ \\Omega$ are connected in series. If the voltage across $Z_1$ is $V_1 = 26.59 - j4.69\\text{ V}$, what is the total applied voltage $V_{\\text{total}}$?",
      "choices": [
        "$126.59 + j24.57\\text{ V}$",
        "$102.40 - j38.12\\text{ V}$",
        "$98.75 - j61.20\\text{ V}$",
        "$115.13 - j52.64\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Find the common series current from $Z_1$ and $V_1$, then multiply by the total series impedance $Z_{\\text{total}} = Z_1 + Z_2 + Z_3 = 12.12 + j7.12\\ \\Omega$: $$I = \\frac{V_1}{Z_1} = \\frac{26.59 - j4.69}{2.12 + j2.12} = 5.166 - j7.377\\text{ A} = 9.006\\angle -55.0^\\circ\\text{ A}$$ $$V_{\\text{total}} = I \\cdot Z_{\\text{total}} = (5.166 - j7.377)(12.12 + j7.12) = 115.13 - j52.64\\text{ V}\\;(126.59\\angle -24.57^\\circ\\text{ V})$$",
      "calculatorTip": "In CMPLX mode, compute directly in one line: `(26.59 - 4.69i) * (12.12 + 7.12i) / (2.12 + 2.12i) = 115.13 - 52.64i`!",
      "trap": "Don't add magnitudes $|Z_1| + |Z_2| + |Z_3|$—because $Z_3 = -j5\\ \\Omega$ is capacitive, it partially cancels the $+j12.12\\ \\Omega$ inductive reactance!",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    },
    {
      "id": "tg2526-100",
      "number": 100,
      "subtopic": "Power Systems & Y-Bus",
      "category": "Computation",
      "twistType": "Driving-Point Admittance Y33",
      "sourceTag": "REELE 2026 QS.docx — EE (Table Verified)",
      "prompt": "A 4-bus power system has the following per-unit line impedances ($R + jX$): Line 1–2 $= 0.05 + j0.15$; Line 1–3 $= 0.10 + j0.30$; Line 2–3 $= 0.15 + j0.45$; Line 2–4 $= 0.10 + j0.30$; Line 3–4 $= 0.05 + j0.15$. Solve for the bus admittance matrix diagonal element **$Y_{33}$**.",
      "choices": [
        "$-3.67 + j11.00\\text{ pu}$",
        "$3.67 - j11.00\\text{ pu}$",
        "$4.67 - j14.00\\text{ pu}$",
        "$2.67 - j8.00\\text{ pu}$"
      ],
      "answerIndex": 1,
      "solution": "The diagonal entry $Y_{33}$ equals the **sum of the primitive admittances of all lines directly connected to Bus 3**—namely Lines **1–3**, **2–3**, and **3–4** (ignore Lines 1–2 and 2–4): $$y_{13} = \\frac{1}{0.10 + j0.30} = 1.000 - j3.000\\text{ pu}$$ $$y_{23} = \\frac{1}{0.15 + j0.45} = 0.667 - j2.000\\text{ pu}$$ $$y_{34} = \\frac{1}{0.05 + j0.15} = 2.000 - j6.000\\text{ pu}$$ Adding all three gives: $$Y_{33} = y_{13} + y_{23} + y_{34} = 3.67 - j11.00\\text{ pu}$$",
      "calculatorTip": "In CMPLX mode: `(0.1+0.3i)^-1 + (0.15+0.45i)^-1 + (0.05+0.15i)^-1 = 3.667 - 11i`.",
      "trap": "Choice A (`-3.67 + j11.00`) negates the diagonal entry (only **off-diagonal** entries $Y_{ij}$ get a minus sign!); Choice D drops one connected line.",
      "path": [
        "EE Professional Subjects",
        "Past Board Exams (2024–2026)",
        "April 2026 Board"
      ]
    }
  ]
});
