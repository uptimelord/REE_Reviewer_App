window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-09-10",
  "subject": "ESAS",
  "code": "ESAS 10–12",
  "title": "EE Laws, Ethics, Safety, Tech 101, Environment & Materials",
  "subtitle": "Plain-English guide to R.A. 7920, PRC BEE Res. 40 & 65 (s. 2024), Res. 07 (s. 2025), BOSH & R.A. 11058, IEEE/IEC/NEMA standards, Technopreneurship 101, Environmental Engineering, Project Management, and Material Science.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS",
  "readMinutes": 30,
  "practiceHash": "#/ESAS/EE%20Laws%2C%20Safety%2C%20Management%20%26%20Material%20Science",
  "intro": "Covers the highest-weight ESAS topics under **PRC BEE Res. No. 40, s. 2024**: EE Laws, the **Revised Code of Ethics (Res. 65, s. 2024)**, **Optional PEE Dry Seal QR Code (Res. 07, s. 2025)**, **BOSH / R.A. 11058 / Electrical Safety & Standards**, **Technopreneurship 101 & Project Management**, **Environmental Science & Engineering**, and **Material Science**. Key terms are paired into real decision scenarios where two similar choices lead to different engineering or legal actions.",
  "sections": [
    {
      "id": "ra-7920-laws",
      "heading": "1. R.A. 7920, PRC Res. 65 Ethics, Res. 07 QR Seal & Energy Laws",
      "lead": "Know who may seal plans, supervise operations, handle ethical dilemmas, and comply with Philippine power and efficiency statutes.",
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
          ],
          "problem": "Under **R.A. 7920**, what are the minimum age, years of PEE practice, and school-separation wait required for a **Board of Electrical Engineering (PRBEE)** member—and who acts as the Board's Executive Officer versus its legal adviser?",
          "answer": "Age **$\\ge 35$**, **$\\ge 10$ years** practice as PEE, **$\\ge 3$ years** away from EE school faculty/admin; **PRC Commissioner** is Executive Officer, and **Secretary of Justice** is legal adviser.",
          "walkthrough": "R.A. 7920 Sec. 3 sets 1 Chairman + 2 Members; Sec. 5 sets natural-born Filipino, 5-year PH residence, age 35+, BSEE + PEE with 10+ years practice, and 3+ years away from school office. Sec. 9 designates the PRC Commissioner as Executive Officer, and Sec. 39 names the Secretary of Justice as legal adviser."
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
          "note": "**Section 14 Exemptions (No License Required):** **Sec. 14(a)** Foreign electrical/commissioning specialists under a PRC Special Permit (**6 months**, renewable for **another 6 months**) paired with **1 Filipino understudy**; **Sec. 14(b)** Students/apprentices working under a licensee, AND operators of a private generating set **$\\le 250\\text{ V}$ AND $\\le 50\\text{ kVA}$** inspected at intervals of **not more than 1 year** by a PEE, REE, or authorized government inspector.",
          "problem": "**Decision Pair (PEE vs. REE vs. RME):** Case A is a $480\\text{ V}$, $560\\text{ kVA}$ warehouse needing an operations supervisor. Case B is a tiny $230\\text{ V}$, $30\\text{ kVA}$ cafe needing electrical layout plans signed for a building permit. Which license grade is the minimum required for each case?",
          "answer": "Case A needs at least a **PEE or REE** (560 kVA exceeds the RME 500 kVA cap even though voltage is under 600 V); Case B requires a **PEE only** (sole plan-sealing authority).",
          "walkthrough": "RME supervision requires BOTH $\\le 600\\text{ V}$ AND $\\le 500\\text{ kVA}$—exceeding either limit disqualifies an RME. Signing and sealing electrical plans under Sec. 26 and Sec. 31(1) belongs strictly to a **PEE** regardless of how small the load is."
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
                "If $G \\ge 70\\%$ but one subject is below $50\\%$, apply **Section 21**: retake ONLY that failed subject (**any number of times** under the verbatim Sec. 21 text; administered under PRC's **2-year** conditional filing window) and score at least **$70\\%$**."
              ],
              "variations": [
                "**Clean Pass:** $G \\ge 70\\%$ and all three subjects $\\ge 50\\%$.",
                "**Conditional / Removal (Sec. 21):** $G \\ge 70\\%$ with one subject $< 50\\%$ $\\to$ retake only the failed subject (**any number of times** in verbatim Sec. 21; **2-year** PRC administrative filing window), needing **$\\ge 70\\%$** to pass.",
                "**Full Fail:** $G < 70\\%$ (even if all subjects are $\\ge 50\\%$) $\\to$ must retake all three subjects.",
                "**Exam Weighting Tip:** Scoring $94\\%$ overall requires pushing the $45\\%$ EE subject and $30\\%$ ESAS subject into the mid-90s."
              ],
              "example": "Examinee A scores Math $= 72\\%$, ESAS $= 74\\%$, EE $= 78\\%$: $G = 0.25(72) + 0.30(74) + 0.45(78) = 18.0 + 22.2 + 35.1 =$ **`75.3%`** (all $\\ge 50\\%$ $\\to$ **PASS**). Examinee B scores Math $= 48\\%$, ESAS $= 78\\%$, EE $= 80\\%$: $G = 0.25(48) + 0.30(78) + 0.45(80) = 12.0 + 23.4 + 36.0 =$ **`71.4%`** ($\\ge 70\\%$, but Math $< 50\\%$ $\\to$ **Conditional removal in Math only**—Sec. 21 allows retaking any number of times under PRC's 2-year filing window, needing $\\ge 70\\%$).",
              "trap": "Do not mix up the **minimum floor per subject (50%)** with the **required passing score on a removal retake (70%)**!",
              "problem": "An REE examinee scores **Math = $76\\%$**, **ESAS = $46\\%$**, and **EE Professional Subjects = $84\\%$**. Compute the weighted general average and state the examinee's status under **R.A. 7920 Secs. 19 & 21**.",
              "answer": "**$70.6\\%$ — Conditional**; retake **ESAS only** (Sec. 21 allows any number of retakes under PRC's 2-yr filing window) and score at least **$70\\%$**.",
              "walkthrough": "$G = 0.25(76) + 0.30(46) + 0.45(84) = 19.0 + 13.8 + 37.8 = 70.6\\%$. Although $G \\ge 70\\%$, ESAS fell below the $50\\%$ subject floor ($46\\%$), triggering conditional removal in ESAS only requiring $\\ge 70\\%$ to pass (verbatim Sec. 21 sets no cap on attempts; PRC applies a 2-year administrative filing window)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Key R.A. 7920 Sections & Code of Ethics Essentials",
          "headers": [
            "Section / Rule",
            "Statutory Provision"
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
              "**Res. 65, s. 2024**",
              "**Revised Code of Ethics** (Sept 27, 2024; repealed Res. 08, s. 2011): 4 Articles — **Art. I** Professional Life, **Art. II** Client & Employer, **Art. III** Fellow Engineers, **Art. IV** Penal Provisions (PRB-OEE sanctions)."
            ]
          ],
          "problem": "After a PRBEE order suspends a practitioner's license, how many days do they have to appeal to the PRC under **Sec. 29**—and if a certificate is revoked, how long must they wait before petitioning for re-issuance under **Sec. 30**?",
          "answer": "**15 days** to appeal to the PRC (Sec. 29); **1 year** wait to petition for re-issuance (Sec. 30).",
          "walkthrough": "Sec. 29 makes Board suspension/revocation orders final unless appealed to the Commission within **15 days** (then appealable to the Court of Appeals). Sec. 30 permits the Board to entertain re-issuance after **1 year** for equity and justice."
        },
        {
          "type": "table",
          "caption": "PRC BEE Res. No. 65, s. 2024 — Revised Code of Ethics (Repeals Res. 08, s. 2011)",
          "headers": [
            "Article (Annex A)",
            "Core & New Provisions for PEEs, REEs & RMEs"
          ],
          "rows": [
            [
              "**Article I: Professional Life** (Secs. 1–8 + 6 new)",
              "1. **Integrity & Honesty** (no cheating, honest technical reports); 2. **Professional Conduct** (due diligence, ensuring safety, QA); 3. **Ethical Decision-Making** (transparency); 4. **Continuous Learning & Mentorship**; 5. **Maintaining Competence**; 6. **Social Media Conduct** (responsible online use; never leak client details or disparage peers)."
            ],
            [
              "**Article II: Client & Employer** (Secs. 1–9 + 6 new)",
              "1. **Non-Disclosure & Confidentiality**; 2. **Plagiarism** (no copying uncredited designs/reports); 3. **Ethical Business Practices** (no bid-rigging/collusion, honest advertising); 4. **Handling Conflicts of Interest** (disclose financial ties in writing, recuse/decline); 5. **Intellectual Property**; 6. **Collaboration & Teamwork**."
            ],
            [
              "**Article III: Fellow Engineers** (Secs. 1–5 + 5 new)",
              "1. **Respect for Diversity & Inclusion**; 2. **Social Responsibility**; 3. **Environmental Responsibility** (sustainable practices); 4. **Professional Accountability & Reporting Unethical Conduct** (report credible misconduct to PRB-OEE); 5. **Global Responsibility**."
            ],
            [
              "**Article IV: Penal Provisions** (Sec. 1)",
              "Violation constitutes **unethical, unprofessional, and dishonorable conduct** subject to disciplinary action by **PRB-OEE**, **without prejudice** to civil, criminal, or administrative liability under other laws."
            ]
          ],
          "note": "**Issuance History:** Approved **Sept 27, 2024** (filed UP Law Center **Nov 5, 2024**). Explicitly **repeals Board Res. No. 08, s. 2011**, which had replaced **BEE Res. No. 22, s. 1995**.",
          "problem": "**Decision Pair (Confidentiality vs. Safety Hazard):** Under **PRC BEE Res. No. 65, s. 2024**, an REE signs a client NDA, then discovers a live substation fire hazard that management refuses to fix. Does Article II confidentiality forbid reporting the hazard—and what if the REE instead posts client panel photos publicly on Facebook?",
          "answer": "Public safety (**Art. I**) overrides NDA silence when an uncorrected hazard threatens life, so refuse sign-off and escalate to authorities. Posting client data publicly on Facebook violates **Art. I Social Media Conduct** and **Art. II Confidentiality**.",
          "walkthrough": "Article II NDA protects lawful business secrets, never an active danger to life/property. Report through proper regulatory/safety channels rather than social media."
        },
        {
          "type": "concept",
          "title": "PRC BEE Res. No. 07, s. 2025 (Optional Dry Seal QR Code) & Res. No. 40, s. 2024 (ESAS TOS)",
          "body": "Two recent PRC BEE resolutions directly reshape modern board exams and PEE plan signing:",
          "bullets": [
            "**PRC BEE Res. No. 07, s. 2025 (May 7, 2025):** Authorizes the **optional** use of a **QR code** as a supplementary feature beside the **mandatory PEE dry seal** (R.A. 7920 Sec. 26 & IRR Rule 2) during a **1-year trial** monitored by IIEE, UPEEP, MAPEE, and LGU OBOs. Place the QR code **adjacent** without obscuring the dry seal; **non-use does NOT affect plan validity**, and a QR code alone **cannot** replace the embossed dry seal.",
            "**PRC BEE Res. No. 40, s. 2024 (May 22, 2024):** Supersedes Res. No. 23, s. 2011 (aligned with CHED CMO No. 88, s. 2017). Inside the **30% ESAS** subject: **H. EE Laws/Codes/Ethics/BOSH/Standards (20%)**, **B. Physics (15%)**, **C. Comp Prog/Microprocessor/Logic (15%)**, **I. Eng Econ (15%)**, **J. Technopreneurship 101 & Project Mgmt (10%)**, and **5% each** for **A. Chemistry** (solar cells, batteries, storage, photosynthesis, renewables), **D. MatSci & EnvSci**, **E. Fluids**, **F. Deformable Bodies**, and **G. Thermodynamics**."
          ],
          "problem": "**Decision Pair (Res. 07, s. 2025):** Plan 1 has a valid PEE signature and embossed dry seal but NO QR code. Plan 2 has a printed QR code linked to a PEE profile but NO embossed dry seal. Under **PRC BEE Res. No. 07, s. 2025**, which plan is legally valid for OBO filing?",
          "answer": "**Plan 1 is valid**; **Plan 2 is invalid**.",
          "walkthrough": "Under **Res. No. 07, s. 2025**, the QR code is strictly optional and supplementary—omitting it never invalidates properly dry-sealed plans. Conversely, the embossed PEE dry seal (R.A. 7920 Sec. 26) remains mandatory and cannot be replaced by a QR code."
        },
        {
          "type": "table",
          "caption": "Philippine Electrical & Energy Statutes (Key Decision Thresholds)",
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
            ],
            [
              "**R.A. 9513** (Dec 16, 2008)",
              "**Renewable Energy Act**",
              "**Net-Metering** ($\\le 100\\text{ kW}$ rooftop export credited at blended generation rate), **GEOP** ($\\ge 100\\text{ kW}$ green supplier choice), **RPS** utility quota, **FiT**."
            ],
            [
              "**R.A. 11361** (Aug 8, 2019)",
              "**Anti-Obstruction of Power Lines Act**",
              "Bans hazardous structures and tall plants inside the **power line corridor**; authorizes utility clearing/pruning."
            ],
            [
              "**R.A. 10912** (July 21, 2016) & **R.A. 8981** (2000)",
              "**CPD Act** & **PRC Modernization Act**",
              "R.A. 10912 mandates **CPD credit units** for PIC renewal; R.A. 8981 modernized PRC (repealing **P.D. 223** of 1973)."
            ]
          ],
          "problem": "**Decision Pair (R.A. 11285 CECO vs. CEM):** Plant X consumes $2.8\\text{ million kWh/yr}$, while Plant Y consumes $4.6\\text{ million kWh/yr}$. Under **R.A. 11285 (EEC Act)**, how is each plant classified and which certified officer must it appoint?",
          "answer": "Plant X is **Type 1** ($0.5\\text{–}4\\text{ M kWh/yr}$) $\\to$ **CECO**; Plant Y is **Type 2** ($>4\\text{ M kWh/yr}$) $\\to$ **CEM** plus periodic energy audits.",
          "walkthrough": "The R.A. 11285 threshold is **$4{,}000{,}000\\text{ kWh/yr}$**: $500\\text{k}\\text{–}4\\text{M kWh/yr}$ = Type 1 (Certified Energy Conservation Officer); above $4\\text{M kWh/yr}$ = Type 2 (Certified Energy Manager)."
        }
      ]
    },
    {
      "id": "safety-management-pert",
      "heading": "2. BOSH, R.A. 11058, Electrical Safety, Standards & PERT/CPM",
      "lead": "Apply R.A. 11058 and electrical safety rules cleanly, match IEEE/IEC/NEMA standards to site hazards, and schedule projects with PERT/CPM.",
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
          ],
          "problem": "**Decision Pair (LOTO vs. Breaker-Off):** While servicing a $480\\text{ V}$ motor starter, Worker A flips the feeder breaker OFF and tapes a warning note on the door. Worker B applies a personal padlock + tag, drains capacitors, and runs a Live–Dead–Live meter check. Why does Worker A's shortcut fail **LOTO**—and what distinguishes a **near-miss incident** from an **accident**?",
          "answer": "Tape does not prevent accidental re-energization or prove dead blades/no backfeed; full LOTO requires **personal lock + tag + Live–Dead–Live check**. A **near-miss incident** causes zero injury/damage, whereas an **accident** causes actual injury or damage.",
          "walkthrough": "Always verify your voltmeter on a known live source, test the isolated busbar dead, then re-test on the known live source (Live–Dead–Live). In Group LOTO, every exposed worker attaches and removes only their own personal padlock on a hasp or lockbox."
        },
        {
          "type": "table",
          "caption": "R.A. 11058 (OSH Law), DOLE D.O. 198-18 & Electrical Safety Rules",
          "headers": [
            "Rule / Hazard",
            "Decision Threshold & Safe Practice"
          ],
          "rows": [
            [
              "**Right to Refuse Unsafe Work (R.A. 11058 Sec. 6)**",
              "**Imminent danger** (immediate risk of death/serious harm, e.g., live HV climb without PPE) $\\to$ worker may **refuse immediately without retaliation or pay loss**. Routine non-imminent hazards follow supervisor/Safety Committee reporting."
            ],
            [
              "**Safety Officers (DOLE D.O. 198-18)**",
              "**All workers:** mandatory **8-h OSH orientation** (free). **SO1:** 8-h OSH + 2-h TOT. **SO2:** 40-h BOSH/COSH. **SO3:** +48-h advanced + 2 yrs exp. **SO4:** +80-h advanced + 4 yrs as SO3."
            ],
            [
              "**Free PPE & Fines (R.A. 11058 Secs. 8, 28)**",
              "Employer/contractor must provide required **PPE 100% free** (no wage deductions). Willful refusal to comply carries administrative fines up to **₱100,000 per day**."
            ],
            [
              "**NFPA 70E Boundaries & Shock Thresholds**",
              "**Arc Flash Boundary:** **$1.2\\text{ cal/cm}^2$** (2nd-degree burn onset; AR PPE required). **Restricted Approach:** shock risk (qualified + insulated PPE). **60 Hz AC body effects:** ~1 mA feel, **10–20 mA** let-go limit, **50–100+ mA** ventricular fibrillation."
            ],
            [
              "**GFCI vs. AFCI vs. Breaker & Step Potential**",
              "**GFCI** trips at **4–6 mA** (protects humans from shock); **AFCI** detects arcing (prevents fires); **breaker** protects wires from overload/SC. Near a downed HV line, **shuffle/hop with feet together** to avoid **step potential**."
            ],
            [
              "**Confined Space & GHS SDS**",
              "Safe atmosphere: **$\\text{O}_2$ = 19.5%–23.5%**, **LEL < 10%**; never enter unequipped to rescue. GHS SDS has **16 sections** and two signal words: **Danger** (worse) vs. **Warning**."
            ]
          ],
          "problem": "**Decision Pair (R.A. 11058 Stop-Work vs. Routine Hazard):** A crew is ordered to work live inside a wet $480\\text{ V}$ switchgear cabinet without insulated gloves or LOTO, while another area has a flickering hallway lamp. Under **R.A. 11058**, which situation justifies immediate work refusal—and can a contractor charge workers for arc-rated PPE?",
          "answer": "The wet live $480\\text{ V}$ task is an **imminent danger** justifying immediate work refusal without retaliation; the flickering lamp is a routine hazard reported through channels. Charging for PPE is **illegal** (PPE must be 100% free).",
          "walkthrough": "R.A. 11058 Sec. 6 empowers workers directly against imminent danger, while Sec. 8 mandates employer-provided PPE at zero cost to workers (and Sec. 28 imposes up to ₱100,000/day for willful non-compliance)."
        },
        {
          "type": "concept",
          "title": "OSH Safety Metrics: Frequency/Severity Rates & Permissible Noise Dose",
          "body": "Two standard DOLE OSHS calculations appear regularly on board exams: injury rates (per million employee-hours) and cumulative shift noise dose.",
          "formulas": [
            {
              "label": "DOLE Rule 1050 Injury Frequency Rate (FR) & Severity Rate (SR)",
              "eq": "\\text{FR} = \\frac{N_{\\text{inj}} \\times 10^6}{H}, \\quad \\text{SR} = \\frac{D_{\\text{lost}} \\times 10^6}{H}",
              "vars": [
                [
                  "$N_{\\text{inj}}$",
                  "number of disabling injuries in the period"
                ],
                [
                  "$D_{\\text{lost}}$",
                  "total workdays lost or charged"
                ],
                [
                  "$H$",
                  "total employee-hours worked ($\\text{workers} \\times \\text{hours/worker}$)"
                ]
              ],
              "steps": [
                "Compute total exposure hours $H = \\text{workers} \\times \\text{hours worked per worker}$.",
                "Multiply disabling injuries by $1{,}000{,}000$ and divide by $H$ for **FR**.",
                "Multiply lost days by $1{,}000{,}000$ and divide by $H$ for **SR**."
              ],
              "variations": [
                "Philippine **DOLE Rule 1050** (ANSI Z16.1) uses **$10^6$ employee-hours**; US OSHA TRIR uses $200{,}000$ hours—check which standard the stem names."
              ],
              "example": "400 workers logging $2{,}000\\text{ h}$ each ($H = 800{,}000\\text{ h}$) with 6 disabling injuries and 160 lost days give $\\text{FR} = 6 \\times 10^6 / 800{,}000 =$ **`7.5`** and $\\text{SR} = 160 \\times 10^6 / 800{,}000 =$ **`200`**.",
              "trap": "Do not substitute US OSHA's $200{,}000$ base when the question specifies DOLE OSHS Rule 1050 ($1{,}000{,}000$ base).",
              "problem": "A plant with **$400$ employees** working **$2{,}000\\text{ h/yr}$** each logs **$6$ disabling injuries** and **$160$ lost workdays**. Compute its DOLE Rule 1050 **FR** and **SR**.",
              "answer": "**$\\text{FR} = 7.5$** and **$\\text{SR} = 200.0$**.",
              "walkthrough": "$H = 400 \\times 2{,}000 = 800{,}000\\text{ h}$. Then $\\text{FR} = 6(10^6)/800{,}000 = 7.5$ and $\\text{SR} = 160(10^6)/800{,}000 = 200.0$."
            },
            {
              "label": "DOLE Rule 1074 Cumulative Noise Dose (5 dBA Exchange Rate)",
              "eq": "D = \\sum \\frac{C_i}{T_i} \\le 1.0 \\quad (90\\text{ dBA} \\to 8\\text{ h},\\; +5\\text{ dBA halves } T)",
              "vars": [
                [
                  "$C_i$",
                  "actual exposure duration at noise level $i$ (hours)"
                ],
                [
                  "$T_i$",
                  "permissible duration at noise level $i$: $90\\text{ dBA}=8\\text{ h},\\; 95=4\\text{ h},\\; 100=2\\text{ h},\\; 105=1\\text{ h}$"
                ],
                [
                  "$D$",
                  "cumulative daily noise dose (must be $\\le 1.0$, or $\\le 100\\%$)"
                ]
              ],
              "steps": [
                "Read permissible time $T_i$ for each sound level using the $+5\\text{ dBA}$ halving rule starting from $90\\text{ dBA} = 8\\text{ h}$.",
                "Divide actual exposure $C_i$ by $T_i$ for every noisy task and sum all fractions.",
                "If $D > 1.0$, exposure exceeds the legal limit even if every single task stayed under its individual cap."
              ],
              "variations": [
                "NIOSH uses a stricter $85\\text{ dBA}$ / $3\\text{ dBA}$ exchange rate, whereas Philippine DOLE OSHS Rule 1074 uses **$90\\text{ dBA}$ / $5\\text{ dBA}$**."
              ],
              "example": "Working $4\\text{ h}$ at $90\\text{ dBA}$, $1\\text{ h}$ at $95\\text{ dBA}$, and $0.5\\text{ h}$ at $100\\text{ dBA}$ gives $D = 4/8 + 1/4 + 0.5/2 = 0.50 + 0.25 + 0.25 =$ **`1.00`** (right at the legal ceiling).",
              "trap": "Always sum the fractions $C_i / T_i$ across the whole shift—never check each sound level in isolation.",
              "problem": "Under **DOLE Rule 1074**, a technician spends **$4\\text{ h}$ at $90\\text{ dBA}$**, **$1\\text{ h}$ at $95\\text{ dBA}$**, and **$0.5\\text{ h}$ at $100\\text{ dBA}$**. Compute the cumulative daily noise dose $D$.",
              "answer": "**$D = 1.00$** ($100\\%$, right at the permissible limit).",
              "walkthrough": "Permissible times are $8\\text{ h}$ ($90\\text{ dBA}$), $4\\text{ h}$ ($95\\text{ dBA}$), and $2\\text{ h}$ ($100\\text{ dBA}$). $D = 4/8 + 1/4 + 0.5/2 = 0.50 + 0.25 + 0.25 = 1.00$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Electrical Standards Reference: IEEE, IEC (IP), NEMA & PEC",
          "headers": [
            "Standard / Rating",
            "Exact Scope & Decision Boundary"
          ],
          "rows": [
            [
              "**IEC 60529 (IP Codes)**",
              "**Digit 1 (0–6):** solids/dust (`6` = dust-tight). **Digit 2 (0–9):** water (`4` = splash, `5` = water jets, `6` = powerful jets, **`7` = temp immersion 1 m/30 min**, `8` = continuous immersion)."
            ],
            [
              "**NEMA 250 Enclosures**",
              "**1** = indoor basic; **3R** = outdoor rainproof; **4** = watertight hose-down; **4X** = watertight + **corrosion-resistant** (coastal/chemical); **7** = indoor Class I gas explosion-proof; **12** = indoor dust/oil drip."
            ],
            [
              "**IEEE / ANSI Power Standards**",
              "**IEEE 80** = Substation grounding safety; **IEEE 519** = Harmonics; **IEEE 1584** = Arc-flash energy calculations; **IEEE C37.2** = Relay device numbers (`27` UV, `50/51` OC, `59` OV, `87` Diff)."
            ],
            [
              "**PEC 2017 & NFPA**",
              "**PEC Part 1** (based on NFPA 70/NEC) = premises wiring inside buildings; **PEC Part 2** (based on NESC) = utility overhead/underground lines; **NFPA 70E** = workplace electrical safety practices."
            ]
          ],
          "problem": "**Decision Pair (NEMA vs. IP Rating):** Specify (1) an IEC IP rating for a flood-prone junction box surviving temporary 1 m immersion versus a washdown box facing hose jets, and (2) a NEMA type for a salty coastal walkway versus an indoor flammable-gas room.",
          "answer": "(1) **IP67** (temp immersion) vs. **IP65** (water jets); (2) **NEMA 4X** (watertight + corrosion-resistant) vs. **NEMA 7** (Class I indoor explosion-proof).",
          "walkthrough": "IP65 covers jets (`5`) while IP67 covers temporary immersion (`7`). NEMA 3R only stops falling rain—coastal salt spray needs the `X` corrosion resistance of **NEMA 4X**, while flammable gases require **NEMA 7**."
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
          ],
          "problem": "Replacing a noisy $230\\text{ V}$ open relay with an enclosed $24\\text{ V}$ interlocked control cabinet combines which tiers of the **Hierarchy of Controls**—and why does **PPE** always rank last?",
          "answer": "**Substitution** (safer 24 V voltage) + **Engineering Control** (physical enclosure/interlock); **PPE** ranks last because the hazard stays active and fails if worn improperly or damaged.",
          "walkthrough": "Follow E-S-E-A-P from most to least effective: Elimination > Substitution > Engineering > Administrative > PPE. Interlocks physically isolate people (Engineering), while warning signs rely on behavior (Administrative)."
        },
        {
          "type": "table",
          "caption": "The Five Fire Classes (Focus on Class C for Energized Gear)",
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
          ],
          "problem": "**Decision Pair (Fire Classes):** Why is pressurized water dangerous on **both** an energized $480\\text{ V}$ MCC fire and a burning magnesium metal fire—and what extinguishing agent fits each?",
          "answer": "Water conducts electricity on energized **Class C** gear (use **$\\text{CO}_2$** or dry chemical) and reacts explosively with burning **Class D** metals (use **Class D dry powder**).",
          "walkthrough": "Match fuel to agent: Class A (wood/paper -> water), Class B (flammable liquids -> foam/$\\text{CO}_2$/dry chem), Class C (live electrical -> non-conductive $\\text{CO}_2$/clean agent/dry chem), Class D (combustible metals -> Class D dry powder), Class K (cooking oil -> wet chemical)."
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
          ],
          "problem": "A supervisor tracks weekly substation cable-pulling progress against baseline milestones and reassigns technicians to close a 10% delay. Which **POLC** function is this—and how does a **Matrix** structure differ from a **Functional** structure?",
          "answer": "**Controlling** (measure $\\to$ compare to plan $\\to$ correct). A **Matrix** organization uses dual reporting (both functional head and project manager), whereas **Functional** reports to one department boss.",
          "walkthrough": "Planning sets targets beforehand; Controlling checks live results and fixes gaps. Also watch **Herzberg's Two-Factor Theory**: pay/conditions are **Hygiene factors** (prevent dissatisfaction), whereas achievement/recognition are **Motivators**."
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
              "trap": "Never take a plain average $(t_o + t_m + t_p)/3$! PERT always weights $t_m$ four times and divides by **6**.",
              "problem": "An outdoor transformer rigging task has optimistic $t_o = 3\\text{ d}$, most likely $t_m = 6\\text{ d}$, and pessimistic $t_p = 15\\text{ d}$. Find its PERT expected time $t_e$.",
              "answer": "**$7.0\\text{ days}$**",
              "walkthrough": "$t_e = (3 + 4(6) + 15) / 6 = 42 / 6 = 7.0\\text{ days}$."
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
              "trap": "NEVER add standard deviations directly ($1 + 2 + 2 = 5$ is WRONG!). Always **square, add, then take the square root**.",
              "problem": "Three sequential critical-path activities have $(t_o, t_p)$ spreads of $(6, 12)$, $(8, 20)$, and $(4, 16)$ days. Compute the critical-path variance and standard deviation $\\sigma_{\\text{path}}$.",
              "answer": "$\\sigma_{\\text{path}}^2 = 9\\text{ d}^2$, **$\\sigma_{\\text{path}} = 3.0\\text{ days}$**.",
              "walkthrough": "Individual $\\sigma_i = (t_p - t_o)/6$ are $1, 2, 2$. Sum **variances**: $1^2 + 2^2 + 2^2 = 9 \\implies \\sigma_{\\text{path}} = \\sqrt{9} = 3.0\\text{ d}$ (never add $1+2+2=5$!)."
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
              "example": "With $T_E = 24\\text{ d}$ and $\\sigma_{\\text{path}} = 3.0\\text{ d}$, what is the $Z$-score for a deadline $T_S = 27\\text{ d}$? $Z = (27 - 24)/3.0 =$ **`+1.00`** ($\\approx 84.1\\%$ chance of finishing on time).",
              "problem": "A critical path has expected duration $T_E = 26\\text{ days}$ and $\\sigma_{\\text{path}} = 2.0\\text{ days}$. Find the $Z$-score and approximate probability of finishing within $T_S = 30\\text{ days}$.",
              "answer": "**$Z = +2.00$** ($\\approx 97.7\\%$ probability).",
              "walkthrough": "$Z = (30 - 26) / 2.0 = +2.00$. By the standard normal curve, $Z = +2.0$ leaves only $\\approx 2.3\\%$ in the upper tail, giving $\\approx 97.7\\%$ on-time probability."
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
              "trap": "Students often think the critical path is the \"shortest\" path—WRONG! It is always the **LONGEST** path because the whole project cannot finish until the slowest chain finishes.",
              "problem": "In a two-path network, Path 1 takes $18\\text{ days}$ and parallel Path 2 takes $13\\text{ days}$. Which path is critical, and how much slack does an activity on Path 2 have?",
              "answer": "**Path 1** is critical (slack $= 0$); Path 2 activities have **$5\\text{ days}$ of slack**.",
              "walkthrough": "The critical path is always the **longest** path ($18\\text{ d}$). Parallel Path 2 can slip by $18 - 13 = 5\\text{ days}$ before delaying project completion."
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
              "trap": "NEVER crash a non-critical activity—even if it is cheaper per day, shortening a path that already has slack does **zero** to speed up the project!",
              "problem": "Critical Activity K normally takes $12\\text{ days}$ at ₱54,000 and can be crashed to $9\\text{ days}$ for ₱84,000. Compute its crash cost slope per day saved.",
              "answer": "**₱10,000/day**.",
              "walkthrough": "$\\text{Slope} = (84{,}000 - 54{,}000)/(12 - 9) = 30{,}000 / 3 = \\text{₱}10{,}000/\\text{day}$. Always crash the cheapest activity strictly **on the critical path**."
            }
          ]
        }
      ]
    },
    {
      "id": "technopreneurship-101",
      "heading": "3. Technopreneurship 101 & Project Control (PRC 2024-40 Section J)",
      "lead": "Technopreneurship pairs engineering innovation with validated customer demand, intellectual property strategy, and lean financial discipline.",
      "blocks": [
        {
          "type": "table",
          "caption": "Intellectual Property Decision Pairs (R.A. 8293 — IP Code of the Philippines)",
          "headers": [
            "IP Instrument",
            "What It Protects",
            "Term & Key Trade-Off"
          ],
          "rows": [
            [
              "**Invention Patent**",
              "New, inventive, industrially applicable technical product or process (e.g., novel breaker topology).",
              "**20 years** from filing (non-renewable). Requires **public technical disclosure**."
            ],
            [
              "**Utility Model** ('Petty Patent')",
              "New, practical technical improvement **without** requiring a high inventive step.",
              "**7 years** from filing (non-renewable); faster and cheaper than a full patent."
            ],
            [
              "**Industrial Design**",
              "Ornamental or aesthetic shape/appearance of a product (non-functional look).",
              "**5 years**, renewable twice (max **15 years**)."
            ],
            [
              "**Trademark**",
              "Distinctive brand name, logo, or slogan identifying commercial origin.",
              "**10 years**, **indefinitely renewable** with ongoing commercial use."
            ],
            [
              "**Copyright**",
              "Original literary/artistic expression, including **software source code** & manuals.",
              "**Author's lifetime + 50 years** (protects expression, not underlying physics ideas)."
            ],
            [
              "**Trade Secret**",
              "Confidential back-end formula, algorithm, or process invisible to buyers.",
              "**Indefinite** as long as kept secret (no public disclosure; lost if independently reverse-engineered)."
            ]
          ],
          "problem": "**Decision Pair (Patent vs. Trademark vs. Copyright vs. Trade Secret):** An EE startup builds (a) a novel solid-state breaker circuit, (b) its C firmware code, (c) its company logo, and (d) a private server-side fault-prediction algorithm never exposed to clients. Match each asset to the best **R.A. 8293** IP protection.",
          "answer": "(a) **Invention Patent** (20 yr); (b) **Copyright** (life + 50 yr); (c) **Trademark** (10 yr, renewable); (d) **Trade Secret** (indefinite if kept confidential).",
          "walkthrough": "Patents force public disclosure, making Trade Secret better for private back-end algorithms that cannot be reverse-engineered. Exposed novel hardware needs a Patent (or 7-year Utility Model for incremental improvements), source code uses Copyright, and brand identity uses Trademark."
        },
        {
          "type": "concept",
          "title": "Design Thinking, Lean Startup (MVP & Pivot) & Business Model Canvas",
          "body": "Modern technopreneurship validates the **customer problem** before spending capital on mass production:",
          "bullets": [
            "**Design Thinking (5 Stages — E-D-I-P-T):** **Empathize** (observe/interview users) $\\to$ **Define** (sharp problem statement) $\\to$ **Ideate** (brainstorm solutions) $\\to$ **Prototype** (cheap mockups) $\\to$ **Test** (iterate with users).",
            "**Lean Startup (Build–Measure–Learn):** Launch a **Minimum Viable Product (MVP)**—the smallest functional version that tests your riskiest assumption—measure real user behavior, then **Pivot** (structured strategic shift) or **Persevere** (stay the course).",
            "**Business Model Canvas (Osterwalder's 9 Blocks):** Customer Segments, **Value Propositions** (pain solved), **Channels** (delivery/sales paths), Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, and Cost Structure."
          ],
          "problem": "In Lean Startup and Design Thinking, why do founders build a **Minimum Viable Product (MVP)** after **Empathize & Define** rather than jumping straight to full commercial manufacturing?",
          "answer": "To test the riskiest customer-value hypothesis quickly with minimum cash burn, generating validated learning to **Pivot** or **Persevere** before committing manufacturing capital.",
          "walkthrough": "Jumping straight from idea to factory tooling risks building an over-engineered product nobody wants. Empathize + Define locks in the real pain point, and an MVP tests real willingness to pay."
        },
        {
          "type": "table",
          "caption": "Startup Financing (Debt vs. Equity) & PH Business Registration",
          "headers": [
            "Option",
            "Ownership & Liability Trade-Off"
          ],
          "rows": [
            [
              "**Bootstrapping**",
              "Funded by personal savings & early revenue: **0% dilution**, **0 debt**, slower scaling."
            ],
            [
              "**Debt (Bank Loan)**",
              "**Preserves 100% equity**, but requires **fixed principal + interest payments** even during lean months."
            ],
            [
              "**Equity (Angel / VC)**",
              "**No fixed debt payments** plus mentorship/network, but **dilutes founder equity** and adds investor governance."
            ],
            [
              "**DTI Sole Proprietorship**",
              "Fast/simple registration, but **unlimited personal liability** (personal assets exposed to business debts)."
            ],
            [
              "**SEC One Person Corp (OPC, R.A. 11232)**",
              "Single stockholder gets **separate legal personality** and **limited liability** (note: EE plan sealing still belongs strictly to individual licensed PEEs under R.A. 7920 Sec. 35)."
            ]
          ],
          "problem": "**Decision Pair (DTI Sole Prop vs. SEC OPC & Debt vs. VC):** A solo hardware founder wants personal assets shielded from company debts AND wants growth capital without monthly loan repayments. Which Philippine legal form and funding type fit?",
          "answer": "**SEC One Person Corporation (OPC)** under R.A. 11232 (limited liability) and **Equity financing (Angel/VC)** (trades ownership stake for cash with no fixed loan repayments).",
          "walkthrough": "DTI Sole Proprietorship leaves personal assets exposed; debt financing imposes fixed repayments regardless of monthly revenue."
        },
        {
          "type": "concept",
          "title": "Startup Unit Economics, Runway, Equity Valuation & Earned Value (EVM)",
          "body": "Technopreneurs and project managers track four concise financial and control equations:",
          "formulas": [
            {
              "label": "Customer Acquisition Cost (CAC) & Lifetime Value (LTV)",
              "eq": "\\begin{aligned}\\text{CAC} &= \\frac{\\text{Sales} + \\text{Marketing}}{N_{\\text{new}}} \\\\ \\text{LTV} &= \\text{ARPU} \\times \\text{GM} \\times L_{\\text{mo}}\\end{aligned}",
              "vars": [
                [
                  "$N_{\\text{new}}$",
                  "number of new paying customers acquired in the period"
                ],
                [
                  "$\\text{ARPU}$",
                  "average revenue per user per month"
                ],
                [
                  "$\\text{GM}$",
                  "gross margin fraction (e.g., $0.75$ for $75\\%$)"
                ],
                [
                  "$L_{\\text{mo}}$",
                  "average customer lifetime in months"
                ]
              ],
              "steps": [
                "Sum BOTH sales and marketing expenses, then divide by new customers acquired to find **CAC**.",
                "Multiply monthly revenue per user by **gross margin** and average lifetime months to find **LTV**.",
                "Check ratio $\\text{LTV} / \\text{CAC}$ (healthy recurring ventures generally target $\\ge 3.0$)."
              ],
              "variations": [
                "**CAC Payback Period:** $\\text{CAC} / (\\text{ARPU} \\times \\text{GM})$ months to recover acquisition spend."
              ],
              "example": "Spending ₱150,000 to win 30 clients gives $\\text{CAC} = \\text{₱}5{,}000$. At ₱2,000/mo, $75\\%$ gross margin, and 16-month lifetime, $\\text{LTV} = 2{,}000(0.75)(16) =$ **`₱24,000`** ($\\text{LTV:CAC} = 4.8$).",
              "trap": "Always include **gross margin** inside LTV—using gross revenue overstates how much cash each customer actually contributes.",
              "problem": "A startup spends **₱150,000** on sales and marketing to acquire **$30$ clients** paying **₱2,000/month** at **$75\\%$ gross margin** for **$16\\text{ months}$**. Compute **CAC**, **LTV**, and **LTV:CAC**.",
              "answer": "**$\\text{CAC} = \\text{₱}5{,}000$**, **$\\text{LTV} = \\text{₱}24{,}000$**, **$\\text{LTV:CAC} = 4.8$**.",
              "walkthrough": "$\\text{CAC} = 150{,}000/30 = \\text{₱}5{,}000$; $\\text{LTV} = 2{,}000(0.75)(16) = \\text{₱}24{,}000$; $\\text{LTV:CAC} = 24{,}000/5{,}000 = 4.8$."
            },
            {
              "label": "Cash Runway (Net Burn) & Post-Money Equity Stake",
              "eq": "\\text{Runway} = \\frac{\\text{Cash}}{\\text{Expenses} - \\text{Revenue}}, \\quad \\%\\text{Equity} = \\frac{I}{V_{\\text{pre}} + I}",
              "vars": [
                [
                  "$\\text{Expenses} - \\text{Revenue}$",
                  "monthly **net burn rate** (cash lost per month)"
                ],
                [
                  "$I$",
                  "new investor cash injected in the round"
                ],
                [
                  "$V_{\\text{pre}} + I$",
                  "**post-money valuation** ($V_{\\text{post}}$)"
                ]
              ],
              "steps": [
                "Subtract monthly cash revenue from monthly operating expenses to get **Net Burn**.",
                "Divide current cash balance by Net Burn for **Runway** (months).",
                "Add investment $I$ to pre-money valuation $V_{\\text{pre}}$ to get $V_{\\text{post}}$, then compute $I / V_{\\text{post}}$."
              ],
              "variations": [
                "If a startup is pre-revenue, Net Burn equals Gross Burn (total monthly spend)."
              ],
              "example": "With ₱4.5M cash, ₱500k/mo spend, and ₱200k/mo revenue, net burn $= \\text{₱}300\\text{k/mo}$ so runway $= 4.5/0.3 =$ **`15 months`**. Raising ₱3M at ₱12M pre-money gives $V_{\\text{post}} = \\text{₱}15\\text{M}$ and investor equity $= 3/15 =$ **`20%`**.",
              "trap": "Never divide investment $I$ by **pre-money** valuation ($3/12 = 25\\%$ is wrong)—ownership is always a fraction of **post-money** ($V_{\\text{pre}} + I$)!",
              "problem": "A startup has **₱4.5M cash**, spends **₱500k/mo**, earns **₱200k/mo**, and raises **₱3M** at a **₱12M pre-money valuation**. Find its **cash runway** and the new investors' **equity stake**.",
              "answer": "**$15\\text{ months}$** runway and **$20.0\\%$** investor equity.",
              "walkthrough": "Net burn $= 500\\text{k} - 200\\text{k} = 300\\text{k/mo} \\implies 4{,}500\\text{k}/300\\text{k} = 15\\text{ mo}$. Post-money $= 12\\text{M} + 3\\text{M} = 15\\text{M} \\implies 3/15 = 20.0\\%$."
            },
            {
              "label": "Earned Value Management (CPI, SPI & Typical EAC)",
              "eq": "\\begin{aligned}\\text{CPI} &= \\frac{\\text{EV}}{\\text{AC}}, \\quad \\text{SPI} = \\frac{\\text{EV}}{\\text{PV}} \\\\ \\text{EAC} &= \\frac{\\text{BAC}}{\\text{CPI}}\\end{aligned}",
              "vars": [
                [
                  "$\\text{EV}$",
                  "Earned Value (budgeted value of work actually completed)"
                ],
                [
                  "$\\text{AC}$",
                  "Actual Cost spent so far"
                ],
                [
                  "$\\text{PV}$",
                  "Planned Value scheduled to be finished by today"
                ],
                [
                  "$\\text{BAC}$",
                  "Budget at Completion (total baseline budget)"
                ]
              ],
              "steps": [
                "Put **EV** in the numerator for both CPI (divide by AC) and SPI (divide by PV).",
                "Interpret cleanly: **$< 1.0$** is unfavorable (over budget / behind schedule); **$> 1.0$** is favorable.",
                "Forecast final cost at current efficiency using $\\text{EAC} = \\text{BAC} / \\text{CPI}$."
              ],
              "variations": [
                "Variances also start with EV: Cost Variance $CV = EV - AC$, Schedule Variance $SV = EV - PV$ (negative = unfavorable)."
              ],
              "example": "At midpoint of a $\\text{BAC} = \\text{₱}2.0\\text{M}$ project, $\\text{PV} = \\text{₱}1.0\\text{M}$, $\\text{EV} = \\text{₱}0.9\\text{M}$, $\\text{AC} = \\text{₱}1.0\\text{M}$: $\\text{CPI} = 0.90$, $\\text{SPI} = 0.90$ (over budget & behind schedule), $\\text{EAC} = 2.0\\text{M}/0.90 =$ **`₱2.22M`**.",
              "trap": "Comparing AC directly to PV misses actual progress—spending what you planned while delivering less work means **over budget** ($\\text{CPI} < 1$)!",
              "problem": "A **$\\text{BAC} = \\text{₱}2.0\\text{M}$** project reports **$\\text{PV} = \\text{₱}1.0\\text{M}$**, **$\\text{EV} = \\text{₱}0.9\\text{M}$**, and **$\\text{AC} = \\text{₱}1.0\\text{M}$**. Compute **CPI**, **SPI**, status, and **EAC**.",
              "answer": "**$\\text{CPI} = 0.90$**, **$\\text{SPI} = 0.90$** (over budget & behind schedule), **$\\text{EAC} \\approx \\text{₱}2.22\\text{M}$**.",
              "walkthrough": "$\\text{CPI} = 0.9/1.0 = 0.90 < 1$ (over budget); $\\text{SPI} = 0.9/1.0 = 0.90 < 1$ (behind schedule); $\\text{EAC} = 2.0\\text{M}/0.90 = \\text{₱}2{,}222{,}222$."
            }
          ]
        }
      ]
    },
    {
      "id": "environmental-sci-eng",
      "heading": "4. Environmental Science & Engineering (PRC 2024-40 Section D)",
      "lead": "Match Philippine environmental laws to real industrial wastes, distinguish BOD from COD, and select air and water pollution controls.",
      "blocks": [
        {
          "type": "table",
          "caption": "Philippine Environmental Statutes & DENR-EMB Permits",
          "headers": [
            "Law / Decree",
            "Official Scope & Electrical-Plant Examples"
          ],
          "rows": [
            [
              "**R.A. 8749** (1999)",
              "**Philippine Clean Air Act:** Ambient air standards, vehicle/stack emissions, sulfur fuel caps, ban on waste incineration."
            ],
            [
              "**R.A. 9275** (2004)",
              "**Philippine Clean Water Act:** Surface/groundwater protection, wastewater discharge permits, BOD/effluent standards."
            ],
            [
              "**R.A. 9003** (2000)",
              "**Ecological Solid Waste Management Act:** Source segregation, Material Recovery Facilities (MRFs), sanitary landfills, closure of open dumpsites."
            ],
            [
              "**R.A. 6969** (1990)",
              "**Toxic Substances & Hazardous/Nuclear Wastes Act:** Strictly regulates **PCB transformer oils**, **mercury lamps**, **spent lead-acid batteries**, and e-waste via manifests & accredited **TSD** facilities."
            ],
            [
              "**P.D. 1586** (1978)",
              "**Philippine EIS System:** **ECC** (Environmental Compliance Certificate) mandatory for Environmentally Critical Projects/Areas (e.g., power plants); **CNC** (Certificate of Non-Coverage) for low-impact non-covered projects."
            ]
          ],
          "problem": "**Decision Pair (R.A. 6969 vs. R.A. 9003 & ECC vs. CNC):** A substation disposes of old PCB-filled transformer oil and fluorescent lamps, while planning a new $150\\text{ MW}$ power plant versus a small office repainting. Which laws and DENR-EMB certificates apply?",
          "answer": "PCB oil and mercury lamps fall under **R.A. 6969** (accredited TSD, never municipal R.A. 9003 trash). Under **P.D. 1586**, the $150\\text{ MW}$ plant needs an **ECC**, while the small office qualifies for a **CNC**.",
          "walkthrough": "Keep the four big R.A. numbers locked in: **6969** = Toxics/Hazardous, **8749** = Air, **9003** = Solid Waste, **9275** = Water."
        },
        {
          "type": "table",
          "caption": "Water Quality (BOD vs. COD), Wastewater Stages & Atmospheric Controls",
          "headers": [
            "Domain / Pair",
            "Exact Distinction & Engineering Rule"
          ],
          "rows": [
            [
              "**$\\text{BOD}_5$ vs. COD**",
              "**$\\text{BOD}_5$** (5 days, $20^\\circ\\text{C}$) = oxygen microbes use on **biodegradable** organics. **COD** (~2 h, chemical dichromate) = oxidizes **biodegradable + non-biodegradable** organics $\\implies$ **$\\text{COD} \\ge \\text{BOD}_5$** always! Low $\\text{BOD}/\\text{COD} < 0.3$ = hard to biodegrade."
            ],
            [
              "**Wastewater Treatment**",
              "**Primary** = physical screening/settling (suspended solids); **Secondary** = biological activated sludge/trickling filters (dissolved BOD); **Tertiary** = advanced N/P nutrient removal & disinfection."
            ],
            [
              "**Eutrophication**",
              "Excess **N and P** runoff $\\to$ algal bloom $\\to$ algae die $\\to$ **aerobic bacteria decompose dead algae**, stripping dissolved oxygen (**hypoxia**) and killing fish."
            ],
            [
              "**Ozone Hole vs. Global Warming**",
              "**Ozone Depletion:** **CFCs** destroy stratospheric $\\text{O}_3$ letting **UV-B** through (**Montreal Protocol**). **Greenhouse Effect:** **$\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}, \\text{SF}_6$** trap outgoing **IR** heat (**Kyoto/Paris**). Switchgear **$\\text{SF}_6$** has $\\text{GWP}_{100} \\approx 23{,}500$."
            ],
            [
              "**Stack Controls & Ecology**",
              "**ESP / Baghouse** = fine particulate fly ash; **FGD Wet Scrubber** = $\\text{SO}_2$; **SCR** = $\\text{NO}_x$. **Tropospheric $\\text{O}_3$** = secondary smog pollutant. **Bioaccumulation** = one organism over time; **Biomagnification** = concentrates UP trophic levels."
            ]
          ],
          "problem": "**Decision Pair (BOD vs. COD & Stack Control):** Why must $\\text{COD} \\ge \\text{BOD}_5$ for any effluent sample, and why does a coal plant install an **Electrostatic Precipitator (ESP)** separately from a **Wet Limestone Scrubber (FGD)**?",
          "answer": "COD oxidizes both biodegradable and refractory organics chemically (whereas BOD measures biodegradable organics only). An **ESP** captures solid **fly ash particulates**, while **FGD** chemically scrubs acidic **$\\text{SO}_2$ gas**.",
          "walkthrough": "Never mix particulate control (ESP/baghouse) with acid-gas scrubbing (FGD for $\\text{SO}_2$, SCR for $\\text{NO}_x$), and remember living algae produce $\\text{O}_2$—it is microbial decomposition of dead algae that causes hypoxia."
        },
        {
          "type": "concept",
          "title": "Quantitative Environmental Checks: $\\text{BOD}_5$ Dilution & $\\text{CO}_2\\text{e}$ Emissions",
          "body": "Two quick formulas let you check wastewater strength and greenhouse-gas equivalence directly:",
          "formulas": [
            {
              "label": "Unseeded $\\text{BOD}_5$ Dilution Formula",
              "eq": "\\text{BOD}_5 = \\frac{\\text{DO}_i - \\text{DO}_f}{P}, \\quad P = \\frac{V_{\\text{sample}}}{V_{\\text{bottle}}}",
              "vars": [
                [
                  "$\\text{DO}_i, \\text{DO}_f$",
                  "initial and 5-day final dissolved oxygen ($\\text{mg/L}$ at $20^\\circ\\text{C}$)"
                ],
                [
                  "$P$",
                  "decimal sample dilution fraction (standard bottle $V_{\\text{bottle}} = 300\\text{ mL}$)"
                ]
              ],
              "steps": [
                "Compute $P = V_{\\text{sample}} / 300\\text{ mL}$.",
                "Subtract final DO from initial DO ($\\Delta\\text{DO} = \\text{DO}_i - \\text{DO}_f$, valid when $\\Delta\\text{DO} \\ge 2\\text{ mg/L}$ and $\\text{DO}_f \\ge 1\\text{ mg/L}$).",
                "Divide $\\Delta\\text{DO}$ by $P$ to scale back to undiluted wastewater $\\text{BOD}_5$."
              ],
              "variations": [
                "If given dilution factor $DF = 1/P$ (e.g., $30\\times$), simply multiply $\\Delta\\text{DO} \\times DF$."
              ],
              "example": "Diluting $10\\text{ mL}$ wastewater to $300\\text{ mL}$ ($P = 1/30$) with $\\text{DO}_i = 8.8\\text{ mg/L}$ and $\\text{DO}_f = 2.8\\text{ mg/L}$ gives $\\text{BOD}_5 = (8.8 - 2.8)/(10/300) = 6.0 \\times 30 =$ **`180 mg/L`**.",
              "trap": "Never multiply by $P$ instead of dividing—diluting the sample makes the bottle DO drop smaller, so dividing by $P$ restores true strength.",
              "problem": "A $10\\text{ mL}$ wastewater sample is diluted in a standard $300\\text{ mL}$ BOD bottle. If $\\text{DO}_i = 8.8\\text{ mg/L}$ and $\\text{DO}_f = 2.8\\text{ mg/L}$ after 5 days at $20^\\circ\\text{C}$, find $\\text{BOD}_5$.",
              "answer": "**$180\\text{ mg/L}$**.",
              "walkthrough": "$P = 10 / 300 = 1/30$. $\\text{BOD}_5 = (8.8 - 2.8) / (1/30) = 6.0 \\times 30 = 180\\text{ mg/L}$."
            },
            {
              "label": "Greenhouse Gas Equivalence ($\\text{CO}_2\\text{e}$)",
              "eq": "m_{\\text{CO}_2\\text{e}} = m_{\\text{gas}} \\times \\text{GWP}_{100}",
              "vars": [
                [
                  "$m_{\\text{gas}}$",
                  "mass of emitted gas (kg)"
                ],
                [
                  "$\\text{GWP}_{100}$",
                  "100-year Global Warming Potential ($\\text{CO}_2 = 1$, $\\text{SF}_6 \\approx 23{,}500$)"
                ],
                [
                  "$m_{\\text{CO}_2\\text{e}}$",
                  "equivalent $\\text{CO}_2$ mass (divide kg by $1{,}000$ for **metric tons**)"
                ]
              ],
              "steps": [
                "Multiply leaked gas mass (kg) by its $\\text{GWP}_{100}$.",
                "Divide by $1{,}000$ to convert $\\text{kg CO}_2\\text{e}$ into **metric tons (tonnes) $\\text{CO}_2\\text{e}$**."
              ],
              "variations": [
                "For avoided grid emissions from solar PV: multiply annual solar kWh by the grid emission factor (e.g., $\\sim 0.7\\text{ kg CO}_2/\\text{kWh}$)."
              ],
              "example": "A $1.8\\text{ kg}$ leak of $\\text{SF}_6$ ($\\text{GWP}_{100} = 23{,}500$) equals $1.8 \\times 23{,}500 = 42{,}300\\text{ kg} =$ **`42.3 metric tons CO2e`**.",
              "trap": "Always check whether the question asks for **kg** or **metric tons** (divide kg by $1{,}000$!).",
              "problem": "A high-voltage circuit breaker leaks **$1.8\\text{ kg}$ of $\\text{SF}_6$** ($\\text{GWP}_{100} = 23{,}500$). Express this emission in **metric tons of $\\text{CO}_2\\text{e}$**.",
              "answer": "**$42.3\\text{ metric tons CO}_2\\text{e}$**.",
              "walkthrough": "$1.8 \\times 23{,}500 = 42{,}300\\text{ kg CO}_2\\text{e}$; dividing by $1{,}000\\text{ kg/tonne}$ gives $42.3\\text{ metric tons CO}_2\\text{e}$."
            }
          ]
        }
      ]
    },
    {
      "id": "bonding-crystals",
      "heading": "5. Material Science: Atomic Bonding & Crystal Structures",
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
          "note": "**Crystalline vs. Amorphous Solids:** **Crystals** (metals, quartz, diamond) have long-range 3D repeating order, a **sharp melting point**, and direction-dependent (**anisotropic**) single-crystal properties. **Amorphous** solids (glass, many plastics) lack long-range order, soften over a **range of temperatures**, and are **isotropic** (uniform in all directions). Forming an amorphous metal requires **extremely rapid cooling**.",
          "problem": "Why are **metals** malleable and electrically conductive while **ionic ceramics** (like NaCl or porcelain insulators) are brittle and insulating in the solid state?",
          "answer": "Metals have **non-directional** metallic bonds with mobile free electrons; ionic solids have **localized electrons** and rigid opposite-charge lattices that repel and cleave when planes slip.",
          "walkthrough": "Metallic cations slide past each other inside a shared electron cloud without shattering, whereas shifting an ionic crystal aligns like charges (+/+ and -/-) causing brittle fracture."
        },
        {
          "type": "table",
          "caption": "Crystal Structure Comparison (SC, BCC, FCC, HCP)",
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
          "note": "Board shortcut: **FCC** and **HCP** tie for the highest possible packing density of identical spheres (**74.0%**, $\\text{CN}=12$), leaving $26.0\\%$ empty void space.",
          "problem": "Compare **BCC** (room-temp $\\alpha$-Fe) versus **FCC** (Cu, Al): state the atoms per unit cell $n$, coordination number CN, and Atomic Packing Factor (APF) for each.",
          "answer": "**BCC:** $n=2$, $\\text{CN}=8$, $\\text{APF}=68\\%$; **FCC:** $n=4$, $\\text{CN}=12$, $\\text{APF}=74\\%$.",
          "walkthrough": "FCC and HCP share the densest hard-sphere packing ($74\\%$, $\\text{CN}=12$), leaving $26\\%$ void space; BCC packs to $68\\%$ ($32\\%$ void space)."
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
              "trap": "Do not swap $\\sqrt{2}$ and $\\sqrt{3}$! A **2D face** diagonal uses $\\sqrt{2}$ (FCC); a **3D body** diagonal uses $\\sqrt{3}$ (BCC).",
              "problem": "Pure aluminum has an **FCC** crystal lattice with atomic radius $R = 0.143\\text{ nm}$. Find its cubic lattice edge length $a$.",
              "answer": "**$a = 0.404\\text{ nm}$**.",
              "walkthrough": "In FCC, atoms touch along the face diagonal ($a\\sqrt{2} = 4R$): $a = 4(0.143)/\\sqrt{2} = 0.4045\\text{ nm}$."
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
              "example": "For BCC ($n = 2$, $a = 4R/\\sqrt{3}$): $V_c = 64R^3/(3\\sqrt{3})$, so $\\text{APF} = [2(4/3)\\pi R^3] / [64R^3/(3\\sqrt{3})] = \\pi\\sqrt{3}/8 =$ **`0.680` (68.0%)**.",
              "problem": "Compute the **Atomic Packing Factor (APF)** and **void percentage** of a **BCC** unit cell ($n = 2$, $a = 4R/\\sqrt{3}$).",
              "answer": "**$\\text{APF} = 68.0\\%$** ($0.680$); **void space $= 32.0\\%$**.",
              "walkthrough": "$\\text{APF} = [2 \\cdot \\frac{4}{3}\\pi R^3] / (4R/\\sqrt{3})^3 = \\pi\\sqrt{3}/8 \\approx 0.6802$; void space $= 100\\% - 68.0\\% = 32.0\\%$."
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
              "trap": "Forgetting to convert nm to cm before cubing throws your answer off by $(10^7)^3 = 10^{21}$!",
              "problem": "Pure copper (FCC, $n = 4$, $A = 63.55\\text{ g/mol}$) has lattice constant $a = 0.3615\\text{ nm}$. Compute its theoretical density $\\rho$ ($N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$).",
              "answer": "**$8.94\\text{ g/cm}^3$**.",
              "walkthrough": "Convert $a = 3.615 \\times 10^{-8}\\text{ cm}$, $V_c = a^3 = 4.724 \\times 10^{-23}\\text{ cm}^3$, then $\\rho = 4(63.55)/(4.724 \\times 10^{-23} \\times 6.022 \\times 10^{23}) = 8.94\\text{ g/cm}^3$."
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
              "trap": "XRD charts almost always plot **$2\\theta$** on the horizontal axis—plugging $2\\theta$ straight into $\\sin\\theta$ is the classic exam trap!",
              "problem": "First-order ($n = 1$) X-rays of wavelength $\\lambda = 0.154\\text{ nm}$ produce a diffraction peak at **$2\\theta = 40.0^\\circ$**. Find the interplanar spacing $d$.",
              "answer": "**$d = 0.225\\text{ nm}$**.",
              "walkthrough": "First halve $2\\theta$: $\\theta = 20.0^\\circ$. Then $d = n\\lambda / (2\\sin\\theta) = 0.154 / (2\\sin 20^\\circ) = 0.225\\text{ nm}$."
            }
          ]
        }
      ]
    },
    {
      "id": "defects-stress-strain",
      "heading": "6. Crystal Defects, Strengthening & Mechanical Properties",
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
          ],
          "problem": "Why do all four metal-strengthening methods (**grain refinement, solid-solution alloying, strain hardening, precipitation hardening**) raise yield strength—and what typically happens to ductility?",
          "answer": "All four place obstacles that **impede dislocation motion**; yield strength rises while **ductility generally decreases** (except grain refinement, which improves both strength and toughness).",
          "walkthrough": "Plastic deformation in crystalline metals happens via dislocation slip. Blocking dislocations forces higher stress before permanent yielding begins."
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
          ],
          "problem": "Distinguish **Resilience** from **Toughness** on a stress–strain diagram, and explain how the **$0.2\\%$ offset** rule finds yield strength.",
          "answer": "**Resilience** is the area under the **elastic region only** (recoverable energy); **Toughness** is the **entire area up to fracture**. The $0.2\\%$ offset draws a line parallel to the elastic slope from $\\varepsilon = 0.002$.",
          "walkthrough": "Stiffness ($E$) is the slope of the linear region, resilience is the elastic triangle area, and toughness is total energy absorbed before breaking."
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
              "trap": "Always convert $\\mu\\text{m}$ to meters ($1\\text{ }\\mu\\text{m} = 10^{-6}\\text{ m}$) when $k_y$ is in $\\text{MPa}\\cdot\\text{m}^{1/2}$!",
              "problem": "A metal follows Hall–Petch ($\\sigma_0 = 60\\text{ MPa}$, $k_y = 0.15\\text{ MPa}\\cdot\\text{m}^{1/2}$). Find its yield strength at grain diameter $d = 36\\text{ }\\mu\\text{m}$.",
              "answer": "**$85\\text{ MPa}$**.",
              "walkthrough": "$d = 36 \\times 10^{-6}\\text{ m} \\implies \\sqrt{d} = 6 \\times 10^{-3}\\text{ m}^{1/2}$. $\\sigma_y = 60 + 0.15/0.006 = 60 + 25 = 85\\text{ MPa}$."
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
              "example": "A bar with $L_0 = 50\\text{ mm}$ and $A_0 = 100\\text{ mm}^2$ breaks at $L_f = 62\\text{ mm}$ and $A_f = 64\\text{ mm}^2$. Then $\\%\\text{EL} = (12/50)\\times 100\\% =$ **`24%`** and $\\%\\text{RA} = (36/100)\\times 100\\% =$ **`36%`**.",
              "problem": "A tensile specimen ($L_0 = 50\\text{ mm}$, $A_0 = 100\\text{ mm}^2$) fractures at $L_f = 62\\text{ mm}$ and $A_f = 64\\text{ mm}^2$. Compute $\\%\\text{EL}$ and $\\%\\text{RA}$.",
              "answer": "**$\\%\\text{EL} = 24\\%$** and **$\\%\\text{RA} = 36\\%$**.",
              "walkthrough": "Always divide by original dimensions: $\\%\\text{EL} = (62-50)/50 \\times 100\\% = 24\\%$; $\\%\\text{RA} = (100-64)/100 \\times 100\\% = 36\\%$."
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
              "example": "A spring steel has $\\sigma_y = 400\\text{ MPa}$ and $E = 200\\text{ GPa} = 200{,}000\\text{ MPa}$. $U_r = 400^2 / (2 \\times 200{,}000) = 160{,}000 / 400{,}000 =$ **`0.40 MJ/m³` (`400 kJ/m³`)**.",
              "problem": "An alloy has yield strength $\\sigma_y = 300\\text{ MPa}$ and modulus $E = 150\\text{ GPa}$. Compute its **Modulus of Resilience ($U_r$)**.",
              "answer": "**$300\\text{ kJ/m}^3$** ($0.30\\text{ MJ/m}^3$).",
              "walkthrough": "$U_r = \\sigma_y^2 / (2E) = 300^2 / (2 \\times 150{,}000) = 0.30\\text{ MJ/m}^3 = 300\\text{ kJ/m}^3$."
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
              "trap": "Free thermal expansion ($\\Delta L = L\\alpha\\Delta T$) creates **zero stress**—stress appears ONLY when supports restrict that expansion!",
              "problem": "A rigidly clamped steel rail ($E = 200\\text{ GPa}$, $\\alpha = 12 \\times 10^{-6}\\text{ }^\\circ\\text{C}^{-1}$) heats up by $\\Delta T = +40^\\circ\\text{C}$. Find the thermal stress magnitude and type.",
              "answer": "**$96\\text{ MPa}$ compressive**.",
              "walkthrough": "$\\sigma_{\\text{th}} = -E\\alpha\\Delta T = -(200\\times 10^9)(12\\times 10^{-6})(40) = -96\\text{ MPa}$ (negative = compression)."
            }
          ]
        }
      ]
    },
    {
      "id": "iron-carbon-heat",
      "heading": "7. Iron–Carbon Phase Diagram, Alloys & Steel Heat Treatments",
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
          ],
          "problem": "What carbon percentage divides **steel** from **cast iron**, and what are the eutectoid temperature and composition where austenite turns into **pearlite**?",
          "answer": "**$2.11\\text{ wt\\% C}$** separates steel ($<2.11\\%$) from cast iron ($>2.11\\%$); the eutectoid point is **$727^\\circ\\text{C}$** and **$0.76\\text{ wt\\% C}$**.",
          "walkthrough": "Below $727^\\circ\\text{C}$, slow-cooled eutectoid austenite transforms into alternating layers of soft BCC ferrite ($\\alpha$) and hard cementite ($\\text{Fe}_3\\text{C}$), called pearlite."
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
          ],
          "problem": "**Decision Pair (Annealing vs. Quenching + Tempering):** How does slow furnace cooling (**full annealing**) compare against rapid water **quenching** followed by moderate reheating (**tempering**)?",
          "answer": "**Annealing** softens steel into coarse pearlite; **Quenching** forms hard brittle **martensite** (diffusionless), and **Tempering** reheats below $727^\\circ\\text{C}$ to restore toughness.",
          "walkthrough": "Cooling speed controls the phase: furnace cool (annealing) = softest; air cool (normalizing) = medium fine pearlite; water/oil quench = brittle BCT martensite, always followed by tempering."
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
              "trap": "Always use the **OPPOSITE** lever arm in the numerator! Putting $(C_0 - C_\\alpha)$ on top for $W_\\alpha$ swaps the two phases completely.",
              "problem": "A slow-cooled **$0.50\\text{ wt\\% C}$** steel sits just below $727^\\circ\\text{C}$ ($C_\\alpha = 0.02\\%$, $C_{\\text{Fe}_3\\text{C}} = 6.70\\%$). Use the Lever Rule to find the weight percentage of total **ferrite ($\\alpha$)**.",
              "answer": "**$92.8\\%$ ferrite** (and $7.2\\%$ cementite).",
              "walkthrough": "Use the **opposite** lever arm: $W_\\alpha = (6.70 - 0.50)/(6.70 - 0.02) = 6.20/6.68 = 92.8\\%$."
            }
          ]
        }
      ]
    },
    {
      "id": "polymers-composites-electronic",
      "heading": "8. Polymers, Composites, Electronic Materials & Corrosion",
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
          ],
          "problem": "Why can **thermoplastics** (PE, PVC, Nylon) be melted and recycled while cured **thermosets** (epoxy, Bakelite) char instead of melting?",
          "answer": "Thermoplastics have separate linear chains held by weak secondary bonds; thermosets have a rigid **3D covalent cross-linked network** that decomposes before melting.",
          "walkthrough": "Elastomers sit in between: light sulfur cross-linking (vulcanization) lets rubber chains stretch and snap back without permanently flowing."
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
              "example": "A CFRP rod has $V_f = 0.40$ carbon fibers ($E_f = 250\\text{ GPa}$) in $V_m = 0.60$ epoxy ($E_m = 4\\text{ GPa}$). Longitudinal: $E_{cl} = 0.40(250) + 0.60(4) =$ **`102.4 GPa`**. Transverse: $E_{ct} = 1 / (0.40/250 + 0.60/4) =$ **`6.60 GPa`**.",
              "problem": "A CFRP crossarm uses $V_f = 0.30$ carbon fibers ($E_f = 240\\text{ GPa}$) in $V_m = 0.70$ epoxy ($E_m = 4\\text{ GPa}$). Compute the **longitudinal** modulus $E_{cl}$.",
              "answer": "**$74.8\\text{ GPa}$**.",
              "walkthrough": "$E_{cl} = E_f V_f + E_m V_m = 0.30(240) + 0.70(4) = 72.0 + 2.8 = 74.8\\text{ GPa}$."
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
              "example": "A cold-worked copper alloy has $\\rho_t = 1.68$, $\\rho_i = 0.35$, and $\\rho_d = 0.12\\text{ }\\mu\\Omega\\cdot\\text{cm}$. Total resistivity $= 1.68 + 0.35 + 0.12 =$ **`2.15 μΩ·cm`** (nearly $28\\%$ more resistive than pure annealed Cu!).",
              "problem": "A cold-worked copper wire has $\\rho_t = 1.68$, $\\rho_i = 0.35$, and $\\rho_d = 0.12\\text{ }\\mu\\Omega\\cdot\\text{cm}$. Find total resistivity by Matthiessen's Rule.",
              "answer": "**$2.15\\text{ }\\mu\\Omega\\cdot\\text{cm}$**.",
              "walkthrough": "Sum thermal, impurity, and deformation terms directly: $1.68 + 0.35 + 0.12 = 2.15\\text{ }\\mu\\Omega\\cdot\\text{cm}$."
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
              "trap": "Never confuse donor/acceptor groups: **n-type = Group V (5)** (extra negative electron); **p-type = Group III (3)** (missing electron = positive hole)!",
              "problem": "Pure silicon at $300\\text{ K}$ has $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$, $\\mu_e = 0.14$, and $\\mu_h = 0.048\\text{ m}^2/(\\text{V}\\cdot\\text{s})$. Compute its intrinsic conductivity $\\sigma$.",
              "answer": "**$4.52 \\times 10^{-4}\\text{ S/m}$**.",
              "walkthrough": "$\\sigma = n_i |e|(\\mu_e + \\mu_h) = (1.5\\times 10^{16})(1.602\\times 10^{-19})(0.188) = 4.52 \\times 10^{-4}\\text{ S/m}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Dielectrics, Magnetic Materials & Galvanic Corrosion Reference",
          "headers": [
            "Domain",
            "Core Concept & Key Rule"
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
          ],
          "problem": "What happens magnetically when iron heats above its **Curie temperature**, and why does a scratched **zinc-galvanized** steel tower still resist rust while scratched **tin-plated** steel rusts faster?",
          "answer": "Above $T_C$, ferromagnetic iron turns **paramagnetic**. Zinc is **more anodic** than steel (acts as a sacrificial anode), whereas tin is **more noble** (making exposed steel the corroding anode).",
          "walkthrough": "In galvanic coupling, the more active/anodic metal corrodes preferentially to protect the more noble metal. Stainless steel resists rust via passive $\\text{Cr}_2\\text{O}_3$ from $\\ge 11\\text{–}12\\%$ Chromium."
        }
      ]
    },
    {
      "id": "wave2-mgmt-ops-qc",
      "heading": "3B. Wave 2 Technopreneurship, Decision Theory, Operations & Quality Control",
      "lead": "High-yield frameworks newly tested in Wave 2: TRL 1–9, Crossing the Chasm, Minimax Regret & Hurwicz, Graicunas span complexity, EOQ/ROP/Takt/Little's Law, and Six Sigma/Cpk/Poka-Yoke.",
      "blocks": [
        {
          "type": "table",
          "caption": "Technopreneurship & Engineering Management Decision Frameworks",
          "headers": [
            "Concept",
            "Core Rule & Exam Trap"
          ],
          "rows": [
            [
              "**TRL 1–9**",
              "TRL 1–3 = basic proof-of-concept; **TRL 4** = lab validation; **TRL 7** = prototype in an **operational environment**; TRL 8–9 = commercial deployment."
            ],
            [
              "**Crossing the Chasm**",
              "Startups stall between **Early Adopters** (visionaries) and **Early Majority** (pragmatists needing whole-product reliability)—win a **beachhead niche** first."
            ],
            [
              "**Decision Under Uncertainty**",
              "**Maximin** = best of the worst payoffs; **Maximax** = best of the best; **Minimax Regret** = minimize maximum opportunity loss ($\\text{Col Max} - \\text{Payoff}$); **Hurwicz** $= \\alpha(\\max) + (1-\\alpha)(\\min)$."
            ],
            [
              "**Graicunas Span Complexity**",
              "Potential relationships $R = n(2^{n-1} + n - 1)$ grow **exponentially** with direct reports $n$ (from $44$ at $n=4$ to $100$ at $n=5$)."
            ]
          ],
          "problem": "In **Crossing the Chasm**, between which two adopter groups does the chasm lie?",
          "answer": "Between **Early Adopters** and the **Early Majority**.",
          "walkthrough": "Early Adopters buy disruptive vision; the Early Majority demands proven references and turnkey reliability."
        },
        {
          "type": "concept",
          "title": "Operations, Inventory (EOQ/ROP), Takt Time & Little's Law",
          "body": "**EOQ** minimizes annual ordering + holding cost where the two costs are **equal**. **Little's Law** ($L = \\lambda W$) relates WIP ($L$), throughput ($\\lambda$), and cycle time ($W$) for **any** arrival/service distribution. **Takt Time** sets the required customer pace ($\\text{Net Shift Time}/\\text{Demand}$); actual cycle time must stay $\\le$ Takt Time.",
          "formulas": [
            {
              "label": "EOQ, Reorder Point & Little's Law",
              "eq": "Q^* = \\sqrt{\\frac{2DS}{H}}, \\qquad \\text{ROP} = d\\,L + SS, \\qquad L = \\lambda\\,W",
              "vars": [
                [
                  "$D, S, H$",
                  "Annual demand, cost per order, annual holding cost per unit"
                ],
                [
                  "$d, L, SS$",
                  "Daily demand, lead time (days), safety stock"
                ],
                [
                  "$L, \\lambda, W$",
                  "Average items in system, arrival/throughput rate, average time in system"
                ]
              ],
              "trap": "At EOQ, **Annual Ordering Cost equals Annual Holding Cost**—do not report just one half as the total variable inventory cost!",
              "problem": "A plant uses **3,600 fuses/yr** ($S = \\text{₱500/order}$, $H = \\text{₱40/unit-yr}$). Find **EOQ** and **minimum annual ordering + holding cost**.",
              "answer": "**$Q^* = 300$ fuses**; **Total = ₱12,000/yr**.",
              "walkthrough": "$Q^* = \\sqrt{2(3{,}600)(500)/40} = \\sqrt{90{,}000} = 300$. Ordering $= (3{,}600/300)(500) = \\text{₱6,000}$; Holding $= (300/2)(40) = \\text{₱6,000}$; Total $= \\text{₱12,000/yr}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Six Sigma (3.4 DPMO), Process Capability ($C_{pk}$) & Poka-Yoke",
          "body": "A **$6\\sigma$** process (with $1.5\\sigma$ shift) produces **3.4 DPMO** via **DMAIC**. **$C_p = (USL - LSL)/(6\\sigma)$** measures potential spread, whereas **$C_{pk} = \\min\\left(\\frac{USL - \\mu}{3\\sigma},\\; \\frac{\\mu - LSL}{3\\sigma}\\right)$** penalizes off-center means. **Poka-Yoke** designs physical mistake-proofing (e.g., keyed plugs) to prevent defects at the source.",
          "problem": "A process has **$C_p = 1.80$** and **$C_{pk} = 0.45$**. What is the fastest fix?",
          "answer": "**Re-center the process mean $\\mu$** toward the target.",
          "walkthrough": "High $C_p$ ($1.80$) proves spread is already tight; low $C_{pk}$ ($0.45$) shows the mean shifted near a spec limit."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "9. Glossary & High-Frequency Exam Contrasts",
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
              "meaning": "Under **Sec. 31 & 33**, an **RME** may handle installations up to **600 V AND 500 kVA** (or 500 kW DC on watercraft). Under **Sec. 14(b)**, an unlicensed operator may run a **private generating set** only if it is **$\\le 250\\text{ V}$ AND $\\le 50\\text{ kVA}$** and inspected at least **once a year** (while **Sec. 14(a)** covers foreign specialist Special Permits).",
              "application": "A small residential backup genset ($30\\text{ kVA}, 230\\text{ V}$) needs no licensed resident operator if inspected yearly, whereas a $400\\text{ kVA}, 4.16\\text{ kV}$ mall substation needs a **PEE or REE** because $4.16\\text{ kV} > 600\\text{ V}$.",
              "twist": "BOTH limits must stay under the cap! If a building is $300\\text{ kVA}$ (under 500 kVA) **but** receives $13.8\\text{ kV}$ (over 600 V), an RME alone is legally **disqualified**.",
              "problem": "Compare the RME supervision ceiling against the R.A. 7920 Sec. 14(b) private generating-set exemption.",
              "answer": "**RME:** $\\le 600\\text{ V}$ AND $\\le 500\\text{ kVA}$. **Sec. 14(b) private genset exemption:** $\\le 250\\text{ V}$ AND $\\le 50\\text{ kVA}$ (inspected $\\le 1\\text{ yr}$)."
            },
            {
              "term": "R.A. 7920 Removal Exam (Sec. 21) vs. Revocation Appeal (Sec. 29)",
              "tag": "Board Rules",
              "meaning": "An REE examinee with general average **$\\ge 70\\%$** who dips **below $50\\%$** in a subject takes a **removal exam** in that failed subject only and must score **$\\ge 70\\%$**. Verbatim **R.A. 7920 Sec. 21** permits retaking the failed subject **any number of times** (no statutory attempt cap), while PRC administers a **2-year** conditional removal filing window. Separately, a Board suspension/revocation order becomes final unless appealed to the PRC within **15 days** (then to the **Court of Appeals**).",
              "application": "Examinees who score $49\\%$ in Math with an $80\\%$ EE score do not lose their passing subjects—Sec. 21 preserves them so they retake only Math and pass upon reaching $\\ge 70\\%$.",
              "twist": "Keep statutory vs. administrative rules crisp: **Sec. 21** text states **any number of times** needing **$\\ge 70\\%$** (PRC applies a **2-year** conditional filing window); **Sec. 29** gives **15 days** to appeal a Board order; **Sec. 30** requires a **1-year** wait before petitioning for re-issuance.",
              "problem": "What is the difference between R.A. 7920 Sec. 21 removal rules and the Sec. 29 revocation appeal window?",
              "answer": "**Sec. 21 removal:** retake failed subject ($<50\\%$) **any number of times** under verbatim Sec. 21 (PRC 2-yr filing window), needing **$\\ge 70\\%$**; **Sec. 29 appeal:** **15 days** to PRC."
            },
            {
              "term": "CPD Council Chair (R.A. 10912) & R.A. 7920 Sec. 35/37/38/39 Traps",
              "tag": "EE Statutes",
              "meaning": "Under **R.A. 10912**, the **CPD Council Chairperson** for EE is a **PRBEE board member**. Under **R.A. 7920**: firms/corporations cannot be licensed (**Sec. 35**); PEEs vetted by IIEE may earn a **Certificate of Specialty** (**Sec. 37**); foreign engineers require **reciprocity** (**Sec. 38**); and the **Secretary of Justice** is the Board's legal adviser (**Sec. 39**).",
              "application": "Engineering consulting corporations still exist legally because individual licensed PEEs/REEs sign and take personal responsibility for the engineering work—the corporation itself holds no PRC license.",
              "twist": "April 2025 board exams specifically asked who chairs the EE CPD Council (**PRBEE board member**, NOT the IIEE president!) and who acts as legal adviser (**Secretary of Justice**, NOT the PRC legal chief!).",
              "problem": "Under R.A. 10912 and R.A. 7920 Secs. 35/38/39, who chairs the EE CPD Council, can a corporation hold an EE license, and who is the Board's legal adviser?",
              "answer": "A **PRBEE member** chairs the CPD Council; **corporations cannot be licensed** (Sec. 35); **Secretary of Justice** is legal adviser (Sec. 39)."
            },
            {
              "term": "EPIRA (R.A. 9136) vs. EEC Act (R.A. 11285) vs. Anti-Pilferage (R.A. 7832)",
              "tag": "Power Laws",
              "meaning": "**R.A. 9136 (EPIRA, 2001)** unbundled Philippine power into 4 sectors and created **ERC, PSALM, TRANSCO, WESM**. **R.A. 11285 (EEC Act, 2019)** mandates energy audits and **CECO/CEM** officers for large electricity users. **R.A. 7832 (1994)** criminalizes electricity and power-line pilferage.",
              "application": "Industrial plants consuming over $4{,}000{,}000\\text{ kWh/yr}$ (Type 2 Designated Establishments under R.A. 11285) must employ a **Certified Energy Manager (CEM)** and submit annual energy utilization reports to DOE.",
              "twist": "Examiners love swapping the four R.A. numbers: **7832** = Anti-Pilferage (1994), **7920** = New EE Law (1995), **9136** = EPIRA (2001), **11285** = EEC Act (2019).",
              "problem": "Distinguish R.A. 9136 (EPIRA), R.A. 11285 (EEC Act), and R.A. 7832 (Anti-Pilferage Act).",
              "answer": "**9136** unbundled power (ERC/WESM/SPUG); **11285** sets Type 1 CECO ($0.5\\text{–}4\\text{M}$) & Type 2 CEM ($>4\\text{M kWh/yr}$); **7832** penalizes jumpers/theft."
            },
            {
              "term": "Incident (Near-Miss) vs. Accident & The 16-Section SDS (MSDS)",
              "tag": "OSH Safety",
              "meaning": "An **Incident (near-miss)** is a close call with **no injury and no property damage** (like failed brakes that still stop safely). An **Accident** actually hurts someone or damages property. An **MSDS/SDS** is the standardized chemical safety sheet listing hazards, handling, PPE, and first aid.",
              "application": "Safety-first substations log every near-miss (like an arc-flash hazard found before switching) because statistics show fixing near-misses stops fatal accidents before they happen.",
              "twist": "If a board story ends with \"fortunately nobody was hurt and nothing broke\", immediately pick **Incident** (never Accident!).",
              "problem": "What separates a near-miss Incident from an Accident, and how many sections are in a GHS Safety Data Sheet?",
              "answer": "**Incident (near-miss):** zero injury/damage; **Accident:** injury or property damage occurred. A GHS SDS has **16 sections**."
            },
            {
              "term": "Class C Electrical Fires & Why PPE Ranks Last in Control Hierarchy",
              "tag": "Hazard Control",
              "meaning": "**Class C** fires involve **energized electrical gear** and require non-conductive agents (**$\\text{CO}_2$** or dry chemical). In the **Hierarchy of Controls** (Elimination $\\to$ Substitution $\\to$ Engineering $\\to$ Administrative $\\to$ PPE), **PPE** sits dead last because it does not remove the hazard.",
              "application": "Spraying water on a live $480\\text{ V}$ switchgear fire conducts current right back through the stream into the firefighter; turning off the main breaker first converts a Class C fire into an ordinary Class A/B fire.",
              "twist": "Memorize the exact top-to-bottom ladder (**E-S-E-A-P**): Elimination is always **most effective**, and PPE is always **least effective**.",
              "problem": "Why are Class C fires never fought with water, and where does PPE sit in the Hierarchy of Controls?",
              "answer": "Water conducts current on live **Class C** gear (use $\\text{CO}_2$ or dry chemical); **PPE** ranks **5th (last resort)**."
            },
            {
              "term": "Division Manager Sets Goals & The Hidden Cost of Multitasking",
              "tag": "Management",
              "meaning": "In Medina's **Engineering Management**, a **Division Manager** is a middle manager doing intermediate planning—their signature job is to **set goals** for subunits. Meanwhile, repeatedly stopping one project task to jump to another and returning later is called **multitasking**.",
              "application": "In electrical EPC firms, forcing one design engineer to juggle five half-finished substation layouts simultaneously adds mental switchover delays to all five projects, making every deadline slip.",
              "twist": "Both **Division Manager $\\to$ Set goals** and **starting/stopping tasks $\\to$ Multitasking** appeared verbatim on recent PRC ESAS exams!",
              "problem": "What planning level does a middle-level division manager own, and why does rapid task multitasking hurt productivity?",
              "answer": "A division manager owns **intermediate planning** (subunit goals); frequent task-switching incurs cognitive **context-switching cost**."
            },
            {
              "term": "Why FCC Metals (Cu, Al) Are Ultra-Ductile While HCP Metals (Mg, Zn) Are Brittle",
              "tag": "Crystals",
              "meaning": "Both **FCC** and **HCP** pack spheres to the exact same maximum **74.0%** density ($\\text{CN} = 12$). However, **FCC** has **12** easy slip systems oriented in all directions, whereas **HCP** has only **3** basal slip systems at room temperature.",
              "application": "That is why copper and aluminum (FCC) can be drawn into miles of thin wire without snapping, while zinc or magnesium castings (HCP) crack easily if bent cold.",
              "twist": "Never assume identical APF ($74\\%$) means identical ductility—**FCC** is super ductile, while **HCP** is relatively brittle!",
              "problem": "Why are FCC metals (Cu, Al) far more ductile at room temperature than HCP metals (Mg, Zn)?",
              "answer": "**FCC** has **12** independent close-packed slip systems allowing smooth plastic shear, whereas **HCP** has only **3** basal slip systems."
            },
            {
              "term": "Austenite (FCC) to Martensite (BCT): Diffusionless Quench & Tempering",
              "tag": "Steel Phases",
              "meaning": "Slow cooling lets carbon atoms diffuse out of FCC **austenite** to form layered **pearlite** (ferrite + cementite). Rapid **quenching** freezes carbon in place with **zero atomic diffusion**, shearing the lattice into super-hard, brittle **BCT martensite**.",
              "application": "Toolmakers quench chisels and gears to form martensite, then immediately **temper** them ($250^\\circ\\text{C}\\text{–}650^\\circ\\text{C}$) so they stay razor-hard without snapping like glass on the first impact.",
              "twist": "Watch the exact pair of keywords: **Martensite** = **diffusionless transformation** + **rapid quenching**; **Pearlite** = alternating layers of **ferrite and cementite**.",
              "problem": "Why must quenched martensitic steel be tempered before structural use?",
              "answer": "Diffusionless quenching traps carbon into super-hard but **brittle BCT martensite**; **tempering** below $727^\\circ\\text{C}$ trades tiny hardness for major **toughness**."
            },
            {
              "term": "Thermoplastic vs. Thermoset & Sulfur Vulcanization of Rubber",
              "tag": "Polymers",
              "meaning": "**Thermoplastics** (PE, PVC, PP) have unlinked chains that melt and re-harden repeatedly. **Thermosets** (epoxy, Bakelite) have permanent 3D covalent cross-links and cannot be remelted. **Vulcanization** cooks natural rubber with **sulfur** to create cross-links between chains.",
              "application": "Raw tree rubber turns sticky in Manila heat and brittle in the cold; sulfur vulcanization turns it into tough car tires and flexible, weatherproof cable jackets.",
              "twist": "Cross-linking **natural rubber with sulfur** is always **Vulcanization**—do not confuse it with polymerization (joining monomers into chains) or galvanization (zinc coating steel).",
              "problem": "What does sulfur vulcanization do to natural rubber chains?",
              "answer": "It inserts light **covalent sulfur cross-links** between chains so rubber snaps back elastically without melting/flowing when warm."
            },
            {
              "term": "Modern Specialty Materials: Nitinol, YBCO, PEEK, PLA, GaAs & Graphite",
              "tag": "Modern Materials",
              "meaning": "Excel Material Science drills highlight six famous specialty materials: **Nitinol** (Ni–Ti **shape-memory** alloy), **YBCO** (high-$T_c$ ceramic **superconductor**), **PEEK & Polyimide** (extreme high-heat polymers), **PLA** (biodegradable **3D-printing** plastic), **GaAs** (direct-band-gap **LED** semiconductor), and **Titanium** (biocompatible **dental/medical implants**).",
              "application": "Power engineers encounter **YBCO** in superconducting fault-current limiters, **Polyimide (Kapton)** tape in high-temperature motor slot insulation, **GaAs/GaN** in LEDs and fast power switches, and **Platinum** as a chemical catalyst.",
              "twist": "Watch the Excel battery question nuance: in real lithium-ion cells, **Graphite** is the standard **anode** (negative electrode during discharge) and lithium metal oxides (like $\\text{LiCoO}_2$) are the cathode—know both the physical reality and standard material pairings!",
              "problem": "Match Nitinol, YBCO, PEEK, and GaAs to their engineering roles.",
              "answer": "**Nitinol** = shape-memory NiTi alloy; **YBCO** = high-$T_c$ ceramic superconductor; **PEEK** = high-temp thermoplastic; **GaAs** = direct-bandgap LED/RF semiconductor."
            },
            {
              "term": "Microscopy & NDT: SEM vs. TEM vs. X-Ray Diffraction (XRD)",
              "tag": "Testing & Lab",
              "meaning": "**SEM** (Scanning Electron Microscopy) sweeps a focused electron beam across a sample to produce sharp 3D-like **surface** images. **TEM** (Transmission Electron Microscopy) shoots electrons **through** an ultra-thin slice to reveal internal atoms/dislocations. **XRD** bounces X-rays off crystal planes ($n\\lambda = 2d\\sin\\theta$) non-destructively.",
              "application": "Failure analysts use **SEM** to inspect fractured busbar surfaces for fatigue striations and **XRD** (plus ultrasonic/radiographic NDT) to identify crystal phases or hidden flaws without cutting the part apart.",
              "twist": "**SEM = Surface** (both start with **S**!); **TEM = Through** thin internal slices (both start with **T**!).",
              "problem": "Compare SEM, TEM, and XRD for materials analysis.",
              "answer": "**SEM** images 3D surface topography; **TEM** passes electrons through ultra-thin foils to see internal dislocations; **XRD** measures crystal lattice plane spacing ($n\\lambda = 2d\\sin\\theta$)."
            },
            {
              "term": "Curie Temperature, Magnetostriction & Soft Silicon Steel Cores",
              "tag": "Magnetics",
              "meaning": "Heating iron above its **Curie temperature** ($768^\\circ\\text{C}$) scrambles magnetic domains so it turns **paramagnetic**. **Magnetostriction** is the tiny microscopic stretching/shrinking of magnetic steel as AC flux reverses, making power transformers hum at **twice the line frequency** ($120\\text{ Hz}$ on a $60\\text{ Hz}$ grid).",
              "application": "Adding $3\\text{–}4\\%$ **silicon** to electrical steel raises resistivity (cutting eddy currents) and shrinks the hysteresis loop (cutting hysteresis loss), making soft silicon steel the gold standard for transformer laminations.",
              "twist": "Above the Curie temperature, a ferromagnetic material becomes **paramagnetic**—never diamagnetic!",
              "problem": "Why are power-transformer cores made of laminated silicon steel, and what causes the 120 Hz hum?",
              "answer": "Silicon raises resistivity (cutting eddy currents) with narrow hysteresis; **magnetostriction** stretches/contracts the core twice per 60 Hz cycle (**120 Hz** hum)."
            },
            {
              "term": "Galvanic Corrosion: Zinc Sacrificial Anode vs. Chromium Passivation",
              "tag": "Corrosion",
              "meaning": "**Galvanizing** coats steel with **Zinc (Zn)**; because zinc is more **anodic** (chemically active) than iron in the galvanic series, zinc corrodes **first** to protect exposed steel even if scratched (**cathodic protection**). **Stainless steel** adds **$\\ge 11\\%$ Chromium (Cr)** to grow a transparent, self-healing $\\text{Cr}_2\\text{O}_3$ shield.",
              "application": "Transmission towers in coastal Philippine provinces use hot-dip galvanized steel and bolted sacrificial zinc/magnesium anodes on underground grounding rods to prevent rust failure.",
              "twist": "A scratch in a **tin** or **copper** coating on steel makes the steel rust **faster** (because steel is more anodic than tin/copper), whereas a scratch in **zinc** still protects the steel!",
              "problem": "How does Chromium make stainless steel corrosion-resistant?",
              "answer": "At $\\ge 11\\text{–}12\\%$ Cr, steel spontaneously forms an ultra-thin, self-healing passive **$\\text{Cr}_2\\text{O}_3$** surface barrier."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
