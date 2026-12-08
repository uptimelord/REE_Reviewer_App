window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_ee08_09_power_prot",
  "title": "EE 08–09: Apparatus, Protection & ETDS (Top-1 Drill)",
  "shortTitle": "Apparatus, Protection & ETDS",
  "subject": "EE Professional Subjects",
  "weekTag": "Top-1 Mastery · EE 08–09",
  "recommendedMinutes": 60,
  "description": "30 Python-verified REE board drills covering transmission line parameters (GMD/GMR/bundling), short & nominal-pi models, SIL, stability, per-unit, symmetrical components, fault analysis, circuit breakers, CT/PT safety, and IEEE protective device numbers.",
  "codes": {
    "Apparatus, Protection & ETDS": "EE 08–09"
  },
  "questions": [
    {
      "id": "ee89-01",
      "number": 1,
      "subtopic": "Line Parameters & Bundling",
      "category": "Computation",
      "twistType": "Stranded GMR",
      "sourceTag": "Excel EE 09 · ETDS 1 Q10",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "A 7-strand bare overhead conductor is built from seven identical touching round wires (1 center strand surrounded by 6 outer strands), each having radius $r = 2\\text{ mm}$. What is the geometric mean radius ($\\text{GMR}$) of the complete 7-strand conductor?",
      "choices": [
        "$2.176\\text{ mm}$",
        "$4.353\\text{ mm}$",
        "$1.558\\text{ mm}$",
        "$6.000\\text{ mm}$"
      ],
      "answerIndex": 1,
      "solution": "For a symmetrical 7-strand conductor (49 strand-pair distances total: 7 self-GMR terms of $0.7788r$, 24 adjacent pairs at $2r$, 12 next-nearest pairs at $2\\sqrt{3}\\,r$, and 6 opposite pairs at $4r$): $$\\text{GMR}_7 = \\left[(0.7788r)^7 (2r)^{24} (2\\sqrt{3}\\,r)^{12} (4r)^6\\right]^{1/49} = 2.1765\\,r.$$ Plugging in $r = 2\\text{ mm}$ gives $\\text{GMR}_7 = 2.1765 \\times 2 \\approx \\mathbf{4.353\\text{ mm}}$.",
      "calculatorTip": "Memorize the 7-strand shortcut $\\text{GMR}_7 = 2.1765\\,r$ (for 3 touching triangular strands, $\\text{GMR}_3 = 1.460\\,r$; for 3 vertical strands, $1.704\\,r$).",
      "trap": "Multiplying $2.1765$ by $1$ instead of $r = 2\\text{ mm}$ gives $2.176\\text{ mm}$ (Choice A); using $0.7788r$ gives a single strand's GMR ($1.558\\text{ mm}$)!"
    },
    {
      "id": "ee89-02",
      "number": 2,
      "subtopic": "Line Parameters & Bundling",
      "category": "Computation",
      "twistType": "Loop vs Per-Wire",
      "sourceTag": "Excel EE 09 · ETDS 1 Q15–16",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "A $30\\text{ km}$ single-phase overhead line consists of two solid round copper conductors, each $1\\text{ cm}$ in diameter, spaced $2.5\\text{ m}$ apart center-to-center. Calculate the **total loop inductance** of the single-phase line.",
      "choices": [
        "$77.58\\text{ mH}$",
        "$38.79\\text{ mH}$",
        "$69.31\\text{ mH}$",
        "$155.16\\text{ mH}$"
      ],
      "answerIndex": 0,
      "solution": "First find the solid wire radius $r = 0.01\\text{ m}/2 = 0.005\\text{ m}$ and self-GMR $r' = 0.7788\\,r = 0.003894\\text{ m}$. Inductance of **one** conductor is $L_{\\text{wire}} = 2\\times 10^{-7}\\ln(2.5 / 0.003894)(30{,}000) \\approx 38.79\\text{ mH}$. Because a single-phase circuit carries current out on one wire and back on the other, **total loop inductance** uses $4\\times 10^{-7}$ (twice one wire): $$L_{\\text{loop}} = 2 \\times 38.79\\text{ mH} = \\mathbf{77.58\\text{ mH}}.$$",
      "calculatorTip": "Key `4E-7 * ln(2.5 / (0.7788 * 0.005)) * 30000 * 1000` directly to get `77.58 mH` in one step.",
      "trap": "Using $2\\times 10^{-7}$ gives only the **per-conductor** inductance ($38.79\\text{ mH}$); forgetting $0.7788$ drops the internal flux term!"
    },
    {
      "id": "ee89-03",
      "number": 3,
      "subtopic": "Line Parameters & Bundling",
      "category": "Computation",
      "twistType": "Bundled Conductor",
      "sourceTag": "Excel EE 09 · ETDS 1 Q18",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "A 3-phase, $60\\text{ Hz}$, $230\\text{ kV}$ transposed horizontal transmission line uses **2 bundled conductors per phase** with bundle spacing $d = 50\\text{ cm}$ and phase-center spacings of $10\\text{ m}$, $10\\text{ m}$, and $20\\text{ m}$. If each subconductor has $\\text{GMR} = 0.0466\\text{ ft}$, find the inductive reactance in $\\Omega/\\text{km}$ per phase.",
      "choices": [
        "$0.3344\\,\\Omega/\\text{km}$",
        "$0.3969\\,\\Omega/\\text{km}$",
        "$0.3775\\,\\Omega/\\text{km}$",
        "$0.4860\\,\\Omega/\\text{km}$"
      ],
      "answerIndex": 2,
      "solution": "Convert subconductor GMR to meters: $D_s = 0.0466\\text{ ft} \\times 0.3048\\text{ m/ft} = 0.01420\\text{ m}$. For a 2-conductor bundle with $d = 0.50\\text{ m}$: $\\text{GMR}_{b2} = \\sqrt{D_s\\,d} = \\sqrt{0.01420 \\times 0.50} = 0.08427\\text{ m}$. Phase GMD is $\\text{GMD} = \\sqrt[3]{10 \\times 10 \\times 20} = 12.599\\text{ m}$. Inductance per km: $L = 2\\times 10^{-7}\\ln(12.599 / 0.08427)(1{,}000) = 1.0015\\text{ mH/km}$. Inductive reactance at $60\\text{ Hz}$: $X_L = 2\\pi(60)(1.0015\\times 10^{-3}) \\approx \\mathbf{0.3775\\,\\Omega/\\text{km}}$.",
      "calculatorTip": "Watch the mixed units (`ft`, `cm`, `m`)—convert everything to meters first (`0.0466 * 0.3048 = 0.0142 m`, `50 cm = 0.5 m`).",
      "trap": "Forgetting to convert $0.0466\\text{ ft}$ to meters (or plugging $10\\text{ m}$ instead of $20\\text{ m}$ as the outer horizontal spacing) produces a wrong reactance!"
    },
    {
      "id": "ee89-04",
      "number": 4,
      "subtopic": "Line Parameters & Bundling",
      "category": "Computation",
      "twistType": "3-Bundle GMR",
      "sourceTag": "Excel EE 09 · ETDS 1 Q19",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "A 3-phase transposed line uses **3 bundled ACSR subconductors per phase** arranged in an equilateral triangle of side $d = 45\\text{ cm}$, with each subconductor having $D_s = 0.01176\\text{ m}$. If bundle centers are spaced $9\\text{ m}$, $9\\text{ m}$, and $18\\text{ m}$ apart, determine the inductance per km per phase.",
      "choices": [
        "$1.030\\text{ mH/km}$",
        "$0.980\\text{ mH/km}$",
        "$1.223\\text{ mH/km}$",
        "$0.888\\text{ mH/km}$"
      ],
      "answerIndex": 3,
      "solution": "For a 3-conductor equilateral bundle: $\\text{GMR}_{b3} = \\sqrt[3]{D_s\\,d^2} = \\sqrt[3]{0.01176 \\times 0.45^2} = 0.1335\\text{ m}$. Geometric Mean Distance between phase bundles: $\\text{GMD} = \\sqrt[3]{9 \\times 9 \\times 18} = 11.339\\text{ m}$. Inductance per km: $$L = 2\\times 10^{-7}\\ln\\!\\left(\\frac{11.339}{0.1335}\\right)(1{,}000) = 0.000888\\text{ H/km} = \\mathbf{0.888\\text{ mH/km}}.$$",
      "calculatorTip": "Remember the bundle exponent pattern: 2-bundle = $(D_s d)^{1/2}$, 3-bundle = $(D_s d^2)^{1/3}$, 4-bundle = $1.09(D_s d^3)^{1/4}$.",
      "trap": "Using $\\sqrt{D_s d}$ (the 2-bundle formula) instead of $\\sqrt[3]{D_s d^2}$ gives an inflated inductance near $1.01\\text{ mH/km}$!"
    },
    {
      "id": "ee89-05",
      "number": 5,
      "subtopic": "Line Parameters & Bundling",
      "category": "Computation",
      "twistType": "Outer Radius vs GMR",
      "sourceTag": "Excel EE 09 · ETDS 1 Q21",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "A 3-phase line uses 1272 MCM ACSR conductors with an outer diameter of $1.345\\text{ in}$ and phase spacings of $7.6\\text{ m}$, $7.6\\text{ m}$, and $12.8\\text{ m}$. Find the line-to-neutral capacitance per kilometer in $\\mu\\text{F/km}$.",
      "choices": [
        "$0.0058\\,\\mu\\text{F/km}$",
        "$0.0089\\,\\mu\\text{F/km}$",
        "$0.0072\\,\\mu\\text{F/km}$",
        "$0.0178\\,\\mu\\text{F/km}$"
      ],
      "answerIndex": 1,
      "solution": "Capacitance uses the **true outer radius** (never $0.7788r$!): $r = \\frac{1.345\\text{ in}}{2} \\times 0.0254\\text{ m/in} = 0.01708\\text{ m}$. Phase GMD: $\\text{GMD} = \\sqrt[3]{7.6 \\times 7.6 \\times 12.8} = 9.042\\text{ m}$. Line-to-neutral capacitance per km: $$C_n = \\frac{2\\pi(8.854\\times 10^{-12})}{\\ln(9.042 / 0.01708)} \\times 1{,}000 = 8.87\\times 10^{-9}\\text{ F/km} \\approx \\mathbf{0.0089\\,\\mu\\text{F/km}}.$$",
      "calculatorTip": "Use $2\\pi\\varepsilon_0 \\times 10^9 \\approx 0.05563\\,\\mu\\text{F/km}$ divided by $\\ln(\\text{GMD}/r)$ to get $\\mu\\text{F/km}$ directly (`0.05563 / ln(9.042/0.01708) = 0.00887`).",
      "trap": "Plugging the full **diameter** ($0.03416\\text{ m}$) instead of radius ($0.01708\\text{ m}$), or multiplying $r$ by $0.7788$, throws off the capacitance!"
    },
    {
      "id": "ee89-06",
      "number": 6,
      "subtopic": "Line Parameters & Bundling",
      "category": "Concept / Tiebreaker",
      "twistType": "ACSR & Bundling Rules",
      "sourceTag": "Excel EE 09 · ETDS 1 Q12 & Q17",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "Which statement about high-voltage overhead ACSR and bundled conductors is **FALSE**?",
      "choices": [
        "Bundling conductors reduces inductive reactance, surge impedance, and radio interference.",
        "At power frequency, skin effect increases roughly with the square of conductor diameter ($d^2$).",
        "36 is a standard concentric hexagonal strand count for ACSR conductors.",
        "Transposing a 3-phase line equalizes per-phase inductance and capacitance across all three phases."
      ],
      "answerIndex": 2,
      "solution": "Concentric hexagonal stranded conductors follow $N = 3n(n+1) + 1$ for $n$ layers around 1 center wire, giving exact standard strand counts of **$7, 19, 37, 61, 91$**—so **$36$ is NOT a valid ACSR strand count** (`37` is!). The other three statements are all true fundamentals of overhead EHV transmission design.",
      "calculatorTip": "Quick mental formula for hexagonal stranding: $1 + 6(1 + 2 + \\dots + n) = 7, 19, 37, 61, 91$ (always an **odd** number because of the 1 center strand!).",
      "trap": "Students often gloss over `36` vs `37`—remember any concentric-lay ACSR strand total MUST be **odd** because of the single core wire!"
    },
    {
      "id": "ee89-07",
      "number": 7,
      "subtopic": "Line Parameters & Bundling",
      "category": "Computation",
      "twistType": "Thermal Loss Sizing",
      "sourceTag": "Excel EE 09 · ETDS 1 Q13",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Line Parameters & Bundling"
      ],
      "prompt": "The per-phase $I^2R$ power loss in a $40\\text{ km}$ transmission line must not exceed $60\\text{ kW}$ while carrying $100\\text{ A}$ per phase. If conductor resistivity is $\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$, what is the minimum required solid circular conductor diameter?",
      "choices": [
        "$1.208\\text{ cm}$",
        "$1.112\\text{ cm}$",
        "$1.380\\text{ cm}$",
        "$0.604\\text{ cm}$"
      ],
      "answerIndex": 0,
      "solution": "Maximum allowed resistance per phase: $R = P_{\\text{loss}} / I^2 = 60{,}000 / 100^2 = 6.0\\,\\Omega$. Required cross-sectional area: $A = \\rho\\ell / R = (1.72\\times 10^{-8})(40{,}000) / 6.0 = 1.1467\\times 10^{-4}\\text{ m}^2$. Convert area to diameter ($A = \\pi d^2 / 4$): $$d = \\sqrt{\\frac{4A}{\\pi}} = \\sqrt{\\frac{4(1.1467\\times 10^{-4})}{\\pi}} = 0.012083\\text{ m} \\approx \\mathbf{1.208\\text{ cm}}.$$",
      "calculatorTip": "Combine into one calculator line: `sqrt(4 * 1.72E-8 * 40000 / (pi * 6)) * 100` = `1.2083 cm`.",
      "trap": "Stopping at **radius** $r = 0.604\\text{ cm}$ (Choice D) instead of doubling to **diameter** $d = 1.208\\text{ cm}$ is a classic trap!"
    },
    {
      "id": "ee89-08",
      "number": 8,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Computation",
      "twistType": "Short Line Phasor",
      "sourceTag": "Excel EE 09 · ETDS 1 Q24",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "An overhead single-phase short transmission line delivers $1{,}100\\text{ kW}$ at $33\\text{ kV}$ and $0.80$ lagging power factor. If the total loop resistance is $10\\,\\Omega$ and total inductive reactance is $15\\,\\Omega$, determine the **sending-end power factor**.",
      "choices": [
        "$0.759\\text{ lagging}$",
        "$0.796\\text{ leading}$",
        "$0.759\\text{ leading}$",
        "$0.796\\text{ lagging}$"
      ],
      "answerIndex": 3,
      "solution": "Take receiving voltage as reference: $V_R = 33{,}000\\angle 0^\\circ\\text{ V}$. Load current: $I = \\frac{1{,}100{,}000}{33{,}000 \\times 0.80} = 41.67\\text{ A}$ at angle $-\\cos^{-1}(0.80) = -36.87^\\circ$. Sending-end voltage: $V_S = V_R + I(R + jX) = 33{,}000 + (41.67\\angle -36.87^\\circ)(10 + j15) = 33{,}709\\angle +0.425^\\circ\\text{ V}$. Phase angle between $V_S$ and $I$ is $\\theta_S = 0.425^\\circ - (-36.87^\\circ) = 37.295^\\circ$ (current still lags $V_S$), giving: $$\\text{PF}_S = \\cos(37.295^\\circ) = 0.7955 \\approx \\mathbf{0.796\\text{ lagging}}.$$",
      "calculatorTip": "In `CMPLX` (DEG) mode, compute `Vs = 33000 + (41.667∠-36.87)*(10+15i)`, read its angle `+0.425°`, then take `cos(0.425 + 36.87)`!",
      "trap": "Subtracting $0.425^\\circ$ from $36.87^\\circ$ instead of **adding** ($0.425^\\circ - (-36.87^\\circ)$) gives the wrong sign on $\\theta_S$!"
    },
    {
      "id": "ee89-09",
      "number": 9,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Computation",
      "twistType": "Lossy Max Power",
      "sourceTag": "Excel EE 09 · ETDS 2 Q2",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "A 3-phase short transmission line has sending-end voltage $33\\text{ kV}$ and receiving-end voltage $31.2\\text{ kV}$ (line-to-line). Its per-phase impedance is $Z = 10 + j20\\,\\Omega$. Calculate the **maximum 3-phase real power** that can be delivered to the receiving end.",
      "choices": [
        "$26.58\\text{ MW}$",
        "$46.05\\text{ MW}$",
        "$51.48\\text{ MW}$",
        "$32.54\\text{ MW}$"
      ],
      "answerIndex": 0,
      "solution": "Convert $Z = 10 + j20\\,\\Omega$ to polar form: $|Z| = \\sqrt{10^2 + 20^2} = 22.36\\,\\Omega$ and $\\theta_Z = \\tan^{-1}(20/10) = 63.43^\\circ$. Because line resistance $R \\neq 0$, maximum receiving-end power occurs at $\\delta = \\theta_Z$: $$P_{\\max} = \\frac{|V_S||V_R|}{|Z|} - \\frac{|V_R|^2}{|Z|}\\cos\\theta_Z = \\frac{(33)(31.2)}{22.36} - \\frac{31.2^2}{22.36}\\cos 63.43^\\circ = 46.05 - 19.47 = \\mathbf{26.58\\text{ MW}}.$$",
      "calculatorTip": "When $V_S$ and $V_R$ are 3-phase line-to-line kV and $Z$ is in $\\Omega$, the formula outputs 3-phase power directly in **MW**!",
      "trap": "Using the lossless formula $V_S V_R / X = (33)(31.2)/20 = 51.48\\text{ MW}$ (Choice C) or forgetting the $-\\frac{V_R^2}{|Z|}\\cos\\theta_Z$ loss term ($46.05\\text{ MW}$, Choice B) massively overestimates $P_{\\max}$!"
    },
    {
      "id": "ee89-10",
      "number": 10,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Computation",
      "twistType": "Nominal-Pi Medium Line",
      "sourceTag": "Excel EE 09 · ETDS 2 Q5",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "A $100\\text{ km}$, 3-phase Nominal-$\\pi$ transmission line delivers $40\\text{ MW}$ at $230\\text{ kV}$ and $0.80$ lagging power factor. Its total per-phase parameters are $Z = 12.8 + j52.54\\,\\Omega$ and $Y = j3.125\\times 10^{-4}\\text{ S}$. Determine the sending-end line-to-line voltage.",
      "choices": [
        "$233.54\\text{ kV}$",
        "$237.32\\text{ kV}$",
        "$245.54\\text{ kV}$",
        "$230.00\\text{ kV}$"
      ],
      "answerIndex": 1,
      "solution": "Per-phase receiving voltage: $V_{RN} = 230{,}000 / \\sqrt{3} = 132{,}791\\angle 0^\\circ\\text{ V}$. Load current: $I_R = \\frac{40\\times 10^6}{\\sqrt{3}(230{,}000)(0.80)}\\angle -36.87^\\circ = 125.51\\angle -36.87^\\circ\\text{ A}$. Receiving-end shunt charging current: $I_{C2} = V_{RN}(Y/2) = 132{,}791(j1.5625\\times 10^{-4}) = j20.75\\text{ A}$. Series-branch current: $I_Z = I_R + I_{C2} = 114.27\\angle -28.52^\\circ\\text{ A}$. Sending phase voltage: $V_{SN} = V_{RN} + I_Z Z = 137{,}018\\angle 1.91^\\circ\\text{ V}$, so line-to-line voltage is $V_{S,LL} = \\sqrt{3}(137{,}018) \\approx \\mathbf{237.32\\text{ kV}}$.",
      "calculatorTip": "In Nominal-$\\pi$, you can also use $V_{SN} = A V_{RN} + B I_R$ where $A = 1 + YZ/2$ and $B = Z$—even faster in `CMPLX` mode!",
      "trap": "Using the full admittance $Y$ instead of **$Y/2$** at the receiving capacitor branch shifts $I_Z$ and corrupts $V_{SN}$!"
    },
    {
      "id": "ee89-11",
      "number": 11,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Computation",
      "twistType": "Nominal-Pi Efficiency",
      "sourceTag": "Excel EE 09 · ETDS 2 Q10",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "A 3-phase, $60\\text{ Hz}$ Nominal-$\\pi$ transmission line delivers $20\\text{ MVA}$ at $66\\text{ kV}$ and $0.80$ lagging power factor. If total per-phase impedance is $Z = 15 + j75\\,\\Omega$ and total shunt admittance is $Y = j0.0006\\text{ S}$, what is the transmission efficiency?",
      "choices": [
        "$90.80\\%$",
        "$91.70\\%$",
        "$93.50\\%$",
        "$92.62\\%$"
      ],
      "answerIndex": 3,
      "solution": "Delivered real power: $P_R = 20\\text{ MVA} \\times 0.80 = 16.0\\text{ MW}$. Receiving phase voltage: $V_{RN} = 66{,}000 / \\sqrt{3} = 38{,}105\\text{ V}$; load current $I_R = \\frac{20\\times 10^6}{\\sqrt{3}(66{,}000)}\\angle -36.87^\\circ = 174.95\\angle -36.87^\\circ\\text{ A}$. Receiving shunt current: $I_{C2} = 38{,}105(j0.0003) = j11.43\\text{ A}$. Series-branch current: $I_Z = I_R + I_{C2} = 168.34\\angle -33.76^\\circ\\text{ A}$. 3-phase copper loss: $P_{\\text{loss}} = 3|I_Z|^2 R = 3(168.34)^2(15) = 1.275\\text{ MW}$. Efficiency: $\\eta = \\frac{16.0}{16.0 + 1.275} \\times 100\\% = \\mathbf{92.62\\%}$.",
      "calculatorTip": "Notice how $+j11.43\\text{ A}$ trims the lagging current from $174.95\\text{ A}$ down to $168.34\\text{ A}$—always compute $|I_Z|$ before $3I_Z^2 R$!",
      "trap": "Plugging load current $I_R = 174.95\\text{ A}$ directly into $3 I^2 R$ ignores the shunt capacitor relief and yields $92.07\\%$ instead of $92.62\\%$!"
    },
    {
      "id": "ee89-12",
      "number": 12,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Computation",
      "twistType": "Surge Impedance & SIL",
      "sourceTag": "ETDS Core · Long Lines",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "A lossless $500\\text{ kV}$ overhead EHV transmission line has inductance $L = 0.90\\text{ mH/km}$ and capacitance $C = 0.0125\\,\\mu\\text{F/km}$. Find its surge impedance ($Z_c$) and Surge Impedance Loading ($\\text{SIL}$).",
      "choices": [
        "$Z_c = 268.3\\,\\Omega,\\; \\text{SIL} = 931.7\\text{ MW}$",
        "$Z_c = 268.3\\,\\Omega,\\; \\text{SIL} = 310.6\\text{ MW}$",
        "$Z_c = 372.7\\,\\Omega,\\; \\text{SIL} = 670.8\\text{ MW}$",
        "$Z_c = 134.2\\,\\Omega,\\; \\text{SIL} = 1{,}863.4\\text{ MW}$"
      ],
      "answerIndex": 0,
      "solution": "Compute characteristic (surge) impedance: $$Z_c = \\sqrt{\\frac{L}{C}} = \\sqrt{\\frac{0.90\\times 10^{-3}}{0.0125\\times 10^{-6}}} = \\sqrt{72{,}000} \\approx \\mathbf{268.33\\,\\Omega}.$$ Compute 3-phase Surge Impedance Loading using rated **line-to-line** voltage in kV: $$\\text{SIL} = \\frac{V_{LL}^2}{Z_c} = \\frac{500^2}{268.33} \\approx \\mathbf{931.7\\text{ MW}}.$$",
      "calculatorTip": "Remember $\\text{kV}^2 / \\Omega = \\text{MW}$ automatically—and notice $500\\text{ kV}$ lines carry roughly $900\\text{–}1{,}000\\text{ MW}$ at SIL!",
      "trap": "Dividing $V_{LL}$ by $\\sqrt{3}$ before squaring cuts SIL to $1/3$ ($310.6\\text{ MW}$, Choice B)—the factor of 3 already cancels in 3-phase $3 V_{LN}^2/Z_c = V_{LL}^2/Z_c$!"
    },
    {
      "id": "ee89-13",
      "number": 13,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Computation",
      "twistType": "Power-Angle Stability",
      "sourceTag": "ETDS Core · Stability",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "A lossless $230\\text{ kV}$ tie-line with $|E_S| = |E_R| = 230\\text{ kV}$ and series reactance $X = 80\\,\\Omega/\\text{phase}$ transfers $330.625\\text{ MW}$. What is the operating power angle $\\delta$, and how does it compare with typical steady-state operating practice?",
      "choices": [
        "$\\delta = 60^\\circ$, exceeding the practical $30^\\circ\\text{–}45^\\circ$ range",
        "$\\delta = 45^\\circ$, right at the theoretical stability collapse point",
        "$\\delta = 30^\\circ$, safely inside the practical $30^\\circ\\text{–}45^\\circ$ range",
        "$\\delta = 90^\\circ$, leaving a $50\\%$ stability margin"
      ],
      "answerIndex": 2,
      "solution": "First compute the theoretical steady-state stability limit ($\\delta = 90^\\circ$): $$P_{\\max} = \\frac{E_S E_R}{X} = \\frac{230 \\times 230}{80} = 661.25\\text{ MW}.$$ Now solve $\\sin\\delta = P / P_{\\max} = 330.625 / 661.25 = 0.500$, giving **$\\delta = 30^\\circ$**. Practical grids hold $\\delta$ inside **$30^\\circ\\text{–}45^\\circ$** so there is a wide transient safety buffer before the theoretical $90^\\circ$ collapse limit.",
      "calculatorTip": "Quick check: $P = 0.5\\,P_{\\max}$ ALWAYS corresponds to $\\sin\\delta = 0.5 \\implies \\delta = 30^\\circ$!",
      "trap": "Never confuse the **theoretical** max-power angle ($90^\\circ$) with the **practical safe operating range** ($30^\\circ\\text{–}45^\\circ$)!"
    },
    {
      "id": "ee89-14",
      "number": 14,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Concept / Tiebreaker",
      "twistType": "Ferranti & Line Classes",
      "sourceTag": "Excel EE 09 · ETDS 1 Q22–23",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "During lightly loaded late-night hours on a $300\\text{ km}$ EHV transmission line, the receiving-end voltage rises **higher** than the sending-end voltage. What is this phenomenon called, and what substation equipment counteracts it?",
      "choices": [
        "Skin effect; corrected by installing series capacitors",
        "Ferranti effect; corrected by switching in shunt reactors",
        "Proximity effect; corrected by switching in shunt capacitors",
        "Corona effect; corrected by opening the neutral ground"
      ],
      "answerIndex": 1,
      "solution": "A $300\\text{ km}$ line ($> 250\\text{ km}$) is a **long transmission line** with substantial distributed shunt capacitance. At no load or light load, leading capacitive charging current flowing through the line's series inductance boosts receiving voltage above sending voltage ($|V_R| = |V_S|/|A| > |V_S|$)—the **Ferranti effect**. Utilities absorb that excess reactive power using **shunt reactors** (inductors) at the receiving end.",
      "calculatorTip": "Length benchmarks from Excel ETDS 1: **Short** $< 80\\text{ km}$ ($Y$ neglected), **Medium** $80\\text{–}250\\text{ km}$ (lumped $\\pi/T$), **Long** $> 250\\text{ km}$ (distributed).",
      "trap": "Shunt **capacitors** boost voltage during heavy lagging load; shunt **reactors** pull voltage DOWN during light-load Ferranti rise!"
    },
    {
      "id": "ee89-15",
      "number": 15,
      "subtopic": "Transmission Line Models & Stability",
      "category": "Concept / Tiebreaker",
      "twistType": "PDC & Distribution",
      "sourceTag": "Excel EE 09 · ETDS 2 Q12, Q13, Q17",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Transmission Line Models & Stability"
      ],
      "prompt": "Under the Philippine Distribution Code (PDC) and standard AC distribution practice, which combination of statements is completely **TRUE**?",
      "choices": [
        "PDC undervoltage is $\\le 95\\%$ nominal; a distributor is sized mainly by current-carrying capacity.",
        "PDC undervoltage is $\\le 85\\%$ nominal; radial feeders give the lowest voltage drop.",
        "PDC undervoltage is $\\le 90\\%$ nominal; a distributor is designed primarily for permissible voltage drop.",
        "PDC overvoltage is $\\ge 105\\%$ nominal; 3-phase delta is preferred for combined light and power."
      ],
      "answerIndex": 2,
      "solution": "Under the **Philippine Distribution Code (PDC)**, **undervoltage** is defined as RMS voltage **$\\le 90\\%$** of nominal (and **overvoltage** as **$\\ge 110\\%$**). In distribution design, a **distributor** (which has customer tappings along its length) is designed primarily from the point of view of **voltage drop**, whereas a **feeder** (no tappings) is sized primarily by **current-carrying capacity**. Also, combined light and power uses a **3-phase, 4-wire Wye system with neutral**, and **interconnected** systems minimize voltage drop!",
      "calculatorTip": "Lock the PDC pair: **Undervoltage $\\le 90\\%$**, **Overvoltage $\\ge 110\\%$** (both $\\pm 10\\%$ thresholds!).",
      "trap": "Do not swap **feeder** (current capacity) and **distributor** (voltage drop) — Excel ETDS 2 Q12 specifically tests **distributor $\\to$ voltage drop**!"
    },
    {
      "id": "ee89-16",
      "number": 16,
      "subtopic": "Per-Unit & Symmetrical Components",
      "category": "Computation",
      "twistType": "Base Change Inversion",
      "sourceTag": "Power Systems Core · Per-Unit",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Per-Unit & Symmetrical Components"
      ],
      "prompt": "A synchronous generator rated $30\\text{ MVA}$, $13.2\\text{ kV}$ has a subtransient reactance of $X'' = 0.12\\text{ pu}$ on its own nameplate base. Express this reactance on a new system base of $100\\text{ MVA}$ and $13.8\\text{ kV}$.",
      "choices": [
        "$0.4372\\text{ pu}$",
        "$0.3826\\text{ pu}$",
        "$0.1098\\text{ pu}$",
        "$0.3660\\text{ pu}$"
      ],
      "answerIndex": 3,
      "solution": "Apply the per-unit base-change formula (new MVA on top, **old kV on top and squared**): $$Z_{\\text{pu,new}} = Z_{\\text{pu,old}} \\left(\\frac{S_{\\text{new}}}{S_{\\text{old}}}\\right) \\left(\\frac{V_{\\text{old}}}{V_{\\text{new}}}\\right)^2 = 0.12 \\left(\\frac{100}{30}\\right) \\left(\\frac{13.2}{13.8}\\right)^2 = 0.12(3.3333)(0.9149) \\approx \\mathbf{0.3660\\text{ pu}}.$$",
      "calculatorTip": "Sanity check direction: $S_{\\text{base}}$ went UP ($\\to$ bigger pu) and $V_{\\text{base}}$ went UP ($\\to$ slightly smaller pu than $0.12 \\times 100/30 = 0.40$), confirming $0.3660 < 0.40$!",
      "trap": "Flipping the voltage ratio to $(13.8/13.2)^2$ produces the trap answer **$0.4372\\text{ pu}$** (Choice A)!"
    },
    {
      "id": "ee89-17",
      "number": 17,
      "subtopic": "Per-Unit & Symmetrical Components",
      "category": "Computation",
      "twistType": "PU to Actual Ohms",
      "sourceTag": "Excel EE 08 · Apparatus 1 Q16",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Per-Unit & Symmetrical Components"
      ],
      "prompt": "A $500\\text{ kVA}$, $13{,}200 / 2{,}400\\text{ V}$, $60\\text{ Hz}$ single-phase power transformer has $1\\%$ resistance and $4\\%$ reactance. Calculate its equivalent ohmic impedance referred to the **high-voltage (HV)** winding.",
      "choices": [
        "$3.48 + j13.94\\,\\Omega$",
        "$13.94 + j3.48\\,\\Omega$",
        "$0.12 + j0.46\\,\\Omega$",
        "$6.53 + j11.87\\,\\Omega$"
      ],
      "answerIndex": 0,
      "solution": "Compute the HV base impedance: $$Z_{\\text{base,HV}} = \\frac{V_{\\text{HV}}^2}{S_{\\text{rated}}} = \\frac{13{,}200^2}{500{,}000} = 348.48\\,\\Omega.$$ Multiply by $Z_{\\text{pu}} = 0.01 + j0.04$: $$Z_{\\text{HV}} = (0.01 + j0.04)(348.48) = \\mathbf{3.48 + j13.94\\,\\Omega}.$$",
      "calculatorTip": "Quick shortcut: $\\text{kV}^2 / \\text{MVA} = 13.2^2 / 0.5 = 348.48\\,\\Omega$; multiply by $0.01$ and $0.04$ in seconds!",
      "trap": "Using $2.4\\text{ kV}$ gives the **LV (secondary)** ohmic impedance $0.12 + j0.46\\,\\Omega$ (Choice C); swapping $R$ and $X$ gives Choice B!"
    },
    {
      "id": "ee89-18",
      "number": 18,
      "subtopic": "Per-Unit & Symmetrical Components",
      "category": "Computation",
      "twistType": "a-Operator Algebra",
      "sourceTag": "April 2025 REE Board Exam Q22",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Per-Unit & Symmetrical Components"
      ],
      "prompt": "Using the symmetrical components phase-rotation operator $a = 1\\angle 120^\\circ$, evaluate the complex expression $a j + a^2$ in rectangular form.",
      "choices": [
        "$0.134 - j0.500$",
        "$-1.366 - j1.366$",
        "$-0.366 + j0.366$",
        "$1.366 - j1.366$"
      ],
      "answerIndex": 1,
      "solution": "Write $a = -0.5 + j0.866$ and $a^2 = -0.5 - j0.866$. Multiply $a$ by $j$ (rotates $+120^\\circ$ by $+90^\\circ$ to $210^\\circ$): $a j = (-0.5 + j0.866)(j) = -0.866 - j0.500$. Add $a^2 = -0.500 - j0.866$: $$a j + a^2 = (-0.866 - 0.500) + j(-0.500 - 0.866) = \\mathbf{-1.366 - j1.366}.$$",
      "calculatorTip": "In `CMPLX` (DEG) mode, key `(1∠120)*i + (1∠240)` to read `-1.3660 - 1.3660i` straight off the screen!",
      "trap": "Choice A ($0.134 - j0.500$) is the value of $a j + 1$ (Board Exam Q21!)—always check whether the second term is $+1$ or $+a^2$!"
    },
    {
      "id": "ee89-19",
      "number": 19,
      "subtopic": "Per-Unit & Symmetrical Components",
      "category": "Computation",
      "twistType": "Sequence Decomposition",
      "sourceTag": "Symmetrical Components Core",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Per-Unit & Symmetrical Components"
      ],
      "prompt": "An unbalanced 3-phase feeder carries phase currents $I_a = 60\\angle 0^\\circ\\text{ A}$, $I_b = 45\\angle -120^\\circ\\text{ A}$, and $I_c = 45\\angle 120^\\circ\\text{ A}$. Compute the **positive-sequence current** $I_{a1}$.",
      "choices": [
        "$5\\angle 0^\\circ\\text{ A}$",
        "$45\\angle 0^\\circ\\text{ A}$",
        "$50\\angle 0^\\circ\\text{ A}$",
        "$60\\angle 0^\\circ\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "Apply $I_{a1} = \\frac{1}{3}(I_a + a I_b + a^2 I_c)$ with $a = 1\\angle 120^\\circ$ and $a^2 = 1\\angle 240^\\circ$: $a I_b = (1\\angle 120^\\circ)(45\\angle -120^\\circ) = 45\\angle 0^\\circ\\text{ A}$, and $a^2 I_c = (1\\angle 240^\\circ)(45\\angle 120^\\circ) = 45\\angle 360^\\circ = 45\\angle 0^\\circ\\text{ A}$. Therefore: $$I_{a1} = \\frac{60 + 45 + 45}{3} = \\frac{150}{3} = \\mathbf{50\\angle 0^\\circ\\text{ A}}.$$",
      "calculatorTip": "Notice how $a$ aligns $I_b$ (at $-120^\\circ$) back to $0^\\circ$ and $a^2$ aligns $I_c$ (at $+120^\\circ$) back to $0^\\circ$—positive-sequence averages the aligned normal-rotation currents!",
      "trap": "Forgetting the $1/3$ front factor gives $150\\text{ A}$; computing $I_{a0}$ or $I_{a2}$ instead yields $5\\angle 0^\\circ\\text{ A}$ (Choice A)!"
    },
    {
      "id": "ee89-20",
      "number": 20,
      "subtopic": "Per-Unit & Symmetrical Components",
      "category": "Computation",
      "twistType": "Zero Sequence & Neutral",
      "sourceTag": "Symmetrical Components Core",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Per-Unit & Symmetrical Components"
      ],
      "prompt": "In a 3-phase, 4-wire solidly grounded Wye distribution feeder, the measured phase currents are $I_a = 40 + j0\\text{ A}$, $I_b = -10 - j18\\text{ A}$, and $I_c = -12 + j18\\text{ A}$. Determine the **zero-sequence current** $I_{a0}$ and the **neutral conductor current** $I_n$.",
      "choices": [
        "$I_{a0} = 18\\text{ A},\\; I_n = 6\\text{ A}$",
        "$I_{a0} = 0\\text{ A},\\; I_n = 18\\text{ A}$",
        "$I_{a0} = 18\\text{ A},\\; I_n = 54\\text{ A}$",
        "$I_{a0} = 6\\text{ A},\\; I_n = 18\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "By Kirchhoff's Current Law at the neutral point, total neutral current is simply the phasor sum of all three phases: $$I_n = I_a + I_b + I_c = (40 - 10 - 12) + j(0 - 18 + 18) = \\mathbf{18\\angle 0^\\circ\\text{ A}}.$$ Because all three phases share identical zero-sequence current ($I_n = 3 I_{a0}$): $$I_{a0} = \\frac{I_n}{3} = \\frac{18}{3} = \\mathbf{6\\angle 0^\\circ\\text{ A}}.$$",
      "calculatorTip": "Always check $I_n = 3 I_{a0}$: the **neutral wire** always carries **$3\\times$** the single-phase zero-sequence current!",
      "trap": "Swapping $I_{a0}$ and $I_n$ gives Choice A ($18\\text{ A}$ and $6\\text{ A}$)—remember the neutral carries the **sum** of all three phases, so $I_n$ is always the bigger number!"
    },
    {
      "id": "ee89-21",
      "number": 21,
      "subtopic": "Fault Calculations & Short-Circuit MVA",
      "category": "Computation",
      "twistType": "3-Phase Symmetrical Fault",
      "sourceTag": "Power Systems Core · Faults",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Fault Calculations & Short-Circuit MVA"
      ],
      "prompt": "At a $69\\text{ kV}$ substation bus on a $100\\text{ MVA}$ system base, the Thevenin positive-sequence reactance is $X_1 = 0.25\\text{ pu}$ (with pre-fault voltage $1.0\\text{ pu}$). Calculate the **3-phase short-circuit MVA** and **symmetrical fault current** at the bus.",
      "choices": [
        "$400\\text{ MVA}$ and $3{,}347\\text{ A}$",
        "$400\\text{ MVA}$ and $5{,}797\\text{ A}$",
        "$25\\text{ MVA}$ and $209\\text{ A}$",
        "$400\\text{ MVA}$ and $1{,}932\\text{ A}$"
      ],
      "answerIndex": 0,
      "solution": "Short-circuit capacity (3-phase fault MVA): $$\\text{MVA}_{\\text{sc}} = \\frac{\\text{MVA}_{\\text{base}}}{|X_1|} = \\frac{100}{0.25} = \\mathbf{400\\text{ MVA}}.$$ Symmetrical 3-phase fault current: $$I_{f,3\\phi} = \\frac{\\text{MVA}_{\\text{sc}}}{\\sqrt{3}\\,V_{LL}} = \\frac{400\\times 10^6}{\\sqrt{3}(69{,}000)} \\approx \\mathbf{3{,}347\\text{ A}}\\;(3.347\\text{ kA}).$$",
      "calculatorTip": "Cross-check via base current: $I_{\\text{base}} = 100\\times 10^6/(\\sqrt{3}\\times 69{,}000) = 836.74\\text{ A}$; $I_{f,\\text{pu}} = 1/0.25 = 4\\text{ pu} \\implies 4(836.74) = 3{,}347\\text{ A}$!",
      "trap": "Forgetting $\\sqrt{3}$ in $400\\text{ MVA} / (\\sqrt{3} \\times 69\\text{ kV})$ gives the trap value **$5{,}797\\text{ A}$** (Choice B)!"
    },
    {
      "id": "ee89-22",
      "number": 22,
      "subtopic": "Fault Calculations & Short-Circuit MVA",
      "category": "Computation",
      "twistType": "SLG > 3-Phase Fault",
      "sourceTag": "Power Systems Core · SLG Fault",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Fault Calculations & Short-Circuit MVA"
      ],
      "prompt": "A solidly grounded generator bus has per-unit sequence reactances $X_1 = 0.18\\text{ pu}$, $X_2 = 0.18\\text{ pu}$, and $X_0 = 0.09\\text{ pu}$ (pre-fault voltage $E_a = 1.0\\text{ pu}$, bolted fault $Z_f = 0$). Compute the **single line-to-ground (SLG) fault current** in per-unit and compare it to a bolted 3-phase fault.",
      "choices": [
        "$2.222\\text{ pu}$ (smaller than the $5.556\\text{ pu}$ 3-phase fault)",
        "$6.667\\text{ pu}$ (exceeds the $5.556\\text{ pu}$ 3-phase fault!)",
        "$4.811\\text{ pu}$ ($86.6\\%$ of the 3-phase fault)",
        "$5.556\\text{ pu}$ (identical to the 3-phase fault)"
      ],
      "answerIndex": 1,
      "solution": "For a bolted SLG fault, all three sequence networks sit in **series**: $$|I_{a1}| = \\frac{E_a}{X_1 + X_2 + X_0} = \\frac{1.0}{0.18 + 0.18 + 0.09} = \\frac{1.0}{0.45} = 2.222\\text{ pu}.$$ Total SLG fault current is three times $I_{a1}$: $$|I_{f,\\text{SLG}}| = 3(2.222) = \\mathbf{6.667\\text{ pu}}.$$ Meanwhile, a 3-phase bolted fault is only $|I_{f,3\\phi}| = 1.0 / 0.18 = 5.556\\text{ pu}$—proving that whenever $X_0 < X_1$ (with $X_2 = X_1$), an **SLG fault is MORE severe than a 3-phase fault**!",
      "calculatorTip": "Always multiply $I_{a1}$ by **3** for SLG fault current—Choice A (`2.222 pu`) is only $I_{a1}$, NOT total fault current!",
      "trap": "Never assume a 3-phase fault is automatically the largest fault on a bus—near solidly grounded generators ($X_0 < X_1$), SLG faults beat 3-phase faults!"
    },
    {
      "id": "ee89-23",
      "number": 23,
      "subtopic": "Fault Calculations & Short-Circuit MVA",
      "category": "Computation",
      "twistType": "LL Fault Z0 Distractor",
      "sourceTag": "Power Systems Core · LL Fault",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Fault Calculations & Short-Circuit MVA"
      ],
      "prompt": "At a bus with $X_1 = 0.20\\text{ pu}$, $X_2 = 0.20\\text{ pu}$, and $X_0 = 0.05\\text{ pu}$ ($E_a = 1.0\\text{ pu}$), a bolted **line-to-line (LL) fault** occurs between Phases $b$ and $c$. What is the magnitude of the fault current in per-unit?",
      "choices": [
        "$2.500\\text{ pu}$",
        "$6.667\\text{ pu}$",
        "$4.330\\text{ pu}$",
        "$3.849\\text{ pu}$"
      ],
      "answerIndex": 2,
      "solution": "A line-to-line fault does **NOT** involve ground, so zero-sequence reactance $X_0 = 0.05\\text{ pu}$ is completely unused ($I_{a0} = 0$). Positive-sequence current: $|I_{a1}| = \\frac{E_a}{X_1 + X_2} = \\frac{1.0}{0.20 + 0.20} = 2.500\\text{ pu}$. Faulted phase current magnitude: $$|I_{f,\\text{LL}}| = \\sqrt{3}\\,|I_{a1}| = \\sqrt{3}(2.500) \\approx \\mathbf{4.330\\text{ pu}}.$$ (Shortcut: whenever $X_1 = X_2$, $|I_{f,\\text{LL}}| = 0.866\\,|I_{f,3\\phi}| = 0.866 \\times 5.0 = 4.330\\text{ pu}$.)",
      "calculatorTip": "Verify instantly: $3\\phi$ fault $= 1/0.20 = 5.0\\text{ pu}$; LL fault $= (\\sqrt{3}/2)(5.0) = 4.330\\text{ pu}$!",
      "trap": "Two traps here: (1) adding $X_0$ into the denominator gives $3.849\\text{ pu}$ (Choice D); (2) forgetting $\\times\\sqrt{3}$ stops at $2.500\\text{ pu}$ (Choice A)!"
    },
    {
      "id": "ee89-24",
      "number": 24,
      "subtopic": "Fault Calculations & Short-Circuit MVA",
      "category": "Computation",
      "twistType": "MVA Method",
      "sourceTag": "Power Systems Core · MVA Method",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Fault Calculations & Short-Circuit MVA"
      ],
      "prompt": "Two parallel generators—$G_1$ ($40\\text{ MVA}$, $X'' = 10\\%$) and $G_2$ ($60\\text{ MVA}$, $X'' = 15\\%$)—feed a single series step-up transformer ($80\\text{ MVA}$, $X = 8\\%$). Using the **short-circuit MVA method**, find the 3-phase fault MVA at the high-voltage output terminals of the transformer.",
      "choices": [
        "$1{,}800.0\\text{ MVA}$",
        "$222.22\\text{ MVA}$",
        "$800.00\\text{ MVA}$",
        "$444.44\\text{ MVA}$"
      ],
      "answerIndex": 3,
      "solution": "Convert each element into its own individual fault MVA ($\\text{MVA}_{\\text{rated}} / X_{\\text{pu}}$): $\\text{MVA}_{G1} = 40 / 0.10 = 400\\text{ MVA}$; $\\text{MVA}_{G2} = 60 / 0.15 = 400\\text{ MVA}$; $\\text{MVA}_{T} = 80 / 0.08 = 1{,}000\\text{ MVA}$. Combine the two **parallel** generators by direct addition: $\\text{MVA}_{\\text{gen}} = 400 + 400 = 800\\text{ MVA}$. Combine $\\text{MVA}_{\\text{gen}}$ in **series** with the transformer using product-over-sum: $$\\text{MVA}_{\\text{sc}} = \\frac{800 \\times 1{,}000}{800 + 1{,}000} = \\frac{800{,}000}{1{,}800} \\approx \\mathbf{444.44\\text{ MVA}}.$$",
      "calculatorTip": "Remember the MVA Method reversal: **Parallel paths ADD**, while **Series paths use product-over-sum** ($M_1 M_2 / (M_1 + M_2)$)!",
      "trap": "Adding the transformer in series ($800 + 1{,}000 = 1{,}800\\text{ MVA}$, Choice A) violates the fact that adding series impedance MUST **reduce** the fault level!"
    },
    {
      "id": "ee89-25",
      "number": 25,
      "subtopic": "Fault Calculations & Short-Circuit MVA",
      "category": "Concept / Tiebreaker",
      "twistType": "Sequence Network Rules",
      "sourceTag": "Power Systems Core · DLG & Grounding",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Fault Calculations & Short-Circuit MVA"
      ],
      "prompt": "How are the positive-, negative-, and zero-sequence networks connected for a **Double Line-to-Ground (DLG)** fault, and how does a generator neutral grounding impedance $Z_n$ appear in the zero-sequence network?",
      "choices": [
        "All three networks in **parallel**; $Z_n$ appears as **$3 Z_n$** in the zero-sequence network.",
        "All three networks in **series**; $Z_n$ appears as **$Z_n$** in the zero-sequence network.",
        "Positive and negative in **parallel** with zero open; $Z_n$ appears as **$3 Z_n$**.",
        "All three networks in **parallel**; $Z_n$ appears as **$Z_n / 3$** in the zero-sequence network."
      ],
      "answerIndex": 0,
      "solution": "For a **Double Line-to-Ground (DLG)** fault, the sequence voltages at the fault are equal ($V_{a1} = V_{a2} = V_{a0}$ when $Z_f = 0$), which means all three sequence networks connect in **parallel**. Because all three phases' zero-sequence currents flow together through the single neutral path ($I_n = 3 I_{a0}$), the voltage drop across $Z_n$ is $I_n Z_n = I_{a0}(3 Z_n)$—so $Z_n$ ALWAYS enters the zero-sequence network as **$3 Z_n$**!",
      "calculatorTip": "Lock the 3 fault topologies: **SLG = Series**, **LL = Pos + Neg only**, **DLG = All 3 Parallel**; and neutral/ground impedance ALWAYS scales by **$3\\times$**!",
      "trap": "Confusing DLG (parallel) with SLG (series), or forgetting the **$3\\times$** multiplier on $Z_n$ (or $Z_f$), costs easy conceptual points!"
    },
    {
      "id": "ee89-26",
      "number": 26,
      "subtopic": "Circuit Breakers, CT/PT & Protection",
      "category": "Computation",
      "twistType": "CB Duty Multipliers",
      "sourceTag": "Switchgear Core · CB Ratings",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Circuit Breakers, CT/PT & Protection"
      ],
      "prompt": "A 3-phase circuit breaker protects a $69\\text{ kV}$ substation bus where the bolted 3-phase fault level is $1{,}500\\text{ MVA}$. Estimate its required **symmetrical interrupting current**, **asymmetrical momentary RMS current ($1.6\\times$)**, and **peak making current ($\\sqrt{2}\\times 1.8\\times$)**.",
      "choices": [
        "$21.74\\text{ kA},\\; 34.78\\text{ kA},\\; 55.34\\text{ kA}$",
        "$12.55\\text{ kA},\\; 20.08\\text{ kA},\\; 31.95\\text{ kA}$",
        "$12.55\\text{ kA},\\; 31.95\\text{ kA},\\; 20.08\\text{ kA}$",
        "$12.55\\text{ kA},\\; 17.75\\text{ kA},\\; 22.59\\text{ kA}$"
      ],
      "answerIndex": 1,
      "solution": "Symmetrical RMS interrupting current: $$I_{\\text{sym}} = \\frac{1{,}500}{\\sqrt{3} \\times 69} = \\mathbf{12.55\\text{ kA}_{\\text{rms}}}.$$ Asymmetrical RMS momentary (close-and-latch) duty: $$I_{\\text{mom}} = 1.6 \\times 12.5508 \\approx \\mathbf{20.08\\text{ kA}_{\\text{rms}}}.$$ Peak making capacity: $$I_{\\text{making}} = \\sqrt{2} \\times 1.8 \\times 12.5508 \\approx \\mathbf{31.95\\text{ kA}_{\\text{peak}}}.$$",
      "calculatorTip": "Compute $I_{\\text{sym}}$ first (`1500 / (sqrt(3)*69) = 12.5508`), keep the exact unrounded answer in `ANS`, then multiply by `1.6` and `sqrt(2)*1.8`!",
      "trap": "Choice C swaps momentary (`1.6x` RMS) and making (`2.55x` peak); Choice A forgets $\\sqrt{3}$ in $I_{\\text{sym}}$!"
    },
    {
      "id": "ee89-27",
      "number": 27,
      "subtopic": "Circuit Breakers, CT/PT & Protection",
      "category": "Computation",
      "twistType": "CT/PT Scaling & Safety",
      "sourceTag": "Excel EE 09 · ETDS 2 Q19",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Circuit Breakers, CT/PT & Protection"
      ],
      "prompt": "A single-phase wattmeter connected through a `600:5` Current Transformer (CT) and a `13,800:115` Potential Transformer (PT) reads $250\\text{ W}$. What is the actual line power, and what MUST you do to the **CT secondary** before removing the wattmeter while the line stays energized?",
      "choices": [
        "$3.60\\text{ MW}$; open-circuit the CT secondary first to stop current flow.",
        "$30.0\\text{ kW}$; short-circuit the CT secondary first before disconnecting the meter.",
        "$3.60\\text{ MW}$; short-circuit the CT secondary first before disconnecting the meter.",
        "$360\\text{ kW}$; short-circuit both the CT and PT secondaries before disconnecting."
      ],
      "answerIndex": 2,
      "solution": "Find both instrument ratios: $\\text{CTR} = 600/5 = 120$ and $\\text{PTR} = 13{,}800/115 = 120$. Actual power multiplies by **both** ratios: $$P_{\\text{line}} = (\\text{CTR})(\\text{PTR})\\,P_{\\text{meter}} = (120)(120)(250\\text{ W}) = 3{,}600{,}000\\text{ W} = \\mathbf{3.60\\text{ MW}}.$$ **CRITICAL SAFETY RULE:** Always **short-circuit an energized CT secondary** before opening the meter loop—leaving a CT open saturates its iron core and creates **lethal kV spikes**! (Never short a PT!)",
      "calculatorTip": "Easy sanity check: `120 * 120 = 14,400`, times `250 W` = `3.6 MW`.",
      "trap": "NEVER short-circuit a PT (Choice D blows fuses/explodes!) and NEVER open-circuit an energized CT (Choice A induces deadly high voltage)!"
    },
    {
      "id": "ee89-28",
      "number": 28,
      "subtopic": "Circuit Breakers, CT/PT & Protection",
      "category": "Computation",
      "twistType": "Relay PSM Calculation",
      "sourceTag": "Protective Relaying Core",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Circuit Breakers, CT/PT & Protection"
      ],
      "prompt": "An inverse-time overcurrent relay (`IEEE 51`) is fed by a `500:5` CT and set at a `150%` current plug setting. If a $3{,}000\\text{ A}$ primary short circuit occurs on the feeder, what is the relay's **Plug Setting Multiplier (PSM)**?",
      "choices": [
        "$\\text{PSM} = 6.0$",
        "$\\text{PSM} = 2.0$",
        "$\\text{PSM} = 40.0$",
        "$\\text{PSM} = 4.0$"
      ],
      "answerIndex": 3,
      "solution": "CT ratio is $\\text{CTR} = 500/5 = 100$. Secondary fault current reaching the relay: $I_{\\text{fault,sec}} = 3{,}000 / 100 = 30.0\\text{ A}$. Relay pickup tap setting (on `5 A` secondary): $I_{\\text{tap}} = 5\\text{ A} \\times 1.50 = 7.5\\text{ A}$. Plug Setting Multiplier: $$\\text{PSM} = \\frac{I_{\\text{fault,sec}}}{I_{\\text{tap}}} = \\frac{30.0}{7.5} = \\mathbf{4.0}.$$",
      "calculatorTip": "Equivalently on the primary side: primary pickup $= 500 \\times 1.50 = 750\\text{ A}$, and $3{,}000 / 750 = 4.0$—instant cross-check!",
      "trap": "Forgetting the `150%` tap setting divides $30\\text{ A}$ by $5\\text{ A}$ and yields the distractor **$6.0$** (Choice A)!"
    },
    {
      "id": "ee89-29",
      "number": 29,
      "subtopic": "Circuit Breakers, CT/PT & Protection",
      "category": "Concept / Tiebreaker",
      "twistType": "IEEE Device Numbers",
      "sourceTag": "Excel EE 09 · ETDS 2 Q20 + IEEE C37.2",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Circuit Breakers, CT/PT & Protection"
      ],
      "prompt": "Which pairing of **IEEE / ANSI Standard Device Function Numbers** is **100% accurate**?",
      "choices": [
        "`21` = Distance Relay; `50/51` = Overcurrent Relays; `67` = Directional Overcurrent; `87` = Differential Relay",
        "`21` = Overvoltage Relay; `52` = Differential Relay; `79` = Lockout Relay; `86` = Auto-Recloser",
        "`25` = Undervoltage Relay; `32` = Distance Relay; `51` = AC Circuit Breaker; `87` = Thermal Relay",
        "`27` = Reverse Power Relay; `49` = Synchronizing Check; `59` = Ground Fault; `67` = Lockout Relay"
      ],
      "answerIndex": 0,
      "solution": "Choice A matches the exact IEEE C37.2 codes: **`21`** = Distance (impedance/mho) relay, **`50`** = Instantaneous overcurrent, **`51`** = AC Time overcurrent, **`67`** = AC Directional overcurrent, and **`87`** = Differential relay. For quick review of the other high-yield codes: **`25`** = Synchro-check, **`27`** = Undervoltage, **`32`** = Directional/Reverse Power, **`46`** = Negative-sequence/phase-balance, **`49`** = Thermal, **`52`** = AC Circuit Breaker, **`59`** = Overvoltage, **`64`** = Ground detector, **`79`** = AC Auto-Recloser, **`86`** = Lockout!",
      "calculatorTip": "Zero calculation needed—memorize the core 15 IEEE codes (`21, 25, 27, 32, 46, 49, 50, 51, 52, 59, 64, 67, 79, 86, 87`) for instant 5-second board points!",
      "trap": "Students frequently swap **`79` (Auto-Recloser)** with **`86` (Lockout)**, or **`27` (Undervoltage)** with **`59` (Overvoltage)**—keep `27 < 59` in order of voltage level!"
    },
    {
      "id": "ee89-30",
      "number": 30,
      "subtopic": "Circuit Breakers, CT/PT & Protection",
      "category": "Concept / Tiebreaker",
      "twistType": "Apparatus & Breaker Trivia",
      "sourceTag": "Excel EE 08 App 2 Q22–24 & ETDS 2 Q22–25",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Circuit Breakers, CT/PT & Protection"
      ],
      "prompt": "Which statement regarding power transformer protection and high-voltage AC circuit breakers is **INCORRECT**?",
      "choices": [
        "A Buchholz relay is a gas- and oil-actuated relay protecting oil-immersed transformers with a conservator tank against internal faults.",
        "In a circuit breaker, **total clearing time** is measured from the instant of the fault to the final extinction of the arc.",
        "Compressed air used in an air-blast circuit breaker must be **free from moisture** to preserve dielectric strength.",
        "A Merz-Price differential protection scheme can ONLY be installed on overhead transmission lines and cannot protect alternators."
      ],
      "answerIndex": 3,
      "solution": "**Merz-Price circulating-current protection (`IEEE 87`)** is famously designed for **alternators (synchronous generators)** and **power transformers**—making Choice D clearly false! All three remaining statements match Excel EE 08–09 facts directly: Buchholz relays detect internal gas/oil surges on conservator transformers, total clearing time spans fault inception to arc extinction, and air-blast breakers require dry moisture-free air (and HV AC breakers carry a classic `3 s` rated short-circuit current duration).",
      "calculatorTip": "Review the 3 breaker time definitions from Excel ETDS 2: fault $\\to$ trip coil = **protection time**; fault $\\to$ arc extinction = **total clearing time**; fault/open $\\to$ automatic re-closure = **reclosing time**.",
      "trap": "Excel EE 08 Apparatus 2 Q23 directly asks what Merz-Price protection suits best—the key answer is **Alternators** (and transformers), NOT long transmission lines!"
    }
  ]
});
