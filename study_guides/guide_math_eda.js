window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-eda",
  "subject": "Mathematics",
  "code": "EDA 1 & 2",
  "title": "Engineering Data Analysis (EDA 1 & EDA 2)",
  "subtitle": "From basic chance and averages to distributions, reliability, confidence intervals, hypothesis tests, and trend lines—taught from zero.",
  "examTag": "Mathematics Reference",
  "readMinutes": 22,
  "practiceHash": "#/Mathematics/Engineering%20Data%20Analysis",
  "intro": "Engineering Data Analysis is how engineers measure uncertainty, spot patterns in test measurements, and make smart decisions from incomplete samples. This paper teaches every topic in EDA 1 (Sections 1–3) and EDA 2 (Sections 4–6) from scratch in plain words—with one clear card, solving steps, common twists, and a worked example for every single formula.",
  "sections": [
    {
      "id": "eda-prob",
      "heading": "1. Probability Rules (Measuring Chance)",
      "lead": "Probability puts a number between 0 (impossible) and 1 (guaranteed) on how likely an event is.",
      "blocks": [
        {
          "type": "concept",
          "title": "OR Rule, Complement ('At Least One'), Conditional Chance & AND Rule",
          "body": "Two simple pictures prevent almost every probability mistake: **OR** ($A \\cup B$) adds chances and subtracts any overlap so you do not double-count. **AND** ($A \\cap B$) multiplies chances—adjusting the second chance if the first event changes the odds (**conditional probability**, $P(B \\mid A)$).",
          "formulas": [
            {
              "label": "General Addition Rule (OR Rule)",
              "eq": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
              "vars": [
                [
                  "$P(A), P(B)$",
                  "probability (`0` to `1`) that event $A$ or event $B$ occurs"
                ],
                [
                  "$A \\cup B$",
                  "union: **$A$ OR $B$** (at least one of them happens)"
                ],
                [
                  "$A \\cap B$",
                  "intersection: **$A$ AND $B$** (both happen together)"
                ]
              ],
              "steps": [
                "Write down the individual chances $P(A)$ and $P(B)$.",
                "Identify the overlap chance $P(A \\cap B)$ where both happen together.",
                "Add $P(A) + P(B)$ and subtract the overlap once so it is not counted twice."
              ],
              "variations": [
                "**Mutually exclusive (disjoint) events:** They cannot happen together, so $P(A \\cap B) = 0$ and $P(A \\cup B) = P(A) + P(B)$.",
                "**Reverse-solving for the overlap:** Rearrange to $P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$ when the 'OR' chance is given.",
                "**Three events:** Add all three singles, subtract all three pairwise overlaps, and add back the triple overlap $P(A \\cap B \\cap C)$."
              ],
              "example": "A feeder has a $0.40$ chance of a voltage sag ($A$), a $0.30$ chance of a surge ($B$), and a $0.12$ chance of both together. Chance of a sag **or** surge $= 0.40 + 0.30 - 0.12 = 0.58$ ($58\\%$).",
              "trap": "Never forget to subtract the overlap when both events can occur at once—otherwise your answer can accidentally exceed `1`!"
            },
            {
              "label": "Complement Rule ('At Least One')",
              "eq": "P(\\text{at least one}) = 1 - P(\\text{none})",
              "vars": [
                [
                  "$P(\\text{at least one})$",
                  "chance that `1` or more events succeed (or happen)"
                ],
                [
                  "$P(\\text{none})$",
                  "chance that ZERO events succeed (every single one fails)"
                ]
              ],
              "steps": [
                "Spot the trigger phrase **'at least one'** (or 'one or more').",
                "Find the single opposite event: **'none'** (all trials fail, or all items are good).",
                "Multiply the independent 'none' chances together, then subtract from `1`."
              ],
              "variations": [
                "**Basic complement:** For any single event $A$, $P(A') = 1 - P(A)$.",
                "**Repeated independent trials:** If each trial has chance $q$ of failing, $P(\\text{at least one works}) = 1 - q^n$.",
                "**Finding minimum backups $n$:** Set $1 - q^n \\ge R_{\\text{target}}$, solve $q^n \\le 1 - R_{\\text{target}}$ with logs, and round $n$ **up**."
              ],
              "example": "$3$ independent backup relays each have a $0.15$ chance of failing. Chance **at least one** works $= 1 - P(\\text{all 3 fail}) = 1 - (0.15)^3 = 0.9966$ ($99.66\\%$).",
              "trap": "Never add single-relay chances together for 'at least one'—adding $0.85 + 0.85 + 0.85 = 2.55$ is impossible!"
            },
            {
              "label": "Conditional Probability (Given That B Happened)",
              "eq": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}",
              "vars": [
                [
                  "$P(A \\mid B)$",
                  "chance of $A$ happening **given that $B$ already happened**"
                ],
                [
                  "$P(A \\cap B)$",
                  "chance that BOTH $A$ and $B$ happen together"
                ],
                [
                  "$P(B)$",
                  "chance of the given condition $B$ (must be $> 0$)"
                ]
              ],
              "steps": [
                "Look for the words **'given that'**, **'if'**, or **'among those who'**—that event is $B$ and goes in the **denominator**.",
                "Find the overlap $P(A \\cap B)$ where both events happen.",
                "Divide the overlap by $P(B)$ (shrinking your universe to only cases where $B$ is true)."
              ],
              "variations": [
                "**Independent events:** Knowing $B$ changes nothing, so $P(A \\mid B) = P(A)$.",
                "**Two-way count table:** Skip decimals—just divide `count(A and B)` by `row or column total(B)`.",
                "**Direction matters:** $P(A \\mid B)$ is usually completely different from $P(B \\mid A)$."
              ],
              "example": "Using the same feeder ($P(B)=0.30$ surge, $P(A \\cap B)=0.12$ both): **given** a surge occurred, chance a sag also happened is $P(A \\mid B) = 0.12 / 0.30 = 0.40$ ($40\\%$).",
              "trap": "Two nonzero events that are **mutually exclusive** are **NEVER independent**! If $B$ happened, you know for sure $A$ did NOT ($P(A \\mid B) = 0 \\ne P(A)$)."
            },
            {
              "label": "General Multiplication Rule (AND Rule)",
              "eq": "P(A \\cap B) = P(A) \\cdot P(B \\mid A)",
              "vars": [
                [
                  "$P(A \\cap B)$",
                  "chance that BOTH $A$ and $B$ happen"
                ],
                [
                  "$P(A)$",
                  "chance the first event $A$ happens"
                ],
                [
                  "$P(B \\mid A)$",
                  "updated chance that $B$ happens **after** $A$ already occurred"
                ]
              ],
              "steps": [
                "Find the probability of the first event $P(A)$.",
                "Check whether $A$ changes the remaining pool before finding $P(B \\mid A)$.",
                "Multiply $P(A) \\times P(B \\mid A)$."
              ],
              "variations": [
                "**Independent events:** $P(B \\mid A) = P(B)$, so it simplifies to $P(A \\cap B) = P(A) \\cdot P(B)$.",
                "**Drawing without replacement:** Reduce both the matching count and the total pool by `1` on each draw.",
                "**Chain of 3 events:** Multiply step by step: $P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A \\cap B)$."
              ],
              "example": "A box holds $10$ fuses ($8$ good, $2$ blown). Draw $2$ **without replacement**: chance both are good $= (8/10) \\times (7/9) = 56/90 = 0.6222$ ($62.22\\%$).",
              "trap": "When drawing **without replacement**, forgetting to drop the denominator from `10` to `9` on the second draw is the #1 mistake."
            }
          ],
          "bullets": [
            "**Independent events:** One event does NOT affect the other's odds, so $P(A \\mid B) = P(A)$ and $P(A \\cap B) = P(A)P(B)$.",
            "**Mutually exclusive (disjoint) events:** They CANNOT happen at the same time, so $P(A \\cap B) = 0$."
          ]
        },
        {
          "type": "concept",
          "title": "Law of Total Probability & Bayes' Theorem (Working Backwards)",
          "body": "Suppose a product comes from several separate suppliers ($B_1, B_2, \\dots$). **Total Probability** adds up the overall chance of a defect ($A$) across all suppliers. **Bayes' Theorem** flips the question backwards: you found a defective unit—what is the chance it came from Supplier $B_i$?",
          "formulas": [
            {
              "label": "Law of Total Probability",
              "eq": "P(A) = \\sum_{i=1}^{k} P(A \\mid B_i)\\,P(B_i)",
              "vars": [
                [
                  "$P(A)$",
                  "overall (total) probability that outcome $A$ happens across all groups"
                ],
                [
                  "$B_1, \\dots, B_k$",
                  "separate, non-overlapping groups covering `100%` of cases (e.g., suppliers)"
                ],
                [
                  "$P(B_i)$",
                  "starting share (prior chance) of group $B_i$"
                ],
                [
                  "$P(A \\mid B_i)$",
                  "chance of outcome $A$ (e.g., defect) inside group $B_i$"
                ]
              ],
              "steps": [
                "List every separate source/group $B_i$ and confirm their shares $P(B_i)$ add up to `1`.",
                "For each group, multiply its share $P(B_i)$ by its inner rate $P(A \\mid B_i)$.",
                "Add all those branch products together to get total $P(A)$."
              ],
              "variations": [
                "**Two-branch split:** $P(A) = P(A \\mid B_1)P(B_1) + P(A \\mid B_2)P(B_2)$.",
                "**Three or more plants/machines:** Just add one product term per machine.",
                "**Reverse-solving a missing branch rate:** Given total $P(A)$, subtract the known branches and divide by the missing group's share $P(B_k)$."
              ],
              "example": "Supplier X makes $65\\%$ of transformers ($2\\%$ defective); Supplier Y makes $35\\%$ ($5\\%$ defective). Overall defect chance $P(A) = 0.65(0.02) + 0.35(0.05) = 0.0130 + 0.0175 = 0.0305$ ($3.05\\%$).",
              "trap": "Always verify the prior shares $P(B_i)$ sum to `1.00`—if one share is missing, subtract the others from `1`."
            },
            {
              "label": "Bayes' Theorem (Working Backwards)",
              "eq": "P(B_i \\mid A) = \\frac{P(A \\mid B_i)\\,P(B_i)}{\\sum_{j=1}^{k} P(A \\mid B_j)\\,P(B_j)}",
              "vars": [
                [
                  "$P(B_i \\mid A)$",
                  "updated (posterior) chance that observed outcome $A$ came from group $B_i$"
                ],
                [
                  "$P(A \\mid B_i)\\,P(B_i)$",
                  "the single winning branch (group $B_i$ AND outcome $A$)"
                ],
                [
                  "$\\sum_{j=1}^{k} P(A \\mid B_j)\\,P(B_j)$",
                  "total probability $P(A)$ across ALL groups"
                ]
              ],
              "steps": [
                "Compute every branch product $P(A \\mid B_j)P(B_j)$ just like Total Probability.",
                "Add all branch products to get the denominator $P(A)$.",
                "Put ONLY the branch for the target group $B_i$ on top and divide."
              ],
              "variations": [
                "**Sensor/medical false-positive check:** Given a positive alarm, find the chance a real fault exists using prevalence, true-positive rate, and false-alarm rate.",
                "**Given a GOOD unit ($A'$):** Replace every defect rate $p$ with its good rate $(1 - p)$ in both top and bottom.",
                "**Reverse-solving a prior share $P(B_1)$:** Set $P(B_2) = 1 - P(B_1)$, plug into the fraction, and solve linearly."
              ],
              "example": "From the same two suppliers (total defect $P(A) = 0.0305$): **given** a randomly picked transformer is defective, chance it came from Supplier Y $= (0.35 \\times 0.05)/0.0305 = 0.5738$ ($57.38\\%$).",
              "trap": "The numerator is ALWAYS one of the exact pieces already sitting inside the denominator—so your answer MUST stay between `0` and `1`."
            }
          ]
        }
      ]
    },
    {
      "id": "eda-descriptive",
      "heading": "2. Descriptive Statistics (Summarizing Data)",
      "lead": "When you collect a list of measurements, three questions tell the whole story: What is typical (center)? How scattered are they (spread)? Is the data lopsided (skewness)?",
      "blocks": [
        {
          "type": "concept",
          "title": "Measures of Center: Three Means, Median & Mode",
          "body": "Everyday 'average' is the **Arithmetic Mean**, but compounding growth and equal-distance speeds require two special means (**Geometric** and **Harmonic**). For any positive numbers, **$\\text{HM} \\le \\text{GM} \\le \\text{AM}$** always holds.",
          "formulas": [
            {
              "label": "Arithmetic Mean (Plain Average)",
              "eq": "\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}",
              "vars": [
                [
                  "$\\bar{x}$ (or $\\mu$)",
                  "Arithmetic Mean ($\\bar{x}$ for a sample, $\\mu$ for a whole population)"
                ],
                [
                  "$x_i$",
                  "each individual data measurement"
                ],
                [
                  "$n$",
                  "total number of measurements"
                ]
              ],
              "steps": [
                "Add all individual measurements $x_1 + x_2 + \\dots + x_n$.",
                "Count how many values you have ($n$).",
                "Divide the total sum by $n$."
              ],
              "variations": [
                "**Weighted or grouped mean:** Multiply each value (or class midpoint) by its weight/frequency: $\\bar{x} = \\sum w_i x_i / \\sum w_i$.",
                "**Finding a missing measurement:** Multiply the target mean by $n$ to get the required total sum, then subtract the known numbers.",
                "**Combining two groups:** Never average two averages unless group sizes are equal—compute $(n_1 \\bar{x}_1 + n_2 \\bar{x}_2)/(n_1 + n_2)$."
              ],
              "example": "Five voltage readings `[226, 228, 230, 232, 234]` sum to $1150\\text{ V}$. Divide by $n = 5$: $\\bar{x} = 1150/5 = 230.0\\text{ V}$.",
              "trap": "One huge weird value (**outlier**) pulls the arithmetic mean sharply away from the pack—switch to the **Median** when data is skewed."
            },
            {
              "label": "Geometric Mean (Compounding Growth & Ratios)",
              "eq": "\\text{GM} = (x_1 x_2 \\cdots x_n)^{1/n}",
              "vars": [
                [
                  "$\\text{GM}$",
                  "Geometric Mean (true average multiplier across compounding periods)"
                ],
                [
                  "$x_1, \\dots, x_n$",
                  "positive data values or growth multipliers (like `1.10` for `+10%`)"
                ],
                [
                  "$n$",
                  "number of values multiplied together"
                ]
              ],
              "steps": [
                "If given growth percentages (like `+10%`), first convert each to a multiplier (`1 + rate`, e.g., `1.10`).",
                "Multiply all $n$ positive numbers together.",
                "Take the $n$-th root (raise the product to the power $1/n$); subtract `1` at the end if you want a % growth rate."
              ],
              "variations": [
                "**Log shortcut for large $n$:** Compute the arithmetic mean of $\\ln x_i$, then exponentiate: $\\text{GM} = e^{(\\sum \\ln x_i)/n}$.",
                "**Two-number check:** For two numbers $a$ and $b$, $\\text{GM} = \\sqrt{ab}$ sits strictly between $\\text{HM}$ and $\\text{AM}$.",
                "**Finding a missing rate:** Raise the target $\\text{GM}$ to the $n$-th power and divide by the product of known multipliers."
              ],
              "example": "Grid demand grows $+10\\%$ in Year 1 ($1.10$) and $+21\\%$ in Year 2 ($1.21$). $\\text{GM} = (1.10 \\times 1.21)^{1/2} = 1.1537$, meaning $+15.37\\%/\\text{yr}$ average growth (NOT $+15.5\\%$!).",
              "trap": "Never plug raw percentages (like `10` and `21`) or zero/negative numbers into Geometric Mean—always use positive multipliers!"
            },
            {
              "label": "Harmonic Mean (Average Speed Over Equal Distances)",
              "eq": "\\text{HM} = \\frac{n}{\\sum_{i=1}^{n} (1/x_i)}",
              "vars": [
                [
                  "$\\text{HM}$",
                  "Harmonic Mean (true average rate when distance or work per leg is equal)"
                ],
                [
                  "$x_i$",
                  "individual positive rates or speeds"
                ],
                [
                  "$n$",
                  "number of equal legs/rates"
                ]
              ],
              "steps": [
                "Take the reciprocal $1/x_i$ of each rate.",
                "Add all those reciprocals together.",
                "Divide $n$ by that sum."
              ],
              "variations": [
                "**Two-speed shortcut:** For 2 equal-distance legs $v_1$ and $v_2$, $\\text{HM} = \\dfrac{2 v_1 v_2}{v_1 + v_2}$.",
                "**Unequal distances:** Do NOT use plain HM—use `Total Distance / Total Time` instead.",
                "**Equal times:** When each speed lasts for the same **time** (not distance), use the plain **Arithmetic Mean**!"
              ],
              "example": "A drone flies $40\\text{ km/h}$ out and $60\\text{ km/h}$ back over the exact same distance: $\\text{HM} = 2 / (1/40 + 1/60) = 48.0\\text{ km/h}$ (NOT $50\\text{ km/h}$!).",
              "trap": "Always check what is held equal: **equal distance** $\\to$ Harmonic Mean; **equal time** $\\to$ Arithmetic Mean."
            }
          ],
          "bullets": [
            "**Median:** The exact middle number after sorting smallest to largest (average of the middle two if $n$ is even). Best when extreme **outliers** distort the plain average.",
            "**Mode:** The value that appears most often (a dataset can have no mode, one mode, or multiple modes)."
          ]
        },
        {
          "type": "concept",
          "title": "Measures of Spread (Variance, SD, IQR & CV) and Skewness",
          "body": "Two meters can average the exact same $230\\text{ V}$, yet one jumps wildly while the other stays rock-steady. **Variance** averages the squared distance from the mean; **Standard Deviation** takes the square root to put units back to normal (volts, meters, etc.).",
          "formulas": [
            {
              "label": "Population Variance & Standard Deviation (All Items)",
              "eq": "\\begin{aligned} \\sigma^2 &= \\frac{\\sum (x_i - \\mu)^2}{N} \\\\ \\sigma &= \\sqrt{\\sigma^2} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma^2$",
                  "population variance (squared units, e.g., $\\text{V}^2$)"
                ],
                [
                  "$\\sigma$",
                  "population standard deviation (original units, e.g., $\\text{V}$)"
                ],
                [
                  "$x_i, \\mu$",
                  "each value and the population mean"
                ],
                [
                  "$N$",
                  "total count of ALL items in the entire population"
                ]
              ],
              "steps": [
                "Find the population mean $\\mu = (\\sum x_i)/N$.",
                "Subtract $\\mu$ from every value, square each gap $(x_i - \\mu)^2$, and add them up.",
                "Divide by $N$ to get $\\sigma^2$, then take the square root for $\\sigma$."
              ],
              "variations": [
                "**Fast shortcut:** $\\sigma^2 = \\left(\\sum x_i^2 / N\\right) - \\mu^2$ avoids subtracting decimals.",
                "**Shifting data by $+c$:** Adding a constant to every number does NOT change $\\sigma$ at all.",
                "**Scaling data by $k$:** Multiplying every number by $k$ multiplies $\\sigma$ by $|k|$ and $\\sigma^2$ by $k^2$."
              ],
              "example": "Treating `[226, 228, 230, 232, 234]` ($\\mu = 230$) as an entire lot ($N = 5$): squared gaps $= 16+4+0+4+16 = 40$, so $\\sigma^2 = 40/5 = 8.0\\text{ V}^2$ and $\\sigma = \\sqrt{8} = 2.83\\text{ V}$.",
              "trap": "Divide by $N$ ONLY when your list contains the **entire population**—for a sample subset, you MUST use $n - 1$!"
            },
            {
              "label": "Sample Variance & Standard Deviation (Bessel's Correction)",
              "eq": "\\begin{aligned} s^2 &= \\frac{\\sum (x_i - \\bar{x})^2}{n - 1} \\\\ s &= \\sqrt{s^2} \\end{aligned}",
              "vars": [
                [
                  "$s^2$",
                  "sample variance (unbiased spread estimate from a subset)"
                ],
                [
                  "$s$",
                  "sample standard deviation (same units as $x$)"
                ],
                [
                  "$x_i, \\bar{x}$",
                  "each sample value and the sample mean"
                ],
                [
                  "$n - 1$",
                  "degrees of freedom (**Bessel's correction** so small samples do not underestimate true spread)"
                ]
              ],
              "steps": [
                "Find the sample mean $\\bar{x} = (\\sum x_i)/n$.",
                "Compute every squared gap $(x_i - \\bar{x})^2$ and add them up.",
                "Divide by **$n - 1$** for $s^2$, then take the square root for $s$."
              ],
              "variations": [
                "**Calculator shortcut:** $s^2 = \\dfrac{\\sum x_i^2 - (\\sum x_i)^2 / n}{n - 1}$.",
                "**Converting between $s$ and $\\sigma$:** $s = \\sigma\\sqrt{n / (n - 1)}$ (sample SD is always slightly larger).",
                "**Finding sum of squared deviations:** Rearrange to $\\sum (x_i - \\bar{x})^2 = (n - 1)s^2$."
              ],
              "example": "For sample `[226, 228, 230, 232, 234]` ($n = 5, \\bar{x} = 230$): squared gaps sum to $40$, so $s^2 = 40/(5 - 1) = 10.0\\text{ V}^2$ and $s = \\sqrt{10} = 3.16\\text{ V}$.",
              "trap": "On a scientific calculator in STAT mode, **`Sx`** is sample $s$ (divides by $n-1$) while **`σx`** is population $\\sigma$ (divides by $N$)—never pick the wrong key!"
            },
            {
              "label": "Range & Interquartile Range (IQR)",
              "eq": "\\begin{aligned} \\text{Range} &= x_{\\max} - x_{\\min} \\\\ \\text{IQR} &= Q_3 - Q_1 \\end{aligned}",
              "vars": [
                [
                  "$\\text{Range}$",
                  "full span from lowest to highest measurement"
                ],
                [
                  "$x_{\\max}, x_{\\min}$",
                  "largest and smallest values in the list"
                ],
                [
                  "$\\text{IQR}$",
                  "Interquartile Range: spread of the **middle 50%** of data (ignores outliers)"
                ],
                [
                  "$Q_1, Q_3$",
                  "25th percentile (lower quartile) and 75th percentile (upper quartile)"
                ]
              ],
              "steps": [
                "Sort the data from smallest to largest.",
                "Subtract $x_{\\max} - x_{\\min}$ for the full Range.",
                "Find the median of the lower half ($Q_1$) and upper half ($Q_3$), then compute $\\text{IQR} = Q_3 - Q_1$."
              ],
              "variations": [
                "**Outlier test (1.5×IQR rule):** Any point below $Q_1 - 1.5\\,\\text{IQR}$ or above $Q_3 + 1.5\\,\\text{IQR}$ is flagged as an **outlier**.",
                "**Semi-interquartile range:** Equals $\\text{IQR} / 2$.",
                "**Box-and-whisker plots:** The box runs from $Q_1$ to $Q_3$, so the box width IS the IQR."
              ],
              "example": "A sorted test set has $x_{\\min}=18$, $Q_1=22$, $Q_3=30$, and $x_{\\max}=48$. $\\text{Range} = 48 - 18 = 30$, $\\text{IQR} = 30 - 22 = 8$, and upper outlier fence $= 30 + 1.5(8) = 42$—so $48$ is an outlier.",
              "trap": "Always **sort** the data smallest-to-largest before locating $Q_1$ and $Q_3$!"
            },
            {
              "label": "Coefficient of Variation (CV)",
              "eq": "\\text{CV} = \\frac{s}{\\bar{x}} \\times 100\\%",
              "vars": [
                [
                  "$\\text{CV}$",
                  "Coefficient of Variation: unitless relative spread (%)—lower means more consistent"
                ],
                [
                  "$s$",
                  "sample standard deviation (use $\\sigma$ for a population)"
                ],
                [
                  "$\\bar{x}$",
                  "sample mean (use $\\mu$ for a population)"
                ]
              ],
              "steps": [
                "Find both the standard deviation $s$ and the mean $\\bar{x}$ in the same units.",
                "Divide $s$ by $\\bar{x}$ (the units cancel cleanly).",
                "Multiply by `100%` to express relative scatter as a percentage."
              ],
              "variations": [
                "**Comparing totally different units:** Compare consistency of a voltmeter (`V`) against an ammeter (`A`)—whichever has smaller CV is steadier.",
                "**Population CV:** Replace $s/\\bar{x}$ with $\\sigma/\\mu$.",
                "**Reverse-solving allowed scatter:** Given max CV and mean, max allowed $s = (\\text{CV}/100)\\bar{x}$."
              ],
              "example": "Meter A reads $\\bar{x}=230\\text{ V}, s=4.6\\text{ V} \\implies \\text{CV} = (4.6/230)\\times 100\\% = 2.0\\%$. Meter B reads $\\bar{x}=10\\text{ A}, s=0.3\\text{ A} \\implies \\text{CV} = (0.3/10)\\times 100\\% = 3.0\\%$. Meter A is more consistent.",
              "trap": "Only use CV for positive ratio-scale data where `0` means 'none'—never use CV on Celsius temperatures or data whose mean is near `0`."
            }
          ],
          "bullets": [
            "**Skewness (lopsided shape):** **Symmetric** bell: $\\text{Mean} = \\text{Median} = \\text{Mode}$. **Right-skewed** (long tail stretching right pulls mean up): $\\text{Mean} > \\text{Median} > \\text{Mode}$. **Left-skewed** (long tail left pulls mean down): $\\text{Mean} < \\text{Median} < \\text{Mode}$."
          ]
        }
      ]
    },
    {
      "id": "eda-discrete",
      "heading": "3. Random Variables & Discrete Distributions (Counting Outcomes)",
      "lead": "A discrete random variable $X$ counts whole-number outcomes (`0, 1, 2, ...` defects or calls). Its probability table (called a **PMF** = Probability Mass Function) lists the chance $p(x)$ of each count—every $p(x) \\ge 0$ and all probabilities MUST add up to `1`.",
      "blocks": [
        {
          "type": "concept",
          "title": "Expected Value (Mean), Variance & Linear Scaling",
          "body": "**Expected value ($E[X]$)** is the long-run weighted average if you repeat an experiment thousands of times. Watch what happens when you rescale $X$ into $Y = aX + b$: shifting by $+b$ shifts the average but does **NOT** change the spread; multiplying by $a$ multiplies variance by **$a^2$**!",
          "formulas": [
            {
              "label": "Expected Value (Mean of a Discrete Random Variable)",
              "eq": "\\mu = E[X] = \\sum x \\, p(x)",
              "vars": [
                [
                  "$X$",
                  "a random numerical outcome (like number of outages today)"
                ],
                [
                  "$x$",
                  "each possible numerical value that $X$ can take"
                ],
                [
                  "$p(x)$",
                  "probability that $X$ equals exact value $x$ (all $p(x)$ sum to `1`)"
                ],
                [
                  "$E[X]$ (or $\\mu$)",
                  "expected value (long-run weighted average)"
                ]
              ],
              "steps": [
                "Check that all probabilities $p(x)$ add up to `1` (solve for any missing probability first).",
                "Multiply every outcome $x$ by its probability $p(x)$.",
                "Add all those $x \\cdot p(x)$ products together."
              ],
              "variations": [
                "**Finding a missing constant $c$:** Set $\\sum p(x) = 1$ first before computing $E[X]$.",
                "**Expected profit or risk cost:** Use signed dollar/peso values (negative for losses, positive for gains) as $x$.",
                "**Expected value of a function:** $E[g(X)] = \\sum g(x)\\,p(x)$ (e.g., $E[X^2] = \\sum x^2 p(x)$)."
              ],
              "example": "Daily feeder outages $x = 0, 1, 2$ occur with probabilities $0.5, 0.3, 0.2$. Expected outages $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$ outages/day.",
              "trap": "$E[X]$ is a long-run average—it does NOT have to be a whole number you can see on a single day!"
            },
            {
              "label": "Variance of a Discrete Random Variable",
              "eq": "\\text{Var}(X) = E[X^2] - (E[X])^2",
              "vars": [
                [
                  "$\\text{Var}(X)$ (or $\\sigma^2$)",
                  "variance (squared spread around the expected value)"
                ],
                [
                  "$E[X^2]$",
                  "weighted average of squared values: $\\sum x^2 p(x)$"
                ],
                [
                  "$E[X]$",
                  "expected value (mean $\\mu$)"
                ]
              ],
              "steps": [
                "Compute the mean $E[X] = \\sum x\\,p(x)$.",
                "Square each outcome $x$ FIRST, multiply by $p(x)$, and sum to get $E[X^2]$.",
                "Subtract $(E[X])^2$ from $E[X^2]$, and take the square root if you need $\\sigma$."
              ],
              "variations": [
                "**Definition form:** $\\text{Var}(X) = \\sum (x - \\mu)^2 p(x)$ gives the exact same answer.",
                "**Standard deviation:** $\\sigma = \\sqrt{\\text{Var}(X)}$ puts units back to normal.",
                "**Reverse-solving $E[X^2]$:** Rearrange to $E[X^2] = \\text{Var}(X) + (E[X])^2$."
              ],
              "example": "For the same outages ($E[X]=0.7$): $E[X^2] = 0^2(0.5) + 1^2(0.3) + 2^2(0.2) = 1.1$, so $\\text{Var}(X) = 1.1 - 0.7^2 = 0.61$ and $\\sigma = \\sqrt{0.61} = 0.781$.",
              "trap": "Never confuse $E[X^2]$ with $(E[X])^2$—if you get a negative variance, you swapped them or forgot to square $x$!"
            },
            {
              "label": "Linear Scaling of a Random Variable (aX + b)",
              "eq": "\\begin{aligned} E[aX + b] &= a\\,E[X] + b \\\\ \\text{Var}(aX + b) &= a^2\\,\\text{Var}(X) \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "fixed scaling multiplier (stretches or flips $X$)"
                ],
                [
                  "$b$",
                  "fixed constant shift added to $X$"
                ],
                [
                  "$E[aX + b]$",
                  "new expected value after scaling and shifting"
                ],
                [
                  "$\\text{Var}(aX + b)$",
                  "new variance (shift $b$ drops out; $a$ gets squared!)"
                ]
              ],
              "steps": [
                "Identify the multiplier $a$ and fixed shift $b$ in $Y = aX + b$.",
                "Plug $E[X]$ straight into $a\\,E[X] + b$ for the new mean.",
                "Ignore $b$ and multiply $\\text{Var}(X)$ by $a^2$ for the new variance (or multiply $\\sigma_X$ by $|a|$ for the new SD)."
              ],
              "variations": [
                "**Standard deviation rule:** $\\sigma_{aX+b} = |a|\\,\\sigma_X$ (always positive, even if $a < 0$).",
                "**Unit conversions:** For temperature $F = 1.8C + 32$, $\\mu_F = 1.8\\mu_C + 32$ while $\\sigma_F = 1.8\\sigma_C$.",
                "**Sum or difference of independent variables:** $E[X \\pm Y] = E[X] \\pm E[Y]$, while $\\text{Var}(X \\pm Y) = \\text{Var}(X) + \\text{Var}(Y)$ (variances ALWAYS add!)."
              ],
              "example": "If daily repair cost is $C = 500X + 200$ pesos where $E[X]=0.7$ and $\\text{Var}(X)=0.61$: $E[C] = 500(0.7)+200 = 550$ pesos, $\\text{Var}(C) = 500^2(0.61) = 152{,}500$, and $\\sigma_C = 390.51$ pesos.",
              "trap": "Adding $+b$ NEVER changes variance, and a minus sign in $X - Y$ STILL **adds** variances—spread never cancels out!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "The Four Standard Discrete Distributions",
          "body": "Instead of building a probability table from scratch every time, match the story to one of four classic counting patterns:",
          "formulas": [
            {
              "label": "1. Binomial Distribution (Fixed n Independent Yes/No Trials)",
              "eq": "\\begin{aligned} P(X = k) &= \\binom{n}{k} p^k (1 - p)^{n - k} \\\\ \\mu &= np, \\quad \\sigma^2 = np(1 - p) \\end{aligned}",
              "vars": [
                [
                  "$n$",
                  "fixed total number of independent trials"
                ],
                [
                  "$k$",
                  "exact number of successes you want (`0` to `n`)"
                ],
                [
                  "$p$",
                  "constant single-trial chance of success"
                ],
                [
                  "$\\binom{n}{k}$",
                  "combinations '$n$ choose $k$' $= \\dfrac{n!}{k!(n-k)!}$ (`nCr` calculator key)"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "mean and variance of the success count"
                ]
              ],
              "steps": [
                "Verify the 4 clues: fixed $n$, yes/no outcome, independent trials, constant $p$.",
                "Plug $n, k, p$ into $\\binom{n}{k} p^k (1 - p)^{n - k}$ for exact count $k$.",
                "For inequalities like $P(X \\le 2)$, add individual probabilities (or use $1 - P(\\text{complement})$)."
              ],
              "variations": [
                "**'At least one' shortcut:** $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n$.",
                "**Poisson approximation:** When $n$ is huge ($\\ge 50$) and $p$ is tiny ($\\le 0.05$), approximate with Poisson using $\\lambda = np$.",
                "**Expected value & SD:** Quickly compute $\\mu = np$ and $\\sigma = \\sqrt{np(1-p)}$ without building a table."
              ],
              "example": "Inspect $n = 5$ switches where each has $p = 0.2$ chance of being defective: $P(X = 2) = \\binom{5}{2}(0.2)^2(0.8)^3 = 10(0.04)(0.512) = 0.2048$ ($20.48\\%$), with $\\mu = 1.0$ and $\\sigma^2 = 0.8$.",
              "trap": "Only use Binomial when $p$ stays constant—if drawing from a small finite lot **without replacement**, switch to Hypergeometric!"
            },
            {
              "label": "2. Poisson Distribution (Rare Events in Fixed Time or Space)",
              "eq": "\\begin{aligned} P(X = k) &= \\frac{\\lambda^k e^{-\\lambda}}{k!} \\\\ \\mu &= \\lambda, \\quad \\sigma^2 = \\lambda \\end{aligned}",
              "vars": [
                [
                  "$\\lambda$",
                  "average number of events in your chosen time/space window"
                ],
                [
                  "$k$",
                  "exact whole-number event count (`0, 1, 2, ...`)"
                ],
                [
                  "$e$",
                  "Euler's constant ($\\approx 2.71828$)"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "mean and variance (unique trait: BOTH equal $\\lambda$!)"
                ]
              ],
              "steps": [
                "Scale the given average rate to match the question's **exact time or area window** to get $\\lambda$.",
                "Identify the target event count $k$.",
                "Compute $\\lambda^k e^{-\\lambda} / k!$ (remember $0! = 1$)."
              ],
              "variations": [
                "**Time/area scaling:** If faults average $1.5$/week, then for 2 weeks $\\lambda = 3.0$; for 1 day $\\lambda = 1.5/7$.",
                "**'At least one' event:** $P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-\\lambda}$.",
                "**Combining independent streams:** Two independent Poisson lines with rates $\\lambda_1, \\lambda_2$ combine into one Poisson with $\\lambda_{\\text{total}} = \\lambda_1 + \\lambda_2$."
              ],
              "example": "A feeder averages $1.5$ faults/week. Over **2 weeks**, $\\lambda = 1.5 \\times 2 = 3.0$. Chance of exactly $k = 2$ faults $= 3^2 e^{-3}/2! = 9(0.04979)/2 = 22.40\\%$.",
              "trap": "Always scale $\\lambda$ to the question's time/space interval BEFORE plugging into the formula—using the unscaled rate is the classic exam trap!"
            },
            {
              "label": "3. Hypergeometric Distribution (Drawing Without Replacement)",
              "eq": "P(X = k) = \\frac{\\binom{K}{k}\\binom{N - K}{n - k}}{\\binom{N}{n}}",
              "vars": [
                [
                  "$N$",
                  "total items in the finite lot or box"
                ],
                [
                  "$K$",
                  "total 'target' items (e.g., defects) inside that box"
                ],
                [
                  "$n$",
                  "sample size drawn **without replacement**"
                ],
                [
                  "$k$",
                  "number of target items you want in your sample"
                ]
              ],
              "steps": [
                "Identify population size $N$, total targets $K$, non-targets $N - K$, and sample size $n$.",
                "Count ways to pick $k$ targets from $K$ times ways to pick $n - k$ non-targets from $N - K$.",
                "Divide by total ways $\\binom{N}{n}$ to pick any $n$ items from $N$."
              ],
              "variations": [
                "**Zero defects in sample ($k = 0$):** Simplifies cleanly to $\\binom{N-K}{n} / \\binom{N}{n}$.",
                "**Expected count:** Mean is still $\\mu = n(K/N)$ (same as Binomial!).",
                "**Large-lot shortcut:** When $n < 0.05 N$, Binomial with $p = K/N$ gives nearly the same answer."
              ],
              "example": "A lot of $N = 10$ breakers contains $K = 3$ bad ones ($7$ good). Draw $n = 4$ without replacement: chance of exactly $k = 1$ bad $= \\dfrac{\\binom{3}{1}\\binom{7}{3}}{\\binom{10}{4}} = \\dfrac{3 \\times 35}{210} = 0.50$ ($50\\%$).",
              "trap": "Quick sanity check: the two upper numbers in the numerator MUST sum to $N$ ($K + (N-K) = N$) and the two lower numbers MUST sum to $n$ ($k + (n-k) = n$)."
            },
            {
              "label": "4. Geometric Distribution (Trials Until First Success)",
              "eq": "\\begin{aligned} P(X = k) &= (1 - p)^{k - 1} p \\\\ \\mu &= \\frac{1}{p}, \\quad \\sigma^2 = \\frac{1 - p}{p^2} \\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "which trial gives your **very first** success (`1, 2, 3, ...`)"
                ],
                [
                  "$p$",
                  "constant single-trial chance of success"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "average number of trials needed ($1/p$) and its variance"
                ]
              ],
              "steps": [
                "Confirm you are repeating independent trials until the **first** success occurs.",
                "You need $k - 1$ failures in a row, followed by `1` success on trial $k$.",
                "Compute $(1 - p)^{k - 1} p$."
              ],
              "variations": [
                "**More than $k$ tries needed:** $P(X > k) = (1 - p)^k$ (just $k$ straight failures!).",
                "**Memoryless property:** Failing the first $5$ tries does not change the odds of succeeding on the next try.",
                "**Reverse-solving $p$:** If it takes $\\mu$ tries on average, then single-try chance $p = 1/\\mu$."
              ],
              "example": "A generator starter ignites with $p = 0.25$ on each push. Chance the first ignition happens on the 3rd try $= (0.75)^2(0.25) = 0.1406$ ($14.06\\%$), and average tries needed $\\mu = 1/0.25 = 4$.",
              "trap": "Check wording carefully: `k` here counts **total trials including the success** (starts at `1`), NOT failures before success (starts at `0`)."
            }
          ]
        }
      ]
    },
    {
      "id": "eda-continuous",
      "heading": "4. Continuous Distributions (Measuring Smooth Values — EDA 2)",
      "lead": "Measurements like voltage, weight, or waiting time can take any decimal value—not just whole numbers. For smooth curves (**PDF** = Probability Density Function), probability is the **area under the curve** between two numbers.",
      "blocks": [
        {
          "type": "concept",
          "title": "PDF, CDF & The Three Core Continuous Distributions",
          "body": "Total area under any valid **PDF** $f(x)$ is `1` ($\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$), and the **CDF** (Cumulative Distribution Function, $F(x)$) gives total area to the left of $x$, so $P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a)$. Because a single exact dot has zero width, **$P(X = c) = 0$** (so $<$ and $\\le$ give identical probabilities!).",
          "formulas": [
            {
              "label": "1. Continuous Uniform Distribution on [a, b]",
              "eq": "\\begin{aligned} f(x) &= \\frac{1}{b - a}, \\quad P(c \\le X \\le d) = \\frac{d - c}{b - a} \\\\ \\mu &= \\frac{a + b}{2}, \\quad \\sigma^2 = \\frac{(b - a)^2}{12} \\end{aligned}",
              "vars": [
                [
                  "$a, b$",
                  "lower and upper endpoints of the flat interval"
                ],
                [
                  "$f(x)$",
                  "constant rectangle height between $a$ and $b$ (`0` outside)"
                ],
                [
                  "$c, d$",
                  "sub-interval endpoints inside $[a, b]$"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "midpoint average and variance of the uniform spread"
                ]
              ],
              "steps": [
                "Identify the full range $[a, b]$ and total width $b - a$.",
                "For any target slice $[c, d]$ inside $[a, b]$, divide slice width $(d - c)$ by full width $(b - a)$.",
                "Use midpoint $(a+b)/2$ for mean and $(b-a)^2/12$ for variance."
              ],
              "variations": [
                "**Left-tail CDF:** $P(X \\le x) = F(x) = (x - a)/(b - a)$ for $a \\le x \\le b$.",
                "**Finding a percentile $x_p$:** Set $(x_p - a)/(b - a) = p \\implies x_p = a + p(b - a)$.",
                "**Slice extends outside $[a, b]$:** Trim $c$ up to $a$ or $d$ down to $b$ first—zero area exists outside $[a, b]$."
              ],
              "example": "Waiting time is uniform on $[0, 12]\\text{ min}$. Chance of waiting between $3$ and $9\\text{ min}$ $= (9 - 3)/(12 - 0) = 0.50$ ($50\\%$), with $\\mu = 6\\text{ min}$ and $\\sigma^2 = 12^2/12 = 12\\text{ min}^2$.",
              "trap": "Do NOT divide by `12` to get standard deviation $\\sigma$—remember to take the square root: $\\sigma = (b - a)/\\sqrt{12}$!"
            },
            {
              "label": "2. Normal Distribution (Bell Curve) Z-Score",
              "eq": "Z = \\frac{X - \\mu}{\\sigma}",
              "vars": [
                [
                  "$Z$",
                  "standard Z-score: how many standard deviations $X$ sits above or below $\\mu$"
                ],
                [
                  "$X$",
                  "raw measurement on the original scale"
                ],
                [
                  "$\\mu$",
                  "mean (exact center peak of the bell curve)"
                ],
                [
                  "$\\sigma$",
                  "standard deviation (width of the bell curve)"
                ]
              ],
              "steps": [
                "Convert each raw boundary $X$ into its Z-score using $Z = (X - \\mu)/\\sigma$.",
                "Look up the left-tail area $\\Phi(Z)$ in the standard Normal Z-table (or use the Empirical Rule for $Z = \\pm 1, \\pm 2, \\pm 3$).",
                "For 'less than', use $\\Phi(Z)$; for 'greater than', use $1 - \\Phi(Z)$; for 'between', subtract $\\Phi(Z_2) - \\Phi(Z_1)$."
              ],
              "variations": [
                "**Reverse-solving $X$ from a percentile:** Look up $Z$ for the target probability, then solve $X = \\mu + Z\\sigma$.",
                "**Empirical Rule (68–95–99.7):** About **$68.27\\%$** lies within $\\mu \\pm 1\\sigma$, **$95.45\\%$** within $\\mu \\pm 2\\sigma$, and **$99.73\\%$** within $\\mu \\pm 3\\sigma$.",
                "**Symmetry shortcut:** $\\Phi(-z) = 1 - \\Phi(z)$ because the bell curve is a mirror image around `0`."
              ],
              "example": "Resistors have $\\mu = 100\\,\\Omega, \\sigma = 5\\,\\Omega$. For $X = 110\\,\\Omega$, $Z = (110 - 100)/5 = +2.0$. From the standard Normal curve, only $2.28\\%$ of resistors exceed $110\\,\\Omega$.",
              "trap": "Check whether your exam's Z-table lists area from $-\\infty$ to $Z$ (total left tail) or from $0$ to $Z$ (half-bell from center)!"
            },
            {
              "label": "3. Exponential Distribution, Reliability & MTBF",
              "eq": "\\begin{aligned} f(t) &= \\lambda e^{-\\lambda t}, \\quad R(t) = P(T > t) = e^{-\\lambda t} \\\\ \\text{MTBF} &= \\mu = \\frac{1}{\\lambda}, \\quad \\sigma^2 = \\frac{1}{\\lambda^2} \\end{aligned}",
              "vars": [
                [
                  "$t$",
                  "elapsed operating or waiting time ($t \\ge 0$)"
                ],
                [
                  "$\\lambda$",
                  "constant failure or event rate (e.g., failures per hour)"
                ],
                [
                  "$R(t)$",
                  "**Reliability**: chance a component survives **longer** than time $t$"
                ],
                [
                  "$\\text{MTBF}$",
                  "**Mean Time Between Failures**: average lifetime ($= 1/\\lambda$)"
                ],
                [
                  "$\\sigma^2$",
                  "variance of lifetime ($= 1/\\lambda^2$, so $\\sigma = \\mu = 1/\\lambda$!)"
                ]
              ],
              "steps": [
                "Convert MTBF to failure rate $\\lambda = 1/\\text{MTBF}$ (or match units of $\\lambda$ and $t$).",
                "For survival beyond time $t$ ('lasts at least $t$'), compute $R(t) = e^{-\\lambda t}$.",
                "For failure before time $t$ ('fails within $t$'), compute $F(t) = 1 - e^{-\\lambda t}$."
              ],
              "variations": [
                "**Reverse-solving warranty time $t$:** Given target reliability $R$, solve $t = -\\ln(R)/\\lambda$.",
                "**Memoryless property:** $P(T > s + t \\mid T > s) = e^{-\\lambda t}$—a working part has the exact same future odds as a brand-new part (no wear-out).",
                "**Series system of $n$ parts:** Failure rates simply add: $\\lambda_{\\text{sys}} = \\lambda_1 + \\dots + \\lambda_n$, so $R_{\\text{sys}}(t) = e^{-\\lambda_{\\text{sys}} t}$."
              ],
              "example": "A relay has constant failure rate $\\lambda = 0.002/\\text{hr}$ ($\\text{MTBF} = 1/0.002 = 500\\text{ hr}$). Chance it survives past $100\\text{ hr}$: $R(100) = e^{-0.002(100)} = 0.8187$ ($81.87\\%$).",
              "trap": "Always match units of $\\lambda$ and $t$ (e.g., both in hours), and check whether the question asks for **survival** ($e^{-\\lambda t}$) or **failure** ($1 - e^{-\\lambda t}$)!"
            }
          ]
        }
      ]
    },
    {
      "id": "eda-inference",
      "heading": "5. Sampling, Confidence Intervals & Hypothesis Testing (EDA 2)",
      "lead": "You rarely test every light bulb a factory makes—you test a small sample ($n$) and use these tools to judge the whole factory.",
      "blocks": [
        {
          "type": "concept",
          "title": "Central Limit Theorem (CLT) & Confidence Intervals",
          "body": "If you repeatedly take random samples of size $n$ and compute each sample's average ($\\bar{X}$), the **Central Limit Theorem** guarantees that for large samples ($n \\ge 30$), those sample averages form a clean **Normal bell curve** centered at true mean $\\mu$—even if individual readings were skewed! A **Confidence Interval** gives a 'plus-or-minus' range likely to contain true mean $\\mu$.",
          "formulas": [
            {
              "label": "Central Limit Theorem — Standard Error of Sample Mean",
              "eq": "\\begin{aligned} \\sigma_{\\bar{X}} &= \\frac{\\sigma}{\\sqrt{n}} \\\\ Z &= \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma_{\\bar{X}}$",
                  "**Standard Error**: how much sample averages wobble around $\\mu$"
                ],
                [
                  "$\\sigma$",
                  "population standard deviation of individual items"
                ],
                [
                  "$n$",
                  "sample size (how many items are averaged together)"
                ],
                [
                  "$\\bar{X}, \\mu$",
                  "observed sample average and true population mean"
                ]
              ],
              "steps": [
                "Check whether the question is about **one item** ($X$) or a **sample average** ($\\bar{X}$ of $n$ items).",
                "Compute the Standard Error $\\sigma_{\\bar{X}} = \\sigma / \\sqrt{n}$.",
                "Divide $(\\bar{X} - \\mu)$ by $\\sigma_{\\bar{X}}$ to get $Z$, then look up the Normal probability."
              ],
              "variations": [
                "**Cutting error in half:** Because of $\\sqrt{n}$, cutting Standard Error in half requires **$4\\times$ as many samples**!",
                "**Finite population ($n > 0.05 N$):** Multiply Standard Error by the correction factor $\\sqrt{(N - n)/(N - 1)}$.",
                "**Sample proportion $\\hat{p}$:** Standard Error is $\\sqrt{p(1 - p)/n}$."
              ],
              "example": "Population voltage has $\\mu = 230\\text{ V}, \\sigma = 10\\text{ V}$. For a sample of $n = 25$ readings, Standard Error drops to $\\sigma_{\\bar{X}} = 10/\\sqrt{25} = 2.0\\text{ V}$. A sample mean of $234\\text{ V}$ has $Z = (234 - 230)/2.0 = +2.0$.",
              "trap": "Never forget the $\\sqrt{n}$ when the question asks about the **mean of a sample**—dividing by $\\sigma$ alone only applies to a single measurement!"
            },
            {
              "label": "Z Confidence Interval (Known σ or Large Sample n ≥ 30)",
              "eq": "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
              "vars": [
                [
                  "$\\bar{x}$",
                  "sample mean (center of your interval)"
                ],
                [
                  "$z_{\\alpha/2}$",
                  "bell-curve multiplier: **90% $\\to 1.645$**, **95% $\\to 1.96$**, **99% $\\to 2.576$**"
                ],
                [
                  "$\\sigma$",
                  "known population SD (or sample $s$ when $n \\ge 30$)"
                ],
                [
                  "$n$",
                  "sample size"
                ]
              ],
              "steps": [
                "Pick $z_{\\alpha/2}$ for your confidence level (`1.645` for 90%, `1.96` for 95%, `2.576` for 99%).",
                "Compute the Margin of Error $E = z_{\\alpha/2} (\\sigma / \\sqrt{n})$.",
                "Build the interval $[\\bar{x} - E,\\; \\bar{x} + E]$."
              ],
              "variations": [
                "**Required sample size $n$ for target margin $E$:** Solve $n = \\left(z_{\\alpha/2}\\,\\sigma / E\\right)^2$ and ALWAYS round **up** to the next whole number.",
                "**Width drivers:** Raising confidence (e.g., 95% $\\to$ 99%) makes the interval **wider**; increasing $n$ makes it **narrower**.",
                "**Large sample with unknown $\\sigma$ ($n \\ge 30$):** Substitute sample $s$ in place of $\\sigma$."
              ],
              "example": "$n = 36$ cable samples give $\\bar{x} = 50.0\\text{ m}$ with known $\\sigma = 3.0\\text{ m}$. For a $95\\%$ CI ($z = 1.96$), $E = 1.96(3.0/\\sqrt{36}) = 0.98\\text{ m}$, giving $[49.02,\\; 50.98]\\text{ m}$.",
              "trap": "A 95% CI splits $\\alpha = 0.05$ into **two tails** ($0.025$ each), giving $z = 1.96$—NOT the one-tail value $1.645$!"
            },
            {
              "label": "Student's t Confidence Interval (Unknown σ and Small Sample n < 30)",
              "eq": "\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\frac{s}{\\sqrt{n}}",
              "vars": [
                [
                  "$\\bar{x}, s$",
                  "sample mean and sample standard deviation"
                ],
                [
                  "$n$",
                  "small sample size ($n < 30$)"
                ],
                [
                  "$t_{\\alpha/2,\\,n-1}$",
                  "Student's $t$ multiplier (wider than $z$) using degrees of freedom $df = n - 1$"
                ]
              ],
              "steps": [
                "Confirm $\\sigma$ is unknown AND $n < 30$ (data roughly bell-shaped).",
                "Compute degrees of freedom $df = n - 1$ and read $t_{\\alpha/2,\\,df}$ from the $t$-table.",
                "Calculate $E = t_{\\alpha/2,\\,n-1}(s/\\sqrt{n})$ and form $[\\bar{x} - E,\\; \\bar{x} + E]$."
              ],
              "variations": [
                "**Choosing $Z$ vs. $t$:** Known $\\sigma$ or $n \\ge 30$ $\\to$ **$Z$-interval**; unknown $\\sigma$ AND $n < 30$ $\\to$ **$t$-interval**.",
                "**Approaching Normal:** As $n$ grows large, $t_{\\alpha/2,\\,n-1}$ shrinks down toward $z_{\\alpha/2}$.",
                "**Reverse-solving sample SD $s$:** Given interval half-width $E$, $s = E\\sqrt{n}/t_{\\alpha/2,\\,n-1}$."
              ],
              "example": "$n = 16$ batteries give $\\bar{x} = 12.4\\text{ V}, s = 0.8\\text{ V}$. For $95\\%$ CI with $df = 15$, $t_{0.025, 15} = 2.131$, so $E = 2.131(0.8/\\sqrt{16}) = 0.426\\text{ V}$ and CI $= [11.97,\\; 12.83]\\text{ V}$.",
              "trap": "Always look up $df = n - 1$ in the $t$-table, NEVER $n$!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Hypothesis Test Statistic & Decision Rules",
          "body": "A hypothesis test checks whether sample evidence is strong enough to overturn a default claim ($H_0: \\mu = \\mu_0$). You measure how many Standard Errors your sample mean sits away from $\\mu_0$, then compare against a cutoff set by significance level $\\alpha$.",
          "formulas": [
            {
              "label": "One-Sample Hypothesis Test Statistic (Z-Test & t-Test)",
              "eq": "\\begin{aligned} Z_0 &= \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} \\\\ t_0 &= \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\quad (df = n - 1) \\end{aligned}",
              "vars": [
                [
                  "$Z_0, t_0$",
                  "test statistic (how many Standard Errors $\\bar{x}$ sits from claimed $\\mu_0$)"
                ],
                [
                  "$\\bar{x}$",
                  "observed sample mean"
                ],
                [
                  "$\\mu_0$",
                  "claimed population mean under null hypothesis $H_0$"
                ],
                [
                  "$\\sigma, s$",
                  "known population SD (use $Z_0$) or sample SD when $n < 30$ (use $t_0$)"
                ],
                [
                  "$n, df$",
                  "sample size and degrees of freedom ($df = n - 1$)"
                ]
              ],
              "steps": [
                "State null $H_0: \\mu = \\mu_0$ and alternative $H_1$ (`≠` two-tailed, `>` right-tailed, or `<` left-tailed).",
                "Pick $Z_0$ (known $\\sigma$ or $n \\ge 30$) or $t_0$ (unknown $\\sigma$ and $n < 30$) and calculate its value.",
                "Compare against the critical value at $\\alpha$ (or check **$p\\text{-value} < \\alpha$**): if more extreme, **reject $H_0$**."
              ],
              "variations": [
                "**Two-tailed vs. one-tailed at $\\alpha = 0.05$:** Two-tailed rejects if $|Z_0| > 1.96$; one-tailed rejects if $Z_0 > 1.645$ (right) or $Z_0 < -1.645$ (left).",
                "**Type I / Type II errors & Power:** Type I ($\\alpha$) = false alarm; Type II ($\\beta$) = missed catch; **Power $= 1 - \\beta$** = chance of catching a real shift.",
                "**Other test families:** Use **Chi-square ($\\chi^2$)** for variance or category counts, and **ANOVA ($F$-test)** for comparing **3 or more** group averages."
              ],
              "example": "Claim is $\\mu_0 = 230\\text{ V}$ with known $\\sigma = 10\\text{ V}$. A sample of $n = 25$ gives $\\bar{x} = 235\\text{ V}$: $Z_0 = (235 - 230)/(10/\\sqrt{25}) = +2.50$. Since $|2.50| > 1.96$, **reject $H_0$** at $\\alpha = 0.05$.",
              "trap": "'Fail to reject $H_0$' does NOT prove $H_0$ is true—it only means your sample did not supply enough proof to overturn it."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Hypothesis Testing: Making a Yes/No Decision From Data",
          "headers": [
            "Term",
            "Plain-English Meaning"
          ],
          "rows": [
            [
              "**$H_0$ (Null) vs. $H_1$ (Alternative)**",
              "$H_0$ is the default 'nothing changed / status quo' claim (always has `=`). $H_1$ is the new claim you are testing (either one-sided `>`/`<` or two-sided `≠`)."
            ],
            [
              "**Decision Rule ($p$-value vs. $\\alpha$)**",
              "The **$p$-value** is the chance of seeing data this extreme if $H_0$ were true. If **$p\\text{-value} < \\alpha$** (the cutoff risk, usually `0.05`), **reject $H_0$**."
            ],
            [
              "**Type I Error ($\\alpha$)**",
              "Rejecting $H_0$ when $H_0$ was actually **TRUE** (a **false alarm** / false positive)."
            ],
            [
              "**Type II Error ($\\beta$) & Power**",
              "Failing to reject $H_0$ when $H_0$ was actually **FALSE** (a **missed catch** / false negative). **Power $= 1 - \\beta$** = chance of correctly catching a real effect."
            ],
            [
              "**Choosing the Test**",
              "**$Z$-test:** known $\\sigma$ or $n \\ge 30$. **$t$-test:** unknown $\\sigma$, $n < 30$. **Chi-square ($\\chi^2$):** variance, goodness-of-fit, or category independence. **ANOVA ($F$-test):** comparing **3 or more** group averages at once!"
            ]
          ]
        }
      ]
    },
    {
      "id": "eda-regression",
      "heading": "6. Linear Regression & Correlation (Fitting a Straight Trend Line — EDA 2)",
      "lead": "When you plot pairs of measurements $(x, y)$ (like temperature vs. power demand), regression draws the single best straight line through the cloud of dots.",
      "blocks": [
        {
          "type": "concept",
          "title": "Least-Squares Line, Correlation ($r$) & $r^2$",
          "body": "**Least-Squares Regression** picks slope $b$ and intercept $a$ to make the sum of squared vertical misses $\\sum (y_i - \\hat{y}_i)^2$ as small as mathematically possible. The line ALWAYS passes through the average point $(\\bar{x}, \\bar{y})$.",
          "formulas": [
            {
              "label": "Least-Squares Straight Line (Slope b & Intercept a)",
              "eq": "\\begin{aligned} \\hat{y} &= a + bx \\\\ b &= \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2} \\\\ a &= \\bar{y} - b\\bar{x} \\end{aligned}",
              "vars": [
                [
                  "$\\hat{y}$",
                  "predicted value of $y$ lying on the straight trend line"
                ],
                [
                  "$b$",
                  "slope: how much $\\hat{y}$ rises (or falls) for each $+1$ step in $x$"
                ],
                [
                  "$a$",
                  "$y$-intercept: predicted value of $y$ when $x = 0$"
                ],
                [
                  "$n$",
                  "number of $(x, y)$ data pairs"
                ],
                [
                  "$\\bar{x}, \\bar{y}$",
                  "averages of all $x$-values and all $y$-values"
                ]
              ],
              "steps": [
                "Make a quick table and sum five totals: $n$, $\\sum x$, $\\sum y$, $\\sum xy$, and $\\sum x^2$.",
                "Plug those sums into the slope formula $b$ first.",
                "Compute the intercept $a = \\bar{y} - b\\bar{x}$, then write $\\hat{y} = a + bx$ to predict new $y$-values."
              ],
              "variations": [
                "**Residual (prediction miss):** For any measured point, residual $e_i = y_i - \\hat{y}_i$ (all residuals always add up to `0`).",
                "**Always hits the centroid:** Plugging $x = \\bar{x}$ into $\\hat{y} = a + bx$ ALWAYS returns exact $\\bar{y}$.",
                "**Predicting $x$ from $y$:** Simply rearrange $x = (\\hat{y} - a)/b$ only when $y$ is measured from $x$."
              ],
              "example": "Pairs $(1,2), (2,3), (3,5), (4,6)$ ($n=4$): $\\sum x=10, \\sum y=16, \\sum xy=47, \\sum x^2=30$. Slope $b = \\frac{4(47)-10(16)}{4(30)-10^2} = \\frac{28}{20} = 1.4$, intercept $a = 4.0 - 1.4(2.5) = 0.5 \\implies \\hat{y} = 0.5 + 1.4x$ (at $x=3$, $\\hat{y} = 4.7$).",
              "trap": "Never **extrapolate** far outside your measured $x$ range—real engineering curves often bend sharply beyond the test data!"
            },
            {
              "label": "Pearson Correlation (r) & Coefficient of Determination (r²)",
              "eq": "\\begin{aligned} r &= \\frac{S_{xy}}{\\sqrt{S_{xx}\\,S_{yy}}}, \\quad r^2 = (r)^2 \\\\ S_{xy} &= n\\sum xy - (\\sum x)(\\sum y) \\\\ S_{xx} &= n\\sum x^2 - (\\sum x)^2, \\quad S_{yy} = n\\sum y^2 - (\\sum y)^2 \\end{aligned}",
              "vars": [
                [
                  "$r$",
                  "**Pearson Correlation** (`-1` to `+1`): tightness around a **straight line** (`+1` perfect uphill, `-1` perfect downhill, `0` no straight-line link)"
                ],
                [
                  "$r^2$",
                  "**Coefficient of Determination** (`0` to `1`, or `0%` to `100%`): share of $y$'s variation explained by $x$"
                ],
                [
                  "$S_{xy}, S_{xx}, S_{yy}$",
                  "scaled cross-product and sum-of-squares totals from your data table"
                ],
                [
                  "$n$",
                  "number of $(x, y)$ data pairs"
                ]
              ],
              "steps": [
                "Compute $S_{xy}$ and $S_{xx}$ (the exact same top and bottom you already used for slope $b$!).",
                "Add one extra total $\\sum y^2$ to compute $S_{yy} = n\\sum y^2 - (\\sum y)^2$.",
                "Divide $S_{xy}$ by $\\sqrt{S_{xx} S_{yy}}$ for $r$, then square $r$ to get $r^2$."
              ],
              "variations": [
                "**Fast link to slope $b$:** $r = b\\,(s_x / s_y)$, so $r$ and slope $b$ ALWAYS have the exact same `+` or `-` sign!",
                "**Negative correlation:** If $r = -0.90$, the line goes downhill strongly, and $r^2 = (-0.90)^2 = 0.81$ ($81\\%$ explained).",
                "**Check bounds:** If $|r| > 1$, there is an arithmetic mistake in your sums!"
              ],
              "example": "Using the same 4 pairs ($\\sum y^2 = 74$): $S_{xy} = 28$, $S_{xx} = 20$, $S_{yy} = 4(74) - 16^2 = 40$. Thus $r = 28/\\sqrt{20 \\times 40} = 0.9899$, and $r^2 = 98.0\\%$ of $y$'s variation is explained by the line.",
              "trap": "$r = 0$ ONLY means no **straight-line** trend—$x$ and $y$ could still follow a perfect U-shaped curve! And strong correlation never proves cause-and-effect."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "REE Math board exams love conceptual questions that test whether you truly understand what charts, probability rules, and statistical numbers mean—not just how to plug numbers into formulas.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "10 High-Yield EDA Concepts, Chart Rules & Board-Exam Traps",
          "items": [
            {
              "term": "Scatter Plot vs. Bar Graph vs. Histogram",
              "tag": "Apr 2025 Board",
              "meaning": "A **scatter plot** plots $(x, y)$ pairs as dots to reveal **correlation** (how two continuous variables move together). A **bar graph** compares separate named categories using bars with gaps between them. A **histogram** slices ONE continuous variable into touching number bins (no gaps) to display its distribution shape.",
              "application": "In circuit design and lab testing (featured on the **April 2025 REE Math Board Exam**), plotting **input voltage ($V$)** against **output current ($I$)** on a **scatter plot** immediately shows whether the circuit behaves linearly (Ohm's law) or saturates—whereas a bar graph compares defect totals across different component brands, and a histogram checks how a batch of $100\\,\\Omega$ resistors clusters around its target.",
              "twist": "When a board question asks which chart reveals the **correlation between two continuous measurements** (like input voltage and output current), ALWAYS pick **scatter plot**—bar graphs are for categorical/grouped data, and histograms show only a single variable!"
            },
            {
              "term": "Skewness Order: Mean vs. Median vs. Mode",
              "tag": "Shape & Skew",
              "meaning": "Skewness names which side has the **long thin tail**, NOT where the tall peak sits. Think of the mean as a balance point pulled by extreme values (an everyday analogy for the arithmetic average): in a **right-skewed (positively skewed)** curve, a few huge highs drag the mean up so **$\\text{Mean} > \\text{Median} > \\text{Mode}$**; in a **left-skewed (negatively skewed)** curve, a few low outliers drag the mean down so **$\\text{Mean} < \\text{Median} < \\text{Mode}$**.",
              "application": "Power-outage restoration times after a storm are almost always **right-skewed** (most customers get power back in 1–2 hours, while a few damaged poles take days), so utilities track the **median** alongside the mean to avoid giving a distorted picture of a typical wait.",
              "twist": "Never judge skewness by where the big hump sits! Memorize the rule: **Mean chases the tail**, Mode stays at the peak, and Median always sits between them."
            },
            {
              "term": "Sample Variance ($n - 1$, Bessel's Correction) vs. Population Variance ($N$)",
              "tag": "Variance Trap",
              "meaning": "Population variance divides by $N$ because you measured every single item and know the exact true mean $\\mu$. Sample variance divides by **$n - 1$** (**Bessel's correction**, the degrees of freedom) because measuring scatter around your sample's own average $\\bar{x}$ automatically looks slightly too tight—dividing by $n - 1$ corrects that bias so $s^2$ is an unbiased estimate of true $\\sigma^2$.",
              "application": "When a quality engineer pulls $n = 8$ insulation coupons from a warehouse of $10{,}000$ cables, dividing by $n - 1 = 7$ prevents underestimating the true failure spread of the entire warehouse lot.",
              "twist": "In calculator STAT mode, **`Sx`** divides by $n - 1$ (sample) while **`σx`** divides by $N$ (population). Unless the problem states your list IS the entire population, ALWAYS pick **`Sx`**—and notice $s > \\sigma$ for the exact same numbers!"
            },
            {
              "term": "Mutually Exclusive vs. Independent Events",
              "tag": "Probability Trap",
              "meaning": "**Mutually exclusive (disjoint)** means two events can **never happen at the same time**, so $P(A \\cap B) = 0$. **Independent** means knowing one happened does **not change** the other's probability, so $P(A \\cap B) = P(A)P(B)$. Because $P(A)P(B) > 0$ whenever both events are possible, **two nonzero-probability events CANNOT be both mutually exclusive and independent!**",
              "application": "A single breaker cannot be both **open** and **closed** at the same instant (**mutually exclusive**—knowing it is open guarantees it is NOT closed, making them completely dependent). By contrast, two independent backup generators fed by separate fuel tanks can be modeled as **independent**.",
              "twist": "Board exam concept questions love treating these two terms as synonyms. Keep the instant check ready: if $P(A) > 0$ and $P(B) > 0$, mutually exclusive $\\implies$ **dependent**, NEVER independent!"
            },
            {
              "term": "Picking the Right Discrete Distribution: Binomial vs. Poisson vs. Hypergeometric vs. Geometric",
              "tag": "Model Selection",
              "meaning": "Match the word problem to four simple clues: **Binomial** counts successes in a fixed number $n$ of independent yes/no trials (with replacement); **Hypergeometric** counts successes drawn **without replacement** from a small finite batch; **Poisson** counts random arrivals over a continuous span of time, length, or area (no fixed $n$); **Geometric** counts how many trials until the **very first success**.",
              "application": "Testing $10$ breakers pulled from a huge production run $\\to$ **Binomial**; drawing $4$ fuses out of a box of $10$ without putting them back $\\to$ **Hypergeometric**; counting lightning strikes per kilometer of line per year $\\to$ **Poisson**; counting start attempts until an engine first fires $\\to$ **Geometric**.",
              "twist": "Watch the two favorite exam swaps: drawing **without replacement** from a small finite lot breaks Binomial independence $\\to$ use **Hypergeometric**; any rate like '2 faults per week' over time/space has no trial count $n$ $\\to$ ALWAYS **Poisson** (and remember to scale $\\lambda$ if the time window changes!)."
            },
            {
              "term": "Central Limit Theorem (CLT)",
              "tag": "Sampling Theory",
              "meaning": "Even when individual raw measurements follow a skewed, flat, or weird non-Normal shape, the **sample averages ($\\bar{x}$)** taken from repeated random samples of size $n$ cluster into a **Normal (bell-shaped) curve** centered at true mean $\\mu$ with spread $\\sigma/\\sqrt{n}$—usually closely Normal once **$n \\ge 30$**.",
              "application": "Individual household electricity bills are heavily right-skewed (small studios versus large mansions), yet a utility averaging $n = 40$ bills per feeder can validly apply Normal $Z$-intervals and $Z$-tests to forecast feeder revenue.",
              "twist": "The CLT turns the distribution of the **sample mean $\\bar{x}$** into a bell curve—it does **NOT** make the raw individual measurements Normal! Taking $n = 100$ skewed readings still leaves you with $100$ skewed dots."
            },
            {
              "term": "Type I Error ($\\alpha$), Type II Error ($\\beta$) & Statistical Power ($1 - \\beta$)",
              "tag": "Hypothesis Tests",
              "meaning": "**Type I error ($\\alpha$)** is a **false alarm**—rejecting a true null hypothesis $H_0$ (tripping a healthy feeder). **Type II error ($\\beta$)** is a **missed fault**—failing to reject a false $H_0$ (letting a real defect slip through). **Statistical Power ($1 - \\beta$)** is the chance of correctly detecting a real shift or fault when one truly exists.",
              "application": "In factory quality control and protective relaying, making the trip cutoff ultra-strict reduces nuisance false alarms (smaller $\\alpha$) **but** makes it easier to miss a genuine subtle fault (larger $\\beta$, lower power). Collecting a larger sample size $n$ is the reliable way to cut **both** $\\alpha$ and $\\beta$ together.",
              "twist": "Keep the labels straight: $\\alpha =$ **false positive** (rejecting true $H_0$), $\\beta =$ **false negative** (keeping false $H_0$), and **Power $= 1 - \\beta$** (NOT $1 - \\alpha$!)."
            },
            {
              "term": "What a $p$-Value Actually Means",
              "tag": "p-Value Trap",
              "meaning": "A **$p$-value** is the probability of observing sample results at least as extreme as yours **assuming the null hypothesis $H_0$ is true**—symbolically, $P(\\text{data this extreme} \\mid H_0\\text{ true})$. When $p < \\alpha$, the data would be so unlikely under $H_0$ that you reject $H_0$.",
              "application": "If a cable tensile test gives $p = 0.015$ at $\\alpha = 0.05$, it tells the engineer that if the supplier still met strength spec ($H_0$), random test luck would produce a drop this big only `1.5%` of the time—strong enough evidence to reject the lot.",
              "twist": "The #1 statistics misconception: a $p$-value is **NOT** the probability that $H_0$ is true ($P(H_0 \\mid \\text{data})$), and a tiny $p$-value does **NOT** prove a big real-world effect—with a huge sample, even a meaningless `0.02 V` drift can give $p < 0.001$!"
            },
            {
              "term": "Correlation ($r$) vs. Causation & Coefficient of Determination ($R^2$)",
              "tag": "Trend Lines",
              "meaning": "**Pearson's $r$** (`-1` to `+1`) measures how tightly data points follow a **straight line**, while **$R^2$** (or $r^2$, `0%` to `100%`) gives the share of variation in $y$ explained by that linear relationship with $x$. Crucially, strong correlation **never proves causation**—a hidden third factor (**confounding variable**) can drive both variables at once.",
              "application": "Air-conditioner power demand and cold-drink sales correlate strongly ($r > 0.85$), yet buying cold drinks does not overload transformers—hot weather causes both! Meanwhile, if temperature vs. load gives $r = 0.90$, then $R^2 = 0.81$ means `81%` of load variation tracks temperature linearly and `19%` comes from other factors.",
              "twist": "Two classic traps: (1) $r = 0$ ONLY means no **straight-line** link—points sitting on a perfect U-shaped curve $y = x^2$ still give $r \\approx 0$! (2) Negative $r$ like $-0.95$ is a **very strong** downhill link ($R^2 = 90.25\\%$), NOT a weak one!"
            },
            {
              "term": "Standard Error ($\\sigma/\\sqrt{n}$) vs. Standard Deviation ($\\sigma$)",
              "tag": "Spread vs Error",
              "meaning": "**Standard Deviation ($\\sigma$ or $s$)** measures how widely **individual readings** scatter around the mean. **Standard Error ($\\text{SE} = \\sigma/\\sqrt{n}$)** measures how much the **sample average ($\\bar{x}$)** itself wobbles from one random sample to another. Taking more samples shrinks Standard Error toward zero, while the true spread $\\sigma$ of individual items stays fixed.",
              "application": "Individual residential voltages might scatter by $\\sigma = 10\\text{ V}$ around $230\\text{ V}$ no matter how many meters you check, yet averaging $n = 25$ meters shrinks the average's uncertainty down to $\\text{SE} = 10/\\sqrt{25} = 2\\text{ V}$.",
              "twist": "To cut Standard Error in **half**, you must multiply sample size $n$ by **$4\\times$** (because of $\\sqrt{n}$), NOT $2\\times$! Always read whether a question asks about **one single item** (use $\\sigma$) versus the **mean of $n$ items** (divide by $\\sqrt{n}$!)."
            }
          ]
        }
      ]
    }
  ]
});
