window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "drill_01_eda1",
  "title": "Drill 1: EDA 1 — Probability, Descriptive Stats & Discrete Distributions",
  "shortTitle": "Drill 1: EDA 1",
  "subject": "Mathematics (EDA 1)",
  "weekTag": "Math — EDA 1",
  "recommendedMinutes": 35,
  "description": "20 Python-verified REE board-exam items mixing Excel Probability Notes/Handouts with missing EDA 1 Syllabus Bridge topics (descriptive statistics, random variables, Poisson, Hypergeometric, Geometric).",
  "questions": [
    {
      "id": "eda1-01",
      "number": 1,
      "subtopic": "Probability Rules",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Two events $A$ and $B$ both have nonzero probabilities ($P(A) > 0$ and $P(B) > 0$). If $A$ and $B$ are **mutually exclusive**, which statement MUST be true?",
      "choices": [
        "$A$ and $B$ are also independent events.",
        "$A$ and $B$ are dependent events, because $P(A \\cap B) = 0 \\ne P(A)P(B)$.",
        "$P(A \\mid B) = P(A)$ whenever $P(B) > 0$.",
        "$P(A \\cup B) = P(A) \\cdot P(B)$."
      ],
      "answerIndex": 1,
      "solution": "Mutually exclusive means $A$ and $B$ cannot occur together, so $P(A \\cap B) = 0$. For independence, we would need $P(A \\cap B) = P(A)P(B)$. Since both $P(A) > 0$ and $P(B) > 0$, their product $P(A)P(B) > 0 \\ne 0$. Knowing $B$ happened guarantees $A$ did NOT happen ($P(A \\mid B) = 0$), so they are strongly **dependent**.",
      "calculatorTip": "Conceptual check—no calculator needed. Remember: disjoint (nonzero) events are NEVER independent.",
      "trap": "Students routinely confuse 'mutually exclusive' (cannot happen together) with 'independent' (one does not affect the other's chance).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability",
        "Probability Rules"
      ]
    },
    {
      "id": "eda1-02",
      "number": 2,
      "subtopic": "Counting & Permutations",
      "category": "Computation",
      "twistType": "Condition Twist",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Seven REE reviewees are seated around a circular table. If two close friends, Alex and Ben, insist on sitting directly next to each other, how many distinct circular seating arrangements are possible?",
      "choices": [
        "$120$",
        "$240$",
        "$720$",
        "$1{,}440$"
      ],
      "answerIndex": 1,
      "solution": "Treat Alex and Ben as one tied block. Now there are $6$ units to arrange around a circle, giving $(6 - 1)! = 5! = 120$ circular arrangements. Inside their block, Alex and Ben can swap left/right in $2! = 2$ ways. Total arrangements $= 120 \\times 2 = 240$.",
      "calculatorTip": "Press `5` `x!` `×` `2` `=` $\\to 240$.",
      "trap": "Choice A ($120$) forgets the $2!$ swap inside the pair; Choice C ($720$) ignores the seating restriction; Choice D ($1{,}440$) uses linear permutation $6! \\times 2$ instead of circular $(6-1)! \\times 2$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability",
        "Counting & Permutations"
      ]
    },
    {
      "id": "eda1-03",
      "number": 3,
      "subtopic": "Counting & Permutations",
      "category": "Computation",
      "twistType": "Fixed-Position Restriction",
      "sourceTag": "In Notes/Handouts",
      "prompt": "How many distinguishable $9$-letter arrangements of the word `CAPACITOR` begin with the letter `R`?",
      "choices": [
        "$10{,}080$",
        "$20{,}160$",
        "$40{,}320$",
        "$90{,}720$"
      ],
      "answerIndex": 0,
      "solution": "Fix `R` in the first slot ($1$ way). The remaining $8$ letters are `C, A, P, A, C, I, T, O`, where `C` repeats $2$ times and `A` repeats $2$ times. Using permutations with identical elements: $$P = \\frac{8!}{2!\\,2!} = \\frac{40{,}320}{4} = 10{,}080$$",
      "calculatorTip": "Type `8! ÷ (2! × 2!) = 10080`.",
      "trap": "Choice D ($90{,}720$) forgets to fix `R` in position 1; Choice C ($40{,}320$) forgets the repeated `C` and `A`; Choice B ($20{,}160$) divides by only one `2!`.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability",
        "Counting & Permutations"
      ]
    },
    {
      "id": "eda1-04",
      "number": 4,
      "subtopic": "Independent Events",
      "category": "EE Application",
      "twistType": "At-Least-One Complement Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A substation installs $3$ independent backup protection relays in parallel. During a fault surge, each relay individually has a $0.15$ probability of failing to trip. What is the probability that **at least one** relay trips successfully?",
      "choices": [
        "$38.59\\%$",
        "$55.00\\%$",
        "$61.41\\%$",
        "$99.66\\%$"
      ],
      "answerIndex": 3,
      "solution": "The complement of 'at least one trips' is 'ALL three fail to trip.' Since the relays act independently: $$P(\\text{all 3 fail}) = (0.15)^3 = 0.003375$$ $$P(\\text{at least 1 trips}) = 1 - 0.003375 = 0.996625 \\approx 99.66\\%$$",
      "calculatorTip": "Type `1 - 0.15^3 = 0.996625`.",
      "trap": "Choice C ($61.41\\% = 0.85^3$) finds the chance that ALL three trip; Choice A ($38.59\\% = 1 - 0.85^3$) accidentally plugs in the success rate instead of failure rate; Choice B ($55\\% = 1 - 3(0.15)$) multiplies instead of raising to a power.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability",
        "Independent Events"
      ]
    },
    {
      "id": "eda1-05",
      "number": 5,
      "subtopic": "Conditional Probability",
      "category": "Computation",
      "twistType": "Reverse-Solve Twist",
      "sourceTag": "In Notes/Handouts",
      "prompt": "For two events $A$ and $B$, you are given $P(A) = 0.50$, $P(A \\cup B) = 0.74$, and $P(B \\mid A) = 0.32$. What is the exact value of $P(B)$?",
      "choices": [
        "$0.08$",
        "$0.24$",
        "$0.40$",
        "$0.64$"
      ],
      "answerIndex": 2,
      "solution": "First find the intersection from the conditional probability definition: $$P(A \\cap B) = P(B \\mid A)\\,P(A) = (0.32)(0.50) = 0.16$$ Now rearrange the general addition rule $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$: $$P(B) = 0.74 - 0.50 + 0.16 = 0.40$$",
      "calculatorTip": "Two quick steps: `0.32 × 0.50 = 0.16`, then `0.74 - 0.50 + 0.16 = 0.40`.",
      "trap": "Choice B ($0.24$) forgets to add back $P(A \\cap B)$; Choice A ($0.08$) subtracts $0.16$ with the wrong sign; Choice D ($0.64$) divides $0.32 / 0.50$ instead of multiplying.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability",
        "Conditional Probability"
      ]
    },
    {
      "id": "eda1-06",
      "number": 6,
      "subtopic": "Bayes' Theorem",
      "category": "EE Application",
      "twistType": "Inverse Probability Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A power utility buys distribution transformers from two suppliers: Supplier X supplies $65\\%$ of units (with a $2\\%$ defect rate) and Supplier Y supplies $35\\%$ (with a $5\\%$ defect rate). If a randomly inspected transformer is found defective, what is the probability it came from **Supplier Y**?",
      "choices": [
        "$1.75\\%$",
        "$42.62\\%$",
        "$57.38\\%$",
        "$71.43\\%$"
      ],
      "answerIndex": 2,
      "solution": "By the Law of Total Probability, the overall defect probability is: $$P(D) = (0.65)(0.02) + (0.35)(0.05) = 0.013 + 0.0175 = 0.0305$$ By Bayes' Theorem: $$P(Y \\mid D) = \\frac{0.0175}{0.0305} = \\frac{35}{61} \\approx 0.5738 = 57.38\\%$$",
      "calculatorTip": "Type `(0.35×0.05) ÷ (0.65×0.02 + 0.35×0.05) = 0.57377`.",
      "trap": "Choice B ($42.62\\%$) solves for Supplier X instead of Y; Choice D ($71.43\\% = 5/(2+5)$) ignores the 65%/35% purchase shares; Choice A ($1.75\\%$) gives the joint probability $P(Y \\cap D)$ without dividing by $P(D)$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Probability",
        "Bayes' Theorem"
      ]
    },
    {
      "id": "eda1-07",
      "number": 7,
      "subtopic": "Central Tendency & Skewness",
      "category": "Concept/Twist",
      "twistType": "Distribution Shape & Outlier Resistance",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A utility's monthly peak-load dataset (in kW) is strongly **positively (right) skewed** because of a few unusually hot summer days. Which ordering is typically expected, and which measure of center is **least** affected by those extreme spikes?",
      "choices": [
        "$\\text{Mean} < \\text{Median} < \\text{Mode}$; the Mean is least affected.",
        "$\\text{Mode} < \\text{Median} < \\text{Mean}$; the Median is least affected.",
        "$\\text{Mode} < \\text{Median} < \\text{Mean}$; the Mean is least affected.",
        "$\\text{Mean} < \\text{Median} < \\text{Mode}$; the Median is least affected."
      ],
      "answerIndex": 1,
      "solution": "In a right-skewed distribution, extreme high values pull the **Mean** furthest to the right (toward the long tail), leaving $\\text{Mode} < \\text{Median} < \\text{Mean}$. Because the **Median** depends only on the middle rank position rather than the numeric magnitude of extreme values, it is resistant to outliers.",
      "calculatorTip": "Visual shortcut: the Mean always gets pulled toward the long tail ('mean chases the tail').",
      "trap": "Mixing up left-skewed vs. right-skewed orderings, or thinking the Mean is resistant to extreme spikes.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics",
        "Central Tendency & Skewness"
      ]
    },
    {
      "id": "eda1-08",
      "number": 8,
      "subtopic": "Central Tendency & Skewness",
      "category": "Computation",
      "twistType": "Harmonic vs. Arithmetic Mean Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A transmission-line inspection drone flies along a straight $12\\text{ km}$ corridor at $40\\text{ km/h}$ outbound and returns along the exact same $12\\text{ km}$ corridor at $60\\text{ km/h}$. What is its true average speed for the entire round trip?",
      "choices": [
        "$48.00\\text{ km/h}$",
        "$48.99\\text{ km/h}$",
        "$50.00\\text{ km/h}$",
        "$52.00\\text{ km/h}$"
      ],
      "answerIndex": 0,
      "solution": "Because the **distance** is equal on both legs (not the time!), the average rate is the **Harmonic Mean**: $$\\text{HM} = \\frac{2}{\\frac{1}{40} + \\frac{1}{60}} = \\frac{2(40)(60)}{40 + 60} = \\frac{4{,}800}{100} = 48.00\\text{ km/h}$$ Check directly: Total distance $= 24\\text{ km}$, total time $= \\frac{12}{40} + \\frac{12}{60} = 0.3 + 0.2 = 0.5\\text{ h}$, so $v_{\\text{avg}} = 24 / 0.5 = 48\\text{ km/h}$.",
      "calculatorTip": "Equal distances $\\to$ Harmonic Mean `2 ÷ (40⁻¹ + 60⁻¹) = 48`. Equal times $\\to$ Arithmetic Mean.",
      "trap": "Choice C ($50\\text{ km/h}$) is the classic Arithmetic Mean trap; Choice B ($48.99\\text{ km/h}$) is the Geometric Mean $\\sqrt{40 \\times 60}$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics",
        "Central Tendency & Skewness"
      ]
    },
    {
      "id": "eda1-09",
      "number": 9,
      "subtopic": "Dispersion",
      "category": "Computation",
      "twistType": "Sample (n-1) vs. Population (N) Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Five feeder voltage measurements (in V) are taken as a **random sample**: `226, 228, 230, 232, 234`. What is the **sample variance** $s^2$?",
      "choices": [
        "$2.83\\text{ V}^2$",
        "$3.16\\text{ V}^2$",
        "$8.00\\text{ V}^2$",
        "$10.00\\text{ V}^2$"
      ],
      "answerIndex": 3,
      "solution": "The sample mean is $\\bar{x} = 230\\text{ V}$. The squared deviations from $230$ are $(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40$. Since this is a **sample**, divide by $n - 1 = 4$: $$s^2 = \\frac{40}{5 - 1} = 10.00\\text{ V}^2$$",
      "calculatorTip": "In Casio STAT (`1-VAR`) mode, enter the 5 numbers, press `SHIFT` `1` -> `Var` -> choose `sx` (NOT `σx`!), then square it: `sx² = 10`.",
      "trap": "Choice C ($8.00$) uses population divisor $N = 5$; Choices A ($2.83$) and B ($3.16$) give standard deviation instead of variance.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics",
        "Dispersion"
      ]
    },
    {
      "id": "eda1-10",
      "number": 10,
      "subtopic": "Dispersion",
      "category": "Concept/Twist",
      "twistType": "Linear Scaling What-If Twist",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A batch of raw sensor readings $X$ has mean $\\mu_X = 20$ and variance $\\sigma_X^2 = 9$. Every reading is recalibrated using $Y = 3X - 10$. What are the new mean $\\mu_Y$ and new variance $\\sigma_Y^2$?",
      "choices": [
        "$\\mu_Y = 50,\\; \\sigma_Y^2 = 27$",
        "$\\mu_Y = 50,\\; \\sigma_Y^2 = 71$",
        "$\\mu_Y = 50,\\; \\sigma_Y^2 = 81$",
        "$\\mu_Y = 60,\\; \\sigma_Y^2 = 81$"
      ],
      "answerIndex": 2,
      "solution": "For any linear shift and scale $Y = aX + b$: $$\\mu_Y = a\\mu_X + b = 3(20) - 10 = 50$$ $$\\sigma_Y^2 = a^2\\,\\sigma_X^2 = (3^2)(9) = 81$$ Subtracting $10$ shifts the entire dataset uniformly without changing how spread out it is, while multiplying by $3$ triples the standard deviation and multiplies the variance by $3^2 = 9$.",
      "calculatorTip": "Remember: $E[aX+b] = aE[X]+b$, $\\text{SD}(aX+b) = |a|\\,\\text{SD}(X)$, $\\text{Var}(aX+b) = a^2\\text{Var}(X)$.",
      "trap": "Choice A ($27$) multiplies variance by $3$ instead of $3^2$; Choice B ($71$) subtracts $10$ from the variance; Choice D ($60$) forgets the $-10$ on the mean.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics",
        "Dispersion"
      ]
    },
    {
      "id": "eda1-11",
      "number": 11,
      "subtopic": "Coefficient of Variation",
      "category": "Concept/Twist",
      "twistType": "Unit-Scale Comparison Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Meter A measures line voltage with mean $13{,}800\\text{ V}$ and standard deviation $276\\text{ V}$. Meter B measures control current with mean $5\\text{ A}$ and standard deviation $0.15\\text{ A}$. Which meter shows **greater relative variability**, and why?",
      "choices": [
        "Meter A, because its standard deviation ($276$) is much larger than $0.15$.",
        "Meter B, because its Coefficient of Variation is $3.0\\%$ versus $2.0\\%$ for Meter A.",
        "Meter A, because its Coefficient of Variation is $20.0\\%$ versus $3.0\\%$ for Meter B.",
        "They cannot be compared because volts and amperes have different physical units."
      ],
      "answerIndex": 1,
      "solution": "To compare spread across datasets with different units or scales, compute the unitless **Coefficient of Variation** $\\text{CV} = (s / \\bar{x}) \\times 100\\%$: $$\\text{CV}_A = \\frac{276}{13{,}800} \\times 100\\% = 2.0\\%, \\qquad \\text{CV}_B = \\frac{0.15}{5} \\times 100\\% = 3.0\\%$$ Meter B has greater relative variability ($3.0\\% > 2.0\\%$).",
      "calculatorTip": "Quick ratio check: `276 ÷ 13800 = 0.02` (2%) vs `0.15 ÷ 5 = 0.03` (3%).",
      "trap": "Comparing raw standard deviations ($276$ vs $0.15$) ignores that the scales differ by nearly $3{,}000\\times$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics",
        "Coefficient of Variation"
      ]
    },
    {
      "id": "eda1-12",
      "number": 12,
      "subtopic": "Probability Mass Functions",
      "category": "Concept/Twist",
      "twistType": "Reverse-Solve Normalization Condition",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A discrete random variable $X$ takes only the values $x \\in \\{1, 2, 3, 4\\}$ with probability mass function $p(x) = k x^2$. What value of $k$ makes $p(x)$ a valid probability distribution?",
      "choices": [
        "$k = \\dfrac{1}{4}$",
        "$k = \\dfrac{1}{10}$",
        "$k = \\dfrac{1}{16}$",
        "$k = \\dfrac{1}{30}$"
      ],
      "answerIndex": 3,
      "solution": "A valid discrete PMF requires $p(x) \\ge 0$ and $\\sum p(x) = 1$: $$k(1^2 + 2^2 + 3^2 + 4^2) = k(1 + 4 + 9 + 16) = 30k = 1 \\implies k = \\frac{1}{30}$$",
      "calculatorTip": "Use calculator summation `Σ(X², 1, 4) = 30`, then invert to get `1/30`.",
      "trap": "Choice B ($1/10$) sums $1+2+3+4$ without squaring; Choice A ($1/4$) assumes all four outcomes are equally likely; Choice C ($1/16$) uses only the largest term $4^2$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Probability Mass Functions"
      ]
    },
    {
      "id": "eda1-13",
      "number": 13,
      "subtopic": "Expectation & Variance",
      "category": "Computation",
      "twistType": "Variance Shortcut Formula Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "The number of daily breaker trips $X$ at a factory has probabilities $P(X=0)=0.5$, $P(X=1)=0.3$, and $P(X=2)=0.2$. What is the **variance** $\\text{Var}(X)$?",
      "choices": [
        "$0.61$",
        "$0.70$",
        "$0.78$",
        "$1.10$"
      ],
      "answerIndex": 0,
      "solution": "Compute the first two moments: $$E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.70$$ $$E[X^2] = 0^2(0.5) + 1^2(0.3) + 2^2(0.2) = 0.3 + 0.8 = 1.10$$ Apply $\\text{Var}(X) = E[X^2] - (E[X])^2$: $$\\text{Var}(X) = 1.10 - (0.70)^2 = 1.10 - 0.49 = 0.61$$",
      "calculatorTip": "Type `1×0.3 + 4×0.2 - (0.3 + 2×0.2)² = 0.61` in one line.",
      "trap": "Choice B ($0.70$) is the expected value $E[X]$; Choice D ($1.10$) forgets to subtract $(E[X])^2$; Choice C ($0.78 = \\sqrt{0.61}$) gives standard deviation instead of variance.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Expectation & Variance"
      ]
    },
    {
      "id": "eda1-14",
      "number": 14,
      "subtopic": "Unbiased Estimation",
      "category": "Concept/Twist",
      "twistType": "Why-Does-It-Work Theory Check",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Why does the formula for **sample variance** $s^2$ divide the sum of squared deviations by $n - 1$ (Bessel's correction) instead of $n$?",
      "choices": [
        "Because dividing by $n$ always produces a negative number for small samples.",
        "Because deviations around the sample mean $\\bar{x}$ underestimate true population spread (1 degree of freedom is used), so $n - 1$ makes $s^2$ an unbiased estimator of $\\sigma^2$.",
        "Because the sample mean is always larger than the true population mean.",
        "To make the sample standard deviation smaller than the population standard deviation."
      ],
      "answerIndex": 1,
      "solution": "Because $\\bar{x}$ is calculated from the sample itself, the sample points lie slightly closer on average to $\\bar{x}$ than to the unknown true mean $\\mu$ (and $\\sum(x_i - \\bar{x}) = 0$ leaves only $n - 1$ independent deviations). Dividing by $n$ would systematically **underestimate** $\\sigma^2$; dividing by $n - 1$ corrects this bias.",
      "calculatorTip": "Always check the problem wording: 'sample' $\\to$ `sx` ($n-1$); 'entire population / all units' $\\to$ `σx` ($N$).",
      "trap": "Thinking $n-1$ makes variance smaller (dividing by a smaller number actually makes $s^2$ slightly LARGER to remove downward bias!).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Descriptive Statistics",
        "Unbiased Estimation"
      ]
    },
    {
      "id": "eda1-15",
      "number": 15,
      "subtopic": "Binomial",
      "category": "Computation",
      "twistType": "Reverse-Solve Parameters Twist",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A Binomial random variable $X$ has mean $\\mu = 12$ and variance $\\sigma^2 = 9.6$. What are the number of trials $n$ and the probability of success $p$?",
      "choices": [
        "$n = 15,\\; p = 0.80$",
        "$n = 48,\\; p = 0.25$",
        "$n = 60,\\; p = 0.20$",
        "$n = 60,\\; p = 0.80$"
      ],
      "answerIndex": 2,
      "solution": "For a Binomial distribution, $\\mu = np$ and $\\sigma^2 = npq$ where $q = 1 - p$. Divide variance by mean: $$q = \\frac{\\sigma^2}{\\mu} = \\frac{9.6}{12} = 0.80 \\implies p = 1 - 0.80 = 0.20$$ Now solve for $n$: $$n = \\frac{\\mu}{p} = \\frac{12}{0.20} = 60$$",
      "calculatorTip": "Fast shortcut: `q = var ÷ mean = 9.6 ÷ 12 = 0.8`, so `p = 1 - 0.8 = 0.2`, then `n = 12 ÷ 0.2 = 60`.",
      "trap": "Choice A ($n=15, p=0.80$) mistakes the ratio $\\sigma^2/\\mu = 0.80$ for $p$ instead of $q$!",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Binomial"
      ]
    },
    {
      "id": "eda1-16",
      "number": 16,
      "subtopic": "Binomial",
      "category": "EE Application",
      "twistType": "Cumulative 'At Most' Wording Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "An automated soldering line produces defective circuit boards independently with probability $p = 0.10$. If a quality engineer tests a random batch of $6$ boards, what is the probability that **at most $1$** board is defective?",
      "choices": [
        "$11.43\\%$",
        "$35.43\\%$",
        "$53.14\\%$",
        "$88.57\\%$"
      ],
      "answerIndex": 3,
      "solution": "'At most $1$' means $X = 0$ OR $X = 1$: $$P(X = 0) = \\binom{6}{0}(0.10)^0(0.90)^6 = 0.531441$$ $$P(X = 1) = \\binom{6}{1}(0.10)^1(0.90)^5 = 0.354294$$ $$P(X \\le 1) = 0.531441 + 0.354294 = 0.885735 \\approx 88.57\\%$$",
      "calculatorTip": "Type `0.9^6 + 6C1 × 0.1 × 0.9^5 = 0.885735`.",
      "trap": "Choice B ($35.43\\%$) calculates 'exactly 1' instead of 'at most 1'; Choice C ($53.14\\%$) computes 0 defects only; Choice A ($11.43\\%$) computes the complement $P(X \\ge 2)$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Binomial"
      ]
    },
    {
      "id": "eda1-17",
      "number": 17,
      "subtopic": "Poisson",
      "category": "EE Application",
      "twistType": "Time-Window Rate Scaling Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Lightning-induced momentary faults on a regional transmission line follow a Poisson process at an average rate of **$1.5$ faults per week**. What is the probability of observing **exactly $2$ faults during a $2$-week period**?",
      "choices": [
        "$14.94\\%$",
        "$22.40\\%$",
        "$25.10\\%$",
        "$44.81\\%$"
      ],
      "answerIndex": 1,
      "solution": "First scale the Poisson mean $\\lambda$ to the target $2$-week window: $$\\lambda = (1.5\\text{ faults/week})(2\\text{ weeks}) = 3$$ Now apply the Poisson formula $P(X = k) = \\dfrac{\\lambda^k e^{-\\lambda}}{k!}$: $$P(X = 2) = \\frac{3^2 e^{-3}}{2!} = 4.5 e^{-3} \\approx 0.22404 = 22.40\\%$$",
      "calculatorTip": "Type `3² × e^(-3) ÷ 2! = 0.22404`.",
      "trap": "Choice C ($25.10\\%$) forgets to double $\\lambda$ from $1.5$ to $3$ for the $2$-week interval; Choice D ($44.81\\%$) forgets $2!$ in the denominator; Choice A ($14.94\\%$) computes $P(X=1)$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Poisson"
      ]
    },
    {
      "id": "eda1-18",
      "number": 18,
      "subtopic": "Choosing a Distribution",
      "category": "Concept/Twist",
      "twistType": "Broken-Assumption Edge Case",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A crate holds only **$12$ circuit breakers**, of which $4$ are faulty. An inspector pulls $3$ breakers **without replacement**. Why is the Binomial distribution technically inaccurate here, and which distribution gives the exact probability?",
      "choices": [
        "Because the sample size $3$ is odd; the Geometric distribution must be used instead.",
        "Because sampling without replacement from a small finite lot makes the trials dependent with changing defect probability; the **Hypergeometric** distribution is exact.",
        "Because the defects are rare events; the Poisson distribution is always exact for finite crates.",
        "The Binomial distribution IS exact as long as the first draw has probability $4/12$."
      ],
      "answerIndex": 1,
      "solution": "The Binomial model requires **independent** trials with a **constant** probability $p$. Drawing $3$ items without replacement from just $12$ changes the fraction of remaining faulty breakers after each pick (e.g., $4/12$ then $3/11$ or $4/11$). Sampling without replacement from a finite population follows the **Hypergeometric** distribution.",
      "calculatorTip": "Rule of thumb: without replacement from small lot ($n > 5\\%$ of $N$) $\\to$ Hypergeometric; with replacement $\\to$ Binomial.",
      "trap": "Blindly applying Binomial whenever you see 'number of defectives out of $n$ draws' without checking 'with vs. without replacement.'",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Choosing a Distribution"
      ]
    },
    {
      "id": "eda1-19",
      "number": 19,
      "subtopic": "Hypergeometric",
      "category": "Computation",
      "twistType": "Without-Replacement Binomial Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A parts box contains $10$ fuses, of which $3$ are blown and $7$ are good. If a technician selects $3$ fuses at random **without replacement**, what is the exact probability that **exactly $2$** of the selected fuses are blown?",
      "choices": [
        "$2.92\\%$",
        "$5.83\\%$",
        "$17.50\\%$",
        "$18.90\\%$"
      ],
      "answerIndex": 2,
      "solution": "Use the Hypergeometric formula with $N = 10$, $K = 3$ blown, $n = 3$ drawn, and $k = 2$: $$P(X = 2) = \\frac{\\binom{3}{2}\\binom{7}{1}}{\\binom{10}{3}} = \\frac{3 \\times 7}{120} = \\frac{21}{120} = 0.175 = 17.50\\%$$",
      "calculatorTip": "Type `(3C2 × 7C1) ÷ 10C3 = 7/40 = 0.175`.",
      "trap": "Choice D ($18.90\\%$) is what you get if you fall for the Binomial with-replacement trap $\\binom{3}{2}(0.3)^2(0.7)$; Choice B ($5.83\\%$) calculates $\\frac{3}{10}\\cdot\\frac{2}{9}\\cdot\\frac{7}{8}$ for only ONE sequence instead of all 3 orderings; Choice A ($2.92\\%$) uses permutations `10P3` instead of `10C3`.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Hypergeometric"
      ]
    },
    {
      "id": "eda1-20",
      "number": 20,
      "subtopic": "Geometric",
      "category": "Concept/Twist",
      "twistType": "First-Success vs. Binomial Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "During startup testing of a prototype inverter, each independent trial has a $0.25$ chance of tripping an overcurrent fault. What is the probability that the **first** fault occurs on the **$4\\text{th}$ test**, AND what is the expected number of tests until the first fault?",
      "choices": [
        "$1.17\\%$; expected $4$ tests",
        "$7.91\\%$; expected $3$ tests",
        "$10.55\\%$; expected $4$ tests",
        "$42.19\\%$; expected $4$ tests"
      ],
      "answerIndex": 2,
      "solution": "For the **first** fault to occur on trial $k = 4$, the first $3$ tests must NOT fault ($q = 0.75$) and the $4\\text{th}$ test must fault ($p = 0.25$): $$P(X = 4) = (0.75)^{4-1}(0.25) = (0.75)^3(0.25) = 0.10546875 \\approx 10.55\\%$$ For a Geometric distribution, the expected number of trials until the first occurrence is: $$E[X] = \\frac{1}{p} = \\frac{1}{0.25} = 4\\text{ tests}$$",
      "calculatorTip": "Type `0.75^3 × 0.25 = 0.10547`; mean is simply `1 ÷ p = 4`.",
      "trap": "Choice D ($42.19\\%$) uses the Binomial formula $\\binom{4}{1}(0.25)(0.75)^3$ (which allows the fault on ANY of the 4 tests, not specifically the 4th!); Choice B ($7.91\\%$) uses $0.75^4$ instead of $0.75^3$; Choice A ($1.17\\%$) swaps $p$ and $q$.",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Random Variables & Distributions",
        "Geometric"
      ]
    }
  ],
  "codes": {
    "Engineering Data Analysis": "EDA 1"
  }
});
