window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-01-05",
  "subject": "Mathematics",
  "code": "Math 01–05",
  "title": "Algebra, Trigonometry & Geometry",
  "subtitle": "Algebra, progressions, word problems, plane and spherical trigonometry, mensuration, and 2D/3D analytic geometry—with clear method selection and board-exam checks.",
  "examTag": "Mathematics Reference",
  "readMinutes": 27,
  "practiceHash": "#/Mathematics/Algebra%2C%20Trigonometry%20%26%20Geometry",
  "intro": "Algebra, Trigonometry, Geometry, and Analytic Geometry make up 20% of Registered Electrical Engineer (REE) Mathematics and provide the foundation for every Calculus and Differential Equations topic. Each page opens with a focused check problem and walks step by step through the exact method, domain rules, and common exam traps.",
  "sections": [
    {
      "id": "alg-core",
      "heading": "1. Algebra Core: Exponents, Logarithms, Quadratics & Binomials",
      "lead": "Clean algebraic manipulation turns messy multi-step equations into quick, dependable solutions.",
      "blocks": [
        {
          "type": "concept",
          "title": "Exponents, Radicals & Logarithm Laws",
          "body": "An **exponent** counts repeated multiplication, while a **logarithm** asks the reverse question: what power must you raise the base to in order to produce this number? Because a logarithm simply undoes an exponent, every logarithm law is an exponent law written in reverse.",
          "formulas": [
            {
              "label": "Laws of Exponents & Fractional Radicals",
              "eq": "\\begin{aligned} a^m \\cdot a^n &= a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n} \\\\ (a^m)^n &= a^{mn}, \\quad a^{m/n} = (\\sqrt[n]{a})^m \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "base number (must be nonzero whenever the exponent is zero or negative)"
                ],
                [
                  "$m, n$",
                  "exponents, which may be positive integers, negative integers, or fractions"
                ],
                [
                  "$a^{m/n}$",
                  "fractional exponent where the denominator $n$ is the root index and the numerator $m$ is the power"
                ]
              ],
              "steps": [
                "Rewrite every factor using the **same base** whenever you can—for example, replace $8$ with $2^3$ and replace $27$ with $3^3$.",
                "Combine matching bases by adding exponents for multiplication, subtracting exponents for division, and multiplying exponents when raising a power to another power.",
                "For a fractional exponent $a^{m/n}$, take the $n$-th root first so the numbers stay small, then raise the result to the power $m$. Rewrite any negative exponent as a reciprocal ($a^{-n} = 1/a^n$), and remember that $a^0 = 1$ for any nonzero $a$."
              ],
              "variations": [
                "**Negative exponent rule:** A negative power flips the base to its reciprocal, so $a^{-n} = 1/a^n$ and $(a/b)^{-n} = (b/a)^n$.",
                "**Solving exponential equations:** Once both sides share the exact same positive base $a \\ne 1$, the exponents must be equal: if $a^u = a^v$, then $u = v$.",
                "**Zero exponent rule:** Any nonzero number raised to the zero power equals $1$ ($a^0 = 1$), whereas $0^0$ is an indeterminate form."
              ],
              "example": "To simplify $\\frac{2^3 \\cdot 2^2}{2^4}$, keep the common base $2$, add the numerator exponents ($3 + 2 = 5$), and subtract the denominator exponent ($5 - 4 = 1$), giving $2^1 = 2$. To evaluate $27^{2/3}$, take the cube root first ($\\sqrt[3]{27} = 3$), then square that result ($3^2 = 9$).",
              "trap": "Never distribute an exponent across a sum or difference: $(a + b)^2$ expands to $a^2 + 2ab + b^2$, NOT $a^2 + b^2$.",
              "problem": "Simplify $\\frac{2^3 \\cdot 2^2}{2^4}$ and evaluate $27^{2/3}$.",
              "answer": "**$2$** and **$9$**",
              "walkthrough": "Start with $\\frac{2^3 \\cdot 2^2}{2^4}$. Every factor already shares the same base $2$, so we can combine the exponents directly instead of expanding each power. Multiplying in the numerator adds the exponents ($3 + 2 = 5$), giving $2^5 / 2^4$. Dividing by $2^4$ subtracts the denominator exponent: $2^{5 - 4} = 2^1 = 2$.\nNow evaluate $27^{2/3}$, which is a fractional exponent where the denominator $3$ indicates a cube root and the numerator $2$ indicates squaring. Taking the root before squaring keeps the arithmetic small: $\\sqrt[3]{27} = 3$ because $3^3 = 27$. Squaring that result gives $3^2 = 9$."
            },
            {
              "label": "Logarithm Laws, Change of Base & Reciprocal Rule",
              "eq": "\\begin{aligned} \\log_b(xy) &= \\log_b x + \\log_b y, \\quad \\log_b(x^k) = k\\log_b x \\\\ \\log_b a &= \\frac{\\ln a}{\\ln b} = \\frac{1}{\\log_a b} \\end{aligned}",
              "vars": [
                [
                  "$\\log_b x$",
                  "the exponent you must raise base $b$ to in order to get $x$ (requires $b > 0$, $b \\ne 1$, and $x > 0$)"
                ],
                [
                  "$\\ln$",
                  "natural logarithm using Euler's number $e \\approx 2.7183$ as the base, whereas plain $\\log$ usually means base $10$"
                ],
                [
                  "$k$",
                  "exponent inside the logarithm that moves out front as a multiplier"
                ]
              ],
              "steps": [
                "Check the real-number domain first: every expression inside a logarithm must be strictly positive ($x > 0$), and every base must satisfy $b > 0$ with $b \\ne 1$.",
                "Use the product rule to merge added logarithms with the same base, the quotient rule to merge subtracted logarithms, and the power rule to move exponents in front.",
                "When different bases sit in denominators—such as $1/\\log_2 a$ and $1/\\log_3 a$—apply the reciprocal rule $1/\\log_x a = \\log_a x$ so every term shares the same base $a$."
              ],
              "variations": [
                "**Quotient law:** $\\log_b(x/y) = \\log_b x - \\log_b y$. Pay close attention to grouping parentheses: $\\log[x/(y+z)] = \\log x - \\log(y+z)$, and $\\log(y+z)$ cannot be split further.",
                "**Switching between logarithmic and exponential form:** The statement $\\log_b x = y$ means the exact same thing as $b^y = x$, which lets you eliminate a logarithm in one step.",
                "**Benchmark values:** For every valid base $b$, $\\log_b 1 = 0$ (since $b^0 = 1$) and $\\log_b b = 1$ (since $b^1 = b$)."
              ],
              "example": "To solve $\\frac{1}{\\log_2 a} + \\frac{1}{\\log_3 a} + \\frac{1}{\\log_4 a} = 1$, flip each reciprocal to base $a$ so the equation becomes $\\log_a 2 + \\log_a 3 + \\log_a 4 = 1$. Merging the sum into one product gives $\\log_a(2 \\cdot 3 \\cdot 4) = \\log_a 24 = 1$, which means $a^1 = 24$, so $a = 24$. Similarly, the change-of-base formula evaluates $\\log_2 32 = \\frac{\\ln 32}{\\ln 2} = 5$.",
              "trap": "In the real number system, the logarithm of zero or any negative number is undefined. Also, $\\log(y + z)$ NEVER splits into $\\log y + \\log z$—addition turns into multiplication only when two separate logarithms are added together.",
              "problem": "Solve $\\frac{1}{\\log_2 a} + \\frac{1}{\\log_3 a} + \\frac{1}{\\log_4 a} = 1$ for $a > 0$, and state the real domain rule for logarithms.",
              "answer": "**$a = 24$**; real $\\log_b x$ requires **$x > 0$** (never zero or negative) and $b > 0, b \\ne 1$.",
              "walkthrough": "Notice that the three logarithms have different bases ($2$, $3$, and $4$), so we cannot combine them directly as written. However, all three share the same argument $a$ and sit in denominators as reciprocals. Applying the reciprocal identity $\\frac{1}{\\log_x a} = \\log_a x$ converts every term to the same base $a$, giving $\\log_a 2 + \\log_a 3 + \\log_a 4 = 1$.\nBecause all three logarithms now share base $a$, the product law merges their sum into a single logarithm of their product: $\\log_a(2 \\times 3 \\times 4) = \\log_a 24 = 1$. Rewriting $\\log_a 24 = 1$ in exponential form gives $a^1 = 24$, so $a = 24$.\nFor the real-number domain, a logarithm $\\log_b x$ is defined only when its input is strictly positive ($x > 0$, never zero or negative) and its base satisfies $b > 0$ and $b \\ne 1$. Our result $a = 24$ satisfies both requirements."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Quadratics, Polynomials & Binomial Expansion",
          "body": "Board-exam algebra problems rarely require slow polynomial long division or expanding huge binomials term by term. Instead, the **sum and product of roots**, the **Remainder Theorem**, and the **$r$-th term binomial formula** jump directly to the exact number requested.",
          "formulas": [
            {
              "label": "Quadratic Formula, Discriminant & Root Shortcuts",
              "eq": "\\begin{aligned} x &= \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\\\ r_1 + r_2 &= -\\frac{b}{a}, \\quad r_1 r_2 = \\frac{c}{a} \\end{aligned}",
              "vars": [
                [
                  "$a, b, c$",
                  "numerical coefficients of the standard quadratic equation $ax^2 + bx + c = 0$ (with $a \\ne 0$)"
                ],
                [
                  "$D = b^2 - 4ac$",
                  "discriminant: positive means two distinct real roots, zero means one repeated real root, and negative means two complex conjugate roots"
                ],
                [
                  "$r_1, r_2$",
                  "the two roots (solutions) of the quadratic equation"
                ]
              ],
              "steps": [
                "Move every term to one side so the equation sits in standard form $ax^2 + bx + c = 0$ with zero on the right.",
                "Read off $a$, $b$, and $c$ carefully, keeping every minus sign attached to its coefficient.",
                "Use $-b/a$ for the sum of the roots and $c/a$ for the product of the roots, or substitute $a, b, c$ into the quadratic formula when you need the explicit roots."
              ],
              "variations": [
                "**Reciprocal roots ($1/r_1$ and $1/r_2$):** Replacing $x$ with $1/x$ and multiplying by $x^2$ simply **swaps $a$ and $c$**, producing $cx^2 + bx + a = 0$ (provided $c \\ne 0$).",
                "**Rebuilding a quadratic from its roots:** Once you know the sum $S = r_1 + r_2$ and product $P = r_1 r_2$, the quadratic equation is $x^2 - Sx + P = 0$.",
                "**Sum of squares of roots:** Avoid computing radicals by writing $r_1^2 + r_2^2 = (r_1 + r_2)^2 - 2r_1 r_2$."
              ],
              "example": "For $2x^2 - 3x - 5 = 0$, we have $a = 2$, $b = -3$, and $c = -5$. The discriminant is $(-3)^2 - 4(2)(-5) = 9 + 40 = 49$, so the roots are $x = \\frac{3 \\pm 7}{4}$, giving $r_1 = 2.5$ and $r_2 = -1$ (sum $= 1.5$, product $= -2.5$). Swapping $a$ and $c$ gives $-5x^2 - 3x + 2 = 0$; multiplying through by $-1$ produces $5x^2 + 3x - 2 = 0$, whose roots are indeed $1/2.5 = 0.4$ and $1/(-1) = -1$.",
              "trap": "When you swap $a$ and $c$ to form the reciprocal-root quadratic, keep the original sign of $b$. If you then multiply the whole equation by $-1$ to make the leading term positive, you must flip ALL three signs, including the middle term.",
              "problem": "For $2x^2 - 3x - 5 = 0$, find the sum and product of roots, and write the quadratic whose roots are their **reciprocals**.",
              "answer": "Sum **$1.5$**, product **$-2.5$**; reciprocal-root equation **$5x^2 + 3x - 2 = 0$**.",
              "walkthrough": "First read the standard coefficients from $2x^2 - 3x - 5 = 0$: we have $a = 2$, $b = -3$, and $c = -5$. Using Vieta's root formulas saves us from solving for the roots individually:\nThe sum of the roots is $r_1 + r_2 = -\\frac{b}{a} = -\\frac{-3}{2} = \\frac{3}{2} = 1.5$. The product of the roots is $r_1 r_2 = \\frac{c}{a} = \\frac{-5}{2} = -2.5$.\nTo build the quadratic whose roots are $1/r_1$ and $1/r_2$, replace $x$ by $1/x$ in $2x^2 - 3x - 5 = 0$, giving $\\frac{2}{x^2} - \\frac{3}{x} - 5 = 0$. Multiplying every term by $x^2$ swaps $a$ and $c$ cleanly: $-5x^2 - 3x + 2 = 0$. Finally, multiply every term by $-1$ so the leading coefficient is positive: $5x^2 + 3x - 2 = 0$."
            },
            {
              "label": "Remainder Theorem & Factor Theorem",
              "eq": "P(x) = (ax - b)\\,Q(x) + R \\implies R = P\\!\\left(\\frac{b}{a}\\right)",
              "vars": [
                [
                  "$P(x)$",
                  "the polynomial being divided (the dividend)"
                ],
                [
                  "$ax - b$",
                  "the linear divisor; setting $ax - b = 0$ gives the test input $x = b/a$"
                ],
                [
                  "$R$",
                  "the exact remainder left after division (if $R = 0$, then $ax - b$ is an exact **factor** of $P(x)$)"
                ]
              ],
              "steps": [
                "Set the linear divisor equal to zero and solve for the test value $x = b/a$.",
                "Substitute that exact test value into every term of the polynomial $P(x)$—no polynomial long division is needed.",
                "Evaluate carefully with parentheses around negative numbers; the single number that comes out is the remainder $R$. If $R = 0$, the divisor divides $P(x)$ evenly."
              ],
              "variations": [
                "**Simple divisor $(x - r)$ or $(x + r)$:** Dividing by $(x - r)$ gives remainder $R = P(r)$; dividing by $(x + r)$ sets $x + r = 0$, so you evaluate $R = P(-r)$.",
                "**Finding an unknown coefficient $k$:** Substitute the test value $b/a$ into $P(x)$, set the expression equal to the stated remainder (or $0$ if told it is an exact factor), and solve the resulting linear equation for $k$.",
                "**Inequality sign flip reminder:** Whenever you multiply or divide both sides of an inequality by a negative number, you must reverse the inequality direction."
              ],
              "example": "To find the remainder when $P(y) = 4y^3 + 18y^2 + 8y - 4$ is divided by $(2y + 3)$, set $2y + 3 = 0$ to get $y = -3/2 = -1.5$. Substituting $y = -1.5$ gives $R = 4(-1.5)^3 + 18(-1.5)^2 + 8(-1.5) - 4 = 4(-3.375) + 18(2.25) - 12 - 4 = -13.5 + 40.5 - 12 - 4 = 11$.",
              "trap": "Always solve the divisor equation for zero rather than eyeballing the sign: dividing by $(2y + 3)$ means substituting $y = -3/2$, NOT $+3/2$.",
              "problem": "Find the remainder when $P(y) = 4y^3 + 18y^2 + 8y - 4$ is divided by $(2y + 3)$ without long division.",
              "answer": "**$11$**",
              "walkthrough": "Because we are dividing a polynomial by a linear expression $(2y + 3)$, the Remainder Theorem tells us the remainder equals $P(y)$ evaluated at the value of $y$ that makes the divisor zero.\nFirst, set the divisor equal to zero: $2y + 3 = 0$, which gives $2y = -3$ and therefore $y = -\\frac{3}{2} = -1.5$.\nNext, substitute $y = -1.5$ into every term of $P(y)$, computing each power before multiplying: $(-1.5)^3 = -3.375$ gives $4(-3.375) = -13.5$; $(-1.5)^2 = 2.25$ gives $18(2.25) = 40.5$; and $8(-1.5) = -12$.\nFinally, combine all four terms in order: $R = -13.5 + 40.5 - 12 - 4 = 27 - 12 - 4 = 11$. Thus the exact remainder is $11$."
            },
            {
              "label": "Binomial Theorem: r-th Term Formula",
              "eq": "T_r = \\binom{n}{r - 1} x^{n - r + 1} y^{r - 1}",
              "vars": [
                [
                  "$T_r$",
                  "the $r$-th term in the expansion of $(x + y)^n$, counted from $r = 1$ up to $r = n + 1$"
                ],
                [
                  "$n$",
                  "the positive whole-number exponent of the binomial"
                ],
                [
                  "$\\binom{n}{r-1}$",
                  "the combination number (`nCr`) using the shifted index $k = r - 1$"
                ]
              ],
              "steps": [
                "Convert the requested term position $r$ into the combination index $k = r - 1$ (for instance, the 4th term uses $k = 3$ because counting starts at $k = 0$).",
                "Raise the second term $y$—including any minus sign attached to it—to the power $k$.",
                "Raise the first term $x$ to the remaining power $n - k$, multiply both powers by $\\binom{n}{k}$, and simplify the numerical coefficient."
              ],
              "variations": [
                "**Total number of terms:** Expanding $(x + y)^n$ for a positive integer $n$ always produces **$n + 1$** terms, because $k$ runs from $0$ through $n$.",
                "**Sum of exponents in any single term:** In $x^{n - k} y^k$, the exponents always add up to $(n - k) + k = n$ (never $n + 1$).",
                "**Middle term:** Whenever $n$ is even, there is one exact middle term located at position $r = \\frac{n}{2} + 1$ (which uses $k = n/2$)."
              ],
              "example": "To find the 4th term of $(2x - y)^5$, identify $n = 5$, first piece $2x$, second piece $(-y)$, and index $k = r - 1 = 4 - 1 = 3$. Then $T_4 = \\binom{5}{3}(2x)^{5 - 3}(-y)^3 = 10(4x^2)(-y^3) = -40x^2 y^3$.",
              "trap": "The two most frequent mistakes are using $k = r$ instead of $k = r - 1$ (off by one) and dropping the minus sign inside $(-y)^k$ when $k$ is odd.",
              "problem": "Find the 4th term of $(2x - y)^5$.",
              "answer": "**$-40x^2 y^3$**",
              "walkthrough": "We only need one specific term from $(2x - y)^5$, so the $r$-th term binomial formula jumps straight to it without expanding all six terms.\nIdentify each piece carefully: the power is $n = 5$, the first term is $2x$, the second term is $(-y)$ (keeping its minus sign), and for the 4th term ($r = 4$) the lower index is $k = r - 1 = 3$.\nSubstitute into $T_4 = \\binom{5}{3}(2x)^{5 - 3}(-y)^3$ and evaluate each factor separately: the combination coefficient is $\\binom{5}{3} = \\frac{5 \\times 4}{2 \\times 1} = 10$, the first power is $(2x)^2 = 4x^2$, and the second power is $(-y)^3 = -y^3$ (an odd exponent keeps the minus sign).\nMultiplying all three parts together gives $T_4 = 10 \\times 4x^2 \\times (-y^3) = -40x^2 y^3$."
            },
            {
              "label": "Sum of Coefficients & Constant Term Shortcut",
              "eq": "\\begin{aligned} \\text{Sum of all coefficients} &= P(1) \\\\ \\text{Variable-term coefficients only} &= P(1) - P(0) \\\\ \\text{Constant term:} &\\quad \\text{set net power of } x = 0 \\end{aligned}",
              "vars": [
                [
                  "$P(1)$",
                  "the value obtained by replacing every variable ($x, y, \\dots$) with $1$"
                ],
                [
                  "$P(0)$",
                  "the standalone constant term, subtracted ONLY if the prompt asks to exclude the constant term"
                ],
                [
                  "$k$",
                  "the binomial index $r - 1$ found by setting the combined exponent of $x$ equal to $0$"
                ]
              ],
              "steps": [
                "To find the **sum of ALL numerical coefficients** of a polynomial or binomial expansion, replace every variable with $1$ and evaluate—because $1$ raised to any power equals $1$, leaving only the sum of the coefficients.",
                "If the expansion contains a standalone constant like $(2x + 3)^n$ and the question asks for the sum of coefficients of the **variable terms only**, subtract the constant term $P(0) = 3^n$.",
                "To locate the **constant term** (the term free of $x$) in $(x^p + c x^{-q})^n$, write the general term's exponent of $x$ as $p(n - k) - qk$, set it equal to $0$ to solve for $k$, and then compute $\\binom{n}{k} c^k$."
              ],
              "variations": [
                "**Sum of exponents across all terms of $(x + y)^n$:** Each of the $n + 1$ terms has exponents summing to $n$, so the grand total of all exponents across the entire expansion is $n(n + 1)$.",
                "**Coefficient of a specific power $x^m$:** Use the exact same exponent equation, but set the combined power of $x$ equal to $m$ instead of $0$.",
                "**When $k$ is not a whole number:** If solving the exponent equation yields a fraction or a negative value, that power of $x$ never appears in the expansion, so its coefficient is $0$."
              ],
              "example": "In $(2x + 3)^4$, setting $x = 1$ gives the sum of all numerical coefficients immediately: $(2(1) + 3)^4 = 5^4 = 625$. For the constant term of $(x^2 + 1/x)^6$, the general term has $x$-power $2(6 - k) - k = 12 - 3k$. Setting $12 - 3k = 0$ gives $k = 4$, so the constant term is $\\binom{6}{4}(1)^2(1)^4 = 15$.",
              "trap": "Read the exact wording carefully: **sum of ALL coefficients** means $P(1)$, whereas **sum of coefficients of the $x$-terms** excludes the constant term and requires $P(1) - P(0)$.",
              "problem": "Find the sum of all coefficients in $(2x + 3)^4$, and find the constant term (free of $x$) in $(x^2 + 1/x)^6$.",
              "answer": "Sum of all coefficients **$625$**; constant term **$15$**.",
              "walkthrough": "For the first part, recall that replacing every variable with $1$ turns each power $x^m$ into $1$, leaving only the numerical coefficients added together. Plugging $x = 1$ into $(2x + 3)^4$ gives $(2(1) + 3)^4 = 5^4 = 625$.\nFor the second part, rewrite $(x^2 + 1/x)^6$ as $(x^2 + x^{-1})^6$. Its general term at index $k$ is $\\binom{6}{k}(x^2)^{6 - k}(x^{-1})^k = \\binom{6}{k} x^{12 - 2k - k} = \\binom{6}{k} x^{12 - 3k}$.\nA constant term has no $x$ in it, which means the net exponent of $x$ must equal $0$. Setting $12 - 3k = 0$ gives $3k = 12$, so $k = 4$. Substituting $k = 4$ into the binomial coefficient yields $\\binom{6}{4} = \\frac{6 \\times 5}{2 \\times 1} = 15$."
            },
            {
              "label": "Vieta's Formulas, Descartes' Rule of Signs & Rational Root Theorem",
              "eq": "\\begin{aligned} ax^2 + bx + c &= 0: \\; r_1 + r_2 = -\\frac{b}{a}, \\; r_1 r_2 = \\frac{c}{a} \\\\ ax^3 + bx^2 + cx + d &= 0: \\; \\sum r_i = -\\frac{b}{a}, \\; \\sum_{i<j} r_i r_j = \\frac{c}{a}, \\; r_1 r_2 r_3 = -\\frac{d}{a} \\\\ \\text{Possible rational roots} &= \\pm \\frac{\\text{factors of } a_0}{\\text{factors of } a_n} \\end{aligned}",
              "vars": [
                [
                  "$a, b, c, d$",
                  "coefficients of a quadratic or cubic polynomial written strictly in descending powers of $x$ (include $0$ for any missing power)"
                ],
                [
                  "$r_1, r_2, r_3$",
                  "all roots of the polynomial, counting repeated and complex conjugate roots"
                ],
                [
                  "$a_0, a_n$",
                  "constant term ($a_0$, numerator factors $p$) and leading coefficient ($a_n$, denominator factors $q$) for an integer-coefficient polynomial"
                ]
              ],
              "steps": [
                "Put the polynomial in descending-power standard form and insert $0$ coefficients for any skipped powers (for example, write $x^3 - 4x + 1$ as $1x^3 + 0x^2 - 4x + 1$) before reading Vieta's formulas.",
                "Apply **Vieta's formulas** with alternating signs starting at minus: sum $= -b/a$, pairwise product sum $= +c/a$, triple product (cubic) $= -d/a$. Think of this as an **analogy** (not a literal proof) to a balanced see-saw where the coefficients encode collective totals of all roots without forcing you to locate each root individually.",
                "To narrow down real roots before factoring, count sign changes between consecutive nonzero coefficients of $P(x)$ for the maximum positive real roots, and of $P(-x)$ for the maximum negative real roots (**Descartes' Rule of Signs**; actual counts can drop by even steps of $2$ because complex roots come in conjugate pairs). Then list candidate fractions $\\pm p/q$ using the **Rational Root Theorem**."
              ],
              "variations": [
                "**General degree-$n$ Vieta pattern:** The sum of all $n$ roots is always $-a_{n-1}/a_n$, and the product of all $n$ roots is $(-1)^n (a_0 / a_n)$ (minus for odd degree, plus for even degree).",
                "**Why Descartes counts drop by 2:** Real-coefficient polynomials force non-real roots into conjugate pairs ($\\alpha \\pm j\\beta$), so if two candidate positive roots are actually complex, the positive real count drops by $2$ (never by $1$).",
                "**Missing constant term:** If $a_0 = 0$, immediately factor out the lowest power of $x$ (giving root $x = 0$) before applying the Rational Root Theorem or Descartes' Rule of Signs."
              ],
              "example": "For $P(x) = 2x^3 - 3x^2 - 8x + 12 = 0$, Vieta gives sum $= -(-3)/2 = 3/2$, pairwise sum $= -8/2 = -4$, and product $= -12/2 = -6$. Factoring by grouping gives $(2x - 3)(x - 2)(x + 2) = 0$, yielding roots $-2$, $3/2$, and $2$—matching Descartes' prediction of $2$ or $0$ positive roots and $1$ negative root.",
              "trap": "Always check for **missing terms** (like a missing $x^2$ term in a cubic) and write in a $0$ coefficient before reading $b/a$, and remember that the Rational Root Theorem lists only **candidates**—it never detects irrational roots like $\\sqrt{2}$ or complex roots.",
              "problem": "For $P(x) = 2x^3 - 3x^2 - 8x + 12 = 0$, list the candidate rational roots, apply Descartes' Rule of Signs, find the sum, pairwise sum, and product of the roots using Vieta's formulas, and determine all three roots.",
              "answer": "Candidates $\\pm\\{1, 2, 3, 4, 6, 12, 1/2, 3/2\\}$; **$2$ or $0$ positive**, **$1$ negative** real root; Vieta sum **$3/2$**, pairwise sum **$-4$**, product **$-6$**; actual roots **$-2, 3/2, 2$**.",
              "walkthrough": "Start by reading the descending-power coefficients of $P(x) = 2x^3 - 3x^2 - 8x + 12$: leading coefficient $a = a_3 = 2$, $b = -3$, $c = -8$, and constant term $d = a_0 = 12$.\nStep 1 (Rational Root Theorem): Every rational root $p/q$ in lowest terms has numerator $p$ dividing $a_0 = 12$ ($\\pm 1, 2, 3, 4, 6, 12$) and denominator $q$ dividing $a_3 = 2$ ($\\pm 1, 2$). Forming all unique ratios $\\pm p/q$ yields $\\pm\\{1, 2, 3, 4, 6, 12, 1/2, 3/2\\}$.\nStep 2 (Descartes' Rule of Signs): Scan coefficient signs of $P(x)$: $(+2, -3, -8, +12)$ changes sign **twice** ($+$ to $-$, then $-$ to $+$), so there are **$2$ or $0$ positive real roots**. Replace $x$ with $-x$ to get $P(-x) = -2x^3 - 3x^2 + 8x + 12$: the signs $(-2, -3, +8, +12)$ change **once** ($-$ to $+$), guaranteeing **exactly $1$ negative real root**.\nStep 3 (Vieta's Formulas): With alternating signs starting at minus, the sum of roots is $-b/a = -(-3)/2 = 3/2$, the pairwise product sum is $+c/a = -8/2 = -4$, and the triple product is $-d/a = -12/2 = -6$.\nStep 4 (Solve and verify): Grouping gives $x^2(2x - 3) - 4(2x - 3) = (2x - 3)(x^2 - 4) = (2x - 3)(x - 2)(x + 2) = 0$, so the three roots are $-2$, $3/2$, and $2$ (two positive, one negative). Check Vieta: $(-2) + 1.5 + 2 = 1.5 = 3/2$; $(-2)(1.5) + (-2)(2) + (1.5)(2) = -3 - 4 + 3 = -4$; and $(-2)(1.5)(2) = -6$—every single check matches exactly."
            }
          ]
        }
      ]
    },
    {
      "id": "alg-prog-word",
      "heading": "2. Progressions & Classic Board Word Problems",
      "lead": "Number sequences follow predictable step rules—adding a constant step versus multiplying by a constant ratio—while work, mixture, motion, age, and clock word problems all reduce to clear balance equations.",
      "blocks": [
        {
          "type": "concept",
          "title": "Arithmetic (AP), Geometric (GP) & Harmonic (HP) Progressions",
          "body": "In an **arithmetic progression (AP)**, you add the exact same constant difference $d$ at every step. In a **geometric progression (GP)**, you multiply by the exact same constant ratio $r$ at every step. In a **harmonic progression (HP)**, the **reciprocals** ($1/a_n$) form an ordinary arithmetic progression.",
          "formulas": [
            {
              "label": "Arithmetic Progression (AP): n-th Term & Sum",
              "eq": "\\begin{aligned} a_n &= a_1 + (n - 1)d \\\\ S_n &= \\frac{n}{2}(a_1 + a_n) = \\frac{n}{2}[2a_1 + (n - 1)d] \\end{aligned}",
              "vars": [
                [
                  "$a_1, a_n$",
                  "the first term and the $n$-th (last) term of the arithmetic progression"
                ],
                [
                  "$d$",
                  "the common difference added at every step ($d = a_2 - a_1$)"
                ],
                [
                  "$n, S_n$",
                  "the total number of terms and the sum of the first $n$ terms"
                ]
              ],
              "steps": [
                "Subtract consecutive terms ($a_2 - a_1$ and $a_3 - a_2$) to confirm the gap is constant; that gap is the common difference $d$.",
                "Use $a_n = a_1 + (n - 1)d$ (or $a_m - a_k = (m - k)d$ between any two known positions) to find any missing term or the term count $n$.",
                "Multiply the average of the first and last terms, $\\frac{a_1 + a_n}{2}$, by the number of terms $n$ to get the sum $S_n$."
              ],
              "variations": [
                "**Inserting $k$ arithmetic means** between $A$ and $B$: Including both endpoints gives $n = k + 2$ total terms and $k + 1$ equal steps, so $d = \\frac{B - A}{k + 1}$.",
                "**Three consecutive arithmetic progression terms:** Write them symmetrically as $(x - d), x, (x + d)$ so that $+d$ and $-d$ cancel immediately when you add them.",
                "**Sum of the first $n$ positive integers:** $1 + 2 + \\dots + n = \\frac{n(n + 1)}{2}$."
              ],
              "example": "In the arithmetic progression $5, 8, 11, \\dots$, the first term is $a_1 = 5$ and the common difference is $d = 8 - 5 = 3$. The 10th term is $a_{10} = 5 + (10 - 1)(3) = 5 + 27 = 32$, and the sum of the first 10 terms is $S_{10} = \\frac{10}{2}(5 + 32) = 5(37) = 185$.",
              "trap": "Inserting $k$ arithmetic means between two endpoints creates **$k + 2$ total terms** and **$k + 1$ equal gaps**—dividing $(B - A)$ by $k$ instead of $k + 1$ is a classic off-by-one mistake.",
              "problem": "For the arithmetic progression $5, 8, 11, \\dots$, find the 10th term $a_{10}$ and the sum of the first 10 terms $S_{10}$.",
              "answer": "**$a_{10} = 32$**, **$S_{10} = 185$**",
              "walkthrough": "First verify the pattern: $8 - 5 = 3$ and $11 - 8 = 3$, so this is an arithmetic progression (AP) with first term $a_1 = 5$ and common difference $d = 3$.\nTo reach the 10th term from the 1st term, you take $10 - 1 = 9$ equal steps of size $3$. Plugging $n = 10$ into $a_n = a_1 + (n - 1)d$ gives $a_{10} = 5 + 9(3) = 5 + 27 = 32$.\nNow compute the sum of the first $10$ terms using $S_n = \\frac{n}{2}(a_1 + a_n)$, which multiplies the term count by the average of the first and last terms: $S_{10} = \\frac{10}{2}(5 + 32) = 5 \\times 37 = 185$."
            },
            {
              "label": "Geometric Progression (GP) & Infinite Geometric Series",
              "eq": "\\begin{aligned} a_n &= a_1 r^{n - 1}, \\quad S_n = a_1 \\frac{1 - r^n}{1 - r} \\\\ S_\\infty &= \\frac{a_1}{1 - r} \\quad (\\text{only if } |r| < 1) \\end{aligned}",
              "vars": [
                [
                  "$a_1, a_n$",
                  "the first term and the $n$-th term of the geometric progression"
                ],
                [
                  "$r$",
                  "the common ratio multiplying each term to produce the next ($r = a_2 / a_1$)"
                ],
                [
                  "$S_n, S_\\infty$",
                  "the sum of the first $n$ terms, and the total infinite sum when $|r| < 1$"
                ]
              ],
              "steps": [
                "Divide consecutive terms ($a_2/a_1$ and $a_3/a_2$) to confirm the ratio is constant and identify $r$ (or use $a_m / a_k = r^{m - k}$).",
                "Use $a_n = a_1 r^{n - 1}$ for a specific term and $S_n = a_1 \\frac{1 - r^n}{1 - r}$ for the sum of the first $n$ terms.",
                "Before summing an infinite geometric series, check that $|r| < 1$ so the terms shrink to zero; then evaluate $S_\\infty = \\frac{a_1}{1 - r}$."
              ],
              "variations": [
                "**Inserting $k$ geometric means** between $A$ and $B$: Including both endpoints creates $k + 2$ terms and $k + 1$ multiplicative steps, so $r = (B/A)^{1/(k+1)}$.",
                "**Bouncing ball dropped from height $h$:** The ball falls distance $h$ once, and then travels UP and DOWN on every rebound ($rh, r^2 h, \\dots$). Summing the infinite rebounds twice gives total distance $D_{\\text{total}} = h + 2\\frac{rh}{1 - r} = h\\frac{1 + r}{1 - r}$.",
                "**Even-root sign check:** When solving an equation like $r^4 = 81/16$, remember that both $r = +3/2$ and $r = -3/2$ are algebraically valid unless the problem specifies all positive terms."
              ],
              "example": "In the geometric progression $12, 4, 4/3, \\dots$, the first term is $a_1 = 12$ and the common ratio is $r = 4/12 = 1/3$. The 4th term is $a_4 = 12(1/3)^3 = 12/27 = 4/9$. Because $|1/3| < 1$, the infinite sum converges to $S_\\infty = \\frac{12}{1 - 1/3} = \\frac{12}{2/3} = 18$.",
              "trap": "In bouncing-ball problems, only the initial drop happens once—every bounce afterward travels **twice** (once going up and once coming back down). Forgetting the factor of $2$ on the rebounds misses nearly half the distance.",
              "problem": "For the geometric progression $12, 4, 4/3, \\dots$, find the 4th term $a_4$ and the infinite sum $S_\\infty$.",
              "answer": "**$a_4 = 4/9$**, **$S_\\infty = 18$**",
              "walkthrough": "First check the ratio between consecutive terms: $\\frac{4}{12} = \\frac{1}{3}$ and $\\frac{4/3}{4} = \\frac{1}{3}$. Because the multiplier stays constant, this is a geometric progression (GP) with $a_1 = 12$ and $r = \\frac{1}{3}$.\nTo find the 4th term, apply $a_n = a_1 r^{n - 1}$ with $n = 4$: $a_4 = 12\\left(\\frac{1}{3}\\right)^{4 - 1} = 12\\left(\\frac{1}{3}\\right)^3 = 12 \\times \\frac{1}{27} = \\frac{12}{27} = \\frac{4}{9}$.\nNext, check whether the infinite sum exists: since $|r| = \\frac{1}{3} < 1$, the terms shrink toward zero and the infinite series converges. Plugging into $S_\\infty = \\frac{a_1}{1 - r}$ gives $S_\\infty = \\frac{12}{1 - 1/3} = \\frac{12}{2/3} = 12 \\times \\frac{3}{2} = 18$."
            },
            {
              "label": "Harmonic Progression (HP) & AM–GM–HM Identity",
              "eq": "\\begin{aligned} \\text{HP:} &\\quad \\frac{1}{a_1},\\; \\frac{1}{a_2},\\; \\frac{1}{a_3} \\text{ form an AP} \\\\ \\text{GM}^2 &= \\text{AM} \\cdot \\text{HM} \\quad (\\text{for 2 positive numbers}) \\end{aligned}",
              "vars": [
                [
                  "$1/a_n$",
                  "reciprocals of the harmonic progression terms, which form an ordinary arithmetic progression with constant difference $d$"
                ],
                [
                  "$\\text{AM}, \\text{GM}, \\text{HM}$",
                  "Arithmetic Mean $(a+b)/2$, Geometric Mean $\\sqrt{ab}$, and Harmonic Mean $\\frac{2ab}{a+b}$ for two positive numbers $a$ and $b$"
                ]
              ],
              "steps": [
                "Take the reciprocal of every given harmonic progression term ($b_n = 1/a_n$) to convert the sequence into a standard arithmetic progression.",
                "Find the common difference $d$ and solve for the target arithmetic progression term using $b_n = b_1 + (n - 1)d$.",
                "Take the reciprocal of that result ($a_n = 1/b_n$) to return to the harmonic progression."
              ],
              "variations": [
                "**Mean ordering inequality:** For any set of positive numbers, the three means always satisfy $\\text{HM} \\le \\text{GM} \\le \\text{AM}$, with equality only when all numbers are identical.",
                "**Two-number harmonic mean shortcut:** $\\text{HM} = \\frac{2ab}{a+b}$, which is also the exact formula for average speed over two equal-distance travel legs.",
                "**Harmonic mean of $n$ positive numbers:** Divide the count $n$ by the sum of the reciprocals: $\\text{HM} = \\frac{n}{\\sum (1/x_i)}$."
              ],
              "example": "Between $4$ and $12$, the Arithmetic Mean is $\\text{AM} = (4 + 12)/2 = 8$, the Harmonic Mean is $\\text{HM} = \\frac{2(4)(12)}{4 + 12} = \\frac{96}{16} = 6$, and the Geometric Mean is $\\text{GM} = \\sqrt{4 \\times 12} = \\sqrt{48} \\approx 6.93$. Checking the identity gives $\\text{AM} \\cdot \\text{HM} = 8 \\times 6 = 48 = \\text{GM}^2$, and $4, 6, 12$ forms a harmonic progression because its reciprocals $\\frac{3}{12}, \\frac{2}{12}, \\frac{1}{12}$ decrease by a constant step of $\\frac{1}{12}$.",
              "trap": "There is no simple closed-form sum formula for a harmonic progression—never plug harmonic progression terms directly into the arithmetic progression sum formula without first flipping reciprocals.",
              "problem": "Between $4$ and $12$, compute the Arithmetic, Geometric, and Harmonic means, and check $\\text{GM}^2 = \\text{AM} \\cdot \\text{HM}$.",
              "answer": "**$\\text{AM} = 8$**, **$\\text{GM} = 6.93$** ($\\sqrt{48}$), **$\\text{HM} = 6$** ($8 \\times 6 = 48 = \\text{GM}^2$).",
              "walkthrough": "For two positive numbers $a = 4$ and $b = 12$, compute each mean directly from its definition.\nFirst, the **Arithmetic Mean (AM)** averages the two values: $\\text{AM} = \\frac{4 + 12}{2} = \\frac{16}{2} = 8$. Second, the **Geometric Mean (GM)** takes the square root of their product: $\\text{GM} = \\sqrt{4 \\times 12} = \\sqrt{48} = 4\\sqrt{3} \\approx 6.93$. Third, the **Harmonic Mean (HM)** uses the two-number formula $\\text{HM} = \\frac{2ab}{a + b} = \\frac{2(4)(12)}{4 + 12} = \\frac{96}{16} = 6$.\nFinally, verify both key relationships: the product $\\text{AM} \\cdot \\text{HM} = 8 \\times 6 = 48$ matches $\\text{GM}^2 = (\\sqrt{48})^2 = 48$, and the three means obey the required ordering $\\text{HM} (6) \\le \\text{GM} (6.93) \\le \\text{AM} (8)$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Classic Word Problems: Work, Mixture, Motion, Age & Clocks",
          "body": "Almost every algebra word problem reduces to one of four clear balance equations. Keep all units consistent—hours with hours, pure active ingredient with pure active ingredient, and minutes with minutes—and always check whether the final answer makes practical physical sense.",
          "formulas": [
            {
              "label": "Work Rates, Mixtures & Relative Motion",
              "eq": "\\begin{aligned} \\frac{1}{t_A} + \\frac{1}{t_B} &= \\frac{1}{t_{\\text{both}}}, \\quad d = r \\cdot t \\\\ C_1 V_1 + C_2 V_2 &= C_f (V_1 + V_2) \\end{aligned}",
              "vars": [
                [
                  "$t_A, t_B, t_{\\text{both}}$",
                  "times required to finish 1 whole job working alone versus working together"
                ],
                [
                  "$C_1, C_2, C_f$",
                  "concentrations (as percentages or decimals) of the starting components and final mixture (pure water is $0\\%$, pure solute is $100\\%$)"
                ],
                [
                  "$V_1, V_2$",
                  "volumes, weights, or cup counts being combined"
                ],
                [
                  "$d, r, t$",
                  "distance traveled, speed (rate), and travel time"
                ]
              ],
              "steps": [
                "For **work problems**, convert every solo completion time $t$ into a work rate ($1/t$ of the job per hour), add the rates of helpers (subtracting any drain or leak), and set `combined rate × time = 1 whole job`.",
                "For **mixture problems**, write a conservation equation for the pure active ingredient alone: `(concentration × amount) + (concentration × amount) = (final concentration × total amount)`.",
                "For **relative motion**, add speeds when two objects travel toward each other ($r_1 + r_2$), and subtract speeds when one chases the other in the same direction ($|r_1 - r_2|$)."
              ],
              "variations": [
                "**Age problems:** Make a two-column table (`Now` versus `Then`), shifting every person's age by the exact same $+k$ or $-k$ years before writing the relationship.",
                "**Staggered work:** If Worker A works alone for $t_1$ hours and then Worker B joins for $t_2$ hours to finish the job, write $\\frac{t_1 + t_2}{t_A} + \\frac{t_2}{t_B} = 1$.",
                "**Current and wind motion:** Moving downstream (with current $v_c$) gives speed $v_b + v_c$, while moving upstream (against the current) gives $v_b - v_c$."
              ],
              "example": "If Jim finishes a job in $10\\text{ hr}$ and Jim and Jerry together finish in $4\\text{ hr}$, adding rates gives $\\frac{1}{10} + \\frac{1}{t_J} = \\frac{1}{4}$, so $\\frac{1}{t_J} = \\frac{3}{20}$ and $t_J = \\frac{20}{3} \\approx 6.67\\text{ hr}$. For a mixture of $25$ cups of $40\\%$ caffeine made from $0\\%$ decaf ($x$ cups) and $50\\%$ coffee ($25 - x$ cups), balancing caffeine gives $0(x) + 0.50(25 - x) = 0.40(25) = 10$, which solves to $25 - x = 20$ cups of $50\\%$ coffee and $5$ cups of decaf.",
              "trap": "Never average work times! Because two people working together finish faster than either person working alone, the combined time $t_{\\text{both}}$ must always be smaller than both $t_A$ and $t_B$ (here $4\\text{ hr} < 6.67\\text{ hr} < 10\\text{ hr}$).",
              "problem": "Jim finishes a job alone in $10\\text{ hr}$; Jim and Jerry together take $4\\text{ hr}$. How long does Jerry take alone?",
              "answer": "**$6.67\\text{ hr}$** ($20/3\\text{ hr}$)",
              "walkthrough": "In a shared-work problem, we cannot add completion times directly—instead, we add **work rates** (the fraction of the job finished per hour). Jim's solo rate is $\\frac{1}{10}$ of the job per hour, Jerry's unknown solo rate is $\\frac{1}{t_J}$ of the job per hour, and their combined rate is $\\frac{1}{4}$ of the job per hour.\nSet the sum of their individual rates equal to their combined rate: $\\frac{1}{10} + \\frac{1}{t_J} = \\frac{1}{4}$. Subtract $\\frac{1}{10}$ from both sides using the common denominator $20$: $\\frac{1}{t_J} = \\frac{1}{4} - \\frac{1}{10} = \\frac{5}{20} - \\frac{2}{20} = \\frac{3}{20}$.\nTake the reciprocal of both sides to isolate Jerry's solo time: $t_J = \\frac{20}{3} \\approx 6.67\\text{ hr}$. As a quick check, $6.67\\text{ hr}$ is longer than their combined time of $4\\text{ hr}$, which makes physical sense."
            },
            {
              "label": "Clock Hands Angle Formula",
              "eq": "M = \\frac{2}{11}\\,(30H \\pm \\theta)",
              "vars": [
                [
                  "$M$",
                  "exact number of minutes past hour $H$ (must satisfy $0 \\le M < 60$)"
                ],
                [
                  "$H$",
                  "starting hour of the interval ($0$ for 12 o'clock, $1$ for 1 o'clock, up to $11$ for 11 o'clock)"
                ],
                [
                  "$\\theta$",
                  "target angle between the hands ($0^\\circ$ when together, $90^\\circ$ when perpendicular, $180^\\circ$ when opposite)"
                ]
              ],
              "steps": [
                "Set $H = 0$ for any time between 12:00 and 1:00, or use the exact hour number $H$ for any other hour window.",
                "Substitute $H$ and the target angle $\\theta$ into $M = \\frac{2}{11}(30H \\pm \\theta)$.",
                "Keep whichever sign ($+$ or $-$) gives a valid minute value $0 \\le M < 60$ (for $90^\\circ$, both signs often produce valid times in the same hour)."
              ],
              "variations": [
                "**Finding the angle at a known time $H:M$:** Compute $\\theta = |30H - 5.5M|$. If the result is greater than $180^\\circ$, subtract it from $360^\\circ$ to obtain the smaller angle.",
                "**Why $\\frac{2}{11}$ appears:** The minute hand sweeps $6^\\circ$ per minute while the hour hand sweeps $0.5^\\circ$ per minute, so the minute hand gains $5.5^\\circ = \\frac{11}{2}^\\circ$ every minute. Dividing a degree gap by $\\frac{11}{2}$ is the same as multiplying by $\\frac{2}{11}$.",
                "**Symmetry problems ('as far ahead as behind'):** Express the minute hand at $M$ minute marks and the hour hand at $5H + M/12$ minute marks, then equate the two distances."
              ],
              "example": "To find when the hands are exactly $180^\\circ$ apart between 12:00 noon and 1:00 p.m., set $H = 0$ and $\\theta = 180^\\circ$. Then $M = \\frac{2}{11}(0 + 180) = \\frac{360}{11} \\approx 32.73\\text{ min}$, which corresponds to about 12:32.73 p.m.",
              "trap": "For the 12:00–1:00 hour, always substitute **$H = 0$**, NEVER $H = 12$—plugging in $H = 12$ puts the hour hand at $360^\\circ$ and pushes $M$ past $60$ minutes.",
              "problem": "At what time between 12:00 noon and 1:00 p.m. are the hour and minute hands exactly $180^\\circ$ apart?",
              "answer": "**12:32.73 p.m.** ($M = 360/11 \\approx 32.73\\text{ min}$)",
              "walkthrough": "At 12:00 noon, both hands start together at $0^\\circ$, so the starting hour parameter is $H = 0$ (not $12$). Because the minute hand gains $5.5^\\circ = \\frac{11}{2}^\\circ$ on the hour hand every minute, we apply the clock-angle formula $M = \\frac{2}{11}(30H \\pm \\theta)$ with $\\theta = 180^\\circ$.\nChoosing the minus sign would give a negative minute value ($-360/11$), so we use the plus sign: $M = \\frac{2}{11}(30(0) + 180) = \\frac{2 \\times 180}{11} = \\frac{360}{11} \\approx 32.73\\text{ min}$.\nSince $0 \\le 32.73 < 60$, this time lies cleanly inside the 12:00–1:00 window: the hands point in exact opposite directions at **12:32.73 p.m.** (roughly 12:32 and 44 seconds)."
            },
            {
              "label": "Direct, Inverse, Joint & Combined Variation (Percentage Scaling)",
              "eq": "\\begin{aligned} \\text{Direct: } y &= kx, \\quad \\text{Inverse: } y = \\frac{k}{x} \\\\ \\text{Combined: } z &= k\\frac{x^a y^b}{w^c} \\implies \\frac{z_2}{z_1} = \\left(\\frac{x_2}{x_1}\\right)^a \\left(\\frac{y_2}{y_1}\\right)^b \\left(\\frac{w_1}{w_2}\\right)^c \\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "constant of proportionality (always cancels out in ratio and percentage-change problems)"
                ],
                [
                  "$x, y, w$",
                  "input quantities: **joint** variables sit in the numerator (direct proportionality), while **inverse** variables sit in the denominator"
                ],
                [
                  "$a, b, c$",
                  "exponents describing powers or roots (for example, square means $2$, cube root means $1/3$)"
                ]
              ],
              "steps": [
                "Translate the English wording straight into algebra: '**varies directly as**' or '**jointly as**' puts factors in the **numerator**, while '**varies inversely as**' puts factors in the **denominator**, all multiplied by one constant $k$.",
                "If actual numeric values are asked for, solve for $k$ from the first snapshot and plug $k$ into the second snapshot.",
                "If a **percentage change** is asked for, skip solving for $k$ entirely: replace each changed variable by its growth factor ($+p\\% \\to 1 + p/100$; $-p\\% \\to 1 - p/100$), multiply and divide those factors with their exponents, and compute $(z_2/z_1 - 1) \\times 100\\%$."
              ],
              "variations": [
                "**Direct vs. Inverse everyday check:** Direct variation scales together (doubling hours worked at fixed pay doubles wages); inverse variation trades off (doubling crew size on a fixed job halves the completion time)—this is an intuitive **analogy** for spotting which variable goes on top versus bottom, though real-world limits like overtime or crowding can break pure proportionality.",
                "**Eliminating $k$ with ratios:** Whenever a problem asks 'how many times larger' or 'what percent change', setting up $z_2/z_1$ cancels $k$ instantly so you never need initial values.",
                "**Combining simultaneous percentage changes:** Never simply add percentages! Two sequential or multiplicative factors like $+20\\%$ and $+10\\%$ produce $1.20 \\times 1.10 = 1.32$ ($+32\\%$), not $+30\\%$."
              ],
              "example": "If $z = kx^2 y/w$, with $z = 40$ when $x = 2, y = 5, w = 1$, then $k = 40(1)/(2^2 \\cdot 5) = 2$. If $x$ increases by $20\\%$, $y$ increases by $10\\%$, and $w$ decreases by $20\\%$, the scaling ratio is $(1.20)^2(1.10)/(0.80) = 1.584/0.80 = 1.98$, which means $z$ increases by **exact $98\\%$**.",
              "trap": "When a denominator variable **decreases** by $20\\%$, do NOT multiply $z$ by $1.20$—dividing by $0.80$ multiplies $z$ by $1/0.80 = 1.25$ ($+25\\%$), NOT $+20\\%$!",
              "problem": "A quantity $z$ varies jointly as $x^2$ and $y$ and inversely as $w$. First find the variation constant $k$ if $z = 40$ when $x = 2, y = 5, w = 1$. Then find the exact percentage change in $z$ if $x$ increases by $20\\%$, $y$ increases by $10\\%$, and $w$ decreases by $20\\%$.",
              "answer": "**$k = 2$**; $z$ increases by **$98\\%$**.",
              "walkthrough": "Translate the wording into a combined variation equation: 'varies jointly as $x^2$ and $y$' places $x^2 y$ in the numerator, and 'inversely as $w$' places $w$ in the denominator, giving $z = k\\frac{x^2 y}{w}$.\nStep 1 (Find $k$): Substitute $z = 40, x = 2, y = 5, w = 1$: $40 = k\\frac{2^2(5)}{1} = 20k$, so $k = \\frac{40}{20} = 2$.\nStep 2 (Apply the percentage-scaling shortcut): Because $k$ cancels in the ratio $z_2/z_1$, replace each variable by its multiplier: $x$ increases by $20\\% \\to 1.20$, $y$ increases by $10\\% \\to 1.10$, and $w$ decreases by $20\\% \\to 1 - 0.20 = 0.80$.\nStep 3 (Compute $z_2/z_1$): $\\frac{z_2}{z_1} = \\frac{(1.20)^2(1.10)}{0.80} = \\frac{1.44 \\times 1.10}{0.80} = \\frac{1.584}{0.80} = 1.98$.\nStep 4 (Convert back to percent change): Subtract $1$ and multiply by $100\\%$: $(1.98 - 1) \\times 100\\% = +98\\%$. Because the result is positive, $z$ increases by exactly **$98\\%$**."
            },
            {
              "label": "Digit-Reversal, Coin & Diophantine Whole-Number Problems",
              "eq": "\\begin{aligned} N &= 10t + u, \\quad N_{\\text{rev}} = 10u + t \\\\ |N_{\\text{rev}} - N| &= 9|u - t|, \\quad N_{\\text{rev}} + N = 11(t + u) \\\\ ax + by &= c \\quad (x, y \\in \\mathbb{Z}_{>0}) \\end{aligned}",
              "vars": [
                [
                  "$t, u$",
                  "tens digit ($1 \\le t \\le 9$) and units digit ($0 \\le u \\le 9$, or $1 \\le u \\le 9$ if the reversed number stays two-digit)"
                ],
                [
                  "$N, N_{\\text{rev}}$",
                  "original two-digit integer value ($10t + u$) and the integer formed after swapping its digits ($10u + t$)"
                ],
                [
                  "$a, b, c$",
                  "integer unit values (coin denominations or item prices) and integer total in a linear **Diophantine equation** seeking whole-number counts $x, y$"
                ]
              ],
              "steps": [
                "In **digit problems**, NEVER write a two-digit number as $tu$ (that looks like multiplication $t \\times u$). Always expand by place value: $10t + u$ for two digits, or $100h + 10t + u$ for three digits.",
                "Subtract or add directly using the shortcuts: reversing a two-digit number changes its value by **$9(u - t)$** (always divisible by $9$), and the sum of the original and reversed numbers is **$11(t + u)$** (always divisible by $11$).",
                "In **coin and Diophantine problems** where there is one equation in two whole-number unknowns ($ax + by = c$), first divide out the Greatest Common Divisor (GCD) of $a, b, c$ to shrink the numbers (no integer solution exists if $\\gcd(a, b)$ does not divide $c$). Then test valid integer values of the variable with the **larger coefficient** until every pair within positive bounds is checked."
              ],
              "variations": [
                "**Reversing a three-digit number ($100h + 10t + u$):** Subtracting the reversed number $100u + 10t + h$ cancels the middle digit $10t$ and leaves $99(h - u)$, always a multiple of $99$.",
                "**Coin problems with two equations:** When total coin count ($x + y = M$) AND total monetary value ($v_1 x + v_2 y = C$) are both given, convert everything into the same smallest unit (centavos or pesos) so all coefficients are clean integers before eliminating.",
                "**Step size between Diophantine solutions:** Once you find one valid integer pair $(x_0, y_0)$ for reduced $a'x + b'y = c'$, every other integer solution steps by $(x_0 - k b',\\; y_0 + k a')$ for integers $k$."
              ],
              "example": "If a two-digit number has digit sum $t + u = 11$ and reversing it adds $27$, then $9(u - t) = 27 \\implies u - t = 3$. Adding the two equations gives $2u = 14 \\implies u = 7, t = 4$, so the original number is **$47$** (reversed: $74$, and $74 - 47 = 27$). For $30x + 50y = 290$ in positive integers, reducing by $10$ gives $3x + 5y = 29$, whose positive integer solutions are $(x, y) = (8, 1)$ and $(3, 4)$.",
              "trap": "Always check the **domain** of every answer: digits must be single integers from $0$ to $9$ (and leading digits cannot be $0$), and coin/item counts must be non-negative whole numbers—never accept a fractional count like $x = 6.33$ binders!",
              "problem": "Part A: The digits of a two-digit number sum to $11$. Reversing the digits produces a number $27$ larger than the original. Find the original number. Part B: A shop sells notebooks at PHP 30 each and binders at PHP 50 each for a total sale of PHP 290. Find all positive whole-number combinations $(x, y)$ of notebooks and binders sold.",
              "answer": "Part A: **$47$**; Part B: **$(8, 1)$** and **$(3, 4)$**.",
              "walkthrough": "Part A (Digit reversal): Let $t$ be the tens digit and $u$ be the units digit, so the original number is $10t + u$ and the reversed number is $10u + t$. We know $t + u = 11$. Because reversing increases the value by $27$, write $(10u + t) - (10t + u) = 27$, which simplifies to $9u - 9t = 27$, or $u - t = 3$. Add $t + u = 11$ and $u - t = 3$ to eliminate $t$: $2u = 14$, giving $u = 7$, and then $t = 11 - 7 = 4$. The original number is **$47$** (check: $74 - 47 = 27$ and $4 + 7 = 11$).\nPart B (Diophantine whole numbers): Set $30x + 50y = 290$ with integers $x \\ge 1$ and $y \\ge 1$. Divide every term by $\\gcd(30, 50) = 10$ to get the simpler equation $3x + 5y = 29$. Test integer values of $y$ (the larger coefficient) where $5y < 29$, so $y \\in \\{1, 2, 3, 4, 5\\}$: for $y = 1$, $3x = 24 \\implies x = 8$ (valid!); for $y = 2$, $3x = 19$ (not divisible by $3$); for $y = 3$, $3x = 14$ (no); for $y = 4$, $3x = 9 \\implies x = 3$ (valid!); for $y = 5$, $3x = 4$ (no). Thus the only two positive whole-number solutions are **$(8, 1)$** and **$(3, 4)$** (check: $30(8) + 50(1) = 290$ and $30(3) + 50(4) = 290$)."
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
          "body": "Use the memory phrase **All Students Take Calculus (ASTC)** to track which trigonometric functions are positive in Quadrants I through IV: **Quadrant I** = All positive; **Quadrant II** = Sine and cosecant; **Quadrant III** = Tangent and cotangent; **Quadrant IV** = Cosine and secant. Also remember parity: only **cosine** and **secant** are **even** functions ($f(-x) = f(x)$), while the other four are **odd** ($f(-x) = -f(x)$).",
          "diagram": {
            "id": "math-unit-circle-astc",
            "caption": "The unit circle connects reference angles to the All Students Take Calculus (ASTC) sign pattern across Quadrants I through IV."
          },
          "formulas": [
            {
              "label": "Pythagorean & Co-Function Trigonometric Identities",
              "eq": "\\begin{aligned} \\sin^2\\theta + \\cos^2\\theta &= 1, \\quad 1 + \\tan^2\\theta = \\sec^2\\theta \\\\ 1 + \\cot^2\\theta &= \\csc^2\\theta, \\quad \\sin(90^\\circ - \\theta) = \\cos\\theta \\end{aligned}",
              "vars": [
                [
                  "$\\sin\\theta, \\cos\\theta, \\tan\\theta$",
                  "dimensionless right-triangle ratios: opposite over hypotenuse, adjacent over hypotenuse, and opposite over adjacent"
                ],
                [
                  "$\\csc\\theta, \\sec\\theta, \\cot\\theta$",
                  "reciprocal functions: $1/\\sin\\theta$, $1/\\cos\\theta$, and $1/\\tan\\theta$"
                ],
                [
                  "$90^\\circ - \\theta$",
                  "complementary angle, which swaps any trigonometric function with its **co**-function (sine with cosine, tangent with cotangent, secant with cosecant)"
                ]
              ],
              "steps": [
                "Identify which quadrant $\\theta$ lies in first so you know the exact $+$ or $-$ sign of every trigonometric ratio.",
                "Use a Pythagorean identity (or sketch a labeled right triangle) to compute the missing sides and read off all six ratios.",
                "Apply co-function or reduction formulas whenever an angle is written relative to $90^\\circ$, $180^\\circ$, or $270^\\circ$."
              ],
              "variations": [
                "**Angle addition and subtraction:** $\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B$ (same sign), whereas $\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B$ (opposite sign).",
                "**Even versus odd parity:** $\\cos(-x) = \\cos x$ and $\\sec(-x) = \\sec x$ (even), while $\\sin(-x) = -\\sin x$ and $\\tan(-x) = -\\tan x$ (odd).",
                "**Reduction check at $270^\\circ$:** Expanding with the subtraction formula proves $\\sin(270^\\circ - A) = \\sin 270^\\circ \\cos A - \\cos 270^\\circ \\sin A = (-1)\\cos A - 0 = -\\cos A$."
              ],
              "example": "Given $\\sin\\theta = 3/5$ in Quadrant I (where every ratio is positive), the Pythagorean identity gives $\\cos\\theta = \\sqrt{1 - (3/5)^2} = \\sqrt{16/25} = 4/5$. Then $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{4/5} = 3/4$, and $\\sec\\theta = \\frac{1}{\\cos\\theta} = 5/4$.",
              "trap": "All six trigonometric functions are **dimensionless** pure ratios of lengths—they never carry units like meters or degrees. Also, only $|\\sin\\theta|$ and $|\\cos\\theta|$ are capped at $1$; tangent, cotangent, secant, and cosecant can be much larger than $1$.",
              "problem": "If $\\sin\\theta = 3/5$ in Quadrant I, find $\\cos\\theta$, $\\tan\\theta$, and $\\sec\\theta$.",
              "answer": "**$\\cos\\theta = 4/5$**, **$\\tan\\theta = 3/4$**, **$\\sec\\theta = 5/4$**",
              "walkthrough": "Because $\\theta$ lies in Quadrant I, the All Students Take Calculus (ASTC) sign rule guarantees that all six trigonometric functions are positive.\nStart with the Pythagorean identity $\\sin^2\\theta + \\cos^2\\theta = 1$ to solve for $\\cos\\theta$: substituting $\\sin\\theta = \\frac{3}{5}$ gives $\\cos^2\\theta = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$. Taking the positive square root yields $\\cos\\theta = \\frac{4}{5}$.\nNext, use the ratio definition of tangent: $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{3/5}{4/5} = \\frac{3}{4}$. Finally, use the reciprocal definition of secant: $\\sec\\theta = \\frac{1}{\\cos\\theta} = \\frac{1}{4/5} = \\frac{5}{4}$."
            },
            {
              "label": "Double-Angle & Half-Angle Formulas (Sign Rule!)",
              "eq": "\\begin{aligned} \\sin 2x &= 2\\sin x\\cos x, \\quad \\cos 2x = \\cos^2 x - \\sin^2 x \\\\ \\sin\\frac{x}{2} &= \\pm\\sqrt{\\frac{1 - \\cos x}{2}} \\\\ \\cos\\frac{x}{2} &= \\pm\\sqrt{\\frac{1 + \\cos x}{2}} \\end{aligned}",
              "vars": [
                [
                  "$2x, x/2$",
                  "the double angle and the half angle"
                ],
                [
                  "$\\pm$",
                  "sign chosen strictly by the **quadrant in which $x/2$ terminates**—never by the quadrant of $x$"
                ]
              ],
              "steps": [
                "For **double angles**, pick whichever form of $\\cos 2x$ matches the ratio you already have: $\\cos^2 x - \\sin^2 x$, $2\\cos^2 x - 1$, or $1 - 2\\sin^2 x$.",
                "For **half angles**, first divide the entire inequality range of $x$ by $2$ so you know the exact quadrant of $x/2$.",
                "Select the $+$ or $-$ sign using the All Students Take Calculus (ASTC) rule for **$x/2$**, and then substitute $\\cos x$ into the square-root formula."
              ],
              "variations": [
                "**Power-reducing identities (essential in Calculus):** Rearranging $\\cos 2x$ gives $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ and $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$.",
                "**Tangent double-angle and half-angle forms:** $\\tan 2x = \\frac{2\\tan x}{1 - \\tan^2 x}$, and $\\tan(x/2) = \\frac{1 - \\cos x}{\\sin x} = \\frac{\\sin x}{1 + \\cos x}$ (notice that these tangent half-angle forms automatically produce the right sign with no $\\pm$ choice)."
              ],
              "example": "Suppose $\\cos x = -7/25$ with $180^\\circ < x < 270^\\circ$ (Quadrant III). Dividing every bound by $2$ gives $90^\\circ < x/2 < 135^\\circ$, which places $x/2$ in Quadrant II—where sine is positive and cosine is negative. Substituting $\\cos x = -7/25$ gives $\\sin(x/2) = +\\sqrt{\\frac{1 - (-7/25)}{2}} = +\\sqrt{\\frac{16}{25}} = +4/5$ and $\\cos(x/2) = -\\sqrt{\\frac{1 + (-7/25)}{2}} = -\\sqrt{\\frac{9}{25}} = -3/5$.",
              "trap": "Always check the quadrant of **$x/2$**, NEVER the quadrant of $x$, when picking the $\\pm$ sign of $\\sin(x/2)$ or $\\cos(x/2)$. Here $x$ is in Quadrant III (where sine is negative), yet $x/2$ lands in Quadrant II (where sine is positive).",
              "problem": "Given $\\cos x = -7/25$ with $180^\\circ < x < 270^\\circ$ (Quadrant III), find the exact values and signs of $\\sin(x/2)$ and $\\cos(x/2)$.",
              "answer": "**$\\sin(x/2) = +4/5$**, **$\\cos(x/2) = -3/5$**",
              "walkthrough": "Before plugging into the half-angle square roots, locate the exact quadrant of the half angle $x/2$. Dividing the given interval $180^\\circ < x < 270^\\circ$ by $2$ gives $90^\\circ < \\frac{x}{2} < 135^\\circ$. That places $x/2$ squarely in **Quadrant II**, where sine is positive ($+$) and cosine is negative ($-$).\nNow substitute $\\cos x = -\\frac{7}{25}$ into the half-angle formula for sine, keeping the $+$ sign: $\\sin\\frac{x}{2} = +\\sqrt{\\frac{1 - (-7/25)}{2}} = +\\sqrt{\\frac{32/25}{2}} = +\\sqrt{\\frac{16}{25}} = +\\frac{4}{5}$.\nNext substitute $\\cos x = -\\frac{7}{25}$ into the half-angle formula for cosine, keeping the $-$ sign: $\\cos\\frac{x}{2} = -\\sqrt{\\frac{1 + (-7/25)}{2}} = -\\sqrt{\\frac{18/25}{2}} = -\\sqrt{\\frac{9}{25}} = -\\frac{3}{5}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Oblique Triangles, Mollweide's Check, Bearings & Spherical Trigonometry",
          "body": "When a plane triangle has no $90^\\circ$ corner, the **Law of Sines** handles opposite side-angle pairs while the **Law of Cosines** handles Side-Angle-Side (SAS) and Side-Side-Side (SSS) setups. On a curved sphere such as the Earth, triangles are bounded by great-circle arcs and obey **Napier's rules** and **spherical excess**.",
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
                  "interior angles of the plane triangle ($A + B + C = 180^\\circ$)"
                ],
                [
                  "$R$",
                  "circumradius (radius of the circle passing through all three vertices)"
                ]
              ],
              "steps": [
                "Use the **Law of Sines** whenever you know at least one complete opposite side-angle pair: Angle-Side-Angle (ASA), Angle-Angle-Side (AAS), or Side-Side-Angle (SSA).",
                "Use the **Law of Cosines** whenever no opposite pair is known—that is, Side-Angle-Side (SAS) or Side-Side-Side (SSS).",
                "To find an angle from three known sides (SSS), rearrange the Law of Cosines to $\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$."
              ],
              "variations": [
                "**Ambiguous Side-Side-Angle (SSA) case:** When solving for an angle via $\\sin B$, remember that $\\sin(180^\\circ - B) = \\sin B$, so test whether a second obtuse angle $180^\\circ - B$ also fits with the given angle without exceeding $180^\\circ$.",
                "**Triangle area from Side-Angle-Side (SAS):** Multiply half the product of the two sides by the sine of the included angle: $A_{\\triangle} = \\frac{1}{2}ab\\sin C$.",
                "**Obtuse angle test:** If $a^2 + b^2 < c^2$, then $\\cos C < 0$, which immediately tells you that angle $C$ is obtuse (greater than $90^\\circ$)."
              ],
              "example": "In a triangle with $a = 8$, $b = 10$, and included angle $C = 60^\\circ$ (a Side-Angle-Side setup), apply the Law of Cosines first: $c = \\sqrt{8^2 + 10^2 - 2(8)(10)\\cos 60^\\circ} = \\sqrt{64 + 100 - 80} = \\sqrt{84} \\approx 9.17$. With side $c$ known, the Law of Sines now finds angle $A$: $\\sin A = \\frac{8\\sin 60^\\circ}{9.17} \\approx 0.7559$, so $A \\approx 49.11^\\circ$.",
              "trap": "Never drop the minus sign in $-2ab\\cos C$. Notice also that if $C > 90^\\circ$, $\\cos C$ is negative, so subtracting a negative number adds to $a^2 + b^2$ and makes side $c$ longer than a right-triangle hypotenuse.",
              "problem": "A triangle has $a = 8, b = 10,$ and included angle $C = 60^\\circ$. Which law must you use first, and what is side $c$?",
              "answer": "**Law of Cosines** (Side-Angle-Side); **$c = \\sqrt{84} \\approx 9.17$**",
              "walkthrough": "Start by checking what information is given: we know two sides ($a = 8$ and $b = 10$) and the included angle between them ($C = 60^\\circ$), which is a Side-Angle-Side (SAS) triangle. Because we do not have any complete opposite side-angle pair ($a$ with $A$, $b$ with $B$, or $c$ with $C$), the Law of Sines cannot get started—we must use the **Law of Cosines** first.\nSubstitute $a = 8$, $b = 10$, and $C = 60^\\circ$ (where $\\cos 60^\\circ = 0.5$) into $c^2 = a^2 + b^2 - 2ab\\cos C$: this gives $c^2 = 8^2 + 10^2 - 2(8)(10)(0.5) = 64 + 100 - 80 = 84$.\nTaking the positive square root yields $c = \\sqrt{84} \\approx 9.17$."
            },
            {
              "label": "Mollweide's Equations (Complete 6-Part Triangle Check)",
              "eq": "\\begin{aligned} \\frac{a - b}{c} &= \\frac{\\sin\\frac{A - B}{2}}{\\cos\\frac{C}{2}} \\\\ \\frac{a + b}{c} &= \\frac{\\cos\\frac{A - B}{2}}{\\sin\\frac{C}{2}} \\end{aligned}",
              "vars": [
                [
                  "$a, b, c$",
                  "all three side lengths of the plane triangle"
                ],
                [
                  "$A, B, C$",
                  "all three interior angles opposite sides $a, b, c$"
                ]
              ],
              "steps": [
                "Use Mollweide's equations after finishing an oblique triangle solution to check all six parts in a single calculation.",
                "Compute the side ratio on the left-hand side using $a, b, c$, and compute the trigonometric ratio on the right-hand side using $A, B, C$.",
                "If both sides match, all three sides and all three angles are mutually consistent; if they disagree, at least one part has a mistake."
              ],
              "variations": [
                "**Why board exams highlight it:** Whereas the Law of Sines and the Law of Cosines each involve only 4 parts of a triangle, a single **Mollweide equation** links **all 6 parts** ($a, b, c, A, B, C$) at once.",
                "**Cyclic permutations:** You can swap which side sits alone in the denominator (for example, putting $a$ or $b$ in the denominator with its matching angle $A$ or $B$ on the right) and the identity remains exact."
              ],
              "example": "Consider the $3\\text{–}4\\text{–}5$ right triangle ($a = 3, b = 4, c = 5$, $A = 36.87^\\circ, B = 53.13^\\circ, C = 90^\\circ$). The left-hand side of the sum form is $\\frac{3 + 4}{5} = 1.40$. On the right-hand side, $\\frac{A - B}{2} = \\frac{36.87^\\circ - 53.13^\\circ}{2} = -8.13^\\circ$ and $\\frac{C}{2} = 45^\\circ$, giving $\\frac{\\cos(-8.13^\\circ)}{\\sin 45^\\circ} = \\frac{0.98995}{0.70711} = 1.40$—an exact match.",
              "trap": "Do not confuse **Mollweide's equations** (the 6-part check for plane triangles) with **Napier's analogies** (for spherical triangles) or **Heron's formula** (which computes area from the 3 sides alone).",
              "problem": "Why is **Mollweide's equation** preferred over Law of Sines or Law of Cosines to verify a completed oblique triangle?",
              "answer": "Because a single Mollweide equation involves **all 6 parts** ($a, b, c, A, B, C$) simultaneously—catching any single-part error in one check.",
              "walkthrough": "When you finish solving an oblique triangle, checking with the Law of Sines or Law of Cosines tests only 4 parts at a time, so an error in one of the omitted parts can slip by unnoticed. Each of **Mollweide's equations** contains all three sides ($a, b, c$) and all three angles ($A, B, C$) simultaneously, so a single test audits the entire solution.\nTo see this in action on a $3\\text{–}4\\text{–}5$ right triangle ($a = 3, b = 4, c = 5$, $A = 36.87^\\circ, B = 53.13^\\circ, C = 90^\\circ$), evaluate both sides of the sum equation. The left-hand side is $\\frac{a + b}{c} = \\frac{3 + 4}{5} = 1.40$.\nOn the right-hand side, $\\frac{A - B}{2} = \\frac{36.87^\\circ - 53.13^\\circ}{2} = -8.13^\\circ$ and $\\frac{C}{2} = 45^\\circ$, so $\\frac{\\cos(-8.13^\\circ)}{\\sin 45^\\circ} = \\frac{0.98995}{0.70711} = 1.40$. Both sides match to $1.40$, confirming all six parts at once."
            },
            {
              "label": "Angles of Elevation, Depression & Compass Bearings",
              "eq": "h = \\frac{d}{\\cot\\alpha - \\cot\\beta} \\quad (\\text{two sights on same side})",
              "vars": [
                [
                  "$h$",
                  "vertical height of the tower or building above the observer's eye level"
                ],
                [
                  "$d$",
                  "horizontal distance moved directly toward (or away from) the base of the object"
                ],
                [
                  "$\\alpha, \\beta$",
                  "the farther (smaller) and closer (larger) angles of elevation ($\\alpha < \\beta$)"
                ]
              ],
              "steps": [
                "Sketch a horizontal eye-level baseline first; if the observer stands on a platform or has a stated eye height, add that height to $h$ at the end.",
                "Use alternate interior angles to note that an angle of **depression** looking down equals the corresponding angle of **elevation** looking up from the target.",
                "For compass bearings such as $\\text{N } 32^\\circ \\text{ W}$, face North or South first, then turn East or West by the given angle."
              ],
              "variations": [
                "**Two sights on OPPOSITE sides of a tower:** The horizontal spans add rather than subtract ($d = h\\cot\\alpha + h\\cot\\beta$), so the height formula switches to a plus sign: $h = \\frac{d}{\\cot\\alpha + \\cot\\beta}$.",
                "**Complementary angles from a midpoint:** If a point at equal distance $x$ from two buildings sees their tops at complementary angles ($\\alpha + \\beta = 90^\\circ$), then $\\tan\\alpha \\tan\\beta = 1$, which simplifies to $h_1 h_2 = x^2$.",
                "**Shortest distance to a straight line or road:** Drop a perpendicular altitude $h$ inside the triangle formed by two observation points; if both base angles are acute, $h = \\frac{d}{\\cot\\alpha + \\cot\\beta}$."
              ],
              "example": "An observer measures a $30^\\circ$ angle of elevation to the top of a tower, walks $d = 50\\text{ m}$ straight closer, and measures $45^\\circ$. Because both observations are on the same side of the tower, $h = \\frac{50}{\\cot 30^\\circ - \\cot 45^\\circ} = \\frac{50}{1.7321 - 1} = \\frac{50}{0.7321} \\approx 68.30\\text{ m}$.",
              "trap": "Angles of elevation and depression are ALWAYS measured from the **horizontal** line of sight—never from a vertical wall! Likewise, quadrant compass bearings are always measured from **North or South**, never from East or West.",
              "problem": "An observer reads $30^\\circ$ elevation to a tower top, walks $50\\text{ m}$ straight closer, and reads $45^\\circ$. Find the tower height above eye level.",
              "answer": "**$68.30\\text{ m}$**",
              "walkthrough": "Let $h$ be the tower's height above eye level and let $x$ be the remaining horizontal distance from the closer observation point to the base. From the two right triangles on the same side of the tower, $\\cot 45^\\circ = \\frac{x}{h}$ (so $x = h\\cot 45^\\circ$) and $\\cot 30^\\circ = \\frac{x + 50}{h}$ (so $x + 50 = h\\cot 30^\\circ$).\nSubtracting the first distance from the second eliminates $x$ cleanly: $50 = h(\\cot 30^\\circ - \\cot 45^\\circ)$, which rearranges to $h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$.\nNow substitute $d = 50\\text{ m}$, $\\cot 30^\\circ = \\sqrt{3} \\approx 1.7321$, and $\\cot 45^\\circ = 1$: dividing gives $h = \\frac{50}{1.7321 - 1} = \\frac{50}{0.7321} \\approx 68.30\\text{ m}$."
            },
            {
              "label": "Spherical Trigonometry: Napier's Rules & Spherical Excess",
              "eq": "\\begin{aligned} \\sin(\\text{mid}) &= \\prod\\tan(\\text{adj}) = \\prod\\cos(\\text{opp}) \\\\ E &= A + B + C - 180^\\circ, \\quad A_{\\text{sph}} = \\frac{\\pi R^2 E}{180^\\circ} \\end{aligned}",
              "vars": [
                [
                  "$\\text{mid}, \\text{adj}, \\text{opp}$",
                  "positions on Napier's 5-part circle: $a$, $b$, $\\text{co-}A$, $\\text{co-}c$, and $\\text{co-}B$ (with the right angle $C = 90^\\circ$ omitted)"
                ],
                [
                  "$E$",
                  "spherical excess: the number of degrees by which $A + B + C$ exceeds $180^\\circ$"
                ],
                [
                  "$R, A_{\\text{sph}}$",
                  "radius of the sphere and surface area of the spherical triangle"
                ]
              ],
              "steps": [
                "For a right spherical triangle ($C = 90^\\circ$), arrange the 5 remaining parts in clockwise order on a circle: $a$, $b$, $(90^\\circ - A)$, $(90^\\circ - c)$, and $(90^\\circ - B)$.",
                "Pick the middle part so your two knowns and one unknown are either adjacent to it (use $\\sin(\\text{mid}) = \\tan(\\text{adj}_1)\\tan(\\text{adj}_2)$) or opposite it (use $\\sin(\\text{mid}) = \\cos(\\text{opp}_1)\\cos(\\text{opp}_2)$).",
                "For surface area on a sphere, add all three angles, subtract $180^\\circ$ to get the spherical excess $E$, and compute $A_{\\text{sph}} = \\frac{\\pi R^2 E}{180^\\circ}$."
              ],
              "variations": [
                "**Spherical Pythagorean theorem:** Picking $\\text{co-}c = 90^\\circ - c$ as the middle part puts legs $a$ and $b$ opposite it, giving $\\sin(90^\\circ - c) = \\cos a \\cos b$, which simplifies to $\\cos c = \\cos a \\cos b$.",
                "**Valid angle sum on a sphere:** Unlike a flat triangle ($180^\\circ$), a spherical triangle always satisfies $180^\\circ < A + B + C < 540^\\circ$.",
                "**Oblique spherical Law of Cosines (for sides):** When there is no $90^\\circ$ angle, use $\\cos c = \\cos a \\cos b + \\sin a \\sin b \\cos C$."
              ],
              "example": "In a right spherical triangle ($C = 90^\\circ$) with legs $a = 30^\\circ$ and $b = 60^\\circ$, Napier's rule gives $\\cos c = \\cos 30^\\circ \\cos 60^\\circ = (0.8660)(0.5) = 0.4330$, so $c = \\arccos(0.4330) \\approx 64.34^\\circ$. For a spherical triangle with angles $100^\\circ, 90^\\circ, 80^\\circ$ on a sphere of radius $R = 6\\text{ m}$, the excess is $E = 270^\\circ - 180^\\circ = 90^\\circ$, giving area $A_{\\text{sph}} = \\frac{\\pi(6^2)(90^\\circ)}{180^\\circ} = 18\\pi \\approx 56.55\\text{ m}^2$.",
              "trap": "Remember that the complement prefix `co-` ($90^\\circ - \\text{part}$) goes ONLY on hypotenuse $c$ and acute angles $A$ and $B$—never on the two legs $a$ and $b$. Also remember that $\\sin(90^\\circ - c) = \\cos c$.",
              "problem": "In a right spherical triangle ($C = 90^\\circ$) with legs $a = 30^\\circ, b = 60^\\circ$, find hypotenuse $c$; and find the area of a spherical triangle ($A=100^\\circ, B=90^\\circ, C=80^\\circ$) on a sphere of radius $R = 6\\text{ m}$.",
              "answer": "**$c = 64.34^\\circ$**; spherical area **$18\\pi \\approx 56.55\\text{ m}^2$**",
              "walkthrough": "For the first part, arrange the five parts of the right spherical triangle ($C = 90^\\circ$) around Napier's wheel: $a, b, \\text{co-}A, \\text{co-}c, \\text{co-}B$. Notice that $\\text{co-}c$ sits directly opposite the two known legs $a$ and $b$. Applying Napier's opposite-part rule gives $\\sin(90^\\circ - c) = \\cos a \\cos b$, which simplifies to the spherical Pythagorean theorem $\\cos c = \\cos a \\cos b$.\nSubstitute $a = 30^\\circ$ and $b = 60^\\circ$: $\\cos c = \\cos 30^\\circ \\cos 60^\\circ = \\frac{\\sqrt{3}}{2} \\times \\frac{1}{2} = \\frac{\\sqrt{3}}{4} \\approx 0.4330$. Taking the inverse cosine gives $c = \\arccos(0.4330) \\approx 64.34^\\circ$.\nFor the second part, compute the spherical excess first: $E = A + B + C - 180^\\circ = 100^\\circ + 90^\\circ + 80^\\circ - 180^\\circ = 90^\\circ$. Now substitute $R = 6\\text{ m}$ and $E = 90^\\circ$ into the spherical area formula: $A_{\\text{sph}} = \\frac{\\pi R^2 E}{180^\\circ} = \\frac{\\pi(6^2)(90^\\circ)}{180^\\circ} = \\frac{36\\pi}{2} = 18\\pi \\approx 56.55\\text{ m}^2$."
            }
          ]
        },
        {
          "type": "alert",
          "title": "Triangle & Equation Failure Cases to Watch",
          "body": "Four recurring traps cause avoidable point losses across Algebra, Trigonometry, and Analytic Geometry:",
          "bullets": [
            "**Side-Side-Angle (SSA) Ambiguous Case (Law of Sines):** When you know two sides and a non-included angle, solving $\\sin B = k$ can produce **0, 1, or 2 valid triangles** because $\\sin(180^\\circ - B) = \\sin B$. Always test whether $A + (180^\\circ - B) < 180^\\circ$ to see if a second obtuse triangle exists.",
            "**Extraneous Roots in Logarithms & Radicals:** Squaring both sides of a radical equation or merging logarithms can create false solutions that violate $x > 0$ or make a square root equal a negative number. Always substitute candidate answers back into the **original** equation.",
            "**Choosing the Right Mean:** Use the **Arithmetic Mean** for equal-time speed legs, the **Harmonic Mean** for equal-distance speed legs, and the **Geometric Mean** for compounding growth ratios.",
            "**Hyperbola Axis Trap:** In a standard hyperbola equation, the **positive** squared term always carries $a^2$ and fixes the axis of the foci, even when $a^2$ is smaller than $b^2$."
          ]
        }
      ]
    },
    {
      "id": "geom-plane-solid",
      "heading": "4. Plane & Solid Geometry (Mensuration)",
      "lead": "Geometry splits cleanly into flat 2D measurements (triangles, polygons, and circles) and 3D volumes and surface areas (prisms, pyramids, frustums, spheres, and the universal prismatoid).",
      "blocks": [
        {
          "type": "concept",
          "title": "Triangles, Medians, Polygons & Circles",
          "body": "When you know only the three side lengths $(a, b, c)$ of any triangle, **Heron's formula** gives its area immediately. From that single area, you can calculate the **inradius** ($r$), **circumradius** ($R$), and any altitude in one division.",
          "formulas": [
            {
              "label": "Heron's Area, Inradius (r) & Circumradius (R)",
              "eq": "\\begin{aligned} s &= \\frac{a + b + c}{2}, \\quad A = \\sqrt{s(s - a)(s - b)(s - c)} \\\\ r &= \\frac{A}{s}, \\quad R = \\frac{abc}{4A} \\end{aligned}",
              "vars": [
                [
                  "$s$",
                  "semi-perimeter (exact half of the triangle's perimeter)"
                ],
                [
                  "$A$",
                  "area of the triangle"
                ],
                [
                  "$r$",
                  "inradius (radius of the largest circle fitting inside the triangle, tangent to all three sides)"
                ],
                [
                  "$R$",
                  "circumradius (radius of the circle passing through all three vertices)"
                ]
              ],
              "steps": [
                "Add the three side lengths and divide by $2$ to get the semi-perimeter $s$.",
                "Subtract each side from $s$ to get $(s - a)$, $(s - b)$, and $(s - c)$, multiply all four numbers together, and take the square root to obtain area $A$.",
                "Divide $A$ by $s$ to find the inradius $r$, and divide $abc$ by $4A$ to find the circumradius $R$."
              ],
              "variations": [
                "**Equilateral triangle of side $x$:** The formulas simplify to $A = \\frac{\\sqrt{3}}{4}x^2$, $r = \\frac{\\sqrt{3}}{6}x$ (so $x = 2\\sqrt{3}\\,r$), and $R = \\frac{\\sqrt{3}}{3}x = 2r$.",
                "**Cyclic quadrilateral (Brahmagupta's formula):** When all four vertices lie on one circle (so opposite angles sum to $180^\\circ$), $A = \\sqrt{(s - a)(s - b)(s - c)(s - d)}$ with $s = \\frac{a + b + c + d}{2}$.",
                "**Escribed circle (tangent externally to side $b$):** Its radius is $r_b = \\frac{A}{s - b}$."
              ],
              "example": "For a triangle with sides $13, 14,$ and $15\\text{ cm}$, the semi-perimeter is $s = (13 + 14 + 15)/2 = 21\\text{ cm}$. Heron's formula gives $A = \\sqrt{21(8)(7)(6)} = \\sqrt{7{,}056} = 84\\text{ cm}^2$. From that area, the inradius is $r = 84/21 = 4.0\\text{ cm}$ and the circumradius is $R = \\frac{13 \\times 14 \\times 15}{4(84)} = \\frac{2{,}730}{336} = 8.125\\text{ cm}$.",
              "trap": "Always verify the triangle inequality ($a + b > c$) before calculating, and remember that $s$ is **half** the perimeter—not the full perimeter.",
              "problem": "For a triangle with sides $13, 14, 15\\text{ cm}$, compute its area $A$, inradius $r$, and circumradius $R$.",
              "answer": "**$A = 84\\text{ cm}^2$**, **$r = 4.0\\text{ cm}$**, **$R = 8.125\\text{ cm}$**",
              "walkthrough": "Because we are given all three sides and no angles, **Heron's formula** is the fastest route to the area, which then unlocks both $r$ and $R$ directly.\nFirst compute the semi-perimeter: $s = \\frac{13 + 14 + 15}{2} = \\frac{42}{2} = 21\\text{ cm}$. Next subtract each side from $s$: $s - a = 21 - 13 = 8$, $s - b = 21 - 14 = 7$, and $s - c = 21 - 15 = 6$. Multiplying all four factors gives $21 \\times 8 \\times 7 \\times 6 = 7{,}056$, so $A = \\sqrt{7{,}056} = 84\\text{ cm}^2$.\nNow compute both circle radii from $A = 84$: the inradius is $r = \\frac{A}{s} = \\frac{84}{21} = 4.0\\text{ cm}$, and the circumradius is $R = \\frac{abc}{4A} = \\frac{13 \\times 14 \\times 15}{4 \\times 84} = \\frac{2{,}730}{336} = 8.125\\text{ cm}$."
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
                  "length of the side being **bisected** (this is always the side that gets the minus sign)"
                ],
                [
                  "$a, b$",
                  "lengths of the other two sides meeting at vertex $C$"
                ]
              ],
              "steps": [
                "Identify which side $c$ the median cuts in half (for example, the problem may specify the 'longest side').",
                "Double the squares of the other two sides ($2a^2 + 2b^2$) and **subtract** the square of the bisected side ($-c^2$).",
                "Take the square root and divide by $2$ to get the exact median length."
              ],
              "variations": [
                "**Centroid $2:1$ split:** The centroid cuts every median into a $2:1$ ratio—it lies two-thirds of the way from the vertex to the opposite midpoint.",
                "**Right triangle shortcut:** The median drawn to the hypotenuse $c$ of any right triangle equals exact half the hypotenuse ($m_c = c/2 = R$).",
                "**Equal-area split:** Any median divides a triangle into two smaller triangles that have the exact same area (same base half and same height)."
              ],
              "example": "In a triangular lot with sides $130\\text{ m}$, $180\\text{ m}$, and $190\\text{ m}$, the median to the longest side sets $c = 190$, $a = 130$, and $b = 180$. Computing inside the radical gives $2(130^2) + 2(180^2) - 190^2 = 33{,}800 + 64{,}800 - 36{,}100 = 62{,}500$, so $m_c = \\frac{1}{2}\\sqrt{62{,}500} = \\frac{250}{2} = 125\\text{ m}$.",
              "trap": "Always place the **bisected** side $c$ after the minus sign. Swapping $c$ with $a$ or $b$ computes the median to one of the other two sides instead.",
              "problem": "A triangular lot has sides $130, 180,$ and $190\\text{ m}$. Find the length of the median drawn to the longest side.",
              "answer": "**$125\\text{ m}$**",
              "walkthrough": "Because the question asks for the median to the **longest side**, set the bisected side to $c = 190\\text{ m}$ (the term that gets subtracted), and assign the other two sides as $a = 130\\text{ m}$ and $b = 180\\text{ m}$.\nSubstitute into Apollonius's formula $m_c = \\frac{1}{2}\\sqrt{2a^2 + 2b^2 - c^2}$ and evaluate each squared piece: $2a^2 = 2(130)^2 = 2(16{,}900) = 33{,}800$, $2b^2 = 2(180)^2 = 2(32{,}400) = 64{,}800$, and $c^2 = 190^2 = 36{,}100$.\nCombine those three numbers inside the square root: $33{,}800 + 64{,}800 - 36{,}100 = 98{,}600 - 36{,}100 = 62{,}500$. Since $\\sqrt{62{,}500} = 250$, dividing by $2$ gives $m_c = \\frac{250}{2} = 125\\text{ m}$."
            },
            {
              "label": "Regular Polygons, Diagonals & Circle Segment Theorems",
              "eq": "\\begin{aligned} D &= \\frac{n(n - 3)}{2}, \\quad \\theta_{\\text{int}} = \\frac{(n - 2)180^\\circ}{n} \\\\ s &= r\\theta_{\\text{rad}}, \\quad a \\cdot b = c \\cdot d \\end{aligned}",
              "vars": [
                [
                  "$n, D$",
                  "number of polygon sides and total count of diagonals connecting non-adjacent vertices"
                ],
                [
                  "$\\theta_{\\text{int}}$",
                  "each interior angle of a regular $n$-gon (each exterior angle is $360^\\circ/n$)"
                ],
                [
                  "$s, r, \\theta_{\\text{rad}}$",
                  "circular arc length, circle radius, and central angle measured strictly in **radians**"
                ],
                [
                  "$a, b, c, d$",
                  "the two pieces of each chord when two chords cross inside a circle ($a \\cdot b = c \\cdot d$)"
                ]
              ],
              "steps": [
                "For polygon diagonals, multiply $n(n - 3)$ (each of the $n$ vertices connects to $n - 3$ non-adjacent vertices) and divide by $2$ so each diagonal is not counted twice.",
                "For circular arcs and sectors, convert any angle from degrees to radians ($\\times \\pi/180$) before applying $s = r\\theta$ or sector area $A_{\\text{sec}} = \\frac{1}{2}r^2\\theta$.",
                "For two intersecting chords inside a circle, set the product of the two segments of the first chord equal to the product of the two segments of the second chord ($ab = cd$)."
              ],
              "variations": [
                "**Secant-tangent theorem (from an exterior point):** The square of the tangent segment equals the **whole** secant length multiplied by its **external** part.",
                "**Two secants from an exterior point:** $(\\text{whole}_1)(\\text{external}_1) = (\\text{whole}_2)(\\text{external}_2)$.",
                "**Common chord of two intersecting circles:** Draw the line connecting the two centers (distance $d$). The common chord crosses that center line at $90^\\circ$ and is cut into two equal halves, letting you apply the Pythagorean theorem on each half."
              ],
              "example": "A regular $20$-sided polygon has $D = \\frac{20(20 - 3)}{2} = \\frac{340}{2} = 170$ diagonals, and each interior angle measures $\\frac{(20 - 2)180^\\circ}{20} = \\frac{3{,}240^\\circ}{20} = 162^\\circ$. Inside a circle, if two chords intersect with pieces $4$ and $9$ on one chord and $6$ and $x$ on the other, $4(9) = 6x$ gives $36 = 6x$, so $x = 6$.",
              "trap": "In both secant theorems, always multiply the **WHOLE** secant (internal chord plus external segment) by the **EXTERNAL** segment—never multiply the internal chord alone by the external segment.",
              "problem": "How many diagonals does a $20$-sided polygon have, and what is each interior angle if it is regular?",
              "answer": "**$170$ diagonals**, **$162^\\circ$** each",
              "walkthrough": "Start with the diagonal count for an $n$-sided polygon where $n = 20$. From any single vertex, you cannot draw a diagonal to itself or to its two immediate neighbors, leaving $n - 3 = 17$ choices. Across all $20$ vertices that gives $20 \\times 17 = 340$ directed connections, and dividing by $2$ removes double-counting: $D = \\frac{20(20 - 3)}{2} = \\frac{340}{2} = 170$ diagonals.\nNext, find each interior angle of a regular $20$-gon. The sum of all interior angles is $(n - 2)180^\\circ = (20 - 2)180^\\circ = 18 \\times 180^\\circ = 3{,}240^\\circ$. Dividing equally among all $20$ vertices gives $\\theta_{\\text{int}} = \\frac{3{,}240^\\circ}{20} = 162^\\circ$. (Quick check: each exterior angle is $360^\\circ / 20 = 18^\\circ$, and $180^\\circ - 18^\\circ = 162^\\circ$.)"
            },
            {
              "label": "Annulus (Circular Ring) & Reflex Angle",
              "eq": "\\begin{aligned} A_{\\text{annulus}} &= \\pi(R^2 - r^2) = \\pi(R - r)(R + r) \\\\ 180^\\circ &< \\theta_{\\text{reflex}} < 360^\\circ \\quad (\\pi < \\theta_{\\text{reflex}} < 2\\pi) \\\\ \\theta_{\\text{reflex}} &= 360^\\circ - \\theta_{\\text{small}} \\end{aligned}",
              "vars": [
                [
                  "$R, r$",
                  "outer radius and inner hole radius of two concentric circles forming a flat ring (annulus), with $R > r$"
                ],
                [
                  "$A_{\\text{annulus}}$",
                  "shaded ring area left after punching the inner circle out of the outer circle"
                ],
                [
                  "$\\theta_{\\text{reflex}}$",
                  "angle strictly larger than a straight line ($180^\\circ$) and strictly smaller than a full turn ($360^\\circ$)"
                ]
              ],
              "steps": [
                "Think of an **annulus** as a flat washer or donut slice (**analogy** for intuition, not a literal proof): compute the big outer disk area $\\pi R^2$, subtract the punched-out hole $\\pi r^2$, and factor as $\\pi(R^2 - r^2)$ (never square the difference!).",
                "If a problem gives a **chord of the outer circle tangent to the inner circle** (length $L$), form the right triangle with hypotenuse $R$, leg $r$, and half-chord $L/2$: $R^2 - r^2 = (L/2)^2$, giving the clever shortcut $A = \\pi(L/2)^2$!",
                "To find a **reflex angle** around a vertex or circle center, subtract the smaller interior angle ($\\theta_{\\text{small}}$) from one complete revolution: $360^\\circ - \\theta_{\\text{small}}$ (or $2\\pi - \\theta_{\\text{small}}$ in radians)."
              ],
              "variations": [
                "**Mean-circumference view:** Factoring $\\pi(R^2 - r^2) = 2\\pi\\left(\\frac{R + r}{2}\\right)(R - r)$ writes the annulus area as average circumference times ring thickness—matching Pappus's volume/area idea.",
                "**Angle classification ladder:** Acute ($0^\\circ < \\theta < 90^\\circ$), Right ($90^\\circ$), Obtuse ($90^\\circ < \\theta < 180^\\circ$), Straight ($180^\\circ$), **Reflex** ($180^\\circ < \\theta < 360^\\circ$), and Full/Perigon ($360^\\circ$).",
                "**Watch the chord-tangent shortcut:** When only the tangent chord length $L$ is given, you do NOT need $R$ or $r$ separately because $R^2 - r^2$ already equals $(L/2)^2$."
              ],
              "example": "A circular washer with outer radius $R = 10\\text{ cm}$ and inner radius $r = 6\\text{ cm}$ has ring area $A = \\pi(10^2 - 6^2) = \\pi(100 - 36) = 64\\pi \\approx 201.06\\text{ cm}^2$. If a sector cut subtends an acute angle of $70^\\circ$, the remaining reflex angle is $360^\\circ - 70^\\circ = 290^\\circ = \\frac{29\\pi}{18}\\text{ rad} \\approx 5.0615\\text{ rad}$.",
              "trap": "Never write the annulus area as $\\pi(R - r)^2$! Subtracting radii before squaring shrinks the answer wildly (giving $16\\pi$ instead of $64\\pi$ for $R = 10, r = 6$). Always square each radius first: $\\pi(R^2 - r^2)$.",
              "problem": "A circular concrete washer (annulus) has outer radius $R = 10\\text{ cm}$ and inner hole radius $r = 6\\text{ cm}$. Find its cross-sectional ring area, and if a radial cut subtends an interior acute angle of $70^\\circ$, find the corresponding reflex angle in both degrees and radians.",
              "answer": "**$64\\pi \\approx 201.06\\text{ cm}^2$**; reflex angle **$290^\\circ = \\dfrac{29\\pi}{18}\\text{ rad} \\approx 5.0615\\text{ rad}$**.",
              "walkthrough": "Part 1 (Annulus area): Start with the outer circle minus the concentric inner hole: $A = \\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$. Substitute $R = 10\\text{ cm}$ and $r = 6\\text{ cm}$: $R^2 = 100\\text{ cm}^2$ and $r^2 = 36\\text{ cm}^2$, so $R^2 - r^2 = 100 - 36 = 64\\text{ cm}^2$. Multiplying by $\\pi$ yields $A = 64\\pi \\approx 201.06\\text{ cm}^2$. (Factor check: $(10 - 6)(10 + 6) = 4 \\times 16 = 64$.)\nPart 2 (Reflex angle): A reflex angle sits strictly between $180^\\circ$ and $360^\\circ$ (the larger 'outside' sweep around the same vertex). Subtract the given $70^\\circ$ interior angle from a full circle: $\\theta_{\\text{reflex}} = 360^\\circ - 70^\\circ = 290^\\circ$, which clearly lies in $(180^\\circ, 360^\\circ)$. Convert to radians by multiplying by $\\frac{\\pi}{180^\\circ}$: $290 \\times \\frac{\\pi}{180} = \\frac{29\\pi}{18}\\text{ rad} \\approx 5.0615\\text{ rad}$."
            },
            {
              "label": "Cyclic Quadrilateral: Opposite Angles, Brahmagupta & Ptolemy",
              "eq": "\\begin{aligned} \\angle A + \\angle C &= \\angle B + \\angle D = 180^\\circ \\\\ A &= \\sqrt{(s - a)(s - b)(s - c)(s - d)}, \\quad s = \\frac{a + b + c + d}{2} \\\\ AC \\cdot BD &= AB \\cdot CD + BC \\cdot DA = ac + bd \\end{aligned}",
              "vars": [
                [
                  "$a, b, c, d$",
                  "four consecutive side lengths around the circle in cyclic order ($AB = a, BC = b, CD = c, DA = d$), so opposite pairs are $(a, c)$ and $(b, d)$"
                ],
                [
                  "$s$",
                  "semiperimeter equal to half the total perimeter"
                ],
                [
                  "$AC, BD$",
                  "the two interior diagonals of the inscribed quadrilateral $ABCD$"
                ]
              ],
              "steps": [
                "First verify the quadrilateral is **cyclic** (all four vertices lie on a single circle, equivalently opposite interior angles add to **$180^\\circ$**). Do NOT apply Brahmagupta or Ptolemy to a non-cyclic quadrilateral.",
                "To compute area from the four sides alone, find the semiperimeter $s = (a + b + c + d)/2$ and plug directly into **Brahmagupta's formula** (the 4-sided cousin of Heron's formula).",
                "To connect diagonals and sides, use **Ptolemy's theorem**: the product of the **two diagonals** equals the sum of the products of the **two pairs of opposite sides** ($AC \\cdot BD = ac + bd$)."
              ],
              "variations": [
                "**Notation check on Ptolemy's theorem:** In cyclic order $A\\text{-}B\\text{-}C\\text{-}D$, opposite side pairs are $(a, c)$ and $(b, d)$, giving $AC \\cdot BD = ac + bd$. Some board reviewers label the two opposite pairs directly as $(a, b)$ and $(c, d)$, writing $AC \\cdot BD = ab + cd$—always anchor your memory to the words **'opposite sides'**, never raw letters!",
                "**General (non-cyclic) quadrilateral area (Bretschneider's formula):** If opposite angles are NOT supplementary, let $\\theta = (\\angle A + \\angle C)/2$: $A = \\sqrt{(s-a)(s-b)(s-c)(s-d) - abcd\\cos^2\\theta}$. Notice that when $\\angle A + \\angle C = 180^\\circ$, $\\cos 90^\\circ = 0$ and it collapses cleanly to Brahmagupta.",
                "**Circumradius ($R$) of a cyclic quadrilateral (Parameshvara's formula):** $R = \\frac{\\sqrt{(ab + cd)(ac + bd)(ad + bc)}}{4A}$—useful when a circle encloses four known chord sides."
              ],
              "example": "Two right triangles $(7, 24, 25)$ and $(15, 20, 25)$ share diameter $AC = 25\\text{ cm}$, forming a cyclic quadrilateral with consecutive sides $a = 7, b = 24, c = 20, d = 15\\text{ cm}$. Then $s = (7 + 24 + 20 + 15)/2 = 33\\text{ cm}$, Brahmagupta gives $A = \\sqrt{26 \\times 9 \\times 13 \\times 18} = \\sqrt{54{,}756} = 234\\text{ cm}^2$, and Ptolemy gives $25 \\cdot BD = 7(20) + 24(15) = 500 \\implies BD = 20\\text{ cm}$.",
              "trap": "In Ptolemy's theorem, always multiply **opposite** sides together—never adjacent sides! And verify opposite angles sum to $180^\\circ$ before applying Brahmagupta; on a non-cyclic rhombus, Brahmagupta wildly overestimates the area because it omits the $-abcd\\cos^2\\theta$ term.",
              "problem": "Cyclic quadrilateral $ABCD$ is inscribed in a circle of diameter $AC = 25\\text{ cm}$, with consecutive sides $a = AB = 7\\text{ cm}$, $b = BC = 24\\text{ cm}$, $c = CD = 20\\text{ cm}$, and $d = DA = 15\\text{ cm}$ (so $\\angle B = \\angle D = 90^\\circ$). Find its area using Brahmagupta's formula and the length of the second diagonal $BD$ using Ptolemy's theorem.",
              "answer": "Area **$234\\text{ cm}^2$**; diagonal **$BD = 20\\text{ cm}$**.",
              "walkthrough": "First confirm the quadrilateral is cyclic: opposite angles $\\angle B = 90^\\circ$ and $\\angle D = 90^\\circ$ sum to $180^\\circ$, so all four vertices sit on the circle of diameter $AC = 25\\text{ cm}$.\nStep 1 (Brahmagupta's area): Compute the semiperimeter $s = \\frac{7 + 24 + 20 + 15}{2} = \\frac{66}{2} = 33\\text{ cm}$. Next compute the four differences: $s - a = 33 - 7 = 26$, $s - b = 33 - 24 = 9$, $s - c = 33 - 20 = 13$, and $s - d = 33 - 15 = 18$. Multiply them: $26 \\times 9 \\times 13 \\times 18 = (2 \\times 13)(9)(13)(2 \\times 9) = 2^2 \\times 9^2 \\times 13^2 = (2 \\times 9 \\times 13)^2 = 234^2 = 54{,}756$. Taking the square root gives **$A = 234\\text{ cm}^2$**. (Cross-check via the two right triangles: $\\frac{1}{2}(7)(24) + \\frac{1}{2}(15)(20) = 84 + 150 = 234\\text{ cm}^2$—exact match!)\nStep 2 (Ptolemy's theorem): Opposite side pairs are $(a, c) = (7, 20)$ and $(b, d) = (24, 15)$. Setting $AC \\cdot BD = ac + bd$ gives $25 \\cdot BD = (7)(20) + (24)(15) = 140 + 360 = 500$. Dividing by $25$ yields **$BD = \\frac{500}{25} = 20\\text{ cm}$**."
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
              "Equidistant from all 3 **vertices**; center of the circumscribed circle (radius $R$). Can lie outside obtuse triangles."
            ],
            [
              "**Incenter**",
              "3 **Angle Bisectors**",
              "Equidistant from all 3 **sides**; center of the inscribed circle (radius $r$). Always lies strictly inside the triangle."
            ],
            [
              "**Centroid**",
              "3 **Medians** (vertex to midpoint)",
              "Exact center of mass (balance point); divides every median in a **$2:1$** ratio from vertex to opposite midpoint."
            ],
            [
              "**Orthocenter**",
              "3 **Altitudes** (perpendicular heights)",
              "**Ortho** means right angle ($90^\\circ$). Lies at the $90^\\circ$ vertex in a right triangle, and outside in an obtuse triangle."
            ]
          ],
          "problem": "Match each triangle center to its defining lines: **Circumcenter**, **Incenter**, **Centroid**, and **Orthocenter**.",
          "answer": "**Circumcenter** = perpendicular bisectors; **Incenter** = angle bisectors; **Centroid** = medians; **Orthocenter** = altitudes.",
          "walkthrough": "Each triangle center is easiest to remember by what it measures geometrically.\nThe **Circumcenter** must sit at equal distance from all three vertices so the circumscribed circle (radius $R$) passes through them; the set of points equidistant from two endpoints is the **perpendicular bisector** of that side. The **Incenter** must sit at equal distance from all three sides so the inscribed circle (radius $r$) touches each side; the points equidistant from two intersecting sides lie on the **angle bisector**.\nThe **Centroid** is the physical balance point where the three **medians** (vertex-to-midpoint lines) meet, dividing each median in a $2:1$ ratio. Finally, the **Orthocenter** comes from the Greek root 'ortho' meaning right angle, so it is the intersection of the three perpendicular **altitudes**."
        },
        {
          "type": "concept",
          "title": "Solid Geometry: Prisms, Cones, Frustums, Spheres & Prismatoids",
          "body": "Every straight-walled solid (a prism or cylinder) has volume **$B h$**—its base area multiplied by its perpendicular height. Every pointed solid (a pyramid or cone) holds exactly **one-third** of that enclosing prism or cylinder: **$\\frac{1}{3}B h$**.",
          "diagram": {
            "id": "math-solid-geometry",
            "caption": "Side-by-side comparison of a right circular cylinder, right circular cone (showing perpendicular height $h$ versus slant height $\\ell$), and sphere—with matching radius $r$ and height $h = 2r$, their Cone : Sphere : Cylinder volume ratio is exactly $1 : 2 : 3$."
          },
          "formulas": [
            {
              "label": "Prisms, Cylinders, Pyramids & Cones",
              "eq": "\\begin{aligned} V_{\\text{prism/cyl}} &= B h, \\quad V_{\\text{pyr/cone}} = \\frac{1}{3} B h \\\\ L_{\\text{cyl}} &= 2\\pi r h, \\quad L_{\\text{cone}} = \\pi r \\ell \\end{aligned}",
              "vars": [
                [
                  "$B, h$",
                  "base area and **perpendicular** height (altitude)"
                ],
                [
                  "$r, \\ell$",
                  "base radius and **slant height** ($\\ell = \\sqrt{r^2 + h^2}$ for a right circular cone)"
                ],
                [
                  "$L$",
                  "lateral (side-wall) surface area, excluding the flat base or top"
                ]
              ],
              "steps": [
                "Check whether the solid rises straight up with identical cross-sections ($V = Bh$) or tapers smoothly to a single apex ($V = \\frac{1}{3}Bh$).",
                "Always use the **perpendicular** height $h$ for volume, and use the **slant** height $\\ell = \\sqrt{r^2 + h^2}$ for the curved wall of a cone.",
                "Include the flat base area(s) only when the question explicitly asks for **total surface area (TSA)** rather than lateral area."
              ],
              "variations": [
                "**Cone-to-cylinder volume ratio:** When a cone and cylinder share the same base radius and height, $V_{\\text{cone}} : V_{\\text{cyl}} = 1 : 3$.",
                "**Cone rolled from a circular sector (radius $R_s$, angle $\\theta$):** The sector's radius becomes the cone's **slant height** ($\\ell = R_s$), and the sector's curved arc becomes the cone's base circumference ($2\\pi r = R_s \\theta_{\\text{rad}}$).",
                "**Uniform scaling law:** Scaling every linear dimension of a solid by a factor $k$ scales all surface areas by $k^2$ and volume by $k^3$ (for example, raising a cube's edge by $+1\\%$ raises its volume by $1.01^3 - 1 = +3.03\\%$)."
              ],
              "example": "For a right circular cylinder and cone with $r = 3\\text{ cm}$ and vertical height $h = 4\\text{ cm}$, the slant height is $\\ell = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$. The cylinder volume is $\\pi(3^2)(4) = 36\\pi \\approx 113.10\\text{ cm}^3$, the cone volume is one-third of that ($12\\pi \\approx 37.70\\text{ cm}^3$), and the cone's lateral surface area is $\\pi(3)(5) = 15\\pi \\approx 47.12\\text{ cm}^2$.",
              "trap": "Never plug the slant height $\\ell$ into the volume formula, and never plug the vertical height $h$ into the cone's lateral surface area formula $\\pi r \\ell$.",
              "problem": "For a right circular cone of radius $r = 3\\text{ cm}$ and vertical height $h = 4\\text{ cm}$, compute its volume and lateral surface area.",
              "answer": "Volume **$37.70\\text{ cm}^3$** ($12\\pi$); lateral area **$47.12\\text{ cm}^2$** ($15\\pi$).",
              "walkthrough": "First compute the cone's volume, which always uses the **perpendicular** height $h = 4\\text{ cm}$ and the circular base area $B = \\pi r^2$: $V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(3^2)(4) = \\frac{1}{3}\\pi(9)(4) = 12\\pi \\approx 37.70\\text{ cm}^3$.\nNext compute the lateral (curved side) surface area, which requires the **slant height** $\\ell$ running along the sloped wall from rim to tip. Because $r$, $h$, and $\\ell$ form a right triangle, the Pythagorean theorem gives $\\ell = \\sqrt{r^2 + h^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\text{ cm}$.\nSubstitute $r = 3\\text{ cm}$ and $\\ell = 5\\text{ cm}$ into the lateral area formula: $L = \\pi r \\ell = \\pi(3)(5) = 15\\pi \\approx 47.12\\text{ cm}^2$."
            },
            {
              "label": "Frustum of a Pyramid or Right Circular Cone",
              "eq": "\\begin{aligned} V &= \\frac{h}{3}\\left(B_1 + B_2 + \\sqrt{B_1 B_2}\\right) \\\\ V_{\\text{cone}} &= \\frac{\\pi h}{3}(R^2 + r^2 + Rr) \\\\ L_{\\text{cone}} &= \\pi(R + r)\\ell \\end{aligned}",
              "vars": [
                [
                  "$B_1, B_2$",
                  "areas of the two parallel flat bases (bottom and top)"
                ],
                [
                  "$R, r$",
                  "bottom radius and top radius of a conical frustum"
                ],
                [
                  "$h, \\ell$",
                  "vertical height between bases and slant height $\\ell = \\sqrt{h^2 + (R - r)^2}$"
                ]
              ],
              "steps": [
                "Identify both parallel base areas $B_1$ and $B_2$ (or both radii $R$ and $r$ for a circular cone frustum).",
                "Form the sum $B_1 + B_2 + \\sqrt{B_1 B_2}$ (or $R^2 + r^2 + Rr$) and multiply by $h/3$ (or $\\pi h/3$) to get the volume.",
                "For the lateral area of a conical frustum, compute the slant height $\\ell = \\sqrt{h^2 + (R - r)^2}$ first using the **difference** of radii, then multiply $\\pi(R + r)\\ell$."
              ],
              "variations": [
                "**Regular pyramid frustum lateral area:** Multiply the average of the two base perimeters by the slant height: $L = \\frac{1}{2}(P_1 + P_2)\\ell$.",
                "**Built-in sanity check:** Setting the top radius $r = 0$ turns the frustum back into a full cone, and $\\frac{\\pi h}{3}(R^2 + 0 + 0) = \\frac{1}{3}\\pi R^2 h$ matches identically.",
                "**Total surface area (TSA):** Add both flat circular caps to the lateral wall: $\\text{TSA} = \\pi(R + r)\\ell + \\pi R^2 + \\pi r^2$."
              ],
              "example": "A conical frustum with $R = 6\\text{ cm}$, $r = 3\\text{ cm}$, and vertical height $h = 4\\text{ cm}$ has radial difference $R - r = 3\\text{ cm}$, giving slant height $\\ell = \\sqrt{4^2 + 3^2} = 5\\text{ cm}$. Its volume is $V = \\frac{\\pi(4)}{3}(6^2 + 3^2 + 6 \\cdot 3) = \\frac{4\\pi}{3}(63) = 84\\pi \\approx 263.89\\text{ cm}^3$, and its lateral area is $L = \\pi(6 + 3)(5) = 45\\pi \\approx 141.37\\text{ cm}^2$.",
              "trap": "Inside the slant-height formula $\\ell = \\sqrt{h^2 + (R - r)^2}$, use the **difference** $(R - r)$ because the wall only slopes horizontally by the overhang between the larger and smaller base—never use $(R + r)$ inside the square root.",
              "problem": "A conical frustum has $R = 6\\text{ cm}, r = 3\\text{ cm},$ and vertical height $h = 4\\text{ cm}$. Compute its volume and lateral surface area.",
              "answer": "Volume **$84\\pi \\approx 263.89\\text{ cm}^3$**; lateral area **$45\\pi \\approx 141.37\\text{ cm}^2$**.",
              "walkthrough": "For volume, substitute $R = 6\\text{ cm}$, $r = 3\\text{ cm}$, and $h = 4\\text{ cm}$ directly into the conical frustum formula $V = \\frac{\\pi h}{3}(R^2 + r^2 + Rr)$:\nFirst evaluate the bracket: $R^2 + r^2 + Rr = 6^2 + 3^2 + (6)(3) = 36 + 9 + 18 = 63$. Multiply by $\\frac{4\\pi}{3}$: since $63 / 3 = 21$, we obtain $V = 4\\pi(21) = 84\\pi \\approx 263.89\\text{ cm}^3$.\nFor lateral surface area, first find the slant height $\\ell$ from the right triangle formed by vertical height $h = 4$ and horizontal overhang $R - r = 6 - 3 = 3$: $\\ell = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = 5\\text{ cm}$.\nNow substitute into $L = \\pi(R + r)\\ell$: $L = \\pi(6 + 3)(5) = \\pi(9)(5) = 45\\pi \\approx 141.37\\text{ cm}^2$."
            },
            {
              "label": "Sphere, Spherical Zone & Spherical Segment",
              "eq": "\\begin{aligned} V &= \\frac{4}{3}\\pi R^3, \\quad S = 4\\pi R^2 \\\\ A_{\\text{zone}} &= 2\\pi R h, \\quad V_{\\text{seg}} = \\frac{\\pi h^2}{3}(3R - h) \\end{aligned}",
              "vars": [
                [
                  "$R$",
                  "radius of the sphere (if a **diameter** $D$ is given, divide by $2$ immediately)"
                ],
                [
                  "$h$",
                  "vertical height (thickness or liquid depth) of the spherical cap or zone"
                ],
                [
                  "$A_{\\text{zone}}, V_{\\text{seg}}$",
                  "curved band surface area (which depends only on $R$ and $h$) and volume of a one-base spherical cap"
                ]
              ],
              "steps": [
                "Check whether the problem gives radius $R$ or diameter $D$; if diameter is given, cut it in half right away so $R = D/2$.",
                "For a full sphere, compute $S = 4\\pi R^2$ (exactly four times the area of its equatorial great circle) and $V = \\frac{4}{3}\\pi R^3$.",
                "For liquid filling a spherical tank to depth $h$, use $A_{\\text{zone}} = 2\\pi R h$ for the wetted curved wall and $V_{\\text{seg}} = \\frac{\\pi h^2}{3}(3R - h)$ for the liquid volume."
              ],
              "variations": [
                "**Two-base spherical segment** (flat top radius $a$, flat bottom radius $b$, thickness $h$): $V = \\frac{\\pi h}{6}(3a^2 + 3b^2 + h^2)$.",
                "**Spherical sector (a cap joined to a cone reaching the sphere's center):** $V = \\frac{2}{3}\\pi R^2 h$.",
                "**Equatorial great-circle fact:** A sphere's total surface area $4\\pi R^2$ is always exactly **$4$ times** the area of its largest circular slice ($\\pi R^2$)."
              ],
              "example": "A spherical tank of diameter $4\\text{ m}$ has radius $R = 2\\text{ m}$ and full volume $\\frac{4}{3}\\pi(2^3) = \\frac{32\\pi}{3} \\approx 33.51\\text{ m}^3$. When filled to water depth $h = 1\\text{ m}$, the wetted curved wall area is $A_{\\text{zone}} = 2\\pi(2)(1) = 4\\pi \\approx 12.57\\text{ m}^2$, and the water volume is $V_{\\text{seg}} = \\frac{\\pi(1^2)}{3}[3(2) - 1] = \\frac{5\\pi}{3} \\approx 5.24\\text{ m}^3$.",
              "trap": "The curved zone area $2\\pi R h$ counts ONLY the curved spherical shell—it does NOT include the flat circular water surface or cap lid. Add $\\pi a^2$ only if asked for total surface area of a solid cap.",
              "problem": "A spherical tank of diameter $4\\text{ m}$ is filled to depth $h = 1\\text{ m}$. Find the wetted curved zone area and the water volume.",
              "answer": "Zone area **$12.57\\text{ m}^2$** ($4\\pi$); water volume **$5.24\\text{ m}^3$** ($5\\pi/3$).",
              "walkthrough": "First convert the given diameter into radius so every formula uses $R$: since $D = 4\\text{ m}$, the sphere's radius is $R = \\frac{4}{2} = 2\\text{ m}$, and the water depth is $h = 1\\text{ m}$.\nTo find the wetted curved inner surface area, substitute $R = 2\\text{ m}$ and $h = 1\\text{ m}$ into the spherical zone formula: $A_{\\text{zone}} = 2\\pi R h = 2\\pi(2)(1) = 4\\pi \\approx 12.57\\text{ m}^2$.\nTo find the water volume, recognize that liquid resting in the bottom of a sphere forms a one-base spherical segment of height $h = 1\\text{ m}$. Substituting $R = 2$ and $h = 1$ gives $V_{\\text{seg}} = \\frac{\\pi h^2}{3}(3R - h) = \\frac{\\pi(1^2)}{3}[3(2) - 1] = \\frac{\\pi}{3}(5) = \\frac{5\\pi}{3} \\approx 5.24\\text{ m}^3$."
            },
            {
              "label": "Prismatoid Formula (Universal Volume Formula)",
              "eq": "V = \\frac{L}{6}\\left(A_1 + 4A_m + A_2\\right)",
              "vars": [
                [
                  "$L$",
                  "perpendicular length or height between the two parallel end faces"
                ],
                [
                  "$A_1, A_2$",
                  "cross-sectional areas of the two parallel ends (a sharp vertex point simply has area $0$)"
                ],
                [
                  "$A_m$",
                  "cross-sectional area of the slice taken **exactly halfway** between the two ends"
                ]
              ],
              "steps": [
                "Compute both parallel end areas $A_1$ and $A_2$ (if one end tapers to a single point or edge, its area is $0$).",
                "Find the linear dimensions at the exact midpoint by averaging the matching end dimensions, and compute the midsection area $A_m$ from those midpoint dimensions.",
                "Substitute $L$, $A_1$, $A_m$, and $A_2$ into $V = \\frac{L}{6}(A_1 + 4A_m + A_2)$—the exact 3D counterpart of Simpson's 1/3 Rule."
              ],
              "variations": [
                "**Why it is called universal:** The prismatoid formula gives the EXACT volume—not just an approximation—for prisms, cylinders, pyramids, cones, frustums, spheres, wedges, and ellipsoids.",
                "**Midsection area warning:** $A_m$ is almost NEVER the average $(A_1 + A_2)/2$. For a conical frustum, the midpoint radius is $r_m = (R + r)/2$, so $A_m = \\pi[(R + r)/2]^2$."
              ],
              "example": "An earthwork prismatoid of length $L = 6\\text{ m}$ has end areas $A_1 = 10\\text{ m}^2$ and $A_2 = 26\\text{ m}^2$ and midsection area $A_m = 16\\text{ m}^2$. Weighting the midsection by $4$ gives $V = \\frac{6}{6}[10 + 4(16) + 26] = 1(10 + 64 + 26) = 100\\text{ m}^3$.",
              "trap": "Never compute $A_m$ by averaging the two end areas $(A_1 + A_2)/2$! Always average the **linear dimensions** (radii, widths, heights) at the midpoint first, and then compute the area $A_m$.",
              "problem": "An earthwork solid of length $L = 6\\text{ m}$ has end areas $A_1 = 10\\text{ m}^2, A_2 = 26\\text{ m}^2$ and midsection area $A_m = 16\\text{ m}^2$. Compute its exact volume.",
              "answer": "**$100\\text{ m}^3$**",
              "walkthrough": "Because we are given both parallel end cross-sectional areas and the exact midsection area halfway along the solid's length, the **prismatoid formula** $V = \\frac{L}{6}(A_1 + 4A_m + A_2)$ gives the exact volume directly.\nSubstitute $L = 6\\text{ m}$, $A_1 = 10\\text{ m}^2$, $A_m = 16\\text{ m}^2$, and $A_2 = 26\\text{ m}^2$. First compute the weighted midsection term: $4A_m = 4 \\times 16 = 64\\text{ m}^2$. Next sum all three terms inside the parentheses: $10 + 64 + 26 = 100\\text{ m}^2$.\nFinally multiply by $\\frac{L}{6} = \\frac{6}{6} = 1\\text{ m}$, giving $V = 1 \\times 100 = 100\\text{ m}^3$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "The Five Regular Polyhedra (Platonic Solids) & Euler's Formula ($V - E + F = 2$)",
          "headers": [
            "Platonic Solid",
            "Face Shape ($p$ sides)",
            "Faces ($F$)",
            "Edges ($E$)",
            "Vertices ($V$)",
            "Euler Check ($V - E + F$)"
          ],
          "rows": [
            [
              "**Tetrahedron**",
              "Equilateral triangle ($3$)",
              "$4$",
              "$6$",
              "$4$",
              "$4 - 6 + 4 = 2$"
            ],
            [
              "**Cube (Hexahedron)**",
              "Square ($4$)",
              "$6$",
              "$12$",
              "$8$",
              "$8 - 12 + 6 = 2$"
            ],
            [
              "**Octahedron**",
              "Equilateral triangle ($3$)",
              "$8$",
              "$12$",
              "$6$",
              "$6 - 12 + 8 = 2$"
            ],
            [
              "**Dodecahedron**",
              "Regular pentagon ($5$)",
              "$12$",
              "$30$",
              "$20$",
              "$20 - 30 + 12 = 2$"
            ],
            [
              "**Icosahedron**",
              "Equilateral triangle ($3$)",
              "$20$",
              "$30$",
              "$12$",
              "$12 - 30 + 20 = 2$"
            ]
          ],
          "problem": "A regular dodecahedron has $F = 12$ congruent regular pentagonal faces ($5$ sides per face). Use edge double-counting and Euler's polyhedron formula $V - E + F = 2$ to compute its number of edges $E$ and vertices $V$.",
          "answer": "**$E = 30$ edges** and **$V = 20$ vertices**.",
          "walkthrough": "Only five convex polyhedra can be built from identical regular polygons meeting identically at every corner—the **Platonic solids** (memory order by face count: $4, 6, 8, 12, 20$).\nStep 1 (Find edges $E$ by double-counting): Each of the $F = 12$ pentagonal faces contributes $5$ face edges, giving $12 \\times 5 = 60$ face-side incidences. Because every edge on a closed solid is shared by **exactly $2$ neighboring faces**, divide by $2$: $E = \\frac{12 \\times 5}{2} = 30$ edges.\nStep 2 (Find vertices $V$ via Euler's formula): Every convex polyhedron obeys $V - E + F = 2$ (imagine the solid inflated like a balloon—an **analogy** only, not a formal proof—where the surface network always balances corners minus seams plus panels to $2$). Substitute $E = 30$ and $F = 12$: $V - 30 + 12 = 2 \\implies V - 18 = 2 \\implies V = 20$ vertices. (Notice the duality pair: Cube/Octahedron swap $F \\leftrightarrow V$ at $6 \\leftrightarrow 8$, and Dodecahedron/Icosahedron swap $F \\leftrightarrow V$ at $12 \\leftrightarrow 20$!)"
        }
      ]
    },
    {
      "id": "analytic-geom",
      "heading": "5. Analytic Geometry: Lines, Conic Sections & 3D Space",
      "lead": "Analytic geometry turns every geometric shape into an equation on an $(x, y)$ or $(x, y, z)$ coordinate grid so you can solve distances, tangents, foci, and angles using pure algebra.",
      "blocks": [
        {
          "type": "concept",
          "title": "Points, Segment Division, Extension & Straight Lines",
          "body": "Pay close attention to wording on segment division versus extension: moving a fraction $k$ of the way from $P_1$ to $P_2$ uses $P = P_1 + k(P_2 - P_1)$, whereas **extending a segment $m$ times its own length** beyond $P_2$ means you cover $1$ original length plus $m$ extra lengths, putting you at $k = m + 1$.",
          "formulas": [
            {
              "label": "Distance, Midpoint & Segment Division or Extension",
              "eq": "\\begin{aligned} d &= \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} \\\\ (x, y) &= \\big(x_1 + k(x_2 - x_1),\\; y_1 + k(y_2 - y_1)\\big) \\end{aligned}",
              "vars": [
                [
                  "$P_1(x_1, y_1), P_2(x_2, y_2)$",
                  "starting point and ending point of the directed line segment"
                ],
                [
                  "$k$",
                  "travel multiplier measured from $P_1$ toward $P_2$: midpoint uses $k = 1/2$; internal ratio $r_1 : r_2$ uses $k = \\frac{r_1}{r_1 + r_2}$; extending $m$ times its own length beyond $P_2$ uses $k = m + 1$"
                ]
              ],
              "steps": [
                "Compute the single directed step vector $(\\Delta x, \\Delta y) = (x_2 - x_1,\\; y_2 - y_1)$ from start to finish.",
                "For straight-line distance, apply the Pythagorean theorem: $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.",
                "For segment division or extension, multiply $(\\Delta x, \\Delta y)$ by the exact multiplier $k$ and add it to the starting coordinates $P_1$."
              ],
              "variations": [
                "**Midpoint shortcut ($k = 1/2$):** Average the $x$-coordinates and average the $y$-coordinates: $\\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)$.",
                "**Polygon area by coordinates (shoelace formula):** List the vertices in counterclockwise order and evaluate $A = \\frac{1}{2}\\left|\\sum (x_i y_{i+1} - y_i x_{i+1})\\right|$.",
                "**Extension sanity check:** Extending a segment $3$ times its own length beyond $P_2$ equals $1$ original segment plus $3$ additional segments, giving $4$ total lengths from $P_1$ ($k = 4$), which is equivalent to $P_2 + 3(\\Delta x, \\Delta y)$."
              ],
              "example": "The directed segment from $P_1(-1, 4)$ to $P_2(2, -2)$ has step vector $(\\Delta x, \\Delta y) = (2 - (-1),\\; -2 - 4) = (3, -6)$, so its length is $d = \\sqrt{3^2 + (-6)^2} = \\sqrt{45} \\approx 6.71$. Extending it **three times its own length** beyond $P_2$ uses $k = 1 + 3 = 4$, giving $(-1 + 4(3),\\; 4 + 4(-6)) = (-1 + 12,\\; 4 - 24) = (11, -20)$.",
              "trap": "Extending a segment **$3$ times its own length** beyond $P_2$ uses $k = 4$ measured from $P_1$ (or adds $3$ steps to $P_2$), NEVER $k = 3$ from $P_1$!",
              "problem": "The directed segment from $P_1(-1, 4)$ to $P_2(2, -2)$ is extended **three times its own length** beyond $P_2$. Find the terminal coordinates.",
              "answer": "**$(11, -20)$** ($k = 4$, NOT $k = 3$!)",
              "walkthrough": "First find the single directed step from the starting point $P_1(-1, 4)$ to the endpoint $P_2(2, -2)$: $\\Delta x = x_2 - x_1 = 2 - (-1) = 3$, and $\\Delta y = y_2 - y_1 = -2 - 4 = -6$.\nNext, interpret the wording carefully: extending the segment **three times its own length** beyond $P_2$ means we travel $1$ original length to reach $P_2$, plus $3$ extra lengths past $P_2$, for a total multiplier of $k = 1 + 3 = 4$ measured from $P_1$.\nSubstitute $k = 4$ into $(x, y) = (x_1 + k\\Delta x,\\; y_1 + k\\Delta y)$: $x = -1 + 4(3) = -1 + 12 = 11$, and $y = 4 + 4(-6) = 4 - 24 = -20$. Therefore, the terminal point is $(11, -20)$. (Checking from $P_2$ directly: $2 + 3(3) = 11$ and $-2 + 3(-6) = -20$, confirming the exact same point.)"
            },
            {
              "label": "Line Slope, Angle Between Lines & Point-to-Line Distance",
              "eq": "\\begin{aligned} \\tan\\theta &= \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right| \\\\ d &= \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}} \\end{aligned}",
              "vars": [
                [
                  "$m_1, m_2$",
                  "slopes of the two intersecting lines ($m = \\frac{y_2 - y_1}{x_2 - x_1} = -\\frac{A}{B}$)"
                ],
                [
                  "$\\theta$",
                  "acute angle between the two intersecting lines"
                ],
                [
                  "$Ax + By + C = 0$",
                  "general form of a straight line with zero on the right-hand side"
                ],
                [
                  "$d$",
                  "shortest (perpendicular) distance from external point $(x_1, y_1)$ to the line"
                ]
              ],
              "steps": [
                "Rewrite any line as $y = mx + b$ when you want its slope $m$, or move all terms to one side as $Ax + By + C = 0$ when computing distances.",
                "Remember that parallel lines share equal slopes ($m_1 = m_2$), while perpendicular lines have negative-reciprocal slopes ($m_1 m_2 = -1$).",
                "For point-to-line distance, plug the point $(x_1, y_1)$ into $|Ax + By + C|$ and divide by the normal length $\\sqrt{A^2 + B^2}$."
              ],
              "variations": [
                "**Distance between two parallel lines** $Ax + By + C_1 = 0$ and $Ax + By + C_2 = 0$: Make sure both lines have identical $A$ and $B$ first, then compute $d = \\frac{|C_2 - C_1|}{\\sqrt{A^2 + B^2}}$.",
                "**Intercept form:** Writing $\\frac{x}{a} + \\frac{y}{b} = 1$ displays the $x$-intercept $a$ and $y$-intercept $b$ immediately.",
                "**Fast parallel and perpendicular lines to $Ax + By + C = 0$:** Any parallel line keeps $Ax + By = k$; any perpendicular line swaps $A$ and $B$ and flips one sign to $Bx - Ay = k$."
              ],
              "example": "For two lines with slopes $m_1 = 1$ and $m_2 = 3$, the acute angle satisfies $\\tan\\theta = \\left|\\frac{3 - 1}{1 + (1)(3)}\\right| = \\frac{2}{4} = 0.5$, giving $\\theta = \\arctan(0.5) \\approx 26.57^\\circ$. For the perpendicular distance from $(2, 1)$ to $3x + 4y - 20 = 0$, substitute $(x_1, y_1) = (2, 1)$: $d = \\frac{|3(2) + 4(1) - 20|}{\\sqrt{3^2 + 4^2}} = \\frac{|-10|}{5} = 2.0$.",
              "trap": "Before applying $\\frac{|C_2 - C_1|}{\\sqrt{A^2 + B^2}}$ to two parallel lines, rescale one line if needed so BOTH equations share the exact same $A$ and $B$—for example, divide $6x - 4y + 2 = 0$ by $2$ to match $3x - 2y + C_1 = 0$.",
              "problem": "Find the acute angle between lines of slope $m_1 = 1$ and $m_2 = 3$, and the perpendicular distance from $(2, 1)$ to $3x + 4y - 20 = 0$.",
              "answer": "**$26.57^\\circ$** and **$d = 2.0$**",
              "walkthrough": "For the acute angle between the two lines, substitute $m_1 = 1$ and $m_2 = 3$ into $\\tan\\theta = \\left|\\frac{m_2 - m_1}{1 + m_1 m_2}\\right|$: the numerator is $3 - 1 = 2$ and the denominator is $1 + (1)(3) = 4$, giving $\\tan\\theta = \\frac{2}{4} = 0.5$. Taking the inverse tangent yields $\\theta = \\arctan(0.5) \\approx 26.57^\\circ$.\nFor the perpendicular distance from $(2, 1)$ to $3x + 4y - 20 = 0$, read $A = 3$, $B = 4$, and $C = -20$ (the line is already in standard form with zero on the right). The numerator is $|3(2) + 4(1) - 20| = |6 + 4 - 20| = |-10| = 10$, and the denominator is $\\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$. Dividing gives $d = \\frac{10}{5} = 2.0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Conic Sections: Circle, Parabola, Ellipse, Hyperbola & 3D Geometry",
          "body": "All four conic sections—circle, parabola, ellipse, and hyperbola—are unified by one single ratio called **eccentricity ($e$)**, defined as the distance from any point on the curve to its **focus** divided by its perpendicular distance to the fixed **directrix** line.",
          "diagram": {
            "id": "math-conic-sections",
            "caption": "Comparing the circle (e = 0), ellipse (0 < e < 1), parabola (e = 1), and hyperbola (e > 1) by eccentricity, foci, and asymptotes."
          },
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
                  "radius of the circle (tangent to the $y$-axis means $r = |h|$; tangent to the $x$-axis means $r = |k|$)"
                ],
                [
                  "$p$",
                  "signed focal distance from the parabola's vertex to its focus (and equal distance in the opposite direction to the directrix)"
                ],
                [
                  "$\\text{LR}$",
                  "latus rectum: the focal chord running parallel to the directrix, with full length $|4p|$"
                ]
              ],
              "steps": [
                "Complete the square on $x$ and $y$ to read the center or vertex $(h, k)$ directly (remember to flip the signs inside $(x - h)$ and $(y - k)$).",
                "For a parabola, look at which variable is **unsquared**—that axis sets the opening direction ($+4p$ opens right or up; $-4p$ opens left or down).",
                "Move distance $p$ inside the parabola from the vertex to reach the focus, and move distance $p$ behind the vertex to draw the directrix."
              ],
              "variations": [
                "**Vertical parabola:** $(x - h)^2 = 4p(y - k)$ has $y$ unsquared, so it opens upward when $p > 0$ and downward when $p < 0$.",
                "**General circle equation:** From $x^2 + y^2 + Dx + Ey + F = 0$, the center is $(-D/2,\\; -E/2)$ and the radius is $r = \\sqrt{(D/2)^2 + (E/2)^2 - F}$.",
                "**Midpoint check for parabolas:** Because eccentricity $e = 1$, the vertex of every parabola sits exactly halfway between its focus and its directrix."
              ],
              "example": "A circle centered at $(-2, 5)$ that is tangent to the $y$-axis ($x = 0$) has horizontal radius $r = |-2| = 2$. Expanding $(x + 2)^2 + (y - 5)^2 = 2^2$ gives $x^2 + 4x + 4 + y^2 - 10y + 25 = 4$, which simplifies to $x^2 + y^2 + 4x - 10y + 25 = 0$. For the parabola $y^2 = 12x$, matching $4p = 12$ gives $p = 3$, so it opens right from $(0, 0)$ with focus $(3, 0)$, directrix $x = -3$, and latus rectum $\\text{LR} = 12$.",
              "trap": "Being tangent to the vertical **$y$-axis** ($x = 0$) fixes the horizontal distance from the center, so $r = |h|$ (the $x$-coordinate of the center)—NOT $|k|$!",
              "problem": "Write the general equation of a circle centered at $(-2, 5)$ tangent to the **$y$-axis**, and find the focus and latus rectum of $y^2 = 12x$.",
              "answer": "Circle: **$x^2 + y^2 + 4x - 10y + 25 = 0$** ($r = 2$); Parabola: focus **$(3, 0)$**, **latus rectum $= 12$**.",
              "walkthrough": "For the circle, picture its center at $(h, k) = (-2, 5)$. Because the circle is tangent to the vertical $y$-axis ($x = 0$), its radius equals the horizontal distance from $x = -2$ to $x = 0$, which is $r = |-2| = 2$.\nSubstitute $(h, k) = (-2, 5)$ and $r = 2$ into standard form: $(x - (-2))^2 + (y - 5)^2 = 2^2$, or $(x + 2)^2 + (y - 5)^2 = 4$. Expanding both squares gives $x^2 + 4x + 4 + y^2 - 10y + 25 = 4$. Subtract $4$ from both sides and group the squared terms first to get $x^2 + y^2 + 4x - 10y + 25 = 0$.\nFor the parabola $y^2 = 12x$, compare it directly with $(y - 0)^2 = 4p(x - 0)$. The vertex is $(0, 0)$, $x$ is the unsquared variable with a positive coefficient (so it opens to the right), and $4p = 12$ gives $p = 3$. Stepping $3$ units right from $(0, 0)$ places the focus at $(3, 0)$, and the latus rectum (LR) length is $|4p| = 12$."
            },
            {
              "label": "Ellipse & Hyperbola: Axes, Foci & Latus Rectum",
              "eq": "\\begin{aligned} \\text{Ellipse:} &\\quad \\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1 \\\\ \\text{Hyperbola:} &\\quad \\frac{(x-h)^2}{a^2} - \\frac{(y-k)^2}{b^2} = 1 \\\\ c^2 &= a^2 \\mp b^2, \\quad \\text{LR} = \\frac{2b^2}{a} \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "semi-major axis of an ellipse (always the larger denominator) or semi-transverse axis of a hyperbola (always under the positive term)"
                ],
                [
                  "$b$",
                  "semi-minor axis of an ellipse, or semi-conjugate axis of a hyperbola (total conjugate length $2b$, perpendicular to the transverse axis)"
                ],
                [
                  "$c$",
                  "focal distance from center $(h, k)$ to each focus; latus rectum length is $\\text{LR} = \\frac{2b^2}{a}$ for both curves"
                ]
              ],
              "steps": [
                "Divide every term by the right-hand constant so the equation equals $1$.",
                "For an **ellipse** (plus sign between squared terms), assign $a^2$ to the larger denominator and compute $c^2 = a^2 - b^2$ (so $c < a$, keeping the foci inside).",
                "For a **hyperbola** (minus sign between squared terms), always assign $a^2$ to the **positive** squared term—even when $a < b$—and compute $c^2 = a^2 + b^2$ (so $c > a$, placing the foci outside the vertices)."
              ],
              "variations": [
                "**Shared latus rectum formula:** Both the ellipse and the hyperbola have latus rectum length $\\text{LR} = \\frac{2b^2}{a}$.",
                "**Hyperbola asymptotes:** Replace the right-hand $1$ with $0$ and solve for $y - k$. That gives $y - k = \\pm\\frac{b}{a}(x - h)$ for a horizontal hyperbola, and $y - k = \\pm\\frac{a}{b}(x - h)$ for a vertical hyperbola.",
                "**Geometric locus definitions:** On an ellipse, the **sum** of distances from any point to the two foci stays constant ($2a$); on a hyperbola, the **difference** of those two distances stays constant ($2a$)."
              ],
              "example": "The ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ has $a = 5$ and $b = 3$, giving $c = \\sqrt{25 - 9} = 4$, foci at $(\\pm 4, 0)$, and latus rectum $\\text{LR} = 2(9)/5 = 3.6$. The hyperbola $9y^2 - 4x^2 = 36$ divides by $36$ into $\\frac{y^2}{4} - \\frac{x^2}{9} = 1$: because $y^2$ is positive, it opens vertically with $a^2 = 4$ ($a = 2$) and $b^2 = 9$ ($b = 3$), giving $c = \\sqrt{4 + 9} = \\sqrt{13}$ and foci at $(0, \\pm\\sqrt{13})$.",
              "trap": "In a hyperbola like $\\frac{y^2}{4} - \\frac{x^2}{9} = 1$, do NOT pick the larger denominator $9$ as $a^2$! In a hyperbola, **$a^2$ ALWAYS sits under the positive term**, which determines whether the foci lie horizontally or vertically.",
              "problem": "Find the foci of the hyperbola $9y^2 - 4x^2 = 36$, and explain why $a = 2$ (not $3$) here.",
              "answer": "Foci **$(0, \\pm\\sqrt{13})$**; in a hyperbola, **$a^2$ always sits under the POSITIVE term** ($y^2/4$), even when $a < b$.",
              "walkthrough": "First put $9y^2 - 4x^2 = 36$ into standard form by dividing every term by $36$ so the right-hand side equals $1$: $\\frac{9y^2}{36} - \\frac{4x^2}{36} = 1$, which simplifies to $\\frac{y^2}{4} - \\frac{x^2}{9} = 1$.\nNotice the minus sign between the squared terms, confirming this is a hyperbola centered at $(0, 0)$. Unlike an ellipse—where $a^2$ is always the bigger denominator—in a hyperbola $a^2$ is **always** the denominator under the positive squared term. Because $y^2/4$ is positive, the transverse axis runs vertically along the $y$-axis, so $a^2 = 4$ ($a = 2$) and $b^2 = 9$ ($b = 3$).\nNow compute the focal distance using the hyperbola relation $c^2 = a^2 + b^2$: $c^2 = 4 + 9 = 13$, which gives $c = \\sqrt{13}$. Moving distance $\\sqrt{13}$ up and down along the vertical $y$-axis from the center $(0, 0)$ places the two foci at $(0, +\\sqrt{13})$ and $(0, -\\sqrt{13})$."
            },
            {
              "label": "General Conic Discriminant, Eccentricity & Directrix",
              "eq": "\\begin{aligned} \\Delta &= B^2 - 4AC \\quad (\\text{for } Ax^2 + Bxy + Cy^2 + \\dots = 0) \\\\ e &= \\frac{c}{a}, \\quad d_{\\text{directrix}} = \\frac{a}{e} \\end{aligned}",
              "vars": [
                [
                  "$B^2 - 4AC$",
                  "general conic discriminant: negative indicates an ellipse (or circle), zero indicates a parabola, and positive indicates a hyperbola"
                ],
                [
                  "$e$",
                  "eccentricity: $0$ for a circle, $0 < e < 1$ for an ellipse, $1$ for a parabola, and $e > 1$ for a hyperbola"
                ],
                [
                  "$d_{\\text{directrix}}$",
                  "perpendicular distance from the center to each directrix line ($a/e$, which equals $a^2/c$)"
                ]
              ],
              "steps": [
                "Read the coefficients $A$ (on $x^2$), $B$ (on $xy$), and $C$ (on $y^2$) from the general second-degree equation and evaluate $B^2 - 4AC$.",
                "Compute eccentricity from $e = c/a$, verifying that $0 < e < 1$ for an ellipse and $e > 1$ for a hyperbola.",
                "Find each directrix distance from the center using $d_{\\text{directrix}} = a/e$ (or find the focus-to-directrix spacing using $|a/e - c|$)."
              ],
              "variations": [
                "**Focus-to-nearer-directrix distance (ellipse):** Subtract $c = ae$ from $a/e$ to get $\\frac{a}{e} - ae = a\\frac{1 - e^2}{e}$.",
                "**Rotation angle to remove a tilted $Bxy$ term:** Rotate the axes by angle $\\theta$ satisfying $\\cot(2\\theta) = \\frac{A - C}{B}$ (or $\\tan 2\\theta = \\frac{B}{A - C}$ when $A \\ne C$).",
                "**Equilateral (rectangular) hyperbola:** When $a = b$, the asymptotes are perpendicular ($90^\\circ$) and the eccentricity is always $e = \\sqrt{2}$."
              ],
              "example": "For the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, we have $a = 5$, $b = 3$, and $c = \\sqrt{25 - 9} = 4$. Its eccentricity is $e = c/a = 4/5 = 0.8$ (between $0$ and $1$), and its two vertical directrices sit at $x = \\pm a/e = \\pm 5/0.8 = \\pm 6.25$.",
              "trap": "Do not confuse the conic discriminant with the quadratic formula's root test: for conics, **$B^2 - 4AC > 0$ is a hyperbola**, $B^2 - 4AC = 0$ is a parabola, and $B^2 - 4AC < 0$ is an ellipse (or a circle when $A = C$ and $B = 0$).",
              "problem": "For the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, find eccentricity $e$ and directrix equations $x = \\pm a/e$.",
              "answer": "**$e = 0.8$**, directrices **$x = \\pm 6.25$**",
              "walkthrough": "Because the equation has a plus sign between the squared terms and the larger denominator $25$ lies under $x^2$, this is a horizontal ellipse centered at $(0, 0)$ with $a^2 = 25$ ($a = 5$) and $b^2 = 9$ ($b = 3$).\nFirst compute the focal distance $c$ using the ellipse relation $c^2 = a^2 - b^2$: $c = \\sqrt{25 - 9} = \\sqrt{16} = 4$.\nNext compute the eccentricity as the ratio $e = \\frac{c}{a} = \\frac{4}{5} = 0.8$. Because $0 < 0.8 < 1$, this confirms an ellipse.\nFinally, compute the distance from the center to each vertical directrix using $d_{\\text{directrix}} = \\frac{a}{e} = \\frac{5}{0.8} = 6.25$. Since the major axis lies along the $x$-axis, the two directrices are the vertical lines $x = +6.25$ and $x = -6.25$."
            },
            {
              "label": "3D Distance & Direction Cosines Identity",
              "eq": "\\begin{aligned} d &= \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2 + (z_2-z_1)^2} \\\\ \\cos^2\\alpha &+ \\cos^2\\beta + \\cos^2\\gamma = 1 \\end{aligned}",
              "vars": [
                [
                  "$\\alpha, \\beta, \\gamma$",
                  "direction angles that a 3D line or vector makes with the positive $x$-, $y$-, and $z$-axes"
                ],
                [
                  "$\\cos\\alpha, \\cos\\beta, \\cos\\gamma$",
                  "direction cosines, equal to the normalized components $\\Delta x / d$, $\\Delta y / d$, and $\\Delta z / d$"
                ],
                [
                  "$d$",
                  "straight-line 3D distance between $(x_1, y_1, z_1)$ and $(x_2, y_2, z_2)$"
                ]
              ],
              "steps": [
                "Find the 3D displacement vector $(\\Delta x, \\Delta y, \\Delta z)$ and compute its length $d = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2 + (\\Delta z)^2}$.",
                "Divide each component by $d$ to obtain the three direction cosines $\\cos\\alpha$, $\\cos\\beta$, and $\\cos\\gamma$.",
                "Whenever two direction angles are given, substitute them into $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ to solve for the third angle."
              ],
              "variations": [
                "**Plane equation and point-to-plane distance:** A flat plane $Ax + By + Cz + D = 0$ has perpendicular normal vector $\\mathbf{n} = \\langle A, B, C \\rangle$, and the shortest distance from $(x_1, y_1, z_1)$ to the plane is $\\frac{|Ax_1 + By_1 + Cz_1 + D|}{\\sqrt{A^2 + B^2 + C^2}}$.",
                "**Sum of squared direction sines:** Replacing each $\\cos^2$ with $1 - \\sin^2$ gives $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$.",
                "**Sphere in 3D space:** Centered at $(h, k, l)$ with radius $R$, its equation is $(x - h)^2 + (y - k)^2 + (z - l)^2 = R^2$."
              ],
              "example": "The 3D distance from $(1, 2, 3)$ to $(4, 6, 3)$ is $\\sqrt{(4 - 1)^2 + (6 - 2)^2 + (3 - 3)^2} = \\sqrt{9 + 16 + 0} = 5$. If a 3D line makes angles $\\alpha = 60^\\circ$ and $\\beta = 45^\\circ$, then $\\cos^2\\gamma = 1 - (1/2)^2 - (\\sqrt{2}/2)^2 = 1 - 0.25 - 0.50 = 0.25$, so $\\cos\\gamma = +0.5$ and the acute angle is $\\gamma = 60^\\circ$.",
              "trap": "It is the sum of the **squares** of the direction cosines that equals **$1$**—not $0$, not $2$, and not the plain unsquared sum $\\cos\\alpha + \\cos\\beta + \\cos\\gamma$.",
              "problem": "A 3D line makes angles $\\alpha = 60^\\circ$ and $\\beta = 45^\\circ$ with the positive $x$- and $y$-axes. Find its acute angle $\\gamma$ with the $z$-axis.",
              "answer": "**$\\gamma = 60^\\circ$**",
              "walkthrough": "Any straight line in 3D space obeys the direction-cosine identity $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$, which comes directly from dividing the 3D Pythagorean theorem $(\\Delta x)^2 + (\\Delta y)^2 + (\\Delta z)^2 = d^2$ by $d^2$.\nFirst evaluate the known squared cosines: $\\cos 60^\\circ = \\frac{1}{2}$ gives $\\cos^2 60^\\circ = \\frac{1}{4} = 0.25$, and $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$ gives $\\cos^2 45^\\circ = \\frac{2}{4} = 0.50$.\nSubstitute both values into the identity and solve for $\\cos^2\\gamma$: $\\cos^2\\gamma = 1 - 0.25 - 0.50 = 0.25 = \\frac{1}{4}$. Because the question asks for the **acute** angle ($0^\\circ < \\gamma < 90^\\circ$), take the positive square root: $\\cos\\gamma = +\\frac{1}{2}$, which yields $\\gamma = \\arccos(0.5) = 60^\\circ$."
            },
            {
              "label": "Polar Coordinates & Classic Polar Curves (Cardioid, Rose & Lemniscate)",
              "eq": "\\begin{aligned} x &= r\\cos\\theta, \\; y = r\\sin\\theta, \\; r = \\sqrt{x^2 + y^2}, \\; \\tan\\theta = \\frac{y}{x} \\\\ \\text{Cardioid: } r &= a(1 \\pm \\cos\\theta) \\text{ or } a(1 \\pm \\sin\\theta) \\\\ \\text{Rose: } r &= a\\cos(n\\theta) \\text{ or } a\\sin(n\\theta) \\\\ \\text{Lemniscate: } r^2 &= a^2\\cos(2\\theta) \\text{ or } a^2\\sin(2\\theta) \\end{aligned}",
              "vars": [
                [
                  "$(r, \\theta)$",
                  "polar radius (distance from origin) and counterclockwise angle from the positive $x$-axis"
                ],
                [
                  "$a$",
                  "positive scale parameter setting loop/petal radius (for a cardioid, maximum radius is $2a$)"
                ],
                [
                  "$n$",
                  "positive integer controlling rose-curve petal count: **odd $n$ produces $n$ petals**, **even $n$ produces $2n$ petals**"
                ]
              ],
              "steps": [
                "To convert $(x, y) \\to (r, \\theta)$, compute $r = \\sqrt{x^2 + y^2}$ and locate the **exact quadrant** of $(x, y)$ before taking $\\arctan(y/x)$: add $180^\\circ$ ($\\pi$) in Quadrants II and III, and add $360^\\circ$ ($2\\pi$) in Quadrant IV.",
                "To recognize a polar equation on sight: $1 \\pm \\cos\\theta$ (or $\\sin\\theta$) forms a heart-shaped **cardioid** touching the origin; single trig $a\\cos(n\\theta)$ (or $\\sin(n\\theta)$) forms a **rose curve**; and **$r^2 = a^2\\cos(2\\theta)$** (or $\\sin(2\\theta)$) forms a two-loop figure-eight **lemniscate**.",
                "For rose petal counts, check whether $n$ is odd or even: odd $n$ retraces every petal twice over $0 \\le \\theta \\le 2\\pi$ (leaving **$n$ distinct petals**), whereas even $n$ draws **$2n$ distinct petals**."
              ],
              "variations": [
                "**Symmetry quick-check:** Equations using $\\cos\\theta$ alone are symmetric across the $x$-axis (polar axis); equations using $\\sin\\theta$ alone are symmetric across the $y$-axis ($\\theta = \\pi/2$).",
                "**Limaçon family:** Generalizing a cardioid to $r = a \\pm b\\cos\\theta$ gives an **inner loop** if $a < b$, a **cardioid** if $a = b$, a **dimpled limaçon** if $b < a < 2b$, and a **convex oval** if $a \\ge 2b$.",
                "**Polar area formula:** Area swept from $\\theta_1$ to $\\theta_2$ is $A = \\frac{1}{2}\\int_{\\theta_1}^{\\theta_2} r^2\\,d\\theta$ (notice a cardioid encloses $\\frac{3}{2}\\pi a^2$ and a lemniscate $r^2 = a^2\\cos 2\\theta$ encloses total area $a^2$)."
              ],
              "example": "The point $(-3, 3\\sqrt{3})$ sits in Quadrant II, so $r = \\sqrt{9 + 27} = 6$ and $\\theta = 180^\\circ - \\arctan(\\sqrt{3}) = 120^\\circ = \\frac{2\\pi}{3}$. The curve $r = 5\\cos(3\\theta)$ is a $3$-petal rose (odd $n$), $r = 5\\cos(4\\theta)$ is an $8$-petal rose (even $n$), $r = 4(1 + \\cos\\theta)$ is a cardioid reaching $r_{\\max} = 8$, and $r^2 = 16\\cos(2\\theta)$ is a lemniscate reaching $r_{\\max} = 4$.",
              "trap": "Never trust raw calculator $\\arctan(y/x)$ blindly—for $(-3, 3\\sqrt{3})$, your calculator outputs $-60^\\circ$ (Quadrant IV!), completely opposite the true Quadrant II angle $120^\\circ$. And never forget that **even $n$ doubles** the rose petal count ($2n$, not $n$)!",
              "problem": "Convert Cartesian point $(-3, 3\\sqrt{3})$ to polar coordinates $(r, \\theta)$ with $r > 0$ and $0 \\le \\theta < 2\\pi$. Then identify the shape, maximum radius, and petal count (if any) of: (a) $r = 4(1 + \\cos\\theta)$, (b) $r = 5\\cos(3\\theta)$, (c) $r = 5\\cos(4\\theta)$, and (d) $r^2 = 16\\cos(2\\theta)$.",
              "answer": "**$(6,\\; 2\\pi/3)$** ($120^\\circ$); (a) cardioid, $r_{\\max} = 8$; (b) rose, **$3$ petals**, $r_{\\max} = 5$; (c) rose, **$8$ petals**, $r_{\\max} = 5$; (d) lemniscate, $r_{\\max} = 4$.",
              "walkthrough": "Part 1 (Coordinate conversion): Compute the radius $r = \\sqrt{(-3)^2 + (3\\sqrt{3})^2} = \\sqrt{9 + 27} = \\sqrt{36} = 6$. Since $x = -3 < 0$ and $y = 3\\sqrt{3} > 0$, the point lies in **Quadrant II**. The reference angle satisfies $\\tan\\alpha = \\left|\\frac{3\\sqrt{3}}{-3}\\right| = \\sqrt{3}$, so $\\alpha = 60^\\circ = \\frac{\\pi}{3}$. Subtract from $180^\\circ$ ($\\pi$) to enter Quadrant II: $\\theta = 180^\\circ - 60^\\circ = 120^\\circ = \\frac{2\\pi}{3}$. Thus $(r, \\theta) = (6, 2\\pi/3)$ (check: $6\\cos 120^\\circ = -3$ and $6\\sin 120^\\circ = 3\\sqrt{3}$).\nPart 2 (Curve recognition): (a) $r = 4(1 + \\cos\\theta)$ matches $a(1 + \\cos\\theta)$ with $a = 4$, a **cardioid** peaking at $\\theta = 0$ with $r_{\\max} = 4(1 + 1) = 8$. (b) $r = 5\\cos(3\\theta)$ is a **rose curve** with odd $n = 3$, so it has **$3$ petals** of length $5$. (c) $r = 5\\cos(4\\theta)$ is a **rose curve** with even $n = 4$, so petal count doubles to $2(4) = $ **$8$ petals** of length $5$. (d) $r^2 = 16\\cos(2\\theta)$ matches $a^2\\cos(2\\theta)$ with $a = \\sqrt{16} = 4$, a two-loop **lemniscate** with maximum radius $r_{\\max} = 4$ (where $\\cos 2\\theta = 1$)."
            },
            {
              "label": "3D Vectors: Dot, Cross & Scalar Triple Products",
              "eq": "\\begin{aligned} \\mathbf{A} \\cdot \\mathbf{B} &= A_x B_x + A_y B_y + A_z B_z = \\|\\mathbf{A}\\|\\|\\mathbf{B}\\|\\cos\\theta \\\\ \\mathbf{A} \\times \\mathbf{B} &= \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix}, \\quad \\text{Area}_{\\text{para}} = \\|\\mathbf{A} \\times \\mathbf{B}\\| \\\\ V_{\\text{parallelepiped}} &= |\\mathbf{A} \\cdot (\\mathbf{B} \\times \\mathbf{C})| \\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{A} \\cdot \\mathbf{B}$",
                  "scalar **dot product**: equals $0$ when two nonzero vectors are perpendicular ($90^\\circ$)"
                ],
                [
                  "$\\mathbf{A} \\times \\mathbf{B}$",
                  "vector **cross product** perpendicular to both $\\mathbf{A}$ and $\\mathbf{B}$; its length equals the parallelogram area"
                ],
                [
                  "$\\mathbf{A} \\cdot (\\mathbf{B} \\times \\mathbf{C})$",
                  "**scalar triple product** (equal to the $3 \\times 3$ determinant whose rows are $\\mathbf{A}, \\mathbf{B}, \\mathbf{C}$); absolute value gives parallelepiped volume"
                ]
              ],
              "steps": [
                "Compute the **dot product** by multiplying matching components and adding them into one scalar number; divide by $\\|\\mathbf{A}\\|\\|\\mathbf{B}\\|$ whenever you need $\\cos\\theta$ between the vectors.",
                "Compute the **cross product** using the $3 \\times 3$ determinant expansion: remember the **minus sign on the middle $\\mathbf{j}$ component**! Take the Euclidean length $\\|\\mathbf{A} \\times \\mathbf{B}\\|$ for parallelogram area (or divide by $2$ for triangle area).",
                "For **3D parallelepiped volume**, take the absolute value of the scalar triple product $|\\mathbf{A} \\cdot (\\mathbf{B} \\times \\mathbf{C})|$. If it equals **$0$**, all three vectors lie flat in the same plane (**coplanar**)."
              ],
              "variations": [
                "**Triangle area shortcut:** A triangle spanned by vectors $\\mathbf{A}$ and $\\mathbf{B}$ has exactly half the parallelogram area: $\\text{Area}_{\\triangle} = \\frac{1}{2}\\|\\mathbf{A} \\times \\mathbf{B}\\|$.",
                "**Tetrahedron volume shortcut:** A triangular pyramid (tetrahedron) with edge vectors $\\mathbf{A}, \\mathbf{B}, \\mathbf{C}$ from one vertex has one-sixth the parallelepiped volume: $V_{\\text{tet}} = \\frac{1}{6}|\\mathbf{A} \\cdot (\\mathbf{B} \\times \\mathbf{C})|$.",
                "**Order flips sign (anti-commutativity):** $\\mathbf{B} \\times \\mathbf{A} = -(\\mathbf{A} \\times \\mathbf{B})$, whereas the dot product is symmetric ($\\mathbf{A} \\cdot \\mathbf{B} = \\mathbf{B} \\cdot \\mathbf{A}$)."
              ],
              "example": "For $\\mathbf{A} = \\langle 2, 1, 0 \\rangle$, $\\mathbf{B} = \\langle 1, 3, 1 \\rangle$, and $\\mathbf{C} = \\langle 0, 1, 4 \\rangle$: $\\mathbf{A} \\cdot \\mathbf{B} = 2 + 3 + 0 = 5$, $\\mathbf{A} \\times \\mathbf{B} = \\langle 1, -2, 5 \\rangle$ giving parallelogram area $\\sqrt{1 + 4 + 25} = \\sqrt{30} \\approx 5.4772$, and $\\mathbf{A} \\cdot (\\mathbf{B} \\times \\mathbf{C}) = 18$ gives volume **$18$**.",
              "trap": "The #1 sign error in 3D vectors is forgetting the **negative sign on the $\\mathbf{j}$ cofactor**: $\\mathbf{A} \\times \\mathbf{B} = (A_y B_z - A_z B_y)\\mathbf{i} \\mathbf{-} (A_x B_z - A_z B_x)\\mathbf{j} + (A_x B_y - A_y B_x)\\mathbf{k}$. Also take the **absolute value** for volume—a negative triple product only reflects left-handed ordering, never negative volume!",
              "problem": "Given $\\mathbf{A} = \\langle 2, 1, 0 \\rangle$, $\\mathbf{B} = \\langle 1, 3, 1 \\rangle$, and $\\mathbf{C} = \\langle 0, 1, 4 \\rangle$, find (a) $\\mathbf{A} \\cdot \\mathbf{B}$, (b) $\\mathbf{A} \\times \\mathbf{B}$ and the area of the parallelogram spanned by $\\mathbf{A}$ and $\\mathbf{B}$, and (c) the volume of the parallelepiped spanned by $\\mathbf{A}, \\mathbf{B}, \\mathbf{C}$.",
              "answer": "(a) **$5$**; (b) **$\\langle 1, -2, 5 \\rangle$**, area **$\\sqrt{30} \\approx 5.4772$**; (c) volume **$18$**.",
              "walkthrough": "Part (a) (Dot product): Multiply matching components and sum: $\\mathbf{A} \\cdot \\mathbf{B} = (2)(1) + (1)(3) + (0)(1) = 2 + 3 + 0 = 5$.\nPart (b) (Cross product and parallelogram area): Expand the $3 \\times 3$ determinant with rows $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$, then $(2, 1, 0)$, then $(1, 3, 1)$:\n- $\\mathbf{i}$-component: $(1)(1) - (0)(3) = 1$.\n- $\\mathbf{j}$-component (with minus sign!): $-[(2)(1) - (0)(1)] = -(2) = -2$.\n- $\\mathbf{k}$-component: $(2)(3) - (1)(1) = 6 - 1 = 5$.\nThus $\\mathbf{A} \\times \\mathbf{B} = \\langle 1, -2, 5 \\rangle$. (Perpendicularity check: $\\mathbf{A} \\cdot \\langle 1, -2, 5 \\rangle = 2 - 2 + 0 = 0$, and $\\mathbf{B} \\cdot \\langle 1, -2, 5 \\rangle = 1 - 6 + 5 = 0$.) Its magnitude is the parallelogram area: $\\|\\mathbf{A} \\times \\mathbf{B}\\| = \\sqrt{1^2 + (-2)^2 + 5^2} = \\sqrt{1 + 4 + 25} = \\sqrt{30} \\approx 5.4772$.\nPart (c) (Scalar triple product and volume): First compute $\\mathbf{B} \\times \\mathbf{C}$: $\\mathbf{i}$-component $(3)(4) - (1)(1) = 11$, $\\mathbf{j}$-component $-[(1)(4) - (1)(0)] = -4$, $\\mathbf{k}$-component $(1)(1) - (3)(0) = 1$, giving $\\langle 11, -4, 1 \\rangle$. Dot with $\\mathbf{A}$: $\\mathbf{A} \\cdot (\\mathbf{B} \\times \\mathbf{C}) = (2)(11) + (1)(-4) + (0)(1) = 22 - 4 + 0 = 18$. Taking the absolute value gives a parallelepiped volume of **$18$ cubic units**."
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
              "Equal $x^2$ and $y^2$ coefficients with the same sign."
            ],
            [
              "**Ellipse**",
              "$< 0$",
              "$0 < e < 1$",
              "$x^2$ and $y^2$ have the **same sign** with unequal coefficients; $c^2 = a^2 - b^2$."
            ],
            [
              "**Parabola**",
              "$= 0$",
              "$e = 1$",
              "Only one squared term when $B = 0$; vertex sits midway between focus and directrix."
            ],
            [
              "**Hyperbola**",
              "$> 0$",
              "$e > 1$",
              "$x^2$ and $y^2$ have **opposite signs** when $B = 0$; $c^2 = a^2 + b^2$."
            ]
          ],
          "problem": "Classify $3x^2 - 2xy + 3y^2 - 8 = 0$ versus $x^2 + 4xy + 4y^2 - 5x = 0$ using the discriminant $B^2 - 4AC$.",
          "answer": "First: **Ellipse** ($B^2 - 4AC = 4 - 36 = -32 < 0$); Second: **Parabola** ($B^2 - 4AC = 16 - 16 = 0$).",
          "walkthrough": "Even when an $xy$ cross-term ($B \\ne 0$) rotates the axes of a conic, the discriminant $\\Delta = B^2 - 4AC$ stays completely unchanged by rotation and classifies the conic directly.\nFor the first equation, $3x^2 - 2xy + 3y^2 - 8 = 0$, read $A = 3$, $B = -2$, and $C = 3$. Then $B^2 - 4AC = (-2)^2 - 4(3)(3) = 4 - 36 = -32$. Because $-32 < 0$ (and $B \\ne 0$, so it is not a circle), the curve is an **ellipse**.\nFor the second equation, $x^2 + 4xy + 4y^2 - 5x = 0$, read $A = 1$, $B = 4$, and $C = 4$. Then $B^2 - 4AC = 4^2 - 4(1)(4) = 16 - 16 = 0$. Because the discriminant equals $0$, the curve is a **parabola**."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Deep-Cut Terms, Quirky Facts & Weekly Exam Traps",
      "lead": "These 14 conceptual rules appear directly on Excel Weekly Exam 1 and Professional Regulation Commission (PRC) Registered Electrical Engineer (REE) Board Exams—mastering them prevents fast point giveaways.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "14 High-Yield Math 01–05 Concepts & Board-Exam Traps",
          "items": [
            {
              "term": "Mollweide's Equations (6-Part Triangle Check)",
              "tag": "Weekly Exam 1",
              "meaning": "**Mollweide's equations**—$\\frac{a-b}{c}=\\frac{\\sin\\frac{A-B}{2}}{\\cos\\frac{C}{2}}$ and $\\frac{a+b}{c}=\\frac{\\cos\\frac{A-B}{2}}{\\sin\\frac{C}{2}}$—connect **all six parts** ($a, b, c, A, B, C$) of a plane triangle inside a single equation.",
              "application": "Surveying and geodesy calculations use Mollweide's equations as a final single-pass check after solving an oblique triangle: if even one side or angle has a rounding or sign slip, the left and right sides immediately disagree.",
              "twist": "When an exam asks which equations verify the **complete solution of a plane triangle by involving all six parts simultaneously**, pick **Mollweide's equations**—not Heron's formula (sides only), Euler's equations, or Napier's analogies (spherical triangles).",
              "problem": "Which trigonometric check equations involve **all six parts** ($a, b, c, A, B, C$) of a plane triangle at once?",
              "answer": "**Mollweide's equations** (unlike the Law of Sines or Law of Cosines, which use only 4 parts, or Heron's formula, which uses only the 3 sides)."
            },
            {
              "term": "Fundamental Theorem of Algebra vs. Arithmetic",
              "tag": "Theorem Trap",
              "meaning": "The **Fundamental Theorem of Algebra** guarantees that every non-constant polynomial with real or complex coefficients has **at least one root in the complex plane** (and exact $n$ roots counting multiplicity). By contrast, the **Fundamental Theorem of Arithmetic** states that every integer greater than $1$ factors uniquely into prime numbers.",
              "application": "In control systems and circuit stability analysis, the Fundamental Theorem of Algebra guarantees that an $n$-th order characteristic polynomial always possesses exactly $n$ poles in the complex $s$-plane.",
              "twist": "Weekly Exam 1 tests the exact phrasing 'any polynomial with real or complex coefficients has a root in the complex plane'—always pick **Fundamental Theorem of Algebra**, not Arithmetic or Number Theory.",
              "problem": "Which theorem guarantees every non-constant polynomial with real or complex coefficients has at least one complex root?",
              "answer": "**Fundamental Theorem of Algebra** (the Fundamental Theorem of Arithmetic is unique prime factorization of integers greater than $1$)."
            },
            {
              "term": "Reciprocal Roots Shortcut (Swap A and C)",
              "tag": "Quadratic Speedhack",
              "meaning": "If $r_1$ and $r_2$ are the roots of $Ax^2 + Bx + C = 0$ (with $C \\ne 0$), replacing $x$ by $1/x$ and multiplying every term by $x^2$ immediately yields **$Cx^2 + Bx + A = 0$**, whose roots are the exact reciprocals $1/r_1$ and $1/r_2$.",
              "application": "Lets you invert impedance or admittance quadratic roots in seconds without ever evaluating radicals in the quadratic formula.",
              "twist": "Watch the leading sign! For $2x^2 - 3x - 5 = 0$, swapping $A$ and $C$ gives $-5x^2 - 3x + 2 = 0$; multiplying through by $-1$ flips ALL three signs to **$5x^2 + 3x - 2 = 0$** (the middle term switches from $-3x$ to $+3x$).",
              "problem": "How do you write the quadratic equation with reciprocal roots $1/r_1, 1/r_2$ from $Ax^2 + Bx + C = 0$ ($C \\ne 0$) in seconds?",
              "answer": "Swap $A$ and $C$ to get **$Cx^2 + Bx + A = 0$** (if you multiply through by $-1$ afterward, flip the sign of $B$ as well)."
            },
            {
              "term": "Binomial Expansion: Sum of Exponents (n) vs. Number of Terms (n + 1)",
              "tag": "Off-by-One Trap",
              "meaning": "In the expansion of $(x + y)^n$ for a positive integer $n$, there are **$n + 1$ total terms**, while in **any single term** $\\binom{n}{k} x^{n - k} y^k$, the exponents of $x$ and $y$ always add up to **exactly $n$**.",
              "application": "Provides an instant algebra check when expanding power-series approximations or binomial probability distributions $(p + q)^n = 1$.",
              "twist": "Students routinely swap these two counts under time pressure: **number of terms $= n + 1$**, while **sum of exponents inside any single term $= n$**.",
              "problem": "In $(x + y)^n$ (positive integer $n$), how many total terms appear, and what is the sum of the exponents in any **single** term?",
              "answer": "**$n + 1$ total terms**; the sum of the exponents inside any single term is exactly **$n$**."
            },
            {
              "term": "Half-Angle Sign Rule, Even/Odd Parity & Dimensionless Trig",
              "tag": "Trig Concept Trio",
              "meaning": "Three core trigonometric facts to keep locked in: (1) all six trigonometric functions are **dimensionless pure ratios** with no physical units; (2) only **cosine and secant** are **even** functions ($f(-x) = f(x)$), while sine, tangent, cosecant, and cotangent are **odd** ($f(-x) = -f(x)$); and (3) the $\\pm$ sign in $\\sin(x/2)$ or $\\cos(x/2)$ depends strictly on the quadrant of **$x/2$**.",
              "application": "In alternating-current (AC) Fourier analysis, even cosine terms represent symmetric waveforms ($f(-t) = f(t)$), whereas odd sine terms represent antisymmetric waveforms ($f(-t) = -f(t)$).",
              "twist": "Never use the quadrant of $x$ to pick half-angle signs: if $x = 240^\\circ$ (Quadrant III, where sine is negative), then $x/2 = 120^\\circ$ (Quadrant II, where sine is **positive**).",
              "problem": "Which two trigonometric functions are **even**, what units do trigonometric functions carry, and what decides the $\\pm$ sign of $\\sin(x/2)$?",
              "answer": "Only **cosine and secant** are even; all six are **dimensionless** pure ratios; the sign of $\\sin(x/2)$ depends on the quadrant of **$x/2$** (not $x$)."
            },
            {
              "term": "Triangle Centers & Circumscribed Equilateral Triangle",
              "tag": "Geometry Trap",
              "meaning": "Perpendicular bisectors meet at the **circumcenter**, angle bisectors meet at the **incenter**, medians meet at the **centroid**, and altitudes meet at the **orthocenter**. In an equilateral triangle, all four centers coincide at the same point, with $R = 2r$ and side length $s = 2\\sqrt{3}\\,r = \\sqrt{3}\\,R$.",
              "application": "Calculating the smallest triangular truss or conduit bracket that fits around a circular cable bundle of radius $r$ uses $s = 2\\sqrt{3}\\,r \\approx 3.464r$.",
              "twist": "Read carefully whether the triangle is **circumscribed ABOUT** a circle (circle sits inside, so its radius is the inradius $r$ and $s = 2\\sqrt{3}\\,r$) versus **inscribed IN** a circle (circle sits outside, so its radius is the circumradius $R$ and $s = \\sqrt{3}\\,R$).",
              "problem": "How does the side length $s$ of an equilateral triangle **circumscribed about** a circle of radius $r$ differ from one **inscribed in** a circle of radius $R$?",
              "answer": "Circumscribed about a circle (inradius $r$): **$s = 2\\sqrt{3}\\,r$**; inscribed in a circle (circumradius $R$): **$s = \\sqrt{3}\\,R$** (with $R = 2r$)."
            },
            {
              "term": "Similar Figures Scaling Law (k, k², k³)",
              "tag": "Scaling Shortcut",
              "meaning": "Whenever any 2D or 3D shape is scaled uniformly without changing its angles, every linear measurement (side, height, perimeter, radius) scales by **$k$**, every area scales by **$k^2$**, and every volume scales by **$k^3$**.",
              "application": "If a triangle's area is cut exactly in **half** ($A_2/A_1 = 1/2$), every linear dimension—including its height—scales by $k = \\sqrt{1/2} = 1/\\sqrt{2} \\approx 0.7071$, NOT by $1/2$.",
              "twist": "Forgetting to take a square root (for area) or cube root (for volume) is a classic exam trap: halving area multiplies height by $0.7071$, and increasing a cube's edge by $+1\\%$ increases its volume by $1.01^3 - 1 = +3.03\\%$, not $+1\\%$.",
              "problem": "If a cube's edge grows by $+1\\%$, by what percent does its volume increase—and if a triangle's area is cut in half similarly, by what factor does its height scale?",
              "answer": "Cube volume rises **$+3.03\\%$** ($1.01^3 - 1$); triangle height scales by **$1/\\sqrt{2} \\approx 0.7071$** (not $0.5$)."
            },
            {
              "term": "Spherical Excess & Great Circles",
              "tag": "Spherical Trig",
              "meaning": "A **great circle** is the largest possible circle drawn on a sphere—its plane slices straight through the sphere's center, like the Equator or any meridian of longitude. A spherical triangle bounded by three great-circle arcs always has an angle sum **greater than $180^\\circ$** and less than $540^\\circ$; the amount above $180^\\circ$, $E = A + B + C - 180^\\circ$, is the **spherical excess**.",
              "application": "Used in long-distance geodesic surveying, satellite ground-track geometry, and great-circle aviation routes (the shortest path between two points on Earth).",
              "twist": "A sphere's total surface area ($4\\pi R^2$) is always exactly **$4$ times** the area of its great circle ($\\pi R^2$). Also, small circles—such as latitude lines other than the Equator—cannot serve as sides of a spherical triangle.",
              "problem": "What is the valid range of angle sum $A + B + C$ for a spherical triangle, and what ratio links a sphere's surface area to its great circle?",
              "answer": "**$180^\\circ < A + B + C < 540^\\circ$** (the overshoot above $180^\\circ$ is the spherical excess $E$); the sphere's surface area $4\\pi R^2$ is **$4\\times$** its great circle area ($\\pi R^2$)."
            },
            {
              "term": "Directrix vs. Asymptote & Transverse vs. Conjugate Axis",
              "tag": "Conic Vocabulary",
              "meaning": "The **directrix** is the fixed straight reference line paired with the **focus** to define a conic's eccentricity ($e = \\text{distance to focus} / \\text{distance to directrix}$). In a hyperbola, the **transverse axis** (length $2a$) connects the two vertices along the focus axis, while the **conjugate axis** (length $2b$) passes through the center **perpendicular** to the transverse axis. **Asymptotes** are diagonal guide lines that the branches approach as they extend outward.",
              "application": "Parabolic dish antennas reflect incoming rays parallel to the axis directly to the focus, while hyperbolic cooling towers and Long-Range Navigation (LORAN) radio systems rely on the constant path-length difference ($2a$) between two foci.",
              "twist": "Weekly Exam 1 tests two exact vocabulary pairs: the fixed locus reference line is the **directrix** (not an asymptote), and the segment of length $2b$ perpendicular to the transverse axis is the **conjugate axis** (not the 'minor axis', which belongs to ellipses).",
              "problem": "In a hyperbola, distinguish the **transverse axis** from the **conjugate axis**, and the **directrix** from an **asymptote**.",
              "answer": "**Transverse** ($2a$) joins the vertices along the focus axis; **conjugate** ($2b$) runs perpendicular through the center. The **directrix** defines eccentricity ($e = \\text{PF}/\\text{PD}$), whereas **asymptotes** are diagonal guide lines approached at infinity."
            },
            {
              "term": "Segment Extension Trap ('Extended k Times Its Own Length')",
              "tag": "Apr 2025 & Weekly Exam 1",
              "meaning": "When a directed segment from $P_1$ to $P_2$ is **extended $m$ times its own length** beyond $P_2$, you travel $1$ original length from $P_1$ to $P_2$ plus $m$ extra lengths beyond $P_2$, placing the terminal point at **$P = P_1 + (m + 1)(P_2 - P_1)$**.",
              "application": "This exact wording appeared on both Excel Weekly Exam 1 and the April 2025 Registered Electrical Engineer (REE) Mathematics Board Exam: extending $(-1, 4) \\to (2, -2)$ three times its own length uses $k = 4$ and lands at $(11, -20)$.",
              "twist": "Using $k = 3$ instead of $k = 4$ lands on the wrong distractor $(8, -14)$. Always distinguish 'extended **to** $3$ times its length' ($k = 3$) from 'extended **by** $3$ times its own length' ($k = 4$).",
              "problem": "Why does extending segment $P_1 P_2$ **by $3$ times its own length** beyond $P_2$ use factor $k = 4$ instead of $k = 3$ from $P_1$?",
              "answer": "Because the total travel from $P_1$ equals **$1$ original length plus $3$ extra lengths $= 4$ lengths**: $P = P_1 + 4(P_2 - P_1)$."
            },
            {
              "term": "Circle Tangent to Coordinate Axes",
              "tag": "Analytic Trap",
              "meaning": "A circle with center $(h, k)$ that just touches (is tangent to) the **$y$-axis** ($x = 0$) has horizontal radius **$r = |h|$**. If it is tangent to the **$x$-axis** ($y = 0$), its vertical radius is **$r = |k|$**. If it touches both axes, then $|h| = |k| = r$.",
              "application": "Lets you write circle equations directly from clearances to vertical walls ($x = 0$) or horizontal floors ($y = 0$) in computer-aided design (CAD) and mechanical layout.",
              "twist": "Do not grab the wrong coordinate! Sketch the center $(h, k)$: the distance to the vertical $y$-axis is horizontal ($|h|$), so a circle centered at $(-2, 5)$ tangent to the $y$-axis has $r = 2$, not $r = 5$.",
              "problem": "A circle centered at $(-2, 5)$ is tangent to the **$y$-axis**. Is its radius $2$ or $5$?",
              "answer": "**$r = 2$** ($r = |h|$ because the horizontal distance to the vertical $y$-axis $x = 0$ equals $|x_{\\text{center}}|$)."
            },
            {
              "term": "3D Direction Cosines Sum of Squares (= 1)",
              "tag": "3D Analytic",
              "meaning": "For any straight line or nonzero vector in 3D space making angles $\\alpha, \\beta, \\gamma$ with the positive $x$-, $y$-, and $z$-axes, the squares of its direction cosines ALWAYS add up to exactly **$1$**: $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.",
              "application": "Forms the core of 3D statics force decomposition ($F_x = F\\cos\\alpha$, $F_y = F\\cos\\beta$, $F_z = F\\cos\\gamma$) and 3D antenna beam steering.",
              "twist": "Because $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ (simply the 3D Pythagorean theorem divided by $d^2$), no 3D line can make $30^\\circ$ angles with both the $x$- and $y$-axes, since $\\cos^2 30^\\circ + \\cos^2 30^\\circ = 0.75 + 0.75 = 1.5 > 1$ leaves $\\cos^2\\gamma$ negative and impossible.",
              "problem": "Can a straight line in 3D space make $30^\\circ$ angles with both the $x$- and $y$-axes? Explain why or why not.",
              "answer": "**No**—$\\cos^2 30^\\circ + \\cos^2 30^\\circ = 0.75 + 0.75 = 1.5 > 1$, which violates $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$."
            },
            {
              "term": "Sinusoidal Phase Shift ($C/B$ Rule) & Tangent Period ($\\pi/B$)",
              "tag": "Trigonometry",
              "meaning": "In $y = A\\sin(Bx - C) + D$, factor out $B$ to write $A\\sin\\!\\left(B\\left(x - \\frac{C}{B}\\right)\\right) + D$: the amplitude is $|A|$ (always non-negative), the period of sine or cosine is $2\\pi/|B|$, and the **phase shift** is **$C/B$** (shifted right for $Bx - C$, left for $Bx + C$). For $\\tan(Bx - C)$, the base period is $\\pi$, so its period is **$\\pi/|B|$**.",
              "application": "Converts alternating-current (AC) waveform phase angles $\\phi$ into physical time delays $\\Delta t = \\phi/\\omega$ (for example, a $\\pi/6$ phase lag at $60\\text{ Hz}$ equals $\\frac{\\pi/6}{120\\pi} \\approx 1.39\\text{ ms}$).",
              "twist": "Watch two classic errors: (1) reading raw $C$ instead of $C/B$ as the phase shift, and (2) using $2\\pi/|B|$ instead of $\\pi/|B|$ for the period of $\\tan(Bx)$.",
              "problem": "State the amplitude, period, and phase shift of $y = -4\\sin(2x - \\pi/3) + 1$, and the period of $y = 5\\tan(3x)$.",
              "answer": "Amplitude **$4$** (never $-4$), period **$\\pi$**, phase shift **$\\pi/6$ to the right**; $5\\tan(3x)$ has period **$\\pi/3$**."
            },
            {
              "term": "Inverse Trig Principal Value Ranges ($\\arcsin, \\arccos, \\arctan$)",
              "tag": "Trigonometry",
              "meaning": "Because trigonometric functions repeat forever, their inverses restrict outputs to specific principal ranges: $\\arcsin x \\in [-\\pi/2, \\pi/2]$, $\\arctan x \\in (-\\pi/2, \\pi/2)$, and **$\\arccos x \\in [0, \\pi]$**.",
              "application": "Ensures you land in the right quadrant when solving oblique triangles or extracting alternating-current (AC) phase angles on a calculator.",
              "twist": "Never blindly cancel $\\arccos(\\cos x) = x$! Since $4\\pi/3$ lies outside $[0, \\pi]$, find the angle inside $[0, \\pi]$ with the same cosine: $\\arccos(\\cos(4\\pi/3)) = 2\\pi/3$. Likewise, $\\arcsin(\\sin(5\\pi/6)) = \\pi/6$ inside $[-\\pi/2, \\pi/2]$.",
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
