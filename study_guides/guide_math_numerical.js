window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-numerical",
  "subject": "Mathematics",
  "code": "Numerical",
  "title": "Numerical Methods",
  "subtitle": "Root-finding, linear systems, curve fitting and interpolation, numerical differentiation and integration, and ordinary differential equation (ODE) solvers—with method selection, convergence conditions, error tradeoffs, and failure cases.",
  "examTag": "Mathematics Reference",
  "readMinutes": 27,
  "practiceHash": "#/Mathematics/Numerical%20Methods",
  "intro": "Numerical Methods makes up 15% of Registered Electrical Engineer (REE) Mathematics. Knowing which solver fits the problem, when convergence is guaranteed, and how an algorithm can fail matters just as much as carrying out iterations. Each page starts with a focused check problem and unfolds the exact formula, step-by-step arithmetic, convergence rule, and classic exam trap.",
  "sections": [
    {
      "id": "num-errors",
      "heading": "1. Errors, Precision & When to Stop Iterating",
      "lead": "Because numerical methods approximate answers rather than solving them in closed form, you need clear error rules to measure accuracy and decide when it is safe to stop iterating.",
      "blocks": [
        {
          "type": "concept",
          "title": "True Error, Iterative Error & Scarborough Stopping Rule",
          "body": "Whenever you already know the exact benchmark value, you measure **True Percent Relative Error ($\\varepsilon_t$)**. In real engineering problems where the exact answer is unknown, you compare your latest guess against your previous guess using **Approximate Percent Relative Error ($\\varepsilon_a$)** and stop once $\\varepsilon_a$ drops below Scarborough's threshold $\\varepsilon_s$ for $n$ guaranteed significant figures.",
          "formulas": [
            {
              "label": "True Error & True Percent Relative Error",
              "eq": "\\begin{aligned} E_t &= x_{\\text{true}} - x_{\\text{approx}} \\\\ \\varepsilon_t &= \\left|\\frac{x_{\\text{true}} - x_{\\text{approx}}}{x_{\\text{true}}}\\right| \\times 100\\% \\end{aligned}",
              "diagram": {
                "id": "num-error-u-curve",
                "caption": "Total numerical error versus step size h forms a U-shaped curve: shrinking h lowers truncation error, but pushing h too small makes computer round-off error climb sharply."
              },
              "vars": [
                [
                  "$E_t$",
                  "true error (the exact benchmark value minus your numerical approximation)"
                ],
                [
                  "$\\varepsilon_t$",
                  "true percent relative error (sizes the miss relative to the exact value so different scales can be compared fairly)"
                ],
                [
                  "$x_{\\text{true}}$",
                  "exact analytical or known benchmark value"
                ],
                [
                  "$x_{\\text{approx}}$",
                  "numerical or measured estimate"
                ]
              ],
              "steps": [
                "Subtract your estimate from the exact value to obtain the signed true error: $E_t = x_{\\text{true}} - x_{\\text{approx}}$.",
                "Divide $|E_t|$ by $|x_{\\text{true}}|$ so a `1 cm` miss on a long bridge registers as tiny compared with a `1 cm` miss on a microchip.",
                "Multiply that fraction by `100%` to express the relative miss as a clean percentage."
              ],
              "variations": [
                "**Signed relative error:** Drop the absolute value bars whenever a problem asks whether your model overestimated (negative $E_t$) or underestimated (positive $E_t$).",
                "**Acceptable tolerance band:** Given a maximum allowed true percent relative error $\\varepsilon_t$, every acceptable estimate must fall inside $x_{\\text{true}}(1 \\pm \\varepsilon_t / 100)$.",
                "**Step-size error tradeoff:** Shrinking step size $h$ cuts **truncation error**, yet making $h$ too tiny causes computer **round-off error** to spike—creating a U-shaped total error curve with an optimal nonzero step size."
              ],
              "example": "Suppose an exact wire length is $10.00\\text{ cm}$ while a numerical model predicts $9.95\\text{ cm}$. Subtracting gives true error $E_t = 10.00 - 9.95 = 0.05\\text{ cm}$, and dividing by the exact benchmark $10.00\\text{ cm}$ gives true percent relative error $\\varepsilon_t = |0.05 / 10.00| \\times 100\\% = 0.50\\%$.",
              "trap": "Always divide by the exact benchmark **$x_{\\text{true}}$** in the denominator—never divide by your approximation $x_{\\text{approx}}$.",
              "problem": "An exact wire length is $10.00\\text{ cm}$ and a numerical model predicts $9.95\\text{ cm}$. Find true error $E_t$ and true percent relative error $\\varepsilon_t$.",
              "answer": "**$E_t = 0.05\\text{ cm}$**, **$\\varepsilon_t = 0.50\\%$**",
              "walkthrough": "Because the exact benchmark value $x_{\\text{true}} = 10.00\\text{ cm}$ is known, we can measure both true error $E_t$ and true percent relative error $\\varepsilon_t$ directly. Step 1 (true error): subtract the approximation from the exact length: $E_t = 10.00 - 9.95 = 0.05\\text{ cm}$ (the positive sign shows the model slightly underestimated the true length). Step 2 (relative fraction): divide $|E_t|$ by the **exact** value $10.00\\text{ cm}$—never by $9.95\\text{ cm}$—to get $0.05 / 10.00 = 0.0050$. Step 3 (percentage): multiply by $100\\%$ to obtain **$\\varepsilon_t = 0.50\\%$**, meaning the model is off by half of one percent."
            },
            {
              "label": "Approximate Relative Error & Scarborough Stopping Rule",
              "eq": "\\begin{aligned} \\varepsilon_a &= \\left|\\frac{x_{\\text{new}} - x_{\\text{old}}}{x_{\\text{new}}}\\right| \\times 100\\% \\\\ \\varepsilon_s &= 0.5 \\times 10^{2 - n}\\% \\end{aligned}",
              "vars": [
                [
                  "$\\varepsilon_a$",
                  "approximate percent relative error between two consecutive iteration guesses"
                ],
                [
                  "$x_{\\text{new}}, x_{\\text{old}}$",
                  "latest iteration guess and immediately preceding iteration guess"
                ],
                [
                  "$\\varepsilon_s$",
                  "Scarborough stopping threshold (expressed in percent)"
                ],
                [
                  "$n$",
                  "required number of guaranteed correct significant figures"
                ]
              ],
              "steps": [
                "Substitute the required number of significant figures $n$ into Scarborough's rule $\\varepsilon_s = 0.5 \\times 10^{2 - n}\\%$ to set your stopping cutoff.",
                "After each iteration, measure how much the guess moved relative to your latest value: $\\varepsilon_a = |(x_{\\text{new}} - x_{\\text{old}}) / x_{\\text{new}}| \\times 100\\%$.",
                "Continue iterating until **$\\varepsilon_a < \\varepsilon_s$**, at which point you can safely stop."
              ],
              "variations": [
                "**Handy Scarborough cutoffs:** Memorize the three most tested targets: $n = 2$ significant figures gives $0.5\\%$, $n = 3$ gives $0.05\\%$, and $n = 4$ gives $0.005\\%$.",
                "**Finding guaranteed significant figures from a given $\\varepsilon_a$:** Pick the largest integer $n$ whose threshold $0.5 \\times 10^{2 - n}\\%$ still stays strictly larger than $\\varepsilon_a$.",
                "**Protecting against a root near zero:** If $x_{\\text{new}}$ approaches `0`, dividing by $x_{\\text{new}}$ blows up—switch to checking the absolute step change $|x_{\\text{new}} - x_{\\text{old}}|$ instead."
              ],
              "example": "To guarantee $n = 3$ significant figures, Scarborough's cutoff is $\\varepsilon_s = 0.5 \\times 10^{2 - 3}\\% = 0.05\\%$. Between $x_{\\text{old}} = 1.4167$ and $x_{\\text{new}} = 1.4142$, the approximate error is $|1.4142 - 1.4167| / 1.4142 \\times 100\\% \\approx 0.177\\%$, which still exceeds $0.05\\%$—so you must run at least one more iteration.",
              "trap": "Always divide by **$x_{\\text{new}}$** (your latest improved guess) in the denominator of $\\varepsilon_a$, NOT by the stale guess $x_{\\text{old}}$.",
              "problem": "You need $n = 3$ guaranteed significant figures. Compute Scarborough's cutoff $\\varepsilon_s$, then check whether iterates $x_{\\text{old}} = 1.4167$ and $x_{\\text{new}} = 1.4142$ can stop.",
              "answer": "**$\\varepsilon_s = 0.05\\%$**, **$\\varepsilon_a = 0.177\\%$** $\\implies$ **Keep iterating** ($0.177\\% > 0.05\\%$).",
              "walkthrough": "Because iterative solvers do not know the exact root in advance, we measure step-to-step change with $\\varepsilon_a$ and compare it against Scarborough's threshold $\\varepsilon_s$. Step 1 (stopping threshold): plug $n = 3$ significant figures into $\\varepsilon_s = 0.5 \\times 10^{2 - 3}\\% = 0.5 \\times 10^{-1}\\% = 0.05\\%$. Step 2 (approximate relative error): find the absolute change $|1.4142 - 1.4167| = |-0.0025| = 0.0025$, then divide by the **newest** guess $x_{\\text{new}} = 1.4142$: $0.0025 / 1.4142 \\approx 0.0017678$. Multiply by $100\\%$ to obtain $\\varepsilon_a \\approx 0.177\\%$. Step 3 (stopping decision): because $0.177\\% > 0.05\\%$, the tolerance for $3$ guaranteed significant figures has not been met yet, so we **keep iterating**."
            }
          ],
          "bullets": [
            "**Truncation Error:** Error introduced by cutting short an exact infinite mathematical process (such as stopping a Taylor series after a few terms or replacing an infinitesimal derivative with a finite step size $h$).",
            "**Round-Off Error:** Error introduced because digital computers store only a finite number of decimal digits. **Crucial tradeoff:** shrinking step size $h$ cuts truncation error, **but** making $h$ too tiny causes subtractive cancellation and makes round-off error climb sharply.",
            "**Accuracy vs. Precision:** **Accuracy** measures how close readings are to the true calibrated benchmark, whereas **precision** (repeatability) measures how tightly repeated readings cluster together. For example, five voltmeter readings tightly grouped between `214.8 V` and `215.0 V` against a calibrated `220.0 V` standard show **high precision with low accuracy** (caused by a systematic offset or calibration bias of about `-5.1 V`). By contrast, readings scattered widely between `216 V` and `224 V` show **low precision**—even though their average sits near `220.0 V`, individual readings vary too much to trust."
          ]
        },
        {
          "type": "concept",
          "title": "IEEE 754 Floating-Point Representation & Machine Epsilon",
          "body": "Digital computers store real numbers in binary scientific notation governed by the **Institute of Electrical and Electronics Engineers (IEEE) 754** standard. Every normal floating-point number packs three fields—a **sign bit**, a **biased exponent**, and a **stored mantissa (fraction)** with an implicit leading `1`—into either **32 bits (single precision)** or **64 bits (double precision)**. Because only finitely many fraction bits fit, there is a finite gap above `1.0` called **machine epsilon ($\\varepsilon_{\\text{mach}}$)**, the smallest positive number satisfying $1 + \\varepsilon > 1$ in computer arithmetic.",
          "formulas": [
            {
              "label": "IEEE 754 Value Formula, Machine Epsilon & Subtractive Cancellation",
              "eq": "\\begin{aligned} x &= (-1)^s \\times (1.f)_2 \\times 2^{e - \\text{bias}} \\\\ \\varepsilon_{\\text{mach}} &= 2^{-p} \\quad \\big(\\text{32-bit: } 2^{-23} \\approx 1.19\\times 10^{-7};\\; \\text{64-bit: } 2^{-52} \\approx 2.22\\times 10^{-16}\\big) \\end{aligned}",
              "vars": [
                [
                  "$s$",
                  "**sign bit** (`0` = positive, `1` = negative)"
                ],
                [
                  "$e, \\text{bias}$",
                  "unsigned integer stored in the exponent field minus the fixed bias (**`127`** for 32-bit single; **`1023`** for 64-bit double) so both tiny and huge powers of `2` fit without a separate sign bit"
                ],
                [
                  "$f, p$",
                  "stored mantissa (fraction) bits with length **$p$** (**`23`** bits single, **`52`** bits double); normalized binary numbers carry an **implicit hidden `1.`** before the binary point (`24` or `53` bits total significand precision)"
                ],
                [
                  "$\\varepsilon_{\\text{mach}}$",
                  "**machine epsilon**: smallest positive gap $\\varepsilon$ such that computer arithmetic evaluates **$1 + \\varepsilon > 1$** (adding anything smaller rounds right back to `1.0`)"
                ]
              ],
              "steps": [
                "Convert the magnitude $|x|$ into binary scientific form $(1.f)_2 \\times 2^{E}$ so exactly one `1` sits to the left of the binary point.",
                "Set the sign bit (`0` positive, `1` negative), add the precision bias (`127` single or `1023` double) to the true exponent $E$ to get the stored exponent $e$, and drop the implicit leading `1` to keep the fraction bits $f$.",
                "Watch the three finite-precision failure modes: **overflow** (exceeding max normal magnitude $\\to \\pm\\infty$), **underflow** (dropping below smallest positive normal magnitude $\\to$ subnormal numbers or `0`), and **subtractive cancellation** (subtracting two nearly equal numbers wipes out leading significant digits)."
              ],
              "variations": [
                "**Unit roundoff versus machine epsilon:** Some textbooks define unit roundoff $u = \\frac{1}{2}\\varepsilon_{\\text{mach}} = 2^{-(p+1)}$ as the maximum relative rounding error under round-to-nearest—for IEEE 754 spacing at `1.0`, the smallest $1 + \\varepsilon > 1$ is $\\varepsilon_{\\text{mach}} = 2^{-23}$ (single) or $2^{-52}$ (double).",
                "**Why `0.1 + 0.2 !== 0.3` in code:** Fractions like $0.1_{10}$ repeat infinitely in base 2 (analogous to $1/3 = 0.333\\dots$ in base 10—this analogy explains repeating expansions, though base 2 affects denominators with factor `5` rather than `3`).",
                "**Fixing subtractive cancellation:** Rewrite expressions like $\\sqrt{a + 1} - \\sqrt{a}$ by multiplying numerator and denominator by the conjugate to get $\\dfrac{1}{\\sqrt{a + 1} + \\sqrt{a}}$, turning a dangerous subtraction into a safe addition."
              ],
              "example": "Encoding $-6.5_{10}$ in 32-bit IEEE 754 single precision: sign $s = 1$; $6.5_{10} = 110.1_2 = 1.101_2 \\times 2^2$; biased exponent $e = 2 + 127 = 129_{10} = 10000001_2$; fraction $f = 10100000000000000000000_2$. Decoding checks $(-1)^1(1 + 2^{-1} + 2^{-3}) \\times 2^{129 - 127} = -1.625 \\times 4 = -6.5$. Meanwhile, on a 5-significant-digit rounded calculator, direct $\\sqrt{10001} - \\sqrt{10000}$ rounds $100.0049999 \\to 100.00$ and gives $0.000000$ (**$100\\%$ error!**), whereas rationalizing to $1 / (\\sqrt{10001} + \\sqrt{10000}) = 1 / 200.00$ gives **$0.0050000$** ($0.0025\\%$ error vs. exact $0.004999875$).",
              "trap": "Never test exact equality (`a == b`) on floating-point numbers—compare $|a - b| < \\text{tol}$ instead. Also remember the bias is **`127`** (single) and **`1023`** (double), NOT `128` or `1024` (because all-zero and all-one exponent patterns are reserved for zero/subnormals and infinity/NaN).",
              "problem": "Encode **$-6.5_{10}$** in 32-bit IEEE 754 single precision (sign, 8-bit exponent, leading mantissa bits), verify it decodes back to $-6.5$, and explain why a 5-significant-digit calculator loses all accuracy computing $\\sqrt{10001} - \\sqrt{10000}$ directly versus rationalizing it.",
              "answer": "**`1 | 10000001 | 10100000000000000000000`** ($-1.625 \\times 2^2 = -6.5$); direct subtraction suffers **subtractive cancellation** ($100.00 - 100.00 = 0$, $100\\%$ error), while rationalizing to $\\frac{1}{\\sqrt{10001}+\\sqrt{10000}}$ gives **$0.0050000$** ($0.0025\\%$ error).",
              "walkthrough": "Let us encode **$-6.5_{10}$** into 32-bit IEEE 754 single precision field by field. Step 1 (sign bit): because $-6.5$ is negative, $s = 1$. Step 2 (normalize in binary): $6 = 110_2$ and $0.5 = 0.1_2$, so $6.5_{10} = 110.1_2$. Shift the binary point left $2$ places to leave one leading `1`: $1.101_2 \\times 2^2$ (true exponent $E = 2$). Step 3 (8-bit biased exponent): add single-precision bias `127`: $e = 2 + 127 = 129_{10} = 128 + 1 = 10000001_2$. Step 4 (23-bit mantissa): drop the implicit leading `1`, keeping `101` padded with twenty `0`s (`10100000000000000000000`). Check by decoding: $(-1)^1(1 + 0.5 + 0.125) \\times 2^{129 - 127} = -1.625 \\times 4 = -6.5$. Now watch **subtractive cancellation** on $\\sqrt{10001} - \\sqrt{10000}$ (exact value $0.004999875$): rounded to $5$ significant digits, $\\sqrt{10001} = 100.0049999 \\to 100.00$, so $100.00 - 100.00 = 0$ (all digits wiped out—$100\\%$ error!). Rationalizing to $\\frac{1}{\\sqrt{10001} + \\sqrt{10000}} = \\frac{1}{100.00 + 100.00} = 0.0050000$ avoids subtracting close numbers and cuts relative error to $0.0025\\%$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "IEEE 754 Single (32-Bit) vs. Double (64-Bit) Precision Summary",
          "headers": [
            "Property",
            "Single Precision (32-bit `float`)",
            "Double Precision (64-bit `double`)"
          ],
          "rows": [
            [
              "**Bit Layout (Sign / Exponent / Mantissa)**",
              "**1** sign / **8** exponent / **23** stored mantissa (`24` effective bits)",
              "**1** sign / **11** exponent / **52** stored mantissa (`53` effective bits)"
            ],
            [
              "**Exponent Bias**",
              "**`127`** (normal $E$ range: $-126$ to $+127$)",
              "**`1023`** (normal $E$ range: $-1022$ to $+1023$)"
            ],
            [
              "**Machine Epsilon ($\\varepsilon_{\\text{mach}}$)**",
              "$2^{-23} \\approx \\mathbf{1.19 \\times 10^{-7}}$ (~`7` decimal digits)",
              "$2^{-52} \\approx \\mathbf{2.22 \\times 10^{-16}}$ (~`15–16` decimal digits)"
            ],
            [
              "**Overflow Threshold (Max Normal)**",
              "$\\approx 3.40 \\times 10^{38}$ (larger values overflow to $\\pm\\infty$)",
              "$\\approx 1.80 \\times 10^{308}$ (larger values overflow to $\\pm\\infty$)"
            ],
            [
              "**Underflow Threshold (Min Positive Normal)**",
              "$\\approx 1.18 \\times 10^{-38}$ (smaller magnitudes become subnormal or flush to `0`)",
              "$\\approx 2.23 \\times 10^{-308}$ (smaller magnitudes become subnormal or flush to `0`)"
            ]
          ],
          "note": "In IEEE 754 double precision (used by JavaScript and Python `float`), `1 + 2^-53 === 1` evaluates to true because $2^{-53}$ falls below half the spacing above `1.0`, whereas `1 + 2^-52 > 1` is true.",
          "problem": "How many significant decimal digits can **32-bit single precision** reliably hold compared with **64-bit double precision**, and what happens when a calculation exceeds $3.40 \\times 10^{38}$ or falls below $1.18 \\times 10^{-38}$ in 32-bit floating point?",
          "answer": "Single holds **~7 digits** ($\\varepsilon_{\\text{mach}} = 2^{-23} \\approx 1.19\\times 10^{-7}$) vs. Double's **~15–16 digits** ($2^{-52} \\approx 2.22\\times 10^{-16}$); exceeding max **overflows to $\\pm\\infty$**, while falling below min normal **underflows** into reduced-precision subnormals or **`0`**.",
          "walkthrough": "Read precision directly from the stored mantissa length plus the hidden leading `1` bit. In **32-bit single precision**, $p = 23$ stored bits gives $24$ bits of significand precision, so machine epsilon is $2^{-23} \\approx 1.19 \\times 10^{-7}$—roughly **7 significant decimal digits** (since $\\log_{10}(2^{24}) \\approx 7.22$). In **64-bit double precision**, $p = 52$ stored bits gives $53$ effective bits, so $\\varepsilon_{\\text{mach}} = 2^{-52} \\approx 2.22 \\times 10^{-16}$—roughly **15 to 16 decimal digits** ($\\log_{10}(2^{53}) \\approx 15.95$). Going past the upper exponent limit ($3.40 \\times 10^{38}$ in 32-bit) causes **overflow**, saturating the result to $\\pm\\infty$; dropping below the smallest positive normal ($1.18 \\times 10^{-38}$) causes **underflow**, transitioning through reduced-precision subnormal numbers down to `0`."
        }
      ]
    },
    {
      "id": "num-roots",
      "heading": "2. Root-Finding Methods for $f(x) = 0$",
      "lead": "Finding a 'root' simply means locating the value of $x$ where a curve crosses zero ($f(x) = 0$). **Bracketing** methods trap the crossing between two opposite-sign endpoints (guaranteed to converge, but slower); **Open** methods project forward from guesses (much faster, but can overshoot or diverge).",
      "blocks": [
        {
          "type": "concept",
          "title": "Bracketing Methods: Bisection & False Position (Regula Falsi)",
          "body": "Both bracketing methods start with a lower guess $x_l$ and an upper guess $x_u$ whose function values have **opposite signs** ($f(x_l)f(x_u) < 0$), guaranteeing by continuity that at least one root sits inside $[x_l, x_u]$. **Bisection** splits the bracket cleanly in half every turn. **False Position** connects the two endpoints with a straight chord and picks where that chord crosses the horizontal axis.",
          "formulas": [
            {
              "label": "Bisection Method & Maximum Error Bound",
              "eq": "\\begin{aligned} x_r &= \\frac{x_l + x_u}{2} \\\\ E_{\\max} &= \\frac{x_u - x_l}{2^k} \\end{aligned}",
              "vars": [
                [
                  "$x_l, x_u$",
                  "lower and upper bracket endpoints trapping the root ($f(x_l)f(x_u) < 0$)"
                ],
                [
                  "$x_r$",
                  "midpoint estimate inside the current bracket"
                ],
                [
                  "$E_{\\max}$",
                  "worst-case remaining bracket width after $k$ halving steps"
                ],
                [
                  "$k$",
                  "number of bisection iterations completed"
                ]
              ],
              "steps": [
                "Verify that $f(x_l)$ and $f(x_u)$ have **opposite signs** ($f(x_l)f(x_u) < 0$) so a crossing is trapped inside.",
                "Compute the midpoint $x_r = (x_l + x_u) / 2$ and evaluate $f(x_r)$.",
                "Keep whichever half still flips sign: if $f(x_l)f(x_r) < 0$, move the upper bound to $x_u = x_r$; otherwise move the lower bound to $x_l = x_r$.",
                "Repeat until the error drops below tolerance—or use $E_{\\max}$ ahead of time to compute the exact iteration count $k$."
              ],
              "variations": [
                "**Counting required iterations $k$ in advance:** Set $(x_u - x_l) / 2^k \\le \\Delta x$, solve $k \\ge \\log_2\\!\\left(\\frac{x_u - x_l}{\\Delta x}\\right)$, and ALWAYS round $k$ **up** to the next whole integer.",
                "**Guaranteed linear convergence:** Because Bisection halves the bracket every step, convergence is slow (**linear**), yet it can NEVER diverge on a continuous curve with a valid sign flip.",
                "**Even-multiplicity tangent roots:** If a curve touches zero without crossing into opposite signs (such as $f(x) = (x - 2)^2$), Bisection cannot form a sign-changing bracket."
              ],
              "example": "To solve $f(x) = x^2 - 2 = 0$ on $[1, 2]$ ($f(1) = -1, f(2) = +2$), the first midpoint $x_r = 1.5$ gives $f(1.5) = +0.25 > 0$, shrinking the bracket to $[1, 1.5]$. To guarantee $E_{\\max} \\le 0.01$ from starting width $1$, you need $k \\ge \\log_2(1 / 0.01) \\approx 6.64$, which rounds up to $7$ steps ($E_{\\max} = 1 / 128 \\approx 0.0078$).",
              "trap": "Always check opposite signs $f(x_l)f(x_u) < 0$ before starting—if both ends share the same sign, the bracket does not trap a crossing.",
              "problem": "Using Bisection on $[1, 3]$ (initial width $2$), what is the **minimum number of iterations** $k$ needed to guarantee bracket error $\\le 10^{-3}$?",
              "answer": "**$11$ iterations** (since $\\log_2(2 / 10^{-3}) = \\log_2(2000) \\approx 10.97 \\implies 11$).",
              "walkthrough": "Because every Bisection step cuts the remaining bracket width strictly in half, we can calculate the exact number of iterations needed in advance from $E_{\\max} = (x_u - x_l) / 2^k$. Step 1 (set up the error bound): with initial width $x_u - x_l = 3 - 1 = 2$ and target tolerance $10^{-3} = 0.001$, require $\\frac{2}{2^k} \\le 0.001$. Step 2 (isolate $2^k$): rearrange to $2^k \\ge \\frac{2}{0.001} = 2000$. Step 3 (solve for $k$): take base-2 logarithms, $k \\ge \\log_2(2000) = \\frac{\\ln(2000)}{\\ln(2)} \\approx \\frac{7.6009}{0.6931} \\approx 10.97$. Checking powers of $2$ directly confirms why you must round **up**: $k = 10$ leaves width $2 / 1024 = 0.00195 > 0.001$ (too wide), whereas **$k = 11$** leaves $2 / 2048 = 0.000977 \\le 0.001$."
            },
            {
              "label": "False Position Method (Regula Falsi)",
              "eq": "x_r = x_u - \\frac{f(x_u)(x_l - x_u)}{f(x_l) - f(x_u)}",
              "vars": [
                [
                  "$x_l, x_u$",
                  "lower and upper bracket endpoints with opposite function signs"
                ],
                [
                  "$f(x_l), f(x_u)$",
                  "function values at the lower and upper bracket ends"
                ],
                [
                  "$x_r$",
                  "x-intercept where the straight chord connecting $(x_l, f(x_l))$ and $(x_u, f(x_u))$ crosses zero"
                ]
              ],
              "steps": [
                "Confirm that $f(x_l)$ and $f(x_u)$ have opposite signs ($f(x_l)f(x_u) < 0$).",
                "Plug $x_l$, $x_u$, $f(x_l)$, and $f(x_u)$ into the straight-chord crossing formula to compute $x_r$.",
                "Evaluate $f(x_r)$ and replace whichever endpoint shares the **same sign** as $f(x_r)$ so the root remains trapped."
              ],
              "variations": [
                "**Symmetric algebraic form:** $x_r = \\dfrac{x_l f(x_u) - x_u f(x_l)}{f(x_u) - f(x_l)}$ produces the exact same root estimate.",
                "**Modified False Position:** Whenever one bracket endpoint remains pinned for two turns in a row, divide its function value $f$ in half to break slow crawling.",
                "**Speed compared with Bisection:** Usually converges much faster than Bisection on gently curved functions while preserving guaranteed bracketing."
              ],
              "example": "Applying one False Position step to $f(x) = x^2 - 2$ on $[1, 2]$ ($f(1) = -1, f(2) = 2$) yields $x_r = 2 - \\dfrac{2(1 - 2)}{-1 - 2} = 2 - \\dfrac{2}{3} = 1.3333$, which is closer to $\\sqrt{2} \\approx 1.4142$ than Bisection's $1.5$.",
              "trap": "When a curve bends sharply on one side, one endpoint can stay pinned indefinitely while the other crawls tiny steps toward the root—making plain False Position slower than Bisection.",
              "problem": "Apply one False Position step to $f(x) = x^2 - 2$ on $[1, 2]$ ($f(1) = -1, f(2) = +2$), and name the classic failure case where False Position becomes slower than Bisection.",
              "answer": "**$x_r = 1.3333$**; False Position **stalls (pins one endpoint)** on strongly curved functions.",
              "walkthrough": "False Position keeps the root safely trapped like Bisection, but uses the function heights to draw a straight chord from $(1, -1)$ to $(2, +2)$ rather than blindly cutting at $1.5$. Step 1 (verify bracket): $f(1) = -1$ and $f(2) = +2$ have opposite signs, trapping the root in $[1, 2]$. Step 2 (substitute into the chord formula): $x_r = 2 - \\frac{2(1 - 2)}{-1 - 2}$. Evaluate the numerator $2(-1) = -2$ and the denominator $-1 - 2 = -3$, so the fraction simplifies to $\\frac{-2}{-3} = +\\frac{2}{3} \\approx 0.6667$. Step 3 (subtract): $x_r = 2 - \\frac{2}{3} = \\frac{4}{3} \\approx 1.3333$ (since $f(4/3) = -0.2222 < 0$, the updated bracket becomes $[1.3333, 2]$). Its classic weakness is **endpoint stalling**: on a strongly curved function, one bracket end stays pinned forever while the other creeps slowly toward the root."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Open Methods: Fixed-Point, Newton-Raphson & Secant",
          "body": "Open methods do not trap the root between opposite-sign endpoints—instead, they project directly toward the crossing from one or two guesses. **Newton-Raphson** is the speed champion: it follows the tangent line straight to zero and roughly **doubles the number of accurate digits on every step** (**quadratic convergence**). The **Secant Method** achieves nearly the same speed whenever differentiating $f(x)$ is inconvenient or impossible.",
          "formulas": [
            {
              "label": "1. Simple Fixed-Point Iteration",
              "eq": "x_{i+1} = g(x_i) \\quad (\\text{converges if } |g'(x)| < 1)",
              "vars": [
                [
                  "$x_i$",
                  "current root estimate"
                ],
                [
                  "$x_{i+1}$",
                  "next root estimate produced by feeding $x_i$ into $g(x)$"
                ],
                [
                  "$g(x)$",
                  "rearranged form of the equation written as $x = g(x)$"
                ],
                [
                  "$g'(x)$",
                  "first derivative of $g(x)$, whose magnitude must satisfy $|g'(x)| < 1$ near the root for convergence"
                ]
              ],
              "steps": [
                "Algebraically isolate a single $x$ on the left side of $f(x) = 0$ to form $x = g(x)$.",
                "Differentiate $g(x)$ and check the local convergence condition $|g'(x)| < 1$ near your starting guess $x_0$.",
                "Compute $x_1 = g(x_0)$, feed $x_1$ back in to get $x_2 = g(x_1)$, and repeat until $\\varepsilon_a < \\varepsilon_s$."
              ],
              "variations": [
                "**Try a different rearrangement if it diverges:** One equation $f(x) = 0$ can be rearranged into $x = g(x)$ in several ways—if your first choice has $|g'(x)| \\ge 1$, isolate a different $x$ term instead.",
                "**Smooth versus zigzag approach:** A positive slope $0 < g'(x) < 1$ steps smoothly from one side, whereas a negative slope $-1 < g'(x) < 0$ oscillates back and forth across the root as it tightens in.",
                "**Linear convergence speed:** Each iteration shrinks the remaining error by roughly the factor $|g'(r)|$."
              ],
              "example": "Rewriting $e^{-x} - x = 0$ as $x = g(x) = e^{-x}$ from $x_0 = 0$ gives $x_1 = e^{0} = 1.0$ and $x_2 = e^{-1} \\approx 0.3679$. Because $|g'(x)| = e^{-x} \\approx 0.5671 < 1$ near the root $0.5671$, the iterations converge cleanly.",
              "trap": "Whenever $|g'(x)| \\ge 1$ near the root, each new guess jumps FARTHER away from the answer—always verify $|g'(x)| < 1$ before iterating.",
              "problem": "For $e^{-x} - x = 0$ rearranged as $x = g(x) = e^{-x}$, compute $x_1$ and $x_2$ from $x_0 = 0$, and verify the local convergence test $|g'(x)| < 1$ near the root $0.5671$.",
              "answer": "**$x_1 = 1.0$, $x_2 = 0.3679$**; converges (oscillating) because $g'(0.5671) = -e^{-0.5671} = -0.5671$ has **$|g'| < 1$**.",
              "walkthrough": "Fixed-Point Iteration feeds each output directly back into $g(x) = e^{-x}$ as the next input. Step 1 (iteration 1): substitute starting guess $x_0 = 0$ to get $x_1 = e^{-0} = 1.0$. Step 2 (iteration 2): plug $x_1 = 1.0$ into $g(x)$ to get $x_2 = e^{-1.0} \\approx 0.36788$, which rounds to **$0.3679$** (notice the guesses stepped from $0$ to $1.0$ and back to $0.3679$, straddling the true root $0.5671$). Step 3 (convergence test): differentiate $g(x) = e^{-x}$ to obtain $g'(x) = -e^{-x}$. Evaluating near the root $r \\approx 0.5671$ gives $g'(0.5671) = -e^{-0.5671} \\approx -0.5671$. Because $|-0.5671| = 0.5671 < 1$, the method is guaranteed to converge locally—and the negative sign explains why the iterates zigzag cleanly into the root."
            },
            {
              "label": "2. Newton-Raphson Method (Quadratic Convergence, Order 2)",
              "eq": "x_{i+1} = x_i - \\frac{f(x_i)}{f'(x_i)}",
              "diagram": {
                "id": "num-bisection-vs-newton",
                "caption": "Comparison of bracketing versus tangent root-finding: Bisection halves a sign-changing interval step by step, whereas Newton-Raphson follows the tangent line straight to the horizontal axis."
              },
              "vars": [
                [
                  "$x_i$",
                  "current guess for the root"
                ],
                [
                  "$x_{i+1}$",
                  "updated guess where the tangent line at $(x_i, f(x_i))$ hits the horizontal axis"
                ],
                [
                  "$f(x_i)$",
                  "function height evaluated at $x_i$"
                ],
                [
                  "$f'(x_i)$",
                  "first derivative (tangent slope) evaluated at $x_i$"
                ]
              ],
              "steps": [
                "Differentiate $f(x)$ once to obtain the slope expression $f'(x)$.",
                "Evaluate both the height $f(x_i)$ and the slope $f'(x_i)$ at your current guess $x_i$ (verifying $f'(x_i) \\ne 0$).",
                "Compute $x_{i+1} = x_i - f(x_i) / f'(x_i)$ and repeat until $\\varepsilon_a < \\varepsilon_s$."
              ],
              "variations": [
                "**Quadratic convergence speed (order 2):** Near a simple root ($f'(r) \\ne 0$), each Newton-Raphson iteration roughly **doubles** the number of accurate decimal places. Compare the standard convergence orders side by side: Bisection is **linear (order 1)**, Secant is **superlinear (order $\\approx 1.618$, the golden ratio)**, Newton-Raphson is **quadratic (order 2)**, and higher-order variants such as Halley's method (using $f''$) achieve **cubic convergence (order 3)**.",
                "**Multiple roots ($f(r) = 0$ and $f'(r) = 0$):** Standard Newton drops from quadratic (order 2) to slow **linear convergence (order 1)** at a root of multiplicity $m$ unless you apply modified Newton: $x_{i+1} = x_i - m\\,f(x_i) / f'(x_i)$.",
                "**Fast scientific-calculator trick:** Enter $x_0$ and press `=` to store it in `Ans`, then type `Ans - f(Ans)/f'(Ans)` and tap `=` repeatedly to watch digits lock in."
              ],
              "example": "To compute $\\sqrt{2}$ by solving $f(x) = x^2 - 2 = 0$ ($f'(x) = 2x$) from $x_0 = 1.5$, one step gives $x_1 = 1.5 - (1.5^2 - 2) / (2 \\times 1.5) = 1.5 - 0.25 / 3 = 1.4167$—already within $0.0025$ of exact $1.4142$.",
              "trap": "Newton-Raphson fails immediately if $f'(x_i) = 0$ (a horizontal tangent causes division by zero), can overshoot or loop near inflection points, and loses quadratic speed (dropping to linear, order 1) at multiple roots.",
              "problem": "Run one Newton-Raphson step on $f(x) = x^2 - 2 = 0$ starting from $x_0 = 1.5$, and list three cases where Newton-Raphson fails or loses quadratic speed.",
              "answer": "**$x_1 = 1.4167$**; fails/degrades at **$f'(x) = 0$** (divide by zero), **inflection points / cycles** (overshoot/oscillation), and **multiple roots** (drops from order 2 to **linear, order 1**).",
              "walkthrough": "Because $f(x) = x^2 - 2$ is smooth and easy to differentiate, Newton-Raphson rides its tangent slope straight toward $\\sqrt{2}$ with **quadratic convergence (order 2)** at this simple root ($f'(r) \\ne 0$). Step 1 (differentiate): $f'(x) = 2x$. Step 2 (evaluate at $x_0 = 1.5$): height $f(1.5) = 1.5^2 - 2 = 2.25 - 2 = 0.25$, and tangent slope $f'(1.5) = 2(1.5) = 3.0$. Step 3 (update): divide $0.25 / 3.0 = 0.08333$, then subtract from $1.5$ to obtain $x_1 = 1.5 - 0.08333 = 1.4167$ (just $0.0025$ away from true $\\sqrt{2} \\approx 1.4142$ in one single turn!). Three classic failure or slowdown modes to watch for: (1) **$f'(x_i) = 0$** causes division by zero at a flat peak or valley, (2) **inflection points or poor starting guesses** fling the tangent line far away or trap it in a loop, and (3) **multiple roots** (where $f'(r) = 0$ as well) slow convergence from quadratic (order 2) down to linear (order 1)."
            },
            {
              "label": "3. Secant Method (No Derivative Needed)",
              "eq": "x_{i+1} = x_i - \\frac{f(x_i)(x_{i-1} - x_i)}{f(x_{i-1}) - f(x_i)}",
              "vars": [
                [
                  "$x_i$",
                  "most recent root guess"
                ],
                [
                  "$x_{i-1}$",
                  "previous root guess (Secant requires two starting guesses, though opposite signs are NOT required)"
                ],
                [
                  "$x_{i+1}$",
                  "next root guess where the straight secant line through the last two points hits zero"
                ],
                [
                  "$f(x_i), f(x_{i-1})$",
                  "function values evaluated at the two most recent guesses"
                ]
              ],
              "steps": [
                "Choose two initial guesses $x_0$ and $x_1$ near the root and compute $f(x_0)$ and $f(x_1)$.",
                "Plug both points into the Secant formula to compute $x_2$ (this approximates $f'(x_i)$ automatically from the straight-line slope).",
                "Always discard the oldest point ($x_0$) and carry forward the two newest points ($x_1$ and $x_2$) without checking sign changes."
              ],
              "variations": [
                "**Superlinear convergence speed:** Order of convergence is the golden ratio $\\phi \\approx 1.618$—nearly as fast as Newton-Raphson without ever finding a derivative.",
                "**Modified Secant Method:** Uses a single guess $x_i$ plus a tiny relative perturbation $\\delta x_i$ to estimate the slope on the fly.",
                "**Key contrast against False Position:** Both methods use the exact same straight-line equation, EXCEPT False Position keeps opposite signs trapped while Secant always drops the oldest point."
              ],
              "example": "Solving $f(x) = x^2 - 2 = 0$ from $x_0 = 1.0$ ($f = -1.0$) and $x_1 = 1.5$ ($f = 0.25$) gives $x_2 = 1.5 - \\dfrac{0.25(1.0 - 1.5)}{-1.0 - 0.25} = 1.5 - \\dfrac{-0.125}{-1.25} = 1.5 - 0.10 = 1.4000$.",
              "trap": "Because Secant does NOT keep the root trapped between opposite signs, poorly chosen guesses can diverge—and if $f(x_{i-1}) \\approx f(x_i)$, the nearly flat secant slope risks division by zero.",
              "problem": "Run one Secant step on $f(x) = x^2 - 2 = 0$ from $x_0 = 1.0$ ($f=-1$) and $x_1 = 1.5$ ($f=0.25$), and state its main practical advantage over Newton-Raphson.",
              "answer": "**$x_2 = 1.4000$**; main advantage: **requires no analytical derivative $f'(x)$** while still achieving superlinear order $\\phi \\approx 1.618$.",
              "walkthrough": "The Secant Method approximates Newton's tangent slope using the straight line connecting the last two points $(x_0, f(x_0)) = (1.0, -1.0)$ and $(x_1, f(x_1)) = (1.5, 0.25)$. Step 1 (numerator): compute $f(x_1)(x_0 - x_1) = 0.25(1.0 - 1.5) = 0.25(-0.5) = -0.125$. Step 2 (denominator): compute $f(x_0) - f(x_1) = -1.0 - 0.25 = -1.25$. Step 3 (divide and update): the ratio is $\\frac{-0.125}{-1.25} = +0.10$, so $x_2 = 1.5 - 0.10 = 1.4000$ (already close to $\\sqrt{2} \\approx 1.4142$). Its major practical advantage over Newton-Raphson is that it **needs zero analytical derivative $f'(x)$**—ideal for messy formulas or black-box simulations—while keeping fast superlinear convergence ($p \\approx 1.618$)."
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
              "Sign-changing bracket $[x_l, x_u]$; **Linear convergence (order 1)** ($p = 1$, halves bracket width every step).",
              "Yes (continuous, $f(x_l)f(x_u)<0$)",
              "Slow; cannot bracket even-multiplicity tangent roots like $(x - 2)^2 = 0$ where $f(x)$ touches zero without changing sign."
            ],
            [
              "**False Position**",
              "Sign-changing bracket; **Linear convergence (order 1)** (often faster than Bisection on gentle curves).",
              "Yes (bracketed)",
              "**Endpoint stalling** on strongly convex or concave curves—one bracket endpoint stays pinned while the other creeps slowly."
            ],
            [
              "**Newton-Raphson**",
              "1 guess $x_0$ plus analytical derivative $f'(x)$; **Quadratic convergence (order 2)** for a simple root ($f'(r) \\ne 0$).",
              "No (open)",
              "Fails if $f'(x) = 0$ (divide by zero), overshoots near inflection points, loops in cycles, or slows to **linear (order 1)** at multiple roots."
            ],
            [
              "**Secant**",
              "2 guesses $x_0, x_1$, **no $f'(x)$ needed**; **Superlinear convergence (order $\\approx 1.618$, the golden ratio)**.",
              "No (open)",
              "Best choice when $f'(x)$ is messy or unavailable; can diverge or suffer cancellation when $f(x_i) \\approx f(x_{i-1})$."
            ],
            [
              "**Fixed-Point**",
              "1 guess $x_0$ and rearranged $x = g(x)$; **Linear convergence (order 1)** with error factor $|g'(r)|$.",
              "Only if $|g'(x)| < 1$",
              "Spirals outward whenever $|g'(r)| \\ge 1$—rewrite $f(x) = 0$ into a gentler $g(x)$."
            ],
            [
              "**Halley's / Higher-Order**",
              "1 guess $x_0$ plus $f'(x)$ and $f''(x)$; **Cubic convergence (order 3)** for a simple root ($f'(r) \\ne 0$).",
              "No (open)",
              "Extra cost of computing second derivative $f''(x)$ each step; useful when contrasting order 1 vs. 1.618 vs. 2 vs. 3."
            ]
          ],
          "problem": "Why might an engineer choose **Secant** over **Newton-Raphson**, and why might they fall back to **Bisection** instead of either?",
          "answer": "Choose **Secant** when $f'(x)$ is costly or unavailable (retaining $\\phi \\approx 1.618$ superlinear speed); fall back to **Bisection** when reliability matters most because a sign-changing bracket on a continuous curve is **guaranteed to converge**.",
          "walkthrough": "Compare each solver's tradeoff between inputs, speed, and safety. First, pick **Secant** over **Newton-Raphson** whenever evaluating an exact derivative $f'(x)$ is algebraically messy, expensive, or unavailable (for instance, when $f(x)$ comes from a circuit simulator)—Secant approximates the slope from two points and still converges at superlinear order $\\phi \\approx 1.618$. Second, fall back to **Bisection** whenever guaranteed convergence outweighs raw speed: both Newton-Raphson and Secant are open methods that can overshoot or diverge from poor starting guesses or near flat tangents, whereas Bisection on a continuous sign-changing bracket is **mathematically guaranteed to converge**."
        },
        {
          "type": "concept",
          "title": "Multivariable Systems: Newton–Raphson With the Jacobian Matrix",
          "body": "Real electrical power-flow and nonlinear circuit equations rarely contain just one unknown—they couple $n$ nonlinear equations $\\mathbf{F}(\\mathbf{x}) = \\mathbf{0}$ in $n$ unknowns $\\mathbf{x}$. **Multivariable Newton–Raphson** replaces the single scalar derivative $f'(x)$ with the **$n \\times n$ Jacobian matrix $\\mathbf{J}$** of partial derivatives, solving one linear correction step $\\mathbf{J}\\,\\Delta\\mathbf{x} = -\\mathbf{F}$ at each iteration (avoiding computing the inverse $\\mathbf{J}^{-1}$ explicitly).",
          "formulas": [
            {
              "label": "Multivariable Newton–Raphson (Jacobian Linear Step)",
              "eq": "\\begin{aligned} \\mathbf{J}(\\mathbf{x}_k)\\,\\Delta\\mathbf{x}_k &= -\\mathbf{F}(\\mathbf{x}_k), \\quad \\mathbf{x}_{k+1} = \\mathbf{x}_k + \\Delta\\mathbf{x}_k \\\\ J_{ij} &= \\frac{\\partial F_i}{\\partial x_j} \\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{F}(\\mathbf{x}_k)$",
                  "column vector of residuals $[F_1, F_2, \\dots, F_n]^T$ evaluated at current guess $\\mathbf{x}_k$ (target is $\\mathbf{0}$)"
                ],
                [
                  "$\\mathbf{J}(\\mathbf{x}_k)$",
                  "$n \\times n$ **Jacobian matrix** collecting every first partial derivative $\\partial F_i / \\partial x_j$ (row = equation $i$, column = variable $j$)"
                ],
                [
                  "$\\Delta\\mathbf{x}_k$",
                  "step-update vector found by solving the linear system $\\mathbf{J}\\,\\Delta\\mathbf{x}_k = -\\mathbf{F}$ (using lower–upper (LU) or Gaussian elimination)"
                ],
                [
                  "$\\mathbf{x}_{k+1}$",
                  "next improved vector guess $\\mathbf{x}_k + \\Delta\\mathbf{x}_k$"
                ]
              ],
              "steps": [
                "Move all terms to the left side so every equation reads $F_i(x_1, \\dots, x_n) = 0$, and evaluate the residual vector $\\mathbf{F}(\\mathbf{x}_k)$.",
                "Build the Jacobian matrix $\\mathbf{J}$ by taking partial derivatives of each row equation $F_i$ with respect to every unknown $x_j$, then evaluate $\\mathbf{J}$ at $\\mathbf{x}_k$.",
                "Solve the linear system $\\mathbf{J}\\,\\Delta\\mathbf{x}_k = -\\mathbf{F}(\\mathbf{x}_k)$ (remember the **minus sign**!) and update $\\mathbf{x}_{k+1} = \\mathbf{x}_k + \\Delta\\mathbf{x}_k$ until $\\|\\Delta\\mathbf{x}_k\\|$ is below tolerance."
              ],
              "variations": [
                "**Direct link to 1D Newton–Raphson:** For $n = 1$, $J = f'(x)$ and $f'(x_k)\\,\\Delta x_k = -f(x_k)$ immediately yields $x_{k+1} = x_k - f(x_k)/f'(x_k)$.",
                "**AC power-grid load flow:** Power engineers use multivariable Newton–Raphson to solve real and reactive power-mismatch equations for bus voltage angles and magnitudes—usually locking in to high accuracy in 3 to 5 iterations.",
                "**Why solving $\\mathbf{J}\\,\\Delta\\mathbf{x} = -\\mathbf{F}$ beats inverting $\\mathbf{J}^{-1}$:** Forming $\\mathbf{J}^{-1}$ explicitly costs roughly $3\\times$ more work and introduces worse rounding error than solving the linear system directly."
              ],
              "example": "Solving $F_1 = x^2 + y^2 - 5 = 0$ and $F_2 = x - y - 1 = 0$ (exact root $(2, 1)$) from $(x_0, y_0) = (1.5, 1.0)$ gives $\\mathbf{F} = [-1.75,\\; -0.50]^T$ and $\\mathbf{J} = \\begin{bmatrix}3.0 & 2.0 \\\\ 1 & -1\\end{bmatrix}$. Solving $3\\Delta x + 2\\Delta y = 1.75$ and $\\Delta x - \\Delta y = 0.50$ gives $\\Delta x = 0.55,\\; \\Delta y = 0.05$, updating to $(2.05, 1.05)$—and iteration 2 lands at $(2.0008, 1.0008)$.",
              "trap": "Two easy mistakes ruin an iteration: (1) forgetting the **minus sign** on $-\\mathbf{F}(\\mathbf{x}_k)$, and (2) letting the Jacobian become **singular ($\\det \\mathbf{J} = 0$)**—analogous to $f'(x) = 0$ in 1D (in power-grid analysis, a singular Jacobian signals the voltage-collapse nose point).",
              "problem": "Run **one** multivariable Newton–Raphson step on $F_1(x, y) = x^2 + y^2 - 5 = 0$ and $F_2(x, y) = x - y - 1 = 0$ starting from $(x_0, y_0) = (1.5, 1.0)$, and state what causes the method to fail.",
              "answer": "**$(x_1, y_1) = (2.05,\\; 1.05)$** (step $\\Delta x = 0.55,\\; \\Delta y = 0.05$); fails whenever the Jacobian is **singular ($\\det \\mathbf{J} = 0$)** or from a poor starting guess.",
              "walkthrough": "Step 1 (evaluate residuals $\\mathbf{F}$ at $(1.5, 1.0)$): $F_1 = 1.5^2 + 1.0^2 - 5 = 2.25 + 1.0 - 5 = -1.75$, and $F_2 = 1.5 - 1.0 - 1 = -0.50$. Thus the right-hand side is $-\\mathbf{F} = [+1.75,\\; +0.50]^T$. Step 2 (form and evaluate the Jacobian $\\mathbf{J}$): row 1 partial derivatives are $\\partial F_1/\\partial x = 2x$ and $\\partial F_1/\\partial y = 2y$; row 2 partial derivatives are $\\partial F_2/\\partial x = 1$ and $\\partial F_2/\\partial y = -1$. At $(1.5, 1.0)$, $\\mathbf{J} = \\begin{bmatrix}3.0 & 2.0 \\\\ 1 & -1\\end{bmatrix}$ (determinant $-3 - 2 = -5 \\ne 0$). Step 3 (solve $\\mathbf{J}\\,\\Delta\\mathbf{x} = -\\mathbf{F}$): equations read $3\\Delta x + 2\\Delta y = 1.75$ and $\\Delta x - \\Delta y = 0.50$. From the second equation, $\\Delta x = \\Delta y + 0.50$; plug into the first: $3(\\Delta y + 0.50) + 2\\Delta y = 1.75 \\implies 5\\Delta y = 0.25 \\implies \\Delta y = 0.05$, and $\\Delta x = 0.55$. Step 4 (update): $(1.5 + 0.55,\\; 1.0 + 0.05) = \\mathbf{(2.05,\\; 1.05)}$, jumping close to exact $(2, 1)$ in one step. Like 1D division by $f'(x) = 0$, this method fails when **$\\det \\mathbf{J} = 0$** (singular Jacobian)."
            }
          ]
        }
      ]
    },
    {
      "id": "num-linear",
      "heading": "3. Systems of Linear Equations ($Ax = b$)",
      "lead": "Solving several linked linear equations simultaneously (such as nodal voltages or mesh currents in a power grid) uses either fixed-step **Direct** elimination or step-by-step **Iterative** solvers.",
      "blocks": [
        {
          "type": "concept",
          "title": "Direct Solvers, Pivoting, Ill-Conditioning & Least Squares",
          "body": "Direct solvers eliminate unknowns systematically in a fixed number of algebra steps. When you collect more equations than unknowns (**overdetermined system**), noisy measurements rarely satisfy every row exactly, so **Least Squares** finds the single best-fit compromise minimizing squared error.",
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
                  "Lower triangular matrix (all entries above the main diagonal are `0`)"
                ],
                [
                  "$U$",
                  "Upper triangular matrix (all entries below the main diagonal are `0`)"
                ],
                [
                  "$y$",
                  "intermediate helper vector found quickly by top-down forward substitution"
                ],
                [
                  "$x, b$",
                  "unknown solution vector and right-hand load vector"
                ]
              ],
              "steps": [
                "Factor matrix $A$ once into $L$ (which stores the elimination multipliers) and $U$ (the upper-triangular result of forward elimination).",
                "Solve $Ly = b$ from the top row downward (**forward substitution**).",
                "Solve $Ux = y$ from the bottom row upward (**back substitution**) to obtain the final unknowns $x$."
              ],
              "variations": [
                "**Testing many load cases $b_1, b_2, \\dots$:** Factor $A = LU$ just ONCE ($O(n^3)$ work), then quickly rerun $O(n^2)$ forward and back substitution for every new right-hand side $b$.",
                "**Doolittle versus Crout conventions:** Doolittle places `1`s along the diagonal of $L$, whereas Crout places `1`s along the diagonal of $U$.",
                "**Cholesky decomposition ($A = L L^T$):** Cuts computational work in half whenever $A$ is symmetric positive definite (such as resistive power-grid conductance matrices)."
              ],
              "example": "With $L = \\begin{bmatrix}1 & 0 \\\\ 2 & 1\\end{bmatrix}$, $U = \\begin{bmatrix}2 & 1 \\\\ 0 & 3\\end{bmatrix}$, and $b = \\begin{bmatrix}5 \\\\ 16\\end{bmatrix}$, forward substitution gives $y_1 = 5$ and $2(5) + y_2 = 16 \\implies y_2 = 6$, and back substitution gives $3x_2 = 6 \\implies x_2 = 2.0$ and $2x_1 + 2.0 = 5 \\implies x_1 = 1.5$.",
              "trap": "Always apply **partial pivoting** (swapping the largest-magnitude entry in the current column onto the diagonal) during elimination so you avoid dividing by zero and keep computer round-off error small.",
              "problem": "Given $L = \\begin{bmatrix}1 & 0 \\\\ 2 & 1\\end{bmatrix}$, $U = \\begin{bmatrix}2 & 1 \\\\ 0 & 3\\end{bmatrix}$, and $b = \\begin{bmatrix}5 \\\\ 16\\end{bmatrix}$, solve $Ax = b$ via $Ly = b$ then $Ux = y$, and explain why LU beats repeated Gaussian elimination for multiple load vectors $b$.",
              "answer": "**$x_1 = 1.5,\\; x_2 = 2.0$**; you factor $A = LU$ **once** ($O(n^3)$) and reuse it in $O(n^2)$ for every new $b$.",
              "walkthrough": "Because $A$ is already factored into triangular matrices $L$ and $U$, we solve two effortless triangular systems instead of eliminating variables from scratch. Step 1 (forward substitution on $Ly = b$, top to bottom): Row 1 reads $1y_1 = 5$, immediately giving $y_1 = 5$. Row 2 reads $2y_1 + 1y_2 = 16$; substitute $y_1 = 5$ to get $10 + y_2 = 16$, so $y_2 = 6$. Step 2 (back substitution on $Ux = y$, bottom to top): Row 2 reads $3x_2 = 6$, giving $x_2 = 6 / 3 = 2.0$. Row 1 reads $2x_1 + 1x_2 = 5$; substitute $x_2 = 2.0$ to get $2x_1 + 2 = 5$, so $2x_1 = 3$ and **$x_1 = 1.5$**. LU beats repeated Gaussian elimination whenever you test multiple right-hand load vectors $b$, because the expensive $O(n^3)$ matrix elimination happens only **once**, and each new load vector costs only fast $O(n^2)$ substitution."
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
                  "transpose of matrix $A$ (rows and columns swapped)"
                ],
                [
                  "$x$",
                  "best-fit unknown vector that minimizes total squared residual error $\\|Ax - b\\|^2$"
                ],
                [
                  "$b$",
                  "column vector of observed right-hand measurements"
                ]
              ],
              "steps": [
                "Write all $m$ linear measurement equations together in matrix form $Ax = b$ (with $m > n$).",
                "Multiply both sides on the left by the transpose $A^T$ to produce a compact square $n \\times n$ system $(A^T A)x = A^T b$.",
                "Solve that square system by Gaussian elimination, LU decomposition, or matrix inversion."
              ],
              "variations": [
                "**Direct matrix solution:** Whenever the columns of $A$ are linearly independent, $A^T A$ is invertible and $x = (A^T A)^{-1} A^T b$.",
                "**Polynomial curve fitting:** Stacking columns $[1, x_i, x_i^2, \\dots, x_i^d]$ into $A$ lets this exact same formula fit any degree-$d$ polynomial to noisy lab data.",
                "**Weighted Least Squares:** Insert a diagonal weight matrix $W$ to trust high-precision sensors more strongly: $A^T W A x = A^T W b$."
              ],
              "example": "Three noisy measurements of one constant voltage ($10, 12,$ and $14\\text{ V}$) give $A = [1, 1, 1]^T$ and $b = [10, 12, 14]^T$. Computing $A^T A = [3]$ and $A^T b = [36]$ solves $3x = 36 \\implies x = 12.0\\text{ V}$, which is the plain average.",
              "trap": "Never try to invert a tall rectangular matrix $A$ directly—only square matrices have ordinary inverses, so you MUST multiply on the left by $A^T$ first to make $A^T A$ square.",
              "problem": "Three noisy measurements of one constant voltage $x$ give $10, 12, 14\\text{ V}$. Set up $A^T A x = A^T b$ and find the least-squares estimate $x$.",
              "answer": "**$x = 12.0\\text{ V}$** (minimizes sum of squared residuals $\\|Ax - b\\|^2$).",
              "walkthrough": "We have $m = 3$ slightly conflicting equations ($1x = 10$, $1x = 12$, $1x = 14$) for only $n = 1$ unknown voltage, so $A = [1, 1, 1]^T$ is tall and rectangular (overdetermined) and cannot be inverted directly. The Least-Squares Normal Equations $A^T A x = A^T b$ find the single voltage minimizing total squared error. Step 1 (form the $1 \\times 1$ matrix $A^T A$): $[1\\; 1\\; 1][1, 1, 1]^T = 1(1) + 1(1) + 1(1) = [3]$. Step 2 (form the right-hand vector $A^T b$): $[1\\; 1\\; 1][10, 12, 14]^T = 1(10) + 1(12) + 1(14) = [36]$. Step 3 (solve $3x = 36$): dividing by $3$ yields **$x = 12.0\\text{ V}$**—confirming that the least-squares estimate of a single constant is literally the arithmetic mean."
            }
          ],
          "bullets": [
            "**Gaussian Elimination:** Zeroes out every entry below the main diagonal (forward elimination), then solves from the bottom row up (back substitution). **Partial Pivoting** swaps rows to place the **largest-magnitude** entry on the diagonal—preventing division by zero and minimizing round-off error.",
            "**Gauss-Jordan Elimination:** Continues eliminating both above and below the diagonal until the coefficient matrix becomes the plain identity matrix, reading off $x$ directly.",
            "**Ill-Conditioned System:** A linear system with a huge **condition number** $\\kappa(A)$ (whose equations are nearly parallel), meaning even a tiny $0.1\\%$ measurement error in $b$ triggers a massive swing in the computed answer $x$."
          ]
        },
        {
          "type": "concept",
          "title": "LU Factorization Variants: Doolittle, Crout & Cholesky (A = L L^T)",
          "body": "Factoring a square matrix $A$ into triangular factors **once** costs $O(n^3)$ floating-point operations (FLOPs), yet solving every new right-hand side (RHS) load vector $b$ afterward costs only $O(n^2)$ substitutions—an enormous speedup when simulating many fault or loading scenarios. The three classic conventions differ only in **where the diagonal `1`s sit** and whether $A$ is **symmetric positive definite (SPD)**.",
          "formulas": [
            {
              "label": "Doolittle vs. Crout LU & Operation-Count Savings",
              "eq": "\\begin{aligned} \\text{Doolittle:} &\\quad L_{ii} = 1 \\quad (A = LU,\\; U \\text{ holds row pivots}) \\\\ \\text{Crout:} &\\quad U_{ii} = 1 \\quad (A = LU,\\; L \\text{ holds column pivots}) \\\\ \\text{Cost (}m\\text{ RHS vectors):} &\\quad \\underbrace{\\tfrac{2}{3}n^3}_{\\text{factor once}} + \\underbrace{m \\cdot 2n^2}_{\\text{triangular solves}} \\ll m \\cdot \\tfrac{2}{3}n^3 \\end{aligned}",
              "vars": [
                [
                  "$L, U$",
                  "lower triangular ($L$) and upper triangular ($U$) matrices whose product equals $A$ (or $PA$ with row pivoting)"
                ],
                [
                  "$L_{ii} = 1$ (Doolittle)",
                  "**Doolittle** convention: puts `1`s along the main diagonal of **$L$**, storing elimination multipliers below the diagonal and upper echelon pivots in $U$"
                ],
                [
                  "$U_{ii} = 1$ (Crout)",
                  "**Crout** convention: puts `1`s along the main diagonal of **$U$**, keeping all nontrivial diagonal entries inside $L$"
                ],
                [
                  "$n, m$",
                  "matrix size ($n \\times n$) and number of right-hand side (RHS) load vectors $b_1, \\dots, b_m$"
                ]
              ],
              "steps": [
                "Choose **Doolittle** ($L_{ii} = 1$, standard output of Gaussian elimination) or **Crout** ($U_{ii} = 1$, common in textbook compact storage).",
                "Solve for the entries of $L$ and $U$ row by row or column by column so that multiplying $LU$ reproduces every entry of $A$ (with partial pivoting $PA = LU$ when needed).",
                "Reuse the single stored pair $(L, U)$ for every new right-hand vector $b$: solve $Ly = b$ top-down, then $Ux = y$ bottom-up in just $\\approx 2n^2$ operations each."
              ],
              "variations": [
                "**Real speedup check ($n = 100,\\; m = 10$ load vectors):** Factoring once plus $10$ triangular solves takes $\\frac{2}{3}(100)^3 + 10(2)(100)^2 \\approx 866{,}667$ FLOPs, whereas repeating full Gaussian elimination $10$ times takes $\\approx 6{,}666{,}667$ FLOPs—roughly **$7.7\\times$ faster**!",
                "**Finding $A^{-1}$ with LU:** Factor $A = LU$ once, then solve $LUx_j = e_j$ for each unit column vector $e_j$ (still cleaner and faster than naive Gauss–Jordan when solving multiple vectors directly)."
              ],
              "example": "Both conventions factor $A = \\begin{bmatrix}2 & 1 \\\\ 4 & 5\\end{bmatrix}$ identically into the same product: **Doolittle** gives $L = \\begin{bmatrix}1 & 0 \\\\ 2 & 1\\end{bmatrix}, U = \\begin{bmatrix}2 & 1 \\\\ 0 & 3\\end{bmatrix}$ (`1`s on $L$), while **Crout** shifts the pivots left to $L = \\begin{bmatrix}2 & 0 \\\\ 4 & 3\\end{bmatrix}, U = \\begin{bmatrix}1 & 0.5 \\\\ 0 & 1\\end{bmatrix}$ (`1`s on $U$).",
              "trap": "Do NOT mix the two conventions—**D**oolittle puts `1`s on the diagonal of **$L$**, whereas **C**rout puts `1`s on the diagonal of **$U$**. Also remember that if a zero pivot appears on the diagonal, you must swap rows (**partial pivoting**, $PA = LU$).",
              "problem": "Factor $A = \\begin{bmatrix}2 & 1 \\\\ 4 & 5\\end{bmatrix}$ using **both** Doolittle and Crout conventions, and compare the approximate floating-point operation (FLOP) cost of solving $m = 10$ load vectors for an $n = 100$ system by **LU once + 10 solves** versus **10 separate Gaussian eliminations**.",
              "answer": "Doolittle: $L = \\begin{bmatrix}1 & 0\\\\2 & 1\\end{bmatrix}, U = \\begin{bmatrix}2 & 1\\\\0 & 3\\end{bmatrix}$; Crout: $L = \\begin{bmatrix}2 & 0\\\\4 & 3\\end{bmatrix}, U = \\begin{bmatrix}1 & 0.5\\\\0 & 1\\end{bmatrix}$; **$866{,}667$ vs. $6{,}666{,}667$ FLOPs** (**$7.7\\times$ faster**).",
              "walkthrough": "Start with $A = \\begin{bmatrix}2 & 1 \\\\ 4 & 5\\end{bmatrix}$. **Doolittle ($L_{ii} = 1$):** match $L_{11}U_{11} = 2 \\implies U_{11} = 2$; $L_{11}U_{12} = 1 \\implies U_{12} = 1$; $L_{21}U_{11} = 4 \\implies L_{21} = 2$; and $L_{21}U_{12} + L_{22}U_{22} = 5 \\implies 2(1) + U_{22} = 5 \\implies U_{22} = 3$. Check: $\\begin{bmatrix}1 & 0\\\\2 & 1\\end{bmatrix}\\begin{bmatrix}2 & 1\\\\0 & 3\\end{bmatrix} = \\begin{bmatrix}2 & 1\\\\4 & 5\\end{bmatrix}$. **Crout ($U_{ii} = 1$):** match $L_{11}(1) = 2 \\implies L_{11} = 2$; $L_{11}U_{12} = 1 \\implies U_{12} = 0.5$; $L_{21}(1) = 4 \\implies L_{21} = 4$; and $L_{21}U_{12} + L_{22}(1) = 5 \\implies 4(0.5) + L_{22} = 5 \\implies L_{22} = 3$. **FLOP savings ($n = 100, m = 10$):** factoring once costs $\\frac{2}{3}(100)^3 \\approx 666{,}667$ FLOPs plus $10 \\times 2(100)^2 = 200{,}000$ FLOPs of triangular solves $= \\mathbf{866{,}667}$ FLOPs—versus $10 \\times 666{,}667 = \\mathbf{6{,}666{,}667}$ FLOPs for repeating Gaussian elimination, making LU about **$7.7\\times$ faster**."
            },
            {
              "label": "Cholesky Decomposition (A = L L^T — Symmetric Positive Definite Only)",
              "eq": "\\begin{aligned} A &= L L^T \\quad (\\text{cost } \\approx \\tfrac{1}{3}n^3\\text{ FLOPs}) \\\\ L_{ii} &= \\sqrt{A_{ii} - \\sum_{k=1}^{i-1} L_{ik}^2}, \\quad L_{ji} = \\frac{1}{L_{ii}}\\left(A_{ji} - \\sum_{k=1}^{i-1} L_{jk} L_{ik}\\right) \\;(j > i) \\end{aligned}",
              "vars": [
                [
                  "$A$",
                  "**symmetric positive definite (SPD)** matrix ($A = A^T$ and $x^T A x > 0$ for every nonzero vector $x$)"
                ],
                [
                  "$L, L^T$",
                  "single lower triangular factor $L$ and its transpose $L^T$ (replaces both separate $L$ and $U$ matrices, halving storage)"
                ],
                [
                  "$L_{ii}$",
                  "strictly positive diagonal entry computed with a square root"
                ],
                [
                  "$L_{ji}$",
                  "off-diagonal entry below the diagonal ($j > i$) inside column $i$"
                ]
              ],
              "steps": [
                "First verify symmetry ($A = A^T$); if any diagonal square root turns zero or negative during factorization, $A$ is NOT positive definite and Cholesky cannot be used.",
                "Proceed column by column: compute diagonal $L_{ii} = \\sqrt{A_{ii} - \\sum L_{ik}^2}$, then fill every entry below it in column $i$ by dividing by $L_{ii}$.",
                "Solve $Ax = b$ by running $Ly = b$ forward, then $L^T x = y$ backward (no row pivoting is required for SPD matrices)."
              ],
              "variations": [
                "**Why it runs twice as fast:** Because $U = L^T$ mirrors $L$ identically, Cholesky computes only half the entries (~$\\frac{1}{3}n^3$ FLOPs vs. ~$\\frac{2}{3}n^3$ for general LU) and needs **zero pivoting**.",
                "**Common electrical engineering appearances:** Resistive direct-current (DC) conductance matrices (with ground connections) and least-squares normal-equation matrices $A^T A$ are naturally symmetric positive definite (SPD)."
              ],
              "example": "For the SPD matrix $A = \\begin{bmatrix}4 & 12 & -16 \\\\ 12 & 37 & -43 \\\\ -16 & -43 & 98\\end{bmatrix}$, Cholesky computes column 1 as $L_{11}=2, L_{21}=6, L_{31}=-8$; column 2 as $L_{22}=\\sqrt{37-36}=1, L_{32}=(-43-(-48))/1=5$; and column 3 as $L_{33}=\\sqrt{98-64-25}=\\sqrt{9}=3$, giving exact $L = \\begin{bmatrix}2 & 0 & 0 \\\\ 6 & 1 & 0 \\\\ -8 & 5 & 3\\end{bmatrix}$.",
              "trap": "Never attempt Cholesky on a non-symmetric or indefinite matrix—taking the square root of a negative number fails immediately. Switch to general pivoted LU ($PA = LU$) whenever symmetry or positive definiteness is not guaranteed.",
              "problem": "Compute the Cholesky factor $L$ ($A = LL^T$) for the symmetric positive definite (SPD) matrix $A = \\begin{bmatrix}4 & 12 & -16 \\\\ 12 & 37 & -43 \\\\ -16 & -43 & 98\\end{bmatrix}$, and state two advantages over general Doolittle LU.",
              "answer": "**$L = \\begin{bmatrix}2 & 0 & 0 \\\\ 6 & 1 & 0 \\\\ -8 & 5 & 3\\end{bmatrix}$**; cuts work & storage in **half** ($\\sim \\frac{1}{3}n^3$ FLOPs) and needs **no pivoting**.",
              "walkthrough": "First verify $A$ is symmetric ($A_{12} = A_{21} = 12$, $A_{13} = A_{31} = -16$, $A_{23} = A_{32} = -43$), then build lower triangular $L$ column by column. **Column 1:** $L_{11} = \\sqrt{4} = 2$; $L_{21} = 12 / 2 = 6$; $L_{31} = -16 / 2 = -8$. **Column 2:** $L_{22} = \\sqrt{37 - L_{21}^2} = \\sqrt{37 - 36} = \\sqrt{1} = 1$; $L_{32} = \\frac{-43 - L_{31}L_{21}}{L_{22}} = \\frac{-43 - (-8)(6)}{1} = -43 + 48 = 5$. **Column 3:** $L_{33} = \\sqrt{98 - L_{31}^2 - L_{32}^2} = \\sqrt{98 - 64 - 25} = \\sqrt{9} = 3$. Every square root stayed strictly positive, confirming $A$ is symmetric positive definite (SPD) and yielding $L = \\begin{bmatrix}2 & 0 & 0 \\\\ 6 & 1 & 0 \\\\ -8 & 5 & 3\\end{bmatrix}$ (check bottom-right: $(-8)^2 + 5^2 + 3^2 = 64 + 25 + 9 = 98$). Compared with Doolittle LU, Cholesky cuts both FLOPs ($\\frac{1}{3}n^3$ vs. $\\frac{2}{3}n^3$) and matrix storage in half while staying numerically stable **without row pivoting**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "LU Factorization Selector: Doolittle vs. Crout vs. Cholesky",
          "headers": [
            "Method",
            "Diagonal Convention",
            "Matrix Requirement & Pivoting",
            "Cost (Factor Once)"
          ],
          "rows": [
            [
              "**Doolittle**",
              "$L_{ii} = 1$ (unit lower)",
              "Any invertible square matrix; partial pivoting ($PA = LU$) prevents zero/tiny pivots.",
              "$\\approx \\frac{2}{3}n^3$ FLOPs"
            ],
            [
              "**Crout**",
              "$U_{ii} = 1$ (unit upper)",
              "Any invertible square matrix; partial pivoting when needed.",
              "$\\approx \\frac{2}{3}n^3$ FLOPs"
            ],
            [
              "**Cholesky ($LL^T$)**",
              "$U = L^T$ ($L_{ii} > 0$)",
              "**Symmetric Positive Definite (SPD)** only; **no pivoting required**.",
              "$\\approx \\frac{1}{3}n^3$ FLOPs (half!)"
            ]
          ],
          "problem": "You need to solve a $200 \\times 200$ resistive direct-current (DC) nodal conductance matrix (symmetric positive definite) for $25$ different load-current vectors $b$. Which factorization should you pick and why?",
          "answer": "**Cholesky decomposition ($A = LL^T$)**—factors once in half the work ($\\sim \\frac{1}{3}n^3$), stores one triangle, needs no pivoting, and solves each of the $25$ vectors in $O(n^2)$.",
          "walkthrough": "Check two clues: (1) **multiple right-hand side (RHS) vectors** ($25$ different load currents with the same circuit matrix $A$) means you want to **factor once** and reuse triangular solves ($O(n^2)$ each) rather than re-running full elimination $25$ times; (2) the matrix is **symmetric positive definite (SPD)**, which unlocks **Cholesky ($A = LL^T$)**. Compared with Doolittle or Crout LU, Cholesky cuts the one-time factorization cost and memory footprint in **half** ($\\sim \\frac{1}{3}n^3$ vs. $\\sim \\frac{2}{3}n^3$) and requires zero row pivoting."
        },
        {
          "type": "concept",
          "title": "Eigenvalues of Large Matrices: Power Method",
          "body": "When a matrix is too huge to expand a degree-$n$ characteristic polynomial $\\det(A - \\lambda I) = 0$, the **Power Method** finds the single **dominant eigenvalue** (largest magnitude $|\\lambda_1|$) and its matching eigenvector simply by multiplying a guess vector by $A$ over and over and rescaling. Think of it as an analogy to repeated echo amplification in a room: whatever natural pitch rings loudest quickly drowns out every quieter pitch (this analogy builds intuition for why $|\\lambda_1|$ takes over—the actual proof expands the starting vector as a linear combination of eigenvectors, so each step multiplies component $i$ by $\\lambda_i^k$).",
          "formulas": [
            {
              "label": "Power Method Iteration (Dominant Eigenvalue |λ₁|)",
              "eq": "\\begin{aligned} \\mathbf{w}_{k+1} &= A\\mathbf{v}_k \\\\ \\lambda^{(k+1)} &= \\text{entry of } \\mathbf{w}_{k+1} \\text{ with largest } |\\cdot| \\quad \\left(\\text{or Rayleigh: } \\frac{\\mathbf{v}_k^T A\\mathbf{v}_k}{\\mathbf{v}_k^T \\mathbf{v}_k}\\right) \\\\ \\mathbf{v}_{k+1} &= \\frac{\\mathbf{w}_{k+1}}{\\lambda^{(k+1)}} \\end{aligned}",
              "vars": [
                [
                  "$A$",
                  "square $n \\times n$ matrix whose largest-magnitude eigenvalue $|\\lambda_1|$ is wanted"
                ],
                [
                  "$\\mathbf{v}_k$",
                  "current normalized approximate eigenvector (starting guess $\\mathbf{v}_0$ must have a nonzero component along the dominant eigenvector)"
                ],
                [
                  "$\\mathbf{w}_{k+1}$",
                  "unscaled matrix-vector product $A\\mathbf{v}_k$"
                ],
                [
                  "$\\lambda^{(k+1)}$",
                  "estimated dominant eigenvalue (keeping its **signed** value so negative dominant eigenvalues like $-5$ keep their minus sign!)"
                ]
              ],
              "steps": [
                "Pick a simple nonzero starting vector $\\mathbf{v}_0$ (such as $[1, 0, \\dots]^T$ or $[1, 1, \\dots]^T$).",
                "Multiply $\\mathbf{w}_{k+1} = A\\mathbf{v}_k$ and record the **signed** entry of $\\mathbf{w}_{k+1}$ that has the largest absolute magnitude as $\\lambda^{(k+1)}$ (or compute the Rayleigh quotient for symmetric matrices).",
                "Divide every entry of $\\mathbf{w}_{k+1}$ by $\\lambda^{(k+1)}$ to get the normalized next vector $\\mathbf{v}_{k+1}$ (keeping its largest magnitude equal to `1.0`), and repeat until $\\varepsilon_a < \\varepsilon_s$."
              ],
              "variations": [
                "**Convergence speed:** Error shrinks roughly by $|\\lambda_2 / \\lambda_1|^k$ per step—fast when $|\\lambda_1|$ towers far above $|\\lambda_2|$, slow when they are close in magnitude.",
                "**Inverse Power Method (smallest eigenvalue):** Running the exact same loop on $A^{-1}$ (solving $A\\mathbf{w}_{k+1} = \\mathbf{v}_k$ using LU factorization) converges to $1 / \\lambda_{\\min}$—essential for finding a system's smallest-magnitude eigenvalue or lowest natural frequency.",
                "**Shifted Power Method:** Applying the method to $(A - \\sigma I)^{-1}$ zeroes in on whichever eigenvalue sits closest to target shift $\\sigma$."
              ],
              "example": "For $A = \\begin{bmatrix}2 & 1 \\\\ 1 & 2\\end{bmatrix}$ (true eigenvalues $3$ and $1$) starting from $\\mathbf{v}_0 = [1, 0]^T$: pass 1 gives $\\mathbf{w}_1 = [2, 1]^T \\implies \\lambda^{(1)} = 2,\\; \\mathbf{v}_1 = [1, 0.5]^T$; pass 2 gives $\\mathbf{w}_2 = [2.5, 2.0]^T \\implies \\lambda^{(2)} = 2.5,\\; \\mathbf{v}_2 = [1, 0.8]^T$; pass 3 gives $\\mathbf{w}_3 = [2.8, 2.6]^T \\implies \\lambda^{(3)} = 2.8,\\; \\mathbf{v}_3 = [1, 0.9286]^T$—marching cleanly toward $\\lambda_1 = 3$ and $[1, 1]^T$ (while the Rayleigh quotient already hits $2.9756$ on pass 3!).",
              "trap": "Always keep the **minus sign** when scaling by a negative largest-magnitude entry (never divide blindly by $|w_{\\max}|$ or a negative dominant eigenvalue will flip sign every pass). The Power Method also stalls if $|\\lambda_1| = |\\lambda_2|$ (a tie like $+4$ and $-4$) or if $\\mathbf{v}_0$ happens to be perfectly orthogonal to the dominant eigenvector.",
              "problem": "Run **3 iterations** of the Power Method on $A = \\begin{bmatrix}2 & 1 \\\\ 1 & 2\\end{bmatrix}$ starting from $\\mathbf{v}_0 = [1, 0]^T$, and state two cases where the Power Method fails to converge.",
              "answer": "**$\\lambda^{(1)} = 2.0,\\; \\lambda^{(2)} = 2.5,\\; \\lambda^{(3)} = 2.8$** ($\\mathbf{v}_3 = [1,\\; 0.9286]^T$, approaching exact $\\lambda_1 = 3, [1, 1]^T$); fails if **$|\\lambda_1| = |\\lambda_2|$** (tied dominant magnitudes) or if $\\mathbf{v}_0$ has **zero component** along the dominant eigenvector.",
              "walkthrough": "Each pass multiplies the current vector by $A = \\begin{bmatrix}2 & 1 \\\\ 1 & 2\\end{bmatrix}$ and divides by the signed entry of largest magnitude so entries never overflow. **Iteration 1:** $\\mathbf{w}_1 = A[1, 0]^T = [2(1)+1(0),\\; 1(1)+2(0)]^T = [2.0,\\; 1.0]^T$. Largest magnitude entry is $\\lambda^{(1)} = 2.0$, giving $\\mathbf{v}_1 = [1.0,\\; 0.5]^T$. **Iteration 2:** $\\mathbf{w}_2 = A[1.0, 0.5]^T = [2.0+0.5,\\; 1.0+1.0]^T = [2.5,\\; 2.0]^T$. Largest magnitude entry is $\\lambda^{(2)} = 2.5$, giving $\\mathbf{v}_2 = [2.5/2.5,\\; 2.0/2.5]^T = [1.0,\\; 0.8]^T$. **Iteration 3:** $\\mathbf{w}_3 = A[1.0, 0.8]^T = [2.0+0.8,\\; 1.0+1.6]^T = [2.8,\\; 2.6]^T$. Largest magnitude entry is $\\lambda^{(3)} = 2.8$, giving $\\mathbf{v}_3 = [1.0,\\; 2.6/2.8]^T \\approx [1.0,\\; 0.9286]^T$. Notice the Rayleigh quotient on pass 3 gives $\\frac{1(2.8)+0.8(2.6)}{1^2+0.8^2} = \\frac{4.88}{1.64} \\approx 2.9756$, even closer to exact $\\lambda_1 = 3$. Two classic failure cases: **tied dominant magnitudes** ($|\\lambda_1| = |\\lambda_2|$, such as $+3$ and $-3$ or complex conjugate pairs) and a starting vector **orthogonal** to the dominant eigenvector."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Iterative Solvers for Huge Systems: Jacobi, Gauss-Seidel & Successive Over-Relaxation (SOR)",
          "body": "For massive mostly-zero matrices (such as a 500-bus power network), guessing an answer and refining unknowns row by row is far faster than direct elimination. **Jacobi** computes every new unknown using ONLY values frozen from the **previous** round. **Gauss-Seidel** substitutes each brand-new value **immediately** inside the very same round—typically converging roughly twice as fast while needing half the storage.",
          "formulas": [
            {
              "label": "Iterative Convergence: Spectral Radius ρ(T) < 1 vs. Sufficient Guarantees",
              "eq": "\\begin{aligned} \\text{Exact (Necessary \\& Sufficient):} &\\quad \\rho(T) < 1 \\\\ \\text{Sufficient Guarantee 1 (SDD):} &\\quad |a_{ii}| > \\sum_{j \\ne i} |a_{ij}| \\\\ \\text{Sufficient Guarantee 2 (GS):} &\\quad A \\text{ Symmetric Positive Definite (SPD)} \\end{aligned}",
              "vars": [
                [
                  "$\\rho(T) < 1$",
                  "spectral radius (largest eigenvalue magnitude $|\\lambda_i|$ of iteration matrix $T$): the **exact necessary and sufficient** condition for convergence from any starting guess"
                ],
                [
                  "$|a_{ii}| > \\sum_{j \\ne i}|a_{ij}|$",
                  "**strict diagonal dominance (SDD)**: a quick **sufficient guarantee** ensuring BOTH Jacobi and Gauss-Seidel converge"
                ],
                [
                  "SPD ($A = A^T, x^T A x > 0$)",
                  "**symmetric positive definite (SPD)**: a **sufficient guarantee** ensuring Gauss-Seidel (by the Ostrowski–Reich theorem) and successive over-relaxation ($0 < \\lambda < 2$) converge"
                ]
              ],
              "steps": [
                "In each row $i$, take the absolute value of the diagonal coefficient $|a_{ii}|$.",
                "Add the absolute values of every OTHER coefficient in that same row ($\\sum_{j \\ne i} |a_{ij}|$).",
                "If $|a_{ii}|$ strictly beats that off-diagonal sum in every row, isolate the diagonal unknown in each row and iterate with guaranteed convergence."
              ],
              "variations": [
                "**Sufficient guarantee versus necessary requirement:** Failing strict diagonal dominance does NOT prove divergence—check whether $A$ is symmetric positive definite (SPD), try swapping rows to strengthen the diagonal, or compute $\\rho(T) < 1$.",
                "**Row-swapping fix:** Simply reordering equations so each row's largest-magnitude coefficient sits on the diagonal often turns a diverging setup into a strictly diagonally dominant one in seconds.",
                "**Jacobi versus Gauss-Seidel update rule:** Jacobi holds all old values fixed until the entire sweep finishes; Gauss-Seidel plugs each freshly updated unknown into the remaining rows right away."
              ],
              "example": "In $5x_1 - x_2 = 9$ and $x_1 + 4x_2 = 10$, Row 1 satisfies $|5| > |-1|$ and Row 2 satisfies $|4| > |1|$, confirming strict diagonal dominance. Starting from $(0, 0)$, one Gauss-Seidel pass computes $x_1 = (9 + 0)/5 = 1.8$ and immediately substitutes $1.8$ into Row 2 to get $x_2 = (10 - 1.8)/4 = 2.05$.",
              "trap": "Never claim that strict diagonal dominance is **necessary** for Gauss-Seidel to converge—both strict diagonal dominance (SDD) and symmetric positive definiteness (SPD) are **sufficient guarantees**, while **$\\rho(T_{\\text{GS}}) < 1$** is the exact necessary-and-sufficient criterion.",
              "problem": "Check whether $5x_1 - x_2 = 9$ and $x_1 + 4x_2 = 10$ is strictly diagonally dominant, run **one Gauss-Seidel step** from $(0, 0)$, and state the **exact necessary-and-sufficient** convergence condition.",
              "answer": "Yes ($|5|>|-1|, |4|>|1|$); **$x_1^{(1)} = 1.8,\\; x_2^{(1)} = 2.05$**; exact necessary-and-sufficient condition is spectral radius **$\\rho(T_{\\text{GS}}) < 1$** (strict diagonal dominance and SPD are **sufficient** guarantees).",
              "walkthrough": "Step 1 (check strict diagonal dominance): in Row 1, the diagonal coefficient satisfies $|5| > |-1|$ ($5 > 1$); in Row 2, the diagonal coefficient satisfies $|4| > |1|$ ($4 > 1$). Both rows pass, so both Jacobi and Gauss-Seidel are guaranteed to converge. Step 2 (rearrange each row for its diagonal unknown): $x_1 = (9 + x_2) / 5$ and $x_2 = (10 - x_1) / 4$. Step 3 (run one Gauss-Seidel sweep from $(x_1^{(0)}, x_2^{(0)}) = (0, 0)$): first compute $x_1^{(1)} = (9 + 0) / 5 = 1.8$. Next—because Gauss-Seidel uses fresh values immediately—plug $x_1^{(1)} = 1.8$ (not old $0$) straight into Row 2: $x_2^{(1)} = (10 - 1.8) / 4 = 8.2 / 4 = 2.05$. Finally, remember that strict diagonal dominance and symmetric positive definiteness (SPD) are **sufficient guarantees**, whereas spectral radius **$\\rho(T_{\\text{GS}}) < 1$** is the exact necessary-and-sufficient convergence condition."
            },
            {
              "label": "Successive Over-Relaxation (SOR)",
              "eq": "x_i^{\\text{new}} = \\lambda\\, x_i^{\\text{GS}} + (1 - \\lambda)\\, x_i^{\\text{old}}",
              "vars": [
                [
                  "$x_i^{\\text{new}}$",
                  "blended value kept at the end of the current update"
                ],
                [
                  "$x_i^{\\text{GS}}$",
                  "fresh value just computed by the ordinary Gauss-Seidel equation"
                ],
                [
                  "$x_i^{\\text{old}}$",
                  "previous iteration's value of $x_i$"
                ],
                [
                  "$\\lambda$",
                  "relaxation weight (must stay strictly within $0 < \\lambda < 2$)"
                ]
              ],
              "steps": [
                "Calculate the ordinary Gauss-Seidel update $x_i^{\\text{GS}}$ first.",
                "Select a relaxation weight $\\lambda$ (`< 1` to stabilize an oscillating system, or `> 1` to accelerate a steady system).",
                "Blend $\\lambda x_i^{\\text{GS}} + (1 - \\lambda) x_i^{\\text{old}}$ to get $x_i^{\\text{new}}$, and use $x_i^{\\text{new}}$ immediately in the next row."
              ],
              "variations": [
                "**Under-relaxation ($0 < \\lambda < 1$):** Holds back part of each jump to calm down an oscillating or shaky system.",
                "**Ordinary Gauss-Seidel ($\\lambda = 1$):** Puts `100%` weight on the fresh value and `0%` on the old value.",
                "**Over-relaxation ($1 < \\lambda < 2$):** Pushes slightly past the ordinary Gauss-Seidel step to speed up an already-converging system."
              ],
              "example": "With previous value $x_1^{\\text{old}} = 1.0$, fresh Gauss-Seidel update $x_1^{\\text{GS}} = 1.8$, and over-relaxation weight $\\lambda = 1.25$, blending gives $x_1^{\\text{new}} = 1.25(1.8) + (1 - 1.25)(1.0) = 2.25 - 0.25 = 2.0$.",
              "trap": "Never pick $\\lambda \\ge 2$ or $\\lambda \\le 0$—Successive Over-Relaxation (SOR) is mathematically guaranteed to diverge outside the open interval $0 < \\lambda < 2$.",
              "problem": "With $x_1^{\\text{old}} = 1.0$, fresh Gauss-Seidel value $x_1^{\\text{GS}} = 1.8$, and relaxation weight $\\lambda = 1.25$, compute $x_1^{\\text{new}}$, and state the valid range of $\\lambda$.",
              "answer": "**$x_1^{\\text{new}} = 2.0$**; SOR requires **$0 < \\lambda < 2$** ($<1$ under-relaxation to stabilize; $>1$ over-relaxation to accelerate).",
              "walkthrough": "Successive Over-Relaxation (SOR) blends your newly calculated Gauss-Seidel value ($1.8$) with your old guess ($1.0$) using weight $\\lambda = 1.25$ (because $1.25 > 1$, this is over-relaxation, nudging $25\\%$ further in the direction of motion). Step 1 (complementary weight): $1 - \\lambda = 1 - 1.25 = -0.25$. Step 2 (multiply each term): $\\lambda x_1^{\\text{GS}} = 1.25(1.8) = 2.25$, and $(1 - \\lambda)x_1^{\\text{old}} = (-0.25)(1.0) = -0.25$. Step 3 (combine): $x_1^{\\text{new}} = 2.25 - 0.25 = 2.0$. For convergence, the relaxation parameter must always stay strictly inside **$0 < \\lambda < 2$** ($0 < \\lambda < 1$ dampens swings, while $1 < \\lambda < 2$ accelerates convergence; choosing $\\lambda \\le 0$ or $\\lambda \\ge 2$ guarantees divergence)."
            }
          ]
        }
      ]
    },
    {
      "id": "num-curve-fitting",
      "heading": "4. Curve Fitting: Regression vs. Interpolation",
      "lead": "Pick the tool that matches your data quality: use **Regression** for noisy lab measurements (a smooth trend curve that does not have to pass through every dot) and **Interpolation** for exact reference-table values (a curve forced strictly through every single point).",
      "blocks": [
        {
          "type": "concept",
          "title": "Nonlinear Regression (Linearizing With Natural Logarithms)",
          "body": "You can fit curved exponential or power-law models using ordinary straight-line least squares by taking natural logarithms (`ln`) of both sides first—turning curved exponents into clean straight-line slopes.",
          "formulas": [
            {
              "label": "Exponential Model Linearization (y = a e^(bx))",
              "eq": "\\begin{aligned} y &= a e^{bx} \\\\ \\ln y &= \\ln a + bx \\end{aligned}",
              "vars": [
                [
                  "$x, y$",
                  "measured data pairs (every $y$ value must be strictly positive so $\\ln y$ exists)"
                ],
                [
                  "$a$",
                  "starting amplitude (the value of $y$ when $x = 0$)"
                ],
                [
                  "$b$",
                  "exponential growth ($b > 0$) or decay ($b < 0$) rate"
                ],
                [
                  "$\\ln$",
                  "natural logarithm (converts $e^{bx}$ into a straight-line slope $bx$)"
                ]
              ],
              "steps": [
                "Transform ONLY the vertical column by replacing each $y_i$ with $Y_i = \\ln(y_i)$, leaving $x_i$ unchanged.",
                "Fit an ordinary straight line to the transformed pairs $(x_i, Y_i)$ to obtain intercept $A_0$ and slope $b$.",
                "Convert the intercept back via $a = e^{A_0}$ (keeping $b$ unchanged) and write $y = a e^{bx}$."
              ],
              "variations": [
                "**Using base-10 logarithms:** $\\log_{10} y = \\log_{10} a + (b \\log_{10} e)x$—remember to divide the base-10 slope by $\\log_{10} e \\approx 0.4343$ to recover $b$, and take $a = 10^{A_0}$.",
                "**Capacitor discharge or radioactive decay:** The exact same transformation works when $y$ shrinks over time; slope $b$ simply turns out negative.",
                "**Semi-log plot check:** Exponential data falls along a straight line on semi-log axes (`ln y` versus plain `x`)."
              ],
              "example": "Passing $y = a e^{bx}$ through $(0, 2)$ and $(2, 5.4366)$ transforms the vertical values to $\\ln(2) \\approx 0.69315$ and $\\ln(5.4366) \\approx 1.69315$. Slope $b = (1.69315 - 0.69315) / (2 - 0) = 0.50$, and intercept $A_0 = 0.69315$ gives $a = e^{0.69315} = 2.0$, so $y = 2 e^{0.5x}$.",
              "trap": "The straight-line intercept $A_0$ equals **$\\ln a$**, NOT $a$ itself—never forget to exponentiate $a = e^{A_0}$ at the final step.",
              "problem": "Fit $y = a e^{bx}$ through $(0, 2)$ and $(2, 5.4366)$ by transforming to $\\ln y = \\ln a + bx$.",
              "answer": "**$y = 2 e^{0.5x}$** ($a = 2.0,\\; b = 0.5$)",
              "walkthrough": "Taking the natural logarithm of $y = a e^{bx}$ linearizes the curve into $Y = A_0 + bx$, where $Y = \\ln y$ and $A_0 = \\ln a$. Step 1 (transform $y$ while keeping $x$ unchanged): at $x_1 = 0$, $Y_1 = \\ln(2) \\approx 0.69315$; at $x_2 = 2$, $Y_2 = \\ln(5.4366) \\approx 1.69315$. Step 2 (compute slope $b$): $b = \\frac{1.69315 - 0.69315}{2 - 0} = \\frac{1.0000}{2} = 0.50$. Step 3 (find intercept $A_0$ and recover $a$): because $x_1 = 0$, the intercept is directly $A_0 = 0.69315 = \\ln a$. Exponentiating gives $a = e^{0.69315} = 2.0$, producing **$y = 2 e^{0.5x}$** (quick check at $x = 2$: $2 e^{1.0} \\approx 5.4366$)."
            },
            {
              "label": "Power-Law Model Linearization (y = a x^b)",
              "eq": "\\begin{aligned} y &= a x^b \\\\ \\ln y &= \\ln a + b \\ln x \\end{aligned}",
              "vars": [
                [
                  "$x, y$",
                  "measured data pairs (BOTH $x > 0$ and $y > 0$ are strictly required)"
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
                  "natural logarithm (base-10 logarithm $\\log_{10}$ works identically if used on both sides)"
                ]
              ],
              "steps": [
                "Transform BOTH columns into logarithms: $X_i = \\ln(x_i)$ and $Y_i = \\ln(y_i)$.",
                "Fit an ordinary straight line to $(X_i, Y_i)$ to obtain intercept $A_0$ and slope $b$.",
                "Recover $a = e^{A_0}$ (keep exponent $b$ as-is) and write $y = a x^b$."
              ],
              "variations": [
                "**Base-10 log-log form:** Transforming both sides with $\\log_{10}$ gives the exact same slope $b$, while recovering $a = 10^{A_0}$.",
                "**Saturation-growth model ($y = \\frac{ax}{b + x}$):** Linearize with reciprocals instead of logs: $\\frac{1}{y} = \\frac{1}{a} + \\frac{b}{a}\\left(\\frac{1}{x}\\right)$.",
                "**Log-log plot check:** Power-law relationships plot as straight lines when BOTH axes are logarithmic."
              ],
              "example": "Passing $y = a x^b$ through $(1, 3)$ and $(4, 24)$ gives transformed coordinates $(0,\\; 1.0986)$ and $(1.3863,\\; 3.1781)$. Slope $b = (3.1781 - 1.0986) / 1.3863 = 1.50$ and $a = e^{1.0986} = 3.0$, yielding $y = 3 x^{1.5}$.",
              "trap": "Never include $x = 0$ or negative measurements in a log transformation—$\\ln(0)$ and logs of negative numbers are undefined.",
              "problem": "Fit $y = a x^b$ through $(1, 3)$ and $(4, 24)$ using $\\ln y = \\ln a + b \\ln x$.",
              "answer": "**$y = 3 x^{1.5}$** ($a = 3.0,\\; b = 1.5$)",
              "walkthrough": "For a power-law curve $y = a x^b$, taking natural logs on both sides transforms BOTH variables into $Y = A_0 + b X$, where $X = \\ln x$, $Y = \\ln y$, and $A_0 = \\ln a$. Step 1 (transform both points): $(1, 3)$ maps to $(\\ln 1, \\ln 3) = (0,\\; 1.0986)$, and $(4, 24)$ maps to $(\\ln 4, \\ln 24) = (1.3863,\\; 3.1781)$. Step 2 (compute slope $b$): $b = \\frac{3.1781 - 1.0986}{1.3863 - 0} = \\frac{2.0795}{1.3863} = 1.50$. Step 3 (recover $a$): because $X_1 = 0$, the intercept is directly $A_0 = 1.0986 = \\ln a$, so $a = e^{1.0986} = 3.0$. Writing the finished curve gives **$y = 3 x^{1.5}$** (quick check at $x = 4$: $3 \\times 4^{1.5} = 3 \\times 8 = 24$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Exact Interpolation: Lagrange, Newton Divided-Difference & Cubic Splines",
          "body": "Given $n + 1$ exact table points $(x_0, f_0), \\dots, (x_n, f_n)$, one unique polynomial of degree at most $n$ passes strictly through every single point. **Lagrange** writes that polynomial directly as a weighted sum, while **Newton's Divided-Difference** builds it layer by layer so you can add an extra table point without starting over.",
          "formulas": [
            {
              "label": "Lagrange Interpolating Polynomial",
              "eq": "\\begin{aligned} P_n(x) &= \\sum_{i=0}^{n} L_i(x)\\,f(x_i) \\\\ L_i(x) &= \\prod_{j \\ne i} \\frac{x - x_j}{x_i - x_j} \\end{aligned}",
              "vars": [
                [
                  "$P_n(x)$",
                  "degree-$n$ polynomial estimating $f(x)$ between known exact table entries"
                ],
                [
                  "$L_i(x)$",
                  "Lagrange blending weight equal to `1` at $x = x_i$ and `0` at every other known $x_j$"
                ],
                [
                  "$x_i, f(x_i)$",
                  "known exact table coordinates"
                ],
                [
                  "$n$",
                  "polynomial degree (requires $n + 1$ known data points)"
                ]
              ],
              "steps": [
                "Select the $n + 1$ closest known points bracketing your target value $x$.",
                "For each point $i$, construct its weight $L_i(x)$ by multiplying $(x - x_j) / (x_i - x_j)$ across all OTHER points $j \\ne i$.",
                "Verify that all weights $L_i(x)$ add up to `1.0`, then multiply each weight by its table height $f(x_i)$ and sum the products."
              ],
              "variations": [
                "**Linear interpolation ($n = 1$, 2 points):** Simplifies directly to ordinary straight-line interpolation between two table rows.",
                "**Quadratic interpolation ($n = 2$, 3 points):** Fits one unique parabola passing strictly through three nearby table rows.",
                "**Unequal table spacing:** Works seamlessly even when the known $x$-values are NOT equally spaced."
              ],
              "example": "To estimate $f(2)$ from $(1, 1)$ and $(4, 16)$, the two weights are $L_0(2) = (2 - 4)/(1 - 4) = 2/3$ and $L_1(2) = (2 - 1)/(4 - 1) = 1/3$ (summing to $1$), giving $P_1(2) = (2/3)(1) + (1/3)(16) = 18/3 = 6.0$.",
              "trap": "Built-in arithmetic check: your Lagrange weights $L_i(x)$ MUST ALWAYS sum to `1.0` at every target $x$ ($2/3 + 1/3 = 1$)—if they do not, recheck your subtractions.",
              "problem": "Estimate $f(2)$ by linear Lagrange interpolation from $(1, 1)$ and $(4, 16)$, and check that the weights $L_0(2) + L_1(2)$ sum to $1$.",
              "answer": "**$P_1(2) = 6.0$** ($L_0 = 2/3,\\; L_1 = 1/3$, sum $= 1$).",
              "walkthrough": "With $2$ exact table points $(x_0, f_0) = (1, 1)$ and $(x_1, f_1) = (4, 16)$, linear Lagrange interpolation ($n = 1$) blends the two heights using distance-based weights that equal $1$ at their own node and $0$ at the other. Step 1 (first weight $L_0$ at $x = 2$): $L_0(2) = \\frac{2 - 4}{1 - 4} = \\frac{-2}{-3} = \\frac{2}{3}$. Step 2 (second weight $L_1$ at $x = 2$): $L_1(2) = \\frac{2 - 1}{4 - 1} = \\frac{1}{3}$. Check the sum: $\\frac{2}{3} + \\frac{1}{3} = 1.0$ (and because $x = 2$ sits twice as close to $1$ as to $4$, $(1, 1)$ rightly gets twice the weight). Step 3 (weighted blend): $P_1(2) = \\frac{2}{3}(1) + \\frac{1}{3}(16) = \\frac{2}{3} + \\frac{16}{3} = \\frac{18}{3} = 6.0$."
            },
            {
              "label": "Newton's Divided-Difference Interpolation",
              "eq": "\\begin{aligned} P_n(x) &= b_0 + b_1(x - x_0) + b_2(x - x_0)(x - x_1) + \\cdots \\\\ f[x_i, x_j] &= \\frac{f(x_j) - f(x_i)}{x_j - x_i} \\end{aligned}",
              "vars": [
                [
                  "$P_n(x)$",
                  "degree-$n$ interpolating polynomial (algebraically identical to Lagrange's polynomial)"
                ],
                [
                  "$b_0, b_1, b_2$",
                  "top-diagonal coefficients: $b_0 = f(x_0)$, $b_1 = f[x_0, x_1]$, $b_2 = f[x_0, x_1, x_2]$"
                ],
                [
                  "$f[x_i, x_j]$",
                  "first divided difference (the straight-line slope between two adjacent points)"
                ],
                [
                  "$x_i$",
                  "known table $x$-coordinates (unequal spacing is completely fine)"
                ]
              ],
              "steps": [
                "Set $b_0 = f(x_0)$ and calculate the first-level slopes $f[x_i, x_{i+1}] = (f_{i+1} - f_i) / (x_{i+1} - x_i)$.",
                "Calculate the second-level divided difference $b_2 = f[x_0, x_1, x_2] = (f[x_1, x_2] - f[x_0, x_1]) / (x_2 - x_0)$, dividing by the outermost span.",
                "Substitute top-diagonal coefficients $b_0, b_1, b_2, \\dots$ and your target $x$ into $P_n(x)$."
              ],
              "variations": [
                "**Easy upgrade to higher degree:** Adding one more table point simply appends ONE extra term at the end without recalculating $b_0, b_1,$ or $b_2$.",
                "**Built-in error estimate:** The magnitude of the final added term $b_n(x - x_0)\\cdots(x - x_{n-1})$ estimates the truncation error of the lower-degree polynomial.",
                "**Guaranteed uniqueness:** Newton's Divided-Difference and Lagrange ALWAYS produce the exact same value $P_n(x)$ for the same set of points."
              ],
              "example": "From $(1, 1), (2, 4), (4, 16)$, we find $b_0 = 1$, $b_1 = (4 - 1)/(2 - 1) = 3$, $f[2, 4] = (16 - 4)/(4 - 2) = 6$, and $b_2 = (6 - 3)/(4 - 1) = 1$. Evaluating at $x = 3$ gives $P_2(3) = 1 + 3(3 - 1) + 1(3 - 1)(3 - 2) = 9.0$.",
              "trap": "For second and higher divided differences, ALWAYS divide by the **outermost** $x$-span ($x_2 - x_0$), NOT by adjacent $x$-values!",
              "problem": "Build Newton's quadratic divided-difference polynomial through $(1,1), (2,4), (4,16)$ and evaluate $P_2(3)$.",
              "answer": "**$P_2(3) = 9.0$** ($b_0 = 1,\\; b_1 = 3,\\; b_2 = 1$).",
              "walkthrough": "Because the three points $(1, 1), (2, 4), (4, 16)$ are unequally spaced, Newton's Divided-Difference table handles the spacing cleanly while building the parabola layer by layer. Step 1 (zeroth and first differences): start with $b_0 = f(1) = 1$. Compute the two first-level slopes: $b_1 = f[1, 2] = \\frac{4 - 1}{2 - 1} = \\frac{3}{1} = 3$, and $f[2, 4] = \\frac{16 - 4}{4 - 2} = \\frac{12}{2} = 6$. Step 2 (second divided difference): subtract those two slopes and divide by the **outermost** span $x_2 - x_0 = 4 - 1 = 3$: $b_2 = f[1, 2, 4] = \\frac{6 - 3}{4 - 1} = \\frac{3}{3} = 1$. Step 3 (evaluate $P_2(3)$): write $P_2(x) = 1 + 3(x - 1) + 1(x - 1)(x - 2)$, then plug in $x = 3$: $P_2(3) = 1 + 3(2) + 1(2)(1) = 1 + 6 + 2 = 9.0$ (exact for $f(x) = x^2$!)."
            }
          ],
          "bullets": [
            "**Cubic Splines & Runge's Phenomenon:** Forcing one high-degree polynomial through many equally spaced points triggers wild oscillations near the interval ends (**Runge's Phenomenon**). **Cubic Splines** prevent those wiggles by joining smooth piecewise degree-3 curves between adjacent pairs of points so that heights, first derivatives, and second derivatives match smoothly at every knot."
          ]
        }
      ]
    },
    {
      "id": "num-diff-int",
      "heading": "5. Numerical Differentiation & Integration",
      "lead": "When you have only tabulated numbers rather than a tidy algebraic formula to differentiate or integrate, finite differences estimate slopes from neighboring points and Newton-Cotes rules estimate areas from simple geometric shapes.",
      "blocks": [
        {
          "type": "concept",
          "title": "Finite-Difference Derivatives (Estimating Slope From Equally Spaced Points)",
          "body": "Suppose data points are spaced equally apart by step size $h$. Looking **only ahead** (Forward Difference) or **only behind** (Backward Difference) leaves error of order $O(h)$. Looking symmetrically to **both sides** (**Central Difference**) cancels the leading curvature error term and jumps immediately to $O(h^2)$ accuracy.",
          "formulas": [
            {
              "label": "Forward & Backward First Derivatives — Accuracy O(h)",
              "eq": "\\begin{aligned} f'(x_i) &\\approx \\frac{f(x_{i+1}) - f(x_i)}{h} \\quad (\\text{Forward}) \\\\ f'(x_i) &\\approx \\frac{f(x_i) - f(x_{i-1})}{h} \\quad (\\text{Backward}) \\end{aligned}",
              "vars": [
                [
                  "$f'(x_i)$",
                  "estimated first derivative (slope) at table point $x_i$"
                ],
                [
                  "$h$",
                  "equal horizontal spacing between adjacent table points ($h = x_{i+1} - x_i$)"
                ],
                [
                  "$f(x_{i+1}), f(x_i), f(x_{i-1})$",
                  "function heights one step right, at the point itself, and one step left"
                ],
                [
                  "$O(h)$",
                  "first-order truncation error (halving step size $h$ cuts truncation error in half)"
                ]
              ],
              "steps": [
                "Verify the constant step spacing $h = x_{i+1} - x_i$ between neighboring table entries.",
                "Use **Forward** at the very start of a table (where no left neighbor exists) or **Backward** at the very end of a table (where no right neighbor exists).",
                "Subtract the two adjacent heights—always right value minus left value—and divide by $h$."
              ],
              "variations": [
                "**Higher-accuracy 3-point Forward $O(h^2)$:** $f'(x_i) \\approx \\dfrac{-f(x_{i+2}) + 4f(x_{i+1}) - 3f(x_i)}{2h}$ upgrades a start-of-table derivative to second-order accuracy.",
                "**Higher-accuracy 3-point Backward $O(h^2)$:** $f'(x_i) \\approx \\dfrac{3f(x_i) - 4f(x_{i-1}) + f(x_{i-2})}{2h}$ upgrades an end-of-table derivative to second-order accuracy.",
                "**Interior table points:** Whenever both left and right neighbors are available, prefer Central Difference to gain $O(h^2)$ accuracy."
              ],
              "example": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$, we have $f(2.9) = 8.41$, $f(3.0) = 9.00$, and $f(3.1) = 9.61$. Forward difference gives $(9.61 - 9.00)/0.1 = 6.1$ and Backward difference gives $(9.00 - 8.41)/0.1 = 5.9$ (exact derivative is $6.0$).",
              "trap": "Always subtract **right minus left**—reversing the subtraction order flips the sign of your estimated slope.",
              "problem": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$, compute the Forward and Backward $O(h)$ derivative estimates and compare with exact $f'(3) = 6.0$.",
              "answer": "**Forward $= 6.1$**, **Backward $= 5.9$** (both carry $O(h)$ error of $\\pm 0.1$).",
              "walkthrough": "One-sided finite differences approximate the tangent slope at $x = 3$ using the chord one step ahead ($3.1$) or one step behind ($2.9$). Step 1 (evaluate the three heights): $f(2.9) = 2.9^2 = 8.41$, $f(3.0) = 3.0^2 = 9.00$, and $f(3.1) = 3.1^2 = 9.61$. Step 2 (Forward difference): $\\frac{f(3.1) - f(3.0)}{0.1} = \\frac{9.61 - 9.00}{0.1} = \\frac{0.61}{0.1} = 6.1$, which overestimates exact $6.0$ by $+0.1$. Step 3 (Backward difference): $\\frac{f(3.0) - f(2.9)}{0.1} = \\frac{9.00 - 8.41}{0.1} = \\frac{0.59}{0.1} = 5.9$, which underestimates exact $6.0$ by $-0.1$. Both errors are proportional to $h = 0.1$ ($O(h)$) because $x^2$ bends upward, tilting the forward chord slightly steeper and the backward chord slightly flatter than the true tangent."
            },
            {
              "label": "Central First Derivative — Higher Accuracy O(h²)",
              "eq": "f'(x_i) \\approx \\frac{f(x_{i+1}) - f(x_{i-1})}{2h}",
              "vars": [
                [
                  "$f'(x_i)$",
                  "estimated first derivative (slope) at an interior table point $x_i$"
                ],
                [
                  "$h$",
                  "equal step size separating adjacent points"
                ],
                [
                  "$f(x_{i+1}), f(x_{i-1})$",
                  "function values one step to the right and one step to the left"
                ],
                [
                  "$O(h^2)$",
                  "second-order truncation error (halving step size $h$ cuts truncation error by **$4\\times$**)"
                ]
              ],
              "steps": [
                "Read the function values one step ahead $f(x_{i+1})$ and one step behind $f(x_{i-1})$.",
                "Subtract $f(x_{i+1}) - f(x_{i-1})$ (notice the center height $f(x_i)$ drops out completely).",
                "Divide by **$2h$**—the full horizontal distance across both steps."
              ],
              "variations": [
                "**Richardson Extrapolation:** Combines a coarse step-$h$ estimate and a finer step-$h/2$ estimate via $D = \\frac{4}{3}D(h/2) - \\frac{1}{3}D(h)$ to jump all the way to $O(h^4)$ accuracy.",
                "**Exact for all parabolas:** Central Difference returns the **exact** derivative for any quadratic function $ax^2 + bx + c$.",
                "**Exact average of Forward and Backward:** Algebraically, Central Difference equals half the sum of the Forward and Backward differences."
              ],
              "example": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$, Central Difference gives $(3.1^2 - 2.9^2) / (2 \\times 0.1) = (9.61 - 8.41) / 0.2 = 1.20 / 0.2 = 6.0$—matching the exact derivative identically.",
              "trap": "Do NOT forget the factor of **`2`** in the denominator $2h$—dividing by $h$ alone doubles your slope estimate.",
              "problem": "Compute the Central Difference $O(h^2)$ estimate of $f'(3)$ for $f(x) = x^2$ with $h = 0.1$, and explain why it cancels the leading error term.",
              "answer": "**$6.0$** (exact for quadratics; symmetric $\\pm h$ points cancel the $f''(x)h$ term).",
              "walkthrough": "Because $x = 3$ has symmetric neighbors $3.1$ and $2.9$ on both sides, Central Difference cancels the leading curvature error: in the Taylor expansions of $f(x + h)$ and $f(x - h)$, the $+\\frac{h^2}{2}f''(x)$ terms have the exact same sign, so subtracting $f(x + h) - f(x - h)$ wipes them out cleanly and leaves $O(h^2)$ accuracy. Step 1 (evaluate both neighbors): $f(3.1) = 3.1^2 = 9.61$ and $f(2.9) = 2.9^2 = 8.41$. Step 2 (subtract and divide by full two-step span $2h = 2(0.1) = 0.2$): $f'(3) \\approx \\frac{9.61 - 8.41}{0.2} = \\frac{1.20}{0.2} = 6.0$. For $x^2$, the third derivative is zero, so the estimate is **exact**—and for general smooth curves, halving $h$ cuts Central error by $4\\times$."
            },
            {
              "label": "Central Second Derivative — Accuracy O(h²)",
              "eq": "f''(x_i) \\approx \\frac{f(x_{i+1}) - 2f(x_i) + f(x_{i-1})}{h^2}",
              "vars": [
                [
                  "$f''(x_i)$",
                  "estimated second derivative (curvature or acceleration) at $x_i$"
                ],
                [
                  "$h$",
                  "equal step size between consecutive points"
                ],
                [
                  "$f(x_{i-1}), f(x_i), f(x_{i+1})$",
                  "left, center, and right function heights"
                ]
              ],
              "steps": [
                "Read three consecutive equally spaced values: left $f(x_{i-1})$, center $f(x_i)$, and right $f(x_{i+1})$.",
                "Form the numerator $f(x_{i+1}) - 2f(x_i) + f(x_{i-1})$ (measuring how much the slope changes across $x_i$).",
                "Divide by **$h^2$** to estimate the curvature $f''(x_i)$."
              ],
              "variations": [
                "**Forward second derivative (start edge):** $\\dfrac{f(x_{i+2}) - 2f(x_{i+1}) + f(x_i)}{h^2}$ uses three points moving rightward.",
                "**Backward second derivative (end edge):** $\\dfrac{f(x_i) - 2f(x_{i-1}) + f(x_{i-2})}{h^2}$ uses three points moving leftward.",
                "**High sensitivity to noise:** Because you divide by the very tiny number $h^2$, small sensor noise or floating-point rounding gets amplified rapidly if $h$ is pushed too small."
              ],
              "example": "For $f(x) = x^2$ at $x = 3$ with $h = 0.1$, substituting $f(2.9) = 8.41$, $f(3.0) = 9.00$, and $f(3.1) = 9.61$ gives $(9.61 - 18.00 + 8.41) / (0.1^2) = 0.02 / 0.01 = 2.0$ (exact).",
              "trap": "Watch two easy slips: the denominator is **$h^2$** (NOT $2h$), and the middle height $f(x_i)$ is multiplied by **$-2$**.",
              "problem": "Estimate $f''(3)$ for $f(x) = x^2$ using $h = 0.1$ and the 3-point central formula.",
              "answer": "**$2.0$** (exact).",
              "walkthrough": "The second derivative measures how fast the slope itself changes (curvature), which the 3-point central formula estimates by taking the difference between the forward slope and backward slope and dividing by $h$. Step 1 (evaluate the three heights): $f(2.9) = 2.9^2 = 8.41$, $f(3.0) = 3.0^2 = 9.00$, and $f(3.1) = 3.1^2 = 9.61$. Step 2 (compute numerator and denominator separately): numerator $f(3.1) - 2f(3.0) + f(2.9) = 9.61 - 2(9.00) + 8.41 = 9.61 - 18.00 + 8.41 = 0.02$; denominator $h^2 = (0.1)^2 = 0.01$. Step 3 (divide): $f''(3) \\approx \\frac{0.02}{0.01} = 2.0$, matching the exact second derivative of $x^2$ identically."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Newton-Cotes Integration: Trapezoidal, Simpson's 1/3 & Simpson's 3/8",
          "body": "Slice the integration span $[a, b]$ into $n$ equal panels of width $h = (b - a) / n$. The **Trapezoidal Rule** joins points with straight lines (works for ANY integer $n \\ge 1$). **Simpson's 1/3 Rule** fits smooth parabolas across **pairs** of panels (so **$n$ MUST be even**). **Simpson's 3/8 Rule** fits smooth cubics across **triplets** of panels (so **$n$ MUST be a multiple of 3**).",
          "formulas": [
            {
              "label": "1. Composite Trapezoidal Rule (Any n ≥ 1, Error O(h²))",
              "eq": "\\begin{aligned} I &\\approx \\frac{h}{2}\\left[f_0 + 2\\sum_{i=1}^{n-1} f_i + f_n\\right] \\\\ h &= \\frac{b - a}{n} \\end{aligned}",
              "vars": [
                [
                  "$I$",
                  "estimated definite integral (signed area $\\int_a^b f(x)\\,dx$)"
                ],
                [
                  "$n$",
                  "number of equal panels (works for ANY positive whole number $n$)"
                ],
                [
                  "$h$",
                  "panel width computed as $h = (b - a) / n$"
                ],
                [
                  "$f_0, \\dots, f_n$",
                  "function heights at equally spaced grid points $x_0 = a,\\; x_1 = a + h,\\; \\dots,\\; x_n = b$"
                ]
              ],
              "steps": [
                "Compute the panel width $h = (b - a) / n$ and evaluate all $n + 1$ function heights $f_0, f_1, \\dots, f_n$.",
                "Form the bracket sum by taking the two outer endpoints $f_0$ and $f_n$ once, plus **$2\\times$** every interior height $f_1, \\dots, f_{n-1}$.",
                "Multiply that bracket sum by $h / 2$ to get the estimated area."
              ],
              "variations": [
                "**Single panel ($n = 1$):** Collapses to one plain trapezoid: $I \\approx \\frac{b - a}{2}[f(a) + f(b)]$.",
                "**Unequally spaced data tables:** Sum each individual trapezoid separately: $\\sum \\frac{x_{i+1} - x_i}{2}(f_i + f_{i+1})$.",
                "**Error scaling:** Global truncation error is $O(h^2)$—doubling the panel count $n$ cuts error by **$4\\times$**, and the rule is exact for straight lines."
              ],
              "example": "Integrating $x^2$ from $0$ to $2$ with $n = 2$ panels ($h = 1$) gives heights $f_0 = 0, f_1 = 1, f_2 = 4$, so $I \\approx (1/2)[0 + 2(1) + 4] = 3.0$ (exact integral is $8/3 \\approx 2.667$).",
              "trap": "Only the **interior** heights $f_1, \\dots, f_{n-1}$ are shared by two neighboring trapezoids and multiplied by `2`—never double the endpoints $f_0$ and $f_n$.",
              "problem": "Estimate $\\int_0^2 x^2\\,dx$ using the Composite Trapezoidal Rule with $n = 2$ ($h = 1$), and state whether it overestimates or underestimates a concave-up curve.",
              "answer": "**$3.0$** (exact is $8/3 = 2.667$); **overestimates** concave-up curves ($f'' > 0$) because chords sit above the curve.",
              "walkthrough": "The Composite Trapezoidal Rule slices $[0, 2]$ into $n = 2$ equal panels of width $h = (2 - 0) / 2 = 1$ and replaces the curve across each panel with a straight chord. Step 1 (evaluate heights at $x = 0, 1, 2$): $f_0 = 0^2 = 0$, $f_1 = 1^2 = 1$, and $f_2 = 2^2 = 4$. Step 2 (apply `1 - 2 - 1` weights): take endpoints once and double the interior height, giving $0 + 2(1) + 4 = 6$. Step 3 (multiply by $h/2 = 1/2$): $I \\approx \\frac{1}{2}(6) = 3.0$. Because the exact integral is $\\frac{8}{3} \\approx 2.667$, the Trapezoidal estimate **overestimates** by $\\frac{1}{3}$ (matching the error formula $E_T = -\\frac{b - a}{12} h^2 f''(\\xi) = -\\frac{2}{12}(1)^2(2) = -\\frac{1}{3}$), since straight chords always arch above a concave-up curve ($f'' > 0$)."
            },
            {
              "label": "2. Composite Simpson's 1/3 Rule (n MUST Be Even, Error O(h⁴))",
              "eq": "\\begin{aligned} I &\\approx \\frac{h}{3}\\left[f_0 + 4\\!\\sum_{\\text{odd }i} f_i + 2\\!\\sum_{\\text{even }i} f_i + f_n\\right] \\\\ h &= \\frac{b - a}{n} \\quad (n\\text{ must be even}) \\end{aligned}",
              "diagram": {
                "id": "num-trap-vs-simpson",
                "caption": "Comparison of Trapezoidal straight-line chords against Simpson's 1/3 smooth parabolic arcs, showing why parabolas hug curved functions far more closely across each pair of panels."
              },
              "vars": [
                [
                  "$I$",
                  "estimated definite integral (exact for all polynomials up to **degree 3**)"
                ],
                [
                  "$h$",
                  "equal panel width $h = (b - a) / n$"
                ],
                [
                  "$n$",
                  "number of equal panels (**MUST be even**: `2, 4, 6, ...`)"
                ],
                [
                  "$f_0, f_n$",
                  "first and last endpoint heights (weight `1`)"
                ],
                [
                  "$\\sum_{\\text{odd }i} f_i,\\; \\sum_{\\text{even }i} f_i$",
                  "sums of interior odd-indexed heights (`f_1, f_3, ...`, weight `4`) and interior even-indexed heights (`f_2, f_4, ...`, weight `2`)"
                ]
              ],
              "steps": [
                "Confirm the number of panels $n$ is **even** (which means an **odd** number of table points $n + 1$) and calculate $h = (b - a) / n$.",
                "Multiply the heights by the alternating weight pattern `1 - 4 - 2 - 4 - ... - 4 - 1`.",
                "Add all weighted heights together and multiply by $h / 3$."
              ],
              "variations": [
                "**Single pair of panels ($n = 2$):** Reduces cleanly to the `1 - 4 - 1` rule: $I \\approx \\frac{h}{3}[f_0 + 4f_1 + f_2]$.",
                "**Handling an odd panel count (such as $n = 5$):** Apply Simpson's 1/3 to **2 panels** and Simpson's 3/8 to the remaining **3 panels**, then add the two results to preserve $O(h^4)$ accuracy everywhere.",
                "**Rapid error shrinkage:** Global truncation error is $O(h^4)$—doubling $n$ cuts error by **$16\\times$**."
              ],
              "example": "Integrating $x^3$ from $0$ to $2$ with $n = 2$ ($h = 1$) evaluates $f = [0, 1, 8]$ and yields $I \\approx (1/3)[0 + 4(1) + 8] = (1/3)(12) = 4.0$, matching the exact calculus integral.",
              "trap": "Never apply Simpson's 1/3 alone when $n$ is odd—and remember $n$ counts **intervals (panels)**, which is always `1` less than the number of points in your table.",
              "problem": "Estimate $\\int_0^2 x^3\\,dx$ using Simpson's 1/3 Rule with $n = 2$ ($h = 1$), and explain why $n$ must be even.",
              "answer": "**$4.0$** (exact for all cubics!); $n$ must be **even** because each parabolic arc spans a pair of $2$ panels.",
              "walkthrough": "Simpson's 1/3 Rule fits a smooth parabola through every group of $3$ consecutive points, which spans exactly $2$ equal panels—that is why the total panel count $n$ **must be even**. Here $[0, 2]$ with $n = 2$ gives $h = (2 - 0) / 2 = 1$. Step 1 (evaluate heights at $x = 0, 1, 2$): $f_0 = 0^3 = 0$, $f_1 = 1^3 = 1$, and $f_2 = 2^3 = 8$. Step 2 (apply `1 - 4 - 1` weights): $0 + 4(1) + 8 = 12$. Step 3 (multiply by $h/3 = 1/3$): $I \\approx \\frac{1}{3}(12) = 4.0$. Comparing with the exact calculus integral $[x^4 / 4]_0^2 = 16 / 4 = 4.0$ confirms an exact answer—its $O(h^4)$ error depends on the fourth derivative $f^{(4)}$, which equals zero for every polynomial up to degree $3$."
            },
            {
              "label": "3. Simpson's 3/8 Rule (3 Panels or Multiple of 3, Error O(h⁴))",
              "eq": "I \\approx \\frac{3h}{8}\\left[f_0 + 3f_1 + 3f_2 + f_3\\right], \\quad h = \\frac{b - a}{3}",
              "vars": [
                [
                  "$I$",
                  "estimated definite integral across 3 equal panels (exact for polynomials up to cubics)"
                ],
                [
                  "$h$",
                  "width of each panel ($h = (b - a) / 3$ for a single 3-panel block)"
                ],
                [
                  "$f_0, f_1, f_2, f_3$",
                  "four equally spaced function heights spanning the 3 panels"
                ]
              ],
              "steps": [
                "Confirm the panel count $n$ is `3` (or a multiple of `3`) and compute $h = (b - a) / n$.",
                "Apply the weight pattern `1 - 3 - 3 - 1` across each triplet of 3 panels.",
                "Sum the weighted heights and multiply by **$3h / 8$**."
              ],
              "variations": [
                "**Pairing with Simpson's 1/3 for odd $n$:** For $n = 5$ panels, apply Simpson's 1/3 on panels `0..2` and Simpson's 3/8 on panels `2..5` so the entire integral stays $O(h^4)$ accurate.",
                "**Composite 3/8 ($n = 6, 9, \\dots$):** Interior junction heights shared by two consecutive triplets carry weight `2` (`1 - 3 - 3 - 2 - 3 - 3 - 1`).",
                "**Matching accuracy order:** Both Simpson's 1/3 and Simpson's 3/8 share $O(h^4)$ accuracy and integrate all cubics exactly."
              ],
              "example": "Integrating $x^3$ from $0$ to $3$ with $n = 3$ ($h = 1$) gives heights $f = [0, 1, 8, 27]$, so $I \\approx \\frac{3(1)}{8}[0 + 3(1) + 3(8) + 27] = \\frac{3}{8}(54) = 20.25$—matching exact $3^4 / 4 = 20.25$.",
              "trap": "Double-check the leading multiplier: it is **$3h / 8$** (NOT $h / 3$), and BOTH inner heights $f_1$ and $f_2$ receive weight `3`.",
              "problem": "Estimate $\\int_0^3 x^3\\,dx$ with Simpson's 3/8 Rule using $n = 3$ ($h = 1$), and explain how to combine 1/3 and 3/8 when $n = 5$.",
              "answer": "**$20.25$** (exact); for $n = 5$, run **1/3 on 2 panels + 3/8 on 3 panels** to keep $O(h^4)$ accuracy across all 5 panels.",
              "walkthrough": "Simpson's 3/8 Rule fits a cubic curve through $4$ equally spaced points spanning $n = 3$ panels, giving $h = (3 - 0) / 3 = 1$. Step 1 (evaluate heights at $x = 0, 1, 2, 3$): $f_0 = 0^3 = 0$, $f_1 = 1^3 = 1$, $f_2 = 2^3 = 8$, and $f_3 = 3^3 = 27$. Step 2 (apply `1 - 3 - 3 - 1` weights): $0 + 3(1) + 3(8) + 27 = 0 + 3 + 24 + 27 = 54$. Step 3 (multiply by $\\frac{3h}{8} = \\frac{3}{8}$): $I \\approx \\frac{3}{8}(54) = \\frac{162}{8} = 20.25$, which matches the exact integral $3^4 / 4 = 81 / 4 = 20.25$ identically. When a problem gives an odd panel count like $n = 5$, pair **Simpson's 1/3 on 2 panels** with **Simpson's 3/8 on the remaining 3 panels** and add the two areas so you keep $O(h^4)$ accuracy everywhere."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Midpoint vs. Trapezoidal Error Comparison & Romberg Integration",
          "body": "Two high-yield board-exam insights tie Newton-Cotes integration rules together: first, at the same step width $h$, the **Midpoint Rule** has roughly **half the error** of the Trapezoidal Rule with the **opposite sign**; second, **Romberg Integration** blends coarse and fine Trapezoidal estimates to cancel error orders automatically without evaluating any derivatives.",
          "formulas": [
            {
              "label": "Midpoint vs. Trapezoidal Error Factor (-1/2 vs. 1) & Romberg",
              "eq": "\\begin{aligned} E_M &= +\\frac{b - a}{24} h^2 f''(\\xi_M), \\quad E_T = -\\frac{b - a}{12} h^2 f''(\\xi_T) \\\\ E_M &\\approx -\\frac{1}{2} E_T \\implies S_{2n} = \\frac{2}{3} M_n + \\frac{1}{3} T_n \\\\ I_{j,k} &= \\frac{4^{k-1} I_{j+1,k-1} - I_{j,k-1}}{4^{k-1} - 1} \\quad (\\text{Romberg}) \\end{aligned}",
              "vars": [
                [
                  "$E_M, E_T$",
                  "exact global truncation errors of Composite Midpoint ($M_n$) and Composite Trapezoidal ($T_n$) rules"
                ],
                [
                  "$-1/2$ factor",
                  "Midpoint error has **half the magnitude** and the **opposite sign** of Trapezoidal error on smooth curves"
                ],
                [
                  "$I_{j,k}$",
                  "Romberg extrapolated estimate: level $k = 2$ uses $\\frac{4}{3}T(h/2) - \\frac{1}{3}T(h)$ to jump from $O(h^2)$ to $O(h^4)$ (identical to Simpson's 1/3)"
                ]
              ],
              "steps": [
                "When comparing Midpoint against Trapezoidal at equal panel width $h$, remember $|E_M| \\approx \\frac{1}{2}|E_T|$ with opposite sign—on concave-up curves ($f'' > 0$), Trapezoidal **overestimates** while Midpoint **underestimates**.",
                "For one level of Romberg extrapolation ($O(h^2) \\to O(h^4)$), combine coarse $T(h)$ and halved-step $T(h/2)$ via $\\frac{4}{3}T(h/2) - \\frac{1}{3}T(h)$.",
                "For the next Romberg level ($O(h^4) \\to O(h^6)$), combine two $O(h^4)$ values via $\\frac{16}{15}I_{\\text{fine}} - \\frac{1}{15}I_{\\text{coarse}}$."
              ],
              "variations": [
                "**Why Simpson's 1/3 cancels $O(h^2)$ error:** Weighting Midpoint by $2/3$ and Trapezoidal by $1/3$ cancels the leading $h^2 f''$ error terms identically.",
                "**Romberg weight table by column:** Level $k = 2$ uses $(4, -1)/3$; level $k = 3$ uses $(16, -1)/15$; level $k = 4$ uses $(64, -1)/63$."
              ],
              "example": "For $\\int_0^2 x^2\\,dx = 8/3$ with $n = 2$ ($h = 1$), Trapezoidal gives $T_2 = 3.00$ ($E_T = -1/3$) while Midpoint gives $M_2 = 2.50$ ($E_M = +1/6 = -\\frac{1}{2}E_T$). Applying one Romberg step to $T_1 = 4.0$ and $T_2 = 3.0$ gives $\\frac{4}{3}(3.0) - \\frac{1}{3}(4.0) = 8/3$ (exact).",
              "trap": "Students often assume Trapezoidal beats Midpoint because it evaluates two endpoints—in fact, **Midpoint has HALF the error** of Trapezoidal for the exact same panel width $h$.",
              "problem": "For $\\int_0^2 x^2\\,dx$ (exact $= 8/3$) with $n = 2$ ($h = 1$), compute both the **Midpoint** estimate $M_2$ and **Trapezoidal** estimate $T_2$, compare their errors $E_M / E_T$, and apply one Romberg step to $T_1 = 4.0$ and $T_2 = 3.0$.",
              "answer": "**$M_2 = 2.50$** ($E_M = +1/6$), **$T_2 = 3.00$** ($E_T = -1/3$), ratio **$E_M / E_T = -1/2$**, Romberg $= \\mathbf{8/3}$ (exact).",
              "walkthrough": "Let us trace both rules on $[0, 2]$ with $n = 2$ panels ($h = 1$) and see how Romberg removes their $O(h^2)$ error. Step 1 (Midpoint Rule $M_2$): the midpoints of $[0, 1]$ and $[1, 2]$ are $0.5$ and $1.5$, with heights $0.5^2 = 0.25$ and $1.5^2 = 2.25$, so $M_2 = 1(0.25 + 2.25) = 2.50$. Its true error is $E_M = \\frac{8}{3} - 2.50 = +\\frac{1}{6}$ (underestimates). Step 2 (Trapezoidal Rule $T_2$): using $f_0 = 0, f_1 = 1, f_2 = 4$, $T_2 = \\frac{1}{2}[0 + 2(1) + 4] = 3.00$, giving true error $E_T = \\frac{8}{3} - 3.00 = -\\frac{1}{3}$ (overestimates). Step 3 (error ratio): $E_M / E_T = (1/6) / (-1/3) = -1/2$—confirming Midpoint is twice as accurate with the opposite sign. Step 4 (Romberg extrapolation): combine $T_1 = 4.0$ and $T_2 = 3.0$ via $\\frac{4}{3}(3.0) - \\frac{1}{3}(4.0) = 4.0 - \\frac{4}{3} = \\frac{8}{3}$ (exact!)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Two-Point Gaussian Quadrature (Maximum Polynomial Accuracy)",
          "body": "Newton–Cotes rules (Trapezoidal and Simpson's) lock their sample points at **equally spaced** grid locations and only choose weights. **Gaussian Quadrature** frees **both** the sample locations (nodes $t_i$) and the weights ($w_i$), doubling the polynomial degree integrated exactly: with just **$n = 2$** smartly placed interior points ($\\pm 1/\\sqrt{3}$), Two-Point Gaussian Quadrature integrates **every polynomial up to cubic degree ($2n - 1 = 3$)** with zero error!",
          "formulas": [
            {
              "label": "Two-Point Gauss–Legendre Quadrature & Interval Shift",
              "eq": "\\begin{aligned} \\int_{-1}^{1} g(t)\\,dt &\\approx g\\!\\left(-\\frac{1}{\\sqrt{3}}\\right) + g\\!\\left(+\\frac{1}{\\sqrt{3}}\\right) \\\\ x(t) &= \\frac{b - a}{2}\\,t + \\frac{a + b}{2}, \\quad dx = \\frac{b - a}{2}\\,dt \\\\ \\int_{a}^{b} f(x)\\,dx &\\approx \\frac{b - a}{2}\\left[f\\!\\left(x\\!\\left(-\\tfrac{1}{\\sqrt{3}}\\right)\\right) + f\\!\\left(x\\!\\left(+\\tfrac{1}{\\sqrt{3}}\\right)\\right)\\right] \\end{aligned}",
              "vars": [
                [
                  "$t_1, t_2$",
                  "standard Gauss–Legendre nodes on $[-1, 1]$: **$-1/\\sqrt{3} \\approx -0.577350$** and **$+1/\\sqrt{3} \\approx +0.577350$** (both weights equal `1.0`)"
                ],
                [
                  "$[a, b]$",
                  "original physical integration limits before shifting to $[-1, 1]$"
                ],
                [
                  "$x(t)$",
                  "linear change-of-variable map sending $t = -1 \\to x = a$ and $t = +1 \\to x = b$"
                ],
                [
                  "$\\frac{b - a}{2}$",
                  "half-width scaling factor ($dx / dt$)—**never forget to multiply by this factor** after adding the two heights!"
                ],
                [
                  "$2n - 1 = 3$",
                  "degree of precision: exact for constant, linear, quadratic, and **cubic** polynomials using just `2` function evaluations"
                ]
              ],
              "steps": [
                "Compute the midpoint $m = (a + b) / 2$ and half-width $c = (b - a) / 2$ of your interval $[a, b]$.",
                "Find the two physical sample points directly: $x_1 = m - c/\\sqrt{3}$ and $x_2 = m + c/\\sqrt{3}$ (using $1/\\sqrt{3} \\approx 0.577350$).",
                "Evaluate $f(x_1)$ and $f(x_2)$, add them together, and multiply the sum by the half-width **$c = (b - a) / 2$**."
              ],
              "variations": [
                "**Why it beats Trapezoidal with the same 2 points:** Evaluating at the endpoints $a$ and $b$ (Trapezoidal) is exact only up to **degree 1** (straight lines), whereas placing those same 2 points at $\\pm 1/\\sqrt{3}$ hits **degree 3** (all cubics)—matching Simpson's 1/3 precision with one fewer evaluation!",
                "**Where it stops being exact (degree 4 test):** On $\\int_{-1}^{1} t^4\\,dt$, exact calculus gives $2/5 = 0.4000$, while Two-Point Gaussian Quadrature gives $(-1/\\sqrt{3})^4 + (+1/\\sqrt{3})^4 = 1/9 + 1/9 = 2/9 \\approx 0.2222$ (use $n = 3$ points for up to degree $5$)."
              ],
              "example": "To integrate $\\int_0^4 x^3\\,dx$ (exact $= 4^4 / 4 = 64.0$), set midpoint $m = (0 + 4)/2 = 2$ and half-width $c = (4 - 0)/2 = 2$, so $x(t) = 2t + 2$ and $dx = 2\\,dt$. The nodes land at $x_1 = 2 - 2/\\sqrt{3} \\approx 0.845299$ and $x_2 = 2 + 2/\\sqrt{3} \\approx 3.154701$. Evaluating $0.845299^3 + 3.154701^3 = 0.603993 + 31.396007 = 32.000000$, and multiplying by $c = 2$ returns **$64.0$ exactly**!",
              "trap": "The #1 exam slip is forgetting the Jacobian scaling factor **$(b - a)/2$** when your limits are NOT $[-1, 1]$. Also remember Gaussian nodes sit strictly **inside** the interval—so it cannot reuse fixed equally spaced table rows unless you can evaluate $f(x)$ directly.",
              "problem": "Evaluate $\\int_0^4 x^3\\,dx$ using **Two-Point Gaussian Quadrature** (shift $[0, 4]$ to $[-1, 1]$), compare with the exact integral, and state the highest polynomial degree for which Two-Point Gaussian Quadrature is exact.",
              "answer": "**$64.0$** (exact match!); exact up to **cubic degree ($2n - 1 = 3$)**.",
              "walkthrough": "Because $f(x) = x^3$ is a degree-3 polynomial and $n = 2$ Gaussian Quadrature is exact up to degree $2n - 1 = 2(2) - 1 = 3$, this two-point calculation will match exact calculus ($[x^4 / 4]_0^4 = 256 / 4 = 64.0$) with zero error. Step 1 (interval shift to $[-1, 1]$): compute half-width $\\frac{b - a}{2} = \\frac{4 - 0}{2} = 2$ and midpoint $\\frac{a + b}{2} = \\frac{0 + 4}{2} = 2$, so $x(t) = 2t + 2$ and $dx = 2\\,dt$. Step 2 (locate the two physical nodes at $t = \\pm 1/\\sqrt{3} \\approx \\pm 0.577350$): $x_1 = 2(-0.577350) + 2 = 0.845299$, and $x_2 = 2(+0.577350) + 2 = 3.154701$. Step 3 (evaluate and sum): $f(x_1) = 0.845299^3 \\approx 0.603993$ and $f(x_2) = 3.154701^3 \\approx 31.396007$; their sum is $0.603993 + 31.396007 = 32.000000$. Step 4 (apply the scaling factor $dx / dt = 2$): $I \\approx 2 \\times 32.000000 = \\mathbf{64.0}$ (exact!)."
            }
          ]
        }
      ]
    },
    {
      "id": "num-odes",
      "heading": "6. Numerical Solutions of Ordinary Differential Equations (ODEs) ($dy/dx = f(x, y)$)",
      "lead": "An ordinary differential equation (ODE) hands you a formula for the **slope** $f(x, y)$ at every point, starting from a known initial point $(x_0, y_0)$. You march forward in horizontal steps of size $h$ using slope estimates to trace out the curve $y(x)$.",
      "blocks": [
        {
          "type": "concept",
          "title": "Euler's Method (RK1), Heun's Method (RK2) & Classical Runge–Kutta 4th Order (RK4)",
          "body": "All single-step Runge–Kutta (RK) solvers march forward one step $h$ at a time—they differ only in how carefully they sample and average the changing slope across that step:",
          "formulas": [
            {
              "label": "1. Euler's Method (1st-Order RK1 — Local O(h²), Global O(h))",
              "eq": "y_{i+1} = y_i + h\\,f(x_i, y_i)",
              "diagram": {
                "id": "num-euler-stability",
                "caption": "Forward Euler step-size stability on decaying equations: a small step follows the smooth decay curve, whereas a step larger than 2 divided by the decay rate triggers growing oscillations."
              },
              "vars": [
                [
                  "$(x_i, y_i)$",
                  "current known point on the solution curve"
                ],
                [
                  "$y_{i+1}$",
                  "estimated vertical height at the next grid point $x_{i+1} = x_i + h$"
                ],
                [
                  "$h$",
                  "horizontal step size"
                ],
                [
                  "$f(x_i, y_i)$",
                  "given ordinary differential equation (ODE) slope $dy/dx$ evaluated at the start of the step"
                ]
              ],
              "steps": [
                "Plug your current point $(x_i, y_i)$ into $f(x, y)$ to find the starting slope.",
                "Multiply that slope by step size $h$ and add to $y_i$ to get $y_{i+1}$ (walking straight along the tangent line).",
                "Advance $x_{i+1} = x_i + h$ and repeat until you reach the target $x$-value."
              ],
              "variations": [
                "**Multi-step marching:** To move from $x = 0$ to $x = 0.2$ with $h = 0.1$, carry out two consecutive Euler steps using the first step's output as the second step's input.",
                "**Error scaling:** Truncation error is $O(h^2)$ on a single step (local) and accumulates to $O(h)$ across a fixed interval (global)—halving $h$ cuts final error in half.",
                "**Geometric drift:** Straight tangent steps systematically underestimate curves bending upward (convex) and overestimate curves bending downward (concave)."
              ],
              "example": "Solving $dy/dx = y$ from $(0, 1)$ with $h = 0.1$ uses starting slope $f(0, 1) = 1.0$, giving $y(0.1) \\approx 1 + 0.1(1.0) = 1.1000$ (compared with exact $e^{0.1} \\approx 1.1052$).",
              "trap": "Forward Euler assumes the starting slope stays constant across the entire step—use small $h$ or upgrade to Heun/RK4 for curved solutions, and always respect the stability cutoff $h \\le 2 / |\\lambda|$ on fast decaying equations!",
              "problem": "Solve $dy/dx = y$ with $y(0) = 1$ using one Euler step of $h = 0.1$. Also state the stability step limit of Forward Euler on stiff decay $y' = -50y$.",
              "answer": "**$y(0.1) \\approx 1.1000$** (exact $1.1052$); for $y' = -50y$, Forward Euler requires **$h \\le 2/50 = 0.04$** or oscillations explode.",
              "walkthrough": "Forward Euler (first-order Runge–Kutta, RK1) advances across step $h = 0.1$ using only the slope at the starting point $(0, 1)$. Step 1 (starting slope): for $dy/dx = f(x, y) = y$, evaluating at $(0, 1)$ gives $f(0, 1) = 1.0$. Step 2 (Euler update): multiply slope by $h = 0.1$ and add to $y_0 = 1$: $y_1 = 1 + 0.1(1.0) = 1.1000$ at $x_1 = 0.1$ (slightly under exact $e^{0.1} \\approx 1.1052$ because $e^x$ curves upward). Step 3 (stiff stability cutoff): on a decaying ordinary differential equation (ODE) $y' = \\lambda y$ with $\\lambda = -50$, each Euler step multiplies by $(1 + h\\lambda)$, which stays non-growing only if $|1 + h\\lambda| \\le 1$. Solving gives $h \\le \\frac{2}{|\\lambda|} = \\frac{2}{50} = 0.04$—any step larger than $0.04$ causes numerical oscillations to blow up."
            },
            {
              "label": "2. Heun's Method (2nd-Order RK2 Predictor-Corrector — Global O(h²))",
              "eq": "\\begin{aligned} y^0 &= y_i + h\\,f(x_i, y_i) \\\\ y_{i+1} &= y_i + \\frac{h}{2}\\left[f(x_i, y_i) + f(x_{i+1}, y^0)\\right] \\end{aligned}",
              "vars": [
                [
                  "$y^0$",
                  "rough Euler 'predictor' height estimated at $x_{i+1} = x_i + h$"
                ],
                [
                  "$y_{i+1}$",
                  "corrected height using the average of the starting slope and predicted ending slope"
                ],
                [
                  "$h$",
                  "horizontal step size"
                ],
                [
                  "$f(x_i, y_i),\\; f(x_{i+1}, y^0)$",
                  "slope at the start of the step and estimated slope at the end of the step"
                ]
              ],
              "steps": [
                "**Predict:** Run one plain Euler step to estimate a rough height $y^0 = y_i + h\\,f(x_i, y_i)$ at $x_{i+1} = x_i + h$.",
                "**Re-measure slope:** Plug the predicted endpoint $(x_{i+1}, y^0)$ into $f(x, y)$ to estimate the slope at the end of the step.",
                "**Correct:** Average the starting and ending slopes, multiply by $h$, and add to $y_i$ to get $y_{i+1}$."
              ],
              "variations": [
                "**Iterated Heun:** Feed the freshly corrected $y_{i+1}$ back in as an improved $y^0$ and repeat the corrector until $\\varepsilon_a < \\varepsilon_s$.",
                "**Midpoint RK2:** Another second-order Runge–Kutta method that estimates the slope at the midpoint $(x_i + h/2,\\; y_i + \\frac{h}{2}k_1)$ instead of averaging endpoints.",
                "**Accuracy jump:** Global truncation error drops to $O(h^2)$—halving $h$ slashes final error by **$4\\times$**."
              ],
              "example": "Solving $dy/dx = y$ from $(0, 1)$ with $h = 0.1$ predicts $y^0 = 1 + 0.1(1.0) = 1.10$, evaluates end slope $f(0.1, 1.10) = 1.10$, and corrects to $y(0.1) \\approx 1 + \\frac{0.1}{2}(1.0 + 1.10) = 1.1050$ (exact $e^{0.1} \\approx 1.10517$).",
              "trap": "Always evaluate the second slope at **$x_{i+1} = x_i + h$** and **$y^0$**—forgetting to advance $x$ when $f(x, y)$ depends explicitly on $x$ ruins the corrector step.",
              "problem": "Solve $dy/dx = y$ from $(0, 1)$ with $h = 0.1$ using one Heun (RK2) step.",
              "answer": "**$y(0.1) \\approx 1.1050$** (cuts Euler's error by roughly $30\\times$).",
              "walkthrough": "Heun's Method (second-order Runge–Kutta, RK2) fixes Euler's straight-line drift by sampling the slope at both ends of the step and averaging them. Step 1 (predictor): at $(0, 1)$, the starting slope is $f(0, 1) = 1.0$, so a rough Euler step to $x_1 = 0 + 0.1 = 0.1$ predicts $y^0 = 1 + 0.1(1.0) = 1.10$. Step 2 (end slope): plug $(0.1, 1.10)$ into $f(x, y) = y$ to get the predicted end slope $f(0.1, 1.10) = 1.10$. Step 3 (corrector): average the start and end slopes, $\\frac{1.0 + 1.10}{2} = 1.05$, multiply by $h = 0.1$ to get $0.1050$, and add to $y_0 = 1$: **$y_1 = 1 + 0.1050 = 1.1050$**. Comparing with exact $e^{0.1} \\approx 1.10517$, Heun's error ($0.00017$) is about $30\\times$ smaller than Euler's ($0.00517$)."
            },
            {
              "label": "3. Classical 4th-Order Runge-Kutta (RK4 — Global Error O(h⁴))",
              "eq": "\\begin{aligned} k_1 &= f(x_i, y_i) \\\\ k_2 &= f\\!\\left(x_i + \\tfrac{h}{2},\\, y_i + \\tfrac{h}{2}k_1\\right) \\\\ k_3 &= f\\!\\left(x_i + \\tfrac{h}{2},\\, y_i + \\tfrac{h}{2}k_2\\right) \\\\ k_4 &= f(x_i + h,\\, y_i + h k_3) \\\\ y_{i+1} &= y_i + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4) \\end{aligned}",
              "vars": [
                [
                  "$k_1$",
                  "slope evaluated at the start of the step $(x_i, y_i)$"
                ],
                [
                  "$k_2, k_3$",
                  "two progressively refined slope estimates at the midpoint $x_i + h / 2$ (each given double weight)"
                ],
                [
                  "$k_4$",
                  "slope evaluated at the end of the step $x_i + h$"
                ],
                [
                  "$h$",
                  "horizontal step size"
                ],
                [
                  "$y_{i+1}$",
                  "highly accurate next vertical height at $x_{i+1} = x_i + h$"
                ]
              ],
              "steps": [
                "Evaluate the four slopes strictly in order: $k_1$ (start), $k_2$ (first midpoint using $k_1$), $k_3$ (refined midpoint using $k_2$), and $k_4$ (end using $k_3$).",
                "Compute the weighted average slope $(k_1 + 2k_2 + 2k_3 + k_4) / 6$ (note the weights $1 + 2 + 2 + 1 = 6$).",
                "Multiply that weighted slope by step size $h$ and add to $y_i$ to get $y_{i+1}$."
              ],
              "variations": [
                "**Direct link to Simpson's 1/3 Rule:** Whenever $f(x, y)$ depends only on $x$, $k_2$ equals $k_3$ and Classical Runge–Kutta 4th order (RK4) collapses identically into **Simpson's 1/3 integration rule**.",
                "**Rapid $O(h^4)$ error scaling:** Halving step size $h$ cuts global truncation error by **$16\\times$** using only four slope evaluations per step.",
                "**Second-order ODEs (such as RLC circuits):** Split $y''$ into two coupled first-order equations ($y' = z$, $z' = \\dots$) and compute $k_1, k_2, k_3, k_4$ for both variables together at each sub-stage."
              ],
              "example": "Solving $dy/dx = y$ from $(0, 1)$ with $h = 0.1$ gives $k_1 = 1$, $k_2 = 1.05$, $k_3 = 1.0525$, and $k_4 = 1.10525$, producing $y(0.1) = 1 + \\frac{0.1}{6}(6.31025) = 1.105171$—matching exact $e^{0.1} = 1.105171$ to 6 decimal places.",
              "trap": "Always evaluate $k_1 \\to k_2 \\to k_3 \\to k_4$ strictly in sequence, and watch the half-step **$h / 2$** inside $k_2$ and $k_3$ versus the full step **$h$** inside $k_4$.",
              "problem": "For $dy/dx = y$ from $(0, 1)$ with $h = 0.1$, compute the four RK4 slopes $k_1, k_2, k_3, k_4$ and $y(0.1)$.",
              "answer": "**$k_1 = 1, k_2 = 1.05, k_3 = 1.0525, k_4 = 1.10525$** $\\implies$ **$y(0.1) = 1.105171$** (accurate to 6 decimals).",
              "walkthrough": "Classical Runge–Kutta 4th order (RK4) hits $O(h^4)$ accuracy on this ordinary differential equation (ODE) $dy/dx = y$ by computing four slopes across step $h = 0.1$ (with half-step $h / 2 = 0.05$) strictly in sequence. First, start slope $k_1 = f(0, 1) = 1.0$. Second, first midpoint slope $k_2 = f(0.05,\\; 1 + 0.05(1.0)) = 1.05$. Third, refined midpoint slope using $k_2$: $k_3 = f(0.05,\\; 1 + 0.05(1.05)) = 1 + 0.0525 = 1.0525$. Fourth, end-of-step slope using full step $h$ and $k_3$: $k_4 = f(0.1,\\; 1 + 0.1(1.0525)) = 1 + 0.10525 = 1.10525$. Now form the weighted numerator: $k_1 + 2k_2 + 2k_3 + k_4 = 1.0 + 2(1.05) + 2(1.0525) + 1.10525 = 1.0 + 2.10 + 2.105 + 1.10525 = 6.31025$. Finally multiply by $h / 6 = 0.1 / 6$ and add to $y_0 = 1$: $y(0.1) = 1 + \\frac{0.1}{6}(6.31025) = 1 + 0.1051708 \\approx 1.105171$, matching exact $e^{0.1} = 1.1051709$ to $6$ decimal places."
            }
          ]
        },
        {
          "type": "alert",
          "title": "Choosing an ODE Solver: Accuracy Order vs. Step-Size Stability",
          "body": "Higher-order explicit solvers cut truncation error sharply, yet **every explicit method** has a finite step-size stability limit on stiff decaying ordinary differential equations ($y' = \\lambda y$ with $\\lambda < 0$):",
          "bullets": [
            "**Euler (first-order Runge–Kutta, RK1):** Global error $O(h)$; halving $h$ cuts error $2\\times$. Stable on $y' = \\lambda y$ only when $|1 + h\\lambda| \\le 1$ (meaning $h \\le 2 / |\\lambda|$).",
            "**Heun / Midpoint (second-order Runge–Kutta, RK2):** Global error $O(h^2)$; halving $h$ cuts error $4\\times$ at the cost of $2$ slope evaluations per step.",
            "**Classical Runge–Kutta 4th Order (RK4):** Global error $O(h^4)$; halving $h$ cuts error $16\\times$ with $4$ slope evaluations—the standard general-purpose workhorse for non-stiff problems.",
            "**Stiff ODEs (mixing fast and slow timescales):** Switch to an **implicit** solver (such as Backward Euler, which stays unconditionally stable for every $h > 0$ when $\\lambda < 0$) instead of shrinking $h$ to tiny microseconds."
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "Numerical Methods board questions heavily test conceptual judgment—matching the right solver to the right problem, spotting why an algorithm diverges, and knowing how engineers balance truncation, round-off, and stability.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "11 High-Yield Numerical Methods Concepts, Failure Modes & Board-Exam Traps",
          "items": [
            {
              "term": "Gauss–Seidel vs. Jacobi Method",
              "tag": "Apr 2025 Board",
              "meaning": "Both methods solve large linear systems $Ax = b$ by iteratively refining guesses row by row. **Jacobi** holds every value from the previous pass frozen until all unknowns have been recomputed, then updates the full vector at once. **Gauss–Seidel** plugs each brand-new value **immediately** into the next equations inside the very same pass—typically converging roughly twice as fast while needing half the storage.",
              "application": "In large multi-bus alternating-current (AC) power-flow studies, Gauss–Seidel became a classic iterative solver because each bus voltage immediately incorporates the freshest updated voltages of its connected neighbors.",
              "twist": "Tested on the **April 2025 REE Math Board Exam**: **Gauss–Seidel updates each variable immediately inside the same pass**, whereas **Jacobi** waits until the full pass completes. (Bonus fact: Jacobi is easier to parallelize across multi-core processors because every row reads only frozen old values.)",
              "problem": "How do **Gauss–Seidel** and **Jacobi** differ inside a single iteration sweep of $Ax = b$, and which one usually converges faster versus parallelizes more easily?",
              "answer": "**Gauss–Seidel** substitutes each updated variable **immediately** inside the same pass (typically ~2× faster); **Jacobi** uses only old values from the previous pass (slower, but trivially parallelizable)."
            },
            {
              "term": "Gaussian Elimination Is NOT a Root-Finding Method",
              "tag": "Apr 2025 Board",
              "meaning": "**Gaussian Elimination** is a **direct solver for systems of linear equations $Ax = b$**—it zeroes out entries below the diagonal and back-substitutes to obtain the exact unknowns in a fixed number of steps. **Root-finding methods** (Bisection, False Position, Fixed-Point, Newton–Raphson, Secant) iteratively hunt for where a nonlinear curve crosses zero ($f(x) = 0$).",
              "application": "An engineer uses **Gaussian elimination** (or LU decomposition) to solve a linear direct-current (DC) resistive mesh network in one direct pass, then switches to **Bisection** or **Newton–Raphson** to solve a nonlinear diode circuit equation like $I_s(e^{V / V_T} - 1) + V / R = V_s / R$.",
              "twist": "Directly tested on the **April 2025 REE Math Board Exam**: when asked which option is **NOT** a root-finding method for $f(x) = 0$, eliminate **Gaussian Elimination** immediately—it solves linear systems $Ax = b$, not nonlinear roots.",
              "problem": "Among Bisection, Secant, Newton–Raphson, and Gaussian Elimination, which one is **NOT** a root-finding method for $f(x) = 0$—and what does it actually solve?",
              "answer": "**Gaussian Elimination**—it is a **direct solver for linear systems $Ax = b$**, not an iterative solver for nonlinear roots $f(x) = 0$."
            },
            {
              "term": "Newton–Raphson Differentiability Requirement & Failure Modes",
              "tag": "Apr 2025 Board",
              "meaning": "Because Newton–Raphson divides by the tangent slope in $x_{i+1} = x_i - f(x_i) / f'(x_i)$, the function $f(x)$ MUST be **differentiable** with a nonzero derivative ($f'(x) \\ne 0$) near the root. Near flat peaks or valleys ($f'(x) \\approx 0$), inflection points, sharp corners, or poor starting guesses, the tangent line shoots far away or traps the solver in an endless cycle.",
              "application": "Modern power-grid simulators rely on multivariate Newton–Raphson for blazing-fast quadratic convergence in just 3 to 5 iterations—yet near voltage collapse (where the power-voltage curve flattens and its slope nears zero), standard Newton–Raphson diverges unless damped.",
              "twist": "Tested on the **April 2025 REE Math Board Exam**: Newton–Raphson requires **$f(x)$ to be differentiable** with $f'(x) \\ne 0$. Whenever the derivative is unavailable, messy, or close to zero, switch to the **Secant Method** or a safe **Bracketing** solver.",
              "problem": "What smoothness condition does Newton–Raphson require near a root, and what happens if an iterate lands where $f'(x_i) = 0$?",
              "answer": "$f(x)$ must be **differentiable with $f'(x) \\ne 0$** near the root; landing at $f'(x_i) = 0$ causes **division by zero** (horizontal tangent) so the update fails."
            },
            {
              "term": "Bracketing (Closed) vs. Open Root-Finding Methods",
              "tag": "Root Finding",
              "meaning": "**Bracketing (closed) methods** (Bisection, False Position) begin with two endpoints of opposite signs ($f(x_l)f(x_u) < 0$) that trap the root inside—they are **guaranteed to converge** on any continuous function, though only linearly. **Open methods** (Fixed-Point, Newton–Raphson, Secant) leap forward without trapping the root—they converge much faster (quadratic for Newton) near a simple root, **but can diverge**.",
              "application": "Production numerical libraries (such as MATLAB `fzero` and SciPy's Brent solver) combine both philosophies: they take fast open secant or quadratic leaps whenever safe and automatically fall back to Bisection if any step threatens to jump outside the bracket.",
              "twist": "Keep the core contrast sharp: **Bisection** means guaranteed convergence (slow, linear), while **Newton–Raphson** means fastest convergence (quadratic, can diverge). Watch the tangent-touching trap: if a curve kisses zero without crossing sign (like $f(x) = (x - 3)^2$), bracketing cannot trap it.",
              "problem": "Compare **Bracketing** (Bisection, False Position) vs. **Open** (Newton–Raphson, Secant) methods on guaranteed convergence and speed, and give a case where Bracketing fails.",
              "answer": "**Bracketing** is guaranteed to converge on continuous sign-changing brackets but converges linearly; **Open** methods are faster (superlinear/quadratic) but can diverge. Bracketing fails on tangent roots like $(x - 3)^2 = 0$ where $f(x)$ never changes sign."
            },
            {
              "term": "Overdetermined Linear Systems ($Ax = b$, $m > n$) $\\to$ Method of Least Squares",
              "tag": "DE / Adv Math",
              "meaning": "When you collect **more equations than unknowns** ($m > n$, called an **overdetermined system**), noisy lab readings almost never satisfy every equation at once. Rather than discarding extra measurements, the **Method of Least Squares** builds the square normal equations $A^T A x = A^T b$ to find the single best-fit solution minimizing total squared error $\\|Ax - b\\|^2$.",
              "application": "Featured in the **DE / Advanced Math Weekly Exam**: an automated sensor array taking $20$ slightly noisy measurements to determine $4$ unknown system parameters yields an overdetermined linear system—**Least Squares** fuses all $20$ readings so random sensor errors average out.",
              "twist": "Never try to invert a tall rectangular matrix $A$ directly, and do NOT throw away extra sensor equations just to make $A$ square—multiply both sides on the left by $A^T$ and solve $(A^T A)x = A^T b$.",
              "problem": "An automated sensor array gives $20$ noisy linear equations for $4$ unknown circuit parameters ($m > n$). Why can't you invert $A$, and what equation gives the best-fit estimate?",
              "answer": "Rectangular $A$ has no inverse; form the square **normal equations** **$A^T A x = A^T b$** (**Method of Least Squares**) to minimize $\\|Ax - b\\|^2$."
            },
            {
              "term": "Truncation Error vs. Round-Off Error Tradeoff",
              "tag": "Error Tradeoff",
              "meaning": "**Truncation error** arises from cutting off an exact infinite mathematical process early (such as dropping higher Taylor-series terms with step size $h$). **Round-off error** arises because computers store only a finite number of decimal digits. Shrinking step size $h$ cuts truncation error, **but** shrinking $h$ too far forces subtracting nearly equal numbers (**subtractive cancellation**), causing computer round-off error to skyrocket.",
              "application": "When estimating a derivative via $[f(x + h) - f(x)] / h$ in double precision, shrinking $h$ down to roughly $10^{-8}$ improves accuracy, yet pushing $h$ down to $10^{-15}$ swamps the calculation in pure floating-point rounding noise.",
              "twist": "Total error plotted against step size $h$ forms a **U-shaped curve** with an optimal nonzero step size $h$. Never pick an answer claiming that making $h$ infinitely small always drives total computer error to zero.",
              "problem": "Why does shrinking step size $h$ down to $10^{-15}$ in a finite-difference derivative make total computer error **worse** instead of zero?",
              "answer": "Smaller $h$ lowers **truncation error**, but tiny $h$ subtracts nearly identical floating-point numbers (**subtractive cancellation**), causing **round-off error** to blow up (U-shaped total error curve)."
            },
            {
              "term": "Condition Number & Ill-Conditioned Matrices",
              "tag": "Matrix Stability",
              "meaning": "A matrix's **condition number** $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$ measures how strongly a linear system magnifies small input noise. A well-conditioned system has $\\kappa(A)$ near `1`, whereas an **ill-conditioned** matrix has a huge $\\kappa(A)$ (such as $10^6$), meaning its equations are nearly parallel so a tiny `0.1%` measurement wobble triggers massive swings in the computed answer $x$.",
              "application": "In substation state estimation and multi-sensor calibration, poorly placed meters create an ill-conditioned matrix that amplifies tiny millivolt noise into wildly inaccurate bus estimates—engineers fix it by adding well-placed redundant meters or mathematical regularization.",
              "twist": "A tiny determinant alone does **NOT** prove ill-conditioning: multiplying the $5 \\times 5$ identity matrix by $0.1$ drops $\\det$ to $10^{-5}$ even though its condition number remains a rock-solid $\\kappa = 1$. Always inspect scaled equations or the condition number itself.",
              "problem": "Does a tiny determinant ($\\det A = 10^{-5}$) automatically prove a matrix is **ill-conditioned**? What actually measures sensitivity to input noise?",
              "answer": "**No** (scaling $I_5$ by $0.1$ gives $\\det = 10^{-5}$ yet perfect $\\kappa = 1$). Sensitivity is measured by the **condition number $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$**."
            },
            {
              "term": "Strict Diagonal Dominance, SPD & Spectral Radius ρ(T) < 1",
              "tag": "Linear Systems",
              "meaning": "The exact **necessary and sufficient** condition for Jacobi or Gauss–Seidel to converge from any initial guess is spectral radius **$\\rho(T) < 1$**. Because finding eigenvalues of $T$ is costly, engineers check quick **sufficient guarantees**: **strict diagonal dominance (SDD)** ($|a_{ii}| > \\sum_{j \\ne i} |a_{ij}|$ in every row, guaranteeing both Jacobi and Gauss–Seidel) or **symmetric positive definiteness (SPD)** (guaranteeing Gauss–Seidel by the Ostrowski–Reich theorem).",
              "application": "In direct-current (DC) nodal analysis of resistive networks with paths to ground, each node's diagonal self-conductance equals the sum of all branch conductances tied to it—naturally producing diagonally dominant matrices where iterative solvers converge smoothly.",
              "twist": "Never confuse a **sufficient guarantee** with a **necessary requirement**: failing strict diagonal dominance does NOT prove divergence—a non-dominant symmetric positive definite (SPD) matrix still converges under Gauss–Seidel, and swapping rows often creates dominance right away.",
              "problem": "For Gauss–Seidel on $Ax = b$, distinguish the **exact necessary-and-sufficient** convergence condition from the two classic **sufficient** matrix checks.",
              "answer": "**Necessary & sufficient:** spectral radius **$\\rho(T_{\\text{GS}}) < 1$**. **Sufficient guarantees (not required):** **strict diagonal dominance** OR **symmetric positive definite (SPD)**."
            },
            {
              "term": "Cubic Splines vs. High-Degree Polynomials (Runge's Phenomenon)",
              "tag": "Interpolation",
              "meaning": "Forcing one single high-degree polynomial (such as degree 10 through 11 equally spaced points) to pass through every point often creates wild up-and-down wiggles near the edges—called **Runge's Phenomenon**. **Cubic splines** prevent those wiggles by stitching short, smooth degree-3 pieces between neighboring points so heights, slopes ($f'$), and curvatures ($f''$) match continuously at every joint.",
              "application": "Transformer magnetic flux–field ($B$–$H$) lookup tables, steam tables, and robotic motion trajectories all use **cubic splines** instead of giant Lagrange polynomials so interpolated readings remain smooth and physically realistic.",
              "twist": "Adding more equally spaced points does **NOT** always improve a single high-degree interpolating polynomial. Whenever a board question asks how to eliminate wild edge oscillations across many table entries, choose **cubic splines**.",
              "problem": "Why does fitting one degree-10 polynomial through 11 equally spaced points often backfire near the interval edges, and what interpolation method fixes it?",
              "answer": "High-degree equal-spaced polynomials trigger wild edge oscillations (**Runge's Phenomenon**); switch to **piecewise cubic splines** ($C^2$ smooth degree-3 pieces)."
            },
            {
              "term": "Fourth-Order Runge–Kutta (RK4) Core Concept",
              "tag": "DE / Adv Math",
              "meaning": "Plain Euler's method trusts only the starting slope across step $h$, causing it to drift quickly on curved solutions. **Classical Runge–Kutta 4th order (RK4)** evaluates **four slopes** across each step—start ($k_1$), two refined midpoint slopes ($k_2$ and $k_3$ with double weight), and end ($k_4$)—and combines them as $(k_1 + 2k_2 + 2k_3 + k_4) / 6$ to achieve **$O(h^4)$ global accuracy** without ever differentiating $f(x, y)$.",
              "application": "Featured in the **DE / Advanced Math Weekly Exam**: Classical RK4 is the everyday workhorse for simulating motor startup, resistor-inductor-capacitor (RLC) circuits, and flight dynamics because halving step size $h$ cuts global error by **$16\\times$** using only plain evaluations of $f(x, y)$.",
              "twist": "Classical RK4 matches 4th-order Taylor-series accuracy **WITHOUT requiring higher symbolic derivatives** ($f''$, $f'''$). Bonus connection: whenever $f(x, y)$ depends only on $x$, RK4 collapses identically into **Simpson's 1/3 Rule**.",
              "problem": "How does **Classical Runge–Kutta 4th order (RK4)** achieve $O(h^4)$ global accuracy without needing symbolic higher derivatives ($f'', f'''$), and what quadrature rule does it reduce to when $f(x, y)$ depends only on $x$?",
              "answer": "It averages **4 slope evaluations** $(k_1 + 2k_2 + 2k_3 + k_4)/6$ across the step; when $f$ depends only on $x$, $k_2 = k_3$ and RK4 collapses identically to **Simpson's 1/3 Rule**."
            },
            {
              "term": "Explicit vs. Implicit ODE Methods & Stiff Systems",
              "tag": "ODE Solvers",
              "meaning": "**Explicit ordinary differential equation (ODE) methods** (Forward Euler, Classical RK4) compute the next height $y_{i+1}$ directly from already-known step-$i$ values. **Implicit methods** (such as Backward Euler, $y_{i+1} = y_i + h\\,f(x_{i+1}, y_{i+1})$) include the unknown $y_{i+1}$ on the right side too—requiring an extra equation solve each step in return for vastly stronger stability. A **stiff ODE** combines very fast decaying transients with slow overall motion.",
              "application": "Simulating a fast resistor-capacitor (RC) snubber or switching transistor circuit (a microsecond spike riding on a 60 Hz power wave) is a classic **stiff** problem: explicit Forward Euler explodes into giant oscillations unless $h$ stays below the microsecond time constant, whereas implicit solvers (like Backward Euler or SPICE's Gear and trapezoidal integrators) step cleanly with much larger $h$.",
              "twist": "Memorize the practical engineering rule: **Explicit = cheap per step, conditionally stable** (forces tiny $h$ on stiff circuits); **Implicit = solves an equation per step, stays stable on stiff ODEs** even at large step sizes.",
              "problem": "Why do circuit simulators use **implicit** ordinary differential equation (ODE) solvers (like Backward Euler) instead of explicit Forward Euler on **stiff** switching circuits?",
              "answer": "Explicit solvers are only **conditionally stable** and must shrink $h$ below the fastest microsecond decay mode, whereas **implicit** solvers stay stable at much larger step sizes."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
