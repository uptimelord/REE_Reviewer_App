window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "overhaul_ee_power_machines_emag",
  "title": "EE Core Mastery: Power Systems, Plants, Machines & Electromagnetism",
  "shortTitle": "EE Power, Plants, Machines & Emag",
  "subject": "EE Professional Subjects",
  "weekTag": "Overhaul · EE Core Deepening",
  "recommendedMinutes": 90,
  "description": "60 Python-verified REE board items (36 concept/equipment-ID/what-if + 24 computation) closing the Electromagnetism and PRC Topic J (Power Plants, Distribution & Substation Design) coverage gaps while deepening Power System Analysis, Protection, Machines, and Circuits judgment.",
  "codes": {
    "Engineering Electromagnetism 1": "EE 01",
    "DC Machines, Transformers & AC Machinery": "EE 06–07",
    "Apparatus, Protection & ETDS": "EE 08–09"
  },
  "questions": [
    {
      "id": "oeepm-01",
      "number": 1,
      "subtopic": "Electrostatics, Dielectrics & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Gauss's Law & External Field",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics, Dielectrics & Capacitance"
      ],
      "prompt": "A closed spherical Gaussian surface in air encloses zero net free charge ($Q_{\\text{enc}} = 0$), while a strong $+50\\,\\mu\\text{C}$ point charge sits just outside the sphere. What can you conclude about the total outward electric flux $\\Psi$ and the electric field $\\mathbf{E}$ on the sphere's surface?",
      "choices": [
        "Total outward flux is zero, and $\\mathbf{E}$ must also be zero on the sphere.",
        "Total outward flux is nonzero on the far side, while $\\mathbf{E}$ vanishes on the near hemisphere.",
        "Total outward flux equals $+50\\,\\mu\\text{C}$, and $\\mathbf{E}$ points radially outward everywhere.",
        "Total outward flux is zero, while $\\mathbf{E}$ stays nonzero because entering flux equals leaving flux."
      ],
      "answerIndex": 3,
      "solution": "By Gauss's Law, $\\Psi = \\oint_S \\mathbf{D}\\cdot d\\mathbf{S} = Q_{\\text{enc}} = 0$, so the **net** outward electric flux across the closed surface is zero. However, the external $+50\\,\\mu\\text{C}$ charge creates a real field $\\mathbf{E}$ piercing through the sphere—every flux line entering one side exits the opposite side, so $\\mathbf{E} \\neq \\mathbf{0}$ locally. Choice A wrongly assumes zero integral implies zero integrand; Choice C mistakenly counts an external charge inside $Q_{\\text{enc}}$; Choice B invents an unphysical hemisphere shielding effect in empty air.",
      "calculatorTip": "Gauss's Law links **net closed-surface flux** strictly to $Q_{\\text{enc}}$, whereas local $\\mathbf{E}$ on $S$ is the superposition of ALL charges (inside and outside).",
      "trap": "Zero enclosed charge guarantees $\\oint \\mathbf{D}\\cdot d\\mathbf{S} = 0$, NEVER $\\mathbf{E} = \\mathbf{0}$ everywhere on the surface."
    },
    {
      "id": "oeepm-02",
      "number": 2,
      "subtopic": "Electrostatics, Dielectrics & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Dielectric Removal (Fixed Q vs V)",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics, Dielectrics & Capacitance"
      ],
      "prompt": "A parallel-plate capacitor filled with mica ($\\varepsilon_r = 6$) is charged to $100\\text{ V}$, and the DC source is then **disconnected**. If the mica slab is pulled completely out leaving air ($\\varepsilon_r = 1$) between the fixed plates, what happens to plate voltage $V$, capacitance $C$, and stored energy $W$?",
      "choices": [
        "$C$ drops to $1/6$, plate voltage $V$ drops to $16.7\\text{ V}$, and stored energy $W$ stays unchanged.",
        "$C$ drops to $1/6$, plate voltage $V$ stays at $100\\text{ V}$, and stored energy $W$ drops to $1/6$.",
        "$C$ drops to $1/6$, plate voltage $V$ rises $6\\times$ to $600\\text{ V}$, and stored energy $W$ increases $6\\times$.",
        "$C$ increases $6\\times$, plate voltage $V$ drops to $16.7\\text{ V}$, and stored energy $W$ drops to $1/6$."
      ],
      "answerIndex": 2,
      "solution": "Because the DC source is **disconnected**, plate charge $Q$ stays constant. Removing the $\\varepsilon_r = 6$ dielectric reduces capacitance to $C' = C/6$. With $Q$ fixed, voltage climbs $V' = Q/C' = 6V = 600\\text{ V}$ and stored energy climbs $W' = Q^2/(2C') = 6W$ (supplied by the mechanical pulling work against electrostatic attraction). Choice B describes constant-$V$ (battery still connected); Choice D reverses the change in $C$; Choice A violates $Q = CV$ and energy conservation.",
      "calculatorTip": "Always check source state first: **disconnected = fixed $Q$** (use $V = Q/C$ and $W = Q^2/(2C)$); **connected = fixed $V$** (use $W = \\frac{1}{2}CV^2$).",
      "trap": "Pulling a dielectric out of an isolated charged capacitor does positive mechanical work, which increases both $V$ and stored energy $W$."
    },
    {
      "id": "oeepm-03",
      "number": 3,
      "subtopic": "Electrostatics, Dielectrics & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Dielectric Void Partial Discharge",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics, Dielectrics & Capacitance"
      ],
      "prompt": "A thin flat air pocket ($\\varepsilon_r = 1$, breakdown strength $3\\text{ kV/mm}$) is trapped parallel to the conductor layers inside solid XLPE cable insulation ($\\varepsilon_r = 2.5$, breakdown strength $20\\text{ kV/mm}$). Across the charge-free XLPE–air interface, why does the air void suffer partial discharge long before the solid insulation breaks down?",
      "choices": [
        "Normal $D_n$ is continuous, pushing $E_n$ in air $2.5\\times$ higher while air also has lower breakdown strength.",
        "Free electrons inside XLPE short-circuit the boundary, forcing full voltage across the air gap.",
        "Normal electric field $E_n$ stays equal across both sides, so the void sees the same field as XLPE.",
        "Tangential flux density $D_t$ is continuous, cutting stress in the air pocket to $40\\%$ of XLPE."
      ],
      "answerIndex": 0,
      "solution": "At a charge-free dielectric boundary, normal electric flux density is continuous ($D_{n,\\text{air}} = D_{n,\\text{XLPE}}$), which forces $\\varepsilon_0(1)E_{\\text{air}} = \\varepsilon_0(2.5)E_{\\text{XLPE}} \\implies E_{\\text{air}} = 2.5 E_{\\text{XLPE}}$. That $2.5\\times$ field concentration lands directly on air, whose breakdown strength ($3\\text{ kV/mm}$) is far weaker than XLPE ($20\\text{ kV/mm}$), triggering partial discharge. Choice C confuses $E_t$ continuity with $E_n$; Choice D confuses $D_t$ (not continuous) and flips the ratio; Choice B wrongly treats XLPE insulation as a conductor.",
      "calculatorTip": "Continuous across a charge-free interface: **$E_t$** and **$D_n$**. Lower-$\\varepsilon_r$ layers always carry proportionally higher normal field $E_n$.",
      "trap": "Never assume normal $E$ is continuous across different dielectrics—the lower-$\\varepsilon_r$ gap takes the heavier electric stress."
    },
    {
      "id": "oeepm-04",
      "number": 4,
      "subtopic": "Electrostatics, Dielectrics & Capacitance",
      "category": "Computation",
      "twistType": "Series Layered Dielectrics",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics, Dielectrics & Capacitance"
      ],
      "prompt": "A parallel-plate capacitor ($A = 0.05\\text{ m}^2$) is filled with two flat dielectric layers stacked in series across $600\\text{ V}$: Layer 1 has thickness $2\\text{ mm}$ and $\\varepsilon_{r1} = 2.0$, and Layer 2 has thickness $3\\text{ mm}$ and $\\varepsilon_{r2} = 6.0$. Calculate the total capacitance $C_{\\text{tot}}$ and the voltage $V_1$ across Layer 1.",
      "choices": [
        "$C_{\\text{tot}} = 1{,}328.1\\text{ pF},\\; V_1 = 240.0\\text{ V}$",
        "$C_{\\text{tot}} = 590.3\\text{ pF},\\; V_1 = 400.0\\text{ V}$",
        "$C_{\\text{tot}} = 295.1\\text{ pF},\\; V_1 = 400.0\\text{ V}$",
        "$C_{\\text{tot}} = 295.1\\text{ pF},\\; V_1 = 200.0\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "Treat stacked dielectric layers as two series capacitors: $C_1 = \\varepsilon_0(2.0)(0.05)/0.002 = 442.7\\text{ pF}$ and $C_2 = \\varepsilon_0(6.0)(0.05)/0.003 = 885.4\\text{ pF}$. In series, $C_{\\text{tot}} = C_1 C_2/(C_1 + C_2) = (442.7)(885.4)/1{,}328.1 = 295.1\\text{ pF}$. Because series capacitors share equal charge $Q$, voltage divides **inversely** with capacitance: $V_1 = 600 \\times C_2/(C_1+C_2) = 600(2/3) = 400.0\\text{ V}$. Choice D splits voltage directly instead of inversely (giving $V_2$); Choice A adds $C_1+C_2$ as if in parallel; Choice B doubles $C_{\\text{tot}}$.",
      "calculatorTip": "Series capacitive voltage divider puts the **opposite** capacitance in the numerator: $V_1 = V_{\\text{tot}}\\frac{C_2}{C_1 + C_2}$.",
      "trap": "The smaller-capacitance (lower-$\\varepsilon_r$) layer always takes the **larger** voltage drop—confirm $V_1 = 400\\text{ V} > V_2 = 200\\text{ V}$."
    },
    {
      "id": "oeepm-05",
      "number": 5,
      "subtopic": "Electrostatics, Dielectrics & Capacitance",
      "category": "Computation",
      "twistType": "Coaxial Cable Peak Stress",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics, Dielectrics & Capacitance"
      ],
      "prompt": "A single-core coaxial power cable has inner conductor radius $a = 4.0\\text{ mm}$ and outer sheath inner radius $b = 16.0\\text{ mm}$, operating at $12\\text{ kV}$ between core and sheath. Find the **maximum electric field stress** $E_{\\max}$ inside the insulation (and where it occurs).",
      "choices": [
        "$4.98\\text{ kV/mm}$, at the inner conductor surface ($r = a$)",
        "$0.54\\text{ kV/mm}$, at the outer sheath surface ($r = b$)",
        "$2.16\\text{ kV/mm}$, at the inner conductor surface ($r = a$)",
        "$1.00\\text{ kV/mm}$, uniform throughout the insulation"
      ],
      "answerIndex": 2,
      "solution": "In coaxial geometry, radial electric field varies as $E(r) = \\frac{V}{r\\ln(b/a)}$, so stress peaks right at the **inner conductor surface ($r = a$)** where radius is smallest: $$E_{\\max} = \\frac{12\\text{ kV}}{(4.0\\text{ mm})\\ln(16/4)} = \\frac{12}{4\\ln 4} = \\frac{3}{1.3863} \\approx 2.164\\text{ kV/mm}.$$ Choice D computes average uniform stress $V/(b-a) = 12/12 = 1.00\\text{ kV/mm}$; Choice B evaluates at the outer sheath ($r = b$); Choice A mistakenly uses base-10 $\\log_{10}(4)$ instead of natural log $\\ln(4)$.",
      "calculatorTip": "Key `12 / (4 * ln(16/4)) = 2.164 kV/mm` (with $V$ in kV and $a$ in mm, result is directly in kV/mm).",
      "trap": "Using $\\log_{10}$ instead of $\\ln$ inflates stress by $\\ln(10) = 2.303\\times$ (Choice A)."
    },
    {
      "id": "oeepm-06",
      "number": 6,
      "subtopic": "Magnetostatics, Magnetic Circuits & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Air-Gap Widening What-If",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics, Magnetic Circuits & Core Losses"
      ],
      "prompt": "A DC coil with fixed turns $N$ and constant current $I$ excites a closed silicon-steel core ($\\mu_r = 2{,}000$) containing a $0.5\\text{ mm}$ air gap. If a technician widens the air gap to $1.5\\text{ mm}$ while keeping $NI$ constant (neglecting fringing and saturation), what happens to total flux $\\Phi$, core field intensity $H_{\\text{core}}$, and where most magnetic energy is stored?",
      "choices": [
        "Flux $\\Phi$ drops sharply, $H_{\\text{core}}$ drops, and most magnetic energy resides in the air gap.",
        "Flux $\\Phi$ drops slightly by less than $1\\%$, because the steel path is much longer than the $1.5\\text{ mm}$ gap.",
        "Flux $\\Phi$ increases sharply, $H_{\\text{core}}$ rises, and most magnetic energy sits inside the steel core.",
        "Flux $\\Phi$ stays constant because $NI$ is fixed, while $H_{\\text{gap}}$ triples inside the wider air gap."
      ],
      "answerIndex": 0,
      "solution": "Because air has $\\mu_r = 1$ versus steel $\\mu_r = 2{,}000$, even a millimeter air gap dominates total circuit reluctance $\\mathcal{R}_{\\text{tot}} = \\mathcal{R}_c + \\mathcal{R}_g$. Tripling gap length triples $\\mathcal{R}_g$, raising $\\mathcal{R}_{\\text{tot}}$ sharply and **dropping flux $\\Phi = NI/\\mathcal{R}_{\\text{tot}}$** (and therefore dropping $B = \\Phi/A$ and $H_{\\text{core}} = B/(\\mu_0\\mu_r)$). Since energy density $w_m = B^2/(2\\mu_0\\mu_r)$ is $2{,}000\\times$ denser in air than in steel at the same $B$, most magnetic energy sits inside the **air gap**. Choice C reverses reluctance behavior; Choice D ignores $\\mathcal{R}_{\\text{tot}}$ rising; Choice B ignores the huge $\\mu_r = 2{,}000$ contrast.",
      "calculatorTip": "Think of air gap reluctance as a giant series resistor: widening the gap cuts magnetic 'current' $\\Phi$ and stores most $\\frac{1}{2}LI^2$ energy in the gap.",
      "trap": "Physical length alone misleads—multiply steel length by $1/\\mu_r$ before comparing it to an air gap."
    },
    {
      "id": "oeepm-07",
      "number": 7,
      "subtopic": "Magnetostatics, Magnetic Circuits & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Constant-Voltage Frequency Drop",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics, Magnetic Circuits & Core Losses"
      ],
      "prompt": "A $60\\text{ Hz}$ laminated silicon-steel transformer core is energized on a $50\\text{ Hz}$ supply at the **exact same rated RMS voltage** (neglecting winding drop and saturation). Compared with $60\\text{ Hz}$ operation, how do peak flux density $B_{\\max}$, eddy-current loss $P_e$, and hysteresis loss $P_h$ change?",
      "choices": [
        "$B_{\\max}$ rises by $20\\%$, $P_e$ climbs by $44\\%$, and $P_h$ drops by $16.7\\%$.",
        "$B_{\\max}$ rises $20\\%$, $P_e$ stays unchanged, and $P_h$ rises about $11.6\\%$.",
        "$B_{\\max}$ stays fixed, $P_e$ drops by $30.6\\%$, and $P_h$ drops by $16.7\\%$.",
        "$B_{\\max}$ drops by $16.7\\%$, $P_e$ drops by $30.6\\%$, and $P_h$ stays unchanged."
      ],
      "answerIndex": 1,
      "solution": "From $E = 4.44 f N B_{\\max} A_c$, holding $V$ constant forces $B_{\\max} \\propto V/f$. Dropping $60\\text{ Hz} \\to 50\\text{ Hz}$ raises $B_{\\max}$ by $60/50 = 1.20$ ($+20\\%$). Substituting $B_{\\max} \\propto 1/f$ gives $P_e \\propto f^2 B_{\\max}^2 \\propto V^2$ (**unchanged**) and $P_h \\propto f B_{\\max}^{1.6} \\propto f^{-0.6}$, which climbs by $(60/50)^{0.6} = 1.116$ ($+11.6\\%$). Choice C applies fixed-$B_{\\max}$ scaling (which would require lowering voltage to $50/60$ of rated); Choice D inverts $B_{\\max} \\propto V/f$; Choice A forgets the $f^2$ cancellation in $P_e$.",
      "calculatorTip": "Check whether the prompt holds **$V$ constant** ($B_m \\propto 1/f \\implies P_e \\text{ const}, P_h \\propto f^{-0.6}$) or **$B_m$ constant** ($P_h \\propto f, P_e \\propto f^2$).",
      "trap": "Running a 60 Hz transformer at 50 Hz on full voltage raises BOTH flux density and total core loss—never assume lower frequency means lower core heat!"
    },
    {
      "id": "oeepm-08",
      "number": 8,
      "subtopic": "Magnetostatics, Magnetic Circuits & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Curie Temp & Ferrite Cores",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics, Magnetic Circuits & Core Losses"
      ],
      "prompt": "Why do switch-mode power supply transformers operating at $100\\text{ kHz}$ use **ferrite ceramic cores** instead of laminated silicon steel, and what happens if any ferromagnetic core is heated above its **Curie temperature**?",
      "choices": [
        "Ferrites sustain much higher saturation flux density than silicon steel; above the Curie temperature, relative permeability $\\mu_r$ drops below $1$.",
        "Ferrites eliminate skin effect inside copper windings at high frequency; above the Curie temperature, a ferromagnetic core becomes superconducting.",
        "Ferrites have high resistivity that suppresses $f^2$ eddy currents; above Curie temperature, the core becomes paramagnetic.",
        "Ferrites offer higher electrical conductivity to boost flux density; above the Curie temperature, a ferromagnetic core becomes permanently magnetized."
      ],
      "answerIndex": 2,
      "solution": "Because eddy-current loss scales as $P_e \\propto f^2 / \\rho_{\\text{core}}$, even thin silicon-steel laminations overheat severely at $100\\text{ kHz}$. Ceramic **ferrites** combine useful permeability with ultra-high electrical resistivity, slashing eddy currents. Heating any ferromagnetic core past its **Curie temperature** breaks thermal domain alignment, dropping $\\mu_r$ close to $1$ (**paramagnetic**). Choice D reverses resistivity and Curie behavior; Choice B confuses core resistivity with copper skin effect and superconductivity; Choice A misstates saturation flux density (silicon steel saturates near `1.8–2.0 T` vs. ferrite `~0.3–0.5 T`) and confuses paramagnetic with diamagnetic.",
      "calculatorTip": "Core material ladder: **60 Hz** $\\to$ laminated silicon steel; **kHz–MHz** $\\to$ high-resistivity ceramic ferrite; **$T > T_C$** $\\to$ ferromagnetic becomes paramagnetic.",
      "trap": "Ferrites win at high frequency because of **high electrical resistivity** (low eddy loss), NOT because of higher saturation flux density."
    },
    {
      "id": "oeepm-09",
      "number": 9,
      "subtopic": "Magnetostatics, Magnetic Circuits & Core Losses",
      "category": "Computation",
      "twistType": "CGS Magnetic Circuit (Gilberts/Maxwells)",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics, Magnetic Circuits & Core Losses"
      ],
      "prompt": "A series magnetic circuit has a cast-steel ring ($l_c = 25\\text{ cm}$, $\\mu_r = 800$, $A = 4.0\\text{ cm}^2$) with a $0.20\\text{ cm}$ air gap ($\\mu_r = 1$, same area). A $400$-turn coil must establish a flux of $24{,}000\\text{ Maxwells}$ in the core. Using CGS magnetic equations, find the required coil current $I$.",
      "choices": [
        "$2.39\\text{ A}$",
        "$0.37\\text{ A}$",
        "$2.76\\text{ A}$",
        "$3.47\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "In CGS units, reluctance is $\\mathcal{R} = l_{\\text{cm}}/(\\mu_r A_{\\text{cm}^2})$ (no $\\mu_0$!). Steel reluctance: $\\mathcal{R}_c = 25/(800\\times 4) = 0.0078125\\text{ Gb/Mx}$. Air-gap reluctance: $\\mathcal{R}_g = 0.20/(1\\times 4) = 0.0500\\text{ Gb/Mx}$. Total MMF needed: $\\mathcal{F}_{\\text{CGS}} = \\Phi(\\mathcal{R}_c + \\mathcal{R}_g) = 24{,}000(0.0578125) = 1{,}387.5\\text{ Gb}$. Convert Gilberts to Ampere-turns ($\\mathcal{F}_{\\text{CGS}} = 0.4\\pi NI$): $$I = \\frac{1{,}387.5}{0.4\\pi(400)} \\approx 2.76\\text{ A}.$$ Choice D forgets $0.4\\pi$ ($1{,}387.5/400$); Choice A omits steel reluctance ($1{,}200/(0.4\\pi\\times 400)$); Choice B omits air-gap reluctance.",
      "calculatorTip": "Equivalently sum $H_c l_c + H_g l_g$ with $B = 24{,}000/4 = 6{,}000\\text{ G}$: $(6000/800)(25) + (6000)(0.20) = 187.5 + 1{,}200 = 1{,}387.5\\text{ Gb}$, then divide by $0.4\\pi N$.",
      "trap": "In CGS, $1\\text{ A-t} = 0.4\\pi\\text{ Gilberts}$—forgetting $0.4\\pi$ gives $3.47\\text{ A}$ (Choice D)."
    },
    {
      "id": "oeepm-10",
      "number": 10,
      "subtopic": "Magnetostatics, Magnetic Circuits & Core Losses",
      "category": "Computation",
      "twistType": "Separating Core Losses (Two Frequencies)",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics, Magnetic Circuits & Core Losses"
      ],
      "prompt": "At constant peak flux density $B_{\\max}$, an iron core has total no-load loss of $125\\text{ W}$ at $50\\text{ Hz}$ and $162\\text{ W}$ at $60\\text{ Hz}$. Predict its total core loss (hysteresis + eddy current) at $40\\text{ Hz}$ at the same $B_{\\max}$.",
      "choices": [
        "$80.0\\text{ W}$",
        "$88.0\\text{ W}$",
        "$100.0\\text{ W}$",
        "$92.0\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "At constant $B_{\\max}$, write $P = k_h f + k_e f^2$, so $P/f = k_h + k_e f$. Plugging both tests: $125/50 = 2.50 = k_h + 50 k_e$ and $162/60 = 2.70 = k_h + 60 k_e$. Subtracting gives $10 k_e = 0.20 \\implies k_e = 0.02\\text{ W/Hz}^2$ and $k_h = 2.50 - 50(0.02) = 1.50\\text{ W/Hz}$. At $40\\text{ Hz}$: $P_h = 1.50(40) = 60.0\\text{ W}$, $P_e = 0.02(40^2) = 32.0\\text{ W}$, total $= 92.0\\text{ W}$. Choice C scales linearly ($125 \\times 40/50 = 100\\text{ W}$); Choice B linearly extrapolates $125 - (162-125) = 88\\text{ W}$; Choice A scales purely as $f^2$ ($125 \\times (40/50)^2 = 80\\text{ W}$).",
      "calculatorTip": "Divide each reading by $f$ first (`125/50 = 2.5`, `162/60 = 2.7`): the slope $(2.7-2.5)/10 = 0.02$ is instantly $k_e$!",
      "trap": "Neither pure linear extrapolation ($88\\text{ W}$) nor pure $f^2$ scaling ($80\\text{ W}$) works when both $k_h f$ and $k_e f^2$ are present."
    },
    {
      "id": "oeepm-11",
      "number": 11,
      "subtopic": "Maxwell Equations, Boundaries & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Poynting Vector Energy Path",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Maxwell Equations, Boundaries & EM Waves"
      ],
      "prompt": "A steady DC source powers a resistive load over a long coaxial cable whose inner copper wire has nonzero resistance. Using the Poynting vector $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$, how does electromagnetic energy travel to the load and into the resistive inner wire?",
      "choices": [
        "Energy travels through the dielectric field toward the load, with a small radial flux entering the copper as $I^2R$ heat.",
        "Energy flows solely inside the copper core along electron drift, with zero Poynting flux in the gap.",
        "Energy flows backward from the load toward the source because electrons drift opposite to current.",
        "Energy travels strictly along the outer shield, while radial Poynting flux points out of the wire."
      ],
      "answerIndex": 0,
      "solution": "Inside the cable dielectric, radial $\\mathbf{E}$ crossed with azimuthal $\\mathbf{H}$ produces an axial Poynting vector $\\mathbf{S} = \\mathbf{E}\\times\\mathbf{H}$ pointing **from source to load through the field space**, delivering power $VI$. Right at the slightly resistive wire surface, axial $E_z = J/\\sigma$ crossed with azimuthal $H_\\phi$ points **radially inward into the copper**, exactly accounting for $I^2R$ Joule heat! Choice B misses field-borne power; Choice C reverses $\\mathbf{E}\\times\\mathbf{H}$ (reversing both charge sign and drift velocity keeps $\\mathbf{S}$ pointing source $\\to$ load); Choice D reverses the radial Joule-heating direction.",
      "calculatorTip": "Always check right-hand rule on $\\mathbf{E}\\times\\mathbf{H}$: radial $\\mathbf{E}$ + circular $\\mathbf{H}$ = axial load power; axial $E_z$ + circular $\\mathbf{H}$ = inward $I^2R$ wire heating.",
      "trap": "Conductors guide electromagnetic fields, while bulk electrical power flows through the dielectric space around them."
    },
    {
      "id": "oeepm-12",
      "number": 12,
      "subtopic": "Maxwell Equations, Boundaries & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Skin Depth Material & Frequency Shift",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Maxwell Equations, Boundaries & EM Waves"
      ],
      "prompt": "An AC busbar carries high-frequency current where skin depth $\\delta = 1/\\sqrt{\\pi f \\mu \\sigma}$ is much smaller than the bar thickness. If operating frequency is quadrupled ($4f$) while switching from copper to a non-magnetic alloy with **$1/4$ the conductivity** ($\\sigma/4$), how does skin depth $\\delta$ change?",
      "choices": [
        "Skin depth $\\delta$ quadruples because lower electrical conductivity pushes current strictly to the center.",
        "Skin depth $\\delta$ stays unchanged because $4f$ and $\\sigma/4$ cancel inside $f\\sigma$.",
        "Skin depth $\\delta$ drops in half because operating frequency alone controls skin penetration in metals.",
        "Skin depth $\\delta$ shrinks to $1/4$ because both higher frequency and lower conductivity reduce penetration."
      ],
      "answerIndex": 1,
      "solution": "Skin depth obeys $\\delta = 1/\\sqrt{\\pi f \\mu \\sigma}$. Replacing $f \\to 4f$ and $\\sigma \\to \\sigma/4$ leaves the product $(4f)(\\sigma/4) = f\\sigma$ **identical**, so $\\delta$ remains completely unchanged! Choice C ignores $\\sigma$ inside the radical; Choice A and Choice D misread the square root and inverse proportionality.",
      "calculatorTip": "Write ratios cleanly: $\\delta_2/\\delta_1 = \\sqrt{(f_1 \\mu_1 \\sigma_1)/(f_2 \\mu_2 \\sigma_2)} = \\sqrt{(1/4)(4)} = 1$.",
      "trap": "Higher conductivity ($\\sigma$) or permeability ($\\mu$) makes skin depth **shallower** (smaller $\\delta$), not deeper!"
    },
    {
      "id": "oeepm-13",
      "number": 13,
      "subtopic": "Maxwell Equations, Boundaries & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Displacement vs Conduction Current",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Maxwell Equations, Boundaries & EM Waves"
      ],
      "prompt": "A parallel-plate capacitor with a lossless dielectric is connected first to a $60\\text{ Hz}$ sinusoidal AC source and later to a steady DC battery (after all transients finish). Comparing the insulating gap between the plates in both steady states, which statement is accurate?",
      "choices": [
        "Under both $60\\text{ Hz}$ AC and steady DC, displacement current creates a steady uniform magnetic field inside the capacitor gap.",
        "Under $60\\text{ Hz}$ AC, conduction electrons jump across the dielectric gap; under steady DC, displacement current keeps flowing steadily.",
        "Under $60\\text{ Hz}$ AC, displacement current is zero because no free charges exist in the gap; under steady DC, displacement current equals $V/R$.",
        "Under $60\\text{ Hz}$ AC, displacement current $I_d = C\\,dv/dt$ in the gap equals the wire conduction current $I_c$; under steady DC, both $I_d$ and $I_c$ drop to zero."
      ],
      "answerIndex": 3,
      "solution": "Maxwell's Ampere law $\\nabla\\times\\mathbf{H} = \\mathbf{J}_c + \\partial\\mathbf{D}/\\partial t$ shows that inside a lossless dielectric ($\\mathbf{J}_c = 0$), the time-varying electric field carries total displacement current $I_d = \\int (\\partial\\mathbf{D}/\\partial t)\\cdot d\\mathbf{S} = C\\,dv/dt$, matching the wire conduction current $I_c$ at every instant under AC. In steady DC, $dv/dt = 0$, so both $I_d = 0$ and $I_c = 0$. Choices A, B, and C confuse conduction electrons with displacement current or forget $\\partial\\mathbf{E}/\\partial t = 0$ in steady DC.",
      "calculatorTip": "Remember $I_d = C\\,dv/dt$: nonzero whenever capacitor voltage is changing (AC or transients), zero in steady DC.",
      "trap": "Displacement current involves zero moving electrons across vacuum or ideal dielectrics—it is purely a changing electric flux density $\\partial\\mathbf{D}/\\partial t$."
    },
    {
      "id": "oeepm-14",
      "number": 14,
      "subtopic": "Maxwell Equations, Boundaries & EM Waves",
      "category": "Computation",
      "twistType": "Magnetic Cyclotron Orbit Radius",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Maxwell Equations, Boundaries & EM Waves"
      ],
      "prompt": "A proton ($m = 1.673\\times 10^{-27}\\text{ kg}$, $q = 1.602\\times 10^{-19}\\text{ C}$) enters a uniform $B = 0.25\\text{ T}$ magnetic field perpendicularly at $v = 4.0\\times 10^6\\text{ m/s}$ ($E = 0$). Calculate the radius $r$ of its circular path.",
      "choices": [
        "$33.42\\text{ cm}$",
        "$16.71\\text{ cm}$",
        "$4.18\\text{ cm}$",
        "$8.35\\text{ cm}$"
      ],
      "answerIndex": 1,
      "solution": "Perpendicular magnetic force supplies centripetal acceleration: $|q|vB = mv^2/r \\implies r = \\frac{mv}{|q|B}$. Plugging values: $$r = \\frac{(1.673\\times 10^{-27})(4.0\\times 10^6)}{(1.602\\times 10^{-19})(0.25)} = 0.1671\\text{ m} = 16.71\\text{ cm}.$$ Choice D halves the radius (wrong factor of $2$); Choice A computes the orbit **diameter** ($2r = 33.42\\text{ cm}$); Choice C omits $B = 0.25\\text{ T}$ and computes $mv/|q| = 4.18\\text{ cm}$ (equivalently multiplying $r$ by $B$).",
      "calculatorTip": "Key `(1.673E-27 * 4E6) / (1.602E-19 * 0.25) * 100 = 16.71 cm`.",
      "trap": "Always check whether the prompt asks for orbit **radius** ($16.71\\text{ cm}$) or **diameter** ($33.42\\text{ cm}$, Choice A)."
    },
    {
      "id": "oeepm-15",
      "number": 15,
      "subtopic": "Maxwell Equations, Boundaries & EM Waves",
      "category": "Computation",
      "twistType": "Busbar Short-Circuit Magnetic Force",
      "sourceTag": "EE 01 · Electromagnetism",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Maxwell Equations, Boundaries & EM Waves"
      ],
      "prompt": "Two long parallel substation busbars spaced $d = 25\\text{ cm}$ apart carry equal and **opposite** short-circuit currents of $15\\text{ kA}$ each. Calculate the magnetic force per meter of busbar length and state whether the bars attract or repel.",
      "choices": [
        "$180.0\\text{ N/m}$, repulsive",
        "$360.0\\text{ N/m}$, repulsive",
        "$90.0\\text{ N/m}$, repulsive",
        "$180.0\\text{ N/m}$, attractive"
      ],
      "answerIndex": 0,
      "solution": "Force per unit length between two long parallel conductors is: $$\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{(4\\pi\\times 10^{-7})(15{,}000)^2}{2\\pi(0.25)} = \\frac{2\\times 10^{-7}(2.25\\times 10^8)}{0.25} = 180.0\\text{ N/m}.$$ Opposite currents create reinforcing flux between the bars, pushing them apart (**repulsive**). Choice D reverses direction (same-direction currents attract); Choice C forgets the factor of $2$ in $\\mu_0/(2\\pi) = 2\\times 10^{-7}$; Choice B doubles the force.",
      "calculatorTip": "Cancel $\\mu_0/(2\\pi) = 2\\times 10^{-7}$ first: `2E-7 * 15000^2 / 0.25 = 180 N/m`.",
      "trap": "Parallel currents in the **same** direction attract; **opposite** return currents (like a 2-wire short circuit) **repel** violently!"
    },
    {
      "id": "oeepm-16",
      "number": 16,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Hydro Turbine & Draft Tube Selection",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A hydroelectric engineer evaluates two sites: Site X has a $420\\text{ m}$ mountain head with modest flow, while Site Y has a $16\\text{ m}$ river head with huge variable flow. Which turbine pairing matches each site, and which site uses a **draft tube**?",
      "choices": [
        "Site X: Kaplan (high-head impulse); Site Y: Pelton (low-head reaction); draft tube is used at Site X to recover velocity head.",
        "Site X: Francis (high-head impulse); Site Y: Pelton (low-head reaction); draft tubes are required at both hydroelectric sites.",
        "Site X: Pelton (high-head impulse); Site Y: Kaplan (low-head reaction); draft tube used at Site Y.",
        "Site X: Pelton (high-head reaction); Site Y: Francis (low-head impulse); neither turbine installation requires a draft tube."
      ],
      "answerIndex": 2,
      "solution": "Hydro turbines follow the head ladder: **Pelton** = high-head ($>300\\text{ m}$) **impulse** turbine operating in atmospheric air (no draft tube); **Francis** = medium-head ($30\\text{–}300\\text{ m}$) **reaction** turbine; **Kaplan** = low-head ($<30\\text{ m}$), high-flow adjustable-blade axial **reaction** turbine. Only **reaction** turbines (Francis and Kaplan) use a sealed expanding **draft tube** below the runner to recover kinetic energy and create negative suction head down to tailwater. Choices A, B, and D swap impulse/reaction types or head ranges.",
      "calculatorTip": "Head order high $\\to$ low: **Pelton** (impulse, no draft tube) $\\to$ **Francis** (medium reaction) $\\to$ **Kaplan** (low-head high-flow reaction).",
      "trap": "A Pelton wheel discharges freely into air at atmospheric pressure, so it NEVER uses a draft tube."
    },
    {
      "id": "oeepm-17",
      "number": 17,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Penstock Surge Tank & Water Hammer",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "Why is a **surge tank** installed between the headrace tunnel and the high-pressure steel penstock of a medium- or high-head hydroelectric power plant?",
      "choices": [
        "To absorb water-hammer pressure surges on gate closure and supply momentary water on sudden load pick-up.",
        "To boost static water head above the reservoir surface so the turbine generates extra megawatts.",
        "To convert alternating water pressure into smooth DC field excitation for the alternator rotor.",
        "To filter silt and floating debris before reservoir water enters the intake trash rack at the dam."
      ],
      "answerIndex": 0,
      "solution": "When electrical load trips off abruptly, the governor slams turbine wicket gates shut, halting a massive column of moving water in the penstock. A **surge tank** gives that water an open vertical relief column to rise into, preventing **water-hammer** rupture—and conversely supplies instant water during sudden load increases while tunnel flow accelerates. Choice C is electrical nonsense; Choice D describes trash racks and settling basins; Choice B violates energy conservation (a surge tank cannot create head above the reservoir).",
      "calculatorTip": "Match hydro hardware: **Trash rack** = debris; **Penstock** = high-pressure pipe; **Surge tank** = water-hammer shock absorber; **Draft tube** = exit head recovery.",
      "trap": "Do not confuse a **surge tank** (hydraulic water-hammer protection) with a **surge arrester** (electrical lightning/switching overvoltage protection)."
    },
    {
      "id": "oeepm-18",
      "number": 18,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Steam Power Plant Auxiliary Roles",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "In a coal-fired Rankine-cycle thermal power plant, which statement accurately identifies the roles of the **economizer**, **superheater**, and **condenser**?",
      "choices": [
        "Economizer cools exhaust steam back into liquid; superheater preheats combustion air before the furnace; condenser adds extra heat to wet steam between turbine stages.",
        "Economizer throttles steam flow to regulate grid frequency; superheater separates geothermal brine; condenser removes sulfur oxides from flue gas.",
        "Economizer preheats boiler feedwater using exhaust flue gas; superheater dries and heats steam above saturation; condenser creates vacuum to boost turbine work and recover pure water.",
        "Economizer strips dissolved oxygen from feedwater; superheater filters fly ash from stack gas; condenser pressurizes boiler water above critical pressure."
      ],
      "answerIndex": 2,
      "solution": "In a steam power plant: the **economizer** recovers waste flue-gas heat to preheat incoming boiler feedwater (improving thermal efficiency); the **superheater** raises steam above saturation temperature to prevent wet-droplet erosion on turbine blades and boost Rankine efficiency; the **condenser** condenses turbine exhaust steam under sub-atmospheric vacuum (increasing enthalpy drop across the turbine) and recycles clean condensate back to the boiler. Choice A swaps economizer/condenser/air-preheater/reheater; Choice D describes deaerator, electrostatic precipitator, and boiler feed pump; Choice B describes governor valve, flash separator, and FGD scrubber.",
      "calculatorTip": "Follow the steam/water loop: Condenser $\\to$ Feed Pump $\\to$ **Economizer** $\\to$ Boiler $\\to$ **Superheater** $\\to$ Turbine $\\to$ **Condenser**.",
      "trap": "An **economizer** heats feedwater (liquid), whereas an **air preheater** heats combustion air and a **superheater** heats dry steam."
    },
    {
      "id": "oeepm-19",
      "number": 19,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Geothermal & Wind Operating Regimes",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "Compare geothermal and wind power plant operation: when is a **binary-cycle** geothermal plant chosen over a **flash-steam** plant, and what does a modern utility wind turbine do when wind speed exceeds its **cut-out speed**?",
      "choices": [
        "Binary cycle runs strictly as a night-time peaking plant; above cut-out speed, the wind turbine switches directly from AC output to DC battery charging.",
        "Binary cycle injects untreated geothermal brine directly into the turbine blades; above cut-out speed, the wind turbine reverses rotation to brake.",
        "Binary cycle handles ultra-high-temperature dry steam directly; above cut-out speed, the wind turbine disables pitch limits to capture maximum gusts.",
        "Binary cycle heats a low-boiling secondary fluid from moderate brine; above cut-out speed, wind blades feather and shut down."
      ],
      "answerIndex": 3,
      "solution": "A **flash-steam** geothermal plant flashes high-temperature pressurized hot water (`> 180 °C`) into steam to drive the turbine directly, whereas a **binary-cycle** plant uses a heat exchanger to boil a low-boiling-point secondary organic fluid (e.g., isobutane/pentane) in a closed loop, unlocking moderate-temperature (`100–175 °C`) geothermal reservoirs with minimal emissions. On a wind turbine, power starts at **cut-in** (`~3–4 m/s`), holds constant at **rated** (`~11–14 m/s`) via pitch control, and feathers/brakes to **shut down at cut-out** (`~25 m/s`) to prevent mechanical destruction. Choices A, B, and C contradict binary-cycle thermodynamics and turbine overspeed safety.",
      "calculatorTip": "Wind speed curve has three anchors: **Cut-in** (starts generating) $\\to$ **Rated** (pitch caps output) $\\to$ **Cut-out** (shuts down for safety).",
      "trap": "Never confuse **rated wind speed** (where output plateaus at nameplate MW) with **cut-out speed** (where the turbine parks safely at zero output)."
    },
    {
      "id": "oeepm-20",
      "number": 20,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Solar PV Temperature & MPPT Response",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "On a clear Philippine afternoon, solar irradiance on a silicon PV array stays steady at $1{,}000\\text{ W/m}^2$ while module cell temperature climbs from $25^\\circ\\text{C}$ to $60^\\circ\\text{C}$. How do the array's open-circuit voltage $V_{oc}$, short-circuit current $I_{sc}$, and maximum available power $P_{\\max}$ respond—and what is the inverter's **MPPT** controller doing?",
      "choices": [
        "$V_{oc}$ climbs noticeably, $I_{sc}$ drops sharply, and $P_{\\max}$ increases; MPPT holds DC array voltage rigidly fixed at $V_{oc}$.",
        "$V_{oc}$ drops, $I_{sc}$ rises slightly, and net $P_{\\max}$ drops; MPPT tracks the shifting peak $(V, I)$ knee.",
        "$V_{oc}$ stays constant, $I_{sc}$ doubles, and $P_{\\max}$ increases; MPPT disconnects the battery bank during peak noon irradiance.",
        "Both $V_{oc}$ and $I_{sc}$ collapse toward zero as temperature rises; MPPT injects reactive power to cool the silicon modules."
      ],
      "answerIndex": 1,
      "solution": "Higher cell temperature narrows silicon's bandgap, causing a **significant drop in $V_{oc}$** (`~ -0.3% to -0.4%/°C`) and only a **tiny increase in $I_{sc}$** (`~ +0.05%/°C`), so net **maximum power $P_{\\max}$ drops** as panels get hot! Conversely, irradiance mainly scales $I_{sc}$ proportionally while shifting $V_{oc}$ only logarithmically. Because the maximum-power knee shifts with temperature and clouds, the inverter's **MPPT (Maximum Power Point Tracking)** algorithm dynamically adjusts DC impedance/voltage to stay on the peak $V\\times I$ point. Choices A, C, and D invert silicon temperature coefficients or misstate MPPT.",
      "calculatorTip": "PV sensitivity rule: **Irradiance $\\to$ drives Current ($I_{sc}$)**; **Cell Temperature $\\to$ drops Voltage ($V_{oc}$) and Power ($P_{\\max}$)**.",
      "trap": "Hot sunny rooftops actually deliver **less** peak PV power than cool sunny ones because of the negative voltage temperature coefficient!"
    },
    {
      "id": "oeepm-21",
      "number": 21,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Substation Busbar Scheme Reliability",
      "sourceTag": "PRC Topic J · Substations",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A major $230\\text{ kV}$ grid hub connects 8 transmission lines and transformers and must keep **every circuit continuously energized** during both routine circuit-breaker maintenance AND a single main-busbar fault. Which substation busbar arrangement meets this requirement cleanly?",
      "choices": [
        "Main-and-transfer busbar scheme",
        "Ring busbar scheme",
        "Breaker-and-a-half busbar scheme",
        "Single busbar with sectionalizing isolator"
      ],
      "answerIndex": 2,
      "solution": "A **Breaker-and-a-Half** scheme uses two normally energized main buses with 3 breakers per 2 circuits (1.5 breakers/circuit): any single bus fault is cleared by its bus-side breakers while every line stays powered through the healthy bus, and any breaker can be removed for maintenance without interrupting any circuit—scaling cleanly for 8+ circuits. Choice D shuts down half or all circuits on a bus fault or breaker maintenance; Choice A loses all circuits on a main-bus fault; Choice B (Ring bus) works well only up to ~4–6 terminals before opening a breaker leaves the ring split and vulnerable.",
      "calculatorTip": "Substation reliability ladder: Single bus $<$ Main-and-Transfer $<$ Double-Bus Single-Breaker $<$ Ring Bus (small) $<$ **Breaker-and-a-Half** / Double-Bus Double-Breaker (EHV hubs).",
      "trap": "Main-and-transfer handles **breaker maintenance**, NOT a **main-bus fault**—only two energized main buses (like Breaker-and-a-Half) survive a bus fault with zero circuit loss."
    },
    {
      "id": "oeepm-22",
      "number": 22,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Substation Switching Sequence Safety",
      "sourceTag": "PRC Topic J · Substations",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A substation operator must safely isolate and ground a live $69\\text{ kV}$ overhead feeder for line maintenance. What is the mandatory switching order among the **circuit breaker (52)**, **line disconnect switch / isolator (89)**, and **earthing (grounding) switch**?",
      "choices": [
        "Open isolator and circuit breaker simultaneously, leaving the earthing switch open during maintenance.",
        "Close earthing switch FIRST to trip the line breaker automatically, then open the isolator.",
        "Open isolator FIRST to relieve current, then open circuit breaker, then close earthing switch.",
        "Open circuit breaker FIRST, then open isolator (under no-load), then verify dead and close earthing switch."
      ],
      "answerIndex": 3,
      "solution": "An **isolator (disconnect switch)** is a mechanical air-break switch with **NO arc-quenching chamber**; it provides visible safety isolation strictly under **no-load** conditions. Therefore, when de-energizing: (1) open the **circuit breaker** first to interrupt load current cleanly, (2) open the **isolator** once current is zero, and (3) confirm zero voltage before closing the **earthing switch** (mechanical/electrical interlocks enforce this!). When re-energizing, reverse the sequence: open earthing switch $\\to$ close isolator $\\to$ close breaker. Choices B and C cause catastrophic phase-to-phase arcing or deliberate bolted faults; Choice A leaves crews ungrounded against induced voltage.",
      "calculatorTip": "De-energize: **Breaker OPEN $\\to$ Isolator OPEN $\\to$ Earth CLOSE**. Energize: **Earth OPEN $\\to$ Isolator CLOSE $\\to$ Breaker CLOSE**.",
      "trap": "Opening an isolator under load draws a sustained high-voltage plasma arc across the substation bay—the breaker ALWAYS makes and breaks current!"
    },
    {
      "id": "oeepm-23",
      "number": 23,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Feeder vs Distributor & Network Reliability",
      "sourceTag": "PRC Topic J · Distribution",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "In utility AC distribution design, how does the primary electrical sizing criterion of a **feeder** differ from that of a **distributor**, and which distribution system topology provides the **highest service continuity and lowest voltage drop**?",
      "choices": [
        "Feeder is sized by ampacity (no taps); distributor is sized by voltage drop (tapped); Interconnected gives highest reliability.",
        "Feeder is sized mainly for permissible voltage drop; distributor is sized mainly for current capacity; Radial topology gives highest reliability.",
        "Both feeder and distributor are sized solely by mechanical sag limits; Ring Main topology cannot legally serve commercial districts.",
        "Feeder carries low-voltage service drops directly to homes; distributor connects generating plants at `230 kV`; Radial gives lowest voltage drop."
      ],
      "answerIndex": 0,
      "solution": "A **feeder** connects the substation to a distribution area with **no consumer tappings** along its length, so current stays uniform and sizing is governed by **current-carrying capacity (ampacity / thermal limit)**. A **distributor** has customer service drops tapped along its entire length, so voltage sag at the farthest customer governs sizing (**permissible voltage drop**). Comparing topologies: **Radial** (cheapest, single point of failure) $<$ **Ring Main** (dual-path loop from one substation) $<$ **Interconnected / Network** (fed from multiple substations/transformers—lowest voltage drop and highest continuity). Choices B, C, and D swap feeder/distributor roles or misrank radial vs. interconnected systems.",
      "calculatorTip": "Anchor pair: **Feeder = Ampacity (no taps)**; **Distributor = Voltage drop (tapped)**; **Interconnected = Best voltage profile & reliability**.",
      "trap": "Do not swap feeder and distributor—any voltage variation along a feeder can be regulated at the receiving substation, whereas customers sit directly along a distributor."
    },
    {
      "id": "oeepm-24",
      "number": 24,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Concept/Twist",
      "twistType": "Switchgear Arc-Quenching Media",
      "sourceTag": "PRC Topic J · Substations",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "Why is interrupting a high-voltage **AC** fault current fundamentally easier than interrupting a **DC** fault of the same magnitude, and which circuit breaker technologies dominate modern **medium-voltage (`13.8 kV`)** switchgear versus **EHV (`230–500 kV`)** substations?",
      "choices": [
        "DC arcs extinguish faster because DC lacks skin effect; Oil breakers dominate `500 kV` GIS and MCBs dominate `13.8 kV` substations.",
        "AC and DC arcs interrupt identically at any voltage; Air-blast breakers use humidified air to cool contacts faster at `500 kV`.",
        "AC crosses current zero twice per cycle; Vacuum dominates `13.8 kV` MV and $\\text{SF}_6$ dominates `230–500 kV` EHV.",
        "AC arcs are easier because AC voltage stays constant; $\\text{SF}_6$ breakers are restricted below `600 V` while Vacuum dominates `500 kV`."
      ],
      "answerIndex": 2,
      "solution": "A $60\\text{ Hz}$ AC current naturally crosses **zero 120 times per second**, allowing a breaker to rebuild dielectric strength across the gap right at current zero so the arc does not restrike; DC has no natural current zero and must be forced to zero by stretching/cooling or resonant counter-injection. By voltage class, **Vacuum CBs** dominate medium voltage (`5–38 kV`) for compactness and long contact life, while electronegative **$\\text{SF}_6$ gas CBs** dominate HV/EHV (`69–500 kV+`) in both AIS and GIS. Choices A, B, and D misplace voltage tiers or claim moisture helps air-blast breakers (air-blast requires **moisture-free** dry air!).",
      "calculatorTip": "Modern breaker tiers: **LV (`<1 kV`)** = MCB/MCCB/ACB; **MV (`5–38 kV`)** = **Vacuum**; **HV/EHV (`69–500 kV+`)** = **$\\text{SF}_6$**.",
      "trap": "Never place Vacuum CBs at `500 kV` or claim humid air improves air-blast arc quenching."
    },
    {
      "id": "oeepm-25",
      "number": 25,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Computation",
      "twistType": "Substation Sizing with Diversity Factor",
      "sourceTag": "PRC Topic J · Distribution",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A substation feeds four commercial feeders with connected loads of $400\\text{ kW}$, $500\\text{ kW}$, $600\\text{ kW}$, and $300\\text{ kW}$. Each feeder has a demand factor of $0.70$, the group diversity factor among the four feeders is $1.40$, and the coincident peak power factor is $0.90$ lagging. Find the minimum required substation kVA capacity.",
      "choices": [
        "$810.0\\text{ kVA}$",
        "$1{,}000.0\\text{ kVA}$",
        "$1{,}960.0\\text{ kVA}$",
        "$1{,}400.0\\text{ kVA}$"
      ],
      "answerIndex": 1,
      "solution": "Total connected load $= 400 + 500 + 600 + 300 = 1{,}800\\text{ kW}$. Sum of individual feeder maximum demands $= 1{,}800 \\times 0.70 = 1{,}260\\text{ kW}$. Divide by the group diversity factor ($>1$) to obtain coincident substation peak demand: $$P_{\\text{coinc}} = \\frac{1{,}260}{1.40} = 900.0\\text{ kW}.$$ Convert kW to kVA at $0.90$ PF: $$S_{\\text{min}} = \\frac{900.0}{0.90} = 1{,}000.0\\text{ kVA}.$$ Choice D forgets Diversity Factor ($1{,}260/0.90$); Choice C multiplies by Diversity Factor instead of dividing ($1{,}260\\times 1.40/0.90$); Choice A multiplies by $0.90$ instead of dividing.",
      "calculatorTip": "Key `(1800 * 0.70 / 1.40) / 0.90 = 1000 kVA`.",
      "trap": "Because Diversity Factor is always **$> 1$**, you **divide** by it—multiplying inflates required transformer kVA to $1{,}960\\text{ kVA}$ (Choice C)!"
    },
    {
      "id": "oeepm-26",
      "number": 26,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Computation",
      "twistType": "Capacity Factor vs Plant Use Factor",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "An $80\\text{ MW}$ power plant serves an annual peak demand of $64\\text{ MW}$ and generates $350{,}400\\text{ MWh}$ while running $7{,}300\\text{ hours}$ in a $8{,}760$-hour year. Compute its **Plant Capacity Factor (PCF)**, **Plant Use Factor (PUF)**, and **Reserve Capacity**.",
      "choices": [
        "$\\text{PCF} = 62.5\\%,\\; \\text{PUF} = 75.0\\%,\\; \\text{Reserve} = 16\\text{ MW}$",
        "$\\text{PCF} = 50.0\\%,\\; \\text{PUF} = 62.5\\%,\\; \\text{Reserve} = 24\\text{ MW}$",
        "$\\text{PCF} = 60.0\\%,\\; \\text{PUF} = 50.0\\%,\\; \\text{Reserve} = 16\\text{ MW}$",
        "$\\text{PCF} = 50.0\\%,\\; \\text{PUF} = 60.0\\%,\\; \\text{Reserve} = 16\\text{ MW}$"
      ],
      "answerIndex": 3,
      "solution": "Reserve Capacity $= P_{\\text{installed}} - P_{\\text{peak}} = 80 - 64 = 16\\text{ MW}$. Plant Capacity Factor uses **all calendar hours ($8{,}760\\text{ h}$)**: $$\\text{PCF} = \\frac{350{,}400}{80 \\times 8{,}760} = 0.500 = 50.0\\%.$$ Plant Use Factor uses **actual operating hours ($7{,}300\\text{ h}$)**: $$\\text{PUF} = \\frac{350{,}400}{80 \\times 7{,}300} = 0.600 = 60.0\\%.$$ Choice A mistakenly divides by peak demand $64\\text{ MW}$ (giving Load Factor $62.5\\%$); Choice C swaps PCF and PUF (remember $\\text{PUF} \\ge \\text{PCF}$ always!); Choice B confuses Load Factor with PUF and miscomputes reserve.",
      "calculatorTip": "Always check the inequality $\\text{PCF} \\le \\text{PUF}$ (since operating hours $\\le$ total calendar hours).",
      "trap": "Using peak demand ($64\\text{ MW}$) instead of installed capacity ($80\\text{ MW}$) gives Load Factor ($62.5\\%$, Choice A), NOT Plant Capacity Factor!"
    },
    {
      "id": "oeepm-27",
      "number": 27,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Computation",
      "twistType": "Hydro Output & Reservoir Volume",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A hydroelectric plant operates under a gross head of $150\\text{ m}$ with $10\\text{ m}$ of penstock friction loss, water discharge $Q = 40\\text{ m}^3/\\text{s}$, turbine efficiency $90\\%$, and alternator efficiency $95\\%$. Calculate its electrical output power and the volume of water consumed during $24\\text{ hours}$ of continuous operation.",
      "choices": [
        "$54.94\\text{ MW};\\; 3.456\\times 10^6\\text{ m}^3$",
        "$50.33\\text{ MW};\\; 3.456\\times 10^6\\text{ m}^3$",
        "$46.97\\text{ MW};\\; 0.144\\times 10^6\\text{ m}^3$",
        "$46.97\\text{ MW};\\; 3.456\\times 10^6\\text{ m}^3$"
      ],
      "answerIndex": 3,
      "solution": "Net effective head is $H_{\\text{net}} = 150 - 10 = 140\\text{ m}$, and overall efficiency is $\\eta = 0.90 \\times 0.95 = 0.855$. Output power: $$P = 9.81\\,\\eta\\,Q\\,H_{\\text{net}} = 9.81(0.855)(40)(140) = 46{,}970\\text{ kW} \\approx 46.97\\text{ MW}.$$ Over $24\\text{ h} = 86{,}400\\text{ s}$, water consumed is $V = 40 \\times 86{,}400 = 3.456\\times 10^6\\text{ m}^3$. Choice B forgets to subtract the $10\\text{ m}$ head loss; Choice C multiplies by $3{,}600\\text{ s}$ (1 hour instead of 24 hours); Choice A omits turbine and generator efficiencies.",
      "calculatorTip": "Key `9.81 * 0.90 * 0.95 * 40 * 140 / 1000 = 46.97 MW` and `40 * 86400 = 3.456E6 m³`.",
      "trap": "Always subtract penstock head loss from gross head AND multiply all cascaded efficiencies ($\\eta_t \\times \\eta_g$)."
    },
    {
      "id": "oeepm-28",
      "number": 28,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Computation",
      "twistType": "Uniform Distributor: One-End vs Dual-End Feed",
      "sourceTag": "PRC Topic J · Distribution",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A $400\\text{ m}$ two-wire distributor with total go-and-return loop resistance $r = 0.0004\\,\\Omega/\\text{m}$ supplies a uniform distributed load of $0.50\\text{ A/m}$ along its entire length. Compare the maximum voltage drop when fed from **one end only** versus fed at **equal voltage from both ends**.",
      "choices": [
        "$16.0\\text{ V}$ (one end) vs. $8.0\\text{ V}$ (both ends)",
        "$16.0\\text{ V}$ (one end) vs. $4.0\\text{ V}$ (both ends)",
        "$32.0\\text{ V}$ (one end) vs. $16.0\\text{ V}$ (both ends)",
        "$8.0\\text{ V}$ (one end) vs. $2.0\\text{ V}$ (both ends)"
      ],
      "answerIndex": 1,
      "solution": "Total load current is $I = 0.50(400) = 200\\text{ A}$ and total loop resistance is $R = 0.0004(400) = 0.16\\,\\Omega$. For a uniformly loaded distributor fed at **one end**, max drop at the far end is $V_{d1} = \\frac{1}{2}IR = 0.5(200)(0.16) = 16.0\\text{ V}$. When fed at equal voltage from **both ends**, each half ($L/2$) acts like a single-end distributor with half the current and half the resistance, cutting maximum midpoint drop to **$1/4$**: $V_{d2} = \\frac{1}{8}IR = 0.125(200)(0.16) = 4.0\\text{ V}$. Choice C treats the whole load as lumped at the far end ($IR = 32\\text{ V}$); Choice A halves instead of quartering; Choice D uses single-wire resistance instead of go-and-return loop resistance.",
      "calculatorTip": "Memorize the clean uniform-distributor ratio: **One-end feed $= \\frac{1}{2}IR$**; **Equal dual-end feed $= \\frac{1}{8}IR$** (exact $4\\times$ reduction!).",
      "trap": "Dual-end feeding cuts BOTH current per half ($1/2$) AND path length to midpoint ($1/2$), slashing voltage drop to **$1/4$**, not $1/2$!"
    },
    {
      "id": "oeepm-29",
      "number": 29,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Computation",
      "twistType": "CT Burden Limit & Lead Resistance",
      "sourceTag": "PRC Topic J · Substations",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A substation `600:5` protection CT is rated $25\\text{ VA}$ at $5\\text{ A}$ secondary and feeds a relay whose coil impedance is $0.40\\,\\Omega$ (assume purely resistive burden). What is the maximum permitted **one-way** resistance of the copper control wire linking the yard CT to the control-room relay without exceeding rated CT burden?",
      "choices": [
        "$0.60\\,\\Omega$ one-way",
        "$0.30\\,\\Omega$ one-way",
        "$1.00\\,\\Omega$ one-way",
        "$2.30\\,\\Omega$ one-way"
      ],
      "answerIndex": 1,
      "solution": "Maximum total secondary burden impedance at rated $I_s = 5\\text{ A}$ is: $$Z_{b,\\max} = \\frac{S_b}{I_s^2} = \\frac{25}{5^2} = 1.00\\,\\Omega.$$ Subtracting the relay burden ($0.40\\,\\Omega$) leaves $0.60\\,\\Omega$ for the **go-and-return (2-wire)** control-cable loop. Dividing by $2$ gives the maximum **one-way** conductor resistance: $0.60 / 2 = 0.30\\,\\Omega$. (This is why long switchyard cable runs prefer `1 A` CTs, whose $I_s^2$ cable loss is $25\\times$ smaller!) Choice A forgets the return wire ($2\\times$ loop); Choice C omits both relay impedance and return wire; Choice D divides $25/5 = 5\\,\\Omega$ instead of $25/5^2$.",
      "calculatorTip": "Compute $Z_{b,\\max} = \\text{VA}/I_s^2$, subtract relay impedance, then divide by **2** for one-way lead resistance.",
      "trap": "Forgetting the return wire (Choice A) doubles actual lead burden and can drive the CT core into saturation during faults!"
    },
    {
      "id": "oeepm-30",
      "number": 30,
      "subtopic": "Power Plants, Distribution & Substation Design",
      "category": "Computation",
      "twistType": "Base/Peak Generation Cost Weighted Average",
      "sourceTag": "PRC Topic J · Power Plants",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power Plants, Distribution & Substation Design"
      ],
      "prompt": "A utility supplies its daily load duration curve with three plants: a $40\\text{ MW}$ base-load plant running $24\\text{ h/day}$ at ₱$4.00/\\text{kWh}$, a $20\\text{ MW}$ mid-merit unit running $12\\text{ h/day}$ at ₱$6.50/\\text{kWh}$, and a $20\\text{ MW}$ peaking gas turbine running $4\\text{ h/day}$ at ₱$11.00/\\text{kWh}$. Find the daily energy-weighted average generation cost per kWh.",
      "choices": [
        "₱$4.91/\\text{kWh}$",
        "₱$5.45/\\text{kWh}$",
        "₱$6.38/\\text{kWh}$",
        "₱$7.17/\\text{kWh}$"
      ],
      "answerIndex": 0,
      "solution": "Compute each block's daily energy: Base $= 40(24) = 960\\text{ MWh}$, Mid-merit $= 20(12) = 240\\text{ MWh}$, Peak $= 20(4) = 80\\text{ MWh}$, total $= 1{,}280\\text{ MWh}$. Weight each rate by its MWh share: $$\\text{Avg Cost} = \\frac{960(4.00) + 240(6.50) + 80(11.00)}{1{,}280} = \\frac{3{,}840 + 1{,}560 + 880}{1{,}280} = \\frac{6{,}280}{1{,}280} \\approx 4.91\\text{ PHP/kWh}$$ (₱$4.91/\\text{kWh}$). Choice D takes the unweighted arithmetic mean $(4+6.5+11)/3 = 7.17$; Choice C weights by MW capacity instead of MWh energy ($(40\\times 4 + 20\\times 6.5 + 20\\times 11)/80 = 6.38$); Choice B weights by hours only without MW ($(24\\times 4 + 12\\times 6.5 + 4\\times 11)/40 = 5.45$).",
      "calculatorTip": "Always weight generation tariffs by **energy (MWh or kWh)**, never by MW rating or simple average.",
      "trap": "Expensive peaking turbines run few hours, so an unweighted average (₱$7.17$, Choice D) dramatically overstates true average energy cost."
    },
    {
      "id": "oeepm-31",
      "number": 31,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "PV-to-PQ Bus Limit Switching",
      "sourceTag": "EE 08–09 · Power Flow",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "During an AC Newton–Raphson power-flow iteration, a voltage-controlled generator bus (PV bus scheduled at $|V| = 1.02\\text{ pu}$) requires $Q = 140\\text{ MVAR}$ to hold its voltage, but the generator's field-excitation ceiling is $Q_{\\max} = 100\\text{ MVAR}$. How does the power-flow solver handle this bus on the next iteration?",
      "choices": [
        "It keeps $|V|$ rigidly locked at $1.02\\text{ pu}$ and allows the generator to output $140\\text{ MVAR}$ indefinitely.",
        "It converts the bus to a PQ bus with $Q$ clamped at $100\\text{ MVAR}$, allowing bus voltage $|V|$ to drop below $1.02\\text{ pu}$.",
        "It converts the bus to a second Slack bus and cuts real power $P$ to zero until voltage recovers.",
        "It removes the bus from the $Y_{\\text{bus}}$ matrix and opens all connected transmission lines."
      ],
      "answerIndex": 1,
      "solution": "A PV bus holds $|V|$ constant only while its computed reactive power stays within $[Q_{\\min}, Q_{\\max}]$. Once required $Q$ exceeds $Q_{\\max} = 100\\text{ MVAR}$, the excitation limiter clamps $Q = Q_{\\max}$ and the solver **converts the bus from PV to PQ** (fixing $P$ and $Q = 100\\text{ MVAR}$), letting $|V|$ become an unknown that naturally **sags below $1.02\\text{ pu}$**. Choice C wrongly creates a second Slack bus; Choice A violates generator thermal/excitation capability; Choice D invents a false blackout trip.",
      "calculatorTip": "PV bus rule: hold $|V|$ while $Q_{\\min} \\le Q \\le Q_{\\max}$; hit a $Q$-limit $\\implies$ **clamp $Q$ and switch PV $\\to$ PQ** (voltage floats).",
      "trap": "Hitting $Q_{\\max}$ drops bus voltage (insufficient lagging VAR support); hitting $Q_{\\min}$ lets bus voltage rise above setpoint."
    },
    {
      "id": "oeepm-32",
      "number": 32,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Slack Bus & Power-Flow Solver Choice",
      "sourceTag": "EE 08–09 · Power Flow",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "Why must every AC power-flow study designate a **Slack (Swing) bus**, and why do transmission utilities prefer **Newton–Raphson** over **Gauss–Seidel** on a 500-bus grid?",
      "choices": [
        "The Slack bus fixes real power $P$ at every generator; Newton–Raphson skips the Jacobian and uses less memory.",
        "The Slack bus holds all bus voltages at $1.0\\text{ pu}$; Gauss–Seidel converges faster as grid size increases.",
        "The Slack bus supplies zero power and blocks harmonics; Gauss–Seidel fails whenever shunt capacitors exist.",
        "Slack bus sets $0^\\circ$ reference and supplies unknown losses; Newton–Raphson converges quadratically regardless of grid size."
      ],
      "answerIndex": 3,
      "solution": "Total network $I^2R$ losses depend on bus voltages and currents that are unknown prior to solving the power flow, so you cannot pre-specify $P$ at every bus; one **Slack bus** specifies $(|V|, \\delta = 0^\\circ)$ and lets its $(P, Q)$ float to close the power balance. On large networks, **Newton–Raphson** exhibits **quadratic convergence** (typically 3–6 iterations independent of bus count), whereas Gauss–Seidel converges linearly and slows drastically as bus count grows. Choice C misstates the Slack bus; Choice A reverses Jacobian/memory properties (Gauss–Seidel skips the Jacobian); Choice B flips convergence speed.",
      "calculatorTip": "Compare solvers: **Gauss–Seidel** = simple per iteration, linear convergence (slow on large grids); **Newton–Raphson** = Jacobian per step, **quadratic** convergence (~3–6 steps).",
      "trap": "Never say Newton–Raphson skips the Jacobian—its power comes precisely from updating the Jacobian matrix at each step!"
    },
    {
      "id": "oeepm-33",
      "number": 33,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Transient Stability Clearing & Line Outage",
      "sourceTag": "EE 08–09 · Stability",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "A remote hydro plant exports power over two parallel $230\\text{ kV}$ lines when a 3-phase short circuit strikes one line near the plant bus. Using the **Equal-Area Criterion**, how do (1) replacing an 8-cycle breaker with a 3-cycle breaker and (2) adding series compensation capacitors on the healthy line change transient stability margin?",
      "choices": [
        "Both changes shrink available decelerating area $A_{2,\\max}$ and weaken transient stability.",
        "Faster clearing shrinks $A_1$, while series capacitors cut $X_{\\text{post}}$ to expand $A_{2,\\max}$—both improve stability.",
        "Neither change affects transient stability because stability depends solely on $\\delta = 90^\\circ$.",
        "Faster clearing raises turbine input $P_m$, while series capacitors lower $P_{\\max}$ and shrink $A_{2,\\max}$."
      ],
      "answerIndex": 1,
      "solution": "During the fault, $P_e < P_m$ accelerates the rotor, building accelerating area $A_1 = \\int_{\\delta_0}^{\\delta_c}(P_m - P_{e,\\text{fault}})\\,d\\delta$; a faster **3-cycle breaker** cuts clearing angle $\\delta_c$ and sharply **shrinks $A_1$**. After clearing, installing **series capacitors** cancels part of inductive reactance $X_{\\text{post}}$, raising $P_{\\max,\\text{post}} = EV/X_{\\text{post}}$ and **expanding available decelerating area $A_{2,\\max}$**. Both widen the margin $A_{2,\\max} - A_1$. Choices A, C, and D reverse the reactance/clearing-time physics or confuse steady-state and transient stability.",
      "calculatorTip": "Transient stability improves whenever **$A_1$ shrinks** (faster clearing, lower pre-fault load) OR **$A_{2,\\max}$ grows** (lower $X_{\\text{post}}$, higher $E/V$, fast reclosing).",
      "trap": "Shunt capacitors support local bus voltage, whereas **series capacitors** directly cut line reactance $X$ and boost transfer limit $EV/X$!"
    },
    {
      "id": "oeepm-34",
      "number": 34,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Load Transition Across SIL",
      "sourceTag": "EE 08–09 · ETDS",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "A long $500\\text{ kV}$ transmission line with Surge Impedance Loading $\\text{SIL} = 950\\text{ MW}$ operates at $1{,}300\\text{ MW}$ during daytime peak and drops to $280\\text{ MW}$ at 3:00 AM. How does the line's net reactive power behavior and receiving-end voltage change from peak to off-peak, and which shunt equipment is needed at 3:00 AM?",
      "choices": [
        "At $280\\text{ MW}$ ($<\\text{SIL}$), series inductive VARs ($I^2 X_L$) outweigh shunt charging VARs, pulling receiving voltage downward.",
        "Peak ($>\\text{SIL}$) absorbs VARs (voltage sags); 3 AM ($<\\text{SIL}$) generates excess VARs (Ferranti rise), needing shunt reactors.",
        "At both $1{,}300\\text{ MW}$ and $280\\text{ MW}$, the line keeps a flat voltage profile because surge impedance applies at all loadings.",
        "At $1{,}300\\text{ MW}$ the line generates excess capacitive VARs (voltage rises); at $280\\text{ MW}$ it absorbs net VARs (sags), needing shunt capacitors."
      ],
      "answerIndex": 1,
      "solution": "A transmission line absorbs inductive VARs proportional to $I^2 X_L$ and generates capacitive charging VARs proportional to $V^2 B_C$; both cancel exactly at $P = \\text{SIL} = 950\\text{ MW}$. At peak load ($1{,}300\\text{ MW} > \\text{SIL}$), $I^2 X_L$ dominates so the line absorbs net VARs and receiving voltage **sags** (aided by shunt capacitors). At 3:00 AM ($280\\text{ MW} < \\text{SIL}$), charging VARs dominate, causing a **Ferranti voltage rise** that operators control by switching in **shunt reactors** (inductors). Choices A, C, and D reverse the heavy/light loading response.",
      "calculatorTip": "SIL balance rule: **$P > \\text{SIL} \\implies$ net inductive (sag, add shunt caps)**; **$P < \\text{SIL} \\implies$ net capacitive (Ferranti rise, add shunt reactors)**.",
      "trap": "Never switch in shunt capacitors at light load ($P < \\text{SIL}$)—that adds even more leading VARs and worsens the overvoltage!"
    },
    {
      "id": "oeepm-35",
      "number": 35,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Transformer Zero-Sequence Blocking",
      "sourceTag": "EE 08–09 · Symmetrical Components",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "A $13.8\\text{ kV}/69\\text{ kV}$ step-up transformer is connected **Delta on the $13.8\\text{ kV}$ generator side** and **solidly grounded Wye on the $69\\text{ kV}$ line side**. If a Single Line-to-Ground (SLG) fault occurs on the $69\\text{ kV}$ transmission line, how does zero-sequence current $I_{a0}$ behave in the $69\\text{ kV}$ line, the Delta winding, and the $13.8\\text{ kV}$ generator leads?",
      "choices": [
        "$I_{a0}$ flows on the grounded-$Y$ $69\\text{ kV}$ side and circulates inside the Delta, with zero $I_{a0}$ in the $13.8\\text{ kV}$ leads.",
        "$I_{a0}$ is completely blocked on the $69\\text{ kV}$ line side as well, reducing SLG fault current on the $69\\text{ kV}$ line to exact zero.",
        "$I_{a0}$ flows freely through the $69\\text{ kV}$ line, passes straight across the Delta winding, and enters the $13.8\\text{ kV}$ generator leads.",
        "$I_{a0}$ flows only into the $13.8\\text{ kV}$ generator leads, while the $69\\text{ kV}$ grounded-Wye neutral carries zero return current."
      ],
      "answerIndex": 0,
      "solution": "On the $69\\text{ kV}$ grounded-Wye side, the neutral provides a return path to ground so $I_{a0}$ flows in the $69\\text{ kV}$ line and Y winding. To balance ampere-turns on each core leg, matching zero-sequence current **circulates strictly inside the closed Delta triangle**, cancelling at the 3 Delta corners so **zero $I_{a0}$ enters the $13.8\\text{ kV}$ generator leads**! (In the zero-sequence diagram, the series switch is closed on the grounded-Y side, shunted to reference on the Delta side, and open toward the Delta external terminals.) Choices B, C, and D violate zero-sequence isolation of a $\\Delta$–$Y_g$ bank.",
      "calculatorTip": "Zero-sequence switch rule: **Grounded Y** = series path; **Delta** = shunt path to reference (circulates internally, open to external lines); **Ungrounded Y** = completely open.",
      "trap": "A grounded-Wye/Delta transformer acts as a zero-sequence **source/sink** on the grounded-Y side while completely shielding the Delta side from external $I_{a0}$!"
    },
    {
      "id": "oeepm-36",
      "number": 36,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Generator Neutral Grounding Reactor",
      "sourceTag": "EE 08–09 · Fault Analysis",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "At the terminals of a solidly grounded synchronous generator ($X_1 = X_2 = 0.15\\text{ pu}$, $X_0 = 0.06\\text{ pu}$), a bolted SLG fault exceeds the machine's 3-phase fault rating. An engineer inserts a neutral grounding reactor $X_n$ between the generator star point and earth. How does $X_n$ modify the three sequence reactances ($X_1, X_2, X_0$)?",
      "choices": [
        "It leaves $X_1$ and $X_2$ unchanged and adds $+3 X_n$ to $X_0$, cutting SLG current without altering 3-phase flow.",
        "It leaves $X_1$ unchanged and adds $+X_n$ to both $X_2$ and $X_0$, reducing LL and SLG faults.",
        "It adds $+X_n$ equally to $X_1$, $X_2$, and $X_0$, cutting both 3-phase and SLG fault currents.",
        "It adds $+X_n/3$ to $X_0$ alone, raising SLG fault current closer to the 3-phase fault value."
      ],
      "answerIndex": 0,
      "solution": "Balanced positive-sequence and negative-sequence currents sum to zero at the neutral point ($I_a + I_b + I_c = 0$), so **no positive- or negative-sequence current flows through $X_n$** ($X_1$ and $X_2$ stay completely unchanged!). All three phases' zero-sequence currents add in the neutral ($I_n = 3 I_{a0}$), creating a drop $I_n X_n = I_{a0}(3 X_n)$, so $X_n$ enters the zero-sequence network strictly as **$+3 X_n$**! Setting $X_0 + 3 X_n \\ge X_1$ brings SLG current safely down to or below the 3-phase fault level. Choices B, C, and D misplace $X_n$ in $X_1/X_2$ or drop the factor of $3$.",
      "calculatorTip": "Neutral grounding impedance $Z_n$ enters ONLY the zero-sequence circuit as **$3 Z_n$** (and to hold $I_{\\text{SLG}} \\le I_{3\\phi}$ when $X_1 = X_2$, pick $3 X_n \\ge X_1 - X_0$).",
      "trap": "Remember why $X_n$ has ZERO effect on normal balanced load or 3-phase faults: $I_n = 0$ whenever $I_{a0} = 0$!"
    },
    {
      "id": "oeepm-37",
      "number": 37,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Differential Relay (87T) Miswiring",
      "sourceTag": "EE 08–09 · Protection",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "During commissioning of a percent differential relay (`IEEE 87T`) protecting a Y-grounded/Delta power transformer, what happens under healthy normal load if (a) one secondary CT's polarity leads (`X1/X2`) are wired backward, OR (b) both HV and LV CTs are mistakenly wired in Wye instead of Delta-on-Y and Wye-on-Delta?",
      "choices": [
        "Reversed CT polarity cancels the transformer's $30^\\circ$ phase shift automatically, making Wye–Wye CTs operate cleanly.",
        "Neither wiring error affects differential protection because `87T` relays compare primary and secondary bus voltages only.",
        "Load currents fail to cancel in the operating coil, causing nuisance trips on healthy load or external faults.",
        "In both cases, the differential relay becomes completely blind to internal faults while staying silent under normal load."
      ],
      "answerIndex": 2,
      "solution": "Differential protection (`87T`) balances entering vs. leaving secondary current phasors so the operating coil sees $I_{\\text{op}} \\approx 0$ during healthy load. Reversing one CT's polarity flips its current $180^\\circ$, making the two currents **add ($2I$)** straight into the operating coil and tripping immediately on load! Likewise, using Wye–Wye CTs on a Y–Delta transformer leaves a **$30^\\circ$ phase mismatch** ($|1 - 1\\angle 30^\\circ| = 0.518\\,I_{\\text{load}}$) AND lets external zero-sequence current enter the relay, causing nuisance trips. (Traditional relays fix this via Delta CTs on the Wye side and Wye CTs on the Delta side; modern numerical relays compensate digitally.) Choices A, B, and D contradict differential current-balance operation.",
      "calculatorTip": "Two classic `87T` rules: **same CT polarity orientation** toward the protected zone, and **opposite CT winding connections** (Delta on Y-side, Wye on Delta-side) for analog Y–Delta schemes.",
      "trap": "Reversed CT polarity does NOT make a differential relay silent—it turns normal healthy load into a $2\\times$ false trip!"
    },
    {
      "id": "oeepm-38",
      "number": 38,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Distance Relay (21) Zone 1 Reach",
      "sourceTag": "EE 08–09 · Protection",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "On a $138\\text{ kV}$ transmission line protected by a stepped **distance (impedance/mho) relay (`IEEE 21`)**, why is instantaneous **Zone 1** intentionally set to only **$80\\%\\text{–}85\\%$** of the line impedance rather than $100\\%$?",
      "choices": [
        "To avoid overreaching past the remote bus due to CT/PT errors, impedance tolerances, and DC transients.",
        "To reduce substation cost by using smaller potential transformers that ignore the final $15\\%$ of transmission line voltage.",
        "Because instantaneous Zone 1 responds strictly to zero-sequence ground faults while Zone 2 covers balanced 3-phase faults.",
        "Because phase-to-phase and ground short circuits physically cannot occur on the final $15\\%$ of a line near a substation."
      ],
      "answerIndex": 0,
      "solution": "A distance relay estimates fault location from measured $Z = V/I$. Because CT/PT accuracy errors, line reactance uncertainties, and fault-current DC offset cause roughly $5\\%\\text{–}10\\%$ measurement uncertainty, setting instantaneous Zone 1 to $100\\%$ risks **overreaching into the adjacent line** beyond the remote bus and tripping out the wrong feeder instantaneously! Capping Zone 1 at **$80\\%\\text{–}85\\%$** ensures strict selectivity, while time-delayed **Zone 2** (`~120%` of the line, delayed `~0.3–0.4 s`) covers the remaining $15\\%\\text{–}20\\%$ plus remote bus backup, and **Zone 3** provides remote second-line backup. Choices B, C, and D are physically and practically false.",
      "calculatorTip": "Stepped Distance (`21`) zones: **Zone 1 = `80–85%` (instantaneous)**; **Zone 2 = `~120%` (`~0.3–0.4 s` delay)**; **Zone 3 = `100%` line 1 + `~120%` longest next line (`~0.8–1.0 s`)**.",
      "trap": "Setting Zone 1 to `100%` sacrifices selectivity via **overreach**—never assume CT/PT measurements are exact enough for a `100%` instantaneous zone!"
    },
    {
      "id": "oeepm-39",
      "number": 39,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Concept/Twist",
      "twistType": "Relay Coordination: 67, 79 & 86 Judgment",
      "sourceTag": "EE 08–09 · Protection",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "Why do parallel feeders and closed **ring-main** systems require **directional overcurrent relays (`IEEE 67`)** rather than plain overcurrent relays (`51`), and why does a transformer's **Buchholz or differential (`87T`) trip** actuate a **hand-reset lockout relay (`86`)** that blocks automatic reclosing (`79`)?",
      "choices": [
        "Plain `51` relays cannot measure fault currents above $1\\text{ kA}$; `86` is an undervoltage relay that commands tap-changer voltage boost.",
        "Ring faults feed from both ends so `67` isolates only the faulted link; `86` blocks `79` from reclosing onto a damaged tank.",
        "Ring mains carry DC fault current only so `51` cannot pick up; `86` automatically recloses the transformer three times to clear oil gas.",
        "Directional relays (`67`) replace circuit breakers on ring mains; `79` is mandatory on power transformers to burn off internal winding shorts."
      ],
      "answerIndex": 1,
      "solution": "In a ring main or dual parallel feeders, a fault on one section draws fault current from **both ends**; non-directional `51` relays would see high current on healthy adjacent feeders and drop the entire ring, whereas **`67` (directional OC)** trips only when fault power flows **into** the protected section. Meanwhile, automatic reclosing (**`79`**) is for **overhead lines** where ~80% of faults are temporary (lightning flashover, tree branch). Internal faults inside oil-immersed transformers, generators, or underground cables are **permanent**—reclosing onto them causes catastrophic fire/explosion, so `87T`/Buchholz triggers a hand-reset **lockout relay (`86`)** that locks breakers open until engineers inspect and reset it manually. Choices A, C, and D invert `67`, `79`, and `86`.",
      "calculatorTip": "Reclosing rule: **`79` (Auto-recloser) = overhead lines only**; **Transformers / generators / cables = `86` Lockout (NEVER auto-reclose!)**.",
      "trap": "Auto-reclosing a transformer after an `87T` or Buchholz trip can rupture the tank—always lock out via `86`!"
    },
    {
      "id": "oeepm-40",
      "number": 40,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Computation",
      "twistType": "Building 3-Bus Y-Bus Entries",
      "sourceTag": "EE 08–09 · Power Flow",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "A 3-bus lossless power network has series line reactances $z_{12} = j0.25\\text{ pu}$, $z_{23} = j0.20\\text{ pu}$, and $z_{13} = j0.50\\text{ pu}$, plus a shunt capacitor bank of admittance $y_{20} = +j0.50\\text{ pu}$ connected from Bus 2 to reference ground. Find the bus admittance matrix elements $Y_{22}$ and $Y_{23}$.",
      "choices": [
        "$Y_{22} = -j9.50\\text{ pu},\\; Y_{23} = -j5.00\\text{ pu}$",
        "$Y_{22} = -j10.50\\text{ pu},\\; Y_{23} = +j5.00\\text{ pu}$",
        "$Y_{22} = +j8.50\\text{ pu},\\; Y_{23} = -j5.00\\text{ pu}$",
        "$Y_{22} = -j8.50\\text{ pu},\\; Y_{23} = +j5.00\\text{ pu}$"
      ],
      "answerIndex": 3,
      "solution": "Convert series reactances connected to Bus 2 into admittances ($1/(jX) = -j/X$): $y_{12} = 1/(j0.25) = -j4.00\\text{ pu}$ and $y_{23} = 1/(j0.20) = -j5.00\\text{ pu}$. Diagonal self-admittance $Y_{22}$ sums all admittances touching Bus 2 (including its shunt capacitor $y_{20} = +j0.50\\text{ pu}$, excluding line 1–3 which does not touch Bus 2!): $$Y_{22} = y_{12} + y_{23} + y_{20} = -j4.00 - j5.00 + j0.50 = -j8.50\\text{ pu}.$$ Off-diagonal mutual admittance is the **negative** of branch admittance: $$Y_{23} = -y_{23} = -(-j5.00) = +j5.00\\text{ pu}.$$ Choice A subtracts $y_{20}$ and drops the minus sign on $Y_{23}$; Choice C flips signs on all inductive admittances; Choice B wrongly includes $y_{13} = -j2.00$ inside $Y_{22}$.",
      "calculatorTip": "Remember $1/(jX) = -j/X$, so inductive lines contribute **negative $j$** to diagonal $Y_{ii}$ and **positive $j$** to off-diagonal $Y_{ij}$!",
      "trap": "Shunt capacitors ($+jB$) make inductive diagonal $Y_{ii}$ slightly **less negative** ($-j9.0 + j0.5 = -j8.5$), and never appear in off-diagonal $Y_{ij}$!"
    },
    {
      "id": "oeepm-41",
      "number": 41,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Computation",
      "twistType": "Constrained Economic Dispatch (Pmax Clamp)",
      "sourceTag": "EE 08–09 · Economic Dispatch",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "Two thermal units supply a $300\\text{ MW}$ grid load (losses neglected). Unit 1 has $\\text{IC}_1 = 0.05 P_1 + 15\\text{ \\$/MWh}$ with capacity limits $20 \\le P_1 \\le 120\\text{ MW}$; Unit 2 has $\\text{IC}_2 = 0.08 P_2 + 18\\text{ \\$/MWh}$ with limits $30 \\le P_2 \\le 250\\text{ MW}$. Find the optimal dispatch $(P_1, P_2)$ and the resulting system incremental cost $\\lambda$.",
      "choices": [
        "$P_1 = 150.0\\text{ MW},\\; P_2 = 150.0\\text{ MW},\\; \\lambda = 30.00\\text{ \\$/MWh}$",
        "$P_1 = 207.7\\text{ MW},\\; P_2 = 92.3\\text{ MW},\\; \\lambda = 25.38\\text{ \\$/MWh}$",
        "$P_1 = 120.0\\text{ MW},\\; P_2 = 180.0\\text{ MW},\\; \\lambda = 32.40\\text{ \\$/MWh}$",
        "$P_1 = 120.0\\text{ MW},\\; P_2 = 180.0\\text{ MW},\\; \\lambda = 21.00\\text{ \\$/MWh}$"
      ],
      "answerIndex": 2,
      "solution": "First check unconstrained equal incremental cost: $0.05 P_1 + 15 = 0.08(300 - P_1) + 18 \\implies 0.13 P_1 = 27 \\implies P_1 = 207.7\\text{ MW}$, which **violates** Unit 1's upper cap of $120\\text{ MW}$! Clamp Unit 1 at **$P_1 = 120.0\\text{ MW}$** (where $\\text{IC}_1 = 21.00\\text{ \\$/MWh}$) and assign the remaining load to Unit 2: **$P_2 = 300 - 120 = 180.0\\text{ MW}$** (valid inside $30\\text{–}250\\text{ MW}$). Because Unit 2 is the marginal unconstrained generator supplying the next $1\\text{ MW}$, system incremental cost equals $\\text{IC}_2$: $$\\lambda = 0.08(180) + 18 = 32.40\\text{ \\$/MWh}.$$ Choice B ignores $P_{\\max,1} = 120\\text{ MW}$; Choice A splits load equally without minimizing cost; Choice D wrongly takes $\\lambda$ from the clamped unit ($21.00$) instead of the marginal unit ($32.40$).",
      "calculatorTip": "When a cheap unit hits $P_{\\max}$, clamp it and compute **$\\lambda$ strictly from the unconstrained marginal unit** carrying the swing!",
      "trap": "Never read system $\\lambda$ off a clamped generator (Choice D)—a maxed-out generator cannot supply the next $1\\text{ MW}$!"
    },
    {
      "id": "oeepm-42",
      "number": 42,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Computation",
      "twistType": "Per-Unit Cascade & 3-Phase Fault kA",
      "sourceTag": "EE 08–09 · Fault Analysis",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "A $50\\text{ MVA}$, $13.8\\text{ kV}$ generator ($X'' = 0.15\\text{ pu}$) feeds a $50\\text{ MVA}$, $13.8/69\\text{ kV}$ step-up transformer ($X_T = 0.10\\text{ pu}$). For a bolted 3-phase fault on the $69\\text{ kV}$ output bus (pre-fault voltage $1.0\\text{ pu}$), find the 3-phase fault MVA and symmetrical fault current in kA.",
      "choices": [
        "$200.0\\text{ MVA}$ and $2.899\\text{ kA}$",
        "$200.0\\text{ MVA}$ and $8.367\\text{ kA}$",
        "$200.0\\text{ MVA}$ and $1.673\\text{ kA}$",
        "$400.0\\text{ MVA}$ and $3.347\\text{ kA}$"
      ],
      "answerIndex": 2,
      "solution": "Using a $50\\text{ MVA}$ base (matching both nameplates directly—or $100\\text{ MVA}$ base giving $X_1 = 0.50\\text{ pu}$), total series reactance is $X_1 = 0.15 + 0.10 = 0.25\\text{ pu}$ on $50\\text{ MVA}$. Fault capacity is $\\text{MVA}_{\\text{sc}} = 50 / 0.25 = 200.0\\text{ MVA}$. Fault current on the **$69\\text{ kV}$ bus**: $$I_{f,3\\phi} = \\frac{200.0\\text{ MVA}}{\\sqrt{3}(69\\text{ kV})} = 1.673\\text{ kA}.$$ Choice B divides by the generator's $13.8\\text{ kV}$ voltage instead of the faulted $69\\text{ kV}$ bus voltage; Choice D divides a $100\\text{ MVA}$ base by unconverted $50\\text{ MVA}$ reactances ($100/0.25 = 400.0\\text{ MVA}$, giving $3.347\\text{ kA}$); Choice A omits $\\sqrt{3}$ ($200/69 = 2.899\\text{ kA}$).",
      "calculatorTip": "Cross-check with the MVA method: $\\text{MVA}_G = 50/0.15 = 333.3$, $\\text{MVA}_T = 50/0.10 = 500$; series product-over-sum $= (333.3\\times 500)/833.3 = 200.0\\text{ MVA}$!",
      "trap": "Always use the **faulted bus voltage ($69\\text{ kV}$)**—not the generator voltage ($13.8\\text{ kV}$, Choice B)—when converting fault MVA to Amperes!"
    },
    {
      "id": "oeepm-43",
      "number": 43,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Computation",
      "twistType": "SLG Fault with Neutral Reactor (3Xn)",
      "sourceTag": "EE 08–09 · Fault Analysis",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "A synchronous generator has sequence reactances $X_1 = 0.16\\text{ pu}$, $X_2 = 0.16\\text{ pu}$, and $X_0 = 0.05\\text{ pu}$. Its neutral is grounded through a current-limiting reactor of $X_n = 0.06\\text{ pu}$ (all on the same base). For a bolted SLG fault at the unloaded generator terminals ($E_a = 1.0\\text{ pu}$), find the total fault current $|I_f|$ in per-unit.",
      "choices": [
        "$6.977\\text{ pu}$",
        "$1.818\\text{ pu}$",
        "$8.108\\text{ pu}$",
        "$5.455\\text{ pu}$"
      ],
      "answerIndex": 3,
      "solution": "A neutral grounding impedance $X_n$ enters the zero-sequence network as **$3 X_n$**, making effective zero-sequence reactance $X_{0,\\text{eff}} = X_0 + 3 X_n = 0.05 + 3(0.06) = 0.23\\text{ pu}$. Series sequence sum is $X_1 + X_2 + X_{0,\\text{eff}} = 0.16 + 0.16 + 0.23 = 0.55\\text{ pu}$. Thus $|I_{a1}| = 1.0/0.55 = 1.818\\text{ pu}$, and total SLG fault current is: $$|I_f| = 3|I_{a1}| = \\frac{3.0}{0.55} = 5.455\\text{ pu}.$$ (Notice this drops SLG fault current safely below the $1/0.16 = 6.25\\text{ pu}$ 3-phase rating!) Choice A adds plain $X_n$ instead of $3X_n$; Choice B reports $I_{a1}$ only (forgetting $\\times 3$); Choice C ignores $X_n$ completely.",
      "calculatorTip": "Key `3 / (0.16 + 0.16 + 0.05 + 3*0.06) = 5.4545 pu`.",
      "trap": "Remember BOTH factors of 3 in an SLG fault: **$3 X_n$** (and $3 Z_f$) in the denominator, AND **$3 I_{a1}$** for total fault current!"
    },
    {
      "id": "oeepm-44",
      "number": 44,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Computation",
      "twistType": "DLG Fault Total Ground Current",
      "sourceTag": "EE 08–09 · Fault Analysis",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "At a substation bus with per-unit sequence reactances $X_1 = 0.24\\text{ pu}$, $X_2 = 0.24\\text{ pu}$, and $X_0 = 0.12\\text{ pu}$ ($E_a = 1.0\\text{ pu}$), a bolted **Double Line-to-Ground (DLG)** fault occurs ($Z_f = 0$). Compute the positive-sequence current $|I_{a1}|$ and the total fault current flowing into ground $|I_g| = 3|I_{a0}|$.",
      "choices": [
        "$|I_{a1}| = 3.125\\text{ pu},\\; |I_g| = 3.125\\text{ pu}$",
        "$|I_{a1}| = 1.667\\text{ pu},\\; |I_g| = 5.000\\text{ pu}$",
        "$|I_{a1}| = 3.125\\text{ pu},\\; |I_g| = 6.250\\text{ pu}$",
        "$|I_{a1}| = 3.125\\text{ pu},\\; |I_g| = 2.083\\text{ pu}$"
      ],
      "answerIndex": 2,
      "solution": "For a bolted DLG fault, $X_2$ and $X_0$ sit in **parallel**, in series with $X_1$: $X_{\\text{par}} = (0.24\\times 0.12)/(0.24 + 0.12) = 0.08\\text{ pu}$. Positive-sequence current is $|I_{a1}| = 1.0/(0.24 + 0.08) = 3.125\\text{ pu}$. By current division into the zero-sequence branch: $|I_{a0}| = 3.125\\times \\frac{0.24}{0.24 + 0.12} = 2.083\\text{ pu}$. Total ground return current is: $$|I_g| = 3|I_{a0}| = 3(2.0833) = 6.250\\text{ pu}.$$ Choice D stops at $|I_{a0}|$ without multiplying by $3$; Choice B solves an SLG series circuit instead of DLG parallel; Choice A wrongly takes the negative-sequence branch fraction ($0.12/0.36$) instead of the zero-sequence current divider ($X_2/(X_2+X_0)$).",
      "calculatorTip": "Current divider puts the **opposite** branch ($X_2$) on top: $|I_{a0}| = |I_{a1}|\\frac{X_2}{X_2 + X_0}$, then multiply by $3$ for $|I_g|$.",
      "trap": "Because $X_0 < X_2$, the zero-sequence branch draws the **larger** ($2/3$) share of $I_{a1}$—not $1/3$ (Choice A)!"
    },
    {
      "id": "oeepm-45",
      "number": 45,
      "subtopic": "Power System Analysis & Protection (Judgment & Faults)",
      "category": "Computation",
      "twistType": "Overcurrent Relay PSM & Coordination Margin",
      "sourceTag": "EE 08–09 · Protection",
      "path": [
        "EE Professional Subjects",
        "Apparatus, Protection & ETDS",
        "Power System Analysis & Protection (Judgment & Faults)"
      ],
      "prompt": "An upstream backup overcurrent relay (`IEEE 51`) is fed by an `800:5` CT and set to a `125%` current plug setting. For a $6{,}000\\text{ A}$ primary fault that a downstream primary relay clears in $0.28\\text{ s}$, find the upstream relay's **Plug Setting Multiplier (PSM)** and its minimum coordinated operating time if the required Coordination Time Interval (CTI) is $0.35\\text{ s}$.",
      "choices": [
        "$\\text{PSM} = 6.0,\\; t_{\\text{up}} = 0.35\\text{ s}$",
        "$\\text{PSM} = 6.0,\\; t_{\\text{up}} = 0.63\\text{ s}$",
        "$\\text{PSM} = 9.6,\\; t_{\\text{up}} = 0.98\\text{ s}$",
        "$\\text{PSM} = 7.5,\\; t_{\\text{up}} = 0.63\\text{ s}$"
      ],
      "answerIndex": 1,
      "solution": "CT ratio is $\\text{CTR} = 800/5 = 160$, giving secondary fault current $I_{\\text{fault,sec}} = 6{,}000/160 = 37.5\\text{ A}$. Relay tap pickup is $I_{\\text{tap}} = 5\\text{ A} \\times 1.25 = 6.25\\text{ A}$ (equivalently $1{,}000\\text{ A}$ primary pickup). Thus: $$\\text{PSM} = \\frac{37.5}{6.25} = 6.0.$$ To let the downstream breaker clear first before the upstream backup trips, add CTI to downstream clearing time: $t_{\\text{up,min}} = 0.28 + 0.35 = 0.63\\text{ s}$. Choice D omits the `125%` plug setting ($37.5/5 = 7.5$); Choice A forgets to add downstream operating time ($0.28\\text{ s}$); Choice C divides $6{,}000/(6.25\\times 100)$ with wrong CTR.",
      "calculatorTip": "Primary check: $I_{\\text{pickup,prim}} = 800 \\times 1.25 = 1{,}000\\text{ A}$, so $\\text{PSM} = 6{,}000/1{,}000 = 6.0$; $t_{\\text{up}} = t_{\\text{down}} + \\text{CTI}$.",
      "trap": "Upstream backup relays must ALWAYS run slower than downstream primary relays by at least one full CTI (`0.3–0.4 s`), never equal to CTI alone!"
    },
    {
      "id": "oeepm-46",
      "number": 46,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Induction Motor Load Step at Fixed f",
      "sourceTag": "EE 07 · Induction Motors",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A 6-pole, $60\\text{ Hz}$ three-phase squirrel-cage induction motor drives a centrifugal pump steadily at $1{,}176\\text{ rpm}$. A discharge valve opens further, increasing mechanical shaft torque demand while grid voltage, supply frequency, and pole count remain unchanged (staying within the stable motoring region). Which combination accurately describes what changes?",
      "choices": [
        "$N_s$ stays $1{,}200\\text{ rpm}$, $N_r$ drops slightly, slip $s$ and rotor frequency $f_r$ rise, and stator current rises.",
        "Synchronous speed $N_s$ climbs above $1{,}200\\text{ rpm}$, rotor speed holds $1{,}176\\text{ rpm}$, and stator current falls.",
        "$N_s$ stays $1{,}200\\text{ rpm}$, rotor speed rises to $1{,}200\\text{ rpm}$, and slip $s$ shrinks to zero.",
        "Synchronous speed $N_s$ drops below $1{,}200\\text{ rpm}$, slip $s$ stays fixed, and rotor frequency $f_r$ falls."
      ],
      "answerIndex": 0,
      "solution": "Stator rotating-field speed depends solely on supply frequency and poles: $N_s = 120(60)/6 = 1{,}200\\text{ rpm}$ (**unchanged**). Extra mechanical torque slows the rotor slightly ($N_r < 1{,}176\\text{ rpm}$), widening relative speed $(N_s - N_r)$ so **slip $s$ rises**. Higher slip increases induced rotor EMF ($sE_{br}$), **rotor frequency ($f_r = sf$)**, rotor current, developed torque (until matching the pump), and stator current. Choice D wrongly claims load lowers $N_s$; Choice B claims $N_s$ rises; Choice C forgets that $s \\to 0$ drives torque to zero, not higher.",
      "calculatorTip": "Cause-and-effect chain at fixed $(f, P, V)$: **Load $\\uparrow \\implies N_s$ fixed, $N_r \\downarrow, s \\uparrow, f_r \\uparrow, I_2 \\uparrow, I_1 \\uparrow$**.",
      "trap": "Never say heavier shaft load reduces synchronous speed $N_s$—only lowering supply frequency $f$ or increasing poles $P$ lowers $N_s$!"
    },
    {
      "id": "oeepm-47",
      "number": 47,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Super-Synchronous Drive & Power Reversal",
      "sourceTag": "EE 07 · Induction Motors",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A 6-pole, $60\\text{ Hz}$ three-phase induction machine remains wired to a live utility grid while an external water turbine accelerates its shaft to $1{,}230\\text{ rpm}$. What are the slip $s$, operating mode, and directions of real power ($P$) and reactive power ($Q$)?",
      "choices": [
        "$s = +2.5\\%$; continues motoring efficiently while drawing both $P$ and lagging $Q$ from the grid.",
        "$s = -2.5\\%$; induction generator exporting real power $P$ to the grid while still absorbing lagging $Q$ from the grid.",
        "$s = 0\\%$; rotor locks synchronously to $1{,}200\\text{ rpm}$ so neither $P$ nor $Q$ crosses the air gap.",
        "$s = -2.5\\%$; acts as a synchronous condenser exporting both $P$ and leading $Q$ into the grid."
      ],
      "answerIndex": 1,
      "solution": "With $N_s = 120(60)/6 = 1{,}200\\text{ rpm}$ and $N_r = 1{,}230\\text{ rpm}$, slip is $s = (1{,}200 - 1{,}230)/1{,}200 = -0.025$ (**$-2.5\\%$**). Because the rotor now moves faster than the stator field, induced rotor current reverses phase and electromagnetic torque opposes the turbine (**regenerative braking / induction generator mode**), sending **real power $P$ into the grid**. However, lacking a DC rotor field winding, the induction machine MUST still **absorb lagging magnetizing reactive power $Q$ from the grid** to maintain air-gap flux! Choice A drops the minus sign on slip; Choice D wrongly claims an induction generator supplies leading VARs without capacitors; Choice C confuses induction and synchronous machines.",
      "calculatorTip": "Slip sign check: $N_r > N_s \\implies s < 0 \\implies$ **real power reverses ($P$ out to grid)**, while **magnetizing $Q$ still flows IN from grid**.",
      "trap": "An ordinary grid-tied induction generator generates **Watts ($P$)**, NOT **lagging VARs ($Q$)**—if the grid disconnects without self-excitation capacitors, voltage collapses!"
    },
    {
      "id": "oeepm-48",
      "number": 48,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Synchronous Motor V-Curve & Torque Angle",
      "sourceTag": "EE 07 · Synchronous Motors",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A 3-phase synchronous motor drives a constant-torque air compressor while initially **under-excited** (running at $0.85$ lagging PF). The operator gradually **increases DC rotor field current $I_f$** well past normal excitation while shaft load stays unchanged. What happens to shaft speed $N$, torque angle $|\\delta|$, power factor, and armature current $I_a$?",
      "choices": [
        "Speed $N$ slows down like a DC shunt motor with stronger flux; $|\\delta|$ widens toward $90^\\circ$; PF becomes progressively more lagging.",
        "Speed $N$ stays locked at $N_s$; $|\\delta|$ increases as $E_f$ rises; armature current $I_a$ reaches its maximum peak right at unity PF.",
        "Speed $N$ increases proportionally with DC field current $I_f$; $|\\delta|$ stays constant; PF remains $0.85$ lagging; $I_a$ drops steadily to zero.",
        "$N$ stays $N_s$; $|\\delta|$ drops as $E_f$ rises; PF sweeps lag $\\to 1.0 \\to$ lead; $I_a$ dips to a minimum at unity PF then rises."
      ],
      "answerIndex": 3,
      "solution": "A synchronous motor's speed is strictly locked to $N_s = 120f/P$ regardless of DC field current. Raising $I_f$ increases internal EMF $E_f$; since constant shaft power requires $P = (V_L E_L / X_s)\\sin|\\delta| = \\text{const}$, a larger $E_f$ **reduces torque angle $|\\delta|$** (pulling the rotor slightly tighter to the stator field and widening pull-out margin!). Simultaneously, reactive current swings from lagging $\\to$ zero (**unity PF**, minimum $I_a$ at the bottom of the **V-curve**) $\\to$ leading (over-excited, $I_a$ climbs back up). Choices A and C confuse synchronous motors with DC motors; Choice B inverts $|\\delta|$ and V-curve minimum.",
      "calculatorTip": "Constant $P \\propto E_f \\sin|\\delta|$: raising $I_f \\implies E_f \\uparrow \\implies |\\delta| \\downarrow$, PF sweeps **lag $\\to 1.0 \\to$ lead**, and $I_a$ bottoms out at **unity PF**.",
      "trap": "Changing a synchronous motor's DC field current NEVER changes its speed—and stronger excitation **decreases** $|\\delta|$, improving pull-out stability!"
    },
    {
      "id": "oeepm-49",
      "number": 49,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "DC Shunt vs Series Speed & Fault Response",
      "sourceTag": "EE 06 · DC Motors",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "Compare four actions on running DC motors fed from a fixed $240\\text{ V}$ bus: (1) adding resistance in series with a **shunt field**, (2) adding resistance in series with a **shunt armature**, (3) accidentally opening the **shunt field** at light load, and (4) snapping the belt on a **series motor**. Which response set is completely accurate?",
      "choices": [
        "(1) speeds up; (2) slows down; (3) overspeed runaway; (4) overspeed runaway.",
        "(1) slows down steadily; (2) slows down further; (3) overspeed runaway; (4) coasts safely to a smooth standstill.",
        "(1) slows down under load; (2) speeds up above rated speed; (3) coasts safely to a stop; (4) holds rated speed safely.",
        "(1) speeds up rapidly; (2) speeds up further; (3) reverses rotation smoothly; (4) stalls immediately at zero torque."
      ],
      "answerIndex": 0,
      "solution": "From $N \\propto (V_t - I_a R_a)/\\Phi$: (1) adding resistance to the **shunt field** lowers $I_f$ and weakens $\\Phi$, so the motor **speeds up**; (2) adding resistance to the **armature** increases $I_a(R_a + R_{\\text{ext}})$ drop and lowers $E_b$, so the motor **slows down**; (3) opening a lightly loaded shunt field collapses $\\Phi$ toward residual magnetism, causing **overspeed runaway**; (4) snapping a series motor's belt drops load ($I_a \\to 0 \\implies \\Phi \\to 0$), causing **overspeed runaway**! Choices B, C, and D invert field vs. armature resistance effects or misjudge runaway hazards.",
      "calculatorTip": "Golden DC speed relation: $N \\propto \\frac{V_t - I_a R_a}{\\Phi}$ — numerator controls **below base speed** (armature $R$), denominator controls **above base speed** (field weakening).",
      "trap": "Never confuse armature resistance (slows motor) with shunt-field resistance (speeds motor up)!"
    },
    {
      "id": "oeepm-50",
      "number": 50,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Transformer Tap Direction & V/f Limit",
      "sourceTag": "EE 07 · Transformers",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "During peak evening load on a $13.8\\text{ kV}/240\\text{ V}$ distribution feeder, primary voltage sags to $13.1\\text{ kV}$ and customers see low voltage. Which way should the transformer's **HV-side tap changer** be adjusted to boost secondary voltage back toward $240\\text{ V}$—and why are tap changers installed on the HV winding rather than the LV winding?",
      "choices": [
        "Select MORE active HV turns ($+5\\%$) to lower core flux density; LV winding cannot physically support mechanical tap leads.",
        "Move taps on both HV and LV equally so turns ratio $N_1/N_2$ stays constant while cutting winding leakage reactance.",
        "Select MORE active HV turns ($+5\\%$) to raise turns ratio $N_1/N_2$; HV side is chosen because HV line current is much larger.",
        "Select FEWER HV turns ($-5\\%$) to boost $V_2 = V_1(N_2/N_1)$; HV side has lower current and finer turn steps."
      ],
      "answerIndex": 3,
      "solution": "Secondary voltage satisfies $V_2 = V_1 (N_2 / N_1)$. When incoming primary voltage $V_1$ drops to $13.1\\text{ kV}$ ($-5\\%$), restoring $V_2$ requires **reducing active primary turns $N_1$** (selecting the **$-5\\%$ HV tap**, e.g., $13.11\\text{ kV}$ tap) so volts-per-turn $V_1/N_1$ rises back to nominal! Tap changers are placed on the **HV winding** because $I_{\\text{HV}} \\ll I_{\\text{LV}}$ (smaller, cheaper switch contacts with lighter arcing) and the larger turn count allows finer `2.5%` voltage steps. Choices A, B, and C move the tap in the wrong direction or misstate HV current.",
      "calculatorTip": "Verify with numbers: $V_2 = V_1(N_2/N_1)$ — to raise $V_2$ at fixed $V_1$, **decrease $N_1$** (pick the negative tap like `-5%`)!",
      "trap": "Picking `+5%` HV turns when primary voltage sags makes secondary voltage sag **even further**!"
    },
    {
      "id": "oeepm-51",
      "number": 51,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Infinite Bus: Governor vs Excitation Control",
      "sourceTag": "EE 07 · Alternators",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A synchronous generator is synchronized onto a huge **infinite bus** (fixed $60.0\\text{ Hz}$, fixed $13.8\\text{ kV}$). The plant operator increases the **DC field current $I_f$** while keeping the steam turbine **governor throttle completely fixed**. What changes at the generator terminals?",
      "choices": [
        "Generator frequency climbs above $60\\text{ Hz}$ and real power $P$ rises sharply, while reactive power $Q$ stays constant.",
        "Real power $P$ reverses immediately into motoring mode while lagging reactive power $Q$ drops down to zero.",
        "$f$, $V_t$, and $P$ stay fixed ($\\delta$ drops slightly as $E_f$ rises), while the unit exports more lagging $+Q$.",
        "Terminal voltage climbs above $13.8\\text{ kV}$ and torque angle $\\delta$ increases toward $90^\\circ$ as excitation rises."
      ],
      "answerIndex": 2,
      "solution": "An **infinite bus** pins both terminal voltage $V_t = 13.8\\text{ kV}$ and frequency $f = 60.0\\text{ Hz}$ rigidly. Because steam input is unchanged, real electrical power $P = (V_L E_L/X_s)\\sin\\delta$ remains constant—so raising $I_f$ (which raises internal EMF $E_f$) slightly **reduces $\\delta$** while pushing the alternator to **deliver more lagging reactive power ($+Q$, lower lagging PF)** to the grid! To raise real power $P$ (MW), the operator must open the **prime-mover governor throttle** instead. Choices A, B, and D violate infinite-bus clamping or confuse $P$-control with $Q$-control.",
      "calculatorTip": "Decoupled alternator control on an infinite bus: **Governor throttle $\\to$ MW ($P$) & angle $\\delta$**; **DC field current $\\to$ MVAR ($Q$) & PF**.",
      "trap": "On an infinite bus, raising DC field current NEVER raises grid voltage or MW output—it strictly pushes out more lagging MVARs!"
    },
    {
      "id": "oeepm-52",
      "number": 52,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Resonant L/C Scaling What-If",
      "sourceTag": "EE 04 · Resonance & Transients",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A series RLC circuit resonates at $f_0 = 500\\text{ Hz}$ with quality factor $Q = 10$ and bandwidth $BW = 50\\text{ Hz}$. If an engineer replaces $L$ with **$4L$** and $C$ with **$C/4$** while holding resistance $R$ unchanged, what happens to $f_0$, $Q$, and $BW$?",
      "choices": [
        "$f_0$ stays $500\\text{ Hz}$, $Q$ doubles to $20$, and $BW$ halves to $25\\text{ Hz}$.",
        "$f_0$ doubles to $1{,}000\\text{ Hz}$, $Q$ stays $10$, and $BW$ doubles to $100\\text{ Hz}$.",
        "$f_0$ stays $500\\text{ Hz}$, $Q$ drops to $1/4$ ($2.5$), and $BW$ quadruples to $200\\text{ Hz}$.",
        "$f_0$ stays $500\\text{ Hz}$, $Q$ quadruples to $40$, and $BW$ drops to $1/4$ ($12.5\\text{ Hz}$)."
      ],
      "answerIndex": 3,
      "solution": "Check all three formulas under $L' = 4L$, $C' = C/4$, $R' = R$: (1) The product $L'C' = (4L)(C/4) = LC$ is unchanged, so **$f_0 = 1/(2\\pi\\sqrt{LC}) = 500\\text{ Hz}$ stays fixed**; (2) $Q = \\omega_0 L / R = \\frac{1}{R}\\sqrt{L/C}$ scales by $\\sqrt{4/(1/4)} = \\sqrt{16} = 4$, so **$Q$ quadruples from $10$ to $40$**; (3) $BW = f_0/Q = R/(2\\pi L)$ drops to **$1/4$** ($50/4 = 12.5\\text{ Hz}$), giving a much sharper resonance peak! Choice A forgets that **both** $4L$ and $C/4$ contribute (giving $\\sqrt{16}=4$, not $2$); Choice B miscomputes $LC$; Choice C inverts the $L/C$ scaling.",
      "calculatorTip": "Fast cross-check on series RLC: $BW = R/(2\\pi L)$ immediately confirms that $4L$ cuts $BW$ by $4\\times$ ($50 \\to 12.5\\text{ Hz}$), and $Q = f_0/BW = 500/12.5 = 40$!",
      "trap": "Many examinees see $\\sqrt{L/C}$ and say '$4L$ doubles $Q$'—forgetting that $C/4$ in the denominator ALSO multiplies $L/C$ by $4$, giving $\\sqrt{16} = 4\\times$ (not $2\\times$, Choice A)!"
    },
    {
      "id": "oeepm-53",
      "number": 53,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Open Neutral & Lost-Phase 3-Phase Behavior",
      "sourceTag": "EE 05 · Polyphase Circuits",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "In a 4-wire $400/230\\text{ V}$ Wye building panel feeding unbalanced single-phase resistive loads (Phase A heavily loaded, Phase C very lightly loaded), the main **neutral conductor breaks open**. Meanwhile, in a separate factory, a balanced 3-phase Delta heater bank loses **one of its three supply lines**. What happens in each case?",
      "choices": [
        "Phase C (lightest load) gets over-volted while Phase A sags; the Delta heater bank drops to $50\\%$ power.",
        "Phase A gets dangerously over-volted while Phase C sags; the Delta heater bank drops to $2/3$ of original power.",
        "Phase C drops to $0\\text{ V}$ while Phase A rises to $400\\text{ V}$; the Delta heater bank drops to $1/3$ of original power.",
        "All three Wye phases stay balanced at $230\\text{ V}$ because line voltages hold; the Delta heater bank drops to zero."
      ],
      "answerIndex": 0,
      "solution": "When the neutral opens on an unbalanced Wye load, Millman's formula shifts the floating star point $O'$ toward the **heaviest-loaded phase** (smallest impedance, Phase A)—shrinking $V_{AO'}$ and pushing the **lightest-loaded phase (Phase C)** dangerously upward toward $400\\text{ V}$! On the balanced Delta resistor bank (normal power $P_\\Delta = 3 V_L^2/R$), opening **one supply line** leaves one resistor across $V_L$ ($V_L^2/R$) in parallel with the other two in series across $V_L$ ($V_L^2/(2R)$), totaling $1.5 V_L^2/R = \\mathbf{50\\%}$ of original power! (Note: losing one internal Delta **branch** drops power to $2/3$, whereas losing one **supply line** drops it to $1/2$.) Choices B, C, and D flip which phase overvolts or confuse lost-branch ($2/3$) with lost-line ($1/2$).",
      "calculatorTip": "Open-neutral anchor: **Lightest load = Highest overvoltage**. Lost-phase heater anchor: **Delta lose 1 leg $= 2/3$**, **Delta OR Wye lose 1 supply line $= 1/2$**!",
      "trap": "Do not mix up opening a single Delta **resistor leg** ($2/3$ power) with blowing a Delta **supply line fuse** ($1/2$ power)!"
    },
    {
      "id": "oeepm-54",
      "number": 54,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Concept/Twist",
      "twistType": "Switching Continuity at t = 0+ & Kickback",
      "sourceTag": "EE 04 · Transients",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A DC electromagnet coil ($L = 2\\text{ H}$, $R = 10\\,\\Omega$) carries a steady $12\\text{ A}$ current when a knife switch in series with the supply suddenly opens (with no protection across the coil). At $t = 0^+$ just after opening, what physical continuity law causes violent contact arcing, and how does a **flyback diode or field discharge resistor** protect the coil?",
      "choices": [
        "$i_L$ cannot jump to $0$, spiking $v_L = L\\,di/dt$; a parallel diode or resistor gives $i_L$ a safe decay loop.",
        "Inductor voltage cannot jump instantaneously; the parallel diode increases $di/dt$ to break the arc faster across contacts.",
        "Capacitive charge inside the copper turns reverses supply polarity; the parallel diode blocks steady DC during normal operation.",
        "Inductor current instantly jumps to $24\\text{ A}$ in the reverse direction; the discharge resistor permanently shorts the DC bus."
      ],
      "answerIndex": 0,
      "solution": "Because magnetic energy $W = \\frac{1}{2}LI^2$ cannot disappear instantaneously, **inductor current cannot jump instantaneously** ($i_L(0^+) = i_L(0^-) = 12\\text{ A}$), whereas **inductor voltage CAN jump instantaneously**! Opening the series switch tries to force $di/dt \\to -\\infty$, inducing a huge reversed-polarity spike $v_L = L\\,di/dt$ (**inductive kickback**) that ionizes air across the switch contacts and can punch through coil insulation. Wiring a **flyback diode** (reverse-biased during normal DC) or **field discharge resistor** across the coil provides a closed freewheeling loop so the $12\\text{ A}$ decays smoothly with $\\tau = L/R_{\\text{loop}}$. Choices B, C, and D confuse voltage vs. current continuity or diode function.",
      "calculatorTip": "Continuity laws at $t = 0^+$: **$v_C$ continuous** ($i_C$ can jump); **$i_L$ continuous** ($v_L$ can jump—causing inductive kickback!).",
      "trap": "An inductor resists sudden **current** changes—its **voltage** jumps as high as necessary to keep current flowing!"
    },
    {
      "id": "oeepm-55",
      "number": 55,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Computation",
      "twistType": "Parallel Transformer Load Sharing & Limit",
      "sourceTag": "EE 07 · Transformers",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "Two transformers with identical voltage ratios and $X/R$ ratios run in parallel: Unit A is rated $1{,}000\\text{ kVA}$ ($Z_A = 4.0\\%$) and Unit B is rated $500\\text{ kVA}$ ($Z_B = 5.0\\%$). When feeding a shared $1{,}050\\text{ kVA}$ load, find each unit's kVA share AND the maximum total load the bank can supply without overloading either unit.",
      "choices": [
        "$S_A = 700\\text{ kVA},\\; S_B = 350\\text{ kVA}$; max bank load $= 1{,}500\\text{ kVA}$",
        "$S_A = 750\\text{ kVA},\\; S_B = 300\\text{ kVA}$; max bank load $= 1{,}750\\text{ kVA}$",
        "$S_A = 583\\text{ kVA},\\; S_B = 467\\text{ kVA}$; max bank load $= 1{,}125\\text{ kVA}$",
        "$S_A = 750\\text{ kVA},\\; S_B = 300\\text{ kVA}$; max bank load $= 1{,}400\\text{ kVA}$"
      ],
      "answerIndex": 3,
      "solution": "Convert both impedances to a common $1{,}000\\text{ kVA}$ base: $Z_{A,\\text{base}} = 0.04\\text{ pu}$ and $Z_{B,\\text{base}} = 0.05(1{,}000/500) = 0.10\\text{ pu}$. Load splits inversely with common-base impedance (equivalently $S_A/S_B = (S_{rA}/\\%Z_A)/(S_{rB}/\\%Z_B) = 250/100 = 2.5$): $$S_A = 1{,}050\\left(\\frac{0.10}{0.04 + 0.10}\\right) = 750\\text{ kVA}, \\quad S_B = 1{,}050 - 750 = 300\\text{ kVA}.$$ Unit A has the smaller nameplate $\\%Z$ ($4\\% < 5\\%$), so it hits its $1{,}000\\text{ kVA}$ ceiling first—at that instant $S_B = 1{,}000/2.5 = 400\\text{ kVA}$, capping total safe bank load at **$1{,}400\\text{ kVA}$** (not $1{,}500\\text{ kVA}$!). Choice A ignores unequal $\\%Z$ and splits strictly by kVA rating; Choice C forgets to put $Z_B$ on the common $1{,}000\\text{ kVA}$ base; Choice B lets Unit B hit $500\\text{ kVA}$ (overloading Unit A to $1{,}250\\text{ kVA}$!).",
      "calculatorTip": "Fast ratio: compute $k_i = S_{\\text{rated},i} / \\%Z_i$ (`1000/4 = 250`, `500/5 = 100`), then $S_A = S_L(250/350)$ and max load $= 1{,}000(350/250) = 1{,}400\\text{ kVA}$!",
      "trap": "Never compare per-unit impedances directly across different kVA ratings without converting to a **common kVA base** (Choice C)!"
    },
    {
      "id": "oeepm-56",
      "number": 56,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Computation",
      "twistType": "Induction Motor Reverse Power Waterfall",
      "sourceTag": "EE 07 · Induction Motors",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A 6-pole, $60\\text{ Hz}$ three-phase induction motor delivers $55.2\\text{ kW}$ of net shaft output power at $1{,}140\\text{ rpm}$. If mechanical friction and windage losses total $1.8\\text{ kW}$, calculate its air-gap power $P_{\\text{ag}}$ and rotor copper loss $P_{\\text{rcu}}$.",
      "choices": [
        "$P_{\\text{ag}} = 59.85\\text{ kW},\\; P_{\\text{rcu}} = 2{,}850\\text{ W}$",
        "$P_{\\text{ag}} = 60.00\\text{ kW},\\; P_{\\text{rcu}} = 3{,}000\\text{ W}$",
        "$P_{\\text{ag}} = 58.11\\text{ kW},\\; P_{\\text{rcu}} = 2{,}905\\text{ W}$",
        "$P_{\\text{ag}} = 60.00\\text{ kW},\\; P_{\\text{rcu}} = 2{,}850\\text{ W}$"
      ],
      "answerIndex": 1,
      "solution": "Synchronous speed is $N_s = 120(60)/6 = 1{,}200\\text{ rpm}$, so slip is $s = (1{,}200 - 1{,}140)/1{,}200 = 0.05$. Climb backward up the power waterfall: add rotational losses to net shaft output first to obtain gross developed power $P_{\\text{dev}} = 55.2 + 1.8 = 57.0\\text{ kW}$. Using $P_{\\text{ag}} : P_{\\text{rcu}} : P_{\\text{dev}} = 1 : s : (1 - s)$: $$P_{\\text{ag}} = \\frac{P_{\\text{dev}}}{1 - s} = \\frac{57.0}{0.95} = 60.00\\text{ kW}, \\quad P_{\\text{rcu}} = s P_{\\text{ag}} = 0.05(60{,}000) = 3{,}000\\text{ W}.$$ Choice C forgets to add $1.8\\text{ kW}$ friction/windage before dividing by $0.95$; Choice D and Choice A multiply $s \\times P_{\\text{dev}} = 0.05(57{,}000) = 2{,}850\\text{ W}$ instead of $s \\times P_{\\text{ag}}$.",
      "calculatorTip": "Always add friction/windage to $P_{\\text{sh}}$ FIRST to get $P_{\\text{dev}}$, then divide by $(1-s)$ to get $P_{\\text{ag}}$, then multiply by $s$ for $P_{\\text{rcu}}$.",
      "trap": "Forgetting to restore $P_{\\text{rot}} = 1.8\\text{ kW}$ before dividing by $(1-s)$ produces $58.11\\text{ kW}$ (Choice C)."
    },
    {
      "id": "oeepm-57",
      "number": 57,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Computation",
      "twistType": "Combined Armature-R & Field Weakening",
      "sourceTag": "EE 06 · DC Motors",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A $240\\text{ V}$ DC shunt motor ($R_a = 0.40\\,\\Omega$) spins at $1{,}200\\text{ rpm}$ while drawing $I_{a1} = 25\\text{ A}$. Next, an external $1.60\\,\\Omega$ resistor is inserted in series with the armature AND field flux is weakened by $15\\%$, resulting in $I_{a2} = 20\\text{ A}$. Find the new steady speed $N_2$.",
      "choices": [
        "$1{,}227.6\\text{ rpm}$",
        "$1{,}276.7\\text{ rpm}$",
        "$1{,}043.5\\text{ rpm}$",
        "$887.0\\text{ rpm}$"
      ],
      "answerIndex": 0,
      "solution": "Compute initial and final back EMFs using total armature-circuit resistance ($R_a + R_{\\text{ext}} = 0.40 + 1.60 = 2.00\\,\\Omega$): $$E_{b1} = 240 - 25(0.40) = 230.0\\text{ V}, \\quad E_{b2} = 240 - 20(2.00) = 200.0\\text{ V}.$$ Because $N \\propto E_b/\\Phi$ and $\\Phi_2 = 0.85\\Phi_1$ (field weakened by $15\\%$): $$N_2 = 1{,}200\\left(\\frac{200.0}{230.0}\\right)\\left(\\frac{1}{0.85}\\right) = 1{,}227.6\\text{ rpm}.$$ Choice C ignores field weakening ($1{,}200 \\times 200/230$); Choice D multiplies by $0.85$ instead of dividing; Choice B forgets internal $R_a = 0.40\\,\\Omega$ inside $E_{b2}$.",
      "calculatorTip": "Key `1200 * (200 / 230) / 0.85 = 1227.6 rpm`—notice field weakening ($1/0.85$) slightly outweighs the armature voltage drop ($200/230$)!",
      "trap": "Do not drop internal $R_a$ when adding $R_{\\text{ext}}$ (Choice B), and always put $\\Phi_2$ in the **denominator** (Choice D)!"
    },
    {
      "id": "oeepm-58",
      "number": 58,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Computation",
      "twistType": "Series Resonance Synthesis & Voltage Stress",
      "sourceTag": "EE 04 · Resonance",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A series RLC circuit with $R = 8.0\\,\\Omega$ is excited by $V_s = 12\\text{ V}_{\\text{rms}}$ and tuned to resonate at $f_0 = 1{,}000\\text{ Hz}$ with quality factor $Q = 25$. Calculate the required inductance $L$, half-power bandwidth $BW$, and the RMS capacitor voltage $V_C$ at resonance.",
      "choices": [
        "$L = 31.83\\text{ mH},\\; BW = 40.0\\text{ Hz},\\; V_C = 12.0\\text{ V}$",
        "$L = 31.83\\text{ mH},\\; BW = 40.0\\text{ Hz},\\; V_C = 300.0\\text{ V}$",
        "$L = 200.0\\text{ mH},\\; BW = 25.0\\text{ Hz},\\; V_C = 300.0\\text{ V}$",
        "$L = 15.92\\text{ mH},\\; BW = 80.0\\text{ Hz},\\; V_C = 150.0\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "At resonance, $Q = \\omega_0 L / R \\implies X_{L0} = Q R = 25(8.0) = 200\\,\\Omega$, so: $$L = \\frac{X_{L0}}{2\\pi f_0} = \\frac{200}{2\\pi(1{,}000)} = 31.83\\text{ mH}.$$ Half-power bandwidth is $BW = f_0 / Q = 1{,}000 / 25 = 40.0\\text{ Hz}$. Because $Z(f_0) = R = 8\\,\\Omega$, resonant current is $I_{\\max} = 12/8 = 1.5\\text{ A}$, producing magnified capacitor voltage: $$V_C = I_{\\max} X_{C0} = Q V_s = 25(12) = 300.0\\text{ V}_{\\text{rms}}.$$ Choice A ignores resonant voltage magnification ($V_C = V_s$); Choice C confuses $X_{L0} = 200\\,\\Omega$ with $L$ in mH and swaps $Q$ and $BW$; Choice D halves $Q$.",
      "calculatorTip": "Key `25*8/(2*pi*1000)*1000 = 31.83 mH`, `1000/25 = 40 Hz`, and `25*12 = 300 V`.",
      "trap": "Even with a harmless $12\\text{ V}$ supply, $Q = 25$ boosts individual $V_L$ and $V_C$ to **$300\\text{ V}$** (180° out of phase so their sum cancels!)."
    },
    {
      "id": "oeepm-59",
      "number": 59,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Computation",
      "twistType": "Two-Wattmeter Negative Reading (PF < 0.5)",
      "sourceTag": "EE 05 · Polyphase Circuits",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A lightly loaded balanced 3-phase induction motor is tested by the two-wattmeter method. Wattmeter 1 reads $+9.0\\text{ kW}$, while Wattmeter 2 deflects backward and reads $3.0\\text{ kW}$ after its potential-coil leads are reversed. Determine total 3-phase real power $P$, reactive power $Q$, and motor power factor.",
      "choices": [
        "$P = 6.0\\text{ kW},\\; Q = 10.39\\text{ kVAR},\\; \\text{PF} = 0.500\\text{ lagging}$",
        "$P = 12.0\\text{ kW},\\; Q = 10.39\\text{ kVAR},\\; \\text{PF} = 0.756\\text{ lagging}$",
        "$P = 6.0\\text{ kW},\\; Q = 20.78\\text{ kVAR},\\; \\text{PF} = 0.277\\text{ lagging}$",
        "$P = 12.0\\text{ kW},\\; Q = 20.78\\text{ kVAR},\\; \\text{PF} = 0.500\\text{ lagging}$"
      ],
      "answerIndex": 2,
      "solution": "Because Wattmeter 2's potential coil was reversed to read upscale, enter **$W_2 = -3.0\\text{ kW}$**! Algebraic sums give: $$P = W_1 + W_2 = 9.0 + (-3.0) = 6.0\\text{ kW}$$ $$Q = \\sqrt{3}(W_1 - W_2) = \\sqrt{3}\\bigl[9.0 - (-3.0)\\bigr] = 12\\sqrt{3} \\approx 20.78\\text{ kVAR}$$ $$\\tan\\theta = \\frac{Q}{P} = \\frac{20.785}{6.0} = 2\\sqrt{3} \\implies \\theta = 73.90^\\circ, \\quad \\text{PF} = \\cos(73.90^\\circ) = 0.277\\text{ lagging}.$$ Choice B forgets the minus sign on $W_2$; Choice A mistakenly computes $W_1 - |W_2| = 6\\text{ kW}$ inside $Q$; Choice D adds $P = 12\\text{ kW}$ while keeping $Q = 20.78\\text{ kVAR}$.",
      "calculatorTip": "Whenever one wattmeter had to be reversed, **$W_2 < 0$** immediately guarantees **$\\text{PF} < 0.50$** (instantly eliminating Choices A, B, and D!).",
      "trap": "Forgetting the double negative in $W_1 - W_2 = 9 - (-3) = 12\\text{ kW}$ drops $Q$ to half ($10.39\\text{ kVAR}$, Choice A)!"
    },
    {
      "id": "oeepm-60",
      "number": 60,
      "subtopic": "Machines & Circuits — What Changes & Equipment Principles",
      "category": "Computation",
      "twistType": "Post-Switch RL Transient (Nonzero Final State)",
      "sourceTag": "EE 04 · Transients",
      "path": [
        "EE Professional Subjects",
        "DC Machines, Transformers & AC Machinery",
        "Machines & Circuits — What Changes & Equipment Principles"
      ],
      "prompt": "A $48\\text{ V}$ DC source feeds a $6\\,\\Omega$ resistor in series with a $0.80\\text{ H}$ inductor until steady state is reached. At $t = 0$, a switch opens to insert an additional $10\\,\\Omega$ resistor in series with the same $48\\text{ V}$ loop (making total post-switch resistance $16\\,\\Omega$). Calculate the post-switch time constant $\\tau$ and exact inductor current $i_L(t)$ at $t = 50\\text{ ms}$.",
      "choices": [
        "$\\tau = 133.3\\text{ ms},\\; i_L(50\\text{ ms}) = 6.44\\text{ A}$",
        "$\\tau = 50.0\\text{ ms},\\; i_L(50\\text{ ms}) = 2.94\\text{ A}$",
        "$\\tau = 50.0\\text{ ms},\\; i_L(50\\text{ ms}) = 6.16\\text{ A}$",
        "$\\tau = 50.0\\text{ ms},\\; i_L(50\\text{ ms}) = 4.84\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Before switching ($t = 0^-$), the inductor acts as a DC short: $i_L(0^+) = i_L(0^-) = 48/6 = 8.0\\text{ A}$. After switching ($t > 0$), total series resistance is $R_{\\text{th}} = 6 + 10 = 16\\,\\Omega$, giving final steady current $i_L(\\infty) = 48/16 = 3.0\\text{ A}$ and post-switch time constant $\\tau = L/R_{\\text{th}} = 0.80/16 = 0.050\\text{ s}$ ($50.0\\text{ ms}$). At $t = 50\\text{ ms} = 1\\tau$: $$i_L(50\\text{ ms}) = 3.0 + (8.0 - 3.0)e^{-1} = 3.0 + 5.0(0.3679) = 4.84\\text{ A}.$$ Choice A mistakenly uses pre-switch $R = 6\\,\\Omega$ for $\\tau$; Choice B assumes current decays to $0\\text{ A}$ ($8e^{-1}$); Choice C uses $(1 - e^{-1})$ instead of $e^{-1}$ on the decaying gap ($3 + 5(0.632) = 6.16\\text{ A}$).",
      "calculatorTip": "Universal first-order check: $x(1\\tau) = x(\\infty) + 0.3679[x(0^+) - x(\\infty)] = 3 + 0.3679(5) = 4.84\\text{ A}$.",
      "trap": "Always compute **both** $i_L(\\infty)$ and $\\tau = L/R_{\\text{th}}$ from the **post-switch** ($t > 0$) circuit—never the pre-switch circuit (Choice A)!"
    }
  ]
});
