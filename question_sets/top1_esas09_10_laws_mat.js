window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_esas09_10_laws_mat",
  "title": "ESAS 10–12: EE Laws, Safety, Management & Material Science",
  "shortTitle": "ESAS 10–12: Laws, Safety & MatSci",
  "subject": "ESAS",
  "weekTag": "Top-1 Mastery · ESAS 10–12",
  "recommendedMinutes": 45,
  "description": "30 Python-verified REE board-exam items covering R.A. 7920 & Philippine electrical statutes (10), OSH Safety, Fire Classes, Management & PERT/CPM (6), and Material Science computations & deep-cut trivia (14).",
  "codes": {
    "EE Laws, Safety, Management & Material Science": "ESAS 10–12"
  },
  "questions": [
    {
      "id": "eslm-01",
      "number": 1,
      "subtopic": "R.A. 7920 Exam Weights & Passing Rules",
      "category": "Computation",
      "twistType": "Removal Exam Cutoff Trap",
      "sourceTag": "R.A. 7920 Secs. 19 & 21",
      "prompt": "An REE board examinee earns the following subject ratings: **Mathematics = $46\\%$**, **ESAS = $78\\%$**, and **EE Professional Subjects = $80\\%$**. Under **R.A. 7920 Sections 19 and 21**, what is the examinee's weighted general average and official exam status?",
      "choices": [
        "$68.0\\%$ — Failed outright; must retake all three board exam subjects on the next schedule",
        "$70.9\\%$ — Passed unconditionally because the weighted general average already exceeds $70\\%$",
        "$70.9\\%$ — Conditional; retake Mathematics only (Sec. 21; PRC 2-yr window) with $\\ge 70\\%$",
        "$70.9\\%$ — Conditional; must retake Mathematics only within 1 year and score at least $50\\%$"
      ],
      "answerIndex": 2,
      "solution": "Apply the exact statutory REE subject weights from **R.A. 7920** (**Math $25\\%$**, **ESAS $30\\%$**, **EE $45\\%$**):\n\n$$G = 0.25(46) + 0.30(78) + 0.45(80) = 11.5 + 23.4 + 36.0 = 70.9\\%$$\n\nTo pass outright, **Section 19** requires BOTH a general average of **$\\ge 70\\%$** AND **no single subject below $50\\%$**. Because the general average is $70.9\\% \\ge 70\\%$ while Mathematics fell below $50\\%$ ($46\\%$), **Section 21 (Reexamination of Failed Subjects)** allows the examinee to retake **Mathematics only** (**any number of times** under the verbatim Sec. 21 text; administered under PRC's **2-year** conditional removal filing window) and earn at least **$70\\%$** in the repeated subject.",
      "calculatorTip": "Type `0.25*46 + 0.30*78 + 0.45*80 = 70.9`. Remember: 25/30/45 weights, 50% subject floor, 70% removal passing score (Sec. 21 text allows any number of retakes; PRC administers a 2-year filing window).",
      "trap": "Choice A mistakenly uses an unweighted average (`68.0%`); Choice B ignores the 50% subject floor; Choice D confuses the 50% floor with the 70% required score on a removal retake.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Exam Weights & Passing Rules"
      ]
    },
    {
      "id": "eslm-02",
      "number": 2,
      "subtopic": "R.A. 7920 Scope & Voltage/kVA Limits",
      "category": "Concept/Twist",
      "twistType": "Dual-Threshold Limit Trap",
      "sourceTag": "R.A. 7920 Secs. 31 & 33",
      "prompt": "A newly built commercial shopping center has a connected electrical load of **$480\\text{ kVA}$** supplied through a **$4.16\\text{ kV}$** primary switchgear room. Under **R.A. 7920 Section 33 (Personnel Required)**, what is the **minimum** licensed electrical practitioner legally required to supervise its operation and maintenance?",
      "choices": [
        "One Registered Master Electrician (RME) because the connected load is under $500\\text{ kVA}$",
        "One Professional Electrical Engineer (PEE) or one Registered Electrical Engineer (REE)",
        "Strictly one Professional Electrical Engineer (PEE) only",
        "No licensed practitioner is required if inspected annually by the city electrician"
      ],
      "answerIndex": 1,
      "solution": "Under **R.A. 7920 Sections 31 and 33**, an **RME** may take charge of operation and maintenance ONLY when **BOTH** conditions are satisfied: connected load **$\\le 500\\text{ kVA}$** AND supply voltage **$\\le 600\\text{ V}$**.\n\nHere, even though $480\\text{ kVA} \\le 500\\text{ kVA}$, the switchgear operates at $4.16\\text{ kV} = 4{,}160\\text{ V}$, which exceeds **$600\\text{ V}$**. Therefore, an RME alone is disqualified—the mall legally requires at least **one PEE or one REE**.",
      "calculatorTip": "Conceptual statutory check: RME ceiling = 600 V AND 500 kVA (both must hold!). Exceeding either one bumps the requirement to a PEE or REE.",
      "trap": "Choice A falls for looking only at the 480 kVA load while missing the 4.16 kV (> 600 V) supply voltage; Choice C forgets that REEs can supervise O&M at ANY voltage and kVA.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Scope & Voltage/kVA Limits"
      ]
    },
    {
      "id": "eslm-03",
      "number": 3,
      "subtopic": "R.A. 7920 PEE vs. REE Authority",
      "category": "Concept/Twist",
      "twistType": "Plan Sealing Authority Trap",
      "sourceTag": "R.A. 7920 Secs. 26, 31 & 32",
      "prompt": "A licensed **Registered Electrical Engineer (REE)** with 7 years of industrial substation experience prepares, signs, and stamps electrical layout plans for a small **$250\\text{ kVA}$, $230\\text{ V}$** warehouse for building-permit filing. Under **R.A. 7920**, how is this action classified?",
      "choices": [
        "Legal, because $250\\text{ kVA}$ and $230\\text{ V}$ fall within the low-voltage small-building allowance",
        "Legal, because the REE already has more than 4 years of verified active electrical engineering practice",
        "Illegal, because only a licensed PEE may sign and seal electrical plans at any kVA or voltage",
        "Legal, provided a Registered Master Electrician (RME) co-signs and certifies all wiring sheets"
      ],
      "answerIndex": 2,
      "solution": "Under **R.A. 7920 Section 31(1)** and **Section 26 (Seal of PEE)**, a **Professional Electrical Engineer (PEE)** holds the **sole authority** to sign and affix a seal on electrical plans, designs, specifications, valuations, and estimates—regardless of how small the kVA or voltage is.\n\nAn REE with 4+ years of active practice is **eligible to apply** for PEE registration (Section 16), but cannot exercise PEE sealing privileges until actually registered and licensed as a PEE. Signing electrical design plans without a PEE license violates **Section 32**.\n\nNote: Even under **PRC BEE Res. No. 07, s. 2025** (which authorizes an optional adjacent QR code during a 1-year trial), the mandatory PEE dry seal under Sec. 26 remains the exclusive primary legal feature.",
      "calculatorTip": "Golden rule of R.A. 7920: **Design & Seal Plans = PEE ONLY**. **Supervise Installation/O&M (any V/kVA) = PEE or REE**.",
      "trap": "Many examinees assume small low-voltage plans can be signed by an REE or RME—under R.A. 7920, sealing electrical plans is ALWAYS exclusive to a PEE.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 PEE vs. REE Authority"
      ]
    },
    {
      "id": "eslm-04",
      "number": 4,
      "subtopic": "R.A. 7920 Board of EE (PRBEE)",
      "category": "Concept/Twist",
      "twistType": "Multi-Fact Statutory Check",
      "sourceTag": "R.A. 7920 Secs. 3, 5, 6, 9 & 39",
      "prompt": "Which of the following statements about the **Board of Electrical Engineering (PRBEE)** under **R.A. 7920** is **CORRECT**?",
      "choices": [
        "Members must be at least 35 years old with 10 years practice, serve a 3-year term (reappointable once), with the PRC Commissioner as Executive Officer.",
        "The Board consists of 1 Chairman and 4 Members who must be at least 40 years old, have 15 years practice, and serve one non-renewable 6-year term.",
        "The Chairman of the Board serves as its statutory Executive Officer, while the Chief Legal Officer of the PRC acts as the Board's official legal adviser.",
        "A Board member may simultaneously serve as Dean or faculty member of an Electrical Engineering college while holding an active PRBEE appointment."
      ],
      "answerIndex": 0,
      "solution": "Verify every statutory provision in **R.A. 7920**:\n\n- **Composition (Sec. 3):** 1 Chairman + **2 Members** (3 total), appointed by the President.\n- **Qualifications (Sec. 5):** Natural-born Filipino, 5 consecutive years PH residence, **at least 35 years old**, BSEE, PEE with **at least 10 years** of practice, and **NOT** a school official/faculty for at least **3 years** prior to appointment.\n- **Term (Sec. 6):** **3 years**, reappointable for a second term.\n- **Executive Officer (Sec. 9):** The **PRC Commissioner**.\n- **Legal Adviser (Sec. 39):** The **Secretary of Justice** (or assistant).",
      "calculatorTip": "Memorize the clean PRBEE numbers: **3** members (1 Chair + 2), **35** yrs old, **10** yrs practice, **5** yrs residence, **3** yrs away from schools, **3**-yr term (max 2).",
      "trap": "Choice C traps students on two classic Excel Q&A items: Executive Officer = **PRC Commissioner** (Sec. 9), Legal Adviser = **Secretary of Justice** (Sec. 39).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Board of EE (PRBEE)"
      ]
    },
    {
      "id": "eslm-05",
      "number": 5,
      "subtopic": "R.A. 7920 Exemptions & Foreign Permits",
      "category": "Concept/Twist",
      "twistType": "Statutory Threshold Confusion",
      "sourceTag": "R.A. 7920 Sec. 14",
      "prompt": "Under **R.A. 7920 Section 14**, a private resort owner operates a standby diesel generating set for private use without hiring a licensed PEE, REE, or RME. For this exemption to remain legal, what are the maximum allowable ratings and mandatory inspection interval?",
      "choices": [
        "Up to $600\\text{ V}$ and $500\\text{ kVA}$, inspected every 2 years",
        "Up to $250\\text{ V}$ and $100\\text{ kVA}$, inspected at intervals of not more than 3 years",
        "Up to $440\\text{ V}$ and $100\\text{ kVA}$, inspected every 6 months",
        "Up to $250\\text{ V}$ and $50\\text{ kVA}$, inspected at intervals of not more than 1 year"
      ],
      "answerIndex": 3,
      "solution": "Under **R.A. 7920 Section 14 (Exemption from Examination and Registration)**, no registration is required for persons operating or maintaining an electric generating set for **private use** employing voltages **not exceeding $250\\text{ V}$** and capacity **not exceeding $50\\text{ kVA}$**, provided the owner/operator has the generating set periodically inspected at intervals of **not more than 1 year** by a PEE, REE, or authorized government electrical inspector.\n\n(In the same Section 14, special permits for foreign technical consultants/installers are valid for **6 months**, renewable for **another 6 months**, with **1 Filipino understudy** per foreign expert.)",
      "calculatorTip": "Pair the two caps cleanly: **RME limit** = `600 V / 500 kVA`; **Unlicensed private genset exemption** = `250 V / 50 kVA` (1-year inspection).",
      "trap": "Choice A swaps in the RME practice ceiling (600 V / 500 kVA) instead of the much smaller Section 14 private generating-set exemption (250 V / 50 kVA).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Exemptions & Foreign Permits"
      ]
    },
    {
      "id": "eslm-06",
      "number": 6,
      "subtopic": "R.A. 7920 Applicant Qualifications",
      "category": "Concept/Twist",
      "twistType": "Years-of-Experience Ladder Trap",
      "sourceTag": "R.A. 7920 Secs. 16, 17 & 18",
      "prompt": "Compare the statutory age and experience rules under **R.A. 7920 Sections 16–18**. Which applicant is **LEGALLY QUALIFIED** to apply for the stated credential?",
      "choices": [
        "A 20-year-old BSEE graduate with one year of industry training applying for the REE licensure examination",
        "A licensed REE with 3 years of active practice since REE registration applying for PEE registration",
        "A 19-year-old high school graduate with 5 years of electrical apprenticeship applying for the RME exam",
        "A 17-year-old graduate of a 2-year electrician course with 2 years of apprenticeship applying for the RME examination"
      ],
      "answerIndex": 2,
      "solution": "Check each option against **R.A. 7920 Sections 16–18**:\n\n- **PEE (Sec. 16):** Must hold a valid REE license and have **at least 4 years** of active practice reckoned from REE registration (so Choice B with 3 years is disqualified).\n- **REE Exam (Sec. 17):** Must be at least **21 years old** with a BSEE degree (so Choice A at age 20 is disqualified).\n- **RME Exam (Sec. 18):** Must be at least **18 years old** (disqualifying Choice D at age 17) plus ONE of the 4 technical tracks: (1) 3 yrs BSEE/EET + **1 yr** practice, (2) 2-yr electrician course + **2 yrs** apprenticeship, (3) 1-yr electrician course + **3 yrs** apprenticeship, or (4) **High school graduate + 5 years apprenticeship** (validating **Choice C**!).",
      "calculatorTip": "Notice the easy RME sum pattern: (3 yr school + 1 yr), (2 yr + 2 yr), (1 yr + 3 yr) all sum to 4, while High School grad needs **5 yrs** apprenticeship. Minimum ages: **RME = 18**, **REE = 21**, **Board = 35**.",
      "trap": "Students often guess 5 years for PEE (it is **4 years** active REE practice) or forget the minimum ages (18 for RME, 21 for REE).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Applicant Qualifications"
      ]
    },
    {
      "id": "eslm-07",
      "number": 7,
      "subtopic": "R.A. 7920 Penalties & Appeals",
      "category": "Concept/Twist",
      "twistType": "Statutory Fine & Timeline Check",
      "sourceTag": "R.A. 7920 Secs. 29, 30 & 40",
      "prompt": "Under **R.A. 7920 Section 40 (Penalty Clause)**, what is the statutory penalty for practicing electrical engineering without a valid license or signing electrical plans on behalf of a PEE—and under **Section 29**, how many days does a respondent have to appeal a Board revocation decision to the PRC?",
      "choices": [
        "Fine of ₱10,000–₱50,000 or 6 months–5 years imprisonment (or both); 15 days to appeal to PRC",
        "Fine of ₱50,000 to ₱200,000 or imprisonment of 1 year to 6 years (or both); 30 days to appeal to PRC",
        "Fine of ₱5,000 to ₱25,000 or imprisonment of 3 months to 3 years (or both); 15 days to appeal to PRC",
        "Fine of ₱10,000 to ₱50,000 only with no imprisonment penalty; 10 days to appeal to PRC"
      ],
      "answerIndex": 0,
      "solution": "**R.A. 7920 Section 40** classifies any violation of the Act as a misdemeanor punishable upon conviction by:\n\n- Fine of **not less than ₱10,000 nor more than ₱50,000**, OR\n- Imprisonment of **not less than 6 months nor more than 5 years**, OR\n- **Both** fine and imprisonment at the discretion of the court.\n\nUnder **Section 29**, a Board decision of suspension or revocation becomes final and executory unless appealed to the PRC Commission within **15 days** from receipt (afterward appealable to the **Court of Appeals**). Under **Section 30**, re-issuance of a revoked certificate may be entertained after **1 year**.",
      "calculatorTip": "Anchor the four R.A. 7920 enforcement numbers: **₱10k–₱50k**, **6 mo–5 yr**, **15 days** appeal, **1 year** re-issuance wait.",
      "trap": "Do not confuse R.A. 7920's ₱10,000–₱50,000 penalty with larger modern fines from newer laws like R.A. 11285 (EEC Act) or R.A. 9136 (EPIRA).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Penalties & Appeals"
      ]
    },
    {
      "id": "eslm-08",
      "number": 8,
      "subtopic": "R.A. 7920 Firms, Reciprocity & CPD",
      "category": "Concept/Twist",
      "twistType": "Section Number & Principle Match",
      "sourceTag": "R.A. 7920 Secs. 35, 38 & R.A. 10912",
      "prompt": "Why does **R.A. 7920 Section 35** prohibit issuing an electrical engineering license to a **corporation**, and what governs whether a foreign electrical engineer may sit for the Philippine licensure exam under **Section 38**?",
      "choices": [
        "EE practice is a personal qualification; foreign admission requires reciprocity granting Filipinos equal rights",
        "Corporations must first apply through the SEC for a PEE corporate seal; foreign admission needs only a DOLE work permit",
        "Only 100% foreign-owned corporations are barred; foreign engineers qualify automatically after 5 years of Philippine residence",
        "Corporations may be licensed if at least 25% of directors are RMEs; foreign admission is decided exclusively by IIEE"
      ],
      "answerIndex": 0,
      "solution": "- **Section 35 (Practice Not Allowed for Firms and Corporations):** Electrical engineering is a professional service based on **individual and personal qualifications**. Therefore, **no firm or corporation** may itself be registered or licensed to practice EE (licensed individuals may still organize partnerships/firms where licensed individuals personally perform and seal the engineering work).\n- **Section 38 (Foreign Reciprocity):** No foreign engineer shall take a Philippine board exam or be registered unless their home country specifically permits Filipino engineers to practice within its territorial limits on the **same basis** as its own citizens.",
      "calculatorTip": "Quick section map: **Sec. 35** = No Firms/Corps; **Sec. 36** = Posting of Certificates; **Sec. 37** = Certificate of Specialty (for IIEE-screened PEEs); **Sec. 38** = Foreign Reciprocity.",
      "trap": "Students often think engineering firms hold a corporate PRC license—only individual human beings can be licensed as PEE, REE, or RME!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 7920 Firms, Reciprocity & CPD"
      ]
    },
    {
      "id": "eslm-09",
      "number": 9,
      "subtopic": "R.A. 11285 (EEC Act)",
      "category": "Concept/Twist",
      "twistType": "Type 1 vs. Type 2 Cutoff Trap",
      "sourceTag": "R.A. 11285 (EEC Act of 2019)",
      "prompt": "Under **R.A. 11285 (Energy Efficiency and Conservation Act of 2019)**, an industrial plant consumes **$5{,}200{,}000\\text{ kWh}$** of electricity per year. How is the facility classified, and which certified energy professional must it appoint?",
      "choices": [
        "Type 1 Designated Establishment — must appoint a Certified Energy Conservation Officer (CECO)",
        "Grid-Connected Utility — must register directly with WESM as a generation company",
        "Exempt Establishment — only plants above $10{,}000{,}000\\text{ kWh/yr}$ are covered",
        "Type 2 Designated Establishment — must appoint a Certified Energy Manager (CEM)"
      ],
      "answerIndex": 3,
      "solution": "Under **R.A. 11285 (EEC Act)** and its DOE Implementing Rules, Designated Establishments are classified by annual energy consumption:\n\n- **Type 1 Designated Establishment:** **$500{,}000$ to $4{,}000{,}000\\text{ kWh/yr}$** $\\to$ must appoint a **Certified Energy Conservation Officer (CECO)**.\n- **Type 2 Designated Establishment:** **More than $4{,}000{,}000\\text{ kWh/yr}$** $\\to$ must employ a **Certified Energy Manager (CEM)** and undergo mandatory periodic energy audits.\n\nSince $5{,}200{,}000\\text{ kWh/yr} > 4{,}000{,}000\\text{ kWh/yr}$, the plant is a **Type 2 Designated Establishment** requiring a **CEM**.",
      "calculatorTip": "Simple cutoff rule: **0.5M–4M kWh/yr = Type 1 (CECO)**; **> 4M kWh/yr = Type 2 (CEM)**.",
      "trap": "Choice A picks Type 1 / CECO, forgetting the 4,000,000 kWh/yr boundary that promotes a facility to Type 2 / CEM.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "R.A. 11285 (EEC Act)"
      ]
    },
    {
      "id": "eslm-10",
      "number": 10,
      "subtopic": "Philippine Electrical Laws Comparison",
      "category": "Concept/Twist",
      "twistType": "Republic Act Number Swap Trap",
      "sourceTag": "R.A. 7832, 7920, 9136 & 11285",
      "prompt": "A distribution utility catches an illegal bypass jumper connected ahead of a customer's kWh meter and prosecutes the theft under the Philippine **Anti-Electricity and Electric Transmission Lines/Materials Pilferage Act of 1994**. Which Republic Act applies, and which earlier law did **R.A. 7920** repeal?",
      "choices": [
        "R.A. 9136 applies to pilferage; R.A. 7920 repealed R.A. 148",
        "R.A. 11285 applies to pilferage; R.A. 7920 repealed R.A. 418",
        "R.A. 7832 applies to pilferage; R.A. 7920 repealed R.A. 184",
        "R.A. 7832 applies to pilferage; R.A. 7920 repealed R.A. 841"
      ],
      "answerIndex": 2,
      "solution": "Keep the four flagship Philippine electrical Republic Acts crystal clear:\n\n- **R.A. 7832 (Dec 8, 1994):** Anti-Electricity and Electric Transmission Lines/Materials Pilferage Act — criminalizes jumpers, meter tampering, and line theft, and sets utility system-loss caps.\n- **R.A. 7920 (Feb 24, 1995):** New Electrical Engineering Law — **repealed R.A. No. 184** (Old EE Law of 1947).\n- **R.A. 9136 (June 8, 2001):** EPIRA — restructured power into Generation, Transmission, Distribution, Supply and created ERC, PSALM, TRANSCO, WESM.\n- **R.A. 11285 (Apr 12, 2019):** Energy Efficiency and Conservation (EEC) Act.",
      "calculatorTip": "Chronological mnemonic: **7832** (1994 Pilferage) -> **7920** (1995 EE Law, repealed **184**) -> **9136** (2001 EPIRA) -> **11285** (2019 EEC).",
      "trap": "Excel's R.A. 7920 Q13 loves scrambling the digits of **R.A. 184** into fake distractors like 148, 418, and 841—lock in **1-8-4**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Philippine Electrical Laws Comparison"
      ]
    },
    {
      "id": "eslm-11",
      "number": 11,
      "subtopic": "Fire Classes & Electrical Safety",
      "category": "Concept/Twist",
      "twistType": "Extinguisher Hazard Trap",
      "sourceTag": "OSH Standards / NFPA Fire Classes",
      "prompt": "Smoke and flames erupt inside an **energized $480\\text{ V}$ motor control center (MCC)** while the main feeder breaker is still closed. Which fire classification applies, and what extinguishing agent is safe to discharge?",
      "choices": [
        "Class A — pressurized water mist applied to cool the overheated copper busbars",
        "Class B — aqueous film-forming foam (AFFF) sprayed to blanket the steel cabinet",
        "Class D — wet chemical potassium acetate spray directed across the panel interior",
        "Class C — non-conductive $\\text{CO}_2$ or dry chemical extinguishing agent"
      ],
      "answerIndex": 3,
      "solution": "Fires involving **energized electrical equipment** belong to **Class C**.\n\n- You MUST use a **non-conductive** extinguishing agent such as **carbon dioxide ($\\text{CO}_2$)**, clean agent (Halotron/FM-200), or dry chemical.\n- **Water** (Class A) and conductive **foam** (Class B) can conduct high voltage directly back to the operator causing fatal electrocution.\n- Once the circuit is positively de-energized, the remaining burning insulation behaves like a Class A or B fire.",
      "calculatorTip": "Fire class anchor: **A** = Ash (wood/paper), **B** = Boil/Barrel (flammable liquids), **C** = Current (live electrical), **D** = Dust/Metals, **K** = Kitchen oils.",
      "trap": "Never pick water or AFFF foam for an energized panel—even if plastics are burning inside, live voltage makes it strictly **Class C**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Fire Classes & Electrical Safety"
      ]
    },
    {
      "id": "eslm-12",
      "number": 12,
      "subtopic": "OSH Hierarchy of Controls",
      "category": "Concept/Twist",
      "twistType": "Effectiveness Order Trap",
      "sourceTag": "OSH Standards & Hazard Control",
      "prompt": "An industrial plant replaces a flammable solvent used for cleaning motor windings with a **non-flammable water-based degreaser**. In the standard **Hierarchy of Controls**, what control level is this—and which level is always the **LEAST effective** (last line of defense)?",
      "choices": [
        "Engineering Control; Administrative Controls are the least effective tier",
        "Administrative Control; Engineering Controls are the least effective tier",
        "Elimination; Substitution is the least effective tier in the hierarchy",
        "Substitution; Personal Protective Equipment (PPE) is least effective"
      ],
      "answerIndex": 3,
      "solution": "From **most effective** to **least effective**, the five tiers of the **Hierarchy of Controls** are:\n\n1. **Elimination** — remove the hazard entirely.\n2. **Substitution** — replace the hazardous material/process with a safer alternative (swapping a flammable solvent for a non-flammable cleaner!).\n3. **Engineering Controls** — isolate people from the hazard (guards, interlocks, ventilation).\n4. **Administrative Controls** — change work procedures (permits, signs, training).\n5. **PPE (Personal Protective Equipment)** — **least effective** because the hazard remains present and protection fails if gear is worn improperly or damaged.",
      "calculatorTip": "Top-to-bottom acronym: **E-S-E-A-P** (**E**limination, **S**ubstitution, **E**ngineering, **A**dministrative, **P**PE).",
      "trap": "Students often think PPE is the 'most important' safety step because workers see helmets and gloves daily—in OSH engineering, PPE is ALWAYS the **last resort**.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "OSH Hierarchy of Controls"
      ]
    },
    {
      "id": "eslm-13",
      "number": 13,
      "subtopic": "OSH Incident vs. Accident & SDS",
      "category": "Concept/Twist",
      "twistType": "Near-Miss Classification Trap",
      "sourceTag": "OSH Standards / GHS SDS",
      "prompt": "During overhead switchgear installation, a heavy torque wrench slips from an electrician's pouch and crashes onto the concrete floor two meters beside a technician, causing **zero injuries and zero equipment damage**. Under OSH terminology, how is this event classified—and what document must be consulted before handling insulating transformer oil?",
      "choices": [
        "Recordable accident; Material Safety Data Sheet (MSDS/SDS)",
        "Near-miss incident; Safety Data Sheet (MSDS/SDS)",
        "Routine workplace hazard; Electrical Bill of Materials (BOM)",
        "Near-miss incident; Lockout/Tagout (LOTO) Clearance Certificate"
      ],
      "answerIndex": 1,
      "solution": "- **Incident (Near-Miss):** An unplanned, undesired event that **could have** resulted in injury or damage, yet fortunately caused **no injury and no property damage**. Safety teams still investigate near-misses to fix root causes (like missing tool lanyards) before a real **accident** occurs.\n- **MSDS / SDS (Material Safety Data Sheet / Safety Data Sheet):** The standardized 16-section chemical reference supplied by manufacturers detailing physical/health hazards, safe handling, PPE, spill response, and emergency first-aid procedures for hazardous substances such as transformer oil or battery acid.",
      "calculatorTip": "Keyword split: Injury or damage occurred = **Accident**; Close call with NO injury and NO damage = **Incident (near-miss)**.",
      "trap": "Never dismiss a near-miss as 'nothing happened' or label it an 'accident'—OSH exams specifically test the Incident vs. Accident boundary!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "OSH Incident vs. Accident & SDS"
      ]
    },
    {
      "id": "eslm-14",
      "number": 14,
      "subtopic": "Engineering Management Functions",
      "category": "Concept/Twist",
      "twistType": "POLC Function & Role Trap",
      "sourceTag": "Medina Engineering Management",
      "prompt": "Midway through a 12-week substation retrofit, an engineering supervisor compares actual cable-pulling footage against the baseline schedule, discovers a 15% shortfall, and reallocates two technicians to bring progress back on target. Which of the four core management functions (**POLC**) is being performed?",
      "choices": [
        "Planning",
        "Organizing",
        "Leading",
        "Controlling"
      ],
      "answerIndex": 3,
      "solution": "Review the four core functions of management (**POLC**):\n\n- **Planning:** Setting objectives and deciding future courses of action ahead of time (note: a middle-level **division manager** focuses on intermediate planning—setting subunit goals).\n- **Organizing:** Grouping tasks, defining authority, and assigning resources into a structure.\n- **Leading (Directing):** Motivating, communicating with, and guiding team members.\n- **Controlling:** **Measuring actual performance**, **comparing it against the plan/standard**, and **taking corrective action** when deviations appear—which is exactly what the supervisor did here!",
      "calculatorTip": "Whenever you see the 3-step feedback loop **Measure -> Compare to Plan -> Correct**, the answer is always **Controlling**.",
      "trap": "Choice A (Planning) sets the original target **before** work starts; monitoring actual output and fixing shortfalls during execution is **Controlling**.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Engineering Management Functions"
      ]
    },
    {
      "id": "eslm-15",
      "number": 15,
      "subtopic": "PERT Expected Time & Variance",
      "category": "Computation",
      "twistType": "Adding Standard Deviations Trap",
      "sourceTag": "PERT / CPM Project Management",
      "prompt": "The critical path of a switchgear upgrade consists of three sequential activities with optimistic, most likely, and pessimistic durations $(t_o, t_m, t_p)$ in days: **A** $(4, 7, 10)$, **B** $(6, 9, 18)$, and **C** $(3, 6, 15)$. What are the project's expected duration **$T_E$** and critical-path standard deviation **$\\sigma_{\\text{path}}$**?",
      "choices": [
        "$T_E = 24\\text{ days}$, $\\sigma_{\\text{path}} = 3.0\\text{ days}$",
        "$T_E = 24\\text{ days}$, $\\sigma_{\\text{path}} = 5.0\\text{ days}$",
        "$T_E = 26\\text{ days}$, $\\sigma_{\\text{path}} = 3.0\\text{ days}$",
        "$T_E = 24\\text{ days}$, $\\sigma_{\\text{path}} = 9.0\\text{ days}$"
      ],
      "answerIndex": 0,
      "solution": "Compute expected time $t_e = (t_o + 4t_m + t_p)/6$ and variance $\\sigma^2 = [(t_p - t_o)/6]^2$ for each critical activity:\n\n- **Activity A:** $t_{eA} = (4 + 28 + 10)/6 = 7\\text{ d}$; $\\sigma_A = (10 - 4)/6 = 1\\text{ d} \\implies \\sigma_A^2 = 1$\n- **Activity B:** $t_{eB} = (6 + 36 + 18)/6 = 10\\text{ d}$; $\\sigma_B = (18 - 6)/6 = 2\\text{ d} \\implies \\sigma_B^2 = 4$\n- **Activity C:** $t_{eC} = (3 + 24 + 15)/6 = 7\\text{ d}$; $\\sigma_C = (15 - 3)/6 = 2\\text{ d} \\implies \\sigma_C^2 = 4$\n\nSum expected times and **variances** along the critical path:\n\n$$T_E = 7 + 10 + 7 = 24\\text{ days}, \\quad \\sigma_{\\text{path}}^2 = 1 + 4 + 4 = 9 \\implies \\sigma_{\\text{path}} = \\sqrt{9} = 3.0\\text{ days}$$",
      "calculatorTip": "Use `sqrt(((10-4)/6)^2 + ((18-6)/6)^2 + ((15-3)/6)^2) = 3`. Variances ADD; standard deviations do NOT add directly!",
      "trap": "Choice B falls for the #1 PERT trap—adding $\\sigma_A + \\sigma_B + \\sigma_C = 1 + 2 + 2 = 5.0$; Choice D forgets to take the square root of the variance (`9.0`).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "PERT Expected Time & Variance"
      ]
    },
    {
      "id": "eslm-16",
      "number": 16,
      "subtopic": "CPM Slack & Project Crashing",
      "category": "Computation",
      "twistType": "Crashing Non-Critical Path Trap",
      "sourceTag": "PERT / CPM Project Management",
      "prompt": "A transformer commissioning project has two parallel paths from Start to Finish: **Path 1** (`A = 5 days`, `B = 9 days`) and **Path 2** (`C = 4 days`, `D = 7 days`). Crashing costs per day saved are: **A** = ₱12,000/day, **B** = ₱8,000/day, and **C** = ₱5,000/day. What is Activity **D**'s slack, and which activity must you crash first to shorten the total project by **1 day** at minimum cost?",
      "choices": [
        "Slack of D = 3 days; crash Activity C at ₱5,000/day",
        "Slack of D = 3 days; crash Activity B at ₱8,000/day",
        "Slack of D = 0 days; crash Activity B at ₱8,000/day",
        "Slack of D = 2 days; crash Activity A at ₱12,000/day"
      ],
      "answerIndex": 1,
      "solution": "Find the duration of both parallel paths:\n\n- **Path 1 (A $\\to$ B):** $5 + 9 =$ **$14\\text{ days}$** (longest path = **Critical Path**, Slack $= 0$).\n- **Path 2 (C $\\to$ D):** $4 + 7 =$ **$11\\text{ days}$** (non-critical path).\n\nActivity D sits on Path 2, so its slack is $14 - 11 =$ **$3\\text{ days}$**.\n\nTo shorten the entire project by 1 day, you MUST crash an activity on the **Critical Path** (Path 1: A or B). Comparing critical-path slopes, **Activity B (₱8,000/day)** is cheaper than Activity A (₱12,000/day). Crashing Activity C (₱5,000/day) would save **zero** project days because Path 2 already finishes 3 days early!",
      "calculatorTip": "Step 1: Find longest path (`max(14, 11) = 14`). Step 2: Non-critical slack = `14 - 11 = 3`. Step 3: Pick cheapest cost strictly ON the critical path (`min(12k, 8k) = 8k`).",
      "trap": "Choice A is the classic CPM crashing trap—picking the overall cheapest activity (C at ₱5,000/day) even though it is NOT on the critical path!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "CPM Slack & Project Crashing"
      ]
    },
    {
      "id": "eslm-17",
      "number": 17,
      "subtopic": "Crystal Lattice Geometry",
      "category": "Computation",
      "twistType": "FCC vs. BCC Diagonal Trap",
      "sourceTag": "Excel Material Science Notes",
      "prompt": "Pure copper crystallizes in a **Face-Centered Cubic (FCC)** lattice with an atomic radius of **$R = 0.128\\text{ nm}$**. What is its cubic lattice parameter **$a$**, number of atoms per unit cell **$n$**, and coordination number **$\\text{CN}$**?",
      "choices": [
        "$a = 0.256\\text{ nm}$, $n = 1$, $\\text{CN} = 6$",
        "$a = 0.296\\text{ nm}$, $n = 2$, $\\text{CN} = 8$",
        "$a = 0.362\\text{ nm}$, $n = 4$, $\\text{CN} = 12$",
        "$a = 0.512\\text{ nm}$, $n = 4$, $\\text{CN} = 12$"
      ],
      "answerIndex": 2,
      "solution": "In a **Face-Centered Cubic (FCC)** unit cell:\n\n- **Atoms per cell:** $n = 8(1/8) + 6(1/2) = 4$ atoms.\n- **Coordination number:** $\\text{CN} = 12$ nearest neighbors.\n- **Touching direction:** Atoms touch along the **face diagonal** ($a\\sqrt{2} = 4R$), giving:\n\n$$a = \\frac{4R}{\\sqrt{2}} = 2\\sqrt{2}\\,R = 2\\sqrt{2}(0.128\\text{ nm}) \\approx 0.3620\\text{ nm}$$",
      "calculatorTip": "Key in `4 * 0.128 / sqrt(2) = 0.3620`. Memorize FCC = `(n=4, CN=12, 4R/sqrt(2))` and BCC = `(n=2, CN=8, 4R/sqrt(3))`.",
      "trap": "Choice B uses the BCC body-diagonal formula $4R/\\sqrt{3} = 0.296\\text{ nm}$; Choice D forgets to divide $4R$ by $\\sqrt{2}$.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Crystal Lattice Geometry"
      ]
    },
    {
      "id": "eslm-18",
      "number": 18,
      "subtopic": "Theoretical Crystal Density",
      "category": "Computation",
      "twistType": "nm-to-cm Unit & n-Count Trap",
      "sourceTag": "Material Science Fundamentals",
      "prompt": "Room-temperature $\\alpha$-iron has a **Body-Centered Cubic (BCC)** crystal structure with lattice edge length **$a = 0.2866\\text{ nm}$** and atomic weight **$A = 55.85\\text{ g/mol}$**. Using $N_A = 6.022 \\times 10^{23}\\text{ atoms/mol}$, what is its theoretical density **$\\rho$**?",
      "choices": [
        "$3.94\\text{ g/cm}^3$",
        "$8.94\\text{ g/cm}^3$",
        "$15.76\\text{ g/cm}^3$",
        "$7.88\\text{ g/cm}^3$"
      ],
      "answerIndex": 3,
      "solution": "First convert lattice parameter $a$ from nanometers to centimeters ($1\\text{ nm} = 10^{-7}\\text{ cm}$):\n\n$$a = 0.2866 \\times 10^{-7}\\text{ cm} = 2.866 \\times 10^{-8}\\text{ cm}$$\n\nFor a **BCC** unit cell, $n = 2$ atoms and $V_c = a^3 = (2.866 \\times 10^{-8})^3 = 2.354 \\times 10^{-23}\\text{ cm}^3$. Plug into the theoretical density formula:\n\n$$\\rho = \\frac{nA}{V_c N_A} = \\frac{2(55.85)}{(2.354 \\times 10^{-23})(6.022 \\times 10^{23})} \\approx 7.88\\text{ g/cm}^3$$\n\nSanity check: real iron/steel has density $\\approx 7.87\\text{ g/cm}^3$!",
      "calculatorTip": "Compute `(2 * 55.85) / ((0.2866e-7)^3 * 6.022e23) = 7.879`. Always check against known metal densities (Fe ~ 7.9, Cu ~ 8.9, Al ~ 2.7 g/cm³).",
      "trap": "Choice C plugs in $n = 4$ (FCC) instead of $n = 2$ (BCC), doubling the answer to `15.76`; Choice A uses $n = 1$ (SC), halving it to `3.94`.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Theoretical Crystal Density"
      ]
    },
    {
      "id": "eslm-19",
      "number": 19,
      "subtopic": "Atomic Packing Factor & Voids",
      "category": "Computation",
      "twistType": "Filled vs. Empty Space Trap",
      "sourceTag": "Excel Material Science Notes",
      "prompt": "A metal crystallizes in a **Body-Centered Cubic (BCC)** lattice. Treating its atoms as identical hard spheres, approximately what percentage of the unit cell volume is **empty (void) space**?",
      "choices": [
        "$26.0\\%$",
        "$32.0\\%$",
        "$47.6\\%$",
        "$68.0\\%$"
      ],
      "answerIndex": 1,
      "solution": "For a **BCC** crystal ($n = 2$, $a = 4R/\\sqrt{3}$), the **Atomic Packing Factor (APF)**—the fraction **filled** by solid atoms—is:\n\n$$\\text{APF}_{\\text{BCC}} = \\frac{2 \\cdot \\frac{4}{3}\\pi R^3}{(4R/\\sqrt{3})^3} = \\frac{\\pi\\sqrt{3}}{8} \\approx 0.6802 = 68.0\\%$$\n\nTherefore, the **empty (void) space** inside the BCC unit cell is:\n\n$$\\text{Void \\%} = 100\\% - 68.0\\% = 32.0\\%$$",
      "calculatorTip": "Check `100 * (1 - pi * sqrt(3) / 8) = 31.98%`. Quick void table: SC = `47.6%`, BCC = `32.0%`, FCC/HCP = `26.0%`.",
      "trap": "Choice D (`68.0%`) is the **filled** APF—classic misread when a question asks for **empty void space** instead of packed volume!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Atomic Packing Factor & Voids"
      ]
    },
    {
      "id": "eslm-20",
      "number": 20,
      "subtopic": "X-Ray Diffraction (Bragg's Law)",
      "category": "Computation",
      "twistType": "2-Theta Diffraction Angle Trap",
      "sourceTag": "Excel Material Science Q50 Bridge",
      "prompt": "In an X-ray diffraction (XRD) test using monochromatic X-rays of wavelength **$\\lambda = 0.154\\text{ nm}$**, a first-order ($n = 1$) reflection peak is recorded at a **diffraction angle of $2\\theta = 43.4^\\circ$**. What is the interplanar spacing **$d$** between those crystal planes?",
      "choices": [
        "$0.112\\text{ nm}$",
        "$0.154\\text{ nm}$",
        "$0.208\\text{ nm}$",
        "$0.417\\text{ nm}$"
      ],
      "answerIndex": 2,
      "solution": "Bragg's Law requires the **Bragg angle $\\theta$**, which is HALF of the measured diffraction angle $2\\theta$:\n\n$$\\theta = \\frac{2\\theta}{2} = \\frac{43.4^\\circ}{2} = 21.7^\\circ$$\n\nNow solve $n\\lambda = 2d\\sin\\theta$ for $d$ with $n = 1$:\n\n$$d = \\frac{n\\lambda}{2\\sin\\theta} = \\frac{1(0.154\\text{ nm})}{2\\sin(21.7^\\circ)} = \\frac{0.154}{2(0.36975)} \\approx 0.2083\\text{ nm}$$",
      "calculatorTip": "Ensure DEG mode, halve `43.4 / 2 = 21.7`, then compute `0.154 / (2 * sin(21.7)) = 0.2083`.",
      "trap": "Choice A (`0.112 nm`) forgets to divide $2\\theta = 43.4^\\circ$ by 2 before taking $\\sin\\theta$; Choice D (`0.417 nm`) drops the factor of 2 in the denominator.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "X-Ray Diffraction (Bragg's Law)"
      ]
    },
    {
      "id": "eslm-21",
      "number": 21,
      "subtopic": "Hall–Petch Grain Refinement",
      "category": "Computation",
      "twistType": "Micrometer-to-Meter & Root Trap",
      "sourceTag": "Excel Material Science Q43 Bridge",
      "prompt": "A copper alloy obeys the **Hall–Petch equation** $\\sigma_y = \\sigma_0 + k_y d^{-1/2}$, where $\\sigma_0 = 70\\text{ MPa}$ and $k_y = 0.14\\text{ MPa}\\cdot\\text{m}^{1/2}$. Originally its average grain diameter is $d_1 = 100\\text{ }\\mu\\text{m}$ ($\\sigma_{y1} = 84\\text{ MPa}$). If grain refinement shrinks the average grain diameter to **$d_2 = 25\\text{ }\\mu\\text{m}$**, what is the new yield strength **$\\sigma_{y2}$**?",
      "choices": [
        "$77\\text{ MPa}$",
        "$98\\text{ MPa}$",
        "$126\\text{ MPa}$",
        "$168\\text{ MPa}$"
      ],
      "answerIndex": 1,
      "solution": "Convert the refined grain diameter $d_2 = 25\\text{ }\\mu\\text{m}$ into meters to match $k_y$:\n\n$$d_2 = 25 \\times 10^{-6}\\text{ m} \\implies \\sqrt{d_2} = 5 \\times 10^{-3}\\text{ m}^{1/2}$$\n\nSubstitute into the Hall–Petch relation:\n\n$$\\sigma_{y2} = 70 + \\frac{0.14}{5 \\times 10^{-3}} = 70 + 28 = 98\\text{ MPa}$$\n\nIntuition check: shrinking grain size by $4\\times$ ($100 \\to 25\\text{ }\\mu\\text{m}$) doubles the boundary strengthening term ($14 \\to 28\\text{ MPa}$), raising $\\sigma_y$ from $84$ to $98\\text{ MPa}$!",
      "calculatorTip": "Type `70 + 0.14 / sqrt(25e-6) = 98`. Smaller grains = MORE grain boundaries blocking dislocations = STRONGER metal.",
      "trap": "Choice C (`126 MPa`) mistakenly quadruples the `14 MPa` term (forgetting the square root on $d$); Choice D (`168 MPa`) doubles the entire `84 MPa` instead of only the $k_y/\\sqrt{d}$ term.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Hall–Petch Grain Refinement"
      ]
    },
    {
      "id": "eslm-22",
      "number": 22,
      "subtopic": "Modulus of Resilience & Ductility",
      "category": "Computation",
      "twistType": "Elastic Energy Unit Trap",
      "sourceTag": "Excel Material Science Notes",
      "prompt": "A structural steel specimen with elastic modulus **$E = 200\\text{ GPa}$**, yield strength **$\\sigma_y = 400\\text{ MPa}$**, and original gauge length **$L_0 = 50\\text{ mm}$** stretches to **$L_f = 62\\text{ mm}$** at fracture. What are its **Modulus of Resilience ($U_r$)** and **Percent Elongation ($\\%\\text{EL}$)**?",
      "choices": [
        "$U_r = 400\\text{ kJ/m}^3$, $\\%\\text{EL} = 24.0\\%$",
        "$U_r = 800\\text{ kJ/m}^3$, $\\%\\text{EL} = 24.0\\%$",
        "$U_r = 400\\text{ kJ/m}^3$, $\\%\\text{EL} = 19.4\\%$",
        "$U_r = 1.00\\text{ MJ/m}^3$, $\\%\\text{EL} = 24.0\\%$"
      ],
      "answerIndex": 0,
      "solution": "1. **Modulus of Resilience** (elastic triangle area up to yield):\n\n$$U_r = \\frac{\\sigma_y^2}{2E} = \\frac{(400 \\times 10^6\\text{ Pa})^2}{2(200 \\times 10^9\\text{ Pa})} = \\frac{1.6 \\times 10^{17}}{4.0 \\times 10^{11}} = 4.0 \\times 10^5\\text{ J/m}^3 = 400\\text{ kJ/m}^3$$\n\n2. **Percent Elongation** (ductility based on **original** gauge length $L_0$):\n\n$$\\%\\text{EL} = \\frac{L_f - L_0}{L_0} \\times 100\\% = \\frac{62 - 50}{50} \\times 100\\% = 24.0\\%$$",
      "calculatorTip": "Fast unit shortcut: keep $\\sigma_y$ and $E$ both in MPa (`400^2 / (2 * 200000) = 0.40 MJ/m³ = 400 kJ/m³`).",
      "trap": "Choice B (`800 kJ/m³`) drops the $1/2$ triangle factor; Choice C (`19.4%`) divides by $L_f = 62$ instead of original length $L_0 = 50$.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Modulus of Resilience & Ductility"
      ]
    },
    {
      "id": "eslm-23",
      "number": 23,
      "subtopic": "Constrained Thermal Stress",
      "category": "Computation",
      "twistType": "Tension vs. Compression Sign Trap",
      "sourceTag": "April 2025 ESAS Bridge",
      "prompt": "An aluminum busbar (**$E = 70\\text{ GPa}$**, **$\\alpha = 23 \\times 10^{-6}\\text{ }^\\circ\\text{C}^{-1}$**) is rigidly clamped at both ends between immovable substation supports at **$25^\\circ\\text{C}$** with zero initial stress. If an overload heats the busbar to **$75^\\circ\\text{C}$**, what thermal stress develops inside the bar?",
      "choices": [
        "$0\\text{ MPa}$ (free thermal expansion produces no stress)",
        "$80.5\\text{ MPa}$ tensile stress",
        "$80.5\\text{ MPa}$ compressive stress",
        "$120.8\\text{ MPa}$ compressive stress"
      ],
      "answerIndex": 2,
      "solution": "Because both ends are **rigidly clamped**, the busbar tries to expand when heated by $\\Delta T = 75 - 25 = +50^\\circ\\text{C}$, but the immovable walls push back—creating **compressive stress**:\n\n$$\\sigma_{\\text{th}} = -E \\alpha \\Delta T = -(70 \\times 10^9\\text{ Pa})(23 \\times 10^{-6}\\text{ }^\\circ\\text{C}^{-1})(50^\\circ\\text{C}) = -80.5 \\times 10^6\\text{ Pa}$$\n\nSo the busbar develops **$80.5\\text{ MPa}$ compressive stress** (notice bar length $L$ cancels out!).",
      "calculatorTip": "Type `70e3 * 23e-6 * (75 - 25) = 80.5 MPa`. Heating a constrained bar = **Compression**; Cooling a constrained bar = **Tension**.",
      "trap": "Choice B gets the right number (`80.5 MPa`) with the wrong sign (tensile instead of compressive); Choice D uses `75 °C` directly instead of $\\Delta T = 50^\\circ\\text{C}$!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Constrained Thermal Stress"
      ]
    },
    {
      "id": "eslm-24",
      "number": 24,
      "subtopic": "Iron–Carbon Lever Rule",
      "category": "Computation",
      "twistType": "Opposite Lever Arm Trap",
      "sourceTag": "Material Science Phase Diagrams",
      "prompt": "A slow-cooled plain-carbon steel containing **$C_0 = 0.40\\text{ wt\\% C}$** sits just below the eutectoid temperature ($727^\\circ\\text{C}$), where equilibrium **ferrite ($\\alpha$)** contains **$C_\\alpha = 0.02\\text{ wt\\% C}$** and **cementite ($\\text{Fe}_3\\text{C}$)** contains **$C_{\\text{Fe}_3\\text{C}} = 6.70\\text{ wt\\% C}$**. Using the **Lever Rule**, what percentage by weight of the steel is **total ferrite ($\\alpha$)**?",
      "choices": [
        "$5.7\\%$",
        "$50.0\\%$",
        "$94.3\\%$",
        "$96.0\\%$"
      ],
      "answerIndex": 2,
      "solution": "By the **Inverse Lever Rule**, the weight fraction of the left phase (ferrite, $\\alpha$) equals the **opposite** right lever arm divided by the full tie-line width:\n\n$$W_\\alpha = \\frac{C_{\\text{Fe}_3\\text{C}} - C_0}{C_{\\text{Fe}_3\\text{C}} - C_\\alpha} = \\frac{6.70 - 0.40}{6.70 - 0.02} = \\frac{6.30}{6.68} \\approx 0.9431 = 94.3\\%$$\n\nSanity check: $0.40\\%\\text{ C}$ is very close to nearly-pure iron ($0.02\\%\\text{ C}$), so almost all the alloy MUST be ferrite ($94.3\\%$), with only $5.7\\%$ cementite!",
      "calculatorTip": "Compute `(6.70 - 0.40) / (6.70 - 0.02) * 100 = 94.31%`. Always verify with physical intuition: low-carbon steel is mostly ferrite!",
      "trap": "Choice A (`5.7%`) puts $(C_0 - C_\\alpha)$ on top—that gives the **cementite** fraction instead of the **ferrite** fraction!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Iron–Carbon Lever Rule"
      ]
    },
    {
      "id": "eslm-25",
      "number": 25,
      "subtopic": "Steel Phases & Heat Treatments",
      "category": "Concept/Twist",
      "twistType": "Quench vs. Temper Sequence Trap",
      "sourceTag": "Excel Material Science Q31–Q39",
      "prompt": "A medium-carbon steel shaft ($0.60\\%\\text{ C}$) is heated above $727^\\circ\\text{C}$ into the FCC **austenite** region, **rapidly quenched** in water, and then reheated to **$400^\\circ\\text{C}$** for one hour before cooling. What phase forms during the water quench, and what is the purpose of the $400^\\circ\\text{C}$ reheating step?",
      "choices": [
        "Pearlite forms during rapid water quenching; reheating is normalizing to raise surface carbon content",
        "Martensite forms via diffusionless quenching; reheating is tempering to restore toughness",
        "Ferrite forms during rapid water quenching; reheating is full annealing to convert steel to cast iron",
        "Cementite forms during rapid water quenching; reheating is case hardening to refine grain boundaries"
      ],
      "answerIndex": 1,
      "solution": "- **Quenching** cools FCC austenite so rapidly that carbon atoms have **no time to diffuse**, triggering a **diffusionless (martensitic) transformation** into super-hard, brittle **BCT Martensite**.\n- Because as-quenched martensite can shatter under shock, **Tempering** reheats it to an intermediate temperature ($250^\\circ\\text{C}\\text{–}650^\\circ\\text{C}$) so fine carbides precipitate—sacrificing a small amount of hardness to gain huge **toughness and ductility**.\n- Remember also: **Steel** has $< 2.11\\%\\text{ C}$, while **Cast Iron** has $> 2.11\\%\\text{ C}$; slow furnace cooling (**annealing**) or air cooling (**normalizing**) transforms austenite into layered **pearlite** (ferrite + cementite).",
      "calculatorTip": "Heat-treatment map: Furnace cool = **Annealing** (softest); Air cool = **Normalizing**; Water/Oil rapid cool = **Quenching** (**Martensite**); Moderate reheat = **Tempering** (toughness).",
      "trap": "Students often mix up **Annealing** (heats **above** critical temp + slow furnace cool to soften) with **Tempering** (reheats already-quenched martensite **below** $727^\\circ\\text{C}$ to add toughness).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Steel Phases & Heat Treatments"
      ]
    },
    {
      "id": "eslm-26",
      "number": 26,
      "subtopic": "Polymers & Thermosets",
      "category": "Concept/Twist",
      "twistType": "Cross-Link Remelting Trap",
      "sourceTag": "Excel Material Science Notes",
      "prompt": "Cast-resin dry-type power transformers encapsulate their copper windings in cured **epoxy resin** (a **thermosetting polymer**) rather than polyethylene (a **thermoplastic**). Why can cured epoxy **NOT** be melted and reshaped when reheated?",
      "choices": [
        "Epoxy is composed purely of tightly packed metallic ions held together by free valence electrons",
        "Epoxy is a naturally occurring crystalline ceramic whose melting point exceeds $3{,}000^\\circ\\text{C}$",
        "Epoxy consists only of weak van der Waals bonds that freeze permanently once cooled to room temperature",
        "Epoxy chains form a rigid 3D covalent cross-linked network that chars before melting"
      ],
      "answerIndex": 3,
      "solution": "- **Thermoplastics** (PE, PP, PVC, Nylon, PEEK, PLA) have separate linear/branched polymer chains held together by weak secondary (van der Waals) forces—heating softens those weak attractions so they **melt and can be recycled**.\n- **Thermosets** (epoxy, phenolic/Bakelite, melamine) form dense **3D covalent cross-links** during curing. Those strong primary bonds hold the whole piece together like one giant molecule—so instead of softening when overheated, a thermoset stays rigid until it eventually **chars/decomposes**.",
      "calculatorTip": "Polymer recall: **Thermoplastic** = melts & recycles (weak inter-chain bonds); **Thermoset** = permanently cross-linked 3D network (chars, never remelts).",
      "trap": "Do not confuse **thermosets** (heavily cross-linked, rigid) with **vulcanized elastomers** (lightly cross-linked with sulfur so chains stretch and snap back).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Polymers & Thermosets"
      ]
    },
    {
      "id": "eslm-27",
      "number": 27,
      "subtopic": "Composite Rule of Mixtures",
      "category": "Computation",
      "twistType": "Longitudinal vs. Transverse Trap",
      "sourceTag": "Material Science Composites",
      "prompt": "A continuous carbon-fiber-reinforced polymer (CFRP) transmission crossarm contains **$40\\%$ by volume** aligned carbon fibers ($E_f = 250\\text{ GPa}$) embedded in an epoxy matrix ($E_m = 4\\text{ GPa}$). What is the composite's **longitudinal elastic modulus ($E_{cl}$)** loaded **parallel** to the fibers?",
      "choices": [
        "$6.60\\text{ GPa}$",
        "$102.4\\text{ GPa}$",
        "$127.0\\text{ GPa}$",
        "$151.6\\text{ GPa}$"
      ],
      "answerIndex": 1,
      "solution": "With fiber volume fraction $V_f = 0.40$, the matrix volume fraction is $V_m = 1 - 0.40 = 0.60$. For loading **parallel** to continuous fibers (isostrain condition), apply the longitudinal **Rule of Mixtures**:\n\n$$E_{cl} = E_f V_f + E_m V_m = (250)(0.40) + (4)(0.60) = 100.0 + 2.4 = 102.4\\text{ GPa}$$\n\n(By contrast, loading **perpendicular** to the fibers gives the transverse isostress modulus $E_{ct} = (0.40/250 + 0.60/4)^{-1} \\approx 6.60\\text{ GPa}$, showing how strongly anisotropic fiber composites are!)",
      "calculatorTip": "Type `0.40 * 250 + 0.60 * 4 = 102.4`. Parallel to fibers = weighted average (like springs in parallel); Perpendicular = harmonic mean (springs in series).",
      "trap": "Choice A (`6.60 GPa`) computes the **transverse** modulus; Choice D (`151.6 GPa`) accidentally swaps $V_f = 0.40$ and $V_m = 0.60$!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Composite Rule of Mixtures"
      ]
    },
    {
      "id": "eslm-28",
      "number": 28,
      "subtopic": "Matthiessen's Rule & Semiconductors",
      "category": "Concept/Twist",
      "twistType": "Opposite Temperature Trend Trap",
      "sourceTag": "Material Science Electrical Props",
      "prompt": "When temperature rises from $25^\\circ\\text{C}$ to $100^\\circ\\text{C}$, how does the electrical resistivity change in **pure copper** versus **intrinsic silicon**—and which dopant element turns silicon into an **n-type** semiconductor?",
      "choices": [
        "Copper resistivity increases; Silicon resistivity decreases; Phosphorus (Group V) creates n-type silicon",
        "Both Copper and Silicon resistivity increase; Boron (Group III) creates n-type silicon",
        "Copper resistivity decreases; Silicon resistivity increases; Phosphorus (Group V) creates n-type silicon",
        "Copper resistivity increases; Silicon resistivity decreases; Boron (Group III) creates n-type silicon"
      ],
      "answerIndex": 0,
      "solution": "- **Metals (Copper) — Matthiessen's Rule ($\\rho_{\\text{total}} = \\rho_t + \\rho_i + \\rho_d$):** Raising temperature boosts thermal atomic vibrations ($\\rho_t$), scattering free electrons more frequently so resistivity **increases**.\n- **Semiconductors (Silicon):** Raising temperature excites **exponentially more** electrons across the energy band gap into the conduction band (creating electron–hole pairs), causing conductivity $\\sigma = n|e|\\mu_e + p|e|\\mu_h$ to surge and resistivity to **decrease**.\n- **n-type doping:** Adding a **Group V** pentavalent donor (**Phosphorus, Arsenic, or Antimony** — 5 valence electrons) donates an extra negative free **electron**; Group III elements (Boron, Aluminum, Gallium) create **p-type** silicon (holes).",
      "calculatorTip": "Quick sign check: Metals = **PTC** (hotter $\\to$ higher $R$); Semiconductors = **NTC** (hotter $\\to$ lower $R$). **n-type = Group V (5)**; **p-type = Group III (3)**.",
      "trap": "Choice D gets the temperature physics right but flips the doping group—remember **n**egative electron = extra 5th electron (**Group V** like Phosphorus), NOT Group III Boron!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Matthiessen's Rule & Semiconductors"
      ]
    },
    {
      "id": "eslm-29",
      "number": 29,
      "subtopic": "Magnetic Properties & Curie Temp",
      "category": "Concept/Twist",
      "twistType": "Curie Phase Transition Trap",
      "sourceTag": "Excel Material Science Notes p.3",
      "prompt": "When ferromagnetic iron is heated above its **Curie temperature ($T_C \\approx 768^\\circ\\text{C}$)**, which magnetic state does it enter—and what magnetic phenomenon causes alternating elastic expansion/contraction that produces the audible $120\\text{ Hz}$ hum in a $60\\text{ Hz}$ power transformer core?",
      "choices": [
        "Diamagnetic; magnetic saturation",
        "Paramagnetic; magnetostriction",
        "Antiferromagnetic; piezoelectricity",
        "Superconducting; hysteresis lag"
      ],
      "answerIndex": 1,
      "solution": "- **Curie Temperature ($T_C$):** Above $T_C$, thermal agitation breaks up aligned ferromagnetic domains, so a ferromagnetic (or ferrimagnetic) material loses its permanent/strong magnetism and becomes **paramagnetic** (weakly positive susceptibility).\n- **Magnetostriction:** The phenomenon where a ferromagnetic core slightly changes its physical dimensions (stretches and shrinks) in response to an applied magnetic field. Because core strain responds to both positive and negative flux peaks each cycle, a $60\\text{ Hz}$ transformer hums primarily at **$2f = 120\\text{ Hz}$**!",
      "calculatorTip": "Two Excel Page 3 definitions to lock in: Above **Curie Temp** $\\to$ **Paramagnetic**; Magnetic field causes shape change $\\to$ **Magnetostriction** (mechanical stress causing voltage = **Piezoelectricity**).",
      "trap": "Choice A mistakenly thinks iron turns **diamagnetic** above $T_C$; Choice C confuses **magnetostriction** (magnetic field $\\to$ strain) with **piezoelectricity** (electric field $\\leftrightarrow$ strain).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Magnetic Properties & Curie Temp"
      ]
    },
    {
      "id": "eslm-30",
      "number": 30,
      "subtopic": "Galvanic Corrosion & Alloy Protection",
      "category": "Concept/Twist",
      "twistType": "Sacrificial Anode vs. Noble Coating",
      "sourceTag": "Excel Material Science Q7 & Q23",
      "prompt": "A galvanized steel transmission-tower leg (coated with **Zinc**) and a tin-plated steel bracket (coated with **Tin**) both suffer deep scratches exposing the bare steel underneath to salty coastal air. What happens at each scratch—and which alloying element makes **stainless steel** corrosion-resistant?",
      "choices": [
        "Zinc acts as a sacrificial anode while Tin accelerates steel rusting; Chromium protects stainless steel",
        "Tin acts as a sacrificial anode while Zinc accelerates steel rusting; Nickel alone protects stainless steel",
        "Both Zinc and Tin immediately stop protecting exposed steel once scratched; Manganese protects stainless steel",
        "Exposed bare steel acts as the sacrificial anode under both coatings; Carbon alone protects stainless steel"
      ],
      "answerIndex": 0,
      "solution": "Check the **Galvanic Series** (active/anodic $\\to$ noble/cathodic: Mg, **Zn**, Al, **Steel/Fe**, **Sn**, **Cu**, Ag, Au):\n\n- **Galvanized steel (Zinc on Steel):** Zinc is **more anodic (active)** than iron. Even if scratched, zinc corrodes preferentially (**sacrificial anode**), sending protective electrons into the exposed steel (**cathodic protection**).\n- **Tin-plated or Copper-plated steel:** Tin and copper are **more noble (cathodic)** than iron. Once scratched, the tiny exposed steel patch becomes the **anode** connected to a huge cathode, causing rapid localized pitting rust!\n- **Stainless Steel:** Contains at least **$11\\text{–}12\\%$ Chromium (Cr)**, which spontaneously forms an ultra-thin, self-healing passive **chromium oxide ($\\text{Cr}_2\\text{O}_3$)** layer.",
      "calculatorTip": "Corrosion rule: Active metal = **Anode** (corrodes first!). **Zinc** sacrifices itself to save **Steel**; **Chromium** passivates **Stainless Steel**.",
      "trap": "Students often assume **any** metal paint/plating stops rust the same way—only a coating **more anodic** than steel (like Zinc) provides sacrificial cathodic protection across a scratch!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Galvanic Corrosion & Alloy Protection"
      ]
    }
  ]
});
