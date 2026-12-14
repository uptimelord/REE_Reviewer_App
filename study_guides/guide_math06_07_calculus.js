window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-06-07",
  "subject": "Mathematics",
  "code": "Math 06–07",
  "title": "Differential & Integral Calculus",
  "subtitle": "Limits, derivatives, optimization, related rates, integration method selection, volumes, Pappus, centroids, moments of inertia, power series, and multivariable gradients.",
  "examTag": "Mathematics Reference",
  "readMinutes": 27,
  "practiceHash": "#/Mathematics/Differential%20%26%20Integral%20Calculus",
  "intro": "Calculus 1 and Calculus 2 together represent 30% of REE Mathematics. Every page opens with a focused check problem and reveals the exact formula, method-selection criteria, assumptions, and failure cases.",
  "sections": [
    {
      "id": "calc-limits-deriv",
      "heading": "1. Limits, L'Hôpital's Rule & Differentiation Rules",
      "lead": "A limit asks what value a function approaches as $x$ closes in on a target—even if plugging in directly creates $0/0$. Derivatives are limits of slopes.",
      "blocks": [
        {
          "type": "concept",
          "title": "Fundamental Limits & L'Hôpital's Rule",
          "body": "Always try **direct substitution** first! Only when direct substitution blows up into an indeterminate form ($0/0$ or $\\infty/\\infty$) do you simplify algebraically or deploy **L'Hôpital's Rule**.",
          "formulas": [
            {
              "label": "Special Trig & Exponential Limits",
              "eq": "\\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} &= \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0 \\\\ \\lim_{x \\to \\infty} \\left(1 + \\frac{k}{x}\\right)^x &= e^k, \\quad \\lim_{x \\to \\infty} x^{1/x} = 1 \\end{aligned}",
              "vars": [
                [
                  "$a, b, k$",
                  "nonzero constants inside the trig or exponential limit"
                ],
                [
                  "$e$",
                  "Euler's number ($e \\approx 2.7183$)"
                ],
                [
                  "$x$",
                  "angle in **radians** (NEVER degrees!) for all calculus trig limits"
                ]
              ],
              "steps": [
                "Try plugging $x = c$ straight into the expression first—if you get a finite number, you are DONE!",
                "For rational functions as $x \\to \\infty$, divide top and bottom by the highest power of $x$ (or just compare leading terms!).",
                "Match $\\sin(ax)/(bx)$ or $(1 + k/x)^x$ directly to the standard patterns above."
              ],
              "variations": [
                "**Tangent twin:** $\\lim_{x \\to 0} \\frac{\\tan(ax)}{bx} = \\frac{a}{b}$ works identically to sine.",
                "**Quadratic cosine limit:** $\\lim_{x \\to 0} \\frac{1 - \\cos(ax)}{x^2} = \\frac{a^2}{2}$ (instant board shortcut!).",
                "**Exponential dominance:** For $x \\to \\infty$, $(e^x + e^{-x}) / (2 - 3e^x) \\to -1/3$ because $e^{-x} \\to 0$ and $e^x$ dominates!"
              ],
              "example": "Evaluate $\\lim_{x \\to 0} \\frac{\\sin(5x)}{2x} = \\frac{5}{2} = 2.5$. Also $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^x = e^2 = 7.389$.",
              "trap": "Calculus trig limits ONLY work in **radians**! And if $x \\to \\infty$, $\\lim \\frac{\\sin x}{x} = 0$ (NOT $1$), because $|\\sin x| \\le 1$ while $x$ grows huge!",
              "problem": "Evaluate $\\lim_{x \\to 0} \\frac{\\sin(5x)}{2x}$ and $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^x$, and state why $\\lim_{x \\to \\infty} \\frac{\\sin x}{x}$ is NOT $1$.",
              "answer": "**$2.5$** and **$e^2 \\approx 7.389$**; as $x \\to \\infty$, $\\frac{\\sin x}{x} \\to \\mathbf{0}$ because $|\\sin x| \\le 1$ while $x$ grows unbounded.",
              "walkthrough": "Match standard radian limits: $\\frac{\\sin(5x)}{2x} \\to \\frac{5}{2} = 2.5$ and $(1 + 2/x)^x \\to e^2 \\approx 7.389$."
            },
            {
              "label": "L'Hôpital's Rule (0/0 and ∞/∞ Forms)",
              "eq": "\\begin{aligned} \\lim_{x \\to c} \\frac{f(x)}{g(x)} &= \\lim_{x \\to c} \\frac{f'(x)}{g'(x)} \\\\ &\\text{(ONLY for } \\frac{0}{0} \\text{ or } \\frac{\\infty}{\\infty}\\text{)} \\end{aligned}",
              "vars": [
                [
                  "$f'(x), g'(x)$",
                  "separate derivatives of the numerator and denominator (NOT the quotient rule!)"
                ],
                [
                  "$c$",
                  "target value (finite number or $\\pm\\infty$)"
                ]
              ],
              "steps": [
                "Plug in $x = c$ first and **verify** you truly get $0/0$ or $\\infty/\\infty$.",
                "Differentiate the top by itself and the bottom by itself.",
                "Plug $x = c$ back in; if it is STILL $0/0$ or $\\infty/\\infty$, apply L'Hôpital one more time!"
              ],
              "variations": [
                "**Product form $0 \\cdot \\infty$:** Rewrite $f \\cdot g$ as $\\frac{f}{1/g}$ to create $0/0$ or $\\infty/\\infty$.",
                "**Power forms $1^\\infty, 0^0, \\infty^0$:** Take $\\ln L = \\lim [g(x) \\ln f(x)]$, solve for $\\ln L$, then exponentiate $L = e^{\\ln L}$!",
                "**Calculator verification:** Plug $x = c + 0.0001$ into the original expression (in RAD mode!) to confirm your exact limit."
              ],
              "example": "For $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$ ($0/0$): 1st pass gives $\\lim \\frac{4\\sin(4x)}{2x}$ (still $0/0$); 2nd pass gives $\\lim \\frac{16\\cos(4x)}{2} = \\frac{16(1)}{2} = 8$.",
              "trap": "NEVER use L'Hôpital's Rule unless you confirm $0/0$ or $\\infty/\\infty$—differentiating a non-indeterminate fraction like $\\frac{2}{3}$ gives the WRONG answer! Also, do NOT use the Quotient Rule!",
              "problem": "Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$, and explain why applying L'Hôpital's Rule to $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$ fails.",
              "answer": "**$8$**; $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1} = 1$ is **not indeterminate** ($2/2$), so differentiating top and bottom gives a false answer ($2$).",
              "walkthrough": "Check indeterminate form $0/0$ first. 1st pass: $\\frac{4\\sin(4x)}{2x}$ (still $0/0$). 2nd pass: $\\frac{16\\cos(4x)}{2} = 8$. Always test direct substitution before L'Hôpital."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Core Differentiation Rules, Implicit & Logarithmic Differentiation",
          "body": "Every derivative boils down to four mechanical combination rules (**Power, Product, Quotient, Chain**) applied to basic building blocks ($x^n, e^x, \\ln x, \\sin x, \\cos x$). When $y$ is tangled inside an equation—or appears in a variable exponent like $x^x$—switch to **Implicit** or **Logarithmic** differentiation.",
          "formulas": [
            {
              "label": "Power, Product, Quotient & Chain Rules",
              "eq": "\\begin{aligned} (u^n)' &= n u^{n-1} u', \\quad (uv)' = u v' + v u' \\\\ \\left(\\frac{u}{v}\\right)' &= \\frac{v u' - u v'}{v^2} \\\\ \\frac{dy}{dx} &= \\frac{dy}{du} \\cdot \\frac{du}{dx} \\end{aligned}",
              "vars": [
                [
                  "$u, v$",
                  "differentiable functions of $x$, with derivatives $u' = du/dx$ and $v' = dv/dx$"
                ],
                [
                  "$n$",
                  "any real constant exponent"
                ],
                [
                  "$\\frac{dy}{du}\\cdot\\frac{du}{dx}$",
                  "Chain Rule: differentiate the **outer** shell, keep the inner intact, then multiply by the **inner** derivative"
                ]
              ],
              "steps": [
                "Spot the outermost operation first (sum, product, quotient, or nested composite function).",
                "Apply the matching rule cleanly without rushing—keep `v u' - u v'` in exact order for quotients!",
                "Always tack on the inner derivative $u'$ whenever the argument is anything other than plain $x$."
              ],
              "variations": [
                "**Square-root shortcut:** $\\frac{d}{dx}(\\sqrt{u}) = \\frac{u'}{2\\sqrt{u}}$.",
                "**Constant-over-function shortcut:** $\\frac{d}{dx}\\left(\\frac{c}{u}\\right) = -\\frac{c\\,u'}{u^2}$ (faster than full quotient rule!).",
                "**Parametric curves $x(t), y(t)$:** $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$, and $\\frac{d^2y}{dx^2} = \\frac{d(y')/dt}{dx/dt}$."
              ],
              "example": "Differentiate $f(x) = x^2 e^{3x}$: Product + Chain Rules give $f'(x) = x^2(3e^{3x}) + e^{3x}(2x) = (2x + 3x^2)e^{3x}$. At $x = 1$: $f'(1) = 5e^3 = 100.43$.",
              "trap": "In the Quotient Rule, swapping the subtraction order ($u v' - v u'$) flips the sign of your entire derivative! Memory hook: '**low d-high minus high d-low, over low squared**'.",
              "problem": "Differentiate $f(x) = x^2 e^{3x}$ and evaluate $f'(1)$.",
              "answer": "**$f'(x) = (2x + 3x^2)e^{3x}$**, **$f'(1) = 5e^3 \\approx 100.43$**",
              "walkthrough": "Product Rule + Chain Rule: $x^2(3e^{3x}) + e^{3x}(2x) = (2x + 3x^2)e^{3x}$. Plugging $x = 1$ yields $5e^3 \\approx 100.43$."
            },
            {
              "label": "Exponential, Log, Trig & Inverse-Trig Derivatives",
              "eq": "\\begin{aligned} (e^u)' &= e^u u', \\quad (\\ln u)' = \\frac{u'}{u}, \\quad (a^u)' = a^u (\\ln a) u' \\\\ (\\arcsin u)' &= \\frac{u'}{\\sqrt{1-u^2}}, \\quad (\\arctan u)' = \\frac{u'}{1+u^2} \\end{aligned}",
              "vars": [
                [
                  "$u$",
                  "any differentiable inner function of $x$"
                ],
                [
                  "$a$",
                  "positive constant base ($a > 0, a \\ne 1$)"
                ],
                [
                  "$\\arcsin, \\arctan$",
                  "inverse sine and inverse tangent (note: $(\\arccos u)' = -(\\arcsin u)'$)"
                ]
              ],
              "steps": [
                "Identify the function family (exponential, log, trig, or inverse trig).",
                "Write the standard outer derivative with $u$ untouched inside.",
                "Multiply the result by the inner derivative $u' = du/dx$."
              ],
              "variations": [
                "**Six trig derivatives:** $(\\sin u)' = \\cos u\\,u'$, $(\\cos u)' = -\\sin u\\,u'$, $(\\tan u)' = \\sec^2 u\\,u'$, $(\\cot u)' = -\\csc^2 u\\,u'$, $(\\sec u)' = \\sec u\\tan u\\,u'$, $(\\csc u)' = -\\csc u\\cot u\\,u'$.",
                "**Co-function minus rule:** Every **co**-function derivative (`cos`, `cot`, `csc`, `arccos`, `arccot`, `arccsc`) starts with a **minus sign**!",
                "**Base-$a$ log:** $(\\log_a u)' = \\frac{u'}{u\\ln a}$."
              ],
              "example": "Differentiate $y = \\ln(\\sin 2x)$: $y' = \\frac{\\cos(2x) \\cdot 2}{\\sin(2x)} = 2\\cot(2x)$. At $x = \\pi/8$: $y'(\\pi/8) = 2\\cot(\\pi/4) = 2.0$.",
              "trap": "Forgetting $\\ln a$ on $(a^u)'$ (like treating $(2^x)'$ as $2^x$) or forgetting the minus sign on $(\\cos u)' = -\\sin u\\,u'$ are classic slip-ups!",
              "problem": "Find $y'(\\pi/8)$ for $y = \\ln(\\sin 2x)$.",
              "answer": "**$2.0$** ($y' = 2\\cot(2x)$)",
              "walkthrough": "Chain Rule: $y' = \\frac{\\cos(2x) \\cdot 2}{\\sin(2x)} = 2\\cot(2x)$. At $x = \\pi/8$, $2x = \\pi/4$, so $2\\cot(\\pi/4) = 2.0$."
            },
            {
              "label": "Implicit & Logarithmic Differentiation",
              "eq": "\\begin{aligned} \\frac{d}{dx}[f(y)] &= f'(y)\\frac{dy}{dx} \\\\ y = u^v \\implies \\ln y &= v\\ln u \\\\ \\frac{y'}{y} &= v'\\ln u + v\\frac{u'}{u} \\end{aligned}",
              "vars": [
                [
                  "$\\frac{dy}{dx}$ (or $y'$)",
                  "unknown slope attached EVERY time you differentiate a $y$-term with respect to $x$"
                ],
                [
                  "$u(x)^{v(x)}$",
                  "variable raised to a variable power (neither Power Rule nor Exponential Rule works alone!)"
                ]
              ],
              "steps": [
                "For **implicit** equations (like $x^2 + y^2 = 25$), differentiate both sides w.r.t. $x$, attaching $y'$ to every $y$-term, then solve for $y'$.",
                "For **variable-base, variable-exponent** forms $y = u^v$, take $\\ln$ of both sides FIRST to pull $v$ down in front.",
                "Differentiate both sides ($y'/y = \\dots$) and multiply by $y = u^v$ at the end."
              ],
              "variations": [
                "**Instant partial-derivative shortcut for $F(x, y) = 0$:** $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$ (super fast on board exams!).",
                "**Messy products/quotients:** Taking $\\ln$ turns ugly products/roots into easy sums before differentiating."
              ],
              "example": "For circle $x^2 + y^2 = 25$: $2x + 2y y' = 0 \\implies y' = -x/y$; at $(3, 4)$, $y' = -3/4 = -0.75$. For $y = x^x$: $\\ln y = x\\ln x \\implies y' = x^x(1 + \\ln x)$; at $x = 2$, $y'(2) = 4(1 + \\ln 2) = 6.773$.",
              "trap": "For $y = x^x$, NEVER use the Power Rule ($x \\cdot x^{x-1}$) or the Exponential Rule ($x^x \\ln x$) alone—you MUST take $\\ln$ first so you get BOTH pieces!",
              "problem": "Find $dy/dx$ for $x^2 + y^2 = 25$ at $(3, 4)$, and compute $y'(2)$ for $y = x^x$.",
              "answer": "**$-0.75$** for the circle; **$4(1 + \\ln 2) \\approx 6.773$** for $y = x^x$.",
              "walkthrough": "Implicit: $2x + 2yy' = 0 \\implies y' = -x/y = -3/4$. Logarithmic: $\\ln y = x\\ln x \\implies y'/y = 1 + \\ln x \\implies y'(2) = 2^2(1 + \\ln 2) = 6.773$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Continuity, Differentiability & Mean Value Theorems (Failure Cases)",
          "body": "Differentiability is stricter than continuity: every differentiable function is continuous, but sharp corners ($|x|$), cusps ($x^{2/3}$), and vertical tangents ($x^{1/3}$) are continuous yet NOT differentiable. Rolle's Theorem and the Mean Value Theorem (MVT) fail whenever continuity on $[a,b]$ or differentiability on $(a,b)$ is broken.",
          "formulas": [
            {
              "label": "Continuity vs. Differentiability & Piecewise Smoothness",
              "eq": "\\begin{aligned} \\text{Differentiable at } c &\\implies \\text{Continuous at } c \\quad (\\text{converse FALSE!}) \\\\ \\text{Piecewise smooth at } c &\\iff g(c) = h(c) \\;\\text{AND}\\; g'(c) = h'(c) \\end{aligned}",
              "vars": [
                [
                  "$g(c) = h(c)$",
                  "value-matching condition (eliminates jump discontinuities)"
                ],
                [
                  "$g'(c) = h'(c)$",
                  "slope-matching condition (eliminates sharp corners)"
                ],
                [
                  "Vertical tangent vs. Cusp",
                  "$x^{1/3}$ has $f'(x) \\to +\\infty$ on both sides (vertical tangent); $x^{2/3}$ flips $-\\infty$ to $+\\infty$ (cusp)"
                ]
              ],
              "steps": [
                "To make a piecewise function differentiable at $x = c$, equate the left and right values $g(c) = h(c)$ FIRST.",
                "Next equate the left and right derivatives $g'(c) = h'(c)$ to remove any corner.",
                "Never discard points where $f'(c)$ is undefined when hunting for extrema (e.g., $x^{2/3}$ has a minimum at $x = 0$!)."
              ],
              "variations": [
                "**Removable vs. Jump discontinuity:** A $0/0$ hole where $\\lim_{x\\to c}f(x)$ exists is **removable**; unequal one-sided limits create a **jump**.",
                "**Absolute value corners:** $|u(x)|$ has a sharp corner wherever $u(c) = 0$ with $u'(c) \\ne 0$."
              ],
              "example": "For $f(x) = ax^2 + b$ ($x \\le 1$) and $6x - 2$ ($x > 1$): matching slopes gives $2a(1) = 6 \\implies a = 3$; matching values gives $3(1) + b = 6(1) - 2 \\implies b = 1$.",
              "trap": "Equating ONLY $g'(c) = h'(c)$ without checking $g(c) = h(c)$ leaves a jump discontinuity with parallel slopes—still NOT differentiable!",
              "problem": "Find $a$ and $b$ so $f(x) = \\begin{cases} ax^2 + b, & x \\le 1 \\\\ 6x - 2, & x > 1 \\end{cases}$ is differentiable at $x = 1$, and explain why $f(x) = |x|$ is continuous yet not differentiable at $0$.",
              "answer": "**$a = 3,\\; b = 1$**; $|x|$ has unequal one-sided slopes ($-1 \\ne +1$) at $x = 0$.",
              "walkthrough": "Slope match at $x = 1$: $2a = 6 \\implies a = 3$. Value match at $x = 1$: $a + b = 4 \\implies b = 1$. For $|x|$, $\\lim_{x\\to 0^-} f'(x) = -1$ while $\\lim_{x\\to 0^+} f'(x) = +1$, so $f'(0)$ does not exist."
            },
            {
              "label": "Rolle's Theorem & Mean Value Theorem (MVT)",
              "eq": "\\begin{aligned} f'(c) &= \\frac{f(b) - f(a)}{b - a} \\quad \\text{for some } c \\in (a, b) \\\\ f(a) = f(b) &\\implies f'(c) = 0 \\quad (\\text{Rolle's Theorem}) \\end{aligned}",
              "vars": [
                [
                  "$[a, b]$ continuity",
                  "required on the closed interval (breaks on $1/x^2$ over $[-1, 1]$)"
                ],
                [
                  "$(a, b)$ differentiability",
                  "required on the open interval (breaks on $1 - |x|$ at $x = 0$)"
                ],
                [
                  "MVT bound",
                  "if $m \\le f'(x) \\le M$, then $f(a) + m(b-a) \\le f(b) \\le f(a) + M(b-a)$"
                ]
              ],
              "steps": [
                "Verify BOTH hypotheses: continuous on $[a, b]$ and differentiable on $(a, b)$.",
                "Compute the secant slope $m_{\\text{sec}} = \\frac{f(b) - f(a)}{b - a}$ (which is $0$ for Rolle's Theorem).",
                "Solve $f'(c) = m_{\\text{sec}}$ and keep ONLY roots $c$ strictly inside $(a, b)$."
              ],
              "variations": [
                "**Disconnected domain trap:** $f'(x) = 0$ implies $f$ is constant ONLY on a single connected interval (e.g., $|x|/x$ has $f'=0$ for $x \\ne 0$ yet takes values $-1$ and $+1$).",
                "**IVT failure check:** Just like MVT, the Intermediate Value Theorem fails if $f$ has a jump or pole inside $[a, b]$."
              ],
              "example": "For $f(x) = \\sqrt{x}$ on $[1, 4]$: secant slope is $\\frac{2 - 1}{4 - 1} = \\frac{1}{3}$. Setting $f'(c) = \\frac{1}{2\\sqrt{c}} = \\frac{1}{3}$ gives $\\sqrt{c} = \\frac{3}{2} \\implies c = \\frac{9}{4} = 2.25 \\in (1, 4)$.",
              "trap": "Checking only $f(a) = f(b)$ in Rolle's Theorem fails on $1 - |x|$ over $[-1, 1]$ because $f'(0)$ does not exist (sharp corner inside $(-1, 1)$)!",
              "problem": "Find $c \\in (1, 4)$ guaranteed by MVT for $f(x) = \\sqrt{x}$, and state why Rolle's Theorem fails for $f(x) = 1 - |x|$ on $[-1, 1]$.",
              "answer": "**$c = \\frac{9}{4} = 2.25$**; Rolle's Theorem fails because $1 - |x|$ is **not differentiable at $x = 0$**.",
              "walkthrough": "Secant slope $(2 - 1)/(4 - 1) = 1/3$. Set $1/(2\\sqrt{c}) = 1/3 \\implies c = 9/4$. For $1 - |x|$, $f(-1) = f(1) = 0$, but the corner at $x = 0$ violates differentiability on $(-1, 1)$."
            }
          ]
        }
      ]
    },
    {
      "id": "calc-diff-apps",
      "heading": "2. Curve Geometry, Optimization & Related Rates",
      "lead": "These three applications make up the bulk of Differential Calculus problems on the PRC REE Board Exam.",
      "blocks": [
        {
          "type": "concept",
          "title": "Tangents, Normals & Curvature",
          "body": "The first derivative $y'$ gives the slope of the **tangent** line; its negative reciprocal gives the perpendicular **normal** line. Adding $y''$ measures how tightly the curve bends (**curvature $\\kappa$**) and the radius of the best-fitting circle (**radius of curvature $\\rho$**).",
          "formulas": [
            {
              "label": "Tangent Line & Normal Line Equations",
              "eq": "\\begin{aligned} y - y_0 &= m_T (x - x_0), \\quad m_T = y'(x_0) \\\\ y - y_0 &= m_N (x - x_0), \\quad m_N = -\\frac{1}{m_T} \\end{aligned}",
              "vars": [
                [
                  "$(x_0, y_0)$",
                  "point of tangency sitting directly on the curve"
                ],
                [
                  "$m_T$",
                  "slope of the tangent line ($dy/dx$ evaluated at $x_0$)"
                ],
                [
                  "$m_N$",
                  "slope of the normal line (perpendicular to the tangent at $(x_0, y_0)$)"
                ]
              ],
              "steps": [
                "Find $y_0$ by plugging $x_0$ into the ORIGINAL curve (if only $x_0$ was given).",
                "Differentiate and plug in $(x_0, y_0)$ to get tangent slope $m_T$.",
                "Use $m_T$ for the tangent line, or flip and negate ($-1/m_T$) for the normal line."
              ],
              "variations": [
                "**Horizontal tangent ($m_T = 0$):** Tangent is $y = y_0$ and normal is vertical line $x = x_0$.",
                "**Angle of intersection of two curves:** Find slopes $m_1, m_2$ at the crossing point and plug into $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.",
                "**Subtangent & subnormal:** $\\text{Subtangent} = |y_0 / m_T|$, $\\text{Subnormal} = |y_0 m_T|$."
              ],
              "example": "For $y = x^2 + 1$ at $x_0 = 2$ ($y_0 = 5$): $y' = 2x \\implies m_T = 4$ and $m_N = -1/4 = -0.25$. Tangent: $y - 5 = 4(x - 2) \\implies y = 4x - 3$. Normal: $y - 5 = -\\frac{1}{4}(x - 2) \\implies x + 4y = 22$.",
              "trap": "Double-check whether the prompt asks for the **tangent** or the **normal**—the tangent equation is almost always planted as a distractor when the prompt asks for the normal!",
              "problem": "Find both the **tangent** and **normal** line equations to $y = x^2 + 1$ at $x_0 = 2$.",
              "answer": "Tangent: **$y = 4x - 3$**; Normal: **$x + 4y = 22$** ($m_N = -1/4$).",
              "walkthrough": "At $x_0 = 2$, $y_0 = 5$ and $m_T = 2(2) = 4$, giving $y - 5 = 4(x - 2) \\implies y = 4x - 3$. The perpendicular normal slope is $-1/4$, giving $y - 5 = -\\frac{1}{4}(x - 2) \\implies x + 4y = 22$."
            },
            {
              "label": "Curvature (κ) & Radius of Curvature (ρ)",
              "eq": "\\begin{aligned} \\kappa &= \\frac{|y''|}{\\left[1 + (y')^2\\right]^{3/2}} \\\\ \\rho &= \\frac{1}{\\kappa} = \\frac{\\left[1 + (y')^2\\right]^{3/2}}{|y''|} \\end{aligned}",
              "vars": [
                [
                  "$\\kappa$",
                  "curvature (how sharply a curve bends per unit length; `0` for a straight line)"
                ],
                [
                  "$\\rho$ (or $R$)",
                  "radius of curvature (radius of the best-fitting circle touching the curve at that point)"
                ],
                [
                  "$y', y''$",
                  "first and second derivatives evaluated at the target point"
                ]
              ],
              "steps": [
                "Compute both $y'$ and $y''$ and evaluate them at the given point $(x_0, y_0)$.",
                "Plug into $[1 + (y')^2]^{3/2}$ (remember the **3/2** power—NOT 1/2 or 2!).",
                "Divide $|y''|$ by that bracket for $\\kappa$, or flip it upside down for $\\rho$."
              ],
              "variations": [
                "**At a horizontal vertex ($y' = 0$):** Simplifies instantly to $\\kappa = |y''|$ and $\\rho = 1 / |y''|$!",
                "**Center of curvature $(h, k)$:** $h = x - \\frac{y'[1+(y')^2]}{y''}$ and $k = y + \\frac{1+(y')^2}{y''}$.",
                "**Parametric form:** $\\kappa = \\frac{|x' y'' - y' x''|}{[(x')^2 + (y')^2]^{3/2}}$."
              ],
              "example": "For $y = x^2$ at $(1, 1)$: $y' = 2x = 2$ and $y'' = 2$. Curvature $\\kappa = \\frac{2}{(1 + 4)^{3/2}} = \\frac{2}{5\\sqrt{5}} = 0.1789$, and radius of curvature $\\rho = \\frac{5\\sqrt{5}}{2} = 5.590$.",
              "trap": "Check the question carefully: **curvature $\\kappa$** has $|y''|$ on TOP, while **radius of curvature $\\rho$** has $|y''|$ on the BOTTOM!",
              "problem": "Compute curvature $\\kappa$ and radius of curvature $\\rho$ of $y = x^2$ at $(1, 1)$.",
              "answer": "**$\\kappa = 0.1789$** ($2/(5\\sqrt{5})$), **$\\rho = 5.590$** ($5\\sqrt{5}/2$)",
              "walkthrough": "At $x = 1$, $y' = 2$ and $y'' = 2$. Plug into $\\kappa = \\frac{|2|}{(1 + 2^2)^{3/2}} = \\frac{2}{5\\sqrt{5}} = 0.1789$ and invert for $\\rho = 5.590$."
            },
            {
              "label": "Parametric Tangents & Second Derivative (d²y/dx²)",
              "eq": "\\begin{aligned} \\frac{dy}{dx} &= \\frac{dy/dt}{dx/dt}, \\quad \\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\!\\left(\\frac{dy}{dx}\\right)}{dx/dt} \\\\ \\text{Horizontal:} &\\; y'(t) = 0,\\; x'(t) \\ne 0 \\quad \\vert \\quad \\text{Vertical:} \\; x'(t) = 0,\\; y'(t) \\ne 0 \\end{aligned}",
              "vars": [
                [
                  "$x'(t), y'(t)$",
                  "derivatives of $x(t)$ and $y(t)$ with respect to parameter $t$"
                ],
                [
                  "$\\frac{d^2y}{dx^2}$",
                  "rate of change of slope $dy/dx$ with respect to $x$ (requires dividing by $dx/dt$ a SECOND time!)"
                ]
              ],
              "steps": [
                "Compute $y'(t)/x'(t)$ and simplify it algebraically as a function of $t$ BEFORE taking the second derivative.",
                "Differentiate that simplified $dy/dx$ with respect to $t$, then **divide by $x'(t)$**.",
                "For vertical tangents, set the denominator $x'(t) = 0$ (and verify $y'(t) \\ne 0$)."
              ],
              "variations": [
                "**Sign of concavity:** Since $d^2y/dx^2$ measures $y''_{xx}$, the curve is concave up where $\\frac{d(y')/dt}{x'(t)} > 0$ (watch the sign of $x'(t)$!)."
              ],
              "example": "For $x = t^2 + 1,\\; y = t^3 - 3t$ at $t = 1$: $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}(t - t^{-1})$. Differentiating w.r.t. $t$ gives $\\frac{3}{2}(1 + t^{-2}) = 3$ at $t = 1$; dividing by $x'(1) = 2$ yields $\\frac{d^2y}{dx^2} = \\frac{3}{2}$.",
              "trap": "NEVER compute $\\frac{d^2y}{dx^2}$ as $\\frac{y''(t)}{x''(t)}$! In the example above, $y''(1)/x''(1) = 6/2 = 3$, which is DOUBLE the true answer $3/2$!",
              "problem": "For $x = t^2 + 1,\\; y = t^3 - 3t$, compute $\\frac{d^2y}{dx^2}$ at $t = 1$ and explain why $y''(1)/x''(1)$ is wrong.",
              "answer": "**$\\frac{3}{2}$**; $y''(1)/x''(1) = 3$ omits the Chain Rule factor $\\frac{dt}{dx} = \\frac{1}{x'(t)}$ and misapplies differentiation to $t$ instead of $x$.",
              "walkthrough": "$dy/dx = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}(t - t^{-1})$. Then $\\frac{d(dy/dx)}{dt} = \\frac{3}{2}(1 + t^{-2}) = 3$ at $t = 1$. Divide by $x'(1) = 2$ to get $3/2$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Maxima, Minima, Classic Optimization & Related Rates",
          "body": "Optimization asks for the **biggest** area/volume or **smallest** cost/surface area. Related rates links two changing quantities over time $t$ via the Chain Rule—and obeys one unbreakable rule: **differentiate BEFORE substituting instant numbers!**",
          "formulas": [
            {
              "label": "Derivative Tests for Maxima, Minima & Inflection Points",
              "eq": "\\begin{aligned} f'(c) = 0, \\; f''(c) < 0 &\\implies \\text{Local Maximum} \\\\ f'(c) = 0, \\; f''(c) > 0 &\\implies \\text{Local Minimum} \\end{aligned}",
              "vars": [
                [
                  "$c$",
                  "critical number where $f'(c) = 0$ (or $f'(c)$ is undefined)"
                ],
                [
                  "$f''(c)$",
                  "concavity test: `< 0` concave down (frown = peak/max), `> 0` concave up (smile = valley/min)"
                ],
                [
                  "Inflection point",
                  "point where $f''(x)$ actually **changes sign** (concave up $\\leftrightarrow$ concave down)"
                ]
              ],
              "steps": [
                "Write the target quantity as a function of a **single** variable using any constraint equation.",
                "Differentiate and set $f'(x) = 0$ to find critical points.",
                "Check $f''(c)$ (or sign change of $f'$) to confirm maximum vs. minimum, and check endpoints on closed intervals."
              ],
              "variations": [
                "**First Derivative Test:** If $f'$ goes `+` to `-`, it is a **max**; `-` to `+`, it is a **min**; no sign change $\\implies$ neither!",
                "**Inconclusive $f''(c) = 0$:** Does NOT automatically mean an inflection point—test $f''$ on both sides (e.g., $y = x^4$ has a minimum at $0$, not an inflection point!)."
              ],
              "example": "For $f(x) = x^3 - 3x$: $f'(x) = 3x^2 - 3 = 0 \\implies x = \\pm 1$; $f''(x) = 6x$. At $x = -1$, $f'' = -6 < 0 \\implies$ local max $(-1, 2)$; at $x = 1$, $f'' = +6 > 0 \\implies$ local min $(1, -2)$; at $x = 0$, $f''$ flips sign $\\implies$ inflection point $(0, 0)$.",
              "trap": "Setting $f''(x) = 0$ ONLY gives a **candidate** inflection point—it is a real inflection point ONLY if $f''$ **changes sign** across it!",
              "problem": "Locate all local extrema and inflection points of $f(x) = x^3 - 3x$, and state why $f''(c) = 0$ alone does not prove an inflection point.",
              "answer": "Local max **$(-1, 2)$**, local min **$(1, -2)$**, inflection **$(0, 0)$**; $f''$ must **change sign** across $c$ (e.g., $x^4$ has $f''(0)=0$ yet a minimum).",
              "walkthrough": "$f'(x) = 3x^2 - 3 = 0 \\implies x = \\pm 1$; $f''(x) = 6x$ is negative at $-1$ (max), positive at $+1$ (min), and flips sign at $x = 0$ (inflection)."
            },
            {
              "label": "Optimization Shortcut: Closed vs. Open-Top Cylinders",
              "eq": "\\begin{aligned} \\text{Closed cylinder (min } S\\text{):} &\\quad h = 2r = D \\\\ \\text{Open-top cylinder (min } S\\text{):} &\\quad h = r \\end{aligned}",
              "vars": [
                [
                  "$r, h, D$",
                  "base radius, height, and diameter ($D = 2r$) of the cylindrical tank"
                ],
                [
                  "$S, V$",
                  "total surface area ($2\\pi r^2 + 2\\pi rh$ closed; $\\pi r^2 + 2\\pi rh$ open-top) for fixed volume $V = \\pi r^2 h$"
                ]
              ],
              "steps": [
                "Read carefully whether the tank has a **lid** (closed: 2 circular ends) or is **open at the top** (1 circular bottom).",
                "For a **closed** tank of minimum surface area at fixed $V$: height equals diameter ($h = 2r$), so $r = (V / (2\\pi))^{1/3}$.",
                "For an **open-top** tank of minimum surface area at fixed $V$: height equals radius ($h = r$), so $r = (V / \\pi)^{1/3}$!"
              ],
              "variations": [
                "**Different material costs:** If bottom/top costs $c_b$ per $\\text{m}^2$ and wall costs $c_w$, total base cost equals half of wall cost at optimum (closed: $h/r = 2 c_b / c_w$; open: $h/r = c_b / c_w$).",
                "**Max cylinder inside a cone (radius $R$, height $H$):** Optimal cylinder has $r = \\frac{2}{3}R$ and $h = \\frac{1}{3}H$ ($V_{\\text{cyl}} = \\frac{4}{9}V_{\\text{cone}}$).",
                "**Max cylinder inside a sphere (radius $R$):** Optimal cylinder has $h = \\frac{2R}{\\sqrt{3}}$ and $r = R\\sqrt{2/3}$."
              ],
              "example": "For fixed volume $V = 16\\pi\\text{ m}^3$: a **closed** tank with minimum surface area has $h = 2r \\implies 2\\pi r^3 = 16\\pi \\implies r = 2\\text{ m}, h = 4\\text{ m}$ ($S = 24\\pi = 75.40\\text{ m}^2$). An **open-top** tank of the same volume has $h = r = 16^{1/3} = 2.52\\text{ m}$.",
              "trap": "April 2025 Board Exam favorite! Do NOT confuse **open-top ($h = r$)** with **closed-top ($h = 2r$)**—the missing lid cuts the optimal height-to-radius ratio in half!",
              "problem": "For fixed volume $V = 16\\pi\\text{ m}^3$, find optimal radius $r$ and height $h$ minimizing surface area for a **closed** tank versus an **open-top** tank.",
              "answer": "Closed: **$r = 2\\text{ m},\\; h = 4\\text{ m}$** ($h = 2r$); Open-top: **$r = h = 2.52\\text{ m}$** ($h = r$).",
              "walkthrough": "Closed tank minimizes area at $h = 2r \\implies 2\\pi r^3 = 16\\pi \\implies r = 2, h = 4$. Open-top removes one circular lid so $h = r \\implies \\pi r^3 = 16\\pi \\implies r = h = 16^{1/3} = 2.52\\text{ m}$."
            },
            {
              "label": "Optimization Shortcuts: Economical Boat Speed & Inscribed Shapes",
              "eq": "\\begin{aligned} \\text{Cost/hr} \\propto v^n &\\implies v_{\\text{opt}} = \\frac{n}{n - 1}\\,c \\\\ n = 3 &\\implies v_{\\text{opt}} = 1.5c \\\\ \\text{Max rect. in } \\triangle &\\implies A_{\\max} = \\frac{1}{2}A_{\\triangle} \\end{aligned}",
              "vars": [
                [
                  "$v$",
                  "boat's economical speed **in still water** moving upstream against current $c$"
                ],
                [
                  "$c$",
                  "river current speed (net upstream ground speed is $v - c$)"
                ],
                [
                  "$n$",
                  "power law of hourly fuel cost (standard REE problem uses cube law $n = 3$, giving $v = 1.5c$!)"
                ]
              ],
              "steps": [
                "For the upstream boat problem: total trip cost $= (\\text{cost/hr}) \\times \\frac{D}{v - c} = k D \\frac{v^n}{v - c}$.",
                "Differentiate $\\frac{v^n}{v - c}$ and set to zero $\\implies n v^{n-1}(v - c) - v^n = 0 \\implies v = \\frac{n}{n-1}c$.",
                "For an inscribed rectangle under a symmetric parabola $y = H - kx^2$, set width $= 2x$, maximize $A = 2x(H - kx^2)$."
              ],
              "variations": [
                "**Strongest vs. Stiffest beam from a circular log (diameter $D$):** Strongest ($\\propto bh^2$) gives $h = \\sqrt{2}\\,b$; **Stiffest** ($\\propto bh^3$) gives $h = \\sqrt{3}\\,b$!",
                "**Max rectangle in a circle/ellipse:** In a circle of radius $R$, it is a **square** ($s = R\\sqrt{2}$, $A = 2R^2$); in ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$, $A_{\\max} = 2ab$.",
                "**Fixed perimeter rectangle:** Maximum area is always a **square** (or $L = 2W$ if one side is an existing wall/river!)."
              ],
              "example": "If a river flows at $c = 4\\text{ km/h}$ and hourly fuel cost is proportional to $v^3$, most economical still-water speed upstream is $v = 1.5(4) = 6.0\\text{ km/h}$ (net upstream speed $= 2\\text{ km/h}$). For a rectangle under $y = 12 - x^2$: $A = 2x(12 - x^2) \\implies A' = 24 - 6x^2 = 0 \\implies x = 2$, $A_{\\max} = 4(8) = 32$.",
              "trap": "In the boat problem, check whether the prompt asks for speed **relative to still water** ($v = 1.5c$) or speed **relative to the shore** ($v - c = 0.5c$)! And for symmetric curves, don't forget the full rectangle width is **$2x$**, not $x$!",
              "problem": "A river flows at $c = 4\\text{ km/h}$ and hourly fuel cost varies as $v^3$. Find the most economical still-water speed upstream (and ground speed), plus the maximum rectangle area under $y = 12 - x^2$.",
              "answer": "Still-water **$v = 6.0\\text{ km/h}$** (ground speed **$2.0\\text{ km/h}$**); max rectangle area **$A = 32$**.",
              "walkthrough": "For $n = 3$, $v = \\frac{3}{2}c = 1.5(4) = 6.0\\text{ km/h}$ (upstream speed $v - c = 2.0\\text{ km/h}$). Under $y = 12 - x^2$, maximize $A = 2x(12 - x^2) \\implies A' = 24 - 6x^2 = 0 \\implies x = 2, A = 4(8) = 32$."
            },
            {
              "label": "Related Rates (Time-Rates Chain Rule)",
              "eq": "\\begin{aligned} \\frac{dQ}{dt} &= \\frac{dQ}{dx}\\cdot\\frac{dx}{dt} \\\\ V_{\\text{cone}} &= \\frac{1}{3}\\pi r^2 h \\end{aligned}",
              "vars": [
                [
                  "$dQ/dt$",
                  "rate at which a quantity (volume, area, shadow, distance) changes over time $t$"
                ],
                [
                  "$dx/dt$",
                  "known rate of change of the driving variable (positive if growing, **negative** if shrinking!)"
                ],
                [
                  "$r, h$",
                  "radius and height—eliminate one using the given ratio BEFORE differentiating!"
                ]
              ],
              "steps": [
                "Draw a quick sketch and write ONE geometry equation linking the variables.",
                "If a fixed proportion is given (like conical sand pile $h = r/3$ or similar triangles), substitute it FIRST to drop down to 1 variable.",
                "**Differentiate both sides with respect to time $t$**, and ONLY THEN plug in the instant snapshot numbers!"
              ],
              "variations": [
                "**Moving shadow (lamppost height $H$, person height $h$):** By similar triangles $\\frac{H}{x + s} = \\frac{h}{s} \\implies s = \\frac{h}{H - h}x$; tip of shadow moves at $\\frac{d(x+s)}{dt} = \\frac{H}{H - h}\\frac{dx}{dt}$!",
                "**Sliding ladder (length $L$):** $x^2 + y^2 = L^2 \\implies x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$ (watch the negative sign on the falling end!).",
                "**Expanding sphere/balloon:** $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$ (notice $\\frac{dV}{dr}$ is literally the surface area $4\\pi r^2$!)."
              ],
              "example": "Sand pours at $18\\pi\\text{ cm}^3/\\text{s}$ into a conical pile where height is always $1/3$ of radius ($r = 3h$). Then $V = \\frac{1}{3}\\pi(3h)^2 h = 3\\pi h^3 \\implies \\frac{dV}{dt} = 9\\pi h^2 \\frac{dh}{dt}$. At $h = 2\\text{ cm}$: $\\frac{dh}{dt} = \\frac{18\\pi}{9\\pi(4)} = 0.5\\text{ cm/s}$.",
              "trap": "NEVER plug the snapshot number (like $h = 2$) into the equation BEFORE differentiating—if you do, the derivative turns into zero!",
              "problem": "Sand pours at $18\\pi\\text{ cm}^3/\\text{s}$ into a cone whose height is always $1/3$ of its radius ($r = 3h$). How fast is $h$ rising when $h = 2\\text{ cm}$?",
              "answer": "**$0.5\\text{ cm/s}$**",
              "walkthrough": "Substitute the fixed ratio $r = 3h$ FIRST: $V = \\frac{1}{3}\\pi(3h)^2 h = 3\\pi h^3$. Differentiate w.r.t. $t$: $\\frac{dV}{dt} = 9\\pi h^2 \\frac{dh}{dt}$. Now plug $h = 2$: $\\frac{dh}{dt} = \\frac{18\\pi}{36\\pi} = 0.5\\text{ cm/s}$."
            }
          ]
        }
      ]
    },
    {
      "id": "calc-int-tech",
      "heading": "3. Integration Techniques & Wallis's Formula",
      "lead": "Integration reverses differentiation. Recognizing the right technique in the first 10 seconds—substitution, parts, trig sub, partial fractions, or Wallis's shortcut—saves minutes per exam item.",
      "blocks": [
        {
          "type": "concept",
          "title": "Basic Integrals, u-Substitution & Integration by Parts",
          "body": "Always check **basic forms** and **$u$-substitution** first before reaching for heavier tools. When integrating a product of two unrelated types (like $x e^x$ or $x \\ln x$), switch straight to **Integration by Parts** using the **LIATE** priority order.",
          "formulas": [
            {
              "label": "Fundamental Theorem & Core Antiderivatives",
              "eq": "\\begin{aligned} \\int_a^b f(x)\\,dx &= F(b) - F(a) \\\\ \\int u^n\\,du &= \\frac{u^{n+1}}{n+1} + C \\;\\; (n \\ne -1) \\\\ \\int \\frac{du}{u} &= \\ln|u| + C \\end{aligned}",
              "vars": [
                [
                  "$F(x)$",
                  "any antiderivative of $f(x)$ (meaning $F'(x) = f(x)$)"
                ],
                [
                  "$a, b$",
                  "lower and upper limits of a definite integral (no $+C$ needed)"
                ],
                [
                  "$C$",
                  "constant of integration (REQUIRED on indefinite integrals!)"
                ]
              ],
              "steps": [
                "Rewrite roots and bottom powers as fractional/negative exponents ($1/x^2 = x^{-2}$, $\\sqrt{x} = x^{1/2}$).",
                "Integrate term by term using Power Rule (except $u^{-1} \\to \\ln|u|$!).",
                "For definite integrals, plug in the **top** limit $b$ minus the **bottom** limit $a$."
              ],
              "variations": [
                "**Exponential & log favorites:** $\\int e^u du = e^u + C$; $\\int a^u du = \\frac{a^u}{\\ln a} + C$; $\\int \\ln u\\,du = u\\ln u - u + C$.",
                "**Trig favorites:** $\\int \\sin u\\,du = -\\cos u + C$; $\\int \\cos u\\,du = \\sin u + C$; $\\int \\tan u\\,du = \\ln|\\sec u| + C$; $\\int \\sec u\\,du = \\ln|\\sec u + \\tan u| + C$.",
                "**Flipping limits:** $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$."
              ],
              "example": "Evaluate $\\int_1^3 \\left(3x^2 + \\frac{2}{x}\\right)dx = \\left[x^3 + 2\\ln|x|\\right]_1^3 = (27 + 2\\ln 3) - (1 + 0) = 26 + 2\\ln 3 = 28.197$.",
              "trap": "Watch the sign of trig integrals! $\\int \\sin x\\,dx = -\\cos x$ (MINUS!) and $\\int \\cos x\\,dx = +\\sin x$ (PLUS!)—exact opposite signs from differentiation!",
              "problem": "Evaluate $\\int_1^3 \\left(3x^2 + \\frac{2}{x}\\right)dx$.",
              "answer": "**$26 + 2\\ln 3 \\approx 28.197$**",
              "walkthrough": "Antiderivative is $x^3 + 2\\ln|x|$. Evaluate at top minus bottom: $(27 + 2\\ln 3) - (1 + 0) = 26 + 2\\ln 3 \\approx 28.197$."
            },
            {
              "label": "u-Substitution & Inverse-Trig Integrals",
              "eq": "\\begin{aligned} \\int \\frac{du}{\\sqrt{a^2 - u^2}} &= \\arcsin\\frac{u}{a} + C \\\\ \\int \\frac{du}{a^2 + u^2} &= \\frac{1}{a}\\arctan\\frac{u}{a} + C \\end{aligned}",
              "vars": [
                [
                  "$u$",
                  "chosen inner expression whose derivative $du$ already sits (up to a constant) inside the integral"
                ],
                [
                  "$a$",
                  "positive constant ($a > 0$, take the square root of the constant term $a^2$!)"
                ]
              ],
              "steps": [
                "Pick $u$ as the 'inside' piece (inside a power, root, exponent, or denominator) and compute $du = u'(x)\\,dx$.",
                "Balance any missing constant multiplier (e.g., if $du = 2e^x dx$, pull out $1/2$).",
                "For definite integrals, either **convert the limits** to $u$-values right away OR substitute $x$ back before plugging in $a$ and $b$."
              ],
              "variations": [
                "**Inverse secant form:** $\\int \\frac{du}{u\\sqrt{u^2 - a^2}} = \\frac{1}{a}\\operatorname{arcsec}\\frac{|u|}{a} + C$.",
                "**Excel classic pattern:** $\\int \\frac{e^x\\,dx}{\\sqrt{1 - 4e^{2x}}}$ sets $u = 2e^x, du = 2e^x dx \\implies \\frac{1}{2}\\arcsin(2e^x) + C$!",
                "**Complete the square:** Turn $x^2 + 4x + 13$ into $(x + 2)^2 + 3^2$ to unlock $\\frac{1}{a}\\arctan(u/a)$."
              ],
              "example": "Evaluate $\\int_0^2 \\frac{dx}{4 + x^2}$: here $a = 2, u = x$, so $\\left[\\frac{1}{2}\\arctan\\frac{x}{2}\\right]_0^2 = \\frac{1}{2}(\\arctan 1 - \\arctan 0) = \\frac{1}{2}\\cdot\\frac{\\pi}{4} = \\frac{\\pi}{8} = 0.3927$.",
              "trap": "Notice $\\arcsin(u/a)$ has **NO** $1/a$ factor out front, while $\\arctan(u/a)$ DOES have **$1/a$** out front!",
              "problem": "Evaluate $\\int_0^2 \\frac{dx}{4 + x^2}$ and state the missing-factor trap between $\\arcsin(u/a)$ and $\\arctan(u/a)$.",
              "answer": "**$\\pi/8 \\approx 0.3927$**; $\\arctan(u/a)$ requires **$1/a$** in front, while $\\arcsin(u/a)$ has **no** $1/a$.",
              "walkthrough": "With $a = 2, u = x$: $\\left[\\frac{1}{2}\\arctan(x/2)\\right]_0^2 = \\frac{1}{2}(\\pi/4 - 0) = \\pi/8 \\approx 0.3927$."
            },
            {
              "label": "Integration by Parts (LIATE Priority Rule)",
              "eq": "\\int u\\,dv = u v - \\int v\\,du",
              "vars": [
                [
                  "$u$",
                  "factor you **differentiate** (pick first in **LIATE**: Logs, Inverse trig, Algebraic, Trig, Exponential)"
                ],
                [
                  "$dv$",
                  "remaining factor you **integrate** (easy to integrate, like $e^x dx$ or $\\cos x\\,dx$)"
                ]
              ],
              "steps": [
                "Use **LIATE** to choose $u$ (the higher type on the list) and assign the rest to $dv$.",
                "Differentiate $u$ to get $du$, and integrate $dv$ to get $v$.",
                "Plug into $uv - \\int v\\,du$ (repeat—or use the Tabular Method—if a polynomial power remains)."
              ],
              "variations": [
                "**Tabular (DI) shortcut:** When $u = x^n$ and $dv = e^{ax}$ or $\\sin(ax)$, differentiate $u$ down to $0$, integrate $dv$ alongside it, and multiply diagonally with alternating `+ - + -` signs!",
                "**Boomerang (cyclic) trick:** For $\\int e^{ax}\\sin(bx)\\,dx$, apply parts twice until the original integral reappears on the right, then move it over and divide.",
                "**Solo log/inverse trig:** For $\\int \\ln x\\,dx$, choose $u = \\ln x$ and $dv = 1\\,dx$!"
              ],
              "example": "Evaluate $\\int_0^1 x e^x\\,dx$: pick $u = x$ (Algebraic), $dv = e^x dx$ (Exponential), so $du = dx, v = e^x$. Result: $[x e^x - e^x]_0^1 = (e - e) - (0 - 1) = 1.0$.",
              "trap": "Don't forget the minus sign in $uv - \\int v\\,du$—and when evaluating definite integrals, evaluate BOTH $uv$ and $\\int v\\,du$ between the limits $[a, b]$!",
              "problem": "Evaluate $\\int_0^1 x e^x\\,dx$ using LIATE to choose $u$ and $dv$.",
              "answer": "**$1.0$**",
              "walkthrough": "Algebraic ($x$) beats Exponential ($e^x$) in LIATE, so $u = x, dv = e^x dx \\implies du = dx, v = e^x$. Then $[xe^x - e^x]_0^1 = (e - e) - (0 - 1) = 1.0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Trig Substitution, Partial Fractions & Wallis's Formula",
          "body": "Three specialized engines clear the toughest board-exam integrals: **Trig Substitution** removes $\\sqrt{a^2 \\pm u^2}$ radicals, **Partial Fractions** splits rational fractions into simple logs, and **Wallis's Formula** evaluates $\\int_0^{\\pi/2}\\sin^m x\\cos^n x\\,dx$ in 5 seconds flat!",
          "formulas": [
            {
              "label": "Trigonometric Substitution",
              "eq": "\\begin{aligned} \\sqrt{a^2 - u^2} &\\to u = a\\sin\\theta \\quad (du = a\\cos\\theta\\,d\\theta) \\\\ \\sqrt{a^2 + u^2} &\\to u = a\\tan\\theta, \\quad \\sqrt{u^2 - a^2} \\to u = a\\sec\\theta \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "positive constant inside the radical (square root of $a^2$)"
                ],
                [
                  "$\\theta$",
                  "auxiliary triangle angle used to convert the radical into $a\\cos\\theta$, $a\\sec\\theta$, or $a\\tan\\theta$"
                ]
              ],
              "steps": [
                "Match the radical pattern to the right substitution (`a^2 - u^2` $\\to \\sin$, `a^2 + u^2` $\\to \\tan$, `u^2 - a^2` $\\to \\sec$).",
                "Replace BOTH the radical AND **$du$** (never forget $du$!).",
                "Integrate in $\\theta$, then either use transformed $\\theta$-limits (definite) or draw the right triangle to return to $u$ (indefinite)."
              ],
              "variations": [
                "**Quarter-circle shortcut:** $\\int_0^a \\sqrt{a^2 - x^2}\\,dx$ is literally a quarter-circle of radius $a$, so its exact value is immediately $\\frac{\\pi a^2}{4}$!",
                "**Pythagorean identities used:** $1 - \\sin^2\\theta = \\cos^2\\theta$, $1 + \\tan^2\\theta = \\sec^2\\theta$, $\\sec^2\\theta - 1 = \\tan^2\\theta$."
              ],
              "example": "Evaluate $\\int_0^3 \\sqrt{9 - x^2}\\,dx$: set $x = 3\\sin\\theta, dx = 3\\cos\\theta\\,d\\theta$, limits $\\theta = 0$ to $\\pi/2$. That becomes $\\int_0^{\\pi/2} 9\\cos^2\\theta\\,d\\theta = \\frac{9\\pi}{4} = 7.069$ (matching $\\frac{1}{4}\\pi(3^2)$!).",
              "trap": "Forgetting to replace $dx$ with $a\\cos\\theta\\,d\\theta$ (or forgetting to update limits when switching from $x$ to $\\theta$) wrecks the answer!",
              "problem": "Choose the trig substitution for $\\int_0^3 \\sqrt{9 - x^2}\\,dx$ and find its exact value.",
              "answer": "Use **$x = 3\\sin\\theta$**; exact value **$9\\pi/4 \\approx 7.069$** (quarter-circle of radius $3$).",
              "walkthrough": "With $x = 3\\sin\\theta, dx = 3\\cos\\theta\\,d\\theta$ on $\\theta \\in [0, \\pi/2]$, the integral becomes $9\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta = 9(\\pi/4) = 9\\pi/4$."
            },
            {
              "label": "Partial Fractions Decomposition",
              "eq": "\\frac{P(x)}{(x - r_1)(x - r_2)} = \\frac{A}{x - r_1} + \\frac{B}{x - r_2}",
              "vars": [
                [
                  "$P(x)$",
                  "numerator polynomial (degree MUST be strictly LESS than denominator degree first!)"
                ],
                [
                  "$A, B$",
                  "constants solved fastest by the **Heaviside cover-up trick** (plug in $x = r_1$ and $x = r_2$)"
                ]
              ],
              "steps": [
                "Check degrees: if top degree $\\ge$ bottom degree, do **long division** first!",
                "Factor the denominator completely and write one fraction per factor.",
                "Solve for $A, B, \\dots$ by plugging in roots (cover-up), then integrate each piece into $\\ln$ or $\\arctan$."
              ],
              "variations": [
                "**Repeated linear factor $(x - r)^2$:** Needs BOTH $\\frac{A}{x - r} + \\frac{B}{(x - r)^2}$.",
                "**Irreducible quadratic $(x^2 + k)$:** Numerator must be linear: $\\frac{Ax + B}{x^2 + k}$ (splits into $\\ln$ + $\\arctan$).",
                "**Log-quotient shortcut:** $\\int \\frac{du}{u^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{u - a}{u + a}\\right| + C$."
              ],
              "example": "Evaluate $\\int_2^3 \\frac{2\\,dx}{x^2 - 1}$: split $\\frac{2}{(x-1)(x+1)} = \\frac{1}{x-1} - \\frac{1}{x+1}$. Integrating gives $\\left[\\ln\\frac{x-1}{x+1}\\right]_2^3 = \\ln\\frac{2}{4} - \\ln\\frac{1}{3} = \\ln\\frac{3}{2} = 0.4055$.",
              "trap": "If top degree $\\ge$ bottom degree (improper fraction like $\\frac{x^2}{x^2 - 1}$), jumping straight to partial fractions without dividing first ALWAYS fails!",
              "problem": "Evaluate $\\int_2^3 \\frac{2\\,dx}{x^2 - 1}$, and state what step is mandatory first if integrating $\\frac{x^2}{x^2 - 1}$.",
              "answer": "**$\\ln(3/2) \\approx 0.4055$**; for $\\frac{x^2}{x^2 - 1}$ (top degree $\\ge$ bottom degree), you MUST do **polynomial long division first**.",
              "walkthrough": "Split $\\frac{2}{(x-1)(x+1)} = \\frac{1}{x-1} - \\frac{1}{x+1}$. Integrating gives $\\left[\\ln\\frac{x-1}{x+1}\\right]_2^3 = \\ln(1/2) - \\ln(1/3) = \\ln(3/2) \\approx 0.4055$."
            },
            {
              "label": "Wallis's Formula (Exact Integral on [0, π/2])",
              "eq": "\\begin{aligned} \\int_0^{\\pi/2} &\\sin^m x \\cos^n x\\,dx \\\\ &= \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots}\\cdot\\alpha \\end{aligned}",
              "vars": [
                [
                  "$m, n$",
                  "non-negative integer powers of $\\sin x$ and $\\cos x$ (stop each descending chain at `1` or `2`!)"
                ],
                [
                  "$\\alpha$",
                  "**$\\pi/2$** ONLY when **BOTH $m$ and $n$ are even** (including `0`); otherwise **$\\alpha = 1$**!"
                ]
              ],
              "steps": [
                "Confirm the limits are exact **$0$ to $\\pi/2$** (rescale or use symmetry first if limits are $0$ to $\\pi$ or $0$ to $2\\pi$!).",
                "Build the top from $(m-1)(m-3)\\cdots$ and $(n-1)(n-3)\\cdots$ stepping down by `2` until hitting `1` or `2` (use `1` if power is `0` or `1`).",
                "Build the bottom from $(m+n)(m+n-2)\\cdots$ stepping down by `2`, then multiply by $\\alpha = \\pi/2$ (both even) or $\\alpha = 1$ (at least one odd)."
              ],
              "variations": [
                "**Single trig power ($n = 0$):** $\\int_0^{\\pi/2} \\sin^m x\\,dx$ uses just $[(m-1)(m-3)\\cdots]/[m(m-2)\\cdots] \\cdot \\alpha$ ($\\alpha = \\pi/2$ if $m$ even, `1` if $m$ odd).",
                "**Interval $[0, \\pi]$:** For $\\sin^m x$, symmetric so multiply $[0, \\pi/2]$ by **`2`**; for $\\cos^n x$ with **odd** $n$, positive & negative halves cancel to **`0`**!",
                "**Substitution $\\theta = kx$:** If integrating $\\sin^m(2x)$ from $0$ to $\\pi/4$, let $u = 2x$ so limits become $[0, \\pi/2]$ with factor $1/2$!"
              ],
              "example": "Both even: $\\int_0^{\\pi/2}\\sin^4 x\\cos^2 x\\,dx = \\frac{(3\\cdot 1)(1)}{6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{32} = 0.0982$. One odd: $\\int_0^{\\pi/2}\\sin^3 x\\cos^2 x\\,dx = \\frac{(2)(1)}{5\\cdot 3\\cdot 1}\\cdot 1 = \\frac{2}{15} = 0.1333$.",
              "trap": "The #1 Wallis error: multiplying by $\\pi/2$ when one exponent is **odd** (only even-even gets $\\pi/2$!), OR forgetting that $0$ counts as an **even** integer!",
              "problem": "Use Wallis's Formula to evaluate both $\\int_0^{\\pi/2}\\sin^4 x\\cos^2 x\\,dx$ and $\\int_0^{\\pi/2}\\sin^3 x\\cos^2 x\\,dx$.",
              "answer": "**$\\pi/32 \\approx 0.0982$** (both even $\\implies \\alpha = \\pi/2$) and **$2/15 \\approx 0.1333$** (one odd $\\implies \\alpha = 1$).",
              "walkthrough": "Even-even: $\\frac{(3\\cdot 1)(1)}{6\\cdot 4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{\\pi}{32}$. Odd-even: $\\frac{(2)(1)}{5\\cdot 3\\cdot 1}\\cdot 1 = \\frac{2}{15}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Integration Technique Selector: Matching Integrands & Avoiding Traps",
          "headers": [
            "Integrand Pattern",
            "First-Choice Technique",
            "Classic Failure Trap"
          ],
          "rows": [
            [
              "Inner function $u$ plus its derivative $u'\\,dx$ nearby",
              "**$u$-Substitution**",
              "Forgetting to convert definite limits to $u$-values (or forgetting to substitute $x$ back)."
            ],
            [
              "Product of mismatched types ($x e^x$, $x\\ln x$, $e^x\\sin x$)",
              "**Integration by Parts** (LIATE for $u$)",
              "Picking $u = e^x$ instead of $x$ makes the integral worse; forgetting the minus sign in $uv - \\int v\\,du$."
            ],
            [
              "Radicals $\\sqrt{a^2 - u^2}$, $\\sqrt{a^2 + u^2}$, $\\sqrt{u^2 - a^2}$",
              "**Trigonometric Substitution** ($\\sin, \\tan, \\sec$)",
              "Forgetting to substitute $du$ (e.g., $a\\cos\\theta\\,d\\theta$) alongside the radical."
            ],
            [
              "Rational function $P(x)/Q(x)$ with factorable $Q(x)$",
              "**Partial Fractions**",
              "Fails whenever $\\deg P \\ge \\deg Q$—you MUST run **polynomial long division first**!"
            ],
            [
              "$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$",
              "**Wallis's Formula**",
              "Multiplying by $\\pi/2$ when either $m$ or $n$ is odd, or using Wallis when limits are NOT $[0, \\pi/2]$."
            ]
          ],
          "problem": "Select the best integration technique for (a) $\\int \\frac{x^3 + 1}{x^2 - 4}\\,dx$, (b) $\\int x^2 \\ln x\\,dx$, and (c) $\\int \\frac{dx}{\\sqrt{25 - x^2}}$, and flag the first step required for (a).",
          "answer": "(a) **Long division first**, then **Partial Fractions**; (b) **Integration by Parts** ($u = \\ln x$); (c) **Inverse Sine** ($\\arcsin(x/5)$) or Trig Sub ($x = 5\\sin\\theta$).",
          "walkthrough": "Because $\\deg(x^3+1) = 3 \\ge 2$, partial fractions fails until long division splits off a polynomial quotient plus a proper remainder. In (b), Logs beat Algebraic in LIATE ($u = \\ln x, dv = x^2 dx$). In (c), match directly to $\\int du/\\sqrt{a^2 - u^2} = \\arcsin(u/a) + C$."
        }
      ]
    },
    {
      "id": "calc-int-apps",
      "heading": "4. Areas, Volumes of Revolution & Pappus's Theorems",
      "lead": "Slicing a 2D shape into thin rectangles and spinning it around an axis builds 3D volumes—or skip integrals completely using Pappus's two centroid theorems!",
      "blocks": [
        {
          "type": "concept",
          "title": "Area Between Curves, Disk/Washer & Cylindrical Shells",
          "body": "Always pick the strip direction that keeps a single top/bottom (or right/left) boundary from start to finish. When revolving that strip: **perpendicular to axis $\\to$ Disk/Washer**; **parallel to axis $\\to$ Cylindrical Shell**.",
          "formulas": [
            {
              "label": "Area Between Two Curves",
              "eq": "\\begin{aligned} A &= \\int_a^b \\left(y_{\\text{top}} - y_{\\text{bot}}\\right)dx \\\\ &= \\int_c^d \\left(x_{\\text{right}} - x_{\\text{left}}\\right)dy \\end{aligned}",
              "vars": [
                [
                  "$y_{\\text{top}}, y_{\\text{bot}}$",
                  "upper and lower curve heights for vertical strips ($dx$)"
                ],
                [
                  "$x_{\\text{right}}, x_{\\text{left}}$",
                  "rightmost and leftmost curve edges for horizontal strips ($dy$)"
                ],
                [
                  "$a, b$ (or $c, d$)",
                  "intersection coordinates found by setting the two curves equal"
                ]
              ],
              "steps": [
                "Set the two curve equations equal to locate the crossing limits $a$ and $b$.",
                "Test one midpoint $x$ between $a$ and $b$ to verify which curve is strictly on TOP (or RIGHT).",
                "Integrate `(top - bottom) dx` or `(right - left) dy`—area MUST come out positive!"
              ],
              "variations": [
                "**Parabola-line shortcut (Archimedes):** Area enclosed between $y = ax^2 + bx + c$ and a line crossing at $x_1, x_2$ is ALWAYS $\\frac{|a|}{6}(x_2 - x_1)^3$!",
                "**Power-curve spandrel $y = kx^n$ on $[0, b]$ (height $h$):** Area $= \\frac{bh}{n + 1}$ (e.g., under $y = x^2$ is $\\frac{1}{3}bh$!)."
              ],
              "example": "Area between $y = 4x - x^2$ and $y = x$: intersections at $4x - x^2 = x \\implies x = 0, 3$. Since $4x - x^2 \\ge x$ on $[0, 3]$, $A = \\int_0^3 (3x - x^2)\\,dx = \\left[\\frac{3}{2}x^2 - \\frac{1}{3}x^3\\right]_0^3 = 13.5 - 9 = 4.5$.",
              "trap": "If two curves cross in the middle of $[a, b]$, split the integral at the crossing point—otherwise negative and positive areas cancel each other out!",
              "problem": "Find the area enclosed between $y = 4x - x^2$ and $y = x$.",
              "answer": "**$4.5$ sq. units**",
              "walkthrough": "Intersections: $4x - x^2 = x \\implies x = 0, 3$. Since $4x - x^2 \\ge x$ on $[0, 3]$, $A = \\int_0^3 (3x - x^2)\\,dx = [1.5x^2 - x^3/3]_0^3 = 13.5 - 9 = 4.5$."
            },
            {
              "label": "Volume of Revolution: Disk & Washer (Ring) Methods",
              "eq": "V = \\pi \\int_a^b \\left([R(x)]^2 - [r(x)]^2\\right)dx",
              "vars": [
                [
                  "$R(x)$",
                  "outer radius: perpendicular distance from the **axis of rotation** to the FAR edge"
                ],
                [
                  "$r(x)$",
                  "inner radius: distance from the axis to the NEAR edge (`0` for a solid Disk with no hole!)"
                ],
                [
                  "$dx$",
                  "strip thickness (strip is **perpendicular** to the axis of rotation)"
                ]
              ],
              "steps": [
                "Draw a strip **perpendicular** to the rotation axis (vertical $dx$ for horizontal axes like $x$-axis or $y = k$).",
                "Measure outer radius $R$ and inner radius $r$ straight from the **axis of rotation** (e.g., from $y = k$, radius is $|y - k|$!).",
                "Square EACH radius separately (`R^2 - r^2`), integrate, and multiply by $\\pi$."
              ],
              "variations": [
                "**Vertical axis of rotation ($y$-axis or $x = c$):** Use horizontal strips ($dy$) with $R(y)$ and $r(y)$ measured horizontally from $x = c$.",
                "**Solid Disk ($r = 0$):** Collapses to $V = \\pi \\int_a^b [R(x)]^2\\,dx$."
              ],
              "example": "Revolve the region between $y = \\sqrt{x}$ (top) and $y = x$ (bottom) on $[0, 1]$ about the $x$-axis: $V = \\pi \\int_0^1 [(\\sqrt{x})^2 - x^2]\\,dx = \\pi\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{\\pi}{6} = 0.5236$.",
              "trap": "NEVER write $\\pi \\int (R - r)^2\\,dx$! A washer's area is outer disk minus inner hole: **$\\pi(R^2 - r^2)$**, NOT $\\pi(R - r)^2$!",
              "problem": "Revolve the region between $y = \\sqrt{x}$ and $y = x$ on $[0, 1]$ about the $x$-axis using Washers.",
              "answer": "**$\\pi/6 \\approx 0.5236$ cu. units**",
              "walkthrough": "Strip perpendicular to $x$-axis ($dx$): outer radius $R = \\sqrt{x}$, inner radius $r = x$. Integrate $\\pi\\int_0^1 (x - x^2)\\,dx = \\pi(1/2 - 1/3) = \\pi/6$."
            },
            {
              "label": "Volume of Revolution: Cylindrical Shell Method",
              "eq": "V = 2\\pi \\int_a^b r_{\\text{shell}} \\, h_{\\text{shell}}\\,dx",
              "vars": [
                [
                  "$r_{\\text{shell}}$",
                  "perpendicular distance from the strip to the axis of rotation (for $y$-axis, $r = x$; for $x = c$, $r = |x - c|$)"
                ],
                [
                  "$h_{\\text{shell}}$",
                  "length (height) of the strip parallel to the axis ($y_{\\text{top}} - y_{\\text{bot}}$)"
                ],
                [
                  "$2\\pi r h\\,dx$",
                  "volume of one thin hollow tin-can wall (circumference $\\times$ height $\\times$ thickness)"
                ]
              ],
              "steps": [
                "Draw a strip **parallel** to the rotation axis (vertical $dx$ for vertical axes like $y$-axis or $x = c$).",
                "Write shell radius $r$ (distance from axis to strip) and shell height $h$ (length of strip).",
                "Integrate $2\\pi \\int r\\,h\\,dx$ across the strip's range."
              ],
              "variations": [
                "**Horizontal axis ($x$-axis or $y = k$):** Use horizontal strips ($dy$): $V = 2\\pi \\int_c^d r(y)\\,h(y)\\,dy$.",
                "**Why Shell beats Washer:** Revolving $y = 2x - x^2$ around the $y$-axis is trivial in Shells (1 line!) without having to invert the quadratic for $x(y)$!"
              ],
              "example": "Revolve $y = 2x - x^2$ ($0 \\le x \\le 2$) about the $y$-axis: shell radius $r = x$, height $h = 2x - x^2$. $V = 2\\pi \\int_0^2 x(2x - x^2)\\,dx = 2\\pi\\left[\\frac{2}{3}x^3 - \\frac{1}{4}x^4\\right]_0^2 = \\frac{8\\pi}{3} = 8.378$.",
              "trap": "Shell method carries **$2\\pi$** (circumference of a cylinder) with $r$ to the FIRST power—Disk/Washer carries **$\\pi$** with $R^2$!",
              "problem": "Revolve $y = 2x - x^2$ ($0 \\le x \\le 2$) about the $y$-axis, and explain why **Shells** beat **Washers** here.",
              "answer": "**$8\\pi/3 \\approx 8.378$**; Shells keep strips vertical ($dx$) so you avoid inverting $y = 2x - x^2$ into two square-root branches $x(y)$.",
              "walkthrough": "Parallel strip at $x$ has radius $r = x$ and height $h = 2x - x^2$: $V = 2\\pi\\int_0^2 x(2x - x^2)\\,dx = 2\\pi[\\frac{2}{3}x^3 - \\frac{1}{4}x^4]_0^2 = \\frac{8\\pi}{3}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Pappus's First & Second Theorems (Board-Exam Super-Shortcuts)",
          "body": "Whenever you already know a curve's length $L$ or a region's area $A$ and its centroid location (like circles, triangles, rectangles, or semicircles), **Pappus's Theorems** give exact revolved surface areas and volumes in ONE multiplication—zero integration!",
          "formulas": [
            {
              "label": "Pappus's First Theorem (Surface Area of Revolution)",
              "eq": "S = 2\\pi \\bar{r}\\, L",
              "vars": [
                [
                  "$S$",
                  "surface area generated by revolving a plane curve about a non-intersecting external axis"
                ],
                [
                  "$\\bar{r}$",
                  "perpendicular distance traveled by the **centroid of the curve** from the rotation axis ($2\\pi\\bar{r}$ = centroid path!)"
                ],
                [
                  "$L$",
                  "total arc length of the generating curve"
                ]
              ],
              "steps": [
                "Confirm the rotation axis does **NOT** cut through the curve (touching at an endpoint is fine).",
                "Find the curve's length $L$ and the perpendicular distance $\\bar{r}$ from its centroid to the axis.",
                "Multiply $2\\pi \\bar{r} L$."
              ],
              "variations": [
                "**Torus (donut) surface area:** Revolving a circle of radius $a$ centered distance $R$ from an axis ($R \\ge a$) gives $S = (2\\pi R)(2\\pi a) = 4\\pi^2 R a$!",
                "**Semicircular arc centroid:** Lies $\\frac{2r}{\\pi}$ from the diameter (check: revolving it around the diameter gives sphere area $2\\pi(\\frac{2r}{\\pi})(\\pi r) = 4\\pi r^2$!)."
              ],
              "example": "Revolve the slanted edge of a right triangle (radius $r = 3$, height $h = 4$, slant length $L = 5$) about the vertical axis to form a cone. Its midpoint sits at $\\bar{r} = 3/2 = 1.5$, so $S = 2\\pi(1.5)(5) = 15\\pi = 47.12$ (matching $\\pi r \\ell$!).",
              "trap": "Pappus's First Theorem uses the centroid of the **WIRE/ARC** ($L$), NOT the filled 2D area—e.g., for a semicircle, wire centroid is $\\frac{2r}{\\pi}$ while filled-area centroid is $\\frac{4r}{3\\pi}$!",
              "problem": "Use Pappus's First Theorem to find the lateral surface area of a cone ($r = 3, h = 4$, slant edge $L = 5$).",
              "answer": "**$15\\pi \\approx 47.12$ sq. units**",
              "walkthrough": "The slant segment of length $L = 5$ has its wire midpoint at horizontal radius $\\bar{r} = 3/2 = 1.5$. Multiply $S = 2\\pi\\bar{r}L = 2\\pi(1.5)(5) = 15\\pi$."
            },
            {
              "label": "Pappus's Second Theorem (Volume of Revolution)",
              "eq": "V = 2\\pi \\bar{r}\\, A",
              "vars": [
                [
                  "$V$",
                  "solid volume generated by revolving a flat 2D area about a non-crossing axis in its plane"
                ],
                [
                  "$\\bar{r}$",
                  "perpendicular distance from the **area's centroid** to the rotation axis"
                ],
                [
                  "$A$",
                  "area of the flat 2D region being revolved"
                ]
              ],
              "steps": [
                "Confirm the rotation axis does **NOT** slice through the interior of the 2D region.",
                "Compute area $A$ and centroid distance $\\bar{r}$ (use point-to-line distance $\\frac{|Ax_c+By_c+C|}{\\sqrt{A^2+B^2}}$ for slanted axes!).",
                "Multiply $V = 2\\pi \\bar{r} A$."
              ],
              "variations": [
                "**Torus volume (April 2025 Board Q11!):** Circle of radius $a$ centered at distance $d$ from a line ($d \\ge a$): $V = (2\\pi d)(\\pi a^2) = 2\\pi^2 a^2 d$!",
                "**Reverse-solving centroid $\\bar{r}$:** If you already know $V$ and $A$, Pappus immediately yields $\\bar{r} = \\frac{V}{2\\pi A}$ (e.g., semicircle rotated gives sphere $\\frac{4}{3}\\pi r^3 \\implies \\bar{r} = \\frac{4r}{3\\pi}$!)."
              ],
              "example": "Revolve the circle $(x - 5)^2 + (y - 2)^2 = 4$ (center $(5, 2)$, radius $a = 2$, area $A = 4\\pi$) about the $y$-axis ($x = 0$). Centroid distance $\\bar{r} = 5$, so $V = 2\\pi(5)(4\\pi) = 40\\pi^2 = 394.78\\text{ cu. units}$.",
              "trap": "If the axis cuts right THROUGH the region, Pappus double-counts overlapping halves—never apply Pappus to an axis passing inside the shape!",
              "problem": "Revolve the circle $(x - 5)^2 + (y - 2)^2 = 4$ about the $y$-axis using Pappus's Second Theorem, and state when Pappus fails.",
              "answer": "**$40\\pi^2 \\approx 394.78$ cu. units**; fails if the rotation axis **cuts through** the interior of the area.",
              "walkthrough": "Center $(5, 2)$ sits $\\bar{r} = 5$ from the $y$-axis (outside the radius-$2$ disk, $A = 4\\pi$). Multiply $V = 2\\pi\\bar{r}A = 2\\pi(5)(4\\pi) = 40\\pi^2$."
            }
          ]
        }
      ]
    },
    {
      "id": "calc-arc-cent-moi",
      "heading": "5. Arc Length, Surface Area, Centroids & Moments of Inertia",
      "lead": "These final four integral applications tie Calculus directly to Statics, Mechanics of Materials, and Dynamics.",
      "blocks": [
        {
          "type": "concept",
          "title": "Arc Length & Direct Surface Area of Revolution",
          "body": "Think of a curved wire as thousands of tiny right-triangle hypotenuses $ds = \\sqrt{dx^2 + dy^2} = \\sqrt{1 + (y')^2}\\,dx$. Adding them up gives **arc length $L$**; spinning each tiny $ds$ around an axis gives **surface area $S$**.",
          "formulas": [
            {
              "label": "Arc Length of a Plane Curve",
              "eq": "\\begin{aligned} L &= \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx \\\\ &= \\int_c^d \\sqrt{1 + \\left(\\frac{dx}{dy}\\right)^2}\\,dy \\end{aligned}",
              "vars": [
                [
                  "$L$",
                  "exact length of the curve between $x = a$ and $x = b$"
                ],
                [
                  "$dy/dx$",
                  "first derivative of $y$ with respect to $x$ (compute carefully and simplify $1 + (y')^2$ before integrating!)"
                ]
              ],
              "steps": [
                "Differentiate $y(x)$ to find $y'$.",
                "Square $y'$, add `1`, and simplify inside the square root (board problems often turn $1 + (y')^2$ into a clean perfect square!).",
                "Integrate $\\sqrt{1 + (y')^2}$ from $a$ to $b$."
              ],
              "variations": [
                "**Parametric arc length:** $L = \\int_{t_1}^{t_2} \\sqrt{(dx/dt)^2 + (dy/dt)^2}\\,dt$.",
                "**Polar arc length:** $L = \\int_{\\theta_1}^{\\theta_2} \\sqrt{r^2 + (dr/d\\theta)^2}\\,d\\theta$.",
                "**Calculator check:** Type `∫(√(1 + (y')^2), a, b)` directly on your scientific calculator!"
              ],
              "example": "Find the arc length of $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$: $y' = x^{1/2} \\implies 1 + (y')^2 = 1 + x$. Then $L = \\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3} = 4.667$.",
              "trap": "Don't forget the **`1 +`** inside the square root—integrating $\\sqrt{(y')^2} = y'$ only measures vertical rise $\\Delta y$, NOT arc length!",
              "problem": "Compute the arc length of $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$.",
              "answer": "**$14/3 \\approx 4.667$**",
              "walkthrough": "$y' = x^{1/2} \\implies 1 + (y')^2 = 1 + x$. Integrate $\\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$."
            },
            {
              "label": "Surface Area of Revolution (Direct Integral)",
              "eq": "S = 2\\pi \\int_a^b r(x)\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx",
              "vars": [
                [
                  "$S$",
                  "curved lateral surface area swept out when the curve spins $360^\\circ$"
                ],
                [
                  "$r(x)$",
                  "perpendicular radius from the curve point to the axis ($r = y$ around $x$-axis; $r = x$ around $y$-axis)"
                ],
                [
                  "$\\sqrt{1 + (y')^2}\\,dx$",
                  "tiny arc-length element $ds$"
                ]
              ],
              "steps": [
                "Compute $ds = \\sqrt{1 + (y')^2}\\,dx$ (same square root as arc length!).",
                "Identify the rotation radius $r$: around $x$-axis use $r = y(x)$; around $y$-axis use $r = x$.",
                "Evaluate $2\\pi \\int_a^b r\\,ds$."
              ],
              "variations": [
                "**About $x$-axis:** $S = 2\\pi \\int_a^b y\\sqrt{1 + (y')^2}\\,dx$.",
                "**About $y$-axis:** $S = 2\\pi \\int_a^b x\\sqrt{1 + (y')^2}\\,dx$ (or switch to $dy$ if easier)."
              ],
              "example": "Revolve line $y = 2x$ from $x = 0$ to $x = 2$ about the $x$-axis: $y' = 2 \\implies ds = \\sqrt{5}\\,dx$. Surface area $S = 2\\pi \\int_0^2 (2x)\\sqrt{5}\\,dx = 2\\pi\\sqrt{5}\\,[x^2]_0^2 = 8\\sqrt{5}\\,\\pi = 56.20$.",
              "trap": "Never replace $ds = \\sqrt{1 + (y')^2}\\,dx$ with plain $dx$—that ignores the slope of the wall and underestimates slanted surfaces!",
              "problem": "Find the lateral surface area swept by revolving $y = 2x$ on $[0, 2]$ about the $x$-axis.",
              "answer": "**$8\\sqrt{5}\\,\\pi \\approx 56.20$**",
              "walkthrough": "$y' = 2 \\implies ds = \\sqrt{1 + 4}\\,dx = \\sqrt{5}\\,dx$. Then $S = 2\\pi\\int_0^2 (2x)\\sqrt{5}\\,dx = 2\\pi\\sqrt{5}[x^2]_0^2 = 8\\sqrt{5}\\,\\pi$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Centroids (x̄, ȳ) & Moments of Inertia (Ix, Iy)",
          "body": "The **centroid $(\\bar{x}, \\bar{y})$** is the exact geometric balance point of a flat cutout (first moment divided by area). The **moment of inertia ($I_x, I_y$)** weights every tiny area slice by the **square** of its distance from the axis—measuring resistance to bending or twisting.",
          "formulas": [
            {
              "label": "Centroid of a Plane Area (First Moments)",
              "eq": "\\begin{aligned} \\bar{x} &= \\frac{M_y}{A} = \\frac{1}{A}\\int_a^b x\\,dA \\\\ \\bar{y} &= \\frac{M_x}{A} = \\frac{1}{A}\\int_a^b y_c\\,dA \\end{aligned}",
              "vars": [
                [
                  "$(\\bar{x}, \\bar{y})$",
                  "balance-point coordinates of the 2D area $A$"
                ],
                [
                  "$dA$",
                  "area of one vertical strip: $(y_{\\text{top}} - y_{\\text{bot}})\\,dx$"
                ],
                [
                  "$y_c$",
                  "vertical **midpoint** of the strip: $\\frac{1}{2}(y_{\\text{top}} + y_{\\text{bot}})$ (equals $y/2$ when bottom is $x$-axis!)"
                ]
              ],
              "steps": [
                "First compute total area $A = \\int_a^b (y_{\\text{top}} - y_{\\text{bot}})\\,dx$.",
                "Compute moment about $y$-axis $M_y = \\int x\\,dA$ and divide by $A$ for $\\bar{x}$.",
                "Compute moment about $x$-axis $M_x = \\int \\frac{1}{2}(y_{\\text{top}}^2 - y_{\\text{bot}}^2)\\,dx$ and divide by $A$ for $\\bar{y}$."
              ],
              "variations": [
                "**Moment about a shifted line $x = c$:** Use lever arm $|x - c|$ inside $\\int |x - c|\\,dA$!",
                "**Parabolic spandrel shortcut ($y = kx^n$ on $[0, b]$, height $h$):** $\\bar{x} = \\frac{n+1}{n+2}b$ and $\\bar{y} = \\frac{n+1}{4n+2}h$!",
                "**Symmetry shortcut:** If a region is symmetric across a line, the centroid MUST lie directly on that symmetry line!"
              ],
              "example": "Area under $y = x^2$ on $[0, 3]$: $A = \\int_0^3 x^2\\,dx = 9$. Then $\\bar{x} = \\frac{1}{9}\\int_0^3 x(x^2)\\,dx = \\frac{81/4}{9} = 2.25$, and $\\bar{y} = \\frac{1}{9}\\int_0^3 \\frac{1}{2}(x^2)^2\\,dx = \\frac{243/10}{9} = 2.70$.",
              "trap": "Notice the classic swap: **$M_y$** (distance $x$ from the $y$-axis) gives **$\\bar{x}$**, while **$M_x$** (distance $y$ from the $x$-axis) gives **$\\bar{y}$**! And for vertical strips, the strip's center height is **$y/2$**, NOT $y$!",
              "problem": "Find the centroid $(\\bar{x}, \\bar{y})$ of the area under $y = x^2$ on $[0, 3]$.",
              "answer": "**$\\bar{x} = 2.25,\\; \\bar{y} = 2.70$**",
              "walkthrough": "Area $A = \\int_0^3 x^2\\,dx = 9$. Then $\\bar{x} = \\frac{1}{9}\\int_0^3 x^3\\,dx = 81/36 = 2.25$ and $\\bar{y} = \\frac{1}{9}\\int_0^3 \\frac{1}{2}x^4\\,dx = 243/90 = 2.70$."
            },
            {
              "label": "Moments of Inertia (Ix, Iy) & Radius of Gyration",
              "eq": "\\begin{aligned} I_x &= \\frac{1}{3}\\int_a^b \\left(y_{\\text{top}}^3 - y_{\\text{bot}}^3\\right)dx \\\\ I_y &= \\int_a^b x^2\\,dA, \\quad k = \\sqrt{\\frac{I}{A}} \\end{aligned}",
              "vars": [
                [
                  "$I_x, I_y$",
                  "second moments of area (units $\\text{m}^4$ or $\\text{cm}^4$) about the $x$- and $y$-axes"
                ],
                [
                  "$k_x, k_y$",
                  "radius of gyration: distance where the entire area could be concentrated to give the exact same $I$"
                ],
                [
                  "$dA$",
                  "vertical strip $(y_{\\text{top}} - y_{\\text{bot}})\\,dx$ (note the $\\frac{1}{3}y^3$ comes from a rectangle's base inertia $\\frac{1}{3}bh^3$!)"
                ]
              ],
              "steps": [
                "For **$I_y$** with vertical strips ($dx$), every point on the strip sits at distance $x$ from the $y$-axis, so simply integrate $\\int x^2(y_{\\text{top}} - y_{\\text{bot}})\\,dx$.",
                "For **$I_x$** with vertical strips ($dx$), each thin rectangle has height $y$ and width $dx$, giving $dI_x = \\frac{1}{3}y^3\\,dx$ (or switch to horizontal strips $\\int y^2\\,dA$!).",
                "Divide by total area $A$ and take the square root to get radius of gyration $k = \\sqrt{I/A}$."
              ],
              "variations": [
                "**Polar moment of inertia:** $J_O = I_x + I_y$ (perpendicular-axis theorem!).",
                "**Parallel-axis theorem:** $I = \\bar{I} + A d^2$ shifts inertia from the centroidal axis by distance $d$ (centroidal $\\bar{I}$ is ALWAYS the minimum!).",
                "**Standard shapes:** Rectangle about base $\\frac{1}{3}bh^3$ (centroid $\\frac{1}{12}bh^3$); circle about diameter $\\frac{\\pi}{4}r^4$."
              ],
              "example": "First-quadrant area under $y = 4 - x^2$ ($0 \\le x \\le 2$): $A = \\frac{16}{3}$. About the $y$-axis: $I_y = \\int_0^2 x^2(4 - x^2)\\,dx = \\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2 = \\frac{64}{15} = 4.267$, and $k_y = \\sqrt{\\frac{64/15}{16/3}} = \\sqrt{0.8} = 0.894$.",
              "trap": "With vertical strips ($dx$), $dI_x$ is **$\\frac{1}{3}y^3\\,dx$** (from $\\frac{1}{3}bh^3$), NOT $y^2(y\\,dx) = y^3\\,dx$—missing the $\\frac{1}{3}$ triples the true answer!",
              "problem": "For the first-quadrant region under $y = 4 - x^2$ ($0 \\le x \\le 2$, $A = 16/3$), compute $I_y$ and radius of gyration $k_y$.",
              "answer": "**$I_y = 64/15 \\approx 4.267$**, **$k_y = \\sqrt{0.8} \\approx 0.894$**",
              "walkthrough": "Integrate $I_y = \\int_0^2 x^2(4 - x^2)\\,dx = [\\frac{4}{3}x^3 - \\frac{1}{5}x^5]_0^2 = \\frac{64}{15}$. Divide by $A = 16/3$ and take the root: $k_y = \\sqrt{0.8} = 0.894$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Quick Strategy Picker: Choosing the Fastest Calculus Tool",
          "headers": [
            "Problem Clue",
            "Best Method / Formula",
            "Why It Wins"
          ],
          "rows": [
            [
              "Limit gives $0/0$ or $\\infty/\\infty$",
              "**L'Hôpital's Rule** ($f'/g'$)",
              "Eliminates messy factoring or trig identities in 1–2 quick derivatives."
            ],
            [
              "$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$",
              "**Wallis's Formula**",
              "10-second arithmetic product; remember $\\alpha = \\pi/2$ ONLY if both $m, n$ are even."
            ],
            [
              "Revolve a circle/triangle about a line",
              "**Pappus's Theorems** ($2\\pi\\bar{r}A$ or $2\\pi\\bar{r}L$)",
              "Zero integration—just multiply centroid travel circumference by area or length."
            ],
            [
              "Revolve $y = f(x)$ around $y$-axis (or $x=c$)",
              "**Cylindrical Shells** ($2\\pi\\int r\\,h\\,dx$)",
              "Keeps everything in $dx$ without inverting $y = f(x)$ into $x = g(y)$."
            ],
            [
              "Variable to variable power ($x^x, x^{\\sin x}$)",
              "**Logarithmic Differentiation** ($\\ln y$)",
              "Brings the exponent down so Product Rule finishes the derivative cleanly."
            ]
          ],
          "problem": "Which calculus method solves each problem fastest: (1) $\\int_0^{\\pi/2}\\sin^4 x\\cos^2 x\\,dx$; (2) revolving $y = 2x - x^2$ about the $y$-axis; (3) differentiating $y = x^{\\sin x}$?",
          "answer": "(1) **Wallis's Formula**, (2) **Cylindrical Shells**, (3) **Logarithmic Differentiation**.",
          "walkthrough": "(1) $[0, \\pi/2]$ trig powers reduce to a 5-second product via Wallis. (2) Parallel vertical strips avoid inverting a quadratic into $x(y)$. (3) Taking $\\ln y$ pulls the variable exponent down so Product Rule applies."
        }
      ]
    },
    {
      "id": "calc-series-multi",
      "heading": "6. Power Series, Mixed Partials & Gradient Vectors (Calculus 2)",
      "lead": "Recent REE Math exams regularly test two Calculus 2 tools: finding where a power series converges (including its endpoints!) and computing partial derivatives, gradients, and steepest-ascent rates in 2D/3D fields.",
      "blocks": [
        {
          "type": "concept",
          "title": "Power Series Radius of Convergence, Mixed Partials & Gradient Vector",
          "body": "A power series $\\sum c_n (x - a)^n$ converges cleanly inside an open interval $(a - R, a + R)$ found by the **Ratio Test**—yet the Ratio Test ALWAYS fails at the two endpoints, which must be checked individually! In multivariable calculus, the **gradient $\\nabla f$** packages all first partials into one vector pointing straight uphill.",
          "formulas": [
            {
              "label": "Power Series Radius & Interval of Convergence (Ratio Test)",
              "eq": "\\begin{aligned} L &= \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| < 1 \\\\ R &= \\lim_{n \\to \\infty} \\left|\\frac{c_n}{c_{n+1}}\\right|, \\quad |x - a| < R \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "center of the power series $\\sum c_n(x - a)^n$"
                ],
                [
                  "$R$",
                  "radius of convergence ($R = 0$: converges only at $x = a$; $R = \\infty$: converges for all real $x$)"
                ],
                [
                  "Endpoints $a \\pm R$",
                  "boundary points where the Ratio Test gives $L = 1$ (inconclusive!) and MUST be tested separately"
                ]
              ],
              "steps": [
                "Apply the Ratio Test $\\lim |a_{n+1}/a_n| < 1$ to isolate $|x - a| < R$ and read off the center $a$ and radius $R$.",
                "Plug the left endpoint $x = a - R$ and right endpoint $x = a + R$ into the original series one by one.",
                "Test each numeric endpoint series (using $p$-series, Alternating Series, or Divergence Test) to decide bracket `(` vs. `[`."
              ],
              "variations": [
                "**Common $R = \\infty$ series:** $e^x, \\sin x, \\cos x$ converge for ALL real $x$.",
                "**Geometric series ($R = 1$):** $\\sum x^n = \\frac{1}{1 - x}$ converges strictly on $(-1, 1)$ (both endpoints diverge!).",
                "**Missing powers (e.g., $x^{2n}$):** Use full $|a_{n+1}/a_n| < 1$ directly (gives $|x|^2 < \\dots$) so you remember to take the square root for $R$!"
              ],
              "example": "For $\\sum_{n=1}^{\\infty} \\frac{(x - 2)^n}{n\\,3^n}$: Ratio Test gives $\\frac{|x - 2|}{3} < 1 \\implies R = 3$ and open interval $(-1, 5)$. At $x = -1$: $\\sum (-1)^n/n$ converges (alternating harmonic). At $x = 5$: $\\sum 1/n$ diverges (harmonic). Exact interval: $[-1, 5)$.",
              "trap": "Never skip checking the two endpoints when asked for the **interval** of convergence—the Ratio Test ALWAYS returns $L = 1$ at $x = a \\pm R$ and tells you nothing about them!",
              "problem": "Find the **radius of convergence** $R$ and exact **interval of convergence** of $\\sum_{n=1}^{\\infty} \\frac{(x - 2)^n}{n\\,3^n}$.",
              "answer": "**$R = 3$**; exact interval of convergence is **$[-1,\\; 5)$**.",
              "walkthrough": "Ratio Test: $\\lim_{n\\to\\infty} \\frac{|x-2|}{3}\\cdot\\frac{n}{n+1} = \\frac{|x-2|}{3} < 1 \\implies R = 3$, centered at $a = 2$ (open interval $(-1, 5)$). Testing endpoints: $x = -1$ gives the convergent alternating harmonic series $\\sum (-1)^n/n$ (included); $x = 5$ gives the divergent harmonic series $\\sum 1/n$ (excluded)."
            },
            {
              "label": "Mixed Partials (Clairaut), Gradient Magnitude & Directional Derivative",
              "eq": "\\begin{aligned} f_{xy} &= f_{yx} \\quad (\\text{Clairaut's Theorem}) \\\\ \\nabla f &= \\langle f_x, f_y, f_z \\rangle, \\quad \\text{Max rate} = \\|\\nabla f\\| \\\\ D_{\\mathbf{u}} f &= \\nabla f \\cdot \\mathbf{u}, \\quad \\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} \\end{aligned}",
              "vars": [
                [
                  "$f_x, f_y$",
                  "first partial derivatives (differentiate w.r.t. one variable while treating all others as constants)"
                ],
                [
                  "$f_{xy} = \\frac{\\partial^2 f}{\\partial y\\,\\partial x}$",
                  "mixed second partial—equals $f_{yx}$ whenever second partials are continuous"
                ],
                [
                  "$\\nabla f$",
                  "**Gradient vector**: points in the exact direction of **steepest increase**, with maximum rate of change $\\|\\nabla f\\|$"
                ],
                [
                  "$\\mathbf{u}$",
                  "**Unit** direction vector ($\\|\\mathbf{u}\\| = 1$) required for the directional derivative $D_{\\mathbf{u}} f$"
                ]
              ],
              "steps": [
                "Hold all other variables constant to compute each partial derivative ($f_x, f_y, f_z$) and evaluate at point $P$.",
                "Form $\\nabla f(P)$: its **direction** is steepest ascent, its **magnitude** $\\|\\nabla f(P)\\|$ is the maximum rate of increase, and $-\\nabla f(P)$ is steepest descent.",
                "For a directional derivative along vector $\\mathbf{v}$, **normalize $\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\|$ FIRST**, then compute $\\nabla f \\cdot \\mathbf{u}$."
              ],
              "variations": [
                "**Normal to level curves/surfaces:** $\\nabla f(P)$ is always perpendicular to the level curve $f(x,y)=C$ (or tangent plane $f(x,y,z)=C$) at $P$.",
                "**Mixed-partial cross-check:** Computing both $f_{xy}$ and $f_{yx}$ gives a fast built-in arithmetic check!"
              ],
              "example": "For $f(x, y) = x^2 y + 3y^2$ at $(2, 1)$: $f_x = 2xy = 4$, $f_y = x^2 + 6y = 10$, mixed partial $f_{xy} = f_{yx} = 2x = 4$. Gradient $\\nabla f = \\langle 4, 10 \\rangle$, max ascent rate $\\|\\nabla f\\| = \\sqrt{116} = 10.77$. Along $\\mathbf{v} = \\langle 3, 4 \\rangle$ ($\\|\\mathbf{v}\\| = 5$), $D_{\\mathbf{u}} f = \\langle 4, 10 \\rangle \\cdot \\langle 3/5, 4/5 \\rangle = 10.4$.",
              "trap": "The #1 directional-derivative error is dotting $\\nabla f$ directly with raw $\\mathbf{v}$ without dividing by $\\|\\mathbf{v}\\|$ first—if $\\|\\mathbf{v}\\| = 5$, forgetting to normalize makes your answer $5\\times$ too large!",
              "problem": "For $f(x, y) = x^2 y + 3y^2$ at $(2, 1)$, find the mixed partial $f_{xy}$, the gradient magnitude $\\|\\nabla f\\|$, and the directional derivative along $\\mathbf{v} = \\langle 3, 4 \\rangle$.",
              "answer": "**$f_{xy} = 4$**, **$\\|\\nabla f\\| = \\sqrt{116} \\approx 10.77$**, **$D_{\\mathbf{u}} f = 10.4$**",
              "walkthrough": "$f_x = 2xy \\implies f_x(2,1) = 4$ and $f_{xy} = 2x = 4$. $f_y = x^2 + 6y \\implies f_y(2,1) = 10$. Thus $\\nabla f(2,1) = \\langle 4, 10 \\rangle$ with $\\|\\nabla f\\| = \\sqrt{16 + 100} = 10.77$. Normalize $\\mathbf{u} = \\langle 3, 4 \\rangle/5$, giving $D_{\\mathbf{u}} f = 4(0.6) + 10(0.8) = 10.4$."
            }
          ]
        }
      ]
    },
    {
      "id": "calc2-wave2-rules",
      "heading": "8. Calculus 2 Method Selection, Improper Integrals & Series Traps",
      "lead": "High-yield Calculus 2 rules, method-selection clues, and board-exam failure cases: two-variable FTC, total distance, improper integral poles, polar/parametric traps, hydrostatic force, and series convergence.",
      "blocks": [
        {
          "type": "concept",
          "title": "Generalized FTC Part 1, Total Distance & Rationalizing Substitutions",
          "body": "When differentiating an integral with **two variable limits**, apply the Chain Rule to both endpoints. For particle motion, always distinguish **net displacement** from **total distance** by splitting at every sign change of $v(t)$. For mixed fractional roots $\\sqrt[p]{x}$ and $\\sqrt[q]{x}$, substitute $x = u^{\\text{LCM}(p,q)}$ to clear all radicals at once.",
          "formulas": [
            {
              "label": "Generalized FTC Part 1 (Both Variable Limits)",
              "eq": "\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h'(x) - f(g(x))g'(x)",
              "vars": [
                [
                  "$h(x), g(x)$",
                  "differentiable upper and lower limits of integration"
                ],
                [
                  "$h'(x), g'(x)$",
                  "Chain Rule derivatives of the upper and lower limits"
                ]
              ],
              "steps": [
                "Plug the upper limit $h(x)$ into $f$ and multiply by $h'(x)$.",
                "Plug the lower limit $g(x)$ into $f$ and multiply by $g'(x)$.",
                "Subtract the lower-limit term from the upper-limit term."
              ],
              "variations": [
                "**King's Property:** $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$ solves symmetric trig quotients like $\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx = \\frac{\\pi}{4}$ in two lines.",
                "**Hidden $dv = dx$ in IBP:** For $\\int \\arctan x\\,dx$, $\\int \\arcsin x\\,dx$, or $\\int \\ln x\\,dx$, set $u = \\text{function}$ and $dv = 1\\,dx$.",
                "**Cyclic IBP:** For $\\int e^{ax}\\sin(bx)\\,dx$ or $\\int e^{ax}\\cos(bx)\\,dx$, keep the **same** LIATE choice on both passes, then solve algebraically for $I$."
              ],
              "example": "$\\frac{d}{dx}\\int_{x^2}^{3x} \\cos(t^2)\\,dt = 3\\cos(9x^2) - 2x\\cos(x^4)$.",
              "trap": "Plugging $h(x)$ in without multiplying by $h'(x)$, or forgetting to subtract $f(g(x))g'(x)$.",
              "problem": "Evaluate $\\frac{d}{dx}\\int_{x^2}^{3x} \\cos(t^2)\\,dt$, and state what substitution clears all fractional roots in $\\int \\frac{dx}{\\sqrt{x} + \\sqrt[3]{x}}$.",
              "answer": "**$3\\cos(9x^2) - 2x\\cos(x^4)$**; substitute **$x = u^{\\text{LCM}(2,3)} = u^6$** ($dx = 6u^5\\,du$).",
              "walkthrough": "Apply Generalized FTC Part 1 with $h(x)=3x, h'(x)=3$ and $g(x)=x^2, g'(x)=2x$. For $\\sqrt{x}$ and $\\sqrt[3]{x}$, using $u^{2+3}=u^5$ leaves fractional powers behind; use $\\text{LCM}(2,3)=6$."
            },
            {
              "label": "Total Distance vs. Net Displacement",
              "eq": "\\text{Total Distance} = \\int_a^b |v(t)|\\,dt \\neq \\int_a^b v(t)\\,dt",
              "vars": [
                [
                  "$v(t)$",
                  "velocity function on $[a, b]$"
                ],
                [
                  "$|v(t)|$",
                  "speed (always non-negative; split integral wherever $v(t) = 0$)"
                ]
              ],
              "steps": [
                "Solve $v(t) = 0$ to find all turning points inside $(a, b)$.",
                "Split $[a, b]$ at those roots and integrate $|v(t)|$ on each subinterval (flipping the sign where $v(t) < 0$)."
              ],
              "example": "For $v(t) = t^2 - 4$ on $[0, 3]$, $\\int_0^3 v(t)\\,dt = -3$ is net displacement. Splitting at $t=2$: $\\int_0^2 (4 - t^2)\\,dt + \\int_2^3 (t^2 - 4)\\,dt = \\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ m}$.",
              "trap": "Reporting the raw signed integral $\\int_a^b v(t)\\,dt$ when the question asks for **total distance traveled**.",
              "problem": "A particle has velocity $v(t) = t^2 - 4$ on $[0, 3]$. Why is $\\int_0^3 v(t)\\,dt = -3$ **not** the total distance traveled, and what is the true distance?",
              "answer": "**$\\frac{23}{3}\\text{ m}$** — $\\int_0^3 v(t)\\,dt$ gives **net displacement**; $v(t)$ changes sign at $t = 2$, so integrating $|v(t)|$ gives $\\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ m}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Improper Integrals: Type I vs. Type II, Interior Poles & Comparison Tests",
          "body": "Always check **both** infinite bounds (Type I) and interior vertical asymptotes (Type II) before applying FTC. For doubly infinite integrals $\\int_{-\\infty}^{\\infty} f(x)\\,dx$, both halves must converge **independently**.",
          "formulas": [
            {
              "label": "p-Integral Direction Flip, Interior Poles & Gamma Shortcut",
              "eq": "\\int_1^\\infty \\frac{dx}{x^p}\\text{ conv. iff } p > 1, \\qquad \\int_0^1 \\frac{dx}{x^p}\\text{ conv. iff } p < 1, \\qquad \\int_0^\\infty x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}}",
              "vars": [
                [
                  "$p$",
                  "power exponent in the denominator"
                ],
                [
                  "$n, a$",
                  "non-negative integer $n \\ge 0$ and positive decay rate $a > 0$"
                ]
              ],
              "steps": [
                "Check if the integrand blows up anywhere inside $[a, b]$; if so, split at the pole $c$ and take separate one-sided limits.",
                "For $\\int_{-\\infty}^\\infty f(x)\\,dx$, split at $c = 0$ and verify both $\\int_{-\\infty}^0$ and $\\int_0^\\infty$ converge independently.",
                "Use Direct Comparison, Limit Comparison with $x^{-(\\deg_{\\text{den}}-\\deg_{\\text{num}})}$, or Absolute Convergence ($|\\frac{\\sin x}{x^2}| \\le \\frac{1}{x^2}$) for oscillating integrands."
              ],
              "variations": [
                "**Cauchy Principal Value trap:** $\\lim_{R\\to\\infty}\\int_{-R}^R x\\,dx = 0$, but $\\int_{-\\infty}^\\infty x\\,dx$ **diverges** because $\\int_0^\\infty x\\,dx = \\infty$.",
                "**Interior pole convergence:** $\\int_0^9 (x-1)^{-2/3}\\,dx$ has a pole at $x = 1$ with $p = 2/3 < 1$, so splitting at $x=1$ converges to $3 + 6 = 9$."
              ],
              "example": "$\\int_{-1}^2 \\frac{dx}{x^2}$ has an interior pole at $x=0$ with $p=2 \\ge 1$, so **both** $\\int_{-1}^0$ and $\\int_0^2$ diverge ($+\\infty$). Blindly applying FTC gives the bogus negative answer $-3/2$!",
              "trap": "Applying FTC across an interior vertical asymptote like $x = 0$ in $\\int_{-1}^2 x^{-2}\\,dx$, or confusing the Cauchy Principal Value with true convergence.",
              "problem": "Classify convergence of (1) $\\int_1^\\infty x^{-1/2}\\,dx$ vs. $\\int_0^1 x^{-1/2}\\,dx$, (2) $\\int_{-1}^2 x^{-2}\\,dx$, and (3) $\\int_{-\\infty}^\\infty x\\,dx$.",
              "answer": "(1) $p = \\frac{1}{2}$ **diverges** on $[1,\\infty)$ and **converges** to $2$ on $(0,1]$; (2) **diverges** (interior pole at $x=0$, $p=2\\ge 1$); (3) **diverges** (symmetric limit $0$ is only the Cauchy Principal Value)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Cross-Sections, Polar Inner-Loop & Parametric Retracing Traps",
          "body": "For solids with known cross-sections of base width $s$, match the shape factor carefully (semicircle diameter vs. radius!). In polar and parametric integrals, always check how many times a curve is traced and where $r(\\theta) = 0$.",
          "formulas": [
            {
              "label": "Cross-Section Areas, Polar Loops & Parametric Arc Length",
              "eq": "A_{\\text{semi}}(s) = \\frac{\\pi}{8}s^2, \\qquad A_{\\text{polar}} = \\frac{1}{2}\\int_{\\alpha}^{\\beta} r^2\\,d\\theta, \\qquad L_{\\text{polar}} = \\int_{\\alpha}^{\\beta} \\sqrt{r^2 + (r')^2}\\,d\\theta",
              "vars": [
                [
                  "$s$",
                  "base width (diameter for semicircle, side for square or equilateral triangle)"
                ],
                [
                  "$r(\\theta)$",
                  "polar radius; solve $r(\\theta) = 0$ to separate outer and inner loops"
                ]
              ],
              "steps": [
                "Cross-sections with base width $s$: Square $= s^2$; Equilateral $\\triangle = \\frac{\\sqrt{3}}{4}s^2$; Semicircle (diameter $s$) $= \\frac{\\pi}{8}s^2$.",
                "For polar limaçons with an inner loop ($r = 1 + 2\\cos\\theta$), solve $r(\\theta)=0$ first to separate outer and inner loop bounds.",
                "For parametric arc length, check if $(x(t), y(t))$ traces the curve $k$ times; divide $\\int \\sqrt{x'^2 + y'^2}\\,dt$ by $k$ for geometric perimeter."
              ],
              "example": "If semicircles perpendicular to the $x$-axis have diameter $s = \\sqrt{x}$, then $r = \\frac{s}{2}$ gives $A(x) = \\frac{1}{2}\\pi(\\frac{s}{2})^2 = \\frac{\\pi}{8}x$. For $x = \\cos(2t), y = \\sin(2t)$ on $[0, 2\\pi]$, the circle is traced **twice**, so $\\int_0^{2\\pi}\\sqrt{x'^2+y'^2}\\,dt = 4\\pi$ (distance traveled), while geometric circumference is $2\\pi$.",
              "trap": "Using $\\frac{1}{2}\\pi s^2$ (treating diameter $s$ as radius) for semicircle cross-sections, or integrating $r^2$ over $[0, 2\\pi]$ and double-counting the inner loop.",
              "problem": "Why does $\\frac{1}{2}\\int_0^{2\\pi} (1 + 2\\cos\\theta)^2\\,d\\theta$ fail to give the area between the outer and inner loops of $r = 1 + 2\\cos\\theta$, and what is $A(x)$ for semicircular cross-sections of diameter $s = \\sqrt{x}$?",
              "answer": "$r^2 \\ge 0$ even when $r < 0$, so $[0, 2\\pi]$ **adds the inner loop twice** (solve $r(\\theta)=0$ first); $A(x) = \\frac{\\pi}{8}s^2 = \\frac{\\pi}{8}x$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Physical Applications: Hydrostatic Force, Springs & Tank Pumping",
          "body": "Because hydrostatic pressure $P = \\gamma h$ is linear in depth, total force on **any** flat vertical plate equals $F = \\gamma \\bar{h} A$. For springs, Hooke's Law $x$ is always measured from **natural unstretched length**.",
          "formulas": [
            {
              "label": "Hydrostatic Force, Spring Work, Tank Pumping & Hanging Cables",
              "eq": "F = \\gamma \\bar{h} A, \\qquad W_{\\text{spring}} = \\frac{1}{2}k(x_2^2 - x_1^2), \\qquad W_{\\text{pump}} = \\gamma\\int A(y)(y_{\\text{spout}} - y)\\,dy",
              "vars": [
                [
                  "$\\bar{h}$",
                  "depth of the plate's **centroid** below the fluid surface"
                ],
                [
                  "$x_1, x_2$",
                  "displacements measured from the spring's **natural length**"
                ],
                [
                  "$y_{\\text{spout}}$",
                  "elevation of discharge spout (tank height $H + h_0$ if $h_0$ above top)"
                ]
              ],
              "steps": [
                "For a vertical triangle, locate the centroid at $\\frac{1}{3}H$ from its **base** (not $\\frac{1}{2}H$).",
                "For incremental spring stretching, integrate $kx\\,dx$ from $x_1$ to $x_2$ (never $\\frac{1}{2}k(\\Delta x)^2$!).",
                "For a uniform hanging cable of weight density $w$ and length $L$, $W = \\int_0^L w y\\,dy = \\frac{1}{2}w L^2$."
              ],
              "example": "A vertical triangular plate (top width $4\\text{ m}$ at surface, height $3\\text{ m}$) has $A = 6\\text{ m}^2$ and $\\bar{h} = 1\\text{ m}$, so $F = \\gamma(1)(6) = 6\\gamma$. Stretching a $k=100\\text{ N/m}$ spring from $0.2\\text{ m}$ an **additional** $0.3\\text{ m}$ requires $W = \\frac{1}{2}(100)(0.5^2 - 0.2^2) = 10.5\\text{ J}$.",
              "trap": "Using $\\frac{1}{2}k(0.3)^2 = 4.5\\text{ J}$ instead of $\\frac{1}{2}k(0.5^2 - 0.2^2) = 10.5\\text{ J}$, or using $\\bar{h} = \\frac{1}{2}H$ for a triangular plate.",
              "problem": "A spring ($k = 100\\text{ N/m}$) is already stretched $0.2\\text{ m}$. What work stretches it an **additional** $0.3\\text{ m}$?",
              "answer": "**$10.5\\text{ J}$** — $W = \\frac{1}{2}(100)(0.5^2 - 0.2^2) = 10.5\\text{ J}$ (not $\\frac{1}{2}(100)(0.3)^2 = 4.5\\text{ J}$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Infinite Series Inconclusive Traps, Missing Powers & Taylor Coefficients",
          "body": "Know which series tests can prove **convergence** versus which are **inconclusive** at boundary values. When a power series skips powers (like $x^{2n}$), apply the full Ratio Test to $|a_{n+1}/a_n|$ instead of $|c_n/c_{n+1}|$.",
          "formulas": [
            {
              "label": "Convergence Test Traps, Radius of Convergence & Taylor Derivatives",
              "eq": "L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|, \\qquad |R_n| \\le b_{n+1}, \\qquad c_n = \\frac{f^{(n)}(a)}{n!}",
              "vars": [
                [
                  "$L$",
                  "Ratio/Root Test limit ($L<1$ abs. conv., $L>1$ div., $L=1$ **inconclusive**)"
                ],
                [
                  "$b_{n+1}$",
                  "first omitted term bound for Alternating Series remainder"
                ],
                [
                  "$c_n$",
                  "coefficient of $(x - a)^n$ in the Taylor series"
                ]
              ],
              "steps": [
                "**$n$th-Term Test:** $\\lim a_n \\neq 0 \\implies$ diverges; $\\lim a_n = 0 \\implies$ **inconclusive** (e.g., $\\sum 1/n$ diverges!).",
                "**Ratio Test:** $L = 1$ is **inconclusive** (e.g., $\\sum 1/n^2$ has $L=1$ yet converges); switch to $p$-series or Integral Test.",
                "**Taylor derivative recovery:** Multiply the coefficient $c_n$ by $n!$ to get $f^{(n)}(a) = n!\\,c_n$."
              ],
              "example": "For $\\sum_{n=0}^\\infty \\frac{x^{2n}}{4^n}$, full Ratio Test gives $\\frac{|x|^2}{4} < 1 \\implies |x| < 2$ ($R = 2$, not $4$). Given Taylor series $\\sum_{n=0}^\\infty \\frac{3^n}{n+1}(x-2)^n$, $c_4 = \\frac{81}{5}$, so $f^{(4)}(2) = 4!\\cdot\\frac{81}{5} = \\frac{1944}{5}$.",
              "trap": "Claiming $\\lim a_n = 0$ proves convergence, using $|c_n/c_{n+1}| = 4$ when powers of $x$ are skipped ($x^{2n}$), or forgetting $n!$ when extracting $f^{(n)}(a)$.",
              "problem": "Find the radius of convergence of $\\sum_{n=0}^\\infty \\frac{x^{2n}}{4^n}$, and find $f^{(4)}(2)$ for $\\sum_{n=0}^\\infty \\frac{3^n}{n+1}(x-2)^n$.",
              "answer": "**$R = 2$** (from $|x|^2/4 < 1$) and **$f^{(4)}(2) = 4!\\cdot\\frac{81}{5} = \\frac{1944}{5}$**."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Shortcuts & April 2025 Board Traps",
      "lead": "These 12 high-yield Calculus insights explain the exact traps from Excel Review handouts and recent PRC REE Math Board Exams.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "12 High-Yield Math 06–07 Concepts & Board-Exam Traps",
          "items": [
            {
              "term": "Open-Top Cylinder (h = r) vs. Closed Cylinder (h = 2r)",
              "tag": "Apr 2025 Board",
              "meaning": "To minimize total sheet metal for a fixed cylindrical volume $V = \\pi r^2 h$: a **closed** can (two lids: $S = 2\\pi r^2 + 2\\pi rh$) is optimal when **$h = 2r = D$** (square side profile), whereas an **open-top** tank (only one bottom: $S = \\pi r^2 + 2\\pi rh$) is optimal when **$h = r$** (height equals radius!).",
              "application": "Featured directly on the April 2025 REE Math Board Exam (Q10): open-top storage tanks, cooling-tower basins, and open drums waste less steel when built wider and shallower ($h = r$) than sealed pressurized drums ($h = 2r$).",
              "twist": "Never auto-pilot $h = D$! Always underline the words **open at the top** ($h = r$) versus **closed** ($h = 2r$) before writing your equation.",
              "problem": "How does removing the top lid of a fixed-volume cylindrical tank change the optimal height-to-radius ratio for minimum surface area?",
              "answer": "Closed tank minimizes area at **$h = 2r$** (height = diameter); **open-top** tank cuts the ratio in half to **$h = r$**."
            },
            {
              "term": "Economical Boat Speed Upstream (v = 1.5c)",
              "tag": "Apr 2025 Board ×2",
              "meaning": "When hourly fuel cost is proportional to the **cube** of still-water speed ($k v^3$) and a boat heads upstream against a steady current $c$ (net progress $v - c$), minimizing total trip cost $C \\propto \\frac{v^3}{v - c}$ ALWAYS yields **$v = \\frac{3}{2}c = 1.5c$**—completely independent of the trip distance $D$ or fuel price $k$!",
              "application": "Appeared **twice** on the April 2025 REE Math Board Exam (Q14 & Q15) with different current speeds—and generalizes to $v = \\frac{n}{n-1}c$ for any $v^n$ drag/fuel power law.",
              "twist": "Watch what the question asks: speed **in still water** is $1.5c$, while actual ground speed **relative to the riverbank** is $v - c = 0.5c$!",
              "problem": "If hourly fuel cost scales as $v^3$ and a river flows at $c$, what still-water speed $v$ minimizes total upstream trip cost—and what is the resulting ground speed?",
              "answer": "Still-water speed **$v = 1.5c$** (net upstream ground speed **$v - c = 0.5c$**), independent of distance."
            },
            {
              "term": "Related Rates Golden Rule: Differentiate First, Plug In After",
              "tag": "Apr 2025 Board",
              "meaning": "In every time-rates problem (like sand pouring into a cone with $h = r/3$, featured in April 2025 Q28), fixed geometric ratios stay constant throughout motion so you substitute them BEFORE differentiating—while instantaneous measurements (like 'when $h = 4\\text{ m}$') change over time and MUST be plugged in ONLY AFTER differentiating with respect to $t$.",
              "application": "Tracks how fast a transformer oil tank level rises, how fast a shadow tip sweeps across a yard, or how fast current changes in an inductor.",
              "twist": "Read the proportion direction carefully! '$h = \\frac{1}{3}r$' means $r = 3h$ (so $V = 3\\pi h^3$), whereas '$r = \\frac{1}{3}h$' means $V = \\frac{1}{27}\\pi h^3$—swapping them puts your answer off by **$81\\times$**!",
              "problem": "In a related-rates cone problem where $h = \\frac{1}{3}r$ and you want $dh/dt$ when $h = 4\\text{ m}$, which relation do you substitute **before** differentiating and which **after**?",
              "answer": "Substitute the **permanent geometric ratio** ($r = 3h$) **before** differentiating; plug the **instant snapshot** ($h = 4\\text{ m}$) **only after** differentiating w.r.t. $t$."
            },
            {
              "term": "L'Hôpital's Rule Trap: Indeterminate Forms Only",
              "tag": "Limit Trap",
              "meaning": "L'Hôpital's Rule ($\\lim f/g = \\lim f'/g'$) is mathematically valid **ONLY** when direct substitution produces **$0/0$** or **$\\infty/\\infty$**. It differentiates numerator and denominator **independently**—never using the Quotient Rule.",
              "application": "Saves huge time evaluating transfer-function DC gains and damped-oscillation limits as $t \\to \\infty$ or $s \\to 0$.",
              "twist": "If you blindly apply L'Hôpital to a normal limit like $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$ (which is simply $2/2 = 1$), differentiating top and bottom gives $2x/1 = 2$—completely WRONG!",
              "problem": "When is L'Hôpital's Rule legally allowed, and what mistake happens if you apply it to $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$?",
              "answer": "Allowed **only** for **$0/0$** or **$\\infty/\\infty$**; applying it to the determinate limit $2/2 = 1$ gives the wrong value $2x/1 = 2$."
            },
            {
              "term": "Curvature (κ) vs. Radius of Curvature (ρ = 1/κ)",
              "tag": "Curve Geometry",
              "meaning": "**Curvature $\\kappa$** measures tightness of turning: a straight line never bends ($\\kappa = 0$, infinite radius $\\rho = \\infty$), while a tight circle of small radius $R$ bends sharply ($\\kappa = 1/R$, constant $\\rho = R$). At any **inflection point**, $y'' = 0$, so curvature momentarily drops to **$\\kappa = 0$**!",
              "application": "Highway transition curves (spirals) and railway tracks gradually ramp curvature $\\kappa$ from $0$ to $1/R$ so passengers do not feel a sudden sideways jerk ($a_n = v^2 / \\rho = \\kappa v^2$).",
              "twist": "Notice the exponent in the denominator is **$3/2$** ($[1 + (y')^2]^{3/2}$), NOT $1/2$—and always verify whether the question asks for $\\kappa$ or its reciprocal $\\rho$!",
              "problem": "What are the curvature $\\kappa$ and radius of curvature $\\rho$ of a straight line (or at an inflection point), and what exponent sits on $[1 + (y')^2]$?",
              "answer": "**$\\kappa = 0$** and **$\\rho = \\infty$**; the denominator exponent is **$3/2$** (not $1/2$)."
            },
            {
              "term": "Critical Point vs. Inflection Point (f'' = 0 Is Not Enough!)",
              "tag": "Derivative Trap",
              "meaning": "A **local extremum** occurs where $f'$ changes sign; an **inflection point** occurs ONLY where **$f''$ actually changes sign** (concavity flips from up to down or vice versa). Merely having $f''(c) = 0$ does NOT guarantee an inflection point!",
              "application": "Analyzing power-transfer curves or thermal-runaway points where the slope stops accelerating and begins slowing down.",
              "twist": "Classic counterexample: for $f(x) = x^4$, $f'(0) = 0$ AND $f''(0) = 0$, yet $f''(x) = 12x^2 > 0$ on BOTH sides of $0$—so $(0, 0)$ is a **local minimum**, NOT an inflection point!",
              "problem": "Does $f''(c) = 0$ guarantee an inflection point at $x = c$? Give a one-term counterexample.",
              "answer": "**No**—$f''$ must **change sign** across $c$. For $f(x) = x^4$, $f''(0) = 0$ yet $f''(x) = 12x^2 > 0$ on both sides, so $(0, 0)$ is a local minimum."
            },
            {
              "term": "Wallis's Formula: The Even-Even α = π/2 Rule",
              "tag": "Integration Shortcut",
              "meaning": "John Wallis's formula evaluates $\\int_0^{\\pi/2}\\sin^m x\\cos^n x\\,dx$ using descending double factorials times a final factor $\\alpha$. That factor is **$\\alpha = \\pi/2$ ONLY when BOTH $m$ and $n$ are even** (remember `0` is even!); if EITHER exponent is odd, **$\\alpha = 1$**.",
              "application": "Instantly computes RMS values, AC average power integrals, and Fourier harmonics of sine/cosine powers without slogging through repeated half-angle identities.",
              "twist": "Always check the integration limits FIRST! Wallis requires exact **$[0, \\pi/2]$**. On $[0, \\pi]$, even powers double ($2\\times$), while odd powers of $\\cos x$ cancel cleanly to **$0$**!",
              "problem": "When evaluating $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ with Wallis's Formula, when is the end multiplier $\\alpha = \\pi/2$ versus $\\alpha = 1$?",
              "answer": "**$\\alpha = \\pi/2$** ONLY when **both $m$ and $n$ are even** (remember $0$ is even!); if either is odd, **$\\alpha = 1$**."
            },
            {
              "term": "Disk/Washer vs. Cylindrical Shell: Strip Orientation Rule",
              "tag": "Volume Choice",
              "meaning": "Match your rectangular strip to the axis of revolution: a strip **perpendicular** to the axis sweeps out a flat **Disk/Washer** ($\\pi\\int(R^2 - r^2)$), while a strip **parallel** to the axis sweeps out a hollow **Cylindrical Shell** ($2\\pi\\int r\\,h$).",
              "application": "Both methods always give the exact same volume for the same solid, so picking the orientation that keeps one clean function avoids splitting integrals or solving messy roots.",
              "twist": "Never use $(R - r)^2$ for a washer (always $R^2 - r^2$!), and remember when revolving around a shifted line like $x = 3$ (April 2025 Q12), radius is distance to $x = 3$ (i.e., $3 - x$), NOT $x$!",
              "problem": "How do you decide instantly whether a rectangular strip builds a **Disk/Washer** versus a **Cylindrical Shell**, and what is the classic Washer algebra trap?",
              "answer": "Strip **perpendicular** to axis $\\to$ **Disk/Washer** ($\\pi\\int(R^2 - r^2)$); strip **parallel** to axis $\\to$ **Shell** ($2\\pi\\int r\\,h$). Never write $(R - r)^2$ instead of $R^2 - r^2$!"
            },
            {
              "term": "Pappus's Theorems & the Non-Crossing Axis Condition",
              "tag": "Apr 2025 Board",
              "meaning": "**Pappus's First Theorem** ($S = 2\\pi\\bar{r}L$) and **Second Theorem** ($V = 2\\pi\\bar{r}A$) turn revolved surface areas and volumes into single multiplications using the distance $\\bar{r}$ from the centroid to the axis—provided the axis lies completely **outside** (or just tangent to) the curve or region.",
              "application": "Solves April 2025 Q11 (revolving $x^2 + y^2 + 6x + 4y + 12 = 0$ about a line) in under 15 seconds: complete the square for center $(-3, -2)$ and $r = 1$, find point-to-line distance $\\bar{r}$, and multiply $2\\pi\\bar{r}(\\pi r^2)$!",
              "twist": "Two classic slips: (1) applying Pappus when the axis cuts **through** the shape's interior (invalid!), and (2) using the **diameter** instead of radius when computing $A = \\pi r^2$.",
              "problem": "Contrast Pappus's First vs. Second Theorem and state the geometric restriction on the axis of revolution.",
              "answer": "**1st:** surface area $S = 2\\pi\\bar{r}L$ (wire centroid); **2nd:** volume $V = 2\\pi\\bar{r}A$ (area centroid). The axis must **not cut through** the interior of the curve or region."
            },
            {
              "term": "Strongest Beam (y = √2 x) vs. Stiffest Beam (y = √3 x)",
              "tag": "Excel Diff Calc 04",
              "meaning": "When cutting a rectangular timber beam of width $x$ and depth $y$ from a circular log of diameter $D$ ($x^2 + y^2 = D^2$): **bending strength** is proportional to $x y^2$, maximized at **$y = \\sqrt{2}\\,x$**; **stiffness** (resistance to sagging) is proportional to $x y^3$, maximized at **$y = \\sqrt{3}\\,x$**; and **cross-sectional area** ($xy$) is maximized by a **square** ($y = x$).",
              "application": "Directly featured in Excel's `Notes - Differential Calculus 04` and structural timber/mechanical design.",
              "twist": "Keep the three powers straight: Area $xy^1 \\to y = \\sqrt{1}\\,x$; Strength $xy^2 \\to y = \\sqrt{2}\\,x$; Stiffness $xy^3 \\to y = \\sqrt{3}\\,x$! Notice the exponent literally sits inside the square root!",
              "problem": "From a circular log of diameter $D$, state the optimal depth-to-width ratio $y/x$ for maximum **area**, **bending strength** ($\\propto xy^2$), and **stiffness** ($\\propto xy^3$).",
              "answer": "Area: **$y = x$** ($\\sqrt{1}$); Strength: **$y = \\sqrt{2}\\,x$**; Stiffness: **$y = \\sqrt{3}\\,x$**."
            },
            {
              "term": "Improper Integrals & the p-Integral Convergence Test",
              "tag": "Convergence Trap",
              "meaning": "An integral is **improper** if either a limit is $\\pm\\infty$ OR the integrand blows up to $\\infty$ at a vertical asymptote inside $[a, b]$. For the tail $\\int_1^\\infty \\frac{dx}{x^p}$, it **converges** (finite area) iff **$p > 1$** and diverges for $p \\le 1$. Near zero, $\\int_0^1 \\frac{dx}{x^p}$ flips: it converges iff **$p < 1$**!",
              "application": "Decides whether total energy of a decaying electrical pulse ($\\int_0^\\infty v^2(t)\\,dt$) or a Laplace transform integral stays finite.",
              "twist": "Watch hidden vertical asymptotes inside finite limits! For example, $\\int_{-1}^{1} \\frac{dx}{x^2}$ looks finite at first glance, yet blows up at $x = 0$ and **diverges** to $+\\infty$—blindly plugging $[-1/x]_{-1}^1 = -2$ gives a nonsensical negative area!",
              "problem": "For which exponents $p$ does $\\int_1^\\infty \\frac{dx}{x^p}$ converge versus $\\int_0^1 \\frac{dx}{x^p}$, and why is $\\int_{-1}^{1} \\frac{dx}{x^2} = -2$ wrong?",
              "answer": "$\\int_1^\\infty x^{-p}\\,dx$ converges iff **$p > 1$**; $\\int_0^1 x^{-p}\\,dx$ converges iff **$p < 1$**. $\\int_{-1}^1 x^{-2}\\,dx$ has a vertical asymptote at $x = 0$ and **diverges** to $+\\infty$."
            },
            {
              "term": "Parabolic Spandrel Shortcut (Area & Centroid of y = kxⁿ)",
              "tag": "Centroid Speedhack",
              "meaning": "For the region beneath $y = kx^n$ from $x = 0$ to $x = b$ (height $h = kb^n$): Area $= \\frac{bh}{n + 1}$, horizontal centroid **$\\bar{x} = \\frac{n + 1}{n + 2}b$**, and vertical centroid **$\\bar{y} = \\frac{n + 1}{4n + 2}h$**. For a standard parabola ($n = 2$): $A = \\frac{1}{3}bh$, $\\bar{x} = \\frac{3}{4}b$, $\\bar{y} = \\frac{3}{10}h$!",
              "application": "Checks any Calculus centroid or Statics distributed-load problem (triangle $n=1$: $A=\\frac{1}{2}bh, \\bar{x}=\\frac{2}{3}b, \\bar{y}=\\frac{1}{3}h$; parabola $n=2$: $\\bar{x}=\\frac{3}{4}b, \\bar{y}=\\frac{3}{10}h$) in 5 seconds flat!",
              "twist": "Make sure the vertex sits at the **origin** $(0, 0)$ and you are measuring the **spandrel** (curved tail under $y = kx^n$), NOT the complementary upper parabolic segment (whose area is $\\frac{2}{3}bh$ and $\\bar{x} = \\frac{3}{8}b$ from the vertex)!",
              "problem": "For the spandrel under $y = kx^2$ from $x = 0$ to $x = b$ (height $h$), state its area $A$ and centroid $(\\bar{x}, \\bar{y})$.",
              "answer": "**$A = \\frac{1}{3}bh$**, **$\\bar{x} = \\frac{3}{4}b$**, **$\\bar{y} = \\frac{3}{10}h$** (from $n = 2$ in $\\frac{bh}{n+1}, \\frac{n+1}{n+2}b, \\frac{n+1}{4n+2}h$)."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
