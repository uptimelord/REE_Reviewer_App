window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_math_calc2",
  "title": "Wave 2 Mastery: Calculus 2 (Integral Calculus)",
  "shortTitle": "Wave 2: Calculus 2",
  "subject": "Mathematics",
  "weekTag": "PRC 2024-40 Priority-9 Gap Pack",
  "recommendedMinutes": 180,
  "description": "125 Python/SymPy-verified Calculus 2 questions (50 Concept/Twist, 75 Computation) covering integration method selection (u-sub, LIATE/tabular IBP, trig sub, partial fractions, rationalizing sub), Wallis's formula, improper integrals & convergence tests, area/volume (disk/washer/shell/cross-section)/Pappus/arc length/surface area, centroids/moments of inertia/hydrostatic force/work, and infinite/power/Taylor series.",
  "codes": {
    "Differential & Integral Calculus": "Math 07 (Calc 2)"
  },
  "questions": [
    {
      "id": "w2m2-001",
      "number": 1,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "FTC Chain Rule & Both Limits",
      "sourceTag": "REE Calc 2 Core — FTC Part 1",
      "prompt": "If $F(x) = \\int_{x^2}^{3x} \\cos(t^2)\\,dt$, why does differentiating $F(x)$ require more than simply substituting $3x$ into $\\cos(t^2)$, and what is $F'(x)$?",
      "choices": [
        "$2x\\cos(x^4) - 3\\cos(9x^2)$; the lower limit comes first by the Fundamental Theorem.",
        "$3\\cos(9x^2) - 2x\\cos(x^4)$; both variable limits need the Chain Rule and subtraction.",
        "$\\cos(9x^2) - \\cos(x^4)$; substituting limits directly handles variable bounds without derivatives.",
        "$3\\cos(3x) - 2x\\cos(x^2)$; the inner $t^2$ is cancelled when differentiating the integral."
      ],
      "answerIndex": 1,
      "solution": "By the Fundamental Theorem of Calculus Part 1 combined with the Chain Rule, $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h'(x) - f(g(x))g'(x)$. Here $h(x) = 3x$ ($h'(x)=3$) and $g(x) = x^2$ ($g'(x)=2x$), giving $F'(x) = 3\\cos(9x^2) - 2x\\cos(x^4)$.",
      "calculatorTip": "Check numerically at $x = 0.5$: $(F(0.501) - F(0.499))/0.002$ matches $3\\cos(2.25) - \\cos(0.0625)$.",
      "trap": "Choice A reverses upper minus lower limit order; Choice C forgets the Chain Rule factors $3$ and $2x$; Choice D drops the square inside $\\cos(t^2)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "chain-rule",
        "ftc",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-001"
    },
    {
      "id": "w2m2-002",
      "number": 2,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "u-Sub vs Trig Sub Clue",
      "sourceTag": "REE Calc 2 Core — Method Selection",
      "prompt": "Which integration method evaluates $\\int \\frac{x}{\\sqrt{25 - x^2}}\\,dx$ fastest, and what structural clue makes Trigonometric Substitution unnecessary here?",
      "choices": [
        "Partial fractions; factoring $25 - x^2$ inside the square root splits into linear terms.",
        "Integration by parts ($u = x$); a product of $x$ and a radical always needs parts first.",
        "Trigonometric substitution ($x = 5\\sin\\theta$); any $\\sqrt{a^2 - x^2}$ radical requires $\\sin\\theta$.",
        "$u$-substitution ($u = 25 - x^2$); the numerator $x\\,dx$ supplies the missing derivative $-\\frac{1}{2}du$."
      ],
      "answerIndex": 3,
      "solution": "Although $\\sqrt{25 - x^2}$ looks like a trig-substitution radical, the $x$ in the numerator is a constant multiple of $\\frac{d}{dx}(25 - x^2) = -2x$. Setting $u = 25 - x^2$ ($du = -2x\\,dx$) turns the integral immediately into $-\\frac{1}{2}\\int u^{-1/2}\\,du = -\\sqrt{25 - x^2} + C$.",
      "calculatorTip": "Always scan the numerator for $x\\,dx$ before reaching for trig sub—if $u'$ is present, $u$-sub wins in two lines.",
      "trap": "Choice B wastes time with trig sub even though it works slowly; Choice C fails because $(25-x^2)^{-1/2}$ is not a polynomial power; Choice D cannot apply partial fractions inside a square root.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "method-selection",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-002"
    },
    {
      "id": "w2m2-003",
      "number": 3,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Long Division Before Partial Fractions",
      "sourceTag": "REE Calc 2 Core — Method Selection",
      "prompt": "Before decomposing $\\int \\frac{x^3 + 2x}{x^2 - 1}\\,dx$ by Partial Fractions, what step is mandatory and why does skipping it fail?",
      "choices": [
        "Completing the square; $x^2 - 1$ must be rewritten in shifted quadratic form before factoring.",
        "Polynomial long division; $\\deg(\\text{num}) = 3 \\ge \\deg(\\text{den}) = 2$, so $\\frac{A}{x-1}+\\frac{B}{x+1}$ misses the linear quotient.",
        "Trigonometric substitution ($x = \\sec\\theta$); $x^2 - 1$ in the denominator forces a secant substitution.",
        "Integration by parts; cubic numerators cannot be integrated directly without reducing degree via $u = x^3$."
      ],
      "answerIndex": 1,
      "solution": "Partial fraction decomposition $\\frac{A}{x-1} + \\frac{B}{x+1}$ is strictly valid only for **proper** rational functions ($\\deg P < \\deg Q$). Here $\\deg(x^3+2x) = 3 \\ge 2$, so polynomial division yields $x + \\frac{3x}{x^2 - 1}$ first; omitting $x$ loses the $\\frac{1}{2}x^2$ antiderivative term.",
      "calculatorTip": "Always check top degree vs bottom degree before writing $A/(x-r_1) + B/(x-r_2)$.",
      "trap": "Choice A is for irreducible quadratics; Choice C applies to $\\sqrt{x^2 - 1}$, not rational $x^2 - 1$; Choice D fails to simplify a rational integrand.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "method-selection",
        "partial-fractions",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-003"
    },
    {
      "id": "w2m2-004",
      "number": 4,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "LIATE Selection Clue",
      "sourceTag": "REE Calc 2 Core — Method Selection",
      "prompt": "When evaluating $\\int x^3 \\ln x\\,dx$ via Integration by Parts ($\\int u\\,dv = uv - \\int v\\,du$), why must you choose $u = \\ln x$ instead of $u = x^3$?",
      "choices": [
        "Integration by parts fails whenever a polynomial multiplies $\\ln x$; $u$-substitution is required instead.",
        "Logs outrank Algebraic in LIATE: $du = \\frac{1}{x}dx$ eliminates $\\ln x$, while $dv = x^3 dx$ integrates cleanly.",
        "Choosing $u = x^3$ requires knowing $\\int \\ln x\\,dx$, which cannot be expressed in elementary functions.",
        "Algebraic terms always have higher priority than Logarithmic terms, so $u = x^3$ is standard."
      ],
      "answerIndex": 1,
      "solution": "By LIATE (Logarithmic, Inverse trig, Algebraic, Trig, Exponential), $\\ln x$ is chosen as $u$ because differentiating $\\ln x$ turns it into $\\frac{1}{x}\\,dx$, reducing the integral to a pure power $\\int \\frac{x^4}{4}\\cdot\\frac{1}{x}\\,dx = \\frac{x^4}{16}$. Choosing $u = x^3$ forces integrating $\\ln x$ repeatedly while raising complexity.",
      "calculatorTip": "Remember LIATE: Logs and Inverse Trig ALWAYS take $u$ because we differentiate $u$ to destroy them.",
      "trap": "Choice A is false since $1/x$ is missing for $u$-sub; Choice C is false—$\\int \\ln x\\,dx = x\\ln x - x$ IS elementary, just slower when paired with $x^3$; Choice D reverses LIATE.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "integration-by-parts",
        "method-selection",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-004"
    },
    {
      "id": "w2m2-005",
      "number": 5,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Net Displacement vs Total Distance",
      "sourceTag": "REE Calc 2 Core — FTC Applications",
      "prompt": "A particle moves with velocity $v(t) = t^2 - 4\\text{ m/s}$ on $0 \\le t \\le 3$. Why does $\\int_0^3 (t^2 - 4)\\,dt = -3\\text{ m}$ NOT equal the total distance traveled, and what is the true total distance?",
      "choices": [
        "Velocity changes sign at $t = 2$, cancelling backward and forward motion; total distance is $\\frac{23}{3}\\text{ m}$.",
        "The integral gives acceleration instead of position; total distance requires differentiating $v(t)$ first.",
        "Negative velocity is physically impossible, so the lower limit must be shifted to $t = 2$; distance is $\\frac{7}{3}\\text{ m}$.",
        "Because $v(t)$ is quadratic, Simpson's rule is needed; exact total distance is $3\\text{ m}$."
      ],
      "answerIndex": 0,
      "solution": "The definite integral $\\int_0^3 v(t)\\,dt = -3\\text{ m}$ measures **net displacement**. Since $v(t) < 0$ on $[0, 2)$ and $v(t) > 0$ on $(2, 3]$, total distance requires $\\int_0^3 |t^2 - 4|\\,dt = \\int_0^2 (4 - t^2)\\,dt + \\int_2^3 (t^2 - 4)\\,dt = \\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ m}$.",
      "calculatorTip": "On a calculator, use `int(abs(t^2 - 4), t, 0, 3)` to get total distance directly ($7.6667$).",
      "trap": "Choice B confuses derivative and integral; Choice C discards the $[0,2]$ motion; Choice D takes $|-3| = 3$, ignoring sign cancellation.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "ftc",
        "subtopic:Method Selection & FTC",
        "total-distance"
      ],
      "variantGroupId": "solo-w2m2-005"
    },
    {
      "id": "w2m2-006",
      "number": 6,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Odd-Function Symmetry Cancellation",
      "sourceTag": "REE Calc 2 Core — Symmetry",
      "prompt": "Without integrating $x^3 \\cos x$ by parts, how can you evaluate $\\int_{-2}^{2} (x^3 \\cos x + 3x^2 - 5)\\,dx$ and what is its exact value?",
      "choices": [
        "Odd functions integrate to $1$ on symmetric intervals, making the total value $-3$.",
        "Symmetric limits $[-2, 2]$ cancel every polynomial term, leaving only $\\int_{-2}^2 (-5)\\,dx = -20$.",
        "Because $\\cos x$ is even, $x^3 \\cos x$ is even and doubles to $2\\int_0^2 x^3 \\cos x\\,dx$; total is $12$.",
        "Because $x^3 \\cos x$ is odd on symmetric $[-2, 2]$, its integral is $0$; the remaining even part gives $-4$."
      ],
      "answerIndex": 3,
      "solution": "On $[-a, a]$, any continuous **odd** function ($f(-x) = -f(x)$) integrates to $0$. Since $(-x)^3 \\cos(-x) = -x^3 \\cos x$, that term vanishes completely. The remaining $3x^2 - 5$ is **even**, so $2\\int_0^2 (3x^2 - 5)\\,dx = 2[x^3 - 5x]_0^2 = 2(8 - 10) = -4$.",
      "calculatorTip": "Check symmetry whenever limits are $[-a, a]$: odd $\\times$ even = odd ($\\to 0$); even $\\times$ even = even ($\\to 2\\int_0^a$).",
      "trap": "Choice A confuses integral of an odd function with $1$; Choice B wrongly cancels even $3x^2$; Choice C misclassifies odd $\\times$ even as even.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "definite-integral",
        "subtopic:Method Selection & FTC",
        "symmetry"
      ],
      "variantGroupId": "solo-w2m2-006"
    },
    {
      "id": "w2m2-007",
      "number": 7,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Irreducible Quadratic Clue",
      "sourceTag": "REE Calc 2 Core — Method Selection",
      "prompt": "Why does Partial Fractions over the reals NOT split $\\int \\frac{dx}{x^2 + 4x + 13}$ into $\\frac{A}{x-r_1} + \\frac{B}{x-r_2}$, and which method solves it?",
      "choices": [
        "Completing the square produces $(x+2)^2 - 9$, which then solves by $\\arcsin\\left(\\frac{x+2}{3}\\right)$.",
        "Setting $u = x^2 + 4x + 13$ solves it directly as $\\ln|x^2 + 4x + 13| + C$.",
        "The denominator has degree $2$, so polynomial long division must first reduce it to degree $1$.",
        "Its discriminant $b^2 - 4ac = -36 < 0$ has no real roots; complete the square to $(x+2)^2 + 9$ for $\\arctan$."
      ],
      "answerIndex": 3,
      "solution": "Since $b^2 - 4ac = 16 - 52 = -36 < 0$, $x^2 + 4x + 13$ is **irreducible** over the reals. Completing the square gives $(x+2)^2 + 3^2$, turning the integral into $\\int \\frac{dx}{(x+2)^2 + 3^2} = \\frac{1}{3}\\arctan\\left(\\frac{x+2}{3}\\right) + C$.",
      "calculatorTip": "Check $b^2 - 4ac$ first: $\\ge 0$ $\\to$ factor for Partial Fractions; $< 0$ $\\to$ complete the square for $\\arctan$.",
      "trap": "Choice B misapplies long division when $\\deg(\\text{num}) < \\deg(\\text{den})$; Choice C gets the sign of $+9$ wrong and mixes $\\arcsin$ with $\\arctan$; Choice D misses the missing $2x+4$ numerator for $u$-sub.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "completing-square",
        "method-selection",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-007"
    },
    {
      "id": "w2m2-008",
      "number": 8,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Mean Value Theorem for Integrals",
      "sourceTag": "REE Calc 2 Core — Average Value",
      "prompt": "For $f(x) = 3x^2$ on $[0, 2]$, what is the average value $f_{\\text{avg}}$, and what common error gives $c = 1$ instead of the true MVT point $c$ where $f(c) = f_{\\text{avg}}$?",
      "choices": [
        "$f_{\\text{avg}} = 8$; forgetting to divide the definite integral by the interval width $(b-a) = 2$ gives $8$.",
        "$f_{\\text{avg}} = 4$; averaging the endpoints $\\frac{0+2}{2} = 1$ wrongly assumes $f$ is linear, whereas $c = \\frac{2}{\\sqrt{3}}$.",
        "$f_{\\text{avg}} = 6$; taking $\\frac{f(0)+f(2)}{2} = 6$ is exact for all continuous functions on $[0, 2]$.",
        "$f_{\\text{avg}} = 4$; $c = 1$ is actually exact because $f(1) = 3$ is within $[0, 12]$."
      ],
      "answerIndex": 1,
      "solution": "The average value is $f_{\\text{avg}} = \\frac{1}{2-0}\\int_0^2 3x^2\\,dx = \\frac{1}{2}[x^3]_0^2 = 4$. Solving $3c^2 = 4$ on $[0, 2]$ gives $c = \\frac{2}{\\sqrt{3}} \\approx 1.155$, NOT the midpoint $c = 1$ (which only works for linear functions).",
      "calculatorTip": "Always divide $\\int_a^b f(x)\\,dx$ by $(b - a)$—never average $f(a)$ and $f(b)$ unless $f$ is linear.",
      "trap": "Choice A forgets $1/(b-a)$; Choice C averages endpoint values ($6$ instead of $4$); Choice D checks $f(1)=3 \\ne 4$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "average-value",
        "calc2",
        "mvt-integrals",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-008"
    },
    {
      "id": "w2m2-009",
      "number": 9,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Tabular vs Cyclic Integration by Parts",
      "sourceTag": "REE Calc 2 Core — Method Selection",
      "prompt": "Tabular Integration by Parts terminates after finite rows for $\\int x^4 e^{2x}\\,dx$, but why does it never terminate for $\\int e^{2x} \\cos(3x)\\,dx$, and how is the latter solved?",
      "choices": [
        "Neither $e^{2x}$ nor $\\cos(3x)$ differentiates to $0$; integrate by parts twice and solve algebraically for $I$.",
        "Setting $u = e^{2x}$ on the first pass and $u = \\sin(3x)$ on the second pass cancels the integral directly.",
        "Cyclic integrals have no elementary antiderivative and must be approximated using Simpson's rule.",
        "Tabular integration works for $\\int e^{2x}\\cos(3x)\\,dx$ after 4 rows because $\\cos(3x)$ cycles back to $\\cos(3x)$."
      ],
      "answerIndex": 0,
      "solution": "In $\\int x^4 e^{2x}\\,dx$, differentiating $x^4$ five times reaches $0$, ending the table. Neither $e^{2x}$ nor $\\cos(3x)$ ever vanishes, so two consistent passes of integration by parts produce $I = \\text{terms} - \\frac{4}{9}I$, which is solved algebraically as $\\frac{13}{9}I = \\text{terms}$.",
      "calculatorTip": "On cyclic $e^{ax}\\sin(bx)$ or $e^{ax}\\cos(bx)$, keep the same LIATE choice on both passes—reversing it undoes your work!",
      "trap": "Choice B thinks cycling back to $\\cos(3x)$ terminates the integral instead of creating $-k I$; Choice C reverses $u$ and $dv$, yielding $I = I$; Choice D is false.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "integration-by-parts",
        "method-selection",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-009"
    },
    {
      "id": "w2m2-010",
      "number": 10,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Rationalizing Substitution",
      "sourceTag": "REE Calc 2 Core — Method Selection",
      "prompt": "Which substitution immediately removes all fractional powers from $\\int \\frac{dx}{\\sqrt{x} + \\sqrt[3]{x}}$?",
      "choices": [
        "$x = u^6$ ($dx = 6u^5\\,du$), using the LCM of indices $2$ and $3$.",
        "$u = \\sqrt{x} + \\sqrt[3]{x}$, which turns the denominator into $u$ with $du$ in the numerator.",
        "$x = \\sin^2\\theta$, which removes $\\sqrt{x}$ and leaves $\\sqrt[3]{\\sin^2\\theta}$ as a polynomial.",
        "$x = u^5$ ($dx = 5u^4\\,du$), using the sum of indices $2 + 3 = 5$."
      ],
      "answerIndex": 0,
      "solution": "To clear both $\\sqrt{x} = x^{1/2}$ and $\\sqrt[3]{x} = x^{1/3}$ simultaneously, choose $x = u^{\\text{LCM}(2,3)} = u^6$. Then $\\sqrt{x} = u^3$, $\\sqrt[3]{x} = u^2$, and $dx = 6u^5\\,du$, converting the integrand into the rational function $\\frac{6u^5}{u^3 + u^2}\\,du = \\frac{6u^3}{u+1}\\,du$.",
      "calculatorTip": "Whenever you see $x^{1/p}$ and $x^{1/q}$ together, substitute $x = u^{\\text{LCM}(p,q)}$.",
      "trap": "Choice B uses $2+3=5$ instead of $\\text{LCM}(2,3)=6$, leaving $u^{5/2}$ and $u^{5/3}$; Choice C produces a messy $du$; Choice D fails to rationalize $\\sqrt[3]{x}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "method-selection",
        "rationalizing-sub",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-010"
    },
    {
      "id": "w2m2-011",
      "number": 11,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "Definite Integral u-Limits Trap",
      "sourceTag": "REE Calc 2 Core — u-Substitution",
      "prompt": "A student substitutes $u = 1 - x^2$ into $\\int_0^1 x\\sqrt{1 - x^2}\\,dx$ to get $-\\frac{1}{2}\\int u^{1/2}\\,du = -\\frac{1}{3}u^{3/2}$, then plugs in the original limits $0$ and $1$ to obtain $-\\frac{1}{3}$. What went wrong, and what is the true value?",
      "choices": [
        "Integration by parts was required instead of $u$-substitution; the true value is $\\frac{\\pi}{4}$.",
        "The limits $0$ and $1$ are $x$-values, not $u$-values; converting to $u(0)=1, u(1)=0$ gives $+\\frac{1}{3}$.",
        "Because $\\sqrt{1 - x^2}$ is undefined at $x = 1$, the integral is improper and diverges.",
        "The sign of $du = -2x\\,dx$ should be positive, so the antiderivative is $+\\frac{1}{3}u^{3/2}$ and value is $\\frac{2}{3}$."
      ],
      "answerIndex": 1,
      "solution": "When $u = 1 - x^2$, $x = 0 \\implies u = 1$ and $x = 1 \\implies u = 0$. Evaluating $-\\frac{1}{2}\\int_1^0 u^{1/2}\\,du = \\frac{1}{2}\\int_0^1 u^{1/2}\\,du = \\left[\\frac{1}{3}u^{3/2}\\right]_0^1 = +\\frac{1}{3}$. Plugging $x$-limits directly into a $u$-expression without back-substituting always causes a mismatch.",
      "calculatorTip": "Always either convert limits to $u$-values immediately OR substitute $x$ back before plugging in $0$ and $1$.",
      "trap": "Choice A confuses with $\\int_0^1 \\sqrt{1-x^2}\\,dx = \\pi/4$; Choice C misreads $\\sqrt{0}=0$ as undefined; Choice D invents a sign error in $du$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "definite-integral",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-011"
    },
    {
      "id": "w2m2-012",
      "number": 12,
      "subtopic": "Method Selection & FTC",
      "category": "Concept/Twist",
      "twistType": "King's Property Symmetry",
      "sourceTag": "REE Calc 2 Core — Symmetry",
      "prompt": "Using the reflection property $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$, what is the exact value of $I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx$?",
      "choices": [
        "$\\frac{\\pi}{4}$",
        "$\\frac{\\pi}{8}$",
        "$1$",
        "$\\frac{\\pi}{2}$"
      ],
      "answerIndex": 0,
      "solution": "Replace $x$ by $\\frac{\\pi}{2} - x$: since $\\sin(\\frac{\\pi}{2}-x) = \\cos x$ and $\\cos(\\frac{\\pi}{2}-x) = \\sin x$, we get $I = \\int_0^{\\pi/2} \\frac{\\cos x}{\\cos x + \\sin x}\\,dx$. Adding the two expressions gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2}$, so $I = \\frac{\\pi}{4}$.",
      "calculatorTip": "In RAD mode, `int(sin(x)/(sin(x)+cos(x)), x, 0, pi/2)` = `0.785398` = $\\pi/4$.",
      "trap": "Choice B forgets to divide $2I = \\pi/2$ by $2$; Choice C divides by $4$ unnecessarily; Choice D guesses $1$ from the integrand sum.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "kings-property",
        "subtopic:Method Selection & FTC",
        "symmetry"
      ],
      "variantGroupId": "solo-w2m2-012"
    },
    {
      "id": "w2m2-013",
      "number": 13,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "FTC Part 1 Evaluation",
      "sourceTag": "REE Calc 2 — FTC Part 1",
      "prompt": "Given $F(x) = \\int_1^{x^2} (t^2 + 3)\\,dt$, compute $F'(2)$.",
      "choices": [
        "$38$",
        "$76$",
        "$19$",
        "$28$"
      ],
      "answerIndex": 1,
      "solution": "By FTC Part 1 with Chain Rule, $F'(x) = ((x^2)^2 + 3)\\cdot \\frac{d}{dx}(x^2) = 2x(x^4 + 3)$. At $x = 2$: $F'(2) = 2(2)(16 + 3) = 4(19) = 76$.",
      "calculatorTip": "Evaluate $F(x) = \\left[\\frac{t^3}{3} + 3t\\right]_1^{x^2}$, differentiate, and plug in $x = 2$ as a double-check.",
      "trap": "Choice A ($38$) uses $x = 2$ instead of $2x = 4$; Choice C ($19$) forgets the Chain Rule factor $2x = 4$; Choice D ($28$) evaluates $2x(x^2 + 3)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "chain-rule",
        "ftc",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-013"
    },
    {
      "id": "w2m2-014",
      "number": 14,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Exponential u-Substitution",
      "sourceTag": "REE Calc 2 — u-Substitution",
      "prompt": "Evaluate the definite integral $\\int_0^2 x e^{x^2}\\,dx$.",
      "choices": [
        "$\\frac{e^4}{2}$",
        "$\\frac{e^4 - 1}{2}$",
        "$e^4 - 1$",
        "$2(e^4 - 1)$"
      ],
      "answerIndex": 1,
      "solution": "Let $u = x^2$, so $du = 2x\\,dx$ ($x\\,dx = \\frac{1}{2}du$). Limits transform: $x=0 \\to u=0$, $x=2 \\to u=4$. Thus $\\frac{1}{2}\\int_0^4 e^u\\,du = \\frac{1}{2}(e^4 - e^0) = \\frac{e^4 - 1}{2} \\approx 26.799$.",
      "calculatorTip": "Verify numerically: `int(x*e^(x^2), x, 0, 2) = 26.799`, matching `(e^4 - 1)/2`.",
      "trap": "Choice A forgets $e^0 = 1$; Choice C omits the $\\frac{1}{2}$ factor from $du = 2x\\,dx$; Choice D multiplies by $2$ instead of dividing.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "exponential",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-014"
    },
    {
      "id": "w2m2-015",
      "number": 15,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Logarithmic u-Substitution",
      "sourceTag": "REE Calc 2 — u-Substitution",
      "prompt": "Evaluate $\\int_1^e \\frac{(\\ln x)^3}{x}\\,dx$.",
      "choices": [
        "$\\frac{e^4}{4}$",
        "$\\frac{1}{3}$",
        "$\\frac{1}{4}$",
        "$1$"
      ],
      "answerIndex": 2,
      "solution": "Let $u = \\ln x$, so $du = \\frac{1}{x}\\,dx$. Limits: $x = 1 \\to u = 0$, $x = e \\to u = 1$. The integral becomes $\\int_0^1 u^3\\,du = \\left[\\frac{u^4}{4}\\right]_0^1 = \\frac{1}{4}$.",
      "calculatorTip": "Check on calculator: `int((ln(x))^3 / x, x, 1, e) = 0.25`.",
      "trap": "Choice A forgets to convert limits to $u = \\ln x$; Choice B uses exponent $3$ instead of $3+1=4$; Choice D forgets the $1/4$ coefficient.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "logarithmic",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-015"
    },
    {
      "id": "w2m2-016",
      "number": 16,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Linear Radical Shift u-Sub",
      "sourceTag": "REE Calc 2 — u-Substitution",
      "prompt": "Evaluate $\\int_0^3 x\\sqrt{x + 1}\\,dx$.",
      "choices": [
        "$\\frac{124}{15}$",
        "$\\frac{58}{15}$",
        "$\\frac{62}{5}$",
        "$\\frac{116}{15}$"
      ],
      "answerIndex": 3,
      "solution": "Let $u = x + 1$, so $x = u - 1$ and $du = dx$. Limits: $u(0)=1$, $u(3)=4$. Then $\\int_1^4 (u-1)u^{1/2}\\,du = \\int_1^4 (u^{3/2} - u^{1/2})\\,du = \\left[\\frac{2}{5}u^{5/2} - \\frac{2}{3}u^{3/2}\\right]_1^4 = \\frac{2}{5}(32 - 1) - \\frac{2}{3}(8 - 1) = \\frac{62}{5} - \\frac{14}{3} = \\frac{116}{15}$.",
      "calculatorTip": "Check: `116/15 = 7.7333`, matching `int(x*sqrt(x+1), x, 0, 3)`.",
      "trap": "Choice A adds instead of subtracting at $u=1$; Choice B drops the factor of $2$ in $2/5$ and $2/3$; Choice C drops the $-u^{1/2}$ term.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "algebraic",
        "calc2",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-016"
    },
    {
      "id": "w2m2-017",
      "number": 17,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Complete the Square to Arctan",
      "sourceTag": "REE Calc 2 — Inverse Trig",
      "prompt": "Evaluate $\\int_0^2 \\frac{dx}{x^2 + 4x + 8}$.",
      "choices": [
        "$\\frac{1}{2}\\left(\\arctan 2 - \\frac{\\pi}{4}\\right)$",
        "$\\frac{1}{2}\\ln\\left(\\frac{5}{2}\\right)$",
        "$\\frac{1}{4}\\left(\\arctan 2 - \\frac{\\pi}{4}\\right)$",
        "$\\arctan 2 - \\frac{\\pi}{4}$"
      ],
      "answerIndex": 0,
      "solution": "Complete the square: $x^2 + 4x + 8 = (x + 2)^2 + 2^2$. Using $\\int \\frac{du}{u^2 + a^2} = \\frac{1}{a}\\arctan\\left(\\frac{u}{a}\\right)$ with $a = 2$: $\\left[\\frac{1}{2}\\arctan\\left(\\frac{x+2}{2}\\right)\\right]_0^2 = \\frac{1}{2}(\\arctan 2 - \\arctan 1) = \\frac{1}{2}\\left(\\arctan 2 - \\frac{\\pi}{4}\\right)$.",
      "calculatorTip": "In RAD mode, `0.5*(atan(2) - pi/4) = 0.160875`, matching numerical integration.",
      "trap": "Choice B forgets the $1/a = 1/2$ factor; Choice C uses $1/a^2 = 1/4$; Choice D wrongly applies a logarithm.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "completing-square",
        "inverse-trig",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-017"
    },
    {
      "id": "w2m2-018",
      "number": 18,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Scaled Arcsine Integral",
      "sourceTag": "REE Calc 2 — Inverse Trig",
      "prompt": "Evaluate $\\int_0^{3/2} \\frac{dx}{\\sqrt{9 - 4x^2}}$.",
      "choices": [
        "$\\frac{\\pi}{12}$",
        "$\\frac{\\pi}{6}$",
        "$\\frac{\\pi}{4}$",
        "$\\frac{\\pi}{2}$"
      ],
      "answerIndex": 2,
      "solution": "Rewrite $\\sqrt{9 - 4x^2} = \\sqrt{3^2 - (2x)^2}$. Let $u = 2x$, so $du = 2\\,dx$ ($dx = \\frac{1}{2}du$). Then $\\frac{1}{2}\\int_0^3 \\frac{du}{\\sqrt{9 - u^2}} = \\frac{1}{2}\\left[\\arcsin\\left(\\frac{u}{3}\\right)\\right]_0^3 = \\frac{1}{2}\\left(\\frac{\\pi}{2} - 0\\right) = \\frac{\\pi}{4}$.",
      "calculatorTip": "Check in RAD mode: `int(1/sqrt(9 - 4*x^2), x, 0, 1.5) = 0.7854` = $\\pi/4$.",
      "trap": "Choice B omits the $1/2$ from $u = 2x$; Choice C divides by $a = 3$ (wrongly using $\\arctan$ rule's $1/a$); Choice D divides by both $2$ and $3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "inverse-trig",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-018"
    },
    {
      "id": "w2m2-019",
      "number": 19,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Average Value of Sine-Squared",
      "sourceTag": "REE Calc 2 — Average Value",
      "prompt": "Find the average value of $f(x) = \\sin^2 x$ on the interval $[0, \\pi]$.",
      "choices": [
        "$\\frac{1}{2}$",
        "$\\frac{\\pi}{2}$",
        "$\\frac{1}{\\pi}$",
        "$\\frac{2}{\\pi}$"
      ],
      "answerIndex": 0,
      "solution": "Using the half-angle identity $\\sin^2 x = \\frac{1 - \\cos(2x)}{2}$, we get $f_{\\text{avg}} = \\frac{1}{\\pi}\\int_0^{\\pi} \\frac{1 - \\cos(2x)}{2}\\,dx = \\frac{1}{\\pi}\\left[\\frac{x}{2} - \\frac{\\sin(2x)}{4}\\right]_0^{\\pi} = \\frac{1}{\\pi}\\left(\\frac{\\pi}{2}\\right) = \\frac{1}{2}$.",
      "calculatorTip": "Recall AC RMS intuition: average of $\\sin^2(\\theta)$ over any half or full period is always $0.5$.",
      "trap": "Choice B forgets to divide by interval length $\\pi$; Choice C integrates $\\sin^2 x$ incorrectly as $1$; Choice D is the average of $\\sin x$ (not $\\sin^2 x$) on $[0, \\pi]$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "average-value",
        "calc2",
        "subtopic:Method Selection & FTC",
        "trig-integral"
      ],
      "variantGroupId": "solo-w2m2-019"
    },
    {
      "id": "w2m2-020",
      "number": 20,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Total Distance Computation",
      "sourceTag": "REE Calc 2 — FTC Applications",
      "prompt": "An object moves along a line with velocity $v(t) = 6t - 12\\text{ m/s}$ from $t = 0$ to $t = 5\\text{ s}$. Find the total distance traveled.",
      "choices": [
        "$15\\text{ m}$",
        "$27\\text{ m}$",
        "$39\\text{ m}$",
        "$12\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Set $v(t) = 0 \\implies t = 2$. On $[0, 2]$, $v(t) \\le 0$, so distance is $\\int_0^2 (12 - 6t)\\,dt = [12t - 3t^2]_0^2 = 12\\text{ m}$. On $[2, 5]$, $v(t) \\ge 0$, so distance is $\\int_2^5 (6t - 12)\\,dt = [3t^2 - 12t]_2^5 = 15 - (-12) = 27\\text{ m}$. Total distance $= 12 + 27 = 39\\text{ m}$.",
      "calculatorTip": "Graphing $v(t) = 6t - 12$ forms two triangles: $\\frac{1}{2}(2)(12) + \\frac{1}{2}(3)(18) = 12 + 27 = 39$.",
      "trap": "Choice B ($15$) computes net displacement $27 - 12 = 15$; Choice C ($27$) ignores $[0, 2]$; Choice D ($12$) ignores $[2, 5]$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "ftc",
        "subtopic:Method Selection & FTC",
        "total-distance"
      ],
      "variantGroupId": "solo-w2m2-020"
    },
    {
      "id": "w2m2-021",
      "number": 21,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Piecewise Definite Integral",
      "sourceTag": "REE Calc 2 — FTC Part 2",
      "prompt": "Let $f(x) = \\begin{cases} 2x, & x < 2 \\\\ x^2, & x \\ge 2 \\end{cases}$. Evaluate $\\int_0^4 f(x)\\,dx$.",
      "choices": [
        "$\\frac{64}{3}$",
        "$\\frac{76}{3}$",
        "$\\frac{68}{3}$",
        "$16$"
      ],
      "answerIndex": 2,
      "solution": "Split the integral at the boundary $x = 2$: $\\int_0^4 f(x)\\,dx = \\int_0^2 2x\\,dx + \\int_2^4 x^2\\,dx = [x^2]_0^2 + \\left[\\frac{x^3}{3}\\right]_2^4 = 4 + \\frac{64 - 8}{3} = 4 + \\frac{56}{3} = \\frac{68}{3}$.",
      "calculatorTip": "Add $4 + 56/3 = 22.6667$ to confirm.",
      "trap": "Choice B ($64/3$) uses $x^2$ on the entire $[0, 4]$; Choice C ($16$) uses $2x$ on the entire $[0, 4]$; Choice D ($76/3$) evaluates $4 + 64/3$ forgetting the lower limit $2^3/3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "ftc",
        "piecewise",
        "subtopic:Method Selection & FTC"
      ],
      "variantGroupId": "solo-w2m2-021"
    },
    {
      "id": "w2m2-022",
      "number": 22,
      "subtopic": "Method Selection & FTC",
      "category": "Computation",
      "twistType": "Split Numerator u-Sub + Arcsin",
      "sourceTag": "REE Calc 2 — Combined Technique",
      "prompt": "Evaluate $\\int_0^1 \\frac{x + 3}{\\sqrt{4 - x^2}}\\,dx$.",
      "choices": [
        "$\\sqrt{3} - 2 + \\frac{\\pi}{2}$",
        "$2 - \\sqrt{3} + \\frac{\\pi}{2}$",
        "$2 - \\sqrt{3} + \\frac{\\pi}{6}$",
        "$2 - \\sqrt{3} + \\frac{3\\pi}{4}$"
      ],
      "answerIndex": 1,
      "solution": "Split the numerator into two parts: $\\int_0^1 \\frac{x}{\\sqrt{4 - x^2}}\\,dx + 3\\int_0^1 \\frac{dx}{\\sqrt{4 - x^2}}$. The first uses $u = 4 - x^2$: $[-\\sqrt{4 - x^2}]_0^1 = -\\sqrt{3} + 2$. The second is $3[\\arcsin(x/2)]_0^1 = 3(\\frac{\\pi}{6} - 0) = \\frac{\\pi}{2}$. Total $= 2 - \\sqrt{3} + \\frac{\\pi}{2}$.",
      "calculatorTip": "Numerical value: `2 - sqrt(3) + pi/2 = 1.8387`, matching `int((x+3)/sqrt(4-x^2), x, 0, 1)`.",
      "trap": "Choice A reverses the sign of $2 - \\sqrt{3}$; Choice C forgets to multiply $\\pi/6$ by $3$; Choice D divides $\\arcsin(x/2)$ by $2$ unnecessarily.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Method Selection & FTC"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "inverse-trig",
        "subtopic:Method Selection & FTC",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-022"
    },
    {
      "id": "w2m2-023",
      "number": 23,
      "subtopic": "Integration Techniques",
      "category": "Concept/Twist",
      "twistType": "Wallis's Formula Even-Odd Trap",
      "sourceTag": "REE Calc 2 Core — Wallis's Formula",
      "prompt": "Why does $\\int_0^{\\pi/2} \\sin^4 x \\cos^3 x\\,dx$ NOT carry a factor of $\\frac{\\pi}{2}$ in Wallis's Formula, and what is its exact value?",
      "choices": [
        "Since $m + n = 7$ is odd, the integral is $0$ by symmetry over $[0, \\pi/2]$.",
        "Wallis's Formula only applies when $m = n$; here it requires triple-angle identities, giving $\\frac{4}{35}$.",
        "Because $m = 4$ is even, $\\alpha = \\frac{\\pi}{2}$ applies whenever either power is even, giving $\\frac{\\pi}{35}$.",
        "At least one exponent ($3$) is odd so $\\alpha = 1$, giving $\\frac{(3\\cdot 1)(2)}{7\\cdot 5\\cdot 3\\cdot 1}\\cdot 1 = \\frac{2}{35}$."
      ],
      "answerIndex": 3,
      "solution": "In Wallis's Formula $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx = \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots}\\cdot\\alpha$, the factor $\\alpha = \\frac{\\pi}{2}$ is used **only when BOTH $m$ and $n$ are even**. Here $n = 3$ is odd, so $\\alpha = 1$, giving $\\frac{(3\\cdot 1)(2)}{7\\cdot 5\\cdot 3\\cdot 1} = \\frac{2}{35}$.",
      "calculatorTip": "Check: `2/35 = 0.05714`, matching `int(sin(x)^4*cos(x)^3, x, 0, pi/2)` in RAD mode.",
      "trap": "Choice A confuses $[0, \\pi/2]$ with $[0, \\pi]$; Choice B restricts Wallis unnecessarily; Choice C multiplies by $\\pi/2$ when only one power is even.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "trig-integral",
        "wallis-formula"
      ],
      "variantGroupId": "solo-w2m2-023"
    },
    {
      "id": "w2m2-024",
      "number": 24,
      "subtopic": "Integration Techniques",
      "category": "Concept/Twist",
      "twistType": "Trig Sub Right-Triangle Back-Sub",
      "sourceTag": "REE Calc 2 Core — Trig Substitution",
      "prompt": "After substituting $x = 3\\sec\\theta$ into $\\int \\frac{\\sqrt{x^2 - 9}}{x}\\,dx$ (for $x > 3$), you obtain $3(\\tan\\theta - \\theta) + C$. How do you convert $\\tan\\theta$ back to $x$?",
      "choices": [
        "From $\\sin\\theta = \\frac{x}{3}$, the opposite side is $x$ and adjacent is $\\sqrt{9 - x^2}$, giving $\\frac{x}{\\sqrt{9-x^2}}$.",
        "From $\\sec\\theta = \\frac{x}{3}$ on a right triangle (hypotenuse $x$, adjacent $3$), $\\tan\\theta = \\frac{\\sqrt{x^2 - 9}}{3}$.",
        "Since $\\tan^2\\theta = \\sec^2\\theta + 1$, substitute $\\tan\\theta = \\frac{\\sqrt{x^2 + 9}}{3}$.",
        "Replace $\\tan\\theta$ directly with $\\frac{x}{3}$ and $\\theta$ with $\\arcsin(x/3)$."
      ],
      "answerIndex": 1,
      "solution": "With $x = 3\\sec\\theta$, $\\sec\\theta = \\frac{x}{3} = \\frac{\\text{hyp}}{\\text{adj}}$. By the Pythagorean theorem, the opposite side is $\\sqrt{x^2 - 9}$, so $\\tan\\theta = \\frac{\\text{opp}}{\\text{adj}} = \\frac{\\sqrt{x^2 - 9}}{3}$ and $\\theta = \\text{arcsec}(x/3)$.",
      "calculatorTip": "Always sketch the right triangle from your substitution ($\\sin, \\tan, \\sec$) before back-substituting!",
      "trap": "Choice A uses $\\sin\\theta$ instead of $\\sec\\theta$; Choice C flips the identity sign ($\\tan^2 = \\sec^2 - 1$, not $+1$); Choice D guesses without a triangle.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "back-substitution",
        "calc2",
        "subtopic:Integration Techniques",
        "trig-substitution"
      ],
      "variantGroupId": "solo-w2m2-024"
    },
    {
      "id": "w2m2-025",
      "number": 25,
      "subtopic": "Integration Techniques",
      "category": "Concept/Twist",
      "twistType": "Repeated Linear Factor Setup",
      "sourceTag": "REE Calc 2 Core — Partial Fractions",
      "prompt": "What is the correct partial fraction decomposition template for $\\frac{5x^2 + 2}{x(x - 1)^2(x^2 + 4)}$ over the reals?",
      "choices": [
        "$\\frac{A}{x} + \\frac{B}{(x - 1)^2} + \\frac{C}{x^2 + 4}$",
        "$\\frac{A}{x} + \\frac{B}{x - 1} + \\frac{C}{(x - 1)^2} + \\frac{Dx + E}{x^2 + 4}$",
        "$\\frac{A}{x} + \\frac{B}{x - 1} + \\frac{C}{x - 1} + \\frac{Dx + E}{x^2 + 4}$",
        "$\\frac{A}{x} + \\frac{B}{x - 1} + \\frac{Cx + D}{(x - 1)^2} + \\frac{E}{x^2 + 4}$"
      ],
      "answerIndex": 1,
      "solution": "A repeated linear factor $(x - 1)^2$ requires one term for each power up to $2$: $\\frac{B}{x-1} + \\frac{C}{(x-1)^2}$ (both with constant numerators). The irreducible quadratic $(x^2 + 4)$ requires a linear numerator $Dx + E$.",
      "calculatorTip": "Count the unknown constants ($A, B, C, D, E$ = 5): it must match the denominator degree $1 + 2 + 2 = 5$.",
      "trap": "Choice A omits both $\\frac{B}{x-1}$ and the $Dx$ term; Choice C duplicates $\\frac{B+C}{x-1}$; Choice D puts a linear numerator over $(x-1)^2$ and a constant over $x^2+4$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "method-selection",
        "partial-fractions",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-025"
    },
    {
      "id": "w2m2-026",
      "number": 26,
      "subtopic": "Integration Techniques",
      "category": "Concept/Twist",
      "twistType": "Secant-Tangent Pairing Strategy",
      "sourceTag": "REE Calc 2 Core — Trig Integrals",
      "prompt": "To evaluate $\\int \\tan^3 x \\sec^3 x\\,dx$, which factor should you peel off for $du$, and why does saving $\\sec^2 x\\,dx$ fail here?",
      "choices": [
        "Peel off $\\tan x\\,dx$ and set $u = \\sec^2 x$, which turns $\\tan^2 x$ into $u - 1$.",
        "Convert everything to $\\sin x$ and $\\cos x$, then apply Wallis's Formula directly.",
        "Peel off $\\sec^2 x\\,dx = d(\\tan x)$ and convert $\\sec x = \\sqrt{1 + \\tan^2 x}$ into a polynomial in $\\tan x$.",
        "Peel off $\\sec x \\tan x\\,dx = d(\\sec x)$ and convert remaining $\\tan^2 x = \\sec^2 x - 1$; saving $\\sec^2 x$ leaves an odd $\\sec x$ radical."
      ],
      "answerIndex": 3,
      "solution": "In $\\int \\tan^m x \\sec^n x\\,dx$: if $m$ is **odd**, peel off $\\sec x \\tan x\\,dx = du$ (with $u = \\sec x$) and convert the even $\\tan^{m-1}x$ using $\\tan^2 x = \\sec^2 x - 1$. Here $\\int \\tan^2 x \\sec^2 x (\\sec x \\tan x\\,dx) = \\int (u^2 - 1)u^2\\,du$. Saving $\\sec^2 x\\,dx$ leaves $\\sec^1 x$, which is $\\sqrt{1 + \\tan^2 x}$.",
      "calculatorTip": "Rule: even $\\sec$ power $\\to$ save $\\sec^2 x\\,dx$ ($u=\\tan x$); odd $\\tan$ power $\\to$ save $\\sec x \\tan x\\,dx$ ($u=\\sec x$).",
      "trap": "Choice B introduces a non-polynomial square root; Choice C only works on $[0, \\pi/2]$ for $\\sin/\\cos$; Choice D has the wrong differential ($d(\\sec^2 x) = 2\\sec^2 x\\tan x\\,dx$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "method-selection",
        "subtopic:Integration Techniques",
        "trig-integral"
      ],
      "variantGroupId": "solo-w2m2-026"
    },
    {
      "id": "w2m2-027",
      "number": 27,
      "subtopic": "Integration Techniques",
      "category": "Concept/Twist",
      "twistType": "Hidden Factor dv = dx in IBP",
      "sourceTag": "REE Calc 2 Core — Integration by Parts",
      "prompt": "Why does Integration by Parts work on $\\int \\arctan x\\,dx$ even though there appears to be only one function, and what is the resulting antiderivative?",
      "choices": [
        "Treat $dv = 1\\,dx$ ($v = x$) and $u = \\arctan x$; this yields $x\\arctan x - \\frac{1}{2}\\ln(1 + x^2) + C$.",
        "Integration by parts cannot evaluate $\\int \\arctan x\\,dx$; a trig substitution $x = \\tan\\theta$ is required.",
        "Treat $u = 1$ and $dv = \\arctan x\\,dx$, yielding $\\frac{1}{1 + x^2} + C$.",
        "Treat $dv = 1\\,dx$ ($v = x$) and $u = \\arctan x$, yielding $x\\arctan x + \\frac{1}{2}\\ln(1 + x^2) + C$."
      ],
      "answerIndex": 0,
      "solution": "Setting $u = \\arctan x$ ($du = \\frac{dx}{1+x^2}$) and $dv = dx$ ($v = x$) gives $x\\arctan x - \\int \\frac{x}{1+x^2}\\,dx = x\\arctan x - \\frac{1}{2}\\ln(1 + x^2) + C$.",
      "calculatorTip": "Same trick works for $\\int \\ln x\\,dx$, $\\int \\arcsin x\\,dx$, and $\\int \\text{arccos}\\,x\\,dx$: always set $dv = dx$!",
      "trap": "Choice B differentiates $\\arctan x$ instead of integrating; Choice C flips the minus sign in $uv - \\int v\\,du$; Choice D is false.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "integration-by-parts",
        "inverse-trig",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-027"
    },
    {
      "id": "w2m2-028",
      "number": 28,
      "subtopic": "Integration Techniques",
      "category": "Concept/Twist",
      "twistType": "Wallis Limit Symmetry Trap [0, π]",
      "sourceTag": "REE Calc 2 Core — Wallis's Formula",
      "prompt": "Without expanding, why is $\\int_0^{\\pi} \\sin^2 x \\cos^3 x\\,dx = 0$ even though Wallis's Formula on $[0, \\pi/2]$ gives $\\frac{2}{15}$?",
      "choices": [
        "The integrand is negative over the entire interval $[0, \\pi]$, so the signed area is $0$.",
        "Wallis's Formula doubles on $[0, \\pi]$ only when both exponents are odd; here $\\sin^2 x$ forces $0$.",
        "On $[0, \\pi]$, $\\sin(\\pi - x) = -\\sin x$, causing $\\sin^2 x$ to cancel out.",
        "On $[0, \\pi]$, $\\cos(\\pi - x) = -\\cos x$, so the odd power $\\cos^3 x$ makes $[\\pi/2, \\pi]$ exactly cancel $[0, \\pi/2]$."
      ],
      "answerIndex": 3,
      "solution": "Under $x \\mapsto \\pi - x$, $\\sin(\\pi - x) = +\\sin x$ while $\\cos(\\pi - x) = -\\cos x$. Since $\\cos^3 x$ has an **odd** exponent, the integrand flips sign across $x = \\frac{\\pi}{2}$, cancelling $[0, \\pi/2]$ with $[\\pi/2, \\pi]$ to give $0$. (Never blindly double $[0, \\pi/2]$!)",
      "calculatorTip": "Check parity around $\\pi/2$: $\\int_0^\\pi \\sin^m x \\cos^n x\\,dx = 0$ whenever $n$ is **odd**, and $2\\int_0^{\\pi/2}$ when $n$ is **even**.",
      "trap": "Choice B has the parity rule backwards; Choice C is false since $\\sin^2 x \\ge 0$; Choice D gets the sign of $\\sin(\\pi - x)$ wrong.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "symmetry",
        "wallis-formula"
      ],
      "variantGroupId": "solo-w2m2-028"
    },
    {
      "id": "w2m2-029",
      "number": 29,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Tabular Integration by Parts",
      "sourceTag": "REE Calc 2 — Integration by Parts",
      "prompt": "Evaluate $\\int_0^1 x^2 e^{3x}\\,dx$.",
      "choices": [
        "$\\frac{5e^3 + 2}{27}$",
        "$\\frac{5e^3 - 2}{27}$",
        "$\\frac{17e^3 - 2}{27}$",
        "$\\frac{e^3 - 2}{27}$"
      ],
      "answerIndex": 1,
      "solution": "Using Tabular Integration ($D$: $x^2, 2x, 2, 0$; $I$: $e^{3x}, \\frac{1}{3}e^{3x}, \\frac{1}{9}e^{3x}, \\frac{1}{27}e^{3x}$ with signs $+, -, +$): $\\left[e^{3x}\\left(\\frac{x^2}{3} - \\frac{2x}{9} + \\frac{2}{27}\\right)\\right]_0^1 = e^3\\left(\\frac{1}{3} - \\frac{2}{9} + \\frac{2}{27}\\right) - \\frac{2}{27} = \\frac{5e^3 - 2}{27}$.",
      "calculatorTip": "Check numerically: `(5*e^3 - 2)/27 = 3.6455`, matching `int(x^2*e^(3x), x, 0, 1)`.",
      "trap": "Choice A adds $+2/27$ at the lower limit $x=0$; Choice C adds all three terms ($9+6+2=17$); Choice D uses $+2x/9$ sign wrong ($9-6+2=5$ vs $9-6-2=1$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "integration-by-parts",
        "subtopic:Integration Techniques",
        "tabular"
      ],
      "variantGroupId": "solo-w2m2-029"
    },
    {
      "id": "w2m2-030",
      "number": 30,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Cyclic Integration by Parts",
      "sourceTag": "REE Calc 2 — Integration by Parts",
      "prompt": "Evaluate $\\int_0^{\\pi/2} e^x \\sin(2x)\\,dx$.",
      "choices": [
        "$\\frac{2\\left(e^{\\pi/2} + 1\\right)}{3}$",
        "$\\frac{2\\left(e^{\\pi/2} - 1\\right)}{5}$",
        "$\\frac{e^{\\pi/2} + 1}{5}$",
        "$\\frac{2\\left(e^{\\pi/2} + 1\\right)}{5}$"
      ],
      "answerIndex": 3,
      "solution": "Using the standard cyclic formula $\\int e^{ax}\\sin(bx)\\,dx = \\frac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2 + b^2}$ with $a=1, b=2$: $\\left[\\frac{e^x(\\sin 2x - 2\\cos 2x)}{5}\\right]_0^{\\pi/2} = \\frac{e^{\\pi/2}(0 - 2(-1)) - 1(0 - 2(1))}{5} = \\frac{2(e^{\\pi/2} + 1)}{5}$.",
      "calculatorTip": "In RAD mode, `int(e^x * sin(2*x), x, 0, pi/2) = 2.3242`, matching `2*(e^(pi/2)+1)/5`.",
      "trap": "Choice B subtracts $1$ instead of adding $+1$ from $-(-2)$; Choice C drops the factor $b=2$; Choice D uses $b^2 - a^2 = 3$ instead of $a^2 + b^2 = 5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "cyclic",
        "integration-by-parts",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-030"
    },
    {
      "id": "w2m2-031",
      "number": 31,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "IBP with Natural Log",
      "sourceTag": "REE Calc 2 — Integration by Parts",
      "prompt": "Evaluate $\\int_1^e x^2 \\ln x\\,dx$.",
      "choices": [
        "$\\frac{4e^3 + 1}{9}$",
        "$\\frac{e^3 + 1}{9}$",
        "$\\frac{2e^3 - 1}{9}$",
        "$\\frac{2e^3 + 1}{9}$"
      ],
      "answerIndex": 3,
      "solution": "Set $u = \\ln x$ ($du = \\frac{1}{x}dx$) and $dv = x^2 dx$ ($v = \\frac{x^3}{3}$). Then $\\left[\\frac{x^3}{3}\\ln x\\right]_1^e - \\int_1^e \\frac{x^2}{3}\\,dx = \\frac{e^3}{3} - \\left[\\frac{x^3}{9}\\right]_1^e = \\frac{e^3}{3} - \\frac{e^3}{9} + \\frac{1}{9} = \\frac{2e^3 + 1}{9}$.",
      "calculatorTip": "Check: `(2*e^3 + 1)/9 = 4.5746`, matching `int(x^2*ln(x), x, 1, e)`.",
      "trap": "Choice B drops the double negative $-(-1/9) = +1/9$; Choice C evaluates $e^3/3 - e^3/9$ as $e^3/9$; Choice D adds $e^3/3 + e^3/9$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "integration-by-parts",
        "logarithmic",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-031"
    },
    {
      "id": "w2m2-032",
      "number": 32,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "IBP of Inverse Sine",
      "sourceTag": "REE Calc 2 — Integration by Parts",
      "prompt": "Evaluate $\\int_0^1 \\arcsin x\\,dx$.",
      "choices": [
        "$\\frac{\\pi}{2} + 1$",
        "$\\frac{\\pi}{2} - 1$",
        "$1 - \\frac{\\pi}{2}$",
        "$\\frac{\\pi}{2}$"
      ],
      "answerIndex": 1,
      "solution": "Let $u = \\arcsin x$ ($du = \\frac{dx}{\\sqrt{1-x^2}}$) and $dv = dx$ ($v = x$). Then $\\left[x\\arcsin x\\right]_0^1 - \\int_0^1 \\frac{x}{\\sqrt{1-x^2}}\\,dx = \\frac{\\pi}{2} + \\left[\\sqrt{1-x^2}\\right]_0^1 = \\frac{\\pi}{2} + (0 - 1) = \\frac{\\pi}{2} - 1$.",
      "calculatorTip": "In RAD mode, `pi/2 - 1 = 0.5708`, matching `int(asin(x), x, 0, 1)`.",
      "trap": "Choice A forgets that $\\sqrt{1-x^2}$ is evaluated at lower limit $0$ with a minus sign; Choice C reverses the subtraction; Choice D drops the second integral.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "integration-by-parts",
        "inverse-trig",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-032"
    },
    {
      "id": "w2m2-033",
      "number": 33,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Wallis's Formula (Both Even)",
      "sourceTag": "REE Calc 2 — Wallis's Formula",
      "prompt": "Evaluate $\\int_0^{\\pi/2} \\sin^6 x \\cos^2 x\\,dx$.",
      "choices": [
        "$\\frac{15\\pi}{256}$",
        "$\\frac{5}{128}$",
        "$\\frac{5\\pi}{128}$",
        "$\\frac{5\\pi}{256}$"
      ],
      "answerIndex": 3,
      "solution": "Both $m = 6$ and $n = 2$ are even, so $\\alpha = \\frac{\\pi}{2}$. By Wallis's Formula: $\\frac{(5\\cdot 3\\cdot 1)(1)}{8\\cdot 6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{15}{384}\\cdot\\frac{\\pi}{2} = \\frac{5}{128}\\cdot\\frac{\\pi}{2} = \\frac{5\\pi}{256}$.",
      "calculatorTip": "Check in RAD mode: `5*pi/256 = 0.06136`, matching `int(sin(x)^6*cos(x)^2, x, 0, pi/2)`.",
      "trap": "Choice A fails to reduce $15/384 = 5/128$; Choice B omits $\\alpha = \\pi/2$; Choice C drops the `/2` in $\\pi/2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "trig-integral",
        "wallis-formula"
      ],
      "variantGroupId": "solo-w2m2-033"
    },
    {
      "id": "w2m2-034",
      "number": 34,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Scaled-Angle Wallis's Formula",
      "sourceTag": "REE Calc 2 — Wallis's Formula",
      "prompt": "Evaluate $\\int_0^{\\pi/6} \\sin^4(3x)\\,dx$.",
      "choices": [
        "$\\frac{\\pi}{16}$",
        "$\\frac{9\\pi}{16}$",
        "$\\frac{3\\pi}{16}$",
        "$\\frac{\\pi}{8}$"
      ],
      "answerIndex": 0,
      "solution": "Substitute $u = 3x$ ($dx = \\frac{1}{3}du$). Limits transform from $[0, \\pi/6]$ to $[0, \\pi/2]$! Applying Wallis's Formula for $\\sin^4 u$ ($m=4$ even): $\\frac{1}{3} \\cdot \\frac{3\\cdot 1}{4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{1}{3}\\cdot\\frac{3\\pi}{16} = \\frac{\\pi}{16}$.",
      "calculatorTip": "Always check the angle multiplier: $\\int_0^{\\pi/(2k)} f(kx)\\,dx = \\frac{1}{k}\\int_0^{\\pi/2} f(u)\\,du$.",
      "trap": "Choice B omits the $1/3$ factor from $du = 3\\,dx$; Choice C drops $\\pi/2$ or misses $1/2$; Choice D multiplies by $3$ instead of dividing by $3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "u-substitution",
        "wallis-formula"
      ],
      "variantGroupId": "solo-w2m2-034"
    },
    {
      "id": "w2m2-035",
      "number": 35,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Tangent-Secant Integral",
      "sourceTag": "REE Calc 2 — Trig Integrals",
      "prompt": "Evaluate $\\int_0^{\\pi/4} \\tan^2 x \\sec^4 x\\,dx$.",
      "choices": [
        "$\\frac{4}{15}$",
        "$\\frac{1}{3}$",
        "$\\frac{2}{15}$",
        "$\\frac{8}{15}$"
      ],
      "answerIndex": 3,
      "solution": "Since $\\sec^4 x$ has an even power, peel off $\\sec^2 x\\,dx = d(\\tan x)$ and write $\\sec^2 x = 1 + \\tan^2 x$. With $u = \\tan x$ ($u(0)=0, u(\\pi/4)=1$): $\\int_0^1 u^2(1 + u^2)\\,du = \\left[\\frac{u^3}{3} + \\frac{u^5}{5}\\right]_0^1 = \\frac{1}{3} + \\frac{1}{5} = \\frac{8}{15}$.",
      "calculatorTip": "In RAD mode, `8/15 = 0.5333`, matching `int(tan(x)^2 / cos(x)^4, x, 0, pi/4)`.",
      "trap": "Choice A halves the sum; Choice B forgets the $+u^4$ term; Choice C subtracts $1/3 - 1/5 = 2/15$ (using $\\tan^2 - 1$ instead of $\\tan^2 + 1$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "tan-sec",
        "trig-integral"
      ],
      "variantGroupId": "solo-w2m2-035"
    },
    {
      "id": "w2m2-036",
      "number": 36,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Product-to-Sum Trig Integral",
      "sourceTag": "REE Calc 2 — Trig Integrals",
      "prompt": "Evaluate $\\int_0^{\\pi/2} \\sin(3x)\\cos x\\,dx$.",
      "choices": [
        "$\\frac{1}{2}$",
        "$1$",
        "$\\frac{3}{4}$",
        "$\\frac{1}{4}$"
      ],
      "answerIndex": 0,
      "solution": "Use $\\sin A \\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)]$: $\\frac{1}{2}\\int_0^{\\pi/2} (\\sin 4x + \\sin 2x)\\,dx = \\frac{1}{2}\\left[-\\frac{\\cos 4x}{4} - \\frac{\\cos 2x}{2}\\right]_0^{\\pi/2} = \\frac{1}{2}\\left[\\left(-\\frac{1}{4} + \\frac{1}{2}\\right) - \\left(-\\frac{1}{4} - \\frac{1}{2}\\right)\\right] = \\frac{1}{2}(1) = \\frac{1}{2}$.",
      "calculatorTip": "In RAD mode, `int(sin(3*x)*cos(x), x, 0, pi/2) = 0.5`.",
      "trap": "Choice B omits the $\\frac{1}{2}$ in the product-to-sum identity; Choice C drops the $\\sin(2x)$ term; Choice D miscalculates $\\cos(2\\pi) = -1$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "product-to-sum",
        "subtopic:Integration Techniques",
        "trig-integral"
      ],
      "variantGroupId": "solo-w2m2-036"
    },
    {
      "id": "w2m2-037",
      "number": 37,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Trig Sub Sine Form",
      "sourceTag": "REE Calc 2 — Trig Substitution",
      "prompt": "Evaluate $\\int_0^1 \\sqrt{4 - x^2}\\,dx$.",
      "choices": [
        "$\\sqrt{3} + \\frac{\\pi}{3}$",
        "$\\frac{\\sqrt{3}}{2} + \\frac{\\pi}{3}$",
        "$\\frac{\\sqrt{3}}{2} + \\frac{2\\pi}{3}$",
        "$\\frac{\\sqrt{3}}{2} + \\frac{\\pi}{6}$"
      ],
      "answerIndex": 1,
      "solution": "Let $x = 2\\sin\\theta$ ($dx = 2\\cos\\theta\\,d\\theta$, $\\theta \\in [0, \\pi/6]$). Then $\\int_0^{\\pi/6} 4\\cos^2\\theta\\,d\\theta = 2\\int_0^{\\pi/6} (1 + \\cos 2\\theta)\\,d\\theta = [2\\theta + \\sin 2\\theta]_0^{\\pi/6} = \\frac{\\pi}{3} + \\sin\\frac{\\pi}{3} = \\frac{\\pi}{3} + \\frac{\\sqrt{3}}{2}$.",
      "calculatorTip": "In RAD mode, `sqrt(3)/2 + pi/3 = 1.9132`, matching `int(sqrt(4-x^2), x, 0, 1)`.",
      "trap": "Choice A forgets the $1/2$ in the double-angle identity; Choice C uses $4\\theta$ instead of $2\\theta$; Choice D forgets the factor of $2$ on $\\theta$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "sine-sub",
        "subtopic:Integration Techniques",
        "trig-substitution"
      ],
      "variantGroupId": "solo-w2m2-037"
    },
    {
      "id": "w2m2-038",
      "number": 38,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Trig Sub Tangent Form",
      "sourceTag": "REE Calc 2 — Trig Substitution",
      "prompt": "Evaluate $\\int_0^3 \\frac{dx}{(x^2 + 9)^{3/2}}$.",
      "choices": [
        "$\\frac{1}{9}$",
        "$\\frac{\\sqrt{2}}{18}$",
        "$\\frac{\\sqrt{2}}{9}$",
        "$\\frac{\\sqrt{2}}{6}$"
      ],
      "answerIndex": 1,
      "solution": "Let $x = 3\\tan\\theta$ ($dx = 3\\sec^2\\theta\\,d\\theta$, $(x^2+9)^{3/2} = 27\\sec^3\\theta$, $\\theta \\in [0, \\pi/4]$). The integral becomes $\\frac{3}{27}\\int_0^{\\pi/4} \\cos\\theta\\,d\\theta = \\frac{1}{9}[\\sin\\theta]_0^{\\pi/4} = \\frac{1}{9}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2}}{18}$.",
      "calculatorTip": "Check numerically: `sqrt(2)/18 = 0.07857`, matching `int(1/(x^2+9)^1.5, x, 0, 3)`.",
      "trap": "Choice A forgets $\\sin(\\pi/4)$; Choice C drops the $1/2$ in $\\sin(\\pi/4) = \\sqrt{2}/2$; Choice D uses $dx = 9\\sec^2\\theta\\,d\\theta$ wrongly.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "tangent-sub",
        "trig-substitution"
      ],
      "variantGroupId": "solo-w2m2-038"
    },
    {
      "id": "w2m2-039",
      "number": 39,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Trig Sub Secant Form",
      "sourceTag": "REE Calc 2 — Trig Substitution",
      "prompt": "Evaluate $\\int_2^4 \\frac{dx}{x^2 \\sqrt{x^2 - 4}}$.",
      "choices": [
        "$\\frac{\\sqrt{3}}{8}$",
        "$\\frac{\\sqrt{3}}{4}$",
        "$\\frac{\\sqrt{3}}{16}$",
        "$\\frac{1}{4}$"
      ],
      "answerIndex": 0,
      "solution": "Let $x = 2\\sec\\theta$ ($dx = 2\\sec\\theta\\tan\\theta\\,d\\theta$, $\\sqrt{x^2-4} = 2\\tan\\theta$). Limits: $x=2 \\to \\theta=0$, $x=4 \\to \\theta=\\frac{\\pi}{3}$. Then $\\int_0^{\\pi/3} \\frac{2\\sec\\theta\\tan\\theta\\,d\\theta}{4\\sec^2\\theta \\cdot 2\\tan\\theta} = \\frac{1}{4}\\int_0^{\\pi/3} \\cos\\theta\\,d\\theta = \\frac{1}{4}\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{8}$.",
      "calculatorTip": "Check numerically: `sqrt(3)/8 = 0.2165`, matching `int(1/(x^2*sqrt(x^2-4)), x, 2, 4)`.",
      "trap": "Choice B forgets the $1/2$ in $\\sin(\\pi/3) = \\sqrt{3}/2$; Choice C divides by $8$ instead of $4$; Choice D uses $\\sin(\\pi/6)$ instead of $\\sin(\\pi/3)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "secant-sub",
        "subtopic:Integration Techniques",
        "trig-substitution"
      ],
      "variantGroupId": "solo-w2m2-039"
    },
    {
      "id": "w2m2-040",
      "number": 40,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Partial Fractions Distinct Linear",
      "sourceTag": "REE Calc 2 — Partial Fractions",
      "prompt": "Evaluate $\\int_3^5 \\frac{5x - 1}{x^2 - x - 2}\\,dx$.",
      "choices": [
        "$\\ln\\left(\\frac{81}{4}\\right)$",
        "$\\ln\\left(\\frac{243}{16}\\right)$",
        "$\\ln\\left(\\frac{27}{4}\\right)$",
        "$\\ln\\left(\\frac{243}{4}\\right)$"
      ],
      "answerIndex": 3,
      "solution": "Factor $x^2 - x - 2 = (x - 2)(x + 1)$ and decompose $\\frac{5x - 1}{(x-2)(x+1)} = \\frac{3}{x-2} + \\frac{2}{x+1}$. Integrating from $3$ to $5$: $[3\\ln(x-2) + 2\\ln(x+1)]_3^5 = (3\\ln 3 + 2\\ln 6) - (3\\ln 1 + 2\\ln 4) = \\ln\\left(\\frac{3^3 \\cdot 6^2}{4^2}\\right) = \\ln\\left(\\frac{27 \\cdot 36}{16}\\right) = \\ln\\left(\\frac{243}{4}\\right)$.",
      "calculatorTip": "Check: `ln(243/4) = 4.1068`, matching `int((5*x-1)/(x^2-x-2), x, 3, 5)`.",
      "trap": "Choice B forgets the $2\\ln 6$ term; Choice C forgets to reduce $36/16 = 9/4$ and drops a factor; Choice D solves $A=2, B=3$ swapped.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "distinct-linear",
        "partial-fractions",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-040"
    },
    {
      "id": "w2m2-041",
      "number": 41,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Partial Fractions Repeated Linear",
      "sourceTag": "REE Calc 2 — Partial Fractions",
      "prompt": "Evaluate $\\int_0^1 \\frac{3x + 5}{(x + 1)^2}\\,dx$.",
      "choices": [
        "$3\\ln 2 + 2$",
        "$3\\ln 2 - 3$",
        "$3\\ln 2 - 1$",
        "$3\\ln 2 + 1$"
      ],
      "answerIndex": 3,
      "solution": "Decompose $\\frac{3x + 5}{(x + 1)^2} = \\frac{3}{x + 1} + \\frac{2}{(x + 1)^2}$. Integrating from $0$ to $1$: $\\left[3\\ln(x + 1) - \\frac{2}{x + 1}\\right]_0^1 = (3\\ln 2 - 1) - (0 - 2) = 3\\ln 2 + 1$.",
      "calculatorTip": "Check: `3*ln(2) + 1 = 3.0794`, matching `int((3*x+5)/(x+1)^2, x, 0, 1)`.",
      "trap": "Choice B forgets the lower-limit $-(-2)$ sign; Choice C omits $-2/(1+1) = -1$ at $x=1$; Choice D integrates $+2/(x+1)^2$ with a $+$ sign instead of $-$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "partial-fractions",
        "repeated-linear",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-041"
    },
    {
      "id": "w2m2-042",
      "number": 42,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Partial Fractions Irreducible Quadratic",
      "sourceTag": "REE Calc 2 — Partial Fractions",
      "prompt": "Evaluate $\\int_0^1 \\frac{3x^2 + 3x + 2}{(x + 1)(x^2 + 1)}\\,dx$.",
      "choices": [
        "$\\frac{3}{2}\\ln 2 + \\frac{\\pi}{4}$",
        "$2\\ln 2 + \\frac{\\pi}{4}$",
        "$2\\ln 2 + \\frac{\\pi}{2}$",
        "$\\ln 2 + \\frac{\\pi}{4}$"
      ],
      "answerIndex": 1,
      "solution": "Decompose $\\frac{3x^2 + 3x + 2}{(x+1)(x^2+1)} = \\frac{1}{x+1} + \\frac{2x + 1}{x^2 + 1} = \\frac{1}{x+1} + \\frac{2x}{x^2+1} + \\frac{1}{x^2+1}$. Integrating on $[0, 1]$: $[\\ln(x+1) + \\ln(x^2+1) + \\arctan x]_0^1 = \\ln 2 + \\ln 2 + \\frac{\\pi}{4} = 2\\ln 2 + \\frac{\\pi}{4}$.",
      "calculatorTip": "Check in RAD mode: `2*ln(2) + pi/4 = 2.1717`, matching numerical integration.",
      "trap": "Choice A uses $\\frac{1}{2}\\ln(x^2+1)$ instead of $\\ln(x^2+1)$; Choice C forgets $\\arctan(1) = \\pi/4$ is not $\\pi/2$; Choice D drops $\\ln(x^2 + 1)$ or misses the $2x$ term.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "irreducible-quadratic",
        "partial-fractions",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-042"
    },
    {
      "id": "w2m2-043",
      "number": 43,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Long Division + Partial Fractions",
      "sourceTag": "REE Calc 2 — Partial Fractions",
      "prompt": "Evaluate $\\int_2^3 \\frac{x^2}{x^2 - 1}\\,dx$.",
      "choices": [
        "$1 + \\ln\\left(\\frac{3}{2}\\right)$",
        "$1 - \\frac{1}{2}\\ln\\left(\\frac{3}{2}\\right)$",
        "$1 + \\frac{1}{2}\\ln\\left(\\frac{3}{2}\\right)$",
        "$\\frac{1}{2}\\ln\\left(\\frac{3}{2}\\right)$"
      ],
      "answerIndex": 2,
      "solution": "Since $\\deg(\\text{num}) = \\deg(\\text{den}) = 2$, divide first: $\\frac{x^2}{x^2 - 1} = 1 + \\frac{1}{x^2 - 1} = 1 + \\frac{1}{2}\\left(\\frac{1}{x-1} - \\frac{1}{x+1}\\right)$. Integrating from $2$ to $3$: $[x]_2^3 + \\frac{1}{2}\\left[\\ln\\frac{x-1}{x+1}\\right]_2^3 = 1 + \\frac{1}{2}\\left(\\ln\\frac{1}{2} - \\ln\\frac{1}{3}\\right) = 1 + \\frac{1}{2}\\ln\\left(\\frac{3}{2}\\right)$.",
      "calculatorTip": "Check: `1 + 0.5*ln(1.5) = 1.2027`, matching `int(x^2/(x^2-1), x, 2, 3)`.",
      "trap": "Choice A omits $\\frac{1}{2}$ in $\\frac{1}{x^2 - 1}$; Choice B reverses the log subtraction; Choice D forgets the quotient $1$ from polynomial division.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "long-division",
        "partial-fractions",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-043"
    },
    {
      "id": "w2m2-044",
      "number": 44,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Square-Root Rationalizing Sub",
      "sourceTag": "REE Calc 2 — Rationalizing Sub",
      "prompt": "Evaluate $\\int_1^4 \\frac{dx}{\\sqrt{x} + 1}$.",
      "choices": [
        "$2 - 2\\ln\\left(\\frac{3}{2}\\right)$",
        "$2 + 2\\ln\\left(\\frac{3}{2}\\right)$",
        "$1 - \\ln\\left(\\frac{3}{2}\\right)$",
        "$2 - \\ln\\left(\\frac{3}{2}\\right)$"
      ],
      "answerIndex": 0,
      "solution": "Let $u = \\sqrt{x}$, so $x = u^2$ and $dx = 2u\\,du$, with $u(1) = 1$ and $u(4) = 2$. Then $\\int_1^2 \\frac{2u}{u + 1}\\,du = 2\\int_1^2 \\left(1 - \\frac{1}{u + 1}\\right)\\,du = 2[u - \\ln(u+1)]_1^2 = 2\\left(1 - \\ln\\frac{3}{2}\\right) = 2 - 2\\ln\\left(\\frac{3}{2}\\right)$.",
      "calculatorTip": "Check: `2 - 2*ln(1.5) = 1.1891`, matching `int(1/(sqrt(x)+1), x, 1, 4)`.",
      "trap": "Choice B uses $+1/(u+1)$ after long division; Choice C drops the factor of $2$ from $dx = 2u\\,du$; Choice D forgets to distribute $2$ onto $\\ln(3/2)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "long-division",
        "rationalizing-sub",
        "subtopic:Integration Techniques"
      ],
      "variantGroupId": "solo-w2m2-044"
    },
    {
      "id": "w2m2-045",
      "number": 45,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Hyperbolic Substitution",
      "sourceTag": "REE Calc 2 — Hyperbolic Integrals",
      "prompt": "Evaluate $\\int_0^{\\ln 2} \\sinh x \\cosh^2 x\\,dx$.",
      "choices": [
        "$\\frac{125}{192}$",
        "$\\frac{63}{192}$",
        "$\\frac{61}{192}$",
        "$\\frac{61}{64}$"
      ],
      "answerIndex": 2,
      "solution": "Let $u = \\cosh x$, so $du = \\sinh x\\,dx$ (note: $\\frac{d}{dx}(\\cosh x) = +\\sinh x$). At $x = 0$, $u = 1$; at $x = \\ln 2$, $u = \\frac{e^{\\ln 2} + e^{-\\ln 2}}{2} = \\frac{2 + 1/2}{2} = \\frac{5}{4}$. Thus $\\int_1^{5/4} u^2\\,du = \\frac{(5/4)^3 - 1^3}{3} = \\frac{125/64 - 1}{3} = \\frac{61}{192}$.",
      "calculatorTip": "Check: `61/192 = 0.3177`, matching `int(sinh(x)*cosh(x)^2, x, 0, ln(2))`.",
      "trap": "Choice A forgets to subtract $1^3$ at lower limit $x=0$; Choice B uses a wrong value at $u = \\cosh(\\ln 2)$; Choice D forgets the $1/3$ from integrating $u^2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "hyperbolic",
        "subtopic:Integration Techniques",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-045"
    },
    {
      "id": "w2m2-046",
      "number": 46,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Odd Cosine Power with Radical",
      "sourceTag": "REE Calc 2 — Trig Integrals",
      "prompt": "Evaluate $\\int_0^{\\pi/2} \\cos^3 x \\sqrt{\\sin x}\\,dx$.",
      "choices": [
        "$\\frac{2}{3}$",
        "$\\frac{8}{21}$",
        "$\\frac{4}{21}$",
        "$\\frac{20}{21}$"
      ],
      "answerIndex": 1,
      "solution": "Peel off $\\cos x\\,dx = du$ with $u = \\sin x$, and replace $\\cos^2 x = 1 - u^2$. Limits: $u(0)=0, u(\\pi/2)=1$. Then $\\int_0^1 (1 - u^2)u^{1/2}\\,du = \\left[\\frac{2}{3}u^{3/2} - \\frac{2}{7}u^{7/2}\\right]_0^1 = \\frac{2}{3} - \\frac{2}{7} = \\frac{8}{21}$.",
      "calculatorTip": "In RAD mode, `8/21 = 0.38095`, matching `int(cos(x)^3*sqrt(sin(x)), x, 0, pi/2)`.",
      "trap": "Choice A drops the $-u^2$ term; Choice C halves the result; Choice D adds $\\frac{2}{3} + \\frac{2}{7} = \\frac{20}{21}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "trig-integral",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-046"
    },
    {
      "id": "w2m2-047",
      "number": 47,
      "subtopic": "Integration Techniques",
      "category": "Computation",
      "twistType": "Conjugate Multiplication Trig",
      "sourceTag": "REE Calc 2 — Trig Integrals",
      "prompt": "Evaluate $\\int_0^{\\pi/2} \\frac{dx}{1 + \\sin x}$.",
      "choices": [
        "$\\frac{1}{2}$",
        "$1$",
        "$\\frac{\\pi}{2}$",
        "$2$"
      ],
      "answerIndex": 1,
      "solution": "Multiply numerator and denominator by $(1 - \\sin x)$: $\\frac{1 - \\sin x}{\\cos^2 x} = \\sec^2 x - \\sec x\\tan x$. Its antiderivative is $\\tan x - \\sec x = \\frac{\\sin x - 1}{\\cos x}$. As $x \\to \\frac{\\pi}{2}^-$, L'Hôpital gives $\\frac{\\cos x}{-\\sin x} \\to 0$; at $x = 0$, $\\frac{0 - 1}{1} = -1$. Thus $0 - (-1) = 1$.",
      "calculatorTip": "Verify with Weierstrass $t = \\tan(x/2)$: $\\int_0^1 \\frac{2\\,dt}{(1+t)^2} = \\left[-\\frac{2}{1+t}\\right]_0^1 = -1 + 2 = 1$.",
      "trap": "Choice A omits subtracting at $0$ or misreads $2/(1+t)$; Choice C confuses with $\\pi/2$; Choice D drops the factor $2$ in $dx = \\frac{2\\,dt}{1+t^2}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Integration Techniques"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Integration Techniques",
        "trig-integral",
        "weierstrass"
      ],
      "variantGroupId": "solo-w2m2-047"
    },
    {
      "id": "w2m2-048",
      "number": 48,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "p-Integral Type I vs Type II Flip",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "Why does $\\int_1^{\\infty} \\frac{dx}{x^{1/2}}$ diverge while $\\int_0^1 \\frac{dx}{x^{1/2}}$ converges, and what is the convergence condition on $p$ for each interval?",
      "choices": [
        "Both intervals converge when $p > 1$ because $x^{-p}$ must decay faster than $1/x$ everywhere.",
        "$\\int_1^{\\infty} x^{-p}\\,dx$ converges for $p < 1$, whereas $\\int_0^1 x^{-p}\\,dx$ converges for $p > 1$.",
        "$\\int_1^{\\infty} x^{-p}\\,dx$ needs $p > 1$ (tail decays fast enough), whereas $\\int_0^1 x^{-p}\\,dx$ needs $p < 1$ (pole at $0$ is integrable).",
        "Both intervals converge when $p < 1$ because fractional powers always have finite area."
      ],
      "answerIndex": 2,
      "solution": "For $p \\ne 1$, the antiderivative is $\\frac{x^{1-p}}{1-p}$. On $[1, \\infty)$, $x^{1-p} \\to 0$ as $x \\to \\infty$ only if $1 - p < 0$, i.e., **$p > 1$**. On $(0, 1]$, $x^{1-p} \\to 0$ as $x \\to 0^+$ only if $1 - p > 0$, i.e., **$p < 1$**. (At $p = 1$, $\\ln x$ blows up at both $0^+$ and $\\infty$.)",
      "calculatorTip": "Memory check: $1/\\sqrt{x}$ ($p=1/2$) is fat at $\\infty$ (diverges) but thin near $0$ (converges, area $= 2$).",
      "trap": "Choices B and C apply one rule to both domains; Choice D reverses the inequalities.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "p-test",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-048"
    },
    {
      "id": "w2m2-049",
      "number": 49,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Interior Infinite Discontinuity Trap",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "A student applies FTC directly to $\\int_{-1}^{2} \\frac{dx}{x^2}$ and writes $\\left[-\\frac{1}{x}\\right]_{-1}^{2} = -\\frac{1}{2} - 1 = -\\frac{3}{2}$. Why is this completely wrong, and what is the true result?",
      "choices": [
        "The negative sign should be dropped because $1/x^2 > 0$, giving $+\\frac{3}{2}$ as the convergent area.",
        "Splitting at $x = 0$ cancels the left and right infinities by symmetry, so the integral converges to $0$.",
        "The antiderivative of $x^{-2}$ is $+x^{-1}$, so the true finite value is $+\\frac{3}{2}$.",
        "There is an infinite discontinuity at $x = 0 \\in [-1, 2]$; splitting at $0$ gives two divergent $\\infty$ integrals, so it diverges."
      ],
      "answerIndex": 3,
      "solution": "FTC requires continuity on $[-1, 2]$, which fails at $x = 0$ ($1/x^2 \\to +\\infty$). Splitting into $\\int_{-1}^0 x^{-2}\\,dx + \\int_0^2 x^{-2}\\,dx$ shows both pieces diverge to $+\\infty$ (since $p = 2 \\ge 1$). A positive integrand can NEVER have a negative integral $-3/2$!",
      "calculatorTip": "Always check the denominator for zeros INSIDE $[a, b]$ before integrating!",
      "trap": "Choices A and C ignore the pole at $x=0$; Choice B confuses $1/x^2$ (both sides $+\\infty$) with Cauchy Principal Value.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "interior-pole",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-049"
    },
    {
      "id": "w2m2-050",
      "number": 50,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Doubly Infinite Limits (-inf to +inf)",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "Why does $\\int_{-\\infty}^{\\infty} x\\,dx$ **diverge** even though $\\lim_{R \\to \\infty} \\int_{-R}^{R} x\\,dx = 0$?",
      "choices": [
        "True convergence requires $\\int_{-\\infty}^0 x\\,dx$ and $\\int_0^{\\infty} x\\,dx$ to converge independently; here both diverge to $\\mp\\infty$.",
        "It diverges because $\\lim_{x\\to\\infty} x^2/2$ oscillates between $+\\infty$ and $-\\infty$.",
        "Because $x$ is odd, $\\int_{-\\infty}^{\\infty} x\\,dx$ actually converges to $0$ just like $\\int_{-a}^a x\\,dx = 0$.",
        "It diverges only because $0$ is included in the interval; $\\int_{-\\infty}^{-1} x\\,dx + \\int_1^{\\infty} x\\,dx$ converges."
      ],
      "answerIndex": 0,
      "solution": "By definition, $\\int_{-\\infty}^{\\infty} f(x)\\,dx = \\int_{-\\infty}^c f(x)\\,dx + \\int_c^{\\infty} f(x)\\,dx$ converges **only if BOTH separate limits exist finitely**. Here $\\int_0^{\\infty} x\\,dx = +\\infty$ and $\\int_{-\\infty}^0 x\\,dx = -\\infty$, so the integral diverges ($0$ is only its Cauchy Principal Value).",
      "calculatorTip": "Never use symmetric $[-R, R]$ limits to claim convergence of an improper integral on $(-\\infty, \\infty)$.",
      "trap": "Choice B confuses Cauchy Principal Value with true improper integral convergence; Choice C and D give false reasons.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "cauchy-principal-value",
        "improper-integrals",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-050"
    },
    {
      "id": "w2m2-051",
      "number": 51,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Comparison Test Direction Trap",
      "sourceTag": "REE Calc 2 Core — Comparison Test",
      "prompt": "To test whether $\\int_1^{\\infty} \\frac{1 + e^{-x}}{x}\\,dx$ converges or diverges, which comparison is valid and conclusive?",
      "choices": [
        "Compare with $\\frac{1}{x}$: since $\\frac{1 + e^{-x}}{x} > \\frac{1}{x}$ and $\\int_1^{\\infty} \\frac{1}{x}\\,dx$ diverges, the integral diverges.",
        "Compare with $\\frac{2}{x^2}$: since $\\frac{1 + e^{-x}}{x} \\le \\frac{2}{x}$ and $\\int_1^{\\infty} \\frac{dx}{x^2}$ converges, it converges.",
        "Since $\\lim_{x\\to\\infty} \\frac{1 + e^{-x}}{x} = 0$, the integral automatically converges by the $n$th-term test.",
        "Compare with $e^{-x}$: since $e^{-x} \\to 0$ faster than $1/x$, the integral converges to $1$."
      ],
      "answerIndex": 0,
      "solution": "For $x \\ge 1$, $e^{-x} > 0$, so $\\frac{1 + e^{-x}}{x} > \\frac{1}{x} > 0$. Because the smaller integral $\\int_1^{\\infty} \\frac{1}{x}\\,dx$ diverges ($p = 1$), the larger integral must also diverge.",
      "calculatorTip": "Comparison rules: **smaller** than convergent $\\implies$ converges; **larger** than divergent $\\implies$ diverges. Other directions are inconclusive!",
      "trap": "Choice B confuses $\\frac{2}{x}$ with $\\frac{2}{x^2}$ (wrong inequality); Choice C confuses $f(x)\\to 0$ (necessary, NOT sufficient!) with convergence; Choice D ignores the $1/x$ term.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "comparison-test",
        "improper-integrals",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-051"
    },
    {
      "id": "w2m2-052",
      "number": 52,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Limit Comparison Test Choice",
      "sourceTag": "REE Calc 2 Core — Comparison Test",
      "prompt": "Which benchmark $g(x)$ proves by the Limit Comparison Test that $\\int_1^{\\infty} \\frac{x^2 + 5}{\\sqrt{x^7 + 3x + 1}}\\,dx$ converges?",
      "choices": [
        "$g(x) = x^{-7/2}$ ($p = \\frac{7}{2} > 1$); the denominator degree determines convergence alone.",
        "$g(x) = x^{-1/2}$ ($p = \\frac{1}{2} < 1$); the ratio approaches $1$, so the integral diverges.",
        "$g(x) = x^{-1}$ ($p = 1$); any rational-radical integrand behaves like the harmonic integral.",
        "$g(x) = x^{-3/2}$ ($p = \\frac{3}{2} > 1$); the ratio approaches $1 > 0$, so both converge."
      ],
      "answerIndex": 3,
      "solution": "For large $x$, the numerator behaves like $x^2$ and the denominator behaves like $\\sqrt{x^7} = x^{7/2}$, so the integrand behaves like $\\frac{x^2}{x^{7/2}} = x^{-3/2}$. Since $\\lim_{x\\to\\infty} \\frac{f(x)}{x^{-3/2}} = 1 \\in (0, \\infty)$ and $\\int_1^{\\infty} x^{-3/2}\\,dx$ converges ($p = 3/2 > 1$), the integral converges.",
      "calculatorTip": "Take highest powers of numerator and denominator: $\\text{deg}_{\\text{den}} - \\text{deg}_{\\text{num}} = 3.5 - 2 = 1.5 > 1 \\implies$ converges!",
      "trap": "Choice B forgets to subtract numerator degree $2$; Choice C ignores numerator degree $2$; Choice D guesses $p=1$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "limit-comparison",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-052"
    },
    {
      "id": "w2m2-053",
      "number": 53,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Logarithmic Tail Convergence",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "Compare $\\int_2^{\\infty} \\frac{dx}{x \\ln x}$ and $\\int_2^{\\infty} \\frac{\\ln x}{x^2}\\,dx$. Which converges and why?",
      "choices": [
        "Only $\\int_2^{\\infty} \\frac{\\ln x}{x^2}\\,dx$ converges ($\\ln x$ grows slower than $x^{1/2}$, dominated by $x^{-3/2}$); $\\int_2^{\\infty} \\frac{dx}{x\\ln x}$ diverges like $\\ln(\\ln x)$.",
        "Both converge because both integrands approach $0$ monotonically as $x \\to \\infty$.",
        "Only $\\int_2^{\\infty} \\frac{dx}{x\\ln x}$ converges because $\\ln x$ in the denominator shrinks the integrand faster than $1/x$.",
        "Both diverge because $\\ln x \\to \\infty$ as $x \\to \\infty$, preventing decay faster than $1/x$."
      ],
      "answerIndex": 0,
      "solution": "For $\\int_2^{\\infty} \\frac{dx}{x\\ln x}$, $u = \\ln x$ gives $[\\ln(\\ln x)]_2^{\\infty} = \\infty$ (diverges). For $\\int_2^{\\infty} \\frac{\\ln x}{x^2}\\,dx$, integration by parts gives $\\left[-\\frac{\\ln x + 1}{x}\\right]_2^{\\infty} = \\frac{\\ln 2 + 1}{2}$ (converges).",
      "calculatorTip": "Hierarchy at $\\infty$: $\\ln x \\ll x^{\\epsilon} \\ll e^{kx}$, so $\\frac{\\ln x}{x^p}$ converges for every $p > 1$, while $\\frac{1}{x(\\ln x)^p}$ converges only for $p > 1$.",
      "trap": "Choice B thinks $1/(x\\ln x)$ shrinks fast enough; Choice C misses that $x^2$ beats $\\ln x$; Choice D mistakes $f(x)\\to 0$ for convergence.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "logarithmic",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-053"
    },
    {
      "id": "w2m2-054",
      "number": 54,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Type II Endpoint Pole Check",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "Why does $\\int_0^1 \\frac{dx}{\\sqrt{1 - x^2}}$ converge to $\\frac{\\pi}{2}$ despite blowing up to $\\infty$ at $x = 1$?",
      "choices": [
        "The integrand is actually bounded at $x = 1$ because $\\sqrt{1 - 1^2}$ cancels with $dx$.",
        "It converges because $1 - x^2$ has degree $2 > 1$, matching the $p > 1$ convergence rule.",
        "Near $x = 1$, $\\frac{1}{\\sqrt{1-x^2}} \\sim \\frac{1}{\\sqrt{2}(1-x)^{1/2}}$, which is an integrable $p = \\frac{1}{2} < 1$ singularity.",
        "Any function that blows up at an endpoint diverges; $\\frac{\\pi}{2}$ is only the Cauchy Principal Value."
      ],
      "answerIndex": 2,
      "solution": "At $x = 1$, $\\sqrt{1 - x^2} = \\sqrt{1 - x}\\sqrt{1 + x} \\approx \\sqrt{2}(1 - x)^{1/2}$. Since the singularity exponent is $p = \\frac{1}{2} < 1$, the Type II improper integral converges: $\\lim_{b\\to 1^-}[\\arcsin x]_0^b = \\frac{\\pi}{2}$.",
      "calculatorTip": "Check Type II pole exponent at $x = c$: $(x - c)^{-p}$ converges iff $p < 1$.",
      "trap": "Choice B denies the singularity; Choice C falsely claims all unbounded integrands diverge; Choice D applies the Type I $p > 1$ rule to a Type II pole.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals",
        "type-ii"
      ],
      "variantGroupId": "solo-w2m2-054"
    },
    {
      "id": "w2m2-055",
      "number": 55,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Zero-Limit Necessary Condition Trap",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "If $\\int_1^{\\infty} f(x)\\,dx$ converges and $f(x) \\ge 0$ is decreasing, must $\\lim_{x \\to \\infty} f(x) = 0$? What if $f(x)$ is NOT monotonic?",
      "choices": [
        "Yes in all cases: any convergent improper integral $\\int_1^{\\infty} f(x)\\,dx$ requires $\\lim_{x\\to\\infty} f(x) = 0$.",
        "No in all cases: even a decreasing positive function can converge while approaching $L > 0$.",
        "Yes if $f \\ge 0$ is decreasing; if non-monotonic, $f$ can have narrow spikes of height $1$ with finite total area, so $\\lim f(x)$ need not exist.",
        "Only if $f(x)$ is a rational function; exponential functions can converge without approaching $0$."
      ],
      "answerIndex": 2,
      "solution": "If $f(x) \\ge 0$ is decreasing and $\\lim_{x\\to\\infty} f(x) = L > 0$, then $\\int_1^\\infty f(x)\\,dx \\ge \\int_1^\\infty L\\,dx = \\infty$. However, without monotonicity, narrow spikes of width $2^{-n}$ and height $1$ at $x = n$ have finite total area $\\sum 2^{-n} = 1$ even though $\\lim_{x\\to\\infty} f(x)$ does not exist.",
      "calculatorTip": "Remember: $f(x) \\to 0$ is **NOT** sufficient for convergence (e.g. $1/x$), and for non-monotonic functions isn't even strictly necessary!",
      "trap": "Choice B misses the narrow-spike counterexample; Choice C violates $\\int L\\,dx = \\infty$; Choice D is false.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "conceptual",
        "improper-integrals",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-055"
    },
    {
      "id": "w2m2-056",
      "number": 56,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Gamma Integral Convergence",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "Does $\\int_0^{\\infty} x^5 e^{-0.01x}\\,dx$ converge or diverge, and why?",
      "choices": [
        "Diverges; at $x = 0$ the integrand is $0$, but $x^5$ makes the integral unbounded for $x > 100$.",
        "Converges only if $0.01x > 5$; otherwise the integrand remains positive and diverges.",
        "Diverges; $x^5$ grows faster than $e^{-0.01x}$ because the decay constant $0.01$ is less than $1$.",
        "Converges; exponential decay $e^{-0.01x}$ dominates any polynomial $x^n$ as $x \\to \\infty$ (Gamma integral $n! / a^{n+1}$)."
      ],
      "answerIndex": 3,
      "solution": "By L'Hôpital's Rule, $\\lim_{x\\to\\infty} \\frac{x^n}{e^{kx}} = 0$ for every $k > 0$ and $n > 0$. Thus $x^5 e^{-0.01x}$ decays exponentially to $0$ faster than $x^{-2}$, guaranteeing convergence to $\\frac{5!}{(0.01)^6}$.",
      "calculatorTip": "Gamma shortcut: $\\int_0^{\\infty} x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}}$ converges for ALL integers $n \\ge 0$ and $a > 0$.",
      "trap": "Choice B confuses small $a = 0.01$ with divergence; Choice C misreads growth rates; Choice D mixes up finite crossover with $\\infty$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "gamma-integral",
        "improper-integrals",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-056"
    },
    {
      "id": "w2m2-057",
      "number": 57,
      "subtopic": "Improper Integrals",
      "category": "Concept/Twist",
      "twistType": "Absolute Convergence of Improper Integral",
      "sourceTag": "REE Calc 2 Core — Improper Integrals",
      "prompt": "How do you prove that $\\int_1^{\\infty} \\frac{\\sin x}{x^2}\\,dx$ converges even though $\\sin x$ changes sign infinitely often?",
      "choices": [
        "Apply Wallis's Formula on $[1, \\infty)$ to cancel all positive and negative lobes of $\\sin x$.",
        "It actually diverges because $\\sin x$ oscillates forever and never settles to a fixed sign.",
        "Test absolute convergence: $\\left|\\frac{\\sin x}{x^2}\\right| \\le \\frac{1}{x^2}$, and $\\int_1^{\\infty} \\frac{dx}{x^2} = 1$ converges.",
        "Use the Direct Comparison Test directly with $\\frac{\\sin x}{x^2} \\le \\frac{1}{x^2}$ without absolute values."
      ],
      "answerIndex": 2,
      "solution": "The standard Direct Comparison Test requires $f(x) \\ge 0$. Because $\\sin x$ changes sign, we bound $|f(x)| = \\frac{|\\sin x|}{x^2} \\le \\frac{1}{x^2}$. Since $\\int_1^{\\infty} \\frac{1}{x^2}\\,dx$ converges ($p = 2 > 1$), $\\int_1^{\\infty} \\frac{\\sin x}{x^2}\\,dx$ is **absolutely convergent**, hence convergent.",
      "calculatorTip": "Always take absolute values $|f(x)|$ before using Comparison on sign-changing integrands!",
      "trap": "Choice B omits the required absolute-value / non-negativity condition; Choice C misuses Wallis; Choice D ignores rapid $1/x^2$ damping.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "absolute-convergence",
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-057"
    },
    {
      "id": "w2m2-058",
      "number": 58,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Type I Arctan Integral",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate the improper integral $\\int_0^{\\infty} \\frac{dx}{x^2 + 16}$.",
      "choices": [
        "$\\frac{\\pi}{16}$",
        "$\\text{Diverges}$",
        "$\\frac{\\pi}{8}$",
        "$\\frac{\\pi}{4}$"
      ],
      "answerIndex": 2,
      "solution": "$\\int_0^{\\infty} \\frac{dx}{x^2 + 16} = \\lim_{b \\to \\infty} \\left[\\frac{1}{4}\\arctan\\left(\\frac{x}{4}\\right)\\right]_0^b = \\frac{1}{4}\\left(\\frac{\\pi}{2} - 0\\right) = \\frac{\\pi}{8}$.",
      "calculatorTip": "Check in RAD mode with large upper limit: `int(1/(x^2+16), x, 0, 10000) = 0.3926` $\\approx \\pi/8 = 0.3927$.",
      "trap": "Choice B omits $1/a = 1/4$ or uses $\\pi$ instead of $\\pi/2$; Choice C uses $1/16$ instead of $1/4$; Choice D wrongly thinks infinite limit implies divergence.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals",
        "type-i"
      ],
      "variantGroupId": "solo-w2m2-058"
    },
    {
      "id": "w2m2-059",
      "number": 59,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Type I IBP / Gamma Integral",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_0^{\\infty} x e^{-2x}\\,dx$.",
      "choices": [
        "$\\frac{1}{4}$",
        "$\\frac{1}{2}$",
        "$1$",
        "$\\frac{1}{8}$"
      ],
      "answerIndex": 0,
      "solution": "Using Integration by Parts ($u = x, dv = e^{-2x}\\,dx$): $\\lim_{b\\to\\infty} \\left[-\\frac{x}{2}e^{-2x} - \\frac{1}{4}e^{-2x}\\right]_0^b = 0 - \\left(0 - \\frac{1}{4}\\right) = \\frac{1}{4}$. (Or Gamma shortcut: $\\frac{1!}{2^2} = \\frac{1}{4}$.)",
      "calculatorTip": "Gamma shortcut: $\\int_0^{\\infty} x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}} = \\frac{1!}{2^2} = 0.25$.",
      "trap": "Choice B computes $1/a = 1/2$; Choice C forgets $a^2 = 4$; Choice D uses $2^3 = 8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "gamma-integral",
        "improper-integrals",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-059"
    },
    {
      "id": "w2m2-060",
      "number": 60,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Laplace-Style Improper Integral",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_0^{\\infty} e^{-x}\\cos(2x)\\,dx$.",
      "choices": [
        "$\\frac{1}{3}$",
        "$\\text{Diverges}$",
        "$\\frac{2}{5}$",
        "$\\frac{1}{5}$"
      ],
      "answerIndex": 3,
      "solution": "Using $\\int e^{-ax}\\cos(bx)\\,dx = \\frac{e^{-ax}(b\\sin bx - a\\cos bx)}{a^2 + b^2}$ with $a=1, b=2$: as $x \\to \\infty$, $e^{-x} \\to 0$ while $\\sin, \\cos$ stay bounded, so the upper limit is $0$. At $x=0$: $-\\frac{1(0 - 1)}{1 + 4} = \\frac{1}{5}$.",
      "calculatorTip": "Laplace transform shortcut: $\\mathcal{L}\\{\\cos(bt)\\}(s) = \\frac{s}{s^2 + b^2} = \\frac{1}{1^2 + 2^2} = 0.2$.",
      "trap": "Choice B gives $\\mathcal{L}\\{\\sin(2t)\\} = 2/5$ instead of $\\cos(2t)$; Choice C uses $b^2 - a^2 = 3$; Choice D thinks $\\cos(2x)$ prevents convergence.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "laplace-form",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-060"
    },
    {
      "id": "w2m2-061",
      "number": 61,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Log-Power Improper Integral",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_e^{\\infty} \\frac{dx}{x(\\ln x)^2}$.",
      "choices": [
        "$\\text{Diverges}$",
        "$\\frac{1}{e}$",
        "$1$",
        "$e$"
      ],
      "answerIndex": 2,
      "solution": "Substitute $u = \\ln x$ ($du = \\frac{dx}{x}$). At $x = e$, $u = 1$; as $x \\to \\infty$, $u \\to \\infty$. Thus $\\int_1^{\\infty} u^{-2}\\,du = \\lim_{b\\to\\infty}\\left[-\\frac{1}{u}\\right]_1^b = 0 - (-1) = 1$.",
      "calculatorTip": "Since $(\\ln x)^2$ has exponent $p = 2 > 1$, $\\int_e^\\infty \\frac{dx}{x(\\ln x)^p} = \\frac{1}{p-1} = 1$.",
      "trap": "Choice B and C keep $e$ instead of $\\ln e = 1$; Choice D confuses with $\\int_e^\\infty \\frac{dx}{x\\ln x}$ ($p=1$, diverges).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-061"
    },
    {
      "id": "w2m2-062",
      "number": 62,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Type II Radical Pole",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_0^4 \\frac{dx}{\\sqrt{4 - x}}$.",
      "choices": [
        "$\\text{Diverges}$",
        "$2$",
        "$8$",
        "$4$"
      ],
      "answerIndex": 3,
      "solution": "The integrand blows up at $x = 4$, so take $\\lim_{b \\to 4^-} \\int_0^b (4 - x)^{-1/2}\\,dx = \\lim_{b \\to 4^-} \\left[-2\\sqrt{4 - x}\\right]_0^b = 0 - (-2\\sqrt{4}) = 4$.",
      "calculatorTip": "Check numerically on `[0, 3.9999]`: `-2*sqrt(0.0001) + 4 = 3.98` $\\to$ `4`.",
      "trap": "Choice B forgets the factor $2$ from integrating $u^{-1/2}$; Choice C multiplies by $4$ instead of $2$; Choice D assumes the pole at $x=4$ forces divergence.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals",
        "type-ii"
      ],
      "variantGroupId": "solo-w2m2-062"
    },
    {
      "id": "w2m2-063",
      "number": 63,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Convergent Interior Pole",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_0^9 \\frac{dx}{(x - 1)^{2/3}}$.",
      "choices": [
        "$\\text{Diverges}$",
        "$9$",
        "$3$",
        "$6$"
      ],
      "answerIndex": 1,
      "solution": "There is an infinite discontinuity at $x = 1$, so split: $\\int_0^1 (x-1)^{-2/3}\\,dx + \\int_1^9 (x-1)^{-2/3}\\,dx$. Since $p = \\frac{2}{3} < 1$, both converge: $\\left[3(x-1)^{1/3}\\right]_0^1 + \\left[3(x-1)^{1/3}\\right]_1^9 = (0 - (-3)) + (3(2) - 0) = 3 + 6 = 9$.",
      "calculatorTip": "Always split at interior discontinuities first—never assume an interior pole automatically diverges unless $p \\ge 1$!",
      "trap": "Choice A assumes every interior pole diverges; Choice C subtracts $6 - 3 = 3$ (sign error at $x=0$); Choice D drops the $[0, 1]$ piece.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "interior-pole",
        "subtopic:Improper Integrals"
      ],
      "variantGroupId": "solo-w2m2-063"
    },
    {
      "id": "w2m2-064",
      "number": 64,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Hyperbolic Secant Improper Integral",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_0^{\\infty} \\frac{dx}{e^x + e^{-x}}$.",
      "choices": [
        "$\\ln 2$",
        "$\\frac{\\pi}{8}$",
        "$\\frac{\\pi}{4}$",
        "$\\frac{\\pi}{2}$"
      ],
      "answerIndex": 2,
      "solution": "Multiply top and bottom by $e^x$: $\\int_0^{\\infty} \\frac{e^x}{e^{2x} + 1}\\,dx$. Let $u = e^x$ ($du = e^x\\,dx$, $u(0) = 1, u(\\infty) = \\infty$): $\\int_1^{\\infty} \\frac{du}{u^2 + 1} = \\left[\\arctan u\\right]_1^{\\infty} = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$.",
      "calculatorTip": "In RAD mode, `int(1/(e^x+e^(-x)), x, 0, 50) = 0.7854` = $\\pi/4$.",
      "trap": "Choice A mistakes $\\int \\text{sech}\\,x\\,dx$ for a logarithm; Choice B halves $\\pi/4$; Choice D forgets $\\arctan(1) = \\pi/4$ at $x=0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals",
        "u-substitution"
      ],
      "variantGroupId": "solo-w2m2-064"
    },
    {
      "id": "w2m2-065",
      "number": 65,
      "subtopic": "Improper Integrals",
      "category": "Computation",
      "twistType": "Type II Logarithmic Pole at Zero",
      "sourceTag": "REE Calc 2 — Improper Integrals",
      "prompt": "Evaluate $\\int_0^1 \\ln x\\,dx$.",
      "choices": [
        "$\\text{Diverges}$",
        "$1$",
        "$-1$",
        "$0$"
      ],
      "answerIndex": 2,
      "solution": "Since $\\ln x \\to -\\infty$ as $x \\to 0^+$, take $\\lim_{a \\to 0^+} [x\\ln x - x]_a^1 = (0 - 1) - \\lim_{a\\to 0^+}(a\\ln a - a)$. By L'Hôpital, $\\lim_{a\\to 0^+} \\frac{\\ln a}{1/a} = \\lim_{a\\to 0^+} (-a) = 0$. Thus the integral equals $-1$.",
      "calculatorTip": "Check on `[0.0001, 1]`: `int(ln(x), x, 0.0001, 1) = -0.999` $\\to$ `-1`.",
      "trap": "Choice B drops the minus sign (remember $\\ln x < 0$ on $(0, 1)$!); Choice C thinks $0 \\cdot (-\\infty)$ is undefined or $0$ wrongly; Choice D assumes $\\ln 0^+ = -\\infty$ forces divergence.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Improper Integrals"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "subtopic:Improper Integrals",
        "type-ii"
      ],
      "variantGroupId": "solo-w2m2-065"
    },
    {
      "id": "w2m2-066",
      "number": 66,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Horizontal vs Vertical Slicing (Area)",
      "sourceTag": "REE Calc 2 Core — Area Between Curves",
      "prompt": "To find the area bounded by $x = y^2 - 4$ and $x = 2y - 1$ in a single definite integral, why is integrating with respect to $y$ ($dy$) strictly better than $x$ ($dx$)?",
      "choices": [
        "Vertical $dx$-strips cannot compute areas bounded by parabolas because $\\sqrt{x+4}$ is not integrable.",
        "Horizontal $dy$-strips keep the same right curve ($2y-1$) and left curve ($y^2-4$) throughout; $dx$-strips require splitting at $x = -4$ where the parabola has two branches.",
        "Integrating with respect to $y$ avoids finding the intersection points of the two curves.",
        "Horizontal $dy$-strips always give a larger numerical area than vertical $dx$-strips."
      ],
      "answerIndex": 1,
      "solution": "Plotting $x = y^2 - 4$ (opening right, vertex $(-4, 0)$) and $x = 2y - 1$ shows that from $y = -1$ to $y = 3$, the line is always on the right and the parabola is always on the left: $\\int_{-1}^3 [(2y-1) - (y^2-4)]\\,dy$. Vertical $dx$-strips would need two integrals: $[{-4}, {-3}]$ (upper minus lower parabola) and $[{-3}, 5]$ (upper parabola minus line).",
      "calculatorTip": "Always check whether a vertical strip or horizontal strip touches the **same two curves** from start to finish!",
      "trap": "Choice A is false ($\\sqrt{x+4}$ is easily integrable); Choice C still needs intersections $y = -1, 3$; Choice D violates invariance of area.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "area-between-curves",
        "calc2",
        "slicing-selection",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-066"
    },
    {
      "id": "w2m2-067",
      "number": 67,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Crossing Curves Area Cancellation",
      "sourceTag": "REE Calc 2 Core — Area Between Curves",
      "prompt": "A student computes $\\int_{-1}^{1} (x^3 - x)\\,dx = 0$ for the area enclosed by $y = x^3$ and $y = x$. Why did it give $0$, and what is the true enclosed area?",
      "choices": [
        "Taking $\\int_0^1 (x^3 - x)\\,dx$ once gives the positive area $\\frac{1}{4}$ without doubling.",
        "Because $x^3$ and $x$ are odd functions, their enclosed geometric area is genuinely $0$.",
        "The curves cross at $x = 0$, swapping top and bottom; integrating $|x^3 - x|$ gives $\\frac{1}{2}$.",
        "The two curves never intersect at $x = 0$, so the region is unbounded and has infinite area."
      ],
      "answerIndex": 2,
      "solution": "The curves intersect at $x = -1, 0, 1$. On $[-1, 0]$, $x^3 \\ge x$; on $[0, 1]$, $x \\ge x^3$. Integrating $(x^3 - x)$ over $[-1, 1]$ cancels the two lobes. True area $= \\int_{-1}^1 |x^3 - x|\\,dx = 2\\int_0^1 (x - x^3)\\,dx = 2\\left(\\frac{1}{2} - \\frac{1}{4}\\right) = \\frac{1}{2}$.",
      "calculatorTip": "Always solve $f(x) = g(x)$ to find ALL crossings inside $[a, b]$ before writing $\\int (f - g)\\,dx$!",
      "trap": "Choice A forgets the $[-1, 0]$ lobe; Choice B confuses signed integral with geometric area; Choice D misses $x=0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "area-between-curves",
        "calc2",
        "crossing-curves",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-067"
    },
    {
      "id": "w2m2-068",
      "number": 68,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Washer vs Cylindrical Shell Selection",
      "sourceTag": "REE Calc 2 Core — Volumes of Revolution",
      "prompt": "When revolving the region bounded by $y = x - x^3$ ($0 \\le x \\le 1$) and $y = 0$ around the **$y$-axis**, why is the Cylindrical Shell Method vastly superior to the Washer Method?",
      "choices": [
        "Shells use $\\pi r^2\\,dx$ without $\\pi$, whereas Washers always produce negative volumes for cubics.",
        "The Shell Method eliminates the need to find the limits $x = 0$ and $x = 1$.",
        "The Washer Method cannot compute volumes rotated around the $y$-axis under any circumstances.",
        "Shells integrate in $dx$ using $2\\pi x(x - x^3)$ directly; Washers require solving the cubic $y = x - x^3$ for $x(y)$."
      ],
      "answerIndex": 3,
      "solution": "Rotating around a vertical axis ($y$-axis) using Washers requires horizontal $dy$-slices, which forces solving $x^3 - x + y = 0$ for outer and inner radii $x_{\\text{out}}(y), x_{\\text{in}}(y)$—algebraically painful! Cylindrical Shells use vertical $dx$-strips parallel to the $y$-axis: $V = \\int_0^1 2\\pi x(x - x^3)\\,dx = \\frac{4\\pi}{15}$.",
      "calculatorTip": "Rule of thumb: axis vertical + $y(x)$ given $\\implies$ **Shells** ($dx$); axis horizontal + $y(x)$ given $\\implies$ **Disk/Washer** ($dx$).",
      "trap": "Choice B is false (Washers work around $y$-axis when $x(y)$ is easy); Choice C misstates the Shell formula $2\\pi rh\\,dx$; Choice D still needs $x$-limits.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "shell-vs-washer",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-068"
    },
    {
      "id": "w2m2-069",
      "number": 69,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Off-Axis Washer Radius Trap",
      "sourceTag": "REE Calc 2 Core — Volumes of Revolution",
      "prompt": "The region between $y = x^2$ and $y = 4$ is revolved around the horizontal line **$y = 5$** (above the region). Which Washer integral gives the exact volume?",
      "choices": [
        "$\\pi \\int_{-2}^{2} \\left[(5 - 4)^2 - (5 - x^2)^2\\right]dx$",
        "$\\pi \\int_{-2}^{2} \\left[(4 - x^2)^2\\right]dx$",
        "$\\pi \\int_{-2}^{2} \\left[(x^2 + 5)^2 - (4 + 5)^2\\right]dx$",
        "$\\pi \\int_{-2}^{2} \\left[(5 - x^2)^2 - (5 - 4)^2\\right]dx$"
      ],
      "answerIndex": 3,
      "solution": "Measured from the axis $y = 5$: the **outer** boundary is the farther curve $y = x^2$ with radius $R(x) = 5 - x^2$, and the **inner** boundary is the closer line $y = 4$ with radius $r(x) = 5 - 4 = 1$. Thus $V = \\pi \\int_{-2}^2 (R^2 - r^2)\\,dx = \\pi \\int_{-2}^2 [(5 - x^2)^2 - 1^2]\\,dx$.",
      "calculatorTip": "Always draw a segment from the axis of rotation to the curve: `radius = |axis - curve|` (farther = $R$, closer = $r$).",
      "trap": "Choice B squares the height $(R - r)^2$ instead of $(R^2 - r^2)$; Choice C swaps $R$ and $r$ (negative volume); Choice D adds $+5$ instead of subtracting from $5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "off-axis",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-069"
    },
    {
      "id": "w2m2-070",
      "number": 70,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Off-Axis Shell Radius Trap",
      "sourceTag": "REE Calc 2 Core — Volumes of Revolution",
      "prompt": "The region under $y = 4 - x^2$ ($0 \\le x \\le 2$) is revolved around **$x = 3$** (to the right of the region). What is the shell radius $r(x)$ in $V = 2\\pi \\int_0^2 r(x)h(x)\\,dx$?",
      "choices": [
        "$r(x) = 3 - x$",
        "$r(x) = 3 + x$",
        "$r(x) = x$",
        "$r(x) = x - 3$"
      ],
      "answerIndex": 0,
      "solution": "The shell radius is the positive distance from the strip at $x \\in [0, 2]$ to the axis of rotation $x = 3$. Since $3 \\ge x$ everywhere on $[0, 2]$, $r(x) = 3 - x$ (and $h(x) = 4 - x^2$).",
      "calculatorTip": "Check at $x = 0$: distance to $x = 3$ is $3 - 0 = 3 > 0$. If your radius formula gives a negative number on $[a, b]$, flip the subtraction!",
      "trap": "Choice B gives a negative radius on $[0, 2]$; Choice C corresponds to rotating around $x = -3$; Choice D corresponds to rotating around $x = 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "shell-method",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-070"
    },
    {
      "id": "w2m2-071",
      "number": 71,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Pappus's Theorem Non-Crossing Condition",
      "sourceTag": "REE Calc 2 Core — Pappus's Theorems",
      "prompt": "Why does Pappus's Second Theorem ($V = 2\\pi \\bar{r} A$) fail if the axis of rotation **cuts straight through** the interior of the generating plane region?",
      "choices": [
        "Different parts of the region overlap/sweep the same 3D space from opposite sides of the axis, so $2\\pi \\bar{r} A$ undercounts the true union volume.",
        "The centroid $\\bar{r}$ becomes undefined whenever an axis passes through a region.",
        "Crossing the axis changes the region's area $A$ to zero.",
        "Pappus's Theorem only applies to circular disks and cannot handle polygons or parabolas."
      ],
      "answerIndex": 0,
      "solution": "Pappus's Theorems require the generating curve or region to lie **entirely on one side** of the axis of rotation (touching the axis at the boundary is fine). If the axis cuts through the interior, opposite sides sweep overlapping volumes as they rotate $360^\\circ$, breaking $V = 2\\pi \\bar{r} A$.",
      "calculatorTip": "Before applying Pappus ($V = 2\\pi \\bar{r} A$ or $S = 2\\pi \\bar{r} L$), confirm the region lies wholly on one side of the axis!",
      "trap": "Choices B, C, and D state false mathematical claims about centroids, area, and shape restrictions.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "pappus-theorem",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-071"
    },
    {
      "id": "w2m2-072",
      "number": 72,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Polar Inner Loop Limits Trap",
      "sourceTag": "REE Calc 2 Core — Polar Area",
      "prompt": "For the limaçon $r = 1 + 2\\cos\\theta$, why does integrating $\\frac{1}{2}\\int_0^{2\\pi} (1 + 2\\cos\\theta)^2\\,d\\theta$ NOT give the area between the outer and inner loops?",
      "choices": [
        "Polar area is $\\int r\\,d\\theta$ without squaring, so $r < 0$ cancels the inner loop automatically.",
        "Because $r^2 \\ge 0$ even when $r < 0$, integrating $[0, 2\\pi]$ counts the inner loop's area twice (adding it to the outer loop instead of subtracting).",
        "The limaçon is not periodic with period $2\\pi$; it requires $[0, 4\\pi]$ to close.",
        "At $r < 0$, the integrand becomes imaginary and must be dropped."
      ],
      "answerIndex": 1,
      "solution": "Solving $1 + 2\\cos\\theta = 0$ gives $\\cos\\theta = -\\frac{1}{2}$, so $r < 0$ on $\\left(\\frac{2\\pi}{3}, \\frac{4\\pi}{3}\\right)$—which traces the **inner loop** inside the outer loop! Because $A = \\frac{1}{2}\\int r^2\\,d\\theta$ squares $r$, both loops contribute positively, double-counting the inner loop.",
      "calculatorTip": "Always solve $r(\\theta) = 0$ first when finding polar areas of limaçons or rose curves!",
      "trap": "Choice A uses the wrong polar area formula; Choice C is false ($2\\pi$ is full period); Choice D is false ($r^2$ is real and positive).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "limacon",
        "polar-area",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-072"
    },
    {
      "id": "w2m2-073",
      "number": 73,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Surface Area Radius Trap (x vs y Axis)",
      "sourceTag": "REE Calc 2 Core — Surface Area",
      "prompt": "A curve $y = f(x) > 0$ on $[a, b]$ is revolved around the **$y$-axis** (not the $x$-axis). Which formula gives the exact surface area?",
      "choices": [
        "$S = 2\\pi \\int_a^b x \\sqrt{1 + [f'(x)]^2}\\,dx$",
        "$S = \\pi \\int_a^b x^2 \\sqrt{1 + [f'(x)]^2}\\,dx$",
        "$S = 2\\pi \\int_a^b x \\sqrt{1 + [f'(x)]^2}\\,dy$",
        "$S = 2\\pi \\int_a^b f(x) \\sqrt{1 + [f'(x)]^2}\\,dx$"
      ],
      "answerIndex": 0,
      "solution": "Surface area is $S = 2\\pi \\int r\\,ds$, where $ds = \\sqrt{1 + [f'(x)]^2}\\,dx$ is the arc-length element and $r$ is the **distance from the point $(x, y)$ to the axis of rotation**. Rotating around the $y$-axis gives $r = x$ (not $y = f(x)$!).",
      "calculatorTip": "Keep $r$ and $ds$ independent: $r = y$ for $x$-axis, $r = x$ for $y$-axis, while $ds = \\sqrt{1 + (y')^2}\\,dx$ works for either!",
      "trap": "Choice B uses $r = f(x)$ (valid for $x$-axis rotation, NOT $y$-axis); Choice C uses $\\pi r^2$ (volume-like); Choice D mixes $dx$-derivative with $dy$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "arc-length",
        "calc2",
        "subtopic:Geometric Applications",
        "surface-area"
      ],
      "variantGroupId": "solo-w2m2-073"
    },
    {
      "id": "w2m2-074",
      "number": 74,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Parametric Arc Length Retracing Trap",
      "sourceTag": "REE Calc 2 Core — Parametric Arc Length",
      "prompt": "If $x(t) = \\cos(2t)$ and $y(t) = \\sin(2t)$ for $0 \\le t \\le 2\\pi$, why does $\\int_0^{2\\pi} \\sqrt{(x'(t))^2 + (y'(t))^2}\\,dt$ give $4\\pi$ instead of the unit circle's circumference $2\\pi$?",
      "choices": [
        "The parametric arc-length formula requires dividing by $2$ whenever $2t$ appears inside trig functions.",
        "The curve traverses the unit circle twice on $[0, 2\\pi]$, so the arc-length integral measures total distance traveled ($4\\pi$), not single-pass circumference.",
        "Parametric arc length only works for $0 \\le t \\le \\pi/2$ and diverges for larger intervals.",
        "The derivative $\\sqrt{x'^2 + y'^2}$ computes area rather than arc length."
      ],
      "answerIndex": 1,
      "solution": "Here $x'(t) = -2\\sin(2t)$ and $y'(t) = 2\\cos(2t)$, so speed $\\sqrt{x'^2 + y'^2} = 2$. Over $0 \\le t \\le 2\\pi$, the point completes **two full revolutions** ($2t \\in [0, 4\\pi]$), so $\\int_0^{2\\pi} 2\\,dt = 4\\pi$ is the distance traveled—twice the geometric circumference $2\\pi$.",
      "calculatorTip": "Check how many times $(x(t), y(t))$ traces the curve over $[t_1, t_2]$ before calling $\\int ds$ the perimeter!",
      "trap": "Choices A, C, and D state false rules.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "arc-length",
        "calc2",
        "parametric",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-074"
    },
    {
      "id": "w2m2-075",
      "number": 75,
      "subtopic": "Geometric Applications",
      "category": "Concept/Twist",
      "twistType": "Known Cross-Section Radius Trap",
      "sourceTag": "REE Calc 2 Core — Volumes by Cross-Section",
      "prompt": "A solid's base is bounded by $y = \\sqrt{x}$, $y = 0$, and $x = 4$. Cross-sections perpendicular to the $x$-axis are **semicircles** with **diameter** stretching from $y = 0$ to $y = \\sqrt{x}$. What is the cross-sectional area $A(x)$?",
      "choices": [
        "$A(x) = \\frac{\\sqrt{3}}{4}x$ (using the equilateral triangle area formula)",
        "$A(x) = \\frac{\\pi}{4}x$ (using $\\pi r^2$ for a full circle of radius $\\frac{\\sqrt{x}}{2}$)",
        "$A(x) = \\frac{\\pi}{2}x$ (using $r = \\sqrt{x}$ directly as the radius)",
        "$A(x) = \\frac{\\pi}{8}x$ (using radius $r = \\frac{\\sqrt{x}}{2}$ in $\\frac{1}{2}\\pi r^2$)"
      ],
      "answerIndex": 3,
      "solution": "The base slice length $s = \\sqrt{x}$ is the **diameter**, so the radius is $r = \\frac{\\sqrt{x}}{2}$. A semicircle's area is $A(x) = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi\\left(\\frac{\\sqrt{x}}{2}\\right)^2 = \\frac{\\pi}{8}x$.",
      "calculatorTip": "Memorize cross-section areas in terms of base width $s$: Square $= s^2$; Equilateral $\\triangle = \\frac{\\sqrt{3}}{4}s^2$; Semicircle $= \\frac{\\pi}{8}s^2$.",
      "trap": "Choice B forgets to halve the diameter ($\\pi/2$); Choice C forgets the $1/2$ for semicircle ($\\pi/4$); Choice D uses equilateral triangle.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "cross-section-volume",
        "semicircle",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-075"
    },
    {
      "id": "w2m2-076",
      "number": 76,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Area Between Parabola and Line",
      "sourceTag": "REE Calc 2 — Area Between Curves",
      "prompt": "Find the area of the region bounded by $y = x^2$ and $y = 2x + 3$.",
      "choices": [
        "$\\frac{32}{3}$",
        "$12$",
        "$\\frac{16}{3}$",
        "$\\frac{28}{3}$"
      ],
      "answerIndex": 0,
      "solution": "Set $x^2 = 2x + 3 \\implies x^2 - 2x - 3 = (x - 3)(x + 1) = 0$, so $x = -1, 3$. Since $2x + 3 \\ge x^2$ on $[-1, 3]$: $A = \\int_{-1}^3 (2x + 3 - x^2)\\,dx = \\left[x^2 + 3x - \\frac{x^3}{3}\\right]_{-1}^3 = 9 - \\left(1 - 3 + \\frac{1}{3}\\right) = 9 + \\frac{5}{3} = \\frac{32}{3}$.",
      "calculatorTip": "Archimedes parabola-chord shortcut: $A = \\frac{1}{6}|a|(x_2 - x_1)^3 = \\frac{1}{6}(1)(4)^3 = \\frac{64}{6} = \\frac{32}{3}$!",
      "trap": "Choice B halves the area; Choice C miscomputes the lower limit at $x=-1$; Choice D rounds or guesses.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "area-between-curves",
        "calc2",
        "parabola",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-076"
    },
    {
      "id": "w2m2-077",
      "number": 77,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Horizontal dy-Strip Area",
      "sourceTag": "REE Calc 2 — Area Between Curves",
      "prompt": "Find the area enclosed by $x = y^2$ and $x = y + 2$.",
      "choices": [
        "$\\frac{11}{6}$",
        "$\\frac{7}{2}$",
        "$\\frac{9}{2}$",
        "$9$"
      ],
      "answerIndex": 2,
      "solution": "Intersections: $y^2 = y + 2 \\implies (y - 2)(y + 1) = 0$, so $y = -1, 2$. Integrating right minus left with $dy$: $A = \\int_{-1}^2 (y + 2 - y^2)\\,dy = \\left[\\frac{y^2}{2} + 2y - \\frac{y^3}{3}\\right]_{-1}^2 = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) = \\frac{10}{3} + \\frac{7}{6} = \\frac{9}{2}$.",
      "calculatorTip": "Archimedes shortcut: $\\frac{1}{6}(1)(2 - (-1))^3 = \\frac{27}{6} = \\frac{9}{2} = 4.5$.",
      "trap": "Choice B makes an arithmetic error at $y=-1$; Choice C subtracts instead of adding the $-1$ contribution; Choice D forgets the $1/2$ in $y^2/2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "area-between-curves",
        "calc2",
        "dy-slicing",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-077"
    },
    {
      "id": "w2m2-078",
      "number": 78,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Disk Method Volume",
      "sourceTag": "REE Calc 2 — Volumes of Revolution",
      "prompt": "Find the volume of the solid formed by revolving the region bounded by $y = \\sqrt{x}$, $y = 0$, and $x = 4$ about the $x$-axis.",
      "choices": [
        "$\\frac{16\\pi}{3}$",
        "$16\\pi$",
        "$8\\pi$",
        "$4\\pi$"
      ],
      "answerIndex": 2,
      "solution": "Using the Disk Method ($r = \\sqrt{x}$): $V = \\pi \\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\int_0^4 x\\,dx = \\pi \\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi$.",
      "calculatorTip": "Verify: paraboloid volume is $\\frac{1}{2}\\pi r^2 h = \\frac{1}{2}\\pi(2^2)(4) = 8\\pi$.",
      "trap": "Choice A integrates $\\sqrt{x}$ without squaring; Choice B forgets the $1/2$ in $\\int x\\,dx$; Choice D halves $8\\pi$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "disk-method",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-078"
    },
    {
      "id": "w2m2-079",
      "number": 79,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Washer Method Volume",
      "sourceTag": "REE Calc 2 — Volumes of Revolution",
      "prompt": "Find the volume generated by revolving the region bounded by $y = x$ and $y = x^2$ about the $x$-axis.",
      "choices": [
        "$\\frac{8\\pi}{15}$",
        "$\\frac{2\\pi}{15}$",
        "$\\frac{\\pi}{6}$",
        "$\\frac{\\pi}{30}$"
      ],
      "answerIndex": 1,
      "solution": "Intersections: $x = x^2 \\implies x = 0, 1$, with $R(x) = x \\ge r(x) = x^2$. By Washers: $V = \\pi \\int_0^1 (x^2 - x^4)\\,dx = \\pi\\left[\\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{2\\pi}{15}$.",
      "calculatorTip": "Check: `2*pi/15 = 0.4189`, matching `pi * int(x^2 - x^4, x, 0, 1)`.",
      "trap": "Choice A adds $1/3 + 1/5$; Choice C uses $\\pi \\int (x - x^2)\\,dx = \\pi/6$ (area $\\times \\pi$, forgot to square!); Choice D squares the difference $(x - x^2)^2$ ($\\pi/30$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Geometric Applications",
        "volume-revolution",
        "washer-method"
      ],
      "variantGroupId": "solo-w2m2-079"
    },
    {
      "id": "w2m2-080",
      "number": 80,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Cylindrical Shell Volume",
      "sourceTag": "REE Calc 2 — Volumes of Revolution",
      "prompt": "Use Cylindrical Shells to find the volume formed by revolving the region bounded by $y = 2x - x^2$ and $y = 0$ about the $y$-axis.",
      "choices": [
        "$\\frac{8\\pi}{3}$",
        "$\\frac{16\\pi}{15}$",
        "$\\frac{4\\pi}{3}$",
        "$\\frac{16\\pi}{3}$"
      ],
      "answerIndex": 0,
      "solution": "Here $2x - x^2 = 0$ at $x = 0, 2$. With radius $r = x$ and height $h = 2x - x^2$: $V = 2\\pi \\int_0^2 x(2x - x^2)\\,dx = 2\\pi \\left[\\frac{2x^3}{3} - \\frac{x^4}{4}\\right]_0^2 = 2\\pi\\left(\\frac{16}{3} - 4\\right) = \\frac{8\\pi}{3}$.",
      "calculatorTip": "Cross-check with Pappus: area $A = \\frac{4}{3}$, centroid $\\bar{x} = 1$, so $V = 2\\pi(1)(4/3) = 8\\pi/3$!",
      "trap": "Choice B omits the factor of $2$ in $2\\pi rh$; Choice C forgets to subtract $x^4/4$ properly; Choice D is the volume if revolved about the $x$-axis ($16\\pi/15$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "shell-method",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-080"
    },
    {
      "id": "w2m2-081",
      "number": 81,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Off-Axis Disk Volume",
      "sourceTag": "REE Calc 2 — Volumes of Revolution",
      "prompt": "Find the volume of the solid formed by revolving the region bounded by $y = x^2$ and $y = 4$ about the line $y = 4$.",
      "choices": [
        "$\\frac{128\\pi}{3}$",
        "$\\frac{512\\pi}{15}$",
        "$\\frac{64\\pi}{5}$",
        "$\\frac{256\\pi}{15}$"
      ],
      "answerIndex": 1,
      "solution": "Since $y = 4$ is the upper boundary, each cross-section is a disk of radius $R(x) = 4 - x^2$ on $[-2, 2]$. By symmetry: $V = 2\\pi \\int_0^2 (4 - x^2)^2\\,dx = 2\\pi \\int_0^2 (16 - 8x^2 + x^4)\\,dx = 2\\pi\\left[16x - \\frac{8x^3}{3} + \\frac{x^5}{5}\\right]_0^2 = 2\\pi\\left(32 - \\frac{64}{3} + \\frac{32}{5}\\right) = \\frac{512\\pi}{15}$.",
      "calculatorTip": "Check: `512*pi/15 = 107.233`, matching `pi * int((4 - x^2)^2, x, -2, 2)`.",
      "trap": "Choice A integrates $(16 - x^4)$ instead of $(4 - x^2)^2$; Choice C drops the $8x^2$ term; Choice D integrates on $[0, 2]$ only (missing $[-2, 0]$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "off-axis",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-081"
    },
    {
      "id": "w2m2-082",
      "number": 82,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Off-Axis Cylindrical Shell Volume",
      "sourceTag": "REE Calc 2 — Volumes of Revolution",
      "prompt": "Find the volume formed by revolving the region bounded by $y = x^2$, $y = 0$, and $x = 2$ about the vertical line $x = 3$.",
      "choices": [
        "$4\\pi$",
        "$\\frac{16\\pi}{3}$",
        "$16\\pi$",
        "$8\\pi$"
      ],
      "answerIndex": 3,
      "solution": "Using Cylindrical Shells on $[0, 2]$: radius $r(x) = 3 - x$ and height $h(x) = x^2$. Thus $V = 2\\pi \\int_0^2 (3 - x)x^2\\,dx = 2\\pi \\int_0^2 (3x^2 - x^3)\\,dx = 2\\pi\\left[x^3 - \\frac{x^4}{4}\\right]_0^2 = 2\\pi(8 - 4) = 8\\pi$.",
      "calculatorTip": "Pappus check: $A = \\frac{8}{3}$, $\\bar{x} = \\frac{3}{2}$, so $\\bar{r} = 3 - \\frac{3}{2} = \\frac{3}{2}$, and $V = 2\\pi(\\frac{3}{2})(\\frac{8}{3}) = 8\\pi$!",
      "trap": "Choice B forgets the $2$ in $2\\pi$; Choice C uses radius $r = 3 + x$? No, $2\\pi(8+4)=24\\pi$, while $16\\pi$ uses $r=2$; Choice D revolves about $x=0$ instead of $x=3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "shell-method",
        "subtopic:Geometric Applications",
        "volume-revolution"
      ],
      "variantGroupId": "solo-w2m2-082"
    },
    {
      "id": "w2m2-083",
      "number": 83,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Equilateral Triangle Cross-Sections",
      "sourceTag": "REE Calc 2 — Volumes by Cross-Section",
      "prompt": "The base of a solid is bounded by $y = \\sqrt{x}$, $y = 0$, and $x = 4$. Cross-sections perpendicular to the $x$-axis are **equilateral triangles**. Find the volume.",
      "choices": [
        "$2\\sqrt{3}$",
        "$8$",
        "$4\\sqrt{3}$",
        "$\\frac{4\\sqrt{3}}{3}$"
      ],
      "answerIndex": 0,
      "solution": "Each slice has side $s = \\sqrt{x}$, so its equilateral triangle area is $A(x) = \\frac{\\sqrt{3}}{4}s^2 = \\frac{\\sqrt{3}}{4}x$. Integrating on $[0, 4]$: $V = \\int_0^4 \\frac{\\sqrt{3}}{4}x\\,dx = \\frac{\\sqrt{3}}{4}\\left[\\frac{x^2}{2}\\right]_0^4 = \\frac{\\sqrt{3}}{4}(8) = 2\\sqrt{3}$.",
      "calculatorTip": "Check: `2*sqrt(3) = 3.4641`, matching `sqrt(3)/4 * 8`.",
      "trap": "Choice B forgets the $1/2$ in $\\int x\\,dx = x^2/2$; Choice C uses square cross-sections ($s^2 = x$); Choice D uses $\\frac{\\sqrt{3}}{6}$ instead of $\\frac{\\sqrt{3}}{4}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "cross-section-volume",
        "equilateral-triangle",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-083"
    },
    {
      "id": "w2m2-084",
      "number": 84,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Torus Volume via Pappus's Theorem",
      "sourceTag": "REE Calc 2 — Pappus's Theorems",
      "prompt": "A circle of radius $2$ centered at $(5, 0)$ is revolved about the $y$-axis to form a torus. Find its volume using Pappus's Second Theorem.",
      "choices": [
        "$20\\pi^2$",
        "$40\\pi$",
        "$40\\pi^2$",
        "$80\\pi^2$"
      ],
      "answerIndex": 2,
      "solution": "By Pappus's Second Theorem, $V = 2\\pi \\bar{r} A$. The circle's area is $A = \\pi r^2 = \\pi(2^2) = 4\\pi$, and its centroid $(5, 0)$ is at distance $\\bar{r} = 5$ from the $y$-axis. Thus $V = 2\\pi(5)(4\\pi) = 40\\pi^2$.",
      "calculatorTip": "Torus formula: $V = 2\\pi^2 R r^2 = 2\\pi^2(5)(4) = 40\\pi^2$.",
      "trap": "Choice B omits the factor $2$ in $2\\pi\\bar{r}$; Choice C uses diameter $4$ instead of radius $2$; Choice D drops one $\\pi$ factor.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "pappus-theorem",
        "subtopic:Geometric Applications",
        "torus"
      ],
      "variantGroupId": "solo-w2m2-084"
    },
    {
      "id": "w2m2-085",
      "number": 85,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Cone Surface Area via Pappus",
      "sourceTag": "REE Calc 2 — Pappus's Theorems",
      "prompt": "The line segment from $(0, 0)$ to $(3, 4)$ is revolved about the $y$-axis. Find the lateral surface area using Pappus's First Theorem.",
      "choices": [
        "$30\\pi$",
        "$20\\pi$",
        "$12\\pi$",
        "$15\\pi$"
      ],
      "answerIndex": 3,
      "solution": "The segment has length $L = \\sqrt{3^2 + 4^2} = 5$, and its midpoint (centroid) is $(1.5, 2)$, at distance $\\bar{r} = 1.5$ from the $y$-axis. By Pappus's First Theorem, $S = 2\\pi \\bar{r} L = 2\\pi(1.5)(5) = 15\\pi$.",
      "calculatorTip": "Check with cone lateral area $\\pi r l = \\pi(3)(5) = 15\\pi$.",
      "trap": "Choice B uses $\\bar{r} = 3$ instead of the midpoint $1.5$; Choice C uses $\\bar{r} = 2$ (distance to $x$-axis instead of $y$-axis); Choice D computes $\\pi r h = 12\\pi$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "pappus-theorem",
        "subtopic:Geometric Applications",
        "surface-area"
      ],
      "variantGroupId": "solo-w2m2-085"
    },
    {
      "id": "w2m2-086",
      "number": 86,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Cartesian Arc Length",
      "sourceTag": "REE Calc 2 — Arc Length",
      "prompt": "Find the arc length of $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$.",
      "choices": [
        "$\\frac{8}{3}$",
        "$\\frac{7}{3}$",
        "$\\frac{14}{3}$",
        "$\\frac{16}{3}$"
      ],
      "answerIndex": 2,
      "solution": "Here $y' = x^{1/2}$, so $\\sqrt{1 + (y')^2} = \\sqrt{1 + x}$. Integrating from $0$ to $3$: $L = \\int_0^3 (1 + x)^{1/2}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(4^{3/2} - 1^{3/2}) = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$.",
      "calculatorTip": "Check: `14/3 = 4.6667`, matching `int(sqrt(1+x), x, 0, 3)`.",
      "trap": "Choice A computes $4^{3/2} = 4$ instead of $8$; Choice B forgets the factor $2$ in $\\frac{2}{3}$; Choice D forgets to subtract $1^{3/2} = 1$ at $x = 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "arc-length",
        "calc2",
        "cartesian",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-086"
    },
    {
      "id": "w2m2-087",
      "number": 87,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Perfect-Square Arc Length Trick",
      "sourceTag": "REE Calc 2 — Arc Length",
      "prompt": "Find the arc length of $x = \\frac{y^3}{6} + \\frac{1}{2y}$ from $y = 1$ to $y = 2$.",
      "choices": [
        "$\\frac{7}{6}$",
        "$\\frac{19}{12}$",
        "$\\frac{17}{12}$",
        "$\\frac{11}{12}$"
      ],
      "answerIndex": 2,
      "solution": "Compute $\\frac{dx}{dy} = \\frac{y^2}{2} - \\frac{1}{2y^2}$. Adding $1$ flips the middle $-\\frac{1}{2}$ to $+\\frac{1}{2}$: $1 + \\left(\\frac{dx}{dy}\\right)^2 = \\left(\\frac{y^2}{2} + \\frac{1}{2y^2}\\right)^2$. Thus $L = \\int_1^2 \\left(\\frac{y^2}{2} + \\frac{1}{2y^2}\\right)dy = \\left[\\frac{y^3}{6} - \\frac{1}{2y}\\right]_1^2 = \\left(\\frac{4}{3} - \\frac{1}{4}\\right) - \\left(\\frac{1}{6} - \\frac{1}{2}\\right) = \\frac{13}{12} + \\frac{1}{3} = \\frac{17}{12}$.",
      "calculatorTip": "Board trick: for $x = \\frac{y^p}{A} + \\frac{B}{y^q}$, $1 + (x')^2$ ALWAYS simplifies to $(+)^2$!",
      "trap": "Choice A drops the lower limit; Choice B makes a sign error integrating $+1/(2y^2)$ as $+1/(2y)$; Choice D miscalculates $8/6 - 1/4$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "arc-length",
        "calc2",
        "perfect-square",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-087"
    },
    {
      "id": "w2m2-088",
      "number": 88,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Parametric Exponential Spiral Arc Length",
      "sourceTag": "REE Calc 2 — Arc Length",
      "prompt": "Find the arc length of the parametric curve $x = e^t \\cos t$, $y = e^t \\sin t$ for $0 \\le t \\le \\ln 2$.",
      "choices": [
        "$2\\sqrt{2}$",
        "$\\sqrt{2}$",
        "$2$",
        "$\\sqrt{2}\\ln 2$"
      ],
      "answerIndex": 1,
      "solution": "$x'(t) = e^t(\\cos t - \\sin t)$ and $y'(t) = e^t(\\sin t + \\cos t)$. Squaring and adding cancels the $\\pm 2\\sin t\\cos t$ terms: $(x')^2 + (y')^2 = 2e^{2t}$, so $ds = \\sqrt{2}\\,e^t\\,dt$. Integrating from $0$ to $\\ln 2$: $L = \\sqrt{2}[e^t]_0^{\\ln 2} = \\sqrt{2}(2 - 1) = \\sqrt{2}$.",
      "calculatorTip": "Check: `sqrt(2) = 1.4142`, matching `int(sqrt(2)*e^t, t, 0, ln(2))`.",
      "trap": "Choice A forgets $-e^0 = -1$ at $t=0$; Choice C drops $\\sqrt{2}$; Choice D omits integrating $e^t$ properly.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "arc-length",
        "calc2",
        "parametric",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-088"
    },
    {
      "id": "w2m2-089",
      "number": 89,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Spherical Zone Surface Area",
      "sourceTag": "REE Calc 2 — Surface Area",
      "prompt": "Find the surface area generated by revolving the arc $y = \\sqrt{4 - x^2}$ on $[-1, 1]$ about the $x$-axis.",
      "choices": [
        "$\\frac{16\\pi}{3}$",
        "$16\\pi$",
        "$8\\pi$",
        "$4\\pi$"
      ],
      "answerIndex": 2,
      "solution": "Here $y' = \\frac{-x}{\\sqrt{4-x^2}}$, so $1 + (y')^2 = \\frac{4}{4 - x^2}$ and $ds = \\frac{2}{\\sqrt{4-x^2}}\\,dx$. Thus $S = 2\\pi \\int_{-1}^1 \\sqrt{4-x^2} \\cdot \\frac{2}{\\sqrt{4-x^2}}\\,dx = 2\\pi \\int_{-1}^1 2\\,dx = 8\\pi$.",
      "calculatorTip": "Sphere zone formula: $S = 2\\pi R h = 2\\pi(2)(2) = 8\\pi$ (independent of where the slice is located!).",
      "trap": "Choice B integrates on $[0, 1]$ only; Choice C computes the full sphere surface area $4\\pi R^2 = 16\\pi$; Choice D confuses with volume.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "sphere-zone",
        "subtopic:Geometric Applications",
        "surface-area"
      ],
      "variantGroupId": "solo-w2m2-089"
    },
    {
      "id": "w2m2-090",
      "number": 90,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Polar Rose One-Petal Area",
      "sourceTag": "REE Calc 2 — Polar Area",
      "prompt": "Find the area of **one petal** of the four-leaved rose $r = 3\\cos(2\\theta)$.",
      "choices": [
        "$\\frac{9\\pi}{8}$",
        "$\\frac{9\\pi}{4}$",
        "$\\frac{3\\pi}{4}$",
        "$\\frac{9\\pi}{2}$"
      ],
      "answerIndex": 0,
      "solution": "A petal centered on $\\theta = 0$ spans $2\\theta \\in [-\\pi/2, \\pi/2]$, i.e., $\\theta \\in [-\\pi/4, \\pi/4]$. Thus $A = \\frac{1}{2}\\int_{-\\pi/4}^{\\pi/4} 9\\cos^2(2\\theta)\\,d\\theta = \\frac{9}{2}\\int_{-\\pi/4}^{\\pi/4} \\frac{1 + \\cos(4\\theta)}{2}\\,d\\theta = \\frac{9}{4}\\left(\\frac{\\pi}{2}\\right) = \\frac{9\\pi}{8}$.",
      "calculatorTip": "Rose shortcut: total area of $r = a\\cos(n\\theta)$ (even $n$) is $\\frac{\\pi a^2}{2} = \\frac{9\\pi}{2}$; divide by $2n = 4$ petals $\\to \\frac{9\\pi}{8}$!",
      "trap": "Choice B forgets the $\\frac{1}{2}$ in $\\frac{1}{2}\\int r^2\\,d\\theta$; Choice C gives the total 4-petal area; Choice D forgets to square $a = 3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "polar-area",
        "rose-curve",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-090"
    },
    {
      "id": "w2m2-091",
      "number": 91,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Area Between Circle and Cardioid",
      "sourceTag": "REE Calc 2 — Polar Area",
      "prompt": "Find the area **inside** the circle $r = 2$ and **outside** the cardioid $r = 2(1 - \\cos\\theta)$.",
      "choices": [
        "$4 - \\frac{\\pi}{2}$",
        "$2\\pi - 4$",
        "$8 - \\pi$",
        "$8 + \\pi$"
      ],
      "answerIndex": 2,
      "solution": "Set $2 = 2(1 - \\cos\\theta) \\implies \\cos\\theta = 0$, giving $\\theta = \\pm\\frac{\\pi}{2}$. On $[-\\pi/2, \\pi/2]$, $2 \\ge 2(1 - \\cos\\theta)$. By symmetry: $A = 2\\cdot\\frac{1}{2}\\int_0^{\\pi/2} [2^2 - 4(1 - \\cos\\theta)^2]\\,d\\theta = 4\\int_0^{\\pi/2} (2\\cos\\theta - \\cos^2\\theta)\\,d\\theta = 4\\left(2 - \\frac{\\pi}{4}\\right) = 8 - \\pi$.",
      "calculatorTip": "In RAD mode, `8 - pi = 4.8584`, matching `0.5 * int(4 - 4*(1-cos(t))^2, t, -pi/2, pi/2)`.",
      "trap": "Choice B adds $+\\pi$ instead of subtracting; Choice C integrates on $[0, \\pi/2]$ without doubling; Choice D reverses outer and inner curves.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "cardioid",
        "polar-area",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-091"
    },
    {
      "id": "w2m2-092",
      "number": 92,
      "subtopic": "Physical Applications",
      "category": "Concept/Twist",
      "twistType": "Hydrostatic Force Centroid Depth Rule",
      "sourceTag": "REE Calc 2 Core — Hydrostatic Force",
      "prompt": "Why can you compute total hydrostatic force on ANY submerged flat vertical plate as $F = \\rho g \\bar{h} A$ without integrating, and when does $\\bar{h}$ equal the plate's geometric midpoint?",
      "choices": [
        "Because fluid density $\\rho$ increases linearly with depth, $\\bar{h}$ is always two-thirds down from the top.",
        "The formula $F = \\rho g \\bar{h} A$ works only for rectangular plates and fails for triangles or circles.",
        "Hydrostatic pressure is constant over the entire plate, so $\\bar{h}$ is always the bottom edge depth.",
        "Because pressure $\\rho g h$ is linear in depth $h$, $\\int \\rho g h\\,dA = \\rho g \\bar{h} A$; $\\bar{h}$ is the midpoint only when the plate has horizontal top-bottom symmetry."
      ],
      "answerIndex": 3,
      "solution": "Hydrostatic force is $F = \\int \\rho g h\\,dA = \\rho g \\int h\\,dA = \\rho g \\bar{h} A$ by the definition of centroid $\\bar{h} = \\frac{1}{A}\\int h\\,dA$. For symmetric plates (rectangles, circles), $\\bar{h}$ is the midpoint; for triangles, $\\bar{h}$ lies $\\frac{1}{3}$ of the altitude from the base (NOT the midpoint!).",
      "calculatorTip": "Shortcut: $F = \\gamma \\bar{h} A$ works for ALL flat submerged plates—just locate the plate's **centroid** depth $\\bar{h}$!",
      "trap": "Choice B claims constant pressure; Choice C falsely restricts $F = \\rho g \\bar{h} A$ to rectangles; Choice D applies triangle centroid ($2/3$ from apex) to all shapes.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "centroid",
        "hydrostatic-force",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-092"
    },
    {
      "id": "w2m2-093",
      "number": 93,
      "subtopic": "Physical Applications",
      "category": "Concept/Twist",
      "twistType": "Tank Pumping Lift-Distance Trap",
      "sourceTag": "REE Calc 2 Core — Work & Pumping",
      "prompt": "A cylindrical tank of height $H = 6\\text{ m}$ is full of water, and water is pumped out to a spout **$2\\text{ m}$ above the top** of the tank. If $y = 0$ is at the tank bottom, what is the lift distance $d(y)$ for a slice at height $y$?",
      "choices": [
        "$d(y) = 2 - y$",
        "$d(y) = 8 - y$",
        "$d(y) = 6 - y$",
        "$d(y) = y + 2$"
      ],
      "answerIndex": 1,
      "solution": "The spout is at $y_{\\text{spout}} = 6 + 2 = 8\\text{ m}$ above the bottom ($y = 0$). A slice at height $y \\in [0, 6]$ must be lifted vertically by $d(y) = 8 - y$.",
      "calculatorTip": "Check endpoints: bottom slice ($y = 0$) lifts $8\\text{ m}$; top slice ($y = 6$) still lifts $2\\text{ m}$ to reach the spout!",
      "trap": "Choice A gives negative distance for $y > 2$; Choice C forgets the extra $2\\text{ m}$ above the tank; Choice D lifts from the top down instead of bottom up.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "lift-distance",
        "subtopic:Physical Applications",
        "work-pumping"
      ],
      "variantGroupId": "solo-w2m2-093"
    },
    {
      "id": "w2m2-094",
      "number": 94,
      "subtopic": "Physical Applications",
      "category": "Concept/Twist",
      "twistType": "Hooke's Law Shifted Stretch Trap",
      "sourceTag": "REE Calc 2 Core — Work (Springs)",
      "prompt": "A spring with stiffness $k = 100\\text{ N/m}$ is already stretched $0.2\\text{ m}$ past its natural length. Why does stretching it an **additional** $0.3\\text{ m}$ NOT require $\\frac{1}{2}k(0.3)^2 = 4.5\\text{ J}$, and what is the true work?",
      "choices": [
        "The lower limit is $0$, so the work is $\\frac{1}{2}(100)(0.5)^2 = 12.5\\text{ J}$.",
        "Work depends only on the incremental stretch $\\Delta x = 0.3\\text{ m}$, so $4.5\\text{ J}$ is actually exact.",
        "The spring constant $k$ doubles past $0.2\\text{ m}$, giving $9.0\\text{ J}$.",
        "Force increases linearly with total displacement $x$ from equilibrium; integrating $100x$ from $0.2$ to $0.5\\text{ m}$ gives $10.5\\text{ J}$."
      ],
      "answerIndex": 3,
      "solution": "Hooke's Law $F(x) = kx$ measures $x$ from the **natural (unstretched) length**, NOT from the already-stretched position. Stretching from $x_1 = 0.2\\text{ m}$ to $x_2 = 0.5\\text{ m}$ requires $W = \\int_{0.2}^{0.5} 100x\\,dx = \\frac{1}{2}(100)(0.5^2 - 0.2^2) = 10.5\\text{ J}$.",
      "calculatorTip": "Always use $W = \\frac{1}{2}k(x_2^2 - x_1^2)$ where $x_1, x_2$ are displacements from **natural length**!",
      "trap": "Choice B uses $\\frac{1}{2}k(x_2 - x_1)^2 = 4.5\\text{ J}$ (biggest spring trap!); Choice C starts from $x_1 = 0$; Choice D invents changing $k$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "hookes-law",
        "subtopic:Physical Applications",
        "work-springs"
      ],
      "variantGroupId": "solo-w2m2-094"
    },
    {
      "id": "w2m2-095",
      "number": 95,
      "subtopic": "Physical Applications",
      "category": "Concept/Twist",
      "twistType": "Moment of Inertia Slicing Axis",
      "sourceTag": "REE Calc 2 Core — Moments of Inertia",
      "prompt": "To compute the moment of inertia $I_y$ of a lamina bounded by $y = f(x) \\ge 0$ on $[a, b]$ about the **$y$-axis** using vertical $dx$-strips, why is $dI_y = x^2 y\\,dx$ valid without a $\\frac{1}{3}$ factor, whereas $dI_x = \\frac{1}{3}y^3\\,dx$ needs $\\frac{1}{3}$?",
      "choices": [
        "Moment of inertia about the $y$-axis uses $x$ to the first power, while $x$-axis uses $y^3$.",
        "Vertical strips cannot compute $I_x$; horizontal $dy$-strips are mandatory for $I_x$.",
        "Every point on a thin vertical strip has the same distance $x$ to the $y$-axis ($r^2 = x^2$), whereas distance to the $x$-axis varies from $0$ to $y$ ($\\int_0^y t^2\\,dt = \\frac{1}{3}y^3$).",
        "Both $dI_x$ and $dI_y$ require a $\\frac{1}{3}$ factor when using vertical strips."
      ],
      "answerIndex": 2,
      "solution": "For a vertical strip of width $dx$ and height $y$, all mass/area elements are at constant distance $x$ from the $y$-axis, so $dI_y = x^2\\,dA = x^2(y\\,dx)$. For the $x$-axis, the strip extends from $0$ to $y$, so its own moment about its base is $dI_x = \\frac{1}{3}y^3\\,dx$.",
      "calculatorTip": "Parallel strip = $r^2\\,dA$; perpendicular strip = $\\frac{1}{3}L^3\\,dx$ (when anchored at the axis)!",
      "trap": "Choices A, B, and D misstate the geometry of differential strips.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "moment-of-inertia",
        "slicing-selection",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-095"
    },
    {
      "id": "w2m2-096",
      "number": 96,
      "subtopic": "Physical Applications",
      "category": "Concept/Twist",
      "twistType": "Parallel Axis Theorem Direction",
      "sourceTag": "REE Calc 2 Core — Moments of Inertia",
      "prompt": "If an area $A$ has moment of inertia $I_x$ about the $x$-axis and its centroid is at $\\bar{y}$, how do you find the centroidal moment of inertia $\\bar{I}_x$?",
      "choices": [
        "$\\bar{I}_x = \\frac{I_x}{A\\bar{y}^2}$; divide by the transfer term.",
        "$\\bar{I}_x = I_x - A\\bar{y}$; subtract the first moment $M_x = A\\bar{y}$.",
        "$\\bar{I}_x = I_x + A\\bar{y}^2$; shifting to the centroid adds $A\\bar{y}^2$.",
        "$\\bar{I}_x = I_x - A\\bar{y}^2$; the centroidal moment of inertia is always the minimum among parallel axes."
      ],
      "answerIndex": 3,
      "solution": "The Parallel Axis Theorem states $I_x = \\bar{I}_x + A\\bar{y}^2$, where $\\bar{I}_x$ is the moment about the **centroidal** axis. Solving for $\\bar{I}_x$ gives $\\bar{I}_x = I_x - A\\bar{y}^2$ (always smaller than $I_x$!).",
      "calculatorTip": "Remember: **centroidal** axis always has the **smallest** $I$, so moving TO the centroid **subtracts** $Ad^2$, and moving AWAY **adds** $Ad^2$.",
      "trap": "Choice B moves in the wrong direction; Choice C forgets to square $\\bar{y}$; Choice D divides instead of subtracting.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "moment-of-inertia",
        "parallel-axis-theorem",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-096"
    },
    {
      "id": "w2m2-097",
      "number": 97,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Centroid of Parabolic Spandrel",
      "sourceTag": "REE Calc 2 — Centroids",
      "prompt": "Find the centroid $(\\bar{x}, \\bar{y})$ of the first-quadrant region bounded by $y = 4 - x^2$, $x = 0$, and $y = 0$.",
      "choices": [
        "$\\left(1,\\; \\frac{8}{5}\\right)$",
        "$\\left(\\frac{3}{4},\\; \\frac{16}{5}\\right)$",
        "$\\left(\\frac{3}{4},\\; \\frac{8}{5}\\right)$",
        "$\\left(\\frac{4}{5},\\; \\frac{3}{2}\\right)$"
      ],
      "answerIndex": 2,
      "solution": "Area $A = \\int_0^2 (4 - x^2)\\,dx = \\frac{16}{3}$. First moments: $M_y = \\int_0^2 x(4 - x^2)\\,dx = \\left[2x^2 - \\frac{x^4}{4}\\right]_0^2 = 4$, so $\\bar{x} = \\frac{4}{16/3} = \\frac{3}{4}$. And $M_x = \\frac{1}{2}\\int_0^2 (4 - x^2)^2\\,dx = \\frac{1}{2}\\left(\\frac{256}{15}\\right) = \\frac{128}{15}$, so $\\bar{y} = \\frac{128/15}{16/3} = \\frac{8}{5}$.",
      "calculatorTip": "Parabola centroid shortcuts (vertex at $(0, h)$, base $b$): $\\bar{x} = \\frac{3}{8}b = \\frac{3}{4}$, $\\bar{y} = \\frac{2}{5}h = \\frac{8}{5}$!",
      "trap": "Choice B omits the $\\frac{1}{2}$ in $M_x = \\frac{1}{2}\\int y^2\\,dx$; Choice C guesses $\\bar{x} = b/2 = 1$; Choice D swaps/guesses fractions.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "centroid",
        "parabolic-region",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-097"
    },
    {
      "id": "w2m2-098",
      "number": 98,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Centroid Between Two Curves",
      "sourceTag": "REE Calc 2 — Centroids",
      "prompt": "Find the $y$-coordinate $\\bar{y}$ of the centroid of the region bounded by $y = x$ and $y = x^2$.",
      "choices": [
        "$\\frac{2}{5}$",
        "$\\frac{1}{3}$",
        "$\\frac{4}{5}$",
        "$\\frac{1}{2}$"
      ],
      "answerIndex": 0,
      "solution": "On $[0, 1]$, $A = \\int_0^1 (x - x^2)\\,dx = \\frac{1}{6}$. The first moment about the $x$-axis is $M_x = \\frac{1}{2}\\int_0^1 (x^2 - x^4)\\,dx = \\frac{1}{2}\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\frac{1}{15}$. Thus $\\bar{y} = \\frac{M_x}{A} = \\frac{1/15}{1/6} = \\frac{2}{5}$.",
      "calculatorTip": "Check: $\\bar{y} = 0.40$ lies nicely between $\\bar{y}_{\\text{triangle}} = 1/3$ and $1/2$.",
      "trap": "Choice B gives $\\bar{x} = 1/2$ instead of $\\bar{y}$; Choice C omits the $\\frac{1}{2}$ in $M_x$; Choice D gives the centroid of the triangle alone.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "area-between-curves",
        "calc2",
        "centroid",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-098"
    },
    {
      "id": "w2m2-099",
      "number": 99,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Moment of Inertia Ix",
      "sourceTag": "REE Calc 2 — Moments of Inertia",
      "prompt": "Find the moment of inertia $I_x$ (about the $x$-axis) of the plane area bounded by $y = \\sqrt{x}$, $y = 0$, and $x = 4$.",
      "choices": [
        "$\\frac{64}{5}$",
        "$\\frac{32}{15}$",
        "$\\frac{64}{15}$",
        "$\\frac{128}{15}$"
      ],
      "answerIndex": 2,
      "solution": "Using vertical strips of height $y = \\sqrt{x}$: $I_x = \\frac{1}{3}\\int_0^4 y^3\\,dx = \\frac{1}{3}\\int_0^4 x^{3/2}\\,dx = \\frac{1}{3}\\left[\\frac{2}{5}x^{5/2}\\right]_0^4 = \\frac{2}{15}(32) = \\frac{64}{15}$.",
      "calculatorTip": "Check: `64/15 = 4.2667`, matching `(1/3)*int(x^1.5, x, 0, 4)`.",
      "trap": "Choice B forgets the $\\frac{1}{3}$ in $dI_x = \\frac{1}{3}y^3\\,dx$; Choice C computes $4^{5/2} = 16$ instead of $32$; Choice D uses $\\frac{2}{3}$ instead of $\\frac{1}{3}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "ix",
        "moment-of-inertia",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-099"
    },
    {
      "id": "w2m2-100",
      "number": 100,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Radius of Gyration ky",
      "sourceTag": "REE Calc 2 — Radius of Gyration",
      "prompt": "Find the radius of gyration $k_y$ (about the $y$-axis) of the triangle bounded by $y = 2x$, $y = 0$, and $x = 3$.",
      "choices": [
        "$\\frac{3}{\\sqrt{3}}$",
        "$\\frac{3\\sqrt{2}}{2}$",
        "$3\\sqrt{2}$",
        "$\\frac{9}{2}$"
      ],
      "answerIndex": 1,
      "solution": "Area $A = \\frac{1}{2}(3)(6) = 9$. Moment of inertia about the $y$-axis: $I_y = \\int_0^3 x^2(2x)\\,dx = \\left[\\frac{x^4}{2}\\right]_0^3 = \\frac{81}{2}$. Then $k_y = \\sqrt{\\frac{I_y}{A}} = \\sqrt{\\frac{81/2}{9}} = \\sqrt{\\frac{9}{2}} = \\frac{3\\sqrt{2}}{2} \\approx 2.121$.",
      "calculatorTip": "Check: $k_y = \\frac{b}{\\sqrt{2}} = \\frac{3}{\\sqrt{2}} = 2.121$ for a right triangle about its apex!",
      "trap": "Choice A uses $\\bar{I}_y$ / wrong factor; Choice C forgets the $1/2$ in $x^4/2$; Choice D forgets to take the square root ($k_y^2 = 9/2$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "moment-of-inertia",
        "radius-of-gyration",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-100"
    },
    {
      "id": "w2m2-101",
      "number": 101,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Pumping Conical Tank",
      "sourceTag": "REE Calc 2 — Work & Pumping",
      "prompt": "An inverted conical tank of radius $R = 3\\text{ m}$ and height $H = 6\\text{ m}$ is full of water of specific weight $\\gamma = \\rho g$. Find the work required to pump all the water to the top rim.",
      "choices": [
        "$81\\pi\\gamma$",
        "$54\\pi\\gamma$",
        "$18\\pi\\gamma$",
        "$27\\pi\\gamma$"
      ],
      "answerIndex": 3,
      "solution": "Place $y = 0$ at the bottom vertex. By similar triangles, a slice at height $y$ has radius $r(y) = \\frac{3}{6}y = \\frac{y}{2}$, area $\\pi\\frac{y^2}{4}$, and lift distance $(6 - y)$. Thus $W = \\gamma\\frac{\\pi}{4}\\int_0^6 y^2(6 - y)\\,dy = \\gamma\\frac{\\pi}{4}\\left[2y^3 - \\frac{y^4}{4}\\right]_0^6 = \\gamma\\frac{\\pi}{4}(432 - 324) = 27\\pi\\gamma$.",
      "calculatorTip": "Centroid shortcut: cone volume $V = \\frac{1}{3}\\pi(3^2)(6) = 18\\pi$; centroid is $\\frac{1}{4}H = 1.5\\text{ m}$ below the top rim, so $W = \\gamma V \\bar{d} = \\gamma(18\\pi)(1.5) = 27\\pi\\gamma$!",
      "trap": "Choice B uses $\\bar{d} = 3\\text{ m}$ (cylinder centroid instead of cone's $H/4$); Choice C forgets the lift distance; Choice D uses $\\frac{3}{4}H$ lift from the vertex.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "conical-tank",
        "subtopic:Physical Applications",
        "work-pumping"
      ],
      "variantGroupId": "solo-w2m2-101"
    },
    {
      "id": "w2m2-102",
      "number": 102,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Pumping Cylindrical Tank Above Rim",
      "sourceTag": "REE Calc 2 — Work & Pumping",
      "prompt": "A vertical cylindrical tank of radius $2\\text{ m}$ and height $5\\text{ m}$ is full of liquid of specific weight $\\gamma$. Find the work to pump all the liquid to an outlet $1\\text{ m}$ **above** the top of the tank.",
      "choices": [
        "$50\\pi\\gamma$",
        "$70\\pi\\gamma$",
        "$20\\pi\\gamma$",
        "$100\\pi\\gamma$"
      ],
      "answerIndex": 1,
      "solution": "Place $y = 0$ at the tank bottom; the outlet is at $y = 6\\text{ m}$. Each horizontal disk has area $4\\pi$ and lifts $(6 - y)\\text{ m}$. Thus $W = 4\\pi\\gamma\\int_0^5 (6 - y)\\,dy = 4\\pi\\gamma\\left[6y - \\frac{y^2}{2}\\right]_0^5 = 4\\pi\\gamma(30 - 12.5) = 70\\pi\\gamma$.",
      "calculatorTip": "Centroid check: $V = 20\\pi$, centroid is $2.5\\text{ m}$ from top ($+1\\text{ m} = 3.5\\text{ m}$ lift), so $W = 20\\pi(3.5)\\gamma = 70\\pi\\gamma$.",
      "trap": "Choice A forgets the $1\\text{ m}$ above the tank ($50\\pi\\gamma$); Choice C multiplies $V = 20\\pi$ by $1\\text{ m}$; Choice D forgets the $1/2$ in $y^2/2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "cylindrical-tank",
        "subtopic:Physical Applications",
        "work-pumping"
      ],
      "variantGroupId": "solo-w2m2-102"
    },
    {
      "id": "w2m2-103",
      "number": 103,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Lifting a Hanging Cable",
      "sourceTag": "REE Calc 2 — Work (Cables)",
      "prompt": "A uniform $20\\text{ m}$ cable with linear weight $40\\text{ N/m}$ hangs vertically from the roof of a building. How much work is required to pull the entire cable up onto the roof?",
      "choices": [
        "$8{,}000\\text{ J}$",
        "$4{,}000\\text{ J}$",
        "$16{,}000\\text{ J}$",
        "$800\\text{ J}$"
      ],
      "answerIndex": 0,
      "solution": "A small segment $dy$ at depth $y \\in [0, 20]$ weighs $40\\,dy\\text{ N}$ and must be lifted $y\\text{ m}$. Thus $W = \\int_0^{20} 40y\\,dy = 20[y^2]_0^{20} = 8{,}000\\text{ J}$.",
      "calculatorTip": "Total weight $= 40 \\times 20 = 800\\text{ N}$; center of mass is at $10\\text{ m}$ depth, so $W = 800 \\times 10 = 8{,}000\\text{ J}$!",
      "trap": "Choice B multiplies total weight $800\\text{ N}$ by the full $20\\text{ m}$ ($16{,}000\\text{ J}$); Choice C divides by $2$ twice; Choice D forgets to multiply by $10\\text{ m}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "physics-calc",
        "subtopic:Physical Applications",
        "work-cables"
      ],
      "variantGroupId": "solo-w2m2-103"
    },
    {
      "id": "w2m2-104",
      "number": 104,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Hydrostatic Force on Submerged Triangle",
      "sourceTag": "REE Calc 2 — Hydrostatic Force",
      "prompt": "A vertical triangular plate of top width $4\\text{ m}$ and height $3\\text{ m}$ is submerged in a fluid of specific weight $\\gamma$ with its top edge flush with the fluid surface. Find the total hydrostatic force on one side.",
      "choices": [
        "$6\\gamma$",
        "$12\\gamma$",
        "$9\\gamma$",
        "$18\\gamma$"
      ],
      "answerIndex": 0,
      "solution": "The plate area is $A = \\frac{1}{2}(4)(3) = 6\\text{ m}^2$, and its centroid lies $\\bar{h} = \\frac{1}{3}(3) = 1\\text{ m}$ below the top base (surface). Thus $F = \\gamma \\bar{h} A = \\gamma(1)(6) = 6\\gamma$. (Or integrate $\\gamma \\int_0^3 h\\cdot 4\\left(1 - \\frac{h}{3}\\right)\\,dh = 6\\gamma$.)",
      "calculatorTip": "Remember: a triangle's centroid is $\\frac{1}{3}H$ from its **base** ($\\frac{2}{3}H$ from its apex).",
      "trap": "Choice B uses $\\bar{h} = 2\\text{ m}$ (measured from apex instead of base); Choice C uses $\\bar{h} = 1.5\\text{ m}$ (midpoint); Choice D uses rectangle area $12$ with $1.5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "hydrostatic-force",
        "subtopic:Physical Applications",
        "triangular-plate"
      ],
      "variantGroupId": "solo-w2m2-104"
    },
    {
      "id": "w2m2-105",
      "number": 105,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Hydrostatic Force on Deep Rectangle",
      "sourceTag": "REE Calc 2 — Hydrostatic Force",
      "prompt": "A vertical rectangular gate $4\\text{ m}$ wide and $3\\text{ m}$ tall is submerged in fluid of specific weight $\\gamma$ with its top edge $2\\text{ m}$ below the surface. Find the hydrostatic force on the gate.",
      "choices": [
        "$24\\gamma$",
        "$42\\gamma$",
        "$60\\gamma$",
        "$18\\gamma$"
      ],
      "answerIndex": 1,
      "solution": "Area $A = 4 \\times 3 = 12\\text{ m}^2$. Its centroid is $1.5\\text{ m}$ below the top edge, so $\\bar{h} = 2 + 1.5 = 3.5\\text{ m}$ below the surface. Thus $F = \\gamma \\bar{h} A = \\gamma(3.5)(12) = 42\\gamma$.",
      "calculatorTip": "Check by integration: $4\\gamma \\int_2^5 h\\,dh = 2\\gamma(25 - 4) = 42\\gamma$.",
      "trap": "Choice A uses top-edge depth $2\\text{ m}$; Choice C uses bottom-edge depth $5\\text{ m}$; Choice D uses $\\bar{h} = 1.5\\text{ m}$ (forgets the $2\\text{ m}$ depth).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "hydrostatic-force",
        "rectangular-plate",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-105"
    },
    {
      "id": "w2m2-106",
      "number": 106,
      "subtopic": "Physical Applications",
      "category": "Computation",
      "twistType": "Hydrostatic Force on Semicircle",
      "sourceTag": "REE Calc 2 — Hydrostatic Force",
      "prompt": "A vertical semicircular gate of radius $3\\text{ m}$ has its straight diameter flush with the fluid surface (specific weight $\\gamma$). Find the hydrostatic force on the gate.",
      "choices": [
        "$27\\gamma$",
        "$\\frac{27\\pi}{2}\\gamma$",
        "$18\\gamma$",
        "$9\\pi\\gamma$"
      ],
      "answerIndex": 2,
      "solution": "By $u$-substitution on $F = \\gamma \\int_0^3 y \\cdot 2\\sqrt{9 - y^2}\\,dy$ ($u = 9 - y^2, du = -2y\\,dy$): $F = \\gamma \\int_0^9 u^{1/2}\\,du = \\gamma \\left[\\frac{2}{3}u^{3/2}\\right]_0^9 = \\frac{2}{3}(27)\\gamma = 18\\gamma$. (Notice $\\pi$ cancels out cleanly!)",
      "calculatorTip": "Centroid check: $A = \\frac{9\\pi}{2}$, $\\bar{h} = \\frac{4R}{3\\pi} = \\frac{4}{\\pi}$, so $F = \\gamma\\left(\\frac{4}{\\pi}\\right)\\left(\\frac{9\\pi}{2}\\right) = 18\\gamma$!",
      "trap": "Choice A drops the $\\frac{2}{3}$ factor from integrating $u^{1/2}$; Choices B and D keep $\\pi$ by misapplying $\\bar{h}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Physical Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "hydrostatic-force",
        "semicircle",
        "subtopic:Physical Applications"
      ],
      "variantGroupId": "solo-w2m2-106"
    },
    {
      "id": "w2m2-107",
      "number": 107,
      "subtopic": "Geometric Applications",
      "category": "Computation",
      "twistType": "Polar Cardioid Arc Length",
      "sourceTag": "REE Calc 2 — Arc Length",
      "prompt": "Find the total perimeter (arc length) of the cardioid $r = 2(1 + \\cos\\theta)$.",
      "choices": [
        "$16$",
        "$8\\pi$",
        "$16\\pi$",
        "$8$"
      ],
      "answerIndex": 0,
      "solution": "Compute $r^2 + (r')^2 = 4(1 + 2\\cos\\theta + \\cos^2\\theta) + 4\\sin^2\\theta = 8(1 + \\cos\\theta) = 16\\cos^2(\\theta/2)$. By symmetry on $[0, \\pi]$ where $\\cos(\\theta/2) \\ge 0$: $L = 2\\int_0^{\\pi} 4\\cos\\left(\\frac{\\theta}{2}\\right)\\,d\\theta = 8\\left[2\\sin\\left(\\frac{\\theta}{2}\\right)\\right]_0^{\\pi} = 16$.",
      "calculatorTip": "Cardioid perimeter formula: $L = 8a = 8(2) = 16$ (no $\\pi$!).",
      "trap": "Choice B forgets to double $[0, \\pi]$ or drops the factor $2$ from $d(\\theta/2)$; Choices C and D wrongly insert $\\pi$ into cardioid arc length.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Geometric Applications"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "arc-length",
        "calc2",
        "polar-curve",
        "subtopic:Geometric Applications"
      ],
      "variantGroupId": "solo-w2m2-107"
    },
    {
      "id": "w2m2-108",
      "number": 108,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "nth-Term Test One-Way Trap",
      "sourceTag": "REE Calc 2 Core — Series Convergence",
      "prompt": "For the series $\\sum_{n=1}^{\\infty} \\frac{n}{2n + 1}$ and $\\sum_{n=1}^{\\infty} \\frac{1}{n}$, why does the $n$th-Term Test prove divergence for the first series yet tell you **nothing** about the second?",
      "choices": [
        "The $n$th-Term Test only works for alternating series and fails for positive terms.",
        "Both series converge because their terms decrease monotonically toward finite limits.",
        "Because $\\lim a_n = \\frac{1}{2} \\ne 0$ guarantees divergence; $\\lim a_n = 0$ is necessary for convergence but NOT sufficient (since $\\sum \\frac{1}{n}$ diverges).",
        "Because $\\lim \\frac{1}{n} = 0$, the $n$th-Term Test proves $\\sum \\frac{1}{n}$ converges."
      ],
      "answerIndex": 2,
      "solution": "The $n$th-Term Test for Divergence states: if $\\lim_{n\\to\\infty} a_n \\ne 0$ (like $\\frac{n}{2n+1} \\to \\frac{1}{2}$), the series **must diverge**. If $\\lim_{n\\to\\infty} a_n = 0$ (like $\\frac{1}{n} \\to 0$), the test is **inconclusive**—the harmonic series diverges while $\\sum \\frac{1}{n^2}$ converges.",
      "calculatorTip": "Never write 'converges by $n$th-term test'—that test can ONLY prove divergence!",
      "trap": "Choice B is the #1 series misconception; Choices C and D state false rules.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "nth-term-test",
        "series-tests",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-108"
    },
    {
      "id": "w2m2-109",
      "number": 109,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "Conditional vs Absolute Convergence",
      "sourceTag": "REE Calc 2 Core — Alternating Series",
      "prompt": "How is $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt{n}}$ classified, and why?",
      "choices": [
        "Absolutely convergent; any series that passes the Alternating Series Test is absolutely convergent.",
        "Conditionally convergent only for $n > 1$; at $n = 1$ the Ratio Test gives $L > 1$.",
        "Conditionally convergent; it converges by the Alternating Series Test, but $\\sum \\frac{1}{\\sqrt{n}}$ diverges ($p = \\frac{1}{2} \\le 1$).",
        "Divergent; since the $p$-series $\\sum n^{-1/2}$ diverges, adding $(-1)^n$ cannot make it converge."
      ],
      "answerIndex": 2,
      "solution": "Let $b_n = \\frac{1}{\\sqrt{n}}$. Since $b_n > 0$, decreasing, and $\\lim b_n = 0$, $\\sum \\frac{(-1)^n}{\\sqrt{n}}$ converges by the Alternating Series Test. However, $\\sum |a_n| = \\sum n^{-1/2}$ is a divergent $p$-series ($p = \\frac{1}{2} \\le 1$). Thus it is **conditionally convergent**.",
      "calculatorTip": "Test $\\sum |a_n|$ first: if it converges $\\to$ **absolutely convergent**; if $\\sum |a_n|$ diverges but $\\sum a_n$ converges $\\to$ **conditionally convergent**.",
      "trap": "Choice A confuses alternating convergence with absolute convergence; Choice B misuses the Ratio Test ($L=1$ here); Choice D ignores alternating cancellation.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "conditional-convergence",
        "series-tests",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-109"
    },
    {
      "id": "w2m2-110",
      "number": 110,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "Ratio Test L = 1 Inconclusive Trap",
      "sourceTag": "REE Calc 2 Core — Ratio Test",
      "prompt": "When applying the Ratio Test to $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$, you obtain $L = \\lim_{n\\to\\infty} \\frac{n^2}{(n+1)^2} = 1$. What does $L = 1$ mean?",
      "choices": [
        "The series converges to $1$ by the Ratio Test.",
        "The series is conditionally convergent because $L = 1$ is the boundary.",
        "The series diverges because convergence requires $L < 1$ strictly.",
        "The Ratio Test is inconclusive; you must switch to another test ($p$-series with $p = 2 > 1$ proves it converges)."
      ],
      "answerIndex": 3,
      "solution": "The Ratio Test gives: $L < 1 \\implies$ absolutely convergent; $L > 1 \\implies$ divergent; **$L = 1 \\implies$ inconclusive** (both $\\sum 1/n$ and $\\sum 1/n^2$ give $L = 1$!). You must use the $p$-series or Integral Test instead.",
      "calculatorTip": "Ratio Test works great for factorials ($n!$) and exponentials ($r^n$), but ALWAYS gives $L = 1$ on pure polynomials/algebraic $p$-series!",
      "trap": "Choice B treats $L = 1$ like $r = 1$ in a geometric series; Choice C and D invent false meanings for $L = 1$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "ratio-test",
        "series-tests",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-110"
    },
    {
      "id": "w2m2-111",
      "number": 111,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "Missing-Powers Power Series Radius",
      "sourceTag": "REE Calc 2 Core — Power Series",
      "prompt": "For $\\sum_{n=0}^{\\infty} \\frac{x^{2n}}{4^n}$, why does the shortcut $R = \\lim |c_n / c_{n+1}| = 4$ give the **wrong** radius of convergence, and what is the true $R$?",
      "choices": [
        "Missing powers make the radius $R = \\infty$ because half the terms are zero.",
        "The shortcut is right: $R = 4$ because the denominator is $4^n$.",
        "Every odd power of $x$ has coefficient $0$; applying the full Ratio Test $|x^2/4| < 1$ gives $|x| < 2$, so $R = 2$.",
        "Taking the square root gives $R = \\frac{1}{2}$ because the $2n$ exponent inverts $4$."
      ],
      "answerIndex": 2,
      "solution": "The shortcut $R = \\lim |c_n/c_{n+1}|$ assumes consecutive powers $x^n, x^{n+1}$. With $x^{2n}$, $\\lim \\left|\\frac{x^{2(n+1)}/4^{n+1}}{x^{2n}/4^n}\\right| = \\frac{|x|^2}{4} < 1 \\implies |x|^2 < 4 \\implies |x| < 2$, so $R = 2$. (Same as geometric series with ratio $r = x^2/4$!)",
      "calculatorTip": "Whenever you see $x^{2n}$ or $x^{3n}$, ALWAYS use the full Ratio Test $\\lim |a_{n+1}/a_n| < 1$ with $x$ included!",
      "trap": "Choice A is false; Choice B blindly uses $c_n/c_{n+1} = 4$; Choice D inverts $2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "power-series",
        "radius-of-convergence",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-111"
    },
    {
      "id": "w2m2-112",
      "number": 112,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "Power Series Endpoint Testing",
      "sourceTag": "REE Calc 2 Core — Power Series",
      "prompt": "For $\\sum_{n=1}^{\\infty} \\frac{(x - 3)^n}{n \\cdot 2^n}$, the Ratio Test gives $|x - 3| < 2$, i.e., $(1, 5)$. Why can't you leave the answer as $(1, 5)$, and what is the exact interval of convergence?",
      "choices": [
        "Power series always include both endpoints when $n$ is in the denominator, giving $[1, 5]$.",
        "The Ratio Test gives $L = 1$ (inconclusive) at $x = 1$ and $x = 5$; testing both gives $[1, 5)$ (converges at $x = 1$, diverges at $x = 5$).",
        "Power series always exclude both endpoints by the Ratio Test, so $(1, 5)$ is already exact.",
        "At $x = 1$, $\\sum \\frac{(-1)^n}{n}$ diverges, while at $x = 5$, $\\sum \\frac{1}{n}$ converges, giving $(1, 5]$."
      ],
      "answerIndex": 1,
      "solution": "At $x = 1$: $\\sum \\frac{(-2)^n}{n\\cdot 2^n} = \\sum \\frac{(-1)^n}{n}$ (alternating harmonic series — **converges**). At $x = 5$: $\\sum \\frac{2^n}{n\\cdot 2^n} = \\sum \\frac{1}{n}$ (harmonic series — **diverges**). Exact interval: $[1, 5)$.",
      "calculatorTip": "Always plug in BOTH $x = a - R$ and $x = a + R$ separately when asked for the **interval** of convergence!",
      "trap": "Choices B and C skip endpoint checks; Choice D swaps convergent alternating harmonic with divergent harmonic.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "interval-of-convergence",
        "power-series",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-112"
    },
    {
      "id": "w2m2-113",
      "number": 113,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "Alternating Series Remainder Bound",
      "sourceTag": "REE Calc 2 Core — Taylor & Error Bounds",
      "prompt": "If $\\cos(0.2)$ is approximated by $1 - \\frac{(0.2)^2}{2!} + \\frac{(0.2)^4}{4!}$, what guarantees that the error is strictly less than $\\frac{(0.2)^6}{6!}$?",
      "choices": [
        "By the Alternating Series Estimation Theorem, for a convergent alternating series with decreasing $|a_n| \\to 0$, $|R_n| \\le |a_{n+1}|$.",
        "Taylor's theorem only bounds the error by $1$ unless $x > 1$.",
        "The Ratio Test guarantees that the error equals the last included term $\\frac{(0.2)^4}{4!}$.",
        "Because $\\cos x$ is even, all odd-degree error terms double the bound to $2\\frac{(0.2)^6}{6!}$."
      ],
      "answerIndex": 0,
      "solution": "Since $\\cos(0.2) = \\sum_{k=0}^{\\infty} (-1)^k \\frac{(0.2)^{2k}}{(2k)!}$ is an alternating series with decreasing positive terms approaching $0$, truncating after the $k=2$ term ($\\frac{(0.2)^4}{4!}$) leaves an error smaller in magnitude than the **first omitted term** $\\frac{(0.2)^6}{6!} \\approx 8.89 \\times 10^{-8}$.",
      "calculatorTip": "Alternating series error = size of the **first omitted** nonzero term!",
      "trap": "Choice B uses the last included term instead of the first omitted term; Choices C and D are false.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "error-bound",
        "subtopic:Series & Taylor Polynomials",
        "taylor-series"
      ],
      "variantGroupId": "solo-w2m2-113"
    },
    {
      "id": "w2m2-114",
      "number": 114,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Concept/Twist",
      "twistType": "Taylor Coefficient Factorial Trap",
      "sourceTag": "REE Calc 2 Core — Taylor Series",
      "prompt": "If the Taylor series of $f(x)$ centered at $a = 2$ is $\\sum_{n=0}^{\\infty} \\frac{3^n}{(n+1)}(x - 2)^n$, what is $f^{(4)}(2)$?",
      "choices": [
        "$\\frac{81}{5}\\cdot 4! = \\frac{1944}{5}$ (multiply $c_4$ by $4! = 24$)",
        "$\\frac{81}{5}$ (read $c_4$ directly without multiplying by $4!$)",
        "$\\frac{81}{5 \\cdot 24} = \\frac{27}{40}$ (divide $c_4$ by $4!$)",
        "$\\frac{27}{4}\\cdot 3! = \\frac{81}{2}$ (use $n = 3$ instead of $n = 4$)"
      ],
      "answerIndex": 0,
      "solution": "The $n$th Taylor coefficient is $c_n = \\frac{f^{(n)}(a)}{n!}$, so $f^{(n)}(a) = n! \\cdot c_n$. For $n = 4$: $c_4 = \\frac{3^4}{4+1} = \\frac{81}{5}$, hence $f^{(4)}(2) = 4! \\cdot \\frac{81}{5} = 24 \\cdot \\frac{81}{5} = \\frac{1944}{5}$.",
      "calculatorTip": "Never forget: $c_n = \\frac{f^{(n)}(a)}{n!}$, so solving for $f^{(n)}(a)$ **multiplies** by $n!$!",
      "trap": "Choice B forgets $4!$; Choice C divides by $4!$ instead of multiplying; Choice D uses $n=3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "subtopic:Series & Taylor Polynomials",
        "taylor-coefficients",
        "taylor-series"
      ],
      "variantGroupId": "solo-w2m2-114"
    },
    {
      "id": "w2m2-115",
      "number": 115,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Shifted Geometric Series Sum",
      "sourceTag": "REE Calc 2 — Geometric Series",
      "prompt": "Find the exact sum of the infinite series $\\sum_{n=2}^{\\infty} 3\\left(\\frac{1}{4}\\right)^n$.",
      "choices": [
        "$4$",
        "$\\frac{1}{4}$",
        "$1$",
        "$\\frac{3}{4}$"
      ],
      "answerIndex": 1,
      "solution": "Identify the **first term** at $n = 2$: $a_1 = 3\\left(\\frac{1}{4}\\right)^2 = \\frac{3}{16}$, and common ratio $r = \\frac{1}{4}$. Thus $S = \\frac{a_1}{1 - r} = \\frac{3/16}{1 - 1/4} = \\frac{3/16}{3/4} = \\frac{1}{4}$.",
      "calculatorTip": "Always plug in the **starting index** ($n = 2$, not $n = 0$!) to get the numerator $a_1$ in $\\frac{a_1}{1 - r}$!",
      "trap": "Choice A starts at $n = 0$ ($a_1 = 3 \\implies S = 4$); Choice C starts at $n = 1$ ($a_1 = 3/4 \\implies S = 1$); Choice D forgets to divide by $1 - r = 3/4$ properly.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "geometric-series",
        "shifted-index",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-115"
    },
    {
      "id": "w2m2-116",
      "number": 116,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Telescoping Series Sum",
      "sourceTag": "REE Calc 2 — Telescoping Series",
      "prompt": "Find the exact sum of $\\sum_{n=1}^{\\infty} \\frac{1}{n(n + 2)}$.",
      "choices": [
        "$\\frac{3}{4}$",
        "$1$",
        "$\\frac{3}{2}$",
        "$\\frac{1}{2}$"
      ],
      "answerIndex": 0,
      "solution": "Using partial fractions, $\\frac{1}{n(n+2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n+2}\\right)$. The $N$th partial sum telescopes with gap $2$: $S_N = \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{N+1} - \\frac{1}{N+2}\\right) \\to \\frac{1}{2}\\left(\\frac{3}{2}\\right) = \\frac{3}{4}$.",
      "calculatorTip": "Write out the first 4 terms of $S_N$ so you don't miss the surviving $\\frac{1}{2}$ when the gap is $2$!",
      "trap": "Choice B cancels $\\frac{1}{2}$ wrongly (gap $1$ vs gap $2$); Choice C forgets the $\\frac{1}{2}$ factor or drops $\\frac{1}{2}$; Choice D omits the $\\frac{1}{2}$ coefficient in partial fractions.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "partial-fractions",
        "subtopic:Series & Taylor Polynomials",
        "telescoping-series"
      ],
      "variantGroupId": "solo-w2m2-116"
    },
    {
      "id": "w2m2-117",
      "number": 117,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Integral Test Value",
      "sourceTag": "REE Calc 2 — Integral Test",
      "prompt": "To test $\\sum_{n=2}^{\\infty} \\frac{1}{n(\\ln n)^3}$ by the Integral Test, evaluate $\\int_2^{\\infty} \\frac{dx}{x(\\ln x)^3}$.",
      "choices": [
        "$\\infty$ (diverges)",
        "$\\frac{1}{3(\\ln 2)^3}$ (converges)",
        "$\\frac{1}{(\\ln 2)^2}$ (converges)",
        "$\\frac{1}{2(\\ln 2)^2}$ (converges)"
      ],
      "answerIndex": 3,
      "solution": "Let $u = \\ln x$ ($du = \\frac{dx}{x}$). Then $\\int_{\\ln 2}^{\\infty} u^{-3}\\,du = \\lim_{b\\to\\infty}\\left[-\\frac{1}{2u^2}\\right]_{\\ln 2}^b = \\frac{1}{2(\\ln 2)^2} < \\infty$. Since the integral converges, the series converges.",
      "calculatorTip": "Note: the Integral Test tells us the series converges, though the series sum is NOT equal to $\\frac{1}{2(\\ln 2)^2}$.",
      "trap": "Choice A confuses $p=3>1$ with $p=1$; Choice B keeps exponent $3$; Choice C drops the $\\frac{1}{2}$ from integrating $u^{-3}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "improper-integrals",
        "integral-test",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-117"
    },
    {
      "id": "w2m2-118",
      "number": 118,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Partial Sum & Error Bound",
      "sourceTag": "REE Calc 2 — Alternating Series",
      "prompt": "Compute the 4th partial sum $S_4 = \\sum_{n=1}^{4} \\frac{(-1)^{n-1}}{n!}$ approximating $1 - e^{-1}$.",
      "choices": [
        "$\\frac{5}{8}$",
        "$\\frac{11}{24}$",
        "$\\frac{17}{24}$",
        "$\\frac{2}{3}$"
      ],
      "answerIndex": 0,
      "solution": "$S_4 = 1 - \\frac{1}{2!} + \\frac{1}{3!} - \\frac{1}{4!} = 1 - \\frac{1}{2} + \\frac{1}{6} - \\frac{1}{24} = \\frac{24 - 12 + 4 - 1}{24} = \\frac{15}{24} = \\frac{5}{8} = 0.625$ (within $\\frac{1}{5!} = 0.0083$ of $1 - e^{-1} \\approx 0.6321$).",
      "calculatorTip": "Check: `1 - 1/2 + 1/6 - 1/24 = 0.625` = `5/8`.",
      "trap": "Choice B stops at $S_3 = 2/3$; Choice C adds $+1/24$ instead of subtracting; Choice D subtracts $-1/6$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "alternating-series",
        "calc2",
        "partial-sum",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-118"
    },
    {
      "id": "w2m2-119",
      "number": 119,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Power Series Radius & Interval",
      "sourceTag": "REE Calc 2 — Power Series",
      "prompt": "Find the exact interval of convergence of $\\sum_{n=0}^{\\infty} \\frac{(x - 4)^n}{3^n \\sqrt{n + 1}}$.",
      "choices": [
        "$[1,\\; 7)$",
        "$(1,\\; 7)$",
        "$[1,\\; 7]$",
        "$(1,\\; 7]$"
      ],
      "answerIndex": 0,
      "solution": "Ratio Test: $\\lim_{n\\to\\infty} \\frac{|x - 4|}{3}\\sqrt{\\frac{n+1}{n+2}} = \\frac{|x - 4|}{3} < 1 \\implies R = 3$, centered at $a = 4$, giving open interval $(1, 7)$. At $x = 1$: $\\sum \\frac{(-1)^n}{\\sqrt{n+1}}$ converges (Alternating Series Test). At $x = 7$: $\\sum \\frac{1}{\\sqrt{n+1}}$ diverges ($p = \\frac{1}{2} \\le 1$). Exact interval: $[1, 7)$.",
      "calculatorTip": "Endpoint check: alternating $p=1/2$ converges ($[$); positive $p=1/2$ diverges ($)$).",
      "trap": "Choice B skips endpoints; Choice C swaps the endpoint results; Choice D assumes both endpoints converge.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "interval-of-convergence",
        "power-series",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-119"
    },
    {
      "id": "w2m2-120",
      "number": 120,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Factorial Ratio Radius of Convergence",
      "sourceTag": "REE Calc 2 — Power Series",
      "prompt": "Find the radius of convergence $R$ of $\\sum_{n=0}^{\\infty} \\frac{(n!)^2}{(2n)!}\\,x^n$.",
      "choices": [
        "$R = \\infty$",
        "$R = \\frac{1}{4}$",
        "$R = 4$",
        "$R = 2$"
      ],
      "answerIndex": 2,
      "solution": "Apply the Ratio Test: $\\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty} \\frac{[(n+1)!]^2}{(2n+2)!} \\cdot \\frac{(2n)!}{(n!)^2} |x| = \\lim_{n\\to\\infty} \\frac{(n+1)^2}{(2n+2)(2n+1)} |x| = \\frac{1}{4}|x|$. Setting $\\frac{1}{4}|x| < 1$ gives $|x| < 4$, so $R = 4$.",
      "calculatorTip": "Careful with $(2(n+1))! = (2n+2)! = (2n+2)(2n+1)(2n)!$—do NOT write $(2n+1)!$!",
      "trap": "Choice A thinks $(2n)!$ in the denominator forces $R = \\infty$; Choice B inverts $L = |x|/4$ to $R = 1/4$; Choice D makes the $(2n+1)!$ error or takes $\\sqrt{4}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "power-series",
        "ratio-test",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-120"
    },
    {
      "id": "w2m2-121",
      "number": 121,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Maclaurin Substitution",
      "sourceTag": "REE Calc 2 — Maclaurin Series",
      "prompt": "Find the first three nonzero terms of the Maclaurin series for $f(x) = x^2 e^{-x^2}$.",
      "choices": [
        "$x^2 - x^4 + \\frac{x^6}{6}$",
        "$x^2 + x^4 + \\frac{x^6}{2}$",
        "$1 - x^2 + \\frac{x^4}{2}$",
        "$x^2 - x^4 + \\frac{x^6}{2}$"
      ],
      "answerIndex": 3,
      "solution": "Start from $e^u = 1 + u + \\frac{u^2}{2!} + \\cdots$ with $u = -x^2$: $e^{-x^2} = 1 - x^2 + \\frac{x^4}{2} - \\cdots$. Multiply by $x^2$: $x^2 e^{-x^2} = x^2 - x^4 + \\frac{x^6}{2} - \\cdots$.",
      "calculatorTip": "Substitute into known Maclaurin series instead of taking 6 derivatives!",
      "trap": "Choice A uses $3! = 6$ instead of $2! = 2$; Choice B drops the alternating minus signs; Choice C forgets to multiply by $x^2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "maclaurin-series",
        "substitution",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-121"
    },
    {
      "id": "w2m2-122",
      "number": 122,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Term-by-Term Series Integration",
      "sourceTag": "REE Calc 2 — Power Series",
      "prompt": "Express $\\int \\frac{dx}{1 + x^3}$ as a power series (first three nonzero terms, omitting $+C$).",
      "choices": [
        "$1 - x^3 + x^6$",
        "$x + \\frac{x^4}{4} + \\frac{x^7}{7}$",
        "$x - \\frac{x^4}{4} + \\frac{x^7}{7}$",
        "$x - \\frac{x^4}{3} + \\frac{x^7}{6}$"
      ],
      "answerIndex": 2,
      "solution": "Rewrite $\\frac{1}{1 + x^3} = \\frac{1}{1 - (-x^3)} = 1 - x^3 + x^6 - \\cdots$ (for $|x| < 1$). Integrating term by term gives $x - \\frac{x^4}{4} + \\frac{x^7}{7} - \\cdots$.",
      "calculatorTip": "Geometric series $\\frac{1}{1 - u} = 1 + u + u^2 + \\cdots$ lets you integrate non-elementary functions in seconds!",
      "trap": "Choice A forgets to integrate; Choice B uses $+x^3$ instead of $-x^3$; Choice D forgets to add $1$ to the exponent in the denominator.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "power-series",
        "subtopic:Series & Taylor Polynomials",
        "term-by-term-integration"
      ],
      "variantGroupId": "solo-w2m2-122"
    },
    {
      "id": "w2m2-123",
      "number": 123,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Taylor Polynomial Centered at a = 4",
      "sourceTag": "REE Calc 2 — Taylor Polynomials",
      "prompt": "Find the degree-2 Taylor polynomial $T_2(x)$ of $f(x) = \\sqrt{x}$ centered at $a = 4$.",
      "choices": [
        "$2 + \\frac{1}{2}(x - 4) - \\frac{1}{32}(x - 4)^2$",
        "$2 + \\frac{1}{4}x - \\frac{1}{64}x^2$",
        "$2 + \\frac{1}{4}(x - 4) - \\frac{1}{32}(x - 4)^2$",
        "$2 + \\frac{1}{4}(x - 4) - \\frac{1}{64}(x - 4)^2$"
      ],
      "answerIndex": 3,
      "solution": "Compute derivatives at $a = 4$: $f(4) = 2$; $f'(x) = \\frac{1}{2\\sqrt{x}} \\implies f'(4) = \\frac{1}{4}$; $f''(x) = -\\frac{1}{4x^{3/2}} \\implies f''(4) = -\\frac{1}{32}$. Thus $T_2(x) = 2 + \\frac{1}{4}(x - 4) + \\frac{-1/32}{2!}(x - 4)^2 = 2 + \\frac{1}{4}(x - 4) - \\frac{1}{64}(x - 4)^2$.",
      "calculatorTip": "Check at $x = 4.1$: $T_2(4.1) = 2.024844$, matching $\\sqrt{4.1} = 2.024846$ to 5 decimal places!",
      "trap": "Choice B forgets to divide $f''(4) = -1/32$ by $2! = 2$; Choice C uses $x$ instead of $(x - 4)$; Choice D uses $f'(4) = 1/2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "centered-taylor",
        "subtopic:Series & Taylor Polynomials",
        "taylor-polynomial"
      ],
      "variantGroupId": "solo-w2m2-123"
    },
    {
      "id": "w2m2-124",
      "number": 124,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Limit via Maclaurin Expansion",
      "sourceTag": "REE Calc 2 — Maclaurin Applications",
      "prompt": "Evaluate $\\lim_{x \\to 0} \\frac{\\sin x - x + \\frac{x^3}{6}}{x^5}$ using Maclaurin series.",
      "choices": [
        "$0$",
        "$\\frac{1}{24}$",
        "$-\\frac{1}{120}$",
        "$\\frac{1}{120}$"
      ],
      "answerIndex": 3,
      "solution": "Substitute $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\cdots$. The $x$ and $\\frac{x^3}{6}$ terms cancel completely, leaving $\\lim_{x\\to 0} \\frac{x^5/120 - x^7/5040 + \\cdots}{x^5} = \\frac{1}{120}$.",
      "calculatorTip": "Maclaurin expansion beats applying L'Hôpital's Rule **five times** in a row!",
      "trap": "Choice B uses $4! = 24$ instead of $5! = 120$; Choice C flips the sign of $+x^5/5!$; Choice D assumes higher powers vanish.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "limits",
        "maclaurin-series",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-124"
    },
    {
      "id": "w2m2-125",
      "number": 125,
      "subtopic": "Series & Taylor Polynomials",
      "category": "Computation",
      "twistType": "Root Test Limit Evaluation",
      "sourceTag": "REE Calc 2 — Root Test",
      "prompt": "Apply the Root Test to $\\sum_{n=1}^{\\infty} \\left(\\frac{2n + 1}{5n - 1}\\right)^n$. What is $L = \\lim_{n\\to\\infty} |a_n|^{1/n}$, and what does it prove?",
      "choices": [
        "$L = \\frac{5}{2} > 1$; the series diverges.",
        "$L = \\frac{2}{5} < 1$; the series converges.",
        "$L = 0 < 1$; the series converges.",
        "$L = 1$; the Root Test is inconclusive."
      ],
      "answerIndex": 1,
      "solution": "Taking the $n$th root cancels the outer exponent $n$: $L = \\lim_{n\\to\\infty} \\left|\\frac{2n + 1}{5n - 1}\\right| = \\frac{2}{5}$. Because $L = \\frac{2}{5} < 1$, the series converges absolutely by the Root Test.",
      "calculatorTip": "Whenever the entire $n$th term is raised to the $n$th power, use the **Root Test** instead of the Ratio Test!",
      "trap": "Choice A inverts the leading coefficients; Choice C confuses $(2/5)^n \\to 0$ (which is $a_n$, not $|a_n|^{1/n}$); Choice D misreads the limit.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Integral Calculus",
        "Series & Taylor Polynomials"
      ],
      "prcTopic": "F. Calculus 2 (Integral Calculus)",
      "secondaryTags": [
        "calc2",
        "root-test",
        "series-tests",
        "subtopic:Series & Taylor Polynomials"
      ],
      "variantGroupId": "solo-w2m2-125"
    }
  ]
});
