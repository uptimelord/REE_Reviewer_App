window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-01-05",
  "subject": "Mathematics",
  "code": "Math 01–05",
  "title": "Algebra, Trigonometry & Geometry",
  "subtitle": "Algebra, progressions, word problems, plane and spherical trigonometry, mensuration, and 2D/3D analytic geometry—with fast method selection and board-exam failure checks.",
  "examTag": "Mathematics Reference",
  "readMinutes": 27,
  "practiceHash": "#/Mathematics/Algebra%2C%20Trigonometry%20%26%20Geometry",
  "intro": "Algebra, Trigonometry, Geometry, and Analytic Geometry form 20% of REE Mathematics and underpin every Calculus and DE item. Each page starts with a check problem and unfolds the exact formula, domain rules, and common traps.",
  "sections": [
    {
      "id": "alg-core",
      "heading": "1. Algebra Core: Exponents, Logs, Quadratics & Binomials",
      "lead": "Fast algebraic manipulation turns ugly multi-step equations into 20-second mental or calculator wins.",
      "blocks": [
        {
          "type": "concept",
          "title": "Exponents, Radicals & Logarithm Laws",
          "body": "An **exponent** counts repeated multiplication, while a **logarithm** simply asks: 'what power do I raise the base to in order to get this number?' Every log law is just an exponent law written backwards.",
          "formulas": [
            {
              "label": "Laws of Exponents & Fractional Radicals",
              "eq": "\\begin{aligned} a^m \\cdot a^n &= a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n} \\\\ (a^m)^n &= a^{mn}, \\quad a^{m/n} = (\\sqrt[n]{a})^m \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "base number (must be nonzero for negative or zero powers)"
                ],
                [
                  "$m, n$",
                  "exponents (whole numbers, negatives, or fractions)"
                ],
                [
                  "$a^{m/n}$",
                  "fractional power: denominator $n$ is the root index, numerator $m$ is the power"
                ]
              ],
              "steps": [
                "Rewrite all terms to share the **same base** whenever possible (e.g., turn $8$ into $2^3$ and $27$ into $3^3$).",
                "Apply product (add powers), quotient (subtract powers), or power-of-power (multiply powers).",
                "Flip any negative power to the denominator ($a^{-n} = 1/a^n$) and remember $a^0 = 1$ for $a \\ne 0$."
              ],
              "variations": [
                "**Negative exponent:** $a^{-n} = 1/a^n$ and $(a/b)^{-n} = (b/a)^n$.",
                "**Solving exponential equations:** Match bases on both sides so $a^u = a^v \\implies u = v$.",
                "**Zero power rule:** $a^0 = 1$ for any $a \\ne 0$, while $0^0$ is indeterminate."
              ],
              "example": "Simplify $\\frac{2^3 \\cdot 2^2}{2^4} = 2^{3+2-4} = 2^1 = 2$. For a fractional power, $27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$.",
              "trap": "Never distribute an exponent across a sum: $(a + b)^2 = a^2 + 2ab + b^2$, NOT $a^2 + b^2$!",
              "problem": "Simplify $\\frac{2^3 \\cdot 2^2}{2^4}$ and evaluate $27^{2/3}$.",
              "answer": "**$2$** and **$9$**",
              "walkthrough": "Add/subtract exponents of the same base: $2^{3+2-4} = 2^1 = 2$. Take the cube root first: $(\\sqrt[3]{27})^2 = 3^2 = 9$."
            },
            {
              "label": "Logarithm Laws, Change of Base & Reciprocal Rule",
              "eq": "\\begin{aligned} \\log_b(xy) &= \\log_b x + \\log_b y, \\quad \\log_b(x^k) = k\\log_b x \\\\ \\log_b a &= \\frac{\\ln a}{\\ln b} = \\frac{1}{\\log_a b} \\end{aligned}",
              "vars": [
                [
                  "$\\log_b x$",
                  "power you must raise base $b$ to in order to get $x$ ($b > 0, b \\ne 1, x > 0$)"
                ],
                [
                  "$\\ln$",
                  "natural logarithm with base $e \\approx 2.7183$ (common log $\\log$ uses base $10$)"
                ],
                [
                  "$k$",
                  "exponent brought out in front as a multiplier"
                ]
              ],
              "steps": [
                "Verify every quantity inside a logarithm is strictly **positive** ($x > 0$).",
                "Combine added logs into a product, subtracted logs into a quotient $\\log_b(x/y)$, and bring powers in front.",
                "If bases differ—or logs sit in denominators like $1/\\log_x a$—flip them using $1/\\log_x a = \\log_a x$ so they share base $a$!"
              ],
              "variations": [
                "**Quotient law:** $\\log_b(x/y) = \\log_b x - \\log_b y$. Watch parentheses: $\\log[x/(y+z)] = \\log x - \\log(y+z)$!",
                "**Exponential conversion:** $\\log_b x = y \\iff b^y = x$ (useful to kill logs instantly).",
                "**Special values:** $\\log_b 1 = 0$ and $\\log_b b = 1$ for every valid base $b$."
              ],
              "example": "Given $\\frac{1}{\\log_2 a} + \\frac{1}{\\log_3 a} + \\frac{1}{\\log_4 a} = 1$: flip each term to base $a$ to get $\\log_a 2 + \\log_a 3 + \\log_a 4 = \\log_a(24) = 1 \\implies a = 24$. Also $\\log_2 32 = \\frac{\\ln 32}{\\ln 2} = 5$.",
              "trap": "In the real number system, $\\log$ of zero or a **negative number** is UNDEFINED—and $\\log(y + z)$ NEVER splits into $\\log y + \\log z$!",
              "problem": "Solve $\\frac{1}{\\log_2 a} + \\frac{1}{\\log_3 a} + \\frac{1}{\\log_4 a} = 1$ for $a > 0$, and state the real domain rule for logarithms.",
              "answer": "**$a = 24$**; real $\\log_b x$ requires **$x > 0$** (never zero or negative) and $b > 0, b \\ne 1$.",
              "walkthrough": "Flip each reciprocal to base $a$: $\\log_a 2 + \\log_a 3 + \\log_a 4 = \\log_a(2 \\cdot 3 \\cdot 4) = \\log_a 24 = 1 \\implies a = 24$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Quadratics, Polynomials & Binomial Expansion",
          "body": "You rarely need to grind out messy roots or long polynomial division on an REE exam. The **sum/product rules**, **Remainder Theorem**, and **$r$-th term binomial formula** jump straight to the target value.",
          "formulas": [
            {
              "label": "Quadratic Formula, Discriminant & Root Shortcuts",
              "eq": "\\begin{aligned} x &= \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\\\ r_1 + r_2 &= -\\frac{b}{a}, \\quad r_1 r_2 = \\frac{c}{a} \\end{aligned}",
              "vars": [
                [
                  "$a, b, c$",
                  "coefficients of standard quadratic $ax^2 + bx + c = 0$ ($a \\ne 0$)"
                ],
                [
                  "$D = b^2 - 4ac$",
                  "discriminant: $>0$ two real roots, $=0$ one repeated root, $<0$ complex conjugates"
                ],
                [
                  "$r_1, r_2$",
                  "the two roots (solutions) of the quadratic equation"
                ]
              ],
              "steps": [
                "Rearrange the equation into standard form $ax^2 + bx + c = 0$ with zero on the right.",
                "Read off $a, b, c$ carefully—keeping minus signs attached.",
                "Use $-b/a$ for sum of roots, $c/a$ for product of roots, or plug into the formula for the exact roots."
              ],
              "variations": [
                "**Reciprocal roots ($1/r_1, 1/r_2$):** Simply **swap $a$ and $c$** to get $cx^2 + bx + a = 0$!",
                "**Rebuilding from roots:** $x^2 - (r_1 + r_2)x + r_1 r_2 = 0$.",
                "**Sum of squares of roots:** $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2 r_1 r_2$."
              ],
              "example": "For $2x^2 - 3x - 5 = 0$: roots are $x = \\frac{3 \\pm \\sqrt{49}}{4} \\implies 2.5$ and $-1$ (sum $= 1.5$, product $= -2.5$). Swapping $a$ and $c$ gives $-5x^2 - 3x + 2 = 0$, or $5x^2 + 3x - 2 = 0$, whose roots are indeed $1/2.5 = 0.4$ and $-1$.",
              "trap": "When swapping $a$ and $c$ for reciprocal roots, keep $b$'s exact sign—if you multiply through by $-1$ to make the leading term positive, flip ALL three signs!",
              "problem": "For $2x^2 - 3x - 5 = 0$, find the sum and product of roots, and write the quadratic whose roots are their **reciprocals**.",
              "answer": "Sum **$1.5$**, product **$-2.5$**; reciprocal-root equation **$5x^2 + 3x - 2 = 0$**.",
              "walkthrough": "Sum $= -b/a = 3/2 = 1.5$; product $= c/a = -5/2 = -2.5$. Swap $a$ and $c$ ($-5x^2 - 3x + 2 = 0$) and multiply by $-1$: $5x^2 + 3x - 2 = 0$."
            },
            {
              "label": "Remainder Theorem & Factor Theorem",
              "eq": "P(x) = (ax - b)\\,Q(x) + R \\implies R = P\\!\\left(\\frac{b}{a}\\right)",
              "vars": [
                [
                  "$P(x)$",
                  "polynomial being divided (the dividend)"
                ],
                [
                  "$ax - b$",
                  "linear divisor (set $ax - b = 0$ to find test value $x = b/a$)"
                ],
                [
                  "$R$",
                  "exact remainder left over (if $R = 0$, then $ax - b$ is an exact **factor**!)"
                ]
              ],
              "steps": [
                "Set the linear divisor equal to zero and solve for the test value $x = b/a$.",
                "Plug that exact value straight into the polynomial $P(x)$—no long division needed!",
                "The number that pops out IS the remainder $R$; if $R = 0$, the divisor divides evenly."
              ],
              "variations": [
                "**Simple divisor $(x - r)$:** Just evaluate $R = P(r)$; for $(x + r)$, evaluate $P(-r)$.",
                "**Finding an unknown coefficient $k$:** Set $P(b/a) = R_{\\text{given}}$ (or `0` if told it is a factor) and solve linearly for $k$.",
                "**Inequality flip rule:** Multiplying or dividing an inequality by a negative number ALWAYS **reverses** the inequality sign!"
              ],
              "example": "Divide $P(y) = 4y^3 + 18y^2 + 8y - 4$ by $(2y + 3)$. Set $2y + 3 = 0 \\implies y = -1.5$. Then $R = 4(-1.5)^3 + 18(-1.5)^2 + 8(-1.5) - 4 = -13.5 + 40.5 - 12 - 4 = 11$.",
              "trap": "Watch the sign when setting the divisor to zero: dividing by $(2y + 3)$ means plugging in $y = -3/2$, NOT $+3/2$!",
              "problem": "Find the remainder when $P(y) = 4y^3 + 18y^2 + 8y - 4$ is divided by $(2y + 3)$ without long division.",
              "answer": "**$11$**",
              "walkthrough": "Set $2y + 3 = 0 \\implies y = -1.5$. Plug into $P(-1.5) = 4(-3.375) + 18(2.25) + 8(-1.5) - 4 = -13.5 + 40.5 - 12 - 4 = 11$."
            },
            {
              "label": "Binomial Theorem: r-th Term Formula",
              "eq": "T_r = \\binom{n}{r - 1} x^{n - r + 1} y^{r - 1}",
              "vars": [
                [
                  "$T_r$",
                  "the $r$-th term of $(x + y)^n$ (counting from $r = 1$ up to $n + 1$)"
                ],
                [
                  "$n$",
                  "positive whole-number power of the binomial"
                ],
                [
                  "$\\binom{n}{r-1}$",
                  "combination `nCr` with lower index $k = r - 1$ (from Pascal's triangle)"
                ]
              ],
              "steps": [
                "Notice that the $r$-th term uses $k = r - 1$ (e.g., 4th term uses $k = 3$).",
                "Give the second piece $y$ (including its minus sign!) the power $k = r - 1$.",
                "Give the first piece $x$ the leftover power $n - k$, and multiply by $\\binom{n}{k}$."
              ],
              "variations": [
                "**Total number of terms:** $(x + y)^n$ always expands into **$n + 1$** terms.",
                "**Sum of exponents in ANY term:** $(n - k) + k = n$ (always equals $n$, NOT $n + 1$!).",
                "**Middle term:** If $n$ is even, the single middle term sits at $r = n/2 + 1$."
              ],
              "example": "Find the 4th term of $(2x - y)^5$. Here $n = 5, r = 4 \\implies k = 3$: $T_4 = \\binom{5}{3}(2x)^{5-3}(-y)^3 = 10(4x^2)(-y^3) = -40x^2 y^3$.",
              "trap": "Forgetting that $k = r - 1$ (off-by-one) or dropping the minus sign inside $(-y)^k$ are the two most common binomial mistakes.",
              "problem": "Find the 4th term of $(2x - y)^5$.",
              "answer": "**$-40x^2 y^3$**",
              "walkthrough": "For the 4th term, $k = r - 1 = 3$: $T_4 = \\binom{5}{3}(2x)^2(-y)^3 = 10(4x^2)(-y^3) = -40x^2 y^3$."
            },
            {
              "label": "Sum of Coefficients & Constant Term Shortcut",
              "eq": "\\begin{aligned} \\text{Sum of coeffs.} &= P(1) - P(0) \\text{ (or } P(1)\\text{)} \\\\ \\text{Constant term:} &\\quad \\text{set net power of } x = 0 \\end{aligned}",
              "vars": [
                [
                  "$P(1)$",
                  "value obtained by replacing every variable ($x, y, \\dots$) with `1`"
                ],
                [
                  "$P(0)$",
                  "constant term subtracted ONLY if the question excludes the constant term"
                ],
                [
                  "$k$",
                  "index $r - 1$ solved by setting the combined exponent of $x$ equal to `0`"
                ]
              ],
              "steps": [
                "For **sum of ALL numerical coefficients** of $(ax + by)^n$: plug `1` into every variable and evaluate $(a + b)^n$.",
                "If a term has a plain constant like $(2x + 3)^n$ and asks for sum of coefficients of variable terms only, subtract $3^n$.",
                "For a **constant term** (free of $x$) in $(x^p + c x^{-q})^n$: set $p(n - k) - qk = 0$, solve for $k$, then compute $\\binom{n}{k} c^k$."
              ],
              "variations": [
                "**Sum of exponents of all terms:** Add $n$ across all $n + 1$ terms to get $n(n + 1)$.",
                "**Coefficient of a target power $x^m$:** Set the combined exponent of $x$ equal to $m$ instead of `0`.",
                "**No integer $k$:** If solving for $k$ gives a fraction, that power of $x$ does not exist (coefficient $= 0$)."
              ],
              "example": "Sum of all coefficients in $(2x + 3)^4$ is $(2(1) + 3)^4 = 5^4 = 625$. For the constant term of $(x^2 + 1/x)^6$, set $2(6 - k) - k = 0 \\implies 12 = 3k \\implies k = 4$, giving $\\binom{6}{4} = 15$.",
              "trap": "Read carefully whether the prompt asks for **sum of ALL coefficients** ($P(1)$) versus **sum of coefficients of $x$-terms only** ($P(1) - P(0)$)!",
              "problem": "Find the sum of all coefficients in $(2x + 3)^4$, and find the constant term (free of $x$) in $(x^2 + 1/x)^6$.",
              "answer": "Sum of all coefficients **$625$**; constant term **$15$**.",
              "walkthrough": "Plug $x = 1$: $(2 + 3)^4 = 625$. For the constant term, set $2(6 - k) - k = 0 \\implies k = 4$, giving $\\binom{6}{4} = 15$."
            }
          ]
        }
      ]
    },
    {
      "id": "alg-prog-word",
      "heading": "2. Progressions & Classic Board Word Problems",
      "lead": "Number sequences follow predictable step rules (adding vs. multiplying), while work, mixture, age, and clock word problems reduce to one-line templates.",
      "blocks": [
        {
          "type": "concept",
          "title": "Arithmetic (AP), Geometric (GP) & Harmonic (HP) Progressions",
          "body": "In an **AP**, you add the same step $d$ each time. In a **GP**, you multiply by the same ratio $r$ each time. In an **HP**, the **reciprocals** ($1/a_n$) form an AP!",
          "formulas": [
            {
              "label": "Arithmetic Progression (AP): n-th Term & Sum",
              "eq": "\\begin{aligned} a_n &= a_1 + (n - 1)d \\\\ S_n &= \\frac{n}{2}(a_1 + a_n) = \\frac{n}{2}[2a_1 + (n - 1)d] \\end{aligned}",
              "vars": [
                [
                  "$a_1, a_n$",
                  "first term and $n$-th (last) term of the sequence"
                ],
                [
                  "$d$",
                  "common difference added at every step ($d = a_2 - a_1$)"
                ],
                [
                  "$n, S_n$",
                  "number of terms and the sum of the first $n$ terms"
                ]
              ],
              "steps": [
                "Check that consecutive differences ($a_2 - a_1$, $a_3 - a_2$) are equal to confirm AP and find $d$.",
                "Use $a_n = a_1 + (n - 1)d$ (or $a_m - a_k = (m - k)d$) to find any missing term or $n$.",
                "Plug into $S_n = \\frac{n}{2}(a_1 + a_n)$ to sum all $n$ terms quickly."
              ],
              "variations": [
                "**Inserting $k$ arithmetic means** between $A$ and $B$: total terms $n = k + 2$, so $d = (B - A)/(k + 1)$.",
                "**Three consecutive AP terms:** Write them symmetrically as $(x - d), x, (x + d)$ so $d$ cancels when summed!",
                "**Sum of first $n$ integers:** $1 + 2 + \\dots + n = n(n + 1)/2$."
              ],
              "example": "For AP $5, 8, 11, \\dots$ ($a_1 = 5, d = 3$): the 10th term is $a_{10} = 5 + 9(3) = 32$, and the sum of the first 10 terms is $S_{10} = \\frac{10}{2}(5 + 32) = 185$.",
              "trap": "Inserting $k$ arithmetic means between two endpoints creates **$k + 2$ total terms** (so $k + 1$ gaps), NOT $k$ gaps!",
              "problem": "For the AP $5, 8, 11, \\dots$, find the 10th term $a_{10}$ and the sum of the first 10 terms $S_{10}$.",
              "answer": "**$a_{10} = 32$**, **$S_{10} = 185$**",
              "walkthrough": "With $a_1 = 5, d = 3$: $a_{10} = 5 + 9(3) = 32$ and $S_{10} = \\frac{10}{2}(5 + 32) = 185$."
            },
            {
              "label": "Geometric Progression (GP) & Infinite Geometric Series",
              "eq": "\\begin{aligned} a_n &= a_1 r^{n - 1}, \\quad S_n = a_1 \\frac{1 - r^n}{1 - r} \\\\ S_\\infty &= \\frac{a_1}{1 - r} \\quad (\\text{only if } |r| < 1) \\end{aligned}",
              "vars": [
                [
                  "$a_1, a_n$",
                  "first term and $n$-th term"
                ],
                [
                  "$r$",
                  "common multiplier (ratio $a_2 / a_1$)"
                ],
                [
                  "$S_n, S_\\infty$",
                  "sum of first $n$ terms, and infinite sum when $|r| < 1$"
                ]
              ],
              "steps": [
                "Divide any term by the previous term ($a_2/a_1$) to find common ratio $r$ (or use $a_m / a_k = r^{m-k}$).",
                "Use $a_n = a_1 r^{n-1}$ for a specific term and $S_n = a_1(1 - r^n)/(1 - r)$ for a finite sum.",
                "For an infinite series (like a bouncing ball), check $|r| < 1$ and apply $S_\\infty = a_1 / (1 - r)$."
              ],
              "variations": [
                "**Inserting $k$ geometric means** between $A$ and $B$: $r = (B/A)^{1/(k+1)}$ (total $k + 2$ terms).",
                "**Bouncing ball dropped from $h$:** Falls $h$ once, then goes UP and DOWN every rebound: $D_{\\text{total}} = h + 2\\frac{rh}{1 - r} = h\\frac{1 + r}{1 - r}$.",
                "**Even-root sign check:** When solving $r^4 = 81/16$, $r$ can be $+3/2$ or $-3/2$ unless terms stay positive."
              ],
              "example": "For GP $12, 4, 4/3, \\dots$ ($a_1 = 12, r = 1/3$): $a_4 = 12(1/3)^3 = 4/9$, and the infinite sum is $S_\\infty = \\frac{12}{1 - 1/3} = 18$.",
              "trap": "In bouncing-ball problems, NEVER forget that every rebound travels **twice** (up AND back down)—only the initial drop happens once!",
              "problem": "For the GP $12, 4, 4/3, \\dots$, find the 4th term $a_4$ and the infinite sum $S_\\infty$.",
              "answer": "**$a_4 = 4/9$**, **$S_\\infty = 18$**",
              "walkthrough": "Common ratio $r = 1/3$ ($|r| < 1$). Then $a_4 = 12(1/3)^3 = 4/9$ and $S_\\infty = \\frac{12}{1 - 1/3} = 18$."
            },
            {
              "label": "Harmonic Progression (HP) & AM–GM–HM Identity",
              "eq": "\\begin{aligned} \\text{HP:} &\\quad \\frac{1}{a_1},\\; \\frac{1}{a_2},\\; \\frac{1}{a_3} \\text{ form an AP} \\\\ \\text{GM}^2 &= \\text{AM} \\cdot \\text{HM} \\quad (\\text{for 2 positive numbers}) \\end{aligned}",
              "vars": [
                [
                  "$1/a_n$",
                  "reciprocals of the HP terms, which have a constant step $d$"
                ],
                [
                  "$\\text{AM}, \\text{GM}, \\text{HM}$",
                  "Arithmetic $(a+b)/2$, Geometric $\\sqrt{ab}$, and Harmonic $\\frac{2ab}{a+b}$ means"
                ]
              ],
              "steps": [
                "Flip every given HP term upside down ($1/a_n$) to turn the problem into an ordinary AP.",
                "Solve for the target AP term using $b_n = b_1 + (n - 1)d$.",
                "Flip the final answer back upside down ($a_n = 1/b_n$)."
              ],
              "variations": [
                "**Inequality ordering:** For positive numbers, $\\text{HM} \\le \\text{GM} \\le \\text{AM}$ always holds.",
                "**Two-number HM shortcut:** $\\text{HM} = \\frac{2ab}{a+b}$ (also gives average speed over equal distances!).",
                "**Harmonic mean of $n$ numbers:** $\\text{HM} = n / \\sum(1/x_i)$."
              ],
              "example": "Between $4$ and $12$: $\\text{AM} = (4+12)/2 = 8$, $\\text{HM} = \\frac{2(4)(12)}{4+12} = 6$, and $\\text{GM} = \\sqrt{4 \\times 12} = 6.93$. Check: $\\text{AM} \\cdot \\text{HM} = 8 \\times 6 = 48 = \\text{GM}^2$, and $4, 6, 12$ is an HP (reciprocals $\\frac{3}{12}, \\frac{2}{12}, \\frac{1}{12}$).",
              "trap": "There is NO simple closed-form sum formula for an HP—never try to apply AP sum directly without flipping reciprocals!",
              "problem": "Between $4$ and $12$, compute the Arithmetic, Geometric, and Harmonic means, and check $\\text{GM}^2 = \\text{AM} \\cdot \\text{HM}$.",
              "answer": "**$\\text{AM} = 8$**, **$\\text{GM} = 6.93$** ($\\sqrt{48}$), **$\\text{HM} = 6$** ($8 \\times 6 = 48 = \\text{GM}^2$).",
              "walkthrough": "$\\text{AM} = (4+12)/2 = 8$, $\\text{HM} = \\frac{2(4)(12)}{4+12} = 6$, and $\\text{GM} = \\sqrt{48} = 6.93$. Notice $\\text{HM} \\le \\text{GM} \\le \\text{AM}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Classic Word Problems: Work, Mixture, Motion, Age & Clocks",
          "body": "Almost every REE algebra word problem fits one of four simple balance equations. Keep units consistent (hours with hours, pure solute with pure solute, minutes with minutes) and check the physical sense of your answer.",
          "formulas": [
            {
              "label": "Work Rates, Mixtures & Relative Motion",
              "eq": "\\begin{aligned} \\frac{1}{t_A} + \\frac{1}{t_B} &= \\frac{1}{t_{\\text{both}}}, \\quad d = r \\cdot t \\\\ C_1 V_1 + C_2 V_2 &= C_f (V_1 + V_2) \\end{aligned}",
              "vars": [
                [
                  "$t_A, t_B, t_{\\text{both}}$",
                  "times to finish 1 whole job alone vs. working together"
                ],
                [
                  "$C_1, C_2, C_f$",
                  "concentrations (% or decimal) of parts and final mixture (pure water $= 0\\%$, pure solute $= 100\\%$)"
                ],
                [
                  "$V_1, V_2$",
                  "volumes, weights, or cup counts being mixed"
                ],
                [
                  "$d, r, t$",
                  "distance, speed (rate), and travel time"
                ]
              ],
              "steps": [
                "For **work**, convert every solo time $t$ into a rate ($1/t$ jobs per hour), add rates (subtract for drains!), and set `rate × time = 1 job`.",
                "For **mixtures**, track ONLY the pure active ingredient: `(% × amount) + (% × amount) = (% × total)`.",
                "For **motion**, add speeds when moving **toward** each other ($r_1 + r_2$) and subtract when chasing in the **same** direction ($|r_1 - r_2|$)."
              ],
              "variations": [
                "**Age problems:** Build a 2-column table (`Now` vs. `Then`), shifting EVERY person's age by the exact same $+k$ or $-k$ years.",
                "**Staggered work:** If Worker A works $t_1$ hours alone before B joins for $t_2$ hours: $\\frac{t_1 + t_2}{t_A} + \\frac{t_2}{t_B} = 1$.",
                "**River/wind motion:** Downstream speed $= v_b + v_c$, upstream speed $= v_b - v_c$."
              ],
              "example": "Jim finishes a job in $10\\text{ hr}$; Jim and Jerry together take $4\\text{ hr}$. Jerry alone: $\\frac{1}{10} + \\frac{1}{t_J} = \\frac{1}{4} \\implies t_J = 6.67\\text{ hr}$. For $25$ cups of $40\\%$ caffeine from $0\\%$ decaf ($x$) and $50\\%$ coffee ($25 - x$): $0(x) + 0.50(25 - x) = 0.40(25) \\implies 20$ cups of $50\\%$ and $5$ cups decaf.",
              "trap": "Never average work times! If A takes $10\\text{ hr}$ and B takes $6.67\\text{ hr}$, working together MUST be faster than the faster worker alone ($4\\text{ hr} < 6.67\\text{ hr}$).",
              "problem": "Jim finishes a job alone in $10\\text{ hr}$; Jim and Jerry together take $4\\text{ hr}$. How long does Jerry take alone?",
              "answer": "**$6.67\\text{ hr}$** ($20/3\\text{ hr}$)",
              "walkthrough": "Add work rates: $\\frac{1}{10} + \\frac{1}{t_J} = \\frac{1}{4} \\implies \\frac{1}{t_J} = \\frac{5 - 2}{20} = \\frac{3}{20} \\implies t_J = 6.67\\text{ hr}$."
            },
            {
              "label": "Clock Hands Angle Formula",
              "eq": "M = \\frac{2}{11}\\,(30H \\pm \\theta)",
              "vars": [
                [
                  "$M$",
                  "exact minutes past hour $H$ (must satisfy $0 \\le M < 60$)"
                ],
                [
                  "$H$",
                  "starting hour (`0` for 12 o'clock, `1` for 1 o'clock, ..., `11` for 11 o'clock)"
                ],
                [
                  "$\\theta$",
                  "target angle between hands (`0°` together, `90°` perpendicular, `180°` opposite)"
                ]
              ],
              "steps": [
                "Use $H = 0$ for 12:00–1:00, or the exact hour $H$ for any other hour window.",
                "Plug the desired angle $\\theta$ into $M = \\frac{2}{11}(30H \\pm \\theta)$.",
                "Keep whichever sign (`+` or `-`) yields $0 \\le M < 60$ (note: `90°` often gives TWO valid times in one hour!)."
              ],
              "variations": [
                "**Finding the angle at a given time $H:M$:** $\\theta = |30H - 5.5M|$ (take $360^\\circ - \\theta$ if $> 180^\\circ$).",
                "**Relative speed intuition:** The minute hand moves $6^\\circ/\\text{min}$ and the hour hand moves $0.5^\\circ/\\text{min}$, so the minute hand gains $5.5^\\circ = \\frac{11}{2}^\\circ$ every minute.",
                "**Symmetry / 'as far ahead as behind':** Track the distance $x = M$ and hour-hand position $5H + M/12$ in minute marks."
              ],
              "example": "When between 12:00 noon and 1:00 p.m. are the clock hands exactly $180^\\circ$ apart? Set $H = 0, \\theta = 180^\\circ$: $M = \\frac{2}{11}(0 + 180) = \\frac{360}{11} = 32.73\\text{ min}$ (about 12:33 p.m.).",
              "trap": "For the 12:00–1:00 hour, ALWAYS plug **$H = 0$**, NOT $H = 12$—otherwise $30(12) + 180$ pushes $M$ past $60$!",
              "problem": "At what time between 12:00 noon and 1:00 p.m. are the hour and minute hands exactly $180^\\circ$ apart?",
              "answer": "**12:32.73 p.m.** ($M = 360/11 \\approx 32.73\\text{ min}$)",
              "walkthrough": "Set $H = 0$ (NOT $12$!) and $\\theta = 180^\\circ$: $M = \\frac{2}{11}(0 + 180) = \\frac{360}{11} = 32.73\\text{ min}$."
            }
          ]
        }
      ]
    },
    {
      "id": "trig-plane-sph",
      "heading": "3. Plane & Spherical Trigonometry",
      "lead": "Trigonometric functions are dimensionless ratios of triangle sides. Mastering quadrant signs, oblique triangle laws, Mollweide's check, and Napier's rules unlocks every surveying and navigation problem.",
      "blocks": [
        {
          "type": "concept",
          "title": "Identities, Double/Half-Angles & Quadrant Signs",
          "body": "Remember **ASTC** ('**A**ll **S**tudents **T**ake **C**alculus') for positive functions in Quadrants I–IV: QI = All positive; QII = **S**in/csc; QIII = **T**an/cot; QIV = **C**os/sec. Also, only **cosine** and **secant** are **even** functions ($f(-x) = f(x)$); the other four are **odd** ($f(-x) = -f(x)$).",
          "formulas": [
            {
              "label": "Pythagorean & Co-Function Trig Identities",
              "eq": "\\begin{aligned} \\sin^2\\theta + \\cos^2\\theta &= 1, \\quad 1 + \\tan^2\\theta = \\sec^2\\theta \\\\ 1 + \\cot^2\\theta &= \\csc^2\\theta, \\quad \\sin(90^\\circ - \\theta) = \\cos\\theta \\end{aligned}",
              "vars": [
                [
                  "$\\sin\\theta, \\cos\\theta, \\tan\\theta$",
                  "dimensionless ratios: opp/hyp, adj/hyp, opp/adj"
                ],
                [
                  "$\\csc\\theta, \\sec\\theta, \\cot\\theta$",
                  "reciprocals: $1/\\sin\\theta$, $1/\\cos\\theta$, $1/\\tan\\theta$"
                ],
                [
                  "$90^\\circ - \\theta$",
                  "complementary angle (swaps function with its **co**-function)"
                ]
              ],
              "steps": [
                "Check the quadrant of $\\theta$ first so you know which functions are `+` or `-`.",
                "Use a Pythagorean identity (or sketch a quick right triangle) to jump from one trig ratio to all six.",
                "Use reduction/co-function identities for angles like $90^\\circ \\pm \\theta$, $180^\\circ \\pm \\theta$, or $270^\\circ \\pm \\theta$."
              ],
              "variations": [
                "**Addition formulas:** $\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B$; $\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B$.",
                "**Even vs. Odd:** $\\cos(-x) = \\cos x$ and $\\sec(-x) = \\sec x$ (even); $\\sin(-x) = -\\sin x$ and $\\tan(-x) = -\\tan x$ (odd).",
                "**270° reduction check:** $\\sin(270^\\circ - A) = \\sin 270^\\circ \\cos A - \\cos 270^\\circ \\sin A = -\\cos A$."
              ],
              "example": "If $\\sin\\theta = 3/5$ in QI, then $\\cos\\theta = \\sqrt{1 - (3/5)^2} = 4/5$, $\\tan\\theta = 3/4$, and $\\sec\\theta = \\sqrt{1 + (3/4)^2} = 5/4$.",
              "trap": "All six trig functions are **dimensionless** (pure ratios of lengths—never meters or degrees!), and $\\tan, \\cot, \\sec, \\csc$ can exceed $1$ (only $|\\sin|, |\\cos| \\le 1$).",
              "problem": "If $\\sin\\theta = 3/5$ in Quadrant I, find $\\cos\\theta$, $\\tan\\theta$, and $\\sec\\theta$.",
              "answer": "**$\\cos\\theta = 4/5$**, **$\\tan\\theta = 3/4$**, **$\\sec\\theta = 5/4$**",
              "walkthrough": "All ratios are positive in QI: $\\cos\\theta = \\sqrt{1 - 9/25} = 4/5$, $\\tan\\theta = 3/4$, $\\sec\\theta = 1/\\cos\\theta = 5/4$."
            },
            {
              "label": "Double-Angle & Half-Angle Formulas (Sign Rule!)",
              "eq": "\\begin{aligned} \\sin 2x &= 2\\sin x\\cos x, \\quad \\cos 2x = \\cos^2 x - \\sin^2 x \\\\ \\sin\\frac{x}{2} &= \\pm\\sqrt{\\frac{1 - \\cos x}{2}} \\\\ \\cos\\frac{x}{2} &= \\pm\\sqrt{\\frac{1 + \\cos x}{2}} \\end{aligned}",
              "vars": [
                [
                  "$2x, x/2$",
                  "double angle and half angle"
                ],
                [
                  "$\\pm$",
                  "sign chosen strictly by the **quadrant in which $x/2$ terminates**—NOT the quadrant of $x$!"
                ]
              ],
              "steps": [
                "For **double angles**, pick whichever form of $\\cos 2x$ matches what you know: $\\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$.",
                "For **half angles**, first divide the range of $x$ by `2` to locate the exact quadrant of $x/2$.",
                "Assign `+` or `-` using ASTC for **$x/2$**, then plug $\\cos x$ into the radical."
              ],
              "variations": [
                "**Power-reducing forms (huge in Calculus!):** $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ and $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$.",
                "**Tangent double & half:** $\\tan 2x = \\frac{2\\tan x}{1 - \\tan^2 x}$; $\\tan(x/2) = \\frac{1 - \\cos x}{\\sin x} = \\frac{\\sin x}{1 + \\cos x}$ (no $\\pm$ ambiguity!)."
              ],
              "example": "Given $\\cos x = -7/25$ with $180^\\circ < x < 270^\\circ$ (QIII): dividing by $2$ gives $90^\\circ < x/2 < 135^\\circ$ (QII, where sine is `+` and cosine is `-`). Thus $\\sin(x/2) = +\\sqrt{\\frac{1 - (-7/25)}{2}} = +4/5$ and $\\cos(x/2) = -\\sqrt{\\frac{1 + (-7/25)}{2}} = -3/5$.",
              "trap": "Board exam classic: the $\\pm$ sign of $\\sin(x/2)$ or $\\cos(x/2)$ is determined by the quadrant of **$x/2$**, NEVER by the quadrant of $x$!",
              "problem": "Given $\\cos x = -7/25$ with $180^\\circ < x < 270^\\circ$ (QIII), find the exact values and signs of $\\sin(x/2)$ and $\\cos(x/2)$.",
              "answer": "**$\\sin(x/2) = +4/5$**, **$\\cos(x/2) = -3/5$**",
              "walkthrough": "Divide the angle bounds by $2$: $90^\\circ < x/2 < 135^\\circ$ puts **$x/2$ in QII** (sine $+$, cosine $-$). Plug into $\\pm\\sqrt{(1 \\mp \\cos x)/2}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Oblique Triangles, Mollweide's Check, Bearings & Spherical Trig",
          "body": "When a triangle has no $90^\\circ$ corner, **Law of Sines** handles opposite side-angle pairs and **Law of Cosines** handles SAS/SSS. On a globe (like Earth navigation), triangles sit on a sphere and obey **Napier's rules** and **spherical excess**.",
          "formulas": [
            {
              "label": "Law of Sines & Law of Cosines",
              "eq": "\\begin{aligned} \\frac{a}{\\sin A} &= \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R \\\\ c^2 &= a^2 + b^2 - 2ab\\cos C \\end{aligned}",
              "vars": [
                [
                  "$a, b, c$",
                  "lengths of the three sides opposite angles $A, B, C$"
                ],
                [
                  "$A, B, C$",
                  "interior angles of the triangle ($A + B + C = 180^\\circ$)"
                ],
                [
                  "$R$",
                  "circumradius (radius of the circle passing through all 3 vertices)"
                ]
              ],
              "steps": [
                "If you know a matching side-angle pair (ASA, AAS, SSA), use **Law of Sines**.",
                "If you know two sides and the **included** angle (SAS) or all three sides (SSS), use **Law of Cosines**.",
                "Rearrange Law of Cosines as $\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$ to solve for an angle from SSS."
              ],
              "variations": [
                "**Ambiguous case (SSA):** When solving for an angle via $\\sin B$, remember $\\sin(180^\\circ - B) = \\sin B$—an obtuse second triangle may exist!",
                "**Area from SAS:** $A_{\\triangle} = \\frac{1}{2}ab\\sin C$.",
                "**Obtuse angle check:** If $a^2 + b^2 < c^2$, then $\\cos C < 0$, meaning angle $C$ is obtuse ($> 90^\\circ$)."
              ],
              "example": "Triangle with $a = 8, b = 10$, included angle $C = 60^\\circ$: $c = \\sqrt{8^2 + 10^2 - 2(8)(10)\\cos 60^\\circ} = \\sqrt{84} = 9.17$. By Law of Sines, $\\sin A = 8\\sin 60^\\circ / 9.17 \\implies A = 49.11^\\circ$.",
              "trap": "In Law of Cosines, NEVER forget the minus sign in $-2ab\\cos C$—and if $C > 90^\\circ$, $\\cos C$ is negative so $-2ab\\cos C$ becomes positive!",
              "problem": "A triangle has $a = 8, b = 10,$ and included angle $C = 60^\\circ$. Which law must you use first, and what is side $c$?",
              "answer": "**Law of Cosines** (SAS); **$c = \\sqrt{84} \\approx 9.17$**",
              "walkthrough": "No opposite side-angle pair is known, so Law of Sines cannot start. Law of Cosines gives $c = \\sqrt{64 + 100 - 2(8)(10)(0.5)} = \\sqrt{84} = 9.17$."
            },
            {
              "label": "Mollweide's Equations (Complete 6-Part Triangle Check)",
              "eq": "\\begin{aligned} \\frac{a - b}{c} &= \\frac{\\sin\\frac{A - B}{2}}{\\cos\\frac{C}{2}} \\\\ \\frac{a + b}{c} &= \\frac{\\cos\\frac{A - B}{2}}{\\sin\\frac{C}{2}} \\end{aligned}",
              "vars": [
                [
                  "$a, b, c$",
                  "all three side lengths of the triangle"
                ],
                [
                  "$A, B, C$",
                  "all three interior angles of the triangle"
                ]
              ],
              "steps": [
                "Use Mollweide's equations after solving an oblique triangle to verify ALL six parts at once.",
                "Plug $a, b, c$ into the left-hand side and $A, B, C$ into the right-hand side.",
                "If both sides match, every side and angle is guaranteed consistent!"
              ],
              "variations": [
                "**Why exams love it:** Unlike Law of Sines (4 parts) or Law of Cosines (4 parts), **Mollweide's equations** involve **all 6 parts** ($a, b, c, A, B, C$) in a single equation!",
                "**Cyclic permutations:** Any swap of $(a,b,c)$ with matching $(A,B,C)$ gives an equally valid Mollweide check."
              ],
              "example": "Check the $3\\text{–}4\\text{–}5$ right triangle ($a=3, b=4, c=5, A=36.87^\\circ, B=53.13^\\circ, C=90^\\circ$): $\\text{LHS} = \\frac{3+4}{5} = 1.40$; $\\text{RHS} = \\frac{\\cos(-8.13^\\circ)}{\\sin 45^\\circ} = \\frac{0.98995}{0.70711} = 1.40$ — exact match!",
              "trap": "Don't confuse **Mollweide's equations** (plane triangle 6-part check) with **Napier's analogies** (spherical triangles) or **Heron's formula** (area from 3 sides only).",
              "problem": "Why is **Mollweide's equation** preferred over Law of Sines or Law of Cosines to verify a completed oblique triangle?",
              "answer": "Because a single Mollweide equation involves **all 6 parts** ($a, b, c, A, B, C$) simultaneously—catching any single-part error in one check.",
              "walkthrough": "On a $3\\text{–}4\\text{–}5$ right triangle, $\\frac{3+4}{5} = 1.40$ matches $\\frac{\\cos((36.87^\\circ - 53.13^\\circ)/2)}{\\sin 45^\\circ} = 1.40$ identically."
            },
            {
              "label": "Angles of Elevation/Depression & Bearings",
              "eq": "h = \\frac{d}{\\cot\\alpha - \\cot\\beta} \\quad (\\text{two sights on same side})",
              "vars": [
                [
                  "$h$",
                  "vertical height of tower/building above observer's eye level"
                ],
                [
                  "$d$",
                  "horizontal distance walked directly toward (or away from) the base"
                ],
                [
                  "$\\alpha, \\beta$",
                  "farther (smaller) and closer (larger) angles of elevation ($\\alpha < \\beta$)"
                ]
              ],
              "steps": [
                "Draw a horizontal eye-level baseline—remember to add eye/building height at the end if observer isn't on the ground!",
                "Notice that angle of **depression** looking down equals angle of **elevation** looking up (alternate interior angles).",
                "For compass bearings like $\\text{N } 32^\\circ \\text{ W}$, start pointing North/South first, then swing East/West by the given angle."
              ],
              "variations": [
                "**Two sights on OPPOSITE sides** of a tower: total ground span $d = h(\\cot\\alpha + \\cot\\beta)$, so $h = \\frac{d}{\\cot\\alpha + \\cot\\beta}$.",
                "**Complementary angles at midpoint:** If $\\alpha + \\beta = 90^\\circ$ at equal distance $x$ from two buildings of heights $h_1, h_2$, then $\\tan\\alpha \\tan\\beta = 1 \\implies h_1 h_2 = x^2$!",
                "**Shortest distance to a line/highway:** Drop a perpendicular $h = d / (\\cot\\alpha + \\cot\\beta)$ inside the triangle."
              ],
              "example": "An observer measures $30^\\circ$ elevation to a tower top, walks $d = 50\\text{ m}$ closer, and measures $45^\\circ$. Height $h = \\frac{50}{\\cot 30^\\circ - \\cot 45^\\circ} = \\frac{50}{1.7321 - 1} = 68.30\\text{ m}$.",
              "trap": "Angles of elevation and depression are ALWAYS measured from the **horizontal**—NEVER from the vertical wall! And bearings are measured from **North or South**, never East/West.",
              "problem": "An observer reads $30^\\circ$ elevation to a tower top, walks $50\\text{ m}$ straight closer, and reads $45^\\circ$. Find the tower height above eye level.",
              "answer": "**$68.30\\text{ m}$**",
              "walkthrough": "Both sights are on the same side: $h = \\frac{d}{\\cot 30^\\circ - \\cot 45^\\circ} = \\frac{50}{1.7321 - 1} = 68.30\\text{ m}$."
            },
            {
              "label": "Spherical Trigonometry: Napier's Rules & Spherical Excess",
              "eq": "\\begin{aligned} \\sin(\\text{mid}) &= \\prod\\tan(\\text{adj}) = \\prod\\cos(\\text{opp}) \\\\ E &= A + B + C - 180^\\circ, \\quad A_{\\text{sph}} = \\frac{\\pi R^2 E}{180^\\circ} \\end{aligned}",
              "vars": [
                [
                  "$\\text{mid}, \\text{adj}, \\text{opp}$",
                  "parts on Napier's 5-part circle: $a, b, \\text{co-}A, \\text{co-}c, \\text{co-}B$ (with $C = 90^\\circ$ omitted)"
                ],
                [
                  "$E$",
                  "spherical excess (degrees by which $A + B + C$ exceeds $180^\\circ$)"
                ],
                [
                  "$R, A_{\\text{sph}}$",
                  "radius of the sphere and surface area of the spherical triangle"
                ]
              ],
              "steps": [
                "For a right spherical triangle ($C = 90^\\circ$), write the 5 parts clockwise on a wheel: $a, b, (90^\\circ - A), (90^\\circ - c), (90^\\circ - B)$.",
                "Pick the part that puts your 2 knowns + 1 unknown either all **adjacent** (use `tan-adj`) or with two **opposite** (use `cos-opp`).",
                "For area on a sphere, sum all 3 angles, subtract $180^\\circ$ for excess $E$, and plug into $A_{\\text{sph}} = \\pi R^2 E / 180^\\circ$."
              ],
              "variations": [
                "**Spherical Pythagorean theorem:** Picking $\\text{co-}c$ as middle gives $\\cos c = \\cos a \\cos b$.",
                "**Valid angle sum on a sphere:** $180^\\circ < A + B + C < 540^\\circ$ (always strictly greater than $180^\\circ$!).",
                "**Oblique spherical Law of Cosines:** $\\cos c = \\cos a \\cos b + \\sin a \\sin b \\cos C$."
              ],
              "example": "Right spherical triangle ($C=90^\\circ$) with $a=30^\\circ, b=60^\\circ$: $\\cos c = \\cos 30^\\circ \\cos 60^\\circ = 0.4330 \\implies c = 64.34^\\circ$. On a sphere of $R=6\\text{ m}$, a triangle with $A=100^\\circ, B=90^\\circ, C=80^\\circ$ has $E = 90^\\circ$ and area $= \\frac{\\pi(6^2)(90^\\circ)}{180^\\circ} = 18\\pi = 56.55\\text{ m}^2$.",
              "trap": "Remember the **`co-`** ($90^\\circ - \\text{part}$) sits on hypotenuse $c$ and acute angles $A, B$—NEVER on legs $a$ and $b$! And recall $\\sin(\\text{co-}x) = \\cos x$.",
              "problem": "In a right spherical triangle ($C = 90^\\circ$) with legs $a = 30^\\circ, b = 60^\\circ$, find hypotenuse $c$; and find the area of a spherical triangle ($A=100^\\circ, B=90^\\circ, C=80^\\circ$) on a sphere of radius $R = 6\\text{ m}$.",
              "answer": "**$c = 64.34^\\circ$**; spherical area **$18\\pi \\approx 56.55\\text{ m}^2$**",
              "walkthrough": "Spherical Pythagorean rule: $\\cos c = \\cos 30^\\circ \\cos 60^\\circ = 0.4330 \\implies c = 64.34^\\circ$. Excess $E = 270^\\circ - 180^\\circ = 90^\\circ \\implies A = \\pi(36)(90)/180 = 18\\pi$."
            }
          ]
        },
        {
          "type": "alert",
          "title": "Triangle & Equation Failure Cases to Watch",
          "body": "Four recurring failure traps cause unnecessary point losses in Algebra, Trig, and Analytic Geometry:",
          "bullets": [
            "**SSA Ambiguous Case (Law of Sines):** When solving for an angle from two sides and a non-included angle, $\\sin B = \\sin(180^\\circ - B)$ can create **0, 1, or 2 valid triangles**—always test whether $A + (180^\\circ - B) < 180^\\circ$!",
            "**Extraneous Roots in Logs & Radicals:** Squaring both sides or combining logs can introduce fake roots that violate $x > 0$ or make a square root negative—always plug roots back into the **original** equation.",
            "**Mean Selection:** Equal **time** legs $\\to$ Arithmetic Mean; equal **distance** legs $\\to$ Harmonic Mean; compounding **growth ratios** $\\to$ Geometric Mean.",
            "**Hyperbola Axis Trap:** The **positive** squared term always holds $a^2$ and sets the focus axis, regardless of which denominator is larger."
          ]
        }
      ]
    },
    {
      "id": "geom-plane-solid",
      "heading": "4. Plane & Solid Geometry (Mensuration)",
      "lead": "Geometry splits cleanly into flat 2D measurements (triangles, polygons, circles) and 3D volumes/surfaces (prisms, pyramids, frustums, spheres, and the universal prismatoid).",
      "blocks": [
        {
          "type": "concept",
          "title": "Triangles, Medians, Polygons & Circles",
          "body": "Given only the three sides $(a, b, c)$ of ANY triangle, **Heron's formula** gives its area immediately, which then unlocks its **inradius** ($r$), **circumradius** ($R$), and heights in one line.",
          "formulas": [
            {
              "label": "Heron's Area, Inradius (r) & Circumradius (R)",
              "eq": "\\begin{aligned} s &= \\frac{a + b + c}{2}, \\quad A = \\sqrt{s(s - a)(s - b)(s - c)} \\\\ r &= \\frac{A}{s}, \\quad R = \\frac{abc}{4A} \\end{aligned}",
              "vars": [
                [
                  "$s$",
                  "semi-perimeter (half the total perimeter of the triangle)"
                ],
                [
                  "$A$",
                  "area of the triangle"
                ],
                [
                  "$r$",
                  "inradius (radius of the largest circle fitting **inside** the triangle)"
                ],
                [
                  "$R$",
                  "circumradius (radius of the circle passing through all 3 vertices)"
                ]
              ],
              "steps": [
                "Add the three sides and divide by `2` to get semi-perimeter $s$.",
                "Compute $s - a, s - b, s - c$, multiply all four numbers together, and take the square root for area $A$.",
                "Divide $A/s$ for inradius $r$, or $abc/(4A)$ for circumradius $R$."
              ],
              "variations": [
                "**Equilateral triangle (side $x$):** $A = \\frac{\\sqrt{3}}{4}x^2$, $r = \\frac{\\sqrt{3}}{6}x$ (so $x = 2\\sqrt{3}\\,r$), and $R = \\frac{\\sqrt{3}}{3}x = 2r$.",
                "**Cyclic quadrilateral (Brahmagupta):** $A = \\sqrt{(s-a)(s-b)(s-c)(s-d)}$ where $s = (a+b+c+d)/2$ and opposite angles sum to $180^\\circ$.",
                "**Escribed circle (tangent to side $b$):** $r_b = A / (s - b)$."
              ],
              "example": "Triangle with sides $13, 14, 15\\text{ cm}$: $s = 21$, $A = \\sqrt{21(8)(7)(6)} = 84\\text{ cm}^2$. Inradius $r = 84/21 = 4.0\\text{ cm}$ and circumradius $R = \\frac{13 \\times 14 \\times 15}{4(84)} = 8.125\\text{ cm}$.",
              "trap": "Always check the triangle inequality ($a + b > c$) first—and remember $s$ is **half** the perimeter, NOT the full perimeter!",
              "problem": "For a triangle with sides $13, 14, 15\\text{ cm}$, compute its area $A$, inradius $r$, and circumradius $R$.",
              "answer": "**$A = 84\\text{ cm}^2$**, **$r = 4.0\\text{ cm}$**, **$R = 8.125\\text{ cm}$**",
              "walkthrough": "$s = 21 \\implies A = \\sqrt{21(8)(7)(6)} = 84$. Then $r = A/s = 84/21 = 4.0$ and $R = \\frac{13\\cdot 14\\cdot 15}{4(84)} = 8.125\\text{ cm}$."
            },
            {
              "label": "Median Length Formula (Apollonius's Theorem)",
              "eq": "m_c = \\frac{1}{2}\\sqrt{2a^2 + 2b^2 - c^2}",
              "vars": [
                [
                  "$m_c$",
                  "length of the median drawn from vertex $C$ to the **midpoint** of side $c$"
                ],
                [
                  "$c$",
                  "length of the side being **bisected** (always gets the minus sign!)"
                ],
                [
                  "$a, b$",
                  "lengths of the other two sides meeting at vertex $C$"
                ]
              ],
              "steps": [
                "Identify WHICH side $c$ the median cuts in half (often the 'longest side').",
                "Plug the other two sides into $2a^2 + 2b^2$ and **subtract** $c^2$.",
                "Take the square root and divide by `2`."
              ],
              "variations": [
                "**Centroid $2:1$ split:** The centroid divides every median in a $2:1$ ratio—$2/3$ of the way from the vertex to the midpoint.",
                "**Right triangle shortcut:** The median to the hypotenuse $c$ equals exact half the hypotenuse ($m_c = c/2 = R$)!",
                "**Area bisection:** Any median splits a triangle into two smaller triangles of **exact equal area**."
              ],
              "example": "A triangular lot has sides $130\\text{ m}, 180\\text{ m}, 190\\text{ m}$. The median bisecting the longest side ($c = 190$) has length $m_c = \\frac{1}{2}\\sqrt{2(130)^2 + 2(180)^2 - 190^2} = \\frac{1}{2}\\sqrt{62{,}500} = 125\\text{ m}$.",
              "trap": "Put the **bisected** side $c$ after the minus sign—swapping $c$ with $a$ or $b$ computes the wrong median!",
              "problem": "A triangular lot has sides $130, 180,$ and $190\\text{ m}$. Find the length of the median drawn to the longest side.",
              "answer": "**$125\\text{ m}$**",
              "walkthrough": "Put the bisected side $c = 190$ after the minus sign: $m_c = \\frac{1}{2}\\sqrt{2(130)^2 + 2(180)^2 - 190^2} = \\frac{1}{2}\\sqrt{62{,}500} = 125\\text{ m}$."
            },
            {
              "label": "Regular Polygons, Diagonals & Circle Segment Theorems",
              "eq": "\\begin{aligned} D &= \\frac{n(n - 3)}{2}, \\quad \\theta_{\\text{int}} = \\frac{(n - 2)180^\\circ}{n} \\\\ s &= r\\theta_{\\text{rad}}, \\quad a \\cdot b = c \\cdot d \\end{aligned}",
              "vars": [
                [
                  "$n, D$",
                  "number of polygon sides and total diagonals connecting non-adjacent vertices"
                ],
                [
                  "$\\theta_{\\text{int}}$",
                  "each interior angle of a regular $n$-gon (exterior angle $= 360^\\circ/n$)"
                ],
                [
                  "$s, r, \\theta_{\\text{rad}}$",
                  "circular arc length, radius, and central angle in **radians**"
                ],
                [
                  "$a,b,c,d$",
                  "segments of two intersecting chords inside a circle ($a \\cdot b = c \\cdot d$)"
                ]
              ],
              "steps": [
                "For polygon diagonals, multiply $n(n - 3)$ and divide by `2`.",
                "For circle arcs/sectors, ALWAYS convert degrees to radians ($\\times \\pi/180$) before using $s = r\\theta$ or $A_{\\text{sec}} = \\frac{1}{2}r^2\\theta$.",
                "For intersecting chords, equate products of the two pieces of each chord ($ab = cd$)."
              ],
              "variations": [
                "**Secant-tangent theorem (outside point):** $(\\text{tangent})^2 = (\\text{whole secant}) \\times (\\text{external part})$.",
                "**Two secants from an outside point:** $(\\text{whole}_1)(\\text{ext}_1) = (\\text{whole}_2)(\\text{ext}_2)$.",
                "**Common chord of two intersecting circles:** Connect centers (distance $d$); the chord is perpendicular to the center line and bisected—use Pythagoras on each half!"
              ],
              "example": "A $20$-sided polygon has $D = \\frac{20(17)}{2} = 170$ diagonals and interior angle $\\frac{18 \\times 180^\\circ}{20} = 162^\\circ$. If two chords intersect inside a circle with pieces $4$ and $9$ on one chord and $6$ and $x$ on the other, $4(9) = 6x \\implies x = 6$.",
              "trap": "In the secant theorems, multiply the **WHOLE** secant by the **EXTERNAL** part—never the internal chord by the external part!",
              "problem": "How many diagonals does a $20$-sided polygon have, and what is each interior angle if it is regular?",
              "answer": "**$170$ diagonals**, **$162^\\circ$** each",
              "walkthrough": "$D = \\frac{20(20 - 3)}{2} = 170$ diagonals; $\\theta_{\\text{int}} = \\frac{(20 - 2)180^\\circ}{20} = 162^\\circ$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "The Four Triangle Centers (High-Yield Board Concept Table)",
          "headers": [
            "Center Name",
            "Intersection Of...",
            "Key Property & Memory Hook"
          ],
          "rows": [
            [
              "**Circumcenter**",
              "3 **Perpendicular Bisectors** of sides",
              "Equidistant from all 3 **vertices**; center of circumscribed circle ($R$). Can lie outside obtuse triangles."
            ],
            [
              "**Incenter**",
              "3 **Angle Bisectors**",
              "Equidistant from all 3 **sides**; center of inscribed circle ($r$). Always strictly inside the triangle."
            ],
            [
              "**Centroid**",
              "3 **Medians** (vertex to midpoint)",
              "Exact center of mass / balance point; splits every median in a **$2:1$** ratio from vertex to side."
            ],
            [
              "**Orthocenter**",
              "3 **Altitudes** (perpendicular heights)",
              "**Ortho** = right angle ($90^\\circ$). Lies at the right-angle vertex in a right triangle, outside in an obtuse triangle."
            ]
          ],
          "problem": "Match each triangle center to its defining lines: **Circumcenter**, **Incenter**, **Centroid**, and **Orthocenter**.",
          "answer": "**Circumcenter** = perpendicular bisectors; **Incenter** = angle bisectors; **Centroid** = medians; **Orthocenter** = altitudes.",
          "walkthrough": "Circumcenter is equidistant from all 3 vertices ($R$); Incenter is equidistant from all 3 sides ($r$); Centroid splits medians $2:1$; Orthocenter uses right-angle altitudes."
        },
        {
          "type": "concept",
          "title": "Solid Geometry: Prisms, Cones, Frustums, Spheres & Prismatoids",
          "body": "Every straight-walled solid (prism or cylinder) has volume **$B h$** (base area times height). Every pointed solid (pyramid or cone) takes exactly **one-third** of that: **$\\frac{1}{3}B h$**.",
          "formulas": [
            {
              "label": "Prisms, Cylinders, Pyramids & Cones",
              "eq": "\\begin{aligned} V_{\\text{prism/cyl}} &= B h, \\quad V_{\\text{pyr/cone}} = \\frac{1}{3} B h \\\\ L_{\\text{cyl}} &= 2\\pi r h, \\quad L_{\\text{cone}} = \\pi r \\ell \\end{aligned}",
              "vars": [
                [
                  "$B, h$",
                  "base area and perpendicular height (altitude)"
                ],
                [
                  "$r, \\ell$",
                  "base radius and slant height ($\\ell = \\sqrt{r^2 + h^2}$ for a right circular cone)"
                ],
                [
                  "$L$",
                  "lateral (side-wall) surface area, excluding the base(s)"
                ]
              ],
              "steps": [
                "Check whether the solid goes straight up (prism/cylinder: $Bh$) or tapers to a single point (pyramid/cone: $\\frac{1}{3}Bh$).",
                "Use **perpendicular** height $h$ for volume, and **slant** height $\\ell$ for lateral surface area.",
                "Add the base area(s) ONLY if the prompt asks for **Total** Surface Area (TSA)."
              ],
              "variations": [
                "**Cone-to-cylinder ratio:** Same base radius and height $\\implies V_{\\text{cone}} : V_{\\text{cyl}} = 1 : 3$.",
                "**Cone rolled from a circular sector (radius $R_s$, angle $\\theta$):** Sector radius becomes cone **slant height** $\\ell = R_s$, and sector arc becomes cone base circumference $2\\pi r = R_s \\theta_{\\text{rad}}$!",
                "**Scaling rule:** Multiplying all linear dimensions by $k$ scales area by $k^2$ and volume by $k^3$ (e.g., $+1\\%$ cube side $\\implies 1.01^3 - 1 = +3.03\\%$ volume!)."
              ],
              "example": "For $r = 3\\text{ cm}, h = 4\\text{ cm}$ ($\\ell = 5\\text{ cm}$): cylinder volume $= \\pi(3^2)(4) = 113.10\\text{ cm}^3$; cone volume $= \\frac{1}{3}(113.10) = 37.70\\text{ cm}^3$; cone lateral area $= \\pi(3)(5) = 47.12\\text{ cm}^2$.",
              "trap": "Never plug slant height $\\ell$ into the volume formula—and never plug vertical height $h$ into the cone's lateral area $\\pi r \\ell$!",
              "problem": "For a right circular cone of radius $r = 3\\text{ cm}$ and vertical height $h = 4\\text{ cm}$, compute its volume and lateral surface area.",
              "answer": "Volume **$37.70\\text{ cm}^3$** ($12\\pi$); lateral area **$47.12\\text{ cm}^2$** ($15\\pi$).",
              "walkthrough": "Volume uses vertical height: $V = \\frac{1}{3}\\pi(3^2)(4) = 12\\pi = 37.70$. Lateral area uses slant height $\\ell = \\sqrt{3^2 + 4^2} = 5$: $L = \\pi(3)(5) = 15\\pi = 47.12$."
            },
            {
              "label": "Frustum of a Pyramid or Right Circular Cone",
              "eq": "\\begin{aligned} V &= \\frac{h}{3}\\left(B_1 + B_2 + \\sqrt{B_1 B_2}\\right) \\\\ V_{\\text{cone}} &= \\frac{\\pi h}{3}(R^2 + r^2 + Rr) \\\\ L_{\\text{cone}} &= \\pi(R + r)\\ell \\end{aligned}",
              "vars": [
                [
                  "$B_1, B_2$",
                  "areas of the two parallel bases (bottom and top)"
                ],
                [
                  "$R, r$",
                  "bottom and top radii of a conical frustum"
                ],
                [
                  "$h, \\ell$",
                  "vertical height and slant height $\\ell = \\sqrt{h^2 + (R - r)^2}$"
                ]
              ],
              "steps": [
                "Find both parallel base areas $B_1$ and $B_2$ (or radii $R, r$ for a cone frustum).",
                "Compute the geometric mean $\\sqrt{B_1 B_2}$ (or $Rr$) and add it to $B_1 + B_2$.",
                "Multiply by $h/3$ for volume; for cone lateral area, compute $\\ell = \\sqrt{h^2 + (R - r)^2}$ first."
              ],
              "variations": [
                "**Regular pyramid frustum lateral area:** $L = \\frac{1}{2}(P_1 + P_2)\\ell$ where $P_1, P_2$ are base perimeters.",
                "**Limit check:** Set top base $r = 0$ $\\to$ collapses cleanly back to a full cone $\\frac{1}{3}\\pi R^2 h$!",
                "**Total surface area:** Add both circular caps: $\\text{TSA} = \\pi(R + r)\\ell + \\pi R^2 + \\pi r^2$."
              ],
              "example": "Conical frustum with $R = 6\\text{ cm}, r = 3\\text{ cm}, h = 4\\text{ cm}$: slant height $\\ell = \\sqrt{4^2 + (6-3)^2} = 5\\text{ cm}$, volume $V = \\frac{\\pi(4)}{3}(36 + 9 + 18) = 84\\pi = 263.89\\text{ cm}^3$, lateral area $L = \\pi(9)(5) = 141.37\\text{ cm}^2$.",
              "trap": "In $\\ell = \\sqrt{h^2 + (R - r)^2}$, subtract the radii $(R - r)$, NOT $(R + r)$!",
              "problem": "A conical frustum has $R = 6\\text{ cm}, r = 3\\text{ cm},$ and vertical height $h = 4\\text{ cm}$. Compute its volume and lateral surface area.",
              "answer": "Volume **$84\\pi \\approx 263.89\\text{ cm}^3$**; lateral area **$45\\pi \\approx 141.37\\text{ cm}^2$**.",
              "walkthrough": "Slant height $\\ell = \\sqrt{4^2 + (6 - 3)^2} = 5$. $V = \\frac{\\pi(4)}{3}(36 + 9 + 18) = 84\\pi$; $L = \\pi(6 + 3)(5) = 45\\pi$."
            },
            {
              "label": "Sphere, Spherical Zone & Spherical Segment",
              "eq": "\\begin{aligned} V &= \\frac{4}{3}\\pi R^3, \\quad S = 4\\pi R^2 \\\\ A_{\\text{zone}} &= 2\\pi R h, \\quad V_{\\text{seg}} = \\frac{\\pi h^2}{3}(3R - h) \\end{aligned}",
              "vars": [
                [
                  "$R$",
                  "radius of the sphere (watch out if **diameter** $D = 2R$ is given!)"
                ],
                [
                  "$h$",
                  "vertical height (thickness or water depth) of the spherical cap/zone"
                ],
                [
                  "$A_{\\text{zone}}, V_{\\text{seg}}$",
                  "curved band surface area (depends ONLY on $h$!) and volume of a one-base spherical cap"
                ]
              ],
              "steps": [
                "Halve the diameter immediately if $D$ is given so you only work with radius $R$.",
                "For a full sphere: $S = 4\\pi R^2$ (exact $4\\times$ its great circle $\\pi R^2$) and $V = \\frac{4}{3}\\pi R^3$.",
                "For water depth $h$ in a spherical tank, plug $R$ and $h$ into $V_{\\text{seg}} = \\frac{\\pi h^2}{3}(3R - h)$."
              ],
              "variations": [
                "**Two-base spherical segment** (radii $a, b$, height $h$): $V = \\frac{\\pi h}{6}(3a^2 + 3b^2 + h^2)$.",
                "**Spherical sector (ice-cream cone shape):** $V = \\frac{2}{3}\\pi R^2 h$.",
                "**Great-circle fact:** A sphere's surface area $4\\pi R^2$ equals exactly **4 times** the area of its equatorial great circle ($\\pi R^2$)."
              ],
              "example": "A spherical tank has diameter $4\\text{ m}$ ($R = 2\\text{ m}$). Full volume $= \\frac{4}{3}\\pi(2^3) = 33.51\\text{ m}^3$. Filled to depth $h = 1\\text{ m}$: wetted zone area $= 2\\pi(2)(1) = 12.57\\text{ m}^2$ and water volume $= \\frac{\\pi(1^2)}{3}(6 - 1) = 5.24\\text{ m}^3$.",
              "trap": "Curved zone area $2\\pi R h$ does NOT include the flat circular top/bottom disk—add $\\pi a^2$ only if asked for total surface area of a solid cap!",
              "problem": "A spherical tank of diameter $4\\text{ m}$ is filled to depth $h = 1\\text{ m}$. Find the wetted curved zone area and the water volume.",
              "answer": "Zone area **$12.57\\text{ m}^2$** ($4\\pi$); water volume **$5.24\\text{ m}^3$** ($5\\pi/3$).",
              "walkthrough": "Halve diameter first ($R = 2\\text{ m}$): $A_{\\text{zone}} = 2\\pi(2)(1) = 4\\pi = 12.57\\text{ m}^2$ and $V_{\\text{seg}} = \\frac{\\pi(1^2)}{3}(6 - 1) = \\frac{5\\pi}{3} = 5.24\\text{ m}^3$."
            },
            {
              "label": "Prismatoid Formula (Universal Volume Formula)",
              "eq": "V = \\frac{L}{6}\\left(A_1 + 4A_m + A_2\\right)",
              "vars": [
                [
                  "$L$",
                  "perpendicular distance (height) between the two parallel end faces"
                ],
                [
                  "$A_1, A_2$",
                  "cross-sectional areas of the bottom and top ends"
                ],
                [
                  "$A_m$",
                  "cross-sectional area sliced **exactly halfway** between the two ends"
                ]
              ],
              "steps": [
                "Compute both end areas $A_1$ and $A_2$ (a point vertex simply has $A_2 = 0$).",
                "Find the dimensions at the exact midpoint (average corresponding linear edges!) to compute midsection area $A_m$.",
                "Plug into $V = \\frac{L}{6}(A_1 + 4A_m + A_2)$—the exact 3D twin of Simpson's 1/3 Rule!"
              ],
              "variations": [
                "**Universal master formula:** Gives the EXACT volume of prisms, pyramids, cones, frustums, spheres, wedges, and ellipsoids!",
                "**Midsection warning:** $A_m$ is NOT $(A_1 + A_2)/2$—for a cone frustum, $r_m = (R + r)/2$ so $A_m = \\pi[(R+r)/2]^2$."
              ],
              "example": "An earthwork prismatoid has length $L = 6\\text{ m}$, end areas $A_1 = 10\\text{ m}^2$ and $A_2 = 26\\text{ m}^2$, and midsection area $A_m = 16\\text{ m}^2$: $V = \\frac{6}{6}(10 + 4(16) + 26) = 100\\text{ m}^3$.",
              "trap": "Never assume $A_m$ is the average of $A_1$ and $A_2$—average the **linear dimensions** (radii or sides) first, then compute $A_m$!",
              "problem": "An earthwork solid of length $L = 6\\text{ m}$ has end areas $A_1 = 10\\text{ m}^2, A_2 = 26\\text{ m}^2$ and midsection area $A_m = 16\\text{ m}^2$. Compute its exact volume.",
              "answer": "**$100\\text{ m}^3$**",
              "walkthrough": "Plug into $V = \\frac{L}{6}(A_1 + 4A_m + A_2) = \\frac{6}{6}(10 + 64 + 26) = 100\\text{ m}^3$."
            }
          ]
        }
      ]
    },
    {
      "id": "analytic-geom",
      "heading": "5. Analytic Geometry: Lines, Conic Sections & 3D Space",
      "lead": "Analytic geometry turns every shape into an equation on an $(x, y)$ or $(x, y, z)$ grid so you can solve distances, tangents, foci, and angles with pure algebra.",
      "blocks": [
        {
          "type": "concept",
          "title": "Points, Segment Division/Extension & Straight Lines",
          "body": "Watch the wording on segment division vs. extension: going fraction $k$ of the way from $P_1$ to $P_2$ uses $P = P_1 + k(P_2 - P_1)$, whereas **extending a segment $m$ times its own length** beyond $P_2$ puts you at $k = m + 1$!",
          "formulas": [
            {
              "label": "Distance, Midpoint & Segment Division/Extension",
              "eq": "\\begin{aligned} d &= \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\\\ (x, y) &= \\big(x_1 + k(x_2 - x_1),\\; y_1 + k(y_2 - y_1)\\big) \\end{aligned}",
              "vars": [
                [
                  "$P_1(x_1, y_1), P_2(x_2, y_2)$",
                  "starting point and ending point of the directed segment"
                ],
                [
                  "$k$",
                  "travel fraction from $P_1$ toward $P_2$: midpoint $k = 1/2$; ratio $r_1:r_2 \\implies k = \\frac{r_1}{r_1+r_2}$; extended $m\\times$ beyond $P_2 \\implies k = m + 1$"
                ]
              ],
              "steps": [
                "Compute the single step vector $(\\Delta x, \\Delta y) = (x_2 - x_1,\\; y_2 - y_1)$.",
                "For distance, take $\\sqrt{\\Delta x^2 + \\Delta y^2}$.",
                "For division or extension, multiply $(\\Delta x, \\Delta y)$ by $k$ and add to $P_1$."
              ],
              "variations": [
                "**Midpoint ($k = 1/2$):** Simply average coordinates: $\\left(\\frac{x_1+x_2}{2},\\; \\frac{y_1+y_2}{2}\\right)$.",
                "**Polygon area by coordinates (shoelace):** $A = \\frac{1}{2}\\left|\\sum (x_i y_{i+1} - y_i x_{i+1})\\right|$ walking vertices counterclockwise.",
                "**Extension check:** Extending $3\\times$ its own length beyond $P_2$ = $1$ original length $+ 3$ extra lengths $= 4$ total lengths ($k = 4$)!"
              ],
              "example": "Segment from $P_1(-1, 4)$ to $P_2(2, -2)$ has $(\\Delta x, \\Delta y) = (3, -6)$, so $d = \\sqrt{9 + 36} = 6.71$. Extended **three times its own length** beyond $P_2$ ($k = 4$): $(-1 + 4(3),\\; 4 + 4(-6)) = (11, -20)$.",
              "trap": "Extending a segment **$3\\times$ its own length** uses $k = 4$ from $P_1$ (or $P_2 + 3\\Delta$), NEVER $k = 3$ from $P_1$!",
              "problem": "The directed segment from $P_1(-1, 4)$ to $P_2(2, -2)$ is extended **three times its own length** beyond $P_2$. Find the terminal coordinates.",
              "answer": "**$(11, -20)$** ($k = 4$, NOT $k = 3$!)",
              "walkthrough": "Step vector $(\\Delta x, \\Delta y) = (3, -6)$. Traveling $1$ original length plus $3$ extra lengths sets $k = 4$: $(-1 + 12,\\; 4 - 24) = (11, -20)$."
            },
            {
              "label": "Line Slope, Angle Between Lines & Point-to-Line Distance",
              "eq": "\\begin{aligned} \\tan\\theta &= \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right| \\\\ d &= \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}} \\end{aligned}",
              "vars": [
                [
                  "$m_1, m_2$",
                  "slopes of the two lines ($m = (y_2 - y_1)/(x_2 - x_1) = -A/B$)"
                ],
                [
                  "$\\theta$",
                  "acute angle between the two intersecting lines"
                ],
                [
                  "$Ax + By + C = 0$",
                  "general equation of a straight line"
                ],
                [
                  "$d$",
                  "shortest (perpendicular) distance from point $(x_1, y_1)$ to the line"
                ]
              ],
              "steps": [
                "Convert any line to $y = mx + b$ for slope $m$, or $Ax + By + C = 0$ for distances.",
                "Parallel lines have $m_1 = m_2$; perpendicular lines have $m_1 m_2 = -1$ (negative reciprocals!).",
                "For distance to a line, plug $(x_1, y_1)$ into $|Ax + By + C|$ and divide by $\\sqrt{A^2 + B^2}$."
              ],
              "variations": [
                "**Distance between two parallel lines** $Ax+By+C_1=0$ and $Ax+By+C_2=0$: $d = \\frac{|C_2 - C_1|}{\\sqrt{A^2 + B^2}}$ (match $A$ and $B$ first!).",
                "**Intercept form:** $\\frac{x}{a} + \\frac{y}{b} = 1$ directly shows $x$-intercept $a$ and $y$-intercept $b$.",
                "**Line parallel/perpendicular to $Ax + By + C = 0$:** Parallel keeps $Ax + By = k$; perpendicular swaps and flips one sign to $Bx - Ay = k$."
              ],
              "example": "Acute angle between lines of slope $m_1 = 1$ and $m_2 = 3$: $\\tan\\theta = \\left|\\frac{3 - 1}{1 + 3}\\right| = 0.5 \\implies \\theta = 26.57^\\circ$. Distance from $(2, 1)$ to $3x + 4y - 20 = 0$: $d = \\frac{|6 + 4 - 20|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2.0$.",
              "trap": "Before using $\\frac{|C_2 - C_1|}{\\sqrt{A^2+B^2}}$ for parallel lines, make sure BOTH lines have the exact same $A$ and $B$ (e.g., rewrite $6x - 4y + 2 = 0$ as $3x - 2y + 1 = 0$)!",
              "problem": "Find the acute angle between lines of slope $m_1 = 1$ and $m_2 = 3$, and the perpendicular distance from $(2, 1)$ to $3x + 4y - 20 = 0$.",
              "answer": "**$26.57^\\circ$** and **$d = 2.0$**",
              "walkthrough": "$\\tan\\theta = |\\frac{3 - 1}{1 + 3}| = 0.5 \\implies \\theta = 26.57^\\circ$. Distance $d = \\frac{|3(2) + 4(1) - 20|}{\\sqrt{9 + 16}} = \\frac{10}{5} = 2.0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Conic Sections: Circle, Parabola, Ellipse, Hyperbola & 3D Geometry",
          "body": "Every conic section is defined by a single unified ratio called **eccentricity ($e$)**—the distance from any curve point to the **focus** divided by its distance to the fixed **directrix** line.",
          "formulas": [
            {
              "label": "Circle & Parabola Standard Equations",
              "eq": "\\begin{aligned} (x - h)^2 + (y - k)^2 &= r^2 \\\\ (y - k)^2 &= 4p(x - h), \\quad \\text{LR} = |4p| \\end{aligned}",
              "vars": [
                [
                  "$(h, k)$",
                  "center of the circle, or vertex of the parabola"
                ],
                [
                  "$r$",
                  "radius of the circle (if tangent to $y$-axis, $r = |h|$; tangent to $x$-axis, $r = |k|$!)"
                ],
                [
                  "$p$",
                  "signed distance from vertex to focus (and opposite to directrix)"
                ],
                [
                  "$\\text{LR}$",
                  "latus rectum: chord through focus parallel to directrix (width $= |4p|$)"
                ]
              ],
              "steps": [
                "Complete the square on $x$ and $y$ to pull out center/vertex $(h, k)$ directly.",
                "For a parabola, check which variable is **unsquared**—that axis is the opening direction ($+4p$ opens right/up; $-4p$ opens left/down).",
                "Step distance $p$ inside the curve for the focus, and distance $p$ behind the vertex for the directrix."
              ],
              "variations": [
                "**Vertical parabola:** $(x - h)^2 = 4p(y - k)$ opens upward ($p > 0$) or downward ($p < 0$).",
                "**General circle:** $x^2 + y^2 + Dx + Ey + F = 0$ has center $(-D/2, -E/2)$ and $r = \\sqrt{(D/2)^2 + (E/2)^2 - F}$.",
                "**Vertex halfway check:** The vertex of ANY parabola sits exactly **midway** between its focus and directrix!"
              ],
              "example": "A circle centered at $(-2, 5)$ tangent to the $y$-axis has $r = |-2| = 2$: $(x + 2)^2 + (y - 5)^2 = 4 \\implies x^2 + y^2 + 4x - 10y + 25 = 0$. Parabola $y^2 = 12x$ has $4p = 12 \\implies p = 3$, focus $(3, 0)$, directrix $x = -3$, and $\\text{LR} = 12$.",
              "trap": "Tangent to the **$y$-axis** means horizontal distance to $x = 0$, so $r = |h|$ (the $x$-coordinate of the center)—NOT $|k|$!",
              "problem": "Write the general equation of a circle centered at $(-2, 5)$ tangent to the **$y$-axis**, and find the focus and latus rectum of $y^2 = 12x$.",
              "answer": "Circle: **$x^2 + y^2 + 4x - 10y + 25 = 0$** ($r = 2$); Parabola: focus **$(3, 0)$**, **$\\text{LR} = 12$**.",
              "walkthrough": "Distance from $(-2, 5)$ to the $y$-axis ($x = 0$) is $r = |-2| = 2$, giving $(x+2)^2 + (y-5)^2 = 4$. In $y^2 = 12x$, $4p = 12 \\implies p = 3$."
            },
            {
              "label": "Ellipse & Hyperbola: Axes, Foci & Latus Rectum",
              "eq": "\\begin{aligned} \\text{Ellipse:} &\\quad \\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1 \\\\ \\text{Hyperbola:} &\\quad \\frac{(x-h)^2}{a^2} - \\frac{(y-k)^2}{b^2} = 1 \\\\ c^2 &= a^2 \\mp b^2, \\quad \\text{LR} = \\frac{2b^2}{a} \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "semi-major axis (ellipse: ALWAYS the larger denominator) or semi-transverse axis (hyperbola: ALWAYS under the `+` term!)"
                ],
                [
                  "$b$",
                  "semi-minor axis (ellipse) or semi-conjugate axis (hyperbola: length $2b$ perpendicular to transverse axis)"
                ],
                [
                  "$c$",
                  "distance from center $(h, k)$ to each focus (and $\\text{LR} = 2b^2/a$ for BOTH!)"
                ]
              ],
              "steps": [
                "Divide by the right-hand constant so the equation equals `1`.",
                "In an **ellipse**, the bigger denominator is $a^2$ and $c^2 = a^2 - b^2$ ($c < a$).",
                "In a **hyperbola**, the **positive** term's denominator is ALWAYS $a^2$ (even if $a < b$!) and $c^2 = a^2 + b^2$ ($c > a$)."
              ],
              "variations": [
                "**Latus rectum (both ellipse & hyperbola):** $\\text{LR} = \\frac{2b^2}{a}$.",
                "**Hyperbola asymptotes:** Replace `1` with `0` and solve: $y - k = \\pm\\frac{b}{a}(x - h)$ (for horizontal) or $\\pm\\frac{a}{b}(x - h)$ (for vertical).",
                "**Locus definitions:** Ellipse = **sum** of distances to foci is constant ($2a$); Hyperbola = **difference** of distances to foci is constant ($2a$)."
              ],
              "example": "Ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ has $a=5, b=3, c = \\sqrt{25-9} = 4$, foci $(\\pm 4, 0)$, and $\\text{LR} = 2(9)/5 = 3.6$. Hyperbola $9y^2 - 4x^2 = 36 \\implies \\frac{y^2}{4} - \\frac{x^2}{9} = 1$ has $a=2, b=3$ (vertical!), so $c = \\sqrt{4+9} = \\sqrt{13}$ and foci $(0, \\pm\\sqrt{13})$.",
              "trap": "In a hyperbola like $\\frac{y^2}{4} - \\frac{x^2}{9} = 1$, $a^2 = 4$ (under the POSITIVE term), NOT $9$! The positive term ALWAYS decides the focus axis.",
              "problem": "Find the foci of the hyperbola $9y^2 - 4x^2 = 36$, and explain why $a = 2$ (not $3$) here.",
              "answer": "Foci **$(0, \\pm\\sqrt{13})$**; in a hyperbola, **$a^2$ always sits under the POSITIVE term** ($y^2/4$), even when $a < b$.",
              "walkthrough": "Divide by $36$: $\\frac{y^2}{4} - \\frac{x^2}{9} = 1$ (vertical transverse axis), so $a^2 = 4, b^2 = 9, c = \\sqrt{4 + 9} = \\sqrt{13}$."
            },
            {
              "label": "General Conic Discriminant, Eccentricity & Directrix",
              "eq": "\\begin{aligned} \\Delta &= B^2 - 4AC \\quad (\\text{for } Ax^2 + Bxy + Cy^2 + \\dots = 0) \\\\ e &= \\frac{c}{a}, \\quad d_{\\text{directrix}} = \\frac{a}{e} \\end{aligned}",
              "vars": [
                [
                  "$B^2 - 4AC$",
                  "conic discriminant: `< 0` ellipse/circle, `= 0` parabola, `> 0` hyperbola"
                ],
                [
                  "$e$",
                  "eccentricity: `0` circle, `0 < e < 1` ellipse, `1` parabola, `e > 1` hyperbola"
                ],
                [
                  "$d_{\\text{directrix}}$",
                  "distance from center to each directrix ($a/e$, or $a^2/c$)"
                ]
              ],
              "steps": [
                "Read $A$ (coeff. of $x^2$), $B$ (coeff. of $xy$), and $C$ (coeff. of $y^2$) to compute $B^2 - 4AC$.",
                "Compute eccentricity $e = c/a$ (for an ellipse $e < 1$; for a hyperbola $e > 1$).",
                "Find directrix distance from center as $a/e$—and distance from focus to directrix as $|a/e - c| = |a/e - ae|$."
              ],
              "variations": [
                "**Focus-to-directrix shortcut (ellipse):** Distance between focus and nearer directrix $= \\frac{a}{e} - ae = a\\frac{1 - e^2}{e}$.",
                "**Rotation angle to kill $Bxy$:** $\\cot(2\\theta) = \\frac{A - C}{B}$ (or $\\tan 2\\theta = \\frac{B}{A - C}$).",
                "**Equilateral (rectangular) hyperbola:** $a = b \\implies e = \\sqrt{2}$ and perpendicular asymptotes!"
              ],
              "example": "For the ellipse with $a = 5, c = 4$: eccentricity $e = 4/5 = 0.8$ (strictly between $0$ and $1$), and its directrices sit at $x = \\pm a/e = \\pm 5/0.8 = \\pm 6.25$.",
              "trap": "Watch the sign of $B^2 - 4AC$ vs. quadratic roots: here **$B^2 - 4AC > 0$ is a HYPERBOLA**, `$= 0$` is a parabola, and `$< 0$` is an ellipse (circle if $A = C$ and $B = 0$).",
              "problem": "For the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, find eccentricity $e$ and directrix equations $x = \\pm a/e$.",
              "answer": "**$e = 0.8$**, directrices **$x = \\pm 6.25$**",
              "walkthrough": "Here $a = 5, b = 3 \\implies c = 4$, so $e = c/a = 4/5 = 0.8$ and $a/e = 5/0.8 = 6.25$."
            },
            {
              "label": "3D Distance & Direction Cosines Identity",
              "eq": "\\begin{aligned} d &= \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2} \\\\ \\cos^2\\alpha &+ \\cos^2\\beta + \\cos^2\\gamma = 1 \\end{aligned}",
              "vars": [
                [
                  "$\\alpha, \\beta, \\gamma$",
                  "direction angles a 3D line makes with the positive $x, y, z$ axes"
                ],
                [
                  "$\\cos\\alpha, \\cos\\beta, \\cos\\gamma$",
                  "direction cosines: $\\Delta x / d,\\; \\Delta y / d,\\; \\Delta z / d$"
                ],
                [
                  "$d$",
                  "straight-line 3D distance between $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$"
                ]
              ],
              "steps": [
                "Find the 3D step vector $(\\Delta x, \\Delta y, \\Delta z)$ and its length $d = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$.",
                "Divide each component by $d$ to obtain the three direction cosines.",
                "If two angles are given, solve for the third using $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$."
              ],
              "variations": [
                "**Plane equation:** $Ax + By + Cz + D = 0$ has normal vector $\\mathbf{n} = \\langle A, B, C \\rangle$, and point-to-plane distance is $\\frac{|Ax_1+By_1+Cz_1+D|}{\\sqrt{A^2+B^2+C^2}}$.",
                "**Sum of squared sines:** Since $\\sin^2 = 1 - \\cos^2$, $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$!",
                "**Sphere in 3D:** $(x-h)^2 + (y-k)^2 + (z-l)^2 = R^2$."
              ],
              "example": "Distance from $(1, 2, 3)$ to $(4, 6, 3)$ is $\\sqrt{3^2 + 4^2 + 0^2} = 5$. If a 3D line makes $\\alpha = 60^\\circ$ and $\\beta = 45^\\circ$, then $\\cos^2\\gamma = 1 - (1/2)^2 - (\\sqrt{2}/2)^2 = 1/4 \\implies \\cos\\gamma = 1/2 \\implies \\gamma = 60^\\circ$ (acute).",
              "trap": "The sum of the **squares** of the direction cosines equals **`1`**—NOT `0`, NOT `2`, and NOT the plain sum $\\cos\\alpha + \\cos\\beta + \\cos\\gamma$!",
              "problem": "A 3D line makes angles $\\alpha = 60^\\circ$ and $\\beta = 45^\\circ$ with the positive $x$- and $y$-axes. Find its acute angle $\\gamma$ with the $z$-axis.",
              "answer": "**$\\gamma = 60^\\circ$**",
              "walkthrough": "Use $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$: $\\cos^2\\gamma = 1 - (1/2)^2 - (\\sqrt{2}/2)^2 = 1/4 \\implies \\cos\\gamma = 1/2 \\implies \\gamma = 60^\\circ$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Conic Section Quick-Identification Chart",
          "headers": [
            "Conic",
            "Discriminant ($B^2 - 4AC$)",
            "Eccentricity ($e$)",
            "Key Signature"
          ],
          "rows": [
            [
              "**Circle**",
              "$< 0$ (with $A = C, B = 0$)",
              "$e = 0$",
              "Equal $x^2$ and $y^2$ coefficients, same sign."
            ],
            [
              "**Ellipse**",
              "$< 0$",
              "$0 < e < 1$",
              "$x^2$ and $y^2$ have **same sign**, unequal coefficients; $c^2 = a^2 - b^2$."
            ],
            [
              "**Parabola**",
              "$= 0$",
              "$e = 1$",
              "Only ONE squared term (when $B = 0$); vertex midway between focus & directrix."
            ],
            [
              "**Hyperbola**",
              "$> 0$",
              "$e > 1$",
              "$x^2$ and $y^2$ have **opposite signs** (when $B = 0$); $c^2 = a^2 + b^2$."
            ]
          ],
          "problem": "Classify $3x^2 - 2xy + 3y^2 - 8 = 0$ versus $x^2 + 4xy + 4y^2 - 5x = 0$ using the discriminant $B^2 - 4AC$.",
          "answer": "First: **Ellipse** ($B^2 - 4AC = 4 - 36 = -32 < 0$); Second: **Parabola** ($B^2 - 4AC = 16 - 16 = 0$).",
          "walkthrough": "Even when an $xy$ rotation term ($B \\ne 0$) is present, the sign of $B^2 - 4AC$ stays invariant: $<0$ ellipse, $=0$ parabola, $>0$ hyperbola."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Deep-Cut Terms, Quirky Facts & Weekly Exam Traps",
      "lead": "These 12 conceptual rules show up directly on Excel Weekly Exam 1 and PRC REE Board Exams—knowing them cold prevents instant point giveaways.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "12 High-Yield Math 01–05 Concepts & Board-Exam Traps",
          "items": [
            {
              "term": "Mollweide's Equations (6-Part Triangle Check)",
              "tag": "Weekly Exam 1",
              "meaning": "**Mollweide's equations**—$\\frac{a-b}{c}=\\frac{\\sin\\frac{A-B}{2}}{\\cos\\frac{C}{2}}$ and $\\frac{a+b}{c}=\\frac{\\cos\\frac{A-B}{2}}{\\sin\\frac{C}{2}}$—tie **all six parts** ($a, b, c, A, B, C$) of a plane triangle together in one formula.",
              "application": "Surveying and geodesy computations use Mollweide's equations as a final single-pass audit after solving an oblique triangle: if any one side or angle has a rounding or sign slip, the left and right sides immediately disagree.",
              "twist": "When a board question asks which equations check the **complete solution of a triangle by involving all six parts simultaneously**, pick **Mollweide's equations**—NOT Heron's formula (sides only), Euler's equations, or Napier's analogies (spherical)!",
              "problem": "Which trigonometric check equations involve **all six parts** ($a, b, c, A, B, C$) of a plane triangle at once?",
              "answer": "**Mollweide's equations** (unlike Law of Sines/Cosines which use only 4 parts, or Heron's which uses only 3 sides)."
            },
            {
              "term": "Fundamental Theorem of Algebra vs. Arithmetic",
              "tag": "Theorem Trap",
              "meaning": "The **Fundamental Theorem of Algebra** guarantees that every non-constant polynomial with real or complex coefficients has **at least one root in the complex plane** (and exactly $n$ roots counting multiplicity). By contrast, the **Fundamental Theorem of Arithmetic** states that every integer $> 1$ factors uniquely into prime numbers.",
              "application": "In control systems and circuit stability analysis, the Fundamental Theorem of Algebra guarantees that an $n$-th order characteristic polynomial always has exactly $n$ poles in the complex $s$-plane.",
              "twist": "Excel Weekly Exam 1 tests the exact quote: 'any polynomial with real or complex coefficients has a root in the complex plane'—always pick **Fundamental Theorem of Algebra**, NOT Arithmetic or Number Theory!",
              "problem": "Which theorem guarantees every non-constant polynomial with real or complex coefficients has at least one complex root?",
              "answer": "**Fundamental Theorem of Algebra** (Fundamental Theorem of Arithmetic is unique prime factorization of integers $> 1$)."
            },
            {
              "term": "Reciprocal Roots Shortcut (Swap A and C)",
              "tag": "Quadratic Speedhack",
              "meaning": "If $r_1$ and $r_2$ are the roots of $Ax^2 + Bx + C = 0$ (with $C \\ne 0$), replacing $x$ by $1/x$ and multiplying by $x^2$ immediately yields **$Cx^2 + Bx + A = 0$**, whose roots are exact reciprocals $1/r_1$ and $1/r_2$.",
              "application": "Lets you invert admittance/impedance quadratic roots in 3 seconds without ever computing messy radicals from the quadratic formula.",
              "twist": "Watch the leading sign! For $2x^2 - 3x - 5 = 0$, swapping gives $-5x^2 - 3x + 2 = 0$; multiplying by $-1$ flips ALL signs to **$5x^2 + 3x - 2 = 0$** (the middle term flips from $-3x$ to $+3x$!).",
              "problem": "How do you write the quadratic equation with reciprocal roots $1/r_1, 1/r_2$ from $Ax^2 + Bx + C = 0$ ($C \\ne 0$) in 3 seconds?",
              "answer": "Swap $A$ and $C$ to get **$Cx^2 + Bx + A = 0$** (if multiplying through by $-1$, remember to flip the sign of $B$ too!)."
            },
            {
              "term": "Binomial Expansion: Sum of Exponents (n) vs. Number of Terms (n + 1)",
              "tag": "Off-by-One Trap",
              "meaning": "In the expansion of $(x + y)^n$ for positive integer $n$, there are **$n + 1$ total terms**, while in **any single term** $C(n,k) x^{n-k} y^k$, the exponents of $x$ and $y$ always add up to **exact $n$**.",
              "application": "Quickly verifies algebra when expanding power-series approximations or binomial probability terms $(p + q)^n = 1$.",
              "twist": "Students routinely confuse the two counts on timed tests: **number of terms $= n + 1$**, **sum of exponents in each single term $= n$**!",
              "problem": "In $(x + y)^n$ (positive integer $n$), how many total terms appear, and what is the sum of the exponents in any **single** term?",
              "answer": "**$n + 1$ total terms**; sum of exponents inside any single term is exactly **$n$**."
            },
            {
              "term": "Half-Angle Sign Rule, Even/Odd Parity & Dimensionless Trig",
              "tag": "Trig Concept Trio",
              "meaning": "Three rapid-fire trig facts: (1) all six trig functions are **dimensionless pure ratios** (no units); (2) only **cosine and secant** are **even** functions ($f(-x) = f(x)$), while sine, tangent, cosecant, and cotangent are **odd** ($f(-x) = -f(x)$); (3) the $\\pm$ sign in $\\sin(x/2)$ or $\\cos(x/2)$ depends strictly on the quadrant of **$x/2$**.",
              "application": "In AC Fourier analysis, even cosine waves correspond to symmetric waveforms ($f(-t)=f(t)$), while odd sine waves represent antisymmetric waveforms ($f(-t)=-f(t)$).",
              "twist": "Never check the quadrant of $x$ for half-angle signs—if $x = 240^\\circ$ (QIII, negative sine), then $x/2 = 120^\\circ$ (QII, **positive** sine)!",
              "problem": "Which two trig functions are **even**, what units do trig functions carry, and what decides the $\\pm$ sign of $\\sin(x/2)$?",
              "answer": "Only **cosine and secant** are even; all six are **dimensionless** pure ratios; the sign of $\\sin(x/2)$ depends on the quadrant of **$x/2$** (not $x$)."
            },
            {
              "term": "Triangle Centers & Circumscribed Equilateral Triangle",
              "tag": "Geometry Trap",
              "meaning": "Perpendicular bisectors meet at the **circumcenter**, angle bisectors at the **incenter**, medians at the **centroid**, and altitudes at the **orthocenter**. In an equilateral triangle, all four coincide at one point with $R = 2r$ and side $s = 2\\sqrt{3}\\,r$.",
              "application": "Finding the smallest triangular truss or conduit bracket that fits around a circular cable bundle of radius $r$ uses $s = 2\\sqrt{3}\\,r \\approx 3.464r$.",
              "twist": "Read carefully whether the triangle is **circumscribed ABOUT** a circle (circle is INSIDE, radius is inradius $r$, so $s = 2\\sqrt{3}\\,r$) vs. **inscribed IN** a circle (circle is OUTSIDE, radius is circumradius $R$, so $s = \\sqrt{3}\\,R$)!",
              "problem": "How does the side length $s$ of an equilateral triangle **circumscribed about** a circle of radius $r$ differ from one **inscribed in** a circle of radius $R$?",
              "answer": "Circumscribed about circle (inradius $r$): **$s = 2\\sqrt{3}\\,r$**; inscribed in circle (circumradius $R$): **$s = \\sqrt{3}\\,R$** (and $R = 2r$)."
            },
            {
              "term": "Similar Figures Scaling Law (k, k², k³)",
              "tag": "Scaling Shortcut",
              "meaning": "Whenever ANY 2D or 3D shape is scaled uniformly without changing its angles, every length (side, height, perimeter, radius) scales by **$k$**, every area scales by **$k^2$**, and every volume scales by **$k^3$**.",
              "application": "If a triangle's area is cut exactly in **half** ($A_2/A_1 = 1/2$), every linear dimension—including its height—scales by $k = \\sqrt{1/2} = 1/\\sqrt{2} \\approx 0.7071$, NOT by $1/2$!",
              "twist": "Forgetting the square root (or cube root for volume) is a top board trap: halving area multiplies height by $0.7071$, and increasing a cube's edge by $+1\\%$ raises its volume by $1.01^3 - 1 = +3.03\\%$, NOT $+1\\%$!",
              "problem": "If a cube's edge grows by $+1\\%$, by what percent does its volume increase—and if a triangle's area is cut in half similarly, by what factor does its height scale?",
              "answer": "Cube volume rises **$+3.03\\%$** ($1.01^3 - 1$); triangle height scales by **$1/\\sqrt{2} \\approx 0.7071$** (not $0.5$!)."
            },
            {
              "term": "Spherical Excess & Great Circles",
              "tag": "Spherical Trig",
              "meaning": "A **great circle** is the largest possible circle on a sphere (its plane cuts right through the sphere's center—like the Equator or any meridian). A spherical triangle bounded by three great-circle arcs always has an angle sum **greater than $180^\\circ$** (and less than $540^\\circ$); the overshoot $E = A + B + C - 180^\\circ$ is the **spherical excess**.",
              "application": "Used in long-distance geodesic surveying, satellite ground-track geometry, and great-circle aviation routes (the shortest path between two points on Earth).",
              "twist": "A sphere's surface area ($4\\pi R^2$) is exactly **$4$ times** the area of its great circle ($\\pi R^2$)—and small circles (like latitude parallels other than the Equator) are NOT valid sides of a spherical triangle!",
              "problem": "What is the valid range of angle sum $A + B + C$ for a spherical triangle, and what ratio links a sphere's surface area to its great circle?",
              "answer": "**$180^\\circ < A + B + C < 540^\\circ$** (overshoot above $180^\\circ$ is spherical excess $E$); sphere surface area $4\\pi R^2$ is **$4\\times$** its great circle ($\\pi R^2$)."
            },
            {
              "term": "Directrix vs. Asymptote & Transverse vs. Conjugate Axis",
              "tag": "Conic Vocabulary",
              "meaning": "The **directrix** is the fixed straight reference line paired with the **focus** to define a conic's eccentricity ($e = \\text{PF}/\\text{PD}$). In a hyperbola, the **transverse axis** (length $2a$) joins the two vertices and lies along the foci, while the **conjugate axis** (length $2b$) passes through the center **perpendicular** to the transverse axis. **Asymptotes** are diagonal guide lines the hyperbola approaches at infinity.",
              "application": "Parabolic dish antennas reflect incoming rays parallel to the axis straight to the focus; hyperbolic cooling towers and LORAN radio navigation rely on constant path-length difference ($2a$) between foci.",
              "twist": "Weekly Exam 1 asks two classic definition pairs: fixed locus reference line $\\to$ **Directrix** (NOT asymptote!); segment of length $2b$ perpendicular to the transverse axis $\\to$ **Conjugate axis** (NOT minor axis—'minor' belongs to ellipses!).",
              "problem": "In a hyperbola, distinguish the **transverse axis** from the **conjugate axis**, and the **directrix** from an **asymptote**.",
              "answer": "**Transverse** ($2a$) joins the vertices along the foci; **conjugate** ($2b$) is perpendicular through the center. **Directrix** defines eccentricity ($e = \\text{PF}/\\text{PD}$); **asymptotes** are diagonal boundary lines."
            },
            {
              "term": "Segment Extension Trap ('Extended k Times Its Own Length')",
              "tag": "Apr 2025 & WE1",
              "meaning": "When a directed segment from $P_1$ to $P_2$ is **extended $m$ times its own length** beyond $P_2$, you travel $1$ original length from $P_1$ to $P_2$, PLUS $m$ additional lengths beyond $P_2$, putting the terminal point at **$P = P_1 + (m + 1)(P_2 - P_1)$**.",
              "application": "Appeared verbatim on both Excel Weekly Exam 1 (Q40) and the April 2025 REE Math Board Exam (Q18): extending $(-1, 4) \\to (2, -2)$ three times its own length gives $k = 4 \\implies (11, -20)$.",
              "twist": "Using $k = 3$ instead of $k = 4$ lands on $(8, -14)$—always check whether the wording says 'extended **to** 3 times its length' ($k = 3$) vs. 'extended **by** 3 times its own length' ($k = 4$)!",
              "problem": "Why does extending segment $P_1 P_2$ **by $3$ times its own length** beyond $P_2$ use factor $k = 4$ instead of $k = 3$ from $P_1$?",
              "answer": "Because total travel from $P_1$ equals **$1$ original length plus $3$ extra lengths $= 4$ lengths**: $P = P_1 + 4(P_2 - P_1)$."
            },
            {
              "term": "Circle Tangent to Coordinate Axes",
              "tag": "Analytic Trap",
              "meaning": "A circle with center $(h, k)$ that just touches (is tangent to) the **$y$-axis** ($x = 0$) has horizontal radius **$r = |h|$**. If it is tangent to the **$x$-axis** ($y = 0$), its vertical radius is **$r = |k|$**. If tangent to both axes, $|h| = |k| = r$.",
              "application": "Instantly writes circle equations from clearances to vertical walls ($x = 0$) or horizontal floors ($y = 0$) in CAD and mechanical layout.",
              "twist": "Students often grab the wrong coordinate! Sketch the center $(h, k)$: distance to the vertical $y$-axis is horizontal ($|h|$), so $(-2, 5)$ tangent to the $y$-axis has $r = 2$, NOT $r = 5$.",
              "problem": "A circle centered at $(-2, 5)$ is tangent to the **$y$-axis**. Is its radius $2$ or $5$?",
              "answer": "**$r = 2$** ($r = |h|$ because horizontal distance to the vertical $y$-axis $x = 0$ equals $|x_{\\text{center}}|$)."
            },
            {
              "term": "3D Direction Cosines Sum of Squares (= 1)",
              "tag": "3D Analytic",
              "meaning": "For ANY straight line or nonzero vector in 3D space making angles $\\alpha, \\beta, \\gamma$ with the positive $x, y, z$ axes, the squares of its direction cosines ALWAYS add up to exact **$1$**: $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.",
              "application": "Essential in 3D statics force decomposition ($F_x = F\\cos\\alpha$, $F_y = F\\cos\\beta$, $F_z = F\\cos\\gamma$) and 3D antenna beam steering.",
              "twist": "Because $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ (it is simply the 3D Pythagorean theorem divided by $d^2$!), a 3D line can NEVER make angles of $30^\\circ$ and $30^\\circ$ with two axes ($\\cos^2 30^\\circ + \\cos^2 30^\\circ = 1.5 > 1$ is impossible!).",
              "problem": "Can a straight line in 3D space make $30^\\circ$ angles with both the $x$- and $y$-axes? Explain why or why not.",
              "answer": "**No**—$\\cos^2 30^\\circ + \\cos^2 30^\\circ = 0.75 + 0.75 = 1.5 > 1$, violating $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$."
            },
            {
              "term": "Sinusoidal Phase Shift ($C/B$ Rule) & Tangent Period ($\\pi/B$)",
              "tag": "Trigonometry",
              "meaning": "In $y = A\\sin(Bx - C) + D$, factor out $B$ to write $A\\sin\\!\\left(B\\left(x - \\frac{C}{B}\\right)\\right) + D$: amplitude is $|A|$ (always $\\ge 0$), period is $2\\pi/|B|$ (for $\\sin, \\cos$), and **phase shift** is **$C/B$** (right if $Bx - C$, left if $Bx + C$). For $\\tan(Bx - C)$, the base period is $\\pi$, so period is **$\\pi/|B|$**.",
              "application": "Converts AC waveform phase angles $\\phi$ into physical time shifts $\\Delta t = \\phi/\\omega$ (e.g., $\\pi/6$ lag at $60\\text{ Hz}$ is $\\frac{\\pi/6}{120\\pi} = 1.39\\text{ ms}$).",
              "twist": "Two classic traps: (1) reading $C$ instead of $C/B$ as the phase shift; (2) using $2\\pi/B$ instead of $\\pi/B$ for $\\tan(Bx)$.",
              "problem": "State the amplitude, period, and phase shift of $y = -4\\sin(2x - \\pi/3) + 1$, and the period of $y = 5\\tan(3x)$.",
              "answer": "Amplitude **$4$** (never $-4$), period **$\\pi$**, phase shift **$\\pi/6$ right**; $\\tan(3x)$ has period **$\\pi/3$**."
            },
            {
              "term": "Inverse Trig Principal Value Ranges ($\\arcsin, \\arccos, \\arctan$)",
              "tag": "Trigonometry",
              "meaning": "To make trig functions invertible, their outputs are restricted to principal ranges: $\\arcsin x \\in [-\\pi/2, \\pi/2]$, $\\arctan x \\in (-\\pi/2, \\pi/2)$, and **$\\arccos x \\in [0, \\pi]$**.",
              "application": "Determines the correct quadrant when solving oblique triangles or AC phase-angle expressions.",
              "twist": "Never blindly cancel $\\arccos(\\cos x) = x$! Since $4\\pi/3$ is outside $[0, \\pi]$, $\\arccos(\\cos(4\\pi/3)) = 2\\pi/3$, and $\\arcsin(\\sin(5\\pi/6)) = \\pi/6$.",
              "problem": "Evaluate $\\arccos\\!\\left(\\cos\\left(\\dfrac{4\\pi}{3}\\right)\\right)$ and $\\arcsin\\!\\left(\\sin\\left(\\dfrac{5\\pi}{6}\\right)\\right)$.",
              "answer": "**$\\dfrac{2\\pi}{3}$** (in $[0, \\pi]$) and **$\\dfrac{\\pi}{6}$** (in $[-\\pi/2, \\pi/2]$)."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
