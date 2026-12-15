window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "we6_03_math_eda2_numerical",
  "title": "Math 09, 10 & 12: EDA 1–2 & Numerical Methods Intensive",
  "shortTitle": "WE6 · Math: EDA 1–2 & Numerical",
  "subject": "Mathematics",
  "weekTag": "Weekly Exam 6 (EE Cebu)",
  "recommendedMinutes": 55,
  "description": "30 Python-verified REE board-exam items targeting Weekly Exam 6 Mathematics (15 EDA 1–2 + 15 Numerical Methods): continuous PDFs, independent variance rules, exponential memoryless reliability, normal empirical rule, CI sample-size ceiling, paired vs. independent t-test, p-values & Type I/II errors, one-way ANOVA, chi-square contingency tables, regression/correlation, SPC Cp/Cpk, Weibull bathtub curve, Bayes diagnostics, 2^k DOE, Scarborough error, finite-difference round-off U-curve, bisection count, Newton-Raphson, Secant/False Position, fixed-point contraction, Gauss-Seidel vs. Jacobi, LU pivoting, Lagrange interpolation, Runge phenomenon, Simpson's 1/3 & Gauss quadrature, and Euler/RK4 stability.",
  "codes": {
    "Engineering Data Analysis": "Math 09–10",
    "Numerical Methods": "Math 12"
  },
  "questions": [
    {
      "id": "we6mn-01",
      "number": 1,
      "subtopic": "Continuous Random Variables",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Continuous Random Variables"
      ],
      "category": "Computation",
      "twistType": "PDF Normalization & Upper-Tail Trap",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "A continuous random variable $X$ has probability density function $f(x) = k x^2$ for $0 \\le x \\le 3$ (and $0$ elsewhere). What is the probability **$P(X > 2)$**?",
      "choices": [
        "$8/27$",
        "$19/27$",
        "$1/3$",
        "$2/3$"
      ],
      "answerIndex": 1,
      "solution": "First normalize so $\\int_0^3 k x^2\\,dx = 1$: $$k\\left[\\frac{x^3}{3}\\right]_0^3 = 9k = 1 \\implies k = \\frac{1}{9}$$ Now integrate over the upper tail $x \\in [2, 3]$: $$P(X > 2) = \\int_2^3 \\frac{x^2}{9}\\,dx = \\left[\\frac{x^3}{27}\\right]_2^3 = \\frac{27 - 8}{27} = \\frac{19}{27} \\approx 0.7037$$",
      "calculatorTip": "With power-law PDFs $f(x) \\propto x^m$ on $[0, b]$, the CDF is simply $(x/b)^{m+1}$! Here $F(2) = (2/3)^3 = 8/27$, so $P(X > 2) = 1 - 8/27 = 19/27$ in 3 seconds!",
      "trap": "Choice A ($8/27$) computes $P(X \\le 2)$ instead of $P(X > 2)$; Choice C ($1/3$) assumes a uniform distribution over $[0, 3]$."
    },
    {
      "id": "we6mn-02",
      "number": 2,
      "subtopic": "Expectation & Variance Rules",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Expectation & Variance Rules"
      ],
      "category": "Computation",
      "twistType": "Variance-of-Difference Plus-Sign Trap",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "Two **independent** measurement errors $X$ and $Y$ have standard deviations $\\sigma_X = 4\\text{ V}$ and $\\sigma_Y = 2\\text{ V}$. What is the **standard deviation** of the combined quantity **$Z = 2X - 3Y + 15$**?",
      "choices": [
        "$2.0\\text{ V}$",
        "$5.29\\text{ V}$",
        "$14.0\\text{ V}$",
        "$10.0\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Additive constants ($+15$) never affect spread, and for **independent** variables, variances **always add** even when the variables are **subtracted** (because $(-3)^2 = +9$): $$\\text{Var}(2X - 3Y + 15) = 2^2\\,\\text{Var}(X) + (-3)^2\\,\\text{Var}(Y) = 4(4^2) + 9(2^2) = 64 + 36 = 100$$ Take the square root for standard deviation: $\\sigma_Z = \\sqrt{100} = 10.0\\text{ V}$.",
      "calculatorTip": "Lock in $\\text{Var}(aX \\pm bY + c) = a^2\\sigma_X^2 + b^2\\sigma_Y^2$ (for independent $X, Y$). Subtracting two noisy readings makes the result **more** uncertain, NEVER less!",
      "trap": "Choice A ($2.0\\text{ V}$) subtracts standard deviations directly ($2(4) - 3(2)$); Choice B ($5.29\\text{ V} = \\sqrt{64 - 36}$) puts a minus sign between the variances; Choice C ($14.0\\text{ V}$) adds standard deviations linearly ($8 + 6$) instead of adding variances."
    },
    {
      "id": "we6mn-03",
      "number": 3,
      "subtopic": "Exponential Distribution & Reliability",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Exponential Distribution & Reliability"
      ],
      "category": "Computation",
      "twistType": "Memoryless-Property Conditioning Trap",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "The lifetime of an electronic protection relay follows an **exponential distribution** with a mean time to failure (**MTTF**) of **$5{,}000\\text{ hours}$**. Given that a relay has **already operated without failure for $3{,}000\\text{ hours}$**, what is the probability that it survives **at least $2{,}000$ additional hours**?",
      "choices": [
        "$0.6703$",
        "$0.3679$",
        "$0.3297$",
        "$0.5488$"
      ],
      "answerIndex": 0,
      "solution": "The exponential distribution is **memoryless** (constant hazard rate $\\lambda = 1/\\text{MTTF} = 1/5000\\text{ h}^{-1}$): past survival gives zero wear-out penalty! $$P(T > 3000 + 2000 \\mid T > 3000) = P(T > 2000) = e^{-2000/5000} = e^{-0.4} = 0.6703$$",
      "calculatorTip": "Spot 'exponential' + 'already survived $s$ hours': ignore $s$ completely and compute $e^{-t/\\text{MTTF}}$ for the additional time $t$!",
      "trap": "Choice B ($0.3679 = e^{-1}$) computes unconditional $P(T > 5000)$ instead of conditioning on $T > 3000$; Choice C ($0.3297$) computes the probability of *failing* within $2000\\text{ h}$ instead of surviving."
    },
    {
      "id": "we6mn-04",
      "number": 4,
      "subtopic": "Normal Distribution",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Normal Distribution"
      ],
      "category": "Computation",
      "twistType": "Asymmetric Empirical-Rule Interval",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "Feeder bus voltages at a distribution substation are **normally distributed** with mean **$\\mu = 230\\text{ V}$** and standard deviation **$\\sigma = 4\\text{ V}$**. Approximately what percentage of voltage readings lie between **$222\\text{ V}$** and **$234\\text{ V}$**?",
      "choices": [
        "$68.3\\%$",
        "$95.4\\%$",
        "$81.9\\%$",
        "$13.6\\%$"
      ],
      "answerIndex": 2,
      "solution": "Convert both endpoints to $z$-scores: $$z_1 = \\frac{222 - 230}{4} = -2.0, \\qquad z_2 = \\frac{234 - 230}{4} = +1.0$$ Split at the mean ($z = 0$) using the **68–95–99.7 empirical rule**:\n- From $z = -2$ to $0$: $\\frac{1}{2}(95.45\\%) = 47.72\\%$\n- From $z = 0$ to $+1$: $\\frac{1}{2}(68.27\\%) = 34.13\\%$\nTotal probability $= 47.72\\% + 34.13\\% = 81.86\\% \\approx 81.9\\%$.",
      "calculatorTip": "Asymmetric integer $z$-bounds take 5 seconds with halves of 68–95–99.7: $\\pm 1\\sigma \\to 34.13\\%$ per side; $\\pm 2\\sigma \\to 47.72\\%$ per side; $\\pm 3\\sigma \\to 49.87\\%$ per side!",
      "trap": "Choice A ($68.3\\%$) is $[-1, +1]$; Choice B ($95.4\\%$) is $[-2, +2]$; Choice D ($13.6\\%$) subtracts $47.72\\% - 34.13\\%$ (which is the band between $+1\\sigma$ and $+2\\sigma$, not $-2\\sigma$ to $+1\\sigma$)."
    },
    {
      "id": "we6mn-05",
      "number": 5,
      "subtopic": "Confidence Intervals & Sample Size",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Confidence Intervals & Sample Size"
      ],
      "category": "Computation",
      "twistType": "Ceiling-Rounding Sample-Size Trap",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "A quality engineer wants to estimate the mean resistance of a resistor batch within a margin of error of **$E = \\pm 3\\,\\Omega$** at **$95\\%$ confidence** ($z_{0.025} = 1.96$). Historical production data gives a known standard deviation of **$\\sigma = 12\\,\\Omega$**. What is the **minimum sample size $n$** required?",
      "choices": [
        "$61$",
        "$62$",
        "$8$",
        "$43$"
      ],
      "answerIndex": 1,
      "solution": "Solve $E = z_{\\alpha/2}\\dfrac{\\sigma}{\\sqrt{n}}$ for $n$: $$n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2 = \\left(\\frac{1.96 \\times 12}{3}\\right)^2 = (7.84)^2 = 61.4656$$ Because $n = 61$ yields a margin of error slightly *larger* than $3\\,\\Omega$, sample-size calculations **always round UP** to the next whole integer: **$n = 62$**.",
      "calculatorTip": "Golden CI rule: NEVER round $n$ down—even $61.01$ rounds **UP** to $62$! Also remember: cutting the margin of error in **half** requires **$4\\times$** as many samples.",
      "trap": "Choice A ($61$) uses ordinary rounding instead of ceiling rounding and fails to meet the $\\pm 3\\,\\Omega$ specification; Choice C ($8$) forgets to square $7.84$; Choice D ($43$) uses one-sided $z = 1.645$."
    },
    {
      "id": "we6mn-06",
      "number": 6,
      "subtopic": "Hypothesis Testing",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Hypothesis Testing"
      ],
      "category": "Concept/Twist",
      "twistType": "Paired-vs-Independent t-Test Selection",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "To test whether a new capacitor-bank tuning lowers harmonic distortion, an engineer measures THD on the **same 14 distribution feeders both before and after** installation. Assuming the before-minus-after differences are approximately normal, which test is the most appropriate?",
      "choices": [
        "Two-sample $z$-test assuming $\\sigma_1$ and $\\sigma_2$ are known",
        "Two-sample independent $t$-test with $26$ degrees of freedom",
        "Chi-square goodness-of-fit test with $13$ degrees of freedom",
        "Paired $t$-test on the $14$ differences with $df = 13$"
      ],
      "answerIndex": 3,
      "solution": "Measuring the **exact same 14 feeders before and after** produces **dependent (paired)** observations. Forming $d_i = \\text{THD}_{\\text{before},i} - \\text{THD}_{\\text{after},i}$ eliminates feeder-to-feeder baseline variation and reduces the problem to a **one-sample $t$-test on the differences** with **$df = n - 1 = 14 - 1 = 13$**.",
      "calculatorTip": "Look for 'same units measured twice' (before/after, left/right, two instruments on the same sample) $\\implies$ **Paired $t$-test** with $df = n_{\\text{pairs}} - 1$!",
      "trap": "Choice B treats the 14 before and 14 after readings as two independent groups, wasting statistical power by mixing baseline differences between feeders into the noise term."
    },
    {
      "id": "we6mn-07",
      "number": 7,
      "subtopic": "Hypothesis Testing",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Hypothesis Testing"
      ],
      "category": "Concept/Twist",
      "twistType": "p-Value & Type I / Type II Error Interpretation",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "A hypothesis test at significance level **$\\alpha = 0.05$** yields a **$p$-value of $0.018$**, so the engineer **rejects $H_0$**. Which statement is strictly accurate?",
      "choices": [
        "If $H_0$ is actually true, rejecting it is a Type I error (whose pre-set maximum probability is $\\alpha = 0.05$), and $p = 0.018$ is the probability of observing a test statistic at least this extreme assuming $H_0$ is true.",
        "There is a $1.8\\%$ probability that the null hypothesis $H_0$ is true.",
        "The probability of a Type II error ($\\beta$) is equal to $0.018$.",
        "Rejecting $H_0$ proves with $98.2\\%$ certainty that $H_0$ is false."
      ],
      "answerIndex": 0,
      "solution": "By definition, **$p$-value** $= P(\\text{data at least this extreme} \\mid H_0\\text{ is true})$. Because $p = 0.018 < \\alpha = 0.05$, we reject $H_0$. If $H_0$ were actually true, rejecting it would be a **Type I error** (false positive, controlled at $\\alpha$). Importantly, a $p$-value is **NOT** $P(H_0\\text{ is true})$ and is **NOT** $\\beta$!",
      "calculatorTip": "Mnemonic: **p is low, null must go** ($p < \\alpha \\implies$ reject $H_0$). **Type I ($\\alpha$)** = false alarm (reject true $H_0$); **Type II ($\\beta$)** = missed fault (fail to reject false $H_0$); **Power** $= 1 - \\beta$.",
      "trap": "Choices B and D are the single most widespread statistical fallacies—a $p$-value is $P(\\text{data} \\mid H_0)$, NEVER $P(H_0 \\mid \\text{data})$!"
    },
    {
      "id": "we6mn-08",
      "number": 8,
      "subtopic": "Analysis of Variance (ANOVA)",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Analysis of Variance (ANOVA)"
      ],
      "category": "Computation",
      "twistType": "ANOVA Degrees-of-Freedom & F-Ratio Calculation",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "A one-way **ANOVA** compares breakdown voltages across **$k = 4$** insulating oil brands using **$N = 24$** total specimens ($6$ per brand). The sums of squares are **$\\text{SS}_{\\text{between}} = 180$** and **$\\text{SS}_{\\text{within}} = 240$**. What are the degrees of freedom $(df_1, df_2)$ and the **$F$-statistic**?",
      "choices": [
        "$(4, 20)$ and $F = 3.75$",
        "$(3, 23)$ and $F = 5.75$",
        "$(3, 20)$ and $F = 5.00$",
        "$(3, 20)$ and $F = 0.75$"
      ],
      "answerIndex": 2,
      "solution": "For one-way ANOVA with $k = 4$ groups and $N = 24$ total observations:\n- $df_1 = df_{\\text{between}} = k - 1 = 4 - 1 = 3 \\implies \\text{MSB} = \\dfrac{180}{3} = 60.0$\n- $df_2 = df_{\\text{within}} = N - k = 24 - 4 = 20 \\implies \\text{MSW} = \\dfrac{240}{20} = 12.0$\n- $F = \\dfrac{\\text{MSB}}{\\text{MSW}} = \\dfrac{60.0}{12.0} = 5.00$",
      "calculatorTip": "Sanity check on ANOVA $df$: $df_{\\text{between}} + df_{\\text{within}} = (k - 1) + (N - k) = N - 1 = df_{\\text{total}}$ ($3 + 20 = 23$!). Always divide SS by its $df$ BEFORE taking the $F$-ratio!",
      "trap": "Choice D ($F = 0.75$) divides $\\text{SS}_{\\text{between}}/\\text{SS}_{\\text{within}}$ directly without dividing by degrees of freedom first; Choice A uses $k$ instead of $k - 1$."
    },
    {
      "id": "we6mn-09",
      "number": 9,
      "subtopic": "Chi-Square Tests",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Chi-Square Tests"
      ],
      "category": "Computation",
      "twistType": "Contingency-Table Expected Count & df Formula",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "In a **$3 \\times 4$ contingency table** testing whether outage cause is independent of feeder zone across **$200$** outage records, a particular cell sits in a row with total **$60$** and a column with total **$50$**. What are the **expected count $E_{ij}$** for that cell and the **degrees of freedom** for the $\\chi^2$ test?",
      "choices": [
        "$E_{ij} = 16.7$ and $df = 11$",
        "$E_{ij} = 15.0$ and $df = 6$",
        "$E_{ij} = 15.0$ and $df = 12$",
        "$E_{ij} = 27.5$ and $df = 6$"
      ],
      "answerIndex": 1,
      "solution": "Under independence, the expected count is: $$E_{ij} = \\frac{(\\text{Row Total})(\\text{Column Total})}{\\text{Grand Total}} = \\frac{60 \\times 50}{200} = 15.0$$ For an $r \\times c$ contingency table, degrees of freedom are: $$df = (r - 1)(c - 1) = (3 - 1)(4 - 1) = 2 \\times 3 = 6$$",
      "calculatorTip": "Distinguish the two $\\chi^2$ $df$ rules: **Goodness-of-fit** (1 row of $k$ categories) has $df = k - 1$; **Independence** ($r \\times c$ table) has $df = (r - 1)(c - 1)$!",
      "trap": "Choice A uses $df = rc - 1 = 11$ (the goodness-of-fit formula for 12 cells!) and divides $200/12$; Choice C uses $r \\times c = 12$ without subtracting $1$ from each dimension."
    },
    {
      "id": "we6mn-10",
      "number": 10,
      "subtopic": "Simple Linear Regression & Correlation",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Simple Linear Regression & Correlation"
      ],
      "category": "Computation",
      "twistType": "Regression Slope Sign & R² Interpretation",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "For a bivariate engineering dataset, $\\bar{x} = 10$, $\\bar{y} = 50$, $s_x = 4$, $s_y = 10$, and the Pearson correlation coefficient is **$r = -0.80$**. What is the least-squares regression line $\\hat{y} = b_0 + b_1 x$, and what percentage of the variation in $y$ is explained by linear regression on $x$?",
      "choices": [
        "$\\hat{y} = 30 + 2.0x$, explaining $80\\%$ of variation",
        "$\\hat{y} = 53.2 - 0.32x$, explaining $64\\%$ of variation",
        "$\\hat{y} = 70 - 2.0x$, explaining $80\\%$ of variation",
        "$\\hat{y} = 70 - 2.0x$, explaining $64\\%$ of variation"
      ],
      "answerIndex": 3,
      "solution": "Compute the least-squares slope and intercept directly from summary statistics: $$b_1 = r\\frac{s_y}{s_x} = (-0.80)\\frac{10}{4} = -2.0$$ Because the regression line always passes through $(\\bar{x}, \\bar{y})$: $$b_0 = \\bar{y} - b_1\\bar{x} = 50 - (-2.0)(10) = 70$$ The fraction of variation in $y$ explained by the linear model is the **coefficient of determination** $R^2 = r^2 = (-0.80)^2 = 0.64$ (**$64\\%$**).",
      "calculatorTip": "Two quick regression sanity checks: (1) $b_1$ ALWAYS has the **same sign** as $r$ and has units of $y/x$ ($s_y$ on top!); (2) **explained variance is $r^2$**, NEVER $|r|$!",
      "trap": "Choice B inverts $s_x/s_y$ ($-0.80 \\times 4/10 = -0.32$); Choice C forgets to square $r$ when reporting explained variation; Choice A drops the minus sign on $r$."
    },
    {
      "id": "we6mn-11",
      "number": 11,
      "subtopic": "Simple Linear Regression & Correlation",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Simple Linear Regression & Correlation"
      ],
      "category": "Concept/Twist",
      "twistType": "Zero-Correlation Nonlinearity Trap",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "An engineer computes Pearson's correlation coefficient **$r = 0.00$** between input angle $x \\in [-2, 2]$ and measured output $y = x^2$. What can you conclude?",
      "choices": [
        "There is no linear correlation between $x$ and $y$, even though $y$ has a strong exact nonlinear (quadratic) dependence on $x$.",
        "$x$ and $y$ are statistically independent.",
        "The calculation must contain an arithmetic error because deterministic functions always have $|r| = 1$.",
        "The standard deviation $s_y$ must equal zero."
      ],
      "answerIndex": 0,
      "solution": "Pearson's $r$ measures **only the strength and direction of a straight-line (linear) relationship**. For a symmetric parabola $y = x^2$ centered on $[-2, 2]$, the positive slope on the right cancels the negative slope on the left, producing **$r = 0$** even though $y$ is $100\\%$ determined by $x$! Remember: **independence $\\implies r = 0$**, but **$r = 0 \\not\\implies$ independence**.",
      "calculatorTip": "Always plot the data before trusting $r$ alone: $r = 0$ only rules out a **linear** trend—never curved relationships!",
      "trap": "Choice B reverses the logical implication (independence implies $r = 0$, NOT the converse!); Choice C mistakenly thinks $|r| = 1$ applies to nonlinear curves."
    },
    {
      "id": "we6mn-12",
      "number": 12,
      "subtopic": "Statistical Process Control (SPC)",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Statistical Process Control (SPC)"
      ],
      "category": "Computation",
      "twistType": "Off-Center Process Cp-vs-Cpk Trap",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "A capacitor-winding process has specification limits **$94\\,\\mu\\text{F}$ to $106\\,\\mu\\text{F}$**. The process standard deviation is **$\\sigma = 1.0\\,\\mu\\text{F}$**, but the process mean has drifted off-center to **$\\mu = 103\\,\\mu\\text{F}$**. What are the process capability indices **$C_p$** and **$C_{pk}$**?",
      "choices": [
        "$C_p = 2.00$ and $C_{pk} = 2.00$",
        "$C_p = 1.00$ and $C_{pk} = 3.00$",
        "$C_p = 2.00$ and $C_{pk} = 1.00$",
        "$C_p = 2.00$ and $C_{pk} = 3.00$"
      ],
      "answerIndex": 2,
      "solution": "$C_p$ checks **spread** relative to the specification width ($6\\sigma$): $$C_p = \\frac{\\text{USL} - \\text{LSL}}{6\\sigma} = \\frac{106 - 94}{6(1.0)} = 2.00$$ $C_{pk}$ penalizes **off-centering** by taking the **smaller** distance to the nearest spec limit divided by $3\\sigma$: $$C_{pk} = \\min\\!\\left(\\frac{\\text{USL} - \\mu}{3\\sigma},\\; \\frac{\\mu - \\text{LSL}}{3\\sigma}\\right) = \\min\\!\\left(\\frac{106 - 103}{3},\\; \\frac{103 - 94}{3}\\right) = \\min(1.00, 3.00) = 1.00$$",
      "calculatorTip": "Guarantee check: **$C_{pk} \\le C_p$ ALWAYS** (with equality only when $\\mu$ sits dead-center)! That instantly kills Choices B and D where $C_{pk} > C_p$!",
      "trap": "Choice A ignores the mean shift; Choice D takes `max` instead of `min` (violating $C_{pk} \\le C_p$)."
    },
    {
      "id": "we6mn-13",
      "number": 13,
      "subtopic": "Reliability Engineering",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Reliability Engineering"
      ],
      "category": "Concept/Twist",
      "twistType": "Weibull Shape-Parameter Bathtub Mapping",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "In the Weibull reliability model for power-system equipment, which value of the shape parameter **$\\beta$** characterizes **wear-out failures** (an *increasing* failure rate over age, as on the right side of the bathtub curve)?",
      "choices": [
        "$\\beta < 1$",
        "$\\beta > 1$",
        "$\\beta = 1$",
        "$\\beta = 0$"
      ],
      "answerIndex": 1,
      "solution": "The Weibull hazard (failure) rate is $h(t) = \\dfrac{\\beta}{\\eta}\\left(\\dfrac{t}{\\eta}\\right)^{\\beta - 1}$:\n- **$\\beta < 1$:** Decreasing hazard rate (**infant mortality** / burn-in failures)\n- **$\\beta = 1$:** Constant hazard rate (**random failures** — reduces exactly to the exponential distribution!)\n- **$\\beta > 1$:** Increasing hazard rate (**wear-out / aging** failures, e.g., insulation degradation and bearing fatigue)",
      "calculatorTip": "Look at the exponent $(\\beta - 1)$ on $t$: positive exponent ($\\beta > 1$) means failure rate grows with time $t$ (wear-out); zero exponent ($\\beta = 1$) means flat/exponential!",
      "trap": "Choice A ($\\beta < 1$) is infant mortality (decreasing hazard rate); Choice C ($\\beta = 1$) is constant random failure (memoryless exponential)."
    },
    {
      "id": "we6mn-14",
      "number": 14,
      "subtopic": "Bayes' Theorem",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Bayes' Theorem"
      ],
      "category": "Computation",
      "twistType": "Base-Rate Fallacy in Fault Diagnostics",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "Across a fleet of substation bushings, **$2\\%$** actually have an internal moisture defect. A diagnostic sensor detects a true defect **$95\\%$** of the time ($P(+\\mid D) = 0.95$) and triggers a false alarm **$5\\%$** of the time on a healthy bushing ($P(+\\mid D^c) = 0.05$). If a bushing triggers a positive alarm, what is the probability that it **actually has a defect**?",
      "choices": [
        "$95.0\\%$",
        "$50.0\\%$",
        "$38.0\\%$",
        "$27.9\\%$"
      ],
      "answerIndex": 3,
      "solution": "Apply **Bayes' Theorem** (or imagine $1{,}000$ bushings: $20$ defective, $980$ healthy):\n- True alarms: $20 \\times 0.95 = 19$\n- False alarms: $980 \\times 0.05 = 49$\n- Total alarms: $19 + 49 = 68$\n$$P(D \\mid +) = \\frac{19}{68} = 27.9\\%$$ Even with a '$95\\%$ accurate' sensor, rare base rates mean most single alarms are false alarms until confirmed by a second test!",
      "calculatorTip": "The **1,000-unit natural-frequency table** beats memorizing Bayes symbols every time: split $1000 \\to$ defective vs. healthy, count alarms in each group, and take $\\text{true alarms} / \\text{all alarms}$!",
      "trap": "Choice A ($95.0\\%$) commits the classic **base-rate fallacy**, confusing $P(+\\mid D)$ with $P(D\\mid +)$!"
    },
    {
      "id": "we6mn-15",
      "number": 15,
      "subtopic": "Design of Experiments (DOE)",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Design of Experiments (DOE)"
      ],
      "category": "Computation",
      "twistType": "Factorial Run-Count & Replicate Multiplication",
      "sourceTag": "WE6 Math 09–10 Original",
      "prompt": "An engineer designs a full **$2^4$ factorial experiment** (4 factors, each at 2 levels) with **$2$ full replicates** (and no center points) to optimize solar-inverter efficiency. How many **total experimental runs** are required, and how many **two-factor interactions** can be estimated?",
      "choices": [
        "$32$ total runs and $6$ two-factor interactions",
        "$16$ total runs and $4$ two-factor interactions",
        "$32$ total runs and $4$ two-factor interactions",
        "$64$ total runs and $6$ two-factor interactions"
      ],
      "answerIndex": 0,
      "solution": "A single replicate of a $2^k$ design has $2^4 = 16$ distinct factor-level combinations. With $r = 2$ replicates, total runs $= r \\cdot 2^k = 2 \\times 16 = 32$. The number of two-factor interactions among $k = 4$ factors ($A, B, C, D$) is: $$\\binom{4}{2} = \\frac{4 \\times 3}{2} = 6 \\quad (AB, AC, AD, BC, BD, CD)$$",
      "calculatorTip": "Quick $2^k$ checklist: combinations $= 2^k$; total runs with $r$ replicates $= r \\cdot 2^k$; $m$-factor interactions $= \\binom{k}{m}$.",
      "trap": "Choice B forgets to multiply by $2$ replicates; Choice C confuses the $4$ *main* effects with the $6$ *two-factor* interactions; Choice D computes $(2^4)^2$ instead of $2 \\times 2^4$."
    },
    {
      "id": "we6mn-16",
      "number": 16,
      "subtopic": "Error Analysis & Significant Figures",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Error Analysis & Significant Figures"
      ],
      "category": "Computation",
      "twistType": "Scarborough Criterion (0.5 × 10^(2-n)%) Formula",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Using Scarborough's criterion, what pre-specified percent relative error tolerance **$\\varepsilon_s$** guarantees that an iterative numerical result is accurate to at least **$n = 4$ significant figures**?",
      "choices": [
        "$0.05\\%$",
        "$0.0005\\%$",
        "$0.005\\%$",
        "$0.5\\%$"
      ],
      "answerIndex": 2,
      "solution": "Scarborough's stopping criterion for at least $n$ correct significant digits is: $$\\varepsilon_s = (0.5 \\times 10^{2 - n})\\%$$ For $n = 4$: $$\\varepsilon_s = (0.5 \\times 10^{2 - 4})\\% = (0.5 \\times 10^{-2})\\% = 0.005\\%$$ (Equivalently, fractional tolerance $5 \\times 10^{-5}$.)",
      "calculatorTip": "Anchor check: $n = 2$ digits $\\to 0.5\\%$; each extra digit shifts the decimal one place left: $n = 3 \\to 0.05\\%$, **$n = 4 \\to 0.005\\%$**, $n = 5 \\to 0.0005\\%$!",
      "trap": "Choice A ($0.05\\%$) is for $n = 3$ significant digits; Choice B ($0.0005\\%$) uses $10^{-n}$ instead of $10^{2-n}$ (forgetting the $\\times 100$ already baked into `%`!)."
    },
    {
      "id": "we6mn-17",
      "number": 17,
      "subtopic": "Error Analysis & Finite Differences",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Error Analysis & Finite Differences"
      ],
      "category": "Concept/Twist",
      "twistType": "Total-Error U-Curve Step-Size Trap",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "When estimating $f'(x)$ on a computer with finite-precision floating-point arithmetic using a finite-difference formula, what happens to the **total error** if you keep shrinking the step size **$h$** indefinitely toward machine epsilon (e.g., $h = 10^{-14}$)?",
      "choices": [
        "Total error drops monotonically toward zero because truncation error scales with $h$ or $h^2$.",
        "Truncation error shrinks, but round-off error (subtractive cancellation in $f(x+h) - f(x)$ divided by tiny $h$) explodes—causing total error to turn back upward.",
        "Round-off error shrinks to zero while truncation error explodes.",
        "Both truncation error and round-off error stay unchanged once $h < 10^{-3}$."
      ],
      "answerIndex": 1,
      "solution": "In numerical differentiation, **truncation error** decreases as $O(h)$ or $O(h^2)$ when $h \\to 0$, **but** subtracting two nearly equal numbers $f(x+h) - f(x)$ suffers **subtractive cancellation** and dividing by tiny $h$ magnifies round-off error as $O(\\varepsilon_{\\text{mach}}/h)$. Total error therefore follows a **U-shaped curve** with an optimal step size $h^* > 0$—making $h$ too small actually *ruins* accuracy!",
      "calculatorTip": "Remember the U-curve: **large $h$** = truncation error dominates; **tiny $h$** = round-off / subtractive cancellation dominates!",
      "trap": "Choice A ignores finite-precision floating-point arithmetic—that's true only in exact pure calculus, NOT on a computer!"
    },
    {
      "id": "we6mn-18",
      "number": 18,
      "subtopic": "Root-Finding: Bisection Method",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding: Bisection Method"
      ],
      "category": "Computation",
      "twistType": "Bisection Width-Halving Ceiling Formula",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "The **bisection method** is applied to a continuous function with a sign change on the interval **$[1, 5]$**. What is the **minimum number of iterations** guaranteed to reduce the interval width (maximum absolute error bound) to at most **$0.001$**?",
      "choices": [
        "$10$",
        "$11$",
        "$13$",
        "$12$"
      ],
      "answerIndex": 3,
      "solution": "After $n$ bisections of an interval of width $b - a = 5 - 1 = 4$, the width is $\\dfrac{b - a}{2^n}$. Requiring $\\dfrac{4}{2^n} \\le 0.001$ gives $2^n \\ge 4{,}000$: $$n \\ge \\log_2(4{,}000) = \\frac{\\ln(4000)}{\\ln 2} = 11.966 \\implies n = 12$$ Check: $2^{11} = 2{,}048 < 4{,}000$ (not enough), while $2^{12} = 4{,}096 \\ge 4{,}000$ (guaranteed!).",
      "calculatorTip": "Memorize powers of 2 up to $2^{12} = 4096$: $2^{10} = 1024$, $2^{11} = 2048$, $2^{12} = 4096$—you can solve bisection iteration counts in your head!",
      "trap": "Choice A ($10$) forgets the initial width $b - a = 4$ (just checks $2^{10} > 1000$); Choice B ($11$) rounds down or uses $b - a = 2$."
    },
    {
      "id": "we6mn-19",
      "number": 19,
      "subtopic": "Root-Finding: Newton–Raphson",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding: Newton–Raphson"
      ],
      "category": "Computation",
      "twistType": "Two-Iteration Newton-Raphson Sign Check",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Using the **Newton–Raphson method** starting at **$x_0 = 2.0$** for the equation **$f(x) = x^3 - 2x - 5 = 0$**, what is the approximation **$x_2$** after **two iterations**?",
      "choices": [
        "$2.09457$",
        "$2.10000$",
        "$2.10543$",
        "$1.90000$"
      ],
      "answerIndex": 0,
      "solution": "With $f(x) = x^3 - 2x - 5$ and $f'(x) = 3x^2 - 2$:\n1. **Iteration 1:** $f(2) = 8 - 4 - 5 = -1$, $f'(2) = 3(4) - 2 = 10$: $$x_1 = 2.0 - \\frac{-1}{10} = 2.10000$$\n2. **Iteration 2:** $f(2.1) = 9.261 - 4.2 - 5 = 0.061$, $f'(2.1) = 3(4.41) - 2 = 11.23$: $$x_2 = 2.1 - \\frac{0.061}{11.23} = 2.09457$$",
      "calculatorTip": "On a Casio fx-991ES/EX, store `2 -> Ans`, then type `Ans - (Ans^3 - 2Ans - 5)/(3Ans^2 - 2)` and press `=` twice—zero transcription errors!",
      "trap": "Choice B ($2.10000$) stops after only *one* iteration ($x_1$); Choice C ($2.10543$) adds $+f(x_1)/f'(x_1)$ instead of subtracting; Choice D ($1.90000$) drops the minus sign on $f(2) = -1$."
    },
    {
      "id": "we6mn-20",
      "number": 20,
      "subtopic": "Root-Finding: Method Selection & Failure Cases",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding: Method Selection & Failure Cases"
      ],
      "category": "Concept/Twist",
      "twistType": "Bracketing vs. Open-Method Failure Modes",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Which root-finding statement is **mathematically true**?",
      "choices": [
        "Bisection can locate the root $x = 0$ of $f(x) = x^2$ on $[-1, 1]$ because $f$ is continuous and has a root inside the interval.",
        "Newton–Raphson always maintains quadratic convergence even at a repeated (double) root such as $f(x) = (x - 3)^2$.",
        "Secant method avoids computing derivatives $f'(x)$ analytically, has superlinear convergence order $\\approx 1.618$, and does not require its two initial guesses to bracket the root.",
        "False Position (Regula Falsi) always converges faster than Bisection on every continuous function."
      ],
      "answerIndex": 2,
      "solution": "Check each statement:\n- **Secant method** replaces $f'(x_i)$ with a finite-difference slope from $(x_{i-1}, x_i)$, needs **no bracketing**, and converges at golden-ratio order $\\phi \\approx 1.618$ (**True!**).\n- **Choice A is false:** $f(x) = x^2 \\ge 0$ never changes sign (even-multiplicity tangent root), so Bisection cannot bracket it.\n- **Choice B is false:** At a multiple root ($f'(r) = 0$), standard Newton–Raphson degrades from **quadratic** to **linear** convergence.\n- **Choice D is false:** False Position can **stagnate** with one fixed endpoint on strongly curved functions, running much *slower* than Bisection!",
      "calculatorTip": "Four root-finding traps in one card: even root breaks Bisection; multiple root degrades Newton to linear; strong curvature stalls False Position; Secant = open method, order $1.618$, no $f'(x)$!",
      "trap": "Choice D is a classic board trap—students assume False Position is always 'better Bisection', forgetting its one-sided stagnation failure mode!"
    },
    {
      "id": "we6mn-21",
      "number": 21,
      "subtopic": "Root-Finding: Fixed-Point Iteration",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding: Fixed-Point Iteration"
      ],
      "category": "Computation",
      "twistType": "Fixed-Point Derivative Contraction Test (|g'(r)| < 1)",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "To find the positive root **$r = 3$** of $x^2 - 2x - 3 = 0$ by **fixed-point iteration** ($x_{k+1} = g(x_k)$) starting near $x_0 = 2.8$, consider two rearrangements: $g_1(x) = \\dfrac{x^2 - 3}{2}$ and $g_2(x) = \\sqrt{2x + 3}$. Which rearrangement is **guaranteed to converge locally** near $r = 3$?",
      "choices": [
        "Only $g_1(x)$, because $|g_1'(3)| = 3 > 1$.",
        "Only $g_2(x)$, because $|g_2'(3)| = 1/3 < 1$ while $|g_1'(3)| = 3 > 1$.",
        "Both $g_1(x)$ and $g_2(x)$, because both satisfy $g(3) = 3$.",
        "Neither, because fixed-point iteration only works on linear equations."
      ],
      "answerIndex": 1,
      "solution": "Local convergence of fixed-point iteration $x_{k+1} = g(x_k)$ requires the contraction condition **$|g'(r)| < 1$** near the root $r = 3$:\n- $g_1'(x) = x \\implies |g_1'(3)| = 3 > 1$ (**diverges!**)\n- $g_2'(x) = \\dfrac{1}{\\sqrt{2x + 3}} \\implies |g_2'(3)| = \\dfrac{1}{\\sqrt{9}} = \\dfrac{1}{3} < 1$ (**converges monotonically!**)",
      "calculatorTip": "Fast test: differentiate $g(x)$ and plug in the approximate root. If $|g'(r)| < 1$, errors shrink every step; if $|g'(r)| > 1$, errors blow up!",
      "trap": "Choice C is the #1 fixed-point mistake—algebraic equivalence ($g(r) = r$) does NOT guarantee convergence!"
    },
    {
      "id": "we6mn-22",
      "number": 22,
      "subtopic": "Linear Systems: Gauss–Seidel vs. Jacobi",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems: Gauss–Seidel vs. Jacobi"
      ],
      "category": "Computation",
      "twistType": "Immediate-Update Gauss-Seidel vs. Jacobi Trap",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Solve the strictly diagonally dominant system $4x + y = 9$ and $x + 5y = 12$ starting from $(x^{(0)}, y^{(0)}) = (0, 0)$. What is the **first iteration $(x^{(1)}, y^{(1)})$** using the **Gauss–Seidel method**?",
      "choices": [
        "$(2.25,\\; 2.40)$",
        "$(1.80,\\; 2.04)$",
        "$(2.00,\\; 2.00)$",
        "$(2.25,\\; 1.95)$"
      ],
      "answerIndex": 3,
      "solution": "Isolate the diagonal unknowns: $x = \\dfrac{9 - y}{4}$ and $y = \\dfrac{12 - x}{5}$.\n- Step 1: $x^{(1)} = \\dfrac{9 - y^{(0)}}{4} = \\dfrac{9 - 0}{4} = 2.25$.\n- Step 2 (**Gauss–Seidel uses the newly updated $x^{(1)} = 2.25$ immediately!**): $$y^{(1)} = \\frac{12 - x^{(1)}}{5} = \\frac{12 - 2.25}{5} = \\frac{9.75}{5} = 1.95$$",
      "calculatorTip": "Spot the ONLY difference between Jacobi and Gauss–Seidel: **Jacobi** holds all old values until the sweep ends ($y^{(1)}_J = 12/5 = 2.40$); **Gauss–Seidel** plugs in fresh values right away ($y^{(1)}_{GS} = 1.95$)!",
      "trap": "Choice A ($(2.25, 2.40)$) is the **Jacobi** first iteration (reusing old $x^{(0)} = 0$ for $y^{(1)}$)! Choice C is the exact solution $(33/19, 39/19)$ rounded loosely."
    },
    {
      "id": "we6mn-23",
      "number": 23,
      "subtopic": "Linear Systems: Direct Methods & Conditioning",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems: Direct Methods & Conditioning"
      ],
      "category": "Concept/Twist",
      "twistType": "LU-Reuse & Partial-Pivoting Purpose",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "When solving a large linear system $A\\mathbf{x} = \\mathbf{b}$ with **the exact same coefficient matrix $A$** for **$50$ different right-hand-side load vectors $\\mathbf{b}_1, \\dots, \\mathbf{b}_{50}$**, why is **LU decomposition (with partial pivoting)** strongly preferred over repeating full Gaussian elimination $50$ times?",
      "choices": [
        "Factoring $PA = LU$ costs $O(n^3)$ only once; each new load vector then requires only $O(n^2)$ forward and backward substitution.",
        "LU decomposition reduces the cost of factoring $A$ from $O(n^3)$ down to $O(n)$.",
        "LU decomposition eliminates the need for pivoting even when a diagonal entry of $A$ is zero.",
        "LU decomposition converts an ill-conditioned matrix into a well-conditioned matrix with condition number $\\kappa = 1$."
      ],
      "answerIndex": 0,
      "solution": "The expensive elimination work ($\\approx \\frac{2}{3}n^3$ operations) depends **only on $A$** and is saved once inside the triangular factors $L$ and $U$. Solving for each new $\\mathbf{b}_k$ takes just forward substitution ($L\\mathbf{y} = P\\mathbf{b}_k$) and back substitution ($U\\mathbf{x}_k = \\mathbf{y}$), costing only $O(n^2)$ each! Partial pivoting ($P$) is still vital to avoid zero/tiny pivots and control round-off growth.",
      "calculatorTip": "Cost anchor: **Factor once = $O(n^3)$**; **Solve per RHS = $O(n^2)$**. And remember: **pivoting fixes small pivots**, while **conditioning ($\\kappa(A)$)** is an intrinsic sensitivity of $A$ itself!",
      "trap": "Choice C is false—without pivoting, a zero on the diagonal breaks $A = LU$; Choice D is false—no factorization changes the intrinsic condition number of $A$."
    },
    {
      "id": "we6mn-24",
      "number": 24,
      "subtopic": "Polynomial Interpolation",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Polynomial Interpolation"
      ],
      "category": "Computation",
      "twistType": "Unequally-Spaced Lagrange Quadratic Evaluation",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Given the three data points **$(0, 1)$, $(1, 3)$, and $(3, 13)$**, use **quadratic Lagrange (or Newton divided-difference) interpolation** to estimate **$f(2)$**.",
      "choices": [
        "$8.0$",
        "$6.5$",
        "$7.0$",
        "$9.0$"
      ],
      "answerIndex": 2,
      "solution": "Evaluate the three Lagrange basis weights at $x = 2$:\n- $L_0(2) = \\dfrac{(2 - 1)(2 - 3)}{(0 - 1)(0 - 3)} = \\dfrac{-1}{3}$\n- $L_1(2) = \\dfrac{(2 - 0)(2 - 3)}{(1 - 0)(1 - 3)} = \\dfrac{-2}{-2} = 1$\n- $L_2(2) = \\dfrac{(2 - 0)(2 - 1)}{(3 - 0)(3 - 1)} = \\dfrac{2}{6} = \\dfrac{1}{3}$\nNotice $L_0 + L_1 + L_2 = -\\frac{1}{3} + 1 + \\frac{1}{3} = 1$ (always check this!). Combine: $$P_2(2) = 1\\!\\left(-\\frac{1}{3}\\right) + 3(1) + 13\\!\\left(\\frac{1}{3}\\right) = \\frac{-1 + 9 + 13}{3} = 7.0$$ (In fact, the exact unique quadratic through those points is $P_2(x) = x^2 + x + 1$, giving $P_2(2) = 7$.)",
      "calculatorTip": "Built-in Lagrange error checker: the basis weights $L_0(x) + L_1(x) + L_2(x)$ MUST sum to **$1$** at every $x$! If they don't, you flipped a sign in a denominator.",
      "trap": "Choice A ($8.0$) uses **linear** interpolation between $(1, 3)$ and $(3, 13)$, ignoring curvature from $(0, 1)$!"
    },
    {
      "id": "we6mn-25",
      "number": 25,
      "subtopic": "Polynomial Interpolation & Splines",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Polynomial Interpolation & Splines"
      ],
      "category": "Concept/Twist",
      "twistType": "Runge-Phenomenon High-Degree Oscillation Trap",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "You have **$15$ equally spaced** sensor calibration points across an interval $[a, b]$. Why is fitting a **single degree-14 polynomial** through all 15 points generally much worse than fitting **piecewise cubic splines**?",
      "choices": [
        "A degree-14 polynomial cannot pass through all 15 points exactly.",
        "High-degree polynomials on equally spaced nodes suffer from wild oscillations near the endpoints (Runge's phenomenon), whereas piecewise cubic splines remain smooth and stable.",
        "Cubic splines require fewer data points than polynomials.",
        "High-degree polynomials are always flat and cannot represent curvature."
      ],
      "answerIndex": 1,
      "solution": "While a unique degree-$(n-1)$ polynomial *does* pass through all $n$ points, pushing the degree high on **equally spaced** nodes causes severe edge oscillations known as **Runge's phenomenon**. **Piecewise cubic splines** keep every local piece low-degree (cubic) while matching values, first derivatives, and second derivatives ($C^2$ continuity) across knots—giving smooth, non-oscillating interpolation.",
      "calculatorTip": "Board rule: **many equally spaced points $\\to$ cubic splines** (or **Chebyshev nodes** if a single polynomial is required), NEVER a high-degree uniform-grid polynomial!",
      "trap": "Choice A is false—a degree-14 polynomial *does* hit every node exactly, yet still oscillates wildly *between* nodes near the ends!"
    },
    {
      "id": "we6mn-26",
      "number": 26,
      "subtopic": "Numerical Differentiation",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Differentiation"
      ],
      "category": "Computation",
      "twistType": "Centered-Difference 2h Denominator Trap",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Given $f(x) = e^x$ with step size **$h = 0.2$**, estimate **$f'(1.0)$** using the **$O(h^2)$ centered finite-difference formula**.",
      "choices": [
        "$3.0092$",
        "$2.4637$",
        "$5.4729$",
        "$2.7364$"
      ],
      "answerIndex": 3,
      "solution": "The centered first-derivative formula divides by **$2h$** (the full span from $x - h$ to $x + h$): $$f'(1.0) \\approx \\frac{f(1.2) - f(0.8)}{2(0.2)} = \\frac{e^{1.2} - e^{0.8}}{0.4} = \\frac{3.32012 - 2.22554}{0.4} = 2.7364$$ (Exact $e^1 = 2.7183$: centered error is only $0.67\\%$, vs. $\\sim 10\\%$ for forward or backward differences!)",
      "calculatorTip": "Double-check the denominator every time: **Forward/Backward** divide by **$h$** ($O(h)$); **Centered** divides by **$2h$** ($O(h^2)$)!",
      "trap": "Choice A ($3.0092$) is the forward difference; Choice B ($2.4637$) is the backward difference; Choice C ($5.4729$) forgets the $2$ in the denominator $2h$!"
    },
    {
      "id": "we6mn-27",
      "number": 27,
      "subtopic": "Numerical Integration: Simpson's 1/3 Rule",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration: Simpson's 1/3 Rule"
      ],
      "category": "Computation",
      "twistType": "Simpson's 1-4-2-4-1 Weight Pattern Check",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Estimate the integral $\\displaystyle\\int_0^2 \\frac{1}{1 + x}\\,dx$ using **Composite Simpson's $1/3$ rule** with **$n = 4$** equal subintervals ($h = 0.5$).",
      "choices": [
        "$1.1000$",
        "$1.1167$",
        "$0.9111$",
        "$1.6500$"
      ],
      "answerIndex": 0,
      "solution": "List the $5$ nodal values at $x = 0, 0.5, 1.0, 1.5, 2.0$: $y_0 = 1$, $y_1 = \\frac{2}{3}$, $y_2 = \\frac{1}{2}$, $y_3 = \\frac{2}{5}$, $y_4 = \\frac{1}{3}$. Apply the $1\\text{--}4\\text{--}2\\text{--}4\\text{--}1$ Simpson weights: $$I \\approx \\frac{h}{3}\\bigl[y_0 + 4y_1 + 2y_2 + 4y_3 + y_4\\bigr] = \\frac{0.5}{3}\\!\\left[1 + \\frac{8}{3} + 1 + \\frac{8}{5} + \\frac{1}{3}\\right] = \\frac{1}{6}(6.6) = 1.1000$$ (Compare exact $\\ln 3 = 1.0986$: only $0.13\\%$ error!)",
      "calculatorTip": "Simpson's $1/3$ checklist: **$n$ MUST be even**, prefix is **$h/3$**, and interior weights alternate **$4, 2, 4, \\dots, 2, 4$** (odd indices get **4**, even interior indices get **2**)!",
      "trap": "Choice B ($1.1167$) is the **Trapezoidal** rule; Choice C ($0.9111$) swaps the $4$ and $2$ weights ($1\\text{--}2\\text{--}4\\text{--}2\\text{--}1$); Choice D ($1.6500$) uses $h/2$ instead of $h/3$."
    },
    {
      "id": "we6mn-28",
      "number": 28,
      "subtopic": "Numerical Integration: Accuracy & Requirements",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration: Accuracy & Requirements"
      ],
      "category": "Concept/Twist",
      "twistType": "Simpson's Cubic-Exactness & Gauss-Quadrature Precision",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Which numerical integration statement is **correct** regarding polynomial exactness and subinterval requirements?",
      "choices": [
        "Simpson's $1/3$ rule is exact only up to quadratic (degree 2) polynomials and works for any integer number of subintervals $n$.",
        "Composite Trapezoidal rule has global error $O(h^4)$, matching Simpson's $1/3$ rule.",
        "Simpson's $1/3$ rule requires an even number of subintervals $n$, has global error $O(h^4)$, and integrates polynomials up to degree 3 (cubics) with zero truncation error.",
        "Two-point Gauss–Legendre quadrature is exact only up to linear (degree 1) polynomials."
      ],
      "answerIndex": 2,
      "solution": "Because the cubic error term cancels symmetrically across a two-panel parabola, **Simpson's $1/3$ rule** gains a 'bonus' degree of precision: it integrates **all cubics ($\\le$ degree 3) exactly** with global error **$O(h^4)$**, provided **$n$ is even**! Meanwhile, Trapezoidal is $O(h^2)$ (exact up to degree 1), Simpson's $3/8$ requires $n$ divisible by $3$ (also degree 3, $O(h^4)$), and $m$-point **Gauss–Legendre** is exact up to degree **$2m - 1$** (so 2-point Gauss is also exact up to degree **3**!).",
      "calculatorTip": "Memorize exactness degrees: **Trap = 1** ($O(h^2)$), **Simpson 1/3 & 3/8 = 3** ($O(h^4)$), **$m$-pt Gauss–Legendre = $2m - 1$**!",
      "trap": "Choice A misses Simpson's famous 'free cubic bonus' AND forgets the even-$n$ constraint; Choice D underestimates 2-point Gauss–Legendre (which optimizes both nodes and weights to hit degree $2(2) - 1 = 3$!)."
    },
    {
      "id": "we6mn-29",
      "number": 29,
      "subtopic": "Numerical ODE Solvers: Euler's Method",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical ODE Solvers: Euler's Method"
      ],
      "category": "Computation",
      "twistType": "Two-Step Explicit-Euler Update Trap",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "Given the initial-value problem **$\\dfrac{dy}{dx} = x + y$** with **$y(0) = 1$**, use **Euler's method** with step size **$h = 0.5$** to approximate **$y(1.0)$**.",
      "choices": [
        "$2.00$",
        "$2.50$",
        "$2.25$",
        "$3.44$"
      ],
      "answerIndex": 1,
      "solution": "March forward in two steps of $h = 0.5$ using $y_{i+1} = y_i + h\\,f(x_i, y_i)$:\n1. From $x_0 = 0$ to $x_1 = 0.5$: $$y_1 = 1.0 + 0.5(0 + 1.0) = 1.50$$\n2. From $x_1 = 0.5$ to $x_2 = 1.0$ (update **both** $x_1 = 0.5$ and $y_1 = 1.50$!): $$y_2 = 1.50 + 0.5(0.5 + 1.50) = 1.50 + 1.00 = 2.50$$",
      "calculatorTip": "Write a tiny 3-column table ($x_i$, $y_i$, slope $f(x_i, y_i)$) so you NEVER forget to increment $x_i$ on the second step!",
      "trap": "Choice A ($2.00$) takes only a single jump of $h = 1.0$ (or keeps the initial slope $1.0$ fixed); Choice C ($2.25$) forgets to update $x_1$ from $0$ to $0.5$ in Step 2; Choice D ($3.44$) is the exact analytical value $2e - 2$, NOT Euler's $h = 0.5$ estimate!"
    },
    {
      "id": "we6mn-30",
      "number": 30,
      "subtopic": "Numerical ODE Solvers: RK4 & Stability",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical ODE Solvers: RK4 & Stability"
      ],
      "category": "Concept/Twist",
      "twistType": "Explicit-Euler Stiff-ODE Blow-Up & RK4 Order",
      "sourceTag": "WE6 Math 12 Original",
      "prompt": "You solve a fast-decaying RC circuit ODE **$\\dfrac{dy}{dt} = -50 y$** ($y(0) = 1$) using **explicit Euler's method** with step size **$h = 0.05\\text{ s}$**. What happens to the numerical solution?",
      "choices": [
        "It decays smoothly and monotonically to $0$ with global error $O(h)$.",
        "It converges to the exact steady state at $t = 0.05\\text{ s}$ because explicit Euler is unconditionally stable.",
        "It remains bounded between $0$ and $1$ because the true solution decays.",
        "It oscillates with growing amplitude ($y_n = (-1.5)^n$) and blows up numerically because $|1 + h\\lambda| = |1 - 2.5| = 1.5 > 1$."
      ],
      "answerIndex": 3,
      "solution": "For the test decay ODE $y' = \\lambda y$ ($\\lambda = -50 < 0$), explicit Euler gives $y_{n+1} = (1 + h\\lambda) y_n$. With $h = 0.05$, the amplification factor is: $$1 + h\\lambda = 1 + (0.05)(-50) = 1 - 2.5 = -1.5$$ Because $|{-1.5}| > 1$, the computed sequence $1, -1.5, +2.25, -3.375, \\dots$ **oscillates and explodes** even though the real physical circuit decays smoothly! Explicit Euler requires $h \\le 2/|\\lambda| = 0.04\\text{ s}$ (whereas **implicit/backward Euler** is unconditionally stable for all $h > 0$).",
      "calculatorTip": "Memorize explicit Euler's stability limit for $y' = -ay$: **$h \\le \\dfrac{2}{a}$**! Also lock in global orders: **Euler $= O(h)$**, **Heun/Midpoint $= O(h^2)$**, **Classical RK4 $= O(h^4)$** (4 slope evaluations per step).",
      "trap": "Choice B confuses **explicit** (forward) Euler (conditionally stable!) with **implicit** (backward) Euler (unconditionally stable for decay ODEs)."
    }
  ]
});
