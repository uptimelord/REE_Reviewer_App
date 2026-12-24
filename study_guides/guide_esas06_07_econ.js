window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-06-07",
  "subject": "ESAS",
  "code": "ESAS 06–07",
  "title": "Engineering Economics 1 & 2",
  "subtitle": "How money changes value over time, plus depreciation, depletion, comparing engineering machines, bonds, break-even analysis, and core economics terms.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 06–07",
  "readMinutes": 24,
  "practiceHash": "#/ESAS/Engineering%20Economics%201",
  "intro": "Engineering Economics answers one practical question: when two engineering plans spend and earn pesos in different years, which plan is actually the better investment? This guide teaches every concept from the ground up—starting with how interest works, defining every symbol in every equation, walking step-by-step through worked calculations without skipping arithmetic, and flagging a printed formula typo in the Excel review notes.",
  "sections": [
    {
      "id": "econ-errata",
      "heading": "Fix This Typo in Your Excel Notes First",
      "blocks": [
        {
          "type": "alert",
          "title": "Wrong Formula Printed in Notes - Engineering Economics - Page 02.pdf",
          "body": "For Sum-of-the-Years'-Digits (SYD) depreciation, Excel's printed notes show $\\sum \\text{year} = \\dfrac{n(n-1)}{2}$, which is **incorrect**. Adding the consecutive whole numbers $1 + 2 + \\dots + n$ always equals **$\\sum \\text{year} = \\dfrac{n(n+1)}{2}$**. For a 5-year useful life ($n = 5$), the true sum is $1 + 2 + 3 + 4 + 5 = 15$, not $10$."
        }
      ]
    },
    {
      "id": "simple-compound-rates",
      "heading": "1. Simple Interest, Compound Interest, Discount & Inflation",
      "lead": "Money has a time value: ₱1,000 in your hand today is worth more than ₱1,000 received a year from now because today's cash can be invested right away to earn interest.",
      "blocks": [
        {
          "type": "concept",
          "title": "Simple Interest (Exact vs. Ordinary) & Upfront Bank Discount",
          "body": "**Simple interest** calculates interest only on the original starting amount ($P$)—you never earn or pay interest on earlier interest. In a **discounted loan**, the bank deducts the interest upfront before handing you the cash, which means you pay interest on money you never actually took home, making your true interest rate higher than the advertised discount rate.",
          "formulas": [
            {
              "label": "Simple Interest Earned",
              "eq": "I = P \\, r \\, t",
              "vars": [
                [
                  "$I$",
                  "total simple interest earned or paid (₱)"
                ],
                [
                  "$P$",
                  "principal: the original starting amount borrowed or invested (₱)"
                ],
                [
                  "$r$",
                  "annual simple interest rate written as a decimal (for example, `0.09` for $9\\%$)"
                ],
                [
                  "$t$",
                  "time expressed in years: **ordinary (Banker's) simple interest** uses $\\text{days}/360$, while **exact simple interest** uses $\\text{days}/365$ in a common year or $\\text{days}/366$ in a leap year"
                ]
              ],
              "steps": [
                "Read the problem carefully to see whether it asks for **ordinary simple interest** (divide exact days by 360) or **exact simple interest** (divide exact days by 365, or by 366 in a leap year).",
                "Count the exact calendar days between the starting date and the ending date. Remember to exclude the start date and include the end date.",
                "Convert the annual interest rate $r$ from a percentage to a decimal, compute the year fraction $t = \\text{days} / \\text{year length}$, and multiply $P \\times r \\times t$."
              ],
              "variations": [
                "**Ordinary (Banker's) default rule:** When an exam question does not state whether to use ordinary or exact simple interest, standard practice defaults to ordinary simple interest ($\\text{days}/360$, or 30 days per month).",
                "**Leap-year check:** Years divisible by 4 (such as 1996, 2000, and 2024; century years must be divisible by 400) give February 29 days and change the exact-interest denominator from 365 to 366.",
                "**Solving in reverse:** If you already know the interest $I$, solve for the rate using $r = I / (P t)$ or for the starting principal using $P = I / (r t)$."
              ],
              "example": "Suppose you borrow a principal of $P = \\text{₱40,000}$ at $r = 9\\%$ exact simple interest from February 10 to May 20, **2024**. Because 2024 is a leap year, February has 29 days and the full year has 366 days. Counting days month by month gives $(29 - 10) = 19$ days left in February, $31$ in March, $30$ in April, and $20$ in May, totaling $19 + 31 + 30 + 20 = 100$ days. Substituting into $I = P r t$ gives $I = 40{,}000(0.09)(100/366) = 3{,}600(0.273224) =$ **₱983.61**.",
              "trap": "Always check whether the given calendar year is divisible by 4 on exact simple interest problems. Forgetting February 29 makes both your day count and your denominator wrong!",
              "problem": "Compute the **exact simple interest** on a **₱40,000** loan at **$9\\%$** per year from **February 10 to May 20, 2024** (leap year).",
              "answer": "**₱983.61**.",
              "walkthrough": "We are given a principal of $P = \\text{₱40,000}$, an annual simple interest rate of $r = 9\\% = 0.09$, and a loan running from February 10 to May 20, 2024. Because the problem asks for **exact simple interest**, we use the true calendar year length. First, check the year: $2024$ is divisible by $4$, so it is a leap year with $29$ days in February and $366$ days in the full year. Next, count the exact elapsed days month by month (excluding February 10 and including May 20): $(29 - 10) = 19$ days in February, plus $31$ in March, plus $30$ in April, plus $20$ in May, which equals $100$ days. That gives a time fraction of $t = 100/366 \\approx 0.273224$ years. Now substitute into $I = P r t$: $I = 40{,}000 \\times 0.09 \\times (100/366)$. Computing $40{,}000 \\times 0.09 = \\text{₱3,600}$ (one full year's interest), then multiplying by $100/366$ gives $360{,}000 / 366 =$ **₱983.61**."
            },
            {
              "label": "Future Total Amount Under Simple Interest",
              "eq": "F = P(1 + r t)",
              "vars": [
                [
                  "$F$",
                  "future total (maturity) amount repaid or accumulated at the end (₱)"
                ],
                [
                  "$P$",
                  "principal: the starting amount borrowed or invested (₱)"
                ],
                [
                  "$r$",
                  "annual simple interest rate written as a decimal"
                ],
                [
                  "$t$",
                  "duration of the loan or investment expressed in years"
                ]
              ],
              "steps": [
                "Convert the loan duration into years $t$ (divide months by 12, or divide exact days by 360, 365, or 366 depending on the interest rule).",
                "Multiply the decimal rate $r$ by the time $t$, then add $1$ to build the total growth multiplier $(1 + r t)$.",
                "Multiply the starting principal $P$ by $(1 + r t)$ to obtain the full maturity amount $F = P + I$."
              ],
              "variations": [
                "**Finding the starting principal $P$:** When a problem tells you the final maturity amount $F$, divide by the growth multiplier: $P = F / (1 + r t)$.",
                "**Finding the annual rate $r$:** Rearrange the formula to $r = (F/P - 1) / t$.",
                "**Finding the loan duration $t$:** Rearrange the formula to $t = (F/P - 1) / r$."
              ],
              "example": "Suppose you borrow $P = \\text{₱25,000}$ at $r = 8\\%$ ordinary simple interest for 9 months. Convert the time to years: $t = 9/12 = 0.75$ years. Multiply $r t = 0.08 \\times 0.75 = 0.06$, so the growth factor is $1 + 0.06 = 1.06$. Multiplying by the principal gives $F = 25{,}000(1.06) =$ **₱26,500.00** (which equals ₱25,000 principal plus ₱1,500 interest).",
              "problem": "Find the maturity total on **₱25,000** borrowed at **$8\\%$** ordinary simple interest for **9 months**.",
              "answer": "**₱26,500.00**.",
              "walkthrough": "We are given a starting principal of $P = \\text{₱25,000}$, an annual ordinary simple interest rate of $r = 8\\% = 0.08$, and a loan term of $9$ months. Since we want the full repayment amount (principal plus simple interest), we use $F = P(1 + r t)$. First, express the 9-month term in years: $t = 9 / 12 = 0.75$ years. Next, compute the interest fraction $r t = 0.08 \\times 0.75 = 0.06$, which means the loan grows by $6\\%$ over those 9 months. Adding $1$ gives the growth multiplier $1 + 0.06 = 1.06$. Finally, multiply by the principal: $F = 25{,}000 \\times 1.06 =$ **₱26,500.00**."
            },
            {
              "label": "Upfront Bank Discount vs. True Interest Rate",
              "eq": "i = \\frac{d}{1 - d}",
              "vars": [
                [
                  "$i$",
                  "true effective interest rate actually paid on the cash you walk away with (decimal)"
                ],
                [
                  "$d$",
                  "upfront discount rate deducted by the bank on a 1-year promissory note (decimal)"
                ]
              ],
              "steps": [
                "Convert the bank's advertised upfront discount rate $d$ into a decimal.",
                "Subtract $d$ from $1$ to find the fraction of the loan's face value that the bank actually hands you today: $(1 - d)$.",
                "Divide the discount rate $d$ by $(1 - d)$ to get the true effective interest rate $i$, then multiply by $100\\%$ to express it as a percentage."
              ],
              "variations": [
                "**Converting true interest $i$ back into a discount rate $d$:** Rearrange the relation to $d = i / (1 + i)$.",
                "**Notes shorter or longer than 1 year ($t$ years):** The cash received upfront is $P_{\\text{cash}} = F(1 - d t)$, so if you need to walk away with an exact cash amount $P_{\\text{cash}}$, you must sign a note with face value $F = P_{\\text{cash}} / (1 - d t)$.",
                "**Sanity check in pesos:** Imagine signing a 1-year ₱100,000 note at a $12\\%$ discount. The bank keeps ₱12,000 upfront and hands you only ₱88,000, yet you must repay ₱100,000 at year's end. Paying ₱12,000 of interest to borrow ₱88,000 equals $12{,}000 / 88{,}000 = 13.64\\%$."
              ],
              "example": "On a 1-year bank loan with a $12\\%$ upfront discount rate ($d = 0.12$), you receive only $1 - 0.12 = 0.88$ ($88\\%$) of the face value in cash. Dividing the $0.12$ charge by the $0.88$ received gives $i = 0.12 / 0.88 = 0.136364$, or **$13.64\\%$** true annual interest.",
              "trap": "The true interest rate $i$ is ALWAYS higher than the discount rate $d$ because the bank calculates the fee on the full face value even though it withholds that fee upfront!",
              "problem": "A 1-year bank loan deducts a **$12\\%$** discount upfront ($d = 0.12$). What is the borrower's true effective annual interest rate $i$?",
              "answer": "**$13.64\\%$**.",
              "walkthrough": "We are given a 1-year discounted loan with an upfront discount rate of $d = 12\\% = 0.12$. Because the bank deducts $12\\%$ of the loan's face value right at the start, the borrower only receives $1 - d = 1 - 0.12 = 0.88$ (that is, $88\\%$) of the face value as usable cash, yet still pays back $100\\%$ of the face value after one year. Applying the discount-to-interest formula $i = d / (1 - d)$, substitute $d = 0.12$ and $1 - d = 0.88$: $i = 0.12 / 0.88 \\approx 0.136364$. Converting that decimal to a percentage gives a true effective annual interest rate of **$13.64\\%$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Compound Interest, Effective Rate & Payment-Period Mismatch",
          "body": "**Compound interest** earns interest on top of previously earned interest, so your balance grows faster and faster over time. Banks advertise a yearly label called the **nominal rate** ($r$), while actually adding interest $m$ times per year (such as monthly, where $m = 12$). Because interest compounds inside the year, your true 1-year percentage growth—the **effective annual rate** ($i_{\\text{eff}}$)—is slightly higher than the advertised nominal rate $r$.",
          "formulas": [
            {
              "label": "Effective Annual Rate (Discrete Compounding)",
              "eq": "i_{\\text{eff}} = \\left(1 + \\frac{r}{m}\\right)^m - 1",
              "vars": [
                [
                  "$i_{\\text{eff}}$",
                  "effective annual rate: the true percentage growth over 1 full year (decimal)"
                ],
                [
                  "$r$",
                  "nominal annual rate: the advertised yearly rate quoted by the bank (decimal, for example `0.12`)"
                ],
                [
                  "$m$",
                  "number of compounding periods per year (`12` for monthly, `4` for quarterly, `2` for semi-annually, `365` for daily)"
                ]
              ],
              "steps": [
                "Convert the advertised nominal annual rate $r$ to a decimal, and determine $m$ from the compounding frequency (monthly means $m = 12$, quarterly means $m = 4$, semi-annually means $m = 2$).",
                "Divide $r$ by $m$ to obtain the interest rate earned during one single compounding period, then add $1$ to form the single-period growth factor $(1 + r/m)$.",
                "Raise that factor to the $m$-th power to compound across all periods in one year, subtract $1$ to strip off the original principal, and convert to a percentage."
              ],
              "variations": [
                "**Comparing two bank offers fairly:** Convert both loans or savings plans to their effective annual rate $i_{\\text{eff}}$. Choose the higher $i_{\\text{eff}}$ when investing, and choose the lower $i_{\\text{eff}}$ when borrowing.",
                "**Finding the nominal rate $r$ from a known effective rate:** Reverse the algebra to get $r = m\\left[(1 + i_{\\text{eff}})^{1/m} - 1\\right]$.",
                "**Equating two different compounding schedules:** Set $(1 + r_1/m_1)^{m_1} = (1 + r_2/m_2)^{m_2}$ and solve for the unknown nominal rate."
              ],
              "example": "For a $12\\%$ nominal rate compounded monthly ($r = 0.12$ and $m = 12$), each month earns $0.12/12 = 0.01$ ($1\\%$). Compounding across 12 months gives $1.01^{12} = 1.126825$. Subtracting $1$ leaves $i_{\\text{eff}} = 0.126825$, or **$12.68\\%$** per year.",
              "problem": "Find the **effective annual rate** corresponding to **$12\\%$** nominal interest compounded **monthly**.",
              "answer": "**$12.68\\%$**.",
              "walkthrough": "We are given a nominal annual rate of $r = 12\\% = 0.12$ compounded monthly, which means there are $m = 12$ compounding periods in one year. Because interest is added discretely 12 times per year, we use $i_{\\text{eff}} = (1 + r/m)^m - 1$. First, find the interest rate for a single month: $r/m = 0.12 / 12 = 0.01$ (or $1\\%$ per month). Next, add $1$ and compound across all 12 months: $(1 + 0.01)^{12} = 1.01^{12} \\approx 1.126825$. Finally, subtract $1$ to remove the original principal: $i_{\\text{eff}} = 1.126825 - 1 = 0.126825$. Expressed as a percentage, the effective annual interest rate is **$12.68\\%$**."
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
                  "Euler's constant ($\\approx 2.71828$, built directly into your scientific calculator)"
                ]
              ],
              "steps": [
                "Verify that the problem explicitly states the rate is **compounded continuously** (the mathematical limit as $m \\to \\infty$).",
                "Convert the nominal annual rate $r$ from a percentage into a decimal.",
                "Evaluate $e^r$ on your calculator, subtract $1$, and multiply by $100\\%$ to get the effective annual rate."
              ],
              "variations": [
                "**Jumping straight to future worth over $t$ years:** You do not have to find $i_{\\text{eff}}$ first if you want a future lump sum—use $F = P e^{r t}$ directly.",
                "**Finding the nominal rate $r$ from a given $i_{\\text{eff}}$:** Take the natural logarithm of both sides: $r = \\ln(1 + i_{\\text{eff}})$.",
                "**Doubling time under continuous compounding:** Set $e^{r t} = 2$, which yields $t = \\ln(2)/r \\approx 0.693/r$."
              ],
              "example": "For a $12\\%$ nominal rate compounded continuously ($r = 0.12$), evaluating $e^{0.12}$ gives $1.127497$. Subtracting $1$ yields $i_{\\text{eff}} = 0.127497$, or **$12.75\\%$**—which is the absolute maximum effective rate possible for a $12\\%$ nominal rate.",
              "problem": "Compute the effective annual interest rate for **$12\\%$** nominal interest compounded **continuously**.",
              "answer": "**$12.75\\%$**.",
              "walkthrough": "We are given a nominal annual interest rate of $r = 12\\% = 0.12$ compounded continuously. Continuous compounding represents compounding infinitely many times per year ($m \\to \\infty$), so $(1 + r/m)^m$ becomes $e^r$, giving the formula $i_{\\text{eff}} = e^r - 1$. Substitute $r = 0.12$: first compute $e^{0.12} \\approx 1.127497$. Then subtract $1$ to isolate the net annual interest earned: $i_{\\text{eff}} = 1.127497 - 1 = 0.127497$. Converting to a percentage gives **$12.75\\%$**, slightly higher than the $12.68\\%$ from monthly compounding."
            },
            {
              "label": "Effective Rate Per Payment Period (Rate-Timing Mismatch)",
              "eq": "i_{\\text{pay}} = \\left(1 + \\frac{r}{m}\\right)^{m/p} - 1",
              "vars": [
                [
                  "$i_{\\text{pay}}$",
                  "true effective interest rate per payment gap (the rate you must plug into annuity formulas)"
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
                "Count how many times per year the bank compounds interest ($m$) and how many times per year cash actually moves ($p$).",
                "Compute the exponent $m / p$, which tells you how many compounding cycles fit inside a single payment gap.",
                "Evaluate $i_{\\text{pay}} = (1 + r/m)^{m/p} - 1$, then use $i_{\\text{pay}}$ together with the total payment count $n = p \\times \\text{years}$ inside your annuity formula."
              ],
              "variations": [
                "**Continuous compounding with $p$ payments per year:** Replace $(1 + r/m)^{m/p}$ with $e^{r/p} - 1$.",
                "**More payments than compounding periods ($p > m$):** The exponent $m/p$ simply becomes a fraction. For example, quarterly compounding ($m = 4$) paired with monthly payments ($p = 12$) uses the exponent $4/12 = 1/3$.",
                "**When timing already matches ($m = p$):** The exponent $m/p$ equals $1$, so the formula simplifies cleanly to $i_{\\text{pay}} = r / m$."
              ],
              "example": "Suppose you make deposits every 6 months ($p = 2$ per year) into an account earning $8\\%$ compounded quarterly ($r = 0.08$, $m = 4$). Inside every 6-month gap there are $m/p = 4/2 = 2$ quarterly cycles, each earning $0.08/4 = 0.02$ ($2\\%$). Compounding across those 2 quarters gives $i_{\\text{pay}} = (1.02)^2 - 1 = 1.0404 - 1 = 0.0404$, or **$4.04\\%$** per 6-month period—not $4.00\\%$!",
              "trap": "Whenever payment timing does NOT match compounding timing, ALWAYS compute $i_{\\text{pay}}$ first before touching any annuity formula!",
              "problem": "**Decision Pair (Compounding vs. Payment Period):** Deposits occur **every 6 months** ($p = 2$ per year) in an account paying **$8\\%$ compounded quarterly** ($m = 4$ per year). What effective rate applies per 6-month deposit?",
              "answer": "**$4.04\\%$** per 6-month period (NOT $4.00\\%$).",
              "walkthrough": "We are given a nominal annual rate of $r = 8\\% = 0.08$, quarterly compounding ($m = 4$ times per year), and semi-annual deposits ($p = 2$ times per year). Because the compounding frequency does not match the deposit frequency ($m \\ne p$), we must calculate the effective rate per payment period using $i_{\\text{pay}} = (1 + r/m)^{m/p} - 1$. First, find the rate per compounding quarter: $r/m = 0.08 / 4 = 0.02$ ($2\\%$ per quarter). Next, find how many compounding quarters sit inside one 6-month deposit interval: $m/p = 4 / 2 = 2$ quarters. Now substitute both values: $i_{\\text{pay}} = (1 + 0.02)^2 - 1 = (1.02)^2 - 1 = 1.0404 - 1 = 0.0404$. Converting to a percentage gives **$4.04\\%$** per 6-month period (the extra $0.04\\%$ comes from interest earned on the first quarter's interest)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Inflation: Real Growth vs. Market (Combined) Rate",
          "body": "**Inflation** ($f$) means everyday prices rise each year, so each peso buys slightly less than it did the year before. If you want your true purchasing power to grow by a **real interest rate** ($i_r$) while prices are rising at inflation rate $f$, your bank account must pay a higher **market (combined) rate** ($i_f$) that covers both your real growth and the loss of buying power.",
          "formulas": [
            {
              "label": "Market (Inflation-Adjusted) Interest Rate",
              "eq": "i_f = i_r + f + i_r f",
              "vars": [
                [
                  "$i_f$",
                  "market (combined or inflation-adjusted) interest rate shown on bank statements (decimal)"
                ],
                [
                  "$i_r$",
                  "real interest rate: your true percentage growth in purchasing power after inflation (decimal)"
                ],
                [
                  "$f$",
                  "annual inflation rate: how fast general prices rise each year (decimal)"
                ]
              ],
              "steps": [
                "Convert both the desired real interest rate $i_r$ and the annual inflation rate $f$ into decimals.",
                "Add $i_r + f$, and then compute and add their cross-product term $i_r \\cdot f$ (equivalently evaluate $(1 + i_r)(1 + f) - 1$).",
                "Convert the resulting decimal $i_f$ back into a percentage."
              ],
              "variations": [
                "**Finding the true real rate $i_r$:** When a problem gives you the bank's market rate $i_f$ and inflation $f$, solve in reverse using $i_r = (i_f - f) / (1 + f)$.",
                "**Future purchasing power of savings:** An amount $P$ invested at market rate $i_f$ for $n$ years has buying power in today's pesos equal to $P\\left(\\frac{1 + i_f}{1 + f}\\right)^n = P(1 + i_r)^n$.",
                "**Future price of an item under inflation:** An item costing ₱$C$ today will cost $C(1 + f)^n$ after $n$ years of inflation at rate $f$."
              ],
              "example": "Suppose you want a real return of $i_r = 8\\%$ ($0.08$) during a period of $f = 5\\%$ ($0.05$) annual inflation. Adding the two rates gives $0.08 + 0.05 = 0.13$, and adding the cross-term $(0.08)(0.05) = 0.004$ gives $i_f = 0.134$, or **$13.40\\%$**—not $13.00\\%$!",
              "trap": "Never simply add $i_r + f$! Dropping the cross-product term $i_r f$ is the single most common inflation mistake on board exams.",
              "problem": "To earn a **real return of $8\\%$** while annual inflation runs at **$5\\%$**, what market (combined) rate $i_f$ must an investment yield?",
              "answer": "**$13.40\\%$** (not $13.00\\%$).",
              "walkthrough": "We are given a target real interest rate of $i_r = 8\\% = 0.08$ and an annual inflation rate of $f = 5\\% = 0.05$. Because inflation erodes both your original principal and the interest you earn during the year, we apply Fisher's exact inflation equation: $i_f = i_r + f + i_r f$. Substituting the decimal values gives $i_f = 0.08 + 0.05 + (0.08)(0.05)$. First, add the base rates: $0.08 + 0.05 = 0.13$. Next, compute the cross-product term: $0.08 \\times 0.05 = 0.004$. Adding them together gives $i_f = 0.13 + 0.004 = 0.134$, which equals **$13.40\\%$**."
            }
          ]
        }
      ]
    },
    {
      "id": "factors-annuities-gradients",
      "heading": "2. Moving Money Across Time: Factors, Annuities & Gradients",
      "lead": "Almost every Engineering Economics problem comes down to converting between three cash-flow patterns: a lump sum today ($P$), a lump sum in the future ($F$), or a series of equal repeating payments ($A$).",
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
              "Moves 1 future sum $F$ **backward** $n$ periods to today ($P$)."
            ],
            [
              "**Uniform Series Compound Amount**",
              "$(F/A, i, n)$",
              "$\\dfrac{(1 + i)^n - 1}{i}$",
              "Converts $n$ equal end-of-period payments $A$ into their total future savings $F$."
            ],
            [
              "**Sinking Fund Factor**",
              "$(A/F, i, n)$",
              "$\\dfrac{i}{(1 + i)^n - 1}$",
              "Finds the equal periodic deposit $A$ needed to build a target future sum $F$."
            ],
            [
              "**Uniform Series Present Worth**",
              "$(P/A, i, n)$",
              "$\\dfrac{1 - (1 + i)^{-n}}{i}$",
              "Converts $n$ equal future payments $A$ into one equivalent lump sum today ($P$)."
            ],
            [
              "**Capital Recovery Factor**",
              "$(A/P, i, n)$",
              "$\\dfrac{i(1 + i)^n}{(1 + i)^n - 1}$",
              "Converts a loan or equipment cost $P$ today into $n$ equal repeating payments $A$."
            ]
          ],
          "vars": [
            [
              "$P$",
              "Present Worth: a single lump sum sitting at time $t = 0$ (today, in ₱)"
            ],
            [
              "$F$",
              "Future Worth: a single lump sum sitting at the end of period $n$ (₱)"
            ],
            [
              "$A$",
              "Annuity: an equal repeating cash flow paid at the end of every period for $n$ periods (₱ per period)"
            ],
            [
              "$i$",
              "effective interest rate per payment period (written as a decimal)"
            ],
            [
              "$n$",
              "total number of compounding periods or equal payments"
            ]
          ],
          "note": "Board-exam identity worth memorizing: **$(A/P, i, n) - (A/F, i, n) = i$**. In plain words, paying off a loan requires paying yearly interest ($i$) on the borrowed money plus a sinking-fund deposit to pay back the principal itself. **Economic Equivalence:** Two distinct series of cash flows occurring at different points in time are **economically equivalent** if and only if they have **equal present worth** (or equal worth at any single common comparison date) at a specified interest rate $i$—never by comparing raw undiscounted peso sums, identical period counts, or zero net outflow.",
          "problem": "When setting up a factor notation `(X / Y, i, n)`, which symbol goes on the left (numerator) and which goes on the right—and which factor converts a loan amount today into equal annual payments?",
          "answer": "`(Find / Given, i, n)`: the **unknown to find** goes on the left, and the **known value** goes on the right. Loan amortization uses the **Capital Recovery factor `(A / P, i, n)`**.",
          "walkthrough": "Standard engineering-economy factor notation is always read as `(Find / Given, i, n)`. Treat the slash just like canceling units in algebra: when you multiply a known quantity $Y$ by `(X / Y, i, n)`, the `Given` symbol $Y$ cancels out and leaves the `Find` symbol $X$. For loan amortization, you already know the borrowed lump sum today ($P$) and want to find the equal periodic payment ($A$). Putting `Find` ($A$) over `Given` ($P$) gives $A = P(A/P, i, n)$, which is the **Capital Recovery factor**."
        },
        {
          "type": "concept",
          "title": "Single-Payment & Uniform Series (Ordinary Annuity) Formulas",
          "body": "Always sketch a quick timeline before touching your calculator. Mark **today** as period $t = 0$, draw upward arrows for cash coming in and downward arrows for cash going out, confirm that the effective rate $i$ matches the exact spacing between periods, and choose the factor that converts your **Given** pattern into your **Find** pattern. All fair comparisons rely on **economic equivalence** at a specified interest rate $i$: bring both cash-flow series to one common comparison date (usually $t = 0$) before treating them as equal.",
          "diagram": {
            "id": "econ-cash-flow",
            "caption": "A cash-flow diagram places today at time 0, draws cash inflows upward and outflows downward, and aligns Present Worth (P), Uniform Series (A), and Future Worth (F) along one timeline."
          },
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
                "Match both the interest rate $i$ and the period count $n$ to the exact compounding schedule (for example, monthly compounding over 3 years means $i = r/12$ and $n = 36$ months).",
                "Evaluate the single-payment compound factor $(1 + i)^n$.",
                "Multiply the starting principal $P$ by $(1 + i)^n$ to find the accumulated future sum $F$."
              ],
              "variations": [
                "**Solving for the number of periods $n$:** Take the natural logarithm of both sides to get $n = \\ln(F/P) / \\ln(1 + i)$.",
                "**Solving for the periodic interest rate $i$:** Take the $n$-th root of the growth ratio: $i = (F/P)^{1/n} - 1$.",
                "**Rule of 72 mental estimate:** The approximate number of years needed to double your money is $72$ divided by the interest rate expressed as a percentage (for example, at $9\\%$, money doubles in roughly $72/9 = 8$ years)."
              ],
              "example": "Suppose you invest $P = \\text{₱50,000}$ at $i = 10\\%$ compounded annually for $n = 6$ years. First compute the compound factor: $(1.10)^6 = 1.771561$. Multiplying by the principal gives $F = 50{,}000(1.771561) =$ **₱88,578.05**.",
              "problem": "How much will **₱50,000** grow to after **$6\\text{ years}$** at **$10\\%$** compounded annually?",
              "answer": "**₱88,578.05**.",
              "walkthrough": "We are given a single present deposit of $P = \\text{₱50,000}$, an annual compound interest rate of $i = 10\\% = 0.10$, and a duration of $n = 6$ years. Because we are moving one lump sum forward in time, we use the Single-Payment Compound Amount formula $F = P(1 + i)^n$. First, compute the 6-year compound factor: $(1 + 0.10)^6 = (1.10)^6 = 1.771561$. Next, multiply this growth factor by the starting principal: $F = 50{,}000 \\times 1.771561 =$ **₱88,578.05**."
            },
            {
              "label": "Single-Payment Present Worth (P/F, i, n)",
              "eq": "P = F(1 + i)^{-n}",
              "vars": [
                [
                  "$P$",
                  "equivalent present value today at $t = 0$ (₱)"
                ],
                [
                  "$F$",
                  "single future lump sum received or paid at period $n$ (₱)"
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
                "Identify the single future lump sum $F$ and count how many periods $n$ separate it from today.",
                "Write the matching periodic interest rate $i$ as a decimal.",
                "Compute the present-worth discount factor $(1 + i)^{-n}$ (the same as $1 / (1 + i)^n$) and multiply by $F$."
              ],
              "variations": [
                "**Multiple uneven future lump sums:** Discount each individual cash flow back to $t = 0$ using its own time $n$, then add all the discounted present values together.",
                "**Moving money between two future dates:** To pull a cash flow from Year 7 back to Year 3, discount by the gap $n = 7 - 3 = 4$ periods.",
                "**Quick direction check:** Moving money **backward** in time always reduces its peso figure ($P < F$), because a smaller deposit today grows with interest to match $F$ later."
              ],
              "example": "Suppose you need $F = \\text{₱100,000}$ exactly $n = 5$ years from today at $i = 8\\%$ annual compound interest. First compute the discount factor: $(1.08)^{-5} = 1 / 1.469328 = 0.680583$. Multiplying by ₱100,000 shows you must deposit $P = 100{,}000(0.680583) =$ **₱68,058.32** today.",
              "problem": "How much must you deposit today at **$8\\%$** annual compound interest to accumulate **₱100,000** in **$5\\text{ years}$**?",
              "answer": "**₱68,058.32**.",
              "walkthrough": "We are given a target future amount of $F = \\text{₱100,000}$ needed in $n = 5$ years at an annual interest rate of $i = 8\\% = 0.08$. Because we want the single lump sum to invest today, we use the Single-Payment Present Worth formula $P = F(1 + i)^{-n}$. First, compute the 5-year compound factor $(1.08)^5 \\approx 1.469328$, whose reciprocal is the discount factor $(1.08)^{-5} \\approx 0.680583$. Next, multiply this discount factor by the future goal: $P = 100{,}000 \\times 0.680583 =$ **₱68,058.32**. As expected, $P$ is smaller than $F$ because five years of $8\\%$ compound interest bridge the remaining gap."
            },
            {
              "label": "Uniform Series Compound Amount (F/A, i, n)",
              "eq": "F = A \\frac{(1 + i)^n - 1}{i}",
              "vars": [
                [
                  "$F$",
                  "total accumulated savings right at the moment of the $n$-th deposit (₱)"
                ],
                [
                  "$A$",
                  "equal deposit made at the end of every period (₱ per period)"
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
                "Confirm that all deposits are equal ($A$), that each occurs at the **end** of its period (an ordinary annuity), and that $i$ matches the deposit interval.",
                "Evaluate $(1 + i)^n$, subtract $1$, and divide by $i$ to obtain the Uniform Series Compound Amount factor $(F/A, i, n)$.",
                "Multiply that factor by the periodic deposit $A$ to find the balance $F$ immediately after the final deposit."
              ],
              "variations": [
                "**Money sits idle for extra periods after deposits stop:** Compute $F$ right at the final deposit, then compound that lump sum forward by $(1 + i)^k$ for the $k$ idle periods.",
                "**Deposits made at the beginning of each period (Annuity Due):** Multiply the ordinary future worth $F$ by $(1 + i)$, because every deposit earns one extra period of interest.",
                "**Solving for the number of deposits $n$:** Rearrange to $(1 + i)^n = 1 + (F i / A)$, then take $\\ln$ of both sides."
              ],
              "example": "Suppose you deposit $A = \\text{₱5,000}$ at the end of every year for $n = 8$ years at $i = 6\\%$. Compute $(1.06)^8 = 1.593848$, subtract $1$ to get $0.593848$, and divide by $0.06$ to obtain the factor $9.897468$. Multiplying by ₱5,000 gives $F = 5{,}000(9.897468) =$ **₱49,487.34**.",
              "problem": "Depositing **₱5,000** at the end of each year for **$8\\text{ years}$** at **$6\\%$** yields what future balance?",
              "answer": "**₱49,487.34**.",
              "walkthrough": "We are given an equal end-of-year deposit of $A = \\text{₱5,000}$ repeated for $n = 8$ years at an annual interest rate of $i = 6\\% = 0.06$. Because we are converting a uniform series of ordinary annuity deposits into a future balance, we use $F = A\\frac{(1 + i)^n - 1}{i}$. First, compute $(1.06)^8 \\approx 1.593848$. Subtract $1$ to get the numerator $0.593848$, then divide by $i = 0.06$ to find the $(F/A, 6\\%, 8)$ factor: $0.593848 / 0.06 \\approx 9.897468$. Finally, multiply by the yearly deposit: $F = 5{,}000 \\times 9.897468 =$ **₱49,487.34** (₱40,000 of your own deposits plus ₱9,487.34 of earned compound interest)."
            },
            {
              "label": "Sinking Fund Payment (A/F, i, n)",
              "eq": "A = F \\frac{i}{(1 + i)^n - 1}",
              "vars": [
                [
                  "$A$",
                  "equal periodic deposit required to reach the target future sum (₱ per period)"
                ],
                [
                  "$F$",
                  "target future lump sum needed at the end of period $n$ (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per deposit period (decimal)"
                ],
                [
                  "$n$",
                  "total number of equal deposits"
                ]
              ],
              "steps": [
                "Set your target future lump sum $F$ (for example, the net replacement cost of a machine after subtracting salvage value).",
                "Verify that $i$ and $n$ match the exact spacing of your deposits.",
                "Evaluate the Sinking Fund factor $i / [(1 + i)^n - 1]$ and multiply by $F$ to find the required deposit $A$."
              ],
              "variations": [
                "**Monthly savings goal:** Convert an annual nominal rate compounded monthly to $i = r/12$ and convert years to $n = 12 \\times \\text{years}$.",
                "**Equipment replacement fund:** Set the target future sum equal to the net replacement cost, $F = RC - SV$.",
                "**Reciprocal check:** The Sinking Fund factor $(A/F, i, n)$ is the exact reciprocal of $(F/A, i, n)$."
              ],
              "example": "To accumulate $F = \\text{₱500,000}$ in $n = 5$ years for a replacement generator at $i = 8\\%$ per year, compute $(1.08)^5 - 1 = 1.469328 - 1 = 0.469328$. Divide $0.08$ by $0.469328$ to get the factor $0.170456$. Multiplying by ₱500,000 gives $A = 500{,}000(0.170456) =$ **₱85,228.23 per year**.",
              "problem": "What equal end-of-year deposit at **$8\\%$** builds a **₱500,000** generator replacement fund in **$5\\text{ years}$**?",
              "answer": "**₱85,228.23/yr**.",
              "walkthrough": "We are given a target future fund of $F = \\text{₱500,000}$ needed after $n = 5$ years in an account earning $i = 8\\% = 0.08$ annually. Because we know the future goal $F$ and need to find the equal yearly deposit $A$, we apply the Sinking Fund formula $A = F\\frac{i}{(1 + i)^n - 1}$. First, compute $(1.08)^5 \\approx 1.469328$, and subtract $1$ to get the denominator $0.469328$. Next, divide $i = 0.08$ by $0.469328$ to get the Sinking Fund factor $(A/F, 8\\%, 5) \\approx 0.17045645$. Finally, multiply by the target fund: $A = 500{,}000 \\times 0.17045645 =$ **₱85,228.23 per year** (note that $5 \\times \\text{₱85,228.23} = \\text{₱426,141.15}$, and interest fills the remaining ₱73,858.85)."
            },
            {
              "label": "Uniform Series Present Worth (P/A, i, n)",
              "eq": "P = A \\frac{1 - (1 + i)^{-n}}{i}",
              "vars": [
                [
                  "$P$",
                  "equivalent single lump sum sitting **one period BEFORE** the first payment (₱)"
                ],
                [
                  "$A$",
                  "equal periodic cash flow at the end of each period (₱ per period)"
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
                "Confirm that payments are equal ($A$) and begin at the end of Period 1.",
                "Compute $(1 + i)^{-n}$, subtract it from $1$, and divide by $i$ to obtain the Uniform Series Present Worth factor $(P/A, i, n)$ (algebraically identical to $[(1 + i)^n - 1] / [i(1 + i)^n]$).",
                "Multiply by $A$ to obtain the equivalent present lump sum $P$ at $t = 0$."
              ],
              "variations": [
                "**Cash price with a down payment:** Add the immediate cash down payment directly to the present worth of the installments: $\\text{Cash Price} = \\text{Down Payment} + A(P/A, i, n)$.",
                "**How long will a savings account last ($n$)?** Rearrange the equation to $(1 + i)^{-n} = 1 - (P i / A)$ and take $\\ln$ of both sides.",
                "**Comparing an installment plan against a cash discount:** Discount all future installments back to $t = 0$ using $(P/A, i, n)$, then compare that single peso number directly with the cash price."
              ],
              "example": "Suppose you will receive $A = \\text{₱10,000}$ at the end of each year for $n = 5$ years at $i = 10\\%$. First compute $(1.10)^{-5} = 0.620921$, subtract from $1$ to get $0.379079$, and divide by $0.10$ to find the factor $3.790787$. Multiplying by ₱10,000 gives $P = 10{,}000(3.790787) =$ **₱37,907.87**.",
              "trap": "The factor $(P/A, i, n)$ ALWAYS places the resulting lump sum **one period BEFORE** the very first payment—never on the same date as the first payment!",
              "problem": "Find the present worth of **$5$** end-of-year receipts of **₱10,000** at **$10\\%$** annual interest.",
              "answer": "**₱37,907.87**.",
              "walkthrough": "We are given $n = 5$ equal end-of-year receipts of $A = \\text{₱10,000}$ discounted at $i = 10\\% = 0.10$ per year. Because these are uniform end-of-period cash flows starting at Year 1, we use the Uniform Series Present Worth formula $P = A\\frac{1 - (1 + i)^{-n}}{i}$. First, evaluate $(1.10)^{-5} \\approx 0.620921$. Next, subtract that from $1$ to get $1 - 0.620921 = 0.379079$, and divide by $i = 0.10$ to obtain the factor $(P/A, 10\\%, 5) \\approx 3.790787$. Finally, multiply by the annual receipt: $P = 10{,}000 \\times 3.790787 =$ **₱37,907.87**."
            },
            {
              "label": "Capital Recovery / Loan Amortization (A/P, i, n)",
              "eq": "A = P \\frac{i(1 + i)^n}{(1 + i)^n - 1}",
              "vars": [
                [
                  "$A$",
                  "equal periodic loan installment or annualized capital cost (₱ per period)"
                ],
                [
                  "$P$",
                  "initial loan principal or present cost at $t = 0$ (₱)"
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
                "Subtract any upfront down payment from the sticker price to find the actual financed loan amount $P$.",
                "Match the interest rate $i$ and payment count $n$ to the payment schedule (monthly, quarterly, or annual).",
                "Evaluate the Capital Recovery factor $[i(1 + i)^n] / [(1 + i)^n - 1]$ and multiply by $P$ to get each equal payment $A$."
              ],
              "variations": [
                "**Unpaid loan balance right after $k$ payments:** You do not need a full amortization table—the remaining balance is simply the present worth of the leftover $(n - k)$ payments: $\\text{Balance}_k = A(P/A, i, n - k)$.",
                "**Classic board-exam identity:** Remember that $(A/P, i, n) - (A/F, i, n) = i$ always holds.",
                "**Total interest paid over the life of the loan:** Multiply total payments $(n \\times A)$ and subtract the original loan principal $P$."
              ],
              "example": "On a ₱200,000 equipment loan at $i = 12\\%$ per year repaid in $n = 4$ equal annual installments, compute $(1.12)^4 = 1.573519$. The numerator is $0.12(1.573519) = 0.188822$ and the denominator is $1.573519 - 1 = 0.573519$, giving factor $0.329234$. Multiplying by ₱200,000 yields $A = 200{,}000(0.329234) =$ **₱65,846.89 per year**.",
              "problem": "A **₱200,000** equipment loan at **$12\\%$** is amortized over **$4$** equal annual payments. Find the annual payment.",
              "answer": "**₱65,846.89/yr**.",
              "walkthrough": "We are given a present loan principal of $P = \\text{₱200,000}$, an annual interest rate of $i = 12\\% = 0.12$, and $n = 4$ equal end-of-year repayments. To convert a present lump sum into equal periodic installments, we use the Capital Recovery formula $A = P\\frac{i(1 + i)^n}{(1 + i)^n - 1}$. First, compute $(1.12)^4 \\approx 1.573519$. Next, form the numerator $0.12 \\times 1.573519 \\approx 0.188822$ and the denominator $1.573519 - 1 = 0.573519$. Dividing numerator by denominator gives the factor $(A/P, 12\\%, 4) \\approx 0.32923444$. Finally, multiply by the loan principal: $A = 200{,}000 \\times 0.32923444 =$ **₱65,846.89 per year**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Special Annuities: Annuity Due, Deferred Annuity & Perpetuity",
          "body": "Real contracts often shift **when** equal payments happen—charging upfront at $t = 0$, delaying the first payment for several years, or continuing forever without end. Every one of these special cases is just a clean one-step adjustment to the standard ordinary annuity.",
          "formulas": [
            {
              "label": "Annuity Due (Paid at the Beginning of Each Period)",
              "eq": "P_{\\text{due}} = A \\frac{1 - (1 + i)^{-n}}{i}(1 + i)",
              "vars": [
                [
                  "$P_{\\text{due}}$",
                  "present worth at $t = 0$ when payments begin immediately (₱)"
                ],
                [
                  "$A$",
                  "equal payment made at the start of every period (₱ per period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "total number of equal payments (occurring at $t = 0, 1, \\dots, n - 1$)"
                ]
              ],
              "steps": [
                "Watch for upfront timing phrases such as **beginning of each year**, **starting today**, or **payable in advance**.",
                "Calculate the ordinary annuity present worth $A(P/A, i, n)$ as if payments happened at period ends.",
                "Multiply that result by $(1 + i)$ because every single payment arrives one full period earlier."
              ],
              "variations": [
                "**Alternative split method:** Leave the immediate payment at $t = 0$ untouched, and discount the remaining $(n - 1)$ end-of-period payments: $P_{\\text{due}} = A + A(P/A, i, n - 1)$.",
                "**Future worth of an annuity due:** Multiply the ordinary future worth by $(1 + i)$: $F_{\\text{due}} = A(F/A, i, n)(1 + i)$.",
                "**Solving for an upfront lease payment $A$:** Divide $P_{\\text{due}}$ by $[(P/A, i, n)(1 + i)]$."
              ],
              "example": "For $n = 5$ payments of $A = \\text{₱10,000}$ at $i = 10\\%$ paid at the **beginning** of each year, first find the ordinary annuity present worth: $P_{\\text{ord}} = 10{,}000(3.790787) = \\text{₱37,907.87}$. Multiplying by $(1 + 0.10) = 1.10$ shifts the whole stream one year forward to give $P_{\\text{due}} = 37{,}907.87(1.10) =$ **₱41,698.65**.",
              "trap": "Because every cash flow arrives one period earlier, an Annuity Due is ALWAYS worth $(1 + i)$ times as much as a matching Ordinary Annuity!",
              "problem": "**Decision Pair (Ordinary vs. Annuity Due):** Five annual payments of **₱10,000** at **$10\\%$** are paid at the **beginning** of each year instead of the end. Find the present worth.",
              "answer": "**₱41,698.65**.",
              "walkthrough": "We are given $n = 5$ annual payments of $A = \\text{₱10,000}$ at $i = 10\\% = 0.10$, paid at the **beginning** of each year ($t = 0, 1, 2, 3, 4$). Because payments start immediately instead of at Year 1, this is an **Annuity Due**, so we use $P_{\\text{due}} = A(P/A, i, n)(1 + i)$. First, compute the ordinary annuity factor: $(P/A, 10\\%, 5) = (1 - 1.10^{-5}) / 0.10 \\approx 3.790787$, which gives an ordinary present worth of $10{,}000 \\times 3.790787 = \\text{₱37,907.87}$. Next, because every payment arrives one year earlier than in an ordinary annuity, multiply by $(1 + i) = 1.10$: $P_{\\text{due}} = 37{,}907.8677 \\times 1.10 =$ **₱41,698.65** (keeping full calculator precision before final rounding)."
            },
            {
              "label": "Deferred Annuity (Delayed First Payment)",
              "eq": "P_0 = A \\frac{1 - (1 + i)^{-n}}{i}(1 + i)^{-k}",
              "vars": [
                [
                  "$P_0$",
                  "present worth today at $t = 0$ (₱)"
                ],
                [
                  "$A$",
                  "equal periodic payment once payments begin (₱ per period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "exact number of payments actually made"
                ],
                [
                  "$k$",
                  "number of deferred (grace) periods: if the first payment lands at $t = m$, then $k = m - 1$"
                ]
              ],
              "steps": [
                "Locate the exact period $m$ of the very first payment on your timeline, and count the exact number of payments $n$.",
                "Apply $A(P/A, i, n)$—remember this automatically places the lump sum at period $k = m - 1$ (one period BEFORE the first payment).",
                "Discount that lump sum $P_k$ back to today ($t = 0$) by multiplying by $(1 + i)^{-k}$."
              ],
              "variations": [
                "**Inclusive payment counting:** Payments running from Year 4 through Year 10 inclusive give $n = 10 - 4 + 1 = 7$ payments, NOT $10 - 4 = 6$!",
                "**Future worth of a deferred annuity:** Right at the moment of the final payment, $F = A(F/A, i, n)$ directly—the earlier waiting period $k$ does NOT change the future sum at the end.",
                "**Finding a deferred payment $A$ from a known loan $P_0$:** First compound $P_0$ forward $k$ periods to $P_k = P_0(1 + i)^k$, then multiply by $(A/P, i, n)$."
              ],
              "example": "Suppose 5 annual payments of $A = \\text{₱10,000}$ at $i = 10\\%$ begin at the end of Year 4. Step 1: Applying $(P/A, 10\\%, 5)$ collapses the 5 payments to one year before Year 4—namely Year 3 ($k = 4 - 1 = 3$): $P_3 = 10{,}000(3.790787) = \\text{₱37,907.87}$. Step 2: Discount $P_3$ back 3 years to today: $P_0 = 37{,}907.87(1.10)^{-3} = 37{,}907.87(0.751315) =$ **₱28,480.74**.",
              "trap": "If the first payment occurs at Year 4, $(P/A, i, n)$ lands at **Year 3**—so you must discount back $k = 3$ years, NEVER 4 years!",
              "problem": "Five annual payments of **₱10,000** at **$10\\%$** begin at the **end of Year 4**. Find their present worth at $t = 0$.",
              "answer": "**₱28,480.74**.",
              "walkthrough": "We are given $n = 5$ equal annual payments of $A = \\text{₱10,000}$ at $i = 10\\% = 0.10$, with the first payment delayed until the end of Year 4 (so payments happen at Years 4, 5, 6, 7, and 8). This is a **Deferred Annuity**, solved in two steps. First, use the ordinary annuity present-worth factor $(P/A, 10\\%, 5) = (1 - 1.10^{-5}) / 0.10 \\approx 3.790787$, which always lands one period **before** the first payment—here at the end of Year $k = 4 - 1 = 3$: $P_3 = 10{,}000 \\times 3.790787 = \\text{₱37,907.87}$. Second, pull that single lump sum at Year 3 back three years to today ($t = 0$) using $(1.10)^{-3} \\approx 0.751315$: $P_0 = 37{,}907.8677 \\times 0.751315 =$ **₱28,480.74**."
            },
            {
              "label": "Perpetuity (Equal Payments Forever)",
              "eq": "P = \\frac{A}{i}",
              "vars": [
                [
                  "$P$",
                  "present lump sum needed today to fund infinite repeating payments (₱)"
                ],
                [
                  "$A$",
                  "equal payment made at the end of every period forever (₱ per period)"
                ],
                [
                  "$i$",
                  "effective interest rate per payment period (decimal)"
                ]
              ],
              "steps": [
                "Confirm that the cash flows repeat indefinitely ($n \\to \\infty$, such as a perpetual scholarship, bridge upkeep, or endowment).",
                "Make sure the interest rate $i$ matches the exact payment interval (compute $i_{\\text{pay}}$ first if compounding and payments differ).",
                "Divide the periodic payment $A$ by the decimal interest rate $i$."
              ],
              "variations": [
                "**Deferred perpetuity (first payment at Year $m$):** Compute $P_{m-1} = A / i$ (one year before the first payment), then discount back $(m - 1)$ years: $P_0 = (A/i)(1 + i)^{-(m-1)}$.",
                "**Perpetuity paid every $k$ years (such as repainting a bridge every 5 years):** Divide the lump sum by the $k$-year growth factor minus one: $P = A / [(1 + i)^k - 1]$.",
                "**Finding the sustainable forever payout:** Multiply an existing endowment $P$ by the interest rate: $A = P \\cdot i$ (you spend only the interest and never touch the principal)."
              ],
              "example": "To fund a perpetual ₱40,000 end-of-year scholarship at $i = 8\\%$ ($0.08$), divide the annual payout by the annual rate: $P = 40{,}000 / 0.08 =$ **₱500,000.00**. Check: ₱500,000 earns $8\\% \\times 500{,}000 = \\text{₱40,000}$ every single year without ever shrinking the original fund.",
              "problem": "What endowment fund at **$8\\%$** annual interest funds a **₱40,000/yr** end-of-year scholarship forever?",
              "answer": "**₱500,000.00**.",
              "walkthrough": "We are given a repeating end-of-year scholarship payout of $A = \\text{₱40,000}$ continuing forever ($n \\to \\infty$) at an annual interest rate of $i = 8\\% = 0.08$. For an infinite uniform series (a **Perpetuity**), the present worth formula simplifies to $P = A / i$, because the principal itself stays intact and only its yearly interest pays the scholarship. Substituting $A = 40{,}000$ and $i = 0.08$ gives $P = 40{,}000 / 0.08 =$ **₱500,000.00**. You can verify this immediately: $8\\%$ of ₱500,000 generates exactly ₱40,000 at the end of every year forever."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Growing Payments: Arithmetic Gradient ($G$) & Geometric Gradient ($g$)",
          "body": "Real equipment maintenance and utility bills rarely stay flat—they climb year after year. When cash flows rise by a **fixed peso amount** each year (such as $+\\text{₱1,000}$ per year), use an **Arithmetic Gradient** ($G$). When cash flows rise by a **fixed percentage** each year (such as $+5\\%$ per year), use a **Geometric Gradient** ($g$).",
          "formulas": [
            {
              "label": "Arithmetic Gradient — Present Worth ($P_G$)",
              "eq": "P_G = \\frac{G}{i}\\left[\\frac{(1+i)^n - 1}{i(1+i)^n} - \\frac{n}{(1+i)^n}\\right]",
              "vars": [
                [
                  "$P_G$",
                  "present worth at $t = 0$ of **only** the rising gradient portion (₱)"
                ],
                [
                  "$G$",
                  "constant peso jump added each period starting in Period 2 (₱ per period)"
                ],
                [
                  "$i$",
                  "effective interest rate per period (decimal)"
                ],
                [
                  "$n$",
                  "total number of periods (the pure gradient is $0$ at $t=1$, $G$ at $t=2$, ..., and $(n-1)G$ at $t=n$)"
                ]
              ],
              "steps": [
                "Split the growing cash flow into two layers: a flat Year-1 base series $A_1$ plus a pure gradient $G$ that starts at **₱0 in Year 1**.",
                "Compute the gradient present worth $P_G$ using the $(P/G, i, n)$ formula above.",
                "Compute the flat base present worth $P_{\\text{base}} = A_1(P/A, i, n)$, then add both layers: $P_{\\text{total}} = P_{\\text{base}} + P_G$."
              ],
              "variations": [
                "**Decreasing peso payments:** Keep $A_1$ as the Year-1 payment and **subtract** the gradient portion: $P_{\\text{total}} = A_1(P/A, i, n) - P_G$.",
                "**Delayed arithmetic gradient:** Because the pure gradient is $0$ at its first period and $+G$ at its second period, $P_G$ always lands **2 periods before** the first nonzero jump $G$. Discount backward if delayed.",
                "**Future worth of an arithmetic gradient:** Compute $P_G$ first, then compound forward by $(1 + i)^n$."
              ],
              "example": "Maintenance costs ₱5,000 in Year 1, ₱6,000 in Year 2, ₱7,000 in Year 3, and ₱8,000 in Year 4 at $i = 10\\%$ ($A_1 = \\text{₱5,000}$, $G = \\text{₱1,000}$, $n = 4$). The base present worth is $P_{\\text{base}} = 5{,}000(3.169865) = \\text{₱15,849.33}$, and the gradient present worth is $P_G = (1{,}000/0.10)[3.169865 - 4/1.4641] = 10{,}000(0.437812) =$ **₱4,378.12**. Adding both unrounded values gives total present worth $P =$ **₱20,227.44**.",
              "trap": "The arithmetic gradient formula covers ONLY the step-ups starting from **$0$ in Year 1**—NEVER forget to add the flat base series $A_1(P/A, i, n)$!",
              "problem": "Maintenance costs ₱5,000 in Year 1 and rises by **$G = \\text{₱}1{,}000/\\text{yr}$** through Year 4 at **$10\\%$**. Find the gradient present worth $P_G$ and total present worth $P$.",
              "answer": "**$P_G = \\text{₱}4{,}378.12$**; **total $P = \\text{₱}20{,}227.44$**.",
              "walkthrough": "We are given a Year-1 base cost of $A_1 = \\text{₱5,000}$, a constant annual increase of $G = \\text{₱1,000}$ per year, $n = 4$ years, and an interest rate of $i = 10\\% = 0.10$. Separate the cash flows into a flat ₱5,000 base plus a pure gradient ($0, 1{,}000, 2{,}000, 3{,}000$). First, compute $(1.10)^4 = 1.4641$ and the uniform present-worth factor $(P/A, 10\\%, 4) = (1.4641 - 1) / (0.10 \\times 1.4641) \\approx 3.169865$. The flat base present worth is $P_{\\text{base}} = 5{,}000 \\times 3.169865 \\approx \\text{₱15,849.33}$. Second, evaluate the gradient formula: $4 / 1.4641 \\approx 2.732054$, so the bracket equals $3.169865 - 2.732054 = 0.437812$. Multiplying by $G/i = 1{,}000/0.10 = 10{,}000$ gives $P_G = 10{,}000 \\times 0.437812 =$ **₱4,378.12**. Finally, sum both unrounded parts: $P_{\\text{total}} = 15{,}849.3272 + 4{,}378.1162 =$ **₱20,227.44**."
            },
            {
              "label": "Arithmetic Gradient — Equivalent Annual Amount ($A_G$)",
              "eq": "A_G = G\\left[\\frac{1}{i} - \\frac{n}{(1+i)^n - 1}\\right]",
              "vars": [
                [
                  "$A_G$",
                  "equivalent flat annual amount representing **only** the rising gradient part (₱ per period)"
                ],
                [
                  "$G$",
                  "constant peso increase per period starting in Period 2 (₱ per period)"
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
                "Separate the cash flow into its flat Year-1 base $A_1$ and its constant annual increase $G$.",
                "Compute the equivalent annual gradient $A_G$ using the $(A/G, i, n)$ factor inside the brackets.",
                "Add the flat base to get the full equivalent annual amount: $A_{\\text{total}} = A_1 + A_G$ (or subtract $A_1 - A_G$ if payments drop by $G$ each year)."
              ],
              "variations": [
                "**Fast cross-check:** $A_G$ must always match $P_G \\times (A/P, i, n)$.",
                "**Direct use in machine comparisons:** Computing $A_1 + A_G$ lets you plug rising maintenance bills straight into an Equivalent Uniform Annual Cost (EUAC) comparison.",
                "**Declining revenue stream:** Subtract $A_G$ from the Year-1 revenue $A_1$."
              ],
              "example": "Using the same 4-year maintenance schedule ($A_1 = \\text{₱5,000}$, $G = \\text{₱1,000}$, $n = 4$, $i = 10\\%$), evaluate $1/0.10 = 10$ and $4/(1.10^4 - 1) = 4/0.4641 = 8.618832$. Their difference is $1.381168$, so $A_G = 1{,}000(1.381168) =$ **₱1,381.17 per year**. Adding the base gives $A_{\\text{total}} = 5{,}000 + 1{,}381.17 =$ **₱6,381.17 per year**.",
              "problem": "For the same ₱5,000 base + ₱1,000/yr gradient over 4 years at $10\\%$, find the equivalent uniform annual cost.",
              "answer": "**₱6,381.17/yr**.",
              "walkthrough": "We are given a Year-1 base cost of $A_1 = \\text{₱5,000}$, a constant annual increase of $G = \\text{₱1,000}$ per year, $n = 4$ years, and an interest rate of $i = 10\\% = 0.10$. To flatten this rising stream into one Equivalent Uniform Annual Cost (EUAC), we compute $A_{\\text{total}} = A_1 + A_G$. First, evaluate the two terms inside the $(A/G, 10\\%, 4)$ bracket: $1 / i = 1 / 0.10 = 10.000000$, and $(1.10)^4 - 1 = 1.4641 - 1 = 0.4641$, so $n / [(1 + i)^n - 1] = 4 / 0.4641 \\approx 8.618832$. Subtracting gives $(A/G, 10\\%, 4) = 10.000000 - 8.618832 = 1.381168$. Multiply by $G = \\text{₱1,000}$ to obtain $A_G = \\text{₱1,381.17}$ per year. Finally, add the flat Year-1 base: $A_{\\text{total}} = 5{,}000 + 1{,}381.17 =$ **₱6,381.17 per year**."
            },
            {
              "label": "Geometric Gradient — Present Worth (when $i \\ne g$)",
              "eq": "P = A_1 \\frac{1 - \\left(\\frac{1+g}{1+i}\\right)^n}{i - g}",
              "vars": [
                [
                  "$P$",
                  "total present worth at $t = 0$ of the entire percentage-growing series (₱)"
                ],
                [
                  "$A_1$",
                  "first cash flow occurring at the end of Period 1 (₱)"
                ],
                [
                  "$g$",
                  "constant percentage growth rate per period (decimal, for example `0.05` for $+5\\%$)"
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
                "First verify that $i \\ne g$. If $i = g$, stop and switch immediately to the special-case formula below.",
                "List the Period-1 cash flow $A_1$, percentage growth rate $g$, interest rate $i$, and total count $n$.",
                "Compute the ratio $(1 + g)/(1 + i)$, raise it to the $n$-th power, subtract from $1$, divide by $(i - g)$, and multiply by $A_1$."
              ],
              "variations": [
                "**Declining percentage series:** Simply substitute a negative value for $g$ (for example, a $4\\%$ annual decline means $g = -0.04$).",
                "**When growth exceeds interest ($g > i$):** Both the numerator and the denominator turn negative, so the minus signs cancel cleanly and still yield a valid positive present worth $P$.",
                "**Future worth of a geometric series:** Find $P$ first, then compound forward to Period $n$ by multiplying by $(1 + i)^n$."
              ],
              "example": "Suppose an electric bill is $A_1 = \\text{₱20,000}$ in Year 1 and climbs $g = 5\\%$ each year for $n = 5$ years at $i = 10\\%$. Compute $(1.05/1.10) = 0.954545$, raise it to the 5th power to get $0.792470$, subtract from $1$ to get $0.207530$, and divide by $(0.10 - 0.05) = 0.05$ to obtain $4.150591$. Multiplying by ₱20,000 yields $P =$ **₱83,011.83**.",
              "trap": "Unlike the arithmetic gradient, the Year-1 base $A_1$ is already built right inside the geometric gradient formula—do NOT add $A_1(P/A, i, n)$ a second time!",
              "problem": "An annual power bill starts at **₱20,000** in Year 1 and climbs **$g = 5\\%/\\text{yr}$** for **$5\\text{ years}$** at **$i = 10\\%$**. Find its present worth.",
              "answer": "**₱83,011.83**.",
              "walkthrough": "We are given a Year-1 bill of $A_1 = \\text{₱20,000}$, a constant annual percentage growth rate of $g = 5\\% = 0.05$, an interest rate of $i = 10\\% = 0.10$, and $n = 5$ years. Because the payments grow by a fixed percentage and $i \\ne g$, we use the Geometric Gradient Present Worth formula $P = A_1\\frac{1 - [(1 + g)/(1 + i)]^n}{i - g}$. First, evaluate the inner ratio: $(1 + 0.05)/(1 + 0.10) = 1.05 / 1.10 \\approx 0.954545$. Raise that ratio to the 5th power: $(0.954545)^5 \\approx 0.792470$. Next, form the numerator $1 - 0.792470 = 0.207530$ and the denominator $i - g = 0.10 - 0.05 = 0.05$. Dividing numerator by denominator gives $0.207530 / 0.05 \\approx 4.150591$. Finally, multiply by $A_1 = \\text{₱20,000}$: $P = 20{,}000 \\times 4.150591 =$ **₱83,011.83**."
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
                  "first cash flow occurring at the end of Period 1 (₱)"
                ],
                [
                  "$i$",
                  "effective interest rate per period, equal to the growth rate $g$ (decimal)"
                ]
              ],
              "steps": [
                "Verify that the interest rate $i$ and percentage growth rate $g$ are exactly equal ($i = g$).",
                "Multiply the number of periods $n$ by the Year-1 payment $A_1$.",
                "Divide that product by $(1 + i)$."
              ],
              "variations": [
                "**Why this shortcut works:** Every year's payment $A_1(1 + i)^{k-1}$ discounted back $k$ years by $(1 + i)^{-k}$ simplifies to the exact same present value $A_1 / (1 + i)$. Repeating that identical value $n$ times gives $n A_1 / (1 + i)$.",
                "**Equivalent annual amount:** Compute $P$ first, then convert to an annual series via $A = P(A/P, i, n)$.",
                "**Delayed start:** If $A_1$ arrives at Year $m$ instead of Year 1, multiply $P$ by $(1 + i)^{-(m-1)}$ to pull it back to today."
              ],
              "example": "With $A_1 = \\text{₱20,000}$ growing at $g = 10\\%$ for $n = 5$ years when $i = 10\\%$ ($i = g$), multiply $5 \\times 20{,}000 = \\text{₱100,000}$ and divide by $1 + 0.10 = 1.10$ to get $P =$ **₱90,909.09**.",
              "trap": "Plugging $i = g$ into the general geometric gradient formula gives $0 / 0$ (undefined)—always switch immediately to $P = n A_1 / (1 + i)$!",
              "problem": "If the same **₱20,000** Year-1 bill grows at **$g = 10\\%/\\text{yr}$** for **$5\\text{ years}$** when **$i = 10\\%$** ($i = g$), find its present worth.",
              "answer": "**₱90,909.09**.",
              "walkthrough": "We are given a Year-1 bill of $A_1 = \\text{₱20,000}$, $n = 5$ years, a growth rate of $g = 10\\% = 0.10$, and an interest rate of $i = 10\\% = 0.10$. Because $i$ equals $g$, the standard geometric gradient denominator $(i - g)$ would be zero, so we apply the special-case limit formula $P = n A_1 / (1 + i)$. First, multiply the number of years by the first-year cash flow: $n A_1 = 5 \\times 20{,}000 = \\text{₱100,000}$. Next, divide by $(1 + i) = 1.10$: $P = 100{,}000 / 1.10 =$ **₱90,909.09**."
            }
          ]
        }
      ]
    },
    {
      "id": "depreciation-depletion",
      "heading": "3. Depreciation (Equipment) & Depletion (Natural Resources)",
      "lead": "Man-made machines lose value as they wear out or become outdated (**depreciation**); mines, oil wells, and forests lose value as you physically extract them (**depletion**).",
      "blocks": [
        {
          "type": "concept",
          "title": "What Book Value Means & The Five Depreciation Methods",
          "body": "When you buy a piece of equipment at **First Cost** ($C_0$) and plan to resell it after $n$ years for **Salvage Value** ($C_n$), its remaining accounting value after $m$ years is called **Book Value ($BV_m$)**. Book Value always equals First Cost minus total accumulated depreciation so far: $BV_m = C_0 - D_m$. Five standard methods decide whether you write off that value evenly, slowly at first, rapidly up front, or according to actual machine usage:",
          "diagram": {
            "id": "econ-depreciation-curves",
            "caption": "Book Value curves from First Cost (FC) down to Salvage Value (SV) across $N$ years: Double-Declining Balance (DDB) drops steepest in early years, Sum-of-the-Years'-Digits (SYD) curves moderately below the diagonal, and Straight-Line (SL) falls evenly every year."
          },
          "formulas": [
            {
              "label": "1. Straight-Line (SL) Depreciation — Equal Drop Every Year",
              "eq": "\\begin{aligned}\nd &= \\frac{C_0 - C_n}{n} \\\\\nBV_m &= C_0 - m\\,d\n\\end{aligned}",
              "vars": [
                [
                  "$d$",
                  "constant yearly Straight-Line depreciation charge (₱ per year)"
                ],
                [
                  "$C_0$",
                  "First Cost: purchase price plus delivery and installation cost (₱)"
                ],
                [
                  "$C_n$",
                  "Salvage Value (scrap or resale value at the end of useful life, ₱)"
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
                "Subtract Salvage Value from First Cost to find the total depreciable amount: $(C_0 - C_n)$.",
                "Divide $(C_0 - C_n)$ by the useful life $n$ to get the constant annual depreciation charge $d$.",
                "Multiply $m \\times d$ to get accumulated depreciation $D_m$ after $m$ years, then subtract $D_m$ from $C_0$ to find Book Value $BV_m$."
              ],
              "variations": [
                "**Zero salvage value ($C_n = 0$):** The annual charge simplifies directly to $d = C_0 / n$.",
                "**Solving for useful life $n$:** Rearrange the formula to $n = (C_0 - C_n) / d$.",
                "**Annual depreciation rate:** Each year writes off a fixed fraction $1/n$ of the depreciable base $(C_0 - C_n)$."
              ],
              "example": "For a machine with $C_0 = \\text{₱260,000}$, $C_n = \\text{₱20,000}$, and $n = 5$ years, the total depreciable amount is $260{,}000 - 20{,}000 = \\text{₱240,000}$. Dividing by 5 years gives $d = 240{,}000 / 5 =$ **₱48,000.00 per year**. After $m = 3$ years, total depreciation is $3(48{,}000) = \\text{₱144,000}$, leaving $BV_3 = 260{,}000 - 144{,}000 =$ **₱116,000.00**.",
              "problem": "A **₱260,000** asset has **$5\\text{-year}$** life and **₱20,000** salvage value. Find annual Straight-Line depreciation and book value at Year 3.",
              "answer": "**₱48,000/yr**; **$BV_3 = \\text{₱}116{,}000$**.",
              "walkthrough": "We are given a First Cost of $C_0 = \\text{₱260,000}$, a Salvage Value of $C_n = \\text{₱20,000}$, a useful life of $n = 5$ years, and an evaluation year of $m = 3$. Under Straight-Line (SL) depreciation, the asset loses an equal peso amount each year. First, find the total depreciable cost: $C_0 - C_n = 260{,}000 - 20{,}000 = \\text{₱240,000}$. Divide by the 5-year life to get the annual charge: $d = 240{,}000 / 5 =$ **₱48,000 per year**. Next, compute total accumulated depreciation after 3 years: $D_3 = 3 \\times 48{,}000 = \\text{₱144,000}$. Finally, subtract that from the First Cost to obtain the Book Value at Year 3: $BV_3 = 260{,}000 - 144{,}000 =$ **₱116,000**."
            },
            {
              "label": "2. Sinking Fund (SF) Depreciation — Small Early, Larger Later",
              "eq": "\\begin{aligned}\nd_1 &= (C_0 - C_n)\\frac{i}{(1+i)^n - 1} \\\\\nD_m &= d_1\\frac{(1+i)^m - 1}{i}\n\\end{aligned}",
              "vars": [
                [
                  "$d_1$",
                  "equal yearly sinking-fund deposit (also equals Year 1 depreciation, ₱ per year)"
                ],
                [
                  "$C_0, C_n$",
                  "First Cost and Salvage Value (₱)"
                ],
                [
                  "$i$",
                  "annual interest rate earned by the sinking fund (decimal)"
                ],
                [
                  "$n$",
                  "useful life of the asset (years)"
                ],
                [
                  "$D_m$",
                  "total accumulated depreciation through the end of Year $m$ (₱)"
                ],
                [
                  "$m$",
                  "specific year being evaluated"
                ]
              ],
              "steps": [
                "Find the total depreciable amount $(C_0 - C_n)$ and compute the equal annual sinking-fund deposit $d_1 = (C_0 - C_n)(A/F, i, n)$.",
                "Accumulate those $m$ deposits (plus their earned interest) up to Year $m$ using $D_m = d_1(F/A, i, m)$.",
                "Subtract accumulated depreciation $D_m$ from First Cost $C_0$ to obtain Book Value $BV_m = C_0 - D_m$."
              ],
              "variations": [
                "**Depreciation charge during Year $m$ alone:** $d_m = D_m - D_{m-1} = d_1(1 + i)^{m-1}$, which grows larger every single year as the fund earns interest.",
                "**Comparing Book Values across methods:** Sinking Fund depreciation ALWAYS leaves a **higher** early Book Value than Straight-Line, Sum-of-the-Years'-Digits, or Double-Declining Balance.",
                "**Direct one-step shortcut for $BV_m$:** Substitute $d_1$ into $D_m$ to get $BV_m = C_0 - (C_0 - C_n)\\frac{(1+i)^m - 1}{(1+i)^n - 1}$."
              ],
              "example": "For the same ₱260,000 asset ($C_n = \\text{₱20,000}$, $n = 5$ years) using a Sinking Fund at $i = 8\\%$, the annual deposit is $d_1 = 240{,}000(0.17045645) =$ **₱40,909.55**. After $m = 3$ years, the fund grows with $(F/A, 8\\%, 3) = (1.08^3 - 1)/0.08 = 3.2464$ to $D_3 = 40{,}909.55(3.2464) =$ **₱132,808.76**, leaving $BV_3 = 260{,}000 - 132{,}808.76 =$ **₱127,191.24**.",
              "trap": "Do not confuse the constant yearly deposit $d_1$ with Year $m$'s depreciation charge $d_m$. Because the sinking fund earns interest each year, the true depreciation charge in Year $m$ is $d_m = d_1(1 + i)^{m-1}$, which is larger than $d_1$!",
              "problem": "Using **Sinking Fund** depreciation at **$8\\%$** on the same ₱260,000 asset (₱20,000 salvage, 5 yrs), find the annual fund deposit and $BV_3$.",
              "answer": "Deposit **$d_1 = \\text{₱}40{,}909.55$**; **$BV_3 = \\text{₱}127{,}191.24$**.",
              "walkthrough": "We are given a First Cost of $C_0 = \\text{₱260,000}$, a Salvage Value of $C_n = \\text{₱20,000}$ (so the depreciable base is $C_0 - C_n = \\text{₱240,000}$), a useful life of $n = 5$ years, a sinking-fund interest rate of $i = 8\\% = 0.08$, and $m = 3$ years. Step 1: Find the equal yearly deposit $d_1 = (C_0 - C_n)(A/F, 8\\%, 5)$. Since $(1.08)^5 - 1 \\approx 0.469328$, the Sinking Fund factor is $0.08 / 0.469328 \\approx 0.17045645$, giving $d_1 = 240{,}000 \\times 0.17045645 =$ **₱40,909.55**. Step 2: Find the total accumulated depreciation in the fund at Year 3 using $D_3 = d_1(F/A, 8\\%, 3)$. Because $(1.08)^3 - 1 = 0.259712$, the factor $(F/A, 8\\%, 3) = 0.259712 / 0.08 = 3.246400$, yielding $D_3 = 40{,}909.5491 \\times 3.246400 = \\text{₱132,808.76}$. Step 3: Subtract accumulated depreciation from First Cost: $BV_3 = 260{,}000 - 132{,}808.76 =$ **₱127,191.24**."
            },
            {
              "label": "3. Sum-of-the-Years'-Digits (SYD) — Corrected Denominator!",
              "eq": "\\begin{aligned}\n\\text{SYD} &= \\frac{n(n+1)}{2} \\\\\nd_m &= (C_0 - C_n)\\frac{n - m + 1}{\\text{SYD}}\n\\end{aligned}",
              "vars": [
                [
                  "$\\text{SYD}$",
                  "sum of the year digits $1 + 2 + \\dots + n$ (ALWAYS $n(n+1)/2$, never $n(n-1)/2$!)"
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
                  "First Cost and Salvage Value (₱)"
                ],
                [
                  "$m$",
                  "specific year being evaluated ($1, 2, \\dots, n$)"
                ]
              ],
              "steps": [
                "Compute the Sum-of-the-Years'-Digits denominator using the corrected formula $\\text{SYD} = n(n + 1)/2$.",
                "Find the remaining-life numerator for Year $m$: $(n - m + 1)$, which starts at $n$ in Year 1, drops to $n - 1$ in Year 2, and finishes at $1$ in Year $n$.",
                "Multiply the depreciable base $(C_0 - C_n)$ by the fraction $(n - m + 1) / \\text{SYD}$ to get Year $m$'s charge $d_m$."
              ],
              "variations": [
                "**Accumulated depreciation through Year $m$ ($D_m$):** Add the first $m$ reversed year digits in the numerator. For example, for $n = 5$ and $m = 2$, the fraction is $(5 + 4)/15 = 9/15$.",
                "**Book Value at Year $m$ ($BV_m$):** Subtract $D_m$ from $C_0$, or sum the remaining $(n - m)$ year digits over $\\text{SYD}$, multiply by $(C_0 - C_n)$, and add $C_n$.",
                "**Quick sanity check:** All $n$ yearly fractions must add up to exactly $1$."
              ],
              "example": "For the ₱260,000 asset ($C_n = \\text{₱20,000}$, $n = 5$ years), the corrected denominator is $\\text{SYD} = 5(6)/2 = 15$. For Year 2 ($m = 2$), the remaining-life numerator is $5 - 2 + 1 = 4$, so $d_2 = (260{,}000 - 20{,}000)(4/15) = 240{,}000(4/15) =$ **₱64,000.00**.",
              "trap": "Fix Excel Notes Page 02 permanently in your memory: ALWAYS use $\\text{SYD} = n(n+1)/2$, NEVER $n(n-1)/2$!",
              "problem": "Under **SYD** depreciation on the same ₱260,000 asset (₱20,000 salvage, 5 yrs), compute the Year 2 depreciation charge.",
              "answer": "**₱64,000.00**.",
              "walkthrough": "We are given a First Cost of $C_0 = \\text{₱260,000}$, a Salvage Value of $C_n = \\text{₱20,000}$ (depreciable base $C_0 - C_n = \\text{₱240,000}$), a useful life of $n = 5$ years, and target year $m = 2$. Under Sum-of-the-Years'-Digits (SYD) depreciation, early years receive larger fractions of the depreciable base. First, calculate the sum of the digits using the correct formula $\\text{SYD} = n(n + 1)/2 = 5(6)/2 = 15$ (confirming $1 + 2 + 3 + 4 + 5 = 15$). Second, find Year 2's reverse-digit numerator: $n - m + 1 = 5 - 2 + 1 = 4$, giving the fraction $4/15$. Finally, multiply by the depreciable base: $d_2 = 240{,}000 \\times (4/15) = 16{,}000 \\times 4 =$ **₱64,000.00**."
            },
            {
              "label": "4. Double-Declining Balance (DDB) Depreciation",
              "eq": "\\begin{aligned}\nk &= \\frac{2}{n}, \\quad d_m = k\\,BV_{m-1} \\\\\nBV_m &= C_0(1 - k)^m \\;\\; (\\text{floor at } C_n)\n\\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "fixed declining-balance rate per year (for Double-Declining Balance, always $2/n$)"
                ],
                [
                  "$n$",
                  "useful life of the equipment (years)"
                ],
                [
                  "$d_m$",
                  "depreciation charge during Year $m$ (₱)"
                ],
                [
                  "$BV_{m-1}, BV_m$",
                  "Book Value at the end of Year $m - 1$ and Year $m$ (₱)"
                ],
                [
                  "$C_0, C_n$",
                  "First Cost and Salvage Value floor (₱)"
                ],
                [
                  "$m$",
                  "specific year being evaluated"
                ]
              ],
              "steps": [
                "Calculate the fixed Double-Declining Balance (DDB) annual rate $k = 2 / n$ (twice the Straight-Line rate).",
                "Multiply First Cost $C_0$ directly by $(1 - k)^m$ to find $BV_m$, or step year by year using $d_m = k \\cdot BV_{m-1}$. Do NOT subtract salvage value $C_n$ from $C_0$ inside the formula.",
                "Check the salvage floor: if $BV_m$ ever falls below $C_n$, stop depreciation at $BV_m = C_n$ and cap that year's charge at $BV_{m-1} - C_n$."
              ],
              "variations": [
                "**Exact Declining Balance (Matheson formula):** When a problem requires Book Value to land exactly on $C_n$ at Year $n$, use the constant rate $k = 1 - (C_n / C_0)^{1/n}$ (note that this only works when $C_n > 0$).",
                "**Direct Year-$m$ depreciation shortcut:** As long as Book Value stays above the salvage floor, $d_m = k C_0 (1 - k)^{m-1}$.",
                "**150% Declining Balance:** Uses the exact same equations, except you set $k = 1.5 / n$."
              ],
              "example": "A ₱100,000 analyzer has a 5-year life ($k = 2/5 = 0.40$) and a ₱10,000 salvage floor. At the end of Year 2, $BV_2 = 100{,}000(0.60)^2 = \\text{₱36,000}$. Therefore Year 3 depreciation is $d_3 = 0.40(36{,}000) =$ **₱14,400.00**, leaving $BV_3 = 36{,}000 - 14{,}400 = 100{,}000(0.60)^3 =$ **₱21,600.00** (safely above the ₱10,000 floor).",
              "trap": "In Double-Declining Balance, NEVER subtract salvage value $C_n$ from $C_0$ at the start! Salvage value only acts as a bottom floor so Book Value never drops below scrap value.",
              "problem": "A **₱100,000** analyzer ($n = 5\\text{ yrs}$, salvage floor **₱10,000**) uses **DDB** ($k = 2/n = 0.40$). Compute Year 3 depreciation $d_3$ and $BV_3$.",
              "answer": "**$d_3 = \\text{₱}14{,}400$**; **$BV_3 = \\text{₱}21{,}600$**.",
              "walkthrough": "We are given a First Cost of $C_0 = \\text{₱100,000}$, a useful life of $n = 5$ years, a salvage floor of $C_n = \\text{₱10,000}$, and the Double-Declining Balance (DDB) method. First, compute the fixed annual DDB rate: $k = 2 / n = 2 / 5 = 0.40$, which means the asset retains $(1 - k) = 0.60$ of its prior Book Value each year. Remember that DDB applies $k$ to the full unadjusted First Cost rather than $(C_0 - C_n)$. Second, find the Book Value at the end of Year 2 so we can compute Year 3's charge: $BV_2 = 100{,}000(0.60)^2 = 100{,}000(0.36) = \\text{₱36,000}$. Third, multiply $BV_2$ by $k = 0.40$ to get Year 3 depreciation: $d_3 = 0.40 \\times 36{,}000 =$ **₱14,400**. Subtracting gives the Year 3 Book Value: $BV_3 = 36{,}000 - 14{,}400 = 100{,}000(0.60)^3 =$ **₱21,600**. Finally, check the salvage floor: ₱21,600 is still above ₱10,000, so no capping is needed."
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
                  "First Cost and Salvage Value (₱)"
                ],
                [
                  "$U_m$",
                  "actual output units produced or machine hours operated during Year $m$"
                ],
                [
                  "$U_{\\text{total}}$",
                  "total estimated lifetime output units or operating hours"
                ]
              ],
              "steps": [
                "Compute the depreciation rate per unit (or per operating hour) by dividing depreciable cost $(C_0 - C_n)$ by lifetime capacity $U_{\\text{total}}$.",
                "Multiply that per-unit rate by the actual Year-$m$ usage $U_m$ to get Year $m$'s depreciation charge $d_m$.",
                "To find Book Value after $m$ years, subtract all accumulated usage charges from First Cost $C_0$."
              ],
              "variations": [
                "**Working-Hours method:** Uses the exact same formula—simply substitute machine hours in place of output units.",
                "**Idle machine year:** If a machine sits completely unused during Year $m$ ($U_m = 0$), its depreciation charge for that year is ₱0.",
                "**Multi-year Book Value:** Add all units or hours logged from Year 1 through Year $m$, multiply by the per-unit depreciation rate, and subtract from $C_0$."
              ],
              "example": "A ₱500,000 lathe with ₱50,000 salvage value is rated for $U_{\\text{total}} = 15{,}000$ operating hours and runs $U_1 = 2{,}400$ hours in Year 1. The hourly depreciation rate is $(500{,}000 - 50{,}000) / 15{,}000 = 450{,}000 / 15{,}000 = \\text{₱30}$ per hour. Multiplying by 2,400 hours gives $d_1 = 30 \\times 2{,}400 =$ **₱72,000.00**.",
              "problem": "A **₱500,000** lathe (₱50,000 salvage) rated for **$15{,}000\\text{ hours}$** runs **$2{,}400\\text{ hours}$** in Year 1. Find Year 1 depreciation.",
              "answer": "**₱72,000.00**.",
              "walkthrough": "We are given a lathe with First Cost $C_0 = \\text{₱500,000}$, Salvage Value $C_n = \\text{₱50,000}$, total rated operating life $U_{\\text{total}} = 15{,}000$ hours, and Year-1 operation $U_1 = 2{,}400$ hours. Because wear depends on hours run rather than calendar age, we use the Working-Hours (Service-Output) formula $d_1 = (C_0 - C_n)(U_1 / U_{\\text{total}})$. First, compute the total depreciable amount: $C_0 - C_n = 500{,}000 - 50{,}000 = \\text{₱450,000}$. Second, divide by the total rated hours to find the depreciation cost per operating hour: $450{,}000 / 15{,}000 = \\text{₱30.00}$ per hour. Finally, multiply that hourly rate by the 2,400 hours worked in Year 1: $d_1 = 30.00 \\times 2{,}400 =$ **₱72,000.00**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Depletion: Cost (Unit) Depletion vs. Percentage Depletion",
          "body": "Unlike a motor or truck, you cannot repair or replace a mine, quarry, or oil well once its underground reserves are emptied. Tax law lets resource owners recover their investment through **depletion** using two distinct methods:",
          "formulas": [
            {
              "label": "Cost (Unit) Depletion — Based on Physical Volume Extracted",
              "eq": "d_t = \\frac{C_{\\text{res}}}{U_{\\text{total}}} \\times U_t",
              "vars": [
                [
                  "$d_t$",
                  "Cost Depletion deduction in Year $t$ (₱)"
                ],
                [
                  "$C_{\\text{res}}$",
                  "initial acquisition and development cost of the natural resource property (₱)"
                ],
                [
                  "$U_{\\text{total}}$",
                  "total estimated recoverable units (tons, barrels, or board-feet)"
                ],
                [
                  "$U_t$",
                  "number of units physically extracted and sold during Year $t$"
                ]
              ],
              "steps": [
                "Divide the resource's net cost $C_{\\text{res}}$ by the total estimated recoverable units $U_{\\text{total}}$ to get the unit depletion rate (pesos per ton or per barrel).",
                "Multiply that unit depletion rate by the actual volume $U_t$ extracted during Year $t$.",
                "Stop claiming Cost Depletion once your cumulative deductions equal the original property cost $C_{\\text{res}}$."
              ],
              "variations": [
                "**Revised reserve estimate mid-life:** If a new geological survey changes the remaining reserve count, divide the remaining unrecovered cost by the newly estimated remaining units.",
                "**Residual land value:** If the depleted land can still be sold afterward for value $L$, replace $C_{\\text{res}}$ with $(C_{\\text{res}} - L)$.",
                "**Mathematical parallel:** Cost Depletion works identically to Service-Output depreciation—just applied to extracted natural resources."
              ],
              "example": "A gravel quarry purchased for $C_{\\text{res}} = \\text{₱12,000,000}$ contains $U_{\\text{total}} = 400{,}000$ tons of gravel. The unit depletion rate is $12{,}000{,}000 / 400{,}000 = \\text{₱30}$ per ton. Extracting $U_1 = 35{,}000$ tons in Year 1 yields $d_1 = 30 \\times 35{,}000 =$ **₱1,050,000.00**.",
              "problem": "A **₱12,000,000** gravel quarry holds **$400{,}000\\text{ tons}$**. If **$35{,}000\\text{ tons}$** are mined in Year 1, find the cost depletion charge.",
              "answer": "**₱1,050,000.00**.",
              "walkthrough": "We are given a quarry acquisition cost of $C_{\\text{res}} = \\text{₱12,000,000}$, total estimated reserves of $U_{\\text{total}} = 400{,}000$ tons, and Year-1 extraction of $U_1 = 35{,}000$ tons. Because Cost Depletion writes off the resource proportionally to physical volume removed, we apply $d_1 = (C_{\\text{res}} / U_{\\text{total}}) \\times U_1$. First, calculate the depletion rate per ton of gravel: $12{,}000{,}000 / 400{,}000 = \\text{₱30.00}$ per ton. Next, multiply this per-ton rate by the $35{,}000$ tons mined in Year 1: $d_1 = 30.00 \\times 35{,}000 =$ **₱1,050,000.00**."
            },
            {
              "label": "Percentage Depletion — Legal % With a 50% Ceiling",
              "eq": "\\begin{aligned}\nd_{\\text{allow}} = \\min\\big(&p_{\\text{law}} \\times \\text{Gross Income}, \\\\\n&0.50 \\times \\text{Taxable Income}\\big)\n\\end{aligned}",
              "vars": [
                [
                  "$d_{\\text{allow}}$",
                  "maximum allowable Percentage Depletion deduction for the year (₱)"
                ],
                [
                  "$p_{\\text{law}}$",
                  "statutory depletion percentage assigned by tax law to that mineral (for example, $22\\%$ for oil and gas, $15\\%$ for copper or gold, $10\\%$ for coal)"
                ],
                [
                  "Gross Income",
                  "total sales revenue from the mine or well before subtracting expenses (₱)"
                ],
                [
                  "Taxable Income",
                  "Gross Income minus operating expenses, computed BEFORE subtracting depletion (₱)"
                ]
              ],
              "steps": [
                "Compute the raw statutory percentage allowance: multiply $p_{\\text{law}}$ by Gross Income.",
                "Compute Taxable Income before depletion ($\\text{Gross Income} - \\text{Operating Expenses}$) and multiply it by $0.50$ ($50\\%$) to find the legal ceiling.",
                "Compare both figures and select the **smaller** number—Percentage Depletion can never exceed $50\\%$ of net taxable income."
              ],
              "variations": [
                "**Choosing between Cost Depletion and Percentage Depletion:** Each year, a mining company calculates BOTH Cost Depletion and allowable Percentage Depletion and deducts whichever legal amount is **larger**.",
                "**No lifetime cap at original cost:** Unlike Depreciation or Cost Depletion, cumulative Percentage Depletion over a mine's life can legally exceed the property's original purchase price.",
                "**Zero-profit year:** If operating expenses equal or exceed Gross Income (so Taxable Income $\\le 0$), the $50\\%$ ceiling forces Percentage Depletion to ₱0."
              ],
              "example": "A copper mine ($p_{\\text{law}} = 15\\%$) earns ₱20,000,000 in gross revenue with ₱15,200,000 in operating expenses, leaving ₱4,800,000 in taxable income before depletion. The raw percentage allowance is $0.15(20{,}000{,}000) = \\text{₱3,000,000}$, **but** the $50\\%$ taxable-income ceiling is $0.50(4{,}800{,}000) = \\text{₱2,400,000}$. Because the smaller number governs, $d_{\\text{allow}} =$ **₱2,400,000**.",
              "trap": "ALWAYS test the $50\\%$ taxable-income cap! Board problems intentionally make the raw $p_{\\text{law}} \\times \\text{Gross Income}$ look easy while the $50\\%$ ceiling quietly cuts it down.",
              "problem": "A copper mine ($15\\%$ statutory rate) earns **₱20M** gross revenue and **₱4.8M** net taxable income. Compute the allowable **Percentage Depletion** deduction.",
              "answer": "**₱2,400,000** (capped by the $50\\%$ taxable-income ceiling).",
              "walkthrough": "We are given a statutory mineral depletion rate of $p_{\\text{law}} = 15\\% = 0.15$, Gross Income of ₱20,000,000, and net Taxable Income before depletion of ₱4,800,000. Under Percentage Depletion, the deduction is the **smaller** of two values: the raw percentage of gross income, or $50\\%$ of net taxable income. Step 1: Compute the raw statutory allowance: $0.15 \\times \\text{₱20,000,000} = \\text{₱3,000,000}$. Step 2: Compute the $50\\%$ taxable-income ceiling: $0.50 \\times \\text{₱4,800,000} = \\text{₱2,400,000}$. Step 3: Compare ₱3,000,000 against ₱2,400,000 and pick the smaller figure. The ceiling binds, so the maximum allowable Percentage Depletion deduction is **₱2,400,000**."
            }
          ]
        }
      ]
    },
    {
      "id": "econ2-decisions",
      "heading": "4. Comparing Projects, Capitalized Cost & Replacement (ESAS 07)",
      "lead": "How engineers compare competing designs—such as a lower-priced short-lived generator versus a pricier long-lived one—on a fair apples-to-apples financial basis.",
      "blocks": [
        {
          "type": "concept",
          "title": "Capitalized Cost ($CC$) & Annual Capital Recovery ($CR$)",
          "body": "**Capitalized Cost** ($CC$) is the single lump sum you would need in the bank **today** to build a long-lived public structure (like a dam, bridge, or canal) and pay its upkeep and periodic replacements **forever**. **Capital Recovery** ($CR$) is the equivalent **yearly ownership cost** of a finite-life machine over its $n$-year service life.",
          "formulas": [
            {
              "label": "Capitalized Cost (Perpetual Service)",
              "eq": "CC = FC + \\frac{OM}{i} + \\frac{RC - SV}{(1 + i)^k - 1}",
              "vars": [
                [
                  "$CC$",
                  "Capitalized Cost: total present worth today required to fund service forever (₱)"
                ],
                [
                  "$FC$",
                  "First Cost: upfront purchase and construction cost at $t = 0$ (₱)"
                ],
                [
                  "$OM$",
                  "annual Operation and Maintenance expense paid every year forever (₱ per year)"
                ],
                [
                  "$RC$",
                  "Replacement Cost paid every $k$ years to rebuild or replace the asset (₱)"
                ],
                [
                  "$SV$",
                  "Salvage Value recovered at the end of each $k$-year replacement cycle (₱)"
                ],
                [
                  "$k$",
                  "replacement interval in years (how often the asset must be renewed)"
                ],
                [
                  "$i$",
                  "effective annual interest rate (decimal)"
                ]
              ],
              "steps": [
                "Begin with the upfront First Cost $FC$, which already sits at today ($t = 0$).",
                "Convert the perpetual annual Operation and Maintenance bill into a present lump sum using the perpetuity formula $OM / i$.",
                "Add the present worth of perpetual $k$-year replacements using $(RC - SV) / [(1 + i)^k - 1]$ (omit this third term if the structure never needs replacement)."
              ],
              "variations": [
                "**Replacing with an identical asset and zero salvage:** Simply set $RC = FC$ and $SV = 0$, so the third term becomes $FC / [(1 + i)^k - 1]$.",
                "**Choosing between perpetual designs:** Compute the Capitalized Cost $CC$ of each option and pick the design with the **lowest** $CC$.",
                "**Converting Capitalized Cost into perpetual annual cost:** Multiply $CC$ by $i$ to get $\\text{EUAC}_{\\infty} = CC \\cdot i$."
              ],
              "example": "A hydro gate has $FC = \\text{₱5,000,000}$, annual upkeep $OM = \\text{₱150,000}$ per year, and a net replacement cost of $RC - SV = \\text{₱2,000,000}$ every $k = 10$ years at $i = 10\\%$. Computing each piece: $FC = \\text{₱5,000,000}$, $OM/i = 150{,}000/0.10 = \\text{₱1,500,000}$, and replacement term $= 2{,}000{,}000 / (1.10^{10} - 1) = 2{,}000{,}000 / 1.593742 = \\text{₱1,254,907.90}$. Summing all three gives $CC =$ **₱7,754,907.90**.",
              "trap": "Dropping the `- 1` inside $(1 + i)^k - 1$ counts ONLY the very first replacement at Year $k$ instead of funding replacements every $k$ years forever!",
              "problem": "A hydro gate costs **₱5M** initially, **₱150k/yr** O&M, and **₱2M** net replacement every **$10\\text{ years}$** forever at **$10\\%$**. Compute its Capitalized Cost.",
              "answer": "**₱7,754,907.90**.",
              "walkthrough": "We are given an initial First Cost of $FC = \\text{₱5,000,000}$, annual Operation and Maintenance (O&M) expense of $OM = \\text{₱150,000}$ per year, a net replacement cost of $RC - SV = \\text{₱2,000,000}$ every $k = 10$ years forever, and an annual interest rate of $i = 10\\% = 0.10$. Apply the Capitalized Cost formula $CC = FC + OM/i + (RC - SV)/[(1 + i)^k - 1]$ term by term. First, the upfront cost is already at today: $FC = \\text{₱5,000,000.00}$. Second, capitalize the perpetual annual upkeep: $OM / i = 150{,}000 / 0.10 = \\text{₱1,500,000.00}$. Third, capitalize the repeating 10-year replacements: compute $(1.10)^{10} \\approx 2.593742$, subtract $1$ to get $1.593742$, and divide: $2{,}000{,}000 / 1.59374246 \\approx \\text{₱1,254,907.90}$. Finally, sum all three components: $CC = 5{,}000{,}000 + 1{,}500{,}000 + 1{,}254{,}907.90 =$ **₱7,754,907.90**."
            },
            {
              "label": "Capital Recovery (Annual Ownership Cost)",
              "eq": "CR = (FC - SV)(A/P, i, n) + SV(i)",
              "vars": [
                [
                  "$CR$",
                  "Capital Recovery: the equivalent annual cost of owning the machine (₱ per year)"
                ],
                [
                  "$FC$",
                  "First Cost: upfront purchase and installation cost (₱)"
                ],
                [
                  "$SV$",
                  "Salvage Value recovered at the end of Year $n$ (₱)"
                ],
                [
                  "$(A/P, i, n)$",
                  "Capital Recovery factor $\\dfrac{i(1 + i)^n}{(1 + i)^n - 1}$"
                ],
                [
                  "$i, n$",
                  "effective annual interest rate (decimal) and asset useful life (years)"
                ]
              ],
              "steps": [
                "Compute the Capital Recovery factor $(A/P, i, n) = \\frac{i(1 + i)^n}{(1 + i)^n - 1}$.",
                "Subtract Salvage Value from First Cost to get the lost capital $(FC - SV)$, and multiply by $(A/P, i, n)$.",
                "Add the yearly interest forgone on the money tied up in Salvage Value, $SV \\cdot i$, to get total annual Capital Recovery $CR$."
              ],
              "variations": [
                "**Equivalent algebraic form:** $CR = FC(A/P, i, n) - SV(A/F, i, n)$ gives the exact same peso amount to the last centavo.",
                "**Total Equivalent Uniform Annual Cost (EUAC):** Add annual operating and maintenance expenses on top of ownership cost: $\\text{EUAC} = CR + OM$.",
                "**Comparing machines with unequal lives:** Because EUAC expresses cost per year, you can compare a 4-year machine and a 6-year machine over a single cycle—no Least Common Multiple (LCM) required!"
              ],
              "example": "A ₱300,000 transformer lasts $n = 10$ years with Salvage Value $SV = \\text{₱30,000}$ at $i = 10\\%$, where $(A/P, 10\\%, 10) = 0.16274539$. The amortized depreciable loss is $(300{,}000 - 30{,}000)(0.16274539) = 270{,}000(0.16274539) = \\text{₱43,941.26}$, plus yearly interest on the salvage value $30{,}000(0.10) = \\text{₱3,000.00}$, giving $CR =$ **₱46,941.26 per year**.",
              "trap": "Never drop the $+ SV(i)$ term! Even though you collect $SV$ back at Year $n$, that cash stays locked inside the equipment every year and gives up $i\\%$ of annual interest.",
              "problem": "A **₱300,000** transformer lasts **$10\\text{ yrs}$** with **₱30,000** salvage at **$10\\%$** ($(A/P,10\\%,10)=0.162745$). Compute annual Capital Recovery.",
              "answer": "**₱46,941.26/yr**.",
              "walkthrough": "We are given a First Cost of $FC = \\text{₱300,000}$, a Salvage Value of $SV = \\text{₱30,000}$, a useful life of $n = 10$ years, and an annual interest rate of $i = 10\\% = 0.10$. We apply the Capital Recovery formula $CR = (FC - SV)(A/P, i, n) + SV(i)$, which adds the annualized loss in equipment value to the annual interest tied up in the salvage value. First, find the net capital lost over 10 years: $FC - SV = 300{,}000 - 30{,}000 = \\text{₱270,000}$. Second, compute the exact Capital Recovery factor $(A/P, 10\\%, 10) = 0.10(1.10)^{10} / (1.10^{10} - 1) \\approx 0.16274539$ and multiply: $270{,}000 \\times 0.16274539 \\approx \\text{₱43,941.26}$ per year (note that rounding the factor early to $0.162745$ would shift this slightly to ₱43,941.15). Third, compute the annual interest on the salvage value: $SV \\cdot i = 30{,}000 \\times 0.10 = \\text{₱3,000.00}$ per year. Adding both parts gives $CR = 43{,}941.26 + 3{,}000.00 =$ **₱46,941.26 per year**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Decision Pair: Incremental Benefit-Cost (B/C) & Rate of Return vs. Standalone Ratios",
          "body": "For a single independent project, you accept whenever its standalone Benefit-Cost (B/C) ratio is at least $1.0$. However, when choosing **one** design from **mutually exclusive alternatives** that cost different amounts, picking the option with the highest standalone B/C ratio—or highest standalone Internal Rate of Return (IRR)—is a classic trap! You must check whether the **extra (incremental) money** spent on the bigger design earns enough extra benefit to pay for itself.",
          "formulas": [
            {
              "label": "Incremental Benefit–Cost Ratio ($\\Delta B / \\Delta C$)",
              "eq": "\\left(\\frac{\\Delta B}{\\Delta C}\\right) = \\frac{B_{\\text{higher}} - B_{\\text{lower}}}{C_{\\text{higher}} - C_{\\text{lower}}} \\ge 1.0",
              "vars": [
                [
                  "$B_{\\text{higher}}, C_{\\text{higher}}$",
                  "equivalent present or annual worth of benefits and costs for the more expensive alternative (₱)"
                ],
                [
                  "$B_{\\text{lower}}, C_{\\text{lower}}$",
                  "equivalent benefits and costs for the cheaper baseline alternative (₱)"
                ]
              ],
              "steps": [
                "Sort all mutually exclusive options from lowest cost to highest cost, and confirm that the cheapest option beats doing nothing (standalone $B/C \\ge 1.0$).",
                "Compute the extra benefit $\\Delta B = B_{\\text{higher}} - B_{\\text{lower}}$ and extra cost $\\Delta C = C_{\\text{higher}} - C_{\\text{lower}}$ required to upgrade to the next more expensive alternative.",
                "Divide $\\Delta B$ by $\\Delta C$. If $\\Delta B / \\Delta C \\ge 1.0$, the upgrade pays for itself—keep the **higher-cost** option and test the next option against it!"
              ],
              "variations": [
                "**Same rule for Rate of Return (IRR):** Never pick the highest standalone Internal Rate of Return (IRR) when comparing projects of unequal budget—compute the incremental IRR on the difference in cash flows and accept the pricier option whenever $\\Delta\\text{IRR} \\ge \\text{MARR}$ (Minimum Attractive Rate of Return).",
                "**Fast cross-check with Net Present Worth:** Both incremental $\\Delta B / \\Delta C \\ge 1.0$ and incremental $\\Delta\\text{IRR} \\ge \\text{MARR}$ are mathematically guaranteed to pick the exact same winner as maximizing Net Present Worth ($\\text{PW} = B - C$)."
              ],
              "example": "Plan X costs ₱12M with standalone $B/C = 1.50$, so its benefits are $B_X = 1.50(12\\text{M}) = \\text{₱18M}$. Plan Y costs ₱20M with standalone $B/C = 1.40$, so $B_Y = 1.40(20\\text{M}) = \\text{₱28M}$. Checking the upgrade from X to Y gives $\\Delta B / \\Delta C = (28 - 18)/(20 - 12) = 10 / 8 =$ **`1.25`** ($\\ge 1.0$). Choose **Plan Y**, which delivers ₱8M of net benefit instead of Plan X's ₱6M!",
              "trap": "Never select Plan X just because its standalone $B/C = 1.50$ looks bigger than Plan Y's $1.40$—incremental testing proves that the extra ₱8M spent on Plan Y brings back ₱10M in added public benefits!",
              "problem": "**Decision Pair (Standalone vs. Incremental B/C):** Two mutually exclusive flood-control designs have: **Plan X** ($C = \\text{₱}12\\text{M}$, standalone $B/C = 1.50$) and **Plan Y** ($C = \\text{₱}20\\text{M}$, standalone $B/C = 1.40$). Which plan should be selected?",
              "answer": "**Plan Y** (incremental $\\Delta B / \\Delta C = 1.25 \\ge 1.0$, adding ₱2M more net benefit).",
              "walkthrough": "We are comparing two mutually exclusive plans of different sizes: Plan X ($C_X = \\text{₱12M}$, $B/C = 1.50$) and Plan Y ($C_Y = \\text{₱20M}$, $B/C = 1.40$). Because we can build only one plan and both beat doing nothing ($B/C \\ge 1.0$), we must run an **incremental Benefit-Cost (B/C) analysis** from the cheaper option (Plan X) to the pricier option (Plan Y). Step 1: Recover each plan's total benefit from $B = (B/C) \\times C$: $B_X = 1.50 \\times 12\\text{M} = \\text{₱18M}$ and $B_Y = 1.40 \\times 20\\text{M} = \\text{₱28M}$. Step 2: Compute the incremental benefit and incremental cost of upgrading to Plan Y: $\\Delta B = 28\\text{M} - 18\\text{M} = \\text{₱10M}$ and $\\Delta C = 20\\text{M} - 12\\text{M} = \\text{₱8M}$. Step 3: Divide to find the incremental ratio: $\\Delta B / \\Delta C = 10\\text{M} / 8\\text{M} = 1.25$. Because $1.25 \\ge 1.0$, the extra ₱8M investment returns ₱10M in added benefits (increasing net benefit from ₱6M to ₱8M), so select **Plan Y**."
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
              "**Present Worth (PW)**",
              "Discounts all future costs and earnings back to **today ($t = 0$)** so every peso is measured in the same year.",
              "Accept an independent project if $\\text{PW} \\ge 0$. **Unequal-lives trap:** You must compare competing machines over the **Least Common Multiple (LCM)** of their lives (for example, a 3-year machine and a 5-year machine must be compared over 15 years)."
            ],
            [
              "**Annual Worth (AW) / Equivalent Uniform Annual Cost (EUAC)**",
              "Converts every lump sum and uneven cost into one clean **pesos-per-year** figure.",
              "Pick the highest Annual Worth (or the lowest Equivalent Uniform Annual Cost). **Huge advantage:** It compares unequal machine lives directly over **one single life cycle**, with no LCM required."
            ],
            [
              "**Minimum Attractive Rate of Return (MARR) & Internal Rate of Return (IRR)**",
              "**MARR** is your company's minimum acceptable return percentage. **IRR** is the actual return percentage a project earns (the rate where $\\text{PW} = 0$).",
              "Reject any project whose $\\text{IRR} < \\text{MARR}$. For mutually exclusive projects of different sizes, always test the **incremental IRR** on the extra capital rather than picking the highest standalone IRR."
            ],
            [
              "**Benefit-Cost (B/C) Ratio**",
              "$\\dfrac{\\text{Equivalent Benefits}}{\\text{Equivalent Costs}}$, used heavily to evaluate public infrastructure and government projects.",
              "Accept an independent project if $B/C \\ge 1.0$. For mutually exclusive options, never pick the highest standalone ratio—require **incremental $\\Delta B / \\Delta C \\ge 1.0$** on the added spending."
            ],
            [
              "**Payback Period**",
              "$\\dfrac{\\text{Initial Investment}}{\\text{Annual Net Cash Flow}}$ — the number of years needed to recover your upfront cash.",
              "Use only as a quick rough screen: simple payback ignores interest (the time value of money) and ignores all profits earned after the payback date."
            ]
          ],
          "problem": "When comparing two machines with **unequal useful lives** (say 4 years vs. 6 years), what must you do before using Present Worth (**PW**), versus why is Annual Worth (**AW**) immediately valid?",
          "answer": "**PW** requires an equal study period using the **LCM** of lives (12 years = 3 cycles vs. 2 cycles); **AW** compares 1 cycle of each directly because repeating a machine repeats the exact same annual cost.",
          "walkthrough": "Present Worth (PW) adds up total discounted cash flows across an entire study horizon. Comparing a 4-year Present Worth directly against a 6-year Present Worth is unfair because one machine provides two extra years of service. To make Present Worth fair under repeatability, you extend both alternatives to the **Least Common Multiple (LCM)** of their lives—here $\\text{LCM}(4, 6) = 12$ years (3 cycles of the 4-year machine versus 2 cycles of the 6-year machine). By contrast, **Annual Worth (AW)** spreads each machine's cost into an equivalent pesos-per-year rate. Repeating an identical replacement cycle simply repeats that exact same yearly rate forever, so comparing one cycle of each machine's Annual Worth immediately gives the same decision as a 12-year Present Worth comparison."
        },
        {
          "type": "concept",
          "title": "Replacement Analysis: Defender vs. Challenger & Sunk Cost",
          "body": "When deciding whether to keep your existing machine (**Defender**) or replace it with a brand-new machine (**Challenger**), step back and use the **outsider's viewpoint**. Imagine you are an outside buyer deciding which machine to acquire today: keeping the old Defender costs you **the cash you could collect by selling or trading it in today** (its current Market Value)—NOT what you originally paid years ago and NOT its paper accounting Book Value.",
          "steps": [
            "Set the Defender's First Cost ($FC_{\\text{def}}$) equal to its **current Market Value or trade-in value today**, ignoring both its original purchase price and its accounting Book Value.",
            "Compute the Defender's Equivalent Uniform Annual Cost (EUAC) over its remaining useful life, and compute the Challenger's EUAC over its full useful life.",
            "Select whichever machine has the **lower EUAC**—keep the Defender if its EUAC is lower, or replace it with the Challenger if the Challenger's EUAC is lower."
          ],
          "variations": [
            "**Inflated trade-in allowance:** If a dealer offers a trade-in allowance higher than the Defender's fair market value just to sweeten the sale, keep the Defender at its true fair market value and subtract the extra trade-in bonus from the Challenger's purchase price.",
            "**Direct sunk-cost exam question:** Many exams ask you to calculate the sunk cost first—compute $\\text{Book Value} - \\text{Current Market Value}$—and then confirm that this sunk cost is excluded from the replacement study.",
            "**Immediate Defender overhaul:** If keeping the Defender requires an immediate repair or upgrade today, add that upfront repair cost onto the Defender's current Market Value."
          ],
          "example": "A generator bought 4 years ago for ₱400,000 has a current Book Value of ₱160,000, but its secondhand resale price today is only ₱110,000. Its **sunk cost** is $160{,}000 - 110{,}000 =$ **₱50,000** (past loss—completely ignored in the decision), and the Defender's true First Cost entering today's replacement study is **₱110,000**.",
          "trap": "**Sunk Cost Rule:** Original purchase price and the difference between accounting Book Value and today's resale value are past money already gone—NEVER add a sunk cost to either the Defender or the Challenger!",
          "problem": "**Decision Pair (Sunk Cost vs. Market Value):** A 3-year-old transformer bought for ₱800k has a book value of ₱500k and a trade-in market value today of ₱350k. Which number enters today's replacement study as the Defender's present capital value—and what is the ₱150k gap called?",
          "answer": "Use today's **market/trade-in value (₱350k)** as the Defender's opportunity cost; the ₱150k difference (book minus market) is a **sunk cost** and must be ignored.",
          "walkthrough": "We are given three figures for the existing transformer (the **Defender**): its original purchase price of ₱800,000, its accounting Book Value of ₱500,000, and its current Market Value today of ₱350,000. Under the outsider's viewpoint in replacement analysis, keeping the Defender means giving up the ₱350,000 in cash you could actually collect by selling or trading it in today. Therefore, **₱350,000** is the Defender's true opportunity cost and enters the replacement study as its present capital value. The ₱150,000 gap between Book Value and Market Value ($\\text{₱500,000} - \\text{₱350,000} = \\text{₱150,000}$) is a **sunk cost**—a past accounting loss that cannot be undone by any future choice, so it must be ignored completely."
        }
      ]
    },
    {
      "id": "breakeven-bonds-econ-terms",
      "heading": "5. Break-Even, Bonds, Financial Ratios & Everyday Economics Terms",
      "lead": "Practical business formulas, financial-health checks, and core economics definitions that appear in nearly every ESAS board exam.",
      "blocks": [
        {
          "type": "concept",
          "title": "Break-Even Analysis (How Many Units to Stop Losing Money)",
          "body": "Every business pays **Fixed Costs** ($FC$, such as rent, insurance, and base salaries that must be paid even if zero units are sold) plus a **Variable Cost** ($v$, such as raw materials and direct labor for each unit built). Every unit sold at price $p$ earns a **contribution margin** of $(p - v)$ toward paying off those fixed bills. The **break-even quantity ($Q_{\\text{BE}}$)** is the exact sales volume where total revenue equals total cost and profit reaches zero.",
          "formulas": [
            {
              "label": "Break-Even Quantity",
              "eq": "Q_{\\text{BE}} = \\frac{FC}{p - v}",
              "diagram": {
                "id": "econ-break-even",
                "caption": "Break-even chart: Total Cost starts at Fixed Cost (FC) and rises with variable cost per unit, while Total Revenue starts at zero and crosses Total Cost at the break-even volume Q_BE."
              },
              "vars": [
                [
                  "$Q_{\\text{BE}}$",
                  "break-even quantity: number of units sold to earn ₱0 profit (no loss)"
                ],
                [
                  "$FC$",
                  "total Fixed Cost per period (₱)"
                ],
                [
                  "$p$",
                  "selling price per unit (₱ per unit)"
                ],
                [
                  "$v$",
                  "variable production cost per unit (₱ per unit)"
                ]
              ],
              "steps": [
                "Add all fixed period expenses (rent, depreciation, base salaries) to find total Fixed Cost $FC$.",
                "Subtract variable cost per unit from selling price per unit to find the contribution margin per unit: $(p - v)$.",
                "Divide $FC$ by $(p - v)$, and if the quotient has any decimal fraction, **ALWAYS round UP** to the next whole unit."
              ],
              "variations": [
                "**Reaching a target profit $Z$:** Add your desired profit directly on top of fixed costs: $Q = (FC + Z) / (p - v)$.",
                "**Break-even revenue in pesos:** Multiply break-even units by the selling price: $R_{\\text{BE}} = p \\cdot Q_{\\text{BE}}$.",
                "**Crossover quantity between two machines:** Set their total cost lines equal ($FC_1 + v_1 Q = FC_2 + v_2 Q$) and solve for $Q = (FC_2 - FC_1) / (v_1 - v_2)$."
              ],
              "example": "Given Fixed Cost $FC = \\text{₱485,000}$, variable cost $v = \\text{₱3,200}$ per unit, and selling price $p = \\text{₱5,000}$ per unit, each unit contributes $5{,}000 - 3{,}200 = \\text{₱1,800}$. Dividing gives $Q_{\\text{BE}} = 485{,}000 / 1{,}800 = 269.44$ units, so the firm must round up and sell **270 whole units** to stop losing money.",
              "trap": "**ALWAYS round UP** to the next whole unit! Selling 269 units here produces $269(1{,}800) - 485{,}000 = -\\text{₱800}$, which is still a net loss.",
              "problem": "A product has fixed cost **₱485,000**, variable cost **₱3,200/unit**, and selling price **₱5,000/unit**. How many whole units must be sold to break even?",
              "answer": "**$270$ units** (always round UP).",
              "walkthrough": "We are given a Fixed Cost of $FC = \\text{₱485,000}$, a variable cost of $v = \\text{₱3,200}$ per unit, and a selling price of $p = \\text{₱5,000}$ per unit. To find how many units pay off fixed costs completely, we use $Q_{\\text{BE}} = FC / (p - v)$. First, compute the contribution margin earned on each unit sold: $p - v = 5{,}000 - 3{,}200 = \\text{₱1,800}$ per unit. Next, divide Fixed Cost by that contribution margin: $Q_{\\text{BE}} = 485{,}000 / 1{,}800 \\approx 269.44$ units. Because you cannot sell a fraction of a unit, check both neighboring whole numbers: selling $269$ units gives $269(1{,}800) - 485{,}000 = -\\text{₱800}$ (still a loss), while selling $270$ units gives $270(1{,}800) - 485{,}000 = +\\text{₱1,000}$. Always round up to **$270$ units**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Bonds (IOU Certificates)",
          "body": "A **bond** is a formal long-term IOU issued by a government or corporation to borrow money from investors. It promises two cash streams: equal periodic interest checks called **coupons** ($Fr$), plus one final lump-sum repayment called the **Redemption Value** ($C$) when the bond matures after $n$ periods. The fair purchase price today ($V_n$) is simply the sum of the present worths of both cash streams discounted at the buyer's desired **yield rate** ($i$).",
          "formulas": [
            {
              "label": "Bond Valuation (Fair Purchase Price)",
              "eq": "V_n = F r \\left[\\frac{1 - (1 + i)^{-n}}{i}\\right] + C(1 + i)^{-n}",
              "vars": [
                [
                  "$V_n$",
                  "fair purchase price an investor should pay for the bond today (₱)"
                ],
                [
                  "$F$",
                  "Face Value (Par Value) printed on the bond certificate, used to compute coupons (₱)"
                ],
                [
                  "$r$",
                  "coupon interest rate per coupon period (decimal)"
                ],
                [
                  "$C$",
                  "Redemption Value paid at maturity (usually equal to $F$, called redeemed at par, ₱)"
                ],
                [
                  "$i$",
                  "investor's required yield rate per coupon period (decimal)"
                ],
                [
                  "$n$",
                  "total number of coupon periods remaining until maturity"
                ]
              ],
              "steps": [
                "Match the coupon rate $r$, investor yield rate $i$, and period count $n$ to the coupon payment frequency (for semi-annual coupons, divide both annual rates by 2 and multiply years by 2).",
                "Calculate the fixed periodic coupon check $Fr$, then find its present worth using the Uniform Series Present Worth factor $(P/A, i, n)$.",
                "Discount the final redemption lump sum $C$ back to today using $C(1 + i)^{-n}$, and add both present worths together."
              ],
              "variations": [
                "**Semi-annual coupons (very frequent on exams):** Halve both the annual coupon rate and annual yield rate, and set $n = 2 \\times \\text{years}$.",
                "**Discount vs. Premium rule:** When the buyer demands a yield higher than the coupon rate ($i > r$), the bond sells at a **discount** ($V_n < F$). When $i < r$, it sells at a **premium** ($V_n > F$).",
                "**Bond redeemed above par (callable at 105%):** Set $C = 1.05 F$, while remembering that the coupon checks STILL multiply the Face Value $F$ by $r$."
              ],
              "example": "A ₱10,000 par bond ($F = C = \\text{₱10,000}$) pays $r = 6\\%$ annual coupons ($Fr = \\text{₱600}$ per year) for $n = 5$ years, and an investor requires an $i = 8\\%$ yield. The present worth of the coupons is $600(3.992710) = \\text{₱2,395.63}$, and the present worth of redemption is $10{,}000(1.08)^{-5} = \\text{₱6,805.83}$. Adding both gives $V_5 =$ **₱9,201.46** (a discount since $8\\% > 6\\%$).",
              "trap": "Never swap $r$ and $i$! The coupon rate $r$ ONLY determines the fixed coupon check $Fr$; the investor's yield rate $i$ ONLY discounts the cash flows to today.",
              "problem": "Find the fair purchase price of a **₱10,000** par bond paying **$6\\%$** annual coupons for **$5\\text{ years}$** if the investor requires an **$8\\%$** yield.",
              "answer": "**₱9,201.46** (bought at a discount because $i > r$).",
              "walkthrough": "We are given a bond with Face Value and Redemption Value $F = C = \\text{₱10,000}$ (redeemed at par), an annual coupon rate of $r = 6\\% = 0.06$, an investor's required annual yield of $i = 8\\% = 0.08$, and $n = 5$ annual coupon periods. We value the bond as the present worth of its coupon annuity plus the present worth of its maturity repayment: $V_5 = Fr(P/A, i, n) + C(1 + i)^{-n}$. Step 1: Compute the annual coupon check: $Fr = 10{,}000 \\times 0.06 = \\text{₱600}$ per year. Step 2: Discount the 5 coupon checks at $i = 8\\%$: since $(1.08)^{-5} \\approx 0.680583$, the factor $(P/A, 8\\%, 5) = (1 - 0.680583)/0.08 \\approx 3.992710$, giving $600 \\times 3.992710 = \\text{₱2,395.63}$. Step 3: Discount the ₱10,000 maturity lump sum: $10{,}000 \\times 0.680583 = \\text{₱6,805.83}$. Finally, sum both present worths: $V_5 = 2{,}395.63 + 6{,}805.83 =$ **₱9,201.46** (below par value because the buyer requires a higher $8\\%$ return than the bond's $6\\%$ coupon)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Short-Term Health Ratios (Current, Acid-Test & Working Capital)",
          "body": "These three balance-sheet indicators measure **liquidity**—whether a company has enough near-term assets on hand to pay off debts and bills coming due within the next 12 months (**Current Liabilities**, $CL$):",
          "formulas": [
            {
              "label": "Current Ratio",
              "eq": "\\text{Current Ratio} = \\frac{CA}{CL}",
              "vars": [
                [
                  "$CA$",
                  "Current Assets: Cash + Accounts Receivable + Inventory + short-term marketable securities (₱)"
                ],
                [
                  "$CL$",
                  "Current Liabilities: short-term bills, supplier payables, and debts due within 1 year (₱)"
                ]
              ],
              "steps": [
                "Sum all short-term assets (cash, customer receivables, short-term securities, and inventory) to obtain total Current Assets $CA$.",
                "Sum all short-term obligations due within one year to obtain total Current Liabilities $CL$.",
                "Divide $CA$ by $CL$ to get a unitless liquidity ratio (higher numbers mean a larger short-term safety cushion)."
              ],
              "variations": [
                "**Common healthy benchmark:** Many lenders view a Current Ratio of **2.0 or higher** as a comfortable cushion.",
                "**Finding unknown Current Liabilities:** Rearrange the ratio to $CL = CA / \\text{Current Ratio}$.",
                "**Exclude fixed long-term assets:** Never put land, factory buildings, or heavy machinery inside Current Assets $CA$."
              ],
              "example": "A firm holds ₱400,000 cash, ₱350,000 accounts receivable, and ₱550,000 inventory, giving $CA = 400{,}000 + 350{,}000 + 550{,}000 = \\text{₱1,300,000}$. With Current Liabilities $CL = \\text{₱500,000}$, the Current Ratio is $1{,}300{,}000 / 500{,}000 =$ **2.60**.",
              "problem": "A firm holds ₱400k cash, ₱350k receivables, ₱550k inventory, and ₱500k current liabilities. Compute its **Current Ratio**.",
              "answer": "**$2.60$**.",
              "walkthrough": "We are given three short-term asset accounts—₱400,000 in cash, ₱350,000 in accounts receivable, and ₱550,000 in inventory—along with Current Liabilities of $CL = \\text{₱500,000}$. The Current Ratio compares all Current Assets ($CA$) against Current Liabilities ($CL$) using $\\text{Current Ratio} = CA / CL$. First, add all three short-term assets together: $CA = 400{,}000 + 350{,}000 + 550{,}000 = \\text{₱1,300,000}$. Next, divide total Current Assets by Current Liabilities: $\\text{Current Ratio} = 1{,}300{,}000 / 500{,}000 =$ **$2.60$**, meaning the company holds ₱2.60 in short-term assets for every ₱1.00 of near-term debt."
            },
            {
              "label": "Acid-Test (Quick) Ratio",
              "eq": "\\text{Acid-Test Ratio} = \\frac{CA - \\text{Inventory}}{CL}",
              "vars": [
                [
                  "$CA$",
                  "total Current Assets (₱)"
                ],
                [
                  "Inventory",
                  "unsold goods and raw materials sitting in storage, which take time to convert into cash (₱)"
                ],
                [
                  "$CL$",
                  "Current Liabilities due within 1 year (₱)"
                ]
              ],
              "steps": [
                "Subtract Inventory (and any prepaid expenses) from total Current Assets $CA$ to isolate **Quick Assets**.",
                "Divide Quick Assets by Current Liabilities $CL$.",
                "Interpret the result: a ratio of $1.0$ or higher indicates the firm can cover immediate bills without needing to liquidate unsold stock."
              ],
              "variations": [
                "**Direct Quick-Assets formula:** Simply add Cash + Marketable Securities + Accounts Receivable, then divide by $CL$.",
                "**Solving backward for Inventory:** When a problem gives both ratios and $CL$, use $\\text{Inventory} = (\\text{Current Ratio} - \\text{Acid-Test Ratio}) \\times CL$.",
                "**Upper bound check:** Because Inventory is subtracted out, the Acid-Test Ratio can NEVER exceed the Current Ratio."
              ],
              "example": "For the same firm ($CA = \\text{₱1,300,000}$, Inventory $= \\text{₱550,000}$, $CL = \\text{₱500,000}$), Quick Assets equal $1{,}300{,}000 - 550{,}000 = \\text{₱750,000}$. Dividing by $CL$ gives $\\text{Acid-Test Ratio} = 750{,}000 / 500{,}000 =$ **1.50**.",
              "trap": "Always leave Inventory OUT of the Acid-Test Ratio—unsold shelves of parts cannot pay tomorrow's payroll or electric bill!",
              "problem": "For the same firm ($CA = \\text{₱}1{,}300\\text{k}$, Inventory $= \\text{₱}550\\text{k}$, $CL = \\text{₱}500\\text{k}$), compute the **Acid-Test (Quick) Ratio**.",
              "answer": "**$1.50$**.",
              "walkthrough": "We are given Current Assets of $CA = \\text{₱1,300,000}$, Inventory of ₱550,000, and Current Liabilities of $CL = \\text{₱500,000}$. The Acid-Test (Quick) Ratio checks immediate cash liquidity by excluding slow-moving inventory: $\\text{Acid-Test Ratio} = (CA - \\text{Inventory}) / CL$. First, subtract Inventory from Current Assets to get Quick Assets: $1{,}300{,}000 - 550{,}000 = \\text{₱750,000}$ (which matches Cash ₱400,000 + Receivables ₱350,000). Next, divide Quick Assets by Current Liabilities: $750{,}000 / 500{,}000 =$ **$1.50$**, confirming strong immediate liquidity above the $1.0$ threshold."
            },
            {
              "label": "Working Capital",
              "eq": "\\text{Working Capital} = CA - CL",
              "vars": [
                [
                  "$CA$",
                  "total Current Assets (₱)"
                ],
                [
                  "$CL$",
                  "total Current Liabilities (₱)"
                ]
              ],
              "steps": [
                "Find total Current Assets $CA$ in pesos.",
                "Find total Current Liabilities $CL$ in pesos.",
                "Subtract $CL$ from $CA$ to obtain the net peso buffer available to run everyday operations."
              ],
              "variations": [
                "**Combining Working Capital with Current Ratio:** If a question gives $\\text{CR} = CA/CL$ and $\\text{WC} = CA - CL$, substitute $CA = \\text{CR} \\cdot CL$ to solve directly for $CL = \\text{WC} / (\\text{CR} - 1)$.",
                "**Negative Working Capital:** Occurs whenever $CL > CA$ (equivalently Current Ratio $< 1.0$) and signals short-term cash strain.",
                "**Currency vs. unitless ratio:** Unlike the Current Ratio and Acid-Test Ratio, Working Capital is always reported as a peso amount (₱)."
              ],
              "example": "Using the same firm ($CA = \\text{₱1,300,000}$ and $CL = \\text{₱500,000}$), subtracting gives $\\text{Working Capital} = 1{,}300{,}000 - 500{,}000 =$ **₱800,000**.",
              "problem": "For the same firm ($CA = \\text{₱}1{,}300{,}000$, $CL = \\text{₱}500{,}000$), compute **Working Capital**.",
              "answer": "**₱800,000**.",
              "walkthrough": "We are given Current Assets of $CA = \\text{₱1,300,000}$ and Current Liabilities of $CL = \\text{₱500,000}$. While the Current Ratio divides $CA$ by $CL$ to form a unitless ratio, **Working Capital** measures the actual peso cushion left over after paying all short-term bills: $\\text{Working Capital} = CA - CL$. Substituting the two peso totals gives $1{,}300{,}000 - 500{,}000 =$ **₱800,000**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Macroeconomics: Nominal GDP, Real GDP & GDP Deflator",
          "body": "**Gross Domestic Product (GDP)** is the total market value of all final goods and services produced inside a country during a given year. **Nominal GDP** adds up that output using **current-year market prices**, so it rises whenever *either* physical production grows *or* prices inflate. **Real GDP** values the exact same output using **constant base-year prices**, removing price inflation to isolate true physical output growth. The **GDP Deflator** compares the two on an index scale where the **base year always equals `100`**, giving a broad economy-wide measure of price changes. Contrast it with the **Consumer Price Index (CPI)**: the **GDP Deflator** covers **all domestically produced final goods and services** (including machinery, factories, and government purchases, while excluding imports), whereas the **CPI** tracks a **fixed basket of consumer goods and services** bought by households (including imported items).",
          "formulas": [
            {
              "label": "GDP Deflator (Broad Inflation Index)",
              "eq": "\\text{GDP Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}} \\times 100",
              "vars": [
                [
                  "$\\text{GDP Deflator}$",
                  "broad price-level index comparing current-year prices against base-year prices (unitless index; base year $= 100$)"
                ],
                [
                  "$\\text{Nominal GDP}$",
                  "Gross Domestic Product valued at **current-year market prices**—mixes physical output changes with inflation (₱)"
                ],
                [
                  "$\\text{Real GDP}$",
                  "Gross Domestic Product valued at **constant base-year prices**—isolates physical output growth (₱)"
                ]
              ],
              "steps": [
                "Confirm that Nominal GDP and Real GDP are in the same currency unit (for example, both in trillions of pesos).",
                "Divide **Nominal GDP** by **Real GDP**, then multiply the ratio by `100` to put the index on the base-year `100` scale.",
                "Subtract `100` from the GDP Deflator to read the cumulative percentage price-level change since the base year (values above `100` mean inflation; values below `100` mean deflation)."
              ],
              "variations": [
                "**Solving for Real GDP:** Rearrange the formula to remove inflation from a current-peso figure: $\\text{Real GDP} = \\dfrac{\\text{Nominal GDP}}{\\text{GDP Deflator} / 100}$.",
                "**Solving for Nominal GDP:** Multiply Real GDP by the deflator index fraction: $\\text{Nominal GDP} = \\text{Real GDP} \\times (\\text{GDP Deflator} / 100)$.",
                "**Year-to-year inflation rate between two years:** Compute $\\dfrac{\\text{Deflator}_2 - \\text{Deflator}_1}{\\text{Deflator}_1} \\times 100\\%$ (do not simply subtract the two indices unless Year 1 is the base year `100`).",
                "**GDP Deflator vs. Consumer Price Index (CPI):** The GDP Deflator reflects all **domestically produced** final goods and services using current-year quantities (excludes imports), whereas the CPI tracks a **fixed basket** of household consumer purchases (includes imports)."
              ],
              "example": "Suppose an economy reports a Nominal GDP of ₱30 trillion and a Real GDP of ₱24 trillion in constant base-year prices. Dividing gives $30 / 24 = 1.25$, and multiplying by `100` yields a GDP Deflator of **$125$**. Because the base year equals `100`, a deflator of `125` indicates a **$25\\%$** cumulative overall price-level increase since the base year.",
              "trap": "Do NOT invert Real and Nominal—**Nominal GDP** goes on top and **Real GDP** goes on the bottom! Also remember the base year has index `100`, so a deflator of `125` means a **`+25%`** cumulative price rise, **NOT `+125%`**!",
              "problem": "An economy records a **Nominal Gross Domestic Product (GDP) of ₱30 trillion** and a **Real GDP of ₱24 trillion** (in constant base-year prices). Compute the **GDP Deflator** and state the cumulative overall price-level increase since the base year.",
              "answer": "**$125$** (a **$25\\%$** cumulative overall price-level increase since the base year, not $125\\%$).",
              "walkthrough": "We are given a Nominal Gross Domestic Product (GDP) of **₱30 trillion** (measured at current-year market prices) and a Real GDP of **₱24 trillion** (measured at constant base-year prices). Both figures are already in the same unit (trillions of pesos). Apply the GDP Deflator formula: $\\text{GDP Deflator} = (\\text{Nominal GDP} / \\text{Real GDP}) \\times 100$. Step 1: Divide Nominal GDP by Real GDP: $30 / 24 = 5 / 4 = 1.25$. Step 2: Multiply by `100` to place the result on the base-year index scale: $1.25 \\times 100 =$ **$125$**. Step 3: Because the base year always carries a deflator of `100`, subtract `100` to find the cumulative price rise since the base year: $125 - 100 =$ **$25\\%$** (meaning general domestic prices are $25\\%$ higher than in the base year, not $125\\%$ higher). As a reverse check, rearranging $\\text{Real GDP} = \\text{Nominal GDP} / (\\text{Deflator}/100) = 30 / (125/100) = 30 / 1.25 =$ **₱24 trillion**, recovering the original Real GDP exactly."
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
              "Many sellers and many buyers trading an identical product (such as unbranded rice); no single seller has power to set the market price."
            ],
            [
              "**Monopoly**",
              "Exactly **1 seller** facing many buyers (such as a single regulated city water utility)."
            ],
            [
              "**Oligopoly / Duopoly**",
              "**Oligopoly** means a **few large sellers** (such as telecom carriers or major airlines); **Duopoly** means strictly **2 sellers**."
            ],
            [
              "**Monopsony**",
              "Exactly **1 buyer** facing many sellers (for example, a single national grid operator buying electricity from dozens of independent solar plants)."
            ],
            [
              "**Law of Diminishing Returns**",
              "Adding more and more of one variable input (such as workers) while holding at least one other input fixed (such as workshop floor space) eventually produces smaller and smaller gains in extra output."
            ],
            [
              "**Price Elasticity of Demand ($|E_d|$)**",
              "Measures how strongly buyers adjust quantity when price changes ($|E_d| = |\\%\\Delta Q / \\%\\Delta P|$). **Elastic ($|E_d| > 1$, luxuries):** raising price drives away so many buyers that total revenue **drops**. **Inelastic ($|E_d| < 1$, necessities like electricity):** raising price barely lowers consumption, so total revenue **rises**. **Unitary ($|E_d| = 1$):** total revenue stays unchanged."
            ]
          ],
          "problem": "Distinguish **Oligopoly**, **Monopoly**, and **Monopsony**, and explain why basic electricity and water exhibit **inelastic** demand.",
          "answer": "**Oligopoly** = few sellers; **Monopoly** = 1 seller; **Monopsony** = 1 buyer. Necessities have **inelastic** demand ($|E_d| < 1$) because buyers cannot easily stop consuming them when price rises.",
          "walkthrough": "Break the market names down by their roots: **-poly** always refers to sellers, while **-psony** refers to buyers; **mono-** means one, **duo-** means two, and **oligo-** means a few. Therefore, a **Monopoly** has one sole seller, an **Oligopoly** has a few dominant sellers, and a **Monopsony** has one sole buyer facing many sellers. For demand elasticity, essential utilities like household electricity and tap water have no practical day-to-day substitutes, so a modest tariff increase causes only a tiny percentage drop in usage ($|\\%\\Delta Q| < |\\%\\Delta P|$). That produces an elasticity magnitude $|E_d| < 1$, which is the exact definition of **inelastic** demand."
        },
        {
          "type": "concept",
          "title": "Microeconomics: Supply & Demand, Surplus & Elasticity",
          "body": "Prices in a competitive market settle where the quantity buyers want (**demand**) equals the quantity sellers offer (**supply**), called **market equilibrium** $(Q^*, P^*)$. At that price, two benefits appear. As an everyday analogy (a mental picture, not a literal cash refund), **Consumer Surplus (CS)** is like walking into a hardware shop ready to pay ₱500 for a multimeter and finding it priced at ₱350—you walk away with ₱150 of extra buyer value. **Producer Surplus (PS)** is the mirror image on the seller side: selling a meter for ₱350 when you would have accepted ₱250 leaves ₱100 of extra seller gain above cost. Three **elasticity** ratios then measure how strongly demand responds to price changes, rival-good price changes, and buyer income changes.",
          "formulas": [
            {
              "label": "Market Equilibrium, Consumer Surplus (CS) & Producer Surplus (PS)",
              "eq": "Q_d(P^*) = Q_s(P^*), \\quad CS = \\frac{1}{2}(P_{\\max} - P^*)Q^*, \\quad PS = \\frac{1}{2}(P^* - P_{\\min})Q^*",
              "vars": [
                [
                  "$P^*, Q^*$",
                  "equilibrium market price (₱/unit) and equilibrium quantity traded (units) where demand equals supply"
                ],
                [
                  "$P_{\\max}$",
                  "demand choke price: the price where quantity demanded falls to zero ($Q_d = 0$)"
                ],
                [
                  "$P_{\\min}$",
                  "minimum supply price: the price where quantity supplied falls to zero ($Q_s = 0$)"
                ],
                [
                  "$CS, PS$",
                  "Consumer Surplus and Producer Surplus triangles (₱); Total Surplus $= CS + PS$"
                ]
              ],
              "steps": [
                "Set the quantity-demanded equation equal to the quantity-supplied equation, $Q_d(P^*) = Q_s(P^*)$, and solve for the equilibrium price $P^*$.",
                "Plug $P^*$ back into both equations to find the equilibrium quantity $Q^*$ and confirm both give the exact same number.",
                "Find $P_{\\max}$ by setting $Q_d = 0$, and find $P_{\\min}$ by setting $Q_s = 0$.",
                "Calculate the two right-triangle areas: $CS = \\frac{1}{2}(P_{\\max} - P^*)Q^*$ and $PS = \\frac{1}{2}(P^* - P_{\\min})Q^*$."
              ],
              "variations": [
                "**Surplus vs. Shortage above or below $P^*$:** If a price floor is set **above** $P^*$, quantity supplied exceeds quantity demanded (**surplus / excess supply**). If a price ceiling is set **below** $P^*$, quantity demanded exceeds quantity supplied (**shortage / excess demand**).",
                "**Total economic welfare:** Under ideal competition with no taxes or side effects, Total Surplus ($CS + PS$) reaches its maximum right at equilibrium $(Q^*, P^*)$."
              ],
              "example": "For demand $Q_d = 120 - 2P$ and supply $Q_s = -30 + 3P$ ($P$ in pesos), setting them equal gives $5P^* = 150 \\Rightarrow P^* = \\text{₱30}$ and $Q^* = 60$ units. With $P_{\\max} = 60$ and $P_{\\min} = 10$, Consumer Surplus is $\\frac{1}{2}(60 - 30)(60) = \\text{₱900}$ and Producer Surplus is $\\frac{1}{2}(30 - 10)(60) = \\text{₱600}$ (Total Surplus $= \\text{₱1,500}$).",
              "trap": "Do NOT skip finding the choke price $P_{\\max}$ and supply intercept $P_{\\min}$—plugging $0$ for $P_{\\min}$ instead of solving $Q_s = 0$ exaggerates Producer Surplus!",
              "problem": "A local market for small electrical fuses has linear demand $Q_d = 120 - 2P$ and linear supply $Q_s = -30 + 3P$ (price $P$ in ₱/unit). Find the **equilibrium price and quantity**, **Consumer Surplus (CS)**, and **Producer Surplus (PS)**.",
              "answer": "**$P^* = \\text{₱30}$, $Q^* = 60$ units, $CS = \\text{₱900}$, and $PS = \\text{₱600}$** (Total Surplus $= \\text{₱1,500}$).",
              "walkthrough": "Step 1 (Equilibrium price): Set quantity demanded equal to quantity supplied: $120 - 2P^* = -30 + 3P^*$. Add $2P^*$ and $30$ to both sides to obtain $150 = 5P^*$, so **$P^* = \\text{₱30}$** per unit. Step 2 (Equilibrium quantity): Plug $P^* = 30$ into demand: $Q^* = 120 - 2(30) = 60$ units. Cross-check in supply: $-30 + 3(30) = -30 + 90 = 60$ units—both match exactly. Step 3 (Price intercepts): Set $Q_d = 0$ to find the demand choke price $P_{\\max} = 120 / 2 = \\text{₱60}$. Set $Q_s = 0$ to find the minimum supply price $P_{\\min} = 30 / 3 = \\text{₱10}$. Step 4 (Surplus areas): Consumer Surplus is the upper triangle $CS = \\frac{1}{2}(60 - 30)(60) = \\frac{1}{2}(30)(60) =$ **₱900**. Producer Surplus is the lower triangle $PS = \\frac{1}{2}(30 - 10)(60) = \\frac{1}{2}(20)(60) =$ **₱600**. Adding both gives Total Surplus of **₱1,500**."
            },
            {
              "label": "Price Elasticity of Demand ($|E_d|$ — Midpoint / Arc Formula)",
              "eq": "E_d = \\frac{(Q_2 - Q_1)/[(Q_1 + Q_2)/2]}{(P_2 - P_1)/[(P_1 + P_2)/2]}",
              "vars": [
                [
                  "$E_d$",
                  "price elasticity of demand (usually negative due to the law of demand; classify using magnitude $|E_d|$)"
                ],
                [
                  "$P_1, P_2$",
                  "initial and new selling prices (₱/unit)"
                ],
                [
                  "$Q_1, Q_2$",
                  "initial and new quantities demanded (units)"
                ]
              ],
              "steps": [
                "Compute the midpoint percentage change in quantity: divide $(Q_2 - Q_1)$ by the average quantity $(Q_1 + Q_2)/2$.",
                "Compute the midpoint percentage change in price: divide $(P_2 - P_1)$ by the average price $(P_1 + P_2)/2$.",
                "Divide the quantity percentage change by the price percentage change, take $|E_d|$, and classify: **$> 1$ elastic**, **$< 1$ inelastic**, **$= 1$ unitary elastic**."
              ],
              "variations": [
                "**Total Revenue ($TR = P \\times Q$) check:** If demand is **elastic** ($|E_d| > 1$), raising price **lowers** total revenue. If demand is **inelastic** ($|E_d| < 1$), raising price **raises** total revenue. If demand is **unitary** ($|E_d| = 1$), revenue stays unchanged.",
                "**Extreme textbook cases:** Perfectly inelastic demand ($|E_d| = 0$, vertical line—fixed quantity at any price, e.g., emergency medicine); perfectly elastic demand ($|E_d| = \\infty$, horizontal line—any price hike loses every buyer)."
              ],
              "example": "When an LED panel's price rises from ₱200 to ₱250, sales drop from 100 to 60 units. Midpoint quantity change is $-40/80 = -50\\%$ and midpoint price change is $+50/225 \\approx +22.22\\%$. Thus $E_d = -0.50 / (50/225) = -2.25$, so $|E_d| = 2.25 > 1$ (**elastic**). Total revenue fell from ₱20,000 to ₱15,000, confirming elasticity.",
              "trap": "Always check whether the exam specifies **midpoint (arc)** elasticity or **point/initial-base** percentage change—midpoint gives the same answer whether price goes up or down!",
              "problem": "Raising the price of a decorative light-emitting diode (LED) panel from **₱200 to ₱250** cuts monthly sales from **100 units to 60 units**. Using the **midpoint (arc) formula**, compute $|E_d|$, classify demand, and verify with total revenue.",
              "answer": "**$|E_d| = 2.25$ (elastic demand)**; total revenue drops from **₱20,000 to ₱15,000**.",
              "walkthrough": "We are given $P_1 = \\text{₱200}$, $P_2 = \\text{₱250}$, $Q_1 = 100$ units, and $Q_2 = 60$ units. Step 1 (Midpoint % change in quantity): Find the change $Q_2 - Q_1 = 60 - 100 = -40$ and average quantity $(100 + 60)/2 = 80$, giving $-40 / 80 = -0.50$ ($-50\\%$). Step 2 (Midpoint % change in price): Find the change $P_2 - P_1 = 250 - 200 = +50$ and average price $(200 + 250)/2 = 225$, giving $50 / 225 = 2/9 \\approx +0.2222$ ($+22.22\\%$). Step 3 (Divide): $E_d = (-1/2) / (2/9) = -9/4 = -2.25$, so $|E_d| = 2.25$. Because $|E_d| > 1$, buyers respond strongly to price (**elastic demand**). Step 4 (Revenue cross-check): Initial revenue was $200 \\times 100 = \\text{₱20,000}$ and new revenue is $250 \\times 60 = \\text{₱15,000}$—raising price reduced total revenue, exactly as expected for elastic demand."
            },
            {
              "label": "Cross-Price Elasticity ($E_{xy}$) & Income Elasticity ($E_I$)",
              "eq": "E_{xy} = \\frac{\\%\\Delta Q_x}{\\%\\Delta P_y}, \\qquad E_I = \\frac{\\%\\Delta Q}{\\%\\Delta I}",
              "vars": [
                [
                  "$E_{xy}$",
                  "cross-price elasticity: **$E_{xy} > 0$ = substitutes** (rival swaps), **$E_{xy} < 0$ = complements** (used together), **$E_{xy} = 0$ = unrelated**"
                ],
                [
                  "$\\%\\Delta Q_x, \\%\\Delta P_y$",
                  "percentage change in quantity demanded of good $x$ divided by percentage change in price of good $y$"
                ],
                [
                  "$E_I$",
                  "income elasticity: **$E_I > 0$ = normal good** (demand rises with income), **$E_I < 0$ = inferior good** (demand drops as income rises)"
                ],
                [
                  "$\\%\\Delta I$",
                  "percentage change in buyer income"
                ]
              ],
              "steps": [
                "Keep the **plus or minus sign**! Unlike own-price elasticity $|E_d|$, the sign itself tells you the economic relationship.",
                "For **cross-price elasticity** $E_{xy}$, divide $\\%\\Delta Q_x$ by $\\%\\Delta P_y$: positive means buyers switch from $y$ to $x$ (**substitutes**); negative means $x$ and $y$ are bought together (**complements**).",
                "For **income elasticity** $E_I$, divide $\\%\\Delta Q$ by $\\%\\Delta I$: positive means **normal good** ($0 < E_I < 1$ necessity, $E_I > 1$ luxury); negative means **inferior good**."
              ],
              "variations": [
                "**Substitute example ($E_{xy} > 0$):** If copper busbar prices jump $+10\\%$ and aluminum busbar demand rises $+12\\%$, then $E_{xy} = +12\\% / +10\\% = +1.2$ (**substitutes**).",
                "**Normal luxury vs. necessity:** If a $+10\\%$ income rise lifts demand by $+15\\%$, $E_I = +1.5 > 1$ (normal **luxury**); if demand rises $+4\\%$, $E_I = +0.4$ (normal **necessity**)."
              ],
              "example": "A $+10\\%$ solar-inverter price hike lowers compatible battery sales by $-15\\%$, giving $E_{xy} = -15\\% / +10\\% = -1.5 < 0$ (**complements**). Meanwhile, a $+20\\%$ rise in household income cuts cheap incandescent bulb sales by $-8\\%$, giving $E_I = -8\\% / +20\\% = -0.4 < 0$ (**inferior good**).",
              "trap": "NEVER take absolute value on $E_{xy}$ or $E_I$! Dropping the minus sign turns complements into substitutes and inferior goods into normal goods.",
              "problem": "A **$+10\\%$** price increase in solar inverters reduces demand for compatible battery packs by **$-15\\%$**. Separately, a **$+20\\%$** rise in household income reduces demand for old incandescent bulbs by **$-8\\%$**. Compute $E_{xy}$ and $E_I$ and classify each good.",
              "answer": "**$E_{xy} = -1.5$ (complements)** and **$E_I = -0.4$ (inferior good)**.",
              "walkthrough": "Keep every sign intact because the sign defines the category. Step 1 (Cross-price elasticity): Divide the percentage change in battery-pack demand ($-15\\%$) by the percentage change in solar-inverter price ($+10\\%$): $E_{xy} = (-15\\%) / (+10\\%) = -1.5$. Because $E_{xy}$ is **negative** ($< 0$), pricier inverters drag down battery sales too—proving inverters and battery packs are **complements** (goods used together). Step 2 (Income elasticity): Divide the percentage change in incandescent-bulb demand ($-8\\%$) by the percentage change in household income ($+20\\%$): $E_I = (-8\\%) / (+20\\%) = -0.4$. Because $E_I$ is **negative** ($< 0$), higher-income buyers switch away to better LED lights—proving old incandescent bulbs behave here as an **inferior good**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Macroeconomics & Policy Tiebreakers: GDP vs. GNP/GNI, Fiscal vs. Monetary & Business Cycles",
          "headers": [
            "Concept Pair / Term",
            "Core Rule & Who Controls It",
            "Everyday / Philippine Exam Example"
          ],
          "rows": [
            [
              "**GDP vs. GNP / GNI** (Gross Domestic Product vs. Gross National Product / Gross National Income)",
              "**GDP = inside Philippine borders** (regardless of who owns the factory). **GNP / GNI = earned by Filipino citizens/residents worldwide** ($\\text{GNI} = \\text{GDP} + \\text{Net Primary Income from Abroad}$).",
              "A foreign-owned factory in Laguna counts in **Philippine GDP** (not GNI if profits leave); an **Overseas Filipino Worker (OFW)** engineer's salary abroad counts in **Philippine GNI/GNP** (not Philippine GDP)."
            ],
            [
              "**Fiscal Policy**",
              "Controlled by the **national government** (Congress and executive branch) via **taxation** and **government spending**.",
              "**Expansionary:** cut taxes or build roads/grids during a slowdown. **Contractionary:** raise taxes or cut spending to cool overheating inflation."
            ],
            [
              "**Monetary Policy**",
              "Controlled by the **central bank — Bangko Sentral ng Pilipinas (BSP)** via **policy interest rates** (e.g., Reverse Repurchase rate), **bank reserve requirement ratio**, and **open-market operations** (buying/selling government bonds). Analogy only (not literal plumbing): like adjusting a valve controlling money flowing through banks.",
              "**Expansionary (easy money):** cut rates, lower reserve ratio, or **buy** bonds to inject cash. **Contractionary (tight money):** raise rates, raise reserve ratio, or **sell** bonds to pull excess cash out and fight inflation."
            ],
            [
              "**Recession**",
              "Broad, sustained downturn in economic activity—commonly flagged by **two consecutive quarters** of falling Real GDP, rising unemployment, and lower spending.",
              "Factories cut shifts, construction slows, and central banks or governments consider expansionary stimulus."
            ],
            [
              "**Deflation** (vs. Disinflation)",
              "**Deflation** = falling **general price level** (negative inflation, $< 0\\%$). Do not confuse with **disinflation** (prices still rising, just more slowly, e.g., $+6\\% \\to +3\\%$).",
              "Buyers delay purchases expecting even cheaper prices tomorrow, shrinking business revenue and raising real debt burdens."
            ],
            [
              "**Hyperinflation**",
              "Extremely rapid, out-of-control price increases (classically **$\\ge 50\\%$ per month**), destroying public trust in the currency.",
              "Wages lose buying power in days or hours; people rush to barter or hold hard assets/foreign currency."
            ],
            [
              "**Stagflation**",
              "**Stagnant or shrinking output + high unemployment** occurring **at the same time as high inflation**.",
              "Classic supply-shock trap (e.g., sudden oil price spikes): standard stimulus worsens inflation, while tightening worsens unemployment."
            ]
          ],
          "problem": "Classify all four Philippine scenarios: (a) An **OFW** electrical engineer's salary earned in Dubai, (b) **BSP** raising its policy interest rate and selling bonds, (c) Congress approving a ₱100B grid-upgrade budget, and (d) falling Real GDP paired with **$+12\\%$** inflation.",
          "answer": "(a) **Philippine GNP/GNI** (not GDP); (b) **Contractionary Monetary Policy**; (c) **Expansionary Fiscal Policy**; (d) **Stagflation**.",
          "walkthrough": "Sort each scenario by **who earns or acts** and **what moves**: (a) Because the Overseas Filipino Worker (OFW) engineer works physically outside Philippine borders, that income is **excluded from Philippine Gross Domestic Product (GDP)**, yet because it is earned by a Filipino citizen it is **included in Philippine Gross National Product / Gross National Income (GNP/GNI)**. (For example, if GDP = ₱24.0 trillion and net income from abroad = +₱1.8 trillion, GNI = ₱25.8 trillion.) (b) Interest rates and bond sales are central-bank tools run by the **Bangko Sentral ng Pilipinas (BSP)**, and raising rates while selling bonds pulls cash out of circulation—making it **contractionary monetary policy**. (c) Public infrastructure spending is controlled by Congress and the national budget, so it is **expansionary fiscal policy**. (d) Shrinking Real GDP (recession/stagnation) happening simultaneously with high $+12\\%$ inflation is the textbook definition of **stagflation**."
        },
        {
          "type": "table",
          "caption": "Business Organizations Comparison (Sole Proprietorship, Partnership, Corporation & Cooperative)",
          "headers": [
            "Form",
            "Owners & PH Registration",
            "Liability & Legal Lifespan",
            "Control, Profits & Example"
          ],
          "rows": [
            [
              "**Sole Proprietorship**",
              "**1 owner**; registered with **Department of Trade and Industry (DTI)**.",
              "**Unlimited personal liability** (personal savings/house at risk); business ends if owner dies or quits.",
              "Owner keeps **100%** of profits and makes all decisions fast; hardest to raise big capital. Example: small motor-rewinding shop."
            ],
            [
              "**Partnership**",
              "**2 or more co-owners**; registered with **Securities and Exchange Commission (SEC)**.",
              "General partners face **unlimited personal liability** (limited partners only up to contribution); legally dissolves when a general partner exits unless re-formed.",
              "Shared capital, skills, and profits per partnership agreement. Example: consulting electrical engineering partnership."
            ],
            [
              "**Corporation** (incl. One Person Corp., **OPC**)",
              "**Shareholders** (1 for OPC, up to 15 incorporators historically; Revised Corp. Code **R.A. 11232**); registered with **SEC**.",
              "**Limited liability** (shareholders risk only their invested shares); **separate legal personality** and **perpetual life**.",
              "Governed by Board of Directors; voting power is **1 share = 1 vote**; raises large capital easily via stocks/bonds. Example: power utility or grid contractor."
            ],
            [
              "**Cooperative**",
              "**Members** (voluntary open membership); registered with **Cooperative Development Authority (CDA)**.",
              "**Limited liability** of members; **separate legal personality** with perpetual continuity.",
              "Democratic control: **1 member = 1 vote** regardless of share capital; surplus returns as **patronage refunds** and limited interest on capital. Example: rural **electric cooperative (EC)**."
            ]
          ],
          "problem": "**Decision Pair (Corporation vs. Cooperative vs. Partnership):** Three groups form power ventures: Group A needs limited liability, perpetual life, and investor voting proportional to shares; Group B is a rural electric utility giving every member exactly 1 vote and returning patronage refunds; Group C pools 3 licensed engineers sharing unlimited personal liability. Identify each legal form.",
          "answer": "Group A = **Corporation**; Group B = **Cooperative**; Group C = **General Partnership**.",
          "walkthrough": "Match each venture to the decisive legal features tested on engineering board exams: Step 1 (Group A): **Limited liability + perpetual corporate life + separate legal personality + investor voting proportional to shares (1 share = 1 vote)** defines a **Corporation** registered with the Securities and Exchange Commission (SEC)—under R.A. 11232 even a single owner can form a One Person Corporation (OPC). Step 2 (Group B): A utility owned by its member-consumers where voting is strictly **1 member = 1 vote** (regardless of capital contributed) and surplus goes back as **patronage refunds** is a **Cooperative**, registered with the Cooperative Development Authority (CDA)—just like Philippine rural electric cooperatives. Step 3 (Group C): Two or more co-owners pooling skills while bearing **unlimited personal liability** for business debts forms a **General Partnership** (unlike a Sole Proprietorship, which has strictly 1 owner)."
        },
        {
          "type": "concept",
          "title": "Accounting Equation & Stock Valuation Ratios (P/E & Book Value per Share)",
          "body": "Every company Balance Sheet rests on one ironclad rule called the **Fundamental Accounting Equation**. As an everyday analogy (a mental picture, not a literal mechanical beam), picture a double-pan balance scale: everything the business **owns** (**Assets**) sits on the left pan, while everyone who has a **claim** on those assets—lenders (**Liabilities**) and owners (**Equity**)—sits on the right pan, so both pans must always stay equal. Investors then pair Net Income and Equity against stock market price using **Earnings Per Share (EPS)**, the **Price–Earnings (P/E) Ratio**, and **Book Value per Share (BVPS)**.",
          "formulas": [
            {
              "label": "Fundamental Accounting Equation (Balance Sheet Identity)",
              "eq": "\\text{Assets} = \\text{Liabilities} + \\text{Equity}",
              "vars": [
                [
                  "$\\text{Assets}$",
                  "economic resources owned by the firm: cash, receivables, inventory, equipment, land (₱)"
                ],
                [
                  "$\\text{Liabilities}$",
                  "debts owed to outside creditors: accounts payable, bank loans, bonds payable (₱)"
                ],
                [
                  "$\\text{Equity}$",
                  "owners' / stockholders' residual claim after subtracting all liabilities ($\\text{Assets} - \\text{Liabilities}$, ₱)"
                ]
              ],
              "steps": [
                "List every resource the company owns on the left (**Assets**) and every outside debt on the right (**Liabilities**).",
                "Solve for Owners' **Equity** by subtracting Liabilities from Assets: $\\text{Equity} = \\text{Assets} - \\text{Liabilities}$.",
                "Check any new transaction: borrowing cash raises **both** Assets and Liabilities by the same peso amount, leaving Equity unchanged!"
              ],
              "variations": [
                "**Buying equipment on credit (bank loan):** Assets increase (new machine) and Liabilities increase (new loan); Equity stays constant.",
                "**Buying equipment with cash:** One Asset goes up (machine) and another Asset goes down (cash); total Assets, Liabilities, and Equity all stay unchanged.",
                "**Earning profit retained inside the firm:** Cash/receivables (Assets) rise and Retained Earnings (Equity) rise together."
              ],
              "example": "A plant-services firm holds ₱4,800,000 in Assets and ₱1,950,000 in Liabilities, so Equity equals $4{,}800{,}000 - 1{,}950{,}000 =$ **₱2,850,000**. Taking a new ₱500,000 bank loan raises Assets to ₱5,300,000 and Liabilities to ₱2,450,000—Equity stays **₱2,850,000**.",
              "trap": "Borrowing money from a bank does NOT increase Equity! Cash (Asset) goes up, but the loan (Liability) goes up by the exact same amount.",
              "problem": "An electrical contracting firm reports **Assets = ₱4,800,000** and **Liabilities = ₱1,950,000**. Find its **Owners' Equity**, then find the new Assets, Liabilities, and Equity immediately after it takes a **₱500,000 bank loan** to buy a test van.",
              "answer": "Initial **Equity = ₱2,850,000**. After the loan: **Assets = ₱5,300,000**, **Liabilities = ₱2,450,000**, and **Equity = ₱2,850,000** (unchanged).",
              "walkthrough": "Apply the Fundamental Accounting Equation $\\text{Assets} = \\text{Liabilities} + \\text{Equity}$. Step 1 (Initial Equity): Rearrange to isolate Equity: $\\text{Equity} = \\text{Assets} - \\text{Liabilities} = 4{,}800{,}000 - 1{,}950{,}000 =$ **₱2,850,000**. Step 2 (Record the ₱500,000 loan): Purchasing a ₱500,000 test van financed by a bank loan adds a ₱500,000 vehicle to **Assets** ($4{,}800{,}000 + 500{,}000 =$ **₱5,300,000**) and adds a ₱500,000 loan obligation to **Liabilities** ($1{,}950{,}000 + 500{,}000 =$ **₱2,450,000**). Step 3 (Verify balance): Subtracting gives $5{,}300{,}000 - 2{,}450{,}000 =$ **₱2,850,000**—confirming that taking debt leaves Equity completely unchanged."
            },
            {
              "label": "Price–Earnings (P/E) Ratio & Earnings Per Share (EPS)",
              "eq": "\\text{P/E} = \\frac{\\text{Market Price per Share}}{\\text{EPS}}, \\qquad \\text{EPS} = \\frac{\\text{Net Income} - \\text{Preferred Dividends}}{\\text{Common Shares}}",
              "vars": [
                [
                  "$\\text{P/E}$",
                  "Price–Earnings ratio: how many pesos investors pay per ₱1 of annual earnings per share (unitless multiple)"
                ],
                [
                  "$\\text{Market Price}$",
                  "current stock-exchange trading price of 1 common share (₱/share)"
                ],
                [
                  "$\\text{EPS}$",
                  "Earnings Per Share: annual profit belonging to each common share (₱/share)"
                ]
              ],
              "steps": [
                "Subtract any **preferred dividends** from Net Income first, then divide by the number of **common shares** outstanding to get EPS.",
                "Divide the stock's current **Market Price per Share** by EPS to obtain the P/E ratio.",
                "Interpret plainly: a P/E of `13.0` means buyers are paying ₱13 today for every ₱1 of current yearly profit (higher P/E often signals higher expected growth)."
              ],
              "variations": [
                "**Earnings Yield (inverse of P/E):** $\\text{EPS} / \\text{Market Price} = 1 / (\\text{P/E})$. For P/E $= 13$, earnings yield is $1/13 \\approx 7.69\\%$.",
                "**No preferred stock:** Simply set Preferred Dividends $= 0$ so $\\text{EPS} = \\text{Net Income} / \\text{Common Shares}$."
              ],
              "example": "A utility earns ₱1,800,000 Net Income, pays ₱200,000 in preferred dividends, and has 400,000 common shares: $\\text{EPS} = (1{,}800{,}000 - 200{,}000)/400{,}000 = \\text{₱4.00/share}$. At a share price of ₱52.00, $\\text{P/E} = 52.00 / 4.00 =$ **13.0**.",
              "trap": "Always subtract **preferred dividends** before dividing by common shares—forgetting them inflates EPS and shrinks the P/E ratio artificially!",
              "problem": "A power company earns **₱1,800,000** Net Income, pays **₱200,000** in preferred dividends, and has **400,000 common shares** trading at **₱52.00/share**. Compute **EPS** and the **P/E Ratio**.",
              "answer": "**$\\text{EPS} = \\text{₱4.00/share}$** and **$\\text{P/E Ratio} = 13.0$**.",
              "walkthrough": "We are given Net Income $= \\text{₱1,800,000}$, Preferred Dividends $= \\text{₱200,000}$, Common Shares $= 400{,}000$, and Market Price $= \\text{₱52.00/share}$. Step 1 (Earnings available to common shareholders): Preferred shareholders get paid before common shareholders, so subtract preferred dividends first: $1{,}800{,}000 - 200{,}000 = \\text{₱1,600,000}$. Step 2 (Earnings Per Share, EPS): Divide by the 400,000 common shares: $\\text{EPS} = 1{,}600{,}000 / 400{,}000 =$ **₱4.00 per share**. Step 3 (Price–Earnings, P/E Ratio): Divide the stock's current market price by EPS: $\\text{P/E} = 52.00 / 4.00 =$ **13.0**, meaning investors pay ₱13.00 for every ₱1.00 of yearly earnings per common share."
            },
            {
              "label": "Book Value per Share (BVPS) & Price-to-Book (P/B)",
              "eq": "\\text{BVPS} = \\frac{\\text{Total Equity} - \\text{Preferred Equity}}{\\text{Common Shares}}, \\qquad \\text{P/B} = \\frac{\\text{Market Price}}{\\text{BVPS}}",
              "vars": [
                [
                  "$\\text{BVPS}$",
                  "accounting net-asset value backing 1 common share on the Balance Sheet (₱/share)"
                ],
                [
                  "$\\text{Total Equity}$",
                  "Assets minus Liabilities on the Balance Sheet (₱)"
                ],
                [
                  "$\\text{Preferred Equity}$",
                  "claim belonging to preferred shareholders, subtracted before dividing among common shares (₱)"
                ]
              ],
              "steps": [
                "Subtract **Preferred Equity** from **Total Equity** to isolate **Common Stockholders' Equity**.",
                "Divide Common Stockholders' Equity by the number of common shares outstanding to compute BVPS.",
                "Contrast BVPS (historical accounting value) against **Market Price** (what live investors pay based on future earnings) via $\\text{P/B} = \\text{Market Price} / \\text{BVPS}$."
              ],
              "variations": [
                "**Alternative numerator:** Remember $\\text{Total Equity} = \\text{Assets} - \\text{Liabilities}$, so BVPS equals $(\\text{Assets} - \\text{Liabilities} - \\text{Preferred Equity}) / \\text{Common Shares}$.",
                "**Interpreting P/B:** A P/B $> 1$ means investors value the company above its accounting ledger value (common for profitable utilities/tech); P/B $< 1$ means the stock trades below net accounting book value."
              ],
              "example": "Using the same firm (Total Equity $= \\text{₱2,850,000}$, Preferred Equity $= \\text{₱450,000}$, 400,000 common shares), Common Equity is ₱2,400,000, giving $\\text{BVPS} = 2{,}400{,}000 / 400{,}000 =$ **₱6.00/share**. At a ₱52.00 market price, $\\text{P/B} = 52.00 / 6.00 =$ **8.67**.",
              "trap": "Do NOT confuse **Book Value per Share (BVPS)** (past historical ledger balance) with **Market Price per Share** (today's stock-exchange trading price)!",
              "problem": "A firm has **Total Stockholders' Equity = ₱2,850,000**, **Preferred Equity = ₱450,000**, and **400,000 common shares** trading on the exchange at **₱52.00/share**. Compute **BVPS** and the **Price-to-Book (P/B) Ratio**.",
              "answer": "**$\\text{BVPS} = \\text{₱6.00/share}$** and **$\\text{P/B} = 8.67$**.",
              "walkthrough": "We are given Total Stockholders' Equity $= \\text{₱2,850,000}$, Preferred Equity $= \\text{₱450,000}$, Common Shares $= 400{,}000$, and Market Price $= \\text{₱52.00/share}$. Step 1 (Common Equity): Preferred shareholders have a senior claim on equity in liquidation, so subtract Preferred Equity first: $2{,}850{,}000 - 450{,}000 = \\text{₱2,400,000}$. Step 2 (Book Value per Share, BVPS): Divide Common Equity by the common share count: $\\text{BVPS} = 2{,}400{,}000 / 400{,}000 =$ **₱6.00 per share**. Step 3 (Price-to-Book check): Compare today's market price against ledger book value: $\\text{P/B} = 52.00 / 6.00 \\approx$ **8.67**, showing the market trades at $8.67\\times$ historical accounting book value per share."
            }
          ]
        }
      ]
    },
    {
      "id": "wave2-econ-decisions",
      "heading": "5B. Wave 2 Decision Frameworks: After-Tax, MACRS, ERR/MIRR, Kelvin's Law & Risk",
      "lead": "Advanced engineering economy evaluates after-tax cash flows, resolves Present Worth versus Internal Rate of Return conflicts, sizes conductors with Kelvin's Law, and quantifies project risk.",
      "blocks": [
        {
          "type": "concept",
          "title": "After-Tax Cash Flow (ATCF), MACRS & Depreciation Recapture",
          "body": "Corporate income taxes reduce your operating cash inflow, while **depreciation tax shields** ($t \\cdot D_k$) legally shelter part of your income from tax because depreciation lowers taxable profit without taking cash out of your bank account. The U.S. **Modified Accelerated Cost Recovery System (MACRS)** sets salvage value to **$0$** and applies the **half-year convention** (spreading write-offs across $n + 1$ tax years). When you later sell an asset for a **Market Value ($MV$)** higher than its accounting **Book Value ($BV$)**, the gain ($MV - BV$, up to original cost) is taxed as **depreciation recapture**; if you sell below Book Value ($MV < BV$), the book loss creates a **tax credit** that boosts your disposal cash flow.",
          "formulas": [
            {
              "label": "After-Tax Cash Flow & Disposal",
              "eq": "\\text{ATCF}_k = (1 - t)\\,\\text{BTCF}_k + t\\,D_k, \\qquad \\text{ATCF}_{\\text{disp}} = MV - t(MV - BV)",
              "vars": [
                [
                  "$\\text{BTCF}_k$",
                  "Before-Tax Cash Flow from operations in Year $k$ (revenue minus cash expenses, ₱)"
                ],
                [
                  "$D_k$",
                  "tax depreciation deduction in Year $k$ (Straight-Line, SYD, DDB, or MACRS, ₱)"
                ],
                [
                  "$t$",
                  "corporate income tax rate written as a decimal"
                ],
                [
                  "$MV, BV$",
                  "Market Value received when selling the asset and its accounting Book Value on the sale date (₱)"
                ]
              ],
              "steps": [
                "For operating years, keep the after-tax share $(1 - t)$ of Before-Tax Cash Flow ($\\text{BTCF}_k$), then add back the non-cash depreciation tax shield $+ t D_k$.",
                "For asset disposal, find the taxable gain or loss by subtracting accounting Book Value from sale price: $(MV - BV)$.",
                "Multiply $(MV - BV)$ by the tax rate $t$ and subtract that tax from the sale cash $MV$ (if $MV < BV$, subtracting a negative tax adds a tax credit to $MV$)."
              ],
              "variations": [
                "**Selling at a book loss ($MV < BV$):** The term $t(MV - BV)$ is negative, so subtracting it **increases** your net cash above $MV$ thanks to the tax shield.",
                "**Selling above original purchase cost ($MV > C_0$):** The portion up to original cost ($C_0 - BV$) is depreciation recapture, while any amount above $C_0$ is a capital gain.",
                "**Equivalent operating derivation:** Computing $\\text{Taxable Income} = \\text{BTCF}_k - D_k$, subtracting $\\text{Tax} = t(\\text{BTCF}_k - D_k)$ from $\\text{BTCF}_k$ gives the exact same formula $(1 - t)\\text{BTCF}_k + t D_k$."
              ],
              "example": "A machine bought for ₱200,000 has a current Book Value of $BV = \\text{₱80,000}$ and sells for $MV = \\text{₱110,000}$ at tax rate $t = 25\\%$. Taxable depreciation recapture is $110{,}000 - 80{,}000 = \\text{₱30,000}$, tax owed is $0.25(30{,}000) = \\text{₱7,500}$, and net after-tax disposal cash flow is $110{,}000 - 7{,}500 =$ **₱102,500.00**.",
              "trap": "Never subtract depreciation $D_k$ directly from Before-Tax Cash Flow in your final cash total—depreciation is a non-cash bookkeeping charge and affects cash ONLY through the tax shield $+t D_k$!",
              "problem": "A machine with **₱200,000** original cost and **₱80,000** book value is sold for **₱110,000** ($t = 25\\%$). What is the after-tax disposal cash flow?",
              "answer": "**₱102,500.00**.",
              "walkthrough": "We are given a machine with original cost ₱200,000, current accounting Book Value $BV = \\text{₱80,000}$, actual sale Market Value $MV = \\text{₱110,000}$, and corporate income tax rate $t = 25\\% = 0.25$. Because the sale price sits between Book Value and original cost ($BV < MV < C_0$), the entire gain above Book Value is taxed as depreciation recapture using $\\text{ATCF}_{\\text{disp}} = MV - t(MV - BV)$. Step 1: Compute the taxable gain: $MV - BV = 110{,}000 - 80{,}000 = \\text{₱30,000}$. Step 2: Calculate the income tax due on that gain: $0.25 \\times 30{,}000 = \\text{₱7,500}$. Step 3: Subtract the tax from the sale proceeds received: $\\text{ATCF}_{\\text{disp}} = 110{,}000 - 7{,}500 =$ **₱102,500.00**."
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
              "**Present Worth (PW) vs. Internal Rate of Return (IRR) Conflict** (Mutually Exclusive)",
              "Always **maximize Present Worth (or Annual Worth) at MARR**, or test **Incremental $\\Delta\\text{IRR}$** from lowest to highest initial cost. Standalone IRR ignores project scale and unrealistically assumes intermediate cash flows reinvest at the IRR itself."
            ],
            [
              "**Multiple IRRs** (Non-Conventional Cash Flows)",
              "Whenever cash flows flip signs more than once (for example, negative, positive, then negative for site cleanup), Descartes' rule of signs warns that multiple IRRs can exist. Switch to **Present Worth at MARR** or **External / Modified Rate of Return (ERR / MIRR)**, which compounds inflows at MARR and discounts outflows to $t = 0$."
            ],
            [
              "**Conventional vs. Modified Benefit-Cost (B/C) Ratio**",
              "Conventional $B/C = \\dfrac{B - D}{I + C_{\\text{O\\&M}}}$; Modified $B/C = \\dfrac{B - D - C_{\\text{O\\&M}}}{I}$ (where $D$ is disbenefits and $I$ is initial investment). Both always give the **same accept/reject decision** around $1.0$; use incremental $\\Delta B / \\Delta C \\ge 1.0$ for mutually exclusive alternatives."
            ],
            [
              "**Capital Rationing** (Indivisible Projects)",
              "Under a fixed budget when you cannot buy partial fractions of a project, greedily picking the highest Profitability Index ($\\text{PW}/I_0$) can leave valuable budget idle. Instead, test feasible bundles and pick the combination that maximizes **total Present Worth**."
            ],
            [
              "**Economic Service Life (ESL)**",
              "The service life $n^*$ that minimizes total $\\text{EUAC}(k) = CR(k) + OM(k)$. Keep a Defender one more year whenever its next-year marginal cost is lower than the Challenger's minimum EUAC."
            ],
            [
              "**Kelvin's Law** (Economic Conductor Sizing)",
              "For a power line whose total annual cost is $C(A) = k_1 A + k_2 / A$ (conductor capital cost rising with cross-sectional area $A$, plus $I^2 R$ energy-loss cost falling as $1/A$), total cost is minimized right where **annualized conductor capital cost equals annual $I^2 R$ energy-loss cost** ($k_1 A^* = k_2 / A^*$)."
            ]
          ],
          "problem": "Under a **₱100,000 budget**, indivisible projects have: A (Cost ₱60k, PW ₱25k), B (Cost ₱50k, PW ₱22k), C (Cost ₱40k, PW ₱17k). Why does **A + C** beat greedy PI ranking **B + C**?",
          "answer": "**A + C yields ₱42k PW** (spending all ₱100k), beating B + C's ₱39k PW (which leaves ₱10k idle).",
          "walkthrough": "We have a strict ₱100,000 capital budget and three indivisible projects: A (cost ₱60,000, PW ₱25,000), B (cost ₱50,000, PW ₱22,000), and C (cost ₱40,000, PW ₱17,000). First, check each project's Profitability Index ($\\text{PI} = \\text{PW} / I_0$): Project B has $22/50 = 0.440$, Project C has $17/40 = 0.425$, and Project A has $25/60 = 0.417$. A greedy PI ranking picks B and C first, spending ₱50,000 + ₱40,000 = ₱90,000 for a combined Present Worth of ₱22,000 + ₱17,000 = **₱39,000** while leaving ₱10,000 sitting idle. Checking the remaining feasible bundle **A + C** uses the entire ₱60,000 + ₱40,000 = ₱100,000 budget and delivers ₱25,000 + ₱17,000 = **₱42,000** in total Present Worth. Under indivisible capital rationing, always maximize **total Present Worth** within the budget, so **A + C** wins by ₱3,000."
        },
        {
          "type": "concept",
          "title": "Risk & Finance: Decision Trees, EVPI, Monte Carlo, WACC & DuPont ROE",
          "body": "Engineering investments rarely have 100% certain numbers, so planners combine risk tools with corporate finance benchmarks. **Decision trees** are solved backward from right to left—taking the expected value $E[\\cdot]$ at circular chance nodes and choosing the maximum payoff at square decision nodes. The **Expected Value of Perfect Information (EVPI)** equals $E[\\text{PW}_{\\text{perfect info}}] - E[\\text{PW}_{\\text{no info}}]$, setting the strict upper peso limit you should ever pay for a market study or forecast. **Monte Carlo simulation** draws thousands of random scenarios from input probability distributions to estimate $P(\\text{PW} > 0)$ realistically, instead of only checking extreme best-case and worst-case tables. In corporate finance, the **Weighted Average Cost of Capital (WACC)** is $\\text{WACC} = w_d i_d (1 - t) + w_e i_e$ (reflecting that loan interest is tax-deductible while equity returns are not), and **DuPont Return on Equity (ROE)** breaks profitability into $\\text{Profit Margin} \\times \\text{Asset Turnover} \\times \\text{Equity Multiplier}$.",
          "steps": [
            "Identify the capital weights for debt ($w_d$) and equity ($w_e$), checking that $w_d + w_e = 1.0$.",
            "Convert the before-tax cost of debt $i_d$ into its **after-tax** cost by multiplying by $(1 - t)$, because interest payments reduce taxable corporate income.",
            "Keep the cost of equity $i_e$ untouched (dividends are not tax-deductible), then compute the weighted sum $\\text{WACC} = w_d i_d (1 - t) + w_e i_e$."
          ],
          "variations": [
            "**Adding preferred stock:** Include a third term $+ w_p i_p$ (preferred dividends are also NOT tax-deductible).",
            "**Link to MARR:** A company's Minimum Attractive Rate of Return (MARR) is normally set at or slightly above its after-tax WACC so new projects create real value."
          ],
          "example": "A company financed with $40\\%$ debt ($i_d = 10\\%$, tax rate $t = 25\\%$) and $60\\%$ equity ($i_e = 15\\%$) pays an after-tax debt cost of $10\\%(1 - 0.25) = 7.5\\%$. Weighting both sources gives $\\text{WACC} = 0.40(7.5\\%) + 0.60(15\\%) = 3.0\\% + 9.0\\% =$ **$12.0\\%$**.",
          "trap": "Apply the $(1 - t)$ tax shield ONLY to the **debt** component—never multiply the cost of equity by $(1 - t)$!",
          "problem": "A firm uses $40\\%$ debt (before-tax cost $10\\%$, tax rate $25\\%$) and $60\\%$ equity (cost $15\\%$). What is its **after-tax WACC**?",
          "answer": "**$12.0\\%$**.",
          "walkthrough": "We are given a capital structure of $w_d = 40\\% = 0.40$ debt at a before-tax interest cost of $i_d = 10\\%$, $w_e = 60\\% = 0.60$ equity at a cost of $i_e = 15\\%$, and a corporate income tax rate of $t = 25\\% = 0.25$. Because loan interest is tax-deductible while equity returns are not, we apply the Weighted Average Cost of Capital (WACC) formula $\\text{WACC} = w_d i_d (1 - t) + w_e i_e$. Step 1: Find the after-tax cost of debt: $10\\% \\times (1 - 0.25) = 10\\% \\times 0.75 = 7.5\\%$. Step 2: Multiply by the debt weight: $0.40 \\times 7.5\\% = 3.0\\%$. Step 3: Multiply the equity weight by the cost of equity: $0.60 \\times 15\\% = 9.0\\%$. Finally, add both weighted contributions: $\\text{WACC} = 3.0\\% + 9.0\\% =$ **$12.0\\%$**."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Glossary & High-Frequency Exam Contrasts",
      "lead": "High-frequency economics vocabulary, asset valuation terms, bond species, and business-decision rules that show up as tricky objective items on REE board exams.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Engineering Economics & Business Deep Cuts",
          "intro": "Each card explains one classic exam distinction in clear everyday English, connects it to real engineering and business practice, and highlights the exact wording trap examiners use.",
          "items": [
            {
              "term": "Market Structures: Competition, Monopoly, Oligopoly, Duopoly, Monopsony & Bilateral Monopoly",
              "tag": "Market Types",
              "meaning": "Markets are classified by who holds power over price. **Perfect Competition** has many sellers and many buyers trading an identical product, so no single firm can dictate price. **Monopoly** means strictly **1 seller**; **Duopoly** means strictly **2 sellers**; **Oligopoly** means a **few large sellers** watching each other's prices. On the buyer side, **Monopsony** means **1 sole buyer** facing many sellers. A **Bilateral Monopoly** pits **1 sole seller against 1 sole buyer**, so price must be settled by direct negotiation.",
              "application": "City water and electric distribution utilities operate as regulated monopolies; telecom providers and major airlines form oligopolies; a single national power grid buying electricity from dozens of independent solar developers acts like a monopsony; a sole mining company bargaining with one sole labor union is a bilateral monopoly.",
              "twist": "Exams routinely swap **Monopoly** (1 seller) with **Monopsony** (1 buyer) and test **Bilateral Monopoly** (1 seller + 1 buyer). Also keep **Duopoly** (strictly **2** sellers) distinct from **Oligopoly** (a **few** interdependent sellers).",
              "problem": "Contrast Monopoly, Oligopoly, Monopsony, and Bilateral Monopoly.",
              "answer": "**Monopoly** = 1 seller; **Oligopoly** = few sellers; **Monopsony** = 1 buyer; **Bilateral Monopoly** = 1 seller facing 1 buyer."
            },
            {
              "term": "Sunk Cost vs. Opportunity Cost vs. Marginal Cost",
              "tag": "Cost Types",
              "meaning": "**Sunk Cost** is past money already spent that cannot be recovered no matter which choice you make today. **Opportunity Cost** is the value of the best alternative benefit or profit you **give up** when choosing Plan A instead of your next-best Plan B. **Marginal Cost** is the extra cost of producing **one additional unit** (or generating one extra kilowatt-hour).",
              "application": "Power-grid dispatchers turn on power plants starting from the lowest **marginal cost** per kilowatt-hour; dedicating an owned empty warehouse to a new assembly line carries an **opportunity cost** equal to the rent you could have earned leasing it out; last year's repair bills on an aging boiler are **sunk costs**.",
              "twist": "Ironclad board-exam rule: **NEVER include sunk costs** in future replacement or project decisions because past losses cannot be undone, whereas **opportunity costs** (such as cash forgone by not selling an old machine today) MUST always be counted!",
              "problem": "How do Sunk Cost, Opportunity Cost, and Marginal Cost differ?",
              "answer": "**Sunk** = already spent (ignore!); **Opportunity** = value of the best forgone alternative; **Marginal** = extra cost of producing 1 more unit."
            },
            {
              "term": "Law of Diminishing Returns vs. Economies of Scale",
              "tag": "Production Laws",
              "meaning": "The **Law of Diminishing Returns** is a **short-run** effect: adding more of **one** variable input (like extra technicians) while keeping at least one other resource fixed (the same workshop floor and test benches) eventually yields smaller and smaller gains in extra output per added worker. **Economies of Scale** is a **long-run** effect: expanding the **entire** operation at once (larger facility, bulk purchasing, specialized machinery) lowers the average cost **per unit**.",
              "application": "Cramming extra engineers onto one test bench causes crowding and **diminishing returns**, whereas building one 500 MW generating plant costs far less per megawatt than building ten separate 50 MW plants (**economies of scale**).",
              "twist": "Spot the distinction instantly: **Diminishing Returns** varies **one** input against at least one **fixed** input (short run), whereas **Economies of Scale** scales **all** inputs together (long run). If an organization grows so huge and bureaucratic that unit costs start climbing again, that is called **Diseconomies of Scale**.",
              "problem": "Contrast the Law of Diminishing Returns with Economies of Scale.",
              "answer": "**Diminishing Returns** adds one variable input against a fixed input (short-run drop in marginal output); **Economies of Scale** scales all inputs together to cut long-run unit cost."
            },
            {
              "term": "Consumer Goods vs. Producer Goods (and Necessities vs. Luxuries)",
              "tag": "Goods Types",
              "meaning": "**Consumer Goods** are finished items bought directly by households to satisfy personal wants (food, clothing, home televisions). **Producer Goods** (also called **capital goods**) are machinery, tools, and equipment bought to **produce** other goods or services (lathes, substation transformers, delivery trucks). **Necessities** are essentials households buy even on tight budgets, while **Luxuries** are optional upgrades bought when spare income allows.",
              "application": "A family buying a split-type air conditioner for their bedroom buys a **consumer good**, while a data-center operator buying precision cooling chillers to keep commercial servers running buys **producer goods**.",
              "twist": "Classification depends on **intended use**, not on the physical object itself: a pickup truck used for family weekend trips is a **consumer good**, whereas the exact same truck hauling power cables for an electrical contractor is a **producer good**.",
              "problem": "Distinguish Consumer Goods from Producer Goods.",
              "answer": "**Consumer goods** directly satisfy human wants (food, home appliances); **Producer goods** are tools/machinery used to manufacture other goods."
            },
            {
              "term": "Elastic (Luxury) vs. Inelastic (Necessity) Demand",
              "tag": "Elasticity",
              "meaning": "**Price Elasticity of Demand** ($|E_d| = |\\%\\Delta Q / \\%\\Delta P|$) measures how strongly buyers react when a product's price changes. **Elastic demand** ($|E_d| > 1$, typical of luxuries or items with easy substitutes) means a price hike causes a steep percentage drop in quantity bought. **Inelastic demand** ($|E_d| < 1$, typical of necessities like electricity, water, or medicine) means buyers continue buying almost the same quantity even after a price hike.",
              "application": "Household electricity demand is **inelastic** in the short run because families still run lights and refrigerators after a tariff increase, whereas vacation airfare is **elastic**, which is why airlines run seat sales to raise total ticket revenue.",
              "twist": "Memorize the **Total-Revenue Test**: raising price makes total revenue ($P \\times Q$) **DROP** under **elastic** demand, **RISE** under **inelastic** demand, and stay **flat** under **unitary** demand ($|E_d| = 1$). On a price-versus-quantity graph, perfectly inelastic demand ($|E_d| = 0$) is a **vertical** line, while perfectly elastic demand ($|E_d| = \\infty$) is a **horizontal** line.",
              "problem": "How does Elastic demand ($|E_d| > 1$) differ from Inelastic demand ($|E_d| < 1$)?",
              "answer": "For **elastic** goods (luxuries), a price hike sharply cuts quantity demanded (revenue drops); for **inelastic** goods (necessities), quantity barely drops."
            },
            {
              "term": "Valuation Terms: Book, Market, Salvage, Scrap & Fair Value",
              "tag": "Valuation",
              "meaning": "Five everyday valuation labels have strict engineering meanings: **Book Value** is original cost minus paper accumulated depreciation ($C_0 - D_m$); **Market Value** is the cash price a willing buyer will pay a willing seller today; **Salvage Value** is expected resale value at the end of useful life while the machine is still operable; **Scrap (Junk) Value** is value strictly for raw metal or parts when no longer usable; and **Fair Value** is an impartial appraiser's estimate when no active market exists.",
              "application": "A retired 7-year-old transformer might show ₱200,000 **Book Value** on accounting books, sell in working order to a small plant for ₱350,000 (**Market or Salvage Value**), or fetch just ₱80,000 (**Scrap Value**) for its copper windings if burned out.",
              "twist": "Board exams frequently contrast **Salvage Value** (the machine can still be **used** by another buyer) against **Scrap Value** (completely unusable—sold strictly as **junk or raw metal**). Also remember that **Book Value** is only an accounting entry, NOT guaranteed resale cash!",
              "problem": "Compare Book Value, Market Value, Salvage Value, and Scrap Value.",
              "answer": "**Book** = accounting ledger value; **Market** = willing buyer/seller price today; **Salvage** = resale value if still usable; **Scrap** = junk metal value only."
            },
            {
              "term": "Bond Species: Mortgage, Debenture, Collateral Trust & Callable Bonds",
              "tag": "Bond Types",
              "meaning": "Bonds are classified by what backs the issuer's promise to repay. A **Mortgage Bond** is secured by physical real estate or plant assets. A **Debenture Bond** is **unsecured**—backed only by the issuer's general credit and earning power, with no pledged physical collateral. A **Collateral Trust Bond** is backed by financial securities (stocks or bonds of other firms) held in trust. A **Callable Bond** grants the issuer the right to buy the bond back early before maturity.",
              "application": "Power utilities issue **mortgage bonds** backed by generating stations to borrow at lower interest rates; top-rated blue-chip corporations issue **debenture bonds** on credit reputation alone; issuers attach a **callable** clause so they can refinance if market interest rates drop.",
              "twist": "Classic wording trap: **Debenture** sounds formal and secure, so students guess it carries heavy collateral—in reality, a **Debenture Bond is UNSECURED**! Also know **Registered Bonds** (the owner's name is recorded by the issuer) versus **Coupon or Bearer Bonds** (paid to whoever physically holds the certificate).",
              "problem": "Contrast a Mortgage Bond with a Debenture Bond.",
              "answer": "A **Mortgage bond** is backed by physical real-estate/equipment collateral; a **Debenture** is unsecured—backed only by the issuer's credit reputation."
            },
            {
              "term": "Financial Ratios: Current Ratio vs. Acid-Test (Quick) Ratio",
              "tag": "Liquidity",
              "meaning": "Both ratios test whether a firm can pay short-term debts due within one year (**Current Liabilities**, $CL$). The **Current Ratio** ($CA / CL$) counts every short-term asset—cash, customer receivables, and unsold inventory. The **Acid-Test (Quick) Ratio** ($(CA - \\text{Inventory}) / CL$) strips out **slow-moving inventory** (and prepaid items) to check survival using only cash and near-cash assets.",
              "application": "Banks run both liquidity checks on electrical contractors before granting credit lines: a warehouse stacked with slow-selling switchgear can make a contractor's Current Ratio look comfortable (`2.5`), while an Acid-Test Ratio of `0.7` exposes an urgent cash crunch.",
              "twist": "Because inventory is removed, the **Acid-Test Ratio is ALWAYS less than or equal to the Current Ratio**. Exams also love giving both ratios plus $CL$ so you solve backward for Inventory using $\\text{Inventory} = (\\text{Current Ratio} - \\text{Acid-Test Ratio}) \\times CL$.",
              "problem": "Why does the Acid-Test (Quick) Ratio exclude inventory from Current Assets?",
              "answer": "Inventory can take months to sell or discount in a crunch, so excluding it tests true immediate cash liquidity against short-term liabilities."
            },
            {
              "term": "Depletion vs. Depreciation & Percentage Depletion's 50% Cap",
              "tag": "Resource Tax",
              "meaning": "**Depreciation** writes off **man-made** equipment that wears out or becomes obsolete and can be replaced (motors, trucks, buildings). **Depletion** writes off **natural, non-renewable resources** physically extracted from the earth (mines, oil wells, quarries, standing timber). **Percentage Depletion** deducts a statutory percentage of **gross revenue**, strictly **capped at 50% of net taxable income** before depletion.",
              "application": "A mining company depreciates its haul trucks and ore crushers while depleting its underground ore body, calculating both Cost Depletion and Percentage Depletion each year and claiming whichever legal deduction is larger.",
              "twist": "Two favorite board-exam rules: (1) cumulative **Percentage Depletion can legally exceed the resource's original purchase cost** (unlike Depreciation or Cost Depletion), and (2) ALWAYS check the **50%-of-taxable-income ceiling**, which quietly trims the deduction whenever operating expenses are high!",
              "problem": "How does Depletion differ from Depreciation, and what caps Percentage Depletion?",
              "answer": "**Depreciation** covers wear/obsolescence of man-made assets; **Depletion** covers physical exhaustion of natural resources (mines/oil). Percentage depletion cannot exceed **50% of taxable income**."
            },
            {
              "term": "Defender vs. Challenger Rule in Replacement Analysis",
              "tag": "Replacement",
              "meaning": "When deciding whether to keep your existing machine (**Defender**) or purchase a new replacement (**Challenger**), adopt the **Outsider Viewpoint**: value the Defender at **today's realizable Market or trade-in value** (plus any immediate overhaul required to keep it running)—NEVER at its original purchase cost or accounting Book Value.",
              "application": "A diesel generator bought 6 years ago for ₱1,200,000 (carrying a Book Value of ₱480,000) that sells secondhand today for ₱300,000 enters the replacement study with a Defender First Cost of **₱300,000**, because keeping it means forfeiting ₱300,000 of cash you could collect today.",
              "twist": "The ₱180,000 drop from Book Value (₱480,000) to Market Value (₱300,000) is a **sunk cost**—NEVER add it onto the Challenger's purchase price, and NEVER use original cost or Book Value for the Defender!",
              "problem": "In replacement analysis, what cost value represents the Defender?",
              "answer": "The Defender's current **realizable market/trade-in value** today—never its original purchase cost or accounting book value."
            },
            {
              "term": "Business Organizations: Sole Proprietorship, Partnership, Corporation & Cooperative",
              "tag": "Business Forms",
              "meaning": "A **Sole Proprietorship** has **1 owner**—simple to register, keeps all profits, but carries **unlimited personal liability** for business debts. A **Partnership** has **2 or more co-owners** sharing profits and risks (general partners still carry unlimited personal liability). A **Corporation** is a separate **legal entity** owned by stockholders with **limited liability** (loss capped at amount invested) and **perpetual life**. A **Cooperative** is owned democratically by its own members under the **one member, one vote** principle to serve member needs.",
              "application": "Small motor-rewinding shops often operate as sole proprietorships; consulting engineering groups form partnerships; major generating companies incorporate to raise large capital safely; Philippine Rural Electric Cooperatives (**ECs**) serve member-consumers under the one-member, one-vote principle.",
              "twist": "Instant keyword match: **limited liability + separate legal personality + perpetual life** points to a **Corporation** (including a Securities and Exchange Commission One Person Corporation under R.A. 11232); **unlimited personal liability** points to a **Sole Proprietorship or General Partnership**; **one member, one vote** regardless of capital share points to a **Cooperative**.",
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
