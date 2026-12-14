window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_math_calc1",
  "title": "Math Wave 2: Calculus 1 (Differential Calculus)",
  "shortTitle": "Math Wave 2: Calc 1",
  "subject": "Mathematics",
  "weekTag": "Wave 2 Gap-Fill Pack",
  "recommendedMinutes": 150,
  "description": "105 original, Python/SymPy-verified Differential Calculus questions (42 Concept/Twist, 63 Computation) emphasizing calculus interpretation, hypothesis/failure checks, method selection, reversed unknowns, related rates, optimization, implicit/parametric/partial derivatives, and curvature.",
  "codes": {
    "Differential & Integral Calculus": "Math 06–07"
  },
  "questions": [
    {
      "id": "w2m1-001",
      "number": 1,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "Non-Indeterminate L'Hôpital Trap",
      "sourceTag": "Wave 2 Calc 1 — Hypothesis Check",
      "prompt": "A student evaluates $\\lim_{x \\to 1} \\frac{x^2 + 7}{x + 2}$ by differentiating numerator and denominator separately to get $\\frac{2(1)}{1} = 2$. Which statement correctly explains the error and gives the true limit?",
      "choices": [
        "Direct substitution gives $\\frac{8}{3}$ (not indeterminate); true limit is $\\frac{8}{3}$.",
        "L'Hôpital's Rule only applies as $x \\to 0$ or $x \\to \\infty$; the true limit is $\\frac{8}{3}$.",
        "The Quotient Rule must be used inside limits; the true limit is $-\\frac{5}{9}$.",
        "The student's answer $2$ is correct because both $x^2+7$ and $x+2$ are continuous at $x=1$."
      ],
      "answerIndex": 0,
      "solution": "Always test direct substitution first! Plugging in $x = 1$ gives $\\frac{1^2 + 7}{1 + 2} = \\frac{8}{3}$, a finite determinate fraction. Because it is neither $\\frac{0}{0}$ nor $\\frac{\\infty}{\\infty}$, L'Hôpital's Rule is invalid here. ChoiceB falsely restricts L'Hôpital to $0$ or $\\infty$; ChoiceC misapplies the Quotient Rule; ChoiceD accepts the bogus L'Hôpital output.",
      "calculatorTip": "Plug $x = 1$ directly into $(x^2+7)/(x+2)$ before touching any derivative.",
      "trap": "Applying L'Hôpital's Rule blindly without verifying $0/0$ or $\\infty/\\infty$ produces a false result ($2 \\ne 8/3$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "L'Hopital",
        "Hypothesis Check"
      ],
      "variantGroupId": "w2m1-vg-lim-nonindet"
    },
    {
      "id": "w2m1-002",
      "number": 2,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "Squeeze Theorem vs Radian Limit Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "What is the exact value of $\\lim_{x \\to \\infty} \\frac{\\sin(4x)}{x}$, and why?",
      "choices": [
        "$4$, because $\\lim \\frac{\\sin(ax)}{x} = a$ for all limits.",
        "$0$, because $|\\sin(4x)| \\le 1$ is bounded while the denominator $x \\to \\infty$.",
        "$1$, because $\\sin(4x)$ oscillates around $x$.",
        "Does not exist, because $\\sin(4x)$ oscillates forever as $x \\to \\infty$."
      ],
      "answerIndex": 1,
      "solution": "The identity $\\lim \\frac{\\sin(ax)}{x} = a$ holds ONLY as $x \\to 0$ (where it is $0/0$). As $x \\to \\infty$, the Squeeze Theorem applies: $-\\frac{1}{x} \\le \\frac{\\sin(4x)}{x} \\le \\frac{1}{x} \\to 0$. ChoiceA misapplies the $x\\to 0$ formula; ChoiceC confuses $a$ with $1$; ChoiceD forgets that dividing a bounded oscillation by $\\infty$ damps it to $0$.",
      "calculatorTip": "Test $x = 1000$ in RAD mode: $\\sin(4000)/1000 \\approx 0.0008 \\to 0$.",
      "trap": "Confusing $\\lim_{x\\to 0} \\frac{\\sin(4x)}{x} = 4$ with $\\lim_{x\\to\\infty} \\frac{\\sin(4x)}{x} = 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Squeeze Theorem",
        "Trig Limits"
      ],
      "variantGroupId": "w2m1-vg-lim-inftrig"
    },
    {
      "id": "w2m1-003",
      "number": 3,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "Indeterminate Power 1^∞ Misconception",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Why is $\\lim_{x \\to \\infty} \\left(1 + \\frac{5}{x}\\right)^{2x}$ NOT equal to $1$ even though $1 + \\frac{5}{x} \\to 1$?",
      "choices": [
        "Because the exponent $2x$ dominates and forces the limit to $\\infty$.",
        "Because $(1 + 5/x)$ is strictly less than $1$ for large $x$, making the limit $0$.",
        "Because $1^\\infty$ is indeterminate; taking $\\ln$ gives $e^{10}$.",
        "Because $\\lim_{x\\to\\infty}(1 + a/x)^{bx} = e^{a+b} = e^7$."
      ],
      "answerIndex": 2,
      "solution": "The form $1^\\infty$ is indeterminate: the base $1 + 5/x > 1$ approaches $1$ slowly enough that raising it to $2x \\to \\infty$ produces $e^{5\\cdot 2} = e^{10}$. ChoiceB has the wrong inequality; ChoiceA ignores that the base approaches $1$; ChoiceD adds $5+2=7$ instead of multiplying $5 \\times 2 = 10$.",
      "calculatorTip": "Test $x = 10000$: $(1 + 5/10000)^{20000} \\approx 21970 \\approx e^{10}$.",
      "trap": "Treating $1^\\infty$ as if it were the arithmetic identity $1^n = 1$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Exponential Limits",
        "Indeterminate Forms"
      ],
      "variantGroupId": "w2m1-vg-lim-1inf"
    },
    {
      "id": "w2m1-004",
      "number": 4,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "One-Sided Limit Jump Discontinuity",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Evaluate the two-sided limit $\\lim_{x \\to 3} \\frac{|x - 3|}{x - 3}$.",
      "choices": [
        "$1$",
        "$-1$",
        "$0$",
        "Does not exist"
      ],
      "answerIndex": 3,
      "solution": "For $x > 3$, $|x-3| = x-3$, so the right-hand limit is $+1$. For $x < 3$, $|x-3| = -(x-3)$, so the left-hand limit is $-1$. Since $+1 \\ne -1$, the two-sided limit does not exist. Choices A and B give only one side; Choice C averages them.",
      "calculatorTip": "Test $x = 3.001$ (gives $+1$) and $x = 2.999$ (gives $-1$); unequal sides mean DNE.",
      "trap": "Dropping absolute value bars without checking both $x > 3$ and $x < 3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "One-Sided Limits",
        "Absolute Value"
      ],
      "variantGroupId": "w2m1-vg-lim-abs"
    },
    {
      "id": "w2m1-005",
      "number": 5,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "Negative Infinity Radical Sign Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Evaluate $\\lim_{x \\to -\\infty} \\frac{x}{\\sqrt{x^2 + 9}}$ (note that L'Hôpital's Rule loops here without resolving the limit).",
      "choices": [
        "$1$",
        "$-1$",
        "$0$",
        "$3$"
      ],
      "answerIndex": 1,
      "solution": "Applying L'Hôpital twice returns to the original fraction, so divide top and bottom by $|x|$. Since $x \\to -\\infty$, $x < 0$ and $\\sqrt{x^2} = |x| = -x$: $\\frac{x}{\\sqrt{x^2+9}} = \\frac{x}{-x\\sqrt{1+9/x^2}} = \\frac{-1}{\\sqrt{1+9/x^2}} \\to -1$. Choice A forgets $\\sqrt{x^2} = -x$ for $x < 0$; Choices C and D misread the degree or constant.",
      "calculatorTip": "Plug $x = -1000$: $-1000 / \\sqrt{1000009} \\approx -0.999995 \\to -1$.",
      "trap": "Writing $\\sqrt{x^2} = x$ when $x < 0$, which flips the sign from $-1$ to $+1$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Infinity Limits",
        "Algebraic Method"
      ],
      "variantGroupId": "w2m1-vg-lim-neginf"
    },
    {
      "id": "w2m1-006",
      "number": 6,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Concept/Twist",
      "twistType": "Derivative Definition Limit",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "If $f(x) = x^3 - 2x$, what is the exact value of $\\lim_{h \\to 0} \\frac{f(2 + 3h) - f(2)}{h}$?",
      "choices": [
        "$30$",
        "$10$",
        "$\\frac{10}{3}$",
        "$24$"
      ],
      "answerIndex": 0,
      "solution": "Recognize the scaled difference quotient: $\\lim_{h \\to 0} \\frac{f(2 + 3h) - f(2)}{h} = 3 \\lim_{h \\to 0} \\frac{f(2 + 3h) - f(2)}{3h} = 3 f'(2)$. Since $f'(x) = 3x^2 - 2$, $f'(2) = 3(4) - 2 = 10$, so the limit is $3(10) = 30$. ChoiceB forgets the factor $3$; ChoiceC divides by $3$ instead of multiplying; ChoiceD evaluates $f'(2)$ incorrectly.",
      "calculatorTip": "Check with $h = 0.0001$: $(f(2.0003) - f(2))/0.0001 \\approx 30.00$.",
      "trap": "Forgetting the inner multiplier $3$ in $f(2 + 3h)$ when matching the definition of $f'(2)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Derivative Definition",
        "Chain Rule"
      ],
      "variantGroupId": "w2m1-vg-lim-diffq"
    },
    {
      "id": "w2m1-007",
      "number": 7,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Double L'Hôpital Trig Limit",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate the exact limit $$\\lim_{x \\to 0} \\frac{1 - \\cos(8x)}{x^2}$$",
      "choices": [
        "$8$",
        "$16$",
        "$64$",
        "$32$"
      ],
      "answerIndex": 3,
      "solution": "Direct substitution gives $0/0$. Apply L'Hôpital twice: $\\lim_{x\\to 0}\\frac{8\\sin(8x)}{2x} = \\lim_{x\\to 0}\\frac{64\\cos(8x)}{2} = 32$. Shortcut: $\\frac{a^2}{2} = \\frac{8^2}{2} = 32$. ChoiceA ($8$) forgets to square $8$ and divide by $2$; ChoiceB ($16$) uses $2a$; ChoiceC ($64$) forgets the factor of $2$ in the denominator.",
      "calculatorTip": "In RAD mode, test $x = 0.001$: $(1 - \\cos(0.008))/0.001^2 \\approx 32.000$.",
      "trap": "Forgetting $\\frac{d^2}{dx^2}(x^2) = 2$, which turns $32$ into $64$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "L'Hopital",
        "Trig Limits"
      ],
      "variantGroupId": "w2m1-vg-lim-cos"
    },
    {
      "id": "w2m1-008",
      "number": 8,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Radian Trig Ratio Limit",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $$\\lim_{x \\to 0} \\frac{\\tan(5x)}{\\sin(2x)}$$",
      "choices": [
        "$\\frac{2}{5}$",
        "$1$",
        "$\\frac{5}{2}$",
        "$0$"
      ],
      "answerIndex": 2,
      "solution": "Direct substitution gives $0/0$. Using L'Hôpital: $\\lim_{x\\to 0}\\frac{5\\sec^2(5x)}{2\\cos(2x)} = \\frac{5(1)}{2(1)} = \\frac{5}{2}$. ChoiceA inverts the ratio; ChoiceB ignores the coefficients $5$ and $2$; ChoiceD assumes $\\tan 0 = 0$ makes the whole limit $0$.",
      "calculatorTip": "In RAD mode, test $x = 0.001$: $\\tan(0.005)/\\sin(0.002) \\approx 2.500$.",
      "trap": "Inverting the coefficients to $2/5$ or forgetting that $\\sec(0) = 1$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Trig Limits",
        "L'Hopital"
      ],
      "variantGroupId": "w2m1-vg-lim-tansin"
    },
    {
      "id": "w2m1-009",
      "number": 9,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Reversed Unknown Parameter in Limit",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "Find the constants $k$ and $b$ such that $\\lim_{x \\to 2} \\frac{x^2 + kx + b}{x - 2} = 7$, and report the value of $k - b$.",
      "choices": [
        "$7$",
        "$-7$",
        "$13$",
        "$11$"
      ],
      "answerIndex": 2,
      "solution": "For the limit to be finite as the denominator approaches $0$, the numerator must also be $0$ at $x = 2$: $4 + 2k + b = 0$. Now apply L'Hôpital's Rule (or factor): $\\lim_{x\\to 2}(2x + k) = 4 + k = 7 \\implies k = 3$. Then $b = -4 - 2(3) = -10$, so $k - b = 3 - (-10) = 13$. Choice A gives the limit $7$; Choice B flips the sign of $7$; Choice D miscomputes $b$.",
      "calculatorTip": "Verify with $x = 2.0001$: $(x^2 + 3x - 10)/(x - 2) = 7.0001$.",
      "trap": "Computing $k + b = -7$ instead of $k - b = 13$, or forgetting to enforce $0/0$ first.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Reversed Unknown",
        "L'Hopital"
      ],
      "variantGroupId": "w2m1-vg-lim-rev"
    },
    {
      "id": "w2m1-010",
      "number": 10,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Double L'Hôpital Exponential Limit",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $$\\lim_{x \\to 0} \\frac{e^{4x} - 1 - 4x}{x^2}$$",
      "choices": [
        "$4$",
        "$0$",
        "$16$",
        "$8$"
      ],
      "answerIndex": 3,
      "solution": "Direct substitution gives $0/0$. First L'Hôpital pass: $\\lim_{x\\to 0}\\frac{4e^{4x} - 4}{2x}$ (still $0/0$). Second pass: $\\lim_{x\\to 0}\\frac{16e^{4x}}{2} = \\frac{16}{2} = 8$. ChoiceA ($4$) stops or drops a factor; ChoiceC ($16$) forgets to divide by $2$; ChoiceB stops at $0/0$.",
      "calculatorTip": "Test $x = 0.001$: $(e^{0.004} - 1.004)/0.001^2 \\approx 8.01$.",
      "trap": "Forgetting the second derivative of $x^2$ is $2$, which gives $16$ instead of $8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "L'Hopital",
        "Exponential Limits"
      ],
      "variantGroupId": "w2m1-vg-lim-exp2"
    },
    {
      "id": "w2m1-011",
      "number": 11,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Indeterminate Product 0·∞",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $$\\lim_{x \\to \\infty} x^2 e^{-3x}$$",
      "choices": [
        "$0$",
        "$\\frac{2}{9}$",
        "$\\infty$",
        "$\\frac{1}{3}$"
      ],
      "answerIndex": 0,
      "solution": "Rewrite the $0 \\cdot \\infty$ form as $\\frac{x^2}{e^{3x}}$ ($\\frac{\\infty}{\\infty}$). Two passes of L'Hôpital give $\\lim_{x\\to\\infty}\\frac{2x}{3e^{3x}} = \\lim_{x\\to\\infty}\\frac{2}{9e^{3x}} = 0$. Exponential growth beats any polynomial power. ChoiceC assumes $x^2$ wins; ChoicesB and D keep only the coefficients $2/9$ or $1/3$ without $e^{3x} \\to \\infty$.",
      "calculatorTip": "Test $x = 20$: $400 \\cdot e^{-60} \\approx 3.5 \\times 10^{-24} \\to 0$.",
      "trap": "Dropping $e^{3x}$ after differentiating twice and answering $2/9$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "L'Hopital",
        "Exponential Dominance"
      ],
      "variantGroupId": "w2m1-vg-lim-0inf"
    },
    {
      "id": "w2m1-012",
      "number": 12,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Exponential Limit with Negative Rate",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $$\\lim_{x \\to \\infty} \\left(1 - \\frac{2}{x}\\right)^{3x}$$",
      "choices": [
        "$e^{6}$",
        "$e^{-6}$",
        "$e^{-2}$",
        "$1$"
      ],
      "answerIndex": 1,
      "solution": "Using $\\lim_{x\\to\\infty}\\left(1 + \\frac{a}{x}\\right)^{bx} = e^{ab}$ with $a = -2$ and $b = 3$ gives $e^{(-2)(3)} = e^{-6}$. ChoiceA misses the minus sign; ChoiceC forgets the factor $3$; ChoiceD treats $1^\\infty$ as $1$.",
      "calculatorTip": "Test $x = 10000$: $(1 - 2/10000)^{30000} \\approx 0.002478 \\approx e^{-6}$.",
      "trap": "Dropping the negative sign on $-2/x$ and selecting $e^6$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Exponential Limits",
        "Indeterminate Forms"
      ],
      "variantGroupId": "w2m1-vg-lim-expneg"
    },
    {
      "id": "w2m1-013",
      "number": 13,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Logarithmic Limit 0/0",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $$\\lim_{x \\to 0} \\frac{\\ln(1 + 6x)}{2x}$$",
      "choices": [
        "$3$",
        "$6$",
        "$\\frac{1}{3}$",
        "$0$"
      ],
      "answerIndex": 0,
      "solution": "Direct substitution gives $\\frac{\\ln 1}{0} = \\frac{0}{0}$. By L'Hôpital's Rule, $\\lim_{x\\to 0}\\frac{6/(1+6x)}{2} = \\frac{6}{2} = 3$. ChoiceD assumes $\\ln 1 = 0$ makes the limit $0$; ChoiceB forgets the $2$ in the denominator; ChoiceC inverts the fraction.",
      "calculatorTip": "Test $x = 0.001$: $\\ln(1.006)/0.002 \\approx 2.991 \\to 3$.",
      "trap": "Forgetting the inner derivative $6$ from $\\ln(1+6x)$ or the factor $2$ in the denominator.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "L'Hopital",
        "Logarithms"
      ],
      "variantGroupId": "w2m1-vg-lim-ln"
    },
    {
      "id": "w2m1-014",
      "number": 14,
      "subtopic": "Limits & L'Hôpital's Rule",
      "category": "Computation",
      "twistType": "Conjugate Rationalization ∞ - ∞",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate the indeterminate difference $$\\lim_{x \\to \\infty} \\left(\\sqrt{4x^2 + 12x} - 2x\\right)$$",
      "choices": [
        "$0$",
        "$3$",
        "$6$",
        "$12$"
      ],
      "answerIndex": 1,
      "solution": "Direct substitution gives $\\infty - \\infty$. Multiply by the conjugate $\\frac{\\sqrt{4x^2+12x}+2x}{\\sqrt{4x^2+12x}+2x}$ to get $\\frac{12x}{\\sqrt{4x^2+12x}+2x}$. Divide top and bottom by $x > 0$: $\\frac{12}{\\sqrt{4+12/x}+2} \\to \\frac{12}{2+2} = 3$. Choice A treats $\\infty - \\infty$ as $0$; Choice C forgets the $+2x$ in the conjugate denominator; Choice D skips dividing by $4$.",
      "calculatorTip": "Test $x = 10000$: $\\sqrt{4(10^8) + 120000} - 20000 \\approx 2.9998 \\to 3$.",
      "trap": "Treating $\\infty - \\infty$ as $0$ or forgetting that $\\sqrt{4x^2} + 2x = 4x$, not $2x$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Limits & L'Hôpital's Rule"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Limits",
        "Infinity Limits",
        "Conjugate"
      ],
      "variantGroupId": "w2m1-vg-lim-conj"
    },
    {
      "id": "w2m1-015",
      "number": 15,
      "subtopic": "Continuity & Differentiability",
      "category": "Concept/Twist",
      "twistType": "Differentiability vs Continuity Logic",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Which statement about a function $f(x)$ at $x = c$ is ALWAYS true?",
      "choices": [
        "If $f$ is continuous at $x = c$, then $f$ is differentiable at $x = c$.",
        "If $f$ is not differentiable at $x = c$, then $f$ is discontinuous at $x = c$.",
        "If $f$ is differentiable at $x = c$, then $f$ is continuous at $x = c$.",
        "If $\\lim_{x \\to c} f(x)$ exists, then $f$ is continuous at $x = c$."
      ],
      "answerIndex": 2,
      "solution": "Differentiability at $x = c$ guarantees continuity at $x = c$ (if the tangent slope limit exists, $f(x)$ cannot jump or have a hole). The converse is false: $f(x) = |x|$ is continuous at $0$ but not differentiable (sharp corner). ChoiceA states the false converse; ChoiceB is the false inverse; ChoiceD ignores that $f(c)$ might be undefined or unequal to the limit.",
      "calculatorTip": "Use $f(x) = |x|$ at $x = 0$ as your instant counterexample to Choices A and C.",
      "trap": "Reversing the implication: continuity is necessary for differentiability, NOT sufficient.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Continuity",
        "Differentiability",
        "Logic"
      ],
      "variantGroupId": "w2m1-vg-cont-imp"
    },
    {
      "id": "w2m1-016",
      "number": 16,
      "subtopic": "Continuity & Differentiability",
      "category": "Concept/Twist",
      "twistType": "Vertical Tangent vs Cusp Failure",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "At $x = 0$, the function $f(x) = x^{1/3}$ is continuous, yet $f'(0)$ does not exist. Why?",
      "choices": [
        "The left-hand and right-hand derivatives approach $+\\infty$ and $-\\infty$ respectively (a cusp).",
        "The graph has a jump discontinuity at $x = 0$.",
        "The graph has a sharp corner with finite unequal slopes.",
        "A vertical tangent occurs at $x = 0$ where $f'(x) \\to +\\infty$ on both sides."
      ],
      "answerIndex": 3,
      "solution": "For $f(x) = x^{1/3}$, $f'(x) = \\frac{1}{3x^{2/3}} > 0$ on both sides of $0$, blowing up to $+\\infty$ as $x \\to 0^\\pm$: a vertical tangent. ChoiceA describes $x^{2/3}$ (a cusp, where $f'$ changes sign across $\\pm\\infty$); ChoiceB is false since $0^{1/3}=0$; ChoiceC describes $|x|$.",
      "calculatorTip": "Test $x = \\pm 0.001$ in $1/(3x^{2/3})$: both sides give $+33.3$ (same sign, blowing up).",
      "trap": "Confusing a vertical tangent ($x^{1/3}$, same sign $\\infty$) with a cusp ($x^{2/3}$, opposite signs $\\pm\\infty$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiability",
        "Vertical Tangent",
        "Cusp"
      ],
      "variantGroupId": "w2m1-vg-cont-verttan"
    },
    {
      "id": "w2m1-017",
      "number": 17,
      "subtopic": "Continuity & Differentiability",
      "category": "Concept/Twist",
      "twistType": "IVT Hypothesis Failure",
      "sourceTag": "Wave 2 Calc 1 — Hypothesis Check",
      "prompt": "Let $f(x) = \\frac{1}{x - 2}$. Notice $f(1) = -1 < 0$ and $f(3) = 1 > 0$, yet there is NO $c \\in (1, 3)$ such that $f(c) = 0$. Why does this not violate the Intermediate Value Theorem (IVT)?",
      "choices": [
        "Because $f(x)$ is not differentiable at $x = 2$.",
        "Because $f(x)$ is discontinuous at $x = 2 \\in [1, 3]$.",
        "Because IVT requires $f(1) = f(3)$.",
        "Because $f'(x) < 0$ on $(1, 3)$."
      ],
      "answerIndex": 1,
      "solution": "IVT requires $f$ to be continuous on the entire closed interval $[a, b]$. Here $f(x) = \\frac{1}{x-2}$ has a vertical asymptote at $x = 2 \\in [1, 3]$, so IVT does not apply. Choice A states differentiability (not needed for IVT); Choice C confuses IVT with Rolle's Theorem; Choice D is irrelevant to IVT.",
      "calculatorTip": "Always check for denominator zeros inside $[a, b]$ before applying IVT.",
      "trap": "Checking only the endpoint signs $f(a)$ and $f(b)$ while overlooking a discontinuity inside $(a, b)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Continuity",
        "IVT",
        "Hypothesis Check"
      ],
      "variantGroupId": "w2m1-vg-cont-ivt"
    },
    {
      "id": "w2m1-018",
      "number": 18,
      "subtopic": "Continuity & Differentiability",
      "category": "Concept/Twist",
      "twistType": "Piecewise Differentiability Criteria",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A piecewise function $f(x)$ is defined as $g(x)$ for $x < c$ and $h(x)$ for $x \\ge c$, where $g$ and $h$ are polynomials. What conditions are BOTH necessary and sufficient for $f$ to be differentiable at $x = c$?",
      "choices": [
        "$g(c) = h(c)$ AND $g'(c) = h'(c)$.",
        "$g(c) = h(c)$ alone.",
        "$g'(c) = h'(c)$ alone.",
        "$g''(c) = h''(c)$ AND $g(c) = h(c)$."
      ],
      "answerIndex": 0,
      "solution": "Differentiability at $x = c$ requires BOTH continuity ($g(c) = h(c)$ so there is no jump) AND matching one-sided slopes ($g'(c) = h'(c)$ so there is no corner). ChoiceC alone allows a jump with parallel slopes; ChoiceB alone allows a sharp corner; ChoiceD imposes an unnecessary second-derivative match.",
      "calculatorTip": "Check value match first ($g(c)=h(c)$), then slope match ($g'(c)=h'(c)$).",
      "trap": "Setting only $g'(c) = h'(c)$ without checking $g(c) = h(c)$ (parallel pieces with a jump are not differentiable!).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Continuity",
        "Differentiability",
        "Piecewise"
      ],
      "variantGroupId": "w2m1-vg-cont-pw"
    },
    {
      "id": "w2m1-019",
      "number": 19,
      "subtopic": "Continuity & Differentiability",
      "category": "Concept/Twist",
      "twistType": "Classifying Discontinuities",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "For $f(x) = \\frac{x^2 - 9}{x - 3}$, what type of discontinuity exists at $x = 3$, and why?",
      "choices": [
        "Jump discontinuity, because the left and right limits are finite but unequal.",
        "Infinite discontinuity, because the denominator equals $0$ at $x = 3$.",
        "No discontinuity, because $f(x)$ simplifies to $x + 3$ everywhere.",
        "Removable discontinuity, because $\\lim_{x \\to 3} f(x) = 6$ is finite."
      ],
      "answerIndex": 3,
      "solution": "Factoring gives $\\frac{(x-3)(x+3)}{x-3} = x+3$ for $x \\ne 3$, so $\\lim_{x\\to 3}f(x) = 6$ exists, but $f(3)$ is undefined (a hole). Defining $f(3)=6$ removes the discontinuity. ChoiceA is false since both sides approach $6$; ChoiceB mistakes a $0/0$ hole for a vertical asymptote; ChoiceC ignores the domain restriction $x \\ne 3$.",
      "calculatorTip": "If plugging in $c$ gives $0/0$ and the factor $(x-c)$ cancels completely, it is a hole (removable).",
      "trap": "Assuming any zero in the denominator automatically creates a vertical asymptote.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Continuity",
        "Discontinuity",
        "Limits"
      ],
      "variantGroupId": "w2m1-vg-cont-rem"
    },
    {
      "id": "w2m1-020",
      "number": 20,
      "subtopic": "Continuity & Differentiability",
      "category": "Concept/Twist",
      "twistType": "Absolute Value Corner Detection",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "At how many real values of $x$ is $f(x) = |x^2 - 4|$ continuous but NOT differentiable?",
      "choices": [
        "$0$ (it is differentiable everywhere)",
        "$1$ (at $x = 0$)",
        "$2$ (at $x = -2$ and $x = 2$)",
        "$3$ (at $x = -2, 0, 2$)"
      ],
      "answerIndex": 2,
      "solution": "The inner function $u(x) = x^2 - 4$ crosses $0$ at $x = \\pm 2$ with nonzero slope $u'(\\pm 2) = \\pm 4 \\ne 0$. Reflecting the negative part upward creates sharp corners at $x = -2$ and $x = 2$. At $x = 0$, $x^2 - 4 = -4 < 0$, so $f(x) = 4 - x^2$ locally and is smooth ($f'(0) = 0$).",
      "calculatorTip": "Whenever $|g(x)|$ crosses $0$ with $g'(c) \\ne 0$, there is a corner at $c$.",
      "trap": "Thinking $x = 0$ (the vertex of the parabola) is a corner; it is actually smooth.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiability",
        "Absolute Value",
        "Corners"
      ],
      "variantGroupId": "w2m1-vg-cont-abs2"
    },
    {
      "id": "w2m1-021",
      "number": 21,
      "subtopic": "Continuity & Differentiability",
      "category": "Computation",
      "twistType": "Reversed Unknown for Continuity",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "Find the value of $k$ that makes the function $f(x) = \\begin{cases} kx^2 + 1, & x \\le 2 \\\\ 4x + k - 1, & x > 2 \\end{cases}$ continuous at $x = 2$.",
      "choices": [
        "$k = 1$",
        "$k = 3$",
        "$k = 2$",
        "$k = 4$"
      ],
      "answerIndex": 2,
      "solution": "For continuity at $x = 2$, set $\\lim_{x\\to 2^-} f(x) = \\lim_{x\\to 2^+} f(x) = f(2)$: $k(2)^2 + 1 = 4(2) + k - 1 \\implies 4k + 1 = 7 + k \\implies 3k = 6 \\implies k = 2$. ChoiceA matches the slope $4(2) - 4$ error; ChoiceB comes from $4k - 1 = 8 + k$; ChoiceD equates the derivatives $4k = 4$ (ignoring the jump!).",
      "calculatorTip": "Plug $k=2$ back in: left is $2(4)+1=9$, right is $4(2)+2-1=9$. Match!",
      "trap": "Setting the derivatives equal ($2kx = 4 \\implies k=1$) instead of setting the function values equal.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Continuity",
        "Piecewise",
        "Reversed Unknown"
      ],
      "variantGroupId": "w2m1-vg-cont-revk"
    },
    {
      "id": "w2m1-022",
      "number": 22,
      "subtopic": "Continuity & Differentiability",
      "category": "Computation",
      "twistType": "Piecewise Differentiability Parameters",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "Find $a$ and $b$ so that $f(x) = \\begin{cases} ax^2 + b, & x \\le 1 \\\\ 6x - 2, & x > 1 \\end{cases}$ is differentiable at $x = 1$, and compute $a + 2b$.",
      "choices": [
        "$4$",
        "$7$",
        "$6$",
        "$5$"
      ],
      "answerIndex": 3,
      "solution": "Match slopes at $x = 1$: $2a(1) = 6 \\implies a = 3$. Match values at $x = 1$ for continuity: $a(1)^2 + b = 6(1) - 2 \\implies 3 + b = 4 \\implies b = 1$. Thus $a + 2b = 3 + 2(1) = 5$. ChoiceA computes $a + b = 4$; ChoiceC uses $a = 6$ (forgetting the power rule factor $2$); ChoiceB uses $a = 3, b = 2$.",
      "calculatorTip": "Verify at $x = 1$: both pieces equal $4$ and both slopes equal $6$.",
      "trap": "Forgetting the factor $2$ in $\\frac{d}{dx}(ax^2) = 2ax$, which yields $a = 6, b = -2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiability",
        "Piecewise",
        "Reversed Unknown"
      ],
      "variantGroupId": "w2m1-vg-cont-pwdiff"
    },
    {
      "id": "w2m1-023",
      "number": 23,
      "subtopic": "Continuity & Differentiability",
      "category": "Computation",
      "twistType": "Filling a Removable Discontinuity",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "What value should be assigned to $f(5)$ to make $f(x) = \\frac{x^2 - 2x - 15}{x - 5}$ continuous at $x = 5$?",
      "choices": [
        "$8$",
        "$5$",
        "$0$",
        "$-3$"
      ],
      "answerIndex": 0,
      "solution": "Factor the numerator: $\\frac{(x - 5)(x + 3)}{x - 5} = x + 3$ for $x \\ne 5$. Taking the limit as $x \\to 5$ gives $5 + 3 = 8$. ChoiceC sets $f(5) = 0$; ChoiceB plugs in $x=5$ directly; ChoiceD is the other root $x = -3$.",
      "calculatorTip": "Test $x = 5.0001$: $(x^2 - 2x - 15)/(x - 5) = 8.0001$.",
      "trap": "Confusing the other root $-3$ with the limit $5 + 3 = 8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Continuity",
        "Removable Discontinuity",
        "Factoring"
      ],
      "variantGroupId": "w2m1-vg-cont-hole"
    },
    {
      "id": "w2m1-024",
      "number": 24,
      "subtopic": "Continuity & Differentiability",
      "category": "Computation",
      "twistType": "One-Sided Derivatives at a Corner",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "For $f(x) = \\begin{cases} x^2 + 4x, & x < 0 \\\\ 2\\sin x, & x \\ge 0 \\end{cases}$, compute the difference between the right-hand and left-hand derivatives at $x = 0$, i.e. $f'_+(0) - f'_-(0)$.",
      "choices": [
        "$0$",
        "$-2$",
        "$2$",
        "$6$"
      ],
      "answerIndex": 1,
      "solution": "Both pieces equal $0$ at $x = 0$, so $f$ is continuous. For $x < 0$, $f'(x) = 2x + 4 \\implies f'_-(0) = 4$. For $x > 0$, $f'(x) = 2\\cos x \\implies f'_+(0) = 2\\cos(0) = 2$. Therefore $f'_+(0) - f'_-(0) = 2 - 4 = -2$. ChoiceA assumes continuity implies equal slopes; ChoiceC reverses the subtraction; ChoiceD adds $2 + 4$.",
      "calculatorTip": "Remember $\\cos(0) = 1$, NOT $0$, so $f'_+(0) = 2(1) = 2$.",
      "trap": "Reversing the order to $f'_-(0) - f'_+(0) = +2$ or thinking $\\sin x$ has derivative $0$ at $0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Continuity & Differentiability"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiability",
        "One-Sided Derivatives",
        "Piecewise"
      ],
      "variantGroupId": "w2m1-vg-cont-1side"
    },
    {
      "id": "w2m1-025",
      "number": 25,
      "subtopic": "Differentiation Rules",
      "category": "Concept/Twist",
      "twistType": "Constant-in-Disguise Derivative Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Find $\\frac{dy}{dx}$ if $y = e^\\pi + \\ln(5) + \\sin\\!\\left(\\frac{\\pi}{6}\\right)$.",
      "choices": [
        "$0$",
        "$e^\\pi + \\frac{1}{5}$",
        "$\\pi e^{\\pi - 1} + \\frac{1}{5} + \\cos\\!\\left(\\frac{\\pi}{6}\\right)$",
        "$e^\\pi$"
      ],
      "answerIndex": 0,
      "solution": "Every term in $y$ is a pure constant—there is NO variable $x$ anywhere! The derivative of any constant with respect to $x$ is $0$. ChoiceC mistakenly applies power/log/trig rules to constants; ChoiceB keeps $e^\\pi$ and $1/5$; ChoiceD treats $e^\\pi$ like $e^x$.",
      "calculatorTip": "Check whether $x$ appears in the expression before applying any derivative rule.",
      "trap": "Applying $\\frac{d}{dx}(x^n)$ or $\\frac{d}{dx}(\\ln x)$ to constant expressions like $e^\\pi$ or $\\ln 5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Constants",
        "Conceptual Trap"
      ],
      "variantGroupId": "w2m1-vg-diff-const"
    },
    {
      "id": "w2m1-026",
      "number": 26,
      "subtopic": "Differentiation Rules",
      "category": "Concept/Twist",
      "twistType": "Quotient Rule Subtraction Order Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "When differentiating $y = \\frac{u(x)}{v(x)}$, a student writes $\\frac{u v' - v u'}{v^2}$. How does this result compare to the true derivative $\\frac{dy}{dx}$?",
      "choices": [
        "It is identical to the true derivative.",
        "It is the negative of the true derivative.",
        "It is missing a factor of $2$ in the denominator.",
        "It equals $\\frac{d}{dx}\\left(\\frac{v}{u}\\right)$."
      ],
      "answerIndex": 1,
      "solution": "The true Quotient Rule is $\\frac{v u' - u v'}{v^2}$ ('low d-high minus high d-low, over low squared'). Swapping the subtraction to $u v' - v u'$ multiplies the entire numerator by $-1$, giving $-\\frac{dy}{dx}$. Choice A ignores non-commutativity of subtraction; Choice D would have $u^2$ in the denominator.",
      "calculatorTip": "Test with $u=x, v=1$: true $(x/1)' = 1$, swapped gives $(x\\cdot 0 - 1\\cdot 1)/1 = -1$.",
      "trap": "Swapping $v u' - u v'$ to $u v' - v u'$, which flips the sign of the entire derivative.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Quotient Rule",
        "Sign Trap"
      ],
      "variantGroupId": "w2m1-vg-diff-quot"
    },
    {
      "id": "w2m1-027",
      "number": 27,
      "subtopic": "Differentiation Rules",
      "category": "Concept/Twist",
      "twistType": "Chain Rule Inner Derivative Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A student differentiates $y = \\sin^3(2x)$ and writes $y' = 3\\sin^2(2x)\\cos(2x)$. What is missing from the student's answer?",
      "choices": [
        "Nothing; it is completely correct.",
        "A minus sign because $\\cos$ is a co-function.",
        "A factor of $2$ from differentiating $2x$, giving $6\\sin^2(2x)\\cos(2x)$.",
        "A factor of $3$ from the exponent, making it $9\\sin^2(2x)\\cos(2x)$."
      ],
      "answerIndex": 2,
      "solution": "This is a 3-layer Chain Rule: $[\\sin(2x)]^3 \\to 3\\sin^2(2x) \\cdot \\cos(2x) \\cdot \\frac{d}{dx}(2x) = 6\\sin^2(2x)\\cos(2x)$. ChoiceA stops after two layers; ChoiceB puts a minus sign on $(\\sin)' = \\cos$; ChoiceD multiplies by $3$ instead of $2$.",
      "calculatorTip": "Count the layers from outside in: power ($3u^2$), trig ($\\cos v$), linear ($2$).",
      "trap": "Stopping after the trig layer and forgetting the innermost derivative $\\frac{d}{dx}(2x) = 2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Chain Rule",
        "Trig"
      ],
      "variantGroupId": "w2m1-vg-diff-chain"
    },
    {
      "id": "w2m1-028",
      "number": 28,
      "subtopic": "Differentiation Rules",
      "category": "Concept/Twist",
      "twistType": "Linear Approximation Error Sign",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Suppose $f(4) = 10$, $f'(4) = 2$, and $f''(x) < 0$ for all $x$ near $4$. If you use the tangent line at $x = 4$ to approximate $f(4.2)$, how does your approximation compare to the true value $f(4.2)$?",
      "choices": [
        "It is an underestimate because $f''(x) < 0$ means $f$ is decreasing.",
        "It is an underestimate ($10.4 < f(4.2)$) because $f$ is concave down.",
        "It is exact ($10.4 = f(4.2)$) because $f'(4) > 0$.",
        "It is an overestimate ($10.4 > f(4.2)$) because $f$ is concave down."
      ],
      "answerIndex": 3,
      "solution": "The tangent line approximation is $L(4.2) = 10 + 2(0.2) = 10.4$. Since $f''(x) < 0$, the curve is concave down, meaning it bends **below** its tangent line everywhere near $x = 4$. Thus the tangent line sits above the curve and gives an overestimate. ChoiceA confuses $f'' < 0$ (concave down) with $f' < 0$ (decreasing).",
      "calculatorTip": "Picture a frown ($f'' < 0$): the tangent line at the top sits ABOVE the curve.",
      "trap": "Confusing $f'' < 0$ (concave down $\\implies$ tangent above curve) with $f' < 0$ (decreasing).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Linear Approximation",
        "Concavity",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-diff-lin"
    },
    {
      "id": "w2m1-029",
      "number": 29,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Product & Chain Rule",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "If $f(x) = x^2 e^{3x}$, find the exact value of $f'(1)$.",
      "choices": [
        "$2e^3$",
        "$5e^3$",
        "$3e^3$",
        "$6e^3$"
      ],
      "answerIndex": 1,
      "solution": "By the Product and Chain Rules, $f'(x) = x^2(3e^{3x}) + e^{3x}(2x) = (3x^2 + 2x)e^{3x}$. At $x = 1$, $f'(1) = (3 + 2)e^3 = 5e^3$. ChoiceA forgets the $3x^2$ term; ChoiceC forgets the $2x$ term; ChoiceD multiplies $2 \\times 3$ instead of differentiating as a product.",
      "calculatorTip": "Use calculator `d/dx(x^2 * e^(3x))|_{x=1} ≈ 100.4277`, matching `5*e^3 = 100.4277`.",
      "trap": "Differentiating $x^2$ and $e^{3x}$ separately and multiplying them ($2x \\cdot 3e^{3x} = 6xe^{3x}$) instead of using the Product Rule.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Product Rule",
        "Chain Rule"
      ],
      "variantGroupId": "w2m1-vg-diff-prod"
    },
    {
      "id": "w2m1-030",
      "number": 30,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Log-Law Simplification Before Differentiating",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find $\\frac{dy}{dx}$ at $x = \\frac{1}{4}$ for $y = \\ln\\!\\sqrt{\\frac{1 + 2x}{1 - 2x}}$.",
      "choices": [
        "$\\frac{8}{3}$",
        "$\\frac{4}{3}$",
        "$\\frac{3}{8}$",
        "$\\frac{16}{3}$"
      ],
      "answerIndex": 0,
      "solution": "Expand with log laws first: $y = \\frac{1}{2}[\\ln(1 + 2x) - \\ln(1 - 2x)]$. Then $y' = \\frac{1}{2}\\left(\\frac{2}{1 + 2x} - \\frac{-2}{1 - 2x}\\right) = \\frac{1}{1 + 2x} + \\frac{1}{1 - 2x} = \\frac{2}{1 - 4x^2}$. At $x = \\frac{1}{4}$, $y' = \\frac{2}{1 - 1/4} = \\frac{8}{3}$. ChoiceB forgets the inner factor $2$; ChoiceC inverts the answer; ChoiceD doubles the result.",
      "calculatorTip": "Calculator `d/dx(ln(sqrt((1+2x)/(1-2x))))|_{x=0.25} = 2.6667 = 8/3`.",
      "trap": "Missing the chain-rule minus sign on $\\ln(1 - 2x)$, which causes the terms to cancel or lose the factor $2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Logarithms",
        "Chain Rule"
      ],
      "variantGroupId": "w2m1-vg-diff-lnsqrt"
    },
    {
      "id": "w2m1-031",
      "number": 31,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Variable Base & Exponent x^(2x)",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the exact value of $\\frac{dy}{dx}$ at $x = 1$ for $y = x^{2x}$.",
      "choices": [
        "$0$",
        "$1$",
        "$2e$",
        "$2$"
      ],
      "answerIndex": 3,
      "solution": "Take natural logs: $\\ln y = 2x \\ln x$. Differentiate implicitly: $\\frac{y'}{y} = 2\\ln x + 2x\\left(\\frac{1}{x}\\right) = 2(\\ln x + 1)$. Thus $y' = 2x^{2x}(\\ln x + 1)$. At $x = 1$, $y(1) = 1$ and $\\ln 1 = 0$, so $y'(1) = 2(1)(0 + 1) = 2$. ChoiceA treats $1^{2x}$ as constant; ChoiceB forgets the factor $2$; ChoiceC uses $\\ln 1 = 1$ or inserts $e$.",
      "calculatorTip": "Calculator `d/dx(x^(2x))|_{x=1} = 2.000`.",
      "trap": "Treating $x^{2x}$ with the Power Rule ($2x \\cdot x^{2x-1}$) or Exponential Rule ($x^{2x}\\ln x$) instead of Logarithmic Differentiation.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Logarithmic Differentiation",
        "Exponents"
      ],
      "variantGroupId": "w2m1-vg-diff-logdiff"
    },
    {
      "id": "w2m1-032",
      "number": 32,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Inverse Tangent Chain Rule",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $f'\\!\\left(\\frac{1}{3}\\right)$ if $f(x) = \\arctan(3x)$.",
      "choices": [
        "$\\frac{1}{2}$",
        "$\\frac{3}{10}$",
        "$\\frac{3}{2}$",
        "$3$"
      ],
      "answerIndex": 2,
      "solution": "Using $(\\arctan u)' = \\frac{u'}{1 + u^2}$ with $u = 3x$ ($u' = 3$): $f'(x) = \\frac{3}{1 + 9x^2}$. At $x = \\frac{1}{3}$, $9x^2 = 1$, so $f'(1/3) = \\frac{3}{1 + 1} = \\frac{3}{2}$. ChoiceA forgets the numerator $u' = 3$; ChoiceB forgets to square $3$ in $u^2$ or plugs $1/3$ wrong; ChoiceD omits the denominator $1+u^2$.",
      "calculatorTip": "In RAD mode, `d/dx(atan(3x))|_{x=1/3} = 1.500`.",
      "trap": "Writing $\\frac{1}{1 + 9x^2}$ without the Chain Rule factor $u' = 3$ on top.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Inverse Trig",
        "Chain Rule"
      ],
      "variantGroupId": "w2m1-vg-diff-atan"
    },
    {
      "id": "w2m1-033",
      "number": 33,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Derivative of Inverse Function",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Let $f(x) = x^3 + 2x - 1$. Find the exact value of $(f^{-1})'(11)$.",
      "choices": [
        "$\\frac{1}{365}$",
        "$14$",
        "$\\frac{1}{14}$",
        "$\\frac{1}{11}$"
      ],
      "answerIndex": 2,
      "solution": "First find $a$ such that $f(a) = 11$: testing $a = 2$ gives $2^3 + 2(2) - 1 = 11$. By the Inverse Function Derivative Theorem, $(f^{-1})'(11) = \\frac{1}{f'(2)}$. Since $f'(x) = 3x^2 + 2$, $f'(2) = 3(4) + 2 = 14$, so $(f^{-1})'(11) = \\frac{1}{14}$. ChoiceB forgets to take the reciprocal; ChoiceA evaluates $1/f'(11)$ instead of $1/f'(2)$.",
      "calculatorTip": "Remember: $(f^{-1})'(y_0) = 1/f'(x_0)$ where $f(x_0) = y_0$ — solve $f(x_0)=11$ first!",
      "trap": "Plugging $x = 11$ directly into $1/f'(x)$ instead of solving $f(x) = 11$ for $x = 2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Inverse Function",
        "Theorem"
      ],
      "variantGroupId": "w2m1-vg-diff-invf"
    },
    {
      "id": "w2m1-034",
      "number": 34,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Differential Approximation dy",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Use differentials to approximate $\\sqrt{25.4}$ starting from $x = 25$.",
      "choices": [
        "$5.02$",
        "$5.40$",
        "$5.08$",
        "$5.04$"
      ],
      "answerIndex": 3,
      "solution": "Let $y = \\sqrt{x}$, so $dy = \\frac{1}{2\\sqrt{x}}\\,dx$. With $x = 25$ and $dx = 0.4$, $dy = \\frac{1}{2(5)}(0.4) = 0.04$. Thus $\\sqrt{25.4} \\approx 5 + 0.04 = 5.04$. ChoiceA divides by $2$ twice; ChoiceC forgets the $2$ in $2\\sqrt{x}$; ChoiceB adds $dx = 0.4$ directly.",
      "calculatorTip": "Check $\\sqrt{25.4} = 5.03984 \\approx 5.04$.",
      "trap": "Forgetting the factor of $2$ in $\\frac{d}{dx}(\\sqrt{x}) = \\frac{1}{2\\sqrt{x}}$, which gives $5.08$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentials",
        "Linear Approximation",
        "Square Root"
      ],
      "variantGroupId": "w2m1-vg-diff-dy"
    },
    {
      "id": "w2m1-035",
      "number": 35,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Higher-Order Derivative Pattern",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the 5th derivative $f^{(5)}(0)$ for $f(x) = 3x^4 + e^{2x}$.",
      "choices": [
        "$32$",
        "$104$",
        "$72$",
        "$16$"
      ],
      "answerIndex": 0,
      "solution": "The 5th derivative of any degree-4 polynomial ($3x^4$) is identically $0$. Meanwhile, $\\frac{d^5}{dx^5}(e^{2x}) = 2^5 e^{2x} = 32e^{2x}$. At $x = 0$, $f^{(5)}(0) = 32e^0 = 32$. Choice B adds $3(4!) = 72$ from the 4th derivative of $3x^4$; Choice C is only $72$; Choice D uses $2^4 = 16$.",
      "calculatorTip": "The $n$-th derivative of $x^m$ is $0$ whenever $n > m$.",
      "trap": "Including $3(4!) = 72$ from the $3x^4$ term, which vanishes on the 5th derivative.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Higher-Order Derivatives",
        "Exponential"
      ],
      "variantGroupId": "w2m1-vg-diff-high"
    },
    {
      "id": "w2m1-036",
      "number": 36,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "General Exponential Base-a",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Evaluate $f'(0)$ for $f(x) = 5^{2x}$.",
      "choices": [
        "$2$",
        "$2\\ln 5$",
        "$\\ln 5$",
        "$\\frac{2}{\\ln 5}$"
      ],
      "answerIndex": 1,
      "solution": "Using $(a^u)' = a^u (\\ln a)\\, u'$ with $a = 5$ and $u = 2x$: $f'(x) = 5^{2x} (\\ln 5)(2)$. At $x = 0$, $5^0 = 1$, so $f'(0) = 2\\ln 5$. ChoiceA omits $\\ln 5$; ChoiceC omits the Chain Rule factor $2$; ChoiceD divides by $\\ln 5$ (confusing derivative with integral).",
      "calculatorTip": "Calculator `d/dx(5^(2x))|_{x=0} = 3.2189`, matching `2*ln(5) = 3.2189`.",
      "trap": "Dividing by $\\ln 5$ (the integration rule) instead of multiplying by $\\ln 5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Exponential",
        "Chain Rule"
      ],
      "variantGroupId": "w2m1-vg-diff-basea"
    },
    {
      "id": "w2m1-037",
      "number": 37,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Quotient Rule Evaluation",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find $f'(1)$ for $f(x) = \\frac{x^2 + 1}{x + 3}$.",
      "choices": [
        "$\\frac{3}{8}$",
        "$-\\frac{3}{8}$",
        "$\\frac{5}{8}$",
        "$2$"
      ],
      "answerIndex": 0,
      "solution": "By the Quotient Rule, $f'(x) = \\frac{(x+3)(2x) - (x^2+1)(1)}{(x+3)^2}$. At $x = 1$: $f'(1) = \\frac{4(2) - 2(1)}{4^2} = \\frac{6}{16} = \\frac{3}{8}$. Choice B swaps the subtraction order; Choice C adds the numerator terms instead of subtracting; Choice D divides $2x / 1$ instead of using the Quotient Rule.",
      "calculatorTip": "Calculator `d/dx((x^2+1)/(x+3))|_{x=1} = 0.375 = 3/8`.",
      "trap": "Reversing the Quotient Rule subtraction order to get $-3/8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Quotient Rule",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-diff-quotval"
    },
    {
      "id": "w2m1-038",
      "number": 38,
      "subtopic": "Differentiation Rules",
      "category": "Computation",
      "twistType": "Reversed Unknown from Slope",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "If $f(x) = (x + 1)e^{kx}$ has $f'(0) = 5$, find the exact value of $k$.",
      "choices": [
        "$3$",
        "$4$",
        "$5$",
        "$6$"
      ],
      "answerIndex": 1,
      "solution": "By the Product and Chain Rules, $f'(x) = (x + 1)(ke^{kx}) + e^{kx}(1) = (kx + k + 1)e^{kx}$. At $x = 0$, $f'(0) = (k + 1)e^0 = k + 1$. Setting $k + 1 = 5$ gives $k = 4$. Choice A subtracts $2$; Choice C forgets the $+1$ from differentiating $(x+1)$; Choice D adds $1$ instead of subtracting.",
      "calculatorTip": "Check $k = 4$: $(x+1)e^{4x}$ at $x=0$ has derivative $4(0) + 4 + 1 = 5$.",
      "trap": "Forgetting the $e^{kx}(1)$ term in the Product Rule, which gives $k = 5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Differentiation Rules"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Differentiation",
        "Product Rule",
        "Reversed Unknown"
      ],
      "variantGroupId": "w2m1-vg-diff-revk"
    },
    {
      "id": "w2m1-039",
      "number": 39,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Concept/Twist",
      "twistType": "Parametric Second Derivative Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "For a parametric curve $x = x(t),\\; y = y(t)$ with $x'(t) \\ne 0$, which formula correctly computes the second derivative $\\frac{d^2y}{dx^2}$?",
      "choices": [
        "$\\frac{y''(t)}{x''(t)}$",
        "$\\frac{x'(t)y''(t) + y'(t)x''(t)}{[x'(t)]^2}$",
        "$\\frac{d}{dt}\\!\\left(\\frac{dy}{dx}\\right) \\div \\frac{dx}{dt}$",
        "$\\frac{d}{dt}\\!\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{dx}{dt}$"
      ],
      "answerIndex": 2,
      "solution": "By the Chain Rule, $\\frac{d^2y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right) = \\frac{\\frac{d}{dt}(dy/dx)}{dx/dt}$. ChoiceA is the classic board trap ($y''(t)/x''(t)$ is almost always wrong!); ChoiceB has the wrong sign in the Quotient Rule and wrong denominator power; ChoiceD multiplies by $dx/dt$ instead of dividing.",
      "calculatorTip": "Remember: EVERY $x$-derivative of a $t$-expression divides by $dx/dt$!",
      "trap": "Computing $y''(t)/x''(t)$ directly instead of differentiating $dy/dx$ w.r.t. $t$ and dividing by $dx/dt$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Parametric",
        "Second Derivative",
        "Chain Rule"
      ],
      "variantGroupId": "w2m1-vg-imp-param2"
    },
    {
      "id": "w2m1-040",
      "number": 40,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Concept/Twist",
      "twistType": "Parametric Horizontal vs Vertical Tangent",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "On a smooth parametric curve $x = x(t),\\; y = y(t)$, what condition guarantees a **vertical** tangent line at $t = t_0$?",
      "choices": [
        "$y'(t_0) = 0$ and $x'(t_0) \\ne 0$",
        "$x(t_0) = 0$ and $y'(t_0) \\ne 0$",
        "$x'(t_0) = 0$ and $y'(t_0) = 0$",
        "$x'(t_0) = 0$ and $y'(t_0) \\ne 0$"
      ],
      "answerIndex": 3,
      "solution": "Since $\\frac{dy}{dx} = \\frac{y'(t)}{x'(t)}$, a vertical tangent occurs when the slope is infinite: $x'(t_0) = 0$ while $y'(t_0) \\ne 0$. ChoiceA gives a horizontal tangent ($dy/dx = 0$); ChoiceC gives $0/0$ (requires L'Hôpital or indicates a cusp); ChoiceB confuses $x(t_0)=0$ with $x'(t_0)=0$.",
      "calculatorTip": "Vertical tangent = denominator $dx/dt = 0$ (with $dy/dt \\ne 0$).",
      "trap": "Confusing $x'(t_0)=0$ (vertical tangent) with $y'(t_0)=0$ (horizontal tangent).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Parametric",
        "Vertical Tangent",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-imp-verttan"
    },
    {
      "id": "w2m1-041",
      "number": 41,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Concept/Twist",
      "twistType": "Partial Derivative Interpretation",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "In $z = f(x, y)$, what does the partial derivative $\\frac{\\partial f}{\\partial x}(2, 5) = -3$ represent geometrically?",
      "choices": [
        "The slope of the surface in the $y$-direction when $x = 2$ is held constant.",
        "The slope of the curve $z = f(x, 5)$ at $x = 2$ (holding $y = 5$ fixed).",
        "The maximum rate of change of $f$ at the point $(2, 5)$.",
        "The slope of the level curve $f(x, y) = f(2, 5)$ in the $xy$-plane."
      ],
      "answerIndex": 1,
      "solution": "The partial derivative $\\frac{\\partial f}{\\partial x}(2, 5)$ holds $y = 5$ constant and measures the rate of change of $f$ as $x$ varies through $2$. Choice A describes $\\frac{\\partial f}{\\partial y}$; Choice C describes the gradient magnitude $\\|\\nabla f\\|$; Choice D describes $-f_x / f_y$.",
      "calculatorTip": "For $\\partial f / \\partial x$, freeze $y$ as a constant and differentiate w.r.t. $x$.",
      "trap": "Confusing $\\partial f / \\partial x$ with the total derivative, gradient magnitude, or level-curve slope.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Partial Derivatives",
        "Geometry",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-imp-partial"
    },
    {
      "id": "w2m1-042",
      "number": 42,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Concept/Twist",
      "twistType": "Implicit Curve Vertical Tangent",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "For the ellipse $x^2 + 4y^2 = 16$, at which points does the curve have a **vertical** tangent line?",
      "choices": [
        "$(4, 0)$ and $(-4, 0)$",
        "$(0, 2)$ and $(0, -2)$",
        "$(2, 0)$ and $(-2, 0)$",
        "Nowhere, because an ellipse is smooth everywhere."
      ],
      "answerIndex": 0,
      "solution": "Differentiating implicitly: $2x + 8y\\,y' = 0 \\implies y' = -\\frac{x}{4y}$. A vertical tangent occurs where the denominator $4y = 0$ (so $y = 0$) while $x \\ne 0$. Plugging $y = 0$ into $x^2 + 4y^2 = 16$ gives $x = \\pm 4$, i.e., $(4, 0)$ and $(-4, 0)$. ChoiceB gives the horizontal tangents ($x=0$); ChoiceC uses $x^2 = 4$ instead of $16$.",
      "calculatorTip": "Set the denominator of $dy/dx$ to zero AND plug back into the original curve.",
      "trap": "Finding $(0, \\pm 2)$ (where $dy/dx = 0$, horizontal tangent) instead of $(\\pm 4, 0)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Implicit Differentiation",
        "Vertical Tangent",
        "Conics"
      ],
      "variantGroupId": "w2m1-vg-imp-vert"
    },
    {
      "id": "w2m1-043",
      "number": 43,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Implicit Differentiation with Product Term",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find $\\frac{dy}{dx}$ at the point $(2, 1)$ on the curve $x^2 + xy + y^2 = 7$.",
      "choices": [
        "$-2$",
        "$-\\frac{4}{5}$",
        "$\\frac{5}{4}$",
        "$-\\frac{5}{4}$"
      ],
      "answerIndex": 3,
      "solution": "Differentiate both sides w.r.t. $x$ (using Product Rule on $xy$): $2x + \\left(x\\frac{dy}{dx} + y\\right) + 2y\\frac{dy}{dx} = 0$. Plug in $(2, 1)$: $4 + (2y' + 1) + 2y' = 0 \\implies 4y' = -5 \\implies y' = -\\frac{5}{4}$. ChoiceB inverts the fraction; ChoiceC misses the minus sign; ChoiceA forgets the $y$ term from $(xy)'$.",
      "calculatorTip": "Plug $(x, y) = (2, 1)$ immediately after differentiating—don't waste time isolating $y'$ symbolically first!",
      "trap": "Forgetting the Product Rule on $xy$ (writing $x y'$ without $+ y$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Implicit Differentiation",
        "Product Rule",
        "Slope"
      ],
      "variantGroupId": "w2m1-vg-imp-slope"
    },
    {
      "id": "w2m1-044",
      "number": 44,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Implicit Second Derivative",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "For the circle $x^2 + y^2 = 25$, find the exact value of $\\frac{d^2y}{dx^2}$ at the point $(3, 4)$.",
      "choices": [
        "$-\\frac{1}{4}$",
        "$-\\frac{3}{4}$",
        "$-\\frac{25}{64}$",
        "$\\frac{25}{64}$"
      ],
      "answerIndex": 2,
      "solution": "First derivative: $2x + 2y\\,y' = 0 \\implies y' = -\\frac{x}{y}$, so at $(3, 4)$, $y' = -\\frac{3}{4}$. Differentiate $x + y\\,y' = 0$ again: $1 + (y')^2 + y\\,y'' = 0$. Plug in $y = 4$ and $y' = -\\frac{3}{4}$: $1 + \\frac{9}{16} + 4y'' = 0 \\implies 4y'' = -\\frac{25}{16} \\implies y'' = -\\frac{25}{64}$. ChoiceB is $y'$; ChoiceA forgets $(y')^2$; ChoiceD misses the minus sign.",
      "calculatorTip": "Differentiate $x + y\\,y' = 0$ directly using Product Rule rather than differentiating $-x/y$ with Quotient Rule.",
      "trap": "Differentiating $x + y\\,y' = 0$ as $1 + y\\,y'' = 0$ and forgetting the $(y')^2$ term.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Implicit Differentiation",
        "Second Derivative",
        "Circle"
      ],
      "variantGroupId": "w2m1-vg-imp-y2"
    },
    {
      "id": "w2m1-045",
      "number": 45,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Parametric First Derivative",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the slope $\\frac{dy}{dx}$ of the parametric curve $x = t^3 - 3t,\\; y = t^2 + 4t$ at $t = 2$.",
      "choices": [
        "$\\frac{9}{8}$",
        "$\\frac{6}{5}$",
        "$\\frac{8}{9}$",
        "$\\frac{12}{2}$"
      ],
      "answerIndex": 2,
      "solution": "Compute $y'(t) = 2t + 4$ and $x'(t) = 3t^2 - 3$. At $t = 2$, $y'(2) = 8$ and $x'(2) = 3(4) - 3 = 9$. Thus $\\frac{dy}{dx} = \\frac{y'(2)}{x'(2)} = \\frac{8}{9}$. ChoiceA inverts to $dx/dy$; ChoiceB evaluates $y(2)/x(2)$? No, $y/x = 12/2 = 6$; ChoiceD divides $y(2)/x(2)$.",
      "calculatorTip": "Always put $dy/dt$ on TOP and $dx/dt$ on BOTTOM.",
      "trap": "Inverting the ratio to $x'(t)/y'(t) = 9/8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Parametric",
        "Slope",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-imp-param1"
    },
    {
      "id": "w2m1-046",
      "number": 46,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Parametric Second Derivative Calculation",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Given $x = t^2 + 1$ and $y = t^3 - 3t$, find $\\frac{d^2y}{dx^2}$ at $t = 1$.",
      "choices": [
        "$3$",
        "$0$",
        "$6$",
        "$\\frac{3}{2}$"
      ],
      "answerIndex": 3,
      "solution": "First, $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}\\left(t - \\frac{1}{t}\\right)$. Differentiate w.r.t. $t$: $\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) = \\frac{3}{2}\\left(1 + \\frac{1}{t^2}\\right)$, which equals $3$ at $t = 1$. Now divide by $x'(1) = 2(1) = 2$: $\\frac{d^2y}{dx^2} = \\frac{3}{2}$. ChoiceA is $y''(1)/x''(1) = 6/2 = 3$ (the classic trap!); ChoiceC forgets to divide by $x'(1)$; ChoiceB plugs $t=1$ into $dy/dx=0$ before differentiating.",
      "calculatorTip": "Simplify $dy/dx$ algebraically before taking its $t$-derivative, then divide by $dx/dt$!",
      "trap": "Computing $y''(1)/x''(1) = 6/2 = 3$ instead of $\\frac{d(y')/dt}{dx/dt} = 3/2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Parametric",
        "Second Derivative",
        "Trap"
      ],
      "variantGroupId": "w2m1-vg-imp-param2c"
    },
    {
      "id": "w2m1-047",
      "number": 47,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "First-Order Partial Derivative",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "For $f(x, y) = x^3y^2 - 4xy + y^3$, find $\\frac{\\partial f}{\\partial x}(1, 2)$.",
      "choices": [
        "$4$",
        "$16$",
        "$10$",
        "$20$"
      ],
      "answerIndex": 0,
      "solution": "Hold $y$ constant and differentiate w.r.t. $x$: $f_x(x, y) = 3x^2y^2 - 4y + 0$. Evaluating at $(1, 2)$ gives $3(1)^2(2)^2 - 4(2) = 12 - 8 = 4$. Choice B computes $f_y(1, 2)$? $2(1)(2)-4+12=12$, or adds $3y^2 = 12$; Choice C drops $4y$ or miscomputes; Choice D keeps $+ y^3$ or $+ 4x$.",
      "calculatorTip": "The pure $y^3$ term has derivative $0$ w.r.t. $x$ because $y$ is treated as a constant.",
      "trap": "Differentiating $y^3$ as $3y^2$ when taking $\\partial f / \\partial x$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Partial Derivatives",
        "Multivariable",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-imp-fx"
    },
    {
      "id": "w2m1-048",
      "number": 48,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Mixed Partial Derivative",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Compute the mixed partial derivative $f_{xy}(1, 0)$ for $f(x, y) = x^2 e^{3y} + 4xy$.",
      "choices": [
        "$6$",
        "$10$",
        "$14$",
        "$4$"
      ],
      "answerIndex": 1,
      "solution": "First differentiate w.r.t. $x$: $f_x = 2xe^{3y} + 4y$. Next differentiate w.r.t. $y$: $f_{xy} = 6xe^{3y} + 4$. At $(1, 0)$, $f_{xy}(1, 0) = 6(1)e^0 + 4 = 10$. Choice A drops the $+4$ from $4xy$; Choice C miscomputes $e^0$; Choice D drops the exponential term.",
      "calculatorTip": "By Clairaut's Theorem, $f_{xy} = f_{yx}$ for smooth functions, giving a quick cross-check.",
      "trap": "Dropping the $+4$ from $4xy$ or forgetting the Chain Rule factor $3$ from $e^{3y}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Partial Derivatives",
        "Mixed Partials",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-imp-fxy"
    },
    {
      "id": "w2m1-049",
      "number": 49,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Total Differential dz",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "For $z = x^2 y + 3y^2$, compute the total differential $dz$ at $(2, 1)$ when $dx = 0.1$ and $dy = -0.05$.",
      "choices": [
        "$-0.10$",
        "$0.90$",
        "$-0.30$",
        "$0.10$"
      ],
      "answerIndex": 0,
      "solution": "Compute $z_x = 2xy \\implies z_x(2,1) = 4$ and $z_y = x^2 + 6y \\implies z_y(2,1) = 4 + 6 = 10$. Then $dz = z_x\\,dx + z_y\\,dy = 4(0.1) + 10(-0.05) = 0.40 - 0.50 = -0.10$. Choice B uses $+0.05$ for $dy$; Choice C omits $x^2$ in $z_y$; Choice D flips the sign.",
      "calculatorTip": "Always keep the sign of $dy = -0.05$ inside $dz = z_x\\,dx + z_y\\,dy$.",
      "trap": "Using $+0.05$ instead of $-0.05$ for $dy$, or forgetting the $x^2$ term in $z_y$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Partial Derivatives",
        "Total Differential",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-imp-dz"
    },
    {
      "id": "w2m1-050",
      "number": 50,
      "subtopic": "Implicit, Parametric & Partial Derivatives",
      "category": "Computation",
      "twistType": "Reversed Unknown on Implicit Curve",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "The curve $x^2 + kxy + y^2 = 13$ passes through $(1, 2)$. Find $k$, and then determine $\\frac{dy}{dx}$ at $(1, 2)$.",
      "choices": [
        "$k = 4,\\; \\frac{dy}{dx} = -\\frac{4}{5}$",
        "$k = 4,\\; \\frac{dy}{dx} = -\\frac{5}{4}$",
        "$k = 2,\\; \\frac{dy}{dx} = -\\frac{3}{4}$",
        "$k = 4,\\; \\frac{dy}{dx} = \\frac{5}{4}$"
      ],
      "answerIndex": 1,
      "solution": "Plug $(1, 2)$ into the curve equation: $1 + 2k + 4 = 13 \\implies 2k = 8 \\implies k = 4$. Now differentiate $x^2 + 4xy + y^2 = 13$: $2x + 4(xy' + y) + 2yy' = 0$. At $(1, 2)$, $2 + 4(y' + 2) + 4y' = 0 \\implies 8y' = -10 \\implies y' = -\\frac{5}{4}$. ChoiceA inverts the slope; ChoiceC uses $k=2$; ChoiceD drops the minus sign.",
      "calculatorTip": "Solve for $k$ using the point $(1, 2)$ FIRST before differentiating.",
      "trap": "Inverting $dy/dx$ to $-4/5$ or forgetting the $4y$ term from $(4xy)'$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Implicit, Parametric & Partial Derivatives"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Implicit Differentiation",
        "Reversed Unknown",
        "Slope"
      ],
      "variantGroupId": "w2m1-vg-imp-revk"
    },
    {
      "id": "w2m1-051",
      "number": 51,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Concept/Twist",
      "twistType": "Rolle's Theorem Differentiability Failure",
      "sourceTag": "Wave 2 Calc 1 — Hypothesis Check",
      "prompt": "For $f(x) = 1 - |x|$ on $[-1, 1]$, we have $f(-1) = 0 = f(1)$, yet there is NO $c \\in (-1, 1)$ where $f'(c) = 0$. Why does Rolle's Theorem not apply?",
      "choices": [
        "Because $f(x)$ is not continuous on $[-1, 1]$.",
        "Because $f(-1)$ and $f(1)$ must both be positive.",
        "Because $f(x)$ is not differentiable at $x = 0 \\in (-1, 1)$.",
        "Because $f(x)$ is not a polynomial."
      ],
      "answerIndex": 2,
      "solution": "Rolle's Theorem requires three hypotheses: (1) continuous on $[a, b]$, (2) differentiable on $(a, b)$, and (3) $f(a) = f(b)$. Although $1 - |x|$ is continuous on $[-1, 1]$ and $f(-1) = f(1) = 0$, it has a sharp corner at $x = 0$ where $f'(0)$ does not exist, violating hypothesis (2).",
      "calculatorTip": "Check all 3 hypotheses of Rolle's Theorem: continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$.",
      "trap": "Checking only $f(a) = f(b)$ and forgetting to check differentiability on the open interval $(a, b)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Rolle's Theorem",
        "Hypothesis Check",
        "Differentiability"
      ],
      "variantGroupId": "w2m1-vg-mvt-rollefail"
    },
    {
      "id": "w2m1-052",
      "number": 52,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Concept/Twist",
      "twistType": "MVT Failure on Discontinuous Function",
      "sourceTag": "Wave 2 Calc 1 — Hypothesis Check",
      "prompt": "Consider $f(x) = \\frac{1}{x^2}$ on $[-1, 1]$. Even though $f(-1) = f(1) = 1$, there is no $c \\in (-1, 1)$ with $f'(c) = 0$. Which MVT hypothesis fails?",
      "choices": [
        "MVT only applies to functions with $f(a) \\ne f(b)$.",
        "The secant slope $\\frac{f(1)-f(-1)}{1-(-1)}$ is undefined.",
        "$f'(x)$ is positive everywhere on $(-1, 1)$.",
        "Continuity on $[-1, 1]$ fails at $x = 0$."
      ],
      "answerIndex": 3,
      "solution": "At $x = 0 \\in [-1, 1]$, $f(x) = 1/x^2$ has an infinite discontinuity, so it is neither continuous on $[-1, 1]$ nor differentiable on $(-1, 1)$. ChoiceB is false since the secant slope is $(1-1)/2 = 0$; ChoiceC is false since $f'(x) = -2/x^3$ changes sign; ChoiceA is false (Rolle's is the $f(a)=f(b)$ special case of MVT).",
      "calculatorTip": "Always inspect the interval $[a, b]$ for poles, jumps, or cusps before using MVT.",
      "trap": "Assuming $f(-1)=f(1)$ guarantees a horizontal tangent without checking for discontinuities inside $(-1, 1)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Mean Value Theorem",
        "Hypothesis Check",
        "Discontinuity"
      ],
      "variantGroupId": "w2m1-vg-mvt-fail2"
    },
    {
      "id": "w2m1-053",
      "number": 53,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Concept/Twist",
      "twistType": "MVT Inequality Bound",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Suppose $f$ is continuous on $[1, 5]$, differentiable on $(1, 5)$, $f(1) = 4$, and $2 \\le f'(x) \\le 5$ for all $x \\in (1, 5)$. What is the exact range of possible values for $f(5)$?",
      "choices": [
        "$8 \\le f(5) \\le 20$",
        "$12 \\le f(5) \\le 24$",
        "$6 \\le f(5) \\le 9$",
        "$14 \\le f(5) \\le 29$"
      ],
      "answerIndex": 1,
      "solution": "By the Mean Value Theorem, $f(5) - f(1) = f'(c)(5 - 1) = 4f'(c)$ for some $c \\in (1, 5)$. Since $2 \\le f'(c) \\le 5$, we have $8 \\le f(5) - 4 \\le 20$, so $12 \\le f(5) \\le 24$. Choice A forgets to add $f(1) = 4$; Choice C multiplies by $1$ instead of $\\Delta x = 4$; Choice D uses $\\Delta x = 5$.",
      "calculatorTip": "MVT bound formula: $f(a) + m(b - a) \\le f(b) \\le f(a) + M(b - a)$.",
      "trap": "Forgetting to add $f(1) = 4$ or using $b = 5$ instead of $b - a = 4$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Mean Value Theorem",
        "Inequality Bound",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-mvt-bound"
    },
    {
      "id": "w2m1-054",
      "number": 54,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Concept/Twist",
      "twistType": "Geometric Meaning of MVT",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Geometrically, what does the Mean Value Theorem guarantee for a function $f$ that is continuous on $[a, b]$ and differentiable on $(a, b)$?",
      "choices": [
        "There exists $c \\in (a, b)$ where the tangent is parallel to the secant line.",
        "There is at least one point $c \\in (a, b)$ where the tangent line is horizontal ($f'(c) = 0$).",
        "The average value of $f(x)$ on $[a, b]$ equals $\\frac{f(a) + f(b)}{2}$.",
        "The function must attain both a local maximum and a local minimum inside $(a, b)$."
      ],
      "answerIndex": 0,
      "solution": "MVT states $f'(c) = \\frac{f(b) - f(a)}{b - a}$, meaning the instantaneous slope (tangent line) at some interior point $c$ equals the average slope (secant line) across $[a, b]$, so the two lines are parallel. ChoiceB is Rolle's Theorem (requires $f(a)=f(b)$); ChoiceC is only true for linear functions.",
      "calculatorTip": "Think of driving 120 km in 2 hours (avg 60 km/h): at some instant your speedometer MUST read 60 km/h.",
      "trap": "Confusing MVT ($f'(c) = \\text{secant slope}$) with Rolle's Theorem ($f'(c) = 0$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Mean Value Theorem",
        "Geometry",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-mvt-geom"
    },
    {
      "id": "w2m1-055",
      "number": 55,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Concept/Twist",
      "twistType": "Zero Derivative on Disconnected Domain",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A corollary of the Mean Value Theorem states that if $f'(x) = 0$ on an **interval** $I$, then $f$ is constant on $I$. Why is the word 'interval' essential?",
      "choices": [
        "Because a constant function has $f''(x) \\ne 0$ at endpoints.",
        "Because $f'(x) = 0$ only implies $f$ is linear on unbounded domains.",
        "Because MVT does not hold on open intervals.",
        "A disconnected domain allows different constants on separate pieces."
      ],
      "answerIndex": 3,
      "solution": "For example, $f(x) = \\frac{|x|}{x}$ has $f'(x) = 0$ for all $x \\ne 0$, yet $f(x) = -1$ for $x < 0$ and $+1$ for $x > 0$. Because $(-\\infty, 0) \\cup (0, \\infty)$ is not a single connected interval, MVT cannot link $x < 0$ to $x > 0$.",
      "calculatorTip": "Two separate intervals can have two different constant values $+C_1$ and $+C_2$.",
      "trap": "Assuming $f'(x) = 0$ everywhere in a disconnected domain forces a single global constant.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Mean Value Theorem",
        "Domain",
        "Conceptual Trap"
      ],
      "variantGroupId": "w2m1-vg-mvt-disconn"
    },
    {
      "id": "w2m1-056",
      "number": 56,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Computation",
      "twistType": "Finding Rolle's Point c",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the value of $c \\in (0, 2)$ guaranteed by Rolle's Theorem for $f(x) = x^3 - 4x$ on $[0, 2]$.",
      "choices": [
        "$1$",
        "$\\frac{4}{3}$",
        "$\\frac{2}{\\sqrt{3}}$",
        "$\\sqrt{2}$"
      ],
      "answerIndex": 2,
      "solution": "Check hypotheses: $f$ is a polynomial (continuous and differentiable everywhere), and $f(0) = 0 = f(2)$. Set $f'(c) = 3c^2 - 4 = 0 \\implies c^2 = \\frac{4}{3} \\implies c = \\frac{2}{\\sqrt{3}} \\approx 1.155 \\in (0, 2)$ (discard $-\\frac{2}{\\sqrt{3}} \\notin (0, 2)$). ChoiceA is the midpoint; ChoiceB forgets the square root; ChoiceD uses $2c^2 - 4 = 0$.",
      "calculatorTip": "Verify $c = 2/\\sqrt{3} \\approx 1.155$ lies strictly inside $(0, 2)$.",
      "trap": "Picking the midpoint $c = 1$ or forgetting to take the square root of $4/3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Rolle's Theorem",
        "Computation",
        "Critical Point"
      ],
      "variantGroupId": "w2m1-vg-mvt-rollec"
    },
    {
      "id": "w2m1-057",
      "number": 57,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Computation",
      "twistType": "Finding MVT Point c",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the value of $c \\in (1, 4)$ guaranteed by the Mean Value Theorem for $f(x) = \\sqrt{x}$ on $[1, 4]$.",
      "choices": [
        "$\\frac{3}{2}$",
        "$\\frac{5}{2}$",
        "$\\frac{9}{4}$",
        "$3$"
      ],
      "answerIndex": 2,
      "solution": "Secant slope: $\\frac{\\sqrt{4} - \\sqrt{1}}{4 - 1} = \\frac{2 - 1}{3} = \\frac{1}{3}$. Derivative: $f'(c) = \\frac{1}{2\\sqrt{c}}$. Set $\\frac{1}{2\\sqrt{c}} = \\frac{1}{3} \\implies \\sqrt{c} = \\frac{3}{2} \\implies c = \\frac{9}{4} = 2.25 \\in (1, 4)$. Choice A stops at $\\sqrt{c} = 3/2$; Choice B is the midpoint $(1+4)/2$; Choice D misses the factor $2$ in $2\\sqrt{c}$.",
      "calculatorTip": "Check: $1/(2\\sqrt{2.25}) = 1/(2\\cdot 1.5) = 1/3$, matching $(2-1)/(4-1) = 1/3$.",
      "trap": "Stopping at $\\sqrt{c} = 3/2$ without squaring, or guessing the interval midpoint $2.5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Mean Value Theorem",
        "Computation",
        "Square Root"
      ],
      "variantGroupId": "w2m1-vg-mvt-mvtc"
    },
    {
      "id": "w2m1-058",
      "number": 58,
      "subtopic": "Rolle's & Mean Value Theorems",
      "category": "Computation",
      "twistType": "Reversed Unknown for Rolle's Theorem",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "Find $k$ so that Rolle's Theorem applies to $f(x) = x^2 - kx + 5$ on $[0, 3]$, and state the corresponding $c \\in (0, 3)$.",
      "choices": [
        "$k = 6,\\; c = \\frac{3}{2}$",
        "$k = 3,\\; c = 3$",
        "$k = \\frac{14}{3},\\; c = \\frac{7}{3}$",
        "$k = 3,\\; c = \\frac{3}{2}$"
      ],
      "answerIndex": 3,
      "solution": "Rolle's Theorem requires $f(0) = f(3)$: $5 = 9 - 3k + 5 \\implies 3k = 9 \\implies k = 3$. Then $f'(c) = 2c - 3 = 0 \\implies c = \\frac{3}{2} \\in (0, 3)$. ChoiceB sets $c = k = 3$ (not inside $(0,3)$); ChoiceC sets $f(3) = 0$ instead of $f(0)=5$; ChoiceA doubles $k$.",
      "calculatorTip": "Rolle's requires $f(a) = f(b)$, NOT $f(b) = 0$!",
      "trap": "Setting $f(3) = 0$ instead of $f(3) = f(0) = 5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Rolle's & Mean Value Theorems"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Rolle's Theorem",
        "Reversed Unknown",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-mvt-revk"
    },
    {
      "id": "w2m1-059",
      "number": 59,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "f''(c) = 0 Inflection Failure Case",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "For $f(x) = x^4$, we have $f''(0) = 0$. What actually occurs at $x = 0$?",
      "choices": [
        "A local minimum, because $f''(x) = 12x^2 > 0$ on both sides of $0$.",
        "An inflection point, because $f''(0) = 0$.",
        "A local maximum, because $f'(0) = 0$ and $f''(0) = 0$.",
        "A vertical tangent, because $f''$ vanishes."
      ],
      "answerIndex": 0,
      "solution": "Setting $f''(x) = 0$ only finds candidate inflection points. Here $f''(x) = 12x^2 \\ge 0$ for all $x$, so $f''$ does NOT change sign at $x = 0$ (concave up on both sides). Because $f'(0) = 0$ and $f'(x) = 4x^3$ changes from $-$ to $+$, $(0, 0)$ is a minimum!",
      "calculatorTip": "Always test $f''(c - \\epsilon)$ and $f''(c + \\epsilon)$ to confirm a sign change before claiming an inflection point.",
      "trap": "Assuming $f''(c) = 0$ automatically means an inflection point without checking for a sign change.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Inflection Point",
        "Second Derivative",
        "Failure Case"
      ],
      "variantGroupId": "w2m1-vg-curv-x4"
    },
    {
      "id": "w2m1-060",
      "number": 60,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "f'(c) = 0 Stationary Point Failure",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "If $f'(c) = 0$ and $f$ is smooth, why is $x = c$ NOT guaranteed to be a local maximum or minimum?",
      "choices": [
        "Because $f'(c) = 0$ only finds global extrema, not local ones.",
        "Because $f'(x)$ can keep the same sign across $c$ (e.g. $x^3$).",
        "Because a local extremum requires $f'(c)$ to be undefined.",
        "Because $f''(c)$ must be zero at every local extremum."
      ],
      "answerIndex": 1,
      "solution": "For $f(x) = x^3$, $f'(0) = 0$, yet $f'(x) = 3x^2 > 0$ for all $x \\ne 0$. Thus $f$ increases before $0$ and continues increasing after $0$—producing a terrace/inflection point rather than a peak or valley.",
      "calculatorTip": "Use the First Derivative Test: an extremum requires $f'$ to actually change sign at $c$.",
      "trap": "Assuming every critical point where $f'(c) = 0$ must be a max or min.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Critical Point",
        "First Derivative Test",
        "Failure Case"
      ],
      "variantGroupId": "w2m1-vg-curv-x3"
    },
    {
      "id": "w2m1-061",
      "number": 61,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Extremum Where f'(c) Does Not Exist",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Does $f(x) = x^{2/3}$ have a local minimum at $x = 0$, even though $f'(0)$ does not exist?",
      "choices": [
        "Yes, $0$ is in the domain and $f'(x)$ flips $-$ to $+$ at $0$.",
        "No, because a local extremum can only occur where $f'(c) = 0$.",
        "No, because $f''(0)$ does not exist.",
        "Yes, but only if $x = 0$ is an endpoint of a closed interval."
      ],
      "answerIndex": 0,
      "solution": "Critical numbers include BOTH $f'(c) = 0$ AND $f'(c)$ undefined (with $c$ in the domain of $f$). For $x^{2/3}$, $f'(x) < 0$ for $x < 0$ and $f'(x) > 0$ for $x > 0$, so $x = 0$ is a sharp cusp minimum!",
      "calculatorTip": "Never discard points where $f'(c)$ is undefined if $f(c)$ itself is defined.",
      "trap": "Ignoring critical points where $f'(c)$ is undefined and only solving $f'(x) = 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Critical Point",
        "Cusp",
        "Extrema"
      ],
      "variantGroupId": "w2m1-vg-curv-cuspmin"
    },
    {
      "id": "w2m1-062",
      "number": 62,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Interpreting f' Sign Chart",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A differentiable function $f(x)$ has derivative $f'(x) = (x - 1)(x - 4)^2$. Where does $f(x)$ have a local extremum?",
      "choices": [
        "Local minimum at $x = 1$ and local maximum at $x = 4$.",
        "Local minimum at $x = 1$ only; $x = 4$ is not an extremum.",
        "Local maximum at $x = 1$ and local minimum at $x = 4$.",
        "Local maxima at both $x = 1$ and $x = 4$."
      ],
      "answerIndex": 1,
      "solution": "Notice $(x - 4)^2 \\ge 0$ everywhere! Thus the sign of $f'(x)$ is controlled solely by $(x - 1)$: negative for $x < 1$ and positive for $x > 1$ (except $0$ at $x=4$). Since $f'$ goes $- \\to +$ at $x = 1$, $x = 1$ is a local minimum; at $x = 4$, $f'$ goes $+ \\to +$, so $x = 4$ is an inflection/terrace point, NOT an extremum.",
      "calculatorTip": "Even powers like $(x - a)^2$ in $f'(x)$ do NOT change sign across $x = a$!",
      "trap": "Treating every root of $f'(x) = 0$ as an extremum without checking whether even-power factors flip sign.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "First Derivative Test",
        "Sign Chart",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-curv-signfp"
    },
    {
      "id": "w2m1-063",
      "number": 63,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Interpreting f'' Sign Chart",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Suppose $f''(x) = x(x - 3)^2(x + 2)$. How many inflection points does $f(x)$ have?",
      "choices": [
        "$3$ (at $x = -2, 0, 3$)",
        "$1$ (at $x = 3$)",
        "$2$ (at $x = -2$ and $x = 0$)",
        "$0$"
      ],
      "answerIndex": 2,
      "solution": "An inflection point occurs ONLY where $f''(x)$ changes sign. Since $(x - 3)^2 \\ge 0$ does not change sign at $x = 3$, $f''(x)$ changes sign only at the odd-multiplicity roots $x = -2$ and $x = 0$.",
      "calculatorTip": "Count only the ODD-power roots of $f''(x) = 0$ where $f$ is continuous.",
      "trap": "Counting $x = 3$ as an inflection point even though $(x - 3)^2$ keeps the same sign on both sides.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Inflection Point",
        "Second Derivative",
        "Sign Chart"
      ],
      "variantGroupId": "w2m1-vg-curv-signfpp"
    },
    {
      "id": "w2m1-064",
      "number": 64,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Absolute Extrema Endpoint Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "To find the absolute maximum of a continuous function $f(x)$ on a closed interval $[a, b]$, why is checking only $f'(c) = 0$ insufficient?",
      "choices": [
        "Because closed intervals have no interior critical points.",
        "Because $f'(c) = 0$ only finds inflection points.",
        "Because the Second Derivative Test cannot be used on closed intervals.",
        "The absolute maximum may occur at an endpoint $x = a$ or $x = b$."
      ],
      "answerIndex": 3,
      "solution": "By the Extreme Value Theorem, a continuous function on $[a, b]$ attains its absolute max and min either at an interior critical point ($f'=0$ or DNE) OR at an endpoint $a$ or $b$. For instance, $f(x) = x^2$ on $[-1, 3]$ has its absolute max at the endpoint $x = 3$, not at $x = 0$.",
      "calculatorTip": "Closed-interval checklist: evaluate $f$ at ALL interior critical points AND at both endpoints $a, b$.",
      "trap": "Reporting a local max as the absolute max without comparing its value against $f(a)$ and $f(b)$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Absolute Extrema",
        "Closed Interval",
        "Extreme Value Theorem"
      ],
      "variantGroupId": "w2m1-vg-curv-abs"
    },
    {
      "id": "w2m1-065",
      "number": 65,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Inconclusive Second Derivative Test",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "At a critical point $x = c$ where $f'(c) = 0$, you compute $f''(c) = 0$. What should you conclude?",
      "choices": [
        "$x = c$ must be an inflection point.",
        "Test is inconclusive; use the First Derivative Test around $c$.",
        "$x = c$ cannot be a local maximum or minimum.",
        "$f(c)$ must equal $0$."
      ],
      "answerIndex": 1,
      "solution": "When $f'(c) = 0$ and $f''(c) = 0$, anything can happen: $x^4$ has a local minimum at $0$, $-x^4$ has a local maximum at $0$, and $x^3$ has an inflection point at $0$. You must fall back to the First Derivative Test.",
      "calculatorTip": "If $f''(c) = 0$, the Second Derivative Test gives NO answer—check $f'(c - \\epsilon)$ and $f'(c + \\epsilon)$.",
      "trap": "Concluding 'inflection point' or 'neither max nor min' whenever $f''(c) = 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Second Derivative Test",
        "Inconclusive",
        "Failure Case"
      ],
      "variantGroupId": "w2m1-vg-curv-inconcl"
    },
    {
      "id": "w2m1-066",
      "number": 66,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Combined f' and f'' Interpretation",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "On an interval $(a, b)$, a function satisfies $f'(x) < 0$ and $f''(x) > 0$. What does the graph look like on $(a, b)$?",
      "choices": [
        "Decreasing and concave up (falling at a slower and slower rate)",
        "Increasing and concave up",
        "Decreasing and concave down (falling steeper and steeper)",
        "Increasing and concave down"
      ],
      "answerIndex": 0,
      "solution": "$f'(x) < 0$ means $f$ is decreasing (going down as $x$ moves right). $f''(x) > 0$ means $f'$ is increasing (becoming less negative, e.g. from $-5$ to $-1$) and the curve is concave up (smile-shaped). Examples include $y = e^{-x}$ or $y = x^2$ for $x < 0$.",
      "calculatorTip": "Sketch $y = x^2$ for $x < 0$: it goes DOWN ($f'<0$) and bends UP ($f''>0$).",
      "trap": "Assuming $f'' > 0$ means the function itself is increasing.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Concavity",
        "Monotonicity",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-curv-comb"
    },
    {
      "id": "w2m1-067",
      "number": 67,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Concept/Twist",
      "twistType": "Reversed Unknown from Inflection Point",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "For what value of $k$ does $f(x) = x^3 - kx^2 + 5x$ have an inflection point at $x = 2$?",
      "choices": [
        "$3$",
        "$-6$",
        "$12$",
        "$6$"
      ],
      "answerIndex": 3,
      "solution": "Compute $f'(x) = 3x^2 - 2kx + 5$ and $f''(x) = 6x - 2k$. For an inflection point at $x = 2$, $f''(2) = 12 - 2k = 0 \\implies k = 6$ (and since $f''(x) = 6(x-2)$ changes sign at $x = 2$, it is a genuine inflection point). ChoiceA sets $f'(2) = 0$? No, $3$; ChoiceC forgets the $2$ in $2k$; ChoiceB flips the sign.",
      "calculatorTip": "Check $f''(x) = 6x - 12$: negative for $x<2$, positive for $x>2$, zero at $x=2$.",
      "trap": "Forgetting the factor $2$ when differentiating $-kx^2$ twice, giving $k = 12$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Inflection Point",
        "Reversed Unknown",
        "Polynomials"
      ],
      "variantGroupId": "w2m1-vg-curv-revinf"
    },
    {
      "id": "w2m1-068",
      "number": 68,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Computation",
      "twistType": "Local Extrema of a Cubic",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the local maximum value (the $y$-value) of $f(x) = x^3 - 6x^2 + 9x + 1$.",
      "choices": [
        "$1$",
        "$3$",
        "$5$",
        "$17$"
      ],
      "answerIndex": 2,
      "solution": "Set $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0 \\implies x = 1, 3$. Using $f''(x) = 6x - 12$: $f''(1) = -6 < 0$ (local max) and $f''(3) = +6 > 0$ (local min). The local maximum value is $f(1) = 1 - 6 + 9 + 1 = 5$. Choice A is the local minimum value $f(3)$; Choice B is $x = 3$; Choice D plugs $x=4$ or miscalculates.",
      "calculatorTip": "Check whether the prompt asks for the $x$-location ($1$) or the maximum $y$-value ($f(1) = 5$).",
      "trap": "Reporting the local minimum value $f(3) = 1$ or the $x$-coordinate instead of $f(1) = 5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Local Extrema",
        "Second Derivative Test",
        "Cubic"
      ],
      "variantGroupId": "w2m1-vg-curv-cubic"
    },
    {
      "id": "w2m1-069",
      "number": 69,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Computation",
      "twistType": "Inflection Points of a Quartic",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the $y$-coordinate of the inflection points of $f(x) = x^4 - 6x^2 + 2$.",
      "choices": [
        "$-7$",
        "$1$",
        "$-3$",
        "$2$"
      ],
      "answerIndex": 2,
      "solution": "Compute $f'(x) = 4x^3 - 12x$ and $f''(x) = 12x^2 - 12 = 12(x^2 - 1)$. Setting $f''(x) = 0$ gives $x = \\pm 1$, where $f''$ changes sign at both. The $y$-coordinate is $f(\\pm 1) = 1 - 6 + 2 = -3$. ChoiceB is the $x$-coordinate $1$; ChoiceA is the local minimum $f(\\pm\\sqrt{3}) = -7$; ChoiceD is $f(0) = 2$.",
      "calculatorTip": "Plug $x = \\pm 1$ back into the ORIGINAL $f(x)$, not into $f'(x)$ or $f''(x)$.",
      "trap": "Reporting the $x$-coordinate $1$ or the local minimum value $-7$ instead of $f(\\pm 1) = -3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Inflection Point",
        "Quartic",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-curv-quart"
    },
    {
      "id": "w2m1-070",
      "number": 70,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Computation",
      "twistType": "Absolute Maximum on Closed Interval",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the absolute maximum value of $f(x) = x^3 - 3x^2 + 2$ on the closed interval $[-1, 4]$.",
      "choices": [
        "$2$",
        "$4$",
        "$-2$",
        "$18$"
      ],
      "answerIndex": 3,
      "solution": "Critical points: $f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \\implies x = 0, 2$. Evaluate $f$ at critical points and endpoints: $f(-1) = -2$, $f(0) = 2$, $f(2) = -2$, and $f(4) = 64 - 48 + 2 = 18$. The absolute maximum is $18$ (at the right endpoint $x = 4$). ChoiceA is the local max $f(0) = 2$; ChoiceC is the absolute min; ChoiceB is the $x$-location.",
      "calculatorTip": "Always test both endpoints $x = -1$ and $x = 4$ in $f(x)$!",
      "trap": "Stopping at the local maximum $f(0) = 2$ and forgetting to evaluate $f(4) = 18$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Absolute Extrema",
        "Closed Interval",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-curv-abscomp"
    },
    {
      "id": "w2m1-071",
      "number": 71,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Computation",
      "twistType": "Reversed Unknown from Local Extremum",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "If $f(x) = x^2 + \\frac{k}{x}$ has a local minimum at $x = 2$, find the exact value of $k$.",
      "choices": [
        "$16$",
        "$8$",
        "$4$",
        "$32$"
      ],
      "answerIndex": 0,
      "solution": "Differentiate: $f'(x) = 2x - \\frac{k}{x^2}$. Setting $f'(2) = 0$ gives $4 - \\frac{k}{4} = 0 \\implies k = 16$. Check concavity: $f''(x) = 2 + \\frac{2k}{x^3} > 0$ at $x = 2$, confirming a local minimum. ChoiceC sets $2x - k/x = 0$; ChoiceB divides $16/2$; ChoiceD doubles $16$.",
      "calculatorTip": "Check $k = 16$: $f'(2) = 2(2) - 16/4 = 0$.",
      "trap": "Writing $\\frac{d}{dx}(k/x) = -k/x$ instead of $-k/x^2$, which gives $k = 8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Local Extrema",
        "Reversed Unknown",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-curv-revext"
    },
    {
      "id": "w2m1-072",
      "number": 72,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Computation",
      "twistType": "Concavity Interval of Exponential Product",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "On what interval is the graph of $f(x) = x e^{-x}$ concave upward?",
      "choices": [
        "$(1, \\infty)$",
        "$(2, \\infty)$",
        "$(-\\infty, 2)$",
        "$(-\\infty, 1)$"
      ],
      "answerIndex": 1,
      "solution": "Compute $f'(x) = (1 - x)e^{-x}$ and $f''(x) = (1 - x)(-e^{-x}) + e^{-x}(-1) = (x - 2)e^{-x}$. Since $e^{-x} > 0$ everywhere, $f''(x) > 0$ when $x - 2 > 0$, i.e., on $(2, \\infty)$. Choice A uses $f'(x) < 0$ ($x > 1$); Choice C is concave downward; Choice D is where $f$ increases.",
      "calculatorTip": "Remember $e^{-x} > 0$ for all real $x$, so only the polynomial factor $(x - 2)$ sets the sign of $f''$.",
      "trap": "Confusing $f'(x) = (1-x)e^{-x}$ with $f''(x) = (x-2)e^{-x}$, or flipping the inequality.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Concavity",
        "Exponential",
        "Second Derivative"
      ],
      "variantGroupId": "w2m1-vg-curv-xex"
    },
    {
      "id": "w2m1-073",
      "number": 73,
      "subtopic": "Curve Analysis, Extrema & Inflection",
      "category": "Computation",
      "twistType": "Two-Parameter Curve Fitting",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "The cubic $f(x) = x^3 + ax^2 + bx$ has a local extremum at $x = 1$ and an inflection point at $x = 2$. Find $a + b$.",
      "choices": [
        "$3$",
        "$-3$",
        "$15$",
        "$-15$"
      ],
      "answerIndex": 0,
      "solution": "From the inflection point at $x = 2$: $f''(x) = 6x + 2a \\implies f''(2) = 12 + 2a = 0 \\implies a = -6$. From the local extremum at $x = 1$: $f'(x) = 3x^2 + 2ax + b \\implies f'(1) = 3 + 2(-6) + b = 0 \\implies b = 9$. Thus $a + b = -6 + 9 = 3$. Choice B flips the sign; Choice C uses $a = +6$; Choice D flips both.",
      "calculatorTip": "Solve $f''(2) = 0$ for $a$ first, then substitute $a$ into $f'(1) = 0$ for $b$.",
      "trap": "Swapping the conditions ($f'(2)=0$ and $f''(1)=0$) or losing the minus sign on $a = -6$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Curve Analysis, Extrema & Inflection"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Extrema",
        "Inflection Point",
        "Reversed Unknown"
      ],
      "variantGroupId": "w2m1-vg-curv-2param"
    },
    {
      "id": "w2m1-074",
      "number": 74,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Concept/Twist",
      "twistType": "Normal Line Slope Relationship",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "At a point $(x_0, y_0)$ on a smooth curve, the tangent line has slope $m_T = 0$. What is the equation of the **normal** line at $(x_0, y_0)$?",
      "choices": [
        "$y = y_0$",
        "$x = x_0$",
        "$y = -x_0$",
        "No normal line exists when $m_T = 0$."
      ],
      "answerIndex": 1,
      "solution": "When $m_T = 0$, the tangent line is horizontal ($y = y_0$). The normal line is perpendicular to the tangent, so it is a vertical line passing through $(x_0, y_0)$, which has equation $x = x_0$. Choice A is the tangent line; Choice D wrongly assumes $-1/0$ means no perpendicular line exists.",
      "calculatorTip": "Perpendicular to horizontal ($y = y_0$) is vertical ($x = x_0$).",
      "trap": "Thinking $m_N = -1/0$ means the normal line does not exist.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Tangents",
        "Normals",
        "Geometry"
      ],
      "variantGroupId": "w2m1-vg-tan-horiz"
    },
    {
      "id": "w2m1-075",
      "number": 75,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Concept/Twist",
      "twistType": "Curvature & Radius of Curvature Meaning",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "How do the curvature $\\kappa$ and radius of curvature $\\rho$ behave for a straight line $y = mx + b$?",
      "choices": [
        "$\\kappa = m$ and $\\rho = 1/m$",
        "$\\kappa \\to \\infty$ and $\\rho = 0$",
        "$\\kappa = 0$ and $\\rho \\to \\infty$",
        "$\\kappa = 1$ and $\\rho = 1$"
      ],
      "answerIndex": 2,
      "solution": "For any straight line $y = mx + b$, $y'' = 0$, so $\\kappa = \\frac{|y''|}{[1+(y')^2]^{3/2}} = 0$ (zero bending). Since $\\rho = 1/\\kappa$, the radius of the best-fitting circle approaches $\\infty$. ChoiceA confuses slope $m$ with curvature; ChoiceB swaps $\\kappa$ and $\\rho$.",
      "calculatorTip": "A straight line does not bend ($\\kappa = 0$); a circle of radius $R$ has constant curvature $\\kappa = 1/R$.",
      "trap": "Confusing slope $y' = m$ with curvature $\\kappa$ (which depends on $y''$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Curvature",
        "Radius of Curvature",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-tan-curv0"
    },
    {
      "id": "w2m1-076",
      "number": 76,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Concept/Twist",
      "twistType": "Curvature Shortcut at Horizontal Vertex",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "At any point on a curve $y = f(x)$ where the tangent is horizontal ($y' = 0$), what does the curvature formula $\\kappa = \\frac{|y''|}{[1 + (y')^2]^{3/2}}$ simplify to?",
      "choices": [
        "$\\kappa = \\sqrt{|y''|}$",
        "$\\kappa = \\frac{1}{|y''|}$ and $\\rho = |y''|$",
        "$\\kappa = 0$",
        "$\\kappa = |y''|$ and $\\rho = \\frac{1}{|y''|}$"
      ],
      "answerIndex": 3,
      "solution": "When $y' = 0$, the denominator $[1 + 0]^{3/2} = 1$, so $\\kappa = |y''|$ and $\\rho = 1/|y''|$. ChoiceB swaps $\\kappa$ and $\\rho$; ChoiceC confuses $y' = 0$ with $y'' = 0$; ChoiceA applies a spurious square root.",
      "calculatorTip": "At a vertex ($y'=0$), curvature is literally $|y''|$!",
      "trap": "Swapping $\\kappa$ and $\\rho$ when $y' = 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Curvature",
        "Vertex",
        "Formula"
      ],
      "variantGroupId": "w2m1-vg-tan-vertcurv"
    },
    {
      "id": "w2m1-077",
      "number": 77,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Tangent Line Equation",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the equation of the **tangent** line to $y = x^3 - 2x + 4$ at $x = 2$.",
      "choices": [
        "$y = 10x + 8$",
        "$y = 10x - 12$",
        "$x + 10y = 82$",
        "$y = 12x - 16$"
      ],
      "answerIndex": 1,
      "solution": "At $x = 2$, $y_0 = 2^3 - 2(2) + 4 = 8$. The derivative is $y' = 3x^2 - 2$, so $m_T = 3(4) - 2 = 10$. Point-slope form: $y - 8 = 10(x - 2) \\implies y = 10x - 12$. ChoiceA uses $y_0$ as the $y$-intercept; ChoiceC is the **normal** line; ChoiceD uses $m_T = 3x^2 = 12$.",
      "calculatorTip": "Check that $(2, 8)$ satisfies your final line: $10(2) - 12 = 8$.",
      "trap": "Writing the normal line ($x + 10y = 82$) instead of the tangent line, or using $y_0 = 8$ as the $y$-intercept.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Tangents",
        "Point-Slope",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-tan-eq"
    },
    {
      "id": "w2m1-078",
      "number": 78,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Normal Line Equation",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the equation of the **normal** line to $y = x^2 + 3x$ at $x = 1$.",
      "choices": [
        "$x + 5y = 21$",
        "$y = 5x - 1$",
        "$x - 5y = -19$",
        "$5x + y = 9$"
      ],
      "answerIndex": 0,
      "solution": "At $x = 1$, $y_0 = 1 + 3 = 4$, and $m_T = 2(1) + 3 = 5$. The normal slope is $m_N = -\\frac{1}{5}$. Thus $y - 4 = -\\frac{1}{5}(x - 1) \\implies 5y - 20 = -x + 1 \\implies x + 5y = 21$. ChoiceB is the tangent line; ChoiceC forgets the minus sign on $m_N = 1/5$; ChoiceD uses slope $-5$.",
      "calculatorTip": "Verify $(1, 4)$ is on $x + 5y = 21$: $1 + 20 = 21$, and slope is $-1/5$.",
      "trap": "Selecting the tangent line $y = 5x - 1$ or forgetting the negative sign in $m_N = -1/m_T$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Normals",
        "Tangents",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-tan-norm"
    },
    {
      "id": "w2m1-079",
      "number": 79,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Curvature Calculation",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Compute the exact curvature $\\kappa$ of $y = x^3$ at the point $(1, 1)$.",
      "choices": [
        "$\\frac{3}{50}$",
        "$\\frac{5\\sqrt{10}}{3}$",
        "$\\frac{6}{\\sqrt{10}}$",
        "$\\frac{3}{5\\sqrt{10}}$"
      ],
      "answerIndex": 3,
      "solution": "At $x = 1$, $y' = 3x^2 = 3$ and $y'' = 6x = 6$. Plug into $\\kappa = \\frac{|y''|}{[1 + (y')^2]^{3/2}} = \\frac{6}{(1 + 9)^{3/2}} = \\frac{6}{10\\sqrt{10}} = \\frac{3}{5\\sqrt{10}}$. ChoiceB is the radius of curvature $\\rho$; ChoiceC uses exponent $1/2$ instead of $3/2$; ChoiceA uses exponent $2$ instead of $3/2$.",
      "calculatorTip": "Exponent in the denominator is $3/2$: $10^{3/2} = 10\\sqrt{10} \\approx 31.623$.",
      "trap": "Inverting to get $\\rho = 5\\sqrt{10}/3$ or using exponent $1/2$ instead of $3/2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Curvature",
        "Second Derivative",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-tan-kap"
    },
    {
      "id": "w2m1-080",
      "number": 80,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Radius of Curvature at Vertex",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the radius of curvature $\\rho$ of the parabola $y = 4x - x^2$ at its vertex.",
      "choices": [
        "$2$",
        "$4$",
        "$0.5$",
        "$0.25$"
      ],
      "answerIndex": 2,
      "solution": "At the vertex, $y' = 4 - 2x = 0 \\implies x = 2$. Since $y'' = -2$ and $y' = 0$, $\\kappa = |y''| = 2$, so the radius of curvature is $\\rho = \\frac{1}{\\kappa} = \\frac{1}{2} = 0.5$. ChoiceA is $\\kappa = 2$ (not $\\rho$); ChoicesB and D use $4$ or $1/4$.",
      "calculatorTip": "At a vertex ($y'=0$), $\\rho = 1/|y''| = 1/|-2| = 0.5$.",
      "trap": "Giving curvature $\\kappa = 2$ instead of radius of curvature $\\rho = 1/\\kappa = 0.5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Radius of Curvature",
        "Parabola",
        "Vertex"
      ],
      "variantGroupId": "w2m1-vg-tan-rho"
    },
    {
      "id": "w2m1-081",
      "number": 81,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Angle of Intersection of Two Curves",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the acute angle of intersection (in degrees) between the parabolas $y = x^2$ and $y = 2 - x^2$ at $(1, 1)$.",
      "choices": [
        "$36.87^\\circ$",
        "$45.00^\\circ$",
        "$53.13^\\circ$",
        "$63.43^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "Find both slopes at $x = 1$: $m_1 = 2x = 2$ and $m_2 = -2x = -2$. Then $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right| = \\left|\\frac{-2 - 2}{1 + (2)(-2)}\\right| = \\left|\\frac{-4}{-3}\\right| = \\frac{4}{3}$, so $\\theta = \\arctan(4/3) \\approx 53.13^\\circ$. Choice A is the complement $90^\\circ - 53.13^\\circ$; Choice D is $\\arctan(2)$.",
      "calculatorTip": "In DEG mode, `atan(4/3) = 53.1301°`.",
      "trap": "Taking $\\arctan(3/4) = 36.87^\\circ$ or forgetting the denominator $1 + m_1 m_2$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Angle of Intersection",
        "Tangents",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-tan-angle"
    },
    {
      "id": "w2m1-082",
      "number": 82,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Reversed Unknown Tangent Condition",
      "sourceTag": "Wave 2 Calc 1 — Reversed Unknown",
      "prompt": "Find the constant $k$ so that the line $y = 6x - 5$ is tangent to the parabola $y = x^2 + k$.",
      "choices": [
        "$k = 3$",
        "$k = -4$",
        "$k = 5$",
        "$k = 4$"
      ],
      "answerIndex": 3,
      "solution": "At the point of tangency, both the slopes and the $y$-values must match. Matching slopes: $2x = 6 \\implies x = 3$. On the line, $y = 6(3) - 5 = 13$. On the parabola, $13 = 3^2 + k \\implies k = 4$. ChoiceA gives the $x$-coordinate $3$; ChoiceC uses the $y$-intercept $-5$; ChoiceB flips the sign.",
      "calculatorTip": "Double-check discriminant of $x^2 - 6x + (k+5) = 0$: $36 - 4(4+5) = 0$ (one repeated root!).",
      "trap": "Equating $x^2 + k = 6x - 5$ without first matching the slope $2x = 6$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Tangents",
        "Reversed Unknown",
        "Parabola"
      ],
      "variantGroupId": "w2m1-vg-tan-revk"
    },
    {
      "id": "w2m1-083",
      "number": 83,
      "subtopic": "Tangents, Normals & Curvature",
      "category": "Computation",
      "twistType": "Length of Subnormal",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the length of the **subnormal** to the curve $y = x^2$ at the point $(2, 4)$.",
      "choices": [
        "$16$",
        "$4$",
        "$8$",
        "$1$"
      ],
      "answerIndex": 0,
      "solution": "At $(2, 4)$, $y_0 = 4$ and $y' = 2x = 4$. The length of the subnormal is $|y_0 \\, y'| = |4 \\cdot 4| = 16$. ChoiceD is the subtangent $|y_0 / y'| = 4/4 = 1$; ChoiceB is $y_0 = 4$; ChoiceC is $2y_0$.",
      "calculatorTip": "Subnormal $= |y_0 y'|$ (product); Subtangent $= |y_0 / y'|$ (quotient).",
      "trap": "Computing the subtangent $|y_0 / y'| = 1$ instead of the subnormal $|y_0 y'| = 16$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Tangents, Normals & Curvature"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Subnormal",
        "Tangents",
        "Normals"
      ],
      "variantGroupId": "w2m1-vg-tan-subn"
    },
    {
      "id": "w2m1-084",
      "number": 84,
      "subtopic": "Optimization",
      "category": "Concept/Twist",
      "twistType": "Open-Top vs Closed Cylinder Ratio",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A cylindrical tank of fixed volume $V$ is designed to minimize total surface area. How does the optimal height-to-radius ratio $h/r$ change if the top lid is **removed** (open-top tank)?",
      "choices": [
        "It doubles from $h/r = 1$ to $h/r = 2$.",
        "It halves from $h/r = 2$ to $h/r = 1$.",
        "It stays $h/r = 2$ because volume $V$ is unchanged.",
        "It becomes $h/r = \\pi$."
      ],
      "answerIndex": 1,
      "solution": "For a **closed** cylinder ($S = 2\\pi r^2 + 2\\pi rh$), minimum surface area occurs when $h = 2r$ ($h/r = 2$). Removing the top lid gives $S = \\pi r^2 + 2\\pi rh$, whose minimum occurs when $h = r$ ($h/r = 1$)—cutting the optimal height-to-radius ratio in half.",
      "calculatorTip": "Closed tank: $h = D = 2r$. Open-top tank: $h = r$.",
      "trap": "Using the closed-tank ratio $h = 2r$ on an open-top tank problem (or vice versa).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Cylinder",
        "Design Ratio"
      ],
      "variantGroupId": "w2m1-vg-opt-cylratio"
    },
    {
      "id": "w2m1-085",
      "number": 85,
      "subtopic": "Optimization",
      "category": "Concept/Twist",
      "twistType": "Boat Speed Frame of Reference Trap",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A boat's hourly fuel cost is proportional to $v^3$, where $v$ is its speed in still water. Moving directly upstream against a river current $c$, the most economical still-water speed is $v = 1.5c$. What is the boat's resulting **ground speed** (relative to the shore)?",
      "choices": [
        "$0.5c$",
        "$1.5c$",
        "$2.5c$",
        "$c$"
      ],
      "answerIndex": 0,
      "solution": "The boat's speed relative to the water is $v = 1.5c$ upstream, while the water flows downstream at $c$. Thus the net ground speed upstream relative to the shore is $v - c = 1.5c - c = 0.5c$. ChoiceB is the still-water speed; ChoiceC adds the current (downstream).",
      "calculatorTip": "Read carefully: 'still-water speed' $= 1.5c$; 'ground/shore speed' $= 1.5c - c = 0.5c$.",
      "trap": "Reporting still-water speed $1.5c$ when the question asks for ground speed relative to the bank.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Boat Speed",
        "Reference Frame"
      ],
      "variantGroupId": "w2m1-vg-opt-boatref"
    },
    {
      "id": "w2m1-086",
      "number": 86,
      "subtopic": "Optimization",
      "category": "Concept/Twist",
      "twistType": "Second-Derivative Verification in Optimization",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "A student wants to minimize the cost $C(x) = 4x + \\frac{100}{x}$ for $x > 0$ and finds the critical number $x = 5$. Which check proves $x = 5$ is a **minimum** rather than a maximum?",
      "choices": [
        "$C(5) = 40 > 0$",
        "$C''(5) = \\frac{200}{5^3} > 0$ (concave up)",
        "$C'(5) = 0$",
        "$C''(5) < 0$"
      ],
      "answerIndex": 1,
      "solution": "A positive second derivative $C''(5) > 0$ means the cost curve is concave up (valley-shaped) at $x = 5$, confirming a local (and here global, for $x > 0$) minimum. Choice A only checks that cost is positive; Choice C only shows it's a critical point; Choice D would prove a maximum.",
      "calculatorTip": "Concave up ($C'' > 0$) = smile = minimum; concave down ($C'' < 0$) = frown = maximum.",
      "trap": "Assuming $C(5) > 0$ or $C'(5) = 0$ alone proves a minimum without checking $C''(5) > 0$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Second Derivative Test",
        "Verification"
      ],
      "variantGroupId": "w2m1-vg-opt-verify"
    },
    {
      "id": "w2m1-087",
      "number": 87,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Open-Top Cylindrical Tank",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "An **open-top** cylindrical tank must hold a fixed volume of $27\\pi\\text{ m}^3$. Find the minimum possible total surface area (in $\\text{m}^2$).",
      "choices": [
        "$18\\pi$",
        "$54\\pi$",
        "$27\\pi$",
        "$36\\pi$"
      ],
      "answerIndex": 2,
      "solution": "For an open-top cylinder of minimum surface area, $h = r$. From $V = \\pi r^2 h = \\pi r^3 = 27\\pi$, we get $r = 3\\text{ m}$ and $h = 3\\text{ m}$. Total surface area is $S = \\pi r^2 + 2\\pi r h = \\pi(9) + 2\\pi(3)(3) = 27\\pi\\text{ m}^2$. ChoiceB uses $2\\pi r^2$ (closed tank); ChoiceA omits the bottom circle.",
      "calculatorTip": "For open-top minimum, $S_{\\min} = 3\\pi r^2$ where $r = (V/\\pi)^{1/3}$.",
      "trap": "Using $h = 2r$ (closed cylinder formula) or adding a top lid $\\pi r^2$ when computing $S$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Cylinder",
        "Surface Area"
      ],
      "variantGroupId": "w2m1-vg-opt-open"
    },
    {
      "id": "w2m1-088",
      "number": 88,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Closed Cylindrical Tank",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "A **closed** cylindrical tank has a fixed volume of $54\\pi\\text{ m}^3$. What radius $r$ minimizes its total surface area?",
      "choices": [
        "$2\\text{ m}$",
        "$6\\text{ m}$",
        "$3.78\\text{ m}$",
        "$3\\text{ m}$"
      ],
      "answerIndex": 3,
      "solution": "For a closed cylinder of minimum surface area, $h = 2r$. Thus $V = \\pi r^2(2r) = 2\\pi r^3 = 54\\pi \\implies r^3 = 27 \\implies r = 3\\text{ m}$ (and $h = 6\\text{ m}$). ChoiceC is $54^{1/3} \\approx 3.78\\text{ m}$ (the open-top answer $h=r$); ChoiceB is the height $h = 6\\text{ m}$.",
      "calculatorTip": "Closed cylinder: $r = (V/(2\\pi))^{1/3} = (54\\pi / (2\\pi))^{1/3} = 3$.",
      "trap": "Forgetting the factor $2$ in $2\\pi r^3 = V$ (giving $54^{1/3} = 3.78$) or reporting $h = 6$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Cylinder",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-opt-closed"
    },
    {
      "id": "w2m1-089",
      "number": 89,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Inscribed Rectangle Under Parabola",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the maximum area of a rectangle inscribed between the $x$-axis and the parabola $y = 27 - x^2$.",
      "choices": [
        "$54$",
        "$108$",
        "$81$",
        "$162$"
      ],
      "answerIndex": 1,
      "solution": "By symmetry, the rectangle has width $2x$ and height $y = 27 - x^2$, so $A(x) = 2x(27 - x^2) = 54x - 2x^3$. Setting $A'(x) = 54 - 6x^2 = 0$ gives $x = 3$ ($A''(3) = -36 < 0$). Thus $A_{\\max} = 2(3)(27 - 9) = 6(18) = 108$. Choice A uses width $x$ instead of $2x$; Choice C plugs $x=3$ into $27x$.",
      "calculatorTip": "Full width across the $y$-axis is $2x$, not $x$!",
      "trap": "Using width $x$ instead of $2x$, which cuts the true maximum area in half ($54$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Parabola",
        "Area"
      ],
      "variantGroupId": "w2m1-vg-opt-rect"
    },
    {
      "id": "w2m1-090",
      "number": 90,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Strongest Rectangular Beam from Log",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "The strength of a rectangular beam is proportional to $bh^2$ (width $b$, depth $h$). Find the depth $h$ of the strongest rectangular beam that can be cut from a circular log of diameter $30\\text{ cm}$.",
      "choices": [
        "$24.49\\text{ cm}$",
        "$21.21\\text{ cm}$",
        "$17.32\\text{ cm}$",
        "$25.98\\text{ cm}$"
      ],
      "answerIndex": 0,
      "solution": "Since $b^2 + h^2 = 30^2 = 900$, maximize $S = b(900 - b^2) = 900b - b^3$. Setting $S'(b) = 900 - 3b^2 = 0$ gives $b = \\sqrt{300} = 17.32\\text{ cm}$ and $h = \\sqrt{900 - 300} = \\sqrt{600} = 24.49\\text{ cm}$ (ratio $h = \\sqrt{2}\\,b$). ChoiceC is the width $b$; ChoiceB is a square ($D/\\sqrt{2}$); ChoiceD is the stiffest beam ($bh^3 \\implies h = \\frac{\\sqrt{3}}{2}D$).",
      "calculatorTip": "Strongest ($bh^2$): $h = D\\sqrt{2/3}$. Stiffest ($bh^3$): $h = D\\sqrt{3/4}$.",
      "trap": "Reporting width $b = 17.32\\text{ cm}$ instead of depth $h = 24.49\\text{ cm}$, or using the stiffest-beam formula.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Beam Strength",
        "Engineering"
      ],
      "variantGroupId": "w2m1-vg-opt-beam"
    },
    {
      "id": "w2m1-091",
      "number": 91,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Cylinder Inscribed in a Cone",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the maximum volume of a right circular cylinder inscribed in a cone of base radius $R = 6\\text{ m}$ and height $H = 12\\text{ m}$.",
      "choices": [
        "$48\\pi\\text{ m}^3$",
        "$144\\pi\\text{ m}^3$",
        "$72\\pi\\text{ m}^3$",
        "$64\\pi\\text{ m}^3$"
      ],
      "answerIndex": 3,
      "solution": "By similar triangles, $\\frac{H - h}{r} = \\frac{H}{R} \\implies h = 12 - 2r$, so $V = \\pi r^2(12 - 2r) = \\pi(12r^2 - 2r^3)$. Setting $V'(r) = \\pi(24r - 6r^2) = 0$ gives $r = 4\\text{ m}$ ($\\frac{2}{3}R$) and $h = 4\\text{ m}$ ($\\frac{1}{3}H$). Thus $V_{\\max} = \\pi(4^2)(4) = 64\\pi\\text{ m}^3$ (which equals $\\frac{4}{9}V_{\\text{cone}}$). ChoiceB is $V_{\\text{cone}}$; ChoicesA and C swap the $2/3$ and $1/3$ ratios.",
      "calculatorTip": "Shortcut: $V_{\\max\\text{ cyl}} = \\frac{4}{9} V_{\\text{cone}} = \\frac{4}{9}\\left(\\frac{1}{3}\\pi(36)(12)\\right) = 64\\pi$.",
      "trap": "Using $r = R/2$ and $h = H/2$ (which gives $54\\pi$, not optimal) or $V_{\\text{cone}} = 144\\pi$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Cone",
        "Volume"
      ],
      "variantGroupId": "w2m1-vg-opt-cone"
    },
    {
      "id": "w2m1-092",
      "number": 92,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Three-Sided Fence Optimization",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "A farmer has $120\\text{ m}$ of fencing to enclose a rectangular pasture bordering a straight river (no fence is needed along the river). What is the maximum enclosed area?",
      "choices": [
        "$900\\text{ m}^2$",
        "$1200\\text{ m}^2$",
        "$1800\\text{ m}^2$",
        "$3600\\text{ m}^2$"
      ],
      "answerIndex": 2,
      "solution": "With two widths $W$ and one length $L = 120 - 2W$, the area is $A(W) = W(120 - 2W) = 120W - 2W^2$. Setting $A'(W) = 120 - 4W = 0$ gives $W = 30\\text{ m}$ and $L = 60\\text{ m}$, so $A_{\\max} = 30 \\times 60 = 1800\\text{ m}^2$. Choice A uses a 4-sided square ($30 \\times 30 = 900$).",
      "calculatorTip": "Three-sided max rectangle always has $L = 2W$ (half the fence on the long side, half split on the two ends).",
      "trap": "Assuming a square ($30 \\times 30 = 900\\text{ m}^2$) without accounting for the missing fourth side.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Area",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-opt-fence"
    },
    {
      "id": "w2m1-093",
      "number": 93,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Economical Upstream Boat Speed",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "A river flows at $c = 6\\text{ km/h}$, and a boat's hourly fuel cost is proportional to $v^3$, where $v$ is its still-water speed. What still-water speed $v$ minimizes total fuel cost for an upstream trip?",
      "choices": [
        "$3\\text{ km/h}$",
        "$8\\text{ km/h}$",
        "$9\\text{ km/h}$",
        "$12\\text{ km/h}$"
      ],
      "answerIndex": 2,
      "solution": "Total trip cost is $C(v) = k D \\frac{v^3}{v - c}$. Setting $C'(v) = 0$ gives $3v^2(v - c) - v^3 = 0 \\implies 2v = 3c \\implies v = 1.5c = 1.5(6) = 9\\text{ km/h}$. Choice A is the ground speed $v - c = 3\\text{ km/h}$; Choice B uses $4/3 c$; Choice D doubles $c$.",
      "calculatorTip": "Shortcut for cost $\\propto v^n$: $v_{\\text{opt}} = \\frac{n}{n-1}c$. For $n=3$, $v = 1.5c$.",
      "trap": "Reporting the net ground speed ($9 - 6 = 3\\text{ km/h}$) instead of the still-water speed ($9\\text{ km/h}$).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Boat Speed",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-opt-boat"
    },
    {
      "id": "w2m1-094",
      "number": 94,
      "subtopic": "Optimization",
      "category": "Computation",
      "twistType": "Closest Point on a Curve",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Find the $x$-coordinate of the point on the curve $y = \\sqrt{x}$ that is closest to $(4, 0)$.",
      "choices": [
        "$2.5$",
        "$4.0$",
        "$3.0$",
        "$3.5$"
      ],
      "answerIndex": 3,
      "solution": "Minimize squared distance $S(x) = (x - 4)^2 + (\\sqrt{x} - 0)^2 = x^2 - 8x + 16 + x = x^2 - 7x + 16$. Setting $S'(x) = 2x - 7 = 0$ gives $x = 3.5$ ($S''(3.5) = 2 > 0$). ChoiceB drops the $+x$ from $y^2$; ChoicesC and D miscompute the derivative.",
      "calculatorTip": "Always minimize $D^2$ instead of $D$—it eliminates the square root and shares the exact same minimum!",
      "trap": "Guessing $x = 4$ (directly above $(4,0)$) instead of tilting slightly left to $x = 3.5$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Optimization"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Optimization",
        "Distance",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-opt-dist"
    },
    {
      "id": "w2m1-095",
      "number": 95,
      "subtopic": "Related Rates",
      "category": "Concept/Twist",
      "twistType": "Early Substitution Trap in Related Rates",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "In a sliding-ladder problem ($x^2 + y^2 = 10^2$), a student plugs in $x = 6$ before differentiating with respect to $t$, getting $36 + y^2 = 100 \\implies 2y\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = 0$. What caused this absurd result?",
      "choices": [
        "It freezes a changing variable into a constant ($dx/dt = 0$).",
        "The Pythagorean theorem does not hold while the ladder is moving.",
        "The derivative of $10^2$ should be $20$, not $0$.",
        "$dy/dt$ really is $0$ at $x = 6$."
      ],
      "answerIndex": 0,
      "solution": "The Golden Rule of Related Rates: **differentiate with respect to $t$ FIRST**, and only substitute the snapshot values ($x = 6, y = 8$) AFTER differentiating. Plugging $x = 6$ in early freezes $x$ into a constant ($dx/dt = 0$).",
      "calculatorTip": "Write the equation with variables, take $d/dt$ of both sides, THEN plug in the snapshot numbers.",
      "trap": "Substituting instant numerical values into the geometry equation before taking $\\frac{d}{dt}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Methodology",
        "Trap"
      ],
      "variantGroupId": "w2m1-vg-rr-early"
    },
    {
      "id": "w2m1-096",
      "number": 96,
      "subtopic": "Related Rates",
      "category": "Concept/Twist",
      "twistType": "Sign Convention for Shrinking Quantities",
      "sourceTag": "Wave 2 Calc 1 — Concept & Interpretation",
      "prompt": "Water drains out of a tank at $5\\text{ L/s}$, while the height $h$ drops. How must $\\frac{dV}{dt}$ be entered into the related-rates equation?",
      "choices": [
        "As $+5\\text{ L/s}$, and the sign of $\\frac{dh}{dt}$ is chosen later.",
        "As $-5\\text{ L/s}$ because volume $V$ is decreasing over time.",
        "As $0\\text{ L/s}$ if the tank is conical.",
        "As $+5\\text{ L/s}$ because rates of flow are always positive."
      ],
      "answerIndex": 1,
      "solution": "A decreasing quantity has a **negative** time derivative. Entering $\\frac{dV}{dt} = -5\\text{ L/s}$ keeps the calculus consistent so that $\\frac{dh}{dt}$ naturally comes out negative (height decreasing).",
      "calculatorTip": "Words like 'drains', 'leaks', 'shrinks', or 'slides down' mean a NEGATIVE rate.",
      "trap": "Entering a draining rate as positive, which reverses the sign of the unknown rate.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Sign Convention",
        "Interpretation"
      ],
      "variantGroupId": "w2m1-vg-rr-sign"
    },
    {
      "id": "w2m1-097",
      "number": 97,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Conical Sand Pile",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Sand pours onto a conical pile at $16\\pi\\text{ cm}^3/\\text{s}$ such that the base radius is always twice the height ($r = 2h$). How fast is the height rising when $h = 2\\text{ cm}$?",
      "choices": [
        "$1.0\\text{ cm/s}$",
        "$0.5\\text{ cm/s}$",
        "$2.0\\text{ cm/s}$",
        "$4.0\\text{ cm/s}$"
      ],
      "answerIndex": 0,
      "solution": "Substitute $r = 2h$ BEFORE differentiating: $V = \\frac{1}{3}\\pi(2h)^2 h = \\frac{4}{3}\\pi h^3$. Differentiate w.r.t. $t$: $\\frac{dV}{dt} = 4\\pi h^2 \\frac{dh}{dt}$. At $h = 2$ and $\\frac{dV}{dt} = 16\\pi$: $16\\pi = 4\\pi(4)\\frac{dh}{dt} \\implies \\frac{dh}{dt} = 1.0\\text{ cm/s}$. ChoiceB uses $r = 2h$ with $1/3$ missing; ChoiceC forgets to square $2$ in $(2h)^2$; ChoiceD uses $r = h$.",
      "calculatorTip": "Eliminate $r$ using $r = 2h$ BEFORE taking $d/dt$!",
      "trap": "Forgetting to square the $2$ in $(2h)^2 = 4h^2$, which doubles the answer to $2.0\\text{ cm/s}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Cone",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-rr-sand"
    },
    {
      "id": "w2m1-098",
      "number": 98,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Sliding Ladder",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "A $13\\text{ m}$ ladder leans against a vertical wall. The bottom slides away from the wall at $2.4\\text{ m/s}$. How fast is the top of the ladder sliding down the wall when the bottom is $5\\text{ m}$ from the wall?",
      "choices": [
        "$2.4\\text{ m/s}$ downward",
        "$1.0\\text{ m/s}$ downward",
        "$5.76\\text{ m/s}$ downward",
        "$0.42\\text{ m/s}$ downward"
      ],
      "answerIndex": 1,
      "solution": "From $x^2 + y^2 = 13^2 = 169$, when $x = 5$, $y = \\sqrt{169 - 25} = 12\\text{ m}$. Differentiate w.r.t. $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\implies 5(2.4) + 12\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -1.0\\text{ m/s}$ ($1.0\\text{ m/s}$ downward). ChoiceA assumes both ends move at the same speed; ChoiceC uses $y = 5, x = 12$.",
      "calculatorTip": "5-12-13 right triangle! $x\\,dx/dt + y\\,dy/dt = 0$.",
      "trap": "Swapping $x$ and $y$ ($12(2.4)/5 = 5.76$) or assuming $dy/dt = -dx/dt$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Pythagorean",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-rr-ladder"
    },
    {
      "id": "w2m1-099",
      "number": 99,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Sphere Volume to Surface Area Rate",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Air is pumped into a spherical balloon at $40\\text{ cm}^3/\\text{s}$. How fast is its surface area increasing when the radius is $r = 5\\text{ cm}$?",
      "choices": [
        "$8\\text{ cm}^2/\\text{s}$",
        "$20\\text{ cm}^2/\\text{s}$",
        "$16\\text{ cm}^2/\\text{s}$",
        "$32\\text{ cm}^2/\\text{s}$"
      ],
      "answerIndex": 2,
      "solution": "Since $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$ and $\\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt}$, dividing gives $\\frac{dS}{dt} = \\frac{2}{r}\\frac{dV}{dt}$. At $r = 5\\text{ cm}$, $\\frac{dS}{dt} = \\frac{2}{5}(40) = 16\\text{ cm}^2/\\text{s}$. ChoiceA forgets the $2$ in $8\\pi r$; ChoiceB uses $r=4$; ChoiceD doubles the result.",
      "calculatorTip": "Sphere shortcut: $\\frac{dS}{dt} = \\frac{2}{r}\\frac{dV}{dt}$ (no $\\pi$ needed!).",
      "trap": "Using $4\\pi r$ instead of $8\\pi r$ for $\\frac{dS}{dr}$, which cuts the answer in half to $8$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Sphere",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-rr-sphere"
    },
    {
      "id": "w2m1-100",
      "number": 100,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Moving Shadow Tip Speed",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "A $1.5\\text{ m}$ tall person walks away from a $6\\text{ m}$ lamppost at $1.2\\text{ m/s}$. How fast is the **tip** of the person's shadow moving along the ground?",
      "choices": [
        "$0.4\\text{ m/s}$",
        "$1.2\\text{ m/s}$",
        "$4.8\\text{ m/s}$",
        "$1.6\\text{ m/s}$"
      ],
      "answerIndex": 3,
      "solution": "By similar triangles, $\\frac{6}{x + s} = \\frac{1.5}{s} \\implies 4s = x + s \\implies s = \\frac{1}{3}x$. Thus the shadow length grows at $\\frac{ds}{dt} = \\frac{1}{3}(1.2) = 0.4\\text{ m/s}$. The **tip** of the shadow is at distance $x + s$, so its speed is $\\frac{dx}{dt} + \\frac{ds}{dt} = 1.2 + 0.4 = 1.6\\text{ m/s}$. ChoiceA is $\\frac{ds}{dt}$ (shadow growth rate, not tip speed); ChoiceB is walking speed.",
      "calculatorTip": "Tip speed $= \\frac{H}{H - h}\\frac{dx}{dt} = \\frac{6}{4.5}(1.2) = 1.6\\text{ m/s}$.",
      "trap": "Reporting $ds/dt = 0.4\\text{ m/s}$ (shadow length rate) instead of $d(x+s)/dt = 1.6\\text{ m/s}$ (tip speed).",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Shadow",
        "Similar Triangles"
      ],
      "variantGroupId": "w2m1-vg-rr-shadow"
    },
    {
      "id": "w2m1-101",
      "number": 101,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Orthogonal Motion Separation Rate",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Car A travels north at $60\\text{ km/h}$ and Car B travels east at $80\\text{ km/h}$, both starting from the same intersection at the same time. How fast is the straight-line distance between them increasing after $2\\text{ hours}$?",
      "choices": [
        "$70\\text{ km/h}$",
        "$140\\text{ km/h}$",
        "$100\\text{ km/h}$",
        "$200\\text{ km/h}$"
      ],
      "answerIndex": 2,
      "solution": "Since $D^2 = x^2 + y^2$, at $t = 2\\text{ h}$ we have $x = 160\\text{ km}$, $y = 120\\text{ km}$, and $D = \\sqrt{160^2 + 120^2} = 200\\text{ km}$. Differentiating gives $D\\frac{dD}{dt} = x\\frac{dx}{dt} + y\\frac{dy}{dt} \\implies 200\\frac{dD}{dt} = 160(80) + 120(60) = 20{,}000 \\implies \\frac{dD}{dt} = 100\\text{ km/h}$. ChoiceA averages the speeds; ChoiceB adds them.",
      "calculatorTip": "Since both start at $(0,0)$ with constant speeds, $\\frac{dD}{dt} = \\sqrt{60^2 + 80^2} = 100\\text{ km/h}$ at all $t > 0$!",
      "trap": "Adding the speeds ($60 + 80 = 140$) or averaging them ($70$) instead of using $\\sqrt{60^2 + 80^2}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Pythagorean",
        "Motion"
      ],
      "variantGroupId": "w2m1-vg-rr-cars"
    },
    {
      "id": "w2m1-102",
      "number": 102,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Angle of Elevation Rate",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "A balloon rises vertically at $15\\text{ m/s}$ from a point $100\\text{ m}$ away from a ground observer. How fast is the angle of elevation $\\theta$ changing (in $\\text{rad/s}$) when the balloon is $100\\text{ m}$ high?",
      "choices": [
        "$0.075\\text{ rad/s}$",
        "$0.150\\text{ rad/s}$",
        "$0.300\\text{ rad/s}$",
        "$0.0375\\text{ rad/s}$"
      ],
      "answerIndex": 0,
      "solution": "Relate $\\theta$ and $y$: $\\tan\\theta = \\frac{y}{100}$. Differentiate w.r.t. $t$: $\\sec^2\\theta\\frac{d\\theta}{dt} = \\frac{1}{100}\\frac{dy}{dt}$. When $y = 100\\text{ m}$, $\\theta = \\frac{\\pi}{4}$ so $\\sec^2\\theta = 2$. Thus $2\\frac{d\\theta}{dt} = \\frac{15}{100} = 0.15 \\implies \\frac{d\\theta}{dt} = 0.075\\text{ rad/s}$. Choice B forgets $\\sec^2\\theta = 2$; Choice C multiplies by $2$ instead of dividing.",
      "calculatorTip": "Always convert $\\sec^2\\theta = 1 + (y/x)^2 = 1 + 1^2 = 2$ using the right triangle!",
      "trap": "Forgetting $\\sec^2(\\pi/4) = 2$ (using $1$ instead), which gives $0.150\\text{ rad/s}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Trigonometry",
        "Angle Rate"
      ],
      "variantGroupId": "w2m1-vg-rr-angle"
    },
    {
      "id": "w2m1-103",
      "number": 103,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Boyle's Law Gas Compression",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "An ideal gas at constant temperature obeys $PV = C$. At an instant when $P = 100\\text{ kPa}$ and $V = 4\\text{ L}$, the volume is decreasing at $0.2\\text{ L/s}$. At what rate is the pressure $P$ changing?",
      "choices": [
        "$-5\\text{ kPa/s}$",
        "$+5\\text{ kPa/s}$",
        "$+20\\text{ kPa/s}$",
        "$+0.8\\text{ kPa/s}$"
      ],
      "answerIndex": 1,
      "solution": "Differentiate $PV = C$ using the Product Rule: $P\\frac{dV}{dt} + V\\frac{dP}{dt} = 0$. Since volume is decreasing, $\\frac{dV}{dt} = -0.2\\text{ L/s}$. Plugging in gives $100(-0.2) + 4\\frac{dP}{dt} = 0 \\implies 4\\frac{dP}{dt} = 20 \\implies \\frac{dP}{dt} = +5\\text{ kPa/s}$. Choice A misses the minus sign on $dV/dt$; Choice C forgets to divide by $V = 4$.",
      "calculatorTip": "Compressing a gas ($dV/dt < 0$) forces pressure UP ($dP/dt > 0$).",
      "trap": "Entering $dV/dt = +0.2$ instead of $-0.2$, which gives $-5\\text{ kPa/s}$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Product Rule",
        "Thermodynamics"
      ],
      "variantGroupId": "w2m1-vg-rr-boyle"
    },
    {
      "id": "w2m1-104",
      "number": 104,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Inverted Conical Tank Draining",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "Water leaks out of an inverted conical tank (top radius $3\\text{ m}$, height $9\\text{ m}$) at $4\\pi\\text{ m}^3/\\text{min}$. How fast is the water level dropping when the water is $6\\text{ m}$ deep?",
      "choices": [
        "$0.5\\text{ m/min}$",
        "$2.0\\text{ m/min}$",
        "$1.5\\text{ m/min}$",
        "$1.0\\text{ m/min}$"
      ],
      "answerIndex": 3,
      "solution": "By similar triangles, $\\frac{r}{h} = \\frac{3}{9} = \\frac{1}{3} \\implies r = \\frac{h}{3}$. Then $V = \\frac{1}{3}\\pi\\left(\\frac{h}{3}\\right)^2 h = \\frac{\\pi}{27}h^3$, so $\\frac{dV}{dt} = \\frac{\\pi}{9}h^2\\frac{dh}{dt}$. Plugging $h = 6\\text{ m}$ and $\\frac{dV}{dt} = -4\\pi$: $-4\\pi = \\frac{\\pi}{9}(36)\\frac{dh}{dt} = 4\\pi\\frac{dh}{dt} \\implies \\frac{dh}{dt} = -1.0\\text{ m/min}$ ($1.0\\text{ m/min}$ dropping). ChoiceA uses $h=9$; ChoiceB uses $r = 3$ constant.",
      "calculatorTip": "At depth $h$, water surface radius is $r = h/3 = 2\\text{ m}$, and $\\frac{dV}{dt} = \\pi r^2 \\frac{dh}{dt} = 4\\pi \\frac{dh}{dt}$.",
      "trap": "Using the tank's full radius $R = 3$ as a constant instead of $r = h/3$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Conical Tank",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-rr-tank"
    },
    {
      "id": "w2m1-105",
      "number": 105,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Circumference Rate to Area Rate",
      "sourceTag": "Wave 2 Calc 1 — Computation",
      "prompt": "The circumference of a circle is increasing at $4\\pi\\text{ cm/s}$. How fast is its area increasing when the radius is $r = 5\\text{ cm}$?",
      "choices": [
        "$10\\pi\\text{ cm}^2/\\text{s}$",
        "$25\\pi\\text{ cm}^2/\\text{s}$",
        "$40\\pi\\text{ cm}^2/\\text{s}$",
        "$20\\pi\\text{ cm}^2/\\text{s}$"
      ],
      "answerIndex": 3,
      "solution": "From $C = 2\\pi r$, $\\frac{dC}{dt} = 2\\pi\\frac{dr}{dt} = 4\\pi \\implies \\frac{dr}{dt} = 2\\text{ cm/s}$. Then $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt} = 2\\pi(5)(2) = 20\\pi\\text{ cm}^2/\\text{s}$. ChoiceA forgets $\\frac{dr}{dt} = 2$ (uses $dr/dt = 1$); ChoiceC uses $\\frac{dr}{dt} = 4$; ChoiceB uses $\\pi r^2$.",
      "calculatorTip": "Relate $A = \\frac{C^2}{4\\pi}$ or find $dr/dt = (dC/dt)/(2\\pi)$ first.",
      "trap": "Plugging $4\\pi$ directly as $dr/dt$ instead of $dC/dt$, which doubles the answer to $40\\pi$.",
      "path": [
        "Mathematics",
        "Differential & Integral Calculus",
        "Differential Calculus",
        "Related Rates"
      ],
      "prcTopic": "E. Calculus 1 (Differential Calculus)",
      "secondaryTags": [
        "Related Rates",
        "Circle",
        "Computation"
      ],
      "variantGroupId": "w2m1-vg-rr-circle"
    }
  ]
});
