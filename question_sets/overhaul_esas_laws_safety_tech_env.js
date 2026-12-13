window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "overhaul_esas_laws_safety_tech_env",
  "title": "ESAS Overhaul: Laws, Res. 65 Ethics, BOSH, Tech 101, Env, CPU & Energy",
  "shortTitle": "ESAS Overhaul: Laws, Safety & Tech",
  "subject": "ESAS",
  "weekTag": "PRC 2024-40 TOS Overhaul · ESAS",
  "recommendedMinutes": 95,
  "description": "80 Python-verified ESAS board-exam items aligned with PRC BEE Res. No. 40, s. 2024, Res. No. 65, s. 2024 (Revised Code of Ethics), and Res. No. 07, s. 2025: 60 concept/decision-pair items (75%) and 20 computations (25%) covering EE Laws & Standards (24), BOSH & R.A. 11058 Safety (18), Technopreneurship 101 & Project Management (14), Environmental Science & Engineering (10), Microprocessor Systems (8), and Electrochemistry, Batteries & Solar Energy (6).",
  "codes": {
    "EE Laws, Safety, Management & Material Science": "ESAS 10–12",
    "Computer Programming & Logic Circuits": "ESAS 09",
    "Chemistry": "ESAS 01"
  },
  "questions": [
    {
      "id": "oesas-01",
      "number": 1,
      "subtopic": "PRC BEE Res. No. 65, s. 2024 (Revised Code of Ethics)",
      "category": "Concept/Twist",
      "twistType": "Resolution Repeal Chain",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024",
      "prompt": "Which official PRC Board of Electrical Engineering issuance governs the **Revised Code of Ethics for Licensed Electrical Engineering Practitioners** (PEEs, REEs, and RMEs), and which prior resolution did it explicitly repeal?",
      "choices": [
        "PRC BEE Res. No. 65, s. 2024 (Sept 27, 2024), explicitly repealing Board Res. No. 08, s. 2011",
        "PRC BEE Res. No. 08, s. 2011 (March 2011), explicitly repealing R.A. No. 184, s. 1947",
        "PRC BEE Res. No. 07, s. 2025 (May 7, 2025), explicitly repealing Board Res. No. 22, s. 1995",
        "PRC BEE Res. No. 40, s. 2024 (May 22, 2024), explicitly repealing Board Res. No. 23, s. 2011"
      ],
      "answerIndex": 0,
      "solution": "**PRC BEE Resolution No. 65, s. 2024** (dated September 27, 2024; filed with the UP Law Center on November 5, 2024) adopted the **Revised Code of Ethics for Licensed Electrical Engineering Practitioners** covering PEEs, REEs, and RMEs, and explicitly **repealed Board Res. No. 08, s. 2011** (which had earlier replaced BEE Res. No. 22, s. 1995).\n\n- Choice D cites **Res. No. 40, s. 2024**, which revised the **Table of Specifications (TOS)** superseding Res. No. 23, s. 2011—not the Code of Ethics.\n- Choice C cites **Res. No. 07, s. 2025**, which governs the optional **QR code** beside the PEE dry seal.\n- Choice B names the already-repealed 2011 Code of Ethics and confuses it with R.A. 7920 repealing R.A. 184.",
      "calculatorTip": "Anchor the 2024–2025 PRC BEE trio: **Res. 40 s. 2024** = TOS; **Res. 65 s. 2024** = Revised Code of Ethics (repealed Res. 08 s. 2011); **Res. 07 s. 2025** = Optional PEE Dry Seal QR Code.",
      "trap": "Do not answer Res. 08, s. 2011 from outdated pre-2024 reviewers—Res. 65, s. 2024 expressly repealed it!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-02",
      "number": 2,
      "subtopic": "Res. 65 s. 2024 — Article I: Professional Life",
      "category": "Concept/Twist",
      "twistType": "Ethical Decision Pair (Social Media)",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024 Art. I",
      "prompt": "After commissioning a hospital emergency switchgear upgrade, an REE posts clear photos of the client's confidential panel schedules and criticizes the previous contractor by name on a public Facebook group. Under **PRC BEE Res. No. 65, s. 2024**, which article and provision is violated, and what is the ethical course?",
      "choices": [
        "Violates Art. I (Social Media) & Art. II (Confidentiality); share only anonymized lessons",
        "Permitted under Article III (Accountability) because naming contractors publicly protects the general public",
        "Violates Article IV only if the client files a civil defamation complaint before the Regional Trial Court first",
        "Permitted under Article I (Continuous Learning) so long as no circuit diagram is attached to the public post"
      ],
      "answerIndex": 0,
      "solution": "**PRC BEE Res. No. 65, s. 2024** added **Social Media Conduct** under **Article I (Professional Life)** requiring responsible online behavior, alongside **Non-Disclosure & Confidentiality** under **Article II (Relation with Client and Employer)**. Publishing client switchgear details and disparaging a peer online breaches both duties; any public educational sharing must strip identifying client data and have authorization.\n\n- Choice D is wrong because Continuous Learning never overrides confidentiality or responsible social media standards.\n- Choice C is wrong because PRB-OEE disciplinary jurisdiction under Article IV is independent of civil lawsuits.\n- Choice B is wrong because Article III Accountability directs reporting credible misconduct through proper professional channels, not public shaming on social media.",
      "calculatorTip": "Decision pair: **Public educational post** (anonymized + authorized) = acceptable; **Client data or naming/shaming online** = violates Art. I Social Media Conduct + Art. II Confidentiality.",
      "trap": "Never confuse Article III's duty to report unethical conduct through PRB-OEE channels with posting public call-outs on social media.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-03",
      "number": 3,
      "subtopic": "Res. 65 s. 2024 — Confidentiality vs. Safety",
      "category": "Concept/Twist",
      "twistType": "Ethical Decision Pair (Duty Priority)",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024 Art. I & II",
      "prompt": "An REE hired under a strict client Non-Disclosure Agreement discovers undersized feeder conductors causing $115^\\circ\\text{C}$ insulation degradation above a crowded mall food court. Management orders the REE to sign off and keep quiet. Under **PRC BEE Res. No. 65, s. 2024**, which obligation takes priority?",
      "choices": [
        "Sign the acceptance report with a private disclaimer email while leaving the overheated feeder energized for tenants",
        "Honor the Article II Non-Disclosure Agreement strictly and rely on management's verbal promise to schedule repairs",
        "Resign quietly without notifying management or authorities so neither confidentiality nor personal liability is triggered",
        "Refuse sign-off, document the hazard in writing, and escalate to authorities if management refuses to correct it"
      ],
      "answerIndex": 3,
      "solution": "Under **Res. No. 65, s. 2024 Article I**, an engineer's duties of **Integrity & Honesty** (honest technical reports) and **Professional Conduct** (due diligence, ensuring safety, protecting life and property) override commercial pressure or silence agreements when an uncorrected lethal hazard threatens the public. The engineer must refuse false sign-off, notify management formally, and escalate to proper authorities if unaddressed.\n\n- Choice B misapplies Article II confidentiality to conceal an imminent public fire and shock hazard.\n- Choice A violates Article I Integrity & Honesty by certifying an unsafe installation.\n- Choice C fails the engineer's affirmative duty to protect public safety—walking away silently leaves mall occupants exposed.",
      "calculatorTip": "Ethical hierarchy: **Public Life & Safety (Art. I)** ALWAYS outranks **Client Confidentiality (Art. II)** when a severe safety hazard goes uncorrected.",
      "trap": "NDA / confidentiality protects legitimate proprietary business info—it NEVER legally or ethically forces an engineer to hide an active fire or electrocution hazard.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-04",
      "number": 4,
      "subtopic": "Res. 65 s. 2024 — Article II: Conflicts of Interest",
      "category": "Concept/Twist",
      "twistType": "Ethical Decision Pair (Vendor Influence)",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024 Art. II",
      "prompt": "A consulting PEE drafting neutral switchgear bid specifications for a municipal hospital owns 30% of a switchgear distributor planning to bid on the contract. Under **PRC BEE Res. No. 65, s. 2024 Article II**, what is the **ONLY** ethical action?",
      "choices": [
        "Keep the ownership private as long as the technical specifications allow at least two competing brands to submit bids",
        "Transfer the shares temporarily to a spouse during bidding so no direct personal ownership appears on company records",
        "Disclose the financial interest promptly in writing to the client and recuse from bid evaluation or decline the role",
        "Accept a standard sales commission from the winning distributor after the hospital awards the contract transparently"
      ],
      "answerIndex": 2,
      "solution": "**Article II (Relation with Client and Employer)** of **Res. No. 65, s. 2024** explicitly covers **Handling Conflicts of Interest** and **Ethical Business Practices**. Whenever an engineer holds a financial stake that could bias—or even appear to bias—professional judgment, full upfront written disclosure to the client and recusal from vendor selection (or declining the conflicting engagement) is mandatory.\n\n- Choice A violates transparency because undisclosed financial interest compromises impartiality even if other brands can bid.\n- Choice D is a prohibited vendor kickback/dual compensation from a party other than the client.\n- Choice B is a sham concealment that still constitutes an undisclosed indirect conflict of interest.",
      "calculatorTip": "Conflict-of-interest rule: **Disclose in writing BEFORE bidding** + **Recuse/Decline**—never accept commissions from equipment suppliers on a project you specify.",
      "trap": "Writing 'open' specs does NOT cure an undisclosed ownership stake—the concealment itself breaches Article II.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-05",
      "number": 5,
      "subtopic": "Res. 65 s. 2024 — Plagiarism & IP",
      "category": "Concept/Twist",
      "twistType": "Ethical Decision Pair (Design Reuse)",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024 Art. II",
      "prompt": "An engineer leaves Consulting Firm X and joins Rival Firm Y, bringing along Firm X's proprietary short-circuit study report template and copying a former coworker's load-analysis narrative word-for-word into a new bid without credit or permission. Under **PRC BEE Res. No. 65, s. 2024**, which specific **Article II** provisions are breached?",
      "choices": [
        "Article I Continuous Learning and Article III Respect for Diversity & Inclusion",
        "Article II Plagiarism, Intellectual Property, and Non-Disclosure & Confidentiality",
        "No violation occurs because standard engineering equations belong to the public domain",
        "Article III Global Responsibility and Article I Maintaining Competence only"
      ],
      "answerIndex": 1,
      "solution": "**Article II (Relation with Client and Employer)** of **Res. No. 65, s. 2024** specifically includes **Non-Disclosure & Confidentiality**, **Plagiarism**, and **Intellectual Property**. Taking Firm X's proprietary templates breaches IP and confidentiality, while copying a coworker's text as one's own breaches Plagiarism.\n\n- Choice A and Choice D cite unrelated provisions in Articles I and III.\n- Choice C misses the vital distinction: general laws of physics (like Ohm's law) are public domain, but a firm's proprietary templates and another engineer's written work are protected IP and cannot be plagiarized.",
      "calculatorTip": "Article II new sections checklist: **Confidentiality, Plagiarism, Ethical Business Practices, Conflicts of Interest, Intellectual Property, Collaboration & Teamwork**.",
      "trap": "Standard engineering formulas are public, but proprietary firm files and uncredited verbatim narratives are strictly protected under Article II.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-06",
      "number": 6,
      "subtopic": "Res. 65 s. 2024 — Articles III & IV",
      "category": "Concept/Twist",
      "twistType": "Accountability & Jurisdiction Check",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024 Art. III & IV",
      "prompt": "An REE obtains documentary evidence that a fellow licensee is selling pre-signed blank PEE title blocks to unlicensed contractors. Under **PRC BEE Res. No. 65, s. 2024 Articles III and IV**, what is the REE's duty and what sanction framework applies to the offender?",
      "choices": [
        "Post the blank title blocks publicly online; Art. IV automatically revokes the license without any formal hearing",
        "Warn the offender privately once and drop the matter; Art. IV applies only after a criminal conviction becomes final",
        "Report misconduct formally to PRB-OEE (Art. III); Art. IV applies PRB-OEE discipline",
        "Keep silent to avoid harming a fellow engineer's reputation; Art. IV limits sanctions strictly to an IIEE fine only"
      ],
      "answerIndex": 2,
      "solution": "Under **Article III (Relation with Fellow Engineers)** of **Res. No. 65, s. 2024**, **Professional Accountability & Reporting Unethical Conduct** obligates practitioners to report credible, documented ethical violations to the proper authority rather than shielding misconduct. Under **Article IV (Penal Provisions), Section 1**, any violation constitutes **unethical, unprofessional, and dishonorable conduct** subject to disciplinary action by the **PRB-OEE** (reprimand, suspension, or revocation), **without prejudice** to civil, criminal, or administrative liability under other laws (such as R.A. 7920 Sec. 40).\n\n- Choice D is false: solidarity never justifies covering up plan-stamping fraud, and PRB-OEE—not IIEE—exercises statutory disciplinary power.\n- Choice B is false: PRB-OEE administrative action proceeds independently and does not wait for criminal conviction.\n- Choice A is false: due process requires a formal hearing, and social media shaming is not the proper enforcement mechanism.",
      "calculatorTip": "Article IV key phrase: violation = **unethical, unprofessional, and dishonorable conduct** -> **PRB-OEE disciplinary action** + **without prejudice** to other legal liabilities.",
      "trap": "PRB-OEE administrative discipline is separate from criminal prosecution under R.A. 7920—both can proceed simultaneously!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-07",
      "number": 7,
      "subtopic": "Res. 65 s. 2024 — Article Structure",
      "category": "Concept/Twist",
      "twistType": "Article Mapping Check",
      "sourceTag": "PRC BEE Res. No. 65, s. 2024 Annex A",
      "prompt": "In Annex A of **PRC BEE Res. No. 65, s. 2024**, which pair correctly matches newly highlighted ethical provisions to their **exact Article**?",
      "choices": [
        "Art. I: Integrity, Competence & Social Media; Art. III: Diversity, Environmental & Global Responsibility",
        "Art. I: Penal Provisions & PRB-OEE Sanctions; Art. IV: Continuous Learning & Quality Assurance",
        "Art. I: Conflicts of Interest & Plagiarism; Art. II: Social Media Conduct & Mentorship",
        "Art. II: Respect for Diversity & Global Responsibility; Art. III: Non-Disclosure & Honest Advertising"
      ],
      "answerIndex": 0,
      "solution": "Annex A of **PRC BEE Res. No. 65, s. 2024** organizes the Revised Code of Ethics into four clear articles:\n\n- **Article I (Professional Life):** Integrity & Honesty, Professional Conduct (due diligence, safety, QA), Ethical Decision-Making, Continuous Learning & Mentorship, Maintaining Competence, and **Social Media Conduct**.\n- **Article II (Relation with Client & Employer):** Non-Disclosure & Confidentiality, Plagiarism, Ethical Business Practices, Conflicts of Interest, Intellectual Property, Collaboration & Teamwork.\n- **Article III (Relation with Fellow Engineers):** Respect for Diversity & Inclusion, Social Responsibility, **Environmental Responsibility**, Professional Accountability & Reporting Unethical Conduct, and **Global Responsibility**.\n- **Article IV (Penal Provisions):** PRB-OEE disciplinary sanctions.\n\nChoice C, Choice D, and Choice B each scramble provisions across the wrong articles.",
      "calculatorTip": "Easy 4-article memory map: **I = Self/Life** (Integrity, Competence, Social Media), **II = Client/Employer** (NDA, IP, Conflict, Business), **III = Peers/Society** (Diversity, Env, Reporting, Global), **IV = Penal**.",
      "trap": "Environmental Responsibility and Social Responsibility sit under **Article III** in Res. 65, s. 2024, while Social Media Conduct sits under **Article I**.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-08",
      "number": 8,
      "subtopic": "PRC BEE Res. No. 07, s. 2025 (PEE Dry Seal QR Code)",
      "category": "Concept/Twist",
      "twistType": "Statutory Validity Decision Pair",
      "sourceTag": "PRC BEE Res. No. 07, s. 2025",
      "prompt": "During the 1-year trial period under **PRC BEE Res. No. 07, s. 2025** (May 7, 2025), a city Office of the Building Official (OBO) rejects a commercial building's electrical plans that bear a valid PEE signature and **PEE dry seal**, solely because the PEE did **not** print a QR code next to the seal. Under Res. No. 07, s. 2025, is the OBO's rejection valid?",
      "choices": [
        "Yes; the dry seal alone is valid only for residential loads below 50 kVA once QR verification launches",
        "No; an OBO may only reject plans if the QR code is printed without an accompanying RME co-signature",
        "No; the QR code is strictly optional during the 1-year trial, and non-use does not affect plan validity",
        "Yes; Res. No. 07, s. 2025 immediately made QR codes mandatory for all commercial permits nationwide"
      ],
      "answerIndex": 2,
      "solution": "**PRC BEE Res. No. 07, s. 2025** (May 7, 2025) authorizes the **Optional Use of a QR Code as a Supplementary Feature to the PEE Dry Seal** during a **1-year trial** monitored jointly with IIEE, UPEEP, MAPEE, and LGU OBOs. The resolution expressly confirms that the **mandatory PEE dry seal under R.A. 7920 Sec. 26 & IRR Rule 2 remains the primary legal feature**, and **non-use of the optional QR code does NOT affect the legal validity** of signed and sealed plans.\n\n- Choice D and Choice A wrongly turn an optional supplementary pilot into a mandatory rejection rule.\n- Choice B fabricates a non-existent RME co-signature requirement.",
      "calculatorTip": "Res. 07, s. 2025 rule: **Dry Seal = MANDATORY primary legal feature**; **QR Code = OPTIONAL supplementary adjacent feature** (non-use NEVER invalidates plans!).",
      "trap": "Flip the pair mentally too: Dry seal WITHOUT QR = **VALID**; QR code WITHOUT dry seal = **INVALID**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-09",
      "number": 9,
      "subtopic": "PRC BEE Res. No. 07, s. 2025 (QR Placement Rule)",
      "category": "Concept/Twist",
      "twistType": "Statutory Validity Decision Pair",
      "sourceTag": "PRC BEE Res. No. 07, s. 2025",
      "prompt": "A PEE adopting the new QR code feature under **PRC BEE Res. No. 07, s. 2025** asks whether the printed QR code may replace the embossed dry seal on PDF-plotted blueprints, or be stamped directly on top of the dry seal impression. What does Res. No. 07, s. 2025 require?",
      "choices": [
        "Neither; the mandatory PEE dry seal must remain embossed, and the QR code must sit adjacent without obscuring it",
        "The QR code fully replaces the dry seal on CAD plots, provided the PEE uploads the file to the IIEE portal",
        "The QR code replaces the handwritten signature while the dry seal replaces the PTR and PRC ID numbers",
        "The QR code must be stamped directly centered over the embossed dry seal to prevent digital photocopy tampering"
      ],
      "answerIndex": 0,
      "solution": "Under **PRC BEE Res. No. 07, s. 2025**, the QR code is strictly a **supplementary** authentication aid—it **cannot replace** the mandatory embossed PEE dry seal required by R.A. 7920 Sec. 26 and IRR Rule 2. When a PEE elects to use it, the QR code must be placed **adjacent** to the dry seal so it does **not obscure** the dry seal details.\n\n- Choice B illegally drops the mandatory statutory dry seal.\n- Choice D violates the non-obscuration placement rule.\n- Choice C invents false substitutions for signatures and PRC/PTR details.",
      "calculatorTip": "Placement check: **Adjacent** + **Does NOT obscure dry seal** + **Dry seal stays mandatory**.",
      "trap": "Never treat a printed QR code as an electronic substitute for the statutory PEE dry seal—Res. 07 explicitly preserves the dry seal as primary.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-10",
      "number": 10,
      "subtopic": "PRC BEE Res. No. 40, s. 2024 (Updated ESAS TOS)",
      "category": "Concept/Twist",
      "twistType": "Updated Syllabus Allocation",
      "sourceTag": "PRC BEE Res. No. 40, s. 2024 Annex A",
      "prompt": "Under **PRC BEE Res. No. 40, s. 2024** (May 22, 2024, aligned with CHED CMO No. 88, s. 2017), which ESAS topic cluster holds the **single largest weight** inside the 30% ESAS board exam—and what new management-related subject shares a **10%** weight?",
      "choices": [
        "EE Laws, Codes, Ethics, BOSH & Standards (20%); Technopreneurship 101 & Project Management (10%)",
        "Engineering Economics & Accounting (25%); Computer Programming & Logic Circuits (10%)",
        "Basic Thermodynamics & Fluid Mechanics (25%); Materials Science & Environmental Science (10%)",
        "Engineering Chemistry & Physics (30%); Strength of Materials & Deformable Bodies (10%)"
      ],
      "answerIndex": 0,
      "solution": "**PRC BEE Res. No. 40, s. 2024** (superseding Res. No. 23, s. 2011) sets the exact 100% breakdown inside the 30% ESAS subject:\n\n- **20%:** H. EE Laws, Codes, Ethics, BOSH & Standards (single largest ESAS cluster!)\n- **15% each:** B. Physics; C. Computer Programming, Microprocessor & Logic; I. Engineering Economics\n- **10%:** J. **Technopreneurship 101 & Project Management**\n- **5% each:** A. Chemistry (incl. solar cells, batteries, energy storage, photosynthesis, renewables); D. Materials Science & Environmental Sci/Eng; E. Fluid Mechanics; F. Deformable Bodies; G. Basic Thermodynamics.\n\nChoice C, Choice B, and Choice D assign inflated legacy weights to thermo, econ, or chemistry/physics.",
      "calculatorTip": "Check sum = `20 + 15 + 15 + 15 + 10 + 5 + 5 + 5 + 5 + 5 = 100%` of ESAS!",
      "trap": "Many examinees over-drill thermo/fluids (only 5% each!) while neglecting Laws/Ethics/BOSH (20%) and Technopreneurship (10%)!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-11",
      "number": 11,
      "subtopic": "R.A. 7920 — RME vs. REE/PEE Ceiling",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (kVA Exceeded at Low Voltage)",
      "sourceTag": "R.A. 7920 Secs. 31 & 33",
      "prompt": "A cold-storage warehouse operates entirely at **$480\\text{ V}$** (low voltage), with a total connected electrical load of **$620\\text{ kVA}$**. Under **R.A. 7920 Section 33**, can a Registered Master Electrician (RME) legally serve as the sole person in charge of its operation and maintenance?",
      "choices": [
        "Yes; because the operating voltage does not exceed 600 V, RME authority applies to any low-voltage kVA",
        "No; any industrial facility above 500 kVA legally requires a PEE on-site full-time and bars REEs from O&M",
        "No; although voltage is within 600 V, the 620 kVA load exceeds 500 kVA, requiring at least a PEE or REE",
        "Yes; provided two licensed RMEs split the 620 kVA facility into two 310 kVA sub-panels under separate permits"
      ],
      "answerIndex": 2,
      "solution": "Under **R.A. 7920 Sections 31(3) and 33**, an **RME** may supervise installation, operation, or maintenance ONLY when **BOTH** thresholds hold simultaneously: supply voltage **$\\le 600\\text{ V}$** **AND** connected load **$\\le 500\\text{ kVA}$**. Because $620\\text{ kVA} > 500\\text{ kVA}$, an RME alone is disqualified—the facility requires at least **one PEE or one REE**.\n\n- Choice A mistakenly treats the rule as an OR condition instead of an AND condition.\n- Choice D tries to circumvent the statutory plant-wide kVA cap by splitting panels—prohibited.\n- Choice B wrongly bars REEs from O&M; REEs can supervise O&M at **any** voltage and **any** kVA.",
      "calculatorTip": "Dual-gate test: **RME allowed iff ($V \\le 600\\text{ V}$ AND $S \\le 500\\text{ kVA}$)**. Fail EITHER gate -> need **PEE or REE**.",
      "trap": "Don't only check voltage! Even a 230 V or 480 V plant above 500 kVA disqualifies sole RME supervision.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-12",
      "number": 12,
      "subtopic": "R.A. 7920 — Foreign Permits & Understudy",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Sec. 14 vs Sec. 38)",
      "sourceTag": "R.A. 7920 Secs. 14 & 38",
      "prompt": "A Japanese turbine specialist is flown into Luzon for 4 months to supervise commissioning of a specialized GIS substation where no local expert is available. Compare **R.A. 7920 Section 14(a)** (Special Permit) against **Section 38** (Foreign Reciprocity): which requirement governs this short-term assignment?",
      "choices": [
        "Sec. 14(a) Special Permit valid for 3 full years without requiring any Filipino counterpart or understudy",
        "Sec. 14(a) Special Permit (6 mo, renewable 6 mo) with at least 1 Filipino understudy",
        "Automatic exemption from all PRC permits because foreign experts working under 6 months need no clearance",
        "Sec. 38 permanent licensure via examination in Manila before stepping onto the substation construction site"
      ],
      "answerIndex": 1,
      "solution": "**R.A. 7920 Section 14(a)** allows foreign electrical engineers/consultants hired for specialized installation, commissioning, or technical consultation (where no qualified Filipino is available) to work under a **Special Permit** issued by the Board, valid for **6 months**, renewable for **another 6 months**, with the mandatory condition that **at least 1 Filipino understudy** be assigned per foreign specialist for technology transfer. (Meanwhile, **Section 14(b)** covers students/apprentices and private generating sets $\\le 250\\text{ V}, \\le 50\\text{ kVA}$.) By contrast, **Section 38 (Foreign Reciprocity)** governs foreign engineers seeking full Philippine board examination and registration.\n\n- Choice D confuses temporary special permits (Sec. 14(a)) with full reciprocity registration (Sec. 38).\n- Choice C falsely assumes short stays are exempt from PRC permitting.\n- Choice A states the wrong duration (3 years vs 6+6 months) and omits the mandatory Filipino understudy.",
      "calculatorTip": "Foreign EE decision pair: **Short-term specialist commissioning** -> Sec. 14(a) Special Permit (**6 mo + 6 mo**, **1 Filipino understudy**); **Full PH exam/license** -> Sec. 38 Reciprocity.",
      "trap": "Special permits are NEVER open-ended—memorize **6 months + 6 months renewal** and **1 Filipino understudy**.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-13",
      "number": 13,
      "subtopic": "R.A. 7920 — Licensing Milestones",
      "category": "Concept/Twist",
      "twistType": "Statutory Procedure Check",
      "sourceTag": "R.A. 7920 Secs. 22, 30, 36 & 37",
      "prompt": "An examinee just passed the REE board exam and saw their name on the official PRC release list, but has not yet taken the professional oath. Simultaneously, a PEE whose license was revoked 14 months ago asks about reinstatement. Under **R.A. 7920 Sections 22 and 30**, what is the exact legal status of both?",
      "choices": [
        "The passer may practice after paying IIEE dues only; the PEE must wait 5 full years before requesting re-issuance",
        "The passer may practice immediately upon PRC release (Sec. 22); a revoked license can never be re-issued (Sec. 30)",
        "Passer cannot practice before the oath (Sec. 22); PEE may petition re-issuance after 1 yr",
        "The passer must complete 45 CPD units before taking the oath; the PEE may appeal within 2 years under Sec. 30"
      ],
      "answerIndex": 2,
      "solution": "- **R.A. 7920 Section 22 (Oath):** Every successful examinee MUST take a **professional oath** before the Board or an authorized official **prior to entering upon the practice** of electrical engineering—passing the exam alone does not confer authority to practice.\n- **R.A. 7920 Section 30 (Re-issuance of Revoked Certificates):** The Board may, for reasons of equity and justice, entertain an application to re-issue a revoked certificate **after one (1) year** from the date of revocation (so at 14 months, the PEE may petition!).\n\nChoice B, Choice A, and Choice D misstate either the mandatory pre-practice oath or the 1-year re-issuance waiting period.",
      "calculatorTip": "R.A. 7920 timeline pair: **Sec. 22** = Oath BEFORE practice; **Sec. 29** = 15 days appeal to PRC; **Sec. 30** = **1 year** wait to petition re-issuance.",
      "trap": "Do not confuse the **15-day appeal window** (Sec. 29) with the **1-year re-issuance wait** after revocation (Sec. 30)!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-14",
      "number": 14,
      "subtopic": "R.A. 9136 (EPIRA) — Power Sector Institutions",
      "category": "Concept/Twist",
      "twistType": "Agency Role Decision Pair",
      "sourceTag": "R.A. 9136 (EPIRA of 2001)",
      "prompt": "Under **R.A. 9136 (EPIRA)**, an electric cooperative seeks approval to adjust its retail distribution tariff while a remote island barangay outside the main Luzon–Visayas–Mindanao grids needs basic missionary electrification. Which pair of EPIRA institutions handles these two separate mandates?",
      "choices": [
        "DOE sets binding retail utility rates; PEMC constructs and owns isolated rural distribution cooperatives",
        "WESM approves retail distribution tariffs; TRANSCO operates island diesel plants under missionary electrification",
        "ERC approves distribution tariffs; NPC–SPUG handles off-grid missionary electrification",
        "PSALM approves distribution tariffs; ERC operates remote island generating sets across missionary areas"
      ],
      "answerIndex": 2,
      "solution": "**R.A. 9136 (EPIRA)** unbundled the power industry into four sectors (**Generation, Transmission, Distribution, Supply**) with distinct institutions:\n\n- **ERC (Energy Regulatory Commission):** Independent quasi-judicial regulator that approves retail/distribution and wheeling tariffs and enforces grid/distribution codes.\n- **NPC–SPUG (Small Power Utilities Group):** Carries out **missionary electrification** in remote islands and off-grid areas not connected to the main grid.\n- **WESM / PEMC / IEMOP:** Wholesale electricity spot market trading venue (not retail tariff regulator, ruling out Choice B).\n- **PSALM:** Manages privatization of legacy NPC assets and debts (not tariff regulation, ruling out Choice D).\n- **DOE:** Sets national energy policy and planning (not retail rate adjudication, ruling out Choice A).",
      "calculatorTip": "EPIRA agency map: **ERC** = Regulator/Rates; **NPC-SPUG** = Off-grid Missionary; **TRANSCO/NGCP** = Transmission; **WESM** = Wholesale Spot Market; **PSALM** = Privatization/Debts.",
      "trap": "NPC did not vanish under EPIRA—its **SPUG** arm specifically remains responsible for missionary off-grid electrification!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-15",
      "number": 15,
      "subtopic": "R.A. 9513 — Renewable Energy Mechanisms",
      "category": "Concept/Twist",
      "twistType": "Policy Mechanism Decision Pair",
      "sourceTag": "R.A. 9513 (RE Act of 2008)",
      "prompt": "Under **R.A. 9513 (Renewable Energy Act of 2008)**, compare a homeowner installing a **$10\\text{ kW}$ rooftop solar PV** array exporting surplus energy to the utility against a commercial campus with **$250\\text{ kW}$ peak demand** choosing to buy 100% renewable power directly from a licensed RE supplier. Which pair of R.A. 9513 mechanisms applies?",
      "choices": [
        "Net-Metering (up to 100 kW) for the homeowner; Green Energy Option Program (GEOP) for the 250 kW campus",
        "Feed-in Tariff (FiT) for the homeowner; Renewable Portfolio Standards (RPS) for the 250 kW campus",
        "Renewable Portfolio Standards (RPS) for the homeowner; Feed-in Tariff (FiT) for the 250 kW campus",
        "Green Energy Option Program (GEOP) for the homeowner; Net-Metering (unlimited kW) for the 250 kW campus"
      ],
      "answerIndex": 0,
      "solution": "**R.A. 9513** established distinct market mechanisms for different user sizes:\n\n- **Net-Metering:** Allows end-users with qualified RE systems **up to $100\\text{ kW}$** (such as a $10\\text{ kW}$ rooftop solar array) to export surplus power to the distribution grid for bill credits.\n- **Green Energy Option Program (GEOP):** Empowers eligible end-users (threshold **$100\\text{ kW}$** average peak demand, such as a $250\\text{ kW}$ campus) to choose a licensed RE supplier for 100% renewable supply.\n- **Feed-in Tariff (FiT)** (Choice B, Choice C) grants fixed long-term per-kWh rates to utility-scale emerging RE generators.\n- **RPS** (Choice B, Choice C) mandates distribution utilities/suppliers to source a growing minimum percentage of supply from RE.\n- Choice D reverses the two programs and wrongly claims Net-Metering has no kW cap.",
      "calculatorTip": "R.A. 9513 cutoffs: **Net-Metering** $\\le 100\\text{ kW}$ rooftop export; **GEOP** $\\ge 100\\text{ kW}$ customer green-supplier choice; **RPS** = utility quota; **FiT** = utility-scale fixed tariff.",
      "trap": "Do not confuse **Net-Metering** (small prosumer $\\le 100\\text{ kW}$) with **GEOP** (large consumer $\\ge 100\\text{ kW}$ buying from an RE supplier)!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-16",
      "number": 16,
      "subtopic": "R.A. 11361 — Power Line Corridor Safety",
      "category": "Concept/Twist",
      "twistType": "Statutory Prohibition Check",
      "sourceTag": "R.A. 11361 (2019)",
      "prompt": "A landowner plants fast-growing mahogany trees directly beneath a $69\\text{ kV}$ sub-transmission line and builds a concrete balcony extending inside the designated **power line corridor**. Under **R.A. 11361 (Anti-Obstruction of Power Lines Act)**, what authority does the power line owner/operator have?",
      "choices": [
        "Only trim branches after securing a separate Regional Trial Court injunction for each individual tree every year",
        "Wait until an actual phase-to-ground tree fault interrupts service before entering the corridor to clear vegetation",
        "Relocate the $69\\text{ kV}$ transmission line at utility expense whenever a private landowner erects a balcony",
        "Prevent hazardous structures/tall plants inside the corridor and conduct clearing/trimming with statutory authority"
      ],
      "answerIndex": 3,
      "solution": "**R.A. 11361 (Anti-Obstruction of Power Lines Act of 2019)** ensures uninterrupted conveyance of electricity by prohibiting hazardous activities, hazardous improvements/structures, and tall plants inside the **power line corridor** (whether on public or private land). It empowers transmission/distribution operators (with LGU/barangay coordination and notice rules) to inspect, clear, prune, or remove obstructions proactively.\n\n- Choice A contradicts the law's preventive clearing mandate.\n- Choice C shifts illegal encroachment costs onto ratepayers.\n- Choice B defeats the entire safety purpose of preventing electrocution and cascading outages.",
      "calculatorTip": "R.A. **11361** (2019) = **Anti-Obstruction of Power Lines** (keeps trees, structures, and kites out of the power line corridor!).",
      "trap": "Distinguish **R.A. 7832** (electricity theft/pilferage) from **R.A. 11361** (physical trees/buildings obstructing power line corridors).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-17",
      "number": 17,
      "subtopic": "R.A. 10912 (CPD Act) & R.A. 8981",
      "category": "Concept/Twist",
      "twistType": "Statute Pairing Check",
      "sourceTag": "R.A. 10912 & R.A. 8981",
      "prompt": "Which Philippine statute modernized the Professional Regulation Commission (repealing P.D. 223), and which statute mandates **Continuing Professional Development (CPD)** credit units for the periodic renewal of a PRC Professional Identification Card (PIC)?",
      "choices": [
        "R.A. 9136 (EPIRA of 2001) and R.A. 11058 (OSH Standards Act of 2018)",
        "R.A. 8981 (PRC Modernization Act of 2000) and R.A. 10912 (CPD Act of 2016)",
        "R.A. 8293 (IP Code of 1997) and R.A. 9513 (Renewable Energy Act of 2008)",
        "R.A. 7920 (New EE Law of 1995) and R.A. 11285 (Energy Efficiency Act of 2019)"
      ],
      "answerIndex": 1,
      "solution": "- **R.A. 8981 (PRC Modernization Act of 2000):** Modernized the PRC and repealed P.D. 223 (1973), setting powers over licensure exams, ratings, and regulatory boards.\n- **R.A. 10912 (Continuing Professional Development Act of 2016):** Established CPD programs as a mandatory requirement for PIC renewal across regulated professions (aligned with continuous competence under Res. 65, s. 2024 Art. I).\n\nChoice D, Choice A, and Choice C pair unrelated electrical, safety, IP, or energy statutes.",
      "calculatorTip": "PRC statute duo: **P.D. 223** (1973 created PRC) -> **R.A. 8981** (2000 modernized PRC); **R.A. 10912** (2016 CPD renewal).",
      "trap": "Do not confuse R.A. 8981 (PRC Modernization) with R.A. 7920 (specific to Electrical Engineering).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-18",
      "number": 18,
      "subtopic": "Electrical Standards — IEC 60529 IP Ratings",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (IP65 vs IP67)",
      "sourceTag": "IEC 60529 Enclosure Ratings",
      "prompt": "A coastal flood-prone pump station needs a junction box that survives **temporary underwater submersion (up to $1\\text{ m}$ for 30 minutes)** during typhoons, while an elevated conveyor panel only faces washdown water jets. Under **IEC 60529**, how do **IP65** and **IP67** map to these two panels?",
      "choices": [
        "IP67 for the flood-prone box (dust-tight + temporary immersion); IP65 for washdown jets (dust-tight + water jets)",
        "Both IP65 and IP67 protect identically against immersion; only the first digit separates dust from sand",
        "IP65 for the flood-prone box (temporary immersion); IP67 for washdown jets (high-pressure steam cleaning only)",
        "IP65 permits slight dust entry with full immersion; IP67 blocks dust completely but only resists vertical drips"
      ],
      "answerIndex": 0,
      "solution": "In **IEC 60529**, an **IPXY** code uses **Digit 1 (X = 0–6)** for solid/dust ingress (`6` = completely **dust-tight**) and **Digit 2 (Y = 0–9)** for liquid/water ingress:\n\n- **IP65:** Dust-tight (`6`) + protected against low-pressure **water jets** (`5`) — ideal for hose washdown.\n- **IP67:** Dust-tight (`6`) + protected against **temporary immersion** up to $1\\text{ m}$ for 30 minutes (`7`) — required for flood-prone locations.\n\nChoice C swaps 5 and 7; Choice B wrongly equates water jets with immersion; Choice D misreads both digits.",
      "calculatorTip": "IP second-digit ladder: `4`=splash, `5`=water jets, `6`=powerful jets, **`7`=temp immersion (1 m/30 min)**, `8`=continuous immersion.",
      "trap": "Important field nuance: passing **IP67** immersion does NOT automatically guarantee **IP65/IP66** high-velocity jet compliance unless dual-rated (`IP66/IP67`)!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-19",
      "number": 19,
      "subtopic": "Electrical Standards — NEMA Enclosure Types",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (NEMA 3R / 4X / 7)",
      "sourceTag": "NEMA 250 Enclosure Standards",
      "prompt": "An engineer specifies motor starter enclosures for two separate zones of a seaside chemical refinery: **Zone A** is an outdoor coastal walkway exposed to salty sea spray and hose washdown (non-explosive), while **Zone B** is an indoor Class I, Division 1 flammable gas room. Which **NEMA** enclosure pair is correct?",
      "choices": [
        "NEMA 3R for Zone A (submersible corrosion-proof); NEMA 12 for Zone B (Class I flammable gas room)",
        "NEMA 4X for Zone A (watertight, corrosion-resistant); NEMA 7 for Zone B (Class I indoor)",
        "NEMA 7 for Zone A (coastal washdown only); NEMA 4X for Zone B (explosion-proof gas containment)",
        "NEMA 1 for Zone A (general indoor); NEMA 3R for Zone B (outdoor rainproof ventilated box)"
      ],
      "answerIndex": 1,
      "solution": "Match **NEMA 250** enclosure types to exact site hazards:\n\n- **NEMA 4X:** Watertight, hose-down rated, AND **corrosion-resistant** (`X` = stainless steel / fiberglass against salt spray and chemicals) -> ideal for coastal **Zone A**.\n- **NEMA 7:** Designed for indoor **Hazardous Class I** (flammable gases/vapors, explosion-proof containment) -> required for **Zone B**.\n- Choice D uses indoor-only NEMA 1 outdoors and rainproof-only NEMA 3R in a flammable gas room.\n- Choice A mislabels NEMA 3R (rain/sleet only, NOT watertight or corrosion-proof) and NEMA 12 (indoor dust/oil drips, NOT explosion-proof).\n- Choice C swaps the two enclosure ratings.",
      "calculatorTip": "NEMA anchor list: **1**=indoor basic, **3R**=outdoor rain, **4**=watertight, **4X**=watertight+**corrosion**, **7**=Class I gas explosion-proof, **9**=Class II combustible dust, **12**=indoor industrial dust/oil.",
      "trap": "Never specify **NEMA 3R** for coastal hose-down—3R only blocks falling rain and lacks the `X` corrosion resistance of **NEMA 4X**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-20",
      "number": 20,
      "subtopic": "Electrical Standards — IEEE, IEC, ANSI & PEC",
      "category": "Concept/Twist",
      "twistType": "Standards Body Selection",
      "sourceTag": "IEEE / IEC / PEC Standards",
      "prompt": "A substation design engineer needs (1) harmonic distortion limits at the point of common coupling, (2) protective relay function device numbers like `50/51` and `87`, and (3) arc-flash incident energy equations. Which set of **IEEE / ANSI** standards governs all three in order?",
      "choices": [
        "IEC 60529 (harmonics), NFPA 70E (relay device numbers), and IEEE C37.2 (arc-flash hazard calculation)",
        "IEEE 80 (harmonics), IEEE 519 (relay device numbers), and IEC 60529 (arc-flash hazard calculation)",
        "IEEE 519 (harmonics), IEEE C37.2 (relay device numbers), and IEEE 1584 (arc-flash hazard calculation)",
        "IEEE 1584 (harmonics), IEEE 80 (relay device numbers), and IEEE 519 (arc-flash hazard calculation)"
      ],
      "answerIndex": 2,
      "solution": "Every Philippine EE board examinee should lock in these flagship power standards:\n\n- **IEEE 519:** Recommended Practice and Requirements for **Harmonic Control** in Electric Power Systems.\n- **IEEE / ANSI C37.2:** Standard Electrical Power System **Device Function Numbers** (`27` undervoltage, `50/51` instantaneous/time overcurrent, `59` overvoltage, `87` differential).\n- **IEEE 1584:** Guide for Performing **Arc-Flash Hazard Calculations** (incident energy & arc-flash boundary).\n- (Bonus anchor: **IEEE 80** = AC Substation Grounding Safety; **IEC 60529** = IP codes; **NFPA 70E** = Workplace Electrical Safety; **PEC Part 1** = inside buildings/premises, **PEC Part 2** = utility transmission/distribution lines.)\n\nChoice B, Choice D, and Choice A permute these standard numbers incorrectly.",
      "calculatorTip": "Big-4 IEEE power numbers: **80** = Grounding, **519** = Harmonics, **1584** = Arc-Flash, **C37.2** = Relay Numbers.",
      "trap": "Do not confuse **IEEE 1584** (calculates arc-flash cal/cm²) with **NFPA 70E** (sets safe work practices and PPE categories) or **IEEE 80** (substation grounding).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-21",
      "number": 21,
      "subtopic": "R.A. 7920 Weighted Rating & Removal Rule",
      "category": "Computation",
      "twistType": "Exact 70.0% Boundary + Floor Breach",
      "sourceTag": "R.A. 7920 Secs. 19 & 21",
      "prompt": "An REE licensure examinee obtains the following subject grades: **Mathematics = $82\\%$**, **ESAS = $48\\%$**, and **EE Professional Subjects = $78\\%$**. Under **R.A. 7920 Sections 19 and 21**, what is the exact weighted general average and official status?",
      "choices": [
        "$69.3\\%$ — Failed outright because the unweighted mean falls below the $70.0\\%$ passing mark",
        "$70.0\\%$ — Passed outright because the weighted general average reached the $70.0\\%$ cutoff",
        "$70.0\\%$ — Conditional; must retake ESAS only and obtain at least $50\\%$ to clear the floor",
        "$70.0\\%$ — Conditional; must retake ESAS only and obtain at least $70\\%$ in the removal exam"
      ],
      "answerIndex": 3,
      "solution": "Compute the weighted general average using **R.A. 7920** weights (**Math 25%**, **ESAS 30%**, **EE 45%**):\n\n$$G = 0.25(82) + 0.30(48) + 0.45(78) = 20.5 + 14.4 + 35.1 = 70.0\\%$$\n\nBecause $G = 70.0\\% \\ge 70\\%$ **yet** ESAS scored $48\\% < 50\\%$, **Sec. 19** prevents an outright pass, and **Sec. 21** places the examinee on **conditional** status to retake **ESAS only**, requiring at least **$70\\%$** in the repeated subject.\n\n- Choice B ignores the mandatory $50\\%$ minimum rating in every subject.\n- Choice A computes an invalid unweighted average $(82+48+78)/3 = 69.33\\%$.\n- Choice C confuses the $50\\%$ initial floor with the $70\\%$ removal passing grade.",
      "calculatorTip": "Key in `0.25*82 + 0.30*48 + 0.45*78 = 70.0`. Exact $70.0\\%$ meets the average cutoff, so only the $<50\\%$ subject triggers removal.",
      "trap": "Even at an exact $70.0\\%$ weighted average, a $48\\%$ in ESAS triggers a **70%-to-pass** removal exam in ESAS only—never 50%!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-22",
      "number": 22,
      "subtopic": "R.A. 11285 — Annual kWh Classification",
      "category": "Computation",
      "twistType": "Demand + Load Factor -> Type 1 vs Type 2",
      "sourceTag": "R.A. 11285 (EEC Act of 2019)",
      "prompt": "A food-processing plant has a peak demand of **$850\\text{ kW}$** and an annual load factor of **$0.60$** across an $8{,}760\\text{-hour}$ year. Computing its total annual electricity consumption, how is it classified under **R.A. 11285 (EEC Act)** and which energy professional must it appoint?",
      "choices": [
        "$4{,}467{,}600\\text{ kWh/yr}$ — Type 1 Designated Establishment; must appoint a Certified Energy Conservation Officer (CECO)",
        "$3{,}723{,}000\\text{ kWh/yr}$ — Type 1 Designated Establishment; must appoint a Certified Energy Conservation Officer (CECO)",
        "$7{,}446{,}000\\text{ kWh/yr}$ — Type 2 Designated Establishment; must appoint a Certified Energy Conservation Officer (CECO)",
        "$4{,}467{,}600\\text{ kWh/yr}$ — Type 2 Designated Establishment; must appoint a Certified Energy Manager (CEM)"
      ],
      "answerIndex": 3,
      "solution": "Compute average demand and annual electrical energy consumption:\n\n$$P_{\\text{avg}} = P_{\\max} \\times \\text{LF} = 850\\text{ kW} \\times 0.60 = 510\\text{ kW}$$\n$$E_{\\text{annual}} = P_{\\text{avg}} \\times 8{,}760\\text{ h} = 510 \\times 8{,}760 = 4{,}467{,}600\\text{ kWh/yr}$$\n\nUnder **R.A. 11285**, establishments consuming **more than $4{,}000{,}000\\text{ kWh/yr}$** are **Type 2 Designated Establishments**, required to appoint a **Certified Energy Manager (CEM)** (and conduct periodic energy audits).\n\n- Choice A misclassifies $>4\\text{M kWh/yr}$ as Type 1/CECO (Type 1 stops at $4{,}000{,}000\\text{ kWh/yr}$).\n- Choice B uses $0.50$ instead of $0.60$ load factor.\n- Choice C forgets the $0.60$ load factor ($850 \\times 8760 = 7{,}446{,}000$) and mismatches Type 2 with CECO.",
      "calculatorTip": "Type `850 * 0.60 * 8760 = 4467600`. Compare to `4,000,000`: above 4M = **Type 2 (CEM)**; 500k–4M = **Type 1 (CECO)**.",
      "trap": "Remember the load factor! Multiplying peak kW by 8,760 directly overstates annual energy, while forgetting the 4M kWh threshold flips CECO and CEM.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-23",
      "number": 23,
      "subtopic": "R.A. 7832 — Utility System Loss",
      "category": "Computation",
      "twistType": "Denominator Basis Trap",
      "sourceTag": "R.A. 7832 (Anti-Pilferage Act)",
      "prompt": "In one billing month, a rural electric cooperative purchases **$125{,}000\\text{ MWh}$** of energy from suppliers and bills **$110{,}500\\text{ MWh}$** to customers (including authorized company use). Under **R.A. 7832** accounting conventions, what is its **percentage system loss**?",
      "choices": [
        "$14.5\\%$ (subtracting billed MWh directly in thousands)",
        "$13.1\\%$ (based on total energy billed to customers)",
        "$11.6\\%$ (based on total energy purchased/input)",
        "$8.84\\%$ (based on billed-to-input ratio complement)"
      ],
      "answerIndex": 2,
      "solution": "System loss (technical $I^2R$/core loss + non-technical pilferage/metering loss) is always expressed as a percentage of **total energy input/purchased**:\n\n$$\\%\\text{SL} = \\frac{E_{\\text{purchased}} - E_{\\text{billed}}}{E_{\\text{purchased}}} \\times 100\\% = \\frac{125{,}000 - 110{,}500}{125{,}000} \\times 100\\% = \\frac{14{,}500}{125{,}000} \\times 100\\% = 11.6\\%$$\n\n- Choice B wrongly divides by $E_{\\text{billed}} = 110{,}500$ ($14{,}500/110{,}500 = 13.12\\%$).\n- Choice D mis-scales the ratio $110.5/125 = 0.884$ by shifting a decimal.\n- Choice A treats the raw $14.5\\text{ GWh}$ difference directly as a percentage.",
      "calculatorTip": "Key in `(125000 - 110500) / 125000 * 100 = 11.6%`. Always divide loss by **energy purchased (input)**, never energy sold!",
      "trap": "Dividing by billed energy instead of purchased energy inflates the percentage from `11.6%` to `13.1%`.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-24",
      "number": 24,
      "subtopic": "R.A. 9513 — Net-Metering Billing",
      "category": "Computation",
      "twistType": "Retail vs. Export Generation Credit Rate",
      "sourceTag": "R.A. 9513 / ERC Net-Metering Rules",
      "prompt": "A clinic with an ERC-approved **$15\\text{ kW}$** net-metered rooftop PV system imports **$1{,}850\\text{ kWh}$** from the utility at a retail rate of **₱11.50/kWh** and exports **$420\\text{ kWh}$** of surplus solar energy credited at the blended generation charge of **₱6.20/kWh**. What is the clinic's net electricity bill for the month (excluding fixed metering fees)?",
      "choices": [
        "₱16,445.00 (net kWh difference multiplied by the full retail rate)",
        "₱18,671.00 (imports at retail rate minus exports at generation rate)",
        "₱21,275.00 (imports billed at retail rate with zero credit for exported energy)",
        "₱16,067.00 (exports credited at double the generation rate under FiT rules)"
      ],
      "answerIndex": 1,
      "solution": "Under Philippine ERC **Net-Metering** rules (implementing **R.A. 9513**), imported kWh is billed at the full retail tariff, while exported kWh is credited at the utility's **blended generation charge** (not the full retail rate):\n\n$$\\text{Import Charge} = 1{,}850 \\times \\text{₱}11.50 = \\text{₱}21{,}275.00$$\n$$\\text{Export Credit} = 420 \\times \\text{₱}6.20 = \\text{₱}2{,}604.00$$\n$$\\text{Net Bill} = \\text{₱}21{,}275.00 - \\text{₱}2{,}604.00 = \\text{₱}18{,}671.00$$\n\n- Choice A wrongly nets kWh at full retail rate: $(1{,}850 - 420) \\times 11.50 = \\text{₱}16{,}445.00$.\n- Choice C omits the export credit entirely.\n- Choice D fabricates a double FiT credit.",
      "calculatorTip": "Type `1850*11.50 - 420*6.20 = 18671`. In PH net-metering, **export credit = blended generation rate**, NOT full retail rate!",
      "trap": "Unlike simple 1-for-1 kWh netting in some countries, Philippine ERC net-metering credits exports at the **blended generation rate** (roughly half the retail rate).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "EE Laws, Res. 65 Ethics & Standards (Decision Pairs)"
      ]
    },
    {
      "id": "oesas-25",
      "number": 25,
      "subtopic": "R.A. 11058 — Right to Refuse Unsafe Work",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Imminent Danger vs Routine Hazard)",
      "sourceTag": "R.A. 11058 Sec. 6 & DOLE D.O. 198-18",
      "prompt": "A lineman is ordered to climb a rain-soaked steel pole beside an uninsulated, energized $13.8\\text{ kV}$ line without insulated gloves or a de-energization clearance. Under **R.A. 11058 (OSH Law) and DOLE D.O. 198-18**, how does this differ from a routine minor hazard like a dimly lit warehouse corridor?",
      "choices": [
        "Both situations prohibit refusing work until the regional DOLE inspector arrives on-site to issue a stoppage order",
        "Only a Safety Officer 4 (SO4) may stop work; ordinary workers must obey supervisors under all field conditions",
        "Imminent danger allows immediate refusal without retaliation; routine hazards go to committee",
        "Workers may refuse unsafe work only if they first waive their daily wages and sign a disciplinary acknowledgment form"
      ],
      "answerIndex": 2,
      "solution": "**R.A. 11058 Section 6** and **DOLE D.O. 198-18** guarantee every worker the **Right to Refuse Unsafe Work** without threat of reprisal or pay loss whenever an **imminent danger** exists (a condition reasonably expected to cause death or serious physical harm immediately, such as working live near $13.8\\text{ kV}$ without PPE or isolation). By contrast, a non-imminent routine hazard (like dim lighting) is reported through the supervisor and Safety Committee for scheduled correction.\n\n- Choice A delays life-saving refusal until an outside inspector arrives.\n- Choice D violates the anti-retaliation and no-pay-loss protection of R.A. 11058.\n- Choice B wrongly strips frontline workers of their statutory right to refuse imminent danger.",
      "calculatorTip": "R.A. 11058 decision pair: **Imminent Danger** (immediate risk of death/serious harm) -> **Immediate right to refuse** without retaliation; **Routine Hazard** -> report & schedule fix.",
      "trap": "Workers do NOT need to wait for DOLE or an SO4 before refusing an imminent electrocution hazard—Section 6 gives that right directly to the worker!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-26",
      "number": 26,
      "subtopic": "DOLE D.O. 198-18 — Safety Officer Categories",
      "category": "Concept/Twist",
      "twistType": "Training Hours & Role Match",
      "sourceTag": "DOLE D.O. 198-18 Sec. 3 & 14",
      "prompt": "Under **DOLE D.O. 198-18** (IRR of R.A. 11058), what mandatory training distinguishes a **Safety Officer 1 (SO1)** from a **Safety Officer 2 (SO2)**, and what mandatory OSH orientation must **every** newly hired worker receive regardless of risk level?",
      "choices": [
        "SO1 completes 40-hour BOSH/COSH; SO2 completes 80-hour advanced OSH; workers get orientation only in high-risk plants",
        "SO1 and SO2 both require 48 hours of specialized hazard training; office workers are exempt from all OSH orientation",
        "SO1 requires a PEE license with no OSH training; SO2 completes 8-hour orientation; workers take a 1-hour briefing",
        "SO1 takes 8-h OSH + 2-h TOT; SO2 takes 40-h BOSH/COSH; all workers take 8-h OSH"
      ],
      "answerIndex": 3,
      "solution": "Under **DOLE D.O. 198-18**:\n\n- **All Workers (Sec. 16):** Mandatory **8-hour OSH orientation seminar** (free, on company time) regardless of establishment risk class.\n- **SO1:** Completed mandatory **8-hour OSH orientation + 2-hour trainers' training**.\n- **SO2:** Completed the mandatory **40-hour BOSH or COSH** training course.\n- **SO3:** 40-hour BOSH/COSH + **48 hours** advanced/specialized OSH training + **2 years** OSH experience.\n- **SO4:** SO3 requirements + **80 hours** additional advanced/specialized OSH training + **4 years** experience as SO3.\n\nChoice A, Choice C, and Choice B misstate the hour requirements or falsely exempt low-risk/office workers.",
      "calculatorTip": "DO 198-18 ladder: **All workers = 8 h**; **SO1 = 8+2 h**; **SO2 = 40 h BOSH/COSH**; **SO3 = +48 h + 2 yr**; **SO4 = +80 h + 4 yr**.",
      "trap": "Even low-risk office workers must complete the mandatory **8-hour** OSH orientation—no workplace is exempt under R.A. 11058!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-27",
      "number": 27,
      "subtopic": "R.A. 11058 — Employer Duties & Penalties",
      "category": "Concept/Twist",
      "twistType": "Cost Allocation & Penalty Check",
      "sourceTag": "R.A. 11058 Secs. 4, 8 & 28",
      "prompt": "A contractor deducts the cost of arc-rated coveralls and insulated safety shoes from electricians' monthly wages, arguing that workers keep the gear. Under **R.A. 11058**, is this deduction legal—and what is the maximum **daily administrative fine** for willful failure or refusal to comply with OSH standards?",
      "choices": [
        "Illegal; employers must provide PPE free of charge; willful refusal carries up to ₱100k/day",
        "Illegal only in high-risk power plants; willful refusal is penalized exclusively by a 3-day suspension of the SO2",
        "Legal for non-regular project electricians; willful refusal carries a maximum fine of ₱20,000 per calendar year",
        "Legal if amortized over 12 months with worker consent; willful refusal carries a flat one-time ₱10,000 fine"
      ],
      "answerIndex": 0,
      "solution": "Under **R.A. 11058 Section 8 (Workers' Right to PPE)** and **DOLE D.O. 198-18**, every employer, contractor, or subcontractor MUST provide all required **PPE free of charge**—cost recovery via wage deductions is strictly illegal. Under **Section 28**, willful failure or refusal to comply with OSH standards or a compliance order carries an administrative fine of **up to ₱100,000 per day** until the violation is corrected.\n\n- Choice D and Choice C unlawfully shift PPE costs onto workers and severely understate the ₱100,000/day statutory ceiling.\n- Choice B falsely restricts free PPE to high-risk plants.",
      "calculatorTip": "R.A. 11058 enforcement anchor: **PPE = 100% FREE to workers**; willful non-compliance fine = **up to ₱100,000 per day**.",
      "trap": "Contractors cannot bypass free-PPE duties by calling electricians 'project-based'—R.A. 11058 explicitly covers contractors and subcontractors!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-28",
      "number": 28,
      "subtopic": "Lockout/Tagout (LOTO) & Zero-Energy Verification",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Breaker Off vs Full LOTO)",
      "sourceTag": "OSHA 1910.147 / NFPA 70E",
      "prompt": "Before replacing a $480\\text{ V}$ motor starter contactor, a technician switches the upstream feeder breaker OFF and tapes a handwritten note over the handle. Why is this unsafe compared to full **Lockout/Tagout (LOTO)**, and what final step proves zero voltage before touching busbars?",
      "choices": [
        "A tag alone provides physical isolation equal to a padlock whenever the circuit runs below 600 V AC",
        "Taping the breaker handle is compliant LOTO provided the panel door is closed and the supervisor is informed",
        "Switching the breaker OFF guarantees zero voltage; only a visual inspection of the handle position is needed",
        "Taped breakers can be flipped on; LOTO requires personal padlock, tag, and Live-Dead-Live test"
      ],
      "answerIndex": 3,
      "solution": "Merely flipping a breaker OFF and taping a note leaves the switch physically operable by anyone walking past—and does not verify that the upstream blades actually opened or that no backfeed/stored charge remains. Full **LOTO** requires: (1) notify & shut down, (2) isolate all energy sources, (3) apply a **personal padlock + danger tag**, (4) dissipate stored energy (capacitors/springs), and (5) **Verify zero energy** using a **Live–Dead–Live** test (test voltmeter on a known live source, test target circuit phase-to-phase and phase-to-ground to confirm dead, then re-test meter on the known live source to prove the meter didn't fail!).\n\n- Choice B and Choice A falsely equate a tag/tape with positive mechanical locking.\n- Choice C ignores welded breaker contacts, mislabeled circuits, and backfeeds.",
      "calculatorTip": "LOTO final check: **Live -> Dead -> Live** (proves the tester works BEFORE and AFTER reading 0 V!).",
      "trap": "Never trust a panel label or a single `0 V` meter reading without testing the meter on a known live source before and after!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-29",
      "number": 29,
      "subtopic": "Group Lockout/Tagout Protocol",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Single Supervisor Lock vs Group Hasp)",
      "sourceTag": "OSHA 1910.147 / NFPA 70E",
      "prompt": "Four technicians (two electricians and two millwrights) work simultaneously on a de-energized crusher motor. The lead electrician finishes early and leaves the site. Under proper **Group LOTO** rules, how must locks be applied so the motor cannot be re-energized while any worker remains exposed?",
      "choices": [
        "The lead electrician places one master padlock for the entire four-person crew and hands the spare key to the operator",
        "Any crew member who finishes first may cut off remaining locks once they call out loudly across the plant floor",
        "Every worker attaches their own personal padlock on a multi-lock hasp (or group lockbox) and removes only their own lock",
        "Only electricians place padlocks on the disconnect; millwrights sign a paper logbook at the control room desk instead"
      ],
      "answerIndex": 2,
      "solution": "The golden rule of **Group LOTO** is **one person, one lock, one key**. Using a multi-lock scissor hasp or group lockbox, **each exposed worker**—regardless of craft—places and removes **only their own** individually keyed padlock. Thus, when the lead electrician finishes and removes their lock, the other three locks keep the disconnect physically locked open until every worker is safely clear.\n\n- Choice A violates single-key personal control (one master lock/spare key risks premature re-energization).\n- Choice D leaves millwrights unprotected by a paper logbook.\n- Choice B violates strict lock-removal authorization rules.",
      "calculatorTip": "Group LOTO rule: **Every exposed worker = 1 personal padlock + 1 unique key** (no shared keys, no 'one lock for the whole crew').",
      "trap": "A shift supervisor's lock NEVER substitutes for individual workers' personal padlocks during group maintenance.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-30",
      "number": 30,
      "subtopic": "Stored Electrical Energy & Backfeed",
      "category": "Concept/Twist",
      "twistType": "Hidden Energy Source Trap",
      "sourceTag": "NFPA 70E / PEC Safety",
      "prompt": "After locking out the main utility breaker feeding a factory switchgear lineup, which pair of hidden energy hazards can STILL deliver a lethal shock or severe mechanical injury inside the apparently de-energized equipment?",
      "choices": [
        "Closed metering current transformer (CT) shorting blocks and bonded equipment grounding conductors",
        "Charged power-factor capacitors and reverse backfeed from standby UPS, PV, or generators",
        "Step-down control transformers disconnected on both primary and secondary terminals with open disconnects",
        "Residual magnetic hysteresis in steel enclosures and low ambient humidity inside the switchgear room"
      ],
      "answerIndex": 1,
      "solution": "Locking out only the main utility feeder does NOT automatically make switchgear safe because of **stored energy** and **secondary sources**:\n\n- **Capacitor banks / VFD DC buses** can retain lethal DC voltage for minutes after shutoff (require bleed-down wait + discharge + voltage verification).\n- **UPS systems, solar PV inverters, standby generators, or tied dual-feed breakers** can **backfeed** live voltage onto the load-side bus!\n- (Also watch for **open-circuited CT secondaries**—which develop dangerously high peak voltages—whereas shorted CT blocks in Choice A are the safe state!)\n- Choice D, Choice A, and Choice C list benign or already-safe conditions.",
      "calculatorTip": "Zero-energy check must isolate **ALL sources** (utility + UPS + PV + genset) AND discharge **capacitors / charged breaker springs**.",
      "trap": "Wait on VFD DC bus and power-factor capacitor banks! Even with the utility breaker locked open, DC bus voltage can remain lethal.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-31",
      "number": 31,
      "subtopic": "NFPA 70E — Shock vs. Arc Flash Boundaries",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Shock vs Thermal Boundary)",
      "sourceTag": "NFPA 70E / IEEE 1584",
      "prompt": "While reviewing an energized switchgear safety label, an engineer sees both a **Restricted Approach Boundary** and an **Arc Flash Boundary**. What specific hazard and threshold defines the **Arc Flash Boundary** compared to the **Restricted Approach Boundary**?",
      "choices": [
        "Arc Flash Boundary marks minimum clearance for unqualified visitors; Restricted Approach marks 1.2 cal/cm² thermal burn onset",
        "Arc Flash marks 1.2 cal/cm² (2nd-degree burn onset); Restricted marks shock risk needing PPE",
        "Arc Flash Boundary applies strictly above 69 kV transmission lines; Restricted Approach applies only to DC battery rooms",
        "Both boundaries are always identical distances computed solely from the nominal line-to-line system voltage"
      ],
      "answerIndex": 1,
      "solution": "**NFPA 70E** separates **shock protection** boundaries from the **arc-flash thermal** boundary:\n\n- **Arc Flash Boundary:** The distance from a prospective arc source at which incident thermal energy drops to **$1.2\\text{ cal/cm}^2$ ($5\\text{ J/cm}^2$)**—the threshold for onset of a **second-degree burn** on bare skin. Crossing it requires **arc-rated (AR) PPE**.\n- **Restricted Approach Boundary:** An inner **shock** boundary around exposed energized parts where risk of electric shock/inadvertent movement requires a **qualified person** using shock protection techniques (insulated tools/gloves). (Unqualified persons are kept outside the outer **Limited Approach Boundary**.)\n\nChoice A swaps the boundaries; Choice C restricts them to wrong voltages; Choice D ignores that arc-flash distance depends heavily on fault current and clearing time, not just voltage!",
      "calculatorTip": "NFPA 70E anchors: **Arc Flash Boundary** = **$1.2\\text{ cal/cm}^2$** (2nd-degree burn); **Limited** = unqualified keep-out; **Restricted** = qualified + shock PPE.",
      "trap": "A $480\\text{ V}$ panel with high fault current and slow breaker clearing can have a LARGER Arc Flash Boundary than its Limited Approach shock boundary!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-32",
      "number": 32,
      "subtopic": "Electrical Safety — GFCI vs. AFCI vs. Breaker",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Shock vs Fire Protection)",
      "sourceTag": "PEC 2017 / NFPA 70",
      "prompt": "Compare a **Class A GFCI**, an **AFCI**, and a standard **$20\\text{ A}$ thermal-magnetic circuit breaker** protecting a $230\\text{ V}$ branch circuit. Which device specifically protects a person from lethal electrocution during a line-to-ground fault through the body—and why does a $20\\text{ A}$ breaker fail to prevent shock?",
      "choices": [
        "AFCI trips at 4–6 mA ground-current imbalance to prevent electrocution; a GFCI detects only high-resistance series cable arcs",
        "A 20 A thermal-magnetic breaker trips instantaneously at 10 mA ground fault; GFCIs are required only for overload protection",
        "GFCI trips at 4–6 mA ground-current imbalance to prevent electrocution; a 20 A breaker allows lethal 100 mA body current",
        "Both GFCI and AFCI protect exclusively against transformer overvoltage surges and cannot open under line-to-ground faults"
      ],
      "answerIndex": 2,
      "solution": "Each protective device targets a completely different hazard:\n\n- **Class A GFCI (Ground-Fault Circuit Interrupter):** Compares hot and neutral currents via a differential CT and trips within milliseconds at **$4\\text{–}6\\text{ mA}$** imbalance—well below the ventricular fibrillation threshold ($50\\text{–}100\\text{ mA}$)—specifically protecting **human life against electric shock**.\n- **AFCI (Arc-Fault Circuit Interrupter):** Analyzes high-frequency current waveforms to detect dangerous **arcing faults** (damaged cords/loose connections) and prevent **electrical fires** (ruling out Choice A).\n- **Standard 20 A Breaker:** Protects **conductors** against overload and short-circuit; a fatal $100\\text{ mA}$ shock through a person looks like a tiny normal load to a $20\\text{ A}$ breaker (ruling out Choice B).\n- Choice D confuses them with surge protective devices (SPDs).",
      "calculatorTip": "3-way protection map: **Breaker** = wires (overload/SC); **GFCI** = people ($4\\text{–}6\\text{ mA}$ shock); **AFCI** = buildings (arc-fault fire).",
      "trap": "Never assume a grounded circuit with a 15 A or 20 A breaker stops electrocution—$0.1\\text{ A}$ kills a human while never tripping a $20\\text{ A}$ breaker!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-33",
      "number": 33,
      "subtopic": "Electrical Safety — Step & Touch Potential",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Ground-Fault Escape)",
      "sourceTag": "IEEE 80 / Electrical Safety",
      "prompt": "A live $13.8\\text{ kV}$ overhead conductor snaps and falls onto wet asphalt $4\\text{ m}$ from a worker. Why is **running away with long strides** potentially fatal, and what is the correct escape movement?",
      "choices": [
        "Long strides trigger touch potential on air ions; reach out and steady yourself against the nearest steel fence post",
        "Wide strides bridge radial ground voltage (step potential); shuffle or hop with feet together",
        "Running creates electrostatic wind charge; crawl flat on hands and knees across the wet asphalt to stay low",
        "Wet asphalt eliminates voltage gradients completely; only touching the fallen copper wire directly carries shock risk"
      ],
      "answerIndex": 1,
      "solution": "Current radiating through the earth from a fallen HV conductor creates steep concentric voltage rings around the fault point. Taking wide strides places the two feet on rings of very different voltage, driving lethal current up one leg and down the other (**Step Potential**). The safe escape is keeping both feet tightly together (**shuffling** with heel-to-toe contact without lifting feet apart, or hopping cleanly with both feet together) until well clear of the gradient zone.\n\n- Choice C is deadly because crawling spreads hands and knees wide across an even larger voltage drop right across the chest!\n- Choice A adds **Touch Potential** by grabbing a metallic fence at a different ground potential.\n- Choice D ignores the earth potential rise (EPR) voltage gradient around grounded faults.",
      "calculatorTip": "Safety pair: **Step potential** = voltage between two feet on ground (shuffle feet together!); **Touch potential** = voltage between hand on metal object and feet on ground.",
      "trap": "NEVER crawl or run away from a downed power line—both maximize the distance between ground contact points and drive current through the body!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-34",
      "number": 34,
      "subtopic": "Electrical Shock Physiology (AC vs. DC)",
      "category": "Concept/Twist",
      "twistType": "Threshold & Frequency Sensitivity",
      "sourceTag": "IEC 60479 / Electrical Safety",
      "prompt": "At equal rms magnitude (for example, $60\\text{ mA}$ across the chest for $1\\text{ second}$), why is **$60\\text{ Hz}$ AC** significantly more hazardous to the human heart and muscles than **pure DC**—and roughly where does the adult **let-go threshold** occur for $60\\text{ Hz}$ AC?",
      "choices": [
        "60 Hz AC disrupts cardiac rhythm and locks muscles; adult let-go threshold is ~10–20 mA",
        "DC has a higher peak voltage than equal-rms AC, making DC three times deadlier; 60 Hz let-go is about 500 mA",
        "60 Hz AC only causes thermal burns without affecting nerves; adult let-go threshold is strictly above 1.0 A",
        "AC and DC produce identical cardiac fibrillation risks at every current level; perception starts at 100 mA"
      ],
      "answerIndex": 0,
      "solution": "Human nerves and heart pacemaker cells are uniquely sensitive to frequencies near **$50\\text{–}60\\text{ Hz}$**:\n\n- **~1 mA:** Threshold of perception.\n- **~10–20 mA:** **Let-go threshold** (involuntary tetanic muscle contraction locks the hand onto the conductor so the victim cannot release).\n- **~50–100+ mA:** **Ventricular fibrillation** (chaotic heart quivering—leading cause of electrocution death; $60\\text{ Hz}$ AC triggers fibrillation at roughly $3\\times\\text{–}5\\times$ lower current than pure DC!).\n\nChoice B reverses AC vs DC peak/lethality; Choice C and Choice D overstate physiological thresholds by orders of magnitude.",
      "calculatorTip": "60 Hz AC shock ladder: **1 mA** feel, **10–20 mA** can't let go, **50–100 mA** heart fibrillation, **>1 A** severe burns/cardiac clamp.",
      "trap": "Remember it is **CURRENT ($I$)** through the heart (not voltage alone) that kills—and $60\\text{ Hz}$ AC is deadlier than equal-rms DC!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-35",
      "number": 35,
      "subtopic": "Insulating Rubber Gloves (ASTM D120)",
      "category": "Concept/Twist",
      "twistType": "PPE Rating & Inspection Check",
      "sourceTag": "ASTM D120 / NFPA 70E",
      "prompt": "An electrician must perform voltage verification on an energized **$480\\text{ V}$ AC** distribution panel using voltage-rated rubber insulating gloves. Which minimum **ASTM glove class** applies, and what pre-use inspection and mechanical protection are required?",
      "choices": [
        "Class 00 (500 V) or Class 0 (1 kV), air-tested before use, worn under leather protectors",
        "Heavy cotton mechanic gloves inspected visually once a year, since 480 V lies below the 600 V low-voltage threshold",
        "Class 00 rubber gloves tested every 5 years and worn over leather gloves to shield the leather from arc heat",
        "Class 2 (17,000 V AC) worn bare without leather protectors so the electrician keeps maximum finger grip on test probes"
      ],
      "answerIndex": 0,
      "solution": "Under **ASTM D120 / NFPA 70E**:\n\n- **Class 00** (beige label) is rated up to **$500\\text{ V AC}$** and **Class 0** (red label) up to **$1{,}000\\text{ V AC}$** (Class 1 = $7.5\\text{ kV}$, Class 2 = $17\\text{ kV}$)—so Class 00 or Class 0 covers $480\\text{ V}$ AC.\n- Rubber gloves MUST undergo a **field air-roll/inflation test** for pinholes before every use, periodic dielectric lab re-testing (every **6 months** once issued), and be worn **inside leather protectors** to prevent punctures/cuts.\n\n- Choice D omits leather protectors (risking fatal puncture) and over-specifies bulky Class 2.\n- Choice B uses non-insulating cotton on lethal $480\\text{ V}$.\n- Choice C reverses the layering (leather goes OUTSIDE rubber) and cites a dangerous 5-year test cycle.",
      "calculatorTip": "Rubber glove voltages: **00 = 500 V**, **0 = 1 kV**, **1 = 7.5 kV**, **2 = 17 kV**. Always **air-test** + **leather OUTSIDE** + **6-month retest**.",
      "trap": "Never wear rubber insulating gloves over leather or without leather protectors—a tiny metal burr pinhole destroys dielectric insulation instantly!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-36",
      "number": 36,
      "subtopic": "BOSH — Permit-Required Confined Space",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Safe Atmosphere & Rescue)",
      "sourceTag": "DOLE OSHS / OSHA 1910.146",
      "prompt": "Before electricians descend into an underground utility cable vault (a permit-required confined space), atmospheric monitoring reads **$18.2\\%$ oxygen** and **$12\\%$ LEL** flammable vapor. What do these readings mean—and if a worker collapses inside a vault, what must the outside attendant do?",
      "choices": [
        "Entry is allowed with a dust mask because oxygen exceeds 16% and LEL is below 50%; attendant immediately climbs in to help",
        "Entry is allowed once a portable box fan runs for 2 minutes without re-testing; attendant enters holding their breath",
        "Entry is prohibited (oxygen below 19.5% and LEL above 10%); never enter unequipped—summon rescue and use retrieval gear",
        "Only oxygen above 23.5% is hazardous; 18.2% oxygen and 12% LEL are normal for underground concrete cable manholes"
      ],
      "answerIndex": 2,
      "solution": "Standard **Confined Space** atmospheric limits require:\n\n1. **Oxygen ($\\text{O}_2$):** Strictly between **$19.5\\%$ and $23.5\\%$** ($<19.5\\%$ = oxygen-deficient asphyxiation hazard; $>23.5\\%$ = oxygen-enriched fire/explosion hazard).\n2. **Flammable gas/vapor:** Strictly **below $10\\%$ of the Lower Explosive Limit (LEL)**.\n3. **Toxic gases** (e.g., $\\text{H}_2\\text{S}, \\text{CO}$): Below Permissible Exposure Limits (PEL).\n\nHere BOTH readings fail ($18.2\\% < 19.5\\%$ and $12\\% > 10\\%$ LEL), so entry is strictly barred until forced ventilation and re-testing pass. Also, over 60% of confined-space fatalities are **would-be rescuers**—the outside attendant must NEVER enter unequipped, instead activating trained rescue and non-entry tripod retrieval!\n\nChoice A, Choice B, and Choice D violate both the $19.5\\%\\text{–}23.5\\%$ $\\text{O}_2$ / $<10\\%$ LEL thresholds and non-entry rescue rules.",
      "calculatorTip": "Confined-space numbers: **$\\text{O}_2$ = 19.5% to 23.5%**, **LEL < 10%**, test order = **$\\text{O}_2 \\to$ Flammables $\\to$ Toxics**, **never enter unequipped to rescue**!",
      "trap": "High oxygen ($>23.5\\%$) is ALSO dangerous (explosive combustion), and rushing into a vault to pull out a collapsed coworker kills rescuers every year!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-37",
      "number": 37,
      "subtopic": "BOSH — Fire Tetrahedron & Special Fire Classes",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Class D vs Class K vs Class C)",
      "sourceTag": "NFPA 10 / BOSH Fire Safety",
      "prompt": "Compare two specialized workplace fires: (1) burning **magnesium shavings** in a machine shop and (2) overheated **deep-fryer vegetable oil** in a plant canteen. Which fire class and extinguisher pairing prevents catastrophic flare-up?",
      "choices": [
        "Class B foam (AFFF) for magnesium; Class D dry sand for deep-fryer vegetable oil",
        "Class K wet chemical for magnesium; Class A water mist for deep-fryer vegetable oil",
        "Class A pressurized water for magnesium; Class C carbon dioxide for deep-fryer vegetable oil",
        "Class D dry powder for magnesium; Class K wet chemical (saponification) for cooking oil"
      ],
      "answerIndex": 3,
      "solution": "- **Class D (Combustible Metals — Mg, Ti, Na, K, Li):** Burn at extreme temperatures and react **violently/explosively with water or $\\text{CO}_2$**! They require specialized **Class D dry powder** agents (sodium chloride, graphite, copper powder) that smother and crust over the burning metal.\n- **Class K (Commercial Cooking Oils & Fats):** Burn at very high auto-ignition temperatures; **wet chemical** (potassium acetate/carbonate) creates a soapy foam blanket via **saponification**, cooling the oil and blocking re-ignition.\n- Water (Choice C, Choice B) causes violent steam/hydrogen explosions on both burning magnesium and hot cooking oil; AFFF foam (Choice A) is water-based and likewise dangerous on magnesium.",
      "calculatorTip": "Special fire duo: **Class D (Metals)** = Dry Powder (NEVER water!); **Class K (Kitchen oils)** = Wet Chemical (saponification).",
      "trap": "Do not confuse **ABC Dry Chemical** (Class A/B/C) with **Class D Dry Powder**—standard ABC extinguishers are NOT rated for burning magnesium or lithium metal!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-38",
      "number": 38,
      "subtopic": "BOSH — Engineering vs. Administrative Controls",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Physical Interlock vs Warning Sign)",
      "sourceTag": "BOSH / NIOSH Hierarchy of Controls",
      "prompt": "A high-voltage test bay installs an **interlocked safety gate** that physically trips the test transformer the instant the door opens, replacing an older system that relied solely on a flashing red beacon and a 'Keep Out' procedure. In the **Hierarchy of Controls**, which upgrade occurred?",
      "choices": [
        "Upgraded from Personal Protective Equipment (PPE) to Substitution of the high-voltage hazard",
        "Downgraded from Elimination to Administrative Control because operators must still open a gate",
        "Upgraded from Administrative Control (sign/procedure) to Engineering Control (physical door interlock)",
        "Upgraded from Substitution to Elimination because the transformer voltage no longer exists inside the plant"
      ],
      "answerIndex": 2,
      "solution": "In the 5-tier **Hierarchy of Controls** (**Elimination > Substitution > Engineering > Administrative > PPE**):\n\n- Warning beacons, signs, training, and SOPs rely on human compliance -> **Administrative Controls**.\n- Physical guards, machine barriers, local exhaust ventilation, and **safety interlocks** isolate people from the hazard automatically without relying on worker memory -> **Engineering Controls**.\n\n- Choice A mislabels warning signs as PPE and an interlock as Substitution.\n- Choice B and Choice D misclassify the hazard as eliminated—high voltage still exists inside the test bay when the gate is shut.",
      "calculatorTip": "Quick split: **Changes hardware to physically block/trip hazard** = **Engineering**; **Changes rules, signs, or shifts** = **Administrative**.",
      "trap": "Interlocks are **Engineering Controls**, NOT Elimination—Elimination removes the hazard from the facility completely.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-39",
      "number": 39,
      "subtopic": "BOSH — GHS Labeling & Safety Data Sheets",
      "category": "Concept/Twist",
      "twistType": "Standardized 16-Section SDS Check",
      "sourceTag": "DOLE D.O. 136-14 (GHS)",
      "prompt": "Under **DOLE D.O. 136-14** adopting the Globally Harmonized System (**GHS**) for industrial chemicals (such as lead-acid battery sulfuric acid and insulating mineral oils), how many standardized sections does a **Safety Data Sheet (SDS)** contain, and which signal word indicates the **more severe** hazard category?",
      "choices": [
        "12 standardized sections; 'Caution' indicates more severe hazards than 'Danger'",
        "8 standardized sections; 'Danger' and 'Warning' carry identical regulatory severity",
        "16 standardized sections; 'Danger' indicates more severe hazards than 'Warning'",
        "10 standardized sections; 'Warning' indicates more severe hazards than 'Danger'"
      ],
      "answerIndex": 2,
      "solution": "Under **GHS / DOLE D.O. 136-14**:\n\n- Every **Safety Data Sheet (SDS)** follows a strict **16-section** international format (Sec. 1 Identification, Sec. 2 Hazards, ..., Sec. 4 First Aid, Sec. 8 Exposure Controls/PPE, ..., Sec. 16 Other Info).\n- GHS uses strictly **two signal words**: **'Danger'** (for more severe hazard categories) and **'Warning'** (for less severe hazard categories). ('Caution' is not a GHS signal word.)\n\nChoice D, Choice A, and Choice B cite incorrect section counts or invert/invent signal word hierarchy.",
      "calculatorTip": "GHS memory check: **16** SDS sections; **2** signal words -> **Danger** (worse) > **Warning** (less severe).",
      "trap": "Do not pick 'Caution'—GHS dropped 'Caution' and standardized strictly on **Danger** and **Warning**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-40",
      "number": 40,
      "subtopic": "BOSH — Injury Frequency & Severity Rates",
      "category": "Computation",
      "twistType": "1,000,000 vs. 200,000 Exposure Base",
      "sourceTag": "DOLE OSHS Rule 1050",
      "prompt": "An electrical manufacturing plant employs **$250$ workers** who each log **$2{,}000\\text{ employee-hours}$** in one year. During the year, the plant records **$4$ disabling injuries** resulting in **$120$ total lost workdays**. Using the Philippine **DOLE OSHS Rule 1050** (million-man-hour) basis, what are its **Frequency Rate (FR)** and **Severity Rate (SR)**?",
      "choices": [
        "$\\text{FR} = 16.0$, $\\text{SR} = 480.0$",
        "$\\text{FR} = 8.0$, $\\text{SR} = 240.0$",
        "$\\text{FR} = 1.6$, $\\text{SR} = 48.0$",
        "$\\text{FR} = 2.0$, $\\text{SR} = 60.0$"
      ],
      "answerIndex": 1,
      "solution": "First compute total annual employee-hours of exposure:\n\n$$H = 250 \\times 2{,}000 = 500{,}000\\text{ employee-hours}$$\n\nUnder **DOLE OSHS Rule 1050** (and ANSI Z16.1), both Frequency Rate and Severity Rate use a **$1{,}000{,}000$ employee-hour** base:\n\n$$\\text{FR} = \\frac{\\text{Disabling Injuries} \\times 1{,}000{,}000}{H} = \\frac{4 \\times 10^6}{500{,}000} = 8.0$$\n$$\\text{SR} = \\frac{\\text{Days Lost} \\times 1{,}000{,}000}{H} = \\frac{120 \\times 10^6}{500{,}000} = 240.0$$\n\n- Choice C uses OSHA's $200{,}000$-hour TRIR base ($1.6$ and $48.0$) instead of DOLE Rule 1050's $1{,}000{,}000$-hour base.\n- Choice A doubles the rates by miscomputing exposure hours as $250{,}000$.\n- Choice D divides by $2{,}000{,}000$ exposure hours ($4\\times$ too large) instead of $500{,}000$ ($4 \\times 10^6 / 2{,}000{,}000 = 2.0$ and $120 \\times 10^6 / 2{,}000{,}000 = 60.0$).",
      "calculatorTip": "DOLE Rule 1050 base = **$10^6$ man-hours**: `4 * 1e6 / (250 * 2000) = 8.0` and `120 * 1e6 / 500000 = 240.0`.",
      "trap": "Watch the base! Philippine **DOLE OSHS Rule 1050** uses **$1{,}000{,}000$ hours** (ANSI basis), NOT US OSHA's $200{,}000$ hours!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-41",
      "number": 41,
      "subtopic": "Electrical Safety — Body Shock Current",
      "category": "Computation",
      "twistType": "Wet Skin Resistance Collapse",
      "sourceTag": "IEC 60479 / Electrical Safety",
      "prompt": "A maintenance worker standing barefoot on a wet floor accidentally touches an exposed **$230\\text{ V}$ AC ($60\\text{ Hz}$)** live terminal. If the total hand-to-foot wet body resistance is **$1{,}000\\text{ }\\Omega$** in series with **$150\\text{ }\\Omega$** floor contact resistance, what current flows through the body—and which hazard zone is reached?",
      "choices": [
        "$200\\text{ mA}$ — lethal ventricular fibrillation zone (above $50\\text{–}100\\text{ mA}$)",
        "$230\\text{ mA}$ — harmless perception zone because $230\\text{ V}$ is classified as low voltage",
        "$5.0\\text{ A}$ — guaranteed to trip a standard $20\\text{ A}$ branch breaker instantaneously",
        "$20.0\\text{ mA}$ — just below the threshold of perception with zero muscular effect"
      ],
      "answerIndex": 0,
      "solution": "Sum the series resistances in the shock loop and apply Ohm's Law:\n\n$$R_{\\text{total}} = R_{\\text{body}} + R_{\\text{contact}} = 1{,}000 + 150 = 1{,}150\\text{ }\\Omega$$\n$$I_{\\text{body}} = \\frac{V}{R_{\\text{total}}} = \\frac{230\\text{ V}}{1{,}150\\text{ }\\Omega} = 0.200\\text{ A} = 200\\text{ mA}$$\n\nAt $60\\text{ Hz}$ AC, **$200\\text{ mA}$** is squarely inside the **lethal ventricular fibrillation zone** ($>50\\text{–}100\\text{ mA}$), yet $0.2\\text{ A}$ is $100\\times$ too small to trip a $20\\text{ A}$ breaker (which is why wet locations require a **$4\\text{–}6\\text{ mA}$ GFCI**!).\n\n- Choice B omits $R_{\\text{contact}}$ and dangerously calls $230\\text{ mA}$ harmless.\n- Choice D is off by a factor of $10\\times$ and misstates the $1\\text{ mA}$ perception threshold.\n- Choice C divides by $46\\text{ }\\Omega$ and falsely claims $5\\text{ A}$ trips a $20\\text{ A}$ breaker.",
      "calculatorTip": "Key in `230 / (1000 + 150) * 1000 = 200 mA`. Notice dry skin (~100 kΩ) gives only ~2.3 mA, whereas wet skin (~1 kΩ) jumps $100\\times$ into fatal fibrillation!",
      "trap": "Never dismiss $230\\text{ V}$ 'low voltage' as mild—wet skin cuts body resistance by ~100×, turning $230\\text{ V}$ directly lethal!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-42",
      "number": 42,
      "subtopic": "BOSH — Permissible Noise Exposure Dose",
      "category": "Computation",
      "twistType": "5 dBA Exchange Rate & Cumulative Dose",
      "sourceTag": "DOLE OSHS Rule 1074",
      "prompt": "Under **DOLE OSHS Rule 1074** (permissible noise limit: **$90\\text{ dBA}$ for $8\\text{ h}$**, halving exposure time for every **$+5\\text{ dBA}$** increase), a generator-room technician works **$4\\text{ h}$ at $90\\text{ dBA}$**, **$2\\text{ h}$ at $95\\text{ dBA}$**, and **$0.5\\text{ h}$ at $100\\text{ dBA}$** in one shift. What is the cumulative noise dose ratio **$D = \\sum (C_i/T_i)$**, and does it comply?",
      "choices": [
        "$D = 1.50$ ($150\\%$) — exceeds the limit because $100\\text{ dBA}$ allows strictly $1\\text{ h}$ maximum",
        "$D = 1.25$ ($125\\%$) — exceeds the unity limit ($D > 1.0$), so hearing controls/PPE are mandatory",
        "$D = 0.81$ ($81\\%$) — complies because total noisy shift time is only $6.5\\text{ h} < 8\\text{ h}$",
        "$D = 1.00$ ($100\\%$) — exactly at the permissible boundary with zero corrective action needed"
      ],
      "answerIndex": 1,
      "solution": "First list the DOLE Rule 1074 permissible duration $T_i$ using the **$5\\text{ dBA}$ exchange rate**:\n\n- $90\\text{ dBA} \\to T_1 = 8\\text{ h}$\n- $95\\text{ dBA} \\to T_2 = 4\\text{ h}$\n- $100\\text{ dBA} \\to T_3 = 2\\text{ h}$\n\nSum the fractional daily noise dose:\n\n$$D = \\frac{C_1}{T_1} + \\frac{C_2}{T_2} + \\frac{C_3}{T_3} = \\frac{4}{8} + \\frac{2}{4} + \\frac{0.5}{2} = 0.50 + 0.50 + 0.25 = 1.25\\text{ (or }125\\%\\text{)}$$\n\nBecause **$D = 1.25 > 1.0$**, the combined exposure **exceeds** the legal daily limit even though each individual segment was below its own cap!\n\n- Choice C divides $6.5\\text{ h}/8\\text{ h} = 0.81$, ignoring the higher intensity levels.\n- Choice D drops the $0.5\\text{ h}$ segment at $100\\text{ dBA}$.\n- Choice A mistakes the $105\\text{ dBA}$ limit ($1\\text{ h}$) for $100\\text{ dBA}$ ($2\\text{ h}$).",
      "calculatorTip": "DOLE noise table (+5 dBA halves hours): `90->8h`, `95->4h`, `100->2h`, `105->1h`, `110->0.5h`, `115->0.25h`. Sum `C/T`; safe only if `<= 1.0`!",
      "trap": "Never check each noise level in isolation—DOLE Rule 1074 requires the **sum** $\\sum (C_i / T_i) \\le 1.0$ across the entire shift!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "BOSH, R.A. 11058 & Electrical Safety"
      ]
    },
    {
      "id": "oesas-43",
      "number": 43,
      "subtopic": "Technopreneurship — IP Protection (R.A. 8293)",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Patent vs Copyright vs Trademark)",
      "sourceTag": "R.A. 8293 (IP Code of the Philippines)",
      "prompt": "An EE startup develops (1) a brand-new solid-state fault-current limiter circuit topology, (2) the embedded C firmware source code written for its MCU, and (3) the commercial brand name and logo stamped on the casing. Under **R.A. 8293 (IP Code of the Philippines)**, which exact trio of IP protections matches (1), (2), and (3)?",
      "choices": [
        "(1) Industrial Design (7 yrs), (2) Trade Secret (10 yrs fixed), and (3) Copyright (20 yrs fixed)",
        "(1) Trademark (20 yrs), (2) Industrial Design (15 yrs), and (3) Invention Patent (7 yrs non-renewable)",
        "(1) Copyright (20 yrs), (2) Invention Patent (life + 50 yrs), and (3) Utility Model (10 yrs, renewable)",
        "(1) Invention Patent (20 yrs), (2) Copyright (life + 50 yrs), and (3) Trademark (10 yrs, renewable)"
      ],
      "answerIndex": 3,
      "solution": "Under **R.A. 8293 (Intellectual Property Code of the Philippines)**, each creative asset maps to a distinct legal instrument:\n\n- **Invention Patent:** Protects a new, inventive, industrially applicable technical product/process (like a novel fault-current limiter circuit) for **20 years** from filing date.\n- **Copyright:** Protects original literary/artistic expression—explicitly including **computer programs/source code**—generally for the **author's lifetime plus 50 years**.\n- **Trademark:** Protects distinctive brand names, marks, and logos identifying goods/services for **10 years**, **indefinitely renewable** upon continued use.\n\nChoice C, Choice B, and Choice A scramble the legal instruments and statutory terms.",
      "calculatorTip": "R.A. 8293 IP terms: **Patent = 20 yr** (invention), **Utility Model = 7 yr** (no inventive step), **Industrial Design = 5+5+5 = 15 yr** (appearance), **Trademark = 10 yr renewable** (brand), **Copyright = life + 50 yr** (code/books).",
      "trap": "Software source code expression is protected by **Copyright** (not trademark), while a novel hardware circuit/method requires a **Patent**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-44",
      "number": 44,
      "subtopic": "Technopreneurship — Patent vs. Trade Secret vs. Utility Model",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Disclosure vs Secrecy)",
      "sourceTag": "R.A. 8293 / Technopreneurship 101",
      "prompt": "A battery-analytics startup builds a cloud-side state-of-health algorithm that runs strictly on its private servers (never exposed to buyers), while its hardware team makes a modest mechanical enclosure clip improvement that is new and useful but lacks a major inventive step. Under **R.A. 8293**, which strategic IP pair fits best?",
      "choices": [
        "Utility Model for the cloud algorithm (renewable indefinitely); Copyright for the mechanical clip's functional strength",
        "Trade Secret for the private cloud algorithm (no expiry if kept secret); Utility Model (7 yrs) for the modest clip",
        "Industrial Design for the private cloud algorithm; Invention Patent for the clip because patents need no inventive step",
        "Invention Patent for the secret cloud algorithm (stays confidential forever); Trademark for the mechanical clip"
      ],
      "answerIndex": 1,
      "solution": "Choosing IP strategy hinges on **public disclosure** and **inventive-step threshold**:\n\n- **Trade Secret:** Ideal for a back-end algorithm invisible to customers—requires **no public filing**, lasts **indefinitely** as long as confidentiality holds, and avoids publishing the secret to competitors (unlike a patent, which forces full public disclosure!).\n- **Utility Model ('petty patent', R.A. 8293):** Ideal for incremental practical improvements that are **new and industrially applicable** without meeting the strict **inventive step** test of an Invention Patent—protected for **7 years** (non-renewable).\n\n- Choice D is false because patents require **public disclosure** and expire after 20 years, while trademarks protect branding, not clips.\n- Choice A is false because Utility Models are strictly 7 years non-renewable and copyright does not cover purely mechanical function.\n- Choice C confuses Industrial Design (ornamental look) and wrongly claims patents need no inventive step.",
      "calculatorTip": "IP decision pair: **Cannot be reverse-engineered on private servers** -> **Trade Secret**; **Exposed hardware needing fast incremental protection** -> **Utility Model (7 yr)**.",
      "trap": "Filing a patent PUBLISHES your technical secret to the world—if an internal server algorithm cannot be reverse-engineered, a **Trade Secret** often beats a patent!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-45",
      "number": 45,
      "subtopic": "Technopreneurship — Business Model Canvas",
      "category": "Concept/Twist",
      "twistType": "Value Proposition vs Channels vs Streams",
      "sourceTag": "Osterwalder Business Model Canvas",
      "prompt": "In Alexander Osterwalder's **9-block Business Model Canvas**, an energy-IoT startup defines (1) how its smart sub-meters cut factory peak-demand penalties by 18%, and (2) whether it reaches plant engineers through electrical distributors or direct online demos. Which two canvas blocks do (1) and (2) belong to?",
      "choices": [
        "(1) Revenue Streams and (2) Key Activities",
        "(1) Value Propositions and (2) Channels",
        "(1) Key Resources and (2) Cost Structure",
        "(1) Customer Segments and (2) Key Partnerships"
      ],
      "answerIndex": 1,
      "solution": "Osterwalder's **Business Model Canvas** splits a venture into **9 core blocks**:\n\n- **Value Propositions:** The exact bundle of products/services creating measurable value or solving a customer pain point (cutting peak-demand penalties by 18%!).\n- **Channels:** How the startup communicates with and delivers its value proposition to customers (distributors, direct sales, website/demos!).\n- (The other 7 blocks: Customer Segments, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, and Cost Structure.)\n\nChoice C, Choice D, and Choice A misassign these two blocks to infrastructure, target buyers, or pricing mechanics.",
      "calculatorTip": "Canvas quick-map: **What pain you solve** = Value Proposition; **How it reaches buyers** = Channels; **How you earn money** = Revenue Streams.",
      "trap": "Do not confuse **Channels** (how you deliver/sell to customers) with **Key Partnerships** (external suppliers/alliances) or **Customer Relationships** (ongoing support/retention).",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-46",
      "number": 46,
      "subtopic": "Technopreneurship — Lean Startup & MVP",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (MVP vs Finished Product / Pivot)",
      "sourceTag": "Eric Ries Lean Startup / CMO 88",
      "prompt": "Following the **Lean Startup** methodology (Build–Measure–Learn), an engineering team spends 3 weeks testing a stripped-down smart breaker prototype with 15 paying pilot clinics, discovers clinics care far more about automated brownout SMS alerts than kWh graphs, and shifts its core product focus accordingly. What are the stripped-down prototype and the strategic shift called?",
      "choices": [
        "Proof-of-Concept Paper and Liquidation (shutting down the venture because the first hypothesis failed)",
        "Full Commercial Launch (FCL) and Scope Creep (unplanned expansion that should always be rejected)",
        "Minimum Viable Product (MVP) and a Pivot (structured course correction tested by validated learning)",
        "Waterfall Release and Quality Control Audit (freezing original specifications regardless of user feedback)"
      ],
      "answerIndex": 2,
      "solution": "In **Lean Startup** (Eric Ries):\n\n- **Minimum Viable Product (MVP):** The smallest, fastest version of a new product that completes one **Build–Measure–Learn** cycle to generate **validated learning** from real users with minimum wasted engineering time.\n- **Pivot:** A structured strategic course correction designed to test a new fundamental hypothesis about the product, customer segment, or business model when data reveals a stronger need (as opposed to **Persevere**, keeping the current strategy).\n\n- Choice B confuses data-driven pivoting with undisciplined scope creep.\n- Choice A confuses pivoting with shutting down the startup.\n- Choice D describes rigid Waterfall engineering that ignores customer validation.",
      "calculatorTip": "Lean loop: **Build (MVP) -> Measure (user data) -> Learn -> Pivot or Persevere**.",
      "trap": "An **MVP** is NOT a sloppy broken product—it is the leanest functional version built specifically to test your riskiest customer hypothesis!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-47",
      "number": 47,
      "subtopic": "Technopreneurship — Design Thinking",
      "category": "Concept/Twist",
      "twistType": "Stage Sequence & Role Check",
      "sourceTag": "Stanford d.school Design Thinking",
      "prompt": "In the standard 5-stage **Design Thinking** process (**Empathize, Define, Ideate, Prototype, Test**), what is the exact purpose of the **Empathize** stage compared to the **Define** stage?",
      "choices": [
        "Empathize tests finished units for IEC compliance; Define files trademark applications with the Intellectual Property Office",
        "Empathize interviews users to uncover needs; Define synthesizes insights into a problem statement",
        "Empathize writes final engineering CAD drawings; Define raises venture capital funding before interviewing any customer",
        "Empathize brainstorms 100 technical solutions first; Define builds the final mass-production assembly line immediately"
      ],
      "answerIndex": 1,
      "solution": "The human-centered **Design Thinking** pipeline runs through five iterative stages:\n\n1. **Empathize:** Shadow, observe, and interview end-users to deeply understand their real-world workflow and pain points—without assuming solutions yet.\n2. **Define:** Synthesize user findings into a sharp, actionable **problem statement** (Point-of-View / 'How Might We...' question).\n3. **Ideate:** Brainstorm wide-ranging candidate solutions.\n4. **Prototype:** Build quick, low-cost tangible mockups.\n5. **Test:** Put prototypes in front of users and iterate.\n\nChoice C, Choice D, and Choice A jump straight to solutions, funding, or manufacturing before understanding the user problem.",
      "calculatorTip": "5-stage mnemonic: **E-D-I-P-T** (**E**mpathize, **D**efine, **I**deate, **P**rototype, **T**est).",
      "trap": "Engineers love jumping directly to **Ideate/Prototype**—Design Thinking forces **Empathize -> Define** first so you don't build a brilliant solution to the wrong problem!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-48",
      "number": 48,
      "subtopic": "Technopreneurship — Startup Financing & Equity",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Equity Dilution vs Debt)",
      "sourceTag": "Technopreneurship 101 Finance",
      "prompt": "Compare funding a growing solar-inverter startup through a **bank term loan (debt financing)** versus raising a **Series A Venture Capital (VC) round (equity financing)**. What is the fundamental trade-off between these two choices?",
      "choices": [
        "Both debt and VC eliminate founder equity completely and require personal collateral equal to ten times the loan",
        "Debt keeps equity but demands fixed payments; VC has no debt payments but dilutes ownership",
        "Debt dilutes founder voting shares permanently; VC requires monthly principal-plus-interest repayments starting in Month 1",
        "Venture Capital is restricted exclusively to pre-revenue student prototypes, while bank loans never charge interest"
      ],
      "answerIndex": 1,
      "solution": "Every technopreneur weighs **Debt vs. Equity** financing:\n\n- **Debt Financing (Bank Loan):** Preserves **100% founder equity** (no ownership dilution), **but** imposes mandatory fixed interest/principal repayments—risking default if startup cash flow dips.\n- **Equity Financing (Angel / VC):** Supplies growth capital (plus mentorship/networks) with **no fixed debt payments**, **but** **dilutes founder ownership** and typically adds investor board oversight and high-growth exit expectations.\n- (Note also: **Bootstrapping** funds growth purely from personal savings and customer revenue with zero dilution and zero debt; **Angel investors** invest personal wealth at early seed stage, while **VCs** invest pooled institutional funds at larger growth stages.)\n\nChoice C reverses debt and equity; Choice A and Choice D state false claims about collateral, interest, and VC stage.",
      "calculatorTip": "Funding ladder: **Bootstrapping** (0% dilution) -> **Angel** (early personal funds) -> **VC** (large institutional scale-up, equity dilution) vs. **Debt** (0% dilution, fixed repayment obligation).",
      "trap": "VC money is NOT 'free'—you trade a permanent slice of company ownership (equity dilution) and governance rights in exchange for risk capital!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-49",
      "number": 49,
      "subtopic": "Technopreneurship — PH Business Registration",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Unlimited vs Limited Liability)",
      "sourceTag": "R.A. 11232 (Revised Corporation Code)",
      "prompt": "A solo EE founder launching a hardware startup wants **limited personal liability** (protecting personal family savings if the venture faces business debts) while still owning 100% of the company alone. Under Philippine law (**R.A. 11232**), how does registering a **DTI Sole Proprietorship** compare with an **SEC One Person Corporation (OPC)**?",
      "choices": [
        "Sole Proprietorship (DTI) has unlimited liability; One Person Corp (SEC) gives limited liability",
        "Sole Proprietorship (SEC) grants limited personal liability; One Person Corporation (DTI) requires at least five incorporators",
        "Both Sole Proprietorship and OPC expose the founder's personal house and savings identically to all company creditors",
        "One Person Corporations are illegal in the Philippines because R.A. 11232 requires a minimum of 15 stockholders"
      ],
      "answerIndex": 0,
      "solution": "- **Sole Proprietorship (registered with DTI):** Fast and low-cost to set up, **but** the owner and business are legally one person—carrying **unlimited personal liability** for business debts.\n- **One Person Corporation — OPC (registered with SEC under R.A. 11232, Revised Corporation Code of 2019):** Allows a **single stockholder** to form a corporation with **separate juridical personality** and **limited liability** (limiting loss to capital invested, absent fraud/piercing the corporate veil).\n\n- Choice B swaps DTI and SEC and misstates OPC stockholder count.\n- Choice C ignores the separate legal personality of a corporation.\n- Choice D cites an outdated/false stockholder minimum (R.A. 11232 removed the old 5-incorporator floor and expressly created the OPC!).",
      "calculatorTip": "PH registration map: **Sole Prop = DTI** (unlimited liability); **Partnership / Corp / OPC = SEC** (Corp & OPC give **limited liability** under **R.A. 11232**).",
      "trap": "Remember **R.A. 7920 Sec. 35** alongside this: an engineering firm/OPC can run a business, but **EE licensure and plan sealing always belong to individual licensed engineers**, never the corporation itself!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-50",
      "number": 50,
      "subtopic": "Engineering Management — Organizational Structures",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Matrix Dual Reporting)",
      "sourceTag": "Medina Eng Mgmt / PMBOK",
      "prompt": "In an EPC power-plant company, a protection engineer belongs permanently to the Electrical Engineering Department (reporting to the Chief EE for technical standards and promotion) while simultaneously assigned to the 'Cebu Substation Project' (reporting to a Project Manager for schedule and deliverables). Which **organizational structure** is this, and what is its classic drawback?",
      "choices": [
        "Pure Functional organization; complete loss of specialized technical mentorship inside the engineering department",
        "Line-and-Staff organization; staff specialists hold absolute firing authority over every field substation crew",
        "Pure Projectized organization; engineers have no dedicated project manager and zero accountability to project deadlines",
        "Matrix organization; dual reporting ('two bosses') can cause priority conflicts"
      ],
      "answerIndex": 3,
      "solution": "Compare the three main engineering project structures:\n\n- **Functional:** Grouped by technical specialty (EE, ME, CE); one boss (department head); strong technical depth, slow cross-department coordination.\n- **Projectized:** Dedicated full-time teams under a Project Manager; fast execution, but risks duplicating specialists and career uncertainty after project closeout.\n- **Matrix:** Blends both—engineers keep a functional home department **while** working on cross-functional project teams. Its signature trade-off is **dual reporting ('two bosses')**, violating strict unity of command if priorities clash.\n\nChoice A and Choice C invert the strengths and weaknesses of Functional and Projectized structures; Choice B misstates Staff authority (staff advises, line commands).",
      "calculatorTip": "Keyword cue: **Reports to BOTH Functional Head AND Project Manager** = **Matrix Organization** (classic con = dual-boss conflict!).",
      "trap": "In a **Line-and-Staff** structure, Staff roles (like Safety or QA advisers) have **advisory** authority—they do NOT hold direct Line command over production crews.",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-51",
      "number": 51,
      "subtopic": "Engineering Management — Herzberg's Two-Factor Theory",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Hygiene Factors vs Motivators)",
      "sourceTag": "Medina Eng Mgmt / Herzberg",
      "prompt": "A utility raises base salaries and renovates its air-conditioned office to eliminate worker complaints, yet engineering teams still show low enthusiasm for innovation. According to **Herzberg's Two-Factor Theory**, why did these upgrades stop dissatisfaction without generating strong active motivation?",
      "choices": [
        "Herzberg classified salary as the sole motivator in engineering firms while classifying recognition as a Hygiene factor",
        "Pay and conditions are Hygiene factors (prevent dissatisfaction); Motivators drive engagement",
        "Hygiene factors and Motivators sit on one identical scale, so higher air-conditioning comfort automatically maximizes innovation",
        "Pay and office comfort are intrinsic Motivators; Herzberg proved only strict disciplinary rules eliminate workplace complaints"
      ],
      "answerIndex": 1,
      "solution": "**Herzberg's Two-Factor (Motivation–Hygiene) Theory** separates two distinct dimensions:\n\n- **Hygiene (Maintenance) Factors** (extrinsic: salary, company policy, supervision, job security, working conditions): If poor, they cause **dissatisfaction**; fixing them brings employees to **neutral (not dissatisfied)**, NOT high motivation.\n- **Motivators** (intrinsic: achievement, recognition, challenging work itself, responsibility, personal growth/advancement): These actively create **job satisfaction and high motivation**.\n\nChoice D, Choice C, and Choice A either flip the two categories or falsely merge them into a single linear spectrum.",
      "calculatorTip": "Herzberg split: **Hygiene** (Pay, Policy, Conditions) -> removes **complaints**; **Motivators** (Achievement, Growth, Recognition, Ownership) -> drives **high performance**.",
      "trap": "Under Herzberg, the opposite of 'Dissatisfaction' is **'No Dissatisfaction'**—NOT 'Satisfaction'!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-52",
      "number": 52,
      "subtopic": "Project Management — WBS, Gantt & PERT/CPM",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Schedule Visual vs Dependency Logic)",
      "sourceTag": "PMBOK / Engineering Management",
      "prompt": "A substation project manager needs (1) a deliverable-oriented hierarchical breakdown of 100% of project scope into manageable work packages, and (2) a clear mathematical map showing task predecessor dependencies and exact critical-path float. Which pair of tools serves (1) and (2) best?",
      "choices": [
        "(1) Work Breakdown Structure (WBS) and (2) PERT/CPM Network Diagram",
        "(1) PERT/CPM Network Diagram and (2) Organization Personnel Directory",
        "(1) Pareto 80/20 Chart and (2) Balance Sheet Financial Statement",
        "(1) Gantt Bar Chart and (2) Fishbone (Ishikawa) Cause-and-Effect Diagram"
      ],
      "answerIndex": 0,
      "solution": "Match each project management tool to its exact job:\n\n- **Work Breakdown Structure (WBS):** Hierarchical, deliverable-oriented decomposition capturing 100% of project scope down to assignable work packages.\n- **PERT/CPM Network Diagram:** Explicitly models predecessor–successor **dependencies**, early/late start & finish times, **slack (float)**, and the **critical path**.\n- (By contrast, a **Gantt Chart** displays calendar start/end bars cleanly for management reporting, but becomes cluttered for complex dependency/float math; a **Fishbone/Ishikawa** diagram diagnoses root causes of defects; a **Pareto chart** prioritizes the 'vital few' causes contributing ~80% of problems.)\n\nChoice D, Choice C, and Choice B mismatch quality-control, accounting, or HR tools against scope and network scheduling.",
      "calculatorTip": "PM tool triad: **WBS** = break down 100% scope; **Gantt** = calendar bar visual; **PERT/CPM** = predecessor network + slack + critical path.",
      "trap": "Do not mistake a **Gantt Chart** for a **WBS**—a WBS decomposes **deliverables/scope** (nouns), whereas Gantt charts plot **time durations** on a calendar!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-53",
      "number": 53,
      "subtopic": "Technopreneurship — Startup Unit Economics (LTV & CAC)",
      "category": "Computation",
      "twistType": "Gross Margin in LTV Trap",
      "sourceTag": "Technopreneurship 101 Metrics",
      "prompt": "An energy-monitoring SaaS startup spends **₱120,000** on digital marketing and **₱80,000** on sales commissions in one quarter to acquire **$50$ new commercial clients**. Each client pays **₱1,500/month** at an **$80\\%$ gross margin** and stays subscribed for an average of **$20\\text{ months}$**. What are its **CAC**, **LTV**, and **LTV:CAC ratio**?",
      "choices": [
        "$\\text{CAC} = \\text{₱}4{,}000$, $\\text{LTV} = \\text{₱}24{,}000$, $\\text{LTV:CAC} = 6.0$",
        "$\\text{CAC} = \\text{₱}4{,}000$, $\\text{LTV} = \\text{₱}30{,}000$, $\\text{LTV:CAC} = 7.5$",
        "$\\text{CAC} = \\text{₱}2{,}400$, $\\text{LTV} = \\text{₱}24{,}000$, $\\text{LTV:CAC} = 10.0$",
        "$\\text{CAC} = \\text{₱}4{,}000$, $\\text{LTV} = \\text{₱}6{,}000$, $\\text{LTV:CAC} = 1.5$"
      ],
      "answerIndex": 0,
      "solution": "1. **Customer Acquisition Cost (CAC)** includes BOTH marketing AND sales acquisition costs:\n\n$$\\text{CAC} = \\frac{\\text{₱}120{,}000 + \\text{₱}80{,}000}{50} = \\frac{\\text{₱}200{,}000}{50} = \\text{₱}4{,}000$$\n\n2. **Customer Lifetime Value (LTV)** uses **gross-margin contribution** (not top-line revenue):\n\n$$\\text{LTV} = (\\text{ARPU}) \\times (\\text{Gross Margin}) \\times (\\text{Avg Lifetime}) = (\\text{₱}1{,}500)(0.80)(20) = \\text{₱}24{,}000$$\n\n3. **LTV:CAC Ratio** (healthy SaaS benchmark $\\ge 3.0$):\n\n$$\\frac{\\text{LTV}}{\\text{CAC}} = \\frac{24{,}000}{4{,}000} = 6.0$$\n\n- Choice B omits the $80\\%$ gross margin factor ($1{,}500 \\times 20 = \\text{₱}30{,}000$).\n- Choice C leaves out the ₱80,000 sales commissions from CAC.\n- Choice D multiplies by $20\\%$ (COGS) instead of $80\\%$ (gross margin).",
      "calculatorTip": "CAC = `(120000 + 80000) / 50 = 4000`; LTV = `1500 * 0.80 * 20 = 24000`; ratio = `24000 / 4000 = 6.0` (payback = `4000 / 1200 = 3.33 mo`).",
      "trap": "Always multiply revenue by **Gross Margin** inside LTV and include **both sales and marketing** inside CAC—forgetting either inflates unit economics falsely!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-54",
      "number": 54,
      "subtopic": "Technopreneurship — Runway & Equity Valuation",
      "category": "Computation",
      "twistType": "Gross vs. Net Burn & Pre- vs. Post-Money",
      "sourceTag": "Technopreneurship 101 Finance",
      "prompt": "A hardware startup holds **₱3,600,000** in cash, spends **₱450,000/month** in operating expenses, and collects **₱150,000/month** in customer revenue. Separately, an angel group invests **₱4,000,000** at a **₱16,000,000 pre-money valuation**. What are the startup's **cash runway** and the angel investors' **post-money equity stake**?",
      "choices": [
        "$8\\text{ months}$ runway; $20.0\\%$ investor equity stake",
        "$12\\text{ months}$ runway; $25.0\\%$ investor equity stake",
        "$8\\text{ months}$ runway; $25.0\\%$ investor equity stake",
        "$12\\text{ months}$ runway; $20.0\\%$ investor equity stake"
      ],
      "answerIndex": 3,
      "solution": "1. **Net Burn Rate & Cash Runway:** Subtract monthly revenue from gross monthly spend:\n\n$$\\text{Net Burn} = \\text{₱}450{,}000 - \\text{₱}150{,}000 = \\text{₱}300{,}000/\\text{month}$$\n$$\\text{Runway} = \\frac{\\text{Cash}}{\\text{Net Burn}} = \\frac{3{,}600{,}000}{300{,}000} = 12\\text{ months}$$\n\n2. **Post-Money Valuation & Investor Equity:** Add new investment to pre-money valuation:\n\n$$V_{\\text{post}} = V_{\\text{pre}} + I = \\text{₱}16\\text{M} + \\text{₱}4\\text{M} = \\text{₱}20\\text{M}$$\n$$\\text{Investor Equity} = \\frac{I}{V_{\\text{post}}} = \\frac{4\\text{M}}{20\\text{M}} = 20.0\\%$$\n\n- Choice C and Choice A divide cash by **gross burn** ($3.6\\text{M}/0.45\\text{M} = 8\\text{ mo}$), ignoring revenue.\n- Choice C and Choice B divide investment by **pre-money** ($4\\text{M}/16\\text{M} = 25\\%$) instead of **post-money** ($20\\text{M}$)!",
      "calculatorTip": "Runway = `Cash / (Expenses - Revenue)` = `3.6 / 0.3 = 12 mo`; Equity = `Investment / (PreMoney + Investment)` = `4 / 20 = 20%`.",
      "trap": "Classic startup-finance double trap: always use **Net Burn** for runway and **Post-Money Valuation** ($V_{\\text{pre}} + I$) in the equity denominator!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-55",
      "number": 55,
      "subtopic": "Project Management — Earned Value (EVM)",
      "category": "Computation",
      "twistType": "EV vs. AC / PV Status & EAC Forecast",
      "sourceTag": "PMBOK Earned Value Management",
      "prompt": "Midway through a substation upgrade budgeted at **$\\text{BAC} = \\text{₱}1{,}200{,}000$**, the project status shows Planned Value **$\\text{PV} = \\text{₱}600{,}000$**, Earned Value **$\\text{EV} = \\text{₱}480{,}000$**, and Actual Cost **$\\text{AC} = \\text{₱}600{,}000$**. What are the **CPI**, **SPI**, project health status, and typical **Estimate at Completion ($\\text{EAC} = \\text{BAC}/\\text{CPI}$)**?",
      "choices": [
        "$\\text{CPI} = 1.00$, $\\text{SPI} = 0.80$ (on budget & behind schedule); $\\text{EAC} = \\text{₱}1{,}200{,}000$",
        "$\\text{CPI} = 1.25$, $\\text{SPI} = 1.25$ (under budget & ahead of schedule); $\\text{EAC} = \\text{₱}960{,}000$",
        "$\\text{CPI} = 0.80$, $\\text{SPI} = 1.00$ (over budget & on schedule); $\\text{EAC} = \\text{₱}1{,}320{,}000$",
        "$\\text{CPI} = 0.80$, $\\text{SPI} = 0.80$ (over budget & behind schedule); $\\text{EAC} = \\text{₱}1{,}500{,}000$"
      ],
      "answerIndex": 3,
      "solution": "In **Earned Value Management (EVM)**, **EV** always goes FIRST (numerator for ratios, minuend for variances):\n\n$$\\text{CPI} = \\frac{\\text{EV}}{\\text{AC}} = \\frac{480{,}000}{600{,}000} = 0.80 < 1.0 \\implies \\text{Over budget}$$\n$$\\text{SPI} = \\frac{\\text{EV}}{\\text{PV}} = \\frac{480{,}000}{600{,}000} = 0.80 < 1.0 \\implies \\text{Behind schedule}$$\n$$\\text{EAC} = \\frac{\\text{BAC}}{\\text{CPI}} = \\frac{1{,}200{,}000}{0.80} = \\text{₱}1{,}500{,}000$$\n\n- Choice B flips the ratios upside down ($\\text{AC}/\\text{EV} = 1.25$).\n- Choice A falls for comparing $\\text{AC} = \\text{PV} = \\text{₱}600\\text{k}$ directly and mistakenly calling the project 'on budget'—you spent ₱600k but only delivered ₱480k of work!\n- Choice C uses $\\text{EAC} = \\text{BAC} + (\\text{AC} - \\text{EV}) = \\text{₱}1.32\\text{M}$ (atypical variance) while misstating SPI.",
      "calculatorTip": "EVM golden rule: **EV ALWAYS ON TOP** (`CPI = EV/AC`, `SPI = EV/PV`); **< 1.0 is BAD** (over budget / behind schedule), **> 1.0 is GOOD**!",
      "trap": "Spending ₱600k when you planned to spend ₱600k does NOT mean you are on budget if Earned Value is only ₱480k—always compare against **EV**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-56",
      "number": 56,
      "subtopic": "Project Management — PERT Completion Probability",
      "category": "Computation",
      "twistType": "Variance Sum -> Normal Z-Score",
      "sourceTag": "PERT Project Scheduling",
      "prompt": "A power-line commissioning critical path has expected total duration **$T_E = 28\\text{ days}$** composed of three independent critical activities with standard deviations **$\\sigma_1 = 1\\text{ d}$**, **$\\sigma_2 = 2\\text{ d}$**, and **$\\sigma_3 = 2\\text{ d}$**. What is the standard normal **$Z$-score** and approximate probability of completing the project within **$T_s = 31\\text{ days}$**?",
      "choices": [
        "$Z = +1.00$; approximately $84.1\\%$ probability of on-time completion",
        "$Z = +0.33$; approximately $63.1\\%$ probability of on-time completion",
        "$Z = +0.60$; approximately $72.6\\%$ probability of on-time completion",
        "$Z = -1.00$; approximately $15.9\\%$ probability of on-time completion"
      ],
      "answerIndex": 0,
      "solution": "1. Sum the **variances** along the critical path first, then take the square root:\n\n$$\\sigma_{\\text{path}} = \\sqrt{\\sigma_1^2 + \\sigma_2^2 + \\sigma_3^2} = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{9} = 3.0\\text{ days}$$\n\n2. Compute the PERT $Z$-score for deadline $T_s = 31\\text{ days}$:\n\n$$Z = \\frac{T_s - T_E}{\\sigma_{\\text{path}}} = \\frac{31 - 28}{3.0} = +1.00$$\n\n3. By the Empirical Rule ($68.27\\%$ lies within $\\pm 1\\sigma$, leaving $15.87\\%$ in each tail), $P(Z \\le +1.00) = 50\\% + 34.13\\% \\approx \\mathbf{84.1\\%}$.\n\n- Choice C adds standard deviations directly ($1+2+2=5 \\implies Z = 3/5 = 0.60$).\n- Choice B divides by variance $9$ instead of $\\sigma = 3$ ($3/9 = 0.33$).\n- Choice D reverses $T_E - T_s$ and takes the lower tail ($15.9\\%$).",
      "calculatorTip": "Memorize the 3 no-table Z anchors: $Z=0 \\to 50.0\\%$, **$Z=+1 \\to 84.1\\%$**, **$Z=+2 \\to 97.7\\%$** (and $Z=-1 \\to 15.9\\%$).",
      "trap": "Never add $\\sigma_1 + \\sigma_2 + \\sigma_3$ directly—always sum $\\sigma^2$ first, then take $\\sqrt{\\sum \\sigma^2}$!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Technopreneurship 101 & Project Management"
      ]
    },
    {
      "id": "oesas-57",
      "number": 57,
      "subtopic": "Philippine Environmental Laws (R.A. 6969 / 8749 / 9003 / 9275)",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (PCB Transformer Oil Disposal)",
      "sourceTag": "R.A. 6969, 8749, 9003 & 9275",
      "prompt": "A substation decommissions an old 1978 distribution transformer containing **polychlorinated biphenyl (PCB)** insulating oil along with spent **fluorescent lamps containing mercury**. Which Philippine environmental law specifically regulates storage, manifest tracking, and accredited Treatment, Storage, and Disposal (TSD) handling of these hazardous wastes?",
      "choices": [
        "R.A. 8749 (Philippine Clean Air Act of 1999 for stationary smokestack emissions)",
        "R.A. 9275 (Philippine Clean Water Act of 2004 for domestic wastewater effluent permits)",
        "R.A. 9003 (Ecological Solid Waste Management Act of 2000 for municipal household trash)",
        "R.A. 6969 (Toxic Substances and Hazardous and Nuclear Wastes Control Act of 1990)"
      ],
      "answerIndex": 3,
      "solution": "Distinguish the four landmark Philippine environmental Republic Acts:\n\n- **R.A. 6969 (1990):** Toxic Substances and Hazardous and Nuclear Wastes Control Act — strictly governs **PCB-contaminated transformer oil, mercury lamps, lead-acid batteries, and industrial e-waste** via DENR-EMB Hazardous Waste Generator ID, manifest system, and accredited **TSD facilities**.\n- **R.A. 9003 (2000):** Ecological Solid Waste Management Act — municipal solid waste segregation, Material Recovery Facilities (MRFs), and sanitary landfills (ruling out Choice C).\n- **R.A. 8749 (1999):** Clean Air Act — ambient air quality, fuel standards, and ban on waste incineration (ruling out Choice A).\n- **R.A. 9275 (2004):** Clean Water Act — water body quality and wastewater discharge permits (ruling out Choice B).",
      "calculatorTip": "4-law anchor: **6969** = Toxics/Hazardous (PCBs, Hg, batteries); **8749** = Air; **9003** = Solid Waste; **9275** = Water.",
      "trap": "Never toss mercury lamps, spent lead-acid batteries, or PCB transformer oil into municipal **R.A. 9003** trash—they fall strictly under **R.A. 6969**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-58",
      "number": 58,
      "subtopic": "Environmental Law — P.D. 1586 (ECC vs. CNC)",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (ECP/ECA vs Non-Covered Project)",
      "sourceTag": "P.D. 1586 (Philippine EIS System)",
      "prompt": "Under **P.D. 1586** (Philippine Environmental Impact Statement System), compare a proposed **$100\\text{ MW}$ coal/geothermal power plant** (an Environmentally Critical Project) against a small indoor **software office renovation** posing negligible environmental impact. Which pair of DENR-EMB certificates applies?",
      "choices": [
        "Certificate of Non-Coverage (CNC) for the 100 MW power plant; Environmental Compliance Certificate (ECC) for the small office",
        "Environmental Compliance Certificate (ECC) for the 100 MW power plant; Certificate of Non-Coverage (CNC) for the small office",
        "Both projects automatically require a full Environmental Impact Statement (EIS) and ECC before buying office desks",
        "Permit to Operate (PTO) under R.A. 9003 for both projects, with P.D. 1586 applying only to coastal ports"
      ],
      "answerIndex": 1,
      "solution": "Under **P.D. 1586** (Philippine EIS System) administered by DENR-EMB:\n\n- **ECC (Environmental Compliance Certificate):** Mandatory before constructing/operating any **Environmentally Critical Project (ECP)** (such as major power plants, heavy industries, or major dams) or projects located inside an **Environmentally Critical Area (ECA)**.\n- **CNC (Certificate of Non-Coverage):** Issued to small, low-impact projects (like a standard office renovation outside ECAs) confirming the project is **not covered** by the EIS requirement.\n\nChoice A reverses ECC and CNC; Choice D cites the wrong statute; Choice C falsely mandates full EIS/ECC for non-covered small offices.",
      "calculatorTip": "P.D. 1586 pair: **Heavy/ECP/ECA project** -> **ECC** (after EIA/EIS); **Negligible-impact non-covered project** -> **CNC**.",
      "trap": "An **ECC** is NOT a permit to pollute—it certifies that the proponent committed to binding environmental mitigation and monitoring plans!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-59",
      "number": 59,
      "subtopic": "Water Quality — BOD vs. COD",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Biodegradable vs Total Organics)",
      "sourceTag": "Environmental Engineering — Water Quality",
      "prompt": "A wastewater sample from a chemical dye factory measures **$\\text{BOD}_5 = 180\\text{ mg/L}$** and **$\\text{COD} = 620\\text{ mg/L}$**. Why is **COD** reliably greater than or equal to **$\\text{BOD}_5$** for the same sample, and what does a low $\\text{BOD}_5/\\text{COD}$ ratio ($<0.3$) tell the treatment engineer?",
      "choices": [
        "BOD measures inorganic metals while COD measures only bacteria; a low BOD/COD ratio means the water is ready to drink",
        "BOD takes 2 hours while COD takes 5 days; a low BOD/COD ratio proves biological activated sludge alone will remove 99%",
        "COD is always smaller than BOD in industrial water because dichromate cannot oxidize synthetic chemical dyes",
        "COD chemically oxidizes both biodegradable and refractory organics; low BOD/COD signals poor biodegradability"
      ],
      "answerIndex": 3,
      "solution": "Compare the two flagship organic pollution metrics:\n\n- **$\\text{BOD}_5$ (5-day Biochemical Oxygen Demand at $20^\\circ\\text{C}$):** Measures dissolved oxygen consumed by aerobic **microorganisms** breaking down **biodegradable** organic matter over **5 days**.\n- **COD (Chemical Oxygen Demand):** Uses a strong chemical oxidant (potassium dichromate in hot acid, ~2–3 hours) to oxidize **virtually ALL organics**—both biodegradable AND non-biodegradable/recalcitrant compounds! Therefore **$\\text{COD} \\ge \\text{BOD}_5$**.\n- Here $\\text{BOD}_5/\\text{COD} = 180/620 = 0.29 < 0.30$, warning the engineer that most organics are **hard to biodegrade**, so physical-chemical treatment (e.g., advanced oxidation/activated carbon) is needed alongside biology.\n\nChoice A, Choice B, and Choice C invert the definitions, test durations, and inequality.",
      "calculatorTip": "Water pair: **$\\text{COD} \\ge \\text{BOD}_5$ ALWAYS**! **BOD** = 5 days, microbes (biodegradable only); **COD** = ~2 h, chemical (biodegradable + non-biodegradable).",
      "trap": "If a lab report ever claims $\\text{BOD}_5 > \\text{COD}$ on the same effluent sample, flag a measurement/sampling error immediately!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-60",
      "number": 60,
      "subtopic": "Wastewater Treatment Stages",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Physical vs Biological vs Advanced)",
      "sourceTag": "Environmental Engineering — Wastewater",
      "prompt": "A municipal wastewater plant passes raw sewage through bar screens and a primary settling basin, then sends the liquid into an **aerated activated-sludge tank** followed by a secondary clarifier, and finally through nutrient-removal filters before discharge into a lake. What pollutant class is targeted by **Primary** versus **Secondary** versus **Tertiary** treatment?",
      "choices": [
        "Primary kills viruses with UV radiation; Secondary filters microplastics via reverse osmosis; Tertiary aerates raw grit",
        "Primary and Secondary both use only chlorine disinfection; Tertiary performs the initial bar-screen trash removal",
        "Primary removes dissolved nitrogen biologically; Secondary screens out large trash and gravel; Tertiary settles heavy sand",
        "Primary settles solids physically; Secondary removes BOD biologically; Tertiary removes nutrients"
      ],
      "answerIndex": 3,
      "solution": "Every standard wastewater plant follows a three-tier progression:\n\n1. **Primary Treatment (Physical):** Bar screens, grit chambers, and primary sedimentation remove large debris, grease, and **settleable suspended solids**.\n2. **Secondary Treatment (Biological):** Aerobic microbes (activated sludge, trickling filters, oxidation ponds) consume **dissolved and colloidal biodegradable organics (BOD)**.\n3. **Tertiary / Advanced Treatment:** Removes remaining **nutrients (nitrogen & phosphorus — preventing lake eutrophication!)**, fine suspended solids, trace toxics, and pathogens (chlorination/UV/membranes).\n\nChoice C, Choice A, and Choice B scramble the physical, biological, and advanced stages.",
      "calculatorTip": "3-stage flow: **Primary** = Physical (solids/grit) -> **Secondary** = Biological (microbes eat BOD) -> **Tertiary** = Advanced (N/P nutrients & polishing).",
      "trap": "Activated sludge is ALWAYS **Secondary (biological)** treatment, NOT Primary!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-61",
      "number": 61,
      "subtopic": "Water Pollution — Eutrophication & DO Sag",
      "category": "Concept/Twist",
      "twistType": "Cause-to-Mechanism Check",
      "sourceTag": "Environmental Science — Aquatic Systems",
      "prompt": "Excess agricultural **nitrogen and phosphorus** runoff enters a warm freshwater lake, triggering a dense surface **algal bloom** followed weeks later by a massive fish kill. What exact biochemical mechanism kills the fish during **cultural eutrophication**?",
      "choices": [
        "Nitrogen gas bubbles freeze the lake bottom so fish lose buoyancy and sink",
        "Phosphorus fertilizer turns lake water into pure sulfuric acid with pH below 1.0 overnight",
        "Aerobic bacteria decompose the dying algae and strip dissolved oxygen (DO) from the water, causing hypoxia",
        "Living surface algae directly consume 100% of dissolved oxygen during daytime photosynthesis until the lake boils"
      ],
      "answerIndex": 2,
      "solution": "**Cultural eutrophication** unfolds in a classic chain:\n\n1. Nutrient overload (**N and P** from fertilizers or untreated sewage) triggers explosive **algal blooms**.\n2. Algae block sunlight to submerged plants, then die in huge masses and sink.\n3. **Aerobic decomposer bacteria** break down the dead organic biomass, consuming huge amounts of **dissolved oxygen (DO)**.\n4. DO plunges (**hypoxia / anoxia** — the bottom of the oxygen sag curve), suffocating fish and aquatic life.\n\n- Choice D is backwards (living algae **produce** $\\text{O}_2$ via photosynthesis in sunlight; it is microbial **decomposition** of dead algae that depletes DO!).\n- Choice B and Choice A invent physically impossible mechanisms.",
      "calculatorTip": "Eutrophication chain: **N & P runoff -> Algal bloom -> Algae die -> Bacteria decompose -> DO crashes (hypoxia) -> Fish kill**.",
      "trap": "Fish don't die from living algae 'sucking up oxygen in the sun'—they suffocate when **bacteria decompose the dead algal bloom** and strip DO!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-62",
      "number": 62,
      "subtopic": "Atmospheric Science — Ozone Depletion vs. Climate Change",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Montreal vs Kyoto/Paris & SF6)",
      "sourceTag": "Environmental Science — Atmosphere",
      "prompt": "Students frequently confuse **stratospheric ozone depletion** with the **enhanced greenhouse effect (global warming)**. Which statement accurately separates the physical mechanisms, treaties, and the role of high-voltage switchgear gas **$\\text{SF}_6$**?",
      "choices": [
        "Stratospheric ozone depletion directly causes global warming because extra UV-B radiation accounts for 90% of trapped heat",
        "CFCs deplete stratospheric ozone (Montreal); CO2, CH4, and SF6 trap outgoing IR heat (Kyoto/Paris)",
        "SF6 protects the ozone layer while cooling Earth's atmosphere by reflecting incoming visible sunlight back to space",
        "CO2 destroys the stratospheric ozone hole (Montreal Protocol); CFCs are strictly harmless gases with zero warming potential"
      ],
      "answerIndex": 1,
      "solution": "Keep these two global atmospheric issues strictly separate:\n\n- **Stratospheric Ozone Depletion:** Halogenated gases (**CFCs, halons**) release chlorine/bromine radicals that catalytically break apart protective stratospheric $\\text{O}_3$, admitting harmful **UV-B radiation** -> successfully addressed by the **Montreal Protocol (1987)**.\n- **Enhanced Greenhouse Effect (Global Warming):** Greenhouse gases (**$\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}, \\text{HFCs}, \\text{SF}_6$**) transmit incoming shortwave solar light but absorb and re-radiate **outgoing longwave infrared (IR)** radiation -> addressed by the **Kyoto Protocol / Paris Agreement**. Critically for EEs, **sulfur hexafluoride ($\\text{SF}_6$)** used in HV circuit breakers and GIS is one of the most potent GHGs regulated (GWP $\\approx 23{,}500\\text{–}25{,}200$ over 100 years!).\n\nChoice D, Choice C, and Choice A conflate the two mechanisms, treaties, and radiation bands.",
      "calculatorTip": "Atmosphere pair: **Ozone hole** = CFCs + UV-B + **Montreal**; **Global warming** = $\\text{CO}_2/\\text{CH}_4/\\text{SF}_6$ + outgoing **IR** + **Kyoto/Paris**.",
      "trap": "Never say 'the ozone hole causes global warming'—and remember **$\\text{SF}_6$** in HV switchgear is a super-potent **greenhouse gas**!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-63",
      "number": 63,
      "subtopic": "Air Pollution Control — ESP vs. FGD vs. SCR",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Particulates vs SO2 vs NOx)",
      "sourceTag": "Environmental Engineering — Air Control",
      "prompt": "A coal-fired thermal power plant must capture (1) ultra-fine solid **fly ash particulates** ($\\text{PM}_{2.5}$) and (2) acidic **sulfur dioxide ($\\text{SO}_2$)** gas from its flue stack before exhaust release. Which pair of air-pollution control technologies targets (1) and (2)?",
      "choices": [
        "(1) Wet Limestone Scrubber (FGD) for dry fly ash; (2) Cyclone Separator for capturing molecular SO2 gas",
        "(1) Selective Catalytic Reduction (SCR) for fly ash; (2) Electrostatic Precipitator (ESP) for absorbing SO2 gas",
        "(1) Electrostatic Precipitator (ESP) or Baghouse Filter for fly ash; (2) Wet Limestone Scrubber (FGD) for SO2 gas",
        "(1) Septic Settling Tank for fly ash; (2) Trickling Biofilter for hot 150 °C coal flue-gas SO2"
      ],
      "answerIndex": 2,
      "solution": "Match power-plant flue-gas control devices to physical vs. chemical pollutants:\n\n- **Fine Particulates (Fly Ash, $\\text{PM}_{2.5}$):** Captured at $>99\\%$ efficiency by an **Electrostatic Precipitator (ESP)** (charges dust particles electrically and collects them on grounded plates!) or a **Fabric Baghouse Filter**.\n- **Sulfur Dioxide ($\\text{SO}_2$, acid-rain precursor):** Removed chemically via **Flue Gas Desulfurization (FGD)**—typically a **Wet Limestone/Lime Scrubber** reacting $\\text{SO}_2$ with $\\text{CaCO}_3$ to form gypsum.\n- (For **$\\text{NO}_x$**, plants use **Selective Catalytic Reduction — SCR** injecting ammonia over a catalyst to turn $\\text{NO}_x$ into $\\text{N}_2 + \\text{H}_2\\text{O}$.)\n\nChoice A, Choice B, and Choice D pair particulate collectors with gas pollutants or cite wastewater units.",
      "calculatorTip": "Power-plant stack trio: **ESP / Baghouse** = Fly ash ($\\text{PM}$); **FGD Wet Scrubber** = $\\text{SO}_2$; **SCR** = $\\text{NO}_x$.",
      "trap": "An **Electrostatic Precipitator (ESP)** removes solid **particulate dust**, NOT gaseous $\\text{SO}_2$ or $\\text{CO}_2$!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-64",
      "number": 64,
      "subtopic": "Environmental Science — Secondary Pollutants & Biomagnification",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Primary vs Secondary; Accum vs Mag)",
      "sourceTag": "Environmental Science Core",
      "prompt": "Which statement correctly distinguishes a **secondary air pollutant** from a primary pollutant, AND **biomagnification** from bioaccumulation?",
      "choices": [
        "Sulfur dioxide (SO2) emitted directly from smokestacks is secondary; bioaccumulation decreases toxins as predators eat prey",
        "Carbon monoxide (CO) from exhaust pipes is a secondary pollutant; biomagnification occurs only within one single organism over its life",
        "Tropospheric ozone (O3) is emitted directly from tailpipes (primary); bioaccumulation and biomagnification are identical terms",
        "Ground-level O3 forms from NOx + VOCs in sunlight (secondary); biomagnification increases toxins up food chains"
      ],
      "answerIndex": 3,
      "solution": "Two crisp environmental decision pairs:\n\n- **Primary vs. Secondary Air Pollutants:** Primary pollutants ($\\text{CO}, \\text{SO}_2, \\text{NO}, \\text{PM}$) are emitted **directly** from sources. **Secondary pollutants**—such as **ground-level (tropospheric) ozone ($\\text{O}_3$)**, photochemical smog, and acid rain ($\\text{H}_2\\text{SO}_4$)—are **not** emitted directly; they **form chemically in the atmosphere** (e.g., $\\text{NO}_x + \\text{VOCs} + \\text{sunlight} \\to \\text{O}_3$).\n- **Bioaccumulation vs. Biomagnification:** **Bioaccumulation** is toxin buildup inside **one individual organism** over time; **Biomagnification** is the progressive **increase in toxin concentration** (like methylmercury or PCBs) **moving UP successive trophic levels** from plankton to small fish to apex predators.\n\nChoice B, Choice A, and Choice C invert both pairs.",
      "calculatorTip": "Word clues: **Bioaccumulation** = **one** organism over time; **Biomagnification** = **magnifies** up the food pyramid! **Tropospheric $\\text{O}_3$** = Secondary pollutant!",
      "trap": "Ozone has a split personality: **Stratospheric $\\text{O}_3$** = GOOD (blocks UV); **Tropospheric (ground-level) $\\text{O}_3$** = BAD secondary smog pollutant!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-65",
      "number": 65,
      "subtopic": "Environmental Engineering — BOD5 Calculation",
      "category": "Computation",
      "twistType": "Dilution Fraction P Inversion Trap",
      "sourceTag": "Environmental Engineering — Water Lab",
      "prompt": "In an unseeded 5-day **$\\text{BOD}_5$** test using a standard **$300\\text{ mL}$** BOD bottle, **$6.0\\text{ mL}$** of industrial wastewater is diluted to $300\\text{ mL}$ with aerated dilution water. The initial dissolved oxygen is **$\\text{DO}_i = 8.4\\text{ mg/L}$**, and after 5 days at $20^\\circ\\text{C}$ the final dissolved oxygen drops to **$\\text{DO}_f = 3.6\\text{ mg/L}$**. What is the wastewater's **$\\text{BOD}_5$**?",
      "choices": [
        "$240\\text{ mg/L}$",
        "$180\\text{ mg/L}$",
        "$4.80\\text{ mg/L}$",
        "$420\\text{ mg/L}$"
      ],
      "answerIndex": 0,
      "solution": "Compute the dilution fraction $P = V_{\\text{sample}} / V_{\\text{bottle}}$ first:\n\n$$P = \\frac{6.0\\text{ mL}}{300\\text{ mL}} = 0.020$$\n\nApply the unseeded $\\text{BOD}_5$ formula:\n\n$$\\text{BOD}_5 = \\frac{\\text{DO}_i - \\text{DO}_f}{P} = \\frac{8.4 - 3.6}{0.020} = \\frac{4.8}{0.020} = 240\\text{ mg/L}$$\n\n- Choice C forgets to divide by the dilution fraction $P = 0.02$ ($8.4 - 3.6 = 4.8\\text{ mg/L}$).\n- Choice B divides $\\text{DO}_f = 3.6$ by $0.02$ instead of the DO drop $\\Delta\\text{DO} = 4.8$.\n- Choice D divides $\\text{DO}_i = 8.4$ by $0.02$ instead of $\\Delta\\text{DO}$.",
      "calculatorTip": "Key in `(8.4 - 3.6) / (6 / 300) = 240 mg/L`. Sanity check: valid BOD tests need DO drop $\\ge 2.0\\text{ mg/L}$ and final $\\text{DO}_f \\ge 1.0\\text{ mg/L}$ (both hold here!).",
      "trap": "Never multiply by $P$ instead of dividing—diluting $50\\times$ means the undiluted wastewater BOD is $50\\times$ HIGHER than the bottle's DO drop!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-66",
      "number": 66,
      "subtopic": "Environmental Engineering — GHG & SF6 CO2e",
      "category": "Computation",
      "twistType": "kg-to-Metric-Tonnes Unit Conversion",
      "sourceTag": "IPCC GWP / Substation Env Mgmt",
      "prompt": "A faulty seal on a high-voltage gas-insulated switchgear (GIS) bay leaks **$2.5\\text{ kg}$ of sulfur hexafluoride ($\\text{SF}_6$)** into the atmosphere over one year. Using a 100-year Global Warming Potential of **$\\text{GWP}_{100}(\\text{SF}_6) = 23{,}500$**, what is the equivalent greenhouse emission in **metric tons of $\\text{CO}_2\\text{e}$**?",
      "choices": [
        "$58.75\\text{ metric tons CO}_2\\text{e}$",
        "$5.88\\text{ metric tons CO}_2\\text{e}$",
        "$9.40\\text{ metric tons CO}_2\\text{e}$",
        "$58{,}750\\text{ metric tons CO}_2\\text{e}$"
      ],
      "answerIndex": 0,
      "solution": "Multiply leaked gas mass by its Global Warming Potential (GWP) and convert kilograms to **metric tons** ($1\\text{ metric ton} = 1{,}000\\text{ kg}$):\n\n$$m_{\\text{CO}_2\\text{e}} = m_{\\text{SF}_6} \\times \\text{GWP}_{100} = 2.5\\text{ kg} \\times 23{,}500 = 58{,}750\\text{ kg CO}_2\\text{e}$$\n$$\\text{Metric tons CO}_2\\text{e} = \\frac{58{,}750\\text{ kg}}{1{,}000\\text{ kg/tonne}} = 58.75\\text{ metric tons CO}_2\\text{e}$$\n\nJust $2.5\\text{ kg}$ of leaked $\\text{SF}_6$ equals burning over 25,000 liters of gasoline—explaining why substations monitor GIS gas pressure and recover $\\text{SF}_6$ strictly!\n\n- Choice B shifts the decimal place by $10\\times$.\n- Choice D forgets to divide kilograms by $1{,}000$ to get metric tons.\n- Choice C divides $23{,}500 / 2.5 = 9{,}400\\text{ kg}$ instead of multiplying, then converts to $9.40$ metric tons.",
      "calculatorTip": "Key in `2.5 * 23500 / 1000 = 58.75 tonnes CO2e`. Always check whether the answer asks for **kg** or **metric tons (tonnes)**!",
      "trap": "Leaving the answer in kilograms (`58,750`) when the question asks for **metric tons** is a $1{,}000\\times$ unit error!",
      "path": [
        "ESAS",
        "EE Laws, Safety, Management & Material Science",
        "Environmental Science & Engineering"
      ]
    },
    {
      "id": "oesas-67",
      "number": 67,
      "subtopic": "Microprocessor — Von Neumann vs. Harvard",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Shared vs Separate Buses)",
      "sourceTag": "Computer Architecture / Microprocessors",
      "prompt": "Why do real-time digital signal processors (DSPs) and many embedded microcontrollers adopt **Harvard architecture** rather than classic **Von Neumann architecture**?",
      "choices": [
        "Harvard runs without a clock signal, whereas Von Neumann requires separate physical memory chips for code and data",
        "Harvard separates instruction and data buses so fetch and data access occur simultaneously",
        "Harvard eliminates the Arithmetic Logic Unit (ALU) so programs execute purely inside external magnetic hard drives",
        "Von Neumann forbids storing programs in RAM, whereas Harvard stores both instructions and data on one shared bus"
      ],
      "answerIndex": 1,
      "solution": "Compare the two foundational CPU memory architectures:\n\n- **Von Neumann Architecture:** Instructions and data share **ONE memory space and ONE common bus**. Simpler hardware, **but** the CPU cannot fetch the next instruction and read/write data simultaneously (**Von Neumann bottleneck**).\n- **Harvard Architecture:** Uses **physically separate instruction memory and data memory with independent buses**, allowing simultaneous instruction fetch and data access—boosting deterministic throughput in DSPs and microcontrollers (like AVR/PIC).\n\n- Choice C invents a nonsensical ALU-free design.\n- Choice D and Choice A swap the defining bus characteristics of Von Neumann and Harvard.",
      "calculatorTip": "Architecture pair: **Von Neumann** = 1 shared bus (stored-program bottleneck); **Harvard** = 2 separate buses (Instruction + Data simultaneously!).",
      "trap": "Modern desktop CPUs actually use a **Modified Harvard** layout at L1 cache (separate L1-Instruction and L1-Data caches) feeding a unified Von Neumann main RAM!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-68",
      "number": 68,
      "subtopic": "Microprocessor — Polling vs. Interrupts vs. DMA",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (High-Speed Bulk Transfer)",
      "sourceTag": "Microprocessor I/O Interfacing",
      "prompt": "A substation fault-recorder microcontroller must stream $10\\text{ MB/s}$ of continuous ADC waveform samples straight into main RAM while its CPU simultaneously runs protection calculations. Compare **Polling**, **Interrupt-Driven I/O**, and **Direct Memory Access (DMA)**: which I/O method prevents CPU overload?",
      "choices": [
        "Polling continuously loops inside the CPU checking the ADC status bit, freeing 100% of CPU cycles for protection math",
        "Polling bypasses RAM entirely and writes waveform blocks straight into the CPU's Instruction Register",
        "DMA transfers data blocks directly between the ADC peripheral and RAM bypassing the CPU after initial setup",
        "Interrupt-Driven I/O transfers every individual byte without ever pausing the CPU's main protection routine"
      ],
      "answerIndex": 2,
      "solution": "Match each microprocessor I/O method to workload scale:\n\n- **Polling (Programmed I/O):** CPU sits in a busy loop repeatedly checking a device ready flag—simple, **but** wastes huge CPU cycles waiting (ruling out Choice A and Choice B).\n- **Interrupt-Driven I/O:** CPU runs normal tasks until the device asserts an IRQ, pausing the CPU to execute an **Interrupt Service Routine (ISR)**—great for occasional events, but $10\\text{ MB/s}$ byte-by-byte interrupts would still bog down the CPU (ruling out Choice D).\n- **DMA (Direct Memory Access):** A dedicated DMA controller takes bus control and moves entire multi-byte blocks **directly between I/O peripheral and RAM** without CPU involvement per byte, interrupting the CPU only once the whole block finishes!",
      "calculatorTip": "I/O ladder: **Polling** = CPU keeps asking 'ready yet?'; **Interrupt** = device rings doorbell (ISR); **DMA** = direct peripheral $\\leftrightarrow$ RAM highway bypassing CPU!",
      "trap": "Remember the CPU still **initializes** the DMA controller (start address, byte count, direction) and receives one completion interrupt at the end—DMA just eliminates per-byte CPU copying!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-69",
      "number": 69,
      "subtopic": "Microprocessor — CPU Registers (PC, IR, SP, Flags)",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (PC vs IR vs SP)",
      "sourceTag": "Microprocessor Organization",
      "prompt": "During the Fetch–Decode–Execute cycle of a microprocessor, which exact trio of CPU registers holds (1) the memory address of the **next instruction** to fetch, (2) the **current instruction opcode** being decoded, and (3) the top address of the **call/interrupt stack**?",
      "choices": [
        "(1) Accumulator (ACC), (2) Memory Address Register (MAR), and (3) Program Counter (PC)",
        "(1) Instruction Register (IR), (2) Program Counter (PC), and (3) Accumulator (ACC)",
        "(1) Program Counter (PC), (2) Instruction Register (IR), and (3) Stack Pointer (SP)",
        "(1) Stack Pointer (SP), (2) Flag/Status Register, and (3) Memory Data Register (MDR)"
      ],
      "answerIndex": 2,
      "solution": "Lock in the exact role of every core CPU register:\n\n- **Program Counter (PC) / Instruction Pointer (IP):** Holds the memory **address of the next instruction** to be fetched (automatically increments during fetch unless modified by a jump/branch/call).\n- **Instruction Register (IR):** Holds the **current binary instruction (opcode)** fetched from memory while the Control Unit decodes it.\n- **Stack Pointer (SP):** Points to the **top of the Stack** in RAM where subroutine return addresses and saved registers are pushed/popped during calls and interrupts.\n- (Also know: **Accumulator** = ALU math operand/result; **Status/Flag Register** = Zero, Carry, Sign, Overflow condition bits.)\n\nChoice B, Choice D, and Choice A swap these core register functions.",
      "calculatorTip": "Register map: **PC** = **where** next instruction lives; **IR** = **what** current instruction is; **SP** = **top** of return stack; **Flags** = Zero/Carry/Overflow.",
      "trap": "Do not swap **PC** and **IR**: the **PC** holds an **address**, whereas the **IR** holds the **instruction bytes themselves**!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-70",
      "number": 70,
      "subtopic": "Microprocessor — RISC vs. CISC & Pipelining",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Throughput vs Single-Instruction Latency)",
      "sourceTag": "Computer Architecture — Pipelining",
      "prompt": "How does **RISC** (e.g., ARM, RISC-V) contrast with **CISC** (e.g., classic x86), and what does **instruction pipelining** actually improve in a processor?",
      "choices": [
        "RISC uses fixed-length load/store instructions; pipelining boosts throughput, not single latency",
        "RISC uses variable-length microcoded memory-to-memory instructions; pipelining cuts single-instruction execution time to zero",
        "RISC and CISC both prevent overlapping Fetch and Execute stages; pipelining solely expands main DRAM storage capacity",
        "CISC forbids arithmetic operations inside registers; pipelining eliminates all data and branch hazards permanently"
      ],
      "answerIndex": 0,
      "solution": "- **RISC (Reduced Instruction Set Computer):** Small set of **fixed-length**, simple instructions using a **Load/Store** architecture (only load/store access RAM; ALU works strictly on registers) -> simplifies high-speed pipelining.\n- **CISC (Complex Instruction Set Computer):** Richer, **variable-length** instructions capable of multi-step memory operations in a single instruction.\n- **Instruction Pipelining:** Overlaps Fetch, Decode, Execute, Memory, and Writeback of consecutive instructions like an assembly line (analogy only). It dramatically increases **throughput** (instructions completed per second, approaching 1/cycle), **NOT** individual instruction latency (a single instruction still passes through all $k$ stages—and pipeline latches actually add tiny per-instruction overhead, plus **data/control/structural hazards** must be managed!).\n\nChoice B, Choice D, and Choice C misstate RISC vs CISC or falsely claim pipelining cuts single-instruction latency or removes hazards.",
      "calculatorTip": "Pipelining rule: **Higher Throughput** (instructions/sec), **Same or slightly longer Single-Instruction Latency**; watch for **Data, Control (branch), and Structural hazards**.",
      "trap": "Exam favorite twist: pipelining does **NOT** make one individual instruction finish faster—it overlaps **multiple** instructions to boost overall throughput!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-71",
      "number": 71,
      "subtopic": "Microprocessor — Address Bus Capacity",
      "category": "Computation",
      "twistType": "Binary Powers (KiB / MiB) & Reverse Pin Count",
      "sourceTag": "Microprocessor Bus Architecture",
      "prompt": "A byte-addressable microprocessor has a **$20\\text{-bit}$ address bus** (like the classic Intel 8086). What is its maximum directly addressable memory capacity—and how many address lines would a byte-addressable CPU need to directly address **$4\\text{ MiB}$** of RAM?",
      "choices": [
        "$20\\text{ KiB}$ ($20{,}480\\text{ bytes}$); $24$ address lines for $4\\text{ MiB}$",
        "$2\\text{ MiB}$ ($2{,}097{,}152\\text{ bytes}$); $80$ address lines for $4\\text{ MiB}$",
        "$512\\text{ KiB}$ ($524{,}288\\text{ bytes}$); $20$ address lines for $4\\text{ MiB}$",
        "$1\\text{ MiB}$ ($1{,}048{,}576\\text{ bytes}$); $22$ address lines for $4\\text{ MiB}$"
      ],
      "answerIndex": 3,
      "solution": "Each address bit doubles the number of unique memory locations ($N = 2^n$):\n\n1. **For $n = 20$ address lines** (1 byte per location):\n\n$$\\text{Capacity} = 2^{20}\\text{ bytes} = 2^{10} \\times 2^{10}\\text{ bytes} = 1{,}048{,}576\\text{ bytes} = 1\\text{ MiB}$$\n\n2. **For $4\\text{ MiB}$** ($4 = 2^2$, $1\\text{ MiB} = 2^{20}$):\n\n$$4\\text{ MiB} = 2^2 \\times 2^{20} = 2^{22}\\text{ bytes} \\implies n = 22\\text{ address lines}$$\n\n- Choice A confuses $20\\text{ bits}$ linearly with $20\\text{ KiB}$ and adds 4 lines instead of 2.\n- Choice C miscomputes $2^{19} = 512\\text{ KiB}$.\n- Choice B multiplies $20 \\times 4 = 80$ instead of adding $\\log_2(4) = 2$ lines!",
      "calculatorTip": "Power-of-2 landmarks: $2^{10} = 1\\text{ KiB}$, $2^{16} = 64\\text{ KiB}$, **$2^{20} = 1\\text{ MiB}$**, $2^{30} = 1\\text{ GiB}$. Quadrupling memory adds ONLY **+2 address lines**!",
      "trap": "Memory size grows **exponentially** ($2^n$), NOT linearly—going from $1\\text{ MiB}$ to $4\\text{ MiB}$ only adds **2** pins ($20 \\to 22$), never $4\\times$ the pins!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-72",
      "number": 72,
      "subtopic": "Microprocessor — Memory Bank Expansion",
      "category": "Computation",
      "twistType": "Word-Depth × Bit-Width Chip Count",
      "sourceTag": "Microprocessor Memory Interfacing",
      "prompt": "An embedded controller requires a **$32\\text{K} \\times 16\\text{-bit}$** static RAM memory bank built exclusively from standard **$8\\text{K} \\times 4\\text{-bit}$** SRAM chips. How many SRAM chips are required in total (and in what row $\\times$ column arrangement)?",
      "choices": [
        "$32$ chips (doubling both depth and bit width twice)",
        "$4$ chips (scaling only the $32\\text{K}/8\\text{K}$ address depth)",
        "$8$ chips ($4$ banks deep $+$ $4$ chips wide)",
        "$16$ chips ($4$ banks deep $\\times$ $4$ chips wide in parallel)"
      ],
      "answerIndex": 3,
      "solution": "Compute how many chips are needed along **address depth** (rows) and **data bus width** (columns), then **multiply**:\n\n- **Address Depth Factor:** $32\\text{K} / 8\\text{K} = 4$ rows (selected via a 2-to-4 address decoder on the top 2 address lines).\n- **Data Width Factor:** $16\\text{ bits} / 4\\text{ bits} = 4$ chips in parallel per row.\n\n$$\\text{Total Chips} = \\frac{32\\text{K} \\times 16}{8\\text{K} \\times 4} = 4 \\times 4 = 16\\text{ chips}$$\n\n- Choice C adds $4 + 4 = 8$ instead of multiplying $4 \\times 4 = 16$.\n- Choice B ignores the bit-width expansion ($16/4 = 4$).\n- Choice A double-counts by an extra factor of $2$.",
      "calculatorTip": "Shortcut formula: `Total Chips = (Target_K * Target_bits) / (Chip_K * Chip_bits) = (32 * 16) / (8 * 4) = 16`.",
      "trap": "Never ADD the depth factor and width factor ($4 + 4 = 8$)—memory grids form a 2D array, so you MUST **multiply** ($4 \\times 4 = 16$)!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-73",
      "number": 73,
      "subtopic": "Microprocessor — CPU Execution Time & MIPS",
      "category": "Computation",
      "twistType": "CPI & Clock Frequency Scaling",
      "sourceTag": "Computer Architecture Performance",
      "prompt": "A microcontroller clocked at **$f_{\\text{clk}} = 50\\text{ MHz}$** runs a protection-relay program containing **$4.0 \\times 10^6$ instructions** with an average **$\\text{CPI} = 2.5$ cycles per instruction**. What are the total program **execution time ($T_{\\text{exec}}$)** and processor throughput in **MIPS** (million instructions per second)?",
      "choices": [
        "$T_{\\text{exec}} = 0.032\\text{ s}$ ($32\\text{ ms}$); $125\\text{ MIPS}$",
        "$T_{\\text{exec}} = 0.20\\text{ s}$ ($200\\text{ ms}$); $20\\text{ MIPS}$",
        "$T_{\\text{exec}} = 0.08\\text{ s}$ ($80\\text{ ms}$); $50\\text{ MIPS}$",
        "$T_{\\text{exec}} = 5.00\\text{ s}$ ($5{,}000\\text{ ms}$); $0.8\\text{ MIPS}$"
      ],
      "answerIndex": 1,
      "solution": "Apply the classic Iron Law of CPU performance:\n\n$$\\text{Total Clock Cycles} = \\text{IC} \\times \\text{CPI} = (4.0 \\times 10^6)(2.5) = 1.0 \\times 10^7\\text{ cycles}$$\n$$T_{\\text{exec}} = \\frac{\\text{IC} \\times \\text{CPI}}{f_{\\text{clk}}} = \\frac{1.0 \\times 10^7}{50 \\times 10^6\\text{ Hz}} = 0.20\\text{ s} = 200\\text{ ms}$$\n$$\\text{MIPS} = \\frac{f_{\\text{clk}}}{\\text{CPI} \\times 10^6} = \\frac{50}{2.5} = 20\\text{ MIPS}$$\n\n- Choice C ignores $\\text{CPI} = 2.5$ (assuming $\\text{CPI} = 1$).\n- Choice A divides by CPI in $T_{\\text{exec}}$ and multiplies by CPI in MIPS (both backwards!).\n- Choice D inverts $T_{\\text{exec}}$ as $1 / 0.20 = 5.0\\text{ s}$.",
      "calculatorTip": "Key in `4e6 * 2.5 / 50e6 = 0.20 s` and `50 / 2.5 = 20 MIPS`. Check unit sanity: `4 million instructions / 20 million per sec = 0.20 s`!",
      "trap": "Higher **CPI** means MORE cycles per instruction (SLOWER CPU!), so CPI multiplies $T_{\\text{exec}}$ and **divides** MIPS!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-74",
      "number": 74,
      "subtopic": "Microprocessor — Pipeline Cycles & Speedup",
      "category": "Computation",
      "twistType": "Pipeline Fill Time k + (N - 1) Trap",
      "sourceTag": "Computer Architecture — Pipelining",
      "prompt": "An ideal **$k = 5\\text{-stage}$** pipelined processor (with identical stage clock period and zero stalls/hazards) executes **$N = 100$ instructions**. How many clock cycles does the pipelined CPU take compared to an unpipelined CPU ($5$ cycles/instruction), and what is the actual **speedup**?",
      "choices": [
        "$100$ cycles (vs. $500$ unpipelined); speedup $= 5.00\\times$",
        "$504$ cycles (vs. $500$ unpipelined); speedup $= 0.99\\times$",
        "$105$ cycles (vs. $500$ unpipelined); speedup $= 4.76\\times$",
        "$104$ cycles (vs. $500$ unpipelined); speedup $= 4.81\\times$"
      ],
      "answerIndex": 3,
      "solution": "In an ideal $k$-stage pipeline executing $N$ instructions:\n\n- Instruction 1 takes **$k = 5$ cycles** to fill and exit the pipeline.\n- Each of the remaining **$(N - 1) = 99$ instructions** finishes 1 clock cycle later!\n\n$$C_{\\text{piped}} = k + (N - 1) = 5 + (100 - 1) = 104\\text{ cycles}$$\n$$C_{\\text{unpiped}} = k \\cdot N = 5 \\times 100 = 500\\text{ cycles}$$\n$$\\text{Speedup} = \\frac{C_{\\text{unpiped}}}{C_{\\text{piped}}} = \\frac{500}{104} \\approx 4.81\\times$$\n\n- Choice A ignores the 4-cycle pipeline fill overhead ($N = 100$ only occurs in the limit $N \\to \\infty$, approaching ideal speedup $k = 5$).\n- Choice C uses $k + N = 105$ instead of $k + (N - 1) = 104$ (off-by-one error!).\n- Choice B adds $k$ to $k \\cdot N$.",
      "calculatorTip": "Memorize `$k + (N - 1)$` (NOT $k + N$!). Verify on $N = 1$: $k + (1 - 1) = k = 5$ cycles!",
      "trap": "Always test your formula at $N = 1$: `k + N` would wrongly give `6` cycles for 1 instruction, whereas `k + (N - 1)` cleanly gives `5`!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Microprocessor Systems & Architecture"
      ]
    },
    {
      "id": "oesas-75",
      "number": 75,
      "subtopic": "Electrochemistry — Galvanic vs. Electrolytic Cells",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Polarity Flip vs AN OX RED CAT)",
      "sourceTag": "PRC 2024-40 Annex A — Chemistry",
      "prompt": "A rechargeable substation lithium-ion battery operates as a **galvanic (voltaic) cell** while discharging into an emergency bus, and as an **electrolytic cell** while being recharged by a rectifier. What stays **IDENTICAL** in both modes, and what **REVERSES**?",
      "choices": [
        "Electrons flow from cathode to anode during discharging; Gibbs free energy ΔG is negative during both discharge and charge",
        "Anode and cathode chemical reactions stay on the exact same physical plate during discharge and recharge",
        "Oxidation stays at anode and reduction at cathode; electrode +/- polarity and spontaneity reverse",
        "The positive electrode is ALWAYS the cathode in both modes; oxidation shifts to the cathode during charging"
      ],
      "answerIndex": 2,
      "solution": "Lock in the universal electrochemistry law (**AN OX, RED CAT**):\n\n- **ALWAYS TRUE (both Galvanic & Electrolytic):** **Oxidation** (loss of electrons) ALWAYS happens at the **Anode**, and **Reduction** (gain of electrons) ALWAYS happens at the **Cathode**; external electrons ALWAYS flow from Anode $\\to$ Cathode.\n- **WHAT REVERSES:**\n  - **Galvanic (Discharging):** Spontaneous ($\\Delta G < 0, E_{\\text{cell}} > 0$); Anode is **negative ($-$)**, Cathode is **positive ($+$)**.\n  - **Electrolytic (Charging):** Non-spontaneous ($\\Delta G > 0$, driven by charger); Anode is **positive ($+$)**, Cathode is **negative ($-$)** (and the physical plates swap which one is anode vs. cathode!).\n\nChoice D, Choice A, and Choice B violate AN OX / RED CAT or confuse polarity with electrode reaction role.",
      "calculatorTip": "Universal anchor: **AN OX, RED CAT** NEVER breaks! Only the **(+/-) sign** flips between Galvanic (Anode = $-$) and Electrolytic (Anode = $+$).",
      "trap": "Never define 'anode = negative electrode' universally—in an **electrolytic cell** (charging battery / electroplating), the anode is **POSITIVE**!",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry, Batteries & Renewable Energy"
      ]
    },
    {
      "id": "oesas-76",
      "number": 76,
      "subtopic": "Energy Storage — Batteries, Fuel Cells & Supercapacitors",
      "category": "Concept/Twist",
      "twistType": "Decision Pair (Energy Density vs Power Density)",
      "sourceTag": "PRC 2024-40 Annex A — Energy Storage",
      "prompt": "Compare three electrical energy-storage technologies for a microgrid: (1) **Lithium-ion battery**, (2) **Hydrogen PEM Fuel Cell**, and (3) **Electrochemical Supercapacitor (EDLC)**. Which statement accurately separates their storage mechanism and operating strengths?",
      "choices": [
        "Supercapacitors deliver far higher energy density (Wh/kg) than Li-ion batteries, while PEM fuel cells must be plugged into AC mains to recharge",
        "Li-ion batteries are primary non-rechargeable cells (~1.5 V/cell), whereas lead-acid cells deliver 3.7 V per single cell",
        "Fuel cells burn hydrogen inside a Carnot piston engine, while supercapacitors rely on slow solid-state lithium diffusion",
        "Li-ion intercalates Li+ (high energy); Fuel cell runs on external H2/O2; Supercap is electrostatic (high power)"
      ],
      "answerIndex": 3,
      "solution": "Match each energy-storage device to its chemistry and Ragone-plot niche:\n\n- **Lithium-Ion Battery (secondary/rechargeable, ~3.6–3.7 V/cell nominal; LiFePO4 ~3.2 V):** Reversible $\\text{Li}^+$ intercalation gives **high energy density** (Wh/kg) for hours-long backup and EVs.\n- **Hydrogen PEM Fuel Cell:** Converts chemical energy of **continuously supplied external fuel ($\\text{H}_2$) and oxidant ($\\text{O}_2$)** directly into electricity + water ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$) with no Carnot thermal cycle and no recharge downtime—runs as long as fuel flows!\n- **Supercapacitor (EDLC):** Stores energy **electrostatically** in an electric double layer (no slow redox reactions) -> **ultra-high power density (W/kg)** and $10^5\\text{–}10^6$ cycles for seconds-long surge smoothing, but **lower energy density** than batteries.\n\nChoice A flips energy vs power density; Choice B swaps alkaline/lead-acid/Li-ion voltages; Choice C confuses fuel cells with combustion engines.",
      "calculatorTip": "Nominal cell voltages: **Alkaline (primary)** = 1.5 V, **Lead-Acid** = 2.0 V, **LiFePO4** = 3.2 V, **Li-ion (NMC)** = 3.6–3.7 V. **Supercap** = high POWER, low ENERGY.",
      "trap": "A **Fuel Cell** is NOT a sealed rechargeable battery—its reactants are stored externally and fed continuously, bypassing Carnot heat-engine limits!",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry, Batteries & Renewable Energy"
      ]
    },
    {
      "id": "oesas-77",
      "number": 77,
      "subtopic": "Renewable Chemistry — Solar PV & Photosynthesis",
      "category": "Concept/Twist",
      "twistType": "Photovoltaic Effect vs. Biomass Chemical Storage",
      "sourceTag": "PRC 2024-40 Annex A — Solar & Photosynthesis",
      "prompt": "In a crystalline silicon **solar PV cell** (band gap $E_g \\approx 1.1\\text{ eV}$), why can a single-junction cell never reach $100\\%$ solar-to-electric efficiency—and how does natural **photosynthesis** contrast in how it converts solar energy?",
      "choices": [
        "Silicon PV cells convert heat rather than light photons via the Seebeck effect; photosynthesis directly generates 60 Hz AC voltage in plant leaves",
        "Photons below Eg pass unabsorbed and excess turns to heat; photosynthesis stores solar energy in glucose",
        "Photons with energy below Eg create double electron-hole pairs; photosynthesis is an exothermic combustion process releasing CO2 and water",
        "PV efficiency is capped solely by copper wire resistance; photosynthesis consumes oxygen and glucose to emit visible sunlight"
      ],
      "answerIndex": 1,
      "solution": "Both topics are explicitly listed under **Chemistry** in **PRC BEE Res. No. 40, s. 2024 Annex A**:\n\n- **Photovoltaic (PV) Solar Cell:** A semiconductor **p–n junction** absorbs photons with energy $E = h\\nu \\ge E_g$ (for silicon, $E_g \\approx 1.1\\text{ eV}$) to create electron–hole pairs swept apart by the built-in junction electric field. Photons with $h\\nu < E_g$ pass right through unabsorbed, while photon energy **above** $E_g$ ($h\\nu - E_g$) rapidly thermalizes as heat—creating the fundamental single-junction **Shockley–Queisser efficiency limit** (~33%).\n- **Photosynthesis (Renewable Biomass Chemistry):** An **endothermic** solar-to-chemical reaction in chlorophyll converting light energy into stored chemical bonds:\n\n$$6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{light} \\longrightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$$\n\nChoice C, Choice A, and Choice D invert photon absorption physics, Seebeck thermoelectricity, or photosynthesis reaction direction (confusing it with cellular respiration!).",
      "calculatorTip": "PV photon rule: $E = h\\nu < E_g$ -> **not absorbed**; $E > E_g$ -> 1 electron-hole pair + **excess $(E - E_g)$ lost as heat**. Photosynthesis = **endothermic** (stores energy)!",
      "trap": "Do not confuse **Photosynthesis** (endothermic: $\\text{CO}_2 + \\text{H}_2\\text{O} \\to \\text{glucose} + \\text{O}_2$) with **Respiration/Combustion** (exothermic reverse reaction)!",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry, Batteries & Renewable Energy"
      ]
    },
    {
      "id": "oesas-78",
      "number": 78,
      "subtopic": "Electrochemistry — Standard Potential & Nernst Equation",
      "category": "Computation",
      "twistType": "Anode Sign & Reaction Quotient Q Direction",
      "sourceTag": "Electrochemistry / Nernst Equation",
      "prompt": "A galvanic Daniell cell uses $\\text{Zn}/\\text{Zn}^{2+}$ ($E^\\circ = -0.76\\text{ V}$) and $\\text{Cu}^{2+}/\\text{Cu}$ ($E^\\circ = +0.34\\text{ V}$) at $25^\\circ\\text{C}$ ($n = 2$ electrons): $\\text{Zn}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Zn}^{2+}(aq) + \\text{Cu}(s)$. If $[\\text{Zn}^{2+}] = 1.0\\text{ M}$ and $[\\text{Cu}^{2+}] = 0.01\\text{ M}$, what are **$E^\\circ_{\\text{cell}}$** and the actual cell voltage **$E_{\\text{cell}}$**?",
      "choices": [
        "$E^\\circ_{\\text{cell}} = +1.10\\text{ V}$; $E_{\\text{cell}} = +1.04\\text{ V}$",
        "$E^\\circ_{\\text{cell}} = +1.10\\text{ V}$; $E_{\\text{cell}} = +0.98\\text{ V}$",
        "$E^\\circ_{\\text{cell}} = +1.10\\text{ V}$; $E_{\\text{cell}} = +1.16\\text{ V}$",
        "$E^\\circ_{\\text{cell}} = -0.42\\text{ V}$; $E_{\\text{cell}} = -0.48\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "1. Identify cathode (higher reduction potential: $\\text{Cu}^{2+}/\\text{Cu} = +0.34\\text{ V}$) and anode ($\\text{Zn}^{2+}/\\text{Zn} = -0.76\\text{ V}$):\n\n$$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.34 - (-0.76) = +1.10\\text{ V}$$\n\n2. Compute the reaction quotient $Q = [\\text{Products}]/[\\text{Reactants}]$ (omitting pure solids $\\text{Zn}, \\text{Cu}$):\n\n$$Q = \\frac{[\\text{Zn}^{2+}]}{[\\text{Cu}^{2+}]} = \\frac{1.0}{0.01} = 100 \\implies \\log_{10} Q = 2$$\n\n3. Apply the **Nernst Equation** at $25^\\circ\\text{C}$ with $n = 2$:\n\n$$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0592}{n}\\log_{10} Q = 1.10 - \\frac{0.0592}{2}(2) = 1.10 - 0.0592 = 1.0408\\text{ V} \\approx 1.04\\text{ V}$$\n\n- Choice C flips $Q$ upside down (or adds instead of subtracts), giving $1.10 + 0.0592 = 1.16\\text{ V}$—contradicting Le Chatelier (depleted reactant $\\text{Cu}^{2+}$ lowers voltage!).\n- Choice D adds $+0.34 + (-0.76) = -0.42\\text{ V}$ instead of subtracting $E^\\circ_{\\text{anode}}$.\n- Choice B forgets to divide $0.0592$ by $n = 2$ ($1.10 - 0.1184 = 0.98\\text{ V}$).",
      "calculatorTip": "Key in `0.34 - (-0.76) - (0.0592 / 2) * log10(1.0 / 0.01) = 1.0408 V`. Sanity check: fewer reactant ions ($\\text{Cu}^{2+}$) -> lower voltage ($< 1.10\\text{ V}$)!",
      "trap": "Never invert $Q$: **$Q = \\text{Products}/\\text{Reactants}$**, and always divide $0.0592$ by $n$ electrons transferred!",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry, Batteries & Renewable Energy"
      ]
    },
    {
      "id": "oesas-79",
      "number": 79,
      "subtopic": "Energy Storage — Battery Bank Sizing (Ah)",
      "category": "Computation",
      "twistType": "DoD & Inverter Efficiency Division Trap",
      "sourceTag": "PRC 2024-40 Annex A — Battery Storage",
      "prompt": "A remote telecom site draws **$8.64\\text{ kWh/day}$** of AC load through an inverter with **$90\\%$ efficiency**. Its **$48\\text{ V DC}$** $\\text{LiFePO}_4$ battery bank must provide **$2\\text{ days}$ of autonomy** without exceeding **$80\\%$ Depth of Discharge (DoD)**. What minimum battery bank capacity in **ampere-hours ($\\text{Ah}$)** is required?",
      "choices": [
        "$360\\text{ Ah}$",
        "$400\\text{ Ah}$",
        "$259\\text{ Ah}$",
        "$500\\text{ Ah}$"
      ],
      "answerIndex": 3,
      "solution": "1. Compute total AC load energy over 2 days of autonomy:\n\n$$E_{\\text{AC}} = 8.64\\text{ kWh/day} \\times 2\\text{ days} = 17.28\\text{ kWh} = 17{,}280\\text{ Wh}$$\n\n2. Account for inverter losses ($\\eta_{\\text{inv}} = 0.90$) and usable battery window ($\\text{DoD} = 0.80$) by **dividing** (both make the required bank LARGER!):\n\n$$E_{\\text{bank}} = \\frac{E_{\\text{AC}}}{\\eta_{\\text{inv}} \\times \\text{DoD}} = \\frac{17{,}280\\text{ Wh}}{0.90 \\times 0.80} = \\frac{17{,}280}{0.72} = 24{,}000\\text{ Wh}$$\n\n3. Convert watt-hours to ampere-hours at $V_{\\text{sys}} = 48\\text{ V}$:\n\n$$C_{\\text{Ah}} = \\frac{E_{\\text{bank}}}{V_{\\text{sys}}} = \\frac{24{,}000\\text{ Wh}}{48\\text{ V}} = 500\\text{ Ah}$$\n\n- Choice A ignores BOTH inverter efficiency and DoD ($17{,}280 / 48 = 360\\text{ Ah}$).\n- Choice B divides by $\\eta_{\\text{inv}} = 0.90$ only, forgetting the $80\\%$ DoD cap ($400\\text{ Ah}$).\n- Choice C **multiplies** by $0.90 \\times 0.80$ instead of dividing, shrinking the battery dangerously to $259.2\\text{ Ah}$!",
      "calculatorTip": "Key in `(8.64 * 2 * 1000) / (0.90 * 0.80 * 48) = 500 Ah`. Sanity check: real inefficiencies and DoD ALWAYS make required battery Ah **bigger** than ideal!",
      "trap": "Multiplying by `DoD` and `efficiency` instead of **dividing** shrinks the battery bank—always verify the final Ah is **larger** than `Wh / V`!",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry, Batteries & Renewable Energy"
      ]
    },
    {
      "id": "oesas-80",
      "number": 80,
      "subtopic": "Renewable Energy — Solar PV Fill Factor & Efficiency",
      "category": "Computation",
      "twistType": "Voc × Isc vs. Fill Factor Trap",
      "sourceTag": "PRC 2024-40 Annex A — Solar Cells",
      "prompt": "Under Standard Test Conditions (irradiance **$G = 1{,}000\\text{ W/m}^2$**), a **$2.0\\text{ m}^2$** monocrystalline solar PV module has open-circuit voltage **$V_{oc} = 40.0\\text{ V}$**, short-circuit current **$I_{sc} = 12.5\\text{ A}$**, and **Fill Factor $\\text{FF} = 0.78$**. What are its maximum electrical output power **$P_{\\max}$** and solar conversion efficiency **$\\eta$**?",
      "choices": [
        "$P_{\\max} = 390\\text{ W}$; $\\eta = 19.5\\%$",
        "$P_{\\max} = 390\\text{ W}$; $\\eta = 39.0\\%$",
        "$P_{\\max} = 500\\text{ W}$; $\\eta = 25.0\\%$",
        "$P_{\\max} = 641\\text{ W}$; $\\eta = 32.1\\%$"
      ],
      "answerIndex": 0,
      "solution": "1. Compute maximum power output using the **Fill Factor** ($\\text{FF} = P_{\\max} / (V_{oc} I_{sc})$):\n\n$$P_{\\max} = \\text{FF} \\cdot V_{oc} \\cdot I_{sc} = (0.78)(40.0\\text{ V})(12.5\\text{ A}) = 390\\text{ W}$$\n\n2. Compute incident solar power on the $2.0\\text{ m}^2$ module and divide to get conversion efficiency:\n\n$$P_{\\text{in}} = G \\cdot A = (1{,}000\\text{ W/m}^2)(2.0\\text{ m}^2) = 2{,}000\\text{ W}$$\n$$\\eta = \\frac{P_{\\max}}{P_{\\text{in}}} \\times 100\\% = \\frac{390}{2{,}000} \\times 100\\% = 19.5\\%$$\n\n- Choice C omits Fill Factor and uses the unattainable corner $V_{oc} I_{sc} = 500\\text{ W}$.\n- Choice B forgets to multiply $G = 1{,}000\\text{ W/m}^2$ by module area $A = 2.0\\text{ m}^2$ ($390 / 1{,}000 = 39.0\\%$).\n- Choice D divides by $\\text{FF}$ instead of multiplying ($500 / 0.78 = 641\\text{ W}$).",
      "calculatorTip": "Key in `0.78 * 40 * 12.5 = 390 W`, then `390 / (1000 * 2.0) * 100 = 19.5%`. Modern commercial silicon panels sit around `19%–23%`!",
      "trap": "A solar cell can NEVER produce $V_{oc} \\times I_{sc}$ simultaneously (at $V_{oc}$, $I = 0$; at $I_{sc}$, $V = 0$)—always multiply by **Fill Factor ($\\text{FF}$)**!",
      "path": [
        "ESAS",
        "Chemistry",
        "Electrochemistry, Batteries & Renewable Energy"
      ]
    }
  ]
});
