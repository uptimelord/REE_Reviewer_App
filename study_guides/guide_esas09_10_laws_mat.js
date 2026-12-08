window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-09-10",
  "subject": "ESAS",
  "code": "ESAS 10–12",
  "title": "EE Laws, Safety, Management & Material Science",
  "subtitle": "A complete plain-English guide to R.A. 7920 and Philippine electrical laws, workplace safety, project scheduling (PERT/CPM), crystal lattices, stress–strain, steel heat treatments, polymers, and electronic materials.",
  "examTag": "Top-1 Board Mastery · ESAS 10–12",
  "readMinutes": 24,
  "practiceHash": "#/ESAS/EE%20Laws%2C%20Safety%2C%20Management%20%26%20Material%20Science",
  "intro": "This paper brings together the three high-scoring ESAS subjects that often decide top board rankings: Part 1 lays out **R.A. 7920 (New Electrical Engineering Law)** alongside EPIRA, the EEC Act, and the Anti-Pilferage Act with every exact statutory number. Part 2 covers **Occupational Safety, Fire Classes, Management Functions, and PERT/CPM scheduling**. Part 3 teaches **Material Science & Engineering** from atomic bonds and unit cells to steel phase diagrams, polymers, composites, semiconductors, and corrosion—with step-by-step worked examples and 14 high-yield deep-cut cards.",
  "sections": [
    {
      "id": "ra-7920-laws",
      "heading": "1. R.A. 7920 (New Electrical Engineering Law) & Related Statutes",
      "lead": "R.A. 7920 is the rulebook that governs who may design, seal, install, supervise, and maintain electrical systems in the Philippines—and sets the exact penalties for unlicensed practice.",
      "blocks": [
        {
          "type": "alert",
          "title": "Notes Errata Watch — Excel R.A. 7920 Notes Page 3 (Wrong Seal Box!)",
          "body": "Page 3 of the standard Excel R.A. 7920 handout includes a box titled **Seal of Board (Section 29)** mentioning 48 mm / 28 mm circles, an orange/navy-blue atom, and the text **BOARD OF ELECTRONICS ENGINEERING**. That text was accidentally copied from the **Electronics Engineering Law (R.A. 9292)** IRR!",
          "bullets": [
            "In **R.A. 7920**, **Section 29** is actually **Revocation of Certificates of Registration and Suspension** (15-day appeal window to PRC).",
            "In **R.A. 7920**, the engineer's seal rule is **Section 26 (Seal of Professional Electrical Engineer)**—only PEEs stamp electrical plans."
          ]
        },
        {
          "type": "table",
          "caption": "R.A. 7920 Vital Facts & Board of Electrical Engineering (PRBEE)",
          "headers": [
            "Topic",
            "Exact Statutory Rule (R.A. 7920)"
          ],
          "rows": [
            [
              "**Short Title & Law Repealed**",
              "**New Electrical Engineering Law**; repealed **R.A. No. 184** (Old EE Law of 1947)."
            ],
            [
              "**Approval & Structure**",
              "Approved **February 24, 1995** by Pres. **Fidel V. Ramos** (HB 11063 / SB 1766); **6 Articles**, **45 Sections**."
            ],
            [
              "**Board Composition (Sec. 3)**",
              "**1 Chairman + 2 Members** (3 total), appointed by the President of the Philippines from PRC recommendees nominated by IIEE."
            ],
            [
              "**Board Qualifications (Sec. 5)**",
              "Natural-born Filipino; PH resident **$\\ge 5$ consecutive years**; age **$\\ge 35$**; BSEE graduate; PEE with **$\\ge 10$ years** practice; no moral turpitude conviction; **not** a school official/faculty for **$\\ge 3$ years** before appointment."
            ],
            [
              "**Term & Removal (Secs. 6–7)**",
              "**3-year term**, renewable for a **2nd term** (vacancy filled for unexpired term only). Removable by the President (on PRC recommendation) for neglect, incompetence, malpractice, exam irregularities, or unethical conduct."
            ],
            [
              "**Pay & Executive Officer (Secs. 8–9)**",
              "Base pay $\\ge$ **₱12,000/month** (Chairman gets **+10%**, updated via GAA). **PRC Commissioner** is Executive Officer; **Secretary of Justice** (Sec. 39) is legal adviser."
            ],
            [
              "**CPD Council Chair (R.A. 10912)**",
              "Under R.A. 10912 Sec. 7, the EE **CPD Council Chairperson** must be a **PRBEE board member** (joined by IIEE president and national EE deans' president)."
            ],
            [
              "**Penalty Clause (Sec. 40)**",
              "Misdemeanor punishable by fine of **₱10,000 to ₱50,000**, OR imprisonment of **6 months to 5 years**, OR **both** at the court's discretion."
            ]
          ]
        },
        {
          "type": "table",
          "caption": "PEE vs. REE vs. RME: Qualifications, Scope & Exact Voltage/kVA Limits",
          "headers": [
            "License Grade",
            "How You Qualify (Secs. 16–18)",
            "Legal Scope & Hard Limits (Secs. 26, 31, 33)"
          ],
          "rows": [
            [
              "**PEE** (Professional Electrical Engineer)",
              "Filipino citizen; BSEE; valid **REE** license; **$\\ge 4$ years** active practice counted from REE registration; Technical Engineering Report + oral defense (no written board exam).",
              "**SOLE authority** to sign and **seal** electrical plans, designs, specs, valuations, and estimates (Sec. 26). Full EE practice at **unlimited voltage and kVA**."
            ],
            [
              "**REE** (Registered Electrical Engineer)",
              "Filipino citizen; age **$\\ge 21$**; BSEE graduate; pass REE Board Exam (**Math 25%, ESAS 30%, EE 45%**).",
              "Supervise erection, installation, O&M, manufacture/repair, teaching EE subjects, and technical sales for **ANY voltage and ANY kVA**—but **CANNOT sign/seal electrical plans**."
            ],
            [
              "**RME** (Registered Master Electrician)",
              "Filipino citizen; age **$\\ge 18$**; pass RME Exam (**Technical 50%, PEC 50%**); plus background: 3-yr BSEE/EET + **1 yr**, OR 2-yr course + **2 yrs**, OR 1-yr course + **3 yrs**, OR HS grad + **5 yrs** apprenticeship.",
              "Install, wire, operate, maintain, and repair electrical equipment **ONLY up to 600 V AND up to 500 kVA** (or **500 kW** DC on watercraft). If **either** exceeds **600 V** OR **500 kVA**, a **PEE or REE** must supervise!"
            ]
          ],
          "note": "**Section 14 Exemptions (No License Required):** (1) Students/apprentices working under a licensee; (2) Operators of a private generating set **$\\le 250\\text{ V}$ AND $\\le 50\\text{ kVA}$**, inspected at least **once every year** by a PEE, REE, or authorized government inspector; (3) Foreign specialists with a PRC special permit (**6 months**, renewable for **another 6 months**) paired with **1 Filipino understudy**."
        },
        {
          "type": "concept",
          "title": "REE Licensure Exam Weights, Passing Rule & Removal Exam (Secs. 19–21)",
          "body": "Every PRC REE examinee takes three subjects over two days. Because **EE Professional Subjects carry 45%**, every point in EE moves your final average almost twice as much as a point in Math (25%).",
          "formulas": [
            {
              "label": "REE Weighted General Average & Passing Cutoff",
              "eq": "G = 0.25\\,M + 0.30\\,E + 0.45\\,P",
              "vars": [
                [
                  "$G$",
                  "weighted general average (must be **$\\ge 70\\%$** to pass)"
                ],
                [
                  "$M$",
                  "Mathematics score ($0\\text{–}100$, weight **$25\\%$**)"
                ],
                [
                  "$E$",
                  "ESAS score ($0\\text{–}100$, weight **$30\\%$**)"
                ],
                [
                  "$P$",
                  "EE Professional Subjects score ($0\\text{–}100$, weight **$45\\%$**)"
                ]
              ],
              "steps": [
                "Multiply each subject's score by its exact statutory weight: Math $\\times 0.25$, ESAS $\\times 0.30$, EE $\\times 0.45$.",
                "Add the three weighted terms to get the general average $G$.",
                "Check BOTH passing conditions: **$G \\ge 70\\%$** AND **every single subject $\\ge 50\\%$**.",
                "If $G \\ge 70\\%$ but one subject is below $50\\%$, apply the **Section 21 Removal Rule**: retake ONLY that failed subject within **2 years** and score at least **$70\\%$**."
              ],
              "variations": [
                "**Clean Pass:** $G \\ge 70\\%$ and all three subjects $\\ge 50\\%$.",
                "**Conditional / Removal (Sec. 21):** $G \\ge 70\\%$ with one subject $< 50\\%$ $\\to$ retake only the failed subject within **2 years** (must hit $\\ge 70\\%$ on retake).",
                "**Full Fail:** $G < 70\\%$ (even if all subjects are $\\ge 50\\%$) $\\to$ must retake all three subjects.",
                "**Target Top-1 Strategy:** Scoring $94\\%$ overall requires pushing the $45\\%$ EE subject and $30\\%$ ESAS subject into the mid-90s."
              ],
              "example": "Examinee A scores Math $= 72\\%$, ESAS $= 74\\%$, EE $= 78\\%$: $G = 0.25(72) + 0.30(74) + 0.45(78) = 18.0 + 22.2 + 35.1 =$ **`75.3%`** (all $\\ge 50\\%$ $\\to$ **PASS**). Examinee B scores Math $= 48\\%$, ESAS $= 78\\%$, EE $= 80\\%$: $G = 0.25(48) + 0.30(78) + 0.45(80) = 12.0 + 23.4 + 36.0 =$ **`71.4%`** ($\\ge 70\\%$, but Math $< 50\\%$ $\\to$ **Removal exam in Math only within 2 years**, needing $\\ge 70\\%$).",
              "trap": "Do not mix up the **minimum floor per subject (50%)** with the **required passing score on a removal retake (70%)**!"
            }
          ]
        },
        {
          "type": "table",
          "caption": "High-Yield R.A. 7920 Sections & Code of Ethics Essentials",
          "headers": [
            "Section / Rule",
            "Must-Know Statutory Provision"
          ],
          "rows": [
            [
              "**Sec. 22 & 23**",
              "**Oath** (mandatory before practicing) and **Issuance of Certificate of Registration & Professional License**."
            ],
            [
              "**Sec. 24 & 25**",
              "**CPE/CPD Program** and **Integration** of EE professions into one accredited national organization (**IIEE**)."
            ],
            [
              "**Sec. 26**",
              "**Seal of PEE:** Must bear name, certificate number, and \"Professional Electrical Engineer\" legend; stamp every sheet. Illegal to stamp after license expires or delisting."
            ],
            [
              "**Sec. 28, 29 & 30**",
              "**Refusal** (written reason; reviewable after 1 yr), **Revocation/Suspension** (appeal to PRC within **15 days**, then **Court of Appeals**), **Re-issuance** (entertained after **1 year** from revocation)."
            ],
            [
              "**Sec. 32 & 34**",
              "**Prohibitions** (no unlicensed practice, no signing plans on behalf of a PEE, no false credentials) and **Application of PEC**."
            ],
            [
              "**Sec. 35, 36 & 37**",
              "**No license for firms/corporations** (EE is an individual personal qualification); **Post certificates** visibly at workplace; **Certificate of Specialty** for IIEE-screened PEEs."
            ],
            [
              "**Sec. 38**",
              "**Foreign Reciprocity:** A foreigner can take the PH exam or register ONLY if their home country grants Filipino engineers the exact same practice rights."
            ],
            [
              "**Code of Ethics**",
              "4 duties: **State** (uphold law & safety), **Public** (safety/welfare paramount, honest claims), **Clients/Employers** (faithful agent, no secret commissions or conflict of interest), **Fellow Engineers** (no unfair undercutting, no supplanting, never stamp work you did not prepare/supervise)."
            ]
          ]
        },
        {
          "type": "table",
          "caption": "Quick Comparison: The Four Major Philippine Electrical Laws",
          "headers": [
            "Statute & Year",
            "Official Short Title",
            "Core Scope & Board-Exam Trigger Words"
          ],
          "rows": [
            [
              "**R.A. 7920** (Feb 24, 1995)",
              "**New Electrical Engineering Law**",
              "Licensing, exams, PEE/REE/RME scopes (600 V / 500 kVA), PRBEE, and penalties (₱10k–₱50k / 6 mo–5 yr). Repealed R.A. 184."
            ],
            [
              "**R.A. 9136** (June 8, 2001)",
              "**EPIRA** (Electric Power Industry Reform Act of 2001)",
              "Restructured and unbundled power into **Generation, Transmission, Distribution, Supply**; created **ERC**, **PSALM**, **TRANSCO**, and **WESM**; Open Access (RCOA)."
            ],
            [
              "**R.A. 11285** (Apr 12, 2019)",
              "**EEC Act** (Energy Efficiency & Conservation Act)",
              "Institutionalizes energy efficiency; **Type 1** Designated Establishments ($0.5\\text{–}4\\text{ M kWh/yr}$ $\\to$ **CECO**); **Type 2** ($>4\\text{ M kWh/yr}$ $\\to$ **CEM**); mandatory audits & MEP labels."
            ],
            [
              "**R.A. 7832** (Dec 8, 1994)",
              "**Anti-Pilferage Act** (Anti-Electricity & Transmission Lines/Materials Pilferage Act)",
              "Criminalizes illegal jumpers, meter tampering, and stealing power lines/materials; sets **prima facie** evidence rules and utility system-loss caps."
            ]
          ]
        }
      ]
    },
    {
      "id": "safety-management-pert",
      "heading": "2. Engineering Safety, Management Functions & PERT/CPM",
      "lead": "Preventing workplace injuries follows a strict control ladder, and delivering engineering projects on time relies on clear management roles plus PERT/CPM network math.",
      "blocks": [
        {
          "type": "concept",
          "title": "OSH Standards: MSDS/SDS & Incident (Near-Miss) vs. Accident",
          "body": "Under Philippine **OSH Standards** (DOLE OSHS & R.A. 11058), every engineer must distinguish two safety documents and two event labels that appear repeatedly in ESAS board questions:",
          "bullets": [
            "**MSDS / SDS (Material Safety Data Sheet / Safety Data Sheet):** A standardized 16-section document supplied by chemical manufacturers listing substance identity, physical & health hazards, safe handling/storage, exposure limits, PPE, spill response, and **emergency first-aid procedures**.",
            "**Incident (Near-Miss):** An unplanned, undesired event that **could have** caused injury or property damage, but fortunately caused **NO injury and NO damage** (example: a jeepney's brakes fail, yet the driver stops safely without hitting anyone).",
            "**Accident:** An unplanned event that **actually causes** personal injury, illness, fatality, or property/equipment damage.",
            "**LOTO (Lockout / Tagout):** Before touching any electrical panel or motor, you must de-energize, physically **lock** the breaker open, attach your personal warning **tag**, and **verify zero voltage** with a rated meter."
          ]
        },
        {
          "type": "table",
          "caption": "Hierarchy of Hazard Controls (Most Effective to Least Effective)",
          "headers": [
            "Rank",
            "Control Level",
            "Plain-English Meaning & Electrical Example"
          ],
          "rows": [
            [
              "**1 (Best)**",
              "**Elimination**",
              "Physically remove the hazard completely (e.g., de-energize a circuit before working on it)."
            ],
            [
              "**2**",
              "**Substitution**",
              "Replace a dangerous material or voltage with a safer one (e.g., 24 V control coils instead of 230 V, or non-toxic cleaner)."
            ],
            [
              "**3**",
              "**Engineering Controls**",
              "Isolate workers from the hazard using hardware (insulated busbar barriers, safety interlocks, exhaust fans, GFCI)."
            ],
            [
              "**4**",
              "**Administrative Controls**",
              "Change how people work via rules and training (work permits, safety signs, job rotation, SOPs)."
            ],
            [
              "**5 (Last)**",
              "**PPE** (Personal Protective Equipment)",
              "Gear worn on the body (arc-flash suit, rubber insulating gloves, hard hat). **Least effective**—only protects if everything else fails!"
            ]
          ]
        },
        {
          "type": "table",
          "caption": "The Five Fire Classes (Memorize Class C for Electrical!)",
          "headers": [
            "Class",
            "Fuel Type",
            "Safe Extinguishing Agent & Watch-Out"
          ],
          "rows": [
            [
              "**Class A**",
              "Ordinary solid combustibles (wood, paper, cloth, trash, plastics)",
              "Water, foam, or multipurpose ABC dry chemical (cools glowing embers)."
            ],
            [
              "**Class B**",
              "Flammable liquids & gases (gasoline, transformer oil, paint, LPG)",
              "$\\text{CO}_2$, foam, or dry chemical. **NEVER use water**—burning oil floats and spreads!"
            ],
            [
              "**Class C**",
              "**Energized electrical equipment** (live panels, motors, switchgear)",
              "**Non-conductive** agents only: **$\\text{CO}_2$**, clean agent, or dry chemical. **NEVER water or conductive foam** (electrocution hazard!)."
            ],
            [
              "**Class D**",
              "Combustible metals (magnesium, sodium, titanium, lithium)",
              "Special Class D dry powder (smothers metal; water reacts violently!)."
            ],
            [
              "**Class K**",
              "Commercial kitchen cooking oils & deep-fat fryers",
              "Wet chemical (potassium acetate forms a soapy blanket via saponification)."
            ]
          ]
        },
        {
          "type": "table",
          "caption": "Management Functions (POLC), Management Levels & Productivity Traps",
          "headers": [
            "Framework",
            "Categories & Exact Exam Meaning"
          ],
          "rows": [
            [
              "**4 Functions (POLC)**",
              "**Planning** (deciding goals & actions ahead of time), **Organizing** (assigning roles & resources), **Leading / Directing** (motivating & guiding staff), **Controlling** (measuring actual results vs. plan and correcting gaps)."
            ],
            [
              "**3 Management Levels**",
              "**Top Management** (CEO/VP $\\to$ Strategic long-term planning); **Middle Management** (**Division Manager** $\\to$ Intermediate planning: **sets goals** and subunit targets); **Lower Management** (Supervisor/Foreman $\\to$ Operational day-to-day scheduling)."
            ],
            [
              "**Multitasking Trap**",
              "Repeatedly **starting and stopping** one unfinished project task to jump to another task and returning later. In Critical Chain Project Management, this wastes setup time and delays **every** project."
            ]
          ]
        },
        {
          "type": "concept",
          "title": "PERT & CPM Project Scheduling Formulas",
          "body": "Engineers map complex installations (like building a substation) as a network of connected tasks. **CPM (Critical Path Method)** uses fixed task durations to find the slowest bottleneck chain, while **PERT (Program Evaluation and Review Technique)** handles uncertain durations using three estimates: optimistic ($t_o$), most likely ($t_m$), and pessimistic ($t_p$).",
          "formulas": [
            {
              "label": "PERT Expected Activity Time (Weighted Beta Average)",
              "eq": "t_e = \\frac{t_o + 4t_m + t_p}{6}",
              "vars": [
                [
                  "$t_e$",
                  "expected (average) activity duration (days or weeks)"
                ],
                [
                  "$t_o$",
                  "optimistic time — shortest possible duration if everything goes smoothly"
                ],
                [
                  "$t_m$",
                  "most likely time — normal realistic duration (receives **$4\\times$** weight)"
                ],
                [
                  "$t_p$",
                  "pessimistic time — longest duration if major delays occur"
                ]
              ],
              "steps": [
                "Identify the three time estimates $t_o \\le t_m \\le t_p$ in matching units (all days or all weeks).",
                "Multiply the most likely time $t_m$ by $4$, then add $t_o$ and $t_p$.",
                "Divide the total by $6$ to get the expected duration $t_e$."
              ],
              "variations": [
                "**Symmetric estimates:** If $t_m$ sits exactly halfway between $t_o$ and $t_p$, then $t_e = t_m$ immediately.",
                "**Skewed estimates:** A long pessimistic tail pulls $t_e$ slightly above $t_m$.",
                "**Total project expected time ($T_E$):** Sum $t_e$ strictly along the **critical path** (longest path)."
              ],
              "example": "Transformer rigging has $t_o = 4\\text{ d}$, $t_m = 7\\text{ d}$, $t_p = 16\\text{ d}$. Plug in: $t_e = (4 + 4(7) + 16)/6 = 48/6 =$ **`8.0 days`**.",
              "trap": "Never take a plain average $(t_o + t_m + t_p)/3$! PERT always weights $t_m$ four times and divides by **6**."
            },
            {
              "label": "PERT Activity Standard Deviation & Critical-Path Variance",
              "eq": "\\sigma = \\frac{t_p - t_o}{6}, \\quad \\sigma_{\\text{path}}^2 = \\sum \\sigma_i^2",
              "vars": [
                [
                  "$\\sigma$",
                  "standard deviation (uncertainty spread) of one activity"
                ],
                [
                  "$\\sigma^2$",
                  "variance of one activity: $((t_p - t_o)/6)^2$"
                ],
                [
                  "$\\sigma_{\\text{path}}^2$",
                  "total variance along the critical path (sum of critical activity variances)"
                ]
              ],
              "steps": [
                "For each activity on the critical path, compute $\\sigma_i = (t_p - t_o)/6$.",
                "Square each $\\sigma_i$ to get its variance $\\sigma_i^2$.",
                "Add the variances of all **critical-path** activities: $\\sigma_{\\text{path}}^2 = \\sum \\sigma_i^2$.",
                "Take the square root at the very end to find path standard deviation: $\\sigma_{\\text{path}} = \\sqrt{\\sum \\sigma_i^2}$."
              ],
              "variations": [
                "**Notice $t_m$ does not appear** in $\\sigma = (t_p - t_o)/6$—only the total spread $(t_p - t_o)$ matters!",
                "**Non-critical activities** are excluded when computing the critical path's variance."
              ],
              "example": "Three critical activities have $(t_o, t_p) = (4,10)$, $(6,18)$, and $(3,15)$ days. Their $\\sigma_i$ values are $6/6 = 1$, $12/6 = 2$, and $12/6 = 2$. Sum variances: $\\sigma_{\\text{path}}^2 = 1^2 + 2^2 + 2^2 =$ **`9 days²`**, so $\\sigma_{\\text{path}} = \\sqrt{9} =$ **`3.0 days`**.",
              "trap": "NEVER add standard deviations directly ($1 + 2 + 2 = 5$ is WRONG!). Always **square, add, then take the square root**."
            },
            {
              "label": "PERT Probability of Finishing by Target Date (Z-Score)",
              "eq": "Z = \\frac{T_S - T_E}{\\sigma_{\\text{path}}}",
              "vars": [
                [
                  "$Z$",
                  "standard normal score (look up area to the left in a $Z$-table)"
                ],
                [
                  "$T_S$",
                  "scheduled / target deadline (days or weeks)"
                ],
                [
                  "$T_E$",
                  "expected critical-path project duration ($\\sum t_{e,\\text{crit}}$)"
                ],
                [
                  "$\\sigma_{\\text{path}}$",
                  "standard deviation of the critical path ($\\sqrt{\\sum \\sigma_i^2}$)"
                ]
              ],
              "steps": [
                "Find total expected duration $T_E$ and critical-path standard deviation $\\sigma_{\\text{path}}$.",
                "Subtract expected time from the deadline: $T_S - T_E$.",
                "Divide by $\\sigma_{\\text{path}}$ to get $Z$, then read probability $P(T \\le T_S)$ from the normal curve."
              ],
              "variations": [
                "**If $T_S = T_E$:** $Z = 0$, so the chance of finishing on time is exactly **$50\\%$**.",
                "**Handy normal anchors:** $Z = +1 \\approx 84.1\\%$; $Z = +2 \\approx 97.7\\%$; $Z = -1 \\approx 15.9\\%$."
              ],
              "example": "With $T_E = 24\\text{ d}$ and $\\sigma_{\\text{path}} = 3.0\\text{ d}$, what is the $Z$-score for a deadline $T_S = 27\\text{ d}$? $Z = (27 - 24)/3.0 =$ **`+1.00`** ($\\approx 84.1\\%$ chance of finishing on time)."
            },
            {
              "label": "CPM Activity Slack (Float) & Critical Path Rule",
              "eq": "\\text{Slack} = LS - ES = LF - EF",
              "vars": [
                [
                  "$ES, EF$",
                  "Earliest Start and Earliest Finish ($EF = ES + t$, forward pass taking **MAX** at merges)"
                ],
                [
                  "$LS, LF$",
                  "Latest Start and Latest Finish ($LS = LF - t$, backward pass taking **MIN** at bursts)"
                ],
                [
                  "$\\text{Slack}$",
                  "maximum delay an activity can absorb without delaying the whole project"
                ]
              ],
              "steps": [
                "**Forward pass:** Start at $ES = 0$; add durations forward. Where two arrows merge into one task, pick the **LARGEST** incoming $EF$.",
                "**Backward pass:** Set project $LF = EF_{\\text{end}}$; subtract durations backward. Where arrows split, pick the **SMALLEST** $LS$.",
                "Compute $\\text{Slack} = LS - ES$ for every activity.",
                "Every activity with **$\\text{Slack} = 0$** sits on the **Critical Path** (the longest-duration path through the network)."
              ],
              "variations": [
                "**Fast check on simple networks:** Simply add durations along every start-to-finish path—the **LONGEST** path is the critical path, and any shorter path's slack equals $(\\text{Critical length} - \\text{that path's length})$."
              ],
              "example": "Path 1 takes $14\\text{ d}$ (critical). Activity D sits on parallel Path 2 ($11\\text{ d}$) with $ES = 4$, $EF = 11$, $LS = 7$, $LF = 14$. Its slack is $LS - ES = 7 - 4 =$ **`3 days`** (check: $14 - 11 = 3$).",
              "trap": "Students often think the critical path is the \"shortest\" path—WRONG! It is always the **LONGEST** path because the whole project cannot finish until the slowest chain finishes."
            },
            {
              "label": "CPM Project Crashing Cost Slope",
              "eq": "\\text{Crash Slope} = \\frac{C_c - C_n}{t_n - t_c}",
              "vars": [
                [
                  "$C_n, C_c$",
                  "normal cost and crashed (accelerated) cost (₱)"
                ],
                [
                  "$t_n, t_c$",
                  "normal duration and shortest crashed duration (days or weeks)"
                ],
                [
                  "$\\text{Crash Slope}$",
                  "extra cost per unit time saved (₱/day or ₱/week)"
                ]
              ],
              "steps": [
                "Compute the crash cost per day for each activity using $(C_c - C_n)/(t_n - t_c)$.",
                "Identify which activities are on the **current Critical Path**.",
                "Crash the **cheapest critical-path activity** first, checking after each step whether a parallel path also becomes critical."
              ],
              "variations": [
                "**Dual critical paths:** Once two parallel paths tie as critical, you must crash **both paths simultaneously** to cut another day off the project."
              ],
              "example": "Activity B normally takes $t_n = 10\\text{ d}$ at ₱42,000, and can be crashed to $t_c = 7\\text{ d}$ for ₱66,000. Crash slope $= (66{,}000 - 42{,}000)/(10 - 7) = 24{,}000 / 3 =$ **`₱8,000/day`**.",
              "trap": "NEVER crash a non-critical activity—even if it is cheaper per day, shortening a path that already has slack does **zero** to speed up the project!"
            }
          ]
        }
      ]
    },
    {
      "id": "bonding-crystals",
      "heading": "3. Atomic Bonding & Crystal Structures",
      "lead": "How atoms hold hands (bonding) and how neatly they stack in 3D space (crystal lattice) explain why copper stretches into wires while ceramic insulators shatter if dropped.",
      "blocks": [
        {
          "type": "table",
          "caption": "Primary & Secondary Atomic Bonds in Engineering Materials",
          "headers": [
            "Bond Type",
            "How Electrons Behave",
            "Typical Materials & Key Properties"
          ],
          "rows": [
            [
              "**Ionic**",
              "Metal **transfers** electrons to nonmetal (positive & negative ions attract).",
              "**Ceramics** ($\\text{NaCl}$, $\\text{Al}_2\\text{O}_3$, $\\text{MgO}$): hard, brittle, high melting point, electrical insulators as solids."
            ],
            [
              "**Covalent**",
              "Neighboring atoms **share** valence electrons in strict directions.",
              "**Diamond, Silicon, SiC**, polymer backbones: extremely hard in 3D networks; semiconductors (Si, GaAs)."
            ],
            [
              "**Metallic**",
              "Valence electrons form a mobile **sea of free electrons** around positive ion cores (analogy for delocalized bands).",
              "**Metals** (Cu, Al, Fe, Au): high electrical & thermal conductivity, opaque/shiny, **ductile** (non-directional bonds let atom planes slide)."
            ],
            [
              "**van der Waals & Hydrogen** (Secondary)",
              "Weak attractions between temporary or permanent molecular dipoles.",
              "Holds **thermoplastic polymer** chains together: low melting/softening temperatures, flexible, easy to remold."
            ]
          ],
          "note": "**Crystalline vs. Amorphous Solids:** **Crystals** (metals, quartz, diamond) have long-range 3D repeating order, a **sharp melting point**, and direction-dependent (**anisotropic**) single-crystal properties. **Amorphous** solids (glass, many plastics) lack long-range order, soften over a **range of temperatures**, and are **isotropic** (uniform in all directions). Forming an amorphous metal requires **extremely rapid cooling**."
        },
        {
          "type": "table",
          "caption": "Master Crystal Structure Table (SC, BCC, FCC, HCP)",
          "headers": [
            "Crystal Structure",
            "Atoms/Cell ($n$)",
            "Coord. No. (CN)",
            "Edge Length $a$",
            "APF",
            "Classic Examples"
          ],
          "rows": [
            [
              "**Simple Cubic (SC)**",
              "**1** ($8 \\times 1/8$)",
              "**6**",
              "$2R$",
              "**52.4%** ($0.524$)",
              "Polonium (Po) — very rare, loosely packed"
            ],
            [
              "**Body-Centered Cubic (BCC)**",
              "**2** ($8 \\times 1/8 + 1$)",
              "**8**",
              "$4R/\\sqrt{3}$",
              "**68.0%** ($0.680$)",
              "$\\alpha$-Fe (ferrite), Cr, W, Mo, V, Na — strong, less ductile"
            ],
            [
              "**Face-Centered Cubic (FCC)**",
              "**4** ($8 \\times 1/8 + 6 \\times 1/2$)",
              "**12**",
              "$4R/\\sqrt{2}$",
              "**74.0%** ($0.740$)",
              "**Cu, Al**, Au, Ag, Ni, Pb, $\\gamma$-Fe (austenite) — **very ductile**"
            ],
            [
              "**Hexagonal Close-Packed (HCP)**",
              "**6** ($12\\times\\tfrac{1}{6}+2\\times\\tfrac{1}{2}+3$)",
              "**12**",
              "$a=2R$, $c/a\\approx 1.633$",
              "**74.0%** ($0.740$)",
              "Mg, Ti, Zn, Cd, Be — close-packed, fewer slip planes (more brittle)"
            ]
          ],
          "note": "Board shortcut: **FCC** and **HCP** tie for the highest possible packing density of identical spheres (**74.0%**, $\\text{CN}=12$), leaving $26.0\\%$ empty void space."
        },
        {
          "type": "concept",
          "title": "Quantitative Crystal Geometry, Density & X-Ray Diffraction",
          "body": "Nearly every quantitative crystal problem on the REE board uses one of these four compact formulas. Always convert nanometers ($1\\text{ nm} = 10^{-7}\\text{ cm}$) or angstroms ($1\\text{ \\AA} = 10^{-8}\\text{ cm}$) before cubing $a$ to compute density in $\\text{g/cm}^3$!",
          "formulas": [
            {
              "label": "Cubic Lattice Parameter ($a$) from Atomic Radius ($R$)",
              "eq": "\\begin{aligned} \\text{SC: } a &= 2R \\\\ \\text{BCC: } a &= \\frac{4R}{\\sqrt{3}} \\\\ \\text{FCC: } a &= \\frac{4R}{\\sqrt{2}} = 2\\sqrt{2}\\,R \\end{aligned}",
              "vars": [
                [
                  "$a$",
                  "cube edge length (lattice parameter, in nm or cm)"
                ],
                [
                  "$R$",
                  "atomic radius of the metal atom (same length unit as $a$)"
                ]
              ],
              "steps": [
                "Identify the crystal type (SC, BCC, or FCC) from the problem statement or known metal (Cu/Al = FCC, $\\alpha$-Fe = BCC).",
                "Remember where hard-sphere atoms touch: cube **edge** for SC ($a = 2R$), **body diagonal** for BCC ($a\\sqrt{3} = 4R$), **face diagonal** for FCC ($a\\sqrt{2} = 4R$).",
                "Solve for $a$ (or reverse-solve for $R$ if $a$ is given)."
              ],
              "variations": [
                "**Reverse problem (find $R$ from $a$):** SC: $R = a/2$; BCC: $R = a\\sqrt{3}/4$; FCC: $R = a\\sqrt{2}/4$.",
                "**Unit cell volume:** For any cubic cell, $V_c = a^3$."
              ],
              "example": "Copper (FCC) has $R = 0.128\\text{ nm}$: $a = 4(0.128)/\\sqrt{2} =$ **`0.362 nm`**. Iron ($\\alpha$-Fe, BCC) has $R = 0.124\\text{ nm}$: $a = 4(0.124)/\\sqrt{3} =$ **`0.286 nm`**.",
              "trap": "Do not swap $\\sqrt{2}$ and $\\sqrt{3}$! A **2D face** diagonal uses $\\sqrt{2}$ (FCC); a **3D body** diagonal uses $\\sqrt{3}$ (BCC)."
            },
            {
              "label": "Atomic Packing Factor (APF)",
              "eq": "\\text{APF} = \\frac{n \\cdot \\frac{4}{3}\\pi R^3}{V_c}",
              "vars": [
                [
                  "$\\text{APF}$",
                  "fraction of unit-cell volume filled by solid atoms (dimensionless, $0$ to $1$)"
                ],
                [
                  "$n$",
                  "effective number of atoms inside one unit cell (SC=1, BCC=2, FCC=4, HCP=6)"
                ],
                [
                  "$R$",
                  "atomic radius (cancels out completely for pure single-element crystals!)"
                ],
                [
                  "$V_c$",
                  "total volume of one unit cell ($a^3$ for cubic cells)"
                ]
              ],
              "steps": [
                "Count the atoms per unit cell $n$ (corners $= 1/8$, faces $= 1/2$, body center $= 1$).",
                "Express $V_c = a^3$ in terms of $R$ using the touching-sphere formula for that lattice.",
                "Divide total sphere volume $n(4/3)\\pi R^3$ by $V_c$—notice $R^3$ cancels out!"
              ],
              "variations": [
                "**Exact closed values:** SC $= \\pi/6 \\approx 0.524$, BCC $= \\pi\\sqrt{3}/8 \\approx 0.680$, FCC/HCP $= \\pi\\sqrt{2}/6 \\approx 0.740$.",
                "**Void (empty space) fraction:** $\\text{Void} = 1 - \\text{APF}$ (e.g., BCC has $1 - 0.680 = 32.0\\%$ empty space)."
              ],
              "example": "For BCC ($n = 2$, $a = 4R/\\sqrt{3}$): $V_c = 64R^3/(3\\sqrt{3})$, so $\\text{APF} = [2(4/3)\\pi R^3] / [64R^3/(3\\sqrt{3})] = \\pi\\sqrt{3}/8 =$ **`0.680` (68.0%)**."
            },
            {
              "label": "Theoretical Crystal Density",
              "eq": "\\rho = \\frac{n A}{V_c N_A}",
              "vars": [
                [
                  "$\\rho$",
                  "theoretical density ($\\text{g/cm}^3$ when $V_c$ is in $\\text{cm}^3$)"
                ],
                [
                  "$n$",
                  "atoms per unit cell (SC=1, BCC=2, FCC=4, HCP=6)"
                ],
                [
                  "$A$",
                  "atomic weight ($\\text{g/mol}$)"
                ],
                [
                  "$V_c$",
                  "unit cell volume ($a^3$ in $\\text{cm}^3$; remember $1\\text{ nm} = 10^{-7}\\text{ cm}$!)"
                ],
                [
                  "$N_A$",
                  "Avogadro's number ($6.022 \\times 10^{23}\\text{ atoms/mol}$)"
                ]
              ],
              "steps": [
                "Convert lattice edge length $a$ into **centimeters** ($1\\text{ nm} = 10^{-7}\\text{ cm}$, $1\\text{ \\AA} = 10^{-8}\\text{ cm}$).",
                "Cube $a$ in cm to obtain unit-cell volume $V_c = a^3$ in $\\text{cm}^3$.",
                "Plug $n$, $A$, $V_c$, and $N_A = 6.022 \\times 10^{23}$ into $\\rho = nA / (V_c N_A)$."
              ],
              "variations": [
                "**Reverse solve for crystal type ($n$):** Given $\\rho$, $A$, and $a$, compute $n = \\rho V_c N_A / A$—if $n \\approx 2$ it is BCC, if $n \\approx 4$ it is FCC.",
                "**Convert to $\\text{kg/m}^3$:** Multiply $\\text{g/cm}^3$ by **$1000$** (e.g., $8.94\\text{ g/cm}^3 = 8940\\text{ kg/m}^3$)."
              ],
              "example": "Copper (FCC, $n = 4$, $A = 63.55\\text{ g/mol}$, $a = 0.3615\\text{ nm} = 3.615 \\times 10^{-8}\\text{ cm}$): $V_c = (3.615 \\times 10^{-8})^3 = 4.724 \\times 10^{-23}\\text{ cm}^3$. $\\rho = (4 \\times 63.55)/(4.724 \\times 10^{-23} \\times 6.022 \\times 10^{23}) =$ **`8.94 g/cm³`**.",
              "trap": "Forgetting to convert nm to cm before cubing throws your answer off by $(10^7)^3 = 10^{21}$!"
            },
            {
              "label": "Bragg's Law (X-Ray Diffraction / Crystal Spacing)",
              "eq": "n\\lambda = 2d \\sin\\theta",
              "vars": [
                [
                  "$n$",
                  "order of diffraction reflection (integer: $1, 2, 3, \\dots$; usually $n = 1$)"
                ],
                [
                  "$\\lambda$",
                  "wavelength of the X-ray beam (nm or $\\text{\\AA}$)"
                ],
                [
                  "$d$",
                  "interplanar spacing between parallel crystal planes (same unit as $\\lambda$)"
                ],
                [
                  "$\\theta$",
                  "Bragg angle between the incoming X-ray beam and the crystal plane (degrees)"
                ]
              ],
              "steps": [
                "Check whether the problem gives $\\theta$ (Bragg angle) or **$2\\theta$** (diffraction angle)—if $2\\theta$, divide by $2$ first!",
                "Confirm calculator is in **DEG** mode.",
                "Solve for $d = n\\lambda / (2\\sin\\theta)$ (or for $\\theta = \\arcsin(n\\lambda / 2d)$)."
              ],
              "variations": [
                "**Cubic plane spacing:** For cubic planes $(hkl)$, $d_{hkl} = a / \\sqrt{h^2 + k^2 + l^2}$.",
                "**Non-destructive identification:** XRD identifies unknown crystal structures and detects internal stresses without destroying the sample."
              ],
              "example": "First-order ($n = 1$) X-rays of $\\lambda = 0.154\\text{ nm}$ diffract at Bragg angle $\\theta = 20^\\circ$ ($2\\theta = 40^\\circ$). Plane spacing $d = (1 \\times 0.154)/(2 \\sin 20^\\circ) =$ **`0.225 nm`**.",
              "trap": "XRD charts almost always plot **$2\\theta$** on the horizontal axis—plugging $2\\theta$ straight into $\\sin\\theta$ is the classic exam trap!"
            }
          ]
        }
      ]
    },
    {
      "id": "defects-stress-strain",
      "heading": "4. Crystal Defects, Strengthening & Mechanical Properties",
      "lead": "Perfect crystals would be fragilely uniform—real metals get their engineering strength from deliberately controlling microscopic flaws that block atomic slip.",
      "blocks": [
        {
          "type": "table",
          "caption": "Crystal Defects & The Four Metal Strengthening Mechanisms",
          "headers": [
            "Dimension / Mechanism",
            "What Happens Inside the Lattice",
            "Effect on Strength & Ductility"
          ],
          "rows": [
            [
              "**0D Point Defects** (Vacancies, Interstitials, Substitutionals)",
              "Missing atoms (vacancies) or foreign atoms squeezed in between (interstitial, like C in Fe) or swapping places (substitutional, like Zn in Cu).",
              "**Solid-solution strengthening:** Local lattice distortion pins dislocations $\\to$ higher strength, slightly lower conductivity."
            ],
            [
              "**1D Line Defects** (Edge & Screw Dislocations)",
              "Extra half-planes or spiral shifts of atoms. Metals bend plastically because dislocations glide easily along slip planes.",
              "**Work / Strain hardening:** Cold-rolling multiplies and tangles dislocations so they block each other $\\to$ harder & stronger, less ductile."
            ],
            [
              "**2D Surface Defects** (Grain Boundaries)",
              "Interfaces where differently tilted crystal grains meet. A moving dislocation stops dead at a grain boundary.",
              "**Grain refinement:** Smaller grains = more boundaries = higher yield strength (see Hall–Petch card below) AND better toughness!"
            ],
            [
              "**3D Volume Defects** (Precipitates, Pores, Cracks)",
              "Tiny hard second-phase particles dispersed inside the host metal (or harmful voids/cracks).",
              "**Precipitation (Age) hardening:** Dispersed particles force dislocations to bow or cut through (used in aircraft Al alloys)."
            ]
          ]
        },
        {
          "type": "table",
          "caption": "Stress–Strain Curve Landmarks & Key Mechanical Properties",
          "headers": [
            "Property / Point",
            "Plain-English Meaning & Test Method"
          ],
          "rows": [
            [
              "**Proportional & Elastic Limit**",
              "Proportional limit = end of straight Hooke's Law line ($\\sigma = E\\varepsilon$). Elastic limit = highest stress where the bar still springs back to exact original length."
            ],
            [
              "**Yield Strength ($\\sigma_y$)**",
              "Stress where permanent (plastic) stretching begins (usually found at **$0.2\\%$ offset** strain for metals without a sharp knee)."
            ],
            [
              "**Ultimate Tensile Strength (UTS)**",
              "Highest peak stress on the engineering stress–strain curve (necking starts right after UTS)."
            ],
            [
              "**Stiffness ($E$, Young's Modulus)**",
              "Slope of the straight elastic line ($E = \\sigma/\\varepsilon$). Higher $E$ = harder to stretch elastically (steel $\\approx 200\\text{ GPa}$, Al $\\approx 70\\text{ GPa}$)."
            ],
            [
              "**Ductility (%EL, %RA)**",
              "How much plastic stretching a metal endures before snapping (ductile $> 5\\%$ elongation, brittle $< 5\\%$). Essential for drawing wires."
            ],
            [
              "**Resilience vs. Toughness**",
              "**Resilience** = energy absorbed **elastically** up to yield (small triangle). **Toughness** = total energy absorbed up to **fracture** (entire area under curve; Charpy/Izod impact test)."
            ],
            [
              "**Hardness (Brinell, Rockwell, Vickers)**",
              "Resistance to surface indentation/scratching. **Brinell (HB)** uses a hard ball and diameter; **Rockwell (HRB/HRC)** measures **depth**; **Vickers** uses a diamond pyramid. For steel: $\\text{UTS (MPa)} \\approx 3.45 \\times \\text{HB}$."
            ],
            [
              "**Fatigue & Creep**",
              "**Fatigue** = failure from repeated cyclic loads **below** yield (endurance limit). **Creep** = slow permanent stretching under constant load at **high temperature** ($> 0.4\\,T_m$)."
            ]
          ]
        },
        {
          "type": "concept",
          "title": "Quantitative Strengthening, Ductility, Resilience & Thermal Stress",
          "body": "Master these four high-yield mechanical equations—especially constrained thermal stress, which appears in both Material Science and ESAS Board Exams:",
          "formulas": [
            {
              "label": "Hall–Petch Grain-Refinement Law",
              "eq": "\\sigma_y = \\sigma_0 + \\frac{k_y}{\\sqrt{d}}",
              "vars": [
                [
                  "$\\sigma_y$",
                  "yield strength of the polycrystalline metal (MPa)"
                ],
                [
                  "$\\sigma_0$",
                  "friction stress of a single large crystal (MPa)"
                ],
                [
                  "$k_y$",
                  "material strengthening constant ($\\text{MPa}\\cdot\\text{m}^{1/2}$ or $\\text{MPa}\\cdot\\text{mm}^{1/2}$)"
                ],
                [
                  "$d$",
                  "average grain diameter (must match length unit inside $k_y$!)"
                ]
              ],
              "steps": [
                "Check the length unit hidden inside $k_y$ (meters or millimeters) and convert grain diameter $d$ to that exact unit.",
                "Take the square root $\\sqrt{d}$ and divide $k_y$ by $\\sqrt{d}$.",
                "Add $\\sigma_0$ to get the yield strength $\\sigma_y$."
              ],
              "variations": [
                "**Quartering grain size ($d \\to d/4$):** $\\sqrt{d}$ halves, so the strengthening term $k_y/\\sqrt{d}$ **doubles**!",
                "**Finding constants:** Given two $(d, \\sigma_y)$ pairs, solve two linear equations in $1/\\sqrt{d}$."
              ],
              "example": "A copper alloy has $\\sigma_0 = 70\\text{ MPa}$ and $k_y = 0.14\\text{ MPa}\\cdot\\text{m}^{1/2}$. For grain size $d = 25\\text{ }\\mu\\text{m} = 25 \\times 10^{-6}\\text{ m}$ ($\\sqrt{d} = 0.005\\text{ m}^{1/2}$): $\\sigma_y = 70 + 0.14 / 0.005 = 70 + 28 =$ **`98 MPa`**.",
              "trap": "Always convert $\\mu\\text{m}$ to meters ($1\\text{ }\\mu\\text{m} = 10^{-6}\\text{ m}$) when $k_y$ is in $\\text{MPa}\\cdot\\text{m}^{1/2}$!"
            },
            {
              "label": "Ductility: Percent Elongation & Percent Reduction in Area",
              "eq": "\\begin{aligned} \\%\\text{EL} &= \\frac{L_f - L_0}{L_0} \\times 100\\% \\\\ \\%\\text{RA} &= \\frac{A_0 - A_f}{A_0} \\times 100\\% \\end{aligned}",
              "vars": [
                [
                  "$L_0, L_f$",
                  "original gauge length and final length after fracture (mm)"
                ],
                [
                  "$A_0, A_f$",
                  "original cross-sectional area and narrowed neck area at fracture ($\\text{mm}^2$)"
                ]
              ],
              "steps": [
                "For $\\%\\text{EL}$, subtract original length $L_0$ from fractured length $L_f$, divide by $L_0$, and multiply by $100\\%$.",
                "For $\\%\\text{RA}$, subtract final neck area $A_f$ from original area $A_0$, divide by $A_0$, and multiply by $100\\%$."
              ],
              "variations": [
                "**Given diameters instead of areas:** Since $A \\propto D^2$, use $\\%\\text{RA} = [1 - (D_f/D_0)^2] \\times 100\\%$.",
                "**Brittle cutoff:** Materials with $\\%\\text{EL} < 5\\%$ are generally classified as **brittle**."
              ],
              "example": "A bar with $L_0 = 50\\text{ mm}$ and $A_0 = 100\\text{ mm}^2$ breaks at $L_f = 62\\text{ mm}$ and $A_f = 64\\text{ mm}^2$. Then $\\%\\text{EL} = (12/50)\\times 100\\% =$ **`24%`** and $\\%\\text{RA} = (36/100)\\times 100\\% =$ **`36%`**."
            },
            {
              "label": "Modulus of Resilience (Elastic Strain Energy Capacity)",
              "eq": "U_r = \\frac{1}{2}\\sigma_y \\varepsilon_y = \\frac{\\sigma_y^2}{2E}",
              "vars": [
                [
                  "$U_r$",
                  "modulus of resilience ($\\text{J/m}^3$ or $\\text{Pa}$ — energy per unit volume)"
                ],
                [
                  "$\\sigma_y$",
                  "yield strength (Pa; convert MPa $\\to \\times 10^6\\text{ Pa}$)"
                ],
                [
                  "$E$",
                  "Young's elastic modulus (Pa; convert GPa $\\to \\times 10^9\\text{ Pa}$)"
                ]
              ],
              "steps": [
                "Convert $\\sigma_y$ and $E$ into consistent base units (Pa, or keep MPa and get $\\text{MJ/m}^3$ directly!).",
                "Square $\\sigma_y$ and divide by $2E$.",
                "Recognize $1\\text{ Pa} = 1\\text{ N/m}^2 = 1\\text{ J/m}^3$ (and $1\\text{ MPa} = 1\\text{ MJ/m}^3$)."
              ],
              "variations": [
                "**Spring design rule:** Good springs want **HIGH $\\sigma_y$** and **LOW $E$** so they store maximum elastic energy without permanently bending.",
                "**Toughness** cannot use this triangle formula because plastic deformation is curved—toughness requires the full area up to fracture."
              ],
              "example": "A spring steel has $\\sigma_y = 400\\text{ MPa}$ and $E = 200\\text{ GPa} = 200{,}000\\text{ MPa}$. $U_r = 400^2 / (2 \\times 200{,}000) = 160{,}000 / 400{,}000 =$ **`0.40 MJ/m³` (`400 kJ/m³`)**."
            },
            {
              "label": "Thermal Stress in a Constrained Member",
              "eq": "\\sigma_{\\text{th}} = -E \\alpha \\Delta T",
              "vars": [
                [
                  "$\\sigma_{\\text{th}}$",
                  "thermal stress developed when expansion is blocked (Pa; minus = **compressive**)"
                ],
                [
                  "$E$",
                  "Young's modulus of elasticity (Pa)"
                ],
                [
                  "$\\alpha$",
                  "linear coefficient of thermal expansion ($^\\circ\\text{C}^{-1}$ or $\\text{K}^{-1}$)"
                ],
                [
                  "$\\Delta T$",
                  "temperature change $T_{\\text{final}} - T_{\\text{initial}}$ ($^\\circ\\text{C}$ or K)"
                ]
              ],
              "steps": [
                "Check whether the bar is **constrained** (blocked from expanding) or **free** (free expansion creates **ZERO** thermal stress!).",
                "Compute $\\Delta T = T_{\\text{final}} - T_{\\text{initial}}$.",
                "Multiply $-E \\alpha \\Delta T$: **heating** ($\\Delta T > 0$) produces **compressive** stress; **cooling** ($\\Delta T < 0$) produces **tensile** stress."
              ],
              "variations": [
                "**Length does NOT appear!** Thermal stress in a rigidly clamped bar depends only on $E$, $\\alpha$, and $\\Delta T$, never on bar length $L$.",
                "**April 2025 Board Concept:** \"When a part is constrained to move when heated, it develops:\" **compressive stress**."
              ],
              "example": "A steel rail ($E = 200\\text{ GPa}$, $\\alpha = 12 \\times 10^{-6}\\text{ }^\\circ\\text{C}^{-1}$) is rigidly clamped and heated by $\\Delta T = +40^\\circ\\text{C}$. $\\sigma_{\\text{th}} = -(200 \\times 10^9)(12 \\times 10^{-6})(40) = -96 \\times 10^6\\text{ Pa} =$ **`96 MPa compressive`**.",
              "trap": "Free thermal expansion ($\\Delta L = L\\alpha\\Delta T$) creates **zero stress**—stress appears ONLY when supports restrict that expansion!"
            }
          ]
        }
      ]
    },
    {
      "id": "iron-carbon-heat",
      "heading": "5. Iron–Carbon Phase Diagram, Alloys & Steel Heat Treatments",
      "lead": "Adding a tiny pinch of carbon (less than 2.1%) and controlling how fast hot steel cools turns soft iron into everything from bendable sheet metal to razor-hard cutting tools.",
      "blocks": [
        {
          "type": "table",
          "caption": "Iron–Carbon Phases, Steel vs. Cast Iron & Common Engineering Alloys",
          "headers": [
            "Phase / Alloy",
            "Crystal / Composition",
            "Plain-English Properties & Exam Hook"
          ],
          "rows": [
            [
              "**Ferrite ($\\alpha$-Fe)**",
              "**BCC**, max $0.022\\text{ wt\\% C}$ at $727^\\circ\\text{C}$",
              "Soft, ductile, **magnetic** below $768^\\circ\\text{C}$ (Curie temp). Stable at room temperature."
            ],
            [
              "**Austenite ($\\gamma$-Fe)**",
              "**FCC**, dissolves up to $2.11\\text{ wt\\% C}$",
              "Stable **above** the eutectoid temperature ($727^\\circ\\text{C}$); **non-magnetic**; starting phase for heat treatment."
            ],
            [
              "**Cementite ($\\text{Fe}_3\\text{C}$)**",
              "Orthorhombic iron carbide (**$6.70\\text{ wt\\% C}$**)",
              "Extremely **hard and brittle** intermetallic compound."
            ],
            [
              "**Pearlite**",
              "Lamellar (striped) layers of **Ferrite + Cementite**",
              "Forms when eutectoid austenite ($0.76\\text{–}0.8\\%\\text{ C}$) cools slowly through **$727^\\circ\\text{C}$**. Balanced strength & ductility."
            ],
            [
              "**Martensite**",
              "**BCT** (body-centered tetragonal), trapped C",
              "Forms during **rapid quenching** via a **diffusionless** (martensitic) shear transformation. Super **hard & brittle**!"
            ],
            [
              "**Steel vs. Cast Iron**",
              "**Steel:** $< 2.11\\%\\text{ C}$ (typically $0.05\\text{–}2.1\\%$); **Cast Iron:** $> 2.11\\%\\text{ C}$ ($2.1\\text{–}4.5\\%$)",
              "Low-carbon steel ($<0.25\\%$) is soft/weldable; cast iron melts easier and is brittle under tension."
            ],
            [
              "**Non-Ferrous & Stainless Alloys**",
              "**Brass** = Cu + **Zn**; **Bronze** = Cu + **Sn**; **Stainless Steel** = Fe + **$\\ge 11\\%$ Cr**",
              "Chromium forms an invisible passive $\\text{Cr}_2\\text{O}_3$ skin that stops rust! (Ni & Mn stabilize austenite.)"
            ]
          ]
        },
        {
          "type": "table",
          "caption": "The Four Classic Steel Heat Treatments",
          "headers": [
            "Heat Treatment",
            "How Steel Is Heated & Cooled",
            "Resulting Microstructure & Purpose"
          ],
          "rows": [
            [
              "**Annealing**",
              "Heat to austenite, hold, then **very slow furnace cooling**.",
              "Coarse pearlite — **softest & most ductile**, relieves internal stress, easiest to machine."
            ],
            [
              "**Normalizing**",
              "Heat to austenite, then cool in **still air** (faster than furnace).",
              "Finer pearlite — uniform fine grains, slightly **stronger & harder** than annealed steel."
            ],
            [
              "**Quenching**",
              "Heat to austenite, then **rapid cooling** in water, brine, or oil.",
              "**Martensite** — maximum **hardness**, very brittle with high internal stress."
            ],
            [
              "**Tempering**",
              "Reheat quenched martensite to **$250^\\circ\\text{C}\\text{–}650^\\circ\\text{C}$**, then cool.",
              "**Tempered martensite** — sacrifices a little hardness to restore **toughness & ductility** (prevents shattering!)."
            ]
          ]
        },
        {
          "type": "concept",
          "title": "The Lever Rule (Calculating Phase Weight Fractions)",
          "body": "Inside any two-phase region of a phase diagram (like $\\alpha + \\text{Fe}_3\\text{C}$ in steel), you find how much of each phase exists using a seesaw balance called the **Lever Rule** (as an everyday analogy, not a literal mechanical beam: the weight fraction of the left phase equals the **opposite** right lever arm divided by the total tie-line width).",
          "formulas": [
            {
              "label": "Inverse Lever Rule for Two-Phase Mass Fractions",
              "eq": "W_\\alpha = \\frac{C_\\beta - C_0}{C_\\beta - C_\\alpha}, \\quad W_\\beta = 1 - W_\\alpha",
              "vars": [
                [
                  "$W_\\alpha, W_\\beta$",
                  "mass (weight) fractions of the left phase ($\\alpha$) and right phase ($\\beta$)"
                ],
                [
                  "$C_0$",
                  "overall alloy composition (wt% solute, sitting between $C_\\alpha$ and $C_\\beta$)"
                ],
                [
                  "$C_\\alpha, C_\\beta$",
                  "compositions at the left ($\\alpha$) and right ($\\beta$) ends of the horizontal tie-line"
                ]
              ],
              "steps": [
                "Draw a horizontal tie-line at your temperature and read its two endpoints $C_\\alpha$ (left) and $C_\\beta$ (right).",
                "Compute the total tie-line length: $(C_\\beta - C_\\alpha)$.",
                "For the **left** phase ($W_\\alpha$), put the **right** segment $(C_\\beta - C_0)$ in the numerator.",
                "Check that $W_\\alpha + W_\\beta = 1$ (or $100\\%$)."
              ],
              "variations": [
                "**Right-phase fraction directly:** $W_\\beta = (C_0 - C_\\alpha)/(C_\\beta - C_\\alpha)$.",
                "**Check intuition:** If $C_0$ sits very close to $C_\\alpha$, almost $100\\%$ of the alloy must be phase $\\alpha$!"
              ],
              "example": "A $0.40\\text{ wt\\% C}$ steel sits just below $727^\\circ\\text{C}$, where ferrite has $C_\\alpha = 0.02\\%$ and cementite has $C_\\beta = 6.70\\%$. Total ferrite fraction: $W_\\alpha = (6.70 - 0.40)/(6.70 - 0.02) = 6.30 / 6.68 =$ **`94.3%`** (leaving **`5.7%`** cementite).",
              "trap": "Always use the **OPPOSITE** lever arm in the numerator! Putting $(C_0 - C_\\alpha)$ on top for $W_\\alpha$ swaps the two phases completely."
            }
          ]
        }
      ]
    },
    {
      "id": "polymers-composites-electronic",
      "heading": "6. Polymers, Composites, Electronic Materials & Corrosion",
      "lead": "Electrical engineers rely on polymers for cable insulation, composites for lightweight crossarms, doped silicon for power electronics, silicon steel for transformers, and zinc to stop tower rust.",
      "blocks": [
        {
          "type": "table",
          "caption": "Polymers: Thermoplastics vs. Thermosets, Vulcanization & Specialty Plastics",
          "headers": [
            "Polymer Category / Example",
            "Molecular Structure & Key Exam Facts"
          ],
          "rows": [
            [
              "**Thermoplastics** (PE, PP, PVC, Nylon, PEEK, PLA)",
              "Long linear/branched chains held by weak secondary bonds. **Soften when heated and harden when cooled**—can be **remelted and recycled**."
            ],
            [
              "**Thermosets** (Epoxy, Bakelite/Phenolic, Melamine)",
              "Heavily **cross-linked 3D covalent network**. Once cured, they **cannot be remelted** (they char/burn instead). Rigid, heat-resistant—ideal for transformer resin & circuit boards."
            ],
            [
              "**Elastomers & Vulcanization**",
              "**Vulcanization** (Charles Goodyear, 1839) heats natural rubber (polyisoprene) with **sulfur** to build covalent **cross-links** between chains—boosting strength, elasticity, and wear resistance."
            ],
            [
              "**High-Yield Named Polymers**",
              "**Cellulose** = natural polymer; **Polyethylene (PE)** = bottles/containers & XLPE cables; **PEEK & Polyimide** = high-heat aerospace/electrical insulation; **PLA (Polylactic acid)** = biodegradable & 3D printing."
            ]
          ]
        },
        {
          "type": "concept",
          "title": "Composites, Metal Resistivity & Semiconductor Conductivity",
          "body": "These three clean formulas show how fibers stiffen composites, why warm or impure copper loses conductivity, and why warming a semiconductor does the exact opposite of warming a metal:",
          "formulas": [
            {
              "label": "Composite Rule of Mixtures (Fiber-Reinforced Stiffness)",
              "eq": "\\begin{aligned} E_{cl} &= E_m V_m + E_f V_f \\\\ \\frac{1}{E_{ct}} &= \\frac{V_m}{E_m} + \\frac{V_f}{E_f} \\end{aligned}",
              "vars": [
                [
                  "$E_{cl}$",
                  "longitudinal elastic modulus (load **parallel** to continuous fibers — isostrain, upper bound)"
                ],
                [
                  "$E_{ct}$",
                  "transverse elastic modulus (load **perpendicular** to fibers — isostress, lower bound)"
                ],
                [
                  "$E_f, E_m$",
                  "elastic moduli of the reinforcing fibers and the surrounding matrix (GPa)"
                ],
                [
                  "$V_f, V_m$",
                  "volume fractions of fibers and matrix ($V_f + V_m = 1$)"
                ]
              ],
              "steps": [
                "Check load direction: **parallel** to fibers uses the straight weighted average ($E_{cl}$); **perpendicular** uses the reciprocal sum ($E_{ct}$).",
                "Verify $V_m = 1 - V_f$ (convert percentages to decimals like $40\\% \\to 0.40$).",
                "Plug in $E_f, E_m, V_f, V_m$—note how $E_{cl}$ is dramatically stiffer than $E_{ct}$ (**anisotropy**)."
              ],
              "variations": [
                "**Composite density:** Always follows the linear mixture rule $\\rho_c = \\rho_m V_m + \\rho_f V_f$ regardless of direction.",
                "**Common examples:** **CFRP** (carbon fibers in epoxy — high strength-to-weight) and **Fiberglass / GFRP** (glass fibers in resin)."
              ],
              "example": "A CFRP rod has $V_f = 0.40$ carbon fibers ($E_f = 250\\text{ GPa}$) in $V_m = 0.60$ epoxy ($E_m = 4\\text{ GPa}$). Longitudinal: $E_{cl} = 0.40(250) + 0.60(4) =$ **`102.4 GPa`**. Transverse: $E_{ct} = 1 / (0.40/250 + 0.60/4) =$ **`6.60 GPa`**."
            },
            {
              "label": "Matthiessen's Rule (Total Metal Electrical Resistivity)",
              "eq": "\\rho_{\\text{total}} = \\rho_t + \\rho_i + \\rho_d",
              "vars": [
                [
                  "$\\rho_{\\text{total}}$",
                  "total electrical resistivity of the metal ($\\Omega\\cdot\\text{m}$ or $\\mu\\Omega\\cdot\\text{cm}$)"
                ],
                [
                  "$\\rho_t$",
                  "thermal contribution — increases linearly with temperature as lattice vibrations scatter electrons"
                ],
                [
                  "$\\rho_i$",
                  "impurity / alloying contribution — foreign solute atoms distort the lattice and scatter electrons"
                ],
                [
                  "$\\rho_d$",
                  "deformation contribution — dislocations from cold working scatter electrons"
                ]
              ],
              "steps": [
                "Recognize that all three electron-scattering sources simply **add** in series.",
                "Sum the thermal, impurity, and plastic-deformation resistivity parts in matching units.",
                "To get conductivity, take the reciprocal: $\\sigma = 1 / \\rho_{\\text{total}}$."
              ],
              "variations": [
                "**Pure annealed copper wins:** Alloying copper with zinc (brass) or cold-drawing it adds $\\rho_i$ or $\\rho_d$, **raising** resistivity.",
                "**Temperature trend:** Metals have a **positive** temperature coefficient of resistance (hotter = higher $\\rho$)."
              ],
              "example": "A cold-worked copper alloy has $\\rho_t = 1.68$, $\\rho_i = 0.35$, and $\\rho_d = 0.12\\text{ }\\mu\\Omega\\cdot\\text{cm}$. Total resistivity $= 1.68 + 0.35 + 0.12 =$ **`2.15 μΩ·cm`** (nearly $28\\%$ more resistive than pure annealed Cu!)."
            },
            {
              "label": "Semiconductor Electrical Conductivity",
              "eq": "\\sigma = n |e| \\mu_e + p |e| \\mu_h",
              "vars": [
                [
                  "$\\sigma$",
                  "electrical conductivity ($\\text{S/m}$ or $(\\Omega\\cdot\\text{m})^{-1}$); resistivity $\\rho = 1/\\sigma$"
                ],
                [
                  "$n, p$",
                  "free electron and hole carrier concentrations ($\\text{m}^{-3}$); intrinsic has $n = p = n_i$"
                ],
                [
                  "$|e|$",
                  "elementary electron charge ($1.602 \\times 10^{-19}\\text{ C}$)"
                ],
                [
                  "$\\mu_e, \\mu_h$",
                  "electron and hole mobilities ($\\text{m}^2/(\\text{V}\\cdot\\text{s})$)"
                ]
              ],
              "steps": [
                "For an **intrinsic** (pure) semiconductor, set $n = p = n_i$ so $\\sigma = n_i |e| (\\mu_e + \\mu_h)$.",
                "For a heavily doped **n-type** semiconductor ($n \\gg p$), drop the hole term: $\\sigma \\approx n |e| \\mu_e$.",
                "For **p-type** ($p \\gg n$), keep only the hole term: $\\sigma \\approx p |e| \\mu_h$."
              ],
              "variations": [
                "**n-type doping:** Add **Group V** pentavalent **donors** (P, As, Sb — 5 valence electrons) $\\to$ **electrons** are majority carriers.",
                "**p-type doping:** Add **Group III** trivalent **acceptors** (B, Al, Ga, In — 3 valence electrons) $\\to$ **holes** are majority carriers.",
                "**Opposite of metals:** Heating a semiconductor **INCREASES** $\\sigma$ (lowers resistivity) because thermal energy frees exponentially more carriers across the band gap!"
              ],
              "example": "Pure Silicon at $300\\text{ K}$ has $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$, $\\mu_e = 0.14$, and $\\mu_h = 0.048\\text{ m}^2/(\\text{V}\\cdot\\text{s})$. $\\sigma = (1.5 \\times 10^{16})(1.602 \\times 10^{-19})(0.14 + 0.048) =$ **`4.52 × 10⁻⁴ S/m`**.",
              "trap": "Never confuse donor/acceptor groups: **n-type = Group V (5)** (extra negative electron); **p-type = Group III (3)** (missing electron = positive hole)!"
            }
          ]
        },
        {
          "type": "table",
          "caption": "Dielectrics, Magnetic Materials & Galvanic Corrosion Reference",
          "headers": [
            "Domain",
            "Core Concept & High-Yield Exam Rule"
          ],
          "rows": [
            [
              "**Dielectrics & Piezoelectrics**",
              "**Dielectric constant ($\\varepsilon_r$)** measures how strongly an insulator polarizes to store energy in a capacitor. **Piezoelectric** materials (like quartz) convert mechanical stress directly into electric voltage and vice versa."
            ],
            [
              "**Magnetic Types**",
              "**Diamagnetic** ($\\chi_m < 0$, weakly repelled: Cu, Bi); **Paramagnetic** ($\\chi_m > 0$ tiny: Al, Pt); **Ferromagnetic** ($\\chi_m \\gg 1$, strong domain alignment: **Fe, Co, Ni**)."
            ],
            [
              "**Curie Temp & Magnetostriction**",
              "Above the **Curie temperature ($T_C$)** ($768^\\circ\\text{C}$ for Fe), a ferromagnet loses magnetism and turns **paramagnetic**. **Magnetostriction** is the tiny shape change in a magnetic field that causes **transformer hum**."
            ],
            [
              "**Soft vs. Hard Magnets**",
              "**Soft** magnets (silicon steel: narrow hysteresis loop, low coercivity) $\\to$ transformers & motors. **Hard** magnets (Alnico, NdFeB: wide loop, high coercivity) $\\to$ permanent magnets."
            ],
            [
              "**Galvanic Corrosion & Protection**",
              "When two different metals touch in moisture, the **more active (anodic)** metal corrodes faster while protecting the **more noble (cathodic)** metal. **Galvanizing** coats steel with **Zinc (Zn)** as a **sacrificial anode**."
            ]
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "7. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "Fourteen razor-sharp statutory traps, safety distinctions, management twists, and specialty-material facts that separate Top-1 scorers from average passers.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "EE Laws, Safety, Management & Material Science Deep Cuts",
          "intro": "Each card turns one tricky board-exam detail into plain everyday English, links it to real Philippine engineering practice, and exposes the exact trap examiners love to set.",
          "items": [
            {
              "term": "RME 600 V / 500 kVA Cap vs. Sec. 14 Private Genset Exemption (250 V / 50 kVA)",
              "tag": "R.A. 7920",
              "meaning": "Under **Sec. 31 & 33**, an **RME** may handle installations up to **600 V AND 500 kVA** (or 500 kW DC on watercraft). Under **Sec. 14**, an unlicensed operator may run a **private generating set** only if it is **$\\le 250\\text{ V}$ AND $\\le 50\\text{ kVA}$** and inspected at least **once a year**.",
              "application": "A small residential backup genset ($30\\text{ kVA}, 230\\text{ V}$) needs no licensed resident operator if inspected yearly, whereas a $400\\text{ kVA}, 4.16\\text{ kV}$ mall substation needs a **PEE or REE** because $4.16\\text{ kV} > 600\\text{ V}$.",
              "twist": "BOTH limits must stay under the cap! If a building is $300\\text{ kVA}$ (under 500 kVA) **but** receives $13.8\\text{ kV}$ (over 600 V), an RME alone is legally **disqualified**."
            },
            {
              "term": "R.A. 7920 Removal Exam (Sec. 21) vs. Revocation Appeal (Sec. 29)",
              "tag": "Board Rules",
              "meaning": "An REE examinee with general average **$\\ge 70\\%$** who dips **below $50\\%$** in one subject takes a **removal exam** in that failed subject only within **2 years** and must score **$\\ge 70\\%$**. Separately, a Board suspension/revocation order becomes final unless appealed to the PRC within **15 days** (then to the **Court of Appeals**).",
              "application": "Examinees sometimes panic after getting 49% in Math with an 80% EE score—Sec. 21 lets them save their passing grades and retake just Math within two years.",
              "twist": "Watch the three distinct timelines: **15 days** to appeal a Board decision (Sec. 29), **1 year** minimum wait before applying for re-issuance of a revoked license (Sec. 30), and **2 years** to pass a removal exam (Sec. 21)."
            },
            {
              "term": "CPD Council Chair (R.A. 10912) & R.A. 7920 Sec. 35/37/38/39 Traps",
              "tag": "EE Statutes",
              "meaning": "Under **R.A. 10912**, the **CPD Council Chairperson** for EE is a **PRBEE board member**. Under **R.A. 7920**: firms/corporations cannot be licensed (**Sec. 35**); PEEs vetted by IIEE may earn a **Certificate of Specialty** (**Sec. 37**); foreign engineers require **reciprocity** (**Sec. 38**); and the **Secretary of Justice** is the Board's legal adviser (**Sec. 39**).",
              "application": "Engineering consulting corporations still exist legally because individual licensed PEEs/REEs sign and take personal responsibility for the engineering work—the corporation itself holds no PRC license.",
              "twist": "April 2025 board exams specifically asked who chairs the EE CPD Council (**PRBEE board member**, NOT the IIEE president!) and who acts as legal adviser (**Secretary of Justice**, NOT the PRC legal chief!)."
            },
            {
              "term": "EPIRA (R.A. 9136) vs. EEC Act (R.A. 11285) vs. Anti-Pilferage (R.A. 7832)",
              "tag": "Power Laws",
              "meaning": "**R.A. 9136 (EPIRA, 2001)** unbundled Philippine power into 4 sectors and created **ERC, PSALM, TRANSCO, WESM**. **R.A. 11285 (EEC Act, 2019)** mandates energy audits and **CECO/CEM** officers for large electricity users. **R.A. 7832 (1994)** criminalizes electricity and power-line pilferage.",
              "application": "Industrial plants consuming over $4{,}000{,}000\\text{ kWh/yr}$ (Type 2 Designated Establishments under R.A. 11285) must employ a **Certified Energy Manager (CEM)** and submit annual energy utilization reports to DOE.",
              "twist": "Examiners love swapping the four R.A. numbers: **7832** = Anti-Pilferage (1994), **7920** = New EE Law (1995), **9136** = EPIRA (2001), **11285** = EEC Act (2019)."
            },
            {
              "term": "Incident (Near-Miss) vs. Accident & The 16-Section SDS (MSDS)",
              "tag": "OSH Safety",
              "meaning": "An **Incident (near-miss)** is a close call with **no injury and no property damage** (like failed brakes that still stop safely). An **Accident** actually hurts someone or damages property. An **MSDS/SDS** is the standardized chemical safety sheet listing hazards, handling, PPE, and first aid.",
              "application": "Safety-first substations log every near-miss (like an arc-flash hazard found before switching) because statistics show fixing near-misses stops fatal accidents before they happen.",
              "twist": "If a board story ends with \"fortunately nobody was hurt and nothing broke\", immediately pick **Incident** (never Accident!)."
            },
            {
              "term": "Class C Electrical Fires & Why PPE Ranks Last in Control Hierarchy",
              "tag": "Hazard Control",
              "meaning": "**Class C** fires involve **energized electrical gear** and require non-conductive agents (**$\\text{CO}_2$** or dry chemical). In the **Hierarchy of Controls** (Elimination $\\to$ Substitution $\\to$ Engineering $\\to$ Administrative $\\to$ PPE), **PPE** sits dead last because it does not remove the hazard.",
              "application": "Spraying water on a live $480\\text{ V}$ switchgear fire conducts current right back through the stream into the firefighter; turning off the main breaker first converts a Class C fire into an ordinary Class A/B fire.",
              "twist": "Memorize the exact top-to-bottom ladder (**E-S-E-A-P**): Elimination is always **most effective**, and PPE is always **least effective**."
            },
            {
              "term": "Division Manager Sets Goals & The Hidden Cost of Multitasking",
              "tag": "Management",
              "meaning": "In Medina's **Engineering Management**, a **Division Manager** is a middle manager doing intermediate planning—their signature job is to **set goals** for subunits. Meanwhile, repeatedly stopping one project task to jump to another and returning later is called **multitasking**.",
              "application": "In electrical EPC firms, forcing one design engineer to juggle five half-finished substation layouts simultaneously adds mental switchover delays to all five projects, making every deadline slip.",
              "twist": "Both **Division Manager $\\to$ Set goals** and **starting/stopping tasks $\\to$ Multitasking** appeared verbatim on recent PRC ESAS exams!"
            },
            {
              "term": "Why FCC Metals (Cu, Al) Are Ultra-Ductile While HCP Metals (Mg, Zn) Are Brittle",
              "tag": "Crystals",
              "meaning": "Both **FCC** and **HCP** pack spheres to the exact same maximum **74.0%** density ($\\text{CN} = 12$). However, **FCC** has **12** easy slip systems oriented in all directions, whereas **HCP** has only **3** basal slip systems at room temperature.",
              "application": "That is why copper and aluminum (FCC) can be drawn into miles of thin wire without snapping, while zinc or magnesium castings (HCP) crack easily if bent cold.",
              "twist": "Never assume identical APF ($74\\%$) means identical ductility—**FCC** is super ductile, while **HCP** is relatively brittle!"
            },
            {
              "term": "Austenite (FCC) to Martensite (BCT): Diffusionless Quench & Tempering",
              "tag": "Steel Phases",
              "meaning": "Slow cooling lets carbon atoms diffuse out of FCC **austenite** to form layered **pearlite** (ferrite + cementite). Rapid **quenching** freezes carbon in place with **zero atomic diffusion**, shearing the lattice into super-hard, brittle **BCT martensite**.",
              "application": "Toolmakers quench chisels and gears to form martensite, then immediately **temper** them ($250^\\circ\\text{C}\\text{–}650^\\circ\\text{C}$) so they stay razor-hard without snapping like glass on the first impact.",
              "twist": "Watch the exact pair of keywords: **Martensite** = **diffusionless transformation** + **rapid quenching**; **Pearlite** = alternating layers of **ferrite and cementite**."
            },
            {
              "term": "Thermoplastic vs. Thermoset & Sulfur Vulcanization of Rubber",
              "tag": "Polymers",
              "meaning": "**Thermoplastics** (PE, PVC, PP) have unlinked chains that melt and re-harden repeatedly. **Thermosets** (epoxy, Bakelite) have permanent 3D covalent cross-links and cannot be remelted. **Vulcanization** cooks natural rubber with **sulfur** to create cross-links between chains.",
              "application": "Raw tree rubber turns sticky in Manila heat and brittle in the cold; sulfur vulcanization turns it into tough car tires and flexible, weatherproof cable jackets.",
              "twist": "Cross-linking **natural rubber with sulfur** is always **Vulcanization**—do not confuse it with polymerization (joining monomers into chains) or galvanization (zinc coating steel)."
            },
            {
              "term": "Modern Specialty Materials: Nitinol, YBCO, PEEK, PLA, GaAs & Graphite",
              "tag": "Modern Materials",
              "meaning": "Excel Material Science drills highlight six famous specialty materials: **Nitinol** (Ni–Ti **shape-memory** alloy), **YBCO** (high-$T_c$ ceramic **superconductor**), **PEEK & Polyimide** (extreme high-heat polymers), **PLA** (biodegradable **3D-printing** plastic), **GaAs** (direct-band-gap **LED** semiconductor), and **Titanium** (biocompatible **dental/medical implants**).",
              "application": "Power engineers encounter **YBCO** in superconducting fault-current limiters, **Polyimide (Kapton)** tape in high-temperature motor slot insulation, **GaAs/GaN** in LEDs and fast power switches, and **Platinum** as a chemical catalyst.",
              "twist": "Watch the Excel battery question nuance: in real lithium-ion cells, **Graphite** is the standard **anode** (negative electrode during discharge) and lithium metal oxides (like $\\text{LiCoO}_2$) are the cathode—know both the physical reality and standard material pairings!"
            },
            {
              "term": "Microscopy & NDT: SEM vs. TEM vs. X-Ray Diffraction (XRD)",
              "tag": "Testing & Lab",
              "meaning": "**SEM** (Scanning Electron Microscopy) sweeps a focused electron beam across a sample to produce sharp 3D-like **surface** images. **TEM** (Transmission Electron Microscopy) shoots electrons **through** an ultra-thin slice to reveal internal atoms/dislocations. **XRD** bounces X-rays off crystal planes ($n\\lambda = 2d\\sin\\theta$) non-destructively.",
              "application": "Failure analysts use **SEM** to inspect fractured busbar surfaces for fatigue striations and **XRD** (plus ultrasonic/radiographic NDT) to identify crystal phases or hidden flaws without cutting the part apart.",
              "twist": "**SEM = Surface** (both start with **S**!); **TEM = Through** thin internal slices (both start with **T**!)."
            },
            {
              "term": "Curie Temperature, Magnetostriction & Soft Silicon Steel Cores",
              "tag": "Magnetics",
              "meaning": "Heating iron above its **Curie temperature** ($768^\\circ\\text{C}$) scrambles magnetic domains so it turns **paramagnetic**. **Magnetostriction** is the tiny microscopic stretching/shrinking of magnetic steel as AC flux reverses, making power transformers hum at **twice the line frequency** ($120\\text{ Hz}$ on a $60\\text{ Hz}$ grid).",
              "application": "Adding $3\\text{–}4\\%$ **silicon** to electrical steel raises resistivity (cutting eddy currents) and shrinks the hysteresis loop (cutting hysteresis loss), making soft silicon steel the gold standard for transformer laminations.",
              "twist": "Above the Curie temperature, a ferromagnetic material becomes **paramagnetic**—never diamagnetic!"
            },
            {
              "term": "Galvanic Corrosion: Zinc Sacrificial Anode vs. Chromium Passivation",
              "tag": "Corrosion",
              "meaning": "**Galvanizing** coats steel with **Zinc (Zn)**; because zinc is more **anodic** (chemically active) than iron in the galvanic series, zinc corrodes **first** to protect exposed steel even if scratched (**cathodic protection**). **Stainless steel** adds **$\\ge 11\\%$ Chromium (Cr)** to grow a transparent, self-healing $\\text{Cr}_2\\text{O}_3$ shield.",
              "application": "Transmission towers in coastal Philippine provinces use hot-dip galvanized steel and bolted sacrificial zinc/magnesium anodes on underground grounding rods to prevent rust failure.",
              "twist": "A scratch in a **tin** or **copper** coating on steel makes the steel rust **faster** (because steel is more anodic than tin/copper), whereas a scratch in **zinc** still protects the steel!"
            }
          ]
        }
      ]
    }
  ]
});
