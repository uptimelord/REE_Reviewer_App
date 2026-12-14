window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_esas_econ",
  "title": "ESAS Wave 2: Engineering Economics Decisions & Analysis",
  "shortTitle": "ESAS Wave 2: Eng Econ",
  "subject": "ESAS",
  "prcTopic": "I. Engineering Economics",
  "weekTag": "Wave 2 Mastery · ESAS",
  "recommendedMinutes": 160,
  "description": "145 original, Python-verified ESAS Engineering Economics items (109 Concept/Twist, 36 Computation) emphasizing PW/AW/FW/IRR/ERR/B-C conflicts, incremental ROR, mutually exclusive vs independent projects, SL/SYD/DDB/MACRS after-tax effects, inflation, replacement, breakeven, sensitivity/risk, bonds, ratios, and April 2026 board leads.",
  "codes": {
    "Engineering Economics 1": "ESAS 06",
    "Engineering Economics 2": "ESAS 07"
  },
  "questions": [
    {
      "id": "w2ec-001",
      "number": 1,
      "subtopic": "Compound Interest",
      "category": "Computation",
      "twistType": "Semi-Annual Compounding",
      "sourceTag": "April 2026 Board Lead",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Compound Interest"
      ],
      "prompt": "An electrical engineer invests **₱12,000** in a cooperative bond earning **$9\\%$ nominal annual interest compounded semi-annually**. What is the accumulated future amount after **$12$ years**?",
      "choices": [
        "₱33,751.98",
        "₱20,350.58",
        "₱34,512.17",
        "₱24,960.00"
      ],
      "answerIndex": 2,
      "solution": "With semi-annual compounding ($m = 2$), the periodic rate is $i = 9\\%/2 = 4.5\\%$ and the total number of compounding periods is $n = 12 \\times 2 = 24$. Thus $F = 12{,}000(1.045)^{24} = \\text{₱34,512.17}$. The ₱33,751.98 distractor uses annual compounding ($9\\%$ for $12$ years); ₱24,960.00 uses simple interest; ₱20,350.58 halves the rate to $4.5\\%$ without doubling $n$ to $24$.",
      "calculatorTip": "Always convert both rate ($r/m$) and periods ($m \\times t$) together before pressing `y^x`.",
      "trap": "Halving the rate to 4.5% while leaving n = 12 gives half the true compounding horizon."
    },
    {
      "id": "w2ec-002",
      "number": 2,
      "subtopic": "Ordinary Annuity",
      "category": "Computation",
      "twistType": "Quarterly Annuity PV",
      "sourceTag": "April 2026 Board Lead",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Ordinary Annuity"
      ],
      "prompt": "How much must you deposit today at **$12\\%$ nominal interest compounded quarterly** to withdraw **₱1,500 at the end of every quarter for $10$ years**?",
      "choices": [
        "₱113,101.89",
        "₱34,672.16",
        "₱12,795.30",
        "₱33,901.34"
      ],
      "answerIndex": 1,
      "solution": "The quarterly rate is $i = 12\\%/4 = 3\\%$ and total quarters are $n = 10 \\times 4 = 40$. Present worth: $P = 1{,}500\\left[\\frac{1 - (1.03)^{-40}}{0.03}\\right] = \\text{₱34,672.16}$. The ₱33,901.34 distractor lumps payments into ₱6,000/yr at $12\\%$ annual; ₱113,101.89 computes future worth $(F/A)$ instead of present worth; ₱12,795.30 forgets to multiply $10$ years by $4$ quarters.",
      "calculatorTip": "Check `i = 0.03`, `n = 40`, and verify $P < 1500 \\times 40 = 60{,}000$.",
      "trap": "Using F/A instead of P/A gives a six-figure future sum instead of today's deposit."
    },
    {
      "id": "w2ec-003",
      "number": 3,
      "subtopic": "Interest Factors",
      "category": "Concept/Twist",
      "twistType": "Factor Name Identification",
      "sourceTag": "April 2026 Board Lead",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Interest Factors"
      ],
      "prompt": "In engineering economy notation, what is the standard name of the single-payment factor $(1 + i)^n$, and what cash-flow operation does it perform?",
      "choices": [
        "Single-Payment Compound Amount Factor; converts a present sum $P$ to a future sum $F$",
        "Single-Payment Present Worth Factor; discounts a future sum $F$ back to time $t = 0$",
        "Uniform Series Capital Recovery Factor; spreads an initial cost $P$ into equal payments $A$",
        "Uniform Series Sinking Fund Factor; finds a periodic deposit $A$ needed for a future sum $F$"
      ],
      "answerIndex": 0,
      "solution": "The factor $(F/P, i, n) = (1 + i)^n$ is the **Single-Payment Compound Amount Factor**, multiplying $P$ to obtain $F = P(1+i)^n$. Present Worth uses $(1+i)^{-n}$; Sinking Fund uses $i/[(1+i)^n - 1]$; Capital Recovery uses $i(1+i)^n/[(1+i)^n - 1]$.",
      "calculatorTip": "Read `(F/P, i, n)` as 'Find F given P'—since F is larger than P for $i>0$, the factor must be $(1+i)^n > 1$.",
      "trap": "Do not confuse $(1+i)^n$ (Compound Amount) with $(1+i)^{-n}$ (Present Worth)."
    },
    {
      "id": "w2ec-004",
      "number": 4,
      "subtopic": "Nominal vs Effective Rates",
      "category": "Concept/Twist",
      "twistType": "Compounding Frequency Effect",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Nominal vs Effective Rates"
      ],
      "prompt": "Two banks advertise a **$10\\%$ nominal annual loan rate**: Bank X compounds **monthly**, whereas Bank Y compounds **continuously**. Which statement accurately compares their effective annual interest rates ($i_{\\text{eff}}$)?",
      "choices": [
        "Both banks charge an identical $10.00\\%$ effective annual rate because their stated nominal rates are equal",
        "Bank Y's $i_{\\text{eff}}$ grows without bound above $100\\%$ as compounding periods approach infinity",
        "Bank X's $i_{\\text{eff}}$ exceeds Bank Y's, because discrete monthly compounding adds 12 distinct interest charges per year",
        "Bank Y's $i_{\\text{eff}}$ ($10.52\\%$) exceeds Bank X's ($10.47\\%$), because continuous compounding is the upper limit"
      ],
      "answerIndex": 3,
      "solution": "For $r = 10\\%$, monthly compounding gives $(1 + 0.10/12)^{12} - 1 = 10.471\\%$, while continuous compounding gives $e^{0.10} - 1 = 10.517\\%$. Thus $i_{\\text{eff}}$ increases monotonically with $m$ and converges to $e^r - 1$, refuting claims that monthly beats continuous, that they are equal, or that continuous compounding diverges.",
      "calculatorTip": "Quick check: `e^0.10 - 1 = 0.10517` vs `(1 + 0.10/12)^12 - 1 = 0.10471`.",
      "trap": "Continuous compounding yields the maximum effective rate for a given nominal rate, never infinity."
    },
    {
      "id": "w2ec-005",
      "number": 5,
      "subtopic": "Simple vs Compound Interest",
      "category": "Concept/Twist",
      "twistType": "Short-Term vs Long-Term Crossover",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Simple vs Compound Interest"
      ],
      "prompt": "Suppose ₱10,000 is invested at **$8\\%$ simple interest** versus **$8\\%$ annual compound interest**. For what time horizon $t > 0$ does simple interest yield **strictly more** than compound interest?",
      "choices": [
        "Never, because compound interest is strictly greater than simple interest for all $t > 0$",
        "For $0 < t < 1$ year",
        "For all $t > 1$ year, because linear growth outpaces exponential growth at $8\\%$",
        "Only at $t = 1$ year, where compound interest falls behind simple interest by $r^2$"
      ],
      "answerIndex": 1,
      "solution": "At $t = 0$ and $t = 1$, $1 + rt = (1+r)^t$. Because $(1+r)^t$ is strictly convex, the secant line $1 + rt$ lies **above** $(1+r)^t$ for $0 < t < 1$ (e.g., at $t=0.5$, $1.04 > \\sqrt{1.08} = 1.03923$). For $t > 1$, compound interest strictly dominates.",
      "calculatorTip": "Test $t = 0.5$: simple gives $1.04$, compound gives $1.08^{0.5} = 1.0392$.",
      "trap": "Students assume compound always beats simple for any $t > 0$; fractional years ($0 < t < 1$) reverse it!"
    },
    {
      "id": "w2ec-006",
      "number": 6,
      "subtopic": "Payment-Compounding Mismatch",
      "category": "Computation",
      "twistType": "Sub-Period Effective Rate",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Payment-Compounding Mismatch"
      ],
      "prompt": "A contractor deposits **₱5,000 every quarter** for **$2$ years** ($8$ deposits) into an account paying **$12\\%$ nominal interest compounded monthly**. What is the balance immediately after the 8th deposit?",
      "choices": [
        "₱44,509.20",
        "₱44,461.68",
        "₱42,400.00",
        "₱134,867.32"
      ],
      "answerIndex": 0,
      "solution": "Each quarter contains $3$ months at $1\\%$/month, so the effective quarterly rate is $i_q = (1.01)^3 - 1 = 3.0301\\%$. For $n = 8$ deposits, $F = 5{,}000\\left[\\frac{(1.030301)^8 - 1}{0.030301}\\right] = \\text{₱44,509.20}$. Using $3\\%$ quarterly gives ₱44,461.68; treating ₱5,000 as monthly for $24$ months gives ₱134,867.32; lumping into ₱20,000/yr gives ₱42,400.00.",
      "calculatorTip": "Compute `i_pay = (1 + r/m)^(m/p) - 1` first, then run $F/A$ with `n = p * years`.",
      "trap": "Dividing $12\\%$ by $4$ ignores monthly compounding inside each quarter."
    },
    {
      "id": "w2ec-007",
      "number": 7,
      "subtopic": "Annuity Due",
      "category": "Concept/Twist",
      "twistType": "Beginning-of-Period Shift",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Annuity Due"
      ],
      "prompt": "An equipment lease requires $n$ equal annual payments of $A$ at the **beginning** of each year (annuity due) instead of the **end** of each year (ordinary annuity) at interest rate $i > 0$. How do its present worth $P_{\\text{due}}$ and future worth $F_{\\text{due}}$ at $t = n$ relate to the ordinary annuity values $P_{\\text{ord}}$ and $F_{\\text{ord}}$?",
      "choices": [
        "$P_{\\text{due}} = P_{\\text{ord}} + A$, while $F_{\\text{due}} = F_{\\text{ord}} - A$",
        "Both $P_{\\text{due}} = P_{\\text{ord}}/(1+i)$ and $F_{\\text{due}} = F_{\\text{ord}}/(1+i)$",
        "$P_{\\text{due}} = P_{\\text{ord}}(1+i)$, whereas $F_{\\text{due}} = F_{\\text{ord}}/(1+i)$",
        "Both $P_{\\text{due}} = P_{\\text{ord}}(1+i)$ and $F_{\\text{due}} = F_{\\text{ord}}(1+i)$"
      ],
      "answerIndex": 3,
      "solution": "Every cash flow in an annuity due occurs exactly **one period earlier** than in an ordinary annuity. Moving every payment one period earlier multiplies both $P$ and $F$ by $(1 + i)$. Dividing by $(1+i)$ moves cash flows later, and adding $A$ omits the final-payment shift.",
      "calculatorTip": "Earlier cash flows are always worth $(1+i)$ more at BOTH $t=0$ and $t=n$.",
      "trap": "Do not multiply $P$ by $(1+i)$ and divide $F$ by $(1+i)$—both scale up by $(1+i)$."
    },
    {
      "id": "w2ec-008",
      "number": 8,
      "subtopic": "Deferred Annuity",
      "category": "Concept/Twist",
      "twistType": "One-Period-Before-First-Payment Rule",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Deferred Annuity"
      ],
      "prompt": "A substation maintenance contract pays **$A = \\text{₱50,000}$ per year** for $5$ years, with the **first payment occurring at the end of Year 4** ($t = 4, 5, 6, 7, 8$). When you apply $(P/A, i, 5)$, at which point in time does that factor place the equivalent lump sum?",
      "choices": [
        "At $t = 3$ (one period before the first payment), requiring $(P/F, i, 3)$ to reach $t = 0$",
        "At $t = 0$ directly, because $(P/A, i, 5)$ always discounts to the present origin",
        "At $t = 4$ (the exact date of the first payment), requiring $(P/F, i, 4)$ to reach $t = 0$",
        "At $t = 5$, because there are $5$ payments in the uniform series"
      ],
      "answerIndex": 0,
      "solution": "The ordinary annuity factor $(P/A, i, n)$ ALWAYS places the equivalent single sum **one period before the first payment**. With the first payment at $t = 4$, $(P/A, i, 5)$ lands at $t = 3$, so you must discount $3$ years back to $t = 0$ via $(P/F, i, 3)$. Discounting by $4$ years understates $P$; failing to discount overstates $P$.",
      "calculatorTip": "Draw a quick timeline: if first $A$ is at $t = k$, $(P/A, i, n)$ lands at $t = k - 1$.",
      "trap": "Discounting by $k = 4$ instead of $k - 1 = 3$ is the #1 deferred-annuity error."
    },
    {
      "id": "w2ec-009",
      "number": 9,
      "subtopic": "Arithmetic Gradient",
      "category": "Computation",
      "twistType": "Base + Gradient Decomposition",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Arithmetic Gradient"
      ],
      "prompt": "A pump's annual maintenance cost is **₱20,000 at the end of Year 1** and increases by **₱3,000 each year** thereafter through Year 6 (so Year 6 is ₱35,000). At $i = 10\\%$ per year, what is the **present worth** of these 6 maintenance costs?",
      "choices": [
        "₱116,157.73",
        "₱87,105.21",
        "₱29,052.51",
        "₱58,052.70"
      ],
      "answerIndex": 0,
      "solution": "Split the series into a uniform base $A_1 = \\text{₱20,000}$ plus an increasing gradient $G = \\text{₱3,000}$ over $n = 6$ years at $i = 10\\%$. Using $(P/A,10\\%,6) = 4.3553$ and $(P/G,10\\%,6) = 9.6842$: $P = 20{,}000(4.3553) + 3{,}000(9.6842) = \\text{₱116,157.73}$. The ₱87,105.21 distractor omits the gradient; ₱58,052.70 subtracts the gradient; ₱29,052.51 omits the base annuity.",
      "calculatorTip": "Check Year 1: $A_1 + 0\\cdot G = 20{,}000$, so $n = 6$ includes the zero-gradient Year 1 term.",
      "trap": "Never use $n = 5$ for $(P/G)$—the standard $(P/G, i, n)$ formula already assumes $0\\cdot G$ at Year 1."
    },
    {
      "id": "w2ec-010",
      "number": 10,
      "subtopic": "Geometric Gradient",
      "category": "Concept/Twist",
      "twistType": "Singularity Case g = i",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Geometric Gradient"
      ],
      "prompt": "In a geometric gradient cash flow where each payment grows at rate $g$ per period ($A_k = A_1(1+g)^{k-1}$), the standard present worth formula has $(i - g)$ in the denominator. What is the exact present worth when **$g = i$**?",
      "choices": [
        "$P = n A_1$, because growth and discounting cancel out completely at $t = 0$",
        "$P = 0$, because the numerator $1 - (1+g)^n(1+i)^{-n}$ vanishes faster than $i - g$",
        "$P = \\dfrac{n A_1}{1 + i}$",
        "$P = \\infty$, because dividing by $i - g = 0$ makes the present worth diverge"
      ],
      "answerIndex": 2,
      "solution": "When $g = i$, each term $A_1(1+g)^{k-1}/(1+i)^k$ simplifies to $A_1/(1+i)$ for every $k = 1, \\dots, n$. Summing $n$ identical terms yields $P = \\frac{n A_1}{1 + i}$. It neither diverges nor vanishes, and $n A_1$ forgets the single $(1+i)$ discount on $A_1$ at $t = 1$.",
      "calculatorTip": "Just plug $g = i$ into each term: $A_1/(1+i) + A_1/(1+i) + \\dots = n A_1/(1+i)$.",
      "trap": "Do not forget the $(1+i)$ denominator—only $(1+g)^{k-1}$ and $(1+i)^{k-1}$ cancel, leaving one $(1+i)$."
    },
    {
      "id": "w2ec-011",
      "number": 11,
      "subtopic": "Capitalized Cost",
      "category": "Concept/Twist",
      "twistType": "Infinite-Life Endowment",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capitalized Cost"
      ],
      "prompt": "For a public bridge or dam assumed to have an **infinite life** ($n \\to \\infty$), what does its **capitalized cost** represent, and how is a recurring overhaul cost $R$ every $k$ years incorporated?",
      "choices": [
        "Perpetual service PW: $CC = P_0 + \\frac{A}{i} + \\frac{R}{(1+i)^k - 1}$",
        "The future worth after 100 years: $CC = P_0(1+i)^{100} + A(F/A, i, 100)$",
        "The annual equivalent cost divided by $k$: $CC = \\frac{P_0 i + A}{k}$",
        "The sum of initial cost and un-discounted future overhauls: $CC = P_0 + R$"
      ],
      "answerIndex": 0,
      "solution": "Capitalized cost is the **present worth** at $t = 0$ needed to fund an asset forever at interest rate $i$. Initial cost $P_0$ is at $t=0$, annual O&M $A$ has perpetuity $A/i$, and periodic overhaul $R$ every $k$ years converts to an annual series $R(A/F, i, k)$ divided by $i$, giving $R/[(1+i)^k - 1]$.",
      "calculatorTip": "Remember: convert periodic $R$ to annual `A = R(A/F, i, k)`, then divide by `i`.",
      "trap": "Do not divide $R$ directly by $i$ without first spreading $R$ over $k$ years via $(A/F, i, k)$."
    },
    {
      "id": "w2ec-012",
      "number": 12,
      "subtopic": "Capitalized Cost",
      "category": "Computation",
      "twistType": "Perpetual Renewal Trap",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capitalized Cost"
      ],
      "prompt": "A flood-control pumping station costs **₱5,000,000** initially, requires **₱120,000/year** for routine O&M, and needs a **₱800,000** turbine overhaul **every $5$ years** forever. At $i = 8\\%$, what is its **capitalized cost**?",
      "choices": [
        "₱3,204,564.55",
        "₱16,500,000.00",
        "₱8,500,000.00",
        "₱8,204,564.55"
      ],
      "answerIndex": 3,
      "solution": "Capitalized cost is $CC = 5{,}000{,}000 + \\frac{120{,}000}{0.08} + \\frac{800{,}000}{(1.08)^5 - 1} = 5{,}000{,}000 + 1{,}500{,}000 + 1{,}704{,}551.83 = \\text{₱8,204,564.55}$. Dividing ₱800,000 by $0.08$ assumes annual overhauls (₱16,500,000.00); omitting ₱5,000,000 gives ₱3,204,564.55; dividing by $5 \\times 0.08$ ignores compounding in $(A/F, 8\\%, 5)$ (₱8,500,000.00).",
      "calculatorTip": "Compute `800000 ÷ (1.08^5 - 1) = 1,704,551.83`, then add `5,000,000 + 1,500,000`.",
      "trap": "Dividing a 5-year cost by $5i$ instead of $(1+i)^5 - 1$ overstates its capitalized cost."
    },
    {
      "id": "w2ec-013",
      "number": 13,
      "subtopic": "Compound Interest",
      "category": "Concept/Twist",
      "twistType": "Rule of 72 Accuracy",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Compound Interest"
      ],
      "prompt": "Under the **Rule of 72**, an investment at $9\\%$ annual compound interest doubles in roughly $72/9 = 8$ years. Why does the exact doubling time $n = \\ln(2)/\\ln(1+i)$ differ slightly from $72/r\\%$, and when is the Rule of 72 most accurate?",
      "choices": [
        "Because $\\ln(2) = 0.72$ exactly, so any discrepancy comes solely from leap-year day counts",
        "Because the Rule of 72 applies only to continuous compounding, where $e^{rt} = 2$ gives $t = 72/r\\%$",
        "Because the Rule of 72 was derived for simple interest, where $1 + rt = 2$ gives $t = 100/r\\%$",
        "$\\ln(1+i) \\approx i$ for small $i$ with $\\ln 2 \\approx 0.693$, making 72 accurate near $6\\%$–$10\\%$"
      ],
      "answerIndex": 3,
      "solution": "Exact discrete doubling is $n = \\frac{\\ln 2}{\\ln(1+i)}$. Since $\\ln 2 \\approx 0.6931$, continuous compounding gives $69.3/r\\%$. For discrete annual compounding around $8\\%$, $\\ln(1.08) \\approx 0.07696$ and $0.6931/0.07696 \\approx 9.006$ years ($72/8 = 9$). Simple interest requires $100/r\\%$.",
      "calculatorTip": "Exact doubling: `ln(2) / ln(1 + i)`—at $i = 9\\%$, `ln(2)/ln(1.09) = 8.04` years.",
      "trap": "Do not confuse Rule of 72 (compound) with $100/r\\%$ (simple interest doubling)."
    },
    {
      "id": "w2ec-014",
      "number": 14,
      "subtopic": "Simple Interest",
      "category": "Concept/Twist",
      "twistType": "Ordinary vs Exact Interest Ratio",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Simple Interest"
      ],
      "prompt": "For the same principal $P$, rate $r$, and exact day count $d$ in a **non-leap year**, what is the exact ratio of **ordinary (Banker's) simple interest** $I_o$ to **exact simple interest** $I_e$?",
      "choices": [
        "$I_o / I_e = 72 / 73 \\approx 0.98630$, so exact interest is always higher",
        "$I_o / I_e = 73 / 72 \\approx 1.01389$ ($1.39\\%$ higher)",
        "$I_o / I_e = 365 / 360$, which depends on the interest rate $r$",
        "$I_o / I_e = 1.0000$, because both use the same annual rate $r$"
      ],
      "answerIndex": 1,
      "solution": "Ordinary interest divides by $360$ while exact interest (non-leap year) divides by $365$: $\\frac{I_o}{I_e} = \\frac{P r (d/360)}{P r (d/365)} = \\frac{365}{360} = \\frac{73}{72} \\approx 1.01389$. Smaller denominator means larger interest for the lender.",
      "calculatorTip": "Mnemonic: **O**rdinary uses **360** (smaller denominator $\\implies$ **bigger** interest for the bank).",
      "trap": "Dividing by 360 gives a larger fraction than dividing by 365, never smaller."
    },
    {
      "id": "w2ec-015",
      "number": 15,
      "subtopic": "Simple Interest",
      "category": "Computation",
      "twistType": "Ordinary vs Exact Difference",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Simple Interest"
      ],
      "prompt": "A ₱60,000 note at **$8\\%$** runs from **February 10, 2025 to May 15, 2025** ($95$ days). How much **more** interest is charged under **ordinary (Banker's) simple interest** than under **exact simple interest**?",
      "choices": [
        "₱1,266.67",
        "₱17.35",
        "₱20.77",
        "₱1,249.32"
      ],
      "answerIndex": 1,
      "solution": "2025 is not a leap year ($365$ days). Ordinary interest: $I_o = 60{,}000(0.08)(95/360) = \\text{₱1,266.67}$. Exact interest: $I_e = 60{,}000(0.08)(95/365) = \\text{₱1,249.32}$. Difference: $I_o - I_e = \\text{₱17.35}$. Using $366$ days gives ₱20.77; ₱1,266.67 and ₱1,249.32 are the individual interest amounts rather than the difference.",
      "calculatorTip": "Check `2025 ÷ 4 = 506.25` (not leap), then compute `60000 × 0.08 × 95 × (1/360 - 1/365)`.",
      "trap": "Always check whether the prompt asks for the interest amount or the difference between ordinary and exact."
    },
    {
      "id": "w2ec-016",
      "number": 16,
      "subtopic": "Cash Flow Conventions",
      "category": "Concept/Twist",
      "twistType": "End-of-Period Convention",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Cash Flow Conventions"
      ],
      "prompt": "Under the standard **end-of-period convention** in engineering economy, when a machine incurs ₱25,000 of electricity expenses spread throughout Year 3, where is that ₱25,000 placed on the cash flow diagram?",
      "choices": [
        "As a single downward arrow of ₱25,000 at $t = 3$",
        "Split equally as ₱12,500 at $t = 2$ and ₱12,500 at $t = 3$",
        "As a single upward arrow of ₱25,000 at $t = 3$",
        "As a single downward arrow of ₱25,000 at $t = 2$ (start of Year 3)"
      ],
      "answerIndex": 0,
      "solution": "By standard end-of-period convention, all operating revenues and costs occurring during Year $k$ are lumped at the **end of Year $k$** ($t = k$). Because electricity expense is a cash **outflow**, it points **downward** at $t = 3$. Placing it at $t = 2$ treats it as an initial/beginning-of-year investment.",
      "calculatorTip": "Year 1 ends at $t=1$, Year 2 ends at $t=2$, Year 3 ends at $t=3$.",
      "trap": "Only initial capital outlay $P$ sits at $t = 0$; operating costs sit at the end of each year."
    },
    {
      "id": "w2ec-017",
      "number": 17,
      "subtopic": "Interest Factors",
      "category": "Concept/Twist",
      "twistType": "Algebraic Factor Identity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Interest Factors"
      ],
      "prompt": "Which exact algebraic identity relates the **Capital Recovery Factor** $(A/P, i, n)$ and the **Sinking Fund Factor** $(A/F, i, n)$ for any $i > 0$ and integer $n \\ge 1$?",
      "choices": [
        "$(A/P, i, n) = (A/F, i, n) \\times (1 + i)$",
        "$(A/P, i, n) = (A/F, i, n) + i$",
        "$(A/P, i, n) = (A/F, i, n) - i$",
        "$(A/P, i, n) = 1 / (A/F, i, n)$"
      ],
      "answerIndex": 1,
      "solution": "Simplifying $\\frac{i(1+i)^n}{(1+i)^n - 1} - \\frac{i}{(1+i)^n - 1} = \\frac{i[(1+i)^n - 1]}{(1+i)^n - 1} = i$, we get $(A/P, i, n) = (A/F, i, n) + i$. Intuitively, recovering a loan $P$ requires setting aside a sinking fund to repay principal plus annual interest $iP$ on the borrowed principal.",
      "calculatorTip": "Test $i = 10\\%, n = 1$: $(A/P) = 1.10$, $(A/F) = 1.00$, difference $= 0.10 = i$.",
      "trap": "Since $(A/P)$ recovers both principal and interest, $(A/P)$ is always larger than $(A/F)$ by $i$."
    },
    {
      "id": "w2ec-018",
      "number": 18,
      "subtopic": "Sinking Fund",
      "category": "Computation",
      "twistType": "Uniform Deposit for Future Goal",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Sinking Fund"
      ],
      "prompt": "A factory wants to accumulate **₱450,000** at the end of **$8$ years** to replace a transformer, by making equal end-of-year deposits into a fund earning **$6\\%$ compounded annually**. What annual deposit is required?",
      "choices": [
        "₱45,466.17",
        "₱72,466.17",
        "₱282,335.57",
        "₱56,250.00"
      ],
      "answerIndex": 0,
      "solution": "Using the Sinking Fund Factor $(A/F, 6\\%, 8) = \\frac{0.06}{(1.06)^8 - 1} = 0.101036$: $A = 450{,}000 \\times 0.101036 = \\text{₱45,466.17}$. Using $(A/P)$ gives ₱72,466.17; dividing $450{,}000/8$ ignores interest (₱56,250.00); ₱282,335.57 is the single lump sum today $(P/F)$.",
      "calculatorTip": "Sinking fund deposit $A$ must be LESS than $450{,}000 / 8 = 56{,}250$ because interest helps!",
      "trap": "Using $(A/P)$ instead of $(A/F)$ gives a payment larger than $450{,}000/8$."
    },
    {
      "id": "w2ec-019",
      "number": 19,
      "subtopic": "Perpetuity",
      "category": "Concept/Twist",
      "twistType": "Deferred Perpetuity Timing",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Perpetuity"
      ],
      "prompt": "A scholarship endowment must pay **₱100,000 every year forever**, with the **first payout occurring at the end of Year 5** ($t = 5, 6, 7, \\dots$). At annual interest rate $i$, what is the required initial deposit at $t = 0$?",
      "choices": [
        "$P_0 = \\dfrac{100{,}000}{i}(1 + i)^{-4}$",
        "$P_0 = \\dfrac{100{,}000}{i}(1 + i)^{-3}$",
        "$P_0 = \\dfrac{100{,}000}{i}$",
        "$P_0 = \\dfrac{100{,}000}{i}(1 + i)^{-5}$"
      ],
      "answerIndex": 0,
      "solution": "A perpetuity $A/i$ values the infinite stream **one period before the first payment**. With the first payment at $t = 5$, $100{,}000/i$ gives the lump sum at **$t = 4$**. Discounting $4$ years back to $t = 0$ multiplies by $(1+i)^{-4}$. Discounting by $(1+i)^{-5}$ assumes the first payment is at $t = 6$.",
      "calculatorTip": "First payment at $t=5 \\implies$ perpetuity lump sum lands at $t=4 \\implies$ discount 4 periods.",
      "trap": "Do not discount by $5$ periods when the first payout is at $t=5$; the perpetuity formula already accounts for 1 period."
    },
    {
      "id": "w2ec-020",
      "number": 20,
      "subtopic": "Bank Discount",
      "category": "Concept/Twist",
      "twistType": "Multi-Year Discount Trap",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Bank Discount"
      ],
      "prompt": "A borrower signs a 1-year promissory note with face value $F$ at a $15\\%$ bank discount rate, receiving proceeds $P = F(1 - d)$. Why is the borrower's effective annual interest rate $i = \\frac{d}{1 - d} = 17.65\\%$ strictly greater than $15\\%$?",
      "choices": [
        "Because $15\\%$ discount applies to $F + P$ rather than to the face value $F$",
        "Because banks compound simple discount monthly rather than annually on promissory notes",
        "Discount $0.15F$ is deducted upfront, leaving only $0.85F$ proceeds",
        "Because the borrower must pay both $15\\%$ discount upfront and another $15\\%$ interest at maturity"
      ],
      "answerIndex": 2,
      "solution": "Interest paid is $I = dF$ over 1 year, while actual cash received is $P = F(1-d)$. Thus $i = \\frac{I}{P} = \\frac{dF}{F(1-d)} = \\frac{d}{1-d} = \\frac{0.15}{0.85} = 17.65\\%$. There is no monthly compounding or double interest charge.",
      "calculatorTip": "Formula: `i = d / (1 - d)` whenever discount is deducted from face value upfront.",
      "trap": "Never treat bank discount rate $d$ as equal to effective interest rate $i$."
    },
    {
      "id": "w2ec-021",
      "number": 21,
      "subtopic": "Continuous Compounding",
      "category": "Computation",
      "twistType": "Effective Annual Rate",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Continuous Compounding"
      ],
      "prompt": "If an investment fund advertises **$9\\%$ nominal annual interest compounded continuously**, what is the **effective annual interest rate** (to two decimal places)?",
      "choices": [
        "$9.38\\%$",
        "$9.42\\%$",
        "$9.31\\%$",
        "$9.20\\%$"
      ],
      "answerIndex": 1,
      "solution": "For continuous compounding, $i_{\\text{eff}} = e^r - 1 = e^{0.09} - 1 = 9.42\\%$. Monthly compounding gives 9.38%; quarterly gives 9.31%; semi-annual gives 9.20%.",
      "calculatorTip": "Press `e^0.09 - 1` and multiply by 100.",
      "trap": "Continuous compounding must be slightly higher than monthly compounding (9.38%)."
    },
    {
      "id": "w2ec-022",
      "number": 22,
      "subtopic": "Economic Equivalence",
      "category": "Concept/Twist",
      "twistType": "Interest-Rate Dependence",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Economic Equivalence"
      ],
      "prompt": "Two cash flow series $X$ and $Y$ have **identical Present Worth** at an interest rate of $i = 10\\%$. Which statement about their equivalence is ALWAYS true?",
      "choices": [
        "Identical FW and AW at $i = 10\\%$, though generally NOT equivalent at $i = 12\\%$",
        "They remain economically equivalent at all interest rates $i > 0$ because their $t=0$ values match",
        "Their Future Worths at $i = 10\\%$ can differ if the cash flows occur in different years",
        "Their undiscounted sums $\\sum CF_t$ must also be equal"
      ],
      "answerIndex": 0,
      "solution": "At a fixed interest rate $i = 10\\%$, $FW = PW(1+i)^n$ and $AW = PW(A/P, i, n)$, so equal $PW$ guarantees equal $FW$ and $AW$ at that same $i$. However, changing $i$ to $12\\%$ weights different years differently, breaking equivalence unless the cash flows are identical in every year.",
      "calculatorTip": "Equivalence is **rate-specific**: PW = FW = AW equivalence holds at the SAME $i$.",
      "trap": "Do not assume equivalence at $10\\%$ carries over to $12\\%$ or to undiscounted totals."
    },
    {
      "id": "w2ec-023",
      "number": 23,
      "subtopic": "PW vs IRR Conflict",
      "category": "Concept/Twist",
      "twistType": "Scale & Timing Conflict",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "PW vs IRR Conflict"
      ],
      "prompt": "Two **mutually exclusive** substation upgrades (same 10-year life, MARR $= 10\\%$) yield: Project A has $PW = \\text{₱1.2M}$ and $\\text{IRR} = 28\\%$; Project B has $PW = \\text{₱2.5M}$ and $\\text{IRR} = 19\\%$. Which project should be selected, and why?",
      "choices": [
        "Select Project B",
        "Select Project A, because its $28\\%$ IRR provides a higher percentage return per peso invested",
        "Select Project A, because IRR always dominates PW when both IRRs exceed the MARR",
        "Select neither, because the PW and IRR rankings contradict each other"
      ],
      "answerIndex": 0,
      "solution": "For **mutually exclusive** projects, standalone IRR can mislead due to **scale differences** (a small project can have high percentage return but small peso profit) and **reinvestment rate assumptions** (IRR assumes intermediate cash flows reinvest at IRR, whereas PW assumes MARR). Maximizing **PW (or AW) at MARR** directly maximizes total wealth.",
      "calculatorTip": "Rule: Mutually exclusive? **Maximize PW/AW at MARR** (or use **Incremental IRR**), never standalone IRR!",
      "trap": "Picking the higher standalone IRR on mutually exclusive projects is the classic scale-error trap."
    },
    {
      "id": "w2ec-024",
      "number": 24,
      "subtopic": "Incremental IRR",
      "category": "Concept/Twist",
      "twistType": "Ordering & Do-Nothing Baseline",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Incremental IRR"
      ],
      "prompt": "When comparing three mutually exclusive alternatives (X: ₱100k, Y: ₱180k, Z: ₱250k) using **Incremental Rate of Return ($\\Delta \\text{IRR}$)** at $\\text{MARR} = 12\\%$, what is the correct procedure?",
      "choices": [
        "Sum the incremental cash flows of X, Y, and Z and check if the combined IRR exceeds $12\\%$",
        "Compare Z directly against X, skipping Y if Y has a lower standalone IRR than X",
        "Order by decreasing standalone IRR; accept whichever project has the highest $\\text{IRR} > 12\\%$",
        "Order by increasing initial cost; test X vs Do-Nothing, then pairwise $\\Delta \\text{IRR}$"
      ],
      "answerIndex": 3,
      "solution": "Incremental ROR requires: (1) sorting alternatives from **lowest to highest initial cost**, (2) verifying the lowest-cost option beats **Do-Nothing** ($\\text{IRR} \\ge \\text{MARR}$), and (3) sequentially testing $\\Delta \\text{IRR}$ of the next-higher-cost challenger against the current **defender**—keeping the challenger only if $\\Delta \\text{IRR} \\ge \\text{MARR}$.",
      "calculatorTip": "Always sort by **initial capital cost (low to high)** before computing $\\Delta CF$.",
      "trap": "Never skip an intermediate alternative just because its standalone IRR looks lower."
    },
    {
      "id": "w2ec-025",
      "number": 25,
      "subtopic": "Incremental IRR",
      "category": "Computation",
      "twistType": "Pairwise Incremental ROR",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Incremental IRR"
      ],
      "prompt": "Two mutually exclusive 5-year projects have cash flows: **Project A** costs ₱100,000 and returns **₱35,000/yr** ($\\text{IRR}_A = 22.1\\%$); **Project B** costs ₱160,000 and returns **₱52,000/yr** ($\\text{IRR}_B = 18.7\\%$). What is the **incremental rate of return $\\Delta \\text{IRR}_{B-A}$** on the extra ₱60,000 investment?",
      "choices": [
        "$12.86\\%$",
        "$22.11\\%$",
        "$18.72\\%$",
        "$28.33\\%$"
      ],
      "answerIndex": 0,
      "solution": "Subtract A from B: $\\Delta P = -\\text{₱60,000}$, $\\Delta A = +\\text{₱17,000/yr}$ for $n = 5$ years. Setting $60{,}000 = 17{,}000(P/A, i, 5) \\implies (P/A, i, 5) = 3.5294$. Solving gives $\\Delta \\text{IRR}_{B-A} = 12.86\\%$. Note 18.72% and 22.11% are standalone IRRs, while $28.33\\%$ is simply $17{,}000/60{,}000$ ignoring the 5-year life.",
      "calculatorTip": "If $\\text{MARR} = 10\\%$, since $\\Delta \\text{IRR} = 12.76\\% > 10\\%$, you pick **B** even though A had the higher standalone IRR!",
      "trap": "Do not subtract standalone IRRs ($22.1\\% - 18.7\\%$)—always difference the cash flows first."
    },
    {
      "id": "w2ec-026",
      "number": 26,
      "subtopic": "Unequal Lives Comparison",
      "category": "Concept/Twist",
      "twistType": "PW vs AW for Unequal Lives",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Unequal Lives Comparison"
      ],
      "prompt": "Machine M1 lasts **4 years** and Machine M2 lasts **6 years**, both with identical annual service capability. If you compare them using **Present Worth (PW)** instead of **Annual Worth (AW / EUAC)**, what must you do to make the PW comparison valid?",
      "choices": [
        "Compare M1's 4-year PW directly against M2's 6-year PW, since PW already accounts for time",
        "Evaluate over the 12-year LCM (repeatability) or a co-terminated study period",
        "Divide M2's 6-year PW by $6$ and compare it to M1's 4-year PW",
        "Multiply M1's 4-year PW by $6/4 = 1.5$ to scale it up to 6 years"
      ],
      "answerIndex": 1,
      "solution": "Comparing PW across unequal lives violates the **equal-service** requirement. Valid methods are: (1) **LCM / repeatability** ($\\text{LCM}(4,6) = 12$ years), (2) a **co-terminated study period** with estimated salvage values, or (3) **AW / EUAC**, which automatically gives the same ranking as LCM-PW under repeatability. Multiplying PW by $6/4$ ignores discounting.",
      "calculatorTip": "Shortcuts: **AW/EUAC** over each machine's own life = **PW** over the **LCM**!",
      "trap": "Never compare raw 4-year PW against raw 6-year PW—the shorter machine will falsely look cheaper."
    },
    {
      "id": "w2ec-027",
      "number": 27,
      "subtopic": "EUAC Comparison",
      "category": "Computation",
      "twistType": "Unequal-Life Annual Worth",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "EUAC Comparison"
      ],
      "prompt": "At $\\text{MARR} = 10\\%$, **Pump A** (4-year life) costs ₱120,000, has ₱18,000/yr O&M, and ₱20,000 salvage; **Pump B** (6-year life) costs ₱165,000, has ₱12,000/yr O&M, and ₱25,000 salvage. What is the **EUAC of Pump B**?",
      "choices": [
        "₱44,145.03/yr",
        "₱49,885.22/yr",
        "₱46,645.03/yr",
        "₱51,547.08/yr"
      ],
      "answerIndex": 2,
      "solution": "For Pump B ($n=6, i=10\\%$): $\\text{EUAC}_B = 165{,}000(A/P,10\\%,6) + 12{,}000 - 25{,}000(A/F,10\\%,6) = 165{,}000(0.22961) + 12{,}000 - 25{,}000(0.12961) = \\text{₱46,645.03/yr}$. (Pump A's EUAC is ₱51,547.08/yr, so B is cheaper.) Subtracting salvage from $P$ before $(A/P)$ gives ₱44,145.03/yr; omitting salvage gives ₱49,885.22/yr.",
      "calculatorTip": "Use `EUAC = P(A/P, i, n) + O&M - S(A/F, i, n)`, or equivalently `(P - S)(A/P, i, n) + iS + O&M`.",
      "trap": "Never apply $(A/P)$ to $(P - S)$ without adding $+ iS$—salvage money is tied up until year $n$!"
    },
    {
      "id": "w2ec-028",
      "number": 28,
      "subtopic": "Capital Recovery",
      "category": "Concept/Twist",
      "twistType": "Equivalent CR Formulas",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capital Recovery"
      ],
      "prompt": "Which expression correctly equals the **annualized capital recovery cost** $CR$ of an asset with first cost $P$, salvage value $S$ at year $n$, and interest rate $i$?",
      "choices": [
        "$(P - S)(A/P, i, n) - i S$",
        "$P(A/F, i, n) - S(A/P, i, n)$",
        "$(P - S)(A/P, i, n) + i S$",
        "$(P - S)(A/F, i, n)$"
      ],
      "answerIndex": 2,
      "solution": "Starting from $CR = P(A/P, i, n) - S(A/F, i, n)$ and substituting $(A/F, i, n) = (A/P, i, n) - i$ gives $CR = P(A/P, i, n) - S[(A/P, i, n) - i] = (P - S)(A/P, i, n) + iS$. Intuitively, $(P-S)$ is depreciated/recovered over $n$ years, while $S$ stays tied up earning/costing annual interest $iS$.",
      "calculatorTip": "Quick sanity check: if $P = S$ (non-depreciating land), $CR$ must equal $iS > 0$, not $0$!",
      "trap": "Omitting $+ iS$ when using $(P - S)(A/P, i, n)$ treats salvage $S$ as if you received it at $t=0$."
    },
    {
      "id": "w2ec-029",
      "number": 29,
      "subtopic": "Multiple IRRs",
      "category": "Concept/Twist",
      "twistType": "Non-Conventional Cash Flows",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Multiple IRRs"
      ],
      "prompt": "A mining/reclamation project has cash flows: $t=0$: $-\\text{₱100k}$; $t=1$: $+\\text{₱230k}$; $t=2$: $-\\text{₱132k}$. How many positive real IRRs can exist, and how should the project be evaluated at $\\text{MARR} = 12\\%$?",
      "choices": [
        "Exactly $1$ IRR, because every engineering project has a unique rate of return",
        "Up to $2$ sign changes ($10\\%, 20\\%$); use PW at MARR or ERR",
        "Three IRRs, one for each year of the project timeline",
        "Zero IRRs, because negative final cash flows make the polynomial unsolvable"
      ],
      "answerIndex": 1,
      "solution": "By **Descartes' Rule of Signs**, a cash flow series with $k$ sign changes can have up to $k$ positive real roots. Here $-100 + 230(1+i)^{-1} - 132(1+i)^{-2} = 0$ factors as $(1+i)^{-1} \\in \\{1/1.1, 1/1.2\\}$, giving **two IRRs ($10\\%$ and $20\\%$)**. Because standard IRR is ambiguous, use **PW at MARR** (here $PW(12\\%) > 0$) or **External Rate of Return (ERR)**.",
      "calculatorTip": "Count sign changes in $CF_0, CF_1, \\dots, CF_n$: $>1$ sign change $\\implies$ potential multiple IRRs!",
      "trap": "Never rely on a single calculator IRR solve when a project has a large end-of-life decommissioning cost."
    },
    {
      "id": "w2ec-030",
      "number": 30,
      "subtopic": "ERR / MIRR",
      "category": "Concept/Twist",
      "twistType": "Reinvestment Rate Assumption",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "ERR / MIRR"
      ],
      "prompt": "Why does the **External Rate of Return (ERR / MIRR)** resolve both the multiple-IRR problem and the unrealistic reinvestment criticism of standard IRR?",
      "choices": [
        "It assumes intermediate inflows are reinvested at the project's own internal rate of return",
        "It forces all negative cash flows to be paid at $t = n$ regardless of when they actually occur",
        "It ignores the time value of money for all cash flows after Year 1",
        "Compounds inflows to $t = n$ at MARR and discounts outflows to $t = 0$"
      ],
      "answerIndex": 3,
      "solution": "Standard IRR mathematically assumes intermediate positive cash flows are reinvested at the **IRR itself** (unrealistic if $\\text{IRR} = 45\\%$). **ERR/MIRR** compounds inflows to $t=n$ at the realistic **MARR** (or external rate $\\epsilon$) and discounts outflows to $t=0$, creating a single-outflow / single-inflow pair with a **unique** rate.",
      "calculatorTip": "Mnemonic: **I**RR reinvests **I**nternally (at IRR); **E**RR reinvests **E**xternally (at MARR).",
      "trap": "If $\\text{IRR} > \\text{MARR}$, then $\\text{MARR} < \\text{ERR} < \\text{IRR}$—ERR always pulls extreme IRRs toward MARR."
    },
    {
      "id": "w2ec-031",
      "number": 31,
      "subtopic": "ERR / MIRR",
      "category": "Computation",
      "twistType": "External Rate of Return",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "ERR / MIRR"
      ],
      "prompt": "An automation project requires **₱50,000** at $t = 0$ and generates end-of-year inflows of **₱20,000** (Yr 1), **₱25,000** (Yr 2), and **₱30,000** (Yr 3). If positive cash flows are reinvested at $\\text{MARR} = 10\\%$, what is the **External Rate of Return (ERR)**?",
      "choices": [
        "$21.65\\%$",
        "$14.47\\%$",
        "$17.78\\%$",
        "$13.06\\%$"
      ],
      "answerIndex": 2,
      "solution": "Compound all inflows to $t = 3$ at $10\\%$: $FW_{\\text{in}} = 20{,}000(1.10)^2 + 25{,}000(1.10)^1 + 30{,}000 = 24{,}200 + 27{,}500 + 30{,}000 = \\text{₱81,700}$. Equate $50{,}000(1 + \\text{ERR})^3 = 81,700 \\implies \\text{ERR} = (1.634)^{1/3} - 1 = 17.78\\%$. Note 21.65% is the standard IRR, 14.47% ignores reinvestment interest, and 13.06% uses $n=4$ instead of $3$.",
      "calculatorTip": "Notice $\\text{MARR} (10\\%) < \\text{ERR} ({err31:.2f}\\%) < \\text{IRR} ({irr31:.2f}\\%)$—a great sanity check!",
      "trap": "Do not discount inflows at 10%—compound inflows forward to $t = n$ at the reinvestment rate."
    },
    {
      "id": "w2ec-032",
      "number": 32,
      "subtopic": "Benefit-Cost Ratio",
      "category": "Concept/Twist",
      "twistType": "Conventional vs Modified B/C",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Benefit-Cost Ratio"
      ],
      "prompt": "In public-works evaluation, **Conventional B/C** is $(B - D)/(I + C_{\\text{O\\&M}})$ while **Modified B/C** is $(B - D - C_{\\text{O\\&M}})/I$, where $B$ = benefits, $D$ = disbenefits, $I$ = initial investment, and $C_{\\text{O\\&M}}$ = operating/maintenance cost. How do these two ratios compare?",
      "choices": [
        "Disbenefits $D$ are added to initial cost $I$ in Conventional B/C rather than subtracted from $B$",
        "Different numerical values, but BOTH give the exact same accept/reject decision",
        "Only Conventional B/C is valid for mutually exclusive projects; Modified B/C violates NPV equivalence",
        "Modified B/C is always smaller than Conventional B/C even when $B/C > 1$"
      ],
      "answerIndex": 1,
      "solution": "Algebraically, $\\frac{B - D}{I + C_{\\text{O\\&M}}} \\ge 1 \\iff B - D \\ge I + C_{\\text{O\\&M}} \\iff \\frac{B - D - C_{\\text{O\\&M}}}{I} \\ge 1$. Moving $C_{\\text{O\\&M}}$ from denominator to numerator changes the **magnitude** of the ratio (raising it when $B/C > 1$ and lowering it when $B/C < 1$), but **never flips** the $B/C = 1$ threshold.",
      "calculatorTip": "Test: $B=150, I=100, C=20$: Conv $= 150/120 = 1.25$; Mod $= 130/100 = 1.30$ (both $> 1$!).",
      "trap": "Never compare one project's Conventional B/C against another project's Modified B/C."
    },
    {
      "id": "w2ec-033",
      "number": 33,
      "subtopic": "Incremental B/C Ratio",
      "category": "Concept/Twist",
      "twistType": "Mutually Exclusive B/C Trap",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Incremental B/C Ratio"
      ],
      "prompt": "Public Project P1 has $PW(\\text{Costs}) = \\text{₱10M}$ and $B/C = 1.80$; mutually exclusive Project P2 has $PW(\\text{Costs}) = \\text{₱16M}$ and $B/C = 1.50$. Why can you NOT simply pick P1 based on its higher $B/C$ ratio?",
      "choices": [
        "Because B/C ratio is only defined for private-sector projects, never public infrastructure",
        "P2's extra ₱6M cost may earn $\\Delta B / \\Delta C > 1.0$, raising net benefits",
        "Because any project with $B/C > 1.0$ should be funded regardless of mutual exclusivity",
        "Because P1's $B/C = 1.80$ automatically implies its incremental $\\Delta B / \\Delta C < 1.0$"
      ],
      "answerIndex": 1,
      "solution": "Here $B_1 = 18\\text{M}$ ($B_1 - C_1 = 8\\text{M}$) and $B_2 = 24\\text{M}$ ($B_2 - C_2 = 8\\text{M}$—or if $B/C_2 = 1.60$, $B_2 - C_2 = 9.6\\text{M}$). Like IRR, standalone $B/C$ ignores **project scale**. You must compute $\\Delta B / \\Delta C = (B_2 - B_1)/(C_2 - C_1)$: if $\\Delta B / \\Delta C \\ge 1.0$, choose the higher-cost P2!",
      "calculatorTip": "Check net benefit $B - C$: P1 gives ₱8M; if $\\Delta B/\\Delta C > 1$, P2 gives even MORE net benefit.",
      "trap": "Maximizing standalone $B/C$ favors tiny projects instead of maximizing net public benefit."
    },
    {
      "id": "w2ec-034",
      "number": 34,
      "subtopic": "Incremental B/C Ratio",
      "category": "Computation",
      "twistType": "Incremental B/C Decision",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Incremental B/C Ratio"
      ],
      "prompt": "Two mutually exclusive flood-mitigation plans have present-worth figures: **Plan 1** has $PW(\\text{Cost}) = \\text{₱200k}$ and $PW(\\text{Benefit}) = \\text{₱300k}$; **Plan 2** has $PW(\\text{Cost}) = \\text{₱320k}$ and $PW(\\text{Benefit}) = \\text{₱450k}$. What is the **incremental $\\Delta B / \\Delta C$** of Plan 2 over Plan 1, and which plan wins?",
      "choices": [
        "$\\Delta B/\\Delta C = 1.25$; select Plan 1 because its standalone $B/C = 1.50$ is higher",
        "$\\Delta B/\\Delta C = 1.41$; select Plan 2 because its standalone $B/C > 1.0$",
        "$\\Delta B/\\Delta C = 0.80$; select Plan 1 because the extra cost is not justified",
        "$\\Delta B/\\Delta C = 1.25$; select Plan 2 because $\\Delta B/\\Delta C > 1.0$"
      ],
      "answerIndex": 3,
      "solution": "Incremental benefit is $\\Delta B = 450\\text{k} - 300\\text{k} = \\text{₱150k}$ and incremental cost is $\\Delta C = 320\\text{k} - 200\\text{k} = \\text{₱120k}$. Thus $\\Delta B / \\Delta C = 150 / 120 = 1.25 > 1.0$, so the extra ₱120k is justified and **Plan 2** wins (net benefit ₱130k vs ₱100k). Standalone $B/C$ ($1.50$ vs $1.41$) is irrelevant once $\\Delta B/\\Delta C > 1$.",
      "calculatorTip": "Quick verify: $B_2 - C_2 = 130\\text{k} > B_1 - C_1 = 100\\text{k}$, confirming Plan 2 wins!",
      "trap": "Never invert $\\Delta B/\\Delta C$ into $\\Delta C/\\Delta B = 0.80$."
    },
    {
      "id": "w2ec-035",
      "number": 35,
      "subtopic": "Payback Period",
      "category": "Concept/Twist",
      "twistType": "Simple vs Discounted Payback",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Payback Period"
      ],
      "prompt": "Why is **simple payback period** considered only a secondary screening metric rather than a reliable primary criterion for engineering investments?",
      "choices": [
        "It always rejects long-lived infrastructure projects even if their MARR is $0\\%$",
        "It penalizes projects with fast early cash inflows relative to back-loaded inflows",
        "It requires knowing the exact salvage value at the end of the project's useful life",
        "Ignores both time value of money and post-payback cash flows"
      ],
      "answerIndex": 3,
      "solution": "Simple payback counts years until cumulative undiscounted inflows recover initial cost, ignoring (1) interest/discounting ($i > 0$) and (2) all profits or decommissioning costs **after** payback. Discounted payback fixes (1) but still ignores (2), so a project with huge Year-10 profit can lose to a short-lived one.",
      "calculatorTip": "Payback measures **liquidity/speed of recovery**, NOT overall profitability.",
      "trap": "Do not assume discounted payback is equivalent to PW—it still ignores post-payback cash flows."
    },
    {
      "id": "w2ec-036",
      "number": 36,
      "subtopic": "Payback Period",
      "category": "Computation",
      "twistType": "Discounted Payback",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Payback Period"
      ],
      "prompt": "An energy-saving VFD costs **₱100,000** today and saves **₱40,000 per year** at the end of each year. At $\\text{MARR} = 10\\%$, what is the **discounted payback period** (continuous interpolation)?",
      "choices": [
        "$3.02\\text{ years}$",
        "$3.50\\text{ years}$",
        "$2.50\\text{ years}$",
        "$2.85\\text{ years}$"
      ],
      "answerIndex": 0,
      "solution": "Set $100{,}000 = 40{,}000\\left[\\frac{1 - (1.10)^{-n}}{0.10}\\right] \\implies 0.25 = 1 - (1.10)^{-n} \\implies (1.10)^{-n} = 0.75 \\implies n = \\frac{-\\ln(0.75)}{\\ln(1.10)} = 3.02\\text{ years}$. Note 2.50 years is the undiscounted simple payback ($100\\text{k}/40\\text{k}$); $2.85$ and $3.50$ miscompute the PV accumulation.",
      "calculatorTip": "Always check: discounted payback ($3.02$ yrs) MUST be longer than simple payback ($2.50$ yrs).",
      "trap": "Never report $P/A = 2.50$ years when the question specifies **discounted** payback at $10\\%$."
    },
    {
      "id": "w2ec-037",
      "number": 37,
      "subtopic": "Project Relationships",
      "category": "Concept/Twist",
      "twistType": "Independent vs Contingent",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Relationships"
      ],
      "prompt": "Suppose Projects X and Y are **independent** (unlimited budget), while Project Z is **contingent** on X (Z cannot be built unless X is built). If $PW(X) = -\\text{₱20k}$, $PW(Y) = +\\text{₱35k}$, and $PW(Z) = +\\text{₱50k}$, which bundle maximizes total PW?",
      "choices": [
        "Accept only Z, because it has the highest individual PW ($+\\text{₱50k}$)",
        "Accept Y and Z only, skipping X to avoid its $-\\text{₱20k}$ loss",
        "Accept X, Y, and Z together",
        "Reject X and Z, and accept only Y, because X has a negative standalone PW"
      ],
      "answerIndex": 2,
      "solution": "Because Z is contingent on X, $\\{X, Z\\}$ is a valid bundle with combined $PW = -20\\text{k} + 50\\text{k} = +\\text{₱30k} > 0$. Since Y is independent with $PW = +\\text{₱35k} > 0$, accepting **{X, Y, Z}** yields total $PW = +\\text{₱65k}$. You cannot take Z without X, and rejecting X+Z leaves ₱30k on the table.",
      "calculatorTip": "Treat a contingent pair $(X \\text{ alone})$ vs $(X + Z)$ as mutually exclusive bundles!",
      "trap": "Do not reject a negative-PW prerequisite X without first checking if $PW(X + Z) > 0$."
    },
    {
      "id": "w2ec-038",
      "number": 38,
      "subtopic": "Capital Rationing",
      "category": "Concept/Twist",
      "twistType": "Divisibility vs Indivisibility",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capital Rationing"
      ],
      "prompt": "Under a strict **capital budget ceiling** with **indivisible** independent projects, why can ranking projects by Profitability Index ($PI = PW/I_0$ or $B/C$) fail to find the optimal portfolio?",
      "choices": [
        "Because Profitability Index ignores the interest rate MARR in its numerator",
        "Because independent projects under a budget constraint become contingent on each other",
        "Lumpiness can leave budget idle, letting a fuller bundle yield higher total PW",
        "Because indivisible projects must always be evaluated using simple payback instead of PW"
      ],
      "answerIndex": 2,
      "solution": "With **indivisible** projects, greedy ranking by $PI$ can leave unused budget (e.g., ₱400k spent out of ₱500k) and miss a bundle that spends all ₱500k for a higher **total PW**. Exact **0-1 integer programming** (or enumerating feasible bundles to maximize $\\sum PW$) is required.",
      "calculatorTip": "Budget constraint + indivisible projects $\\implies$ **maximize total PW** of feasible bundles, not highest single PI.",
      "trap": "Greedy PI ranking is only guaranteed optimal when projects are **divisible** (fractional acceptance allowed)."
    },
    {
      "id": "w2ec-039",
      "number": 39,
      "subtopic": "Capital Rationing",
      "category": "Computation",
      "twistType": "Indivisible Bundle Optimization",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capital Rationing"
      ],
      "prompt": "With a **₱100,000 budget**, four indivisible projects are available: **A** (Cost ₱60k, $PW = \\text{₱25k}$), **B** (Cost ₱50k, $PW = \\text{₱22k}$), **C** (Cost ₱40k, $PW = \\text{₱17k}$), and **D** (Cost ₱30k, $PW = \\text{₱11k}$). Which feasible bundle maximizes **total Present Worth**?",
      "choices": [
        "Bundle B + C (Cost ₱90k, Total $PW = \\text{₱39k}$)",
        "Bundle A + D (Cost ₱90k, Total $PW = \\text{₱36k}$)",
        "Bundle B + D (Cost ₱80k, Total $PW = \\text{₱33k}$)",
        "Bundle A + C (Cost ₱100k, Total $PW = \\text{₱42k}$)"
      ],
      "answerIndex": 3,
      "solution": "Ranking by $PI = PW/\\text{Cost}$ gives B ($0.440$), C ($0.425$), A ($0.417$), D ($0.367$), which greedily picks B + C ($\\text{₱90k}, PW = \\text{₱39k}$). However, **A + C** uses the full ₱100k budget and achieves **$PW = 25\\text{k} + 17\\text{k} = \\text{₱42k}$**, beating B + C, A + D (₱36k), and B + D (₱33k).",
      "calculatorTip": "Check all bundles within budget: $A+C = 60+40 = 100\\text{k}$ gives $25+17 = 42\\text{k}$.",
      "trap": "Do not blindly follow greedy $B/C$ or $PI$ ranking when projects cannot be partially funded."
    },
    {
      "id": "w2ec-040",
      "number": 40,
      "subtopic": "MARR Selection",
      "category": "Concept/Twist",
      "twistType": "Cost of Capital vs Opportunity Cost",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "MARR Selection"
      ],
      "prompt": "How should a firm set its **Minimum Attractive Rate of Return (MARR)** when it has limited capital and numerous profitable investment opportunities?",
      "choices": [
        "Equal to the bank savings deposit rate, regardless of borrowing costs or project risks",
        "At $0\\%$, so that all projects with positive undiscounted cash flows are accepted",
        "At $\\max(\\text{WACC}, \\text{opportunity cost})$ of foregone projects",
        "Equal to the minimum of its borrowing rate and the inflation rate $f$"
      ],
      "answerIndex": 2,
      "solution": "MARR must cover the firm's financing cost (**WACC**) AND the **opportunity cost** of capital (the return of the best rejected project under capital rationing), plus any risk premium. Setting MARR at savings rate or $0\\%$ destroys shareholder value by funding sub-par projects.",
      "calculatorTip": "MARR $\\ge \\max(\\text{WACC}, \\text{Opportunity Cost})$.",
      "trap": "Never set MARR below your borrowing cost (WACC)."
    },
    {
      "id": "w2ec-041",
      "number": 41,
      "subtopic": "FW vs PW Equivalence",
      "category": "Concept/Twist",
      "twistType": "Equal-Life Ranking Invariance",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "FW vs PW Equivalence"
      ],
      "prompt": "When comparing two mutually exclusive projects of **equal $n$-year life** at the same MARR, can **Future Worth (FW)** ever reverse the ranking given by **Present Worth (PW)**?",
      "choices": [
        "Yes, whenever one project has larger cash flows in Year 1 and the other in Year $n$",
        "No, because $FW = PW(1 + \\text{MARR})^n$ is a positive constant multiple of PW",
        "Yes, whenever the MARR exceeds $15\\%$",
        "Yes, if the projects have different initial investment costs"
      ],
      "answerIndex": 1,
      "solution": "Since $(1 + \\text{MARR})^n > 0$ is identical for both equal-life projects, $FW_A > FW_B \\iff PW_A > PW_B$. Similarly, $AW = PW(A/P, i, n)$ preserves the exact same ranking. Ranking reversals only happen with standalone **IRR** or **B/C** ratios, not among PW, FW, and AW.",
      "calculatorTip": "PW, FW, and AW at the same MARR ALWAYS agree on equal-life rankings!",
      "trap": "Do not confuse PW-vs-IRR conflicts with PW-vs-FW (which never conflict)."
    },
    {
      "id": "w2ec-042",
      "number": 42,
      "subtopic": "Revenue vs Service Projects",
      "category": "Concept/Twist",
      "twistType": "Do-Nothing Option Validity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Revenue vs Service Projects"
      ],
      "prompt": "When comparing **service alternatives** (mandatory pollution control or required backup power where revenues are identical and unknown) versus **revenue alternatives**, what is true about the **Do-Nothing** option?",
      "choices": [
        "Excluded for mandatory service projects (lowest EUAC), included for revenue projects",
        "Do-Nothing is required for service alternatives because all costs have negative PW",
        "Do-Nothing is excluded for revenue alternatives so that at least one project is always funded",
        "Both service and revenue alternatives require choosing the project with the highest positive IRR"
      ],
      "answerIndex": 0,
      "solution": "For **service projects** (e.g., legally required safety gear or meeting a fixed load), service must be provided, so Do-Nothing is infeasible and you minimize **EUAC** (or maximize PW of cost, i.e., least negative PW). For **revenue projects**, Do-Nothing ($PW = 0$) is always an option if no alternative meets MARR.",
      "calculatorTip": "Service = must do one (pick **lowest EUAC**); Revenue = optional (must beat **Do-Nothing**, $PW \\ge 0$).",
      "trap": "Never reject all mandatory service alternatives just because their PWs are negative!"
    },
    {
      "id": "w2ec-043",
      "number": 43,
      "subtopic": "Study Period Method",
      "category": "Computation",
      "twistType": "Co-Terminated 4-Year Study Period",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Study Period Method"
      ],
      "prompt": "Using a **4-year co-terminated study period** at $\\text{MARR} = 10\\%$, evaluate **Machine B** (8-year design life) which costs **₱130,000**, has **₱8,000/yr** O&M, and an estimated **market value of ₱55,000 at Year 4**. What is Machine B's **PW** over the 4-year study period?",
      "choices": [
        "$-\\text{₱155,358.92}$",
        "$-\\text{₱104,868.52}$",
        "$-\\text{₱117,793.18}$",
        "$-\\text{₱107,000.00}$"
      ],
      "answerIndex": 2,
      "solution": "Truncate Machine B at Year 4 using its Year-4 market value as terminal salvage: $PW_B = -130{,}000 - 8{,}000(P/A,10\\%,4) + 55{,}000(P/F,10\\%,4) = -130{,}000 - 8{,}000(3.1699) + 55{,}000(0.6830) = -\\text{₱117,793.18}$. Omitting the Year-4 market value gives $-\\text{₱155,358.92}$; $-\\text{₱107,000.00}$ ignores discounting.",
      "calculatorTip": "In a co-terminated study period, always credit the **estimated market value** at the cutoff year!",
      "trap": "Do not use an 8-year machine's Year-8 salvage when truncating at a 4-year study period."
    },
    {
      "id": "w2ec-044",
      "number": 44,
      "subtopic": "Unequal Lives Comparison",
      "category": "Concept/Twist",
      "twistType": "Hidden Repeatability Assumptions",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Unequal Lives Comparison"
      ],
      "prompt": "When comparing a 3-year asset and a 5-year asset over their **15-year LCM**, which hidden assumption must hold for the LCM result to remain realistic?",
      "choices": [
        "The MARR must be recalculated for each 3-year and 5-year sub-cycle",
        "The 5-year asset must be scrapped at Year 3 without any salvage value",
        "Future cycles repeat with identical costs and technology",
        "Inflation must be zero and tax rates must double every 5 years"
      ],
      "answerIndex": 2,
      "solution": "The LCM (repeatability) method assumes each asset is replaced at the end of its life by an **identical** unit with identical cash flows over the 15-year horizon. When rapid technological obsolescence or changing demand invalidates identical replacement, a **short co-terminated study period** is preferred.",
      "calculatorTip": "LCM = **identical clone** replacements; Study Period = **real-world cutoff** with market value.",
      "trap": "If technology is changing fast (e.g., servers/solar inverters), LCM is unrealistic—use a fixed study period."
    },
    {
      "id": "w2ec-045",
      "number": 45,
      "subtopic": "IRR Interpretation",
      "category": "Concept/Twist",
      "twistType": "Borrowing vs Lending Cash Flows",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "IRR Interpretation"
      ],
      "prompt": "A financing cash flow receives **+₱100,000 at $t=0$** and repays **$-\\text{₱115,000}$ at $t=1$**, giving $\\text{IRR} = 15\\%$. If the firm's $\\text{MARR} = 10\\%$, should this financing offer be accepted?",
      "choices": [
        "**No**—for a borrowing flow ($+$ then $-$), $PW > 0$ requires $\\text{IRR} < \\text{MARR}$",
        "**Yes**, because $\\text{IRR} = 15\\% > \\text{MARR} = 10\\%$ always indicates a profitable deal",
        "**No**, because borrowing cash flows have an undefined IRR",
        "**Yes**, because receiving ₱100,000 at $t=0$ guarantees positive liquidity"
      ],
      "answerIndex": 0,
      "solution": "Check $PW(10\\%) = +100{,}000 - 115{,}000/1.10 = -\\text{₱4,545.45} < 0$. Because this is a **borrowing** (loan) cash flow ($+$ upfront, $-$ later), the IRR ($15\\%$) is the **cost of borrowing**, so you want $\\text{IRR} < \\text{MARR}$! The standard rule $\\text{IRR} > \\text{MARR}$ applies ONLY to **lending/investing** ($-$ then $+$).",
      "calculatorTip": "Always check $PW(\\text{MARR})$—it NEVER flips sign convention, even on loans!",
      "trap": "Applying $\\text{IRR} > \\text{MARR}$ blindly to a loan accepts an overpriced $15\\%$ loan when money costs $10\\%$."
    },
    {
      "id": "w2ec-046",
      "number": 46,
      "subtopic": "Incremental IRR",
      "category": "Concept/Twist",
      "twistType": "Rejecting Intermediate Challenger",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Incremental IRR"
      ],
      "prompt": "In an incremental ROR analysis of mutually exclusive projects A ($\\text{₱100k}$), B ($\\text{₱150k}$), and C ($\\text{₱220k}$) at $\\text{MARR} = 12\\%$: A beats Do-Nothing ($\\text{IRR}_A = 18\\%$); $\\Delta \\text{IRR}_{B-A} = 9\\%$; and $\\Delta \\text{IRR}_{C-A} = 15\\%$. Which project wins?",
      "choices": [
        "**Project A**, because B failed against A ($9\\% < 12\\%$), which stops the incremental chain",
        "**Project A**, because its standalone IRR of $18\\%$ exceeds $\\Delta \\text{IRR}_{C-A} = 15\\%$",
        "**Project C**",
        "**Project B**, because C must be compared against B rather than A"
      ],
      "answerIndex": 2,
      "solution": "When B loses to A ($\\Delta \\text{IRR}_{B-A} = 9\\% < 12\\%$), **B is discarded** and **A remains the defender**. Next, C is compared against **A** (not B!). Since $\\Delta \\text{IRR}_{C-A} = 15\\% > 12\\%$, the extra investment from A to C is justified and **C wins**.",
      "calculatorTip": "Eliminated challengers leave the ring; the **current winner** faces the next challenger!",
      "trap": "Never compare C against an already-eliminated project B."
    },
    {
      "id": "w2ec-047",
      "number": 47,
      "subtopic": "Benefit-Cost Ratio",
      "category": "Computation",
      "twistType": "Conventional B/C with Disbenefits",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Benefit-Cost Ratio"
      ],
      "prompt": "A municipal solar microgrid has $PW(\\text{Benefits}) = \\text{₱800k}$, $PW(\\text{Disbenefits}) = \\text{₱90k}$, $PW(\\text{Initial Cost}) = \\text{₱400k}$, and $PW(\\text{O\\&M}) = \\text{₱150k}$. What is its **Conventional B/C ratio**?",
      "choices": [
        "$1.40$",
        "$1.29$",
        "$1.45$",
        "$1.25$"
      ],
      "answerIndex": 1,
      "solution": "In the **Conventional B/C** formula, disbenefits are subtracted from benefits in the numerator while O&M is added to initial cost in the denominator: $B/C = \\frac{800 - 90}{400 + 150} = \\frac{710}{550} = 1.29$. Note 1.40 is the Modified B/C ratio; 1.25 puts disbenefits in the denominator; 1.45 omits disbenefits.",
      "calculatorTip": "Conventional B/C: `(B - D) / (I + O&M)`. Disbenefits $D$ always reduce the numerator!",
      "trap": "Do not add disbenefits $D$ to the denominator—that gives a different ratio ({bc47_wrong_d:.2f})."
    },
    {
      "id": "w2ec-048",
      "number": 48,
      "subtopic": "Capitalized Cost",
      "category": "Concept/Twist",
      "twistType": "Finite vs Infinite Life Comparison",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capitalized Cost"
      ],
      "prompt": "You must compare a **concrete canal** (assumed infinite life, $CC = \\text{₱12M}$) against a **steel pipeline** (20-year life, $PW = \\text{₱4.5M}$) at $\\text{MARR} = 10\\%$. How do you make a valid comparison?",
      "choices": [
        "Compare $CC_{\\text{canal}} = \\text{₱12M}$ directly against $PW_{\\text{pipe}} = \\text{₱4.5M}$ since both are present worths",
        "Compare Annual Worths: $AW_{\\text{canal}} = 12\\text{M}(0.10)$ vs $AW_{\\text{pipe}} = 4.5\\text{M}(A/P, 10\\%, 20)$",
        "Multiply $PW_{\\text{pipe}}$ by $20$ to scale it toward an infinite horizon",
        "Divide $CC_{\\text{canal}}$ by $20$ years to match the pipeline's 20-year life"
      ],
      "answerIndex": 1,
      "solution": "Comparing a 20-year PW to an infinite-life CC violates equal service. Converting both to **Annual Worth (EUAC)**—where infinite life simply uses $AW = CC \\cdot i$—puts both on an equal per-year basis ($1.20\\text{M/yr}$ vs $4.5\\text{M}(0.11746) = \\text{₱0.529M/yr}$, so the pipeline is cheaper).",
      "calculatorTip": "Infinite life AW is effortless: `AW = CC × i`!",
      "trap": "Never compare a finite-life PW directly against an infinite-life Capitalized Cost."
    },
    {
      "id": "w2ec-049",
      "number": 49,
      "subtopic": "Annual Worth",
      "category": "Computation",
      "twistType": "Finite PW to EUAC",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Annual Worth"
      ],
      "prompt": "A 20-year water pipeline has a total present worth of cost $PW = \\text{₱4,500,000}$ at $\\text{MARR} = 10\\%$. What is its **Equivalent Uniform Annual Cost (EUAC)**?",
      "choices": [
        "₱528,568.31/yr",
        "₱1,200,000.00/yr",
        "₱225,000.00/yr",
        "₱78,568.31/yr"
      ],
      "answerIndex": 0,
      "solution": "Convert $PW$ to $EUAC$ using $(A/P, 10\\%, 20) = 0.117460$: $\\text{EUAC} = 4{,}500{,}000 \\times 0.117460 = \\text{₱528,568.31/yr}$. Dividing by $20$ ignores interest (₱225,000.00/yr); using $(A/F)$ gives ₱78,568.31/yr; ₱1,200,000.00/yr is $12\\text{M} \\times 0.10$.",
      "calculatorTip": "Press `4500000 × 0.10 ÷ (1 - 1.10^-20)`.",
      "trap": "Using $(A/F)$ on a present worth $P$ understates EUAC by $iP = \\text{₱450,000/yr}$."
    },
    {
      "id": "w2ec-050",
      "number": 50,
      "subtopic": "PW Sensitivity to MARR",
      "category": "Concept/Twist",
      "twistType": "Cash-Flow Timing & Interest Sensitivity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "PW Sensitivity to MARR"
      ],
      "prompt": "Project Fast pays off heavily in **Year 1**, whereas Project Slow pays off heavily in **Year 10**, though both have equal undiscounted net cash flows. As the **MARR increases**, whose Present Worth drops faster?",
      "choices": [
        "Project Fast's PW drops faster, because early cash flows carry larger exponents",
        "Project Slow's PW increases as MARR increases due to compounding",
        "Project Slow's PW drops much faster",
        "Both PWs drop at the exact same rate because their undiscounted totals are equal"
      ],
      "answerIndex": 2,
      "solution": "Higher MARR penalizes **distant** cash flows exponentially via $(1 + i)^{-10}$ versus $(1 + i)^{-1}$. Therefore, back-loaded projects (Slow) have steeper downward-sloping $PW(i)$ profiles and can lose to front-loaded projects (Fast) above a **crossover Fisher rate**.",
      "calculatorTip": "High MARR favors **early** inflows and **delayed** outflows!",
      "trap": "Do not confuse discounting $(1+i)^{-n}$ with compounding $(1+i)^n$."
    },
    {
      "id": "w2ec-051",
      "number": 51,
      "subtopic": "Incremental Analysis",
      "category": "Concept/Twist",
      "twistType": "Fisher Crossover Rate",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Incremental Analysis"
      ],
      "prompt": "What is the **Fisher intersection (crossover) rate** between two mutually exclusive projects A and B?",
      "choices": [
        "The average of $\\text{IRR}_A$ and $\\text{IRR}_B$",
        "The MARR at which both projects have $B/C = 1.0$",
        "The interest rate where $PW_A(i^*) + PW_B(i^*) = 0$",
        "The rate $i^*$ where $PW_A(i^*) = PW_B(i^*)$"
      ],
      "answerIndex": 3,
      "solution": "Setting $PW_A(i^*) = PW_B(i^*)$ is identical to $PW_{B-A}(i^*) = 0$, which is the exact definition of the **incremental IRR** ($\\Delta \\text{IRR}_{B-A}$). Below $i^*$, the larger/back-loaded project wins; above $i^*$, the smaller/front-loaded project wins.",
      "calculatorTip": "Crossover rate = $\\Delta \\text{IRR}$ where the two $PW(i)$ curves intersect!",
      "trap": "The crossover rate is never the simple average of the two standalone IRRs."
    },
    {
      "id": "w2ec-052",
      "number": 52,
      "subtopic": "Sunk Cost & Past Spending",
      "category": "Concept/Twist",
      "twistType": "Irrelevance of Sunk Costs",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Sunk Cost & Past Spending"
      ],
      "prompt": "An engineering firm has already spent **₱2.0M** developing a custom PLC board that is now obsolete. Spending **₱0.5M** more will finish it and generate **₱0.8M** in net revenue. What should the firm do?",
      "choices": [
        "**Finish it only** if the ₱2.0M can be recovered as a tax credit",
        "**Abandon it**, because sunk costs must be amortized before any new spending",
        "**Abandon it**, because total cost ($\\text{₱2.5M}$) exceeds total revenue ($\\text{₱0.8M}$)",
        "**Finish it**"
      ],
      "answerIndex": 3,
      "solution": "The ₱2.0M already spent cannot be recovered regardless of today's decision—it is a **sunk cost**. Forward-looking incremental analysis compares spending **₱0.5M** to get **₱0.8M** ($+\\text{₱0.3M}$ net gain) versus spending **₱0** to get **₱0**.",
      "calculatorTip": "Only **future, differential** cash flows matter in economic decisions!",
      "trap": "The sunk-cost fallacy tries to recoup past losses instead of maximizing future cash flow."
    },
    {
      "id": "w2ec-053",
      "number": 53,
      "subtopic": "Opportunity Cost",
      "category": "Concept/Twist",
      "twistType": "Idle Warehouse Valuation",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Opportunity Cost"
      ],
      "prompt": "A company plans to install a new switchgear assembly line inside an **existing warehouse** it already owns outright, which could otherwise be rented out for **₱600,000/year**. How should the warehouse be entered into the assembly-line study?",
      "choices": [
        "At the warehouse's original historical purchase price divided by 20 years",
        "As an annual opportunity cost of ₱600,000/yr charged to the line",
        "As a positive benefit of ₱600,000/year because owning avoids rent",
        "At ₱0, because the company already owns the warehouse and pays no cash rent"
      ],
      "answerIndex": 1,
      "solution": "Using the warehouse for the assembly line sacrifices ₱600,000/year in foregone rental income. That foregone cash flow is a real **opportunity cost** of the project. Treating it as ₱0 overstates project profitability; historical purchase price is a sunk cost.",
      "calculatorTip": "Opportunity cost = **best foregone alternative cash flow** of an owned resource.",
      "trap": "Owned resources are NOT free if they have a market rental or resale value!"
    },
    {
      "id": "w2ec-054",
      "number": 54,
      "subtopic": "Working Capital",
      "category": "Concept/Twist",
      "twistType": "Initial Outlay & Recovery",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Working Capital"
      ],
      "prompt": "A manufacturing project requires **₱300,000 in working capital** (raw materials inventory and receivables) at $t = 0$. Assuming inventory is liquidated at the end of Year 5, how is working capital modeled in the cash flow?",
      "choices": [
        "Expensed as a tax-deductible operating cost of ₱60,000/year over 5 years",
        "Ignored completely because working capital is a balance-sheet item, not cash",
        "Outflow at $t = 0$ with no recovery at $t = 5$, like a depreciable asset",
        "$-\\text{₱300k}$ outflow at $t = 0$ and tax-free $+\\text{₱300k}$ at $t = 5$"
      ],
      "answerIndex": 3,
      "solution": "Working capital ties up cash at $t = 0$ ($-\\text{₱300k}$) and is **released back** at project termination ($+\\text{₱300k}$ at $t = 5$). Because it is neither a depreciable asset nor a taxable expense/gain, its recovery at $t = 5$ is **not taxed** (only the time value of tying it up costs money).",
      "calculatorTip": "Working capital: **out** at $t = 0$, **in** at $t = n$ (no depreciation, no tax!).",
      "trap": "Do not depreciate working capital or omit its $t = 0$ cash tie-up."
    },
    {
      "id": "w2ec-055",
      "number": 55,
      "subtopic": "B/C Ratio",
      "category": "Concept/Twist",
      "twistType": "Do-Nothing Ordering in B/C",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "B/C Ratio"
      ],
      "prompt": "When ranking mutually exclusive public projects with **total costs** $C_1 < C_2 < C_3$, what is the correct first step in an **incremental B/C** analysis?",
      "choices": [
        "Check only the highest-cost project $C_3$ against Do-Nothing first",
        "Reject any project whose O&M cost exceeds its initial construction cost",
        "Order by increasing total cost $C$, and test $B_1/C_1 \\ge 1.0$ first",
        "Order projects by decreasing $B/C$ ratio and pick the highest $B/C \\ge 1.0$"
      ],
      "answerIndex": 2,
      "solution": "Just like incremental IRR, incremental B/C orders alternatives from **lowest to highest total cost** ($PW$ or $AW$ of costs), tests the cheapest option against Do-Nothing ($B_1/C_1 \\ge 1.0$), and then sequentially tests $\\Delta B / \\Delta C \\ge 1.0$ for each higher-cost challenger.",
      "calculatorTip": "Sort by **Total Cost (low $\\to$ high)**, never by standalone $B/C$!",
      "trap": "Sorting by standalone $B/C$ can make $\\Delta C$ negative and invert the decision rule."
    },
    {
      "id": "w2ec-056",
      "number": 56,
      "subtopic": "Net Present Worth",
      "category": "Computation",
      "twistType": "Uneven Cash Flows",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Net Present Worth"
      ],
      "prompt": "A smart-meter pilot costs **₱100,000** at $t = 0$ and returns **₱30,000** (Yr 1), **₱45,000** (Yr 2), and **₱55,000** (Yr 3). At $\\text{MARR} = 10\\%$, what is its **Net Present Worth (NPV)**?",
      "choices": [
        "₱1,807.35",
        "₱5,785.12",
        "₱30,000.00",
        "₱205,785.12"
      ],
      "answerIndex": 1,
      "solution": "$\\text{NPV} = -100{,}000 + \\frac{30{,}000}{1.10} + \\frac{45{,}000}{1.10^2} + \\frac{55{,}000}{1.10^3} = -100{,}000 + 27{,}272.73 + 37{,}190.08 + 41{,}322.31 = \\text{₱5,785.12}$. Undiscounted sum is ₱30,000.00; at $12\\%$ it is ₱1,807.35; adding $+100{,}000$ gives ₱205,785.12.",
      "calculatorTip": "Check: $27{,}273 + 37{,}190 + 41{,}322 - 100{,}000 = 5{,}785 > 0 \\implies$ accept!",
      "trap": "Do not average uneven cash flows into $43{,}333(P/A, 10\\%, 3)$—back-loaded flows have lower PV!"
    },
    {
      "id": "w2ec-057",
      "number": 57,
      "subtopic": "IRR & Scaling",
      "category": "Concept/Twist",
      "twistType": "Proportional Scaling Invariance",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "IRR & Scaling"
      ],
      "prompt": "If every cash flow of a project ($CF_0, CF_1, \\dots, CF_n$) is **doubled**, what happens to its **Net Present Worth (PW)** and its **Internal Rate of Return (IRR)**?",
      "choices": [
        "Both PW and IRR double",
        "PW doubles, whereas IRR remains unchanged",
        "PW quadruples, whereas IRR increases by $\\sqrt{2}$",
        "PW remains unchanged, whereas IRR doubles"
      ],
      "answerIndex": 1,
      "solution": "By linearity, $PW(2\\cdot CF) = 2 \\cdot PW(CF)$. For IRR, $2\\sum CF_t(1+i)^{-t} = 0$ has the exact same root $i^*$ as $\\sum CF_t(1+i)^{-t} = 0$. This scale-invariance is precisely why standalone IRR cannot measure project size!",
      "calculatorTip": "Scale a project by $k > 0$: $PW \\to k \\cdot PW$, while $\\text{IRR}$ stays identical.",
      "trap": "This proves why a tiny $40\\%$ IRR project can create less wealth than a large $18\\%$ IRR project."
    },
    {
      "id": "w2ec-058",
      "number": 58,
      "subtopic": "Annual Worth",
      "category": "Concept/Twist",
      "twistType": "Zero-NPV Meaning",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Annual Worth"
      ],
      "prompt": "If an engineering project has **$PW = 0$** (and $AW = 0$) at $\\text{MARR} = 12\\%$, what does that mean financially?",
      "choices": [
        "The project earns $0\\%$ profit and merely breaks even on undiscounted cash",
        "The project has an infinite payback period",
        "Earns exactly $12\\%$ ($\\text{IRR} = \\text{MARR}$) and recovers all capital plus return",
        "The project loses money and must be rejected immediately"
      ],
      "answerIndex": 2,
      "solution": "$PW(\\text{MARR}) = 0$ means the present value of inflows equals the present value of outflows when discounted at $12\\%$—the exact definition of $\\text{IRR} = 12\\%$. The firm earns its full $12\\%$ minimum attractive return, not $0\\%$!",
      "calculatorTip": "$PW = 0$ at MARR $\\iff$ **exactly earning MARR** (indifference threshold).",
      "trap": "Do not confuse $PW = 0$ (earning MARR) with zero accounting profit."
    },
    {
      "id": "w2ec-059",
      "number": 59,
      "subtopic": "Breakeven Rate",
      "category": "Computation",
      "twistType": "Indifference MARR",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Breakeven Rate"
      ],
      "prompt": "Two 5-year motors have zero salvage value: **Standard Motor** costs ₱50,000 with ₱12,000/yr electricity cost; **High-Efficiency Motor** costs ₱75,000 with ₱5,000/yr electricity cost. At what **exact MARR** are the two motors economically indifferent?",
      "choices": [
        "$12.38\\%$",
        "$14.00\\%$",
        "$8.50\\%$",
        "$28.00\\%$"
      ],
      "answerIndex": 0,
      "solution": "Incremental cash flow (High-Eff minus Standard): $\\Delta P = -\\text{₱25,000}$, $\\Delta A = +\\text{₱7,000/yr}$ for $n = 5$ years. Setting $25{,}000 = 7{,}000(P/A, i^*, 5) \\implies (P/A, i^*, 5) = 3.5714$, which solves to $i^* = 12.38\\%$. Note $28\\%$ is $7{,}000/25{,}000$ (ignoring finite 5-yr life), and $14\\%$ is $5{,}000/35{,}714$.",
      "calculatorTip": "Below $12.28\\%$, pick the **High-Efficiency** motor; above $12.28\\%$, pick **Standard**.",
      "trap": "Never divide $\\Delta A / \\Delta P = 28\\%$—that only works for an infinite life ($n \\to \\infty$)."
    },
    {
      "id": "w2ec-060",
      "number": 60,
      "subtopic": "Mutually Exclusive Selection",
      "category": "Concept/Twist",
      "twistType": "Incremental Cost-Benefit Logic",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Mutually Exclusive Selection"
      ],
      "prompt": "When choosing among mutually exclusive designs, why is it **never** necessary to pick the project with the lowest initial cost if a more expensive design has $\\Delta \\text{IRR} > \\text{MARR}$?",
      "choices": [
        "The incremental outlay earns more than MARR, raising total PW",
        "Because higher initial cost always reduces annual depreciation tax shields",
        "Because higher-cost equipment is exempt from salvage-value adjustments",
        "Because MARR only applies to the cheapest alternative in a mutually exclusive set"
      ],
      "answerIndex": 0,
      "solution": "If spending an extra $\\Delta P$ earns $\\Delta \\text{IRR} > \\text{MARR}$, that incremental investment is better than investing $\\Delta P$ at MARR elsewhere, so total $PW$ strictly increases. Higher initial cost actually increases depreciation shields.",
      "calculatorTip": "Extra cost is GOOD whenever $\\Delta \\text{IRR} \\ge \\text{MARR}$ (or $\\Delta PW > 0$).",
      "trap": "Minimizing initial cost alone ignores operating savings and net wealth maximization."
    },
    {
      "id": "w2ec-061",
      "number": 61,
      "subtopic": "SYD Depreciation",
      "category": "Computation",
      "twistType": "SYD Sum-of-Digits Formula",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "SYD Depreciation"
      ],
      "prompt": "A transformer costs **₱100,000**, has a **5-year life**, and a **₱10,000 salvage value**. Using **Sum-of-the-Years'-Digits (SYD)** depreciation, what is its **book value at the end of Year 3**?",
      "choices": [
        "₱46,000.00",
        "₱18,000.00",
        "₱21,600.00",
        "₱28,000.00"
      ],
      "answerIndex": 3,
      "solution": "The correct sum of years' digits is $\\text{SYD} = \\frac{n(n+1)}{2} = \\frac{5(6)}{2} = 15$ (never $n(n-1)/2 = 10$). Depreciable base is $100{,}000 - 10{,}000 = \\text{₱90,000}$. Cumulative depreciation for Years 1–3: $90{,}000 \\times \\frac{5 + 4 + 3}{15} = 90{,}000 \\times \\frac{12}{15} = \\text{₱72,000}$. Thus $BV_3 = 100{,}000 - 72{,}000 = \\text{₱28,000.00}$. Straight-line gives ₱46,000.00; DDB gives ₱21,600.00; ₱18,000 is Year 3's depreciation alone.",
      "calculatorTip": "Shortcut for $BV_k$ under SYD: remaining digits are $1+2+\\dots+(n-k) = \\frac{(n-k)(n-k+1)}{2}$, so $BV_3 = 10{,}000 + 90{,}000(3/15) = 28{,}000$!",
      "trap": "Beware the common reviewer typo $n(n-1)/2$—always use $n(n+1)/2$."
    },
    {
      "id": "w2ec-062",
      "number": 62,
      "subtopic": "Double Declining Balance",
      "category": "Concept/Twist",
      "twistType": "Salvage Floor & Incomplete Recovery",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Double Declining Balance"
      ],
      "prompt": "In **Double Declining Balance (DDB)** depreciation ($d_k = \\frac{2}{n} BV_{k-1}$), what happens if the formula tries to push book value **below** the estimated salvage value $S$, OR leaves $BV_n > S$ at the end of Year $n$?",
      "choices": [
        "DDB subtracts $S$ from $P$ before applying $2/n$ in Year 1",
        "DDB automatically adds a lump-sum bonus in Year 1 equal to $S$",
        "DDB ignores $S$ in all years and depreciates the asset to negative book value if needed",
        "Stops at $S$ (never below $S$); pure DDB stays above $S$ unless switched to SL"
      ],
      "answerIndex": 3,
      "solution": "DDB applies rate $2/n$ to **current book value $BV_{k-1}$** (never $P - S$). However, tax/accounting rules prohibit depreciating **below salvage $S$**, so the final depreciation charge is capped at $BV_{k-1} - S$. Conversely, if $S$ is very small (e.g., $S = 0$), pure DDB never reaches $0$ unless you switch to Straight-Line.",
      "calculatorTip": "DDB uses **$BV_{k-1}$** (not $P-S$), capped so **$BV_k \\ge S$**!",
      "trap": "Applying $2/n$ to $(P - S)$ is a classic DDB formula error."
    },
    {
      "id": "w2ec-063",
      "number": 63,
      "subtopic": "Double Declining Balance",
      "category": "Computation",
      "twistType": "Salvage Floor Cap in Year 3",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Double Declining Balance"
      ],
      "prompt": "An oscilloscope costs **₱80,000**, has a **5-year life**, and an estimated salvage value of **₱20,000**. Under **DDB** depreciation, what is the **depreciation charge in Year 3**?",
      "choices": [
        "₱24,000.00",
        "₱8,800.00",
        "₱11,520.00",
        "₱12,000.00"
      ],
      "answerIndex": 1,
      "solution": "DDB rate is $2/n = 2/5 = 40\\%$. Year 1: $D_1 = 0.40(80{,}000) = 32{,}000 \\implies BV_1 = 48{,}000$. Year 2: $D_2 = 0.40(48{,}000) = 19{,}200 \\implies BV_2 = 28{,}800$. Year 3 formula gives $0.40(28{,}800) = 11{,}520$, which would drop $BV_3$ to $17{,}280 < S = 20{,}000$. Capping at $S$: $D_3 = 28{,}800 - 20{,}000 = \\text{₱8,800.00}$. (₱12,000 is Straight-Line; ₱24,000 uses $P-S$ in Year 1.)",
      "calculatorTip": "Always check $BV_k \\ge S$ at every step of DDB!",
      "trap": "Blindly reporting $0.40 \\times 28{,}800 = 11{,}520$ violates the salvage floor rule."
    },
    {
      "id": "w2ec-064",
      "number": 64,
      "subtopic": "MACRS Depreciation",
      "category": "Concept/Twist",
      "twistType": "Zero Salvage & Half-Year Convention",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "MACRS Depreciation"
      ],
      "prompt": "Under US **MACRS** (Modified Accelerated Cost Recovery System) tax depreciation, how are **salvage value** and **Year 1 partial-year usage** handled for a 5-year property?",
      "choices": [
        "Only $50\\%$ of the asset's cost is ever recovered; the other $50\\%$ is written off at disposal",
        "MACRS uses Sinking Fund depreciation with a fixed $6\\%$ interest rate",
        "Salvage value is subtracted from cost, and full 12-month depreciation is taken in Year 1",
        "Salvage is $0$, and half-year convention spans $6$ tax years"
      ],
      "answerIndex": 3,
      "solution": "MACRS ignores estimated salvage value ($S = 0$, allowing 100% cost recovery) and applies the **half-year convention** (treating assets placed in service during Year 1 as arriving mid-year), which creates $n + 1 = 6$ recovery entries (e.g., $20\\%, 32\\%, 19.2\\%, 11.52\\%, 11.52\\%, 5.76\\%$ for 5-year MACRS).",
      "calculatorTip": "MACRS = **$S = 0$** + **half-year in Year 1 & Year $n+1$** + **DDB switching to SL**.",
      "trap": "Do not subtract salvage value when computing MACRS depreciation."
    },
    {
      "id": "w2ec-065",
      "number": 65,
      "subtopic": "After-Tax Effects",
      "category": "Concept/Twist",
      "twistType": "Tax Shield Timing Advantage",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Effects"
      ],
      "prompt": "A profitable firm can depreciate a ₱1,000,000 machine ($S = 0$, $n = 5$) using either **Straight-Line (SL)** or **SYD/DDB**. Assuming a constant $25\\%$ corporate tax rate and $\\text{MARR} = 10\\%$, how do their **total nominal tax shields** and **present worth of tax shields** compare?",
      "choices": [
        "SL yields a higher PW of tax shields because its Year-5 depreciation is larger",
        "Both methods yield the exact same PW of tax shields because depreciation is a non-cash expense",
        "SYD/DDB yields both a larger total nominal tax shield and a higher PW",
        "Total nominal shields are equal (₱250k), but SYD/DDB has a higher PW"
      ],
      "answerIndex": 3,
      "solution": "Both methods depreciate the same ₱1,000,000 total, so total tax savings are $0.25 \\times 1{,}000{,}000 = \\text{₱250,000}$. However, **accelerated** methods (SYD, DDB, MACRS) shift tax savings to **earlier years** (Years 1–2), reducing discounting loss and increasing **PW**!",
      "calculatorTip": "Early tax deductions = **higher PW** (time value of money applies to taxes too!).",
      "trap": "Although depreciation itself is non-cash, the **tax shield $t \\cdot D$** is real cash saved."
    },
    {
      "id": "w2ec-066",
      "number": 66,
      "subtopic": "After-Tax Cash Flow",
      "category": "Computation",
      "twistType": "Tax Shield Calculation",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Cash Flow"
      ],
      "prompt": "In Year 2, a project generates **₱180,000** in before-tax net operating cash flow ($\\text{BTCF} = R - E$), has **₱60,000** in depreciation ($D$), and faces a **$25\\%$ corporate income tax rate**. What is the **After-Tax Cash Flow (ATCF)** for Year 2?",
      "choices": [
        "₱150,000.00",
        "₱210,000.00",
        "₱135,000.00",
        "₱90,000.00"
      ],
      "answerIndex": 0,
      "solution": "Taxable income is $TI = \\text{BTCF} - D = 180{,}000 - 60{,}000 = \\text{₱120,000}$. Income tax is $0.25(120{,}000) = \\text{₱30,000}$. Thus $\\text{ATCF} = \\text{BTCF} - \\text{Tax} = 180{,}000 - 30{,}000 = \\text{₱150,000.00}$ (equivalently $(1-t)\\text{BTCF} + tD$). Subtracting $D$ from cash flow gives ₱90,000.00; ignoring $D$ gives ₱135,000.00; adding $D$ to ₱150k double-counts $D$ (₱210,000.00).",
      "calculatorTip": "Shortcut: `ATCF = (1 - t)*BTCF + t*D`—never subtract $D$ from BTCF in the final cash flow!",
      "trap": "Depreciation reduces **taxes**, NOT actual cash flow—never subtract $D$ after subtracting tax."
    },
    {
      "id": "w2ec-067",
      "number": 67,
      "subtopic": "After-Tax Disposal",
      "category": "Computation",
      "twistType": "Depreciation Recapture Tax",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Disposal"
      ],
      "prompt": "A generator originally bought for **₱200,000** has a current **book value of ₱80,000** when it is sold for **₱110,000** market value. At a **$25\\%$** tax rate on recaptured depreciation, what is the **after-tax cash flow from disposal**?",
      "choices": [
        "₱80,000.00",
        "₱102,500.00",
        "₱82,500.00",
        "₱117,500.00"
      ],
      "answerIndex": 1,
      "solution": "Selling above book value ($MV = 110\\text{k} > BV = 80\\text{k}$) creates a taxable gain (depreciation recapture) of $110{,}000 - 80{,}000 = \\text{₱30,000}$. Tax owed is $0.25(30{,}000) = \\text{₱7,500}$. Net cash received: $110{,}000 - 7{,}500 = \\text{₱102,500.00}$. Taxing full MV gives ₱82,500.00; adding the tax gives ₱117,500.00; ₱80,000.00 is just book value.",
      "calculatorTip": "Formula: `ATCF_disposal = MV - t*(MV - BV)`. If $MV < BV$, the loss creates a tax **credit**!",
      "trap": "Never tax the entire Market Value—only the gain $(MV - BV)$ is taxed!"
    },
    {
      "id": "w2ec-068",
      "number": 68,
      "subtopic": "After-Tax Disposal",
      "category": "Concept/Twist",
      "twistType": "Loss on Disposal Tax Savings",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Disposal"
      ],
      "prompt": "A machine with book value **₱100,000** is sold for **₱60,000** cash by a profitable firm in the $25\\%$ tax bracket. Why is the **after-tax disposal cash flow** equal to **₱70,000** (higher than the ₱60,000 sale price)?",
      "choices": [
        "The buyer must pay an additional ₱10,000 VAT directly to the seller",
        "Accounting rules require adding $10\\%$ of original cost back to cash flow upon disposal",
        "The ₱40k book loss cuts taxable income, saving $0.25(\\text{₱40k}) = \\text{₱10k}$ in tax",
        "The firm receives a ₱10,000 refund from the equipment manufacturer"
      ],
      "answerIndex": 2,
      "solution": "Using $ATCF_{\\text{disp}} = MV - t(MV - BV) = 60{,}000 - 0.25(60{,}000 - 100{,}000) = 60{,}000 + 10{,}000 = \\text{₱70,000}$. Selling below $BV$ proves past depreciation was too slow, so the tax code grants a **tax shield** of $t(BV - MV)$.",
      "calculatorTip": "Selling **above BV** $\\implies$ pay tax; selling **below BV** $\\implies$ get tax savings!",
      "trap": "Do not subtract $t|MV - BV|$ when $MV < BV$—a loss on sale reduces taxes."
    },
    {
      "id": "w2ec-069",
      "number": 69,
      "subtopic": "Sinking Fund Depreciation",
      "category": "Concept/Twist",
      "twistType": "Book Value Curve Shape",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Sinking Fund Depreciation"
      ],
      "prompt": "In **Sinking Fund Depreciation** (with sinking-fund interest $i > 0$), how does the annual depreciation charge $D_k$ behave over time compared to Straight-Line and DDB?",
      "choices": [
        "Annual depreciation decreases each year, making it faster than SYD",
        "Annual depreciation is constant every year, identical to Straight-Line",
        "Annual depreciation increases each year (decelerated recovery)",
        "Annual depreciation is zero until Year $n$, when the full $(P-S)$ is charged"
      ],
      "answerIndex": 2,
      "solution": "Each year's depreciation equals the constant deposit $A = (P-S)(A/F, i, n)$ **plus** interest earned on the accumulated fund. Because the fund grows, annual depreciation **rises** over time ($D_1 < D_2 < \\dots < D_n$), keeping $BV_k$ higher than Straight-Line.",
      "calculatorTip": "Sinking Fund = **decelerated** (slow early, fast late); SYD/DDB = **accelerated** (fast early).",
      "trap": "Do not confuse Sinking Fund deposit (constant) with Sinking Fund depreciation (increasing)."
    },
    {
      "id": "w2ec-070",
      "number": 70,
      "subtopic": "Sinking Fund Depreciation",
      "category": "Computation",
      "twistType": "Year-k Depreciation Charge",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Sinking Fund Depreciation"
      ],
      "prompt": "Equipment costing **₱100,000** ($S = \\text{₱10,000}$, $n = 5$ years) is depreciated by the **Sinking Fund Method** at $i = 8\\%$. What is the **depreciation charge in Year 3**?",
      "choices": [
        "₱50,196.71",
        "₱17,893.84",
        "₱18,000.00",
        "₱15,341.08"
      ],
      "answerIndex": 1,
      "solution": "Annual sinking fund deposit: $A = (100{,}000 - 10{,}000)(A/F, 8\\%, 5) = 90{,}000(0.170456) = \\text{₱15,341.08}$. Because fund interest compounds at $8\\%$, Year-$k$ depreciation is $D_k = A(1+i)^{k-1}$, so $D_3 = 15,341.08(1.08)^2 = \\text{₱17,893.84}$. Note ₱15,341.08 is $D_1$ (the base deposit), ₱18,000 is Straight-Line, and ₱50,196.71 is $BV_3$.",
      "calculatorTip": "In Sinking Fund depreciation: `D_k = A*(1 + i)^(k - 1)` and `BV_k = P - A*(F/A, i, k)`!",
      "trap": "Do not report the constant deposit $A$ as $D_3$—interest on the prior fund adds to $D_3$."
    },
    {
      "id": "w2ec-071",
      "number": 71,
      "subtopic": "Depletion",
      "category": "Concept/Twist",
      "twistType": "50% Taxable Income Cap",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depletion"
      ],
      "prompt": "In **percentage depletion** for a mineral mine, the statutory allowance is $15\\%$ of gross income, subject to the **$50\\%$ of taxable income cap** (before depletion). When does the $50\\%$ cap bind?",
      "choices": [
        "Whenever gross income exceeds twice the original purchase price of the mine",
        "Only in the final year when remaining ore reserves reach zero",
        "Never, because percentage depletion is always strictly less than cost depletion",
        "When costs make $15\\%(\\text{Gross}) > 50\\%(\\text{Gross} - \\text{Expenses})$"
      ],
      "answerIndex": 3,
      "solution": "Percentage depletion equals $\\min(\\text{Statutory }\\% \\times \\text{Gross},\\; 0.50 \\times \\text{Taxable Income before depletion})$. When operating costs squeeze profit margins, $50\\%$ of net pre-depletion income becomes smaller than $15\\%$ of gross revenue, capping the deduction.",
      "calculatorTip": "Always compute **both** `(rate × Gross)` and `0.50 × (Gross - Expenses)`, then take the **smaller**!",
      "trap": "Unlike cost depletion, percentage depletion can even exceed the original cost of the property over its life."
    },
    {
      "id": "w2ec-072",
      "number": 72,
      "subtopic": "Depletion",
      "category": "Computation",
      "twistType": "50%-Capped Percentage vs Cost Depletion",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depletion"
      ],
      "prompt": "A quarry bought for **₱5,000,000** holds **1,000,000 tons** of limestone. This year it extracts **100,000 tons**, generating **₱4,000,000** gross revenue and **₱3,200,000** in operating expenses. If the statutory percentage depletion rate is **$15\\%$**, what is the **maximum allowable depletion deduction** this year?",
      "choices": [
        "₱500,000.00",
        "₱600,000.00",
        "₱300,000.00",
        "₱400,000.00"
      ],
      "answerIndex": 0,
      "solution": "1) **Cost depletion**: unit rate $= 5{,}000{,}000 / 1{,}000{,}000 = \\text{₱5/ton} \\implies 100{,}000 \\times 5 = \\text{₱500,000}$. 2) **Percentage depletion**: $15\\%(\\text{₱4,000,000}) = \\text{₱600,000}$, but capped at $50\\%(4{,}000{,}000 - 3{,}200{,}000) = \\text{₱400,000}$. 3) Tax law lets you take the **larger** of cost depletion (₱500k) or capped percentage depletion (₱400k), which is **₱500,000.00**.",
      "calculatorTip": "Two-step check: cap percentage depletion at `50% × Net`, then pick `max(Cost, Capped %)`!",
      "trap": "Stopping at ₱400,000 forgets that **cost depletion** (₱500,000) is not subject to the $50\\%$ cap."
    },
    {
      "id": "w2ec-073",
      "number": 73,
      "subtopic": "Units-of-Production Depreciation",
      "category": "Concept/Twist",
      "twistType": "Activity-Based vs Time-Based",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Units-of-Production Depreciation"
      ],
      "prompt": "When is **Units-of-Production** depreciation more accurate than Straight-Line or DDB for matching cost to revenue?",
      "choices": [
        "When the asset loses most of its resale value in Year 1 due to software obsolescence",
        "When annual production is guaranteed to be identical in every single year",
        "When wear depends on operating hours or output rather than calendar age",
        "When tax law requires recovering 100% of cost in exactly $n+1$ calendar years"
      ],
      "answerIndex": 2,
      "solution": "Units-of-production sets $D_k = (P - S)\\frac{\\text{Units}_k}{\\text{Total Lifetime Units}}$, directly tying depreciation to actual usage. Standby generators or haul trucks that run heavily in some years and sit idle in others are best modeled this way.",
      "calculatorTip": "Usage-driven wear $\\implies$ Units-of-Production; calendar obsolescence $\\implies$ DDB/MACRS.",
      "trap": "If annual usage is identical every year, Units-of-Production collapses to Straight-Line."
    },
    {
      "id": "w2ec-074",
      "number": 74,
      "subtopic": "After-Tax MARR",
      "category": "Concept/Twist",
      "twistType": "Before-Tax vs After-Tax MARR",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax MARR"
      ],
      "prompt": "A firm's **before-tax MARR** is $16\\%$ and its corporate tax rate is $t = 25\\%$. Why is its **after-tax MARR** approximately $12\\%$ (specifically $16\\%(1 - 0.25)$ for debt or slightly higher for equity) rather than $16\\%$?",
      "choices": [
        "Because depreciation is added to MARR after taxes",
        "Because $16\\% / (1 - 0.25) = 21.33\\%$ is the after-tax hurdle rate",
        "Returns are taxed at $25\\%$, leaving $(1 - t)$ of earnings",
        "Because corporate taxes only apply to salvage values, not annual profits"
      ],
      "answerIndex": 2,
      "solution": "After-tax returns are reduced by the tax rate $t$: $\\text{MARR}_{\\text{AT}} \\approx \\text{MARR}_{\\text{BT}}(1 - t)$ (exact if debt-financed or no depreciation shield distortion; slightly above $(1-t)\\text{MARR}_{\\text{BT}}$ when depreciation shields help). Dividing by $(1-t)$ goes the wrong way.",
      "calculatorTip": "Quick estimate: `AT_MARR ≈ BT_MARR × (1 - t)`. Never compare ATCF against BT_MARR!",
      "trap": "Discounting **after-tax** cash flows at a **before-tax** MARR double-penalizes the project for taxes."
    },
    {
      "id": "w2ec-075",
      "number": 75,
      "subtopic": "SYD Depreciation",
      "category": "Computation",
      "twistType": "Year-2 Charge",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "SYD Depreciation"
      ],
      "prompt": "A CNC router costs **₱150,000**, has a **6-year useful life**, and **₱15,000 salvage value**. What is its **Year 2** depreciation charge using **SYD**?",
      "choices": [
        "₱45,000.00",
        "₱35,714.29",
        "₱22,500.00",
        "₱32,142.86"
      ],
      "answerIndex": 3,
      "solution": "$\\text{SYD} = \\frac{6(7)}{2} = 21$. Remaining life at start of Year 2 is $n - 2 + 1 = 5$. Thus $D_2 = (150{,}000 - 15{,}000)\\frac{5}{21} = \\text{₱32,142.86}$. Using $n(n-1)/2 = 15$ gives ₱45,000.00; omitting salvage gives ₱35,714.29; Straight-Line gives ₱22,500.00.",
      "calculatorTip": "Numerator for Year $k$ is always `n - k + 1` ($6 - 2 + 1 = 5$ for Year 2).",
      "trap": "Do not use $n - k = 4$ in the numerator—Year 1 uses $6$, Year 2 uses $5$, ..., Year 6 uses $1$."
    },
    {
      "id": "w2ec-076",
      "number": 76,
      "subtopic": "Depreciation Concepts",
      "category": "Concept/Twist",
      "twistType": "Book Value vs Market Value",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depreciation Concepts"
      ],
      "prompt": "After 3 years of DDB depreciation, a substation test set has a **book value of ₱43,200** and a **current market (trade-in) value of ₱75,000**. Which statement is true?",
      "choices": [
        "Book value determines the equipment's physical efficiency and remaining operating life",
        "The company must sell the test set for ₱43,200 to avoid violating accounting rules",
        "Book value is tax history; ₱75,000 is the real cash opportunity cost",
        "Book value must equal market value if the depreciation method was chosen correctly"
      ],
      "answerIndex": 2,
      "solution": "**Book value** ($BV = P - \\sum D_k$) is strictly a tax/accounting ledger number, whereas **market value** ($MV$) is the actual cash price a buyer will pay today. In replacement or disposal decisions, $MV$ (adjusted for tax on $MV - BV$) governs cash flow.",
      "calculatorTip": "Accounting $BV$ = tax history; Market Value $MV$ = real cash today!",
      "trap": "Never use historical book value as the defender's replacement trade-in value."
    },
    {
      "id": "w2ec-077",
      "number": 77,
      "subtopic": "MACRS Depreciation",
      "category": "Computation",
      "twistType": "Salvage Ignored in MACRS",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "MACRS Depreciation"
      ],
      "prompt": "A 5-year MACRS server rack costs **₱250,000** and has an estimated salvage value of **₱30,000** (5-year MACRS percentages: $20.0\\%, 32.0\\%, 19.2\\%, 11.52\\%, 11.52\\%, 5.76\\%$). What is the **Year 2 MACRS depreciation**?",
      "choices": [
        "₱70,400.00",
        "₱44,000.00",
        "₱80,000.00",
        "₱50,000.00"
      ],
      "answerIndex": 2,
      "solution": "MACRS always sets salvage to **$0$** and multiplies full initial cost basis $P = \\text{₱250,000}$ by the table percentage: $D_2 = 0.32 \\times 250{,}000 = \\text{₱80,000.00}$. Subtracting ₱30,000 salvage gives ₱70,400.00; $20\\%$ is Year 1 (₱50,000.00); Straight-Line gives ₱44,000.00.",
      "calculatorTip": "MACRS rule: multiply `Cost × Table%` directly—NEVER subtract salvage $S$!",
      "trap": "Subtracting estimated salvage value $S$ is a guaranteed trap on MACRS problems."
    },
    {
      "id": "w2ec-078",
      "number": 78,
      "subtopic": "After-Tax Financing",
      "category": "Concept/Twist",
      "twistType": "Tax Deductibility of Interest",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Financing"
      ],
      "prompt": "A firm borrows ₱1,000,000 at $10\\%$ annual interest ($i_d = 10\\%$) while paying a $25\\%$ corporate income tax rate ($t = 25\\%$). Why is the firm's **effective after-tax cost of debt** $7.5\\%$ rather than $10\\%$?",
      "choices": [
        "Because loan principal repayments are also tax-deductible each year",
        "Loan interest is tax-deductible, cutting net interest cost by $t \\cdot I$",
        "Because corporate tax only applies when the loan is fully repaid",
        "Because banks automatically rebate $25\\%$ of interest to corporate borrowers"
      ],
      "answerIndex": 1,
      "solution": "Interest paid on business debt is a **tax-deductible expense** (unlike dividends paid to equity holders). Each ₱100 of interest saves ₱25 in corporate taxes, making the after-tax debt cost $i_d(1 - t) = 10\\%(1 - 0.25) = 7.5\\%$. Note that **principal repayment** is NOT tax-deductible.",
      "calculatorTip": "After-tax debt cost: `i_d * (1 - t)`. Principal repayment has zero tax shield!",
      "trap": "Do not confuse interest (tax-deductible) with principal repayment (not tax-deductible)."
    },
    {
      "id": "w2ec-079",
      "number": 79,
      "subtopic": "Declining Balance",
      "category": "Concept/Twist",
      "twistType": "Salvage = 0 Singularity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Declining Balance"
      ],
      "prompt": "In the **Matheson (Constant Percentage / Declining Balance)** formula $k = 1 - (S/P)^{1/n}$, why does the formula break down if salvage value $S = 0$?",
      "choices": [
        "Because $S = 0$ makes $k = 0$, resulting in zero depreciation in every year",
        "Because $(0/P)^{1/n}$ is undefined as a complex number",
        "Because Matheson's formula only works when $S > P$",
        "$S = 0$ forces $k = 1$ ($100\\%$ Year-1 write-off), requiring DDB or SL"
      ],
      "answerIndex": 3,
      "solution": "If $S = 0$, $k = 1 - 0^{1/n} = 1.00$ ($100\\%$), which writes off the entire asset in Year 1—violating tax rules. That is why standard practice uses **DDB** ($k = 2/n$) or **150% DB** ($k = 1.5/n$) and switches to Straight-Line when $S = 0$.",
      "calculatorTip": "If $S = 0$, never use $(S/P)^{1/n}$—use $k = 2/n$ (DDB) or SL.",
      "trap": "Plugging $S = 0$ into $1 - (S/P)^{1/n}$ collapses the entire schedule into Year 1."
    },
    {
      "id": "w2ec-080",
      "number": 80,
      "subtopic": "Declining Balance",
      "category": "Computation",
      "twistType": "Matheson Constant-Percentage BV",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Declining Balance"
      ],
      "prompt": "A generator costing **₱120,000** has a **5-year life** and **₱15,000 salvage value**. Using the **Matheson (Constant Percentage) Declining Balance** method ($k = 1 - (S/P)^{1/n}$), what is its **book value at the end of Year 2**?",
      "choices": [
        "₱78,000.00",
        "₱52,233.03",
        "₱43,200.00",
        "₱45,703.90"
      ],
      "answerIndex": 1,
      "solution": "Compute $k = 1 - (15{,}000/120{,}000)^{1/5} = 1 - (0.125)^{0.2} = 0.340246$ ($34.02\\%$). Then $BV_2 = P(1 - k)^2 = 120{,}000(1 - 0.340246)^2 = \\text{₱52,233.03}$. Using DDB ($k=40\\%$) gives ₱43,200.00; Straight-Line gives ₱78,000.00; multiplying $(1-k)^2$ by $(P-S)$ gives ₱45,703.90.",
      "calculatorTip": "Shortcut: $BV_m = P(S/P)^{m/n} = 120{,}000(0.125)^{2/5} = \\text{₱52,233.03}$!",
      "trap": "Never multiply $(1 - k)^m$ by $(P - S)$—declining balance ALWAYS starts from full $P$."
    },
    {
      "id": "w2ec-081",
      "number": 81,
      "subtopic": "Depreciation & Working Capital",
      "category": "Concept/Twist",
      "twistType": "Non-Depreciable Assets",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depreciation & Working Capital"
      ],
      "prompt": "A solar farm project spends **₱10M on land**, **₱30M on solar panels**, and **₱2M on working capital**. Which outlays may be depreciated for income-tax purposes?",
      "choices": [
        "All ₱42M, because every initial cash outflow is part of project capital",
        "Only the ₱30M solar panels",
        "The ₱30M panels plus ₱2M working capital, excluding only land",
        "The ₱30M panels plus ₱10M land, excluding only working capital"
      ],
      "answerIndex": 1,
      "solution": "Tax law allows depreciation **only on tangible/intangible capital assets with a determinable useful life** that wear out or become obsolete (the ₱30M solar panels). **Land** is assumed to have infinite life (never depreciated), and **working capital** is liquid cash/inventory recovered at $t = n$.",
      "calculatorTip": "Depreciable = **equipment/buildings**; Non-depreciable = **land & working capital**.",
      "trap": "Including land or working capital in the depreciable base artificially inflates tax shields."
    },
    {
      "id": "w2ec-082",
      "number": 82,
      "subtopic": "After-Tax Cash Flow",
      "category": "Concept/Twist",
      "twistType": "Zero-Tax-Rate Degeneracy",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Cash Flow"
      ],
      "prompt": "For a **tax-exempt** public electric cooperative ($t = 0\\%$), does switching from Straight-Line to MACRS/DDB depreciation change the **PW or IRR** of a proposed substation?",
      "choices": [
        "**Yes**, because MACRS reduces initial capital expenditure at $t = 0$",
        "**Yes**, because DDB lowers book value faster and increases cash flow at $t = n$",
        "**Yes**, because depreciation is a real cash outflow paid into a reserve account",
        "**No**—when $t = 0\\%$, tax shield $t \\cdot D = 0$, so cash flows are unchanged"
      ],
      "answerIndex": 3,
      "solution": "Depreciation is a **non-cash** accounting entry whose ONLY effect on project cash flow is the tax shield $t \\cdot D_k$. When $t = 0\\%$, $ATCF = BTCF$ regardless of depreciation schedule, leaving PW and IRR completely unchanged.",
      "calculatorTip": "No taxes ($t = 0$) $\\implies$ depreciation schedule has **zero effect** on PW, AW, or IRR!",
      "trap": "Do not treat accounting depreciation as an actual cash outflow."
    },
    {
      "id": "w2ec-083",
      "number": 83,
      "subtopic": "After-Tax Cash Flow",
      "category": "Concept/Twist",
      "twistType": "Negative Taxable Income (Tax Loss)",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Cash Flow"
      ],
      "prompt": "In Year 1 of a startup project, $BTCF = \\text{₱50,000}$ and depreciation is $D_1 = \\text{₱90,000}$, giving taxable income $TI = -\\text{₱40,000}$. If the parent corporation is profitable elsewhere ($t = 25\\%$), how is Year 1 tax treated?",
      "choices": [
        "As a tax credit of $+\\text{₱10,000}$, giving $ATCF_1 = \\text{₱60k}$",
        "As a tax penalty of $-\\text{₱10,000}$, reducing $ATCF_1$ to ₱40,000",
        "As ₱0 tax, because negative taxable income is always discarded",
        "Depreciation is reduced to ₱50,000 so taxable income becomes zero"
      ],
      "answerIndex": 0,
      "solution": "In a profitable parent firm, a project's negative taxable income ($-\\text{₱40,000}$) offsets taxable profits in other divisions, saving $0.25(40{,}000) = \\text{₱10,000}$ in corporate taxes. Thus $ATCF_1 = BTCF - (-10{,}000) = \\text{₱60,000}$ (still matching $(1-t)BTCF + tD = 37.5\\text{k} + 22.5\\text{k} = 60\\text{k}$!).",
      "calculatorTip": "Formula `(1 - t)*BTCF + t*D` automatically handles negative $TI$ when the parent firm has other profits!",
      "trap": "Never clamp tax to zero in a profitable multi-project company unless the firm is standalone with no carryback/carryforward."
    },
    {
      "id": "w2ec-084",
      "number": 84,
      "subtopic": "DDB to SL Switch",
      "category": "Concept/Twist",
      "twistType": "Optimal Switching Rule",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "DDB to SL Switch"
      ],
      "prompt": "Why do standard tax schedules (like MACRS) **switch from DDB to Straight-Line** mid-life when $S = 0$?",
      "choices": [
        "Because Straight-Line gives higher depreciation in Year 1 than DDB",
        "Because switching at Year 2 doubles the total depreciation above $P$",
        "Pure DDB never hits $0$, so switching when $D_{\\text{SL}} > D_{\\text{DDB}}$ finishes recovery",
        "Because DDB becomes negative in the second half of the asset's life"
      ],
      "answerIndex": 2,
      "solution": "Pure DDB multiplies $BV_{k-1}$ by $2/n$, leaving $(1 - 2/n)^n P > 0$ unrecovered at Year $n$ when $S = 0$. Switching to Straight-Line over the remaining $(n - k + 1)$ years **as soon as** $BV_{k-1}/(n - k + 1) > (2/n)BV_{k-1}$ maximizes early tax shields and reaches $BV_n = 0$.",
      "calculatorTip": "Switch from DDB to SL the first year that `Remaining SL > DDB`!",
      "trap": "Switching too early sacrifices accelerated shields; never switching leaves $BV_n > 0$."
    },
    {
      "id": "w2ec-085",
      "number": 85,
      "subtopic": "Depletion",
      "category": "Concept/Twist",
      "twistType": "Cost Depletion vs Depreciation",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depletion"
      ],
      "prompt": "How does **cost depletion** of a copper mine differ fundamentally from **depreciation** of a mining excavator?",
      "choices": [
        "Cost depletion is always a fixed annual amount independent of extraction volume",
        "Depreciation is capped at $50\\%$ of taxable income, whereas cost depletion has no cap",
        "Depletion tracks resource extraction; depreciation tracks equipment wear",
        "Depletion can only be used for buildings, whereas depreciation is only for minerals"
      ],
      "answerIndex": 2,
      "solution": "**Depletion** accounts for the physical consumption of **non-renewable natural resources** (mines, oil/gas wells, timber) based on units extracted ($\\text{Basis} \\times \\text{Extracted}/\\text{Total Reserves}$). **Depreciation** applies to man-made capital assets. (The $50\\%$ income cap belongs to percentage depletion, not depreciation.)",
      "calculatorTip": "Man-made asset $\\implies$ **Depreciation**; Natural resource $\\implies$ **Depletion**.",
      "trap": "Do not confuse cost depletion (unit-based, capped at basis) with percentage depletion (revenue-based, capped at 50% net income)."
    },
    {
      "id": "w2ec-086",
      "number": 86,
      "subtopic": "Capital Gains vs Recapture",
      "category": "Concept/Twist",
      "twistType": "Selling Above Original Cost",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capital Gains vs Recapture"
      ],
      "prompt": "A machine bought for **₱100,000** is depreciated down to **$BV = \\text{₱40,000}$**, and is unexpectedly sold for **₱115,000** (above its original cost!). How is the **₱75,000** total gain split?",
      "choices": [
        "₱60k is depreciation recapture; ₱15k is a capital gain",
        "All ₱75,000 is tax-free because it is a return of capital",
        "All ₱75,000 is treated as a pure capital gain",
        "₱40,000 is depreciation recapture and ₱75,000 is ordinary income"
      ],
      "answerIndex": 0,
      "solution": "Any gain up to the original purchase price ($P - BV = 100\\text{k} - 40\\text{k} = \\text{₱60k}$) merely reverses prior depreciation deductions and is taxed as **depreciation recapture**. Only the excess above original cost ($MV - P = 115\\text{k} - 100\\text{k} = \\text{₱15k}$) is a true **capital gain**.",
      "calculatorTip": "Above original $P$: $(P - BV) = \\text{Recapture}$; $(MV - P) = \\text{Capital Gain}$.",
      "trap": "Do not treat the entire $(MV - BV)$ as a capital gain when $MV > P$."
    },
    {
      "id": "w2ec-087",
      "number": 87,
      "subtopic": "After-Tax Replacement",
      "category": "Concept/Twist",
      "twistType": "Tax Effect on Defender Trade-In",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax Replacement"
      ],
      "prompt": "In an **after-tax** replacement study, a defender with book value **₱50,000** can be sold today for **₱30,000** ($t = 25\\%$). What is the defender's true **after-tax opportunity cost** of keeping it?",
      "choices": [
        "**₱35,000** (₱30,000 cash foregone plus ₱5,000 tax loss shield)",
        "**₱50,000**, because book value is always the after-tax basis of the defender",
        "**₱30,000**, because tax effects only apply to the new challenger",
        "**₱25,000**, because ₱30,000 minus $0.25(\\text{₱20,000})$ equals ₱25,000"
      ],
      "answerIndex": 0,
      "solution": "If sold today, the firm receives $MV = \\text{₱30,000}$ plus a tax loss shield of $0.25(50{,}000 - 30{,}000) = \\text{₱5,000}$, totaling **₱35,000** after-tax cash. Keeping the defender sacrifices that ₱35,000!",
      "calculatorTip": "Keeping defender forfeits `MV - t*(MV - BV)` = `30k - 0.25*(-20k) = 35k`!",
      "trap": "Subtracting the ₱5,000 tax benefit instead of adding it gets the sign backward on a loss."
    },
    {
      "id": "w2ec-088",
      "number": 88,
      "subtopic": "Straight-Line Depreciation",
      "category": "Concept/Twist",
      "twistType": "Constant Annual Charge",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Straight-Line Depreciation"
      ],
      "prompt": "Which property is **unique to Straight-Line (SL)** depreciation among SL, SYD, DDB, and Sinking Fund methods?",
      "choices": [
        "It ignores salvage value $S$ in computing the annual charge",
        "It reaches $BV_n = S$ only if interest rate $i = 0$",
        "$D_k = (P - S)/n$ is constant and $BV_k$ decreases linearly",
        "It always produces the highest present worth of tax shields"
      ],
      "answerIndex": 2,
      "solution": "Straight-Line is the only standard method where $D_k = (P-S)/n$ is constant every year, giving a linear $BV_k = P - k(P-S)/n$ that hits $S$ exactly at Year $n$ without needing any interest rate $i$.",
      "calculatorTip": "SL = constant $D_k$, linear $BV_k$; SYD/DDB = front-loaded; Sinking Fund = back-loaded.",
      "trap": "Sinking Fund also reduces to SL in the limit $i \\to 0$."
    },
    {
      "id": "w2ec-089",
      "number": 89,
      "subtopic": "After-Tax PW",
      "category": "Concept/Twist",
      "twistType": "Expensing vs Capitalizing",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "After-Tax PW"
      ],
      "prompt": "If a firm can **immediately expense** a ₱100,000 software tool in Year 0 (100% deductible at $t=0$) rather than **capitalizing and depreciating** it over 5 years, how does immediate expensing affect project PW?",
      "choices": [
        "It has zero effect on PW because total tax deductions are ₱100,000 either way",
        "It increases PW",
        "It lowers BTCF in Years 1–5 by ₱20,000/year",
        "It decreases PW because expensing eliminates depreciation"
      ],
      "answerIndex": 1,
      "solution": "Taking the full tax shield $t \\cdot P$ at $t=0$ avoids discounting by $(1+\\text{MARR})^{-k}$ over 5 years, strictly increasing the present worth of tax shields and thus **increasing project PW**.",
      "calculatorTip": "Earlier tax shield = higher PW: `Expensing (t=0) > DDB/MACRS > SYD > SL > Sinking Fund`!",
      "trap": "Total nominal tax savings are equal, but their **present worth** is strictly higher when taken sooner."
    },
    {
      "id": "w2ec-090",
      "number": 90,
      "subtopic": "Depreciation Comparison",
      "category": "Concept/Twist",
      "twistType": "Book Value Ordering at Mid-Life",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Depreciation Comparison"
      ],
      "prompt": "For an asset with $P = \\text{₱100k}$, $S = \\text{₱10k}$, and $n = 10$ years, how do the **book values at Year 3** ($BV_3$) rank from **lowest to highest** across DDB, SYD, Straight-Line, and Sinking Fund ($i=8\\%$)?",
      "choices": [
        "$BV_3(\\text{Sinking Fund}) < BV_3(\\text{SL}) < BV_3(\\text{SYD}) < BV_3(\\text{DDB})$",
        "$BV_3(\\text{DDB}) < BV_3(\\text{SYD}) < BV_3(\\text{SL}) < BV_3(\\text{Sinking Fund})$",
        "$BV_3(\\text{SYD}) < BV_3(\\text{SL}) < BV_3(\\text{DDB}) < BV_3(\\text{Sinking Fund})$",
        "$BV_3(\\text{SL}) < BV_3(\\text{SYD}) < BV_3(\\text{DDB}) < BV_3(\\text{Sinking Fund})$"
      ],
      "answerIndex": 1,
      "solution": "More accelerated methods write off value faster, leaving a **lower** remaining book value early in life. DDB is fastest ($BV_3 = 51.2\\text{k}$), followed by SYD ($55.8\\text{k}$), Straight-Line ($73.0\\text{k}$), and Sinking Fund ($78.9\\text{k}$).",
      "calculatorTip": "Faster depreciation = **lower** early $BV_k$!",
      "trap": "Do not reverse the inequality: fast depreciation makes $D_1$ **higher** and $BV_3$ **lower**."
    },
    {
      "id": "w2ec-091",
      "number": 91,
      "subtopic": "Inflation & Interest Rates",
      "category": "Concept/Twist",
      "twistType": "Fisher Equation Exact vs Approximate",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & Interest Rates"
      ],
      "prompt": "If the **real interest rate** is $i_r = 8\\%$ and annual **inflation** is $f = 5\\%$, why is the **market (combined) interest rate** $i_f = 13.40\\%$ rather than $13.00\\%$?",
      "choices": [
        "Fisher's $i_f = i_r + f + i_r f$ adds $0.40\\%$ for inflation on interest",
        "Because inflation compounds semi-annually while real interest compounds annually",
        "Because $i_f = i_r / (1 - f) = 8.42\\%$ is the wrong formula",
        "Because banks add a mandatory $0.40\\%$ regulatory fee whenever inflation exceeds $4\\%$"
      ],
      "answerIndex": 0,
      "solution": "Purchasing power grows by $(1 + i_r)$, while prices grow by $(1 + f)$, so actual-peso dollars must grow by $(1 + i_f) = (1 + i_r)(1 + f) = 1 + i_r + f + i_r f$. Here $0.08 + 0.05 + (0.08)(0.05) = 0.1340 = 13.40\\%$.",
      "calculatorTip": "Exact Fisher: `(1 + i_f) = (1 + i_r)(1 + f)`. Never drop the `+ i_r * f` term!",
      "trap": "Adding $i_r + f = 13\\%$ is only a rough approximation that understates $i_f$."
    },
    {
      "id": "w2ec-092",
      "number": 92,
      "subtopic": "Inflation & Cash Flows",
      "category": "Computation",
      "twistType": "Actual-Peso Discounting",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & Cash Flows"
      ],
      "prompt": "A contract guarantees an **actual-peso (then-current) payout of ₱500,000** at the end of **Year 4**. If general inflation is **$f = 5\\%/\\text{yr}$** and your required **real MARR** is **$i_r = 8\\%/\\text{yr}$**, what is the **present worth** of this payout?",
      "choices": [
        "₱306,659.36",
        "₱302,355.44",
        "₱367,514.93",
        "₱411,351.24"
      ],
      "answerIndex": 1,
      "solution": "Match actual-peso cash flows with the **market interest rate** $i_f = i_r + f + i_r f = 0.08 + 0.05 + (0.08)(0.05) = 13.40\\%$. Discounting: $PW = \\frac{500{,}000}{(1.134)^4} = \\text{₱302,355.44}$. (Equivalently, deflate to constant Year-0 pesos $500{,}000/1.05^4 = \\text{₱411,351.24}$, then discount at $i_r = 8\\%$!) Discounting at $8\\%$ alone gives ₱367,514.93; using $8\\%+5\\%=13\\%$ gives ₱306,659.36; deflating at $5\\%$ only gives ₱411,351.24.",
      "calculatorTip": "Golden Rule of Inflation: **Actual pesos $\\leftrightarrow i_f$**; **Constant (real) pesos $\\leftrightarrow i_r$**!",
      "trap": "Never discount actual (inflated) pesos at the real rate $i_r$—that overstates present worth!"
    },
    {
      "id": "w2ec-093",
      "number": 93,
      "subtopic": "Inflation & Cash Flows",
      "category": "Concept/Twist",
      "twistType": "Consistent Discounting Rule",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & Cash Flows"
      ],
      "prompt": "Which pairing of cash-flow basis and discount rate produces the **exact same, inflation-correct Present Worth**?",
      "choices": [
        "Discount constant-peso cash flows at $i_f$, OR discount actual-peso cash flows at $i_r$",
        "Discount constant-peso flows at $i_r$, OR actual-peso flows at $i_f$",
        "Always discount both constant-peso and actual-peso cash flows at $i_r + f$",
        "Discount constant-peso cash flows at $f$, OR discount actual-peso cash flows at $i_r$"
      ],
      "answerIndex": 1,
      "solution": "Because $(1 + i_f) = (1 + i_r)(1 + f)$, discounting an actual-peso flow $A_{\\text{act}} = A_{\\text{const}}(1+f)^k$ by $(1+i_f)^k$ cancels $(1+f)^k$ and leaves $A_{\\text{const}}/(1+i_r)^k$. Mixing constant pesos with $i_f$ double-penalizes for inflation; mixing actual pesos with $i_r$ ignores inflation.",
      "calculatorTip": "Keep it matched: **Real $\\leftrightarrow$ Real ($i_r$)**; **Market $\\leftrightarrow$ Market ($i_f$)**.",
      "trap": "Mismatching constant pesos with $i_f$ is a common inflation error that undervalues projects."
    },
    {
      "id": "w2ec-094",
      "number": 94,
      "subtopic": "Inflation & After-Tax",
      "category": "Concept/Twist",
      "twistType": "Fixed-Peso Depreciation Shield",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & After-Tax"
      ],
      "prompt": "Why does high inflation **reduce** the real after-tax profitability of a capital-intensive project even if revenues and O&M expenses both rise at the inflation rate $f$?",
      "choices": [
        "Because corporate tax rates automatically double whenever inflation exceeds $5\\%$",
        "Because inflation increases the real interest rate $i_r$ above the market rate $i_f$",
        "Because initial investment $P$ at $t=0$ increases retroactively with inflation",
        "Tax depreciation $D_k$ is fixed in historical actual pesos, eroding real shields"
      ],
      "answerIndex": 3,
      "solution": "Tax law bases depreciation on **historical cost** in actual pesos ($D_k$ is fixed). As inflation $f$ rises, $i_f$ rises while $t D_k$ stays flat, so the **real purchasing power** of future depreciation tax shields shrinks—pushing up real effective taxes.",
      "calculatorTip": "Revenues inflate, O&M inflates, **depreciation does NOT inflate** $\\implies$ higher real tax burden!",
      "trap": "Do not assume inflation cancels out completely in an **after-tax** analysis."
    },
    {
      "id": "w2ec-095",
      "number": 95,
      "subtopic": "Replacement Analysis",
      "category": "Concept/Twist",
      "twistType": "Outsider Viewpoint & Sunk Cost",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Replacement Analysis"
      ],
      "prompt": "A 4-year-old transformer originally bought for **₱800,000** has a current **book value of ₱480,000** and a **current market trade-in value of ₱300,000**. In a before-tax replacement study against a ₱900,000 challenger, what initial value $P_{\\text{def}}$ is assigned to **keeping the defender**?",
      "choices": [
        "**₱300,000** (current market value foregone today)",
        "**₱0**, because the defender is already paid for",
        "**₱800,000** (its original purchase price)",
        "**₱480,000** (its remaining book value)"
      ],
      "answerIndex": 0,
      "solution": "Under the **outsider viewpoint**, keeping the defender means giving up its **current market value (₱300,000)** today. Both the ₱800,000 original price and the ₱480,000 book value are **sunk costs** (and ₱0 ignores the ₱300k resale cash you could pocket by replacing it).",
      "calculatorTip": "Before-tax defender first cost = **Current Market Value** (never original cost, never book value, never ₱0!).",
      "trap": "Using ₱480k book value or ₱0 biases the study unfairly in favor of or against the defender."
    },
    {
      "id": "w2ec-096",
      "number": 96,
      "subtopic": "Economic Service Life",
      "category": "Concept/Twist",
      "twistType": "Capital Recovery vs O&M Tradeoff",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Economic Service Life"
      ],
      "prompt": "As a machine ages, its annualized capital recovery cost $CR(k)$ **decreases** while its annualized O&M cost $O\\&M(k)$ **increases**. How is the asset's **Economic Service Life (ESL)** $n^*$ defined?",
      "choices": [
        "The maximum physical life until the machine suffers a catastrophic breakdown",
        "The year $k$ when market value $MV_k$ drops to zero",
        "The year $k$ when annual O&M cost first exceeds initial cost $P$",
        "The service life $n^*$ that minimizes total EUAC ($CR(n^*) + O\\&M(n^*)$)"
      ],
      "answerIndex": 3,
      "solution": "Total $EUAC(k) = CR(k) + O\\&M(k)$ typically forms a **U-shaped curve** as $k$ increases: early replacement has high $CR$, while late replacement has high $O\\&M$. The **Economic Service Life (ESL)** $n^*$ is the exact integer year $k$ where total $EUAC(k)$ is **minimized**.",
      "calculatorTip": "ESL = year of **minimum total EUAC** (the bottom of the U-curve)!",
      "trap": "Economic life is usually **shorter** than physical life."
    },
    {
      "id": "w2ec-097",
      "number": 97,
      "subtopic": "Replacement Analysis",
      "category": "Computation",
      "twistType": "Defender EUAC with Market Value",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Replacement Analysis"
      ],
      "prompt": "An existing machine (original cost ₱300k, current book value ₱200k, **current market value ₱120,000**) has **₱45,000/yr** O&M and will have a **₱30,000 salvage value** after $3$ more years. At $\\text{MARR} = 10\\%$, what is the **defender's EUAC** over 3 years?",
      "choices": [
        "₱116,359.52/yr",
        "₱84,190.33/yr",
        "₱75,000.00/yr",
        "₱35,936.56/yr"
      ],
      "answerIndex": 1,
      "solution": "Use current market value $P_{\\text{def}} = \\text{₱120,000}$ (ignoring sunk original cost ₱300k and book value ₱200k): $\\text{EUAC}_{\\text{def}} = 120{,}000(A/P,10\\%,3) + 45{,}000 - 30{,}000(A/F,10\\%,3) = 120{,}000(0.40211) + 45{,}000 - 30{,}000(0.30211) = \\text{₱84,190.33/yr}$. Using book value ₱200k gives ₱116,359.52/yr; using $P=0$ gives ₱35,936.56/yr; ₱75,000/yr ignores interest.",
      "calculatorTip": "Plug `120000*(A/P, 10%, 3) + 45000 - 30000*(A/F, 10%, 3)`.",
      "trap": "Never plug ₱300,000 or ₱200,000 into the defender's EUAC—only current market value ₱120,000!"
    },
    {
      "id": "w2ec-098",
      "number": 98,
      "subtopic": "Replacement Analysis",
      "category": "Concept/Twist",
      "twistType": "One-More-Year Marginal Cost Rule",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Replacement Analysis"
      ],
      "prompt": "Suppose a defender's **1-year marginal cost** (cost of keeping it just one more year: lost MV + interest on MV + this year's O&M) is **₱62,000**, while the new challenger's minimum EUAC is **₱70,000/yr**. Assuming the defender's marginal cost rises every year, what should you do?",
      "choices": [
        "**Keep the defender forever**, because ₱62k < ₱70k",
        "**Replace immediately**, because marginal cost must be multiplied by $(P/A, i, n)$ first",
        "**Replace immediately**, because the defender is older than the challenger",
        "**Keep the defender for at least one more year**"
      ],
      "answerIndex": 3,
      "solution": "When the defender's marginal cost is rising, you keep the defender **year by year** as long as its next-year marginal cost is **less than** the challenger's minimum EUAC ($62\\text{k} < 70\\text{k}$). As soon as the defender's marginal cost exceeds ₱70k, replace it!",
      "calculatorTip": "Keep defender 1 more year if `Marginal_Cost_next_yr < Challenger_EUAC_min`!",
      "trap": "Do not keep it forever—marginal cost rises each year and will eventually cross ₱70k."
    },
    {
      "id": "w2ec-099",
      "number": 99,
      "subtopic": "Breakeven Analysis",
      "category": "Computation",
      "twistType": "Target-Profit Volume",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Breakeven Analysis"
      ],
      "prompt": "A switchgear panel shop has **₱240,000/year** in fixed costs, a variable cost of **₱50/unit**, and a selling price of **₱80/unit**. How many units must be sold per year to earn a **target profit of ₱90,000/year**?",
      "choices": [
        "11,000 units",
        "6,600 units",
        "8,000 units",
        "4,125 units"
      ],
      "answerIndex": 0,
      "solution": "Contribution margin per unit is $p - v = 80 - 50 = \\text{₱30/unit}$. To cover fixed costs plus target profit: $Q = \\frac{FC + \\text{Profit}}{p - v} = \\frac{240{,}000 + 90{,}000}{30} = \\mathbf{11{,}000\\text{ units}}$. Note $8{,}000$ units is zero-profit breakeven ($240{,}000/30$); $4{,}125$ divides by $80$; $6{,}600$ divides by $50$.",
      "calculatorTip": "Check: `11,000 × (80 - 50) - 240,000 = 330,000 - 240,000 = 90,000`!",
      "trap": "Do not stop at zero-profit breakeven ($8{,}000$ units) when a target profit is specified."
    },
    {
      "id": "w2ec-100",
      "number": 100,
      "subtopic": "Breakeven & Operating Leverage",
      "category": "Concept/Twist",
      "twistType": "High Fixed Cost vs High Variable Cost",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Breakeven & Operating Leverage"
      ],
      "prompt": "Plant A is **automated** (high fixed cost, low variable cost/unit), while Plant B is **manual** (low fixed cost, high variable cost/unit). If both break even at $10{,}000$ units, what happens if actual demand surges to $15{,}000$ units or drops to $6{,}000$ units?",
      "choices": [
        "Both plants earn identical profits at $15{,}000$ units because they share the same breakeven point",
        "Plant A is safer during a demand slump because its variable cost is low",
        "Plant A earns more profit at $15\\text{k}$ units and suffers larger losses at $6\\text{k}$",
        "Plant B earns more profit at $15{,}000$ units and suffers larger losses at $6{,}000$ units"
      ],
      "answerIndex": 2,
      "solution": "Automated Plant A has higher **operating leverage** (bigger slope $p - v$ above breakeven, bigger fixed-cost burden below breakeven). Above $Q_{BE}$, each extra unit adds more profit for A; below $Q_{BE}$, A loses money faster.",
      "calculatorTip": "High fixed cost = **high upside above BE, high downside risk below BE**!",
      "trap": "Sharing the same breakeven volume does NOT mean two cost structures have equal risk."
    },
    {
      "id": "w2ec-101",
      "number": 101,
      "subtopic": "Kelvin's Law",
      "category": "Computation",
      "twistType": "Minimum Annual Cost Conductor Size",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Kelvin's Law"
      ],
      "prompt": "A feeder cable's annual fixed capital cost is $C_1 = 1{,}600 A$ (₱/yr) and its annual $I^2 R$ energy-loss cost is $C_2 = \\frac{640{,}000}{A}$ (₱/yr), where $A$ is cross-sectional area in $\\text{mm}^2$. By **Kelvin's Law**, what is the **economical conductor area $A^*$**?",
      "choices": [
        "$10\\text{ mm}^2$",
        "$40\\text{ mm}^2$",
        "$400\\text{ mm}^2$",
        "$20\\text{ mm}^2$"
      ],
      "answerIndex": 3,
      "solution": "By **Kelvin's Law**, total annual cost $C(A) = 1{,}600 A + 640{,}000 A^{-1}$ is minimized when annual fixed cost equals annual energy-loss cost: $1{,}600 A^* = \\frac{640{,}000}{A^*} \\implies (A^*)^2 = 400 \\implies A^* = \\mathbf{20\\text{ mm}^2}$ (minimum total cost $= \\text{₱64,000/yr}$). Note $400$ forgets the square root; $40$ doubles $A^*$; $10$ halves $A^*$.",
      "calculatorTip": "Kelvin's Law: set `Fixed Cost(A) = Energy Loss Cost(A)` and solve for $A$!",
      "trap": "Forgetting to take $\\sqrt{400}$ gives $400\\text{ mm}^2$."
    },
    {
      "id": "w2ec-102",
      "number": 102,
      "subtopic": "Kelvin's Law",
      "category": "Concept/Twist",
      "twistType": "Graphical Crossover Meaning",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Kelvin's Law"
      ],
      "prompt": "According to **Kelvin's Law** for optimal conductor sizing, at the minimum-total-annual-cost cross-sectional area $A^*$, how do the **annualized capital cost** (proportional to $A$) and the **annual $I^2 R$ loss cost** (inversely proportional to $A$) compare?",
      "choices": [
        "Annualized capital cost is minimized to zero at $A^*$",
        "Annual $I^2 R$ loss cost is zero at $A^*$",
        "Annualized capital cost is twice the annual $I^2 R$ loss cost",
        "They are exactly equal ($C_{\\text{cap}} = C_{\\text{loss}}$)"
      ],
      "answerIndex": 3,
      "solution": "For $C(A) = k_1 A + k_2/A$, setting $dC/dA = k_1 - k_2/A^2 = 0$ yields $k_1 A^* = k_2/A^*$. Thus total annual cost is minimized precisely where the upward-sloping capital-cost line intersects the downward-sloping energy-loss hyperbola.",
      "calculatorTip": "Kelvin's Law optimum: **Annual Capital Cost = Annual Energy Loss Cost**.",
      "trap": "Do not confuse minimum loss (infinite conductor size) with minimum total annual cost."
    },
    {
      "id": "w2ec-103",
      "number": 103,
      "subtopic": "Make-or-Buy Analysis",
      "category": "Computation",
      "twistType": "Indifference Volume",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Make-or-Buy Analysis"
      ],
      "prompt": "A manufacturer can **buy** a relay bracket for **₱70/unit**, or **make** it in-house with **₱180,000/yr** annualized tooling cost plus **₱40/unit** variable cost. Above what **annual volume** is **making in-house** cheaper?",
      "choices": [
        "6,000 units/yr",
        "4,500 units/yr",
        "2,571 units/yr",
        "9,000 units/yr"
      ],
      "answerIndex": 0,
      "solution": "Set $\\text{Cost}_{\\text{make}} = \\text{Cost}_{\\text{buy}}$: $180{,}000 + 40 Q = 70 Q \\implies 30 Q = 180{,}000 \\implies Q^* = \\mathbf{6{,}000\\text{ units/yr}}$. Below $6{,}000$ units, buying is cheaper; above $6{,}000$ units, making saves ₱30/unit. Note $4{,}500$ divides by $40$; $2{,}571$ divides by $70$.",
      "calculatorTip": "Divide fixed cost by unit savings: `180,000 ÷ (70 - 40) = 6,000`.",
      "trap": "Always check which side wins above $Q^*$—lower variable cost (Make) always wins at high volume!"
    },
    {
      "id": "w2ec-104",
      "number": 104,
      "subtopic": "Sensitivity Analysis",
      "category": "Concept/Twist",
      "twistType": "Tornado vs Spider Diagram",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Sensitivity Analysis"
      ],
      "prompt": "In engineering economy risk screening, what does a **spider (sensitivity) plot** reveal that a single base-case PW calculation hides?",
      "choices": [
        "The exact joint probability distribution of all parameters simultaneously",
        "The exact IRR when cash flows have multiple sign changes",
        "Which project has the highest accounting book value in Year 3",
        "How steeply PW shifts per $\\pm\\%$ change and which input hits zero first"
      ],
      "answerIndex": 3,
      "solution": "A **sensitivity (spider) plot** varies one parameter at a time (e.g., $\\pm 30\\%$) while holding others at base values, plotting resulting PW or IRR. **Steeper slopes** and closer $PW=0$ crossings pinpoint the critical variables needing tighter estimation.",
      "calculatorTip": "Steepest line on a spider plot (or longest bar on a tornado chart) = **most sensitive parameter**!",
      "trap": "One-at-a-time sensitivity does NOT model correlated joint probabilities (for that, use Monte Carlo)."
    },
    {
      "id": "w2ec-105",
      "number": 105,
      "subtopic": "Expected Monetary Value",
      "category": "Concept/Twist",
      "twistType": "Risk-Neutral EMV Limitation",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Expected Monetary Value"
      ],
      "prompt": "A risk-averse utility rejects a risky project whose **Expected Monetary Value ($E[PW]$) is $+\\text{₱250,000}$** because there is a $20\\%$ chance of a $-\\text{₱2,000,000}$ catastrophe. Why does EMV alone fail to capture this decision?",
      "choices": [
        "EMV assumes risk neutrality, ignoring catastrophic downside",
        "EMV cannot be computed if any outcome is negative",
        "EMV assumes the worst-case outcome occurs with $100\\%$ certainty",
        "EMV always underestimates expected payoffs when probabilities sum to $1.00$"
      ],
      "answerIndex": 0,
      "solution": "Expected Monetary Value weights outcomes linearly by probability ($\\sum p_i V_i$), treating a $+\\text{₱250k}$ average as acceptable even with a $20\\%$ ruinous loss. Risk-averse decision-makers use **utility theory** (concave utility) or **mean-variance / VaR** constraints.",
      "calculatorTip": "EMV = **risk-neutral** average; catastrophic downside requires **utility/variance** checks!",
      "trap": "Never assume positive EMV automatically makes a project acceptable under severe downside risk."
    },
    {
      "id": "w2ec-106",
      "number": 106,
      "subtopic": "Risk Metrics",
      "category": "Concept/Twist",
      "twistType": "Coefficient of Variation (CV)",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Risk Metrics"
      ],
      "prompt": "Project A has $E[PW] = \\text{₱100k}$ and standard deviation $\\sigma = \\text{₱30k}$; Project B has $E[PW] = \\text{₱500k}$ and $\\sigma = \\text{₱100k}$. Which project carries **less relative risk per peso of expected return**?",
      "choices": [
        "Project A, because $100\\text{k}/30\\text{k} = 3.33$ is smaller than $500\\text{k}/100\\text{k} = 5.00$",
        "Both carry identical relative risk because both have positive $E[PW]$",
        "Project B",
        "Project A, because its absolute standard deviation (₱30k) is smaller than B's (₱100k)"
      ],
      "answerIndex": 2,
      "solution": "Comparing absolute $\\sigma$ across different project scales is misleading. The **Coefficient of Variation** ($CV = \\sigma / \\mu$) measures risk per unit of expected return: $CV_A = 30/100 = 0.30$ vs $CV_B = 100/500 = 0.20$. Lower $CV$ means lower relative risk.",
      "calculatorTip": "Relative risk = `CV = sigma / mean` (lower is safer!).",
      "trap": "Do not compare raw $\\sigma$ when projects differ five-fold in scale."
    },
    {
      "id": "w2ec-107",
      "number": 107,
      "subtopic": "Decision Trees",
      "category": "Concept/Twist",
      "twistType": "Rollback Evaluation Rule",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Decision Trees"
      ],
      "prompt": "When solving a multi-stage **decision tree** (with square decision nodes and circular chance nodes), in what direction and with what rules do you evaluate the tree?",
      "choices": [
        "Roll right-to-left: take $E[\\cdot]$ at chance nodes and $\\max$ at decision nodes",
        "Pick the single highest-payoff branch on the entire tree regardless of probability",
        "Roll forward from left to right: take $\\max$ at chance nodes and $E[\\cdot]$ at decision nodes",
        "Average all terminal payoffs equally at the root node"
      ],
      "answerIndex": 0,
      "solution": "Decision trees are solved by **backward induction** (right-to-left): at each **chance node (circle)** compute expected value $\\sum p_j V_j$; at each **decision node (square)** choose the branch with the **maximum** expected value (pruning inferior branches).",
      "calculatorTip": "Square = **you choose** ($\\max$); Circle = **nature chooses** ($E[\\text{value}]$); solve **right $\\to$ left**!",
      "trap": "Never take $\\max$ at a chance node—you cannot force nature to give you the best outcome."
    },
    {
      "id": "w2ec-108",
      "number": 108,
      "subtopic": "Value of Perfect Information",
      "category": "Concept/Twist",
      "twistType": "EVPI Upper Bound",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Value of Perfect Information"
      ],
      "prompt": "If an engineering firm can hire a consultant to forecast future demand with **100% accuracy**, what is the **maximum fee** the firm should ever pay for that forecast?",
      "choices": [
        "The total expected profit of the best project under boom demand",
        "The difference between the best-case and worst-case payoffs",
        "The standard deviation $\\sigma$ of the project's PW",
        "EVPI $= E[PW_{\\text{perfect}}] - E[PW_{\\text{none}}]$"
      ],
      "answerIndex": 3,
      "solution": "**EVPI** measures how much extra expected value you gain by choosing the optimal action after knowing each state of nature, compared to choosing one fixed action before knowing. No real-world imperfect survey can ever be worth more than EVPI.",
      "calculatorTip": "`EVPI = EMV(perfect info) - EMV(no info)` $\\ge 0$ always!",
      "trap": "EVPI is NEVER larger than the best payoff itself; it is the gain from knowing beforehand."
    },
    {
      "id": "w2ec-109",
      "number": 109,
      "subtopic": "Inflation & Loans",
      "category": "Concept/Twist",
      "twistType": "Who Benefits from Unexpected Inflation?",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & Loans"
      ],
      "prompt": "Suppose an engineering firm locks in a **fixed-rate** $10\\%$ bank loan when inflation is expected to be $3\\%$, and inflation unexpectedly jumps to **$9\\%$**. Who gains and who loses in **real purchasing-power** terms?",
      "choices": [
        "Neither gains nor loses because the nominal interest rate is fixed at $10\\%$",
        "The lender gains and the borrower loses, because fixed loan payments compound faster",
        "The borrower (firm) gains and the lender (bank) loses",
        "Both gain equally because nominal revenues and nominal interest rise together"
      ],
      "answerIndex": 2,
      "solution": "With fixed nominal loan payments, the realized **real** interest rate drops from $(1.10/1.03 - 1) = 6.80\\%$ down to $(1.10/1.09 - 1) = 0.92\\%$. The borrower repays the loan in **cheaper pesos**, transferring real wealth from lender to borrower.",
      "calculatorTip": "Unexpected inflation helps **fixed-rate borrowers** and hurts **fixed-rate lenders**.",
      "trap": "Nominal rate stays $10\\%$, but **real** rate $i_r = (1+i_f)/(1+f) - 1$ falls sharply."
    },
    {
      "id": "w2ec-110",
      "number": 110,
      "subtopic": "Replacement & Obsolescence",
      "category": "Concept/Twist",
      "twistType": "Challenger Repeating Assumption",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Replacement & Obsolescence"
      ],
      "prompt": "In a replacement study where a defender has a 2-year remaining economic life and a challenger has an 8-year economic life, why is it usually valid to compare $\\text{EUAC}_{\\text{def}}$ directly against $\\text{EUAC}_{\\text{chal}}$?",
      "choices": [
        "After 2 years, the challenger (at $\\text{EUAC}_{\\text{chal}}$) fills future years",
        "Because EUAC automatically ignores interest rates when lives differ",
        "Because all defenders and challengers must have equal physical lives",
        "Because the challenger's EUAC is always lower than the defender's O&M cost"
      ],
      "answerIndex": 0,
      "solution": "Comparing $\\text{EUAC}_{\\text{def}}(n_d)$ vs $\\text{EUAC}_{\\text{chal}}(n_c)$ assumes that once the defender is retired, the **challenger** (at $\\text{EUAC}_{\\text{chal}}$) fills the remaining years—so keeping the defender only makes sense while its annual cost is below the challenger's EUAC.",
      "calculatorTip": "Replacement rule: keep defender if `EUAC_def < EUAC_chal` (or `MC_def < EUAC_chal`).",
      "trap": "If a much better future challenger is expected in 2 years, a finite study period may be needed."
    },
    {
      "id": "w2ec-111",
      "number": 111,
      "subtopic": "Payback vs PW",
      "category": "Concept/Twist",
      "twistType": "Risk Screening Interpretation",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Payback vs PW"
      ],
      "prompt": "Why do managers in volatile or politically risky environments still compute **discounted payback period** alongside PW?",
      "choices": [
        "It guarantees maximizing long-run net present worth",
        "It eliminates the need to estimate a MARR",
        "It is the only metric that accounts for salvage value at Year $n$",
        "Measures capital recovery speed alongside PW"
      ],
      "answerIndex": 3,
      "solution": "Discounted payback tells decision-makers **how long capital remains at risk** before breaking even in present-value terms. Used alongside PW (not instead of PW), it flags liquidity and obsolescence exposure.",
      "calculatorTip": "PW = **how much** wealth; Discounted Payback = **how long** until capital is recovered.",
      "trap": "Never use payback alone to rank mutually exclusive projects."
    },
    {
      "id": "w2ec-112",
      "number": 112,
      "subtopic": "Inflation & Escalation",
      "category": "Concept/Twist",
      "twistType": "Differential Escalation Rate",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & Escalation"
      ],
      "prompt": "General inflation is $f = 4\\%/\\text{yr}$, but electricity prices are expected to escalate at **$e = 7\\%/\\text{yr}$** in actual-peso terms. How does the **real** price of electricity change each year?",
      "choices": [
        "It decreases at $3\\%/\\text{yr}$ because general inflation is lower than $7\\%$",
        "It increases in real terms at $7\\% + 4\\% = 11\\%/\\text{yr}$",
        "It remains constant in real terms because $7\\%$ is already an actual-peso rate",
        "It increases in real terms at $(1.07/1.04) - 1 \\approx 2.88\\%/\\text{yr}$"
      ],
      "answerIndex": 3,
      "solution": "The real escalation rate $e_r$ satisfies $(1 + e_r)(1 + f) = (1 + e)$, so $e_r = \\frac{1 + 0.07}{1 + 0.04} - 1 = 2.885\\%/\\text{yr}$. When a specific cost escalates faster than general inflation, its **real** cost rises!",
      "calculatorTip": "Real escalation: `(1 + e_actual)/(1 + f) - 1` (not simple subtraction, though $7-4=3\\%$ is close).",
      "trap": "Do not add $e + f$—that double-counts inflation!"
    },
    {
      "id": "w2ec-113",
      "number": 113,
      "subtopic": "Capital Recovery & Life",
      "category": "Concept/Twist",
      "twistType": "Infinite-Life Limit of (A/P, i, n)",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Capital Recovery & Life"
      ],
      "prompt": "What happens to the Capital Recovery Factor $(A/P, i, n) = \\frac{i}{1 - (1+i)^{-n}}$ as project life $n$ approaches infinity ($n \\to \\infty$)?",
      "choices": [
        "It increases toward **$1 + i$**",
        "It decreases monotonically toward **$i$** (interest-only perpetuity)",
        "It decreases toward **$0$**, because principal is spread over infinite years",
        "It approaches **$1/n$** regardless of $i$"
      ],
      "answerIndex": 1,
      "solution": "As $n \\to \\infty$, $(1+i)^{-n} \\to 0$, so $(A/P, i, n) \\to \\frac{i}{1 - 0} = i$. Even over an infinite horizon, you must still pay annual interest $iP$ on the initial capital—hence $AW = i \\cdot P$!",
      "calculatorTip": "Check: `A/P` ALWAYS stays **strictly greater than $i$** for finite $n$, and hits **$i$** at $n = \\infty$!",
      "trap": "Principal repayment vanishes as $n \\to \\infty$, NOT the interest cost $iP$!"
    },
    {
      "id": "w2ec-114",
      "number": 114,
      "subtopic": "Breakeven Nonlinear",
      "category": "Concept/Twist",
      "twistType": "Two Breakeven Points",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Breakeven Nonlinear"
      ],
      "prompt": "When revenue is nonlinear ($TR = aQ - bQ^2$, where price drops to sell more units) and total cost is linear ($TC = FC + vQ$), how many **breakeven quantities** can exist, and where is **maximum profit**?",
      "choices": [
        "Two breakeven points, with maximum profit occurring at the larger breakeven point $Q_2$",
        "Zero breakeven points whenever $b > 0$",
        "Only one breakeven point, with maximum profit at $Q \\to \\infty$",
        "Up to two breakeven points ($Q_1 < Q_2$), with peak profit where $MR = MC$"
      ],
      "answerIndex": 3,
      "solution": "Profit $\\Pi(Q) = -bQ^2 + (a - v)Q - FC$ is a downward-opening parabola. Setting $\\Pi(Q) = 0$ can yield **two** roots $Q_1, Q_2$ (a profitable window $Q_1 < Q < Q_2$). Profit peaks at the vertex $Q^* = \\frac{a - v}{2b}$, where $MR = MC$ (NOT at $Q_2$, where profit is zero!).",
      "calculatorTip": "Nonlinear $TR$: profit is a **dome** between $Q_1$ and $Q_2$, peaking at $MR = MC$!",
      "trap": "Beyond $Q_2$, pushing volume higher actually loses money because price cuts erode margin."
    },
    {
      "id": "w2ec-115",
      "number": 115,
      "subtopic": "Sensitivity & Certainty Equivalent",
      "category": "Concept/Twist",
      "twistType": "Risk-Adjusted Discount Rate vs CE",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Sensitivity & Certainty Equivalent"
      ],
      "prompt": "When evaluating a risky project, how does the **Certainty Equivalent (CE)** method differ from using a **Risk-Adjusted Discount Rate (RADR)**?",
      "choices": [
        "Both methods simply multiply $E[PW]$ by $0.50$",
        "CE shrinks numerator cash flows (with $r_f$); RADR raises denominator rate",
        "CE only applies to negative cash flows, whereas RADR only applies to Year 0",
        "CE raises the discount rate above MARR, whereas RADR ignores risk completely"
      ],
      "answerIndex": 1,
      "solution": "**RADR** adds a risk premium to the discount rate ($i_{\\text{risk}} = r_f + \\text{RP}$), implicitly compounding risk exponentially over time. **CE** converts each uncertain cash flow into its guaranteed equivalent ($CE_t = \\alpha_t E[CF_t]$) and discounts at the **risk-free rate $r_f$**.",
      "calculatorTip": "RADR = adjust **rate** (denominator); CE = adjust **cash flows** (numerator) + use $r_f$.",
      "trap": "Never apply BOTH a certainty-equivalent haircut AND a risk-adjusted discount rate—that double-penalizes risk!"
    },
    {
      "id": "w2ec-116",
      "number": 116,
      "subtopic": "Project Abandonment",
      "category": "Concept/Twist",
      "twistType": "Real Option to Abandon",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Project Abandonment"
      ],
      "prompt": "How does having an **option to abandon** a project early (selling equipment for salvage if demand turns out poor in Year 2) affect the project's true Expected Present Worth?",
      "choices": [
        "Increases $E[PW]$ by truncating downside losses",
        "It makes the project's IRR equal to $0\\%$",
        "It leaves $E[PW]$ unchanged because abandonment only affects accounting book value",
        "It decreases $E[PW]$ because early exit always forfeits initial capital"
      ],
      "answerIndex": 0,
      "solution": "Managerial flexibility (**real options**) to abandon a failing project limits worst-case losses to the Year-2 salvage value rather than enduring years of negative cash flows—strictly **increasing** expected value relative to a static commit-forever analysis.",
      "calculatorTip": "Real options (abandon, expand, delay) = **asymmetric upside** $\\implies$ higher $E[PW]$!",
      "trap": "Static PW assumes you passively watch a losing project bleed cash until Year $n$."
    },
    {
      "id": "w2ec-117",
      "number": 117,
      "subtopic": "Discounted Cash Flow",
      "category": "Concept/Twist",
      "twistType": "Cash vs Accrual Accounting",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Discounted Cash Flow"
      ],
      "prompt": "Why does Engineering Economy base PW, AW, and IRR on **cash flows** rather than **accounting net income**?",
      "choices": [
        "Because accounting net income ignores corporate income taxes",
        "Only cash can be reinvested; net income includes non-cash depreciation",
        "Because cash flows are always larger than accounting net income",
        "Because GAAP prohibits using net income for engineering projects"
      ],
      "answerIndex": 1,
      "solution": "Time value of money applies to **cash** when it actually enters or leaves the firm's bank account. Accrual net income deducts non-cash depreciation and books credit sales before cash arrives, distorting project timing and liquidity.",
      "calculatorTip": "Cash is king in DCF: `ATCF = Net Income + Depreciation` (for an all-equity period).",
      "trap": "Never discount accounting net income directly without adding back non-cash depreciation."
    },
    {
      "id": "w2ec-118",
      "number": 118,
      "subtopic": "Cost Estimation",
      "category": "Concept/Twist",
      "twistType": "Power-Sizing (Six-Tenths) Rule",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Cost Estimation"
      ],
      "prompt": "In preliminary plant cost estimation, the **cost-capacity (power-sizing) model** states $C_2 = C_1 (Q_2 / Q_1)^x$. If $x = 0.6$ (the classic six-tenths rule) and plant capacity **doubles** ($Q_2 = 2 Q_1$), what happens to capital cost?",
      "choices": [
        "Cost quadruples ($4.0\\times$) because $x < 1$",
        "Cost doubles ($2.0\\times$) proportionally with capacity",
        "Cost rises by $2^{0.6} \\approx 1.52\\times$ ($+52\\%$)",
        "Cost increases by $0.6\\times$ (actually drops by $40\\%$)"
      ],
      "answerIndex": 2,
      "solution": "With $x = 0.6 < 1$, doubling capacity gives $C_2/C_1 = 2^{0.6} = 1.5157$, meaning unit cost per MW or ton **drops** as size grows (**economies of scale**). If $x > 1$, there are diseconomies of scale; if $x = 1$, cost scales linearly.",
      "calculatorTip": "`x < 1` = economies of scale (doubling size costs **~52% more**, not 100% more!).",
      "trap": "Do not multiply $C_1$ by $0.6$—always raise the capacity ratio $(Q_2/Q_1)$ to the power $x$!"
    },
    {
      "id": "w2ec-119",
      "number": 119,
      "subtopic": "Learning Curve",
      "category": "Concept/Twist",
      "twistType": "Doubling-Rate Cost Reduction",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Learning Curve"
      ],
      "prompt": "Under an **$80\\%$ learning curve**, if the 1st transformer assembly takes **100 labor-hours**, how many labor-hours will the **4th** unit take?",
      "choices": [
        "**51.2 hours**, because four units require $0.80^3$",
        "**80 hours**, because an $80\\%$ curve fixes all subsequent units at 80 hours",
        "**40 hours**, because each unit drops by $20$ hours",
        "**64 hours**"
      ],
      "answerIndex": 3,
      "solution": "Every **doubling** of cumulative output multiplies unit time by the learning rate $s = 0.80$: Unit 1 $= 100\\text{ h}$, Unit 2 $= 80\\text{ h}$, **Unit 4 $= 80 \\times 0.80 = 64\\text{ h}$** (and Unit 8 $= 51.2\\text{ h}$).",
      "calculatorTip": "Doublings: $1 \\to 2$ ($1\\text{st}$), $2 \\to 4$ ($2\\text{nd}$), $4 \\to 8$ ($3\\text{rd}$) $\\implies T_4 = T_1 s^2$.",
      "trap": "Do not use $s^3$ for Unit 4—Unit 4 is only **two** doublings from Unit 1!"
    },
    {
      "id": "w2ec-120",
      "number": 120,
      "subtopic": "Replacement Analysis",
      "category": "Concept/Twist",
      "twistType": "Defender Salvage Value Error",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Replacement Analysis"
      ],
      "prompt": "Why is it an error to **subtract** the defender's current market value ($MV_0$) from the **challenger's initial price** ($P_{\\text{chal}}$) AND also include $MV_0$ as the defender's initial cost?",
      "choices": [
        "It double-counts $MV_0$ in the comparison",
        "It only matters if the defender and challenger have equal lives",
        "It is actually required by the outsider viewpoint",
        "It turns a before-tax analysis into an after-tax analysis"
      ],
      "answerIndex": 0,
      "solution": "In the **outsider viewpoint**, you keep $P_{\\text{def}} = MV_0$ on the defender and $P_{\\text{chal}}$ on the challenger. Alternatively, in the **cash-flow (insider) viewpoint**, you put $0$ on the defender and $(P_{\\text{chal}} - MV_0)$ on the challenger—never both!",
      "calculatorTip": "Pick ONE viewpoint: **Outsider** ($P_{\\text{def}} = MV_0$, $P_{\\text{chal}}$) OR **Insider** ($0$, $P_{\\text{chal}} - MV_0$).",
      "trap": "Mixing both viewpoints double-counts $MV_0$!"
    },
    {
      "id": "w2ec-121",
      "number": 121,
      "subtopic": "Inflation & Perpetuities",
      "category": "Concept/Twist",
      "twistType": "Growing Perpetuity Formula",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Inflation & Perpetuities"
      ],
      "prompt": "A perpetual maintenance contract costs **₱50,000 at Year 1** and grows forever with inflation at $f = 4\\%/\\text{yr}$. If the market discount rate is $i_f = 10\\%/\\text{yr}$, what is its **present worth**?",
      "choices": [
        "$PW = \\dfrac{50{,}000}{0.10} = \\text{₱500,000.00}$",
        "$PW = \\infty$, because costs grow forever",
        "$PW = \\dfrac{50{,}000}{0.10 - 0.04} = \\text{₱833,333.33}$",
        "$PW = \\dfrac{50{,}000}{0.10 + 0.04} = \\text{₱357,142.86}$"
      ],
      "answerIndex": 2,
      "solution": "For a growing perpetuity ($i_f > f$), $PW = \\frac{A_1}{i_f - f} = \\frac{50{,}000}{0.10 - 0.04} = \\text{₱833,333.33}$. Because $i_f > f$, the infinite sum converges; dividing by $i_f$ ignores growth, and adding $i_f + f$ goes the wrong direction.",
      "calculatorTip": "Gordon Growth / Growing Perpetuity: `PW = A_1 / (i - g)` whenever `i > g`.",
      "trap": "Check that $A_1$ is the **Year 1** cash flow (if $A_0$ is today's price, use $A_1 = A_0(1+f)$)."
    },
    {
      "id": "w2ec-122",
      "number": 122,
      "subtopic": "Sensitivity & Breakeven",
      "category": "Concept/Twist",
      "twistType": "Multi-Alternative Crossover",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Sensitivity & Breakeven"
      ],
      "prompt": "When comparing three manufacturing processes (Manual, Semi-Auto, Full-Auto) by annual cost $TC = FC + vQ$, where $FC_{\\text{Man}} < FC_{\\text{Semi}} < FC_{\\text{Auto}}$ and $v_{\\text{Man}} > v_{\\text{Semi}} > v_{\\text{Auto}}$, which process is optimal at **low, medium, and high** volumes?",
      "choices": [
        "Low $Q$: Full-Auto; Medium $Q$: Semi-Auto; High $Q$: Manual",
        "Semi-Auto is never optimal if Manual and Full-Auto exist",
        "Full-Auto is optimal at all volumes if its variable cost is lowest",
        "Low: Manual; Mid: Semi-Auto; High: Full-Auto"
      ],
      "answerIndex": 3,
      "solution": "Plotting $TC(Q)$ for each process, the optimal choice at any $Q$ is the **lowest cost line** (lower envelope): lowest $FC$ wins near $Q=0$, lowest $v$ wins at large $Q$, and intermediate $FC, v$ can win in between if its crossover with Manual occurs before Full-Auto's.",
      "calculatorTip": "Always trace the **lower envelope** of total cost lines from $Q=0$ rightward!",
      "trap": "Note: if Semi-Auto's cost line lies above the intersection of Manual and Full-Auto, Semi-Auto is dominated at every $Q$."
    },
    {
      "id": "w2ec-123",
      "number": 123,
      "subtopic": "Risk & Diversification",
      "category": "Concept/Twist",
      "twistType": "Portfolio Variance Reduction",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Risk & Diversification"
      ],
      "prompt": "When an engineering firm combines two projects whose cash flows are **negatively correlated** ($\\rho < 0$), what happens to the **portfolio's total variance** compared to positively correlated projects?",
      "choices": [
        "Portfolio variance decreases, while expected return stays weighted",
        "Portfolio variance increases because negative correlation amplifies swings",
        "Both expected return and variance drop to zero",
        "Correlation affects expected return, not variance"
      ],
      "answerIndex": 0,
      "solution": "For two assets, $\\sigma_p^2 = w_1^2 \\sigma_1^2 + w_2^2 \\sigma_2^2 + 2 w_1 w_2 \\rho \\sigma_1 \\sigma_2$. When $\\rho < 0$, the covariance term is **negative**, actively cancelling fluctuations and reducing portfolio risk without sacrificing expected return.",
      "calculatorTip": "Negative correlation ($\\rho < 0$) = **best diversification**!",
      "trap": "Expected return is always linear ($E[R_p] = w_1 E_1 + w_2 E_2$), independent of $\\rho$."
    },
    {
      "id": "w2ec-124",
      "number": 124,
      "subtopic": "Monte Carlo Simulation",
      "category": "Concept/Twist",
      "twistType": "Why Use Monte Carlo Over Best/Worst Case?",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Monte Carlo Simulation"
      ],
      "prompt": "Why is **Monte Carlo simulation** superior to a simple **Best-Case / Worst-Case** scenario table for complex engineering investments?",
      "choices": [
        "Best/Worst-case cannot be computed without historical stock prices",
        "Samples joint distributions to estimate $P(PW > 0)$",
        "Monte Carlo requires only 3 simulation runs to be exact",
        "Monte Carlo eliminates all uncertainty and guarantees the project will earn its mean PW"
      ],
      "answerIndex": 1,
      "solution": "Assuming 6 independent inputs all hit their worst values at once exaggerates downside risk. **Monte Carlo** runs thousands of random draws from each input's probability distribution to build a realistic histogram of $PW$ and compute the **probability of losing money** ($P(PW < 0)$).",
      "calculatorTip": "Monte Carlo outputs a full **PW probability distribution** and $P(PW \\ge 0)$.",
      "trap": "Monte Carlo estimates risk probabilities—it does not remove underlying uncertainty."
    },
    {
      "id": "w2ec-125",
      "number": 125,
      "subtopic": "Bond Valuation",
      "category": "Computation",
      "twistType": "Semi-Annual Discount Bond",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Bond Valuation"
      ],
      "prompt": "A ₱100,000 corporate bond matures in **10 years**, pays an **$8\\%$ annual coupon semi-annually** (₱4,000 every 6 months), and is priced to yield **$10\\%$ nominal compounded semi-annually**. What is the **fair present price** of the bond?",
      "choices": [
        "₱87,710.87",
        "₱100,000.00",
        "₱113,590.33",
        "₱87,537.79"
      ],
      "answerIndex": 3,
      "solution": "With semi-annual periods, $n = 20$, coupon $Fr = \\text{₱4,000}$, and periodic yield $i = 10\\%/2 = 5\\%$: $P = 4{,}000(P/A, 5\\%, 20) + 100{,}000(P/F, 5\\%, 20) = 4{,}000(12.46221) + 100{,}000(0.37689) = \\text{₱87,537.79}$. Annualizing gives ₱87,710.87; swapping coupon and yield gives a premium bond (₱113,590.33); ₱100,000 is par.",
      "calculatorTip": "Sanity check: **Coupon ($8\\%$) < Yield ($10\\%$) $\\implies$ Discount Bond ($P < \\text{₱100k}$)**!",
      "trap": "Forgetting to halve the yield ($5\\%$) and double $n$ ($20$) gives ₱87,710.87 instead of ₱87,537.79."
    },
    {
      "id": "w2ec-126",
      "number": 126,
      "subtopic": "Bond Valuation",
      "category": "Concept/Twist",
      "twistType": "Coupon vs Market Yield Relationship",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Bond Valuation"
      ],
      "prompt": "A 15-year bond has a fixed **$9\\%$ coupon rate**. If prevailing market yields for similar-risk bonds **fall to $7\\%$**, how will the bond trade in the secondary market?",
      "choices": [
        "At a premium ($P > \\text{Face Value}$)",
        "At zero value until maturity",
        "At par ($P = \\text{Face Value}$), because face value is contractually fixed",
        "At a discount ($P < \\text{Face Value}$), because yields fell"
      ],
      "answerIndex": 0,
      "solution": "Bond prices move **inversely** to market yields. Because this bond pays $9\\%$ while new issues only pay $7\\%$, investors bid its price **above face value (premium)** until its yield-to-maturity drops to $7\\%$.",
      "calculatorTip": "Yield $\\downarrow \\implies$ Price $\\uparrow$ (**Premium** when $\\text{Coupon} > \\text{Yield}$; **Discount** when $\\text{Coupon} < \\text{Yield}$).",
      "trap": "Never confuse falling yields with falling prices—they move in opposite directions!"
    },
    {
      "id": "w2ec-127",
      "number": 127,
      "subtopic": "Bond Valuation",
      "category": "Concept/Twist",
      "twistType": "Maturity & Interest-Rate Sensitivity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Bond Valuation"
      ],
      "prompt": "Suppose market interest rates suddenly jump by $+2\\%$. Between a **2-year** bond and a **20-year** bond (both $8\\%$ coupon at par), which bond's market price drops **more sharply**?",
      "choices": [
        "Neither drops; bond prices are fixed at par regardless of maturity",
        "The 2-year bond, because it matures sooner",
        "The 20-year bond",
        "Both drop by the exact same percentage because both have an $8\\%$ coupon"
      ],
      "answerIndex": 2,
      "solution": "Longer-maturity bonds have higher **duration** (interest-rate sensitivity). A $+2\\%$ yield jump barely nudges a 2-year bond ($-3.5\\%$) while slamming a 20-year bond ($-17.2\\%$).",
      "calculatorTip": "Longer maturity = **higher interest-rate price risk**!",
      "trap": "Short-term bonds are much less volatile when interest rates move."
    },
    {
      "id": "w2ec-128",
      "number": 128,
      "subtopic": "Financial Ratios",
      "category": "Concept/Twist",
      "twistType": "Why Inventory is Excluded",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Financial Ratios"
      ],
      "prompt": "Why does the **Quick (Acid-Test) Ratio** subtract **Inventory** (and prepaid expenses) from Current Assets before dividing by Current Liabilities?",
      "choices": [
        "Because inventory is never funded by short-term liabilities",
        "Inventory converts to cash slowly and cannot pay immediate short-term bills",
        "Because subtracting inventory makes the Quick Ratio always larger than the Current Ratio",
        "Because inventory is classified as a long-term fixed asset on the balance sheet"
      ],
      "answerIndex": 1,
      "solution": "The **Quick Ratio** $= \\frac{\\text{Cash} + \\text{Marketable Securities} + \\text{Receivables}}{\\text{Current Liabilities}}$ tests immediate solvency without relying on selling inventory. Because inventory is the least liquid current asset, Quick Ratio is always $\\le$ Current Ratio.",
      "calculatorTip": "Quick Ratio = `(Current Assets - Inventory) / Current Liabilities` $\\le$ Current Ratio!",
      "trap": "Never include Inventory in the Quick (Acid-Test) Ratio."
    },
    {
      "id": "w2ec-129",
      "number": 129,
      "subtopic": "Financial Ratios",
      "category": "Concept/Twist",
      "twistType": "Current Ratio vs Quick Ratio Purpose",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Financial Ratios"
      ],
      "prompt": "Why can a manufacturing firm have a healthy **Current Ratio of $2.5$** yet fail to pay its next month's payroll (a **Quick Ratio of $0.6$**)?",
      "choices": [
        "A Current Ratio above $2.0$ always indicates insolvency",
        "Accounts receivable are subtracted from Current Ratio",
        "Current assets are trapped in slow-moving inventory",
        "Its long-term debt is excluded from Current Liabilities"
      ],
      "answerIndex": 2,
      "solution": "If a firm's current assets consist heavily of unsold inventory, Current Ratio looks strong ($2.5$), but **Quick (Acid-Test) Ratio** ($0.6 < 1.0$) exposes an immediate **cash-liquidity crunch**.",
      "calculatorTip": "Big gap between Current Ratio and Quick Ratio $\\implies$ **too much cash trapped in inventory**!",
      "trap": "Do not rely on Current Ratio alone when inventory is hard to liquidate."
    },
    {
      "id": "w2ec-130",
      "number": 130,
      "subtopic": "Elasticity of Demand",
      "category": "Computation",
      "twistType": "Midpoint (Arc) Price Elasticity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Elasticity of Demand"
      ],
      "prompt": "When an electric utility raises off-peak rates from **₱100 to ₱120**, demand drops from **500 to 450 units**. Using the **midpoint (arc) formula**, what is the magnitude of the **price elasticity of demand $|E_d|$**, and is demand elastic or inelastic?",
      "choices": [
        "$0.58$ (**inelastic**, so total revenue rises)",
        "$0.50$ (**elastic**, so total revenue falls)",
        "$1.73$ (**elastic**, so total revenue falls)",
        "$2.00$ (**elastic**, because $\\Delta Q = 50 > \\Delta P = 20$)"
      ],
      "answerIndex": 0,
      "solution": "Midpoint formula: $|E_d| = \\left|\\frac{(450 - 500)/475}{(120 - 100)/110}\\right| = \\frac{0.10526}{0.18182} = 0.58 < 1$. Because $|E_d| < 1$, demand is **inelastic** (customers barely cut usage), so raising price increases total revenue from ₱50,000 to ₱54,000. Note 0.50 uses initial-point base (also inelastic, not elastic!); 1.73 inverts $\\%\\Delta P / \\%\\Delta Q$.",
      "calculatorTip": "Midpoint elasticity divides by averages: `((Q2-Q1)/Q_avg) / ((P2-P1)/P_avg)`.",
      "trap": "Always check revenue: $100\\times 500 = 50\\text{k} \\to 120\\times 450 = 54\\text{k}$ (revenue $\\uparrow$ when price $\\uparrow$ proves **inelastic**!)."
    },
    {
      "id": "w2ec-131",
      "number": 131,
      "subtopic": "Elasticity of Demand",
      "category": "Concept/Twist",
      "twistType": "Revenue Direction Under Price Cut",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Elasticity of Demand"
      ],
      "prompt": "If demand for a product is **price-elastic** ($|E_d| > 1$), what happens to **total revenue** ($TR = P \\cdot Q$) when the firm **cuts its price** by $10\\%$?",
      "choices": [
        "Total revenue stays constant because price and quantity offset",
        "Total revenue increases",
        "Total revenue drops to zero at $|E_d| > 1$",
        "Total revenue decreases, because every unit sells for less"
      ],
      "answerIndex": 1,
      "solution": "When $|E_d| > 1$, $\\%\\Delta Q > \\%\\Delta P$, so a $10\\%$ price cut boosts volume by more than $10\\%$, raising $P \\cdot Q$. Total revenue is maximized precisely at **unit elasticity** ($|E_d| = 1$).",
      "calculatorTip": "Elastic ($|E_d| > 1$): Price $\\downarrow \\implies TR \\uparrow$. Inelastic ($|E_d| < 1$): Price $\\uparrow \\implies TR \\uparrow$.",
      "trap": "Cutting price on an inelastic good (like essential electricity) shrinks revenue."
    },
    {
      "id": "w2ec-132",
      "number": 132,
      "subtopic": "Production Economics",
      "category": "Concept/Twist",
      "twistType": "Short-Run Fixed Input Constraint",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Production Economics"
      ],
      "prompt": "In microeconomics, what causes the **Law of Diminishing Marginal Returns** in a factory?",
      "choices": [
        "Adding variable labor to fixed capital lowers marginal product",
        "Depreciating machinery using Straight-Line instead of DDB",
        "Increasing all inputs (labor, machines, and land) proportionally in the long run",
        "Raising product prices in an elastic market"
      ],
      "answerIndex": 0,
      "solution": "Diminishing marginal returns is strictly a **short-run** phenomenon where at least one factor of production is **fixed**. Crowding more workers onto fixed machines causes marginal product $MP_L$ to fall. (Long-run proportional scaling of all inputs is governed by **returns to scale**, not diminishing returns.)",
      "calculatorTip": "Short-run (1+ fixed input) = **Diminishing Returns**; Long-run (all inputs vary) = **Returns to Scale**.",
      "trap": "Do not confuse diminishing marginal returns with diseconomies of scale."
    },
    {
      "id": "w2ec-133",
      "number": 133,
      "subtopic": "Market Structures",
      "category": "Concept/Twist",
      "twistType": "MR = MC & Shutdown Point",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Market Structures"
      ],
      "prompt": "A competitive firm produces where $MR = MC$, yet its price $P$ is currently **below Average Total Cost ($ATC$)** while still **above Average Variable Cost ($AVC$)**. What should the firm do in the **short run**?",
      "choices": [
        "Shut down immediately, because earning negative accounting profit is always worse than shutting down",
        "Double production to push $P$ above $ATC$",
        "Ignore $AVC$ and compare $P$ only against fixed cost",
        "Keep operating in the short run"
      ],
      "answerIndex": 3,
      "solution": "In the short run, fixed costs $FC$ must be paid even at $Q = 0$. As long as $P > AVC$, each unit earns positive contribution $(P - AVC)$ that **reduces** the firm's loss compared to shutting down (where loss $= FC$). Shutdown occurs only when **$P < AVC$**.",
      "calculatorTip": "Short-run shutdown threshold: **$P < AVC$** (NOT $P < ATC$!).",
      "trap": "Shutting down when $AVC < P < ATC$ makes your loss larger (full $FC$)!"
    },
    {
      "id": "w2ec-134",
      "number": 134,
      "subtopic": "Market Structures",
      "category": "Concept/Twist",
      "twistType": "Price-Taker vs Price-Maker",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Market Structures"
      ],
      "prompt": "Why does a **monopolist** charge a higher price and produce less output than a **perfectly competitive** industry with identical cost curves?",
      "choices": [
        "Because a monopolist has $MR = P$ at all output levels",
        "Because a monopolist always minimizes $ATC$ at zero profit",
        "Downward-sloping demand gives $MR < P$, restricting output",
        "Because perfect competition prohibits firms from setting $MR = MC$"
      ],
      "answerIndex": 2,
      "solution": "In **perfect competition**, each firm is a price-taker ($P = MR = MC$). A **monopolist** must lower price on all units to sell one more, so $MR < P$. Setting $MR = MC$ therefore yields a smaller quantity $Q_M < Q_C$ and a markup $P_M > MC$.",
      "calculatorTip": "Competition: $P = MR = MC$. Monopoly: $P > MR = MC$ (restricted output, deadweight loss).",
      "trap": "A monopolist does NOT charge infinite price—it is still constrained by market demand."
    },
    {
      "id": "w2ec-135",
      "number": 135,
      "subtopic": "Financial Ratios",
      "category": "Concept/Twist",
      "twistType": "EBIT vs Net Income in TIE",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Financial Ratios"
      ],
      "prompt": "Why does the **Times Interest Earned (Interest Coverage) Ratio** divide **EBIT** (Earnings Before Interest and Taxes) by Interest Expense rather than dividing Net Income by Interest Expense?",
      "choices": [
        "Because TIE measures inventory speed rather than debt-service safety",
        "Interest is paid from pre-tax EBIT before corporate income taxes",
        "Because Net Income is always larger than EBIT",
        "Because Interest Expense is added to Net Income on the balance sheet"
      ],
      "answerIndex": 1,
      "solution": "$\\text{TIE} = \\frac{\\text{EBIT}}{\\text{Interest Expense}}$ measures how many times operating earnings can cover mandatory interest payments. Since interest is tax-deductible (paid before taxes), EBIT is the true cash-earnings cushion available to bondholders/lenders.",
      "calculatorTip": "Always use **EBIT** (before interest & taxes) in the numerator of TIE!",
      "trap": "Using after-tax Net Income understates the company's true interest coverage cushion."
    },
    {
      "id": "w2ec-136",
      "number": 136,
      "subtopic": "Financial Ratios",
      "category": "Concept/Twist",
      "twistType": "COGS vs Sales in Inventory Turnover",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Financial Ratios"
      ],
      "prompt": "When computing **Inventory Turnover**, why is **Cost of Goods Sold (COGS)** preferred over Gross Sales in the numerator?",
      "choices": [
        "Because Gross Sales excludes credit sales",
        "Because higher Inventory Turnover always indicates obsolete stock",
        "Both COGS and Average Inventory are valued at cost",
        "Because COGS is always larger than Gross Sales"
      ],
      "answerIndex": 2,
      "solution": "Inventory on the balance sheet is recorded at **cost**, not retail selling price. Dividing **COGS** (at cost) by **Average Inventory** (at cost) yields an apples-to-apples physical turnover rate; higher turnover means faster cash conversion and less tied-up working capital.",
      "calculatorTip": "Apples-to-apples: `Inventory Turnover = COGS / Avg Inventory` (both at cost!).",
      "trap": "Using Sales instead of COGS artificially inflates inventory turnover by the profit margin."
    },
    {
      "id": "w2ec-137",
      "number": 137,
      "subtopic": "Economic vs Accounting Profit",
      "category": "Concept/Twist",
      "twistType": "Implicit Costs Included",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Economic vs Accounting Profit"
      ],
      "prompt": "An engineer quits a **₱900,000/yr** salaried job and invests **₱2,000,000** of savings (previously earning $5\\% = \\text{₱100,000/yr}$) into a solo consultancy that earns **₱1,100,000/yr** in accounting profit. What is the **economic profit**?",
      "choices": [
        "**₱200,000/yr** (subtracting only foregone salary)",
        "**₱1,100,000/yr** (identical to accounting profit)",
        "**$-\\text{₱900,000/yr}$** (subtracting the full ₱2M principal)",
        "**₱100,000/yr** ($1{,}100{,}000 - 900{,}000 - 100{,}000$)"
      ],
      "answerIndex": 3,
      "solution": "**Economic Profit = Accounting Profit $-$ Implicit Opportunity Costs** $= 1{,}100{,}000 - (900{,}000\\text{ foregone salary} + 100{,}000\\text{ foregone interest}) = \\mathbf{\\text{₱100,000/yr}}$. Zero economic profit means earning a normal return covering all opportunity costs.",
      "calculatorTip": "Subtract BOTH **foregone salary** AND **foregone return on owner's capital**!",
      "trap": "Accounting profit ignores implicit opportunity costs."
    },
    {
      "id": "w2ec-138",
      "number": 138,
      "subtopic": "Welfare Economics",
      "category": "Concept/Twist",
      "twistType": "Price Ceiling & Deadweight Loss",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Welfare Economics"
      ],
      "prompt": "If a government imposes a binding **price ceiling** below the competitive equilibrium price $P^*$, what happens to **total economic surplus** (Consumer + Producer Surplus)?",
      "choices": [
        "Total surplus stays identical; it simply transfers from producers to consumers",
        "Producer surplus increases due to higher quantity sold",
        "Total surplus falls by a deadweight loss due to the shortage",
        "Total surplus increases because consumers pay a lower price"
      ],
      "answerIndex": 2,
      "solution": "A binding price ceiling ($P_{\\text{cap}} < P^*$) cuts quantity supplied below $Q^*$, creating a **shortage** and eliminating trades where buyers valued the good more than marginal cost—generating a permanent **deadweight loss**.",
      "calculatorTip": "Binding price floor or ceiling $\\implies$ lower quantity traded $\\implies$ **Deadweight Loss**!",
      "trap": "Lower price does NOT help consumers who cannot buy the good due to the shortage."
    },
    {
      "id": "w2ec-139",
      "number": 139,
      "subtopic": "Supply & Demand",
      "category": "Concept/Twist",
      "twistType": "Simultaneous Shift Ambiguity",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Supply & Demand"
      ],
      "prompt": "In the copper wire market, **demand increases** (more EVs and solar grids) at the same time **supply decreases** (mine strikes). What happens to equilibrium price $P^*$ and quantity $Q^*$?",
      "choices": [
        "$Q^*$ definitely decreases, whereas $P^*$ is ambiguous",
        "Both $P^*$ and $Q^*$ definitely increase",
        "**$P^*$ rises, while $Q^*$ is ambiguous**",
        "Both $P^*$ and $Q^*$ remain unchanged because the shifts cancel"
      ],
      "answerIndex": 2,
      "solution": "Higher demand pushes $P^* \\uparrow$ and $Q^* \\uparrow$; lower supply pushes $P^* \\uparrow$ and $Q^* \\downarrow$. Both push **$P^*$ up**, so $P^*$ **definitely rises**, while $Q^*$ moves in opposite directions and is **ambiguous** without magnitudes.",
      "calculatorTip": "Opposite shifts along $Q$: **$P$ is certain, $Q$ is ambiguous**!",
      "trap": "Never say both $P$ and $Q$ are certain when both curves shift."
    },
    {
      "id": "w2ec-140",
      "number": 140,
      "subtopic": "Bond Valuation",
      "category": "Concept/Twist",
      "twistType": "Callable Bond Risk",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Bond Valuation"
      ],
      "prompt": "Why does a **callable bond** typically offer a slightly **higher coupon/yield** than an otherwise identical non-callable bond?",
      "choices": [
        "Compensates for call risk (early redemption when market rates drop)",
        "Because callable bonds mature later than non-callable bonds",
        "Because callable bonds are exempt from default risk",
        "Because investors can force the issuer to buy back the bond at any time"
      ],
      "answerIndex": 0,
      "solution": "A **call provision** gives the issuer the option to buy back the bond early when market rates fall (refinancing cheaper). That caps the bondholder's price upside and exposes them to reinvestment risk, so investors demand a higher yield. (Investor-exercised early redemption is a putable bond.)",
      "calculatorTip": "Callable = **issuer's option** (hurts bondholder $\\implies$ higher yield); Putable = **holder's option**.",
      "trap": "Do not confuse a callable bond (issuer's right) with a putable bond (holder's right)."
    },
    {
      "id": "w2ec-141",
      "number": 141,
      "subtopic": "Bond Yield",
      "category": "Computation",
      "twistType": "1-Year Total Yield vs Current Yield",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Bond Yield"
      ],
      "prompt": "An investor buys a **₱10,000** par bond with **1 year remaining** to maturity and a **$6\\%$ annual coupon** (₱600) for a discounted price of **₱9,200**. What is the **total 1-year yield (YTM)**?",
      "choices": [
        "$14.00\\%$",
        "$6.52\\%$",
        "$15.22\\%$",
        "$6.00\\%$"
      ],
      "answerIndex": 2,
      "solution": "In 1 year, the investor receives ₱600 coupon PLUS ₱10,000 face value (a ₱800 capital gain over the ₱9,200 purchase price), totaling ₱1,400 profit on ₱9,200 invested: $\\text{YTM} = \\frac{600 + 800}{9{,}200} = 15.22\\%$. Note 6.52% is the **current yield** (ignoring capital gain); $6.00\\%$ is coupon rate; $14.00\\%$ divides ₱1,400 by par ₱10,000.",
      "calculatorTip": "Total 1-yr return = `(Coupon + Capital Gain) / Purchase Price`!",
      "trap": "Current yield ($600/9{,}200$) misses the ₱800 gain to par at maturity."
    },
    {
      "id": "w2ec-142",
      "number": 142,
      "subtopic": "Macroeconomics",
      "category": "Concept/Twist",
      "twistType": "Nominal vs Real GDP Deflator",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Macroeconomics"
      ],
      "prompt": "If a country's **Nominal GDP** grows by $8\\%$ in a year while the **GDP Deflator (price level)** rises by $5\\%$, what does **Real GDP** measure?",
      "choices": [
        "Total money spent at current prices, growing by $8\\%$",
        "Output plus inflation, growing by $13\\%$",
        "Only exports minus imports",
        "Physical output at base-year prices (~$2.86\\%$)"
      ],
      "answerIndex": 3,
      "solution": "**Nominal GDP** uses current prices (mixing quantity growth and inflation). **Real GDP** $= \\frac{\\text{Nominal GDP}}{\\text{GDP Deflator}/100}$ holds prices fixed at a base year to isolate true **physical production growth** ($1.08/1.05 - 1 = 2.86\\%$).",
      "calculatorTip": "Real GDP strips out inflation: `Real = Nominal / Deflator`.",
      "trap": "Never mistake nominal GDP inflation for real economic growth."
    },
    {
      "id": "w2ec-143",
      "number": 143,
      "subtopic": "Financial Ratios",
      "category": "Concept/Twist",
      "twistType": "DuPont Decomposition of ROE",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Financial Ratios"
      ],
      "prompt": "According to the **DuPont Identity**, Return on Equity ($\\text{ROE} = \\text{Net Income}/\\text{Equity}$) equals the product of which three operational/financial drivers?",
      "choices": [
        "Profit Margin $\\times$ Asset Turnover $\\times$ Equity Multiplier",
        "Current Ratio $\\times$ Quick Ratio $\\times$ Inventory Turnover",
        "ROA $\\times$ Interest Coverage $\\times$ Dividend Payout",
        "Gross Margin $\\times$ Debt Ratio $\\times$ Tax Rate"
      ],
      "answerIndex": 0,
      "solution": "$\\frac{NI}{\\text{Sales}} \\times \\frac{\\text{Sales}}{\\text{Assets}} \\times \\frac{\\text{Assets}}{\\text{Equity}} = \\frac{NI}{\\text{Equity}} = \\text{ROE}$. Thus ROE rises via higher profitability, better asset efficiency, or higher financial leverage.",
      "calculatorTip": "DuPont 3 levers: **Margin** (profitability) $\\times$ **Turnover** (efficiency) $\\times$ **Leverage**.",
      "trap": "High ROE driven solely by extreme leverage (Equity Multiplier) carries higher bankruptcy risk."
    },
    {
      "id": "w2ec-144",
      "number": 144,
      "subtopic": "Decision Synthesis",
      "category": "Concept/Twist",
      "twistType": "Unified Decision Criterion Check",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Decision Synthesis"
      ],
      "prompt": "Which single criterion is **universally valid** (never suffers from scale distortion, multiple roots, or reinvestment-rate bias) for BOTH independent and mutually exclusive projects of equal life?",
      "choices": [
        "Standalone Internal Rate of Return (IRR)",
        "PW or AW evaluated at the firm's MARR",
        "Standalone Conventional Benefit-Cost Ratio ($B/C$)",
        "Simple Payback Period"
      ],
      "answerIndex": 1,
      "solution": "**PW (and AW) at MARR** directly measures net peso wealth added above the MARR, avoids multiple roots, assumes realistic reinvestment at MARR, and handles mutually exclusive scale differences automatically. IRR and $B/C$ require incremental analysis for mutually exclusive choices, and payback ignores post-payback flows.",
      "calculatorTip": "When in doubt on a tough comparison: **Maximize PW (or AW) at MARR**!",
      "trap": "Standalone IRR and standalone $B/C$ can both pick the wrong mutually exclusive project."
    },
    {
      "id": "w2ec-145",
      "number": 145,
      "subtopic": "Cost of Capital (WACC)",
      "category": "Concept/Twist",
      "twistType": "After-Tax WACC Weighting",
      "sourceTag": "Original Wave 2",
      "prcTopic": "I. Engineering Economics",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Cost of Capital (WACC)"
      ],
      "prompt": "A utility finances projects with $40\\%$ debt (before-tax cost $10\\%$, tax rate $25\\%$) and $60\\%$ equity (cost $15\\%$). Why is its **after-tax Weighted Average Cost of Capital (WACC)** $12.0\\%$ rather than $13.0\\%$?",
      "choices": [
        "Because equity dividends are tax-deductible, lowering equity cost to $11.25\\%$",
        "Tax-deductible debt cuts debt cost to $7.5\\%$, yielding $\\text{WACC} = 12.0\\%$",
        "Because WACC ignores equity cost whenever debt is below $50\\%$",
        "Because WACC takes the simple unweighted average of debt and equity"
      ],
      "answerIndex": 1,
      "solution": "$\\text{WACC} = w_d i_d(1 - t) + w_e i_e = 0.40(10\\%)(1 - 0.25) + 0.60(15\\%) = 3.0\\% + 9.0\\% = \\mathbf{12.0\\%}$. Only debt interest enjoys a corporate tax shield; equity dividends are paid out of after-tax profits.",
      "calculatorTip": "WACC formula: `w_d * i_d * (1 - t) + w_e * i_e`.",
      "trap": "Do not apply $(1 - t)$ to equity cost $i_e$—dividends are not tax-deductible!"
    }
  ]
});
