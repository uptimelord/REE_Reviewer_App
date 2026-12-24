window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-06-07",
  "subject": "Mathematics",
  "code": "Math 06–07",
  "title": "Differential & Integral Calculus",
  "subtitle": "Limits, derivatives, optimization, related rates, integration method selection, volumes, Pappus's theorems, centroids, moments of inertia, power series, and multivariable gradients.",
  "examTag": "Mathematics Reference",
  "readMinutes": 27,
  "practiceHash": "#/Mathematics/Differential%20%26%20Integral%20Calculus",
  "intro": "Calculus 1 and Calculus 2 together represent 30% of Registered Electrical Engineer (REE) Mathematics. Every page opens with a focused check problem and walks step by step through the exact formula, method-selection rules, required assumptions, and failure traps.",
  "sections": [
    {
      "id": "calc-limits-deriv",
      "heading": "1. Limits, L'Hôpital's Rule & Differentiation Rules",
      "lead": "A limit asks what value a function approaches as $x$ gets arbitrarily close to a target—even if plugging the target in directly creates $0/0$. Derivatives are limits of slopes.",
      "blocks": [
        {
          "type": "concept",
          "title": "Fundamental Limits & L'Hôpital's Rule",
          "body": "Always test **direct substitution** first. Only when direct substitution produces an indeterminate form such as $0/0$ or $\\infty/\\infty$ should you simplify algebraically or apply **L'Hôpital's Rule**.",
          "formulas": [
            {
              "label": "Special Trigonometric & Exponential Limits",
              "eq": "\\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin(ax)}{bx} &= \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0 \\\\ \\lim_{x \\to \\infty} \\left(1 + \\frac{k}{x}\\right)^x &= e^k, \\quad \\lim_{x \\to \\infty} x^{1/x} = 1 \\end{aligned}",
              "vars": [
                [
                  "$a, b, k$",
                  "nonzero constants inside the trigonometric or exponential limit"
                ],
                [
                  "$e$",
                  "Euler's number ($e \\approx 2.7183$)"
                ],
                [
                  "$x$",
                  "angle measured strictly in **radians** (never degrees) for every calculus trigonometric limit"
                ]
              ],
              "steps": [
                "Plug the target value $x = c$ straight into the expression first—if you get a finite number with a nonzero denominator, you are already finished.",
                "For rational functions as $x \\to \\infty$, divide the numerator and denominator by the highest power of $x$ (or compare the leading terms directly).",
                "When direct substitution gives $0/0$ or $1^\\infty$, match the expression to the standard radian patterns $\\frac{\\sin(ax)}{bx} \\to \\frac{a}{b}$ or $(1 + k/x)^x \\to e^k$."
              ],
              "variations": [
                "**Tangent twin:** $\\lim_{x \\to 0} \\frac{\\tan(ax)}{bx} = \\frac{a}{b}$ behaves identically to the sine limit because $\\cos(ax) \\to 1$.",
                "**Quadratic cosine shortcut:** $\\lim_{x \\to 0} \\frac{1 - \\cos(ax)}{x^2} = \\frac{a^2}{2}$, a fast board-exam identity.",
                "**Exponential dominance as $x \\to \\infty$:** In $\\frac{e^x + e^{-x}}{2 - 3e^x}$, divide top and bottom by $e^x$: since $e^{-x} \\to 0$ and $2e^{-x} \\to 0$, the ratio approaches $-1/3$."
              ],
              "example": "To evaluate $\\lim_{x \\to 0} \\frac{\\sin(5x)}{2x}$, match $a = 5$ and $b = 2$ in the standard radian limit to obtain $\\frac{5}{2} = 2.5$. To evaluate $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^x$, match $k = 2$ to get $e^2 \\approx 7.389$.",
              "trap": "Calculus trigonometric limits hold ONLY when $x$ is in **radians**! Also watch the target carefully: as $x \\to \\infty$, $\\lim_{x \\to \\infty} \\frac{\\sin x}{x} = 0$ (NOT $1$), because $\\sin x$ stays trapped between $-1$ and $+1$ while the denominator $x$ grows without bound.",
              "problem": "Evaluate $\\lim_{x \\to 0} \\frac{\\sin(5x)}{2x}$ and $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^x$, and state why $\\lim_{x \\to \\infty} \\frac{\\sin x}{x}$ is NOT $1$.",
              "answer": "**$2.5$** and **$e^2 \\approx 7.389$**; as $x \\to \\infty$, $\\frac{\\sin x}{x} \\to \\mathbf{0}$ because $|\\sin x| \\le 1$ while $x$ grows unbounded.",
              "walkthrough": "For the first limit, $\\lim_{x \\to 0} \\frac{\\sin(5x)}{2x}$, direct substitution gives $\\frac{0}{0}$ (indeterminate). Rewrite the fraction so the denominator matches the inside angle $5x$: $\\frac{\\sin(5x)}{2x} = \\frac{5}{2} \\cdot \\frac{\\sin(5x)}{5x}$. Because $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ in radians (with $u = 5x$), the limit equals $\\frac{5}{2}(1) = 2.5$.\nFor the second limit, $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^x$, direct substitution has the indeterminate form $1^\\infty$. Matching directly to the Euler limit $\\lim_{x \\to \\infty} \\left(1 + \\frac{k}{x}\\right)^x = e^k$ with $k = 2$ gives $e^2 \\approx 7.389$.\nFinally, $\\lim_{x \\to \\infty} \\frac{\\sin x}{x}$ is NOT $1$ because the $\\frac{\\sin x}{x} \\to 1$ identity applies only as $x \\to 0$. As $x \\to \\infty$, the numerator oscillates inside $[-1, 1]$ while the denominator grows to infinity, squeezing $\\frac{\\sin x}{x}$ down to $0$."
            },
            {
              "label": "L'Hôpital's Rule (0/0 and ∞/∞ Forms)",
              "eq": "\\begin{aligned} \\lim_{x \\to c} \\frac{f(x)}{g(x)} &= \\lim_{x \\to c} \\frac{f'(x)}{g'(x)} \\\\ &\\text{(ONLY for } \\frac{0}{0} \\text{ or } \\frac{\\infty}{\\infty}\\text{)} \\end{aligned}",
              "vars": [
                [
                  "$f'(x), g'(x)$",
                  "separate derivatives of the numerator alone and the denominator alone (NOT the Quotient Rule)"
                ],
                [
                  "$c$",
                  "target limit point (either a finite real number or $\\pm\\infty$)"
                ]
              ],
              "steps": [
                "Plug $x = c$ into the numerator and denominator separately first to confirm you genuinely have $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$.",
                "Differentiate the top function by itself and the bottom function by itself.",
                "Test $x = c$ again; if the new fraction is still $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, apply L'Hôpital's Rule another time until a determinate value appears."
              ],
              "variations": [
                "**Indeterminate product $0 \\cdot \\infty$:** Rewrite $f(x)g(x)$ as $\\frac{f(x)}{1/g(x)}$ (or $\\frac{g(x)}{1/f(x)}$) to convert it into $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$.",
                "**Indeterminate power forms $1^\\infty, 0^0, \\infty^0$:** Let $L = \\lim [f(x)]^{g(x)}$, take the natural logarithm $\\ln L = \\lim [g(x) \\ln f(x)]$, evaluate $\\ln L$, and exponentiate back via $L = e^{\\ln L}$.",
                "**Calculator numerical check:** Switch your calculator to radian (RAD) mode and plug $x = c + 0.0001$ into the original expression to double-check your exact result."
              ],
              "example": "For $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$, plugging in $x = 0$ gives $\\frac{1 - 1}{0} = \\frac{0}{0}$. The first pass of L'Hôpital's Rule differentiates top and bottom separately to give $\\lim_{x \\to 0} \\frac{4\\sin(4x)}{2x}$, which is still $\\frac{0}{0}$. A second pass gives $\\lim_{x \\to 0} \\frac{16\\cos(4x)}{2} = \\frac{16(1)}{2} = 8$.",
              "trap": "NEVER apply L'Hôpital's Rule before checking for $0/0$ or $\\infty/\\infty$—differentiating an ordinary finite fraction like $2/2$ invents a false answer! And never apply the Quotient Rule when using L'Hôpital's Rule.",
              "problem": "Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$, and explain why applying L'Hôpital's Rule to $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$ fails.",
              "answer": "**$8$**; $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1} = 1$ is **not indeterminate** ($2/2$), so differentiating top and bottom gives a false answer ($2$).",
              "walkthrough": "First test direct substitution on $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$: at $x = 0$, the numerator is $1 - \\cos 0 = 1 - 1 = 0$ and the denominator is $0^2 = 0$. Because this is the indeterminate form $\\frac{0}{0}$, L'Hôpital's Rule applies.\nPass 1: Differentiate the numerator ($\\frac{d}{dx}[1 - \\cos(4x)] = 4\\sin(4x)$) and denominator ($\\frac{d}{dx}[x^2] = 2x$) separately, giving $\\lim_{x \\to 0} \\frac{4\\sin(4x)}{2x}$. Testing $x = 0$ again still gives $\\frac{0}{0}$, so apply L'Hôpital's Rule a second time.\nPass 2: Differentiating top and bottom again gives $\\lim_{x \\to 0} \\frac{16\\cos(4x)}{2}$. Now direct substitution works cleanly: $\\frac{16\\cos(0)}{2} = \\frac{16(1)}{2} = 8$.\nBy contrast, for $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$, direct substitution immediately gives $\\frac{1^2 + 1}{1 + 1} = \\frac{2}{2} = 1$. Because it is NOT $0/0$ or $\\infty/\\infty$, L'Hôpital's Rule is illegal here—blindly differentiating top and bottom would give $\\frac{2x}{1} = 2$, which is completely wrong."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Core Differentiation Rules, Implicit & Logarithmic Differentiation",
          "body": "Every derivative builds from four mechanical combination rules—**Power, Product, Quotient, and Chain**—acting on basic functions ($x^n, e^x, \\ln x, \\sin x, \\cos x$). When $y$ cannot be easily isolated, or when both base and exponent contain $x$ (as in $x^x$), switch to **Implicit** or **Logarithmic** differentiation.",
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
                  "Chain Rule: differentiate the **outer** function leaving the inside untouched, then multiply by the derivative of the **inner** function"
                ]
              ],
              "steps": [
                "Spot the outermost algebraic structure first (is the whole expression a sum, a product, a quotient, or a nested composite function?).",
                "Apply the matching rule carefully—in the Quotient Rule, always keep the order `v u' - u v'` so the minus sign lands on the right term.",
                "Multiply by the inner derivative $u'$ whenever an exponent, logarithm, or trigonometric function wraps something more complicated than plain $x$."
              ],
              "variations": [
                "**Square-root shortcut:** Applying the Power and Chain Rules to $u^{1/2}$ gives $\\frac{d}{dx}(\\sqrt{u}) = \\frac{u'}{2\\sqrt{u}}$.",
                "**Constant-over-function shortcut:** For a constant numerator $c$, $\\frac{d}{dx}\\left(\\frac{c}{u}\\right) = -\\frac{c\\,u'}{u^2}$ is faster and less error-prone than the full Quotient Rule.",
                "**Parametric curves $x(t), y(t)$:** First derivative is $\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$, and second derivative is $\\frac{d^2 y}{dx^2} = \\frac{d(y')/dt}{dx/dt}$.",
                "**Electrical charge–current derivative chain:** Electric current is the first derivative of charge, $i(t) = \\frac{dq}{dt}$ (amperes, or coulombs per second), so the second derivative of charge is the rate of change of current, $q''(t) = \\frac{d^2 q}{dt^2} = \\frac{di}{dt}$—which directly sets inductor voltage via $v_L = L\\,\\frac{di}{dt}$."
              ],
              "example": "To differentiate $f(x) = x^2 e^{3x}$, identify a product of $u = x^2$ ($u' = 2x$) and $v = e^{3x}$ ($v' = 3e^{3x}$ by the Chain Rule). The Product Rule gives $f'(x) = x^2(3e^{3x}) + e^{3x}(2x) = (2x + 3x^2)e^{3x}$. Evaluating at $x = 1$ gives $f'(1) = (2 + 3)e^3 = 5e^3 \\approx 100.43$.",
              "trap": "In the Quotient Rule, reversing the subtraction to $u v' - v u'$ flips the sign of the entire derivative. Keep the order locked in with the phrase: 'low d-high minus high d-low, over low squared'.",
              "problem": "Differentiate $f(x) = x^2 e^{3x}$ and evaluate $f'(1)$.",
              "answer": "**$f'(x) = (2x + 3x^2)e^{3x}$**, **$f'(1) = 5e^3 \\approx 100.43$**",
              "walkthrough": "Recognize that $f(x) = x^2 e^{3x}$ is the **product** of two separate functions of $x$: $u = x^2$ and $v = e^{3x}$. Therefore, we apply the Product Rule $(uv)' = uv' + vu'$.\nCompute each individual derivative first: $u' = \\frac{d}{dx}(x^2) = 2x$, and by the Chain Rule on the exponent $3x$, $v' = \\frac{d}{dx}(e^{3x}) = e^{3x} \\cdot 3 = 3e^{3x}$.\nSubstitute into the Product Rule and factor out $e^{3x}$: $f'(x) = x^2(3e^{3x}) + e^{3x}(2x) = (3x^2 + 2x)e^{3x}$.\nFinally, evaluate at $x = 1$: $f'(1) = [3(1)^2 + 2(1)]e^{3(1)} = 5e^3 \\approx 5(20.0855) \\approx 100.43$."
            },
            {
              "label": "Exponential, Logarithmic, Trigonometric & Inverse-Trig Derivatives",
              "eq": "\\begin{aligned} (e^u)' &= e^u u', \\quad (\\ln u)' = \\frac{u'}{u}, \\quad (a^u)' = a^u (\\ln a) u' \\\\ (\\arcsin u)' &= \\frac{u'}{\\sqrt{1-u^2}}, \\quad (\\arctan u)' = \\frac{u'}{1+u^2} \\end{aligned}",
              "vars": [
                [
                  "$u$",
                  "any differentiable inner function of $x$"
                ],
                [
                  "$a$",
                  "positive constant base ($a > 0$, $a \\ne 1$)"
                ],
                [
                  "$\\arcsin, \\arctan$",
                  "inverse sine and inverse tangent (remember that $(\\arccos u)' = -(\\arcsin u)'$)"
                ]
              ],
              "steps": [
                "Identify the outer function family (exponential, natural logarithm, base-$a$ logarithm, trigonometric, or inverse trigonometric).",
                "Write down the outer derivative while keeping the inner expression $u$ completely intact.",
                "Multiply by the inner derivative $u' = du/dx$ (repeating the Chain Rule inward if there is another layer inside $u$)."
              ],
              "variations": [
                "**All six trigonometric derivatives:** $(\\sin u)' = \\cos u\\,u'$, $(\\cos u)' = -\\sin u\\,u'$, $(\\tan u)' = \\sec^2 u\\,u'$, $(\\cot u)' = -\\csc^2 u\\,u'$, $(\\sec u)' = \\sec u\\tan u\\,u'$, and $(\\csc u)' = -\\csc u\\cot u\\,u'$.",
                "**Co-function minus rule:** Every **co**-function derivative (`cos`, `cot`, `csc`, `arccos`, `arccot`, `arccsc`) starts with a **minus sign**.",
                "**General base-$a$ logarithm:** $(\\log_a u)' = \\frac{u'}{u \\ln a}$."
              ],
              "example": "To differentiate $y = \\ln(\\sin 2x)$, peel the layers from outside to inside: the outer $\\ln(u)$ gives $\\frac{u'}{u}$, where $u = \\sin(2x)$ has derivative $u' = \\cos(2x) \\cdot 2$. Combining gives $y' = \\frac{2\\cos(2x)}{\\sin(2x)} = 2\\cot(2x)$. At $x = \\pi/8$, $2x = \\pi/4$, so $y'(\\pi/8) = 2\\cot(\\pi/4) = 2(1) = 2.0$.",
              "trap": "Two common slip-ups are forgetting the extra $\\ln a$ factor on $(a^u)'$ (writing $(2^x)' = 2^x$ instead of $2^x \\ln 2$) and dropping the minus sign on $(\\cos u)' = -\\sin u\\,u'$.",
              "problem": "Find $y'(\\pi/8)$ for $y = \\ln(\\sin 2x)$.",
              "answer": "**$2.0$** ($y' = 2\\cot(2x)$)",
              "walkthrough": "Notice that $y = \\ln(\\sin(2x))$ has three nested layers: an outer natural logarithm, a middle sine function, and an inner linear angle $2x$. We differentiate from the outside in using the Chain Rule twice.\nFirst apply $(\\ln u)' = \\frac{u'}{u}$ with $u = \\sin(2x)$: $y' = \\frac{1}{\\sin(2x)} \\cdot \\frac{d}{dx}[\\sin(2x)]$.\nNext differentiate the middle and inner layers: $\\frac{d}{dx}[\\sin(2x)] = \\cos(2x) \\cdot \\frac{d}{dx}(2x) = 2\\cos(2x)$. Combining both steps gives $y' = \\frac{2\\cos(2x)}{\\sin(2x)} = 2\\cot(2x)$.\nFinally substitute $x = \\frac{\\pi}{8}$: then $2x = \\frac{\\pi}{4}$, and since $\\cot(\\pi/4) = 1$, we get $y'(\\pi/8) = 2(1) = 2.0$."
            },
            {
              "label": "Implicit & Logarithmic Differentiation",
              "eq": "\\begin{aligned} \\frac{d}{dx}[f(y)] &= f'(y)\\frac{dy}{dx} \\\\ y = u^v \\implies \\ln y &= v\\ln u \\\\ \\frac{y'}{y} &= v'\\ln u + v\\frac{u'}{u} \\end{aligned}",
              "vars": [
                [
                  "$\\frac{dy}{dx}$ (or $y'$)",
                  "the unknown slope attached by the Chain Rule EVERY time you differentiate a $y$-term with respect to $x$"
                ],
                [
                  "$u(x)^{v(x)}$",
                  "a variable base raised to a variable exponent—neither the Power Rule nor the Exponential Rule works alone here"
                ]
              ],
              "steps": [
                "For **implicit equations** like $x^2 + y^2 = 25$, differentiate both sides term by term with respect to $x$, multiplying every differentiated $y$-term by $y'$, and then isolate $y'$.",
                "For **variable-to-variable powers** $y = u(x)^{v(x)}$, take the natural logarithm of both sides FIRST ($\\ln y = v \\ln u$) to bring the variable exponent down in front.",
                "Differentiate both sides implicitly ($\\frac{y'}{y} = v'\\ln u + v\\frac{u'}{u}$), then multiply both sides by $y = u^v$ to finish."
              ],
              "variations": [
                "**Partial-derivative shortcut for $F(x, y) = 0$:** Move all terms to one side and write $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$, which avoids algebraic rearranging on complicated implicit equations.",
                "**Heavy products and roots:** Taking $\\ln$ before differentiating also turns ugly multi-factor products and fractions into simple sums and differences."
              ],
              "example": "For the circle $x^2 + y^2 = 25$, implicit differentiation gives $2x + 2y y' = 0$, so $y' = -x/y$; at $(3, 4)$, $y' = -3/4 = -0.75$. For $y = x^x$, taking logs gives $\\ln y = x\\ln x$; differentiating gives $y'/y = 1\\cdot\\ln x + x(1/x) = \\ln x + 1$, so $y' = x^x(1 + \\ln x)$. At $x = 2$, $y'(2) = 2^2(1 + \\ln 2) = 4(1.6931) \\approx 6.773$.",
              "trap": "For $y = x^x$, NEVER apply only the Power Rule ($x \\cdot x^{x-1}$) or only the Exponential Rule ($x^x \\ln x$)—taking $\\ln$ first guarantees you capture BOTH pieces in $x^x(1 + \\ln x)$.",
              "problem": "Find $dy/dx$ for $x^2 + y^2 = 25$ at $(3, 4)$, and compute $y'(2)$ for $y = x^x$.",
              "answer": "**$-0.75$** for the circle; **$4(1 + \\ln 2) \\approx 6.773$** for $y = x^x$.",
              "walkthrough": "For the circle $x^2 + y^2 = 25$, $y$ is defined implicitly as a function of $x$. Differentiate every term with respect to $x$, remembering to attach $y'$ when differentiating $y^2$: $2x + 2y\\,y' = 0$. Subtract $2x$ and divide by $2y$ to isolate the slope: $y' = -\\frac{x}{y}$. Substituting $(x, y) = (3, 4)$ gives $y' = -\\frac{3}{4} = -0.75$.\nFor $y = x^x$, both the base and the exponent vary with $x$, so we must use **logarithmic differentiation**. Take the natural logarithm of both sides first: $\\ln y = \\ln(x^x) = x\\ln x$.\nNow differentiate both sides with respect to $x$, using the Chain Rule on the left and the Product Rule on the right: $\\frac{y'}{y} = (1)\\ln x + x\\left(\\frac{1}{x}\\right) = \\ln x + 1$. Multiply both sides by $y = x^x$ to obtain $y' = x^x(1 + \\ln x)$. Plugging in $x = 2$ gives $y'(2) = 2^2(1 + \\ln 2) = 4(1 + 0.6931) \\approx 6.773$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Continuity, Differentiability & Mean Value Theorems (Failure Cases)",
          "body": "Differentiability is a stricter requirement than continuity: every differentiable function is automatically continuous, yet sharp corners ($|x|$), cusps ($x^{2/3}$), and vertical tangents ($x^{1/3}$) are continuous without being differentiable. **Rolle's Theorem** and the **Mean Value Theorem (MVT)** fail immediately whenever continuity on $[a, b]$ or differentiability on $(a, b)$ breaks down.",
          "formulas": [
            {
              "label": "Continuity vs. Differentiability & Piecewise Smoothness",
              "eq": "\\begin{aligned} \\text{Differentiable at } c &\\implies \\text{Continuous at } c \\quad (\\text{converse FALSE!}) \\\\ \\text{Piecewise smooth at } c &\\iff g(c) = h(c) \\;\\text{AND}\\; g'(c) = h'(c) \\end{aligned}",
              "vars": [
                [
                  "$g(c) = h(c)$",
                  "value-matching condition (forces both pieces to meet with no jump discontinuity)"
                ],
                [
                  "$g'(c) = h'(c)$",
                  "slope-matching condition (forces both pieces to join smoothly with no sharp corner)"
                ],
                [
                  "Vertical tangent vs. Cusp",
                  "$x^{1/3}$ has $f'(x) \\to +\\infty$ on both sides (vertical tangent); $x^{2/3}$ flips from $-\\infty$ to $+\\infty$ (sharp cusp)"
                ]
              ],
              "steps": [
                "To make a piecewise function differentiable at its seam $x = c$, enforce continuity first by setting the left and right function values equal: $g(c) = h(c)$.",
                "Next enforce smooth slopes by differentiating each piece separately and equating their limits at the seam: $g'(c) = h'(c)$.",
                "When searching for local maxima or minima, never ignore points where $f'(c)$ fails to exist—corners and cusps (like $x = 0$ on $x^{2/3}$) can still be true extrema."
              ],
              "variations": [
                "**Removable versus jump discontinuity:** A $0/0$ hole where the two-sided limit $\\lim_{x \\to c} f(x)$ exists is **removable**; unequal left-hand and right-hand limits create a **jump** discontinuity.",
                "**Absolute-value corners:** $|u(x)|$ forms a sharp non-differentiable corner wherever $u(c) = 0$ while $u'(c) \\ne 0$."
              ],
              "example": "To make $f(x) = ax^2 + b$ ($x \\le 1$) and $f(x) = 6x - 2$ ($x > 1$) differentiable at $x = 1$, match the slopes first: $2a(1) = 6$, which gives $a = 3$. Then match the values at $x = 1$: $3(1)^2 + b = 6(1) - 2 = 4$, which gives $b = 1$.",
              "trap": "Equating ONLY the derivatives $g'(c) = h'(c)$ without also checking $g(c) = h(c)$ leaves two parallel pieces separated by a vertical jump—which is neither continuous nor differentiable!",
              "problem": "Find $a$ and $b$ so $f(x) = \\begin{cases} ax^2 + b, & x \\le 1 \\\\ 6x - 2, & x > 1 \\end{cases}$ is differentiable at $x = 1$, and explain why $f(x) = |x|$ is continuous yet not differentiable at $0$.",
              "answer": "**$a = 3,\\; b = 1$**; $|x|$ has unequal one-sided slopes ($-1 \\ne +1$) at $x = 0$.",
              "walkthrough": "For a piecewise function to be differentiable at the joining point $x = 1$, both its values (continuity) and its slopes (no sharp corner) must match from the left and right.\nFirst, differentiate each piece separately: for $x < 1$, the derivative is $g'(x) = 2ax$; for $x > 1$, the derivative is $h'(x) = 6$. Setting their slopes equal at $x = 1$ gives $2a(1) = 6$, so $a = 3$.\nNext, enforce continuity by setting the left and right function values equal at $x = 1$: $a(1)^2 + b = 6(1) - 2$, which becomes $a + b = 4$. Substituting $a = 3$ gives $3 + b = 4$, so $b = 1$.\nFor $f(x) = |x|$ at $x = 0$, the graph meets smoothly at height $0$ from both sides ($\\lim_{x \\to 0} |x| = 0$), so it is continuous. However, the slope is $-1$ everywhere to the left of $0$ and $+1$ everywhere to the right of $0$. Because the left-hand and right-hand derivatives disagree ($-1 \\ne +1$), $f'(0)$ does not exist."
            },
            {
              "label": "Rolle's Theorem & Mean Value Theorem (MVT)",
              "eq": "\\begin{aligned} f'(c) &= \\frac{f(b) - f(a)}{b - a} \\quad \\text{for some } c \\in (a, b) \\\\ f(a) = f(b) &\\implies f'(c) = 0 \\quad (\\text{Rolle's Theorem}) \\end{aligned}",
              "vars": [
                [
                  "Continuity on $[a, b]$",
                  "mandatory on the closed interval (fails for $1/x^2$ over $[-1, 1]$ because of the vertical asymptote at $x = 0$)"
                ],
                [
                  "Differentiability on $(a, b)$",
                  "mandatory on the open interval (fails for $1 - |x|$ over $[-1, 1]$ because of the corner at $x = 0$)"
                ],
                [
                  "Mean Value Theorem bound",
                  "if $m \\le f'(x) \\le M$ everywhere on $[a, b]$, then $f(a) + m(b - a) \\le f(b) \\le f(a) + M(b - a)$"
                ]
              ],
              "steps": [
                "Check BOTH hypotheses before solving: is $f$ continuous on the closed interval $[a, b]$, and is $f$ differentiable on the open interval $(a, b)$?",
                "Compute the average secant slope across the endpoints: $m_{\\text{sec}} = \\frac{f(b) - f(a)}{b - a}$ (which equals $0$ in Rolle's Theorem).",
                "Set the instantaneous derivative $f'(c)$ equal to $m_{\\text{sec}}$, solve for $c$, and keep ONLY solutions strictly inside $(a, b)$."
              ],
              "variations": [
                "**Disconnected domain trap:** Having $f'(x) = 0$ guarantees $f$ is constant ONLY on a single connected interval—for instance, $f(x) = |x|/x$ has $f'(x) = 0$ for all $x \\ne 0$, yet jumps from $-1$ to $+1$ across $x = 0$.",
                "**Intermediate Value Theorem (IVT) failure check:** Just like the Mean Value Theorem, the Intermediate Value Theorem requires unbroken continuity on $[a, b]$ and fails if $f$ has a jump or pole inside the interval."
              ],
              "example": "For $f(x) = \\sqrt{x}$ on $[1, 4]$, $f$ is continuous on $[1, 4]$ and differentiable on $(1, 4)$. The secant slope is $\\frac{\\sqrt{4} - \\sqrt{1}}{4 - 1} = \\frac{2 - 1}{3} = \\frac{1}{3}$. Setting $f'(c) = \\frac{1}{2\\sqrt{c}} = \\frac{1}{3}$ gives $2\\sqrt{c} = 3$, so $\\sqrt{c} = \\frac{3}{2}$ and $c = \\frac{9}{4} = 2.25$, which lies inside $(1, 4)$.",
              "trap": "Checking only $f(a) = f(b)$ in Rolle's Theorem is not enough! On $f(x) = 1 - |x|$ over $[-1, 1]$, both endpoints equal $0$, yet Rolle's Theorem fails because the sharp corner at $x = 0$ violates differentiability inside $(-1, 1)$.",
              "problem": "Find $c \\in (1, 4)$ guaranteed by the Mean Value Theorem for $f(x) = \\sqrt{x}$, and state why Rolle's Theorem fails for $f(x) = 1 - |x|$ on $[-1, 1]$.",
              "answer": "**$c = \\frac{9}{4} = 2.25$**; Rolle's Theorem fails because $1 - |x|$ is **not differentiable at $x = 0$**.",
              "walkthrough": "First verify the hypotheses of the Mean Value Theorem (MVT) for $f(x) = \\sqrt{x}$ on $[1, 4]$: because $x \\ge 1 > 0$ throughout the interval, $\\sqrt{x}$ is continuous on $[1, 4]$ and its derivative $f'(x) = \\frac{1}{2\\sqrt{x}}$ exists everywhere on $(1, 4)$.\nNext compute the average secant slope across the endpoints: $\\frac{f(4) - f(1)}{4 - 1} = \\frac{\\sqrt{4} - \\sqrt{1}}{3} = \\frac{2 - 1}{3} = \\frac{1}{3}$.\nSet the derivative equal to this secant slope: $\\frac{1}{2\\sqrt{c}} = \\frac{1}{3}$. Cross-multiplying gives $2\\sqrt{c} = 3$, so $\\sqrt{c} = \\frac{3}{2}$. Squaring both sides yields $c = \\frac{9}{4} = 2.25$, which indeed sits strictly inside $(1, 4)$.\nFor $f(x) = 1 - |x|$ on $[-1, 1]$, the endpoints do match ($f(-1) = f(1) = 0$) and the function is continuous on $[-1, 1]$, yet the sharp peak at $x = 0$ has left slope $+1$ and right slope $-1$. Because $f'(0)$ does not exist inside $(-1, 1)$, Rolle's Theorem does not apply."
            }
          ]
        }
      ]
    },
    {
      "id": "calc-diff-apps",
      "heading": "2. Curve Geometry, Optimization & Related Rates",
      "lead": "These three applications make up the core of Differential Calculus problems on the Professional Regulation Commission (PRC) Registered Electrical Engineer (REE) Board Exam.",
      "blocks": [
        {
          "type": "concept",
          "title": "Tangents, Normals & Curvature",
          "body": "The first derivative $y'$ gives the slope of the **tangent** line at any point, and its negative reciprocal gives the perpendicular **normal** line. Including the second derivative $y''$ measures how tightly the curve bends (**curvature $\\kappa$**) and the radius of the best-fitting circle touching the curve (**radius of curvature $\\rho$**).",
          "formulas": [
            {
              "label": "Tangent Line & Normal Line Equations",
              "eq": "\\begin{aligned} y - y_0 &= m_T (x - x_0), \\quad m_T = y'(x_0) \\\\ y - y_0 &= m_N (x - x_0), \\quad m_N = -\\frac{1}{m_T} \\end{aligned}",
              "vars": [
                [
                  "$(x_0, y_0)$",
                  "point of tangency located directly on the curve"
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
                "If only $x_0$ is given, substitute $x_0$ into the ORIGINAL curve equation to find the matching coordinate $y_0$.",
                "Differentiate the curve and plug in $(x_0, y_0)$ to obtain the tangent slope $m_T$.",
                "Use point-slope form with $m_T$ for the tangent line, or flip and negate the slope to $m_N = -1/m_T$ for the perpendicular normal line."
              ],
              "variations": [
                "**Horizontal tangent ($m_T = 0$):** The tangent line is horizontal ($y = y_0$) and the perpendicular normal line is vertical ($x = x_0$).",
                "**Angle of intersection between two curves:** Compute the two tangent slopes $m_1$ and $m_2$ at the crossing point and substitute into $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$.",
                "**Subtangent and subnormal:** $\\text{Subtangent} = |y_0 / m_T|$ and $\\text{Subnormal} = |y_0 m_T|$."
              ],
              "example": "For $y = x^2 + 1$ at $x_0 = 2$, the point on the curve is $(2, 2^2 + 1) = (2, 5)$ and the derivative is $y' = 2x$, giving tangent slope $m_T = 2(2) = 4$ and normal slope $m_N = -1/4$. The tangent line is $y - 5 = 4(x - 2)$, or $y = 4x - 3$. The normal line is $y - 5 = -\\frac{1}{4}(x - 2)$, which simplifies after multiplying by $4$ to $x + 4y = 22$.",
              "trap": "Double-check whether the prompt asks for the **tangent** line or the **normal** line—exams routinely place the tangent equation among the answer choices as a trap when asking for the normal.",
              "problem": "Find both the **tangent** and **normal** line equations to $y = x^2 + 1$ at $x_0 = 2$.",
              "answer": "Tangent: **$y = 4x - 3$**; Normal: **$x + 4y = 22$** ($m_N = -1/4$).",
              "walkthrough": "First find the exact point of tangency $(x_0, y_0)$ by plugging $x_0 = 2$ into the original curve: $y_0 = 2^2 + 1 = 5$, so the point is $(2, 5)$.\nNext differentiate $y = x^2 + 1$ to get the general slope formula $y' = 2x$. Evaluating at $x_0 = 2$ gives the tangent slope $m_T = 2(2) = 4$. Substitute $(2, 5)$ and $m_T = 4$ into point-slope form: $y - 5 = 4(x - 2) = 4x - 8$, which simplifies to the tangent line $y = 4x - 3$.\nFor the normal line, take the negative reciprocal of the tangent slope: $m_N = -\\frac{1}{m_T} = -\\frac{1}{4}$. Using the same point $(2, 5)$ gives $y - 5 = -\\frac{1}{4}(x - 2)$. Multiply every term by $4$ to clear the fraction: $4y - 20 = -x + 2$, and rearrange to $x + 4y = 22$."
            },
            {
              "label": "Curvature (κ) & Radius of Curvature (ρ)",
              "eq": "\\begin{aligned} \\kappa &= \\frac{|y''|}{\\left[1 + (y')^2\\right]^{3/2}} \\\\ \\rho &= \\frac{1}{\\kappa} = \\frac{\\left[1 + (y')^2\\right]^{3/2}}{|y''|} \\end{aligned}",
              "vars": [
                [
                  "$\\kappa$",
                  "curvature: how sharply a curve bends per unit arc length (equals $0$ for any straight line)"
                ],
                [
                  "$\\rho$ (or $R$)",
                  "radius of curvature: radius of the osculating (best-fitting) circle touching the curve at that point"
                ],
                [
                  "$y', y''$",
                  "first and second derivatives evaluated at the given point"
                ]
              ],
              "steps": [
                "Differentiate twice to obtain both $y'$ and $y''$, then evaluate both numbers at the target point $(x_0, y_0)$.",
                "Compute the denominator factor $[1 + (y')^2]^{3/2}$ carefully—notice the exponent is **$3/2$**, not $1/2$ or $2$.",
                "Divide $|y''|$ by that bracket to get curvature $\\kappa$, or invert the fraction to get the radius of curvature $\\rho = 1/\\kappa$."
              ],
              "variations": [
                "**At a horizontal vertex or peak ($y' = 0$):** Because $1 + 0^2 = 1$, the formulas collapse immediately to $\\kappa = |y''|$ and $\\rho = 1/|y''|$.",
                "**Center of curvature $(h, k)$:** $h = x - \\frac{y'[1 + (y')^2]}{y''}$ and $k = y + \\frac{1 + (y')^2}{y''}$.",
                "**Parametric curve form:** $\\kappa = \\frac{|x' y'' - y' x''|}{[(x')^2 + (y')^2]^{3/2}}$."
              ],
              "example": "For $y = x^2$ at $(1, 1)$, we have $y' = 2x = 2$ and $y'' = 2$. Then $1 + (y')^2 = 1 + 4 = 5$, so $[1 + (y')^2]^{3/2} = 5^{3/2} = 5\\sqrt{5} \\approx 11.180$. Thus $\\kappa = \\frac{2}{5\\sqrt{5}} \\approx 0.1789$, and inverting gives $\\rho = \\frac{5\\sqrt{5}}{2} \\approx 5.590$.",
              "trap": "Read carefully whether the question asks for **curvature $\\kappa$** (with $|y''|$ on TOP) or **radius of curvature $\\rho$** (with $|y''|$ on the BOTTOM), and do not forget the $3/2$ power!",
              "problem": "Compute curvature $\\kappa$ and radius of curvature $\\rho$ of $y = x^2$ at $(1, 1)$.",
              "answer": "**$\\kappa = 0.1789$** ($2/(5\\sqrt{5})$), **$\\rho = 5.590$** ($5\\sqrt{5}/2$)",
              "walkthrough": "Curvature uses both the slope $y'$ and the rate of change of slope $y''$ at the given point $(1, 1)$. Start by computing the first two derivatives of $y = x^2$: $y' = 2x$ and $y'' = 2$.\nEvaluate both derivatives at $x = 1$: $y'(1) = 2(1) = 2$ and $y''(1) = 2$.\nNow compute the bracketed term $[1 + (y')^2]^{3/2}$ step by step: $1 + (2)^2 = 1 + 4 = 5$, so $5^{3/2} = 5 \\cdot \\sqrt{5} \\approx 11.1803$.\nDivide $|y''|$ by this value to obtain curvature: $\\kappa = \\frac{|2|}{5\\sqrt{5}} \\approx 0.1789$. Finally, take the reciprocal to find the radius of curvature: $\\rho = \\frac{1}{\\kappa} = \\frac{5\\sqrt{5}}{2} \\approx 5.590$."
            },
            {
              "label": "Parametric Tangents & Second Derivative (d²y/dx²)",
              "eq": "\\begin{aligned} \\frac{dy}{dx} &= \\frac{dy/dt}{dx/dt}, \\quad \\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}\\!\\left(\\frac{dy}{dx}\\right)}{dx/dt} \\\\ \\text{Horizontal:} &\\; y'(t) = 0,\\; x'(t) \\ne 0 \\quad \\vert \\quad \\text{Vertical:} \\; x'(t) = 0,\\; y'(t) \\ne 0 \\end{aligned}",
              "vars": [
                [
                  "$x'(t), y'(t)$",
                  "derivatives of $x(t)$ and $y(t)$ with respect to the parameter $t$"
                ],
                [
                  "$\\frac{d^2y}{dx^2}$",
                  "rate of change of slope $dy/dx$ with respect to $x$ (requires dividing by $dx/dt$ a SECOND time)"
                ]
              ],
              "steps": [
                "Compute the first slope $dy/dx = y'(t)/x'(t)$ and simplify it algebraically in terms of $t$ BEFORE taking the second derivative.",
                "Differentiate that simplified expression for $dy/dx$ with respect to $t$, and then **divide by $x'(t)$** again to account for the Chain Rule factor $dt/dx$.",
                "For horizontal tangents, set $y'(t) = 0$ (while verifying $x'(t) \\ne 0$); for vertical tangents, set $x'(t) = 0$ (while verifying $y'(t) \\ne 0$)."
              ],
              "variations": [
                "**Concavity sign check:** Because $\\frac{d^2y}{dx^2} = \\frac{d(y')/dt}{x'(t)}$, the curve is concave up wherever this full quotient is positive—pay attention to the sign of $x'(t)$ in the denominator!"
              ],
              "example": "For $x = t^2 + 1$ and $y = t^3 - 3t$ at $t = 1$, we have $x'(t) = 2t$ and $y'(t) = 3t^2 - 3$, so $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{3}{2}(t - t^{-1})$. Differentiating that slope with respect to $t$ gives $\\frac{3}{2}(1 + t^{-2})$, which equals $3$ at $t = 1$. Dividing by $x'(1) = 2$ yields $\\frac{d^2y}{dx^2} = \\frac{3}{2}$.",
              "trap": "NEVER compute $\\frac{d^2y}{dx^2}$ as $\\frac{y''(t)}{x''(t)}$! In the example above, $y''(1)/x''(1) = 6/2 = 3$, which is exactly DOUBLE the true value $3/2$.",
              "problem": "For $x = t^2 + 1,\\; y = t^3 - 3t$, compute $\\frac{d^2y}{dx^2}$ at $t = 1$ and explain why $y''(1)/x''(1)$ is wrong.",
              "answer": "**$\\frac{3}{2}$**; $y''(1)/x''(1) = 3$ omits the Chain Rule factor $\\frac{dt}{dx} = \\frac{1}{x'(t)}$ and differentiates with respect to $t$ instead of $x$.",
              "walkthrough": "Start by computing the parameter derivatives: $x'(t) = \\frac{dx}{dt} = 2t$ and $y'(t) = \\frac{dy}{dt} = 3t^2 - 3$. Divide them to form the first derivative $\\frac{dy}{dx}$ and simplify before differentiating again:\n$\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{3t^2}{2t} - \\frac{3}{2t} = \\frac{3}{2}(t - t^{-1})$.\nNow apply the parametric second-derivative rule $\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{dt}(dy/dx)}{dx/dt}$. First differentiate $\\frac{3}{2}(t - t^{-1})$ with respect to $t$: the derivative of $t$ is $1$ and the derivative of $-t^{-1}$ is $+t^{-2}$, giving $\\frac{3}{2}(1 + t^{-2})$. At $t = 1$, this numerator equals $\\frac{3}{2}(1 + 1) = 3$.\nFinally, divide by $x'(1) = 2(1) = 2$ to convert the derivative from $t$ to $x$: $\\frac{d^2y}{dx^2} = \\frac{3}{2}$. By contrast, taking $y''(1)/x''(1) = 6/2 = 3$ is wrong because $\\frac{d}{dx}$ does not distribute across the numerator and denominator of a quotient."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Maxima, Minima, Classic Optimization & Related Rates",
          "body": "Optimization finds the **largest** area or volume or the **smallest** cost or surface area. Related rates links two quantities changing over time $t$ via the Chain Rule—and obeys one unbreakable rule: **differentiate BEFORE plugging in instantaneous snapshot numbers**.",
          "formulas": [
            {
              "label": "Derivative Tests for Maxima, Minima & Inflection Points",
              "eq": "\\begin{aligned} f'(c) = 0, \\; f''(c) < 0 &\\implies \\text{Local Maximum} \\\\ f'(c) = 0, \\; f''(c) > 0 &\\implies \\text{Local Minimum} \\end{aligned}",
              "diagram": {
                "id": "calc-tangent-concavity",
                "caption": "Tangent slopes vanish (f'(x) = 0) at local peaks and valleys, while the second derivative f''(x) distinguishes concave-down maxima, concave-up minima, and inflection points."
              },
              "vars": [
                [
                  "$c$",
                  "critical number where $f'(c) = 0$ or where $f'(c)$ is undefined"
                ],
                [
                  "$f''(c)$",
                  "concavity indicator: negative means concave down (curving downward like a peak/maximum), positive means concave up (curving upward like a valley/minimum)"
                ],
                [
                  "Inflection point",
                  "point on the curve where $f''(x)$ actually **changes sign** (concave up switching to concave down, or vice versa)"
                ]
              ],
              "steps": [
                "Express the target quantity as a function of a **single** variable by substituting any geometric constraint equation.",
                "Differentiate and solve $f'(x) = 0$ (and check where $f'$ is undefined) to locate all critical numbers.",
                "Test each critical number with $f''(c)$ (or the sign change of $f'$) to classify maximum versus minimum, and check interval endpoints whenever optimizing on a closed interval $[a, b]$."
              ],
              "variations": [
                "**First Derivative Test:** If $f'$ switches from $+$ to $-$ across $c$, $c$ is a local **maximum**; from $-$ to $+$, a local **minimum**; no sign change means neither.",
                "**When $f''(c) = 0$:** The Second Derivative Test is inconclusive—and $f''(c) = 0$ does NOT automatically prove an inflection point! You must check whether $f''$ actually changes sign across $c$ (for example, $y = x^4$ has $f''(0) = 0$ yet a local minimum at $0$)."
              ],
              "example": "For $f(x) = x^3 - 3x$, the first derivative is $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, giving critical numbers $x = -1$ and $x = 1$. The second derivative is $f''(x) = 6x$. At $x = -1$, $f''(-1) = -6 < 0$ (concave down, local maximum at $(-1, 2)$). At $x = 1$, $f''(1) = +6 > 0$ (concave up, local minimum at $(1, -2)$). At $x = 0$, $f''(x) = 6x$ changes sign from negative to positive, confirming $(0, 0)$ as an inflection point.",
              "trap": "Solving $f''(x) = 0$ produces only a **candidate** inflection point—it is a genuine inflection point ONLY if $f''(x)$ actually changes sign from one side to the other.",
              "problem": "Locate all local extrema and inflection points of $f(x) = x^3 - 3x$, and state why $f''(c) = 0$ alone does not prove an inflection point.",
              "answer": "Local max **$(-1, 2)$**, local min **$(1, -2)$**, inflection **$(0, 0)$**; $f''$ must **change sign** across $c$ (e.g., $x^4$ has $f''(0) = 0$ yet a minimum).",
              "walkthrough": "Start by computing the first and second derivatives of $f(x) = x^3 - 3x$: $f'(x) = 3x^2 - 3$ and $f''(x) = 6x$.\nSet $f'(x) = 0$ to find the critical numbers: $3x^2 - 3 = 0$ divides by $3$ to $x^2 = 1$, giving $x = -1$ and $x = +1$. Test each one in $f''(x) = 6x$:\nAt $x = -1$, $f''(-1) = -6 < 0$ (concave down), so $f(-1) = (-1)^3 - 3(-1) = 2$ gives a **local maximum at $(-1, 2)$**. At $x = +1$, $f''(1) = +6 > 0$ (concave up), so $f(1) = 1^3 - 3(1) = -2$ gives a **local minimum at $(1, -2)$**.\nTo check for inflection points, set $f''(x) = 6x = 0$, giving the candidate $x = 0$. Because $6x < 0$ for $x < 0$ and $6x > 0$ for $x > 0$, concavity truly reverses across $x = 0$, confirming $(0, 0)$ as an inflection point. Having $f''(c) = 0$ alone is never enough—for example, $g(x) = x^4$ has $g''(x) = 12x^2$, which equals $0$ at $x = 0$ yet stays positive on both sides, making $(0, 0)$ a local minimum instead of an inflection point."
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
                  "surface area ($2\\pi r^2 + 2\\pi rh$ when closed; $\\pi r^2 + 2\\pi rh$ when open at the top) for fixed volume $V = \\pi r^2 h$"
                ]
              ],
              "steps": [
                "Read the prompt carefully to see whether the cylinder has a **closed lid** (two circular ends) or is **open at the top** (only one circular base).",
                "For a **closed** tank minimizing surface area at fixed volume $V$, height equals diameter ($h = 2r$), so $V = 2\\pi r^3$ and $r = (V / (2\\pi))^{1/3}$.",
                "For an **open-top** tank minimizing surface area at fixed volume $V$, height equals radius ($h = r$), so $V = \\pi r^3$ and $r = (V / \\pi)^{1/3}$."
              ],
              "variations": [
                "**Different material costs:** If base/top material costs $c_b$ per $\\text{m}^2$ and wall material costs $c_w$ per $\\text{m}^2$, the optimal proportions become $h/r = 2 c_b / c_w$ (closed) and $h/r = c_b / c_w$ (open-top).",
                "**Largest right cylinder inside a cone (radius $R$, height $H$):** Maximum cylinder volume occurs at $r = \\frac{2}{3}R$ and $h = \\frac{1}{3}H$, giving $V_{\\text{cyl}} = \\frac{4}{9}V_{\\text{cone}}$.",
                "**Largest right cylinder inside a sphere (radius $R$):** Maximum volume occurs at $h = \\frac{2R}{\\sqrt{3}}$ and $r = R\\sqrt{2/3}$."
              ],
              "example": "For a fixed volume $V = 16\\pi\\text{ m}^3$: a **closed** tank uses $h = 2r$, so $\\pi r^2(2r) = 2\\pi r^3 = 16\\pi$, giving $r^3 = 8$, $r = 2\\text{ m}$, and $h = 4\\text{ m}$ ($S = 24\\pi \\approx 75.40\\text{ m}^2$). An **open-top** tank of the same volume uses $h = r$, so $\\pi r^3 = 16\\pi$, giving $r = h = 16^{1/3} \\approx 2.52\\text{ m}$.",
              "trap": "April 2025 Board Exam favorite: never automatically use $h = 2r$ for an **open-top** cylinder! Removing the top circular lid cuts the optimal height-to-radius ratio in half to $h = r$.",
              "problem": "For fixed volume $V = 16\\pi\\text{ m}^3$, find optimal radius $r$ and height $h$ minimizing surface area for a **closed** tank versus an **open-top** tank.",
              "answer": "Closed: **$r = 2\\text{ m},\\; h = 4\\text{ m}$** ($h = 2r$); Open-top: **$r = h = 2.52\\text{ m}$** ($h = r$).",
              "walkthrough": "Start from the fixed volume constraint $V = \\pi r^2 h = 16\\pi$, which lets us write height in terms of radius as $h = \\frac{16}{r^2}$.\nFor the **closed tank** (two circular ends plus the cylindrical wall), total surface area is $S = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\frac{32\\pi}{r}$. Differentiate with respect to $r$ and set to zero: $\\frac{dS}{dr} = 4\\pi r - \\frac{32\\pi}{r^2} = 0$, which gives $4r^3 = 32$, so $r^3 = 8$ and $r = 2\\text{ m}$. Then $h = \\frac{16}{2^2} = 4\\text{ m}$ (confirming $h = 2r$).\nFor the **open-top tank** (only one circular bottom plus the wall), surface area is $S = \\pi r^2 + 2\\pi r h = \\pi r^2 + \\frac{32\\pi}{r}$. Differentiating gives $\\frac{dS}{dr} = 2\\pi r - \\frac{32\\pi}{r^2} = 0$, which gives $2r^3 = 32$, so $r^3 = 16$ and $r = 16^{1/3} \\approx 2.52\\text{ m}$. Then $h = \\frac{16}{16^{2/3}} = 16^{1/3} \\approx 2.52\\text{ m}$ (confirming $h = r$)."
            },
            {
              "label": "Optimization Shortcuts: Economical Boat Speed & Inscribed Shapes",
              "eq": "\\begin{aligned} \\text{Cost/hr} \\propto v^n &\\implies v_{\\text{opt}} = \\frac{n}{n - 1}\\,c \\\\ n = 3 &\\implies v_{\\text{opt}} = 1.5c \\\\ \\text{Max rectangle in } \\triangle &\\implies A_{\\max} = \\frac{1}{2}A_{\\triangle} \\end{aligned}",
              "vars": [
                [
                  "$v$",
                  "the boat's most economical speed **in still water** while heading upstream against current $c$"
                ],
                [
                  "$c$",
                  "river current speed (net upstream speed relative to the riverbank is $v - c$)"
                ],
                [
                  "$n$",
                  "power-law exponent of hourly fuel cost (the classic exam problem uses the cube law $n = 3$, yielding $v = 1.5c$)"
                ]
              ],
              "steps": [
                "For the upstream boat problem, write total trip cost as hourly cost multiplied by travel time: $C(v) = (k v^n) \\cdot \\frac{D}{v - c} = k D \\frac{v^n}{v - c}$.",
                "Differentiate $\\frac{v^n}{v - c}$ using the Quotient Rule and set the numerator to zero: $n v^{n - 1}(v - c) - v^n = 0$, which simplifies cleanly to $v = \\frac{n}{n - 1}c$.",
                "For an inscribed rectangle under a symmetric parabola $y = H - kx^2$, remember the full horizontal width stretches from $-x$ to $+x$ ($\\text{width} = 2x$), so maximize $A(x) = 2x(H - kx^2)$."
              ],
              "variations": [
                "**Strongest versus stiffest rectangular beam cut from a circular log (diameter $D$):** Maximum bending strength ($\\propto bh^2$) occurs at $h = \\sqrt{2}\\,b$; maximum stiffness ($\\propto bh^3$) occurs at $h = \\sqrt{3}\\,b$.",
                "**Largest rectangle inside a circle or ellipse:** Inside a circle of radius $R$, the optimal rectangle is a square of side $R\\sqrt{2}$ and area $2R^2$; inside the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, the maximum area is $2ab$.",
                "**Fixed-perimeter rectangle:** Maximum area is a square ($L = W$) if all four sides need fencing, or $L = 2W$ if one side lies along an existing wall or river."
              ],
              "example": "With river current $c = 4\\text{ km/h}$ and cubic hourly fuel cost ($n = 3$), the most economical still-water speed upstream is $v = \\frac{3}{2}(4) = 6.0\\text{ km/h}$, giving a net upstream ground speed of $v - c = 2.0\\text{ km/h}$. For a rectangle under $y = 12 - x^2$, maximize $A = 2x(12 - x^2) = 24x - 2x^3$: setting $A' = 24 - 6x^2 = 0$ gives $x = 2$, width $4$, height $8$, and $A_{\\max} = 32$.",
              "trap": "In the boat problem, check whether the question asks for speed **relative to still water** ($v = 1.5c$) or speed **relative to the shore** ($v - c = 0.5c$)! And for symmetric curves around the $y$-axis, never forget that the full rectangle width is **$2x$**, not $x$.",
              "problem": "A river flows at $c = 4\\text{ km/h}$ and hourly fuel cost varies as $v^3$. Find the most economical still-water speed upstream (and ground speed), plus the maximum rectangle area under $y = 12 - x^2$.",
              "answer": "Still-water **$v = 6.0\\text{ km/h}$** (ground speed **$2.0\\text{ km/h}$**); max rectangle area **$A = 32$**.",
              "walkthrough": "For the boat problem, total trip cost for distance $D$ equals hourly fuel rate ($k v^3$) times travel time ($\\frac{D}{v - c}$), so we minimize $C(v) = k D \\frac{v^3}{v - c}$. Setting the Quotient Rule numerator to zero gives $3v^2(v - c) - v^3(1) = 0$. Dividing by $v^2$ (since $v > c > 0$) gives $3v - 3c - v = 0$, so $2v = 3c$ and $v = 1.5c$. With $c = 4\\text{ km/h}$, the optimal still-water speed is $v = 1.5(4) = 6.0\\text{ km/h}$, and the resulting upstream ground speed is $v - c = 6.0 - 4.0 = 2.0\\text{ km/h}$.\nFor the rectangle inscribed under $y = 12 - x^2$ above the $x$-axis, symmetry puts the top corners at $(-x, y)$ and $(+x, y)$, so the full width is $2x$ and the height is $12 - x^2$. The area function is $A(x) = 2x(12 - x^2) = 24x - 2x^3$.\nDifferentiate and set to zero: $A'(x) = 24 - 6x^2 = 0$, so $x^2 = 4$ and $x = 2$ (confirming a maximum since $A''(2) = -12(2) = -24 < 0$). Substituting $x = 2$ gives width $2(2) = 4$, height $12 - 2^2 = 8$, and maximum area $A_{\\max} = 4 \\times 8 = 32$."
            },
            {
              "label": "Related Rates (Time-Rates Chain Rule)",
              "eq": "\\begin{aligned} \\frac{dQ}{dt} &= \\frac{dQ}{dx}\\cdot\\frac{dx}{dt} \\\\ V_{\\text{cone}} &= \\frac{1}{3}\\pi r^2 h \\end{aligned}",
              "vars": [
                [
                  "$dQ/dt$",
                  "rate at which a quantity (volume, area, shadow length, or distance) changes over time $t$"
                ],
                [
                  "$dx/dt$",
                  "known rate of change of the driving variable (positive when growing, **negative** when shrinking or falling)"
                ],
                [
                  "$r, h$",
                  "cone radius and height—always substitute a permanent geometric ratio BEFORE differentiating"
                ]
              ],
              "steps": [
                "Draw a quick sketch and write ONE geometric equation linking the variables that are changing.",
                "If a permanent geometric proportion holds throughout the motion (like $h = r/3$ or similar triangles), substitute it FIRST so only one variable remains.",
                "**Differentiate both sides with respect to time $t$** using the Chain Rule, and ONLY AFTER differentiating plug in the instantaneous snapshot values."
              ],
              "variations": [
                "**Moving shadow (lamppost height $H$, person height $h$):** By similar triangles $\\frac{H}{x + s} = \\frac{h}{s}$, which gives shadow length $s = \\frac{h}{H - h}x$; the tip of the shadow moves at $\\frac{d(x + s)}{dt} = \\frac{H}{H - h}\\frac{dx}{dt}$.",
                "**Sliding ladder of fixed length $L$:** From $x^2 + y^2 = L^2$, differentiating with respect to $t$ gives $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$, so $x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$ (watch the negative sign on the downward rate $\\frac{dy}{dt}$).",
                "**Expanding sphere or balloon:** Differentiating $V = \\frac{4}{3}\\pi r^3$ gives $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$ (notice that $\\frac{dV}{dr}$ equals the sphere's surface area $4\\pi r^2$)."
              ],
              "example": "Sand pours at $\\frac{dV}{dt} = 18\\pi\\text{ cm}^3/\\text{s}$ into a cone whose height is always $1/3$ of its radius ($r = 3h$). Substituting $r = 3h$ before differentiating turns volume into $V = \\frac{1}{3}\\pi(3h)^2 h = 3\\pi h^3$. Differentiating with respect to $t$ gives $\\frac{dV}{dt} = 9\\pi h^2 \\frac{dh}{dt}$. Now plugging in $h = 2\\text{ cm}$ yields $\\frac{dh}{dt} = \\frac{18\\pi}{9\\pi(4)} = 0.5\\text{ cm/s}$.",
              "trap": "NEVER plug the snapshot number (such as $h = 2\\text{ cm}$) into the volume formula BEFORE differentiating—freezing a changing variable turns its derivative into zero!",
              "problem": "Sand pours at $18\\pi\\text{ cm}^3/\\text{s}$ into a cone whose height is always $1/3$ of its radius ($r = 3h$). How fast is $h$ rising when $h = 2\\text{ cm}$?",
              "answer": "**$0.5\\text{ cm/s}$**",
              "walkthrough": "Start with the cone volume formula $V = \\frac{1}{3}\\pi r^2 h$. Because the pile's shape stays geometrically similar at every instant ($h = \\frac{1}{3}r$, meaning $r = 3h$), we substitute $r = 3h$ **before** differentiating so volume depends only on $h$:\n$V = \\frac{1}{3}\\pi(3h)^2 h = \\frac{1}{3}\\pi(9h^2)h = 3\\pi h^3$.\nNow differentiate both sides with respect to time $t$ using the Chain Rule: $\\frac{dV}{dt} = 3\\pi(3h^2)\\frac{dh}{dt} = 9\\pi h^2 \\frac{dh}{dt}$.\nOnly now do we plug in the instantaneous snapshot numbers $\\frac{dV}{dt} = 18\\pi\\text{ cm}^3/\\text{s}$ and $h = 2\\text{ cm}$: $18\\pi = 9\\pi(2^2)\\frac{dh}{dt} = 36\\pi\\frac{dh}{dt}$. Dividing both sides by $36\\pi$ gives $\\frac{dh}{dt} = \\frac{18\\pi}{36\\pi} = 0.5\\text{ cm/s}$."
            },
            {
              "label": "Position-Dependent Kinematics: a = dv/dt = v dv/ds",
              "eq": "\\begin{aligned} a &= \\frac{dv}{dt} = \\frac{dv}{ds}\\cdot\\frac{ds}{dt} = v\\,\\frac{dv}{ds} \\\\ \\int_{v_0}^{v} v\\,dv &= \\int_{s_0}^{s} a(s)\\,ds \\implies \\frac{1}{2}(v^2 - v_0^2) = \\int_{s_0}^{s} a(s)\\,ds \\end{aligned}",
              "vars": [
                [
                  "$a, v, s$",
                  "acceleration, velocity, and position along a straight-line path"
                ],
                [
                  "$v\\,dv/ds$",
                  "Chain-Rule rewrite of acceleration that eliminates time $t$ when $a$ is given as a function of position $s$ or velocity $v$"
                ],
                [
                  "$v_0, s_0$",
                  "starting velocity and starting position used as lower integration limits"
                ]
              ],
              "steps": [
                "Scan the given acceleration expression: if it depends on **time $t$**, integrate $a(t)\\,dt = dv$; if it depends on **position $s$** or **velocity $v$**, immediately swap $a = v\\,dv/ds$.",
                "Separate variables cleanly: put all $v$ terms on one side ($v\\,dv$ for $a(s)$, or $\\frac{v\\,dv}{a(v)}$ for $a(v)$) and $ds$ on the other side.",
                "Integrate both sides between matching endpoint pairs $(s_0, v_0)$ and $(s, v)$, then solve for $v$ (keeping the sign matching the direction of travel)."
              ],
              "variations": [
                "**Constant-acceleration check:** Plugging constant $a$ into $\\frac{1}{2}(v^2 - v_0^2) = a(s - s_0)$ multiplies out to the classic textbook formula $v^2 = v_0^2 + 2a\\Delta s$!",
                "**Finding stopping distance for drag $a(v) = -kv$:** Write $v\\,dv/ds = -kv$, cancel $v$ (for $v > 0$) to get $dv/ds = -k$, and integrate directly to $v = v_0 - ks$.",
                "**Everyday intuition (analogy, not a proof):** Imagine checking your car's speedometer against highway milepost markers instead of a stopwatch—$dv/ds$ asks how fast speed builds per meter traveled, and multiplying by your current speed $v$ converts 'per meter' back into 'per second'."
              ],
              "example": "A particle starts at $s_0 = 0$ with $v_0 = 2\\text{ m/s}$ and accelerates at $a(s) = 6s + 2\\text{ m/s}^2$. Writing $v\\,dv = (6s + 2)\\,ds$ and integrating from $(0, 2)$ to $(2, v)$ gives $\\frac{1}{2}(v^2 - 4) = 3(2)^2 + 2(2) = 16$, so $v^2 = 36$ and $v = 6\\text{ m/s}$.",
              "trap": "Never integrate $a(s)$ with respect to time $t$ (or pretend $a$ is constant to plug into $v^2 = v_0^2 + 2as$)! When $a$ varies with position $s$, you MUST integrate **$v\\,dv = a(s)\\,ds$** so the factor of $\\frac{1}{2}v^2$ appears on the left.",
              "problem": "A particle starts at position $s = 0$ with velocity $v_0 = 2\\text{ m/s}$ and moves forward under position-dependent acceleration $a(s) = 6s + 2\\text{ m/s}^2$. Find its velocity $v$ at $s = 2\\text{ m}$.",
              "answer": "**$v = 6\\text{ m/s}$**",
              "walkthrough": "Notice that acceleration is given as a function of **position $s$**, not time $t$. Therefore we apply the Chain-Rule identity $a = \\frac{dv}{dt} = \\frac{dv}{ds}\\cdot\\frac{ds}{dt} = v\\frac{dv}{ds}$, which removes time completely.\nStep 1 (Separate variables): Substitute $a(s) = 6s + 2$ to get $v\\frac{dv}{ds} = 6s + 2$, then multiply both sides by $ds$: $v\\,dv = (6s + 2)\\,ds$.\nStep 2 (Integrate matching limits): Integrate the left side from $v_0 = 2$ to $v$, and the right side from $s_0 = 0$ to $s = 2$:\n$\\left[\\frac{v^2}{2}\\right]_{2}^{v} = \\left[3s^2 + 2s\\right]_{0}^{2}$.\nStep 3 (Evaluate and solve): Left side gives $\\frac{v^2 - 4}{2}$. Right side gives $3(2^2) + 2(2) - 0 = 12 + 4 = 16$. Multiply both sides by $2$: $v^2 - 4 = 32 \\implies v^2 = 36$. Because the particle moves forward ($v > 0$), take the positive root: **$v = 6\\text{ m/s}$**."
            }
          ]
        }
      ]
    },
    {
      "id": "calc-int-tech",
      "heading": "3. Integration Techniques & Wallis's Formula",
      "lead": "Integration reverses differentiation. Choosing the right technique in the first 10 seconds—basic rules, substitution, integration by parts, trigonometric substitution, partial fractions, or Wallis's shortcut—saves minutes on every exam item.",
      "blocks": [
        {
          "type": "concept",
          "title": "Basic Integrals, u-Substitution & Integration by Parts",
          "body": "Always check **basic antiderivatives** and **$u$-substitution** before pulling out heavier tools. When you see a product of two different function families (such as $x e^x$ or $x \\ln x$), move straight to **Integration by Parts (IBP)** using the **LIATE** priority list (Logarithmic, Inverse trigonometric, Algebraic, Trigonometric, Exponential).",
          "formulas": [
            {
              "label": "Fundamental Theorem of Calculus & Core Antiderivatives",
              "eq": "\\begin{aligned} \\int_a^b f(x)\\,dx &= F(b) - F(a) \\\\ \\int u^n\\,du &= \\frac{u^{n+1}}{n+1} + C \\;\\; (n \\ne -1) \\\\ \\int \\frac{du}{u} &= \\ln|u| + C \\end{aligned}",
              "vars": [
                [
                  "$F(x)$",
                  "any antiderivative of $f(x)$, meaning $F'(x) = f(x)$"
                ],
                [
                  "$a, b$",
                  "lower and upper bounds of a definite integral (the $+C$ cancels out when computing $F(b) - F(a)$)"
                ],
                [
                  "$C$",
                  "arbitrary constant of integration (always required on indefinite integrals)"
                ]
              ],
              "steps": [
                "Rewrite roots and denominator powers as fractional or negative exponents first (for example, $1/x^2 = x^{-2}$ and $\\sqrt{x} = x^{1/2}$).",
                "Integrate term by term using the Power Rule, remembering that $n = -1$ ($1/u$) is the special case that integrates to $\\ln|u|$.",
                "For a definite integral, evaluate the antiderivative at the **upper** limit $b$ and subtract its value at the **lower** limit $a$."
              ],
              "variations": [
                "**Exponential and logarithmic standards:** $\\int e^u\\,du = e^u + C$, $\\int a^u\\,du = \\frac{a^u}{\\ln a} + C$, and $\\int \\ln u\\,du = u\\ln u - u + C$.",
                "**Trigonometric standards:** $\\int \\sin u\\,du = -\\cos u + C$, $\\int \\cos u\\,du = \\sin u + C$, $\\int \\tan u\\,du = \\ln|\\sec u| + C$, and $\\int \\sec u\\,du = \\ln|\\sec u + \\tan u| + C$.",
                "**Reversing limits:** Swapping upper and lower bounds flips the sign: $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$."
              ],
              "example": "To evaluate $\\int_1^3 \\left(3x^2 + \\frac{2}{x}\\right)dx$, find the antiderivative $F(x) = x^3 + 2\\ln|x|$. Evaluating $F(3) - F(1)$ gives $(3^3 + 2\\ln 3) - (1^3 + 2\\ln 1) = (27 + 2\\ln 3) - (1 + 0) = 26 + 2\\ln 3 \\approx 28.197$.",
              "trap": "Watch the signs of sine and cosine integrals: $\\int \\sin x\\,dx = -\\cos x + C$ (MINUS) and $\\int \\cos x\\,dx = +\\sin x + C$ (PLUS)—the exact opposite signs from differentiation!",
              "problem": "Evaluate $\\int_1^3 \\left(3x^2 + \\frac{2}{x}\\right)dx$.",
              "answer": "**$26 + 2\\ln 3 \\approx 28.197$**",
              "walkthrough": "Because the integrand is continuous everywhere on $[1, 3]$ (notice $x = 0$ is outside the interval), we can integrate term by term and apply the Fundamental Theorem of Calculus (FTC).\nFind the antiderivative of each term separately: by the Power Rule, $\\int 3x^2\\,dx = 3\\left(\\frac{x^3}{3}\\right) = x^3$; by the logarithmic rule, $\\int \\frac{2}{x}\\,dx = 2\\ln|x|$. Thus $F(x) = x^3 + 2\\ln|x|$.\nNow evaluate $F(3) - F(1)$: at the upper limit, $F(3) = 3^3 + 2\\ln 3 = 27 + 2\\ln 3$; at the lower limit, $F(1) = 1^3 + 2\\ln 1 = 1 + 0 = 1$. Subtracting gives $(27 + 2\\ln 3) - 1 = 26 + 2\\ln 3 \\approx 26 + 2(1.0986) \\approx 28.197$."
            },
            {
              "label": "u-Substitution & Inverse-Trig Integrals",
              "eq": "\\begin{aligned} \\int \\frac{du}{\\sqrt{a^2 - u^2}} &= \\arcsin\\frac{u}{a} + C \\\\ \\int \\frac{du}{a^2 + u^2} &= \\frac{1}{a}\\arctan\\frac{u}{a} + C \\end{aligned}",
              "vars": [
                [
                  "$u$",
                  "chosen inner expression whose derivative $du$ already appears (up to a constant factor) inside the integral"
                ],
                [
                  "$a$",
                  "positive constant found by taking the square root of the constant term $a^2$"
                ]
              ],
              "steps": [
                "Choose $u$ as the inner expression (inside a root, power, exponent, or denominator) and compute $du = u'(x)\\,dx$.",
                "Adjust for any missing constant multiplier (for example, if $du = 2e^x\\,dx$, multiply outside the integral by $1/2$).",
                "For definite integrals, either transform the limits $x = a, b$ directly into $u$-limits right away, OR substitute $x$ back before plugging in the original $x$-limits."
              ],
              "variations": [
                "**Inverse secant pattern:** $\\int \\frac{du}{u\\sqrt{u^2 - a^2}} = \\frac{1}{a}\\operatorname{arcsec}\\frac{|u|}{a} + C$.",
                "**Classic exponential-to-arcsin pattern:** In $\\int \\frac{e^x\\,dx}{\\sqrt{1 - 4e^{2x}}}$, let $u = 2e^x$ so $du = 2e^x\\,dx$ and $u^2 = 4e^{2x}$; pulling out $1/2$ yields $\\frac{1}{2}\\arcsin(2e^x) + C$.",
                "**Completing the square first:** Rewrite $x^2 + 4x + 13$ as $(x + 2)^2 + 3^2$ so it matches $\\frac{du}{u^2 + a^2}$ with $u = x + 2$ and $a = 3$."
              ],
              "example": "To evaluate $\\int_0^2 \\frac{dx}{4 + x^2}$, match $a^2 = 4$ ($a = 2$) and $u = x$ ($du = dx$). The inverse-tangent formula gives $\\left[\\frac{1}{2}\\arctan\\frac{x}{2}\\right]_0^2 = \\frac{1}{2}(\\arctan 1 - \\arctan 0) = \\frac{1}{2}\\left(\\frac{\\pi}{4} - 0\\right) = \\frac{\\pi}{8} \\approx 0.3927$.",
              "trap": "Keep the leading constant straight: $\\int \\frac{du}{\\sqrt{a^2 - u^2}} = \\arcsin(u/a)$ has **NO** $\\frac{1}{a}$ out front, whereas $\\int \\frac{du}{a^2 + u^2} = \\frac{1}{a}\\arctan(u/a)$ DOES require **$\\frac{1}{a}$** out front!",
              "problem": "Evaluate $\\int_0^2 \\frac{dx}{4 + x^2}$ and state the missing-factor trap between $\\arcsin(u/a)$ and $\\arctan(u/a)$.",
              "answer": "**$\\pi/8 \\approx 0.3927$**; $\\arctan(u/a)$ requires **$1/a$** in front, while $\\arcsin(u/a)$ has **no** $1/a$.",
              "walkthrough": "Recognize that $\\frac{1}{4 + x^2}$ has the exact form $\\frac{1}{a^2 + u^2}$ with constant $a^2 = 4$ (so $a = 2$) and variable $u = x$ (so $du = dx$).\nApplying the inverse-tangent integral rule $\\int \\frac{du}{a^2 + u^2} = \\frac{1}{a}\\arctan\\frac{u}{a} + C$ gives the antiderivative $\\frac{1}{2}\\arctan\\!\\left(\\frac{x}{2}\\right)$.\nEvaluate from $x = 0$ to $x = 2$: at the upper limit, $\\frac{1}{2}\\arctan\\!\\left(\\frac{2}{2}\\right) = \\frac{1}{2}\\arctan(1) = \\frac{1}{2}\\left(\\frac{\\pi}{4}\\right) = \\frac{\\pi}{8}$; at the lower limit, $\\frac{1}{2}\\arctan(0) = 0$. Subtracting gives $\\frac{\\pi}{8} \\approx 0.3927$.\nRemember the key distinction between the two formulas: $\\arctan(u/a)$ always carries $\\frac{1}{a}$ in front, whereas $\\arcsin(u/a)$ has NO $\\frac{1}{a}$ factor in front."
            },
            {
              "label": "Integration by Parts (LIATE Priority Rule)",
              "eq": "\\int u\\,dv = u v - \\int v\\,du",
              "vars": [
                [
                  "$u$",
                  "factor you **differentiate**—choose whichever appears first in **LIATE**: Logarithmic, Inverse trigonometric, Algebraic, Trigonometric, Exponential"
                ],
                [
                  "$dv$",
                  "remaining factor you **integrate** (including $dx$), chosen so $v = \\int dv$ is simple"
                ]
              ],
              "steps": [
                "Use the **LIATE** order (Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential) to assign $u$ to the higher-priority factor and $dv$ to everything else.",
                "Differentiate $u$ to obtain $du$, and integrate $dv$ to obtain $v$.",
                "Substitute into $uv - \\int v\\,du$, repeating (or using the tabular differentiate-and-integrate shortcut) if a polynomial power still remains."
              ],
              "variations": [
                "**Tabular differentiate-and-integrate (DI) shortcut:** When $u = x^n$ and $dv = e^{ax}$ or $\\sin(ax)$, differentiate the $u$-column down to $0$, integrate the $dv$-column beside it, and multiply diagonally with alternating $+, -, +, -$ signs.",
                "**Cyclic (boomerang) integration by parts:** For $\\int e^{ax}\\sin(bx)\\,dx$, apply Integration by Parts twice with the same LIATE choice until the original integral $I$ reappears on the right side, then move it to the left and solve algebraically for $I$.",
                "**Hidden $dv = 1\\,dx$:** For solo functions like $\\int \\ln x\\,dx$ or $\\int \\arctan x\\,dx$, choose $u = \\ln x$ (or $\\arctan x$) and $dv = 1\\,dx$."
              ],
              "example": "For $\\int_0^1 x e^x\\,dx$, Algebraic ($x$) outranks Exponential ($e^x$) in LIATE, so set $u = x$ ($du = dx$) and $dv = e^x\\,dx$ ($v = e^x$). Then $\\int_0^1 x e^x\\,dx = [x e^x]_0^1 - \\int_0^1 e^x\\,dx = [x e^x - e^x]_0^1 = (e - e) - (0 - 1) = 1.0$.",
              "trap": "Never drop the minus sign in $uv - \\int v\\,du$, and on a definite integral remember to evaluate BOTH the boundary term $[uv]_a^b$ AND the remaining integral $\\int_a^b v\\,du$ across the limits $[a, b]$.",
              "problem": "Evaluate $\\int_0^1 x e^x\\,dx$ using LIATE to choose $u$ and $dv$.",
              "answer": "**$1.0$**",
              "walkthrough": "The integrand $x e^x$ is a product of an Algebraic term ($x$) and an Exponential term ($e^x$), so ordinary $u$-substitution does not cancel $x$. That signals **Integration by Parts (IBP)**.\nFollowing the **LIATE** priority list (Logarithmic, Inverse trigonometric, Algebraic, Trigonometric, Exponential), Algebraic comes before Exponential. Set $u = x$ and $dv = e^x\\,dx$. Differentiating gives $du = dx$, and integrating gives $v = e^x$.\nApply $\\int_0^1 u\\,dv = [uv]_0^1 - \\int_0^1 v\\,du$: this yields $[x e^x]_0^1 - \\int_0^1 e^x\\,dx = [x e^x - e^x]_0^1$.\nEvaluate at the upper limit $x = 1$: $(1)e^1 - e^1 = e - e = 0$. Evaluate at the lower limit $x = 0$: $(0)e^0 - e^0 = 0 - 1 = -1$. Subtracting lower from upper gives $0 - (-1) = 1.0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Trigonometric Substitution, Partial Fractions & Wallis's Formula",
          "body": "Three specialized tools clear the hardest board-exam integrals: **Trigonometric Substitution** removes $\\sqrt{a^2 \\pm u^2}$ radicals, **Partial Fractions** splits rational fractions into simple logarithms, and **Wallis's Formula** evaluates $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ in seconds.",
          "formulas": [
            {
              "label": "Trigonometric Substitution",
              "eq": "\\begin{aligned} \\sqrt{a^2 - u^2} &\\to u = a\\sin\\theta \\quad (du = a\\cos\\theta\\,d\\theta) \\\\ \\sqrt{a^2 + u^2} &\\to u = a\\tan\\theta, \\quad \\sqrt{u^2 - a^2} \\to u = a\\sec\\theta \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "positive constant inside the radical (the square root of $a^2$)"
                ],
                [
                  "$\\theta$",
                  "auxiliary right-triangle angle that turns the radical cleanly into $a\\cos\\theta$, $a\\sec\\theta$, or $a\\tan\\theta$"
                ]
              ],
              "steps": [
                "Match the radical structure to its Pythagorean identity: $\\sqrt{a^2 - u^2} \\to u = a\\sin\\theta$, $\\sqrt{a^2 + u^2} \\to u = a\\tan\\theta$, and $\\sqrt{u^2 - a^2} \\to u = a\\sec\\theta$.",
                "Substitute BOTH the radical AND the differential **$du$** (forgetting $du$ is the #1 mistake).",
                "Integrate in $\\theta$; for definite integrals, convert the $x$-limits into $\\theta$-limits so you never have to convert back to $x$. For indefinite integrals, draw a labeled right triangle to return to $u$."
              ],
              "variations": [
                "**Quarter-circle geometry shortcut:** $\\int_0^a \\sqrt{a^2 - x^2}\\,dx$ represents the exact area of a first-quadrant quarter-circle of radius $a$, so it immediately equals $\\frac{\\pi a^2}{4}$ with zero integration!",
                "**Pythagorean identities behind the scenes:** $1 - \\sin^2\\theta = \\cos^2\\theta$, $1 + \\tan^2\\theta = \\sec^2\\theta$, and $\\sec^2\\theta - 1 = \\tan^2\\theta$."
              ],
              "example": "To evaluate $\\int_0^3 \\sqrt{9 - x^2}\\,dx$, match $a = 3$ and set $x = 3\\sin\\theta$, giving $dx = 3\\cos\\theta\\,d\\theta$ and $\\sqrt{9 - x^2} = 3\\cos\\theta$. As $x$ runs from $0$ to $3$, $\\theta$ runs from $0$ to $\\pi/2$. The integral becomes $\\int_0^{\\pi/2} 9\\cos^2\\theta\\,d\\theta = 9\\left(\\frac{\\pi}{4}\\right) = \\frac{9\\pi}{4} \\approx 7.069$—matching the quarter-circle area $\\frac{1}{4}\\pi(3^2)$.",
              "trap": "Forgetting to substitute $dx = a\\cos\\theta\\,d\\theta$ alongside the square root—or forgetting to update the definite integration limits from $x$ to $\\theta$—completely ruins the result.",
              "problem": "Choose the trigonometric substitution for $\\int_0^3 \\sqrt{9 - x^2}\\,dx$ and find its exact value.",
              "answer": "Use **$x = 3\\sin\\theta$**; exact value **$9\\pi/4 \\approx 7.069$** (quarter-circle of radius $3$).",
              "walkthrough": "The radical $\\sqrt{9 - x^2}$ has the pattern $\\sqrt{a^2 - x^2}$ with $a = 3$, so choose the sine substitution $x = 3\\sin\\theta$. Differentiating gives the required differential $dx = 3\\cos\\theta\\,d\\theta$, and the radical simplifies to $\\sqrt{9 - 9\\sin^2\\theta} = 3\\sqrt{\\cos^2\\theta} = 3\\cos\\theta$ on $[0, \\pi/2]$.\nConvert the $x$-limits into $\\theta$-limits: when $x = 0$, $3\\sin\\theta = 0$ gives $\\theta = 0$; when $x = 3$, $3\\sin\\theta = 3$ gives $\\sin\\theta = 1$, so $\\theta = \\frac{\\pi}{2}$.\nSubstitute every piece into the integral: $\\int_0^{\\pi/2} (3\\cos\\theta)(3\\cos\\theta\\,d\\theta) = 9\\int_0^{\\pi/2} \\cos^2\\theta\\,d\\theta$. Using the half-angle identity $\\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2}$ (or Wallis's Formula) gives $9\\left[\\frac{\\theta}{2} + \\frac{\\sin 2\\theta}{4}\\right]_0^{\\pi/2} = 9\\left(\\frac{\\pi}{4} - 0\\right) = \\frac{9\\pi}{4} \\approx 7.069$."
            },
            {
              "label": "Partial Fractions Decomposition",
              "eq": "\\frac{P(x)}{(x - r_1)(x - r_2)} = \\frac{A}{x - r_1} + \\frac{B}{x - r_2}",
              "vars": [
                [
                  "$P(x)$",
                  "numerator polynomial whose degree MUST be strictly LESS than the denominator's degree before decomposing"
                ],
                [
                  "$A, B$",
                  "unknown constants solved fastest with the **Heaviside cover-up method** (plugging in $x = r_1$ and $x = r_2$)"
                ]
              ],
              "steps": [
                "Compare polynomial degrees first: if the numerator degree is greater than or equal to the denominator degree, perform **polynomial long division** before anything else.",
                "Factor the denominator completely and write one partial fraction template for each factor.",
                "Solve for the constants $A, B, \\dots$ by substituting the roots (cover-up method) or matching coefficients, then integrate each piece into $\\ln$ or $\\arctan$."
              ],
              "variations": [
                "**Repeated linear factor $(x - r)^2$:** Include every power up to the multiplicity: $\\frac{A}{x - r} + \\frac{B}{(x - r)^2}$.",
                "**Irreducible quadratic factor $(x^2 + k)$:** Use a linear numerator $\\frac{Ax + B}{x^2 + k}$, which splits into a $\\ln$ term and an $\\arctan$ term.",
                "**Log-quotient shortcut:** $\\int \\frac{du}{u^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{u - a}{u + a}\\right| + C$."
              ],
              "example": "For $\\int_2^3 \\frac{2\\,dx}{x^2 - 1}$, factor $x^2 - 1 = (x - 1)(x + 1)$ and write $\\frac{2}{(x - 1)(x + 1)} = \\frac{A}{x - 1} + \\frac{B}{x + 1}$. Cover-up gives $A = 2/(1 + 1) = 1$ and $B = 2/(-1 - 1) = -1$. Integrating gives $\\left[\\ln\\left|\\frac{x - 1}{x + 1}\\right|\\right]_2^3 = \\ln\\frac{2}{4} - \\ln\\frac{1}{3} = \\ln\\frac{1/2}{1/3} = \\ln\\frac{3}{2} \\approx 0.4055$.",
              "trap": "Whenever the numerator's degree is greater than or equal to the denominator's degree (an improper rational function like $\\frac{x^2}{x^2 - 1}$), skipping polynomial long division produces an impossible system and a wrong answer.",
              "problem": "Evaluate $\\int_2^3 \\frac{2\\,dx}{x^2 - 1}$, and state what step is mandatory first if integrating $\\frac{x^2}{x^2 - 1}$.",
              "answer": "**$\\ln(3/2) \\approx 0.4055$**; for $\\frac{x^2}{x^2 - 1}$ (top degree $\\ge$ bottom degree), you MUST do **polynomial long division first**.",
              "walkthrough": "First check the degrees of $\\frac{2}{x^2 - 1}$: numerator degree is $0$ and denominator degree is $2$ ($0 < 2$), so it is a proper rational fraction ready for partial fractions. Factor the denominator as $(x - 1)(x + 1)$ and set up $\\frac{2}{(x - 1)(x + 1)} = \\frac{A}{x - 1} + \\frac{B}{x + 1}$.\nClear denominators to get $2 = A(x + 1) + B(x - 1)$. Plugging in $x = 1$ gives $2 = 2A$, so $A = 1$. Plugging in $x = -1$ gives $2 = -2B$, so $B = -1$.\nNow integrate each simple fraction on $[2, 3]$: $\\int_2^3 \\left(\\frac{1}{x - 1} - \\frac{1}{x + 1}\\right)dx = \\left[\\ln|x - 1| - \\ln|x + 1|\\right]_2^3 = \\left[\\ln\\left|\\frac{x - 1}{x + 1}\\right|\\right]_2^3$. Substituting the limits gives $\\ln\\!\\left(\\frac{2}{4}\\right) - \\ln\\!\\left(\\frac{1}{3}\\right) = \\ln\\!\\left(\\frac{1/2}{1/3}\\right) = \\ln\\!\\left(\\frac{3}{2}\\right) \\approx 0.4055$.\nFor $\\frac{x^2}{x^2 - 1}$, the numerator and denominator both have degree $2$, so it is improper—you MUST run **polynomial long division first** ($\\frac{x^2}{x^2 - 1} = 1 + \\frac{1}{x^2 - 1}$) before applying partial fractions."
            },
            {
              "label": "Wallis's Formula (Exact Integral on [0, π/2])",
              "eq": "\\begin{aligned} \\int_0^{\\pi/2} &\\sin^m x \\cos^n x\\,dx \\\\ &= \\frac{[(m-1)(m-3)\\cdots][(n-1)(n-3)\\cdots]}{(m+n)(m+n-2)\\cdots}\\cdot\\alpha \\end{aligned}",
              "vars": [
                [
                  "$m, n$",
                  "non-negative integer exponents on $\\sin x$ and $\\cos x$ (step each chain down by $2$ until hitting $1$ or $2$)"
                ],
                [
                  "$\\alpha$",
                  "end multiplier equal to **$\\pi/2$** ONLY when **BOTH $m$ and $n$ are even** (remember $0$ is even!); otherwise **$\\alpha = 1$**"
                ]
              ],
              "steps": [
                "Verify that the integration limits are exactly **$0$ to $\\pi/2$** (if the bounds are $[0, \\pi]$ or $[0, 2\\pi]$, use symmetry first; if the angle is $kx$, substitute $u = kx$).",
                "Form the numerator by stepping $(m - 1)$ down by $2$ until $1$ or $2$, and doing the same for $(n - 1)$ (use $1$ whenever an exponent is $0$ or $1$).",
                "Form the denominator by stepping $(m + n)$ down by $2$ until $1$ or $2$, then multiply by $\\alpha = \\pi/2$ if both $m$ and $n$ are even, or $\\alpha = 1$ if at least one exponent is odd."
              ],
              "variations": [
                "**Single trigonometric power ($n = 0$):** Because $0$ is even, $\\int_0^{\\pi/2} \\sin^m x\\,dx$ uses $\\frac{(m - 1)(m - 3)\\cdots}{m(m - 2)\\cdots} \\cdot \\alpha$ with $\\alpha = \\pi/2$ when $m$ is even and $\\alpha = 1$ when $m$ is odd.",
                "**Interval $[0, \\pi]$:** $\\sin^m x$ is symmetric and positive on $[0, \\pi]$, so double the $[0, \\pi/2]$ answer; for $\\cos^n x$ with an **odd** power $n$, the positive and negative halves cancel cleanly to **$0$**.",
                "**Scaled angle $\\theta = kx$:** For $\\int_0^{\\pi/4} \\sin^m(2x)\\,dx$, let $u = 2x$ ($dx = du/2$) so the bounds become $[0, \\pi/2]$ with an outer factor of $1/2$."
              ],
              "example": "When both powers are even ($m = 4, n = 2$, so $\\alpha = \\pi/2$): $\\int_0^{\\pi/2} \\sin^4 x\\cos^2 x\\,dx = \\frac{(3 \\cdot 1)(1)}{6 \\cdot 4 \\cdot 2} \\cdot \\frac{\\pi}{2} = \\frac{3}{48} \\cdot \\frac{\\pi}{2} = \\frac{\\pi}{32} \\approx 0.0982$. When one power is odd ($m = 3, n = 2$, so $\\alpha = 1$): $\\int_0^{\\pi/2} \\sin^3 x\\cos^2 x\\,dx = \\frac{(2)(1)}{5 \\cdot 3 \\cdot 1} \\cdot 1 = \\frac{2}{15} \\approx 0.1333$.",
              "trap": "The #1 Wallis mistake is multiplying by $\\pi/2$ when one of the powers is **odd** (only even-even pairs receive $\\pi/2$), OR forgetting that an exponent of $0$ counts as an **even** integer.",
              "problem": "Use Wallis's Formula to evaluate both $\\int_0^{\\pi/2}\\sin^4 x\\cos^2 x\\,dx$ and $\\int_0^{\\pi/2}\\sin^3 x\\cos^2 x\\,dx$.",
              "answer": "**$\\pi/32 \\approx 0.0982$** (both even, so $\\alpha = \\pi/2$) and **$2/15 \\approx 0.1333$** (one odd, so $\\alpha = 1$).",
              "walkthrough": "Both integrals sit on the exact Wallis interval $[0, \\pi/2]$ with non-negative integer powers, so we apply Wallis's Formula directly.\nFor $\\int_0^{\\pi/2} \\sin^4 x\\cos^2 x\\,dx$, we have $m = 4$ and $n = 2$, so $m + n = 6$. Because BOTH $4$ and $2$ are even, the end factor is $\\alpha = \\frac{\\pi}{2}$. Build the descending-by-$2$ products: numerator for $m$ is $3 \\times 1$, numerator for $n$ is $1$, and denominator for $m + n = 6$ is $6 \\times 4 \\times 2 = 48$. Multiplying gives $\\frac{(3 \\times 1)(1)}{48} \\cdot \\frac{\\pi}{2} = \\frac{3\\pi}{96} = \\frac{\\pi}{32} \\approx 0.0982$.\nFor $\\int_0^{\\pi/2} \\sin^3 x\\cos^2 x\\,dx$, we have $m = 3$ and $n = 2$, so $m + n = 5$. Because $m = 3$ is odd, the end factor is $\\alpha = 1$. The numerator is $(2)(1) = 2$ and the denominator is $5 \\times 3 \\times 1 = 15$, giving $\\frac{2}{15} \\cdot 1 = \\frac{2}{15} \\approx 0.1333$."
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
              "Inner function $u$ with its derivative $u'\\,dx$ nearby",
              "**$u$-Substitution**",
              "Forgetting to convert definite limits to $u$-values (or forgetting to substitute $x$ back)."
            ],
            [
              "Product of mismatched families ($x e^x$, $x\\ln x$, $e^x\\sin x$)",
              "**Integration by Parts** (LIATE priority for $u$)",
              "Choosing $u = e^x$ instead of $x$ makes the integral harder; dropping the minus sign in $uv - \\int v\\,du$."
            ],
            [
              "Radicals $\\sqrt{a^2 - u^2}$, $\\sqrt{a^2 + u^2}$, $\\sqrt{u^2 - a^2}$",
              "**Trigonometric Substitution** ($\\sin, \\tan, \\sec$)",
              "Forgetting to replace $du$ (such as $a\\cos\\theta\\,d\\theta$) alongside the square root."
            ],
            [
              "Rational function $P(x)/Q(x)$ with factorable $Q(x)$",
              "**Partial Fractions**",
              "Fails whenever numerator degree $\\ge$ denominator degree—you MUST run **polynomial long division first**."
            ],
            [
              "$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$",
              "**Wallis's Formula**",
              "Multiplying by $\\pi/2$ when either $m$ or $n$ is odd, or applying Wallis when limits are NOT $[0, \\pi/2]$."
            ]
          ],
          "problem": "Select the best integration technique for (a) $\\int \\frac{x^3 + 1}{x^2 - 4}\\,dx$, (b) $\\int x^2 \\ln x\\,dx$, and (c) $\\int \\frac{dx}{\\sqrt{25 - x^2}}$, and flag the first step required for (a).",
          "answer": "(a) **Long division first**, then **Partial Fractions**; (b) **Integration by Parts** ($u = \\ln x$); (c) **Inverse Sine** ($\\arcsin(x/5)$) or Trigonometric Substitution ($x = 5\\sin\\theta$).",
          "walkthrough": "Match each integrand by its algebraic structure before doing any computation.\nIn (a), $\\frac{x^3 + 1}{x^2 - 4}$ is a rational function whose numerator degree ($3$) is greater than its denominator degree ($2$). Partial fractions cannot start until **polynomial long division** splits off the quotient $x$ plus the proper remainder $\\frac{4x + 1}{x^2 - 4}$, which then decomposes cleanly over $(x - 2)(x + 2)$.\nIn (b), $x^2 \\ln x$ multiplies an Algebraic power by a Logarithm. Because Logarithmic outranks Algebraic in LIATE, use **Integration by Parts** with $u = \\ln x$ and $dv = x^2\\,dx$.\nIn (c), $\\frac{1}{\\sqrt{25 - x^2}}$ directly matches the standard inverse-sine pattern $\\int \\frac{du}{\\sqrt{a^2 - u^2}} = \\arcsin(u/a) + C$ with $a = 5$ and $u = x$, giving $\\arcsin(x/5) + C$ immediately (or via $x = 5\\sin\\theta$)."
        }
      ]
    },
    {
      "id": "calc-int-apps",
      "heading": "4. Areas, Volumes of Revolution & Pappus's Theorems",
      "lead": "Slicing a 2D region into thin rectangles and spinning it around an axis builds 3D volumes—or you can skip integration altogether using Pappus's two centroid theorems.",
      "blocks": [
        {
          "type": "concept",
          "title": "Area Between Curves, Disk/Washer & Cylindrical Shells",
          "body": "Pick the rectangular strip direction (vertical $dx$ or horizontal $dy$) that keeps one clean top/bottom or right/left boundary across the entire region. When revolving that strip around an axis, use one simple geometry rule: a strip **perpendicular** to the axis sweeps out a **Disk or Washer**, while a strip **parallel** to the axis sweeps out a **Cylindrical Shell**.",
          "diagram": {
            "id": "calc-riemann-revolution",
            "caption": "Left: summing thin vertical Riemann rectangles $f(x)\\,\\Delta x$ gives the area $\\int_a^b f(x)\\,dx$; right: revolving $y = f(x)$ around the $x$-axis sweeps out circular disk slices of volume $\\pi[f(x)]^2\\,dx$."
          },
          "formulas": [
            {
              "label": "Area Between Two Curves",
              "eq": "\\begin{aligned} A &= \\int_a^b \\left(y_{\\text{top}} - y_{\\text{bot}}\\right)dx \\\\ &= \\int_c^d \\left(x_{\\text{right}} - x_{\\text{left}}\\right)dy \\end{aligned}",
              "vars": [
                [
                  "$y_{\\text{top}}, y_{\\text{bot}}$",
                  "upper and lower curve heights when using vertical strips ($dx$)"
                ],
                [
                  "$x_{\\text{right}}, x_{\\text{left}}$",
                  "rightmost and leftmost curve edges when using horizontal strips ($dy$)"
                ],
                [
                  "$a, b$ (or $c, d$)",
                  "intersection coordinates found by setting the two curve equations equal"
                ]
              ],
              "steps": [
                "Set the two curve equations equal and solve for their intersection points to establish the exact integration limits.",
                "Test one interior point between the intersections to confirm which curve sits strictly on top (or on the right).",
                "Integrate `(top minus bottom) dx` or `(right minus left) dy`; a properly oriented area integral always comes out positive."
              ],
              "variations": [
                "**Archimedes's parabola-line shortcut:** The area enclosed between any parabola $y = ax^2 + bx + c$ and a straight line intersecting it at $x_1$ and $x_2$ always equals $\\frac{|a|}{6}(x_2 - x_1)^3$.",
                "**Power-curve spandrel $y = kx^n$ on $[0, b]$ (height $h$):** The area beneath the curve is $\\frac{bh}{n + 1}$ (for example, under a parabola $n = 2$, the area is $\\frac{1}{3}bh$)."
              ],
              "example": "To find the area enclosed between $y = 4x - x^2$ and $y = x$, set $4x - x^2 = x$, giving $3x - x^2 = x(3 - x) = 0$, so the curves meet at $x = 0$ and $x = 3$. Testing $x = 1$ shows $4(1) - 1 = 3 > 1$, so the parabola is on top. Integrating $\\int_0^3 (3x - x^2)\\,dx = \\left[\\frac{3}{2}x^2 - \\frac{1}{3}x^3\\right]_0^3 = 13.5 - 9 = 4.5$ square units.",
              "trap": "If two curves trade places and cross each other in the middle of $[a, b]$, split the integral at every crossing point—otherwise the positive and negative signed regions cancel each other out!",
              "problem": "Find the area enclosed between $y = 4x - x^2$ and $y = x$.",
              "answer": "**$4.5$ square units**",
              "walkthrough": "First find where the two curves intersect by setting their $y$-values equal: $4x - x^2 = x$. Move all terms to one side to get $3x - x^2 = 0$, and factor as $x(3 - x) = 0$, which gives the limits $x = 0$ and $x = 3$.\nNext verify which curve lies on top inside $(0, 3)$ by testing $x = 1$: the parabola gives $y = 4(1) - 1^2 = 3$, whereas the line gives $y = 1$. Since $3 > 1$, the vertical strip height is $y_{\\text{top}} - y_{\\text{bot}} = (4x - x^2) - x = 3x - x^2$.\nIntegrate from $0$ to $3$: $A = \\int_0^3 (3x - x^2)\\,dx = \\left[\\frac{3}{2}x^2 - \\frac{1}{3}x^3\\right]_0^3$. Plugging in $x = 3$ gives $\\frac{3}{2}(9) - \\frac{27}{3} = 13.5 - 9 = 4.5$ (and $x = 0$ gives $0$), so the enclosed area is $4.5$ square units."
            },
            {
              "label": "Volume of Revolution: Disk & Washer (Ring) Methods",
              "eq": "V = \\pi \\int_a^b \\left([R(x)]^2 - [r(x)]^2\\right)dx",
              "vars": [
                [
                  "$R(x)$",
                  "outer radius: perpendicular distance from the **axis of rotation** to the farthest edge of the strip"
                ],
                [
                  "$r(x)$",
                  "inner radius: perpendicular distance from the axis to the nearest edge (equals $0$ for a solid Disk with no central hole)"
                ],
                [
                  "$dx$",
                  "thickness of a strip drawn **perpendicular** to the axis of rotation"
                ]
              ],
              "steps": [
                "Draw a rectangular strip **perpendicular** to the rotation axis (use vertical strips $dx$ for horizontal axes such as the $x$-axis or $y = k$).",
                "Measure outer radius $R$ and inner radius $r$ straight from the **axis of rotation** (around a shifted line $y = k$, the radius is $|y - k|$).",
                "Square each radius separately ($R^2 - r^2$), integrate across the interval, and multiply by $\\pi$."
              ],
              "variations": [
                "**Vertical rotation axis ($y$-axis or $x = c$):** Draw horizontal strips ($dy$) and measure outer radius $R(y)$ and inner radius $r(y)$ horizontally from $x = c$.",
                "**Solid Disk ($r = 0$):** When the region sits flush against the rotation axis with no gap, the washer formula reduces to $V = \\pi \\int_a^b [R(x)]^2\\,dx$."
              ],
              "example": "Revolving the region between $y = \\sqrt{x}$ (top) and $y = x$ (bottom) on $[0, 1]$ around the $x$-axis gives outer radius $R = \\sqrt{x}$ and inner radius $r = x$. Then $V = \\pi \\int_0^1 [(\\sqrt{x})^2 - x^2]\\,dx = \\pi\\int_0^1 (x - x^2)\\,dx = \\pi\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\pi\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{\\pi}{6} \\approx 0.5236$ cubic units.",
              "trap": "NEVER write $\\pi \\int (R - r)^2\\,dx$! The cross-sectional area of a ring is the outer circle minus the inner hole—**$\\pi(R^2 - r^2)$**—never $\\pi(R - r)^2$.",
              "problem": "Revolve the region between $y = \\sqrt{x}$ and $y = x$ on $[0, 1]$ about the $x$-axis using Washers.",
              "answer": "**$\\pi/6 \\approx 0.5236$ cubic units**",
              "walkthrough": "Because we are revolving around the horizontal $x$-axis ($y = 0$), draw a vertical strip of width $dx$ **perpendicular** to the axis. As this strip spins $360^\\circ$, it carves out a thin washer (a disk with a hollow center).\nTest $x = 0.25$ inside $[0, 1]$ to see which curve sits farther from the $x$-axis: $\\sqrt{0.25} = 0.5 > 0.25$, so the outer radius is $R(x) = \\sqrt{x}$ and the inner radius is $r(x) = x$.\nSet up the washer integral $V = \\pi \\int_0^1 (R^2 - r^2)\\,dx = \\pi \\int_0^1 [(\\sqrt{x})^2 - x^2]\\,dx = \\pi \\int_0^1 (x - x^2)\\,dx$.\nFind the antiderivative $\\frac{x^2}{2} - \\frac{x^3}{3}$ and evaluate from $0$ to $1$: $V = \\pi\\left[\\left(\\frac{1}{2} - \\frac{1}{3}\\right) - 0\\right] = \\pi\\left(\\frac{3 - 2}{6}\\right) = \\frac{\\pi}{6} \\approx 0.5236$ cubic units."
            },
            {
              "label": "Volume of Revolution: Cylindrical Shell Method",
              "eq": "V = 2\\pi \\int_a^b r_{\\text{shell}} \\, h_{\\text{shell}}\\,dx",
              "vars": [
                [
                  "$r_{\\text{shell}}$",
                  "perpendicular distance from the strip to the axis of rotation (for the $y$-axis, $r = x$; for a shifted line $x = c$, $r = |x - c|$)"
                ],
                [
                  "$h_{\\text{shell}}$",
                  "height (length) of the strip drawn parallel to the rotation axis ($y_{\\text{top}} - y_{\\text{bot}}$)"
                ],
                [
                  "$2\\pi r h\\,dx$",
                  "volume of one thin hollow cylinder wall—imagine unrolling a soup-can label into a flat sheet of circumference $2\\pi r$, height $h$, and thickness $dx$ (an analogy for visual intuition)"
                ]
              ],
              "steps": [
                "Draw a rectangular strip **parallel** to the axis of rotation (use vertical strips $dx$ for vertical axes such as the $y$-axis or $x = c$).",
                "Write the shell radius $r$ (distance from the rotation axis to the strip) and shell height $h$ (vertical span of the strip).",
                "Integrate $V = 2\\pi \\int_a^b r \\cdot h\\,dx$ across the full width of the region."
              ],
              "variations": [
                "**Horizontal rotation axis ($x$-axis or $y = k$):** Draw horizontal strips ($dy$) parallel to the axis and compute $V = 2\\pi \\int_c^d r(y)\\,h(y)\\,dy$.",
                "**When Shells beat Washers:** Revolving $y = 2x - x^2$ around the $y$-axis takes one clean polynomial integral with Shells, whereas Washers would force you to invert $y = 2x - x^2$ into two square-root branches $x = 1 \\pm \\sqrt{1 - y}$."
              ],
              "example": "Revolving $y = 2x - x^2$ ($0 \\le x \\le 2$) about the $y$-axis uses vertical strips parallel to the $y$-axis, so $r = x$ and $h = 2x - x^2$. Integrating gives $V = 2\\pi \\int_0^2 x(2x - x^2)\\,dx = 2\\pi \\int_0^2 (2x^2 - x^3)\\,dx = 2\\pi\\left[\\frac{2}{3}x^3 - \\frac{1}{4}x^4\\right]_0^2 = 2\\pi\\left(\\frac{16}{3} - 4\\right) = \\frac{8\\pi}{3} \\approx 8.378$ cubic units.",
              "trap": "Keep the two volume formulas distinct: the Shell Method uses **$2\\pi$** with radius $r$ to the **first** power ($2\\pi r h$), whereas Disk/Washer uses **$\\pi$** with radius **squared** ($\\pi R^2$).",
              "problem": "Revolve $y = 2x - x^2$ ($0 \\le x \\le 2$) about the $y$-axis, and explain why **Shells** beat **Washers** here.",
              "answer": "**$8\\pi/3 \\approx 8.378$**; Shells keep strips vertical ($dx$) so you avoid inverting $y = 2x - x^2$ into two square-root branches $x(y)$.",
              "walkthrough": "The region under $y = 2x - x^2$ from $x = 0$ to $x = 2$ is revolved around the vertical $y$-axis ($x = 0$). Using Washers would require horizontal strips ($dy$), forcing us to solve $y = 2x - x^2$ for $x$ via the quadratic formula ($x = 1 \\pm \\sqrt{1 - y}$). Using **Cylindrical Shells** keeps our strips vertical ($dx$, parallel to the $y$-axis) so the algebra stays a simple polynomial.\nFor a vertical strip at position $x$, its distance from the $y$-axis is $r_{\\text{shell}} = x$ and its height above the $x$-axis is $h_{\\text{shell}} = 2x - x^2$.\nSet up and expand the shell integral: $V = 2\\pi \\int_0^2 x(2x - x^2)\\,dx = 2\\pi \\int_0^2 (2x^2 - x^3)\\,dx$.\nIntegrate term by term: $2\\pi\\left[\\frac{2}{3}x^3 - \\frac{1}{4}x^4\\right]_0^2$. Plugging in $x = 2$ gives $\\frac{2}{3}(8) - \\frac{1}{4}(16) = \\frac{16}{3} - 4 = \\frac{16 - 12}{3} = \\frac{4}{3}$ (and $x = 0$ gives $0$). Multiplying by $2\\pi$ yields $V = \\frac{8\\pi}{3} \\approx 8.378$ cubic units."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Pappus's First & Second Theorems (Board-Exam Super-Shortcuts)",
          "body": "Whenever you already know a curve's length $L$ or a 2D region's area $A$ along with its centroid (such as circles, triangles, rectangles, or semicircles), **Pappus's Theorems** give exact revolved surface areas and volumes in one single multiplication—with zero integration.",
          "formulas": [
            {
              "label": "Pappus's First Theorem (Surface Area of Revolution)",
              "eq": "S = 2\\pi \\bar{r}\\, L",
              "vars": [
                [
                  "$S$",
                  "surface area swept out by revolving a plane curve about a non-intersecting external axis in the same plane"
                ],
                [
                  "$\\bar{r}$",
                  "perpendicular distance from the **curve's centroid** to the rotation axis (so $2\\pi\\bar{r}$ is the circular path length traveled by the centroid)"
                ],
                [
                  "$L$",
                  "total arc length of the generating curve"
                ]
              ],
              "steps": [
                "Verify that the rotation axis lies completely on one side of the curve and does NOT cross its interior (touching at an endpoint is allowed).",
                "Find the curve's arc length $L$ and the perpendicular distance $\\bar{r}$ from the curve's centroid to the rotation axis.",
                "Multiply the centroid's circular path $2\\pi\\bar{r}$ by the arc length $L$."
              ],
              "variations": [
                "**Torus (donut) surface area:** Revolving a circular wire of radius $a$ (length $L = 2\\pi a$) whose center sits at distance $R \\ge a$ from an external axis gives $S = (2\\pi R)(2\\pi a) = 4\\pi^2 R a$.",
                "**Semicircular wire centroid check:** A semicircular wire of radius $r$ has its centroid at distance $\\bar{r} = \\frac{2r}{\\pi}$ from its diameter; revolving it around the diameter gives sphere surface area $2\\pi\\left(\\frac{2r}{\\pi}\\right)(\\pi r) = 4\\pi r^2$."
              ],
              "example": "A right circular cone of base radius $r = 3$ and height $h = 4$ is generated by revolving a straight slant segment of length $L = \\sqrt{3^2 + 4^2} = 5$ about the vertical axis. A uniform straight segment has its centroid at its midpoint, at horizontal distance $\\bar{r} = 3/2 = 1.5$ from the axis, so $S = 2\\pi(1.5)(5) = 15\\pi \\approx 47.12$ square units (matching $\\pi r \\ell$).",
              "trap": "Pappus's First Theorem requires the centroid of the **WIRE/ARC** ($L$), NOT the filled 2D area—for instance, a semicircular wire has centroid $\\frac{2r}{\\pi}$, whereas a filled semicircular area has centroid $\\frac{4r}{3\\pi}$!",
              "problem": "Use Pappus's First Theorem to find the lateral surface area of a cone ($r = 3, h = 4$, slant edge $L = 5$).",
              "answer": "**$15\\pi \\approx 47.12$ square units**",
              "walkthrough": "Think of the cone's curved wall as being swept out by revolving a straight line segment (the slant edge) running from the apex $(0, 4)$ down to the rim $(3, 0)$ around the vertical $y$-axis.\nFirst confirm the non-crossing condition: the segment touches the $y$-axis only at its top endpoint $(0, 4)$ and never crosses to the other side, so Pappus's First Theorem applies.\nThe generating segment has length $L = \\sqrt{3^2 + 4^2} = 5$. Because a straight segment is uniform, its centroid is simply its midpoint $\\left(\\frac{0 + 3}{2},\\; \\frac{4 + 0}{2}\\right) = (1.5, 2)$, whose perpendicular distance from the $y$-axis is $\\bar{r} = 1.5$.\nMultiply the centroid's travel circumference by the arc length: $S = 2\\pi \\bar{r} L = 2\\pi(1.5)(5) = 15\\pi \\approx 47.12$ square units (which matches the standard cone lateral area formula $\\pi r \\ell = \\pi(3)(5) = 15\\pi$)."
            },
            {
              "label": "Pappus's Second Theorem (Volume of Revolution)",
              "eq": "V = 2\\pi \\bar{r}\\, A",
              "vars": [
                [
                  "$V$",
                  "solid volume generated by revolving a flat 2D region about a non-crossing axis in its plane"
                ],
                [
                  "$\\bar{r}$",
                  "perpendicular distance from the **2D region's centroid** to the rotation axis"
                ],
                [
                  "$A$",
                  "total area of the flat 2D region being revolved"
                ]
              ],
              "steps": [
                "Confirm the rotation axis does NOT slice through the interior of the 2D area (being outside or tangent to the boundary is valid).",
                "Find the area $A$ and the perpendicular distance $\\bar{r}$ from the centroid to the axis (for a slanted line $Ax + By + C = 0$, use the point-to-line distance formula $\\frac{|Ax_c + By_c + C|}{\\sqrt{A^2 + B^2}}$).",
                "Multiply $V = 2\\pi \\bar{r} A$."
              ],
              "variations": [
                "**Torus volume (April 2025 Board Exam):** Revolving a circular disk of radius $a$ (area $\\pi a^2$) centered at distance $d \\ge a$ from an external line gives $V = (2\\pi d)(\\pi a^2) = 2\\pi^2 a^2 d$.",
                "**Finding an unknown centroid in reverse:** Whenever you already know $V$ and $A$, rearrange to $\\bar{r} = \\frac{V}{2\\pi A}$ (revolving a semicircle gives a sphere $\\frac{4}{3}\\pi r^3$, so $\\bar{r} = \\frac{\\frac{4}{3}\\pi r^3}{2\\pi(\\frac{1}{2}\\pi r^2)} = \\frac{4r}{3\\pi}$)."
              ],
              "example": "Revolve the circular disk $(x - 5)^2 + (y - 2)^2 = 4$ about the $y$-axis ($x = 0$). Its center is $(5, 2)$, its radius is $a = \\sqrt{4} = 2$, and its area is $A = \\pi(2^2) = 4\\pi$. Since the center lies $\\bar{r} = 5 > 2$ units from the $y$-axis, the disk never crosses the axis, giving $V = 2\\pi(5)(4\\pi) = 40\\pi^2 \\approx 394.78$ cubic units.",
              "trap": "If the rotation axis slices right THROUGH the interior of the 2D shape, the two sides sweep overlapping volumes and Pappus's formula double-counts—never apply Pappus to a crossing axis!",
              "problem": "Revolve the circle $(x - 5)^2 + (y - 2)^2 = 4$ about the $y$-axis using Pappus's Second Theorem, and state when Pappus fails.",
              "answer": "**$40\\pi^2 \\approx 394.78$ cubic units**; fails if the rotation axis **cuts through** the interior of the area.",
              "walkthrough": "Read the circle's geometry directly from $(x - 5)^2 + (y - 2)^2 = 4$: its center (and centroid) is at $(5, 2)$, and its radius is $a = \\sqrt{4} = 2$.\nFirst check the non-crossing requirement: the perpendicular distance from the center $(5, 2)$ to the $y$-axis ($x = 0$) is $\\bar{r} = 5$. Because $\\bar{r} = 5$ is larger than the circle's radius $a = 2$, the entire disk lies strictly to the right of the $y$-axis (its left edge sits at $x = 3$), so Pappus's Second Theorem applies.\nNext compute the area of the circular disk: $A = \\pi a^2 = \\pi(2^2) = 4\\pi$. Multiply the centroid's circular path $2\\pi\\bar{r}$ by the area $A$: $V = 2\\pi(5)(4\\pi) = 40\\pi^2 \\approx 394.78$ cubic units.\nPappus's Second Theorem fails whenever the axis of revolution cuts through the interior of the 2D region, because parts on opposite sides of the axis sweep through overlapping space."
            }
          ]
        }
      ]
    },
    {
      "id": "calc-arc-cent-moi",
      "heading": "5. Arc Length, Surface Area, Centroids & Moments of Inertia",
      "lead": "These four integral applications connect Calculus directly to Statics, Mechanics of Materials, and Dynamics.",
      "blocks": [
        {
          "type": "concept",
          "title": "Arc Length & Direct Surface Area of Revolution",
          "body": "Picture a curved wire split into thousands of tiny right-triangle hypotenuses, each of length $ds = \\sqrt{dx^2 + dy^2} = \\sqrt{1 + (y')^2}\\,dx$. Summing those tiny segments yields **arc length $L$**; spinning each segment around an axis sweeps out a narrow ribbon whose sum gives **surface area $S$**.",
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
                  "first derivative of $y$ with respect to $x$ (simplify $1 + (y')^2$ carefully before integrating)"
                ]
              ],
              "steps": [
                "Differentiate $y(x)$ to find $y' = dy/dx$.",
                "Square $y'$, add $1$, and simplify inside the square root—exam curves are frequently crafted so $1 + (y')^2$ simplifies to a clean power or perfect square.",
                "Integrate $\\sqrt{1 + (y')^2}$ from $x = a$ to $x = b$."
              ],
              "variations": [
                "**Parametric arc length:** $L = \\int_{t_1}^{t_2} \\sqrt{(dx/dt)^2 + (dy/dt)^2}\\,dt$.",
                "**Polar arc length:** $L = \\int_{\\theta_1}^{\\theta_2} \\sqrt{r^2 + (dr/d\\theta)^2}\\,d\\theta$.",
                "**Calculator verification:** Enter the definite integral of $\\sqrt{1 + (y')^2}$ from $a$ to $b$ directly on your scientific calculator to check your exact fraction."
              ],
              "example": "For $y = \\frac{2}{3}x^{3/2}$ on $[0, 3]$, the derivative is $y' = x^{1/2}$, so $1 + (y')^2 = 1 + x$. Then $L = \\int_0^3 (1 + x)^{1/2}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(4^{3/2} - 1^{3/2}) = \\frac{2}{3}(8 - 1) = \\frac{14}{3} \\approx 4.667$.",
              "trap": "Never forget the **`1 +`** inside the square root! Integrating $\\sqrt{(y')^2} = y'$ only measures the vertical change $\\Delta y$, completely missing the horizontal distance traveled.",
              "problem": "Compute the arc length of $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$.",
              "answer": "**$14/3 \\approx 4.667$**",
              "walkthrough": "Start by computing the derivative $y'$ of $y = \\frac{2}{3}x^{3/2}$ using the Power Rule: $y' = \\frac{2}{3} \\cdot \\frac{3}{2}x^{3/2 - 1} = x^{1/2}$.\nSquare $y'$ and add $1$ to build the arc-length integrand: $1 + (y')^2 = 1 + (x^{1/2})^2 = 1 + x$. Taking the square root gives $ds = \\sqrt{1 + x}\\,dx = (1 + x)^{1/2}\\,dx$.\nNow integrate from $x = 0$ to $x = 3$ (using the substitution $u = 1 + x$, $du = dx$): $L = \\int_0^3 (1 + x)^{1/2}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3$.\nEvaluate at the upper limit $x = 3$: $(1 + 3)^{3/2} = 4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$. Evaluate at the lower limit $x = 0$: $(1 + 0)^{3/2} = 1$. Subtracting and multiplying by $\\frac{2}{3}$ gives $L = \\frac{2}{3}(8 - 1) = \\frac{14}{3} \\approx 4.667$."
            },
            {
              "label": "Surface Area of Revolution (Direct Integral)",
              "eq": "S = 2\\pi \\int_a^b r(x)\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx",
              "vars": [
                [
                  "$S$",
                  "curved lateral surface area swept out when the curve spins $360^\\circ$ about an axis"
                ],
                [
                  "$r(x)$",
                  "perpendicular rotation radius from the curve to the axis ($r = y(x)$ around the $x$-axis; $r = x$ around the $y$-axis)"
                ],
                [
                  "$\\sqrt{1 + (y')^2}\\,dx$",
                  "tiny slanted arc-length element $ds$"
                ]
              ],
              "steps": [
                "Compute the arc-length element $ds = \\sqrt{1 + (y')^2}\\,dx$, exactly as in an arc-length problem.",
                "Identify the rotation radius $r$: use $r = y(x)$ when revolving around the $x$-axis, or $r = x$ when revolving around the $y$-axis.",
                "Evaluate $S = 2\\pi \\int_a^b r\\,ds$ across the curve's interval."
              ],
              "variations": [
                "**Revolving about the $x$-axis:** $S = 2\\pi \\int_a^b y\\sqrt{1 + (y')^2}\\,dx$.",
                "**Revolving about the $y$-axis:** $S = 2\\pi \\int_a^b x\\sqrt{1 + (y')^2}\\,dx$ (or integrate with respect to $dy$ if $x(y)$ is simpler)."
              ],
              "example": "Revolve the straight segment $y = 2x$ on $[0, 2]$ about the $x$-axis: $y' = 2$, so $ds = \\sqrt{1 + 2^2}\\,dx = \\sqrt{5}\\,dx$. With radius $r = y = 2x$, $S = 2\\pi \\int_0^2 (2x)\\sqrt{5}\\,dx = 2\\pi\\sqrt{5}\\,[x^2]_0^2 = 8\\sqrt{5}\\,\\pi \\approx 56.20$.",
              "trap": "Never replace $ds = \\sqrt{1 + (y')^2}\\,dx$ with plain $dx$—doing so ignores the slant of the wall and underestimates every tilted surface!",
              "problem": "Find the lateral surface area swept by revolving $y = 2x$ on $[0, 2]$ about the $x$-axis.",
              "answer": "**$8\\sqrt{5}\\,\\pi \\approx 56.20$**",
              "walkthrough": "Because the line $y = 2x$ is revolved around the $x$-axis, each point $(x, y)$ sweeps out a circle of radius $r = y = 2x$ and circumference $2\\pi(2x)$, while the ribbon width along the sloped line is $ds = \\sqrt{1 + (y')^2}\\,dx$.\nFirst compute $ds$: since $y = 2x$, its derivative is the constant $y' = 2$, so $ds = \\sqrt{1 + 2^2}\\,dx = \\sqrt{5}\\,dx$.\nSubstitute $r = 2x$ and $ds = \\sqrt{5}\\,dx$ into $S = 2\\pi \\int_0^2 r\\,ds$: $S = 2\\pi \\int_0^2 (2x)\\sqrt{5}\\,dx = 2\\pi\\sqrt{5} \\int_0^2 2x\\,dx$.\nSince the antiderivative of $2x$ is $x^2$, evaluating from $0$ to $2$ gives $[x^2]_0^2 = 2^2 - 0^2 = 4$. Multiplying by $2\\pi\\sqrt{5}$ yields $S = 8\\sqrt{5}\\,\\pi \\approx 56.20$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Centroids (x̄, ȳ) & Moments of Inertia (Ix, Iy)",
          "body": "The **centroid $(\\bar{x}, \\bar{y})$** is the exact geometric balance point of a flat cutout—the first moment divided by total area. The **moment of inertia ($I_x, I_y$)** weights every tiny slice of area by the **square** of its distance from the reference axis, measuring resistance to bending or twisting.",
          "formulas": [
            {
              "label": "Centroid of a Plane Area (First Moments)",
              "eq": "\\begin{aligned} \\bar{x} &= \\frac{M_y}{A} = \\frac{1}{A}\\int_a^b x\\,dA \\\\ \\bar{y} &= \\frac{M_x}{A} = \\frac{1}{A}\\int_a^b y_c\\,dA \\end{aligned}",
              "vars": [
                [
                  "$(\\bar{x}, \\bar{y})$",
                  "horizontal and vertical balance-point coordinates of the 2D region"
                ],
                [
                  "$dA$",
                  "area of one thin vertical strip: $(y_{\\text{top}} - y_{\\text{bot}})\\,dx$"
                ],
                [
                  "$y_c$",
                  "vertical **midpoint** of the strip: $\\frac{1}{2}(y_{\\text{top}} + y_{\\text{bot}})$ (which equals $y/2$ when the bottom sits on the $x$-axis)"
                ]
              ],
              "steps": [
                "Compute the total area first: $A = \\int_a^b (y_{\\text{top}} - y_{\\text{bot}})\\,dx$.",
                "Compute the first moment about the $y$-axis, $M_y = \\int_a^b x\\,dA$, and divide by $A$ to get $\\bar{x}$.",
                "Compute the first moment about the $x$-axis, $M_x = \\int_a^b \\frac{1}{2}(y_{\\text{top}}^2 - y_{\\text{bot}}^2)\\,dx$, and divide by $A$ to get $\\bar{y}$."
              ],
              "variations": [
                "**Moment about a shifted vertical line $x = c$:** Replace lever arm $x$ with $|x - c|$ inside $\\int |x - c|\\,dA$.",
                "**Parabolic spandrel shortcut ($y = kx^n$ on $[0, b]$, height $h$):** $\\bar{x} = \\frac{n + 1}{n + 2}b$ and $\\bar{y} = \\frac{n + 1}{4n + 2}h$ (for a parabola $n = 2$: $\\bar{x} = \\frac{3}{4}b$ and $\\bar{y} = \\frac{3}{10}h$).",
                "**Symmetry shortcut:** Whenever a region is symmetric across a line, the centroid MUST lie directly on that line of symmetry."
              ],
              "example": "For the region under $y = x^2$ on $[0, 3]$, the area is $A = \\int_0^3 x^2\\,dx = 9$. Then $M_y = \\int_0^3 x(x^2)\\,dx = \\frac{81}{4} = 20.25$, giving $\\bar{x} = 20.25/9 = 2.25$, and $M_x = \\int_0^3 \\frac{1}{2}(x^2)^2\\,dx = \\frac{243}{10} = 24.3$, giving $\\bar{y} = 24.3/9 = 2.70$.",
              "trap": "Keep the subscripts straight: **$M_y$** (using horizontal distance $x$ from the $y$-axis) produces **$\\bar{x}$**, while **$M_x$** (using vertical distance $y_c$ from the $x$-axis) produces **$\\bar{y}$**! Also, a vertical strip reaching from $0$ to $y$ has its center height at **$y/2$**, NOT $y$.",
              "problem": "Find the centroid $(\\bar{x}, \\bar{y})$ of the area under $y = x^2$ on $[0, 3]$.",
              "answer": "**$\\bar{x} = 2.25,\\; \\bar{y} = 2.70$**",
              "walkthrough": "Using vertical strips of width $dx$ from $x = 0$ to $x = 3$, each strip has height $y = x^2$, area $dA = x^2\\,dx$, horizontal center $x_c = x$, and vertical midpoint $y_c = \\frac{y}{2} = \\frac{x^2}{2}$.\nFirst compute total area: $A = \\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{27}{3} = 9$.\nNext compute $\\bar{x} = \\frac{1}{A}\\int_0^3 x\\,dA$: the moment integral is $M_y = \\int_0^3 x(x^2\\,dx) = \\int_0^3 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_0^3 = \\frac{81}{4} = 20.25$. Dividing by $A = 9$ gives $\\bar{x} = \\frac{20.25}{9} = 2.25$.\nFinally compute $\\bar{y} = \\frac{1}{A}\\int_0^3 y_c\\,dA$: the moment integral is $M_x = \\int_0^3 \\left(\\frac{x^2}{2}\\right)(x^2\\,dx) = \\frac{1}{2}\\int_0^3 x^4\\,dx = \\frac{1}{2}\\left[\\frac{x^5}{5}\\right]_0^3 = \\frac{243}{10} = 24.3$. Dividing by $A = 9$ gives $\\bar{y} = \\frac{24.3}{9} = 2.70$. (Check with the $n = 2$ spandrel shortcut: $\\frac{3}{4}(3) = 2.25$ and $\\frac{3}{10}(9) = 2.70$!)"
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
                  "radius of gyration: the single distance where the entire area could be concentrated and still keep the exact same moment of inertia $I$"
                ],
                [
                  "$dA$",
                  "vertical strip area $(y_{\\text{top}} - y_{\\text{bot}})\\,dx$ (the $\\frac{1}{3}y^3$ factor in $I_x$ comes from a thin rectangle's base inertia $\\frac{1}{3}bh^3$)"
                ]
              ],
              "steps": [
                "For **$I_y$** using vertical strips ($dx$), every piece of the strip sits at the same horizontal distance $x$ from the $y$-axis, so integrate $\\int_a^b x^2(y_{\\text{top}} - y_{\\text{bot}})\\,dx$.",
                "For **$I_x$** using vertical strips ($dx$), each thin rectangle of width $dx$ and height $y$ has base moment of inertia $dI_x = \\frac{1}{3}y^3\\,dx$ (or switch to horizontal strips so $I_x = \\int y^2\\,dA$).",
                "Divide $I$ by total area $A$ and take the square root to obtain the radius of gyration $k = \\sqrt{I/A}$."
              ],
              "variations": [
                "**Polar moment of inertia (Perpendicular-Axis Theorem):** About the origin perpendicular to the plane, $J_O = I_x + I_y$.",
                "**Parallel-Axis Theorem:** Shifting from a centroidal axis by distance $d$ adds $Ad^2$: $I = \\bar{I} + A d^2$ (meaning the centroidal inertia $\\bar{I}$ is always the minimum possible!).",
                "**Standard shape inertias:** Rectangle about its base $\\frac{1}{3}bh^3$ (about its centroid $\\frac{1}{12}bh^3$); solid circle about a diameter $\\frac{\\pi}{4}r^4$."
              ],
              "example": "For the first-quadrant region under $y = 4 - x^2$ on $[0, 2]$, the area is $A = \\int_0^2 (4 - x^2)\\,dx = \\frac{16}{3}$. About the $y$-axis, $I_y = \\int_0^2 x^2(4 - x^2)\\,dx = \\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2 = \\frac{32}{3} - \\frac{32}{5} = \\frac{64}{15} \\approx 4.267$, and $k_y = \\sqrt{\\frac{64/15}{16/3}} = \\sqrt{0.8} \\approx 0.894$.",
              "trap": "With vertical strips ($dx$), remember that $dI_x = \\frac{1}{3}y^3\\,dx$ (from a rectangle's $\\frac{1}{3}bh^3$), NOT $y^2(y\\,dx) = y^3\\,dx$—leaving out the $\\frac{1}{3}$ makes $I_x$ three times too large!",
              "problem": "For the first-quadrant region under $y = 4 - x^2$ ($0 \\le x \\le 2$, $A = 16/3$), compute $I_y$ and radius of gyration $k_y$.",
              "answer": "**$I_y = 64/15 \\approx 4.267$**, **$k_y = \\sqrt{0.8} \\approx 0.894$**",
              "walkthrough": "Because we want the moment of inertia about the vertical $y$-axis, vertical strips of width $dx$ are ideal: every point on a vertical strip sits at the exact same horizontal distance $x$ from the $y$-axis, and the strip's area is $dA = (4 - x^2)\\,dx$.\nSet up $I_y = \\int_0^2 x^2\\,dA$ and distribute $x^2$: $I_y = \\int_0^2 x^2(4 - x^2)\\,dx = \\int_0^2 (4x^2 - x^4)\\,dx$.\nIntegrate term by term: $\\left[\\frac{4}{3}x^3 - \\frac{1}{5}x^5\\right]_0^2$. Plugging in $x = 2$ gives $\\frac{4}{3}(8) - \\frac{1}{5}(32) = \\frac{32}{3} - \\frac{32}{5}$. Using common denominator $15$: $I_y = \\frac{160 - 96}{15} = \\frac{64}{15} \\approx 4.267$.\nFinally compute the radius of gyration $k_y = \\sqrt{\\frac{I_y}{A}}$ using $A = \\frac{16}{3}$: $\\frac{64/15}{16/3} = \\frac{64}{15} \\times \\frac{3}{16} = \\frac{4}{5} = 0.8$, so $k_y = \\sqrt{0.8} \\approx 0.894$."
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
              "Limit yields $0/0$ or $\\infty/\\infty$",
              "**L'Hôpital's Rule** ($f'/g'$)",
              "Clears messy factoring or trigonometric identities in one or two quick derivatives."
            ],
            [
              "$\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$",
              "**Wallis's Formula**",
              "Replaces lengthy power-reducing identities with a single fraction product (remember $\\alpha = \\pi/2$ only if both $m, n$ are even)."
            ],
            [
              "Revolving a circle or triangle about an external line",
              "**Pappus's Theorems** ($2\\pi\\bar{r}A$ or $2\\pi\\bar{r}L$)",
              "Zero integration—just multiply the centroid's circular path by the area or arc length."
            ],
            [
              "Revolving $y = f(x)$ around the $y$-axis (or $x = c$)",
              "**Cylindrical Shells** ($2\\pi\\int r\\,h\\,dx$)",
              "Keeps the integral in $dx$ without inverting $y = f(x)$ into $x = g(y)$."
            ],
            [
              "Variable raised to a variable power ($x^x$ or $x^{\\sin x}$)",
              "**Logarithmic Differentiation** ($\\ln y$)",
              "Pulls the variable exponent down in front so the Product Rule finishes the derivative cleanly."
            ]
          ],
          "problem": "Which calculus method solves each problem fastest: (1) $\\int_0^{\\pi/2}\\sin^4 x\\cos^2 x\\,dx$; (2) revolving $y = 2x - x^2$ about the $y$-axis; (3) differentiating $y = x^{\\sin x}$?",
          "answer": "(1) **Wallis's Formula**, (2) **Cylindrical Shells**, (3) **Logarithmic Differentiation**.",
          "walkthrough": "Each problem matches a signature shortcut.\nIn (1), we have integer powers of sine and cosine on the exact interval $[0, \\pi/2]$, which **Wallis's Formula** reduces to a quick fraction product instead of repeated half-angle expansions.\nIn (2), revolving an explicit function $y(x) = 2x - x^2$ around the vertical $y$-axis makes **Cylindrical Shells** ideal because vertical strips ($dx$) parallel to the axis avoid solving a quadratic for $x(y)$.\nIn (3), $y = x^{\\sin x}$ has $x$ in both the base and the exponent, so neither the Power Rule nor the Exponential Rule works alone—**Logarithmic Differentiation** ($\\ln y = \\sin x \\cdot \\ln x$) converts it into an ordinary Product Rule step."
        }
      ]
    },
    {
      "id": "calc-series-multi",
      "heading": "6. Power Series, Mixed Partials & Gradient Vectors (Calculus 2)",
      "lead": "Recent Registered Electrical Engineer (REE) Mathematics exams regularly test two Calculus 2 tools: finding where a power series converges (including its endpoints) and computing partial derivatives, gradients, and steepest-ascent rates in 2D and 3D fields.",
      "blocks": [
        {
          "type": "concept",
          "title": "Power Series Radius of Convergence, Mixed Partials & Gradient Vector",
          "body": "A power series $\\sum c_n (x - a)^n$ converges inside an open interval $(a - R, a + R)$ found with the **Ratio Test**—yet the Ratio Test is ALWAYS inconclusive at the two endpoints, which must be tested one by one. In multivariable calculus, the **gradient $\\nabla f$** bundles all first partial derivatives into one vector pointing straight uphill.",
          "formulas": [
            {
              "label": "Power Series Radius & Interval of Convergence (Ratio Test)",
              "eq": "\\begin{aligned} L &= \\lim_{n \\to \\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| < 1 \\\\ R &= \\lim_{n \\to \\infty} \\left|\\frac{c_n}{c_{n+1}}\\right|, \\quad |x - a| < R \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "center of the power series $\\sum c_n (x - a)^n$"
                ],
                [
                  "$R$",
                  "radius of convergence ($R = 0$ means it converges only at $x = a$; $R = \\infty$ means it converges for every real $x$)"
                ],
                [
                  "Endpoints $a \\pm R$",
                  "boundary points where the Ratio Test yields $L = 1$ (inconclusive) and MUST be tested individually"
                ]
              ],
              "steps": [
                "Run the Ratio Test $\\lim_{n \\to \\infty} |a_{n+1}/a_n| < 1$ to isolate $|x - a| < R$, identifying the center $a$, radius $R$, and open interval $(a - R, a + R)$.",
                "Substitute the left endpoint $x = a - R$ and the right endpoint $x = a + R$ into the original series one at a time.",
                "Test each numeric endpoint series (using the $p$-series test, Alternating Series Test, or $n$-th Term Divergence Test) to decide whether each bracket is closed `[` or open `(`."
              ],
              "variations": [
                "**Everywhere-convergent classics ($R = \\infty$):** The Maclaurin series for $e^x$, $\\sin x$, and $\\cos x$ converge for all real numbers $x$.",
                "**Geometric series ($R = 1$):** $\\sum_{n=0}^{\\infty} x^n = \\frac{1}{1 - x}$ converges strictly on the open interval $(-1, 1)$ because both endpoints ($x = \\pm 1$) diverge.",
                "**Skipped powers (such as $x^{2n}$):** Always apply the full Ratio Test $|a_{n+1}/a_n| < 1$ directly (yielding $|x|^2 < \\dots$) so you remember to take the square root for $R$."
              ],
              "example": "For $\\sum_{n=1}^{\\infty} \\frac{(x - 2)^n}{n\\,3^n}$, the Ratio Test gives $\\frac{|x - 2|}{3} < 1$, so $R = 3$ and the open interval is $(-1, 5)$. At $x = -1$, the series becomes $\\sum \\frac{(-1)^n}{n}$ (the convergent alternating harmonic series, so $-1$ is included). At $x = 5$, it becomes $\\sum \\frac{1}{n}$ (the divergent harmonic series, so $5$ is excluded), giving exact interval $[-1, 5)$.",
              "trap": "Never stop after finding the open interval $(a - R, a + R)$ when asked for the **interval of convergence**—the Ratio Test always gives $L = 1$ at the two endpoints, so you must test each endpoint separately.",
              "problem": "Find the **radius of convergence** $R$ and exact **interval of convergence** of $\\sum_{n=1}^{\\infty} \\frac{(x - 2)^n}{n\\,3^n}$.",
              "answer": "**$R = 3$**; exact interval of convergence is **$[-1,\\; 5)$**.",
              "walkthrough": "Apply the Ratio Test to the general term $a_n = \\frac{(x - 2)^n}{n\\,3^n}$: forming the ratio gives $\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{|x - 2|^{n+1}}{(n + 1)3^{n+1}} \\cdot \\frac{n\\,3^n}{|x - 2|^n} = \\frac{|x - 2|}{3} \\cdot \\frac{n}{n + 1}$.\nAs $n \\to \\infty$, $\\frac{n}{n + 1} \\to 1$, so the limit is $L = \\frac{|x - 2|}{3}$. Requiring $L < 1$ gives $|x - 2| < 3$. Thus the center is $a = 2$, the **radius of convergence is $R = 3$**, and the open interval is $(2 - 3,\\; 2 + 3) = (-1, 5)$.\nNow test both endpoints individually. At the left endpoint $x = -1$, substituting gives $\\sum_{n=1}^{\\infty} \\frac{(-3)^n}{n\\,3^n} = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n}$, which is the alternating harmonic series and **converges** by the Alternating Series Test (include $-1$ with a square bracket).\nAt the right endpoint $x = 5$, substituting gives $\\sum_{n=1}^{\\infty} \\frac{3^n}{n\\,3^n} = \\sum_{n=1}^{\\infty} \\frac{1}{n}$, which is the harmonic $p$-series ($p = 1$) and **diverges** (exclude $5$ with a parenthesis). Therefore, the exact interval of convergence is $[-1, 5)$."
            },
            {
              "label": "Mixed Partials (Clairaut), Gradient Magnitude & Directional Derivative",
              "eq": "\\begin{aligned} f_{xy} &= f_{yx} \\quad (\\text{Clairaut's Theorem}) \\\\ \\nabla f &= \\langle f_x, f_y, f_z \\rangle, \\quad \\text{Max rate} = \\|\\nabla f\\| \\\\ D_{\\mathbf{u}} f &= \\nabla f \\cdot \\mathbf{u}, \\quad \\mathbf{u} = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|} \\end{aligned}",
              "vars": [
                [
                  "$f_x, f_y$",
                  "first partial derivatives (differentiate with respect to one variable while treating all other variables as constants)"
                ],
                [
                  "$f_{xy} = \\frac{\\partial^2 f}{\\partial y\\,\\partial x}$",
                  "mixed second partial derivative—equals $f_{yx}$ whenever second partials are continuous"
                ],
                [
                  "$\\nabla f$",
                  "**gradient vector**: points in the exact direction of **steepest increase**, with maximum rate of increase $\\|\\nabla f\\|$"
                ],
                [
                  "$\\mathbf{u}$",
                  "**unit** direction vector ($\\|\\mathbf{u}\\| = 1$) required for the directional derivative $D_{\\mathbf{u}} f$"
                ]
              ],
              "steps": [
                "Hold all other variables constant to compute each first partial derivative ($f_x, f_y, f_z$) and evaluate them at the given point $P$.",
                "Assemble the gradient vector $\\nabla f(P)$: its direction is steepest ascent, its length $\\|\\nabla f(P)\\|$ is the maximum rate of increase, and $-\\nabla f(P)$ is steepest descent.",
                "For a directional derivative along any given vector $\\mathbf{v}$, divide by its length FIRST to create the unit vector $\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\|$, then take the dot product $\\nabla f \\cdot \\mathbf{u}$."
              ],
              "variations": [
                "**Perpendicular to level curves and surfaces:** At any point $P$, $\\nabla f(P)$ always points at $90^\\circ$ to the level curve $f(x, y) = C$ (or tangent plane $f(x, y, z) = C$).",
                "**Built-in arithmetic check:** Computing both $f_{xy}$ and $f_{yx}$ gives a fast cross-check since Clairaut's Theorem guarantees they match for smooth functions."
              ],
              "example": "For $f(x, y) = x^2 y + 3y^2$ at $(2, 1)$: $f_x = 2xy = 4$, $f_y = x^2 + 6y = 10$, and the mixed partial is $f_{xy} = \\frac{\\partial}{\\partial y}(2xy) = 2x = 4$. The gradient is $\\nabla f(2, 1) = \\langle 4, 10 \\rangle$, with maximum ascent rate $\\|\\nabla f\\| = \\sqrt{4^2 + 10^2} = \\sqrt{116} \\approx 10.77$. Along $\\mathbf{v} = \\langle 3, 4 \\rangle$ (length $5$), normalizing to $\\mathbf{u} = \\langle 3/5, 4/5 \\rangle$ gives $D_{\\mathbf{u}} f = 4(0.6) + 10(0.8) = 2.4 + 8.0 = 10.4$.",
              "trap": "The #1 directional-derivative error is dotting $\\nabla f$ directly with the raw vector $\\mathbf{v}$ without normalizing it first! Here $\\|\\mathbf{v}\\| = 5$, so forgetting to divide by $5$ makes the answer $5$ times too big.",
              "problem": "For $f(x, y) = x^2 y + 3y^2$ at $(2, 1)$, find the mixed partial $f_{xy}$, the gradient magnitude $\\|\\nabla f\\|$, and the directional derivative along $\\mathbf{v} = \\langle 3, 4 \\rangle$.",
              "answer": "**$f_{xy} = 4$**, **$\\|\\nabla f\\| = \\sqrt{116} \\approx 10.77$**, **$D_{\\mathbf{u}} f = 10.4$**",
              "walkthrough": "First compute the two first partial derivatives of $f(x, y) = x^2 y + 3y^2$ by treating the other variable as a constant:\nHolding $y$ constant, $f_x = 2xy + 0 = 2xy$; at $(2, 1)$, $f_x(2, 1) = 2(2)(1) = 4$. Holding $x$ constant, $f_y = x^2(1) + 6y = x^2 + 6y$; at $(2, 1)$, $f_y(2, 1) = 2^2 + 6(1) = 10$.\nNext find the mixed partial $f_{xy}$ by differentiating $f_x = 2xy$ with respect to $y$: $f_{xy} = 2x$, which at $(2, 1)$ gives $f_{xy}(2, 1) = 2(2) = 4$ (quick check: differentiating $f_y = x^2 + 6y$ with respect to $x$ also gives $f_{yx} = 2x = 4$).\nForm the gradient vector $\\nabla f(2, 1) = \\langle 4, 10 \\rangle$. Its magnitude (maximum rate of increase) is $\\|\\nabla f\\| = \\sqrt{4^2 + 10^2} = \\sqrt{16 + 100} = \\sqrt{116} \\approx 10.77$.\nFinally, normalize the direction vector $\\mathbf{v} = \\langle 3, 4 \\rangle$ BEFORE dotting: its length is $\\|\\mathbf{v}\\| = \\sqrt{3^2 + 4^2} = 5$, so the unit vector is $\\mathbf{u} = \\langle 3/5, 4/5 \\rangle = \\langle 0.6, 0.8 \\rangle$. Taking the dot product gives $D_{\\mathbf{u}} f = \\langle 4, 10 \\rangle \\cdot \\langle 0.6, 0.8 \\rangle = 4(0.6) + 10(0.8) = 2.4 + 8.0 = 10.4$."
            },
            {
              "label": "Iterated Double Integrals (Area & Volume)",
              "eq": "\\begin{aligned} \\iint_R f(x, y)\\,dA &= \\int_a^b \\int_{g_1(x)}^{g_2(x)} f(x, y)\\,dy\\,dx \\\\ \\iint_R f(r, \\theta)\\,dA &= \\int_{\\alpha}^{\\beta} \\int_{r_1(\\theta)}^{r_2(\\theta)} f(r, \\theta)\\,r\\,dr\\,d\\theta \\end{aligned}",
              "vars": [
                [
                  "$f(x, y)$",
                  "surface height above the flat 2D base region $R$ (set $f(x, y) = 1$ to compute the flat area of $R$ itself)"
                ],
                [
                  "$g_1(x), g_2(x)$",
                  "lower and upper inner boundary curves for $y$ (inner limits may depend on the outer variable $x$)"
                ],
                [
                  "$a, b$",
                  "outer integration limits on $x$ (outer limits must always be pure constants)"
                ],
                [
                  "$r\\,dr\\,d\\theta$",
                  "polar area element replacing $dA$ over circles, rings, or angular sectors (with $x = r\\cos\\theta$, $y = r\\sin\\theta$)"
                ]
              ],
              "steps": [
                "Sketch the flat region $R$ and read the integration order from the **inside out** ($dy$ first, then $dx$).",
                "Evaluate the **inner integral** while holding the **outer variable completely constant**, then substitute the inner limits into the inner variable.",
                "Integrate the resulting single-variable expression across the **pure constant outer limits** to obtain the final scalar area or volume."
              ],
              "variations": [
                "**Finding region area ($f(x, y) = 1$):** Setting $f(x, y) = 1$ makes $\\iint_R 1\\,dA$ equal the exact flat area of region $R$.",
                "**Polar coordinates ($dA = r\\,dr\\,d\\theta$):** Switch to polar when $R$ is circular or when $x^2 + y^2$ appears, replacing $x^2 + y^2 = r^2$ and $dA = r\\,dr\\,d\\theta$.",
                "**Swapping order ($dy\\,dx \\leftrightarrow dx\\,dy$):** If the inner integral is awkward or lacks an elementary antiderivative, re-describe the same region $R$ with horizontal strips ($dx$ inside, $dy$ outside) and update both pairs of limits.",
                "**Inner-variable and outer-limit rule:** The inner integral treats the outer variable as a constant, while the **outer limits must always be pure constants** so no leftover variable remains."
              ],
              "example": "To evaluate $\\int_0^2 \\int_0^{2x} y\\,dy\\,dx$, integrate the inner $y$-integral first while holding $x$ constant: $\\left[\\frac{y^2}{2}\\right]_0^{2x} = \\frac{(2x)^2}{2} - 0 = 2x^2$. Then evaluate the outer integral across the constant bounds $0$ to $2$: $\\int_0^2 2x^2\\,dx = \\left[\\frac{2x^3}{3}\\right]_0^2 = \\frac{2(8)}{3} = \\frac{16}{3} \\approx 5.333$.",
              "trap": "Never leave the inner variable inside the outer integration limits (outer limits MUST be pure constants!), and never forget the extra radial factor **$r$** when converting $dA$ to polar coordinates (**$r\\,dr\\,d\\theta$**, not plain $dr\\,d\\theta$).",
              "problem": "Evaluate $\\int_0^2 \\int_0^{2x} y\\,dy\\,dx$, and explain which limits must be pure constants.",
              "answer": "**$\\dfrac{16}{3} \\approx 5.333$**; the **outer** integration limits ($0$ and $2$) must always be pure constants.",
              "walkthrough": "Evaluate the iterated double integral strictly from the **inside out**, keeping the constant bounds $0$ to $2$ on the outside while integrating with respect to $y$ first.\nStep 1 (inner integral in $y$): treat $x$ and the upper limit $2x$ as fixed constants while integrating $y\\,dy$. The antiderivative is $\\frac{y^2}{2}$. Evaluating from $y = 0$ to $y = 2x$ yields $\\left[\\frac{y^2}{2}\\right]_0^{2x} = \\frac{(2x)^2}{2} - \\frac{0^2}{2} = \\frac{4x^2}{2} = 2x^2$. Notice that $y$ has completely disappeared, leaving a function of $x$ alone.\nStep 2 (outer integral in $x$): integrate $2x^2$ over the constant outer limits $x = 0$ to $x = 2$: $\\int_0^2 2x^2\\,dx = \\left[\\frac{2x^3}{3}\\right]_0^2 = \\frac{2(2^3)}{3} - 0 = \\frac{2(8)}{3} = \\frac{16}{3} \\approx 5.333$.\nThe **outer** limits must always be pure constants so the final result is a concrete number; only the inner limits may reference the outer variable."
            },
            {
              "label": "Multivariable Extremum Test (Second-Partials Discriminant D)",
              "eq": "\\begin{aligned} f_x &= 0, \\quad f_y = 0 \\quad (\\text{critical points}) \\\\ D &= f_{xx} f_{yy} - (f_{xy})^2 \\end{aligned}",
              "vars": [
                [
                  "$f_x, f_y$",
                  "first partial derivatives set jointly equal to $0$ to locate flat-tangent candidate points $(a, b)$"
                ],
                [
                  "$f_{xx}, f_{yy}, f_{xy}$",
                  "second partial derivatives evaluated at the critical point $(a, b)$"
                ],
                [
                  "$D$",
                  "second-partials discriminant (Hessian determinant) deciding whether the flat spot is a bowl bottom, hilltop peak, or saddle pass"
                ]
              ],
              "steps": [
                "Solve the simultaneous system $f_x(x, y) = 0$ and $f_y(x, y) = 0$ to collect **all** critical points (do not divide away a variable factor like $x$—factor it out so you keep $x = 0$!).",
                "Compute $f_{xx}$, $f_{yy}$, and the mixed partial $f_{xy}$, then evaluate $D = f_{xx}f_{yy} - (f_{xy})^2$ at each critical point separately.",
                "Classify using the four-way rule: **$D > 0$ and $f_{xx} > 0 \\implies$ local minimum** (bowl); **$D > 0$ and $f_{xx} < 0 \\implies$ local maximum** (dome); **$D < 0 \\implies$ saddle point** (up along one direction, down along another—like a Pringles chip, as an **analogy**, not a proof); **$D = 0 \\implies$ inconclusive**."
              ],
              "variations": [
                "**Why $(f_{xy})^2$ can ruin a minimum:** Even if both $f_{xx} > 0$ and $f_{yy} > 0$, a steep twisting mixed term $f_{xy}$ can make $(f_{xy})^2 > f_{xx}f_{yy}$ so $D < 0$—meaning the surface dips downward along a diagonal direction (a saddle point)!",
                "**Checking global extrema on a closed bounded region:** Inside the region, test critical points with $D$; along the boundary curves, plug the boundary equation into $f$ to turn it into a 1-variable optimization problem, then also check all corners.",
                "**Matrix link:** $D$ is simply the determinant of the $2 \\times 2$ Hessian matrix $\\begin{bmatrix} f_{xx} & f_{xy} \\\\ f_{xy} & f_{yy} \\end{bmatrix}$."
              ],
              "example": "For $f(x, y) = x^3 + y^3 - 3xy$, setting $f_x = 3x^2 - 3y = 0$ and $f_y = 3y^2 - 3x = 0$ gives $(0, 0)$ and $(1, 1)$. With $D = (6x)(6y) - (-3)^2 = 36xy - 9$: at $(0, 0)$, $D = -9 < 0$ (**saddle point**); at $(1, 1)$, $D = 27 > 0$ and $f_{xx} = 6 > 0$ (**local minimum**, $f = -1$).",
              "trap": "Never forget to **square** $f_{xy}$ and **subtract** it! Using $D = f_{xx}f_{yy} + f_{xy}^2$ or checking $f_{xx} > 0$ alone mislabels saddle points as local minima.",
              "problem": "Find and classify all critical points of $f(x, y) = x^3 + y^3 - 3xy$ using the second-partials discriminant $D$.",
              "answer": "**$(0, 0)$ is a saddle point** ($f = 0$); **$(1, 1)$ is a local minimum** ($f = -1$).",
              "walkthrough": "Step 1 (Locate critical points): Take both first partial derivatives and set them to $0$: $f_x = 3x^2 - 3y = 0 \\implies y = x^2$, and $f_y = 3y^2 - 3x = 0 \\implies y^2 = x$. Substitute $y = x^2$ into $y^2 = x$: $(x^2)^2 = x \\implies x^4 - x = 0 \\implies x(x^3 - 1) = 0$. The real solutions are $x = 0$ (giving $y = 0$) and $x = 1$ (giving $y = 1$). So the two critical points are $(0, 0)$ and $(1, 1)$.\nStep 2 (Build $D$): Compute the second partials: $f_{xx} = 6x$, $f_{yy} = 6y$, and $f_{xy} = -3$. Therefore $D = f_{xx}f_{yy} - (f_{xy})^2 = (6x)(6y) - (-3)^2 = 36xy - 9$.\nStep 3 (Classify each point): At $(0, 0)$, $D = 36(0)(0) - 9 = -9 < 0$, so $(0, 0)$ is a **saddle point** with $f(0, 0) = 0$. At $(1, 1)$, $D = 36(1)(1) - 9 = 27 > 0$ and $f_{xx}(1, 1) = 6 > 0$, so $(1, 1)$ is a **local minimum** with value $f(1, 1) = 1 + 1 - 3 = -1$."
            },
            {
              "label": "Constrained Optimization: Lagrange Multipliers (∇f = λ∇g)",
              "eq": "\\begin{aligned} \\nabla f(x, y) &= \\lambda\\,\\nabla g(x, y), \\quad g(x, y) = c \\\\ f_x &= \\lambda g_x, \\quad f_y = \\lambda g_y, \\quad g(x, y) = c \\end{aligned}",
              "vars": [
                [
                  "$f(x, y)$",
                  "objective function you want to maximize or minimize (profit, area, volume, or distance)"
                ],
                [
                  "$g(x, y) = c$",
                  "equality constraint pinning which $(x, y)$ points are allowed (budget, fixed perimeter, or surface)"
                ],
                [
                  "$\\lambda$",
                  "Lagrange multiplier scalar aligning the gradient vectors $\\nabla f$ and $\\nabla g$ (measures approximate marginal gain in $f$ per $1$-unit relaxation of $c$)"
                ]
              ],
              "steps": [
                "Write the objective function $f$ and isolate the constraint as $g(x, y) = c$.",
                "Write the matching partial-derivative equations $f_x = \\lambda g_x$ and $f_y = \\lambda g_y$ (add $f_z = \\lambda g_z$ in 3D), paired with the constraint $g(x, y) = c$.",
                "Eliminate $\\lambda$ cleanly (for instance, solve for $\\lambda$ in both equations and equate, checking whether $g_x$ or $g_y$ can be $0$), solve the constraint for all candidate points, and plug each candidate into $f$ to identify the maximum and minimum."
              ],
              "variations": [
                "**Geometric intuition (analogy, not a proof):** Imagine hiking on a mountain map while restricted to one painted fence line $g = c$: at the highest point along the fence, the mountain's contour line just kisses the fence tangentially, meaning their uphill arrows ($\\nabla f$ and $\\nabla g$) point along the same line ($\\nabla f = \\lambda\\nabla g$).",
                "**Economic meaning of $\\lambda$:** If the constraint budget $c$ increases by $1$ tiny unit, the optimal value of $f$ shifts by approximately $\\lambda$ (the 'shadow price').",
                "**Alternative elimination trick:** For positive variables, dividing $f_x/f_y = g_x/g_y$ kills $\\lambda$ immediately—just be sure you did not miss a solution where $g_y = 0$ or $f_y = 0$!"
              ],
              "example": "To maximize $f(x, y) = xy$ subject to $2x + y = 12$ ($x, y > 0$), set $\\nabla f = \\langle y, x \\rangle = \\lambda \\langle 2, 1 \\rangle$, so $y = 2\\lambda$ and $x = \\lambda$, giving $y = 2x$. Plugging into $2x + 2x = 12$ yields $x = 3, y = 6, \\lambda = 3$, and maximum **$f(3, 6) = 18$**.",
              "trap": "Never solve for just $\\lambda$ and stop—substitute back into **$g(x, y) = c$** to get $(x, y)$, and remember Lagrange gives **candidates only**; always compare all candidate values (and check domain endpoints) to tell a max from a min.",
              "problem": "Maximize $f(x, y) = xy$ subject to the linear constraint $2x + y = 12$ with $x > 0$ and $y > 0$ using Lagrange multipliers.",
              "answer": "**Maximum value $18$** at **$(x, y) = (3, 6)$** (with $\\lambda = 3$).",
              "walkthrough": "Identify the objective $f(x, y) = xy$ and constraint $g(x, y) = 2x + y = 12$.\nStep 1 (Compute gradients): $\\nabla f = \\langle f_x, f_y \\rangle = \\langle y, x \\rangle$ and $\\nabla g = \\langle g_x, g_y \\rangle = \\langle 2, 1 \\rangle$.\nStep 2 (Set $\\nabla f = \\lambda\\nabla g$): This gives two equations: $y = 2\\lambda$ and $x = \\lambda$, paired with the constraint $2x + y = 12$.\nStep 3 (Eliminate $\\lambda$): Because $x = \\lambda$, substitute $\\lambda = x$ directly into $y = 2\\lambda$ to get $y = 2x$.\nStep 4 (Plug into the constraint): Replace $y$ with $2x$ inside $2x + y = 12$: $2x + 2x = 12 \\implies 4x = 12 \\implies x = 3$. Then $y = 2(3) = 6$ (and $\\lambda = 3$). Evaluating $f(3, 6) = 3 \\times 6 = 18$. (Sanity check: nearby feasible points like $(2, 8)$ give $16$, and $(4, 4)$ gives $16$, confirming $18$ is the global maximum on $x, y > 0$.)"
            },
            {
              "label": "Total Differential & Worst-Case Relative Error Propagation",
              "eq": "\\begin{aligned} dz &= f_x\\,dx + f_y\\,dy \\approx \\Delta z \\\\ \\left|\\frac{\\Delta(x^a y^b)}{x^a y^b}\\right|_{\\max} &\\approx |a|\\left|\\frac{\\Delta x}{x}\\right| + |b|\\left|\\frac{\\Delta y}{y}\\right| \\end{aligned}",
              "vars": [
                [
                  "$dz, \\Delta z$",
                  "linear tangent-plane approximation ($dz$) versus exact true change ($\\Delta z = f(x + dx, y + dy) - f(x, y)$)"
                ],
                [
                  "$dx, dy$",
                  "small changes or measurement tolerances ($\\Delta x, \\Delta y$) in inputs $x$ and $y$"
                ],
                [
                  "$a, b$",
                  "exponents in a product or quotient $Q = c\\,x^a y^b$ (division simply makes the exponent negative, like $1/r^2 = r^{-2}$, yet $|b|$ stays **positive**!)"
                ]
              ],
              "steps": [
                "For a **linear approximation** ($dz$), compute every partial derivative at the starting point $(x_0, y_0)$, multiply each partial by its corresponding tiny step ($dx, dy$), and add them algebraically (keeping $+$ and $-$ signs).",
                "For **worst-case relative or percentage error** of any product/quotient $Q = c\\,x^a y^b$, take the absolute value of every exponent, multiply by that variable's percent error, and **ADD** every term together.",
                "Notice constant multipliers like $\\pi$ or $1/2$ have zero percent error and drop out completely in relative-error propagation."
              ],
              "variations": [
                "**Why worst-case errors ADD even on division:** In $x/y$, the worst error happens when the numerator is slightly **too high** ($+e_x$) AND the denominator is slightly **too low** ($-e_y$) at the same time—making the ratio double-wrong ($e_x + e_y$), never canceling!",
                "**Power-law shortcut:** Raising a measured radius with $\\pm 2\\%$ error to the power $2$ (like area $\\pi r^2$) multiplies its percent error by $2$ ($\\pm 4\\%$); cubing it (volume) multiplies by $3$ ($\\pm 6\\%$).",
                "**Analogy (not a literal proof):** Think of an error budget like tolerances on stacked wooden blocks—even if one block is marked 'subtract', worst-case manufacturing error happens when the subtracted block comes out short while the added block comes out long, so the tolerances always pile up."
              ],
              "example": "For cylinder density $\\rho = \\frac{m}{\\pi r^2 h} = \\frac{1}{\\pi} m^1 r^{-2} h^{-1}$ with errors $\\pm 1\\%$ in $m$, $\\pm 2\\%$ in $r$, and $\\pm 1\\%$ in $h$, worst-case relative error is $|1|(1\\%) + |-2|(2\\%) + |-1|(1\\%) = 6\\%$ (exact worst case: $1.01/(0.98^2 \\cdot 0.99) - 1 \\approx 6.23\\%$). For $z = x^2 y$ at $(2, 3)$ with $dx = 0.05, dy = -0.10$, $dz = (12)(0.05) + (4)(-0.10) = 0.20$.",
              "trap": "NEVER subtract relative errors for variables in the denominator (writing $1\\% - 4\\% - 1\\%$), and never forget the factor of **$2$** on a squared variable like $r^2$! Worst-case relative errors always use **absolute values** and **add**.",
              "problem": "Cylinder density is $\\rho = \\frac{m}{\\pi r^2 h}$. If maximum measurement errors are $\\pm 1\\%$ in mass $m$, $\\pm 2\\%$ in radius $r$, and $\\pm 1\\%$ in height $h$, estimate the worst-case maximum percentage error in $\\rho$. Also find the total differential $dz$ for $z = x^2 y$ moving from $(2, 3)$ by $dx = 0.05$ and $dy = -0.10$.",
              "answer": "Worst-case error in $\\rho$: **$\\approx 6\\%$**; total differential **$dz = 0.20$**.",
              "walkthrough": "Part 1 (Worst-case relative error): Rewrite $\\rho = \\pi^{-1} m^1 r^{-2} h^{-1}$. The constant $\\pi^{-1}$ contributes zero relative error. Apply the absolute-exponent sum rule (because division errors add in the worst case when the numerator is high and denominator terms are low):\n$\\left|\\frac{\\Delta\\rho}{\\rho}\\right|_{\\max} \\approx |1|\\left|\\frac{\\Delta m}{m}\\right| + |-2|\\left|\\frac{\\Delta r}{r}\\right| + |-1|\\left|\\frac{\\Delta h}{h}\\right| = 1(1\\%) + 2(2\\%) + 1(1\\%) = 1\\% + 4\\% + 1\\% = 6\\%$.\n(Sanity check against the exact worst case $m$ high by $+1\\%$, $r$ low by $-2\\%$, $h$ low by $-1\\%$: $1.01/(0.98^2 \\times 0.99) - 1 \\approx 0.0623 = 6.23\\%$, right next to our linear $6\\%$ estimate!)\nPart 2 (Total differential): For $z = x^2 y$, compute both first partials: $z_x = 2xy$ and $z_y = x^2$. Evaluate at $(2, 3)$: $z_x = 2(2)(3) = 12$ and $z_y = 2^2 = 4$. Plug into $dz = z_x\\,dx + z_y\\,dy$: $dz = 12(0.05) + 4(-0.10) = 0.60 - 0.40 = 0.20$ (exact change is $(2.05)^2(2.90) - 12 = 0.18725$)."
            },
            {
              "label": "Triple Integrals: Cartesian, Cylindrical & Spherical Volume Elements",
              "eq": "\\begin{aligned} \\iiint_E f\\,dV &= \\iiint_E f(x,y,z)\\,dz\\,dy\\,dx \\\\ &= \\iiint_E f(r,\\theta,z)\\,r\\,dz\\,dr\\,d\\theta \\\\ &= \\iiint_E f(\\rho,\\phi,\\theta)\\,\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta \\end{aligned}",
              "vars": [
                [
                  "$r, \\theta, z$",
                  "cylindrical coordinates: $x = r\\cos\\theta$, $y = r\\sin\\theta$, $z = z$, with $r^2 = x^2 + y^2$ (box-like slice area $r\\,dr\\,d\\theta$ times height $dz$)"
                ],
                [
                  "$\\rho, \\phi, \\theta$",
                  "spherical coordinates: distance $\\rho$ from origin, polar tilt $\\phi$ from the **positive $z$-axis** ($0 \\le \\phi \\le \\pi$), and horizontal azimuth $\\theta$ ($0 \\le \\theta \\le 2\\pi$)"
                ],
                [
                  "$r,\\; \\rho^2\\sin\\phi$",
                  "Jacobian volume-stretch factors required whenever switching from rectangular $dx\\,dy\\,dz$ to cylindrical or spherical coordinates"
                ]
              ],
              "steps": [
                "Match the coordinate system to the 3D solid's symmetry: **Cartesian** for flat boxes/planes, **Cylindrical** for cylinders/paraboloids around the $z$-axis ($x^2 + y^2$ present), and **Spherical** for spheres/hemispheres/cones centered at the origin ($x^2 + y^2 + z^2$ present).",
                "Insert the exact volume element **$dV$** before integrating: $dz\\,dy\\,dx$ (Cartesian), **$r\\,dz\\,dr\\,d\\theta$** (Cylindrical), or **$\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$** (Spherical).",
                "Evaluate from the **inside out**, making sure the **outermost** limits are pure constants (and if the integrand factors into separate functions of each variable over constant limits, multiply the three 1D integrals together!)."
              ],
              "variations": [
                "**Spherical conversion formulas:** $x = \\rho\\sin\\phi\\cos\\theta$, $y = \\rho\\sin\\phi\\sin\\theta$, $z = \\rho\\cos\\phi$, and $x^2 + y^2 + z^2 = \\rho^2$. Notice $\\rho\\sin\\phi$ is simply the horizontal cylinder radius $r$!",
                "**Finding volume vs. mass:** Setting $f = 1$ makes $\\iiint_E 1\\,dV$ equal the exact 3D **volume** of solid $E$; setting $f = \\delta(x, y, z)$ (density) gives total **mass**.",
                "**Common $\\phi$ limits:** Full sphere: $0 \\le \\phi \\le \\pi$. Upper hemisphere ($z \\ge 0$): $0 \\le \\phi \\le \\pi/2$. Cone $z = \\sqrt{x^2 + y^2}$ ($45^\\circ$): $0 \\le \\phi \\le \\pi/4$."
              ],
              "example": "Upper hemisphere volume ($R = 3$): $\\int_0^{2\\pi}\\int_0^{\\pi/2}\\int_0^3 \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta = (2\\pi)(1)(9) = 18\\pi$ (matching $\\frac{2}{3}\\pi(3^3) = 18\\pi$). Cylinder integral $\\iiint z\\,dV$ for $r \\le 2, 0 \\le z \\le 5$: $\\int_0^{2\\pi}\\int_0^2\\int_0^5 z\\,r\\,dz\\,dr\\,d\\theta = (2\\pi)(2)(25/2) = 50\\pi$.",
              "trap": "Never drop the Jacobian stretch factors **$r$** (cylindrical) or **$\\rho^2\\sin\\phi$** (spherical)! And watch the angle convention: in calculus textbooks, $\\phi$ measures tilt **down from the $+z$-axis** ($0$ at North Pole, $\\pi/2$ at equator, $\\pi$ at South Pole), NOT up from the $xy$-plane.",
              "problem": "Use triple integrals to find (a) the volume of the upper hemisphere $x^2 + y^2 + z^2 \\le 9,\\; z \\ge 0$ in spherical coordinates, and (b) $\\iiint_E z\\,dV$ over the solid cylinder $x^2 + y^2 \\le 4,\\; 0 \\le z \\le 5$ in cylindrical coordinates.",
              "answer": "(a) **$18\\pi$**; (b) **$50\\pi$**.",
              "walkthrough": "Part (a) (Spherical hemisphere): The solid extends radially from $\\rho = 0$ to $\\rho = 3$ (since $\\rho^2 = 9$), tilts from the $+z$-axis down to the $xy$-plane ($0 \\le \\phi \\le \\pi/2$), and wraps completely around ($0 \\le \\theta \\le 2\\pi$). Set $f = 1$ with $dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$. Because all limits are pure constants and the integrand factors cleanly, multiply the three 1D integrals:\n- $\\theta$-integral: $\\int_0^{2\\pi} 1\\,d\\theta = 2\\pi$.\n- $\\phi$-integral: $\\int_0^{\\pi/2} \\sin\\phi\\,d\\phi = [-\\cos\\phi]_0^{\\pi/2} = 0 - (-1) = 1$.\n- $\\rho$-integral: $\\int_0^3 \\rho^2\\,d\\rho = \\left[\\frac{\\rho^3}{3}\\right]_0^3 = \\frac{27}{3} = 9$.\nMultiply them: $2\\pi \\times 1 \\times 9 = $ **$18\\pi$**. (Cross-check: $\\frac{2}{3}\\pi R^3 = \\frac{2}{3}\\pi(27) = 18\\pi$!)\nPart (b) (Cylindrical integral): Over $x^2 + y^2 \\le 4$ and $0 \\le z \\le 5$, limits are $0 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$, and $0 \\le z \\le 5$, with $dV = r\\,dz\\,dr\\,d\\theta$. Again factor the three independent integrals:\n- $\\theta$: $\\int_0^{2\\pi} d\\theta = 2\\pi$.\n- $r$: $\\int_0^2 r\\,dr = \\left[\\frac{r^2}{2}\\right]_0^2 = 2$.\n- $z$: $\\int_0^5 z\\,dz = \\left[\\frac{z^2}{2}\\right]_0^5 = \\frac{25}{2}$.\nMultiply them: $2\\pi \\times 2 \\times \\frac{25}{2} = $ **$50\\pi$**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Triple-Integral Coordinate Selector: Cartesian vs. Cylindrical vs. Spherical",
          "headers": [
            "Coordinate System",
            "Volume Element ($dV$)",
            "Best Solid Shapes & Boundary Clues",
            "Key Substitution Trap"
          ],
          "rows": [
            [
              "**Cartesian** $(x, y, z)$",
              "$dz\\,dy\\,dx$ (any order)",
              "Rectangular boxes, tetrahedra, wedges bounded by flat planes $ax + by + cz = d$",
              "Outer limits must be constants; sketch the 2D shadow in the outer-two plane first."
            ],
            [
              "**Cylindrical** $(r, \\theta, z)$",
              "$r\\,dz\\,dr\\,d\\theta$",
              "Circular cylinders, paraboloids ($z = x^2 + y^2$), cones with flat horizontal lids",
              "Replace $x^2 + y^2 = r^2$ and DO NOT drop the extra **$r$** in $dV$."
            ],
            [
              "**Spherical** $(\\rho, \\phi, \\theta)$",
              "$\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$",
              "Spheres, hemispheres, spherical shells, ice-cream cones centered at the origin",
              "$\\phi$ starts at the **$+z$-axis** ($0$ to $\\pi$); DO NOT drop **$\\rho^2\\sin\\phi$**."
            ]
          ],
          "problem": "Pick the best coordinate system and write the exact volume element $dV$ to integrate over: (a) a tilted wedge cut by flat planes, (b) the solid between $z = x^2 + y^2$ and $z = 4$, and (c) the shell $1 \\le x^2 + y^2 + z^2 \\le 4$.",
          "answer": "(a) **Cartesian** ($dz\\,dy\\,dx$); (b) **Cylindrical** ($r\\,dz\\,dr\\,d\\theta$); (c) **Spherical** ($\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$).",
          "walkthrough": "Match each region's defining equations directly to the coordinate system that turns curved boundaries into simple constants or single-variable expressions.\nFor **(a)**, flat planes stay linear in $(x, y, z)$, so **Cartesian** ($dV = dz\\,dy\\,dx$) gives the cleanest limits without introducing sines or cosines.\nFor **(b)**, the boundary $z = x^2 + y^2$ collapses immediately to $z = r^2$ with circular shadow $r \\le 2$, so **Cylindrical** ($dV = r\\,dz\\,dr\\,d\\theta$) fits best (limits $r^2 \\le z \\le 4$, $0 \\le r \\le 2$, $0 \\le \\theta \\le 2\\pi$).\nFor **(c)**, the inequality $1 \\le x^2 + y^2 + z^2 \\le 4$ becomes $1 \\le \\rho \\le 2$ with $0 \\le \\phi \\le \\pi$ and $0 \\le \\theta \\le 2\\pi$, so **Spherical** ($dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$) turns the entire shell into a simple constant-limit box!"
        }
      ]
    },
    {
      "id": "calc2-wave2-rules",
      "heading": "7. Calculus 2 Method Selection, Improper Integrals & Series Traps",
      "lead": "High-yield Calculus 2 rules, method-selection clues, and board-exam failure checks: two-variable Fundamental Theorem of Calculus, total distance versus displacement, improper integral poles, polar/parametric traps, hydrostatic force, and series convergence.",
      "blocks": [
        {
          "type": "concept",
          "title": "Generalized FTC Part 1, Total Distance & Rationalizing Substitutions",
          "body": "When differentiating a definite integral whose **upper and lower limits both contain $x$**, apply the Chain Rule to both endpoints. For particle motion, always separate **net displacement** from **total distance traveled** by splitting the integral wherever velocity $v(t)$ changes sign. For mixed fractional roots such as $\\sqrt[p]{x}$ and $\\sqrt[q]{x}$, substitute $x = u^{\\text{LCM}(p, q)}$—using the least common multiple (LCM)—to clear every radical at once.",
          "formulas": [
            {
              "label": "Generalized Fundamental Theorem of Calculus Part 1 (Both Variable Limits)",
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
                "Replace the dummy variable $t$ in $f(t)$ with the upper limit $h(x)$ and multiply by its derivative $h'(x)$.",
                "Replace $t$ with the lower limit $g(x)$ and multiply by its derivative $g'(x)$.",
                "Subtract the lower-limit term from the upper-limit term (no integration of $f(t)$ is needed!)."
              ],
              "variations": [
                "**King's Property:** Replacing $x$ by $(a - x)$ gives $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$, which solves symmetric quotients like $\\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x}\\,dx = \\frac{\\pi}{4}$ in two lines.",
                "**Hidden $dv = 1\\,dx$ in Integration by Parts (IBP):** For $\\int \\arctan x\\,dx$, $\\int \\arcsin x\\,dx$, or $\\int \\ln x\\,dx$, set $u$ to the function and $dv = 1\\,dx$.",
                "**Cyclic Integration by Parts:** For $\\int e^{ax}\\sin(bx)\\,dx$ or $\\int e^{ax}\\cos(bx)\\,dx$, keep the **same** LIATE priority on both passes and then solve algebraically for $I$."
              ],
              "example": "For $\\frac{d}{dx}\\int_{x^2}^{3x} \\cos(t^2)\\,dt$, the upper limit $h(x) = 3x$ ($h' = 3$) gives $\\cos((3x)^2)\\cdot 3 = 3\\cos(9x^2)$, and the lower limit $g(x) = x^2$ ($g' = 2x$) gives $\\cos((x^2)^2)\\cdot 2x = 2x\\cos(x^4)$. Subtracting yields $3\\cos(9x^2) - 2x\\cos(x^4)$.",
              "trap": "Do not plug $h(x)$ into $f(t)$ without multiplying by the Chain Rule factor $h'(x)$, and do not forget to subtract $f(g(x))g'(x)$ when the lower limit also depends on $x$.",
              "problem": "Evaluate $\\frac{d}{dx}\\int_{x^2}^{3x} \\cos(t^2)\\,dt$, and state what substitution clears all fractional roots in $\\int \\frac{dx}{\\sqrt{x} + \\sqrt[3]{x}}$.",
              "answer": "**$3\\cos(9x^2) - 2x\\cos(x^4)$**; substitute **$x = u^{\\text{LCM}(2,3)} = u^6$** ($dx = 6u^5\\,du$).",
              "walkthrough": "For the first part, recognize that we are differentiating an integral whose integrand $\\cos(t^2)$ has no elementary antiderivative, while BOTH limits depend on $x$. That is the exact job of the Generalized Fundamental Theorem of Calculus (FTC) Part 1: $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h'(x) - f(g(x))g'(x)$.\nIdentify each piece carefully: $f(t) = \\cos(t^2)$, upper limit $h(x) = 3x$ with $h'(x) = 3$, and lower limit $g(x) = x^2$ with $g'(x) = 2x$. Plugging in the upper limit gives $\\cos((3x)^2) \\cdot 3 = 3\\cos(9x^2)$; plugging in the lower limit gives $\\cos((x^2)^2) \\cdot 2x = 2x\\cos(x^4)$. Subtracting produces $3\\cos(9x^2) - 2x\\cos(x^4)$.\nFor the second part, $\\int \\frac{dx}{\\sqrt{x} + \\sqrt[3]{x}}$ contains both a square root ($x^{1/2}$) and a cube root ($x^{1/3}$). To turn BOTH fractional powers into whole-number powers at once, pick the **least common multiple (LCM)** of $2$ and $3$, which is $6$: setting $x = u^6$ ($dx = 6u^5\\,du$) converts $\\sqrt{x} = u^3$ and $\\sqrt[3]{x} = u^2$ cleanly (whereas $x = u^{2+3} = u^5$ would leave fractional powers behind)."
            },
            {
              "label": "Total Distance vs. Net Displacement",
              "eq": "\\text{Total Distance} = \\int_a^b |v(t)|\\,dt \\neq \\int_a^b v(t)\\,dt",
              "vars": [
                [
                  "$v(t)$",
                  "signed velocity function on the time interval $[a, b]$"
                ],
                [
                  "$|v(t)|$",
                  "speed (always non-negative; split the integral at every root where $v(t) = 0$)"
                ]
              ],
              "steps": [
                "Solve $v(t) = 0$ to find every turning point strictly inside the open interval $(a, b)$.",
                "Split $[a, b]$ into subintervals at those turning points and test the sign of $v(t)$ on each piece.",
                "Integrate $-v(t)$ wherever $v(t) < 0$ and $+v(t)$ wherever $v(t) > 0$, then add the positive distances together."
              ],
              "example": "For $v(t) = t^2 - 4$ on $[0, 3]$, the signed integral $\\int_0^3 (t^2 - 4)\\,dt = \\left[\\frac{t^3}{3} - 4t\\right]_0^3 = 9 - 12 = -3\\text{ m}$ gives only **net displacement**. Because $v(t) = 0$ at $t = 2$, split at $t = 2$: $\\int_0^2 (4 - t^2)\\,dt + \\int_2^3 (t^2 - 4)\\,dt = \\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ m}$ of total distance traveled.",
              "trap": "Reporting the raw signed integral $\\int_a^b v(t)\\,dt$ (which can even be negative or zero!) when the prompt asks for **total distance traveled**.",
              "problem": "A particle has velocity $v(t) = t^2 - 4$ on $[0, 3]$. Why is $\\int_0^3 v(t)\\,dt = -3$ **not** the total distance traveled, and what is the true distance?",
              "answer": "**$\\frac{23}{3}\\text{ m}$** — $\\int_0^3 v(t)\\,dt$ gives **net displacement**; $v(t)$ changes sign at $t = 2$, so integrating $|v(t)|$ gives $\\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ m}$.",
              "walkthrough": "Integrating signed velocity directly, $\\int_0^3 (t^2 - 4)\\,dt = \\left[\\frac{t^3}{3} - 4t\\right]_0^3 = (9 - 12) - 0 = -3\\text{ m}$, gives only the **net displacement** (final position minus starting position). Backward motion cancels forward motion in a signed integral—and a total distance traveled can never be negative.\nTo compute total distance $\\int_0^3 |t^2 - 4|\\,dt$, first find where the particle reverses direction by setting $v(t) = t^2 - 4 = 0$, which gives $t = 2$ inside $[0, 3]$.\nOn $[0, 2]$, $t^2 - 4 \\le 0$, so $|v(t)| = 4 - t^2$; integrating gives $\\left[4t - \\frac{t^3}{3}\\right]_0^2 = 8 - \\frac{8}{3} = \\frac{16}{3}\\text{ m}$ traveled backward.\nOn $[2, 3]$, $t^2 - 4 \\ge 0$, so $|v(t)| = t^2 - 4$; integrating gives $\\left[\\frac{t^3}{3} - 4t\\right]_2^3 = (9 - 12) - \\left(\\frac{8}{3} - 8\\right) = -3 - \\left(-\\frac{16}{3}\\right) = \\frac{7}{3}\\text{ m}$ traveled forward. Adding both positive legs yields $\\frac{16}{3} + \\frac{7}{3} = \\frac{23}{3}\\text{ m}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Improper Integrals: Type I vs. Type II, Interior Poles & Comparison Tests",
          "body": "Always inspect an integral for **both** infinite bounds (Type I improper) and vertical asymptotes at endpoints or inside the interval (Type II improper) before applying the Fundamental Theorem of Calculus. For a doubly infinite integral $\\int_{-\\infty}^{\\infty} f(x)\\,dx$, BOTH halves must converge **independently**.",
          "formulas": [
            {
              "label": "p-Integral Direction Flip, Interior Poles & Gamma Shortcut",
              "eq": "\\int_1^\\infty \\frac{dx}{x^p}\\text{ converges for } p > 1, \\qquad \\int_0^1 \\frac{dx}{x^p}\\text{ converges for } p < 1, \\qquad \\int_0^\\infty x^n e^{-ax}\\,dx = \\frac{n!}{a^{n+1}}",
              "vars": [
                [
                  "$p$",
                  "power exponent in the denominator of $1/x^p$"
                ],
                [
                  "$n, a$",
                  "non-negative integer $n \\ge 0$ and positive decay rate $a > 0$ in the Gamma/Laplace integral shortcut"
                ]
              ],
              "steps": [
                "Scan the denominator on $[a, b]$ to see if the integrand blows up to $\\infty$ anywhere inside the interval; if there is an interior pole at $x = c$, split into $\\int_a^c + \\int_c^b$ and evaluate two separate one-sided limits.",
                "For doubly infinite integrals $\\int_{-\\infty}^{\\infty} f(x)\\,dx$, split at $c = 0$ and verify that $\\int_{-\\infty}^0$ and $\\int_0^\\infty$ EACH converge to a finite number independently.",
                "When an antiderivative is messy, use Direct Comparison, Limit Comparison against $x^{-(\\text{bottom degree} - \\text{top degree})}$, or Absolute Convergence ($\\left|\\frac{\\sin x}{x^2}\\right| \\le \\frac{1}{x^2}$) for oscillating integrands."
              ],
              "variations": [
                "**Cauchy Principal Value trap:** The symmetric limit $\\lim_{R \\to \\infty} \\int_{-R}^R x\\,dx = 0$, yet the improper integral $\\int_{-\\infty}^{\\infty} x\\,dx$ **diverges** because $\\int_0^\\infty x\\,dx = +\\infty$ fails to converge on its own.",
                "**Convergent interior pole example:** $\\int_0^9 (x - 1)^{-2/3}\\,dx$ has a vertical asymptote at $x = 1$ with $p = 2/3 < 1$, so splitting at $x = 1$ gives two finite halves: $\\left[3(x - 1)^{1/3}\\right]_0^1 + \\left[3(x - 1)^{1/3}\\right]_1^9 = 3 + 6 = 9$."
              ],
              "example": "The integral $\\int_{-1}^2 \\frac{dx}{x^2}$ hides an interior vertical asymptote at $x = 0$ with $p = 2 \\ge 1$, so BOTH $\\int_{-1}^0 x^{-2}\\,dx$ and $\\int_0^2 x^{-2}\\,dx$ diverge to $+\\infty$. Blindly applying the Fundamental Theorem of Calculus gives $\\left[-\\frac{1}{x}\\right]_{-1}^2 = -\\frac{1}{2} - 1 = -\\frac{3}{2}$—an impossible negative area for a strictly positive curve!",
              "trap": "Applying the Fundamental Theorem of Calculus straight across a hidden vertical asymptote like $x = 0$ in $\\int_{-1}^2 x^{-2}\\,dx$, or mistaking a symmetric Cauchy Principal Value for true convergence.",
              "problem": "Classify convergence of (1) $\\int_1^\\infty x^{-1/2}\\,dx$ vs. $\\int_0^1 x^{-1/2}\\,dx$, (2) $\\int_{-1}^2 x^{-2}\\,dx$, and (3) $\\int_{-\\infty}^\\infty x\\,dx$.",
              "answer": "(1) $p = \\frac{1}{2}$ **diverges** on $[1,\\infty)$ and **converges** to $2$ on $(0,1]$; (2) **diverges** (interior pole at $x=0$, $p=2\\ge 1$); (3) **diverges** (symmetric limit $0$ is only the Cauchy Principal Value).",
              "walkthrough": "Test each improper integral using its exact limit definition and the $p$-integral direction flip.\nFor (1), both integrals have $p = \\frac{1}{2}$. On the infinite tail $[1, \\infty)$, convergence requires $p > 1$; since $\\frac{1}{2} \\le 1$, $\\int_1^\\infty x^{-1/2}\\,dx = \\lim_{b \\to \\infty} [2\\sqrt{x}]_1^b = \\infty$ **diverges**. Near zero on $(0, 1]$, the condition reverses to $p < 1$; since $\\frac{1}{2} < 1$, $\\int_0^1 x^{-1/2}\\,dx = \\lim_{a \\to 0^+} [2\\sqrt{x}]_a^1 = 2 - 0 = 2$ **converges**.\nFor (2), notice that $1/x^2$ blows up to $+\\infty$ at the interior point $x = 0$ inside $[-1, 2]$. Splitting at $x = 0$ gives $\\int_{-1}^0 x^{-2}\\,dx + \\int_0^2 x^{-2}\\,dx$. Because $p = 2 \\ge 1$ near $0$, both pieces diverge to $+\\infty$, so the integral **diverges**.\nFor (3), a doubly infinite integral $\\int_{-\\infty}^{\\infty} x\\,dx$ must split at $0$ into $\\int_{-\\infty}^0 x\\,dx + \\int_0^\\infty x\\,dx$, and EACH half must converge separately. Because $\\int_0^\\infty x\\,dx = +\\infty$, the integral **diverges**—the symmetric cancellation $\\lim_{R \\to \\infty} \\int_{-R}^R x\\,dx = 0$ is only the Cauchy Principal Value, not true convergence."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Cross-Sections, Polar Inner-Loop & Parametric Retracing Traps",
          "body": "For solids built from known cross-sections of base width $s$, match the exact shape factor—especially distinguishing a semicircle's **diameter** from its radius. In polar and parametric integrals, always check how many times the curve is traced and solve $r(\\theta) = 0$ to separate inner and outer loops.",
          "formulas": [
            {
              "label": "Cross-Section Areas, Polar Loops & Parametric Arc Length",
              "eq": "A_{\\text{semi}}(s) = \\frac{\\pi}{8}s^2, \\qquad A_{\\text{polar}} = \\frac{1}{2}\\int_{\\alpha}^{\\beta} r^2\\,d\\theta, \\qquad L_{\\text{polar}} = \\int_{\\alpha}^{\\beta} \\sqrt{r^2 + (r')^2}\\,d\\theta",
              "vars": [
                [
                  "$s$",
                  "base width of the cross-section (the diameter for a semicircle, or the side length for a square or equilateral triangle)"
                ],
                [
                  "$r(\\theta)$",
                  "polar radius; always solve $r(\\theta) = 0$ first to locate the exact angles separating an outer loop from an inner loop"
                ]
              ],
              "steps": [
                "Match cross-section area to base width $s$: Square $= s^2$; Equilateral triangle $= \\frac{\\sqrt{3}}{4}s^2$; Semicircle of diameter $s$ has radius $s/2$, so area $= \\frac{1}{2}\\pi(s/2)^2 = \\frac{\\pi}{8}s^2$.",
                "For polar limaçons with an inner loop (such as $r = 1 + 2\\cos\\theta$), solve $r(\\theta) = 0$ first to find the exact angle boundaries of the inner loop ($r < 0$) and outer loop ($r > 0$).",
                "For parametric arc length, check whether $(x(t), y(t))$ retraces the same geometric path $k$ times over the given $t$-interval; divide $\\int \\sqrt{(x')^2 + (y')^2}\\,dt$ by $k$ if asked for geometric perimeter rather than total travel distance."
              ],
              "example": "If semicircular cross-sections perpendicular to the $x$-axis have diameter $s = \\sqrt{x}$, then the radius is $s/2 = \\frac{\\sqrt{x}}{2}$, giving cross-sectional area $A(x) = \\frac{1}{2}\\pi\\left(\\frac{\\sqrt{x}}{2}\\right)^2 = \\frac{\\pi}{8}x$. For the parametric circle $x = \\cos(2t), y = \\sin(2t)$ on $[0, 2\\pi]$, the circle is traced **twice**, so $\\int_0^{2\\pi} \\sqrt{(x')^2 + (y')^2}\\,dt = 4\\pi$ is the distance traveled, while the geometric circumference is $2\\pi$.",
              "trap": "Using $\\frac{1}{2}\\pi s^2$ (forgetting to halve diameter $s$ into radius $s/2$) makes semicircular volumes $4$ times too big! And integrating $r^2$ blindly over $[0, 2\\pi]$ on a limaçon adds the inner loop twice because $r^2 > 0$ even when $r < 0$.",
              "problem": "Why does $\\frac{1}{2}\\int_0^{2\\pi} (1 + 2\\cos\\theta)^2\\,d\\theta$ fail to give the area between the outer and inner loops of $r = 1 + 2\\cos\\theta$, and what is $A(x)$ for semicircular cross-sections of diameter $s = \\sqrt{x}$?",
              "answer": "$r^2 \\ge 0$ even when $r < 0$, so $[0, 2\\pi]$ **adds the inner loop twice** (solve $r(\\theta)=0$ first); $A(x) = \\frac{\\pi}{8}s^2 = \\frac{\\pi}{8}x$.",
              "walkthrough": "First analyze the polar limaçon $r = 1 + 2\\cos\\theta$ by solving $r(\\theta) = 0$: $\\cos\\theta = -\\frac{1}{2}$, which gives $\\theta = \\frac{2\\pi}{3}$ and $\\theta = \\frac{4\\pi}{3}$. Between $\\frac{2\\pi}{3}$ and $\\frac{4\\pi}{3}$, $r$ is negative and traces the **inner loop** inside the region already swept by the outer loop.\nBecause the polar area formula integrates $r^2$—and squaring makes negative values of $r$ positive—evaluating $\\frac{1}{2}\\int_0^{2\\pi} r^2\\,d\\theta$ computes $(\\text{outer loop}) + (\\text{inner loop})$, double-counting the inner loop instead of subtracting it! To get the area strictly between the loops, integrate the outer loop separately and **subtract** the inner-loop integral.\nFor the semicircular cross-section of base diameter $s = \\sqrt{x}$, halve the diameter first to get radius $r = \\frac{s}{2} = \\frac{\\sqrt{x}}{2}$. Plugging into the area of a half-circle gives $A(x) = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi\\left(\\frac{s}{2}\\right)^2 = \\frac{\\pi}{8}s^2 = \\frac{\\pi}{8}(\\sqrt{x})^2 = \\frac{\\pi}{8}x$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Physical Applications: Hydrostatic Force, Springs & Tank Pumping",
          "body": "Because hydrostatic fluid pressure $P = \\gamma h$ grows linearly with depth, the total force on **any** flat vertical submerged plate simplifies to $F = \\gamma \\bar{h} A$—specific weight times centroid depth times area. For springs obeying Hooke's Law ($F = kx$), displacement $x$ is ALWAYS measured from the spring's **natural unstretched length**.",
          "formulas": [
            {
              "label": "Hydrostatic Force, Spring Work, Tank Pumping & Hanging Cables",
              "eq": "F = \\gamma \\bar{h} A, \\qquad W_{\\text{spring}} = \\frac{1}{2}k(x_2^2 - x_1^2), \\qquad W_{\\text{pump}} = \\gamma\\int A(y)(y_{\\text{spout}} - y)\\,dy",
              "vars": [
                [
                  "$\\bar{h}$",
                  "vertical depth of the submerged plate's **centroid** measured below the free fluid surface"
                ],
                [
                  "$x_1, x_2$",
                  "initial and final stretches measured from the spring's **natural unstretched length**"
                ],
                [
                  "$y_{\\text{spout}}$",
                  "elevation of the discharge spout (equals $H + h_0$ if water is pumped $h_0$ above a tank of height $H$)"
                ]
              ],
              "steps": [
                "For hydrostatic force on a vertical triangle, locate the centroid at $\\frac{1}{3}H$ from its flat base (or $\\frac{2}{3}H$ from its pointed vertex)—never at $\\frac{1}{2}H$.",
                "For spring work when stretching further from $x_1$ to $x_2$, integrate $kx\\,dx$ from $x_1$ to $x_2$ to get $\\frac{1}{2}k(x_2^2 - x_1^2)$—never use $\\frac{1}{2}k(x_2 - x_1)^2$.",
                "For lifting a uniform hanging cable of weight density $w$ per meter and length $L$ all the way to the top, integrate $W = \\int_0^L w y\\,dy = \\frac{1}{2}w L^2$ (the same as lifting its total weight $wL$ by its midpoint distance $L/2$)."
              ],
              "example": "A vertical triangular gate with top width $4\\text{ m}$ flush at the water surface and depth $3\\text{ m}$ has area $A = \\frac{1}{2}(4)(3) = 6\\text{ m}^2$ and centroid depth $\\bar{h} = \\frac{1}{3}(3) = 1\\text{ m}$, giving $F = \\gamma(1)(6) = 6\\gamma$. Stretching a spring ($k = 100\\text{ N/m}$) from $0.2\\text{ m}$ an **additional** $0.3\\text{ m}$ moves it to $x_2 = 0.5\\text{ m}$, requiring $W = \\frac{1}{2}(100)(0.5^2 - 0.2^2) = 50(0.21) = 10.5\\text{ J}$.",
              "trap": "Using $\\frac{1}{2}k(0.3)^2 = 4.5\\text{ J}$ instead of $\\frac{1}{2}k(0.5^2 - 0.2^2) = 10.5\\text{ J}$ ignores the growing tension already stored in the spring! Also never place a triangle's centroid at $\\frac{1}{2}H$.",
              "problem": "A spring ($k = 100\\text{ N/m}$) is already stretched $0.2\\text{ m}$. What work stretches it an **additional** $0.3\\text{ m}$?",
              "answer": "**$10.5\\text{ J}$** — $W = \\frac{1}{2}(100)(0.5^2 - 0.2^2) = 10.5\\text{ J}$ (not $\\frac{1}{2}(100)(0.3)^2 = 4.5\\text{ J}$).",
              "walkthrough": "By Hooke's Law, the spring force $F(x) = kx$ depends on the total stretch $x$ measured from the spring's **natural unstretched length** ($x = 0$). Because the spring is already stretched to $x_1 = 0.2\\text{ m}$ and we pull it an **additional** $0.3\\text{ m}$, the final stretch is $x_2 = 0.2 + 0.3 = 0.5\\text{ m}$.\nIntegrate force over displacement from $x_1 = 0.2$ to $x_2 = 0.5$ with $k = 100\\text{ N/m}$: $W = \\int_{0.2}^{0.5} 100x\\,dx = \\left[50x^2\\right]_{0.2}^{0.5} = 50(0.5^2 - 0.2^2)$.\nEvaluate the squares before subtracting: $0.5^2 = 0.25$ and $0.2^2 = 0.04$, so $0.25 - 0.04 = 0.21$. Multiplying by $50$ gives $W = 50(0.21) = 10.5\\text{ J}$. Notice why $\\frac{1}{2}k(0.3)^2 = 4.5\\text{ J}$ fails: it calculates the work to stretch from $0$ to $0.3\\text{ m}$ rather than pulling against the higher force between $0.2\\text{ m}$ and $0.5\\text{ m}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Infinite Series Inconclusive Traps, Missing Powers & Taylor Coefficients",
          "body": "Keep sharp track of which series tests can prove **convergence** versus which ones become **inconclusive** at boundary cases. Whenever a power series skips powers (such as $x^{2n}$), always run the full Ratio Test on $|a_{n+1}/a_n|$ instead of the coefficient shortcut $|c_n/c_{n+1}|$.",
          "formulas": [
            {
              "label": "Convergence Test Traps, Radius of Convergence & Taylor Derivatives",
              "eq": "L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|, \\qquad |R_n| \\le b_{n+1}, \\qquad c_n = \\frac{f^{(n)}(a)}{n!}",
              "vars": [
                [
                  "$L$",
                  "Ratio or Root Test limit ($L < 1$ means absolutely convergent, $L > 1$ means divergent, and $L = 1$ is **inconclusive**)"
                ],
                [
                  "$b_{n+1}$",
                  "magnitude of the first omitted term, bounding the truncation error $|R_n|$ of a convergent alternating series"
                ],
                [
                  "$c_n$",
                  "coefficient multiplying $(x - a)^n$ in the Taylor series centered at $a$"
                ]
              ],
              "steps": [
                "**$n$-th Term Divergence Test:** If $\\lim_{n \\to \\infty} a_n \\ne 0$, the series definitely diverges; if $\\lim_{n \\to \\infty} a_n = 0$, the test is **inconclusive** (the harmonic series $\\sum 1/n$ has $1/n \\to 0$ yet diverges!).",
                "**Ratio Test boundary:** If $L = 1$, the Ratio Test gives NO answer (for example, $\\sum 1/n^2$ has $L = 1$ yet converges); switch to a $p$-series, Comparison, or Integral Test.",
                "**Recovering a high-order derivative from a Taylor series:** Match the coefficient $c_n$ on $(x - a)^n$ to $\\frac{f^{(n)}(a)}{n!}$, then multiply by $n!$ to get $f^{(n)}(a) = n!\\,c_n$."
              ],
              "example": "For $\\sum_{n=0}^\\infty \\frac{x^{2n}}{4^n}$, the full Ratio Test gives $\\left|\\frac{x^{2(n+1)}/4^{n+1}}{x^{2n}/4^n}\\right| = \\frac{|x|^2}{4} < 1$, so $|x|^2 < 4$ and $|x| < 2$ ($R = 2$, NOT $4$). For the Taylor series $\\sum_{n=0}^\\infty \\frac{3^n}{n + 1}(x - 2)^n$, the coefficient of $(x - 2)^4$ is $c_4 = \\frac{3^4}{4 + 1} = \\frac{81}{5}$, so $f^{(4)}(2) = 4! \\cdot \\frac{81}{5} = 24 \\cdot \\frac{81}{5} = \\frac{1{,}944}{5}$.",
              "trap": "Never claim $\\lim a_n = 0$ proves convergence, never apply $|c_n/c_{n+1}| = 4$ directly when powers of $x$ skip steps ($x^{2n}$), and never forget to multiply by $n!$ when extracting $f^{(n)}(a)$ from $c_n$!",
              "problem": "Find the radius of convergence of $\\sum_{n=0}^\\infty \\frac{x^{2n}}{4^n}$, and find $f^{(4)}(2)$ for $\\sum_{n=0}^\\infty \\frac{3^n}{n+1}(x-2)^n$.",
              "answer": "**$R = 2$** (from $|x|^2/4 < 1$) and **$f^{(4)}(2) = 4!\\cdot\\frac{81}{5} = \\frac{1{,}944}{5}$**.",
              "walkthrough": "For the first part, notice that $\\sum_{n=0}^\\infty \\frac{x^{2n}}{4^n}$ skips all odd powers of $x$, so the simple shortcut $R = |c_n/c_{n+1}|$ would give the wrong value $4$. Use the full Ratio Test on $a_n = \\frac{x^{2n}}{4^n}$ instead:\n$\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{|x|^{2n+2}}{4^{n+1}} \\cdot \\frac{4^n}{|x|^{2n}} = \\frac{|x|^2}{4}$.\nFor convergence, require $\\frac{|x|^2}{4} < 1$, which gives $|x|^2 < 4$. Taking the square root of both sides yields $|x| < 2$, so the true radius of convergence is $R = 2$.\nFor the second part, compare $\\sum_{n=0}^\\infty \\frac{3^n}{n + 1}(x - 2)^n$ term by term with the Taylor series definition $\\sum_{n=0}^\\infty \\frac{f^{(n)}(2)}{n!}(x - 2)^n$. Setting $n = 4$ equates the two coefficients of $(x - 2)^4$: $\\frac{f^{(4)}(2)}{4!} = \\frac{3^4}{4 + 1} = \\frac{81}{5}$. Multiplying both sides by $4! = 24$ gives $f^{(4)}(2) = 24 \\times \\frac{81}{5} = \\frac{1{,}944}{5} = 388.8$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "8. Deep-Cut Terms, Shortcuts & April 2025 Board Traps",
      "lead": "These 12 high-yield Calculus insights explain the exact traps from review handouts and recent Professional Regulation Commission (PRC) Registered Electrical Engineer (REE) Mathematics Board Exams.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "12 High-Yield Math 06–07 Concepts & Board-Exam Traps",
          "items": [
            {
              "term": "Open-Top Cylinder (h = r) vs. Closed Cylinder (h = 2r)",
              "tag": "Apr 2025 Board",
              "meaning": "To minimize total sheet metal for a fixed cylindrical volume $V = \\pi r^2 h$: a **closed** can (two lids: $S = 2\\pi r^2 + 2\\pi rh$) is optimal when **$h = 2r = D$** (a square side profile), whereas an **open-top** tank (only one bottom: $S = \\pi r^2 + 2\\pi rh$) is optimal when **$h = r$** (height equals radius).",
              "application": "Featured directly on the April 2025 Registered Electrical Engineer (REE) Mathematics Board Exam: open-top storage tanks, cooling-tower basins, and open drums use less steel when built wider and shallower ($h = r$) than sealed pressurized drums ($h = 2r$).",
              "twist": "Never jump on autopilot to $h = D$! Always underline the words **open at the top** ($h = r$) versus **closed** ($h = 2r$) before writing your surface-area equation.",
              "problem": "How does removing the top lid of a fixed-volume cylindrical tank change the optimal height-to-radius ratio for minimum surface area?",
              "answer": "A closed tank minimizes surface area at **$h = 2r$** (height equals diameter); removing the top lid cuts that ratio in half to **$h = r$**."
            },
            {
              "term": "Economical Boat Speed Upstream (v = 1.5c)",
              "tag": "Apr 2025 Board ×2",
              "meaning": "When hourly fuel cost is proportional to the **cube** of still-water speed ($k v^3$) and a boat travels upstream against a steady current $c$ (net ground speed $v - c$), minimizing total trip cost $C \\propto \\frac{v^3}{v - c}$ ALWAYS yields **$v = \\frac{3}{2}c = 1.5c$**—completely independent of the trip distance $D$ or fuel cost constant $k$.",
              "application": "Appeared twice on the April 2025 Registered Electrical Engineer (REE) Mathematics Board Exam with different current speeds—and generalizes to $v = \\frac{n}{n - 1}c$ for any $v^n$ drag or fuel power law.",
              "twist": "Check what the question asks for: speed **in still water** is $1.5c$, while actual ground speed **relative to the riverbank** is $v - c = 0.5c$.",
              "problem": "If hourly fuel cost scales as $v^3$ and a river flows at $c$, what still-water speed $v$ minimizes total upstream trip cost—and what is the resulting ground speed?",
              "answer": "Still-water speed **$v = 1.5c$** (net upstream ground speed **$v - c = 0.5c$**), independent of distance."
            },
            {
              "term": "Related Rates Golden Rule: Differentiate First, Plug In After",
              "tag": "Apr 2025 Board",
              "meaning": "In every time-rates problem (such as sand pouring into a cone with $h = r/3$), permanent geometric ratios stay true at every instant so you substitute them BEFORE differentiating—while instantaneous measurements (like 'when $h = 4\\text{ m}$') change over time and MUST be plugged in ONLY AFTER differentiating with respect to $t$.",
              "application": "Tracks how fast a transformer oil tank level rises, how fast a shadow sweeps across a yard, or how fast current builds in an inductor.",
              "twist": "Read the proportion direction carefully: '$h = \\frac{1}{3}r$' means $r = 3h$ (so $V = 3\\pi h^3$), whereas '$r = \\frac{1}{3}h$' means $V = \\frac{1}{27}\\pi h^3$—swapping them throws the answer off by a factor of **$81$**!",
              "problem": "In a related-rates cone problem where $h = \\frac{1}{3}r$ and you want $dh/dt$ when $h = 4\\text{ m}$, which relation do you substitute **before** differentiating and which **after**?",
              "answer": "Substitute the **permanent geometric ratio** ($r = 3h$) **before** differentiating; plug in the **instantaneous snapshot** ($h = 4\\text{ m}$) **only after** differentiating with respect to $t$."
            },
            {
              "term": "L'Hôpital's Rule Trap: Indeterminate Forms Only",
              "tag": "Limit Trap",
              "meaning": "L'Hôpital's Rule ($\\lim f/g = \\lim f'/g'$) is mathematically valid **ONLY** when direct substitution produces **$0/0$** or **$\\infty/\\infty$**. It differentiates the numerator and denominator **independently**—never using the Quotient Rule.",
              "application": "Quickly evaluates control-system transfer-function direct-current (DC) gains and damped-oscillation limits as $t \\to \\infty$ or $s \\to 0$.",
              "twist": "If you blindly apply L'Hôpital's Rule to a determinate limit like $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$ (which directly evaluates to $2/2 = 1$), differentiating top and bottom gives $2x/1 = 2$—completely wrong!",
              "problem": "When is L'Hôpital's Rule legally allowed, and what mistake happens if you apply it to $\\lim_{x \\to 1} \\frac{x^2 + 1}{x + 1}$?",
              "answer": "Allowed **only** for **$0/0$** or **$\\infty/\\infty$**; applying it to the determinate limit $2/2 = 1$ gives the false value $2x/1 = 2$."
            },
            {
              "term": "Curvature (κ) vs. Radius of Curvature (ρ = 1/κ)",
              "tag": "Curve Geometry",
              "meaning": "**Curvature $\\kappa$** measures tightness of turning: a straight line never bends ($\\kappa = 0$, infinite radius $\\rho = \\infty$), while a tight circle of small radius $R$ bends sharply ($\\kappa = 1/R$, constant $\\rho = R$). At any **inflection point**, $y'' = 0$, so curvature momentarily drops to **$\\kappa = 0$**.",
              "application": "Highway transition spirals and railway curves gradually ramp curvature $\\kappa$ from $0$ to $1/R$ so passengers do not experience a sudden sideways jerk ($a_n = v^2 / \\rho = \\kappa v^2$).",
              "twist": "Notice the denominator exponent is **$3/2$** ($[1 + (y')^2]^{3/2}$), NOT $1/2$—and always verify whether the question asks for $\\kappa$ or its reciprocal $\\rho$.",
              "problem": "What are the curvature $\\kappa$ and radius of curvature $\\rho$ of a straight line (or at an inflection point), and what exponent sits on $[1 + (y')^2]$?",
              "answer": "**$\\kappa = 0$** and **$\\rho = \\infty$**; the denominator exponent is **$3/2$** (not $1/2$)."
            },
            {
              "term": "Critical Point vs. Inflection Point (f'' = 0 Is Not Enough!)",
              "tag": "Derivative Trap",
              "meaning": "A **local extremum** occurs where $f'$ changes sign; an **inflection point** occurs ONLY where **$f''$ actually changes sign** (concavity flips from up to down or down to up). Simply solving $f''(c) = 0$ does NOT prove an inflection point.",
              "application": "Used when analyzing power-transfer curves or thermal-runaway curves to pinpoint where the rate of rise stops accelerating and begins leveling off.",
              "twist": "Classic counterexample: for $f(x) = x^4$, both $f'(0) = 0$ and $f''(0) = 0$, yet $f''(x) = 12x^2 > 0$ on BOTH sides of $0$—making $(0, 0)$ a **local minimum**, not an inflection point.",
              "problem": "Does $f''(c) = 0$ guarantee an inflection point at $x = c$? Give a one-term counterexample.",
              "answer": "**No**—$f''$ must **change sign** across $c$. For $f(x) = x^4$, $f''(0) = 0$ yet $f''(x) = 12x^2 > 0$ on both sides, so $(0, 0)$ is a local minimum."
            },
            {
              "term": "Wallis's Formula: The Even-Even α = π/2 Rule",
              "tag": "Integration Shortcut",
              "meaning": "Wallis's formula evaluates $\\int_0^{\\pi/2}\\sin^m x\\cos^n x\\,dx$ using descending-by-$2$ products times an end multiplier $\\alpha$. That multiplier is **$\\alpha = \\pi/2$ ONLY when BOTH $m$ and $n$ are even** (remember $0$ is even); if EITHER exponent is odd, **$\\alpha = 1$**.",
              "application": "Rapidly computes root-mean-square (RMS) values, alternating-current (AC) average power integrals, and Fourier harmonics of sine and cosine powers without repeated half-angle expansions.",
              "twist": "Always check the integration limits first: Wallis's Formula requires exact bounds **$[0, \\pi/2]$**. Over $[0, \\pi]$, even powers double ($2\\times$), while odd powers of $\\cos x$ cancel cleanly to **$0$**.",
              "problem": "When evaluating $\\int_0^{\\pi/2} \\sin^m x \\cos^n x\\,dx$ with Wallis's Formula, when is the end multiplier $\\alpha = \\pi/2$ versus $\\alpha = 1$?",
              "answer": "**$\\alpha = \\pi/2$** ONLY when **both $m$ and $n$ are even** (remember $0$ is even); if either is odd, **$\\alpha = 1$**."
            },
            {
              "term": "Disk/Washer vs. Cylindrical Shell: Strip Orientation Rule",
              "tag": "Volume Choice",
              "meaning": "Match the rectangular strip to the rotation axis: a strip **perpendicular** to the axis sweeps out a flat **Disk or Washer** ($\\pi\\int(R^2 - r^2)$), while a strip **parallel** to the axis sweeps out a hollow **Cylindrical Shell** ($2\\pi\\int r\\,h$).",
              "application": "Both methods always yield the exact same volume for the same solid, so picking the orientation that keeps a single clean function avoids splitting integrals or inverting quadratics.",
              "twist": "Never write $(R - r)^2$ for a washer (it is always $R^2 - r^2$), and when revolving around a shifted line such as $x = 3$, measure the radius from $x = 3$ (that is, $3 - x$), NOT from the $y$-axis!",
              "problem": "How do you decide instantly whether a rectangular strip builds a **Disk/Washer** versus a **Cylindrical Shell**, and what is the classic Washer algebra trap?",
              "answer": "Strip **perpendicular** to the axis gives **Disk/Washer** ($\\pi\\int(R^2 - r^2)$); strip **parallel** to the axis gives **Cylindrical Shell** ($2\\pi\\int r\\,h$). Never write $(R - r)^2$ in place of $R^2 - r^2$."
            },
            {
              "term": "Pappus's Theorems & the Non-Crossing Axis Condition",
              "tag": "Apr 2025 Board",
              "meaning": "**Pappus's First Theorem** ($S = 2\\pi\\bar{r}L$) and **Second Theorem** ($V = 2\\pi\\bar{r}A$) turn revolved surface areas and volumes into single multiplications using the centroid's perpendicular distance $\\bar{r}$ to the axis—provided the axis lies completely **outside** (or just tangent to) the curve or region.",
              "application": "Solves torus problems (such as revolving $x^2 + y^2 + 6x + 4y + 12 = 0$ about an external line) in seconds: complete the square for center $(-3, -2)$ and radius $r = 1$, find point-to-line distance $\\bar{r}$, and multiply $2\\pi\\bar{r}(\\pi r^2)$.",
              "twist": "Two classic slips: (1) applying Pappus when the axis cuts **through** the shape's interior (invalid!), and (2) plugging the **diameter** instead of the radius into $A = \\pi r^2$.",
              "problem": "Contrast Pappus's First vs. Second Theorem and state the geometric restriction on the axis of revolution.",
              "answer": "**First:** surface area $S = 2\\pi\\bar{r}L$ (wire centroid); **Second:** volume $V = 2\\pi\\bar{r}A$ (area centroid). The axis must **not cut through** the interior of the curve or region."
            },
            {
              "term": "Strongest Beam (y = √2 x) vs. Stiffest Beam (y = √3 x)",
              "tag": "Diff Calc 04",
              "meaning": "When cutting a rectangular timber beam of width $x$ and depth $y$ from a circular log of diameter $D$ ($x^2 + y^2 = D^2$): **bending strength** is proportional to $x y^2$ and peaks at **$y = \\sqrt{2}\\,x$**; **stiffness** (resistance to sagging) is proportional to $x y^3$ and peaks at **$y = \\sqrt{3}\\,x$**; and **cross-sectional area** ($xy$) peaks at a **square** ($y = x$).",
              "application": "Directly featured in Differential Calculus optimization notes and structural timber or mechanical beam sizing.",
              "twist": "Keep all three powers locked in with one pattern: Area $x y^1 \\to y = \\sqrt{1}\\,x$; Strength $x y^2 \\to y = \\sqrt{2}\\,x$; Stiffness $x y^3 \\to y = \\sqrt{3}\\,x$—the exponent on $y$ literally sits inside the square root!",
              "problem": "From a circular log of diameter $D$, state the optimal depth-to-width ratio $y/x$ for maximum **area**, **bending strength** ($\\propto xy^2$), and **stiffness** ($\\propto xy^3$).",
              "answer": "Area: **$y = x$** ($\\sqrt{1}$); Strength: **$y = \\sqrt{2}\\,x$**; Stiffness: **$y = \\sqrt{3}\\,x$**."
            },
            {
              "term": "Improper Integrals & the p-Integral Convergence Test",
              "tag": "Convergence Trap",
              "meaning": "An integral is **improper** if either a limit is $\\pm\\infty$ OR the integrand blows up to $\\infty$ at a vertical asymptote inside $[a, b]$. For the infinite tail $\\int_1^\\infty \\frac{dx}{x^p}$, the integral **converges** (finite area) if and only if **$p > 1$**, and diverges for $p \\le 1$. Near zero, $\\int_0^1 \\frac{dx}{x^p}$ reverses direction: it converges if and only if **$p < 1$**.",
              "application": "Determines whether the total energy of a decaying electrical pulse ($\\int_0^\\infty v^2(t)\\,dt$) or a Laplace transform integral stays finite.",
              "twist": "Watch for hidden vertical asymptotes inside finite bounds! For instance, $\\int_{-1}^{1} \\frac{dx}{x^2}$ looks ordinary at first glance, yet blows up at $x = 0$ and **diverges** to $+\\infty$—blindly evaluating $[-1/x]_{-1}^1 = -2$ produces a nonsensical negative area.",
              "problem": "For which exponents $p$ does $\\int_1^\\infty \\frac{dx}{x^p}$ converge versus $\\int_0^1 \\frac{dx}{x^p}$, and why is $\\int_{-1}^{1} \\frac{dx}{x^2} = -2$ wrong?",
              "answer": "$\\int_1^\\infty x^{-p}\\,dx$ converges if and only if **$p > 1$**; $\\int_0^1 x^{-p}\\,dx$ converges if and only if **$p < 1$**. $\\int_{-1}^1 x^{-2}\\,dx$ has a vertical asymptote at $x = 0$ and **diverges** to $+\\infty$."
            },
            {
              "term": "Parabolic Spandrel Shortcut (Area & Centroid of y = kxⁿ)",
              "tag": "Centroid Speedhack",
              "meaning": "For the spandrel region beneath $y = kx^n$ from $x = 0$ to $x = b$ (reaching height $h = kb^n$): Area $= \\frac{bh}{n + 1}$, horizontal centroid **$\\bar{x} = \\frac{n + 1}{n + 2}b$**, and vertical centroid **$\\bar{y} = \\frac{n + 1}{4n + 2}h$**. For a standard parabola ($n = 2$), that immediately gives $A = \\frac{1}{3}bh$, $\\bar{x} = \\frac{3}{4}b$, and $\\bar{y} = \\frac{3}{10}h$.",
              "application": "Verifies Calculus centroid integrals and Statics distributed-load problems (triangle $n = 1$: $A = \\frac{1}{2}bh$, $\\bar{x} = \\frac{2}{3}b$, $\\bar{y} = \\frac{1}{3}h$; parabola $n = 2$: $\\bar{x} = \\frac{3}{4}b$, $\\bar{y} = \\frac{3}{10}h$) in seconds.",
              "twist": "Confirm that the vertex sits at the **origin** $(0, 0)$ and that you are measuring the lower **spandrel** under $y = kx^n$, NOT the complementary upper parabolic segment (whose area is $\\frac{2}{3}bh$ and $\\bar{x} = \\frac{3}{8}b$ from the vertex).",
              "problem": "For the spandrel under $y = kx^2$ from $x = 0$ to $x = b$ (height $h$), state its area $A$ and centroid $(\\bar{x}, \\bar{y})$.",
              "answer": "**$A = \\frac{1}{3}bh$**, **$\\bar{x} = \\frac{3}{4}b$**, **$\\bar{y} = \\frac{3}{10}h$** (setting $n = 2$ in $\\frac{bh}{n+1}$, $\\frac{n+1}{n+2}b$, and $\\frac{n+1}{4n+2}h$)."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
