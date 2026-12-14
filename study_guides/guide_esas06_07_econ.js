window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-06-07",
  "subject": "ESAS",
  "code": "ESAS 06–07",
  "title": "Engineering Economics 1 & 2",
  "subtitle": "How money changes value over time, plus depreciation, depletion, comparing engineering machines, bonds, break-even, and core economics terms.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 06–07",
  "readMinutes": 24,
  "practiceHash": "#/ESAS/Engineering%20Economics%201",
  "intro": "Engineering Economics answers one practical question: when two engineering plans spend and earn pesos in different years, which plan is actually better? This paper teaches every idea from scratch—starting from how interest works, defining every single letter in every formula, showing general solving steps and exam twists, and flagging a printed typo in Excel's Notes.",
  "sections": [
    {
      "id": "econ-errata",
      "heading": "Fix This Typo in Your Excel Notes First",
      "blocks": [
        {
          "type": "alert",
          "title": "Wrong Formula Printed in Notes - Engineering Economics - Page 02.pdf",
          "body": "For Sum-of-the-Years'-Digits (SYD) depreciation, Excel's Notes print $\\sum \\text{year} = \\dfrac{n(n-1)}{2}$ — **that is WRONG!** Adding $1 + 2 + \\dots + n$ is always **$\\sum \\text{year} = \\dfrac{n(n+1)}{2}$**. For $n = 5$ years, $1+2+3+4+5 = 15$, NOT $10$."
        }
      ]
    },
    {
      "id": "simple-compound-rates",
      "heading": "1. Simple Interest, Compound Interest, Discount & Inflation",
      "lead": "Money has a time value: ₱1,000 today is worth more than ₱1,000 a year from now because today's money can be invested to earn interest.",
      "blocks": [
        {
          "type": "concept",
          "title": "Simple Interest (Exact vs. Ordinary) & Upfront Bank Discount",
          "body": "**Simple interest** only charges interest on the original starting amount ($P$)—never on past interest. In a **discounted loan**, the bank subtracts the interest upfront before handing you the cash, so your true interest rate is higher than the advertised discount rate.",
          "formulas": [
            {
              "label": "Simple Interest Earned",
              "eq": "I = P \\, r \\, t",
              "vars": [
                [
                  "$I$",
                  "interest earned or paid (₱)"
                ],
                [
                  "$P$",
                  "principal: starting money borrowed or invested (₱)"
                ],
                [
                  "$r$",
                  "annual simple interest rate as a decimal (e.g., `0.09` for 9%)"
                ],
                [
                  "$t$",
                  "time in years: **ordinary (Banker's)** uses $\\text{days}/360$; **exact** uses $\\text{days}/365$ (or $\\text{days}/366$ in a leap year)"
                ]
              ],
              "steps": [
                "Check whether the problem asks for **ordinary** (divide days by 360) or **exact** simple interest (divide by 365, or 366 in a leap year).",
                "Count the exact number of days between the start date and end date (exclude the start day, include the end day).",
                "Convert the rate $r$ to a decimal, form $t = \\text{days}/\\text{year-length}$, and multiply $P \\cdot r \\cdot t$."
              ],
              "variations": [
                "**Ordinary (Banker's) rule:** When the problem does not say exact or ordinary, exams normally default to ordinary ($\\text{days}/360$ or 30 days per month).",
                "**Leap-year check:** Years divisible by 4 (like 1996, 2000, 2024) give February 29 days and an exact denominator of 366.",
                "**Reverse-solving:** Given $I$, find rate $r = I/(Pt)$ or principal $P = I/(rt)$."
              ],
              "example": "Given $P = \\text{₱40,000}$ at $r = 9\\%$ exact simple interest from Feb 10 to May 20, **2024** (leap year: Feb has 29 days, year has 366 days). Days $= (29 - 10) + 31 + 30 + 20 = 100$. Plug in: $I = 40{,}000(0.09)(100/366) =$ **₱983.61**.",
              "trap": "Always check if the year is divisible by 4 on exact simple interest problems—missing Feb 29 changes both the day count and the 366 denominator!",
              "problem": "Compute the **exact simple interest** on a **₱40,000** loan at **$9\\%$** per year from **February 10 to May 20, 2024** (leap year).",
              "answer": "**₱983.61**.",
              "walkthrough": "2024 is a leap year (Feb has 29 days, year has 366 days). Exact days $= (29 - 10) + 31 + 30 + 20 = 100$. $I = 40{,}000(0.09)(100/366) = \\text{₱}983.61$."
            },
            {
              "label": "Future Total Amount Under Simple Interest",
              "eq": "F = P(1 + r t)",
              "vars": [
                [
                  "$F$",
                  "future total amount repaid or accumulated at the end (₱)"
                ],
                [
                  "$P$",
                  "principal: starting amount borrowed or invested (₱)"
                ],
                [
                  "$r$",
                  "annual simple interest rate (as a decimal)"
                ],
                [
                  "$t$",
                  "duration of the loan or investment (years)"
                ]
              ],
              "steps": [
                "Convert the given time into years $t$ (months divided by 12, or days divided by 360/365/366).",
                "Compute the growth multiplier $(1 + r t)$ using decimal $r$.",
                "Multiply $P$ by $(1 + r t)$ to get total repayment $F$."
              ],
              "variations": [
                "**Finding starting principal $P$:** Divide the known maturity amount by the multiplier, $P = F/(1 + rt)$.",
                "**Finding rate $r$ from $P$ and $F$:** Rearrange to $r = (F/P - 1)/t$.",
                "**Finding time $t$:** Rearrange to $t = (F/P - 1)/r$."
              ],
              "example": "Given $P = \\text{₱25,000}$ borrowed at $r = 8\\%$ ordinary simple interest for 9 months ($t = 9/12 = 0.75$ yr). Plug in: $F = 25{,}000(1 + 0.08 \\times 0.75) = 25{,}000(1.06) =$ **₱26,500.00**.",
              "problem": "Find the maturity total on **₱25,000** borrowed at **$8\\%$** ordinary simple interest for **9 months**.",
              "answer": "**₱26,500.00**.",
              "walkthrough": "$t = 9/12 = 0.75\\text{ yr}$, so $F = 25{,}000(1 + 0.08 \\times 0.75) = \\text{₱}26{,}500.00$."
            },
            {
              "label": "Upfront Bank Discount vs. True Interest Rate",
              "eq": "i = \\frac{d}{1 - d}",
              "vars": [
                [
                  "$i$",
                  "true effective interest rate actually paid on the cash received (decimal)"
                ],
                [
                  "$d$",
                  "upfront discount rate deducted by the bank on a 1-year note (decimal)"
                ]
              ],
              "steps": [
                "Convert the advertised upfront discount rate $d$ to a decimal.",
                "Compute the fraction of cash you actually walk away with: $(1 - d)$.",
                "Divide $d$ by $(1 - d)$ and convert back to a percentage."
              ],
              "variations": [
                "**Reverse-solving for $d$:** Given the true rate $i$, the matching discount rate is $d = i / (1 + i)$.",
                "**Shorter or longer notes ($t$ years):** Cash received is $P_{\\text{cash}} = F(1 - d t)$, so face value needed to take home $P_{\\text{cash}}$ is $F = P_{\\text{cash}}/(1 - dt)$.",
                "**Checking with pesos:** On a ₱100,000 note with 12% discount, you take home ₱88,000 and repay ₱100,000—interest is ₱12,000 on ₱88,000 ($12/88 = 13.64\\%$)."
              ],
              "example": "Given a 1-year bank loan with a 12% upfront discount rate ($d = 0.12$). Plug in: $i = 0.12 / (1 - 0.12) = 0.12 / 0.88 = 0.1364 =$ **13.64%** true annual interest.",
              "trap": "The true interest rate $i$ is ALWAYS higher than the discount rate $d$ because you pay interest on money the bank kept upfront!",
              "problem": "A 1-year bank loan deducts a **$12\\%$** discount upfront ($d = 0.12$). What is the borrower's true effective annual interest rate $i$?",
              "answer": "**$13.64\\%$**.",
              "walkthrough": "You only receive $1 - d = 88\\%$ of the face value, so $i = d/(1-d) = 0.12/0.88 = 13.64\\%$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Compound Interest, Effective Rate & Payment-Period Mismatch",
          "body": "**Compound interest** earns interest on your past interest too. Banks quote a yearly label (**nominal rate**, $r$) but add interest $m$ times a year (e.g., monthly, $m = 12$). Because interest compounds inside the year, your **true yearly growth** (**effective annual rate**, $i_{\\text{eff}}$) is slightly higher than $r$.",
          "formulas": [
            {
              "label": "Effective Annual Rate (Discrete Compounding)",
              "eq": "i_{\\text{eff}} = \\left(1 + \\frac{r}{m}\\right)^m - 1",
              "vars": [
                [
                  "$i_{\\text{eff}}$",
                  "effective annual rate: actual percentage growth over 1 full year (decimal)"
                ],
                [
                  "$r$",
                  "nominal annual rate: advertised yearly rate (decimal, e.g., `0.12`)"
                ],
                [
                  "$m$",
                  "compounding periods per year (`12` monthly, `4` quarterly, `2` semi-annually, `365` daily)"
                ]
              ],
              "steps": [
                "Convert the advertised nominal rate $r$ to a decimal and identify $m$ from the compounding word (monthly $= 12$, quarterly $= 4$, etc.).",
                "Divide $r / m$ to get the rate per compounding period, then add 1.",
                "Raise $(1 + r/m)$ to the power $m$, subtract 1, and express as a percentage."
              ],
              "variations": [
                "**Comparing two bank offers:** Convert both loans/investments to $i_{\\text{eff}}$—pick the higher $i_{\\text{eff}}$ for savings, or lower $i_{\\text{eff}}$ for loans.",
                "**Finding nominal rate $r$ from $i_{\\text{eff}}$:** Reverse it via $r = m\\left[(1 + i_{\\text{eff}})^{1/m} - 1\\right]$.",
                "**Matching two different nominal rates:** Set $(1 + r_1/m_1)^{m_1} = (1 + r_2/m_2)^{m_2}$ and solve for the unknown nominal rate."
              ],
              "example": "Given 12% nominal rate compounded monthly ($r = 0.12, m = 12$). Plug in: $i_{\\text{eff}} = (1 + 0.12/12)^{12} - 1 = 1.01^{12} - 1 = 0.126825 =$ **12.68%**.",
              "problem": "Find the **effective annual rate** corresponding to **$12\\%$** nominal interest compounded **monthly**.",
              "answer": "**$12.68\\%$**.",
              "walkthrough": "$i_{\\text{eff}} = (1 + 0.12/12)^{12} - 1 = 1.01^{12} - 1 = 12.68\\%$."
            },
            {
              "label": "Effective Annual Rate (Continuous Compounding)",
              "eq": "i_{\\text{eff}} = e^r - 1",
              "vars": [
                [
                  "$i_{\\text{eff}}$",
                  "effective annual rate under nonstop instant compounding (decimal)"
                ],
                [
                  "$r$",
                  "nominal annual rate compounded continuously (decimal)"
                ],
                [
                  "$e$",
                  "Euler's constant ($\\approx 2.7183$, built into your scientific calculator)"
                ]
              ],
              "steps": [
                "Confirm the problem says **compounded continuously**.",
                "Convert the nominal rate $r$ to a decimal.",
                "Compute $e^r$ on your calculator and subtract 1."
              ],
              "variations": [
                "**Future worth over $t$ years:** Skip the effective rate step if you want via $F = P e^{r t}$.",
                "**Finding nominal $r$ from $i_{\\text{eff}}$:** Take the natural log, $r = \\ln(1 + i_{\\text{eff}})$.",
                "**Doubling time:** Set $e^{rt} = 2 \\implies t = \\ln(2)/r \\approx 0.693/r$."
              ],
              "example": "Given 12% nominal rate compounded continuously ($r = 0.12$). Plug in: $i_{\\text{eff}} = e^{0.12} - 1 = 1.127497 - 1 =$ **12.75%** (the upper bound for 12% nominal rate under continuous compounding.).",
              "problem": "Compute the effective annual interest rate for **$12\\%$** nominal interest compounded **continuously**.",
              "answer": "**$12.75\\%$**.",
              "walkthrough": "$i_{\\text{eff}} = e^{0.12} - 1 = 1.1275 - 1 = 12.75\\%$."
            },
            {
              "label": "Effective Rate Per Payment Period (Rate-Timing Mismatch)",
              "eq": "i_{\\text{pay}} = \\left(1 + \\frac{r}{m}\\right)^{m/p} - 1",
              "vars": [
                [
                  "$i_{\\text{pay}}$",
                  "true interest rate per payment gap (what you plug into annuity formulas!)"
                ],
                [
                  "$r$",
                  "nominal annual interest rate (decimal)"
                ],
                [
                  "$m$",
                  "number of compounding periods per year"
                ],
                [
                  "$p$",
                  "number of cash payments or deposits made per year"
                ]
              ],
              "steps": [
                "Identify how many times per year interest compounds ($m$) and how many times per year cash changes hands ($p$).",
                "Find the exponent $m / p$ (number of compounding cycles tucked inside one payment gap).",
                "Compute $i_{\\text{pay}}$ and plug that rate—along with total payments $n = p \\times \\text{years}$—into your annuity formula."
              ],
              "variations": [
                "**Continuous compounding with $p$ payments/yr:** Replace $(1 + r/m)^{m/p}$ with $e^{r/p} - 1$.",
                "**More payments than compoundings ($p > m$):** The exponent $m/p$ is simply a fraction (e.g., quarterly compounding $m=4$ with monthly payments $p=12$ gives exponent $4/12 = 1/3$).",
                "**Matched timing ($m = p$):** Exponent is 1, reducing cleanly to $i_{\\text{pay}} = r/m$."
              ],
              "example": "Given deposits every 6 months ($p = 2$) at 8% compounded quarterly ($r = 0.08, m = 4$). Here $m/p = 4/2 = 2$ quarters per deposit. Plug in: $i_{\\text{pay}} = (1 + 0.08/4)^2 - 1 = 1.02^2 - 1 =$ **4.04%** per 6-month deposit (NOT 4.00%!).",
              "trap": "Whenever payment timing does NOT match compounding timing, ALWAYS compute $i_{\\text{pay}}$ first before using any annuity formula.",
              "problem": "**Decision Pair (Compounding vs. Payment Period):** Deposits occur **every 6 months** ($p=2/\\text{yr}$) in an account paying **$8\\%$ compounded quarterly** ($m=4/\\text{yr}$). What effective rate applies per 6-month deposit?",
              "answer": "**$4.04\\%$** per 6-month period (NOT $4.00\\%$).",
              "walkthrough": "Each 6-month payment spans $m/p = 4/2 = 2$ quarterly periods at $2\\%$ each: $i_{\\text{pay}} = 1.02^2 - 1 = 4.04\\%$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Inflation: Real Growth vs. Market (Combined) Rate",
          "body": "**Inflation** ($f$) means prices rise every year, so each peso buys less. If you want your actual buying power to grow by a **real rate** $i_r$ while prices inflate at rate $f$, your bank account must earn a higher **market (combined) rate** $i_f$.",
          "formulas": [
            {
              "label": "Market (Inflation-Adjusted) Interest Rate",
              "eq": "i_f = i_r + f + i_r f",
              "vars": [
                [
                  "$i_f$",
                  "market (combined/inflation-adjusted) interest rate shown on bank statements (decimal)"
                ],
                [
                  "$i_r$",
                  "real interest rate: true growth in purchasing power after inflation (decimal)"
                ],
                [
                  "$f$",
                  "annual inflation rate: how fast prices rise each year (decimal)"
                ]
              ],
              "steps": [
                "Convert the desired real rate $i_r$ and inflation rate $f$ to decimals.",
                "Add $i_r + f$, then also add their product $i_r \\cdot f$.",
                "Convert $i_f$ back to a percentage (equivalently compute $(1 + i_r)(1 + f) - 1$)."
              ],
              "variations": [
                "**Finding true real rate $i_r$:** When given bank rate $i_f$ and inflation $f$, solve $i_r = (i_f - f)/(1 + f)$.",
                "**Future buying power of savings:** An amount $P$ invested at market rate $i_f$ for $n$ years has today's buying power equal to $P \\left(\\frac{1 + i_f}{1 + f}\\right)^n = P(1 + i_r)^n$.",
                "**Future cost of an item:** An item costing ₱$C$ today will cost $C(1 + f)^n$ after $n$ years of inflation."
              ],
              "example": "Given desired real growth $i_r = 8\\%$ ($0.08$) during $f = 5\\%$ ($0.05$) annual inflation. Plug in: $i_f = 0.08 + 0.05 + (0.08)(0.05) = 0.134 =$ **13.40%** (not 13.00%!).",
              "trap": "Never just add $i_r + f$—dropping the cross-term $i_r f$ is the #1 inflation exam mistake!",
              "problem": "To earn a **real return of $8\\%$** while annual inflation runs at **$5\\%$**, what market (combined) rate $i_f$ must an investment yield?",
              "answer": "**$13.40\\%$** (not $13.00\\%$).",
              "walkthrough": "Apply Fisher's exact equation $i_f = i_r + f + i_r f = 0.08 + 0.05 + (0.08)(0.05) = 13.40\\%$."
            }
          ]
        }
      ]
    },
    {
      "id": "factors-annuities-gradients",
      "heading": "2. Moving Money Across Time: Factors, Annuities & Gradients",
      "lead": "Almost every Eng Econ problem boils down to converting between three patterns: a lump sum today ($P$), a lump sum later ($F$), or equal repeating payments ($A$).",
      "blocks": [
        {
          "type": "table",
          "caption": "Quick Reference: The Six Core Time-Value Factors `(Find / Given, i, n)`",
          "headers": [
            "Factor Name",
            "Notation",
            "Formula",
            "What It Converts"
          ],
          "rows": [
            [
              "**Single-Payment Compound Amount**",
              "$(F/P, i, n)$",
              "$(1 + i)^n$",
              "Moves 1 lump sum $P$ **forward** $n$ periods to $F$."
            ],
            [
              "**Single-Payment Present Worth**",
              "$(P/F, i, n)$",
              "$(1 + i)^{-n}$",
              "Moves 1 future sum $F$ **back** $n$ periods to today ($P$)."
            ],
            [
              "**Uniform Series Compound Amount**",
              "$(F/A, i, n)$",
              "$\\dfrac{(1 + i)^n - 1}{i}$",
              "Turns $n$ equal payments $A$ into their total future savings $F$."
            ],
            [
              "**Sinking Fund Factor**",
              "$(A/F, i, n)$",
              "$\\dfrac{i}{(1 + i)^n - 1}$",
              "Finds the equal saving $A$ needed each period to hit target $F$."
            ],
            [
              "**Uniform Series Present Worth**",
              "$(P/A, i, n)$",
              "$\\dfrac{1 - (1 + i)^{-n}}{i}$",
              "Turns $n$ equal future payments $A$ into one lump sum today ($P$)."
            ],
            [
              "**Capital Recovery Factor**",
              "$(A/P, i, n)$",
              "$\\dfrac{i(1 + i)^n}{(1 + i)^n - 1}$",
              "Turns a loan or equipment cost $P$ today into equal payments $A$."
            ]
          ],
          "vars": [
            [
              "$P$",
              "Present Worth: lump sum at time $t = 0$ (today, ₱)"
            ],
            [
              "$F$",
              "Future Worth: lump sum at the end of period $n$ (₱)"
            ],
            [
              "$A$",
              "Annuity: equal repeating cash flow paid every period for $n$ periods (₱/period)"
            ],
            [
              "$i$",
              "effective interest rate per payment period (as a decimal)"
            ],
            [
              "$n$",
              "total number of periods or payments"
            ]
          ],
          "note": "Handy identity tested in exams: **$(A/P, i, n) - (A/F, i, n) = i$** (paying off a loan means paying yearly interest $i$ plus a sinking fund to repay the principal).",
          "problem": "When setting up a factor notation `(X / Y, i, n)`, which symbol goes on the left (numerator) and which goes on the right—and which factor converts a loan amount today into equal annual payments?",
          "answer": "`(Find / Given, i, n)`: **unknown to find** on the left, **known value** on the right. Loan amortization uses **Capital Recovery `(A / P, i, n)`**.",
          "walkthrough": "Multiply the known value by `(Find / Given)` so the given unit cancels out cleanly—e.g., $A = P(A/P, i, n)$."
        },
        {
          "type": "concept",
          "title": "Single-Payment & Uniform Series (Ordinary Annuity) Formulas",
          "body": "Draw a quick timeline before touching your calculator: mark **today** as $t = 0$, put arrows for every cash flow, match the rate $i$ to the exact period spacing, and pick the factor that converts your **Given** pattern into your **Find** pattern.",
          "formulas": [
            {
              "label": "Single-Payment Compound Amount (F/P, i, n)",
              "eq": "F = P(1 + i)^n",
              "vars": [
                [
                  "$F$",
                  "future lump sum after $n$ compounding periods (₱)"
                ],
                [
                  "$P$",
                  "present lump sum invested or borrowed today (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per compounding period (decimal)"
                ],
                [
                  "$n$",
                  "total number of compounding periods"
                ]
              ],
              "steps": [
                "Match $i$ and $n$ to the compounding frequency (for monthly over 3 yrs, use $i = r/12$ and $n = 36$).",
                "Compute the compound factor $(1 + i)^n$.",
                "Multiply $P$ by $(1 + i)^n$ to find the future amount $F$."
              ],
              "variations": [
                "**Solving for time $n$:** Take logs on both sides, $n = \\ln(F/P) / \\ln(1 + i)$.",
                "**Solving for rate $i$:** Take the $n$-th root, $i = (F/P)^{1/n} - 1$.",
                "**Rule of 72 mental check:** Doubling time in years is roughly $72 / (i\\text{ in }\\%)$."
              ],
              "example": "Given $P = \\text{₱50,000}$ invested at $i = 10\\%$ compounded annually for $n = 6$ years. Plug in: $F = 50{,}000(1.10)^6 = 50{,}000(1.771561) =$ **₱88,578.05**.",
              "problem": "How much will **₱50,000** grow to after **$6\\text{ years}$** at **$10\\%$** compounded annually?",
              "answer": "**₱88,578.05**.",
              "walkthrough": "$F = 50{,}000(1.10)^6 = \\text{₱}88{,}578.05$."
            },
            {
              "label": "Single-Payment Present Worth (P/F, i, n)",
              "eq": "P = F(1 + i)^{-n}",
              "vars": [
                [
                  "$P$",
                  "present value today at $t = 0$ (₱)"
                ],
                [
                  "$F$",
                  "single lump sum received or paid at period $n$ (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "number of periods moving backward to today"
                ]
              ],
              "steps": [
                "Identify the future lump sum $F$ and how many periods $n$ away it sits from today.",
                "Find the matching periodic rate $i$ as a decimal.",
                "Multiply $F$ by $(1 + i)^{-n}$ (same as dividing $F$ by $(1 + i)^n$)."
              ],
              "variations": [
                "**Multiple uneven future lump sums:** Discount each cash flow individually with its own $n$ and sum them up.",
                "**Moving between two future dates:** To pull cash from Year 7 back to Year 3, use $n = 7 - 3 = 4$ periods.",
                "**Checking direction:** Moving money **backward** in time ALWAYS makes the peso number smaller ($P < F$)."
              ],
              "example": "Given a target $F = \\text{₱100,000}$ needed in $n = 5$ years at $i = 8\\%$ per year. Plug in: $P = 100{,}000(1.08)^{-5} =$ **₱68,058.32** needed today.",
              "problem": "How much must you deposit today at **$8\\%$** annual compound interest to accumulate **₱100,000** in **$5\\text{ years}$**?",
              "answer": "**₱68,058.32**.",
              "walkthrough": "$P = 100{,}000(1.08)^{-5} = \\text{₱}68{,}058.32$."
            },
            {
              "label": "Uniform Series Compound Amount (F/A, i, n)",
              "eq": "F = A \\frac{(1 + i)^n - 1}{i}",
              "vars": [
                [
                  "$F$",
                  "total accumulated savings right after the $n$-th deposit (₱)"
                ],
                [
                  "$A$",
                  "equal deposit made at the end of every period (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per payment period (decimal)"
                ],
                [
                  "$n$",
                  "total number of equal deposits"
                ]
              ],
              "steps": [
                "Verify deposits are equal and happen at the **end** of each period, with $i$ matching the deposit gap.",
                "Evaluate the factor $[(1 + i)^n - 1] / i$.",
                "Multiply by $A$ to get the balance $F$ at the exact moment of the last deposit."
              ],
              "variations": [
                "**Money sits extra years after deposits stop:** Compute $F$ at the last deposit, then grow it forward by $(1 + i)^k$ for the $k$ idle periods.",
                "**Deposits at the start of each period (Due):** Multiply the ordinary $F$ by $(1 + i)$.",
                "**Solving for number of deposits $n$:** Rearrange to $(1 + i)^n = 1 + Fi/A$ and take $\\ln$."
              ],
              "example": "Given $A = \\text{₱5,000}$ deposited at the end of each year for $n = 8$ years at $i = 6\\%$. Plug in: $F = 5{,}000 \\times \\frac{1.06^8 - 1}{0.06} = 5{,}000(9.897468) =$ **₱49,487.34**.",
              "problem": "Depositing **₱5,000** at the end of each year for **$8\\text{ years}$** at **$6\\%$** yields what future balance?",
              "answer": "**₱49,487.34**.",
              "walkthrough": "$F = 5{,}000 \\cdot (1.06^8 - 1)/0.06 = \\text{₱}49{,}487.34$."
            },
            {
              "label": "Sinking Fund Payment (A/F, i, n)",
              "eq": "A = F \\frac{i}{(1 + i)^n - 1}",
              "vars": [
                [
                  "$A$",
                  "equal periodic deposit required to reach the goal (₱/period)"
                ],
                [
                  "$F$",
                  "target future lump sum needed at period $n$ (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per deposit period (decimal)"
                ],
                [
                  "$n$",
                  "number of equal deposits"
                ]
              ],
              "steps": [
                "Set your target future lump sum $F$ (e.g., future equipment replacement cost minus salvage).",
                "Match $i$ and $n$ to the deposit schedule.",
                "Multiply $F$ by $i / [(1 + i)^n - 1]$ to get the required periodic savings $A$."
              ],
              "variations": [
                "**Monthly savings goal:** Convert annual nominal rate to monthly $i = r/12$ and $n = 12 \\times \\text{years}$.",
                "**Equipment replacement fund:** Use net cost $F = RC - SV$ as the future target.",
                "**Reciprocal check:** $(A/F, i, n)$ is the exact reciprocal of $(F/A, i, n)$."
              ],
              "example": "Given a goal of $F = \\text{₱500,000}$ in $n = 5$ years for a new generator at $i = 8\\%$ per year. Plug in: $A = 500{,}000 \\times \\frac{0.08}{1.08^5 - 1} =$ **₱85,228.23/yr**.",
              "problem": "What equal end-of-year deposit at **$8\\%$** builds a **₱500,000** generator replacement fund in **$5\\text{ years}$**?",
              "answer": "**₱85,228.23/yr**.",
              "walkthrough": "$A = 500{,}000 \\cdot 0.08 / (1.08^5 - 1) = \\text{₱}85{,}228.23/\\text{yr}$."
            },
            {
              "label": "Uniform Series Present Worth (P/A, i, n)",
              "eq": "P = A \\frac{1 - (1 + i)^{-n}}{i}",
              "vars": [
                [
                  "$P$",
                  "equivalent single lump sum one period BEFORE the first payment (₱)"
                ],
                [
                  "$A$",
                  "equal periodic cash flow at the end of each period (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per payment period (decimal)"
                ],
                [
                  "$n$",
                  "total number of equal payments"
                ]
              ],
              "steps": [
                "Confirm payments are equal ($A$) and start at the end of Period 1.",
                "Compute the factor $[1 - (1 + i)^{-n}] / i$ (identical to $[(1+i)^n - 1]/[i(1+i)^n]$).",
                "Multiply by $A$ to get the present value $P$ at $t = 0$."
              ],
              "variations": [
                "**Cash price with down payment:** Total cash price equals $\\text{Down Payment} + A(P/A, i, n)$.",
                "**How long will savings last ($n$)?** Rearrange to $(1 + i)^{-n} = 1 - Pi/A$ and take $\\ln$.",
                "**Comparing installment vs. cash offer:** Discount the installments to $P$ and compare directly against the cash price."
              ],
              "example": "Given $A = \\text{₱10,000/yr}$ at the end of every year for $n = 5$ years at $i = 10\\%$. Plug in: $P = 10{,}000 \\times \\frac{1 - 1.10^{-5}}{0.10} = 10{,}000(3.790787) =$ **₱37,907.87**.",
              "trap": "$(P/A, i, n)$ ALWAYS places the lump sum **one period BEFORE** the very first payment!",
              "problem": "Find the present worth of **$5$** end-of-year receipts of **₱10,000** at **$10\\%$** annual interest.",
              "answer": "**₱37,907.87**.",
              "walkthrough": "$P = 10{,}000(1 - 1.10^{-5})/0.10 = \\text{₱}37{,}907.87$."
            },
            {
              "label": "Capital Recovery / Loan Amortization (A/P, i, n)",
              "eq": "A = P \\frac{i(1 + i)^n}{(1 + i)^n - 1}",
              "vars": [
                [
                  "$A$",
                  "equal periodic loan installment or annualized cost (₱/period)"
                ],
                [
                  "$P$",
                  "initial loan amount or present cost at $t = 0$ (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per payment period (decimal)"
                ],
                [
                  "$n$",
                  "total number of equal payments"
                ]
              ],
              "steps": [
                "Subtract any upfront down payment from the price to get the financed loan principal $P$.",
                "Match $i$ and $n$ to the payment interval (monthly, quarterly, or annual).",
                "Multiply $P$ by $[i(1 + i)^n] / [(1 + i)^n - 1]$ to get each equal installment $A$."
              ],
              "variations": [
                "**Unpaid loan balance after $k$ payments:** Simply take the present worth of the remaining $(n - k)$ payments: $\\text{Balance}_k = A(P/A, i, n - k)$.",
                "**Board-exam identity:** $(A/P, i, n) - (A/F, i, n) = i$ always holds.",
                "**Total interest paid on a loan:** Compute $(n \\times A) - P$."
              ],
              "example": "Given a ₱200,000 equipment loan at $i = 12\\%$ per year repaid in $n = 4$ equal annual installments. Plug in: $A = 200{,}000 \\times \\frac{0.12(1.12)^4}{1.12^4 - 1} =$ **₱65,846.89/yr**.",
              "problem": "A **₱200,000** equipment loan at **$12\\%$** is amortized over **$4$** equal annual payments. Find the annual payment.",
              "answer": "**₱65,846.89/yr**.",
              "walkthrough": "$A = 200{,}000 \\cdot 0.12(1.12)^4 / (1.12^4 - 1) = \\text{₱}65{,}846.89/\\text{yr}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Special Annuities: Annuity Due, Deferred Annuity & Perpetuity",
          "body": "Real contracts often shift **when** equal payments start—paying upfront at $t = 0$, delaying the first payment by several years, or paying forever. Each case is a one-step tweak to the ordinary annuity.",
          "formulas": [
            {
              "label": "Annuity Due (Paid at the Beginning of Each Period)",
              "eq": "P_{\\text{due}} = A \\frac{1 - (1 + i)^{-n}}{i}(1 + i)",
              "vars": [
                [
                  "$P_{\\text{due}}$",
                  "present worth at $t = 0$ when payments start immediately (₱)"
                ],
                [
                  "$A$",
                  "equal payment made at the beginning of each period (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "total number of equal payments (from $t = 0$ through $t = n - 1$)"
                ]
              ],
              "steps": [
                "Spot upfront keywords like **beginning of each year**, **starting today**, or **in advance**.",
                "Compute the regular ordinary annuity present worth $A(P/A, i, n)$.",
                "Multiply that answer by $(1 + i)$ because every payment arrives 1 period earlier."
              ],
              "variations": [
                "**Alternative split view:** Keep the first payment at $t = 0$ untouched and discount the remaining $(n - 1)$ payments: $P_{\\text{due}} = A + A(P/A, i, n - 1)$.",
                "**Future worth of an annuity due:** Multiply ordinary future worth by $(1 + i)$: $F_{\\text{due}} = A(F/A, i, n)(1 + i)$.",
                "**Finding upfront lease payment $A$:** Divide $P_{\\text{due}}$ by $[(P/A, i, n)(1 + i)]$."
              ],
              "example": "Given $A = \\text{₱10,000/yr}$ for $n = 5$ years at $i = 10\\%$ paid at the **beginning** of each year. Ordinary $P = \\text{₱37,907.87}$. Multiply by $1.10$: $P_{\\text{due}} = 37{,}907.87(1.10) =$ **₱41,698.65**.",
              "trap": "Because every payment comes 1 period earlier, an Annuity Due is ALWAYS worth $(1 + i)$ times more than an Ordinary Annuity!",
              "problem": "**Decision Pair (Ordinary vs. Annuity Due):** Five annual payments of **₱10,000** at **$10\\%$** are paid at the **beginning** of each year instead of the end. Find the present worth.",
              "answer": "**₱41,698.65**.",
              "walkthrough": "Start from the ordinary annuity $P = \\text{₱}37{,}907.87$ and multiply by $(1 + i) = 1.10$: $P_{\\text{due}} = 37{,}907.87(1.10) = \\text{₱}41{,}698.65$."
            },
            {
              "label": "Deferred Annuity (Delayed First Payment)",
              "eq": "P_0 = A \\frac{1 - (1 + i)^{-n}}{i}(1 + i)^{-k}",
              "vars": [
                [
                  "$P_0$",
                  "present worth at $t = 0$ (today, ₱)"
                ],
                [
                  "$A$",
                  "equal periodic payment once payments begin (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "exact count of payments actually made"
                ],
                [
                  "$k$",
                  "number of deferred periods: if the first payment is at $t = m$, then $k = m - 1$"
                ]
              ],
              "steps": [
                "Find when the first payment occurs (say, end of Period $m$) and count the exact number of payments $n$.",
                "Use $A(P/A, i, n)$—this lands the lump sum at Period $k = m - 1$ (one period BEFORE the first payment!).",
                "Pull that lump sum back to $t = 0$ by multiplying by $(1 + i)^{-k}$."
              ],
              "variations": [
                "**Inclusive counting rule:** Payments from Year 4 through Year 10 inclusive mean $n = 10 - 4 + 1 = 7$ payments (NOT $10 - 4 = 6$!).",
                "**Future worth of a deferred annuity:** At the date of the last payment, $F = A(F/A, i, n)$ directly—the delay $k$ does NOT affect $F$!",
                "**Solving for deferred payment $A$:** Grow $P_0$ forward to Period $k$ via $P_k = P_0(1 + i)^k$, then apply $(A/P, i, n)$."
              ],
              "example": "Given 5 annual payments of $A = \\text{₱10,000}$ at $i = 10\\%$, with the **first** payment at end of Year 4 ($k = 4 - 1 = 3$). Step 1: $P_3 = \\text{₱37,907.87}$. Step 2: $P_0 = 37{,}907.87(1.10)^{-3} =$ **₱28,480.74**.",
              "trap": "If the first payment is at Year 4, $(P/A)$ lands at **Year 3**—shift back $k = 3$ years, NEVER 4!",
              "problem": "Five annual payments of **₱10,000** at **$10\\%$** begin at the **end of Year 4**. Find their present worth at $t = 0$.",
              "answer": "**₱28,480.74**.",
              "walkthrough": "An ordinary annuity always lands **1 period before** its first payment—here at $t = 3$ ($P_3 = \\text{₱}37{,}907.87$). Discount 3 years back: $P_0 = 37{,}907.87(1.10)^{-3} = \\text{₱}28{,}480.74$."
            },
            {
              "label": "Perpetuity (Equal Payments Forever)",
              "eq": "P = \\frac{A}{i}",
              "vars": [
                [
                  "$P$",
                  "present lump sum needed today to fund forever payments (₱)"
                ],
                [
                  "$A$",
                  "equal payment made at the end of every period forever (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per payment period (decimal)"
                ]
              ],
              "steps": [
                "Confirm the payments continue indefinitely ($n \\to \\infty$, e.g., scholarships, bridges, perpetual maintenance).",
                "Ensure $i$ matches the payment interval (use $i_{\\text{pay}}$ if mismatched).",
                "Divide the periodic payment $A$ by decimal $i$."
              ],
              "variations": [
                "**Deferred perpetuity (first payment at Year $m$):** Compute $P_{m-1} = A/i$, then discount back $(m - 1)$ years: $P_0 = (A/i)(1 + i)^{-(m-1)}$.",
                "**Perpetuity paid every $k$ years (e.g., painting a bridge every 5 yrs):** Use $P = A / [(1 + i)^k - 1]$.",
                "**Finding sustainable forever payout:** Multiply the endowment by the rate, $A = P \\cdot i$."
              ],
              "example": "Given a ₱40,000 scholarship paid at the end of every year forever at $i = 8\\%$ ($0.08$). Plug in: $P = 40{,}000 / 0.08 =$ **₱500,000.00** needed today.",
              "problem": "What endowment fund at **$8\\%$** annual interest funds a **₱40,000/yr** end-of-year scholarship forever?",
              "answer": "**₱500,000.00**.",
              "walkthrough": "$P = A / i = 40{,}000 / 0.08 = \\text{₱}500{,}000.00$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Growing Payments: Arithmetic Gradient ($G$) & Geometric Gradient ($g$)",
          "body": "Real maintenance bills often rise every year instead of staying flat. When cash flows rise by a **fixed peso amount** each year ($+\\text{₱1,000/yr}$), use an **Arithmetic Gradient** ($G$). When they rise by a **fixed percentage** each year ($+5\\%/\\text{yr}$), use a **Geometric Gradient** ($g$).",
          "formulas": [
            {
              "label": "Arithmetic Gradient — Present Worth ($P_G$)",
              "eq": "P_G = \\frac{G}{i}\\left[\\frac{(1+i)^n - 1}{i(1+i)^n} - \\frac{n}{(1+i)^n}\\right]",
              "vars": [
                [
                  "$P_G$",
                  "present worth at $t = 0$ of **only** the rising gradient part (₱)"
                ],
                [
                  "$G$",
                  "constant peso increase added each period starting in Period 2 (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "total number of periods (gradient is $0$ at $t=1$, $G$ at $t=2$, ..., $(n-1)G$ at $t=n$)"
                ]
              ],
              "steps": [
                "Split the cash flow into a flat Year-1 base $A_1$ plus a pure gradient $G$ that starts at **₱0 in Year 1**.",
                "Compute the gradient present worth $P_G$ using the formula above.",
                "Compute the base present worth $P_{\\text{base}} = A_1(P/A, i, n)$, then add $P_{\\text{total}} = P_{\\text{base}} + P_G$."
              ],
              "variations": [
                "**Decreasing peso payments:** Keep $A_1$ as the Year-1 amount and **subtract** $P_G$: $P_{\\text{total}} = A_1(P/A, i, n) - P_G$.",
                "**Delayed gradient:** Remember $P_G$ lands **2 periods before** the first nonzero $G$ (which is 1 period before the $0$ base at $t=1$); shift back if delayed.",
                "**Future worth of gradient:** Multiply $P_G$ by $(1 + i)^n$."
              ],
              "example": "Maintenance is ₱5,000 in Yr 1, ₱6,000 in Yr 2, ₱7,000 in Yr 3, ₱8,000 in Yr 4 at $i = 10\\%$ ($A_1 = \\text{₱5,000}, G = \\text{₱1,000}, n = 4$). Plug in: $P_G = \\frac{1{,}000}{0.10}\\left[\\frac{1.10^4 - 1}{0.10(1.10)^4} - \\frac{4}{1.10^4}\\right] =$ **₱4,378.12** (adding base $P_{\\text{base}} = \\text{₱15,849.33}$ gives total $P =$ **₱20,227.44**).",
              "trap": "In an arithmetic gradient, the gradient part is **$0$ in Year 1**—NEVER forget to separate and add the flat base $A_1$!",
              "problem": "Maintenance costs ₱5,000 in Year 1 and rises by **$G = \\text{₱}1{,}000/\\text{yr}$** through Year 4 at **$10\\%$**. Find the gradient present worth $P_G$ and total present worth $P$.",
              "answer": "**$P_G = \\text{₱}4{,}378.12$**; **total $P = \\text{₱}20{,}227.44$**.",
              "walkthrough": "Base $P_{\\text{base}} = 5{,}000(P/A,10\\%,4) = \\text{₱}15{,}849.33$; gradient $P_G = (1{,}000/0.10)[(1.10^4-1)/(0.10\\cdot 1.10^4) - 4/1.10^4] = \\text{₱}4{,}378.12$; sum $= \\text{₱}20{,}227.44$."
            },
            {
              "label": "Arithmetic Gradient — Equivalent Annual Amount ($A_G$)",
              "eq": "A_G = G\\left[\\frac{1}{i} - \\frac{n}{(1+i)^n - 1}\\right]",
              "vars": [
                [
                  "$A_G$",
                  "equivalent level annual amount of **only** the gradient part (₱/period)"
                ],
                [
                  "$G$",
                  "constant peso increase per period starting in Period 2 (₱/period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "total number of periods"
                ]
              ],
              "steps": [
                "Separate the flat Year-1 base $A_1$ from the constant annual jump $G$.",
                "Compute $A_G$ using the bracketed $(A/G, i, n)$ factor.",
                "Add $A_{\\text{total}} = A_1 + A_G$ (or subtract $A_1 - A_G$ if payments decrease)."
              ],
              "variations": [
                "**Fast cross-check:** $A_G$ always equals $P_G \\times (A/P, i, n)$.",
                "**Comparing equipment EUAC:** Using $A_1 + A_G$ drops a rising maintenance schedule straight into an Annual Worth / EUAC comparison.",
                "**Decreasing revenue stream:** Subtract $A_G$ from the Year-1 revenue $A_1$."
              ],
              "example": "Same maintenance ($A_1 = \\text{₱5,000}, G = \\text{₱1,000}, n = 4, i = 10\\%$). Plug in: $A_G = 1{,}000\\left[\\frac{1}{0.10} - \\frac{4}{1.10^4 - 1}\\right] =$ **₱1,381.17/yr**. Total equivalent annual cost $= 5{,}000 + 1{,}381.17 =$ **₱6,381.17/yr**.",
              "problem": "For the same ₱5,000 base + ₱1,000/yr gradient over 4 years at $10\\%$, find the equivalent uniform annual cost.",
              "answer": "**₱6,381.17/yr**.",
              "walkthrough": "$A_G = 1{,}000[1/0.10 - 4/(1.10^4 - 1)] = \\text{₱}1{,}381.17/\\text{yr}$; add $A_1 = \\text{₱}5{,}000 \\implies \\text{₱}6{,}381.17/\\text{yr}$."
            },
            {
              "label": "Geometric Gradient — Present Worth (when $i \\ne g$)",
              "eq": "P = A_1 \\frac{1 - \\left(\\frac{1+g}{1+i}\\right)^n}{i - g}",
              "vars": [
                [
                  "$P$",
                  "total present worth at $t = 0$ of the entire growing series (₱)"
                ],
                [
                  "$A_1$",
                  "first cash flow at the end of Period 1 (₱)"
                ],
                [
                  "$g$",
                  "constant percentage growth rate per period (decimal, e.g., `0.05` for +5%)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "total number of cash flows"
                ]
              ],
              "steps": [
                "Check first that $i \\ne g$ (if $i = g$, jump to the special-case formula below!).",
                "Identify the exact Period-1 cash flow $A_1$, growth rate $g$, interest rate $i$, and count $n$.",
                "Compute the ratio $(1 + g)/(1 + i)$, raise it to $n$, subtract from 1, divide by $(i - g)$, and multiply by $A_1$."
              ],
              "variations": [
                "**Declining percentage series:** Simply plug in a negative $g$ (e.g., $-4\\% \\implies g = -0.04$).",
                "**Growth faster than interest ($g > i$):** Both numerator and denominator become negative and cancel out to give a valid positive $P$.",
                "**Future worth:** Compute $P$ first, then multiply by $(1 + i)^n$."
              ],
              "example": "Electricity bill is $A_1 = \\text{₱20,000}$ in Year 1 and climbs $g = 5\\%$ every year for $n = 5$ years at $i = 10\\%$. Plug in: $P = 20{,}000 \\times \\frac{1 - (1.05/1.10)^5}{0.10 - 0.05} =$ **₱83,011.83**.",
              "trap": "Unlike arithmetic gradients, $A_1$ is already built inside this formula—do NOT add $A_1(P/A)$ again!",
              "problem": "An annual power bill starts at **₱20,000** in Year 1 and climbs **$g = 5\\%/\\text{yr}$** for **$5\\text{ years}$** at **$i = 10\\%$**. Find its present worth.",
              "answer": "**₱83,011.83**.",
              "walkthrough": "$P = 20{,}000[1 - (1.05/1.10)^5]/(0.10 - 0.05) = \\text{₱}83{,}011.83$."
            },
            {
              "label": "Geometric Gradient — Special Case (when $i = g$)",
              "eq": "P = \\frac{n A_1}{1 + i}",
              "vars": [
                [
                  "$P$",
                  "total present worth at $t = 0$ (₱)"
                ],
                [
                  "$n$",
                  "total number of cash flows"
                ],
                [
                  "$A_1$",
                  "first cash flow at the end of Period 1 (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (equal to growth rate $g$, decimal)"
                ]
              ],
              "steps": [
                "Confirm that the interest rate $i$ and the growth rate $g$ are identical ($i = g$).",
                "Multiply the number of periods $n$ by the first cash flow $A_1$.",
                "Divide the result by $(1 + i)$."
              ],
              "variations": [
                "**Why this works:** Each year's cash flow $A_1(1+i)^{k-1}$ discounted back by $(1+i)^{-k}$ simplifies to the exact same amount $A_1/(1+i)$, repeated $n$ times!",
                "**Equivalent annual amount:** Multiply $P$ by $(A/P, i, n)$.",
                "**Delayed start:** If $A_1$ happens at Year $m$ instead of Year 1, multiply $P$ by $(1 + i)^{-(m-1)}$."
              ],
              "example": "Given $A_1 = \\text{₱20,000}$ growing at $g = 10\\%$ for $n = 5$ years when $i = 10\\%$ ($i = g$). Plug in: $P = \\frac{5 \\times 20{,}000}{1 + 0.10} = \\frac{100{,}000}{1.10} =$ **₱90,909.09**.",
              "trap": "If you plug $i = g$ into the general formula you get $0 / 0$—always switch immediately to $P = n A_1 / (1 + i)$!",
              "problem": "If the same **₱20,000** Year-1 bill grows at **$g = 10\\%/\\text{yr}$** for **$5\\text{ years}$** when **$i = 10\\%$** ($i = g$), find its present worth.",
              "answer": "**₱90,909.09**.",
              "walkthrough": "When $i = g$, use the limit formula $P = n A_1 / (1 + i) = 5(20{,}000)/1.10 = \\text{₱}90{,}909.09$."
            }
          ]
        }
      ]
    },
    {
      "id": "depreciation-depletion",
      "heading": "3. Depreciation (Equipment) & Depletion (Natural Resources)",
      "lead": "Machines lose value as they age (**depreciation**); mines, oil wells, and forests lose value as you empty them out (**depletion**).",
      "blocks": [
        {
          "type": "concept",
          "title": "What Book Value Means & The Five Depreciation Methods",
          "body": "You buy a machine at **First Cost** ($C_0$) and expect to sell it as scrap after $n$ years for **Salvage Value** ($C_n$). **Book Value ($BV_m$)** is its remaining accounting value after $m$ years: $BV_m = C_0 - D_m$ (First Cost minus total accumulated depreciation so far). Five methods decide how fast you write off that value:",
          "formulas": [
            {
              "label": "1. Straight-Line (SL) Depreciation — Equal Drop Every Year",
              "eq": "\\begin{aligned}\nd &= \\frac{C_0 - C_n}{n} \\\\\nBV_m &= C_0 - m\\,d\n\\end{aligned}",
              "vars": [
                [
                  "$d$",
                  "constant yearly depreciation charge (₱/yr)"
                ],
                [
                  "$C_0$",
                  "first cost: purchase + delivery + installation cost (₱)"
                ],
                [
                  "$C_n$",
                  "salvage (scrap/resale) value at end of useful life (₱)"
                ],
                [
                  "$n$",
                  "useful life of the equipment (years)"
                ],
                [
                  "$BV_m$",
                  "Book Value remaining at the end of Year $m$ (₱)"
                ],
                [
                  "$m$",
                  "specific year being evaluated"
                ]
              ],
              "steps": [
                "Find total depreciable cost: $C_0 - C_n$.",
                "Divide by useful life $n$ to get the constant annual charge $d$.",
                "Multiply $m \\times d$ for accumulated depreciation $D_m$, and subtract from $C_0$ for $BV_m$."
              ],
              "variations": [
                "**Zero salvage value ($C_n = 0$):** Simplifies to $d = C_0 / n$.",
                "**Finding useful life $n$:** Rearrange to $n = (C_0 - C_n)/d$.",
                "**Annual depreciation rate:** Expressed as $1/n$ of the depreciable base $(C_0 - C_n)$."
              ],
              "example": "Given $C_0 = \\text{₱260,000}$, $C_n = \\text{₱20,000}$, $n = 5$ yrs. Yearly charge: $d = (260{,}000 - 20{,}000)/5 =$ **₱48,000.00/yr**. After $m = 3$ yrs: $BV_3 = 260{,}000 - 3(48{,}000) =$ **₱116,000.00**.",
              "problem": "A **₱260,000** asset has **$5\\text{-year}$** life and **₱20,000** salvage value. Find annual Straight-Line depreciation and book value at Year 3.",
              "answer": "**₱48,000/yr**; **$BV_3 = \\text{₱}116{,}000$**.",
              "walkthrough": "$d = (260{,}000 - 20{,}000)/5 = \\text{₱}48{,}000/\\text{yr}$; $BV_3 = 260{,}000 - 3(48{,}000) = \\text{₱}116{,}000$."
            },
            {
              "label": "2. Sinking Fund (SF) Depreciation — Small Early, Larger Later",
              "eq": "\\begin{aligned}\nd_1 &= (C_0 - C_n)\\frac{i}{(1+i)^n - 1} \\\\\nD_m &= d_1\\frac{(1+i)^m - 1}{i}\n\\end{aligned}",
              "vars": [
                [
                  "$d_1$",
                  "equal yearly sinking-fund deposit (also equals Year 1 depreciation, ₱/yr)"
                ],
                [
                  "$C_0, C_n$",
                  "first cost and salvage value (₱)"
                ],
                [
                  "$i$",
                  "sinking-fund interest rate per year (decimal)"
                ],
                [
                  "$n$",
                  "useful life (years)"
                ],
                [
                  "$D_m$",
                  "total accumulated depreciation through Year $m$ (₱)"
                ],
                [
                  "$m$",
                  "year being evaluated"
                ]
              ],
              "steps": [
                "Compute the annual sinking-fund deposit $d_1 = (C_0 - C_n)(A/F, i, n)$.",
                "Grow those $m$ deposits to Year $m$ using $D_m = d_1(F/A, i, m)$.",
                "Subtract $D_m$ from $C_0$ to get Book Value $BV_m = C_0 - D_m$."
              ],
              "variations": [
                "**Depreciation charge during Year $m$ alone:** $d_m = D_m - D_{m-1} = d_1(1 + i)^{m-1}$ (notice it grows every year!).",
                "**Book-value comparison:** Sinking Fund ALWAYS keeps a **higher** early Book Value than Straight-Line, SYD, and DDB.",
                "**Shortcut for $BV_m$:** Directly compute $BV_m = C_0 - (C_0 - C_n)\\frac{(1+i)^m - 1}{(1+i)^n - 1}$."
              ],
              "example": "Given $C_0 = \\text{₱260,000}$, $C_n = \\text{₱20,000}$, $n = 5$ yrs, $i = 8\\%$. Annual deposit: $d_1 = 240{,}000 \\times \\frac{0.08}{1.08^5 - 1} =$ **₱40,909.55**. After $m = 3$ yrs: $D_3 = 40{,}909.55 \\times \\frac{1.08^3 - 1}{0.08} =$ **₱132,808.76**, so $BV_3 = 260{,}000 - 132{,}808.76 =$ **₱127,191.24**.",
              "trap": "Do NOT confuse the flat deposit $d_1$ with Year $m$'s total depreciation charge $d_m$—each year's depreciation includes interest earned on the fund!",
              "problem": "Using **Sinking Fund** depreciation at **$8\\%$** on the same ₱260,000 asset (₱20,000 salvage, 5 yrs), find the annual fund deposit and $BV_3$.",
              "answer": "Deposit **$d_1 = \\text{₱}40{,}909.55$**; **$BV_3 = \\text{₱}127{,}191.24$**.",
              "walkthrough": "$d_1 = 240{,}000(A/F,8\\%,5) = \\text{₱}40{,}909.55$; $D_3 = d_1(F/A,8\\%,3) = \\text{₱}132{,}808.76$; $BV_3 = 260{,}000 - 132{,}808.76 = \\text{₱}127{,}191.24$."
            },
            {
              "label": "3. Sum-of-the-Years'-Digits (SYD) — Corrected Denominator!",
              "eq": "\\begin{aligned}\n\\text{SYD} &= \\frac{n(n+1)}{2} \\\\\nd_m &= (C_0 - C_n)\\frac{n - m + 1}{\\text{SYD}}\n\\end{aligned}",
              "vars": [
                [
                  "$\\text{SYD}$",
                  "sum of digits $1 + 2 + \\dots + n$ (ALWAYS $n(n+1)/2$, never $n(n-1)/2$!)"
                ],
                [
                  "$n$",
                  "useful life of the asset (years)"
                ],
                [
                  "$d_m$",
                  "depreciation charge during Year $m$ (₱)"
                ],
                [
                  "$C_0, C_n$",
                  "first cost and salvage value (₱)"
                ],
                [
                  "$m$",
                  "specific year being evaluated ($1, 2, \\dots, n$)"
                ]
              ],
              "steps": [
                "Compute the corrected sum of digits $\\text{SYD} = n(n + 1)/2$.",
                "Find the remaining-life numerator for Year $m$: $(n - m + 1)$ (Year 1 gets $n$, Year 2 gets $n-1$, ..., last year gets $1$).",
                "Multiply the depreciable base $(C_0 - C_n)$ by the fraction $(n - m + 1)/\\text{SYD}$."
              ],
              "variations": [
                "**Accumulated depreciation $D_m$:** Sum the first $m$ reversed digits in the numerator (e.g., for $n=5, m=2$, fraction is $(5+4)/15 = 9/15$).",
                "**Book Value $BV_m$:** Subtract $D_m$ from $C_0$, or sum the remaining $(n - m)$ digits over $\\text{SYD}$ times $(C_0 - C_n)$ plus $C_n$.",
                "**Fast check:** All $n$ fractions must sum to exactly 1."
              ],
              "example": "Given $C_0 = \\text{₱260,000}$, $C_n = \\text{₱20,000}$, $n = 5$ yrs. Correct $\\text{SYD} = 5(6)/2 = 15$. Year 2 charge ($m = 2$): $d_2 = (260{,}000 - 20{,}000)\\frac{5 - 2 + 1}{15} = 240{,}000(4/15) =$ **₱64,000.00**.",
              "trap": "Fix Excel Notes Page 02 in your mind: ALWAYS use $n(n+1)/2$, NEVER $n(n-1)/2$!",
              "problem": "Under **SYD** depreciation on the same ₱260,000 asset (₱20,000 salvage, 5 yrs), compute the Year 2 depreciation charge.",
              "answer": "**₱64,000.00**.",
              "walkthrough": "$\\text{SYD} = 5(6)/2 = 15$; Year 2 fraction $= (5 - 2 + 1)/15 = 4/15$; $d_2 = 240{,}000(4/15) = \\text{₱}64{,}000$."
            },
            {
              "label": "4. Double-Declining Balance (DDB) Depreciation",
              "eq": "\\begin{aligned}\nk &= \\frac{2}{n}, \\quad d_m = k\\,BV_{m-1} \\\\\nBV_m &= C_0(1 - k)^m \\;\\; (\\text{floor at } C_n)\n\\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "fixed declining-balance rate per year (for DDB, always $2/n$)"
                ],
                [
                  "$n$",
                  "useful life of the equipment (years)"
                ],
                [
                  "$d_m$",
                  "depreciation charge in Year $m$ (₱)"
                ],
                [
                  "$BV_{m-1}, BV_m$",
                  "Book Value at end of Year $m-1$ and Year $m$ (₱)"
                ],
                [
                  "$C_0, C_n$",
                  "first cost and salvage value floor (₱)"
                ],
                [
                  "$m$",
                  "specific year being evaluated"
                ]
              ],
              "steps": [
                "Compute the fixed DDB rate $k = 2 / n$ (double the straight-line rate).",
                "Compute $BV_m = C_0(1 - k)^m$ (or step year-by-year via $d_m = k \\cdot BV_{m-1}$)—do NOT subtract $C_n$ from $C_0$ at the start!",
                "Check the salvage floor: if $BV_m$ would dip below $C_n$, stop at $BV_m = C_n$ and cap that year's charge at $BV_{m-1} - C_n$."
              ],
              "variations": [
                "**Exact Declining Balance (Matheson) formula:** If forced to hit $C_n$ exactly at Year $n$, use $k = 1 - (C_n / C_0)^{1/n}$ (only works when $C_n > 0$!).",
                "**Direct Year-$m$ charge:** $d_m = k C_0 (1 - k)^{m-1}$ as long as $BV_m \\ge C_n$.",
                "**150% Declining Balance:** Same equations, just set $k = 1.5 / n$."
              ],
              "example": "Given $C_0 = \\text{₱100,000}$ analyzer, $n = 5$ yrs ($k = 2/5 = 0.40$), salvage floor $C_n = \\text{₱10,000}$. End of Year 3: $BV_3 = 100{,}000(0.60)^3 =$ **₱21,600.00** (above ₱10,000 floor, so valid). Year 3 charge: $d_3 = 0.40 \\times 100{,}000(0.60)^2 =$ **₱14,400.00**.",
              "trap": "In DDB, NEVER subtract salvage value $C_n$ from $C_0$ in the formula—only use $C_n$ as a lower floor so Book Value never drops below scrap value!",
              "problem": "A **₱100,000** analyzer ($n = 5\\text{ yrs}$, salvage floor **₱10,000**) uses **DDB** ($k = 2/n = 0.40$). Compute Year 3 depreciation $d_3$ and $BV_3$.",
              "answer": "**$d_3 = \\text{₱}14{,}400$**; **$BV_3 = \\text{₱}21{,}600$**.",
              "walkthrough": "DDB ignores salvage in the factor (only respects it as a floor): $BV_3 = 100{,}000(0.60)^3 = \\text{₱}21{,}600 > \\text{₱}10{,}000$; $d_3 = 0.40(100{,}000)(0.60)^2 = \\text{₱}14{,}400$."
            },
            {
              "label": "5. Service-Output / Working-Hours Depreciation",
              "eq": "d_m = (C_0 - C_n)\\frac{U_m}{U_{\\text{total}}}",
              "vars": [
                [
                  "$d_m$",
                  "depreciation charge during Year $m$ (₱)"
                ],
                [
                  "$C_0, C_n$",
                  "first cost and salvage value (₱)"
                ],
                [
                  "$U_m$",
                  "actual units produced or hours operated in Year $m$"
                ],
                [
                  "$U_{\\text{total}}$",
                  "total estimated lifetime units or operating hours"
                ]
              ],
              "steps": [
                "Compute depreciation per unit (or per hour): $(C_0 - C_n) / U_{\\text{total}}$.",
                "Multiply that per-unit rate by actual Year-$m$ usage $U_m$ to get $d_m$.",
                "For Book Value, subtract all past usage charges from $C_0$."
              ],
              "variations": [
                "**Working-hours method:** Identical formula—just plug in machine hours instead of output units.",
                "**Idle machine year:** If $U_m = 0$, Year-$m$ depreciation is ₱0.",
                "**Multi-year Book Value:** Sum all units used from Year 1 to $m$, divide by $U_{\\text{total}}$, multiply by $(C_0 - C_n)$, and subtract from $C_0$."
              ],
              "example": "A ₱500,000 lathe ($C_n = \\text{₱50,000}$) is rated for $U_{\\text{total}} = 15{,}000$ hours and runs $U_1 = 2{,}400$ hours in Year 1. Plug in: $d_1 = (500{,}000 - 50{,}000)\\frac{2{,}400}{15{,}000} =$ **₱72,000.00**.",
              "problem": "A **₱500,000** lathe (₱50,000 salvage) rated for **$15{,}000\\text{ hours}$** runs **$2{,}400\\text{ hours}$** in Year 1. Find Year 1 depreciation.",
              "answer": "**₱72,000.00**.",
              "walkthrough": "$d_1 = (500{,}000 - 50{,}000)(2{,}400/15{,}000) = \\text{₱}72{,}000$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Depletion: Cost (Unit) Depletion vs. Percentage Depletion",
          "body": "You cannot repair a mine, quarry, or oil well once it runs dry. Companies recover their natural-resource investment using **depletion** in two ways:",
          "formulas": [
            {
              "label": "Cost (Unit) Depletion — Based on Physical Volume Extracted",
              "eq": "d_t = \\frac{C_{\\text{res}}}{U_{\\text{total}}} \\times U_t",
              "vars": [
                [
                  "$d_t$",
                  "cost depletion deduction in Year $t$ (₱)"
                ],
                [
                  "$C_{\\text{res}}$",
                  "initial purchase + development cost of the resource property (₱)"
                ],
                [
                  "$U_{\\text{total}}$",
                  "total estimated recoverable units (tons, barrels, board-feet)"
                ],
                [
                  "$U_t$",
                  "units actually extracted and sold in Year $t$"
                ]
              ],
              "steps": [
                "Compute the unit depletion rate: $C_{\\text{res}} / U_{\\text{total}}$ (pesos per ton or barrel).",
                "Multiply that unit rate by the number of units extracted in Year $t$ ($U_t$).",
                "Stop taking cost depletion once cumulative deductions reach $C_{\\text{res}}$."
              ],
              "variations": [
                "**Revised reserve estimate mid-life:** Divide remaining unrecovered cost by the newly estimated remaining recoverable units.",
                "**Land residual value:** If the bare land can be sold afterward for $L$, replace $C_{\\text{res}}$ with $(C_{\\text{res}} - L)$.",
                "**Direct link to depreciation:** Mathematically identical to Service-Output depreciation."
              ],
              "example": "A quarry cost $C_{\\text{res}} = \\text{₱12,000,000}$ and holds $U_{\\text{total}} = 400{,}000$ tons of gravel. Mining $U_1 = 35{,}000$ tons in Year 1 gives: $d_1 = \\frac{12{,}000{,}000}{400{,}000} \\times 35{,}000 = 30 \\times 35{,}000 =$ **₱1,050,000.00**.",
              "problem": "A **₱12,000,000** gravel quarry holds **$400{,}000\\text{ tons}$**. If **$35{,}000\\text{ tons}$** are mined in Year 1, find the cost depletion charge.",
              "answer": "**₱1,050,000.00**.",
              "walkthrough": "Unit depletion $= 12\\text{M}/400\\text{k} = \\text{₱}30/\\text{ton}$; $d_1 = 30 \\times 35{,}000 = \\text{₱}1{,}050{,}000$."
            },
            {
              "label": "Percentage Depletion — Legal % With a 50% Ceiling",
              "eq": "\\begin{aligned}\nd_{\\text{allow}} = \\min\\big(&p_{\\text{law}} \\times \\text{Gross Income}, \\\\\n&0.50 \\times \\text{Taxable Income}\\big)\n\\end{aligned}",
              "vars": [
                [
                  "$d_{\\text{allow}}$",
                  "maximum allowed percentage depletion deduction for the year (₱)"
                ],
                [
                  "$p_{\\text{law}}$",
                  "tax-law depletion rate for that mineral (e.g., 22% oil/gas, 15% copper/gold, 10% coal)"
                ],
                [
                  "Gross Income",
                  "total sales revenue from the mine or well before expenses (₱)"
                ],
                [
                  "Taxable Income",
                  "Gross Income minus operating expenses, BEFORE subtracting depletion (₱)"
                ]
              ],
              "steps": [
                "Compute the raw statutory allowance: $p_{\\text{law}} \\times \\text{Gross Income}$.",
                "Compute Taxable Income before depletion ($\\text{Gross Income} - \\text{Expenses}$) and take **50%** of it.",
                "Pick the **SMALLER** of those two numbers—that 50% cap is a strict legal ceiling."
              ],
              "variations": [
                "**Choosing Cost vs. Percentage Depletion:** Each year, companies compute BOTH and deduct whichever allowable figure is **larger**.",
                "**Exceeding original cost:** Unlike Cost Depletion, total Percentage Depletion over a mine's life CAN legally exceed the original purchase price.",
                "**Zero-profit year:** If expenses exceed gross income (taxable income $\\le 0$), the 50% cap forces percentage depletion to ₱0."
              ],
              "example": "Copper mine ($p_{\\text{law}} = 15\\%$) earns ₱20,000,000 gross revenue with ₱15,200,000 expenses (taxable income $= \\text{₱4,800,000}$). Raw allowance $= 0.15 \\times 20\\text{M} = \\text{₱3,000,000}$, **but** 50% cap $= 0.50 \\times 4.8\\text{M} = \\text{₱2,400,000}$. Cap wins: $d_{\\text{allow}} =$ **₱2,400,000**!",
              "trap": "ALWAYS check the 50% taxable-income cap! Board exams deliberately make raw $p_{\\text{law}} \\times \\text{Gross}$ look easy while the 50% cap quietly cuts it down.",
              "problem": "A copper mine ($15\\%$ statutory rate) earns **₱20M** gross revenue and **₱4.8M** net taxable income. Compute the allowable **Percentage Depletion** deduction.",
              "answer": "**₱2,400,000** (capped by the $50\\%$ taxable-income ceiling).",
              "walkthrough": "Raw allowance $= 0.15(20\\text{M}) = \\text{₱}3.0\\text{M}$, but the $50\\%$ taxable-income cap is $0.50(4.8\\text{M}) = \\text{₱}2.4\\text{M}$—always pick the smaller!"
            }
          ]
        }
      ]
    },
    {
      "id": "econ2-decisions",
      "heading": "4. Comparing Projects, Capitalized Cost & Replacement (ESAS 07)",
      "lead": "How engineers choose between two competing designs (like a cheap short-lived generator vs. an expensive long-lived one) on a fair apples-to-apples basis.",
      "blocks": [
        {
          "type": "concept",
          "title": "Capitalized Cost ($CC$) & Annual Capital Recovery ($CR$)",
          "body": "**Capitalized Cost** is the single lump sum you would need in the bank **today** to build a structure and keep operating and replacing it **forever** (dams, bridges, canals). **Capital Recovery** is the fair equivalent **yearly ownership cost** of a machine over its $n$-year life.",
          "formulas": [
            {
              "label": "Capitalized Cost (Perpetual Service)",
              "eq": "CC = FC + \\frac{OM}{i} + \\frac{RC - SV}{(1 + i)^k - 1}",
              "vars": [
                [
                  "$CC$",
                  "Capitalized Cost: total present worth today to fund service forever (₱)"
                ],
                [
                  "$FC$",
                  "First Cost: upfront purchase and construction cost (₱)"
                ],
                [
                  "$OM$",
                  "annual Operation & Maintenance expense paid every year forever (₱/yr)"
                ],
                [
                  "$RC$",
                  "Replacement Cost paid every $k$ years to rebuild/replace the asset (₱)"
                ],
                [
                  "$SV$",
                  "Salvage Value recovered at the end of each $k$-year cycle (₱)"
                ],
                [
                  "$k$",
                  "replacement interval in years (how often it must be replaced)"
                ],
                [
                  "$i$",
                  "annual interest rate (decimal)"
                ]
              ],
              "steps": [
                "Start with upfront First Cost $FC$ (already at $t = 0$).",
                "Add perpetual annual upkeep as a perpetuity: $OM / i$.",
                "Add perpetual periodic replacements using $(RC - SV) / [(1 + i)^k - 1]$ (omit this term if the structure never needs replacement)."
              ],
              "variations": [
                "**Replacing with an identical unit and zero salvage:** Simply set $RC = FC$ and $SV = 0$.",
                "**Comparing perpetual alternatives:** Compute $CC$ for each design and pick the **lowest** Capitalized Cost.",
                "**Converting to perpetual annual cost:** Multiply $CC$ by $i$ ($\\text{EUAC}_{\\infty} = CC \\cdot i$)."
              ],
              "example": "Hydro gate: $FC = \\text{₱5,000,000}$, $OM = \\text{₱150,000/yr}$, net replacement $RC - SV = \\text{₱2,000,000}$ every $k = 10$ yrs at $i = 10\\%$. Plug in: $CC = 5\\text{M} + \\frac{150\\text{k}}{0.10} + \\frac{2\\text{M}}{1.10^{10} - 1} = 5\\text{M} + 1.5\\text{M} + 1.2549\\text{M} =$ **₱7,754,907.90**.",
              "trap": "Forgetting the `- 1` in $(1+i)^k - 1$ counts ONLY the very first replacement instead of repeating it forever!",
              "problem": "A hydro gate costs **₱5M** initially, **₱150k/yr** O&M, and **₱2M** net replacement every **$10\\text{ years}$** forever at **$10\\%$**. Compute its Capitalized Cost.",
              "answer": "**₱7,754,907.90**.",
              "walkthrough": "$CC = 5\\text{M} + 150\\text{k}/0.10 + 2\\text{M}/(1.10^{10} - 1) = 5\\text{M} + 1.5\\text{M} + 1.2549\\text{M} = \\text{₱}7{,}754{,}907.90$."
            },
            {
              "label": "Capital Recovery (Annual Ownership Cost)",
              "eq": "CR = (FC - SV)(A/P, i, n) + SV(i)",
              "vars": [
                [
                  "$CR$",
                  "Capital Recovery: equivalent annual cost of owning the asset (₱/yr)"
                ],
                [
                  "$FC$",
                  "First Cost: initial purchase + installation cost (₱)"
                ],
                [
                  "$SV$",
                  "Salvage Value recovered at end of Year $n$ (₱)"
                ],
                [
                  "$(A/P, i, n)$",
                  "Capital Recovery factor $\\dfrac{i(1+i)^n}{(1+i)^n - 1}$"
                ],
                [
                  "$i, n$",
                  "annual interest rate (decimal) and asset life (years)"
                ]
              ],
              "steps": [
                "Compute the Capital Recovery factor $(A/P, i, n) = \\frac{i(1+i)^n}{(1+i)^n - 1}$.",
                "Multiply net depreciable cost $(FC - SV)$ by $(A/P, i, n)$.",
                "Add the yearly interest tied up in the salvage value, $SV \\cdot i$."
              ],
              "variations": [
                "**Equivalent exam form:** $CR = FC(A/P, i, n) - SV(A/F, i, n)$ gives the exact same peso amount!",
                "**Total Equivalent Uniform Annual Cost (EUAC):** Add yearly operating expenses: $\\text{EUAC} = CR + OM$.",
                "**Unequal machine lives:** Compare two machines directly using their 1-cycle EUAC—no Least Common Multiple (LCM) needed!"
              ],
              "example": "A ₱300,000 transformer lasts $n = 10$ yrs with salvage $SV = \\text{₱30,000}$ at $i = 10\\%$ ($(A/P, 10\\%, 10) = 0.162745$). Plug in: $CR = (300{,}000 - 30{,}000)(0.162745) + 30{,}000(0.10) =$ **₱46,941.26/yr**.",
              "trap": "Never drop $+ SV(i)$! Even though you get $SV$ back in Year $n$, your capital is locked up in it every year and foregoes $i\\%$ interest.",
              "problem": "A **₱300,000** transformer lasts **$10\\text{ yrs}$** with **₱30,000** salvage at **$10\\%$** ($(A/P,10\\%,10)=0.162745$). Compute annual Capital Recovery.",
              "answer": "**₱46,941.26/yr**.",
              "walkthrough": "$CR = (300{,}000 - 30{,}000)(0.162745) + 30{,}000(0.10) = \\text{₱}46{,}941.26/\\text{yr}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Decision Pair: Incremental B/C (and ROR) vs. Standalone B/C",
          "body": "For a single independent project, accept whenever standalone $B/C \\ge 1.0$. For **mutually exclusive alternatives** of different cost, picking the highest standalone $B/C$ (or highest standalone ROR) is a classic error—you MUST test the **incremental** investment!",
          "formulas": [
            {
              "label": "Incremental Benefit–Cost Ratio ($\\Delta B / \\Delta C$)",
              "eq": "\\left(\\frac{\\Delta B}{\\Delta C}\\right) = \\frac{B_{\\text{higher}} - B_{\\text{lower}}}{C_{\\text{higher}} - C_{\\text{lower}}} \\ge 1.0",
              "vars": [
                [
                  "$B_{\\text{higher}}, C_{\\text{higher}}$",
                  "present/annual worth of benefits and costs of the more expensive alternative"
                ],
                [
                  "$B_{\\text{lower}}, C_{\\text{lower}}$",
                  "benefits and costs of the cheaper baseline alternative"
                ]
              ],
              "steps": [
                "Rank mutually exclusive options from lowest cost to highest cost and verify the cheapest option beats Do-Nothing ($B/C \\ge 1.0$).",
                "Compute incremental benefit $\\Delta B$ and incremental cost $\\Delta C$ for upgrading to the next pricier option.",
                "If $\\Delta B / \\Delta C \\ge 1.0$, the extra capital pays for itself—adopt the **higher-cost** option!"
              ],
              "variations": [
                "**Same rule for ROR (IRR):** Never pick the highest standalone IRR on unequal budgets—compute incremental $\\text{IRR}(\\Delta\\text{CF}) \\ge \\text{MARR}$!",
                "**Fast check:** Both incremental $B/C \\ge 1.0$ and incremental $\\text{ROR} \\ge \\text{MARR}$ always agree with picking the **highest Net Present Worth ($\\text{PW} = B - C$)**."
              ],
              "example": "Plan X costs ₱12M ($B/C = 1.50 \\implies B_X = \\text{₱}18\\text{M}$). Plan Y costs ₱20M ($B/C = 1.40 \\implies B_Y = \\text{₱}28\\text{M}$). Incremental $\\Delta B / \\Delta C = (28 - 18)/(20 - 12) = 10/8 =$ **`1.25 ≥ 1.0`** $\\implies$ choose **Plan Y** (net benefit ₱8M vs. ₱6M)!",
              "trap": "Never select Plan X merely because its standalone $B/C = 1.50 > 1.40$—incremental testing proves the extra ₱8M earns ₱10M in added benefits!",
              "problem": "**Decision Pair (Standalone vs. Incremental B/C):** Two mutually exclusive flood-control designs have: **Plan X** ($C = \\text{₱}12\\text{M}$, standalone $B/C = 1.50$) and **Plan Y** ($C = \\text{₱}20\\text{M}$, standalone $B/C = 1.40$). Which plan should be selected?",
              "answer": "**Plan Y** (incremental $\\Delta B / \\Delta C = 1.25 \\ge 1.0$, adding ₱2M more net benefit).",
              "walkthrough": "$B_X = 1.50(12) = \\text{₱}18\\text{M}$; $B_Y = 1.40(20) = \\text{₱}28\\text{M}$. Incremental ratio $= (28 - 18)/(20 - 12) = 10/8 = 1.25 \\ge 1.0$, justifying the extra ₱8M investment in Plan Y."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Project Comparison Methods & Acronyms Explained",
          "headers": [
            "Method & Acronym",
            "Plain-English Meaning",
            "Accept / Pick Rule & Key Trap"
          ],
          "rows": [
            [
              "**PW** (Present Worth)",
              "Moves all future costs and earnings to **today ($t=0$)**.",
              "Accept if $\\text{PW} \\ge 0$. **Unequal lives trap:** You MUST compare over the **LCM** (Least Common Multiple) of lives (e.g., 3-yr vs. 5-yr machines $\\to$ compare over 15 years)."
            ],
            [
              "**AW / EUAC** (Annual Worth / Equivalent Uniform Annual Cost)",
              "Converts everything into a clean **pesos-per-year** figure.",
              "Pick highest AW (or lowest EUAC). **Huge advantage:** compares unequal lives directly over **one single cycle**—no LCM needed!"
            ],
            [
              "**MARR & IRR** (Minimum Attractive Rate of Return & Internal Rate of Return)",
              "**MARR** is your company's minimum acceptable return %. **IRR** is the return % a project actually earns (where $\\text{PW} = 0$).",
              "Reject if $\\text{IRR} < \\text{MARR}$. For mutually exclusive options, check **incremental IRR** on the extra cost."
            ],
            [
              "**B/C Ratio** (Benefit-Cost Ratio)",
              "$\\dfrac{\\text{Equivalent Benefits}}{\\text{Equivalent Costs}}$ (used heavily in government/public projects).",
              "Accept if $B/C \\ge 1.0$. **Mutually exclusive trap:** Do NOT just pick the highest standalone $B/C$—check **incremental $\\Delta B / \\Delta C \\ge 1.0$** on the extra spending!"
            ],
            [
              "**Payback Period**",
              "$\\dfrac{\\text{Initial Investment}}{\\text{Annual Net Cash Flow}}$ — years to get your cash back.",
              "Quick rough check only—it ignores interest (time value of money) and ignores all profits after payback."
            ]
          ],
          "problem": "When comparing two machines with **unequal useful lives** (say 4 years vs. 6 years), what must you do before using Present Worth (**PW**), versus why is Annual Worth (**AW**) immediately valid?",
          "answer": "**PW** requires an equal study period using the **LCM** of lives (12 years = 3 cycles vs. 2 cycles); **AW** compares 1 cycle of each directly because repeating a machine repeats the exact same annual cost.",
          "walkthrough": "Never compare raw 4-year PW against 6-year PW—either repeat both to their LCM or convert both to equivalent Annual Worth (AW)."
        },
        {
          "type": "concept",
          "title": "Replacement Analysis: Defender vs. Challenger & Sunk Cost",
          "body": "When deciding whether to keep your old machine (**Defender**) or switch to a new machine (**Challenger**), look at it through an **outsider's viewpoint**: keeping the old machine costs you **the cash you could sell it for today** (its current market / trade-in value)—NOT what you paid years ago.",
          "steps": [
            "Set the Defender's First Cost ($FC_{\\text{def}}$) equal to its **current market or trade-in value today** (ignore original purchase price and accounting book value).",
            "Compute the Defender's EUAC over its remaining useful life and the Challenger's EUAC over its full useful life.",
            "Pick whichever machine has the **lower EUAC** (keep Defender if cheaper; switch to Challenger if cheaper)."
          ],
          "variations": [
            "**Trade-in allowance inflated above fair market value:** Subtract the excess trade-in bonus from the Challenger's price rather than distorting the Defender's true market value.",
            "**Sunk cost calculation question:** Exams often ask directly for the sunk cost—compute $\\text{Book Value} - \\text{Current Market Value}$, then confirm it is excluded from EUAC.",
            "**Upgrading the Defender:** Add any immediate repair/overhaul cost today onto the Defender's current market value."
          ],
          "example": "A generator bought 4 years ago for ₱400,000 has a current book value of ₱160,000, but can only be sold today for ₱110,000. Its **sunk cost** is $160{,}000 - 110{,}000 =$ **₱50,000** (ignored!), and the Defender's true First Cost for replacement analysis is **₱110,000**.",
          "trap": "**Sunk Cost Rule:** Original purchase price and the gap between old Book Value and today's resale value are past money already gone—NEVER include sunk costs in a replacement decision!",
          "problem": "**Decision Pair (Sunk Cost vs. Market Value):** A 3-year-old transformer bought for ₱800k has a book value of ₱500k and a trade-in market value today of ₱350k. Which number enters today's replacement study as the Defender's present capital value—and what is the ₱150k gap called?",
          "answer": "Use today's **market/trade-in value (₱350k)** as the Defender's opportunity cost; the ₱150k difference (book minus market) is a **sunk cost** and must be ignored.",
          "walkthrough": "Take the outsider viewpoint: keeping the existing machine forfeits the ₱350k you could collect by selling it today—past purchase price and book value cannot be changed."
        }
      ]
    },
    {
      "id": "breakeven-bonds-econ-terms",
      "heading": "5. Break-Even, Bonds, Financial Ratios & Everyday Economics Terms",
      "lead": "Fast business formulas and definitions that show up in nearly every ESAS exam.",
      "blocks": [
        {
          "type": "concept",
          "title": "Break-Even Analysis (How Many Units to Stop Losing Money)",
          "body": "Every business pays **Fixed Costs** ($FC$: rent, salaries—paid even if you sell 0 units) plus a **Variable Cost** ($v$: material and labor per unit). Each unit sold at price $p$ contributes $(p - v)$ toward paying off fixed costs. **Break-even ($Q_{\\text{BE}}$)** is where total revenue equals total cost (profit $= 0$).",
          "formulas": [
            {
              "label": "Break-Even Quantity",
              "eq": "Q_{\\text{BE}} = \\frac{FC}{p - v}",
              "vars": [
                [
                  "$Q_{\\text{BE}}$",
                  "break-even quantity: units sold to earn ₱0 profit (no loss)"
                ],
                [
                  "$FC$",
                  "total Fixed Cost per period (₱)"
                ],
                [
                  "$p$",
                  "selling price per unit (₱/unit)"
                ],
                [
                  "$v$",
                  "variable production cost per unit (₱/unit)"
                ]
              ],
              "steps": [
                "Sum all fixed expenses (rent, depreciation, base salaries) to get $FC$.",
                "Compute the contribution margin per unit: $(p - v)$.",
                "Divide $FC$ by $(p - v)$ and **ALWAYS round UP** to the next whole unit."
              ],
              "variations": [
                "**Target profit $Z$:** Add the desired profit on top of fixed costs: $Q = (FC + Z)/(p - v)$.",
                "**Break-even sales in pesos:** Multiply break-even units by price: $R_{\\text{BE}} = p \\cdot Q_{\\text{BE}}$.",
                "**Crossover point between two machines:** Set their total costs equal ($FC_1 + v_1 Q = FC_2 + v_2 Q$) and solve for $Q = (FC_2 - FC_1)/(v_1 - v_2)$."
              ],
              "example": "Given $FC = \\text{₱485,000}$, $v = \\text{₱3,200/unit}$, $p = \\text{₱5,000/unit}$. Plug in: $Q_{\\text{BE}} = \\frac{485{,}000}{5{,}000 - 3{,}200} = \\frac{485{,}000}{1{,}800} = 269.44 \\to$ must sell **270 units**.",
              "trap": "**ALWAYS round UP** to the next whole unit! Selling 269 units earns $269(1{,}800) - 485{,}000 = -\\text{₱800}$ (still a loss).",
              "problem": "A product has fixed cost **₱485,000**, variable cost **₱3,200/unit**, and selling price **₱5,000/unit**. How many whole units must be sold to break even?",
              "answer": "**$270$ units** (always round UP).",
              "walkthrough": "$Q_{\\text{BE}} = 485{,}000/(5{,}000 - 3{,}200) = 269.44 \\to$ selling 269 still loses money, so round up to **270 units**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Bonds (IOU Certificates)",
          "body": "A **bond** is a formal IOU sold by a government or company to borrow money. It promises two cash streams: regular interest payments (**coupons**, $Fr$) every period, plus a lump repayment (**redemption value**, $C$) when it matures after $n$ periods. Its fair price today ($V_n$) is simply the present worth of both streams discounted at the buyer's desired **yield rate** ($i$).",
          "formulas": [
            {
              "label": "Bond Valuation (Fair Purchase Price)",
              "eq": "V_n = F r \\left[\\frac{1 - (1 + i)^{-n}}{i}\\right] + C(1 + i)^{-n}",
              "vars": [
                [
                  "$V_n$",
                  "fair price an investor should pay for the bond today (₱)"
                ],
                [
                  "$F$",
                  "Face / Par Value printed on the bond (used to compute coupons, ₱)"
                ],
                [
                  "$r$",
                  "coupon interest rate per coupon period (decimal)"
                ],
                [
                  "$C$",
                  "Redemption Value repaid at maturity (usually equal to $F$, called redeemed at par, ₱)"
                ],
                [
                  "$i$",
                  "investor's required yield rate per coupon period (decimal)"
                ],
                [
                  "$n$",
                  "number of coupon periods remaining until maturity"
                ]
              ],
              "steps": [
                "Match $r$, $i$, and $n$ to the coupon schedule (if semi-annual, halve both annual rates and double the years!).",
                "Find the fixed coupon payment $Fr$ and compute its present worth using $(P/A, i, n)$.",
                "Discount the final redemption lump sum $C$ via $C(1 + i)^{-n}$ and add the two numbers together."
              ],
              "variations": [
                "**Semi-annual coupons (very common!):** Divide annual coupon rate by 2, divide annual yield by 2, and set $n = 2 \\times \\text{years}$.",
                "**Discount vs. Premium check:** If market yield $i > r$, bond sells at a **discount** ($V_n < F$). If $i < r$, bond sells at a **premium** ($V_n > F$).",
                "**Redeemed above par (callable):** E.g., redeemed at 105% means $C = 1.05 F$, while coupons STILL use Face Value $F r$!"
              ],
              "example": "₱10,000 par bond ($F = C = \\text{₱10,000}$), $n = 5$ yrs, $r = 6\\%$ annual coupon ($Fr = \\text{₱600/yr}$), buyer wants $i = 8\\%$ yield. Plug in: $V_5 = 600\\frac{1 - 1.08^{-5}}{0.08} + 10{,}000(1.08)^{-5} = 2{,}395.63 + 6{,}805.83 =$ **₱9,201.46** (a discount since $8\\% > 6\\%$).",
              "trap": "Never swap $r$ and $i$! Coupon rate $r$ ONLY sets the fixed check $Fr$; yield rate $i$ ONLY discounts the cash flows.",
              "problem": "Find the fair purchase price of a **₱10,000** par bond paying **$6\\%$** annual coupons for **$5\\text{ years}$** if the investor requires an **$8\\%$** yield.",
              "answer": "**₱9,201.46** (bought at a discount because $i > r$).",
              "walkthrough": "$V = 600(P/A,8\\%,5) + 10{,}000(1.08)^{-5} = 2{,}395.63 + 6{,}805.83 = \\text{₱}9{,}201.46$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Short-Term Health Ratios (Current, Acid-Test & Working Capital)",
          "body": "These three balance-sheet checks measure whether a company has enough near-term assets to pay bills due within 1 year (**Current Liabilities**, $CL$):",
          "formulas": [
            {
              "label": "Current Ratio",
              "eq": "\\text{Current Ratio} = \\frac{CA}{CL}",
              "vars": [
                [
                  "$CA$",
                  "Current Assets: Cash + Accounts Receivable + Inventory + short-term securities (₱)"
                ],
                [
                  "$CL$",
                  "Current Liabilities: short-term bills, payables, and debts due within 1 year (₱)"
                ]
              ],
              "steps": [
                "Add all short-term assets (cash, money owed by customers, and unsold inventory) to get $CA$.",
                "Sum all debts due within 12 months to get $CL$.",
                "Divide $CA$ by $CL$ (unitless ratio—bigger means safer short-term cushion)."
              ],
              "variations": [
                "**Healthy rule of thumb:** Businesses generally aim for a Current Ratio of at least **2.0**.",
                "**Finding missing $CL$:** Rearrange to $CL = CA / \\text{Current Ratio}$.",
                "**Long-term assets excluded:** Never include land, buildings, or machinery inside $CA$."
              ],
              "example": "Cash ₱400k + Receivables ₱350k + Inventory ₱550k gives $CA = \\text{₱1,300,000}$; $CL = \\text{₱500,000}$. Plug in: $\\text{Current Ratio} = 1{,}300{,}000 / 500{,}000 =$ **2.60**.",
              "problem": "A firm holds ₱400k cash, ₱350k receivables, ₱550k inventory, and ₱500k current liabilities. Compute its **Current Ratio**.",
              "answer": "**$2.60$**.",
              "walkthrough": "$CA = 400 + 350 + 550 = \\text{₱}1{,}300\\text{k}$; $\\text{Current Ratio} = 1{,}300/500 = 2.60$."
            },
            {
              "label": "Acid-Test (Quick) Ratio",
              "eq": "\\text{Acid-Test Ratio} = \\frac{CA - \\text{Inventory}}{CL}",
              "vars": [
                [
                  "$CA$",
                  "Total Current Assets (₱)"
                ],
                [
                  "Inventory",
                  "unsold stock and raw materials (slow to turn into cash, ₱)"
                ],
                [
                  "$CL$",
                  "Current Liabilities due within 1 year (₱)"
                ]
              ],
              "steps": [
                "Subtract Inventory (and any prepaid expenses) from $CA$ to get **Quick Assets**.",
                "Divide Quick Assets by Current Liabilities $CL$.",
                "Interpret: $\\ge 1.0$ means the company can pay near-term bills even if zero stock sells today."
              ],
              "variations": [
                "**Direct quick-assets form:** Add only Cash + Marketable Securities + Accounts Receivable, then divide by $CL$.",
                "**Finding Inventory from both ratios:** $\\text{Inventory} = (\\text{Current Ratio} - \\text{Acid-Test Ratio}) \\times CL$.",
                "**Always $\\le$ Current Ratio:** Because Inventory is removed, Acid-Test can never exceed Current Ratio."
              ],
              "example": "Using the same firm ($CA = \\text{₱1,300k}$, Inventory $= \\text{₱550k}$, $CL = \\text{₱500k}$). Plug in: $\\text{Acid-Test} = (1{,}300 - 550)/500 = 750 / 500 =$ **1.50**.",
              "trap": "Always leave Inventory OUT of the Acid-Test Ratio—unsold stock on shelves cannot pay an electric bill tomorrow!",
              "problem": "For the same firm ($CA = \\text{₱}1{,}300\\text{k}$, Inventory $= \\text{₱}550\\text{k}$, $CL = \\text{₱}500\\text{k}$), compute the **Acid-Test (Quick) Ratio**.",
              "answer": "**$1.50$**.",
              "walkthrough": "Strip slow-moving inventory from current assets: $(1{,}300 - 550)/500 = 750/500 = 1.50$."
            },
            {
              "label": "Working Capital",
              "eq": "\\text{Working Capital} = CA - CL",
              "vars": [
                [
                  "$CA$",
                  "Total Current Assets (₱)"
                ],
                [
                  "$CL$",
                  "Total Current Liabilities (₱)"
                ]
              ],
              "steps": [
                "Find total Current Assets $CA$ in pesos.",
                "Find total Current Liabilities $CL$ in pesos.",
                "Subtract $CA - CL$ to see the peso cushion available for day-to-day operations."
              ],
              "variations": [
                "**Solving jointly with Current Ratio:** Given $\\text{CR} = CA/CL$ and $\\text{WC} = CA - CL$, substitute $CA = \\text{CR} \\cdot CL$ to get $CL = \\text{WC} / (\\text{CR} - 1)$.",
                "**Negative Working Capital:** Means $CL > CA$ (Current Ratio $< 1.0$)—a warning sign of cash-flow trouble.",
                "**Pesos vs. Ratio:** Unlike Current and Acid-Test ratios, Working Capital is always a peso amount (₱)."
              ],
              "example": "Same firm ($CA = \\text{₱1,300,000}$, $CL = \\text{₱500,000}$). Plug in: $\\text{Working Capital} = 1{,}300{,}000 - 500{,}000 =$ **₱800,000**.",
              "problem": "For the same firm ($CA = \\text{₱}1{,}300{,}000$, $CL = \\text{₱}500{,}000$), compute **Working Capital**.",
              "answer": "**₱800,000**.",
              "walkthrough": "$\\text{Working Capital} = CA - CL = 1{,}300{,}000 - 500{,}000 = \\text{₱}800{,}000$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Market Structures, Diminishing Returns & Price Elasticity",
          "headers": [
            "Concept",
            "Plain-English Explanation"
          ],
          "rows": [
            [
              "**Perfect Competition**",
              "Many sellers and many buyers trading an identical product (e.g., plain rice); no single seller controls the price."
            ],
            [
              "**Monopoly**",
              "**1 seller**, many buyers (e.g., a sole city water utility)."
            ],
            [
              "**Oligopoly / Duopoly**",
              "**Oligopoly** = a few big sellers (like telecoms or airlines). **Duopoly** = exactly **2** sellers."
            ],
            [
              "**Monopsony**",
              "**1 buyer**, many sellers (e.g., one national grid buying power from dozens of private solar plants)."
            ],
            [
              "**Law of Diminishing Returns**",
              "Adding more of one input (like workers) while keeping everything else fixed (like kitchen size) eventually adds smaller and smaller extra output."
            ],
            [
              "**Price Elasticity of Demand ($|E_d|$)**",
              "Measures how strongly buyers react to price changes ($|E_d| = |\\%\\Delta Q / \\%\\Delta P|$). **Elastic ($|E_d| > 1$, luxuries):** raising price loses so many buyers that total revenue **drops**. **Inelastic ($|E_d| < 1$, necessities like electricity):** raising price barely lowers usage, so total revenue **rises**. **Unitary ($|E_d| = 1$):** revenue stays unchanged."
            ]
          ],
          "problem": "Distinguish **Oligopoly**, **Monopoly**, and **Monopsony**, and explain why basic electricity and water exhibit **inelastic** demand.",
          "answer": "**Oligopoly** = few sellers; **Monopoly** = 1 seller; **Monopsony** = 1 buyer. Necessities have **inelastic** demand ($|E_d| < 1$) because buyers cannot easily stop consuming them when price rises.",
          "walkthrough": "Watch prefixes: **poly** = seller, **psony** = buyer; **mono** = one, **duo** = two, **oligo** = few."
        }
      ]
    },
    {
      "id": "wave2-econ-decisions",
      "heading": "5B. Wave 2 Decision Frameworks: After-Tax, MACRS, ERR/MIRR, Kelvin's Law & Risk",
      "lead": "Real engineering choices compare after-tax cash flows, resolve PW-vs-IRR conflicts, size conductors with Kelvin's Law, and evaluate risk with decision trees and Monte Carlo.",
      "blocks": [
        {
          "type": "concept",
          "title": "After-Tax Cash Flow (ATCF), MACRS & Depreciation Recapture",
          "body": "Taxes reduce operating cash flow, while **depreciation tax shields** ($t \\cdot D_k$) shelter income. **MACRS** sets salvage to **$0$** and uses the **half-year convention** ($n+1$ tax years). When selling an asset for Market Value ($MV$) different from Book Value ($BV$), you pay tax on **depreciation recapture** ($MV - BV$, up to original cost $P$)—or receive a **tax credit** if sold at a book loss ($MV < BV$).",
          "formulas": [
            {
              "label": "After-Tax Cash Flow & Disposal",
              "eq": "\\text{ATCF}_k = (1 - t)\\,\\text{BTCF}_k + t\\,D_k, \\qquad \\text{ATCF}_{\\text{disp}} = MV - t(MV - BV)",
              "vars": [
                [
                  "$\\text{BTCF}_k$",
                  "Before-tax net operating cash flow in Year $k$ ($R - E$)"
                ],
                [
                  "$D_k$",
                  "Tax depreciation charge in Year $k$ (SL, SYD, DDB, or MACRS)"
                ],
                [
                  "$t$",
                  "Corporate income tax rate (as a decimal)"
                ],
                [
                  "$MV, BV$",
                  "Market Value received at sale and current accounting Book Value"
                ]
              ],
              "trap": "Never subtract depreciation $D_k$ from BTCF in the final cash flow—depreciation is non-cash and only enters through the tax shield $+t D_k$!",
              "problem": "A machine with **₱200,000** original cost and **₱80,000** book value is sold for **₱110,000** ($t = 25\\%$). What is the after-tax disposal cash flow?",
              "answer": "**₱102,500.00**.",
              "walkthrough": "Taxable depreciation recapture $= MV - BV = 110{,}000 - 80{,}000 = \\text{₱30,000}$. Tax $= 0.25(30{,}000) = \\text{₱7,500}$. Net cash $= 110{,}000 - 7{,}500 = \\text{₱102,500}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Resolving Project Conflicts: PW, IRR, ERR (MIRR), Modified B/C, Capital Rationing & ESL",
          "headers": [
            "Decision Situation",
            "Exact Rule & Why It Works"
          ],
          "rows": [
            [
              "**PW vs. IRR Conflict** (Mutually Exclusive)",
              "Always **maximize PW (or AW) at MARR**, or use **Incremental $\\Delta \\text{IRR}$** (ordered lowest-to-highest initial cost). Standalone IRR ignores project scale and assumes reinvestment at IRR."
            ],
            [
              "**Multiple IRRs** (Non-Conventional CF)",
              "More than 1 sign change in cash flows can produce multiple IRRs (Descartes' rule). Use **PW at MARR** or **ERR / MIRR** (compounding inflows at MARR, discounting outflows to $t=0$)."
            ],
            [
              "**Conventional vs. Modified B/C**",
              "Conventional $= \\frac{B - D}{I + C_{\\text{O\\&M}}}$; Modified $= \\frac{B - D - C_{\\text{O\\&M}}}{I}$. Both always give the **same accept/reject decision** at $1.0$; use $\\Delta B / \\Delta C \\ge 1.0$ for mutually exclusive options."
            ],
            [
              "**Capital Rationing** (Indivisible)",
              "Under a fixed budget with indivisible projects, greedy Profitability Index ($PW/I_0$) can leave budget idle. Pick the feasible bundle maximizing **total PW**."
            ],
            [
              "**Economic Service Life (ESL)**",
              "The service life $n^*$ minimizing total $\\text{EUAC}(k) = CR(k) + O\\&M(k)$. Keep a defender 1 more year while its next-year marginal cost $< \\text{EUAC}_{\\text{chal, min}}$."
            ],
            [
              "**Kelvin's Law** (Conductor Sizing)",
              "Total annual cost $C(A) = k_1 A + k_2/A$ is minimized when **annualized capital cost equals annual $I^2 R$ energy-loss cost** ($k_1 A^* = k_2/A^*$)."
            ]
          ],
          "problem": "Under a **₱100,000 budget**, indivisible projects have: A (Cost ₱60k, PW ₱25k), B (Cost ₱50k, PW ₱22k), C (Cost ₱40k, PW ₱17k). Why does **A + C** beat greedy PI ranking **B + C**?",
          "answer": "**A + C yields ₱42k PW** (spending all ₱100k), beating B + C's ₱39k PW (which leaves ₱10k idle).",
          "walkthrough": "Indivisible capital rationing maximizes **total PW** within budget, not highest standalone $PW/I_0$."
        },
        {
          "type": "concept",
          "title": "Risk & Finance: Decision Trees, EVPI, Monte Carlo, WACC & DuPont ROE",
          "body": "**Decision trees** solve right-to-left ($E[\\cdot]$ at chance circles, $\\max$ at decision squares). **EVPI** $= E[PW_{\\text{perfect info}}] - E[PW_{\\text{no info}}]$ bounds what a forecast is worth. **Monte Carlo simulation** samples full input distributions to estimate $P(PW > 0)$, unlike extreme best/worst-case tables. In corporate finance, **WACC** $= w_d i_d(1-t) + w_e i_e$ reflects tax-deductible debt, and **DuPont ROE** $= \\text{Profit Margin} \\times \\text{Asset Turnover} \\times \\text{Equity Multiplier}$.",
          "problem": "A firm uses $40\\%$ debt (before-tax cost $10\\%$, tax rate $25\\%$) and $60\\%$ equity (cost $15\\%$). What is its **after-tax WACC**?",
          "answer": "**$12.0\\%$**.",
          "walkthrough": "Only debt interest is tax-deductible: $\\text{WACC} = 0.40(10\\%)(1 - 0.25) + 0.60(15\\%) = 3.0\\% + 9.0\\% = 12.0\\%$."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Glossary & High-Frequency Exam Contrasts",
      "lead": "High-frequency economics vocabulary, valuation distinctions, bond types, and business-decision rules that show up as tricky objective items on REE board exams.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Engineering Economics & Business Deep Cuts",
          "intro": "Each card explains one classic exam distinction in plain everyday English, grounds it in real engineering and business decisions, and highlights the exact wording trap.",
          "items": [
            {
              "term": "Market Structures: Competition, Monopoly, Oligopoly, Duopoly, Monopsony & Bilateral Monopoly",
              "tag": "Market Types",
              "meaning": "Markets are classified by who holds pricing power. **Perfect Competition** has many sellers and buyers trading an identical product (no single firm controls price). **Monopoly** = **1 seller**; **Duopoly** = **2 sellers**; **Oligopoly** = a **few big sellers**. On the buyer side, **Monopsony** = **1 buyer** facing many sellers. A **Bilateral Monopoly** pits **1 sole seller against 1 sole buyer**, so price is settled by negotiation.",
              "application": "City water and electric distribution utilities operate as regulated monopolies; telecoms and airlines form oligopolies; a single national grid buying power from dozens of private solar plants acts like a monopsony; a sole mining company bargaining with one sole labor union is a bilateral monopoly.",
              "twist": "Exams love swapping **Monopoly** (1 seller) with **Monopsony** (1 buyer) and testing **Bilateral Monopoly** (1 seller + 1 buyer)—and remember **Duopoly** means strictly **2** sellers, while **Oligopoly** means a **few** interdependent sellers.",
              "problem": "Contrast Monopoly, Oligopoly, Monopsony, and Bilateral Monopoly.",
              "answer": "**Monopoly** = 1 seller; **Oligopoly** = few sellers; **Monopsony** = 1 buyer; **Bilateral Monopoly** = 1 seller facing 1 buyer."
            },
            {
              "term": "Sunk Cost vs. Opportunity Cost vs. Marginal Cost",
              "tag": "Cost Types",
              "meaning": "**Sunk Cost** is past money already spent that cannot be recovered no matter what you choose today. **Opportunity Cost** is the best benefit or profit you **give up** by picking Plan A over your next-best Plan B. **Marginal Cost** is the extra cost of producing **one more** unit (or generating one extra kWh).",
              "application": "Grid operators dispatch power plants starting from the lowest **marginal cost** per kWh; using an owned empty warehouse for a new assembly line carries an **opportunity cost** equal to the rent you gave up; past repair bills on a broken boiler are **sunk costs**.",
              "twist": "Ironclad board-exam rule: **NEVER include sunk costs** in future replacement or project decisions—past losses cannot be undone, whereas **opportunity costs** (such as forgone resale cash) MUST be counted!",
              "problem": "How do Sunk Cost, Opportunity Cost, and Marginal Cost differ?",
              "answer": "**Sunk** = already spent (ignore!); **Opportunity** = value of the best forgone alternative; **Marginal** = extra cost of producing 1 more unit."
            },
            {
              "term": "Law of Diminishing Returns vs. Economies of Scale",
              "tag": "Production Laws",
              "meaning": "**Law of Diminishing Returns** is a **short-run** effect: adding more of **one** input (like extra technicians) while other resources stay fixed (same shop floor and tools) eventually yields smaller and smaller extra output per added worker. **Economies of Scale** is a **long-run** effect: expanding the **entire** operation (bigger plant, bulk buying, specialized machines) drives average cost **per unit** down.",
              "application": "Cramming extra engineers onto one test bench creates crowding (**diminishing returns**), whereas building one 500 MW power plant costs far less per megawatt than building ten separate 50 MW plants (**economies of scale**).",
              "twist": "Spot the difference instantly: **Diminishing Returns** varies **one** input with at least one input held **fixed** (short run); **Economies of Scale** scales **all** inputs up together (long run)—and if a giant firm becomes bloated and unit costs rise again, that is **Diseconomies of Scale**.",
              "problem": "Contrast the Law of Diminishing Returns with Economies of Scale.",
              "answer": "**Diminishing Returns** adds one variable input against a fixed input (short-run drop in marginal output); **Economies of Scale** scales all inputs together to cut long-run unit cost."
            },
            {
              "term": "Consumer Goods vs. Producer Goods (and Necessities vs. Luxuries)",
              "tag": "Goods Types",
              "meaning": "**Consumer Goods** are finished items bought directly by households for personal use (food, clothes, home TVs). **Producer Goods** (also called **capital goods**) are machines, tools, and equipment used to **produce** other goods or services (lathes, substation transformers, delivery trucks). **Necessities** are essentials people buy even on tight budgets; **Luxuries** are optional upgrades bought when spare income allows.",
              "application": "A homeowner buying an air conditioner buys a **consumer good**; a data-center operator buying precision cooling chillers to keep servers running buys **producer goods**.",
              "twist": "Classification depends on **intended use**, not the physical item itself: a pickup truck used for family weekend trips is a **consumer good**, whereas the exact same truck hauling cables for an electrical contractor is a **producer good**.",
              "problem": "Distinguish Consumer Goods from Producer Goods.",
              "answer": "**Consumer goods** directly satisfy human wants (food, home appliances); **Producer goods** are tools/machinery used to manufacture other goods."
            },
            {
              "term": "Elastic (Luxury) vs. Inelastic (Necessity) Demand",
              "tag": "Elasticity",
              "meaning": "**Price Elasticity of Demand** ($|E_d| = |\\%\\Delta Q / \\%\\Delta P|$) measures how strongly buyers react when prices move. **Elastic demand** ($|E_d| > 1$, typical of luxuries or goods with easy substitutes) means a price hike causes a sharp drop in units bought. **Inelastic demand** ($|E_d| < 1$, typical of necessities like electricity, water, or insulin) means buyers keep buying almost the same quantity even after a price hike.",
              "application": "Household electricity demand is **inelastic** in the short term (families still run lights and fridges after a tariff rise), while leisure airfare is **elastic**—so airlines run seat sales to lift total ticket revenue.",
              "twist": "Memorize the **Total-Revenue Test**: raising price makes total revenue ($P \\times Q$) **DROP** under **elastic** demand, **RISE** under **inelastic** demand, and stay **flat** under **unitary** demand ($|E_d| = 1$). Perfectly inelastic ($|E_d| = 0$) is a **vertical** curve; perfectly elastic ($|E_d| = \\infty$) is **horizontal**.",
              "problem": "How does Elastic demand ($|E_d| > 1$) differ from Inelastic demand ($|E_d| < 1$)?",
              "answer": "For **elastic** goods (luxuries), a price hike sharply cuts quantity demanded (revenue drops); for **inelastic** goods (necessities), quantity barely drops."
            },
            {
              "term": "Valuation Terms: Book, Market, Salvage, Scrap & Fair Value",
              "tag": "Valuation",
              "meaning": "Five value labels have distinct meanings: **Book Value** is original cost minus paper depreciation ($C_0 - D_m$); **Market Value** is what a willing buyer will pay a willing seller today; **Salvage Value** is expected resale value at end of life while still usable; **Scrap (Junk) Value** is value solely for raw metal or parts when no longer usable; **Fair Value** is an impartial appraiser's estimate when no active market exists.",
              "application": "A retired 7-year-old transformer might carry ₱200,000 **Book Value** on accounting sheets, sell working to a small plant for ₱350,000 (**Market/Salvage Value**), or bring just ₱80,000 (**Scrap Value**) for its copper windings if burned out.",
              "twist": "Board exams love contrasting **Salvage Value** (machine can still be **used** by someone else) against **Scrap Value** (completely unusable—sold strictly as **junk/raw material**)—and **Book Value** is only an accounting number, NOT resale cash!",
              "problem": "Compare Book Value, Market Value, Salvage Value, and Scrap Value.",
              "answer": "**Book** = accounting ledger value; **Market** = willing buyer/seller price today; **Salvage** = resale value if still usable; **Scrap** = junk metal value only."
            },
            {
              "term": "Bond Species: Mortgage, Debenture, Collateral Trust & Callable Bonds",
              "tag": "Bond Types",
              "meaning": "Bonds differ by what backs the promise to repay. A **Mortgage Bond** is secured by physical real estate or plant assets. A **Debenture Bond** is **unsecured**—backed only by the issuer's general credit and earning power (no specific collateral!). A **Collateral Trust Bond** is backed by financial securities (stocks or bonds of other companies) held in trust. A **Callable Bond** lets the issuer buy the bond back early before maturity.",
              "application": "Power utilities issue **mortgage bonds** backed by generating plants to borrow at lower rates; top-rated blue-chip firms issue **debenture bonds** without pledging buildings; issuers add a **callable** clause so they can refinance if interest rates fall.",
              "twist": "Classic wording trap: **Debenture** sounds secure, so students guess it has heavy collateral—in fact a **Debenture Bond is UNSECURED**! Also know **Registered Bonds** (owner's name recorded by issuer) vs. **Coupon/Bearer Bonds** (paid to whoever physically holds the certificate).",
              "problem": "Contrast a Mortgage Bond with a Debenture Bond.",
              "answer": "A **Mortgage bond** is backed by physical real-estate/equipment collateral; a **Debenture** is unsecured—backed only by the issuer's credit reputation."
            },
            {
              "term": "Financial Ratios: Current Ratio vs. Acid-Test (Quick) Ratio",
              "tag": "Liquidity",
              "meaning": "Both ratios test if a firm can pay short-term debts due within 1 year (**Current Liabilities**, $CL$). **Current Ratio** ($CA / CL$) counts every short-term asset—cash, customer receivables, AND unsold stock. **Acid-Test (Quick) Ratio** ($(CA - \\text{Inventory}) / CL$) strips out **slow-moving inventory** (and prepaid items) to check survival using only cash and near-cash.",
              "application": "Lenders run both tests on electrical contractors before issuing performance credit lines—a warehouse full of slow-selling switchgear can make Current Ratio look healthy (`2.5`) while Acid-Test Ratio (`0.7`) exposes an urgent cash crunch.",
              "twist": "Because inventory is excluded, **Acid-Test Ratio is ALWAYS less than or equal to Current Ratio**—and exams love giving both ratios plus $CL$ so you solve backward for Inventory $= (\\text{CR} - \\text{ATR}) \\times CL$.",
              "problem": "Why does the Acid-Test (Quick) Ratio exclude inventory from Current Assets?",
              "answer": "Inventory can take months to sell or discount in a crunch, so excluding it tests true immediate cash liquidity against short-term liabilities."
            },
            {
              "term": "Depletion vs. Depreciation & Percentage Depletion's 50% Cap",
              "tag": "Resource Tax",
              "meaning": "**Depreciation** writes off **man-made** equipment that wears out or becomes obsolete and can be replaced (motors, trucks, buildings). **Depletion** writes off **natural, non-renewable resources** physically extracted from the earth (mines, oil wells, quarries, timber). **Percentage Depletion** deducts a legal % of **gross revenue**, strictly **capped at 50% of taxable (net) income** before depletion.",
              "application": "A mining firm depreciates its haul trucks and crushers while depleting its ore body—calculating both Cost Depletion and Percentage Depletion each year and taking whichever legal deduction is larger.",
              "twist": "Two favorite board-exam facts: (1) Cumulative **Percentage Depletion can legally exceed the resource's original purchase cost** (unlike Depreciation or Cost Depletion); (2) ALWAYS test the **50%-of-net-income ceiling**, which quietly trims the deduction whenever expenses are high!",
              "problem": "How does Depletion differ from Depreciation, and what caps Percentage Depletion?",
              "answer": "**Depreciation** covers wear/obsolescence of man-made assets; **Depletion** covers physical exhaustion of natural resources (mines/oil). Percentage depletion cannot exceed **50% of taxable income**."
            },
            {
              "term": "Defender vs. Challenger Rule in Replacement Analysis",
              "tag": "Replacement",
              "meaning": "When deciding whether to keep your existing machine (**Defender**) or buy a new one (**Challenger**), adopt the **Outsider Viewpoint**: price the Defender at **today's current market / trade-in value** (plus any immediate overhaul needed to keep it running)—NEVER at its original purchase cost or accounting Book Value.",
              "application": "A diesel generator bought 6 years ago for ₱1,200,000 (Book Value ₱480,000) that sells secondhand today for ₱300,000 has a true Defender First Cost of **₱300,000**—because keeping it means giving up ₱300,000 of cash you could collect today.",
              "twist": "The ₱180,000 drop from Book Value (₱480,000) to Market Value (₱300,000) is a **sunk cost**—NEVER add it onto the Challenger's price, and NEVER use original cost or Book Value for the Defender!",
              "problem": "In replacement analysis, what cost value represents the Defender?",
              "answer": "The Defender's current **realizable market/trade-in value** today—never its original purchase cost or accounting book value."
            },
            {
              "term": "Business Organizations: Sole Proprietorship, Partnership, Corporation & Cooperative",
              "tag": "Business Forms",
              "meaning": "**Sole Proprietorship** has **1 owner** (easy setup, keeps all profit, **unlimited personal liability**). **Partnership** has **2 or more co-owners** sharing profits and risks (general partners still have unlimited liability). **Corporation** is a separate **legal entity** owned by stockholders with **limited liability** (loss capped at amount invested) and **perpetual life**. **Cooperative** is owned democratically by its own members (**1 member = 1 vote**) to serve member needs.",
              "application": "Neighborhood motor-rewinding shops often run as sole proprietorships; design consultancies form partnerships; large power generators incorporate to raise billions safely; Philippine Rural Electric Cooperatives (**ECs**) serve member-consumers under the one-member, one-vote principle.",
              "twist": "Instant keyword match: **limited liability + separate legal person + perpetual life** = **Corporation**; **unlimited liability + dissolves if owner dies** = **Sole Proprietorship / General Partnership**; **one member, one vote** regardless of capital share = **Cooperative**.",
              "problem": "Compare Sole Proprietorship, Partnership, and Corporation on personal liability.",
              "answer": "**Sole Proprietorship** and general **Partnership** carry unlimited personal liability; a **Corporation** (including SEC OPC under R.A. 11232) provides **limited liability**."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
