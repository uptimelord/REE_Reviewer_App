window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-03-08",
  "subject": "ESAS",
  "code": "ESAS 03 & 08",
  "title": "Thermodynamics & Fluid Mechanics",
  "subtitle": "Plain-English mastery of temperature scales, laws of thermodynamics, all five ideal-gas processes, entropy, Carnot and engineering power cycles, heat transfer, hydrostatics, Bernoulli's equation, pipe friction losses, and pumps and turbines.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 03 & 08",
  "readMinutes": 36,
  "practiceHash": "#/ESAS/Thermodynamics%20%26%20Fluid%20Mechanics",
  "intro": "Thermodynamics (Engineering Sciences and Allied Subjects, topic 03) tracks how thermal energy turns into mechanical work, while Fluid Mechanics (topic 08) tracks how liquids and gases push on tank walls, flow through pipes, and spin hydroelectric turbines. Every formula card below translates the symbols into plain everyday English, walks you step by step through each unit conversion and arithmetic step, highlights real-world exam traps, and pairs key concepts with clear engineering diagrams.",
  "sections": [
    {
      "id": "thermo-foundations",
      "heading": "1. Thermodynamics Foundations: Temperature, Laws, Heat & Specific Heats",
      "lead": "Before tackling heat engines or gas cycles, lock down absolute temperature scales, careful energy bookkeeping for closed versus open systems, and how solids, liquids, and gases respond when you add heat.",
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
              "If object A is at the same temperature as thermometer C, and object B is also at the same temperature as C, then objects A and B are in thermal equilibrium with each other.",
              "Defines **temperature** as a measurable property and makes thermometers physically valid."
            ],
            [
              "**First Law**",
              "Energy can never appear out of nothing or vanish completely; it can only move across a boundary or change from one form into another.",
              "For a closed system, $\\Delta U = Q - W$. This law rules out a perpetual motion machine of the first kind (PMM1)."
            ],
            [
              "**Second Law**",
              "Heat flows naturally from hotter bodies to colder bodies, and the total disorder (**entropy**) of the universe can never decrease in a real process.",
              "No cyclic heat engine can reach $100\\%$ thermal efficiency (expressed by the Kelvin–Planck and Clausius statements)."
            ],
            [
              "**Third Law**",
              "As a pure, perfect crystal is cooled toward absolute zero ($0\\text{ K}$), its molecular motion fades and its entropy approaches zero.",
              "Establishes absolute zero ($0\\text{ K} = -273.15^\\circ\\text{C}$) as a physical lower limit that no finite process can reach."
            ],
            [
              "**Closed, Open, and Isolated Systems**",
              "A **closed system** (such as a sealed piston-cylinder) lets energy cross its boundary but blocks all mass. An **open system** (such as a turbine or pump) lets both mass and energy pass through. An **isolated system** blocks both mass and energy.",
              "A closed system is called a **control mass**; an open system is called a **control volume**, where steady flow requires $\\dot{m}_{\\text{in}} = \\dot{m}_{\\text{out}}$."
            ]
          ],
          "problem": "**Decision Pair (Closed versus Open System & Zeroth versus Second Law):** How does a **closed system** differ from an **open control volume**, and which law of thermodynamics defines temperature versus entropy direction?",
          "answer": "A closed system allows only **energy** to cross its boundary (fixed mass), whereas an open control volume allows **both mass and energy** to cross. The **Zeroth Law** defines temperature, and the **Second Law** sets the direction of entropy and caps heat-engine efficiency.",
          "walkthrough": "Start by looking at the system boundary to see what crosses it. In a **closed system** (also called a control mass), the exact same molecules stay trapped inside a sealed tank or piston-cylinder, so only heat and work can enter or leave; its moving-wall boundary work is computed with $W = \\int P\\,dV$. In an **open system** (also called a control volume), fluid continuously streams in and out of a device such as a pump, compressor, or turbine, carrying energy along with the flowing mass; for reversible steady flow, shaft work uses $w = -\\int v\\,dP$. For the laws themselves, remember their logical roles: the **Zeroth Law** establishes thermal equilibrium so temperature can be defined and measured with a thermometer, while the **Second Law** sets the one-way direction of natural heat flow, requires total entropy to never drop, and prevents any cyclic heat engine from reaching $100\\%$ efficiency."
        },
        {
          "type": "concept",
          "title": "Temperature Scales & Energy Bookkeeping (Closed versus Open Systems)",
          "body": "Many thermodynamics formulas fail immediately if you plug in everyday relative temperatures in degrees Celsius ($^\\circ\\text{C}$) or degrees Fahrenheit ($^\\circ\\text{F}$) instead of **absolute** temperatures in Kelvin ($\\text{K}$) or degrees Rankine ($^\\circ\\text{R}$), because relative scales place zero arbitrarily at freezing points rather than at true zero thermal motion. Once your temperatures are converted cleanly, your next decision is picking the right First Law energy balance: use the **closed-system equation** with internal energy change ($\\Delta U$) for a sealed cylinder or rigid tank, or use the **Steady-Flow Energy Equation (SFEE)** with enthalpy change ($\\Delta h$) whenever a fluid streams continuously through a pump, boiler, nozzle, or turbine.",
          "formulas": [
            {
              "label": "Temperature Scale Conversions & ΔT Rule",
              "eq": "\\begin{aligned} T(^\\circ\\text{F}) &= \\tfrac{9}{5}T(^\\circ\\text{C}) + 32 \\\\ T(\\text{K}) &= T(^\\circ\\text{C}) + 273.15 \\\\ T(^\\circ\\text{R}) &= T(^\\circ\\text{F}) + 459.67 \\end{aligned}",
              "vars": [
                [
                  "$T(^\\circ\\text{C}), T(^\\circ\\text{F})$",
                  "everyday relative temperature readings in degrees Celsius and degrees Fahrenheit"
                ],
                [
                  "$T(\\text{K}), T(^\\circ\\text{R})$",
                  "absolute temperatures measured upward from absolute zero: Kelvin for the International System of Units (SI) and degrees Rankine for United States customary units"
                ],
                [
                  "$\\Delta T$",
                  "temperature **change** or interval ($T_2 - T_1$), where a step of $1^\\circ\\text{C} = 1\\text{ K} = 1.8^\\circ\\text{F} = 1.8^\\circ\\text{R}$"
                ]
              ],
              "steps": [
                "First read carefully to see whether the question gives a **single temperature reading** ($T$, such as room temperature) or a **temperature change** ($\\Delta T$, such as a warming or cooling interval).",
                "For a single temperature reading $T$, apply the full conversion formula including the zero-point offset ($+32$, $+273.15$, or $+459.67$).",
                "For a temperature difference $\\Delta T$, never add $32$, $273.15$, or $459.67$ because the offsets cancel out when subtracting $T_2 - T_1$. Only multiply or divide by $1.8$ (which is $\\tfrac{9}{5}$) when switching between Celsius or Kelvin and Fahrenheit or Rankine."
              ],
              "variations": [
                "**Converting Fahrenheit back to Celsius:** Subtract the $32^\\circ$ freezing offset first, then scale by $\\tfrac{5}{9}$, giving $T(^\\circ\\text{C}) = \\tfrac{5}{9}\\big(T(^\\circ\\text{F}) - 32\\big)$.",
                "**Direct Kelvin-to-Rankine shortcut:** Because both Kelvin and Rankine start at absolute zero, there is no additive offset between them; simply multiply Kelvin by $1.8$ to get $T(^\\circ\\text{R}) = 1.8\\,T(\\text{K})$.",
                "**Classic board-exam crossover points:** Celsius and Fahrenheit read the exact same number at **$-40^\\circ$** ($-40^\\circ\\text{C} = -40^\\circ\\text{F}$), while Fahrenheit and Kelvin agree at **$574.59$** using exact $+273.15$ (or **$574.25$** when an exam uses the rounded $+273$ shift).",
                "**Water's core phase benchmarks:** Keep four standard-reference water points straight on exams: (1) the **triple point of water** is **$0.01^\\circ\\text{C}$ ($273.16\\text{ K}$) at $0.6117\\text{ kPa}$** (kilopascals), the unique temperature and pressure where solid ice, liquid water, and water vapor coexist in thermodynamic equilibrium—explicitly different from $0^\\circ\\text{C}$, which is the normal freezing point at $1\\text{ atm}$ (standard atmosphere, $101.325\\text{ kPa}$); (2) **maximum density of liquid water** occurs at **$4^\\circ\\text{C}$** ($1{,}000\\text{ kg/m}^3$, kilograms per cubic meter); (3) **normal boiling point** at $1\\text{ atm}$ ($101.325\\text{ kPa}$) is **$100^\\circ\\text{C}$**; and (4) the **critical point of water** is approximately **$374^\\circ\\text{C}$ ($647.1\\text{ K}$) and $22.06\\text{ MPa}$** (megapascals), above which liquid and vapor can no longer be distinguished."
              ],
              "example": "A comfortable room temperature of $68^\\circ\\text{F}$ converts first to Celsius as $(68 - 32) \\times \\tfrac{5}{9} = 36 \\times \\tfrac{5}{9} = 20^\\circ\\text{C}$, and adding $273.15$ gives **`293.15 K`**. By contrast, a temperature **rise** of $\\Delta T = 10^\\circ\\text{C}$ drops all offsets and simply scales by $1.8$, giving $10 \\times 1.8 =$ **`18 °R`** (not $477.67^\\circ\\text{R}$).",
              "trap": "Never add $+459.67$ or $+273.15$ to a temperature **change** $\\Delta T$. A $10^\\circ\\text{C}$ temperature rise is exactly $10\\text{ K}$ and $18^\\circ\\text{R}$, because adding the same offset to both $T_1$ and $T_2$ cancels when you take $T_2 - T_1$.",
              "problem": "**Decision Pair (Point Temperature versus Temperature Change):** Convert a room temperature of **$68^\\circ\\text{F}$** into Kelvin, AND convert a temperature **rise** of **$\\Delta T = 10^\\circ\\text{C}$** into Rankine ($^\\circ\\text{R}$).",
              "answer": "**$293.15\\text{ K}$** for the point temperature; **$\\Delta T = 18^\\circ\\text{R}$** for the temperature rise.",
              "walkthrough": "We have two separate tasks: a single point temperature ($T = 68^\\circ\\text{F}$) and a temperature change ($\\Delta T = 10^\\circ\\text{C}$). For the point reading, we must keep every zero-point offset. First convert $68^\\circ\\text{F}$ to Celsius by subtracting $32$ to get $68 - 32 = 36$, then multiplying by $\\tfrac{5}{9}$ to obtain $36 \\times \\tfrac{5}{9} = 20.0^\\circ\\text{C}$. Next shift from Celsius to absolute Kelvin by adding $273.15$, giving $20.0 + 273.15 = 293.15\\text{ K}$ (which makes physical sense, since standard room temperature sits just under $300\\text{ K}$). For the temperature rise $\\Delta T = 10^\\circ\\text{C}$, the additive offsets cancel out in $T_2 - T_1$, so we only scale by the step-size ratio $1.8^\\circ\\text{R}/^\\circ\\text{C}$: $\\Delta T_{\\text{R}} = 10 \\times 1.8 = 18^\\circ\\text{R}$."
            },
            {
              "label": "Closed-System First Law of Thermodynamics",
              "eq": "\\Delta U = Q - W",
              "vars": [
                [
                  "$\\Delta U$",
                  "change in internal energy stored inside the sealed substance ($U_2 - U_1$, measured in joules, $\\text{J}$, or kilojoules, $\\text{kJ}$)"
                ],
                [
                  "$Q$",
                  "heat transferred across the boundary (positive if heat enters the system, negative if heat leaves the system)"
                ],
                [
                  "$W$",
                  "work done **by** the system on its surroundings (positive when the gas expands and pushes outward, negative when outside forces compress the gas)"
                ]
              ],
              "steps": [
                "First verify that no mass crosses the boundary—this formula belongs to a closed system such as a sealed tank or a piston-cylinder.",
                "Assign algebraic signs using the standard engineering convention: heat flowing **into** the gas is $+Q$ and heat leaving is $-Q$; work done **by** the expanding gas is $+W$ and work done **on** the compressed gas is $-W$.",
                "Plug the signed numbers into $\\Delta U = Q - W$, or rearrange to $Q = \\Delta U + W$ when solving for heat transfer."
              ],
              "variations": [
                "**Physics-textbook sign convention:** Some physics references define $W_{\\text{on}}$ as work done **on** the gas and write $\\Delta U = Q + W_{\\text{on}}$. Both equations describe the exact same physics: compressing a gas pumps energy into it and raises its internal energy.",
                "**Complete thermodynamic cycle:** When a closed system completes a full cycle and returns to its starting state, internal energy returns to its initial value ($\\Delta U = 0$), so the net heat added equals the net work delivered ($Q_{\\text{net}} = W_{\\text{net}}$).",
                "**Sealed adiabatic process ($Q = 0$):** With zero heat entering or leaving, $\\Delta U = -W$. Expanding without heat forces the gas to spend its own stored energy and cool down, while compressing without heat warms it up."
              ],
              "example": "Suppose gas inside a piston absorbs $Q = 600\\text{ J}$ of heat and expands to do $W = 250\\text{ J}$ of work on its surroundings. Subtracting the outgoing work from the incoming heat gives $\\Delta U = 600 - 250 =$ **`+350 J`**. If instead $320\\text{ J}$ of work is done **on** the gas (so $W = -320\\text{ J}$) while its internal energy rises by $\\Delta U = +560\\text{ J}$, rearranging to $Q = \\Delta U + W$ yields $Q = 560 + (-320) =$ **`+240 J`** of heat absorbed.",
              "trap": "Always read carefully whether work is done **by** the gas or **on** the gas. Compressing a gas adds mechanical energy to it (which raises $\\Delta U$), so under the engineering sign convention $\\Delta U = Q - W$, work done **on** the gas must be entered as a negative number.",
              "problem": "A gas inside a piston absorbs **$Q = 600\\text{ J}$** and expands doing **$W = 250\\text{ J}$** of work. Find $\\Delta U$. What if instead $320\\text{ J}$ of work is done **ON** the gas and $\\Delta U = +560\\text{ J}$?",
              "answer": "Case 1: **$\\Delta U = +350\\text{ J}$**. Case 2: **$Q = +240\\text{ J}$ absorbed**.",
              "walkthrough": "Because the gas is sealed inside a piston with no mass entering or leaving, we apply the closed-system First Law, $\\Delta U = Q - W$, where heat entering is positive ($+Q$) and work done **by** the gas is positive ($+W$). In Case 1, the gas absorbs $Q = +600\\text{ J}$ and expands doing $W = +250\\text{ J}$ of outward work, so $\\Delta U = 600\\text{ J} - 250\\text{ J} = +350\\text{ J}$ (internal energy rises because more heat came in than work went out). In Case 2, $320\\text{ J}$ of work is done **on** the gas, which means $W = -320\\text{ J}$, and we are given $\\Delta U = +560\\text{ J}$. Solving $\\Delta U = Q - W$ for heat gives $Q = \\Delta U + W = 560\\text{ J} + (-320\\text{ J}) = +240\\text{ J}$. Because $Q$ is positive, $240\\text{ J}$ of heat is absorbed; as a quick check, $240\\text{ J}$ of incoming heat plus $320\\text{ J}$ of compression work equals the $+560\\text{ J}$ gain in internal energy."
            },
            {
              "label": "Steady-Flow Energy Equation (SFEE — Open Systems)",
              "eq": "\\begin{aligned} q - w_s &= \\Delta h + \\frac{v_2^2 - v_1^2}{2} + g(z_2 - z_1) \\\\ h &= u + P v \\end{aligned}",
              "vars": [
                [
                  "$q, w_s$",
                  "heat added per unit mass and shaft work delivered **out** per unit mass, in joules per kilogram ($\\text{J/kg}$) or kilojoules per kilogram ($\\text{kJ/kg}$)"
                ],
                [
                  "$h$",
                  "specific **enthalpy** ($u + Pv$), combining internal energy ($u$) with the flow-pushing work ($Pv$) needed to push fluid into and out of the device"
                ],
                [
                  "$v_1, v_2$",
                  "fluid velocities at the inlet and exit, in meters per second ($\\text{m/s}$)"
                ],
                [
                  "$z_1, z_2$",
                  "inlet and exit elevations in meters ($\\text{m}$), with gravitational acceleration $g = 9.81\\text{ m/s}^2$"
                ]
              ],
              "steps": [
                "Identify which open-flow machine you are analyzing (turbine, compressor, nozzle, boiler, or throttling valve) and cross out the terms that are zero or negligible for that device.",
                "Watch the unit mismatch trap before substituting numbers: $\\tfrac{v_2^2 - v_1^2}{2}$ and $g(z_2 - z_1)$ naturally come out in $\\text{m}^2/\\text{s}^2$, which equals **joules per kilogram ($\\text{J/kg}$)**, NOT kilojoules per kilogram ($\\text{kJ/kg}$). Convert every term to the same unit using $1\\text{ kJ/kg} = 1{,}000\\text{ J/kg}$.",
                "Once you have specific shaft work $w_s$ (in $\\text{kJ/kg}$), multiply by mass flow rate $\\dot{m}$ (in $\\text{kg/s}$) to obtain total shaft power $\\dot{W}_s = \\dot{m} w_s$ in kilowatts ($\\text{kW}$)."
              ],
              "variations": [
                "**Adiabatic turbine or compressor (negligible kinetic energy and potential energy changes):** Setting $q = 0$, $\\Delta\\text{KE} \\approx 0$, and $\\Delta\\text{PE} \\approx 0$ simplifies the Steady-Flow Energy Equation (SFEE) to $w_s = h_1 - h_2$, which is positive for turbine work output and negative for compressor work input.",
                "**Adiabatic nozzle ($q = 0$, $w_s = 0$, slow inlet $v_1 \\approx 0$):** Enthalpy converts directly into kinetic energy, giving exit speed $v_2 = \\sqrt{2(h_1 - h_2)}$, where $h_1 - h_2$ must be in **joules per kilogram ($\\text{J/kg}$)**.",
                "**Throttling valve ($q = 0$, $w_s = 0$, negligible kinetic energy and potential energy changes):** Specific enthalpy stays constant across the valve ($h_1 = h_2$, called an **isenthalpic** process) even though pressure drops sharply."
              ],
              "example": "Steam enters a well-insulated nozzle slowly ($v_1 \\approx 0$) and drops in enthalpy by $h_1 - h_2 = 50\\text{ kJ/kg}$. Converting to joules per kilogram first gives $50 \\times 1{,}000 = 50{,}000\\text{ J/kg}$. Plugging into the nozzle relation gives $v_2 = \\sqrt{2(50{,}000)} = \\sqrt{100{,}000} =$ **`316.23 m/s`**.",
              "trap": "Forgetting the factor of **$1{,}000$** between kilojoules per kilogram ($\\text{kJ/kg}$) and joules per kilogram ($\\text{J/kg} = \\text{m}^2/\\text{s}^2$) makes a computed nozzle velocity too small by a factor of $\\sqrt{1{,}000} \\approx 31.6$.",
              "problem": "Steam enters a well-insulated nozzle at negligible inlet speed and drops in enthalpy by **$h_1 - h_2 = 50\\text{ kJ/kg}$**. Find the exit steam velocity $v_2$.",
              "answer": "**$316.2\\text{ m/s}$**.",
              "walkthrough": "Because steam flows continuously through an open nozzle with no heat transfer ($q = 0$), no spinning shaft ($w_s = 0$), negligible elevation change ($z_2 = z_1$), and negligible inlet speed ($v_1 \\approx 0$), the Steady-Flow Energy Equation (SFEE) simplifies to $0 = (h_2 - h_1) + \\tfrac{v_2^2}{2}$, or $v_2 = \\sqrt{2(h_1 - h_2)}$. Before substituting, convert the enthalpy drop from kilojoules per kilogram to joules per kilogram so the units match $\\text{m}^2/\\text{s}^2$: $h_1 - h_2 = 50\\text{ kJ/kg} \\times 1{,}000\\text{ J/kJ} = 50{,}000\\text{ J/kg}$. Next multiply by $2$ to get $2 \\times 50{,}000 = 100{,}000\\text{ m}^2/\\text{s}^2$. Taking the square root gives $v_2 = \\sqrt{100{,}000} = 316.23\\text{ m/s}$, which rounds to $316.2\\text{ m/s}$—a realistic high-speed steam jet."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Sensible Heat, Latent Heat, Thermal Expansion & Gas Specific Heats",
          "body": "When you put thermal energy into a material, it can do one of two completely different jobs: it can make molecules jiggle faster so the thermometer climbs (**sensible heat**), or it can pull molecules apart during melting or boiling while the thermometer stays flat (**latent heat**). Heating also causes solid beams and rails to lengthen (**thermal expansion**). For an ideal gas, heating at constant pressure always requires more heat per degree than heating at constant volume ($c_p > c_v$), because a constant-pressure gas expands against the piston and must pay for both internal energy and outward mechanical work.",
          "formulas": [
            {
              "label": "Sensible Heat, Latent Heat & Calorimetry",
              "eq": "\\begin{aligned} Q_s &= m c \\Delta T \\\\ Q_L &= m L \\end{aligned}",
              "vars": [
                [
                  "$Q_s, Q_L$",
                  "sensible heat (which changes temperature) and latent heat (which changes phase at constant temperature), in kilojoules ($\\text{kJ}$) or calories ($\\text{cal}$)"
                ],
                [
                  "$m$",
                  "mass of the substance in kilograms ($\\text{kg}$) or grams ($\\text{g}$)"
                ],
                [
                  "$c$",
                  "specific heat capacity; for liquid water, $c = 4.186\\text{ kJ/(kg}\\cdot^\\circ\\text{C)} = 1\\text{ cal/(g}\\cdot^\\circ\\text{C)} = 1\\text{ BTU/(lb}\\cdot^\\circ\\text{F)}$, where BTU stands for British thermal units"
                ],
                [
                  "$L$",
                  "latent heat of phase change; for water, fusion is $L_f \\approx 334\\text{ kJ/kg}$ ($80\\text{ cal/g}$) and vaporization is $L_v = h_{fg} \\approx 2{,}260\\text{ kJ/kg}$ ($540\\text{ cal/g}$)"
                ]
              ],
              "steps": [
                "Break the heating or cooling path into separate stages: sloped segments where temperature changes (use $Q_s = m c \\Delta T$) and flat plateaus where the substance melts or boils at fixed temperature (use $Q_L = m L$).",
                "Whenever a fixed amount of heat is supplied, calculate how much energy is needed to reach and finish each phase change before assuming the temperature climbs past $0^\\circ\\text{C}$ or $100^\\circ\\text{C}$.",
                "For calorimetry mixing problems inside an insulated vessel, balance energy by setting heat lost by the hotter body equal to heat gained by the colder body ($Q_{\\text{lost}} = Q_{\\text{gained}}$) and solve for the equilibrium temperature $T_f$."
              ],
              "variations": [
                "**Heat capacity ($C$) versus specific heat ($c$):** Total heat capacity $C = m c$ (in joules per kelvin, $\\text{J/K}$) applies to an entire object, whereas specific heat $c$ is measured per unit mass.",
                "**British thermal unit (BTU) shortcut:** By definition, $1\\text{ BTU}$ warms $1\\text{ lb}$ of liquid water by $1^\\circ\\text{F}$. Therefore warming $2\\text{ lb}$ of water from $32^\\circ\\text{F}$ to $212^\\circ\\text{F}$ ($\\Delta T = 180^\\circ\\text{F}$) takes $2 \\times 180 = 360\\text{ BTU}$.",
                "**Freezing and condensation release heat:** Turning liquid water into ice releases latent heat $m L_f$ out to the surroundings, and condensing steam into water releases $m L_v$."
              ],
              "example": "Turning $0.10\\text{ kg}$ of liquid water at $20^\\circ\\text{C}$ completely into dry steam at $100^\\circ\\text{C}$ takes two stages. First, warming the water by $80^\\circ\\text{C}$ requires $Q_s = 0.10(4.186)(80) = 33.49\\text{ kJ}$. Second, boiling all $0.10\\text{ kg}$ at $100^\\circ\\text{C}$ requires $Q_L = 0.10(2{,}260) = 226.0\\text{ kJ}$. Adding both stages gives a total of **`259.49 kJ`**.",
              "trap": "Never apply $Q = m c \\Delta T$ straight across a melting point or boiling point. Always split the calculation at $0^\\circ\\text{C}$ or $100^\\circ\\text{C}$, and check whether the available heat runs out partway through boiling (which leaves the final temperature stuck right at $100^\\circ\\text{C}$).",
              "problem": "How much total heat turns **$0.10\\text{ kg}$** of liquid water at **$20^\\circ\\text{C}$** completely into dry steam at **$100^\\circ\\text{C}$** ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$, $h_{fg} = 2{,}260\\text{ kJ/kg}$)?",
              "answer": "**$259.5\\text{ kJ}$**.",
              "walkthrough": "We are given mass $m = 0.10\\text{ kg}$ of liquid water starting at $20^\\circ\\text{C}$, specific heat $c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$, and latent heat of vaporization $h_{fg} = 2{,}260\\text{ kJ/kg}$. Because the water must both warm up to its boiling point and completely vaporize, we split the process into two stages. Stage 1 (sensible heating from $20^\\circ\\text{C}$ to $100^\\circ\\text{C}$): the temperature rise is $\\Delta T = 100 - 20 = 80\\text{ K}$, so $Q_s = m c \\Delta T = (0.10\\text{ kg})(4.186\\text{ kJ/(kg}\\cdot\\text{K)})(80\\text{ K})$. Computing $0.10 \\times 80 = 8.0$ first, then $8.0 \\times 4.186 = 33.488\\text{ kJ}$ (about $33.49\\text{ kJ}$). Stage 2 (latent boiling at $100^\\circ\\text{C}$): $Q_L = m h_{fg} = (0.10\\text{ kg})(2{,}260\\text{ kJ/kg}) = 226.0\\text{ kJ}$. Summing both parts gives $Q_{\\text{total}} = 33.488 + 226.0 = 259.488\\text{ kJ}$, which rounds to $259.5\\text{ kJ}$. Notice that boiling alone consumes nearly seven times as much energy as heating the water up by $80^\\circ\\text{C}$."
            },
            {
              "label": "Two-Phase Wet Steam & Steam Quality (x)",
              "eq": "x = \\frac{m_{\\text{vapor}}}{m_{\\text{liquid}} + m_{\\text{vapor}}}, \\qquad h = h_f + x\\,h_{fg} = (1 - x)h_f + x\\,h_g",
              "vars": [
                [
                  "$x$",
                  "**steam quality** (also called dryness fraction), a dimensionless ratio from $0$ to $1$: **$x = 0$** is pure saturated liquid, **$x = 1$** is pure dry saturated vapor, and **$1 - x$** is the **moisture content** (liquid fraction)"
                ],
                [
                  "$m_{\\text{vapor}}, m_{\\text{liquid}}$",
                  "masses of vapor and liquid water inside the two-phase boiling mixture, in kilograms ($\\text{kg}$)"
                ],
                [
                  "$h_f, h_g$",
                  "specific enthalpy of **saturated liquid** ($h_f$, subscript $f$ for fluid) and **saturated vapor** ($h_g$, subscript $g$ for gas), in kilojoules per kilogram ($\\text{kJ/kg}$)"
                ],
                [
                  "$h_{fg}$",
                  "**latent heat of vaporization** at the given saturation pressure or temperature, defined as $h_{fg} = h_g - h_f$ (in $\\text{kJ/kg}$)"
                ]
              ],
              "steps": [
                "Verify whether the problem gives **steam quality ($x$)** or **moisture content ($1 - x$)**. If it gives moisture content (for example, $25\\%$ wet or $25\\%$ moisture), subtract from $1$ first to get quality ($x = 1 - 0.25 = 0.75$).",
                "Convert the quality percentage into a decimal between $0$ and $1$ before substituting into the mixture equation.",
                "Compute specific enthalpy with $h = h_f + x\\,h_{fg}$ when $h_f$ and $h_{fg}$ are given (or $h = (1 - x)h_f + x\\,h_g$ when $h_f$ and $h_g$ are given). Check that your result lands strictly between $h_f$ and $h_g$."
              ],
              "variations": [
                "**Same linear-blend rule for other steam-table properties:** Because a wet steam mixture is just a mass-weighted blend of saturated liquid and saturated vapor, the exact same formula computes specific volume ($v = v_f + x\\,v_{fg}$), specific internal energy ($u = u_f + x\\,u_{fg}$), and specific entropy ($s = s_f + x\\,s_{fg}$).",
                "**Finding quality $x$ from a known enthalpy:** Rearranging $h = h_f + x\\,h_{fg}$ gives $x = \\dfrac{h - h_f}{h_{fg}}$, which immediately tells you what fraction of the mixture has boiled into vapor—and if $h > h_g$, the steam is already **superheated** rather than wet.",
                "**Percentage sanity check:** At $x = 0.50$, the mixture sits halfway between $h_f$ and $h_g$; at $x = 0.75$, it sits three-quarters of the way from $h_f$ up toward $h_g$."
              ],
              "example": "A boiler produces wet steam with quality $x = 75\\%$ ($0.75$), where saturated liquid enthalpy is $h_f = 640\\text{ kJ/kg}$ and latent heat of vaporization is $h_{fg} = 2{,}108\\text{ kJ/kg}$. Adding the vapor portion $0.75 \\times 2{,}108 = 1{,}581\\text{ kJ/kg}$ to $h_f = 640\\text{ kJ/kg}$ gives $h = 640 + 1{,}581 =$ **`2,221 kJ/kg`**.",
              "trap": "Two common mistakes destroy wet-steam answers: (1) plugging **moisture content** ($1 - x$) directly into the slot meant for **quality** ($x$), and (2) calculating only $x\\,h_{fg}$ while **forgetting to add $h_f$** (the liquid enthalpy already stored before boiling begins)!",
              "problem": "Wet steam leaving a separator has a quality of **$x = 75\\%$** ($0.75$). At its operating pressure, steam tables list **$h_f = 640\\text{ kJ/kg}$** and **$h_{fg} = 2{,}108\\text{ kJ/kg}$**. Compute the specific enthalpy $h$ of the wet steam mixture.",
              "answer": "**$2{,}221\\text{ kJ/kg}$**.",
              "walkthrough": "We are given a two-phase wet steam mixture with quality $x = 75\\% = 0.75$ (meaning $75\\%$ of the mass is vapor and $1 - x = 25\\%$ is liquid droplets), saturated liquid enthalpy $h_f = 640\\text{ kJ/kg}$, and latent heat of vaporization $h_{fg} = 2{,}108\\text{ kJ/kg}$. Because $h_f$ and $h_{fg}$ are listed directly, apply $h = h_f + x\\,h_{fg}$. Step 1: Multiply the quality decimal by the latent heat to find the extra enthalpy carried by the vapor fraction: $x\\,h_{fg} = 0.75 \\times 2{,}108 = 1{,}581\\text{ kJ/kg}$. Step 2: Add the saturated liquid enthalpy $h_f$ so you include the energy of the entire kilogram of fluid: $h = 640 + 1{,}581 = 2{,}221\\text{ kJ/kg}$. Quick cross-check using the weighted-average form: $h_g = h_f + h_{fg} = 640 + 2{,}108 = 2{,}748\\text{ kJ/kg}$, so $(1 - 0.75)(640) + 0.75(2{,}748) = 160 + 2{,}061 = 2{,}221\\text{ kJ/kg}$, which matches exactly and sits logically three-quarters of the way between $h_f$ and $h_g$."
            },
            {
              "label": "Linear & Volume Thermal Expansion",
              "eq": "\\begin{aligned} \\Delta L &= \\alpha L \\Delta T \\\\ \\Delta V &= \\beta V \\Delta T, \\quad \\beta \\approx 3\\alpha \\end{aligned}",
              "vars": [
                [
                  "$\\Delta L, \\Delta V$",
                  "change in length (meters or millimeters) and change in volume (cubic meters or cubic centimeters)"
                ],
                [
                  "$L, V$",
                  "original length and original volume before the temperature changes"
                ],
                [
                  "$\\alpha, \\beta$",
                  "coefficients of linear and volumetric thermal expansion (in $1/^\\circ\\text{C}$); for uniform (isotropic) solids, $\\beta \\approx 3\\alpha$"
                ],
                [
                  "$\\Delta T$",
                  "temperature change ($T_2 - T_1$, identical in degrees Celsius and Kelvin)"
                ]
              ],
              "steps": [
                "Check whether the problem deals with a one-dimensional rod, rail, or bridge beam (linear coefficient $\\alpha$) or a three-dimensional block or liquid volume (volumetric coefficient $\\beta$).",
                "If a problem asks for volume expansion of a solid but only provides the linear coefficient $\\alpha$, multiply by $3$ to get $\\beta = 3\\alpha$. For surface-area expansion of a flat plate, use $2\\alpha$.",
                "Multiply $\\alpha L \\Delta T$ (or $\\beta V \\Delta T$), and convert meters to millimeters by multiplying by $1{,}000$ if the exam choices are in millimeters."
              ],
              "variations": [
                "**Heated hole in a metal plate:** When you heat a metal plate with a circular hole drilled through it, the hole expands by the exact same percentage as a solid disk of the same metal—so the hole gets **larger**, never smaller.",
                "**Liquid-in-glass thermometer rise:** If you ignore the small expansion of the glass tube, the liquid column climbs by $\\Delta h = \\Delta V / A_{\\text{tube}} = \\beta V_0 \\Delta T / A_{\\text{tube}}$.",
                "**Apparent overflow from a heated container:** Because the solid flask expands along with the liquid inside it, the net visible (apparent) volume expansion uses $\\beta_{\\text{apparent}} = \\beta_{\\text{liquid}} - \\beta_{\\text{container}}$."
              ],
              "example": "A $30.0\\text{ m}$ steel bridge beam ($\\alpha = 1.2 \\times 10^{-5}/^\\circ\\text{C}$) warms from $15^\\circ\\text{C}$ to $35^\\circ\\text{C}$, a rise of $\\Delta T = 20^\\circ\\text{C}$. Multiplying $30.0 \\times 20 = 600$ and then $600 \\times 1.2 \\times 10^{-5} = 0.0072\\text{ m}$ converts cleanly to **`7.2 mm`**.",
              "trap": "Do not confuse linear expansion ($\\alpha$), area expansion ($2\\alpha$), and volume expansion ($3\\alpha$), and remember that heating a metal ring or plate makes any interior hole **expand** outward rather than shrink inward.",
              "problem": "A **$30.0\\text{ m}$** steel bridge girder ($\\alpha = 1.2 \\times 10^{-5}/^\\circ\\text{C}$) warms from **$15^\\circ\\text{C}$** to **$35^\\circ\\text{C}$**. Find its free thermal expansion $\\Delta L$.",
              "answer": "**$7.2\\text{ mm}$**.",
              "walkthrough": "We are given the original girder length $L = 30.0\\text{ m}$, linear thermal expansion coefficient $\\alpha = 1.2 \\times 10^{-5}/^\\circ\\text{C}$, initial temperature $T_1 = 15^\\circ\\text{C}$, and final temperature $T_2 = 35^\\circ\\text{C}$. Because the steel girder expands freely along its length, we use the linear thermal expansion formula $\\Delta L = \\alpha L \\Delta T$. First find the temperature rise: $\\Delta T = 35^\\circ\\text{C} - 15^\\circ\\text{C} = 20^\\circ\\text{C}$. Next substitute all three values: $\\Delta L = (1.2 \\times 10^{-5}/^\\circ\\text{C})(30.0\\text{ m})(20^\\circ\\text{C})$. Multiplying the length and temperature change first gives $30.0 \\times 20 = 600\\text{ m}\\cdot^\\circ\\text{C}$, and then $1.2 \\times 10^{-5} \\times 600 = 0.0072\\text{ m}$. Converting meters to millimeters by multiplying by $1{,}000$ gives $0.0072 \\times 1{,}000 = 7.2\\text{ mm}$, which is why real highway bridges leave expansion joints between spans."
            },
            {
              "label": "Ideal Gas Specific Heats ($c_p$, $c_v$, $R$, $k$)",
              "eq": "\\begin{aligned} c_p - c_v &= R, \\quad k = \\frac{c_p}{c_v} \\\\ \\Delta U &= m c_v \\Delta T, \\quad \\Delta H = m c_p \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$c_p, c_v$",
                  "specific heats at constant pressure and constant volume, in $\\text{kJ/(kg}\\cdot\\text{K)}$; for every real or ideal gas, $c_p$ is always larger than $c_v$"
                ],
                [
                  "$R$",
                  "specific gas constant, equal to universal gas constant divided by molar mass ($R = R_u / M$); for dry air, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$"
                ],
                [
                  "$k$ (or $\\gamma$)",
                  "specific heat ratio $c_p / c_v$: approximately **$1.67$** for monatomic gases (helium, argon) and **$1.40$** for diatomic gases (air, oxygen, nitrogen)"
                ],
                [
                  "$\\Delta U, \\Delta H$",
                  "changes in internal energy and enthalpy, valid for **every** ideal-gas process regardless of path"
                ]
              ],
              "steps": [
                "When a problem gives only the specific gas constant $R$ and ratio $k$, combine $c_p - c_v = R$ with $c_p = k c_v$ to compute $c_v = \\dfrac{R}{k - 1}$ and $c_p = \\dfrac{k R}{k - 1}$.",
                "Apply the golden ideal-gas rule: $\\Delta U = m c_v \\Delta T$ and $\\Delta H = m c_p \\Delta T$ depend solely on temperature and hold true for **every** ideal-gas process (isobaric, isochoric, isothermal, adiabatic, or polytropic).",
                "When working on a molar basis instead of a mass basis, replace $R$ with the universal gas constant $R_u = 8.314\\text{ J/(mol}\\cdot\\text{K)}$ so $\\bar{c}_p - \\bar{c}_v = R_u$."
              ],
              "variations": [
                "**Same heat added, different temperature rise:** Putting the same amount of heat $Q$ into a gas at constant **volume** produces a larger temperature jump than at constant **pressure**, because $c_v < c_p$ and none of the constant-volume heat is spent pushing a piston.",
                "**Dry air benchmark values to memorize:** Keep $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_v \\approx 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_p \\approx 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, and $k = 1.40$ at your fingertips.",
                "**Ideal-gas equation of state check:** Connect pressure, volume, mass, and absolute temperature via $P v = R T$ or $P V = m R T$ (using kilopascals for $P$, cubic meters for $V$, and Kelvin for $T$ so $P V$ lands cleanly in kilojoules)."
              ],
              "example": "For dry air with $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$ and $k = 1.40$, first compute $k - 1 = 0.40$. Dividing $0.287 / 0.40$ yields $c_v =$ **`0.7175 kJ/(kg·K)`**, and multiplying by $k = 1.40$ gives $c_p = 1.40(0.7175) =$ **`1.0045 kJ/(kg·K)`** (and subtracting confirms $1.0045 - 0.7175 = 0.287 = R$).",
              "trap": "Students often think $\\Delta U = m c_v \\Delta T$ only works during a constant-volume process. For an ideal gas, internal energy depends only on temperature, so $\\Delta U = m c_v \\Delta T$ holds for **every** process—even a constant-pressure or polytropic expansion.",
              "problem": "Dry air has gas constant **$R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$** and specific heat ratio **$k = 1.40$**. Compute $c_v$ and $c_p$.",
              "answer": "**$c_v = 0.7175\\text{ kJ/(kg}\\cdot\\text{K)}$** and **$c_p = 1.0045\\text{ kJ/(kg}\\cdot\\text{K)}$**.",
              "walkthrough": "We are given the specific gas constant of dry air, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, and its specific heat ratio, $k = c_p / c_v = 1.40$. Substituting $c_p = k c_v$ into Mayer's relation $c_p - c_v = R$ gives $(k - 1) c_v = R$, so $c_v = R / (k - 1)$. First evaluate the denominator: $k - 1 = 1.40 - 1 = 0.40$. Next divide $R$ by $0.40$: $c_v = 0.287 / 0.40 = 0.7175\\text{ kJ/(kg}\\cdot\\text{K)}$. Now find $c_p$ by multiplying by $k$: $c_p = k c_v = 1.40 \\times 0.7175 = 1.0045\\text{ kJ/(kg}\\cdot\\text{K)}$. As a fast self-check, subtract the two values: $c_p - c_v = 1.0045 - 0.7175 = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, matching $R$ exactly and confirming $c_p > c_v$."
            }
          ]
        }
      ]
    },
    {
      "id": "ideal-gas-processes",
      "heading": "2. All 5 Ideal Gas Processes & Entropy Change",
      "lead": "Every ideal-gas process belongs to one unified family, $P V^n = C$, where changing the exponent $n$ tilts the pressure-volume curve. Learn the curve shape, work equation, and heat equation for all five processes alongside entropy bookkeeping.",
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
              "Constant pressure ($n = 0$)",
              "Horizontal straight line",
              "$P(V_2 - V_1)$",
              "$\\Delta H = m c_p \\Delta T$"
            ],
            [
              "**Isochoric**",
              "Constant volume ($n = \\infty$)",
              "Vertical straight line",
              "$0$ (walls do not move)",
              "$\\Delta U = m c_v \\Delta T$"
            ],
            [
              "**Isothermal**",
              "Constant temperature ($n = 1$)",
              "Rectangular hyperbola ($PV = C$)",
              "$P_1 V_1 \\ln(V_2/V_1)$",
              "$Q = W$ (since $\\Delta U = 0$)"
            ],
            [
              "**Isentropic**",
              "Constant entropy ($n = k$)",
              "Steeper curve than isotherm ($PV^k = C$)",
              "$(P_1 V_1 - P_2 V_2)/(k-1)$",
              "$0$ (reversible and adiabatic)"
            ],
            [
              "**Polytropic**",
              "General path $PV^n = C$ (any $n$)",
              "General smooth power curve",
              "$(P_1 V_1 - P_2 V_2)/(n-1)$",
              "$m c_n \\Delta T = \\Delta U + W$"
            ]
          ],
          "problem": "**Decision Pair (Adiabatic versus Isentropic):** A high-pressure gas passes adiabatically ($Q = 0$) through a throttling expansion valve with zero shaft work. Is this process **isentropic** ($\\Delta S = 0$)?",
          "answer": "**No**—throttling is **isenthalpic** ($h_1 = h_2$) and **irreversible**, so entropy **increases** ($\\Delta S > 0$). Only a **reversible** adiabatic process is isentropic.",
          "walkthrough": "It is easy to confuse **adiabatic** with **isentropic**, so check both requirements separately. An adiabatic process simply means no heat crosses the system boundary ($Q = 0$). To be **isentropic** (constant entropy, $\\Delta S = 0$), a process with $Q = 0$ must **also** be completely **reversible**—meaning zero friction, zero turbulent mixing, and zero sudden pressure drop. Forcing gas through a narrow throttling valve is strongly irreversible because fluid friction and sudden expansion destroy mechanical availability even when the valve is perfectly insulated. Therefore, throttling conserves enthalpy ($h_1 = h_2$, making it isenthalpic) while generating positive entropy ($\\Delta S > 0$), so it is adiabatic but never isentropic."
        },
        {
          "type": "concept",
          "title": "The 5 Ideal Gas Processes (One Card Each) & Entropy",
          "body": "A great way to keep all five ideal-gas processes straight is to picture **closed-system boundary work ($W$)** as the **shaded area underneath the curve on a pressure-volume ($P$–$V$) diagram**. A vertical constant-volume line encloses zero area underneath it, so its work is instantly zero ($W = 0$). A horizontal constant-pressure line encloses a plain rectangle of height $P$ and width $\\Delta V$, giving $W = P \\Delta V$. Curving downward at constant temperature ($P V = C$) produces a smooth rectangular hyperbola, while an insulated isentropic expansion ($P V^k = C$) drops more steeply because the gas also cools as it pushes the piston outward.",
          "diagram": {
            "id": "thermo-pv-processes",
            "caption": "Four benchmark curves of the polytropic family ($P V^n = C$) radiate from state 1 on a pressure-volume ($P$–$V$) graph—horizontal isobaric ($n = 0$), hyperbolic isothermal ($n = 1$), steeper isentropic/adiabatic ($n = k$), and vertical isochoric ($n = \\infty$)—where the shaded area under a curve equals closed-system boundary work."
          },
          "formulas": [
            {
              "label": "Process 1: Isobaric (Constant Pressure, $n = 0$)",
              "eq": "\\begin{aligned} \\frac{V_1}{T_1} &= \\frac{V_2}{T_2}, \\quad W = P(V_2 - V_1) \\\\ Q &= \\Delta H = m c_p \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$P$",
                  "constant absolute pressure in kilopascals ($\\text{kPa}$); multiplying kilopascals by cubic meters ($\\text{kPa} \\times \\text{m}^3$) yields **kilojoules ($\\text{kJ}$)** directly"
                ],
                [
                  "$V_1, V_2$",
                  "starting and ending gas volumes in cubic meters ($\\text{m}^3$)"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures in Kelvin ($\\text{K}$)"
                ],
                [
                  "$W, Q$",
                  "closed-system boundary work and total heat transferred in kilojoules ($\\text{kJ}$)"
                ]
              ],
              "steps": [
                "Look for exam cue phrases such as 'constant pressure', 'frictionless weighted piston', 'piston free to slide against atmospheric pressure', or 'Charles's law'.",
                "Use Charles's law, $V_1 / T_1 = V_2 / T_2$, with temperatures strictly in **Kelvin**, to solve for any missing volume or final temperature.",
                "Compute boundary work with $W = P(V_2 - V_1)$ (or $W = m R (T_2 - T_1)$) and heat transfer with $Q = m c_p (T_2 - T_1)$."
              ],
              "variations": [
                "**Using mass and temperature instead of volume:** Substituting the ideal-gas law $P V = m R T$ turns boundary work into $W = m R (T_2 - T_1)$, which saves time when volumes are not listed.",
                "**Fraction of heat converted into work:** Dividing $W = m R \\Delta T$ by $Q = m c_p \\Delta T$ gives $W / Q = R / c_p = (k - 1) / k$. For dry air ($k = 1.40$), about $28.6\\%$ of the added heat becomes expansion work while $71.4\\%$ raises internal energy.",
                "**Entropy change at constant pressure:** Use $\\Delta S = m c_p \\ln(T_2 / T_1) = m c_p \\ln(V_2 / V_1)$ with absolute temperatures."
              ],
              "example": "Suppose gas inside a weighted piston at constant pressure $P = 200\\text{ kPa}$ expands from $V_1 = 0.10\\text{ m}^3$ to $V_2 = 0.35\\text{ m}^3$. The volume increase is $0.35 - 0.10 = 0.25\\text{ m}^3$, so the boundary work done by the gas is $W = (200\\text{ kPa})(0.25\\text{ m}^3) =$ **`50.0 kJ`**.",
              "trap": "Do not confuse isobaric heat $Q = m c_p \\Delta T$ with internal energy change $\\Delta U = m c_v \\Delta T$. At constant pressure, the gas uses $c_p$ for total heat because part of the incoming heat pays for outward expansion work.",
              "problem": "Gas inside a piston expands at constant pressure **$P = 200\\text{ kPa}$** from **$0.10\\text{ m}^3$** to **$0.35\\text{ m}^3$**. Compute boundary work $W$.",
              "answer": "**$50.0\\text{ kJ}$**.",
              "walkthrough": "We are given constant pressure $P = 200\\text{ kPa}$, initial volume $V_1 = 0.10\\text{ m}^3$, and final volume $V_2 = 0.35\\text{ m}^3$. Because pressure stays fixed while the piston moves, this is an **isobaric** closed-system process, where boundary work equals the rectangular area under the horizontal line on a pressure-volume graph: $W = P(V_2 - V_1)$. First compute the volume change: $\\Delta V = 0.35\\text{ m}^3 - 0.10\\text{ m}^3 = 0.25\\text{ m}^3$. Next multiply by the constant pressure: $W = (200\\text{ kPa})(0.25\\text{ m}^3) = 50.0\\text{ kJ}$. Check both units and sign: $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kN/m}^2 \\cdot \\text{m}^3 = 1\\text{ kN}\\cdot\\text{m} = 1\\text{ kJ}$, and $W$ is positive because the gas expanded and pushed the piston outward."
            },
            {
              "label": "Process 2: Isochoric / Isometric (Constant Volume, $n = \\infty$)",
              "eq": "\\begin{aligned} \\frac{P_1}{T_1} &= \\frac{P_2}{T_2}, \\quad W = 0 \\\\ Q &= \\Delta U = m c_v \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$P_1, P_2$",
                  "starting and ending **absolute** pressures, in kilopascals absolute ($\\text{kPa}$) or pounds per square inch absolute ($\\text{psia}$)"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures, in Kelvin ($\\text{K}$) or degrees Rankine ($^\\circ\\text{R}$)"
                ],
                [
                  "$W$",
                  "closed-system boundary work, which is always **$0$** because rigid tank walls cannot move"
                ],
                [
                  "$Q, \\Delta U$",
                  "heat added goes $100\\%$ into raising internal energy, calculated with $m c_v \\Delta T$"
                ]
              ],
              "steps": [
                "Watch for cue words indicating fixed volume: 'rigid tank', 'sealed steel vessel', 'isochoric', 'isovolumetric', or 'isometric'.",
                "Write down $W = 0$ right away, which reduces the closed-system First Law directly to $Q = \\Delta U = m c_v (T_2 - T_1)$.",
                "When solving for pressure or temperature changes, apply Gay-Lussac's law $P_1 / T_1 = P_2 / T_2$ using **absolute** pressures and **absolute** temperatures."
              ],
              "variations": [
                "**Gauge-pressure conversion trap:** If a rigid-tank problem gives pounds per square inch gauge ($\\text{psig}$), add $14.7\\text{ psi}$ to convert to pounds per square inch absolute ($\\text{psia}$) before using $P_1 / T_1 = P_2 / T_2$, and subtract $14.7\\text{ psi}$ back at the end if the question asks for gauge pressure.",
                "**Entropy change at constant volume:** Use $\\Delta S = m c_v \\ln(T_2 / T_1) = m c_v \\ln(P_2 / P_1)$ with absolute temperatures or absolute pressures.",
                "**Appearance on a pressure-volume graph:** A constant-volume process traces a vertical straight line, leaving zero area beneath the curve and confirming $W = 0$."
              ],
              "example": "Heating $2.0\\text{ kg}$ of air ($c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$) inside a rigid tank by $\\Delta T = 100\\text{ K}$ produces zero boundary work ($W =$ **`0 kJ`**) because the volume cannot change. All heat raises internal energy: $Q = \\Delta U = 2.0(0.718)(100) =$ **`143.6 kJ`**.",
              "trap": "Never plug gauge pressure (such as $\\text{psig}$ or $\\text{kPa}$ gauge) or relative temperature ($^\\circ\\text{C}$ or $^\\circ\\text{F}$) into $P_1 / T_1 = P_2 / T_2$. Always convert both pressure and temperature to absolute values first.",
              "problem": "Heating **$2.0\\text{ kg}$** of air ($c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$) inside a rigid sealed tank by **$\\Delta T = 100\\text{ K}$** produces what work $W$ and requires what heat $Q$?",
              "answer": "**$W = 0\\text{ kJ}$** and **$Q = 143.6\\text{ kJ}$**.",
              "walkthrough": "We are given air mass $m = 2.0\\text{ kg}$, constant-volume specific heat $c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$, and temperature increase $\\Delta T = 100\\text{ K}$ inside a rigid sealed tank. Because rigid walls cannot expand or contract, the volume change is zero ($dV = 0$), which immediately makes boundary work $W = 0\\text{ kJ}$. Substituting $W = 0$ into the closed-system First Law ($\\Delta U = Q - W$) shows that all incoming heat goes purely into internal energy: $Q = \\Delta U = m c_v \\Delta T$. Substituting the given numbers gives $Q = (2.0\\text{ kg})(0.718\\text{ kJ/(kg}\\cdot\\text{K)})(100\\text{ K})$. Multiplying $2.0 \\times 100 = 200$ first, then $200 \\times 0.718 = 143.6\\text{ kJ}$. Checking units confirms that kilograms and Kelvin cancel cleanly, leaving kilojoules."
            },
            {
              "label": "Process 3: Isothermal (Constant Temperature, $n = 1$)",
              "eq": "\\begin{aligned} P_1 V_1 &= P_2 V_2, \\quad \\Delta U = 0 \\\\ Q &= W = P_1 V_1 \\ln\\!\\left(\\frac{V_2}{V_1}\\right) \\end{aligned}",
              "vars": [
                [
                  "$P_1 V_1$",
                  "initial pressure multiplied by initial volume (equal to $m R T$, directly in kilojoules when pressure is in kilopascals, $\\text{kPa}$, and volume is in cubic meters, $\\text{m}^3$)"
                ],
                [
                  "$V_2 / V_1$",
                  "volume expansion ratio, which equals the inverted pressure ratio $P_1 / P_2$ by Boyle's law"
                ],
                [
                  "$\\Delta U, \\Delta H$",
                  "internal energy change and enthalpy change; both equal **$0$** for an ideal gas because $\\Delta T = 0$"
                ],
                [
                  "$Q, W$",
                  "heat absorbed equals work delivered; always use the natural logarithm **`ln`**, never base-10 `log`"
                ]
              ],
              "steps": [
                "Verify that temperature remains constant for an ideal gas; that immediately locks in $\\Delta U = 0$, $\\Delta H = 0$, and $Q = W$.",
                "Apply Boyle's law ($P_1 V_1 = P_2 V_2$) if needed to find the missing volume or pressure ratio.",
                "Calculate boundary work and heat using $W = Q = P_1 V_1 \\ln(V_2 / V_1)$ (or $m R T \\ln(P_1 / P_2)$), making sure to press the natural logarithm key `ln`."
              ],
              "variations": [
                "**Using pressures instead of volumes:** Because $V_2 / V_1 = P_1 / P_2$, you can write $W = P_1 V_1 \\ln(P_1 / P_2)$. Watch the flip carefully: initial pressure $P_1$ sits on top.",
                "**Shape on a pressure-volume graph:** Because $P V = \\text{constant}$, an isothermal process traces a smooth rectangular **hyperbola**—a classic conceptual board question.",
                "**Entropy change at constant temperature:** Since temperature never shifts, entropy change is simply heat divided by absolute temperature: $\\Delta S = Q / T = m R \\ln(V_2 / V_1)$."
              ],
              "example": "An ideal gas starting at $P_1 = 400\\text{ kPa}$ and $V_1 = 0.20\\text{ m}^3$ expands isothermally to $V_2 = 0.40\\text{ m}^3$. Here $P_1 V_1 = 80\\text{ kJ}$ and $V_2 / V_1 = 2$, so $W = Q = 80 \\ln(2) = 80(0.69315) =$ **`55.45 kJ`**, while $\\Delta U =$ **`0 kJ`**.",
              "trap": "Never press base-10 `log` instead of natural logarithm `ln`—doing so shrinks your answer by a factor of $2.303$. Also check the sign: expansion ($V_2 > V_1$) gives positive work, whereas compression ($V_2 < V_1$) gives negative work because $\\ln(V_2/V_1) < 0$.",
              "problem": "An ideal gas at **$P_1 = 400\\text{ kPa}$**, **$V_1 = 0.20\\text{ m}^3$** expands **isothermally** to **$V_2 = 0.40\\text{ m}^3$**. Find $W$, $Q$, and $\\Delta U$.",
              "answer": "**$W = Q = 55.45\\text{ kJ}$** and **$\\Delta U = 0\\text{ kJ}$**.",
              "walkthrough": "We are given initial pressure $P_1 = 400\\text{ kPa}$, initial volume $V_1 = 0.20\\text{ m}^3$, and final volume $V_2 = 0.40\\text{ m}^3$ for an isothermal (constant-temperature) expansion of an ideal gas. Because temperature does not change ($\\Delta T = 0$), internal energy stays constant: $\\Delta U = m c_v \\Delta T = 0\\text{ kJ}$. By the closed-system First Law ($\\Delta U = Q - W$), setting $\\Delta U = 0$ immediately tells us that $Q = W$. Now evaluate the isothermal boundary work formula $W = P_1 V_1 \\ln(V_2 / V_1)$. First compute the pre-factor: $P_1 V_1 = (400\\text{ kPa})(0.20\\text{ m}^3) = 80.0\\text{ kJ}$. Next evaluate the volume ratio $V_2 / V_1 = 0.40 / 0.20 = 2.0$, and take its natural logarithm: $\\ln(2.0) = 0.69315$. Multiplying gives $W = Q = 80.0 \\times 0.69315 = 55.45\\text{ kJ}$. Notice this is smaller than constant-pressure work ($400 \\times 0.20 = 80\\text{ kJ}$), which makes sense because pressure drops as the gas expands."
            },
            {
              "label": "Process 4: Isentropic / Reversible Adiabatic ($n = k$)",
              "eq": "\\begin{aligned} P_1 V_1^k &= P_2 V_2^k, \\quad Q = 0 \\\\ \\frac{T_2}{T_1} &= \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{V_1}{V_2}\\right)^{k-1} \\end{aligned}",
              "vars": [
                [
                  "$k$",
                  "specific heat ratio $c_p / c_v$ ($1.40$ for air and diatomic gases; $1.67$ for monatomic gases)"
                ],
                [
                  "$Q, \\Delta S$",
                  "heat transfer and entropy change; both equal **$0$** because the process is both adiabatic (insulated) and reversible"
                ],
                [
                  "$P_1, P_2, V_1, V_2$",
                  "starting and ending absolute pressures and volumes"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures in Kelvin ($\\text{K}$) or degrees Rankine ($^\\circ\\text{R}$)"
                ]
              ],
              "steps": [
                "Spot exam cue phrases like 'isentropic', 'reversible adiabatic', or 'fast frictionless insulated compression or expansion'.",
                "Write down $Q = 0$ and $\\Delta S = 0$ immediately, which forces closed-system work to equal the drop in internal energy: $W = -\\Delta U = -m c_v (T_2 - T_1)$.",
                "Pick the exact power relation that connects the property pair you have ($P$ and $V$, $T$ and $P$, or $T$ and $V$), keeping all temperatures and pressures in absolute units."
              ],
              "variations": [
                "**Closed-system adiabatic work:** Written in terms of pressure and volume, $W = \\dfrac{P_1 V_1 - P_2 V_2}{k - 1} = \\dfrac{m R (T_1 - T_2)}{k - 1} = -\\Delta U$.",
                "**Steeper slope than an isotherm:** On a pressure-volume diagram, an isentropic curve drops **more steeply** than an isothermal curve through the same point because $k > 1$.",
                "**Open steady-flow compressor or turbine:** Ideal reversible adiabatic shaft work carries an extra factor of $k$: $w_s = \\dfrac{k}{k - 1} R (T_1 - T_2) = h_1 - h_2$."
              ],
              "example": "Air ($k = 1.40$) at $T_1 = 300\\text{ K}$ is compressed isentropically across a pressure ratio $P_2 / P_1 = 8$. The exponent is $(1.40 - 1) / 1.40 = 0.40 / 1.40 \\approx 0.28571$, and $8^{0.28571} = 1.81145$, giving final temperature $T_2 = 300 \\times 1.81145 =$ **`543.43 K`**.",
              "trap": "Never swap the exponents or flip the volume ratio. The exponent $(k - 1) / k$ pairs with **$P_2 / P_1$**, whereas $(k - 1)$ alone pairs with **$V_1 / V_2$** (with the starting volume $V_1$ on top).",
              "problem": "Air ($k = 1.4$) at **$T_1 = 300\\text{ K}$** is compressed **isentropically** across a pressure ratio **$P_2/P_1 = 8$**. Find final temperature $T_2$.",
              "answer": "**$543.4\\text{ K}$**.",
              "walkthrough": "We are given dry air with specific heat ratio $k = 1.4$, starting absolute temperature $T_1 = 300\\text{ K}$ (already in Kelvin, so no temperature conversion is needed), and compression pressure ratio $P_2 / P_1 = 8$. Because the compression is isentropic (reversible and adiabatic), temperature and pressure are linked by $T_2 = T_1 (P_2 / P_1)^{(k-1)/k}$. First compute the exponent explicitly: $(k - 1) / k = (1.4 - 1) / 1.4 = 0.4 / 1.4 = 2/7 \\approx 0.285714$. Next raise the pressure ratio $8$ to that exponent: $8^{2/7} = 1.81145$. Finally multiply by the initial temperature: $T_2 = (300\\text{ K})(1.81145) = 543.43\\text{ K}$, which rounds to $543.4\\text{ K}$. Sanity check: compressing air rapidly without cooling always heats it substantially, so climbing from $300\\text{ K}$ to $543.4\\text{ K}$ is physically spot-on."
            },
            {
              "label": "Process 5: Polytropic Process ($PV^n = C$)",
              "eq": "\\begin{aligned} W &= \\frac{P_1 V_1 - P_2 V_2}{n - 1} \\\\ c_n &= c_v\\left(\\frac{k - n}{1 - n}\\right) \\end{aligned}",
              "vars": [
                [
                  "$n$",
                  "polytropic exponent, unifying all special processes ($n = 0$ isobaric, $n = 1$ isothermal, $n = k$ isentropic, $n = \\infty$ isochoric)"
                ],
                [
                  "$W$",
                  "closed-system boundary work in kilojoules ($\\text{kJ}$), using pressure in kilopascals ($\\text{kPa}$) and volume in cubic meters ($\\text{m}^3$), also equal to $m R (T_1 - T_2) / (n - 1)$ for any $n \\ne 1$"
                ],
                [
                  "$c_n$",
                  "polytropic specific heat used directly in $Q = m c_n (T_2 - T_1)$"
                ]
              ],
              "steps": [
                "Use the exact same state equations as an isentropic process—$P_1 V_1^n = P_2 V_2^n$ and $T_2 / T_1 = (P_2 / P_1)^{(n-1)/n} = (V_1 / V_2)^{n-1}$—simply replacing $k$ with $n$.",
                "Calculate closed-system boundary work with $W = (P_1 V_1 - P_2 V_2) / (n - 1)$ (remembering that $n = 1$ switches to the isothermal natural-log formula instead).",
                "Find heat transfer either by applying the closed-system First Law $Q = \\Delta U + W$ (the safest habit) or by using $Q = m c_n \\Delta T$."
              ],
              "variations": [
                "**Fast heat-to-work shortcut:** For any ideal-gas polytropic process, heat and work are proportional via $Q = W \\left(\\dfrac{k - n}{k - 1}\\right)$.",
                "**Real industrial air compressors:** Water-cooled compressors run polytropically with $1 < n < k$ (typically $n \\approx 1.25$ to $1.35$) because shedding heat during compression keeps the gas cooler and lowers required shaft work compared with adiabatic compression.",
                "**Open steady-flow polytropic shaft work:** Multiply the closed-system work formula by $n$ to obtain $W_{\\text{sf}} = \\dfrac{n}{n - 1}(P_1 V_1 - P_2 V_2)$."
              ],
              "example": "Gas starting at $P_1 = 100\\text{ kPa}$ and $V_1 = 0.50\\text{ m}^3$ is compressed polytropically ($n = 1.3$) to $V_2 = 0.20\\text{ m}^3$. The volume ratio is $0.50 / 0.20 = 2.5$, giving $P_2 = 100(2.5)^{1.3} = 329.10\\text{ kPa}$. Plugging into the work formula gives $W = [50.00 - 65.82] / 0.30 =$ **`-52.73 kJ`**, where the minus sign confirms work is done on the gas.",
              "trap": "Never plug $n = 1$ into $(P_1 V_1 - P_2 V_2) / (n - 1)$—you would divide by zero! Whenever $n = 1$, the process is isothermal and you must use $W = P_1 V_1 \\ln(V_2 / V_1)$.",
              "problem": "A gas at **$P_1 = 100\\text{ kPa}$**, **$V_1 = 0.50\\text{ m}^3$** is compressed polytropically ($n = 1.3$) to **$V_2 = 0.20\\text{ m}^3$**. Find $P_2$ and closed-system work $W$.",
              "answer": "**$P_2 = 329.1\\text{ kPa}$**; **$W = -52.7\\text{ kJ}$** (work done ON gas).",
              "walkthrough": "We are given $P_1 = 100\\text{ kPa}$, $V_1 = 0.50\\text{ m}^3$, final volume $V_2 = 0.20\\text{ m}^3$, and polytropic exponent $n = 1.3$. First find final pressure $P_2$ from $P_1 V_1^n = P_2 V_2^n$, rearranged to $P_2 = P_1 (V_1 / V_2)^n$. The volume ratio is $V_1 / V_2 = 0.50 / 0.20 = 2.5$, and raising it to the $1.3$ power gives $2.5^{1.3} = 3.29096$. Multiplying by $100\\text{ kPa}$ yields $P_2 = 329.10\\text{ kPa}$ (or $329.1\\text{ kPa}$). Next compute closed-system work using $W = (P_1 V_1 - P_2 V_2) / (n - 1)$. Evaluate each product separately: $P_1 V_1 = (100\\text{ kPa})(0.50\\text{ m}^3) = 50.00\\text{ kJ}$, and $P_2 V_2 = (329.096\\text{ kPa})(0.20\\text{ m}^3) = 65.82\\text{ kJ}$. Subtracting gives $50.00 - 65.82 = -15.82\\text{ kJ}$, and dividing by $n - 1 = 1.3 - 1 = 0.30$ yields $W = -15.82 / 0.30 = -52.73\\text{ kJ}$ (rounding to $-52.7\\text{ kJ}$). The negative sign confirms work is put into the gas during compression."
            },
            {
              "label": "Entropy Change ($\\Delta S$) — Phase Change, Heating & Ideal Gas",
              "eq": "\\begin{aligned} \\Delta S_{\\text{phase}} &= \\frac{m L}{T} \\\\ \\Delta S_{\\text{heat}} &= m c \\ln\\!\\left(\\frac{T_2}{T_1}\\right) \\end{aligned}",
              "vars": [
                [
                  "$\\Delta S$",
                  "change in entropy (a thermodynamic measure of energy dispersal and molecular disorder), in joules per kelvin ($\\text{J/K}$) or kilojoules per kelvin ($\\text{kJ/K}$)"
                ],
                [
                  "$m, c, L$",
                  "mass in kilograms ($\\text{kg}$), constant specific heat in $\\text{kJ/(kg}\\cdot\\text{K)}$, and latent heat in $\\text{kJ/kg}$"
                ],
                [
                  "$T, T_1, T_2$",
                  "**absolute** temperatures strictly in **Kelvin** (never degrees Celsius)"
                ]
              ],
              "steps": [
                "Convert every temperature in the problem to **Kelvin** by adding $273.15$ (or $273$ when an exam explicitly uses rounded Kelvin values).",
                "For melting, freezing, boiling, or condensing at constant temperature, divide the latent heat transfer $Q = m L$ by that constant Kelvin temperature $T$ (positive when absorbing heat, negative when rejecting heat).",
                "For warming or cooling a solid or liquid with constant specific heat $c$, evaluate $\\Delta S = m c \\ln(T_2 / T_1)$ using the natural logarithm `ln`."
              ],
              "variations": [
                "**General ideal-gas entropy change:** When both temperature and volume (or pressure) shift, use $\\Delta S = m c_v \\ln(T_2 / T_1) + m R \\ln(V_2 / V_1)$ or the equivalent form $\\Delta S = m c_p \\ln(T_2 / T_1) - m R \\ln(P_2 / P_1)$.",
                "**Second Law for the entire universe:** Total entropy change satisfies $\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$. It equals zero only for an idealized reversible process and is strictly positive for every real process.",
                "**Area on a temperature-entropy ($T$–$S$) diagram:** Just as the area under a pressure-volume curve gives boundary work $W$, the area under a reversible temperature-entropy curve equals heat transferred $Q$."
              ],
              "example": "Warming $1.0\\text{ kg}$ of liquid water ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$) from its freezing point ($273.15\\text{ K}$) to its boiling point ($373.15\\text{ K}$) gives a Kelvin ratio of $373.15 / 273.15 = 1.3661$, whose natural logarithm is $0.31196$. Multiplying by $4.186$ produces $\\Delta S =$ **`1.31 kJ/K`**.",
              "trap": "Plugging $0^\\circ\\text{C}$ and $100^\\circ\\text{C}$ directly into $\\ln(T_2 / T_1)$ tries to divide by zero and blows up immediately. Always convert every temperature into **Kelvin** before taking a ratio or dividing by $T$.",
              "problem": "Compute the entropy increase $\\Delta S$ when **$1.0\\text{ kg}$** of liquid water ($c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$) warms from **$0^\\circ\\text{C}$** to **$100^\\circ\\text{C}$**.",
              "answer": "**$1.31\\text{ kJ/K}$**.",
              "walkthrough": "We are given mass $m = 1.0\\text{ kg}$ of liquid water with constant specific heat $c = 4.186\\text{ kJ/(kg}\\cdot\\text{K)}$, warming from $T_1 = 0^\\circ\\text{C}$ to $T_2 = 100^\\circ\\text{C}$ without boiling. Because entropy ratios require absolute temperatures, convert both values to Kelvin first: $T_1 = 0 + 273.15 = 273.15\\text{ K}$ and $T_2 = 100 + 273.15 = 373.15\\text{ K}$. Next apply the incompressible-liquid heating entropy formula $\\Delta S = m c \\ln(T_2 / T_1)$. Compute the temperature ratio first: $373.15 / 273.15 = 1.36610$. Take its natural logarithm: $\\ln(1.36610) = 0.31196$. Finally multiply by $m c$: $\\Delta S = (1.0\\text{ kg})(4.186\\text{ kJ/(kg}\\cdot\\text{K)})(0.31196) = 1.3059\\text{ kJ/K}$, which rounds cleanly to $1.31\\text{ kJ/K}$. Because heat enters the water, $\\Delta S$ is positive as expected."
            }
          ]
        }
      ]
    },
    {
      "id": "cycles-heat-transfer",
      "heading": "3. Heat Engines, Carnot Limits, Power Cycles & Heat Transfer",
      "lead": "Explore how efficiently power plants turn heat into shaft work, how air conditioners and heat pumps move heat uphill against temperature, and how fast thermal energy leaks by conduction, convection, and radiation.",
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
              "Spark-ignition gasoline automobile engine",
              "Constant-volume heat addition and constant-volume heat rejection",
              "Ideal efficiency increases with compression ratio $r = V_1 / V_2$."
            ],
            [
              "**Diesel**",
              "Compression-ignition diesel truck or backup generator engine",
              "Constant-pressure heat addition and constant-volume heat rejection",
              "Depends on both compression ratio $r$ and cutoff ratio $r_c$; at the same $r$, $\\eta_{\\text{Otto}} > \\eta_{\\text{Diesel}}$."
            ],
            [
              "**Brayton**",
              "Gas-turbine power plant or aircraft jet engine",
              "Constant-pressure heat addition and constant-pressure heat rejection",
              "Ideal efficiency increases with compressor pressure ratio $r_p = P_2 / P_1$."
            ],
            [
              "**Rankine**",
              "Steam power plant (coal, biomass, nuclear, or geothermal)",
              "Constant-pressure boiling in the boiler and constant-pressure condensation in the condenser",
              "Circulates two-phase water and steam sequentially through the pump, boiler, turbine, and condenser."
            ]
          ],
          "problem": "Match each real-world machine to its ideal thermodynamic cycle: (1) spark-ignition gasoline engine, (2) gas-turbine power plant, and (3) coal/geothermal steam power plant.",
          "answer": "(1) **Otto** (constant-volume heat addition); (2) **Brayton** (constant-pressure heat addition); (3) **Rankine** (vapor power cycle with boiler, turbine, condenser, and pump).",
          "walkthrough": "Match each engine by asking two simple questions: what working fluid flows inside it, and how is heat added? A **spark-ignition gasoline engine** compresses an air-fuel mixture and ignites it so rapidly near top dead center that heat addition is modeled at constant volume—the **Otto cycle**. A **gas-turbine power plant** compresses air continuously and burns fuel inside an open combustion chamber at steady pressure—the **Brayton cycle** (whereas a **Diesel** piston engine uses compression ignition with constant-pressure heat addition inside a cylinder). Finally, a **coal or geothermal steam plant** boils liquid water into high-pressure steam and condenses exhaust steam back into liquid—the two-phase **Rankine vapor cycle** made of a pump, boiler, turbine, and condenser."
        },
        {
          "type": "concept",
          "title": "Carnot Heat Engines, Refrigerators, Heat Pumps & Power Cycles",
          "body": "Sadi Carnot proved a fundamental ceiling of nature: **no real heat engine** operating between a hot thermal source ($T_H$) and a cold heat sink ($T_L$) can ever beat an ideal reversible Carnot engine working between those exact same absolute temperatures. If you run that cycle backward by supplying electrical work input ($W$), the machine pumps heat uphill from cold to hot—acting as a **refrigerator or air conditioner** when your goal is removing cooling load $Q_L$ from the cold space, or as a **heat pump** when your goal is delivering warming heat $Q_H$ into a heated room.",
          "formulas": [
            {
              "label": "Heat Engine & Carnot Maximum Efficiency",
              "eq": "\\begin{aligned} \\eta_{\\text{th}} &= \\frac{W_{\\text{net}}}{Q_H} = 1 - \\frac{Q_L}{Q_H} \\\\ \\eta_{\\text{Carnot}} &= 1 - \\frac{T_L}{T_H} \\end{aligned}",
              "diagram": {
                "id": "thermo-carnot-engine-hp",
                "caption": "Side-by-side energy flows of a forward heat engine producing net work from high-temperature heat and a reversed cycle using work input to pump heat uphill as a refrigerator or heat pump."
              },
              "vars": [
                [
                  "$\\eta_{\\text{th}}$",
                  "actual thermal efficiency, always strictly less than $100\\%$ because the Second Law requires some waste heat $Q_L$ to be rejected"
                ],
                [
                  "$Q_H, Q_L$",
                  "heat absorbed from the hot reservoir and waste heat rejected to the cold sink, linked by energy conservation $W_{\\text{net}} = Q_H - Q_L$"
                ],
                [
                  "$T_H, T_L$",
                  "hot-reservoir and cold-sink temperatures strictly in **absolute units**—Kelvin ($\\text{K}$) or degrees Rankine ($^\\circ\\text{R}$)"
                ]
              ],
              "steps": [
                "Convert both the hot temperature $T_H$ and the cold temperature $T_L$ into **Kelvin** (or degrees Rankine) before touching the Carnot equation.",
                "Place the smaller absolute temperature $T_L$ in the numerator and the larger absolute temperature $T_H$ in the denominator so that $1 - T_L / T_H$ always stays between $0$ and $1$.",
                "Multiply thermal efficiency by incoming heat to obtain net work ($W_{\\text{net}} = \\eta_{\\text{th}} Q_H$), and subtract to find waste heat ($Q_L = Q_H - W_{\\text{net}}$)."
              ],
              "variations": [
                "**Feasibility test for a claimed engine:** Any proposed engine whose claimed efficiency exceeds $\\eta_{\\text{Carnot}}$ between the same two reservoirs is physically **impossible** because it violates the Second Law of Thermodynamics.",
                "**Most effective way to raise Carnot efficiency:** Lowering the cold-sink temperature $T_L$ by $10\\text{ K}$ increases $\\eta_{\\text{Carnot}}$ more than raising the hot-source temperature $T_H$ by $10\\text{ K}$.",
                "**Four legs of a Carnot cycle:** An ideal Carnot cycle consists of **two isothermal** processes and **two isentropic (reversible adiabatic)** processes, forming a clean rectangle on a temperature-entropy ($T$–$S$) diagram."
              ],
              "example": "A Carnot engine runs between $T_H = 600\\text{ K}$ and $T_L = 300\\text{ K}$ while absorbing $Q_H = 800\\text{ J}$ per cycle. The ratio $T_L / T_H = 300 / 600 = 0.50$ gives $\\eta_{\\text{Carnot}} = 1 - 0.50 =$ **`50%`**, so net work delivered per cycle is $W = 0.50(800) =$ **`400 J`** (with the remaining $400\\text{ J}$ rejected as waste heat).",
              "trap": "Never plug degrees Celsius into $\\eta_{\\text{Carnot}} = 1 - T_L / T_H$. Between $27^\\circ\\text{C}$ ($300\\text{ K}$) and $327^\\circ\\text{C}$ ($600\\text{ K}$), the true Carnot ceiling is $50\\%$, not $1 - 27/327 = 91.7\\%$.",
              "problem": "A Carnot engine operates between **$T_H = 600\\text{ K}$** and **$T_L = 300\\text{ K}$**, absorbing **$Q_H = 800\\text{ J}$** per cycle. Find its efficiency and work output.",
              "answer": "**$\\eta = 50\\%$** and **$W = 400\\text{ J}$**.",
              "walkthrough": "We are given hot reservoir temperature $T_H = 600\\text{ K}$, cold sink temperature $T_L = 300\\text{ K}$ (both already in absolute Kelvin), and heat absorbed per cycle $Q_H = 800\\text{ J}$. Because the engine is an ideal reversible Carnot engine, its efficiency depends only on the absolute temperature ratio: $\\eta_{\\text{Carnot}} = 1 - T_L / T_H$. First evaluate the ratio $T_L / T_H = 300\\text{ K} / 600\\text{ K} = 0.50$. Subtracting from $1$ gives $\\eta_{\\text{Carnot}} = 1 - 0.50 = 0.50$, or $50\\%$. Next calculate the net mechanical work output per cycle from $W_{\\text{net}} = \\eta_{\\text{Carnot}} Q_H = (0.50)(800\\text{ J}) = 400\\text{ J}$. As an energy-balance sanity check, the waste heat rejected to the cold sink is $Q_L = Q_H - W_{\\text{net}} = 800 - 400 = 400\\text{ J}$, matching the $50\\%$ split."
            },
            {
              "label": "Refrigerator & Heat Pump COP (Carnot Limits)",
              "eq": "\\begin{aligned} \\text{COP}_R &= \\frac{Q_L}{W} \\le \\frac{T_L}{T_H - T_L} \\\\ \\text{COP}_{HP} &= \\frac{Q_H}{W} = \\text{COP}_R + 1 \\end{aligned}",
              "vars": [
                [
                  "$\\text{COP}_R$",
                  "coefficient of performance (COP) of a **refrigerator or air conditioner**; unlike efficiency, COP can be greater than $1$ (typically $3$ to $6$ in real units)"
                ],
                [
                  "$\\text{COP}_{HP}$",
                  "coefficient of performance (COP) of a **heat pump**, which is always strictly equal to $\\text{COP}_R + 1$"
                ],
                [
                  "$Q_L, Q_H, W$",
                  "heat removed from the cold space, heat delivered to the warm space, and electrical work input, tied together by $Q_H = Q_L + W$"
                ],
                [
                  "$T_L, T_H$",
                  "cold-space and warm-space temperatures in **absolute Kelvin** (or degrees Rankine)"
                ]
              ],
              "steps": [
                "Ask what counts as the **useful output** of the machine: for a refrigerator or air conditioner it is the cold-side heat removed ($Q_L$), whereas for a heat pump it is the warm-side heat delivered ($Q_H$).",
                "Convert both $T_L$ and $T_H$ into **Kelvin**. Even though the denominator $T_H - T_L$ has the same size in degrees Celsius and Kelvin, the single temperature in the numerator ($T_L$ or $T_H$) must be in absolute Kelvin.",
                "Use the exact identity $\\text{COP}_{HP} = \\text{COP}_R + 1$ to jump effortlessly between refrigerator mode and heat-pump mode."
              ],
              "variations": [
                "**Tons of refrigeration (TOR):** One ton of refrigeration equals $1\\text{ TOR} = 3.517\\text{ kW} = 12{,}000\\text{ BTU/hr} = 200\\text{ BTU/min}$ (where BTU stands for British thermal units)—historically the cooling rate needed to melt one short ton ($2{,}000\\text{ lb}$) of ice in $24\\text{ hours}$.",
                "**Energy Efficiency Ratio (EER):** Cooling appliances also quote $\\text{EER} = 3.412 \\times \\text{COP}_R$, representing $\\text{BTU/hr}$ of cooling removed per watt of electric power drawn.",
                "**Carnot heat pump reciprocal link:** For an ideal reversible machine, $\\text{COP}_{HP,\\max} = \\dfrac{T_H}{T_H - T_L} = \\dfrac{1}{\\eta_{\\text{Carnot}}}$."
              ],
              "example": "A Carnot freezer holds food at $T_L = -3^\\circ\\text{C}$ ($270\\text{ K}$ using the $+273$ exam conversion) inside a $T_H = 27^\\circ\\text{C}$ ($300\\text{ K}$) room. The temperature lift is $300 - 270 = 30\\text{ K}$, so $\\text{COP}_R = 270 / 30 =$ **`9.0`**. Running that same cycle as a heat pump gives $\\text{COP}_{HP} = 9.0 + 1 =$ **`10.0`**.",
              "trap": "Always verify which temperature belongs on top: a refrigerator wants cooling on the cold side, so $T_L$ sits in the numerator; a heat pump wants heating on the warm side, so $T_H$ sits in the numerator—which is why $\\text{COP}_{HP} = \\text{COP}_R + 1$ is always larger by exactly $1$.",
              "problem": "**Decision Pair (Refrigerator versus Heat Pump):** A reversible machine operates between **$-3^\\circ\\text{C}$** ($270\\text{ K}$) and **$27^\\circ\\text{C}$** ($300\\text{ K}$). Compute its Carnot $\\text{COP}$ as a **refrigerator** versus as a **heat pump**.",
              "answer": "**$\\text{COP}_R = 9.0$** and **$\\text{COP}_{\\text{HP}} = 10.0$**.",
              "walkthrough": "We are given cold-space temperature $T_L = -3^\\circ\\text{C}$ and warm-room temperature $T_H = 27^\\circ\\text{C}$, converted with the standard exam offset $+273$ to $T_L = 270\\text{ K}$ and $T_H = 300\\text{ K}$ (note that using $+273.15$ gives $270.15 / 30 = 9.005$, which still rounds to $9.0$). First compute the temperature span in the denominator: $T_H - T_L = 300\\text{ K} - 270\\text{ K} = 30\\text{ K}$. For a reversible refrigerator, useful output is cold-side cooling, so its coefficient of performance (COP) is $\\text{COP}_R = T_L / (T_H - T_L) = 270 / 30 = 9.0$. For a reversible heat pump, the electrical work put into the compressor also exits as useful heat on the warm side ($Q_H = Q_L + W$), which always adds exactly $1$: $\\text{COP}_{\\text{HP}} = \\text{COP}_R + 1 = 9.0 + 1 = 10.0$ (checking directly: $T_H / (T_H - T_L) = 300 / 30 = 10.0$)."
            },
            {
              "label": "Air-Standard Otto & Brayton Cycle Efficiencies",
              "eq": "\\begin{aligned} \\eta_{\\text{Otto}} &= 1 - \\frac{1}{r^{k-1}} \\\\ \\eta_{\\text{Brayton}} &= 1 - \\frac{1}{r_p^{(k-1)/k}} \\end{aligned}",
              "vars": [
                [
                  "$r$",
                  "volumetric compression ratio $V_{\\text{max}} / V_{\\text{min}}$ inside an Otto (spark-ignition gasoline) piston engine"
                ],
                [
                  "$r_p$",
                  "compressor pressure ratio $P_{\\text{high}} / P_{\\text{low}}$ across a Brayton gas-turbine engine"
                ],
                [
                  "$k$",
                  "specific heat ratio of air ($k = 1.40$ for standard cold air-standard board calculations)"
                ]
              ],
              "steps": [
                "Check which cycle the question names: an **Otto cycle** uses the volume compression ratio $r$ with exponent $k - 1$, whereas a **Brayton cycle** uses the pressure ratio $r_p$ with exponent $(k - 1) / k$.",
                "Evaluate the power term $r^{k-1}$ (or $r_p^{(k-1)/k}$) first, take its reciprocal $1 / (\\dots)$, and then subtract that fraction from $1$.",
                "Multiply the decimal result by $100\\%$ to express thermal efficiency as a percentage."
              ],
              "variations": [
                "**Air-standard Diesel cycle efficiency:** $\\eta_{\\text{Diesel}} = 1 - \\dfrac{1}{r^{k-1}}\\left[\\dfrac{r_c^k - 1}{k(r_c - 1)}\\right]$, where $r_c = V_3 / V_2$ is the cutoff ratio. Because $r_c > 1$, the bracketed factor is greater than $1$, making $\\eta_{\\text{Diesel}} < \\eta_{\\text{Otto}}$ at the **same** compression ratio $r$—yet real diesel engines achieve higher efficiency in practice because they run at much higher compression ratios without fuel knock.",
                "**Rankine steam plant efficiency:** $\\eta_{\\text{Rankine}} = \\dfrac{w_{\\text{turb}} - w_{\\text{pump}}}{q_{\\text{boiler}}} = \\dfrac{(h_3 - h_4) - (h_2 - h_1)}{h_3 - h_2}$, where liquid pump work $w_p \\approx v_f (P_2 - P_1)$ is tiny compared with steam turbine work.",
                "**Brayton back-work ratio:** Gas turbines spend roughly $40\\%$ to $60\\%$ of their turbine shaft power just to drive their own air compressor, whereas steam Rankine plants spend less than $2\\%$ on feedwater pumping because liquids are nearly incompressible."
              ],
              "example": "An ideal air-standard Otto engine ($k = 1.40$) with compression ratio $r = 8$ has exponent $k - 1 = 0.40$. Raising $8^{0.40} = 2.2974$ and taking the reciprocal $1 / 2.2974 = 0.4353$ gives thermal efficiency $\\eta_{\\text{Otto}} = 1 - 0.4353 =$ **`56.47%`**.",
              "trap": "Do not mix up the Otto exponent ($k - 1$, paired with volume ratio $r$) and the Brayton exponent ($(k - 1) / k$, paired with pressure ratio $r_p$). They match the exact same exponents you already learned in isentropic compression!",
              "problem": "Find the ideal thermal efficiency of an air-standard **Otto cycle** ($k = 1.4$) with compression ratio **$r = 8$**.",
              "answer": "**$56.5\\%$**.",
              "walkthrough": "We are given an ideal air-standard Otto cycle with compression ratio $r = 8$ and air specific heat ratio $k = 1.4$. Because heat is added and rejected at constant volume between two isentropic strokes, ideal efficiency depends solely on $r$ and $k$ through $\\eta_{\\text{Otto}} = 1 - 1 / r^{k-1}$. First compute the exponent: $k - 1 = 1.4 - 1 = 0.4$. Next evaluate the denominator power: $r^{0.4} = 8^{0.4} = 2.2974$. Take its reciprocal: $1 / 2.2974 = 0.43528$. Finally subtract from $1$: $\\eta_{\\text{Otto}} = 1 - 0.43528 = 0.56472$, which is $56.47\\%$ (rounding to $56.5\\%$). As a sanity check, raising compression ratio $r$ makes $r^{0.4}$ larger, shrinks the subtracted fraction, and pushes efficiency upward—though real car engines sit lower due to friction and heat loss."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Refrigeration Tonnage, Regenerative Cycles (Stirling & Ericsson) & Bell–Coleman",
          "body": "Air conditioners and cold-storage plants are rated in **Tons of Refrigeration (TR)**—originally the rate of cooling needed to melt one short ton ($2{,}000\\text{ lb}$) of ice in $24\\text{ hours}$. On the power-cycle side, **Stirling** and **Ericsson** engines use an internal heat-recycling device called a **regenerator** so that, ideally, they match the maximum possible Carnot efficiency. Run a gas turbine backward in a cold loop and you get the **Bell–Coleman (reversed Brayton)** air-refrigeration cycle used in aircraft cabin cooling.",
          "formulas": [
            {
              "label": "Ton of Refrigeration (TR) & Cooling Power Conversion",
              "eq": "\\begin{aligned} 1\\text{ TR} &= 200\\text{ BTU/min} = 12{,}000\\text{ BTU/hr} \\\\ 1\\text{ TR} &= 3.517\\text{ kW}, \\quad \\dot{W}_{\\text{in}} = \\frac{\\dot{Q}_L}{\\text{COP}_R} \\end{aligned}",
              "vars": [
                [
                  "$\\text{TR}$",
                  "Ton of Refrigeration (also written TOR), the standard cooling-capacity rating of air conditioners and chillers"
                ],
                [
                  "$\\text{BTU/min}, \\text{BTU/hr}$",
                  "British thermal units (BTU) of heat removed per minute or per hour ($1\\text{ BTU}$ warms $1\\text{ lb}$ of water by $1^\\circ\\text{F}$)"
                ],
                [
                  "$\\dot{Q}_L, \\dot{W}_{\\text{in}}$",
                  "cooling rate removed from the cold room and electrical/shaft compressor power input, both in kilowatts ($\\text{kW}$)"
                ],
                [
                  "$\\text{COP}_R$",
                  "refrigerator coefficient of performance (cooling removed divided by compressor work input)"
                ]
              ],
              "steps": [
                "Multiply the rated Tons of Refrigeration (TR) by $3.517\\text{ kW/TR}$ to convert cooling capacity into kilowatts (or by $12{,}000\\text{ BTU/hr}$ or $200\\text{ BTU/min}$ for English units).",
                "Divide the cooling rate $\\dot{Q}_L$ by $\\text{COP}_R$ to find the required compressor power input $\\dot{W}_{\\text{in}}$.",
                "Add cooling rate and compressor power together ($\\dot{Q}_H = \\dot{Q}_L + \\dot{W}_{\\text{in}}$) to get the total waste heat dumped outside by the condenser."
              ],
              "variations": [
                "**Power per ton shortcut:** Dividing $3.517\\text{ kW/TR}$ by $0.746\\text{ kW/hp}$ shows that compressor horsepower per ton is $\\text{hp/TR} = \\dfrac{4.714}{\\text{COP}_R}$ (at $\\text{COP}_R = 4.7$, roughly $1\\text{ hp}$ per ton of cooling).",
                "**Total heat rejected at the condenser:** Outdoor cooling towers must handle **both** the indoor cooling load and the electrical work added by the compressor, never $\\dot{Q}_L$ alone."
              ],
              "example": "A $5\\text{ TR}$ chiller removes $5 \\times 3.517 = 17.585\\text{ kW}$ ($60{,}000\\text{ BTU/hr} = 1{,}000\\text{ BTU/min}$). At $\\text{COP}_R = 4.0$, its compressor draws $17.585 / 4.0 =$ **`4.40 kW`** and its condenser rejects $17.585 + 4.396 =$ **`21.98 kW`**.",
              "trap": "Do not confuse $1\\text{ TR} = 3.517\\text{ kW}$ of **cooling** with $3.517\\text{ kW}$ of **electricity**! A chiller with $\\text{COP}_R = 4$ removes $3.517\\text{ kW}$ of heat while drawing only about $0.88\\text{ kW}$ of electrical power.",
              "problem": "A **$5\\text{ TR}$** air-conditioning chiller operates at **$\\text{COP}_R = 4.0$**. Express its cooling capacity in $\\text{BTU/min}$, $\\text{BTU/hr}$, and $\\text{kW}$, and find its compressor power input and condenser heat rejection rate.",
              "answer": "**$1{,}000\\text{ BTU/min}$**, **$60{,}000\\text{ BTU/hr}$**, **$17.59\\text{ kW}$** cooling; **$4.40\\text{ kW}$** compressor input; **$21.98\\text{ kW}$** condenser heat rejection.",
              "walkthrough": "We are given a cooling capacity of $5\\text{ TR}$ (Tons of Refrigeration) and a refrigerator coefficient of performance of $\\text{COP}_R = 4.0$. First convert $5\\text{ TR}$ into all three standard cooling-rate units using $1\\text{ TR} = 200\\text{ BTU/min} = 12{,}000\\text{ BTU/hr} = 3.517\\text{ kW}$: in BTU/min, $5 \\times 200 = 1{,}000\\text{ BTU/min}$; in BTU/hr, $5 \\times 12{,}000 = 60{,}000\\text{ BTU/hr}$; and in kilowatts, $\\dot{Q}_L = 5 \\times 3.517 = 17.585\\text{ kW}$ (rounding to $17.59\\text{ kW}$). Next find compressor shaft power input from $\\text{COP}_R = \\dot{Q}_L / \\dot{W}_{\\text{in}}$, so $\\dot{W}_{\\text{in}} = 17.585 / 4.0 = 4.396\\text{ kW}$ (about $4.40\\text{ kW}$). Finally apply the First Law across the whole chiller loop: heat rejected outdoors equals indoor cooling load plus compressor work, $\\dot{Q}_H = 17.585 + 4.396 = 21.981\\text{ kW}$ (about $21.98\\text{ kW}$)."
            },
            {
              "label": "Stirling, Ericsson & Bell–Coleman (Reversed Brayton) Cycles",
              "eq": "\\begin{aligned} \\eta_{\\text{Stirling}} &= \\eta_{\\text{Ericsson}} = 1 - \\frac{T_L}{T_H} \\\\ \\text{COP}_{\\text{Bell–Coleman}} &= \\frac{1}{r_p^{(k-1)/k} - 1} \\end{aligned}",
              "vars": [
                [
                  "$T_H, T_L$",
                  "hot-reservoir and cold-sink temperatures strictly in **absolute Kelvin** (or degrees Rankine)"
                ],
                [
                  "$r_p$",
                  "pressure ratio $P_{\\text{high}} / P_{\\text{low}}$ across the air compressor in a Bell–Coleman (reversed Brayton) air-refrigeration cycle"
                ],
                [
                  "$k$",
                  "specific heat ratio of air ($k = 1.40$ for standard dry air calculations)"
                ]
              ],
              "steps": [
                "For an **ideal regenerative Stirling or Ericsson cycle**, convert $T_H$ and $T_L$ to absolute Kelvin and plug straight into the Carnot formula $1 - T_L / T_H$—perfect regeneration cancels internal heat exchange.",
                "Know the process pair that separates them: **Stirling** runs between two **constant-volume** ($V$) regenerator legs plus two isotherms; **Ericsson** runs between two **constant-pressure** ($P$) regenerator legs plus two isotherms.",
                "For a **Bell–Coleman (reversed Brayton) air refrigerator**, compute $r_p^{(k-1)/k}$, subtract $1$, and take the reciprocal to find its ideal $\\text{COP}$."
              ],
              "variations": [
                "**Real-world role of Bell–Coleman:** Because air never condenses at ordinary temperatures, reversed Brayton cycles have lower COP than vapor-compression systems, yet aircraft use them for cabin air conditioning because pressurized bleed air is lightweight, safe, and already available from the jet engine."
              ],
              "example": "An ideal regenerative Stirling or Ericsson engine between $T_H = 800\\text{ K}$ and $T_L = 320\\text{ K}$ reaches $\\eta = 1 - 320/800 =$ **`60.0%`** (matching Carnot). An ideal Bell–Coleman air refrigerator with $r_p = 4$ and $k = 1.40$ gives $4^{0.2857} = 1.4860$, so $\\text{COP} = 1 / (1.4860 - 1) =$ **`2.06`**.",
              "trap": "Exam writers love swapping constant volume and constant pressure! Lock them in: **Stirling = constant $V$** regeneration; **Ericsson = constant $P$** regeneration; **Bell–Coleman = reversed Brayton** (air refrigeration, NOT steam).",
              "problem": "Find the ideal thermal efficiency of a regenerative **Stirling cycle** operating between **$T_H = 800\\text{ K}$** and **$T_L = 320\\text{ K}$**, AND find the ideal $\\text{COP}$ of a **Bell–Coleman** air refrigerator with pressure ratio **$r_p = 4$** ($k = 1.40$).",
              "answer": "Stirling: **$\\eta = 60.0\\%$** (same as Carnot and Ericsson); Bell–Coleman: **$\\text{COP} = 2.06$**.",
              "walkthrough": "Part 1: Both temperatures for the Stirling cycle are already in absolute Kelvin ($T_H = 800\\text{ K}$, $T_L = 320\\text{ K}$). With ideal constant-volume regeneration, heat rejected during cooling exactly supplies the heat needed during heating, so only the two isothermal legs exchange heat with the outside reservoirs—giving the exact Carnot limit: $\\eta = 1 - T_L / T_H = 1 - 320 / 800 = 1 - 0.40 = 0.60$, or $60.0\\%$ (an ideal Ericsson cycle between those same temperatures also equals $60.0\\%$). Part 2: For the Bell–Coleman (reversed Brayton) cycle using air ($k = 1.40$) at pressure ratio $r_p = 4$, first compute the exponent $(k - 1)/k = (1.40 - 1)/1.40 = 0.40 / 1.40 = 0.2857$. Next raise $r_p$ to that exponent: $4^{0.2857} = 1.4860$. Subtract $1$ to get $0.4860$, and take the reciprocal: $\\text{COP} = 1 / 0.4860 = 2.058$, which rounds to $2.06$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "The Four Core Components of a Vapor-Compression Refrigeration Cycle",
          "headers": [
            "Component (In Flow Order)",
            "What It Does to the Refrigerant",
            "Energy Transfer & Ideal Model"
          ],
          "rows": [
            [
              "**1. Evaporator** (Indoor Cold Coil)",
              "Low-pressure liquid refrigerant **boils** into low-pressure vapor, soaking up room or freezer heat.",
              "Absorbs cooling load **$+Q_L$** at **constant pressure** ($P_L$) and constant boiling temperature."
            ],
            [
              "**2. Compressor** (Heart of the Loop)",
              "Squeezes cool low-pressure vapor into hot, high-pressure vapor so it can dump heat outdoors.",
              "Takes **work input $W_{\\text{in}}$**; modeled ideally as **isentropic** (constant entropy, $s_1 = s_2$)."
            ],
            [
              "**3. Condenser** (Outdoor Hot Coil)",
              "Hot high-pressure vapor **condenses** back into high-pressure liquid, releasing heat to outdoor air.",
              "Rejects heat **$-Q_H$** ($Q_L + W_{\\text{in}}$) at **constant pressure** ($P_H$)."
            ],
            [
              "**4. Expansion / Throttling Valve**",
              "Forces high-pressure liquid through a tiny restriction so pressure and boiling temperature plummet sharply.",
              "No work and no heat ($Q = 0, W = 0$); **isenthalpic** (**constant enthalpy**, $h_3 = h_4$), irreversible ($\\Delta S > 0$)."
            ]
          ],
          "problem": "**Decision Pair (Vapor-Compression Component Roles):** Which component absorbs the indoor cooling load ($Q_L$), and which component drops refrigerant pressure at **constant enthalpy** ($h_3 = h_4$) rather than constant entropy?",
          "answer": "The **evaporator** absorbs $Q_L$ (liquid boiling into vapor inside the cooled space); the **expansion (throttling) valve** drops pressure at **constant enthalpy** ($h_3 = h_4$, irreversible so $\\Delta S > 0$).",
          "walkthrough": "Trace the refrigerant around the loop like a heat sponge carried by a conveyor belt (as an everyday analogy, squeezing a wet sponge drops water outside while releasing it lets it soak up water inside—remembering that a real refrigerant changes phase between liquid and vapor rather than merely soaking water). Inside the cold room, the **evaporator** lets cold low-pressure liquid boil into vapor, pulling in the useful cooling load **$Q_L$**. The **compressor** then pumps that vapor to high pressure using electrical work $W_{\\text{in}}$ (modeled ideally as isentropic, $s_1 = s_2$). Outdoors, the **condenser** turns the hot high-pressure vapor back to liquid, rejecting $Q_H = Q_L + W_{\\text{in}}$. Finally, the **expansion (throttling) valve** forces the liquid through a narrow orifice so its pressure crashes back down—with no heat or shaft work, enthalpy stays constant ($h_3 = h_4$, isenthalpic), making it strongly irreversible ($\\Delta S > 0$)."
        },
        {
          "type": "concept",
          "title": "Psychrometrics: Moist Air, Relative Humidity & Humidity Ratio",
          "body": "**Psychrometrics** tracks mixtures of dry air and water vapor—essential for air conditioning, cooling towers, and keeping electrical substations dry enough to prevent condensation flashover. Three temperatures tell the whole story: **dry-bulb temperature ($T_{db}$)** is a plain thermometer reading; **wet-bulb temperature ($T_{wb}$)** is read with a damp wick that cools by evaporation; and **dew-point temperature ($T_{dp}$)** is the temperature where invisible vapor begins condensing into liquid droplets.",
          "formulas": [
            {
              "label": "Relative Humidity ($\\phi$) & Humidity Ratio ($\\omega$)",
              "eq": "\\begin{aligned} \\phi &= \\frac{P_v}{P_{\\text{sat}}(T_{db})} \\times 100\\% \\\\ \\omega &= 0.622\\,\\frac{P_v}{P - P_v} \\end{aligned}",
              "vars": [
                [
                  "$\\phi$",
                  "**relative humidity (RH)**, how full the air is with water vapor compared to the maximum vapor pressure $P_{\\text{sat}}$ at dry-bulb temperature $T_{db}$"
                ],
                [
                  "$P_v, P_{\\text{sat}}$",
                  "actual partial pressure of water vapor in the air and saturation vapor pressure of water at $T_{db}$, both in kilopascals ($\\text{kPa}$)"
                ],
                [
                  "$\\omega$",
                  "**humidity ratio** (also called specific humidity), measured in kilograms of water vapor per kilogram of **dry air** ($\\text{kg}_v / \\text{kg}_{da}$)"
                ],
                [
                  "$P$",
                  "total barometric pressure of the moist air mixture (standard sea level $P = 101.325\\text{ kPa}$)"
                ]
              ],
              "steps": [
                "First multiply the decimal relative humidity ($\\phi$) by the saturation vapor pressure $P_{\\text{sat}}$ at the dry-bulb temperature to obtain the actual vapor pressure $P_v = \\phi P_{\\text{sat}}$.",
                "Subtract $P_v$ from total atmospheric pressure $P$ to get the dry-air partial pressure $P_{da} = P - P_v$ in the denominator.",
                "Multiply $0.622$ (the molecular-weight ratio of water to dry air, $18.015 / 28.97$) by $P_v / (P - P_v)$ to find humidity ratio $\\omega$ in $\\text{kg}_v / \\text{kg}_{da}$ (multiply by $1{,}000$ for grams of moisture per kilogram of dry air)."
              ],
              "variations": [
                "**Dry-bulb, wet-bulb & dew-point ordering:** In normal unsaturated air ($\\phi < 100\\%$), the three temperatures always sit in the order **$T_{dp} < T_{wb} < T_{db}$**. Right at **$100\\%$ relative humidity (saturated air)**, evaporation stops completely and **all three temperatures become equal: $T_{db} = T_{wb} = T_{dp}$**.",
                "**Heating air without adding moisture:** Warming room air raises $P_{\\text{sat}}$ sharply while leaving $P_v$ unchanged, so **humidity ratio $\\omega$ stays constant** and **dew point $T_{dp}$ stays constant**, while **relative humidity $\\phi$ drops**."
              ],
              "example": "At $T_{db} = 30^\\circ\\text{C}$ ($P_{\\text{sat}} = 4.246\\text{ kPa}$), $P = 101.325\\text{ kPa}$, and $\\phi = 60\\%$, actual vapor pressure is $P_v = 0.60(4.246) = 2.548\\text{ kPa}$, leaving dry-air pressure $98.777\\text{ kPa}$. Multiplying $0.622 \\times (2.548 / 98.777)$ gives $\\omega =$ **`0.01604 kg/kg dry air`** (**`16.04 g/kg`**).",
              "trap": "Always subtract $P_v$ from $P$ in the denominator of $\\omega = 0.622 P_v / (P - P_v)$—forgetting to subtract $P_v$ treats moist air pressure as pure dry air pressure! Also remember **all three temperatures ($T_{db}, T_{wb}, T_{dp}$) are equal ONLY at $100\\%$ RH**.",
              "problem": "Room air at **$P = 101.325\\text{ kPa}$** and **$T_{db} = 30^\\circ\\text{C}$** ($P_{\\text{sat}} = 4.246\\text{ kPa}$) has **relative humidity $\\phi = 60\\%$**. Find the partial vapor pressure $P_v$ and humidity ratio $\\omega$. Also state how $T_{db}$, $T_{wb}$, and $T_{dp}$ compare when $\\phi = 100\\%$.",
              "answer": "**$P_v = 2.55\\text{ kPa}$** and **$\\omega = 0.01604\\text{ kg}_v/\\text{kg}_{da}$** ($16.04\\text{ g/kg}$). At **$100\\%$ RH**, **$T_{db} = T_{wb} = T_{dp}$**.",
              "walkthrough": "We are given dry-bulb temperature $T_{db} = 30^\\circ\\text{C}$, saturation vapor pressure $P_{\\text{sat}} = 4.246\\text{ kPa}$, total air pressure $P = 101.325\\text{ kPa}$, and relative humidity $\\phi = 60\\% = 0.60$. Step 1: Solve $\\phi = P_v / P_{\\text{sat}}$ for actual water-vapor partial pressure: $P_v = 0.60 \\times 4.246\\text{ kPa} = 2.5476\\text{ kPa}$ (rounds to $2.55\\text{ kPa}$). Step 2: Find the dry-air partial pressure in the denominator: $P - P_v = 101.325 - 2.5476 = 98.7774\\text{ kPa}$. Step 3: Compute humidity ratio using the water-to-air molar mass ratio $0.622$: $\\omega = 0.622 \\times (2.5476 / 98.7774) = 0.622 \\times 0.025791 = 0.01604\\text{ kg}_v / \\text{kg}_{da}$, or $16.04\\text{ g}$ of moisture per kilogram of dry air. Finally, when relative humidity reaches $100\\%$, the air is fully saturated so no net evaporation cools the wet bulb and vapor begins condensing immediately upon cooling, making **$T_{db} = T_{wb} = T_{dp}$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Three Modes of Heat Transfer: Conduction, Convection & Radiation",
          "body": "Heat always travels spontaneously from hotter regions to colder regions through three physical mechanisms. **Conduction** passes vibrational energy directly from molecule to molecule through a solid wall or metal bar. **Convection** carries thermal energy away on moving currents of air, water, or transformer oil. **Radiation** broadcasts electromagnetic waves that require no matter at all, which is how sunlight crosses the vacuum of space to warm Earth.",
          "formulas": [
            {
              "label": "Conduction Heat Transfer (Fourier's Law)",
              "eq": "\\dot{Q} = \\frac{k A \\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}}",
              "vars": [
                [
                  "$\\dot{Q}$",
                  "steady rate of heat transfer ($Q / t$), measured in watts ($\\text{W}$, equal to joules per second)"
                ],
                [
                  "$k$",
                  "thermal conductivity of the solid material in $\\text{W/(m}\\cdot\\text{K)}$; metals have high $k$ while foam and fiberglass insulation have very low $k$"
                ],
                [
                  "$A, L$",
                  "wall cross-sectional area perpendicular to the heat path in square meters ($\\text{m}^2$) and wall thickness along the heat path in meters ($\\text{m}$)"
                ],
                [
                  "$R_{\\text{th}}$",
                  "thermal resistance of a flat slab, $R_{\\text{th}} = L / (k A)$ in $\\text{K/W}$"
                ]
              ],
              "steps": [
                "Convert wall thickness $L$ into meters and face area $A$ into square meters so every dimension matches thermal conductivity $k$ in $\\text{W/(m}\\cdot\\text{K)}$.",
                "Compute the temperature difference across the wall, $\\Delta T = T_{\\text{hot}} - T_{\\text{cold}}$ (identical in degrees Celsius and Kelvin).",
                "Substitute into Fourier's law, $\\dot{Q} = k A \\Delta T / L$, to get steady heat flow in watts."
              ],
              "variations": [
                "**Composite multi-layer walls (analogy to series electrical resistors):** As an everyday analogy, steady one-dimensional heat flow acts like direct current through series resistors, where $\\Delta T$ plays the role of voltage, $\\dot{Q}$ plays the role of current, and each slab adds thermal resistance $R_{\\text{tot}} = \\dfrac{L_1}{k_1 A} + \\dfrac{L_2}{k_2 A} + \\dots$, giving $\\dot{Q} = \\Delta T_{\\text{tot}} / R_{\\text{tot}}$. Remember this is an analogy for steady conduction only—unlike ideal electrical wires, real walls also experience convection, radiation, and temperature-dependent conductivity.",
                "**Building insulation $R$-value:** Construction materials often quote thermal resistance per unit area, $R'' = L / k$, so heat leak is $\\dot{Q} = A \\Delta T / R''$.",
                "**Temperature gradient:** The ratio $\\Delta T / L$ measures how many degrees of temperature drop across each meter of wall thickness."
              ],
              "example": "Heat conducts through a $0.20\\text{ m}$ thick concrete wall ($k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, area $A = 10\\text{ m}^2$) with $\\Delta T = 20^\\circ\\text{C}$ across its two faces. The numerator is $0.80 \\times 10 \\times 20 = 160$, and dividing by $0.20\\text{ m}$ yields $\\dot{Q} =$ **`800 W`**.",
              "trap": "Make sure wall thickness $L$ is in **meters**, not centimeters or millimeters, before dividing into $k A \\Delta T$. Leaving $L$ in centimeters makes your calculated heat flow $100$ times too small.",
              "problem": "Heat conducts through a **$0.20\\text{ m}$** thick concrete wall ($k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, $A = 10\\text{ m}^2$) with **$\\Delta T = 20^\\circ\\text{C}$** across it. Find heat flow rate $\\dot{Q}$.",
              "answer": "**$800\\text{ W}$**.",
              "walkthrough": "We are given wall thickness $L = 0.20\\text{ m}$, thermal conductivity $k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, wall area $A = 10\\text{ m}^2$, and temperature difference $\\Delta T = 20^\\circ\\text{C} = 20\\text{ K}$ (no Kelvin offset is needed because $\\Delta T$ is a difference). Because heat moves steadily straight through a solid flat slab, Fourier's law of conduction applies: $\\dot{Q} = k A \\Delta T / L$. First compute the numerator: $(0.80\\text{ W/(m}\\cdot\\text{K)})(10\\text{ m}^2)(20\\text{ K}) = 8.0 \\times 20 = 160\\text{ W}\\cdot\\text{m}$. Next divide by the wall thickness $L = 0.20\\text{ m}$: $\\dot{Q} = 160 / 0.20 = 800\\text{ W}$. Checking units confirms meters and Kelvin cancel out cleanly, leaving watts; also notice that making the wall thicker (larger $L$) cuts heat loss proportionally."
            },
            {
              "label": "Convection Heat Transfer (Newton's Law of Cooling)",
              "eq": "\\dot{Q} = h A (T_s - T_\\infty)",
              "vars": [
                [
                  "$\\dot{Q}$",
                  "rate of convective heat transfer between a solid surface and a moving fluid, in watts ($\\text{W}$)"
                ],
                [
                  "$h$",
                  "convective heat-transfer coefficient in $\\text{W/(m}^2\\cdot\\text{K)}$; much higher when fans or pumps blow fluid rapidly than in calm air"
                ],
                [
                  "$A$",
                  "exposed surface area in contact with the cooling or heating fluid, in square meters ($\\text{m}^2$)"
                ],
                [
                  "$T_s, T_\\infty$",
                  "solid surface temperature and surrounding bulk fluid temperature, in degrees Celsius or Kelvin"
                ]
              ],
              "steps": [
                "Measure or calculate the total exposed surface area $A$ (in $\\text{m}^2$) swept by the surrounding air, water, or oil.",
                "Find the temperature difference between the surface and the ambient fluid: $\\Delta T = T_s - T_\\infty$.",
                "Multiply $h \\times A \\times \\Delta T$ to obtain the convective heat transfer rate in watts (divide by $1{,}000$ if you need kilowatts)."
              ],
              "variations": [
                "**Natural versus forced convection in transformers:** Natural convection relies solely on warm fluid rising by buoyancy, as in an Oil Natural Air Natural (ONAN) transformer. Forced convection adds fans or oil pumps, as in Oil Natural Air Forced (ONAF) or Oil Forced Air Forced (OFAF) cooling, raising $h$ dramatically.",
                "**Convective thermal resistance:** In a combined wall-plus-air circuit analogy, surface convection contributes resistance $R_{\\text{conv}} = 1 / (h A)$ in series with solid conduction $L / (k A)$ (keeping in mind that $h$ itself depends on fluid speed and geometry, unlike a fixed electrical resistor).",
                "**Cooling fins and heatsinks:** Metal fins on electric motors, transformers, and power-electronics heatsinks dramatically boost surface area $A$ so equipment sheds waste heat without overheating."
              ],
              "example": "An $80^\\circ\\text{C}$ switchgear cabinet with exposed area $A = 2.0\\text{ m}^2$ is cooled by $30^\\circ\\text{C}$ room air with $h = 25\\text{ W/(m}^2\\cdot\\text{K)}$. The temperature difference is $80 - 30 = 50^\\circ\\text{C}$, and multiplying $25 \\times 2.0 \\times 50$ gives **`2,500 W`**, or **`2.50 kW`**.",
              "trap": "Do not confuse convective coefficient $h$ (units $\\text{W/(m}^2\\cdot\\text{K)}$, with no thickness $L$ in the formula) with solid thermal conductivity $k$ (units $\\text{W/(m}\\cdot\\text{K)}$, which always divides by thickness $L$).",
              "problem": "An **$80^\\circ\\text{C}$** switchgear cabinet ($A = 2.0\\text{ m}^2$) loses heat to **$30^\\circ\\text{C}$** air with convection coefficient **$h = 25\\text{ W/(m}^2\\cdot\\text{K)}$**. Find convective heat loss $\\dot{Q}$.",
              "answer": "**$2.50\\text{ kW}$** ($2{,}500\\text{ W}$).",
              "walkthrough": "We are given surface temperature $T_s = 80^\\circ\\text{C}$, surrounding air temperature $T_\\infty = 30^\\circ\\text{C}$, exposed cabinet area $A = 2.0\\text{ m}^2$, and convective heat-transfer coefficient $h = 25\\text{ W/(m}^2\\cdot\\text{K)}$. Because heat moves from a warm solid enclosure into surrounding moving air, Newton's law of cooling applies: $\\dot{Q} = h A (T_s - T_\\infty)$. First compute the temperature difference: $T_s - T_\\infty = 80^\\circ\\text{C} - 30^\\circ\\text{C} = 50^\\circ\\text{C} = 50\\text{ K}$. Next multiply $h$ and $A$: $(25\\text{ W/(m}^2\\cdot\\text{K)})(2.0\\text{ m}^2) = 50\\text{ W/K}$. Finally multiply by the $50\\text{ K}$ temperature difference: $\\dot{Q} = (50\\text{ W/K})(50\\text{ K}) = 2{,}500\\text{ W}$. Dividing by $1{,}000$ converts this cleanly to $2.50\\text{ kW}$, a reasonable heat-dissipation rate for an industrial switchgear cabinet."
            },
            {
              "label": "Thermal Radiation (Stefan–Boltzmann Law)",
              "eq": "\\dot{Q}_{\\text{net}} = \\varepsilon \\sigma A \\left(T^4 - T_{\\text{surr}}^4\\right)",
              "vars": [
                [
                  "$\\dot{Q}_{\\text{net}}$",
                  "net electromagnetic radiant power leaving a hot surface to its cooler surroundings, in watts ($\\text{W}$)"
                ],
                [
                  "$\\varepsilon$",
                  "surface emissivity, dimensionless between $0$ (ideal mirror) and $1$ (ideal blackbody); dark matte surfaces radiate strongly with high $\\varepsilon$"
                ],
                [
                  "$\\sigma$",
                  "Stefan–Boltzmann constant, equal to $5.67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$"
                ],
                [
                  "$T, T_{\\text{surr}}$",
                  "surface temperature and surrounding enclosure temperature—**strictly in absolute Kelvin**"
                ]
              ],
              "steps": [
                "Convert both the object temperature $T$ and surrounding temperature $T_{\\text{surr}}$ into **Kelvin** before doing anything else.",
                "Raise each Kelvin temperature to the fourth power separately, and only then subtract: compute $T^4 - T_{\\text{surr}}^4$ (never $(T - T_{\\text{surr}})^4$).",
                "Multiply the difference by $\\varepsilon \\sigma A$ to obtain net radiated power in watts."
              ],
              "variations": [
                "**Gross emitted power into deep space:** When an object radiates into cold outer space or when a question asks only for total emitted power (such as a glowing lamp filament or star), omit $T_{\\text{surr}}$ and use $P = \\varepsilon \\sigma A T^4$ (with surface area $A = 4\\pi R^2$ for a sphere).",
                "**Fourth-power sensitivity:** Doubling an object's absolute Kelvin temperature ($2T$) increases its emitted radiant power by $2^4 =$ **$16$ times**.",
                "**No medium required:** Thermal radiation is the only heat-transfer mechanism that works across a pure vacuum, because it travels as electromagnetic waves."
              ],
              "example": "A $1.0\\text{ m}^2$ heater panel ($\\varepsilon = 0.90$) at $T = 500\\text{ K}$ radiates to $300\\text{ K}$ room walls. Evaluating each fourth power gives $500^4 = 6.25 \\times 10^{10}\\text{ K}^4$ and $300^4 = 0.81 \\times 10^{10}\\text{ K}^4$, whose difference is $5.44 \\times 10^{10}\\text{ K}^4$. Multiplying by $0.90 \\times 5.67 \\times 10^{-8} \\times 1.0$ yields **`2,776.0 W`**.",
              "trap": "Watch out for the two deadliest radiation mistakes: forgetting to convert degrees Celsius to Kelvin, and computing $(T - T_{\\text{surr}})^4$ instead of $T^4 - T_{\\text{surr}}^4$. In our example, $(500 - 300)^4 = 1.6 \\times 10^9$ is more than $30$ times too small!",
              "problem": "A **$1.0\\text{ m}^2$** panel ($\\varepsilon = 0.90$) at **$500\\text{ K}$** radiates to **$300\\text{ K}$** surroundings ($\\sigma = 5.67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$). Find net radiated power.",
              "answer": "**$2{,}776\\text{ W}$**.",
              "walkthrough": "We are given surface area $A = 1.0\\text{ m}^2$, emissivity $\\varepsilon = 0.90$, panel temperature $T = 500\\text{ K}$, surrounding temperature $T_{\\text{surr}} = 300\\text{ K}$ (both already in absolute Kelvin), and the Stefan–Boltzmann constant $\\sigma = 5.67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$. Because the panel exchanges electromagnetic heat with its surroundings, we use $\\dot{Q}_{\\text{net}} = \\varepsilon \\sigma A (T^4 - T_{\\text{surr}}^4)$. First raise each temperature to the fourth power separately: $500^4 = 6.25 \\times 10^{10}\\text{ K}^4$ and $300^4 = 0.81 \\times 10^{10}\\text{ K}^4$. Subtract them to obtain $T^4 - T_{\\text{surr}}^4 = (6.25 - 0.81) \\times 10^{10} = 5.44 \\times 10^{10}\\text{ K}^4$. Next multiply the front constants: $(0.90)(5.67 \\times 10^{-8})(1.0) = 5.103 \\times 10^{-8}\\text{ W/K}^4$. Finally multiply both parts together: $\\dot{Q}_{\\text{net}} = (5.103 \\times 10^{-8})(5.44 \\times 10^{10}) = 2{,}776.03\\text{ W}$, which rounds to $2{,}776\\text{ W}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Thermal Resistance Networks & Log-Mean Temperature Difference (LMTD)",
          "body": "Real walls never have just bare conduction—heat must fight its way through an inside air film, one or more solid wall layers, and an outside air film. Adding those layers like **series electrical resistors** (an analogy for steady one-dimensional heat flow only—unlike fixed wire resistors, convection resistance changes with wind speed and radiation acts in parallel) gives the total thermal resistance $R_{\\text{th}}$. In heat exchangers where both fluids change temperature as they pass each other, we replace a simple $\\Delta T$ with the **Log-Mean Temperature Difference (LMTD)**.",
          "formulas": [
            {
              "label": "Series Thermal Resistance Network (Conduction + Convection)",
              "eq": "\\begin{aligned} R_{\\text{th}} &= \\frac{1}{h_{\\text{in}} A} + \\frac{L}{k A} + \\frac{1}{h_{\\text{out}} A} \\\\ \\dot{Q} &= \\frac{T_{\\text{in}} - T_{\\text{out}}}{R_{\\text{th}}} \\end{aligned}",
              "vars": [
                [
                  "$R_{\\text{th}}$",
                  "total thermal resistance across the wall and both air films, in kelvins per watt ($\\text{K/W}$)"
                ],
                [
                  "$L, k$",
                  "solid wall thickness in meters ($\\text{m}$) and thermal conductivity in $\\text{W/(m}\\cdot\\text{K)}$"
                ],
                [
                  "$h_{\\text{in}}, h_{\\text{out}}$",
                  "inside and outside convective heat-transfer coefficients, in $\\text{W/(m}^2\\cdot\\text{K)}$"
                ],
                [
                  "$A$",
                  "heat-transfer face area perpendicular to the heat flow, in square meters ($\\text{m}^2$)"
                ]
              ],
              "steps": [
                "Compute each individual resistance in $\\text{K/W}$: solid layer $L / (k A)$ and each fluid boundary film $1 / (h A)$.",
                "Add all series resistances together to get $R_{\\text{th}}$ (if the wall has multiple solid layers, add an extra $L_i / (k_i A)$ term for each layer).",
                "Divide the overall air-to-air temperature difference $\\Delta T = T_{\\text{in}} - T_{\\text{out}}$ by $R_{\\text{th}}$ to find steady heat loss $\\dot{Q}$ in watts."
              ],
              "variations": [
                "**Overall heat-transfer coefficient ($U$):** Notice $R_{\\text{th}} = 1 / (U A)$, so $\\dfrac{1}{U} = \\dfrac{1}{h_{\\text{in}}} + \\dfrac{L}{k} + \\dfrac{1}{h_{\\text{out}}}$ lets you write $\\dot{Q} = U A \\Delta T$ directly.",
                "**Finding an interface temperature:** Once $\\dot{Q}$ is known, each layer's temperature drop is simply $\\Delta T_i = \\dot{Q} R_i$, just like Ohm's law $V_i = I R_i$."
              ],
              "example": "Take the same $0.20\\text{ m}$ concrete wall ($k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, $A = 10\\text{ m}^2$, $\\Delta T = 20^\\circ\\text{C}$) but include air films ($h_{\\text{in}} = 10$ and $h_{\\text{out}} = 25\\text{ W/(m}^2\\cdot\\text{K)}$). Resistances are $0.010 + 0.025 + 0.004 = 0.039\\text{ K/W}$, cutting heat flow from $800\\text{ W}$ down to $20 / 0.039 =$ **`512.8 W`**.",
              "trap": "Never forget the two fluid-film resistances ($1/(hA)$) when a problem gives inside and outside **air temperatures** instead of solid **surface temperatures**. Adding air films always increases $R_{\\text{th}}$ and lowers $\\dot{Q}$.",
              "problem": "A **$0.20\\text{ m}$** concrete wall ($k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, $A = 10\\text{ m}^2$) separates **$30^\\circ\\text{C}$** indoor air ($h_{\\text{in}} = 10\\text{ W/(m}^2\\cdot\\text{K)}$) from **$10^\\circ\\text{C}$** outdoor air ($h_{\\text{out}} = 25\\text{ W/(m}^2\\cdot\\text{K)}$). Find total $R_{\\text{th}}$ and heat loss $\\dot{Q}$.",
              "answer": "**$R_{\\text{th}} = 0.039\\text{ K/W}$** and **$\\dot{Q} = 512.8\\text{ W}$**.",
              "walkthrough": "We are given wall thickness $L = 0.20\\text{ m}$, conductivity $k = 0.80\\text{ W/(m}\\cdot\\text{K)}$, area $A = 10\\text{ m}^2$, inside convection $h_{\\text{in}} = 10\\text{ W/(m}^2\\cdot\\text{K)}$, outside convection $h_{\\text{out}} = 25\\text{ W/(m}^2\\cdot\\text{K)}$, and air-to-air difference $\\Delta T = 30 - 10 = 20\\text{ K}$. Compute each of the three series resistances in $\\text{K/W}$: inside film $R_{\\text{in}} = 1 / (10 \\times 10) = 0.010\\text{ K/W}$; concrete slab $R_{\\text{cond}} = 0.20 / (0.80 \\times 10) = 0.20 / 8.0 = 0.025\\text{ K/W}$; and outside film $R_{\\text{out}} = 1 / (25 \\times 10) = 0.004\\text{ K/W}$. Add all three in series: $R_{\\text{th}} = 0.010 + 0.025 + 0.004 = 0.039\\text{ K/W}$. Finally divide the overall temperature drop by total resistance: $\\dot{Q} = 20\\text{ K} / 0.039\\text{ K/W} = 512.82\\text{ W}$ (about $512.8\\text{ W}$)—notice this is noticeably lower than the $800\\text{ W}$ bare-wall conduction result because the two air films add extra thermal resistance."
            },
            {
              "label": "Heat Exchangers & Log-Mean Temperature Difference (LMTD)",
              "eq": "\\begin{aligned} \\dot{Q} &= U A\\,\\Delta T_{\\text{lm}} \\\\ \\Delta T_{\\text{lm}} &= \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1 / \\Delta T_2)} \\end{aligned}",
              "vars": [
                [
                  "$\\dot{Q}$",
                  "total rate of heat transferred from the hot fluid to the cold fluid, in watts ($\\text{W}$) or kilowatts ($\\text{kW}$)"
                ],
                [
                  "$U, A$",
                  "overall heat-transfer coefficient in $\\text{W/(m}^2\\cdot\\text{K)}$ and total tube/plate exchange surface area in square meters ($\\text{m}^2$)"
                ],
                [
                  "$\\Delta T_1, \\Delta T_2$",
                  "temperature differences $(T_{\\text{hot}} - T_{\\text{cold}})$ measured at the **left end** and the **right end** of the heat exchanger"
                ]
              ],
              "steps": [
                "Sketch the two flow arrows side by side: for **counterflow** (opposite directions), pair $T_{h,\\text{in}} - T_{c,\\text{out}}$ at End 1 and $T_{h,\\text{out}} - T_{c,\\text{in}}$ at End 2; for **parallel flow** (same direction), pair $T_{h,\\text{in}} - T_{c,\\text{in}}$ and $T_{h,\\text{out}} - T_{c,\\text{out}}$.",
                "Compute $\\Delta T_{\\text{lm}} = (\\Delta T_1 - \\Delta T_2) / \\ln(\\Delta T_1 / \\Delta T_2)$ using the **natural logarithm `ln`** (never base-10 `log`). Notice that swapping $\\Delta T_1$ and $\\Delta T_2$ flips both signs and gives the exact same positive answer.",
                "Multiply $U \\times A \\times \\Delta T_{\\text{lm}}$ to obtain heat transfer rate $\\dot{Q}$ (divide by $1{,}000$ for kilowatts)."
              ],
              "variations": [
                "**Why counterflow beats parallel flow:** For the same four inlet and outlet temperatures, counterflow keeps a steadier temperature gap along the tubes, giving a **larger $\\Delta T_{\\text{lm}}$** (so it needs less area $A$) and even allowing the cold exit temperature to rise **above** the hot exit temperature.",
                "**Equal-gap special case ($\\Delta T_1 = \\Delta T_2$):** When both ends have the exact same gap (so $\\ln 1 = 0$), $\\Delta T_{\\text{lm}}$ simply equals that common gap $\\Delta T_1$."
              ],
              "example": "In a counterflow exchanger, hot oil cools from $120^\\circ\\text{C}$ to $60^\\circ\\text{C}$ while cold water warms from $20^\\circ\\text{C}$ to $50^\\circ\\text{C}$. The end gaps are $\\Delta T_1 = 120 - 50 = 70^\\circ\\text{C}$ and $\\Delta T_2 = 60 - 20 = 40^\\circ\\text{C}$, giving $\\Delta T_{\\text{lm}} = 30 / \\ln(70/40) =$ **`53.61 °C`**. With $U = 500\\text{ W/(m}^2\\cdot\\text{K)}$ and $A = 2.0\\text{ m}^2$, heat rate is **`53.61 kW`**.",
              "trap": "Make sure you match temperatures at the **same physical end** of the exchanger! Pairing inlet-to-inlet on a counterflow exchanger gives the parallel-flow LMTD (`39.09 °C` instead of `53.61 °C`), which understates heat transfer by nearly $30\\%$.",
              "problem": "In a **counterflow** heat exchanger ($U = 500\\text{ W/(m}^2\\cdot\\text{K)}$, $A = 2.0\\text{ m}^2$), hot fluid cools from **$120^\\circ\\text{C}$** to **$60^\\circ\\text{C}$** while cold fluid heats from **$20^\\circ\\text{C}$** to **$50^\\circ\\text{C}$**. Find $\\Delta T_{\\text{lm}}$ and heat transfer rate $\\dot{Q}$. Compare with parallel flow.",
              "answer": "Counterflow: **$\\Delta T_{\\text{lm}} = 53.6\\,^\\circ\\text{C}$** and **$\\dot{Q} = 53.6\\text{ kW}$** (parallel flow would give only $39.1\\,^\\circ\\text{C}$).",
              "walkthrough": "We are given a counterflow heat exchanger with $U = 500\\text{ W/(m}^2\\cdot\\text{K)}$, $A = 2.0\\text{ m}^2$, hot stream $120^\\circ\\text{C} \\to 60^\\circ\\text{C}$, and cold stream $20^\\circ\\text{C} \\to 50^\\circ\\text{C}$. Because the streams flow in opposite directions, match hot inlet with cold outlet at End 1 and hot outlet with cold inlet at End 2: $\\Delta T_1 = 120 - 50 = 70^\\circ\\text{C}$ and $\\Delta T_2 = 60 - 20 = 40^\\circ\\text{C}$. Substitute into the LMTD formula: $\\Delta T_{\\text{lm}} = (70 - 40) / \\ln(70 / 40) = 30 / \\ln(1.75)$. Since $\\ln(1.75) = 0.55962$, we obtain $\\Delta T_{\\text{lm}} = 30 / 0.55962 = 53.608^\\circ\\text{C}$ (about $53.6\\,^\\circ\\text{C}$—sensibly just below the arithmetic average $55^\\circ\\text{C}$). Now multiply by $U A$: $\\dot{Q} = (500)(2.0)(53.608) = 53{,}608\\text{ W} = 53.61\\text{ kW}$. By contrast, parallel flow matches $120 - 20 = 100^\\circ\\text{C}$ and $60 - 50 = 10^\\circ\\text{C}$, giving only $90 / \\ln(10) = 39.09^\\circ\\text{C}$."
            }
          ]
        }
      ]
    },
    {
      "id": "fluid-statics",
      "heading": "4. Fluid Mechanics (Statics): Properties, Pressure, Manometers & Buoyancy",
      "lead": "A fluid at rest cannot hold any sideways shear stress; it pushes strictly perpendicular to every wall it touches. That single physical property explains dams, hydraulic lifts, U-tube manometers, and why giant steel ships float.",
      "blocks": [
        {
          "type": "concept",
          "title": "Fluid Properties: Density, Specific Gravity, Bulk Modulus & Viscosity",
          "body": "Before solving pipe or tank problems, you characterize any liquid or gas by three everyday physical traits: how heavy one cubic meter is (**mass density** $\\rho$, **specific weight** $\\gamma$, and **specific gravity** $\\text{SG}$), how stubbornly it resists being squeezed under high pressure (**bulk modulus** $K$), and how thick or syrupy it feels when adjacent layers slide past each other (**dynamic viscosity** $\\mu$ and **kinematic viscosity** $\\nu$).",
          "formulas": [
            {
              "label": "Density, Specific Weight, Specific Gravity & Bulk Modulus",
              "eq": "\\begin{aligned} \\gamma &= \\rho g, \\quad \\text{SG} = \\frac{\\rho}{\\rho_w} \\\\ K &= -\\frac{\\Delta P}{\\Delta V / V} \\end{aligned}",
              "vars": [
                [
                  "$\\rho$",
                  "mass density $m / V$; for pure water at $4^\\circ\\text{C}$, $\\rho_w = 1{,}000\\text{ kg/m}^3 = 1.94\\text{ slug/ft}^3$"
                ],
                [
                  "$\\gamma$",
                  "specific weight $W / V = \\rho g$; for pure water, $\\gamma_w = 9{,}810\\text{ N/m}^3 = 9.81\\text{ kN/m}^3 = 62.4\\text{ lb/ft}^3$"
                ],
                [
                  "$\\text{SG}$",
                  "specific gravity, the dimensionless ratio of a fluid's density to pure water at $4^\\circ\\text{C}$ (mercury is $13.6$; seawater is approximately $1.03$)"
                ],
                [
                  "$K$",
                  "bulk modulus of elasticity in pascals ($\\text{Pa}$) or megapascals ($\\text{MPa}$); the minus sign cancels the negative volume shrinkage $\\Delta V$ so $K$ is always positive"
                ]
              ],
              "steps": [
                "Whenever a problem gives specific gravity ($\\text{SG}$), convert it immediately into density ($\\rho = \\text{SG} \\times 1{,}000\\text{ kg/m}^3$) or specific weight ($\\gamma = \\text{SG} \\times 9.81\\text{ kN/m}^3$).",
                "For bulk modulus $K$, calculate the fractional volume change $\\Delta V / V = (V_2 - V_1) / V_1$, which is negative whenever pressure increases and squeezes the fluid smaller.",
                "Divide $-\\Delta P$ by $\\Delta V / V$; because $\\Delta V / V$ is dimensionless, $K$ automatically comes out in the exact same pressure unit as $\\Delta P$."
              ],
              "variations": [
                "**Compressibility ($\\beta$):** Simply the reciprocal of bulk modulus, $\\beta = 1 / K$, telling you the fractional volume shrinkage per unit of added pressure.",
                "**Specific volume ($v_s$):** The reciprocal of mass density, $v_s = 1 / \\rho$, measured in cubic meters per kilogram ($\\text{m}^3/\\text{kg}$).",
                "**Water's $4^\\circ\\text{C}$ density peak:** Pure liquid water reaches its **maximum density** ($1{,}000\\text{ kg/m}^3$) at **$4^\\circ\\text{C}$** and expands slightly upon freezing, which is why ice floats on top of lakes."
              ],
              "example": "Raising pressure on a liquid by $\\Delta P = 1.0\\text{ MPa}$ squeezes its volume from $1{,}000\\text{ cm}^3$ down to $995\\text{ cm}^3$. The fractional volume change is $-5 / 1{,}000 = -0.005$, so its bulk modulus is $K = -1.0 / (-0.005) =$ **`200 MPa`**.",
              "trap": "Do not drop the minus sign in $K = -\\Delta P / (\\Delta V / V)$, and do not divide by the raw volume change $\\Delta V$ alone—you must divide by the **fractional** volume change $\\Delta V / V$ so that volume units cancel cleanly.",
              "problem": "Raising pressure on a liquid by **$\\Delta P = 1.0\\text{ MPa}$** compresses its volume from **$1{,}000\\text{ cm}^3$** to **$995\\text{ cm}^3$**. Compute its **Bulk Modulus ($K$)**.",
              "answer": "**$200\\text{ MPa}$**.",
              "walkthrough": "We are given a pressure increase $\\Delta P = +1.0\\text{ MPa}$ (megapascals), starting volume $V_1 = 1{,}000\\text{ cm}^3$, and compressed final volume $V_2 = 995\\text{ cm}^3$. Because we want the fluid's resistance to uniform compression, we apply the bulk modulus definition $K = -\\Delta P / (\\Delta V / V_1)$. First compute the volume change: $\\Delta V = V_2 - V_1 = 995 - 1{,}000 = -5\\text{ cm}^3$ (negative because the liquid shrank). Next find the dimensionless fractional shrinkage: $\\Delta V / V_1 = -5\\text{ cm}^3 / 1{,}000\\text{ cm}^3 = -0.005$ (notice that cubic centimeters cancel, so no conversion to cubic meters is needed). Finally substitute into $K$: $K = -(+1.0\\text{ MPa}) / (-0.005) = 1.0 / 0.005 = 200\\text{ MPa}$. Both minus signs cancel to yield a positive stiffness in megapascals."
            },
            {
              "label": "Dynamic Viscosity ($\\mu$) versus Kinematic Viscosity ($\\nu$)",
              "eq": "\\begin{aligned} \\tau &= \\mu \\frac{du}{dy} \\\\ \\nu &= \\frac{\\mu}{\\rho} \\end{aligned}",
              "vars": [
                [
                  "$\\tau$",
                  "viscous shear stress dragging between sliding fluid layers, in pascals ($\\text{Pa} = \\text{N/m}^2$)"
                ],
                [
                  "$du / dy$",
                  "velocity gradient (rate of sideways shear deformation, in $\\text{s}^{-1}$) across the fluid film thickness"
                ],
                [
                  "$\\mu$",
                  "**dynamic (absolute)** viscosity in pascal-seconds ($\\text{Pa}\\cdot\\text{s} = \\text{N}\\cdot\\text{s/m}^2$), where $1\\text{ Poise} = 0.1\\text{ Pa}\\cdot\\text{s}$"
                ],
                [
                  "$\\nu$",
                  "**kinematic** viscosity ($\\mu / \\rho$), with pure space-and-time units of $\\text{m}^2/\\text{s}$ or $\\text{ft}^2/\\text{s}$, where $1\\text{ Stokes} = 10^{-4}\\text{ m}^2/\\text{s}$ and $1\\text{ centistokes (cSt)} = 10^{-6}\\text{ m}^2/\\text{s}$"
                ]
              ],
              "steps": [
                "Inspect the units to identify which viscosity you have: **dynamic viscosity $\\mu$** carries force or mass ($\\text{Pa}\\cdot\\text{s}$ or $\\text{kg/(m}\\cdot\\text{s)}$), whereas **kinematic viscosity $\\nu$** carries only area divided by time ($\\text{m}^2/\\text{s}$).",
                "Convert between the two viscosities using mass density $\\rho$: divide by density to get kinematic viscosity ($\\nu = \\mu / \\rho$), or multiply by density to recover dynamic viscosity ($\\mu = \\rho \\nu$).",
                "For a flat plate sliding at steady speed $v$ across a thin uniform oil gap of thickness $y$, the velocity gradient simplifies to $du / dy = v / y$, so viscous drag force is $F = \\tau A = \\mu A v / y$."
              ],
              "variations": [
                "**Opposite temperature behavior for liquids and gases:** Warming a **liquid** (like engine oil or honey) weakens intermolecular attraction and **decreases** its viscosity so it flows thinner. Warming a **gas** (like air) speeds up random molecular collisions across layers and **increases** its viscosity.",
                "**Ideal fluid versus real fluid:** An idealized inviscid fluid has zero viscosity ($\\mu = 0$) and is incompressible, whereas every real fluid has finite viscosity, sticks to pipe walls (no-slip condition), and forms a curved velocity profile across a pipe.",
                "**Newtonian fluid:** Water, air, and standard mineral oils are Newtonian because $\\mu$ stays constant regardless of shear rate, making the graph of $\\tau$ against $du / dy$ a straight line through the origin."
              ],
              "example": "Water at $20^\\circ\\text{C}$ has dynamic viscosity $\\mu = 1.0 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$ and density $\\rho = 1{,}000\\text{ kg/m}^3$. Dividing dynamic viscosity by density gives kinematic viscosity $\\nu = (1.0 \\times 10^{-3}) / 1{,}000 =$ **`1.0 × 10⁻⁶ m²/s`**, which equals $1\\text{ centistokes (cSt)}$.",
              "trap": "Do not confuse dynamic viscosity $\\mu$ and kinematic viscosity $\\nu$, and watch the temperature-direction question: heating makes liquids **less** viscous, but makes gases **more** viscous.",
              "problem": "Water at $20^\\circ\\text{C}$ has dynamic viscosity **$\\mu = 1.0 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$** and density **$\\rho = 1{,}000\\text{ kg/m}^3$**. Find its kinematic viscosity $\\nu$.",
              "answer": "**$1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$** ($1\\text{ cSt}$).",
              "walkthrough": "We are given water's dynamic (absolute) viscosity $\\mu = 1.0 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}$ and mass density $\\rho = 1{,}000\\text{ kg/m}^3 = 10^3\\text{ kg/m}^3$. Kinematic viscosity is defined as the ratio of dynamic viscosity to fluid density, $\\nu = \\mu / \\rho$, which removes mass from the units. Substitute both values in International System of Units (SI): $\\nu = (1.0 \\times 10^{-3}\\text{ Pa}\\cdot\\text{s}) / (1{,}000\\text{ kg/m}^3)$. Using powers of ten, dividing $10^{-3}$ by $10^{3}$ subtracts the exponents ($-3 - 3 = -6$), giving $\\nu = 1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$. Check the units explicitly: since $1\\text{ Pa}\\cdot\\text{s} = 1\\text{ kg/(m}\\cdot\\text{s)}$, dividing by $\\text{kg/m}^3$ cancels kilograms and leaves $\\text{m}^2/\\text{s}$, which also equals $1\\text{ centistokes (cSt)}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Hydrostatic Pressure, Manometers, Pascal's Law & Buoyancy",
          "body": "Dive deeper into any stationary liquid and the pressure grows strictly in proportion to **vertical depth $h$**, completely unaffected by whether the tank is wide, narrow, or tilted. Pressing on a trapped liquid transmits that pressure increase equally to every wall (**Pascal's law**), allowing hydraulic jacks to multiply force. Meanwhile, placing any object into a fluid triggers an upward **buoyant force** equal to the weight of the fluid pushed aside (**Archimedes' principle**).",
          "formulas": [
            {
              "label": "Hydrostatic Pressure, Multi-Layer Tanks & Manometers",
              "eq": "\\begin{aligned} P &= \\rho g h = \\gamma h \\\\ P_{\\text{abs}} &= P_{\\text{atm}} - P_{\\text{vac}} \\end{aligned}",
              "diagram": {
                "id": "fluid-u-tube-manometer",
                "caption": "U-tube manometer showing how pressure increases by +γh moving downward, decreases by −γh moving upward, and matches across equal elevations inside the same continuous liquid."
              },
              "vars": [
                [
                  "$P$",
                  "hydrostatic gauge pressure at depth $h$ below an open liquid surface, in pascals ($\\text{Pa}$) or kilopascals ($\\text{kPa}$)"
                ],
                [
                  "$\\gamma = \\rho g$",
                  "specific weight of the liquid in $\\text{N/m}^3$ or $\\text{kN/m}^3$ (pure water is $9.81\\text{ kN/m}^3$)"
                ],
                [
                  "$h$",
                  "**vertical** depth in meters ($\\text{m}$); slanted pipe length never enters directly, only vertical elevation change"
                ],
                [
                  "$P_{\\text{vac}}$",
                  "vacuum gauge reading below local atmospheric pressure, where $1\\text{ bar} = 100\\text{ kPa}$ and $1\\text{ standard atmosphere (atm)} = 101.325\\text{ kPa} = 760\\text{ millimeters of mercury (mmHg)}$"
                ]
              ],
              "steps": [
                "For stacked immiscible liquid layers (such as oil or kerosene floating on water), compute $\\gamma_i h_i$ for each vertical layer and add them from top to bottom.",
                "For a U-tube **manometer**, walk step by step from one end to the other: **add** $+\\gamma h$ every time you move **downward**, **subtract** $-\\gamma h$ every time you move **upward**, and jump straight across horizontally at equal elevation only when staying inside the **same continuous fluid**.",
                "When a problem states a **vacuum** reading (such as millimeters of mercury vacuum), compute $P_{\\text{vac}} = \\gamma_{\\text{Hg}} h$ and **subtract** it from atmospheric pressure $P_{\\text{atm}}$."
              ],
              "variations": [
                "**Pressure head ($h$):** Any pressure can be rewritten as an equivalent vertical column height of liquid via $h = P / \\gamma$. For example, $101.325\\text{ kPa}$ equals $101.325 / 9.81 \\approx 10.33\\text{ m}$ of water or $0.760\\text{ m}$ ($760\\text{ mm}$) of mercury.",
                "**Gauge versus absolute pressure:** Positive gauge pressure sits above ambient air ($P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}$), while vacuum pressure sits below ambient air ($P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}}$).",
                "**Hydrostatic paradox:** A wide cone and a skinny vertical tube filled to the exact same vertical depth $h$ with the same liquid produce the exact same bottom pressure $P = \\gamma h$."
              ],
              "example": "An open tank holds $2.8\\text{ m}$ of kerosene ($\\gamma = 8.0\\text{ kN/m}^3$) floating on top of $5.7\\text{ m}$ of water ($\\gamma = 9.81\\text{ kN/m}^3$). Kerosene contributes $8.0 \\times 2.8 = 22.40\\text{ kPa}$ and water contributes $9.81 \\times 5.7 = 55.92\\text{ kPa}$, giving a total bottom gauge pressure of **`78.32 kPa`**.",
              "trap": "Never add a vacuum gauge reading onto atmospheric pressure $P_{\\text{atm}}$. By definition, 'vacuum' means pressure **below** atmospheric pressure, so you must subtract $P_{\\text{vac}}$ from $P_{\\text{atm}}$.",
              "problem": "An open tank holds **$2.8\\text{ m}$** of kerosene ($\\gamma = 8.0\\text{ kN/m}^3$) floating above **$5.7\\text{ m}$** of water ($\\gamma = 9.81\\text{ kN/m}^3$). Find bottom gauge pressure.",
              "answer": "**$78.32\\text{ kPa}$**.",
              "walkthrough": "We are given an open tank (so gauge pressure at the top kerosene surface is $0\\text{ kPa}$) holding two stacked, immiscible liquid layers: kerosene of depth $h_1 = 2.8\\text{ m}$ with specific weight $\\gamma_1 = 8.0\\text{ kN/m}^3$, resting on water of depth $h_2 = 5.7\\text{ m}$ with specific weight $\\gamma_2 = 9.81\\text{ kN/m}^3$. Because hydrostatic pressure builds linearly downward through each layer, total bottom gauge pressure is the sum $P = \\gamma_1 h_1 + \\gamma_2 h_2$. First calculate the kerosene layer contribution: $(8.0\\text{ kN/m}^3)(2.8\\text{ m}) = 22.40\\text{ kN/m}^2 = 22.40\\text{ kPa}$. Next calculate the water layer contribution: $(9.81\\text{ kN/m}^3)(5.7\\text{ m}) = 55.917\\text{ kPa}$. Adding both layers gives $P = 22.40 + 55.917 = 78.317\\text{ kPa}$, which rounds to $78.32\\text{ kPa}$—about three-quarters of one standard atmosphere."
            },
            {
              "label": "Pascal's Law (Hydraulic Press) & Center of Pressure",
              "eq": "\\begin{aligned} \\frac{F_1}{A_1} &= \\frac{F_2}{A_2} \\\\ h_{cp} &= h_{cg} + \\frac{I_{cg}}{h_{cg} A} \\end{aligned}",
              "vars": [
                [
                  "$F_1, F_2$",
                  "input push on the small piston and multiplied lifting force on the large piston, in newtons ($\\text{N}$)"
                ],
                [
                  "$A_1, A_2$",
                  "cross-sectional areas of the two pistons in matching area units ($\\text{m}^2$ or $\\text{cm}^2$); for circular pistons, $A_2 / A_1 = (d_2 / d_1)^2$"
                ],
                [
                  "$h_{cp}, h_{cg}$",
                  "vertical depths from the free surface to the **center of pressure** (where the net hydrostatic force acts) and to the geometric **centroid** of a submerged vertical plate"
                ],
                [
                  "$I_{cg}$",
                  "centroidal area moment of inertia of the submerged flat gate ($\\tfrac{1}{12} b h^3$ for a rectangle; $\\tfrac{\\pi}{64} d^4$ for a circle)"
                ]
              ],
              "steps": [
                "For a **hydraulic press**, equate pressures ($F_1 / A_1 = F_2 / A_2$) to get $F_2 = F_1 (A_2 / A_1)$. Energy is still conserved ($F_1 s_1 = F_2 s_2$), meaning the large piston lifts a heavier load over a proportionally shorter stroke.",
                "For a **submerged flat gate**, find total hydrostatic force by multiplying the pressure at the plate's centroid by the plate's area: $F = \\gamma h_{cg} A$.",
                "Find the exact line of action with $h_{cp} = h_{cg} + I_{cg} / (h_{cg} A)$. Because the added term is always positive, the center of pressure always sits **deeper** than the geometric centroid."
              ],
              "variations": [
                "**Vertical rectangle flush with the water surface (height $H$):** With $h_{cg} = H/2$ and $I_{cg} = b H^3 / 12$, the formula yields $h_{cp} = \\tfrac{H}{2} + \\tfrac{H}{6} = \\tfrac{2}{3} H$—the classic two-thirds depth rule for dam walls.",
                "**Vertical circle flush with the water surface (diameter $d$):** With $h_{cg} = d/2$, $A = \\pi d^2 / 4$, and $I_{cg} = \\pi d^4 / 64$, the offset simplifies cleanly to $d / 8$, placing the center of pressure at depth **`5d/8`** ($0.625\\,d$).",
                "**Inclined submerged flat plate (tilted at angle $\\theta$):** Replace vertical depth $h$ with slant distance $y$ measured down along the plate from the water surface: $y_{cp} = y_{cg} + I_{cg} / (y_{cg} A)$."
              ],
              "example": "In a hydraulic lift with $A_1 = 5\\text{ cm}^2$ and $A_2 = 250\\text{ cm}^2$, the area multiplier is $250 / 5 = 50$, so pushing with $F_1 = 100\\text{ N}$ lifts $F_2 = 100 \\times 50 =$ **`5,000 N`**. Separately, on a vertical circular gate of diameter $d$ touching the free surface, the center of pressure lies at depth $d/2 + d/8 =$ **`5d/8`** ($0.625\\,d$).",
              "trap": "Never place the net hydrostatic force at the geometric centroid $h_{cg}$ of a vertical gate—water pushes harder near the bottom than near the top, which always shifts the center of pressure **below** the centroid.",
              "problem": "A hydraulic lift has piston areas **$A_1 = 5\\text{ cm}^2$** and **$A_2 = 250\\text{ cm}^2$**. What load $F_2$ is lifted by pushing with **$F_1 = 100\\text{ N}$**—and where is the center of pressure on a vertical circular gate of diameter $d$ touching the water surface?",
              "answer": "**$5{,}000\\text{ N}$**; center of pressure sits at depth **$5d/8$** ($0.625\\,d$).",
              "walkthrough": "We solve the two hydrostatics parts in order. First, for the hydraulic lift, we are given input force $F_1 = 100\\text{ N}$ on area $A_1 = 5\\text{ cm}^2$ and output piston area $A_2 = 250\\text{ cm}^2$. By Pascal's law, pressure transmits equally throughout the confined liquid ($F_1 / A_1 = F_2 / A_2$), so $F_2 = F_1 (A_2 / A_1)$. Compute the area ratio first: $250\\text{ cm}^2 / 5\\text{ cm}^2 = 50$ (matching units cancel directly). Multiply by the input force: $F_2 = (100\\text{ N})(50) = 5{,}000\\text{ N}$. Second, for a vertical circular gate of diameter $d$ touching the water surface, the centroid sits at depth $h_{cg} = d/2$, area is $A = \\pi d^2 / 4$, and centroidal moment of inertia is $I_{cg} = \\pi d^4 / 64$. Compute the offset term: $I_{cg} / (h_{cg} A) = (\\pi d^4 / 64) / [(d/2)(\\pi d^2 / 4)] = (\\pi d^4 / 64) / (\\pi d^3 / 8) = d / 8$. Adding $h_{cg} + d/8 = 4d/8 + d/8 = 5d/8 = 0.625\\,d$ confirms the center of pressure sits below the center."
            },
            {
              "label": "Archimedes' Principle & Floating Fraction",
              "eq": "\\begin{aligned} F_B &= \\rho_f g V_{\\text{sub}} \\\\ \\frac{V_{\\text{sub}}}{V_{\\text{tot}}} &= \\frac{\\text{SG}_{\\text{obj}}}{\\text{SG}_{\\text{fluid}}} \\end{aligned}",
              "vars": [
                [
                  "$F_B$",
                  "upward buoyant force acting through the centroid of the displaced fluid volume (the center of buoyancy), in newtons ($\\text{N}$)"
                ],
                [
                  "$\\rho_f$",
                  "mass density of the **surrounding fluid** (never the object's density), in $\\text{kg/m}^3$"
                ],
                [
                  "$V_{\\text{sub}}$",
                  "volume of the **submerged** portion of the object only, equal to the volume of fluid pushed aside, in $\\text{m}^3$"
                ],
                [
                  "$\\text{SG}_{\\text{obj}}, \\text{SG}_{\\text{fluid}}$",
                  "specific gravities (SG) of the floating body and the surrounding liquid"
                ]
              ],
              "steps": [
                "First decide whether the body is **floating freely** (so upward buoyancy exactly balances total weight, $F_B = W_{\\text{obj}}$) or **fully submerged** (so $V_{\\text{sub}} = V_{\\text{tot}}$).",
                "For a floating body, equate $F_B = W_{\\text{obj}}$ to get the submerged volume fraction immediately: $V_{\\text{sub}} / V_{\\text{tot}} = \\text{SG}_{\\text{obj}} / \\text{SG}_{\\text{fluid}}$.",
                "Check carefully whether the exam asks for the **submerged** fraction or the **exposed** (above-water) fraction. For exposed fraction, subtract from $1$: $\\text{Exposed} = 1 - (\\text{SG}_{\\text{obj}} / \\text{SG}_{\\text{fluid}})$."
              ],
              "variations": [
                "**Apparent weight underwater:** Hanging a heavy stone underwater makes a spring scale read lighter by $F_B$: $W_{\\text{apparent}} = W_{\\text{air}} - F_B$. That gives a fast lab formula for a dense solid's specific gravity: $\\text{SG}_{\\text{solid}} = W_{\\text{air}} / (W_{\\text{air}} - W_{\\text{water}})$.",
                "**Float, hover, or sink test:** A body floats if $\\rho_{\\text{obj}} < \\rho_f$, hovers at neutral buoyancy if $\\rho_{\\text{obj}} = \\rho_f$, and sinks to the bottom if $\\rho_{\\text{obj}} > \\rho_f$.",
                "**Stability of a floating ship:** A floating hull rights itself after tilting when its **metacenter ($M$)** lies **above** its center of gravity ($G$), meaning metacentric height $\\text{GM} > 0$."
              ],
              "example": "An iceberg with specific gravity $\\text{SG} = 0.922$ floats in seawater with $\\text{SG} = 1.03$. Dividing $0.922 / 1.03 = 0.8951$ shows that $89.51\\%$ sits underwater, leaving $100\\% - 89.51\\% =$ **`10.49%`** (approximately $10.5\\%$) visible above the sea surface.",
              "trap": "Always check whether the question asks for **submerged percentage** ($89.5\\%$) or **exposed percentage** ($10.5\\%$), and never plug the object's density into $F_B = \\rho_f g V_{\\text{sub}}$—buoyancy always uses the **fluid's** density.",
              "problem": "An iceberg ($\\text{SG} = 0.922$) floats in seawater ($\\text{SG} = 1.03$). What percentage of its volume sticks **above** the water surface?",
              "answer": "**$10.5\\%$** ($10.49\\%$) exposed above water.",
              "walkthrough": "We are given an iceberg with specific gravity $\\text{SG}_{\\text{ice}} = 0.922$ floating freely in seawater with specific gravity $\\text{SG}_{\\text{sea}} = 1.03$. Because the iceberg floats in equilibrium, upward buoyant force equals total weight ($\\rho_{\\text{sea}} g V_{\\text{sub}} = \\rho_{\\text{ice}} g V_{\\text{tot}}$), which simplifies to the submerged fraction $V_{\\text{sub}} / V_{\\text{tot}} = \\text{SG}_{\\text{ice}} / \\text{SG}_{\\text{sea}}$. Substitute the two specific gravities: $0.922 / 1.03 = 0.89515$, meaning $89.51\\%$ of the iceberg's volume lies below the waterline. The question asks for the percentage sticking **above** the surface, so subtract the submerged percentage from $100\\%$: $100\\% - 89.51\\% = 10.49\\%$, which rounds to $10.5\\%$. This matches the famous saying that you only see the tip—roughly one-tenth—of an iceberg."
            }
          ]
        }
      ]
    },
    {
      "id": "fluid-dynamics",
      "heading": "5. Fluid Dynamics: Continuity, Bernoulli, Pipe Loss & Pumps/Turbines",
      "lead": "Once fluid begins moving through pipes, nozzles, or penstocks, three core principles solve almost every problem: conservation of mass (**Continuity**), conservation of mechanical energy (**Bernoulli's equation**), and real-world friction loss (**Darcy–Weisbach**).",
      "blocks": [
        {
          "type": "concept",
          "title": "Continuity, Bernoulli's Equation, Torricelli, Pipe Loss & Hydraulic Power",
          "body": "Pinch the end of a garden hose and the same volume of water must squeeze through a narrower opening, forcing it to shoot out much faster (**Continuity**). Where the flowing stream speeds up, its static pressure drops to pay for that extra kinetic energy (**Bernoulli's equation**). In real pipelines, wall friction steadily drains usable energy head (**Darcy–Weisbach**), pumps put head back into the water, and hydroelectric turbines extract head to spin electrical generators.",
          "formulas": [
            {
              "label": "Continuity Equation & Circular Pipe $d^2$ Warning",
              "eq": "\\begin{aligned} Q &= A_1 v_1 = A_2 v_2 \\\\ \\frac{v_2}{v_1} &= \\left(\\frac{d_1}{d_2}\\right)^2 \\end{aligned}",
              "vars": [
                [
                  "$Q$",
                  "volumetric flow rate (discharge) in cubic meters per second ($\\text{m}^3/\\text{s}$), where $1\\text{ m}^3/\\text{s} = 1{,}000\\text{ liters per second (L/s)}$ and $1\\text{ ft}^3 = 7.48\\text{ gallons}$"
                ],
                [
                  "$A_1, A_2$",
                  "inner cross-sectional flow areas at sections 1 and 2 in $\\text{m}^2$; for a circular pipe, $A = \\tfrac{\\pi}{4} d^2 = \\pi r^2$"
                ],
                [
                  "$v_1, v_2$",
                  "average fluid velocities at sections 1 and 2, in meters per second ($\\text{m/s}$)"
                ],
                [
                  "$d_1, d_2$",
                  "inner pipe diameters at sections 1 and 2, in any matching length unit (millimeters, centimeters, inches, or meters)"
                ]
              ],
              "steps": [
                "Apply conservation of volume for an incompressible liquid: $Q = A_1 v_1 = A_2 v_2$.",
                "Whenever a circular pipe narrows or widens, express the area ratio as the **squared** diameter ratio: $v_2 = v_1 (d_1 / d_2)^2$.",
                "At any pipe tee or branching manifold, total volumetric flow entering the junction equals total volumetric flow leaving it ($Q_1 = Q_2 + Q_3$)."
              ],
              "variations": [
                "**Halving a pipe's diameter ($d_2 = d_1 / 2$):** Cross-sectional area drops by a factor of $2^2 = 4$, so average fluid speed **quadruples ($4\\times$)** rather than merely doubling.",
                "**Compressible gas continuity:** When density changes along a duct, use mass flow conservation instead: $\\dot{m} = \\rho_1 A_1 v_1 = \\rho_2 A_2 v_2$.",
                "**United States customary pipe units:** Convert gallons per minute ($\\text{gpm}$) to cubic feet per second ($\\text{cfs}$) by dividing by $60 \\times 7.48 = 448.8$, then divide by area in square feet (converting pipe diameter from inches to feet by dividing by $12$)."
              ],
              "example": "Water moves at $v_1 = 2.0\\text{ m/s}$ inside a $100\\text{ mm}$ diameter pipe that narrows to $50\\text{ mm}$. The diameter ratio is $100 / 50 = 2$, squaring gives $2^2 = 4$, and multiplying $2.0 \\times 4$ gives exit speed $v_2 =$ **`8.0 m/s`**.",
              "trap": "The single most common continuity error is forgetting to **square** the diameter ratio. Cutting a circular pipe's diameter in half makes water travel **$4\\times$ faster**, not $2\\times$ faster.",
              "problem": "Water flows at **$2.0\\text{ m/s}$** through a **$100\\text{ mm}$** diameter pipe that contracts to **$50\\text{ mm}$**. Find exit velocity $v_2$.",
              "answer": "**$8.0\\text{ m/s}$**.",
              "walkthrough": "We are given inlet velocity $v_1 = 2.0\\text{ m/s}$, inlet inner diameter $d_1 = 100\\text{ mm}$, and narrowed exit diameter $d_2 = 50\\text{ mm}$ for incompressible water flow. Because liquid density is constant, steady mass conservation gives $A_1 v_1 = A_2 v_2$. Substituting circular area $A = \\tfrac{\\pi}{4} d^2$ cancels $\\tfrac{\\pi}{4}$ on both sides, yielding $v_2 = v_1 (d_1 / d_2)^2$. Notice that $d_1$ and $d_2$ are both in millimeters, so their units cancel directly without converting to meters. First divide the diameters: $d_1 / d_2 = 100\\text{ mm} / 50\\text{ mm} = 2.0$. Next square that ratio: $(2.0)^2 = 4.0$ (halving diameter cuts flow area to one-quarter). Finally multiply by the inlet speed: $v_2 = (2.0\\text{ m/s})(4.0) = 8.0\\text{ m/s}$. Sanity check: squeezing flow into one-quarter the area must multiply speed by four."
            },
            {
              "label": "Bernoulli's Equation (Energy Conservation Along a Streamline)",
              "eq": "\\frac{P_1}{\\gamma} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\gamma} + \\frac{v_2^2}{2g} + z_2",
              "diagram": {
                "id": "fluid-bernoulli-egl-hgl",
                "caption": "Flowing pipe profile illustrating how the Energy Grade Line (EGL) lies above the Hydraulic Grade Line (HGL) by the velocity head v²/(2g), while a pipe constriction increases speed and drops static pressure."
              },
              "vars": [
                [
                  "$P / \\gamma$",
                  "pressure head in meters ($\\text{m}$), representing flow-pressure energy per unit weight of fluid"
                ],
                [
                  "$v^2 / (2g)$",
                  "velocity head in meters ($\\text{m}$), representing kinetic energy per unit weight of fluid"
                ],
                [
                  "$z$",
                  "elevation head in meters ($\\text{m}$), representing gravitational potential energy height above a chosen datum"
                ],
                [
                  "$\\gamma = \\rho g$",
                  "fluid specific weight in $\\text{N/m}^3$ ($9{,}810\\text{ N/m}^3$ for pure water)"
                ]
              ],
              "steps": [
                "Choose two convenient points (1 and 2) along the same streamline, then cross out terms that vanish: gauge pressure is zero ($P = 0$) at any surface open to the atmosphere, velocity is nearly zero ($v \\approx 0$) at the top of a wide tank, and $z_1 = z_2$ cancels on a horizontal pipe.",
                "When a real pipeline includes a pump ($h_p$), a turbine ($h_t$), or friction head loss ($h_L$), expand Bernoulli's equation into the Extended Energy Equation: $H_1 + h_p - h_t - h_L = H_2$.",
                "Keep all terms in the exact same energy unit—either all in **meters of head** ($P/\\gamma + v^2/(2g) + z$) or all in **pascals** ($P + \\tfrac{1}{2} \\rho v^2 + \\rho g z$)."
              ],
              "variations": [
                "**Horizontal-pipe pressure form ($z_1 = z_2$):** Solving for downstream pressure gives $P_2 = P_1 + \\tfrac{1}{2}\\rho(v_1^2 - v_2^2) = P_1 - \\tfrac{1}{2}\\rho(v_2^2 - v_1^2)$. Whenever fluid speeds up ($v_2 > v_1$), static pressure must drop—known as the **Venturi effect**.",
                "**Energy Grade Line (EGL) versus Hydraulic Grade Line (HGL):** The energy grade line ($\\text{EGL} = P/\\gamma + v^2/(2g) + z$) always lies above the hydraulic grade line ($\\text{HGL} = P/\\gamma + z$) by exactly the velocity head $v^2 / (2g)$.",
                "**Pitot tube velocity measurement:** Bringing moving fluid to a smooth stop ($v_2 = 0$) at a stagnation tip converts kinetic energy into extra pressure, letting you measure flow speed via $v = \\sqrt{2(P_{\\text{stag}} - P_{\\text{static}}) / \\rho}$."
              ],
              "example": "Water ($\\rho = 1{,}000\\text{ kg/m}^3$) in a horizontal reducer speeds up from $v_1 = 2\\text{ m/s}$ (at $P_1 = 200\\text{ kPa}$) to $v_2 = 8\\text{ m/s}$. Dynamic pressure increases by $\\tfrac{1}{2}(1{,}000)(64 - 4) = 30{,}000\\text{ Pa} = 30\\text{ kPa}$, so static pressure drops to $P_2 = 200 - 30 =$ **`170 kPa`**.",
              "trap": "When using Bernoulli's pressure form alongside pressures in **kilopascals ($\\text{kPa}$)**, remember that $\\tfrac{1}{2}\\rho v^2$ with $\\rho = 1{,}000\\text{ kg/m}^3$ comes out in **pascals ($\\text{Pa}$)**. Divide by $1{,}000$ to convert to kilopascals before subtracting from $P_1$.",
              "problem": "Water ($\\rho = 1{,}000\\text{ kg/m}^3$) in a horizontal reducer speeds up from **$2\\text{ m/s}$** ($P_1 = 200\\text{ kPa}$) to **$8\\text{ m/s}$**. Find static pressure $P_2$.",
              "answer": "**$170\\text{ kPa}$**.",
              "walkthrough": "We are given water density $\\rho = 1{,}000\\text{ kg/m}^3$, inlet speed $v_1 = 2\\text{ m/s}$, inlet static pressure $P_1 = 200\\text{ kPa}$, and exit speed $v_2 = 8\\text{ m/s}$ inside a horizontal pipe reducer ($z_1 = z_2$). Assuming steady, frictionless, incompressible flow, the elevation terms cancel out of Bernoulli's equation in pressure form, leaving $P_2 = P_1 - \\tfrac{1}{2}\\rho(v_2^2 - v_1^2)$. First square both velocities and subtract: $v_2^2 - v_1^2 = 8^2 - 2^2 = 64 - 4 = 60\\text{ m}^2/\\text{s}^2$. Next compute the kinetic pressure change in pascals: $\\tfrac{1}{2}(1{,}000\\text{ kg/m}^3)(60\\text{ m}^2/\\text{s}^2) = 500 \\times 60 = 30{,}000\\text{ Pa}$. Convert pascals to kilopascals by dividing by $1{,}000$ to get $30.0\\text{ kPa}$. Finally subtract from the inlet pressure: $P_2 = 200\\text{ kPa} - 30\\text{ kPa} = 170\\text{ kPa}$. Sanity check: speeding up must lower static pressure, so dropping from $200\\text{ kPa}$ to $170\\text{ kPa}$ makes full physical sense."
            },
            {
              "label": "Torricelli's Theorem (Tank Orifice Speed & Flow)",
              "eq": "\\begin{aligned} v &= C_v \\sqrt{2 g h} \\\\ Q &= C_d A_o \\sqrt{2 g h} \\end{aligned}",
              "vars": [
                [
                  "$v$",
                  "jet exit velocity streaming out of an orifice or hole at vertical depth $h$ below the free surface, in meters per second ($\\text{m/s}$)"
                ],
                [
                  "$h$",
                  "vertical liquid depth measured straight down from the open surface to the center of the orifice, in meters ($\\text{m}$)"
                ],
                [
                  "$C_v, C_c, C_d$",
                  "velocity coefficient, contraction coefficient, and discharge coefficient ($C_d = C_v C_c$); an ideal frictionless nozzle has $C_v = C_d = 1$"
                ],
                [
                  "$A_o$",
                  "cross-sectional area of the orifice opening, in square meters ($\\text{m}^2$)"
                ]
              ],
              "steps": [
                "Measure the vertical head $h$ (in meters) from the free liquid surface straight down to the centerline of the opening.",
                "Calculate the ideal frictionless jet speed $v_{\\text{ideal}} = \\sqrt{2 g h}$—the exact same speed a stone reaches after falling freely through height $h$.",
                "Multiply by velocity coefficient $C_v$ to get actual jet speed, or multiply by $C_d A_o$ to get actual volumetric discharge $Q$."
              ],
              "variations": [
                "**Pressurized closed tank:** If compressed air sits above the liquid at gauge pressure $P_{\\text{air,gauge}}$, add its equivalent liquid pressure head to the depth: $h_{\\text{eff}} = h + P_{\\text{air,gauge}} / \\gamma$.",
                "**Horizontal jet distance (projectile motion link):** A jet shooting horizontally from an orifice at depth $h$ and height $y$ above the floor lands at distance $x = v \\sqrt{2y / g} = 2\\sqrt{h y}$. Maximum horizontal reach occurs when the hole is halfway down the tank ($h = H / 2$).",
                "**Vena contracta:** As water squeezes through a sharp-edged opening, the jet narrows slightly just outside the wall to area $A_{\\text{jet}} = C_c A_o$ (typically $C_c \\approx 0.62$)."
              ],
              "example": "Water pours from an ideal frictionless orifice ($C_v = 1$) located $h = 5.0\\text{ m}$ below the open surface of a wide tank. Multiplying $2 \\times 9.81 \\times 5.0 = 98.1$ and taking the square root yields exit speed $v = \\sqrt{98.1} =$ **`9.90 m/s`**.",
              "trap": "Always measure $h$ from the **top liquid surface down to the hole**, not from the floor up to the hole! Measuring from the bottom up only enters when calculating projectile falling time to the floor.",
              "problem": "Water discharges from an ideal orifice ($C_v = 1$) situated **$h = 5.0\\text{ m}$** below the free surface of a wide open tank. Find jet velocity $v$.",
              "answer": "**$9.90\\text{ m/s}$**.",
              "walkthrough": "We are given vertical water depth $h = 5.0\\text{ m}$ above an ideal orifice ($C_v = 1$) in a wide open tank, with gravitational acceleration $g = 9.81\\text{ m/s}^2$. Applying Bernoulli's equation between the slow-moving open top surface ($P_1 = 0$, $v_1 \\approx 0$, $z_1 = h$) and the open atmospheric jet ($P_2 = 0$, $z_2 = 0$) produces Torricelli's theorem: $v = C_v \\sqrt{2 g h}$. First compute the product inside the square root: $2 \\times g \\times h = 2(9.81\\text{ m/s}^2)(5.0\\text{ m})$. Multiply $2 \\times 5.0 = 10.0$ first, then $10.0 \\times 9.81 = 98.1\\text{ m}^2/\\text{s}^2$. Taking the square root gives $v = (1)\\sqrt{98.1} = 9.9045\\text{ m/s}$, which rounds to $9.90\\text{ m/s}$. Sanity check: since $\\sqrt{100} = 10$, $\\sqrt{98.1}$ must sit just slightly below $10\\text{ m/s}$, confirming our arithmetic."
            },
            {
              "label": "Reynolds Number ($Re$) & Darcy–Weisbach Head Loss ($h_f$)",
              "eq": "\\begin{aligned} Re &= \\frac{\\rho v D}{\\mu} = \\frac{v D}{\\nu} \\\\ h_f &= f \\frac{L}{D} \\frac{v^2}{2g} \\end{aligned}",
              "vars": [
                [
                  "$Re$",
                  "dimensionless Reynolds number comparing inertial momentum forces against viscous friction forces"
                ],
                [
                  "$D, L$",
                  "inner pipe diameter and straight pipe length, both in meters ($\\text{m}$)"
                ],
                [
                  "$f$",
                  "dimensionless Darcy friction factor read from the **Moody diagram** (for smooth laminar pipe flow, $f = 64 / Re$ exactly)"
                ],
                [
                  "$h_f$",
                  "major friction head loss along a straight pipe run, in meters ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Compute the Reynolds number $Re = v D / \\nu$ (or $\\rho v D / \\mu$) using strictly consistent International System of Units (SI) so every unit cancels.",
                "Classify the pipe flow regime: **laminar** if $Re < 2{,}100$ (smooth, orderly layers; some references use $2{,}300$), **transitional** between $2{,}100$ and $4{,}000$, and **turbulent** if $Re > 4{,}000$ (swirling eddies).",
                "Substitute $f$, $L$, $D$, and $v$ into the Darcy–Weisbach equation $h_f = f (L / D) (v^2 / 2g)$ to obtain friction head loss in meters."
              ],
              "variations": [
                "**Laminar pipe friction rule:** When $Re < 2{,}100$, Darcy friction factor is strictly $f = 64 / Re$—pipe wall roughness $\\varepsilon$ has zero effect in laminar flow.",
                "**Non-circular ducts (hydraulic diameter):** For a square air duct or rectangular channel, replace circular diameter $D$ with hydraulic diameter $D_h = 4 A / P_{\\text{wet}}$ (four times cross-sectional flow area divided by wetted perimeter).",
                "**Minor losses at fittings:** Valves, bends, and sudden contractions add local head losses $h_m = K_L \\dfrac{v^2}{2g}$, which add directly onto major loss $h_f$ to give total head loss $h_L$."
              ],
              "example": "Water ($\\nu = 1.0 \\times 10^{-6}\\text{ m}^2/\\text{s}$) moves at $v = 2.0\\text{ m/s}$ inside a pipe of diameter $D = 0.10\\text{ m}$ and length $L = 50\\text{ m}$ with $f = 0.02$. Here $Re = (2.0)(0.10) / 10^{-6} =$ **`200,000` (turbulent)**, $L / D = 500$, and $v^2 / (2g) = 4 / 19.62 = 0.2039\\text{ m}$, giving $h_f = 0.02(500)(0.2039) =$ **`2.04 m`**.",
              "trap": "Do not confuse the **Darcy friction factor $f$** with the **Fanning friction factor $f_F$**: $f_{\\text{Darcy}} = 4 f_{\\text{Fanning}}$. Standard Moody charts and Engineering Sciences and Allied Subjects (ESAS) board exams always use Darcy $f$ with $h_f = f (L / D) (v^2 / 2g)$.",
              "problem": "Water ($\\nu = 10^{-6}\\text{ m}^2/\\text{s}$) flows at **$2.0\\text{ m/s}$** in a **$0.10\\text{ m}$** diameter, **$50\\text{ m}$** long pipe ($f = 0.02$). Find Reynolds number $Re$, flow regime, and friction head loss $h_f$.",
              "answer": "**$Re = 200{,}000$ (turbulent)**; **$h_f = 2.04\\text{ m}$**.",
              "walkthrough": "We are given water kinematic viscosity $\\nu = 10^{-6}\\text{ m}^2/\\text{s}$, average velocity $v = 2.0\\text{ m/s}$, inner pipe diameter $D = 0.10\\text{ m}$, pipe length $L = 50\\text{ m}$, and Darcy friction factor $f = 0.02$. First find the Reynolds number using $Re = v D / \\nu$. The numerator is $(2.0\\text{ m/s})(0.10\\text{ m}) = 0.20\\text{ m}^2/\\text{s}$, and dividing by $10^{-6}\\text{ m}^2/\\text{s}$ gives $Re = 0.20 \\times 10^6 = 200{,}000$. Because $200{,}000$ is far above $4{,}000$, the flow is strongly **turbulent**. Next compute friction head loss with Darcy–Weisbach, $h_f = f (L / D) (v^2 / (2g))$. Evaluate each factor separately: length-to-diameter ratio $L / D = 50 / 0.10 = 500$, and velocity head $v^2 / (2g) = (2.0)^2 / (2 \\times 9.81) = 4.0 / 19.62 = 0.20387\\text{ m}$. Now multiply all three pieces: $0.02 \\times 500 = 10.0$, and $10.0 \\times 0.20387\\text{ m} = 2.039\\text{ m}$, which rounds cleanly to $2.04\\text{ m}$."
            },
            {
              "label": "Hydraulic Power, Pumps & Turbines",
              "eq": "\\begin{aligned} P_w &= \\gamma Q H = \\rho g Q H \\\\ \\eta_{\\text{pump}} &= \\frac{P_w}{P_{\\text{shaft}}} \\\\ \\eta_{\\text{turb}} &= \\frac{P_{\\text{shaft}}}{P_w} \\end{aligned}",
              "vars": [
                [
                  "$P_w$",
                  "hydraulic (water) power added to the flow by a pump or delivered by water to a turbine; lands directly in kilowatts ($\\text{kW}$) when $\\gamma$ is in $\\text{kN/m}^3$"
                ],
                [
                  "$Q$",
                  "volumetric flow rate in cubic meters per second ($\\text{m}^3/\\text{s}$)"
                ],
                [
                  "$H$",
                  "net head added by a pump ($h_p$) or net head driving a turbine ($h_t$), in meters ($\\text{m}$)"
                ],
                [
                  "$\\eta_{\\text{pump}}, \\eta_{\\text{turb}}$",
                  "machine efficiency entered as a decimal strictly less than $1$; watch carefully whether to multiply or divide"
                ]
              ],
              "steps": [
                "First compute water power $P_w = \\gamma Q H$. Using $\\gamma = 9.81\\text{ kN/m}^3$, $Q$ in $\\text{m}^3/\\text{s}$, and $H$ in meters automatically gives **kilowatts ($\\text{kW}$)** because $\\text{kN}\\cdot\\text{m/s} = \\text{kW}$.",
                "For a **pump**, mechanical friction means the driving motor must supply **more** shaft power than the water receives, so **divide** by efficiency: $P_{\\text{shaft}} = P_w / \\eta_{\\text{pump}}$.",
                "For a **turbine**, friction means the spinning shaft delivers **less** output power than the falling water contains, so **multiply** by efficiency: $P_{\\text{shaft}} = \\eta_{\\text{turb}} P_w$."
              ],
              "variations": [
                "**Adding motor or generator efficiency:** For a complete wire-to-water pump system, divide by both efficiencies ($P_{\\text{elec}} = P_w / (\\eta_{\\text{pump}} \\eta_{\\text{motor}})$). For a hydroelectric generator plant, multiply by both ($P_{\\text{elec}} = \\eta_{\\text{turb}} \\eta_{\\text{gen}} \\gamma Q H$).",
                "**Pump affinity laws (varying shaft speed $N$ with fixed impeller diameter $D$):** Flow scales linearly ($Q \\propto N$), head scales with speed squared ($H \\propto N^2$), and power scales with speed **cubed** ($P \\propto N^3$)—meaning doubling revolutions per minute (RPM) multiplies required pump power by $8\\times$.",
                "**Horsepower conversion:** Remember $1\\text{ horsepower (hp)} = 746\\text{ W} = 0.746\\text{ kW} = 550\\text{ ft}\\cdot\\text{lb/s}$."
              ],
              "example": "A pump lifts $Q = 0.05\\text{ m}^3/\\text{s}$ of water through net head $H = 20\\text{ m}$ at $\\eta_{\\text{pump}} = 80\\%$. Water power is $P_w = (9.81)(0.05)(20) =$ **`9.81 kW`**, and dividing by $0.80$ gives required shaft input power $9.81 / 0.80 =$ **`12.26 kW`**.",
              "trap": "Never multiply a pump by $\\eta$ or divide a turbine by $\\eta$. Always run a one-second common-sense check: real-world losses force a **pump** to demand **more** input power than water power, and force a **turbine** to deliver **less** output power than water power.",
              "problem": "**Decision Pair (Pump versus Turbine Efficiency):** A pump lifts **$Q = 0.05\\text{ m}^3/\\text{s}$** of water across **$H = 20\\text{ m}$** at **$\\eta = 80\\%$**. Compute water power and required motor shaft power.",
              "answer": "Water power **$9.81\\text{ kW}$**; required shaft input **$12.26\\text{ kW}$**.",
              "walkthrough": "We are given water discharge $Q = 0.05\\text{ m}^3/\\text{s}$, net pumping head $H = 20\\text{ m}$, specific weight of water $\\gamma = 9.81\\text{ kN/m}^3$, and pump efficiency $\\eta_{\\text{pump}} = 80\\% = 0.80$. First calculate the hydraulic power delivered to the water using $P_w = \\gamma Q H$. Multiply $Q \\times H$ first: $(0.05\\text{ m}^3/\\text{s})(20\\text{ m}) = 1.00\\text{ m}^4/\\text{s}$, and then multiply by $\\gamma = 9.81\\text{ kN/m}^3$ to get $P_w = 9.81\\text{ kN}\\cdot\\text{m/s} = 9.81\\text{ kW}$. Next find the motor shaft power needed to drive the pump. Because internal friction wastes $20\\%$ of input energy, shaft input must be **larger** than water power, so we divide by efficiency: $P_{\\text{shaft}} = P_w / \\eta_{\\text{pump}} = 9.81 / 0.80 = 12.2625\\text{ kW}$, which rounds to $12.26\\text{ kW}$ (by contrast, an $80\\%$ **turbine** under the same flow and head would multiply by $0.80$ and output only $7.85\\text{ kW}$)."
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
              "Impulse turbine where high-speed water jets strike curved buckets open to the air",
              "**Very High Head**, Low Flow",
              "Steep mountain hydroelectric drops such as Maria Cristina and Benguet plants"
            ],
            [
              "**Francis Turbine**",
              "Reaction, mixed-flow turbine (water enters radially and leaves axially along the shaft)",
              "**Medium Head**, Medium Flow",
              "Most large storage-dam powerhouses such as Magat, San Roque, and Angat"
            ],
            [
              "**Kaplan / Propeller**",
              "Reaction, **axial-flow** turbine (water flows parallel to the rotating shaft)",
              "**Low Head**, Very High Flow",
              "Wide run-of-river barrages; Kaplan's adjustable blade pitch preserves high efficiency across changing flows"
            ],
            [
              "**Centrifugal Pump**",
              "Rotating impeller flings liquid radially outward to build pressure and velocity head",
              "General high-flow, medium-head pumping",
              "Power-plant cooling loops, building water boosters, and fire-protection pumps"
            ]
          ],
          "problem": "**Decision Pair (Hydro Turbine Selection):** Site A is a mountain dam with **$450\\text{ m}$ head** and low flow; Site B is a wide river barrage with **$12\\text{ m}$ head** and huge flow. Which hydro turbine fits each site?",
          "answer": "Site A uses a **Pelton** impulse wheel (very high head, low flow); Site B uses a **Kaplan / Propeller** axial-flow reaction turbine (low head, huge flow).",
          "walkthrough": "Hydroelectric turbine selection matches the waterfall's height (head) and river volume (discharge) to runner geometry. At Site A ($450\\text{ m}$ steep mountain drop, low flow), water arrives with huge pressure energy that a nozzle converts into a thin, ultra-fast jet; a **Pelton wheel** impulse turbine captures that jet cleanly without needing a massive pressurized casing. At Site B ($12\\text{ m}$ low river drop, enormous flow), you need a wide-open passage that lets huge water volume sweep parallel to the shaft with minimal blockage; a **Kaplan or Propeller** axial-flow reaction turbine fits best. In between those two extremes (medium head and medium flow), **Francis** mixed-flow reaction turbines dominate large dams. Across all reaction turbines and centrifugal pumps, engineers must also guard against **cavitation**, which begins whenever local static liquid pressure drops below the liquid's vapor pressure."
        },
        {
          "type": "concept",
          "title": "Pump Affinity Laws, Cavitation (NPSH), Orifice Flow & Manning's Open Channels",
          "body": "Beyond basic Bernoulli and pipe friction, board exams frequently test four applied hydraulics tools: **pump affinity laws** (how changing motor speed transforms flow, head, and power), **Net Positive Suction Head (NPSH)** (preventing destructive boiling bubbles called **cavitation**), real **orifice coefficients** (why real jets shrink and slow down), and **Manning's equation** for gravity-driven open channels like canals and storm drains.",
          "formulas": [
            {
              "label": "Pump Affinity Laws (Speed Change, Same Impeller)",
              "eq": "\\frac{Q_2}{Q_1} = \\frac{N_2}{N_1}, \\quad \\frac{H_2}{H_1} = \\left(\\frac{N_2}{N_1}\\right)^2, \\quad \\frac{P_2}{P_1} = \\left(\\frac{N_2}{N_1}\\right)^3",
              "vars": [
                [
                  "$N_1, N_2$",
                  "original and new pump rotational speeds, in revolutions per minute (RPM) or radians per second"
                ],
                [
                  "$Q_1, Q_2$",
                  "volumetric flow rate (scales **linearly** with speed ratio)"
                ],
                [
                  "$H_1, H_2$",
                  "developed pump head in meters (scales with speed ratio **squared**)"
                ],
                [
                  "$P_1, P_2$",
                  "required shaft power in kilowatts or horsepower (scales with speed ratio **cubed**)"
                ]
              ],
              "steps": [
                "First form the dimensionless speed ratio $r = N_2 / N_1$.",
                "Multiply original flow $Q_1$ by $r$, original head $H_1$ by $r^2$, and original power $P_1$ by $r^3$.",
                "Remember the huge variable-frequency drive (VFD) payoff: slowing a cooling-water pump down to $80\\%$ speed cuts its electrical power draw to $0.80^3 = 51.2\\%$!"
              ],
              "variations": [
                "**Same speed, trimmed impeller diameter ($D$):** When changing impeller diameter at constant RPM, $Q \\propto D$, $H \\propto D^2$, and $P \\propto D^3$ (strictly assuming geometric similarity)."
              ],
              "example": "Speeding a pump from $1{,}200\\text{ RPM}$ to $1{,}800\\text{ RPM}$ multiplies speed by $1.5$. Flow rises from $0.04$ to **`0.06 m³/s`**, head jumps from $20$ to $20(1.5^2) =$ **`45.0 m`**, and power surges from $10$ to $10(1.5^3) =$ **`33.75 kW`**.",
              "trap": "Never assume power rises in proportion to flow! Raising speed by $50\\%$ raises flow by $50\\%$ but demands **$3.375\\times$** as much shaft power—easily overloading an undersized electric motor.",
              "problem": "A centrifugal pump running at **$1{,}200\\text{ RPM}$** delivers **$Q_1 = 0.04\\text{ m}^3/\\text{s}$** at head **$H_1 = 20\\text{ m}$** while drawing **$P_1 = 10\\text{ kW}$**. Find $Q_2$, $H_2$, and $P_2$ if speed increases to **$1{,}800\\text{ RPM}$**.",
              "answer": "**$Q_2 = 0.06\\text{ m}^3/\\text{s}$**, **$H_2 = 45.0\\text{ m}$**, and **$P_2 = 33.75\\text{ kW}$**.",
              "walkthrough": "We are given initial speed $N_1 = 1{,}200\\text{ RPM}$, new speed $N_2 = 1{,}800\\text{ RPM}$, initial flow $Q_1 = 0.04\\text{ m}^3/\\text{s}$, head $H_1 = 20\\text{ m}$, and shaft power $P_1 = 10\\text{ kW}$ with the same impeller diameter. Step 1: Compute the speed ratio $N_2 / N_1 = 1{,}800 / 1{,}200 = 1.5$. Step 2: Apply the three pump affinity exponents: flow scales linearly ($Q_2 = 0.04 \\times 1.5 = 0.06\\text{ m}^3/\\text{s}$); head scales with the square ($1.5^2 = 2.25$, so $H_2 = 20 \\times 2.25 = 45.0\\text{ m}$); and power scales with the cube ($1.5^3 = 3.375$, so $P_2 = 10 \\times 3.375 = 33.75\\text{ kW}$). Notice the practical warning: a $50\\%$ RPM boost more than triples the motor power required."
            },
            {
              "label": "Cavitation & Net Positive Suction Head (NPSH)",
              "eq": "\\begin{aligned} \\text{NPSH}_A &= \\frac{P_{\\text{atm}}}{\\gamma} - z_s - h_{f,\\text{suction}} - \\frac{P_v}{\\gamma} \\\\ \\text{Safe:} &\\quad \\text{NPSH}_A > \\text{NPSH}_R \\end{aligned}",
              "vars": [
                [
                  "$\\text{NPSH}_A, \\text{NPSH}_R$",
                  "Net Positive Suction Head **Available** (set by your piping layout) and **Required** (listed on the pump manufacturer's datasheet), in meters ($\\text{m}$)"
                ],
                [
                  "$P_{\\text{atm}}, P_v$",
                  "absolute atmospheric pressure on the suction tank and the liquid's **vapor pressure** at pumping temperature (in $\\text{kPa}$; divide by $\\gamma = 9.81\\text{ kN/m}^3$ for meters of water)"
                ],
                [
                  "$z_s, h_{f,\\text{suction}}$",
                  "vertical suction lift from the open tank surface up to the pump eye (positive if tank is below pump) and suction-pipe friction head loss, in meters ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Convert both absolute atmospheric pressure $P_{\\text{atm}}$ and liquid vapor pressure $P_v$ into meters of liquid head by dividing kilopascals by specific weight $\\gamma$ ($9.81\\text{ kN/m}^3$ for cold water).",
                "Subtract vertical suction lift $z_s$, suction-line friction loss $h_{f,\\text{suction}}$, and vapor-pressure head $P_v / \\gamma$ from $P_{\\text{atm}} / \\gamma$ to compute $\\text{NPSH}_A$.",
                "Compare against $\\text{NPSH}_R$: to prevent **cavitation** (vapor bubbles forming and violently collapsing against the impeller), you must keep **$\\text{NPSH}_A > \\text{NPSH}_R$** (plus a practical safety margin)."
              ],
              "variations": [
                "**Flooded suction (tank above pump):** If the tank water sits *above* the pump centerline, $z_s$ flips sign and **adds** to $\\text{NPSH}_A$—the easiest way to stop cavitation!",
                "**Hot water raises cavitation risk:** Raising water temperature drives vapor pressure $P_v$ sharply upward (approaching $101.3\\text{ kPa}$ at $100^\\circ\\text{C}$), shrinking $\\text{NPSH}_A$ to zero."
              ],
              "example": "Pumping $25^\\circ\\text{C}$ water ($P_v = 3.17\\text{ kPa}$) at sea level ($P_{\\text{atm}} = 101.3\\text{ kPa}$) with suction lift $z_s = 3.0\\text{ m}$ and friction loss $h_f = 1.2\\text{ m}$ gives $\\text{NPSH}_A = 10.33 - 3.0 - 1.2 - 0.32 =$ **`5.80 m`**—safe for a pump requiring $\\text{NPSH}_R = 4.0\\text{ m}$.",
              "trap": "Always use **absolute** pressure for $P_{\\text{atm}}$ and $P_v$ in the NPSH equation! Never plug gauge pressure (`0`) for an open tank—that would falsely say there is zero atmospheric push lifting water into the pump.",
              "problem": "A centrifugal pump lifts **$25^\\circ\\text{C}$** water ($P_v = 3.17\\text{ kPa}$, $\\gamma = 9.81\\text{ kN/m}^3$) from an open sump **$z_s = 3.0\\text{ m}$** below the pump eye at sea level ($P_{\\text{atm}} = 101.3\\text{ kPa}$), with suction friction loss **$h_{f,\\text{suction}} = 1.2\\text{ m}$**. Find $\\text{NPSH}_A$ and check whether a pump with $\\text{NPSH}_R = 4.0\\text{ m}$ will cavitate.",
              "answer": "**$\\text{NPSH}_A = 5.80\\text{ m}$** (**no cavitation**, since $5.80\\text{ m} > 4.0\\text{ m}$).",
              "walkthrough": "We are given open-tank atmospheric pressure $P_{\\text{atm}} = 101.3\\text{ kPa}$, water vapor pressure $P_v = 3.17\\text{ kPa}$, specific weight $\\gamma = 9.81\\text{ kN/m}^3$, suction lift $z_s = 3.0\\text{ m}$, and suction-pipe friction loss $h_{f,\\text{suction}} = 1.2\\text{ m}$. First convert both pressures into meters of water head: atmospheric head is $101.3 / 9.81 = 10.326\\text{ m}$, and vapor-pressure head is $3.17 / 9.81 = 0.323\\text{ m}$. Next subtract the lift, friction loss, and vapor head from atmospheric head: $\\text{NPSH}_A = 10.326 - 3.0 - 1.2 - 0.323 = 5.803\\text{ m}$ (rounding to $5.80\\text{ m}$). Because $\\text{NPSH}_A = 5.80\\text{ m}$ exceeds $\\text{NPSH}_R = 4.0\\text{ m}$ with a healthy $1.80\\text{ m}$ margin, the pump operates safely without cavitation."
            },
            {
              "label": "Orifice Coefficients ($C_d = C_c C_v$) & Manning's Open-Channel Equation",
              "eq": "\\begin{aligned} C_d &= C_c C_v, \\quad Q = C_d A_o \\sqrt{2 g h} \\\\ v &= \\frac{1}{n}\\,R_h^{2/3}\\,S^{1/2}, \\quad R_h = \\frac{A}{P_{\\text{wet}}} \\end{aligned}",
              "vars": [
                [
                  "$C_c, C_v, C_d$",
                  "contraction coefficient ($A_{\\text{jet}}/A_o$, vena contracta narrowing), velocity coefficient ($v_{\\text{act}}/\\sqrt{2gh}$), and combined discharge coefficient ($C_d = C_c C_v$)"
                ],
                [
                  "$n$",
                  "Manning's dimensionless channel roughness coefficient (smooth concrete $\\approx 0.012\\text{–}0.015$, rough earth higher)"
                ],
                [
                  "$R_h, A, P_{\\text{wet}}$",
                  "hydraulic radius ($\\text{m}$), cross-sectional flow area ($\\text{m}^2$), and **wetted perimeter** ($\\text{m}$—only the bottom and submerged walls touching water, NEVER the open air surface!)"
                ],
                [
                  "$S$",
                  "dimensionless bed slope of the open channel (vertical drop divided by horizontal run, $\\text{m/m}$)"
                ]
              ],
              "steps": [
                "For a sharp-edged tank orifice, multiply $C_c \\times C_v$ to get $C_d$, then compute actual discharge $Q = C_d A_o \\sqrt{2 g h}$ (note actual jet speed uses only $C_v$, while flow rate uses $C_d$).",
                "For open-channel flow (canals, culverts, drainage ditches), compute cross-sectional flow area $A$ and **wetted perimeter** $P_{\\text{wet}}$ (omit the open top surface touching air!) to get hydraulic radius $R_h = A / P_{\\text{wet}}$.",
                "Plug $n$, $R_h^{2/3}$, and $S^{1/2}$ into Manning's equation $v = (1/n) R_h^{2/3} S^{1/2}$ in SI meters and seconds, then multiply $Q = A v$ for discharge."
              ],
              "variations": [
                "**English-unit Manning equation:** When lengths are in feet instead of meters, multiply the SI form by $1.486$: $v(\\text{ft/s}) = \\dfrac{1.486}{n} R_h^{2/3} S^{1/2}$.",
                "**Full circular pipe versus hydraulic diameter:** Remember hydraulic **radius** is $R_h = A / P_{\\text{wet}}$ ($= D/4$ for a full pipe), whereas hydraulic **diameter** in Darcy–Weisbach is $D_h = 4 R_h = 4A / P_{\\text{wet}}$!"
              ],
              "example": "A sharp orifice ($C_c = 0.62$, $C_v = 0.98$, $A_o = 0.005\\text{ m}^2$) under $h = 4.0\\text{ m}$ has $C_d = 0.6076$, $v_{\\text{ideal}} = 8.859\\text{ m/s}$, and $Q = 0.6076(0.005)(8.859) =$ **`26.91 L/s`**. Separately, a concrete rectangular canal ($b = 2.0\\text{ m}$, water depth $y = 1.0\\text{ m}$, $n = 0.015$, $S = 0.0009$) has $R_h = 2.0/4.0 = 0.50\\text{ m}$, giving $v = (1/0.015)(0.50^{2/3})(0.03) =$ **`1.26 m/s`** and $Q =$ **`2.52 m³/s`**.",
              "trap": "Two classic traps! First, in an open channel, **never include the open top water surface in $P_{\\text{wet}}$**—a $2\\text{ m}$ wide, $1\\text{ m}$ deep rectangular channel has $P_{\\text{wet}} = 1 + 2 + 1 = 4\\text{ m}$, not $6\\text{ m}$. Second, remember **$R_h = D_h / 4$** (do not plug $D_h$ into Manning's formula).",
              "problem": "Part A: An orifice ($A_o = 0.005\\text{ m}^2$, $C_c = 0.62$, $C_v = 0.98$) drains a tank under **$h = 4.0\\text{ m}$** head. Find $C_d$, actual jet speed, and flow rate $Q$. Part B: A rectangular concrete channel (**$b = 2.0\\text{ m}$** wide, **$y = 1.0\\text{ m}$** deep, $n = 0.015$, slope $S = 0.0009$) carries water. Find velocity $v$ and flow rate $Q$ using Manning's equation.",
              "answer": "Part A: **$C_d = 0.608$**, **$v_{\\text{act}} = 8.68\\text{ m/s}$**, **$Q = 26.9\\text{ L/s}$**. Part B: **$v = 1.26\\text{ m/s}$**, **$Q = 2.52\\text{ m}^3/\\text{s}$**.",
              "walkthrough": "Part A (Orifice): Multiply contraction and velocity coefficients to obtain discharge coefficient $C_d = C_c C_v = 0.62 \\times 0.98 = 0.6076$ (rounds to $0.608$). Compute ideal Torricelli speed: $v_{\\text{ideal}} = \\sqrt{2 \\times 9.81 \\times 4.0} = \\sqrt{78.48} = 8.859\\text{ m/s}$. Actual jet speed is $v_{\\text{act}} = C_v v_{\\text{ideal}} = 0.98 \\times 8.859 = 8.682\\text{ m/s}$ (rounds to $8.68\\text{ m/s}$). Actual discharge is $Q = C_d A_o v_{\\text{ideal}} = 0.6076 \\times 0.005 \\times 8.859 = 0.02691\\text{ m}^3/\\text{s} = 26.91\\text{ L/s}$ (rounds to $26.9\\text{ L/s}$). Part B (Manning): Area is $A = 2.0 \\times 1.0 = 2.0\\text{ m}^2$. Wetted perimeter includes two vertical walls and the bottom only (never the open water top): $P_{\\text{wet}} = 1.0 + 2.0 + 1.0 = 4.0\\text{ m}$. Thus $R_h = 2.0 / 4.0 = 0.50\\text{ m}$. Evaluate $R_h^{2/3} = 0.50^{2/3} = 0.6300$ and $S^{1/2} = \\sqrt{0.0009} = 0.03$. Then $v = (1 / 0.015)(0.6300)(0.03) = 2.0 \\times 0.6300 = 1.26\\text{ m/s}$, and discharge is $Q = A v = 2.0 \\times 1.26 = 2.52\\text{ m}^3/\\text{s}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Key Dimensionless Numbers in Fluid Mechanics (Force Ratios)",
          "headers": [
            "Number & Symbol",
            "Formula",
            "Force Ratio",
            "Engineering Regime / Application"
          ],
          "rows": [
            [
              "**Reynolds** ($Re$)",
              "$Re = \\dfrac{\\rho v D}{\\mu} = \\dfrac{v D}{\\nu}$",
              "Inertia / **Viscous** force",
              "Pipe flow: laminar ($< 2{,}100$), transitional, turbulent ($> 4{,}000$)."
            ],
            [
              "**Froude** ($\\text{Fr}$)",
              "$\\text{Fr} = \\dfrac{v}{\\sqrt{g L}}$",
              "Inertia / **Gravity** force",
              "Open channels & spillways: subcritical ($< 1$), critical ($= 1$), supercritical ($> 1$)."
            ],
            [
              "**Mach** ($Ma$)",
              "$Ma = \\dfrac{v}{c}$",
              "Flow speed / **Sound speed** (compressibility)",
              "Aerodynamics & nozzles: subsonic ($< 1$), sonic ($= 1$), supersonic ($> 1$)."
            ],
            [
              "**Weber** ($We$)",
              "$We = \\dfrac{\\rho v^2 L}{\\sigma}$",
              "Inertia / **Surface tension** force",
              "Droplets, sprays, atomizers, and thin liquid films."
            ]
          ],
          "problem": "Classify the flow regime for: (1) water moving at **$v = 2.0\\text{ m/s}$** in a **$0.50\\text{ m}$** deep open canal ($g = 9.81\\text{ m/s}^2$), and (2) an aircraft flying at **$510\\text{ m/s}$** where local sound speed is **$c = 340\\text{ m/s}$**.",
          "answer": "(1) **$\\text{Fr} = 0.90$ (subcritical** open-channel flow, since $\\text{Fr} < 1$); (2) **$Ma = 1.50$ (supersonic** flight, since $Ma > 1$).",
          "walkthrough": "Dimensionless numbers compare inertia against a competing physical effect so engineers can classify flow regimes instantly regardless of scale. For Case (1), open-channel waves are controlled by gravity, so compute the Froude number with depth $L = 0.50\\text{ m}$: first find $\\sqrt{g L} = \\sqrt{9.81 \\times 0.50} = \\sqrt{4.905} = 2.215\\text{ m/s}$ (the shallow-water wave speed). Divide flow speed by wave speed: $\\text{Fr} = 2.0 / 2.215 = 0.903$ (about $0.90$). Because $\\text{Fr} < 1$, ripples can travel upstream and the flow is **subcritical**. For Case (2), high-speed air is governed by compressibility, so compute the Mach number: $Ma = v / c = 510 / 340 = 1.50$. Because $Ma > 1$, the aircraft outruns its own sound waves and flies **supersonically**."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Glossary & High-Frequency Exam Contrasts",
      "lead": "Twelve high-yield conceptual contrasts straight from Thermodynamics and Fluid Mechanics board exams, translated into clear everyday reasoning you can recall in seconds.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Thermodynamics & Fluid Mechanics Glossary",
          "intro": "Each entry turns a classic conceptual board-exam favorite into plain everyday English, connects it to real engineering equipment, and calls out the exact exam trap to avoid.",
          "items": [
            {
              "term": "Temperature Scale Crossovers ($-40^\\circ$ & $574.59$) and the $\\Delta T$ Trap",
              "tag": "Thermo Scales",
              "meaning": "The Celsius and Fahrenheit thermometers read the exact same number at **$-40^\\circ$** ($-40^\\circ\\text{C} = -40^\\circ\\text{F}$). The Fahrenheit and Kelvin scales cross at **$574.59$** using the exact $+273.15$ shift (or **$574.25$** when an exam uses the rounded $+273$ shift). By contrast, Celsius and Kelvin never cross because they remain exactly $273.15$ degrees apart forever. Whenever you convert a **temperature change** $\\Delta T$ instead of a single reading, all zero-point offsets drop out so $1^\\circ\\text{C} = 1\\text{ K} = 1.8^\\circ\\text{F} = 1.8^\\circ\\text{R}$.",
              "application": "Electrical and mechanical engineers comparing United States and International System of Units (SI) equipment datasheets routinely convert allowable temperature rises—for instance, translating a $65^\\circ\\text{C}$ transformer winding temperature rise into $117^\\circ\\text{F}$ without mistakenly adding $32^\\circ\\text{F}$.",
              "twist": "Board-review thermodynamics exams love asking where Fahrenheit and Kelvin agree numerically. Memorize **`574`** (`574.59` exact or `574.25` with $+273$), and do not pick `-40`, which is strictly the Celsius-equals-Fahrenheit crossover.",
              "problem": "At what numerical temperature do Celsius and Fahrenheit read the same value, and why do you drop $+273.15$ when converting $\\Delta T$?",
              "answer": "They match at **$-40^\\circ$** ($-40^\\circ\\text{C} = -40^\\circ\\text{F}$). Additive offsets cancel when subtracting $T_2 - T_1$, so $\\Delta T_{\\text{K}} = \\Delta T_{\\text{C}}$ and $\\Delta T_{\\text{R}} = 1.8\\,\\Delta T_{\\text{C}}$."
            },
            {
              "term": "Throttling (Isenthalpic Expansion) & The Joule–Thomson Effect",
              "tag": "Open Systems",
              "meaning": "**Throttling** squeezes a high-pressure fluid through a narrow valve, orifice, or porous plug with no heat added ($Q = 0$) and no rotating shaft work ($W = 0$). From the Steady-Flow Energy Equation (SFEE), specific **enthalpy stays constant ($h_1 = h_2$)** while pressure drops abruptly. The **Joule–Thomson coefficient**, $\\mu_{JT} = (\\partial T / \\partial P)_h$, measures how much a real gas cools or warms per unit of pressure drop during throttling.",
              "application": "Every residential air conditioner, chiller, and refrigerator places a throttling expansion valve or thin capillary tube just upstream of the evaporator coil to drop liquid refrigerant pressure and temperature instantly with zero moving parts.",
              "twist": "For a purely **ideal gas**, enthalpy depends solely on temperature, so ideal-gas throttling produces zero temperature change ($\\Delta T = 0$). Only **real gases** cool upon throttling (below their inversion temperature), and throttling is always strongly **irreversible** ($\\Delta S > 0$, never isentropic).",
              "problem": "What stays constant during ideal throttling through a valve, and what happens to entropy?",
              "answer": "**Enthalpy stays constant** ($h_1 = h_2$), while **entropy increases** ($\\Delta S > 0$) because throttling is irreversible."
            },
            {
              "term": "Phase-Change Trap: Why Boiling Water Stays Stuck at $100^\\circ\\text{C}$",
              "tag": "Calorimetry",
              "meaning": "While ice melts at $0^\\circ\\text{C}$ or liquid water boils at $100^\\circ\\text{C}$ under $1\\text{ standard atmosphere (atm)}$, every joule of incoming heat goes into pulling molecules free from intermolecular bonds (**latent heat**) rather than making them move faster. Because temperature reflects average molecular kinetic speed, the thermometer stays completely flat until the entire phase change finishes.",
              "application": "Power-plant steam drums hold a steady saturation temperature while absorbing enormous furnace heat to convert liquid water into dry steam, and building fire sprinklers exploit water's huge latent heat of vaporization ($L_v = 2{,}260\\text{ kJ/kg}$) to soak up fire energy.",
              "twist": "Watch out for the classic partial-boiling exam trap: giving $0.10\\text{ kg}$ ($100\\text{ g}$) of $20^\\circ\\text{C}$ water $100\\text{ kJ}$ of heat! Reaching $100^\\circ\\text{C}$ uses $33.49\\text{ kJ}$, leaving $66.51\\text{ kJ}$, which is far less than the $226\\text{ kJ}$ needed to boil all of it—so only about $29\\%$ boils and the final temperature stays pinned at **`100°C`**, not $259^\\circ\\text{C}$.",
              "problem": "Why does boiling water at $1\\text{ atm}$ stay fixed at $100^\\circ\\text{C}$ even while heat continues entering?",
              "answer": "Added thermal energy goes entirely into **latent heat of vaporization ($h_{fg}$)** to break liquid intermolecular bonds rather than raising kinetic temperature."
            },
            {
              "term": "Molecular RMS Speed ($v_{\\text{rms}} \\propto \\sqrt{T}$) & Kelvin Trap",
              "tag": "Kinetic Theory",
              "meaning": "In the kinetic theory of ideal gases, the average translational kinetic energy of a gas molecule depends **solely on absolute Kelvin temperature** ($\\text{KE}_{\\text{avg}} = \\tfrac{3}{2} k_B T$, where $k_B$ is Boltzmann's constant). Solving for molecular speed shows that root-mean-square (RMS) speed follows $v_{\\text{rms}} = \\sqrt{3 R T / M}$, so it scales with the **square root of absolute Kelvin temperature** ($\\sqrt{T}$).",
              "application": "This relationship explains why lightweight gases like hydrogen and helium move fast enough to escape Earth's upper atmosphere over geological time, and why the speed of sound in air ($c = \\sqrt{k R T}$) increases on hot afternoons.",
              "twist": "Beware the Celsius-versus-Kelvin ratio trap: warming helium gas from $-73^\\circ\\text{C}$ ($200\\text{ K}$) to $527^\\circ\\text{C}$ ($800\\text{ K}$) quadruples its absolute Kelvin temperature ($4\\times$), so its root-mean-square speed increases by $\\sqrt{4} =$ **`2 times`**—not $4$ times!",
              "problem": "If absolute gas temperature in Kelvin quadruples ($4T$), by what factor does molecular root-mean-square speed increase?",
              "answer": "By **$2\\times$** ($v_{\\text{rms}} \\propto \\sqrt{T}$—always convert to Kelvin first!)."
            },
            {
              "term": "Bimetallic Strip Bending & Why Cold Metal Feels Colder Than Wood",
              "tag": "Heat Transfer",
              "meaning": "A **bimetallic strip** welds together two different metals with unequal linear expansion coefficients ($\\alpha$). When heated, the metal with the **higher** $\\alpha$ grows longer along the outer arc, forcing the entire strip to bend **toward the lower-$\\alpha$ metal** on the inside. Separately, a cold steel rail feels much colder to your bare hand than a wooden bench at the exact same room temperature because steel has a far higher **thermal conductivity ($k$)**, pulling heat out of your skin rapidly.",
              "application": "Bimetallic strips serve as reliable, purely mechanical thermal overload trips inside molded-case circuit breakers (MCCBs) and household thermostats without needing any electronic power supply.",
              "twist": "When **heated**, the lower-$\\alpha$ metal (such as iron bonded to brass or zinc) curves onto the **inside** of the arc; when **cooled**, the direction reverses and it sits on the outside. Also remember that metal feels colder than wood because of high **thermal conductivity $k$**, not higher specific heat.",
              "problem": "Which way does a heated bimetallic strip bend, and why does room-temperature steel feel colder than wood?",
              "answer": "It bends **toward the lower-$\\alpha$ metal** (the higher-$\\alpha$ metal stretches longer on the outside). Steel has far higher thermal conductivity $k$, pulling heat out of your hand rapidly."
            },
            {
              "term": "Thermo Pioneers & Perpetual Motion Machines (PMM1 versus PMM2)",
              "tag": "Thermo Trivia",
              "meaning": "**Sadi Carnot** (1824) is celebrated as the 'Father of Thermodynamics' for establishing the reversible engine efficiency limit; **William Thomson (Lord Kelvin)** formally coined the word 'thermo-dynamic' in 1849 while **James Prescott Joule** proved the mechanical equivalent of heat (and is sometimes linked to the term in older review notes); **Thomas Young** introduced the modern physics term 'energy'; and **Gustav Kirchhoff** introduced the concept of a 'black body'. A **perpetual motion machine of the first kind (PMM1)** claims to create work out of nothing, violating the **First Law**, whereas a **perpetual motion machine of the second kind (PMM2)** claims to convert $100\\%$ of heat from a single reservoir into cyclic work with zero waste heat, violating the **Second Law**.",
              "application": "These two conservation and efficiency ceilings let engineers immediately reject impossible 'free-energy' or 'zero-exhaust heat-engine' proposals by checking energy balance (First Law) and the Carnot ceiling (Second Law).",
              "twist": "Read the claim carefully: a machine producing work while taking in **zero energy** violates the **First Law (PMM1)**, whereas a machine conserving total energy yet running a cyclic engine on **only one thermal reservoir** with zero rejected heat violates the **Second Law (PMM2)**.",
              "problem": "Distinguish a Perpetual Motion Machine of the First Kind (PMM1) from the Second Kind (PMM2).",
              "answer": "**PMM1** creates energy from nothing (violates the **First Law**); **PMM2** converts $100\\%$ of heat from a single reservoir into cyclic work with zero waste heat (violates the **Second Law**)."
            },
            {
              "term": "Fluid Pressure Is Normal Stress Only & The Hydrostatic Paradox",
              "tag": "Fluid Statics",
              "meaning": "A fluid at rest cannot resist sideways **shear stress**—even the gentlest sideways push causes a stationary liquid or gas to deform and flow continuously. Because static shear stress is zero, fluid pressure acts purely as an inward **normal (compressive) stress** perpendicular to every surface, pushes equally in all directions at any given point, and grows linearly with vertical depth regardless of container shape—the famous **hydrostatic paradox**.",
              "application": "Concrete dam thickness is engineered solely for the vertical water **depth** $h$ pressing against the wall, not for how many kilometers back the reservoir lake extends.",
              "twist": "Watch for the classic negative conceptual question asking which property is **not** true of static fluid pressure: the answer is **'It is a shear stress'**—static fluid pressure is always strictly normal, never shear.",
              "problem": "What is the Hydrostatic Paradox regarding bottom pressure in differently shaped open tanks of equal depth?",
              "answer": "Bottom fluid pressure $P = \\gamma h$ depends **only on vertical depth $h$ and fluid specific weight $\\gamma$**, completely independent of tank shape or total water volume."
            },
            {
              "term": "EGL versus HGL & What a Piezometer Tube Measures",
              "tag": "Pipe Energy",
              "meaning": "Along a pressurized pipeline, the **hydraulic grade line (HGL)** traces the height to which water rises inside an open vertical **piezometer tube**, equal to $P / \\gamma + z$. The **energy grade line (EGL)** sits directly above it at total head $P / \\gamma + v^2 / (2g) + z$. The vertical gap between the energy grade line and hydraulic grade line is always exactly the **velocity head (kinetic energy per unit weight), $v^2 / (2g)$**.",
              "application": "Water-utility and hydroelectric engineers plot the hydraulic grade line along long water mains and penstocks: wherever a pipe climbs above its own hydraulic grade line, internal gauge pressure drops negative (below atmospheric), creating a suction and air-inleakage risk.",
              "twist": "Keep two rapid-fire exam facts paired together: (1) open piezometer water heights trace the **hydraulic grade line (HGL)**, and (2) subtracting $\\text{EGL} - \\text{HGL}$ always equals the **velocity head $v^2 / (2g)$**—and without a pump, friction forces the energy grade line to slope continuously downward in the direction of flow.",
              "problem": "How do the Energy Grade Line (EGL) and Hydraulic Grade Line (HGL) differ vertically, and what does a piezometer measure?",
              "answer": "**EGL** sits above **HGL** by exactly the velocity head **$v^2 / (2g)$**. A piezometer reads static pressure head ($P / \\gamma$), reaching up to the **HGL**."
            },
            {
              "term": "Cavitation in Pumps & Hydro Turbines (Vapor Pressure Rule)",
              "tag": "Fluid Machines",
              "meaning": "**Cavitation** occurs whenever local static pressure inside a moving liquid drops **below the liquid's vapor pressure ($P_v$)**, causing cold liquid to flash-boil spontaneously into vapor pockets. When those bubbles sweep downstream into higher-pressure regions, they collapse abruptly; as an everyday analogy, the violent shock waves strike metal blades like tiny invisible hammers, pitting and eroding impellers (keeping in mind that this is purely a fluid-pressure shock phenomenon, not solid debris hitting the blades).",
              "application": "Plant engineers prevent cavitation by ensuring available **net positive suction head (NPSH)** stays safely above the pump's required NPSH—achieved by mounting pumps low near the reservoir surface and using short, wide, unobstructed suction pipes.",
              "twist": "Cavitation is never caused by rust, weld flaws, or ordinary dissolved air bubbles—it is strictly **local static pressure falling below vapor pressure**. Pumping hot boiler feedwater cavitates far more easily than cold water because vapor pressure rises sharply with temperature.",
              "problem": "Under what exact pressure condition does **cavitation** begin inside a pump or hydro turbine?",
              "answer": "Whenever local static liquid pressure drops **below the liquid's vapor pressure ($P_v$)**, forming vapor bubbles that violently implode downstream."
            },
            {
              "term": "Moody Diagram & Why Laminar Friction Ignores Wall Roughness",
              "tag": "Pipe Friction",
              "meaning": "The **Moody diagram** is a master engineering chart that plots the dimensionless Darcy friction factor $f$ against Reynolds number $Re$ and relative pipe wall roughness $\\varepsilon / D$ across both laminar and turbulent flows. In **laminar flow** ($Re < 2{,}100$), fluid layers glide smoothly over tiny surface bumps in a cushion of slow-moving fluid near the wall, so $f = 64 / Re$ is completely **independent of wall roughness**.",
              "application": "Piping engineers rely on the Moody diagram to size fire mains, chilled-water headers, and penstocks—and to know when polishing inner pipe walls actually cuts pumping power (smoother walls help in turbulent water pipes, but make zero difference in laminar heavy-oil pipes).",
              "twist": "Never mix up the three big engineering charts: the **Moody diagram** plots pipe friction factor $f$ against Reynolds number $Re$; the **Mollier diagram** plots steam enthalpy against entropy ($h$–$s$); and the **psychrometric chart** tracks moist-air humidity and temperature.",
              "problem": "For **laminar** pipe flow ($Re < 2{,}100$), how does friction factor $f$ depend on pipe wall roughness?",
              "answer": "It is **completely independent of wall roughness**—strictly $f = 64 / Re$."
            },
            {
              "term": "Floating Cork in a Partial Vacuum & Center of Pressure ($5d/8$)",
              "tag": "Hydrostatics Twist",
              "meaning": "A cork floating in an open jar of water is held up mostly by water buoyancy, plus a tiny extra upward buoyant push from the **air** surrounding the exposed top portion of the cork. Pumping air out of the jar to create a **partial vacuum** removes that small upward air buoyancy, forcing the cork to **sink slightly deeper** into the water so it displaces just enough extra water weight to stay balanced. Separately, on any vertical submerged gate, deeper water pushes harder than shallow water, shifting the **center of pressure** below the centroid (for a vertical circle flush with the water surface, depth is $h_{cp} = 5d/8$).",
              "application": "High-precision laboratory hydrometers account for ambient air buoyancy when calibrating liquid specific gravity (SG), and dam gate designers position hinge shafts near $h_{cp}$ rather than $h_{cg}$ to minimize opening torque.",
              "twist": "This floating-cork puzzle surprises almost everyone on first sight: pulling a partial vacuum above floating cork makes it **sink slightly deeper** (not rise up!), because removing dense air overhead eliminates the tiny upward air buoyant force.",
              "problem": "What happens to a cork floating in a sealed jar of water if air above the water is pumped out to vacuum?",
              "answer": "The cork sinks slightly **deeper** because removing the air above eliminates the small upward buoyant force that the displaced air previously provided."
            },
            {
              "term": "Choosing Hydro Turbines: Pelton versus Francis versus Kaplan (Axial Flow)",
              "tag": "Hydro Power",
              "meaning": "Hydroelectric plants pair each waterfall to the runner geometry built for its head and flow rate: a **Pelton wheel** is an impulse turbine built for very high head and low flow; a **Francis turbine** is a mixed radial-and-axial reaction turbine built for medium head and medium flow; and a **Kaplan or Propeller turbine** is an **axial-flow** reaction turbine (water moves parallel to the shaft) built for low head and huge river flow.",
              "application": "Philippine hydroelectric facilities follow this exact split: steep highland drops use Pelton impulse wheels, large multipurpose storage dams use Francis units, and wide low-head run-of-river sites use Kaplan axial-flow units.",
              "twist": "Memorize the axial-flow pair: **Propeller** (fixed blades) and **Kaplan** (adjustable pitch blades) are **axial-flow** turbines for **low head and high discharge**—and dimensionless **specific speed ($N_s$)** always climbs in the order **Pelton < Francis < Kaplan**.",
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
