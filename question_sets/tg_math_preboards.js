window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "tg_math_preboards",
  "title": "Telegram Math Preboards 2–5 & Math Terms (Verified)",
  "shortTitle": "Telegram Math Preboards & Terms",
  "subject": "Mathematics",
  "weekTag": "Telegram Math Preboards",
  "recommendedMinutes": 110,
  "description": "72 Python-verified Mathematics board-exam items curated from Telegram Math Preboards 2–5, MATH-TERMS.docx, MATH-OBJECTIVES, MATH-RELATED-TERMS, and iconic REE Math Looksfam problems, with every calculation asserted in Python and source-PDF typos/errata flagged explicitly.",
  "codes": {
    "Telegram Preboards & High-Yield Terms": "TG Preboard"
  },
  "questions": [
    {
      "id": "tgmp-001",
      "number": 1,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "U-Substitution Factor of 1/2",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q3",
      "prompt": "Evaluate the indefinite integral $$\\int x e^{x^2}\\,dx$$",
      "choices": [
        "$e^{x^2} + C$",
        "$\\frac{1}{2}e^{x^2} + C$",
        "$2e^{x^2} + C$",
        "$x e^{x^2} + C$"
      ],
      "answerIndex": 1,
      "solution": "Let $u = x^2$, so the derivative is $du = 2x\\,dx$, which means $x\\,dx = \\frac{1}{2}\\,du$. Substituting this turns the integral into $$\\frac{1}{2}\\int e^u\\,du = \\frac{1}{2}e^u + C = \\frac{1}{2}e^{x^2} + C$$ Quick check: differentiating $\\frac{1}{2}e^{x^2}$ brings down $2x$, and $\\frac{1}{2} \\cdot 2x = x$, matching the original integrand.",
      "calculatorTip": "Always differentiate your candidate answer in your head: $\\frac{d}{dx}\\!\\left(\\frac{1}{2}e^{x^2}\\right) = \\frac{1}{2}(2x)e^{x^2} = x e^{x^2}$.",
      "trap": "Choice A forgets the $\\frac{1}{2}$ compensating factor from $du = 2x\\,dx$, while Choice C multiplies by $2$ instead of dividing by $2$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-002",
      "number": 2,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Empirical 68-95-99.7 Rule",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q6",
      "prompt": "A normal random variable $X$ has mean $\\mu = 50$ and standard deviation $\\sigma = 5$. What is the probability $P(45 < X < 55)$?",
      "choices": [
        "$0.9545$",
        "$0.8413$",
        "$0.5875$",
        "$0.6827$"
      ],
      "answerIndex": 3,
      "solution": "Convert both endpoints into standard $z$-scores using $z = \\frac{X - \\mu}{\\sigma}$: $z_1 = \\frac{45 - 50}{5} = -1$ and $z_2 = \\frac{55 - 50}{5} = +1$. By the normal bell-curve empirical rule, the probability within $\\pm 1$ standard deviation of the mean is $P(-1 < Z < 1) \\approx \\mathbf{0.6827}$ (about $68.27\\%$).",
      "calculatorTip": "Lock in the 3 bell-curve bands: $\\pm 1\\sigma \\approx 68.27\\%$, $\\pm 2\\sigma \\approx 95.45\\%$, $\\pm 3\\sigma \\approx 99.73\\%$.",
      "trap": "Choice A ($0.9545$) is for $\\pm 2\\sigma$ ($40$ to $60$), and Choice B ($0.8413$) is the one-sided area $P(X < 55)$. Note: the source PDF prints $0.6826$ from 4-place $z$-table rounding; exact value is $0.682689 \\approx 0.6827$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-003",
      "number": 3,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Arctan Trig Substitution",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q10",
      "prompt": "Evaluate the definite integral $$\\int_0^{\\pi/2} \\frac{\\sin x}{1 + \\cos^2 x}\\,dx$$",
      "choices": [
        "$\\frac{\\pi}{4}$",
        "$1$",
        "$\\frac{1}{2}\\ln 2$",
        "$\\ln 2$"
      ],
      "answerIndex": 0,
      "solution": "Let $u = \\cos x$, so $du = -\\sin x\\,dx$. As $x$ goes from $0$ to $\\frac{\\pi}{2}$, $u$ goes from $\\cos 0 = 1$ down to $\\cos\\frac{\\pi}{2} = 0$. Swapping the limits absorbs the minus sign: $$\\int_0^1 \\frac{du}{1 + u^2} = \\left[\\arctan u\\right]_0^1 = \\arctan(1) - \\arctan(0) = \\frac{\\pi}{4}$$",
      "calculatorTip": "In RADIAN mode, enter `∫(sin(x)/(1+cos(x)^2), 0, π/2)` on your scientific calculator: it returns `0.785398...`, which equals $\\pi/4$.",
      "trap": "Don't confuse $\\int \\frac{du}{1 + u^2} = \\arctan u$ with $\\int \\frac{u\\,du}{1 + u^2} = \\frac{1}{2}\\ln(1 + u^2)$ (Choice C) — here $\\sin x\\,dx$ gives plain $du$, not $u\\,du$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-004",
      "number": 4,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Two-Variable Related Rates",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q12",
      "prompt": "If the radius of a right circular cone increases at $2\\text{ cm/s}$ and its height increases at $3\\text{ cm/s}$, what is the rate of change of the cone's volume when $r = 3\\text{ cm}$ and $h = 4\\text{ cm}$?",
      "choices": [
        "$50\\pi\\text{ cm}^3/\\text{s}$",
        "$30\\pi\\text{ cm}^3/\\text{s}$",
        "$25\\pi\\text{ cm}^3/\\text{s}$",
        "$40\\pi\\text{ cm}^3/\\text{s}$"
      ],
      "answerIndex": 2,
      "solution": "Start with the cone volume formula $V = \\frac{1}{3}\\pi r^2 h$. Differentiate both sides with respect to time $t$ using the product rule: $$\\frac{dV}{dt} = \\frac{\\pi}{3}\\left(2rh\\frac{dr}{dt} + r^2\\frac{dh}{dt}\\right)$$ Plug in $r = 3$, $h = 4$, $\\frac{dr}{dt} = 2$, and $\\frac{dh}{dt} = 3$: $$\\frac{dV}{dt} = \\frac{\\pi}{3}\\big(2(3)(4)(2) + (3^2)(3)\\big) = \\frac{\\pi}{3}(48 + 27) = \\frac{75\\pi}{3} = \\mathbf{25\\pi\\text{ cm}^3/\\text{s}}$$",
      "calculatorTip": "Compute the bracket first: `2*3*4*2 + 9*3 = 48 + 27 = 75`, then divide by `3` to get `25π`.",
      "trap": "Forgetting the factor of $2$ when differentiating $r^2$ gives $\\frac{\\pi}{3}(24 + 27) = 17\\pi$; forgetting the $\\frac{1}{3}$ gives $75\\pi$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-005",
      "number": 5,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Factorial Design Replication",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q14",
      "prompt": "You are designing a $2^3$ full factorial experiment (three factors, each tested at two levels). How many total experimental runs are required if you replicate every treatment combination **twice**?",
      "choices": [
        "$6$",
        "$16$",
        "$8$",
        "$12$"
      ],
      "answerIndex": 1,
      "solution": "A single full replicate of a $2^k$ factorial design needs $2^k$ distinct combinations of factor levels. For $k = 3$ factors, one full pass needs $2^3 = 8$ runs. Replicating each run $r = 2$ times doubles the total runs to $r \\cdot 2^3 = 2 \\times 8 = \\mathbf{16}$ experimental runs.",
      "calculatorTip": "Total runs $= (\\text{replicates}) \\times (\\text{levels})^{\\text{factors}} = 2 \\times 2^3 = 16$.",
      "trap": "Choice C ($8$) gives only a single unreplicated $2^3$ pass, while Choice A ($6$) multiplies $2 \\times 3$ instead of computing $2^3$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-006",
      "number": 6,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "ANOVA Degrees of Freedom",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q16",
      "prompt": "You perform a one-way ANOVA with $4$ groups, each having $6$ observations. Given the sum of squares between groups $\\text{SSB} = 120$ and within groups $\\text{SSW} = 60$, calculate the **$F$-statistic**.",
      "choices": [
        "$16.67$",
        "$14.33$",
        "$15.50$",
        "$13.33$"
      ],
      "answerIndex": 3,
      "solution": "Total observations $N = 4 \\times 6 = 24$ across $k = 4$ groups. Find the two degrees of freedom: between groups $df_B = k - 1 = 4 - 1 = 3$, and within groups $df_W = N - k = 24 - 4 = 20$. Next compute the mean squares: $$\\text{MSB} = \\frac{\\text{SSB}}{df_B} = \\frac{120}{3} = 40, \\qquad \\text{MSW} = \\frac{\\text{SSW}}{df_W} = \\frac{60}{20} = 3$$ Finally, the $F$-ratio is $F = \\frac{\\text{MSB}}{\\text{MSW}} = \\frac{40}{3} \\approx \\mathbf{13.33}$.",
      "calculatorTip": "Remember the ratio shortcut: $F = \\frac{\\text{SSB}/(k-1)}{\\text{SSW}/(N-k)} = \\frac{120/3}{60/20} = \\frac{40}{3} \\approx 13.33$.",
      "trap": "Do not divide $\\text{SSB}$ by $\\text{SSW}$ directly ($120/60 = 2$), and don't use $N - 1 = 23$ for $df_W$ — within-group degrees of freedom is always $N - k = 20$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-007",
      "number": 7,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Chain Rule on Inverse Trig",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q17",
      "prompt": "If $y = \\arctan(x^2)$, find the exact value of $\\dfrac{dy}{dx}$ at $x = 1$.",
      "choices": [
        "$1$",
        "$2$",
        "$4$",
        "$3$"
      ],
      "answerIndex": 0,
      "solution": "Use the derivative rule $\\frac{d}{dx}\\arctan(u) = \\frac{u'}{1 + u^2}$ with $u = x^2$ and $u' = 2x$: $$\\frac{dy}{dx} = \\frac{2x}{1 + (x^2)^2} = \\frac{2x}{1 + x^4}$$ Evaluating at $x = 1$ gives $\\frac{2(1)}{1 + 1^4} = \\frac{2}{2} = \\mathbf{1}$.",
      "calculatorTip": "Verify with `d/dx(tan^-1(x^2))|_{x=1}` in RADIAN mode on your calculator — it outputs `1` immediately.",
      "trap": "Forgetting the denominator $1 + u^2$ gives $2x = 2$ (Choice B); forgetting the chain rule $u' = 2x$ gives $\\frac{1}{1+1} = 0.5$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-008",
      "number": 8,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Single Newton–Raphson Step",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q18",
      "prompt": "Apply **one iteration** of the Newton–Raphson method to approximate a root of $f(x) = x^2 - 2$ starting with the initial guess $x_0 = 1.5$. What is the value of $x_1$?",
      "choices": [
        "$1.34$",
        "$1.42$",
        "$1.58$",
        "$1.26$"
      ],
      "answerIndex": 1,
      "solution": "The Newton–Raphson update is $x_1 = x_0 - \\frac{f(x_0)}{f'(x_0)}$. Here $f(x) = x^2 - 2$ and $f'(x) = 2x$. At $x_0 = 1.5$: $f(1.5) = 2.25 - 2 = 0.25$ and $f'(1.5) = 3.0$. Therefore: $$x_1 = 1.5 - \\frac{0.25}{3.0} = 1.5 - 0.0833 = 1.4167 \\approx \\mathbf{1.42}$$ Notice how fast it jumped toward $\\sqrt{2} \\approx 1.4142$ in just one step!",
      "calculatorTip": "Type `1.5 - (1.5^2 - 2)/(2*1.5) = 17/12 ≈ 1.4167`. For square roots $\\sqrt{a}$, Newton's step simplifies to $\\frac{1}{2}(x_0 + a/x_0)$.",
      "trap": "Choice C ($1.58$) uses a **plus** sign instead of a **minus** sign ($1.5 + 0.0833 = 1.5833$!).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-009",
      "number": 9,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Trapezoidal Rule vs Exact Integral",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q20",
      "prompt": "Apply the **Trapezoidal Rule** with $n = 2$ equal subintervals to approximate $$\\int_0^1 (x^4 + x)\\,dx$$ Which value matches the trapezoidal approximation?",
      "choices": [
        "$0.654$",
        "$0.881$",
        "$0.781$",
        "$0.584$"
      ],
      "answerIndex": 2,
      "solution": "With $a = 0$, $b = 1$, and $n = 2$, the step size is $h = \\frac{1 - 0}{2} = 0.5$, giving nodes $x_0 = 0$, $x_1 = 0.5$, and $x_2 = 1$. Evaluate $f(x) = x^4 + x$: $f(0) = 0$, $f(0.5) = 0.0625 + 0.5 = 0.5625$, and $f(1) = 2$. Apply the composite trapezoidal formula: $$T_2 = \\frac{h}{2}\\big[f(0) + 2f(0.5) + f(1)\\big] = \\frac{0.5}{2}\\big[0 + 2(0.5625) + 2\\big] = 0.25(3.125) = \\mathbf{0.78125 \\approx 0.781}$$",
      "calculatorTip": "Trapezoidal weights for $n=2$ are `1, 2, 1`, all multiplied by `h/2 = 0.25`. Don't use the calculator's exact integral key ($0.700$), because the problem asks specifically for the $n=2$ trapezoidal estimate!",
      "trap": "Because $f(x) = x^4 + x$ is concave up ($f''(x) = 12x^2 > 0$), straight-line trapezoids always **overestimate** the exact integral ($0.781 > 0.700$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-010",
      "number": 10,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Factorial Main Effect Formula",
      "sourceTag": "Math Preboard 2 (with ans) (1).pdf — Q71",
      "prompt": "In a $2^2$ factorial experiment, the mean responses at the four factor-level corners $(A, B)$ are: $(-,-) = 12$, $(+,-) = 18$, $(-,+) = 16$, and $(+,+) = 26$. Calculate the **main effect of factor $A$**.",
      "choices": [
        "$10$",
        "$4$",
        "$6$",
        "$8$"
      ],
      "answerIndex": 3,
      "solution": "The main effect of factor $A$ is simply the average response when $A$ is at its high level ($+$) minus the average response when $A$ is at its low level ($-$): $$\\text{Main Effect}_A = \\frac{18 + 26}{2} - \\frac{12 + 16}{2} = 22 - 14 = \\mathbf{8}$$ Equivalently, raising $A$ from $-$ to $+$ adds $+6$ when $B$ is low ($18 - 12$) and $+10$ when $B$ is high ($26 - 16$), and the average of $6$ and $10$ is $8$.",
      "calculatorTip": "Main effect $= \\text{mean}(\\text{all } A=+ \\text{ runs}) - \\text{mean}(\\text{all } A=- \\text{ runs}) = (18+26)/2 - (12+16)/2 = 8$.",
      "trap": "Choice A ($10$) and Choice C ($6$) are only the conditional effects at $B=+$ and $B=-$ separately; Choice B ($4$) is the $AB$ interaction contrast $(10 - 6)/2 \\times 2$ divided wrongly.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-011",
      "number": 11,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Completing the Square Sign Flip",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q2",
      "prompt": "A circle in the $xy$-plane is given by $x^2 - 2x + y^2 + 2y = 0$. What are its center and radius, respectively?",
      "choices": [
        "$(1, -1),\\; \\sqrt{2}$",
        "$(-1, 1),\\; 2$",
        "$(-1, 1),\\; \\sqrt{2}$",
        "$(1, -1),\\; 2$"
      ],
      "answerIndex": 0,
      "solution": "Complete the square for both $x$ and $y$ by adding $1^2 + 1^2 = 2$ to both sides: $$(x^2 - 2x + 1) + (y^2 + 2y + 1) = 0 + 1 + 1 \\implies (x - 1)^2 + (y + 1)^2 = 2$$ Comparing with $(x - h)^2 + (y - k)^2 = r^2$ gives center **$(1, -1)$** and radius $r = \\mathbf{\\sqrt{2}}$.",
      "calculatorTip": "Fast circle formula for $x^2 + y^2 + Dx + Ey + F = 0$: center $= (-D/2, -E/2) = (1, -1)$, radius $= \\sqrt{h^2 + k^2 - F} = \\sqrt{1 + 1 - 0} = \\sqrt{2}$.",
      "trap": "Choice D forgets to take the square root of $r^2 = 2$, while Choices B and C forget to flip the signs when reading $(h, k)$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-012",
      "number": 12,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Improper Rational Function Quotient",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q8",
      "prompt": "Find the partial fraction expansion of $$L(s) = \\frac{s(s + 10)}{(s + 5)(s + 15)}$$",
      "choices": [
        "$\\frac{2.5}{s + 5} - \\frac{7.5}{s + 15}$",
        "$1 - \\frac{2.5}{s + 5} - \\frac{7.5}{s + 15}$",
        "$1 - \\frac{7.5}{s + 5} - \\frac{2.5}{s + 15}$",
        "$\\frac{15}{s + 5} - \\frac{5}{s + 15}$"
      ],
      "answerIndex": 1,
      "solution": "Because numerator and denominator both have degree $2$ ($s^2 + 10s$ vs. $s^2 + 20s + 75$), divide first so there is a constant quotient of $1$: $$L(s) = 1 + \\frac{-10s - 75}{(s + 5)(s + 15)} = 1 + \\frac{A}{s + 5} + \\frac{B}{s + 15}$$ Use the Heaviside cover-up rule on the remainder: $A = \\frac{-10(-5) - 75}{-5 + 15} = \\frac{-25}{10} = -2.5$, and $B = \\frac{-10(-15) - 75}{-15 + 5} = \\frac{75}{-10} = -7.5$. Thus $L(s) = \\mathbf{1 - \\frac{2.5}{s + 5} - \\frac{7.5}{s + 15}}$.",
      "calculatorTip": "Test any easy value like $s = 0$: original gives $L(0) = 0$; Choice B gives $1 - 2.5/5 - 7.5/15 = 1 - 0.5 - 0.5 = 0$! Instant check.",
      "trap": "Choice A skips polynomial division whenever numerator degree equals denominator degree — that misses the leading constant term $1$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-013",
      "number": 13,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Two-Angle Depression System",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q9",
      "prompt": "A tower $125\\text{ ft}$ high stands on top of a cliff on a river bank. From the top of the tower, the angle of depression to a point on the opposite shore is $28^\\circ 40'$, and from the base of the tower it is $18^\\circ 20'$. Find the river width $W$ and the cliff height $H$.",
      "choices": [
        "$W = 480\\text{ ft},\\; H = 192\\text{ ft}$",
        "$W = 580\\text{ ft},\\; H = 182\\text{ ft}$",
        "$W = 580\\text{ ft},\\; H = 192\\text{ ft}$",
        "$W = 480\\text{ ft},\\; H = 182\\text{ ft}$"
      ],
      "answerIndex": 2,
      "solution": "From the two right triangles sharing the horizontal river width $W$: $\\tan(18^\\circ 20') = \\frac{H}{W}$ and $\\tan(28^\\circ 40') = \\frac{H + 125}{W}$. Subtracting the first from the second eliminates $H$: $$W\\big(\\tan 28^\\circ 40' - \\tan 18^\\circ 20'\\big) = 125 \\implies W = \\frac{125}{0.54673 - 0.33136} = \\frac{125}{0.21537} \\approx \\mathbf{580.4\\text{ ft}}$$ Then the cliff height is $H = W\\tan(18^\\circ 20') = 580.41 \\times 0.33136 \\approx \\mathbf{192.3\\text{ ft}}$.",
      "calculatorTip": "In DEGREE mode using the DMS button: `125 / (tan(28°40') - tan(18°20')) = 580.41`, then `Ans * tan(18°20') = 192.33`.",
      "trap": "Typing `28.40` and `18.20` as decimal degrees instead of $28^\\circ 40' = 28.667^\\circ$ and $18^\\circ 20' = 18.333^\\circ$ shifts both answers by tens of feet!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-014",
      "number": 14,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Foot of Perpendicular Projection",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q12",
      "prompt": "Find the coordinates of the point on the line $3x + y = 6$ that is **closest** to the point $(2, 3)$.",
      "choices": [
        "$\\left(\\frac{12}{11},\\; \\frac{12}{27}\\right)$",
        "$\\left(\\frac{10}{11},\\; \\frac{10}{27}\\right)$",
        "$\\left(\\frac{11}{12},\\; \\frac{27}{12}\\right)$",
        "$\\left(\\frac{11}{10},\\; \\frac{27}{10}\\right)$"
      ],
      "answerIndex": 3,
      "solution": "The closest point on a line is the foot of the perpendicular dropped from $(2, 3)$. The given line $y = -3x + 6$ has slope $m_1 = -3$, so the perpendicular through $(2, 3)$ has slope $m_2 = +\\frac{1}{3}$: $$y - 3 = \\frac{1}{3}(x - 2) \\implies x - 3y = -7$$ Solve simultaneously with $3x + y = 6$: multiply the first by $3$ to get $9x + 3y = 18$, add $x - 3y = -7$ to get $10x = 11 \\implies x = \\mathbf{\\frac{11}{10}}$, and $y = 6 - \\frac{33}{10} = \\mathbf{\\frac{27}{10}}$.",
      "calculatorTip": "Instant elimination: the point MUST lie on $3x + y = 6$! Only Choice D satisfies $3(11/10) + 27/10 = 60/10 = 6$.",
      "trap": "Setting the perpendicular slope equal to $+3$ instead of $+\\frac{1}{3}$ misses the negative-reciprocal rule $m_1 m_2 = -1$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-015",
      "number": 15,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "First-Order Linear Integrating Factor",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q15",
      "prompt": "Find the general solution of the first-order linear differential equation $$y' + \\frac{4}{x}y = x^4$$",
      "choices": [
        "$y = \\frac{C}{x^4} + \\frac{x^5}{9}$",
        "$y = \\frac{C}{x^4} + \\frac{x^4}{9}$",
        "$y = \\frac{C}{x^4} + \\frac{9}{x^5}$",
        "$y = \\frac{C}{x^5} + \\frac{x^5}{9}$"
      ],
      "answerIndex": 0,
      "solution": "Compute the integrating factor $\\mu(x) = e^{\\int (4/x)\\,dx} = e^{4\\ln x} = x^4$. Multiply the entire ODE by $x^4$ so the left-hand side collapses into an exact product derivative: $$\\frac{d}{dx}\\!\\left(x^4 y\\right) = x^4 \\cdot x^4 = x^8$$ Integrate both sides with respect to $x$: $x^4 y = \\frac{x^9}{9} + C$. Dividing by $x^4$ yields $$y = \\mathbf{\\frac{C}{x^4} + \\frac{x^5}{9}}$$",
      "calculatorTip": "Quick degree check: $y'$ and $y/x$ must have the same degree as the RHS $x^4$, so the particular term MUST have degree $x^5$ — eliminating Choices B and C immediately!",
      "trap": "Forgetting to divide the integration constant $C$ by the integrating factor $x^4$ leaves a bogus $+C$ instead of $C/x^4$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-016",
      "number": 16,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Sign of Area Rate After Time Elapsed",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q16",
      "prompt": "A rectangle's width increases at $3\\text{ in/s}$ while its length decreases at $2\\text{ in/s}$. At $t = 0$, the rectangle is a $20\\text{-inch}$ square. How fast is its area changing **$3\\text{ seconds}$ later**?",
      "choices": [
        "Increasing at $8\\text{ in}^2/\\text{s}$",
        "Decreasing at $16\\text{ in}^2/\\text{s}$",
        "Increasing at $16\\text{ in}^2/\\text{s}$",
        "Decreasing at $8\\text{ in}^2/\\text{s}$"
      ],
      "answerIndex": 1,
      "solution": "First find the updated dimensions at $t = 3\\text{ s}$: width $w = 20 + 3(3) = 29\\text{ in}$, and length $\\ell = 20 - 2(3) = 14\\text{ in}$. Differentiate $A = \\ell w$: $$\\frac{dA}{dt} = \\ell\\frac{dw}{dt} + w\\frac{d\\ell}{dt} = (14)(+3) + (29)(-2) = 42 - 58 = \\mathbf{-16\\text{ in}^2/\\text{s}}$$ The negative sign means the area is **decreasing at $16\\text{ in}^2/\\text{s}$**.",
      "calculatorTip": "Write $A(t) = (20 + 3t)(20 - 2t) = 400 + 20t - 6t^2$, then $A'(t) = 20 - 12t$. At $t = 3$: $A'(3) = 20 - 36 = -16$.",
      "trap": "Even though the area starts off growing at $t = 0$ ($A'(0) = +20\\text{ in}^2/\\text{s}$), by $t = 3\\text{ s}$ the shrinking length dominates and the area is **decreasing**, not increasing (Choice C)!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-017",
      "number": 17,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Exponential Growth Back-Calculation",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q18",
      "prompt": "A country's population grows at a rate proportional to its current size. After $2\\text{ years}$ the population has doubled, and after $3\\text{ years}$ the population is $20{,}000$. Using standard 3-decimal rounding for the growth rate constant ($k \\approx 0.347/\\text{yr}$), estimate the initial population $P_0$.",
      "choices": [
        "$7{,}138$",
        "$6{,}923$",
        "$7{,}062$",
        "$6{,}830$"
      ],
      "answerIndex": 2,
      "solution": "In exponential growth $P(t) = P_0 e^{kt}$, doubling in $2$ years means $e^{2k} = 2 \\implies k = \\frac{\\ln 2}{2} \\approx 0.34657 \\approx 0.347\\text{ yr}^{-1}$. At $t = 3$, $P(3) = 20{,}000$: $$P_0 = 20{,}000\\,e^{-3(0.347)} = 20{,}000\\,e^{-1.041} \\approx \\mathbf{7{,}062}$$ (Without rounding $k$, the exact value is $P_0 = \\frac{20{,}000}{2^{3/2}} = \\frac{20{,}000}{2\\sqrt{2}} \\approx 7{,}071$, still closest to $7{,}062$.)",
      "calculatorTip": "Exact shortcut: $P_0 = 20000 / 2^{1.5} = 7071.1$, which immediately locks onto Choice C ($7{,}062$) among the four options.",
      "trap": "Notice the classic PRC/Preboard rounding quirk: the author rounded $k = 0.34657$ to $0.347$ before plugging into $e^{-3k}$, shifting $7{,}071$ down to $7{,}062$. Always pick the nearest choice when $k$ is rounded mid-step.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-018",
      "number": 18,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Shifted Axis Washer Volume",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q19",
      "prompt": "The planar region bounded by $y = x^2$ and $y = x$ is rotated about the horizontal line **$y = -1$**. What volume results?",
      "choices": [
        "$\\frac{11\\pi}{15}$",
        "$\\frac{8\\pi}{15}$",
        "$\\frac{7\\pi}{19}$",
        "$\\frac{7\\pi}{15}$"
      ],
      "answerIndex": 3,
      "solution": "The curves intersect at $x = 0$ and $x = 1$, with $y = x$ above $y = x^2$. Measuring outward from the axis $y = -1$, the outer radius is $R = x - (-1) = x + 1$ and the inner radius is $r = x^2 - (-1) = x^2 + 1$. By the washer method: $$V = \\pi\\int_0^1 \\big[(x+1)^2 - (x^2+1)^2\\big]\\,dx = \\pi\\int_0^1 \\big(2x - x^2 - x^4\\big)\\,dx = \\pi\\left[x^2 - \\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(1 - \\frac{1}{3} - \\frac{1}{5}\\right) = \\mathbf{\\frac{7\\pi}{15}}$$",
      "calculatorTip": "Type `∫((x+1)^2 - (x^2+1)^2, 0, 1)` on your calculator to get `0.466667 = 7/15`, then attach $\\pi$.",
      "trap": "Squaring $(x - x^2)$ instead of computing $R^2 - r^2$ gives the wrong volume! Always take **outer squared minus inner squared**, and add $+1$ to both radii for the shifted axis $y = -1$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-019",
      "number": 19,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Inscribed Cylinder in Sphere Optimization",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q72",
      "prompt": "What is the **largest possible volume** (in cubic units) of a right circular cylinder that can be inscribed inside a sphere of radius $R = 5$?",
      "choices": [
        "$302$",
        "$245$",
        "$348$",
        "$286$"
      ],
      "answerIndex": 0,
      "solution": "For a cylinder of radius $r$ and height $h$ inside a sphere of radius $R$, the corner touches the sphere so $r^2 + (h/2)^2 = R^2$, giving $r^2 = R^2 - \\frac{h^2}{4}$. Thus $V(h) = \\pi\\left(R^2 h - \\frac{h^3}{4}\\right)$. Setting $V'(h) = \\pi\\left(R^2 - \\frac{3h^2}{4}\\right) = 0$ yields $h = \\frac{2R}{\\sqrt{3}}$ and $r^2 = \\frac{2}{3}R^2$. Plugging $R = 5$ into $V_{\\max} = \\frac{4\\pi R^3}{3\\sqrt{3}}$: $$V_{\\max} = \\frac{4\\pi(125)}{3\\sqrt{3}} = \\frac{500\\pi}{3\\sqrt{3}} \\approx \\mathbf{302.30 \\approx 302}$$",
      "calculatorTip": "Memorize the clean ratio: the max cylinder inside any sphere holds exactly $\\frac{1}{\\sqrt{3}} \\approx 57.74\\%$ of the sphere's volume! Check: $\\frac{4}{3}\\pi(5^3) / \\sqrt{3} = 302.30$.",
      "trap": "Don't confuse cylinder-in-sphere ($V_{\\max} = \\frac{1}{\\sqrt{3}}V_{\\text{sphere}} \\approx 57.7\\%$) with cylinder-in-cone ($V_{\\max} = \\frac{4}{9}V_{\\text{cone}} \\approx 44.4\\%$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-020",
      "number": 20,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Variable-Volume Tank Mixing ODE",
      "sourceTag": "Math Preboard 3 (with ans) (1).pdf — Q88",
      "prompt": "A $50\\text{-gal}$ tank initially holds $10\\text{ gal}$ of fresh water. At $t = 0$, brine containing $1\\text{ lb}$ of salt per gallon pours in at $4\\text{ gal/min}$, while the well-stirred mixture flows out at $2\\text{ gal/min}$. How much salt is in the tank at the moment of overflow?",
      "choices": [
        "$38\\text{ lb}$",
        "$48\\text{ lb}$",
        "$32\\text{ lb}$",
        "$42\\text{ lb}$"
      ],
      "answerIndex": 1,
      "solution": "The tank gains $4 - 2 = 2\\text{ gal/min}$, so volume at time $t$ is $V(t) = 10 + 2t$, reaching $50\\text{ gal}$ overflow at $t = 20\\text{ min}$. Salt balance gives: $$\\frac{dQ}{dt} = 4(1) - 2\\frac{Q}{10 + 2t} \\implies \\frac{dQ}{dt} + \\frac{1}{5 + t}Q = 4$$ The integrating factor is $\\mu(t) = 5 + t$, so $\\frac{d}{dt}\\big[(5 + t)Q\\big] = 4(5 + t) = 20 + 4t$. Integrating with $Q(0) = 0$ gives $(5 + t)Q = 20t + 2t^2$. At $t = 20\\text{ min}$: $$Q(20) = \\frac{20(20) + 2(20^2)}{5 + 20} = \\frac{400 + 800}{25} = \\mathbf{48\\text{ lb}}$$",
      "calculatorTip": "When pure salt concentration $c_{\\text{in}}$ enters a tank starting with fresh water ($Q_0 = 0$) and net gain $\\Delta r = r_{\\text{in}} - r_{\\text{out}} = r_{\\text{out}}$, plug straight into $Q = \\frac{20t + 2t^2}{5 + t}$ at $t = 20 \\to 48\\text{ lb}$.",
      "trap": "Notice the ceiling check: even if the entire $50\\text{-gal}$ tank were filled directly with $1\\text{ lb/gal}$ brine, max possible salt is $50\\text{ lb}$ — and because $10\\text{ gal}$ started fresh and diluted out over $20\\text{ min}$, $48\\text{ lb}$ sits right below $50\\text{ lb}$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-021",
      "number": 21,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "30-60-90 Elevation Shortcut",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q2",
      "prompt": "A surveyor measures the angle of elevation to the top of a vertical tower as $30^\\circ$. Walking $85\\text{ m}$ directly closer to the tower on level ground, the angle of elevation becomes $60^\\circ$. What is the height of the tower?",
      "choices": [
        "$73.16\\text{ m}$",
        "$73.31\\text{ m}$",
        "$73.61\\text{ m}$",
        "$76.31\\text{ m}$"
      ],
      "answerIndex": 2,
      "solution": "Let $h$ be the tower height and $d = 85\\text{ m}$ be the distance walked. Using the two right triangles: $$d = h(\\cot 30^\\circ - \\cot 60^\\circ) = h\\left(\\sqrt{3} - \\frac{1}{\\sqrt{3}}\\right) = \\frac{2h}{\\sqrt{3}}$$ Solving for $h$ gives $$h = \\frac{85\\sqrt{3}}{2} \\approx \\mathbf{73.61\\text{ m}}$$",
      "calculatorTip": "Classic $30^\\circ \\to 60^\\circ$ shortcut: the triangle formed by the two sightlines is isosceles, so the slanted line at $60^\\circ$ equals $85\\text{ m}$, giving $h = 85\\sin 60^\\circ = 73.61\\text{ m}$ in one keystroke!",
      "trap": "Watch the digit-swap distractors ($73.16$, $73.31$, $76.31$)! Read your calculator digits carefully: `73.612...` $\\to 73.61\\text{ m}$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-022",
      "number": 22,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Strict Inequality Binomial Tail + Looksfam Typo Alert",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q4 & LOOKSFAM.pdf P1",
      "prompt": "A university Statistics Department calls alumni for lab donations. Past data show $80\\%$ of contacted alumni contribute at least $\\text{USD } 50$. In a random sample of $20$ alumni, what is the probability that **more than $15$** alumni contribute at least $\\text{USD } 50$?",
      "choices": [
        "$0.589$",
        "$0.844$",
        "$0.174$",
        "$0.630$"
      ],
      "answerIndex": 3,
      "solution": "Here $X \\sim \\text{Binomial}(n = 20,\\; p = 0.80)$, and **more than $15$** means $X \\in \\{16, 17, 18, 19, 20\\}$ (not including $15$!): $$P(X > 15) = \\sum_{k=16}^{20} \\binom{20}{k}(0.80)^k(0.20)^{20-k} = 0.2182 + 0.2054 + 0.1369 + 0.0576 + 0.0115 = \\mathbf{0.6296 \\approx 0.630}$$",
      "calculatorTip": "Use calculator summation: `Σ(20Cx * 0.8^x * 0.2^(20-x), 16, 20) = 0.62965 ≈ 0.630`.",
      "trap": "Source-sheet errata alert: `LOOKSFAM.pdf` P1 misprints this answer as `0.06296` (a 10x decimal-shift typo for `0.6296`!), while Choice A ($0.589$) is $P(X < 17)$ and Choice C ($0.174$) is $P(X = 15)$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-023",
      "number": 23,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Surface Area of Revolution + Source Axis Typo Alert",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q7 (Axis Typo Corrected)",
      "prompt": "Find the surface area (in square units) generated by rotating the parabolic arc $y = x^2$ from $x = 0$ to $x = 1$ about the **$y$-axis**.",
      "choices": [
        "$5.33$",
        "$5.73$",
        "$4.73$",
        "$4.98$"
      ],
      "answerIndex": 0,
      "solution": "Revolving about the **$y$-axis** gives radius $r = x$ and arc-length element $ds = \\sqrt{1 + (y')^2}\\,dx = \\sqrt{1 + 4x^2}\\,dx$: $$S = 2\\pi\\int_0^1 x\\sqrt{1 + 4x^2}\\,dx$$ Set $u = 1 + 4x^2 \\implies du = 8x\\,dx$: $$S = \\frac{2\\pi}{8}\\int_1^5 u^{1/2}\\,du = \\frac{\\pi}{6}\\left[u^{3/2}\\right]_1^5 = \\frac{\\pi}{6}\\left(5\\sqrt{5} - 1\\right) \\approx \\mathbf{5.33\\text{ sq. units}}$$",
      "calculatorTip": "Enter `2π * ∫(x * √(1 + 4x^2), 0, 1)` directly in your calculator: it gives `5.3304`.",
      "trap": "Source-PDF typo alert: `Math Preboard 4 Q7` accidentally printed 'about the $x$-axis', which would give $2\\pi\\int_0^1 x^2\\sqrt{1+4x^2}\\,dx \\approx 3.81$ (not even among the choices!). The actual classic problem giving $5.33$ rotates about the **$y$-axis**.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-024",
      "number": 24,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Newton Cooling Constant-Ratio Jump",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q13",
      "prompt": "A hot pie baked at $325^\\circ\\text{F}$ is placed outdoors in $85^\\circ\\text{F}$ shade. After $5\\text{ minutes}$, its temperature drops to $250^\\circ\\text{F}$. What will the pie's temperature be after **$20\\text{ minutes}$**?",
      "choices": [
        "$130^\\circ\\text{F}$",
        "$139^\\circ\\text{F}$",
        "$210^\\circ\\text{F}$",
        "$150^\\circ\\text{F}$"
      ],
      "answerIndex": 1,
      "solution": "Track the temperature excess $\\Delta T = T - 85^\\circ\\text{F}$. At $t = 0$, $\\Delta T_0 = 325 - 85 = 240^\\circ\\text{F}$. After one $5\\text{-minute}$ block, $\\Delta T_5 = 250 - 85 = 165^\\circ\\text{F}$, so every $5$ minutes multiplies the excess by $\\frac{165}{240} = \\frac{11}{16} = 0.6875$. Because $20\\text{ min}$ is four $5\\text{-minute}$ blocks: $$T(20) = 85 + 240\\left(\\frac{11}{16}\\right)^4 = 85 + 53.62 = 138.62^\\circ\\text{F} \\approx \\mathbf{139^\\circ\\text{F}}$$",
      "calculatorTip": "Skip finding $k$ completely! Whenever target time is an integer multiple of the first interval ($20/5 = 4$), just type `85 + 240*(165/240)^4 = 138.62`.",
      "trap": "Never extrapolate linearly ($325 - 4 \\times 75 = 25^\\circ\\text{F}$, colder than the ambient air!). Cooling slows down exponentially as the pie approaches $85^\\circ\\text{F}$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-025",
      "number": 25,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Complement Rule Birthday Paradox",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q17",
      "prompt": "Assuming $365$ equally likely days in a year, what is the probability that **at least two students** in a class of $23$ share the same birthday?",
      "choices": [
        "$0.316$",
        "$0.442$",
        "$0.507$",
        "$0.612$"
      ],
      "answerIndex": 2,
      "solution": "Instead of counting every matching combination, compute the complement — that all $23$ students have **distinct** birthdays: $$P(\\text{all distinct}) = \\frac{365}{365} \\cdot \\frac{364}{365} \\cdot \\frac{363}{365} \\cdots \\frac{343}{365} = \\frac{_{365}P_{23}}{365^{23}} \\approx 0.4927$$ Subtracting from $1$ gives $$P(\\text{at least one match}) = 1 - 0.4927 = \\mathbf{0.5073 \\approx 0.507}$$",
      "calculatorTip": "On calculators that overflow `365^23`, use `1 - exp(Σ(ln((365 - x)/365), 0, 22)) = 0.5073`, or memorize the famous benchmark: $n = 23$ is the exact threshold that crosses $50\\%$ ($0.507$)!",
      "trap": "Intuition fools people into computing $23/365 \\approx 6.3\\%$, forgetting there are $\\binom{23}{2} = 253$ distinct pairs of students who could match!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-026",
      "number": 26,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Binomial Expansion Coefficient & Exponent",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q23",
      "prompt": "Find the term involving $y^5$ in the binomial expansion of $(2x^2 + y)^{10}$.",
      "choices": [
        "$8{,}046\\,x^{10}y^5$",
        "$4{,}680\\,x^5 y^5$",
        "$8{,}046\\,x^5 y^5$",
        "$8{,}064\\,x^{10}y^5$"
      ],
      "answerIndex": 3,
      "solution": "The general term of $(a + b)^n$ with $b^r$ is $\\binom{n}{r} a^{n-r} b^r$. Set $n = 10$, $r = 5$, $a = 2x^2$, and $b = y$: $$\\binom{10}{5}(2x^2)^5 y^5 = 252 \\cdot 32\\,x^{10} y^5 = \\mathbf{8{,}064\\,x^{10} y^5}$$",
      "calculatorTip": "Enter `10C5 * 2^5 = 252 * 32 = 8064`, and check the exponent $(x^2)^5 = x^{10}$.",
      "trap": "Look closely at Choices A and D: `8,046` swaps the last two digits of `8,064`, while Choice C also forgets to multiply $2 \\times 5 = 10$ on $(x^2)^5$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-027",
      "number": 27,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Apollonius Median Formula",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q24",
      "prompt": "The sides of a triangular lot measure $130\\text{ m}$, $180\\text{ m}$, and $190\\text{ m}$. A straight fence is drawn from the midpoint of the longest side to the opposite vertex. Find the length of this fence (the median).",
      "choices": [
        "$125\\text{ m}$",
        "$128\\text{ m}$",
        "$120\\text{ m}$",
        "$130\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "Use Apollonius's theorem for the length of the median $m_c$ drawn to side $c = 190\\text{ m}$ with adjacent sides $a = 130\\text{ m}$ and $b = 180\\text{ m}$: $$m_c = \\frac{1}{2}\\sqrt{2a^2 + 2b^2 - c^2} = \\frac{1}{2}\\sqrt{2(130^2) + 2(180^2) - 190^2}$$ $$m_c = \\frac{1}{2}\\sqrt{33{,}800 + 64{,}800 - 36{,}100} = \\frac{1}{2}\\sqrt{62{,}500} = \\frac{250}{2} = \\mathbf{125\\text{ m}}$$",
      "calculatorTip": "Apollonius's median formula `0.5 * √(2a^2 + 2b^2 - c^2)` saves two full Law-of-Cosines steps and hits exact `125`.",
      "trap": "Be sure you put the **bisected** side ($c = 190$) behind the minus sign — putting $130$ or $180$ there computes the median to the wrong side!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-028",
      "number": 28,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Area-to-Volume Power Scaling",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q27",
      "prompt": "Given a sphere of diameter $d$, what is the approximate percentage increase in its **volume** when its **surface area** increases by $21\\%$?",
      "choices": [
        "$5\\%$",
        "$33\\%$",
        "$10\\%$",
        "$21\\%$"
      ],
      "answerIndex": 1,
      "solution": "Surface area scales as $A \\propto d^2$, so a $21\\%$ area increase means $\\frac{A_2}{A_1} = 1.21$, which implies the diameter scales by $\\frac{d_2}{d_1} = \\sqrt{1.21} = 1.10$ (a $10\\%$ linear increase). Because volume scales as $V \\propto d^3$: $$\\frac{V_2}{V_1} = (1.10)^3 = 1.331 \\implies +33.1\\% \\approx \\mathbf{33\\%}$$",
      "calculatorTip": "One-line power scaling: `(1.21)^(3/2) - 1 = 0.331 = 33.1%`.",
      "trap": "Choice D ($21\\%$) assumes area and volume grow at the same percent, while Choice C ($10\\%$) stops at the linear diameter increase instead of cubing it!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-029",
      "number": 29,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "First-Order Saturation ODE",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q86",
      "prompt": "The fish population $N(t)$ in a pond obeys $\\dfrac{dN}{dt} = 480 - 4N$, where $t$ is in years. If there are initially $10$ fish, how long does it take to reach **$90\\%$ of the eventual steady-state population**?",
      "choices": [
        "$0.621\\text{ years}$",
        "$0.448\\text{ years}$",
        "$0.554\\text{ years}$",
        "$0.732\\text{ years}$"
      ],
      "answerIndex": 2,
      "solution": "At eventual steady state, $\\frac{dN}{dt} = 0 \\implies 480 - 4N_\\infty = 0 \\implies N_\\infty = 120$ fish. Thus $90\\%$ of eventual population is $0.90 \\times 120 = 108$ fish. Solving $\\frac{dN}{dt} + 4N = 480$ with $N(0) = 10$ gives $$N(t) = 120 - (120 - 10)e^{-4t} = 120 - 110e^{-4t}$$ Set $N(t) = 108$: $110e^{-4t} = 12 \\implies e^{4t} = \\frac{110}{12} \\implies t = \\frac{1}{4}\\ln\\!\\left(\\frac{110}{12}\\right) \\approx \\mathbf{0.554\\text{ years}}$.",
      "calculatorTip": "Think of it like an RC charging curve: $N(t) = N_\\infty - (N_\\infty - N_0)e^{-t/\\tau}$ with $\\tau = 1/4 = 0.25\\text{ yr}$. Then `t = 0.25 * ln(110/12) = 0.5539 yr`.",
      "trap": "Forgetting the initial $10$ fish uses $120e^{-4t} = 12 \\implies t = \\frac{\\ln 10}{4} = 0.576\\text{ yr}$ — always use the actual initial gap $N_\\infty - N_0 = 110$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-030",
      "number": 30,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Pure-Water Dilution With Rising Volume",
      "sourceTag": "Math Preboard 4 (with ans) (1).pdf — Q92",
      "prompt": "A tank holds $100\\text{ L}$ of brine containing $50\\text{ kg}$ of dissolved salt. Pure water runs in at $3\\text{ L/min}$ while well-stirred brine runs out at $2\\text{ L/min}$. How much salt remains in the tank after **$1\\text{ hour}$**?",
      "choices": [
        "$20.62\\text{ kg}$",
        "$12.62\\text{ kg}$",
        "$15.45\\text{ kg}$",
        "$19.53\\text{ kg}$"
      ],
      "answerIndex": 3,
      "solution": "Volume grows by $3 - 2 = 1\\text{ L/min}$, so $V(t) = 100 + t$. Because pure water brings zero salt in, the salt ODE is separable: $$\\frac{dQ}{dt} = -\\frac{2Q}{100 + t} \\implies \\frac{dQ}{Q} = -\\frac{2\\,dt}{100 + t}$$ Integrating with $Q(0) = 50\\text{ kg}$ yields $Q(t) = 50\\left(\\frac{100}{100 + t}\\right)^2$. At $t = 60\\text{ min}$: $$Q(60) = 50\\left(\\frac{100}{160}\\right)^2 = 50\\left(\\frac{5}{8}\\right)^2 = 50\\left(\\frac{25}{64}\\right) = \\mathbf{19.53125 \\approx 19.53\\text{ kg}}$$",
      "calculatorTip": "Whenever pure water flushes a tank whose volume changes linearly, $Q(t) = Q_0 \\left(\\frac{V_0}{V_0 + \\Delta r \\cdot t}\\right)^{r_{\\text{out}}/\\Delta r}$. Here `50 * (100/160)^2 = 19.53125`!",
      "trap": "Don't plug $t = 1$ hour into a per-minute rate — convert $1\\text{ hour} = 60\\text{ min}$! Also don't use exponential decay $50e^{-2(60)/100} = 15.06\\text{ kg}$, which wrongly assumes constant volume.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-031",
      "number": 31,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Integer Half-Life Counting",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q1",
      "prompt": "A radioactive substance has a half-life of $3\\text{ years}$. If $10\\text{ grams}$ are present initially, how much remains after $9\\text{ years}$?",
      "choices": [
        "$1.25\\text{ grams}$",
        "$5\\text{ grams}$",
        "$2.5\\text{ grams}$",
        "$0.625\\text{ grams}$"
      ],
      "answerIndex": 0,
      "solution": "Count how many half-lives occur in $9\\text{ years}$: $n = \\frac{9}{3} = 3$ half-lives. Each half-life cuts the remaining amount in half: $$m = 10 \\times \\left(\\frac{1}{2}\\right)^3 = \\frac{10}{8} = \\mathbf{1.25\\text{ grams}}$$ Step-by-step: $10\\text{ g} \\xrightarrow{3\\text{ yr}} 5\\text{ g} \\xrightarrow{6\\text{ yr}} 2.5\\text{ g} \\xrightarrow{9\\text{ yr}} 1.25\\text{ g}$.",
      "calculatorTip": "No logarithms needed when time is a clean multiple of half-life: `10 * 0.5^(9/3) = 1.25`.",
      "trap": "Choice C ($2.5\\text{ g}$) stops at $2$ half-lives ($6\\text{ years}$), while Choice D ($0.625\\text{ g}$) goes one half-life too far ($12\\text{ years}$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-032",
      "number": 32,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Separable ODE Dividing by y",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q3",
      "prompt": "What is the general solution of the differential equation $y\\,dx - y^2\\,dy = dy$ (for $y > 0$)?",
      "choices": [
        "$x = \\csc y + C$",
        "$x = \\frac{y^2}{2} + \\ln y + C$",
        "$x = \\frac{y^3}{3} + y + C$",
        "$x = 3y^2 + 2y + C$"
      ],
      "answerIndex": 1,
      "solution": "Group the $dy$ terms on the right: $y\\,dx = (y^2 + 1)\\,dy$. Divide both sides by $y$ to separate variables cleanly: $$dx = \\left(y + \\frac{1}{y}\\right)dy$$ Integrate both sides term-by-term: $$x = \\mathbf{\\frac{y^2}{2} + \\ln y + C}$$",
      "calculatorTip": "Check by differentiating Choice B with respect to $y$: $\\frac{dx}{dy} = y + \\frac{1}{y} = \\frac{y^2 + 1}{y} \\implies y\\,dx = (y^2+1)\\,dy$. Exact match!",
      "trap": "Choice C integrates $y^2 + 1$ **without** dividing by the leading $y$ on $y\\,dx$ first!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-033",
      "number": 33,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Word-Problem Linear Setup",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q6",
      "prompt": "An isosceles triangular athletic pennant has a perimeter of $149\\text{ cm}$. If each of the two equal sides is $12\\text{ cm}$ longer than twice the third side, find the length of the **smallest side**.",
      "choices": [
        "$22\\text{ cm}$",
        "$24\\text{ cm}$",
        "$25\\text{ cm}$",
        "$23\\text{ cm}$"
      ],
      "answerIndex": 2,
      "solution": "Let $b$ be the third (smallest) side. Then each equal side is $2b + 12$. Set the perimeter equal to $149\\text{ cm}$: $$b + 2(2b + 12) = 149 \\implies 5b + 24 = 149 \\implies 5b = 125 \\implies b = \\mathbf{25\\text{ cm}}$$ Quick check: the two equal sides are $2(25) + 12 = 62\\text{ cm}$ each, and $25 + 62 + 62 = 149\\text{ cm}$.",
      "calculatorTip": "Remember there are **two** equal sides: add $12$ twice ($+24$), then divide $149 - 24 = 125$ by $1 + 2 + 2 = 5$ to get $25$.",
      "trap": "Adding $12$ only once instead of doubling $(2b + 12)$ for both equal sides gives $5b + 12 = 149 \\implies b = 27.4\\text{ cm}$, which is wrong!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-034",
      "number": 34,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Full Axes vs Semi-Axes Ellipse Trap",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q11",
      "prompt": "The lengths of the major and minor axes of an ellipse are $10\\text{ m}$ and $8\\text{ m}$, respectively. Find the **distance between the two foci**.",
      "choices": [
        "$3\\text{ m}$",
        "$5\\text{ m}$",
        "$4\\text{ m}$",
        "$6\\text{ m}$"
      ],
      "answerIndex": 3,
      "solution": "Full major axis $2a = 10 \\implies a = 5\\text{ m}$, and full minor axis $2b = 8 \\implies b = 4\\text{ m}$. For an ellipse, the center-to-focus distance $c$ obeys $c^2 = a^2 - b^2 = 5^2 - 4^2 = 9 \\implies c = 3\\text{ m}$. Because the question asks for the distance **between the two foci**, double $c$: $$2c = 2(3) = \\mathbf{6\\text{ m}}$$",
      "calculatorTip": "Shortcut using full axes directly: $2c = \\sqrt{(2a)^2 - (2b)^2} = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6\\text{ m}$.",
      "trap": "Choice A ($3\\text{ m}$) is only $c$ — the distance from the **center** to one focus — forgetting to multiply by $2$ for the distance between **both** foci!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-035",
      "number": 35,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Interior vs Exterior Polygon Angle",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q14",
      "prompt": "Find the measure of **each interior angle** of a regular $14$-sided polygon, rounded to the nearest tenth of a degree.",
      "choices": [
        "$154.3^\\circ$",
        "$25.7^\\circ$",
        "$128.6^\\circ$",
        "$12.9^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "Each exterior angle of a regular $n$-gon is $\\frac{360^\\circ}{n} = \\frac{360^\\circ}{14} \\approx 25.71^\\circ$. Subtracting from $180^\\circ$ gives each interior angle: $$\\theta = 180^\\circ - \\frac{360^\\circ}{14} = \\frac{(14 - 2) \\cdot 180^\\circ}{14} = \\frac{2{,}160^\\circ}{14} \\approx \\mathbf{154.3^\\circ}$$",
      "calculatorTip": "Fastest keystrokes: `180 - 360/14 = 154.2857° ≈ 154.3°`.",
      "trap": "Choice B ($25.7^\\circ$) is the **exterior** angle $360^\\circ/14$ rather than the interior angle!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-036",
      "number": 36,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "0/0 Limit Using Small-Angle Cosine Expansion",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q17",
      "prompt": "Evaluate the trigonometric limit $$\\lim_{x \\to 0} \\frac{\\cos x - 1}{\\cos 2x - 1}$$",
      "choices": [
        "$1$",
        "$\\frac{1}{4}$",
        "$\\frac{1}{2}$",
        "$\\frac{1}{3}$"
      ],
      "answerIndex": 1,
      "solution": "At $x = 0$ this is $\\frac{0}{0}$. Apply L'Hôpital's Rule twice (or use the small-angle approximation $1 - \\cos(kx) \\approx \\frac{1}{2}k^2 x^2$): $$\\lim_{x \\to 0} \\frac{\\cos x - 1}{\\cos 2x - 1} = \\lim_{x \\to 0} \\frac{-\\sin x}{-2\\sin 2x} = \\lim_{x \\to 0} \\frac{-\\cos x}{-4\\cos 2x} = \\mathbf{\\frac{1}{4}}$$ Equivalently, using $\\cos 2x - 1 = -2\\sin^2 x$ and $\\cos x - 1 = -2\\sin^2(x/2)$ gives $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.",
      "calculatorTip": "Small-angle mental hack: $\\frac{1 - \\cos(ax)}{1 - \\cos(bx)} \\to \\left(\\frac{a}{b}\\right)^2 = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$. Verify in RADIAN mode at $x = 0.001$: gives `0.250000`.",
      "trap": "Choice C ($\\frac{1}{2}$) forgets that $1 - \\cos(kx)$ scales with $k^2$, NOT $k$, so doubling the angle quadruples the denominator!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-037",
      "number": 37,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Delayed-Instant Sliding Ladder Rate",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q19",
      "prompt": "A $15\\text{-ft}$ ladder rests against a vertical wall. Its base starts $10\\text{ ft}$ from the wall and is pushed toward the wall at $\\frac{1}{4}\\text{ ft/s}$. How fast is the top of the ladder moving up the wall **$12\\text{ seconds}$** after pushing begins?",
      "choices": [
        "$0.3212\\text{ ft/s}$",
        "$0.2323\\text{ ft/s}$",
        "$0.1319\\text{ ft/s}$",
        "$0.1234\\text{ ft/s}$"
      ],
      "answerIndex": 2,
      "solution": "After $12\\text{ s}$, the base moves inward by $12 \\times \\frac{1}{4} = 3\\text{ ft}$, so $x = 10 - 3 = 7\\text{ ft}$ and $\\frac{dx}{dt} = -0.25\\text{ ft/s}$. By Pythagoras, the height is $y = \\sqrt{15^2 - 7^2} = \\sqrt{176} \\approx 13.2665\\text{ ft}$. Differentiating $x^2 + y^2 = 15^2$ gives $x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$: $$\\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt} = -\\frac{7}{\\sqrt{176}}(-0.25) = \\frac{1.75}{\\sqrt{176}} \\approx \\mathbf{0.1319\\text{ ft/s}}$$",
      "calculatorTip": "Update $x$ FIRST (`x = 10 - 12*0.25 = 7`), then compute `7 * 0.25 / √(15^2 - 7^2) = 0.13191`.",
      "trap": "Plugging the initial position $x = 10\\text{ ft}$ instead of the position after $12\\text{ s}$ ($x = 7\\text{ ft}$) gives $2.5/\\sqrt{125} = 0.2236\\text{ ft/s}$, which is wrong!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-038",
      "number": 38,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Bayes' Theorem Urn + Source-Key Addition Erratum",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q23 (Source Typo Corrected)",
      "prompt": "Urn A contains $3$ red and $5$ white balls; Urn B contains $2$ red and $1$ white ball; Urn C contains $2$ red and $3$ white balls. An urn is chosen at random and one ball is drawn. Given that the ball is **red**, what is the exact probability that it came from **Urn A**?",
      "choices": [
        "$\\frac{25}{173}$",
        "$\\frac{35}{173}$",
        "$\\frac{55}{173}$",
        "$\\frac{45}{173}$"
      ],
      "answerIndex": 3,
      "solution": "Each urn has equal prior probability $\\frac{1}{3}$, which cancels in Bayes' rule: $$P(A \\mid R) = \\frac{P(R \\mid A)}{P(R \\mid A) + P(R \\mid B) + P(R \\mid C)} = \\frac{\\frac{3}{8}}{\\frac{3}{8} + \\frac{2}{3} + \\frac{2}{5}}$$ Put all three fractions over their common denominator $120$: $\\frac{3}{8} = \\frac{45}{120}$, $\\frac{2}{3} = \\frac{80}{120}$, and $\\frac{2}{5} = \\frac{48}{120}$. Summing the numerators gives $45 + 80 + 48 = 173$, so $$P(A \\mid R) = \\mathbf{\\frac{45}{173}} \\approx 0.2601$$",
      "calculatorTip": "Enter `(3/8) / (3/8 + 2/3 + 2/5)` in fraction mode: your calculator immediately returns exact `45/173`.",
      "trap": "Source-PDF erratum caught by Python: `Math Preboard 5 Q23` mis-added $45 + 80 + 48$ as $170$ and printed `45/170`! Always check fraction sums directly on your calculator: $45 + 80 + 48 = 173$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-039",
      "number": 39,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Volume-to-Surface-Area Rate Link",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q30",
      "prompt": "A spherical balloon is inflated at a constant volume rate of $1\\text{ m}^3/\\text{s}$. Compute the rate of change of its **surface area** at the instant its volume is $113.1\\text{ m}^3$.",
      "choices": [
        "$0.67\\text{ m}^2/\\text{s}$",
        "$1.7\\text{ m}^2/\\text{s}$",
        "$3.7\\text{ m}^2/\\text{s}$",
        "$3.1\\text{ m}^2/\\text{s}$"
      ],
      "answerIndex": 0,
      "solution": "First find the radius $r$ when $V = \\frac{4}{3}\\pi r^3 = 113.1\\text{ m}^3$: $$r = \\left(\\frac{3 \\times 113.1}{4\\pi}\\right)^{1/3} = (27.00)^{1/3} = 3.00\\text{ m}$$ Now relate $\\frac{dA}{dt}$ directly to $\\frac{dV}{dt}$: since $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$ and $\\frac{dA}{dt} = 8\\pi r \\frac{dr}{dt}$, dividing gives the sleek identity $$\\frac{dA}{dt} = \\frac{2}{r}\\frac{dV}{dt} = \\frac{2}{3.00}(1) = \\mathbf{\\frac{2}{3} \\approx 0.67\\text{ m}^2/\\text{s}}$$",
      "calculatorTip": "Lock in the sphere rate shortcut: $\\frac{dA}{dt} = \\frac{2}{r}\\frac{dV}{dt}$. Once you find $r = 3$, just compute `2 / 3 = 0.667`!",
      "trap": "Using the cylinder/cube coefficient instead of $\\frac{2}{r}$ — or forgetting the factor $\\frac{4}{3}$ when solving for $r$ from $V$ — throws off the entire answer.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-040",
      "number": 40,
      "subtopic": "Math Preboards 2–5",
      "category": "Computation",
      "twistType": "Complementary Permutation Exclusion",
      "sourceTag": "Math Preboard 5 (with ans) (1).pdf — Q80",
      "prompt": "In how many ways can $6$ people line up to board a bus if a certain $2$ people among the $6$ **refuse to stand next to each other**?",
      "choices": [
        "$144$",
        "$480$",
        "$560$",
        "$720$"
      ],
      "answerIndex": 1,
      "solution": "Count all possible orderings and subtract the forbidden arrangements where those $2$ people stand together. Total unrestricted lineups $= 6! = 720$. Treating the $2$ people as a single glued block gives $5$ blocks arranged in $5!$ ways, and the pair can swap internally in $2!$ ways: $5! \\times 2! = 120 \\times 2 = 240$. Therefore, allowed lineups $= 720 - 240 = \\mathbf{480}$.",
      "calculatorTip": "Type `6! - 5!*2! = 720 - 240 = 480`. Notice the general rule for $n$ people with $2$ separated is $(n-2)(n-1)! = 4 \\times 120 = 480$.",
      "trap": "Forgetting the internal swap $2!$ subtracts only $120$ (giving $600$), while Choice D ($720$) forgets to subtract the adjacent cases at all!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Preboards 2–5"
      ]
    },
    {
      "id": "tgmp-041",
      "number": 41,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Numerical Methods Alternate Names & Interval Reduction",
      "sourceTag": "MATH-OBJECTIVES (1).pdf — Q28, Q47, Q58 & Q60",
      "prompt": "In numerical methods terminology, the **Bisection method** shrinks the root-bracketing interval by what percentage on every iteration (also earning it the nickname **binary chopping**), and what are the classical alternate names for the **Jacobi** and **Gauss–Seidel** methods, respectively?",
      "choices": [
        "$25\\%$ per step; Successive displacement and Simultaneous displacement",
        "$30\\%$ per step; Forward elimination and Backward substitution",
        "$50\\%$ per step; Simultaneous displacement (Jacobi) and Successive displacement (Gauss–Seidel)",
        "$40\\%$ per step; Tangent method and Chord method"
      ],
      "answerIndex": 2,
      "solution": "Each step of the **Bisection method** (based on **Bolzano's theorem** / Intermediate Value Theorem, also called **binary chopping**) cuts the search bracket exactly in half — a **$50\\%$ reduction per iteration**. For linear systems, **Jacobi's method** updates every unknown together at the end of a sweep (**simultaneous displacement**), whereas **Gauss–Seidel** updates each unknown immediately inside the sweep (**successive displacement**).",
      "calculatorTip": "Clean name pairs: **Bisection = Binary Chopping ($50\\%$ cut)**; **Newton–Raphson = Tangent method**; **Jacobi = Simultaneous displacement**; **Gauss–Seidel = Successive displacement**!",
      "trap": "Choice A swaps **simultaneous** (Jacobi) and **successive** (Gauss–Seidel) — remember **S-S**: Gauss–**S**eidel = **S**uccessive displacement!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-042",
      "number": 42,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Derivative Flips Function Symmetry",
      "sourceTag": "MATH-OBJECTIVES (1).pdf — Q2",
      "prompt": "A differentiable function satisfies $f(t) = f(-t)$ for all $t$ (even symmetry). What type of symmetry does its **first derivative $f'(t)$** possess?",
      "choices": [
        "Even symmetry",
        "Rotational symmetry",
        "Quarter-wave symmetry",
        "Odd symmetry"
      ],
      "answerIndex": 3,
      "solution": "Differentiate both sides of $f(-t) = f(t)$ with respect to $t$ using the chain rule: $$-f'(-t) = f'(t) \\implies f'(-t) = -f'(t)$$ That is the exact definition of **odd symmetry**. Everyday test: $f(t) = t^2$ or $\\cos t$ is even, and its derivative $f'(t) = 2t$ or $-\\sin t$ is **odd**!",
      "calculatorTip": "Test on the simplest even function $f(t) = t^2$: its derivative is $f'(t) = 2t$, which is clearly **odd**.",
      "trap": "Students who glance quickly see $f(t) = f(-t)$ and grab Choice A (even symmetry), missing the tiny prime mark on **$f'(t)$**!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-043",
      "number": 43,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Kurtosis Value of Normal Distribution",
      "sourceTag": "MATH-OBJECTIVES (1).pdf — Q18",
      "prompt": "What is the **kurtosis** (fourth standardized moment $\\mu_4 / \\sigma^4$, non-excess definition) of a normal (mesokurtic) distribution?",
      "choices": [
        "$3$",
        "$0$",
        "$1$",
        "$2$"
      ],
      "answerIndex": 0,
      "solution": "By standard mathematical definition, kurtosis is the fourth standardized moment $\\beta_2 = \\frac{E[(X - \\mu)^4]}{\\sigma^4}$. For any normal distribution, this equals exactly **$3$** (called **mesokurtic**). Distributions with kurtosis $> 3$ have heavier tails/sharper peaks (leptokurtic), and $< 3$ have lighter tails (platykurtic).",
      "calculatorTip": "Remember the pair: standard normal **skewness = $0$**, standard normal **kurtosis = $3$** (and **excess kurtosis** $= \\text{kurtosis} - 3 = 0$).",
      "trap": "Choice B ($0$) is the **excess** kurtosis (or the skewness), whereas textbook/PRC questions asking plainly for 'kurtosis of a normal distribution' test the exact moment value **$3$**!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-044",
      "number": 44,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Paired vs Unpaired t-Test Degrees of Freedom",
      "sourceTag": "MATH-OBJECTIVES (1).pdf — Q24",
      "prompt": "A **paired $t$-test** analyzes $7$ matched pairs of before-and-after measurements. How many degrees of freedom ($df$) does the $t$-distribution have?",
      "choices": [
        "$16$ degrees of freedom",
        "$6$ degrees of freedom",
        "$12$ degrees of freedom",
        "$5$ degrees of freedom"
      ],
      "answerIndex": 1,
      "solution": "In a **paired $t$-test**, you first subtract each pair ($d_i = x_i - y_i$) to create a single sample of $n = 7$ differences. A one-sample $t$-test on $n$ differences has $df = n - 1 = 7 - 1 = \\mathbf{6}$ degrees of freedom.",
      "calculatorTip": "Paired $t$-test: $n$ pairs $\\implies df = n - 1 = 6$. (By contrast, two **independent** samples of size $7$ each would have $df = 7 + 7 - 2 = 12$.)",
      "trap": "Choice C ($12$) mistakenly applies the independent two-sample formula $n_1 + n_2 - 2$ to paired measurements!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-045",
      "number": 45,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Secant Method Superlinear Convergence Order",
      "sourceTag": "MATH-OBJECTIVES (1).pdf — Q31",
      "prompt": "What is the **order of convergence** of the Secant Method for finding a simple root of a smooth nonlinear equation?",
      "choices": [
        "$1.50$",
        "$1.26$",
        "$1.62$",
        "$2.00$"
      ],
      "answerIndex": 2,
      "solution": "The Secant Method replaces the exact derivative in Newton–Raphson with a finite difference between the last two iterates. Its theoretical order of convergence equals the **golden ratio**: $$\\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618 \\approx \\mathbf{1.62}$$ Because $1 < 1.62 < 2$, Secant convergence is **superlinear** — faster than Bisection ($1.0$) and slightly slower per step than Newton–Raphson ($2.0$).",
      "calculatorTip": "Ladder of root-finding orders: **Bisection = $1.00$** (linear) $<$ **Secant = $1.62$** (golden ratio) $<$ **Newton–Raphson = $2.00$** (quadratic).",
      "trap": "Don't confuse Secant ($1.62$, superlinear) with Newton–Raphson ($2.00$, quadratic, Choice D). Also note `MATH-OBJECTIVES (1).pdf` casually calls it 'region of convergence', meaning order of convergence.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-046",
      "number": 46,
      "subtopic": "Math Terms & Objectives",
      "category": "Computation",
      "twistType": "Poisson At-Most-One Tail Probability",
      "sourceTag": "MATH-OBJECTIVES (1).pdf — Q57",
      "prompt": "Incoming calls at a telephone inquiry desk follow a Poisson distribution with an average of $\\lambda = 5$ calls per $10\\text{-minute}$ interval. What is the probability of receiving **at most one call** during a $10\\text{-minute}$ period?",
      "choices": [
        "$0.0755$",
        "$0.1091$",
        "$0.8333$",
        "$0.0404$"
      ],
      "answerIndex": 3,
      "solution": "In a Poisson distribution with mean $\\lambda = 5$, $P(X = k) = \\frac{e^{-\\lambda}\\lambda^k}{k!}$. Receiving **at most one** call means $X = 0$ or $X = 1$: $$P(X \\le 1) = P(0) + P(1) = e^{-5}\\left(\\frac{5^0}{0!} + \\frac{5^1}{1!}\\right) = e^{-5}(1 + 5) = 6e^{-5} \\approx \\mathbf{0.0404}$$",
      "calculatorTip": "Type `6 * e^(-5) = 0.040428 ≈ 0.0404` directly!",
      "trap": "Remember 'at most one' includes **$0$ calls** as well as $1$ call! Computing only $P(X = 1) = 5e^{-5} = 0.0337$ misses the zero-call case.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-047",
      "number": 47,
      "subtopic": "Math Terms & Objectives",
      "category": "Computation",
      "twistType": "Pythagorean Identity Rewrite",
      "sourceTag": "MATH-RELATED-TERMS.pdf — Q4",
      "prompt": "Simplify the trigonometric expression $(1 + \\tan x)(1 - \\tan x)$ in terms of $\\sec x$.",
      "choices": [
        "$2 - \\sec^2 x$",
        "$\\sec^2 x - 2$",
        "$\\sec x + \\tan x$",
        "$\\cos 2x + \\tan 2x$"
      ],
      "answerIndex": 0,
      "solution": "First multiply as a difference of squares: $(1 + \\tan x)(1 - \\tan x) = 1 - \\tan^2 x$. Now apply the Pythagorean identity $1 + \\tan^2 x = \\sec^2 x \\implies \\tan^2 x = \\sec^2 x - 1$: $$1 - (\\sec^2 x - 1) = \\mathbf{2 - \\sec^2 x}$$",
      "calculatorTip": "Quick numeric check at $x = 45^\\circ$: $(1+1)(1-1) = 0$; Choice A gives $2 - (\\sqrt{2})^2 = 0$, while Choice B also gives $0$ at $45^\\circ$ — so test $x = 0^\\circ$ too: LHS $= 1$, Choice A $= 2 - 1 = 1$, Choice B $= 1 - 2 = -1$!",
      "trap": "Dropping the parentheses in $1 - (\\sec^2 x - 1)$ writes $1 - \\sec^2 x - 1 = -\\sec^2 x$ instead of $2 - \\sec^2 x$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-048",
      "number": 48,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Oblate vs Prolate Spheroid Axis",
      "sourceTag": "MATH-RELATED-TERMS.pdf — Q6 & Q7",
      "prompt": "When an ellipse is rotated about its **shorter (minor) axis**, the resulting 3D solid is called an **oblate** spheroid. What is it called when the ellipse is rotated about its **longer (major) axis**?",
      "choices": [
        "Oblate spheroid",
        "Prolate spheroid",
        "Hyperboloid of one sheet",
        "Elliptic paraboloid"
      ],
      "answerIndex": 1,
      "solution": "Rotating an ellipse about its **longer (major) axis** stretches it into a football/rugby-ball shape called a **prolate spheroid**. Rotating it about its **shorter (minor) axis** flattens it into a pumpkin/Earth shape called an **oblate spheroid**.",
      "calculatorTip": "Memory hook: **Pro**late = **Pro** football (spun along its **longer** axis); **Ob**late = **O**range/Earth flattened at the poles (spun along its **shorter** axis).",
      "trap": "Reversing shorter vs. longer axis is the #1 error on this frequent REE terms question — picture Earth (oblate, short polar axis) vs. a football (prolate, long axis)!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-049",
      "number": 49,
      "subtopic": "Math Terms & Objectives",
      "category": "Computation",
      "twistType": "Polar Four-Leaved Rose One-Petal Area",
      "sourceTag": "MATH-RELATED-TERMS.pdf — Q20",
      "prompt": "Find the area enclosed inside **one petal** of the four-leaved rose $r = \\sin 2\\theta$.",
      "choices": [
        "$\\frac{\\pi}{4}$",
        "$\\frac{\\pi}{6}$",
        "$\\frac{\\pi}{8}$",
        "$\\frac{\\pi}{2}$"
      ],
      "answerIndex": 2,
      "solution": "One full petal is traced as $2\\theta$ runs from $0$ to $\\pi$, meaning $\\theta$ runs from $0$ to $\\frac{\\pi}{2}$. Using the polar area integral $A = \\frac{1}{2}\\int r^2\\,d\\theta$: $$A = \\frac{1}{2}\\int_0^{\\pi/2} \\sin^2(2\\theta)\\,d\\theta = \\frac{1}{2}\\int_0^{\\pi/2} \\frac{1 - \\cos 4\\theta}{2}\\,d\\theta = \\frac{1}{4}\\left[\\theta - \\frac{\\sin 4\\theta}{4}\\right]_0^{\\pi/2} = \\mathbf{\\frac{\\pi}{8}}$$",
      "calculatorTip": "Shortcut for any rose $r = a\\sin(k\\theta)$ or $a\\cos(k\\theta)$: **one petal area** $= \\frac{\\pi a^2}{4k}$. Here $a = 1, k = 2 \\implies \\frac{\\pi}{8}$!",
      "trap": "Choice D ($\\frac{\\pi}{2}$) is the total area of **all four** petals combined ($4 \\times \\frac{\\pi}{8}$), not a single petal!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-050",
      "number": 50,
      "subtopic": "Math Terms & Objectives",
      "category": "Computation",
      "twistType": "Variable-Limit Double Integral",
      "sourceTag": "MATH-RELATED-TERMS.pdf — Q22",
      "prompt": "Evaluate the iterated double integral $$\\int_0^2 \\int_{2y}^{3y} \\frac{1}{x - y}\\,dx\\,dy$$",
      "choices": [
        "$\\ln 3$",
        "$\\ln 2$",
        "$\\ln 8$",
        "$\\ln 4$"
      ],
      "answerIndex": 3,
      "solution": "Integrate the inner integral with respect to $x$ first (holding $y$ constant): $$\\int_{2y}^{3y} \\frac{dx}{x - y} = \\Big[\\ln(x - y)\\Big]_{x=2y}^{x=3y} = \\ln(2y) - \\ln(y) = \\ln\\!\\left(\\frac{2y}{y}\\right) = \\ln 2$$ Notice $y$ cancels completely! Now integrate the constant $\\ln 2$ over $y$ from $0$ to $2$: $$\\int_0^2 (\\ln 2)\\,dy = 2\\ln 2 = \\ln(2^2) = \\mathbf{\\ln 4}$$",
      "calculatorTip": "Don't panic over $y = 0$ in the denominator — the inner integral simplifies cleanly to the constant $\\ln 2$ before the outer bounds even apply!",
      "trap": "Choice B ($\\ln 2$) forgets to complete the outer integral $\\int_0^2 dy = 2$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-051",
      "number": 51,
      "subtopic": "Math Terms & Objectives",
      "category": "Computation",
      "twistType": "Family of Parabolas ODE + PB4 Sign-Swap Alert",
      "sourceTag": "MATH-RELATED-TERMS.pdf — Q23 & Math Preboard 4 Q5",
      "prompt": "What is the differential equation of the family of parabolas having their vertices at the origin and their foci on the $x$-axis?",
      "choices": [
        "$2x\\,dy - y\\,dx = 0$",
        "$2y\\,dx - x\\,dy = 0$",
        "$2x\\,dx - y\\,dy = 0$",
        "$x\\,dy + y\\,dx = 0$"
      ],
      "answerIndex": 0,
      "solution": "Every parabola with vertex at $(0,0)$ and focus on the $x$-axis has equation $y^2 = 4ax$. Differentiate with respect to $x$: $2y\\,dy = 4a\\,dx$. Eliminate the arbitrary parameter $4a = \\frac{y^2}{x}$: $$2y\\,dy = \\frac{y^2}{x}\\,dx \\implies \\mathbf{2x\\,dy - y\\,dx = 0}$$",
      "calculatorTip": "Isolate the constant first (`y^2/x = 4a`), then differentiate using the quotient rule: $\\frac{x(2y\\,dy) - y^2\\,dx}{x^2} = 0 \\implies 2x\\,dy - y\\,dx = 0$!",
      "trap": "Source-PDF erratum alert: `Math Preboard 4 Q5` omitted `2x dy - y dx = 0` and wrongly keyed Choice C (`2x dx - y dy = 0`), which integrates to hyperbolas $x^2 - y^2/2 = C$! Always check by separating variables.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-052",
      "number": 52,
      "subtopic": "Math Terms & Objectives",
      "category": "Computation",
      "twistType": "Complex Power & Principal Value of -i^i",
      "sourceTag": "MATH-RELATED-TERMS.pdf — Q29 & Q49",
      "prompt": "Compute the principal value of $-i^i$ (meaning $-(i^i)$, using $i = e^{i\\pi/2}$) and also evaluate $(1 + i)^{10}$.",
      "choices": [
        "$-4.81$ and $-32i$",
        "$-0.21$ and $32i$",
        "$0.21$ and $32i$",
        "$-0.21$ and $-16i$"
      ],
      "answerIndex": 1,
      "solution": "First, write $i = e^{i\\pi/2}$, so $i^i = (e^{i\\pi/2})^i = e^{i^2\\pi/2} = e^{-\\pi/2} \\approx 0.2079$. Applying the leading minus sign gives $-(i^i) = -e^{-\\pi/2} \\approx \\mathbf{-0.21}$. Second, compute $(1 + i)^2 = 1 + 2i - 1 = 2i$, so $$(1 + i)^{10} = \\big((1 + i)^2\\big)^5 = (2i)^5 = 32 i^5 = \\mathbf{32i}$$",
      "calculatorTip": "Watch operator precedence: `-i^i` means `-(i^i) = -e^(-π/2) ≈ -0.2079`, NOT `(-i)^i = e^(+π/2) ≈ +4.81`! And squaring $(1+i)$ first turns a 10th power into easy $(2i)^5$.",
      "trap": "Choice A mixes up $-(i^i)$ with $-(-i)^i = -4.81$ and misses $i^5 = +i$ (not $-i$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-053",
      "number": 53,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Concentric-Circle Region Naming",
      "sourceTag": "MATH-TERMS.docx — Q7 & Q44",
      "prompt": "In plane geometry, what is the exact mathematical name for the flat ring-shaped region bounded between **two concentric circles** of different radii?",
      "choices": [
        "Circular sector",
        "Circular segment",
        "Annulus",
        "Lune"
      ],
      "answerIndex": 2,
      "solution": "An **annulus** (from the Latin word for 'little ring') is the plane region lying between two concentric circles of radii $R$ and $r$, with area $A = \\pi(R^2 - r^2)$. By contrast, a **sector** is a pie slice bounded by two radii and an arc, a **segment** is cut off by a straight chord, and a **lune** lies between two intersecting arcs.",
      "calculatorTip": "Area of an annulus $= \\pi(R^2 - r^2) = \\pi(R + r)(R - r)$, which is also the cross-sectional area of a hollow pipe or cable sheath!",
      "trap": "Don't pick informal words like 'washer' or 'ring' when the formal geometric term **annulus** is listed!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-054",
      "number": 54,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "First vs Second Proposition of Pappus",
      "sourceTag": "MATH-TERMS.docx — Q35",
      "prompt": "'The **volume** of any solid of revolution equals the generating plane area multiplied by the circumference traced by the centroid of that area.' Which theorem states this?",
      "choices": [
        "First Proposition of Pappus",
        "Cavalieri's Principle",
        "Simpson's Rule",
        "Second Proposition of Pappus"
      ],
      "answerIndex": 3,
      "solution": "The **Second Proposition of Pappus** gives the **volume** of revolution: $V = A \\cdot (2\\pi \\bar{r})$. The **First Proposition of Pappus** gives the **surface area** of revolution of a generating curve: $S = L \\cdot (2\\pi \\bar{r})$.",
      "calculatorTip": "Dimension order matches theorem number: **1st** Proposition = 1D curve $\\to$ Surface Area ($S = 2\\pi\\bar{r}L$); **2nd** Proposition = 2D area $\\to$ Volume ($V = 2\\pi\\bar{r}A$).",
      "trap": "Choice A (First Proposition) is the single most common swap — remember **1st = length/surface**, **2nd = area/volume**!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-055",
      "number": 55,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Triangle Centers — Medians vs Altitudes vs Bisectors",
      "sourceTag": "MATH-TERMS.docx — Q39–Q41",
      "prompt": "In any triangle, the three **altitudes** intersect at a single point called the ______, whereas the three **angle bisectors** intersect at the ______.",
      "choices": [
        "orthocenter; incenter",
        "centroid; circumcenter",
        "circumcenter; orthocenter",
        "incenter; centroid"
      ],
      "answerIndex": 0,
      "solution": "Keep all four classical triangle centers straight: **Altitudes** (perpendicular heights) meet at the **orthocenter** ('ortho' = right angle); **Angle bisectors** meet at the **incenter** (center of the inscribed circle); **Medians** meet at the **centroid** (center of mass); **Perpendicular bisectors of sides** meet at the **circumcenter** (center of the circumscribed circle).",
      "calculatorTip": "4-letter memory map: **A-O** (Altitudes $\\to$ Orthocenter), **AB-I** (Angle Bisectors $\\to$ Incenter), **M-C** (Medians $\\to$ Centroid), **PB-CC** (Perp. Bisectors $\\to$ Circumcenter).",
      "trap": "Don't confuse **altitudes** (orthogonal drops from vertices $\\to$ orthocenter) with **perpendicular bisectors** (orthogonal drops from midpoints $\\to$ circumcenter)!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-056",
      "number": 56,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Orthogonal vs Isogonal Trajectories",
      "sourceTag": "MATH-TERMS.docx — Q75",
      "prompt": "A family of curves that intersects every member of a given family of curves at a constant angle **other than $90^\\circ$** (for example, $45^\\circ$) is called:",
      "choices": [
        "Orthogonal trajectories",
        "Isogonal trajectories",
        "Conjugate curves",
        "Evolute trajectories"
      ],
      "answerIndex": 1,
      "solution": "**Isogonal trajectories** ('iso' = equal, 'gon' = angle) cut every curve of a given family at the same constant angle $\\alpha$. **Orthogonal trajectories** are simply the special case where that constant angle is exactly $\\alpha = 90^\\circ$ (such as electric field lines cutting equipotential curves at right angles).",
      "calculatorTip": "Word roots solve it instantly: **iso-gonal** = equal angle (any constant $\\alpha$); **ortho-gonal** = right angle ($90^\\circ$ only).",
      "trap": "Choice A (orthogonal trajectories) applies ONLY to $90^\\circ$ intersections, not to angles less than $90^\\circ$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-057",
      "number": 57,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Epicycloid vs Hypocycloid vs Helix",
      "sourceTag": "MATH-TERMS.docx — Q22 & Q77",
      "prompt": "What curve is traced by a fixed point on the rim of a circle that rolls **externally** without slipping along the outside of another fixed circle?",
      "choices": [
        "Hypocycloid",
        "Cycloid",
        "Epicycloid",
        "Helix"
      ],
      "answerIndex": 2,
      "solution": "Rolling a circle **outside** (on top of) another circle traces an **epicycloid** ('epi' = upon/outside; when both circles have equal radii, the epicycloid is a **cardioid**). Rolling **inside** a larger circle traces a **hypocycloid** ('hypo' = under/inside), rolling along a **straight line** traces a **cycloid**, and spiraling along a cylinder traces a **helix**.",
      "calculatorTip": "Greek prefixes: **Epi-** = external/outside; **Hypo-** = internal/inside; plain **Cycloid** = flat straight line.",
      "trap": "Choice A (hypocycloid) rolls along the **interior** of the fixed circle rather than externally.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-058",
      "number": 58,
      "subtopic": "Math Terms & Objectives",
      "category": "Concept/Twist",
      "twistType": "Determinant Row/Column Scaling",
      "sourceTag": "MATH-TERMS.docx — Q54",
      "prompt": "If every element of a **single column** (or a single row) of an $n \\times n$ square matrix $A$ is multiplied by a scalar $m$, what happens to $\\det(A)$?",
      "choices": [
        "It remains unchanged",
        "It is multiplied by $m^n$",
        "It is divided by $m$",
        "It is multiplied by $m$"
      ],
      "answerIndex": 3,
      "solution": "A determinant is linear in each individual row or column. Scaling just **one** column (or one row) by $m$ multiplies the determinant by **$m$**. By contrast, multiplying the **entire** $n \\times n$ matrix $A$ by $m$ scales all $n$ rows, giving $\\det(mA) = m^n \\det(A)$.",
      "calculatorTip": "Check on a $2\\times 2$ matrix: $\\det\\!\\begin{bmatrix}m & 0\\\\0 & 1\\end{bmatrix} = m$ (one column scaled $\\to \\times m$), whereas $\\det\\!\\begin{bmatrix}m & 0\\\\0 & m\\end{bmatrix} = m^2$ (whole matrix scaled $\\to \\times m^n$).",
      "trap": "Choice B ($m^n$) applies when you multiply the **entire matrix** ($mA$), NOT when you scale only a single row or column!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Terms & Objectives"
      ]
    },
    {
      "id": "tgmp-059",
      "number": 59,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Triangular Number Arithmetic Series",
      "sourceTag": "LOOKSFAM.pdf P1 & REE-MATH-MOST-COMMON P330 — Q16",
      "prompt": "In a stacked pile of logs, each layer contains one more log than the layer directly above it, and the top layer has just $1$ log. If there are **$105$ logs** in total, how many layers are in the pile?",
      "choices": [
        "$14$",
        "$12$",
        "$13$",
        "$15$"
      ],
      "answerIndex": 0,
      "solution": "The log counts form the arithmetic series $1 + 2 + 3 + \\cdots + n = \\frac{n(n+1)}{2}$. Set this equal to $105$: $$\\frac{n(n+1)}{2} = 105 \\implies n^2 + n - 210 = 0 \\implies (n + 15)(n - 14) = 0$$ Taking the positive root gives **$n = 14$ layers** (check: $14 \\times 15 / 2 = 105$).",
      "calculatorTip": "Fast check: multiply $105 \\times 2 = 210$, then spot two consecutive integers whose product is $210$: $14 \\times 15 = 210 \\implies n = 14$!",
      "trap": "Choice D ($15$) picks the larger factor $n + 1$ instead of $n$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-060",
      "number": 60,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Finite vs Infinite Rebound Geometric Sum",
      "sourceTag": "LOOKSFAM.pdf P1 & UG-KASAMA-EE-NA.pdf P1 — Q5",
      "prompt": "A rubber ball is dropped from a height of $18\\text{ m}$. On each rebound it rises to $\\frac{2}{3}$ of the height from which it last fell. What total distance has it traveled at the instant it strikes the ground for the **$5\\text{th}$ time**?",
      "choices": [
        "$73.73\\text{ m}$",
        "$75.78\\text{ m}$",
        "$90.00\\text{ m}$",
        "$81.33\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Before the $5\\text{th}$ strike, the ball makes $1$ initial drop of $18\\text{ m}$ plus **$4$ complete up-and-down bounce loops** starting at rebound height $18 \\times \\frac{2}{3} = 12\\text{ m}$: $$D_5 = 18 + 2\\left[12 + 12\\left(\\frac{2}{3}\\right) + 12\\left(\\frac{2}{3}\\right)^2 + 12\\left(\\frac{2}{3}\\right)^3\\right] = 18 + 24\\cdot\\frac{1 - (2/3)^4}{1 - 2/3}$$ $$D_5 = 18 + 72\\left(1 - \\frac{16}{81}\\right) = 18 + 72\\left(\\frac{65}{81}\\right) = 18 + 57.778 = \\mathbf{75.78\\text{ m}}$$",
      "calculatorTip": "Remember: $k\\text{th}$ strike has **$k - 1$** bounce loops! Type `18 + 2*12*(1 - (2/3)^4)/(1 - 2/3) = 75.78`. (Total distance to rest is `18*(1+2/3)/(1-2/3) = 90 m`.)",
      "trap": "Choice C ($90\\text{ m}$) is the total infinite distance until the ball comes completely to rest — NOT the $5\\text{th}$ strike! Also don't use $5$ loops instead of $4$ (which gives $80.52\\text{ m}$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-061",
      "number": 61,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Binomial Fewer-Than-2 Cancellations",
      "sourceTag": "LOOKSFAM.pdf P1 & REE-MATH-MOST-COMMON P154 — Q7",
      "prompt": "At a hotel, $20\\%$ of reservations are canceled at the last minute. Out of $4$ independent reservations, what is the probability that **fewer than $2$** reservations are canceled?",
      "choices": [
        "$0.4096$",
        "$0.6498$",
        "$0.8192$",
        "$0.5629$"
      ],
      "answerIndex": 2,
      "solution": "With $n = 4$ and $p = 0.20$ ($q = 0.80$), **fewer than $2$** means $0$ or $1$ cancellation: $$P(X = 0) = \\binom{4}{0}(0.2)^0(0.8)^4 = 0.4096$$ $$P(X = 1) = \\binom{4}{1}(0.2)^1(0.8)^3 = 4(0.2)(0.512) = 0.4096$$ Adding both gives $P(X < 2) = 0.4096 + 0.4096 = \\mathbf{0.8192}$.",
      "calculatorTip": "Neat coincidence here: $P(0)$ and $P(1)$ are both exactly `0.4096`, so `fewer than 2` is just `2 * 0.4096 = 0.8192`!",
      "trap": "Choice A ($0.4096$) is ONLY the probability of **zero** cancellations ($P(X = 0)$), omitting $X = 1$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-062",
      "number": 62,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Two-Bus Opposite-Direction Meeting Distance",
      "sourceTag": "LOOKSFAM.pdf P1 & REE-MATH-MOST-COMMON P185 — Q9",
      "prompt": "A bus leaves Manila at 12:00 noon for Baguio ($250\\text{ km}$ away) averaging $55\\text{ kph}$. At the exact same time, another bus leaves Baguio for Manila averaging $65\\text{ kph}$. At what distance **from Manila** will the two buses meet?",
      "choices": [
        "$135.42\\text{ km}$",
        "$129.24\\text{ km}$",
        "$120.76\\text{ km}$",
        "$114.58\\text{ km}$"
      ],
      "answerIndex": 3,
      "solution": "Their closing speed is $55 + 65 = 120\\text{ kph}$, so they meet after $t = \\frac{250}{120} = \\frac{25}{12}\\text{ hours}$ (2 hours and 5 minutes, i.e., **2:05 PM**). Distance traveled by the Manila bus is: $$d_{\\text{Manila}} = 55 \\times \\frac{25}{12} = \\frac{1{,}375}{12} \\approx \\mathbf{114.58\\text{ km}}$$",
      "calculatorTip": "Proportional split shortcut: $d_{\\text{Manila}} = 250 \\times \\frac{55}{55 + 65} = 114.58\\text{ km}$!",
      "trap": "Choice A ($135.42\\text{ km}$) is the distance measured **from Baguio** ($65 \\times 25/12$), NOT from Manila!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-063",
      "number": 63,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Ancestors Geometric Series Excludes Self",
      "sourceTag": "LOOKSFAM.pdf P1 & REE-MATH-MOST-COMMON P207 — Q36",
      "prompt": "Consider a set of identical triplets tracing their family tree back **$11$ generations** (parents = 1st generation back, grandparents = 2nd, and so on). Assuming no duplication in the lineage, how many total **ancestors** do they have across those $11$ generations?",
      "choices": [
        "$4{,}094$",
        "$4{,}095$",
        "$2{,}046$",
        "$4{,}096$"
      ],
      "answerIndex": 0,
      "solution": "Because triplets share the exact same parents and lineage, the number of ancestors is $2$ in generation $1$, $4$ in generation $2$, $\\dots$, and $2^{11}$ in generation $11$: $$S_{11} = 2 + 4 + 8 + \\cdots + 2^{11} = 2\\cdot\\frac{2^{11} - 1}{2 - 1} = 2(2{,}048 - 1) = \\mathbf{4{,}094}$$",
      "calculatorTip": "Formula: $2^{n+1} - 2 = 2^{12} - 2 = 4{,}096 - 2 = 4{,}094$. Don't multiply by $3$ — triplets share the same family tree!",
      "trap": "Choice B ($4{,}095 = 2^{12} - 1$) wrongly counts `1` for generation $0$ (the person themselves), which is NOT an ancestor! Even some circulating solution sheets print $4{,}095$ by mistake.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-064",
      "number": 64,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Arithmetic Series of Odd Integers",
      "sourceTag": "LOOKSFAM.pdf P1 — Progression/Sequence",
      "prompt": "Find the **sum of all odd integers** strictly between $100$ and $1{,}000$.",
      "choices": [
        "$247{,}000$",
        "$247{,}500$",
        "$248{,}000$",
        "$250{,}000$"
      ],
      "answerIndex": 1,
      "solution": "The odd integers between $100$ and $1{,}000$ run from $a_1 = 101$ to $a_n = 999$ with common difference $d = 2$. Count the terms: $n = \\frac{999 - 101}{2} + 1 = 450$. Apply the arithmetic sum formula: $$S = \\frac{n}{2}(a_1 + a_n) = \\frac{450}{2}(101 + 999) = 225 \\times 1{,}100 = \\mathbf{247{,}500}$$",
      "calculatorTip": "Even faster using the sum of odd numbers $= k^2$: odds up to $999$ ($500^2 = 250{,}000$) minus odds up to $99$ ($50^2 = 2{,}500$) $= 247{,}500$!",
      "trap": "Choice D ($250{,}000$) is the sum of ALL odd integers from $1$ to $999$, forgetting to subtract the $50$ odd integers below $100$ ($2{,}500$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-065",
      "number": 65,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Infinite Nested Midpoint Squares Area & Perimeter",
      "sourceTag": "LOOKSFAM.pdf P1 — Unlimited Squares",
      "prompt": "A square has side length $8\\text{ cm}$. A second square is formed by joining the midpoints of its sides, a third by joining the midpoints of the second, and so on **infinitely**. Find the sum of the **areas** AND the sum of the **perimeters** of all the squares.",
      "choices": [
        "Area $= 128\\text{ cm}^2$, Perimeter $= 64.00\\text{ cm}$",
        "Area $= 96\\text{ cm}^2$, Perimeter $= 109.25\\text{ cm}$",
        "Area $= 128\\text{ cm}^2$, Perimeter $= 109.25\\text{ cm}$",
        "Area $= 256\\text{ cm}^2$, Perimeter $= 128.00\\text{ cm}$"
      ],
      "answerIndex": 2,
      "solution": "Joining midpoints cuts each side length by $r_P = \\frac{1}{\\sqrt{2}}$ and each area by $r_A = \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = \\frac{1}{2}$. Starting from $A_1 = 8^2 = 64\\text{ cm}^2$ and $P_1 = 4(8) = 32\\text{ cm}$: $$S_A = \\frac{64}{1 - \\frac{1}{2}} = \\mathbf{128\\text{ cm}^2}, \\qquad S_P = \\frac{32}{1 - \\frac{1}{\\sqrt{2}}} = \\frac{32}{0.29289} \\approx \\mathbf{109.25\\text{ cm}}$$",
      "calculatorTip": "Lock in the two infinite ratios for nested midpoint squares: **Area doubles** ($S_A = 2A_1$), while **Perimeter multiplies by $\\frac{1}{1 - 1/\\sqrt{2}} = 2 + \\sqrt{2} \\approx 3.4142$** ($32 \\times 3.4142 = 109.25\\text{ cm}$)!",
      "trap": "Choice A wrongly uses $r = 1/2$ for perimeter as well as area — side lengths shrink by $1/\\sqrt{2}$, NOT $1/2$!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-066",
      "number": 66,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "AM-GM-HM Exact Identity",
      "sourceTag": "LOOKSFAM.pdf P1 & UG-KASAMA-EE-NA.pdf P3 — Q19",
      "prompt": "The geometric mean (GM) and arithmetic mean (AM) of two positive numbers are $8$ and $10$, respectively. What is their **harmonic mean (HM)**?",
      "choices": [
        "$8.4$",
        "$4.4$",
        "$5.4$",
        "$6.4$"
      ],
      "answerIndex": 3,
      "solution": "For any two positive numbers $a$ and $b$, $\\text{AM} = \\frac{a+b}{2}$, $\\text{GM} = \\sqrt{ab}$, and $\\text{HM} = \\frac{2ab}{a+b}$, which ALWAYS obey the exact identity $\\text{GM}^2 = \\text{AM} \\times \\text{HM}$. Solving for HM: $$\\text{HM} = \\frac{\\text{GM}^2}{\\text{AM}} = \\frac{8^2}{10} = \\frac{64}{10} = \\mathbf{6.4}$$",
      "calculatorTip": "You never need to solve for $a$ and $b$ separately! Just apply `HM = GM^2 / AM = 64 / 10 = 6.4` and check that $\\text{HM} \\le \\text{GM} \\le \\text{AM}$ ($6.4 < 8 < 10$).",
      "trap": "Choice A ($8.4$) breaks the universal inequality $\\text{HM} \\le \\text{GM} \\le \\text{AM}$ — the harmonic mean can NEVER exceed the geometric mean!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-067",
      "number": 67,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Complex-Plane Polygon Shoelace Area",
      "sourceTag": "UG-KASAMA-EE-NA.pdf P1 — Q3",
      "prompt": "Find the area of the polygon in the complex plane whose consecutive vertices are $2 + 3i$, $3 + i$, $-2 - 4i$, $-4 - i$, and $-1 + 2i$.",
      "choices": [
        "$\\frac{47}{2}$",
        "$\\frac{57}{2}$",
        "$\\frac{37}{2}$",
        "$\\frac{27}{2}$"
      ],
      "answerIndex": 0,
      "solution": "Convert each complex vertex $x + yi$ into coordinates $(2,3), (3,1), (-2,-4), (-4,-1), (-1,2)$ in order around the perimeter and apply the Shoelace Formula $A = \\frac{1}{2}\\left|\\sum (x_k y_{k+1} - y_k x_{k+1})\\right|$: Downward products: $2(1) + 3(-4) + (-2)(-1) + (-4)(2) + (-1)(3) = 2 - 12 + 2 - 8 - 3 = -19$. Upward products: $3(3) + 1(-2) + (-4)(-4) + (-1)(-1) + 2(2) = 9 - 2 + 16 + 1 + 4 = 28$. Therefore: $$A = \\frac{1}{2}\\left|-19 - 28\\right| = \\mathbf{\\frac{47}{2}}$$",
      "calculatorTip": "Always trace vertices in strict **clockwise or counterclockwise** order (plotting a quick 5-second sketch prevents self-crossing ties) and close the loop back to $(2, 3)$!",
      "trap": "Forgetting the closing edge from $(-1, 2)$ back to $(2, 3)$ drops $(-3) - (4) = -7$ from the shoelace difference and gives the wrong fraction!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-068",
      "number": 68,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Binomial Inclusive Interval Sum",
      "sourceTag": "LOOKSFAM.pdf P1 & REE-MATH-MOST-COMMON P102",
      "prompt": "A university calls $20$ randomly chosen alumni for donations, where each alumnus has an $80\\%$ independent chance of donating at least $\\text{USD } 50$. What is the probability that **between $14$ and $18$ (inclusive)** alumni donate?",
      "choices": [
        "$0.630$",
        "$0.844$",
        "$0.589$",
        "$0.174$"
      ],
      "answerIndex": 1,
      "solution": "Sum the binomial probabilities $P(X = k) = \\binom{20}{k}(0.8)^k(0.2)^{20-k}$ from $k = 14$ through $k = 18$: $P(14) = 0.1091$, $P(15) = 0.1746$, $P(16) = 0.2182$, $P(17) = 0.2054$, and $P(18) = 0.1369$. Summing all five gives $$P(14 \\le X \\le 18) = 0.1091 + 0.1746 + 0.2182 + 0.2054 + 0.1369 = \\mathbf{0.8442 \\approx 0.844}$$",
      "calculatorTip": "One-line calculator sum: `Σ(20Cx * 0.8^x * 0.2^(20-x), 14, 18) = 0.8441`.",
      "trap": "Excluding the endpoints $14$ and $18$ drops the sum to $0.598$ — in PRC Looksfam wording, 'between $14$ to $18$' is **inclusive** ($14 \\le X \\le 18$).",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-069",
      "number": 69,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Parcel Length-Plus-Girth Optimization",
      "sourceTag": "REE-MATH-MOST-COMMON-QUESTIONS-IN-REE-EXAM.pdf P185 — Q13",
      "prompt": "A post office accepts a parcel only if its length $L$ plus its girth (perimeter of its square cross-section, $4x$) is at most $100\\text{ in}$. What is the **maximum volume** of a rectangular box with a square cross-section that can be mailed?",
      "choices": [
        "$5{,}432.32\\text{ in}^3$",
        "$2{,}592.25\\text{ in}^3$",
        "$9{,}259.26\\text{ in}^3$",
        "$1{,}845.24\\text{ in}^3$"
      ],
      "answerIndex": 2,
      "solution": "Maximize $V = x^2 L$ subject to $L + 4x = 100 \\implies L = 100 - 4x$. Thus $V(x) = 100x^2 - 4x^3$. Differentiating and setting $V'(x) = 200x - 12x^2 = 0$ gives $x = \\frac{200}{12} = \\frac{50}{3}\\text{ in}$ and $L = 100 - \\frac{200}{3} = \\frac{100}{3}\\text{ in}$. Therefore: $$V_{\\max} = \\left(\\frac{50}{3}\\right)^2\\left(\\frac{100}{3}\\right) = \\frac{250{,}000}{27} \\approx \\mathbf{9{,}259.26\\text{ in}^3}$$",
      "calculatorTip": "Memorize the golden parcel ratio: **girth takes $\\frac{2}{3}$ of the limit** ($4x = \\frac{2}{3}S$) and **length takes $\\frac{1}{3}$** ($L = \\frac{1}{3}S$), giving $V_{\\max} = \\frac{S^3}{108} = \\frac{100^3}{108} = 9{,}259.26\\text{ in}^3$!",
      "trap": "Picking a cube ($x = L = 20\\text{ in}$) only gives $20^3 = 8{,}000\\text{ in}^3$ — optimal mail boxes are always **twice as long as they are wide** ($L = 2x$)!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-070",
      "number": 70,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Shortest Ladder Over Fence Formula",
      "sourceTag": "REE-MATH-MOST-COMMON-QUESTIONS-IN-REE-EXAM.pdf P330 — Q17",
      "prompt": "A vertical wall $8\\text{ ft}$ high stands $3.375\\text{ ft}$ away from the side of a house. Find the length of the **shortest ladder** that reaches from level ground outside the wall, over the top of the wall, to the house.",
      "choices": [
        "$12.500\\text{ ft}$",
        "$14.125\\text{ ft}$",
        "$16.875\\text{ ft}$",
        "$15.625\\text{ ft}$"
      ],
      "answerIndex": 3,
      "solution": "If the ladder makes angle $\\theta$ with the ground, its length is $L(\\theta) = 8\\csc\\theta + 3.375\\sec\\theta$. Setting $L'(\\theta) = 0$ yields the famous closed-form minimum ladder formula: $$L_{\\min} = \\left(h^{2/3} + w^{2/3}\\right)^{3/2}$$ Notice both numbers are exact cubes! $8^{2/3} = (2)^2 = 4$, and $3.375^{2/3} = (1.5)^2 = 2.25$. Adding gives $4 + 2.25 = 6.25 = 2.5^2$, so $$L_{\\min} = (2.5^2)^{3/2} = 2.5^3 = \\mathbf{15.625\\text{ ft}}$$",
      "calculatorTip": "Lock in the 2/3-power formula: `L_min = (h^(2/3) + w^(2/3))^(3/2)`. Here `(8^(2/3) + 3.375^(2/3))^(3/2) = 15.625` in 3 seconds!",
      "trap": "Computing $\\sqrt{8^2 + 3.375^2} = 8.68\\text{ ft}$ only spans from the wall top to the house base — it ignores the extra segment going past the wall to the ground!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-071",
      "number": 71,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Hyperbolic Cosine Disk Volume",
      "sourceTag": "REE-MATH-MOST-COMMON-QUESTIONS-IN-REE-EXAM.pdf P102 — Q30",
      "prompt": "Find the volume generated by revolving the area bounded by $y = \\cosh x$, the $x$-axis, $x = 0$, and $x = 1$ about the **$x$-axis**.",
      "choices": [
        "$4.42$",
        "$5.34$",
        "$3.54$",
        "$2.44$"
      ],
      "answerIndex": 0,
      "solution": "Using the disk method and the double-angle identity $\\cosh^2 x = \\frac{1 + \\cosh 2x}{2}$: $$V = \\pi\\int_0^1 \\cosh^2 x\\,dx = \\frac{\\pi}{2}\\left[x + \\frac{\\sinh 2x}{2}\\right]_0^1 = \\frac{\\pi}{2}\\left(1 + \\frac{\\sinh 2}{2}\\right)$$ Since $\\sinh 2 = \\frac{e^2 - e^{-2}}{2} \\approx 3.6269$, we get $$V = \\frac{\\pi}{2}(1 + 1.8134) = \\pi(1.4067) \\approx \\mathbf{4.42\\text{ cu. units}}$$",
      "calculatorTip": "Type `π * ∫(cosh(x)^2, 0, 1)` directly on your calculator (using `HYP` $\\to$ `cosh`) to get `4.4193 ≈ 4.42` instantly!",
      "trap": "Forgetting the $\\pi$ outside the disk integral gives $1.41$, while accidentally using $\\cos^2 x$ instead of $\\cosh^2 x$ gives $\\frac{\\pi}{2}(1 + \\frac{\\sin 2}{2}) \\approx 2.28$.",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    },
    {
      "id": "tgmp-072",
      "number": 72,
      "subtopic": "Math Looksfam",
      "category": "Computation",
      "twistType": "Extraneous Root in Inverse Tangent Equation",
      "sourceTag": "REE-MATH-MOST-COMMON-QUESTIONS-IN-REE-EXAM.pdf P185 — Q11",
      "prompt": "Find the valid real value(s) of $x$ satisfying the equation $$\\arctan(2x) + \\arctan(x) = \\frac{\\pi}{4}$$",
      "choices": [
        "$0.28$ and $-1.78$",
        "$-0.28$ and $1.78$",
        "$0.28$ only",
        "$-1.78$ only"
      ],
      "answerIndex": 2,
      "solution": "Take the tangent of both sides using $\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}$: $$\\frac{2x + x}{1 - (2x)(x)} = \\tan\\frac{\\pi}{4} = 1 \\implies 3x = 1 - 2x^2 \\implies 2x^2 + 3x - 1 = 0$$ The quadratic formula gives $x = \\frac{-3 \\pm \\sqrt{17}}{4}$, i.e., $x \\approx 0.2808$ and $x \\approx -1.7808$. Now **check both** in the original equation: at $x = -1.7808$, BOTH $\\arctan(2x)$ and $\\arctan(x)$ are negative, so their sum is $-\\frac{3\\pi}{4} \\ne +\\frac{\\pi}{4}$! Hence $-1.78$ is extraneous and the ONLY valid root is **$x \\approx 0.28$**.",
      "calculatorTip": "Plug both roots back into `tan^-1(2x) + tan^-1(x)` (in DEGREE mode, target is $45^\\circ$): $x = 0.2808 \\to +45^\\circ$ (valid!), $x = -1.7808 \\to -135^\\circ$ (REJECT!).",
      "trap": "Choice A ($0.28$ and $-1.78$) is the classic trap for students who solve the quadratic cleanly but skip substituting back into $\\arctan$ (whose range is strictly $(-\\pi/2, \\pi/2)$)!",
      "path": [
        "Mathematics",
        "Telegram Preboards & High-Yield Terms",
        "Math Looksfam"
      ]
    }
  ]
});
