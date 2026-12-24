window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-01-03",
  "subject": "ESAS",
  "code": "ESAS 01–03",
  "title": "Chemistry, Electrochemistry, Renewable Energy & Physics",
  "subtitle": "Gas laws, solutions, pH, electrolysis, batteries, solar photovoltaic cells, photosynthesis, dimensional analysis, mechanics, waves, sound, and optics.",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 01–03",
  "readMinutes": 26,
  "practiceHash": "#/ESAS/Chemistry",
  "intro": "Aligned with **Professional Regulation Commission Board of Electrical Engineering (PRC BEE) Resolution No. 40, series of 2024** (Chemistry 5% and Physics 15% of Engineering Sciences and Allied Subjects), this guide walks step by step through gases, solutions, acidity and pH, electrochemistry, **batteries, solar photovoltaic cells, energy storage, and photosynthesis**, followed by **dimensional and unit analysis**, kinematics, gravity, simple harmonic motion, waves, sound, and optics.",
  "sections": [
    {
      "id": "phys-errata",
      "heading": "Fix These Two Typos in Your Physics Notes First",
      "blocks": [
        {
          "type": "alert",
          "title": "Wrong Formulas Printed in Excel Physics Notes PDFs",
          "bullets": [
            "`Notes - Physics - Page 04.pdf` (Sound Intensity): the notes mistakenly print $\\text{Intensity} = \\text{Power} / \\text{Time}$, which is **incorrect**. Sound intensity measures how much power spreads across a surface **area**, so the correct formula is **$\\text{Intensity} = \\dfrac{\\text{Power}}{\\text{Area}}$** in watts per square meter ($\\text{W/m}^2$).",
            "`Notes - Physics - Page 05.pdf` (Illuminance): the notes mistakenly print $E = \\dfrac{1}{s^2}\\cos\\theta$. The digit `1` in the numerator is a printing typo for capital **$I$**, the lamp's luminous intensity in candelas. Always write **$E = \\dfrac{I}{s^2}\\cos\\theta$**."
          ]
        }
      ]
    },
    {
      "id": "esas01-gases-solutions",
      "heading": "1. ESAS 01 Chemistry: Gases, Solutions & Properties",
      "lead": "Chemistry gas and solution problems become predictable once you convert every pressure to absolute pressure, every temperature to Kelvin, and every mass into moles.",
      "blocks": [
        {
          "type": "concept",
          "title": "Ideal Gas Law & The Gauge-Pressure / Kelvin Traps",
          "body": "Inside a tank or cylinder, gas molecules constantly bounce off the walls and create an outward push called **pressure** ($P$). How hard they push depends on how much gas is present ($n$ moles), how large the container is ($V$), and how hot the gas is ($T$). A regular dial **pressure gauge** only measures pressure **above** the surrounding air—for example, pounds per square inch gauge (`psig`)—so you must always convert readings to **absolute pressure** (such as pounds per square inch absolute, `psia`) and **Kelvin** before using any gas law.",
          "formulas": [
            {
              "label": "Mandatory Conversions: Absolute Pressure & Kelvin",
              "eq": "\\begin{aligned} P_{\\text{abs}} &= P_{\\text{gauge}} + P_{\\text{atm}} \\\\ T(\\text{K}) &= T(^\\circ\\text{C}) + 273.15 \\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{abs}}$",
                  "true total pressure measured from a complete vacuum, in pounds per square inch absolute (psia), kilopascals absolute (kPa abs), or atmospheres (atm)"
                ],
                [
                  "$P_{\\text{gauge}}$",
                  "dial reading shown on a tire or tank pressure gauge above atmospheric air, in pounds per square inch gauge (psig) or kilopascals gauge (kPag)"
                ],
                [
                  "$P_{\\text{atm}}$",
                  "standard outside atmospheric air pressure: $14.7\\text{ psi} = 101.325\\text{ kPa} = 1\\text{ atm}$"
                ],
                [
                  "$T(\\text{K}), T(^\\circ\\text{C})$",
                  "absolute temperature measured from absolute zero in Kelvin (K) and everyday temperature in degrees Celsius ($^\\circ\\text{C}$)"
                ]
              ],
              "steps": [
                "Look for the unit label `psig`, `kPag`, or the word `gauge`. Whenever a pressure is a gauge reading, add atmospheric pressure ($14.7\\text{ psi}$ or $101.325\\text{ kPa}$) to turn it into absolute pressure.",
                "Convert every Celsius temperature into Kelvin by adding $273.15$ (note that some board-exam answer keys round this offset to $+273$).",
                "Work through the gas law entirely in absolute units, and only subtract $P_{\\text{atm}}$ at the very end if the question explicitly asks for a final gauge pressure."
              ],
              "variations": [
                "**Vacuum gauge readings:** When a gauge reads vacuum (pressure below outside air), **subtract** it from atmospheric pressure instead of adding: $P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}}$.",
                "**English absolute scale (Rankine):** When a problem gives degrees Fahrenheit ($^\\circ\\text{F}$), add $459.67$ to convert to degrees Rankine: $T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67$.",
                "**Standard Temperature and Pressure (STP):** In chemistry, STP always means $0^\\circ\\text{C}$ ($273.15\\text{ K}$) and $1\\text{ atm}$ ($101.325\\text{ kPa}$)."
              ],
              "example": "Suppose a compressed-air tank gauge reads $30.0\\text{ psig}$ at $27.0^\\circ\\text{C}$. Adding $14.7\\text{ psi}$ gives an absolute pressure of $P_{\\text{abs}} = 30.0 + 14.7 =$ **`44.7 psia`**, and adding $273.15$ gives an absolute temperature of $T = 27.0 + 273.15 =$ **`300.15 K`**.",
              "trap": "Never plug raw degrees Celsius or raw gauge pressure (`psig`) straight into a gas law. Raising a gas from $20^\\circ\\text{C}$ to $40^\\circ\\text{C}$ does NOT double its absolute temperature—it only rises from $293.15\\text{ K}$ to $313.15\\text{ K}$, an increase of about $6.8\\%$.",
              "problem": "A compressed-air tank gauge reads **$30.0\\text{ psig}$** at **$27.0^\\circ\\text{C}$**. Convert both to absolute units ($\\text{psia}$ and $\\text{K}$) before using the Ideal Gas Law.",
              "answer": "**$44.7\\text{ psia}$** and **$300.15\\text{ K}$**.",
              "walkthrough": "We are given a gauge pressure of $P_{\\text{gauge}} = 30.0\\text{ psig}$ and a Celsius temperature of $T = 27.0^\\circ\\text{C}$. Because the Ideal Gas Law requires pressure measured from a true vacuum and temperature measured from absolute zero, we must convert both values first. For pressure, add standard atmospheric pressure ($P_{\\text{atm}} = 14.7\\text{ psi}$) to the gauge reading: $P_{\\text{abs}} = 30.0\\text{ psi} + 14.7\\text{ psi} = 44.7\\text{ psia}$. For temperature, add $273.15$ to the Celsius value: $T(\\text{K}) = 27.0 + 273.15 = 300.15\\text{ K}$. Both values are now in absolute units and safe to use in any gas equation."
            },
            {
              "label": "Ideal Gas Law",
              "eq": "P V = n R T",
              "vars": [
                [
                  "$P$",
                  "**absolute** pressure of the gas, in atmospheres (atm) or pascals (Pa)"
                ],
                [
                  "$V$",
                  "volume occupied by the gas, in liters (L) when using $R = 0.08206$, or cubic meters ($\\text{m}^3$) when using $R = 8.314$"
                ],
                [
                  "$n$",
                  "amount of gas in moles, found from $n = m / \\text{MW}$ where $\\text{MW}$ is molecular weight (at standard temperature and pressure, $1\\text{ mol}$ occupies **$22.414\\text{ L}$**)"
                ],
                [
                  "$R$",
                  "universal gas constant: $0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$ or $8.314\\text{ J}/(\\text{mol}\\cdot\\text{K})$"
                ],
                [
                  "$T$",
                  "**absolute** temperature of the gas in Kelvin (K)"
                ]
              ],
              "steps": [
                "Choose one matching unit system before plugging in numbers: use `(atm, L, K)` together with $R = 0.08206$, or use `(Pa, m³, K)` together with $R = 8.314$.",
                "If the problem gives the gas mass $m$ in grams instead of moles, convert it to moles first by dividing by the gas's molecular weight: $n = m / \\text{MW}$.",
                "Rearrange $PV = nRT$ to isolate the single unknown quantity, substitute every converted value with its unit, and compute the result."
              ],
              "variations": [
                "**Solving directly for gas mass ($m$):** Replace $n$ with $m / \\text{MW}$ inside $PV = nRT$, which rearranges cleanly to $m = (P V \\cdot \\text{MW}) / (R T)$.",
                "**Standard Temperature and Pressure (STP) shortcut:** At $0^\\circ\\text{C}$ ($273.15\\text{ K}$) and $1.0\\text{ atm}$, every mole of an ideal gas fills $22.414\\text{ L}$, so multiplying moles by $22.414\\text{ L/mol}$ gives the volume right away.",
                "**Dalton's Law of Partial Pressures:** When several non-reacting gases share one container, each gas pushes independently and the total pressure is simply the sum of their individual pressures: $P_{\\text{tot}} = P_A + P_B + \\dots$."
              ],
              "example": "For $n = 2.0\\text{ mol}$ of an ideal gas at standard temperature and pressure ($P = 1.0\\text{ atm}$ and $T = 273.15\\text{ K}$), multiplying $(2.0)(0.08206) = 0.16412$ and then multiplying by $273.15$ gives $V = 44.829\\text{ L}$, or **`44.83 L`**.",
              "problem": "Find the volume occupied by **$2.0\\text{ mol}$** of an ideal gas at STP ($P = 1.0\\text{ atm}$, $T = 273.15\\text{ K}$, $R = 0.08206\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$).",
              "answer": "**$44.83\\text{ L}$**.",
              "walkthrough": "We are given $n = 2.0\\text{ mol}$ of gas at standard temperature and pressure (STP), where $P = 1.0\\text{ atm}$ and $T = 273.15\\text{ K}$. Since the pressure is in atmospheres and the gas constant is given as $R = 0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$, the volume $V$ will come out directly in liters. Rearranging the Ideal Gas Law $PV = nRT$ for volume gives $V = \\dfrac{nRT}{P}$. Substitute the values: $V = \\dfrac{(2.0\\text{ mol})(0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))(273.15\\text{ K})}{1.0\\text{ atm}}$. Multiply step by step: first $(2.0)(0.08206) = 0.16412$, then $0.16412 \\times 273.15 = 44.829\\text{ L}$, and dividing by $1.0$ leaves $44.83\\text{ L}$. As a quick sanity check, $1\\text{ mol}$ at STP fills $22.414\\text{ L}$, so $2\\text{ mol}$ should fill twice that: $2 \\times 22.414 = 44.83\\text{ L}$."
            },
            {
              "label": "Combined Gas Law (Sealed Tank, Constant Moles)",
              "eq": "\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}",
              "vars": [
                [
                  "$P_1, P_2$",
                  "starting and ending **absolute** pressures, using any matching absolute unit such as psia, kilopascals absolute, or atm"
                ],
                [
                  "$V_1, V_2$",
                  "starting and ending gas volumes, using any matching volume unit such as liters (L), cubic meters ($\\text{m}^3$), or cubic feet ($\\text{ft}^3$)"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures in Kelvin (K) or degrees Rankine ($^\\circ\\text{R}$)"
                ]
              ],
              "steps": [
                "Convert both pressures into **absolute** pressure and both temperatures into **Kelvin** (or Rankine) before doing any ratios.",
                "Cross out any property that stays fixed between State 1 and State 2. For example, a rigid sealed tank keeps volume constant ($V_1 = V_2$), so $V$ cancels out completely.",
                "Solve for the unknown State-2 property, and if the problem asks for final **gauge** pressure, subtract $P_{\\text{atm}}$ back out as your final step."
              ],
              "variations": [
                "**Boyle's Law (constant temperature $T$):** Canceling $T$ leaves $P_1 V_1 = P_2 V_2$, meaning squeezing the gas into half the volume doubles its absolute pressure.",
                "**Charles's Law (constant pressure $P$):** Canceling $P$ leaves $V_1 / T_1 = V_2 / T_2$, which is why heating a flexible balloon makes it expand.",
                "**Gay-Lussac's Law (constant volume $V$ in a rigid tank):** Canceling $V$ leaves $P_1 / T_1 = P_2 / T_2$, showing that absolute pressure rises in direct proportion to Kelvin temperature."
              ],
              "example": "A sealed rigid tank starts at $30.0\\text{ psig}$ and $27^\\circ\\text{C}$ ($300\\text{ K}$) and is heated to $127^\\circ\\text{C}$ ($400\\text{ K}$). Adding $14.7\\text{ psi}$ gives $P_{1,\\text{abs}} = 44.7\\text{ psia}$. Multiplying by $400 / 300 = 4/3$ gives $P_{2,\\text{abs}} = 59.6\\text{ psia}$, and subtracting $14.7\\text{ psi}$ back yields **`44.9 psig`**.",
              "trap": "Always add $+14.7\\text{ psi}$ (or $+101.325\\text{ kPa}$) **before** multiplying by the temperature ratio $T_2 / T_1$, and subtract it back **after** you find $P_{2,\\text{abs}}$. Multiplying gauge pressure directly by $400/300$ gives the wrong answer (`40.0 psig`).",
              "problem": "A sealed rigid tank holds gas at **$30.0\\text{ psig}$** and **$27^\\circ\\text{C}$** ($300\\text{ K}$), then heats to **$127^\\circ\\text{C}$** ($400\\text{ K}$). Find the new **gauge pressure** ($\\text{psig}$).",
              "answer": "**$44.9\\text{ psig}$**.",
              "walkthrough": "We are given a sealed rigid tank, which means both the number of moles $n$ and the tank volume $V$ stay constant ($V_1 = V_2$). Starting conditions are $P_{1,\\text{gauge}} = 30.0\\text{ psig}$ and $T_1 = 27^\\circ\\text{C} \\approx 300\\text{ K}$; the final temperature is $T_2 = 127^\\circ\\text{C} \\approx 400\\text{ K}$. First convert the initial gauge pressure to absolute pressure by adding atmospheric pressure ($14.7\\text{ psi}$): $P_{1,\\text{abs}} = 30.0 + 14.7 = 44.7\\text{ psia}$. Dropping the constant volume from the Combined Gas Law leaves Gay-Lussac's Law, $\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$, so $P_{2,\\text{abs}} = P_{1,\\text{abs}}\\left(\\dfrac{T_2}{T_1}\\right)$. Substitute the numbers: $P_{2,\\text{abs}} = 44.7\\text{ psia} \\times \\dfrac{400\\text{ K}}{300\\text{ K}} = 44.7 \\times 1.3333 = 59.6\\text{ psia}$. Finally, convert back to gauge pressure by subtracting $14.7\\text{ psi}$: $P_{2,\\text{gauge}} = 59.6 - 14.7 = 44.9\\text{ psig}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Gas Density & Graham's Law (Light Gases Escape Faster)",
          "body": "At the same pressure and temperature, every liter of an ideal gas holds the same number of molecules—so a gas made of heavier molecules packs more mass into each liter (higher **density**). At the same time, lighter molecules zip around much faster than heavy ones at the same temperature, so light gases leak out through tiny pinholes (**effusion**) much more quickly.",
          "formulas": [
            {
              "label": "Ideal Gas Density",
              "eq": "\\rho = \\frac{P M}{R T}",
              "vars": [
                [
                  "$\\rho$",
                  "gas density in grams per liter ($\\text{g/L}$) when $P$ is in atm, $M$ is in $\\text{g/mol}$, and $R = 0.08206$"
                ],
                [
                  "$P$",
                  "absolute pressure of the gas in atmospheres (atm)"
                ],
                [
                  "$M$",
                  "molar mass (molecular weight) of the gas in grams per mole ($\\text{g/mol}$)"
                ],
                [
                  "$R$",
                  "universal gas constant, $0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$"
                ],
                [
                  "$T$",
                  "absolute temperature in Kelvin (K)"
                ]
              ],
              "steps": [
                "Find the gas's molar mass $M$ from the periodic table, remembering that common gases come in pairs (diatomic molecules): $\\text{O}_2 = 32$, $\\text{N}_2 = 28$, $\\text{H}_2 = 2$, and $\\text{Cl}_2 = 71\\text{ g/mol}$.",
                "Convert the given pressure into atmospheres (atm) and the given temperature into Kelvin (K).",
                "Substitute $P$, $M$, $R$, and $T$ into $\\rho = PM / (RT)$ to obtain the density in grams per liter ($\\text{g/L}$)."
              ],
              "variations": [
                "**Identifying an unknown gas:** If the density $\\rho$ is measured, rearrange the formula to $M = \\rho R T / P$ to find the gas's molar mass and match it to a candidate molecule.",
                "**Comparing two gases at the same $P$ and $T$:** Because $P$, $R$, and $T$ cancel out, gas density is directly proportional to molar mass: $\\rho_1 / \\rho_2 = M_1 / M_2$.",
                "**Effect of heating at constant pressure:** Raising $T$ in the denominator lowers density $\\rho$, which makes hot air lighter than cool surrounding air—the reason hot-air balloons rise."
              ],
              "example": "For oxygen gas ($\\text{O}_2$, $M = 32.0\\text{ g/mol}$) at standard temperature and pressure ($P = 1.0\\text{ atm}$, $T = 273.15\\text{ K}$), the denominator is $0.08206 \\times 273.15 = 22.415\\text{ L}\\cdot\\text{atm/mol}$, so $\\rho = 32.0 / 22.415 = 1.428\\text{ g/L}$, which rounds to **`1.43 g/L`**.",
              "problem": "Compute the density of oxygen gas ($\\text{O}_2$, $M = 32.0\\text{ g/mol}$) at STP ($P = 1.0\\text{ atm}$, $T = 273.15\\text{ K}$).",
              "answer": "**$1.43\\text{ g/L}$**.",
              "walkthrough": "We are given oxygen gas with molar mass $M = 32.0\\text{ g/mol}$ at standard temperature and pressure (STP), meaning $P = 1.0\\text{ atm}$ and $T = 273.15\\text{ K}$. Starting from the Ideal Gas Law $PV = nRT$ and replacing $n = m/M$ gives the density form $\\rho = \\dfrac{m}{V} = \\dfrac{PM}{RT}$. Because $P$ is in atmospheres and $M$ is in grams per mole, we use $R = 0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$ so density comes out in $\\text{g/L}$. Substitute the values: $\\rho = \\dfrac{(1.0\\text{ atm})(32.0\\text{ g/mol})}{(0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K}))(273.15\\text{ K})}$. Compute the numerator ($32.0$) and the denominator ($0.08206 \\times 273.15 = 22.415$, which is the STP molar volume). Finally divide: $\\rho = \\dfrac{32.0}{22.415} = 1.428\\text{ g/L}$, or **$1.43\\text{ g/L}$**."
            },
            {
              "label": "Graham's Law of Effusion (Leak Speed Ratio)",
              "eq": "\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}",
              "vars": [
                [
                  "$r_1, r_2$",
                  "effusion (pinhole escape) rates of Gas 1 and Gas 2, in any matching rate unit"
                ],
                [
                  "$M_1, M_2$",
                  "molar masses of Gas 1 and Gas 2 in $\\text{g/mol}$—notice that **Gas 2 is on top and Gas 1 is on the bottom** because heavier gases move more slowly"
                ]
              ],
              "steps": [
                "Label the lighter gas as Gas 1 and the heavier gas as Gas 2 so the ratio $r_1 / r_2$ comes out greater than $1$, making it easy to read as 'how many times faster.'",
                "Divide the heavier gas's molar mass by the lighter gas's molar mass ($M_2 / M_1$).",
                "Take the square root of that ratio to find the exact effusion speed ratio."
              ],
              "variations": [
                "**Comparing effusion TIME instead of rate:** A faster gas takes **less** time to escape, so the ratio flips: $t_1 / t_2 = \\sqrt{M_1 / M_2}$ (the heavier gas takes longer).",
                "**Finding an unknown gas's molar mass:** Square both sides of Graham's Law and solve for $M_2$: $M_2 = M_1 (r_1 / r_2)^2$.",
                "**Using gas density instead of molar mass:** Since density $\\rho$ is directly proportional to molar mass $M$ at the same pressure and temperature, you can also write $r_1 / r_2 = \\sqrt{\\rho_2 / \\rho_1}$."
              ],
              "example": "Comparing helium ($M_1 = 4\\text{ g/mol}$) with sulfur dioxide ($\\text{SO}_2$, $M_2 = 64\\text{ g/mol}$), dividing the heavier molar mass by the lighter one gives $64 / 4 = 16$, and taking the square root gives $\\sqrt{16} =$ **`4` times faster**.",
              "trap": "Never put $M_1$ on top when solving for effusion rate! Lighter molecules have **higher** average speed at the same temperature, so rate $r$ is **inversely** proportional to $\\sqrt{M}$.",
              "problem": "Through the same pinhole, how many times faster does Helium ($M_1 = 4\\text{ g/mol}$) leak than sulfur dioxide ($\\text{SO}_2$, $M_2 = 64\\text{ g/mol}$)?",
              "answer": "**$4\\times$ faster**.",
              "walkthrough": "We are comparing helium (Gas 1, $M_1 = 4\\text{ g/mol}$) against sulfur dioxide (Gas 2, $M_2 = 64\\text{ g/mol}$) leaking through the same pinhole at the same temperature. At a given temperature, both gases share the same average molecular kinetic energy, which means lighter molecules move faster in inverse proportion to the square root of their molar mass (Graham's Law): $\\dfrac{r_1}{r_2} = \\sqrt{\\dfrac{M_2}{M_1}}$. Substitute $M_2 = 64\\text{ g/mol}$ in the numerator and $M_1 = 4\\text{ g/mol}$ in the denominator: $\\dfrac{r_{\\text{He}}}{r_{\\text{SO}_2}} = \\sqrt{\\dfrac{64}{4}}$. First simplify the fraction inside the square root: $64 / 4 = 16$. Then take the square root: $\\sqrt{16} = 4$. Therefore, helium escapes **$4$ times faster** than sulfur dioxide."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Solution Concentration: Molarity ($M$), Molality ($m$) & Normality ($N$)",
          "body": "When you dissolve a substance (the **solute**, such as salt or sulfuric acid) into a liquid (the **solvent**, usually water), you create a **solution**. Chemistry problems describe how concentrated that solution is using four closely related formulas—pay close attention to what sits in the denominator of each one.",
          "formulas": [
            {
              "label": "Molarity ($M$)",
              "eq": "M = \\frac{\\text{mol solute}}{\\text{L solution}}",
              "vars": [
                [
                  "$M$",
                  "Molarity, measured in moles of solute per liter of finished solution ($\\text{mol/L}$, written as uppercase `M`)"
                ],
                [
                  "$\\text{mol solute}$",
                  "moles of dissolved substance, found by dividing solute mass in grams by its molecular weight ($\\text{MW}$)"
                ],
                [
                  "$\\text{L solution}$",
                  "total volume of the finished mixture in **liters** (divide milliliters by $1{,}000$)"
                ]
              ],
              "steps": [
                "If the problem gives the solute's mass in grams, convert it to moles by dividing by its molecular weight ($\\text{MW}$).",
                "Convert the total solution volume from milliliters ($\\text{mL}$) to **liters** ($\\text{L}$) by dividing by $1{,}000$.",
                "Divide moles of solute by liters of total solution to get the Molarity ($M$)."
              ],
              "variations": [
                "**Dilution formula (adding pure water):** Adding water does not change the number of solute moles, so $M_1 V_1 = M_2 V_2$. Both volumes can stay in $\\text{mL}$ or $\\text{L}$ as long as they use the same unit.",
                "**Finding the grams of solute needed:** Rearrange Molarity into $\\text{grams} = M \\times V(\\text{L}) \\times \\text{MW}$.",
                "**Temperature sensitivity:** Because liquid volume expands slightly when warmed, Molarity **changes** slightly with temperature."
              ],
              "example": "Dissolving $2.5\\text{ mol}$ of sodium chloride ($\\text{NaCl}$) to make $500\\text{ mL}$ ($0.50\\text{ L}$) of solution gives $M = 2.5\\text{ mol} / 0.50\\text{ L} =$ **`5.0 M`**.",
              "problem": "Dissolving **$2.5\\text{ mol}$** of NaCl to make **$500\\text{ mL}$** of aqueous solution gives what **Molarity ($M$)**?",
              "answer": "**$5.0\\text{ M}$**.",
              "walkthrough": "We are given $2.5\\text{ mol}$ of dissolved sodium chloride ($\\text{NaCl}$) and a total solution volume of $500\\text{ mL}$. Molarity is defined as moles of solute divided by **liters** of total solution, so we must convert milliliters to liters first: $V = \\dfrac{500\\text{ mL}}{1{,}000\\text{ mL/L}} = 0.50\\text{ L}$. Now substitute both values into $M = \\dfrac{\\text{mol solute}}{\\text{L solution}}$: $M = \\dfrac{2.5\\text{ mol}}{0.50\\text{ L}}$. Dividing $2.5$ by $0.50$ (which is the same as multiplying by $2$) gives **$5.0\\text{ mol/L}$**, written as **$5.0\\text{ M}$**."
            },
            {
              "label": "Molality ($m$) — Temperature-Independent",
              "eq": "m = \\frac{\\text{mol solute}}{\\text{kg solvent}}",
              "vars": [
                [
                  "$m$",
                  "Molality, measured in moles of solute per kilogram of pure solvent ($\\text{mol/kg}$, written as lowercase `m`)"
                ],
                [
                  "$\\text{mol solute}$",
                  "moles of dissolved substance"
                ],
                [
                  "$\\text{kg solvent}$",
                  "mass of the **solvent alone** (such as pure water, NOT the combined solution) in **kilograms**"
                ]
              ],
              "steps": [
                "Determine the moles of solute (if given grams, divide by the solute's molecular weight).",
                "Find the mass of the **solvent only**—not the total solution—and convert grams to **kilograms** by dividing by $1{,}000$.",
                "Divide moles of solute by kilograms of solvent to find the Molality ($m$)."
              ],
              "variations": [
                "**Why board exams highlight Molality:** Unlike liquid volume, mass never expands or contracts when temperature changes, so **molality ($m$) is completely independent of temperature**.",
                "**Colligative properties:** Boiling-point elevation ($\\Delta T_b = i K_b m$) and freezing-point depression ($\\Delta T_f = i K_f m$) always use **molality ($m$)** because temperature changes throughout those experiments.",
                "**When total solution mass is given:** Subtract the solute mass first so you isolate the solvent mass alone: $\\text{mass solvent} = \\text{mass solution} - \\text{mass solute}$."
              ],
              "example": "Dissolving $1.5\\text{ mol}$ of sugar in $500\\text{ g}$ ($0.50\\text{ kg}$) of pure water yields a molality of $m = 1.5\\text{ mol} / 0.50\\text{ kg} =$ **`3.0 m`**.",
              "trap": "Check the denominator every time: molality divides by **kilograms of solvent alone**, never by liters and never by total solution mass!",
              "problem": "Dissolving **$1.5\\text{ mol}$** of sugar in **$500\\text{ g}$** of pure water gives what **Molality ($m$)**—and why does molality not change with temperature?",
              "answer": "**$3.0\\text{ m}$**; mass does not expand or contract with temperature (unlike solution volume in Molarity).",
              "walkthrough": "We are given $1.5\\text{ mol}$ of sugar dissolved in $500\\text{ g}$ of pure water (the solvent). Because molality is defined as moles of solute per **kilogram** of solvent, convert the water mass from grams to kilograms first: $m_{\\text{solvent}} = \\dfrac{500\\text{ g}}{1{,}000\\text{ g/kg}} = 0.50\\text{ kg}$. Substitute into $m = \\dfrac{\\text{mol solute}}{\\text{kg solvent}}$: $m = \\dfrac{1.5\\text{ mol}}{0.50\\text{ kg}} = 3.0\\text{ mol/kg}$, or **$3.0\\text{ m}$**. Molality stays constant when temperature changes because both moles and kilograms depend only on mass, which does not expand or contract with heat (unlike the liquid volume in Molarity)."
            },
            {
              "label": "Normality ($N$)",
              "eq": "N = M \\times (\\text{eq/mol})",
              "vars": [
                [
                  "$N$",
                  "Normality, measured in reactive equivalents per liter ($\\text{eq/L}$, written as uppercase `N`)"
                ],
                [
                  "$M$",
                  "Molarity of the solution ($\\text{mol/L}$)"
                ],
                [
                  "$\\text{eq/mol}$",
                  "number of reactive equivalents per molecule: how many hydrogen ions ($H^+$) an acid donates, how many hydroxide ions ($OH^-$) a base donates, or how many electrons transfer in a redox reaction"
                ]
              ],
              "steps": [
                "Start with the Molarity $M$ of the acid, base, or reacting salt.",
                "Count the reactive equivalents per molecule: $1$ for $\\text{HCl}$ or $\\text{NaOH}$, $2$ for $\\text{H}_2\\text{SO}_4$ or $\\text{Ca(OH)}_2$, and $3$ for $\\text{H}_3\\text{PO}_4$.",
                "Multiply Molarity by the equivalents per mole ($N = M \\times \\text{eq/mol}$) to get Normality."
              ],
              "variations": [
                "**Fast acid–base titration formula:** Because Normality already builds in the number of $H^+$ or $OH^-$ ions per molecule, complete neutralization obeys $N_1 V_1 = N_2 V_2$ directly with no extra balancing factor.",
                "**Converting back to Molarity:** Divide Normality by equivalents per mole: $M = N / (\\text{eq/mol})$. For instance, $6.0\\text{ N}$ sulfuric acid ($\\text{H}_2\\text{SO}_4$, $2\\text{ eq/mol}$) is $3.0\\text{ M}$.",
                "**Monoprotic acids and bases:** When a compound supplies only $1$ reactive ion per molecule (such as $\\text{HCl}$, $\\text{HNO}_3$, or $\\text{NaOH}$), Normality equals Molarity ($N = M$)."
              ],
              "example": "A $3.0\\text{ M}$ solution of sulfuric acid ($\\text{H}_2\\text{SO}_4$) releases $2$ reactive $H^+$ ions from every molecule, so its Normality is $N = 3.0 \\times 2 =$ **`6.0 N`**.",
              "problem": "What is the **Normality ($N$)** of a **$3.0\\text{ M}$** solution of sulfuric acid ($\\text{H}_2\\text{SO}_4$)?",
              "answer": "**$6.0\\text{ N}$**.",
              "walkthrough": "We are given a sulfuric acid ($\\text{H}_2\\text{SO}_4$) solution with Molarity $M = 3.0\\text{ mol/L}$ and asked for its Normality ($N$). Normality counts total reactive equivalents per liter rather than whole molecules per liter, using $N = M \\times (\\text{eq/mol})$. Looking at the formula $\\text{H}_2\\text{SO}_4$, each molecule contains $2$ replaceable acidic hydrogen ions ($\\text{H}^+$), so its equivalence factor is $2\\text{ eq/mol}$. Substitute both values: $N = (3.0\\text{ mol/L}) \\times (2\\text{ eq/mol}) = 6.0\\text{ eq/L}$, or **$6.0\\text{ N}$**."
            },
            {
              "label": "Molarity from Weight Percent & Density (Lab-Bottle Shortcut)",
              "eq": "M = \\frac{10 \\times (\\%\\text{ wt}) \\times \\rho}{\\text{MW}}",
              "vars": [
                [
                  "$M$",
                  "Molarity of the concentrated chemical bottle ($\\text{mol/L}$)"
                ],
                [
                  "$\\%\\text{ wt}$",
                  "weight percent written as a plain number from $0$ to $100$ (enter `49` for $49\\%$, NOT `0.49`)"
                ],
                [
                  "$\\rho$",
                  "solution density in grams per milliliter ($\\text{g/mL}$), which numerically matches specific gravity"
                ],
                [
                  "$\\text{MW}$",
                  "molecular weight (molar mass) of the solute in grams per mole ($\\text{g/mol}$)"
                ]
              ],
              "steps": [
                "Read the label's weight percent as a whole number (for example, $49\\%$ becomes $49$) and confirm that the solution density $\\rho$ is in $\\text{g/mL}$.",
                "Multiply $10 \\times (\\%\\text{ wt}) \\times \\rho$. The factor $10$ comes from $1{,}000\\text{ mL/L}$ divided by $100\\%$, which gives the grams of pure solute in $1\\text{ L}$ of bottle liquid.",
                "Divide that solute mass per liter by the solute's molecular weight ($\\text{MW}$) to obtain Molarity directly."
              ],
              "variations": [
                "**When specific gravity (SG) is given instead of density:** Because pure water has a density of $1.00\\text{ g/mL}$, specific gravity equals $\\rho$ in $\\text{g/mL}$ numerically (for instance, $\\text{SG} = 1.38$ means $\\rho = 1.38\\text{ g/mL}$).",
                "**Finding Normality directly from a bottle label:** Compute Molarity $M$ first, then multiply by the molecule's reactive equivalents per mole.",
                "**Solving backward for weight percent:** Rearrange the formula to $\\%\\text{ wt} = (M \\times \\text{MW}) / (10 \\times \\rho)$."
              ],
              "example": "For a bottle of $49\\%$ by mass $\\text{H}_2\\text{SO}_4$ ($\\text{MW} = 98\\text{ g/mol}$) with density $\\rho = 1.38\\text{ g/mL}$, the numerator is $10 \\times 49 \\times 1.38 = 676.2\\text{ g/L}$. Dividing by $98\\text{ g/mol}$ gives **`6.90 M`**.",
              "trap": "Never enter `0.49` for $49\\%$ in this shortcut! The factor of `10` in the numerator already includes dividing by $100$ for percent and multiplying by $1{,}000$ to go from milliliters to liters ($1{,}000 / 100 = 10$).",
              "problem": "A lab bottle of **$49\\%$ by mass** $\\text{H}_2\\text{SO}_4$ ($\\text{MW} = 98\\text{ g/mol}$) has density $\\rho = 1.38\\text{ g/mL}$. Find its Molarity.",
              "answer": "**$6.90\\text{ M}$**.",
              "walkthrough": "We are given a concentrated sulfuric acid bottle with weight percent $\\%\\text{ wt} = 49$, solution density $\\rho = 1.38\\text{ g/mL}$, and molecular weight $\\text{MW} = 98\\text{ g/mol}$. In $1\\text{ L}$ ($1{,}000\\text{ mL}$) of this bottle, the total liquid mass is $1{,}000 \\times 1.38 = 1{,}380\\text{ g}$, and $49\\%$ of that mass is pure acid—which is exactly what the lab-bottle formula $M = \\dfrac{10 \\times (\\%\\text{ wt}) \\times \\rho}{\\text{MW}}$ computes in one step. Substitute the numbers (entering $49$, not $0.49$): $M = \\dfrac{10 \\times 49 \\times 1.38}{98}$. Multiply the numerator first: $10 \\times 49 = 490$, and $490 \\times 1.38 = 676.2\\text{ g of }\\text{H}_2\\text{SO}_4\\text{ per liter}$. Now divide by the molecular weight: $M = \\dfrac{676.2}{98} = 6.90\\text{ mol/L}$, or **$6.90\\text{ M}$**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Intensive versus Extensive Properties (Easy Sample-Size Test)",
          "headers": [
            "Type",
            "Plain-English Test (Cut Sample in Half)",
            "Examples"
          ],
          "rows": [
            [
              "**Intensive**",
              "Stays the **same** even if you take only half the sample.",
              "Temperature, density, boiling point, pressure, resistivity, and concentration ($M, m$)."
            ],
            [
              "**Extensive**",
              "Gets cut in **half** when you take half the sample.",
              "Mass, volume, total energy, heat capacity, electrical resistance of a cut wire, and number of moles."
            ]
          ],
          "problem": "**Decision Pair (Intensive vs. Extensive):** Cut a copper cable in half. Which properties stay identical (**intensive**), and which drop in half (**extensive**)?",
          "answer": "**Intensive** (unchanged): density, resistivity, temperature, boiling point. **Extensive** (halved): mass, volume, electrical resistance of the piece, heat capacity.",
          "walkthrough": "Imagine slicing a uniform copper cable cleanly into two equal halves and measuring every property on just one half. Anything that describes the material itself—its density, electrical resistivity, temperature, and boiling point—does not depend on how much copper you hold, so those properties stay identical (**intensive**). Anything that scales with the size or amount of the piece—its mass, volume, total heat capacity, and the end-to-end electrical resistance $R = \\rho L / A$ (since length $L$ was cut in half)—drops by half (**extensive**)."
        },
        {
          "type": "concept",
          "title": "Colligative Properties: Boiling, Freezing, Osmotic Pressure & Vapor Pressure",
          "body": "**Colligative properties** depend strictly on the **number** of dissolved solute particles—not what chemical identity those particles have. As an everyday analogy, think of dissolved particles like stray traffic cones crowding a highway lane so cars take longer to leave (keeping in mind that in real solutions, solute molecules physically interfere with solvent escape and equilibrium entropy rather than acting as rigid solid barriers). For ionic salts that split into ions in water, multiply by the **van 't Hoff factor ($i$)**.",
          "formulas": [
            {
              "label": "Boiling-Point Elevation & Freezing-Point Depression",
              "eq": "\\begin{aligned} \\Delta T_b &= i\\,K_b\\,m, \\quad T_b = T_b^\\circ + \\Delta T_b \\\\ \\Delta T_f &= i\\,K_f\\,m, \\quad T_f = T_f^\\circ - \\Delta T_f \\end{aligned}",
              "vars": [
                [
                  "$\\Delta T_b, \\Delta T_f$",
                  "amount by which the boiling point rises and the freezing point drops, in degrees Celsius ($^\\circ\\text{C}$)"
                ],
                [
                  "$i$",
                  "**van 't Hoff factor**, the number of particles one formula unit breaks into in solution ($i = 1$ for sugar/glucose, $i \\approx 2$ for $\\text{NaCl}$, $i \\approx 3$ for $\\text{CaCl}_2$)"
                ],
                [
                  "$K_b, K_f$",
                  "solvent boiling and freezing constants; for pure water, $K_b = 0.512\\,^\\circ\\text{C/m}$ and $K_f = 1.86\\,^\\circ\\text{C/m}$"
                ],
                [
                  "$m$",
                  "solution **molality** in moles of solute per kilogram of pure solvent ($\\text{mol/kg}$)"
                ]
              ],
              "steps": [
                "Find the ideal van 't Hoff factor $i$ by counting how many dissolved particles form per unit (non-electrolytes like sugar stay whole with $i = 1$; strong salts count total ions: $\\text{CaCl}_2 \\to \\text{Ca}^{2+} + 2\\text{Cl}^-$, so $i = 3$).",
                "Multiply $i \\times K_b \\times m$ for boiling elevation (always **add** to $100^\\circ\\text{C}$ for water) or $i \\times K_f \\times m$ for freezing depression (always **subtract** from $0^\\circ\\text{C}$ for water)."
              ],
              "variations": [
                "**Real ionic solutions:** Because opposite ions weakly attract each other (ion pairing), real measured $i$ values are slightly smaller than ideal whole numbers at higher concentrations."
              ],
              "example": "Dissolving $\\text{CaCl}_2$ ($i = 3$) at $m = 0.50\\text{ m}$ in water ($K_b = 0.512$, $K_f = 1.86$) raises boiling point by $3(0.512)(0.50) = 0.768^\\circ\\text{C}$ to **`100.77 °C`** and drops freezing point by $3(1.86)(0.50) = 2.79^\\circ\\text{C}$ to **`-2.79 °C`**.",
              "trap": "Never forget to **subtract** $\\Delta T_f$ from the solvent's freezing point ($0 - 2.79 = -2.79^\\circ\\text{C}$), and never forget $i$ when the solute is a salt like $\\text{NaCl}$ or $\\text{CaCl}_2$!",
              "problem": "Calcium chloride ($\\text{CaCl}_2$, ideal **$i = 3$**) is dissolved in pure water at molality **$m = 0.50\\text{ m}$** ($K_b = 0.512\\,^\\circ\\text{C/m}$, $K_f = 1.86\\,^\\circ\\text{C/m}$). Find the new boiling point and new freezing point.",
              "answer": "Boiling point **$100.77\\,^\\circ\\text{C}$** ($\\Delta T_b = 0.768^\\circ\\text{C}$); freezing point **$-2.79\\,^\\circ\\text{C}$** ($\\Delta T_f = 2.79^\\circ\\text{C}$).",
              "walkthrough": "We are given calcium chloride ($\\text{CaCl}_2$), which splits into one $\\text{Ca}^{2+}$ ion and two $\\text{Cl}^-$ ions (ideal van 't Hoff factor $i = 3$), molality $m = 0.50\\text{ mol/kg}$, and water constants $K_b = 0.512\\,^\\circ\\text{C/m}$ and $K_f = 1.86\\,^\\circ\\text{C/m}$. Step 1 (Boiling point): Multiply $\\Delta T_b = i K_b m = 3 \\times 0.512 \\times 0.50 = 1.5 \\times 0.512 = 0.768^\\circ\\text{C}$. Add to water's normal boiling point ($100.00^\\circ\\text{C}$) to obtain $T_b = 100.768^\\circ\\text{C}$ (about $100.77\\,^\\circ\\text{C}$). Step 2 (Freezing point): Multiply $\\Delta T_f = i K_f m = 3 \\times 1.86 \\times 0.50 = 1.5 \\times 1.86 = 2.79^\\circ\\text{C}$. Subtract from water's normal freezing point ($0.00^\\circ\\text{C}$) to obtain $T_f = -2.79\\,^\\circ\\text{C}$—which is why road salts melt ice below zero."
            },
            {
              "label": "Osmotic Pressure ($\\Pi = i M R T$)",
              "eq": "\\Pi = i\\,M\\,R\\,T",
              "vars": [
                [
                  "$\\Pi$",
                  "osmotic pressure needed to stop pure solvent from flowing across a semipermeable membrane into the solution, in atmospheres (atm)"
                ],
                [
                  "$i, M$",
                  "van 't Hoff factor and **Molarity** in moles per liter ($\\text{mol/L}$)—note osmotic pressure uses Molarity $M$, not molality $m$"
                ],
                [
                  "$R, T$",
                  "universal gas constant ($0.08206\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$) and **absolute** temperature in Kelvin (K)"
                ]
              ],
              "steps": [
                "Convert temperature from Celsius to **Kelvin** by adding $273.15$, and verify the concentration is Molarity $M$ ($\\text{mol/L}$).",
                "Count the van 't Hoff factor $i$ ($1$ for glucose/protein, $2$ for $\\text{NaCl}$).",
                "Multiply $i \\times M \\times 0.08206 \\times T$ to obtain osmotic pressure $\\Pi$ in atmospheres (multiply by $101.325$ to convert to kilopascals)."
              ],
              "variations": [
                "**Reverse osmosis (RO) desalination:** Pushing seawater at a pressure **greater than $\\Pi$** forces pure water *backward* through the membrane, leaving concentrated salt behind."
              ],
              "example": "A $0.10\\text{ M}$ $\\text{NaCl}$ solution ($i = 2$) at $25^\\circ\\text{C}$ ($298.15\\text{ K}$) develops osmotic pressure $\\Pi = 2(0.10)(0.08206)(298.15) =$ **`4.89 atm`** (**`495.8 kPa`**).",
              "trap": "Do not confuse $M$ (Molarity, used in $\\Pi = iMRT$) with $m$ (molality, used in $\\Delta T_b$ and $\\Delta T_f$), and never plug Celsius directly into $T$!",
              "problem": "Find the osmotic pressure (in $\\text{atm}$ and $\\text{kPa}$) of a **$0.10\\text{ M}$** aqueous $\\text{NaCl}$ solution (ideal **$i = 2$**) at **$25^\\circ\\text{C}$** ($R = 0.08206\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$).",
              "answer": "**$4.89\\text{ atm}$** (**$495.8\\text{ kPa}$**).",
              "walkthrough": "We are given Molarity $M = 0.10\\text{ mol/L}$, ideal van 't Hoff factor $i = 2$ for $\\text{NaCl}$ ($\\text{Na}^+ + \\text{Cl}^-$), temperature $T = 25^\\circ\\text{C}$, and $R = 0.08206\\text{ L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$. First convert temperature to absolute Kelvin: $T = 25 + 273.15 = 298.15\\text{ K}$. Next substitute all values into $\\Pi = i M R T$: $\\Pi = 2 \\times 0.10 \\times 0.08206 \\times 298.15$. Multiply step by step: $2 \\times 0.10 = 0.20$; $0.20 \\times 0.08206 = 0.016412$; and $0.016412 \\times 298.15 = 4.8932\\text{ atm}$ (rounds to $4.89\\text{ atm}$). Finally convert to kilopascals using $1\\text{ atm} = 101.325\\text{ kPa}$: $4.8932 \\times 101.325 = 495.81\\text{ kPa}$."
            },
            {
              "label": "Raoult's Law of Vapor-Pressure Lowering",
              "eq": "\\begin{aligned} P_{\\text{soln}} &= X_{\\text{solvent}}\\,P^\\circ_{\\text{solvent}} \\\\ \\Delta P &= P^\\circ_{\\text{solvent}} - P_{\\text{soln}} = X_{\\text{solute}}\\,P^\\circ_{\\text{solvent}} \\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{soln}}, P^\\circ_{\\text{solvent}}$",
                  "vapor pressure of the finished solution and vapor pressure of the **pure** solvent at the same temperature (in mmHg, torr, or kPa)"
                ],
                [
                  "$X_{\\text{solvent}}, X_{\\text{solute}}$",
                  "mole fractions of solvent and dissolved solute particles; note $X_{\\text{solvent}} + X_{\\text{solute}} = 1$"
                ],
                [
                  "$\\Delta P$",
                  "vapor-pressure lowering caused by dissolving a nonvolatile solute (using $i \\cdot n_{\\text{solute}}$ total particle moles for electrolytes)"
                ]
              ],
              "steps": [
                "Compute effective solute particle moles as $i \\times n_{\\text{solute}}$ (for sugar, $i = 1$; for $\\text{NaCl}$, $i = 2$).",
                "Form the solvent mole fraction $X_{\\text{solvent}} = \\dfrac{n_{\\text{solvent}}}{n_{\\text{solvent}} + i\\,n_{\\text{solute}}}$.",
                "Multiply $X_{\\text{solvent}} \\times P^\\circ_{\\text{solvent}}$ for the new vapor pressure, or subtract from $P^\\circ_{\\text{solvent}}$ to get the drop $\\Delta P$."
              ],
              "variations": [
                "**Why vapor-pressure lowering causes boiling-point elevation:** A lower vapor pressure requires heating the solution to a *higher* temperature before vapor pressure equals $1\\text{ atm}$ and boiling starts!"
              ],
              "example": "Adding $1.0\\text{ mol}$ $\\text{NaCl}$ ($i = 2$, so $2.0\\text{ mol}$ ions) to $8.0\\text{ mol}$ pure water ($P^\\circ = 23.8\\text{ mmHg}$ at $25^\\circ\\text{C}$) gives $X_{\\text{water}} = 8/(8+2) = 0.80$, lowering vapor pressure to $0.80(23.8) =$ **`19.04 mmHg`** (a drop of **`4.76 mmHg`**).",
              "trap": "Always count **total dissolved particle moles ($i \\cdot n_{\\text{solute}}$)** in the denominator—forgetting $i = 2$ for $\\text{NaCl}$ understates the vapor-pressure drop!",
              "problem": "Dissolve **$1.0\\text{ mol}$** of $\\text{NaCl}$ (ideal **$i = 2$**, nonvolatile) in **$8.0\\text{ mol}$** of water at $25^\\circ\\text{C}$ ($P^\\circ_{\\text{water}} = 23.8\\text{ mmHg}$). Find $P_{\\text{soln}}$ and the vapor-pressure lowering $\\Delta P$.",
              "answer": "**$P_{\\text{soln}} = 19.04\\text{ mmHg}$** and **$\\Delta P = 4.76\\text{ mmHg}$**.",
              "walkthrough": "We are given $1.0\\text{ mol}$ of nonvolatile $\\text{NaCl}$ ($i = 2$, forming $2.0\\text{ mol}$ of ions), $8.0\\text{ mol}$ of pure water, and pure water vapor pressure $P^\\circ = 23.8\\text{ mmHg}$. Step 1: Total dissolved particle moles equal $n_{\\text{total}} = 8.0 + (2 \\times 1.0) = 10.0\\text{ mol}$. Step 2: Solvent mole fraction is $X_{\\text{water}} = 8.0 / 10.0 = 0.80$, and solute-particle mole fraction is $X_{\\text{solute}} = 2.0 / 10.0 = 0.20$. Step 3: Multiply by pure vapor pressure: $P_{\\text{soln}} = 0.80 \\times 23.8 = 19.04\\text{ mmHg}$. Step 4: Find the vapor-pressure lowering: $\\Delta P = 0.20 \\times 23.8 = 4.76\\text{ mmHg}$ (sanity check: $23.8 - 19.04 = 4.76\\text{ mmHg}$)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Quantum Numbers, Electron-Filling Rules & Periodic Table Trends",
          "headers": [
            "Concept / Symbol",
            "Allowed Values / Core Rule",
            "Periodic Trend or Meaning"
          ],
          "rows": [
            [
              "**Principal ($n$)** & **Angular ($\\ell$)**",
              "$n = 1, 2, 3, \\dots$ (shell); $\\ell = 0, 1, \\dots, n - 1$ ($s=0, p=1, d=2, f=3$)",
              "Shell energy/size grows with $n$; $\\ell$ sets orbital shape ($s$ sphere, $p$ dumbbell)."
            ],
            [
              "**Magnetic ($m_\\ell$)** & **Spin ($m_s$)**",
              "$m_\\ell = -\\ell, \\dots, 0, \\dots, +\\ell$ ($2\\ell + 1$ orbitals); $m_s = +\\tfrac{1}{2}$ or $-\\tfrac{1}{2}$",
              "Sets orbital orientation in space and electron spin direction (max $2$ electrons per orbital)."
            ],
            [
              "**Aufbau, Pauli & Hund**",
              "**Aufbau**: fill lowest energy first ($1s, 2s, 2p, 3s, 3p, 4s, 3d\\dots$). **Pauli**: no two electrons share all 4 quantum numbers. **Hund**: fill degenerate orbitals singly with parallel spins before pairing.",
              "Shell holds max **$2n^2$** electrons; subshell holds max **$2(2\\ell + 1)$** electrons."
            ],
            [
              "**Atomic Radius**",
              "Distance from nucleus to outer electron cloud",
              "**Decreases** left $\\to$ right across a period (stronger nuclear pull); **increases** down a group (new shells)."
            ],
            [
              "**Ionization Energy & Electronegativity**",
              "Energy to remove an electron / pull on shared bond electrons",
              "**Increases** left $\\to$ right across a period; **decreases** down a group (fluorine tops electronegativity!)."
            ]
          ],
          "problem": "How many maximum electrons fit inside shell **$n = 3$** and subshell **$3d$** ($\\ell = 2$)? Also rank **sodium (Na)**, **chlorine (Cl)**, and **potassium (K)** from **smallest to largest atomic radius**.",
          "answer": "Shell **$n = 3$**: max **$18$ electrons**; **$3d$ subshell**: max **$10$ electrons**. Atomic radius: **Cl < Na < K**.",
          "walkthrough": "Part 1 (Quantum counting): For principal quantum number $n = 3$, the shell capacity formula $2n^2$ gives $2(3^2) = 2(9) = 18$ electrons total (split across $3s = 2$, $3p = 6$, and $3d = 10$). For the $3d$ subshell ($\\ell = 2$), allowed magnetic quantum numbers are $m_\\ell = -2, -1, 0, +1, +2$—that is $2(2) + 1 = 5$ orbitals. By the Pauli exclusion principle, each orbital holds at most $2$ electrons (spins $+\\tfrac{1}{2}$ and $-\\tfrac{1}{2}$), giving $2 \\times 5 = 10$ electrons. Part 2 (Periodic trend): Na and Cl sit in the same Period 3, and higher nuclear charge pulls Cl's outer shell tighter, so **Cl < Na**. Potassium (K) sits one row below Na in Group 1 with an extra electron shell, so **Na < K**. Combining both ranks gives **Cl < Na < K** (and ionization energy reverses that order: K < Na < Cl)."
        }
      ]
    },
    {
      "id": "esas01-acids-electrochem",
      "heading": "2. ESAS 01 Chemistry: Acids, pH, Stoichiometry & Electrolysis",
      "lead": "How to measure acidity and basicity on the pH scale, identify which chemical ingredient runs out first, calculate electroplated metal mass, and convert fuel energy into power-plant megawatts.",
      "blocks": [
        {
          "type": "concept",
          "title": "Acids, Bases & The pH Scale",
          "body": "**Acids** release hydrogen ions ($H^+$) in water; they taste sour, turn blue litmus paper **red**, and react with active metals to release hydrogen gas ($H_2$). **Bases** release hydroxide ions ($OH^-$); they taste bitter, feel slippery, and turn red litmus paper **blue**. Because ion concentrations span tiny fractions like $10^{-12}\\text{ M}$ up to $1\\text{ M}$, the **pH scale** ($0$ to $14$, with $7$ neutral at $25^\\circ\\text{C}$) compresses those powers of $10$ into simple numbers.",
          "formulas": [
            {
              "label": "pH and pOH Definitions",
              "eq": "\\begin{aligned} \\text{pH} &= -\\log_{10}[H^+] \\\\ \\text{pOH} &= -\\log_{10}[OH^-] \\end{aligned}",
              "vars": [
                [
                  "$[H^+]$",
                  "molar concentration of hydrogen ions in moles per liter ($\\text{mol/L}$), which measures acidity"
                ],
                [
                  "$[OH^-]$",
                  "molar concentration of hydroxide ions in moles per liter ($\\text{mol/L}$), which measures basicity"
                ],
                [
                  "$\\text{pH}$",
                  "acidity index on the $0$–$14$ scale: below $7$ is acidic, equal to $7$ is neutral, and above $7$ is basic"
                ]
              ],
              "steps": [
                "Confirm that the ion concentration $[H^+]$ (or $[OH^-]$) is expressed in Molarity ($\\text{mol/L}$).",
                "Take the base-10 logarithm using your calculator's `log` key—never the natural logarithm `ln` key.",
                "Flip the sign with the leading minus so the resulting pH or pOH is a clean positive number."
              ],
              "variations": [
                "**Working backward from pH to $[H^+]$:** Undo the negative base-10 logarithm by raising $10$ to the negative pH power: $[H^+] = 10^{-\\text{pH}}$.",
                "**Strong diprotic acid check:** One mole of strong sulfuric acid ($\\text{H}_2\\text{SO}_4$) releases two moles of $H^+$ ions, so a $0.005\\text{ M}$ solution has $[H^+] = 2 \\times 0.005 = 0.01\\text{ M}$, giving $\\text{pH} = 2.0$.",
                "**Every $1$-unit pH drop multiplies acidity by $10$:** Because the scale is logarithmic, lowering pH by $\\Delta$ units multiplies $[H^+]$ by $10^\\Delta$."
              ],
              "example": "For an acidic solution with $[H^+] = 1.0 \\times 10^{-3}\\text{ M}$, taking $\\log_{10}(10^{-3}) = -3.0$ and flipping the sign gives $\\text{pH} = -(-3.0) =$ **`3.0`**, which is acidic because $3.0 < 7$.",
              "trap": "Dropping the pH from $5$ to $3$ is a $2$-unit change, which makes the solution $10^2 = 100$ times more acidic—NOT $2$ times more acidic!",
              "problem": "An acidic solution has hydrogen-ion concentration $[\\text{H}^+] = 1.0 \\times 10^{-3}\\text{ M}$. Find its pH and classify it.",
              "answer": "**$\\text{pH} = 3.0$** (acidic).",
              "walkthrough": "We are given the hydrogen-ion concentration $[\\text{H}^+] = 1.0 \\times 10^{-3}\\text{ M}$ in moles per liter, so no unit conversion is needed. Apply the definition $\\text{pH} = -\\log_{10}[\\text{H}^+]$ directly: $\\text{pH} = -\\log_{10}(1.0 \\times 10^{-3})$. Because the base-10 logarithm of $10^{-3}$ is simply its exponent, $-3.0$, placing the negative sign in front gives $\\text{pH} = -(-3.0) = 3.0$. Since $3.0$ is below the neutral midpoint of $7.0$, the solution is classified as **acidic**."
            },
            {
              "label": "Water pH–pOH Balance (at $25^\\circ\\text{C}$)",
              "eq": "\\text{pH} + \\text{pOH} = 14",
              "vars": [
                [
                  "$\\text{pH}$",
                  "hydrogen-ion acidity index on the $0$–$14$ scale"
                ],
                [
                  "$\\text{pOH}$",
                  "hydroxide-ion basicity index on the $0$–$14$ scale"
                ],
                [
                  "$14$",
                  "constant derived from pure water's ion-product constant $K_w = [H^+][OH^-] = 1.0 \\times 10^{-14}$ at $25^\\circ\\text{C}$"
                ]
              ],
              "steps": [
                "Whenever the problem gives a **base** (such as sodium hydroxide $\\text{NaOH}$ or potassium hydroxide $\\text{KOH}$), find its hydroxide concentration $[OH^-]$ and compute $\\text{pOH} = -\\log_{10}[OH^-]$ first.",
                "Subtract $\\text{pOH}$ from $14$ to obtain the pH: $\\text{pH} = 14 - \\text{pOH}$.",
                "Run a quick sanity check: any base must finish with $\\text{pH} > 7$."
              ],
              "variations": [
                "**Alternative ion-product path:** You can also find $[H^+] = 10^{-14} / [OH^-]$ first and then take $-\\log_{10}[H^+]$; both routes produce the exact same pH.",
                "**Bases with two $OH^-$ groups:** A $0.005\\text{ M}$ solution of calcium hydroxide ($\\text{Ca(OH)}_2$) releases two hydroxide ions per formula unit, so $[OH^-] = 2 \\times 0.005 = 0.01\\text{ M}$, giving $\\text{pOH} = 2.0$ and $\\text{pH} = 12.0$.",
                "**Neutral pure water at $25^\\circ\\text{C}$:** Both ion concentrations equal $1.0 \\times 10^{-7}\\text{ M}$, so $\\text{pH} = \\text{pOH} = 7.0$."
              ],
              "example": "For $0.01\\text{ M}$ sodium hydroxide ($\\text{NaOH}$), we have $[OH^-] = 1.0 \\times 10^{-2}\\text{ M}$, so $\\text{pOH} = -\\log_{10}(10^{-2}) = 2.0$. Subtracting from $14$ gives $\\text{pH} = 14 - 2.0 =$ **`12.0`**, which is strongly basic.",
              "trap": "The classic base trap is taking $-\\log_{10}(0.01) = 2$ and stopping at `pH = 2`! Because $\\text{NaOH}$ supplies $OH^-$ (not $H^+$), `2` is the **pOH**, so you must subtract it from $14$ to get `pH = 12`.",
              "problem": "Find the **pH** of a **$0.01\\text{ M}$** strong base solution of $\\text{NaOH}$ at $25^\\circ\\text{C}$.",
              "answer": "**$\\text{pH} = 12.0$** (strongly basic).",
              "walkthrough": "Sodium hydroxide ($\\text{NaOH}$) is a strong base that dissociates completely in water, releasing one hydroxide ion ($\\text{OH}^-$) per formula unit. Therefore, a $0.01\\text{ M}$ solution gives $[\\text{OH}^-] = 0.01\\text{ M} = 1.0 \\times 10^{-2}\\text{ M}$. Because we know $[\\text{OH}^-]$, first calculate $\\text{pOH}$: $\\text{pOH} = -\\log_{10}(1.0 \\times 10^{-2}) = -(-2.0) = 2.0$. Next use the water balance at $25^\\circ\\text{C}$, $\\text{pH} + \\text{pOH} = 14$, to solve for pH: $\\text{pH} = 14 - 2.0 = 12.0$. As a sanity check, $12.0$ is well above $7$, confirming a strongly basic solution."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Limiting Reagent, Percent Yield & Faraday's Law of Electrolysis",
          "body": "As an everyday analogy, think of a chemical reaction like baking sandwiches: whichever ingredient runs out **first** caps the maximum number of sandwiches you can make. In chemistry, that bottleneck reactant is the **limiting reagent**, and the maximum product it allows is the **theoretical yield** (keeping in mind that real chemical reactions also lose product to side reactions, incomplete conversion, or lab spills). In **electrolysis**—where a steady direct-current (DC) power supply plates metal onto a surface such as a copper busbar—the amount of metal deposited is set directly by the total electric charge ($I \\times t$) pushed through the bath.",
          "formulas": [
            {
              "label": "Percent Yield",
              "eq": "\\%\\text{ Yield} = \\frac{\\text{Actual Product}}{\\text{Theoretical Product}} \\times 100\\%",
              "vars": [
                [
                  "$\\text{Actual Product}$",
                  "amount of product actually recovered and weighed in the experiment, in grams (g) or moles (mol)"
                ],
                [
                  "$\\text{Theoretical Product}$",
                  "maximum possible amount of product calculated from the **limiting reagent**, in the same unit"
                ],
                [
                  "$\\%\\text{ Yield}$",
                  "reaction recovery efficiency, which is always $\\le 100\\%$ for a pure, dry product"
                ]
              ],
              "steps": [
                "Convert each starting reactant into moles and divide by its coefficient in the balanced chemical equation. The reactant giving the **smallest** value is the **limiting reagent**.",
                "Use only the limiting reagent and the balanced mole ratios to calculate the maximum **theoretical product**.",
                "Divide the actual recovered amount by the theoretical amount, then multiply by $100\\%$ to express the result as a percentage."
              ],
              "variations": [
                "**Predicting real lab output:** When a known percent yield is given, multiply the theoretical amount by the decimal yield: $\\text{Actual} = \\text{Theoretical} \\times (\\%\\text{ Yield} / 100)$.",
                "**Leftover excess reagent:** To find how much of the non-limiting reactant remains untouched, subtract the moles consumed by the limiting reagent from the starting moles of the excess reactant.",
                "**Flexible matching units:** Percent yield works identically whether both numbers are in grams or both are in moles, as long as both use the same unit."
              ],
              "example": "If the limiting reagent allows a theoretical yield of $40\\text{ g}$ of salt and the lab recovers $34\\text{ g}$, dividing $34 / 40 = 0.85$ and multiplying by $100\\%$ gives **`85.0%`**.",
              "problem": "A chemical synthesis predicts a theoretical yield of **$40\\text{ g}$** from the limiting reagent, while the lab collects **$34\\text{ g}$**. Compute percent yield.",
              "answer": "**$85.0\\%$**.",
              "walkthrough": "We are given a theoretical yield of $40\\text{ g}$ (the maximum possible output predicted from the limiting reagent) and an actual collected yield of $34\\text{ g}$. Both quantities are already in grams, so no unit conversion is needed. Substitute them into $\\%\\text{ Yield} = \\dfrac{\\text{Actual Product}}{\\text{Theoretical Product}} \\times 100\\%$: $\\%\\text{ Yield} = \\dfrac{34\\text{ g}}{40\\text{ g}} \\times 100\\%$. First compute the decimal fraction: $34 / 40 = 0.85$. Then multiply by $100\\%$ to convert to a percentage: $0.85 \\times 100\\% = \\mathbf{85.0\\%}$."
            },
            {
              "label": "Faraday's Law of Electrolysis",
              "eq": "m = \\frac{I \\, t \\, M}{n \\, F}",
              "vars": [
                [
                  "$m$",
                  "mass of metal plated onto the cathode or gas released at an electrode, in grams (g)"
                ],
                [
                  "$I$",
                  "steady direct-current (DC) electric current flowing through the cell, in amperes (A)"
                ],
                [
                  "$t$",
                  "duration that the current flows, strictly in **seconds** (s)—always convert minutes or hours into seconds first"
                ],
                [
                  "$M$",
                  "atomic or molar mass of the plated element in grams per mole (for example, copper $\\text{Cu} = 63.55$, silver $\\text{Ag} = 107.87$, aluminum $\\text{Al} = 26.98\\text{ g/mol}$)"
                ],
                [
                  "$n$",
                  "number of electrons needed to reduce one ion ($1$ for $\\text{Ag}^+$, $2$ for $\\text{Cu}^{2+}$, $3$ for $\\text{Al}^{3+}$)"
                ],
                [
                  "$F$",
                  "Faraday's constant, the charge of one mole of electrons: $96{,}485\\text{ C/mol}$ (commonly rounded to $96{,}500\\text{ C/mol}$ in board problems)"
                ]
              ],
              "steps": [
                "Convert the plating time $t$ into **seconds** (multiply minutes by $60$, or hours by $3{,}600$) so $I \\times t$ gives electric charge in coulombs ($\\text{C}$).",
                "Identify the ion charge $n$ from the chemical bath (for example, copper sulfate $\\text{CuSO}_4$ contains $\\text{Cu}^{2+}$ ions, so $n = 2$).",
                "Substitute $I$, $t$, $M$, $n$, and $F$ into $m = (I t M) / (n F)$ to find the deposited mass in grams."
              ],
              "variations": [
                "**Solving for plating time $t$ or current $I$:** Rearrange the formula to $t = (m n F) / (I M)$ or $I = (m n F) / (t M)$.",
                "**Two plating cells wired in series:** Because the exact same electric charge ($I t$) passes through both cells, the ratio of masses plated equals the ratio of their equivalent weights: $m_1 / m_2 = (M_1 / n_1) / (M_2 / n_2)$.",
                "**When total charge $Q$ in coulombs is given directly:** Replace $I t$ with $Q$ to write $m = Q M / (n F)$."
              ],
              "example": "Plating copper from $\\text{Cu}^{2+}$ ($n = 2$, $M = 63.55\\text{ g/mol}$) with $I = 10\\text{ A}$ for $t = 1{,}930\\text{ s}$ ($F = 96{,}500\\text{ C/mol}$) transfers $Q = 19{,}300\\text{ C}$, which equals $0.20\\text{ mol}$ of electrons and $0.10\\text{ mol}$ of copper, depositing $0.10 \\times 63.55 =$ **`6.355 g`**.",
              "trap": "The two most common mistakes in electrolysis problems are forgetting to convert minutes or hours into **seconds**, and forgetting the ion charge $n$ in the denominator.",
              "problem": "A plating bath passes **$I = 10\\text{ A}$** for **$t = 1{,}930\\text{ s}$** through $\\text{Cu}^{2+}$ ($n = 2$, $M = 63.55\\text{ g/mol}$, $F = 96{,}500\\text{ C/mol}$). What mass of copper deposits?",
              "answer": "**$6.355\\text{ g}$**.",
              "walkthrough": "We are given direct current $I = 10\\text{ A}$, time $t = 1{,}930\\text{ s}$ (already in seconds), copper molar mass $M = 63.55\\text{ g/mol}$, ion charge $n = 2$ electrons per $\\text{Cu}^{2+}$ ion, and Faraday's constant $F = 96{,}500\\text{ C/mol}$. Apply Faraday's Law of Electrolysis, $m = \\dfrac{I t M}{n F}$. First compute the total electric charge passed: $Q = I t = (10\\text{ A})(1{,}930\\text{ s}) = 19{,}300\\text{ C}$. Next find the denominator: $n F = 2 \\times 96{,}500 = 193{,}000\\text{ C/mol of Cu}$. Notice that the moles of copper plated is simply $\\dfrac{19{,}300}{193{,}000} = 0.100\\text{ mol}$. Finally multiply by copper's molar mass: $m = 0.100\\text{ mol} \\times 63.55\\text{ g/mol} = \\mathbf{6.355\\text{ g}}$."
            }
          ],
          "bullets": [
            "**AN OX / RED CAT (Always True):** **Oxidation** (losing electrons) ALWAYS occurs at the **Anode**, and **Reduction** (gaining electrons) ALWAYS occurs at the **Cathode**. This rule holds in both discharging batteries (galvanic cells) and charging or plating baths (electrolytic cells), even though the `+` and `-` terminal signs flip!"
          ]
        },
        {
          "type": "concept",
          "title": "Fuel Heating Value (Bomb Calorimeter) & Power Plant Output",
          "body": "To measure how much heat energy a fuel carries per kilogram, engineers burn a tiny weighed sample inside a sealed steel vessel called a **bomb calorimeter** submerged in a known bath of water. Once that fuel heating value is known, multiplying it by the fuel burn rate and the plant's thermal efficiency tells you how many megawatts of electrical power a real power plant delivers to the grid.",
          "formulas": [
            {
              "label": "Bomb Calorimeter Gross Calorific Value (GCV)",
              "eq": "\\begin{aligned} Q &= m_w c_w \\Delta T \\\\ \\text{GCV} &= \\frac{Q}{m_{\\text{fuel}}} \\end{aligned}",
              "vars": [
                [
                  "$Q$",
                  "total heat released by burning the fuel sample and absorbed by the water bath, in joules (J) or kilojoules (kJ)"
                ],
                [
                  "$m_w$",
                  "mass of water inside the calorimeter bath, in grams (g) or kilograms (kg)"
                ],
                [
                  "$c_w$",
                  "specific heat capacity of liquid water: $4.184\\text{ J/(g}\\cdot^\\circ\\text{C)} = 4.184\\text{ kJ/(kg}\\cdot^\\circ\\text{C)}$"
                ],
                [
                  "$\\Delta T$",
                  "temperature rise of the water bath ($T_{\\text{final}} - T_{\\text{initial}}$), in degrees Celsius ($^\\circ\\text{C}$) or Kelvin (K)"
                ],
                [
                  "$\\text{GCV}$",
                  "Gross Calorific Value (also called Higher Heating Value, HHV): total heat energy released per unit mass of fuel, in $\\text{kJ/g}$ or $\\text{MJ/kg}$"
                ],
                [
                  "$m_{\\text{fuel}}$",
                  "mass of the small fuel sample burned inside the sealed steel bomb, in grams (g) or kilograms (kg)"
                ]
              ],
              "steps": [
                "Find the heat absorbed by the water bath using $Q = m_w c_w \\Delta T$. If the problem also specifies a calorimeter water equivalent $W$, add it to $m_w$ so $Q = (m_w + W) c_w \\Delta T$.",
                "Check your energy unit: when $m_w$ is in grams and $c_w = 4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$, $Q$ comes out in **joules**; divide by $1{,}000$ to convert to **kilojoules**.",
                "Divide the heat $Q$ (in kJ) by the fuel mass $m_{\\text{fuel}}$ (in g) to get $\\text{GCV}$ in $\\text{kJ/g}$, which is numerically identical to $\\text{MJ/kg}$."
              ],
              "variations": [
                "**Including the metal calorimeter's water equivalent ($W$):** Because the steel bomb and container warm up alongside the water, include their equivalent water mass: $Q = (m_w + W) c_w \\Delta T$.",
                "**Net Calorific Value (NCV) compared with Gross Calorific Value (GCV):** Gross Calorific Value (Higher Heating Value) assumes any water vapor formed during combustion condenses back to liquid and gives back its latent heat; Net Calorific Value (Lower Heating Value) subtracts that steam heat, so $\\text{NCV} < \\text{GCV}$.",
                "**Handy unit identity:** One kilojoule per gram equals one megajoule per kilogram ($1\\text{ kJ/g} = 1\\text{ MJ/kg}$), because both numerator and denominator scale by $1{,}000$."
              ],
              "example": "Burning $1.0\\text{ g}$ of coal warms $3{,}000\\text{ g}$ of water ($c_w = 4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$) by $\\Delta T = 3.0^\\circ\\text{C}$. The water absorbs $Q = 3{,}000 \\times 4.184 \\times 3.0 = 37{,}656\\text{ J} = 37.656\\text{ kJ}$, so dividing by $1.0\\text{ g}$ gives **`37.66 kJ/g`**.",
              "trap": "Watch joules versus kilojoules carefully! Multiplying grams by $4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$ produces **joules**, so you must divide by $1{,}000$ before reporting $\\text{kJ/g}$.",
              "problem": "Burning **$1.0\\text{ g}$** of coal warms **$3{,}000\\text{ g}$** of water ($c_w = 4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$) by **$\\Delta T = 3.0^\\circ\\text{C}$**. Find the coal's Gross Calorific Value (GCV).",
              "answer": "**$37.66\\text{ kJ/g}$** ($37.66\\text{ MJ/kg}$).",
              "walkthrough": "We are given a fuel sample of mass $m_{\\text{fuel}} = 1.0\\text{ g}$ that heats $m_w = 3{,}000\\text{ g}$ of water ($c_w = 4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$) by $\\Delta T = 3.0^\\circ\\text{C}$. All heat released by burning the coal goes into warming the water bath, so first compute total heat absorbed using $Q = m_w c_w \\Delta T$: $Q = (3{,}000\\text{ g})(4.184\\text{ J/(g}\\cdot^\\circ\\text{C)})(3.0^\\circ\\text{C})$. Multiply step by step: $3{,}000 \\times 4.184 = 12{,}552\\text{ J/}^\\circ\\text{C}$, and $12{,}552 \\times 3.0 = 37{,}656\\text{ J}$. Convert joules to kilojoules by dividing by $1{,}000$: $Q = 37.656\\text{ kJ}$. Finally divide by the fuel mass to get the Gross Calorific Value (GCV): $\\text{GCV} = \\dfrac{37.656\\text{ kJ}}{1.0\\text{ g}} = \\mathbf{37.66\\text{ kJ/g}}$ (which is identically **$37.66\\text{ MJ/kg}$**)."
            },
            {
              "label": "Power Plant Thermal-to-Electrical Output",
              "eq": "P_{\\text{out}} = \\eta \\, \\dot{m} \\cdot \\text{CV}",
              "vars": [
                [
                  "$P_{\\text{out}}$",
                  "net electrical power output delivered to the grid, in watts (W), kilowatts (kW), or megawatts (MW)"
                ],
                [
                  "$\\eta$",
                  "overall thermal-to-electrical efficiency of the power plant, written as a **decimal** (for example, $25\\% = 0.25$)"
                ],
                [
                  "$\\dot{m}$",
                  "fuel burn rate (mass flow rate) in **kilograms per second** ($\\text{kg/s}$)—divide $\\text{kg/hr}$ by $3{,}600$"
                ],
                [
                  "$\\text{CV}$",
                  "fuel calorific (heating) value in $\\text{J/kg}$, $\\text{kJ/kg}$, or $\\text{MJ/kg}$, which directly sets the power unit of $P_{\\text{out}}$"
                ]
              ],
              "steps": [
                "Convert the fuel burn rate into **kilograms per second**: remember $1\\text{ metric ton} = 1{,}000\\text{ kg}$ and $1\\text{ hour} = 3{,}600\\text{ s}$, so multiply metric tons per hour by $1{,}000 / 3{,}600$.",
                "Multiply $\\dot{m} \\times \\text{CV}$ to obtain the raw **thermal power input** $P_{\\text{th}}$. Multiplying $\\text{kg/s}$ by $\\text{MJ/kg}$ gives **megawatts (MW)** directly.",
                "Multiply thermal power input $P_{\\text{th}}$ by the plant efficiency $\\eta$ (as a decimal) to find the net electrical output $P_{\\text{out}}$."
              ],
              "variations": [
                "**When thermal power is already given (such as a nuclear reactor):** Skip $\\dot{m} \\cdot \\text{CV}$ and simply multiply $P_{\\text{e}} = \\eta P_{\\text{th}}$. For example, a $200\\text{ MW}_{\\text{th}}$ reactor at $30\\%$ efficiency delivers $200 \\times 0.30 =$ **`60 MWe`**.",
                "**Finding required fuel rate for a target megawatt output:** Rearrange to $\\dot{m} = P_{\\text{out}} / (\\eta \\cdot \\text{CV})$ in $\\text{kg/s}$, then multiply by $3{,}600$ if the question asks for kilograms per hour.",
                "**Clean SI power pairings:** $\\text{kg/s} \\times \\text{kJ/kg} = \\text{kW}$, and $\\text{kg/s} \\times \\text{MJ/kg} = \\text{MW}$."
              ],
              "example": "Burning $2\\text{ metric tons/hr}$ equals $\\dot{m} = 2{,}000 / 3{,}600 = 0.5556\\text{ kg/s}$. With fuel heating value $\\text{CV} = 15\\text{ MJ/kg}$, raw thermal input is $0.5556 \\times 15 = 8.333\\text{ MW}_{\\text{th}}$, and at $25\\%$ efficiency the electrical output is $0.25 \\times 8.333 =$ **`2.083 MW`**.",
              "trap": "Never plug **metric tons per hour** directly into the power formula! Because $1\\text{ W} = 1\\text{ J/s}$, you must convert metric tons to kilograms ($\\times 1{,}000$) and hours to **seconds** ($\\div 3{,}600$).",
              "problem": "A biomass plant burns **$2\\text{ metric tons/hr}$** of fuel ($\\text{CV} = 15\\text{ MJ/kg}$) at **$25\\%$** overall efficiency. Find its electrical output power.",
              "answer": "**$2.08\\text{ MW}$**.",
              "walkthrough": "We are given a fuel burn rate of $2\\text{ metric tons/hr}$, a fuel calorific value (heating value) of $\\text{CV} = 15\\text{ MJ/kg}$, and an overall plant efficiency of $\\eta = 25\\% = 0.25$. Because power in megawatts is megajoules per **second**, first convert the mass flow rate into kilograms per second (using $1\\text{ metric ton} = 1{,}000\\text{ kg}$ and $1\\text{ hr} = 3{,}600\\text{ s}$): $\\dot{m} = \\dfrac{2 \\times 1{,}000\\text{ kg}}{3{,}600\\text{ s}} = \\dfrac{2{,}000}{3{,}600} = 0.5556\\text{ kg/s}$. Next find the raw thermal power input entering the boiler: $P_{\\text{th}} = \\dot{m} \\cdot \\text{CV} = (0.5556\\text{ kg/s})(15\\text{ MJ/kg}) = 8.333\\text{ MW}_{\\text{th}}$. Finally multiply by the plant efficiency to get the electrical output: $P_{\\text{out}} = 0.25 \\times 8.333\\text{ MW} = 2.083\\text{ MW}$, which rounds to **$2.08\\text{ MW}$**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Chemical Kinetics (Arrhenius Rule) & Nuclear Half-Life Decay",
          "body": "Chemical reactions speed up sharply when heated because more colliding molecules have enough energy to clear the **activation-energy barrier ($E_a$)**. Electrical engineers meet this exact law directly as the **$10^\\circ\\text{C}$ insulation-aging rule** (Montsinger's rule): raising a transformer or motor winding's hot-spot temperature by $10^\\circ\\text{C}$ roughly **doubles** its chemical degradation rate and **cuts insulation life in half**! Meanwhile, radioactive decay follows first-order kinetics with a constant **half-life ($t_{1/2}$)**.",
          "formulas": [
            {
              "label": "Arrhenius Equation & The $10^\\circ\\text{C}$ Rate-Doubling Rule",
              "eq": "\\begin{aligned} k &= A\\,e^{-E_a / (R T)} \\\\ \\ln\\!\\left(\\frac{k_2}{k_1}\\right) &= \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) \\end{aligned}",
              "vars": [
                [
                  "$k, A$",
                  "reaction rate constant (at temperature $T$) and collision frequency factor $A$"
                ],
                [
                  "$E_a$",
                  "activation energy in **joules per mole** ($\\text{J/mol}$)—multiply $\\text{kJ/mol}$ by $1{,}000$ to match $R$"
                ],
                [
                  "$R, T_1, T_2$",
                  "universal gas constant $8.314\\text{ J/(mol}\\cdot\\text{K)}$ and **absolute** temperatures in Kelvin (K)"
                ]
              ],
              "steps": [
                "Convert both temperatures to **Kelvin** ($+273.15$) and activation energy $E_a$ to **joules per mole** ($\\text{J/mol}$).",
                "Evaluate $(1/T_1 - 1/T_2)$, multiply by $E_a / 8.314$ to get $\\ln(k_2 / k_1)$, and take $e^{(\\dots)}$ to find the exact speedup ratio $k_2 / k_1$.",
                "For electrical-insulation rule-of-thumb checks, use the **$10^\\circ\\text{C}$ rule**: $L_2 = L_1 / 2^{\\Delta T / 10}$ (every $+10^\\circ\\text{C}$ halves service life)."
              ],
              "variations": [
                "**Why $10^\\circ\\text{C}$ doubles reaction speed:** Near room temperature ($300\\text{ K}$ to $310\\text{ K}$), an activation energy of $E_a \\approx 53.6\\text{ kJ/mol}$ gives $k_2 / k_1 = 2.00$ exactly—that is the chemistry behind transformer insulation aging!"
              ],
              "example": "With $E_a = 50\\text{ kJ/mol}$ warming from $300\\text{ K}$ to $310\\text{ K}$, $\\ln(k_2/k_1) = (50{,}000/8.314)(1/300 - 1/310) = 0.6467$, so $k_2/k_1 = e^{0.6467} =$ **`1.91×` faster** (nearly doubling in just $10\\text{ K}$). By the $10^\\circ\\text{C}$ rule, insulation rated $20\\text{ yr}$ at $105^\\circ\\text{C}$ drops to **`5 yr`** at $125^\\circ\\text{C}$ ($+20^\\circ\\text{C}$).",
              "trap": "Never plug $E_a$ in $\\text{kJ/mol}$ alongside $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$—you will be off by a factor of $1{,}000$ inside an exponential! Also always use Kelvin.",
              "problem": "Part A: A reaction with **$E_a = 50\\text{ kJ/mol}$** warms from **$T_1 = 300\\text{ K}$** to **$T_2 = 310\\text{ K}$** ($R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$). Find $k_2 / k_1$. Part B: A motor's insulation lasts **$20\\text{ yr}$** at **$105^\\circ\\text{C}$**. Estimate its life if run continuously at **$125^\\circ\\text{C}$** (using the $10^\\circ\\text{C}$ halving rule).",
              "answer": "Part A: **$k_2 / k_1 = 1.91$** (nearly doubles). Part B: **$5\\text{ years}$**.",
              "walkthrough": "Part A: Convert activation energy to joules per mole: $E_a = 50 \\times 1{,}000 = 50{,}000\\text{ J/mol}$. Evaluate the reciprocal temperature difference: $1/300 - 1/310 = (310 - 300)/(300 \\times 310) = 10 / 93{,}000 = 1.0753 \\times 10^{-4}\\text{ K}^{-1}$. Multiply by $E_a / R = 50{,}000 / 8.314 = 6{,}013.95\\text{ K}$: $\\ln(k_2 / k_1) = 6{,}013.95 \\times 1.0753 \\times 10^{-4} = 0.6467$. Exponentiate: $k_2 / k_1 = e^{0.6467} = 1.9092$, or **$1.91\\times$ faster**. Part B: Temperature rose by $\\Delta T = 125 - 105 = 20^\\circ\\text{C}$, which equals $20 / 10 = 2$ ten-degree steps. Halving twice divides lifetime by $2^2 = 4$: $L_2 = 20 / 4 = \\mathbf{5\\text{ years}}$."
            },
            {
              "label": "First-Order Half-Life & Nuclear Decay",
              "eq": "t_{1/2} = \\frac{\\ln 2}{k} \\approx \\frac{0.693}{k}, \\qquad N(t) = N_0\\left(\\frac{1}{2}\\right)^{t / t_{1/2}}",
              "vars": [
                [
                  "$t_{1/2}$",
                  "half-life—time required for half of the remaining reactant or radioactive nuclei to decay (independent of starting amount $N_0$!)"
                ],
                [
                  "$k$",
                  "first-order decay rate constant (units: $\\text{s}^{-1}$, $\\text{min}^{-1}$, or $\\text{yr}^{-1}$)"
                ],
                [
                  "$N_0, N(t)$",
                  "initial quantity (grams, moles, counts, or nuclei) and remaining quantity after elapsed time $t$"
                ]
              ],
              "steps": [
                "If given the rate constant $k$, compute half-life with $t_{1/2} = 0.693 / k$ (or $\\ln 2 / k$ for higher precision).",
                "Divide elapsed time $t$ by half-life $t_{1/2}$ to count how many half-lives have passed.",
                "Multiply the initial amount $N_0$ by $(1/2)^{\\text{number of half-lives}}$ (equivalently $N(t) = N_0 e^{-kt}$)."
              ],
              "variations": [
                "**Only first-order decay has a constant half-life:** Regardless of whether you start with $100\\text{ g}$ or $1\\text{ g}$, the time to lose half stays identical."
              ],
              "example": "A first-order reaction with $k = 0.0231\\text{ min}^{-1}$ has $t_{1/2} = 0.693 / 0.0231 =$ **`30.0 min`**. Separately, an $80\\text{ g}$ isotope with $t_{1/2} = 8\\text{ days}$ undergoes $24 / 8 = 3$ half-lives in $24\\text{ days}$, leaving $80 \\times (1/2)^3 = 80 / 8 =$ **`10.0 g`**.",
              "trap": "Never multiply by $1/2$ once per day—divide total time $t$ by **$t_{1/2}$** first! And note that after $3$ half-lives you still have $1/8$ left, NOT zero ($1/2 + 1/2$ does not finish it!).",
              "problem": "Part A: Find the half-life of a first-order reaction with **$k = 0.0231\\text{ min}^{-1}$**. Part B: An **$80\\text{ g}$** sample of iodine-131 ($t_{1/2} = 8\\text{ days}$) sits for **$24\\text{ days}$**. How much remains?",
              "answer": "Part A: **$t_{1/2} = 30.0\\text{ min}$**. Part B: **$10.0\\text{ g}$** remaining.",
              "walkthrough": "Part A: Apply the first-order half-life equation $t_{1/2} = \\ln 2 / k \\approx 0.693 / k$. Substituting $k = 0.0231\\text{ min}^{-1}$ gives $t_{1/2} = 0.693 / 0.0231 = 30.0\\text{ min}$ (using exact $\\ln 2 = 0.69315$ gives $30.01\\text{ min}$). Part B: Count how many half-lives fit into $24\\text{ days}$: $t / t_{1/2} = 24 / 8 = 3$ half-lives. Multiply initial mass $N_0 = 80\\text{ g}$ by $(1/2)^3 = 1/8$: $N(24) = 80 \\times (1/8) = 10.0\\text{ g}$ (step check: $80 \\to 40$ at day 8, $\\to 20$ at day 16, $\\to 10\\text{ g}$ at day 24)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Le Chatelier's Principle (How Chemical Equilibrium Responds to Stress)",
          "headers": [
            "Stress Applied to Equilibrium",
            "Shift Direction",
            "Plain-English Reason"
          ],
          "rows": [
            [
              "**Add reactant** (or remove product)",
              "Shifts **RIGHT** ($\\to$ products)",
              "Consumes extra reactant or replaces missing product."
            ],
            [
              "**Increase pressure** (shrink volume)",
              "Shifts toward **FEWER gas moles**",
              "Relieves crowding inside the container (no shift if gas moles tie!)."
            ],
            [
              "**Raise temperature** ($+\\text{heat}$)",
              "Exothermic: **LEFT**; Endothermic: **RIGHT**",
              "Treat **heat** as a product in exothermic reactions ($\\Delta H < 0$) and as a reactant in endothermic reactions ($\\Delta H > 0$)."
            ],
            [
              "**Add a catalyst**",
              "**NO shift** (no change in $K_{\\text{eq}}$!)",
              "Speeds forward and reverse rates **equally**, reaching equilibrium faster without moving it."
            ]
          ],
          "problem": "For the exothermic Haber reaction $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) + \\text{heat}$, which way does equilibrium shift when you (1) **increase pressure**, (2) **raise temperature**, and (3) **add an iron catalyst**?",
          "answer": "(1) **RIGHT** (4 gas moles $\\to$ 2 gas moles); (2) **LEFT** (consumes added heat); (3) **NO shift** (speeds both directions equally).",
          "walkthrough": "Apply Le Chatelier's principle one stress at a time. (1) **Higher pressure** favors the side with fewer total gas moles: the left side has $1 + 3 = 4$ moles of gas while the right side has only $2$ moles of gas, so equilibrium shifts **RIGHT** to make more ammonia ($\\text{NH}_3$). (2) Because the reaction is **exothermic**, heat sits on the product side; **raising temperature** adds heat, so equilibrium shifts **LEFT** to absorb that extra heat. (3) Adding an **iron catalyst** lowers activation energy in both directions identically, reaching equilibrium faster with **NO shift** in final composition or $K_{\\text{eq}}$."
        }
      ]
    },
    {
      "id": "esas01-energy-chem",
      "heading": "3. Chemistry Energy Topics: Batteries, Solar Cells, Storage & Photosynthesis",
      "lead": "PRC BEE Resolution No. 40, series of 2024 explicitly tests solar photovoltaic cells, batteries, electrochemical energy storage, photosynthesis, and renewable energy under ESAS Chemistry.",
      "blocks": [
        {
          "type": "table",
          "caption": "Electrochemical Cells & Energy Storage Technologies (Decision Pairs)",
          "headers": [
            "System / Cell",
            "Core Mechanism",
            "Key Board Distinction"
          ],
          "rows": [
            [
              "**Galvanic (Voltaic) Cell** (Discharging Battery)",
              "Spontaneous oxidation–reduction reaction ($\\Delta G < 0$, $E_{\\text{cell}} > 0$) releases electrical energy.",
              "Anode is **oxidation ($-$)** and cathode is **reduction ($+$)**; electrons travel through the external wire from anode to cathode."
            ],
            [
              "**Electrolytic Cell** (Charging / Electroplating)",
              "An external direct-current (DC) source forces a non-spontaneous reaction ($\\Delta G > 0$).",
              "**AN OX, RED CAT still holds!** Only the terminal polarity reverses: anode is **oxidation ($+$)** and cathode is **reduction ($-$)**."
            ],
            [
              "**Secondary Batteries** (Lead-Acid and Lithium-Ion)",
              "Lead-acid (about $2.0\\text{ V/cell}$, $\\text{H}_2\\text{SO}_4$ electrolyte, about $50\\%$ depth of discharge); lithium-ion (about $3.6\\text{–}3.7\\text{ V/cell}$, $\\text{Li}^+$ intercalation; $\\text{LiFePO}_4$ about $3.2\\text{ V}$, about $80\\%$ depth of discharge).",
              "High **energy density** ($\\text{Wh/kg}$) for multi-hour backup; by contrast, primary cells (such as $1.5\\text{ V}$ alkaline batteries) are non-rechargeable."
            ],
            [
              "**Hydrogen Proton Exchange Membrane (PEM) Fuel Cell**",
              "Electrochemical reaction ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$) fed by a **continuous external fuel supply**.",
              "Generates power continuously as long as hydrogen and oxygen flow, with no recharge downtime and without Carnot heat-engine temperature limits."
            ],
            [
              "**Supercapacitor (Electric Double-Layer Capacitor, EDLC)**",
              "Stores electrostatic charge physically in an electric double layer without slow chemical reactions.",
              "Extremely high **power density** ($\\text{W/kg}$) and $10^5\\text{–}10^6$ charge cycles for rapid surges, but much lower energy density ($\\text{Wh/kg}$) than batteries."
            ],
            [
              "**Photosynthesis (Biomass Energy)**",
              "$6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{light} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$ driven by chlorophyll.",
              "An **endothermic** process that captures sunlight in chemical bonds—the exact chemical reverse of exothermic combustion and respiration."
            ]
          ],
          "problem": "**Decision Pair (Discharging vs. Charging Battery & Battery vs. Supercapacitor):** When a rechargeable Li-ion battery switches from discharging to charging, does oxidation move from anode to cathode? And why pair a supercapacitor with a battery in a microgrid?",
          "answer": "**No**—oxidation ALWAYS stays at the anode (**AN OX, RED CAT**), while the electrode +/- polarity and physical plates swap roles. A **supercapacitor** handles rapid high-power surges (high W/kg), while the **battery** supplies long-duration energy (high Wh/kg).",
          "walkthrough": "Separate the chemical definition of an electrode from its `+` or `-` terminal label. By definition, **oxidation always occurs at the anode** and **reduction always occurs at the cathode** (**AN OX, RED CAT**). When a rechargeable lithium-ion battery switches from discharging (galvanic mode) to charging (electrolytic mode), the current reverses direction, so the physical plates swap which one is the anode and the anode becomes the positive terminal—yet oxidation still happens at whichever electrode is currently acting as the anode. For the microgrid pairing, a **supercapacitor** excels at fast, high-power bursts (high $\\text{W/kg}$, hundreds of thousands of cycles) while a **battery** stores far more total energy for hours of steady supply (high $\\text{Wh/kg}$)."
        },
        {
          "type": "concept",
          "title": "Nernst Cell Voltage, Battery Bank Sizing & Solar Photovoltaic (PV) Efficiency",
          "body": "Three practical engineering formulas tie chemistry directly to electrical systems: the **Nernst equation** predicts how an electrochemical cell's voltage shifts as ion concentrations change, the **battery bank sizing equation** translates daily load energy into required ampere-hours, and the **solar photovoltaic (PV) efficiency equation** measures how much incident sunlight a solar module converts into usable electricity.",
          "formulas": [
            {
              "label": "Standard Cell Potential & Nernst Equation ($25^\\circ\\text{C}$)",
              "eq": "\\begin{aligned}E^\\circ_{\\text{cell}} &= E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} \\\\ E_{\\text{cell}} &= E^\\circ_{\\text{cell}} - \\frac{0.0592}{n}\\log_{10} Q\\end{aligned}",
              "vars": [
                [
                  "$E^\\circ_{\\text{cathode}}, E^\\circ_{\\text{anode}}$",
                  "standard reduction potentials in volts (V) from the electrochemical table; for a spontaneous galvanic cell, the more positive value acts as the cathode"
                ],
                [
                  "$n$",
                  "total number of moles of electrons transferred in the balanced oxidation–reduction (redox) reaction"
                ],
                [
                  "$Q$",
                  "reaction quotient $[\\text{Products}] / [\\text{Reactants}]$ using aqueous ion concentrations (pure solids and pure liquids are omitted because their activity is $1$)"
                ]
              ],
              "diagram": {
                "id": "chem-galvanic-cell",
                "caption": "A galvanic cell produces electricity spontaneously as electrons flow from the oxidizing anode to the reducing cathode while the salt bridge keeps both solutions electrically neutral."
              },
              "steps": [
                "Identify which half-reaction is reduced (the cathode, higher standard reduction potential $E^\\circ$) and which is oxidized (the anode, lower $E^\\circ$), then compute $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$, keeping minus signs carefully.",
                "Write the reaction quotient $Q$ as aqueous product ion concentrations divided by aqueous reactant ion concentrations, omitting solid metal electrodes.",
                "Substitute $E^\\circ_{\\text{cell}}$, $n$, and $Q$ into the Nernst equation at $25^\\circ\\text{C}$. Notice that when $Q < 1$, $\\log_{10} Q$ is negative, so subtracting a negative number causes the cell voltage to **increase** above $E^\\circ_{\\text{cell}}$."
              ],
              "variations": [
                "**Cell at chemical equilibrium (dead battery):** When the reaction reaches equilibrium, $E_{\\text{cell}} = 0$ and $Q = K_{\\text{eq}}$, which rearranges to $\\log_{10} K_{\\text{eq}} = n E^\\circ_{\\text{cell}} / 0.0592$.",
                "**Link to Gibbs free energy ($\\Delta G^\\circ$):** Standard free energy change is $\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}$. A positive cell voltage ($E^\\circ_{\\text{cell}} > 0$) corresponds directly to a negative free energy change ($\\Delta G^\\circ < 0$), confirming a spontaneous galvanic cell."
              ],
              "example": "For $\\text{Fe}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Fe}^{2+}(aq) + \\text{Cu}(s)$ ($E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, $E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$, $n = 2$), standard potential is $0.34 - (-0.44) = +0.78\\text{ V}$. With $[\\text{Fe}^{2+}] = 0.10\\text{ M}$ and $[\\text{Cu}^{2+}] = 1.0\\text{ M}$, we get $Q = 0.10$, $\\log_{10}(0.10) = -1$, and $E_{\\text{cell}} = 0.78 - (0.0296)(-1) = 0.8096\\text{ V} \\approx$ **`+0.81 V`**.",
              "trap": "Never multiply a standard reduction potential $E^\\circ$ by a reaction's stoichiometric coefficient! Voltage ($E^\\circ$) is energy per coulomb—an **intensive** property that stays the same whether you double the reaction or not.",
              "problem": "A galvanic cell runs $\\text{Fe}(s) + \\text{Cu}^{2+}(aq) \\to \\text{Fe}^{2+}(aq) + \\text{Cu}(s)$ ($E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$, $E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$, $n=2$) at $25^\\circ\\text{C}$ with $[\\text{Fe}^{2+}] = 0.10\\text{ M}$ and $[\\text{Cu}^{2+}] = 1.0\\text{ M}$. Find $E^\\circ_{\\text{cell}}$ and $E_{\\text{cell}}$.",
              "answer": "**$E^\\circ_{\\text{cell}} = +0.78\\text{ V}$** and **$E_{\\text{cell}} = +0.81\\text{ V}$**.",
              "walkthrough": "We have a galvanic cell at $25^\\circ\\text{C}$ transferring $n = 2$ electrons per reaction, where copper ions gain electrons (cathode, $E^\\circ_{\\text{Cu}} = +0.34\\text{ V}$) and solid iron loses electrons (anode, $E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$). First compute the standard cell potential: $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = +0.34 - (-0.44) = +0.34 + 0.44 = \\mathbf{+0.78\\text{ V}}$. Next build the reaction quotient $Q$ using only aqueous ions (omitting solid iron and solid copper): $Q = \\dfrac{[\\text{Fe}^{2+}]}{[\\text{Cu}^{2+}]} = \\dfrac{0.10\\text{ M}}{1.0\\text{ M}} = 0.10$, so $\\log_{10} Q = \\log_{10}(0.10) = -1.0$. Now apply the Nernst equation at $25^\\circ\\text{C}$: $E_{\\text{cell}} = 0.78 - \\dfrac{0.0592}{2}(-1.0)$. Evaluate the Nernst factor first: $0.0592 / 2 = 0.0296$, and multiplying by $-1.0$ flips the sign to $+0.0296\\text{ V}$. Adding this boost gives $E_{\\text{cell}} = 0.78 + 0.0296 = 0.8096\\text{ V}$, or **$+0.81\\text{ V}$** (higher than $E^\\circ_{\\text{cell}}$ because reactants are more concentrated than products)."
            },
            {
              "label": "Off-Grid Battery Bank Capacity Sizing ($\\text{Ah}$)",
              "eq": "C_{\\text{Ah}} = \\frac{E_{\\text{daily}} \\times N_{\\text{days}}}{\\eta_{\\text{inv}} \\times \\text{DoD} \\times V_{\\text{sys}}}",
              "vars": [
                [
                  "$E_{\\text{daily}}$",
                  "daily alternating-current (AC) load energy in **watt-hours per day** ($\\text{Wh/day}$; multiply $\\text{kWh/day}$ by $1{,}000$)"
                ],
                [
                  "$N_{\\text{days}}$",
                  "days of autonomy (how many sunless or grid-out backup days the bank must survive)"
                ],
                [
                  "$\\eta_{\\text{inv}}, \\text{DoD}$",
                  "inverter conversion efficiency and maximum allowable depth of discharge (DoD), both entered as **decimals**"
                ],
                [
                  "$V_{\\text{sys}}$",
                  "nominal direct-current (DC) battery bus voltage, typically $12\\text{ V}$, $24\\text{ V}$, or $48\\text{ V}$"
                ]
              ],
              "steps": [
                "Convert the daily load from kilowatt-hours ($\\text{kWh/day}$) into watt-hours ($\\text{Wh/day}$) by multiplying by $1{,}000$, then multiply by the backup days $N_{\\text{days}}$ to get total AC energy needed.",
                "**Divide** by both inverter efficiency $\\eta_{\\text{inv}}$ and allowable depth of discharge ($\\text{DoD}$). Dividing makes the required bank larger so it covers inverter heat losses and avoids damaging deep discharges.",
                "Divide the required battery watt-hours by the DC bus voltage $V_{\\text{sys}}$ to obtain the minimum capacity in ampere-hours ($\\text{Ah}$)."
              ],
              "variations": [
                "**Chemistry depth-of-discharge limits:** Deep-cycle lead-acid banks are normally limited to $50\\%$ depth of discharge ($\\text{DoD} = 0.50$) to preserve cycle life, whereas lithium iron phosphate ($\\text{LiFePO}_4$) banks safely allow $80\\%$ ($\\text{DoD} = 0.80$).",
                "**Higher DC bus voltage lowers ampere-hours:** Stepping up from a $24\\text{ V}$ bank to a $48\\text{ V}$ bank cuts the required ampere-hour rating and cable current in half for the exact same stored watt-hours."
              ],
              "example": "For a $4.32\\text{ kWh/day}$ ($4{,}320\\text{ Wh/day}$) load needing $2$ backup days on a $24\\text{ V}$ bank ($\\eta_{\\text{inv}} = 0.90$, $\\text{DoD} = 0.50$), total AC energy is $8{,}640\\text{ Wh}$ and the denominator is $0.90 \\times 0.50 \\times 24 = 10.8\\text{ V}$, giving $8{,}640 / 10.8 =$ **`800 Ah`**.",
              "trap": "Never multiply the numerator by $\\eta_{\\text{inv}}$ or $\\text{DoD}$! Real losses and reserve margins always force you to buy a **larger** battery bank, so both decimal factors must sit in the denominator.",
              "problem": "An off-grid cabin uses **$4.32\\text{ kWh/day}$** AC through a **$90\\%$** efficient inverter backed by a **$24\\text{ V}$** lead-acid bank (**$50\\%$ max DoD**) for **$2\\text{ days}$** autonomy. Find the minimum bank capacity in **Ah**.",
              "answer": "**$800\\text{ Ah}$**.",
              "walkthrough": "We are given a daily alternating-current (AC) load of $4.32\\text{ kWh/day}$, $N_{\\text{days}} = 2\\text{ days}$ of autonomy, inverter efficiency $\\eta_{\\text{inv}} = 90\\% = 0.90$, maximum depth of discharge $\\text{DoD} = 50\\% = 0.50$, and direct-current (DC) bus voltage $V_{\\text{sys}} = 24\\text{ V}$. First convert daily energy to watt-hours: $E_{\\text{daily}} = 4.32 \\times 1{,}000 = 4{,}320\\text{ Wh/day}$. Over $2$ backup days, the total AC load energy is $E_{\\text{AC}} = 4{,}320 \\times 2 = 8{,}640\\text{ Wh}$. Substitute into $C_{\\text{Ah}} = \\dfrac{E_{\\text{daily}} \\times N_{\\text{days}}}{\\eta_{\\text{inv}} \\times \\text{DoD} \\times V_{\\text{sys}}}$: $C_{\\text{Ah}} = \\dfrac{8{,}640}{0.90 \\times 0.50 \\times 24}$. Evaluate the denominator carefully: $0.90 \\times 0.50 = 0.45$, and $0.45 \\times 24 = 10.8$. Finally divide: $C_{\\text{Ah}} = \\dfrac{8{,}640}{10.8} = \\mathbf{800\\text{ Ah}}$."
            },
            {
              "label": "Solar Photovoltaic (PV) Cell Fill Factor & Conversion Efficiency",
              "eq": "P_{\\max} = \\text{FF} \\cdot V_{oc} I_{sc}, \\quad \\eta = \\frac{P_{\\max}}{G \\cdot A} \\times 100\\%",
              "vars": [
                [
                  "$V_{oc}, I_{sc}$",
                  "open-circuit voltage in volts (V, measured at zero current) and short-circuit current in amperes (A, measured at zero voltage)"
                ],
                [
                  "$\\text{FF}$",
                  "fill factor, defined as $P_{\\max} / (V_{oc} I_{sc})$—a dimensionless squareness factor typically between $0.70$ and $0.85$"
                ],
                [
                  "$G, A$",
                  "incident solar irradiance in watts per square meter (standard test conditions, $\\text{STC} = 1{,}000\\text{ W/m}^2$) and panel area in square meters ($\\text{m}^2$)"
                ]
              ],
              "steps": [
                "Multiply $V_{oc} \\times I_{sc} \\times \\text{FF}$ to find the module's actual peak electrical output power $P_{\\max}$ in watts (W).",
                "Multiply solar irradiance $G$ ($\\text{W/m}^2$) by the module surface area $A$ ($\\text{m}^2$) to find the total incoming sunlight power $P_{\\text{in}}$ in watts.",
                "Divide $P_{\\max}$ by $P_{\\text{in}}$ and multiply by $100\\%$ to get conversion efficiency $\\eta$."
              ],
              "variations": [
                "**Semiconductor band-gap limit (Shockley–Queisser ceiling):** For silicon (band gap $E_g \\approx 1.1\\text{ eV}$), low-energy photons with $h\\nu < E_g$ pass straight through unabsorbed, while excess energy $(h\\nu - E_g)$ from high-energy photons turns into waste heat—capping single-junction solar efficiency near $33\\%$.",
                "**Maximum power point ($V_{mp}, I_{mp}$):** Real solar inverters track the knee of the current–voltage curve where $P_{\\max} = V_{mp} I_{mp} = \\text{FF} \\cdot V_{oc} I_{sc}$."
              ],
              "example": "A $1.6\\text{ m}^2$ solar panel under $1{,}000\\text{ W/m}^2$ receives $P_{\\text{in}} = 1{,}600\\text{ W}$ of sunlight. With $V_{oc} = 36\\text{ V}$, $I_{sc} = 10\\text{ A}$, and $\\text{FF} = 0.80$, it outputs $P_{\\max} = 0.80 \\times 360 =$ **`288 W`**, giving efficiency $\\eta = (288 / 1{,}600) \\times 100\\% =$ **`18.0%`**.",
              "trap": "Never multiply $V_{oc} \\times I_{sc}$ alone and call it the panel's output power! At open circuit the current is zero, and at short circuit the voltage is zero—you must multiply by the **fill factor ($\\text{FF}$)** to get the true peak power.",
              "problem": "Under $G = 1{,}000\\text{ W/m}^2$, a **$1.6\\text{ m}^2$** silicon PV panel has $V_{oc} = 36\\text{ V}$, $I_{sc} = 10\\text{ A}$, and $\\text{FF} = 0.80$. Compute $P_{\\max}$ and efficiency $\\eta$.",
              "answer": "**$P_{\\max} = 288\\text{ W}$** and **$\\eta = 18.0\\%$**.",
              "walkthrough": "We are given a silicon photovoltaic (PV) panel of area $A = 1.6\\text{ m}^2$ under solar irradiance $G = 1{,}000\\text{ W/m}^2$, with open-circuit voltage $V_{oc} = 36\\text{ V}$, short-circuit current $I_{sc} = 10\\text{ A}$, and fill factor $\\text{FF} = 0.80$. First compute the panel's maximum electrical power output using $P_{\\max} = \\text{FF} \\cdot V_{oc} I_{sc}$: start with the ideal rectangle $V_{oc} I_{sc} = (36\\text{ V})(10\\text{ A}) = 360\\text{ W}$, then scale by the fill factor: $P_{\\max} = 0.80 \\times 360\\text{ W} = \\mathbf{288\\text{ W}}$. Next calculate the total sunlight power striking the module: $P_{\\text{in}} = G \\cdot A = (1{,}000\\text{ W/m}^2)(1.6\\text{ m}^2) = 1{,}600\\text{ W}$. Finally divide output power by input solar power and convert to percent: $\\eta = \\dfrac{288\\text{ W}}{1{,}600\\text{ W}} \\times 100\\% = 0.18 \\times 100\\% = \\mathbf{18.0\\%}$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Corrosion & Self-Discharge: Battery Local Action & Sacrificial Anode Protection",
          "headers": [
            "Phenomenon",
            "Electrochemical Mechanism",
            "Practical Engineering Fix"
          ],
          "rows": [
            [
              "**Battery Local Action** (Self-Discharge)",
              "Tiny metal impurities (like iron or copper specks inside a zinc battery plate) form microscopic short-circuited galvanic cells with the zinc, dissolving the plate even when **nothing is connected** externally.",
              "Use ultra-pure zinc or historically **amalgamate** the zinc surface with trace mercury; in lead–acid cells, keep plates clean and store charged."
            ],
            [
              "**Galvanic Corrosion** (Dissimilar Metals)",
              "Connecting two different metals in a wet electrolyte turns the **more active metal** (more negative reduction potential $E^\\circ$) into the **anode**, making it corrode rapidly while the nobler metal becomes the protected cathode.",
              "Electrically insulate copper-to-aluminum or steel-to-copper joints, and avoid pairing tiny active fasteners with huge noble plates."
            ],
            [
              "**Cathodic Protection (Sacrificial Anode)**",
              "Deliberately bolt blocks of **zinc (Zn, $E^\\circ = -0.76\\text{ V}$)** or **magnesium (Mg, $E^\\circ = -2.37\\text{ V}$)** onto steel pipes, ship hulls, or water heaters (**Fe, $E^\\circ = -0.44\\text{ V}$**) so the active metal sacrifices itself as the **anode** while steel stays the rust-free **cathode**.",
              "Periodically replace the spent Zn or Mg blocks (galvanizing coats steel with zinc for the same sacrificial effect even if scratched!)."
            ]
          ],
          "problem": "Buried steel pipelines ($E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$) are bolted to **zinc** ($E^\\circ_{\\text{Zn}} = -0.76\\text{ V}$) or **magnesium** ($E^\\circ_{\\text{Mg}} = -2.37\\text{ V}$) blocks. Compute the driving cell voltage $E^\\circ_{\\text{cell}}$ for **Zn protecting Fe** and **Mg protecting Fe**, and state which metal corrodes.",
          "answer": "Zn–Fe: **$+0.32\\text{ V}$** (Zn corrodes); Mg–Fe: **$+1.93\\text{ V}$** (Mg corrodes). Steel (Fe) stays protected as the cathode in both.",
          "walkthrough": "Compare standard reduction potentials: steel/iron has $E^\\circ_{\\text{Fe}} = -0.44\\text{ V}$, which is **less negative (higher)** than both zinc ($-0.76\\text{ V}$) and magnesium ($-2.37\\text{ V}$). Therefore iron acts as the **cathode** (protected) and the more active metal acts as the **sacrificial anode** (corrodes/oxidizes). Using $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$: for **Zn protecting Fe**, $E^\\circ_{\\text{cell}} = -0.44 - (-0.76) = +0.32\\text{ V}$; for **Mg protecting Fe**, $E^\\circ_{\\text{cell}} = -0.44 - (-2.37) = +1.93\\text{ V}$. Because both voltages are positive, protection runs spontaneously without any outside power supply—magnesium drives harder, making it popular in low-conductivity soils."
        }
      ]
    },
    {
      "id": "esas02-mechanics",
      "heading": "4. ESAS 02 Physics 1: Dimensional Analysis, Motion, Forces, Gravity & Simple Harmonic Motion",
      "lead": "Physics 1 tracks how objects speed up, fall, orbit planets, collide, stretch under load, and oscillate back and forth.",
      "blocks": [
        {
          "type": "table",
          "caption": "Physics Dimensional Analysis: International System of Units (SI) Base & Derived Dimensions ($M, L, T, I$)",
          "headers": [
            "Physical Quantity",
            "SI Derived Unit",
            "Base Dimensions $[M, L, T, I]$"
          ],
          "rows": [
            [
              "**Force ($F = ma$)**",
              "$\\text{N} = \\text{kg}\\cdot\\text{m/s}^2$",
              "$[M L T^{-2}]$"
            ],
            [
              "**Energy / Work / Torque**",
              "$\\text{J} = \\text{N}\\cdot\\text{m}$",
              "$[M L^2 T^{-2}]$"
            ],
            [
              "**Power ($P = W/t$)**",
              "$\\text{W} = \\text{J/s}$",
              "$[M L^2 T^{-3}]$"
            ],
            [
              "**Pressure / Stress / Modulus**",
              "$\\text{Pa} = \\text{N/m}^2$",
              "$[M L^{-1} T^{-2}]$"
            ],
            [
              "**Dynamic Viscosity ($\\mu$)**",
              "$\\text{Pa}\\cdot\\text{s} = \\text{kg/(m}\\cdot\\text{s)}$",
              "$[M L^{-1} T^{-1}]$"
            ],
            [
              "**Voltage ($V = P/I$)**",
              "$\\text{V} = \\text{W/A}$",
              "$[M L^2 T^{-3} I^{-1}]$"
            ],
            [
              "**Resistance ($R = V/I$)**",
              "$\\Omega = \\text{V/A}$",
              "$[M L^2 T^{-3} I^{-2}]$"
            ],
            [
              "**Capacitance ($C = Q/V$)**",
              "$\\text{F} = \\text{A}\\cdot\\text{s/V}$",
              "$[M^{-1} L^{-2} T^4 I^2]$"
            ]
          ],
          "problem": "Using SI base dimensions $[M, L, T, I]$, verify the dimensions of **Electrical Resistance ($R$)** and **Dynamic Viscosity ($\\mu = \\tau / (dv/dy)$)**.",
          "answer": "**Resistance:** $[M L^2 T^{-3} I^{-2}]$; **Dynamic Viscosity:** $[M L^{-1} T^{-1}]$.",
          "walkthrough": "Start by linking each target quantity to familiar base formulas whose dimensions in mass ($M$), length ($L$), time ($T$), and electric current ($I$) you already know. For electrical resistance, use Joule power $P = I^2 R$, which rearranges to $R = P / I^2$. Power is energy per second, $[M L^2 T^{-2}] / [T] = [M L^2 T^{-3}]$, so dividing by current squared $[I^2]$ gives $[R] = [M L^2 T^{-3} I^{-2}]$. For dynamic viscosity $\\mu = \\tau / (dv/dy)$, shear stress $\\tau$ is force per area ($[M L T^{-2}]/[L^2] = [M L^{-1} T^{-2}]$) and velocity gradient $dv/dy$ is speed per length ($[L T^{-1}]/[L] = [T^{-1}]$). Dividing $[M L^{-1} T^{-2}]$ by $[T^{-1}]$ adds $+1$ to the time exponent, yielding $[\\mu] = [M L^{-1} T^{-1}]$."
        },
        {
          "type": "concept",
          "title": "Dimensional Homogeneity & Solving Unknown Exponents",
          "body": "Every physically valid equation must be **dimensionally homogeneous**, meaning both sides carry the exact same powers of mass ($M$), length ($L$), time ($T$), and electric current ($I$). Likewise, anything sitting inside $\\sin$, $\\cos$, $\\ln$, or $e^u$ must have zero net units (dimensionless). Matching base-dimension exponents lets you derive scaling formulas from scratch or quickly rule out impossible multiple-choice answers.",
          "formulas": [
            {
              "label": "Dimensional Exponent Matching ($[M]^a [L]^b [T]^c$)",
              "eq": "[\\text{LHS}] = [\\text{RHS}] \\implies \\text{match exponents of } M,\\; L,\\; T,\\; I",
              "vars": [
                [
                  "$M, L, T, I$",
                  "fundamental International System of Units (SI) dimensions: mass, length, time, and electric current"
                ],
                [
                  "$a, b, c$",
                  "unknown scaling exponents found by solving simple linear equations for each dimension"
                ]
              ],
              "steps": [
                "Replace every physical quantity on both the left-hand side ($\\text{LHS}$) and right-hand side ($\\text{RHS}$) with its base dimensions ($M, L, T, I$).",
                "Use exponent rules to combine all powers of $M$, $L$, $T$, and $I$ separately on each side.",
                "Set the left-side exponent equal to the right-side exponent for each base dimension and solve for the unknown powers (or reject any exam option whose dimensions fail to match)."
              ],
              "variations": [
                "**Dimensionless constants contribute $[1]$:** Pure numbers and ratios—such as $1/2$, $\\pi$, drag coefficient $C_D$, radians, and Reynolds number $Re$—have dimensions $[M^0 L^0 T^0] = 1$ and do not alter any exponent.",
                "**Fast multiple-choice elimination:** Checking units immediately catches wrong formulas—for example, $GM/r$ has units $\\text{m}^2/\\text{s}^2$ (speed squared, matching $v^2$), and an electrical $RC$ product has units $\\Omega\\cdot\\text{F} = \\text{s}$ (a time constant)."
              ],
              "example": "For fluid drag $F = C \\rho^a v^b A^c$, writing $[M^1 L^1 T^{-2}] = [M L^{-3}]^a [L T^{-1}]^b [L^2]^c$ gives $a = 1$ from $M$, $b = 2$ from $T$, and $-3(1) + 2 + 2c = 1$ (so $c = 1$) from $L$, recovering $F \\propto \\rho v^2 A$.",
              "trap": "Dimensional analysis determines how physical variables scale (their exponents), **but** it can never reveal dimensionless numerical prefactors like $\\frac{1}{2}$ or $2\\pi$.",
              "problem": "Suppose fluid drag force follows $F = C\\,\\rho^a v^b A^c$, where $C$ is dimensionless, $\\rho$ is density, $v$ is speed, and $A$ is frontal area. Use dimensional analysis to find $(a, b, c)$.",
              "answer": "**$a = 1$, $b = 2$, $c = 1$** ($F = C\\,\\rho v^2 A$).",
              "walkthrough": "We want both sides of $F = C\\,\\rho^a v^b A^c$ to share identical base dimensions in mass ($M$), length ($L$), and time ($T$). On the left-hand side, force has dimensions $[F] = [M^1 L^1 T^{-2}]$. On the right-hand side, $C$ is dimensionless ($1$), density is $[\\rho] = [M L^{-3}]$, speed is $[v] = [L T^{-1}]$, and area is $[A] = [L^2]$. Raising each factor to its unknown power and combining like bases gives $[M^a L^{-3a + b + 2c} T^{-b}]$. Now match exponents one dimension at a time: for mass $M$, $a = 1$; for time $T$, $-b = -2$, so $b = 2$; for length $L$, $-3a + b + 2c = 1$. Substituting $a = 1$ and $b = 2$ gives $-3 + 2 + 2c = 1$, so $-1 + 2c = 1$, which gives $2c = 2$ and $c = 1$. Therefore $(a, b, c) = (1, 2, 1)$, recovering the aerodynamic drag scaling $F = C\\,\\rho v^2 A$."
            },
            {
              "label": "Transcendental Argument & Compound SI Conversions",
              "eq": "\\text{arg}(\\sin, \\cos, e^u, \\ln u) = [M^0 L^0 T^0], \\qquad 1\\text{ W/cm}^2 = 10^4\\text{ W/m}^2, \\qquad 1\\text{ kWh} = 3.6\\text{ MJ}",
              "vars": [
                [
                  "$u$",
                  "input argument inside $\\sin(u)$, $\\cos(u)$, $e^u$, or $\\ln(u)$, which must always be completely **dimensionless**"
                ],
                [
                  "$\\text{W/cm}^2$",
                  "area-based intensity unit; multiply by $10^4$ (NOT $10^{-4}$) to convert to watts per square meter ($\\text{W/m}^2$)"
                ],
                [
                  "$\\text{kWh}$",
                  "kilowatt-hour energy unit: $1{,}000\\text{ J/s} \\times 3{,}600\\text{ s} = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}$"
                ]
              ],
              "steps": [
                "Whenever an equation contains an exponential or trigonometric term like $e^{-\\gamma t}$ or $\\cos(\\omega t + \\phi)$, set the entire argument dimensionless so you can read off unknown constant units immediately (here $[\\gamma] = [T^{-1}]$ and $[\\omega] = [T^{-1}]$).",
                "For compound area units (such as converting per $\\text{cm}^2$ to per $\\text{m}^2$), square the linear conversion factor: $1\\text{ m}^2 = (100\\text{ cm})^2 = 10^4\\text{ cm}^2$.",
                "Convert everyday engineering units into standard SI units before plugging into formulas: divide $\\text{km/h}$ by $3.6$ to get $\\text{m/s}$, and multiply $\\text{kWh}$ by $3.6$ to get $\\text{MJ}$."
              ],
              "variations": [
                "**Specific gravity (SG) to SI density:** Multiply a liquid's specific gravity by water's density ($1{,}000\\text{ kg/m}^3$, or $1\\text{ kg/L}$) to get density $\\rho$ directly.",
                "**Torque compared with mechanical work:** Both share identical base dimensions $[M L^2 T^{-2}]$, yet torque is a rotational moment vector ($\\text{N}\\cdot\\text{m}$) while work is scalar energy ($\\text{J}$)."
              ],
              "example": "Converting $2.5\\text{ kWh}$ gives $2.5 \\times 3.6 =$ **`9.0 MJ`**, and converting $10^{-4}\\text{ W/cm}^2$ gives $10^{-4} \\times 10^4 =$ **`1.0 W/m²`**.",
              "trap": "A frequent unit-conversion reversal is dividing $10^{-4}\\text{ W/cm}^2$ by $10^4$ to get $10^{-8}\\text{ W/m}^2$. Stop and picture the area: one square meter holds $10{,}000$ tiny square centimeters, so it intercepts $10{,}000$ times MORE watts!",
              "problem": "A solar battery stores **$2.5\\text{ kWh}$** of energy, and a sensor measures **$10^{-4}\\text{ W/cm}^2$**. Convert both to **MJ** and **$\\text{W/m}^2$**.",
              "answer": "**$9.0\\text{ MJ}$** and **$1.0\\text{ W/m}^2$**.",
              "walkthrough": "We need to convert $2.5\\text{ kWh}$ into megajoules ($\\text{MJ}$) and $10^{-4}\\text{ W/cm}^2$ into watts per square meter ($\\text{W/m}^2$). For the battery energy, recall that $1\\text{ kW} = 1{,}000\\text{ J/s}$ and $1\\text{ hr} = 3{,}600\\text{ s}$, so $1\\text{ kWh} = 1{,}000 \\times 3{,}600 = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}$. Multiply by $2.5$: $2.5\\text{ kWh} \\times 3.6\\text{ MJ/kWh} = \\mathbf{9.0\\text{ MJ}}$. For the sensor intensity, $1\\text{ m} = 100\\text{ cm}$, so squaring both sides gives $1\\text{ m}^2 = (100\\text{ cm})^2 = 10^4\\text{ cm}^2$. Because $\\text{cm}^2$ sits in the denominator, multiply by $\\dfrac{10^4\\text{ cm}^2}{1\\text{ m}^2}$ so $\\text{cm}^2$ cancels cleanly: $10^{-4}\\text{ W/cm}^2 \\times 10^4\\text{ cm}^2/\\text{m}^2 = 10^0 = \\mathbf{1.0\\text{ W/m}^2}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Constant-Acceleration Kinematics (Straight-Line & Projectile Motion)",
          "body": "Whenever an object speeds up or slows down at a constant rate ($a$), four straight-line equations link five variables: initial velocity ($v_0$), final velocity ($v$), displacement ($\\Delta x$), acceleration ($a$), and elapsed time ($t$). The fastest strategy is to spot which single variable is neither given nor asked for, then pick the one equation that leaves it out. In two-dimensional **projectile motion**, the exact same equations run independently sideways (at constant horizontal speed, $a_x = 0$) and vertically (with gravity pulling down at $a_y = -g$).",
          "formulas": [
            {
              "label": "Velocity–Time Equation (No Displacement Needed)",
              "eq": "v = v_0 + a t",
              "vars": [
                [
                  "$v$",
                  "final velocity after elapsed time $t$, in meters per second ($\\text{m/s}$)"
                ],
                [
                  "$v_0$",
                  "initial (starting) velocity in $\\text{m/s}$ (set to $0$ when starting from rest)"
                ],
                [
                  "$a$",
                  "constant acceleration in $\\text{m/s}^2$ (use a **negative** sign when braking or slowing down opposite to $v_0$)"
                ],
                [
                  "$t$",
                  "elapsed time in seconds (s)"
                ]
              ],
              "steps": [
                "Choose one positive direction (usually the starting direction of travel) so every velocity and acceleration gets a clear `+` or `-` sign.",
                "Translate key phrases into numbers: 'from rest' means $v_0 = 0$, and 'comes to a stop' means $v = 0$.",
                "Confirm that displacement $\\Delta x$ is not involved, then substitute the three known values into $v = v_0 + at$ and solve for the unknown."
              ],
              "variations": [
                "**Finding braking time to a stop:** Set $v = 0$ with negative acceleration $a$, which gives $t = -v_0 / a$.",
                "**Time to reach peak height when thrown straight up:** At the very top, vertical speed momentarily hits $v = 0$ while $a = -g$, so $t_{\\text{up}} = v_0 / g$.",
                "**Speed unit conversion:** Whenever speed is given in kilometers per hour ($\\text{km/h}$), divide by $3.6$ to convert to $\\text{m/s}$ (for example, $72\\text{ km/h} \\div 3.6 = 20\\text{ m/s}$)."
              ],
              "example": "A car starting at $v_0 = 5\\text{ m/s}$ accelerates steadily at $a = 3\\text{ m/s}^2$ for $t = 6\\text{ s}$. It gains $3 \\times 6 = 18\\text{ m/s}$ of speed, reaching $v = 5 + 18 =$ **`23 m/s`**.",
              "problem": "A vehicle starts at **$v_0 = 5\\text{ m/s}$** and accelerates uniformly at **$a = 3\\text{ m/s}^2$** for **$t = 6\\text{ s}$**. Find its final velocity.",
              "answer": "**$23\\text{ m/s}$**.",
              "walkthrough": "We are given initial velocity $v_0 = 5\\text{ m/s}$, constant acceleration $a = +3\\text{ m/s}^2$, and time $t = 6\\text{ s}$, and we want the final velocity $v$. All units are already in meters and seconds, and displacement is neither given nor asked for, so $v = v_0 + a t$ is the exact tool to use. Substitute the given values: $v = 5\\text{ m/s} + (3\\text{ m/s}^2)(6\\text{ s})$. First calculate the speed gained during acceleration: $(3)(6) = 18\\text{ m/s}$. Then add that gain to the starting speed: $v = 5 + 18 = \\mathbf{23\\text{ m/s}}$."
            },
            {
              "label": "Displacement–Time Equation (No Final Velocity Needed)",
              "eq": "\\Delta x = v_0 t + \\frac{1}{2} a t^2",
              "vars": [
                [
                  "$\\Delta x$",
                  "straight-line displacement from starting point to ending point, in meters (m)"
                ],
                [
                  "$v_0$",
                  "initial velocity in $\\text{m/s}$"
                ],
                [
                  "$a$",
                  "constant acceleration in $\\text{m/s}^2$ (for vertical free fall near Earth, $g = 9.8\\text{ m/s}^2$ or $9.81\\text{ m/s}^2$ downward)"
                ],
                [
                  "$t$",
                  "elapsed time in seconds (s)"
                ]
              ],
              "diagram": {
                "id": "phys-projectile-trajectory",
                "caption": "A projectile traces a parabolic arc because its horizontal velocity stays constant while gravity pulls its vertical position downward via the displacement–time equation."
              },
              "steps": [
                "Confirm that final velocity $v$ is neither given nor requested, which singles out $\\Delta x = v_0 t + \\frac{1}{2} a t^2$.",
                "Lock down your sign convention: if downward is positive for a dropped object, set $a = +g$; if upward is positive for a launched projectile, set $a_y = -g$.",
                "Square the time $t$ carefully before multiplying by $\\frac{1}{2} a$, then add $v_0 t$ to find total displacement."
              ],
              "variations": [
                "**Object dropped from rest ($v_0 = 0$):** The first term disappears, leaving $h = \\frac{1}{2} g t^2$, which rearranges to fall time $t = \\sqrt{2h / g}$.",
                "**Two-dimensional projectile motion:** Split launch speed $v_0$ into horizontal $v_{0x} = v_0 \\cos\\theta$ (constant, $a_x = 0$, so $x = v_{0x} t$) and vertical $v_{0y} = v_0 \\sin\\theta$ (subject to gravity, so $y = v_{0y} t - \\frac{1}{2} g t^2$).",
                "**Solving for time when $v_0 \\ne 0$:** Rearrange into a standard quadratic equation in $t$ and keep the physically valid positive time root ($t > 0$)."
              ],
              "example": "A tool dropped from rest ($v_0 = 0$) falls under $g = 9.8\\text{ m/s}^2$ for $t = 3\\text{ s}$. Squaring time gives $3^2 = 9\\text{ s}^2$, half of gravity is $4.9\\text{ m/s}^2$, and $4.9 \\times 9 =$ **`44.1 m`**.",
              "problem": "A tool drops from rest ($v_0 = 0$) with $g = 9.8\\text{ m/s}^2$ for **$t = 3\\text{ s}$**. How far does it fall?",
              "answer": "**$44.1\\text{ m}$**.",
              "walkthrough": "We are given initial velocity $v_0 = 0$ (dropped from rest), downward gravitational acceleration $a = g = 9.8\\text{ m/s}^2$ (taking downward as the positive direction), and fall time $t = 3\\text{ s}$. Because final impact speed is not given or needed, use $\\Delta x = v_0 t + \\frac{1}{2} a t^2$. Substitute the values: $\\Delta x = (0)(3\\text{ s}) + \\frac{1}{2}(9.8\\text{ m/s}^2)(3\\text{ s})^2$. Evaluate each piece step by step: the initial-velocity term is $0$, $\\frac{1}{2}(9.8) = 4.9\\text{ m/s}^2$, and $(3)^2 = 9\\text{ s}^2$. Multiply them together: $\\Delta x = 4.9 \\times 9 = \\mathbf{44.1\\text{ m}}$ downward."
            },
            {
              "label": "Velocity–Displacement Equation (No Time Needed)",
              "eq": "v^2 = v_0^2 + 2 a \\Delta x",
              "vars": [
                [
                  "$v$",
                  "final velocity in $\\text{m/s}$"
                ],
                [
                  "$v_0$",
                  "initial velocity in $\\text{m/s}$"
                ],
                [
                  "$a$",
                  "constant acceleration in $\\text{m/s}^2$ (negative when slowing down opposite to $v_0$)"
                ],
                [
                  "$\\Delta x$",
                  "displacement over which the acceleration acts, in meters (m)"
                ]
              ],
              "steps": [
                "Reach for this equation immediately whenever **time $t$ is missing** from both the given data and the question.",
                "Assign a minus sign to $a$ whenever the object is braking or moving opposite to gravity.",
                "Substitute all known values, isolate the single unknown, and take a square root only if you are solving for $v$ or $v_0$."
              ],
              "variations": [
                "**Why speeding dramatically lengthens stopping distance:** Setting $v = 0$ gives $\\Delta x = v_0^2 / (2|a|)$, so doubling vehicle speed **quadruples ($4\\times$)** the braking distance.",
                "**Peak height of an object thrown straight up:** Setting $v = 0$ and $a = -g$ gives $h_{\\max} = v_0^2 / (2g)$.",
                "**Impact speed after dropping height $h$:** Starting from rest ($v_0 = 0$) gives $v = \\sqrt{2gh}$, completely independent of the object's mass."
              ],
              "example": "A truck at $v_0 = 20\\text{ m/s}$ brakes at $a = -4\\text{ m/s}^2$ until $v = 0$. Writing $0 = 20^2 + 2(-4)\\Delta x$ gives $0 = 400 - 8\\Delta x$, so $\\Delta x = 400 / 8 =$ **`50 m`**.",
              "trap": "Do not confuse **average velocity** ($\\text{Displacement} / \\text{Time}$, which is **$0$** on any round trip back to the start) with **average speed** ($\\text{Total Distance} / \\text{Time}$).",
              "problem": "A truck moving at **$20\\text{ m/s}$** brakes uniformly at **$-4\\text{ m/s}^2$** until stopping ($v = 0$). Find its stopping distance.",
              "answer": "**$50\\text{ m}$**.",
              "walkthrough": "We are given initial speed $v_0 = 20\\text{ m/s}$, final speed $v = 0\\text{ m/s}$ (comes to a complete stop), and constant braking acceleration $a = -4\\text{ m/s}^2$ (negative because it opposes the forward velocity). Since elapsed time $t$ is neither given nor asked for, apply the timeless kinematics equation $v^2 = v_0^2 + 2 a \\Delta x$. Substitute the known numbers: $0^2 = (20\\text{ m/s})^2 + 2(-4\\text{ m/s}^2)\\Delta x$. Compute each term explicitly: $20^2 = 400\\text{ m}^2/\\text{s}^2$ and $2(-4) = -8\\text{ m/s}^2$, leaving $0 = 400 - 8\\Delta x$. Add $8\\Delta x$ to both sides and divide by $8$: $\\Delta x = \\dfrac{400}{8} = \\mathbf{50\\text{ m}}$."
            },
            {
              "label": "Average-Velocity Displacement (No Acceleration Needed)",
              "eq": "\\Delta x = \\frac{v_0 + v}{2} \\, t",
              "vars": [
                [
                  "$\\Delta x$",
                  "total displacement covered during the time interval, in meters (m)"
                ],
                [
                  "$v_0, v$",
                  "initial and final velocities in $\\text{m/s}$"
                ],
                [
                  "$t$",
                  "elapsed time in seconds (s)"
                ]
              ],
              "steps": [
                "Verify that acceleration is constant throughout the interval (even though its numerical value $a$ is not given).",
                "Average the initial and final velocities: $v_{\\text{avg}} = (v_0 + v) / 2$.",
                "Multiply that average velocity by the elapsed time $t$ to get displacement $\\Delta x$ directly."
              ],
              "variations": [
                "**Smooth braking to rest ($v = 0$):** The formula collapses to $\\Delta x = \\frac{1}{2} v_0 t$, which is the area of a triangle under a velocity–time graph.",
                "**Finding elapsed time without knowing $a$:** Rearrange to $t = 2\\Delta x / (v_0 + v)$.",
                "**Multi-stage trips:** Never average across two phases that have different accelerations—apply this equation separately to each constant-acceleration segment and add the displacements."
              ],
              "example": "A train accelerates smoothly from $v_0 = 10\\text{ m/s}$ to $v = 30\\text{ m/s}$ over $t = 8\\text{ s}$. Its average speed is $(10 + 30)/2 = 20\\text{ m/s}$, so it covers $20 \\times 8 =$ **`160 m`**.",
              "problem": "A train speeds up smoothly at constant acceleration from **$10\\text{ m/s}$** to **$30\\text{ m/s}$** in **$8\\text{ s}$**. How far does it travel?",
              "answer": "**$160\\text{ m}$**.",
              "walkthrough": "We are given initial speed $v_0 = 10\\text{ m/s}$, final speed $v = 30\\text{ m/s}$, and time $t = 8\\text{ s}$ under constant acceleration. Because acceleration $a$ is not provided, the fastest path is $\\Delta x = \\dfrac{v_0 + v}{2}\\,t$ (when speed changes linearly with time, the true average speed is simply the midpoint of the starting and ending speeds). First compute the average velocity: $v_{\\text{avg}} = \\dfrac{10 + 30}{2} = \\dfrac{40}{2} = 20\\text{ m/s}$. Then multiply by the $8\\text{ s}$ travel time: $\\Delta x = (20\\text{ m/s})(8\\text{ s}) = \\mathbf{160\\text{ m}}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Elevator Apparent Weight, Work–Energy & Collisions",
          "body": "Newton's second law ($F_{\\text{net}} = ma$) explains why you feel heavier when an elevator starts climbing and lighter as it drops. When a force pushes an object along its path, it does **work**, which directly adds to or removes from the object's **kinetic energy** ($KE$, the energy of motion). In isolated **collisions**, total **linear momentum** ($mv$) is always conserved—even when two objects smash together and lose kinetic energy as heat and sound.",
          "formulas": [
            {
              "label": "Elevator Scale Reading (Apparent Weight)",
              "eq": "N = m(g \\pm a)",
              "vars": [
                [
                  "$N$",
                  "normal force—the upward push read by a floor scale or carried by an elevator hoist cable, in newtons (N)"
                ],
                [
                  "$m$",
                  "mass of the person or crate in kilograms (kg), which never changes regardless of motion"
                ],
                [
                  "$g$",
                  "gravitational acceleration near Earth ($9.8\\text{ m/s}^2$, or $9.81\\text{ m/s}^2$)"
                ],
                [
                  "$a$",
                  "magnitude of the elevator's vertical acceleration in $\\text{m/s}^2$: use **`+a`** when accelerating **upward**, and **`-a`** when accelerating **downward**"
                ]
              ],
              "steps": [
                "Focus on the direction of **acceleration**, not the direction of travel: speeding up while going up OR slowing down while going down both mean accelerating **upward** (`+a`).",
                "Speeding up while going down OR slowing down while going up both mean accelerating **downward** (`-a`).",
                "Combine $g \\pm a$ inside the parentheses first, then multiply by mass $m$ to obtain the scale reading $N$ in newtons."
              ],
              "variations": [
                "**Steady speed (going up or down):** Zero acceleration ($a = 0$) means the scale simply reads true weight $N = mg$.",
                "**Free fall (snapped elevator cable):** Accelerating downward at $a = g$ gives $N = m(g - g) = 0\\text{ N}$, creating apparent weightlessness.",
                "**Elevator hoist cable tension:** Replacing the floor scale with a lifting cable gives the exact same formula for cable tension: $T = m(g \\pm a)$."
              ],
              "example": "An $80\\text{ kg}$ crate accelerating upward at $a = 2.2\\text{ m/s}^2$ ($g = 9.8\\text{ m/s}^2$) has effective acceleration $9.8 + 2.2 = 12.0\\text{ m/s}^2$, so the floor scale reads $N = 80 \\times 12.0 =$ **`960 N`**.",
              "trap": "Moving upward at a **constant speed** has $a = 0$, so the scale reads ordinary weight $mg$—NOT $m(g + a)$! Only **acceleration** changes apparent weight.",
              "problem": "An **$80\\text{ kg}$** crate rests on a floor scale inside an elevator accelerating **upward** at **$2.2\\text{ m/s}^2$** ($g = 9.8\\text{ m/s}^2$). What force does the scale read?",
              "answer": "**$960\\text{ N}$**.",
              "walkthrough": "We are given a crate of mass $m = 80\\text{ kg}$ accelerating **upward** at $a = 2.2\\text{ m/s}^2$ under gravity $g = 9.8\\text{ m/s}^2$. By Newton's second law vertically (upward positive), the upward scale force $N$ must overcome gravity $mg$ AND supply the extra upward push $ma$: $N - mg = ma$, which rearranges to $N = m(g + a)$. Substitute the values: $N = (80\\text{ kg})(9.8\\text{ m/s}^2 + 2.2\\text{ m/s}^2)$. Add the accelerations inside the parentheses first: $9.8 + 2.2 = 12.0\\text{ m/s}^2$. Then multiply by the mass: $N = 80 \\times 12.0 = \\mathbf{960\\text{ N}}$ (heavier than its resting weight of $80 \\times 9.8 = 784\\text{ N}$, as expected when accelerating upward)."
            },
            {
              "label": "Work–Energy Theorem",
              "eq": "W_{\\text{net}} = \\Delta KE = \\frac{1}{2} m v_f^2 - \\frac{1}{2} m v_i^2",
              "vars": [
                [
                  "$W_{\\text{net}}$",
                  "total net mechanical work performed by all forces acting on the object, in joules (J)"
                ],
                [
                  "$\\Delta KE$",
                  "change in kinetic energy ($KE_{\\text{final}} - KE_{\\text{initial}}$), in joules (J)"
                ],
                [
                  "$m$",
                  "mass of the moving object in kilograms (kg)"
                ],
                [
                  "$v_i, v_f$",
                  "initial and final speeds in meters per second ($\\text{m/s}$)"
                ]
              ],
              "steps": [
                "Compute initial kinetic energy $KE_i = \\frac{1}{2} m v_i^2$ and final kinetic energy $KE_f = \\frac{1}{2} m v_f^2$ separately.",
                "Subtract **final minus initial** ($W_{\\text{net}} = KE_f - KE_i$) so the sign comes out automatically right.",
                "Check the sign: positive work means forces added energy (the object sped up); negative work means forces removed energy (braking or friction slowed it down)."
              ],
              "variations": [
                "**Net work needed to stop a moving object ($v_f = 0$):** Always negative: $W_{\\text{net}} = -KE_i$. For example, bringing a $45\\text{ J}$ object to a halt requires **$-45\\text{ J}$** of net work.",
                "**Forces perpendicular to motion do zero work:** Because mechanical work is $W = F d \\cos\\theta$, any force at $90^\\circ$ to the path (like gravity on a level track) contributes $0\\text{ J}$.",
                "**Spinning flywheel (rotational kinetic energy):** Replace mass $m$ with moment of inertia $I$ and speed $v$ with angular speed $\\omega$ ($\\text{rad/s}$): $KE_{\\text{rot}} = \\frac{1}{2} I \\omega^2$."
              ],
              "example": "For a $4\\text{ kg}$ block accelerating from $2\\text{ m/s}$ to $6\\text{ m/s}$, initial kinetic energy is $\\frac{1}{2}(4)(2^2) = 8\\text{ J}$ and final kinetic energy is $\\frac{1}{2}(4)(6^2) = 72\\text{ J}$, so net work is $72 - 8 =$ **`64 J`**.",
              "problem": "A **$4\\text{ kg}$** block speeds up from **$2\\text{ m/s}$** to **$6\\text{ m/s}$**. How much net work was done on it?",
              "answer": "**$64\\text{ J}$**.",
              "walkthrough": "We are given mass $m = 4\\text{ kg}$, initial speed $v_i = 2\\text{ m/s}$, and final speed $v_f = 6\\text{ m/s}$, and we want total net work $W_{\\text{net}}$. By the Work–Energy Theorem, net work equals the change in kinetic energy ($KE$): $W_{\\text{net}} = KE_f - KE_i = \\frac{1}{2} m v_f^2 - \\frac{1}{2} m v_i^2$. Calculate each kinetic energy explicitly: initial $KE_i = \\frac{1}{2}(4\\text{ kg})(2\\text{ m/s})^2 = 2 \\times 4 = 8\\text{ J}$; final $KE_f = \\frac{1}{2}(4\\text{ kg})(6\\text{ m/s})^2 = 2 \\times 36 = 72\\text{ J}$. Subtract initial from final: $W_{\\text{net}} = 72\\text{ J} - 8\\text{ J} = \\mathbf{64\\text{ J}}$ (positive because net work added kinetic energy to speed the block up)."
            },
            {
              "label": "Conservation of Linear Momentum (Collisions)",
              "eq": "m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}",
              "vars": [
                [
                  "$m_1, m_2$",
                  "masses of the two colliding objects in kilograms (kg)"
                ],
                [
                  "$v_{1i}, v_{2i}$",
                  "velocities **before** the collision in $\\text{m/s}$ (use a minus sign for motion in the opposite direction)"
                ],
                [
                  "$v_{1f}, v_{2f}$",
                  "velocities **after** the collision in $\\text{m/s}$"
                ]
              ],
              "steps": [
                "Assign one direction as positive (`+`) and the opposite direction as negative (`-`) so head-on collisions carry opposite velocity signs.",
                "Calculate total linear momentum before impact: $p_{\\text{before}} = m_1 v_{1i} + m_2 v_{2i}$.",
                "Set total momentum after impact equal to $p_{\\text{before}}$ and solve for the unknown final velocity. If asked for energy lost, compute $KE_{\\text{before}} - KE_{\\text{after}}$ afterward."
              ],
              "variations": [
                "**Completely inelastic (sticking) collision:** Both objects lock together and share one common final speed: $v_f = (m_1 v_{1i} + m_2 v_{2i}) / (m_1 + m_2)$.",
                "**Kinetic energy lost during impact:** Subtract total kinetic energy after impact from total kinetic energy before impact; in a sticking collision, some kinetic energy ALWAYS converts to heat, deformation, and sound.",
                "**Perfectly elastic collision ($e = 1$):** Both total momentum AND total kinetic energy are conserved, and the relative approach speed equals the relative separation speed."
              ],
              "example": "A $4\\text{ kg}$ cart at $6\\text{ m/s}$ strikes and sticks to a stationary $2\\text{ kg}$ cart. Total momentum $24\\text{ kg}\\cdot\\text{m/s}$ divided by combined mass $6\\text{ kg}$ gives $v_f =$ **`4.0 m/s`**, while kinetic energy drops from $72\\text{ J}$ to $48\\text{ J}$, meaning **`24 J`** is lost to heat and sound.",
              "trap": "Linear momentum is conserved in ALL isolated collisions, **but kinetic energy is conserved ONLY in perfectly elastic collisions ($e = 1$)**!",
              "problem": "A **$4\\text{ kg}$** cart moving at **$6\\text{ m/s}$** hits and sticks to a stationary **$2\\text{ kg}$** cart. Find their common final speed and the kinetic energy lost.",
              "answer": "**$4.0\\text{ m/s}$**; **$24\\text{ J}$** kinetic energy lost.",
              "walkthrough": "We have a completely inelastic (sticking) collision between Cart 1 ($m_1 = 4\\text{ kg}$, $v_{1i} = 6\\text{ m/s}$) and stationary Cart 2 ($m_2 = 2\\text{ kg}$, $v_{2i} = 0\\text{ m/s}$). No external horizontal force acts during impact, so total momentum is conserved: $m_1 v_{1i} + m_2 v_{2i} = (m_1 + m_2) v_f$. Compute total initial momentum: $p_i = (4\\text{ kg})(6\\text{ m/s}) + (2\\text{ kg})(0) = 24\\text{ kg}\\cdot\\text{m/s}$. Divide by the combined stuck mass ($4 + 2 = 6\\text{ kg}$): $v_f = \\dfrac{24}{6} = \\mathbf{4.0\\text{ m/s}}$. Next compare total kinetic energy ($KE$) before and after the crash: $KE_{\\text{before}} = \\frac{1}{2}(4)(6^2) + 0 = 2 \\times 36 = 72\\text{ J}$, and $KE_{\\text{after}} = \\frac{1}{2}(6)(4^2) = 3 \\times 16 = 48\\text{ J}$. Subtracting gives $72\\text{ J} - 48\\text{ J} = \\mathbf{24\\text{ J}}$ of kinetic energy converted into heat, sound, and deformation."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Gravity, Satellites, Kepler's 3rd Law & Springs (Simple Harmonic Motion)",
          "body": "Gravity pulls every mass toward a planet's **center** and weakens with the **square** of that center-to-center distance ($1/r^2$). That single inverse-square law controls how fast satellites orbit, how fast rockets must launch to escape, and how long each orbit takes. Meanwhile, in **simple harmonic motion (SHM)**—like a block bobbing smoothly on an ideal spring—how fast the mass oscillates depends solely on spring stiffness and mass, never on how far back you pull it.",
          "formulas": [
            {
              "label": "Circular Orbit Speed",
              "eq": "v_{\\text{orbit}} = \\sqrt{\\frac{G M}{r}}",
              "vars": [
                [
                  "$v_{\\text{orbit}}$",
                  "steady tangential speed needed to stay in a circular orbit, in $\\text{m/s}$"
                ],
                [
                  "$G$",
                  "universal gravitational constant ($6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$)"
                ],
                [
                  "$M$",
                  "mass of the central planet or star in kilograms (for Earth, the product $G M_E \\approx 3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2$)"
                ],
                [
                  "$r$",
                  "orbital radius measured from the planet's **center** ($r = R_{\\text{planet}} + h$), in meters (m)"
                ]
              ],
              "steps": [
                "Confirm whether the problem gives center-distance $r$ directly or surface altitude $h$. If altitude $h$ is given, add the planet's radius first: $r = R_E + h$.",
                "Convert $r$ from kilometers into **meters** (multiply by $1{,}000$) so units match $GM$ in $\\text{m}^3/\\text{s}^2$.",
                "Divide $GM$ by $r$ and take the square root; notice that the satellite's own mass cancels out completely."
              ],
              "variations": [
                "**Higher orbit means slower speed:** Because $r$ sits in the denominator under a square root, doubling the orbital radius $r$ reduces orbital speed by a factor of $1/\\sqrt{2}$.",
                "**Using surface gravity $g_0$:** Since $g_0 = G M / R_E^2$, you can replace $G M$ with $g_0 R_E^2$ to write $v_{\\text{orbit}} = \\sqrt{g_0 R_E^2 / r}$.",
                "**Independent of satellite mass:** A $10\\text{ kg}$ cubesat and a $400\\text{-ton}$ space station at the same orbital radius $r$ fly at the exact same speed."
              ],
              "example": "At Earth center-distance $r = 7.0 \\times 10^6\\text{ m}$ ($G M_E = 3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2$), dividing gives $5.694 \\times 10^7\\text{ m}^2/\\text{s}^2$, whose square root is $7{,}546\\text{ m/s}$, or **`7.55 km/s`**.",
              "problem": "Compute the circular orbit speed of a satellite at Earth center-distance $r = 7.0 \\times 10^6\\text{ m}$ ($GM_E = 3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2$).",
              "answer": "**$7.55\\text{ km/s}$**.",
              "walkthrough": "We are given Earth's gravitational parameter $G M_E = 3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2$ and the satellite's orbital radius from Earth's center, $r = 7.0 \\times 10^6\\text{ m}$ (already measured from the center and in meters). In a circular orbit, gravity supplies the exact inward centripetal force ($\\frac{GMm}{r^2} = \\frac{mv^2}{r}$), which simplifies to $v_{\\text{orbit}} = \\sqrt{\\dfrac{G M_E}{r}}$. Substitute the numbers: $v_{\\text{orbit}} = \\sqrt{\\dfrac{3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2}{7.0 \\times 10^6\\text{ m}}}$. First divide inside the radical: $\\dfrac{3.986}{7.0} \\times 10^{14 - 6} = 0.56943 \\times 10^8 = 5.6943 \\times 10^7\\text{ m}^2/\\text{s}^2$. Take the square root: $v_{\\text{orbit}} = 7{,}546\\text{ m/s}$. Divide by $1{,}000$ to express in kilometers per second: **$7.55\\text{ km/s}$**."
            },
            {
              "label": "Escape Velocity",
              "eq": "v_{\\text{escape}} = \\sqrt{\\frac{2 G M}{r}} = \\sqrt{2}\\, v_{\\text{orbit}}",
              "vars": [
                [
                  "$v_{\\text{escape}}$",
                  "minimum launch speed needed to coast away from a planet's gravity forever without falling back, in $\\text{m/s}$ or $\\text{km/s}$"
                ],
                [
                  "$G, M$",
                  "universal gravitational constant and central planet mass"
                ],
                [
                  "$r$",
                  "starting distance measured from the planet's **center**, in meters (m)"
                ],
                [
                  "$v_{\\text{orbit}}$",
                  "circular orbital speed at that exact same center-distance $r$"
                ]
              ],
              "steps": [
                "Check if the circular orbital speed $v_{\\text{orbit}}$ at that altitude is already known; if so, simply multiply it by $\\sqrt{2} \\approx 1.4142$.",
                "Otherwise substitute $G$, $M$, and center-distance $r$ directly into $\\sqrt{2 G M / r}$.",
                "Remember Earth's famous surface benchmark as a sanity check: from Earth's surface ($r = R_E$), escape speed is **$11.2\\text{ km/s}$**."
              ],
              "variations": [
                "**Surface-gravity form:** Starting right from a planet's surface ($r = R$), substituting $GM = g R^2$ gives $v_{\\text{escape}} = \\sqrt{2 g R}$.",
                "**Comparing two planets:** The escape-speed ratio scales with mass and radius as $v_{e2} / v_{e1} = \\sqrt{(M_2 / M_1)(R_1 / R_2)}$.",
                "**Independent of launch direction:** Ignoring air drag, escape speed is a pure energy condition ($\\frac{1}{2}mv^2 = GMm/r$), so it holds in any launch direction that clears the planet's surface."
              ],
              "example": "For the satellite orbiting at $v_{\\text{orbit}} = 7.546\\text{ km/s}$ ($7.55\\text{ km/s}$ rounded), multiplying by $\\sqrt{2} \\approx 1.4142$ gives $v_{\\text{escape}} =$ **`10.67 km/s`**.",
              "problem": "A satellite orbits circularly at **$7.55\\text{ km/s}$**. What total speed must it reach at that same altitude to escape Earth's gravity permanently?",
              "answer": "**$10.67\\text{ km/s}$**.",
              "walkthrough": "We know the satellite's circular orbit speed at this altitude is $v_{\\text{orbit}} = 7.546\\text{ km/s}$ (rounded to $7.55\\text{ km/s}$ from the previous card). Because total mechanical energy must rise from $-\\frac{GMm}{2r}$ (circular orbit) to $0$ (just escaping to infinity), escape speed at any radius $r$ is always exactly $\\sqrt{2}$ times the local circular orbit speed: $v_{\\text{escape}} = \\sqrt{2}\\, v_{\\text{orbit}}$. Substitute $\\sqrt{2} \\approx 1.41421$ and the unrounded orbital speed $7.546\\text{ km/s}$: $v_{\\text{escape}} = 1.41421 \\times 7.546\\text{ km/s} = 10.672\\text{ km/s} \\approx \\mathbf{10.67\\text{ km/s}}$ (note that multiplying the rounded $7.55\\text{ km/s}$ directly gives $10.677 \\approx 10.68\\text{ km/s}$, a $0.01\\text{ km/s}$ rounding difference)."
            },
            {
              "label": "Weight at Altitude (Inverse-Square Gravity)",
              "eq": "W = W_0 \\left(\\frac{R_E}{r}\\right)^2",
              "vars": [
                [
                  "$W$",
                  "gravitational weight at distance $r$ from the planet's center, in newtons (N)"
                ],
                [
                  "$W_0$",
                  "weight right on the planet's surface ($r = R_E$), in newtons (N)"
                ],
                [
                  "$R_E$",
                  "radius of Earth (or the central planet)"
                ],
                [
                  "$r$",
                  "total distance from Earth's **center**: **$r = R_E + h$**, where $h$ is altitude above the surface"
                ]
              ],
              "steps": [
                "Convert altitude $h$ above the surface into total distance from Earth's **center** by adding one Earth radius: $r = R_E + h$.",
                "Form the clean ratio $R_E / r$ (when $h$ is given as a multiple of $R_E$, the symbol $R_E$ cancels out completely).",
                "Square the ratio $(R_E / r)^2$ and multiply by surface weight $W_0$."
              ],
              "variations": [
                "**Gravitational acceleration $g$ at altitude:** Uses the exact same inverse-square ratio: $g = g_0 (R_E / r)^2$.",
                "**Solving for altitude $h$ given a target weight:** Rearrange to $r = R_E \\sqrt{W_0 / W}$, then remember to **subtract $R_E$** at the end to get altitude above the surface ($h = r - R_E$).",
                "**Mass stays constant everywhere:** Only **weight ($W$)** decreases with height; the satellite's **mass ($m$)** in kilograms remains completely unchanged."
              ],
              "example": "A satellite weighing $W_0 = 900\\text{ N}$ on Earth's surface rises to altitude $h = 2 R_E$. Its center-distance becomes $r = R_E + 2 R_E = 3 R_E$, so $(R_E / r)^2 = (1/3)^2 = 1/9$ and $W = 900 / 9 =$ **`100 N`**.",
              "trap": "Never plug altitude $h = 2 R_E$ directly into $r$! Altitude starts at the **surface**, so an altitude of $2 R_E$ sits **$3 R_E$** from Earth's center.",
              "problem": "A satellite weighs **$900\\text{ N}$** on Earth's surface ($r = R_E$). What does it weigh at an **altitude** of **$h = 2 R_E$** above the surface?",
              "answer": "**$100\\text{ N}$**.",
              "walkthrough": "We are given surface weight $W_0 = 900\\text{ N}$ at $r_0 = R_E$, and the satellite is raised to an **altitude** of $h = 2 R_E$ above Earth's surface. Newton's law of gravitation depends on distance measured from Earth's **center**, not from the ground, so first add Earth's radius to the altitude: $r = R_E + h = R_E + 2 R_E = 3 R_E$. Now substitute into the inverse-square scaling law $W = W_0 \\left(\\dfrac{R_E}{r}\\right)^2$: $W = (900\\text{ N})\\left(\\dfrac{R_E}{3 R_E}\\right)^2 = 900 \\times \\left(\\dfrac{1}{3}\\right)^2$. Square the fraction first: $(1/3)^2 = 1/9$. Then multiply: $W = 900 \\times \\dfrac{1}{9} = \\mathbf{100\\text{ N}}$."
            },
            {
              "label": "Kepler's 3rd Law (Orbital Period Ratio)",
              "eq": "\\left(\\frac{T_2}{T_1}\\right)^2 = \\left(\\frac{r_2}{r_1}\\right)^3",
              "vars": [
                [
                  "$T_1, T_2$",
                  "orbital periods (time for one full loop around the planet or star) of Satellite 1 and Satellite 2, in any matching time unit (hours, days, or years)"
                ],
                [
                  "$r_1, r_2$",
                  "average orbital radii (center-to-center distances) of Satellite 1 and Satellite 2, in any matching length unit"
                ]
              ],
              "steps": [
                "Verify that both satellites or planets orbit the **same** central body (for instance, both orbit Earth or both orbit the Sun) so $GM$ cancels out.",
                "Compute the center-to-center radius ratio $r_2 / r_1$.",
                "Take the square root of both sides to get $T_2 / T_1 = (r_2 / r_1)^{3/2}$—cube the ratio first (or take its square root first when it is a clean perfect square), then multiply by $T_1$."
              ],
              "variations": [
                "**Solving for an unknown orbital radius $r_2$:** Take the cube root of $(T_2 / T_1)^2$: $r_2 = r_1 (T_2 / T_1)^{2/3}$.",
                "**Solar System shortcut:** For planets orbiting the Sun, measuring $r$ in astronomical units ($\\text{AU}$, where Earth is $1\\text{ AU}$) and $T$ in Earth years simplifies the law to $T^2 = r^3$.",
                "**Geosynchronous orbit:** Matching Earth's $24\\text{-hour}$ rotation period ($T = 24\\text{ hr}$) places a communications satellite at a fixed spot above the equator ($r \\approx 42{,}164\\text{ km}$)."
              ],
              "example": "When Satellite B orbits at $4$ times Satellite A's center-distance ($r_2 / r_1 = 4$), we have $(T_2 / T_1)^2 = 4^3 = 64$, so taking the square root gives $T_2 / T_1 = \\sqrt{64} =$ **`8` times longer**.",
              "problem": "Satellite B orbits at **$4\\times$** the center-distance of Satellite A ($r_2/r_1 = 4$). How many times longer is Satellite B's orbital period?",
              "answer": "**$8\\times$ longer**.",
              "walkthrough": "Both satellites orbit the same central body with an orbital radius ratio of $\\dfrac{r_2}{r_1} = 4$, and we want the period ratio $\\dfrac{T_2}{T_1}$. Apply Kepler's Third Law, $\\left(\\dfrac{T_2}{T_1}\\right)^2 = \\left(\\dfrac{r_2}{r_1}\\right)^3$. Substitute $\\dfrac{r_2}{r_1} = 4$: $\\left(\\dfrac{T_2}{T_1}\\right)^2 = 4^3$. Compute the cube first: $4^3 = 4 \\times 4 \\times 4 = 64$. Now take the positive square root of both sides to isolate the period ratio: $\\dfrac{T_2}{T_1} = \\sqrt{64} = \\mathbf{8}$. (Equivalently, $4^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$.) Satellite B's orbital period is **$8$ times longer**."
            },
            {
              "label": "Spring Oscillation Frequency (Simple Harmonic Motion, SHM)",
              "eq": "f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}",
              "vars": [
                [
                  "$f$",
                  "natural oscillation frequency—number of complete back-and-forth cycles per second, in hertz (Hz)"
                ],
                [
                  "$k$",
                  "spring stiffness constant in newtons per meter ($\\text{N/m}$)—stiffer springs oscillate faster"
                ],
                [
                  "$m$",
                  "mass attached to the spring in kilograms (kg)—heavier masses oscillate more slowly"
                ]
              ],
              "steps": [
                "Convert mass $m$ to **kilograms** and spring stiffness $k$ to **newtons per meter** ($\\text{N/m}$).",
                "Divide $k$ by $m$ and take the square root; this intermediate value is the angular frequency $\\omega = \\sqrt{k/m}$ in radians per second ($\\text{rad/s}$).",
                "Divide $\\omega$ by $2\\pi$ to convert radians per second into cycles per second (frequency $f$ in Hz)."
              ],
              "variations": [
                "**Period $T$ of a mass–spring oscillator:** Since $T = 1/f$, flipping the equation gives $T = 2\\pi\\sqrt{m/k}$. Quadrupling the mass doubles the period.",
                "**Independent of stretch amplitude:** Pulling an ideal spring twice as far gives twice the restoring force, which cancels out the extra distance—so frequency $f$ and period $T$ do **not** change with amplitude.",
                "**Contrast with a simple pendulum:** A spring's period depends on mass $m$ and stiffness $k$ (and works identically in zero gravity), whereas a simple pendulum ($T = 2\\pi\\sqrt{L/g}$) depends on length $L$ and gravity $g$ while mass cancels out."
              ],
              "example": "For a $1.0\\text{ kg}$ mass on a $k = 100\\text{ N/m}$ spring, $\\omega = \\sqrt{100 / 1.0} = 10\\text{ rad/s}$, and dividing by $2\\pi \\approx 6.2832$ yields $f = 1.5915\\text{ Hz}$, or **`1.59 Hz`**.",
              "problem": "A **$1.0\\text{ kg}$** mass oscillates on a **$k = 100\\text{ N/m}$** spring. Find its natural frequency $f$.",
              "answer": "**$1.59\\text{ Hz}$**.",
              "walkthrough": "We are given mass $m = 1.0\\text{ kg}$ and spring stiffness constant $k = 100\\text{ N/m}$ (both already in standard SI units). For an ideal mass–spring oscillator in simple harmonic motion (SHM), the natural frequency is $f = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{k}{m}}$. First compute the angular frequency inside the square root: $\\omega = \\sqrt{\\dfrac{100\\text{ N/m}}{1.0\\text{ kg}}} = \\sqrt{100} = 10.0\\text{ rad/s}$. Next convert radians per second into full cycles per second (Hz) by dividing by $2\\pi \\approx 6.2832$: $f = \\dfrac{10.0}{6.2832} = 1.5915\\text{ Hz}$, which rounds to **$1.59\\text{ Hz}$**."
            },
            {
              "label": "Maximum Speed in Simple Harmonic Motion (SHM)",
              "eq": "v_{\\max} = \\omega A = 2\\pi f A",
              "vars": [
                [
                  "$v_{\\max}$",
                  "highest speed reached by the oscillating mass, occurring right as it passes through the center equilibrium point ($x = 0$), in $\\text{m/s}$"
                ],
                [
                  "$\\omega$",
                  "angular frequency equal to $2\\pi f$ or $\\sqrt{k/m}$, in radians per second ($\\text{rad/s}$)"
                ],
                [
                  "$f$",
                  "oscillation frequency in hertz (Hz)"
                ],
                [
                  "$A$",
                  "amplitude—maximum stretch distance measured from the center equilibrium position, strictly in **meters** (m)"
                ]
              ],
              "steps": [
                "Convert the amplitude $A$ from centimeters into **meters** by dividing by $100$.",
                "Find the angular frequency $\\omega$ from either $\\omega = 2\\pi f$ or $\\omega = \\sqrt{k/m}$.",
                "Multiply $\\omega \\times A$ to get the peak speed $v_{\\max}$ in $\\text{m/s}$."
              ],
              "variations": [
                "**Maximum acceleration (at the turning endpoints $x = \\pm A$):** Peak acceleration is $a_{\\max} = \\omega^2 A$, pointing back toward the center.",
                "**Peak-to-peak distance trap:** If a problem states that the total travel distance from far left ($-A$) to far right ($+A$) is $10\\text{ cm}$, divide by $2$ first—the amplitude $A$ is $5\\text{ cm}$.",
                "**Half-period travel time:** Moving from maximum stretch ($+A$) all the way to maximum compression ($-A$) is only half a full cycle, taking $T/2$ seconds."
              ],
              "example": "At frequency $f = 2.0\\text{ Hz}$ ($\\omega = 2\\pi \\times 2.0 = 12.566\\text{ rad/s}$) with amplitude $A = 5.0\\text{ cm} = 0.050\\text{ m}$, peak speed is $v_{\\max} = 12.566 \\times 0.050 =$ **`0.628 m/s`**.",
              "problem": "A spring-mass oscillator vibrates at **$f = 2.0\\text{ Hz}$** with amplitude **$A = 5.0\\text{ cm}$**. Find its maximum speed $v_{\\max}$.",
              "answer": "**$0.628\\text{ m/s}$**.",
              "walkthrough": "We are given oscillation frequency $f = 2.0\\text{ Hz}$ and amplitude $A = 5.0\\text{ cm}$. Because we want maximum speed in meters per second ($\\text{m/s}$), first convert the amplitude from centimeters to meters: $A = \\dfrac{5.0\\text{ cm}}{100\\text{ cm/m}} = 0.050\\text{ m}$. Next find the angular frequency $\\omega = 2\\pi f = 2\\pi(2.0\\text{ Hz}) = 4\\pi \\approx 12.566\\text{ rad/s}$. In simple harmonic motion (SHM), the object moves fastest as it passes through the center point with $v_{\\max} = \\omega A$. Multiply the two values: $v_{\\max} = (12.566\\text{ rad/s})(0.050\\text{ m}) = 0.6283\\text{ m/s}$, or **$0.628\\text{ m/s}$**."
            }
          ],
          "bullets": [
            "**Simple Harmonic Motion (SHM) landmark spots:** The object reaches **maximum speed** and zero acceleration right at the **center** ($x = 0, a = 0$); it reaches **zero speed** and maximum acceleration at the two **endpoints** ($x = \\pm A$). Traveling from maximum stretch to maximum compression takes **half a period ($T/2$)**."
          ]
        },
        {
          "type": "concept",
          "title": "Elasticity & Simple Harmonic Motion (Young's Modulus, Poisson's Ratio & Pendulum)",
          "body": "As an everyday analogy, pulling on a solid metal rod behaves like pulling on an extraordinarily stiff coil spring—within its elastic limit, stretching force is directly proportional to length change (keeping in mind that once stress passes the material's yield point, permanent bending begins and the linear spring picture breaks down). Stretching a bar lengthwise also pinches its width slightly narrower (**Poisson's ratio**). Finally, a **simple pendulum** provides a classic gravity-driven oscillation whose rhythm depends solely on string length and local gravity.",
          "formulas": [
            {
              "label": "Young's Modulus (Stiffness & Elastic Stress–Strain)",
              "eq": "\\sigma = E \\varepsilon",
              "vars": [
                [
                  "$\\sigma$",
                  "axial normal stress—pulling or pushing force divided by cross-sectional area ($\\sigma = F/A$), in pascals ($\\text{Pa} = \\text{N/m}^2$) or megapascals ($\\text{MPa}$)"
                ],
                [
                  "$E$",
                  "Young's modulus (modulus of elasticity), which measures material stiffness in pascals (Pa) or gigapascals (GPa)—stiffer materials have larger $E$"
                ],
                [
                  "$\\varepsilon$",
                  "axial strain—dimensionless fractional stretch ($\\varepsilon = \\Delta L / L_0$); always convert percentage strain into a plain decimal by dividing by $100$"
                ]
              ],
              "steps": [
                "Convert any percentage strain into a plain decimal first (for instance, $0.1\\%$ becomes $0.1 / 100 = 0.001$).",
                "Align your pressure/stiffness prefixes carefully: $1\\text{ MPa} = 10^6\\text{ Pa}$ and $1\\text{ GPa} = 10^9\\text{ Pa}$.",
                "Multiply $E \\times \\varepsilon$ to obtain stress $\\sigma$ (or divide $\\sigma / E$ to find strain $\\varepsilon$)."
              ],
              "variations": [
                "**Total bar elongation ($\\Delta L$):** Substituting $\\sigma = F/A$ and $\\varepsilon = \\Delta L / L_0$ into Hooke's Law produces the axial stretch formula $\\Delta L = (F L_0) / (A E)$.",
                "**Elastic-region boundary:** Hooke's Law ($\\sigma = E\\varepsilon$) holds only while the metal behaves elastically below its proportional/yield limit; beyond that, the bar deforms permanently.",
                "**Finding required pulling force ($F$):** Once you have stress $\\sigma$ in pascals, multiply by cross-sectional area $A$ in $\\text{m}^2$ to get force in newtons ($F = \\sigma A$)."
              ],
              "example": "Straining a copper rod ($E = 1.1 \\times 10^{11}\\text{ Pa}$) by $0.1\\%$ ($\\varepsilon = 0.001$) requires stress $\\sigma = (1.1 \\times 10^{11})(0.001) = 1.1 \\times 10^8\\text{ Pa}$, which divides by $10^6$ to give **`110 MPa`**.",
              "trap": "Never plug `0.1` into $\\sigma = E\\varepsilon$ for a $0.1\\%$ strain! Because percent means 'per hundred,' $0.1\\% = 0.1 / 100 = 0.001$—forgetting to divide by $100$ makes your stress $100$ times too large.",
              "problem": "A copper rod ($E = 1.1 \\times 10^{11}\\text{ Pa}$) experiences an elastic strain of **$0.1\\%$** ($\\varepsilon = 0.001$). Find the applied tensile stress.",
              "answer": "**$110\\text{ MPa}$** ($1.1 \\times 10^8\\text{ Pa}$).",
              "walkthrough": "We are given copper's Young's modulus $E = 1.1 \\times 10^{11}\\text{ Pa}$ and an elastic axial strain of $0.1\\%$. First convert the percentage strain into a unitless decimal by dividing by $100$: $\\varepsilon = \\dfrac{0.1}{100} = 0.001 = 1.0 \\times 10^{-3}$. Because the rod stays inside its elastic region, Hooke's Law $\\sigma = E \\varepsilon$ applies directly. Substitute both values: $\\sigma = (1.1 \\times 10^{11}\\text{ Pa})(1.0 \\times 10^{-3})$. Combine the powers of $10$: $11 + (-3) = 8$, giving $\\sigma = 1.1 \\times 10^8\\text{ Pa}$. Since $1\\text{ MPa} = 10^6\\text{ Pa}$, divide by $10^6$ to express the answer cleanly as **$110\\text{ MPa}$**."
            },
            {
              "label": "Poisson's Ratio (Sideways Squeeze)",
              "eq": "\\nu = -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{long}}}",
              "vars": [
                [
                  "$\\nu$",
                  "Poisson's ratio—unitless measure of how strongly a material thins sideways when stretched (most metals sit around $0.25$–$0.35$; rubber is near $0.50$)"
                ],
                [
                  "$\\varepsilon_{\\text{lat}}$",
                  "lateral (sideways) strain equal to $\\Delta d / d_0$, which is **negative** when a rod becomes narrower"
                ],
                [
                  "$\\varepsilon_{\\text{long}}$",
                  "longitudinal (axial) strain equal to $\\Delta L / L_0$, which is **positive** when a rod stretches longer"
                ]
              ],
              "steps": [
                "Identify the sign of the axial strain $\\varepsilon_{\\text{long}}$: positive for stretching (tension), negative for squeezing (compression).",
                "Rearrange the definition to solve for lateral strain: $\\varepsilon_{\\text{lat}} = -\\nu \\, \\varepsilon_{\\text{long}}$.",
                "Keep the minus sign so stretching (`+` axial) automatically yields sideways narrowing (`-` lateral)."
              ],
              "variations": [
                "**Actual change in rod diameter ($\\Delta d$):** Multiply lateral strain by the starting diameter: $\\Delta d = \\varepsilon_{\\text{lat}} \\cdot d_0 = -\\nu \\, \\varepsilon_{\\text{long}} \\, d_0$.",
                "**Under axial compression:** Squeezing a column makes $\\varepsilon_{\\text{long}}$ negative, so the two minus signs cancel and $\\varepsilon_{\\text{lat}}$ turns positive—the column bulges outward.",
                "**Physical bounds for isotropic solids:** Ordinary materials satisfy $0 \\le \\nu < 0.5$, ranging from cork (near $0$, barely bulges when pushed into a bottle) to nearly incompressible rubber (near $0.5$, constant volume)."
              ],
              "example": "Pulling a steel bar ($\\nu = 0.30$) to axial strain $\\varepsilon_{\\text{long}} = +0.002$ produces sideways strain $\\varepsilon_{\\text{lat}} = -(0.30)(0.002) =$ **`-0.0006`**, meaning its width narrows by **`0.06%`**.",
              "trap": "Never omit the minus sign in $\\nu = -\\varepsilon_{\\text{lat}} / \\varepsilon_{\\text{long}}$! Stretching gives $\\varepsilon_{\\text{long}} > 0$ and $\\varepsilon_{\\text{lat}} < 0$, so the minus sign ensures $\\nu$ is positive and flips the sign of lateral strain properly.",
              "problem": "A steel bar ($\\nu = 0.30$) stretches axially by $\\varepsilon_{\\text{long}} = +0.002$. Find its lateral strain.",
              "answer": "**$-0.0006$** ($0.06\\%$ narrower).",
              "walkthrough": "We are given Poisson's ratio $\\nu = 0.30$ and a positive longitudinal (stretching) strain of $\\varepsilon_{\\text{long}} = +0.002$ (which is $0.2\\%$ longer). Because both quantities are dimensionless decimals, no unit conversions are required. Rearrange Poisson's ratio $\\nu = -\\dfrac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{long}}}$ to solve for the lateral strain: $\\varepsilon_{\\text{lat}} = -\\nu \\, \\varepsilon_{\\text{long}}$. Substitute the values: $\\varepsilon_{\\text{lat}} = -(0.30)(+0.002)$. Multiply $3 \\times 2 = 6$ and count four decimal places ($0.30 \\times 0.002 = 0.0006$), keeping the negative sign: $\\varepsilon_{\\text{lat}} = \\mathbf{-0.0006}$ (meaning the bar becomes $0.06\\%$ narrower sideways)."
            },
            {
              "label": "Simple Pendulum Period",
              "eq": "T = 2\\pi\\sqrt{\\frac{L}{g}}",
              "vars": [
                [
                  "$T$",
                  "oscillation period—time for one complete round-trip swing (left to right and back to left), in seconds (s)"
                ],
                [
                  "$L$",
                  "pendulum string length measured from the pivot point to the center of the bob, strictly in **meters** (m)"
                ],
                [
                  "$g$",
                  "local gravitational acceleration ($9.8\\text{ m/s}^2$ on Earth; about $1.62\\text{ m/s}^2$ on the Moon)"
                ]
              ],
              "steps": [
                "Convert the pendulum length $L$ into **meters** (divide centimeters by $100$) so it cancels cleanly with $g$ in $\\text{m/s}^2$.",
                "Divide $L$ by $g$ first, then take the square root of that ratio.",
                "Multiply by $2\\pi$ ($\\approx 6.2832$) to obtain the full back-and-forth period $T$ in seconds."
              ],
              "variations": [
                "**Independent of bob mass and small swing angles:** Making the pendulum bob $10$ times heavier changes nothing—mass $m$ cancels out completely (valid for small swings up to roughly $15^\\circ$).",
                "**Square-root length scaling ($T \\propto \\sqrt{L}$):** To double a pendulum's period, you must make the string **$4$ times longer**.",
                "**Taking a pendulum clock to the Moon:** Because lunar gravity $g$ is much smaller, $T$ becomes much **longer** and the clock ticks more slowly. Rearranging the formula also lets you measure local gravity: $g = 4\\pi^2 L / T^2$."
              ],
              "example": "For a $1.5\\text{ m}$ pendulum on Earth ($g = 9.8\\text{ m/s}^2$), $L/g = 1.5 / 9.8 = 0.15306\\text{ s}^2$, its square root is $0.39123\\text{ s}$, and multiplying by $2\\pi$ gives $T = 2.458\\text{ s}$, or **`2.46 s`**.",
              "trap": "One full period $T$ is a complete **there-and-back** swing—crossing from one side to the other takes only **half a period ($T/2$)**. Also ignore any bob mass listed in the question as a distractor!",
              "problem": "Find the oscillation period $T$ of a simple pendulum of length **$L = 1.5\\text{ m}$** ($g = 9.8\\text{ m/s}^2$).",
              "answer": "**$2.46\\text{ s}$**.",
              "walkthrough": "We are given pendulum length $L = 1.5\\text{ m}$ and gravitational acceleration $g = 9.8\\text{ m/s}^2$, both already in meters and seconds. For small-angle swings, a simple pendulum's full back-and-forth period depends only on length and gravity via $T = 2\\pi\\sqrt{\\dfrac{L}{g}}$ (the bob's mass cancels out). Substitute the values: $T = 2\\pi\\sqrt{\\dfrac{1.5\\text{ m}}{9.8\\text{ m/s}^2}}$. Work from the inside out: first divide $1.5 / 9.8 = 0.15306\\text{ s}^2$; next take the square root, $\\sqrt{0.15306} = 0.39123\\text{ s}$. Finally multiply by $2\\pi \\approx 6.2832$: $T = 6.2832 \\times 0.39123 = 2.458\\text{ s}$, which rounds to **$2.46\\text{ s}$**."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Standard Mass Moments of Inertia ($I$) for Common Rigid Bodies",
          "headers": [
            "Rigid Body & Spin Axis",
            "Moment of Inertia $I$",
            "Shape Constant $c$ in $I = c M R^2$"
          ],
          "rows": [
            [
              "**Thin Hoop / Cylindrical Shell** (about center axis)",
              "**$M R^2$**",
              "$c = 1$ (all mass farthest out—hardest to spin!)"
            ],
            [
              "**Solid Disk / Solid Cylinder** (about center axis)",
              "**$\\frac{1}{2} M R^2$**",
              "$c = 0.50$"
            ],
            [
              "**Solid Sphere** (about center diameter)",
              "**$\\frac{2}{5} M R^2$**",
              "$c = 0.40$ (mass packed nearest center—fastest down a ramp!)"
            ],
            [
              "**Slender Rod** (about center, perpendicular to rod)",
              "**$\\frac{1}{12} M L^2$**",
              "Minimum inertia for a rod of length $L$"
            ],
            [
              "**Slender Rod** (about one end, perpendicular to rod)",
              "**$\\frac{1}{3} M L^2$**",
              "$4\\times$ larger than center (from Parallel-Axis shift $ML^2/12 + M(L/2)^2$)"
            ]
          ],
          "problem": "Compare the mass moment of inertia $I$ for (a) a hoop, solid disk, and solid sphere each of mass **$M = 6.0\\text{ kg}$** and radius **$R = 0.50\\text{ m}$**, and (b) a slender rod of mass **$M = 6.0\\text{ kg}$** and length **$L = 2.0\\text{ m}$** spun about its **center** versus **one end**.",
          "answer": "Hoop **$1.50$**, disk **$0.75$**, sphere **$0.60\\text{ kg}\\cdot\\text{m}^2$**. Rod center **$2.00$**, rod end **$8.00\\text{ kg}\\cdot\\text{m}^2$**.",
          "walkthrough": "For the round objects, first compute $M R^2 = (6.0\\text{ kg})(0.50\\text{ m})^2 = 6.0 \\times 0.25 = 1.50\\text{ kg}\\cdot\\text{m}^2$. Multiply by each shape factor: thin hoop $= 1.0 \\times 1.50 = 1.50\\text{ kg}\\cdot\\text{m}^2$; solid disk $= \\frac{1}{2} \\times 1.50 = 0.75\\text{ kg}\\cdot\\text{m}^2$; solid sphere $= \\frac{2}{5} \\times 1.50 = 0.60\\text{ kg}\\cdot\\text{m}^2$. For the slender rod, compute $M L^2 = (6.0\\text{ kg})(2.0\\text{ m})^2 = 6.0 \\times 4.0 = 24.0\\text{ kg}\\cdot\\text{m}^2$: spinning about its center gives $24.0 / 12 = 2.00\\text{ kg}\\cdot\\text{m}^2$, while pivoting about one end gives $24.0 / 3 = 8.00\\text{ kg}\\cdot\\text{m}^2$—exactly $4\\times$ harder to swing!"
        },
        {
          "type": "concept",
          "title": "Rotational Dynamics: Angular Momentum & Rolling Kinetic Energy",
          "body": "Spinning objects resist changes to their spin rate just like moving cars resist changes to their speed: **moment of inertia ($I$)** plays the role of mass, **angular velocity ($\\omega$)** plays the role of speed, and **angular momentum ($L = I\\omega$)** plays the role of linear momentum. When a ball or wheel rolls down a ramp **without slipping**, gravity's potential energy splits between **forward motion** and **spinning**.",
          "formulas": [
            {
              "label": "Angular Momentum & Rolling Kinetic Energy",
              "eq": "\\begin{aligned} L &= I\\,\\omega, \\quad I_1 \\omega_1 = I_2 \\omega_2 \\\\ KE_{\\text{roll}} &= \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2 \\quad (v = R\\omega) \\end{aligned}",
              "vars": [
                [
                  "$L$",
                  "angular momentum in $\\text{kg}\\cdot\\text{m}^2/\\text{s}$, conserved whenever net external torque is zero"
                ],
                [
                  "$I, \\omega$",
                  "mass moment of inertia ($\\text{kg}\\cdot\\text{m}^2$) and angular speed in **radians per second** ($\\text{rad/s}$)"
                ],
                [
                  "$KE_{\\text{roll}}$",
                  "total kinetic energy of a rolling object—sum of forward **translational** energy ($\\frac{1}{2}mv^2$) and **rotational** spin energy ($\\frac{1}{2}I\\omega^2$)"
                ]
              ],
              "steps": [
                "Use the no-slip constraint $v = R\\omega$ (so $\\omega = v / R$) to tie linear speed and spin speed together.",
                "Substitute the body's shape formula $I = c m R^2$ into $KE_{\\text{roll}} = \\frac{1}{2} m v^2 (1 + c)$, which gives the bottom-of-ramp rolling speed directly: **$v = \\sqrt{\\dfrac{2 g h}{1 + c}}$**.",
                "Remember the downhill race ranking (independent of mass and radius!): **Solid sphere** ($c=0.40$) wins, **solid cylinder** ($c=0.50$) is second, and **thin hoop** ($c=1.00$) finishes last."
              ],
              "variations": [
                "**Fraction of energy going into spin:** A rolling solid disk ($c = 1/2$) puts $2/3$ of its energy into forward motion and $1/3$ into spinning; a thin hoop ($c = 1$) splits it $50/50$!"
              ],
              "example": "A solid disk ($m = 4.0\\text{ kg}$, $R = 0.50\\text{ m}$, $I = 0.50\\text{ kg}\\cdot\\text{m}^2$) rolling at $\\omega = 6.0\\text{ rad/s}$ ($v = 3.0\\text{ m/s}$) has $L =$ **`3.0 kg·m²/s`** and total $KE = 18 + 9 =$ **`27.0 J`**. Rolling from rest down $h = 1.5\\text{ m}$, a solid cylinder reaches **`4.43 m/s`**, beating a hoop at **`3.84 m/s`**.",
              "trap": "Never forget the rotational term $\\frac{1}{2} I \\omega^2$ for a rolling body! Using $v = \\sqrt{2gh}$ only works for a frictionless **sliding** block that does not spin.",
              "problem": "A solid disk (**$m = 4.0\\text{ kg}$**, **$R = 0.50\\text{ m}$**, $I = \\frac{1}{2}mR^2$) rolls without slipping at **$\\omega = 6.0\\text{ rad/s}$**. Find its angular momentum $L$, forward speed $v$, and total rolling kinetic energy $KE_{\\text{roll}}$. Then find bottom speed after rolling from rest down **$h = 1.5\\text{ m}$** ($g = 9.81\\text{ m/s}^2$).",
              "answer": "**$L = 3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$**, **$v = 3.0\\text{ m/s}$**, **$KE_{\\text{roll}} = 27.0\\text{ J}$**; bottom speed **$4.43\\text{ m/s}$**.",
              "walkthrough": "Step 1 (Disk inertia & angular momentum): $I = \\frac{1}{2}(4.0)(0.50^2) = 0.50\\text{ kg}\\cdot\\text{m}^2$, so $L = I\\omega = (0.50)(6.0) = 3.0\\text{ kg}\\cdot\\text{m}^2/\\text{s}$. Step 2 (Forward speed & energy): Without slipping, $v = R\\omega = (0.50)(6.0) = 3.0\\text{ m/s}$. Translational energy is $\\frac{1}{2}(4.0)(3.0^2) = 18.0\\text{ J}$, rotational energy is $\\frac{1}{2}(0.50)(6.0^2) = 9.0\\text{ J}$, and their sum is $KE_{\\text{roll}} = 18.0 + 9.0 = 27.0\\text{ J}$. Step 3 (Ramp roll down $h = 1.5\\text{ m}$): Setting $m g h = \\frac{1}{2} m v^2 (1 + c)$ with $c = 0.50$ gives $v = \\sqrt{\\frac{2(9.81)(1.5)}{1.5}} = \\sqrt{\\frac{4}{3}(9.81)(1.5)} = \\sqrt{19.62} = 4.429\\text{ m/s}$ (rounds to **$4.43\\text{ m/s}$**, slower than a sliding block's $5.42\\text{ m/s}$ because one-third of the energy spun the disk)."
            }
          ]
        }
      ]
    },
    {
      "id": "esas03-waves-sound-optics",
      "heading": "5. ESAS 03 Physics 2: Waves, Sound, Mirrors, Lenses & Lighting",
      "lead": "How sound fades with distance, how standing waves resonate inside pipes, how glass fibers trap light, how lenses form images, and how lamps illuminate work surfaces.",
      "blocks": [
        {
          "type": "concept",
          "title": "Waves Crossing Media, Sound Intensity, Decibels & Echoes",
          "body": "When light or sound crosses from one material into another (such as air into glass), its **frequency ($f$)** stays permanently locked to the vibrating source—only its **speed ($v$)** and **wavelength ($\\lambda$)** change together. For sound loudness, human ears respond to powers of $10$ rather than linear jumps in power, which is why engineers measure sound levels on the logarithmic **decibel ($\\text{dB}$)** scale.",
          "formulas": [
            {
              "label": "Wave Speed Equation",
              "eq": "v = f \\lambda",
              "vars": [
                [
                  "$v$",
                  "wave propagation speed in the medium in $\\text{m/s}$ (sound in room air is about $340\\text{ m/s}$; light in vacuum is $c = 3.0 \\times 10^8\\text{ m/s}$)"
                ],
                [
                  "$f$",
                  "frequency—number of complete wave crests passing a point per second, in hertz (Hz); **never changes** when a wave enters a new material"
                ],
                [
                  "$\\lambda$",
                  "wavelength—physical distance from one wave crest to the next adjacent crest, in meters (m)"
                ]
              ],
              "steps": [
                "Convert frequency into plain hertz ($\\text{kHz} \\times 10^3$, $\\text{MHz} \\times 10^6$) and wavelength into plain meters ($\\text{nm} \\times 10^{-9}$).",
                "Rearrange $v = f\\lambda$ for the unknown quantity ($\\lambda = v / f$ or $f = v / \\lambda$).",
                "Substitute the converted values and verify that units cancel cleanly (since $1\\text{ Hz} = 1\\text{ s}^{-1}$, dividing $\\text{m/s}$ by $\\text{s}^{-1}$ leaves meters)."
              ],
              "variations": [
                "**Echo and sonar round-trip distance:** Because a reflected pulse travels out to the wall AND returns to the listener, the one-way distance is **$d = v t / 2$**—never forget to divide by $2$.",
                "**Period form:** Since frequency is the reciprocal of wave period ($f = 1/T$), you can also write $v = \\lambda / T$.",
                "**Crossing into a new medium:** Because frequency $f$ stays fixed, the speed-to-wavelength ratio stays constant across the boundary: $v_1 / \\lambda_1 = v_2 / \\lambda_2$."
              ],
              "example": "A sound wave traveling at $v = 340\\text{ m/s}$ with frequency $f = 680\\text{ Hz}$ has wavelength $\\lambda = 340 / 680 =$ **`0.50 m`**.",
              "trap": "For **echo, radar, or sonar** timing questions, the measured time $t$ covers a round trip—always divide total distance $vt$ by $2$ to get the one-way distance $d = vt/2$!",
              "problem": "A sound wave travels in air at **$340\\text{ m/s}$** with frequency **$680\\text{ Hz}$**. Find its wavelength $\\lambda$.",
              "answer": "**$0.50\\text{ m}$**.",
              "walkthrough": "We are given the speed of sound in air $v = 340\\text{ m/s}$ and the wave frequency $f = 680\\text{ Hz}$ ($680\\text{ s}^{-1}$). Both values are already in standard SI units, so we can apply the fundamental wave equation $v = f \\lambda$ directly. Rearrange to isolate wavelength: $\\lambda = \\dfrac{v}{f}$. Substitute the numbers: $\\lambda = \\dfrac{340\\text{ m/s}}{680\\text{ s}^{-1}}$. Because $340$ is exactly half of $680$, simplifying the fraction yields $\\lambda = \\mathbf{0.50\\text{ m}}$."
            },
            {
              "label": "Refractive Index & Wavelength Shift",
              "eq": "n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda_{\\text{med}}}",
              "vars": [
                [
                  "$n$",
                  "refractive index of the transparent medium—a unitless number always $\\ge 1$ (air is about $1.00$, water about $1.33$, common glass about $1.50$)"
                ],
                [
                  "$c$",
                  "speed of light in empty space (vacuum): $3.0 \\times 10^8\\text{ m/s}$"
                ],
                [
                  "$v$",
                  "reduced speed of light while traveling inside the material, in $\\text{m/s}$"
                ],
                [
                  "$\\lambda_0, \\lambda_{\\text{med}}$",
                  "wavelength of light in vacuum (or air) compared with its shorter wavelength inside the denser material, in nanometers (nm) or meters (m)"
                ]
              ],
              "steps": [
                "Remember that entering an optically denser medium ($n > 1$) slows light down and compresses its wavelength by the exact same factor $n$.",
                "Divide vacuum speed $c$ by $n$ to get the slower speed $v$, and divide vacuum wavelength $\\lambda_0$ by $n$ to get the shorter wavelength $\\lambda_{\\text{med}}$.",
                "Leave frequency $f$ **completely unchanged**—wave crests cannot pile up or vanish at the glass boundary."
              ],
              "variations": [
                "**Snell's Law at an angled boundary:** When light crosses from medium $n_1$ into medium $n_2$ at angle $\\theta_1$ from the normal, it bends according to $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$.",
                "**Crossing directly between two materials:** Comparing medium 1 and medium 2 gives $v_1 / v_2 = \\lambda_1 / \\lambda_2 = n_2 / n_1$.",
                "**Prism color dispersion:** Glass has a slightly higher refractive index $n$ for shorter wavelengths, so violet and blue light slow down and bend **more** than red light."
              ],
              "example": "Light with vacuum wavelength $\\lambda_0 = 600\\text{ nm}$ entering glass ($n = 1.50$) slows to $v = (3.0 \\times 10^8)/1.50 =$ **`2.0 × 10⁸ m/s`** and shortens to $\\lambda_{\\text{med}} = 600 / 1.50 =$ **`400 nm`**, while its frequency remains locked.",
              "problem": "Light of vacuum wavelength **$\\lambda_0 = 600\\text{ nm}$** enters glass ($n = 1.50$). Find its speed and wavelength inside glass—and state what happens to its frequency.",
              "answer": "**$2.0 \\times 10^8\\text{ m/s}$**, **$\\lambda = 400\\text{ nm}$**; **frequency stays unchanged**.",
              "walkthrough": "We are given vacuum wavelength $\\lambda_0 = 600\\text{ nm}$, vacuum light speed $c = 3.0 \\times 10^8\\text{ m/s}$, and the refractive index of glass $n = 1.50$. By definition of refractive index, $n = \\dfrac{c}{v} = \\dfrac{\\lambda_0}{\\lambda_{\\text{med}}}$, which rearranges to $v = \\dfrac{c}{n}$ and $\\lambda_{\\text{med}} = \\dfrac{\\lambda_0}{n}$. First compute the speed inside glass: $v = \\dfrac{3.0 \\times 10^8\\text{ m/s}}{1.50}$. Since $3.0 / 1.50 = 2.0$, we get $v = \\mathbf{2.0 \\times 10^8\\text{ m/s}}$. Next compute the shortened wavelength inside glass: $\\lambda_{\\text{med}} = \\dfrac{600\\text{ nm}}{1.50} = \\mathbf{400\\text{ nm}}$. Finally, because both speed and wavelength shrink by the exact same factor $1.50$, their ratio $f = v / \\lambda_{\\text{med}}$ stays **completely unchanged** when crossing from air into glass."
            },
            {
              "label": "Sound Intensity (Fixed from Physics Notes Page 04!)",
              "eq": "I = \\frac{P}{A} = \\frac{P}{4\\pi r^2}",
              "vars": [
                [
                  "$I$",
                  "sound intensity—acoustic power passing through each square meter of surface, in watts per square meter ($\\text{W/m}^2$)"
                ],
                [
                  "$P$",
                  "total sound power emitted by the source, in watts (W)"
                ],
                [
                  "$A$",
                  "surface area over which the sound spreads in $\\text{m}^2$ (for an open point source radiating equally in all directions, a sphere of area $A = 4\\pi r^2$)"
                ],
                [
                  "$r$",
                  "straight-line distance from the sound source to the listener, in meters (m)"
                ]
              ],
              "steps": [
                "Confirm that emitted power $P$ is in watts (W) and distance $r$ is in meters (m).",
                "Compute the spherical surface area $A = 4\\pi r^2$ (use a hemisphere $2\\pi r^2$ only if the problem specifies a source sitting on a perfectly reflective flat ground).",
                "Divide acoustic power $P$ by area $A$ to obtain sound intensity $I$ in $\\text{W/m}^2$."
              ],
              "variations": [
                "**Inverse-square distance scaling:** Because area grows as $r^2$, doubling your distance from a point speaker cuts sound intensity to one-quarter ($I_2 / I_1 = (r_1 / r_2)^2$).",
                "**Finding total source power from measured intensity:** Rearrange to $P = I \\times 4\\pi r^2$.",
                "**Errata reminder (Physics Notes Page 04):** Cross out the printed typo `Power / Time` in your notes—intensity is ALWAYS **Power divided by Area**."
              ],
              "example": "A point speaker emitting $P = 4\\pi\\text{ W}$ uniformly in all directions spreads its power over a sphere of area $A = 4\\pi(10^2) = 400\\pi\\text{ m}^2$ at $r = 10\\text{ m}$, giving $I = 4\\pi / (400\\pi) = 1/100 =$ **`0.01 W/m²`**.",
              "problem": "A point speaker radiates **$P = 4\\pi\\text{ W}$** uniformly in all directions. Find the sound intensity $I$ at distance **$r = 10\\text{ m}$**.",
              "answer": "**$0.01\\text{ W/m}^2$**.",
              "walkthrough": "We are given a point speaker emitting total acoustic power $P = 4\\pi\\text{ W}$ uniformly in all directions and asked for the sound intensity at distance $r = 10\\text{ m}$. Because sound radiates outward in expanding spheres around an open point source, the power spreads over the spherical surface area $A = 4\\pi r^2$. Substitute into $I = \\dfrac{P}{4\\pi r^2}$: $I = \\dfrac{4\\pi\\text{ W}}{4\\pi (10\\text{ m})^2}$. First cancel the common factor $4\\pi$ from numerator and denominator, and square the radius: $10^2 = 100\\text{ m}^2$. This leaves $I = \\dfrac{1}{100}\\text{ W/m}^2 = \\mathbf{0.01\\text{ W/m}^2}$."
            },
            {
              "label": "Decibel Sound Level ($\\beta$)",
              "eq": "\\beta = 10 \\log_{10}\\!\\left(\\frac{I}{I_0}\\right)",
              "vars": [
                [
                  "$\\beta$",
                  "sound intensity level measured in decibels (dB)"
                ],
                [
                  "$I$",
                  "sound intensity at the listener's location, which **must be converted to $\\text{W/m}^2$** before dividing"
                ],
                [
                  "$I_0$",
                  "standard human hearing threshold (quietest audible sound at $1\\text{ kHz}$): $1.0 \\times 10^{-12}\\text{ W/m}^2$"
                ]
              ],
              "steps": [
                "Check the intensity units **first**: whenever $I$ is given in $\\text{W/cm}^2$, multiply by **$10^4$** to convert to $\\text{W/m}^2$ because $1\\text{ m}^2 = 10{,}000\\text{ cm}^2$.",
                "Divide $I$ by the reference threshold $I_0 = 1.0 \\times 10^{-12}\\text{ W/m}^2$ to find the dimensionless intensity ratio.",
                "Take the base-10 logarithm (`log`, not `ln`) of that ratio and multiply by $10$ to get decibels."
              ],
              "variations": [
                "**Combining $N$ identical independent machines or speakers:** Their intensities add directly ($N \\cdot I$), which raises the decibel reading by **$+10\\log_{10}(N)\\text{ dB}$** (for example, $2$ identical engines add $+3.0\\text{ dB}$ and $10$ identical engines add $+10\\text{ dB}$).",
                "**Solving backward from decibels to intensity $I$:** Rearrange to $I = I_0 \\cdot 10^{\\beta / 10}$.",
                "**Adding two unequal decibel sources:** Convert each decibel reading back to $\\text{W/m}^2$, add $I_{\\text{tot}} = I_1 + I_2$, and convert the total back to decibels—never add dB numbers directly!"
              ],
              "example": "Given $I = 10^{-8}\\text{ W/cm}^2$, first multiply by $10^4$ to get $I = 10^{-4}\\text{ W/m}^2$. Dividing by $I_0 = 10^{-12}\\text{ W/m}^2$ gives $10^8$, whose base-10 log is $8$, so $\\beta = 10 \\times 8 =$ **`80 dB`**.",
              "trap": "Never plug $\\text{W/cm}^2$ straight into $I / I_0$! Because $I_0$ is in $\\text{W/m}^2$, you must multiply $\\text{W/cm}^2$ by $10^4$ first—skipping this makes your answer off by $40\\text{ dB}$!",
              "problem": "Convert sound intensity **$I = 10^{-8}\\text{ W/cm}^2$** into decibels ($\\beta$, reference $I_0 = 10^{-12}\\text{ W/m}^2$).",
              "answer": "**$80\\text{ dB}$**.",
              "walkthrough": "We are given sound intensity $I = 10^{-8}\\text{ W/cm}^2$ and reference threshold $I_0 = 10^{-12}\\text{ W/m}^2$. Before taking the ratio $I / I_0$, both intensities must share the exact same unit ($\\text{W/m}^2$). Since $1\\text{ m}^2 = (100\\text{ cm})^2 = 10^4\\text{ cm}^2$, multiply by $10^4\\text{ cm}^2/\\text{m}^2$: $I = 10^{-8} \\times 10^4 = 10^{-4}\\text{ W/m}^2$. Now compute the dimensionless ratio inside the logarithm: $\\dfrac{I}{I_0} = \\dfrac{10^{-4}}{10^{-12}} = 10^{-4 - (-12)} = 10^8$. Substitute into $\\beta = 10\\log_{10}(I/I_0)$: since $\\log_{10}(10^8) = 8$, we get $\\beta = 10 \\times 8 = \\mathbf{80\\text{ dB}}$."
            },
            {
              "label": "Sound Level Drop with Distance",
              "eq": "\\beta_2 - \\beta_1 = 20 \\log_{10}\\!\\left(\\frac{r_1}{r_2}\\right)",
              "vars": [
                [
                  "$\\beta_1, \\beta_2$",
                  "decibel sound levels measured at starting distance $r_1$ and new distance $r_2$, in decibels (dB)"
                ],
                [
                  "$r_1, r_2$",
                  "starting distance and new distance from the point sound source, in any matching length unit"
                ]
              ],
              "steps": [
                "Place the **starting** distance $r_1$ in the numerator and the **new** distance $r_2$ in the denominator.",
                "Take $\\log_{10}(r_1 / r_2)$ and multiply by **`20`** (the factor of $20$ comes from $10 \\times 2$ because spherical intensity falls as $1/r^2$, bringing the exponent $2$ out in front of the logarithm).",
                "Add the resulting decibel change (negative when walking farther away, positive when walking closer) to $\\beta_1$ to get $\\beta_2$."
              ],
              "variations": [
                "**Quick mental checkpoints:** Doubling your distance from a free-field source ($r_2 = 2 r_1$) drops sound by **$-6.0\\text{ dB}$**; moving **$10$ times farther** drops sound by exactly **$-20\\text{ dB}$**.",
                "**Finding a safe distance $r_2$ for a target decibel limit:** Rearrange to $r_2 = r_1 \\cdot 10^{(\\beta_1 - \\beta_2) / 20}$.",
                "**Moving closer ($r_2 < r_1$):** The ratio $r_1 / r_2$ exceeds $1$, so the logarithm is positive and the decibel level rises."
              ],
              "example": "A generator measures $\\beta_1 = 95\\text{ dB}$ at $r_1 = 5\\text{ m}$. Stepping back to $r_2 = 50\\text{ m}$ gives $r_1 / r_2 = 0.1$, $\\log_{10}(0.1) = -1$, and $\\beta_2 = 95 + 20(-1) =$ **`75 dB`**.",
              "problem": "A standby generator measures **$95\\text{ dB}$** at **$5\\text{ m}$**. Assuming free-field spherical spreading, what sound level is measured at **$50\\text{ m}$**?",
              "answer": "**$75\\text{ dB}$**.",
              "walkthrough": "We are given initial sound level $\\beta_1 = 95\\text{ dB}$ at distance $r_1 = 5\\text{ m}$ and want the new sound level $\\beta_2$ at distance $r_2 = 50\\text{ m}$ under free-field spherical spreading. Because sound intensity falls as $1/r^2$, the decibel change follows $\\beta_2 - \\beta_1 = 20\\log_{10}\\!\\left(\\dfrac{r_1}{r_2}\\right)$. First compute the distance ratio: $\\dfrac{r_1}{r_2} = \\dfrac{5\\text{ m}}{50\\text{ m}} = 0.10 = 10^{-1}$. Take the base-10 logarithm: $\\log_{10}(10^{-1}) = -1.0$. Multiply by $20$ to find the decibel drop: $\\beta_2 - \\beta_1 = 20(-1.0) = -20\\text{ dB}$. Finally add this drop to the starting level: $\\beta_2 = 95 - 20 = \\mathbf{75\\text{ dB}}$ (confirming the benchmark that moving $10\\times$ farther away always reduces sound by $20\\text{ dB}$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Standing Waves in Pipes, Doppler Shifts & Single-Slit Diffraction",
          "body": "When sound waves bounce repeatedly inside a narrow tube—or when light waves squeeze past the edges of a tiny slit—overlapping waves reinforce each other in some spots and cancel in others (**interference**). Inside pipes and guitar strings, that overlap locks in pure resonant notes (**standing waves**); for moving sirens, compressed or stretched wave crests shift pitch (**Doppler effect**); and through a single narrow slit, light spreads into a wide central bright band flanked by dark fringes.",
          "formulas": [
            {
              "label": "Closed-Open Pipe Standing Waves (One End Closed, One Open)",
              "eq": "f_1 = \\frac{v}{4L}, \\quad f_n = n f_1 \\quad (n = 1, 3, 5, \\dots)",
              "vars": [
                [
                  "$f_1$",
                  "fundamental (lowest resonant) frequency of the pipe, in hertz (Hz)"
                ],
                [
                  "$v$",
                  "speed of sound in the air inside the pipe (about $340\\text{ m/s}$ at room temperature)"
                ],
                [
                  "$L$",
                  "length of the vibrating air column inside the pipe, in **meters** (m)"
                ],
                [
                  "$n$",
                  "harmonic integer: **odd integers only** ($1, 3, 5, \\dots$), because the closed bottom forces a displacement node while the open top forces an antinode"
                ]
              ],
              "steps": [
                "Confirm the pipe boundary conditions: **one end closed and one end open** fits one quarter-wavelength at resonance ($L = \\lambda_1 / 4$), which puts **$4L$** in the denominator.",
                "Substitute sound speed $v$ (in $\\text{m/s}$) and pipe length $L$ (in m) into $f_1 = v / (4L)$ to find the fundamental frequency.",
                "To find higher resonant frequencies (overtones), multiply $f_1$ by **odd numbers only**: the first overtone is the $3\\text{rd}$ harmonic ($3 f_1$), the second overtone is the $5\\text{th}$ harmonic ($5 f_1$), and so on."
              ],
              "variations": [
                "**Contrast with an open-open pipe or vibrating string:** When both ends match (both open or both clamped), the denominator changes from $4L$ to **$2L$** ($f_1 = v / (2L)$) and **all** integer harmonics ($n = 1, 2, 3, \\dots$) are allowed.",
                "**Changing pipe length ($L$):** Because $f_1$ is inversely proportional to $L$, doubling the pipe length cuts the fundamental pitch cleanly in **half**.",
                "**Fundamental wavelength:** A closed-open pipe resonates at $\\lambda_1 = 4L$, whereas an open-open pipe resonates at $\\lambda_1 = 2L$."
              ],
              "example": "For a closed-open pipe of length $L = 0.85\\text{ m}$ at $v = 340\\text{ m/s}$, the denominator is $4 \\times 0.85 = 3.40\\text{ m}$, giving fundamental $f_1 = 340 / 3.40 =$ **`100 Hz`** and next resonant harmonic $f_3 = 3(100) =$ **`300 Hz`**.",
              "trap": "A closed-open pipe can **never** produce even harmonics ($2 f_1, 4 f_1$ are physically impossible!). Also watch carefully that you do not use $2L$ when one end is closed.",
              "problem": "A pipe closed at one end and open at the other has length **$L = 0.85\\text{ m}$** ($v = 340\\text{ m/s}$). Find its fundamental frequency $f_1$ and its next resonant harmonic.",
              "answer": "**$f_1 = 100\\text{ Hz}$**; next harmonic is **$300\\text{ Hz}$** (odd harmonics only).",
              "walkthrough": "We are given a pipe closed at one end and open at the other with length $L = 0.85\\text{ m}$ and sound speed $v = 340\\text{ m/s}$. Because the closed end holds a displacement node and the open end holds an antinode, the longest standing wave that fits is one quarter-wavelength ($L = \\lambda_1 / 4$), giving the fundamental formula $f_1 = \\dfrac{v}{4L}$. First compute the denominator: $4L = 4(0.85\\text{ m}) = 3.40\\text{ m}$. Now divide sound speed by $4L$: $f_1 = \\dfrac{340\\text{ m/s}}{3.40\\text{ m}} = \\mathbf{100\\text{ Hz}}$. Because closed-open pipes support only **odd** integer multiples ($n = 1, 3, 5, \\dots$), the very next resonant harmonic is $n = 3$: $f_3 = 3 f_1 = 3(100\\text{ Hz}) = \\mathbf{300\\text{ Hz}}$."
            },
            {
              "label": "Open-Open Pipe & Vibrating String Standing Waves",
              "eq": "f_n = n \\frac{v}{2 L} \\quad (n = 1, 2, 3, \\dots), \\qquad v_{\\text{string}} = \\sqrt{\\frac{T_s}{\\mu}}",
              "vars": [
                [
                  "$f_n$",
                  "resonant frequency of the $n\\text{-th}$ harmonic in hertz (Hz); **every** positive integer harmonic ($n = 1, 2, 3, \\dots$) is allowed"
                ],
                [
                  "$L$",
                  "length of the open-open air pipe or stretched vibrating string, in meters (m)"
                ],
                [
                  "$T_s, \\mu$",
                  "string tension force in newtons (N) and linear mass density $\\mu = m / L$ in kilograms per meter ($\\text{kg/m}$)"
                ]
              ],
              "steps": [
                "Confirm that both ends have matching boundary conditions (both ends open in an organ pipe, or both ends pinned fixed on a guitar string), which puts **$2L$** in the denominator.",
                "For a stretched string, find the wave speed first using $v_{\\text{string}} = \\sqrt{T_s / \\mu}$; for an air pipe, use the given speed of sound $v$.",
                "Compute the fundamental $f_1 = v / (2L)$, then multiply by the requested harmonic number $n$ (remembering that the $1\\text{st}$ overtone is the $2\\text{nd}$ harmonic, $n = 2$)."
              ],
              "variations": [
                "**Node-to-node spacing:** Adjacent nodes (quiet points) sit exactly half a wavelength ($\\lambda / 2$) apart—not a full wavelength $\\lambda$; node-to-antinode spacing is $\\lambda / 4$.",
                "**Comparing open-open and closed-open fundamentals:** For the exact same pipe length $L$, an open-open pipe sounds one octave higher—**twice** the fundamental frequency of a closed-open pipe ($v/(2L)$ versus $v/(4L)$)."
              ],
              "example": "An open-open organ pipe of length $L = 1.20\\text{ m}$ at $v = 348\\text{ m/s}$ has $2L = 2.40\\text{ m}$, giving $f_1 = 348 / 2.40 = 145\\text{ Hz}$ and third harmonic $f_3 = 3 \\times 145 =$ **`435 Hz`**.",
              "trap": "Never mix up $2L$ (open-open pipe or fixed string, all harmonics $n = 1, 2, 3, \\dots$) with $4L$ (closed-open pipe, odd harmonics only)!",
              "problem": "An organ pipe open at both ends is **$1.20\\text{ m}$** long in air ($v = 348\\text{ m/s}$). Find its **$3\\text{rd}$ harmonic** frequency.",
              "answer": "**$435\\text{ Hz}$**.",
              "walkthrough": "We are given an organ pipe **open at both ends** with length $L = 1.20\\text{ m}$ and sound speed $v = 348\\text{ m/s}$, and we want its $3\\text{rd}$ harmonic ($n = 3$). Because both ends are open (antinodes at both ends), half a wavelength fits into the fundamental mode ($L = \\lambda_1 / 2$), so every harmonic follows $f_n = n \\dfrac{v}{2L}$. First compute the denominator: $2L = 2(1.20\\text{ m}) = 2.40\\text{ m}$. Next find the fundamental frequency ($n = 1$): $f_1 = \\dfrac{348\\text{ m/s}}{2.40\\text{ m}} = 145\\text{ Hz}$. Finally multiply by $n = 3$ to get the third harmonic: $f_3 = 3 \\times 145\\text{ Hz} = \\mathbf{435\\text{ Hz}}$."
            },
            {
              "label": "Doppler Effect & Beat Frequency",
              "eq": "f' = f \\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right), \\qquad f_{\\text{beat}} = |f_1 - f_2|",
              "vars": [
                [
                  "$f, f'$",
                  "true frequency emitted by the source and shifted frequency heard by the observer, in hertz (Hz)"
                ],
                [
                  "$v$",
                  "speed of sound through the still air medium, in $\\text{m/s}$"
                ],
                [
                  "$v_o, v_s$",
                  "speeds of the observer ($v_o$) and source ($v_s$) relative to air, in $\\text{m/s}$; use the top signs ($+$ on top, $-$ on bottom) for motion **toward**, and bottom signs ($-$ on top, $+$ on bottom) for motion **away**"
                ],
                [
                  "$f_{\\text{beat}}$",
                  "pulsing beat frequency heard when two slightly different tones $f_1$ and $f_2$ overlap, in hertz (Hz)"
                ]
              ],
              "steps": [
                "Use physical intuition to pick the signs instead of guessing: motion **toward** each other squeezes wave crests closer together and **raises** the heard pitch (make the numerator bigger with $+v_o$, or the denominator smaller with $-v_s$); motion **away** stretches waves and **lowers** the pitch.",
                "Set $v_o = 0$ if the listener stands still, or $v_s = 0$ if the sound source stands still.",
                "For beat problems, compute $|f_1 - f_2|$, remembering that a single beat count alone leaves two possible unknown pitches: $f_1 + f_{\\text{beat}}$ and $f_1 - f_{\\text{beat}}$."
              ],
              "variations": [
                "**Why moving source and moving observer differ slightly:** At the same speed $u$, an approaching source multiplies frequency by $\\dfrac{v}{v - u}$, which is slightly higher than an approaching observer's factor $\\dfrac{v + u}{v}$ because sound travels relative to the air.",
                "**Supersonic Mach cone:** When a jet exceeds the speed of sound ($v_s > v$), overlapping shock waves form a cone whose half-angle satisfies $\\sin\\theta = v / v_s = 1 / \\text{Mach}$."
              ],
              "example": "A $510\\text{ Hz}$ horn moving toward a still worker at $v_s = 34\\text{ m/s}$ ($v = 340\\text{ m/s}$) shrinks the denominator to $340 - 34 = 306\\text{ m/s}$, giving $f' = 510(340 / 306) = 566.67\\text{ Hz}$, or **`566.7 Hz`**.",
              "trap": "Hearing $4\\text{ beats/s}$ against a $440\\text{ Hz}$ reference fork does NOT tell you whether the string is at $436\\text{ Hz}$ or $444\\text{ Hz}$ until you tighten the string slightly and see whether the beat rate goes up or down!",
              "problem": "A train horn emits **$510\\text{ Hz}$** while approaching a stationary worker at **$34\\text{ m/s}$** ($v_{\\text{sound}} = 340\\text{ m/s}$). What frequency does the worker hear?",
              "answer": "**$566.7\\text{ Hz}$** (approximately **$567\\text{ Hz}$**).",
              "walkthrough": "We are given emitted frequency $f = 510\\text{ Hz}$, speed of sound $v = 340\\text{ m/s}$, a stationary observer ($v_o = 0$), and a train source moving **toward** the worker at $v_s = 34\\text{ m/s}$. Because the source approaches the listener, wave crests bunch closer together and the heard pitch must be **higher** than $510\\text{ Hz}$—so we subtract $v_s$ in the denominator: $f' = f \\left(\\dfrac{v}{v - v_s}\\right)$. Substitute the values: $f' = 510\\text{ Hz} \\times \\dfrac{340}{340 - 34}$. Compute the denominator first: $340 - 34 = 306\\text{ m/s}$. Then divide the speed ratio: $\\dfrac{340}{306} = \\dfrac{10}{9} \\approx 1.1111$. Finally multiply by the source frequency: $f' = 510 \\times 1.1111 = \\mathbf{566.7\\text{ Hz}}$ (higher than $510\\text{ Hz}$, as expected for an approaching horn)."
            },
            {
              "label": "Single-Slit Diffraction Central Maximum (Full Angular Width)",
              "eq": "2\\theta = \\frac{2\\lambda}{a}",
              "vars": [
                [
                  "$2\\theta$",
                  "**full** angular width of the bright central diffraction band, measured from the first dark fringe on one side to the first dark fringe on the opposite side, in **radians** (rad)"
                ],
                [
                  "$\\theta$",
                  "**half**-angular width from dead center to the first dark fringe ($\\theta \\approx \\lambda / a$, in radians)"
                ],
                [
                  "$\\lambda$",
                  "wavelength of the light in **meters** (convert nanometers by multiplying by $10^{-9}$)"
                ],
                [
                  "$a$",
                  "opening width of the single slit in **meters** (convert millimeters by multiplying by $10^{-3}$)"
                ]
              ],
              "steps": [
                "Convert BOTH wavelength $\\lambda$ ($\\text{nm} \\times 10^{-9}$) and slit width $a$ ($\\text{mm} \\times 10^{-3}$) into **meters** so meters cancel cleanly.",
                "Read carefully whether the question asks for the **full angular width** ($2\\theta = 2\\lambda / a$) or only the center-to-first-dark **half-width** ($\\theta = \\lambda / a$).",
                "Compute $2\\lambda / a$; under the small-angle approximation ($\\sin\\theta \\approx \\theta$), the ratio comes out directly in **radians**."
              ],
              "variations": [
                "**Linear width ($W$) on a screen at distance $L$:** Multiply the full angular width (in radians) by screen distance $L$: $W = L (2\\theta) = 2\\lambda L / a$.",
                "**Dark fringe positions:** Single-slit destructive interference occurs at $a \\sin\\theta_m = m \\lambda$ for $m = \\pm 1, \\pm 2, \\dots$—notice that $m\\lambda$ marks **dark** minima for a single slit, opposite to a double slit!",
                "**Narrower slit creates a wider spread:** Because $a$ sits in the denominator, squeezing the slit narrower makes the central bright band spread **wider**."
              ],
              "example": "With $\\lambda = 600\\text{ nm} = 6.0 \\times 10^{-7}\\text{ m}$ and slit width $a = 0.10\\text{ mm} = 1.0 \\times 10^{-4}\\text{ m}$, the numerator is $2\\lambda = 1.2 \\times 10^{-6}\\text{ m}$, so dividing by $1.0 \\times 10^{-4}\\text{ m}$ gives **`0.012 rad`**.",
              "trap": "Watch the half-width trap! Computing $\\lambda / a = 0.006\\text{ rad}$ gives ONLY the **half-width** from the center line to one dark edge—you must double it to get the **full** central maximum width ($2\\theta = 0.012\\text{ rad}$)!",
              "problem": "Light of **$\\lambda = 600\\text{ nm}$** passes through a single slit of width **$a = 0.10\\text{ mm}$**. Find the full angular width ($2\\theta$) of the central bright maximum.",
              "answer": "**$0.012\\text{ rad}$**.",
              "walkthrough": "We are given light wavelength $\\lambda = 600\\text{ nm}$ and single-slit opening width $a = 0.10\\text{ mm}$, and we want the **full** angular width ($2\\theta$) of the bright central maximum. First convert both lengths into meters: $\\lambda = 600 \\times 10^{-9}\\text{ m} = 6.0 \\times 10^{-7}\\text{ m}$, and $a = 0.10 \\times 10^{-3}\\text{ m} = 1.0 \\times 10^{-4}\\text{ m}$. The first dark fringe sits at half-angle $\\theta \\approx \\dfrac{\\lambda}{a}$ on each side of center, so the full width from dark fringe to dark fringe is $2\\theta = \\dfrac{2\\lambda}{a}$. Substitute the values: $2\\theta = \\dfrac{2(6.0 \\times 10^{-7}\\text{ m})}{1.0 \\times 10^{-4}\\text{ m}}$. Multiply the numerator first ($1.2 \\times 10^{-6}$), then divide powers of $10$: $1.2 \\times 10^{-6 - (-4)} = 1.2 \\times 10^{-2} = \\mathbf{0.012\\text{ rad}}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Total Internal Reflection (Fiber Optics), Photons & Illumination",
          "body": "When light inside an optically denser medium (higher refractive index $n_1$, such as a glass fiber core) strikes a boundary with a less dense material (lower $n_2$, such as cladding or air) at a steep enough angle, it cannot escape and reflects **100% back inside**—this is **total internal reflection (TIR)**, the foundation of fiber-optic communications. At the quantum scale, light also delivers energy in discrete packets called **photons**. Finally, for workplace lighting design, the brightness landing on a flat workbench weakens both with the square of slant distance and with the cosine of the tilt angle.",
          "formulas": [
            {
              "label": "Critical Angle for Total Internal Reflection (TIR)",
              "eq": "\\sin\\theta_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2)",
              "vars": [
                [
                  "$\\theta_c$",
                  "critical angle measured from the perpendicular normal line to the boundary, in degrees"
                ],
                [
                  "$n_1$",
                  "refractive index of the optically **denser** starting medium (for example, glass fiber core or water)"
                ],
                [
                  "$n_2$",
                  "refractive index of the optically **less dense** surrounding medium (for example, fiber cladding or air with $n_2 = 1.00$)"
                ]
              ],
              "diagram": {
                "id": "phys-snell-tir",
                "caption": "Light passing from a denser medium into a less dense medium bends away from the normal until the incident angle exceeds the critical angle, where the entire beam undergoes total internal reflection."
              },
              "steps": [
                "Confirm that light is attempting to travel from a **higher** index $n_1$ into a **lower** index $n_2$ (total internal reflection can never happen going from air into glass).",
                "Place the **smaller** index $n_2$ in the numerator and the **larger** index $n_1$ in the denominator so the ratio stays strictly below $1$.",
                "Take the inverse sine ($\\arcsin$) in degree mode to find the critical angle $\\theta_c$."
              ],
              "variations": [
                "**Glass-to-air boundary ($n_2 = 1.00$):** The formula simplifies immediately to $\\sin\\theta_c = 1 / n_1$.",
                "**Condition for Total Internal Reflection (TIR) to occur:** The incoming ray's angle $\\theta_i$ (measured from the normal) must be **strictly larger** than $\\theta_c$ ($\\theta_i > \\theta_c$).",
                "**Fiber-optic Numerical Aperture (NA):** The light-gathering cone of a step-index optical fiber is characterized by $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$."
              ],
              "example": "For an optical fiber with core $n_1 = 1.60$ and cladding $n_2 = 1.20$, dividing gives $\\sin\\theta_c = 1.20 / 1.60 = 0.75$, and $\\arcsin(0.75) =$ **`48.59°`**.",
              "trap": "If your calculator displays a Math Error on $\\arcsin$, you put the larger index on top! Remember that $\\sin\\theta_c$ must be less than $1$, so the smaller index $n_2$ ALWAYS goes in the numerator.",
              "problem": "An optical fiber has core index **$n_1 = 1.60$** and cladding index **$n_2 = 1.20$**. Compute the critical angle $\\theta_c$ for total internal reflection.",
              "answer": "**$48.59^\\circ$**.",
              "walkthrough": "Light travels inside the optically denser glass core ($n_1 = 1.60$) toward the less dense cladding ($n_2 = 1.20$). Because $n_1 > n_2$, total internal reflection (TIR) is possible. At the critical angle $\\theta_c$, the refracted ray skims right along the boundary at $\\theta_2 = 90^\\circ$ ($\\sin 90^\\circ = 1$), so Snell's Law simplifies to $\\sin\\theta_c = \\dfrac{n_2}{n_1}$. Substitute the indices: $\\sin\\theta_c = \\dfrac{1.20}{1.60}$. Simplify the fraction first: $1.20 / 1.60 = 3/4 = 0.75$. Take the inverse sine in degree mode: $\\theta_c = \\arcsin(0.75) = \\mathbf{48.59^\\circ}$. Any light ray hitting the core–cladding wall steeper than $48.59^\\circ$ from the normal reflects $100\\%$ back inside the fiber."
            },
            {
              "label": "Photon Energy (Light Packets)",
              "eq": "E_{\\text{photon}} = h f = \\frac{h c}{\\lambda}",
              "vars": [
                [
                  "$E_{\\text{photon}}$",
                  "energy carried by one individual light packet (photon), in joules (J)"
                ],
                [
                  "$h$",
                  "Planck's constant: $6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$"
                ],
                [
                  "$f$",
                  "frequency of the electromagnetic wave in hertz (Hz)"
                ],
                [
                  "$c$",
                  "speed of light in vacuum: $3.0 \\times 10^8\\text{ m/s}$"
                ],
                [
                  "$\\lambda$",
                  "wavelength of the light strictly in **meters** (convert nanometers by multiplying by $10^{-9}$)"
                ]
              ],
              "steps": [
                "If frequency $f$ is given, compute $E = h f$; if wavelength $\\lambda$ is given, convert it to **meters** first and use $E = h c / \\lambda$.",
                "Multiply $h \\times c$ first ($1.9878 \\times 10^{-25}\\text{ J}\\cdot\\text{m}$), then divide by $\\lambda$ in meters to get energy in joules.",
                "If the problem asks for electron-volts ($\\text{eV}$), divide your joule result by $1.602 \\times 10^{-19}\\text{ J/eV}$."
              ],
              "variations": [
                "**Color energy ranking:** Shorter wavelength (violet, blue, ultraviolet) means **higher** frequency and **more** energy per photon; longer wavelength (red, infrared) carries less energy per photon.",
                "**Photoelectric effect:** A photon ejects an electron from a metal plate only if $E_{\\text{photon}}$ exceeds the metal's work function $\\phi$, leaving maximum electron kinetic energy $KE_{\\max} = h f - \\phi$.",
                "**Fast electron-volt shortcut:** When wavelength is in nanometers, $E(\\text{eV}) \\approx 1{,}240 / \\lambda(\\text{nm})$."
              ],
              "example": "For one green photon of $\\lambda = 500\\text{ nm} = 5.0 \\times 10^{-7}\\text{ m}$, the numerator $hc$ is $1.9878 \\times 10^{-25}\\text{ J}\\cdot\\text{m}$, and dividing by $5.0 \\times 10^{-7}\\text{ m}$ yields $3.976 \\times 10^{-19}\\text{ J}$, or **`3.98 × 10⁻¹⁹ J`**.",
              "problem": "Compute the energy of a single green photon with wavelength **$\\lambda = 500\\text{ nm}$** ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$).",
              "answer": "**$3.98 \\times 10^{-19}\\text{ J}$**.",
              "walkthrough": "We are given wavelength $\\lambda = 500\\text{ nm}$, Planck's constant $h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, and the vacuum speed of light $c = 3.0 \\times 10^8\\text{ m/s}$. First convert nanometers into meters so length units cancel cleanly: $\\lambda = 500 \\times 10^{-9}\\text{ m} = 5.0 \\times 10^{-7}\\text{ m}$. Substitute into the photon energy formula $E_{\\text{photon}} = \\dfrac{hc}{\\lambda}$: $E = \\dfrac{(6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s})(3.0 \\times 10^8\\text{ m/s})}{5.0 \\times 10^{-7}\\text{ m}}$. Multiply the numerator first: $6.626 \\times 3.0 = 19.878$, and $10^{-34} \\times 10^8 = 10^{-26}$, giving $1.9878 \\times 10^{-25}\\text{ J}\\cdot\\text{m}$. Now divide by $5.0 \\times 10^{-7}\\text{ m}$: $\\dfrac{1.9878}{5.0} = 0.39756$ and $10^{-25 - (-7)} = 10^{-18}$, so $E = 0.39756 \\times 10^{-18} = \\mathbf{3.98 \\times 10^{-19}\\text{ J}}$."
            },
            {
              "label": "Horizontal Surface Illuminance (Fixed from Physics Notes Page 05!)",
              "eq": "E = \\frac{I}{s^2}\\cos\\theta = \\frac{I}{h^2}\\cos^3\\theta",
              "vars": [
                [
                  "$E$",
                  "horizontal illuminance—light flux landing per square meter of workbench, in **lux** ($\\text{lx} = \\text{lm/m}^2$)"
                ],
                [
                  "$I$",
                  "luminous intensity of the lamp in **candelas** (cd)—this fixes the `1` printing typo on Physics Notes Page 05"
                ],
                [
                  "$s$",
                  "diagonal slant distance from the lamp to the illuminated point in meters ($s = \\sqrt{h^2 + d^2} = h / \\cos\\theta$)"
                ],
                [
                  "$h$",
                  "vertical mounting height of the lamp straight above the horizontal surface, in meters (m)"
                ],
                [
                  "$\\theta$",
                  "tilt angle between the incoming light ray and the vertical normal line, in degrees"
                ]
              ],
              "steps": [
                "Sketch the right triangle formed by mounting height $h$, horizontal offset $d$, and diagonal slant distance $s = \\sqrt{h^2 + d^2}$.",
                "Determine $\\cos\\theta = h / s$ (or use the given off-vertical angle $\\theta$ directly).",
                "Choose the matching form: use $E = (I / s^2)\\cos\\theta$ when slant distance $s$ is known, or use the cosine-cubed law $E = (I / h^2)\\cos^3\\theta$ when vertical height $h$ and angle $\\theta$ are given."
              ],
              "variations": [
                "**Directly underneath the lamp ($\\theta = 0^\\circ$, $\\cos 0^\\circ = 1$):** The formula reduces to the simple inverse-square law $E = I / h^2$.",
                "**Multiple lamps lighting one workbench point:** Compute each lamp's horizontal illuminance ($E_1, E_2$) separately and add them directly ($E_{\\text{tot}} = E_1 + E_2$).",
                "**English units (foot-candles):** Keeping $I$ in candelas and measuring $h$ or $s$ in feet yields illuminance directly in **foot-candles (fc)**."
              ],
              "example": "A $400\\text{ cd}$ lamp mounted $h = 2.0\\text{ m}$ above a bench lights a point at $\\theta = 60^\\circ$ ($\\cos 60^\\circ = 0.50$). Using the cosine-cubed form gives $E = (400 / 2.0^2)(0.50^3) = 100 \\times 0.125 =$ **`12.5 lx`**.",
              "trap": "Physics Notes Page 05 mistakenly printed the number `1` instead of capital **$I$** in the numerator—always put luminous intensity $I$ (in candelas) on top!",
              "problem": "A **$400\\text{ cd}$** point lamp hangs **$h = 2.0\\text{ m}$** above a bench and illuminates a point at $\\theta = 60^\\circ$ off vertical. Compute horizontal illuminance $E$.",
              "answer": "**$12.5\\text{ lx}$**.",
              "walkthrough": "We are given a point lamp with luminous intensity $I = 400\\text{ cd}$ mounted at vertical height $h = 2.0\\text{ m}$ above a horizontal bench, illuminating a spot at tilt angle $\\theta = 60^\\circ$ off vertical. Because vertical height $h$ and angle $\\theta$ are given directly, the cosine-cubed form $E = \\dfrac{I}{h^2}\\cos^3\\theta$ is the cleanest route (note that slant distance $s = h/\\cos\\theta = 2.0 / 0.50 = 4.0\\text{ m}$ gives the identical result). Compute each factor step by step: first $\\dfrac{I}{h^2} = \\dfrac{400\\text{ cd}}{(2.0\\text{ m})^2} = \\dfrac{400}{4.0} = 100\\text{ lx}$ (the brightness directly underneath the lamp). Next evaluate $\\cos 60^\\circ = 0.50$ and cube it: $(0.50)^3 = 0.50 \\times 0.50 \\times 0.50 = 0.125$. Finally multiply: $E = 100 \\times 0.125 = \\mathbf{12.5\\text{ lx}}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Modern Physics: Photoelectric Effect, de Broglie Waves & Special Relativity",
          "body": "At the atomic scale and near the speed of light ($c = 3.0 \\times 10^8\\text{ m/s}$), everyday Newtonian rules give way to three landmark equations: light knocks electrons out of metal as discrete energy packets (**photoelectric effect**), moving particles behave like waves (**de Broglie wavelength**), and extreme speeds stretch time, shrink lengths, and link mass directly to energy (**special relativity**).",
          "formulas": [
            {
              "label": "Photoelectric Effect ($hf = \\phi + KE_{\\max}$)",
              "eq": "\\begin{aligned} h f &= \\phi + KE_{\\max} \\\\ f_0 &= \\frac{\\phi}{h}, \\quad KE_{\\max} = e V_s \\end{aligned}",
              "vars": [
                [
                  "$h f$",
                  "energy of one incoming light photon ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ times frequency $f$ in Hz)"
                ],
                [
                  "$\\phi$",
                  "**work function**, the minimum escape energy needed to pry an electron loose from the metal surface (often in electron-volts, $1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$)"
                ],
                [
                  "$KE_{\\max}, V_s$",
                  "maximum kinetic energy of the ejected electron and the **stopping potential** $V_s$ in volts ($KE_{\\max}$ in $\\text{eV}$ numerically equals $V_s$ in volts!)"
                ]
              ],
              "steps": [
                "Convert photon energy $hf$ and work function $\\phi$ into the **same unit**—either both in joules (J) or both in electron-volts (eV).",
                "Check threshold: if $hf < \\phi$, **zero electrons** escape regardless of how bright the lamp shines! If $hf \\ge \\phi$, subtract $KE_{\\max} = hf - \\phi$.",
                "Dividing $KE_{\\max}$ (in eV) by $1\\text{ electron charge}$ immediately gives the stopping potential $V_s$ in volts."
              ],
              "variations": [
                "**Brightness versus frequency:** Raising light **frequency** (shorter wavelength) raises each electron's maximum kinetic energy $KE_{\\max}$; raising light **intensity** (brightness) only ejects **more electrons per second** (higher photocurrent), NOT faster ones."
              ],
              "example": "Shining $f = 1.0 \\times 10^{15}\\text{ Hz}$ ultraviolet light onto sodium ($\\phi = 2.28\\text{ eV}$) delivers $hf = 6.626 \\times 10^{-19}\\text{ J} = 4.136\\text{ eV}$, ejecting electrons with $KE_{\\max} = 4.136 - 2.28 =$ **`1.86 eV`** (stopping potential **`1.86 V`**). Threshold frequency is $f_0 =$ **`5.51 × 10¹⁴ Hz`**.",
              "trap": "Never subtract joules directly from electron-volts! Divide joules by $1.602 \\times 10^{-19}\\text{ J/eV}$ first so both terms are in $\\text{eV}$.",
              "problem": "Light of frequency **$f = 1.0 \\times 10^{15}\\text{ Hz}$** hits a sodium plate (**$\\phi = 2.28\\text{ eV}$**). Compute the photon energy in eV, threshold frequency $f_0$, maximum electron kinetic energy $KE_{\\max}$, and stopping potential $V_s$.",
              "answer": "**$hf = 4.14\\text{ eV}$**, **$f_0 = 5.51 \\times 10^{14}\\text{ Hz}$**, **$KE_{\\max} = 1.86\\text{ eV}$**, and **$V_s = 1.86\\text{ V}$**.",
              "walkthrough": "We are given light frequency $f = 1.0 \\times 10^{15}\\text{ Hz}$, work function $\\phi = 2.28\\text{ eV}$, Planck's constant $h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$, and electron charge $e = 1.602 \\times 10^{-19}\\text{ C}$. Step 1 (Photon energy): $hf = (6.626 \\times 10^{-34})(1.0 \\times 10^{15}) = 6.626 \\times 10^{-19}\\text{ J}$. Divide by $1.602 \\times 10^{-19}\\text{ J/eV}$ to convert to electron-volts: $4.136\\text{ eV}$ (rounds to $4.14\\text{ eV}$). Step 2 (Threshold frequency): convert $\\phi$ to joules ($2.28 \\times 1.602 \\times 10^{-19} = 3.6526 \\times 10^{-19}\\text{ J}$), then divide by $h$: $f_0 = 3.6526 \\times 10^{-19} / 6.626 \\times 10^{-34} = 5.512 \\times 10^{14}\\text{ Hz}$. Step 3 (Kinetic energy & stopping voltage): $KE_{\\max} = 4.136 - 2.28 = 1.856\\text{ eV}$ (about $1.86\\text{ eV}$), which numerically equals the stopping potential **$V_s = 1.86\\text{ V}$**."
            },
            {
              "label": "de Broglie Matter-Wave Wavelength ($\\lambda = h / mv$)",
              "eq": "\\lambda = \\frac{h}{p} = \\frac{h}{m v}",
              "vars": [
                [
                  "$\\lambda$",
                  "matter wavelength of a moving particle, in meters ($\\text{m}$)"
                ],
                [
                  "$h$",
                  "Planck's constant, $6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$"
                ],
                [
                  "$m, v, p$",
                  "particle mass in kilograms (electron $m_e = 9.11 \\times 10^{-31}\\text{ kg}$), speed in $\\text{m/s}$, and linear momentum $p = m v$ ($\\text{kg}\\cdot\\text{m/s}$)"
                ]
              ],
              "steps": [
                "Convert mass to **kilograms** and velocity to **meters per second** so momentum $p = m v$ lands cleanly in $\\text{kg}\\cdot\\text{m/s}$.",
                "Divide Planck's constant $h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$ by $p = m v$ to get $\\lambda$ in meters (multiply by $10^9$ to express in nanometers)."
              ],
              "variations": [
                "**Why baseballs do not diffract:** Because $h$ is astronomically tiny ($10^{-34}$), macroscopic objects have negligibly tiny wavelengths, whereas lightweight electrons have wavelengths matching crystal atom spacings—enabling **electron microscopes**!"
              ],
              "example": "An electron ($m = 9.11 \\times 10^{-31}\\text{ kg}$) moving at $v = 2.0 \\times 10^6\\text{ m/s}$ has momentum $1.822 \\times 10^{-24}\\text{ kg}\\cdot\\text{m/s}$ and de Broglie wavelength $\\lambda = (6.626 \\times 10^{-34}) / (1.822 \\times 10^{-24}) =$ **`0.364 nm`** (comparable to X-rays!).",
              "trap": "Always plug mass in **kilograms**, not grams, and keep track of negative exponents carefully when dividing $10^{-34}$ by $10^{-24}$ (result: $10^{-10}\\text{ m}$).",
              "problem": "Find the de Broglie wavelength (in meters and nanometers) of an electron (**$m = 9.11 \\times 10^{-31}\\text{ kg}$**) moving at **$v = 2.0 \\times 10^6\\text{ m/s}$** ($h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$).",
              "answer": "**$3.64 \\times 10^{-10}\\text{ m}$** (**$0.364\\text{ nm}$**).",
              "walkthrough": "We are given electron mass $m = 9.11 \\times 10^{-31}\\text{ kg}$, speed $v = 2.0 \\times 10^6\\text{ m/s}$ (slow enough to ignore relativistic corrections since $v < 0.01c$), and Planck's constant $h = 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$. Step 1: Compute linear momentum $p = m v = (9.11 \\times 10^{-31})(2.0 \\times 10^6) = 1.822 \\times 10^{-24}\\text{ kg}\\cdot\\text{m/s}$. Step 2: Divide $h$ by $p$: $\\lambda = (6.626 \\times 10^{-34}) / (1.822 \\times 10^{-24})$. Divide coefficients: $6.626 / 1.822 = 3.6367$. Subtract exponents: $-34 - (-24) = -10$, giving $\\lambda = 3.64 \\times 10^{-10}\\text{ m}$. Step 3: Convert to nanometers ($1\\text{ nm} = 10^{-9}\\text{ m}$) by shifting the decimal one place left: **$0.364\\text{ nm}$**."
            },
            {
              "label": "Special Relativity (Time Dilation, Length Contraction & $E = \\Delta m\\,c^2$)",
              "eq": "\\begin{aligned} \\gamma &= \\frac{1}{\\sqrt{1 - v^2 / c^2}} \\\\ \\Delta t &= \\gamma\\,\\Delta t_0, \\quad L = \\frac{L_0}{\\gamma}, \\quad E = \\Delta m\\,c^2 \\end{aligned}",
              "vars": [
                [
                  "$\\gamma$",
                  "dimensionless **Lorentz factor**, always **$\\ge 1$** ($\\gamma = 1$ at rest; grows rapidly as speed $v$ approaches light speed $c = 3.0 \\times 10^8\\text{ m/s}$)"
                ],
                [
                  "$\\Delta t_0, \\Delta t$",
                  "proper time measured by the clock traveling with the event ($\\Delta t_0$) and longer dilated time measured by an outside observer ($\\Delta t$)"
                ],
                [
                  "$L_0, L$",
                  "proper rest length of an object ($L_0$) and shorter contracted length measured along the direction of motion ($L$)"
                ],
                [
                  "$E, \\Delta m$",
                  "energy released in joules (J) when mass $\\Delta m$ (strictly in **kilograms**) converts to energy in nuclear reactions"
                ]
              ],
              "steps": [
                "First compute the Lorentz factor $\\gamma = 1 / \\sqrt{1 - (v/c)^2}$—memorize the clean 3-4-5 triangle shortcut: at **$v = 0.6c$**, $\\gamma = 1/0.8 =$ **$1.25$**; at **$v = 0.8c$**, $\\gamma = 1/0.6 =$ **$1.667$**!",
                "Check direction carefully: **moving clocks run slower** (so outside time $\\Delta t = \\gamma \\Delta t_0$ is **longer**), and **moving rulers shrink along motion** (so outside length $L = L_0 / \\gamma$ is **shorter**).",
                "For mass–energy conversion, convert $\\Delta m$ strictly to **kilograms** before multiplying by $c^2 = 9.0 \\times 10^{16}\\text{ m}^2/\\text{s}^2$."
              ],
              "variations": [
                "**Only length parallel to motion shrinks:** Heights and widths perpendicular to the spacecraft's travel direction stay completely unchanged."
              ],
              "example": "A spacecraft cruising at $v = 0.6c$ has $\\gamma = 1.25$. Four proper ship years ($\\Delta t_0 = 4.0\\text{ yr}$) take $4.0 \\times 1.25 =$ **`5.0 yr`** on Earth, and a $10.0\\text{ m}$ ship measures $10.0 / 1.25 =$ **`8.0 m`** long from Earth. Converting $\\Delta m = 1.0\\text{ g}$ ($0.001\\text{ kg}$) yields **`9.0 × 10¹³ J`** (**`25 million kWh`**!).",
              "trap": "Never multiply rest length by $\\gamma$ or divide proper time by $\\gamma$! Always sanity-check: $\\gamma > 1$, so outside time gets **bigger** ($\\gamma \\Delta t_0$) and moving length gets **smaller** ($L_0 / \\gamma$).",
              "problem": "Part A: A **$10.0\\text{ m}$** rocket flies past Earth at **$v = 0.60c$** for **$4.0\\text{ yr}$** on its onboard clock. Find Lorentz factor $\\gamma$, Earth elapsed time $\\Delta t$, and rocket length $L$ seen from Earth. Part B: How much energy releases if **$\\Delta m = 1.0\\text{ g}$** of matter converts completely into energy ($c = 3.0 \\times 10^8\\text{ m/s}$)?",
              "answer": "Part A: **$\\gamma = 1.25$**, **$\\Delta t = 5.0\\text{ yr}$**, **$L = 8.0\\text{ m}$**. Part B: **$E = 9.0 \\times 10^{13}\\text{ J}$** ($2.5 \\times 10^7\\text{ kWh}$).",
              "walkthrough": "Part A: Substitute $v / c = 0.60$ into the Lorentz factor: $v^2 / c^2 = 0.60^2 = 0.36$, so $1 - 0.36 = 0.64$, $\\sqrt{0.64} = 0.80$, and $\\gamma = 1 / 0.80 = 1.25$. Time dilation multiplies proper onboard time: $\\Delta t = \\gamma \\Delta t_0 = 1.25 \\times 4.0\\text{ yr} = 5.0\\text{ yr}$ on Earth clocks. Length contraction divides proper rest length: $L = L_0 / \\gamma = 10.0 / 1.25 = 8.0\\text{ m}$ along the direction of travel. Part B: Convert grams to kilograms first: $\\Delta m = 1.0\\text{ g} = 0.001\\text{ kg}$. Compute $c^2 = (3.0 \\times 10^8)^2 = 9.0 \\times 10^{16}\\text{ m}^2/\\text{s}^2$. Multiply: $E = (0.001)(9.0 \\times 10^{16}) = 9.0 \\times 10^{13}\\text{ J}$. Dividing by $3.6 \\times 10^6\\text{ J/kWh}$ gives $2.5 \\times 10^7\\text{ kWh}$—enough to power thousands of homes for a year!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Mirrors, Lenses, Eyeglasses, Refraction, Interference & Polarization",
          "body": "Geometric optics tracks light as straight rays reflecting off mirrors and bending through thin lenses, where mastering the `+` and `-` sign rules solves almost every image and eyeglass prescription problem. Wave optics then adds two light-wave behaviors that straight rays alone cannot explain: alternating bright and dark **interference fringes** from double slits, and **polarization**, where optical filters block light vibrating along the wrong plane.",
          "formulas": [
            {
              "label": "Mirror & Thin-Lens Equation",
              "eq": "\\frac{1}{p} + \\frac{1}{q} = \\frac{1}{f}",
              "vars": [
                [
                  "$p$",
                  "object distance from the mirror or thin lens (always **positive** for a real physical object)"
                ],
                [
                  "$q$",
                  "image distance: **positive** means a **real image** (light rays physically meet and can be projected onto a screen); **negative** means a **virtual image** (rays only appear to diverge from behind the mirror or lens)"
                ],
                [
                  "$f$",
                  "focal length: **positive** for a **converging** element (concave mirror or convex lens); **negative** for a **diverging** element (convex mirror or concave lens)"
                ]
              ],
              "diagram": {
                "id": "phys-thin-lens-rays",
                "caption": "Tracing a parallel ray through the focal point and a straight ray through the lens center locates the real, inverted image formed by a converging thin lens."
              },
              "steps": [
                "Assign the sign of focal length $f$ **first**: `+` for converging (concave mirror or convex lens), `-` for diverging (convex mirror or concave lens).",
                "Ensure object distance $p$ and focal length $f$ share the exact same length unit (both in centimeters or both in meters).",
                "Solve for the reciprocal $\\dfrac{1}{q} = \\dfrac{1}{f} - \\dfrac{1}{p}$, then **flip the fraction** (take the reciprocal) to obtain $q$ and read its sign (`+` = real, `-` = virtual)."
              ],
              "variations": [
                "**Spherical mirror radius of curvature ($R$):** Focal length is half the radius of curvature, $f = R / 2$, keeping the exact same `+` or `-` sign.",
                "**Universal Diverging Rule:** A **convex mirror** (like a car side mirror) or a **concave lens** ALWAYS produces a **virtual ($q < 0$), upright, reduced** image for any real object.",
                "**Object at infinity ($p \\to \\infty$):** Since $1/p = 0$, parallel rays from a distant star focus right at the focal plane ($q = f$)."
              ],
              "example": "An object placed $p = 30\\text{ cm}$ from a converging convex lens ($f = +10\\text{ cm}$) gives $\\frac{1}{q} = \\frac{1}{10} - \\frac{1}{30} = \\frac{3 - 1}{30} = \\frac{2}{30} = \\frac{1}{15}$, so flipping gives $q =$ **`+15 cm`** (real image on the far side).",
              "trap": "The most frequent thin-lens mistake is computing $1/f - 1/p$ and forgetting to **take the reciprocal** ($x^{-1}$) at the end to get $q$!",
              "problem": "An object sits **$p = 30\\text{ cm}$** in front of a converging convex lens ($f = +10\\text{ cm}$). Find image distance $q$ and state whether it is real or virtual.",
              "answer": "**$q = +15\\text{ cm}$** (**real** image on the far side).",
              "walkthrough": "We are given a real object at distance $p = +30\\text{ cm}$ in front of a converging convex lens with positive focal length $f = +10\\text{ cm}$ (both already in centimeters). Apply the thin-lens equation $\\dfrac{1}{p} + \\dfrac{1}{q} = \\dfrac{1}{f}$ and isolate $\\dfrac{1}{q}$: $\\dfrac{1}{q} = \\dfrac{1}{f} - \\dfrac{1}{p} = \\dfrac{1}{10\\text{ cm}} - \\dfrac{1}{30\\text{ cm}}$. Convert to a common denominator of $30$: $\\dfrac{3}{30} - \\dfrac{1}{30} = \\dfrac{2}{30} = \\dfrac{1}{15}\\text{ cm}^{-1}$. Take the reciprocal to solve for $q$: $q = \\mathbf{+15\\text{ cm}}$. Because $q$ is positive, real light rays actually converge $15\\text{ cm}$ behind the lens, forming a **real image**."
            },
            {
              "label": "Lateral Magnification",
              "eq": "M = -\\frac{q}{p}",
              "vars": [
                [
                  "$M$",
                  "lateral magnification factor: **`+`** means upright, **`-`** means upside-down (inverted); $|M| > 1$ means enlarged, and $|M| < 1$ means reduced"
                ],
                [
                  "$q$",
                  "signed image distance found from the mirror or thin-lens equation (always keep its `+` or `-` sign)"
                ],
                [
                  "$p$",
                  "positive object distance in the same length unit as $q$"
                ]
              ],
              "steps": [
                "Substitute $q$ together with its exact sign. When $q$ is negative (virtual image), the two minus signs cancel so $M$ turns positive (upright).",
                "Divide $-q$ by $p$ to obtain the magnification $M$.",
                "If asked for the image's physical height, multiply object height by magnification: $h_i = M \\cdot h_o$."
              ],
              "variations": [
                "**Real versus virtual pairing (single mirror or lens):** A real image ($q > 0$) is ALWAYS **inverted** ($M < 0$); a virtual image ($q < 0$) is ALWAYS **upright** ($M > 0$).",
                "**Translating magnification clues in word problems:** 'Upright and $3\\times$ larger' means $M = +3$, so $q = -3p$; 'inverted and $3\\times$ larger' means $M = -3$, so $q = +3p$.",
                "**Flat plane mirror:** Always yields $q = -p$ and $M = +1$ (virtual, upright, and exact same size as the object)."
              ],
              "example": "For the convex lens above ($p = 30\\text{ cm}$ and $q = +15\\text{ cm}$), substituting into $M = -q/p$ gives $M = -15 / 30 =$ **`-0.50`**, meaning the image is **half as tall** and **upside-down (inverted)**.",
              "problem": "For the convex lens above ($p = 30\\text{ cm}$, $q = +15\\text{ cm}$), compute lateral magnification $M$ and describe image orientation.",
              "answer": "**$M = -0.50$** (half-size and **inverted**).",
              "walkthrough": "From the previous thin-lens calculation, we have object distance $p = +30\\text{ cm}$ and real image distance $q = +15\\text{ cm}$ (both in centimeters). Apply the lateral magnification formula $M = -\\dfrac{q}{p}$, keeping the leading minus sign carefully. Substitute the values: $M = -\\dfrac{+15\\text{ cm}}{30\\text{ cm}}$. Simplify the fraction $15 / 30 = 0.50$ and attach the minus sign: $M = \\mathbf{-0.50}$. The magnitude $|M| = 0.50$ shows the image is **half the object's size**, and the negative sign confirms that the image is **inverted** (upside-down), which always pairs with a single-lens real image."
            },
            {
              "label": "Eyeglass Lens Power (Diopters)",
              "eq": "P_{\\text{lens}} = \\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q}",
              "vars": [
                [
                  "$P_{\\text{lens}}$",
                  "prescription lens optical power in **diopters (D)**, equal to $\\text{m}^{-1}$ (`+D` converging for farsightedness; `-D` diverging for nearsightedness)"
                ],
                [
                  "$f$",
                  "focal length strictly in **meters** (never centimeters!)"
                ],
                [
                  "$p$",
                  "target viewing distance where the person wants to see clearly, in **meters** (standard reading distance is $0.25\\text{ m}$; distant objects sit at $\\infty$)"
                ],
                [
                  "$q$",
                  "**negative** distance of the person's own vision limit, in **meters** (always `-` because eyeglasses place a **virtual** image where the eye can focus)"
                ]
              ],
              "steps": [
                "Convert EVERY distance from centimeters into **meters** first (divide by $100$), because $1\\text{ diopter} = 1\\text{ m}^{-1}$.",
                "Set $q$ **negative**: for **hyperopia** (farsightedness), set $p = 0.25\\text{ m}$ and $q = -(\\text{near point in m})$; for **myopia** (nearsightedness), set $p = \\infty$ ($1/p = 0$) and $q = -(\\text{far point in m})$.",
                "Compute $P_{\\text{lens}} = 1/p + 1/q$ directly to get the prescription in diopters (D)."
              ],
              "variations": [
                "**Myopia (nearsightedness) shortcut:** Because $1/\\infty = 0$, the prescription is simply $P = -1 / (\\text{far point in m})$—always a **negative** diverging lens.",
                "**Hyperopia (farsightedness):** Always requires a **positive** converging lens (`+D`) to bring nearby print into comfortable focus.",
                "**Two thin lenses placed in contact:** Their diopter powers simply add together: $P_{\\text{total}} = P_1 + P_2$."
              ],
              "example": "A farsighted reader whose near point is $100\\text{ cm}$ ($1.00\\text{ m}$) wants to read at $25\\text{ cm}$ ($0.25\\text{ m}$). Using $p = 0.25\\text{ m}$ and virtual $q = -1.00\\text{ m}$ gives $P = 1/0.25 + 1/(-1.00) = 4.0 - 1.0 =$ **`+3.0 D`**.",
              "trap": "Two classic diopter traps: forgetting to convert centimeters to **meters**, and forgetting to make $q$ **negative** (glasses always form a virtual image on the same side as the object!).",
              "problem": "A farsighted reader has a near point of **$100\\text{ cm}$** and needs to read at **$25\\text{ cm}$**. What eyeglass lens power (in Diopters) is required?",
              "answer": "**$+3.0\\text{ D}$** (converging convex lens).",
              "walkthrough": "A farsighted (hyperopic) eye cannot focus closer than $100\\text{ cm}$, so the eyeglasses must take a page held at $p = 25\\text{ cm}$ and create a **virtual** image at $100\\text{ cm}$ in front of the eye ($q = -100\\text{ cm}$). Because diopters require distances in **meters**, convert both values by dividing by $100$: $p = 0.25\\text{ m}$ and $q = -1.00\\text{ m}$. Substitute into the lens-power equation $P_{\\text{lens}} = \\dfrac{1}{p} + \\dfrac{1}{q}$: $P_{\\text{lens}} = \\dfrac{1}{0.25\\text{ m}} + \\dfrac{1}{-1.00\\text{ m}}$. Compute each term: $1 / 0.25 = +4.0\\text{ D}$ and $1 / (-1.00) = -1.0\\text{ D}$. Adding them gives $P_{\\text{lens}} = 4.0 - 1.0 = \\mathbf{+3.0\\text{ D}}$ (positive power confirms a converging convex lens)."
            },
            {
              "label": "Moving Plane Mirror Image Speed",
              "eq": "v_{\\text{image}} = 2 v_{\\text{mirror}}",
              "vars": [
                [
                  "$v_{\\text{image}}$",
                  "speed of the reflected image measured relative to the **stationary object or room**, in $\\text{m/s}$"
                ],
                [
                  "$v_{\\text{mirror}}$",
                  "speed of the flat plane mirror moving straight toward or away from the stationary object, in $\\text{m/s}$"
                ]
              ],
              "steps": [
                "Verify that the object stands still while the flat mirror moves directly along the perpendicular normal line toward or away from it.",
                "Picture the geometry behind the factor of `2`: if the object stands distance $d$ in front of the mirror, its virtual image stands $d$ behind the mirror, making total object-to-image spacing **$2d$**. Shrinking $d$ by $v_{\\text{mirror}}$ every second shrinks $2d$ by **$2 v_{\\text{mirror}}$** every second.",
                "Multiply $v_{\\text{mirror}}$ by $2$ to obtain the image's speed toward the stationary object."
              ],
              "variations": [
                "**Person walking toward a stationary mirror at speed $v$:** The image walks toward the mirror at speed $v$ from the opposite side, so the image closes the gap toward **the person** at relative speed **$2v$**.",
                "**Both object and mirror moving along the normal:** Keep signed directions (`+` / `-`) and apply $v_{\\text{image}} = 2 v_{\\text{mirror}} - v_{\\text{object}}$.",
                "**Mirror sliding sideways parallel to its face:** Because perpendicular distance $d$ never changes, the image stays completely stationary ($v_{\\text{image}} = 0$)."
              ],
              "example": "When a flat mirror moves straight toward a stationary lamp at $v_{\\text{mirror}} = 1.5\\text{ m/s}$, the object-to-image gap shrinks twice as fast, so the image approaches the lamp at $v_{\\text{image}} = 2(1.5) =$ **`3.0 m/s`**.",
              "trap": "Always check what reference frame the question specifies! Relative to the **moving mirror**, the image approaches at $v_{\\text{mirror}}$ ($1.5\\text{ m/s}$); relative to the **stationary lamp or room**, it moves at **$2 v_{\\text{mirror}}$** ($3.0\\text{ m/s}$).",
              "problem": "A flat plane mirror moves straight toward a stationary lamp at **$1.5\\text{ m/s}$**. At what speed does the reflected image approach the stationary lamp?",
              "answer": "**$3.0\\text{ m/s}$**.",
              "walkthrough": "We have a stationary lamp and a flat plane mirror moving directly toward it at $v_{\\text{mirror}} = 1.5\\text{ m/s}$. At any instant when the mirror is distance $d$ from the lamp, the reflected image sits an equal distance $d$ behind the mirror—meaning the total separation between the lamp and its image is $x_{\\text{image}} = 2d$. Each second that the mirror moves $1.5\\text{ m}$ closer to the lamp, both the front gap $d$ and the behind-mirror gap $d$ shrink by $1.5\\text{ m}$, so the total separation drops by twice that amount: $v_{\\text{image}} = 2 v_{\\text{mirror}}$. Substitute $v_{\\text{mirror}} = 1.5\\text{ m/s}$: $v_{\\text{image}} = 2 \\times 1.5\\text{ m/s} = \\mathbf{3.0\\text{ m/s}}$."
            },
            {
              "label": "Snell's Law of Refraction",
              "eq": "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2",
              "vars": [
                [
                  "$n_1, n_2$",
                  "refractive indices of the incident (starting) medium and the refracting (entering) medium, where $n = c/v$"
                ],
                [
                  "$\\theta_1, \\theta_2$",
                  "angles of incidence and refraction, **always measured from the perpendicular normal line** (never from the flat surface!)"
                ]
              ],
              "steps": [
                "Check how the given angle is measured: if a problem gives the angle from the flat surface, subtract it from $90^\\circ$ first to get the angle from the normal.",
                "Substitute $n_1$, $\\theta_1$, and $n_2$ into $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$, solve for $\\sin\\theta_2$, and take $\\arcsin$ in degree mode.",
                "Run a direction sanity check: entering a denser medium ($n_2 > n_1$) always bends the ray **toward** the normal ($\\theta_2 < \\theta_1$); entering a less dense medium bends it **away** from the normal."
              ],
              "variations": [
                "**Apparent depth in water:** Looking nearly straight down into a pool of real depth $d$ and index $n$ ($1.33$ for water), the bottom looks shallower at $d_{\\text{app}} = d / n$.",
                "**Color dispersion:** Because glass has a slightly larger refractive index for shorter wavelengths, **violet bends more** than red when white light enters a prism."
              ],
              "example": "A ray in air ($n_1 = 1.00$) hitting sapphire ($n_2 = \\sqrt{3}$) at $\\theta_1 = 60^\\circ$ has $\\sin 60^\\circ = \\sqrt{3}/2$, so $\\sin\\theta_2 = (\\sqrt{3}/2)/\\sqrt{3} = 0.50$, giving $\\theta_2 =$ **`30°`**.",
              "trap": "Measuring $\\theta_1$ from the flat glass or water surface instead of the perpendicular **normal** line is the #1 mistake in Snell's Law problems!",
              "problem": "A ray in air ($n_1 = 1.00$) strikes sapphire ($n_2 = \\sqrt{3}$) at **$\\theta_1 = 60^\\circ$** from the normal. Find the refracted angle $\\theta_2$.",
              "answer": "**$30^\\circ$**.",
              "walkthrough": "We are given light traveling from air ($n_1 = 1.00$) into sapphire ($n_2 = \\sqrt{3} \\approx 1.732$) at an incident angle of $\\theta_1 = 60^\\circ$, already measured from the perpendicular normal. Apply Snell's Law, $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$, and isolate $\\sin\\theta_2$: $\\sin\\theta_2 = \\dfrac{n_1 \\sin\\theta_1}{n_2} = \\dfrac{1.00 \\times \\sin 60^\\circ}{\\sqrt{3}}$. Recall the exact trigonometry value $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2}$. Substitute that into the fraction: $\\sin\\theta_2 = \\dfrac{\\sqrt{3}/2}{\\sqrt{3}} = \\dfrac{1}{2} = 0.50$. Taking the inverse sine gives $\\theta_2 = \\arcsin(0.50) = \\mathbf{30^\\circ}$ (smaller than $60^\\circ$, confirming that light bends toward the normal when entering denser sapphire)."
            },
            {
              "label": "Young's Double-Slit Interference & Diffraction Grating",
              "eq": "d \\sin\\theta = m \\lambda, \\qquad \\Delta y = \\frac{\\lambda L}{d}",
              "vars": [
                [
                  "$d$",
                  "center-to-center spacing between the two slits (or adjacent grating lines), in meters (m)"
                ],
                [
                  "$m$",
                  "bright fringe order integer ($m = 0$ for the central maximum, $\\pm 1, \\pm 2, \\dots$ for side maxima)"
                ],
                [
                  "$\\Delta y, L$",
                  "spacing between adjacent bright fringes on the viewing screen and perpendicular distance from slits to screen, both in meters (m)"
                ]
              ],
              "steps": [
                "Convert every small length into **meters** before multiplying: millimeters ($\\times 10^{-3}$) and nanometers ($\\times 10^{-9}$).",
                "Use the small-angle screen formula $\\Delta y = \\lambda L / d$ when fringe spacing $\\Delta y$ and screen distance $L$ are given, or use $d\\sin\\theta = m\\lambda$ for wide angles and diffraction gratings.",
                "Rearrange cleanly for the target unknown (for wavelength, $\\lambda = \\Delta y \\cdot d / L$) and convert meters back to nanometers ($\\times 10^9$) if requested."
              ],
              "variations": [
                "**Submerging the setup underwater:** Inside a liquid of index $n$, the light's wavelength shrinks to $\\lambda_n = \\lambda_0 / n$, so the interference fringes pack **$n$ times closer** together.",
                "**Double-slit versus single-slit rule:** Remember that $m\\lambda$ marks **bright** maxima for double slits and gratings ($d\\sin\\theta = m\\lambda$), whereas $m\\lambda$ marks **dark** minima for a single slit ($a\\sin\\theta = m\\lambda$)."
              ],
              "example": "With slit spacing $d = 0.25\\text{ mm} = 2.5 \\times 10^{-4}\\text{ m}$, screen distance $L = 2.0\\text{ m}$, and fringe spacing $\\Delta y = 4.0\\text{ mm} = 4.0 \\times 10^{-3}\\text{ m}$, computing $\\lambda = (4.0 \\times 10^{-3})(2.5 \\times 10^{-4}) / 2.0$ gives $5.0 \\times 10^{-7}\\text{ m} =$ **`500 nm`**.",
              "trap": "Cutting slit spacing $d$ in half **doubles** the fringe spacing $\\Delta y$ on the screen—narrower slit separation spreads interference bands farther apart!",
              "problem": "In a double-slit setup with **$d = 0.25\\text{ mm}$** and **$L = 2.0\\text{ m}$**, bright fringes are spaced **$\\Delta y = 4.0\\text{ mm}$** apart. Find $\\lambda$ in nanometers.",
              "answer": "**$500\\text{ nm}$**.",
              "walkthrough": "We are given slit separation $d = 0.25\\text{ mm}$, slit-to-screen distance $L = 2.0\\text{ m}$, and adjacent bright-fringe spacing $\\Delta y = 4.0\\text{ mm}$. Because $\\Delta y$ is much smaller than $L$, the small-angle double-slit formula $\\Delta y = \\dfrac{\\lambda L}{d}$ applies, which rearranges to $\\lambda = \\dfrac{\\Delta y \\cdot d}{L}$. First convert both millimeter measurements into meters: $\\Delta y = 4.0 \\times 10^{-3}\\text{ m}$ and $d = 0.25 \\times 10^{-3}\\text{ m} = 2.5 \\times 10^{-4}\\text{ m}$. Substitute into the formula: $\\lambda = \\dfrac{(4.0 \\times 10^{-3}\\text{ m})(2.5 \\times 10^{-4}\\text{ m})}{2.0\\text{ m}}$. Multiply the numerator first: $4.0 \\times 2.5 = 10.0$ and $10^{-3} \\times 10^{-4} = 10^{-7}$, giving $1.0 \\times 10^{-6}\\text{ m}^2$. Divide by $2.0\\text{ m}$: $\\lambda = 0.50 \\times 10^{-6}\\text{ m} = 5.0 \\times 10^{-7}\\text{ m}$. Finally convert to nanometers ($1\\text{ m} = 10^9\\text{ nm}$): $5.0 \\times 10^{-7} \\times 10^9 = \\mathbf{500\\text{ nm}}$."
            },
            {
              "label": "Polarization: Malus's Law & Brewster's Angle",
              "eq": "I = I_0 \\cos^2\\theta \\quad (\\text{polarized input}), \\qquad \\tan\\theta_B = \\frac{n_2}{n_1}",
              "vars": [
                [
                  "$I_0, I$",
                  "incoming **already polarized** light intensity and transmitted light intensity leaving the analyzer, in $\\text{W/m}^2$"
                ],
                [
                  "$\\theta$",
                  "angle between the incoming light's polarization axis and the analyzer filter's transmission axis, in degrees"
                ],
                [
                  "$\\theta_B$",
                  "Brewster's polarizing angle (measured from the normal) at which reflected light off a smooth surface becomes $100\\%$ linearly polarized parallel to the surface"
                ]
              ],
              "steps": [
                "Check the incoming light state **first**: if the light is **unpolarized**, passing through the first polarizer ALWAYS cuts its intensity exactly in half ($0.50\\,I_0$) regardless of filter orientation; only **already polarized** light obeys Malus's Law $I_0 \\cos^2\\theta$.",
                "Evaluate $\\cos\\theta$ in degree mode and remember to **square** it before multiplying by $I_0$.",
                "For Brewster's angle (glare-reduction problems), take $\\theta_B = \\arctan(n_2 / n_1)$."
              ],
              "variations": [
                "**Three-polarizer paradox:** Two crossed polarizers at $90^\\circ$ block $100\\%$ of light, yet sliding a third polarizer at $45^\\circ$ between them lets $(1/2)\\cos^2(45^\\circ)\\cos^2(45^\\circ) = I_0 / 8$ of unpolarized light pass through!",
                "**Brewster's right-angle geometry:** At Brewster's angle, the reflected ray and the refracted ray meet at exactly $90^\\circ$ ($\\theta_B + \\theta_2 = 90^\\circ$)."
              ],
              "example": "Vertically polarized light of $80\\text{ W/m}^2$ passing through an analyzer at $\\theta = 30^\\circ$ has $\\cos 30^\\circ = \\sqrt{3}/2$, whose square is $3/4 = 0.75$, transmitting $80 \\times 0.75 =$ **`60 W/m²`**.",
              "trap": "Never apply $\\cos^2\\theta$ to **unpolarized** light entering its first polarizer! Unpolarized light vibrates equally in every transverse direction, so the first filter ALWAYS transmits exactly **$I_0 / 2$** no matter how it is rotated.",
              "problem": "Vertically polarized light of intensity **$80\\text{ W/m}^2$** passes through an analyzer tilted **$30^\\circ$** from vertical. Find the transmitted intensity.",
              "answer": "**$60\\text{ W/m}^2$**.",
              "walkthrough": "We are given incoming light that is **already vertically polarized** with intensity $I_0 = 80\\text{ W/m}^2$, passing through an analyzer whose transmission axis is tilted $\\theta = 30^\\circ$ from vertical. Because the light is already polarized, Malus's Law $I = I_0 \\cos^2\\theta$ applies directly (we do NOT divide by $2$ first). Substitute the values: $I = (80\\text{ W/m}^2) \\cos^2(30^\\circ)$. Evaluate $\\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\approx 0.8660$, and then **square** it: $\\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 = \\dfrac{3}{4} = 0.75$. Finally multiply by the incoming intensity: $I = 80 \\times 0.75 = \\mathbf{60\\text{ W/m}^2}$."
            }
          ],
          "bullets": [
            "**Universal Diverging Rule:** A **convex mirror** (such as a car's passenger-side mirror) or a **concave lens** ALWAYS creates a **virtual, upright, reduced** image for any real object in front of it."
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Glossary & High-Frequency Exam Contrasts",
      "lead": "High-yield conceptual contrasts, unit distinctions, and everyday engineering principles that appear repeatedly on Chemistry and Physics board exams without requiring a calculator.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Chemistry & Physics Glossary",
          "intro": "Each card translates a commonly confused exam concept into plain everyday English, explains where electrical and industrial engineers encounter it, and highlights the exact twist that trips up unprepared test-takers.",
          "items": [
            {
              "term": "Radiation Units: Becquerel (Bq) vs. Curie (Ci) vs. Gray (Gy) vs. Sievert (Sv)",
              "tag": "Nuclear Units",
              "meaning": "**Becquerel (Bq)** and **Curie (Ci)** measure **radioactivity**—how many unstable atomic nuclei decay every second ($1\\text{ Bq} = 1\\text{ decay/s}$; $1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$). **Gray (Gy)** measures raw **absorbed radiation energy** per kilogram of matter ($1\\text{ Gy} = 1\\text{ J/kg}$). **Sievert (Sv)** measures **biological health risk** by multiplying the absorbed Gray dose by a weighting factor that accounts for how damaging each radiation type is to human tissue.",
              "application": "Hospital radiologists monitor patient X-ray safety in millisieverts (mSv), radiation oncology machines deliver precise Grays to destroy tumors, and nuclear plants track source leakage activity in Becquerels.",
              "twist": "Keep **source activity** separate from **absorbed dose**! **Becquerel (Bq)** is the International System of Units (SI) unit of radioactivity ($1\\text{ decay/s}$), **Gray (Gy)** is raw absorbed energy ($\\text{J/kg}$), and **Sievert (Sv)** is biological risk dose—board exams regularly ask which SI unit equals $1\\text{ decay/s}$ (**Becquerel**).",
              "problem": "Distinguish Becquerel (Bq), Gray (Gy), and Sievert (Sv) in nuclear radiation measurement.",
              "answer": "**Bq** (and Ci) measures source **activity** (decays/s); **Gy** measures raw **absorbed energy** (J/kg); **Sv** measures **biological damage** (Gy × weighting factor)."
            },
            {
              "term": "Radioactive Penetration & Shielding: Alpha, Beta & Gamma Rays",
              "tag": "Nuclear",
              "meaning": "**Alpha ($\\alpha$)** particles are heavy helium nuclei ($^4_2\\text{He}$, $+2$ charge) that move relatively slowly and are easily stopped by a **sheet of paper** or the outer layer of human skin. **Beta ($\\beta$)** particles are fast electrons ($-1$ charge) that pass through paper but are blocked by **thin aluminum** or plastic. **Gamma ($\\gamma$)** rays are high-energy electromagnetic photons with zero mass and zero charge, giving them the deepest penetration and requiring **thick lead or concrete** shielding.",
              "application": "Household smoke detectors safely house a microscopic alpha emitter whose tiny current drops when smoke enters the chamber, while nuclear reactor containment walls and hospital X-ray rooms rely on lead and thick concrete to attenuate gamma rays.",
              "twist": "Penetrating power ranks **$\\alpha < \\beta < \\gamma$**, whereas **local ionizing (tissue-damaging) power** runs in the exact reverse order: **$\\alpha > \\beta > \\gamma$**. Alpha particles cannot pierce your skin from outside, yet they cause severe local damage if swallowed or inhaled.",
              "problem": "Rank alpha, beta, and gamma radiation from easiest to hardest to shield.",
              "answer": "**Alpha** (stopped by paper/skin) < **Beta** (aluminum/plastic) < **Gamma** (thick lead or concrete)."
            },
            {
              "term": "Anode = Oxidation in EVERY Electrochemical Cell (AN OX / RED CAT)",
              "tag": "Electrochemistry",
              "meaning": "**Oxidation** (losing electrons, remembered by **OIL**: Oxidation Is Loss) ALWAYS happens at the **Anode** (**AN OX**). **Reduction** (gaining electrons, remembered by **RIG**: Reduction Is Gain) ALWAYS happens at the **Cathode** (**RED CAT**). This chemical rule never breaks, regardless of whether a battery is discharging power or being forced to recharge.",
              "application": "Engineers rely on this rule to trace electron flow in automotive starter batteries, lithium-ion storage packs, copper electroplating tanks for switchgear busbars, and sacrificial zinc anodes that protect buried steel pipelines from rusting.",
              "twist": "What confuses students is that the **`+` and `-` polarity signs flip**! In a **galvanic (discharging) battery**, the anode is **negative (`-`)**; in an **electrolytic (charging or plating) cell**, the external power supply makes the anode **positive (`+`)**—yet **oxidation still happens at the anode** in both cases.",
              "problem": "In an electrolytic cell versus a galvanic cell, where do oxidation and reduction occur?",
              "answer": "**Oxidation ALWAYS occurs at the anode** and **reduction at the cathode** (**AN OX, RED CAT**)—only electrode +/- polarity flips."
            },
            {
              "term": "Primary vs. Secondary Batteries (Dry Cell vs. Rechargeable)",
              "tag": "Batteries",
              "meaning": "A **primary battery** relies on a one-way chemical reaction—once its active chemicals are spent, it cannot be safely recharged and must be discarded (examples include alkaline AA/AAA cells and zinc–carbon dry cells). A **secondary battery** uses a reversible oxidation–reduction reaction—pushing direct current backward restores its original chemical state hundreds or thousands of times (examples include lead–acid, lithium-ion, and nickel–metal hydride cells).",
              "application": "Primary dry cells run low-drain devices like remote controls and smoke alarms, whereas secondary batteries power smartphones, electric vehicles, solar microgrid storage banks, and substation direct-current (DC) switchgear backup systems.",
              "twist": "Board questions frequently name a **zinc–carbon dry cell** or **alkaline cell** and ask for its classification: both are **primary** (non-rechargeable) batteries, whereas **lead–acid** and **lithium-ion** are **secondary** (rechargeable) batteries.",
              "problem": "How does a primary battery differ chemically from a secondary battery?",
              "answer": "A **primary** cell uses irreversible reactions (disposable); a **secondary** cell uses reversible redox reactions that recharge cleanly with external DC."
            },
            {
              "term": "Natural Gas (Methane) vs. Liquefied Petroleum Gas (LPG: Propane & Butane)",
              "tag": "Fuels",
              "meaning": "**Natural gas** consists mostly of **methane ($\\text{CH}_4$)**—a gas lighter than air (so leaks rise upward) that travels through utility pipelines directly into homes and gas-turbine power plants. **Liquefied petroleum gas (LPG)** is a pressurized mixture of **propane ($\\text{C}_3\\text{H}_8$) and butane ($\\text{C}_4\\text{H}_{10}$)**—gases heavier than air that liquefy easily under modest pressure inside portable steel cylinders.",
              "application": "Natural gas fuels clean combined-cycle gas-turbine power stations (such as Batangas plants supplied by offshore gas fields), while LPG fuels household kitchen stoves, portable brazing torches, and warehouse forklifts.",
              "twist": "Both pure methane and pure LPG are completely **odorless**; fuel suppliers add tiny traces of strong-smelling sulfur compounds called **mercaptans** solely so people detect leaks immediately. Lock in the pair: **Natural gas = Methane**; **LPG = Propane and Butane**.",
              "problem": "What main hydrocarbon fuels compose Natural Gas versus LPG?",
              "answer": "**Natural gas** is primarily **methane ($\\text{CH}_4$)**; **LPG** is mainly **propane ($\\text{C}_3\\text{H}_8$) and butane ($\\text{C}_4\\text{H}_{10}$)**."
            },
            {
              "term": "Crystal Unit Cells & Atoms per Cell (SC = 1, BCC = 2, FCC = 4, HCP = 6)",
              "tag": "Crystals",
              "meaning": "Solid metals arrange their atoms in repeating three-dimensional building blocks called **unit cells**. Because atoms sitting on cube corners and faces are shared with neighboring cells, counting only the fractional share belonging inside one cell gives: **Simple Cubic (SC) = `1`**, **Body-Centered Cubic (BCC) = `2`**, **Face-Centered Cubic (FCC) = `4`**, and **Hexagonal Close-Packed (HCP) = `6`**.",
              "application": "Crystal packing strongly affects how easily a metal bends into wire: **FCC** metals (copper, aluminum, gold, silver) pack densely (`74%`) along many slip planes and draw smoothly into electrical conductors; **BCC** (room-temperature iron) offers high strength; **HCP** (magnesium, zinc, titanium) is harder to bend cold.",
              "twist": "Never count each of the $8$ cube corners as a full atom! Each corner is shared by $8$ adjacent cubes and counts for only **$1/8$** ($8 \\times 1/8 = 1$): SC has $1$, BCC has $1 + 1_{\\text{center}} = 2$, and FCC has $1 + 6(1/2)_{\\text{faces}} = 4$. Both **FCC and HCP** tie for maximum atomic packing efficiency (**`74%`**) and coordination number (**`12`**).",
              "problem": "State the number of atoms per unit cell for SC, BCC, FCC, and HCP crystals.",
              "answer": "**SC = 1**, **BCC = 2**, **FCC = 4**, **HCP = 6**."
            },
            {
              "term": "Why Copper & Aluminum Resistivity Rises with Heat and Impurities (Phonons & Impurity Scattering)",
              "tag": "EE Materials",
              "meaning": "Electric current in a metal wire consists of conduction electrons drifting through an orderly grid of metal atoms. As an everyday analogy, imagine trying to sprint through a crowded hallway where people start shaking harder when heated or stand out of line—though in real metals the electrons move as quantum waves scattering off lattice vibrations (**phonons**) and foreign **impurity** atoms. Both stronger thermal vibrations and added impurities increase electron scattering, which directly raises electrical resistivity.",
              "application": "Power cables specify ultra-pure $99.9\\%+$ copper or electrical-conductor-grade aluminum to minimize impurity scattering, and electrical code ampacity tables lower (derate) safe current ratings in hot ambient environments because hotter conductors produce greater $I^2 R$ heat loss.",
              "twist": "Metals and semiconductors react **oppositely** to temperature! In **metals** (copper, aluminum), higher temperature **increases** resistivity (positive temperature coefficient) due to phonon scattering; in **semiconductors** (silicon, germanium) and carbon, heat frees exponentially more charge carriers so resistivity **decreases** (negative temperature coefficient).",
              "problem": "Why does copper resistivity rise when temperature increases or impurities are added?",
              "answer": "Higher temperature increases lattice vibrations (**phonons**) and impurities disturb lattice regularity—both scatter conducting electrons more often."
            },
            {
              "term": "Electron Affinity vs. Electronegativity vs. Ionization Energy + Electron Mass ($5.4858 \\times 10^{-4}\\text{ amu}$), Isotopes & Periodic Groups",
              "tag": "Atomic Trivia",
              "meaning": "**Ionization energy** is the energy required to **remove** an electron from an isolated gaseous atom. **Electron affinity** is the energy change when an isolated gaseous atom **gains** an extra electron. **Electronegativity** measures how strongly an atom pulls shared electrons toward itself inside a **chemical bond** (fluorine ranks highest). An electron's rest mass is only **$5.4858 \\times 10^{-4}\\text{ amu}$** (roughly $1/1{,}836$ the mass of a proton). **Isotopes** are atoms of the **same element** (identical proton count $Z$) that carry **different numbers of neutrons** (different mass numbers).",
              "application": "Electronegativity differences tell engineers whether two elements form an insulating ionic crystal or a covalent compound, while periodic table groups quickly identify material families: Group 1 holds reactive alkali metals, Group 17 holds halogens (fluorine, chlorine), and Group 18 holds chemically inert noble gases (helium, neon, argon) used for welding shields and lamp fills.",
              "twist": "Keep these commonly paired definitions straight: **Electron Affinity** applies to an isolated atom accepting an electron, whereas **Electronegativity** applies to pulling shared electrons inside a bond; a **Group (vertical column)** shares the same valence electrons and chemical behavior, whereas a **Period (horizontal row)** shares the same number of electron shells; **Isotopes** differ ONLY in **neutrons**, never protons.",
              "problem": "Distinguish ionization energy from electron affinity, and define isotopes.",
              "answer": "**Ionization energy** is energy needed to **remove** an electron; **electron affinity** is energy change when **adding** an electron. **Isotopes** share the same proton count ($Z$) but differ in neutron count."
            },
            {
              "term": "Natural Convection in Oil-Immersed Power Transformers",
              "tag": "EE Application",
              "meaning": "**Natural convection** transports heat through a fluid without any pump or fan: when fluid touches a hot surface, it warms up, expands, becomes **less dense**, and **rises** by buoyancy, while cooler, denser fluid sinks to replace it—establishing a continuous self-driven cooling loop.",
              "application": "In an **Oil Natural Air Natural (ONAN)** power transformer, heat generated in the copper windings warms the surrounding mineral oil; the buoyant hot oil rises into external radiator fins, dumps heat to the outside air, cools and grows denser, and sinks back to the bottom of the tank.",
              "twist": "Know all three heat-transfer modes on sight: **Conduction** transfers heat by direct contact inside solids (heat traveling through copper windings and steel tank walls), **Convection** carries heat via moving fluid currents (circulating transformer oil or rising warm air), and **Radiation** transmits heat as electromagnetic waves even across empty vacuum (sunlight reaching Earth).",
              "problem": "How does natural convection cool oil-immersed power transformers without a pump?",
              "answer": "Hot winding oil becomes less dense and rises through radiator fins, cools and becomes denser, and sinks back to the tank bottom."
            },
            {
              "term": "Airbags & Impulse–Momentum (Longer Stopping Time Cuts Force)",
              "tag": "Mechanics",
              "meaning": "**Impulse** equals average force multiplied by impact duration ($J = F_{\\text{avg}} \\Delta t$), and by Newton's second law it always equals the total change in momentum ($\\Delta p = m \\Delta v$). In a collision, bringing a passenger from highway speed to zero fixes the required total momentum change $\\Delta p$—so stretching out the stopping time $\\Delta t$ cuts the average impact force $F_{\\text{avg}} = \\Delta p / \\Delta t$ by the exact same factor.",
              "application": "Automotive airbags, front crumple zones, foam-padded helmets, and bending your knees when landing from a jump all prevent injuries by multiplying the deceleration duration $\\Delta t$, reducing peak force on the body.",
              "twist": "An airbag does **NOT** reduce the total impulse or total change in momentum—both stay **identical** whether a driver hits a steel dashboard or an inflated airbag! Its sole mechanical job is increasing **stopping time $\\Delta t$** to slash **average impact force $F_{\\text{avg}}$**.",
              "problem": "In terms of impulse–momentum, why does an airbag lower the peak force on a driver?",
              "answer": "Total momentum change $\\Delta p = F_{\\text{avg}} \\Delta t$ is fixed; stretching collision duration **$\\Delta t$** cuts average force $F_{\\text{avg}}$ proportionally."
            },
            {
              "term": "Conservative vs. Non-Conservative Forces (Spring/Gravity vs. Friction/Drag)",
              "tag": "Mechanics",
              "meaning": "A **conservative force** stores mechanical energy reversibly and returns $100\\%$ of it: its work depends **only on starting and ending positions**, never on the route taken, and its net work around any closed loop is **$0$** (examples: **gravity, ideal springs, and electrostatic force**). A **non-conservative force** permanently converts mechanical energy into heat or sound—the longer the path, the more energy disappears (examples: **dry friction, air drag, and fluid viscosity**).",
              "application": "Because gravity is conservative, the available gravitational potential energy at a hydroelectric dam depends purely on vertical head drop $h$ (not the twists in the penstock), whereas pipe-wall friction is non-conservative and forces engineers to keep pipelines straight and smooth.",
              "twist": "If you push a crate up a ramp and slide it right back down to its starting mark, the net work done by **gravity is $0\\text{ J}$**, whereas the net work done by **friction is negative** (never zero!) because friction opposes motion on every single meter of both trips.",
              "problem": "Contrast a conservative force (gravity, ideal spring) with a non-conservative force (friction).",
              "answer": "**Conservative** work is **path-independent** (zero around a closed loop); **non-conservative** work depends on path length and dissipates energy as heat."
            },
            {
              "term": "Conservation of Angular Momentum (Spinning Skater Pulling Arms In)",
              "tag": "Rotation",
              "meaning": "**Angular momentum** ($L = I \\omega$) equals rotational inertia ($I$, which measures how far mass sits from the spin axis) multiplied by angular speed ($\\omega$). Whenever there is **zero net external torque**, total angular momentum stays constant ($I_1 \\omega_1 = I_2 \\omega_2$): pulling mass closer to the spin axis shrinks $I$, which forces spin speed $\\omega$ to increase automatically.",
              "application": "Figure skaters spin faster by tucking their arms inward, divers rotate faster in a tight tuck, orbiting satellites maintain pointing stability, and heavy generator flywheels use large moment of inertia $I$ to steady alternating-current (AC) grid frequency during sudden load steps.",
              "twist": "Watch the kinetic energy question! When a skater pulls her arms inward, **angular momentum $L$ stays constant**, her **moment of inertia $I$ decreases**, her **angular speed $\\omega$ rises**, AND her **rotational kinetic energy ($KE = \\frac{1}{2} L \\omega$) INCREASES**—because her arm muscles did positive mechanical work pulling mass inward against outward centrifugal pull.",
              "problem": "Why does a spinning ice skater speed up when pulling their arms inward?",
              "answer": "With zero external torque, angular momentum $L = I\\omega$ stays constant—shrinking moment of inertia $I$ forces angular speed $\\omega$ to increase."
            },
            {
              "term": "Transverse vs. Longitudinal Waves & Velocity–Time Graph Area",
              "tag": "Waves & Motion",
              "meaning": "In a **transverse wave**, the oscillation wiggles **perpendicular** ($90^\\circ$) to the direction the wave travels (light, radio waves, vibrating strings, and water surface ripples). In a **longitudinal wave**, medium particles push back and forth **parallel** to travel direction in alternating compressions and rarefactions (**sound waves in air** and ultrasound). Separately, on a **velocity-versus-time ($v$–$t$) graph**, the **slope** gives **acceleration ($a$)** and the **area under the curve** gives **displacement ($\\Delta x$)**.",
              "application": "Only transverse waves can be **polarized** (used in anti-glare sunglasses and liquid-crystal display screens), whereas longitudinal sound waves cannot be polarized. Engineers integrate the area under $v$–$t$ curves to find elevator travel distances and train braking distances.",
              "twist": "Remember two quick board facts: (1) **Sound in air** is **longitudinal** (never transverse, so it cannot be polarized), while **all electromagnetic waves** (radio, visible light, X-rays) are **transverse**; (2) Area under a **$v$–$t$ graph** equals **displacement**, slope of a **$v$–$t$ graph** equals **acceleration**, and slope of an **$x$–$t$ graph** equals **velocity**.",
              "problem": "Distinguish transverse from longitudinal waves, and state what the area under a velocity–time graph represents.",
              "answer": "**Transverse** vibrates perpendicular to travel (light, string); **longitudinal** vibrates parallel (sound in air). Area under $v$–$t$ equals **displacement**."
            },
            {
              "term": "Optics Deep Cuts (Focal Point $\\to$ Image at Infinity, Moving Mirror $2v$, Myopia vs. Hyperopia vs. Astigmatism)",
              "tag": "Optics",
              "meaning": "Placing a lamp right at a converging mirror or lens's **focal point ($p = f$)** sends outgoing rays out completely parallel, forming **no finite image (image at infinity)**—the exact principle behind automotive headlights and flashlights. Moving a flat mirror at speed $v$ straight toward a stationary object makes the reflected image approach the object at **$2v$**. For human vision errors: **Myopia** (nearsightedness, image focuses **in front** of the retina) needs a **concave / diverging (`-D`)** lens; **Hyperopia** (farsightedness, image focuses **behind** the retina) needs a **convex / converging (`+D`)** lens; and **Astigmatism** (unevenly curved cornea) needs a **cylindrical** lens.",
              "application": "Searchlights place the light source at a parabolic reflector's focal point to project a tight long-distance beam, while optometrists prescribe concave, convex, or cylindrical lenses to shift focus cleanly onto the retina.",
              "twist": "Lock down the three vision corrections cold: **Myopia = Concave (diverging, `-D`)**, **Hyperopia = Convex (converging, `+D`)**, and **Astigmatism = Cylindrical lens**. Also remember that an object sitting at **$p = f$ sends parallel rays to infinity**—it NEVER forms a real image at $2f$!",
              "problem": "What lens corrects myopia (nearsightedness) versus hyperopia (farsightedness), and where does an image form if an object sits right at the focal point?",
              "answer": "**Myopia** uses a **diverging (concave, $-$ D)** lens; **hyperopia** uses a **converging (convex, $+$ D)** lens. An object at $p = f$ forms its image at **infinity**."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
