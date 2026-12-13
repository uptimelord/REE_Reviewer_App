window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "overhaul_math_eda_numerical",
  "title": "Rank-1 Overhaul: Engineering Data Analysis & Numerical Methods",
  "shortTitle": "Overhaul: EDA & Numerical",
  "subject": "Mathematics",
  "weekTag": "PRC 2024-40 High-Weight Core",
  "recommendedMinutes": 120,
  "description": "70 Python-verified REE board-exam items closing the two biggest PRC 2024-40 Mathematics gaps: Engineering Data Analysis (35 items: inference, hypothesis testing, ANOVA, regression SST/SSR/SSE, DOE, Weibull reliability, control charts, discrete model choice) and Numerical Methods & Analysis (35 items: root-finding, linear systems, interpolation, differentiation/integration, ODE solvers & error analysis), balanced 40% concept/judgment (28) and 60% computation (42).",
  "codes": {
    "Engineering Data Analysis": "EDA 1 & 2",
    "Numerical Methods": "Numerical"
  },
  "questions": [
    {
      "id": "omath-01",
      "number": 1,
      "subtopic": "Discrete Model Selection",
      "category": "Concept/Judgment",
      "twistType": "Assumption Failure",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "A crate holds $15$ protective relays, of which $4$ have faulty coils. A technician draws $5$ relays **without replacement** to test. Why does the **Binomial** distribution fail to give the exact probability of finding $2$ faulty relays, and which model is exact?",
      "choices": [
        "Binomial requires an even sample size $n$, so an odd sample of $5$ must switch to Geometric.",
        "Because defects are rare events over time, the Poisson distribution is exact for any finite crate.",
        "Binomial remains exact whenever the initial defect ratio $4/15$ is used as constant $p$.",
        "Without replacement from a small lot, defect odds shift each draw; Hypergeometric is exact."
      ],
      "answerIndex": 3,
      "solution": "Binomial trials must be independent with constant success probability $p$. Sampling $5$ out of $15$ relays **without replacement** makes each draw dependent on prior draws (changing the remaining good/bad counts), so the **Hypergeometric** distribution gives the exact probability. (Correct answer: Choice D.)",
      "calculatorTip": "Rule of thumb: without replacement from a finite lot with $n > 0.05 N$ requires Hypergeometric, not Binomial.",
      "trap": "Choice A: Geometric counts trials until the first success, not defects in a fixed sample, and Binomial allows any positive integer $n$. Choice B: Poisson models arrivals over continuous time/space with no finite upper cap, not fixed-lot sampling without replacement. Choice C: Because $n/N = 5/15 = 33\\% > 5\\%$, removing relays alters the remaining ratio noticeably on every draw, violating constant $p$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Discrete Model Selection"
      ]
    },
    {
      "id": "omath-02",
      "number": 2,
      "subtopic": "Descriptive Statistics",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "A transmission line patrol drives an **equal distance** of $30\\text{ km}$ uphill at $30\\text{ km/h}$ and $30\\text{ km}$ downhill back at $60\\text{ km/h}$. Which measure of center gives the true average speed for the round trip, and why does the plain Arithmetic Mean fail?",
      "choices": [
        "Geometric Mean; multiplying both speeds and taking the square root accounts for varying slopes.",
        "Arithmetic Mean; averaging $30$ and $60\\text{ km/h}$ works whenever both legs share the same distance.",
        "Harmonic Mean; more time is spent at the slower speed, so Arithmetic Mean overstates it.",
        "Median; sorting the two leg speeds automatically removes the bias of unequal travel times."
      ],
      "answerIndex": 2,
      "solution": "Average speed is total distance divided by total time: $\\frac{60\\text{ km}}{1\\text{ h} + 0.5\\text{ h}} = 40\\text{ km/h}$, which matches the **Harmonic Mean** $\\frac{2(30)(60)}{30 + 60} = 40\\text{ km/h}$. Because the crew spends twice as much time traveling slowly, the plain Arithmetic Mean ($45\\text{ km/h}$) always overstates equal-distance average speed. (Correct answer: Choice C.)",
      "calculatorTip": "Match the fixed quantity: equal distance $\\to$ Harmonic Mean; equal time $\\to$ Arithmetic Mean; compounding ratios $\\to$ Geometric Mean.",
      "trap": "Choice A: Geometric Mean averages compounding multiplicative growth ratios, not equal-distance rates ($\\sqrt{30\\times 60} = 42.43\\text{ km/h} \\ne 40\\text{ km/h}$). Choice B: Arithmetic Mean applies only when each speed lasts for equal **time**, not equal distance; here $45\\text{ km/h}$ overestimates the true $40\\text{ km/h}$. Choice D: With two values, the median equals the arithmetic midpoint ($45\\text{ km/h}$), which still ignores the longer duration spent uphill.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics"
      ]
    },
    {
      "id": "omath-03",
      "number": 3,
      "subtopic": "Statistical Inference",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "An engineer measures breakdown voltage on $n = 15$ normally distributed insulation coupons, obtaining $\\bar{x}$ and sample standard deviation $s$, while the true population $\\sigma$ is **unknown**. Which distribution must be used to construct a $95\\%$ confidence interval for $\\mu$, and what goes wrong if a standard Normal $Z$-multiplier ($1.96$) is used instead?",
      "choices": [
        "Student's $t$ ($df = 14$); using $Z$ ignores spread uncertainty, yielding too narrow a CI.",
        "Standard Normal $Z$; knowing sample $s$ makes $Z = 1.96$ exact for any normal population size.",
        "Student's $t$ ($df = 15$); using $Z$ makes the interval unnecessarily wide and reduces confidence.",
        "Chi-Square ($df = 14$); $t$ applies only when the population standard deviation $\\sigma$ is known."
      ],
      "answerIndex": 0,
      "solution": "When $\\sigma$ is unknown and $n < 30$ (from an approximately Normal population), the ratio $(\\bar{X} - \\mu)/(s/\\sqrt{n})$ follows **Student's $t$ distribution with $df = n - 1 = 14$**, which has heavier tails than $Z$. Using $Z = 1.96$ instead of $t_{0.025, 14} = 2.145$ makes the interval too narrow, dropping actual coverage below $95\\%$. (Correct answer: Choice A.)",
      "calculatorTip": "Always check two gates: unknown $\\sigma$ AND $n < 30$ $\\implies$ Student's $t$ with $df = n - 1$.",
      "trap": "Choice B: Replacing unknown $\\sigma$ with sample $s$ adds estimation variability; for $n = 15$, $Z = 1.96$ understates the true critical value $t_{0.025, 14} = 2.145$. Choice C: Two errors: degrees of freedom is $df = n - 1 = 14$ (not $15$), and $Z$ makes intervals **narrower** (less conservative), not wider. Choice D: Chi-Square is used for variance or categorical counts, and $t$ is specifically for **unknown** $\\sigma$, not known $\\sigma$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Statistical Inference"
      ]
    },
    {
      "id": "omath-04",
      "number": 4,
      "subtopic": "Confidence Intervals",
      "category": "Concept/Judgment",
      "twistType": "Interpretation Trap",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "From a random sample of $40$ substation feeders, an engineer computes a $95\\%$ confidence interval of $[227.4,\\; 232.6]\\text{ V}$ for the true population mean voltage $\\mu$. Which statement is the **strictly correct** frequentist interpretation of this interval?",
      "choices": [
        "There is a $95\\%$ chance that the true mean $\\mu$ randomly fluctuates inside $[227.4, 232.6]\\text{ V}$ on each measurement.",
        "Exactly $95\\%$ of individual feeder voltages across the entire utility grid lie between $227.4\\text{ V}$ and $232.6\\text{ V}$.",
        "About $95\\%$ of future individual sample means will fall inside this exact fixed interval $[227.4, 232.6]\\text{ V}$.",
        "About $95\\%$ of intervals built by this procedure across repeated samples capture the fixed true mean $\\mu$."
      ],
      "answerIndex": 3,
      "solution": "A $95\\%$ confidence level describes the **long-run reliability of the estimation procedure**: if you drew many independent samples of size $40$ and formed $\\bar{x} \\pm E$ each time, $95\\%$ of those random intervals would bracket the fixed true population mean $\\mu$. (Correct answer: Choice D.)",
      "calculatorTip": "Confidence belongs to the **method** across repeated samples—never confuse a CI for $\\mu$ with a tolerance band containing $95\\%$ of individual units!",
      "trap": "Choice A: In classical inference, $\\mu$ is a fixed unknown constant—it is the **random sample interval** that either captures $\\mu$ or misses it. Choice B: A confidence interval estimates the **mean $\\mu$**, not the spread of individual readings (which is wider by a factor of $\\sqrt{n}$). Choice C: This specific interval is centered at $\\bar{x}$ (not $\\mu$), so future sample means do not have a $95\\%$ probability of falling inside it.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Confidence Intervals"
      ]
    },
    {
      "id": "omath-05",
      "number": 5,
      "subtopic": "Hypothesis Testing",
      "category": "Concept/Judgment",
      "twistType": "Interpretation Trap",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A quality test of cable resistance runs at significance level $\\alpha = 0.05$ (confidence level $1 - \\alpha = 95\\%$) and reports $p\\text{-value} = 0.018$. Which interpretation and error-risk statement is completely accurate?",
      "choices": [
        "Fail to reject $H_0$; because $0.018 < 0.05$, the test proves $H_0$ is true with $95\\%$ confidence.",
        "Reject $H_0$; $0.018$ is $P(\\text{data this extreme} \\mid H_0)$, leaving only Type I risk.",
        "Reject $H_0$; $0.018$ proves the resistance shift is practically large enough to scrap the entire lot.",
        "Reject $H_0$; there is a $1.8\\%$ probability that $H_0$ is true, leaving only Type II error risk."
      ],
      "answerIndex": 1,
      "solution": "Because $p = 0.018 < \\alpha = 0.05$, we **reject $H_0$**. By definition, the $p$-value is $P(\\text{test statistic at least this extreme} \\mid H_0\\text{ is true})$. Once you reject $H_0$, a Type II error (failing to reject a false $H_0$) is impossible—the only error you could possibly commit is a **Type I error ($\\alpha$)**. (Correct answer: Choice B.)",
      "calculatorTip": "Lock in the rule: $p < \\alpha \\implies$ reject $H_0$ (only Type I risk); $p \\ge \\alpha \\implies$ fail to reject $H_0$ (only Type II risk).",
      "trap": "Choice A: Reversed decision rule ($p < \\alpha$ means **reject** $H_0$), and failing to reject never proves $H_0$ true. Choice C: Statistical significance ($p < \\alpha$) does not measure practical engineering magnitude—a huge sample can yield $p = 0.018$ for a tiny $0.01\\,\\Omega$ drift. Choice D: Two classic errors: a $p$-value is $P(\\text{data} \\mid H_0)$, NOT $P(H_0 \\mid \\text{data})$, and rejecting $H_0$ can only incur a Type I error.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Hypothesis Testing"
      ]
    },
    {
      "id": "omath-06",
      "number": 6,
      "subtopic": "Hypothesis Testing",
      "category": "Concept/Judgment",
      "twistType": "Tradeoff Analysis",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Holding sample size $n$ and the true effect size fixed, a relay-testing engineer tightens the significance cutoff from $\\alpha = 0.05$ to $\\alpha = 0.01$ to curb false alarms. How does this change affect Type II error ($\\beta$) and statistical power ($1 - \\beta$)?",
      "choices": [
        "Type II error $\\beta$ stays unchanged because $\\alpha$ and $\\beta$ are mathematically independent constants.",
        "Type II error $\\beta$ rises and power $1 - \\beta$ falls; only larger $n$ cuts both errors.",
        "Both Type II error $\\beta$ and power $1 - \\beta$ decrease together because the test becomes stricter.",
        "Type II error $\\beta$ decreases and power $1 - \\beta$ increases because a $99\\%$ test is more accurate."
      ],
      "answerIndex": 1,
      "solution": "Shrinking $\\alpha$ pushes the rejection boundary further into the tail, reducing false positives **at the cost of missing more genuine shifts**—so $\\beta$ increases and **Power $= 1 - \\beta$ decreases**. To reduce both $\\alpha$ and $\\beta$ simultaneously, you must increase sample size $n$ (shrinking standard error $\\sigma/\\sqrt{n}$). (Correct answer: Choice B.)",
      "calculatorTip": "Fixed $n$: $\\alpha \\downarrow \\implies \\beta \\uparrow \\implies \\text{Power } (1 - \\beta) \\downarrow$. Raise $n$ to improve both!",
      "trap": "Choice A: $\\alpha$ and $\\beta$ trade off directly across the same critical boundary whenever sample size $n$ is held fixed. Choice C: If $\\beta$ decreased, power $1 - \\beta$ would rise—and at fixed $n$, shrinking $\\alpha$ makes rejecting $H_0$ harder, so $\\beta$ rises. Choice D: Higher confidence ($1 - \\alpha = 0.99$) widens the non-rejection zone, making real shifts harder to catch (lower power).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Hypothesis Testing"
      ]
    },
    {
      "id": "omath-07",
      "number": 7,
      "subtopic": "ANOVA",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A substation lab compares average dielectric strength across $5$ different transformer-oil brands ($8$ samples per brand). Why is **One-Way ANOVA ($F$-test)** required instead of running all $10$ pairwise two-sample $t$-tests at $\\alpha = 0.05$, and what does rejecting $H_0$ conclude?",
      "choices": [
        "One-way ANOVA removes the need for equal group variances and automatically checks all $10$ pairs at once.",
        "Pairwise $t$-tests inflate Type II error above $50\\%$; rejecting ANOVA $H_0$ pinpoints exactly which brand is highest.",
        "Pairwise $t$-tests require known population $\\sigma$; rejecting ANOVA $H_0$ proves every single brand differs from all others.",
        "Multiple $t$-tests inflate family-wise Type I error; rejecting ANOVA shows at least one mean differs."
      ],
      "answerIndex": 3,
      "solution": "Running $10$ separate tests at $\\alpha = 0.05$ compounds the chance of at least one false positive up toward $1 - (0.95)^{10} \\approx 40\\%$ (family-wise Type I inflation). One-way ANOVA tests $H_0: \\mu_1 = \\mu_2 = \\mu_3 = \\mu_4 = \\mu_5$ in a single $F$-ratio at exact $\\alpha = 0.05$, concluding upon rejection only that **at least one brand mean differs**. (Correct answer: Choice D.)",
      "calculatorTip": "3+ group means $\\to$ One-Way ANOVA ($F$-test). Reject $H_0$ $\\implies$ 'at least one differs' (then run post-hoc to find which pair).",
      "trap": "Choice A: One-way ANOVA specifically **assumes** equal group variances (homoscedasticity) and still needs post-hoc tests (like Tukey) to locate specific differing pairs. Choice B: Multiple comparisons inflate **Type I** (false-alarm) risk, not Type II, and ANOVA alone does not identify which specific pair differs (post-hoc tests do). Choice C: Two errors: $t$-tests do not require known $\\sigma$, and rejecting ANOVA $H_0$ only shows **at least one** mean differs (not all pairs!).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "ANOVA"
      ]
    },
    {
      "id": "omath-08",
      "number": 8,
      "subtopic": "ANOVA",
      "category": "Concept/Judgment",
      "twistType": "Assumption Failure",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "While checking data from $4$ cable suppliers before a standard One-Way ANOVA, an engineer finds Supplier 4 has a sample variance **$25$ times larger** than the other three suppliers. Which core ANOVA assumption is violated?",
      "choices": [
        "Linearity of residuals around a fitted least-squares trend line.",
        "Homoscedasticity (equal variances across all four groups).",
        "Multicollinearity among correlated continuous predictor variables.",
        "Memorylessness of constant exponential failure hazard rates."
      ],
      "answerIndex": 1,
      "solution": "Classical One-Way ANOVA rests on three assumptions: (1) **independence** of observations, (2) approximate **normality** within each group, and (3) **homoscedasticity** (equal population variances $\\sigma_1^2 = \\dots = \\sigma_k^2$) so $\\text{MSW}$ validly pools a single common error variance. A $25\\times$ variance ratio strongly violates equal variances (use Welch's ANOVA or a transformation instead). (Correct answer: Choice B.)",
      "calculatorTip": "Three ANOVA pillars: Independent + Normal within groups + Equal variances (homoscedasticity).",
      "trap": "Choice A: Linearity is a regression assumption, whereas One-Way ANOVA compares discrete categorical group means. Choice C: Multicollinearity occurs in multiple linear regression when continuous predictors correlate strongly with one another. Choice D: Memorylessness is a property of Exponential/Geometric reliability models, not a classical ANOVA assumption.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "ANOVA"
      ]
    },
    {
      "id": "omath-09",
      "number": 9,
      "subtopic": "Chi-Square Tests",
      "category": "Concept/Judgment",
      "twistType": "Assumption Failure",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "An engineer builds a $3 \\times 4$ contingency table to test whether breaker failure mode is independent of manufacturer using a Pearson **Chi-Square ($\\chi^2$) test**. What are the degrees of freedom, and when does the $\\chi^2$ approximation become unreliable?",
      "choices": [
        "$df = (3 - 1)(4 - 1) = 6$; unreliable when expected cell counts fall below $5$.",
        "$df = 3 \\times 4 - 1 = 11$; unreliable whenever any observed cell count exceeds $30$.",
        "$df = 3 + 4 - 2 = 5$; unreliable whenever the row totals are not all equal.",
        "$df = (3 - 1)(4 - 1) = 6$; unreliable unless the raw counts follow a continuous Normal bell curve."
      ],
      "answerIndex": 0,
      "solution": "For an $r \\times c$ test of independence, $df = (r - 1)(c - 1) = 2 \\times 3 = 6$. Because Pearson's $\\chi^2 = \\sum (O - E)^2 / E$ approximates a discrete multinomial distribution with a continuous $\\chi^2$ curve, the approximation breaks down when **expected cell frequencies $E$ drop below $5$** (combine sparse categories or use Fisher's exact test). (Correct answer: Choice A.)",
      "calculatorTip": "Contingency table $df = (r - 1)(c - 1)$; check expected counts $E \\ge 5$ (NOT observed counts).",
      "trap": "Choice B: Independence tables use $df = (r-1)(c-1)$, not $rc - 1$, and large counts actually **improve** the $\\chi^2$ approximation. Choice C: Degrees of freedom is the product $(r-1)(c-1) = 6$, and row totals do not need to be equal. Choice D: Contingency tables analyze discrete categorical **counts**, not continuous Normal measurements; the issue is small expected counts.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Chi-Square Tests"
      ]
    },
    {
      "id": "omath-10",
      "number": 10,
      "subtopic": "Regression & Correlation",
      "category": "Concept/Judgment",
      "twistType": "Diagnostic & Failure",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "After fitting a straight line $\\hat{y} = a + bx$ to motor efficiency vs. load ($20\\%$ to $100\\%$ rated load), the residuals $e_i = y_i - \\hat{y}_i$ sum to $0$, yet plotting $e_i$ against load shows a crisp **arch (negative–positive–negative)**. What does this diagnostic reveal, and why is predicting at $140\\%$ load risky?",
      "choices": [
        "The arched residual plot proves the slope $b$ was computed with the wrong algebraic sign.",
        "The trend is nonlinear (curved), and $140\\%$ load is unreliable extrapolation.",
        "The arched pattern proves homoscedasticity holds, though $n$ must be increased before using $140\\%$ load.",
        "Because $\\sum e_i = 0$, the straight-line fit is automatically valid and safe to extend to $140\\%$ load."
      ],
      "answerIndex": 1,
      "solution": "A valid simple linear model leaves random, patternless residuals around zero. A systematic **arch or U-shape** in the residual plot proves the underlying trend is **nonlinear** (a quadratic/polynomial model is needed). Furthermore, $140\\%$ load lies far outside the measured $[20\\%, 100\\%]$ range (**extrapolation**), where magnetic saturation and overheating invalidate the linear trend. (Correct answer: Choice B.)",
      "calculatorTip": "Always inspect residuals: patternless band = linear OK; U-shape/arch = nonlinear; funnel = non-constant variance!",
      "trap": "Choice A: A curved arch reflects missing quadratic/nonlinear terms (like core vs. $I^2R$ copper loss), not a flipped slope sign. Choice C: An arch exposes systematic bias (nonlinearity); adding more points along the same curve will never make a straight line fit it. Choice D: Every OLS line with an intercept forces $\\sum e_i = 0$ mathematically, even on badly curved data—it never proves linearity.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Regression & Correlation"
      ]
    },
    {
      "id": "omath-11",
      "number": 11,
      "subtopic": "Regression & Correlation",
      "category": "Concept/Judgment",
      "twistType": "Interpretation Trap",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A study finds Pearson correlation $r = -0.92$ between transformer ambient temperature and insulation life, and $r = 0.00$ between AC phase angle $\\theta \\in [-\\pi/2, \\pi/2]$ and $\\cos\\theta$. Which statement accurately interprets **both** results?",
      "choices": [
        "$r = -0.92$ is a strong downhill linear link ($R^2 = 84.6\\%$, still not causation alone); $r = 0$ only rules out a straight-line trend.",
        "$r = -0.92$ indicates a very weak relationship because it is negative, while $r = 0$ proves $\\cos\\theta$ is independent of $\\theta$.",
        "$r = -0.92$ means $R^2 = -84.6\\%$ of variation is lost, while $r = 0$ means the slope is undefined.",
        "$r = -0.92$ proves high ambient heat directly causes shorter life, and $r = 0$ confirms zero mathematical dependence."
      ],
      "answerIndex": 0,
      "solution": "Sign of $r$ gives direction (downhill) while $|r| = 0.92$ shows very tight linear clustering ($R^2 = (-0.92)^2 = 84.64\\%$ explained), yet observational correlation never establishes causation by itself. Meanwhile, $\\cos\\theta$ on $[-\\pi/2, \\pi/2]$ is a symmetric arch, so positive and negative slopes cancel to $r = 0$ despite exact functional dependence. (Correct answer: Choice A.)",
      "calculatorTip": "Lock in two traps: negative $r$ near $-1$ is **strong**; $r = 0$ means no **linear** trend, NOT independence!",
      "trap": "Choice B: Correlation strength depends on $|r| = 0.92$ (very strong!), and $\\cos\\theta$ is deterministically linked to $\\theta$ via a symmetric curve. Choice C: $R^2 = (-0.92)^2 = +0.8464$ ($+84.6\\%$) is always non-negative, and $r = 0$ gives slope $b = 0$ (horizontal), not undefined. Choice D: Correlation alone never proves causation (confounding load can drive both), and $r = 0$ only means zero **linear** correlation.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Regression & Correlation"
      ]
    },
    {
      "id": "omath-12",
      "number": 12,
      "subtopic": "Design of Experiments (DOE)",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "In a PCB solder-joint study with two factors—temperature ($A$) and belt speed ($B$)—why does a **$2^2$ full factorial design** outperform changing one factor at a time (OFAT), and what does a non-zero **$AB$ interaction** mean physically?",
      "choices": [
        "Factorial designs require fewer total runs than OFAT; a non-zero $AB$ interaction means neither $A$ nor $B$ affects solder strength.",
        "Factorial designs eliminate experimental noise completely; a non-zero $AB$ interaction means both factors act purely additively.",
        "Factorial designs detect interactions OFAT misses; a non-zero $AB$ interaction means the effect of temperature depends on belt speed.",
        "OFAT detects interactions faster, while factorial designs are needed only to randomize run order."
      ],
      "answerIndex": 2,
      "solution": "Testing one knob while freezing the other (OFAT) misses synergy or conflict between factors. A **$2^k$ factorial design** varies factors simultaneously so you can compute **interaction effects**: when $AB \\ne 0$, the response lines at $B-$ and $B+$ are non-parallel, meaning the optimal setting of $A$ depends on the level of $B$. (Correct answer: Choice C.)",
      "calculatorTip": "Parallel response lines $\\implies$ zero interaction ($AB = 0$); crossing or diverging lines $\\implies$ active $AB$ interaction!",
      "trap": "Choice A: A $2^2$ uses $4$ corners (OFAT uses $3$), and a strong interaction means $A$ and $B$ jointly govern strength—often the opposite of zero effect. Choice B: Replication estimates noise (nothing eliminates it), and purely additive factors produce **parallel** lines with **zero** interaction. Choice D: OFAT literally cannot estimate $AB$ interaction because it never tests $(A+, B+)$ alongside $(A+, B-)$ and $(A-, B+)$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Design of Experiments (DOE)"
      ]
    },
    {
      "id": "omath-13",
      "number": 13,
      "subtopic": "Reliability Engineering",
      "category": "Concept/Judgment",
      "twistType": "Model Failure Case",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Field data show motor-bearing failures follow a **Weibull distribution** with shape parameter $\\beta = 2.6$. What failure regime does $\\beta = 2.6$ signify, and why is switching to an **Exponential** model ($\\beta = 1$) a dangerous engineering error here?",
      "choices": [
        "Wear-out (rising hazard); Exponential assumes constant hazard and understates late failures.",
        "Constant random failure rate; Exponential gives identical reliability predictions whenever $\\eta = \\text{MTBF}$.",
        "Infant mortality (decreasing hazard rate); Exponential overestimates early failures right after startup.",
        "Zero-wear fatigue threshold; Exponential fails only because its reliability cannot stay below $1.0$."
      ],
      "answerIndex": 0,
      "solution": "In Weibull reliability $R(t) = e^{-(t/\\eta)^\\beta}$, the hazard rate is $h(t) = (\\beta/\\eta)(t/\\eta)^{\\beta - 1}$. Because $\\beta = 2.6 > 1$, $h(t) \\propto t^{1.6}$ climbs steadily with operating hours (**wear-out**). Applying the memoryless Exponential model ($\\beta = 1$) pretends a worn bearing is 'as good as new,' severely understating failure risk and delaying preventive replacement. (Correct answer: Choice A.)",
      "calculatorTip": "Weibull bathtub map: $\\beta < 1$ infant mortality; $\\beta = 1$ Exponential (random/memoryless); $\\beta > 1$ wear-out aging.",
      "trap": "Choice B: Only $\\beta = 1$ gives a constant hazard rate; at $\\beta = 2.6$, hazard grows as $t^{1.6}$ and Weibull diverges sharply from Exponential. Choice C: Infant mortality corresponds to $\\beta < 1$ (decreasing hazard), whereas $\\beta = 2.6 > 1$ indicates aging wear-out. Choice D: Exponential reliability $e^{-\\lambda t}$ is always in $(0, 1]$; its failure here is assuming memoryless constant hazard on an aging component.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Reliability Engineering"
      ]
    },
    {
      "id": "omath-14",
      "number": 14,
      "subtopic": "Statistical Process Control",
      "category": "Concept/Judgment",
      "twistType": "Diagnostic & Failure",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "On a resistor manufacturing line, every point on both the $R$-chart and $\\bar{X}$-chart sits randomly inside the $\\pm 3\\sigma$ control limits, yet $15\\%$ of finished resistors fail the customer's tolerance ($\\text{LSL}$ to $\\text{USL}$). Which conclusion is right, and which chart must always be validated **first**?",
      "choices": [
        "Control limits should be widened to match USL and LSL so the $\\bar{X}$-chart stops hiding defects; check the $\\bar{X}$-chart first.",
        "The process is out of statistical control because $15\\%$ defects prove assignable causes exist; check the $\\bar{X}$-chart first.",
        "The process is capable ($C_p > 1.33$) since it is in control, so inspection instruments must be miscalibrated; check the $p$-chart first.",
        "The process is statistically in control but not capable ($C_{pk}$ too low); always check the $R$-chart first."
      ],
      "answerIndex": 3,
      "solution": "**In control $\\ne$ capable!** Control limits ($\\text{UCL}/\\text{LCL}$) measure process stability (common-cause vs. special-cause variation), whereas specification limits ($\\text{USL}/\\text{LSL}$) reflect customer tolerances. A steady process can still sit off-target or have $6\\sigma > \\text{USL} - \\text{LSL}$. Always inspect the **$R$-chart first**, because $\\bar{R}$ directly sets the width of the $\\bar{X}$ control limits ($\\pm A_2\\bar{R}$). (Correct answer: Choice D.)",
      "calculatorTip": "Two SPC rules: (1) $R$-chart before $\\bar{X}$-chart; (2) Control limits = voice of process, Spec limits = voice of customer.",
      "trap": "Choice A: Control limits come from process data ($\\bar{\\bar{x}} \\pm A_2\\bar{R}$), never from customer specs, and $\\bar{X}$ limits depend on a stable $\\bar{R}$ first. Choice B: All points randomly inside UCL/LCL means **in statistical control** (only common-cause noise), and the $R$-chart must be checked before $\\bar{X}$. Choice C: Statistical control (stability) does NOT guarantee capability—a stable process that is off-center or too wide still produces defects.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Statistical Process Control"
      ]
    },
    {
      "id": "omath-15",
      "number": 15,
      "subtopic": "Geometric Distribution",
      "category": "Computation",
      "twistType": "First-Success Indexing",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "An automatic recloser clears a temporary line fault with probability $p = 0.40$ on each independent attempt. What is the probability that the fault clears for the **first time on the 4th attempt**, and what is the expected number of attempts $\\mu$?",
      "choices": [
        "$0.0518$ and $\\mu = 2.5$",
        "$0.0384$ and $\\mu = 1.67$",
        "$0.0864$ and $\\mu = 2.5$",
        "$0.3456$ and $\\mu = 1.60$"
      ],
      "answerIndex": 2,
      "solution": "First success on trial $k = 4$ requires exactly $3$ consecutive failures followed by $1$ success on attempt $4$: $$P(X = 4) = (1 - p)^{4 - 1}p = (0.60)^3(0.40) = 0.216(0.40) = 0.0864$$ The mean number of trials until the first success is $\\mu = 1/p = 1/0.40 = 2.5$ attempts. (Correct answer: Choice C.)",
      "calculatorTip": "Type `0.6^3 × 0.4 = 0.0864`, then `1 ÷ 0.4 = 2.5`.",
      "trap": "Choice A: Uses $(1 - p)^4 p = 0.6^4(0.4) = 0.0518$ (4 failures before success, i.e., 5th attempt) instead of $(1 - p)^3 p$. Choice B: Swaps $p$ and $1 - p$, computing $0.4^3(0.6) = 0.0384$ and $1/0.6 = 1.67$. Choice D: Applies the Binomial formula $\\binom{4}{1}(0.4)(0.6)^3 = 0.3456$ (1 success on ANY of 4 tries) and $\\mu = np = 1.60$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Discrete Distributions"
      ]
    },
    {
      "id": "omath-16",
      "number": 16,
      "subtopic": "Geometric Distribution",
      "category": "Computation",
      "twistType": "Tail Shortcut",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "During burn-in testing, each prototype circuit has an independent $p = 0.20$ probability of passing a strict surge test on any try. What is the probability that **more than $3$ tries** are needed to observe the first pass?",
      "choices": [
        "$0.1024$",
        "$0.4096$",
        "$0.4880$",
        "$0.5120$"
      ],
      "answerIndex": 3,
      "solution": "Needing **more than $3$ tries** ($X > 3$) happens if and only if the first $3$ tries ALL fail: $$P(X > 3) = (1 - p)^3 = (0.80)^3 = 0.5120$$ (Correct answer: Choice D.)",
      "calculatorTip": "Instant tail shortcut: $P(X > k) = (1 - p)^k$; press `0.8^3 = 0.512`.",
      "trap": "Choice A: Computes $P(X = 4) = (0.8)^3(0.2) = 0.1024$ (exact 4th try only) instead of $P(X > 3)$ (4th or later). Choice B: Raises $(1 - p)$ to the 4th power ($0.8^4 = 0.4096$), which equals $P(X > 4)$, not $P(X > 3)$. Choice C: Computes the complement $P(X \\le 3) = 1 - 0.8^3 = 0.4880$ (succeeding within the first 3 tries).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Discrete Distributions"
      ]
    },
    {
      "id": "omath-17",
      "number": 17,
      "subtopic": "Hypergeometric Distribution",
      "category": "Computation",
      "twistType": "Without Replacement",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "A lot of $12$ surge arresters contains $4$ defective units and $8$ good units. If $3$ arresters are selected randomly **without replacement**, what is the exact probability that exactly $2$ of the $3$ are defective?",
      "choices": [
        "$0.5091$ ($28/55$)",
        "$0.0727$ ($4/55$)",
        "$0.2222$ ($2/9$)",
        "$0.2182$ ($12/55$)"
      ],
      "answerIndex": 3,
      "solution": "Use the Hypergeometric formula with $N = 12, K = 4, n = 3, k = 2$: $$P(X = 2) = \\frac{\\binom{4}{2}\\binom{8}{1}}{\\binom{12}{3}} = \\frac{6 \\times 8}{220} = \\frac{48}{220} = \\frac{12}{55} \\approx 0.2182$$ (Correct answer: Choice D.)",
      "calculatorTip": "Press `(4 nCr 2 × 8 nCr 1) ÷ (12 nCr 3) = 12/55 ≈ 0.2182`.",
      "trap": "Choice A: Computes the probability of exactly $1$ defective unit ($\\binom{4}{1}\\binom{8}{2}/\\binom{12}{3} = 112/220$) instead of $2$. Choice B: Omits the $\\binom{3}{2} = 3$ orderings of $2$ defects plus $1$ good unit, computing $(4/12)(3/11)(8/10) = 4/55 \\approx 0.0727$. Choice C: Wrongly applies Binomial $\\binom{3}{2}(1/3)^2(2/3) = 2/9$ as if sampling were done with replacement.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Discrete Distributions"
      ]
    },
    {
      "id": "omath-18",
      "number": 18,
      "subtopic": "Poisson Distribution",
      "category": "Computation",
      "twistType": "Rate Scaling + Complement",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "A rural distribution feeder experiences momentary trips according to a Poisson process averaging $2.4$ trips per week ($7$ days). What is the probability of **at least $1$ trip** during a $5$-day storm period?",
      "choices": [
        "$0.9093$",
        "$0.8199$",
        "$0.1801$",
        "$0.3087$"
      ],
      "answerIndex": 1,
      "solution": "First scale the rate to the $5$-day window: $\\lambda = 2.4 \\times \\frac{5}{7} = \\frac{12}{7} \\approx 1.7143$. Using the complement of zero trips: $$P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-12/7} = 1 - 0.1801 = 0.8199$$ (Correct answer: Choice B.)",
      "calculatorTip": "Scale $\\lambda$ first (`2.4 × 5 ÷ 7 = 1.7143`), then compute `1 - e^(-Ans) = 0.8199`.",
      "trap": "Choice A: Forgets to rescale the weekly rate to $5$ days, computing $1 - e^{-2.4} = 0.9093$ instead of using $\\lambda = 2.4(5/7)$. Choice C: Computes $P(X = 0) = e^{-12/7} = 0.1801$ (zero trips) and forgets to subtract from $1$. Choice D: Computes $P(X = 1) = \\lambda e^{-\\lambda} = 0.3087$ (exactly one trip) instead of at least one ($X \\ge 1$).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Discrete Distributions"
      ]
    },
    {
      "id": "omath-19",
      "number": 19,
      "subtopic": "Bayes' Theorem",
      "category": "Computation",
      "twistType": "Base-Rate False Alarm",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "In a utility fleet, $4\\%$ of transformers have internal moisture ($F$). An online moisture sensor detects $95\\%$ of wet units ($P(+ \\mid F) = 0.95$) but triggers a $10\\%$ false-alarm rate on dry units ($P(+ \\mid F') = 0.10$). If the sensor triggers an alarm on a random unit, what is the probability it truly has moisture?",
      "choices": [
        "$95.00\\%$",
        "$28.36\\%$",
        "$13.40\\%$",
        "$38.00\\%$"
      ],
      "answerIndex": 1,
      "solution": "Compute total alarm probability via the Law of Total Probability: $$P(+) = (0.04)(0.95) + (0.96)(0.10) = 0.038 + 0.096 = 0.134$$ Apply Bayes' Theorem: $$P(F \\mid +) = \\frac{0.038}{0.134} = 0.2836 = 28.36\\%$$ (Correct answer: Choice B.)",
      "calculatorTip": "Key in `0.04×0.95 ÷ (0.04×0.95 + 0.96×0.10) = 0.2836`.",
      "trap": "Choice A: Confuses $P(+ \\mid F) = 95\\%$ with the inverted posterior $P(F \\mid +)$, ignoring the low $4\\%$ base rate. Choice C: Computes only the denominator $P(+) = 0.038 + 0.096 = 0.134$ (overall alarm probability) instead of $P(F \\mid +)$. Choice D: Divides $0.04(0.95) = 0.038$ by the false-alarm rate $0.10$ instead of total alarm probability $P(+) = 0.134$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability & Bayes"
      ]
    },
    {
      "id": "omath-20",
      "number": 20,
      "subtopic": "Descriptive Statistics",
      "category": "Computation",
      "twistType": "Sample vs Population SD",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "A random sample of $5$ motor starting currents reads `18, 20, 20, 22, 25` A. Compute the **sample standard deviation $s$** and **Coefficient of Variation (CV)**.",
      "choices": [
        "$s = 2.65\\text{ A}$, $\\text{CV} = 13.23\\%$",
        "$s = 7.00\\text{ A}$, $\\text{CV} = 33.33\\%$",
        "$s = 2.65\\text{ A}$, $\\text{CV} = 12.60\\%$",
        "$s = 2.37\\text{ A}$, $\\text{CV} = 11.27\\%$"
      ],
      "answerIndex": 2,
      "solution": "Sample mean $\\bar{x} = (18 + 20 + 20 + 22 + 25)/5 = 21.0\\text{ A}$. Sum of squared deviations: $(-3)^2 + (-1)^2 + (-1)^2 + 1^2 + 4^2 = 28$. Dividing by $n - 1 = 4$ gives $s^2 = 7.00$, so $s = \\sqrt{7} \\approx 2.65\\text{ A}$ and $\\text{CV} = (2.6458/21.0)\\times 100\\% = 12.60\\%$. (Correct answer: Choice C.)",
      "calculatorTip": "In STAT 1-VAR mode, pick **`Sx`** (`2.6458`), NOT `σx` (`2.3664`), then divide by $\\bar{x} = 21$.",
      "trap": "Choice A: Divides $s$ by the median ($20\\text{ A}$) instead of the sample mean ($\\bar{x} = 21\\text{ A}$). Choice B: Forgets to take the square root of sample variance $s^2 = 7.00\\text{ A}^2$. Choice D: Divides squared deviations by $n = 5$ (population $\\sigma$) instead of $n - 1 = 4$ (Bessel's correction for a sample).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics"
      ]
    },
    {
      "id": "omath-21",
      "number": 21,
      "subtopic": "Random Variables",
      "category": "Computation",
      "twistType": "Variance of Difference",
      "sourceTag": "PRC 2024-40 EDA 1",
      "prompt": "Independent Feeder A has load $\\mu_A = 40\\text{ kW}, \\sigma_A = 3\\text{ kW}$, and Feeder B has $\\mu_B = 25\\text{ kW}, \\sigma_B = 4\\text{ kW}$. For the linear metric $D = 2A - B + 10$, compute the mean $\\mu_D$ and standard deviation $\\sigma_D$.",
      "choices": [
        "$\\mu_D = 55\\text{ kW}$, $\\sigma_D = 7.21\\text{ kW}$",
        "$\\mu_D = 65\\text{ kW}$, $\\sigma_D = 10.00\\text{ kW}$",
        "$\\mu_D = 65\\text{ kW}$, $\\sigma_D = 7.21\\text{ kW}$",
        "$\\mu_D = 65\\text{ kW}$, $\\sigma_D = 4.47\\text{ kW}$"
      ],
      "answerIndex": 2,
      "solution": "Expectation is linear: $\\mu_D = 2(40) - 25 + 10 = 65\\text{ kW}$. For independent random variables, constant $+10$ drops out of variance and squared coefficients ALWAYS add: $$\\text{Var}(D) = 2^2\\sigma_A^2 + (-1)^2\\sigma_B^2 = 4(9) + 1(16) = 52 \\implies \\sigma_D = \\sqrt{52} \\approx 7.21\\text{ kW}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Remember: $\\text{Var}(aA - bB + c) = a^2\\sigma_A^2 + b^2\\sigma_B^2$; press `√(4×9 + 16) = 7.211`.",
      "trap": "Choice A: Drops the constant shift $+10$ from the mean $\\mu_D$ (constants vanish in variance, NOT in the mean!). Choice B: Adds standard deviations linearly ($2(3) + 4 = 10$) instead of adding variances and taking the square root. Choice D: Subtracts variances ($36 - 16 = 20 \\implies \\sqrt{20} = 4.47$) because of the minus sign in $-B$, forgetting variances always add.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables"
      ]
    },
    {
      "id": "omath-22",
      "number": 22,
      "subtopic": "Sampling Distributions & CLT",
      "category": "Computation",
      "twistType": "Missing sqrt(n) Trap",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Cable jacket thickness follows a distribution with $\\mu = 4.20\\text{ mm}$ and $\\sigma = 0.24\\text{ mm}$. For a random sample of $n = 36$ cables, what is the probability that the **sample mean** $\\bar{X}$ exceeds $4.28\\text{ mm}$? (Use $\\Phi(2.00) = 0.9772$ and $\\Phi(0.33) = 0.6293$.)",
      "choices": [
        "$4.56\\%$",
        "$2.28\\%$",
        "$97.72\\%$",
        "$37.07\\%$"
      ],
      "answerIndex": 1,
      "solution": "By the Central Limit Theorem ($n = 36 \\ge 30$), $\\bar{X}$ has Standard Error $\\sigma_{\\bar{X}} = \\sigma/\\sqrt{n} = 0.24/\\sqrt{36} = 0.04\\text{ mm}$. Standardizing: $$Z = \\frac{4.28 - 4.20}{0.04} = +2.00$$ Right-tail probability: $P(Z > 2.00) = 1 - 0.9772 = 0.0228 = 2.28\\%$. (Correct answer: Choice B.)",
      "calculatorTip": "Always divide $\\sigma$ by $\\sqrt{n}$ for a sample mean: `0.08 ÷ (0.24 ÷ 6) = 2.00`, then `1 - 0.9772 = 0.0228`.",
      "trap": "Choice A: Doubles the right tail ($2 \\times 2.28\\%$), answering a two-tailed question instead of one-tailed 'exceeds'. Choice C: Reads the left-tail area $P(\\bar{X} < 4.28) = \\Phi(2.00) = 97.72\\%$ instead of the right tail $P(\\bar{X} > 4.28)$. Choice D: Forgets $\\sqrt{n} = 6$ in the denominator, computing $Z = (4.28 - 4.20)/0.24 = 0.33 \\implies 1 - 0.6293 = 37.07\\%$ (single-cable probability).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Sampling & Confidence Intervals"
      ]
    },
    {
      "id": "omath-23",
      "number": 23,
      "subtopic": "Confidence Intervals",
      "category": "Computation",
      "twistType": "Round-Up Sample Size Trap",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "An engineer wants to estimate mean substation bus voltage within a margin of error $E = \\pm 0.50\\text{ V}$ at $95\\%$ confidence ($z_{0.025} = 1.96$), given known $\\sigma = 2.50\\text{ V}$. What is the **minimum sample size $n$** required?",
      "choices": [
        "$10$",
        "$68$",
        "$96$",
        "$97$"
      ],
      "answerIndex": 3,
      "solution": "Solve $E = z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ for $n$: $$n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2 = \\left(\\frac{1.96 \\times 2.50}{0.50}\\right)^2 = (9.8)^2 = 96.04$$ Always round **up** to the next integer so the margin stays strictly $\\le 0.50\\text{ V}$: **$n = 97$**. (Correct answer: Choice D.)",
      "calculatorTip": "Type `(1.96 × 2.5 ÷ 0.5)^2 = 96.04` $\\to$ ALWAYS round up to `97`!",
      "trap": "Choice A: Forgets to square the ratio $z\\sigma/E = 9.8$, rounding $9.8$ up to $10$. Choice B: Plugs in the one-tailed $z = 1.645$ instead of two-tailed $z_{0.025} = 1.96$, getting $(1.645 \\times 5)^2 = 67.65 \\to 68$. Choice C: Rounds $96.04$ down to $96$, which leaves margin of error $0.5001\\text{ V} > 0.50\\text{ V}$ (violating the spec!).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Sampling & Confidence Intervals"
      ]
    },
    {
      "id": "omath-24",
      "number": 24,
      "subtopic": "Confidence Intervals",
      "category": "Computation",
      "twistType": "Small-Sample t-Interval",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A random sample of $n = 9$ LED drivers yields mean power $\\bar{x} = 24.60\\text{ W}$ and sample SD $s = 1.50\\text{ W}$. Given $t_{0.025, 8} = 2.306$ and $t_{0.025, 9} = 2.262$, find the $95\\%$ confidence interval for the true mean power $\\mu$.",
      "choices": [
        "$[23.45,\\; 25.75]\\text{ W}$",
        "$[21.14,\\; 28.06]\\text{ W}$",
        "$[23.47,\\; 25.73]\\text{ W}$",
        "$[23.62,\\; 25.58]\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "With unknown $\\sigma$ and $n = 9 < 30$, use Student's $t$ with $df = n - 1 = 8$ ($t_{0.025, 8} = 2.306$): $$E = t_{0.025, 8}\\frac{s}{\\sqrt{n}} = 2.306 \\times \\frac{1.50}{\\sqrt{9}} = 2.306(0.50) = 1.153\\text{ W}$$ Thus $\\text{CI} = 24.60 \\pm 1.153 = [23.45,\\; 25.75]\\text{ W}$. (Correct answer: Choice A.)",
      "calculatorTip": "Compute `2.306 × 1.5 ÷ √9 = 1.153`, then `24.60 ± 1.153`.",
      "trap": "Choice B: Forgets to divide $s = 1.50$ by $\\sqrt{n} = 3$, tripling the margin of error to $3.459\\text{ W}$. Choice C: Looks up $df = n = 9$ ($t = 2.262$) instead of $df = n - 1 = 8$ ($t = 2.306$). Choice D: Uses $z = 1.96$ instead of $t_{0.025, 8} = 2.306$, producing an interval that is too narrow ($E = 0.98\\text{ W}$).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Sampling & Confidence Intervals"
      ]
    },
    {
      "id": "omath-25",
      "number": 25,
      "subtopic": "Hypothesis Testing",
      "category": "Computation",
      "twistType": "Two-Tailed t-Test",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A microgrid controller is rated for $\\mu_0 = 60.00\\text{ Hz}$. A sample of $n = 16$ readings gives $\\bar{x} = 59.70\\text{ Hz}$ and $s = 0.48\\text{ Hz}$. At two-tailed $\\alpha = 0.05$ ($t_{0.025, 15} = 2.131$), find the test statistic $t_0$ and decision.",
      "choices": [
        "$t_0 = -2.50$; reject $H_0$",
        "$t_0 = -10.00$; reject $H_0$",
        "$t_0 = -2.50$; fail to reject $H_0$",
        "$t_0 = -0.625$; fail to reject $H_0$"
      ],
      "answerIndex": 0,
      "solution": "Standard Error is $s/\\sqrt{n} = 0.48/\\sqrt{16} = 0.12\\text{ Hz}$, so $$t_0 = \\frac{59.70 - 60.00}{0.12} = -2.50$$ For a two-tailed test at $\\alpha = 0.05$ ($df = 15$), $|t_0| = 2.50 > 2.131$, so **reject $H_0$**. (Correct answer: Choice A.)",
      "calculatorTip": "Press `(59.70 - 60.00) ÷ (0.48 ÷ √16) = -2.50`; compare $|-2.50|$ against $2.131$.",
      "trap": "Choice B: Divides by $n = 16$ instead of $\\sqrt{n} = 4$ when computing Standard Error ($0.48/16 = 0.03$). Choice C: Forgets absolute value $|t_0| = 2.50 > 2.131$, mistakenly comparing $-2.50 < +2.131$. Choice D: Forgets $\\sqrt{16} = 4$ in Standard Error, dividing $-0.30$ by $0.48$ directly.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Hypothesis Testing"
      ]
    },
    {
      "id": "omath-26",
      "number": 26,
      "subtopic": "Hypothesis Testing",
      "category": "Computation",
      "twistType": "Null SE Trap (p0 vs phat)",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A fuse supplier claims its defect rate is $p_0 = 0.10$. Out of $n = 100$ randomly tested fuses, $16$ fail ($\\hat{p} = 0.16$). Compute the one-sample proportion test statistic $Z_0$ under $H_0: p = 0.10$.",
      "choices": [
        "$+0.67$",
        "$+6.00$",
        "$+2.00$",
        "$+1.64$"
      ],
      "answerIndex": 2,
      "solution": "In a proportion hypothesis test, Standard Error is always computed under the null claim $p_0$: $$\\text{SE}_0 = \\sqrt{\\frac{p_0(1 - p_0)}{n}} = \\sqrt{\\frac{0.10(0.90)}{100}} = 0.03$$ Therefore $$Z_0 = \\frac{\\hat{p} - p_0}{\\text{SE}_0} = \\frac{0.16 - 0.10}{0.03} = +2.00$$ (Correct answer: Choice C.)",
      "calculatorTip": "Use null $p_0$ in hypothesis-test SE (save $\\hat{p}$ for confidence intervals!): `0.06 ÷ √(0.1×0.9÷100) = 2.00`.",
      "trap": "Choice A: Omits the square root on $p_0(1 - p_0) = 0.09$, dividing $0.06$ by $0.09$. Choice B: Uses $p_0/\\sqrt{n} = 0.01$ in the denominator, omitting the square root on $p_0$ and the $(1 - p_0)$ factor. Choice D: Plugs sample $\\hat{p} = 0.16$ into the Standard Error $\\sqrt{\\hat{p}(1-\\hat{p})/n} = 0.0367$ instead of null $p_0 = 0.10$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Hypothesis Testing"
      ]
    },
    {
      "id": "omath-27",
      "number": 27,
      "subtopic": "Chi-Square Tests",
      "category": "Computation",
      "twistType": "Goodness-of-Fit Calculation",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A utility checks whether $120$ annual outages split equally ($E = 30$ each) across $4$ substation feeders. Observed outage counts are `36, 24, 39, 21`. Compute the Chi-Square test statistic $\\chi_0^2$ and its degrees of freedom $df$.",
      "choices": [
        "$\\chi_0^2 = 7.80$, $df = 3$",
        "$\\chi_0^2 = 1.95$, $df = 3$",
        "$\\chi_0^2 = 1.00$, $df = 3$",
        "$\\chi_0^2 = 7.80$, $df = 4$"
      ],
      "answerIndex": 0,
      "solution": "Sum $(O_i - E_i)^2 / E_i$ across all $k = 4$ feeders: $$\\chi_0^2 = \\frac{6^2 + (-6)^2 + 9^2 + (-9)^2}{30} = \\frac{36 + 36 + 81 + 81}{30} = \\frac{234}{30} = 7.80$$ With $k = 4$ categories and no estimated parameters, $df = k - 1 = 3$. (Correct answer: Choice A.)",
      "calculatorTip": "Press `(36 + 36 + 81 + 81) ÷ 30 = 7.80`; remember $df = k - 1$.",
      "trap": "Choice B: Divides the sum of squared differences ($234$) by total count $N = 120$ instead of expected count $E = 30$. Choice C: Forgets to square $(O_i - E_i)$, or sums $|O_i - E_i|/E_i = 30/30 = 1.00$. Choice D: Uses category count $k = 4$ as $df$ instead of $df = k - 1 = 3$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Chi-Square Tests"
      ]
    },
    {
      "id": "omath-28",
      "number": 28,
      "subtopic": "ANOVA",
      "category": "Computation",
      "twistType": "ANOVA Table Reconstruction",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A one-way ANOVA compares $k = 4$ stator-varnish formulations using $5$ coils per formulation ($N = 20$ total). Analysis gives $\\text{SST} = 186$ and $\\text{SSW} = 96$. Compute $\\text{MSB}$, $\\text{MSW}$, and the $F$-statistic.",
      "choices": [
        "$\\text{MSB} = 30.0$, $\\text{MSW} = 6.0$, $F_0 = 5.00$",
        "$\\text{MSB} = 62.0$, $\\text{MSW} = 6.0$, $F_0 = 10.33$",
        "$\\text{MSB} = 30.0$, $\\text{MSW} = 6.0$, $F_0 = 0.94$",
        "$\\text{MSB} = 22.5$, $\\text{MSW} = 4.8$, $F_0 = 4.69$"
      ],
      "answerIndex": 0,
      "solution": "Recover $\\text{SSB} = \\text{SST} - \\text{SSW} = 186 - 96 = 90$. Degrees of freedom are $df_1 = k - 1 = 3$ and $df_2 = N - k = 16$: $$\\text{MSB} = \\frac{90}{3} = 30.0, \\quad \\text{MSW} = \\frac{96}{16} = 6.0, \\quad F_0 = \\frac{\\text{MSB}}{\\text{MSW}} = \\frac{30.0}{6.0} = 5.00$$ (Correct answer: Choice A.)",
      "calculatorTip": "Check $df$ sums: $(k-1) + (N-k) = 3 + 16 = 19 = N - 1$. Then `(90/3) ÷ (96/16) = 5.00`.",
      "trap": "Choice B: Plugs $\\text{SST} = 186$ into $\\text{MSB} = 186/3 = 62$ instead of subtracting $\\text{SSB} = \\text{SST} - \\text{SSW} = 90$. Choice C: Divides raw sums of squares $\\text{SSB}/\\text{SSW} = 90/96 = 0.94$ instead of mean squares $\\text{MSB}/\\text{MSW}$. Choice D: Divides $\\text{SSB}$ by $k = 4$ and $\\text{SSW}$ by $N = 20$ instead of degrees of freedom $k - 1 = 3$ and $N - k = 16$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "ANOVA"
      ]
    },
    {
      "id": "omath-29",
      "number": 29,
      "subtopic": "Regression & Correlation",
      "category": "Computation",
      "twistType": "SST/SSR/SSE & Sign of r",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A linear regression of solar-panel efficiency ($y$) against cell temperature ($x$) produces a **negative slope** with $\\text{SST} = 320$ and $\\text{SSR} = 204.8$. Find $\\text{SSE}$, $R^2$, and the Pearson correlation coefficient $r$.",
      "choices": [
        "$\\text{SSE} = 115.2$, $R^2 = 0.64$, $r = +0.80$",
        "$\\text{SSE} = 524.8$, $R^2 = 0.64$, $r = -0.80$",
        "$\\text{SSE} = 115.2$, $R^2 = 0.36$, $r = -0.60$",
        "$\\text{SSE} = 115.2$, $R^2 = 0.64$, $r = -0.80$"
      ],
      "answerIndex": 3,
      "solution": "From $\\text{SST} = \\text{SSR} + \\text{SSE}$, we get $\\text{SSE} = 320 - 204.8 = 115.2$. Coefficient of determination is $R^2 = \\text{SSR}/\\text{SST} = 204.8/320 = 0.64$ ($64\\%$ explained). Because the regression slope is negative, $r = -\\sqrt{0.64} = -0.80$. (Correct answer: Choice D.)",
      "calculatorTip": "Always verify sign of slope $b$ before taking $r = \\pm\\sqrt{R^2}$!",
      "trap": "Choice A: Forgets that $r$ MUST inherit the **negative sign** of the regression slope $b$. Choice B: Adds $\\text{SST} + \\text{SSR}$ instead of subtracting $\\text{SSE} = \\text{SST} - \\text{SSR}$. Choice C: Computes $\\text{SSE}/\\text{SST} = 0.36$ (unexplained share $1 - R^2$) instead of $\\text{SSR}/\\text{SST} = 0.64$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Regression & Correlation"
      ]
    },
    {
      "id": "omath-30",
      "number": 30,
      "subtopic": "Regression & Correlation",
      "category": "Computation",
      "twistType": "OLS Fit & Residual Sign",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Fit the least-squares regression line $\\hat{y} = a + bx$ to the four measured pairs $(2, 5), (4, 8), (6, 13), (8, 14)$. What is the fitted equation and the **residual** $e = y - \\hat{y}$ at $x = 6$?",
      "choices": [
        "$\\hat{y} = 1.6 + 2.0x$; residual $e = -0.6$",
        "$\\hat{y} = 2.5 + 1.5x$; residual $e = +1.5$",
        "$\\hat{y} = 2.0 + 1.6x$; residual $e = +1.4$",
        "$\\hat{y} = 2.0 + 1.6x$; residual $e = -1.4$"
      ],
      "answerIndex": 2,
      "solution": "Sums: $n = 4, \\sum x = 20, \\sum y = 40, \\sum xy = 232, \\sum x^2 = 120$ ($\\bar{x} = 5, \\bar{y} = 10$). Slope: $$b = \\frac{4(232) - 20(40)}{4(120) - 20^2} = \\frac{128}{80} = 1.6$$ Intercept: $a = 10 - 1.6(5) = 2.0$, so $\\hat{y} = 2.0 + 1.6x$. At $x = 6$, $\\hat{y} = 2.0 + 9.6 = 11.6$, giving residual $e = y - \\hat{y} = 13 - 11.6 = +1.4$. (Correct answer: Choice C.)",
      "calculatorTip": "In STAT `A+BX` mode, enter all 4 pairs to read `A = 2.0, B = 1.6`, then compute `13 - (2 + 1.6×6) = +1.4`.",
      "trap": "Choice A: Swaps intercept $a$ and slope $b$ when writing $\\hat{y} = a + bx$. Choice B: Connects only the first and last endpoints $(2, 5)$ and $(8, 14)$ ($b = 9/6 = 1.5$) instead of least-squares across all 4 points. Choice D: Reverses the residual subtraction as $\\hat{y} - y = 11.6 - 13 = -1.4$ instead of observed minus predicted ($y - \\hat{y}$).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Regression & Correlation"
      ]
    },
    {
      "id": "omath-31",
      "number": 31,
      "subtopic": "Design of Experiments (DOE)",
      "category": "Computation",
      "twistType": "Main vs Interaction Contrast",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "A $2^2$ factorial test measures epoxy bond strength at four factor corners $(A, B)$: $(-,-) = 40$, $(+,-) = 52$, $(-,+) = 48$, and $(+,+) = 68$. Compute the **main effect of $B$** and the **$AB$ interaction effect**.",
      "choices": [
        "Main effect $B = 24$, interaction $AB = 4$",
        "Main effect $B = 12$, interaction $AB = 8$",
        "Main effect $B = 12$, interaction $AB = 4$",
        "Main effect $B = 16$, interaction $AB = 4$"
      ],
      "answerIndex": 2,
      "solution": "At $A-$, raising $B$ increases strength by $48 - 40 = 8$. At $A+$, raising $B$ increases strength by $68 - 52 = 16$. The main effect of $B$ is their average: $$\\text{Effect}_B = \\frac{8 + 16}{2} = 12$$ The $AB$ interaction is half their difference: $$\\text{Effect}_{AB} = \\frac{16 - 8}{2} = 4$$ (Correct answer: Choice C.)",
      "calculatorTip": "Use contrast signs: $B = \\frac{1}{2}(-40 - 52 + 48 + 68) = 12$; $AB = \\frac{1}{2}(+40 - 52 - 48 + 68) = 4$.",
      "trap": "Choice A: Sums the two simple $B$-effects ($8 + 16 = 24$) without averaging by dividing by $2$. Choice B: Forgets to divide the interaction contrast $(68 - 52) - (48 - 40) = 8$ by $2$. Choice D: Computes Main Effect $A = ((52 - 40) + (68 - 48))/2 = 16$ instead of Main Effect $B$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Design of Experiments (DOE)"
      ]
    },
    {
      "id": "omath-32",
      "number": 32,
      "subtopic": "Reliability Engineering",
      "category": "Computation",
      "twistType": "Weibull Exponent Trap",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Underground cable splices follow a Weibull lifetime distribution with shape $\\beta = 1.5$ and characteristic life $\\eta = 4{,}000\\text{ hr}$. What is the reliability $R(1{,}000\\text{ hr})$?",
      "choices": [
        "$11.75\\%$",
        "$68.73\\%$",
        "$77.88\\%$",
        "$88.25\\%$"
      ],
      "answerIndex": 3,
      "solution": "Plug $t = 1{,}000$, $\\eta = 4{,}000$, and $\\beta = 1.5$ into Weibull reliability: $$R(t) = e^{-(t/\\eta)^\\beta} = e^{-(0.25)^{1.5}} = e^{-0.125} = 0.8825 = 88.25\\%$$ (Correct answer: Choice D.)",
      "calculatorTip": "Notice $0.25^{1.5} = (1/4)^{3/2} = 1/8 = 0.125$; compute `e^(-0.125) = 0.8825`.",
      "trap": "Choice A: Computes the cumulative failure probability $F(1000) = 1 - e^{-0.125} = 11.75\\%$ instead of survival $R(1000)$. Choice B: Multiplies by $\\beta$ ($e^{-1.5(0.25)} = e^{-0.375}$) instead of raising $(t/\\eta)$ to the power $\\beta$. Choice C: Omits the shape exponent $\\beta = 1.5$, computing plain Exponential $e^{-1000/4000} = e^{-0.25} = 77.88\\%$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Reliability Engineering"
      ]
    },
    {
      "id": "omath-33",
      "number": 33,
      "subtopic": "Reliability Engineering",
      "category": "Computation",
      "twistType": "Series-Parallel Block",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Three identical independent relays each have constant failure rate $\\lambda = 0.001/\\text{hr}$. Relays 1 and 2 operate in **parallel** (redundant pair), and that pair sits in **series** with Relay 3. Compute the system reliability at $t = 200\\text{ hr}$.",
      "choices": [
        "$79.18\\%$",
        "$99.40\\%$",
        "$96.71\\%$",
        "$54.88\\%$"
      ],
      "answerIndex": 0,
      "solution": "Single-relay reliability is $R = e^{-0.001(200)} = e^{-0.2} = 0.81873$. First collapse the parallel block: $$R_{\\text{par}} = 1 - (1 - 0.81873)^2 = 1 - (0.18127)^2 = 0.96714$$ Multiply by series Relay 3: $$R_{\\text{sys}} = R_{\\text{par}} \\cdot R = 0.96714(0.81873) = 0.7918 = 79.18\\%$$ (Correct answer: Choice A.)",
      "calculatorTip": "Store `e^(-0.2)` in `A`, then compute `(1 - (1 - A)^2) × A = 0.7918`.",
      "trap": "Choice B: Treats all three relays as purely in parallel ($1 - (1 - R)^3 = 99.40\\%$), ignoring that Relay 3 is a series bottleneck. Choice C: Computes only the parallel block $1 - (1 - R)^2 = 96.71\\%$ and forgets to multiply by series Relay 3. Choice D: Treats all three relays as purely in series ($R^3 = e^{-0.6} = 54.88\\%$), ignoring the parallel redundancy.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Reliability Engineering"
      ]
    },
    {
      "id": "omath-34",
      "number": 34,
      "subtopic": "Statistical Process Control",
      "category": "Computation",
      "twistType": "Shewhart Chart Constants",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Quality control subgroups of size $n = 5$ ($A_2 = 0.577, D_3 = 0, D_4 = 2.114$) give grand mean $\\bar{\\bar{x}} = 120.0\\text{ V}$ and average range $\\bar{R} = 4.0\\text{ V}$. Find $\\text{UCL}_{\\bar{x}}$, $\\text{LCL}_{\\bar{x}}$, and $\\text{UCL}_R$.",
      "choices": [
        "$\\text{UCL}_{\\bar{x}} = 122.31\\text{ V}$, $\\text{LCL}_{\\bar{x}} = 117.69\\text{ V}$, $\\text{UCL}_R = 8.46\\text{ V}$",
        "$\\text{UCL}_{\\bar{x}} = 122.31\\text{ V}$, $\\text{LCL}_{\\bar{x}} = 117.69\\text{ V}$, $\\text{UCL}_R = 12.00\\text{ V}$",
        "$\\text{UCL}_{\\bar{x}} = 132.00\\text{ V}$, $\\text{LCL}_{\\bar{x}} = 108.00\\text{ V}$, $\\text{UCL}_R = 8.46\\text{ V}$",
        "$\\text{UCL}_{\\bar{x}} = 121.03\\text{ V}$, $\\text{LCL}_{\\bar{x}} = 118.97\\text{ V}$, $\\text{UCL}_R = 8.46\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "For an $\\bar{x}$-chart, $\\text{UCL}/\\text{LCL} = \\bar{\\bar{x}} \\pm A_2\\bar{R} = 120.0 \\pm 0.577(4.0) = 120.0 \\pm 2.308$, giving **$122.31\\text{ V}$** and **$117.69\\text{ V}$**. For the $R$-chart, $\\text{UCL}_R = D_4\\bar{R} = 2.114(4.0) = 8.456 \\approx 8.46\\text{ V}$ (with $\\text{LCL}_R = 0$). (Correct answer: Choice A.)",
      "calculatorTip": "Never divide $A_2\\bar{R}$ by $\\sqrt{n}$—it is already built into $A_2$! Type `120 ± 0.577×4` and `2.114×4`.",
      "trap": "Choice B: Multiplies $\\bar{R}$ by $3$ instead of $D_4 = 2.114$ for the $R$-chart upper limit. Choice C: Uses $\\bar{\\bar{x}} \\pm 3\\bar{R}$ directly instead of multiplying $\\bar{R}$ by the subgroup constant $A_2 = 0.577$. Choice D: Divides $A_2\\bar{R}$ by $\\sqrt{5}$ a second time—$A_2$ ALREADY incorporates $3/(d_2\\sqrt{n})$!",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Statistical Process Control"
      ]
    },
    {
      "id": "omath-35",
      "number": 35,
      "subtopic": "Statistical Process Control",
      "category": "Computation",
      "twistType": "Off-Center Cpk Penalty",
      "sourceTag": "PRC 2024-40 EDA 2",
      "prompt": "Precision resistors have specification limits $\\text{LSL} = 94.0\\,\\Omega$ and $\\text{USL} = 106.0\\,\\Omega$. The stable manufacturing process runs at mean $\\mu = 101.5\\,\\Omega$ with $\\sigma = 1.5\\,\\Omega$. Compute $C_p$ and $C_{pk}$.",
      "choices": [
        "$C_p = 1.33$, $C_{pk} = 1.67$",
        "$C_p = 1.33$, $C_{pk} = 1.00$",
        "$C_p = 1.33$, $C_{pk} = 1.33$",
        "$C_p = 2.67$, $C_{pk} = 2.00$"
      ],
      "answerIndex": 1,
      "solution": "Potential capability ignores centering: $$C_p = \\frac{\\text{USL} - \\text{LSL}}{6\\sigma} = \\frac{106 - 94}{6(1.5)} = \\frac{12}{9} = 1.33$$ Actual capability checks the tighter side: $$C_{pk} = \\min\\!\\left(\\frac{106 - 101.5}{4.5},\\; \\frac{101.5 - 94}{4.5}\\right) = \\min(1.00,\\; 1.67) = 1.00$$ (Correct answer: Choice B.)",
      "calculatorTip": "Remember $C_{pk} \\le C_p$ ALWAYS—always take the **minimum** of upper and lower ratios divided by $3\\sigma$.",
      "trap": "Choice A: Picks the **maximum** one-sided ratio $(101.5 - 94)/4.5 = 1.67$ instead of the **minimum** (closer spec limit). Choice C: Assumes $C_{pk} = C_p$, ignoring that the process mean $101.5\\,\\Omega$ is shifted $+1.5\\,\\Omega$ off the nominal target $100.0\\,\\Omega$. Choice D: Divides by $3\\sigma$ in $C_p$ and $1.5\\sigma$ in $C_{pk}$ instead of the standard $6\\sigma$ and $3\\sigma$ denominators.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Statistical Process Control"
      ]
    },
    {
      "id": "omath-36",
      "number": 36,
      "subtopic": "Root-Finding Methods",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "An engineer needs to find the root of a complicated empirical power-flow function $f(x) = 0$ whose analytical derivative $f'(x)$ is unavailable. What is the key advantage of switching from **Newton-Raphson** to the **Secant Method**, and what convergence order does Secant achieve?",
      "choices": [
        "Secant avoids computing $f'(x)$ using a two-point slope estimate, achieving superlinear order $\\phi \\approx 1.618$.",
        "Secant guarantees convergence for every continuous function by always maintaining opposite-sign bracket endpoints.",
        "Secant eliminates $f'(x)$ and raises convergence speed from quadratic ($2.0$) up to cubic ($3.0$).",
        "Secant requires only a single initial guess $x_0$ and never risks dividing by a near-zero denominator."
      ],
      "answerIndex": 0,
      "solution": "The **Secant Method** replaces $f'(x_i)$ with the secant slope $\\frac{f(x_i) - f(x_{i-1})}{x_i - x_{i-1}}$, making it ideal when analytical derivatives are costly or unavailable. Near a simple root, it converges **superlinearly** with golden-ratio order $\\phi = (1 + \\sqrt{5})/2 \\approx 1.618$. (Correct answer: Choice A.)",
      "calculatorTip": "Speed hierarchy per iteration: Bisection ($1.0$) < Secant ($1.618$, no $f'$) < Newton-Raphson ($2.0$, needs $f'$).",
      "trap": "Choice B: Secant is an **open** method that drops the oldest point without checking signs, so it can diverge (unlike False Position/Bisection). Choice C: Secant is slightly slower per iteration than Newton-Raphson ($1.618 < 2.0$), though it needs only one new function evaluation per step. Choice D: Standard Secant requires **two** initial guesses ($x_0, x_1$) and can fail if $f(x_i) \\approx f(x_{i-1})$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-37",
      "number": 37,
      "subtopic": "Root-Finding Methods",
      "category": "Concept/Judgment",
      "twistType": "Failure Cases",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Contrast what happens to standard **Newton-Raphson** when an iterate hits a local extremum ($f'(x_k) = 0, f(x_k) \\ne 0$) versus when it approaches a **double root** such as $f(x) = (x - 2)^2 = 0$ from $x_0 = 2.5$.",
      "choices": [
        "Both cases switch automatically to a sign-changing bracket and converge at superlinear order $1.618$.",
        "It converges quadratically in both situations because Newton-Raphson adjusts automatically to flat tangents.",
        "At $f'(x_k) = 0$ it slows to linear convergence, while at a double root it always diverges to infinity.",
        "At $f'(x_k)=0$ it divides by zero and fails; at a double root it slows from quadratic to linear."
      ],
      "answerIndex": 3,
      "solution": "In $x_{k+1} = x_k - f(x_k)/f'(x_k)$, landing where $f'(x_k) = 0$ and $f(x_k) \\ne 0$ divides by zero (horizontal tangent never crosses the $x$-axis). For a multiple root of multiplicity $m > 1$ (like $(x - 2)^2$), both $f$ and $f'$ vanish at the root, degrading convergence from quadratic to **linear** with factor $(m - 1)/m = 1/2$ (restored to quadratic by modified Newton $x_k - m f/f'$). (Correct answer: Choice D.)",
      "calculatorTip": "Newton traps: $f'=0$ off root $\\to$ divide by zero; multiple root ($f=f'=0$) $\\to$ linear convergence unless multiplied by $m$!",
      "trap": "Choice A: Standard Newton-Raphson has no bracketing safeguard and does not switch to Secant ($1.618$). Choice B: Division by $f'(x_k) = 0$ is undefined (blowup), and at multiplicity $m = 2$ error only halves per step (linear!). Choice C: Swapped behaviors: hitting $f'(x_k) = 0$ off the root divides by zero, whereas for $(x - 2)^2$, $x_{k+1} - 2 = \\frac{1}{2}(x_k - 2)$ converges linearly.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-38",
      "number": 38,
      "subtopic": "Root-Finding Methods",
      "category": "Concept/Judgment",
      "twistType": "Bracketing Failure Cases",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Identify the exact weakness of **Bisection** on $f(x) = (x - 4)^2 = 0$, and the classic weakness of **False Position (Regula Falsi)** on a sharply curved function like $f(x) = x^{10} - 1 = 0$ on $[0, 1.3]$.",
      "choices": [
        "Bisection cannot bracket $(x - 4)^2$ (no sign change); False Position pins one endpoint and stalls slowly.",
        "Bisection converges quadratically on $(x - 4)^2$; False Position fails because $x^{10} - 1$ has no derivative at $x = 1$.",
        "Bisection diverges to infinity on $(x - 4)^2$; False Position loses its bracket and jumps outside $[0, 1.3]$.",
        "Both methods work identically on $(x - 4)^2$, and False Position is always strictly faster than Bisection."
      ],
      "answerIndex": 0,
      "solution": "Bracketing requires $f(x_l)f(x_u) < 0$. Because $(x - 4)^2 \\ge 0$ everywhere, it touches zero without changing sign so Bisection cannot bracket it. On sharply convex $x^{10} - 1$ over $[0, 1.3]$, the chord stays close to $x_l$, keeping $x_u = 1.3$ pinned for dozens of iterations (**stalling**, much slower than Bisection—fixed by Illinois/Modified False Position). (Correct answer: Choice A.)",
      "calculatorTip": "Bracketing traps: even-multiplicity root = no sign change; sharp curvature = False Position endpoint stalling!",
      "trap": "Choice B: Bisection is never quadratic and cannot bracket $(x-4)^2$; $x^{10} - 1$ is smooth everywhere. Choice C: Bisection cannot even start without opposite signs, and False Position never loses its bracket—its flaw is one-sided stalling. Choice D: Neither bracketing method can trap an even-multiplicity tangent root, and pinned False Position can crawl much slower than Bisection.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-39",
      "number": 39,
      "subtopic": "Root-Finding Methods",
      "category": "Concept/Judgment",
      "twistType": "Fixed-Point Convergence",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "For fixed-point iteration $x_{k+1} = g(x_k)$ near a fixed point $r$, what exact behavior occurs when $g'(r) = -0.6$ versus when $g'(r) = +1.4$?",
      "choices": [
        "$g'(r) = -0.6$ converges monotonically from one side, while $g'(r) = +1.4$ oscillates in a bounded 2-cycle.",
        "Both values converge because $g'(r) \\ne 0$, with $+1.4$ converging faster than $-0.6$.",
        "$g'(r) = -0.6$ converges with damped oscillations across $r$; $g'(r) = +1.4$ diverges monotonically away from $r$.",
        "$g'(r) = -0.6$ diverges because it is negative, while $g'(r) = +1.4$ converges smoothly from one side."
      ],
      "answerIndex": 2,
      "solution": "Linearizing $e_{k+1} \\approx g'(r)\\,e_k$ shows two separate rules: **$|g'(r)| < 1$** guarantees local convergence (and $|g'(r)| > 1$ diverges), while the **sign** of $g'(r)$ sets the pattern—positive gives smooth one-sided steps, negative flips signs each step (**oscillatory**). Thus $-0.6$ zigzags into $r$, while $+1.4$ diverges away. (Correct answer: Choice C.)",
      "calculatorTip": "Magnitude $|g'|$ = converge ($<1$) vs diverge ($>1$); Sign of $g'$ = one-sided ($+$) vs zigzag ($-$).",
      "trap": "Choice A: Negative $g'$ flips error sign each step (oscillatory), and $+1.4$ grows monotonically without bound. Choice B: Local convergence requires $|g'(r)| < 1$; since $|1.4| > 1$, errors grow by $40\\%$ every step (divergence!). Choice D: The sign of $g'$ controls monotonic ($+$) vs. zigzag ($-$) motion; the **magnitude** $|g'|$ controls convergence ($<1$) vs. divergence ($>1$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-40",
      "number": 40,
      "subtopic": "Linear Systems",
      "category": "Concept/Judgment",
      "twistType": "Sufficient vs Necessary",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "A $3 \\times 3$ linear system $A\\mathbf{x} = \\mathbf{b}$ **fails** the strict diagonal dominance check in Row 2, yet $A$ is **symmetric positive definite (SPD)**. What can you conclude about **Gauss-Seidel** convergence from any starting guess?",
      "choices": [
        "Gauss-Seidel fails from $(0, 0, 0)$ but converges if the relaxation factor is set to $\\lambda = 2.5$.",
        "Gauss-Seidel is mathematically guaranteed to diverge because strict diagonal dominance is a necessary requirement.",
        "Gauss-Seidel converges only if every diagonal entry equals $1$, regardless of SPD symmetry.",
        "Gauss-Seidel is still guaranteed to converge because SPD is also a sufficient guarantee (Ostrowski–Reich theorem)."
      ],
      "answerIndex": 3,
      "solution": "The exact necessary-and-sufficient condition for Gauss-Seidel convergence from any starting guess is spectral radius $\\rho(T_{\\text{GS}}) < 1$. Strict diagonal dominance is one **sufficient** check, and being **Symmetric Positive Definite (SPD)** is a second independent **sufficient** guarantee (Ostrowski–Reich theorem)—so failing diagonal dominance does NOT stop an SPD system from converging. (Correct answer: Choice D.)",
      "calculatorTip": "Distinguish exact $\\rho(T_{\\text{GS}}) < 1$ (necessary & sufficient) from SDD and SPD (both sufficient guarantees).",
      "trap": "Choice A: SOR diverges whenever $\\lambda \\ge 2$; plain Gauss-Seidel ($\\lambda = 1$) converges from **any** initial guess for every SPD matrix. Choice B: Strict diagonal dominance is **sufficient**, NOT necessary; failing it never proves divergence. Choice C: Scaling rows does not change convergence, and SPD requires only positive definiteness ($\\mathbf{x}^T A\\mathbf{x} > 0$), not unit diagonals.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-41",
      "number": 41,
      "subtopic": "Linear Systems",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "An engineer solves $A\\mathbf{x} = \\mathbf{b}$ for a fixed dense $50 \\times 50$ impedance matrix $A$ across **$25$ different load vectors $\\mathbf{b}_1, \\dots, \\mathbf{b}_{25}$**. Which method minimizes total computation, and when do iterative solvers (Gauss-Seidel/SOR) beat direct methods instead?",
      "choices": [
        "Fresh Gaussian elimination $25$ separate times; iterative solvers beat direct when exact machine precision is required in $1$ pass.",
        "LU factorization (factor $A$ once, reuse in $O(n^2)$); iterative wins on huge sparse grids.",
        "Cramer's Rule (reuses $\\det A$ once); iterative solvers beat direct only on small $3 \\times 3$ dense systems.",
        "Gauss-Jordan elimination for each $\\mathbf{b}_k$; iterative solvers beat direct whenever $A$ is singular ($\\det A = 0$)."
      ],
      "answerIndex": 1,
      "solution": "**LU decomposition** factors $A = LU$ a single time ($\\approx \\frac{2}{3}n^3$ ops) and then solves each new right-hand vector $\\mathbf{b}_k$ via fast $O(n^2)$ forward and back substitution. By contrast, **iterative solvers** (Jacobi, Gauss-Seidel, SOR) dominate on **huge sparse** networks (thousands of buses, mostly zeros) where direct LU factorization fills in zeros and explodes memory. (Correct answer: Choice B.)",
      "calculatorTip": "Multiple $\\mathbf{b}$ vectors + dense $A$ $\\to$ LU once; huge sparse $A$ $\\to$ iterative (Gauss-Seidel/SOR).",
      "trap": "Choice A: Re-eliminating $A$ 25 times wastes $25\\times$ the $O(n^3)$ work, and iterative solvers converge gradually rather than finishing in $1$ pass. Choice C: Cramer's Rule takes $O(n!)$ operations—completely unusable at $n = 50$! Iterative solvers shine on large sparse grids, not tiny dense ones. Choice D: Gauss-Jordan costs ~50% MORE work than Gaussian elimination/LU, and iterative solvers cannot create a unique solution for a singular system.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-42",
      "number": 42,
      "subtopic": "Linear Systems",
      "category": "Concept/Judgment",
      "twistType": "Pivoting & Conditioning",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Why is **partial pivoting** essential in floating-point Gaussian elimination, and does a tiny determinant such as $\\det(A) = 10^{-8}$ automatically prove that a $4 \\times 4$ matrix $A$ is **ill-conditioned**?",
      "choices": [
        "Partial pivoting reduces operation count from $O(n^3)$ to $O(n^2)$; YES—any matrix with $|\\det(A)| < 10^{-4}$ is ill-conditioned.",
        "Partial pivoting guarantees iterative Gauss-Seidel convergence; NO—only $\\det(A) < 0$ signals ill-conditioning.",
        "Partial pivoting avoids tiny-pivot round-off blowup; NO—tiny $\\det(A)$ does not prove high $\\kappa(A)$.",
        "Partial pivoting converts $A$ into a symmetric matrix; YES—determinant magnitude equals the inverse of the condition number."
      ],
      "answerIndex": 2,
      "solution": "Dividing by a zero or tiny pivot multiplies rows by huge numbers, causing catastrophic round-off loss—**partial pivoting** swaps the largest-magnitude entry in the column onto the diagonal to prevent this. Meanwhile, determinant size depends on scaling: $A = 0.01 I_4$ has $\\det(A) = 10^{-8}$ yet is perfectly conditioned ($\\kappa(A) = 1$). Always check the **condition number $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$**. (Correct answer: Choice C.)",
      "calculatorTip": "Counterexample to remember: $A = 0.01 I_4 \\implies \\det(A) = 10^{-8}$, yet $\\kappa(A) = 1$ (perfectly conditioned!).",
      "trap": "Choice A: Row swaps do not lower $O(n^3)$ complexity, and $0.01 I_4$ has $\\det = 10^{-8}$ yet perfect condition number $\\kappa = 1$! Choice B: Partial pivoting is a direct-elimination step, and negative determinants (like $-I_3$) can be perfectly well-conditioned ($\\kappa = 1$). Choice D: Row swaps generally break symmetry, and $\\det(A)$ depends on arbitrary row scaling whereas $\\kappa(A) = \\|A\\|\\,\\|A^{-1}\\|$ is scale-invariant.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-43",
      "number": 43,
      "subtopic": "Interpolation & Curve Fitting",
      "category": "Concept/Judgment",
      "twistType": "Method Selection",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Compare using **Lagrange Interpolation** versus **Newton's Divided-Difference Interpolation** versus **Least-Squares Regression** on two datasets: (I) exact noise-free steam-table values where you may later add extra table points; (II) $25$ noisy lab voltage–current readings.",
      "choices": [
        "Dataset I $\\to$ Lagrange (produces a more accurate polynomial than Newton); Dataset II $\\to$ Least-Squares Regression.",
        "Both Dataset I and Dataset II should use Newton Divided Differences so the residual equals zero on every point.",
        "I $\\to$ Newton Divided Differences (incremental updates); II $\\to$ Least-Squares Regression.",
        "Dataset I $\\to$ Least-Squares Regression; Dataset II $\\to$ degree-24 Lagrange interpolation so every reading is hit exactly."
      ],
      "answerIndex": 2,
      "solution": "For exact table data, Lagrange and Newton Divided Differences yield the **exact same unique** interpolating polynomial, but **Newton's form** lets you add a new point by appending one extra term without recomputing earlier coefficients. For noisy experimental readings, use **Least-Squares Regression** to capture the smooth underlying trend rather than chasing sensor noise. (Correct answer: Choice C.)",
      "calculatorTip": "Exact table + adding points $\\to$ Newton Divided Differences; noisy lab measurements $\\to$ Least-Squares Regression.",
      "trap": "Choice A: By polynomial uniqueness, Lagrange and Newton Divided Differences produce the **exact same** degree-$n$ polynomial; Newton simply makes adding new points incremental. Choice B: Zero residual on noisy lab measurements fits random sensor noise rather than the true physical trend. Choice D: Reversed: noisy lab readings should NEVER be forced through a degree-24 curve (wild overfitting), while exact table lookups want exact interpolation.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Interpolation"
      ]
    },
    {
      "id": "omath-44",
      "number": 44,
      "subtopic": "Interpolation",
      "category": "Concept/Judgment",
      "twistType": "Runge Oscillation Failure",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "An engineer fits a single degree-$12$ Lagrange polynomial through $13$ equally spaced readings of a smooth transformer magnetization curve and sees wild ringing oscillations near both endpoints. What is this failure called, and what method replaces it cleanly?",
      "choices": [
        "Ill-conditioning of Gauss-Seidel; fix it by applying partial pivoting to the $13$ data coordinates.",
        "Runge's Phenomenon; switch to piecewise cubic splines ($C^2$ smooth degree-$3$ pieces between adjacent knots).",
        "Subtractive cancellation; fix it by switching from Lagrange form to Newton Divided-Difference form on the same $13$ points.",
        "Gibbs Phenomenon; fix it by raising the single polynomial degree to $24$ with more equally spaced points."
      ],
      "answerIndex": 1,
      "solution": "Wild edge oscillations from forcing a single high-degree polynomial through many equally spaced points is **Runge's Phenomenon** (and increasing the degree makes it worse!). **Piecewise cubic splines** avoid high-degree ringing by stitching low-degree cubics between each adjacent pair of knots while keeping value, first derivative, and second derivative continuous ($C^2$). (Correct answer: Choice B.)",
      "calculatorTip": "High-degree equal-spaced wiggles = **Runge's Phenomenon** $\\to$ fix with **cubic splines** (or Chebyshev nodes).",
      "trap": "Choice A: The oscillation is inherent to high-degree polynomial interpolation on uniform grids, not a linear-solver pivoting glitch. Choice C: Lagrange and Newton build the **exact same** degree-$12$ polynomial, so Newton exhibits the identical edge oscillations. Choice D: Gibbs overshoot occurs in Fourier series at jump discontinuities—and adding more equally spaced points makes polynomial oscillation even worse!",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Interpolation"
      ]
    },
    {
      "id": "omath-45",
      "number": 45,
      "subtopic": "Numerical Integration",
      "category": "Concept/Judgment",
      "twistType": "Midpoint vs Trapezoidal Error",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "For a smooth strictly concave-up function ($f''(x) > 0$) integrated on $[a, b]$ with equal panel width $h$, how does the error of the **Composite Midpoint Rule ($E_M$)** compare to the **Composite Trapezoidal Rule ($E_T$)**?",
      "choices": [
        "Midpoint has $O(h^4)$ accuracy while Trapezoidal has $O(h^2)$ accuracy, making Midpoint exact for cubics.",
        "Both rules have identical error magnitude and both overestimate concave-up curves equally.",
        "Midpoint underestimates with half the error and opposite sign ($E_M \\approx -\\frac{1}{2}E_T$).",
        "Trapezoidal has half the error of Midpoint because it uses two endpoints per panel instead of one midpoint."
      ],
      "answerIndex": 2,
      "solution": "Comparing leading global error terms: $E_M = +\\frac{b-a}{24}h^2 f''(\\xi_M)$ vs. $E_T = -\\frac{b-a}{12}h^2 f''(\\xi_T)$. For smooth $f'' > 0$, Midpoint **underestimates** ($E_M > 0$) while Trapezoidal **overestimates** ($E_T < 0$), with **$|E_M| \\approx \\frac{1}{2}|E_T|$**. That exact $-1/2$ ratio is why $\\frac{2}{3}M_n + \\frac{1}{3}T_n$ cancels $O(h^2)$ error to produce Simpson's 1/3 Rule! (Correct answer: Choice C.)",
      "calculatorTip": "Lock in the ratio: $E_M / E_T \\approx -1/2$ (Midpoint is $2\\times$ as accurate with opposite error sign!).",
      "trap": "Choice A: Both Midpoint and Trapezoidal are $O(h^2)$ rules (exact up to linear functions); combining them as $\\frac{2}{3}M_n + \\frac{1}{3}T_n$ yields $O(h^4)$ Simpson's 1/3. Choice B: For $f'' > 0$, Trapezoidal chords lie above the curve (overestimate, $E_T < 0$), while Midpoint tangent lines lie below (underestimate, $E_M > 0$). Choice D: Exact opposite: $E_M = +\\frac{b-a}{24}h^2 f''(\\xi)$ has denominator $24$, half as big as Trapezoidal's denominator $12$!",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-46",
      "number": 46,
      "subtopic": "Numerical Integration",
      "category": "Concept/Judgment",
      "twistType": "Panel-Count Selection",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "A load curve is sampled at $6$ equally spaced hours ($t = 0, 1, 2, 3, 4, 5\\text{ h}$, creating $n = 5$ panels). Why can't you apply **Composite Simpson's 1/3 Rule** alone across the whole interval, and how do you preserve **$O(h^4)$** accuracy?",
      "choices": [
        "Use Simpson's 1/3 on the first $4$ panels and Composite Trapezoidal on the last $1$ panel to preserve global $O(h^4)$ accuracy.",
        "Apply Composite Simpson's 3/8 across all $5$ panels because 3/8 works for every odd $n$.",
        "Simpson's 1/3 requires an even number of table points ($6$ is even), so Simpson's 1/3 works directly here.",
        "Simpson's 1/3 requires an even panel count $n$; pair Simpson's 1/3 on $2$ panels with Simpson's 3/8 on $3$ panels."
      ],
      "answerIndex": 3,
      "solution": "Six equally spaced points define **$n = 5$ panels** (odd). Simpson's 1/3 fits parabolas over pairs of panels (**even $n$**), while Simpson's 3/8 fits cubics over triplets (**multiple of $3$**). Splitting $5 = 2 + 3$ (1/3 on $[0, 2]$ plus 3/8 on $[2, 5]$) keeps full **$O(h^4)$** accuracy (exact for cubics!) over the entire span. (Correct answer: Choice D.)",
      "calculatorTip": "Panel counts: Trapezoidal = any $n$; Simpson 1/3 = even $n$; Simpson 3/8 = multiple of 3; odd $n \\ge 5$ = mix 1/3 + 3/8!",
      "trap": "Choice A: Appending a single Trapezoidal panel injects an $O(h^3)$ local error that degrades accuracy below $O(h^4)$. Choice B: Simpson's 3/8 requires $n$ to be a **multiple of $3$** ($3, 6, 9, \\dots$), so it cannot cover $5$ panels alone. Choice C: Watch the classic off-by-one trap: Simpson's 1/3 needs an **even number of panels $n$**, which means an **odd** number of points ($n + 1$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-47",
      "number": 47,
      "subtopic": "Error Analysis",
      "category": "Concept/Judgment",
      "twistType": "Truncation vs Round-Off",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "When computing a numerical derivative $\\frac{f(x + h) - f(x)}{h}$ in 64-bit IEEE floating-point arithmetic, shrinking $h$ from $10^{-2}$ down to $10^{-8}$ improves accuracy, yet shrinking $h$ further to $10^{-15}$ ruins the answer. Why?",
      "choices": [
        "Truncation error grows proportionally to $1/h$ once $h$ drops below $10^{-8}$, overtaking round-off error.",
        "Taylor's theorem ceases to apply to smooth functions whenever step size $h$ falls below $10^{-8}$.",
        "The forward difference formula becomes singular at $h = 10^{-15}$ because IEEE double precision cannot store $10^{-15}$.",
        "Tiny $h$ subtracts nearly equal numbers (subtractive cancellation), so computer round-off error overwhelms truncation error."
      ],
      "answerIndex": 3,
      "solution": "Total numerical-differentiation error is the sum of **truncation error** ($\\propto h$, decreasing as $h$ shrinks) plus **round-off error** ($\\propto \\varepsilon_{\\text{mach}}/h$, blowing up as $h \\to 0$ due to subtracting nearly identical numbers). Plotting total error vs. $h$ forms a **U-shaped curve** with an optimal nonzero $h^*$. (Correct answer: Choice D.)",
      "calculatorTip": "Total error vs. $h$ is U-shaped: large $h$ = truncation dominates; ultra-tiny $h$ = round-off cancellation dominates!",
      "trap": "Choice A: Backward: truncation error is $O(h)$ and keeps shrinking as $h \\to 0$, whereas round-off error scales as $O(\\varepsilon_{\\text{mach}}/h)$ and blows up. Choice B: Taylor's theorem is exact mathematically for any small $h > 0$; the blowup is purely finite-precision floating-point arithmetic. Choice C: Double precision easily stores $10^{-15}$ (down to $\\sim 10^{-308}$), but only keeps ~15–17 significant digits, so $f(x+h) - f(x)$ loses almost all significant bits.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Error Analysis"
      ]
    },
    {
      "id": "omath-48",
      "number": 48,
      "subtopic": "Numerical ODE Solvers",
      "category": "Concept/Judgment",
      "twistType": "Order & Step Scaling",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "You halve the step size $h \\to h/2$ when solving a smooth non-stiff ODE on $[0, 2]$ with **Euler's Method (RK1)**, **Heun's Method (RK2)**, and **Classical RK4**. By roughly what factor does global error shrink for each method?",
      "choices": [
        "Euler: $4\\times$ ($O(h^2)$); Heun: $8\\times$ ($O(h^3)$); RK4: $32\\times$ ($O(h^5)$).",
        "Euler: $2\\times$ ($O(h)$); Heun: $4\\times$ ($O(h^2)$); RK4: $16\\times$ ($O(h^4)$).",
        "All three cut global error by $2\\times$ because halving $h$ always doubles the number of steps.",
        "Euler: $2\\times$; Heun: $2\\times$; RK4: $4\\times$, scaling directly with the number of slope evaluations per step."
      ],
      "answerIndex": 1,
      "solution": "Accumulating $N = (b - a)/h$ steps drops error order by $1$ from local to global: Euler has global error $O(h^1)$ ($2^1 = 2\\times$ smaller when $h$ halves), Heun has global $O(h^2)$ ($2^2 = 4\\times$), and Classical RK4 has global $O(h^4)$ ($2^4 = 16\\times$)—achieving 4th-order Taylor accuracy using only evaluations of $f(x, y)$. (Correct answer: Choice B.)",
      "calculatorTip": "Halving $h$ divides global error by $2^p$: Euler ($2\\times$), Heun ($4\\times$), RK4 ($16\\times$).",
      "trap": "Choice A: Confuses **local** single-step error ($O(h^{p+1})$) with **global** accumulated error over $[0, 2]$ ($O(h^p)$). Choice C: Doubling step count only loses one power of $h$ from local error, leaving global orders $h^1, h^2, h^4$ intact. Choice D: Error reduction scales as $2^p$ where $p$ is the method's order, not linearly with function evaluations ($2^4 = 16$, not $4$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical ODE Solvers"
      ]
    },
    {
      "id": "omath-49",
      "number": 49,
      "subtopic": "Numerical ODE Solvers",
      "category": "Concept/Judgment",
      "twistType": "Stiff Stability Limit",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "A fast RC snubber decay obeys the stiff ODE $dy/dt = -500y$. Why does **explicit Forward Euler** explode into wild oscillations if you pick step size $h = 0.005\\text{ s}$, and what class of solver stays stable at $h = 0.005\\text{ s}$?",
      "choices": [
        "Forward Euler requires $|1 - 500h| \\le 1$ ($h \\le 0.004\\text{ s}$); an implicit solver like Backward Euler stays unconditionally stable.",
        "Forward Euler fails because $y' = -500y$ is nonlinear; switching to explicit Heun (RK2) makes it unconditionally stable for all $h > 0$.",
        "Forward Euler fails because $h = 0.005$ is too small and triggers round-off cancellation; raising $h$ to $0.05$ fixes stability.",
        "Forward Euler is unconditionally stable on linear decay; the oscillations must come from choosing the wrong initial value $y(0)$."
      ],
      "answerIndex": 0,
      "solution": "Applying Forward Euler to $y' = \\lambda y$ ($\\lambda = -500$) gives $y_{k+1} = (1 + h\\lambda)y_k = (1 - 500h)y_k$. Staying bounded requires $|1 - 500h| \\le 1 \\implies h \\le 2/500 = 0.004\\text{ s}$. At $h = 0.005$, the amplification factor is $-1.5$ (exploding oscillation!). **Implicit Backward Euler** gives $y_{k+1} = y_k / (1 + 500h)$, which stays strictly below $1$ for ALL $h > 0$ (A-stable). (Correct answer: Choice A.)",
      "calculatorTip": "Forward Euler stability cap on $y' = \\lambda y$ ($\\lambda < 0$): $h \\le 2/|\\lambda|$. Stiff system $\\to$ Implicit solver!",
      "trap": "Choice B: $y' = -500y$ is linear, and **every** explicit Runge-Kutta method has a finite stability limit on stiff decay. Choice C: Making $h$ larger pushes $|1 - 500h|$ even further past $1$, causing far faster blowup! Choice D: Explicit Euler gives $y_n = (1 - 500h)^n y_0 = (-1.5)^n y_0$, which blows up in alternating sign for ANY nonzero $y_0$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical ODE Solvers"
      ]
    },
    {
      "id": "omath-50",
      "number": 50,
      "subtopic": "Root-Finding Methods",
      "category": "Computation",
      "twistType": "Minimum Iterations Ceiling",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "The equation $f(x) = x^3 - 5x + 1 = 0$ has a root bracketed on $[0, 1]$ ($f(0) = +1, f(1) = -3$). What is the **minimum number of Bisection iterations** required to guarantee the final bracket width is at most $10^{-3}$?",
      "choices": [
        "$10$",
        "$9$",
        "$3$",
        "$11$"
      ],
      "answerIndex": 0,
      "solution": "After $k$ bisections of initial width $x_u - x_l = 1$, remaining width is $1/2^k \\le 10^{-3} \\implies 2^k \\ge 1000$. Taking base-2 logs: $$k \\ge \\log_2(1000) = \\frac{\\ln 1000}{\\ln 2} = 9.966$$ Rounding **up** to the next integer gives **$k = 10$ iterations** (width $= 1/1024 \\approx 9.77 \\times 10^{-4}$). (Correct answer: Choice A.)",
      "calculatorTip": "Memorize $2^{10} = 1024 > 1000$, or press `log(1000) ÷ log(2) = 9.966` $\\to$ round up to `10`!",
      "trap": "Choice B: Rounds $\\log_2(1000) \\approx 9.966$ down to $9$, leaving bracket width $1/512 = 0.00195 > 0.001$. Choice C: Uses base-$10$ logarithm $\\log_{10}(1000) = 3$ instead of base-$2$ logarithm $\\log_2(1000)$. Choice D: Adds an unnecessary extra step beyond $2^{10} = 1024$ (bracket width after $10$ cuts is $1/1024 = 0.000977 \\le 10^{-3}$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-51",
      "number": 51,
      "subtopic": "Root-Finding Methods",
      "category": "Computation",
      "twistType": "Two-Step Bracket Tracking",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Using the Bisection Method on $f(x) = x^3 - 4x - 9 = 0$ starting with bracket $[2, 3]$, what is the second midpoint $x_{r2}$ and the updated bracket immediately after iteration $2$?",
      "choices": [
        "$x_{r2} = 2.25$, new bracket $[2.25,\\; 2.5]$",
        "$x_{r2} = 2.75$, new bracket $[2.5,\\; 2.75]$",
        "$x_{r2} = 2.75$, new bracket $[2.75,\\; 3.0]$",
        "$x_{r2} = 2.625$, new bracket $[2.5,\\; 2.625]$"
      ],
      "answerIndex": 1,
      "solution": "Endpoints: $f(2) = -9 < 0$ and $f(3) = +6 > 0$. Iteration 1: $x_{r1} = 2.5$, $f(2.5) = 15.625 - 10 - 9 = -3.375 < 0$, so replace $x_l \\to [2.5, 3.0]$. Iteration 2: $x_{r2} = (2.5 + 3.0)/2 = 2.75$, $f(2.75) = 20.797 - 11 - 9 = +0.797 > 0$, so replace $x_u \\to$ **$[2.5,\\; 2.75]$**. (Correct answer: Choice B.)",
      "calculatorTip": "Track signs only: `f(2) = -`, `f(3) = +`, `f(2.5) = -` (replace left), `f(2.75) = +` (replace right).",
      "trap": "Choice A: Replaces the wrong endpoint after iteration 1, moving to $[2, 2.5]$ where both ends are negative. Choice C: Keeps $[2.75, 3.0]$ where BOTH $f(2.75) = +0.797$ and $f(3) = +6$ are positive (no sign change!). Choice D: Computes the 3rd midpoint ($2.625$) instead of the 2nd midpoint ($2.75$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-52",
      "number": 52,
      "subtopic": "Root-Finding Methods",
      "category": "Computation",
      "twistType": "Regula Falsi Formula",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Apply one iteration of the **False Position (Regula Falsi)** method to $f(x) = x^3 - 10 = 0$ on the initial bracket $[2, 3]$ ($f(2) = -2, f(3) = 17$). Find $x_{r1}$.",
      "choices": [
        "$2.1333$",
        "$2.5000$",
        "$2.1053$",
        "$2.8947$"
      ],
      "answerIndex": 2,
      "solution": "Plug $x_l = 2, x_u = 3, f(x_l) = -2, f(x_u) = 17$ into the False Position formula: $$x_{r1} = x_u - \\frac{f(x_u)(x_l - x_u)}{f(x_l) - f(x_u)} = 3 - \\frac{17(2 - 3)}{-2 - 17} = 3 - \\frac{17}{19} = \\frac{40}{19} \\approx 2.1053$$ (Very close to true $\\sqrt[3]{10} = 2.1544$!) (Correct answer: Choice C.)",
      "calculatorTip": "Check intuitively: $|f(2)| = 2$ is much closer to $0$ than $|f(3)| = 17$, so $x_r$ MUST lie close to $2$ (`2.1053`).",
      "trap": "Choice A: Uses $f(3) - f(2) = 15$ (subtracting magnitudes $17 - 2$) instead of $17 - (-2) = 19$ in the denominator. Choice B: Uses the Bisection midpoint $(2 + 3)/2 = 2.5000$ instead of linear chord interpolation. Choice D: Computes $3 - 2/19 = 2.8947$, weighting the endpoints backwards (closer to $x_u = 3$ where $|f| = 17$ is huge!).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-53",
      "number": 53,
      "subtopic": "Root-Finding Methods",
      "category": "Computation",
      "twistType": "Newton Step & Approx Error",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Perform one **Newton-Raphson** iteration on $f(x) = x^3 - 2x - 5 = 0$ starting from $x_0 = 2.0$. Compute $x_1$ and the approximate percent relative error $\\varepsilon_a$.",
      "choices": [
        "$x_1 = 2.1000$, $\\varepsilon_a = 4.76\\%$",
        "$x_1 = 2.0833$, $\\varepsilon_a = 4.00\\%$",
        "$x_1 = 2.1000$, $\\varepsilon_a = 5.00\\%$",
        "$x_1 = 1.9000$, $\\varepsilon_a = 5.26\\%$"
      ],
      "answerIndex": 0,
      "solution": "Differentiate: $f'(x) = 3x^2 - 2$. At $x_0 = 2.0$, $f(2) = 8 - 4 - 5 = -1$ and $f'(2) = 12 - 2 = 10$. Thus $$x_1 = 2.0 - \\frac{-1}{10} = 2.1000$$ Approximate relative error divides by $x_{\\text{new}}$: $$\\varepsilon_a = \\left|\\frac{2.1000 - 2.0000}{2.1000}\\right| \\times 100\\% = 4.76\\%$$ (Correct answer: Choice A.)",
      "calculatorTip": "Watch double negatives (`2 - (-1)/10 = 2.1`) and divide $\\varepsilon_a$ by $x_{\\text{new}} = 2.1$, NOT $2.0$!",
      "trap": "Choice B: Differentiates $f(x)$ wrongly as $3x^2$ (dropping the $-2$), dividing by $12$ instead of $10$. Choice C: Divides $|2.1 - 2.0|$ by $x_{\\text{old}} = 2.0$ ($5.00\\%$) instead of $x_{\\text{new}} = 2.1$ ($4.76\\%$). Choice D: Uses a plus sign ($x_0 + f/f' = 2.0 - 0.1 = 1.9$) or drops the negative sign on $f(2) = -1$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-54",
      "number": 54,
      "subtopic": "Root-Finding Methods",
      "category": "Computation",
      "twistType": "Secant Iteration",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Apply one iteration of the **Secant Method** to $f(x) = x^2 - 5 = 0$ with initial guesses $x_0 = 2.0$ ($f(2.0) = -1.00$) and $x_1 = 2.5$ ($f(2.5) = +1.25$). Compute $x_2$.",
      "choices": [
        "$2.7778$",
        "$2.2500$",
        "$2.2222$",
        "$2.2000$"
      ],
      "answerIndex": 2,
      "solution": "Substitute $x_0 = 2.0, f_0 = -1.00$ and $x_1 = 2.5, f_1 = 1.25$: $$x_2 = x_1 - \\frac{f(x_1)(x_0 - x_1)}{f(x_0) - f(x_1)} = 2.5 - \\frac{1.25(2.0 - 2.5)}{-1.00 - 1.25} = 2.5 - \\frac{0.625}{2.25} = \\frac{20}{9} \\approx 2.2222$$ (Correct answer: Choice C.)",
      "calculatorTip": "Verify sign: $x_2$ must fall between $2.0$ and $2.5$ near $\\sqrt{5} \\approx 2.2361$. Press `2.5 - 1.25×(-0.5) ÷ (-2.25) = 2.2222`.",
      "trap": "Choice A: Uses a plus sign instead of minus in the Secant update ($2.5 + 0.2778 = 2.7778$). Choice B: Takes the Bisection midpoint $(2.0 + 2.5)/2 = 2.2500$ (which also matches Newton from $2.5$: $2.5 - 1.25/5 = 2.25$). Choice D: Miscomputes the denominator $f(x_1) - f(x_0)$ as $2.50$ instead of $2.25$ when stepping from $x_0 = 2.0$, giving $2.0 + 1.0(0.5)/2.50 = 2.2000$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-55",
      "number": 55,
      "subtopic": "Root-Finding Methods",
      "category": "Computation",
      "twistType": "Fixed-Point Step & Slope Check",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "To solve $x^2 - 4x + 2 = 0$, rearrange into fixed-point form $x_{k+1} = g(x_k) = \\frac{1}{4}(x_k^2 + 2)$ starting at $x_0 = 1.0$. Compute $x_2$ and evaluate $|g'(x_0)|$ to verify convergence.",
      "choices": [
        "$x_2 = 0.6406$, $|g'(1.0)| = 2.00 > 1$ (divergent)",
        "$x_2 = 0.7500$, $|g'(1.0)| = 0.50 < 1$ (convergent)",
        "$x_2 = 0.5625$, $|g'(1.0)| = 0.50 < 1$ (convergent)",
        "$x_2 = 0.6406$, $|g'(1.0)| = 0.50 < 1$ (convergent)"
      ],
      "answerIndex": 3,
      "solution": "Iteration 1: $x_1 = (1.0^2 + 2)/4 = 0.75$. Iteration 2: $x_2 = (0.75^2 + 2)/4 = 2.5625/4 = 0.640625 \\approx 0.6406$. Slope $g'(x) = x/2$, so $|g'(1.0)| = 0.50 < 1$ (converges smoothly toward $2 - \\sqrt{2} = 0.5858$). (Correct answer: Choice D.)",
      "calculatorTip": "Store `1` in `Ans`, type `(Ans^2 + 2) ÷ 4`, press `=` twice: `0.75` $\\to$ `0.640625`.",
      "trap": "Choice A: Differentiates $x^2 + 2$ as $2x = 2$ without keeping the $1/4$ factor in $g'(x) = x/2$. Choice B: Stops after only ONE iteration ($x_1 = 0.7500$) instead of computing $x_2$. Choice C: Computes $x_1^2 = 0.5625$ and forgets to add $2$ and divide by $4$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Root-Finding Methods"
      ]
    },
    {
      "id": "omath-56",
      "number": 56,
      "subtopic": "Error Analysis",
      "category": "Computation",
      "twistType": "Scarborough Stopping Check",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "An iterative solver targets $n = 4$ guaranteed significant figures under the Scarborough criterion ($\\varepsilon_s = 0.5 \\times 10^{2-n}\\%$). If back-to-back estimates are $x_{\\text{old}} = 2.5000$ and $x_{\\text{new}} = 2.4998$, find $\\varepsilon_s$, $\\varepsilon_a$, and whether to stop.",
      "choices": [
        "$\\varepsilon_s = 0.05\\%$, $\\varepsilon_a = 0.0080\\%$ (stop now)",
        "$\\varepsilon_s = 0.005\\%$, $\\varepsilon_a = 0.0080\\%$ (keep iterating)",
        "$\\varepsilon_s = 0.005\\%$, $\\varepsilon_a = 0.00008\\%$ (stop now)",
        "$\\varepsilon_s = 0.0005\\%$, $\\varepsilon_a = 0.0080\\%$ (keep iterating)"
      ],
      "answerIndex": 1,
      "solution": "For $n = 4$: $\\varepsilon_s = 0.5 \\times 10^{2 - 4}\\% = 0.5 \\times 10^{-2}\\% = 0.005\\%$. Approximate percent relative error is $$\\varepsilon_a = \\left|\\frac{2.4998 - 2.5000}{2.4998}\\right| \\times 100\\% = 0.0080\\%$$ Since $0.0080\\% > 0.005\\%$, you must **keep iterating**. (Correct answer: Choice B.)",
      "calculatorTip": "Always keep BOTH $\\varepsilon_a$ and $\\varepsilon_s$ in percent (`%`): `0.0002 ÷ 2.4998 × 100 = 0.0080% > 0.005%`.",
      "trap": "Choice A: Uses the $n = 3$ threshold ($0.05\\%$) instead of $n = 4$ ($0.5 \\times 10^{-2}\\% = 0.005\\%$). Choice C: Forgets to multiply $|x_{\\text{new}} - x_{\\text{old}}|/x_{\\text{new}}$ by $100\\%$, comparing raw fraction $0.00008$ against $0.005\\%$! Choice D: Uses $0.5 \\times 10^{-3}\\%$ (which is the $n = 5$ cutoff) instead of $0.5 \\times 10^{2-4}\\%$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Error Analysis"
      ]
    },
    {
      "id": "omath-57",
      "number": 57,
      "subtopic": "Linear Systems",
      "category": "Computation",
      "twistType": "Gauss-Seidel Immediate Update",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Solve the strictly diagonally dominant system $4x_1 + x_2 = 11$ and $2x_1 + 5x_2 = 17$ using **one iteration of Gauss-Seidel** starting from $(x_1^{(0)}, x_2^{(0)}) = (0, 0)$.",
      "choices": [
        "$x_1^{(1)} = 2.00$, $x_2^{(1)} = 3.00$",
        "$x_1^{(1)} = 2.75$, $x_2^{(1)} = 3.40$",
        "$x_1^{(1)} = 2.75$, $x_2^{(1)} = 4.50$",
        "$x_1^{(1)} = 2.75$, $x_2^{(1)} = 2.30$"
      ],
      "answerIndex": 3,
      "solution": "Row 1 isolates $x_1$: $x_1^{(1)} = (11 - 0)/4 = 2.75$. Gauss-Seidel substitutes $x_1^{(1)} = 2.75$ **immediately** into Row 2: $$x_2^{(1)} = \\frac{17 - 2(2.75)}{5} = \\frac{11.5}{5} = 2.30$$ (Correct answer: Choice D.)",
      "calculatorTip": "Gauss-Seidel = immediate update: compute `11/4 = 2.75`, then immediately press `(17 - 2×Ans) ÷ 5 = 2.30`.",
      "trap": "Choice A: Gives the exact analytical solution of the system instead of the 1st Gauss-Seidel iterate. Choice B: Plugs old $x_1^{(0)} = 0$ into Row 2 ($17/5 = 3.40$), which is the **Jacobi** method rather than Gauss-Seidel. Choice C: Adds $2(2.75)$ to $17$ instead of subtracting when moving $2x_1$ to the right side of Row 2.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-58",
      "number": 58,
      "subtopic": "Linear Systems",
      "category": "Computation",
      "twistType": "Jacobi Simultaneous Update",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Perform **one iteration of the Jacobi method** on $5x_1 - 2x_2 = 12$ and $-x_1 + 4x_2 = 9$ starting from $(x_1^{(0)}, x_2^{(0)}) = (1, 1)$.",
      "choices": [
        "$x_1^{(1)} = 2.00$, $x_2^{(1)} = 2.00$",
        "$x_1^{(1)} = 2.80$, $x_2^{(1)} = 2.95$",
        "$x_1^{(1)} = 2.40$, $x_2^{(1)} = 2.25$",
        "$x_1^{(1)} = 2.80$, $x_2^{(1)} = 2.50$"
      ],
      "answerIndex": 3,
      "solution": "**Jacobi** uses ONLY previous-round values $(1, 1)$ for every unknown in the sweep: $$x_1^{(1)} = \\frac{12 + 2(1)}{5} = 2.80, \\qquad x_2^{(1)} = \\frac{9 + 1}{4} = 2.50$$ (Correct answer: Choice D.)",
      "calculatorTip": "Watch the method name! Jacobi freezes `(1, 1)` for both rows; Gauss-Seidel updates mid-pass (`2.95`).",
      "trap": "Choice A: Keeps the minus signs when moving $-2x_2$ and $-x_1$ across the equals sign instead of flipping them to $+$. Choice B: Substitutes fresh $x_1^{(1)} = 2.80$ into Row 2 ($(9 + 2.80)/4 = 2.95$), which is **Gauss-Seidel**, not Jacobi! Choice C: Starts from $(0, 0)$ instead of the stated initial guess $(1, 1)$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-59",
      "number": 59,
      "subtopic": "Linear Systems",
      "category": "Computation",
      "twistType": "SOR Over-Relaxation Blend",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "During Successive Over-Relaxation (SOR) with relaxation weight $\\lambda = 1.4$, the previous value is $x_2^{\\text{old}} = 2.00$ and the fresh Gauss-Seidel update is $x_2^{\\text{GS}} = 2.80$. Compute $x_2^{\\text{new}}$.",
      "choices": [
        "$3.12$",
        "$4.72$",
        "$2.48$",
        "$3.92$"
      ],
      "answerIndex": 0,
      "solution": "Apply the SOR blending formula: $$x_2^{\\text{new}} = \\lambda x_2^{\\text{GS}} + (1 - \\lambda)x_2^{\\text{old}} = 1.4(2.80) + (1 - 1.4)(2.00) = 3.92 - 0.80 = 3.12$$ Because $\\lambda = 1.4 > 1$ (over-relaxation), it extrapolates $40\\%$ beyond the Gauss-Seidel step ($2.00 + 1.4(0.80) = 3.12$). (Correct answer: Choice A.)",
      "calculatorTip": "Fast mental check: $x_{\\text{old}} + \\lambda(x_{\\text{GS}} - x_{\\text{old}}) = 2.0 + 1.4(0.8) = 3.12$.",
      "trap": "Choice B: Flips the sign of $(1 - \\lambda) = -0.4$ to $+0.4$, adding $+0.4(2.00)$ to $1.4(2.80) = 3.92$ to get $4.72$. Choice C: Uses under-relaxation weight $\\lambda = 0.6$ ($0.6(2.80) + 0.4(2.00) = 2.48$) instead of over-relaxation $\\lambda = 1.4$. Choice D: Computes $\\lambda x_2^{\\text{GS}} = 1.4(2.80) = 3.92$ and drops the $(1 - \\lambda)x_2^{\\text{old}} = -0.80$ term.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-60",
      "number": 60,
      "subtopic": "Linear Systems",
      "category": "Computation",
      "twistType": "LU Forward & Back Solve",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "A coefficient matrix $A$ is factored into $L = \\begin{bmatrix}1 & 0 \\\\ 3 & 1\\end{bmatrix}$ and $U = \\begin{bmatrix}2 & -1 \\\\ 0 & 4\\end{bmatrix}$. Solve $A\\mathbf{x} = \\mathbf{b}$ for $\\mathbf{b} = \\begin{bmatrix}4 \\\\ 20\\end{bmatrix}$ via $L\\mathbf{y} = \\mathbf{b}$ and $U\\mathbf{x} = \\mathbf{y}$.",
      "choices": [
        "$x_1 = 4.5$, $x_2 = 5.0$",
        "$x_1 = 3.0$, $x_2 = 2.0$",
        "$x_1 = 1.0$, $x_2 = 2.0$",
        "$x_1 = 3.0$, $x_2 = 8.0$"
      ],
      "answerIndex": 1,
      "solution": "Step 1 (forward solve $L\\mathbf{y} = \\mathbf{b}$): $y_1 = 4$, and $3(4) + y_2 = 20 \\implies y_2 = 8$. Step 2 (back solve $U\\mathbf{x} = \\mathbf{y}$): $4x_2 = 8 \\implies x_2 = 2.0$, and $2x_1 - 2 = 4 \\implies x_1 = 3.0$. (Correct answer: Choice B.)",
      "calculatorTip": "Quick check: $LU = \\begin{bmatrix}2 & -1 \\\\ 6 & 1\\end{bmatrix}$; verify $2(3)-2 = 4$ and $6(3)+2 = 20$!",
      "trap": "Choice A: Skips forward substitution $L\\mathbf{y} = \\mathbf{b}$ and solves $U\\mathbf{x} = \\mathbf{b}$ directly ($4x_2 = 20$). Choice C: Forgets the minus sign in $2x_1 - x_2 = 4$, solving $2x_1 + 2 = 4 \\implies x_1 = 1.0$. Choice D: Stops after forward substitution for $y_2 = 8$ without dividing by $u_{22} = 4$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Linear Systems"
      ]
    },
    {
      "id": "omath-61",
      "number": 61,
      "subtopic": "Interpolation",
      "category": "Computation",
      "twistType": "Quadratic Lagrange Weights",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Given exact table values $(0, 1)$, $(1, 3)$, and $(3, 13)$, use a **quadratic Lagrange interpolating polynomial** $P_2(x)$ to estimate $f(2)$.",
      "choices": [
        "$5.67$",
        "$7.0$",
        "$7.67$",
        "$8.0$"
      ],
      "answerIndex": 1,
      "solution": "Compute the three Lagrange basis weights at $x = 2$: $$L_0(2) = \\frac{(2-1)(2-3)}{(0-1)(0-3)} = -\\frac{1}{3}, \\quad L_1(2) = \\frac{(2-0)(2-3)}{(1-0)(1-3)} = 1, \\quad L_2(2) = \\frac{(2-0)(2-1)}{(3-0)(3-1)} = \\frac{1}{3}$$ Check sum: $-1/3 + 1 + 1/3 = 1$. Combine: $P_2(2) = (-1/3)(1) + 1(3) + (1/3)(13) = 3 + 12/3 = 7.0$. (Correct answer: Choice B.)",
      "calculatorTip": "Instant sanity check: Lagrange weights MUST sum to `1` (`-1/3 + 1 + 1/3 = 1`).",
      "trap": "Choice A: Averages all three $y$-values $(1 + 3 + 13)/3 = 5.67$ equally instead of applying Lagrange weights. Choice C: Flips the sign of $L_0(2)$ to $+1/3$ instead of $-1/3$, violating the check $\\sum L_i(2) = 1$. Choice D: Uses straight linear interpolation between $(1, 3)$ and $(3, 13)$ ($3 + \\frac{1}{2}(10) = 8.0$), ignoring curvature from $(0, 1)$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Interpolation"
      ]
    },
    {
      "id": "omath-62",
      "number": 62,
      "subtopic": "Interpolation",
      "category": "Computation",
      "twistType": "Divided-Difference Span Trap",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Construct Newton's quadratic divided-difference polynomial through $(0, 2)$, $(2, 8)$, and $(5, 32)$. Find the second divided difference $b_2 = f[x_0, x_1, x_2]$ and evaluate $P_2(3)$.",
      "choices": [
        "$b_2 = 1.67$, $P_2(3) = 16.0$",
        "$b_2 = 2.50$, $P_2(3) = 18.5$",
        "$b_2 = 1.00$, $P_2(3) = 14.0$",
        "$b_2 = 1.00$, $P_2(3) = 11.0$"
      ],
      "answerIndex": 2,
      "solution": "First divided differences: $b_1 = f[0, 2] = (8 - 2)/(2 - 0) = 3$ and $f[2, 5] = (32 - 8)/(5 - 2) = 8$. Second divided difference divides by the **outermost** span $x_2 - x_0 = 5 - 0$: $$b_2 = \\frac{8 - 3}{5 - 0} = 1.00$$ Evaluate at $x = 3$: $P_2(3) = 2 + 3(3 - 0) + 1.00(3 - 0)(3 - 2) = 2 + 9 + 3 = 14.0$. (Correct answer: Choice C.)",
      "calculatorTip": "Always divide 2nd divided differences by $(x_2 - x_0)$, NEVER by adjacent $(x_2 - x_1)$!",
      "trap": "Choice A: Divides $(8 - 3)$ by adjacent span $(5 - 2) = 3$ instead of outer span $(x_2 - x_0) = 5 - 0 = 5$! Choice B: Divides $(8 - 3)$ by $(2 - 0) = 2$ instead of the full outer span $(5 - 0) = 5$. Choice D: Drops the quadratic term $b_2(3 - 0)(3 - 2) = 3$, evaluating only the linear part $2 + 3(3) = 11$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Interpolation"
      ]
    },
    {
      "id": "omath-63",
      "number": 63,
      "subtopic": "Numerical Differentiation",
      "category": "Computation",
      "twistType": "Central 1st & 2nd Denominators",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "A smooth sensor table records $f(1.8) = 3.24$, $f(2.0) = 4.00$, and $f(2.2) = 4.84$ with equal spacing $h = 0.2$. Compute the $O(h^2)$ **central difference** estimates of $f'(2.0)$ and $f''(2.0)$.",
      "choices": [
        "$f'(2.0) = 4.00$, $f''(2.0) = 2.00$",
        "$f'(2.0) = 8.00$, $f''(2.0) = 2.00$",
        "$f'(2.0) = 4.20$, $f''(2.0) = 2.00$",
        "$f'(2.0) = 4.00$, $f''(2.0) = 0.40$"
      ],
      "answerIndex": 0,
      "solution": "Central 1st derivative spans $2h = 0.4$: $$f'(2.0) \\approx \\frac{4.84 - 3.24}{2(0.2)} = \\frac{1.60}{0.4} = 4.00$$ Central 2nd derivative divides by $h^2 = 0.04$: $$f''(2.0) \\approx \\frac{4.84 - 2(4.00) + 3.24}{(0.2)^2} = \\frac{0.08}{0.04} = 2.00$$ (Correct answer: Choice A.)",
      "calculatorTip": "Watch denominators: Central $f'$ uses **$2h$**; Central $f''$ uses **$h^2$**!",
      "trap": "Choice B: Divides $f(2.2) - f(1.8) = 1.60$ by $h = 0.2$ instead of $2h = 0.4$, doubling the first derivative. Choice C: Uses the Forward $O(h)$ difference $(4.84 - 4.00)/0.2 = 4.20$ instead of the Central $O(h^2)$ difference. Choice D: Divides the second difference ($0.08$) by $h = 0.2$ instead of $h^2 = 0.04$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Differentiation"
      ]
    },
    {
      "id": "omath-64",
      "number": 64,
      "subtopic": "Numerical Integration",
      "category": "Computation",
      "twistType": "Trapezoidal Interior Weights",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Estimate $\\int_0^4 (x^2 + 2)\\,dx$ using the **Composite Trapezoidal Rule** with $n = 4$ equal panels ($h = 1$), and find the true error $E_t = I_{\\text{exact}} - I_{\\text{trap}}$.",
      "choices": [
        "$I_{\\text{trap}} = 30.00$, $E_t = -0.67$",
        "$I_{\\text{trap}} = 29.33$, $E_t = 0.00$",
        "$I_{\\text{trap}} = 40.00$, $E_t = -10.67$",
        "$I_{\\text{trap}} = 30.00$, $E_t = +0.67$"
      ],
      "answerIndex": 0,
      "solution": "At $x = 0, 1, 2, 3, 4$, heights are $2, 3, 6, 11, 18$. Composite Trapezoidal ($h = 1$): $$I_{\\text{trap}} = \\frac{1}{2}[2 + 2(3 + 6 + 11) + 18] = \\frac{60}{2} = 30.00$$ Exact integral $= [\\frac{1}{3}x^3 + 2x]_0^4 = \\frac{88}{3} \\approx 29.33$, so $E_t = 29.33 - 30.00 = -0.67$. (Correct answer: Choice A.)",
      "calculatorTip": "Only interior heights get weight `2`: `0.5 × (2 + 2×20 + 18) = 30`.",
      "trap": "Choice B: Applies Simpson's 1/3 Rule (which is exact for quadratics) instead of the requested Trapezoidal Rule. Choice C: Multiplies endpoints $f_0 = 2$ and $f_4 = 18$ by $2$ as well, instead of weighting only interior points by $2$. Choice D: Reverses true error as $I_{\\text{trap}} - I_{\\text{exact}}$ instead of $I_{\\text{exact}} - I_{\\text{trap}}$ (overestimates give negative $E_t$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-65",
      "number": 65,
      "subtopic": "Numerical Integration",
      "category": "Computation",
      "twistType": "Midpoint vs Trapezoidal Calculation",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Approximate $\\int_0^4 x^2\\,dx$ (exact $= 64/3 \\approx 21.33$) with $n = 2$ equal panels ($h = 2$) using BOTH the **Composite Midpoint Rule ($M_2$)** and **Composite Trapezoidal Rule ($T_2$)**. What are $M_2$, $T_2$, and the error ratio $E_M / E_T$?",
      "choices": [
        "$M_2 = 20.0$, $T_2 = 32.0$, $E_M / E_T = -1/8$",
        "$M_2 = 20.0$, $T_2 = 24.0$, $E_M / E_T = -1/2$",
        "$M_2 = 10.0$, $T_2 = 24.0$, $E_M / E_T = -4.25$",
        "$M_2 = 24.0$, $T_2 = 20.0$, $E_M / E_T = -2$"
      ],
      "answerIndex": 1,
      "solution": "Panels are $[0, 2]$ and $[2, 4]$ ($h = 2$). Midpoints $x = 1, 3$ give $M_2 = 2(1^2 + 3^2) = 20.0$ ($E_M = 64/3 - 20 = +4/3$). Endpoints $0, 2, 4$ give $T_2 = \\frac{2}{2}[0 + 2(4) + 16] = 24.0$ ($E_T = 64/3 - 24 = -8/3$). Ratio: $E_M / E_T = (4/3)/(-8/3) = -1/2$. (Correct answer: Choice B.)",
      "calculatorTip": "Check Simpson fusion: $\\frac{2}{3}(20) + \\frac{1}{3}(24) = \\frac{40 + 24}{3} = \\frac{64}{3}$ (exact!).",
      "trap": "Choice A: Computes single-panel $T_1 = \\frac{4}{2}(0 + 16) = 32$ instead of two-panel $T_2 = 24$. Choice C: Forgets to multiply the sum of midpoint heights ($1 + 9 = 10$) by panel width $h = 2$. Choice D: Swaps the two rules—on concave-up $x^2$, Trapezoidal overestimates ($24$) while Midpoint underestimates ($20$).",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-66",
      "number": 66,
      "subtopic": "Numerical Integration",
      "category": "Computation",
      "twistType": "Simpson 1-4-2-4-1 Pattern",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Approximate $\\int_0^4 \\frac{dx}{1 + x}$ using **Composite Simpson's 1/3 Rule** with $n = 4$ equal panels ($h = 1$).",
      "choices": [
        "$1.6833$",
        "$2.4333$",
        "$1.6222$",
        "$1.3444$"
      ],
      "answerIndex": 2,
      "solution": "Heights at $x = 0, 1, 2, 3, 4$ are $1, \\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}, \\frac{1}{5}$. Apply `1 - 4 - 2 - 4 - 1` with $h/3 = 1/3$: $$I \\approx \\frac{1}{3}\\left[1 + 4\\left(\\frac{1}{2} + \\frac{1}{4}\\right) + 2\\left(\\frac{1}{3}\\right) + \\frac{1}{5}\\right] = \\frac{1}{3}\\left(4 + \\frac{2}{3} + \\frac{1}{5}\\right) = \\frac{73}{45} \\approx 1.6222$$ (Exact $\\ln 5 = 1.6094$.) (Correct answer: Choice C.)",
      "calculatorTip": "Type `(1 + 4×0.75 + 2/3 + 0.2) ÷ 3 = 1.6222`.",
      "trap": "Choice A: Uses the Composite Trapezoidal Rule ($1 - 2 - 2 - 2 - 1$ times $h/2$) instead of Simpson's 1/3. Choice B: Multiplies the `1 - 4 - 2 - 4 - 1` sum by $h/2$ instead of $h/3$. Choice D: Swaps the interior odd/even multipliers to `1 - 2 - 4 - 2 - 1` instead of `1 - 4 - 2 - 4 - 1`.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-67",
      "number": 67,
      "subtopic": "Numerical Integration",
      "category": "Computation",
      "twistType": "Simpson 3/8 Exact Cubic",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Apply **Simpson's 3/8 Rule** with $n = 3$ panels ($h = 1$) to evaluate $\\int_0^3 (2x^3 - x + 1)\\,dx$.",
      "choices": [
        "$26.25$",
        "$39.00$",
        "$43.50$",
        "$34.67$"
      ],
      "answerIndex": 1,
      "solution": "Evaluate $f(x) = 2x^3 - x + 1$ at $x = 0, 1, 2, 3$: $f = [1, 2, 15, 52]$. Apply Simpson's 3/8 (`1 - 3 - 3 - 1` times $3h/8$): $$I = \\frac{3(1)}{8}[1 + 3(2) + 3(15) + 52] = \\frac{3}{8}(104) = 39.00$$ Because Simpson's 3/8 is exact up to degree $3$, this matches the exact integral identically. (Correct answer: Choice B.)",
      "calculatorTip": "Remember front factor **$3h/8$** and weights `1 - 3 - 3 - 1`: `3/8 × (1 + 6 + 45 + 52) = 39`.",
      "trap": "Choice A: Uses uniform weights `1 - 1 - 1 - 1` inside $\\frac{3h}{8}[1 + 2 + 15 + 52] = \\frac{3}{8}(70) = 26.25$, omitting the interior `3` multipliers completely. Choice C: Applies Composite Trapezoidal ($\\frac{1}{2}[1 + 2(2 + 15) + 52] = 43.50$) instead of Simpson's 3/8. Choice D: Multiplies the `1 - 3 - 3 - 1` sum ($104$) by $h/3$ instead of $3h/8$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-68",
      "number": 68,
      "subtopic": "Numerical Integration",
      "category": "Computation",
      "twistType": "Romberg Extrapolation Step",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "For a smooth definite integral, the Composite Trapezoidal Rule gives $T(h) = 10.40$ and halving the step size gives $T(h/2) = 9.50$. Compute the improved $O(h^4)$ **Romberg extrapolation** estimate.",
      "choices": [
        "$10.70$",
        "$9.44$",
        "$9.20$",
        "$9.95$"
      ],
      "answerIndex": 2,
      "solution": "First-level Romberg extrapolation cancels the $O(h^2)$ Trapezoidal error: $$I = \\frac{4\\,T(h/2) - T(h)}{3} = \\frac{4(9.50) - 10.40}{3} = \\frac{27.60}{3} = 9.20$$ Notice that moving from $10.40 \\to 9.50$ stepped down by $0.90$, so extrapolating one-third further ($9.50 - 0.30 = 9.20$) reaches $O(h^4)$ accuracy. (Correct answer: Choice C.)",
      "calculatorTip": "Quick check: $T_{\\text{fine}} + \\frac{1}{3}(T_{\\text{fine}} - T_{\\text{coarse}}) = 9.50 + \\frac{1}{3}(-0.90) = 9.20$.",
      "trap": "Choice A: Swaps coarse and fine estimates in $\\frac{4}{3}T(h) - \\frac{1}{3}T(h/2) = 10.70$. Choice B: Uses the next-level $O(h^4) \\to O(h^6)$ weights $(16\\,T(h/2) - T(h))/15 = 9.44$ instead of $(4\\,T(h/2) - T(h))/3$. Choice D: Takes the plain average $(10.40 + 9.50)/2 = 9.95$, moving **backward** toward the coarser estimate instead of extrapolating forward.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical Integration"
      ]
    },
    {
      "id": "omath-69",
      "number": 69,
      "subtopic": "Numerical ODE Solvers",
      "category": "Computation",
      "twistType": "Two-Step Euler March",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Given the initial value problem $\\frac{dy}{dx} = x + y$ with $y(0) = 1$, use **Euler's Method** with step size $h = 0.2$ (two steps) to approximate $y(0.4)$.",
      "choices": [
        "$1.58$",
        "$1.48$",
        "$1.44$",
        "$1.40$"
      ],
      "answerIndex": 1,
      "solution": "Step 1 ($x_0 = 0, y_0 = 1$): slope $f(0, 1) = 1.0$, so $y_1 = 1.0 + 0.2(1.0) = 1.20$ at $x_1 = 0.2$. Step 2 ($x_1 = 0.2, y_1 = 1.20$): slope $f(0.2, 1.20) = 1.40$, so $$y_2 = 1.20 + 0.2(1.40) = 1.20 + 0.28 = 1.48$$ (Correct answer: Choice B.)",
      "calculatorTip": "Always update BOTH $x_i$ and $y_i$ at every step: `(0, 1) -> (0.2, 1.20) -> (0.4, 1.48)`.",
      "trap": "Choice A: Computes the exact analytical value $2e^{0.4} - 1.4 = 1.5836$ rather than the requested Euler approximation. Choice C: Forgets to advance $x$ from $0$ to $0.2$ on Step 2, using slope $0 + 1.20$ instead of $0.2 + 1.20$. Choice D: Takes only one coarse step of $h = 0.4$ ($1 + 0.4(1) = 1.40$) instead of two steps of $h = 0.2$.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical ODE Solvers"
      ]
    },
    {
      "id": "omath-70",
      "number": 70,
      "subtopic": "Numerical ODE Solvers",
      "category": "Computation",
      "twistType": "RK4 Weighted Slopes",
      "sourceTag": "PRC 2024-40 Numerical",
      "prompt": "Solve $\\frac{dy}{dx} = 2x + y$ with $y(0) = 1$ using **one step of Classical RK4** ($h = 0.2$) to approximate $y(0.2)$.",
      "choices": [
        "$1.2000$",
        "$1.3128$",
        "$1.2600$",
        "$1.2642$"
      ],
      "answerIndex": 3,
      "solution": "Compute all four RK4 slopes strictly in order with $h = 0.2$ ($h/2 = 0.1$): $$\\begin{aligned} k_1 &= 2(0) + 1 = 1.000 \\\\ k_2 &= 2(0.1) + (1 + 0.1(1.0)) = 1.300 \\\\ k_3 &= 2(0.1) + (1 + 0.1(1.3)) = 1.330 \\\\ k_4 &= 2(0.2) + (1 + 0.2(1.33)) = 1.666 \\end{aligned}$$ Weighted update: $$y(0.2) = 1 + \\frac{0.2}{6}[1.000 + 2(1.300) + 2(1.330) + 1.666] = 1 + \\frac{0.2}{6}(7.926) = 1.2642$$ (Matches exact $3e^{0.2} - 2.4 = 1.264208$ to 4 decimal places!) (Correct answer: Choice D.)",
      "calculatorTip": "Watch half-steps: $k_2, k_3$ use $h/2 = 0.1$; $k_4$ uses full $h = 0.2$; divide weighted sum by `6`.",
      "trap": "Choice A: Applies plain 1st-order Euler ($1 + 0.2(1.0) = 1.2000$), ignoring midpoint and endpoint slopes. Choice B: Evaluates $k_2$ and $k_3$ at full step $h = 0.2$ instead of the midpoint half-step $h/2 = 0.1$. Choice C: Applies Heun's RK2 method ($1 + 0.1(1.0 + 1.6) = 1.2600$) instead of 4th-order RK4.",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Numerical ODE Solvers"
      ]
    }
  ]
});
