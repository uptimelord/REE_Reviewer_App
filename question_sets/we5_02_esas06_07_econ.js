window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "we5_02_esas06_07_econ",
  "title": "ESAS 06 & 07: Engineering Economics 1 & 2",
  "shortTitle": "ESAS 06–07: Eng Econ 1 & 2",
  "subject": "ESAS 06–07",
  "weekTag": "Weekly Exam 5 (Dec 12)",
  "recommendedMinutes": 45,
  "description": "25 Python-verified items covering Engineering Economics 1 & 2: leap-year exact interest, payment-compounding mismatch, deferred/due annuities, gradients, inflation, SYD (Notes typo trap), DDB, 50%-capped depletion, capitalized cost, EUAC, break-even, bonds, incremental B/C, sunk cost, ratios, and elasticity.",
  "questions": [
    {
      "id": "econ-01",
      "number": 1,
      "subtopic": "Exact Simple Interest",
      "category": "Computation",
      "twistType": "Leap-Year Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Compute the **exact simple interest** on a ₱40,000 short-term loan at $9\\%$ annual interest from **February 10, 2024** to **May 20, 2024**.",
      "choices": [
        "₱986.30",
        "₱983.61",
        "₱976.44",
        "₱1,000.00"
      ],
      "answerIndex": 1,
      "solution": "**2024 is a leap year** (divisible by 4), so February has **29 days** and the year has **366 days**. Count exact days: Feb $(29 - 10 = 19) + \\text{Mar } 31 + \\text{Apr } 30 + \\text{May } 20 = 100\\text{ days}$. Exact simple interest: $$I = P r \\frac{d}{366} = 40{,}000(0.09)\\left(\\frac{100}{366}\\right) = \\text{₱983.61}$$",
      "calculatorTip": "Always check `year ÷ 4` before picking 365 vs. 366! Type `40000 × 0.09 × 100 ÷ 366 = 983.61`.",
      "trap": "Choice A (₱986.30) divides by 365 instead of 366; Choice C (₱976.44) uses 28 days in February and 365 days/yr; Choice D (₱1,000.00) uses Banker's 360-day ordinary interest.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Interest & Rates",
        "Exact Simple Interest"
      ]
    },
    {
      "id": "econ-02",
      "number": 2,
      "subtopic": "Bank Discount",
      "category": "Computation",
      "twistType": "Discount vs. Interest Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "An electrical contractor signs a 1-year ₱50,000 promissory note discounted upfront at a **$12\\%$ simple discount rate** (so the bank deducts ₱6,000 immediately and hands over ₱44,000). What is the **effective annual interest rate** actually paid on the borrowed cash?",
      "choices": [
        "$12.00\\%$",
        "$10.71\\%$",
        "$13.64\\%$",
        "$12.68\\%$"
      ],
      "answerIndex": 2,
      "solution": "You only receive proceeds of $P = \\text{₱50,000} - \\text{₱6,000} = \\text{₱44,000}$, yet you pay ₱6,000 in interest over 1 year: $$i = \\frac{d}{1 - d} = \\frac{0.12}{1 - 0.12} = \\frac{6{,}000}{44{,}000} = 0.13636\\ldots \\approx 13.64\\%$$",
      "calculatorTip": "Press `0.12 ÷ (1 - 0.12) = 0.13636` $\\to$ `13.64%`. Effective interest on a discounted loan is ALWAYS higher than the stated discount rate!",
      "trap": "Choice A ($12.00\\%$) ignores that the interest is taken upfront; Choice B ($10.71\\%$) divides by $1 + d$ instead of $1 - d$.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Interest & Rates",
        "Bank Discount"
      ]
    },
    {
      "id": "econ-03",
      "number": 3,
      "subtopic": "Continuous Compounding",
      "category": "Concept/Twist",
      "twistType": "Limiting-Behavior Twist",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "For a fixed nominal interest rate $r = 12\\%$ per year, what happens to the **effective annual interest rate** $i_{\\text{eff}} = (1 + r/m)^m - 1$ as the number of compounding periods per year $m$ increases without bound ($m \\to \\infty$)?",
      "choices": [
        "It increases toward a finite upper limit of $e^{0.12} - 1 \\approx 12.75\\%$ (continuous compounding).",
        "It grows without bound toward $+\\infty$ because the exponent $m$ approaches infinity.",
        "It stays constant at exactly $12.00\\%$ because the nominal rate $r$ does not change.",
        "It peaks at daily compounding ($m = 365$) and decreases for higher $m$."
      ],
      "answerIndex": 0,
      "solution": "By the classic calculus limit $\\lim_{m \\to \\infty}(1 + r/m)^m = e^r$, the effective annual rate increases monotonically with $m$ but is strictly bounded above by **continuous compounding**: $$i_{\\text{eff, max}} = e^{0.12} - 1 \\approx 0.127497 \\approx 12.75\\%$$",
      "calculatorTip": "Press `e^(0.12) - 1 = 0.127497` ($12.75\\%$) vs. monthly `(1 + 0.12/12)^12 - 1 = 12.68\\%`.",
      "trap": "Students intuitively guess compounding infinitely often makes interest explode to infinity—it barely rises from $12.68\\%$ (monthly) to $12.75\\%$ (continuous).",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Interest & Rates",
        "Continuous Compounding"
      ]
    },
    {
      "id": "econ-04",
      "number": 4,
      "subtopic": "Payment-Period Mismatch",
      "category": "Computation",
      "twistType": "Rate-Period Mismatch Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An engineer deposits **₱10,000 every 6 months** (semi-annually) for $3$ years ($6$ equal deposits) into an equipment reserve fund earning **$8\\%$ nominal interest compounded quarterly**. What is the accumulated amount right after the 6th deposit?",
      "choices": [
        "₱66,329.75",
        "₱73,359.29",
        "₱134,120.90",
        "₱66,396.48"
      ],
      "answerIndex": 3,
      "solution": "The payment period (semi-annual) does NOT match the compounding period (quarterly: $2$ quarters per half-year at $8\\%/4 = 2\\%$ per quarter). First find the **effective rate per payment period**: $$i_{\\text{semi}} = (1 + 0.02)^2 - 1 = 0.0404 = 4.04\\%$$ Now apply the ordinary annuity future worth formula for $n = 6$ deposits: $$F = 10{,}000\\left[\\frac{(1.0404)^6 - 1}{0.0404}\\right] = \\text{₱66,396.48}$$",
      "calculatorTip": "Golden Rule: NEVER plug a nominal rate straight into an annuity formula when payment period $\\ne$ compounding period! Always compute `i_pay = (1 + r/m)^(m/p) - 1` first.",
      "trap": "Choice A (₱66,329.75) lazily divides $8\\% / 2 = 4.00\\%$, ignoring quarterly compounding inside each 6-month window!",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Annuities",
        "Payment-Period Mismatch"
      ]
    },
    {
      "id": "econ-05",
      "number": 5,
      "subtopic": "Factor Names",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "In engineering economy tables, which name corresponds to the factor $(A/P, i, n)$, and what exact algebraic relationship connects it to the Sinking Fund Factor $(A/F, i, n)$?",
      "choices": [
        "Present Worth Factor; $(A/P, i, n) + (A/F, i, n) = i$",
        "Capital Recovery Factor; $(A/P, i, n) - (A/F, i, n) = i$",
        "Capital Recovery Factor; $(A/P, i, n) \\times (A/F, i, n) = 1$",
        "Uniform Series Compound Amount Factor; $(A/P, i, n) = (A/F, i, n) - i$"
      ],
      "answerIndex": 1,
      "solution": "$(A/P, i, n) = \\dfrac{i(1+i)^n}{(1+i)^n - 1}$ is the **Capital Recovery Factor** (turns a present loan $P$ into equal periodic payments $A$). Subtracting the **Sinking Fund Factor** $(A/F, i, n) = \\dfrac{i}{(1+i)^n - 1}$ gives: $$(A/P, i, n) - (A/F, i, n) = \\frac{i[(1+i)^n - 1]}{(1+i)^n - 1} = i$$",
      "calculatorTip": "Intuition check: recovering a loan $P$ means paying annual interest $P i$ PLUS saving into a sinking fund $P(A/F)$ to repay principal—so $(A/P) = (A/F) + i$!",
      "trap": "Choice C confuses reciprocals (the reciprocal of $(A/P)$ is $(P/A)$, NOT $(A/F)$); Choice D reverses the subtraction.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Factors & Gradients",
        "Factor Names"
      ]
    },
    {
      "id": "econ-06",
      "number": 6,
      "subtopic": "Deferred Annuity",
      "category": "Computation",
      "twistType": "Deferral-Index Off-By-One Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A solar maintenance contract pays **₱15,000 per year for $5$ years**, with the **first payment occurring at the end of Year 4** (Years 4, 5, 6, 7, and 8). At $i = 10\\%$ compounded annually, what is the **Present Worth at $t = 0$**?",
      "choices": [
        "₱42,721.11",
        "₱38,837.38",
        "₱56,861.80",
        "₱46,993.22"
      ],
      "answerIndex": 0,
      "solution": "The ordinary annuity formula $(P/A, 10\\%, 5)$ places the equivalent lump sum **one period BEFORE the first payment**—which is at **$t = 3$** (not $t = 4$!): $$P_3 = 15{,}000\\left[\\frac{1 - (1.10)^{-5}}{0.10}\\right] = \\text{₱56,861.80}$$ Now discount $P_3$ back **$3$ years** to $t = 0$: $$P_0 = \\frac{56{,}861.80}{(1.10)^3} = \\text{₱42,721.11}$$",
      "calculatorTip": "Draw a quick timeline (`0-1-2-3-[4-5-6-7-8]`). The ordinary annuity lands at the tick right BEFORE the first arrow (`t = 3`), so discount by `(1+i)^3`.",
      "trap": "Choice B (₱38,837.38) is the #1 deferred-annuity mistake—discounting by $4$ years instead of $3$ because the prompt says 'end of Year 4'.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Annuities",
        "Deferred Annuity"
      ]
    },
    {
      "id": "econ-07",
      "number": 7,
      "subtopic": "Annuity Due",
      "category": "Computation",
      "twistType": "Beginning-of-Period Wording Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "An equipment lease requires **$6$ annual payments of ₱20,000 each**, paid at the **beginning of every year** (first payment due immediately at $t = 0$). At $i = 8\\%$ per year, what is the total Present Worth of the lease?",
      "choices": [
        "₱92,457.59",
        "₱85,608.88",
        "₱99,854.20",
        "₱79,854.20"
      ],
      "answerIndex": 2,
      "solution": "Payments at the **beginning** of each period form an **Annuity Due**. Its present worth equals the ordinary annuity present worth multiplied by $(1 + i)$ (equivalently, 1 immediate payment plus a 5-year ordinary annuity): $$P_{\\text{due}} = 20{,}000\\left[\\frac{1 - (1.08)^{-6}}{0.08}\\right](1.08) = 92{,}457.59(1.08) = \\text{₱99,854.20}$$",
      "calculatorTip": "Quick check: `20000 + 20000 × (1 - 1.08^-5) ÷ 0.08 = 99854.20` — impossible to mess up the exponent when you split off the $t=0$ payment!",
      "trap": "Choice A (₱92,457.59) treats the lease as an ordinary end-of-year annuity; Choice D (₱79,854.20) computes only the 5 future payments and forgets the ₱20,000 due today.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Annuities",
        "Annuity Due"
      ]
    },
    {
      "id": "econ-08",
      "number": 8,
      "subtopic": "Arithmetic Gradient",
      "category": "Computation",
      "twistType": "Zero-Gradient-At-Year-1 Rule",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Substation upkeep costs **₱5,000 at the end of Year 1** and rises uniformly by **₱1,000 every year** thereafter through Year 5 (so Year 2 = ₱6,000, ..., Year 5 = ₱9,000). At $i = 10\\%$ per year, what is the Present Worth at $t = 0$?",
      "choices": [
        "₱18,953.93",
        "₱29,606.52",
        "₱21,732.25",
        "₱25,815.74"
      ],
      "answerIndex": 3,
      "solution": "Split the cash flow into a base uniform series $A_1 = \\text{₱5,000}$ plus an arithmetic gradient $G = \\text{₱1,000}$ (which starts at $0$ in Year 1 and $G$ in Year 2): $$P_A = 5{,}000(P/A, 10\\%, 5) = 5{,}000(3.790787) = \\text{₱18,953.93}$$ $$P_G = \\frac{1{,}000}{0.10}\\left[3.790787 - \\frac{5}{(1.10)^5}\\right] = 10{,}000(0.686180) = \\text{₱6,861.80}$$ $$P_{\\text{total}} = 18{,}953.93 + 6{,}861.80 = \\text{₱25,815.74}$$",
      "calculatorTip": "On Casio fx-991EX/CW, you can verify directly with summation $\\Sigma_{x=1}^{5} (5000 + 1000(x-1)) \\cdot 1.1^{-x} = 25815.74$ in 5 seconds!",
      "trap": "Choice B (₱29,606.52) mistakenly starts Year 1 at ₱6,000 (`5000 + 1000*x` instead of `5000 + 1000*(x-1)`); Choice A ignores the gradient entirely.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Factors & Gradients",
        "Arithmetic Gradient"
      ]
    },
    {
      "id": "econ-09",
      "number": 9,
      "subtopic": "Geometric Gradient",
      "category": "Concept/Twist",
      "twistType": "Zero-Denominator Edge Case",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "In a geometric gradient cash-flow series (first payment $A_1$ at $t=1$, growing at rate $g$ per period for $n$ periods), the general formula $P = A_1\\dfrac{1 - ((1+g)/(1+i))^n}{i - g}$ becomes $0/0$ when **$g = i$**. What is the exact Present Worth when $g = i$?",
      "choices": [
        "$P = n A_1$",
        "$P = \\dfrac{n A_1}{1 + i}$",
        "$P = \\dfrac{A_1}{i}$",
        "$P = 0$"
      ],
      "answerIndex": 1,
      "solution": "Discount each payment directly when $g = i$: the $t$-th payment is $A_t = A_1(1 + i)^{t-1}$, and discounting it by $(1 + i)^t$ gives: $$\\frac{A_1(1 + i)^{t-1}}{(1 + i)^t} = \\frac{A_1}{1 + i}$$ Summing all $n$ identical terms yields **$P = \\dfrac{n A_1}{1 + i}$**.",
      "calculatorTip": "You don't even have to memorize it—just plug $t=1$ and $t=2$ with $g=i$: each term cancels down to $A_1/(1+i)$, repeated $n$ times!",
      "trap": "Choice A ($n A_1$) forgets that even when growth matches interest, the very first payment $A_1$ still arrives at $t = 1$ (not $t = 0$), leaving one factor of $1/(1+i)$.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Factors & Gradients",
        "Geometric Gradient"
      ]
    },
    {
      "id": "econ-10",
      "number": 10,
      "subtopic": "Inflation",
      "category": "Computation",
      "twistType": "Cross-Term Omission Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "An engineer wants a **real rate of return** of $i_r = 8\\%$ per year while annual inflation is forecast at $f = 5\\%$. What **market (combined/nominal) annual interest rate** $i_f$ must the investment earn?",
      "choices": [
        "$13.00\\%$",
        "$3.00\\%$",
        "$13.40\\%$",
        "$2.86\\%$"
      ],
      "answerIndex": 2,
      "solution": "Use the Fisher inflation equation $(1 + i_f) = (1 + i_r)(1 + f)$: $$i_f = i_r + f + i_r f = 0.08 + 0.05 + (0.08)(0.05) = 0.13 + 0.004 = 0.134 = 13.40\\%$$",
      "calculatorTip": "Type `1.08 × 1.05 - 1 = 0.134` ($13.40\\%$). Always multiply `(1+ir)(1+f)` rather than adding!",
      "trap": "Choice A ($13.00\\%$) simply adds $8\\% + 5\\%$, dropping the $i_r f = 0.40\\%$ cross-term; Choice D ($2.86\\%$) solves for real rate when $8\\%$ is already the market rate.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Interest & Rates",
        "Inflation"
      ]
    },
    {
      "id": "econ-11",
      "number": 11,
      "subtopic": "Sum-of-Years' Digits",
      "category": "Computation",
      "twistType": "Notes Typo Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A switchgear assembly costs **₱260,000**, has a useful life of **$n = 5$ years**, and an estimated salvage value of **₱20,000**. Using the **Sum-of-the-Years'-Digits (SYD)** method, what is the depreciation charge during **Year 2**?",
      "choices": [
        "₱64,000",
        "₱96,000",
        "₱32,000",
        "₱69,333"
      ],
      "answerIndex": 0,
      "solution": "First compute the correct sum of years: $\\sum \\text{years} = \\dfrac{n(n+1)}{2} = \\dfrac{5(6)}{2} = 15$ ($1+2+3+4+5$). (Watch out: Excel's Notes Page 02 prints a typo $n(n-1)/2 = 10$!) For Year $m = 2$, the remaining-life digit is $n - m + 1 = 5 - 2 + 1 = 4$: $$d_2 = (260{,}000 - 20{,}000)\\left(\\frac{4}{15}\\right) = 240{,}000\\left(\\frac{4}{15}\\right) = \\text{₱64,000}$$",
      "calculatorTip": "Sanity check for $n=5$: literally add $1+2+3+4+5 = 15$ so a memorized formula typo can never hurt you.",
      "trap": "Choice B (₱96,000) is the exact wrong answer produced by Excel's printed typo $n(n-1)/2 = 10$; Choice C (₱32,000) uses $m/15$ instead of $(n-m+1)/15$; Choice D forgets salvage value.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Depreciation",
        "Sum-of-Years' Digits"
      ]
    },
    {
      "id": "econ-12",
      "number": 12,
      "subtopic": "Double-Declining Balance",
      "category": "Computation",
      "twistType": "Book Value vs. Depreciation Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A ₱100,000 power quality analyzer has a $5$-year useful life and a ₱10,000 salvage value. Using **Double-Declining Balance (DDB)** depreciation, what is its **Book Value at the end of Year 3**?",
      "choices": [
        "₱19,440",
        "₱21,600",
        "₱14,400",
        "₱46,000"
      ],
      "answerIndex": 1,
      "solution": "DDB uses constant rate $k = \\dfrac{2}{n} = \\dfrac{2}{5} = 0.40$ applied to the **full** initial cost (salvage value is NOT subtracted up front; it only acts as a floor): $$BV_3 = C_0(1 - k)^3 = 100{,}000(1 - 0.40)^3 = 100{,}000(0.216) = \\text{₱21,600}$$ Since $\\text{₱21,600} > \\text{₱10,000}$ salvage value, no floor adjustment is needed.",
      "calculatorTip": "Type `100000 × 0.6^3 = 21600`. Always check that $BV_m \\ge \\text{salvage value}$!",
      "trap": "Choice A (₱19,440) wrongly subtracts ₱10,000 salvage value before multiplying by $0.6^3$; Choice C (₱14,400) is Year-3 depreciation charge, not Book Value; Choice D (₱46,000) is Straight-Line.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depreciation & Depletion",
        "Double-Declining Balance"
      ]
    },
    {
      "id": "econ-13",
      "number": 13,
      "subtopic": "Comparing Methods",
      "category": "Concept/Twist",
      "twistType": "Direction-of-Curve Twist",
      "sourceTag": "In Notes/Handouts",
      "prompt": "For an asset with positive interest rate $i > 0$ and the same initial cost, life, and salvage value, which depreciation method produces a **HIGHER Book Value during the early years** than the Straight-Line method?",
      "choices": [
        "Double-Declining Balance (DDB)",
        "Sum-of-the-Years'-Digits (SYD)",
        "Matheson (Declining Balance) Method",
        "Sinking Fund Method"
      ],
      "answerIndex": 3,
      "solution": "DDB, SYD, and Declining Balance are all **accelerated** methods—they write off larger amounts in early years, resulting in **lower** early Book Values than Straight-Line. In the **Sinking Fund Method**, early depreciation charges are small (since the fund also earns interest that grows each year), so the asset keeps a **higher** Book Value in the early years.",
      "calculatorTip": "Visual curve from highest early Book Value to lowest: **Sinking Fund > Straight-Line > SYD > DDB**.",
      "trap": "Students misread 'higher early book value' as 'higher early depreciation' and mistakenly pick DDB.",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Depreciation",
        "Comparing Methods"
      ]
    },
    {
      "id": "econ-14",
      "number": 14,
      "subtopic": "Depletion",
      "category": "Engineering Application",
      "twistType": "50% Taxable-Income Cap Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A copper mining firm reports **₱20,000,000** in annual gross income and **₱15,200,000** in deductible operating expenses (leaving ₱4,800,000 taxable income before depletion). Given a statutory percentage depletion rate of **$15\\%$** for copper, what is the **maximum allowable percentage depletion deduction**?",
      "choices": [
        "₱2,400,000",
        "₱3,000,000",
        "₱720,000",
        "₱4,800,000"
      ],
      "answerIndex": 0,
      "solution": "Step 1: Compute statutory percentage of gross income: $15\\% \\times \\text{₱20,000,000} = \\text{₱3,000,000}$. Step 2: Check the mandatory **50% taxable-income cap**: $50\\% \\times (\\text{₱20,000,000} - \\text{₱15,200,000}) = 50\\% \\times \\text{₱4,800,000} = \\text{₱2,400,000}$. Because $\\text{₱3,000,000} > \\text{₱2,400,000}$, the deduction is capped at **₱2,400,000**.",
      "calculatorTip": "Always compute TWO numbers for Percentage Depletion and pick the **smaller** one: `min(rate × Gross, 0.50 × Taxable)`.",
      "trap": "Choice B (₱3,000,000) is the classic board-exam trap—forgetting the 50% taxable-income ceiling (also tested in Excel's ESAS 08 handout!).",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depreciation & Depletion",
        "Depletion"
      ]
    },
    {
      "id": "econ-15",
      "number": 15,
      "subtopic": "Capitalized Cost",
      "category": "Engineering Application",
      "twistType": "Perpetual Replacement Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A hydroelectric spillway gate has a First Cost of **₱5,000,000**, annual O&M of **₱150,000**, and must be replaced every **$10$ years** forever at a net replacement cost of **₱2,000,000**. At $i = 10\\%$ per year, what is its **Capitalized Cost**?",
      "choices": [
        "₱6,500,000.00",
        "₱7,271,086.58",
        "₱7,754,907.90",
        "₱8,500,000.00"
      ],
      "answerIndex": 2,
      "solution": "Use the Capitalized Cost formula for perpetual service: $$CC = FC + \\frac{OM}{i} + \\frac{RC - SV}{(1 + i)^k - 1}$$ $$CC = 5{,}000{,}000 + \\frac{150{,}000}{0.10} + \\frac{2{,}000{,}000}{(1.10)^{10} - 1} = 5{,}000{,}000 + 1{,}500{,}000 + 1{,}254{,}907.90 = \\text{₱7,754,907.90}$$",
      "calculatorTip": "Type `5000000 + 150000 ÷ 0.1 + 2000000 ÷ (1.1^10 - 1) = 7754907.90`.",
      "trap": "Choice B (₱7,271,086.58) divides by $(1.10)^{10}$ instead of $(1.10)^{10} - 1$, counting only the first replacement instead of perpetual replacements every 10 years!",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Evaluation",
        "Capitalized Cost"
      ]
    },
    {
      "id": "econ-16",
      "number": 16,
      "subtopic": "Capital Recovery",
      "category": "Engineering Application",
      "twistType": "Salvage-Interest Term Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A distribution transformer costs **₱600,000**, has a $6$-year service life, and a salvage value of **₱60,000** at year 6. At MARR $i = 10\\%$, what is its equivalent annual **Capital Recovery (CR)** cost?",
      "choices": [
        "₱123,987.99",
        "₱129,987.99",
        "₱137,764.43",
        "₱90,000.00"
      ],
      "answerIndex": 1,
      "solution": "Use the Capital Recovery formula: $$CR = (FC - SV)(A/P, 10\\%, 6) + SV(i)$$ With $(A/P, 10\\%, 6) = \\dfrac{0.10(1.10)^6}{(1.10)^6 - 1} = 0.22960738$: $$CR = (540{,}000)(0.22960738) + 60{,}000(0.10) = 123{,}987.99 + 6{,}000 = \\text{₱129,987.99}$$ (Equivalently: $FC(A/P, 10\\%, 6) - SV(A/F, 10\\%, 6) = 137{,}764.43 - 7{,}776.44 = \\text{₱129,987.99}$.)",
      "calculatorTip": "Don't forget the `+ SV × i` term—you still tie up ₱60,000 of capital for all 6 years until salvage is collected!",
      "trap": "Choice A (₱123,987.99) drops $+ SV(i)$; Choice C (₱137,764.43) ignores salvage value completely; Choice D (₱90,000) ignores interest.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Evaluation",
        "Capital Recovery"
      ]
    },
    {
      "id": "econ-17",
      "number": 17,
      "subtopic": "Unequal Lives",
      "category": "Concept/Twist",
      "twistType": "Unequal-Lives Rule",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "You must choose between two mutually exclusive standby generators with **unequal useful lives**: Model X lasts **$3$ years** and Model Y lasts **$5$ years** (service is needed indefinitely). How should **Present Worth (PW)** versus **Annual Worth (AW / EUAC)** be applied?",
      "choices": [
        "Compare Model X over 3 years directly against Model Y over 5 years using Present Worth.",
        "Both PW and EUAC require converting Model X and Model Y to a 15-year cash flow first.",
        "EUAC cannot be used when alternatives have different useful lives.",
        "PW requires a common study period equal to the LCM (15 years), whereas EUAC can be compared directly over one life cycle of each model."
      ],
      "answerIndex": 3,
      "solution": "Comparing Present Worth over unequal durations (3 yrs vs. 5 yrs) is apples-to-oranges; **PW** must be evaluated over the **Least Common Multiple (LCM)** of lives ($\\text{LCM}(3, 5) = 15$ years under repeatability). By contrast, **Annual Worth (AW / EUAC)** repeats identically in every cycle, so comparing one 3-year cycle of X against one 5-year cycle of Y gives the exact same decision!",
      "calculatorTip": "Board-exam speed hack: whenever a problem gives unequal lives and asks 'which alternative is cheaper?', compute **EUAC/AW**—it skips the LCM work!",
      "trap": "Choice A is the most common conceptual error in Eng Econ 2—comparing raw 3-year PW to 5-year PW.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Evaluation",
        "Unequal Lives"
      ]
    },
    {
      "id": "econ-18",
      "number": 18,
      "subtopic": "Break-Even",
      "category": "Engineering Application",
      "twistType": "Round-Up Integer Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A panelboard workshop incurs **₱485,000/yr** in fixed overhead, **₱3,200/unit** in variable material/labor cost, and sells each panelboard for **₱5,000**. What is the **minimum whole number of panelboards** the shop must sell per year to **avoid taking a loss**?",
      "choices": [
        "$269$ units",
        "$97$ units",
        "$270$ units",
        "$152$ units"
      ],
      "answerIndex": 2,
      "solution": "Set Total Revenue $=$ Total Cost: $$Q_{\\text{BE}} = \\frac{FC}{p - v} = \\frac{485{,}000}{5{,}000 - 3{,}200} = \\frac{485{,}000}{1{,}800} = 269.44\\text{ units}$$ At $269$ units, profit is $269(1{,}800) - 485{,}000 = -\\text{₱800}$ (**a loss!**). At **$270$ units**, profit is $+\\text{₱1,000}$. Always **round UP** to the next whole unit!",
      "calculatorTip": "Press `485000 ÷ (5000 - 3200) = 269.444` $\\to$ round UP to `270`.",
      "trap": "Choice A ($269$) uses ordinary nearest-integer rounding—on break-even problems, rounding down leaves you in the red!",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Evaluation",
        "Break-Even"
      ]
    },
    {
      "id": "econ-19",
      "number": 19,
      "subtopic": "Bonds",
      "category": "Computation",
      "twistType": "Coupon vs. Yield Rate Swap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A utility bond has a **₱10,000 par (face) value**, matures at par in **$5$ years**, and pays **$6\\%$ annual coupons** (₱600/yr). What price should an investor pay today to earn an **$8\\%$ annual yield**?",
      "choices": [
        "₱9,201.46",
        "₱10,842.47",
        "₱6,805.83",
        "₱10,000.00"
      ],
      "answerIndex": 0,
      "solution": "The coupon payment is fixed by the coupon rate ($C_{\\text{pay}} = 10{,}000 \\times 0.06 = \\text{₱600/yr}$), and ALL future cash flows are discounted at the investor's **yield rate** $i = 8\\%$: $$V = 600\\left[\\frac{1 - (1.08)^{-5}}{0.08}\\right] + \\frac{10{,}000}{(1.08)^5} = 2{,}395.63 + 6{,}805.83 = \\text{₱9,201.46}$$",
      "calculatorTip": "Sanity check BEFORE computing: yield ($8\\%$) > coupon ($6\\%$), so the bond MUST sell at a **discount** ($< \\text{₱10,000}$)—immediately eliminating B and D!",
      "trap": "Choice B (₱10,842.47) swaps coupon rate and yield rate; Choice C (₱6,805.83) discounts the face value but forgets the 5 coupon payments.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Bonds & Finance",
        "Bonds"
      ]
    },
    {
      "id": "econ-20",
      "number": 20,
      "subtopic": "Bonds",
      "category": "Concept/Twist",
      "twistType": "Yield-Price Inverse Rule",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A corporate bond redeemable at par pays a fixed $7\\%$ annual coupon rate. If market interest rates fall so that investors now require only a **$5\\%$ yield**, how does the bond trade relative to its par value?",
      "choices": [
        "At a discount (below par value)",
        "At a premium (above par value)",
        "At exactly par value, because redemption is at par",
        "At zero value until maturity"
      ],
      "answerIndex": 1,
      "solution": "Bond prices move **inversely** to market yield rates. Because this bond pays $7\\%$ coupons when new bonds only offer $5\\%$, investors are willing to pay **more than par value**—meaning it sells at a **premium** ($i < r \\implies V > F$).",
      "calculatorTip": "Memory rule: Yield $>$ Coupon $\\to$ **Discount**; Yield $<$ Coupon $\\to$ **Premium**; Yield $=$ Coupon $\\to$ **At Par**.",
      "trap": "Choice A reverses the inverse relationship between interest rates and bond prices.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Bonds & Finance",
        "Bonds"
      ]
    },
    {
      "id": "econ-21",
      "number": 21,
      "subtopic": "Benefit-Cost Ratio",
      "category": "Concept/Twist",
      "twistType": "Incremental-Analysis Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A municipal electric co-op is comparing two **mutually exclusive** substation upgrades: Plan A costs ₱10M with $B/C = 1.60$, and Plan B costs ₱18M with $B/C = 1.45$. Why is it WRONG to automatically select Plan A just because $1.60 > 1.45$?",
      "choices": [
        "Because any project with $B/C > 1.0$ must always be rejected as over-budget.",
        "Because Benefit-Cost Ratio can only be used for private companies, never public projects.",
        "Because the larger-cost project always wins regardless of benefits.",
        "Because mutually exclusive alternatives require an **incremental** ratio $\\Delta B / \\Delta C \\ge 1.0$ on the extra ₱8M investment."
      ],
      "answerIndex": 3,
      "solution": "Check the numbers: Plan A yields $B_A = 1.60(10) = \\text{₱16.0M}$ (net benefit ₱6.0M). Plan B yields $B_B = 1.45(18) = \\text{₱26.1M}$ (net benefit ₱8.1M). The **incremental** $B/C$ on the extra ₱8M is $\\Delta B / \\Delta C = (26.1 - 16.0)/(18 - 10) = 10.1 / 8.0 = 1.26 \\ge 1.0$—so **Plan B is actually superior** even though its standalone $B/C$ is lower!",
      "calculatorTip": "Same rule applies to BOTH **B/C Ratio** and **IRR**: never rank mutually exclusive projects by standalone ratio—always test the increment!",
      "trap": "Picking the highest standalone $B/C$ ratio (or highest standalone IRR) is one of the top traps in Engineering Economics 2.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Evaluation",
        "Benefit-Cost Ratio"
      ]
    },
    {
      "id": "econ-22",
      "number": 22,
      "subtopic": "Replacement & Sunk Cost",
      "category": "Concept/Twist",
      "twistType": "Sunk-Cost Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An existing industrial motor (the Defender) was purchased 4 years ago for **₱180,000**, currently has a **book value of ₱70,000**, and can be sold on the open market today for **₱45,000**. In a replacement analysis comparing the Defender against a new high-efficiency motor, what initial capital cost should be assigned to keeping the Defender today?",
      "choices": [
        "₱180,000 (original purchase price)",
        "₱70,000 (current accounting book value)",
        "₱45,000 (current market / trade-in value)",
        "₱25,000 (book value minus market value)"
      ],
      "answerIndex": 2,
      "solution": "Under the outsider (opportunity-cost) viewpoint, keeping the Defender means giving up the **₱45,000** you could receive by selling it today—so **₱45,000** is the Defender's true present cost. The original ₱180,000 and the ₱25,000 gap between book value (₱70,000) and market value (₱45,000) are past **sunk costs** and must NOT distort future economic decisions.",
      "calculatorTip": "Replacement golden rule: Defender first cost = **current market value** (plus any immediate overhaul needed). Ignore old purchase price and book value (except for tax effects).",
      "trap": "Choice B (₱70,000) uses accounting book value instead of market value; Choice D (₱25,000) mistakes the sunk loss for the capital cost.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Evaluation",
        "Replacement & Sunk Cost"
      ]
    },
    {
      "id": "econ-23",
      "number": 23,
      "subtopic": "Financial Ratios",
      "category": "Engineering Application",
      "twistType": "Quick vs. Current Ratio Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An electrical contracting company's balance sheet shows: **Cash = ₱400,000**, **Accounts Receivable = ₱350,000**, **Wire & Conduit Inventory = ₱550,000**, and **Current Liabilities = ₱500,000**. What is the firm's **Acid-Test (Quick) Ratio**?",
      "choices": [
        "$2.60$",
        "$1.50$",
        "$0.80$",
        "$1.90$"
      ],
      "answerIndex": 1,
      "solution": "The **Acid-Test (Quick) Ratio** measures immediate liquidity by **excluding inventory** from current assets: $$\\text{Acid-Test Ratio} = \\frac{\\text{Cash} + \\text{Receivables}}{\\text{Current Liabilities}} = \\frac{400{,}000 + 350{,}000}{500{,}000} = \\frac{750{,}000}{500{,}000} = 1.50$$",
      "calculatorTip": "Press `(400 + 350) ÷ 500 = 1.50`. Remember: Current Ratio includes inventory (`2.60`), Quick/Acid-Test strips inventory out (`1.50`).",
      "trap": "Choice A ($2.60$) computes the **Current Ratio** by accidentally including ₱550,000 of inventory; Choice C ($0.80$) leaves out Accounts Receivable.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Bonds & Finance",
        "Financial Ratios"
      ]
    },
    {
      "id": "econ-24",
      "number": 24,
      "subtopic": "Market Structures",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A regional power grid has **only one** authorized electricity buyer (the sole grid utility), while dozens of independent solar and wind plants compete to sell power to it. What market structure does this describe?",
      "choices": [
        "Monopsony",
        "Monopoly",
        "Oligopoly",
        "Duopoly"
      ],
      "answerIndex": 0,
      "solution": "**Monopsony** = **one buyer**, many sellers (from Greek 'opsōnia', meaning purchase). By contrast, **Monopoly** = one seller, many buyers; **Oligopoly** = a few dominant sellers; **Duopoly** = exactly two sellers.",
      "calculatorTip": "Spelling hook: Mono**p**o**l**y $\\to$ **s**e**ll**er (`-poly`); Mono**ps**ony $\\to$ **s**hopper / buyer (`-psony`).",
      "trap": "Choice B (Monopoly) is the mirror-image trap—1 seller instead of 1 buyer.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Economics Concepts",
        "Market Structures"
      ]
    },
    {
      "id": "econ-25",
      "number": 25,
      "subtopic": "Elasticity",
      "category": "Concept/Twist",
      "twistType": "Revenue-Direction Twist",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Residential electricity is a daily necessity with **price-inelastic demand** ($|E_d| < 1$). If a distribution utility implements a small $5\\%$ tariff increase, what happens to the utility's **total revenue**?",
      "choices": [
        "Total revenue decreases because higher price always lowers revenue.",
        "Total revenue stays strictly unchanged.",
        "Total revenue drops to zero.",
        "Total revenue increases because the percentage drop in kWh demand is smaller than the $5\\%$ price increase."
      ],
      "answerIndex": 3,
      "solution": "Price elasticity is $|E_d| = \\dfrac{\\%\\Delta Q}{\\%\\Delta P}$. When demand is **inelastic** ($|E_d| < 1$), a $5\\%$ rise in price $P$ causes a **less-than-$5\\%$** drop in quantity $Q$ (for example, $-2\\%$). Since Revenue $= P \\times Q$, the gain in price outweighs the tiny drop in consumption, so **total revenue increases**.",
      "calculatorTip": "Quick rule: **Inelastic** ($|E_d| < 1$) $\\to$ Price and Revenue move in the **SAME** direction; **Elastic** ($|E_d| > 1$) $\\to$ **OPPOSITE** directions.",
      "trap": "Choice A describes **elastic** demand (luxuries with close substitutes), not inelastic necessities like electricity.",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Economics Concepts",
        "Elasticity"
      ]
    }
  ],
  "codes": {
    "Engineering Economics 1": "ESAS 06",
    "Engineering Economics 2": "ESAS 07"
  },
  "mockExam": "Weekly Exam 5 · Sat, Dec 12"
});
