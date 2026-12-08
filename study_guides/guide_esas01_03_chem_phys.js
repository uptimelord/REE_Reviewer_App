window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-01-03",
  "subject": "ESAS",
  "code": "ESAS 01–03",
  "title": "Chemistry, Physics 1 & Physics 2 Refresher",
  "subtitle": "Plain-English guide to gases, solutions, electrochemistry, fuels, motion, elasticity, gravity, waves, sound, mirrors, lenses, lighting, and 14 deep-cut exam facts—plus Physics Notes typo fixes.",
  "examTag": "Weekly Exam 5 · Sat, Dec 12",
  "readMinutes": 30,
  "practiceHash": "#/ESAS/Chemistry",
  "intro": "Weekly Exam 5 reaches back into Chemistry (ESAS 01), Mechanics (ESAS 02), and Waves & Optics (ESAS 03). Every single formula is presented on its own card with plain-English symbol definitions, general solving steps, common exam twists, and a worked numerical example—starting with the two printed typos you must fix in Excel's Physics Notes.",
  "sections": [
    {
      "id": "phys-errata",
      "heading": "Fix These Two Typos in Your Physics Notes First",
      "blocks": [
        {
          "type": "alert",
          "title": "Wrong Formulas Printed in Excel Physics Notes PDFs",
          "bullets": [
            "`Notes - Physics - Page 04.pdf` (Sound Intensity): prints $\\text{Intensity} = \\text{Power} / \\text{Time}$ — **WRONG!** Sound intensity is power spread over an **area**: **$\\text{Intensity} = \\dfrac{\\text{Power}}{\\text{Area}}$** ($\\text{W/m}^2$).",
            "`Notes - Physics - Page 05.pdf` (Illuminance): prints $E = \\dfrac{1}{s^2}\\cos\\theta$ — the `1` is a typo for capital **$I$** (lamp brightness in candelas): **$E = \\dfrac{I}{s^2}\\cos\\theta$**."
          ]
        }
      ]
    },
    {
      "id": "esas01-gases-solutions",
      "heading": "1. ESAS 01 Chemistry: Gases, Solutions & Properties",
      "lead": "Chemistry problems become easy once you convert every pressure to absolute, every temperature to Kelvin, and keep track of moles.",
      "blocks": [
        {
          "type": "concept",
          "title": "Ideal Gas Law & The Gauge-Pressure / Kelvin Traps",
          "body": "A gas pushes outward on its container walls (**pressure**, $P$) depending on how much gas is inside ($n$ moles), how big the container is ($V$), and how hot it is ($T$). A **pressure gauge** only measures pressure **above** outside air (`psig` = pounds per square inch gauge), so you MUST convert to **absolute pressure** (`psia`) and **Kelvin** before plugging into any gas law!",
          "formulas": [
            {
              "label": "Mandatory Conversions: Absolute Pressure & Kelvin",
              "eq": "\\begin{aligned} P_{\\text{abs}} &= P_{\\text{gauge}} + P_{\\text{atm}} \\\\ T(\\text{K}) &= T(^\\circ\\text{C}) + 273.15 \\end{aligned}",
              "vars": [
                [
                  "$P_{\\text{abs}}$",
                  "true total pressure measured from a complete vacuum (psia, kPa abs, or atm)"
                ],
                [
                  "$P_{\\text{gauge}}$",
                  "reading shown on a tire or tank dial gauge (psig or kPag)"
                ],
                [
                  "$P_{\\text{atm}}$",
                  "outside air pressure: $14.7\\text{ psi} = 101.325\\text{ kPa} = 1\\text{ atm}$"
                ],
                [
                  "$T(\\text{K}), T(^\\circ\\text{C})$",
                  "absolute temperature in Kelvin and everyday temperature in Celsius"
                ]
              ],
              "steps": [
                "Check if the problem says `psig`, `kPag`, or `gauge`—if so, add $+14.7\\text{ psi}$ (or $+101.325\\text{ kPa}$).",
                "Convert every Celsius temperature to Kelvin by adding $+273.15$ (many board problems accept $+273$).",
                "If the question asks for a final **gauge** pressure at the end, subtract $P_{\\text{atm}}$ back out as your very last step."
              ],
              "variations": [
                "**Vacuum gauge:** If a gauge reads vacuum (below outside air), **subtract** it: $P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}}$.",
                "**English temperature scale (Rankine):** If given $^\\circ\\text{F}$, add $+459.67$ to get $^\\circ\\text{R}$ ($T(^\\circ\\text{R}) = T(^\\circ\\text{F}) + 459.67$).",
                "**STP (Standard Temperature & Pressure):** Always means $0^\\circ\\text{C}$ ($273.15\\text{ K}$) and $1\\text{ atm}$."
              ],
              "example": "A tank gauge reads $30.0\\text{ psig}$ at $27.0^\\circ\\text{C}$: $P_{\\text{abs}} = 30.0 + 14.7 =$ **`44.7 psia`**, and $T = 27.0 + 273.15 =$ **`300.15 K`**.",
              "trap": "NEVER plug raw $^\\circ\\text{C}$ or raw `psig` directly into a gas law—doubling $20^\\circ\\text{C}$ to $40^\\circ\\text{C}$ does NOT double the pressure!"
            },
            {
              "label": "Ideal Gas Law",
              "eq": "P V = n R T",
              "vars": [
                [
                  "$P$",
                  "**absolute** pressure (atm or Pa)"
                ],
                [
                  "$V$",
                  "volume of the gas (L if using $R=0.08206$, or $\\text{m}^3$ if using $R=8.314$)"
                ],
                [
                  "$n$",
                  "amount of gas in moles ($n = \\text{mass} / \\text{MW}$; 1 mol at STP fills **$22.414\\text{ L}$**)"
                ],
                [
                  "$R$",
                  "universal gas constant: $0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$ or $8.314\\text{ J}/(\\text{mol}\\cdot\\text{K})$"
                ],
                [
                  "$T$",
                  "**absolute** temperature in Kelvin (K)"
                ]
              ],
              "steps": [
                "Pick one consistent unit system: either `(atm, L, K)` with $R = 0.08206$, or `(Pa, m³, K)` with $R = 8.314$.",
                "Convert given mass to moles ($n = m / \\text{MW}$) if mass is given instead of moles.",
                "Rearrange $PV = nRT$ for the single unknown and plug in all converted values."
              ],
              "variations": [
                "**Finding gas mass:** Substitute $n = m / \\text{MW}$ so $m = (P V \\cdot \\text{MW}) / (R T)$.",
                "**Fast STP shortcut:** At $0^\\circ\\text{C}$ and $1\\text{ atm}$, simply multiply moles by $22.414\\text{ L/mol}$ to get volume instantly.",
                "**Dalton's Partial Pressures:** For a gas mixture in one tank, total pressure equals the sum of individual pressures ($P_{\\text{tot}} = P_A + P_B + \\dots$)."
              ],
              "example": "Find the volume of $n = 2.0\\text{ mol}$ of ideal gas at STP ($P = 1.0\\text{ atm}$, $T = 273.15\\text{ K}$): $V = (2.0 \\times 0.08206 \\times 273.15) / 1.0 =$ **`44.83 L`**."
            },
            {
              "label": "Combined Gas Law (Sealed Tank, Constant Moles)",
              "eq": "\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}",
              "vars": [
                [
                  "$P_1, P_2$",
                  "starting and ending **absolute** pressures (any matching absolute unit: psia, kPa abs, atm)"
                ],
                [
                  "$V_1, V_2$",
                  "starting and ending volumes (any matching volume unit: L, $\\text{m}^3$, $\\text{ft}^3$)"
                ],
                [
                  "$T_1, T_2$",
                  "starting and ending **absolute** temperatures (K or $^\\circ\\text{R}$)"
                ]
              ],
              "steps": [
                "Convert both pressures to **absolute** and both temperatures to **Kelvin** (or Rankine).",
                "Cross out any property held constant (e.g., rigid/sealed tank $\\implies V_1 = V_2$, so drop $V$).",
                "Solve for the missing State-2 quantity, then subtract $P_{\\text{atm}}$ back if asked for gauge pressure."
              ],
              "variations": [
                "**Boyle's Law (constant $T$):** $P_1 V_1 = P_2 V_2$ (squeezing volume in half doubles pressure).",
                "**Charles's Law (constant $P$):** $V_1 / T_1 = V_2 / T_2$ (heating a balloon expands it).",
                "**Gay-Lussac's Law (constant $V$, rigid tank):** $P_1 / T_1 = P_2 / T_2$."
              ],
              "example": "A rigid tank at $30.0\\text{ psig}$ and $27^\\circ\\text{C}$ ($300\\text{ K}$) is heated to $127^\\circ\\text{C}$ ($400\\text{ K}$): $P_{1,\\text{abs}} = 30.0 + 14.7 = 44.7\\text{ psia} \\implies P_{2,\\text{abs}} = 44.7(400/300) = 59.6\\text{ psia}$. Subtract $14.7$ back $\\to$ **`44.9 psig`**.",
              "trap": "Always add $+14.7$ BEFORE multiplying by $T_2/T_1$, and subtract $-14.7$ AFTER!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Gas Density & Graham's Law (Light Gases Escape Faster)",
          "body": "Heavier gas molecules pack more mass into every liter, while lighter molecules zip around much faster at the same temperature. These two formulas handle gas density and pinhole leak (**effusion**) speed:",
          "formulas": [
            {
              "label": "Ideal Gas Density",
              "eq": "\\rho = \\frac{P M}{R T}",
              "vars": [
                [
                  "$\\rho$",
                  "gas density (g/L when using $P$ in atm, $M$ in g/mol, $R = 0.08206$)"
                ],
                [
                  "$P$",
                  "absolute pressure (atm)"
                ],
                [
                  "$M$",
                  "molar mass (molecular weight) of the gas (g/mol)"
                ],
                [
                  "$R$",
                  "universal gas constant ($0.08206\\text{ L}\\cdot\\text{atm}/(\\text{mol}\\cdot\\text{K})$)"
                ],
                [
                  "$T$",
                  "absolute temperature (K)"
                ]
              ],
              "steps": [
                "Find the gas's molar mass $M$ from the periodic table (remember diatomic gases: $\\text{O}_2=32$, $\\text{N}_2=28$, $\\text{H}_2=2$, $\\text{Cl}_2=71$).",
                "Convert pressure to atm and temperature to Kelvin.",
                "Plug into $\\rho = PM/(RT)$ to get density in g/L."
              ],
              "variations": [
                "**Identifying an unknown gas:** Rearrange to $M = \\rho R T / P$ to compute molar mass from measured density.",
                "**Comparing two gases at same $P, T$:** Density is directly proportional to molar mass ($\\rho_1 / \\rho_2 = M_1 / M_2$).",
                "**Heating at constant pressure:** Raising $T$ lowers density (that is why hot air balloons rise!)."
              ],
              "example": "Find the density of oxygen gas ($\\text{O}_2$, $M = 32.0\\text{ g/mol}$) at STP ($P = 1.0\\text{ atm}, T = 273.15\\text{ K}$): $\\rho = (1.0 \\times 32.0) / (0.08206 \\times 273.15) =$ **`1.43 g/L`**."
            },
            {
              "label": "Graham's Law of Effusion (Leak Speed Ratio)",
              "eq": "\\frac{r_1}{r_2} = \\sqrt{\\frac{M_2}{M_1}}",
              "vars": [
                [
                  "$r_1, r_2$",
                  "effusion (escape) speeds of Gas 1 and Gas 2 (any matching speed unit)"
                ],
                [
                  "$M_1, M_2$",
                  "molar masses of Gas 1 and Gas 2 (g/mol) — notice **2 is on top, 1 is on bottom!**"
                ]
              ],
              "steps": [
                "Label the lighter gas as Gas 1 and the heavier gas as Gas 2 so the ratio stays above 1.",
                "Divide the heavier molar mass by the lighter molar mass ($M_2 / M_1$).",
                "Take the square root to get how many times faster the lighter gas escapes."
              ],
              "variations": [
                "**Effusion TIME instead of rate:** Faster gas takes **less** time, so time flips: $t_1 / t_2 = \\sqrt{M_1 / M_2}$ (heavier gas takes longer!).",
                "**Finding an unknown molar mass:** Square both sides: $M_2 = M_1 (r_1 / r_2)^2$.",
                "**Using density instead of molar mass:** Since $\\rho \\propto M$ at the same $P, T$, you can also write $r_1 / r_2 = \\sqrt{\\rho_2 / \\rho_1}$."
              ],
              "example": "Compare Helium ($M_1 = 4\\text{ g/mol}$) vs. sulfur dioxide ($\\text{SO}_2$, $M_2 = 64\\text{ g/mol}$): $r_{\\text{He}} / r_{\\text{SO}_2} = \\sqrt{64 / 4} = \\sqrt{16} =$ **`4` times faster**.",
              "trap": "Do not put $M_1$ on top for rate! Light gas = **bigger** speed ($r_1/r_2$ is **inversely** proportional to $\\sqrt{M}$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Solution Concentration: Molarity ($M$), Molality ($m$) & Normality ($N$)",
          "body": "When you dissolve a substance (**solute**, like salt or acid) into a liquid (**solvent**, like water) to make a **solution**, four clean formulas let you state or convert its strength:",
          "formulas": [
            {
              "label": "Molarity ($M$)",
              "eq": "M = \\frac{\\text{mol solute}}{\\text{L solution}}",
              "vars": [
                [
                  "$M$",
                  "Molarity (mol/L, written as `M`)"
                ],
                [
                  "$\\text{mol solute}$",
                  "moles of dissolved substance ($\\text{mass in g} / \\text{MW}$ )"
                ],
                [
                  "$\\text{L solution}$",
                  "total volume of the finished mixture in **liters** (divide mL by 1000)"
                ]
              ],
              "steps": [
                "Convert solute mass (grams) to moles by dividing by its molar mass (MW).",
                "Convert total solution volume from mL to **liters** (divide by $1000$).",
                "Divide moles by liters to get Molarity ($M$)."
              ],
              "variations": [
                "**Dilution shortcut (adding water):** Total moles stay constant, so $M_1 V_1 = M_2 V_2$ (works in mL or L as long as both match!).",
                "**Finding grams needed:** $\\text{grams} = M \\times V(\\text{L}) \\times \\text{MW}$.",
                "**Temperature sensitivity:** Molarity **changes** slightly with temperature because liquid volume expands when heated."
              ],
              "example": "Dissolving $2.5\\text{ mol}$ of NaCl to make $500\\text{ mL}$ ($0.50\\text{ L}$) of solution gives $M = 2.5 / 0.50 =$ **`5.0 M`**."
            },
            {
              "label": "Molality ($m$) — Temperature-Independent",
              "eq": "m = \\frac{\\text{mol solute}}{\\text{kg solvent}}",
              "vars": [
                [
                  "$m$",
                  "Molality (mol/kg, written as lowercase `m`)"
                ],
                [
                  "$\\text{mol solute}$",
                  "moles of dissolved substance"
                ],
                [
                  "$\\text{kg solvent}$",
                  "mass of the **solvent only** (e.g., water alone) in **kilograms**"
                ]
              ],
              "steps": [
                "Find moles of solute ($\\text{g solute} / \\text{MW}$).",
                "Find the mass of the **solvent alone** (NOT total solution!) and convert grams to kg (divide by $1000$).",
                "Divide moles of solute by kg of solvent."
              ],
              "variations": [
                "**Why exams love Molality:** Because mass does NOT expand when heated, **molality ($m$) stays completely independent of temperature** (unlike Molarity!).",
                "**Colligative properties:** Boiling-point elevation ($\\Delta T_b = i K_b m$) and freezing-point depression ($\\Delta T_f = i K_f m$) ALWAYS use **molality ($m$)**.",
                "**Given total solution mass:** Subtract solute mass first ($\\text{mass solvent} = \\text{mass solution} - \\text{mass solute}$)."
              ],
              "example": "Dissolving $1.5\\text{ mol}$ of sugar in $500\\text{ g}$ ($0.50\\text{ kg}$) of pure water gives $m = 1.5 / 0.50 =$ **`3.0 m`**.",
              "trap": "The denominator of molality is **kg of solvent ONLY**—never liters, and never total solution mass!"
            },
            {
              "label": "Normality ($N$)",
              "eq": "N = M \\times (\\text{eq/mol})",
              "vars": [
                [
                  "$N$",
                  "Normality (equivalents per liter, written as `N`)"
                ],
                [
                  "$M$",
                  "Molarity of the solution (mol/L)"
                ],
                [
                  "$\\text{eq/mol}$",
                  "reactive equivalents per molecule (number of $H^+$ for an acid, $OH^-$ for a base, or electrons transferred in redox)"
                ]
              ],
              "steps": [
                "Find the Molarity $M$ of the acid or base.",
                "Count the reactive units per molecule (`1` for HCl or NaOH; `2` for $\\text{H}_2\\text{SO}_4$ or $\\text{Ca(OH)}_2$; `3` for $\\text{H}_3\\text{PO}_4$).",
                "Multiply $M \\times (\\text{eq/mol})$ to get Normality $N$."
              ],
              "variations": [
                "**Acid-base neutralization (titration):** $N_1 V_1 = N_2 V_2$ works immediately with NO stoichiometry factor needed!",
                "**Reverse conversion:** $M = N / (\\text{eq/mol})$ (for example, $6\\text{ N }\\text{H}_2\\text{SO}_4 = 3\\text{ M}$).",
                "**Monoprotic acids/bases:** When $\\text{eq/mol} = 1$ (like HCl, $\\text{HNO}_3$, NaOH), Normality equals Molarity ($N = M$)."
              ],
              "example": "A $3.0\\text{ M}$ solution of sulfuric acid ($\\text{H}_2\\text{SO}_4$, which donates $2\\; H^+$ ions per mole) has Normality $N = 3.0 \\times 2 =$ **`6.0 N`**."
            },
            {
              "label": "Molarity from Weight Percent & Density (Lab-Bottle Shortcut)",
              "eq": "M = \\frac{10 \\times (\\%\\text{ wt}) \\times \\rho}{\\text{MW}}",
              "vars": [
                [
                  "$M$",
                  "Molarity of the concentrated bottle solution (mol/L)"
                ],
                [
                  "$\\%\\text{ wt}$",
                  "mass percentage written as a plain number (enter `49` for 49%, NOT `0.49`!)"
                ],
                [
                  "$\\rho$",
                  "density (or specific gravity) of the solution in $\\text{g/mL}$"
                ],
                [
                  "$\\text{MW}$",
                  "molar mass (molecular weight) of the solute (g/mol)"
                ]
              ],
              "steps": [
                "Read the weight percent as a whole number (e.g., 49% $\\to 49$) and density in g/mL.",
                "Multiply $10 \\times (\\%\\text{ wt}) \\times \\rho$.",
                "Divide by the solute's molar mass ($\\text{MW}$) to get Molarity directly."
              ],
              "variations": [
                "**Specific gravity (SG) given instead of $\\rho$:** Because water has $\\rho = 1\\text{ g/mL}$, specific gravity equals $\\rho$ in g/mL numerically (e.g., $\\text{SG} = 1.38 \\implies \\rho = 1.38\\text{ g/mL}$).",
                "**Finding Normality directly:** Multiply the resulting $M$ by $(\\text{eq/mol})$.",
                "**Reverse solving for $\\%\\text{ wt}$:** $\\%\\text{ wt} = (M \\times \\text{MW}) / (10 \\times \\rho)$."
              ],
              "example": "Lab bottle of $49\\%$ by mass $\\text{H}_2\\text{SO}_4$ ($\\text{MW} = 98\\text{ g/mol}$) with density $\\rho = 1.38\\text{ g/mL}$: $M = (10 \\times 49 \\times 1.38) / 98 =$ **`6.90 M`**.",
              "trap": "Do NOT enter `0.49` for 49%! The factor `10` in the numerator already accounts for converting percent and mL to liters."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Intensive vs. Extensive Properties (Easy Sample-Size Test)",
          "headers": [
            "Type",
            "Plain-English Test (Cut Sample in Half)",
            "Examples"
          ],
          "rows": [
            [
              "**Intensive**",
              "Stays the **SAME** even if you take only half a cup.",
              "Temperature, density, boiling point, pressure, concentration ($M, m$)."
            ],
            [
              "**Extensive**",
              "Gets cut in **HALF** when you take half the sample.",
              "Mass, volume, total energy, number of moles."
            ]
          ]
        }
      ]
    },
    {
      "id": "esas01-acids-electrochem",
      "heading": "2. ESAS 01 Chemistry: Acids, pH, Stoichiometry & Electrolysis",
      "lead": "How to measure acidity, find which ingredient runs out first in a reaction, and calculate how much metal electric current can plate.",
      "blocks": [
        {
          "type": "concept",
          "title": "Acids, Bases & The pH Scale",
          "body": "**Acids** release $H^+$ ions in water (taste sour, turn blue litmus paper **red**, react with active metals to release $H_2$ gas). **Bases** release $OH^-$ ions (taste bitter, feel slippery, turn red litmus **blue**). The **pH scale** (`0` to `14`, with `7` neutral) compresses tiny $H^+$ concentrations using powers of 10:",
          "formulas": [
            {
              "label": "pH and pOH Definitions",
              "eq": "\\begin{aligned} \\text{pH} &= -\\log_{10}[H^+] \\\\ \\text{pOH} &= -\\log_{10}[OH^-] \\end{aligned}",
              "vars": [
                [
                  "$[H^+]$",
                  "molar concentration (mol/L) of hydrogen ions (acidity)"
                ],
                [
                  "$[OH^-]$",
                  "molar concentration (mol/L) of hydroxide ions (basicity)"
                ],
                [
                  "$\\text{pH}$",
                  "acidity number (`< 7` acidic, `= 7` neutral, `> 7` basic)"
                ]
              ],
              "steps": [
                "Write $[H^+]$ (or $[OH^-]$) in Molarity (mol/L).",
                "Take the base-10 logarithm (`log` button, NOT `ln`!).",
                "Flip the minus sign so the pH comes out as a clean positive number."
              ],
              "variations": [
                "**Reverse solving for $[H^+]$:** Raise 10 to the negative pH: $[H^+] = 10^{-\\text{pH}}$.",
                "**Strong diprotic acid trap:** $0.005\\text{ M }\\text{H}_2\\text{SO}_4$ releases TWO $H^+$ per molecule, so $[H^+] = 2(0.005) = 0.01\\text{ M} \\implies \\text{pH} = 2$.",
                "**Every 1-step pH change = $10\\times$ acidity:** Dropping pH by $\\Delta$ multiplies $[H^+]$ by $10^\\Delta$."
              ],
              "example": "A strong acid solution has $[H^+] = 1.0 \\times 10^{-3}\\text{ M}$: $\\text{pH} = -\\log_{10}(10^{-3}) =$ **`3.0`** (acidic).",
              "trap": "Dropping pH from `5` to `3` is a 2-step drop $\\to [H^+]$ increases by $10^2 = 100\\times$ (NOT $2\\times$!)."
            },
            {
              "label": "Water pH–pOH Balance (at $25^\\circ\\text{C}$)",
              "eq": "\\text{pH} + \\text{pOH} = 14",
              "vars": [
                [
                  "$\\text{pH}$",
                  "hydrogen-ion acidity index (`0` to `14`)"
                ],
                [
                  "$\\text{pOH}$",
                  "hydroxide-ion basicity index (`0` to `14`)"
                ],
                [
                  "$14$",
                  "comes from water's ion constant $K_w = [H^+][OH^-] = 10^{-14}$ at $25^\\circ\\text{C}$"
                ]
              ],
              "steps": [
                "When given a **base** (like NaOH or KOH), compute $\\text{pOH} = -\\log_{10}[OH^-]$ first.",
                "Subtract pOH from `14` to get the pH: $\\text{pH} = 14 - \\text{pOH}$.",
                "Sanity check: a base MUST end up with $\\text{pH} > 7$!"
              ],
              "variations": [
                "**Direct ion-product route:** Compute $[H^+] = 10^{-14} / [OH^-]$, then take $-\\log_{10}[H^+]$—same answer.",
                "**Dividing by 2 for $\\text{Ca(OH)}_2$:** A $0.005\\text{ M }\\text{Ca(OH)}_2$ base produces $[OH^-] = 0.01\\text{ M} \\implies \\text{pOH} = 2 \\implies \\text{pH} = 12$.",
                "**Neutral pure water:** $[H^+] = [OH^-] = 10^{-7}\\text{ M}$, so $\\text{pH} = \\text{pOH} = 7$."
              ],
              "example": "Find the pH of $0.01\\text{ M}$ NaOH: $[OH^-] = 10^{-2}\\text{ M} \\implies \\text{pOH} = 2.0 \\implies \\text{pH} = 14 - 2.0 =$ **`12.0`** (strongly basic).",
              "trap": "The classic base trap: taking $-\\log_{10}(0.01) = 2$ and picking `pH = 2`! For NaOH, `2` is the **pOH**—subtract from 14 to get `pH = 12`."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Limiting Reagent, Percent Yield & Faraday's Law of Electrolysis",
          "body": "In any chemical recipe, the **limiting reagent** is whichever ingredient runs out **first**—it caps the maximum possible product (**Theoretical Yield**). In **electrolysis** (using DC current to coat metal onto a surface, like copper-plating busbars), the mass plated depends directly on total electric charge ($I \\times t$):",
          "formulas": [
            {
              "label": "Percent Yield",
              "eq": "\\%\\text{ Yield} = \\frac{\\text{Actual Product}}{\\text{Theoretical Product}} \\times 100\\%",
              "vars": [
                [
                  "$\\text{Actual Product}$",
                  "amount actually collected and weighed in the lab (g or mol)"
                ],
                [
                  "$\\text{Theoretical Product}$",
                  "maximum possible amount calculated from the **limiting reagent** (same unit)"
                ],
                [
                  "$\\%\\text{ Yield}$",
                  "efficiency of the reaction (always $\\le 100\\%$ for pure product)"
                ]
              ],
              "steps": [
                "Convert each starting reactant to moles and divide by its balanced equation coefficient—the **smallest** number is the **limiting reagent**.",
                "Use ONLY the limiting reagent to calculate the **Theoretical Product** mass.",
                "Divide Actual Product by Theoretical Product and multiply by $100\\%$."
              ],
              "variations": [
                "**Finding actual output:** $\\text{Actual} = \\text{Theoretical} \\times (\\%\\text{ Yield} / 100)$.",
                "**Excess reagent leftover:** Subtract the moles consumed by the limiting reagent from the starting excess moles.",
                "**Matching units:** Works identically whether both amounts are in grams or both are in moles."
              ],
              "example": "A reaction's limiting reagent predicts a theoretical yield of $40\\text{ g}$ of salt, and the lab recovers $34\\text{ g}$: $\\%\\text{ Yield} = (34 / 40) \\times 100\\% =$ **`85%`**."
            },
            {
              "label": "Faraday's Law of Electrolysis",
              "eq": "m = \\frac{I \\, t \\, M}{n \\, F}",
              "vars": [
                [
                  "$m$",
                  "mass of metal plated or gas released (grams)"
                ],
                [
                  "$I$",
                  "steady DC electric current (Amperes, A)"
                ],
                [
                  "$t$",
                  "time current flows (**seconds**, s — convert minutes/hours to seconds!)"
                ],
                [
                  "$M$",
                  "atomic / molar mass of the plated element (g/mol; e.g., Cu $= 63.55$, Ag $= 107.87$, Al $= 26.98$)"
                ],
                [
                  "$n$",
                  "electrons needed per ion (`1` for $\\text{Ag}^+$, `2` for $\\text{Cu}^{2+}$, `3` for $\\text{Al}^{3+}$)"
                ],
                [
                  "$F$",
                  "Faraday's constant $= 96{,}485\\text{ C/mol }e^-$ (often rounded to $96{,}500$ in board problems)"
                ]
              ],
              "steps": [
                "Convert plating time $t$ into **seconds** ($\\text{min} \\times 60$, $\\text{hr} \\times 3600$).",
                "Identify ion charge $n$ from the chemical formula (e.g., $\\text{CuSO}_4 \\to \\text{Cu}^{2+} \\implies n = 2$).",
                "Plug $I, t, M, n, F$ into $m = (I t M) / (n F)$ to get grams plated."
              ],
              "variations": [
                "**Finding plating time $t$ or current $I$:** Rearrange to $t = (m n F) / (I M)$ or $I = (m n F) / (t M)$.",
                "**Two cells wired in series (same charge $I t$):** Mass ratios equal equivalent-weight ratios: $m_1 / m_2 = (M_1 / n_1) / (M_2 / n_2)$.",
                "**Charge given in Coulombs ($Q$):** Replace $I t$ directly with $Q$ ($m = Q M / (n F)$)."
              ],
              "example": "Plating copper from $\\text{Cu}^{2+}$ ($n = 2$, $M = 63.55\\text{ g/mol}$) with $I = 10\\text{ A}$ for $t = 1{,}930\\text{ s}$ ($F = 96{,}500$): $m = (10 \\times 1{,}930 \\times 63.55) / (2 \\times 96{,}500) =$ **`6.355 g`**.",
              "trap": "Forgetting to convert minutes/hours to **seconds** or forgetting the valence $n$ in the denominator are the #1 and #2 mistakes!"
            }
          ],
          "bullets": [
            "**AN OX / RED CAT (Always True!):** **Oxidation** (losing electrons) ALWAYS happens at the **Anode**; **Reduction** (gaining electrons) ALWAYS happens at the **Cathode**—in BOTH discharging batteries (galvanic) AND charging/plating cells (electrolytic), even though the `+` and `-` labels swap!"
          ]
        },
        {
          "type": "concept",
          "title": "Fuel Heating Value (Bomb Calorimeter) & Power Plant Output",
          "body": "Engineers measure how much heat a fuel packs by burning a tiny weighed sample inside a sealed steel **bomb calorimeter** submerged in water, then scale that heating value up to find how many megawatts a real power plant can deliver to the grid:",
          "formulas": [
            {
              "label": "Bomb Calorimeter Gross Calorific Value (GCV)",
              "eq": "\\begin{aligned} Q &= m_w c_w \\Delta T \\\\ \\text{GCV} &= \\frac{Q}{m_{\\text{fuel}}} \\end{aligned}",
              "vars": [
                [
                  "$Q$",
                  "heat released by burning the fuel sample and absorbed by the water bath (J or kJ)"
                ],
                [
                  "$m_w$",
                  "mass of water inside the calorimeter bath (g or kg)"
                ],
                [
                  "$c_w$",
                  "specific heat capacity of water ($4.184\\text{ J/(g}\\cdot^\\circ\\text{C)} = 4.184\\text{ kJ/(kg}\\cdot^\\circ\\text{C)}$)"
                ],
                [
                  "$\\Delta T$",
                  "temperature rise of the water bath ($T_{\\text{final}} - T_{\\text{initial}}$, in $^\\circ\\text{C}$ or K)"
                ],
                [
                  "$\\text{GCV}$",
                  "Gross (Higher) Calorific Value: total heat energy released per unit mass of fuel (kJ/g or MJ/kg)"
                ],
                [
                  "$m_{\\text{fuel}}$",
                  "mass of the small fuel sample burned inside the sealed steel bomb (g or kg)"
                ]
              ],
              "steps": [
                "Calculate total heat absorbed by the water bath: $Q = m_w c_w \\Delta T$ (add the calorimeter's water equivalent $W$ to $m_w$ if given).",
                "Convert $Q$ from Joules to kilojoules by dividing by $1{,}000$ ($1\\text{ kJ} = 1{,}000\\text{ J}$).",
                "Divide total heat $Q$ by the mass of fuel burned ($m_{\\text{fuel}}$) to get $\\text{GCV}$ in kJ/g (note: $1\\text{ kJ/g} = 1\\text{ MJ/kg}$!)."
              ],
              "variations": [
                "**Calorimeter water equivalent ($W$) included:** The metal bomb itself absorbs heat too, so use $Q = (m_w + W) c_w \\Delta T$.",
                "**Net Calorific Value (NCV / LHV) vs. GCV (HHV):** GCV assumes steam formed during burning condenses back to liquid water, giving back extra latent heat; NCV subtracts that steam heat so $\\text{NCV} < \\text{GCV}$.",
                "**Unit equivalence shortcut:** $\\text{kJ/g}$ and $\\text{MJ/kg}$ are numerically **identical** ($37.66\\text{ kJ/g} = 37.66\\text{ MJ/kg}$)."
              ],
              "example": "Burning $m_{\\text{fuel}} = 1.0\\text{ g}$ of coal warms $m_w = 3{,}000\\text{ g}$ of water ($c_w = 4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$) by $\\Delta T = 3^\\circ\\text{C}$: $Q = 3{,}000 \\times 4.184 \\times 3 = 37{,}656\\text{ J} \\approx 37.66\\text{ kJ}$, so $\\text{GCV} = 37.66 / 1.0 =$ **`37.66 kJ/g`**.",
              "trap": "Watch J vs. kJ and g vs. kg! Using $c_w = 4.184\\text{ J/(g}\\cdot^\\circ\\text{C)}$ with $m_w$ in grams gives $Q$ in **Joules**—divide by $1{,}000$ before reporting kJ/g."
            },
            {
              "label": "Power Plant Thermal-to-Electrical Output",
              "eq": "P_{\\text{out}} = \\eta \\, \\dot{m} \\cdot \\text{CV}",
              "vars": [
                [
                  "$P_{\\text{out}}$",
                  "net electrical power output delivered to the grid (W, kW, or MW)"
                ],
                [
                  "$\\eta$",
                  "overall plant thermal efficiency written as a **decimal** (e.g., $25\\% = 0.25$)"
                ],
                [
                  "$\\dot{m}$",
                  "fuel burn rate (mass flow rate) in **kg/s** (divide kg/hr by `3600`!)"
                ],
                [
                  "$\\text{CV}$",
                  "fuel calorific (heating) value (J/kg, kJ/kg, or MJ/kg — sets the unit of $P_{\\text{out}}$)"
                ]
              ],
              "steps": [
                "Convert fuel burn rate into **kg per second** ($\\text{tons/hr} \\times 1{,}000 / 3{,}600 = \\text{kg/s}$; remember $1\\text{ metric ton} = 1{,}000\\text{ kg}$).",
                "Multiply $\\dot{m} \\times \\text{CV}$ to get raw **thermal power input** $P_{\\text{th}}$ (using $\\text{kg/s} \\times \\text{MJ/kg}$ gives **MW** directly!).",
                "Multiply thermal input $P_{\\text{th}}$ by efficiency $\\eta$ (as a decimal) to get net electrical output $P_{\\text{out}}$."
              ],
              "variations": [
                "**Nuclear / steam plant given thermal MW directly:** Skip $\\dot{m} \\cdot \\text{CV}$ and simply multiply $P_{\\text{e}} = \\eta P_{\\text{th}}$ (e.g., a $200\\text{ MW}_{\\text{th}}$ nuclear reactor at $\\eta = 30\\%$ delivers $200 \\times 0.30 =$ **`60 MWe`**!).",
                "**Finding fuel burn rate for a target power:** Rearrange to $\\dot{m} = P_{\\text{out}} / (\\eta \\cdot \\text{CV})$, then multiply by $3{,}600$ to get kg/hr.",
                "**Fast unit pairings:** $\\text{kg/s} \\times \\text{kJ/kg} = \\text{kW}$; $\\text{kg/s} \\times \\text{MJ/kg} = \\text{MW}$."
              ],
              "example": "A biomass plant burns $2\\text{ tons/hr}$ ($\\dot{m} = 2{,}000\\text{ kg} / 3{,}600\\text{ s} = 0.5556\\text{ kg/s}$) of fuel with $\\text{CV} = 15\\text{ MJ/kg}$ at $\\eta = 25\\%$: $P_{\\text{out}} = 0.25 \\times 0.5556 \\times 15 =$ **`2.083 MW`** ($\\approx$ **`2.1 MW`**).",
              "trap": "NEVER plug **tons/hr** straight into the formula! Convert metric tons to kg ($\\times 1{,}000$) and hours to **seconds** ($\\div 3{,}600$) because $1\\text{ W} = 1\\text{ J/s}$."
            }
          ]
        }
      ]
    },
    {
      "id": "esas02-mechanics",
      "heading": "3. ESAS 02 Physics 1: Motion, Forces, Gravity, Energy & Springs",
      "lead": "Physics 1 describes how everyday objects speed up, fall, orbit, collide, and bounce.",
      "blocks": [
        {
          "type": "concept",
          "title": "Constant-Acceleration Kinematics (Straight-Line Motion)",
          "body": "When an object speeds up or slows down at a steady rate ($a$), four clean equations connect starting speed ($v_0$), ending speed ($v$), displacement ($\\Delta x$), acceleration ($a$), and time ($t$). Pick the equation that **leaves out the one variable you neither know nor want**:",
          "formulas": [
            {
              "label": "Velocity–Time Equation (No Displacement Needed)",
              "eq": "v = v_0 + a t",
              "vars": [
                [
                  "$v$",
                  "final velocity after time $t$ (m/s)"
                ],
                [
                  "$v_0$",
                  "initial (starting) velocity (m/s; `0` if starting from rest)"
                ],
                [
                  "$a$",
                  "constant acceleration ($\\text{m/s}^2$; **negative** if slowing down/braking)"
                ],
                [
                  "$t$",
                  "elapsed time (seconds, s)"
                ]
              ],
              "steps": [
                "Pick a positive direction (usually the starting motion direction).",
                "Set $v_0 = 0$ if 'from rest', or $v = 0$ if 'comes to a stop'.",
                "Plug in the 3 knowns and solve for the 1 unknown."
              ],
              "variations": [
                "**Finding braking time:** Set $v = 0$ and use negative $a$, giving $t = -v_0 / a$.",
                "**Ball thrown straight up:** At the highest peak, vertical velocity momentarily hits $v = 0$, so time to peak is $t_{\\text{up}} = v_0 / g$.",
                "**Unit check:** Convert km/h to m/s first by dividing by `3.6` (e.g., $72\\text{ km/h} = 20\\text{ m/s}$)."
              ],
              "example": "A car starting at $v_0 = 5\\text{ m/s}$ accelerates at $a = 3\\text{ m/s}^2$ for $t = 6\\text{ s}$: $v = 5 + 3(6) =$ **`23 m/s`**."
            },
            {
              "label": "Displacement–Time Equation (No Final Velocity Needed)",
              "eq": "\\Delta x = v_0 t + \\frac{1}{2} a t^2",
              "vars": [
                [
                  "$\\Delta x$",
                  "straight-line displacement from start to finish (m)"
                ],
                [
                  "$v_0$",
                  "initial velocity (m/s)"
                ],
                [
                  "$a$",
                  "constant acceleration ($\\text{m/s}^2$; $g = 9.8\\text{ m/s}^2$ downward for free fall)"
                ],
                [
                  "$t$",
                  "elapsed time (s)"
                ]
              ],
              "steps": [
                "Verify that final velocity $v$ is NOT given and NOT asked for.",
                "Keep signs consistent (if up is `+`, gravity is $a = -9.8\\text{ m/s}^2$; if down is `+`, $a = +9.8\\text{ m/s}^2$).",
                "Plug in $v_0, a, t$ and compute $\\Delta x$."
              ],
              "variations": [
                "**Dropped from rest ($v_0 = 0$):** Simplifies to $h = \\frac{1}{2} g t^2$, so fall time is $t = \\sqrt{2h/g}$.",
                "**Projectile motion:** Horizontal distance has $a_x = 0$ ($x = v_{0x} t$), while vertical height uses $y = v_{0y} t - \\frac{1}{2} g t^2$.",
                "**Solving for $t$ when $v_0 \\ne 0$:** Forms a quadratic equation—pick the positive time root $t > 0$."
              ],
              "example": "A wrench is dropped from rest ($v_0 = 0$) with $a = 9.8\\text{ m/s}^2$ for $t = 3\\text{ s}$: $\\Delta x = 0 + \\frac{1}{2}(9.8)(3^2) =$ **`44.1 m`**."
            },
            {
              "label": "Velocity–Displacement Equation (No Time Needed)",
              "eq": "v^2 = v_0^2 + 2 a \\Delta x",
              "vars": [
                [
                  "$v$",
                  "final velocity (m/s)"
                ],
                [
                  "$v_0$",
                  "initial velocity (m/s)"
                ],
                [
                  "$a$",
                  "constant acceleration ($\\text{m/s}^2$; negative when braking)"
                ],
                [
                  "$\\Delta x$",
                  "displacement over which acceleration happens (m)"
                ]
              ],
              "steps": [
                "Use this equation immediately whenever **time $t$ is missing** from the problem.",
                "Give $a$ a **minus sign** whenever the object is slowing down opposite to $v_0$.",
                "Solve for the missing variable (take a square root only if solving for $v$ or $v_0$)."
              ],
              "variations": [
                "**Stopping distance scaling:** Since $\\Delta x = v_0^2 / (2|a|)$, doubling your speed **quadruples ($4\\times$)** your braking distance!",
                "**Maximum height thrown upward:** Set $v = 0$ and $a = -g$ to get $h_{\\max} = v_0^2 / (2g)$.",
                "**Impact speed from drop height $h$:** With $v_0 = 0$, $v = \\sqrt{2 g h}$ (independent of mass!)."
              ],
              "example": "A truck at $v_0 = 20\\text{ m/s}$ brakes at $a = -4\\text{ m/s}^2$ until it stops ($v = 0$): $0 = 20^2 + 2(-4)\\Delta x \\implies \\Delta x = 400 / 8 =$ **`50 m`**.",
              "trap": "**Average velocity** $= \\text{Displacement} / \\text{Time}$ (equals **$0$** if you return to your starting point!). **Average speed** $= \\text{Total Distance} / \\text{Time}$."
            },
            {
              "label": "Average-Velocity Displacement (No Acceleration Needed)",
              "eq": "\\Delta x = \\frac{v_0 + v}{2} \\, t",
              "vars": [
                [
                  "$\\Delta x$",
                  "displacement during the time interval (m)"
                ],
                [
                  "$v_0, v$",
                  "initial and final velocities (m/s)"
                ],
                [
                  "$t$",
                  "elapsed time (s)"
                ]
              ],
              "steps": [
                "Confirm acceleration is constant (even if its value $a$ is unknown).",
                "Average the starting and ending speeds: $(v_0 + v)/2$.",
                "Multiply that average speed by time $t$."
              ],
              "variations": [
                "**Stopping from speed $v_0$ in time $t$:** Since $v = 0$, distance is simply $\\Delta x = \\frac{1}{2} v_0 t$.",
                "**Finding time without $a$:** Rearrange to $t = 2 \\Delta x / (v_0 + v)$.",
                "**Two-stage motion:** Never average across two different accelerations—apply the formula separately to each stage and add the displacements."
              ],
              "example": "A train accelerates smoothly from $v_0 = 10\\text{ m/s}$ to $v = 30\\text{ m/s}$ in $t = 8\\text{ s}$: $\\Delta x = \\frac{10 + 30}{2}(8) = 20 \\times 8 =$ **`160 m`**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Elevator Apparent Weight, Work-Energy & Collisions",
          "body": "**Work** means a force pushing an object along its direction of motion—adding or removing **kinetic energy** (energy of motion). In isolated **collisions**, total **momentum** ($m v$) is ALWAYS conserved, even when objects smash and stick together.",
          "formulas": [
            {
              "label": "Elevator Scale Reading (Apparent Weight)",
              "eq": "N = m(g \\pm a)",
              "vars": [
                [
                  "$N$",
                  "normal force: what a bathroom scale or cable tension reads (Newtons, N)"
                ],
                [
                  "$m$",
                  "mass of the person or crate (kg — stays constant everywhere!)"
                ],
                [
                  "$g$",
                  "gravity on Earth ($9.8\\text{ m/s}^2$)"
                ],
                [
                  "$a$",
                  "magnitude of the elevator's acceleration ($\\text{m/s}^2$): use **`+a`** if accelerating **UP**, **`-a`** if accelerating **DOWN**"
                ]
              ],
              "steps": [
                "Decide the direction of **acceleration** (NOT just motion!): speeding up going up OR slowing down going down = accelerating **UP** (`+a`).",
                "Speeding up going down OR slowing down going up = accelerating **DOWN** (`-a`).",
                "Multiply mass $m$ by $(g + a)$ or $(g - a)$."
              ],
              "variations": [
                "**Constant velocity (up OR down):** $a = 0$, so the scale reads normal weight $N = m g$!",
                "**Snapped cable (free fall):** $a = g$ downward, so $N = m(g - g) = 0\\text{ N}$ (weightless!).",
                "**Cable tension:** Exact same formula gives the elevator cable tension $T = m(g \\pm a)$."
              ],
              "example": "An $80\\text{ kg}$ crate rides in an elevator accelerating upward at $a = 2.2\\text{ m/s}^2$: $N = 80(9.8 + 2.2) = 80(12.0) =$ **`960 N`**.",
              "trap": "Moving upward at **steady speed** means $a = 0$ ($N = mg$), NOT $m(g+a)$! Only **acceleration** changes apparent weight."
            },
            {
              "label": "Work-Energy Theorem",
              "eq": "W_{\\text{net}} = \\Delta KE = \\frac{1}{2} m v_f^2 - \\frac{1}{2} m v_i^2",
              "vars": [
                [
                  "$W_{\\text{net}}$",
                  "total net work done by all forces on the object (Joules, J)"
                ],
                [
                  "$\\Delta KE$",
                  "change in kinetic energy ($KE_{\\text{final}} - KE_{\\text{initial}}$) (J)"
                ],
                [
                  "$m$",
                  "mass of the moving object (kg)"
                ],
                [
                  "$v_i, v_f$",
                  "initial and final speeds (m/s)"
                ]
              ],
              "steps": [
                "Compute initial kinetic energy $KE_i = \\frac{1}{2} m v_i^2$ and final kinetic energy $KE_f = \\frac{1}{2} m v_f^2$.",
                "Subtract **final minus initial**: $W_{\\text{net}} = KE_f - KE_i$.",
                "Keep the sign: `+` means energy was added (speeding up); `-` means energy was removed (braking/friction)."
              ],
              "variations": [
                "**Work to stop a moving object ($v_f = 0$):** Always **negative**: $W_{\\text{net}} = -KE_i$ (e.g., stopping $45\\text{ J}$ takes **$-45\\text{ J}$** of work!).",
                "**Force perpendicular to motion:** Work is **$0\\text{ J}$** ($W = F d \\cos 90^\\circ = 0$, like gravity acting on a flat-rolling cart).",
                "**Spinning wheel (rotational KE):** Replace $m, v$ with moment of inertia $I$ and angular speed $\\omega$ (rad/s): $KE_{\\text{rot}} = \\frac{1}{2} I \\omega^2$."
              ],
              "example": "A $4\\text{ kg}$ block speeds up from $v_i = 2\\text{ m/s}$ to $v_f = 6\\text{ m/s}$: $W_{\\text{net}} = \\frac{1}{2}(4)(6^2) - \\frac{1}{2}(4)(2^2) = 72 - 8 =$ **`64 J`**."
            },
            {
              "label": "Conservation of Linear Momentum (Collisions)",
              "eq": "m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}",
              "vars": [
                [
                  "$m_1, m_2$",
                  "masses of the two colliding objects (kg)"
                ],
                [
                  "$v_{1i}, v_{2i}$",
                  "velocities **before** collision (m/s — use `-` for opposite direction!)"
                ],
                [
                  "$v_{1f}, v_{2f}$",
                  "velocities **after** collision (m/s)"
                ]
              ],
              "steps": [
                "Pick right as `+` and left as `-` so opposite-moving objects carry opposite signs.",
                "Sum total momentum before the crash: $p_{\\text{before}} = m_1 v_{1i} + m_2 v_{2i}$.",
                "Set it equal to total momentum after the crash and solve for the unknown final velocity."
              ],
              "variations": [
                "**Sticking (completely inelastic) collision:** Both move together at one shared speed $v_f = (m_1 v_{1i} + m_2 v_{2i}) / (m_1 + m_2)$.",
                "**Kinetic energy lost in a crash:** Compute $KE_{\\text{before}} - KE_{\\text{after}}$ (never zero when objects stick together!).",
                "**Elastic collision ($e = 1$):** BOTH momentum AND kinetic energy are conserved; relative approach speed equals relative separation speed."
              ],
              "example": "A $4\\text{ kg}$ cart at $6\\text{ m/s}$ hits and sticks to a stationary $2\\text{ kg}$ cart: $v_f = (4 \\times 6 + 0)/(4 + 2) =$ **`4 m/s`**. Kinetic energy drops from $\\frac{1}{2}(4)(6^2) = 72\\text{ J}$ to $\\frac{1}{2}(6)(4^2) = 48\\text{ J}$, so **`24 J` is lost** to heat and sound.",
              "trap": "Momentum is conserved in ALL isolated collisions, **but kinetic energy is conserved ONLY in elastic collisions ($e = 1$)**!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Gravity, Satellites, Kepler's 3rd Law & Springs (SHM)",
          "body": "Gravity weakens with the **square** of distance from a planet's **center** ($1/r^2$). In **Simple Harmonic Motion (SHM)** (like a mass bouncing smoothly on a spring), how fast it oscillates depends ONLY on spring stiffness and mass—NEVER on how far you pull it back!",
          "formulas": [
            {
              "label": "Circular Orbit Speed",
              "eq": "v_{\\text{orbit}} = \\sqrt{\\frac{G M}{r}}",
              "vars": [
                [
                  "$v_{\\text{orbit}}$",
                  "steady speed needed to stay in a circular orbit (m/s)"
                ],
                [
                  "$G$",
                  "universal gravitational constant ($6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$)"
                ],
                [
                  "$M$",
                  "mass of the central planet or star (kg; for Earth, $G M_E \\approx 3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2$)"
                ],
                [
                  "$r$",
                  "distance from the planet's **center**: $r = R_{\\text{planet}} + h$ (m)"
                ]
              ],
              "steps": [
                "Always add the planet's radius $R_E$ to the satellite's altitude $h$ to get center-distance $r = R_E + h$.",
                "Convert $r$ from km to **meters** (multiply by $1000$).",
                "Compute $\\sqrt{GM / r}$ (notice the satellite's own mass cancels out completely!)."
              ],
              "variations": [
                "**Higher orbit = slower speed:** Doubling center-distance $r$ cuts orbital speed by $1/\\sqrt{2}$.",
                "**Surface-gravity shortcut:** Since $g_0 = G M / R_E^2$, you can write $v_{\\text{orbit}} = \\sqrt{g_0 R_E^2 / r}$.",
                "**Mass independence:** A 10 kg CubeSat and a 400-ton space station at the same $r$ orbit at the exact same speed!"
              ],
              "example": "A satellite orbits Earth at center-distance $r = 7.0 \\times 10^6\\text{ m}$ ($G M_E = 3.986 \\times 10^{14}\\text{ m}^3/\\text{s}^2$): $v_{\\text{orbit}} = \\sqrt{3.986 \\times 10^{14} / (7.0 \\times 10^6)} =$ **`7.55 km/s`**."
            },
            {
              "label": "Escape Velocity",
              "eq": "v_{\\text{escape}} = \\sqrt{\\frac{2 G M}{r}} = \\sqrt{2}\\, v_{\\text{orbit}}",
              "vars": [
                [
                  "$v_{\\text{escape}}$",
                  "minimum launch speed to break free of a planet's gravity forever (m/s)"
                ],
                [
                  "$G, M$",
                  "gravitational constant and mass of the planet"
                ],
                [
                  "$r$",
                  "starting distance from the planet's **center** (m)"
                ],
                [
                  "$v_{\\text{orbit}}$",
                  "circular orbit speed at that exact same center-distance $r$ (m/s)"
                ]
              ],
              "steps": [
                "If you already know circular orbit speed at that height, simply multiply by $\\sqrt{2} \\approx 1.414$.",
                "Otherwise plug $G, M,$ and center-distance $r$ into $\\sqrt{2GM / r}$.",
                "Sanity check: from Earth's surface, escape speed is famously **$11.2\\text{ km/s}$**."
              ],
              "variations": [
                "**Surface-gravity shortcut:** From a planet's surface ($r = R$), $v_{\\text{escape}} = \\sqrt{2 g R}$.",
                "**Comparing two planets:** $v_{e2} / v_{e1} = \\sqrt{(M_2 / M_1)(R_1 / R_2)}$.",
                "**Direction independence:** Ignoring air drag, escape speed is the same regardless of launch angle (as long as you don't hit the planet)."
              ],
              "example": "For the satellite already orbiting at $v_{\\text{orbit}} = 7.55\\text{ km/s}$ ($r = 7.0 \\times 10^6\\text{ m}$), the speed needed to escape Earth from that orbit is $v_{\\text{escape}} = \\sqrt{2}(7.546) =$ **`10.67 km/s`**."
            },
            {
              "label": "Weight at Altitude (Inverse-Square Gravity)",
              "eq": "W = W_0 \\left(\\frac{R_E}{r}\\right)^2",
              "vars": [
                [
                  "$W$",
                  "gravitational weight at center-distance $r$ (N)"
                ],
                [
                  "$W_0$",
                  "weight on the planet's surface (N)"
                ],
                [
                  "$R_E$",
                  "radius of Earth (or the planet)"
                ],
                [
                  "$r$",
                  "distance from Earth's **center**: **$r = R_E + h$** (radius PLUS altitude $h$!)"
                ]
              ],
              "steps": [
                "Convert altitude $h$ above the surface into total distance from the **center**: $r = R_E + h$.",
                "Form the clean ratio $R_E / r$ (many exam problems give $h$ as a multiple of $R_E$ so $R_E$ cancels!).",
                "Square that ratio and multiply by surface weight $W_0$."
              ],
              "variations": [
                "**Gravity $g$ at altitude:** Uses the exact same scaling: $g = g_0 (R_E / r)^2$.",
                "**Finding altitude for a target weight:** Rearrange to $r = R_E \\sqrt{W_0 / W}$, then **subtract $R_E$** to get altitude $h = r - R_E$!",
                "**Mass never changes:** Only **weight ($W$)** drops with altitude; **mass ($m$)** in kg stays identical."
              ],
              "example": "A satellite weighs $W_0 = 900\\text{ N}$ on Earth's surface. At altitude $h = 2 R_E$, distance from Earth's center is $r = R_E + 2 R_E = 3 R_E$, so $W = 900(1/3)^2 = 900/9 =$ **`100 N`**.",
              "trap": "Altitude $h = 2 R_E$ means center-distance $r = 3 R_E$ (NOT $2 R_E$!)—always add $+1 R_E$ first!"
            },
            {
              "label": "Kepler's 3rd Law (Orbital Period Ratio)",
              "eq": "\\left(\\frac{T_2}{T_1}\\right)^2 = \\left(\\frac{r_2}{r_1}\\right)^3",
              "vars": [
                [
                  "$T_1, T_2$",
                  "orbital periods (time for 1 full orbit) of Satellite 1 and Satellite 2 (any matching time unit: hours, days, years)"
                ],
                [
                  "$r_1, r_2$",
                  "average orbital radii (center-to-center distances) of Satellite 1 and Satellite 2 (any matching distance unit)"
                ]
              ],
              "steps": [
                "Check that both satellites orbit the **same** central body (e.g., both orbit Earth, or both orbit the Sun).",
                "Compute the radius ratio $r_2 / r_1$ (make sure both are center-to-center distances!).",
                "Raise $(r_2 / r_1)$ to the $3/2$ power (cube it, then take the square root) and multiply by $T_1$."
              ],
              "variations": [
                "**Solving for unknown radius $r_2$:** Take the cube root of $(T_2 / T_1)^2$: $r_2 = r_1 (T_2 / T_1)^{2/3}$.",
                "**Easy unit trick:** For planets orbiting the Sun, if $r$ is in AU and $T$ is in Earth years, simply use $T^2 = r^3$!",
                "**Geosynchronous orbit:** Period $T = 24\\text{ hr}$ matches Earth's spin so the satellite hovers over one spot."
              ],
              "example": "Satellite 2 orbits at $4\\times$ the center-distance of Satellite 1 ($r_2 / r_1 = 4$): $T_2 / T_1 = 4^{3/2} = (\\sqrt{4})^3 = 2^3 =$ **`8` times longer period**."
            },
            {
              "label": "Spring Oscillation Frequency (SHM)",
              "eq": "f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}",
              "vars": [
                [
                  "$f$",
                  "oscillation frequency: full back-and-forth cycles per second (Hz)"
                ],
                [
                  "$k$",
                  "spring stiffness constant (N/m)"
                ],
                [
                  "$m$",
                  "attached mass bouncing on the spring (kg)"
                ]
              ],
              "steps": [
                "Convert mass to **kg** and spring constant to **N/m**.",
                "Divide $k$ by $m$ and take the square root (that gives angular frequency $\\omega = \\sqrt{k/m}$ in rad/s).",
                "Divide by $2\\pi$ to get frequency $f$ in Hz (or flip $T = 1/f = 2\\pi\\sqrt{m/k}$ for period)."
              ],
              "variations": [
                "**Period $T$ of a spring:** $T = 2\\pi\\sqrt{m/k}$—quadrupling mass $m$ doubles the period $T$.",
                "**Amplitude independence:** Pulling a spring twice as far does **NOT** change its frequency $f$ or period $T$!",
                "**Simple pendulum contrast:** $T = 2\\pi\\sqrt{L/g}$ depends ONLY on length $L$ and gravity $g$—mass cancels out!"
              ],
              "example": "A $m = 1\\text{ kg}$ mass bounces on a $k = 100\\text{ N/m}$ spring: $f = \\frac{1}{2\\pi}\\sqrt{100/1} = \\frac{10}{2\\pi} =$ **`1.59 Hz`**."
            },
            {
              "label": "Maximum Speed in Simple Harmonic Motion (SHM)",
              "eq": "v_{\\max} = \\omega A = 2\\pi f A",
              "vars": [
                [
                  "$v_{\\max}$",
                  "fastest speed of the mass, reached right at the middle equilibrium point $x = 0$ (m/s)"
                ],
                [
                  "$\\omega$",
                  "angular frequency $= 2\\pi f = \\sqrt{k/m}$ (rad/s)"
                ],
                [
                  "$f$",
                  "oscillation frequency (Hz)"
                ],
                [
                  "$A$",
                  "amplitude: maximum stretch distance from the center point (**meters**, m)"
                ]
              ],
              "steps": [
                "Convert amplitude $A$ from cm to **meters** (divide by $100$).",
                "Find $\\omega$ from either $2\\pi f$ or $\\sqrt{k/m}$.",
                "Multiply $\\omega \\times A$ to get $v_{\\max}$."
              ],
              "variations": [
                "**Maximum acceleration (at the outer endpoints $x = \\pm A$):** $a_{\\max} = \\omega^2 A$.",
                "**Peak-to-peak distance trap:** If a problem says total travel from far left to far right is $10\\text{ cm}$, the amplitude $A$ is **half** of that ($5\\text{ cm}$!).",
                "**Half-period timing:** Going from maximum stretch ($+A$) to maximum compression ($-A$) takes **half a period ($T/2$)**."
              ],
              "example": "A mass oscillates at $f = 2.0\\text{ Hz}$ with amplitude $A = 5\\text{ cm} = 0.05\\text{ m}$: $v_{\\max} = 2\\pi(2.0)(0.05) =$ **`0.628 m/s`**."
            }
          ],
          "bullets": [
            "**SHM key spots:** Fastest speed is at the **center** ($x = 0, a = 0$); zero speed and highest acceleration are at the **ends** ($x = \\pm A$). Going from max stretch to max compression is **half a period ($T/2$)**."
          ]
        },
        {
          "type": "concept",
          "title": "Elasticity & Simple Harmonic Motion (Young's Modulus, Poisson's Ratio & Pendulum)",
          "body": "Pulling on a solid metal rod stretches it slightly lengthwise and pinches it slightly thinner sideways—just like a very stiff spring. Meanwhile, a **simple pendulum** swings back and forth with a steady rhythm set ONLY by its length and local gravity:",
          "formulas": [
            {
              "label": "Young's Modulus (Stiffness & Elastic Stress–Strain)",
              "eq": "\\sigma = E \\varepsilon",
              "vars": [
                [
                  "$\\sigma$",
                  "axial stress: pulling or pushing force per unit cross-sectional area ($\\sigma = F / A$, in Pascals, $\\text{Pa} = \\text{N/m}^2$)"
                ],
                [
                  "$E$",
                  "Young's modulus (modulus of elasticity): material stiffness (Pa or GPa; stiffer metal = larger $E$)"
                ],
                [
                  "$\\varepsilon$",
                  "axial strain: fractional stretch ($\\varepsilon = \\Delta L / L_0$, unitless decimal — divide percent by $100$!)"
                ]
              ],
              "steps": [
                "Convert any percentage strain into a plain decimal first (e.g., $0.1\\% \\to 0.001$; $0.2\\% \\to 0.002$).",
                "Match stiffness and stress units ($1\\text{ MPa} = 10^6\\text{ Pa}$; $1\\text{ GPa} = 10^9\\text{ Pa}$).",
                "Multiply $E \\times \\varepsilon$ to find required stress $\\sigma$ (or divide $\\sigma / E$ to find strain $\\varepsilon$)."
              ],
              "variations": [
                "**Total elongation ($\\Delta L$) of a bar or cable:** Substitute $\\sigma = F/A$ and $\\varepsilon = \\Delta L / L_0$ to get $\\Delta L = (F L_0) / (A E)$.",
                "**Valid ONLY in the elastic region (Hooke's Law):** Once stress exceeds the yield strength, the metal permanently bends and $\\sigma = E \\varepsilon$ no longer applies.",
                "**Finding required pulling force $F$:** Multiply stress by cross-sectional area $A$ in $\\text{m}^2$: $F = \\sigma A$."
              ],
              "example": "A copper rod with Young's modulus $E = 1.1 \\times 10^{11}\\text{ Pa}$ is strained by $0.1\\%$ ($\\varepsilon = 0.001$): required stress is $\\sigma = (1.1 \\times 10^{11})(0.001) =$ **$1.1 \\times 10^8\\text{ Pa}$** (`110 MPa`).",
              "trap": "Do NOT plug `0.1` for a $0.1\\%$ strain! Percent means divide by $100$, so $0.1\\% = 0.1 / 100 = 0.001$."
            },
            {
              "label": "Poisson's Ratio (Sideways Squeeze)",
              "eq": "\\nu = -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{long}}}",
              "vars": [
                [
                  "$\\nu$",
                  "Poisson's ratio: unitless measure of sideways thinning when pulled (most metals $\\approx 0.25$ to $0.35$; rubber $\\approx 0.50$)"
                ],
                [
                  "$\\varepsilon_{\\text{lat}}$",
                  "lateral (sideways) strain $= \\Delta d / d_0$ (negative when the rod gets thinner!)"
                ],
                [
                  "$\\varepsilon_{\\text{long}}$",
                  "longitudinal (axial) strain $= \\Delta L / L_0$ (positive when stretched longer)"
                ]
              ],
              "steps": [
                "Identify the axial strain $\\varepsilon_{\\text{long}}$ (positive for stretching/tension, negative for squishing/compression).",
                "Rearrange to solve for lateral strain: $\\varepsilon_{\\text{lat}} = -\\nu \\, \\varepsilon_{\\text{long}}$.",
                "Keep the minus sign—when a bar gets longer (`+`), its width/diameter gets smaller (`-`)!"
              ],
              "variations": [
                "**Change in diameter ($\\Delta d$):** Multiply lateral strain by starting diameter: $\\Delta d = \\varepsilon_{\\text{lat}} \\cdot d_0 = -\\nu \\, \\varepsilon_{\\text{long}} \\, d_0$.",
                "**Compression (squishing a pillar):** Axial strain is negative ($\\varepsilon_{\\text{long}} < 0$), so lateral strain turns **positive**—the pillar bulges outward!",
                "**Physical limits for ordinary isotropic solids:** Lies between $0$ (cork—barely bulges!) and $0.5$ (incompressible rubber—constant volume)."
              ],
              "example": "A steel bar ($\\nu = 0.30$) is stretched axially by $\\varepsilon_{\\text{long}} = 0.002$ ($0.2\\%$ longer): its sideways strain is $\\varepsilon_{\\text{lat}} = -(0.30)(0.002) =$ **`-0.0006`** (it gets **`0.06%`** thinner).",
              "trap": "Never drop the minus sign in $\\nu = -\\varepsilon_{\\text{lat}} / \\varepsilon_{\\text{long}}$! Pulling makes $\\varepsilon_{\\text{long}} > 0$ and $\\varepsilon_{\\text{lat}} < 0$, so the minus sign keeps $\\nu$ positive."
            },
            {
              "label": "Simple Pendulum Period",
              "eq": "T = 2\\pi\\sqrt{\\frac{L}{g}}",
              "vars": [
                [
                  "$T$",
                  "period: time for one full back-and-forth swing (seconds, s)"
                ],
                [
                  "$L$",
                  "length of the pendulum string from pivot to bob center (**meters**, m)"
                ],
                [
                  "$g$",
                  "local gravitational acceleration ($9.8\\text{ m/s}^2$ on Earth; $\\approx 1.62\\text{ m/s}^2$ on the Moon)"
                ]
              ],
              "steps": [
                "Convert pendulum length $L$ into **meters** (divide cm by $100$).",
                "Divide $L$ by local gravity $g$, then take the square root.",
                "Multiply by $2\\pi$ to get the full round-trip period $T$ in seconds."
              ],
              "variations": [
                "**Mass & small-angle independence:** Making the bob $10\\times$ heavier does **NOTHING** to $T$—mass $m$ cancels out completely (for small swings $\\lesssim 15^\\circ$)!",
                "**Length scaling ($T \\propto \\sqrt{L}$):** You must make a pendulum **$4\\times$ longer** to double its period $T$.",
                "**Moving to the Moon (weaker $g$):** Smaller $g$ makes $T$ **longer**, so a pendulum clock runs **slower** on the Moon! Rearranging gives $g = 4\\pi^2 L / T^2$."
              ],
              "example": "A simple pendulum of length $L = 1.5\\text{ m}$ swings on Earth ($g = 9.8\\text{ m/s}^2$): $T = 2\\pi\\sqrt{1.5 / 9.8} =$ **`2.458 s`** ($\\approx$ **`2.46 s`**).",
              "trap": "One full period $T$ is **there AND back**—crossing from left to right only takes **half a period ($T/2$)**! Ignore any bob mass given as a distractor."
            }
          ]
        }
      ]
    },
    {
      "id": "esas03-waves-sound-optics",
      "heading": "4. ESAS 03 Physics 2: Waves, Sound, Mirrors, Lenses & Lighting",
      "lead": "How sound gets quieter with distance, how light bends inside glass fiber, how eyeglasses fix vision, and how bright a lamp lights up a workbench.",
      "blocks": [
        {
          "type": "concept",
          "title": "Waves Crossing Media, Sound Intensity, Decibels & Echoes",
          "body": "When light or sound enters a new material (like air into glass), its **frequency ($f$)** stays locked by the source—ONLY its speed ($v$) and wavelength ($\\lambda$) change. Human ears sense loudness on a powers-of-10 scale called **decibels (dB)**.",
          "formulas": [
            {
              "label": "Wave Speed Equation",
              "eq": "v = f \\lambda",
              "vars": [
                [
                  "$v$",
                  "wave speed in the medium (m/s; sound in room air $\\approx 340\\text{ m/s}$, light in vacuum $c = 3 \\times 10^8\\text{ m/s}$ )"
                ],
                [
                  "$f$",
                  "frequency: waves passing per second (Hz — **never changes when crossing into a new medium!**)"
                ],
                [
                  "$\\lambda$",
                  "wavelength: distance from one wave crest to the next (m)"
                ]
              ],
              "steps": [
                "Convert frequency to Hz (`kHz` $\\times 10^3$, `MHz` $\\times 10^6$) and wavelength to meters (`nm` $\\times 10^{-9}$).",
                "Rearrange $v = f\\lambda$ for the unknown ($\\lambda = v/f$ or $f = v/\\lambda$).",
                "Plug in values and verify units."
              ],
              "variations": [
                "**Echo / sonar round-trip distance:** Sound travels to the wall AND back, so one-way distance is **$d = v t / 2$** (do not forget to divide by 2!).",
                "**Period form:** Since $f = 1/T$, you can also write $v = \\lambda / T$.",
                "**Entering a new material:** $f$ stays fixed, so $v_1 / \\lambda_1 = v_2 / \\lambda_2$."
              ],
              "example": "A sound wave in air ($v = 340\\text{ m/s}$) has frequency $f = 680\\text{ Hz}$: $\\lambda = 340 / 680 =$ **`0.50 m`**.",
              "trap": "For **echoes**, sound makes a round trip—ALWAYS divide total travel distance by `2`: $d = v t / 2$!"
            },
            {
              "label": "Refractive Index & Wavelength Shift",
              "eq": "n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda_{\\text{med}}}",
              "vars": [
                [
                  "$n$",
                  "refractive index of the material (unitless, always $\\ge 1$; air $\\approx 1$, water $\\approx 1.33$, glass $\\approx 1.5$)"
                ],
                [
                  "$c$",
                  "speed of light in vacuum ($3.0 \\times 10^8\\text{ m/s}$ )"
                ],
                [
                  "$v$",
                  "slower speed of light inside the material (m/s)"
                ],
                [
                  "$\\lambda_0, \\lambda_{\\text{med}}$",
                  "light wavelength in vacuum/air vs. shorter wavelength inside the material (nm or m)"
                ]
              ],
              "steps": [
                "Remember that entering a denser medium ($n > 1$) slows light down and shrinks its wavelength by the exact same factor $n$.",
                "Divide vacuum speed $c$ by $n$ to get $v$, and divide vacuum wavelength $\\lambda_0$ by $n$ to get $\\lambda_{\\text{med}}$.",
                "Keep frequency $f$ **completely unchanged**."
              ],
              "variations": [
                "**Snell's Law of Refraction:** When light crosses at angle $\\theta_1$ into medium $n_2$, $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$.",
                "**Crossing between two materials:** $v_1 / v_2 = \\lambda_1 / \\lambda_2 = n_2 / n_1$.",
                "**Color dispersion:** In glass, violet/blue has a slightly higher $n$ than red, so violet slows down and bends **MOST** in a prism."
              ],
              "example": "Orange light with $\\lambda_0 = 600\\text{ nm}$ enters glass ($n = 1.50$): its speed slows to $v = (3.0 \\times 10^8) / 1.50 =$ **$2.0 \\times 10^8\\text{ m/s}$** and its wavelength shrinks to $\\lambda_{\\text{med}} = 600 / 1.50 =$ **`400 nm`** (while frequency stays locked!)."
            },
            {
              "label": "Sound Intensity (Fixed from Physics Notes Page 04!)",
              "eq": "I = \\frac{P}{A} = \\frac{P}{4\\pi r^2}",
              "vars": [
                [
                  "$I$",
                  "sound intensity: power passing through each square meter (**$\\text{W/m}^2$**)"
                ],
                [
                  "$P$",
                  "total acoustic power emitted by the source (Watts, W)"
                ],
                [
                  "$A$",
                  "perpendicular surface area the sound spreads over ($\\text{m}^2$; for an open point source, a sphere $A = 4\\pi r^2$)"
                ],
                [
                  "$r$",
                  "distance from the sound source (m)"
                ]
              ],
              "steps": [
                "Confirm power $P$ is in Watts and distance $r$ is in meters.",
                "Calculate the spherical shell area $A = 4\\pi r^2$ (or hemisphere $2\\pi r^2$ if resting on flat ground and stated).",
                "Divide $P$ by $A$ to get intensity $I$ in $\\text{W/m}^2$."
              ],
              "variations": [
                "**Inverse-square distance ratio:** Doubling distance $r$ cuts intensity $I$ to $1/4$ ($I_2 / I_1 = (r_1 / r_2)^2$).",
                "**Power from known intensity:** $P = I \\times 4\\pi r^2$.",
                "**Physics Notes Page 04 fix:** Ignore the printed typo `Power / Time`—intensity is ALWAYS **Power / Area**!"
              ],
              "example": "A point speaker radiates $P = 4\\pi\\text{ W}$ ($\\approx 12.57\\text{ W}$) uniformly in all directions. At $r = 10\\text{ m}$: $I = (4\\pi) / (4\\pi \\times 10^2) = 1 / 100 =$ **$0.01\\text{ W/m}^2$**."
            },
            {
              "label": "Decibel Sound Level ($\\beta$)",
              "eq": "\\beta = 10 \\log_{10}\\!\\left(\\frac{I}{I_0}\\right)",
              "vars": [
                [
                  "$\\beta$",
                  "sound level in decibels (dB)"
                ],
                [
                  "$I$",
                  "sound intensity (**MUST be in $\\text{W/m}^2$**!)"
                ],
                [
                  "$I_0$",
                  "hearing threshold (faintest sound a human ear can hear) $= 10^{-12}\\text{ W/m}^2$"
                ]
              ],
              "steps": [
                "Check intensity units FIRST: if given $\\text{W/cm}^2$, multiply by **$10^4$** to convert to $\\text{W/m}^2$!",
                "Divide $I$ by $I_0 = 10^{-12}\\text{ W/m}^2$.",
                "Take $\\log_{10}$ of that ratio and multiply by `10`."
              ],
              "variations": [
                "**Adding $N$ identical separate machines/speakers:** Intensities add ($N \\cdot I$), so decibels increase by **$+10\\log_{10}(N)\\text{ dB}$** (2 identical engines add $+3\\text{ dB}$; 10 add $+10\\text{ dB}$!).",
                "**Reverse solving for intensity $I$:** $I = I_0 \\cdot 10^{\\beta / 10}$.",
                "**Adding two unequal dB levels:** Convert BOTH to $I$, add $I_{\\text{tot}} = I_1 + I_2$, then convert back to dB—never add dB directly!"
              ],
              "example": "Given $I = 10^{-8}\\text{ W/cm}^2$: first convert to $\\text{W/m}^2$ by multiplying by $10^4 \\to I = 10^{-4}\\text{ W/m}^2$. Then $\\beta = 10\\log_{10}(10^{-4} / 10^{-12}) = 10\\log_{10}(10^8) =$ **`80 dB`**.",
              "trap": "Never skip converting $\\text{W/cm}^2 \\to \\text{W/m}^2$ (multiply by $10^4$, because $1\\text{ m}^2 = 10{,}000\\text{ cm}^2$)!"
            },
            {
              "label": "Sound Level Drop with Distance",
              "eq": "\\beta_2 - \\beta_1 = 20 \\log_{10}\\!\\left(\\frac{r_1}{r_2}\\right)",
              "vars": [
                [
                  "$\\beta_1, \\beta_2$",
                  "decibel levels at starting distance $r_1$ and new distance $r_2$ (dB)"
                ],
                [
                  "$r_1, r_2$",
                  "starting and new distances from the sound source (any matching length unit)"
                ]
              ],
              "steps": [
                "Put the **starting** distance $r_1$ on top and the **new** distance $r_2$ on the bottom.",
                "Take $\\log_{10}(r_1 / r_2)$ and multiply by **`20`** (the factor 20 comes from $10 \\times 2$ because intensity drops as $1/r^2$!).",
                "Add that change (negative if walking farther away) to $\\beta_1$ to get $\\beta_2$."
              ],
              "variations": [
                "**Fast mental benchmarks:** Doubling distance ($r_2 = 2 r_1$) drops sound by **$-6\\text{ dB}$**; going $10\\times$ farther drops sound by **$-20\\text{ dB}$**!",
                "**Solving for safe distance $r_2$:** Rearrange to $r_2 = r_1 \\cdot 10^{(\\beta_1 - \\beta_2)/20}$.",
                "**Walking closer ($r_2 < r_1$):** Ratio $r_1 / r_2 > 1$, so $\\log$ is positive and dB goes UP."
              ],
              "example": "A generator reads $\\beta_1 = 95\\text{ dB}$ at $r_1 = 5\\text{ m}$. Walking to $r_2 = 50\\text{ m}$ ($10\\times$ farther): $\\beta_2 = 95 + 20\\log_{10}(5/50) = 95 - 20 =$ **`75 dB`**."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Standing Waves in Pipes & Single-Slit Diffraction",
          "body": "When waves bounce inside a narrow tube or squeeze through a tiny slit, they overlap with themselves (**interference**)—creating pure musical notes in pipes and bright/dark spreading bands in light:",
          "formulas": [
            {
              "label": "Closed-Open Pipe Standing Waves (One End Closed, One Open)",
              "eq": "f_1 = \\frac{v}{4L}, \\quad f_n = n f_1 \\quad (n = 1, 3, 5, \\dots)",
              "vars": [
                [
                  "$f_1$",
                  "fundamental (lowest resonant) frequency of the pipe (Hz)"
                ],
                [
                  "$v$",
                  "speed of sound in air ($\\approx 340\\text{ m/s}$ at room temperature)"
                ],
                [
                  "$L$",
                  "length of the air column inside the pipe (**meters**, m)"
                ],
                [
                  "$n$",
                  "harmonic number: **ODD integers ONLY** ($1, 3, 5, \\dots$) because the closed end forces a node and the open end forces an antinode"
                ]
              ],
              "steps": [
                "Check the pipe ends: **one closed, one open** uses $4L$ in the denominator (one quarter-wavelength fits inside: $L = \\lambda_1 / 4$).",
                "Plug sound speed $v$ (m/s) and pipe length $L$ (m) into $f_1 = v / (4L)$.",
                "For higher harmonics (overtones), multiply $f_1$ by **odd numbers only**: $3 f_1$ (3rd harmonic / 1st overtone), $5 f_1$ (5th harmonic), etc."
              ],
              "variations": [
                "**Open-open pipe (BOTH ends open) or guitar string:** Uses **$2L$** instead of $4L$: $f_1 = v / (2L)$, and allows **ALL** integer harmonics ($n = 1, 2, 3, \\dots$)!",
                "**Doubling pipe length $L$:** Because $f_1 \\propto 1/L$, doubling $L$ cuts $f_1$ in **half** (a lower pitch).",
                "**Fundamental wavelength:** For a closed-open pipe, $\\lambda_1 = 4L$ (for an open-open pipe, $\\lambda_1 = 2L$)."
              ],
              "example": "A pipe closed at one end has length $L = 0.85\\text{ m}$ in air ($v = 340\\text{ m/s}$): $f_1 = 340 / (4 \\times 0.85) = 340 / 3.40 =$ **`100 Hz`** (next resonant pitch is $3 f_1 = 300\\text{ Hz}$). Doubling the pipe length to $L = 1.70\\text{ m}$ halves the fundamental to $f_1 = 340 / (4 \\times 1.70) =$ **`50 Hz`**.",
              "trap": "Closed-open pipes have **NO even harmonics** ($2 f_1, 4 f_1$ are impossible!). Also never confuse $v/(4L)$ (one end closed) with $v/(2L)$ (both ends open)."
            },
            {
              "label": "Single-Slit Diffraction Central Maximum (Full Angular Width)",
              "eq": "2\\theta = \\frac{2\\lambda}{a}",
              "vars": [
                [
                  "$2\\theta$",
                  "**full** angular width of the bright central band, from the first dark fringe on one side to the first dark fringe on the other (**radians**, rad)"
                ],
                [
                  "$\\theta$",
                  "**half**-angular width from dead center to the first dark fringe ($\\theta \\approx \\lambda / a$, in radians)"
                ],
                [
                  "$\\lambda$",
                  "wavelength of the light (**meters**, m — convert nm by $\\times 10^{-9}$)"
                ],
                [
                  "$a$",
                  "width of the single slit (**meters**, m — convert mm by $\\times 10^{-3}$)"
                ]
              ],
              "steps": [
                "Convert BOTH wavelength $\\lambda$ and slit width $a$ to **meters** ($\\text{nm} \\times 10^{-9}$, $\\text{mm} \\times 10^{-3}$).",
                "Check whether the question asks for the **full width** ($2\\theta = 2\\lambda / a$) or center-to-first-dark **half-width** ($\\theta = \\lambda / a$).",
                "Compute $2\\lambda / a$—the small-angle rule ($\\sin\\theta \\approx \\theta$) gives the answer directly in **radians**."
              ],
              "variations": [
                "**Linear width ($W$) on a screen at distance $L$:** Multiply full angular width by screen distance: $W = L (2\\theta) = 2 \\lambda L / a$.",
                "**Dark fringe locations:** Occur at $a \\sin\\theta_m = m \\lambda$ for $m = \\pm 1, \\pm 2, \\dots$ (for a **single slit**, $m\\lambda$ marks **DARK** fringes, opposite to a double slit!).",
                "**Narrower slit = WIDER spread:** Shrinking slit width $a$ spreads the central bright band **wider** ($2\\theta \\propto 1/a$)."
              ],
              "example": "Light with $\\lambda = 600\\text{ nm}$ ($6.0 \\times 10^{-7}\\text{ m}$) passes through a single slit of width $a = 0.1\\text{ mm}$ ($1.0 \\times 10^{-4}\\text{ m}$): full angular width of the central bright maximum is $2\\theta = 2(6.0 \\times 10^{-7}) / (1.0 \\times 10^{-4}) =$ **`0.012 rad`**.",
              "trap": "Watch the half-width trap! $\\theta = \\lambda / a = 0.006\\text{ rad}$ is ONLY the **HALF-width** (from center to one dark edge)—you MUST multiply by $2$ to get the **full angular width** ($2\\theta = 0.012\\text{ rad}$)!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Total Internal Reflection (Fiber Optics), Photons & Illumination",
          "body": "When light tries to exit a denser material (higher $n_1$, like glass core) into a less dense one (lower $n_2$, like cladding) at an angle steeper than the **critical angle ($\\theta_c$)**, it reflects **100% back inside**—this is how fiber-optic internet traps light. For a lamp lighting a flat workbench at slant angle $\\theta$, brightness weakens with slant distance squared AND with tilt angle:",
          "formulas": [
            {
              "label": "Critical Angle for Total Internal Reflection (TIR)",
              "eq": "\\sin\\theta_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2)",
              "vars": [
                [
                  "$\\theta_c$",
                  "critical angle measured from the perpendicular normal line (degrees)"
                ],
                [
                  "$n_1$",
                  "refractive index of the **denser** starting medium (e.g., glass core or water)"
                ],
                [
                  "$n_2$",
                  "refractive index of the **less dense** outside medium (e.g., cladding or air $= 1.0$)"
                ]
              ],
              "steps": [
                "Verify light is moving from **higher $n_1$ to lower $n_2$** (TIR is impossible going from air into glass!).",
                "Put the **smaller** index $n_2$ on top and the **larger** index $n_1$ on the bottom (ratio must be $< 1$).",
                "Take $\\arcsin(n_2 / n_1)$ in degree mode to get $\\theta_c$."
              ],
              "variations": [
                "**Glass-to-air boundary ($n_2 = 1$):** Simplifies to $\\sin\\theta_c = 1 / n_1$.",
                "**Condition for TIR to happen:** The incoming angle $\\theta_i$ (measured from the normal) must be **strictly greater** than $\\theta_c$ ($\\theta_i > \\theta_c$).",
                "**Fiber-optic Numerical Aperture (NA):** $\\text{NA} = \\sqrt{n_1^2 - n_2^2}$ measures how wide a light cone the fiber can accept."
              ],
              "example": "Fiber-optic core has $n_1 = 1.60$ and cladding has $n_2 = 1.20$: $\\sin\\theta_c = 1.20 / 1.60 = 0.75 \\implies \\theta_c = \\arcsin(0.75) =$ **`48.59°`**.",
              "trap": "If your calculator gives a Math Error on $\\arcsin$, you flipped $n_1$ and $n_2$—the smaller index ALWAYS goes on top!"
            },
            {
              "label": "Photon Energy (Light Packets)",
              "eq": "E_{\\text{photon}} = h f = \\frac{h c}{\\lambda}",
              "vars": [
                [
                  "$E_{\\text{photon}}$",
                  "energy carried by one single light packet/photon (Joules, J)"
                ],
                [
                  "$h$",
                  "Planck's constant $= 6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$"
                ],
                [
                  "$f$",
                  "frequency of the light wave (Hz)"
                ],
                [
                  "$c$",
                  "speed of light in vacuum ($3.0 \\times 10^8\\text{ m/s}$ )"
                ],
                [
                  "$\\lambda$",
                  "wavelength of the light (**meters**, m — convert nm by $\\times 10^{-9}$)"
                ]
              ],
              "steps": [
                "If given frequency $f$, use $E = hf$; if given wavelength $\\lambda$, convert to **meters** and use $E = hc / \\lambda$.",
                "Compute $E_{\\text{photon}}$ in Joules.",
                "If the question asks for electron-volts (eV), divide Joules by $1.602 \\times 10^{-19}\\text{ J/eV}$."
              ],
              "variations": [
                "**Color ranking:** Shorter wavelength (violet / blue / UV) = **higher** frequency = **MORE** photon energy; red / IR = longer $\\lambda$ = less energy.",
                "**Photoelectric effect:** A photon knocks an electron off metal only if $E_{\\text{photon}}$ exceeds the metal's work function $\\phi$ ($KE_{\\max} = hf - \\phi$).",
                "**Fast eV shortcut:** $E(\\text{eV}) \\approx 1240 / \\lambda(\\text{nm})$."
              ],
              "example": "Find the energy of one green photon with $\\lambda = 500\\text{ nm} = 5.0 \\times 10^{-7}\\text{ m}$: $E = (6.626 \\times 10^{-34})(3.0 \\times 10^8) / (5.0 \\times 10^{-7}) =$ **$3.98 \\times 10^{-19}\\text{ J}$**."
            },
            {
              "label": "Horizontal Surface Illuminance (Fixed from Physics Notes Page 05!)",
              "eq": "E = \\frac{I}{s^2}\\cos\\theta = \\frac{I}{h^2}\\cos^3\\theta",
              "vars": [
                [
                  "$E$",
                  "illuminance: brightness landing on the surface in **lux** ($\\text{lx} = \\text{lm/m}^2$)"
                ],
                [
                  "$I$",
                  "luminous intensity of the lamp in **candelas** (cd — fixes the `1` typo in Physics Notes Page 05!)"
                ],
                [
                  "$s$",
                  "diagonal slant distance from lamp to target point (m; $s = \\sqrt{h^2 + d^2} = h / \\cos\\theta$)"
                ],
                [
                  "$h$",
                  "vertical height of the lamp straight above the floor/table (m)"
                ],
                [
                  "$\\theta$",
                  "tilt angle between the light ray and the vertical normal line (degrees)"
                ]
              ],
              "steps": [
                "Sketch the right triangle: vertical height $h$, horizontal offset $d$, and slant hypotenuse $s = \\sqrt{h^2 + d^2}$.",
                "Find $\\cos\\theta = h / s$ (or use the given angle $\\theta$ directly).",
                "Use $E = (I / s^2)\\cos\\theta$ if you know slant distance $s$, OR $E = (I / h^2)\\cos^3\\theta$ if you know vertical height $h$ and angle $\\theta$."
              ],
              "variations": [
                "**Directly under the lamp ($\\theta = 0^\\circ, \\cos 0^\\circ = 1$):** Simplifies to $E = I / h^2$.",
                "**Two lamps lighting one point:** Calculate $E_1$ and $E_2$ separately and simply add them ($E_{\\text{tot}} = E_1 + E_2$).",
                "**English units (foot-candles):** If distances are in feet instead of meters, the same formula gives illuminance in **foot-candles (fc)**."
              ],
              "example": "A lamp of $I = 400\\text{ cd}$ hangs at vertical height $h = 2\\text{ m}$ and lights a point at angle $\\theta = 60^\\circ$ (slant distance $s = 2 / \\cos 60^\\circ = 4\\text{ m}$): $E = (400 / 4^2)\\cos 60^\\circ = 25 \\times 0.5 =$ **`12.5 lx`** (matching $(400 / 2^2)(0.5^3) = 12.5\\text{ lx}$).",
              "trap": "Physics Notes Page 05 accidentally printed `1` instead of capital **$I$**—always put luminous intensity $I$ (cd) in the numerator!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Mirrors, Lenses & Eyeglass Prescriptions (Diopters)",
          "body": "Three compact equations handle ALL spherical mirrors, thin lenses, and eyeglass prescriptions—the whole secret is getting the `+` and `-` signs right:",
          "formulas": [
            {
              "label": "Mirror & Thin-Lens Equation",
              "eq": "\\frac{1}{p} + \\frac{1}{q} = \\frac{1}{f}",
              "vars": [
                [
                  "$p$",
                  "object distance: how far the real object sits from the mirror or lens (always **`+`**)"
                ],
                [
                  "$q$",
                  "image distance: **`+` = real image** (can be projected on a screen); **`-` = virtual image** (looks like it sits behind the mirror/lens)"
                ],
                [
                  "$f$",
                  "focal length: **`+` = converging** (concave mirror / convex lens); **`-` = diverging** (convex mirror / concave lens)"
                ]
              ],
              "steps": [
                "Assign the sign of $f$ FIRST: `+` for converging (concave mirror or convex lens), `-` for diverging (convex mirror or concave lens).",
                "Keep $p$ and $f$ in the **same** length unit (both cm or both m).",
                "Solve for $1/q = 1/f - 1/p$, then **flip (take reciprocal)** to get $q$!"
              ],
              "variations": [
                "**Radius of curvature ($R$) for spherical mirrors:** $f = R / 2$ (same `+` or `-` sign as $f$).",
                "**Universal Diverging Rule:** A **convex mirror** (car side mirror) or **concave lens** ALWAYS makes a **virtual ($q<0$), upright, reduced** image for any real object.",
                "**Object at infinity ($p \\to \\infty$):** $1/p = 0$, so image forms right at the focal point ($q = f$)."
              ],
              "example": "A converging (convex) lens has $f = +10\\text{ cm}$ and an object sits at $p = 30\\text{ cm}$: $\\frac{1}{q} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30} \\implies q =$ **`+15 cm`** (positive $q$ means a **real** image on the far side of the lens).",
              "trap": "Do NOT stop after computing $1/f - 1/p$—remember to press $x^{-1}$ (take the reciprocal) to get $q$!"
            },
            {
              "label": "Lateral Magnification",
              "eq": "M = -\\frac{q}{p}",
              "vars": [
                [
                  "$M$",
                  "magnification factor: **`+`** means upright, **`-`** means upside-down (inverted); $|M| > 1$ enlarged, $|M| < 1$ shrunk"
                ],
                [
                  "$q$",
                  "signed image distance from the mirror/lens equation (keep its `+` or `-` sign!)"
                ],
                [
                  "$p$",
                  "object distance (`+`, same unit as $q$)"
                ]
              ],
              "steps": [
                "Plug in $q$ WITH its exact sign (if $q$ is negative, the two minus signs cancel to make $M$ positive = upright!).",
                "Divide $-q$ by $p$ to get $M$.",
                "Read image height directly from $h_i = M \\cdot h_o$."
              ],
              "variations": [
                "**Real vs. virtual pairing (single mirror/lens):** Real image ($q > 0$) is ALWAYS **inverted** ($M < 0$); virtual image ($q < 0$) is ALWAYS **upright** ($M > 0$).",
                "**Given magnification in word problems:** 'Upright and $3\\times$ larger' means $M = +3 \\implies q = -3p$; 'inverted and $3\\times$ larger' means $M = -3 \\implies q = +3p$.",
                "**Plane (flat) mirror:** Always gives $q = -p$ and $M = +1$ (virtual, upright, exact same size)."
              ],
              "example": "Continuing the convex lens example ($p = 30\\text{ cm}, q = +15\\text{ cm}$): $M = -15 / 30 =$ **`-0.50`** (image is **half-size** and **upside-down**)."
            },
            {
              "label": "Eyeglass Lens Power (Diopters)",
              "eq": "P_{\\text{lens}} = \\frac{1}{f} = \\frac{1}{p} + \\frac{1}{q}",
              "vars": [
                [
                  "$P_{\\text{lens}}$",
                  "prescription lens power in **diopters (D)** (`+D` converging for far-sightedness; `-D` diverging for near-sightedness)"
                ],
                [
                  "$f$",
                  "focal length in **METERS** (never cm!)"
                ],
                [
                  "$p$",
                  "where the person **wants** to look, in **METERS** (normal reading $= 0.25\\text{ m}$; distant stars $= \\infty$)"
                ],
                [
                  "$q$",
                  "**NEGATIVE** distance of the person's eye limit in **METERS** (always `-` because glasses form a **virtual** image!)"
                ]
              ],
              "steps": [
                "Convert ALL distances from cm to **meters** first (divide by $100$).",
                "Make $q$ **NEGATIVE**: for **Hyperopia** (far-sighted), $p = 0.25\\text{ m}$ and $q = -(\\text{near point in m})$; for **Myopia** (near-sighted), $p = \\infty$ ($1/p = 0$) and $q = -(\\text{far point in m})$.",
                "Plug into $P_{\\text{lens}} = 1/p + 1/q$ to get diopters (D)."
              ],
              "variations": [
                "**Myopia (near-sighted) shortcut:** $P = -1 / (\\text{far point in m})$ (always a **negative** diverging lens!).",
                "**Hyperopia (far-sighted):** Always requires a **positive** converging lens (`+D`).",
                "**Two thin lenses touching:** Their powers simply add: $P_{\\text{total}} = P_1 + P_2$."
              ],
              "example": "A far-sighted person's near point is $100\\text{ cm}$ ($1.00\\text{ m}$) and they want to read at $p = 25\\text{ cm}$ ($0.25\\text{ m}$). Set virtual image $q = -1.00\\text{ m}$: $P_{\\text{lens}} = 1/0.25 + 1/(-1.00) = 4 - 1 =$ **`+3.0 D`**.",
              "trap": "Always convert cm to **meters** before calculating diopters, and ALWAYS keep $q$ **negative** for corrective eyeglass virtual images!"
            },
            {
              "label": "Moving Plane Mirror Image Speed",
              "eq": "v_{\\text{image}} = 2 v_{\\text{mirror}}",
              "vars": [
                [
                  "$v_{\\text{image}}$",
                  "speed of the reflected image relative to the **stationary object / ground** (m/s)"
                ],
                [
                  "$v_{\\text{mirror}}$",
                  "speed of the flat mirror moving straight toward or away from the stationary object (m/s)"
                ]
              ],
              "steps": [
                "Confirm the object is standing still and the flat mirror moves straight toward (or away from) it.",
                "Remember why the factor `2` appears: the image sits the same distance $d$ behind the mirror as the object sits in front, so object-to-image spacing is **$2d$**—shrinking $d$ by $v$ every second shrinks $2d$ by **$2v$** every second!",
                "Multiply $v_{\\text{mirror}}$ by `2` to get the image speed toward the stationary object."
              ],
              "variations": [
                "**Person walks toward a STATIONARY mirror at speed $v$:** The image walks toward the mirror at $v$, so the image closes in on **the person** at relative speed **$2v$**.",
                "**Both object and mirror moving along the normal:** Use $v_{\\text{image}} = 2 v_{\\text{mirror}} - v_{\\text{object}}$ (keeping `+` / `-` direction signs!).",
                "**Mirror sliding sideways (parallel to its own face):** Distance $d$ never changes, so the image does **NOT** move ($v_{\\text{image}} = 0$)."
              ],
              "example": "A flat plane mirror moves straight toward a stationary object at $v_{\\text{mirror}} = 1.5\\text{ m/s}$: the reflected image approaches the stationary object at $v_{\\text{image}} = 2(1.5) =$ **`3.0 m/s`**.",
              "trap": "Check what the speed is measured relative to! Relative to the **moving mirror itself**, the image approaches at $v_{\\text{mirror}}$ ($1.5\\text{ m/s}$); relative to the **stationary object / room**, the image moves at **$2 v_{\\text{mirror}}$** ($3.0\\text{ m/s}$)!"
            }
          ],
          "bullets": [
            "**Universal Diverging Rule:** A **convex mirror** (car side mirror) or **concave lens** ALWAYS makes a **virtual, upright, reduced** image for any real object."
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "5. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "High-yield conceptual traps, quirky unit comparisons, and everyday engineering facts that show up on Chemistry and Physics exams without needing a calculator.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "14 Must-Know Chemistry & Physics Deep Cuts",
          "intro": "Each card strips a tricky exam concept down to plain everyday English, shows where engineers actually use it, and flags the exact twist that catches unprepared test-takers.",
          "items": [
            {
              "term": "Radiation Units: Becquerel (Bq) vs. Curie (Ci) vs. Gray (Gy) vs. Sievert (Sv)",
              "tag": "Nuclear Units",
              "meaning": "**Becquerel (Bq)** and **Curie (Ci)** measure **radioactivity**—how many unstable atoms decay per second ($1\\text{ Bq} = 1\\text{ decay/s}$; $1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}$). **Gray (Gy)** measures raw **absorbed energy** per kilogram of tissue ($1\\text{ Gy} = 1\\text{ J/kg}$). **Sievert (Sv)** measures **biological harm** by weighting the Gray for how damaging each ray type is.",
              "application": "Hospital radiologists track patient X-ray safety in millisieverts (mSv), cancer therapy machines deliver exact Grays to tumors, and nuclear plants monitor radioactive leak activity in Becquerels.",
              "twist": "Don't mix up **activity** vs. **dose**! **Bq** is the SI unit of radioactivity ($1\\text{ decay/s}$), **Gy** is absorbed energy ($\\text{J/kg}$), and **Sv** is health-risk dose—an exam favorite asks which SI unit equals $1\\text{ decay/s}$ (**Becquerel**)."
            },
            {
              "term": "Radioactive Penetration & Shielding: Alpha, Beta & Gamma Rays",
              "tag": "Nuclear",
              "meaning": "**Alpha ($\\alpha$)** particles are heavy helium nuclei ($^4_2\\text{He}$, $+2$ charge)—slow and easily blocked by a **sheet of paper** or human skin. **Beta ($\\beta$)** particles are fast electrons ($-1$ charge)—stopped by **thin aluminum** or plastic. **Gamma ($\\gamma$)** rays are pure high-energy light photons (no mass, no charge)—deepest penetration, needing **thick lead or concrete**.",
              "application": "Household smoke detectors safely use a tiny alpha emitter whose beam breaks when smoke enters, while nuclear reactors and hospital X-ray rooms line walls with lead and thick concrete to block gamma rays.",
              "twist": "Penetration power goes **$\\alpha < \\beta < \\gamma$**, while **ionizing (local tissue-damage) power** runs the exact opposite way: **$\\alpha > \\beta > \\gamma$**! Alpha is harmless outside your skin, yet the most dangerous if swallowed or inhaled."
            },
            {
              "term": "Anode = Oxidation in EVERY Electrochemical Cell (AN OX / RED CAT)",
              "tag": "Electrochemistry",
              "meaning": "**Oxidation** (losing electrons—**OIL**: Oxidation Is Loss) ALWAYS happens at the **Anode** (**AN OX**). **Reduction** (gaining electrons—**RIG**: Reduction Is Gain) ALWAYS happens at the **Cathode** (**RED CAT**). That rule NEVER changes, whether a cell is discharging power or being recharged.",
              "application": "Used to trace electron flow in car batteries, lithium-ion phone cells, copper electroplating of electrical busbars, and sacrificial zinc anodes that stop underground steel pipes from rusting.",
              "twist": "The **`+` and `-` polarity signs FLIP**, which tricks everyone! In a **galvanic (discharging) battery**, the anode is **negative (`-`)**; in an **electrolytic (charging/plating) cell**, the anode is **positive (`+`)**—yet **oxidation ALWAYS stays at the anode**!"
            },
            {
              "term": "Primary vs. Secondary Batteries (Dry Cell vs. Rechargeable)",
              "tag": "Batteries",
              "meaning": "A **primary battery** uses a one-way chemical reaction—once its chemicals run out, you discard it (alkaline AA/AAA, zinc-carbon dry cells). A **secondary battery** uses a reversible chemical reaction—pushing electric current backward recharges it hundreds of times (lead-acid, lithium-ion, NiMH).",
              "application": "Primary dry cells power low-drain remotes, flashlights, and wall clocks; secondary batteries run smartphones, electric vehicles, solar storage banks, and substation DC backup systems.",
              "twist": "Board questions often name a **zinc-carbon dry cell** or **alkaline cell** and ask its class—it is a **primary** (non-rechargeable) battery, whereas **lead-acid** and **Li-ion** are **secondary** (rechargeable) batteries."
            },
            {
              "term": "Natural Gas (Methane) vs. LPG (Propane & Butane)",
              "tag": "Fuels",
              "meaning": "**Natural gas** is mostly **methane ($\\text{CH}_4$)**—lighter than air (rises if leaked) and piped straight into homes and power plants. **LPG (Liquefied Petroleum Gas)** is a pressurized mix of **propane ($\\text{C}_3\\text{H}_8$) and butane ($\\text{C}_4\\text{H}_{10}$)**—heavier than air, easily squished into liquid inside steel kitchen cylinders.",
              "application": "Natural gas drives clean combined-cycle gas-turbine power plants (like Batangas plants fed by Malampaya gas); LPG fuels household cooking stoves, portable torches, and warehouse forklifts.",
              "twist": "Pure methane and LPG are naturally **odorless**—suppliers inject tiny traces of foul-smelling sulfur compounds (**mercaptans**) purely so people smell leaks early. Also memorize: **Natural gas = Methane**; **LPG = Propane + Butane**!"
            },
            {
              "term": "Crystal Unit Cells & Atoms per Cell (SC = 1, BCC = 2, FCC = 4, HCP = 6)",
              "tag": "Crystals",
              "meaning": "Solid metals stack atoms in repeating 3D boxes called **unit cells**. Because corner, face, and edge atoms are shared with neighboring boxes, each cell's true net atom count is: **Simple Cubic (SC) = `1`**, **Body-Centered Cubic (BCC) = `2`**, **Face-Centered Cubic (FCC) = `4`**, and **Hexagonal Close-Packed (HCP) = `6`**.",
              "application": "Atomic packing directly sets how bendable a metal is: **FCC** metals (copper, aluminum, gold, silver) pack tightly (`74%`) and draw easily into electrical wires; **BCC** (room-temp iron) is strong; **HCP** (magnesium, zinc, titanium) is harder to bend cold.",
              "twist": "Don't count cube corners as `1` whole atom each! Each of the 8 corners contributes only **$1/8$** ($8 \\times 1/8 = 1$): SC $= 1$, BCC $= 1 + 1_{\\text{center}} = 2$, FCC $= 1 + 6(1/2)_{\\text{faces}} = 4$. Both **FCC and HCP** tie for highest packing efficiency (**`74%`**) and coordination number (**`12`**)."
            },
            {
              "term": "Why Copper & Aluminum Resistivity Rises with Heat and Impurities (Phonons & Impurity Scattering)",
              "tag": "EE Materials",
              "meaning": "Electric current in a metal wire is a stream of free electrons gliding through neat rows of metal atoms. Heating the wire makes those atoms shake harder (**thermal vibrations / phonons**), and mixing in foreign atoms (**impurities** or alloys) breaks up the neat rows—both act like obstacles that **scatter** electrons and raise electrical resistance.",
              "application": "Electrical cables use ultra-pure `99.9%+` copper or EC-grade aluminum, and wiring ampacity tables derate (lower) safe current limits in hot weather because hotter conductors suffer higher $I^2 R$ heat loss.",
              "twist": "Metals and semiconductors behave **oppositely** when heated! In **metals** (Cu, Al), heat **INCREASES** resistivity (positive temperature coefficient) due to phonon scattering; in **semiconductors** (Si, Ge) and carbon, heat frees many more charge carriers so resistivity **DROPS** (negative temperature coefficient)!"
            },
            {
              "term": "Electron Affinity vs. Electronegativity vs. Ionization Energy + Electron Mass ($5.4858 \\times 10^{-4}\\text{ amu}$), Isotopes & Periodic Groups",
              "tag": "Atomic Trivia",
              "meaning": "**Ionization energy** is the energy needed to **rip** an electron off a gas atom; **electron affinity** is the energy change when an isolated gas atom **grabs** an extra electron; **electronegativity** is how strongly an atom tugs shared electrons inside a **chemical bond** (Fluorine is #1!). An electron's mass is just **$5.4858 \\times 10^{-4}\\text{ amu}$** ($\\approx 1/1836$ of a proton). **Isotopes** share the **same protons** (same element) but have **different neutrons** (different mass).",
              "application": "Electronegativity predicts whether atoms form an ionic salt or a covalent molecule, while periodic groups let engineers pick materials fast: Group 1 = reactive alkali metals, Group 17 = halogens (F, Cl), Group 18 = inert noble gases (He, Ne, Ar) used to shield welding arcs and fill lamps.",
              "twist": "Keep these quick trivia pairs straight: **Electron Affinity** = isolated atom gaining an $e^-$ vs. **Electronegativity** = tugging shared $e^-$ in a bond; **Group (column)** = same valence electrons & similar behavior vs. **Period (row)** = same number of electron shells; **Isotopes** differ ONLY in **neutrons** (NEVER protons!)."
            },
            {
              "term": "Natural Convection in Oil-Immersed Power Transformers",
              "tag": "EE Application",
              "meaning": "**Natural convection** moves heat automatically without any pump or fan: warm fluid expands, becomes **less dense**, and **rises**, while cooler, denser fluid sinks to replace it—creating a self-driven cooling loop.",
              "application": "In an ONAN (Oil Natural Air Natural) power transformer, hot copper windings heat the surrounding mineral oil; the hot oil floats up into external radiator fins, dumps heat to outside air, cools down, and sinks back to the bottom of the tank.",
              "twist": "Know all three heat-transfer modes on sight: **Conduction** = direct touch through solids (heat inside copper windings), **Convection** = moving liquid/gas currents (circulating transformer oil or rising warm air), **Radiation** = electromagnetic waves traveling even through empty vacuum (sunlight warming Earth)."
            },
            {
              "term": "Airbags & Impulse–Momentum (Longer Stopping Time Cuts Force)",
              "tag": "Mechanics",
              "meaning": "**Impulse** equals average force times impact time ($J = F_{\\text{avg}} \\Delta t$), and it ALWAYS equals the total change in momentum ($\\Delta p = m \\Delta v$). In a car crash, stopping your body to zero requires the **exact same total impulse $\\Delta p$**—so stretching out the stopping time $\\Delta t$ slashes the peak impact force $F_{\\text{avg}} = \\Delta p / \\Delta t$.",
              "application": "Car airbags, crumple zones, cushioned running shoes, and bending your knees when landing from a jump all prevent injury by multiplying collision time $\\Delta t$, shrinking peak impact force by the same factor.",
              "twist": "An airbag does **NOT** reduce the impulse or change in momentum—both stay **identical** whether you hit a steel dashboard or an airbag! It ONLY increases **stopping time $\\Delta t$** to cut the **average force $F$**."
            },
            {
              "term": "Conservative vs. Non-Conservative Forces (Spring/Gravity vs. Friction/Drag)",
              "tag": "Mechanics",
              "meaning": "A **conservative force** stores mechanical energy cleanly and gives 100% of it back—its work depends **ONLY on start and end positions**, never the path taken, and work around any closed loop is **$0$** (**gravity, ideal springs, electrostatic force**). A **non-conservative force** bleeds energy irreversibly into heat or sound—longer path means more energy lost (**friction, air drag, fluid viscosity**).",
              "application": "Because gravity is conservative, a hydroelectric dam's potential energy depends purely on elevation drop $h$ (not the penstock pipe's twists), whereas pipe friction is non-conservative and forces engineers to minimize bends and wall roughness.",
              "twist": "If you slide a box up a ramp and bring it back to its exact starting spot, net work by **gravity is $0\\text{ J}$**, whereas net work by **friction is negative** (non-zero!) because friction opposes motion on EVERY meter of the round trip."
            },
            {
              "term": "Conservation of Angular Momentum (Spinning Skater Pulling Arms In)",
              "tag": "Rotation",
              "meaning": "**Angular momentum** ($L = I \\omega$) equals rotational inertia ($I$, how far mass sits from the spin axis) times spin speed ($\\omega$). With zero outside twisting force (**zero net external torque**), $I_1 \\omega_1 = I_2 \\omega_2$: pulling mass closer to the center cuts $I$, forcing spin speed $\\omega$ to shoot **UP** automatically.",
              "application": "Figure skaters spin faster by tucking their arms in, divers flip faster in a tight tuck, satellites stay pointed in orbit, and heavy generator flywheels use large $I$ to steady AC grid frequency during sudden load changes.",
              "twist": "Watch the kinetic energy trap! When a skater pulls her arms inward, **angular momentum $L$ stays constant**, her **moment of inertia $I$ drops**, her **spin speed $\\omega$ rises**, AND her **rotational kinetic energy ($KE = \\frac{1}{2} L \\omega$) INCREASES**—because her muscles did positive work pulling her arms inward!"
            },
            {
              "term": "Transverse vs. Longitudinal Waves & Velocity–Time Graph Area",
              "tag": "Waves & Motion",
              "meaning": "In a **transverse wave**, the wiggle is **perpendicular** (`90°`) to travel direction (light, radio waves, guitar strings, water ripples). In a **longitudinal wave**, particles push back-and-forth **parallel** to travel direction in compressions and rarefactions (**sound in air**, ultrasound). On a **velocity-vs.-time ($v$–$t$) graph**, the **slope** equals **acceleration ($a$)** and the **area under the curve** equals **displacement ($\\Delta x$)**.",
              "application": "Only transverse waves (like light) can be **polarized** (used in anti-glare sunglasses and LCD screens), while longitudinal sound waves cannot be polarized. Engineers find the area under $v$–$t$ curves to compute elevator travel distance and vehicle braking distance.",
              "twist": "Two classic 1-second exam questions: (1) **Sound in air** is **longitudinal** (NOT transverse, so it cannot be polarized!), while **all electromagnetic waves** (radio, light, X-rays) are **transverse**. (2) Area under a **$v$–$t$ graph** = **displacement**; slope of a **$v$–$t$ graph** = **acceleration**; slope of an **$x$–$t$ graph** = **velocity**."
            },
            {
              "term": "Optics Deep Cuts (Focal Point $\\to$ Image at Infinity, Moving Mirror $2v$, Myopia vs. Hyperopia vs. Astigmatism)",
              "tag": "Optics",
              "meaning": "Put a bulb right at a converging mirror or lens's **focal point ($p = f$)** and the outgoing rays exit perfectly parallel—forming **no finite image (image at infinity)**, just like a car headlight! Move a flat mirror at speed $v$ toward a still object and the image approaches the object at **$2v$**. Vision errors: **Myopia** (near-sighted, focuses **in front** of retina $\\to$ **concave / diverging** `-D` lens), **Hyperopia** (far-sighted, focuses **behind** retina $\\to$ **convex / converging** `+D` lens), and **Astigmatism** (unevenly curved cornea $\\to$ **cylindrical** lens).",
              "application": "Flashlights and car headlights place the LED at the concave reflector's focal point to cast a straight long-range beam; optometrists match concave, convex, or cylindrical lenses to reshape where light lands on the retina.",
              "twist": "Memorize the 3-way vision chart cold: **Myopia = Concave (diverging, `-D`)**, **Hyperopia = Convex (converging, `+D`)**, **Astigmatism = Cylindrical lens**—and remember **object at $p = f$ gives parallel rays (image at $\\infty$)**, NEVER a real image at $2f$!"
            }
          ]
        }
      ]
    }
  ]
});
