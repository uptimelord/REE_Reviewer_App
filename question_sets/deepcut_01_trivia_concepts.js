window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "deepcut_01_trivia_concepts",
  "title": "Deep-Cut Concepts, Quirky Terms & Real-World Applications",
  "shortTitle": "Deep-Cut Concepts & Trivia",
  "subject": "Cross-Subject Deep Cuts",
  "weekTag": "Deep-Cut Concepts",
  "recommendedMinutes": 45,
  "description": "40 verified PRC/Excel-style conceptual trivia, hidden-property, and real-world engineering application drills spanning ESAS (Chem, Physics 1–2, Econ, Computer/Logic), Mathematics (EDA, Numerical Methods), and EE 01 Electromagnetics.",
  "questions": [
    {
      "id": "dc-01",
      "number": 1,
      "subtopic": "Nuclear Chemistry",
      "category": "Concept/Twist",
      "twistType": "SI vs. Non-SI Unit Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A nuclear plant radiation monitor counts how many unstable atomic nuclei decay every second in a coolant sample. What is the **official SI unit** of this radioactive activity?",
      "choices": [
        "Gray ($\\text{Gy}$)",
        "Curie ($\\text{Ci}$)",
        "Becquerel ($\\text{Bq}$)",
        "Sievert ($\\text{Sv}$)"
      ],
      "answerIndex": 2,
      "solution": "The **Becquerel ($\\text{Bq}$)** is the official SI unit of radioactive activity, defined as exactly $1$ nuclear disintegration per second ($1\\text{ Bq} = 1\\text{ s}^{-1}$). Keep the four radiation units clearly separated: **Curie ($\\text{Ci}$)** is an older non-SI activity unit ($1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$), **Gray ($\\text{Gy}$)** measures physical radiation energy absorbed per kilogram ($1\\text{ J/kg}$), and **Sievert ($\\text{Sv}$)** measures biological equivalent dose weighted by how damaging the radiation is to human tissue.",
      "calculatorTip": "Memory hook: **B**ecquerel = **B**reakdowns per second (official SI); **C**urie = old **C**lassic unit ($3.7 \\times 10^{10}\\text{ Bq}$); **G**ray = energy **G**iven per kg; **S**ievert = **S**ickness / biological risk.",
      "trap": "Choice B (Curie) is the classic trap—it also measures decay activity, so hasty readers grab it while missing the words **official SI unit**. Choices A (Gray) and D (Sievert) measure dose rather than decay rate.",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-02",
      "number": 2,
      "subtopic": "Nuclear Chemistry",
      "category": "Engineering Application",
      "twistType": "Penetrating vs. Ionizing Power Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "While designing shielding around an industrial radiography source, an engineer must stop the **most penetrating** type of radioactive emission. Which emission carries zero mass and zero electric charge, requiring thick lead or high-density concrete walls to attenuate effectively?",
      "choices": [
        "Gamma ray ($\\gamma$)",
        "Alpha particle ($\\alpha$)",
        "Beta particle ($\\beta^-$)",
        "Positron ($\\beta^+$)"
      ],
      "answerIndex": 0,
      "solution": "A **gamma ray ($\\gamma$)** is a high-energy electromagnetic photon with zero rest mass and zero electric charge. Because it does not tug strongly on passing atomic electrons the way charged particles do, it penetrates far deeper into matter and requires dense shielding such as thick lead or high-density concrete. By contrast, heavy $+2$ **alpha particles** ($\\text{He}^{2+}$ nuclei) are blocked by a single sheet of paper or dead skin, while lighter **beta particles** (fast electrons) and **positrons** (positive anti-electrons) are stopped by a few millimeters of aluminum or plastic.",
      "calculatorTip": "Shielding ladder from weakest to strongest: **Paper stops $\\alpha$ $\\to$ Aluminum stops $\\beta$ $\\to$ Thick Lead/Concrete attenuates $\\gamma$**.",
      "trap": "Do not confuse **ionizing power** with **penetrating power**. Alpha particles (Choice B) ionize matter the most intensely at close range precisely because they dump all their energy right away—which makes them the **least** penetrating!",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-03",
      "number": 3,
      "subtopic": "Electrochemistry",
      "category": "Engineering Application",
      "twistType": "Sign-Flip Polarity Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A substation lead-acid battery bank switches back and forth between discharging as a **galvanic cell** during power outages and recharging as an **electrolytic cell** from a rectifier. Across **both** operating modes, what ALWAYS takes place at the **anode**?",
      "choices": [
        "Reduction, and its terminal polarity stays permanently negative ($-$) in both modes.",
        "Reduction, regardless of whether its terminal polarity is negative or positive.",
        "Oxidation, and its terminal polarity stays permanently negative ($-$) in both modes.",
        "Oxidation, regardless of whether its terminal polarity is negative or positive."
      ],
      "answerIndex": 3,
      "solution": "By universal chemical definition, **oxidation** (loss of electrons) ALWAYS happens at the **anode**, and **reduction** (gain of electrons) ALWAYS happens at the **cathode**—in every electrochemical cell ever built. What trips engineers up is that the electrical polarity sign **flips** between modes: during spontaneous discharge (galvanic cell), the anode is negative ($-$); during forced recharging or electroplating (electrolytic cell), the external charger drives the reaction backward so the positive ($+$) terminal acts as the anode!",
      "calculatorTip": "Lock in **AN OX / RED CAT** (both vowels together, both consonants together) and **OIL RIG** (**O**xidation **I**s **L**oss of electrons, **R**eduction **I**s **G**ain). Never identify anode/cathode by `+` or `-` alone!",
      "trap": "Choice C catches people who memorize 'anode is negative' from disposable AA dry cells—true ONLY while discharging as a galvanic cell, and false while recharging or electroplating!",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-04",
      "number": 4,
      "subtopic": "Electrochemistry",
      "category": "Concept/Twist",
      "twistType": "Primary vs. Secondary Cell Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "An emergency switchgear flashlight relies on a **primary electrochemical cell**, meaning its internal chemical reaction is effectively irreversible and the cell is discarded once depleted. Which battery below is a textbook **primary cell**?",
      "choices": [
        "Lead-acid automotive battery",
        "Zinc-carbon dry cell",
        "Lithium-ion laptop cell",
        "Nickel-cadmium ($\\text{NiCd}$) substation cell"
      ],
      "answerIndex": 1,
      "solution": "A **primary cell** is built for one-way discharge—once its active chemicals are consumed, forcing reverse current cannot cleanly rebuild the original electrodes and may cause gas buildup or leakage. The classic **zinc-carbon dry cell** (along with standard disposable alkaline AA/AAA cells) is a primary cell. By contrast, **lead-acid**, **lithium-ion**, and **nickel-cadmium ($\\text{NiCd}$)** batteries are **secondary (storage) cells** engineered to be recharged hundreds or thousands of times.",
      "calculatorTip": "Memory hook: **Primary = single Pass** (use once and dispose, e.g., dry cell); **Secondary = Second life** (rechargeable, e.g., lead-acid, Li-ion, NiCd).",
      "trap": "Do not equate 'dry' with 'non-rechargeable' or 'wet' with 'rechargeable' as a blanket rule—modern sealed Li-ion and NiCd packs have no sloshing liquid electrolyte either, yet they are rechargeable secondary cells, whereas the classic dry cell is strictly primary.",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-05",
      "number": 5,
      "subtopic": "Fuels & Organic Chemistry",
      "category": "Engineering Application",
      "twistType": "Natural Gas vs. LPG Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Combined-cycle gas turbine (CCGT) power plants burn pipeline **natural gas** piped from offshore reserves. What is the **primary chemical constituent** (typically $70\\%$ to $95\\%$ by volume) of natural gas?",
      "choices": [
        "Propane ($\\text{C}_3\\text{H}_8$)",
        "Butane ($\\text{C}_4\\text{H}_{10}$)",
        "Methane ($\\text{CH}_4$)",
        "Ethane ($\\text{C}_2\\text{H}_6$)"
      ],
      "answerIndex": 2,
      "solution": "**Natural gas** consists overwhelmingly of **methane ($\\text{CH}_4$)**—the simplest, lightest hydrocarbon with one carbon atom—mixed with smaller percentages of ethane ($\\text{C}_2\\text{H}_6$) and trace gases. Because pure methane is colorless and odorless, utilities add a tiny trace of mercaptan so gas leaks smell unmistakable. By contrast, pressurized household cooking cylinders (**LPG**, Liquefied Petroleum Gas) are primarily **propane ($\\text{C}_3\\text{H}_8$)** and **butane ($\\text{C}_4\\text{H}_{10}$)**, which liquefy easily at room temperature under modest pressure.",
      "calculatorTip": "Quick fuel split: **Pipeline Natural Gas / Biogas = Methane ($\\text{CH}_4$)**; **Household LPG Tank = Propane ($\\text{C}_3\\text{H}_8$) + Butane ($\\text{C}_4\\text{H}_{10}$)**.",
      "trap": "Choices A (propane) and B (butane) are the main ingredients of **LPG** cooking tanks, not pipeline natural gas! Choice D (ethane) is only a minor secondary fraction (usually under $10\\%$).",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-06",
      "number": 6,
      "subtopic": "Crystal Structures & Materials",
      "category": "Concept/Twist",
      "twistType": "Atom-Sharing Counting Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Copper and aluminum—the two main electrical conductor metals—crystallize in a **Face-Centered Cubic (FCC)** lattice. What is the smallest repeating 3D building block of a crystal called, and how many **net atoms** belong inside a single **FCC** block?",
      "choices": [
        "Bravais node; $2$ net atoms",
        "Unit cell; $2$ net atoms",
        "Lattice grain; $6$ net atoms",
        "Unit cell; $4$ net atoms"
      ],
      "answerIndex": 3,
      "solution": "The smallest repeating 3D box that builds an entire crystal when stacked in all directions is the **unit cell**. In a **Face-Centered Cubic (FCC)** cube, $8$ corner atoms are each shared by $8$ adjacent cubes ($8 \\times \\frac{1}{8} = 1$ atom) and $6$ face-center atoms are each shared by $2$ adjacent cubes ($6 \\times \\frac{1}{2} = 3$ atoms), giving **$1 + 3 = 4$ net atoms per unit cell**. Memorize all four board-exam counts: **Simple Cubic (SC) $= 1$**, **Body-Centered Cubic (BCC) $= 2$**, **Face-Centered Cubic (FCC) $= 4$**, and **Hexagonal Close-Packed (HCP) $= 6$** (conventional cell).",
      "calculatorTip": "FCC count: `8 × (1/8) + 6 × (1/2) = 1 + 3 = 4`. Remember the clean doubling ladder for cubic lattices: **SC = 1, BCC = 2, FCC = 4** (plus **HCP = 6**).",
      "trap": "Choice B ($2$ atoms) is **BCC** (such as room-temperature iron), not FCC; Choice C ($6$ atoms) confuses FCC with **HCP** (magnesium/zinc) and misnames the unit cell. Never count raw dots ($8 + 6 = 14$) without accounting for neighbor sharing!",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-07",
      "number": 7,
      "subtopic": "Solid-State Materials",
      "category": "Engineering Application",
      "twistType": "Metal vs. Semiconductor Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Overhead copper and aluminum transmission lines grow more resistive on hot afternoons, and adding even small alloying impurities raises their resistivity further. Microscopically, what causes the electrical resistivity of a **pure metal** to rise with higher temperature and added impurities?",
      "choices": [
        "Stronger thermal lattice vibrations (phonons) and crystal impurities scatter conduction electrons more often.",
        "Higher temperatures re-trap free conduction electrons back into tightly bound inner atomic valence shells.",
        "Foreign impurity atoms and heating lock positive metal ions rigidly in place so electrons cannot drift past.",
        "Higher temperatures widen the metal's forbidden energy band gap so fewer electrons reach the conduction band."
      ],
      "answerIndex": 0,
      "solution": "Pure metals already have an enormous sea of free conduction electrons at all ordinary temperatures—resistance rises NOT because electrons disappear, but because moving electrons bump into more obstacles (**scattering**). Heating makes the positive metal ions vibrate harder around their lattice sites (**phonons**), turning an orderly corridor into a jostling crowd. Foreign alloying atoms distort the regular crystal spacing even when cold, adding permanent extra scattering sites (Matthiessen's rule: $\\rho_{\\text{total}} = \\rho_{\\text{thermal}}(T) + \\rho_{\\text{impurity}}$).",
      "calculatorTip": "Contrast rule: **Metals have a POSITIVE temp coefficient** (hotter $\\to$ more lattice shaking $\\to$ higher $R$); **Semiconductors have a NEGATIVE temp coefficient** (hotter $\\to$ far more freed electrons/holes $\\to$ lower $R$).",
      "trap": "Choice B is backwards—heat never destroys free electrons in a metal; Choice D borrows a semiconductor band-gap explanation, even though metals have overlapping valence and conduction bands (zero band gap)!",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-08",
      "number": 8,
      "subtopic": "Periodic Trends",
      "category": "Concept/Twist",
      "twistType": "Look-Alike Terminology Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "In periodic-table chemistry, both **electron affinity** and **electronegativity** generally increase moving right and upward toward the halogens. How do these two properties actually differ?",
      "choices": [
        "Electron affinity is the energy required to remove an electron from a neutral gaseous atom, whereas electronegativity is the energy released by nuclear bonding.",
        "Electron affinity is the energy change when a gaseous atom gains an electron, whereas electronegativity measures an atom's pull on shared bond electrons.",
        "Electron affinity applies strictly to valence electrons in isolated alkali metals, whereas electronegativity applies strictly to closed-shell noble gases.",
        "Both quantities measure the exact same electrostatic attraction on inner core electrons, differing only in whether joules or Pauling units are reported."
      ],
      "answerIndex": 1,
      "solution": "Keep the three periodic-table electron terms cleanly separated by physical situation: (1) **Ionization energy** is the energy required to **pull an electron off** an isolated gaseous atom ($X \\to X^+ + e^-$); (2) **Electron affinity** is the energy change when an **isolated gaseous atom captures an extra electron** ($X + e^- \\to X^-$, where chlorine has the largest magnitude); and (3) **Electronegativity** is a dimensionless index (Pauling scale, topped by fluorine at $4.0$) measuring how strongly an atom pulls **shared electrons inside a chemical bond** with another atom.",
      "calculatorTip": "Solo vs. Bonded hook: **Affinity = Alone** (isolated gas atom adding $1\\,e^-$); **Electronegativity = Engaged in a bond** (pulling shared electrons; **F**luorine is #1); **Ionization = Incur cost to remove $e^-$**.",
      "trap": "Choice A actually defines **ionization energy** in its first clause! Choice D is the most common board-exam blur because both properties share almost the same periodic-table arrows, yet one is a solo-atom energy and the other is a bonded-atom tug-of-war scale.",
      "path": [
        "ESAS",
        "Chemistry",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-09",
      "number": 9,
      "subtopic": "Heat Transfer",
      "category": "Engineering Application",
      "twistType": "Natural vs. Forced Convection Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Inside an ONAN (Oil Natural, Air Natural) power transformer, hot mineral oil around the energized core and windings expands, becomes less dense, and rises toward the radiator fins while cooler, denser oil sinks to the bottom—**without any mechanical pump**. Which mode of heat transfer is primarily cooling the core via this oil loop?",
      "choices": [
        "Thermal radiation",
        "Forced convection",
        "Pure thermal conduction",
        "Natural convection"
      ],
      "answerIndex": 3,
      "solution": "Buoyancy-driven fluid circulation with no pump or fan is **natural (free) convection**: warm oil expands, becomes slightly lighter per liter, and floats upward while heavier, cooler oil drops down to take its place, continuously carrying heat from the windings to the cooling radiators. (Adding an oil pump or external blower changes the cooling mode to **forced convection**, labeled `F` as in ONAF or OFAF.)",
      "calculatorTip": "Decode the transformer cooling tag right from the letters: **ONAN = Oil Natural, Air Natural** (both natural convection); **F** in **ONAF/OFAF** means **Forced** (fans or pumps pushing the fluid).",
      "trap": "Choice B (forced convection) requires an external pump or blower, which the prompt explicitly rules out. Choice C (conduction) transfers heat through solid copper and paper insulation, not bulk buoyant fluid circulation.",
      "path": [
        "ESAS",
        "Physics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-10",
      "number": 10,
      "subtopic": "Elasticity & Material Properties",
      "category": "Concept/Twist",
      "twistType": "Modulus vs. Ratio Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "When an aluminum transmission conductor is pulled lengthwise under tension, its cross-sectional diameter slightly thins at the same time. Inside the linear elastic region, what is the negative ratio of **lateral (transverse) strain** to **longitudinal (axial) strain** called?",
      "choices": [
        "Young's modulus ($E$)",
        "Poisson's ratio ($\\nu$)",
        "Shear modulus ($G$)",
        "Bulk modulus ($K$)"
      ],
      "answerIndex": 1,
      "solution": "**Poisson's ratio ($\\nu$)** measures how much a material thins sideways when stretched lengthwise: $$\\nu = -\\frac{\\varepsilon_{\\text{lateral}}}{\\varepsilon_{\\text{longitudinal}}}$$ Because stretching increases length ($+\\varepsilon_{\\text{long}}$) while shrinking width ($-\\varepsilon_{\\text{lat}}$), the minus sign makes $\\nu$ a positive, **dimensionless** number (around $0.25$ to $0.35$ for common structural metals, and bounded below $0.5$ for isotropic solids). By contrast, **Young's modulus ($E$)**, **Shear modulus ($G$)**, and **Bulk modulus ($K$)** all divide **stress by strain** and carry pressure units ($\\text{Pa}$ or $\\text{psi}$).",
      "calculatorTip": "Instant unit check: $E$, $G$, and $K$ are **stress ÷ strain** (units of $\\text{Pa}$); **Poisson's ratio $\\nu$ is strain ÷ strain** (completely dimensionless!).",
      "trap": "Choice A (Young's modulus) is the knee-jerk reflex whenever examinees read 'linear elastic region' and 'axial strain'—always check whether the top of the fraction is **stress** ($E$) or **lateral strain** ($\\nu$).",
      "path": [
        "ESAS",
        "Physics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-11",
      "number": 11,
      "subtopic": "Impulse & Momentum",
      "category": "Engineering Application",
      "twistType": "Impulse-vs-Force Misconception",
      "sourceTag": "In Notes/Handouts",
      "prompt": "When a service van brakes into a sudden collision from $60\\text{ km/h}$ to $0\\text{ km/h}$, how does an inflating **airbag** protect the driver according to the **impulse–momentum theorem**?",
      "choices": [
        "It extends the stopping time $\\Delta t$, lowering the average impact force $F_{\\text{avg}}$ for the same momentum change.",
        "It sharply reduces the total impulse $J = \\Delta p$ required to bring the driver's body from $60\\text{ km/h}$ to complete rest.",
        "It lowers the driver's initial linear momentum $m v_i$ during the final fraction of a second just before vehicle contact.",
        "It dissipates all of the driver's translational kinetic energy while exerting zero opposing normal force during deceleration."
      ],
      "answerIndex": 0,
      "solution": "Whether the driver stops against a rigid steering wheel or a cushioned airbag, their body starts at $60\\text{ km/h}$ and ends at $0\\text{ km/h}$—so the total change in momentum $\\Delta p = m(0 - v_i)$ and the required **impulse** $J = F_{\\text{avg}}\\,\\Delta t = \\Delta p$ are **identical**! Solving for average force gives $$F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t}$$ Stretching the stopping time $\\Delta t$ with a deflating airbag cuts the peak and average impact force dramatically (and distributes that smaller force over a broader contact area).",
      "calculatorTip": "Remember the seesaw $F_{\\text{avg}} \\cdot \\Delta t = \\Delta p = \\text{fixed}$: **bigger $\\Delta t$ $\\implies$ smaller $F_{\\text{avg}}$**. Exact same principle as car crumple zones, helmet foam, and bending your knees when jumping down!",
      "trap": "Choice B is the #1 physics board-exam trap—airbags do **NOT** reduce total impulse $\\Delta p$! They only trade a **huge force over a tiny instant** for a **gentle force over a longer time**.",
      "path": [
        "ESAS",
        "Physics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-12",
      "number": 12,
      "subtopic": "Work & Energy",
      "category": "Concept/Twist",
      "twistType": "Conservative vs. Non-Conservative Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A force is **conservative** if the work it does moving an object between two points depends **only** on the starting and ending positions—never on the path taken—so its net work around any closed round trip is zero. Which force below is **conservative**?",
      "choices": [
        "Kinetic friction between a sliding transformer crate and a concrete floor",
        "Aerodynamic air drag resisting a moving utility truck",
        "Elastic restoring force of an ideal coil spring ($F = -kx$)",
        "External pulling tension from a cable winch hauling equipment up a ramp"
      ],
      "answerIndex": 2,
      "solution": "An **ideal elastic spring force** ($F = -kx$) is conservative: every joule spent compressing or stretching it is stored cleanly as elastic potential energy ($U = \\frac{1}{2}kx^2$) and returned in full when it comes back to its original length. The big three conservative forces across Physics and EE are **gravity**, **ideal springs**, and **electrostatic forces**. By contrast, **kinetic friction** and **air drag** always oppose motion and turn mechanical energy into unrecoverable heat (longer path = more loss), while an external motor winch injects path-dependent external work.",
      "calculatorTip": "Quick check: Does the force have a clean potential energy formula $U(x)$ and return $100\\%$ of its work around a closed loop? **Yes** = Gravity, Ideal Spring, Electrostatics; **No** = Friction, Air Drag, Applied Push/Pull.",
      "trap": "Do not assume a force with constant magnitude (like sliding friction on a flat floor) is conservative! Friction always flips direction to oppose velocity, so on a round trip its work is always negative—never zero.",
      "path": [
        "ESAS",
        "Physics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-13",
      "number": 13,
      "subtopic": "Rotational Dynamics",
      "category": "Concept/Twist",
      "twistType": "Angular Momentum vs. Kinetic Energy Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A figure skater spinning on nearly frictionless ice pulls both outstretched arms tightly against her chest and immediately spins much faster. Which physical law directly explains this sudden speedup?",
      "choices": [
        "Conservation of rotational kinetic energy ($\\frac{1}{2}I\\omega^2 = \\text{const}$), because her total mechanical energy stays strictly fixed as her arms pull in.",
        "Conservation of angular momentum ($I\\omega = \\text{const}$), because pulling mass inward lowers her moment of inertia $I$ under negligible external torque.",
        "Conservation of linear momentum ($mv = \\text{const}$), because sliding ice friction pushes her skates tangentially in the same direction of spin.",
        "Newton's First Law of translational inertia, because tucking her outstretched arms tightly against her chest reduces both her total mass and weight."
      ],
      "answerIndex": 1,
      "solution": "With negligible friction from the ice, there is **zero net external torque** ($\\tau_{\\text{ext}} = 0$), so the skater's **angular momentum** $L = I\\omega$ stays constant. Pulling her arms inward moves mass closer to the rotation axis, cutting her **moment of inertia** $I = \\sum m r^2$. To keep the product $I\\omega$ unchanged, her angular speed $\\omega$ must rise sharply! Bonus deep cut: her rotational kinetic energy $K = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$ actually **increases**—paid for by the internal muscle work her arms do pulling inward!",
      "calculatorTip": "Watch the classic follow-up twist: **$L = I\\omega$ is conserved, NOT rotational kinetic energy $K$!** Since $K = L^2 / (2I)$, halving $I$ doubles $\\omega$ AND **doubles** $K$!",
      "trap": "Choice A is one of the most famous rotational-mechanics traps—students assume 'no external push means constant energy,' forgetting that internal muscle forces perform positive work pulling the arms inward!",
      "path": [
        "ESAS",
        "Physics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-14",
      "number": 14,
      "subtopic": "Kinematics Graphs",
      "category": "Concept/Twist",
      "twistType": "Area-vs-Slope Reversal Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A substation freight elevator logs its vertical speed and direction over a $12\\text{-second}$ run on a **velocity-vs-time ($v$–$t$) graph**. What physical quantities do the **signed area under the $v$–$t$ curve** and the **slope of the $v$–$t$ curve** represent, respectively?",
      "choices": [
        "Displacement; instantaneous acceleration",
        "Instantaneous acceleration; displacement",
        "Average speed; net force",
        "Total mechanical work; momentum"
      ],
      "answerIndex": 0,
      "solution": "On a **velocity-vs-time ($v$–$t$) graph**: (1) the **signed area** between the curve and the time axis equals $\\int_{t_1}^{t_2} v(t)\\,dt = \\Delta x$, which is the **net displacement** (area above the axis adds forward motion; area below subtracts reverse motion); and (2) the **tangent slope** equals $\\dfrac{dv}{dt} = a(t)$, which is the **instantaneous acceleration**. A quick unit check proves it every time: Area multiplies height by width $= (\\text{m/s})(\\text{s}) = \\text{m}$, whereas Slope divides rise by run $= (\\text{m/s})/\\text{s} = \\text{m/s}^2$.",
      "calculatorTip": "Never guess kinematics graphs from memory—**multiply the axis units for Area** ($\\text{m/s} \\times \\text{s} = \\text{m}$) and **divide the axis units for Slope** ($\\text{m/s} \\div \\text{s} = \\text{m/s}^2$)!",
      "trap": "Choice B swaps area and slope—the #1 careless error on timed exams. Also note: **signed** area gives **displacement**, whereas summing absolute values of areas gives total **distance** traveled.",
      "path": [
        "ESAS",
        "Physics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-15",
      "number": 15,
      "subtopic": "Mechanical & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Transverse vs. Longitudinal Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Plucking a taut overhead guy wire sends a **transverse wave** horizontally along the wire. How do individual particles of the wire oscillate compared to the wave's travel direction, and which everyday wave is **NOT** transverse?",
      "choices": [
        "Particles oscillate parallel to wave travel; visible light waves are longitudinal, not transverse.",
        "Particles orbit strictly in closed circles; radio frequency waves are longitudinal, not transverse.",
        "Particles vibrate perpendicular to wave travel; sound in air is longitudinal, not transverse.",
        "Particles migrate permanently down the wire with the pulse; X-ray waves are not transverse."
      ],
      "answerIndex": 2,
      "solution": "In a **transverse wave** (such as vibrations on a plucked string or ALL electromagnetic waves—radio, microwaves, visible light, X-rays), each oscillation is **perpendicular ($90^\\circ$)** to the direction the wave advances. In a **longitudinal wave** (such as **sound in air** or compression pulses in a coil spring), medium particles vibrate **parallel** (back and forth along the same line) to the direction of travel, creating compressions and rarefactions. In both cases, only **energy** travels across the medium—the wire or air molecules simply oscillate around their home spots.",
      "calculatorTip": "Visual hook: the letter **T** in **T**ransverse has two bars meeting at **$90^\\circ$ (perpendicular)**; **L**ongitudinal = **L**ine-up (parallel), like **sound in air**.",
      "trap": "Choices A, B, and D wrongly exclude electromagnetic waves (light, radio, X-rays)—ALL EM waves in free space are strictly transverse ($\\mathbf{E} \\perp \\mathbf{B} \\perp \\mathbf{v}$). Choice D also falls for the myth that matter permanently moves along with a wave.",
      "path": [
        "ESAS",
        "Physics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-16",
      "number": 16,
      "subtopic": "Sound & Acoustic Resonance",
      "category": "Concept/Twist",
      "twistType": "Closed-Open Harmonics Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A cylindrical resonance pipe is **closed at one end and open at the other**. If you **double the pipe's length $L$** while keeping the air temperature unchanged, what happens to its **fundamental frequency $f_1$**, and which harmonics can this pipe produce?",
      "choices": [
        "$f_1$ doubles; both even and odd integer harmonics ($n = 1, 2, 3, \\dots$) resonate.",
        "$f_1$ is halved; both even and odd integer harmonics ($n = 1, 2, 3, \\dots$) resonate.",
        "$f_1$ drops to one-fourth; only odd harmonics ($n = 1, 3, 5, \\dots$) resonate.",
        "$f_1$ is halved; only odd harmonics ($n = 1, 3, 5, \\dots$) resonate."
      ],
      "answerIndex": 3,
      "solution": "A pipe closed at one end (displacement **node**) and open at the other (displacement **antinode**) fits one-quarter of a wavelength at its lowest tone ($L = \\lambda_1 / 4$), so its fundamental frequency is: $$f_1 = \\frac{v}{4L}$$ Doubling $L$ ($L \\to 2L$) cuts $f_1$ cleanly in **half** ($f_1' = \\frac{v}{8L} = \\frac{1}{2}f_1$). Furthermore, to keep a node at the closed bottom and an antinode at the open top simultaneously, only **odd** quarter-wavelengths fit ($L = \\frac{1}{4}\\lambda, \\frac{3}{4}\\lambda, \\frac{5}{4}\\lambda, \\dots$), meaning only **odd harmonics** ($f_n = n f_1$ for $n = 1, 3, 5, \\dots$) can resonate!",
      "calculatorTip": "Acoustic pipe duo: **Open–Open** = $f_n = \\frac{nv}{2L}$ (ALL $n = 1,2,3,\\dots$); **Closed–Open** = $f_n = \\frac{nv}{4L}$ (**ODD** $n = 1,3,5,\\dots$ only!). Longer pipe = lower pitch.",
      "trap": "Choice B nails the halving of $f_1$ but forgets that closed-open pipes **forbid even harmonics** ($2f_1, 4f_1$ cannot fit the closed-open boundary conditions). Choice C wrongly assumes inverse-square scaling ($1/L^2$).",
      "path": [
        "ESAS",
        "Physics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-17",
      "number": 17,
      "subtopic": "Wave Optics & Diffraction",
      "category": "Computation",
      "twistType": "Half-Width vs. Full-Width Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Monochromatic laser light of wavelength **$\\lambda = 600\\text{ nm}$** passes normally through a single narrow slit of width **$a = 0.10\\text{ mm}$**. Using the small-angle approximation, what is the **full angular width** of the central bright diffraction maximum (between the two first-order dark fringes)?",
      "choices": [
        "$0.006\\text{ rad}$",
        "$0.012\\text{ rad}$",
        "$0.003\\text{ rad}$",
        "$0.120\\text{ rad}$"
      ],
      "answerIndex": 1,
      "solution": "Convert both lengths to meters first: $\\lambda = 600 \\times 10^{-9}\\text{ m} = 6.0 \\times 10^{-7}\\text{ m}$ and $a = 0.10 \\times 10^{-3}\\text{ m} = 1.0 \\times 10^{-4}\\text{ m}$. In single-slit diffraction, the first dark minimum on each side lies at $\\sin\\theta_1 = \\lambda / a \\approx \\theta_1$: $$\\theta_1 = \\frac{6.0 \\times 10^{-7}}{1.0 \\times 10^{-4}} = 0.006\\text{ rad}$$ Because the central bright band spans from $-\\theta_1$ on one side to $+\\theta_1$ on the opposite side, its **full angular width** is twice $\\theta_1$: $$\\Delta\\theta_{\\text{central}} = 2\\theta_1 = \\frac{2\\lambda}{a} = 2(0.006) = 0.012\\text{ rad}$$",
      "calculatorTip": "Type `2 × 600E-9 ÷ 0.10E-3 = 0.012`. Always check whether the prompt wants the **half-angle to the 1st dark fringe ($\\lambda/a$)** or the **full width of the central bright maximum ($2\\lambda/a$)**!",
      "trap": "Choice A ($0.006\\text{ rad}$) is the #1 wave-optics trap—it gives only the **half-width** $\\theta_1$ from center to one side instead of the full width $2\\theta_1$! Choice D ($0.120\\text{ rad}$) drops a decimal place converting $\\text{mm}$ to $\\text{m}$.",
      "path": [
        "ESAS",
        "Physics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-18",
      "number": 18,
      "subtopic": "Geometric Optics (Mirrors)",
      "category": "Concept/Twist",
      "twistType": "Relative-Image-Speed Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A technician stands completely still facing a large vertical **plane mirror** mounted on a motorized rail cart. If the mirror rolls straight toward the stationary technician at speed **$v$**, how fast does the technician's **virtual image** move toward the technician?",
      "choices": [
        "$2v$",
        "$v$",
        "$0.5v$",
        "$0$ (the image does not move because the technician is standing still)"
      ],
      "answerIndex": 0,
      "solution": "In a flat mirror, the virtual image always sits just as far **behind** the glass as the object sits **in front** of it. If the technician is at distance $d$ from the mirror, the total separation between technician and image is $s = d + d = 2d$. When the mirror glides closer at rate $\\left|\\frac{dd}{dt}\\right| = v$, the separation shrinks twice as fast: $$\\left|\\frac{ds}{dt}\\right| = 2\\left|\\frac{dd}{dt}\\right| = 2v$$ Quick concrete check: if the mirror starts $5\\text{ m}$ away (image $10\\text{ m}$ away) and moves $1\\text{ m}$ closer in $1\\text{ s}$ (to $4\\text{ m}$), the image is now $8\\text{ m}$ away—it jumped **$2\\text{ m}$ in $1\\text{ s}$**!",
      "calculatorTip": "Test with easy numbers: start at $d = 5\\text{ m}$ (image at $10\\text{ m}$). Move mirror $1\\text{ m}$ closer $\\to d = 4\\text{ m}$ (image at $8\\text{ m}$). Mirror moved $1\\text{ m}$, image moved $2\\text{ m} \\implies \\text{speed} = 2v$.",
      "trap": "Choice B ($v$) gives the image speed relative to the **mirror**, forgetting that the mirror itself is also moving at $v$ toward the stationary person ($v + v = 2v$). Choice D falsely assumes stationary objects have stationary images.",
      "path": [
        "ESAS",
        "Physics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-19",
      "number": 19,
      "subtopic": "Geometric Optics (Lenses)",
      "category": "Engineering Application",
      "twistType": "Focal-Point Landmark Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "In a searchlight or optical collimator, a compact LED light source is mounted **exactly at the focal point ($d_o = f$)** of a converging (convex) lens. Where does the lens form the image, and how do the refracted rays exit the lens?",
      "choices": [
        "A real, inverted, same-size image forms at $2f$ on the far side of the converging lens.",
        "A real, sharply focused pinpoint image forms directly at the opposite focal point $f$.",
        "A virtual, upright, reduced image forms halfway between the lens center and the focal point.",
        "The image lies at infinity because refracted rays exit parallel to one another."
      ],
      "answerIndex": 3,
      "solution": "Substituting $d_o = f$ straight into the thin-lens equation gives: $$\\frac{1}{d_i} = \\frac{1}{f} - \\frac{1}{d_o} = \\frac{1}{f} - \\frac{1}{f} = 0 \\implies d_i = \\infty$$ Every light ray spreading out from the focal point bends through the converging lens into a bundle of **parallel rays**. Because parallel rays never meet at any finite screen, no finite image forms—the image is said to lie **at infinity**, producing a tight long-range spotlight beam (the exact operating principle of flashlights, lighthouses, and laser collimators!).",
      "calculatorTip": "Converging-lens landmarks: **$d_o = \\infty \\to d_i = f$** (focuses sunlight); **$d_o = 2f \\to d_i = 2f$** (same size); **$d_o = f \\to d_i = \\infty$** (parallel searchlight beam); **$d_o < f \\to$ virtual magnified** (magnifying glass).",
      "trap": "Choice A describes an object sitting at **$2f$**, not $f$; Choice B flips the optics backwards (an object at **infinity** focuses to a pinpoint at $f$!).",
      "path": [
        "ESAS",
        "Physics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-20",
      "number": 20,
      "subtopic": "Market Structures",
      "category": "Concept/Twist",
      "twistType": "Greek-Suffix Look-Alike Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "On a remote island grid, dozens of small independent solar farms compete to sell electricity, but there is **only one single utility company** allowed to purchase all of their power. What economic market structure has **many sellers and only ONE buyer**?",
      "choices": [
        "Monopsony",
        "Monopoly",
        "Oligopoly",
        "Duopoly"
      ],
      "answerIndex": 0,
      "solution": "A **monopsony** is a market with **only one buyer** facing many sellers, giving that lone buyer strong leverage over purchase prices. Keep the PRC Engineering Economics suffix pairs straight: **-poly** refers to **sellers** (**Monopoly** = $1$ seller, **Duopoly** = $2$ sellers, **Oligopoly** = a few sellers), whereas **-psony** refers to **buyers** (**Monopsony** = $1$ buyer, **Duopsony** = $2$ buyers, **Oligopsony** = a few buyers).",
      "calculatorTip": "Memory hack: **monoP-S-ony** has an **S** for **S**hopper ($1$ buyer); **monoPoLy** has an **L** for se**LL**er ($1$ seller)!",
      "trap": "Choice B (**Monopoly**) is the #1 reflex error whenever examinees spot the word 'one'—always verify whether the lone dominant party is the **seller** (monopoly) or the **buyer** (monopsony)!",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-21",
      "number": 21,
      "subtopic": "Replacement Analysis",
      "category": "Engineering Application",
      "twistType": "Sunk-Cost & Book-Value Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Five years ago, a manufacturing plant bought a backup diesel generator (the **Defender**) for ₱2,000,000. Today its accounting **book value** is ₱900,000, while an equipment buyer offers ₱650,000 cash for it right now. In a before-tax replacement study against a new Challenger, what first cost must be assigned to the Defender, and what is the past ₱2,000,000 purchase price called?",
      "choices": [
        "₱2,000,000 (original purchase cost); past outlay is an opportunity cost.",
        "₱900,000 (current accounting book value); past outlay is a salvage value.",
        "₱650,000 (current market value); past outlay is a sunk cost to ignore.",
        "₱250,000 (book value minus market offer); past outlay is a fixed cost."
      ],
      "answerIndex": 2,
      "solution": "Replacement studies use the **outsider viewpoint**: if you keep the existing Defender, you give up the **₱650,000** you could collect by selling it today—so the Defender's present investment cost is its **current market (trade-in/realizable) value (₱650,000)**. The ₱2,000,000 paid five years ago is gone regardless of today's decision; it is a **sunk cost** and must NEVER enter future economic comparisons. (Accounting **book value** ₱900,000 is only relevant when explicitly computing capital-loss tax effects—never as the Defender's market price!)",
      "calculatorTip": "Replacement golden rule: **Original price = Sunk cost (ignore!)**; **Defender's present first cost = Today's Market/Trade-In Value** (what an outsider would pay for it right now).",
      "trap": "Choice B wrongly uses accounting **book value** (₱900,000), and Choice D falls for the classic 'unrecovered book loss' (₱900,000 − ₱650,000 = ₱250,000) fallacy—both distort replacement decisions!",
      "path": [
        "ESAS",
        "Engineering Economics 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-22",
      "number": 22,
      "subtopic": "Bonds & Corporate Finance",
      "category": "Concept/Twist",
      "twistType": "Secured vs. Unsecured Bond Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "An electric utility raises capital for grid upgrades by issuing corporate bonds backed **strictly by the company's general credit and reputation**, with **no real estate, machinery, or securities pledged as physical collateral**. What type of bond is this?",
      "choices": [
        "Mortgage bond",
        "Collateral trust bond",
        "Equipment obligation bond",
        "Debenture bond"
      ],
      "answerIndex": 3,
      "solution": "A **debenture bond** is an unsecured long-term bond backed purely by the issuer's general creditworthiness and promise to pay—no specific asset is pledged as collateral. Contrast it with the three secured bond types often paired against it on board exams: a **mortgage bond** is backed by land or plant real estate, a **collateral trust bond** is backed by pledged stocks or bonds of other firms held in trust, and an **equipment obligation (trust) bond** is backed by specific movable machinery (such as rolling stock or heavy utility fleet).",
      "calculatorTip": "Memory hook: **Debenture = Debt on pure trust** (NO physical collateral). The other three names literally announce their collateral (**Mortgage** = property, **Collateral trust** = securities, **Equipment** = machines)!",
      "trap": "Choice B (**Collateral trust bond**) lures examinees because 'trust' sounds unsecured—but the word **Collateral** right in front confirms it IS backed by pledged securities!",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-23",
      "number": 23,
      "subtopic": "Financial Ratios & Accounting",
      "category": "Concept/Twist",
      "twistType": "Quick vs. Current Ratio Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Before granting a short-term credit line to an electrical contractor, a lender checks whether the firm can settle its immediate debts right away using **only cash, marketable securities, and receivables—deliberately excluding warehouse inventory**. Which financial ratio measures this strict liquidity test?",
      "choices": [
        "Current ratio",
        "Acid-test (Quick) ratio",
        "Debt-to-equity ratio",
        "Working capital"
      ],
      "answerIndex": 1,
      "solution": "The **Acid-test ratio** (also called the **Quick ratio**) tests immediate short-term solvency without relying on selling slow-moving stock: $$\\text{Acid-Test (Quick) Ratio} = \\frac{\\text{Current Assets} - \\text{Inventory}}{\\text{Current Liabilities}} = \\frac{\\text{Cash} + \\text{Marketable Securities} + \\text{Receivables}}{\\text{Current Liabilities}}$$ By contrast, the **Current ratio** ($\\text{Current Assets} / \\text{Current Liabilities}$) includes inventory, **Working capital** ($\\text{Current Assets} - \\text{Current Liabilities}$) is a peso difference rather than a ratio, and **Debt-to-equity** measures long-term borrowing leverage.",
      "calculatorTip": "Liquidity pair: **Current Ratio = All Current Assets ÷ Current Liabilities**; **Acid-Test / Quick Ratio = (Current Assets − Inventory) ÷ Current Liabilities**. (Healthy quick ratio is generally $\\ge 1.0$.)",
      "trap": "Choice A (**Current ratio**) is the closest distractor, but it counts spare transformers, switchgear, and cable reels sitting in inventory that cannot be turned into cash overnight!",
      "path": [
        "ESAS",
        "Engineering Economics 2",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-24",
      "number": 24,
      "subtopic": "Digital Codes",
      "category": "Engineering Application",
      "twistType": "Multi-Bit Glitch Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Industrial servo motors and rotary shaft encoders read angular positions using **Gray code** instead of ordinary straight binary (`000`, `001`, `010`, `011`, `100`, ...). Why do hardware engineers prefer Gray code on mechanical position sensors?",
      "choices": [
        "Gray code packs twice as many distinct angular positions into the same bit width as straight binary.",
        "Gray code allows microcontrollers to add and multiply angular counts directly without binary conversion.",
        "Only one bit changes between adjacent positions, preventing false multi-bit transition glitches.",
        "Gray code automatically detects and corrects any two simultaneously broken optical encoder tracks."
      ],
      "answerIndex": 2,
      "solution": "Look at ordinary binary when a rotating disk crosses from `3` (`011`) to `4` (`100`): **all three bits must switch at the exact same instant**. Because physical optical sensors can never align with infinite precision, one bit flips slightly ahead of the others, briefly reporting wild garbage positions like `111` ($7$) or `000` ($0$)! **Gray code** is a **unit-distance code** where every pair of adjacent steps (including wraparound from `100` back to `000`) differs in **only ONE bit** (`010` $\\to$ `110`), so even on an exact boundary edge the sensor can only ever read the previous angle or the next angle—never a crazy jump!",
      "calculatorTip": "Binary-to-Gray trick: keep the leftmost bit (MSB), then XOR each neighboring pair of binary bits (`G_i = B_{i+1} ⊕ B_i`). Check `3 (011) → 010` and `4 (100) → 110`: just 1 bit flipped!",
      "trap": "Choice A is false (both $n$-bit straight binary and $n$-bit Gray encode exactly $2^n$ positions); Choice B is actually backwards—Gray code is non-weighted, so CPUs must convert it back to binary before doing arithmetic!",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-25",
      "number": 25,
      "subtopic": "Binary Arithmetic & Data Representation",
      "category": "Concept/Twist",
      "twistType": "Signed-Representation Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Nearly all modern CPUs and microcontrollers represent signed integers in **2's complement** instead of **signed-magnitude** or **1's complement**. What are the two decisive hardware advantages of 2's complement?",
      "choices": [
        "It gives a single zero representation and lets one standard binary adder handle both addition and subtraction.",
        "It doubles the largest positive signed integer an $8$-bit register can hold compared with unsigned binary code.",
        "It represents arbitrary non-terminating real decimal constants such as $\\pi$ with zero rounding truncation error.",
        "Negating any stored integer requires toggling only the single leftmost sign bit while leaving all magnitude bits unchanged."
      ],
      "answerIndex": 0,
      "solution": "Both **signed-magnitude** (`0000` vs. `1000`) and **1's complement** (`0000` vs. `1111`) waste a code on two separate zeros (`+0` and `-0`), complicating equality checks, and 1's complement subtraction requires an awkward 'end-around carry' circuit. **2's complement** (invert all bits and add $1$) has **strictly ONE zero** (`0000`), gives an asymmetric $8$-bit range of $-128$ to $+127$, and reduces $A - B$ to ordinary addition $A + (\\text{2's comp of } B)$ while simply ignoring carry-out—so one adder circuit handles both signed addition and subtraction!",
      "calculatorTip": "Fast 2's complement shortcut: scan from the **right**, copy every bit up to and including the **first `1`**, then flip every bit to the left! Check: `+6 = 0110` $\\to$ `-6 = 1010` (`0110 + 1010 = 10000 → 0000`).",
      "trap": "Choice D describes **signed-magnitude**, not 2's complement! Choice B is wrong because unsigned $8$-bit reaches $255$, whereas signed $8$-bit 2's complement tops out at $+127$.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-26",
      "number": 26,
      "subtopic": "Computer Architecture & Memory",
      "category": "Engineering Application",
      "twistType": "Static vs. Non-Volatile Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Inside a computer, ultra-fast L1/L2 CPU cache is built from **SRAM (Static RAM)** while large main system memory is built from **DRAM (Dynamic RAM)**. What is the fundamental hardware difference between SRAM and DRAM cells?",
      "choices": [
        "SRAM is non-volatile and retains stored bits permanently after power loss, whereas DRAM loses every bit once unpowered.",
        "SRAM stores bits in flip-flop latches (no refresh), whereas DRAM stores charge on leaking capacitors needing refresh.",
        "DRAM uses six transistors per cell to run faster as CPU cache, whereas SRAM uses one capacitor per cell for main memory.",
        "SRAM is factory-programmed read-only memory that programs cannot overwrite, whereas DRAM supports dynamic read/write access."
      ],
      "answerIndex": 1,
      "solution": "Both SRAM and DRAM are **volatile**—both lose their contents the moment power is cut! Their real difference is the bit-storage circuit: **SRAM ('Static')** uses a **6-transistor flip-flop latch** per bit, holding `0` or `1` steadily as long as power is supplied with zero refresh pauses—making it super fast, though bulkier and costlier per gigabyte (perfect for CPU cache). **DRAM ('Dynamic')** packs just **1 transistor + 1 microscopic capacitor** per bit for high density and low cost, but capacitor charge leaks away in milliseconds, forcing the memory controller to periodically read and recharge ('refresh') every row.",
      "calculatorTip": "Letter hook: **S**RAM = **S**tatic **S**ix-transistor latch (**S**peedy cache, no refresh); **D**RAM = **D**ynamic **D**raining capacitor (**D**ense main RAM, needs refresh). Both are **volatile**!",
      "trap": "Choice A is the classic student trap—confusing **Static** (no refresh needed while powered) with **Non-volatile** (survives power-off, like Flash/SSD/ROM)! Choice C swaps SRAM and DRAM hardware.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-27",
      "number": 27,
      "subtopic": "Sequential Logic & State Machines",
      "category": "Concept/Twist",
      "twistType": "Moore-vs-Mealy Swap Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Digital engineers model sequential controllers (such as elevator logic or breaker interlocks) as either a **Moore** or a **Mealy** finite state machine (FSM). How do these two models fundamentally differ?",
      "choices": [
        "A Moore machine uses no flip-flops and is purely combinational, whereas a Mealy machine uses clocked flip-flops.",
        "A Moore machine operates asynchronously without a clock signal, whereas a Mealy machine must always be clocked.",
        "A Moore machine's outputs depend on both the current state and the current input, whereas a Mealy machine's outputs depend only on the current state.",
        "A Moore machine's outputs depend ONLY on the current state, whereas a Mealy machine's depend on current state and input."
      ],
      "answerIndex": 3,
      "solution": "Both Moore and Mealy machines are sequential circuits with memory flip-flops, and in both models the **next state** depends on current state plus current input. The defining difference is strictly **what drives the output logic**: in a **Moore machine**, outputs depend **ONLY on the current state** (written inside state bubbles; cleaner and glitch-free, syncing strictly to clock edges); in a **Mealy machine**, outputs depend on **BOTH the current state AND the current input** (written along transition arrows; reacts immediately and often uses fewer states, though input glitches can pass straight to the output).",
      "calculatorTip": "Unforgettable cue: **MOOre** has two **O**'s $\\to$ **O**utput depends **O**nly on state (and sits inside the circular **O** state bubble!). **Mealy** = **M**ix of state + input (on the arrows).",
      "trap": "Choice C intentionally swaps Moore and Mealy—always verify the `O-O` hook (**Moore = Only state**) before locking in your answer! Choice A mixes up sequential FSMs with combinational circuits.",
      "path": [
        "ESAS",
        "Computer Programming & Logic Circuits",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-28",
      "number": 28,
      "subtopic": "Data Visualization & Correlation",
      "category": "Engineering Application",
      "twistType": "Chart-Type Selection Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "During bench testing of a new power-supply amplifier, an engineer plots $50$ paired measurements of `(input voltage, output current)` on a **scatter plot**. What is the primary analytical insight a scatter plot reveals?",
      "choices": [
        "The percentage share of each categorical failure mode summing cleanly to $100\\%$ of total defects.",
        "The correlation, trend, or functional relationship between the two paired continuous variables.",
        "The grouped frequency histogram shape of a single continuous variable divided into equal bins.",
        "A descending priority bar ranking isolating the vital few most frequent equipment failure modes."
      ],
      "answerIndex": 1,
      "solution": "A **scatter plot** maps one continuous variable onto the horizontal $x$-axis (input voltage) and its paired continuous measurement onto the vertical $y$-axis (output current), immediately revealing **whether a positive, negative, linear, nonlinear, or zero correlation exists** between them—as well as spotting saturation bends or stray outliers. Compare the other three classic EDA tools: **Pie chart** (Choice A) shows categorical parts of $100\\%$; **Histogram** (Choice C) shows the distribution shape of **one** continuous variable across bins; **Pareto chart** (Choice D) ranks defect counts in descending bars to isolate the 'vital few' causes.",
      "calculatorTip": "EDA chart selector: **2 paired variables $\\to$ Scatter plot**; **1 variable's shape $\\to$ Histogram / Box plot**; **Vital-few defect ranking $\\to$ Pareto chart**; **Shares of 100% $\\to$ Pie/Bar chart**.",
      "trap": "Choice C describes a **histogram**, which takes only ONE measurement variable (placing counts/frequency on the $y$-axis), not two paired electrical quantities!",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-29",
      "number": 29,
      "subtopic": "Probability Foundations",
      "category": "Concept/Twist",
      "twistType": "Disjoint vs. Independent Myth",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A substation relay tracks two non-impossible events on Feeder 1: Event $A$ ('live phase-to-ground fault', $P(A) = 0.20$) and Event $B$ ('manual maintenance lockout preventing energization', $P(B) = 0.10$). Because $A$ and $B$ can **never happen simultaneously**, they are **mutually exclusive**. Can $A$ and $B$ ALSO be **independent**?",
      "choices": [
        "Yes — mutually exclusive events never overlap in outcome space and therefore cannot influence each other.",
        "Yes — they remain statistically independent whenever their sum satisfies $P(A) + P(B) \\le 1$.",
        "Yes — they are simultaneously mutually exclusive and independent whenever $P(A) = P(B)$ holds.",
        "No — since $P(A \\cap B) = 0 \\ne P(A)P(B) = 0.02$, nonzero disjoint events are never independent."
      ],
      "answerIndex": 3,
      "solution": "Statistical **independence** means knowing Event $B$ occurred gives you **zero new information** about whether $A$ occurred ($P(A \\mid B) = P(A)$). Yet if $A$ and $B$ are **mutually exclusive**, the instant you know $B$ occurred (feeder locked out), you know with $100\\%$ certainty that $A$ did **NOT** occur ($P(A \\mid B) = 0 \\ne 0.20$)! The algebra confirms the clash: mutually exclusive forces $P(A \\cap B) = 0$, while independence forces $P(A \\cap B) = P(A)P(B) = (0.20)(0.10) = 0.02 \\ne 0$. Therefore, nonzero mutually exclusive events are ALWAYS strongly **dependent**!",
      "calculatorTip": "Quick numeric proof: `P(A) × P(B) = 0.20 × 0.10 = 0.02 ≠ 0`. Because disjoint means overlap $= 0$, nonzero mutually exclusive events are **NEVER** independent!",
      "trap": "Choice A is one of the most persistent myths in probability—in everyday English 'separate' sounds like 'independent,' but mathematically mutually exclusive events are maximally tied together (one happening kills the other)!",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-30",
      "number": 30,
      "subtopic": "Hypothesis Testing",
      "category": "Concept/Twist",
      "twistType": "Inverted-Conditional p-Value Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "A quality engineer tests whether a batch of LED drivers exceeds its rated watt loss ($H_0$: true mean loss meets spec) and obtains a **$p$-value of $0.03$** at significance level $\\alpha = 0.05$. What does **$p = 0.03$** actually mean?",
      "choices": [
        "Assuming $H_0$ is true, there is a $3\\%$ chance of observing data at least this extreme by random sampling.",
        "Given the collected test measurements, there is a $3\\%$ probability that the null hypothesis $H_0$ itself is true.",
        "Given the collected test measurements, there is a $97\\%$ probability that the production line is permanently out of spec.",
        "At significance level $\\alpha = 0.05$, the probability of committing a Type II false-negative error ($\\beta$) is $3\\%$."
      ],
      "answerIndex": 0,
      "solution": "A **$p$-value** is ALWAYS calculated **assuming $H_0$ is true**: it asks, 'If the drivers truly met spec ($H_0$ true), how often would random sample luck alone produce a test result this extreme or worse?' Here, only $3\\%$ of the time. Because $p = 0.03 < \\alpha = 0.05$, we reject $H_0$ (where $\\alpha = 0.05$ is our pre-set maximum tolerated risk of a **Type I error**—a false alarm rejecting a true $H_0$).",
      "calculatorTip": "Decision rhyme: **'If $p$ is low ($p < \\alpha$), the null ($H_0$) must go!'** Exact conditional order: $p\\text{-value} = P(\\text{data this extreme} \\mid H_0\\text{ true})$, NEVER $P(H_0\\text{ true} \\mid \\text{data})$!",
      "trap": "Choice B ('$3\\%$ chance $H_0$ is true') is the single most infamous statistical fallacy—it flips the conditional probability backwards! Choice D confuses $p$-value with Type II error $\\beta$ (missing a genuinely false $H_0$).",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-31",
      "number": 31,
      "subtopic": "Descriptive Statistics & Estimation",
      "category": "Concept/Twist",
      "twistType": "Degrees-of-Freedom / Bias Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "When estimating population spread from a small test batch of $n$ resistors, the **sample variance** formula divides by **$n - 1$** instead of **$n$** ($s^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n - 1}$, called **Bessel's correction**). Why is $n - 1$ used?",
      "choices": [
        "Dividing by $n - 1$ makes manual arithmetic simpler and avoids repeating decimals whenever sample size $n$ is odd.",
        "The single largest outlier measurement in every laboratory sample is automatically excluded before averaging squares.",
        "Using $\\bar{x}$ costs one degree of freedom, so dividing by $n$ systematically underestimates $\\sigma^2$.",
        "Sample variance must mathematically exceed the true population mean $\\mu$ for every finite engineering test batch."
      ],
      "answerIndex": 2,
      "solution": "The sample mean $\\bar{x}$ is chosen right in the center of your specific sample, so sample points always sit slightly closer to $\\bar{x}$ than to the unknown true population mean $\\mu$. Equivalently, once $\\bar{x}$ and any $n - 1$ deviations are fixed, the final deviation is forced because $\\sum (x_i - \\bar{x}) = 0$—leaving only **$n - 1$ independent degrees of freedom**. Dividing by $n$ therefore **systematically underestimates** the true population variance $\\sigma^2$ (on average yielding $\\frac{n-1}{n}\\sigma^2$); dividing by $n - 1$ removes that downward bias so $E[s^2] = \\sigma^2$ exactly!",
      "calculatorTip": "On Casio `fx-991EX` / `fx-570ES` STAT mode, ALWAYS read **`sx` ($\\div (n-1)$)** for a **sample**, and use **`σx` ($\\div n$)** ONLY when you measured the **entire population**!",
      "trap": "Dividing by $n - 1$ is NOT an arbitrary 'engineering safety factor'—it is an exact mathematical correction so that $s^2$ is an **unbiased estimator** of $\\sigma^2$!",
      "path": [
        "Mathematics",
        "Engineering Data Analysis",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-32",
      "number": 32,
      "subtopic": "Iterative Linear Solvers",
      "category": "Concept/Twist",
      "twistType": "Jacobi vs. Gauss-Seidel Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "Power-flow simulators and large mesh-circuit solvers frequently solve linear systems $Ax = b$ iteratively with either the **Jacobi** method or the **Gauss–Seidel** method. What is the essential difference between these two iterative algorithms?",
      "choices": [
        "Gauss–Seidel plugs each new update straight into the same pass, whereas Jacobi reuses only prior-pass values.",
        "Gauss–Seidel is an exact direct elimination algorithm finishing in one sweep, whereas Jacobi iterates repeatedly.",
        "Jacobi applies strictly to scalar nonlinear root equations, whereas Gauss–Seidel solves only differential systems.",
        "Gauss–Seidel sweeps backward from $x_n$ down to $x_1$ and always converges without requiring any spectral condition."
      ],
      "answerIndex": 0,
      "solution": "Suppose you are updating $(x_1, x_2, x_3)$ on pass $k + 1$. In **Jacobi's method**, you calculate all three new values using **only** the old snapshot $(x_1^{(k)}, x_2^{(k)}, x_3^{(k)})$, swapping them in together at the end of the round. In **Gauss–Seidel**, the instant you compute the fresher $x_1^{(k+1)}$, you **immediately plug it into** the equation for $x_2^{(k+1)}$, and use both $x_1^{(k+1)}$ and $x_2^{(k+1)}$ when solving for $x_3^{(k+1)}$. Reusing updated values in place saves memory and often converges in fewer iterations (roughly half as many for common symmetric positive-definite or consistently ordered 2-cyclic systems with nonnegative iteration matrices by the Stein–Rosenberg theorem, though not universally faster for every matrix).",
      "calculatorTip": "Name hook: **G**auss–**S**eidel = **G**rab **S**traightaway (instant reuse inside the same pass); **J**acobi = **J**ust wait until the whole round ends. Exact convergence test: spectral radius $\\rho(T) < 1$; sufficient guarantees: strict diagonal dominance $|a_{ii}| > \\sum_{j \\ne i}|a_{ij}|$ (both) or symmetric positive definite (Gauss–Seidel, Ostrowski–Reich theorem).",
      "trap": "Choice B confuses **Gauss–Seidel** (iterative!) with **Gaussian elimination** (direct exact solver!). Always read the second word: **Elimination** = direct, **Seidel** = iterative!",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-33",
      "number": 33,
      "subtopic": "Root-Finding Algorithms",
      "category": "Concept/Twist",
      "twistType": "Algorithm-Family Classification Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An engineer wants to numerically locate the root of the nonlinear transcendental equation $f(x) = e^{-x} - x = 0$. Which of the following numerical methods is **NOT** a root-finding method for $f(x) = 0$?",
      "choices": [
        "Bisection method",
        "Newton–Raphson method",
        "Gaussian elimination",
        "Secant method"
      ],
      "answerIndex": 2,
      "solution": "**Gaussian elimination** is a **direct solver for linear matrix systems $Ax = b$** (using elementary row operations to reach upper-triangular form followed by back-substitution)—it does NOT hunt for roots of a general scalar nonlinear equation $f(x) = 0$. The other three are all genuine **root-finding algorithms**: **Bisection** repeatedly halves a continuous sign-changing bracket $[a, b]$ (guaranteed linear convergence), **Newton–Raphson** follows tangent lines $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ (quadratic convergence near a simple root $f'(r) \\ne 0$ given a close starting guess, though it can stall or diverge if $f'(x) \\approx 0$), and **Secant** replaces $f'(x_n)$ with a two-point finite slope so no analytical derivative is needed (superlinear order $\\approx 1.618$ near a simple root).",
      "calculatorTip": "Method map: **Root-finders ($f(x)=0$)** = Bisection, False Position (Regula Falsi), Fixed-Point, Newton–Raphson, Secant. **Linear systems ($Ax=b$)** = Gaussian elimination, LU decomposition, Jacobi, Gauss–Seidel.",
      "trap": "Choice D (**Secant method**) often fools examinees who only recognize Bisection and Newton–Raphson—remember Secant is simply 'derivative-free Newton–Raphson' for finding roots!",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-34",
      "number": 34,
      "subtopic": "Regression & Overdetermined Systems",
      "category": "Engineering Application",
      "twistType": "Overdetermined-System Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "An automated substation sensor array produces **$20$ noisy linear equations** for only **$4$ unknown circuit parameters**—forming a strictly **overdetermined** linear system $Ax = b$ with more equations than unknowns and no exact intersection. Which standard numerical technique produces the optimal approximate solution?",
      "choices": [
        "Cramer's rule (computing determinant ratios $\\det(A_i)/\\det(A)$)",
        "Simpson's $1/3$ rule (fitting parabolic arcs across even subintervals)",
        "Forward Euler integration (stepping along initial tangent slopes)",
        "Method of Least Squares (solving normal equations $A^T A x = A^T b$)"
      ],
      "answerIndex": 3,
      "solution": "When an engineering system has more equations than unknowns ($m > n$, here $20 > 4$) plus sensor noise, no single vector $x$ can satisfy every equation with zero error simultaneously. The **Method of Least Squares** minimizes the **sum of squared residuals** $\\|Ax - b\\|^2 = \\sum r_i^2$. Setting the gradient to zero yields the square **normal equations**: $$A^T A x = A^T b$$ Whenever $A$ has full column rank, $A^T A$ is invertible (shrinking the tall $20 \\times 4$ matrix into a solvable $4 \\times 4$ square system) and gives a unique best-fit solution $x$. By contrast, **Cramer's rule** requires a square $n \\times n$ matrix, **Simpson's $1/3$ rule** approximates definite integrals, and **Forward Euler** integrates ODEs.",
      "calculatorTip": "Overdetermined ($m > n$ rows vs. columns) $\\implies$ multiply both sides on the left by $A^T$ to make it square: **`A^T A x = A^T b`** = Least Squares!",
      "trap": "Choice A (**Cramer's rule**) crashes immediately because a non-square $20 \\times 4$ matrix has no determinant at all!",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-35",
      "number": 35,
      "subtopic": "Numerical ODE Solvers",
      "category": "Concept/Twist",
      "twistType": "RK4 vs. Taylor-Derivative Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "To simulate transient RL/RC circuit currents from a differential equation $\\dfrac{dy}{dt} = f(t, y)$, engineers widely favor the **4th-order Runge–Kutta (RK4)** method over basic Euler's method. What is the core mathematical concept behind each step of RK4?",
      "choices": [
        "It analytically computes four higher derivatives of $f(t, y)$ at every time step to assemble a 4th-degree Taylor polynomial.",
        "It averages four step slopes $\\frac{1}{6}(k_1 + 2k_2 + 2k_3 + k_4)$ for $O(h^4)$ accuracy without higher derivatives.",
        "It discretizes the differential equation into four coupled linear algebraic equations solved by Gaussian elimination.",
        "It extrapolates linearly across the full step $h$ using only the initial tangent slope evaluated at $f(t_n, y_n)$."
      ],
      "answerIndex": 1,
      "solution": "Basic **Euler's method** (Choice D) blindly marches across a full step $h$ using only the starting slope $k_1$, piling up drift fast. **RK4** samples **four slopes** inside $[t_n, t_n + h]$: $k_1$ at the start, two refined slopes $k_2, k_3$ at the **midpoint** $t_n + \\frac{h}{2}$, and $k_4$ at the **endpoint** $t_n + h$. It then advances with the weighted average: $$y_{n+1} = y_n + \\frac{h}{6}\\left(k_1 + 2k_2 + 2k_3 + k_4\\right)$$ Giving double weight to the accurate midpoint slopes matches a 4th-order Taylor expansion ($O(h^4)$ global accuracy) **without ever taking messy analytical derivatives of $f(t, y)$**!",
      "calculatorTip": "Memorize the RK4 weights **`1 - 2 - 2 - 1` divided by `6`**: $\\Delta y = \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$ (notice $1+2+2+1 = 6$, mirroring Simpson's rule!).",
      "trap": "Choice A is the sneaky textbook trap—RK4 matches the **order of accuracy** of a 4th-order Taylor series, but its whole breakthrough is doing so using ONLY evaluations of $f(t, y)$ with zero analytical higher derivatives!",
      "path": [
        "Mathematics",
        "Numerical Methods",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-36",
      "number": 36,
      "subtopic": "Electrostatics & Conductors",
      "category": "Engineering Application",
      "twistType": "Zero-Field vs. Zero-Potential Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "A hollow metal instrumentation enclosure (a **Faraday cage**) carries a net static charge and sits in an external static electric field, with **no charges placed inside the hollow cavity**. In electrostatic equilibrium, what is true about the electric field inside the cavity and the location of excess static charge?",
      "choices": [
        "The electric field inside the cavity equals the external field, and excess charge spreads uniformly through the metal wall thickness.",
        "The electric field inside the cavity is zero, while all excess static charge collects strictly on the inner cavity surface.",
        "The cavity electric field is zero, and all net excess static charge sits on the shell's outer surface.",
        "The electric potential inside the cavity is always strictly $0\\text{ V}$, no matter how much charge sits on the shell."
      ],
      "answerIndex": 2,
      "solution": "In **electrostatic equilibrium**, mobile electrons inside a conductor instantly rearrange until the internal electric field vanishes everywhere inside the metal AND inside a charge-free hollow cavity ($\\mathbf{E} = 0$). Applying Gauss's Law ($\\oint \\mathbf{E}\\cdot d\\mathbf{A} = Q_{\\text{enc}}/\\varepsilon_0 = 0$) to a surface inside the solid metal proves **zero net charge** can live in the bulk metal or on the inner cavity wall—pushing $100\\%$ of any net static charge strictly onto the **outer surface**. That is why metal chassis boxes and car bodies shield sensitive electronics from static fields!",
      "calculatorTip": "Faraday Cage 3-point checklist (empty cavity): **$E_{\\text{inside}} = 0$**, **all net $Q$ on OUTER surface**, and **potential $V_{\\text{inside}} = V_{\\text{surface}} = \\text{constant}$** (NOT necessarily $0\\text{ V}$!).",
      "trap": "Choice D is the #1 electrostatics trap! Zero field ($\\mathbf{E} = -\\nabla V = 0$) means electric potential $V$ is **constant** throughout the interior—NOT necessarily zero (if the shell is charged to $+10\\text{ kV}$, the entire cavity sits safely at $+10\\text{ kV}$ with zero voltage difference across it)!",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-37",
      "number": 37,
      "subtopic": "Maxwell's Equations & Magnetostatics",
      "category": "Concept/Twist",
      "twistType": "Maxwell-Equation Meaning Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "One of Maxwell's four fundamental equations is **Gauss's Law for Magnetism**, written as $\\nabla \\cdot \\mathbf{B} = 0$ (or $\\oint_S \\mathbf{B} \\cdot d\\mathbf{A} = 0$). What direct physical truth about magnetism does this equation express?",
      "choices": [
        "Stationary electric charges generate closed circular magnetic field lines around themselves.",
        "No isolated magnetic monopoles exist, so magnetic flux lines form closed loops.",
        "A time-varying magnetic field cannot induce a voltage in a closed conducting loop.",
        "Magnetic fields cannot penetrate conducting enclosures or ferromagnetic metals."
      ],
      "answerIndex": 1,
      "solution": "Divergence ($\\nabla \\cdot \\mathbf{B}$) checks whether field lines sprout out of an isolated source or vanish into an isolated sink. While electric field lines start on $+$ charges and end on $-$ charges ($\\nabla \\cdot \\mathbf{E} = \\rho/\\varepsilon_0$), **$\\nabla \\cdot \\mathbf{B} = 0$** everywhere—meaning whatever magnetic flux exits any closed 3D surface must loop right back into it! Physically, this states that **isolated magnetic monopoles (standalone North or South poles) do not exist**: every magnet is at least a North–South dipole, and every magnetic flux line forms an unbroken closed loop.",
      "calculatorTip": "Maxwell's 4 laws in plain English: **$\\nabla\\cdot\\mathbf{E}=\\rho/\\varepsilon_0$** (charges create $E$); **$\\nabla\\cdot\\mathbf{B}=0$** (no magnetic monopoles / closed $B$-loops); **$\\nabla\\times\\mathbf{E}=-\\partial\\mathbf{B}/\\partial t$** (Faraday induction); **$\\nabla\\times\\mathbf{B}=\\mu_0\\mathbf{J}+\\mu_0\\varepsilon_0\\partial\\mathbf{E}/\\partial t$** (Ampère–Maxwell).",
      "trap": "Choice A confuses static charges with moving charges (steady current $\\mathbf{J}$ makes circular $\\mathbf{B}$-lines, not static charges); Choice C flatly contradicts Faraday's Law of Induction!",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-38",
      "number": 38,
      "subtopic": "Magnetic Materials & Core Losses",
      "category": "Engineering Application",
      "twistType": "Eddy-vs-Hysteresis Swap Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "Power transformer cores are built from stacks of **thin, varnish-insulated sheets of soft silicon steel** rather than a single solid block of hard steel. What are the exact physical purposes of (1) the **thin insulated laminations** and (2) the **soft silicon-steel alloy**?",
      "choices": [
        "Thin laminations raise core reluctance to prevent saturation, while silicon steel widens the $B$–$H$ loop area.",
        "Thin laminations cut copper $I^2 R$ winding heat, while silicon steel eliminates primary-to-secondary leakage flux.",
        "Thin laminations shrink hysteresis loop losses, while soft silicon steel suppresses high-frequency winding skin effect.",
        "Insulated laminations curb eddy currents, while silicon steel narrows the $B$–$H$ loop and raises core resistivity."
      ],
      "answerIndex": 3,
      "solution": "An AC transformer core suffers two **iron (core) losses**: (1) **Eddy-current loss ($P_e \\propto t^2 f^2 B_{\\max}^2 / \\rho$)**—changing flux induces swirling currents inside the steel itself. Slicing the core into **thin insulated laminations** of thickness $t$ breaks those swirling paths into tiny high-resistance strips (halving sheet thickness cuts eddy-current loss to one-quarter!). (2) **Hysteresis loss ($P_h \\propto f B_{\\max}^{1.6}$)**—reversing magnetic domains $60$ times per second wastes heat proportional to the area inside the $B$–$H$ loop. **Soft silicon steel** magnetizes and demagnetizes effortlessly (giving a **narrow $B$–$H$ loop** for tiny hysteresis loss) while silicon also boosts electrical resistivity $\\rho$ to curb eddy currents even further!",
      "calculatorTip": "Clean 1-to-1 pairing: **Thin Insulated Laminations $\\to$ cut Eddy Currents ($P_e \\propto t^2$)**; **Soft Silicon Steel $\\to$ skinny $B$–$H$ loop (cut Hysteresis) + higher resistivity $\\rho$**.",
      "trap": "Choice C swaps which design fix controls which core loss—one of the most classic REE board-exam traps! Choice A is completely upside down (a **wider** $B$–$H$ loop is wanted only for permanent magnets, never AC transformer cores!).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-39",
      "number": 39,
      "subtopic": "Time-Varying Fields & Skin Effect",
      "category": "Engineering Application",
      "twistType": "Frequency-Scaling Reversal Trap",
      "sourceTag": "In Notes/Handouts",
      "prompt": "When high-frequency alternating current (AC) travels down a solid cylindrical copper conductor, the current crowds toward the outer surface—a phenomenon called the **skin effect**. How does increasing the AC frequency $f$ change the **skin depth $\\delta$** and the wire's **effective AC resistance $R_{\\text{AC}}$**?",
      "choices": [
        "Skin depth shrinks ($\\delta \\propto 1/\\sqrt{f}$), crowding current near the outer surface and raising $R_{\\text{AC}}$.",
        "Skin depth grows ($\\delta \\propto \\sqrt{f}$), spreading current deeper into the conductor core and lowering $R_{\\text{AC}}$.",
        "Skin depth depends strictly on wire diameter alone, so $R_{\\text{AC}}$ always equals $R_{\\text{DC}}$ at every frequency.",
        "Skin depth drops to zero for direct current (DC, $f = 0$), forcing DC strictly onto the outer conducting skin."
      ],
      "answerIndex": 0,
      "solution": "Alternating current induces stronger internal magnetic flux linkages near a wire's center than near its edge, giving the center higher internal inductance and pushing AC current outward. The characteristic penetration depth is the **skin depth**: $$\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}$$ Raising frequency $f$ **shrinks $\\delta$ as $1/\\sqrt{f}$** (in copper, $\\delta \\approx 8.5\\text{ mm}$ at $60\\text{ Hz}$, plunging to just $0.066\\text{ mm}$ at $1\\text{ MHz}$!). Because less cross-sectional area carries the current, **effective AC resistance rises** ($R_{\\text{AC}} > R_{\\text{DC}}$)—which is why RF transmitters use hollow copper pipes and high-frequency inductors use multi-strand **Litz wire**. (Bonus EM deep cut: electromagnetic power flow density itself is given by the **Poynting vector** $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$ in $\\text{W/m}^2$, showing that energy actually travels in the fields around the wire and enters inward into its conducting skin!)",
      "calculatorTip": "Formula hook: `δ = 1 / √(π f μ σ)`. Higher $f \\implies$ thinner skin $\\delta \\implies$ smaller active area $\\implies$ **higher $R_{\\text{AC}}$**. For **DC ($f = 0$)**, $\\delta = \\infty$ (completely uniform current across the whole wire!).",
      "trap": "Choice B reverses the inverse-square-root dependence on $f$; Choice D gets DC completely backwards—at $f = 0$, there is **zero** skin effect ($\\delta \\to \\infty$), so DC uses $100\\%$ of the wire's cross-section evenly!",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Deep-Cut Concepts & Applications"
      ]
    },
    {
      "id": "dc-40",
      "number": 40,
      "subtopic": "Waveguides & Special Functions in EM",
      "category": "Engineering Application",
      "twistType": "Polynomial-vs-Bessel Roots Trap",
      "sourceTag": "Syllabus Bridge Gap",
      "prompt": "When solving Maxwell's wave equation inside a circular **cylindrical waveguide**, the cutoff frequencies of transverse magnetic ($\\text{TM}_{nm}$) modes are fixed by the positive roots of the **Bessel function of the first kind**, $J_n(x) = 0$ (for integer order $n \\ge 0$). Which statement accurately describes the roots of $J_n(x) = 0$?",
      "choices": [
        "$J_n(x) = 0$ has at most $n$ distinct real roots, matching integer order $n$ like a degree-$n$ polynomial.",
        "$J_n(x) = 0$ has no real roots at all, so every circular waveguide cutoff value is strictly imaginary.",
        "For every integer $n \\ge 0$, $J_n(x) = 0$ has infinitely many real roots, giving an infinite mode ladder.",
        "$J_n(x) = 0$ has only one positive real root, limiting a circular waveguide to a single propagating mode."
      ],
      "answerIndex": 2,
      "solution": "Think of the Bessel function $J_n(x)$ as the cylindrical version of a gently decaying sine/cosine wave: as $x$ grows, $J_n(x)$ oscillates across zero forever (asymptotically $\\sim \\sqrt{\\frac{2}{\\pi x}}\\cos\\left(x - \\frac{n\\pi}{2} - \\frac{\\pi}{4}\\right)$). Consequently, for every integer order $n \\ge 0$, **$J_n(x) = 0$ has infinitely many strictly real roots** (and zero complex roots!). Each positive root $x_{nm}$ (starting with $x_{01} \\approx 2.405$ for the $\\text{TM}_{01}$ mode) sets a distinct cutoff frequency $f_{c,nm} = \\dfrac{x_{nm}}{2\\pi a\\sqrt{\\mu\\varepsilon}}$ for a cylindrical guide of radius $a$. (Related EM math deep cut: while circular/cylindrical wave problems rely on **Bessel functions**, 2D electrostatic conformal mapping relies on analytic complex functions obeying the **Cauchy–Riemann equations** $\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}$ and $\\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}$!)",
      "calculatorTip": "Picture $J_n(x)$ as **ripples on a circular drumhead**: zero-crossing rings repeat outward forever $\\implies$ **infinitely many strictly real roots**! Anchor root to know: $J_0(2.405) \\approx 0$.",
      "trap": "Choice A confuses the infinite-series transcendental Bessel function with a finite degree-$n$ polynomial (which has only $n$ roots); Choice D forgets that higher radial modes ($\\text{TM}_{01}, \\text{TM}_{02}, \\text{TM}_{03}, \\dots$) exist precisely because $J_n(x)$ crosses zero infinitely many times!",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Deep-Cut Concepts & Applications"
      ]
    }
  ],
  "codes": {
    "Numerical Methods": "Math",
    "Engineering Electromagnetism 1": "EE 01"
  }
});
