window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-numerical",
  "subject": "Mathematics",
  "code": "Numerical",
  "title": "Numerical Methods",
  "subtitle": "Root-finding, linear systems, interpolation, numerical integration, and ODE solvers—with method selection, convergence conditions, error tradeoffs, and failure cases.",
  "examTag": "Mathematics Reference",
  "readMinutes": 27,
  "practiceHash": "#/Mathematics/Numerical%20Methods",
  "intro": "Numerical Methods makes up 15% of REE Mathematics. Knowing which solver fits the problem, when it is guaranteed to converge, and how it fails matters just as much as cranking out iterations. Every page starts with a check problem and unfolds the exact formula, convergence rule, and trap.",
  "sections": [
    {
      "id": "num-errors",
      "heading": "1. Errors, Precision & When to Stop Iterating",
      "lead": "Because numerical methods approximate answers, you need a clear way to measure how close you are and know when it is safe to stop.",
      "blocks": [
        {
          "type": "concept",
          "title": "True Error, Iterative Error & Scarborough Stopping Rule",
          "body": "If you know the exact answer, you measure **True Relative Error ($\\varepsilon_t$)**. In real problems where you do not know the exact answer yet, you compare your newest guess against your previous guess (**Approximate Relative Error, $\\varepsilon_a$**) and stop once $\\varepsilon_a$ drops below Scarborough's cutoff $\\varepsilon_s$ for $n$ trusted significant digits.",
          "formulas": [
            {
              "label": "True Error & True Percent Relative Error",
              "eq": "\\begin{aligned} E_t &= x_{\\text{true}} - x_{\\text{approx}} \\\\ \\varepsilon_t &= \\left|\\frac{x_{\\text{true}} - x_{\\text{approx}}}{x_{\\text{true}}}\\right| \\times 100\\% \\end{aligned}",
              "vars": [
                [
                  "$E_t$",
                  "true error (exact value minus your approximation)"
                ],
                [
                  "$\\varepsilon_t$",
                  "true percent relative error (sizes the miss compared to the true answer)"
                ],
                [
                  "$x_{\\text{true}}$",
                  "exact analytical or benchmark value"
                ],
                [
                  "$x_{\\text{approx}}$",
                  "numerical or measured estimate"
                ]
              ],
              "steps": [
                "Subtract your estimate from the exact value: $E_t = x_{\\text{true}} - x_{\\text{approx}}$.",
                "Divide $|E_t|$ by $|x_{\\text{true}}|$ so a `1 cm` miss on a bridge feels tiny compared to a `1 cm` miss on a microchip.",
                "Multiply by `100%` to express the miss as a percentage."
              ],
              "variations": [
                "**Signed relative error:** Drop the absolute value bars if the problem asks whether you overestimated (`-`) or underestimated (`+`).",
                "**Tolerance band:** Given max allowed $\\varepsilon_t$, acceptable answers lie inside $x_{\\text{true}}(1 \\pm \\varepsilon_t/100)$.",
                "**Step-size tradeoff:** Shrinking step size $h$ lowers **truncation error**, but too-tiny $h$ makes **round-off error** spike!"
              ],
              "example": "Exact length is $10.00\\text{ cm}$ and a numerical model gives $9.95\\text{ cm}$: $E_t = 10.00 - 9.95 = 0.05\\text{ cm}$, and $\\varepsilon_t = |0.05 / 10.00| \\times 100\\% = 0.50\\%$.",
              "trap": "Always divide by **$x_{\\text{true}}$** in the denominator—never divide by $x_{\\text{approx}}$!",
              "problem": "An exact wire length is $10.00\\text{ cm}$ and a numerical model predicts $9.95\\text{ cm}$. Find true error $E_t$ and true percent relative error $\\varepsilon_t$.",
              "answer": "**$E_t = 0.05\\text{ cm}$**, **$\\varepsilon_t = 0.50\\%$**",
              "walkthrough": "Subtract $E_t = 10.00 - 9.95 = 0.05\\text{ cm}$, then divide by the **exact** value $10.00$: $\\varepsilon_t = |0.05/10.00| \\times 100\\% = 0.50\\%$."
            },
            {
              "label": "Approximate Relative Error & Scarborough Stopping Rule",
              "eq": "\\begin{aligned} \\varepsilon_a &= \\left|\\frac{x_{\\text{new}} - x_{\\text{old}}}{x_{\\text{new}}}\\right| \\times 100\\% \\\\ \\varepsilon_s &= 0.5 \\times 10^{2 - n}\\% \\end{aligned}",
              "vars": [
                [
                  "$\\varepsilon_a$",
                  "approximate percent relative error between two back-to-back guesses"
                ],
                [
                  "$x_{\\text{new}}, x_{\\text{old}}$",
                  "current iteration guess and previous iteration guess"
                ],
                [
                  "$\\varepsilon_s$",
                  "Scarborough stopping threshold (%)"
                ],
                [
                  "$n$",
                  "number of guaranteed correct significant figures"
                ]
              ],
              "steps": [
                "Plug required significant figures $n$ into $\\varepsilon_s = 0.5 \\times 10^{2 - n}\\%$ to get your cutoff.",
                "After each iteration, compute $\\varepsilon_a = |(x_{\\text{new}} - x_{\\text{old}})/x_{\\text{new}}| \\times 100\\%$.",
                "Keep iterating until **$\\varepsilon_a < \\varepsilon_s$**, then stop!"
              ],
              "variations": [
                "**Handy benchmarks:** $n = 2 \\to 0.5\\%$, $n = 3 \\to 0.05\\%$, $n = 4 \\to 0.005\\%$.",
                "**Finding guaranteed sig figs from $\\varepsilon_a$:** Pick the largest integer $n$ whose $0.5 \\times 10^{2-n}\\%$ is still greater than $\\varepsilon_a$.",
                "**Zero-root fallback:** If $x_{\\text{new}}$ approaches `0`, check absolute change $|x_{\\text{new}} - x_{\\text{old}}|$ instead so you do not divide by `0`."
              ],
              "example": "For $n = 3$ significant figures, cutoff $\\varepsilon_s = 0.5 \\times 10^{2-3}\\% = 0.05\\%$. If $x_{\\text{old}} = 1.4167$ and $x_{\\text{new}} = 1.4142$, then $\\varepsilon_a = |1.4142 - 1.4167|/1.4142 \\times 100\\% = 0.177\\% > 0.05\\%$—so run one more step!",
              "trap": "Always divide by **$x_{\\text{new}}$** (your latest guess), NOT $x_{\\text{old}}$!",
              "problem": "You need $n = 3$ guaranteed significant figures. Compute Scarborough's cutoff $\\varepsilon_s$, then check whether iterates $x_{\\text{old}} = 1.4167$ and $x_{\\text{new}} = 1.4142$ can stop.",
              "answer": "**$\\varepsilon_s = 0.05\\%$**, **$\\varepsilon_a = 0.177\\%$** $\\implies$ **Keep iterating** ($0.177\\% > 0.05\\%$).",
              "walkthrough": "Cutoff $\\varepsilon_s = 0.5 \\times 10^{2-3}\\% = 0.05\\%$. Approximate error divides by $x_{\\text{new}}$: $\\varepsilon_a = |1.4142 - 1.4167|/1.4142 \\times 100\\% = 0.177\\% > 0.05\\%$."
            }
          ],
          "bullets": [
            "**Truncation Error:** Error caused by chopping off an infinite math process early (like cutting off a Taylor series or taking a finite step size $h$).",
            "**Round-Off Error:** Error caused because computers only store a fixed number of decimal digits. **Key tradeoff:** shrinking step size $h$ cuts truncation error, **but** making $h$ too tiny makes round-off error blow up!"
          ]
        }
      ]
    },
    {
      "id": "num-roots",
      "heading": "2. Root-Finding Methods for $f(x) = 0$",
      "lead": "Finding a 'root' simply means finding the value of $x$ where a curve crosses zero ($f(x) = 0$). **Bracketing** methods trap the crossing between two sides (safe, slow); **Open** methods shoot forward from guesses (much faster, can miss).",
      "blocks": [
        {
          "type": "concept",
          "title": "Bracketing Methods: Bisection & False Position (Regula Falsi)",
          "body": "Both start with a lower guess $x_l$ and an upper guess $x_u$ where $f(x_l)$ and $f(x_u)$ have **opposite signs** ($f(x_l)f(x_u) < 0$), guaranteeing a crossing sits between them. **Bisection** simply cuts the interval in half every turn. **False Position** draws a straight line between the two endpoints and picks where that line hits zero.",
          "formulas": [
            {
              "label": "Bisection Method & Maximum Error Bound",
              "eq": "\\begin{aligned} x_r &= \\frac{x_l + x_u}{2} \\\\ E_{\\max} &= \\frac{x_u - x_l}{2^k} \\end{aligned}",
              "vars": [
                [
                  "$x_l, x_u$",
                  "lower and upper bracket guesses trapping the root ($f(x_l)f(x_u) < 0$)"
                ],
                [
                  "$x_r$",
                  "midpoint root estimate inside the bracket"
                ],
                [
                  "$E_{\\max}$",
                  "worst-case remaining bracket width after $k$ cuts"
                ],
                [
                  "$k$",
                  "number of bisection steps completed"
                ]
              ],
              "steps": [
                "Check that $f(x_l)$ and $f(x_u)$ have **opposite signs** ($f(x_l)f(x_u) < 0$).",
                "Compute midpoint $x_r = (x_l + x_u)/2$ and evaluate $f(x_r)$.",
                "Keep the half where the sign still flips: if $f(x_l)f(x_r) < 0$ set $x_u = x_r$; otherwise set $x_l = x_r$.",
                "Repeat until error drops below tolerance (or use $E_{\\max}$ to count required steps upfront)."
              ],
              "variations": [
                "**Finding required iterations $k$:** Set $(x_u - x_l)/2^k \\le \\Delta x \\implies k \\ge \\log_2\\!\\left(\\frac{x_u - x_l}{\\Delta x}\\right)$, and ALWAYS round $k$ **up**.",
                "**Guaranteed convergence:** Slow (**linear**—halves error each turn), but NEVER diverges on a continuous curve.",
                "**Multiple roots:** If a curve touches zero without crossing (like $x^2 = 0$), Bisection cannot bracket it."
              ],
              "example": "Solve $f(x) = x^2 - 2 = 0$ on $[1, 2]$ ($f(1)=-1, f(2)=+2$): midpoint $x_r = 1.5$ gives $f(1.5) = +0.25 > 0$, so the new bracket is $[1, 1.5]$. To guarantee $E_{\\max} \\le 0.01$ from width $1$, you need $k \\ge \\log_2(1/0.01) = 6.64 \\implies 7$ steps ($E_{\\max} = 0.0078$).",
              "trap": "Always verify opposite signs $f(x_l)f(x_u) < 0$ first—if both ends have the same sign, the bracket fails!",
              "problem": "Using Bisection on $[1, 3]$ (initial width $2$), what is the **minimum number of iterations** $k$ needed to guarantee bracket error $\\le 10^{-3}$?",
              "answer": "**$11$ iterations** (since $\\log_2(2 / 10^{-3}) = \\log_2(2000) \\approx 10.97 \\implies 11$).",
              "walkthrough": "Set $(x_u - x_l)/2^k \\le 10^{-3} \\implies 2^k \\ge 2000$. Because $2^{10} = 1024 < 2000 < 2048 = 2^{11}$, you must round **up** to $k = 11$ iterations."
            },
            {
              "label": "False Position Method (Regula Falsi)",
              "eq": "x_r = x_u - \\frac{f(x_u)(x_l - x_u)}{f(x_l) - f(x_u)}",
              "vars": [
                [
                  "$x_l, x_u$",
                  "lower and upper bracket endpoints with opposite signs"
                ],
                [
                  "$f(x_l), f(x_u)$",
                  "function heights at the two bracket ends"
                ],
                [
                  "$x_r$",
                  "point where the straight line connecting $(x_l, f(x_l))$ and $(x_u, f(x_u))$ crosses zero"
                ]
              ],
              "steps": [
                "Verify $f(x_l)$ and $f(x_u)$ have opposite signs.",
                "Plug $x_l, x_u, f(x_l), f(x_u)$ into the straight-line crossing formula for $x_r$.",
                "Evaluate $f(x_r)$ and replace whichever endpoint shares the **same sign** as $f(x_r)$."
              ],
              "variations": [
                "**Symmetric algebra form:** $x_r = \\dfrac{x_l f(x_u) - x_u f(x_l)}{f(x_u) - f(x_l)}$ gives the exact same value.",
                "**Modified False Position:** Halves $f$ at an endpoint that stays stuck twice in a row to break slow crawling.",
                "**Speed vs. Bisection:** Usually much faster than Bisection on gently curved functions, while staying safely bracketed."
              ],
              "example": "For $f(x) = x^2 - 2$ on $[1, 2]$ ($f(1) = -1, f(2) = 2$): $x_r = 2 - \\dfrac{2(1 - 2)}{-1 - 2} = 2 - \\dfrac{-2}{-3} = 1.3333$ (closer to $\\sqrt{2} = 1.4142$ than Bisection's $1.5$!).",
              "trap": "When a curve bends sharply on one side, one endpoint can get pinned and False Position can crawl even slower than Bisection!",
              "problem": "Apply one False Position step to $f(x) = x^2 - 2$ on $[1, 2]$ ($f(1) = -1, f(2) = +2$), and name the classic failure case where False Position becomes slower than Bisection.",
              "answer": "**$x_r = 1.3333$**; False Position **stalls (pins one endpoint)** on strongly curved functions.",
              "walkthrough": "$x_r = 2 - \\frac{2(1 - 2)}{-1 - 2} = 2 - \\frac{2}{3} = 1.3333$. If $f(x)$ curves sharply, one bracket end never moves and convergence crawls linearly with a large factor."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Open Methods: Fixed-Point, Newton-Raphson & Secant",
          "body": "Open methods do not trap the root—they project straight toward it. **Newton-Raphson** is the superstar: it rides the tangent slope straight down to zero and roughly **doubles the number of correct digits every step** (**quadratic convergence**). **Secant** mimics Newton-Raphson when the derivative $f'(x)$ is too messy to compute.",
          "formulas": [
            {
              "label": "1. Simple Fixed-Point Iteration",
              "eq": "x_{i+1} = g(x_i) \\quad (\\text{converges if } |g'(x)| < 1)",
              "vars": [
                [
                  "$x_i$",
                  "current guess for the root"
                ],
                [
                  "$x_{i+1}$",
                  "next guess obtained by plugging $x_i$ into $g(x)$"
                ],
                [
                  "$g(x)$",
                  "rearranged equation written in the form $x = g(x)$"
                ],
                [
                  "$g'(x)$",
                  "derivative of $g(x)$ (must satisfy $|g'(x)| < 1$ near the root!)"
                ]
              ],
              "steps": [
                "Rearrange $f(x) = 0$ so a single $x$ stands alone on the left: $x = g(x)$.",
                "Check the slope test $|g'(x)| < 1$ near your starting guess $x_0$.",
                "Plug $x_0$ into $g(x)$ to get $x_1$, plug $x_1$ in to get $x_2$, and repeat until $\\varepsilon_a < \\varepsilon_s$."
              ],
              "variations": [
                "**Multiple rearrangements:** The same $f(x) = 0$ can be rearranged in several ways—if one diverges ($|g'(x)| \\ge 1$), rewrite $x = g(x)$ differently!",
                "**Monotonic vs. oscillating:** $0 < g'(x) < 1$ steps smoothly from one side; $-1 < g'(x) < 0$ zigzags across the root.",
                "**Convergence speed:** Linear (error shrinks by roughly factor $|g'(x)|$ each turn)."
              ],
              "example": "Solve $e^{-x} - x = 0$ as $x = g(x) = e^{-x}$ from $x_0 = 0$: $x_1 = e^0 = 1.0$, $x_2 = e^{-1} = 0.3679$. Because $|g'(x)| = e^{-x} < 1$ near the root ($0.5671$), it converges cleanly.",
              "trap": "If $|g'(x)| \\ge 1$ near the root, your guesses will spiral AWAY from the answer—always check $|g'(x)| < 1$!",
              "problem": "For $e^{-x} - x = 0$ rearranged as $x = g(x) = e^{-x}$, compute $x_1$ and $x_2$ from $x_0 = 0$, and verify the local convergence test $|g'(x)| < 1$ near the root $0.5671$.",
              "answer": "**$x_1 = 1.0$, $x_2 = 0.3679$**; converges (oscillating) because $g'(0.5671) = -e^{-0.5671} = -0.5671$ has **$|g'| < 1$**.",
              "walkthrough": "$x_1 = e^0 = 1$, $x_2 = e^{-1} = 0.3679$. Since $-1 < g'(r) < 0$, the iterates zigzag smoothly into the root. Had $|g'(r)| > 1$, they would spiral outward."
            },
            {
              "label": "2. Newton-Raphson Method (Quadratic Convergence)",
              "eq": "x_{i+1} = x_i - \\frac{f(x_i)}{f'(x_i)}",
              "vars": [
                [
                  "$x_i$",
                  "current guess for the root"
                ],
                [
                  "$x_{i+1}$",
                  "next improved guess (where the tangent line hits zero)"
                ],
                [
                  "$f(x_i)$",
                  "function value at $x_i$"
                ],
                [
                  "$f'(x_i)$",
                  "first derivative (tangent slope) evaluated at $x_i$"
                ]
              ],
              "steps": [
                "Differentiate $f(x)$ once to get the slope formula $f'(x)$.",
                "Evaluate both $f(x_i)$ and $f'(x_i)$ at your current guess $x_i$.",
                "Subtract $f(x_i)/f'(x_i)$ from $x_i$ to get $x_{i+1}$, and repeat until $\\varepsilon_a < \\varepsilon_s$."
              ],
              "variations": [
                "**Quadratic speed:** Roughly **doubles** the number of accurate decimal places on every single iteration.",
                "**Multiple roots ($f=0$ and $f'=0$):** Speed drops to linear unless you use modified Newton $x_{i+1} = x_i - m\\,f(x_i)/f'(x_i)$.",
                "**Fast calculator trick:** Store $x_0$ as `Ans`, type `Ans - f(Ans)/f'(Ans)`, and press `=` repeatedly!"
              ],
              "example": "Find $\\sqrt{2}$ ($f(x) = x^2 - 2$, $f'(x) = 2x$) from $x_0 = 1.5$: $x_1 = 1.5 - (1.5^2 - 2)/(2 \\times 1.5) = 1.4167$ (already close to $1.4142$ in just 1 step!).",
              "trap": "Newton-Raphson blows up if $f'(x_i) = 0$ (flat horizontal tangent $\\to$ divide by zero!), near inflection points, or with a poor starting guess.",
              "problem": "Run one Newton-Raphson step on $f(x) = x^2 - 2 = 0$ starting from $x_0 = 1.5$, and list three cases where Newton-Raphson fails or loses quadratic speed.",
              "answer": "**$x_1 = 1.4167$**; fails/degrades at **$f'(x) = 0$** (divide by zero), **inflection points / cycles** (overshoot/oscillation), and **multiple roots** (drops to linear).",
              "walkthrough": "With $f'(x) = 2x$, $x_1 = 1.5 - (1.5^2 - 2)/(2 \\times 1.5) = 1.5 - 0.25/3 = 1.4167$ (true $\\sqrt{2} = 1.4142$). Near flat tangents or inflections, the tangent shoots off the root."
            },
            {
              "label": "3. Secant Method (No Derivative Needed)",
              "eq": "x_{i+1} = x_i - \\frac{f(x_i)(x_{i-1} - x_i)}{f(x_{i-1}) - f(x_i)}",
              "vars": [
                [
                  "$x_i$",
                  "most recent guess"
                ],
                [
                  "$x_{i-1}$",
                  "previous guess (Secant needs 2 initial guesses—opposite signs NOT required)"
                ],
                [
                  "$x_{i+1}$",
                  "next guess from the straight secant line"
                ],
                [
                  "$f(x_i), f(x_{i-1})$",
                  "function values at the last two guesses"
                ]
              ],
              "steps": [
                "Pick two starting guesses $x_0$ and $x_1$ near the root and find $f(x_0)$ and $f(x_1)$.",
                "Plug both points into the Secant formula to compute $x_2$.",
                "Always drop the oldest guess ($x_0$) and keep the newest two ($x_1, x_2$) for the next turn."
              ],
              "variations": [
                "**Superlinear speed:** Convergence order $\\approx 1.618$ (golden ratio)—almost as fast as Newton-Raphson without ever differentiating!",
                "**Modified Secant:** Uses 1 guess $x_i$ plus a tiny nudge $\\delta x_i$ to estimate the slope.",
                "**Key difference vs. False Position:** Identical formula, EXCEPT Secant always drops the oldest point without checking signs."
              ],
              "example": "Solve $f(x) = x^2 - 2 = 0$ with $x_0 = 1.0$ ($f=-1$) and $x_1 = 1.5$ ($f=0.25$): $x_2 = 1.5 - \\dfrac{0.25(1.0 - 1.5)}{-1 - 0.25} = 1.5 - 0.1 = 1.4000$.",
              "trap": "Because Secant does NOT keep the root trapped between opposite signs, bad starting points can cause it to diverge—if $f(x_{i-1}) \\approx f(x_i)$, you risk dividing by zero!",
              "problem": "Run one Secant step on $f(x) = x^2 - 2 = 0$ from $x_0 = 1.0$ ($f=-1$) and $x_1 = 1.5$ ($f=0.25$), and state its main practical advantage over Newton-Raphson.",
              "answer": "**$x_2 = 1.4000$**; main advantage: **requires no analytical derivative $f'(x)$** while still achieving superlinear order $\\phi \\approx 1.618$.",
              "walkthrough": "$x_2 = 1.5 - \\frac{0.25(1.0 - 1.5)}{-1 - 0.25} = 1.5 - 0.1 = 1.4000$. Unlike False Position, Secant always keeps the two newest points without checking sign changes."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Root-Finding Method Selector: Speed, Inputs & Classic Failure Cases",
          "headers": [
            "Method",
            "Inputs & Convergence Order",
            "Guaranteed?",
            "Main Failure Case / When to Switch"
          ],
          "rows": [
            [
              "**Bisection**",
              "Sign-changing bracket $[x_l, x_u]$; Linear ($p = 1$, halves width each step).",
              "Yes (continuous, $f(x_l)f(x_u)<0$)",
              "Slow; cannot bracket even-multiplicity tangent roots like $(x - 2)^2 = 0$ where sign never flips."
            ],
            [
              "**False Position**",
              "Sign-changing bracket; Linear (often faster than Bisection).",
              "Yes (bracketed)",
              "**Endpoint stalling** on strongly convex/concave curves—one endpoint stays pinned while the other crawls."
            ],
            [
              "**Newton-Raphson**",
              "1 guess $x_0$ + analytical $f'(x)$; **Quadratic ($p = 2$)** near simple root.",
              "No (open)",
              "Fails if $f'(x) = 0$ (divide by zero), overshoots near inflection points, oscillates in cycles, or slows to linear at multiple roots."
            ],
            [
              "**Secant**",
              "2 guesses $x_0, x_1$, **no $f'(x)$**; Superlinear ($p \\approx 1.618$).",
              "No (open)",
              "Best when $f'(x)$ is messy/unavailable; can diverge or suffer $f(x_i) \\approx f(x_{i-1})$ cancellation."
            ],
            [
              "**Fixed-Point**",
              "1 guess $x_0$, $x = g(x)$; Linear with factor $|g'(r)|$.",
              "Only if $|g'(x)| < 1$",
              "Spirals outward whenever $|g'(r)| > 1$—rearrange $f(x) = 0$ into a gentler $g(x)$."
            ]
          ],
          "problem": "Why might an engineer choose **Secant** over **Newton-Raphson**, and why might they fall back to **Bisection** instead of either?",
          "answer": "Choose **Secant** when $f'(x)$ is costly or unavailable (retaining $\\phi \\approx 1.618$ superlinear speed); fall back to **Bisection** when reliability matters most because a sign-changing bracket on a continuous curve is **guaranteed to converge**.",
          "walkthrough": "Open methods (Newton-Raphson and Secant) are much faster near a simple root, but both can diverge from poor initial guesses or flat slopes. Bisection trades speed for guaranteed bracketed convergence."
        }
      ]
    },
    {
      "id": "num-linear",
      "heading": "3. Systems of Linear Equations ($Ax = b$)",
      "lead": "Solving several linked linear equations at once (like mesh or nodal voltages in a power grid) uses either exact **Direct** elimination or step-by-step **Iterative** solvers.",
      "blocks": [
        {
          "type": "concept",
          "title": "Direct Solvers, Pivoting, Ill-Conditioning & Least Squares",
          "body": "Direct methods eliminate unknowns cleanly in a fixed number of algebra steps. When you have more equations than unknowns (**overdetermined**), exact solutions rarely exist, so **Least Squares** finds the closest compromise.",
          "formulas": [
            {
              "label": "LU Decomposition (Factor Once, Solve Many Times)",
              "eq": "\\begin{aligned} A &= LU \\\\ Ly &= b \\;\\longrightarrow\\; Ux = y \\end{aligned}",
              "vars": [
                [
                  "$A$",
                  "square coefficient matrix of the linear system $Ax = b$"
                ],
                [
                  "$L$",
                  "Lower triangular matrix (zeros above the main diagonal)"
                ],
                [
                  "$U$",
                  "Upper triangular matrix (zeros below the main diagonal)"
                ],
                [
                  "$y$",
                  "intermediate helper vector solved by forward substitution"
                ],
                [
                  "$x, b$",
                  "unknown answer vector and right-hand load vector"
                ]
              ],
              "steps": [
                "Factor matrix $A$ into $L$ (the elimination multipliers) and $U$ (the row-echelon result).",
                "Solve $Ly = b$ from top row down (**forward substitution**).",
                "Solve $Ux = y$ from bottom row up (**back substitution**) to get final $x$."
              ],
              "variations": [
                "**Multiple load vectors $b_1, b_2, \\dots$:** Factor $A = LU$ just ONCE, then quickly re-run forward/back substitution for every new $b$!",
                "**Doolittle vs. Crout:** Doolittle puts `1`s on $L$'s diagonal; Crout puts `1`s on $U$'s diagonal.",
                "**Cholesky ($A = L L^T$):** Cuts work in half for symmetric positive-definite matrices (like power-grid conductance matrices)."
              ],
              "example": "Given $L = \\begin{bmatrix}1 & 0 \\\\ 2 & 1\\end{bmatrix}$, $U = \\begin{bmatrix}2 & 1 \\\\ 0 & 3\\end{bmatrix}$, $b = \\begin{bmatrix}5 \\\\ 16\\end{bmatrix}$: forward solve $y_1 = 5$, $2(5) + y_2 = 16 \\implies y_2 = 6$; back solve $3x_2 = 6 \\implies x_2 = 2.0$, $2x_1 + 2 = 5 \\implies x_1 = 1.5$.",
              "trap": "Always apply **partial pivoting** (swapping the largest-magnitude entry onto the diagonal) during elimination to avoid divide-by-zero and cut round-off error!",
              "problem": "Given $L = \\begin{bmatrix}1 & 0 \\\\ 2 & 1\\end{bmatrix}$, $U = \\begin{bmatrix}2 & 1 \\\\ 0 & 3\\end{bmatrix}$, and $b = \\begin{bmatrix}5 \\\\ 16\\end{bmatrix}$, solve $Ax = b$ via $Ly = b$ then $Ux = y$, and explain why LU beats repeated Gaussian elimination for multiple load vectors $b$.",
              "answer": "**$x_1 = 1.5,\\; x_2 = 2.0$**; you factor $A = LU$ **once** ($O(n^3)$) and reuse it in $O(n^2)$ for every new $b$.",
              "walkthrough": "Forward solve $Ly = b$: $y_1 = 5$, $2(5) + y_2 = 16 \\implies y_2 = 6$. Back solve $Ux = y$: $3x_2 = 6 \\implies x_2 = 2.0$, $2x_1 + 2 = 5 \\implies x_1 = 1.5$."
            },
            {
              "label": "Least-Squares Normal Equations (Overdetermined Systems m > n)",
              "eq": "A^T A x = A^T b",
              "vars": [
                [
                  "$A$",
                  "tall rectangular matrix with more equations ($m$) than unknowns ($n$)"
                ],
                [
                  "$A^T$",
                  "transpose of $A$ (rows and columns swapped)"
                ],
                [
                  "$x$",
                  "best-fit unknown vector minimizing squared residual error $\\|Ax - b\\|^2$"
                ],
                [
                  "$b$",
                  "vector of observed right-hand measurements"
                ]
              ],
              "steps": [
                "Write all $m$ equations in matrix form $Ax = b$ (where $m > n$).",
                "Multiply both sides on the left by $A^T$ to produce a small square $n \\times n$ system $(A^T A)x = A^T b$.",
                "Solve that square system using Gaussian elimination or matrix inversion."
              ],
              "variations": [
                "**Direct formula:** $x = (A^T A)^{-1} A^T b$ whenever columns of $A$ are independent.",
                "**Polynomial curve fitting:** Build columns $[1, x_i, x_i^2, \\dots]$ in $A$ to fit any degree-$d$ polynomial!",
                "**Weighted Least Squares:** Insert diagonal weight matrix $W$ to trust accurate sensors more: $A^T W A x = A^T W b$."
              ],
              "example": "Three noisy readings of one unknown constant voltage $x$ give $x \\approx 10, 12, 14$: $A = [1, 1, 1]^T$, $b = [10, 12, 14]^T \\implies A^T A = [3]$ and $A^T b = [36]$, so $x = 36/3 = 12.0\\text{ V}$ (the plain average!).",
              "trap": "Never try to invert rectangular matrix $A$ directly—you MUST multiply by $A^T$ first so $A^T A$ becomes square!",
              "problem": "Three noisy measurements of one constant voltage $x$ give $10, 12, 14\\text{ V}$. Set up $A^T A x = A^T b$ and find the least-squares estimate $x$.",
              "answer": "**$x = 12.0\\text{ V}$** (minimizes sum of squared residuals $\\|Ax - b\\|^2$).",
              "walkthrough": "With $A = [1, 1, 1]^T$ and $b = [10, 12, 14]^T$, $A^T A = [3]$ and $A^T b = [36]$, giving $x = 36/3 = 12.0\\text{ V}$."
            }
          ],
          "bullets": [
            "**Gaussian Elimination:** Zeroes out everything below the diagonal (forward elimination), then solves from the bottom row up (back substitution). **Partial Pivoting** swaps rows to put the **largest-magnitude** number on the diagonal—preventing divide-by-zero and cutting round-off error.",
            "**Gauss-Jordan:** Keeps eliminating both above and below the diagonal until you get the plain identity matrix.",
            "**Ill-Conditioned System:** A system with a huge **condition number** (determinant tiny compared to matrix size), meaning a tiny $0.1\\%$ change in an input causes a massive swing in the answer."
          ]
        },
        {
          "type": "concept",
          "title": "Iterative Solvers for Huge Systems: Jacobi, Gauss-Seidel & Relaxation (SOR)",
          "body": "For huge mostly-zero matrices (like a 500-bus power grid), guessing an answer and refining row by row is far faster than elimination. **Jacobi** calculates all new values using ONLY the **previous** turn's numbers. **Gauss-Seidel** plugs in each newly updated variable **immediately** on the very same turn—so it converges faster and uses half the memory!",
          "formulas": [
            {
              "label": "Iterative Convergence: Spectral Radius ρ(T) < 1 vs. Sufficient Guarantees",
              "eq": "\\begin{aligned} \\text{Exact (Necessary \\& Sufficient):} &\\quad \\rho(T) < 1 \\\\ \\text{Sufficient Guarantee 1 (SDD):} &\\quad |a_{ii}| > \\sum_{j \\ne i} |a_{ij}| \\\\ \\text{Sufficient Guarantee 2 (GS):} &\\quad A \\text{ Symmetric Positive Definite (SPD)} \\end{aligned}",
              "vars": [
                [
                  "$\\rho(T) < 1$",
                  "spectral radius (largest $|\\lambda_i|$ of iteration matrix $T$): **exact necessary and sufficient** condition for convergence from any starting guess"
                ],
                [
                  "$|a_{ii}| > \\sum_{j \\ne i}|a_{ij}|$",
                  "strict diagonal dominance (SDD): **sufficient** guarantee for BOTH Jacobi and Gauss-Seidel"
                ],
                [
                  "SPD ($A = A^T, x^T A x > 0$)",
                  "Symmetric Positive Definite: **sufficient** guarantee for Gauss-Seidel (Ostrowski–Reich theorem) and SOR ($0 < \\lambda < 2$)"
                ]
              ],
              "steps": [
                "For each row $i$, take the absolute value of the diagonal number $|a_{ii}|$.",
                "Add up the absolute values of every OTHER coefficient in that same row.",
                "If $|a_{ii}|$ is strictly larger in every row, rearrange each row to solve for its diagonal unknown and iterate!"
              ],
              "variations": [
                "**Sufficient vs. Necessary trap:** Failing strict diagonal dominance does NOT prove divergence—check whether $A$ is SPD or compute $\\rho(T) < 1$ (or swap rows first!).",
                "**Row swapping:** Reordering equations to put the largest coefficient in each row on the diagonal often creates strict diagonal dominance in seconds.",
                "**Jacobi vs. Gauss-Seidel:** Jacobi uses only old values from the previous round; Gauss-Seidel substitutes each brand-new value immediately."
              ],
              "example": "System $5x_1 - x_2 = 9$ and $x_1 + 4x_2 = 10$: Row 1 has $|5| > |-1|$ and Row 2 has $|4| > |1|$ (strictly dominant!). One Gauss-Seidel step from $(0, 0)$: $x_1 = (9 + 0)/5 = 1.8$, then immediately use $1.8$ for $x_2 = (10 - 1.8)/4 = 2.05$.",
              "trap": "Never claim strict diagonal dominance is **necessary** for Gauss-Seidel—both SDD and SPD are **sufficient guarantees**, while **$\\rho(T_{\\text{GS}}) < 1$** is the true necessary-and-sufficient criterion!",
              "problem": "Check whether $5x_1 - x_2 = 9$ and $x_1 + 4x_2 = 10$ is strictly diagonally dominant, run **one Gauss-Seidel step** from $(0, 0)$, and state the **exact necessary-and-sufficient** convergence condition.",
              "answer": "Yes ($|5|>|-1|, |4|>|1|$); **$x_1^{(1)} = 1.8,\\; x_2^{(1)} = 2.05$**; exact necessary-and-sufficient condition is spectral radius **$\\rho(T_{\\text{GS}}) < 1$** (strict diagonal dominance and SPD are **sufficient** guarantees).",
              "walkthrough": "Row 1 gives $x_1 = (9 + 0)/5 = 1.8$. Gauss-Seidel plugs $x_1 = 1.8$ immediately into Row 2: $x_2 = (10 - 1.8)/4 = 2.05$. Strict diagonal dominance (and SPD by Ostrowski–Reich) each guarantee $\\rho(T_{\\text{GS}}) < 1$, though neither is strictly required."
            },
            {
              "label": "Successive Over-Relaxation (SOR)",
              "eq": "x_i^{\\text{new}} = \\lambda\\, x_i^{\\text{GS}} + (1 - \\lambda)\\, x_i^{\\text{old}}",
              "vars": [
                [
                  "$x_i^{\\text{new}}$",
                  "blended value kept at the end of the turn"
                ],
                [
                  "$x_i^{\\text{GS}}$",
                  "fresh value just calculated by the normal Gauss-Seidel formula"
                ],
                [
                  "$x_i^{\\text{old}}$",
                  "value of $x_i$ from the previous iteration"
                ],
                [
                  "$\\lambda$",
                  "relaxation weight ($0 < \\lambda < 2$)"
                ]
              ],
              "steps": [
                "Compute the ordinary Gauss-Seidel update $x_i^{\\text{GS}}$ first.",
                "Pick weight $\\lambda$ (`< 1` to stabilize, `> 1` to speed up).",
                "Blend $\\lambda x_i^{\\text{GS}} + (1 - \\lambda) x_i^{\\text{old}}$ and immediately use $x_i^{\\text{new}}$ in the next row."
              ],
              "variations": [
                "**Under-relaxation ($0 < \\lambda < 1$):** Dampens wild swings to help a shaky/oscillating system settle down.",
                "**Plain Gauss-Seidel ($\\lambda = 1$):** Uses `100%` of the fresh value and `0%` of the old value.",
                "**Over-relaxation ($1 < \\lambda < 2$):** Extrapolates past the Gauss-Seidel step to speed up an already-converging system."
              ],
              "example": "If $x_1^{\\text{old}} = 1.0$, fresh Gauss-Seidel gives $x_1^{\\text{GS}} = 1.8$, and over-relaxation uses $\\lambda = 1.25$: $x_1^{\\text{new}} = 1.25(1.8) + (1 - 1.25)(1.0) = 2.25 - 0.25 = 2.0$.",
              "trap": "Never pick $\\lambda \\ge 2$ or $\\lambda \\le 0$—SOR is mathematically guaranteed to diverge outside $0 < \\lambda < 2$!",
              "problem": "With $x_1^{\\text{old}} = 1.0$, fresh Gauss-Seidel value $x_1^{\\text{GS}} = 1.8$, and relaxation weight $\\lambda = 1.25$, compute $x_1^{\\text{new}}$, and state the valid range of $\\lambda$.",
              "answer": "**$x_1^{\\text{new}} = 2.0$**; SOR requires **$0 < \\lambda < 2$** ($<1$ under-relaxation to stabilize; $>1$ over-relaxation to accelerate).",
              "walkthrough": "Blend $x_1^{\\text{new}} = 1.25(1.8) + (1 - 1.25)(1.0) = 2.25 - 0.25 = 2.0$. Outside $0 < \\lambda < 2$, SOR is guaranteed to diverge."
            }
          ]
        }
      ]
    },
    {
      "id": "num-curve-fitting",
      "heading": "4. Curve Fitting: Regression vs. Interpolation",
      "lead": "Know which tool fits your data: use **Regression** for noisy lab readings (a smooth trend that doesn't have to hit every dot) and **Interpolation** for exact table values (a curve forced strictly through every single point).",
      "blocks": [
        {
          "type": "concept",
          "title": "Nonlinear Regression (Linearizing With Logs)",
          "body": "You can fit curved data with ordinary straight-line least squares by taking natural logs (`ln`) of both sides first—turning exponents into straight-line slopes!",
          "formulas": [
            {
              "label": "Exponential Model Linearization (y = a e^(bx))",
              "eq": "\\begin{aligned} y &= a e^{bx} \\\\ \\ln y &= \\ln a + bx \\end{aligned}",
              "vars": [
                [
                  "$x, y$",
                  "measured data pairs ($y$ must be strictly positive)"
                ],
                [
                  "$a$",
                  "starting amplitude (value of $y$ when $x = 0$)"
                ],
                [
                  "$b$",
                  "exponential growth ($b > 0$) or decay ($b < 0$) rate"
                ],
                [
                  "$\\ln$",
                  "natural logarithm (turns $e^{bx}$ into a straight slope $bx$)"
                ]
              ],
              "steps": [
                "Replace every $y_i$ with $Y_i = \\ln(y_i)$ while keeping $x_i$ unchanged.",
                "Run ordinary straight-line regression on $(x_i, Y_i)$ to get intercept $A_0$ and slope $b$.",
                "Recover the original constant $a = e^{A_0}$ and write $y = a e^{bx}$."
              ],
              "variations": [
                "**Base-10 log form:** $\\log_{10} y = \\log_{10} a + (b \\log_{10} e)x$—remember to divide the slope by $\\log_{10} e \\approx 0.4343$!",
                "**Radioactive or capacitor decay:** Works identically when $y$ shrinks; slope $b$ simply comes out negative.",
                "**Semi-log plot check:** Exponential data looks like a straight line on semi-log paper (`ln y` vs. `x`)."
              ],
              "example": "Points $(0, 2)$ and $(2, 5.4366)$ give $\\ln y = 0.6931$ and $1.6931$. Slope $b = (1.6931 - 0.6931)/(2 - 0) = 0.5$, intercept $A_0 = 0.6931 \\implies a = e^{0.6931} = 2.0$, giving $y = 2 e^{0.5x}$.",
              "trap": "The straight-line intercept $A_0$ equals **$\\ln a$**, NOT $a$—never forget to take $a = e^{A_0}$ at the end!",
              "problem": "Fit $y = a e^{bx}$ through $(0, 2)$ and $(2, 5.4366)$ by transforming to $\\ln y = \\ln a + bx$.",
              "answer": "**$y = 2 e^{0.5x}$** ($a = 2.0,\\; b = 0.5$)",
              "walkthrough": "Take logs: $\\ln(2) = 0.6931$ and $\\ln(5.4366) = 1.6931$. Slope $b = (1.6931 - 0.6931)/2 = 0.5$; intercept $A_0 = 0.6931 \\implies a = e^{0.6931} = 2.0$."
            },
            {
              "label": "Power-Law Model Linearization (y = a x^b)",
              "eq": "\\begin{aligned} y &= a x^b \\\\ \\ln y &= \\ln a + b \\ln x \\end{aligned}",
              "vars": [
                [
                  "$x, y$",
                  "measured data pairs (BOTH $x > 0$ and $y > 0$ required)"
                ],
                [
                  "$a$",
                  "leading scale constant"
                ],
                [
                  "$b$",
                  "power exponent (becomes the straight-line slope on log-log axes)"
                ],
                [
                  "$\\ln$",
                  "natural logarithm (or $\\log_{10}$ on both sides)"
                ]
              ],
              "steps": [
                "Transform BOTH columns: $X_i = \\ln(x_i)$ and $Y_i = \\ln(y_i)$.",
                "Run straight-line regression on $(X_i, Y_i)$ to get intercept $A_0$ and slope $b$.",
                "Recover $a = e^{A_0}$ (keep $b$ as-is) and write $y = a x^b$."
              ],
              "variations": [
                "**Base-10 log-log form:** Using $\\log_{10} x$ and $\\log_{10} y$ gives the exact same slope $b$, with $a = 10^{A_0}$.",
                "**Saturation-growth model ($y = \\frac{ax}{b+x}$):** Linearize with reciprocals: $1/y = (1/a) + (b/a)(1/x)$.",
                "**Log-log plot check:** Power-law data plots straight when BOTH axes are logarithmic."
              ],
              "example": "Points $(1, 3)$ and $(4, 24)$ give $(\\ln x, \\ln y) = (0,\\; 1.0986)$ and $(1.3863,\\; 3.1781)$. Slope $b = (3.1781 - 1.0986)/1.3863 = 1.5$ and $a = e^{1.0986} = 3.0 \\implies y = 3 x^{1.5}$.",
              "trap": "Never include $x = 0$ or negative readings in a log transform—$\\ln(0)$ is undefined!",
              "problem": "Fit $y = a x^b$ through $(1, 3)$ and $(4, 24)$ using $\\ln y = \\ln a + b \\ln x$.",
              "answer": "**$y = 3 x^{1.5}$** ($a = 3.0,\\; b = 1.5$)",
              "walkthrough": "Transform both coordinates: $(\\ln 1, \\ln 3) = (0, 1.0986)$ and $(\\ln 4, \\ln 24) = (1.3863, 3.1781)$. Slope $b = (3.1781 - 1.0986)/1.3863 = 1.5$, and $a = e^{1.0986} = 3.0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Exact Interpolation: Lagrange, Newton Divided-Difference & Cubic Splines",
          "body": "Given $n+1$ exact points $(x_0, f_0), \\dots, (x_n, f_n)$, a single unique degree-$n$ polynomial passes through all of them. **Lagrange** writes it directly; **Newton's Divided-Difference** builds it recursively so you can easily add extra points without restarting from scratch.",
          "formulas": [
            {
              "label": "Lagrange Interpolating Polynomial",
              "eq": "\\begin{aligned} P_n(x) &= \\sum_{i=0}^{n} L_i(x)\\,f(x_i) \\\\ L_i(x) &= \\prod_{j \\ne i} \\frac{x - x_j}{x_i - x_j} \\end{aligned}",
              "vars": [
                [
                  "$P_n(x)$",
                  "degree-$n$ polynomial estimating $f(x)$ between known table values"
                ],
                [
                  "$L_i(x)$",
                  "Lagrange weight that equals `1` at $x = x_i$ and `0` at every other known $x_j$"
                ],
                [
                  "$x_i, f(x_i)$",
                  "known exact table coordinates"
                ],
                [
                  "$n$",
                  "polynomial degree (needs $n + 1$ data points)"
                ]
              ],
              "steps": [
                "Pick the $n + 1$ closest points bracketing your target $x$.",
                "For each point $i$, build weight $L_i(x)$ by multiplying $(x - x_j)/(x_i - x_j)$ over all OTHER points $j \\ne i$.",
                "Multiply each weight $L_i(x)$ by its height $f(x_i)$ and add them all together."
              ],
              "variations": [
                "**Linear ($n = 1$, 2 points):** Simplifies directly to straight-line interpolation between two table rows.",
                "**Quadratic ($n = 2$, 3 points):** Fits an exact parabola through 3 nearby table rows.",
                "**Unequal spacing:** Works smoothly even when $x$-values are NOT equally spaced!"
              ],
              "example": "Estimate $f(2)$ from $(1, 1)$ and $(4, 16)$: $L_0(2) = (2 - 4)/(1 - 4) = 2/3$, $L_1(2) = (2 - 1)/(4 - 1) = 1/3 \\implies P_1(2) = (2/3)(1) + (1/3)(16) = 6.0$.",
              "trap": "Instant check: your Lagrange weights $L_i(x)$ MUST ALWAYS add up to `1.0` at every $x$ ($2/3 + 1/3 = 1$)!",
              "problem": "Estimate $f(2)$ by linear Lagrange interpolation from $(1, 1)$ and $(4, 16)$, and check that the weights $L_0(2) + L_1(2)$ sum to $1$.",
              "answer": "**$P_1(2) = 6.0$** ($L_0 = 2/3,\\; L_1 = 1/3$, sum $= 1$).",
              "walkthrough": "$L_0(2) = (2 - 4)/(1 - 4) = 2/3$ and $L_1(2) = (2 - 1)/(4 - 1) = 1/3$. Then $P_1(2) = (2/3)(1) + (1/3)(16) = 18/3 = 6.0$."
            },
            {
              "label": "Newton's Divided-Difference Interpolation",
              "eq": "\\begin{aligned} P_n(x) &= b_0 + b_1(x - x_0) + b_2(x - x_0)(x - x_1) + \\cdots \\\\ f[x_i, x_j] &= \\frac{f(x_j) - f(x_i)}{x_j - x_i} \\end{aligned}",
              "vars": [
                [
                  "$P_n(x)$",
                  "degree-$n$ polynomial (algebraically identical to Lagrange's!)"
                ],
                [
                  "$b_0, b_1, b_2$",
                  "top diagonal coefficients: $b_0 = f(x_0)$, $b_1 = f[x_0, x_1]$, $b_2 = f[x_0, x_1, x_2]$"
                ],
                [
                  "$f[x_i, x_j]$",
                  "first divided difference (slope between two points)"
                ],
                [
                  "$x_i$",
                  "known table $x$-values (can be unequally spaced)"
                ]
              ],
              "steps": [
                "Set $b_0 = f(x_0)$ and compute first-level slopes $f[x_i, x_{i+1}] = (f_{i+1} - f_i)/(x_{i+1} - x_i)$.",
                "Compute second-level differences $f[x_0, x_1, x_2] = (f[x_1, x_2] - f[x_0, x_1])/(x_2 - x_0)$.",
                "Plug top-row coefficients $b_0, b_1, b_2, \\dots$ and target $x$ into $P_n(x)$."
              ],
              "variations": [
                "**Easy upgrade to higher degree:** Adding one new data point just appends ONE extra term without redoing $b_0, b_1, b_2$!",
                "**Built-in error estimate:** The size of the very last added term $b_n(x-x_0)\\cdots(x-x_{n-1})$ estimates truncation error.",
                "**Unique answer:** Newton and Lagrange ALWAYS produce the exact same value $P_n(x)$ for the same points."
              ],
              "example": "From $(1, 1), (2, 4), (4, 16)$: $b_0 = 1$, $b_1 = (4-1)/(2-1) = 3$, $f[2,4] = (16-4)/(4-2) = 6$, and $b_2 = (6 - 3)/(4 - 1) = 1$. At $x = 3$: $P_2(3) = 1 + 3(3 - 1) + 1(3 - 1)(3 - 2) = 9.0$ (exact for $x^2$!).",
              "trap": "For 2nd and higher divided differences, divide by the **outermost** $x$-span ($x_2 - x_0$), NOT adjacent points!",
              "problem": "Build Newton's quadratic divided-difference polynomial through $(1,1), (2,4), (4,16)$ and evaluate $P_2(3)$.",
              "answer": "**$P_2(3) = 9.0$** ($b_0 = 1,\\; b_1 = 3,\\; b_2 = 1$).",
              "walkthrough": "First differences: $f[1,2] = 3$, $f[2,4] = (16-4)/2 = 6$. Second difference: $b_2 = (6 - 3)/(4 - 1) = 1$. Thus $P_2(3) = 1 + 3(3-1) + 1(3-1)(3-2) = 9.0$."
            }
          ],
          "bullets": [
            "**Cubic Splines & Runge's Phenomenon:** Fitting one giant high-degree polynomial through many points causes wild up-and-down wiggles near the edges (**Runge's phenomenon**). **Cubic Splines** avoid those wiggles by stitching smooth, separate degree-3 curves between each adjacent pair of points (matching value, 1st derivative, and 2nd derivative at every knot)."
          ]
        }
      ]
    },
    {
      "id": "num-diff-int",
      "heading": "5. Numerical Differentiation & Integration",
      "lead": "When you only have numbers in a table (no tidy formula to differentiate or integrate), estimate slopes using nearby points and areas using simple shapes.",
      "blocks": [
        {
          "type": "concept",
          "title": "Finite-Difference Derivatives (Estimating Slope From Equally Spaced Points)",
          "body": "Points are spaced equally apart by step size $h$. Looking **only ahead** (Forward) or **only behind** (Backward) has error $O(h)$. Looking evenly to **both sides** (**Central Difference**) cancels the first error term and jumps to $O(h^2)$ accuracy!",
          "formulas": [
            {
              "label": "Forward & Backward First Derivatives — Accuracy O(h)",
              "eq": "\\begin{aligned} f'(x_i) &\\approx \\frac{f(x_{i+1}) - f(x_i)}{h} \\quad (\\text{Forward}) \\\\ f'(x_i) &\\approx \\frac{f(x_i) - f(x_{i-1})}{h} \\quad (\\text{Backward}) \\end{aligned}",
              "vars": [
                [
                  "$f'(x_i)$",
                  "estimated slope (1st derivative) at $x_i$"
                ],
                [
                  "$h$",
                  "equal horizontal spacing between neighboring points ($h = x_{i+1} - x_i$)"
                ],
                [
                  "$f(x_{i+1}), f(x_i), f(x_{i-1})$",
                  "table values one step right, at the point, and one step left"
                ],
                [
                  "$O(h)$",
                  "first-order error (halving $h$ cuts error in half)"
                ]
              ],
              "steps": [
                "Check the constant step spacing $h = x_{i+1} - x_i$.",
                "Use **Forward** at the start of a table (no left point) or **Backward** at the end of a table (no right point).",
                "Subtract the two adjacent heights (always right minus left) and divide by $h$."
              ],
              "variations": [
                "**Higher-accuracy 3-point Forward $O(h^2)$:** $f'(x_i) \\approx \\dfrac{-f(x_{i+2}) + 4f(x_{i+1}) - 3f(x_i)}{2h}$.",
                "**Higher-accuracy 3-point Backward $O(h^2)$:** $f'(x_i) \\approx \\dfrac{3f(x_i) - 4f(x_{i-1}) + f(x_{i-2})}{2h}$.",
                "**Interior points:** Whenever both left and right points exist, prefer Central Difference for $O(h^2)$ accuracy."
              ],
              "example": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$: Forward $f'(3) \\approx (3.1^2 - 3.0^2)/0.1 = 6.1$; Backward $f'(3) \\approx (3.0^2 - 2.9^2)/0.1 = 5.9$ (exact is $6.0$).",
              "trap": "Always subtract **right minus left**—reversing the order flips the sign of your slope!",
              "problem": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$, compute the Forward and Backward $O(h)$ derivative estimates and compare with exact $f'(3) = 6.0$.",
              "answer": "**Forward $= 6.1$**, **Backward $= 5.9$** (both carry $O(h)$ error of $\\pm 0.1$).",
              "walkthrough": "Forward: $(3.1^2 - 3.0^2)/0.1 = 0.61/0.1 = 6.1$. Backward: $(3.0^2 - 2.9^2)/0.1 = 0.59/0.1 = 5.9$."
            },
            {
              "label": "Central First Derivative — Higher Accuracy O(h²)",
              "eq": "f'(x_i) \\approx \\frac{f(x_{i+1}) - f(x_{i-1})}{2h}",
              "vars": [
                [
                  "$f'(x_i)$",
                  "estimated first derivative (slope) at interior point $x_i$"
                ],
                [
                  "$h$",
                  "equal step size between adjacent points"
                ],
                [
                  "$f(x_{i+1}), f(x_{i-1})$",
                  "function heights one step right and one step left"
                ],
                [
                  "$O(h^2)$",
                  "second-order error (halving $h$ cuts error by **$4\\times$**!)"
                ]
              ],
              "steps": [
                "Locate the point one step ahead $f(x_{i+1})$ and one step behind $f(x_{i-1})$.",
                "Subtract $f(x_{i+1}) - f(x_{i-1})$ (notice $f(x_i)$ itself is not even needed!).",
                "Divide by **$2h$** (the full width across two steps)."
              ],
              "variations": [
                "**Richardson Extrapolation:** Combines step $h$ and step $h/2$ estimates via $D = \\frac{4}{3}D(h/2) - \\frac{1}{3}D(h)$ to jump to $O(h^4)$!",
                "**Exact for quadratics:** Gives the **exact** derivative for any parabola $ax^2 + bx + c$.",
                "**Average of Forward & Backward:** Central difference is literally the exact average of Forward and Backward slopes."
              ],
              "example": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$: Central $f'(3) \\approx (3.1^2 - 2.9^2)/(2 \\times 0.1) = (9.61 - 8.41)/0.2 = 6.0$ (exact!).",
              "trap": "Do NOT forget the **`2`** in $2h$—dividing by $h$ alone doubles your answer!",
              "problem": "Compute the Central Difference $O(h^2)$ estimate of $f'(3)$ for $f(x) = x^2$ with $h = 0.1$, and explain why it cancels the leading error term.",
              "answer": "**$6.0$** (exact for quadratics; symmetric $\\pm h$ points cancel the $f''(x)h$ term!).",
              "walkthrough": "Central difference: $(3.1^2 - 2.9^2)/(2 \\times 0.1) = (9.61 - 8.41)/0.2 = 6.0$. Halving $h$ cuts Central error by $4\\times$ instead of $2\\times$."
            },
            {
              "label": "Central Second Derivative — Accuracy O(h²)",
              "eq": "f''(x_i) \\approx \\frac{f(x_{i+1}) - 2f(x_i) + f(x_{i-1})}{h^2}",
              "vars": [
                [
                  "$f''(x_i)$",
                  "estimated second derivative (curvature/acceleration) at $x_i$"
                ],
                [
                  "$h$",
                  "equal step size between points"
                ],
                [
                  "$f(x_{i-1}), f(x_i), f(x_{i+1})$",
                  "left, center, and right function heights"
                ]
              ],
              "steps": [
                "Read three consecutive equally spaced values: left $f(x_{i-1})$, center $f(x_i)$, right $f(x_{i+1})$.",
                "Compute $f(x_{i+1}) - 2f(x_i) + f(x_{i-1})$.",
                "Divide by **$h^2$**."
              ],
              "variations": [
                "**Forward 2nd derivative (start edge):** $\\dfrac{f(x_{i+2}) - 2f(x_{i+1}) + f(x_i)}{h^2}$.",
                "**Backward 2nd derivative (end edge):** $\\dfrac{f(x_i) - 2f(x_{i-1}) + f(x_{i-2})}{h^2}$.",
                "**Noise sensitivity:** Because $h^2$ is tiny, measurement noise or round-off error blows up fast if $h$ is too small!"
              ],
              "example": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$: $f''(3) \\approx (9.61 - 2(9.00) + 8.41)/(0.1^2) = 0.02 / 0.01 = 2.0$ (exact!).",
              "trap": "The denominator is **$h^2$** (NOT $2h$), and the center value $f(x_i)$ is multiplied by **$-2$**!",
              "problem": "Estimate $f''(3)$ for $f(x) = x^2$ using $h = 0.1$ and the 3-point central formula.",
              "answer": "**$2.0$** (exact).",
              "walkthrough": "$\\frac{f(3.1) - 2f(3.0) + f(2.9)}{0.1^2} = \\frac{9.61 - 18.00 + 8.41}{0.01} = \\frac{0.02}{0.01} = 2.0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Newton-Cotes Integration: Trapezoidal, Simpson's 1/3 & Simpson's 3/8",
          "body": "Divide the interval $[a, b]$ into $n$ equal panels of width $h = (b - a)/n$. **Trapezoidal** connects points with straight lines (works for ANY $n$). **Simpson's 1/3** fits smooth parabolas across **pairs** of panels (so **$n$ MUST be even**!). **Simpson's 3/8** fits cubics across **triplets** of panels (**$n$ MUST be a multiple of 3**!).",
          "formulas": [
            {
              "label": "1. Composite Trapezoidal Rule (Any n ≥ 1, Error O(h²))",
              "eq": "\\begin{aligned} I &\\approx \\frac{h}{2}\\left[f_0 + 2\\sum_{i=1}^{n-1} f_i + f_n\\right] \\\\ h &= \\frac{b - a}{n} \\end{aligned}",
              "vars": [
                [
                  "$I$",
                  "estimated definite integral (area $\\int_a^b f(x)\\,dx$)"
                ],
                [
                  "$n$",
                  "number of equal panels (works for ANY positive integer $n$)"
                ],
                [
                  "$h$",
                  "width of each panel: $h = (b - a)/n$"
                ],
                [
                  "$f_0, \\dots, f_n$",
                  "function heights at $x_0 = a,\\; x_1 = a+h,\\; \\dots,\\; x_n = b$"
                ]
              ],
              "steps": [
                "Find panel width $h = (b - a)/n$ and compute the $n + 1$ heights $f_0, f_1, \\dots, f_n$.",
                "Add the two endpoints $f_0 + f_n$ once, plus **$2\\times$** every interior height $f_1 \\dots f_{n-1}$.",
                "Multiply the bracket total by $h/2$."
              ],
              "variations": [
                "**Single panel ($n = 1$):** Plain trapezoid area $I \\approx \\frac{b - a}{2}[f(a) + f(b)]$.",
                "**Unequal spacing:** Sum individual trapezoids $\\sum \\frac{x_{i+1} - x_i}{2}(f_i + f_{i+1})$.",
                "**Error scaling:** Global error is $O(h^2)$—doubling $n$ cuts error by **$4\\times$** (exact for straight lines)."
              ],
              "example": "Integrate $x^2$ from $0$ to $2$ with $n = 2$ ($h = 1$): heights are $f_0 = 0, f_1 = 1, f_2 = 4 \\implies I \\approx (1/2)[0 + 2(1) + 4] = 3.0$ (exact is $8/3 = 2.667$).",
              "trap": "Only the **interior** points $f_1 \\dots f_{n-1}$ get doubled—never multiply endpoints $f_0$ and $f_n$ by `2`!",
              "problem": "Estimate $\\int_0^2 x^2\\,dx$ using the Composite Trapezoidal Rule with $n = 2$ ($h = 1$), and state whether it overestimates or underestimates a concave-up curve.",
              "answer": "**$3.0$** (exact is $8/3 = 2.667$); **overestimates** concave-up curves ($f'' > 0$) because chords sit above the curve.",
              "walkthrough": "Heights are $f_0 = 0, f_1 = 1, f_2 = 4$: $I \\approx \\frac{1}{2}[0 + 2(1) + 4] = 3.0$. Error $E_T = -\\frac{b-a}{12}h^2 f''(\\xi) = -\\frac{2}{12}(1)(2) = -1/3$."
            },
            {
              "label": "2. Composite Simpson's 1/3 Rule (n MUST Be Even, Error O(h⁴))",
              "eq": "\\begin{aligned} I &\\approx \\frac{h}{3}\\left[f_0 + 4\\!\\sum_{\\text{odd }i} f_i + 2\\!\\sum_{\\text{even }i} f_i + f_n\\right] \\\\ h &= \\frac{b - a}{n} \\quad (n\\text{ must be even}) \\end{aligned}",
              "vars": [
                [
                  "$I$",
                  "estimated definite integral (exact for polynomials up to **degree 3**!)"
                ],
                [
                  "$h$",
                  "equal panel width $h = (b - a)/n$"
                ],
                [
                  "$n$",
                  "number of panels (**MUST be even**: `2, 4, 6, ...`)"
                ],
                [
                  "$f_0, f_n$",
                  "first and last endpoint heights (weight `1`)"
                ],
                [
                  "$\\sum_{\\text{odd }i} f_i,\\; \\sum_{\\text{even }i} f_i$",
                  "sums of interior odd-indexed (`f_1, f_3, ...`, weight `4`) and interior even-indexed (`f_2, f_4, ...`, weight `2`) heights"
                ]
              ],
              "steps": [
                "Confirm panel count $n$ is **even** (meaning $n + 1$ is an **odd** number of table points) and compute $h = (b - a)/n$.",
                "Apply the alternating weight pattern `1 - 4 - 2 - 4 - ... - 4 - 1` to $f_0, f_1, \\dots, f_n$.",
                "Sum all weighted heights and multiply by $h/3$."
              ],
              "variations": [
                "**Single pair ($n = 2$):** Simple `1 - 4 - 1` rule: $I \\approx \\frac{h}{3}[f_0 + 4f_1 + f_2]$.",
                "**Odd $n$ (like $n = 5$):** Split into **2 panels** using Simpson's 1/3 + **3 panels** using Simpson's 3/8, then add both areas!",
                "**Error scaling:** Global error is $O(h^4)$—doubling $n$ slashes error by **$16\\times$**!"
              ],
              "example": "Integrate $x^3$ from $0$ to $2$ with $n = 2$ ($h = 1$): $I \\approx (1/3)[0^3 + 4(1^3) + 2^3] = (1/3)(12) = 4.0$—matches the exact calculus integral!",
              "trap": "Never apply Simpson's 1/3 alone when $n$ is odd—and remember $n$ counts **intervals (gaps)**, which is always `1` less than the number of table points!",
              "problem": "Estimate $\\int_0^2 x^3\\,dx$ using Simpson's 1/3 Rule with $n = 2$ ($h = 1$), and explain why $n$ must be even.",
              "answer": "**$4.0$** (exact for all cubics!); $n$ must be **even** because each parabolic arc spans a pair of $2$ panels.",
              "walkthrough": "Apply `1 - 4 - 1` weights to $f = [0, 1, 8]$: $I \\approx \\frac{1}{3}[0 + 4(1) + 8] = 4.0$. Its $O(h^4)$ error vanishes for degree $\\le 3$ polynomials because $f^{(4)} = 0$."
            },
            {
              "label": "3. Simpson's 3/8 Rule (3 Panels or Multiple of 3, Error O(h⁴))",
              "eq": "I \\approx \\frac{3h}{8}\\left[f_0 + 3f_1 + 3f_2 + f_3\\right], \\quad h = \\frac{b - a}{3}",
              "vars": [
                [
                  "$I$",
                  "estimated definite integral across 3 equal panels (exact up to cubics!)"
                ],
                [
                  "$h$",
                  "width of each panel ($h = (b - a)/3$ for a single triplet)"
                ],
                [
                  "$f_0, f_1, f_2, f_3$",
                  "four equally spaced function heights across the 3 panels"
                ]
              ],
              "steps": [
                "Check that panel count $n$ is `3` (or a multiple of `3`) and compute $h = (b - a)/n$.",
                "Weight the four heights in each triplet as `1 - 3 - 3 - 1`.",
                "Multiply the weighted sum by $3h/8$."
              ],
              "variations": [
                "**Pairing with Simpson's 1/3 for odd $n$:** For $n = 5$, use 1/3 on panels `0..2` and 3/8 on panels `2..5` to keep $O(h^4)$ accuracy everywhere!",
                "**Composite ($n = 6, 9, \\dots$):** Interior junction points shared by two triplets get weight `2` (`1-3-3-2-3-3-1`).",
                "**Same order as 1/3:** Both Simpson rules are $O(h^4)$ and exact for all cubics."
              ],
              "example": "Integrate $x^3$ from $0$ to $3$ with $n = 3$ ($h = 1$): $f = [0, 1, 8, 27] \\implies I \\approx \\frac{3(1)}{8}[0 + 3(1) + 3(8) + 27] = \\frac{3}{8}(54) = 20.25$ (exact integral $3^4/4 = 20.25$!).",
              "trap": "Watch the front fraction: it is **$3h/8$** (NOT $h/3$), and BOTH inner heights $f_1, f_2$ get multiplied by `3`!",
              "problem": "Estimate $\\int_0^3 x^3\\,dx$ with Simpson's 3/8 Rule using $n = 3$ ($h = 1$), and explain how to combine 1/3 and 3/8 when $n = 5$.",
              "answer": "**$20.25$** (exact); for $n = 5$, run **1/3 on 2 panels + 3/8 on 3 panels** to keep $O(h^4)$ accuracy across all 5 panels.",
              "walkthrough": "Apply `1 - 3 - 3 - 1` to $f = [0, 1, 8, 27]$: $I \\approx \\frac{3(1)}{8}[0 + 3(1) + 3(8) + 27] = \\frac{3}{8}(54) = 20.25$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Midpoint vs. Trapezoidal Error Comparison & Romberg Integration",
          "body": "Two major board-exam insights connect all Newton-Cotes quadrature rules: (1) the **Midpoint Rule** is roughly **twice as accurate** as the Trapezoidal Rule with the **opposite error sign**, and (2) **Romberg Integration** combines coarse and fine Trapezoidal runs to cancel error orders automatically.",
          "formulas": [
            {
              "label": "Midpoint vs. Trapezoidal Error Factor (-1/2 vs. 1) & Romberg",
              "eq": "\\begin{aligned} E_M &= +\\frac{b - a}{24} h^2 f''(\\xi_M), \\quad E_T = -\\frac{b - a}{12} h^2 f''(\\xi_T) \\\\ E_M &\\approx -\\frac{1}{2} E_T \\implies S_{2n} = \\frac{2}{3} M_n + \\frac{1}{3} T_n \\\\ I_{j,k} &= \\frac{4^{k-1} I_{j+1,k-1} - I_{j,k-1}}{4^{k-1} - 1} \\quad (\\text{Romberg}) \\end{aligned}",
              "vars": [
                [
                  "$E_M, E_T$",
                  "exact global errors of Composite Midpoint ($M_n$) and Composite Trapezoidal ($T_n$) rules"
                ],
                [
                  "$-1/2$ factor",
                  "Midpoint error has **half the magnitude** and **opposite sign** of Trapezoidal error (for smooth curves)"
                ],
                [
                  "$I_{j,k}$",
                  "Romberg extrapolated integral: $k = 2$ uses $\\frac{4}{3}T(h/2) - \\frac{1}{3}T(h)$ to jump from $O(h^2)$ to $O(h^4)$ (Simpson's 1/3!)"
                ]
              ],
              "steps": [
                "To compare Midpoint vs. Trapezoidal at the same step size $h$, remember $|E_M| \\approx \\frac{1}{2}|E_T|$ with opposite sign (on concave-up $f'' > 0$, Trapezoidal **overestimates** while Midpoint **underestimates**!).",
                "For one level of Romberg ($O(h^2) \\to O(h^4)$), take $T(h)$ and $T(h/2)$ and compute $\\frac{4}{3}T(h/2) - \\frac{1}{3}T(h)$.",
                "For the next Romberg level ($O(h^4) \\to O(h^6)$), combine two $O(h^4)$ values via $\\frac{16}{15}I_{\\text{fine}} - \\frac{1}{15}I_{\\text{coarse}}$."
              ],
              "variations": [
                "**Why Simpson's 1/3 works:** Weighting Midpoint by $2/3$ and Trapezoidal by $1/3$ cancels the $h^2 f''$ term identically!",
                "**Order-by-order Romberg multipliers:** $k=2$: $(4, 1)/3$; $k=3$: $(16, 1)/15$; $k=4$: $(64, 1)/63$."
              ],
              "example": "For $\\int_0^2 x^2\\,dx = 8/3$ with $n = 2$ ($h = 1$): Trapezoidal gives $T_2 = 3.00$ ($E_T = -1/3$), Midpoint ($x = 0.5, 1.5$) gives $M_2 = 2.50$ ($E_M = +1/6 = -\\frac{1}{2}E_T$). Romberg from $T_1 = 4.0$ and $T_2 = 3.0$ gives $\\frac{4}{3}(3.0) - \\frac{1}{3}(4.0) = 8/3$ (exact!).",
              "trap": "Students often think Trapezoidal beats Midpoint because it evaluates two endpoints—in reality, **Midpoint has HALF the error** of Trapezoidal for the same panel width $h$!",
              "problem": "For $\\int_0^2 x^2\\,dx$ (exact $= 8/3$) with $n = 2$ ($h = 1$), compute both the **Midpoint** estimate $M_2$ and **Trapezoidal** estimate $T_2$, compare their errors $E_M / E_T$, and apply one Romberg step to $T_1 = 4.0$ and $T_2 = 3.0$.",
              "answer": "**$M_2 = 2.50$** ($E_M = +1/6$), **$T_2 = 3.00$** ($E_T = -1/3$), ratio **$E_M / E_T = -1/2$**, Romberg $= \\mathbf{8/3}$ (exact).",
              "walkthrough": "Midpoints at $0.5, 1.5$ give $M_2 = 1(0.25 + 2.25) = 2.50$, underestimating by $1/6$, while $T_2 = 3.00$ overestimates by $1/3$ (twice as big, opposite sign!). Romberg $\\frac{4}{3}(3.0) - \\frac{1}{3}(4.0) = 8/3$ cancels the $O(h^2)$ error cleanly."
            }
          ]
        }
      ]
    },
    {
      "id": "num-odes",
      "heading": "6. Numerical Solutions of ODEs ($dy/dx = f(x, y)$)",
      "lead": "An ODE (Ordinary Differential Equation) tells you the **slope** $f(x, y)$ at every point, starting from a known point $(x_0, y_0)$. Step forward by width $h$ using slope estimates to trace the curve $y(x)$.",
      "blocks": [
        {
          "type": "concept",
          "title": "Euler's Method (RK1), Heun's Method (RK2) & Classical RK4",
          "body": "All Runge-Kutta (RK) methods march forward one step $h$ at a time—they differ only in how smartly they estimate the average slope across the step:",
          "formulas": [
            {
              "label": "1. Euler's Method (1st-Order RK1 — Local O(h²), Global O(h))",
              "eq": "y_{i+1} = y_i + h\\,f(x_i, y_i)",
              "vars": [
                [
                  "$(x_i, y_i)$",
                  "current known point on the curve"
                ],
                [
                  "$y_{i+1}$",
                  "estimated height at the next point $x_{i+1} = x_i + h$"
                ],
                [
                  "$h$",
                  "horizontal step size"
                ],
                [
                  "$f(x_i, y_i)$",
                  "given ODE slope ($dy/dx$) evaluated at the starting point"
                ]
              ],
              "steps": [
                "Plug your current point $(x_i, y_i)$ into the ODE to get the starting slope $f(x_i, y_i)$.",
                "Multiply that slope by step size $h$ and add to $y_i$ to get $y_{i+1}$.",
                "Advance $x_{i+1} = x_i + h$ and repeat until you reach the target $x$."
              ],
              "variations": [
                "**Multi-step march:** To reach $x = 0.2$ from $x = 0$ with $h = 0.1$, take 2 back-to-back Euler steps.",
                "**Error scaling:** Local error per step is $O(h^2)$, but over many steps global error is $O(h)$—halving $h$ cuts final error in half.",
                "**Direction of drift:** Underestimates curves bending upward (convex) and overestimates curves bending downward (concave)."
              ],
              "example": "Solve $dy/dx = y$ from $(0, 1)$ with $h = 0.1$: slope $f(0, 1) = 1$, so $y(0.1) \\approx 1 + 0.1(1) = 1.1000$ (close to exact $e^{0.1} = 1.1052$).",
              "trap": "Euler assumes the starting slope never changes across the step—use small $h$ or upgrade to Heun/RK4 for curved solutions!",
              "problem": "Solve $dy/dx = y$ with $y(0) = 1$ using one Euler step of $h = 0.1$. Also state the stability step limit of Forward Euler on stiff decay $y' = -50y$.",
              "answer": "**$y(0.1) \\approx 1.1000$** (exact $1.1052$); for $y' = -50y$, Forward Euler requires **$h \\le 2/50 = 0.04$** or oscillations explode.",
              "walkthrough": "Euler step: $y_1 = 1 + 0.1(1) = 1.1000$. On $y' = \\lambda y$ ($\\lambda < 0$), $y_{i+1} = (1 + h\\lambda)y_i$ stays bounded only when $|1 + h\\lambda| \\le 1 \\implies h \\le 2/|\\lambda|$."
            },
            {
              "label": "2. Heun's Method (2nd-Order RK2 Predictor-Corrector — Global O(h²))",
              "eq": "\\begin{aligned} y^0 &= y_i + h\\,f(x_i, y_i) \\\\ y_{i+1} &= y_i + \\frac{h}{2}\\left[f(x_i, y_i) + f(x_{i+1}, y^0)\\right] \\end{aligned}",
              "vars": [
                [
                  "$y^0$",
                  "rough Euler 'predictor' height at $x_{i+1} = x_i + h$"
                ],
                [
                  "$y_{i+1}$",
                  "corrected height using the average of start and end slopes"
                ],
                [
                  "$h$",
                  "horizontal step size"
                ],
                [
                  "$f(x_i, y_i),\\; f(x_{i+1}, y^0)$",
                  "slope at start of step and predicted slope at end of step"
                ]
              ],
              "steps": [
                "**Predict:** Take one plain Euler step to estimate $y^0 = y_i + h f(x_i, y_i)$ at $x_{i+1} = x_i + h$.",
                "**Re-measure slope:** Plug $(x_{i+1}, y^0)$ into $f(x, y)$ to estimate the slope at the end of the step.",
                "**Correct:** Average the start and end slopes, multiply by $h$, and add to $y_i$."
              ],
              "variations": [
                "**Iterated Heun:** Plug the fresh $y_{i+1}$ back in as $y^0$ and repeat the corrector until $\\varepsilon_a < \\varepsilon_s$.",
                "**Midpoint RK2:** Another 2nd-order method that samples slope at the midpoint $(x_i + h/2, y_i + \\frac{h}{2}k_1)$ instead of averaging endpoints.",
                "**Accuracy jump:** Global error is $O(h^2)$—halving $h$ cuts final error by **$4\\times$**!"
              ],
              "example": "Solve $dy/dx = y$ from $(0, 1)$ with $h = 0.1$: predictor $y^0 = 1 + 0.1(1) = 1.1$; end slope $f(0.1, 1.1) = 1.1$; corrector $y(0.1) \\approx 1 + \\frac{0.1}{2}(1.0 + 1.1) = 1.1050$ (exact $e^{0.1} = 1.1052$!).",
              "trap": "Evaluate the second slope at **$x_{i+1} = x_i + h$** and **$y^0$**—forgetting to advance $x$ when $f(x, y)$ contains $x$ ruins the corrector!",
              "problem": "Solve $dy/dx = y$ from $(0, 1)$ with $h = 0.1$ using one Heun (RK2) step.",
              "answer": "**$y(0.1) \\approx 1.1050$** (cuts Euler's error by more than $25\\times$!).",
              "walkthrough": "Predictor: $y^0 = 1 + 0.1(1) = 1.1$. Average start slope ($1.0$) and end slope ($1.1$): $y_1 = 1 + \\frac{0.1}{2}(1.0 + 1.1) = 1.1050$."
            },
            {
              "label": "3. Classical 4th-Order Runge-Kutta (RK4 — Global Error O(h⁴))",
              "eq": "\\begin{aligned} k_1 &= f(x_i, y_i) \\\\ k_2 &= f\\!\\left(x_i + \\tfrac{h}{2},\\, y_i + \\tfrac{h}{2}k_1\\right) \\\\ k_3 &= f\\!\\left(x_i + \\tfrac{h}{2},\\, y_i + \\tfrac{h}{2}k_2\\right) \\\\ k_4 &= f(x_i + h,\\, y_i + h k_3) \\\\ y_{i+1} &= y_i + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4) \\end{aligned}",
              "vars": [
                [
                  "$k_1$",
                  "slope at the start of the step $(x_i, y_i)$"
                ],
                [
                  "$k_2, k_3$",
                  "two refined slope estimates at the midpoint $x_i + h/2$ (given double weight!)"
                ],
                [
                  "$k_4$",
                  "slope at the end of the step $x_i + h$"
                ],
                [
                  "$h$",
                  "horizontal step size"
                ],
                [
                  "$y_{i+1}$",
                  "highly accurate next height at $x_{i+1} = x_i + h$"
                ]
              ],
              "steps": [
                "Compute the 4 slopes strictly in order: $k_1$ (start), $k_2$ (midpoint using $k_1$), $k_3$ (midpoint using $k_2$), and $k_4$ (end using $k_3$).",
                "Form the weighted average slope $(k_1 + 2k_2 + 2k_3 + k_4)/6$ (weights sum to `6`).",
                "Multiply that average slope by $h$ and add to $y_i$ to get $y_{i+1}$."
              ],
              "variations": [
                "**Link to Simpson's 1/3:** When $f(x, y)$ depends only on $x$, $k_2 = k_3$ and RK4 becomes **Simpson's 1/3 Rule**!",
                "**Error scaling:** Global error is $O(h^4)$—halving $h$ slashes final error by **$16\\times$**!",
                "**2nd-order ODEs (like RLC circuits):** Split $y''$ into two 1st-order ODEs ($y' = z$, $z' = \\dots$) and compute $k_1..k_4$ for both together at each sub-step."
              ],
              "example": "Solve $dy/dx = y$ from $(0, 1)$ with $h = 0.1$: $k_1 = 1$, $k_2 = 1.05$, $k_3 = 1.0525$, $k_4 = 1.10525 \\implies y(0.1) = 1 + \\frac{0.1}{6}(1 + 2.1 + 2.105 + 1.10525) = 1.105171$, matching exact $e^{0.1} = 1.105171$ to 6 decimals!",
              "trap": "Compute $k_1 \\to k_2 \\to k_3 \\to k_4$ strictly in order, and watch the half-step **$h/2$** in $k_2, k_3$ versus the full step **$h$** in $k_4$!",
              "problem": "For $dy/dx = y$ from $(0, 1)$ with $h = 0.1$, compute the four RK4 slopes $k_1, k_2, k_3, k_4$ and $y(0.1)$.",
              "answer": "**$k_1 = 1, k_2 = 1.05, k_3 = 1.0525, k_4 = 1.10525$** $\\implies$ **$y(0.1) = 1.105171$** (accurate to 6 decimals!).",
              "walkthrough": "Weighted slope average: $y_1 = 1 + \\frac{0.1}{6}(1 + 2(1.05) + 2(1.0525) + 1.10525) = 1.105171$, matching $e^{0.1}$ to 6 decimal places."
            }
          ]
        },
        {
          "type": "alert",
          "title": "Choosing an ODE Solver: Accuracy Order vs. Step-Size Stability",
          "body": "Higher-order explicit methods cut truncation error sharply, yet **every explicit method** has a finite stability limit on stiff decaying equations ($y' = \\lambda y, \\lambda < 0$):",
          "bullets": [
            "**Euler (RK1):** Global error $O(h)$; halving $h$ cuts error $2\\times$. Stable on $y' = \\lambda y$ only for $|1 + h\\lambda| \\le 1$ ($h \\le 2/|\\lambda|$).",
            "**Heun / Midpoint (RK2):** Global error $O(h^2)$; halving $h$ cuts error $4\\times$ with 2 slope evaluations per step.",
            "**Classical RK4:** Global error $O(h^4)$; halving $h$ cuts error $16\\times$ with 4 slope evaluations—best general workhorse for non-stiff ODEs.",
            "**Stiff ODEs (fast + slow timescales):** Switch to an **implicit** method (like Backward Euler, unconditionally stable for all $h > 0$ when $\\lambda < 0$) rather than shrinking $h$ to microseconds."
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "Numerical Methods board questions heavily test conceptual distinctions—matching the right solver to the right problem, spotting why an algorithm diverges, and knowing how engineers control error.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "11 High-Yield Numerical Methods Concepts, Failure Modes & Board-Exam Traps",
          "items": [
            {
              "term": "Gauss–Seidel vs. Jacobi Method",
              "tag": "Apr 2025 Board",
              "meaning": "Both solve large linear systems $Ax = b$ by refining guesses row by row. **Jacobi** holds all old values frozen from the previous pass until every unknown has been recomputed, then updates them together. **Gauss–Seidel** plugs each brand-new variable **immediately** into the next equations inside the very same pass—so it typically converges faster and needs only half the storage.",
              "application": "In large multi-bus AC power-flow studies, Gauss–Seidel became a classic iterative solver because each bus voltage immediately uses the freshest updated voltages of its connected neighbors.",
              "twist": "Tested on the **April 2025 REE Math Board Exam**: **Gauss–Seidel updates each variable immediately inside the same pass**, whereas **Jacobi** waits until the full pass finishes! (Bonus fact: Jacobi is easier to parallelize on multi-core processors because every row reads only old values.)",
              "problem": "How do **Gauss–Seidel** and **Jacobi** differ inside a single iteration sweep of $Ax = b$, and which one usually converges faster versus parallelizes more easily?",
              "answer": "**Gauss–Seidel** substitutes each updated variable **immediately** inside the same pass (typically ~2× faster); **Jacobi** uses only old values from the previous pass (slower, but trivially parallelizable)."
            },
            {
              "term": "Gaussian Elimination Is NOT a Root-Finding Method",
              "tag": "Apr 2025 Board",
              "meaning": "**Gaussian Elimination** is a **direct solver for linear systems $Ax = b$**—it eliminates variables below the diagonal and back-substitutes to get the exact unknowns in a fixed number of steps. **Root-finding methods** (Bisection, False Position, Fixed-Point, Newton–Raphson, Secant) iteratively locate where a nonlinear curve crosses zero ($f(x) = 0$).",
              "application": "An engineer uses **Gaussian elimination** (or LU factoring) to solve a linear DC resistive mesh network in one direct pass, but switches to **Bisection** or **Newton–Raphson** to solve a nonlinear diode circuit equation like $I_s(e^{V/V_T} - 1) + V/R = V_s/R$.",
              "twist": "Directly tested on the **April 2025 REE Math Board Exam**: when asked which choice is **NOT** a root-finding method for $f(x) = 0$, eliminate **Gaussian Elimination** immediately—it solves linear $Ax = b$, not nonlinear roots!",
              "problem": "Among Bisection, Secant, Newton–Raphson, and Gaussian Elimination, which one is **NOT** a root-finding method for $f(x) = 0$—and what does it actually solve?",
              "answer": "**Gaussian Elimination**—it is a **direct solver for linear systems $Ax = b$**, not an iterative solver for nonlinear roots $f(x) = 0$."
            },
            {
              "term": "Newton–Raphson Differentiability Requirement & Failure Modes",
              "tag": "Apr 2025 Board",
              "meaning": "Because Newton–Raphson rides the tangent slope $x_{i+1} = x_i - f(x_i)/f'(x_i)$, the function $f(x)$ MUST be **differentiable** with a nonzero slope ($f'(x) \\ne 0$) near the root. Near flat peaks or valleys ($f'(x) \\approx 0$), inflection points, sharp corners, or poor starting guesses, the tangent line shoots far away or bounces in an endless loop.",
              "application": "Modern power-grid simulators rely on multivariate Newton–Raphson for blazing-fast quadratic convergence in 3–5 iterations—yet near voltage collapse (where the power-voltage curve flattens and its slope nears zero), standard Newton–Raphson diverges unless damped.",
              "twist": "Tested on the **April 2025 REE Math Board Exam**: Newton–Raphson requires **$f(x)$ to be differentiable** with $f'(x) \\ne 0$. If the derivative is unavailable, messy, or near zero, switch to the **Secant Method** or a safe **Bracketing** method!",
              "problem": "What smoothness condition does Newton–Raphson require near a root, and what happens if an iterate lands where $f'(x_i) = 0$?",
              "answer": "$f(x)$ must be **differentiable with $f'(x) \\ne 0$** near the root; landing at $f'(x_i) = 0$ causes **division by zero** (horizontal tangent) so the update fails."
            },
            {
              "term": "Bracketing (Closed) vs. Open Root-Finding Methods",
              "tag": "Root Finding",
              "meaning": "**Bracketing (closed) methods** (Bisection, False Position) start with two endpoints of opposite signs ($f(x_l)f(x_u) < 0$) that trap the root inside—they are **guaranteed to converge** on any continuous function, though slowly. **Open methods** (Fixed-Point, Newton–Raphson, Secant) leap forward without trapping the root—they converge much faster (quadratic for Newton) near the answer, **but can diverge**.",
              "application": "Production math libraries (like MATLAB `fzero` and SciPy's Brent solver) blend both: they take fast open secant/quadratic leaps whenever safe and automatically fall back to Bisection if a step threatens to escape the bracket.",
              "twist": "Exam contrast: **Bisection** = guaranteed convergence (slow, linear); **Newton–Raphson** = fastest convergence (quadratic, can diverge). Watch the tangent-touching trap: if a curve merely kisses zero without changing sign (like $f(x) = (x - 3)^2$), bracketing cannot trap it!",
              "problem": "Compare **Bracketing** (Bisection, False Position) vs. **Open** (Newton–Raphson, Secant) methods on guaranteed convergence and speed, and give a case where Bracketing fails.",
              "answer": "**Bracketing** is guaranteed to converge on continuous sign-changing brackets but converges linearly; **Open** methods are faster (superlinear/quadratic) but can diverge. Bracketing fails on tangent roots like $(x - 3)^2 = 0$ where $f(x)$ never changes sign."
            },
            {
              "term": "Overdetermined Linear Systems ($Ax = b$, $m > n$) $\\to$ Method of Least Squares",
              "tag": "DE / Adv Math",
              "meaning": "When you have **more equations than unknowns** ($m > n$, an **overdetermined system**), noisy measurements almost never satisfy every equation simultaneously. Instead of throwing away extra readings, the **Method of Least Squares** builds the square normal equations $A^T A x = A^T b$ to find the single best-fit solution minimizing total squared error $\\|Ax - b\\|^2$.",
              "application": "Featured in the **DE / Adv Math Weekly Exam (Q48)**: an automated sensor array taking $20$ slightly noisy measurements to determine $4$ unknown system parameters produces an overdetermined linear system—**Least Squares** fuses all $20$ readings so random sensor errors average out.",
              "twist": "Never try to invert a tall rectangular matrix $A$ directly, and do NOT discard extra sensor equations just to make $A$ square—multiply on the left by $A^T$ to solve $(A^T A)x = A^T b$!",
              "problem": "An automated sensor array gives $20$ noisy linear equations for $4$ unknown circuit parameters ($m > n$). Why can't you invert $A$, and what equation gives the best-fit estimate?",
              "answer": "Rectangular $A$ has no inverse; form the square **normal equations** **$A^T A x = A^T b$** (**Method of Least Squares**) to minimize $\\|Ax - b\\|^2$."
            },
            {
              "term": "Truncation Error vs. Round-Off Error Tradeoff",
              "tag": "Error Tradeoff",
              "meaning": "**Truncation error** comes from chopping off an infinite math process early (like dropping higher Taylor-series terms with step size $h$). **Round-off error** comes from computers storing only finite decimal digits. Shrinking step size $h$ lowers truncation error, **but** shrinking $h$ too far forces subtracting nearly equal numbers (**subtractive cancellation**), causing computer round-off error to blow up!",
              "application": "When approximating a derivative as $[f(x+h) - f(x)]/h$ on a computer, reducing $h$ down to roughly $10^{-8}$ improves accuracy, but pushing $h$ down to $10^{-15}$ wrecks the result in pure floating-point rounding noise.",
              "twist": "Total error versus step size $h$ forms a **U-shaped curve** with an optimal nonzero $h$! Never pick an answer claiming 'making $h$ infinitely small always drives total computer error to zero.'",
              "problem": "Why does shrinking step size $h$ down to $10^{-15}$ in a finite-difference derivative make total computer error **worse** instead of zero?",
              "answer": "Smaller $h$ lowers **truncation error**, but tiny $h$ subtracts nearly identical floating-point numbers (**subtractive cancellation**), causing **round-off error** to blow up (U-shaped total error curve)."
            },
            {
              "term": "Condition Number & Ill-Conditioned Matrices",
              "tag": "Matrix Stability",
              "meaning": "A matrix's **condition number** $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$ measures how strongly a linear system magnifies tiny input noise. A well-conditioned system has $\\kappa(A)$ near `1`; an **ill-conditioned** matrix has a massive $\\kappa(A)$ (like $10^6$), meaning its equations are nearly parallel so a tiny `0.1%` measurement wobble causes huge swings in the computed answer $x$.",
              "application": "In substation state estimation and multi-sensor calibration, poorly positioned meters create an ill-conditioned matrix that turns tiny millivolt noise into wildly wrong bus estimates—engineers fix it by adding redundant well-placed meters or mathematical regularization.",
              "twist": "A tiny determinant alone does **NOT** prove ill-conditioning—scaling the $5 \\times 5$ identity matrix by $0.1$ makes $\\det = 10^{-5}$ even though its condition number is a rock-solid $\\kappa = 1$! Always inspect scaled equations or the condition number itself.",
              "problem": "Does a tiny determinant ($\\det A = 10^{-5}$) automatically prove a matrix is **ill-conditioned**? What actually measures sensitivity to input noise?",
              "answer": "**No** (scaling $I_5$ by $0.1$ gives $\\det = 10^{-5}$ yet perfect $\\kappa = 1$!). Sensitivity is measured by the **condition number $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$**."
            },
            {
              "term": "Strict Diagonal Dominance, SPD & Spectral Radius ρ(T) < 1",
              "tag": "Linear Systems",
              "meaning": "The exact **necessary and sufficient** condition for Jacobi or Gauss–Seidel to converge from any initial guess is spectral radius **$\\rho(T) < 1$**. Because computing eigenvalues of $T$ is expensive, engineers check quick **sufficient guarantees**: **strict diagonal dominance** ($|a_{ii}| > \\sum_{j \\ne i} |a_{ij}|$ in every row, guarantees both Jacobi and Gauss–Seidel) or **symmetric positive definiteness (SPD)** (guarantees Gauss–Seidel by the Ostrowski–Reich theorem).",
              "application": "In DC nodal analysis of resistive grids with paths to ground, each node's diagonal self-conductance equals the sum of all branch conductances attached to it—naturally producing diagonally dominant matrices where iterative solvers converge smoothly.",
              "twist": "Never confuse a **sufficient guarantee** with a **necessary requirement**: failing strict diagonal dominance does NOT prove divergence—a non-dominant SPD matrix still converges under Gauss–Seidel, and swapping rows often creates dominance immediately!",
              "problem": "For Gauss–Seidel on $Ax = b$, distinguish the **exact necessary-and-sufficient** convergence condition from the two classic **sufficient** matrix checks.",
              "answer": "**Necessary & sufficient:** spectral radius **$\\rho(T_{\\text{GS}}) < 1$**. **Sufficient guarantees (not required):** **strict diagonal dominance** OR **symmetric positive definite (SPD)**."
            },
            {
              "term": "Cubic Splines vs. High-Degree Polynomials (Runge's Phenomenon)",
              "tag": "Interpolation",
              "meaning": "Forcing one single high-degree polynomial (say degree 10 through 11 equally spaced points) to hit every data point often triggers wild up-and-down oscillations near the ends—called **Runge's Phenomenon**. **Cubic splines** prevent this by linking short, smooth degree-3 curves between neighboring points so heights, slopes ($f'$), and curvatures ($f''$) match smoothly at every joint.",
              "application": "Transformer $B$–$H$ magnetization lookup tables, steam tables, and robotic motion paths all use **cubic splines** instead of giant Lagrange polynomials so intermediate readings stay smooth and physically sensible.",
              "twist": "Adding more equally spaced points does **NOT** always improve a single high-degree interpolating polynomial! When a board question asks how to eliminate wild edge wiggles across many table points, pick **cubic splines**!",
              "problem": "Why does fitting one degree-10 polynomial through 11 equally spaced points often backfire near the interval edges, and what interpolation method fixes it?",
              "answer": "High-degree equal-spaced polynomials trigger wild edge oscillations (**Runge's Phenomenon**); switch to **piecewise cubic splines** ($C^2$ smooth degree-3 pieces)."
            },
            {
              "term": "Fourth-Order Runge–Kutta (RK4) Core Concept",
              "tag": "DE / Adv Math",
              "meaning": "Plain Euler's method trusts only the starting slope across step $h$, so it drifts quickly on curved solutions. **Classical RK4** computes **four slope estimates** across the step—start ($k_1$), two refined midpoint slopes ($k_2, k_3$ with double weight), and end ($k_4$)—and takes their weighted average $(k_1 + 2k_2 + 2k_3 + k_4)/6$ to hit **$O(h^4)$ global accuracy** without ever differentiating $f(x, y)$!",
              "application": "Featured in the **DE / Adv Math Weekly Exam (Q41)**: RK4 is the go-to workhorse for simulating motor startup, RLC circuits, and flight dynamics because halving step size $h$ slashes global error by **$16\\times$** using only plain evaluations of $f(x, y)$.",
              "twist": "RK4 matches 4th-order Taylor-series accuracy **WITHOUT needing higher symbolic derivatives** ($f'', f'''$)! Bonus connection: whenever $f(x, y)$ depends only on $x$, RK4 simplifies directly to **Simpson's 1/3 Rule**.",
              "problem": "How does **Classical RK4** achieve $O(h^4)$ global accuracy without needing symbolic higher derivatives ($f'', f'''$), and what quadrature rule does it reduce to when $f(x, y)$ depends only on $x$?",
              "answer": "It averages **4 slope evaluations** $(k_1 + 2k_2 + 2k_3 + k_4)/6$ across the step; when $f$ depends only on $x$, $k_2 = k_3$ and RK4 collapses identically to **Simpson's 1/3 Rule**."
            },
            {
              "term": "Explicit vs. Implicit ODE Methods & Stiff Systems",
              "tag": "ODE Solvers",
              "meaning": "**Explicit methods** (Forward Euler, standard RK4) calculate the next height $y_{i+1}$ straight from known step-$i$ values. **Implicit methods** (like Backward Euler, $y_{i+1} = y_i + h f(x_{i+1}, y_{i+1})$) include unknown $y_{i+1}$ on the right side too—costing an extra solve per step in exchange for huge stability. A **stiff ODE** mixes very fast decaying transients with slow overall motion.",
              "application": "Simulating a fast RC snubber or switching MOSFET circuit (microsecond spike riding on a 60 Hz power wave) is a classic **stiff** problem: explicit Euler explodes into giant oscillations unless step size $h$ stays tiny (below the microsecond time constant), while implicit solvers (like Backward Euler or SPICE's Gear/trapezoidal solvers) march cleanly with big steps.",
              "twist": "Memorize the engineering rule: **Explicit = cheap per step, conditionally stable** (tiny $h$ forced on stiff circuits); **Implicit = solves an equation per step, stays stable on stiff ODEs** even at large $h$!",
              "problem": "Why do circuit simulators use **implicit** ODE solvers (like Backward Euler) instead of explicit Forward Euler on **stiff** switching circuits?",
              "answer": "Explicit solvers are only **conditionally stable** and must shrink $h$ below the fastest microsecond decay mode, whereas **implicit** solvers stay stable at much larger step sizes."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
