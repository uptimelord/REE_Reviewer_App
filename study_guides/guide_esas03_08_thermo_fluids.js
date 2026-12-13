window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-03-08",
  "subject": "ESAS",
  "code": "ESAS 03 & 08",
  "title": "Thermodynamics & Fluid Mechanics",
  "subtitle": "Plain-English mastery of temperature scales, laws of thermodynamics, all 5 ideal gas processes, entropy, Carnot/power cycles, heat transfer, hydrostatics, Bernoulli, Darcy–Weisbach, and pumps/turbines.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 03 & 08",
  "readMinutes": 32,
  "practiceHash": "#/ESAS/Thermodynamics%20%26%20Fluid%20Mechanics",
  "intro": "Thermodynamics (ESAS 03) tracks how heat turns into mechanical work, while Fluid Mechanics (ESAS 08) tracks how liquids and gases push on tanks, flow through pipes, and spin hydro turbines. Every formula sits on its own clean card with everyday symbol explanations, step-by-step solving instructions, common exam variations, and Python-verified worked examples.",
  "sections": [
    {
      "id": "thermo-foundations",
      "heading": "1. Thermodynamics Foundations: Temperature, Laws, Heat & Specific Heats",
      "lead": "Before touching any heat engine or gas equation, lock down absolute temperature scales, energy bookkeeping (closed vs. open systems), and how substances absorb heat.",
      "blocks": [
        {
          "type": "table",
          "caption": "The Four Laws of Thermodynamics & System Types (Plain-English Summary)",
          "headers": [
            "Law / System",
            "Everyday Meaning",
            "Key Exam Takeaway"
          ],
          "rows": [
            [
              "**Zeroth Law**",
              "If A matches C's temperature and B matches C, then A and B have the same temperature.",
              "Defines **temperature** and makes thermometers possible."
            ],
            [
              "**First Law**",
              "Energy cannot appear out of thin air or vanish; it only changes form.",
              "Closed system: $\\Delta U = Q - W$; rules out a 1st-kind perpetual motion machine."
            ],
            [
              "**Second Law**",
              "Heat naturally flows hot $\\to$ cold; total disorder (**entropy**) never drops.",
              "No engine can hit $100\\%$ efficiency (Kelvin–Planck & Clausius statements)."
            ],
            [
              "**Third Law**",
              "As temperature drops toward absolute zero ($0\\text{ K}$), a perfect crystal's entropy hits $0$.",
              "Sets absolute zero ($0\\text{ K} = -273.15^\\circ\\text{C}$) as unreachable."
            ],
            [
              "**Closed vs. Open vs. Isolated**",
              "**Closed** (piston): energy crosses, NO mass. **Open** (turbine/pump): mass + energy cross. **Isolated**: neither crosses.",
              "Closed = Control Mass; Open = Control Volume (steady flow: $\\dot{m}_{\\text{in}} = \\dot{m}_{\\text{out}}$)."
            ]
          ],
          "problem": "**Decision Pair (Closed vs. Open System & Zeroth vs. Second Law):** How does a **closed system** differ from an **open control volume**, and which law of thermodynamics defines temperature versus entropy direction?",
          "answer": "Closed systems cross **energy only** (fixed mass); open systems cross **both mass and energy**. The **Zeroth Law** defines temperature; the **Second Law** sets entropy direction and caps engine efficiency.",
          "walkthrough": "Remember also the boundary-work split: closed systems use $W = \\int P\\,dV$, while reversible steady-flow open machines use $w = -\\int v\\,dP$."
        },
        {
          "type": "concept",
          "title": "Temperature Scales & Energy Bookkeeping (Closed vs. Open Systems)",
          "body": "Thermodynamics formulas break instantly if you plug in relative temperatures ($^\\circ\\text{C}$ or $^\\circ\\text{F}$) instead of **absolute** temperatures ($\\text{K}$ or $^\\circ\\text{R}$). Once temperatures are converted, pick **Closed-System** ($\\Delta U$) for a sealed cylinder/tank, or **Steady-Flow** ($\\Delta h$) when fluid continuously streams through a pump, boiler, nozzle, or turbine.",
          "formulas": [
            {
              "label": "Temperature Scale Conversions & ΔT Rule",
              "eq": "\\begin{aligned} T(^\\circ\\text{F}) &= \\tfrac{9}{5}T(^\\circ\\text{C}) + 32 \\\\ T(\\text{K}) &= T(^\\circ\\text{C}) + 273.15 \\\\ T(^\\circ\\text{R}) &= T(^\\circ\\text{F}) + 459.67 \\end{aligned}",
              "vars": [
                [
                  "$T(^\\circ\\text{C}), T(^\\circ\\text{F})$",
                  "everyday relative temperatures in Celsius and Fahrenheit"
                ],
                [
                  "$T(\\text{K}), T(^\\circ\\text{R})$",
                  "absolute temperatures measured from absolute zero (Kelvin for SI, Rankine for English)"
                ],
                [
                  "$\\Delta T$",
                  "temperature **change** ($1^\\circ\\text{C} = 1\\text{ K} = 1.8^\\circ\\text{F} = 1.8^\\circ\\text{R}$)"
                ]
              ],
              "steps": [
                "Check whether the problem asks for a **temperature reading** ($T$) or a **temperature change** ($\\Delta T$).",
                "For a reading $T$, use the full conversion with $+32$, $+273.15$, or $+459.67$.",
                "For a change $\\Delta T$, NEVER add $32$ or $273.15$—only multiply or divide by $1.8$ ($\\tfrac{9}{5}$) when switching between SI ($^\\circ\\text{C}/\\text{K}$) and English ($^\\circ\\text{F}/^\\circ\\text{R}$)."
              ],
              "variations": [
                "**Reverse Fahrenheit to Celsius:** $T(^\\circ\\text{C}) = \\tfrac{5}{9}\\big(T(^\\circ\\text{F}) - 32\\big)$.",
                "**Kelvin to Rankine shortcut:** Since both start at absolute zero, simply multiply by $1.8$: $T(^\\circ\\text{R}) = 1.8\\,T(\\text{K})$.",
                "**Famous numerical crossovers:** Celsius and Fahrenheit match at **$-40^\\circ$**; Fahrenheit and Kelvin match at **$574.25$**!"
              ],
              "example": "Room temperature $68^\\circ\\text{F} \\to (68 - 32)(5/9) = 20^\\circ\\text{C} \\to 20 + 273.15 =$ **`293.15 K`**. Meanwhile, a temperature **rise** of $\\Delta T = 10^\\circ\\text{C}$ equals $10 \\times 1.8 =$ **`18 °R`** (NOT $477.67^\\circ\\text{R}$!).",
              "trap": "Never add $+459.67$ or $+273.15$ to a temperature **change** $\\Delta T$! A $10^\\circ\\text{C}$ rise is $10\\text{ K}$ and $18^\\circ\\text{R}$.",
              "problem": "**Decision Pair (Point Temperature vs. Temperature Change):** Convert a room temperature of **$68^\\circ\\text{F}$** into Kelvin, AND convert a temperature **rise** of **$\\Delta T = 10^\\circ\\text{C}$** into Rankine ($^\\circ\\text{R}$).",
              "answer": "**$293.15\\text{ K}$** for the point temperature; **$\\Delta T = 18^\\circ\\text{R}$** for the temperature rise.",
              "walkthrough": "Point conversion adds the offset: $(68 - 32)(5/9) + 273.15 = 293.15\\text{ K}$. A temperature **difference** drops all offsets: $\\Delta T_{\\text{R}} = 1.8\\,\\Delta T_{\\text{C}} = 18^\\circ\\text{R}$."
            },
            {
              "label": "Closed-System First Law of Thermodynamics",
              "eq": "\\Delta U = Q - W",
              "vars": [
                [
                  "$\\Delta U$",
                  "change in internal energy stored inside the sealed substance ($U_2 - U_1$, in J or kJ)"
                ],
                [
                  "$Q$",
                  "heat entering the system (`+` if absorbed/heated, `-` if lost/cooled)"
                ],
                [
                  "$W$",
                  "work done **BY** the system on its surroundings (`+` if expanding/pushing out, `-` if compressed)"
                ]
              ],
              "steps": [
                "Confirm no mass enters or leaves (sealed tank or piston-cylinder).",
                "Assign signs carefully: heat **IN** is $+Q$, heat **OUT** is $-Q$; work done **BY** gas (expansion) is $+W$, work done **ON** gas (compression) is $-W$.",
                "Compute $\\Delta U = Q - W$, or rearrange to $Q = \\Delta U + W$."
              ],
              "variations": [
                "**Physics / Excel Notes convention:** If $W_{\\text{on}}$ is defined as work done **ON** the gas, the law is written $\\Delta U = Q + W_{\\text{on}}$ (same physics—compressing a gas adds energy to it!).",
                "**Complete cycle:** Returning to the starting state gives $\\Delta U = 0$, so $Q_{\\text{net}} = W_{\\text{net}}$.",
                "**Adiabatic sealed process ($Q = 0$):** $\\Delta U = -W$ (expanding without heat cools the gas; compressing without heat warms it)."
              ],
              "example": "A piston gas absorbs $Q = 600\\text{ J}$ of heat and expands to do $W = 250\\text{ J}$ of work on its surroundings: $\\Delta U = 600 - 250 =$ **`+350 J`**. (If instead $320\\text{ J}$ of work is done **ON** the gas and $\\Delta U = +560\\text{ J}$, then $W = -320\\text{ J} \\implies Q = 560 + (-320) =$ **`240 J` absorbed**.)",
              "trap": "Always read whether work is done **BY** the gas or **ON** the gas! Compressing a gas adds energy to it, so it raises $\\Delta U$.",
              "problem": "A gas inside a piston absorbs **$Q = 600\\text{ J}$** and expands doing **$W = 250\\text{ J}$** of work. Find $\\Delta U$. What if instead $320\\text{ J}$ of work is done **ON** the gas and $\\Delta U = +560\\text{ J}$?",
              "answer": "Case 1: **$\\Delta U = +350\\text{ J}$**. Case 2: **$Q = +240\\text{ J}$ absorbed**.",
              "walkthrough": "Sign rule: work BY gas is $+W$, work ON gas is $-W$. Case 1: $\\Delta U = 600 - 250 = +350\\text{ J}$. Case 2: $Q = \\Delta U + W = 560 + (-320) = +240\\text{ J}$."
            },
            {
              "label": "Steady-Flow Energy Equation (SFEE — Open Systems)",
              "eq": "\\begin{aligned} q - w_s &= \\Delta h + \\frac{v_2^2 - v_1^2}{2} + g(z_2 - z_1) \\\\ h &= u + P v \\end{aligned}",
              "vars": [
                [
                  "$q, w_s$",
                  "heat added per unit mass and shaft work **out** per unit mass (J/kg or kJ/kg)"
                ],
                [
                  "$h$",
                  "specific **enthalpy** ($u + Pv$, internal energy plus flow-pushing work, J/kg or kJ/kg)"
                ],
                [
                  "$v_1, v_2$",
                  "inlet and exit fluid speeds (m/s)"
                ],
                [
                  "$z_1, z_2$",
                  "inlet and exit heights (m), with $g = 9.81\\text{ m/s}^2$"
                ]
              ],
              "steps": [
                "Identify the device (turbine, compressor, nozzle, boiler, or throttling valve) and cross out zero terms.",
                "**Unit consistency trap:** If $\\Delta h$ is in **kJ/kg**, divide $\\tfrac{v_2^2 - v_1^2}{2}$ and $g\\Delta z$ by **$1{,}000$** to convert J/kg $\\to$ kJ/kg!",
                "Multiply specific power $w_s$ (kJ/kg) by mass flow rate $\\dot{m}$ (kg/s) to get total shaft power $\\dot{W}_s = \\dot{m} w_s$ (kW)."
              ],
              "variations": [
                "**Adiabatic Turbine / Compressor (negligible KE & PE):** $w_s = h_1 - h_2$ (positive for turbine output, negative for compressor input).",
                "**Adiabatic Nozzle ($q = 0, w_s = 0$, slow inlet $v_1 \\approx 0$):** $v_2 = \\sqrt{2(h_1 - h_2)}$ (with $h$ in **J/kg**!).",
                "**Throttling Valve ($q = 0, w_s = 0, \\Delta\\text{KE} \\approx 0$):** Enthalpy stays constant ($h_1 = h_2$, **isenthalpic**) while pressure drops sharply."
              ],
              "example": "Steam enters an insulated nozzle slowly and drops in enthalpy by $h_1 - h_2 = 50\\text{ kJ/kg} = 50{,}000\\text{ J/kg}$: exit velocity is $v_2 = \\sqrt{2(50{,}000)} =$ **`316.23 m/s`**.",
              "trap": "Forgetting the **$1{,}000$** factor between kJ/kg and $\\text{m}^2/\\text{s}^2$ (J/kg) makes nozzle speed off by $\\sqrt{1000} \\approx 31.6\\times$!",
              "problem": "Steam enters a well-insulated nozzle at negligible inlet speed and drops in enthalpy by **$h_1 - h_2 = 50\\text{ kJ/kg}$**. Find the exit steam velocity $v_2$.",
              "answer": "**$316.2\\text{ m/s}$**.",
              "walkthrough": "Convert enthalpy drop to **J/kg** first ($50{,}000\\text{ J/kg}$!): $v_2 = \\sqrt{2(50{,}000)} = 316.23\\text{ m/s}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Sensible Heat, Latent Heat, Thermal Expansion & Gas Specific Heats",
          "body": "Adding heat to a substance either **raises its temperature** (sensible heat) or **melts/boils its phase** at a fixed temperature (latent heat). For solids, heating also makes beams and rails expand. For ideal gases, constant-pressure heating needs extra heat ($c_p > c_v$) because the gas also does expansion work.",
          "formulas": [
            {
              "label": "Sensible Heat, Latent Heat & Calorimetry",
              "eq": "\\begin{aligned} Q_s &= m c \\Delta T \\\\ Q_L &= m L \\end{aligned}",
              "vars": [
                [
                  "$Q_s, Q_L$",
                  "sensible heat (changes temperature) and latent heat (changes phase at constant $T$)"
                ],
                [
                  "$m$",
                  "mass of the substance (kg or g)"
                ],
                [
                  "$c$",
                  "specific heat capacity (water: $4.186\\text{ kJ/(kg}\\cdot^\\circ\\text{C)} = 1\\text{ cal/(g}\\cdot^\\circ\\text{C)} = 1\\text{ BTU/(lb}\\cdot^\\circ\\text{F)}$)"
                ],
                [
                  "$L$",
                  "latent heat of fusion ($L_f \\approx 334\\text{ kJ/kg} = 80\\text{ cal/g}$) or vaporization ($L_v \\approx 2{,}260\\text{ kJ/kg} = 540\\text{ cal/g}$)"
                ]
              ],
              "steps": [
                "Split the heating path into flat steps (phase changes using $mL$) and sloped steps (temperature changes using $mc\\Delta T$).",
                "Check if there is enough heat to finish a phase change BEFORE assuming temperature rises past $0^\\circ\\text{C}$ or $100^\\circ\\text{C}$!",
                "For mixing hot and cold objects in an insulated cup, set $Q_{\\text{lost by hot}} = Q_{\\text{gained by cold}}$ and solve for $T_f$."
              ],
              "variations": [
                "**Heat capacity ($C$):** Total heat per degree for a whole object is $C = m c$ (units: J/K), NOT per kg.",
                "**BTU definition shortcut:** $1\\text{ BTU}$ warms $1\\text{ lb}$ of water by $1^\\circ\\text{F}$ (so $2\\text{ lb}$ from $32^\\circ\\text{F}$ to $212^\\circ\\text{F}$ needs $2 \\times 180 = 360\\text{ BTU}$).",
                "**Freezing releases heat:** Turning liquid water into ice **evolves (releases)** latent heat $m L_f$ to the surroundings."
              ],
              "example": "Turning $0.1\\text{ kg}$ of water at $20^\\circ\\text{C}$ completely into steam at $100^\\circ\\text{C}$ takes $Q_s = 0.1(4.186)(80) = 33.49\\text{ kJ}$ to reach boiling, plus $Q_L = 0.1(2{,}260) = 226.0\\text{ kJ}$ to boil $\\to$ total **`259.49 kJ`**.",
              "trap": "Never use $Q = mc\\Delta T$ straight across a boiling or melting point! Always check whether the heat runs out mid-boil (leaving $T$ stuck at $100^\\circ\\text{C}$).",
              "problem": "How much total heat turns **$0.10\\text{ kg}$** of liquid water at **$20^\\circ\\text{C}$** completely into dry steam at **$100^\\circ\\text{C}$** ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$, $h_{fg} = 2{,}260\\text{ kJ/kg}$)?",
              "answer": "**$259.5\\text{ kJ}$**.",
              "walkthrough": "Sum sensible heat to $100^\\circ\\text{C}$ ($0.10 \\times 4.186 \\times 80 = 33.49\\text{ kJ}$) plus latent heat ($0.10 \\times 2{,}260 = 226.0\\text{ kJ}$) $= 259.49\\text{ kJ}$."
            },
            {
              "label": "Linear & Volume Thermal Expansion",
              "eq": "\\begin{aligned} \\Delta L &= \\alpha L \\Delta T \\\\ \\Delta V &= \\beta V \\Delta T, \\quad \\beta \\approx 3\\alpha \\end{aligned}",
              "vars": [
                [
                  "$\\Delta L, \\Delta V$",
                  "change in length (m or mm) and change in volume ($\\text{m}^3$ or $\\text{cm}^3$)"
                ],
                [
                  "$L, V$",
                  "original length and original volume before heating"
                ],
                [
                  "$\\alpha, \\beta$",
                  "coefficients of linear and volume expansion ($1/^\\circ\\text{C}$); for isotropic solids, $\\beta = 3\\alpha$"
                ],
                [
                  "$\\Delta T$",
                  "temperature change ($T_2 - T_1$, in $^\\circ\\text{C}$ or K)"
                ]
              ],
              "steps": [
                "Check whether the problem gives linear $\\alpha$ (for bars/rails/bridges) or volumetric $\\beta$ (for liquids or 3D blocks).",
                "If asked for volume expansion of a solid given only $\\alpha$, multiply by $3$ ($\\beta = 3\\alpha$; for area expansion use $2\\alpha$).",
                "Multiply $\\alpha L \\Delta T$ (or $\\beta V \\Delta T$) and convert meters to mm ($\\times 1{,}000$) if requested."
              ],
              "variations": [
                "**Hole in a heated metal plate:** Heating expands the hole by the **exact same** percentage as a solid plug of the same metal (the hole gets **BIGGER**, not smaller!).",
                "**Liquid thermometer rise:** $\\Delta h = \\Delta V / A_{\\text{tube}} = \\beta V_0 \\Delta T / A_{\\text{tube}}$ (ignoring glass expansion).",
                "**Apparent liquid expansion:** Because the glass flask also expands, $\\beta_{\\text{apparent}} = \\beta_{\\text{liquid}} - \\beta_{\\text{container}}$."
              ],
              "example": "A $30.0\\text{ m}$ steel bridge beam ($\\alpha = 1.2 \\times 10^{-5}/^\\circ\\text{C}$) warms from $15^\\circ\\text{C}$ to $35^\\circ\\text{C}$ ($\\Delta T = 20^\\circ\\text{C}$): $\\Delta L = (1.2 \\times 10^{-5})(30.0)(20) = 0.0072\\text{ m} =$ **`7.2 mm`**.",
              "problem": "A **$30.0\\text{ m}$** steel bridge girder ($\\alpha = 1.2 \\times 10^{-5}/^\\circ\\text{C}$) warms from **$15^\\circ\\text{C}$** to **$35^\\circ\\text{C}$**. Find its free thermal expansion $\\Delta L$.",
              "answer": "**$7.2\\text{ mm}$**.",
              "walkthrough": "$\\Delta L = \\alpha L_0 \\Delta T = (1.2\\times 10^{-5})(30.0)(20) = 0.0072\\text{ m} = 7.2\\text{ mm}$."
            },
            {
              "label": "Ideal Gas Specific Heats ($c_p$, $c_v$, $R$, $k$)",
              "eq": "\\begin{aligned} c_p - c_v &= R, \\quad k = \\frac{c_p}{c_v} \\\\ \\Delta U &= m c_v \\Delta T, \\quad \\Delta H = m c_p \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$c_p, c_v$",
                  "specific heats at constant pressure and constant volume ($\\text{kJ/(kg}\\cdot\\text{K)}$); ALWAYS $c_p > c_v$"
                ],
                [
                  "$R$",
                  "specific gas constant ($R = R_u / \\text{MW}$; for air, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$)"
                ],
                [
                  "$k$ (or $\\gamma$)",
                  "specific heat ratio: **$1.67$** for monatomic (He, Ar), **$1.40$** for diatomic (air, $\\text{O}_2, \\text{N}_2$)"
                ],
                [
                  "$\\Delta U, \\Delta H$",
                  "changes in internal energy and enthalpy for **ANY** ideal-gas process"
                ]
              ],
              "steps": [
                "Compute $c_v = \\dfrac{R}{k - 1}$ and $c_p = \\dfrac{k R}{k - 1}$ when only $R$ and $k$ are given.",
                "Remember the golden ideal-gas rule: $\\Delta U = m c_v \\Delta T$ and $\\Delta H = m c_p \\Delta T$ hold for **EVERY** ideal-gas process (even isothermal, polytropic, or adiabatic!), NOT just constant-$V$ or constant-$P$!",
                "For molar quantities, use $\\bar{c}_p - \\bar{c}_v = R_u = 8.314\\text{ J/(mol}\\cdot\\text{K)}$."
              ],
              "variations": [
                "**Same heat $Q$, different temperature rise:** Heating a gas at constant **volume** raises $T$ MORE than heating at constant **pressure**, because $c_v < c_p$ (none of the heat goes into expansion work).",
                "**Air reference values (memorize!):** $R = 0.287$, $c_v = 0.718$, $c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.40$.",
                "**Gas density & state check:** $P v = R T$ and $P V = m R T$ (with $P$ in kPa, $V$ in $\\text{m}^3$, $T$ in K)."
              ],
              "example": "For dry air ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.4$): $c_v = 0.287 / (1.4 - 1) =$ **`0.7175 kJ/(kg·K)`**, and $c_p = 1.4(0.7175) =$ **`1.0045 kJ/(kg·K)`** (check: $1.0045 - 0.7175 = 0.287 = R$!).",
              "problem": "Dry air has gas constant **$R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$** and specific heat ratio **$k = 1.40$**. Compute $c_v$ and $c_p$.",
              "answer": "**$c_v = 0.7175\\text{ kJ/(kg}\\cdot\\text{K)}$** and **$c_p = 1.0045\\text{ kJ/(kg}\\cdot\\text{K)}$**.",
              "walkthrough": "$c_v = R/(k - 1) = 0.287/0.40 = 0.7175$; $c_p = k\\,c_v = 1.4(0.7175) = 1.0045$ (check: $c_p - c_v = 0.287 = R$)."
            }
          ]
        }
      ]
    },
    {
      "id": "ideal-gas-processes",
      "heading": "2. All 5 Ideal Gas Processes & Entropy Change",
      "lead": "Every ideal-gas process is just a special case of $PV^n = \\text{const}$. Know the $P$–$V$ curve shape, work formula, and heat formula for all five—plus how to track entropy.",
      "blocks": [
        {
          "type": "table",
          "caption": "Summary of the 5 Ideal Gas Processes ($PV^n = C$)",
          "headers": [
            "Process",
            "Fixed Property & $n$",
            "$P$–$V$ Curve",
            "Work $W$ (Closed)",
            "Heat $Q$"
          ],
          "rows": [
            [
              "**Isobaric**",
              "$P = C$ ($n = 0$)",
              "Horizontal line",
              "$P(V_2 - V_1)$",
              "$\\Delta H = m c_p \\Delta T$"
            ],
            [
              "**Isochoric**",
              "$V = C$ ($n = \\infty$)",
              "Vertical line",
              "$0$",
              "$\\Delta U = m c_v \\Delta T$"
            ],
            [
              "**Isothermal**",
              "$T = C$ ($n = 1$)",
              "Hyperbola ($PV=C$)",
              "$P_1 V_1 \\ln(V_2/V_1)$",
              "$Q = W$ ($\\Delta U = 0$)"
            ],
            [
              "**Isentropic**",
              "$S = C$ ($n = k$)",
              "Steeper curve ($PV^k=C$)",
              "$(P_1 V_1 - P_2 V_2)/(k-1)$",
              "$0$ (adiabatic)"
            ],
            [
              "**Polytropic**",
              "$PV^n = C$ (any $n$)",
              "General curve",
              "$(P_1 V_1 - P_2 V_2)/(n-1)$",
              "$m c_n \\Delta T = \\Delta U + W$"
            ]
          ],
          "problem": "**Decision Pair (Adiabatic vs. Isentropic):** A high-pressure gas passes adiabatically ($Q = 0$) through a throttling expansion valve with zero shaft work. Is this process **isentropic** ($\\Delta S = 0$)?",
          "answer": "**No**—throttling is **isenthalpic** ($h_1 = h_2$) and **irreversible**, so entropy **increases** ($\\Delta S > 0$). Only a **reversible** adiabatic process is isentropic!",
          "walkthrough": "Every isentropic process with $Q=0$ is adiabatic, but an irreversible adiabatic process (throttling, friction) always generates entropy ($\\Delta S > 0$)."
        },
        {
          "type": "concept",
          "title": "The 5 Ideal Gas Processes (One Card Each) & Entropy",
          "body": "Remember that **work ($W$)** in a closed piston is simply the **area under the $P$–$V$ curve**. A vertical line (constant volume) has zero area underneath ($W = 0$), while a horizontal line (constant pressure) is just a rectangle ($W = P\\Delta V$).",
          "formulas": [
            {
              "label": "Process 1: Isobaric (Constant Pressure, $n = 0$)",
              "eq": "\\begin{aligned} \\frac{V_1}{T_1} &= \\frac{V_2}{T_2}, \\quad W = P(V_2 - V_1) \\\\ Q &= \\Delta H = m c_p \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$P$",
                  "constant absolute pressure (kPa; multiplying $\\text{kPa} \\times \\text{m}^3$ gives **kJ** directly!)"
                ],
                [
                  "$V_1, V_2$",
                  "starting and ending volumes ($\\text{m}^3$)"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures (K)"
                ],
                [
                  "$W, Q$",
                  "boundary work and total heat transferred (kJ)"
                ]
              ],
              "steps": [
                "Spot the cue words: 'constant pressure', 'frictionless weighted piston', or 'Charles's law'.",
                "Use $V_1/T_1 = V_2/T_2$ (with $T$ in **K**) to find any missing volume or temperature.",
                "Compute work $W = P(V_2 - V_1) = m R (T_2 - T_1)$ and heat $Q = m c_p (T_2 - T_1)$."
              ],
              "variations": [
                "**Using mass & temperature directly:** Because $PV = mRT$, boundary work is also $W = m R (T_2 - T_1)$.",
                "**Fraction of heat going to work:** $W/Q = R/c_p = (k-1)/k$ (for air, $28.6\\%$ becomes work and $71.4\\%$ raises $\\Delta U$).",
                "**Entropy change:** $\\Delta S = m c_p \\ln(T_2/T_1) = m c_p \\ln(V_2/V_1)$."
              ],
              "example": "Gas in a weighted piston at constant $P = 200\\text{ kPa}$ expands from $V_1 = 0.10\\text{ m}^3$ to $V_2 = 0.35\\text{ m}^3$: work done by the gas is $W = 200(0.35 - 0.10) =$ **`50.0 kJ`**.",
              "problem": "Gas inside a piston expands at constant pressure **$P = 200\\text{ kPa}$** from **$0.10\\text{ m}^3$** to **$0.35\\text{ m}^3$**. Compute boundary work $W$.",
              "answer": "**$50.0\\text{ kJ}$**.",
              "walkthrough": "$W = P(V_2 - V_1) = 200(0.35 - 0.10) = 50.0\\text{ kJ}$."
            },
            {
              "label": "Process 2: Isochoric / Isometric (Constant Volume, $n = \\infty$)",
              "eq": "\\begin{aligned} \\frac{P_1}{T_1} &= \\frac{P_2}{T_2}, \\quad W = 0 \\\\ Q &= \\Delta U = m c_v \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$P_1, P_2$",
                  "starting and ending **absolute** pressures (kPa abs or psia)"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures (K or $^\\circ\\text{R}$)"
                ],
                [
                  "$W$",
                  "boundary work—ALWAYS **$0$** because the walls cannot move!"
                ],
                [
                  "$Q, \\Delta U$",
                  "heat added goes $100\\%$ into internal energy ($m c_v \\Delta T$)"
                ]
              ],
              "steps": [
                "Spot the cue words: 'rigid tank', 'sealed steel vessel', 'isochoric', 'isovolumetric', or 'isometric'.",
                "Immediately write $W = 0$ and $Q = \\Delta U = m c_v (T_2 - T_1)$.",
                "Use $P_1 / T_1 = P_2 / T_2$ (remembering to convert gauge pressure to **absolute** first!)."
              ],
              "variations": [
                "**Gauge pressure trap (Excel Thermo Q29):** Convert `psig` to `psia` ($+14.7$) BEFORE applying $P_1/T_1 = P_2/T_2$, and subtract $14.7$ back if asked for `psig`.",
                "**Entropy change:** $\\Delta S = m c_v \\ln(T_2/T_1) = m c_v \\ln(P_2/P_1)$.",
                "**$P$–$V$ graph:** Vertical straight line (zero area under the curve $\\implies W = 0$)."
              ],
              "example": "Heating $2.0\\text{ kg}$ of air ($c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$) inside a rigid tank by $\\Delta T = 100\\text{ K}$ produces $W =$ **`0 kJ`** and requires $Q = \\Delta U = 2.0(0.718)(100) =$ **`143.6 kJ`**.",
              "problem": "Heating **$2.0\\text{ kg}$** of air ($c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$) inside a rigid sealed tank by **$\\Delta T = 100\\text{ K}$** produces what work $W$ and requires what heat $Q$?",
              "answer": "**$W = 0\\text{ kJ}$** and **$Q = 143.6\\text{ kJ}$**.",
              "walkthrough": "A rigid vessel has $dV = 0 \\implies W = 0$, so $Q = \\Delta U = m c_v \\Delta T = 2.0(0.718)(100) = 143.6\\text{ kJ}$."
            },
            {
              "label": "Process 3: Isothermal (Constant Temperature, $n = 1$)",
              "eq": "\\begin{aligned} P_1 V_1 &= P_2 V_2, \\quad \\Delta U = 0 \\\\ Q &= W = P_1 V_1 \\ln\\!\\left(\\frac{V_2}{V_1}\\right) \\end{aligned}",
              "vars": [
                [
                  "$P_1 V_1$",
                  "initial pressure $\\times$ volume (equals $m R T$, in kJ when using kPa and $\\text{m}^3$)"
                ],
                [
                  "$V_2 / V_1$",
                  "volume expansion ratio (equals $P_1 / P_2$ by Boyle's Law!)"
                ],
                [
                  "$\\Delta U, \\Delta H$",
                  "BOTH equal **$0$** for an ideal gas because $\\Delta T = 0$"
                ],
                [
                  "$Q, W$",
                  "heat absorbed equals work done (natural log **`ln`**, NOT base-10 `log`!)"
                ]
              ],
              "steps": [
                "Confirm $T$ is constant $\\implies$ immediately set $\\Delta U = 0$, $\\Delta H = 0$, and $Q = W$.",
                "Use $P_1 V_1 = P_2 V_2$ (Boyle's law) to get the ratio $V_2/V_1$ or $P_1/P_2$.",
                "Compute $W = P_1 V_1 \\ln(V_2/V_1) = m R T \\ln(P_1/P_2)$ using natural log `ln`."
              ],
              "variations": [
                "**Given pressures instead of volumes:** Replace $V_2/V_1$ with **$P_1/P_2$** (note the flip!): $W = P_1 V_1 \\ln(P_1/P_2)$.",
                "**$P$–$V$ graph shape:** Rectangular **hyperbola** ($PV = \\text{const}$)—classic Excel Thermo Q42!",
                "**Entropy change:** Simply $\\Delta S = Q / T = m R \\ln(V_2 / V_1)$."
              ],
              "example": "An ideal gas at $P_1 = 400\\text{ kPa}$, $V_1 = 0.20\\text{ m}^3$ expands isothermally to $V_2 = 0.40\\text{ m}^3$: $W = Q = (400)(0.20)\\ln(0.40/0.20) = 80\\ln 2 =$ **`55.45 kJ`**, while $\\Delta U =$ **`0 kJ`**.",
              "trap": "Never press base-10 `log` instead of natural log `ln`—and remember $V_2/V_1 = P_1/P_2$ (compression gives negative work).",
              "problem": "An ideal gas at **$P_1 = 400\\text{ kPa}$**, **$V_1 = 0.20\\text{ m}^3$** expands **isothermally** to **$V_2 = 0.40\\text{ m}^3$**. Find $W$, $Q$, and $\\Delta U$.",
              "answer": "**$W = Q = 55.45\\text{ kJ}$** and **$\\Delta U = 0\\text{ kJ}$**.",
              "walkthrough": "For an ideal gas at constant $T$, $\\Delta U = 0$, so $Q = W = P_1 V_1 \\ln(V_2/V_1) = 80\\ln 2 = 55.45\\text{ kJ}$."
            },
            {
              "label": "Process 4: Isentropic / Reversible Adiabatic ($n = k$)",
              "eq": "\\begin{aligned} P_1 V_1^k &= P_2 V_2^k, \\quad Q = 0 \\\\ \\frac{T_2}{T_1} &= \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{V_1}{V_2}\\right)^{k-1} \\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "specific heat ratio $c_p/c_v$ ($1.40$ for air/diatomic gas; $1.67$ for monatomic gas)"
                ],
                [
                  "$Q, \\Delta S$",
                  "BOTH equal **$0$** (no heat transfer AND reversible $\\implies$ constant entropy)"
                ],
                [
                  "$P_1, P_2, V_1, V_2$",
                  "absolute pressures and volumes at states 1 and 2"
                ],
                [
                  "$T_1, T_2$",
                  "absolute temperatures in Kelvin (or Rankine)"
                ]
              ],
              "steps": [
                "Spot the cue words: 'isentropic', 'reversible adiabatic', 'fast insulated compression/expansion'.",
                "Immediately write $Q = 0$ and $\\Delta S = 0$, so $W = -\\Delta U = -m c_v (T_2 - T_1)$.",
                "Use the exact power relation connecting the two properties you know ($P$–$V$, $T$–$P$, or $T$–$V$)."
              ],
              "variations": [
                "**Closed-system adiabatic work:** $W = \\dfrac{P_1 V_1 - P_2 V_2}{k - 1} = \\dfrac{m R (T_1 - T_2)}{k - 1} = -\\Delta U$.",
                "**Steeper than an isotherm:** On a $P$–$V$ diagram, an adiabatic curve drops **steeper** than an isothermal curve because $k > 1$.",
                "**Open steady-flow (compressor/turbine):** Ideal shaft work is $w_s = \\dfrac{k}{k - 1} R (T_1 - T_2) = h_1 - h_2$ (extra factor of $k$!)."
              ],
              "example": "Air ($k = 1.4$) at $T_1 = 300\\text{ K}$ is compressed isentropically across a pressure ratio $P_2 / P_1 = 8$: $T_2 = 300 \\times 8^{(1.4 - 1)/1.4} = 300 \\times 8^{0.2857} =$ **`543.43 K`**.",
              "trap": "Don't mix up the exponent! $(k-1)/k$ goes with **$P_2/P_1$**, while $(k-1)$ alone goes with **$V_1/V_2$** (notice $V_1$ is on TOP!).",
              "problem": "Air ($k = 1.4$) at **$T_1 = 300\\text{ K}$** is compressed **isentropically** across a pressure ratio **$P_2/P_1 = 8$**. Find final temperature $T_2$.",
              "answer": "**$543.4\\text{ K}$**.",
              "walkthrough": "$T_2 = T_1 (P_2/P_1)^{(k-1)/k} = 300 \\times 8^{0.4/1.4} = 543.43\\text{ K}$."
            },
            {
              "label": "Process 5: Polytropic Process ($PV^n = C$)",
              "eq": "\\begin{aligned} W &= \\frac{P_1 V_1 - P_2 V_2}{n - 1} \\\\ c_n &= c_v\\left(\\frac{k - n}{1 - n}\\right) \\end{aligned}",
              "vars": [
                [
                  "$n$",
                  "polytropic exponent ($n = 0$ isobaric, $n = 1$ isothermal, $n = k$ isentropic, $n = \\infty$ isochoric)"
                ],
                [
                  "$W$",
                  "closed-system boundary work (kJ; also equals $mR(T_1 - T_2)/(n - 1)$)"
                ],
                [
                  "$c_n$",
                  "polytropic specific heat used directly in $Q = m c_n (T_2 - T_1)$"
                ]
              ],
              "steps": [
                "Use $P_1 V_1^n = P_2 V_2^n$ (and $T_2/T_1 = (P_2/P_1)^{(n-1)/n} = (V_1/V_2)^{n-1}$) just like isentropic—simply swap $k \\to n$!",
                "Compute closed work $W = (P_1 V_1 - P_2 V_2) / (n - 1)$.",
                "Find heat transferred either via $Q = \\Delta U + W$ (safest!) or via $Q = m c_n \\Delta T$."
              ],
              "variations": [
                "**Fast heat-to-work ratio:** For any polytropic ideal-gas process, $Q = W \\left(\\dfrac{k - n}{k - 1}\\right)$.",
                "**Real-world compressors:** Water-cooled air compressors run polytropically with $1 < n < k$ (typically $n \\approx 1.25$–$1.35$) to save work compared to adiabatic compression.",
                "**Open steady-flow polytropic work:** Multiply closed work by $n$: $W_{\\text{sf}} = \\dfrac{n}{n - 1}(P_1 V_1 - P_2 V_2)$."
              ],
              "example": "Gas at $P_1 = 100\\text{ kPa}, V_1 = 0.5\\text{ m}^3$ is compressed polytropically ($n = 1.3$) to $V_2 = 0.2\\text{ m}^3$: $P_2 = 100(0.5/0.2)^{1.3} = 329.10\\text{ kPa}$, and $W = [100(0.5) - 329.10(0.2)] / (1.3 - 1) =$ **`-52.73 kJ`** (minus = work done ON gas).",
              "problem": "A gas at **$P_1 = 100\\text{ kPa}$**, **$V_1 = 0.50\\text{ m}^3$** is compressed polytropically ($n = 1.3$) to **$V_2 = 0.20\\text{ m}^3$**. Find $P_2$ and closed-system work $W$.",
              "answer": "**$P_2 = 329.1\\text{ kPa}$**; **$W = -52.7\\text{ kJ}$** (work done ON gas).",
              "walkthrough": "$P_2 = 100(0.5/0.2)^{1.3} = 329.10\\text{ kPa}$; $W = (P_1 V_1 - P_2 V_2)/(n - 1) = (50 - 65.82)/0.3 = -52.73\\text{ kJ}$."
            },
            {
              "label": "Entropy Change ($\\Delta S$) — Phase Change, Heating & Ideal Gas",
              "eq": "\\begin{aligned} \\Delta S_{\\text{phase}} &= \\frac{m L}{T} \\\\ \\Delta S_{\\text{heat}} &= m c \\ln\\!\\left(\\frac{T_2}{T_1}\\right) \\end{aligned}",
              "vars": [
                [
                  "$\\Delta S$",
                  "change in entropy (molecular disorder) in J/K or kJ/K"
                ],
                [
                  "$m, c, L$",
                  "mass (kg), constant specific heat ($\\text{kJ/(kg}\\cdot\\text{K)}$), and latent heat (kJ/kg)"
                ],
                [
                  "$T, T_1, T_2$",
                  "**ABSOLUTE** temperatures in **Kelvin** (NEVER Celsius!)"
                ]
              ],
              "steps": [
                "Convert ALL temperatures to **Kelvin** ($+273.15$ or $+273$).",
                "If melting or boiling at constant $T$, divide heat $Q = mL$ by constant $T$ (K).",
                "If warming/cooling a solid or liquid with constant $c$, use $\\Delta S = m c \\ln(T_2 / T_1)$."
              ],
              "variations": [
                "**General ideal gas entropy change:** $\\Delta S = m c_v \\ln(T_2/T_1) + m R \\ln(V_2/V_1) = m c_p \\ln(T_2/T_1) - m R \\ln(P_2/P_1)$.",
                "**Second Law (Universe):** $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$ (`= 0` only for ideal reversible processes; `> 0` for all real processes).",
                "**Area on a $T$–$S$ diagram:** Just as area under $P$–$V$ is work $W$, area under a reversible $T$–$S$ curve is heat $Q$!"
              ],
              "example": "Warming $1.0\\text{ kg}$ of liquid water ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$) from its ice point ($273.15\\text{ K}$) to its steam point ($373.15\\text{ K}$): $\\Delta S = (1.0)(4.186)\\ln(373.15 / 273.15) =$ **`1.31 kJ/K`**.",
              "trap": "Plugging $0^\\circ\\text{C}$ and $100^\\circ\\text{C}$ into $\\ln(T_2/T_1)$ divides by zero! Always convert to **Kelvin** first.",
              "problem": "Compute the entropy increase $\\Delta S$ when **$1.0\\text{ kg}$** of liquid water ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$) warms from **$0^\\circ\\text{C}$** to **$100^\\circ\\text{C}$**.",
              "answer": "**$1.31\\text{ kJ/K}$**.",
              "walkthrough": "Convert to Kelvin ($273.15\\text{ K} \\to 373.15\\text{ K}$): $\\Delta S = m c \\ln(T_2/T_1) = 4.186\\ln(373.15/273.15) = 1.31\\text{ kJ/K}$."
            }
          ]
        }
      ]
    },
    {
      "id": "cycles-heat-transfer",
      "heading": "3. Heat Engines, Carnot Limits, Power Cycles & Heat Transfer",
      "lead": "How efficiently can a power plant turn heat into electricity, how do air conditioners pump heat uphill, and how fast does heat leak through walls, fluids, and empty space?",
      "blocks": [
        {
          "type": "table",
          "caption": "Big Four Engineering Power Cycles (Board-Exam Recognition Table)",
          "headers": [
            "Cycle",
            "Real-World Machine",
            "Heat Addition / Rejection",
            "Key Feature"
          ],
          "rows": [
            [
              "**Otto**",
              "Gasoline (spark-ignition) car engine",
              "Const-$V$ in / Const-$V$ out",
              "Efficiency rises with compression ratio $r = V_1/V_2$."
            ],
            [
              "**Diesel**",
              "Compression-ignition truck / genset",
              "Const-$P$ in / Const-$V$ out",
              "Depends on both $r$ and cutoff ratio $r_c$; for same $r$, $\\eta_{\\text{Otto}} > \\eta_{\\text{Diesel}}$."
            ],
            [
              "**Brayton**",
              "Gas turbine / jet engine",
              "Const-$P$ in / Const-$P$ out",
              "Efficiency rises with pressure ratio $r_p = P_2/P_1$."
            ],
            [
              "**Rankine**",
              "Steam power plant (coal/geothermal)",
              "Boiler ($P=C$) / Condenser ($P=C$)",
              "Uses 2-phase water/steam: Pump $\\to$ Boiler $\\to$ Turbine $\\to$ Condenser."
            ]
          ],
          "problem": "Match each real-world machine to its ideal thermodynamic cycle: (1) spark-ignition gasoline engine, (2) gas-turbine power plant, and (3) coal/geothermal steam power plant.",
          "answer": "(1) **Otto** (constant-volume heat addition); (2) **Brayton** (constant-pressure heat addition); (3) **Rankine** (vapor power cycle with boiler, turbine, condenser, pump).",
          "walkthrough": "Diesel adds heat at constant pressure (compression ignition); Rankine operates across liquid–vapor phase changes rather than an ideal gas."
        },
        {
          "type": "concept",
          "title": "Carnot Heat Engines, Refrigerators, Heat Pumps & Power Cycles",
          "body": "Sadi Carnot proved that **no real engine** can beat an ideal reversible Carnot engine running between the same hot temperature ($T_H$) and cold temperature ($T_L$). Run a heat engine backward with electric input work $W$ and you get a **refrigerator** (desired effect = cooling $Q_L$) or a **heat pump** (desired effect = heating $Q_H$).",
          "formulas": [
            {
              "label": "Heat Engine & Carnot Maximum Efficiency",
              "eq": "\\begin{aligned} \\eta_{\\text{th}} &= \\frac{W_{\\text{net}}}{Q_H} = 1 - \\frac{Q_L}{Q_H} \\\\ \\eta_{\\text{Carnot}} &= 1 - \\frac{T_L}{T_H} \\end{aligned}",
              "vars": [
                [
                  "$\\eta_{\\text{th}}$",
                  "actual thermal efficiency (always $< 100\\%$, because some waste heat $Q_L$ MUST be rejected)"
                ],
                [
                  "$Q_H, Q_L$",
                  "heat absorbed from the hot source and waste heat dumped to the cold sink ($W_{\\text{net}} = Q_H - Q_L$)"
                ],
                [
                  "$T_H, T_L$",
                  "hot-source and cold-sink temperatures in **ABSOLUTE units (K or $^\\circ\\text{R}$)**"
                ]
              ],
              "steps": [
                "Convert both $T_H$ and $T_L$ to **Kelvin** (or Rankine) before touching $\\eta_{\\text{Carnot}}$.",
                "Remember: $T_L$ (smaller number) ALWAYS goes on top so $1 - T_L/T_H$ sits between $0$ and $1$.",
                "Use $W_{\\text{net}} = \\eta_{\\text{th}} Q_H$ and $Q_L = Q_H - W_{\\text{net}}$ to find work or rejected heat."
              ],
              "variations": [
                "**Real-engine check:** Any claimed engine with $\\eta_{\\text{actual}} > \\eta_{\\text{Carnot}}$ is **impossible** (violates the 2nd Law!).",
                "**Raising Carnot efficiency:** Lowering cold temperature $T_L$ by $10\\text{ K}$ boosts $\\eta_{\\text{Carnot}}$ MORE than raising $T_H$ by $10\\text{ K}$.",
                "**Carnot cycle composition:** Consists of **2 isothermal** + **2 isentropic (reversible adiabatic)** processes—a simple rectangle on a $T$–$S$ diagram!"
              ],
              "example": "A Carnot engine operates between $T_H = 600\\text{ K}$ and $T_L = 300\\text{ K}$ and absorbs $Q_H = 800\\text{ J}$: $\\eta_{\\text{Carnot}} = 1 - 300/600 =$ **`50%`**, so work per cycle is $W = 0.50(800) =$ **`400 J`**.",
              "trap": "Never plug Celsius into $1 - T_L/T_H$! Between $27^\\circ\\text{C}$ ($300\\text{ K}$) and $327^\\circ\\text{C}$ ($600\\text{ K}$), Carnot efficiency is $50\\%$, NOT $1 - 27/327 = 91.7\\%$!",
              "problem": "A Carnot engine operates between **$T_H = 600\\text{ K}$** and **$T_L = 300\\text{ K}$**, absorbing **$Q_H = 800\\text{ J}$** per cycle. Find its efficiency and work output.",
              "answer": "**$\\eta = 50\\%$** and **$W = 400\\text{ J}$**.",
              "walkthrough": "$\\eta_{\\text{Carnot}} = 1 - T_L/T_H = 1 - 300/600 = 50\\%$; $W = 0.50(800) = 400\\text{ J}$."
            },
            {
              "label": "Refrigerator & Heat Pump COP (Carnot Limits)",
              "eq": "\\begin{aligned} \\text{COP}_R &= \\frac{Q_L}{W} \\le \\frac{T_L}{T_H - T_L} \\\\ \\text{COP}_{HP} &= \\frac{Q_H}{W} = \\text{COP}_R + 1 \\end{aligned}",
              "vars": [
                [
                  "$\\text{COP}_R$",
                  "Coefficient of Performance of a **refrigerator / AC** (can be $> 1$, typically $3$–$6$!)"
                ],
                [
                  "$\\text{COP}_{HP}$",
                  "Coefficient of Performance of a **heat pump** (always strictly $= \\text{COP}_R + 1$)"
                ],
                [
                  "$Q_L, Q_H, W$",
                  "cooling removed from cold room, heat delivered to warm room, and electrical work input ($Q_H = Q_L + W$)"
                ],
                [
                  "$T_L, T_H$",
                  "cold and hot reservoir temperatures in **Kelvin** (or Rankine)"
                ]
              ],
              "steps": [
                "Ask: what is the **desired output**? For an AC/fridge it is **$Q_L$** (cold side); for a heater/heat pump it is **$Q_H$** (hot side).",
                "Convert $T_L$ and $T_H$ to **Kelvin** (notice $T_H - T_L$ is the same in $^\\circ\\text{C}$ and K, but the numerator $T_L$ or $T_H$ MUST be in **Kelvin**!).",
                "Use $\\text{COP}_{HP} = \\text{COP}_R + 1$ to jump instantly between refrigerator and heat pump."
              ],
              "variations": [
                "**Tons of Refrigeration (TOR):** $1\\text{ TOR} = 3.517\\text{ kW} = 12{,}000\\text{ BTU/hr} = 200\\text{ BTU/min}$ (heat needed to melt 1 short ton of ice in 24 hr).",
                "**Energy Efficiency Ratio (EER):** $\\text{EER} = 3.412 \\times \\text{COP}_R$ (BTU/hr of cooling per Watt of electricity).",
                "**Carnot Heat Pump:** $\\text{COP}_{HP,\\max} = \\dfrac{T_H}{T_H - T_L} = \\dfrac{1}{\\eta_{\\text{Carnot}}}$."
              ],
              "example": "A Carnot freezer keeps food at $T_L = -3^\\circ\\text{C}$ ($270\\text{ K}$) inside a $T_H = 27^\\circ\\text{C}$ ($300\\text{ K}$) room: $\\text{COP}_R = 270 / (300 - 270) =$ **`9.0`**. Run as a heat pump between the same temperatures, $\\text{COP}_{HP} = 9.0 + 1 =$ **`10.0`**.",
              "trap": "Remember **$\\text{COP}_{HP} = \\text{COP}_R + 1$**—students often mix up whether the numerator is $T_L$ (fridge) or $T_H$ (heat pump).",
              "problem": "**Decision Pair (Refrigerator vs. Heat Pump):** A reversible machine operates between **$-3^\\circ\\text{C}$** ($270\\text{ K}$) and **$27^\\circ\\text{C}$** ($300\\text{ K}$). Compute its Carnot $\\text{COP}$ as a **refrigerator** versus as a **heat pump**.",
              "answer": "**$\\text{COP}_R = 9.0$** and **$\\text{COP}_{\\text{HP}} = 10.0$**.",
              "walkthrough": "$\\text{COP}_R = T_L/(T_H - T_L) = 270/30 = 9.0$. A heat pump always adds $+1$ because compressor input work also exits as useful heat: $\\text{COP}_{\\text{HP}} = 9.0 + 1 = 10.0$."
            },
            {
              "label": "Air-Standard Otto & Brayton Cycle Efficiencies",
              "eq": "\\begin{aligned} \\eta_{\\text{Otto}} &= 1 - \\frac{1}{r^{k-1}} \\\\ \\eta_{\\text{Brayton}} &= 1 - \\frac{1}{r_p^{(k-1)/k}} \\end{aligned}",
              "vars": [
                [
                  "$r$",
                  "compression ratio $V_{\\text{max}} / V_{\\text{min}}$ for an Otto (gasoline) piston engine"
                ],
                [
                  "$r_p$",
                  "pressure ratio $P_{\\text{high}} / P_{\\text{low}}$ for a Brayton gas-turbine compressor"
                ],
                [
                  "$k$",
                  "air specific heat ratio ($k = 1.40$ for cold air-standard analysis)"
                ]
              ],
              "steps": [
                "Identify whether the cycle is **Otto** (uses volume ratio $r$ with exponent $k - 1$) or **Brayton** (uses pressure ratio $r_p$ with exponent $(k-1)/k$).",
                "Compute $r^{k-1}$ (or $r_p^{(k-1)/k}$), take its reciprocal, and subtract from $1$.",
                "Multiply by $100\\%$ for percent thermal efficiency."
              ],
              "variations": [
                "**Diesel cycle efficiency:** $\\eta_{\\text{Diesel}} = 1 - \\dfrac{1}{r^{k-1}}\\left[\\dfrac{r_c^k - 1}{k(r_c - 1)}\\right]$, where $r_c = V_3/V_2$ is the cutoff ratio ($r_c > 1$, so the bracket $> 1$, making $\\eta_{\\text{Diesel}} < \\eta_{\\text{Otto}}$ at the **same** $r$, though real diesels run much higher $r$!).",
                "**Rankine steam efficiency:** $\\eta_{\\text{Rankine}} = \\dfrac{w_{\\text{turb}} - w_{\\text{pump}}}{q_{\\text{boiler}}} = \\dfrac{(h_3 - h_4) - (h_2 - h_1)}{h_3 - h_2}$ (pump work $w_p \\approx v_f(P_2 - P_1)$ is tiny compared to turbine work!).",
                "**Brayton back-work ratio:** Gas turbines consume $40\\%$–$60\\%$ of turbine power just to drive their own air compressor, unlike Rankine steam plants where pump power is $< 2\\%$."
              ],
              "example": "An ideal Otto engine with compression ratio $r = 8$ and air ($k = 1.4$) achieves $\\eta_{\\text{Otto}} = 1 - 1 / 8^{0.4} = 1 - 1 / 2.2974 =$ **`56.47%`**.",
              "problem": "Find the ideal thermal efficiency of an air-standard **Otto cycle** ($k = 1.4$) with compression ratio **$r = 8$**.",
              "answer": "**$56.5\\%$**.",
              "walkthrough": "$\\eta_{\\text{Otto}} = 1 - r^{-(k-1)} = 1 - 8^{-0.4} = 56.47\\%$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Three Modes of Heat Transfer: Conduction, Convection & Radiation",
          "body": "Heat flows spontaneously from hot to cold in three distinct ways: **conduction** (vibrations passing molecule-to-molecule through solids), **convection** (moving liquid or gas currents carrying heat), and **radiation** (electromagnetic waves crossing even empty vacuum).",
          "formulas": [
            {
              "label": "Conduction Heat Transfer (Fourier's Law)",
              "eq": "\\dot{Q} = \\frac{k A \\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}",
              "vars": [
                [
                  "$\\dot{Q}$",
                  "rate of heat flow ($Q/t$, in Watts = J/s)"
                ],
                [
                  "$k$",
                  "thermal conductivity of the solid ($\\text{W/(m}\\cdot\\text{K)}$ or $\\text{cal/(cm}\\cdot\\text{s}\\cdot^\\circ\\text{C)}$; metals high, insulation low)"
                ],
                [
                  "$A, L$",
                  "cross-sectional area perpendicular to heat flow ($\\text{m}^2$) and wall thickness (m)"
                ],
                [
                  "$R_{\\text{th}}$",
                  "thermal resistance of a slab: $R_{\\text{th}} = L / (k A)$ (just like electrical resistance $R = \\rho L / A$!)"
                ]
              ],
              "steps": [
                "Convert wall thickness $L$ to meters and area $A$ to $\\text{m}^2$ so units match $k$ in $\\text{W/(m}\\cdot\\text{K)}$.",
                "Compute $\\Delta T = T_{\\text{hot}} - T_{\\text{cold}}$ (same in $^\\circ\\text{C}$ and K).",
                "Plug into $\\dot{Q} = k A \\Delta T / L$ to get Watts."
              ],
              "variations": [
                "**Multi-layer composite walls (series):** Add thermal resistances just like series resistors: $R_{\\text{tot}} = \\dfrac{L_1}{k_1 A} + \\dfrac{L_2}{k_2 A} + \\dots$, then $\\dot{Q} = \\Delta T_{\\text{tot}} / R_{\\text{tot}}$!",
                "**Thermal resistance per unit area ($R$-value):** Building insulation quotes $R'' = L / k$ so $\\dot{Q} = A\\Delta T / R''$.",
                "**Temperature gradient:** $\\Delta T / L$ is the temperature drop per meter of wall thickness."
              ],
              "example": "Heat flows through a $L = 0.20\\text{ m}$ thick concrete wall ($k = 0.8\\text{ W/(m}\\cdot\\text{K)}$, $A = 10\\text{ m}^2$) with $\\Delta T = 20^\\circ\\text{C}$ across it: $\\dot{Q} = (0.8)(10)(20) / 0.20 =$ **`800 W`**.",
              "problem": "Heat conducts through a **$0.20\\text{ m}$** thick concrete wall ($k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, $A = 10\\text{ m}^2$) with **$\\Delta T = 20^\\circ\\text{C}$** across it. Find heat flow rate $\\dot{Q}$.",
              "answer": "**$800\\text{ W}$**.",
              "walkthrough": "$\\dot{Q} = k A \\Delta T / L = (0.80)(10)(20)/0.20 = 800\\text{ W}$."
            },
            {
              "label": "Convection Heat Transfer (Newton's Law of Cooling)",
              "eq": "\\dot{Q} = h A (T_s - T_\\infty)",
              "vars": [
                [
                  "$\\dot{Q}$",
                  "rate of heat transfer between a solid surface and a moving fluid (W)"
                ],
                [
                  "$h$",
                  "convective heat transfer coefficient ($\\text{W/(m}^2\\cdot\\text{K)}$; higher for fans/pumps than still air)"
                ],
                [
                  "$A$",
                  "exposed surface area touching the fluid ($\\text{m}^2$)"
                ],
                [
                  "$T_s, T_\\infty$",
                  "surface temperature and surrounding bulk fluid temperature ($^\\circ\\text{C}$ or K)"
                ]
              ],
              "steps": [
                "Identify surface area $A$ exposed to the cooling/heating fluid.",
                "Compute $\\Delta T = T_s - T_\\infty$.",
                "Multiply $h \\times A \\times \\Delta T$ to get heat transfer rate in Watts."
              ],
              "variations": [
                "**Natural vs. Forced convection:** Natural convection moves purely by buoyancy (warm oil rising in an ONAN transformer); forced convection uses a fan or pump (ONAF/OFAF cooling), boosting $h$ dramatically.",
                "**Convective thermal resistance:** $R_{\\text{conv}} = 1 / (h A)$—adds cleanly in series with wall conduction $L/(kA)$!",
                "**Cooling fins / heatsinks:** Fins work by massively increasing surface area $A$ on motor frames, transformers, and power electronics."
              ],
              "example": "A hot $80^\\circ\\text{C}$ switchgear enclosure ($A = 2.0\\text{ m}^2$) cooled by $30^\\circ\\text{C}$ air with $h = 25\\text{ W/(m}^2\\cdot\\text{K)}$ sheds $\\dot{Q} = 25(2.0)(80 - 30) =$ **`2,500 W`** (`2.5 kW`).",
              "problem": "An **$80^\\circ\\text{C}$** switchgear cabinet ($A = 2.0\\text{ m}^2$) loses heat to **$30^\\circ\\text{C}$** air with convection coefficient **$h = 25\\text{ W/(m}^2\\cdot\\text{K)}$**. Find convective heat loss $\\dot{Q}$.",
              "answer": "**$2.50\\text{ kW}$** ($2{,}500\\text{ W}$).",
              "walkthrough": "$\\dot{Q} = h A (T_s - T_\\infty) = 25(2.0)(80 - 30) = 2{,}500\\text{ W}$."
            },
            {
              "label": "Thermal Radiation (Stefan–Boltzmann Law)",
              "eq": "\\dot{Q}_{\\text{net}} = \\varepsilon \\sigma A \\left(T^4 - T_{\\text{surr}}^4\\right)",
              "vars": [
                [
                  "$\\dot{Q}_{\\text{net}}$",
                  "net radiant power leaving a hot surface to its surroundings (W)"
                ],
                [
                  "$\\varepsilon$",
                  "surface emissivity (`0` = perfect mirror, `1` = ideal blackbody; dark matte surfaces have high $\\varepsilon$)"
                ],
                [
                  "$\\sigma$",
                  "Stefan–Boltzmann constant $= 5.67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$"
                ],
                [
                  "$T, T_{\\text{surr}}$",
                  "object and surrounding temperatures—**MUST BE IN KELVIN!**"
                ]
              ],
              "steps": [
                "Convert BOTH $T$ and $T_{\\text{surr}}$ to **Kelvin** ($+273.15$ or $+273$).",
                "Raise EACH temperature to the 4th power SEPARATELY, then subtract: $T^4 - T_{\\text{surr}}^4$ (NEVER $(T - T_{\\text{surr}})^4$!).",
                "Multiply by $\\varepsilon \\sigma A$ to get net radiant power in Watts."
              ],
              "variations": [
                "**Total emitted power alone (e.g., Sun or glowing filament):** Drop $T_{\\text{surr}}$ and use $P = \\varepsilon \\sigma A T^4$ (for a sphere, $A = 4\\pi R^2$).",
                "**Doubling absolute temperature ($2T$):** Multiplies radiated power by $2^4 =$ **$16\\times$**!",
                "**Vacuum travel:** Radiation is the ONLY heat-transfer mode that needs zero medium (works through outer space)."
              ],
              "example": "A $1.0\\text{ m}^2$ heater panel ($\\varepsilon = 0.90$) at $T = 500\\text{ K}$ in a $300\\text{ K}$ room radiates net power $\\dot{Q}_{\\text{net}} = 0.9(5.67 \\times 10^{-8})(1.0)(500^4 - 300^4) =$ **`2,776.0 W`**.",
              "trap": "Two deadly radiation traps: (1) forgetting to convert $^\\circ\\text{C} \\to \\text{K}$, and (2) writing $(T - T_{\\text{surr}})^4$ instead of $T^4 - T_{\\text{surr}}^4$!",
              "problem": "A **$1.0\\text{ m}^2$** panel ($\\varepsilon = 0.90$) at **$500\\text{ K}$** radiates to **$300\\text{ K}$** surroundings ($\\sigma = 5.67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$). Find net radiated power.",
              "answer": "**$2{,}776\\text{ W}$**.",
              "walkthrough": "Always raise absolute Kelvin temperatures to the 4th power separately: $\\dot{Q} = 0.90(5.67\\times 10^{-8})(1.0)(500^4 - 300^4) = 2{,}776.0\\text{ W}$."
            }
          ]
        }
      ]
    },
    {
      "id": "fluid-statics",
      "heading": "4. Fluid Mechanics (Statics): Properties, Pressure, Manometers & Buoyancy",
      "lead": "A fluid at rest cannot hold any shear (sideways) stress—it only pushes straight inward. That simple rule governs dams, hydraulic lifts, U-tube manometers, and floating ships.",
      "blocks": [
        {
          "type": "concept",
          "title": "Fluid Properties: Density, Specific Gravity, Bulk Modulus & Viscosity",
          "body": "Fluids are characterized by how heavy they are per cubic meter (**density** $\\rho$ and **specific weight** $\\gamma$), how strongly they resist squeezing (**bulk modulus** $K$), and how thick/syrupy they feel when sheared (**viscosity** $\\mu$ and $\\nu$).",
          "formulas": [
            {
              "label": "Density, Specific Weight, Specific Gravity & Bulk Modulus",
              "eq": "\\begin{aligned} \\gamma &= \\rho g, \\quad \\text{SG} = \\frac{\\rho}{\\rho_w} \\\\ K &= -\\frac{\\Delta P}{\\Delta V / V} \\end{aligned}",
              "vars": [
                [
                  "$\\rho$",
                  "mass density $m/V$ (water: **$1{,}000\\text{ kg/m}^3 = 1.94\\text{ slug/ft}^3$**)"
                ],
                [
                  "$\\gamma$",
                  "specific weight $W/V = \\rho g$ (water: **$9{,}810\\text{ N/m}^3 = 9.81\\text{ kN/m}^3 = 62.4\\text{ lb/ft}^3$**)"
                ],
                [
                  "$\\text{SG}$",
                  "specific gravity (dimensionless ratio to pure water at $4^\\circ\\text{C}$; mercury $= 13.6$, seawater $\\approx 1.03$)"
                ],
                [
                  "$K$",
                  "bulk modulus of elasticity (Pa or MPa; minus sign cancels negative $\\Delta V$ when compressed)"
                ]
              ],
              "steps": [
                "Convert any given $\\text{SG}$ immediately into density ($\\rho = \\text{SG} \\times 1{,}000\\text{ kg/m}^3$) or specific weight ($\\gamma = \\text{SG} \\times 9.81\\text{ kN/m}^3$).",
                "For bulk modulus $K$, compute fractional volume shrinkage $\\Delta V / V = (V_2 - V_1) / V_1$ (negative when squeezed).",
                "Divide $-\\Delta P$ by $\\Delta V / V$ to get $K$ in the exact same pressure unit as $\\Delta P$."
              ],
              "variations": [
                "**Compressibility ($\\beta$):** Simply the reciprocal of bulk modulus: $\\beta = 1 / K$ (fractional volume change per unit pressure change).",
                "**Specific volume ($v_s$):** Reciprocal of density: $v_s = 1 / \\rho$ ($\\text{m}^3/\\text{kg}$).",
                "**Water $4^\\circ\\text{C}$ anomaly:** Pure liquid water reaches its **maximum density** ($1{,}000\\text{ kg/m}^3$) at **$4^\\circ\\text{C}$** (which is why ice floats!)."
              ],
              "example": "Squeezing a liquid from $1{,}000\\text{ cm}^3$ down to $995\\text{ cm}^3$ by raising pressure from $1\\text{ MPa}$ to $2\\text{ MPa}$ ($\\Delta P = 1\\text{ MPa}$) gives $K = -1 / (-5 / 1{,}000) =$ **`200 MPa`**.",
              "problem": "Raising pressure on a liquid by **$\\Delta P = 1.0\\text{ MPa}$** compresses its volume from **$1{,}000\\text{ cm}^3$** to **$995\\text{ cm}^3$**. Compute its **Bulk Modulus ($K$)**.",
              "answer": "**$200\\text{ MPa}$**.",
              "walkthrough": "$K = -\\Delta P / (\\Delta V / V) = -1.0 / (-5/1{,}000) = 200\\text{ MPa}$."
            },
            {
              "label": "Dynamic Viscosity ($\\mu$) vs. Kinematic Viscosity ($\\nu$)",
              "eq": "\\begin{aligned} \\tau &= \\mu \\frac{du}{dy} \\\\ \\nu &= \\frac{\\mu}{\\rho} \\end{aligned}",
              "vars": [
                [
                  "$\\tau$",
                  "viscous shear stress dragging between fluid layers (Pa)"
                ],
                [
                  "$du/dy$",
                  "velocity gradient (angular deformation rate, $\\text{s}^{-1}$) across fluid thickness"
                ],
                [
                  "$\\mu$",
                  "**dynamic (absolute)** viscosity ($\\text{Pa}\\cdot\\text{s} = \\text{N}\\cdot\\text{s/m}^2$; $1\\text{ Poise} = 0.1\\text{ Pa}\\cdot\\text{s}$)"
                ],
                [
                  "$\\nu$",
                  "**kinematic** viscosity ($\\mu / \\rho$, units: **$\\text{m}^2/\\text{s}$** or **$\\text{ft}^2/\\text{s}$**; $1\\text{ Stokes} = 10^{-4}\\text{ m}^2/\\text{s}$)"
                ]
              ],
              "steps": [
                "Check which viscosity is given: **dynamic $\\mu$** includes mass/force ($\\text{Pa}\\cdot\\text{s}$), whereas **kinematic $\\nu$** has ONLY area/time ($\\text{m}^2/\\text{s}$ or $\\text{ft}^2/\\text{s}$).",
                "Convert between them using **fluid density $\\rho$**: $\\nu = \\mu / \\rho$ (or $\\mu = \\rho \\nu$).",
                "For a flat plate sliding at speed $v$ across a thin oil gap $y$, approximate $du/dy = v / y$, so drag force $F = \\tau A = \\mu A v / y$."
              ],
              "variations": [
                "**Temperature effect (OPPOSITE for liquids vs. gases!):** Heating a **liquid** (like motor oil) **DECREASES** viscosity (flows thinner), whereas heating a **gas** (air) **INCREASES** viscosity (more molecular collisions!).",
                "**Ideal vs. Real fluid:** An ideal fluid has **zero viscosity** ($\\mu = 0$) and is incompressible; a real fluid has finite viscosity and non-uniform velocity profile across a pipe.",
                "**Newtonian fluid:** Water, air, and mineral oil have constant $\\mu$ regardless of shear rate ($\\tau$ vs. $du/dy$ is a straight line through the origin)."
              ],
              "example": "Water at $20^\\circ\\text{C}$ has dynamic viscosity $\\mu = 1.0 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$ and density $\\rho = 1{,}000\\text{ kg/m}^3$, so its kinematic viscosity is $\\nu = 1.0 \\times 10^{-3} / 1{,}000 =$ **`1.0 × 10⁻⁶ m²/s`**.",
              "problem": "Water at $20^\\circ\\text{C}$ has dynamic viscosity **$\\mu = 1.0 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$** and density **$\\rho = 1{,}000\\text{ kg/m}^3$**. Find its kinematic viscosity $\\nu$.",
              "answer": "**$1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$** ($1\\text{ cSt}$).",
              "walkthrough": "$\\nu = \\mu / \\rho = 10^{-3} / 1{,}000 = 1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Hydrostatic Pressure, Manometers, Pascal's Law & Buoyancy",
          "body": "Going deeper in any stationary fluid increases pressure linearly with **vertical depth $h$** (independent of tank shape!). Pushing on a confined liquid transmits pressure equally everywhere (**Pascal's Law**), and submerging any object creates an upward **buoyant force** equal to the weight of the displaced fluid (**Archimedes' Principle**).",
          "formulas": [
            {
              "label": "Hydrostatic Pressure, Multi-Layer Tanks & Manometers",
              "eq": "\\begin{aligned} P &= \\rho g h = \\gamma h \\\\ P_{\\text{abs}} &= P_{\\text{atm}} - P_{\\text{vac}} \\end{aligned}",
              "vars": [
                [
                  "$P$",
                  "hydrostatic gauge pressure at depth $h$ below a free surface (Pa or kPa)"
                ],
                [
                  "$\\gamma = \\rho g$",
                  "specific weight of the liquid ($\\text{N/m}^3$ or $\\text{kN/m}^3$; water $= 9.81\\text{ kN/m}^3$)"
                ],
                [
                  "$h$",
                  "**vertical** depth (m) — slanted length does NOT count, only vertical height!"
                ],
                [
                  "$P_{\\text{vac}}$",
                  "vacuum gauge reading below atmospheric pressure ($1\\text{ bar} = 100\\text{ kPa}$, $1\\text{ atm} = 101.325\\text{ kPa} = 760\\text{ mmHg}$)"
                ]
              ],
              "steps": [
                "For stacked immiscible liquid layers (like oil floating on water), simply **add** $\\gamma_i h_i$ for every layer from top to bottom.",
                "For a U-tube **manometer**, walk from point A to point B: **ADD** $+\\gamma h$ whenever going **DOWN**, **SUBTRACT** $-\\gamma h$ whenever going **UP**, and jump horizontally across the **same continuous fluid** at equal elevation.",
                "If given a **vacuum** reading (e.g., mmHg vacuum), compute $P_{\\text{vac}} = \\gamma_{\\text{Hg}} h$ and **subtract** it from $P_{\\text{atm}}$."
              ],
              "variations": [
                "**Pressure head ($h$):** Any pressure can be stated as a liquid column height: $h = P / \\gamma$ (e.g., $101.325\\text{ kPa} \\approx 10.33\\text{ m}$ of water $= 0.760\\text{ m}$ of mercury).",
                "**Gauge vs. Absolute:** Always differ by $P_{\\text{atm}}$ ($P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}$ for positive pressure; $P_{\\text{atm}} - P_{\\text{vac}}$ for vacuum).",
                "**Hydrostatic paradox:** Two tanks of totally different shapes (wide cone vs. skinny tube) filled to the same depth $h$ have the **EXACT same bottom pressure**."
              ],
              "example": "An open tank holds $2.8\\text{ m}$ of kerosene ($\\gamma = 8.0\\text{ kN/m}^3$) floating on $5.7\\text{ m}$ of water ($\\gamma = 9.81\\text{ kN/m}^3$): bottom gauge pressure is $P = (8.0)(2.8) + (9.81)(5.7) = 22.40 + 55.92 =$ **`78.32 kPa`**.",
              "trap": "Never add a vacuum gauge reading to $P_{\\text{atm}}$! 'Vacuum' means **below** atmospheric pressure, so always **subtract** it.",
              "problem": "An open tank holds **$2.8\\text{ m}$** of kerosene ($\\gamma = 8.0\\text{ kN/m}^3$) floating above **$5.7\\text{ m}$** of water ($\\gamma = 9.81\\text{ kN/m}^3$). Find bottom gauge pressure.",
              "answer": "**$78.32\\text{ kPa}$**.",
              "walkthrough": "Sum each vertical layer's $\\gamma h$: $(8.0)(2.8) + (9.81)(5.7) = 22.40 + 55.92 = 78.32\\text{ kPa}$."
            },
            {
              "label": "Pascal's Law (Hydraulic Press) & Center of Pressure",
              "eq": "\\begin{aligned} \\frac{F_1}{A_1} &= \\frac{F_2}{A_2} \\\\ h_{cp} &= h_{cg} + \\frac{I_{cg}}{h_{cg} A} \\end{aligned}",
              "vars": [
                [
                  "$F_1, F_2$",
                  "input force on small piston and multiplied output force on big piston (N)"
                ],
                [
                  "$A_1, A_2$",
                  "cross-sectional areas of the two pistons ($\\text{m}^2$ or $\\text{cm}^2$; ratio equals $(d_1/d_2)^2$!)"
                ],
                [
                  "$h_{cp}, h_{cg}$",
                  "depths to the **center of pressure** (where total hydrostatic force acts) and the **centroid** of a vertical submerged gate"
                ],
                [
                  "$I_{cg}$",
                  "centroidal moment of inertia of the submerged flat plate ($\\tfrac{1}{12}bh^3$ rectangle; $\\tfrac{\\pi}{64}d^4$ circle)"
                ]
              ],
              "steps": [
                "**Hydraulic press:** Match piston areas (or use $(d_2/d_1)^2$) to get $F_2 = F_1 (A_2 / A_1)$. Work is conserved ($F_1 s_1 = F_2 s_2$!), so the big piston moves a shorter distance.",
                "**Submerged flat gate:** Total hydrostatic force is $F = \\gamma h_{cg} A$ (pressure at the **centroid** times area).",
                "**Point of action:** Compute $h_{cp} = h_{cg} + I_{cg} / (h_{cg} A)$—note $h_{cp}$ is ALWAYS **deeper** than the centroid $h_{cg}$ because pressure increases with depth!"
              ],
              "variations": [
                "**Vertical rectangle flush with surface (height $H$):** $h_{cg} = H/2 \\implies h_{cp} = \\tfrac{2}{3}H$ (exact 2/3 depth rule for dam gates!).",
                "**Vertical circle flush with surface (diameter $d$):** $h_{cg} = d/2, I_{cg} = \\pi d^4/64 \\implies h_{cp} = \\tfrac{d}{2} + \\tfrac{d}{8} =$ **`5d/8`** (classic Excel Fluids Q10!).",
                "**Inclined submerged plane (angle $\\theta$):** Replace $h$ with slant distance $y$ measured along the plane from the free surface: $y_{cp} = y_{cg} + I_{cg}/(y_{cg}A)$."
              ],
              "example": "In a hydraulic lift with $A_1 = 5\\text{ cm}^2$ and $A_2 = 250\\text{ cm}^2$, pushing with $F_1 = 100\\text{ N}$ lifts $F_2 = 100(250/5) =$ **`5,000 N`**. Meanwhile, for a vertical circular gate of diameter $d$ touching the water surface, the center of pressure sits at depth **`5d/8`** (`0.625 d`).",
              "problem": "A hydraulic lift has piston areas **$A_1 = 5\\text{ cm}^2$** and **$A_2 = 250\\text{ cm}^2$**. What load $F_2$ is lifted by pushing with **$F_1 = 100\\text{ N}$**—and where is the center of pressure on a vertical circular gate of diameter $d$ touching the water surface?",
              "answer": "**$5{,}000\\text{ N}$**; center of pressure sits at depth **$5d/8$** ($0.625\\,d$).",
              "walkthrough": "$F_2 = F_1(A_2/A_1) = 100(250/5) = 5{,}000\\text{ N}$. For a vertical circle touching the free surface, $h_p = \\bar{h} + I_c/(\\bar{h}A) = d/2 + d/8 = 5d/8$."
            },
            {
              "label": "Archimedes' Principle & Floating Fraction",
              "eq": "\\begin{aligned} F_B &= \\rho_f g V_{\\text{sub}} \\\\ \\frac{V_{\\text{sub}}}{V_{\\text{tot}}} &= \\frac{\\text{SG}_{\\text{obj}}}{\\text{SG}_{\\text{fluid}}} \\end{aligned}",
              "vars": [
                [
                  "$F_B$",
                  "upward buoyant force acting through the centroid of the displaced fluid (N)"
                ],
                [
                  "$\\rho_f$",
                  "density of the **FLUID** (NOT the object!) in $\\text{kg/m}^3$"
                ],
                [
                  "$V_{\\text{sub}}$",
                  "volume of the **submerged** part only (= fluid volume displaced, $\\text{m}^3$)"
                ],
                [
                  "$\\text{SG}_{\\text{obj}}, \\text{SG}_{\\text{fluid}}$",
                  "specific gravities of the floating object and surrounding liquid"
                ]
              ],
              "steps": [
                "Decide whether the object is **floating** ($F_B = W_{\\text{obj}}$) or **fully submerged/sunk** ($V_{\\text{sub}} = V_{\\text{tot}}$).",
                "For a floating object, submerged fraction is simply $\\text{SG}_{\\text{obj}} / \\text{SG}_{\\text{fluid}}$.",
                "If the question asks for **EXPOSED** (above-water) fraction, subtract from $1$: $\\text{Exposed} = 1 - (\\text{SG}_{\\text{obj}} / \\text{SG}_{\\text{fluid}})$!"
              ],
              "variations": [
                "**Apparent weight underwater:** A hanging rock feels lighter by $F_B$: $W_{\\text{apparent}} = W_{\\text{air}} - F_B$ (so $\\text{SG}_{\\text{rock}} = W_{\\text{air}} / (W_{\\text{air}} - W_{\\text{water}})$!).",
                "**Sinking vs. Floating test:** Object floats if $\\rho_{\\text{obj}} < \\rho_f$, hovers neutrally if $\\rho_{\\text{obj}} = \\rho_f$, and sinks if $\\rho_{\\text{obj}} > \\rho_f$.",
                "**Stability of a floating ship:** Stable when the **metacenter ($M$)** lies **above** the center of gravity ($G$), i.e., metacentric height $\\text{GM} > 0$."
              ],
              "example": "An iceberg ($\\text{SG} = 0.922$) floats in seawater ($\\text{SG} = 1.03$): submerged fraction $= 0.922 / 1.03 = 89.51\\%$, so its **exposed** volume above water is $100\\% - 89.51\\% =$ **`10.49%`** ($\\approx 10.5\\%$).",
              "trap": "Read carefully whether the problem asks for **submerged %** (`89.5%`) or **exposed %** (`10.5%`), and NEVER plug object density into $F_B = \\rho_f g V_{\\text{sub}}$!",
              "problem": "An iceberg ($\\text{SG} = 0.922$) floats in seawater ($\\text{SG} = 1.03$). What percentage of its volume sticks **above** the water surface?",
              "answer": "**$10.5\\%$** ($10.49\\%$) exposed above water.",
              "walkthrough": "Submerged fraction $= \\text{SG}_{\\text{ice}}/\\text{SG}_{\\text{sea}} = 0.922/1.03 = 89.51\\%$, leaving $100\\% - 89.51\\% = 10.49\\%$ above water."
            }
          ]
        }
      ]
    },
    {
      "id": "fluid-dynamics",
      "heading": "5. Fluid Dynamics: Continuity, Bernoulli, Pipe Loss & Pumps/Turbines",
      "lead": "Once fluid starts moving, three pillars solve almost every pipe and hydroelectric problem: conservation of mass (**Continuity**), conservation of energy (**Bernoulli**), and real-world friction (**Darcy–Weisbach**).",
      "blocks": [
        {
          "type": "concept",
          "title": "Continuity, Bernoulli's Equation, Torricelli, Pipe Loss & Hydraulic Power",
          "body": "Pinch a garden hose and the water shoots out faster (**Continuity**)—and where speed jumps up, pressure drops (**Bernoulli**). In real pipes, friction steals head (**Darcy–Weisbach**), pumps put head back in, and turbines extract head to spin electrical generators.",
          "formulas": [
            {
              "label": "Continuity Equation & Circular Pipe $d^2$ Warning",
              "eq": "\\begin{aligned} Q &= A_1 v_1 = A_2 v_2 \\\\ \\frac{v_2}{v_1} &= \\left(\\frac{d_1}{d_2}\\right)^2 \\end{aligned}",
              "vars": [
                [
                  "$Q$",
                  "volumetric flow rate / discharge ($\\text{m}^3/\\text{s}$; note $1\\text{ m}^3/\\text{s} = 1{,}000\\text{ L/s}$, $1\\text{ ft}^3 = 7.48\\text{ gal}$!)"
                ],
                [
                  "$A_1, A_2$",
                  "pipe cross-sectional areas ($\\text{m}^2$; for a circle, $A = \\frac{\\pi}{4}d^2 = \\pi r^2$)"
                ],
                [
                  "$v_1, v_2$",
                  "average fluid velocities at sections 1 and 2 (m/s)"
                ],
                [
                  "$d_1, d_2$",
                  "inner pipe diameters at sections 1 and 2 (any matching length unit!)"
                ]
              ],
              "steps": [
                "Write $Q = A v$ (conservation of mass for an incompressible liquid).",
                "When comparing two circular pipe sections, use the diameter ratio **SQUARED**: $v_2 = v_1 (d_1 / d_2)^2$.",
                "For splitting/joining pipe junctions, total flow in equals total flow out ($Q_1 = Q_2 + Q_3$)."
              ],
              "variations": [
                "**Halving pipe diameter ($d_2 = d_1/2$):** Area drops by $4\\times$, so velocity **QUADRUPLES ($4\\times$)**—NOT doubles!",
                "**Compressible gas continuity:** Mass flow rate stays constant: $\\dot{m} = \\rho_1 A_1 v_1 = \\rho_2 A_2 v_2$.",
                "**US units (gpm to ft/s):** Divide gpm by $60 \\times 7.48 = 448.8$ to get $\\text{ft}^3/\\text{s}$ (cfs), then divide by $A$ in $\\text{ft}^2$ (convert inches $\\div 12$!)."
              ],
              "example": "Water flows at $v_1 = 2.0\\text{ m/s}$ through a $d_1 = 100\\text{ mm}$ pipe that narrows to $d_2 = 50\\text{ mm}$: $v_2 = 2.0 \\times (100/50)^2 = 2.0 \\times 4 =$ **`8.0 m/s`**.",
              "trap": "The #1 Continuity mistake: forgetting to **SQUARE** the diameter ratio! Cutting pipe diameter in half makes water go **$4\\times$ faster**, not $2\\times$!",
              "problem": "Water flows at **$2.0\\text{ m/s}$** through a **$100\\text{ mm}$** diameter pipe that contracts to **$50\\text{ mm}$**. Find exit velocity $v_2$.",
              "answer": "**$8.0\\text{ m/s}$**.",
              "walkthrough": "Pipe area scales as $d^2$, so halving diameter quadruples speed: $v_2 = 2.0(100/50)^2 = 8.0\\text{ m/s}$."
            },
            {
              "label": "Bernoulli's Equation (Energy Conservation Along a Streamline)",
              "eq": "\\frac{P_1}{\\gamma} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\gamma} + \\frac{v_2^2}{2g} + z_2",
              "vars": [
                [
                  "$P / \\gamma$",
                  "pressure head (m) — energy stored in fluid pressure"
                ],
                [
                  "$v^2 / (2g)$",
                  "velocity head (m) — kinetic energy per unit weight"
                ],
                [
                  "$z$",
                  "elevation head (m) — gravitational potential energy height"
                ],
                [
                  "$\\gamma = \\rho g$",
                  "fluid specific weight ($\\text{N/m}^3$; water $= 9{,}810\\text{ N/m}^3$)"
                ]
              ],
              "steps": [
                "Pick two points (1 and 2) along the same streamline; cross out any zero gauge pressures (open to air $\\implies P = 0$), huge tank surfaces ($v \\approx 0$), or horizontal pipes ($z_1 = z_2$).",
                "For real pipes with pumps, turbines, or friction, use the Extended Energy Equation: $H_1 + h_p - h_t - h_L = H_2$.",
                "Keep units consistent: either all terms in **meters of head** ($P/\\gamma + v^2/(2g) + z$) or all in **Pascals** ($P + \\tfrac{1}{2}\\rho v^2 + \\rho g z$)."
              ],
              "variations": [
                "**Pressure form (horizontal pipe, $z_1 = z_2$):** $P_2 = P_1 + \\tfrac{1}{2}\\rho(v_1^2 - v_2^2)$—faster flow ALWAYS means **lower** static pressure (Venturi effect!).",
                "**EGL vs. HGL:** Energy Grade Line ($\\text{EGL} = P/\\gamma + v^2/(2g) + z$) sits above Hydraulic Grade Line ($\\text{HGL} = P/\\gamma + z$) by exactly the **velocity head $v^2/(2g)$**.",
                "**Pitot tube (stagnation point, $v_2 = 0$):** Measures airspeed/water speed directly via $v = \\sqrt{2(P_{\\text{stag}} - P_{\\text{static}})/\\rho}$."
              ],
              "example": "Water ($\\rho = 1{,}000\\text{ kg/m}^3$) in a horizontal reducer speeds up from $v_1 = 2\\text{ m/s}$ ($P_1 = 200\\text{ kPa}$) to $v_2 = 8\\text{ m/s}$: $P_2 = 200 - \\tfrac{1}{2}(1.0)(8^2 - 2^2) = 200 - 30 =$ **`170 kPa`**.",
              "trap": "When using the pressure form in **kPa**, remember $\\tfrac{1}{2}\\rho v^2$ gives **Pascals**—divide by $1{,}000$ before subtracting from kPa!",
              "problem": "Water ($\\rho = 1{,}000\\text{ kg/m}^3$) in a horizontal reducer speeds up from **$2\\text{ m/s}$** ($P_1 = 200\\text{ kPa}$) to **$8\\text{ m/s}$**. Find static pressure $P_2$.",
              "answer": "**$170\\text{ kPa}$**.",
              "walkthrough": "$P_2 = P_1 - \\tfrac{1}{2}\\rho(v_2^2 - v_1^2) = 200 - 0.5(1.0)(64 - 4) = 200 - 30 = 170\\text{ kPa}$."
            },
            {
              "label": "Torricelli's Theorem (Tank Orifice Speed & Flow)",
              "eq": "\\begin{aligned} v &= C_v \\sqrt{2 g h} \\\\ Q &= C_d A_o \\sqrt{2 g h} \\end{aligned}",
              "vars": [
                [
                  "$v$",
                  "jet exit speed pouring from an orifice/hole at depth $h$ below the free surface (m/s)"
                ],
                [
                  "$h$",
                  "vertical head of liquid above the center of the hole (m)"
                ],
                [
                  "$C_v, C_c, C_d$",
                  "velocity, contraction, and discharge coefficients ($C_d = C_v C_c$; ideal frictionless hole has $C_v = C_d = 1$)"
                ],
                [
                  "$A_o$",
                  "area of the orifice opening ($\\text{m}^2$)"
                ]
              ],
              "steps": [
                "Measure vertical height $h$ from the liquid surface straight down to the center of the hole.",
                "Compute ideal exit speed $v_{\\text{ideal}} = \\sqrt{2 g h}$ (identical to dropping a stone from height $h$!).",
                "Multiply by $C_v$ (for real speed) or $C_d A_o$ (for real volumetric discharge $Q$)."
              ],
              "variations": [
                "**Pressurized closed tank:** Add the air-pressure head on top of the liquid: $h_{\\text{eff}} = h + P_{\\text{air,gauge}} / \\gamma$.",
                "**Horizontal jet range (projectile link):** A jet shooting horizontally from height $y$ above the floor travels $x = v\\sqrt{2y/g} = 2\\sqrt{hy}$ (maximum range when the hole is halfway down, $h = H/2$!).",
                "**Vena contracta:** The stream narrows slightly just outside a sharp-edged hole ($A_{\\text{jet}} = C_c A_o$, typically $C_c \\approx 0.62$)."
              ],
              "example": "Water pours from a smooth ideal orifice ($C_v = 1$) located $h = 5.0\\text{ m}$ below the surface of a wide open tank: exit jet velocity is $v = \\sqrt{2(9.81)(5.0)} = \\sqrt{98.1} =$ **`9.90 m/s`**.",
              "problem": "Water discharges from an ideal orifice ($C_v = 1$) situated **$h = 5.0\\text{ m}$** below the free surface of a wide open tank. Find jet velocity $v$.",
              "answer": "**$9.90\\text{ m/s}$**.",
              "walkthrough": "$v = \\sqrt{2gh} = \\sqrt{2(9.81)(5.0)} = 9.90\\text{ m/s}$."
            },
            {
              "label": "Reynolds Number ($Re$) & Darcy–Weisbach Head Loss ($h_f$)",
              "eq": "\\begin{aligned} Re &= \\frac{\\rho v D}{\\mu} = \\frac{v D}{\\nu} \\\\ h_f &= f \\frac{L}{D} \\frac{v^2}{2g} \\end{aligned}",
              "vars": [
                [
                  "$Re$",
                  "dimensionless Reynolds number (ratio of inertial force to viscous force)"
                ],
                [
                  "$D, L$",
                  "inner pipe diameter and pipe length (m)"
                ],
                [
                  "$f$",
                  "Darcy friction factor (read from the **Moody diagram**; for laminar flow, $f = 64 / Re$)"
                ],
                [
                  "$h_f$",
                  "major friction head loss along a straight pipe (m)"
                ]
              ],
              "steps": [
                "Calculate $Re = v D / \\nu$ (or $\\rho v D / \\mu$) in consistent SI units.",
                "Classify the pipe flow: **Laminar** if $Re < 2{,}100$ (smooth parallel layers; some texts use $2{,}300$), **Transitional** between $2{,}100$–$4{,}000$, **Turbulent** if $Re > 4{,}000$ (swirling eddies).",
                "Plug $f, L, D, v$ into $h_f = f (L/D) (v^2 / 2g)$ to get friction head loss in meters."
              ],
              "variations": [
                "**Laminar pipe friction shortcut:** $f = 64 / Re$ depends **ONLY on $Re$**—pipe wall roughness $\\varepsilon$ has ZERO effect in laminar flow!",
                "**Non-circular duct (hydraulic diameter):** Replace $D$ with $D_h = 4 A / P_{\\text{wet}}$ (4 times flow area divided by wetted perimeter).",
                "**Minor losses (valves, elbows):** $h_m = K_L \\dfrac{v^2}{2g}$ (added to $h_f$ for total head loss $h_L$)."
              ],
              "example": "Water ($\\nu = 10^{-6}\\text{ m}^2/\\text{s}$) flows at $v = 2.0\\text{ m/s}$ in a $D = 0.10\\text{ m}$, $L = 50\\text{ m}$ pipe ($f = 0.02$): $Re = (2.0)(0.10)/10^{-6} =$ **`200,000` (turbulent)**, and $h_f = 0.02(50/0.10)(2^2 / 19.62) =$ **`2.04 m`**.",
              "trap": "Watch **Darcy $f$** vs. **Fanning $f_F$**: $f_{\\text{Darcy}} = 4 f_{\\text{Fanning}}$! Standard ESAS / Moody charts always use Darcy $f$ with $h_f = f(L/D)(v^2/2g)$.",
              "problem": "Water ($\\nu = 10^{-6}\\text{ m}^2/\\text{s}$) flows at **$2.0\\text{ m/s}$** in a **$0.10\\text{ m}$** diameter, **$50\\text{ m}$** long pipe ($f = 0.02$). Find Reynolds number $Re$, flow regime, and friction head loss $h_f$.",
              "answer": "**$Re = 200{,}000$ (turbulent)**; **$h_f = 2.04\\text{ m}$**.",
              "walkthrough": "$Re = vD/\\nu = 2.0(0.10)/10^{-6} = 200{,}000 > 4{,}000$ (turbulent); $h_f = f(L/D)(v^2/2g) = 0.02(500)(4/19.62) = 2.04\\text{ m}$."
            },
            {
              "label": "Hydraulic Power, Pumps & Turbines",
              "eq": "\\begin{aligned} P_w &= \\gamma Q H = \\rho g Q H \\\\ \\eta_{\\text{pump}} &= \\frac{P_w}{P_{\\text{shaft}}} \\\\ \\eta_{\\text{turb}} &= \\frac{P_{\\text{shaft}}}{P_w} \\end{aligned}",
              "vars": [
                [
                  "$P_w$",
                  "water (hydraulic) power added by a pump or available to a turbine (kW when $\\gamma$ is in $\\text{kN/m}^3$)"
                ],
                [
                  "$Q$",
                  "volumetric flow rate ($\\text{m}^3/\\text{s}$)"
                ],
                [
                  "$H$",
                  "net head added by pump ($h_p$) or net head driving turbine ($h_t$) in meters"
                ],
                [
                  "$\\eta_{\\text{pump}}, \\eta_{\\text{turb}}$",
                  "efficiency as a decimal (always $< 1$; watch whether you multiply or divide!)"
                ]
              ],
              "steps": [
                "Compute water power $P_w = \\gamma Q H$ (using $\\gamma = 9.81\\text{ kN/m}^3$ and $Q$ in $\\text{m}^3/\\text{s}$ gives **kW** immediately!).",
                "For a **PUMP**, electric/shaft input MUST be **BIGGER** than water power $\\implies$ **DIVIDE** by $\\eta_{\\text{pump}}$: $P_{\\text{shaft}} = P_w / \\eta_{\\text{pump}}$.",
                "For a **TURBINE**, electrical/shaft output MUST be **SMALLER** than water power $\\implies$ **MULTIPLY** by $\\eta_{\\text{turb}}$: $P_{\\text{out}} = \\eta_{\\text{turb}} P_w$."
              ],
              "variations": [
                "**Including motor or generator efficiency:** Overall wire-to-water pump input is $P_{\\text{elec}} = P_w / (\\eta_{\\text{pump}} \\eta_{\\text{motor}})$; hydro plant grid output is $P_{\\text{elec}} = \\eta_{\\text{turb}} \\eta_{\\text{gen}} \\gamma Q H$.",
                "**Pump affinity laws (speed $N$ changes, fixed impeller $D$):** $Q \\propto N$, $H \\propto N^2$, and **$P \\propto N^3$** (doubling pump RPM multiplies power by $8\\times$!).",
                "**Horsepower conversion:** $1\\text{ hp} = 746\\text{ W} = 0.746\\text{ kW} = 550\\text{ ft}\\cdot\\text{lb/s}$."
              ],
              "example": "A pump lifts $Q = 0.05\\text{ m}^3/\\text{s}$ of water through $H = 20\\text{ m}$ at $\\eta_{\\text{pump}} = 80\\%$: water power $P_w = (9.81)(0.05)(20) =$ **`9.81 kW`**, so required shaft power is $9.81 / 0.80 =$ **`12.26 kW`**.",
              "trap": "Never multiply a pump by $\\eta$ or divide a turbine by $\\eta$! Always do a 1-second sanity check: losses make pumps need **MORE** input and turbines give **LESS** output.",
              "problem": "**Decision Pair (Pump vs. Turbine Efficiency):** A pump lifts **$Q = 0.05\\text{ m}^3/\\text{s}$** of water across **$H = 20\\text{ m}$** at **$\\eta = 80\\%$**. Compute water power and required motor shaft power.",
              "answer": "Water power **$9.81\\text{ kW}$**; required shaft input **$12.26\\text{ kW}$**.",
              "walkthrough": "$P_w = \\gamma Q H = 9.81(0.05)(20) = 9.81\\text{ kW}$. For a **pump**, divide by $\\eta$ ($9.81/0.80 = 12.26\\text{ kW}$); for a **turbine**, multiply by $\\eta$!"
            }
          ]
        },
        {
          "type": "table",
          "caption": "Hydroelectric Turbines & Pump Types (Board-Exam Selection Guide)",
          "headers": [
            "Machine Type",
            "Flow Direction / Action",
            "Head & Flow Regime",
            "Real-World Example"
          ],
          "rows": [
            [
              "**Pelton Wheel**",
              "Impulse turbine (water jet hits buckets in air)",
              "**Very High Head**, Low Flow",
              "Steep mountain hydro plants (e.g., Maria Cristina / Benguet drops)"
            ],
            [
              "**Francis Turbine**",
              "Reaction, mixed flow (radial in, axial out)",
              "**Medium Head**, Medium Flow",
              "Most large dam powerhouses (e.g., Magat, San Roque, Angat)"
            ],
            [
              "**Kaplan / Propeller**",
              "Reaction, **axial flow** (parallel to shaft)",
              "**Low Head**, Very High Flow",
              "Run-of-river dams; adjustable blades (Kaplan) keep high efficiency"
            ],
            [
              "**Centrifugal Pump**",
              "Radial outward throw via spinning impeller",
              "General high-flow, medium-head",
              "Cooling-water loops, building boosters, fire pumps"
            ]
          ],
          "problem": "**Decision Pair (Hydro Turbine Selection):** Site A is a mountain dam with **$450\\text{ m}$ head** and low flow; Site B is a wide river barrage with **$12\\text{ m}$ head** and huge flow. Which hydro turbine fits each site?",
          "answer": "Site A uses a **Pelton** impulse wheel (very high head, low flow); Site B uses a **Kaplan / Propeller** axial-flow reaction turbine (low head, huge flow).",
          "walkthrough": "**Francis** radial-flow turbines bridge the middle (medium head, medium flow). Watch for **cavitation** whenever local static pressure drops below the liquid's vapor pressure."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Glossary & High-Frequency Exam Contrasts",
      "lead": "Twelve high-yield conceptual traps straight out of Excel's Thermodynamics & Fluid Mechanics exams that you can answer in 5 seconds without touching a calculator.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Thermodynamics & Fluid Mechanics Glossary",
          "intro": "Each card turns a board-exam conceptual favorite into plain everyday English, links it to real engineering hardware, and points out the exact trap to dodge.",
          "items": [
            {
              "term": "Temperature Scale Crossovers ($-40^\\circ$ & $574.59$) and the $\\Delta T$ Trap",
              "tag": "Thermo Scales",
              "meaning": "Celsius and Fahrenheit cross at **$-40^\\circ$** ($-40^\\circ\\text{C} = -40^\\circ\\text{F}$). Fahrenheit and Kelvin cross at **$574.59$** (or **$574.25$** using $+273$). Meanwhile, Celsius and Kelvin NEVER cross because they stay $273.15$ apart forever—and for any **temperature change** $\\Delta T$, $1^\\circ\\text{C} = 1\\text{ K} = 1.8^\\circ\\text{F} = 1.8^\\circ\\text{R}$.",
              "application": "Engineers reading mixed US/SI equipment datasheets convert temperature rises (like transformer winding rise of $65^\\circ\\text{C} = 117^\\circ\\text{F}$) without accidentally adding $32^\\circ\\text{F}$.",
              "twist": "Excel's Thermo exam literally asks where Fahrenheit and Kelvin agree numerically—memorize **`574`** (`574.59` exact / `574.25` with $+273$), NOT `-40` (that's Celsius = Fahrenheit)!",
              "problem": "At what numerical temperature do Celsius and Fahrenheit read the same value, and why do you drop $+273.15$ when converting $\\Delta T$?",
              "answer": "They match at **$-40^\\circ$** ($-40^\\circ\\text{C} = -40^\\circ\\text{F}$). Additive offsets cancel when subtracting $T_2 - T_1$, so $\\Delta T_{\\text{K}} = \\Delta T_{\\text{C}}$ and $\\Delta T_{\\text{R}} = 1.8\\,\\Delta T_{\\text{C}}$."
            },
            {
              "term": "Throttling (Isenthalpic Expansion) & The Joule–Thomson Effect",
              "tag": "Open Systems",
              "meaning": "**Throttling** forces a high-pressure fluid through a narrow valve or porous plug with no heat added ($Q = 0$) and no shaft work ($W = 0$), keeping **enthalpy constant ($h_1 = h_2$)** while pressure drops sharply. The **Joule–Thomson coefficient** $\\mu_{JT} = (\\partial T / \\partial P)_h$ measures how much a real gas cools (or warms) per unit pressure drop.",
              "application": "Every home air conditioner and refrigerator uses a throttling capillary tube or expansion valve right before the evaporator to drop refrigerant pressure and temperature instantly with zero moving parts.",
              "twist": "For an **ideal gas**, enthalpy depends ONLY on $T$, so throttling produces $\\Delta T = 0$! Only **real gases** cool upon throttling (below their inversion temperature)—and throttling is **highly irreversible** ($\\Delta S > 0$, NEVER isentropic!).",
              "problem": "What stays constant during ideal throttling through a valve, and what happens to entropy?",
              "answer": "**Enthalpy stays constant** ($h_1 = h_2$), while **entropy increases** ($\\Delta S > 0$) because throttling is irreversible."
            },
            {
              "term": "Phase-Change Trap: Why Boiling Water Stays Stuck at $100^\\circ\\text{C}$",
              "tag": "Calorimetry",
              "meaning": "While ice is melting ($0^\\circ\\text{C}$) or liquid water is boiling ($100^\\circ\\text{C}$ at $1\\text{ atm}$), ALL incoming heat goes into breaking intermolecular bonds (**latent heat**), NOT speeding up molecules—so the thermometer stays completely flat until the entire phase change finishes.",
              "application": "Steam boilers hold a steady saturation temperature inside the drum while absorbing massive heat to turn water into dry steam; emergency fire sprinklers rely on water's huge $L_v = 2{,}260\\text{ kJ/kg}$ to soak up fire heat.",
              "twist": "Classic Excel Thermo Q19 trap: giving $100\\text{ g}$ of $20^\\circ\\text{C}$ water $100\\text{ kJ}$ of heat! It takes $33.5\\text{ kJ}$ to reach $100^\\circ\\text{C}$ and $226\\text{ kJ}$ more to boil completely—so $100\\text{ kJ}$ only boils part of it, leaving the final temperature right at **`100°C`** (NOT $259^\\circ\\text{C}$!).",
              "problem": "Why does boiling water at $1\\text{ atm}$ stay fixed at $100^\\circ\\text{C}$ even while heat continues entering?",
              "answer": "Added thermal energy goes entirely into **latent heat of vaporization ($h_{fg}$)** to break liquid intermolecular bonds rather than raising kinetic temperature."
            },
            {
              "term": "Molecular RMS Speed ($v_{\\text{rms}} \\propto \\sqrt{T}$) & Kelvin Trap",
              "tag": "Kinetic Theory",
              "meaning": "According to Kinetic Gas Theory, average translational kinetic energy of a gas molecule depends **ONLY on absolute Kelvin temperature** ($KE_{\\text{avg}} = \\tfrac{3}{2} k_B T$), so root-mean-square speed scales as $v_{\\text{rms}} = \\sqrt{3 R T / M} \\propto \\sqrt{T(\\text{K})}$.",
              "application": "Explains why hydrogen and helium escape Earth's upper atmosphere over time and sets the speed of sound in gases ($c = \\sqrt{k R T}$), which rises on hot days.",
              "twist": "Excel Thermo Q6 classic: raising helium from $-73^\\circ\\text{C}$ ($200\\text{ K}$) to $527^\\circ\\text{C}$ ($800\\text{ K}$) multiplies Kelvin temperature by **$4\\times$**, so $v_{\\text{rms}}$ increases by $\\sqrt{4} =$ **`2x`** (NOT $4\\times$!).",
              "problem": "If absolute gas temperature in Kelvin quadruples ($4T$), by what factor does molecular rms speed increase?",
              "answer": "By **$2\\times$** ($v_{\\text{rms}} \\propto \\sqrt{T}$—always convert to Kelvin first!)."
            },
            {
              "term": "Bimetallic Strip Bending & Why Cold Metal Feels Colder Than Wood",
              "tag": "Heat Transfer",
              "meaning": "A **bimetallic strip** bonds two metals with different thermal expansion coefficients ($\\alpha$): when heated, the higher-$\\alpha$ metal stretches longer on the outside, forcing the strip to curve **toward the lower-$\\alpha$ metal** (on the inside). Meanwhile, cold steel feels much colder than wood at the exact same room temperature because steel has a far higher **thermal conductivity $k$**, pulling heat out of your skin rapidly.",
              "application": "Bimetallic strips act as automatic thermal overload trips inside molded-case circuit breakers (MCCBs) and mechanical thermostats without needing any electronic board.",
              "twist": "When **heated**, the lower-$\\alpha$ metal (e.g., iron vs. brass/zinc) sits on the **INSIDE** of the curve; when **cooled**, it flips to the outside! And cold steel sticks to wet skin faster than wood purely because of high **thermal conductivity $k$** (NOT higher specific heat!).",
              "problem": "Which way does a heated bimetallic strip bend, and why does room-temperature steel feel colder than wood?",
              "answer": "It bends **toward the lower-$\\alpha$ metal** (higher-$\\alpha$ metal stretches longer on the outside). Steel has far higher thermal conductivity $k$, pulling heat out of your hand rapidly."
            },
            {
              "term": "Thermo Pioneers & Perpetual Motion Machines (PMM1 vs. PMM2)",
              "tag": "Thermo Trivia",
              "meaning": "**Sadi Carnot** (1824) is the 'Father of Thermodynamics'; **James Prescott Joule** coined 'thermodynamics'; **Thomas Young** coined 'energy'; **Gustav Kirchhoff** introduced 'Black Body'. A **PMM1** (1st kind) claims to create work out of nothing (violates **1st Law**); a **PMM2** (2nd kind) claims to turn $100\\%$ of heat from a single warm ocean into cyclic work with zero cold sink (violates **2nd Law**).",
              "application": "Saves engineers from wasting money on impossible 'free-energy' or '100% heat-recovery' pitches by instantly checking energy balance (1st Law) and Carnot ceiling (2nd Law).",
              "twist": "An engine that outputs work AND rejects heat with **zero heat input** violates the **1st Law** (PMM1); an engine that takes heat from ONE reservoir and converts $100\\%$ into work with zero exhaust violates the **2nd Law** (PMM2).",
              "problem": "Distinguish a Perpetual Motion Machine of the First Kind (PMM1) from the Second Kind (PMM2).",
              "answer": "**PMM1** creates energy from nothing (violates **1st Law**); **PMM2** converts 100% of heat from a single reservoir into work with zero waste heat (violates **2nd Law**)."
            },
            {
              "term": "Fluid Pressure Is Normal Stress Only & The Hydrostatic Paradox",
              "tag": "Fluid Statics",
              "meaning": "A static fluid cannot sustain sideways **shear stress**—the slightest sideways push makes it flow! Therefore fluid pressure is purely a **normal (compressive)** stress acting perpendicular to every surface, equal in all directions at a point, and increasing linearly with depth **regardless of container shape** (**hydrostatic paradox**).",
              "application": "Dam thickness depends ONLY on reservoir water **depth** $h$, NOT on how many kilometers long the lake stretches behind the dam wall.",
              "twist": "Excel Fluids Q1 asks what is **NOT** a characteristic of fluid pressure: **'It is a shear stress'**—pressure is ALWAYS normal, never shear!",
              "problem": "What is the Hydrostatic Paradox regarding bottom pressure in differently shaped open tanks of equal depth?",
              "answer": "Bottom fluid pressure $P = \\gamma h$ depends **only on vertical depth $h$ and fluid specific weight $\\gamma$**, completely independent of tank shape or total water volume."
            },
            {
              "term": "EGL vs. HGL & What a Piezometer Tube Measures",
              "tag": "Pipe Energy",
              "meaning": "Along a flowing pipe, the **Hydraulic Grade Line (HGL)** marks the height water would rise inside an open vertical **piezometer tube** ($P/\\gamma + z$). The **Energy Grade Line (EGL)** sits higher by the **velocity head** ($P/\\gamma + v^2/(2g) + z$). The vertical gap between EGL and HGL is ALWAYS the **kinetic energy head $v^2/(2g)$**.",
              "application": "Civil and plant engineers plot the HGL along municipal water mains and penstocks: anywhere the pipe rises ABOVE the HGL, internal pressure drops below atmospheric (sub-atmospheric suction risk!).",
              "twist": "Two fast Excel Fluids questions: (1) Piezometer water levels trace the **Hydraulic Grade Line (HGL)**; (2) $\\text{EGL} - \\text{HGL} =$ **kinetic energy (velocity head)**—and without a pump, the EGL ALWAYS slopes downward in the flow direction due to friction!",
              "problem": "How do the Energy Grade Line (EGL) and Hydraulic Grade Line (HGL) differ vertically, and what does a piezometer measure?",
              "answer": "**EGL** sits above **HGL** by exactly the velocity head **$v^2/(2g)$**. A piezometer reads static pressure head ($P/\\gamma$), reaching up to the **HGL**."
            },
            {
              "term": "Cavitation in Pumps & Hydro Turbines (Vapor Pressure Rule)",
              "tag": "Fluid Machines",
              "meaning": "**Cavitation** happens when local static liquid pressure drops **below the fluid's vapor pressure**, causing cold liquid to flash-boil into vapor bubbles. When those bubbles sweep into a high-pressure zone, they implode violently like microscopic hammers, pitting and destroying metal impellers.",
              "application": "Pump designers keep available **NPSH** (Net Positive Suction Head) safely above the pump's required NPSH by mounting pumps low near the sump and keeping suction pipes short and wide.",
              "twist": "Cavitation is NOT rust, welding defects, or trapped air—it is strictly **static fluid pressure falling below vapor pressure**! Hot water cavitates much more easily because its vapor pressure is much higher.",
              "problem": "Under what exact pressure condition does **cavitation** begin inside a pump or hydro turbine?",
              "answer": "Whenever local static liquid pressure drops **below the liquid's vapor pressure ($P_v$)**, forming vapor bubbles that violently implode downstream."
            },
            {
              "term": "Moody Diagram & Why Laminar Friction Ignores Wall Roughness",
              "tag": "Pipe Friction",
              "meaning": "The **Moody diagram** plots the Darcy friction factor $f$ against Reynolds number $Re$ and relative pipe roughness $\\varepsilon / D$ for BOTH laminar and turbulent flows. In **laminar** flow ($Re < 2{,}100$), fluid glides smoothly over wall bumps so $f = 64/Re$ is completely **independent of wall roughness**.",
              "application": "Used to size industrial piping, fire mains, and cooling-water headers—and tells you whether polishing pipe walls actually saves pumping power (it helps in turbulent flow, NOT in laminar oil flow!).",
              "twist": "Don't confuse engineering charts! **Moody diagram** = pipe friction factor $f$ vs. $Re$; **Mollier diagram** = steam enthalpy vs. entropy ($h$–$s$); **Psychrometric chart** = moist air humidity!",
              "problem": "For **laminar** pipe flow ($Re < 2{,}100$), how does friction factor $f$ depend on pipe wall roughness?",
              "answer": "It is **completely independent of wall roughness**—strictly $f = 64 / Re$."
            },
            {
              "term": "Floating Cork in a Partial Vacuum & Center of Pressure ($5d/8$)",
              "tag": "Hydrostatics Twist",
              "meaning": "A cork floating in water is pushed up by water buoyancy AND slightly by the **air** above the water. Pumping air out to create a **partial vacuum** removes that tiny upward air buoyancy, so the cork **sinks slightly deeper** into the water to displace extra water weight! Separately, on a submerged vertical gate, deeper water pushes harder, pulling the **center of pressure** below the centroid (for a vertical circle flush with the surface, $h_{cp} = 5d/8$).",
              "application": "Precision laboratory hydrometers correct for air buoyancy, and dam sluice-gate engineers anchor hinges near $h_{cp}$ rather than $h_{cg}$ to balance opening torque.",
              "twist": "Excel Fluids Q15 is a famous stunner: pulling a vacuum over floating cork makes it **sink somewhat** (NOT rise or stay put!), because removing dense air above eliminates the small upward air buoyant force.",
              "problem": "What happens to a cork floating in a sealed jar of water if air above the water is pumped out to vacuum?",
              "answer": "The cork sinks slightly **deeper** (or stays nearly unchanged; removing air buoyancy above slightly increases submerged depth since air also gave tiny upward buoyancy)."
            },
            {
              "term": "Choosing Hydro Turbines: Pelton vs. Francis vs. Kaplan (Axial Flow)",
              "tag": "Hydro Power",
              "meaning": "Hydroelectric plants match turbine geometry to water head and flow: **Pelton** (impulse wheel, very high head, low flow), **Francis** (mixed radial-axial reaction, medium head), and **Kaplan / Propeller** (**axial-flow** reaction where water flows parallel to the shaft, low head, huge flow).",
              "application": "Philippine hydro facilities use Pelton wheels on steep mountain drops, Francis turbines on major storage dams, and Kaplan axial-flow turbines on wide low-head rivers.",
              "twist": "Remember the axial-flow pair: **Propeller** (fixed blades) and **Kaplan** (adjustable pitch blades) are **axial-flow** turbines for **low head, high discharge**—and **specific speed $N_s$** increases in the order **Pelton < Francis < Kaplan**!",
              "problem": "Match Pelton, Francis, and Kaplan turbines to their head regimes.",
              "answer": "**Pelton** = very high head (impulse); **Francis** = medium head (mixed reaction); **Kaplan** = low head, high flow (axial reaction)."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
