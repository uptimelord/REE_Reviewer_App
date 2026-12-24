window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "math-eda",
  "subject": "Mathematics",
  "code": "EDA 1 & 2",
  "title": "Engineering Data Analysis (EDA 1 & EDA 2)",
  "subtitle": "Probability, descriptive statistics, discrete and continuous models, reliability, confidence intervals, hypothesis tests, analysis of variance (ANOVA), regression, design of experiments (DOE), and control charts.",
  "examTag": "Mathematics Reference",
  "readMinutes": 28,
  "practiceHash": "#/Mathematics/Engineering%20Data%20Analysis",
  "intro": "Engineering Data Analysis accounts for 20% of Registered Electrical Engineer (REE) Mathematics—the single largest Mathematics weight on the board exam. Each page opens with a focused check problem, then unfolds the formula, plain-English intuition, step-by-step arithmetic, method-selection rules, and classic exam traps.",
  "sections": [
    {
      "id": "eda-prob",
      "heading": "1. Probability Rules (Measuring Chance)",
      "lead": "Probability puts a number between 0 (impossible) and 1 (guaranteed) on how likely an event is to happen.",
      "blocks": [
        {
          "type": "concept",
          "title": "OR Rule, Complement ('At Least One'), Conditional Chance & AND Rule",
          "body": "Two simple pictures prevent almost every probability mistake. First, **OR** ($A \\cup B$) adds the chances of both events and subtracts their shared overlap once so you never count that middle region twice. Second, **AND** ($A \\cap B$) multiplies chances—adjusting the second probability whenever the first event changes the remaining pool, which is called **conditional probability**, $P(B \\mid A)$.",
          "formulas": [
            {
              "label": "General Addition Rule (OR Rule)",
              "eq": "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
              "diagram": {
                "id": "eda-venn-rules",
                "caption": "Side-by-side Venn diagrams comparing overlapping events A and B (where you subtract the shared intersection once) against mutually exclusive non-overlapping events (whose intersection is zero)."
              },
              "vars": [
                [
                  "$P(A), P(B)$",
                  "individual probability (from `0` to `1`) that event $A$ or event $B$ happens"
                ],
                [
                  "$A \\cup B$",
                  "union of the two events: **$A$ OR $B$** (meaning at least one of them happens)"
                ],
                [
                  "$A \\cap B$",
                  "intersection of the two events: **$A$ AND $B$** (meaning both happen together)"
                ]
              ],
              "steps": [
                "Write down the individual probabilities $P(A)$ and $P(B)$ from the problem statement.",
                "Identify the overlap probability $P(A \\cap B)$ where both events occur at the same time.",
                "Add $P(A) + P(B)$, then subtract the overlap $P(A \\cap B)$ once so the shared region is counted only one time."
              ],
              "variations": [
                "**Mutually exclusive (disjoint) events:** When two events cannot happen at the same time, their overlap is zero ($P(A \\cap B) = 0$), so the rule simplifies cleanly to $P(A \\cup B) = P(A) + P(B)$.",
                "**Solving backward for the overlap:** If the problem gives you the 'OR' probability $P(A \\cup B)$ and asks for the overlap, rearrange the equation to $P(A \\cap B) = P(A) + P(B) - P(A \\cup B)$.",
                "**Three overlapping events:** Add all three single probabilities, subtract all three pairwise overlaps, and add back the triple overlap $P(A \\cap B \\cap C)$ so the center is counted exactly once."
              ],
              "example": "Suppose a distribution feeder has a $0.40$ probability of a voltage sag ($A$), a $0.30$ probability of a surge ($B$), and a $0.12$ probability of experiencing both together. Adding the two single chances gives $0.40 + 0.30 = 0.70$, and subtracting the double-counted overlap leaves $0.70 - 0.12 = 0.58$ ($58\\%$).",
              "trap": "Never forget to subtract the overlap when both events can occur together. If you just add $P(A) + P(B)$ blindly, you double-count the overlap and can even end up with an impossible probability larger than `1`.",
              "problem": "A feeder has a $0.40$ probability of a voltage sag ($A$), a $0.30$ probability of a surge ($B$), and a $0.12$ probability of both happening together. Find the probability of a sag **or** a surge.",
              "answer": "**$0.58$** ($58\\%$)",
              "walkthrough": "We want the probability that a sag **or** a surge happens, written $P(A \\cup B)$. Because both faults can occur together ($P(A \\cap B) = 0.12 > 0$), the events are not mutually exclusive, so we must use the General Addition Rule rather than simply adding the two chances. Substitute $P(A) = 0.40$, $P(B) = 0.30$, and $P(A \\cap B) = 0.12$: first add the individual probabilities, $0.40 + 0.30 = 0.70$, and then subtract the shared overlap once so it is not double-counted, $0.70 - 0.12 = 0.58$. That gives a $58\\%$ chance of seeing at least one of those two disturbances."
            },
            {
              "label": "Complement Rule ('At Least One')",
              "eq": "P(\\text{at least one}) = 1 - P(\\text{none})",
              "vars": [
                [
                  "$P(\\text{at least one})$",
                  "probability that `1` or more trials succeed (or that at least one backup unit operates)"
                ],
                [
                  "$P(\\text{none})$",
                  "probability that ZERO trials succeed (meaning every single unit fails)"
                ]
              ],
              "steps": [
                "Watch for the trigger phrase **'at least one'** (or 'one or more'), which signals that listing every winning combination directly would be tedious.",
                "Flip the question to its single opposite outcome: **'none'** (every single relay fails, or every single item is defect-free).",
                "Multiply the independent 'none' probabilities together, then subtract that small number from `1`."
              ],
              "variations": [
                "**Basic single-event complement:** For any event $A$ and its opposite $A'$, the two chances cover $100\\%$ of possibilities, so $P(A') = 1 - P(A)$.",
                "**Repeated independent backups:** If $n$ independent backup units each have probability $q$ of failing, the chance that at least one unit works is $1 - q^n$.",
                "**Finding the minimum number of backups $n$:** Set $1 - q^n \\ge R_{\\text{target}}$, isolate $q^n \\le 1 - R_{\\text{target}}$, solve with logarithms, and always round $n$ **up** to the next whole unit so you meet the reliability target."
              ],
              "example": "Suppose $3$ independent backup relays each have a $0.15$ probability of failing during a fault. The chance that all $3$ fail together is $(0.15)^3 = 0.003375$, so the chance that **at least one** operates is $1 - 0.003375 = 0.996625$, or $99.66\\%$.",
              "trap": "Never add single-unit success chances together for an 'at least one' problem. Adding $0.85 + 0.85 + 0.85 = 2.55$ breaks the basic rule that no probability can ever exceed `1`.",
              "problem": "Three independent backup relays each have a $0.15$ probability of failing during a fault. What is the probability that **at least one** relay operates?",
              "answer": "**$0.9966$** ($99.66\\%$)",
              "walkthrough": "We need the chance that $1$, $2$, or all $3$ relays operate. Counting those three cases separately takes extra work, so the Complement Rule is the cleanest tool: the only opposite outcome to 'at least one works' is 'none work' (all $3$ fail). Because the relays operate independently and each fails with probability $q = 0.15$, multiply step by step: $P(\\text{all 3 fail}) = 0.15 \\times 0.15 \\times 0.15 = 0.0225 \\times 0.15 = 0.003375$. Subtract that tiny failure probability from $1$: $1 - 0.003375 = 0.996625$, which rounds to $0.9966$ ($99.66\\%$). Adding two backups raises overall trip reliability from $85\\%$ to $99.66\\%$."
            },
            {
              "label": "Conditional Probability (Given That B Happened)",
              "eq": "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}",
              "vars": [
                [
                  "$P(A \\mid B)$",
                  "probability that event $A$ happens **given that event $B$ has already happened**"
                ],
                [
                  "$P(A \\cap B)$",
                  "probability that BOTH events $A$ and $B$ happen together"
                ],
                [
                  "$P(B)$",
                  "probability of the known condition $B$ (must be greater than `0`)"
                ]
              ],
              "steps": [
                "Look for condition words like **'given that'**, **'if'**, or **'among those that'**—the event after those words is the known condition $B$ and always goes in the **denominator**.",
                "Locate the overlap probability $P(A \\cap B)$ where both the target event $A$ and the given condition $B$ happen together.",
                "Divide the overlap $P(A \\cap B)$ by $P(B)$, which shrinks your sample space down to only the outcomes where $B$ occurred."
              ],
              "variations": [
                "**Independent events check:** When two events are independent, knowing that $B$ happened does not change the odds of $A$, so $P(A \\mid B) = P(A)$.",
                "**Two-way count tables:** When a problem gives raw counts in a table instead of decimals, skip converting to overall probabilities—simply divide the overlap count by the row or column total for $B$.",
                "**Order matters:** $P(A \\mid B)$ ('chance of $A$ given $B$') and $P(B \\mid A)$ ('chance of $B$ given $A$') have different denominators and usually give completely different numbers."
              ],
              "example": "On a feeder where surges occur with probability $P(B) = 0.30$ and both a sag and a surge occur together with probability $P(A \\cap B) = 0.12$, restricting attention only to days with a surge gives $P(A \\mid B) = 0.12 / 0.30 = 0.40$ ($40\\%$).",
              "trap": "Two nonzero-probability events that are **mutually exclusive** are **NEVER independent**. If $B$ happened and the events cannot overlap, you now know for certain that $A$ did not happen ($P(A \\mid B) = 0 \\ne P(A)$), which means they strongly depend on each other.",
              "problem": "On the same feeder ($P(B) = 0.30$ for a surge, $P(A \\cap B) = 0.12$ for both sag and surge), what is the probability a sag occurred **given** a surge happened?",
              "answer": "**$0.40$** ($40\\%$)",
              "walkthrough": "The word **given** tells us a surge ($B$) is already known to have happened, so we use the Conditional Probability formula with $P(B) = 0.30$ in the denominator. Instead of comparing against the whole universe of $1.00$, we zoom in exclusively on the $0.30$ slice of days where a surge occurred. Inside that slice, the portion that also experienced a sag is the overlap $P(A \\cap B) = 0.12$. Substitute both values and divide: $P(A \\mid B) = \\frac{0.12}{0.30} = \\frac{12}{30} = 0.40$ ($40\\%$). Notice that $P(A \\mid B) = 0.40$ equals the original sag probability $P(A) = 0.40$, confirming that sags and surges are independent on this feeder."
            },
            {
              "label": "General Multiplication Rule (AND Rule)",
              "eq": "P(A \\cap B) = P(A) \\cdot P(B \\mid A)",
              "vars": [
                [
                  "$P(A \\cap B)$",
                  "probability that BOTH event $A$ and event $B$ occur"
                ],
                [
                  "$P(A)$",
                  "probability that the first event $A$ occurs"
                ],
                [
                  "$P(B \\mid A)$",
                  "updated probability that event $B$ occurs **after** event $A$ has already happened"
                ]
              ],
              "steps": [
                "Find the probability $P(A)$ of the first event occurring from the starting pool.",
                "Check whether the first outcome changes what is left in the pool before computing the updated second probability $P(B \\mid A)$.",
                "Multiply $P(A) \\times P(B \\mid A)$ to get the joint probability that both happen."
              ],
              "variations": [
                "**Independent events:** When the first draw or trial does not affect the second, $P(B \\mid A) = P(B)$, so the formula simplifies to $P(A \\cap B) = P(A) \\cdot P(B)$.",
                "**Drawing without replacement:** Each time you remove an item and do not put it back, reduce the total pool size by `1`—and also reduce the matching count by `1` whenever you draw that same type again.",
                "**Chain of three or more events:** Extend the product step by step, updating the pool at every stage: $P(A \\cap B \\cap C) = P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A \\cap B)$."
              ],
              "example": "A box holds $10$ fuses ($8$ good and $2$ blown) and you draw $2$ fuses **without replacement**. The first fuse is good with chance $8/10$, leaving $7$ good fuses out of $9$ for the second draw, so the chance both are good is $(8/10) \\times (7/9) = 56/90 \\approx 0.6222$ ($62.22\\%$).",
              "trap": "When drawing **without replacement**, forgetting to reduce the denominator from `10` down to `9` on the second draw is the single most common exam mistake.",
              "problem": "A box holds $10$ fuses ($8$ good, $2$ blown). You draw $2$ fuses **without replacement**. What is the probability that both are good?",
              "answer": "**$0.6222$** ($56/90$, or $62.22\\%$)",
              "walkthrough": "We want the probability that the first fuse is good **and** the second fuse is also good. Because we do not return the first fuse to the box, the remaining counts change after the first pick, making the two draws dependent and requiring the General Multiplication Rule $P(A \\cap B) = P(A)\\cdot P(B \\mid A)$. On the first draw, $8$ out of $10$ fuses are good, so $P(A) = 8/10$. Once that good fuse is removed, $7$ good fuses remain out of $9$ total fuses, so $P(B \\mid A) = 7/9$. Multiply the two fractions: $(8/10) \\times (7/9) = 56/90 = 28/45 \\approx 0.6222$ ($62.22\\%$), which is slightly lower than $(8/10)^2 = 0.64$ with replacement."
            }
          ],
          "bullets": [
            "**Independent events:** One event occurring does NOT change the odds of the other event, so $P(A \\mid B) = P(A)$ and $P(A \\cap B) = P(A)P(B)$.",
            "**Mutually exclusive (disjoint) events:** The two events CANNOT happen at the same instant, so their overlap is zero ($P(A \\cap B) = 0$)."
          ]
        },
        {
          "type": "concept",
          "title": "Law of Total Probability & Bayes' Theorem (Working Backwards)",
          "body": "Suppose transformers arrive from several separate suppliers ($B_1, B_2, \\dots$) that together account for $100\\%$ of inventory. The **Law of Total Probability** works forward to find the overall probability of a defect ($A$) across the entire warehouse. **Bayes' Theorem** flips the question backward: you just pulled a defective unit off the shelf—what is the updated probability that it came from Supplier $B_i$?",
          "formulas": [
            {
              "label": "Law of Total Probability",
              "eq": "P(A) = \\sum_{i=1}^{k} P(A \\mid B_i)\\,P(B_i)",
              "vars": [
                [
                  "$P(A)$",
                  "overall (total) probability that outcome $A$ occurs across all source groups combined"
                ],
                [
                  "$B_1, \\dots, B_k$",
                  "separate, non-overlapping source groups covering `100%` of the population (such as suppliers or production lines)"
                ],
                [
                  "$P(B_i)$",
                  "starting share (prior probability) contributed by group $B_i$"
                ],
                [
                  "$P(A \\mid B_i)$",
                  "conditional probability of outcome $A$ (such as a defect) inside group $B_i$"
                ]
              ],
              "steps": [
                "List every separate source group $B_i$ and confirm that their shares $P(B_i)$ add up to `1.00` ($100\\%$).",
                "For each group, multiply its supply share $P(B_i)$ by its inner defect rate $P(A \\mid B_i)$ to get that branch's contribution.",
                "Add all of those branch products together to obtain the overall probability $P(A)$."
              ],
              "variations": [
                "**Two-supplier split:** When there are only two sources $B_1$ and $B_2$, the sum expands to $P(A) = P(A \\mid B_1)P(B_1) + P(A \\mid B_2)P(B_2)$.",
                "**Three or more plants or machines:** Simply add one more $P(A \\mid B_i)P(B_i)$ product term for each additional source.",
                "**Solving backward for a missing branch rate:** If the problem gives overall $P(A)$ and asks for one machine's unknown defect rate, subtract all known branch products from $P(A)$ and divide by that machine's share $P(B_k)$."
              ],
              "example": "Suppose Supplier X delivers $65\\%$ of transformers with a $2\\%$ defect rate and Supplier Y delivers $35\\%$ with a $5\\%$ defect rate. Supplier X contributes $0.65(0.02) = 0.0130$ and Supplier Y contributes $0.35(0.05) = 0.0175$, so the overall defect probability is $0.0130 + 0.0175 = 0.0305$ ($3.05\\%$).",
              "trap": "Always check that the prior shares $P(B_i)$ add up to `1.00` before you start multiplying. If one supplier's share is left unstated, subtract the other shares from `1` to find it.",
              "problem": "Supplier X supplies $65\\%$ of transformers ($2\\%$ defective) and Supplier Y supplies $35\\%$ ($5\\%$ defective). What is the overall probability that a random transformer is defective?",
              "answer": "**$0.0305$** ($3.05\\%$)",
              "walkthrough": "We want the overall probability $P(A)$ that a randomly picked transformer is defective. Because every unit comes exclusively from either Supplier X ($P(X) = 0.65$) or Supplier Y ($P(Y) = 0.35$, totaling $1.00$), the Law of Total Probability lets us add each supplier's weighted defect contribution. First compute Supplier X's defective branch: $0.65 \\times 0.02 = 0.0130$ ($1.30\\%$). Next compute Supplier Y's defective branch: $0.35 \\times 0.05 = 0.0175$ ($1.75\\%$). Adding the two branches gives $P(A) = 0.0130 + 0.0175 = 0.0305$ ($3.05\\%$). As a quick sanity check, $3.05\\%$ sits cleanly between $2\\%$ and $5\\%$, leaning closer to $2\\%$ because Supplier X provides more of the inventory."
            },
            {
              "label": "Bayes' Theorem (Working Backwards)",
              "eq": "P(B_i \\mid A) = \\frac{P(A \\mid B_i)\\,P(B_i)}{\\sum_{j=1}^{k} P(A \\mid B_j)\\,P(B_j)}",
              "vars": [
                [
                  "$P(B_i \\mid A)$",
                  "updated (posterior) probability that the observed outcome $A$ came from source group $B_i$"
                ],
                [
                  "$P(A \\mid B_i)\\,P(B_i)$",
                  "the single target branch where group $B_i$ and outcome $A$ both occur"
                ],
                [
                  "$\\sum_{j=1}^{k} P(A \\mid B_j)\\,P(B_j)$",
                  "total probability $P(A)$ summed across ALL groups (from the Law of Total Probability)"
                ]
              ],
              "steps": [
                "Compute every branch product $P(A \\mid B_j)P(B_j)$ just as you would for the Law of Total Probability.",
                "Add all of those branch products together to form the denominator $P(A)$.",
                "Place ONLY the single branch for your target source $B_i$ in the numerator and divide."
              ],
              "variations": [
                "**Fault-alarm or medical screening false positives:** Given that an alarm triggered, find the probability a true fault exists by placing the true-positive branch over the sum of true-positive and false-alarm branches.",
                "**Given a GOOD unit instead of a defective one ($A'$):** Replace every defect rate $p$ with its non-defective rate $(1 - p)$ in both the numerator and the denominator.",
                "**Solving backward for an unknown prior share $P(B_1)$:** Write $P(B_2) = 1 - P(B_1)$, substitute both into Bayes' fraction, cross-multiply, and solve the resulting linear equation."
              ],
              "example": "Using the same two suppliers (where total defect probability is $P(A) = 0.0305$), if a randomly selected transformer turns out to be defective, the probability it came from Supplier Y is $\\frac{0.35 \\times 0.05}{0.0305} = \\frac{0.0175}{0.0305} \\approx 0.5738$ ($57.38\\%$).",
              "trap": "The numerator is ALWAYS one of the exact pieces already being added in the denominator. Because of that, your final Bayes probability must strictly stay between `0` and `1`—if it ever exceeds `1`, check for a swapped fraction.",
              "problem": "From the same two suppliers ($P(A) = 0.0305$), a randomly chosen transformer turns out to be defective. What is the probability it came from Supplier Y?",
              "answer": "**$0.5738$** ($57.38\\%$)",
              "walkthrough": "Here we observe the end result—a defective transformer ($A$)—and want to work backward to find the probability it came from Supplier Y, written $P(Y \\mid A)$. That reversed direction calls for Bayes' Theorem. In the numerator, put Supplier Y's defective branch: $P(A \\mid Y)P(Y) = 0.05 \\times 0.35 = 0.0175$. In the denominator, put the total probability of getting a defective unit from either supplier: $P(A) = 0.0130 + 0.0175 = 0.0305$. Divide the two numbers: $P(Y \\mid A) = \\frac{0.0175}{0.0305} \\approx 0.57377$, which rounds to $0.5738$ ($57.38\\%$). Notice how Supplier Y supplies only $35\\%$ of all transformers, yet its higher $5\\%$ defect rate makes it the culprit behind more than half of all failures."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Counting Rules: Permutations, Circular Permutations & Combinations",
          "body": "When every outcome is equally likely, probability is simply `(favorable ways) / (total ways)`—so fast, mistake-free counting is essential. Every counting problem boils down to two plain questions: first, **does order matter?** (if yes, use a **Permutation**; if no, use a **Combination**). Second, **are the items lined up in a straight row or arranged around a closed ring?** Rotating a closed ring leaves every item's relative neighbors unchanged, so one item must be fixed as an anchor.",
          "formulas": [
            {
              "label": "Counting Toolkit: FCP, Linear & Circular Permutations, Repeating Items & Combinations",
              "eq": "\\begin{aligned} \\text{FCP:} &\\quad n_1 \\times n_2 \\times \\dots \\times n_k \\\\ \\text{Linear Permutations:} &\\quad {}_n P_r = \\frac{n!}{(n - r)!} \\\\ \\text{Repeating Items:} &\\quad \\frac{n!}{n_1!\\,n_2!\\cdots n_k!} \\\\ \\text{Circular Permutations:} &\\quad P_{\\text{circ}} = (n - 1)! \\quad \\left(\\text{flip-symmetric ring: } \\frac{(n - 1)!}{2}\\right) \\\\ \\text{Combinations:} &\\quad {}_n C_r = \\binom{n}{r} = \\frac{n!}{r!(n - r)!} \\end{aligned}",
              "vars": [
                [
                  "$n_1, n_2, \\dots, n_k$",
                  "in the Fundamental Counting Principle (FCP), the number of choices at each independent stage; for repeating items, the counts of identical copies summing to $n$"
                ],
                [
                  "$n, r$",
                  "total number of available items ($n$) and number of items selected or arranged ($r$, with $0 \\le r \\le n$)"
                ],
                [
                  "$n!$",
                  "factorial of $n$: $n \\times (n - 1) \\times \\dots \\times 2 \\times 1$, with $0! = 1$"
                ],
                [
                  "${}_n P_r$",
                  "number of ordered arrangements (**permutations**) of $r$ distinct items chosen from $n$ in a straight line (the `nPr` key on your calculator)"
                ],
                [
                  "$P_{\\text{circ}}$",
                  "number of distinct arrangements of $n$ distinct items around a closed ring or round table (only relative neighbor order matters, not rotation)"
                ],
                [
                  "${}_n C_r$ or $\\binom{n}{r}$",
                  "number of unordered selections (**combinations**) of $r$ distinct items chosen from $n$ (the `nCr` key on your calculator)"
                ]
              ],
              "steps": [
                "If the task picks one option from each of several independent stages (such as enclosure, breaker rating, and voltage class), multiply the counts using the **Fundamental Counting Principle (FCP)**: $n_1 \\times n_2 \\times \\dots \\times n_k$.",
                "If you are arranging or selecting from one pool of $n$ items, ask whether **order matters**: if order creates a different result (rankings, passwords, labeled slots), use a **permutation** (${}_n P_r$); if order does not matter (spare kits, committees, unordered draws), use a **combination** (${}_n C_r$).",
                "Check the geometry and duplicates: for $n$ distinct items around a **closed ring or round table**, fix $1$ item as an anchor to eliminate duplicate rotations, giving **$(n - 1)!$** (and divide by $2$ if the ring can be flipped over like a key ring or bracelet); if some items are identical repeats, divide $n!$ by each group's factorial ($n_1!\\,n_2!\\cdots n_k!$)."
              ],
              "variations": [
                "**Why circular permutations equal $(n - 1)!$:** In a straight line, shifting every item one seat left creates a brand-new lineup ($n!$ total). Around a closed ring, rotating every item together keeps every neighbor relationship identical—all $n$ rotations count as the exact same layout, so dividing $n!$ by $n$ leaves $n! / n = (n - 1)!$ (equivalently, lock $1$ item in place as a reference anchor and arrange the remaining $n - 1$ items).",
                "**Flip-symmetric rings (key ring, bracelet, or necklace):** If lifting the ring off the table and flipping it upside down counts as the same arrangement (mirror images match), divide the circular count by $2$ to get $\\dfrac{(n - 1)!}{2}$ (valid for $n \\ge 3$).",
                "**Permutations with identical repeating items:** When arranging $n$ items that contain identical groups of sizes $n_1, n_2, \\dots, n_k$, swapping identical copies changes nothing, so divide by their factorials: $\\dfrac{n!}{n_1!\\,n_2!\\cdots n_k!}$. For example, $5$ indicator lamps ($3$ identical red, $2$ identical green) form $\\frac{5!}{3!\\,2!} = \\frac{120}{6 \\times 2} = 10$ distinct color rows.",
                "**Fundamental Counting Principle (FCP) multi-stage choices:** With $3$ enclosure styles, $4$ breaker ratings, and $2$ voltage classes, there are $3 \\times 4 \\times 2 = 24$ distinct panel configurations."
              ],
              "example": "Consider $6$ distinct protective relays: mounted around a closed circular test panel, there are $P_{\\text{circ}} = (6 - 1)! = 5! = 120$ distinct ring layouts (or $120 / 2 = 60$ if the ring can be flipped over). Lining $3$ of the $6$ up in a specific left-to-right row gives ${}_6 P_3 = \\frac{6!}{(6 - 3)!} = \\frac{720}{6} = 120$ ordered lineups, whereas picking $3$ of the $6$ for an unordered spare kit gives ${}_6 C_3 = \\binom{6}{3} = \\frac{6!}{3!\\,3!} = \\frac{720}{36} = 20$ kits.",
              "trap": "Two classic exam traps cost easy points: (1) using $n!$ instead of **$(n - 1)!$** for a closed ring or round table (counting identical rotations multiple times), and (2) forgetting to divide by **$r!$** when order does NOT matter (giving a permutation ${}_n P_r$ instead of a combination ${}_n C_r$).",
              "problem": "A substation technician has $6$ distinct protective relays. Find the number of ways to: (a) arrange all $6$ around a closed circular panel (where rotating the ring gives the same layout), (b) line $3$ of the $6$ up in a specific left-to-right row on a straight test rack, and (c) select $3$ of the $6$ for an unordered spare kit.",
              "answer": "**(a) $120$ ways**, **(b) $120$ ways**, **(c) $20$ ways** (bonus: if the circular mounting were flip-symmetric like a key ring, $120 / 2 = 60$ ways).",
              "walkthrough": "Each part uses a different counting rule because the geometry and order requirement change. **(a) Closed circular panel:** Because rotating the whole panel keeps every relay next to the same neighbors, fix $1$ relay at the top as an anchor and arrange the remaining $6 - 1 = 5$ relays around the ring: $P_{\\text{circ}} = (6 - 1)! = 5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$ distinct arrangements (do NOT use $6! = 720$, which counts each rotation $6$ times; if the ring could also be flipped over like a bracelet or key ring, divide by $2$ to get $60$). **(b) Straight ordered row of $3$:** Here order **matters** (Relay A on the left differs from Relay A on the right), so apply linear permutations: ${}_6 P_3 = \\frac{6!}{(6 - 3)!} = \\frac{6!}{3!} = \\frac{720}{6} = 120$ ways (check: $6$ choices for slot 1 $\\times 5$ for slot 2 $\\times 4$ for slot 3 $= 120$). **(c) Unordered spare kit of $3$:** Here order does **NOT** matter (picking A, B, C yields the same kit as C, B, A), so divide the permutation count by $3! = 6$ to remove duplicate orderings: ${}_6 C_3 = \\binom{6}{3} = \\frac{6!}{3!(6 - 3)!} = \\frac{720}{6 \\times 6} = \\frac{720}{36} = 20$ kits."
            }
          ],
          "bullets": [
            "**Quick selector — Order matters?** Yes $\\to$ **Permutation** (${}_n P_r$, larger count). No $\\to$ **Combination** (${}_n C_r = {}_n P_r / r!$, smaller count).",
            "**Quick selector — Line vs. closed ring?** Straight row of $n$ distinct items $\\to n!$. Closed ring or round table (rotations identical) $\\to (n - 1)!$. Flip-symmetric key ring, bracelet, or necklace (rotations and flips identical, $n \\ge 3$) $\\to (n - 1)! / 2$."
          ]
        }
      ]
    },
    {
      "id": "eda-descriptive",
      "heading": "2. Descriptive Statistics (Summarizing Data)",
      "lead": "When you collect a list of measurements, three plain questions tell the whole story: what value is typical (center), how widely do readings scatter (spread), and is the distribution lopsided (skewness)?",
      "blocks": [
        {
          "type": "concept",
          "title": "Measures of Center: Three Means, Median & Mode",
          "body": "The everyday 'average' is the **Arithmetic Mean**, which works when measurements add together cleanly. However, compounding growth rates and average speeds over equal distances require two specialized averages—the **Geometric Mean** and the **Harmonic Mean**. For any list of positive numbers, the ordering **$\\text{HM} \\le \\text{GM} \\le \\text{AM}$** always holds.",
          "formulas": [
            {
              "label": "Arithmetic Mean (Plain Average)",
              "eq": "\\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}",
              "vars": [
                [
                  "$\\bar{x}$ (or $\\mu$)",
                  "Arithmetic Mean ($\\bar{x}$ denotes a sample average; $\\mu$ denotes an entire population average)"
                ],
                [
                  "$x_i$",
                  "each individual numerical measurement in your dataset"
                ],
                [
                  "$n$",
                  "total count of measurements being averaged"
                ]
              ],
              "steps": [
                "Add all individual measurements together: $x_1 + x_2 + \\dots + x_n$.",
                "Count how many measurements are in the list ($n$).",
                "Divide the total sum by $n$ to obtain the arithmetic mean."
              ],
              "variations": [
                "**Weighted or grouped mean:** When values carry different weights or frequencies $w_i$ (such as grouped class midpoints), multiply each value by its weight first: $\\bar{x} = \\frac{\\sum w_i x_i}{\\sum w_i}$.",
                "**Finding one missing measurement:** Multiply the target mean by $n$ to find the required grand total, then subtract the sum of the known measurements.",
                "**Combining two group averages:** Never take the plain average of two means unless the group sizes match—always compute the weighted combination $\\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$."
              ],
              "example": "Five line-voltage readings `[226, 228, 230, 232, 234]` sum to $1150\\text{ V}$. Dividing that total by $n = 5$ readings gives an arithmetic mean of $\\bar{x} = 1150 / 5 = 230.0\\text{ V}$.",
              "trap": "A single extreme **outlier** pulls the arithmetic mean sharply away from the rest of the pack. Whenever a dataset is heavily skewed or contains extreme spikes, report the **Median** alongside or instead of the mean.",
              "problem": "Five line-voltage readings are $226, 228, 230, 232,$ and $234\\text{ V}$. Find the arithmetic mean, and state when you should report the median instead.",
              "answer": "**$230.0\\text{ V}$**; switch to the **median** when strong outliers or heavy skewness pull the mean away from typical readings.",
              "walkthrough": "Because these five voltage readings are balanced and symmetric with no extreme spikes, the arithmetic mean cleanly summarizes their center. First add the five values step by step: $226 + 228 = 454$, $454 + 230 = 684$, $684 + 232 = 916$, and $916 + 234 = 1150\\text{ V}$. Next divide that sum by the count $n = 5$: $\\bar{x} = 1150 / 5 = 230.0\\text{ V}$. You should switch to the **median** whenever strong outliers or heavy skewness appear—because every value enters the sum linearly, one rogue $400\\text{ V}$ spike would yank the arithmetic mean upward, whereas the middle-ranked median stays anchored near typical readings."
            },
            {
              "label": "Geometric Mean (Compounding Growth & Ratios)",
              "eq": "\\text{GM} = (x_1 x_2 \\cdots x_n)^{1/n}",
              "vars": [
                [
                  "$\\text{GM}$",
                  "Geometric Mean (the true constant multiplier per period across compounding ratios)"
                ],
                [
                  "$x_1, \\dots, x_n$",
                  "strictly positive data values or growth multipliers (for example, `1.10` for a `+10%` increase)"
                ],
                [
                  "$n$",
                  "number of positive multipliers being combined"
                ]
              ],
              "steps": [
                "If the problem gives percentage growth rates (such as $+10\\%$), first convert each rate into a positive multiplier using `1 + rate` (so $+10\\%$ becomes `1.10`).",
                "Multiply all $n$ positive multipliers together to get the cumulative product.",
                "Take the $n$-th root (raise the product to the power $1/n$), and subtract `1` at the end if you want to report a percentage growth rate."
              ],
              "variations": [
                "**Logarithm shortcut for large $n$:** When multiplying many numbers risks overflow, average their natural logarithms and exponentiate: $\\text{GM} = e^{(\\sum \\ln x_i)/n}$.",
                "**Two-number comparison:** For any two distinct positive numbers $a$ and $b$, $\\text{GM} = \\sqrt{ab}$ always sits strictly between the Harmonic Mean and the Arithmetic Mean.",
                "**Finding a missing growth multiplier:** Raise the target Geometric Mean to the $n$-th power to get the required cumulative product, then divide by the product of the known multipliers."
              ],
              "example": "Suppose grid demand grows by $+10\\%$ in Year 1 (multiplier $1.10$) and $+21\\%$ in Year 2 (multiplier $1.21$). Multiplying gives $1.10 \\times 1.21 = 1.3310$, and taking the square root yields $\\text{GM} = \\sqrt{1.3310} \\approx 1.1537$, which means an average annual growth rate of $+15.37\\%$ per year (not the plain average $+15.5\\%$).",
              "trap": "Never plug raw percentages (like `10` and `21`) or zero/negative values into the Geometric Mean formula—always convert percentage changes into strictly positive multipliers first.",
              "problem": "Grid demand rises $+10\\%$ in Year 1 and $+21\\%$ in Year 2. Why is the true average annual growth rate NOT $+15.5\\%$, and what is the exact rate?",
              "answer": "**$+15.37\\%/\\text{yr}$** (geometric mean multiplier $1.1537$); compounding multiplies ratios, so an arithmetic average overstates the true annual rate.",
              "walkthrough": "Compounding growth multiplies year-to-year factors rather than adding them, because Year 2's $+21\\%$ growth builds on top of Year 1's already-larger demand; therefore, we must use the Geometric Mean instead of the plain average $(10\\% + 21\\%)/2 = 15.5\\%$. Step 1: convert each annual percentage change into a positive growth multiplier: $+10\\% \\to 1.10$ and $+21\\% \\to 1.21$. Step 2: multiply the two multipliers to get the total 2-year factor: $1.10 \\times 1.21 = 1.3310$ (a $+33.1\\%$ cumulative rise). Step 3: take the square root for $n = 2$ years: $\\text{GM} = \\sqrt{1.3310} \\approx 1.15369$, which rounds to $1.1537$. Subtracting $1$ gives the exact annual growth rate of **$+15.37\\%$ per year** (check: $1.1537^2 \\approx 1.3310$, whereas $1.155^2 = 1.3340$ overshoots)."
            },
            {
              "label": "Harmonic Mean (Average Speed Over Equal Distances)",
              "eq": "\\text{HM} = \\frac{n}{\\sum_{i=1}^{n} (1/x_i)}",
              "vars": [
                [
                  "$\\text{HM}$",
                  "Harmonic Mean (the true average rate whenever each leg covers the exact same distance or amount of work)"
                ],
                [
                  "$x_i$",
                  "each individual positive rate or speed"
                ],
                [
                  "$n$",
                  "number of equal-distance legs or equal-work rates"
                ]
              ],
              "steps": [
                "Take the reciprocal $1/x_i$ of each speed or rate (which represents time per unit distance).",
                "Add all of those reciprocals together.",
                "Divide the number of legs $n$ by that sum of reciprocals."
              ],
              "variations": [
                "**Two-speed shortcut:** For two equal-distance legs at speeds $v_1$ and $v_2$, the formula simplifies directly to $\\text{HM} = \\dfrac{2 v_1 v_2}{v_1 + v_2}$.",
                "**Unequal distances:** Do NOT use the plain Harmonic Mean when leg distances differ—always go back to the basic definition $\\text{Total Distance} / \\text{Total Time}$.",
                "**Equal time intervals:** When the vehicle travels at each speed for the same amount of **time** (rather than the same distance), use the plain **Arithmetic Mean** instead."
              ],
              "example": "An inspection drone flies out at $40\\text{ km/h}$ and returns along the exact same route at $60\\text{ km/h}$. Its true round-trip speed is $\\text{HM} = \\frac{2}{1/40 + 1/60} = \\frac{2}{5/120} = 48.0\\text{ km/h}$, not $50\\text{ km/h}$.",
              "trap": "Always check which quantity is held equal across legs: **equal distance** requires the Harmonic Mean, whereas **equal time** requires the Arithmetic Mean.",
              "problem": "An inspection drone flies $40\\text{ km/h}$ outbound and $60\\text{ km/h}$ back along the **same distance**. What is its true average speed?",
              "answer": "**$48.0\\text{ km/h}$** (NOT $50\\text{ km/h}$).",
              "walkthrough": "Because both legs cover the exact same distance, the drone spends more time flying slowly at $40\\text{ km/h}$ than flying quickly at $60\\text{ km/h}$, which drags the true average speed below the plain average of $50\\text{ km/h}$. That equal-distance condition tells us to use the Harmonic Mean. Substitute $n = 2$, $x_1 = 40$, and $x_2 = 60$: first add the reciprocals using a common denominator of $120$, giving $\\frac{1}{40} + \\frac{1}{60} = \\frac{3}{120} + \\frac{2}{120} = \\frac{5}{120} = \\frac{1}{24}$. Next divide $n = 2$ by $\\frac{1}{24}$: $\\text{HM} = 2 \\times 24 = 48.0\\text{ km/h}$. You get the same result from the two-speed shortcut: $\\frac{2(40)(60)}{40 + 60} = \\frac{4800}{100} = 48.0\\text{ km/h}$."
            }
          ],
          "bullets": [
            "**Median:** The exact middle number once the dataset is sorted from smallest to largest (or the average of the middle two numbers if $n$ is even). It is the preferred center measure when extreme **outliers** or skewness distort the arithmetic mean.",
            "**Mode:** The measurement that appears most frequently in the dataset (a dataset may have no mode, one mode, or several modes)."
          ]
        },
        {
          "type": "concept",
          "title": "Measures of Spread (Variance, Standard Deviation, IQR & CV) and Skewness",
          "body": "Two voltmeters can average the exact same $230\\text{ V}$, yet one jumps wildly while the other stays rock-steady. **Variance** measures scatter by averaging the squared distances from the mean, and **Standard Deviation** takes the square root of variance to restore your original measurement units (such as volts or meters).",
          "formulas": [
            {
              "label": "Population Variance & Standard Deviation (All Items)",
              "eq": "\\begin{aligned} \\sigma^2 &= \\frac{\\sum (x_i - \\mu)^2}{N} \\\\ \\sigma &= \\sqrt{\\sigma^2} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma^2$",
                  "population variance (expressed in squared units, such as $\\text{V}^2$)"
                ],
                [
                  "$\\sigma$",
                  "population standard deviation (expressed in the original units, such as $\\text{V}$)"
                ],
                [
                  "$x_i, \\mu$",
                  "each individual measurement and the true population mean"
                ],
                [
                  "$N$",
                  "total count of ALL items belonging to the entire population"
                ]
              ],
              "steps": [
                "Compute the population mean $\\mu = (\\sum x_i) / N$.",
                "Subtract $\\mu$ from every value, square each deviation $(x_i - \\mu)^2$ so negative signs do not cancel out, and sum all squared deviations.",
                "Divide that sum by $N$ to obtain population variance $\\sigma^2$, then take the square root to get population standard deviation $\\sigma$."
              ],
              "variations": [
                "**Fast computational shortcut:** $\\sigma^2 = \\left(\\sum x_i^2 / N\\right) - \\mu^2$ gives the exact same value while avoiding messy decimal subtractions.",
                "**Shifting every reading by $+c$:** Adding a constant offset to every measurement moves the mean by $+c$ but does NOT change $\\sigma$ or $\\sigma^2$ at all.",
                "**Scaling every reading by $k$:** Multiplying every measurement by a constant $k$ multiplies standard deviation $\\sigma$ by $|k|$ and multiplies variance $\\sigma^2$ by $k^2$."
              ],
              "example": "Treating `[226, 228, 230, 232, 234]` (mean $\\mu = 230\\text{ V}$) as an entire lot of $N = 5$ readings, the squared deviations are $16 + 4 + 0 + 4 + 16 = 40\\text{ V}^2$. Dividing by $N = 5$ gives $\\sigma^2 = 8.0\\text{ V}^2$ and $\\sigma = \\sqrt{8.0} \\approx 2.83\\text{ V}$.",
              "trap": "Divide by $N$ ONLY when your dataset contains the **entire population**. Whenever your numbers are a sample drawn from a larger group, you must divide by $n - 1$ instead.",
              "problem": "The **entire population** of five readings is $226, 228, 230, 232, 234\\text{ V}$ ($\\mu = 230\\text{ V}$). Find $\\sigma^2$ and $\\sigma$.",
              "answer": "**$\\sigma^2 = 8.0\\text{ V}^2$**, **$\\sigma = 2.83\\text{ V}$**",
              "walkthrough": "Because the problem states these five readings make up the **entire population**, we know the exact mean $\\mu = 230\\text{ V}$ and divide by $N = 5$ (no sample correction needed). Step 1: subtract $\\mu = 230$ from each reading to get the five deviations: $-4, -2, 0, +2,$ and $+4\\text{ V}$. Step 2: square every deviation and add them together: $(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40\\text{ V}^2$. Step 3: divide by $N = 5$ to get population variance $\\sigma^2 = 40 / 5 = 8.0\\text{ V}^2$. Finally, take the square root to return from squared volts to plain volts: $\\sigma = \\sqrt{8.0} \\approx 2.8284$, which rounds to $2.83\\text{ V}$."
            },
            {
              "label": "Sample Variance & Standard Deviation (Bessel's Correction)",
              "eq": "\\begin{aligned} s^2 &= \\frac{\\sum (x_i - \\bar{x})^2}{n - 1} \\\\ s &= \\sqrt{s^2} \\end{aligned}",
              "vars": [
                [
                  "$s^2$",
                  "sample variance (an unbiased estimate of the true population variance from a subset)"
                ],
                [
                  "$s$",
                  "sample standard deviation (expressed in the same units as $x$)"
                ],
                [
                  "$x_i, \\bar{x}$",
                  "each measurement in the sample and the sample average"
                ],
                [
                  "$n - 1$",
                  "degrees of freedom ($df$), known as **Bessel's correction**, which stops small samples from underestimating true spread"
                ]
              ],
              "steps": [
                "Compute the sample mean $\\bar{x} = (\\sum x_i) / n$.",
                "Compute every squared deviation $(x_i - \\bar{x})^2$ from the sample mean and add them together.",
                "Divide that sum by **$n - 1$** to get sample variance $s^2$, then take the square root to get sample standard deviation $s$."
              ],
              "variations": [
                "**Calculator shortcut formula:** $s^2 = \\dfrac{\\sum x_i^2 - (\\sum x_i)^2 / n}{n - 1}$ avoids rounding errors when $\\bar{x}$ has many decimal places.",
                "**Converting between $s$ and $\\sigma$:** For the exact same list of numbers, $s = \\sigma\\sqrt{n / (n - 1)}$, so sample standard deviation $s$ is always slightly larger than $\\sigma$.",
                "**Recovering the sum of squared deviations:** Rearranging the formula gives $\\sum (x_i - \\bar{x})^2 = (n - 1)s^2$, which is handy in analysis of variance (ANOVA) and confidence-interval problems."
              ],
              "example": "Treating `[226, 228, 230, 232, 234]` ($n = 5, \\bar{x} = 230\\text{ V}$) as a sample from a larger feeder, the squared deviations still sum to $40\\text{ V}^2$, so dividing by $n - 1 = 4$ yields $s^2 = 40/4 = 10.0\\text{ V}^2$ and $s = \\sqrt{10.0} \\approx 3.16\\text{ V}$.",
              "trap": "In scientific calculator STAT mode, **`Sx`** computes the sample standard deviation $s$ (dividing by $n - 1$), whereas **`σx`** computes the population standard deviation $\\sigma$ (dividing by $N$). Always double-check which key you press.",
              "problem": "Now treat those same five readings ($226, 228, 230, 232, 234\\text{ V}$) as a **sample** from a larger feeder. Find $s^2$ and $s$, and explain why $s > \\sigma$.",
              "answer": "**$s^2 = 10.0\\text{ V}^2$**, **$s = 3.16\\text{ V}$**; dividing by $n - 1 = 4$ (Bessel's correction) corrects the downward bias of measuring scatter around $\\bar{x}$.",
              "walkthrough": "Because these five readings are only a **sample** pulled from a much larger feeder, we do not know the true population mean $\\mu$ and must measure spread around the sample's own average $\\bar{x} = 230\\text{ V}$. Step 1: the five squared deviations are still $(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2 = 16 + 4 + 0 + 4 + 16 = 40\\text{ V}^2$. Step 2: divide by degrees of freedom $df = n - 1 = 5 - 1 = 4$ (Bessel's correction): $s^2 = 40 / 4 = 10.0\\text{ V}^2$. Step 3: take the square root to get sample standard deviation $s = \\sqrt{10.0} \\approx 3.1623$, which rounds to $3.16\\text{ V}$. Because a dataset always clusters slightly tighter around its own sample mean $\\bar{x}$ than around the true mean $\\mu$, dividing by $4$ instead of $5$ intentionally widens $s$ ($3.16\\text{ V} > 2.83\\text{ V}$) so $s^2$ stays unbiased on average."
            },
            {
              "label": "Range & Interquartile Range (IQR)",
              "eq": "\\begin{aligned} \\text{Range} &= x_{\\max} - x_{\\min} \\\\ \\text{IQR} &= Q_3 - Q_1 \\end{aligned}",
              "vars": [
                [
                  "$\\text{Range}$",
                  "full end-to-end span from the lowest reading to the highest reading"
                ],
                [
                  "$x_{\\max}, x_{\\min}$",
                  "largest and smallest measurements in the dataset"
                ],
                [
                  "$\\text{IQR}$",
                  "interquartile range: spread of the **middle 50%** of sorted data (resistant to outliers)"
                ],
                [
                  "$Q_1, Q_3$",
                  "25th percentile (first/lower quartile) and 75th percentile (third/upper quartile)"
                ]
              ],
              "steps": [
                "Sort all measurements in ascending order from smallest to largest.",
                "Subtract $x_{\\max} - x_{\\min}$ to find the full Range.",
                "Locate the median of the lower half ($Q_1$) and the median of the upper half ($Q_3$), then subtract $Q_3 - Q_1$ to get the interquartile range (IQR)."
              ],
              "variations": [
                "**Standard $1.5 \\times \\text{IQR}$ outlier fence test:** Any reading below the lower fence $Q_1 - 1.5\\,\\text{IQR}$ or above the upper fence $Q_3 + 1.5\\,\\text{IQR}$ is flagged as an **outlier**.",
                "**Semi-interquartile range:** Equals half the middle-50% spread, or $\\text{IQR} / 2$.",
                "**Reading box-and-whisker plots:** The rectangular box runs from $Q_1$ to $Q_3$, so the width of the box directly equals the interquartile range (IQR)."
              ],
              "example": "A sorted test set has $x_{\\min} = 18$, $Q_1 = 22$, $Q_3 = 30$, and $x_{\\max} = 48$. Its full Range is $48 - 18 = 30$, its interquartile range is $\\text{IQR} = 30 - 22 = 8$, and its upper outlier fence is $30 + 1.5(8) = 42$—meaning $48$ sits beyond the fence and is flagged as an outlier.",
              "trap": "Always **sort** raw measurements from smallest to largest before locating $Q_1$ and $Q_3$—finding quartiles on an unsorted list produces meaningless numbers.",
              "problem": "A sorted test set has $x_{\\min} = 18$, $Q_1 = 22$, $Q_3 = 30$, and $x_{\\max} = 48$. Compute Range, interquartile range (IQR), and test whether $48$ is an outlier by the $1.5\\times\\text{IQR}$ rule.",
              "answer": "**$\\text{Range} = 30$**, **$\\text{IQR} = 8$**, and **$48$ is an outlier** (above upper fence $42$).",
              "walkthrough": "We want two measures of spread plus an outlier check. Step 1 (full spread): subtract the smallest value from the largest value to get $\\text{Range} = 48 - 18 = 30$. Step 2 (middle-$50\\%$ spread): subtract the lower quartile from the upper quartile to get the interquartile range, $\\text{IQR} = Q_3 - Q_1 = 30 - 22 = 8$. Step 3 (outlier fence check): multiply the IQR by $1.5$ to get $1.5 \\times 8 = 12$, then add $12$ to $Q_3$ to find the upper fence: $30 + 12 = 42$ (and the lower fence is $22 - 12 = 10$). Because $48$ is greater than $42$, the reading $48$ sits outside the normal spread of the middle half and is flagged as an outlier."
            },
            {
              "label": "Coefficient of Variation (CV)",
              "eq": "\\text{CV} = \\frac{s}{\\bar{x}} \\times 100\\%",
              "vars": [
                [
                  "$\\text{CV}$",
                  "coefficient of variation: unitless relative spread expressed as a percentage—a lower percentage means steadier precision"
                ],
                [
                  "$s$",
                  "sample standard deviation (use population standard deviation $\\sigma$ when you have the entire population)"
                ],
                [
                  "$\\bar{x}$",
                  "sample mean (use population mean $\\mu$ when you have the entire population)"
                ]
              ],
              "steps": [
                "Make sure the standard deviation $s$ and the mean $\\bar{x}$ are expressed in the exact same units.",
                "Divide $s$ by $\\bar{x}$ so the physical units cancel out cleanly.",
                "Multiply by `100%` to express the relative scatter as a percentage that can be compared across different instruments."
              ],
              "variations": [
                "**Comparing completely different physical units:** You can fairly compare the consistency of a voltmeter (in volts) against an ammeter (in amperes)—whichever device has the smaller coefficient of variation (CV) is relatively steadier.",
                "**Population coefficient of variation:** When working with an entire population instead of a sample, compute $\\text{CV} = (\\sigma / \\mu) \\times 100\\%$.",
                "**Solving backward for maximum allowed scatter:** Given a maximum acceptable coefficient of variation and a known mean, the maximum allowed standard deviation is $s = (\\text{CV} / 100)\\bar{x}$."
              ],
              "example": "Meter A reads $\\bar{x} = 230\\text{ V}$ with $s = 4.6\\text{ V}$, giving $\\text{CV}_A = (4.6 / 230) \\times 100\\% = 2.0\\%$. Meter B reads $\\bar{x} = 10\\text{ A}$ with $s = 0.3\\text{ A}$, giving $\\text{CV}_B = (0.3 / 10) \\times 100\\% = 3.0\\%$. Because $2.0\\% < 3.0\\%$, Meter A is more consistent relative to its scale.",
              "trap": "Only use the coefficient of variation for positive ratio-scale data where `0` genuinely means 'none' (such as voltage magnitude, current, or length). Never apply it to Celsius temperatures or datasets whose average sits near `0`, because dividing by a near-zero mean blows up the ratio.",
              "problem": "Meter A reads $\\bar{x} = 230\\text{ V}, s = 4.6\\text{ V}$, while Meter B reads $\\bar{x} = 10\\text{ A}, s = 0.3\\text{ A}$. Which meter is more consistent relative to its scale?",
              "answer": "**Meter A** ($\\text{CV} = 2.0\\%$ versus Meter B's $3.0\\%$).",
              "walkthrough": "We cannot compare $4.6\\text{ V}$ directly with $0.3\\text{ A}$ because the two meters measure different physical units at very different magnitudes. The coefficient of variation (CV) solves this by dividing standard deviation by the mean so the units cancel into a pure percentage. For Meter A, divide $4.6 / 230 = 0.020$, then multiply by $100\\%$ to get $\\text{CV}_A = 2.0\\%$. For Meter B, divide $0.3 / 10 = 0.030$, then multiply by $100\\%$ to get $\\text{CV}_B = 3.0\\%$. Even though Meter A has a larger raw number in volts, its scatter is only $2.0\\%$ of its average reading compared with $3.0\\%$ for Meter B, making **Meter A** more consistent."
            }
          ],
          "bullets": [
            "**Skewness (lopsided shape):** In a **symmetric** bell curve, $\\text{Mean} = \\text{Median} = \\text{Mode}$. In a **right-skewed** curve (long tail stretching to the right), extreme high values pull the mean upward so $\\text{Mean} > \\text{Median} > \\text{Mode}$. In a **left-skewed** curve (long tail stretching to the left), extreme low values pull the mean downward so $\\text{Mean} < \\text{Median} < \\text{Mode}$."
          ]
        },
        {
          "type": "concept",
          "title": "Chebyshev's Theorem vs. Empirical 68–95–99.7 Rule",
          "body": "The familiar **68–95–99.7 Empirical Rule** works **only** when measurements form a symmetric bell-shaped (Normal) curve. Whenever you have **zero guarantee** about the shape—skewed, flat, bimodal, or wildly lopsided—**Chebyshev's Theorem** gives a rock-solid **minimum** share of values guaranteed to lie within $\\pm k$ standard deviations ($\\sigma$) of the mean ($\\mu$). As a simple everyday analogy, think of Chebyshev's bound as a conservative shipping crate built to fit *any* odd-shaped machine part, whereas the Empirical Rule is a snug custom sleeve fitted only to a smooth bell shape—note this is only an analogy to compare strictness, not a proof, because real probability bounds come from algebra on squared deviations rather than physical boxes.",
          "formulas": [
            {
              "label": "Chebyshev's Theorem (Any Distribution Shape) vs. Normal Empirical Rule",
              "eq": "P(|X - \\mu| < k\\sigma) \\ge 1 - \\frac{1}{k^2} \\quad (k > 1)",
              "vars": [
                [
                  "$k$",
                  "number of standard deviations ($\\sigma$) measured away from the mean ($\\mu$) on both sides (must satisfy $k > 1$ for a useful bound)"
                ],
                [
                  "$\\mu, \\sigma$",
                  "mean and standard deviation (or sample $\\bar{x}$ and $s$) of the dataset"
                ],
                [
                  "$1 - 1/k^2$",
                  "**guaranteed minimum** fraction of all data points inside $(\\mu - k\\sigma,\\; \\mu + k\\sigma)$ for **any** distribution shape"
                ],
                [
                  "$\\text{Normal Empirical Benchmarks}$",
                  "approximate percentages ONLY for symmetric bell-shaped (Normal) curves: **$68.27\\%$** within $\\pm 1\\sigma$, **$95.45\\%$** within $\\pm 2\\sigma$, and **$99.73\\%$** within $\\pm 3\\sigma$"
                ]
              ],
              "steps": [
                "First check whether the prompt says **Normal / bell-shaped** (use the Empirical Rule: $68.3\\%, 95.4\\%, 99.7\\%$) or says **unknown / skewed / any distribution** (use Chebyshev's Theorem: $1 - 1/k^2$).",
                "Compute how many standard deviations $k$ separate each boundary from the mean: $k = (\\text{Upper} - \\mu) / \\sigma$ (checking that the interval is symmetric around $\\mu$).",
                "Substitute $k$ into $1 - 1/k^2$, convert to a percentage (giving the **minimum** share—actual share can be higher), and multiply by total sample count $N$ (rounding **up** to whole units if asked for 'at least how many items')."
              ],
              "variations": [
                "**Core Chebyshev benchmarks to memorize:** $k = 1.5 \\implies 1 - 1/2.25 = 55.56\\%$; $k = 2 \\implies 1 - 1/4 = \\mathbf{75.00\\%}$ (vs. $95.45\\%$ Normal); $k = 2.5 \\implies 1 - 1/6.25 = 84.00\\%$; $k = 3 \\implies 1 - 1/9 = \\mathbf{88.89\\%}$ (vs. $99.73\\%$ Normal); $k = 4 \\implies 1 - 1/16 = 93.75\\%$.",
                "**Outer-tail maximum bound:** Flipping the inequality gives the **maximum** fraction lying at least $k$ standard deviations away: $P(|X - \\mu| \\ge k\\sigma) \\le 1/k^2$ (so at most $25\\%$ outside $\\pm 2\\sigma$, and at most $11.11\\%$ outside $\\pm 3\\sigma$).",
                "**Solving backward for $k$ from a target percentage $p$:** Set $1 - 1/k^2 = p$, rearrange to $k = 1/\\sqrt{1 - p}$, and form the symmetric interval $\\mu \\pm k\\sigma$."
              ],
              "example": "Suppose $N = 80$ skewed feeder voltage readings have mean $\\mu = 230\\text{ V}$ and standard deviation $\\sigma = 5\\text{ V}$ with no bell-curve assumption. The band $[220, 240]\\text{ V}$ spans $k = 10/5 = 2$ standard deviations, guaranteeing at least $1 - 1/2^2 = 75\\%$ ($0.75 \\times 80 = 60$ readings). The band $[215, 245]\\text{ V}$ spans $k = 3$, guaranteeing at least $1 - 1/3^2 = 88.89\\%$ ($\\lceil 0.8889 \\times 80 \\rceil = 72$ readings).",
              "trap": "Never quote $95\\%$ for $\\pm 2\\sigma$ unless the distribution is known to be roughly **Normal (bell-shaped)**. Also remember $k = 1$ gives $1 - 1/1^2 = 0\\%$—Chebyshev says nothing useful at $\\pm 1\\sigma$, unlike the Empirical Rule's $68\\%$.",
              "problem": "A skewed log of $N = 80$ substation voltage readings has mean $\\mu = 230\\text{ V}$ and standard deviation $\\sigma = 5\\text{ V}$ (distribution shape unknown). Find the **minimum** percentage and count of readings inside (a) $[220, 240]\\text{ V}$ and (b) $[215, 245]\\text{ V}$, and contrast with the Normal Empirical Rule.",
              "answer": "**(a) At least $75.0\\%$ ($60$ readings)** vs. $95.45\\%$ Normal; **(b) At least $88.9\\%$ ($72$ readings)** vs. $99.73\\%$ Normal.",
              "walkthrough": "Because the problem explicitly says the data are **skewed** and the distribution shape is unknown, the Normal 68–95–99.7 Empirical Rule is NOT valid—we must use **Chebyshev's Theorem**, $1 - 1/k^2$, which holds for any shape. **(a) Interval $[220, 240]\\text{ V}$:** both ends sit $10\\text{ V}$ from $\\mu = 230\\text{ V}$, so $k = 10 / 5 = 2$ standard deviations. Plug $k = 2$ into the bound: $1 - \\frac{1}{2^2} = 1 - \\frac{1}{4} = 0.75$, or **$75.0\\%$** minimum (compared with about $95.45\\%$ if bell-shaped). Multiply by $N = 80$: $0.75 \\times 80 = 60$ readings minimum. **(b) Interval $[215, 245]\\text{ V}$:** both ends sit $15\\text{ V}$ from $230\\text{ V}$, so $k = 15 / 5 = 3$ standard deviations. Plug $k = 3$ into the bound: $1 - \\frac{1}{3^2} = 1 - \\frac{1}{9} = \\frac{8}{9} \\approx 0.8889$, or **$88.9\\%$** minimum (compared with about $99.73\\%$ if bell-shaped). Multiply by $N = 80$: $\\frac{8}{9} \\times 80 = 71.11$, and because a minimum count of readings must be at least $71.11$, round **up** to **$72$ readings**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Statistical Chart & Graph Selector: Picking the Right Visual for Your Data",
          "headers": [
            "Chart / Graph",
            "Data Type",
            "What It Reveals Best & Key Distinction"
          ],
          "rows": [
            [
              "**Line graph**",
              "One continuous variable ordered over **time**",
              "Shows **time trends**, drift, seasonal cycles, and sudden jumps (e.g., hourly feeder load or monthly outage duration)."
            ],
            [
              "**Bar graph / Pareto chart**",
              "**Discrete categories** with counts or rates",
              "Bars have clear gaps between categories. A **Pareto chart** sorts defect bars **tallest to shortest** with a cumulative percentage line to highlight the **80–20 rule** (the vital few defect causes producing roughly $80\\%$ of problems)."
            ],
            [
              "**Pie chart**",
              "Parts of **one single whole** ($100\\%$)",
              "Displays **percentage breakdown** of mutually exclusive categories (e.g., share of generation from hydro, solar, gas, coal). Poor choice for comparing many small slices or changes across multiple years."
            ],
            [
              "**Histogram**",
              "One **continuous** measurement grouped into bins",
              "Bars **touch with zero gaps** to show **distribution shape, spread, peaks, and skewness** (e.g., whether resistor readings cluster symmetrically around $100\\,\\Omega$)."
            ],
            [
              "**Box-and-whisker plot**",
              "One continuous measurement (or several groups side by side)",
              "Displays the five-number summary at a glance: minimum, lower quartile ($Q_1$), median ($Q_2$), upper quartile ($Q_3$), **interquartile range (IQR = $Q_3 - Q_1$)** box width, and plotted **outliers** beyond $1.5 \\times \\text{IQR}$ fences."
            ],
            [
              "**Scatter plot**",
              "**Two paired** continuous variables $(x, y)$",
              "Plots dots on two numerical axes to reveal **correlation**, slope, curves, or clusters (e.g., ambient temperature vs. transformer oil temperature)."
            ]
          ],
          "note": "Board-exam rule of thumb: touching bars = Histogram (continuous shape); gapped bars sorted descending with cumulative line = Pareto (80–20 defect ranking); paired $(x, y)$ dots = Scatter plot (correlation).",
          "problem": "Match each electrical engineering task to the best chart: (1) spotting the top 2 failure causes responsible for $80\\%$ of transformer trips, (2) checking whether $500$ cable-length measurements are skewed, (3) showing percentage shares of one utility's annual energy mix, and (4) comparing median and outliers of breakdown voltage across 3 suppliers.",
          "answer": "(1) **Pareto chart**, (2) **Histogram**, (3) **Pie chart**, (4) **Box-and-whisker plot**.",
          "walkthrough": "Choose each graph by matching the question's data type and analytical goal. In **(1)**, you are ranking discrete failure categories to isolate the 'vital few' causes driving roughly $80\\%$ of trips—a **Pareto chart** (a bar graph sorted tallest-to-shortest with a cumulative percentage curve) is built specifically for 80–20 defect prioritization. In **(2)**, you have one continuous variable (cable length) and want to see its distribution shape and skewness—a **histogram** bins continuous values into touching bars with no gaps. In **(3)**, you are showing how mutually exclusive energy sources add up to one single $100\\%$ whole—a **pie chart** communicates percentage share cleanly. In **(4)**, you need to compare centers, **interquartile range (IQR)** spreads, and extreme **outliers** across 3 groups simultaneously—side-by-side **box-and-whisker plots** put all three quartiles and outlier dots on one screen."
        }
      ]
    },
    {
      "id": "eda-discrete",
      "heading": "3. Random Variables & Discrete Distributions (Counting Outcomes)",
      "lead": "A discrete random variable $X$ counts whole-number outcomes (`0, 1, 2, ...` defects, outages, or calls). Its probability table—called a **probability mass function (PMF)**—lists the chance $p(x)$ of each exact count, where every $p(x) \\ge 0$ and all probabilities must add up to `1`.",
      "blocks": [
        {
          "type": "concept",
          "title": "Expected Value (Mean), Variance & Linear Scaling",
          "body": "The **expected value ($E[X]$)** is the long-run weighted average you would see if you repeated an experiment thousands of times. Pay special attention to what happens when you linearly rescale $X$ into $Y = aX + b$: adding a fixed shift $+b$ moves the average by $+b$ without changing spread at all, whereas multiplying by $a$ multiplies the variance by **$a^2$** (and multiplies standard deviation by $|a|$).",
          "formulas": [
            {
              "label": "Expected Value (Mean of a Discrete Random Variable)",
              "eq": "\\mu = E[X] = \\sum x \\, p(x)",
              "vars": [
                [
                  "$X$",
                  "a discrete random numerical outcome (such as the number of feeder outages in a day)"
                ],
                [
                  "$x$",
                  "each possible whole-number value that $X$ can take"
                ],
                [
                  "$p(x)$",
                  "probability from the probability mass function (PMF) that $X$ equals $x$ (all $p(x)$ must sum to `1`)"
                ],
                [
                  "$E[X]$ (or $\\mu$)",
                  "expected value (the long-run weighted average of $X$)"
                ]
              ],
              "steps": [
                "First verify that all listed probabilities $p(x)$ sum to `1.00` (if one entry is missing, subtract the others from `1` first).",
                "Multiply every possible outcome $x$ by its matching probability $p(x)$.",
                "Add all of those $x \\cdot p(x)$ products together to find the expected value $E[X]$."
              ],
              "variations": [
                "**Finding an unknown normalizing constant $c$:** Whenever probabilities are written in terms of an unknown $c$ (like $p(x) = cx$), set $\\sum p(x) = 1$ to solve for $c$ before computing $E[X]$.",
                "**Expected profit or financial risk:** Keep signs on monetary values—positive for revenue or gains, negative for costs or outage penalties—when plugging values in as $x$.",
                "**Expected value of a function $g(X)$:** To average any function of $X$, apply the function to each $x$ before multiplying by $p(x)$, such as $E[X^2] = \\sum x^2 p(x)$."
              ],
              "example": "Suppose daily feeder outages $x = 0, 1, 2$ occur with probabilities $0.5, 0.3,$ and $0.2$. Multiplying each count by its probability and summing gives $E[X] = 0(0.5) + 1(0.3) + 2(0.2) = 0 + 0.3 + 0.4 = 0.7$ outages per day.",
              "trap": "The expected value $E[X]$ is a long-run average—it does NOT have to be a whole number that can actually occur on a single day (an average of $0.7$ outages per day simply means roughly $70$ outages over $100$ days).",
              "problem": "Daily feeder outages $X \\in \\{0, 1, 2\\}$ have probabilities $0.5, 0.3, 0.2$. Compute the expected number of outages per day $E[X]$.",
              "answer": "**$0.7$ outages/day**",
              "walkthrough": "We are given a discrete probability mass function (PMF) listing each outage count and its daily chance, so we use the discrete expected-value formula $E[X] = \\sum x\\,p(x)$. Step 1: verify the probabilities form a valid table: $0.5 + 0.3 + 0.2 = 1.0$. Step 2: multiply each outage count by its probability: $0(0.5) = 0$, $1(0.3) = 0.3$, and $2(0.2) = 0.4$. Step 3: add the three products: $E[X] = 0 + 0.3 + 0.4 = 0.7$ outages per day. Even though you can never observe $0.7$ outages on a single day, over $100$ typical days the feeder should average about $70$ total outages."
            },
            {
              "label": "Variance of a Discrete Random Variable",
              "eq": "\\text{Var}(X) = E[X^2] - (E[X])^2",
              "vars": [
                [
                  "$\\text{Var}(X)$ (or $\\sigma^2$)",
                  "variance of the discrete random variable (squared spread around the expected value)"
                ],
                [
                  "$E[X^2]$",
                  "weighted average of the squared outcomes, computed as $\\sum x^2 p(x)$"
                ],
                [
                  "$E[X]$",
                  "expected value (mean $\\mu$) of $X$"
                ]
              ],
              "steps": [
                "Find the mean $E[X] = \\sum x\\,p(x)$ if you do not already have it.",
                "Square every outcome $x$ FIRST, multiply each $x^2$ by its probability $p(x)$, and add them up to obtain $E[X^2]$.",
                "Subtract the square of the mean, $(E[X])^2$, from $E[X^2]$ to get $\\text{Var}(X)$, and take the square root if you need standard deviation $\\sigma$."
              ],
              "variations": [
                "**Direct definition form:** Computing $\\text{Var}(X) = \\sum (x - \\mu)^2 p(x)$ gives the exact same result, though it requires more decimal arithmetic when $\\mu$ is not an integer.",
                "**Restoring original units:** Take the square root, $\\sigma = \\sqrt{\\text{Var}(X)}$, to get the standard deviation in plain outcome units.",
                "**Solving backward for $E[X^2]$:** Rearranging the shortcut formula yields $E[X^2] = \\text{Var}(X) + (E[X])^2$, which often appears in conceptual board questions."
              ],
              "example": "Using the outage distribution with $E[X] = 0.7$, we compute $E[X^2] = 0^2(0.5) + 1^2(0.3) + 2^2(0.2) = 0 + 0.3 + 0.8 = 1.1$. Subtracting $0.7^2 = 0.49$ leaves $\\text{Var}(X) = 1.1 - 0.49 = 0.61$ and standard deviation $\\sigma = \\sqrt{0.61} \\approx 0.781$ outages per day.",
              "trap": "Never confuse $E[X^2]$ (square each outcome first, then average) with $(E[X])^2$ (average first, then square). Variance can NEVER be negative—if you get a negative number, you swapped the two terms or forgot to square $x$.",
              "problem": "Using the same outage distribution ($E[X] = 0.7$), compute $\\text{Var}(X)$ and standard deviation $\\sigma$.",
              "answer": "**$\\text{Var}(X) = 0.61$**, **$\\sigma = 0.781$**",
              "walkthrough": "Because the mean $E[X] = 0.7$ is a decimal, the computational shortcut $\\text{Var}(X) = E[X^2] - (E[X])^2$ avoids subtracting $0.7$ from every single outcome. Step 1: square each outcome ($0^2 = 0$, $1^2 = 1$, $2^2 = 4$), multiply by its probability, and sum: $E[X^2] = 0(0.5) + 1(0.3) + 4(0.2) = 0 + 0.3 + 0.8 = 1.1$. Step 2: square the mean we already found: $(E[X])^2 = (0.7)^2 = 0.49$. Step 3: subtract to find variance: $\\text{Var}(X) = 1.1 - 0.49 = 0.61$. Finally, take the square root to get the standard deviation in original outage units: $\\sigma = \\sqrt{0.61} \\approx 0.7810$, which rounds to $0.781$."
            },
            {
              "label": "Linear Scaling of a Random Variable (aX + b)",
              "eq": "\\begin{aligned} E[aX + b] &= a\\,E[X] + b \\\\ \\text{Var}(aX + b) &= a^2\\,\\text{Var}(X) \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "fixed scaling multiplier (stretches, shrinks, or flips $X$)"
                ],
                [
                  "$b$",
                  "fixed constant shift added to every outcome of $X$"
                ],
                [
                  "$E[aX + b]$",
                  "new expected value after scaling by $a$ and shifting by $+b$"
                ],
                [
                  "$\\text{Var}(aX + b)$",
                  "new variance (the constant shift $b$ drops out completely, while multiplier $a$ gets squared)"
                ]
              ],
              "steps": [
                "Identify the slope multiplier $a$ and the fixed constant shift $b$ in the linear formula $Y = aX + b$.",
                "Plug $E[X]$ straight into $a\\,E[X] + b$ to find the new expected value.",
                "Drop the constant $b$ completely and multiply $\\text{Var}(X)$ by $a^2$ to get the new variance (or multiply standard deviation $\\sigma_X$ by $|a|$)."
              ],
              "variations": [
                "**Standard deviation rule:** Taking the square root gives $\\sigma_{aX+b} = |a|\\,\\sigma_X$, which is always non-negative even if $a$ is negative.",
                "**Everyday unit conversions:** Converting temperature from Celsius to Fahrenheit via $F = 1.8C + 32$ shifts and scales the mean ($\\mu_F = 1.8\\mu_C + 32$), while the standard deviation only scales ($\\sigma_F = 1.8\\sigma_C$).",
                "**Sum or difference of two independent random variables:** Means add or subtract normally ($E[X \\pm Y] = E[X] \\pm E[Y]$), whereas variances ALWAYS add ($\\text{Var}(X \\pm Y) = \\text{Var}(X) + \\text{Var}(Y)$) because independent uncertainties combine rather than cancel."
              ],
              "example": "If daily repair cost is $C = 500X + 200$ pesos with $E[X] = 0.7$ and $\\text{Var}(X) = 0.61$, then $E[C] = 500(0.7) + 200 = 550$ pesos, $\\text{Var}(C) = 500^2(0.61) = 152{,}500\\text{ pesos}^2$, and $\\sigma_C = \\sqrt{152{,}500} \\approx 390.51$ pesos.",
              "trap": "Adding a constant $+b$ NEVER changes variance, and subtracting two independent random variables ($X - Y$) STILL **adds** their variances—random spread never cancels out.",
              "problem": "Daily repair cost is $C = 500X + 200$ pesos, where $E[X] = 0.7$ and $\\text{Var}(X) = 0.61$. Find $E[C]$, $\\text{Var}(C)$, and $\\sigma_C$.",
              "answer": "**$E[C] = 550$ pesos**, **$\\text{Var}(C) = 152{,}500$**, **$\\sigma_C = 390.51$ pesos**",
              "walkthrough": "Here daily cost is a linear transformation $C = aX + b$ of the outage count $X$, with per-outage multiplier $a = 500$ pesos and fixed daily standby fee $b = 200$ pesos. Step 1 (expected cost): both scaling and shifting affect the average, so $E[C] = 500(0.7) + 200 = 350 + 200 = 550$ pesos. Step 2 (cost variance): the fixed $200$-peso fee is identical every day, so it contributes zero variability and drops out, whereas multiplying $X$ by $500$ multiplies squared spread by $500^2 = 250{,}000$: $\\text{Var}(C) = 250{,}000 \\times 0.61 = 152{,}500\\text{ pesos}^2$. Step 3 (cost standard deviation): take the square root to return to plain pesos: $\\sigma_C = \\sqrt{152{,}500} \\approx 390.51$ pesos (which matches $|500| \\times \\sigma_X = 500 \\times 0.781025 = 390.51$ pesos)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "The Four Standard Discrete Distributions",
          "body": "Instead of building a probability mass function (PMF) table by hand every time, match the problem's story to one of four classic counting patterns below.",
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
                  "exact number of successes you are counting (`0` through `n`)"
                ],
                [
                  "$p$",
                  "constant probability of success on any single trial"
                ],
                [
                  "$\\binom{n}{k}$",
                  "combinations '$n$ choose $k$' $= \\dfrac{n!}{k!(n-k)!}$ (the `nCr` key on your calculator)"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "mean and variance of the total success count"
                ]
              ],
              "steps": [
                "Verify all four Binomial clues: a fixed trial count $n$, only two outcomes per trial (yes/no), independent trials, and constant success probability $p$.",
                "Substitute $n$, $k$, and $p$ into $\\binom{n}{k} p^k (1 - p)^{n - k}$ to find the probability of exactly $k$ successes.",
                "For cumulative questions like $P(X \\le 2)$, compute each individual count and add them together (or subtract the complement from `1`)."
              ],
              "variations": [
                "**'At least one' shortcut:** The chance of one or more successes is $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n$.",
                "**Poisson approximation for rare events:** When $n$ is very large ($n \\ge 50$) and $p$ is very small ($p \\le 0.05$), the Poisson distribution with $\\lambda = np$ closely approximates Binomial probabilities.",
                "**Fast mean and standard deviation:** Compute $\\mu = np$ and $\\sigma = \\sqrt{np(1 - p)}$ directly without building a full probability table."
              ],
              "example": "If you inspect $n = 5$ independent switches where each switch has a $p = 0.20$ chance of being defective, then $P(X = 2) = \\binom{5}{2}(0.20)^2(0.80)^3 = 10(0.04)(0.512) = 0.2048$ ($20.48\\%$), with mean $\\mu = 5(0.20) = 1.0$ and variance $\\sigma^2 = 5(0.20)(0.80) = 0.8$.",
              "trap": "Use the Binomial distribution ONLY when $p$ stays constant across trials. If you draw from a small finite box **without replacement**, the probability changes on each pick and you must switch to the **Hypergeometric** distribution.",
              "problem": "You inspect $n = 5$ independent switches from a large run where each has defect probability $p = 0.20$. Find $P(X = 2)$, mean $\\mu$, and variance $\\sigma^2$.",
              "answer": "**$P(X = 2) = 0.2048$** ($20.48\\%$), **$\\mu = 1.0$**, **$\\sigma^2 = 0.8$**",
              "walkthrough": "The Binomial distribution fits because we test a fixed count of $n = 5$ independent switches, each is either defective or good, and the defect chance stays fixed at $p = 0.20$ (leaving good chance $1 - p = 0.80$). Step 1: count how many ways $k = 2$ defects can occur among $5$ switches: $\\binom{5}{2} = \\frac{5!}{2!\\,3!} = \\frac{5 \\times 4}{2 \\times 1} = 10$. Step 2: compute the probability of one specific sequence with $2$ defects and $3$ good switches: $(0.20)^2 = 0.04$ and $(0.80)^3 = 0.512$, whose product is $0.04 \\times 0.512 = 0.02048$. Step 3: multiply by all $10$ possible sequences: $P(X = 2) = 10 \\times 0.02048 = 0.2048$ ($20.48\\%$). Finally, mean $\\mu = np = 5(0.20) = 1.0$ defective switch and variance $\\sigma^2 = np(1 - p) = 5(0.20)(0.80) = 0.8$."
            },
            {
              "label": "2. Poisson Distribution (Rare Events in Fixed Time or Space)",
              "eq": "\\begin{aligned} P(X = k) &= \\frac{\\lambda^k e^{-\\lambda}}{k!} \\\\ \\mu &= \\lambda, \\quad \\sigma^2 = \\lambda \\end{aligned}",
              "vars": [
                [
                  "$\\lambda$",
                  "average number of events expected in your specific time, length, or area window"
                ],
                [
                  "$k$",
                  "exact whole-number count of events (`0, 1, 2, ...`)"
                ],
                [
                  "$e$",
                  "Euler's natural exponential constant ($\\approx 2.71828$)"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "mean and variance (unique Poisson property: BOTH equal $\\lambda$)"
                ]
              ],
              "steps": [
                "First scale the given average rate so that $\\lambda$ matches the question's **exact time, length, or area interval**.",
                "Identify the exact event count $k$ you are asked to evaluate.",
                "Substitute $\\lambda$ and $k$ into $\\lambda^k e^{-\\lambda} / k!$ (remembering that $0! = 1$)."
              ],
              "variations": [
                "**Scaling $\\lambda$ to a new window:** If faults average $1.5$ per week, then over $2$ weeks the rate doubles to $\\lambda = 3.0$, and over $1$ day it scales down to $\\lambda = 1.5 / 7$.",
                "**'At least one' event:** Because $P(X = 0) = e^{-\\lambda}$, the probability of seeing one or more events is simply $P(X \\ge 1) = 1 - e^{-\\lambda}$.",
                "**Combining independent event streams:** Two independent Poisson processes with rates $\\lambda_1$ and $\\lambda_2$ merge into a single Poisson process with total rate $\\lambda_{\\text{total}} = \\lambda_1 + \\lambda_2$."
              ],
              "example": "A feeder averages $1.5$ faults per week, which scales to $\\lambda = 1.5 \\times 2 = 3.0$ faults over a $2$-week window. The probability of seeing exactly $k = 2$ faults in those $2$ weeks is $\\frac{3^2 e^{-3}}{2!} = \\frac{9(0.04979)}{2} \\approx 0.2240$ ($22.40\\%$).",
              "trap": "Always rescale $\\lambda$ to match the question's time or space interval BEFORE substituting into the formula. Plugging in the unscaled rate is the classic Poisson exam trap.",
              "problem": "A feeder averages $1.5$ faults per week. Over a **2-week** window, what is the probability of seeing exactly $k = 2$ faults?",
              "answer": "**$0.2240$** ($22.40\\%$)",
              "walkthrough": "Because random faults occur over continuous time with a known average rate and no fixed upper limit on the count, the Poisson distribution is the right model. Step 1 (scale the rate): the given rate is $1.5$ faults per week, so for a $2$-week window multiply by $2$ to get $\\lambda = 1.5 \\times 2 = 3.0$ expected faults. Step 2 (compute each piece for $k = 2$): $\\lambda^k = 3.0^2 = 9$, $e^{-\\lambda} = e^{-3.0} \\approx 0.04979$, and $k! = 2! = 2$. Step 3 (substitute and simplify): $P(X = 2) = \\frac{9 \\times 0.04979}{2} = \\frac{0.44808}{2} \\approx 0.2240$ ($22.40\\%$). Remember that in a Poisson process, both the mean and the variance for this 2-week window equal $3.0$."
            },
            {
              "label": "3. Hypergeometric Distribution (Drawing Without Replacement)",
              "eq": "P(X = k) = \\frac{\\binom{K}{k}\\binom{N - K}{n - k}}{\\binom{N}{n}}",
              "vars": [
                [
                  "$N$",
                  "total number of items in the finite lot or crate"
                ],
                [
                  "$K$",
                  "total number of 'target' items (such as defective breakers) inside that crate"
                ],
                [
                  "$n$",
                  "sample size drawn **without replacement**"
                ],
                [
                  "$k$",
                  "exact number of target items you want in your sample"
                ]
              ],
              "steps": [
                "List the four lot counts: total size $N$, target items $K$, non-target items $N - K$, and sample size $n$.",
                "Multiply the number of ways to pick $k$ targets from $K$ by the number of ways to pick the remaining $n - k$ non-targets from $N - K$.",
                "Divide that product by $\\binom{N}{n}$, the total number of ways to choose any $n$ items from the crate of $N$."
              ],
              "variations": [
                "**Zero defects in the sample ($k = 0$):** Because $\\binom{K}{0} = 1$, the probability simplifies cleanly to $\\binom{N - K}{n} / \\binom{N}{n}$.",
                "**Expected number of targets:** The mean is still $\\mu = n(K / N)$, identical to the Binomial mean with $p = K / N$.",
                "**Large-lot shortcut:** When your sample takes less than $5\\%$ of a huge batch ($n < 0.05 N$), sampling without replacement barely changes the odds, so Binomial with $p = K / N$ gives a very close approximation."
              ],
              "example": "A crate of $N = 10$ circuit breakers holds $K = 3$ bad units and $7$ good units. Drawing $n = 4$ breakers without replacement gives $P(X = 1) = \\dfrac{\\binom{3}{1}\\binom{7}{3}}{\\binom{10}{4}} = \\dfrac{3 \\times 35}{210} = 0.50$ ($50\\%$).",
              "trap": "Quick error check before computing: the two upper numbers in the numerator MUST add up to $N$ ($K + (N - K) = N$), and the two lower numbers MUST add up to $n$ ($k + (n - k) = n$).",
              "problem": "A crate holds $N = 10$ breakers ($K = 3$ bad, $7$ good). You draw $n = 4$ **without replacement**. What is the exact probability that exactly $k = 1$ breaker is bad?",
              "answer": "**$0.50$** ($50\\%$)",
              "walkthrough": "Because you are drawing $n = 4$ items **without replacement** from a small crate of $N = 10$ breakers, the defect odds shift after each pick, so Binomial does not apply and you must use the Hypergeometric distribution. Step 1 (identify counts): $N = 10$ total, $K = 3$ bad, $N - K = 7$ good, sample size $n = 4$, and we want $k = 1$ bad breaker paired with $n - k = 3$ good breakers. Step 2 (compute the three combinations): $\\binom{3}{1} = 3$, $\\binom{7}{3} = \\frac{7 \\times 6 \\times 5}{3 \\times 2 \\times 1} = 35$, and $\\binom{10}{4} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = 210$. Step 3 (divide): $P(X = 1) = \\frac{3 \\times 35}{210} = \\frac{105}{210} = 0.50$ ($50\\%$)."
            },
            {
              "label": "4. Geometric Distribution (Trials Until First Success)",
              "eq": "\\begin{aligned} P(X = k) &= (1 - p)^{k - 1} p \\\\ \\mu &= \\frac{1}{p}, \\quad \\sigma^2 = \\frac{1 - p}{p^2} \\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "trial number on which your **very first** success happens (`1, 2, 3, ...`)"
                ],
                [
                  "$p$",
                  "constant probability of success on each independent attempt"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "average number of trials needed ($1 / p$) and the variance of that trial count"
                ]
              ],
              "steps": [
                "Confirm the story repeats independent yes/no trials until the **first** success occurs (with no fixed total trial count $n$).",
                "Translate 'first success on trial $k$' into exactly $k - 1$ straight failures followed by `1` success on trial $k$.",
                "Multiply $(1 - p)^{k - 1} \\cdot p$, and use $\\mu = 1 / p$ for the average number of attempts needed."
              ],
              "variations": [
                "**Needing more than $k$ tries:** To take strictly more than $k$ attempts, the first $k$ attempts must all fail, so $P(X > k) = (1 - p)^k$.",
                "**Memoryless property:** Failing the first $5$ tries does not make the $6$th try any more or less likely to succeed—past failures carry no memory.",
                "**Solving backward for $p$:** If an experiment requires $\\mu$ attempts on average to succeed once, then the single-attempt probability is $p = 1 / \\mu$."
              ],
              "example": "A standby generator starter ignites with probability $p = 0.25$ on each independent push. Getting the first ignition on push $3$ requires two misses then a hit: $(0.75)^2(0.25) = 0.5625(0.25) = 0.140625$ ($14.06\\%$), and on average it takes $\\mu = 1 / 0.25 = 4$ pushes.",
              "trap": "Read the wording carefully: in this standard form, $k$ counts **total trials including the winning success** (starting at `1`), NOT just the failures before the success (which would start at `0` and have mean $(1 - p)/p$).",
              "problem": "A standby generator starts with probability $p = 0.25$ on each independent push. Find the probability that its **first** start happens on the 3rd push, and the average number of pushes needed.",
              "answer": "**$0.1406$** ($14.06\\%$); average **$\\mu = 4$ pushes**",
              "walkthrough": "We are counting independent attempts until the **very first** success occurs, which is the exact definition of the Geometric distribution. Step 1 (set the failure and success chances): each push succeeds with $p = 0.25$ and fails with $1 - p = 0.75$. Step 2 (compute $P(X = 3)$): for the first start to happen on the $3$rd push, pushes $1$ and $2$ must fail and push $3$ must succeed, giving $(0.75)^2(0.25)$. Evaluate step by step: $(0.75)^2 = 0.5625$, and $0.5625 \\times 0.25 = 0.140625$, which rounds to $0.1406$ ($14.06\\%$). Step 3 (expected pushes): because each push has a $1$-in-$4$ chance of working, the average number of pushes including the start is $\\mu = 1 / p = 1 / 0.25 = 4$ pushes."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Expanding Beyond the Basics: Negative Binomial & Multinomial Distributions",
          "body": "Two natural upgrades complete the discrete distribution toolkit. First, the **Negative Binomial** distribution generalizes the **Geometric** distribution from waiting for the **1st** success to waiting for the **$r$-th** success (e.g., testing relays until you catch the 3rd bad unit). Second, the **Multinomial** distribution generalizes the **Binomial** distribution from **2** outcomes (pass/fail) to **$k > 2$** mutually exclusive categories (e.g., pass, rework, or scrap).",
          "formulas": [
            {
              "label": "5. Negative Binomial Distribution (Trials Until the r-th Success)",
              "eq": "\\begin{aligned} P(X = k) &= \\binom{k - 1}{r - 1} p^r (1 - p)^{k - r} \\quad (k = r,\\, r+1,\\, \\dots) \\\\ \\mu &= \\frac{r}{p}, \\quad \\sigma^2 = \\frac{r(1 - p)}{p^2} \\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "total number of independent trials needed to hit the **$r$-th** success (including that final winning trial)"
                ],
                [
                  "$r$",
                  "target number of successes you are waiting to reach ($r = 1$ collapses identically to the Geometric distribution)"
                ],
                [
                  "$p$",
                  "constant probability of success on each independent trial"
                ],
                [
                  "$\\binom{k - 1}{r - 1}$",
                  "number of ways to arrange the earlier $r - 1$ successes across the first $k - 1$ trials (trial $k$ itself MUST be the $r$-th success)"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "mean ($r / p$) and variance ($r(1 - p) / p^2$) of total trials required"
                ]
              ],
              "steps": [
                "Verify the story waits for the **$r$-th** success across independent yes/no trials with constant chance $p$ (no fixed total trial cap $n$).",
                "Lock the final trial $k$ as a success, leaving $r - 1$ successes and $k - r$ failures to arrange inside the earlier $k - 1$ trials using $\\binom{k - 1}{r - 1}$.",
                "Multiply $\\binom{k - 1}{r - 1} \\cdot p^r \\cdot (1 - p)^{k - r}$, and use $\\mu = r / p$ for the expected number of trials needed."
              ],
              "variations": [
                "**Geometric special case ($r = 1$):** Setting $r = 1$ makes $\\binom{k-1}{0} = 1$, reducing the formula directly to Geometric $P(X = k) = (1 - p)^{k - 1} p$ with $\\mu = 1 / p$.",
                "**Alternate 'failures-only' textbook convention:** Some textbooks define $Y = k - r$ as the number of *failures before* the $r$-th success, giving $P(Y = y) = \\binom{y + r - 1}{r - 1} p^r (1 - p)^y$, mean $\\mu_Y = r(1 - p)/p$, and the exact same variance $\\sigma^2 = r(1 - p)/p^2$.",
                "**Sum of $r$ independent Geometric waits:** Think of Negative Binomial total trials as $r$ back-to-back Geometric waiting times—means add ($r \\times 1/p$) and variances add ($r \\times (1 - p)/p^2$)."
              ],
              "example": "Suppose each independently tested circuit breaker has a $p = 0.40$ chance of being flagged for calibration. Catching the $r = 3$rd flagged breaker on exactly the $k = 5$th test requires $2$ flagged units in the first $4$ tests and a flagged unit on test $5$: $\\binom{4}{2}(0.40)^3(0.60)^2 = 6(0.064)(0.36) = 0.13824$ ($13.82\\%$). Average tests needed: $\\mu = 3/0.40 = 7.5$ breakers.",
              "trap": "Do NOT use Binomial $\\binom{k}{r}$! The last trial $k$ is **forced** to be the $r$-th success, so you only choose positions for the first **$r - 1$** successes out of the first **$k - 1$** trials. Also check whether a problem counts total trials ($k$) or failures only ($k - r$).",
              "problem": "Each independently tested breaker needs calibration with constant probability $p = 0.40$. What is the probability that the **$3$rd** breaker needing calibration is found on exactly the **$5$th** test, and what are the mean $\\mu$ and standard deviation $\\sigma$ of total tests needed?",
              "answer": "**$P(X = 5) = 0.1382$** ($13.82\\%$); **$\\mu = 7.5$ tests**, **$\\sigma = 3.354$ tests**.",
              "walkthrough": "Because we keep testing independent breakers until the **$r = 3$rd** flagged unit appears (rather than stopping at a fixed sample size), this is a **Negative Binomial** problem with $r = 3$, $k = 5$, and $p = 0.40$ (so $1 - p = 0.60$). Step 1 (count valid arrangements): the $5$th test *must* be the $3$rd flagged breaker, leaving $r - 1 = 2$ flagged breakers placed among the first $k - 1 = 4$ tests: $\\binom{4}{2} = \\frac{4!}{2!\\,2!} = \\frac{24}{4} = 6$ ways. Step 2 (compute sequence probability): every valid arrangement has $3$ flagged units and $5 - 3 = 2$ unflagged units, giving $(0.40)^3(0.60)^2 = 0.064 \\times 0.36 = 0.02304$. Step 3 (multiply): $P(X = 5) = 6 \\times 0.02304 = 0.13824$, which rounds to **$0.1382$** ($13.82\\%$). Step 4 (mean and spread): $\\mu = \\frac{r}{p} = \\frac{3}{0.40} = 7.5$ tests, variance $\\sigma^2 = \\frac{r(1 - p)}{p^2} = \\frac{3(0.60)}{0.16} = \\frac{1.8}{0.16} = 11.25$, and standard deviation $\\sigma = \\sqrt{11.25} \\approx 3.354$ tests."
            },
            {
              "label": "6. Multinomial Distribution (Fixed n Trials With k > 2 Categories)",
              "eq": "\\begin{aligned} P(X_1 = x_1, \\dots, X_k = x_k) &= \\frac{n!}{x_1!\\,x_2!\\cdots x_k!}\\,p_1^{x_1} p_2^{x_2} \\cdots p_k^{x_k} \\\\ E[X_i] &= np_i, \\quad \\text{Var}(X_i) = np_i(1 - p_i), \\quad \\text{Cov}(X_i, X_j) = -np_i p_j \\;(i \\ne j) \\end{aligned}",
              "vars": [
                [
                  "$n$",
                  "fixed total number of independent trials (counts must satisfy $x_1 + x_2 + \\dots + x_k = n$)"
                ],
                [
                  "$k$",
                  "number of mutually exclusive outcome categories on each trial ($k > 2$; $k = 2$ reduces to Binomial)"
                ],
                [
                  "$x_1, \\dots, x_k$",
                  "target counts requested in each category (non-negative integers summing to $n$)"
                ],
                [
                  "$p_1, \\dots, p_k$",
                  "constant single-trial probabilities for each category (must satisfy $p_1 + p_2 + \\dots + p_k = 1$)"
                ],
                [
                  "$\\text{Cov}(X_i, X_j)$",
                  "covariance between two different category counts—always **negative** ($-np_i p_j$) because putting one more item into category $i$ leaves fewer slots for category $j$"
                ]
              ],
              "steps": [
                "Verify both sum checks first: target counts must add up to $n$ ($\\sum x_i = n$) and single-trial probabilities must add up to $1.00$ ($\\sum p_i = 1$).",
                "Compute the multinomial coefficient $\\dfrac{n!}{x_1!\\,x_2!\\cdots x_k!}$ (counting distinct ways to assign all $n$ trials across the $k$ categories).",
                "Raise each category probability $p_i$ to its matching count $x_i$, multiply them together, and multiply by the multinomial coefficient."
              ],
              "variations": [
                "**Binomial special case ($k = 2$):** With two categories (success $x$ and failure $n - x$), $\\frac{n!}{x!(n-x)!} p^x (1-p)^{n-x}$ is literally the Binomial probability mass function (PMF).",
                "**Marginal view of a single category $X_i$:** Ignoring which non-$i$ category the other items land in turns any one category count $X_i$ into a plain Binomial($n, p_i$) variable with mean $np_i$ and variance $np_i(1 - p_i)$.",
                "**Zero-count categories:** If a category has $x_i = 0$, remember $0! = 1$ and $p_i^0 = 1$, so that category drops cleanly out of both the factorial denominator and the product."
              ],
              "example": "Inspecting $n = 6$ resistors where each falls into Pass ($p_1 = 0.70$), Rework ($p_2 = 0.20$), or Scrap ($p_3 = 0.10$), the probability of getting $4$ Pass, $1$ Rework, and $1$ Scrap is $\\frac{6!}{4!\\,1!\\,1!}(0.70)^4(0.20)^1(0.10)^1 = 30(0.2401)(0.02) = 0.14406$ ($14.41\\%$).",
              "trap": "Always verify $\\sum x_i = n$ and $\\sum p_i = 1$ before multiplying—if the prompt leaves out the last category's probability or count, subtract the others from $1$ or $n$ first. Also never apply Multinomial when sampling **without replacement** from a small finite crate.",
              "problem": "From a large production line, each independent resistor is classified as **Pass** ($70\\%$), **Rework** ($20\\%$), or **Scrap** ($10\\%$). If you inspect $n = 6$ resistors, find the exact probability of getting $4$ Pass, $1$ Rework, and $1$ Scrap, plus the expected count $E[X_1]$ and covariance $\\text{Cov}(X_1, X_2)$.",
              "answer": "**$P(4, 1, 1) = 0.1441$** ($14.41\\%$); **$E[X_1] = 4.2$ Pass**, **$\\text{Cov}(X_1, X_2) = -0.84$**.",
              "walkthrough": "Because each of the $n = 6$ independent resistors lands in one of $k = 3$ mutually exclusive categories (more than two!), the **Multinomial distribution** extends the Binomial rule to handle all three counts simultaneously. Step 1 (check totals): counts sum to $4 + 1 + 1 = 6 = n$, and probabilities sum to $0.70 + 0.20 + 0.10 = 1.00$. Step 2 (multinomial coefficient): $\\frac{6!}{4!\\,1!\\,1!} = \\frac{720}{24 \\times 1 \\times 1} = 30$ distinct orderings. Step 3 (probability of one ordering): compute $(0.70)^4 = 0.2401$, $(0.20)^1 = 0.20$, and $(0.10)^1 = 0.10$; multiply them together: $0.2401 \\times 0.20 \\times 0.10 = 0.004802$. Step 4 (combine): $30 \\times 0.004802 = 0.14406$, which rounds to **$0.1441$** ($14.41\\%$). Finally, the expected Pass count is $E[X_1] = 6(0.70) = 4.2$, and the covariance between Pass and Rework is $\\text{Cov}(X_1, X_2) = -np_1 p_2 = -6(0.70)(0.20) = -0.84$ (negative because each extra Pass resistor takes one slot away from Rework)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Discrete Model Selector: Binomial vs. Hypergeometric vs. Poisson vs. Geometric",
          "headers": [
            "Model",
            "Key Clue & Assumptions",
            "When It Fails / Switch To..."
          ],
          "rows": [
            [
              "**Binomial**",
              "Fixed $n$ independent yes/no trials with a constant success probability $p$ (sampling with replacement, or from a huge lot where $n < 0.05 N$).",
              "Fails when drawing **without replacement** from a small finite batch because $p$ shifts on every pick—switch to **Hypergeometric**."
            ],
            [
              "**Hypergeometric**",
              "Drawing $n$ items **without replacement** from a known finite lot of size $N$ containing $K$ defective or target items.",
              "When $N$ is very large ($n < 0.05 N$), Binomial with $p = K / N$ is a fast, accurate shortcut."
            ],
            [
              "**Poisson**",
              "Counting random independent arrivals over a fixed span of **time, length, or area** with average rate $\\lambda$ and no fixed upper cap $n$.",
              "Fails if events arrive in clusters rather than independently, or if you forget to **scale $\\lambda$** to the prompt's exact window."
            ],
            [
              "**Geometric**",
              "Repeating independent yes/no trials until the **very first success** ($\\mu = 1 / p$ counting total trials, or $(1 - p)/p$ counting only prior failures).",
              "Check whether the problem counts total trials (`k = 1, 2, ...`) or prior failures (`k = 0, 1, ...`), and verify that attempts remain independent."
            ]
          ],
          "note": "Always check two clues first: is there a fixed total trial count $n$, and are items sampled WITH or WITHOUT replacement?",
          "problem": "Match each engineering scenario to its exact discrete model: (1) drawing $4$ relays without replacement from a box of $12$ containing $3$ defective units; (2) counting lightning trips along $10\\text{ km}$ of line in one month; (3) counting start attempts until an engine first ignites.",
          "answer": "(1) **Hypergeometric**, (2) **Poisson**, (3) **Geometric**.",
          "walkthrough": "Walk through the two decision clues for each scenario. In **(1)**, you pull $4$ relays out of a small box of $12$ **without replacement**, so each pick changes the remaining ratio of good and defective relays—that matches the **Hypergeometric** distribution. In **(2)**, lightning trips occur randomly across a continuous span of distance ($10\\text{ km}$) and time ($1\\text{ month}$) with no fixed maximum trial count $n$—that is a classic **Poisson** arrival process. In **(3)**, you repeat independent start attempts until the **very first** ignition succeeds, with no preset cap on tries—that defines the **Geometric** distribution."
        }
      ]
    },
    {
      "id": "eda-continuous",
      "heading": "4. Continuous Distributions (Measuring Smooth Values — EDA 2)",
      "lead": "Smooth measurements like voltage, weight, or waiting time can take any decimal value—not just whole numbers. For continuous curves described by a **probability density function (PDF)**, probability equals the **area under the curve** between two boundary values.",
      "blocks": [
        {
          "type": "concept",
          "title": "Probability Density Function (PDF), Cumulative Distribution Function (CDF) & The Three Core Continuous Distributions",
          "body": "The total area under any valid **probability density function (PDF)** $f(x)$ equals `1` ($\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$). Its running total—the **cumulative distribution function (CDF)**, $F(x) = P(X \\le x)$—gives all area to the left of $x$, so the probability of falling between $a$ and $b$ is simply $P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a)$. Because a single exact point on a continuous line has zero width, **$P(X = c) = 0$**, which means $<$ and $\\le$ always produce the exact same probability.",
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
                  "constant probability density height between $a$ and $b$ (and `0` outside that interval)"
                ],
                [
                  "$c, d$",
                  "lower and upper bounds of your target sub-interval inside $[a, b]$"
                ],
                [
                  "$\\mu, \\sigma^2$",
                  "midpoint mean and variance of the uniform distribution"
                ]
              ],
              "steps": [
                "Identify the full interval $[a, b]$ and compute its total width $b - a$.",
                "For any slice $[c, d]$ inside $[a, b]$, divide the slice width $(d - c)$ by the full width $(b - a)$—that ratio is literally the fraction of the rectangle's area.",
                "Use the midpoint $(a + b) / 2$ for the mean and $(b - a)^2 / 12$ for the variance, taking the square root if you need standard deviation $\\sigma$."
              ],
              "variations": [
                "**Left-tail cumulative distribution function (CDF):** For any $x$ inside $[a, b]$, $P(X \\le x) = F(x) = (x - a) / (b - a)$.",
                "**Finding a specific percentile $x_p$:** Set $(x_p - a) / (b - a) = p$ and rearrange to $x_p = a + p(b - a)$.",
                "**Target slice extending outside $[a, b]$:** Clamp $c$ up to $a$ or $d$ down to $b$ before subtracting, because zero probability sits outside $[a, b]$."
              ],
              "example": "If waiting time is uniformly distributed on $[0, 12]$ minutes, the chance of waiting between $3$ and $9$ minutes is $(9 - 3) / (12 - 0) = 6 / 12 = 0.50$ ($50\\%$), with mean $\\mu = 6.0$ minutes and variance $\\sigma^2 = 12^2 / 12 = 12\\text{ min}^2$.",
              "trap": "Do NOT stop at dividing $(b - a)^2$ by `12` when a question asks for standard deviation $\\sigma$—that gives variance $\\sigma^2$, so remember to take the square root: $\\sigma = (b - a) / \\sqrt{12}$.",
              "problem": "Waiting time is uniformly distributed on $[0, 12]\\text{ min}$. Find $P(3 \\le X \\le 9)$, the mean $\\mu$, and the standard deviation $\\sigma$.",
              "answer": "**$P = 0.50$** ($50\\%$), **$\\mu = 6\\text{ min}$**, **$\\sigma = 3.464\\text{ min}$**",
              "walkthrough": "In a Continuous Uniform distribution on $[0, 12]$ minutes, every wait time in the interval is equally likely, so probability is simply the fraction of total interval width covered by your target window. Step 1 (probability): the target window runs from $c = 3$ to $d = 9$ (width $9 - 3 = 6$ minutes) inside a full span of $12 - 0 = 12$ minutes, so $P(3 \\le X \\le 9) = \\frac{6}{12} = 0.50$ ($50\\%$). Step 2 (mean): the center of a flat rectangle is its exact midpoint, $\\mu = \\frac{0 + 12}{2} = 6.0\\text{ minutes}$. Step 3 (standard deviation): first compute variance $\\sigma^2 = \\frac{(12 - 0)^2}{12} = \\frac{144}{12} = 12\\text{ min}^2$, then take the square root to return to plain minutes: $\\sigma = \\sqrt{12} \\approx 3.464\\text{ minutes}$."
            },
            {
              "label": "2. Normal Distribution (Bell Curve) Z-Score",
              "eq": "Z = \\frac{X - \\mu}{\\sigma}",
              "diagram": {
                "id": "eda-normal-empirical",
                "caption": "Standard Normal bell curve illustrating the 68-95-99.7 Empirical Rule: about 68.3% of values fall within 1 standard deviation of the mean, 95.4% within 2, and 99.7% within 3."
              },
              "vars": [
                [
                  "$Z$",
                  "standard Z-score telling you how many standard deviations $X$ sits above (`+`) or below (`-`) the mean"
                ],
                [
                  "$X$",
                  "raw measurement on the original physical scale"
                ],
                [
                  "$\\mu$",
                  "population mean (the exact center peak of the symmetric bell curve)"
                ],
                [
                  "$\\sigma$",
                  "population standard deviation (controls how wide or narrow the bell curve spreads)"
                ]
              ],
              "steps": [
                "Convert each raw boundary value $X$ into its Z-score using $Z = (X - \\mu) / \\sigma$.",
                "Look up the left-tail cumulative probability $\\Phi(Z)$ in a standard Normal Z-table (or apply the 68–95–99.7 Empirical Rule when $Z$ lands on $\\pm 1, \\pm 2,$ or $\\pm 3$).",
                "Use $\\Phi(Z)$ directly for 'less than', subtract $1 - \\Phi(Z)$ for 'greater than', and subtract $\\Phi(Z_2) - \\Phi(Z_1)$ for 'between two values'."
              ],
              "variations": [
                "**Solving backward for $X$ from a percentile:** Look up the Z-score matching your target left-tail probability, then un-standardize with $X = \\mu + Z\\sigma$.",
                "**Empirical Rule (68–95–99.7 benchmarks):** Roughly **$68.27\\%$** of Normal values sit within $\\mu \\pm 1\\sigma$, **$95.45\\%$** within $\\mu \\pm 2\\sigma$, and **$99.73\\%$** within $\\mu \\pm 3\\sigma$.",
                "**Mirror symmetry shortcut:** Because the bell curve is perfectly symmetric around `0`, the left tail below $-z$ equals the right tail above $+z$: $\\Phi(-z) = 1 - \\Phi(z)$."
              ],
              "example": "Suppose resistors follow a Normal distribution with $\\mu = 100\\,\\Omega$ and $\\sigma = 5\\,\\Omega$. A resistance of $X = 110\\,\\Omega$ has Z-score $Z = (110 - 100) / 5 = +2.0$, and the right tail above $Z = +2.0$ contains $1 - 0.97725 = 0.02275$, or about $2.28\\%$ of resistors.",
              "trap": "Always check the shaded diagram at the top of your exam's Z-table: some tables list total left-tail area from $-\\infty$ to $Z$, while others list only the half-bell slice from $0$ to $Z$ (which requires adding $0.5000$ for the left half).",
              "problem": "Resistors follow a Normal distribution with $\\mu = 100\\,\\Omega$ and $\\sigma = 5\\,\\Omega$. What percentage of resistors exceed $110\\,\\Omega$?",
              "answer": "**$2.28\\%$** ($Z = +2.0$)",
              "walkthrough": "Because the resistor values follow a Normal distribution with known mean $\\mu = 100\\,\\Omega$ and standard deviation $\\sigma = 5\\,\\Omega$, we standardize $X = 110\\,\\Omega$ into a Z-score so we can read the standard Normal cumulative distribution function (CDF) table. Step 1 (compute $Z$): $Z = \\frac{110 - 100}{5} = \\frac{10}{5} = +2.0$, meaning $110\\,\\Omega$ lies exactly $2$ standard deviations above the mean. Step 2 (look up left-tail area): from the standard Normal table, $\\Phi(2.0) = 0.97725$ (often rounded to $0.9772$). Step 3 (find the upper tail): since the question asks for resistors **exceeding** $110\\,\\Omega$, subtract from $1$: $P(X > 110) = 1 - 0.97725 = 0.02275$, which rounds to $0.0228$, or **$2.28\\%$**. (Quick Empirical Rule sanity check: $95.45\\%$ falls within $\\pm 2\\sigma$, leaving $4.55\\%$ across both tails, and half of $4.55\\%$ is $2.28\\%$.)"
            },
            {
              "label": "3. Exponential Distribution, Reliability & Mean Time Between Failures (MTBF)",
              "eq": "\\begin{aligned} f(t) &= \\lambda e^{-\\lambda t}, \\quad R(t) = P(T > t) = e^{-\\lambda t} \\\\ \\text{MTBF} &= \\mu = \\frac{1}{\\lambda}, \\quad \\sigma^2 = \\frac{1}{\\lambda^2} \\end{aligned}",
              "vars": [
                [
                  "$t$",
                  "elapsed operating or waiting time ($t \\ge 0$)"
                ],
                [
                  "$\\lambda$",
                  "constant failure rate or event arrival rate (for example, failures per hour)"
                ],
                [
                  "$R(t)$",
                  "**Reliability**: probability that a component survives **longer** than time $t$"
                ],
                [
                  "$\\text{MTBF}$",
                  "**Mean Time Between Failures** (or **Mean Time to Failure, MTTF**, for non-repairable parts): average lifetime equal to $1 / \\lambda$"
                ],
                [
                  "$\\sigma^2$",
                  "variance of lifetime ($= 1 / \\lambda^2$, meaning standard deviation $\\sigma$ equals the mean $1 / \\lambda$)"
                ]
              ],
              "steps": [
                "Convert mean time between failures (MTBF) to failure rate using $\\lambda = 1 / \\text{MTBF}$, and verify that $\\lambda$ and $t$ use the exact same time unit.",
                "For survival beyond time $t$ ('lasts at least $t$'), evaluate reliability $R(t) = e^{-\\lambda t}$.",
                "For failure before time $t$ ('fails within $t$'), evaluate the cumulative distribution function (CDF) $F(t) = 1 - e^{-\\lambda t}$."
              ],
              "variations": [
                "**Solving backward for warranty time $t$:** Given a target reliability $R$, take natural logs on both sides to find $t = -\\ln(R) / \\lambda$.",
                "**Memoryless property:** $P(T > s + t \\mid T > s) = e^{-\\lambda t}$, meaning a component still working after $s$ hours has the exact same future survival odds as a brand-new unit (valid only for constant random failure rates, not aging wear-out).",
                "**Series system of $n$ independent parts:** Failure rates simply add together ($\\lambda_{\\text{sys}} = \\lambda_1 + \\dots + \\lambda_n$), giving overall system reliability $R_{\\text{sys}}(t) = e^{-\\lambda_{\\text{sys}} t}$."
              ],
              "example": "A protective relay with a constant failure rate of $\\lambda = 0.002$ per hour has a mean time between failures of $\\text{MTBF} = 1 / 0.002 = 500$ hours. Its probability of surviving past $100$ hours is $R(100) = e^{-0.002(100)} = e^{-0.2} \\approx 0.8187$ ($81.87\\%$).",
              "trap": "Always match the time units of $\\lambda$ and $t$ (for instance, convert days into hours if $\\lambda$ is per hour), and double-check whether the problem asks for **survival** ($e^{-\\lambda t}$) or **failure** ($1 - e^{-\\lambda t}$).",
              "problem": "A protective relay has constant failure rate $\\lambda = 0.002/\\text{hr}$. Find its mean time between failures (MTBF) and the probability it survives past $100\\text{ hr}$.",
              "answer": "**$\\text{MTBF} = 500\\text{ hr}$**, **$R(100) = 0.8187$** ($81.87\\%$)",
              "walkthrough": "The key phrase **constant failure rate** tells us to use the Exponential reliability model (random failures with no wear-out). Step 1 (find average lifetime): invert the failure rate $\\lambda = 0.002/\\text{hr}$ to get mean time between failures, $\\text{MTBF} = \\frac{1}{\\lambda} = \\frac{1}{0.002} = 500\\text{ hours}$ (for a non-repairable part, this is also called mean time to failure, MTTF). Step 2 (compute the exponent): both $\\lambda$ and $t = 100\\text{ hours}$ are already in hours, so $-\\lambda t = -(0.002)(100) = -0.20$. Step 3 (evaluate survival reliability): $R(100) = e^{-0.20} \\approx 0.81873$, which rounds to **$0.8187$** ($81.87\\%$ chance of surviving past $100\\text{ hours}$, and $18.13\\%$ chance of failing before $100\\text{ hours}$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Weibull Reliability, Bathtub Hazard Curve & System Reliability",
          "body": "The Exponential model assumes a **constant** failure rate with zero aging. Real motors, bearings, and cable insulation do age over time, so reliability engineers use the **Weibull distribution**, whose shape parameter $\\beta$ reproduces all three stages of the classic bathtub hazard curve: early manufacturing defects, flat useful life, and rising wear-out.",
          "formulas": [
            {
              "label": "Weibull Reliability, Hazard Rate & System Combinations",
              "eq": "\\begin{aligned} R(t) &= e^{-(t/\\eta)^\\beta}, \\quad h(t) = \\frac{\\beta}{\\eta}\\left(\\frac{t}{\\eta}\\right)^{\\beta - 1} \\\\ R_{\\text{series}} &= \\prod_{i=1}^{n} R_i, \\quad R_{\\text{parallel}} = 1 - \\prod_{i=1}^{n}(1 - R_i) \\end{aligned}",
              "diagram": {
                "id": "eda-weibull-bathtub",
                "caption": "Weibull bathtub hazard curve showing decreasing early-defect failure rates (beta less than 1), flat random-failure useful life (beta equals 1), and rising wear-out aging (beta greater than 1)."
              },
              "vars": [
                [
                  "$\\beta$",
                  "shape parameter classifying the failure regime: **$\\beta < 1$** means infant mortality (decreasing hazard), **$\\beta = 1$** reproduces Exponential (constant hazard), and **$\\beta > 1$** means wear-out (increasing hazard)"
                ],
                [
                  "$\\eta$",
                  "scale parameter (**characteristic life**): the exact time when $R(\\eta) = e^{-1} \\approx 36.8\\%$ survive (meaning $63.2\\%$ have failed)"
                ],
                [
                  "$h(t)$",
                  "instantaneous hazard (failure) rate at operating age $t$"
                ],
                [
                  "$R_{\\text{series}}, R_{\\text{parallel}}$",
                  "system reliability for independent parts wired in series (every part must work) versus parallel redundancy (at least one part must work)"
                ]
              ],
              "steps": [
                "Inspect the shape parameter $\\beta$ first to identify the failure regime: $\\beta < 1$ for early burn-in defects, $\\beta = 1$ for constant random failures, or $\\beta > 1$ for aging wear-out.",
                "Substitute $t$, $\\eta$, and $\\beta$ into $R(t) = e^{-(t/\\eta)^\\beta}$ by computing the ratio $t/\\eta$ first, raising it to power $\\beta$, and then taking the negative exponential.",
                "For multi-component reliability blocks, multiply individual reliabilities along a **series** chain, and multiply unreliabilities $(1 - R_i)$ inside a **parallel** backup block before subtracting from `1`."
              ],
              "variations": [
                "**Exponential special case ($\\beta = 1$):** Setting $\\beta = 1$ collapses the Weibull formula identically into Exponential reliability $R(t) = e^{-t / \\eta}$ with constant failure rate $\\lambda = 1 / \\eta$.",
                "**Universal characteristic-life property:** Regardless of the shape $\\beta$, at age $t = \\eta$ the fraction $(t/\\eta)^\\beta$ equals $1$, so exactly $1 - e^{-1} \\approx 63.2\\%$ of units have failed.",
                "**Mixed series–parallel networks:** Simplify each inner parallel redundant block into one equivalent reliability first, then multiply all blocks along the series path."
              ],
              "example": "A motor bearing in its wear-out phase follows a Weibull model with $\\beta = 2.0$ and $\\eta = 1000$ hours. At $t = 500$ hours, the ratio is $500 / 1000 = 0.50$, its square is $0.25$, and survival reliability is $R(500) = e^{-0.25} \\approx 0.7788$ ($77.88\\%$).",
              "trap": "Do not apply the memoryless Exponential model ($\\beta = 1$) to aging bearings, batteries, or cable insulation that have $\\beta > 1$—their risk of failing grows steadily with operating hours.",
              "problem": "A motor bearing has Weibull parameters $\\beta = 2.0$ and $\\eta = 1000\\text{ hr}$. What failure-rate regime does $\\beta = 2.0$ represent, and what is the bearing's reliability at $t = 500\\text{ hr}$?",
              "answer": "**Wear-out (increasing hazard rate)** since $\\beta > 1$; **$R(500) = 0.7788$** ($77.88\\%$).",
              "walkthrough": "Because a mechanical bearing ages with use, we use the Weibull model rather than a constant-rate Exponential model. Step 1 (classify the regime): inspect the shape parameter $\\beta = 2.0$. In the hazard formula $h(t) = \\frac{\\beta}{\\eta}(t/\\eta)^{\\beta - 1}$, substituting $\\beta = 2.0$ leaves $h(t) = \\frac{2}{1000}(t/1000)^1$, which grows linearly with time $t$; therefore, $\\beta > 1$ represents the **wear-out (increasing hazard rate)** stage of the bathtub curve. Step 2 (compute the scaled age): divide $t / \\eta = 500 / 1000 = 0.50$, then raise it to the power $\\beta = 2.0$: $(0.50)^2 = 0.25$. Step 3 (evaluate reliability): $R(500) = e^{-0.25} \\approx 0.77880$, giving **$77.88\\%$** probability of surviving past $500\\text{ hours}$."
            }
          ]
        }
      ]
    },
    {
      "id": "eda-inference",
      "heading": "5. Sampling, Confidence Intervals & Hypothesis Testing (EDA 2)",
      "lead": "Engineers rarely test every bulb or cable a factory produces—instead, you test a manageable random sample ($n$) and use these statistical tools to make reliable judgments about the entire factory output.",
      "blocks": [
        {
          "type": "concept",
          "title": "Central Limit Theorem (CLT) & Confidence Intervals",
          "body": "If you repeatedly draw random samples of size $n$ and compute each sample's average ($\\bar{X}$), the **Central Limit Theorem (CLT)** guarantees that for large samples ($n \\ge 30$), those sample averages cluster into a smooth **Normal bell curve** centered at the true mean $\\mu$—even when the individual raw measurements are heavily skewed. A **confidence interval** uses that bell curve to build a plus-or-minus margin likely to capture the unknown true mean $\\mu$.",
          "formulas": [
            {
              "label": "Central Limit Theorem (CLT) — Standard Error of Sample Mean",
              "eq": "\\begin{aligned} \\sigma_{\\bar{X}} &= \\frac{\\sigma}{\\sqrt{n}} \\\\ Z &= \\frac{\\bar{X} - \\mu}{\\sigma / \\sqrt{n}} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma_{\\bar{X}}$",
                  "**Standard Error**: how much sample averages wobble around the true mean $\\mu$"
                ],
                [
                  "$\\sigma$",
                  "population standard deviation of individual measurements"
                ],
                [
                  "$n$",
                  "sample size (how many independent items are averaged together)"
                ],
                [
                  "$\\bar{X}, \\mu$",
                  "observed sample mean and true population mean"
                ]
              ],
              "steps": [
                "Read carefully to confirm whether the question asks about **one single item** ($X$, using $\\sigma$) or the **average of $n$ items** ($\\bar{X}$, using standard error $\\sigma / \\sqrt{n}$).",
                "Compute the standard error of the sample mean: $\\sigma_{\\bar{X}} = \\sigma / \\sqrt{n}$.",
                "Subtract the population mean and divide by the standard error to get $Z = (\\bar{X} - \\mu) / \\sigma_{\\bar{X}}$, then look up the Normal probability if requested."
              ],
              "variations": [
                "**Cutting standard error in half:** Because $n$ sits inside a square root, cutting the standard error in half requires **$4\\times$ as many samples** (not $2\\times$).",
                "**Finite population correction ($n > 0.05 N$):** When sampling more than $5\\%$ of a finite lot of size $N$ without replacement, multiply the standard error by $\\sqrt{(N - n) / (N - 1)}$.",
                "**Sample proportion $\\hat{p}$:** When tracking a defective fraction instead of a numeric average, the standard error becomes $\\sqrt{p(1 - p) / n}$."
              ],
              "example": "Suppose feeder voltage has population mean $\\mu = 230\\text{ V}$ and population standard deviation $\\sigma = 10\\text{ V}$. For a sample of $n = 25$ readings, the standard error shrinks to $\\sigma_{\\bar{X}} = 10 / \\sqrt{25} = 2.0\\text{ V}$, so an observed sample average of $234\\text{ V}$ has Z-score $Z = (234 - 230) / 2.0 = +2.0$.",
              "trap": "Never forget the $\\sqrt{n}$ factor when a question asks about the **mean of a sample**. Dividing by $\\sigma$ alone applies only to a single individual measurement.",
              "problem": "Feeder voltage has $\\mu = 230\\text{ V}$ and $\\sigma = 10\\text{ V}$. For a random sample of $n = 25$ readings, find the standard error $\\sigma_{\\bar{X}}$ and the $Z$-score of $\\bar{x} = 234\\text{ V}$.",
              "answer": "**$\\sigma_{\\bar{X}} = 2.0\\text{ V}$**, **$Z = +2.0$**",
              "walkthrough": "Because we are evaluating the **average of $n = 25$ readings** rather than a single meter reading, we apply the Central Limit Theorem (CLT) and scale down the spread using the standard error $\\sigma_{\\bar{X}} = \\sigma / \\sqrt{n}$. Step 1 (standard error): compute $\\sqrt{25} = 5$, then divide $\\sigma_{\\bar{X}} = 10 / 5 = 2.0\\text{ V}$. Step 2 (Z-score): measure how many standard errors the sample average $\\bar{x} = 234\\text{ V}$ sits above the population mean $\\mu = 230\\text{ V}$: $Z = \\frac{234 - 230}{2.0} = \\frac{4.0}{2.0} = +2.0$. Notice that a $+4\\text{ V}$ shift would be mild for one reading ($Z = +0.4$), yet for a $25$-reading average it is a notable $+2.0$ standard errors above nominal."
            },
            {
              "label": "Z Confidence Interval (Known σ or Large Sample n ≥ 30)",
              "eq": "\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
              "vars": [
                [
                  "$\\bar{x}$",
                  "sample mean (the center point of your confidence interval)"
                ],
                [
                  "$z_{\\alpha/2}$",
                  "standard Normal critical multiplier: **90% $\\to 1.645$**, **95% $\\to 1.96$**, **99% $\\to 2.576$**"
                ],
                [
                  "$\\sigma$",
                  "known population standard deviation (or sample standard deviation $s$ when $n \\ge 30$)"
                ],
                [
                  "$n$",
                  "sample size"
                ]
              ],
              "steps": [
                "Choose the two-tailed critical multiplier $z_{\\alpha/2}$ matching your confidence level (`1.645` for $90\\%$, `1.96` for $95\\%$, or `2.576` for $99\\%$).",
                "Compute the standard error $\\sigma / \\sqrt{n}$ and multiply by $z_{\\alpha/2}$ to obtain the margin of error $E$.",
                "Subtract and add $E$ around the sample mean to build the interval $[\\bar{x} - E,\\; \\bar{x} + E]$."
              ],
              "variations": [
                "**Required sample size $n$ for a target margin $E$:** Rearrange $E = z_{\\alpha/2}\\sigma/\\sqrt{n}$ to get $n = (z_{\\alpha/2}\\,\\sigma / E)^2$, and ALWAYS round **up** to the next whole integer so your error stays within budget.",
                "**What widens or narrows an interval:** Raising confidence (say from $95\\%$ to $99\\%$) widens the interval because $z_{\\alpha/2}$ grows, whereas taking a larger sample $n$ narrows the interval by shrinking standard error.",
                "**Large sample with unknown $\\sigma$ ($n \\ge 30$):** When $\\sigma$ is unknown but $n \\ge 30$, substituting the sample standard deviation $s$ in place of $\\sigma$ gives a reliable $Z$ confidence interval."
              ],
              "example": "A sample of $n = 36$ cables yields $\\bar{x} = 50.0\\text{ m}$ with known $\\sigma = 3.0\\text{ m}$. At $95\\%$ confidence ($z_{0.025} = 1.96$), the standard error is $3.0 / \\sqrt{36} = 0.50\\text{ m}$ and the margin of error is $E = 1.96(0.50) = 0.98\\text{ m}$, producing the confidence interval $[49.02,\\; 50.98]\\text{ m}$.",
              "trap": "A two-sided $95\\%$ confidence interval splits $\\alpha = 0.05$ equally across **both tails** ($0.025$ on each end), which gives $z_{0.025} = 1.96$—NEVER use the one-tailed cutoff $1.645$ for a $95\\%$ interval.",
              "problem": "A sample of $n = 36$ cables gives $\\bar{x} = 50.0\\text{ m}$ with known $\\sigma = 3.0\\text{ m}$. Build the $95\\%$ confidence interval for $\\mu$ and state what '95% confident' actually means.",
              "answer": "**$[49.02,\\; 50.98]\\text{ m}$**; $95\\%$ of intervals built this way from repeated samples capture the fixed true mean $\\mu$ (it does NOT mean $95\\%$ of individual cables fall inside).",
              "walkthrough": "Because the population standard deviation $\\sigma = 3.0\\text{ m}$ is known (and the sample $n = 36 \\ge 30$ is also large), the $Z$ confidence interval is the exact tool to use. Step 1 (critical value): for $95\\%$ confidence, the remaining $\\alpha = 0.05$ risk splits into $0.025$ in each tail, giving $z_{0.025} = 1.96$. Step 2 (margin of error): compute the standard error $\\sigma / \\sqrt{n} = 3.0 / \\sqrt{36} = 3.0 / 6 = 0.50\\text{ m}$, then multiply by $1.96$ to get $E = 1.96 \\times 0.50 = 0.98\\text{ m}$. Step 3 (bounds): subtract and add $E$ around $\\bar{x} = 50.0\\text{ m}$ to get $50.0 - 0.98 = 49.02\\text{ m}$ and $50.0 + 0.98 = 50.98\\text{ m}$, giving $[49.02, 50.98]\\text{ m}$. Being '$95\\%$ confident' means that if you repeated this 36-cable sampling procedure many times, $95\\%$ of the resulting intervals would contain the fixed true mean $\\mu$."
            },
            {
              "label": "Student's t Confidence Interval (Unknown σ and Small Sample n < 30)",
              "eq": "\\bar{x} \\pm t_{\\alpha/2,\\,n-1}\\frac{s}{\\sqrt{n}}",
              "vars": [
                [
                  "$\\bar{x}, s$",
                  "observed sample mean and sample standard deviation"
                ],
                [
                  "$n$",
                  "small sample size ($n < 30$)"
                ],
                [
                  "$t_{\\alpha/2,\\,n-1}$",
                  "Student's $t$ critical multiplier (wider than $z$) looked up using degrees of freedom $df = n - 1$"
                ]
              ],
              "steps": [
                "Confirm both triggers for Student's $t$: population standard deviation $\\sigma$ is unknown AND the sample is small ($n < 30$, drawn from a roughly bell-shaped population).",
                "Calculate degrees of freedom $df = n - 1$ and look up the two-tailed critical value $t_{\\alpha/2,\\,df}$ from the $t$-table.",
                "Compute standard error $s / \\sqrt{n}$, multiply by $t_{\\alpha/2,\\,df}$ to get margin of error $E$, and form $[\\bar{x} - E,\\; \\bar{x} + E]$."
              ],
              "variations": [
                "**Choosing $Z$ versus $t$:** Known $\\sigma$ (or large $n \\ge 30$) leads to a **$Z$-interval**; unknown $\\sigma$ paired with $n < 30$ requires a **$t$-interval**.",
                "**Approaching the Normal curve:** As sample size $n$ grows larger, $s$ estimates $\\sigma$ more reliably and $t_{\\alpha/2,\\,n-1}$ shrinks smoothly down toward $z_{\\alpha/2}$.",
                "**Solving backward for sample standard deviation $s$:** Given an interval half-width $E$, rearrange to $s = E\\sqrt{n} / t_{\\alpha/2,\\,n-1}$."
              ],
              "example": "A small sample of $n = 16$ batteries gives $\\bar{x} = 12.4\\text{ V}$ and $s = 0.8\\text{ V}$. With degrees of freedom $df = 15$ and $t_{0.025, 15} = 2.131$, the margin of error is $E = 2.131(0.8 / \\sqrt{16}) = 0.4262\\text{ V}$, giving a $95\\%$ confidence interval of $[11.97,\\; 12.83]\\text{ V}$.",
              "trap": "Always look up degrees of freedom **$df = n - 1$** in the $t$-table—looking up row $n$ by mistake gives a critical value that is slightly too narrow.",
              "problem": "A small sample of $n = 16$ batteries gives $\\bar{x} = 12.4\\text{ V}$ and $s = 0.8\\text{ V}$ (unknown $\\sigma$, $t_{0.025, 15} = 2.131$). Why must you use $t$ instead of $Z$, and what is the $95\\%$ confidence interval?",
              "answer": "**$[11.97,\\; 12.83]\\text{ V}$**; use $t$ ($df = 15$) because $\\sigma$ is unknown and $n < 30$, adding extra uncertainty in estimating spread.",
              "walkthrough": "Because the true population standard deviation $\\sigma$ is unknown and the sample size is small ($n = 16 < 30$), estimating spread from sample standard deviation $s$ introduces extra uncertainty; Student's $t$ distribution has heavier tails than the Normal $Z$ curve to account for that uncertainty. Step 1 (degrees of freedom): compute $df = n - 1 = 16 - 1 = 15$, matching the given two-tailed $95\\%$ multiplier $t_{0.025, 15} = 2.131$ (notice it is wider than $z = 1.96$). Step 2 (margin of error): find standard error $s / \\sqrt{n} = 0.8 / \\sqrt{16} = 0.8 / 4 = 0.20\\text{ V}$, then multiply: $E = 2.131 \\times 0.20 = 0.4262\\text{ V}$. Step 3 (bounds): $12.4 - 0.4262 = 11.9738 \\approx 11.97\\text{ V}$ and $12.4 + 0.4262 = 12.8262 \\approx 12.83\\text{ V}$, yielding **$[11.97, 12.83]\\text{ V}$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Hypothesis Test Statistic & Decision Rules",
          "body": "A hypothesis test asks whether sample evidence is strong enough to overturn a default baseline claim called the **null hypothesis** ($H_0: \\mu = \\mu_0$). You calculate how many standard errors your observed sample average sits away from $\\mu_0$, then compare that test statistic against the rejection cutoff set by significance level $\\alpha$.",
          "formulas": [
            {
              "label": "One-Sample Hypothesis Test Statistic (Z-Test & t-Test)",
              "eq": "\\begin{aligned} Z_0 &= \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} \\\\ t_0 &= \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\quad (df = n - 1) \\end{aligned}",
              "diagram": {
                "id": "eda-hypothesis-tails",
                "caption": "Standard Normal rejection regions comparing a two-tailed test (splitting significance level alpha across both ends) against one-tailed tests that place all rejection risk in a single tail."
              },
              "vars": [
                [
                  "$Z_0, t_0$",
                  "computed test statistic measuring how many standard errors $\\bar{x}$ sits away from the claimed mean $\\mu_0$"
                ],
                [
                  "$\\bar{x}$",
                  "observed sample mean from your test data"
                ],
                [
                  "$\\mu_0$",
                  "claimed population mean assumed under the null hypothesis $H_0$"
                ],
                [
                  "$\\sigma, s$",
                  "known population standard deviation (use $Z_0$) or sample standard deviation when $n < 30$ (use $t_0$)"
                ],
                [
                  "$n, df$",
                  "sample size and degrees of freedom ($df = n - 1$ for the one-sample $t$-test)"
                ]
              ],
              "steps": [
                "Write down the null hypothesis $H_0: \\mu = \\mu_0$ and the alternative hypothesis $H_1$ (`≠` for a two-tailed check, `>` for right-tailed, or `<` for left-tailed).",
                "Choose $Z_0$ (known $\\sigma$ or $n \\ge 30$) or $t_0$ (unknown $\\sigma$ with $n < 30$) and calculate the test statistic.",
                "Compare the statistic against the critical value at significance level $\\alpha$ (or check whether **$p\\text{-value} < \\alpha$**): if it lands in the rejection tail, **reject $H_0$**."
              ],
              "variations": [
                "**Two-tailed versus one-tailed cutoffs at $\\alpha = 0.05$:** A two-tailed $Z$-test rejects $H_0$ if $|Z_0| > 1.96$; a one-tailed $Z$-test rejects if $Z_0 > +1.645$ (right-tailed) or $Z_0 < -1.645$ (left-tailed).",
                "**Error types and statistical power:** A Type I error ($\\alpha$) is a false alarm (rejecting a true $H_0$), a Type II error ($\\beta$) is a missed real shift (failing to reject a false $H_0$), and **Statistical Power $= 1 - \\beta$** is your probability of catching a real shift.",
                "**Other statistical test families:** Use **Chi-square ($\\chi^2$)** to test variance or category counts, and use **analysis of variance (ANOVA, $F$-test)** whenever you compare **3 or more** group averages simultaneously."
              ],
              "example": "A utility claims nominal voltage $\\mu_0 = 230\\text{ V}$ with known $\\sigma = 10\\text{ V}$, and $n = 25$ readings average $\\bar{x} = 235\\text{ V}$. The test statistic is $Z_0 = (235 - 230) / (10 / \\sqrt{25}) = 5 / 2 = +2.50$. Because $|2.50| > 1.96$, we **reject $H_0$** at two-tailed $\\alpha = 0.05$.",
              "trap": "'Fail to reject $H_0$' does NOT prove that $H_0$ is true—it only means your sample did not supply strong enough evidence to overturn the baseline claim.",
              "problem": "A utility claims $\\mu_0 = 230\\text{ V}$ with known $\\sigma = 10\\text{ V}$. A sample of $n = 25$ readings averages $\\bar{x} = 235\\text{ V}$. Compute $Z_0$ and decide at two-tailed $\\alpha = 0.05$.",
              "answer": "**$Z_0 = +2.50$** $\\implies$ **Reject $H_0$** (since $|2.50| > 1.96$).",
              "walkthrough": "We are testing the baseline claim $H_0: \\mu = 230\\text{ V}$ against the two-sided alternative $H_1: \\mu \\ne 230\\text{ V}$. Because the population standard deviation $\\sigma = 10\\text{ V}$ is known, a one-sample $Z$-test is the right tool. Step 1 (standard error): compute $\\sigma / \\sqrt{n} = 10 / \\sqrt{25} = 10 / 5 = 2.0\\text{ V}$. Step 2 (test statistic): measure how many standard errors $\\bar{x} = 235\\text{ V}$ lies above $230\\text{ V}$: $Z_0 = \\frac{235 - 230}{2.0} = \\frac{5.0}{2.0} = +2.50$. Step 3 (decision): at two-tailed significance level $\\alpha = 0.05$, the rejection regions start beyond $\\pm z_{0.025} = \\pm 1.96$. Because $|2.50| > 1.96$ (corresponding to a two-tailed $p\\text{-value} \\approx 0.0124 < 0.05$), the deviation is too large to chalk up to sampling luck, so we **reject $H_0$**."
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
              "$H_0$ is the default 'nothing changed / status quo' claim (it always contains `=`). $H_1$ is the research or alarm claim you are checking—either one-sided (`>` or `<`) or two-sided (`≠`)."
            ],
            [
              "**Decision Rule ($p$-value vs. $\\alpha$)**",
              "The **$p$-value** is the probability of seeing sample data at least this extreme if $H_0$ were actually true. Whenever **$p\\text{-value} < \\alpha$** (the preset false-alarm cutoff, usually `0.05`), **reject $H_0$**."
            ],
            [
              "**Type I Error ($\\alpha$)**",
              "Rejecting $H_0$ when $H_0$ was actually **TRUE**—in plain terms, a **false alarm** (false positive)."
            ],
            [
              "**Type II Error ($\\beta$) & Power**",
              "Failing to reject $H_0$ when $H_0$ was actually **FALSE**—a **missed catch** (false negative). **Statistical Power $= 1 - \\beta$** is the chance of correctly detecting a real shift."
            ],
            [
              "**Choosing the Test**",
              "Use a **$Z$-test** when $\\sigma$ is known or $n \\ge 30$; a **$t$-test** when $\\sigma$ is unknown and $n < 30$; **Chi-square ($\\chi^2$)** for variance, goodness-of-fit, or category independence; and **analysis of variance (ANOVA, $F$-test)** when comparing **3 or more** group averages at once."
            ]
          ],
          "problem": "A test yields $p\\text{-value} = 0.032$ at significance level $\\alpha = 0.05$. Do you reject $H_0$, what is the confidence level $1 - \\alpha$, and which error type could you possibly be making right now?",
          "answer": "**Reject $H_0$** ($0.032 < 0.05$); confidence level $= 1 - 0.05 = \\mathbf{95\\%}$; the only possible error after rejecting $H_0$ is a **Type I error ($\\alpha$)** (false alarm).",
          "walkthrough": "Start with the decision rule comparing the $p$-value against the significance level $\\alpha$: since $0.032 < 0.05$, seeing sample data this unusual under $H_0$ is too unlikely to ignore, so we **reject $H_0$**. Next, the matching confidence level is $1 - \\alpha = 1 - 0.05 = 0.95$, or **$95\\%$**. Finally, ask which mistake is still logically possible once you reject $H_0$: a Type II error only happens when you *fail* to reject $H_0$, so after rejecting $H_0$ the only mistake you could possibly be making is a **Type I error**—sounding a false alarm when $H_0$ was actually true."
        },
        {
          "type": "table",
          "caption": "Statistical Test Selector: Z vs. t vs. Chi-Square (χ²) vs. F (ANOVA)",
          "headers": [
            "Test",
            "When to Use It",
            "Core Assumptions & Failure Case"
          ],
          "rows": [
            [
              "**$Z$-test / $Z$ Confidence Interval**",
              "Testing or estimating a population mean $\\mu$ when **$\\sigma$ is known** (or the sample is large, $n \\ge 30$), or testing a large-sample proportion $p$.",
              "Breaks down on small samples ($n < 30$) with unknown $\\sigma$: using $Z$ makes intervals too narrow and inflates false alarms—switch to **$t$**."
            ],
            [
              "**$t$-test / $t$ Confidence Interval**",
              "Testing a single mean with **unknown $\\sigma$ and $n < 30$** (degrees of freedom $df = n - 1$), paired before-and-after differences, or comparing **2 group means**.",
              "Assumes independent readings and a roughly symmetric, bell-shaped population for small $n$; severe outliers distort both $\\bar{x}$ and $s$."
            ],
            [
              "**Chi-Square ($\\chi^2$)**",
              "Testing a single **population variance $\\sigma^2$** ($df = n - 1$), **goodness-of-fit** to a theoretical distribution, or **independence** in a contingency table ($df = (r - 1)(c - 1)$).",
              "The variance $\\chi^2$ test is very sensitive to non-normal data, and count-based $\\chi^2$ tests lose accuracy whenever expected cell counts drop below $5$."
            ],
            [
              "**Analysis of Variance (ANOVA, $F$-test)**",
              "Comparing **$3$ or more group means** simultaneously ($H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_k$) or comparing two sample variances ($F = s_1^2 / s_2^2$).",
              "Running many pairwise $t$-tests inflates the overall false-alarm rate! One-way ANOVA assumes **independence**, **within-group normality**, and **equal group variances (homoscedasticity)**."
            ]
          ],
          "problem": "An engineer compares average breakdown voltage across **4 cable suppliers** using 5 samples per supplier. Why should they run **One-Way Analysis of Variance (ANOVA, $F$-test)** instead of six separate two-sample $t$-tests, and what three assumptions must hold?",
          "answer": "Repeated pairwise $t$-tests inflate the overall **Type I error (false-alarm) rate** above $\\alpha$; ANOVA tests all 4 means at once assuming **independence**, **within-group normality**, and **equal variances (homoscedasticity)**.",
          "walkthrough": "Comparing $4$ suppliers pairwise requires $\\binom{4}{2} = 6$ separate two-sample $t$-tests. If each individual test carries a $5\\%$ false-alarm risk ($\\alpha = 0.05$), running six tests compounds the overall chance of flagging at least one bogus difference well above $5\\%$ (up to roughly $1 - 0.95^6 \\approx 26.5\\%$ if independent). **One-Way Analysis of Variance (ANOVA)** solves this by testing all four means together in a single $F$-test that keeps the overall Type I error rate anchored at $\\alpha$, provided three assumptions hold: (1) observations are **independent**, (2) readings within each supplier are roughly **Normal**, and (3) all suppliers share roughly **equal variances (homoscedasticity)**."
        },
        {
          "type": "concept",
          "title": "One-Way Analysis of Variance (ANOVA) Table (SSB, SSW, MSB, MSW & F-Statistic)",
          "body": "**Analysis of variance (ANOVA)** tests whether three or more group averages differ by comparing two kinds of variation: **between-group variation (MSB)**, which measures how far apart the group averages sit, versus **within-group variation (MSW)**, which measures ordinary random scatter inside each group. If the ratio $F_0 = \\text{MSB} / \\text{MSW}$ is much larger than $1$, at least one group mean genuinely differs from the others.",
          "formulas": [
            {
              "label": "One-Way ANOVA Sum-of-Squares & F-Ratio",
              "eq": "\\begin{aligned} \\text{SST} &= \\text{SSB} + \\text{SSW} \\\\ \\text{MSB} &= \\frac{\\text{SSB}}{k - 1}, \\quad \\text{MSW} = \\frac{\\text{SSW}}{N - k} \\\\ F_0 &= \\frac{\\text{MSB}}{\\text{MSW}} \\quad \\big(df_1 = k - 1,\\; df_2 = N - k\\big) \\end{aligned}",
              "vars": [
                [
                  "$k, N$",
                  "number of groups or treatments ($k$) and total number of measurements across all groups combined ($N$)"
                ],
                [
                  "$\\text{SSB}, \\text{SSW}$",
                  "Sum of Squares Between groups (treatment signal) and Sum of Squares Within groups (random error/residual scatter)"
                ],
                [
                  "$\\text{MSB}, \\text{MSW}$",
                  "Mean Square Between groups and Mean Square Within groups (each sum of squares divided by its own degrees of freedom)"
                ],
                [
                  "$F_0$",
                  "ANOVA $F$-test ratio (always right-tailed: reject $H_0$ whenever $F_0 > F_{\\alpha,\\,k-1,\\,N-k}$)"
                ]
              ],
              "steps": [
                "Compute the degrees of freedom ($df$) first: between groups $df_1 = k - 1$, within groups $df_2 = N - k$, and total $df_{\\text{total}} = N - 1$.",
                "Convert raw sums of squares into average variance estimates by dividing $\\text{MSB} = \\text{SSB} / (k - 1)$ and $\\text{MSW} = \\text{SSW} / (N - k)$.",
                "Divide $\\text{MSB}$ by $\\text{MSW}$ to get $F_0$, then compare it against the upper-tail critical value $F_{\\alpha,\\,k-1,\\,N-k}$."
              ],
              "variations": [
                "**Filling in a missing cell in an ANOVA table:** Because sums of squares add ($\\text{SST} = \\text{SSB} + \\text{SSW}$) and degrees of freedom add ($df_{\\text{total}} = df_1 + df_2 = N - 1$), you can always reconstruct any blank entry by subtraction.",
                "**What rejecting $H_0$ actually tells you:** Rejecting $H_0$ proves that **at least one** group average differs from the rest—it does NOT identify **which specific pair** differs (a follow-up post-hoc test such as Tukey's test finds the differing pair)."
              ],
              "example": "Comparing $k = 3$ insulator brands across $N = 15$ total samples yields $\\text{SSB} = 48$ and $\\text{SSW} = 72$. With degrees of freedom $df_1 = 2$ and $df_2 = 12$, we get $\\text{MSB} = 48 / 2 = 24$, $\\text{MSW} = 72 / 12 = 6$, and $F_0 = 24 / 6 = 4.0$.",
              "trap": "Never divide $\\text{SSB}$ directly by $\\text{SSW}$ to form $F_0$—you MUST divide each sum of squares by its own degrees of freedom first to get $\\text{MSB}$ and $\\text{MSW}$.",
              "problem": "A one-way ANOVA compares $k = 3$ insulator brands with $N = 15$ total measurements, yielding $\\text{SSB} = 48$ and $\\text{SSW} = 72$. Find $\\text{MSB}$, $\\text{MSW}$, degrees of freedom, and $F_0$.",
              "answer": "**$df_1 = 2,\\; df_2 = 12$**, **$\\text{MSB} = 24$**, **$\\text{MSW} = 6$**, **$F_0 = 4.0$**",
              "walkthrough": "In One-Way Analysis of Variance (ANOVA), we compare average variation *between* brands against average random noise *within* each brand, so we must divide each sum of squares by its own degrees of freedom ($df$) before taking the $F$-ratio. Step 1 (degrees of freedom): between-group $df_1 = k - 1 = 3 - 1 = 2$, and within-group $df_2 = N - k = 15 - 3 = 12$ (sanity check: $2 + 12 = 14 = N - 1$). Step 2 (mean squares): divide $\\text{MSB} = \\frac{\\text{SSB}}{df_1} = \\frac{48}{2} = 24$ and $\\text{MSW} = \\frac{\\text{SSW}}{df_2} = \\frac{72}{12} = 6$. Step 3 ($F$-statistic): divide between-group mean square by within-group mean square: $F_0 = \\frac{24}{6} = 4.0$, meaning brand-to-brand variation is $4$ times larger than background noise inside the brands."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Paired vs. Two-Sample t-Tests, Chi-Square Contingency & Spearman Rank Correlation",
          "body": "Three more hypothesis-testing tools appear frequently whenever you compare **two groups**, test **two-way category tables**, or measure **ranked/nonlinear monotonic trends** without assuming a bell curve.",
          "formulas": [
            {
              "label": "Paired (Dependent) vs. Independent Two-Sample t-Tests",
              "eq": "\\begin{aligned} \\text{Paired:} &\\quad t_0 = \\frac{\\bar{d} - \\mu_d}{s_d / \\sqrt{n}} \\quad (df = n - 1) \\\\ \\text{Two-Sample (Pooled):} &\\quad t_0 = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_p\\sqrt{\\frac{1}{n_1} + \\frac{1}{n_2}}}, \\quad s_p^2 = \\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2} \\\\ \\text{Two-Sample (Welch):} &\\quad t_0 = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}} \\quad (\\text{unequal variances}) \\end{aligned}",
              "vars": [
                [
                  "$\\bar{d}, s_d$",
                  "mean and standard deviation of the **$n$ within-pair differences** $d_i = x_{i,\\text{before}} - x_{i,\\text{after}}$ (used for paired/matched samples)"
                ],
                [
                  "$\\bar{x}_1, \\bar{x}_2,\\; s_1, s_2$",
                  "sample means and sample standard deviations of two **independent** groups of sizes $n_1$ and $n_2$"
                ],
                [
                  "$s_p^2$",
                  "**pooled variance**: weighted average of $s_1^2$ and $s_2^2$, valid only when both independent groups share roughly equal population variances ($\\sigma_1^2 = \\sigma_2^2$)"
                ],
                [
                  "$df$",
                  "degrees of freedom: **$n - 1$** for paired $t$, **$n_1 + n_2 - 2$** for pooled two-sample $t$, and the smaller Welch–Satterthwaite $df$ for unequal variances"
                ]
              ],
              "steps": [
                "First decide **Paired vs. Independent**: if the *same* transformer, motor, or operator is tested **before and after** (or items are naturally matched in pairs), compute each pair's difference $d_i$ and run a **Paired $t$-test** with $df = n - 1$.",
                "If the two groups contain completely **different** randomly chosen units, check whether variances look comparable: use **Pooled $t$** ($df = n_1 + n_2 - 2$) when $\\sigma_1^2 \\approx \\sigma_2^2$, or **Welch's unpooled $t$** when variances differ (Welch is the safe default in modern software).",
                "Compute $t_0$ and compare $|t_0|$ (two-tailed) or signed $t_0$ (one-tailed) against the $t$-table critical value at significance level $\\alpha$."
              ],
              "variations": [
                "**Why pairing boosts sensitivity:** Testing the *same* $n$ machines before and after removes machine-to-machine baseline differences from the error term, making $s_d$ much smaller than comparing two separate batches.",
                "**Choosing the sign of $d_i$ consistently:** Always subtract in the same order for every pair (e.g., $\\text{Before} - \\text{After}$ so a loss *reduction* gives positive $\\bar{d}$).",
                "**Checking equal variances first:** Use a quick two-variance $F$-ratio ($F = s_{\\text{larger}}^2 / s_{\\text{smaller}}^2$) before assuming pooled variance is valid."
              ],
              "example": "Testing the *same* $n = 9$ transformers before and after re-insulation yields a mean core-loss reduction of $\\bar{d} = 4.0\\text{ W}$ with $s_d = 3.0\\text{ W}$. The paired test statistic is $t_0 = 4.0 / (3.0 / \\sqrt{9}) = 4.0 / 1.0 = 4.00$ ($df = 8$). Against two-tailed $t_{0.025, 8} = 2.306$, $|4.00| > 2.306$ ($p \\approx 0.004$), so we reject $H_0: \\mu_d = 0$ and conclude the upgrade genuinely lowered losses.",
              "trap": "Never treat before-and-after measurements on the **same units** as an independent two-sample $t$-test—that wastes statistical power and violates independence. Likewise, never double $n$ to $2n - 2$ degrees of freedom on paired data; $n$ paired observations have only **$df = n - 1$**.",
              "problem": "An engineer tests the **same** $n = 9$ transformers before and after re-insulation and finds a mean core-loss drop $\\bar{d} = 4.0\\text{ W}$ with $s_d = 3.0\\text{ W}$ ($t_{0.025, 8} = 2.306$). Should you run a **paired** or **independent two-sample** $t$-test? Compute $t_0$, $df$, and decide at two-tailed $\\alpha = 0.05$.",
              "answer": "**Paired $t$-test**; **$df = 8$**, **$t_0 = 4.00$** $\\implies$ **Reject $H_0$** ($4.00 > 2.306$, genuine loss reduction).",
              "walkthrough": "Because each 'before' reading and 'after' reading comes from the **exact same transformer**, the two lists are naturally linked (dependent)—so a **paired $t$-test** is mandatory (using an independent two-sample $t$-test would violate independence and wrongly claim $df = 16$). Step 1 (degrees of freedom): with $n = 9$ paired differences, $df = n - 1 = 9 - 1 = 8$. Step 2 (standard error of the mean difference): divide $s_d = 3.0\\text{ W}$ by $\\sqrt{n} = \\sqrt{9} = 3$, giving $\\text{SE}_d = 3.0 / 3 = 1.0\\text{ W}$. Step 3 (test statistic under $H_0: \\mu_d = 0$): $t_0 = \\frac{4.0 - 0}{1.0} = 4.00$. Step 4 (decision): compare $|t_0| = 4.00$ against the given two-tailed cutoff $t_{0.025, 8} = 2.306$ (two-tailed $p \\approx 0.0040 < 0.05$). Because $4.00 > 2.306$, we **reject $H_0$**—there is strong statistical evidence that re-insulation lowered core loss."
            },
            {
              "label": "Chi-Square (χ²) Contingency Table Test of Independence",
              "eq": "\\begin{aligned} \\chi^2_0 &= \\sum_{i=1}^{r} \\sum_{j=1}^{c} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\quad E_{ij} = \\frac{(\\text{Row}_i\\text{ Total})(\\text{Col}_j\\text{ Total})}{N} \\\\ df &= (r - 1)(c - 1) \\end{aligned}",
              "vars": [
                [
                  "$O_{ij}$",
                  "observed raw count sitting in row $i$, column $j$ of the contingency table"
                ],
                [
                  "$E_{ij}$",
                  "expected count if the row and column categories were completely independent"
                ],
                [
                  "$r, c$",
                  "number of rows ($r$) and columns ($c$) of category labels (excluding the 'Total' margins)"
                ],
                [
                  "$N$",
                  "grand total count across all cells in the entire table"
                ],
                [
                  "$df$",
                  "degrees of freedom equal to **$(r - 1)(c - 1)$**"
                ]
              ],
              "steps": [
                "Sum each row, each column, and the grand total $N$, then compute every expected cell count $E_{ij} = (\\text{Row}_i \\times \\text{Col}_j) / N$.",
                "Check the **sample-size condition**: every expected count $E_{ij}$ should be at least **$5$** (if not, combine sparse categories or switch to Fisher's exact test).",
                "For each cell compute $(O_{ij} - E_{ij})^2 / E_{ij}$, add all cells together to obtain $\\chi^2_0$, and compare with the **right-tailed** cutoff $\\chi^2_{\\alpha,\\,df}$ where $df = (r - 1)(c - 1)$."
              ],
              "variations": [
                "**Built-in arithmetic sanity check:** The expected counts in every row and every column must sum back to the exact same row and column totals as the observed counts.",
                "**Special $2 \\times 2$ shortcut:** With $r = 2, c = 2$, $df = (2 - 1)(2 - 1) = 1$, and at $\\alpha = 0.05$ the right-tailed cutoff is $\\chi^2_{0.05, 1} = 3.841$ (notice $1.96^2 = 3.8416$!).",
                "**Always right-tailed:** Squaring $(O - E)^2$ guarantees $\\chi^2_0 \\ge 0$; values near `0` match independence ($H_0$), while large values reject $H_0$."
              ],
              "example": "A factory checks $N = 100$ units across Day shift ($60$ total: $52$ Pass, $8$ Defective) and Night shift ($40$ total: $28$ Pass, $12$ Defective; totals $80$ Pass, $20$ Defective). Expected counts are $48, 12, 32, 8$ (all $\\ge 5$). Summing $(O - E)^2 / E$ gives $16/48 + 16/12 + 16/32 + 16/8 = 4.167$. With $df = (2 - 1)(2 - 1) = 1$, $4.167 > 3.841$, so defect rate depends on shift ($p \\approx 0.041$).",
              "trap": "Always feed **raw counts** (NEVER percentages!) into the $\\chi^2$ formula, and do NOT count the 'Total' margin row or column in $r$ or $c$. Also check that every expected count $E_{ij} \\ge 5$ before trusting the $\\chi^2$ approximation.",
              "problem": "A plant inspects $N = 100$ switches: **Day** ($52$ Pass, $8$ Defective; row total $60$) and **Night** ($28$ Pass, $12$ Defective; row total $40$), giving column totals $80$ Pass and $20$ Defective. Test whether defect status is independent of shift at $\\alpha = 0.05$ ($\\chi^2_{0.05, 1} = 3.841$).",
              "answer": "**$\\chi^2_0 = 4.167$**, **$df = 1$** $\\implies$ **Reject $H_0$** ($4.167 > 3.841$; defect rate depends on shift).",
              "walkthrough": "We want to test whether two categorical labels (**Shift** and **Pass/Defective**) are independent using a $2 \\times 2$ **Chi-Square ($\\chi^2$) contingency table** test. Step 1 (degrees of freedom): count category rows ($r = 2$) and columns ($c = 2$), excluding Total margins: $df = (2 - 1)(2 - 1) = 1$. Step 2 (expected counts under independence): Day-Pass $E = 60(80)/100 = 48$; Day-Def $E = 60(20)/100 = 12$; Night-Pass $E = 40(80)/100 = 32$; Night-Def $E = 40(20)/100 = 8$. All four expected counts are $\\ge 8$ (safely above $5$), and every row/column sum matches ($48 + 12 = 60$, $32 + 8 = 40$). Step 3 (sum $(O - E)^2 / E$): Day-Pass $(52 - 48)^2 / 48 = 16/48 = 0.3333$; Day-Def $(8 - 12)^2 / 12 = 16/12 = 1.3333$; Night-Pass $(28 - 32)^2 / 32 = 16/32 = 0.5000$; Night-Def $(12 - 8)^2 / 8 = 16/8 = 2.0000$. Add them: $\\chi^2_0 = 0.3333 + 1.3333 + 0.5000 + 2.0000 = 4.1667$. Step 4 (decision): because $4.167 > 3.841$ ($p \\approx 0.0412 < 0.05$), we **reject independence**—Night shift had a significantly higher defect rate ($30\\%$) than Day shift ($13.3\\%$)."
            },
            {
              "label": "Spearman Rank Correlation (r_s — Monotonic & Ordinal Association)",
              "eq": "r_s = 1 - \\frac{6\\sum_{i=1}^{n} d_i^2}{n(n^2 - 1)} \\quad (\\text{no tied ranks})",
              "vars": [
                [
                  "$r_s$",
                  "**Spearman rank correlation coefficient** (from $-1$ to $+1$): measures whether two variables move together **monotonically** (consistently rising or falling, even along a curved path)"
                ],
                [
                  "$d_i$",
                  "difference between the two rankings for item $i$: $d_i = \\text{Rank}(x_i) - \\text{Rank}(y_i)$"
                ],
                [
                  "$n$",
                  "number of paired observations"
                ]
              ],
              "steps": [
                "Rank all $x$-values from smallest (`1`) to largest (`n`), and separately rank all $y$-values from smallest (`1`) to largest (`n`).",
                "Subtract paired ranks to find $d_i = \\text{Rank}(x_i) - \\text{Rank}(y_i)$, square each $d_i$, and sum them up to get $\\sum d_i^2$ (sanity check: $\\sum d_i$ must always equal `0`!).",
                "Substitute $\\sum d_i^2$ and $n$ into $1 - \\dfrac{6\\sum d_i^2}{n(n^2 - 1)}$."
              ],
              "variations": [
                "**What to do when ranks tie:** Assign each tied value the **average** of the rank positions it spans (e.g., two items tied for 2nd and 3rd both receive rank `2.5`), and compute ordinary Pearson correlation $r$ on those ranks—do NOT use the shortcut formula when many ties exist.",
                "**Big advantage over Pearson's $r$:** Because Spearman works on **ranks** instead of raw spacing, it handles ordinal survey scores (`1 = Poor` to `5 = Excellent`), resists wild outliers, and returns **$r_s = +1.0$** on any strictly increasing curve (like $y = e^x$ or $y = x^3$) even when Pearson's $r < 1$."
              ],
              "example": "Five substation units ranked by load $x$ as `[1, 2, 3, 4, 5]` have fault-index ranks $y$ of `[1, 3, 2, 5, 4]`. The rank differences are `[0, -1, +1, -1, +1]` (sum $= 0$), squared sum $\\sum d_i^2 = 4$, and $r_s = 1 - \\frac{6(4)}{5(25 - 1)} = 1 - \\frac{24}{120} = 1 - 0.20 = +0.80$.",
              "trap": "Always check that $\\sum d_i = 0$ before squaring—a nonzero sum guarantees you mis-ranked a value. And remember $r_s = +1$ proves a **monotonic** curve, NOT necessarily a straight line.",
              "problem": "Five feeders ranked by load ($x$) as $[1, 2, 3, 4, 5]$ have failure-rate ranks ($y$) of $[1, 3, 2, 5, 4]$ (no ties). Compute Spearman's rank correlation $r_s$ and explain why engineers sometimes prefer $r_s$ over Pearson's $r$.",
              "answer": "**$r_s = +0.80$**; preferred for **ordinal scales**, **outliers**, or **curved monotonic** trends where straight-line Pearson $r$ falls short.",
              "walkthrough": "Because we are comparing two sets of **distinct ranks** with zero ties, the Spearman shortcut formula $r_s = 1 - \\frac{6\\sum d_i^2}{n(n^2 - 1)}$ applies directly. Step 1 (rank differences $d_i = \\text{Rank}(x_i) - \\text{Rank}(y_i)$): $1 - 1 = 0$, $2 - 3 = -1$, $3 - 2 = +1$, $4 - 5 = -1$, and $5 - 4 = +1$. Quick sanity check: $0 - 1 + 1 - 1 + 1 = 0$. Step 2 (sum of squared differences): $\\sum d_i^2 = 0^2 + (-1)^2 + 1^2 + (-1)^2 + 1^2 = 0 + 1 + 1 + 1 + 1 = 4$. Step 3 (compute denominator and $r_s$): with $n = 5$, $n(n^2 - 1) = 5(25 - 1) = 5(24) = 120$, and the numerator is $6 \\times 4 = 24$. Therefore, $r_s = 1 - \\frac{24}{120} = 1 - 0.20 = \\mathbf{+0.80}$ (strong positive monotonic association). Engineers prefer $r_s$ over Pearson's $r$ whenever data are **ordinal rankings**, contain **extreme outliers**, or follow a **curved yet consistently rising/falling** relationship."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Non-Parametric Tests Selector (Ordinal Data or Heavily Skewed Small Samples)",
          "headers": [
            "Parametric Test (Assumes Bell Curve)",
            "Non-Parametric Counterpart (Distribution-Free)",
            "When to Switch & What It Compares"
          ],
          "rows": [
            [
              "**Paired $t$-test**",
              "**Wilcoxon Signed-Rank Test**",
              "Same units measured **before and after** (or matched pairs), when differences are heavily skewed, ordinal, or contain strong outliers with small $n$. Tests median difference via signed ranks of $|d_i|$."
            ],
            [
              "**Independent Two-Sample $t$-test**",
              "**Mann–Whitney U Test** (Wilcoxon Rank-Sum)",
              "Comparing **2 independent groups** when $n$ is small and readings are ordinal or strongly non-Normal. Pools and ranks all observations together to test whether one group tends to produce higher values."
            ],
            [
              "**One-Way ANOVA ($F$-test)**",
              "**Kruskal–Wallis Test**",
              "Comparing **3 or more independent groups** when ANOVA's normality or equal-variance rules fail. Ranks all combined readings and compares rank-sum groups using an approximate $\\chi^2$ statistic ($df = k - 1$)."
            ],
            [
              "**Pearson's Correlation ($r$)**",
              "**Spearman Rank Correlation ($r_s$)**",
              "Measuring association between **ordinal** variables, outlier-prone small samples, or **nonlinear monotonic** curves (consistently uphill or downhill)."
            ]
          ],
          "note": "Non-parametric (distribution-free) tests trade a small amount of statistical power on perfect bell curves for strong safety against skewness, outliers, and ordinal scales. As a simple analogy, picture judging runners by their finishing order (1st, 2nd, 3rd) instead of stopwatch seconds—one runner stopping for a broken shoe barely distorts the ranks (this is an analogy for robustness, not a claim that ranks keep all interval information).",
          "problem": "An engineer compares **vibration severity ratings** (`1` to `5` ordinal scale) across **4 cooling-fan brands** using only $n = 6$ fans per brand. Why shouldn't they run ordinary One-Way Analysis of Variance (ANOVA), and which **non-parametric** test should they run instead?",
          "answer": "Switch to the **Kruskal–Wallis Test** ($df = 4 - 1 = 3$); ordinary ANOVA assumes continuous, roughly Normal measurements with equal variances, which fail on small ordinal `1–5` ratings.",
          "walkthrough": "Look at the three red flags in the problem: (1) the ratings are on an **ordinal** `1–5` scale (not smooth continuous measurements with equal numeric spacing), (2) the sample size per brand is **very small** ($n = 6$), so the Central Limit Theorem (CLT) cannot rescue non-normality, and (3) there are **4 independent groups** to compare. Ordinary One-Way **Analysis of Variance (ANOVA)** requires roughly Normal within-group readings and equal variances, making it risky here. Checking the non-parametric selector table maps **3 or more independent groups** directly from ANOVA to the **Kruskal–Wallis Test**, which converts all $24$ ratings into combined ranks and tests for differences across brands using an approximate Chi-Square ($\\chi^2$) statistic with $df = k - 1 = 4 - 1 = 3$."
        },
        {
          "type": "alert",
          "title": "What a 95% Confidence Interval and a p-Value Do NOT Mean",
          "body": "Most conceptual hypothesis-testing misses on board exams come from misreading what these two numbers actually say:",
          "bullets": [
            "**95% Confidence Interval $[L, U]$:** Means that $95\\%$ of intervals constructed by this procedure across repeated random samples capture the fixed true mean $\\mu$. It does **NOT** mean $95\\%$ of individual raw readings fall inside $[L, U]$, and it does **NOT** mean the true mean $\\mu$ is jumping around randomly.",
            "**$p$-Value:** Equals $P(\\text{data at least this extreme} \\mid H_0\\text{ is true})$. It is **NOT** the probability that $H_0$ is true, and a very small $p$-value does **NOT** automatically prove a large or practically important engineering effect.",
            "**Fail to reject $H_0$:** Means the sample did not provide enough evidence to overturn $H_0$—it NEVER proves that $H_0$ is definitely true."
          ]
        }
      ]
    },
    {
      "id": "eda-regression",
      "heading": "6. Regression (SST/SSR/SSE), Design of Experiments (DOE) & Statistical Process Control (EDA 2)",
      "lead": "Fit straight trend lines to paired lab data, split total scatter into explained versus unexplained variation ($\\text{SST} = \\text{SSR} + \\text{SSE}$), run efficient $2^k$ factorial experiments, and track factory stability with control charts.",
      "blocks": [
        {
          "type": "concept",
          "title": "Least-Squares Line, Correlation ($r$) & Coefficient of Determination ($r^2$)",
          "body": "**Least-Squares Linear Regression** chooses the slope $b$ and intercept $a$ that make the sum of squared vertical prediction misses $\\sum (y_i - \\hat{y}_i)^2$ as small as mathematically possible. One built-in anchor check: the fitted least-squares line ALWAYS passes directly through the average point $(\\bar{x}, \\bar{y})$.",
          "formulas": [
            {
              "label": "Least-Squares Straight Line (Slope b & Intercept a)",
              "eq": "\\begin{aligned} \\hat{y} &= a + bx \\\\ b &= \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2} \\\\ a &= \\bar{y} - b\\bar{x} \\end{aligned}",
              "vars": [
                [
                  "$\\hat{y}$",
                  "predicted value of $y$ lying directly on the fitted straight trend line"
                ],
                [
                  "$b$",
                  "slope: how many units $\\hat{y}$ rises (or falls) for every $+1$ unit increase in $x$"
                ],
                [
                  "$a$",
                  "$y$-intercept: predicted value of $y$ when $x = 0$"
                ],
                [
                  "$n$",
                  "number of paired $(x, y)$ measurements"
                ],
                [
                  "$\\bar{x}, \\bar{y}$",
                  "arithmetic averages of all $x$-values and all $y$-values"
                ]
              ],
              "steps": [
                "Build a quick four-column table for $x$, $y$, $xy$, and $x^2$, then sum each column to get $n$, $\\sum x$, $\\sum y$, $\\sum xy$, and $\\sum x^2$.",
                "Substitute those five totals into the slope formula $b$ first.",
                "Find the means $\\bar{x} = (\\sum x)/n$ and $\\bar{y} = (\\sum y)/n$, compute the intercept $a = \\bar{y} - b\\bar{x}$, and write $\\hat{y} = a + bx$."
              ],
              "variations": [
                "**Residual (vertical prediction miss):** For any observed point $(x_i, y_i)$, the residual is $e_i = y_i - \\hat{y}_i$ (observed minus predicted), and all residuals around a least-squares line always sum to `0`.",
                "**Centroid sanity check:** Plugging $x = \\bar{x}$ into your finished equation $\\hat{y} = a + bx$ must always return $\\bar{y}$ exactly.",
                "**Predicting $x$ from $y$:** Rearranging to $x = (\\hat{y} - a) / b$ gives a quick inverse estimate within the measured calibration range, though fitting $x$ directly on $y$ produces a slightly different line unless $|r| = 1$."
              ],
              "example": "For the four pairs $(1,2), (2,3), (3,5), (4,6)$, the sums are $\\sum x = 10$, $\\sum y = 16$, $\\sum xy = 47$, and $\\sum x^2 = 30$. That yields slope $b = \\frac{4(47) - 10(16)}{4(30) - 10^2} = \\frac{28}{20} = 1.4$ and intercept $a = 4.0 - 1.4(2.5) = 0.5$, giving $\\hat{y} = 0.5 + 1.4x$.",
              "trap": "Never **extrapolate** far beyond your measured $x$ range—real engineering curves such as magnetic saturation or thermal drift often bend sharply outside the tested region.",
              "problem": "Fit the least-squares straight line $\\hat{y} = a + bx$ to the four pairs $(1,2), (2,3), (3,5), (4,6)$, and compute the residual at $x = 3$.",
              "answer": "**$\\hat{y} = 0.5 + 1.4x$**; at $x = 3$, $\\hat{y} = 4.7$ so residual $e_3 = 5 - 4.7 = \\mathbf{+0.3}$.",
              "walkthrough": "To fit the least-squares line through $n = 4$ points, first compute the four column sums explicitly. Sum of $x$: $1 + 2 + 3 + 4 = 10$ (so $\\bar{x} = 10 / 4 = 2.5$). Sum of $y$: $2 + 3 + 5 + 6 = 16$ (so $\\bar{y} = 16 / 4 = 4.0$). Sum of $xy$: $1(2) + 2(3) + 3(5) + 4(6) = 2 + 6 + 15 + 24 = 47$. Sum of $x^2$: $1^2 + 2^2 + 3^2 + 4^2 = 1 + 4 + 9 + 16 = 30$. Next compute the slope: numerator $4(47) - 10(16) = 188 - 160 = 28$ and denominator $4(30) - 10^2 = 120 - 100 = 20$, giving $b = 28 / 20 = 1.4$. Then find the intercept: $a = \\bar{y} - b\\bar{x} = 4.0 - 1.4(2.5) = 4.0 - 3.5 = 0.5$, so the fitted line is **$\\hat{y} = 0.5 + 1.4x$**. Finally, at $x = 3$ the line predicts $\\hat{y}(3) = 0.5 + 1.4(3) = 0.5 + 4.2 = 4.7$, so the residual (observed minus predicted) is $e_3 = 5 - 4.7 = +0.3$."
            },
            {
              "label": "Pearson Correlation (r) & Coefficient of Determination (r²)",
              "eq": "\\begin{aligned} r &= \\frac{S_{xy}}{\\sqrt{S_{xx}\\,S_{yy}}}, \\quad r^2 = (r)^2 \\\\ S_{xy} &= n\\sum xy - (\\sum x)(\\sum y) \\\\ S_{xx} &= n\\sum x^2 - (\\sum x)^2, \\quad S_{yy} = n\\sum y^2 - (\\sum y)^2 \\end{aligned}",
              "diagram": {
                "id": "eda-regression-r-cases",
                "caption": "Three scatter plots comparing strong positive linear correlation (r near +0.95), an unorganized cloud with no linear trend (r near 0), and strong negative linear correlation (r near -0.95)."
              },
              "vars": [
                [
                  "$r$",
                  "**Pearson correlation coefficient** (`-1` to `+1`): measures how tightly points hug a **straight line** (`+1` perfect uphill, `-1` perfect downhill, `0` no straight-line link)"
                ],
                [
                  "$r^2$",
                  "**Coefficient of determination** (`0` to `1`, or `0%` to `100%`): fraction of $y$'s total variation explained by the linear trend with $x$"
                ],
                [
                  "$S_{xy}, S_{xx}, S_{yy}$",
                  "scaled cross-product and sum-of-squares totals computed from your data table"
                ],
                [
                  "$n$",
                  "number of paired $(x, y)$ measurements"
                ]
              ],
              "steps": [
                "Reuse $S_{xy}$ and $S_{xx}$ directly from your slope calculation (they are the exact same numerator and denominator).",
                "Add one extra column total $\\sum y^2$ to compute $S_{yy} = n\\sum y^2 - (\\sum y)^2$.",
                "Divide $S_{xy}$ by $\\sqrt{S_{xx} S_{yy}}$ to obtain $r$, then square $r$ to find the coefficient of determination $r^2$."
              ],
              "variations": [
                "**Sign link to slope $b$:** Because $r = b\\,(s_x / s_y)$, the correlation $r$ and the regression slope $b$ ALWAYS carry the exact same `+` or `-` sign.",
                "**Strong negative correlation:** A value like $r = -0.90$ indicates a very strong downhill straight-line relationship, with $r^2 = (-0.90)^2 = 0.81$ ($81\\%$ of variation explained).",
                "**Instant arithmetic guard:** Because $-1 \\le r \\le +1$ is mathematically guaranteed, getting $|r| > 1$ immediately flags an arithmetic error in one of your sums."
              ],
              "example": "Using the four pairs $(1,2), (2,3), (3,5), (4,6)$ where $\\sum y^2 = 4 + 9 + 25 + 36 = 74$, we get $S_{xy} = 28$, $S_{xx} = 20$, and $S_{yy} = 4(74) - 16^2 = 40$. Thus $r = 28 / \\sqrt{800} \\approx 0.9899$ and $r^2 = 784 / 800 = 0.980$ ($98.0\\%$ explained).",
              "trap": "Getting $r = 0$ ONLY means there is no **straight-line** trend—points sitting on a perfect U-shaped parabola still give $r = 0$. Also remember that strong correlation never by itself proves cause and effect.",
              "problem": "Using those same four pairs ($S_{xy} = 28, S_{xx} = 20, S_{yy} = 40$), compute Pearson's $r$ and $r^2$, and interpret $r^2$ in plain English.",
              "answer": "**$r = 0.9899$**, **$r^2 = 0.980$** ($98.0\\%$ of the total variation in $y$ is explained by its linear relationship with $x$).",
              "walkthrough": "We want to measure both the direction and tightness of the straight-line fit using Pearson's correlation $r$ and the coefficient of determination $r^2$. Step 1 (denominator): multiply $S_{xx} \\times S_{yy} = 20 \\times 40 = 800$, then take the square root: $\\sqrt{800} \\approx 28.2843$. Step 2 (Pearson's $r$): divide the cross-product $S_{xy} = 28$ by $28.2843$, giving $r = \\frac{28}{28.2843} \\approx 0.98995$, which rounds to **$0.9899$**—indicating a very tight uphill straight-line trend. Step 3 (coefficient of determination $r^2$): square the fraction cleanly before rounding: $r^2 = \\frac{28^2}{800} = \\frac{784}{800} = 0.980$. In plain English, **$98.0\\%$** of the total variation in $y$ is accounted for by the straight-line relationship with $x$, leaving only $2.0\\%$ as leftover scatter."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Regression Sum-of-Squares Decomposition (SST = SSR + SSE) & Residual Diagnostics",
          "body": "The total scatter of observed $y$-values around their average $\\bar{y}$ (**sum of squares total, SST**) splits cleanly into two non-overlapping parts: the variation **explained** by the fitted line (**sum of squares due to regression, SSR**) plus the leftover **unexplained misses** (**sum of squares due to error, SSE**). That exact partition defines $R^2$ directly.",
          "formulas": [
            {
              "label": "Regression Variance Partition: SST = SSR + SSE & R²",
              "eq": "\\begin{aligned} \\text{SST} &= \\text{SSR} + \\text{SSE} \\\\ \\sum (y_i - \\bar{y})^2 &= \\sum (\\hat{y}_i - \\bar{y})^2 + \\sum (y_i - \\hat{y}_i)^2 \\\\ R^2 &= \\frac{\\text{SSR}}{\\text{SST}} = 1 - \\frac{\\text{SSE}}{\\text{SST}}, \\quad s_e = \\sqrt{\\frac{\\text{SSE}}{n - 2}} \\end{aligned}",
              "vars": [
                [
                  "$\\text{SST}$",
                  "sum of squares total: total squared variation of observed $y_i$ around the mean $\\bar{y}$"
                ],
                [
                  "$\\text{SSR}$",
                  "sum of squares due to regression: variation successfully explained by the fitted line $\\hat{y}_i$"
                ],
                [
                  "$\\text{SSE}$",
                  "sum of squares due to error (residual): unexplained squared vertical misses $\\sum e_i^2$"
                ],
                [
                  "$R^2, s_e$",
                  "coefficient of determination ($0$ to $1$) and standard error of estimate (using degrees of freedom $df = n - 2$ for a straight line)"
                ]
              ],
              "steps": [
                "Identify which two of $\\text{SST}$, $\\text{SSR}$, and $\\text{SSE}$ are given and solve for the missing third term using $\\text{SST} = \\text{SSR} + \\text{SSE}$.",
                "Compute the coefficient of determination as the **explained** fraction $R^2 = \\text{SSR} / \\text{SST} = 1 - \\text{SSE} / \\text{SST}$ (never $\\text{SSE} / \\text{SST}$).",
                "Check a **residual plot** ($e_i = y_i - \\hat{y}_i$ plotted against $x_i$): random flat scatter confirms a straight-line model fits well, whereas a curved U-pattern exposes a nonlinear curve and a widening megaphone funnel exposes non-constant variance."
              ],
              "variations": [
                "**Recovering Pearson's $r$ from $R^2$:** Take $|r| = \\sqrt{R^2}$, then assign $r$ the **exact same sign as the regression slope $b$** (a negative slope forces $r = -\\sqrt{R^2}$).",
                "**Zero-sum residual identity:** For any ordinary least-squares straight line that includes an intercept, the positive and negative residuals balance identically so $\\sum e_i = 0$.",
                "**High leverage and extrapolation warning:** A high $R^2$ inside your measured test range does NOT validate predictions outside that range, and a single extreme $x$-value (a high-leverage point) can tilt the entire regression line."
              ],
              "example": "A linear regression yields $\\text{SST} = 200$ and $\\text{SSE} = 36$. Subtracting gives $\\text{SSR} = 200 - 36 = 164$, so $R^2 = 164 / 200 = 0.82$ ($82.0\\%$ of variation explained and $18.0\\%$ left unexplained).",
              "trap": "Do NOT compute $\\text{SSE} / \\text{SST}$ and call it $R^2$—that ratio is the **unexplained** error fraction ($1 - R^2$). Also check whether the slope $b$ is positive or negative before picking the sign of $r = \\pm\\sqrt{R^2}$.",
              "problem": "A linear regression of transformer loss vs. load yields $\\text{SST} = 200$ and $\\text{SSE} = 36$ with a positive slope. Find $\\text{SSR}$, $R^2$, and the correlation coefficient $r$.",
              "answer": "**$\\text{SSR} = 164$**, **$R^2 = 0.82$** ($82\\%$), **$r = +0.9055$**",
              "walkthrough": "Total scatter in transformer loss ($\\text{SST} = 200$) equals explained variation ($\\text{SSR}$) plus leftover residual error ($\\text{SSE} = 36$). Step 1 (find explained variation): rearrange $\\text{SST} = \\text{SSR} + \\text{SSE}$ to get $\\text{SSR} = 200 - 36 = 164$. Step 2 (coefficient of determination): divide the explained share by the total share: $R^2 = \\frac{\\text{SSR}}{\\text{SST}} = \\frac{164}{200} = 0.82$, meaning $82\\%$ of the variation in transformer loss is explained by the linear trend with load (while $36 / 200 = 18\\%$ remains unexplained). Step 3 (correlation coefficient $r$): take the square root, $\\sqrt{0.82} \\approx 0.90554$, and because the problem states the slope is positive, keep the plus sign to get **$r = +0.9055$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Design of Experiments ($2^k$ Factorial) & Statistical Process Control (SPC) Charts",
          "body": "Two pillars of industrial quality engineering complete EDA 2. First, **$2^k$ factorial design of experiments (DOE)** varies multiple input knobs together so engineers can measure both individual main effects and **interactions** (which testing one knob at a time misses completely). Second, **statistical process control (SPC) charts** monitor whether a manufacturing process stays stable over time.",
          "formulas": [
            {
              "label": "2^k Factorial Design & Main / Interaction Effects",
              "eq": "\\begin{aligned} N_{\\text{runs}} &= r \\cdot 2^k \\\\ \\text{Effect}_A &= \\bar{y}_{A+} - \\bar{y}_{A-}, \\quad \\text{Effect}_{AB} = \\frac{(y_{++} - y_{-+}) - (y_{+-} - y_{--})}{2} \\end{aligned}",
              "vars": [
                [
                  "$k, r$",
                  "number of two-level input factors (`low -` and `high +`) and number of full replicates of the entire experiment"
                ],
                [
                  "$\\text{Effect}_A$",
                  "main effect of factor $A$: average output when $A$ is set high ($+$) minus average output when $A$ is set low ($-$)"
                ],
                [
                  "$\\text{Effect}_{AB}$",
                  "two-factor interaction effect: half the difference between $A$'s jump at $B+$ versus $A$'s jump at $B-$ (equals zero when the response lines are parallel)"
                ]
              ],
              "steps": [
                "Compute the total run count by multiplying $2^k$ corner combinations by the number of replicates $r$.",
                "For the main effect of factor $A$, average all runs with $A$ at its high setting ($+$) and subtract the average of all runs with $A$ at its low setting ($-$).",
                "Check the interaction $AB$: if changing factor $B$ alters how strongly factor $A$ shifts the output, the two factors **interact** and you must always specify $B$'s setting when recommending $A$."
              ],
              "variations": [
                "**Three core principles of design of experiments (DOE):** **Randomization** prevents lurking time drift from biasing results, **Replication** lets you estimate pure experimental error, and **Blocking** removes known nuisance differences such as operator shifts or raw-material batches.",
                "**Why one-factor-at-a-time (OFAT) testing fails:** Varying only one setting while holding every other setting frozen CANNOT detect whether two factors amplify or cancel each other."
              ],
              "example": "In a $2^2$ test with corner responses $(-,-) = 10$, $(+,-) = 16$, $(-,+) = 14$, and $(+,+) = 24$, the main effect of $A$ is $\\frac{16 + 24}{2} - \\frac{10 + 14}{2} = 20 - 12 = 8$, and the interaction effect is $\\frac{(24 - 14) - (16 - 10)}{2} = \\frac{10 - 6}{2} = 2$. Meanwhile, a $2^3$ experiment replicated $r = 2$ times requires $2 \\times 2^3 = 16$ runs.",
              "trap": "Do not confuse $2^k$ (exponential growth, where $2^3 = 8$) with $2k$ ($2 \\times 3 = 6$). Also always check for a nonzero interaction before making isolated single-factor recommendations.",
              "problem": "In a $2^2$ factorial test, the four corner responses $(A, B)$ are $(-,-)=10$, $(+,-)=16$, $(-,+)=14$, and $(+,+)=24$. Compute the main effect of $A$ and the $AB$ interaction effect.",
              "answer": "**Main effect $A = 8$**, **Interaction $AB = 2$**",
              "walkthrough": "In a $2^2$ factorial design of experiments (DOE), we examine how strongly factor $A$ raises the output under both settings of factor $B$. Step 1 (effect of $A$ at low $B$): holding $B$ at $-$, raising $A$ from $-$ to $+$ increases the output by $y_{+-} - y_{--} = 16 - 10 = +6$. Step 2 (effect of $A$ at high $B$): holding $B$ at $+$, raising $A$ from $-$ to $+$ increases the output by $y_{++} - y_{-+} = 24 - 14 = +10$. Step 3 (main effect of $A$): average those two jumps to get $\\text{Effect}_A = \\frac{6 + 10}{2} = \\frac{16}{2} = 8$ (equivalently, average at $A+$ is $20$ minus average at $A-$ is $12$, giving $8$). Step 4 (interaction $AB$): take half the difference between the two jumps: $\\text{Effect}_{AB} = \\frac{10 - 6}{2} = \\frac{4}{2} = 2$. Because $\\text{Effect}_{AB} = 2 \\ne 0$, setting $B$ high makes factor $A$ boost the response even more strongly."
            },
            {
              "label": "Shewhart Control Charts (X-bar & R Charts vs. Specification Limits)",
              "eq": "\\begin{aligned} \\text{UCL}_{\\bar{x}}, \\text{LCL}_{\\bar{x}} &= \\bar{\\bar{x}} \\pm A_2 \\bar{R} \\quad (\\text{or } \\mu \\pm 3\\sigma/\\sqrt{n}) \\\\ \\text{UCL}_R &= D_4 \\bar{R}, \\quad \\text{LCL}_R = D_3 \\bar{R} \\\\ C_p &= \\frac{\\text{USL} - \\text{LSL}}{6\\sigma}, \\quad C_{pk} = \\min\\!\\left(\\frac{\\text{USL} - \\mu}{3\\sigma},\\; \\frac{\\mu - \\text{LSL}}{3\\sigma}\\right) \\end{aligned}",
              "vars": [
                [
                  "$\\bar{\\bar{x}}, \\bar{R}$",
                  "grand average of subgroup means and average subgroup range across all subgroups"
                ],
                [
                  "$A_2, D_3, D_4$",
                  "tabulated Shewhart chart constants determined solely by the subgroup size $n$"
                ],
                [
                  "$\\text{UCL}, \\text{LCL}$",
                  "upper and lower **control limits** ($\\pm 3\\sigma_{\\bar{x}}$, representing the voice of the process)—distinct from customer upper and lower specification limits (USL and LSL)"
                ],
                [
                  "$C_p, C_{pk}$",
                  "process capability indices: $C_p$ compares potential width only, whereas $C_{pk}$ penalizes an **off-center** process mean (so $C_{pk} \\le C_p$ always)"
                ]
              ],
              "steps": [
                "Always inspect the **$R$-chart first** (tracking subgroup spread) before reading the **$\\bar{x}$-chart** (tracking subgroup average)—if spread is unstable, the $\\bar{x}$-chart control limits calculated from $\\bar{R}$ cannot be trusted.",
                "Match the control chart to your data type: continuous measurements use $\\bar{x}$ and $R$ (or $S$) charts; defective proportions use a $p$-chart; defect counts per unit use a $c$-chart.",
                "Keep **statistical control** (points stay randomly inside UCL and LCL with only normal common-cause noise) separate from **process capability** ($C_{pk} \\ge 1.33$ relative to customer USL and LSL)."
              ],
              "variations": [
                "**Common-cause versus assignable (special) cause:** Normal random chatter inside the control limits is common-cause variation; a point outside UCL/LCL or an unusual trend/run flags an assignable cause that engineers must investigate and fix.",
                "**In control does NOT mean capable:** A rock-steady machine centered far off target can plot neatly inside its control limits all day while producing $100\\%$ defective parts outside customer specification limits (USL/LSL)."
              ],
              "example": "Subgroups of size $n = 4$ (constants $A_2 = 0.729, D_3 = 0, D_4 = 2.282$) have grand mean $\\bar{\\bar{x}} = 50.0$ and average range $\\bar{R} = 3.0$. The $R$-chart upper control limit is $\\text{UCL}_R = 2.282(3.0) = 6.846$, and the $\\bar{x}$-chart limits are $50.0 \\pm 0.729(3.0) = 50.0 \\pm 2.187$, giving $[47.813,\\; 52.187]$.",
              "trap": "Never draw customer specification limits (USL and LSL) as control limits on an $\\bar{x}$-chart: control limits track **subgroup averages** ($\\pm 3\\sigma/\\sqrt{n}$), whereas specification limits apply to **individual finished parts**.",
              "problem": "Subgroups of size $n = 4$ ($A_2 = 0.729, D_4 = 2.282$) give $\\bar{\\bar{x}} = 50.0$ and $\\bar{R} = 3.0$. Compute $\\text{UCL}_{\\bar{x}}$, $\\text{LCL}_{\\bar{x}}$, and $\\text{UCL}_R$, and state which chart you check first.",
              "answer": "**$\\text{UCL}_{\\bar{x}} = 52.187$**, **$\\text{LCL}_{\\bar{x}} = 47.813$**, **$\\text{UCL}_R = 6.846$**; always check the **$R$-chart first**.",
              "walkthrough": "In statistical process control (SPC), you **always inspect the $R$-chart (process spread) first**, because the average range $\\bar{R}$ directly sets the width of the $\\bar{x}$-chart control limits ($\\pm A_2 \\bar{R}$)—if process spread is erratic, the $\\bar{x}$ limits become invalid. Step 1 ($R$-chart upper control limit): multiply $\\text{UCL}_R = D_4 \\bar{R} = 2.282 \\times 3.0 = 6.846$ (and for $n = 4$, $D_3 = 0$, so $\\text{LCL}_R = 0$). Step 2 ($\\bar{x}$-chart half-width): compute $A_2 \\bar{R} = 0.729 \\times 3.0 = 2.187$. Step 3 ($\\bar{x}$-chart limits): add and subtract $2.187$ around the grand average $\\bar{\\bar{x}} = 50.0$: upper control limit $\\text{UCL}_{\\bar{x}} = 50.0 + 2.187 = 52.187$ and lower control limit $\\text{LCL}_{\\bar{x}} = 50.0 - 2.187 = 47.813$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "REE Mathematics board exams frequently test conceptual understanding—making sure you know what charts, probability rules, and statistical numbers truly mean rather than merely plugging numbers into formulas.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "10 High-Yield EDA Concepts, Chart Rules & Board-Exam Traps",
          "items": [
            {
              "term": "Scatter Plot vs. Bar Graph vs. Histogram",
              "tag": "Apr 2025 Board",
              "meaning": "A **scatter plot** places paired $(x, y)$ measurements as dots on a two-axis grid to reveal **correlation** (how two continuous variables move together). A **bar graph** compares separate named categories using bars with clear gaps between them. A **histogram** groups ONE continuous measurement into touching numerical bins (with zero gaps) to display its distribution shape.",
              "application": "In circuit design and laboratory testing (tested on the **April 2025 REE Math Board Exam**), plotting **input voltage ($V$)** against **output current ($I$)** on a **scatter plot** immediately shows whether the circuit obeys a straight Ohm's law line or begins to saturate. By contrast, a bar graph compares defect counts across separate component brands, and a histogram shows how a batch of $100\\,\\Omega$ resistors clusters around its target value.",
              "twist": "Whenever a board question asks which chart displays the **correlation between two continuous measurements** (such as input voltage and output current), ALWAYS choose **scatter plot**—bar graphs are for categorical data, and histograms display only a single variable.",
              "problem": "An engineer records paired $(V, I)$ readings on a test circuit and wants to check whether the relationship is linear or saturating. Should they plot a **scatter plot**, **bar graph**, or **histogram**?",
              "answer": "**Scatter plot** (plots paired $(x, y)$ continuous readings to reveal correlation; bar graphs compare discrete categories; histograms bin a single continuous variable)."
            },
            {
              "term": "Skewness Order: Mean vs. Median vs. Mode",
              "tag": "Shape & Skew",
              "meaning": "Skewness names whichever side has the **long thin tail**, NOT the side where the tall peak sits. As a helpful everyday analogy, picture the arithmetic mean as the balance point of a seesaw holding weights—a few heavy weights sitting far out on one end shift the balance point toward them (this analogy builds intuition for how outliers pull the average, though mathematically the mean is simply the exact linear average $\\sum x_i / n$). In a **right-skewed (positively skewed)** curve, a few very high values drag the mean upward so **$\\text{Mean} > \\text{Median} > \\text{Mode}$**; in a **left-skewed (negatively skewed)** curve, a few very low values drag the mean downward so **$\\text{Mean} < \\text{Median} < \\text{Mode}$**.",
              "application": "Power-outage restoration times after a typhoon are almost always **right-skewed**: most neighborhoods get electricity back within $1$ to $2$ hours, while a small number of downed poles take several days. Utilities report the **median** alongside the mean so a handful of extreme multi-day repairs do not distort the picture of a typical customer wait.",
              "twist": "Never judge skewness by where the tall hump sits! Remember the simple pattern: the **Mean chases the long tail**, the Mode stays at the peak, and the Median sits in between them.",
              "problem": "Post-storm outage restoration times are strongly **right-skewed** (long tail of a few multi-day repairs). Order the Mean, Median, and Mode from largest to smallest.",
              "answer": "**$\\text{Mean} > \\text{Median} > \\text{Mode}$** (extreme high values in the right tail pull the Mean highest, while Mode stays at the peak)."
            },
            {
              "term": "Sample Variance ($n - 1$, Bessel's Correction) vs. Population Variance ($N$)",
              "tag": "Variance Trap",
              "meaning": "Population variance divides by $N$ because you measured every single unit in the population and know the exact true mean $\\mu$. Sample variance divides by **$n - 1$** (**Bessel's correction**, the degrees of freedom $df$) because measuring deviations around a sample's own average $\\bar{x}$ automatically makes the scatter look slightly too tight—dividing by $n - 1$ removes that downward bias so $s^2$ is an unbiased estimator of the true variance $\\sigma^2$.",
              "application": "When a quality engineer tests $n = 8$ insulation samples pulled from a warehouse of $10{,}000$ cables, dividing by $n - 1 = 7$ prevents underestimating the true breakdown spread of the entire warehouse lot.",
              "twist": "In calculator STAT mode, **`Sx`** divides by $n - 1$ (sample standard deviation) whereas **`σx`** divides by $N$ (population standard deviation). Unless a problem explicitly states your list IS the entire population, ALWAYS choose **`Sx`**—and remember $s > \\sigma$ for the exact same numbers.",
              "problem": "Why does sample variance $s^2$ divide by **$n - 1$** instead of $n$, and which calculator STAT key (`Sx` vs. `σx`) should you press for a random sample?",
              "answer": "Dividing by **$n - 1$** (**Bessel's correction**) removes the downward bias of measuring deviations around the sample's own mean $\\bar{x}$; press **`Sx`** (not `σx`)."
            },
            {
              "term": "Mutually Exclusive vs. Independent Events",
              "tag": "Probability Trap",
              "meaning": "**Mutually exclusive (disjoint)** means two events can **never happen at the same time**, forcing $P(A \\cap B) = 0$. **Independent** means knowing one event happened does **not change** the other's probability, requiring $P(A \\cap B) = P(A)P(B)$. Because $P(A)P(B)$ is strictly positive whenever both events can happen, **two nonzero-probability events CANNOT be both mutually exclusive and independent**.",
              "application": "A single circuit breaker cannot be both **open** and **closed** at the exact same moment (**mutually exclusive**—knowing it is open guarantees it is NOT closed, which makes those two states completely dependent). By contrast, two separate backup generators fed from independent fuel tanks can be modeled as **independent**.",
              "twist": "Board exam concept questions frequently try to trick students into treating these two phrases as synonyms. Keep this quick check ready: whenever $P(A) > 0$ and $P(B) > 0$, mutually exclusive immediately implies **dependent**, NEVER independent.",
              "problem": "Two events $A$ and $B$ both have nonzero probabilities ($P(A) > 0, P(B) > 0$) and are **mutually exclusive**. Can they also be independent?",
              "answer": "**No—never.** Mutually exclusive forces $P(A \\cap B) = 0$, whereas independence requires $P(A \\cap B) = P(A)P(B) > 0$; nonzero disjoint events are always **dependent**."
            },
            {
              "term": "Picking the Right Discrete Distribution: Binomial vs. Poisson vs. Hypergeometric vs. Geometric",
              "tag": "Model Selection",
              "meaning": "Match any counting problem to four crisp clues. **Binomial** counts successes in a fixed number $n$ of independent yes/no trials with constant chance $p$. **Hypergeometric** counts successes drawn **without replacement** from a small finite batch. **Poisson** counts random arrivals over a continuous span of time, length, or area (with no fixed upper cap $n$). **Geometric** counts how many independent trials are needed until the **very first success**.",
              "application": "Testing $10$ circuit breakers pulled from a huge production run uses **Binomial**; drawing $4$ fuses out of a small box of $10$ without putting them back uses **Hypergeometric**; counting lightning strikes per kilometer of transmission line per year uses **Poisson**; and counting starter pushes until a backup generator first ignites uses **Geometric**.",
              "twist": "Watch the two favorite exam swaps: drawing **without replacement** from a small finite lot breaks Binomial independence, so switch to **Hypergeometric**; any rate like '$2$ faults per week' over time or space has no trial count $n$, so it is ALWAYS **Poisson** (and remember to scale $\\lambda$ whenever the time window changes).",
              "problem": "When does a counting problem require **Hypergeometric** instead of **Binomial**, and when does it require **Poisson**?",
              "answer": "Use **Hypergeometric** when sampling **without replacement** from a small finite batch; use **Poisson** when counting random events over continuous time, length, or area with no fixed trial cap $n$."
            },
            {
              "term": "Central Limit Theorem (CLT)",
              "tag": "Sampling Theory",
              "meaning": "Even when individual raw measurements follow a skewed, flat, or lopsided distribution, the **sample averages ($\\bar{x}$)** computed from repeated random samples of size $n$ cluster into a **Normal (bell-shaped) curve** centered at the true mean $\\mu$ with spread $\\sigma / \\sqrt{n}$—usually closely Normal once **$n \\ge 30$**.",
              "application": "Individual household electricity bills are heavily right-skewed (small studios versus large commercial mansions), yet a utility averaging $n = 40$ bills per feeder can validly apply Normal $Z$ confidence intervals and $Z$-tests to forecast average feeder revenue.",
              "twist": "The Central Limit Theorem (CLT) makes the sampling distribution of the **sample mean $\\bar{x}$** bell-shaped—it does **NOT** change the shape of the individual raw readings! Taking $n = 100$ skewed readings still leaves you with $100$ skewed individual dots.",
              "problem": "If individual household power bills are heavily right-skewed, does taking a sample of $n = 50$ bills make the **individual bills** Normal—or what becomes approximately Normal?",
              "answer": "The **sampling distribution of the sample mean $\\bar{x}$** becomes approximately Normal ($\\mu,\\; \\sigma / \\sqrt{n}$)—the individual raw bills remain right-skewed."
            },
            {
              "term": "Type I Error ($\\alpha$), Type II Error ($\\beta$) & Statistical Power ($1 - \\beta$)",
              "tag": "Hypothesis Tests",
              "meaning": "A **Type I error ($\\alpha$)** is a **false alarm**—rejecting a null hypothesis $H_0$ that is actually true (such as nuisance-tripping a healthy feeder). A **Type II error ($\\beta$)** is a **missed fault**—failing to reject $H_0$ when it is actually false (letting a genuine defect slip past inspection). **Statistical Power ($1 - \\beta$)** is the probability of correctly detecting a real shift or fault when one truly exists.",
              "application": "In factory quality control and protective relaying, making the alarm threshold ultra-strict reduces nuisance false trips (smaller $\\alpha$), **but** also makes it easier to miss a subtle real fault (larger $\\beta$, lower power). Collecting a larger sample size $n$ is the dependable way to shrink **both** $\\alpha$ and $\\beta$ at the same time.",
              "twist": "Keep the three definitions straight: $\\alpha$ is a **false positive** (rejecting a true $H_0$), $\\beta$ is a **false negative** (keeping a false $H_0$), and **Statistical Power equals $1 - \\beta$**—NOT $1 - \\alpha$.",
              "problem": "In a factory quality test ($H_0$: batch meets specification), what real-world mistake is a **Type I error ($\\alpha$)** versus a **Type II error ($\\beta$)**, and what equals **Statistical Power**?",
              "answer": "**Type I ($\\alpha$)** = rejecting a good batch (false alarm); **Type II ($\\beta$)** = accepting a defective batch (missed fault); **Power $= 1 - \\beta$** (NOT $1 - \\alpha$)."
            },
            {
              "term": "What a $p$-Value Actually Means",
              "tag": "p-Value Trap",
              "meaning": "A **$p$-value** is the probability of observing sample results at least as extreme as yours **assuming the null hypothesis $H_0$ is true**—written symbolically as $P(\\text{data this extreme} \\mid H_0\\text{ is true})$. When the $p$-value drops below your significance cutoff $\\alpha$, your data would be so surprising under $H_0$ that you reject $H_0$.",
              "application": "If a cable tensile test returns $p = 0.015$ at significance level $\\alpha = 0.05$, it tells the engineer that if the supplier still met strength specification ($H_0$), random sampling luck would produce a drop that large only $1.5\\%$ of the time—strong enough evidence to reject the lot.",
              "twist": "The #1 statistics misconception on exams: a $p$-value is **NOT** the probability that $H_0$ is true ($P(H_0 \\mid \\text{data})$), and a tiny $p$-value does **NOT** guarantee a large real-world effect—with a massive sample, even a practically meaningless $0.02\\text{ V}$ drift can produce $p < 0.001$.",
              "problem": "A cable test reports $p\\text{-value} = 0.015$. Why is it WRONG to say 'there is a $1.5\\%$ probability that $H_0$ is true'?",
              "answer": "A $p$-value is **$P(\\text{data this extreme} \\mid H_0\\text{ true})$**, NOT $P(H_0 \\mid \\text{data})$—it measures how surprising the sample would be assuming $H_0$ holds."
            },
            {
              "term": "Correlation ($r$) vs. Causation & Coefficient of Determination ($R^2$)",
              "tag": "Trend Lines",
              "meaning": "**Pearson's correlation $r$** (`-1` to `+1`) measures how closely paired measurements follow a **straight line**, while the **coefficient of determination $R^2$** (or $r^2$, from `0%` to `100%`) reports the share of variation in $y$ explained by that linear trend with $x$. Crucially, strong correlation **never proves cause and effect**—a hidden third factor (**confounding variable**) often drives both variables at once.",
              "application": "Air-conditioner electricity demand and cold-drink sales correlate strongly ($r > 0.85$), yet buying cold drinks obviously does not overload transformers—hot weather drives both! Meanwhile, if temperature versus load gives $r = 0.90$, then $R^2 = 0.81$ means $81\\%$ of load variation tracks temperature linearly while $19\\%$ comes from other factors.",
              "twist": "Watch two classic exam traps: first, $r = 0$ ONLY means no **straight-line** trend—points lying on a perfect U-shaped curve $y = x^2$ still give $r \\approx 0$; second, a negative correlation like $r = -0.95$ represents a **very strong** downhill link ($R^2 = 90.25\\%$), NOT a weak one.",
              "problem": "Two variables have Pearson correlation $r = -0.90$. Is the linear relationship strong or weak, what is $R^2$, and does $r = 0$ guarantee no relationship at all?",
              "answer": "**Very strong** downhill linear link with **$R^2 = 0.81$** ($81\\%$ explained); $r = 0$ only means no **straight-line** trend (a curved U-shape can still give $r = 0$)."
            },
            {
              "term": "Standard Error ($\\sigma/\\sqrt{n}$) vs. Standard Deviation ($\\sigma$)",
              "tag": "Spread vs Error",
              "meaning": "**Standard deviation ($\\sigma$ or $s$)** measures how widely **individual readings** scatter around the mean. **Standard error ($\\text{SE} = \\sigma / \\sqrt{n}$)** measures how much the **sample average ($\\bar{x}$)** itself wobbles from one random sample to the next. Taking larger samples shrinks the standard error toward zero, whereas the true population spread $\\sigma$ of individual items stays fixed.",
              "application": "Individual residential voltages might scatter by $\\sigma = 10\\text{ V}$ around $230\\text{ V}$ regardless of how many houses you check, yet averaging $n = 25$ meters shrinks the uncertainty of the feeder average down to $\\text{SE} = 10 / \\sqrt{25} = 2.0\\text{ V}$.",
              "twist": "Because of the square root $\\sqrt{n}$, cutting the standard error in **half** requires multiplying sample size $n$ by **$4\\times$** (not $2\\times$). Always check whether a question asks about **one single measurement** (use $\\sigma$) or the **average of $n$ measurements** (divide by $\\sqrt{n}$).",
              "problem": "By what factor must you increase sample size $n$ to cut the **standard error** of the sample mean in **half**, and does increasing $n$ shrink the population standard deviation $\\sigma$?",
              "answer": "Multiply $n$ by **$4\\times$** (because $\\text{SE} = \\sigma / \\sqrt{n}$); increasing $n$ shrinks the standard error of $\\bar{x}$ but leaves individual population spread **$\\sigma$ unchanged**."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
