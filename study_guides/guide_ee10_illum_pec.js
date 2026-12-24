window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-10",
  "subject": "EE Professional Subjects",
  "code": "EE 10",
  "title": "Illumination, PEC & Power Laws",
  "subtitle": "Photometry, point-by-point and Lumen-method lighting design, Philippine Electrical Code (PEC 2017) wiring, sizing, grounding, and official definitions, plus Philippine electrical and power sector laws and Professional Regulation Commission (PRC) Board of Electrical Engineering (BEE) resolutions.",
  "examTag": "EE Professional Core",
  "readMinutes": 32,
  "practiceHash": "#/EE%20Professional%20Subjects/Illumination%2C%20PEC%20%26%20Power%20Laws",
  "intro": "EE 10 brings together three essential areas of the Electrical Engineering Professional exam: interior and exterior lighting calculations (Illumination), electrical installation safety standards under the Philippine Electrical Code (PEC 2017), and the Philippine statutes and Professional Regulation Commission Board of Electrical Engineering (PRC BEE) resolutions governing electrical practice and the power industry. Each page starts with a focused exam problem, followed by the exact formula, code table, or statutory rule traced in plain English.",
  "sections": [
    {
      "id": "illum-photometry",
      "heading": "1. Illumination Physics: Flux, Intensity, Illuminance, Luminance & Point Laws",
      "lead": "Lighting calculations become straightforward once you clearly separate light **leaving a lamp** (measured in lumens and candelas) from light **landing on a work surface** (measured in lux and foot-candles).",
      "blocks": [
        {
          "type": "concept",
          "title": "Core Photometric Quantities & Point-by-Point Lighting Laws",
          "body": "As an everyday analogy—not a literal physical fluid—picture a lightbulb as a garden sprinkler spraying water onto a table. **Luminous flux ($\\Phi$)** is the total amount of light emitted per second in all directions (measured in lumens), **luminous intensity ($I$)** is the concentrated beam strength aimed in one specific direction (measured in candelas), and **illuminance ($E$)** is how densely that light lands on a surface patch (measured in lumens per square meter, or lux).",
          "formulas": [
            {
              "label": "Solid Angle & Luminous Intensity (Candela)",
              "eq": "\\Omega = \\frac{A}{r^2}\\;(\\text{sr}), \\quad I = \\frac{\\Phi}{\\Omega}\\;(\\text{cd} = \\text{lm/sr})",
              "vars": [
                [
                  "$\\Omega$",
                  "solid angle: the three-dimensional cone opening measured in **steradians ($\\text{sr}$)**; a full sphere spans **$4\\pi\\text{ sr}$** and a hemisphere spans **$2\\pi\\text{ sr}$**"
                ],
                [
                  "$A, r$",
                  "surface area of the patch on the sphere ($\\text{m}^2$) and radial distance from the lamp to that patch ($\\text{m}$)"
                ],
                [
                  "$I$",
                  "luminous intensity (also called candlepower) in a chosen direction, measured in **candelas ($\\text{cd}$)**; in older units, $1\\text{ candlepower} = 0.981\\text{ cd}$"
                ],
                [
                  "$\\Phi$",
                  "luminous flux radiated inside that cone, measured in **lumens ($\\text{lm}$)**"
                ]
              ],
              "steps": [
                "Find the cone's solid angle in steradians using $\\Omega = A / r^2$ (making sure area $A$ and distance squared $r^2$ use matching length units), or use $\\Omega = 4\\pi\\text{ sr}$ for a full sphere.",
                "Divide the luminous flux $\\Phi$ (in lumens) by the solid angle $\\Omega$ (in steradians) to get luminous intensity $I$ in candelas, or rearrange to $\\Phi = I\\,\\Omega$ when solving for lumens."
              ],
              "variations": [
                "**Core photometry facts:** Solid angle is always measured in **steradians ($\\text{sr}$)**, and the luminous intensities of two lamps are compared using a laboratory instrument called a **photometer**.",
                "**Uniform (isotropic) point lamp:** If a point lamp radiates an equal intensity $I$ in every direction across a full sphere ($4\\pi\\text{ sr}$), its total emitted flux is $\\Phi = 4\\pi I$ lumens."
              ],
              "example": "Suppose a lamp beam spreads $250\\text{ lumens}$ across a $4.0\\text{ m}^2$ spherical patch located at radius $r = 2.0\\text{ m}$. First square the radius: $2.0^2 = 4.0\\text{ m}^2$. Dividing area by $r^2$ gives solid angle $\\Omega = 4.0 / 4.0 = 1.0\\text{ sr}$. Dividing flux by solid angle gives luminous intensity $I = 250 / 1.0 = 250\\text{ cd}$.",
              "trap": "Do not confuse a flat two-dimensional plane angle (**radians**, full circle $= 2\\pi$) with a three-dimensional cone **solid angle (steradians**, full sphere $= 4\\pi$).",
              "problem": "A lamp beam illuminates a $4.0\\text{ m}^2$ spherical patch at radius $2.0\\text{ m}$ with $250\\text{ lumens}$. Calculate the solid angle $\\Omega$ (in steradians) and luminous intensity $I$ (in candelas).",
              "answer": "$\\Omega = 1.0\\text{ sr}$; $I = 250\\text{ cd}$.",
              "walkthrough": "1. **Identify the given values and matching units:** The spherical patch area is $A = 4.0\\text{ m}^2$, the distance from the lamp is $r = 2.0\\text{ m}$, and the luminous flux inside the cone is $\\Phi = 250\\text{ lm}$. Both length units are already in meters.\n2. **Calculate the solid angle $\\Omega$:** Substitute into $\\Omega = A / r^2$. First square the radius: $r^2 = (2.0\\text{ m})^2 = 4.0\\text{ m}^2$. Then divide area by $r^2$: $\\Omega = 4.0 / 4.0 = \\mathbf{1.0\\text{ sr}}$.\n3. **Calculate luminous intensity $I$:** Substitute $\\Phi = 250\\text{ lm}$ and $\\Omega = 1.0\\text{ sr}$ into $I = \\Phi / \\Omega$: $I = 250\\text{ lm} / 1.0\\text{ sr} = \\mathbf{250\\text{ cd}}$ (since $1\\text{ candela} = 1\\text{ lumen per steradian}$)."
            },
            {
              "label": "Mean Spherical (MSCP) & Hemispherical Candle Power",
              "eq": "\\text{MSCP} = \\frac{\\Phi}{4\\pi}, \\quad \\text{MHSCP} = \\frac{\\Phi}{2\\pi}",
              "vars": [
                [
                  "$\\text{MSCP}$",
                  "Mean Spherical Candle Power: average luminous intensity across a **full sphere** ($4\\pi\\text{ sr}$), in candelas ($\\text{cd}$)"
                ],
                [
                  "$\\text{MHSCP}$",
                  "Mean Hemispherical Candle Power: average luminous intensity across **one half-sphere** ($2\\pi\\text{ sr}$, typically the lower hemisphere below a fixture), in candelas ($\\text{cd}$)"
                ],
                [
                  "$\\Phi$",
                  "total luminous flux emitted into that full sphere or half-sphere in lumens ($\\text{lm}$)"
                ]
              ],
              "steps": [
                "Read carefully whether the problem asks for the full-sphere average (**Mean Spherical Candle Power, MSCP**, dividing by $4\\pi$) or a half-sphere average (**Mean Hemispherical Candle Power, MHSCP**, dividing by $2\\pi$).",
                "Divide total flux $\\Phi$ (in lumens) by $4\\pi \\approx 12.5664$ for MSCP or by $2\\pi \\approx 6.2832$ for MHSCP; rearrange to $\\Phi = 4\\pi \\times \\text{MSCP}$ when recovering total lumens."
              ],
              "variations": [
                "**Spherical reduction factor:** Defined as the ratio $\\text{Reduction Factor} = \\text{MSCP} / \\text{MHSCP}$.",
                "**Luminous efficacy from MSCP:** Because total lumens equal $4\\pi \\times \\text{MSCP}$, dividing by electrical power gives lamp efficacy directly: $\\text{lm/W} = \\frac{4\\pi \\times \\text{MSCP}}{P_{\\text{watts}}}$."
              ],
              "example": "A lamp emits $\\Phi = 1{,}600\\text{ lm}$ uniformly in all directions. Dividing by the full-sphere solid angle $4\\pi = 12.5664\\text{ sr}$ yields $\\text{MSCP} = 1{,}600 / 12.5664 = 127.32\\text{ cd}$. If a reflector aims all $1{,}600\\text{ lm}$ into the lower hemisphere ($2\\pi = 6.2832\\text{ sr}$), the average downward intensity doubles to $\\text{MHSCP} = 1{,}600 / 6.2832 = 254.65\\text{ cd}$.",
              "trap": "Mean Spherical Candle Power divides by **$4\\pi$**, not $2\\pi$—using $2\\pi$ accidentally doubles the candela answer.",
              "problem": "A lamp emits $1{,}600\\text{ lm}$ uniformly in all directions. Find its Mean Spherical Candle Power (MSCP)—and find its Mean Hemispherical Candle Power (MHSCP) if a reflector directs all $1{,}600\\text{ lm}$ into the lower hemisphere.",
              "answer": "$\\text{MSCP} \\approx 127.32\\text{ cd}$; $\\text{MHSCP} \\approx 254.65\\text{ cd}$.",
              "walkthrough": "1. **Find Mean Spherical Candle Power (MSCP):** A complete sphere spans solid angle $\\Omega = 4\\pi\\text{ sr} \\approx 12.5664\\text{ sr}$. Divide total emitted flux $\\Phi = 1{,}600\\text{ lm}$ by $4\\pi$: $\\text{MSCP} = 1{,}600 / 12.5664 = \\mathbf{127.32\\text{ cd}}$.\n2. **Find Mean Hemispherical Candle Power (MHSCP):** A reflector concentrates all $1{,}600\\text{ lm}$ into the lower half-sphere, which spans $\\Omega = 2\\pi\\text{ sr} \\approx 6.2832\\text{ sr}$. Divide: $\\text{MHSCP} = 1{,}600 / 6.2832 = \\mathbf{254.65\\text{ cd}}$ (exactly double the full-sphere average because the same lumens pack into half the solid angle)."
            },
            {
              "label": "Illuminance ($E$) & Lux / Foot-Candle / Phot Conversions",
              "eq": "E = \\frac{\\Phi}{A}, \\quad 1\\text{ fc} = 10.764\\text{ lux}",
              "vars": [
                [
                  "$E$",
                  "illuminance: density of light landing per unit area, measured in **lux** ($1\\text{ lm/m}^2$), **foot-candles ($\\text{fc}$)** ($1\\text{ lm/ft}^2$), or **phots** ($1\\text{ lm/cm}^2$)"
                ],
                [
                  "$\\Phi$",
                  "luminous flux striking the illuminated surface in lumens ($\\text{lm}$)"
                ],
                [
                  "$A$",
                  "surface area receiving that light ($\\text{m}^2$ for lux, $\\text{ft}^2$ for foot-candles, or $\\text{cm}^2$ for phots)"
                ]
              ],
              "steps": [
                "Match the area unit to the target illuminance unit before dividing: lumens over square meters gives lux, while lumens over square feet gives foot-candles.",
                "To convert **foot-candles to lux**, multiply by **$10.764$** (because $1\\text{ m}^2 = 10.7639\\text{ ft}^2$). To convert **lux to foot-candles**, divide by **$10.764$**."
              ],
              "variations": [
                "**Phot unit conversion:** Because $1\\text{ m}^2 = 10{,}000\\text{ cm}^2$, one phot equals ten thousand lux: $1\\text{ phot} = 1\\text{ lm/cm}^2 = 10{,}000\\text{ lux}$.",
                "**Common board exam anchor:** Multiplying $100\\text{ fc}$ by $10.764$ yields approximately $1{,}076\\text{ lux}$ (sometimes rounded to $1{,}075\\text{ lux}$ in older multiple-choice keys)."
              ],
              "example": "When $\\Phi = 6{,}000\\text{ lm}$ lands evenly on a $20\\text{ m}^2$ floor area, the illuminance is $E = 6{,}000 / 20 = 300\\text{ lm/m}^2 = 300\\text{ lux}$. Dividing by $10.764\\text{ lux/fc}$ converts this to $300 / 10.764 = 27.87\\text{ fc}$.",
              "trap": "Always check the direction of conversion: **lux is always the larger numerical value** ($1\\text{ fc} \\approx 10.764\\text{ lux}$) because one square meter is more than ten times larger than one square foot.",
              "problem": "If $6{,}000\\text{ lumens}$ strike a $20\\text{ m}^2$ work area evenly, find the illuminance in **lux** and convert it to **foot-candles (fc)**.",
              "answer": "$E = 300\\text{ lux} \\approx 27.87\\text{ fc}$.",
              "walkthrough": "1. **Compute illuminance in lux:** We are given luminous flux $\\Phi = 6{,}000\\text{ lm}$ evenly distributed across area $A = 20\\text{ m}^2$. Because $1\\text{ lux} = 1\\text{ lm/m}^2$, divide directly: $E = 6{,}000\\text{ lm} / 20\\text{ m}^2 = \\mathbf{300\\text{ lux}}$.\n2. **Convert lux to foot-candles (fc):** Since $1\\text{ fc} = 10.764\\text{ lux}$, divide the lux value by $10.764$ so the unit changes to a smaller number: $E = 300 / 10.764 = \\mathbf{27.87\\text{ fc}}$."
            },
            {
              "label": "Inverse-Square Law & Equal-Illumination Point",
              "eq": "E = \\frac{I}{r^2}, \\quad \\frac{I_1}{r_1^2} = \\frac{I_2}{r_2^2}",
              "vars": [
                [
                  "$E$",
                  "illuminance on a flat surface facing **directly perpendicular** to a point source (in lux if $r$ is in meters, or foot-candles if $r$ is in feet)"
                ],
                [
                  "$I, I_1, I_2$",
                  "luminous intensity of the point lamp or lamps in candelas ($\\text{cd}$)"
                ],
                [
                  "$r, r_1, r_2$",
                  "straight-line distance from each lamp to the surface ($\\text{m}$ or $\\text{ft}$)"
                ]
              ],
              "steps": [
                "Confirm that light rays hit the surface squarely at $90^\\circ$ to the surface (angle of incidence $\\theta = 0^\\circ$).",
                "Use inverse-square scaling ($E \\propto 1/r^2$): doubling the distance reduces illuminance to one-fourth ($1/4$), and tripling the distance reduces illuminance to one-ninth ($1/9$).",
                "To find the balance point where a photometer screen between two lamps spaced $D$ apart receives equal illuminance on both sides, equate $I_1 / x^2 = I_2 / (D - x)^2$, take positive square roots to get $(D - x)/x = \\sqrt{I_2 / I_1}$, and solve for $x$."
              ],
              "variations": [
                "**Matching illuminance with a brighter lamp:** Rearranging $I_1 / r_1^2 = I_2 / r_2^2$ gives $r_2 = r_1\\sqrt{I_2 / I_1}$—a brighter lamp must be placed farther away to match the same lux.",
                "**Direct balance-point formula:** Solving $\\frac{D - x}{x} = \\sqrt{\\frac{I_2}{I_1}}$ directly gives $x = \\frac{D}{1 + \\sqrt{I_2 / I_1}}$ measured from Lamp 1."
              ],
              "example": "Two lamps of $I_1 = 5\\text{ cd}$ and $I_2 = 20\\text{ cd}$ stand $D = 150\\text{ cm}$ apart. The square root of the intensity ratio is $\\sqrt{20/5} = \\sqrt{4} = 2.0$. Thus the equal-illumination point lies at $x = 150 / (1 + 2.0) = 50\\text{ cm}$ from the dimmer $5\\text{ cd}$ lamp (and $150 - 50 = 100\\text{ cm}$ from the brighter $20\\text{ cd}$ lamp).",
              "trap": "Always verify **which lamp** the question measures distance from—the balance screen always sits closer to the **dimmer** lamp, so `$50\\text{ cm}$ from the $5\\text{ cd}$ lamp` and `$50\\text{ cm}$ from the $20\\text{ cd}$ lamp` are classic swapped choices.",
              "problem": "Two point lamps of $5\\text{ cd}$ and $20\\text{ cd}$ stand $150\\text{ cm}$ apart. At what distance from the $5\\text{ cd}$ lamp does a photometer screen between them receive equal illuminance on both sides?",
              "answer": "**$50\\text{ cm}$ from the $5\\text{ cd}$ lamp** ($100\\text{ cm}$ from the $20\\text{ cd}$ lamp).",
              "walkthrough": "1. **Set up the equal-illuminance equation:** Let $x$ be the distance from the $I_1 = 5\\text{ cd}$ lamp to the screen, so the distance from the $I_2 = 20\\text{ cd}$ lamp is $150 - x$. Equal illuminance requires $\\frac{5}{x^2} = \\frac{20}{(150 - x)^2}$.\n2. **Take square roots and solve for $x$:** Rearranging gives $\\frac{(150 - x)^2}{x^2} = \\frac{20}{5} = 4$. Taking the positive square root of both sides gives $\\frac{150 - x}{x} = \\sqrt{4} = 2$. Multiply both sides by $x$: $150 - x = 2x \\implies 3x = 150 \\implies x = 150 / 3 = \\mathbf{50\\text{ cm}}$ from the $5\\text{ cd}$ lamp.\n3. **Verify both sides:** From the $5\\text{ cd}$ lamp, $5 / 50^2 = 5 / 2{,}500 = 0.0020\\text{ cd/cm}^2$; from the $20\\text{ cd}$ lamp ($100\\text{ cm}$ away), $20 / 100^2 = 20 / 10{,}000 = 0.0020\\text{ cd/cm}^2$—exact equality."
            },
            {
              "label": "Lambert's Cosine Law (Horizontal & Vertical Surfaces)",
              "eq": "\\begin{aligned}E_H &= \\frac{I}{r^2}\\cos\\theta = \\frac{I}{h^2}\\cos^3\\theta \\\\E_V &= \\frac{I}{r^2}\\sin\\theta = \\frac{I}{h^2}\\cos^2\\theta\\sin\\theta\\end{aligned}",
              "diagram": {
                "id": "illum-inverse-square-cosine",
                "caption": "Point lamp at vertical height $h$ illuminating a horizontal work-plane point at horizontal offset $r$ and slant ray distance $d$ (angle $\\theta$ from vertical), illustrating how inverse-square spreading and tilt combine into $E_H = (I / h^2)\\cos^3\\theta$."
              },
              "vars": [
                [
                  "$E_H, E_V$",
                  "illuminance on a **horizontal** tabletop or roadway ($E_H$) and on a **vertical** wall or sign facing the lamp ($E_V$), in lux or foot-candles"
                ],
                [
                  "$I$",
                  "luminous intensity of the lamp directed along the slanted ray at angle $\\theta$ ($\\text{cd}$)"
                ],
                [
                  "$h, d$",
                  "vertical mounting height directly above the work plane ($h$) and horizontal sideways offset along the plane ($d$), with slant distance $r = \\sqrt{h^2 + d^2}$"
                ],
                [
                  "$\\theta$",
                  "angle between the vertical drop line and the slanted light ray (so $\\cos\\theta = h / r$ and $\\sin\\theta = d / r$)"
                ]
              ],
              "steps": [
                "Find the slant ray length $r = \\sqrt{h^2 + d^2}$ from the right triangle formed by vertical height $h$ and horizontal offset $d$, then note $\\cos\\theta = h / r$ and $\\sin\\theta = d / r$.",
                "For a **horizontal** floor or tabletop, evaluate $E_H = (I / h^2)\\cos^3\\theta$, or use the equivalent zero-trigonometry form $E_H = I\\,h / r^3$.",
                "For a **vertical** wall facing the lamp, evaluate $E_V = (I / h^2)\\cos^2\\theta\\sin\\theta$, or equivalently $E_V = I\\,d / r^3$."
              ],
              "variations": [
                "**Calculator shortcut without inverse tangents:** Substituting $\\cos\\theta = h/r$ and $\\sin\\theta = d/r$ yields $E_H = \\frac{I\\,h}{(h^2 + d^2)^{3/2}}$ and $E_V = \\frac{I\\,d}{(h^2 + d^2)^{3/2}}$ directly from $h$ and $d$.",
                "**Combining multiple lamps:** Illuminance is a scalar quantity—compute $E_H$ from each lamp separately and simply add the lux numbers together."
              ],
              "example": "A uniform $200\\text{ cd}$ lamp hangs $h = 3.0\\text{ m}$ above a horizontal floor, illuminating a point $d = 3.0\\text{ m}$ sideways. Here $h^2 + d^2 = 9 + 9 = 18\\text{ m}^2$, so $r = \\sqrt{18} = 4.243\\text{ m}$ and $\\cos\\theta = 3 / 4.243 = 0.7071$ ($\\theta = 45^\\circ$). Cubing $\\cos\\theta$ gives $0.7071^3 = 0.3536$, and $E_H = (200 / 9)(0.3536) = 7.86\\text{ lux}$.",
              "trap": "Forgetting the **cube** on $\\cos^3\\theta$ when using mounting height $h$ (instead of slant distance $r$) is the #1 point-lighting mistake: two powers of $\\cos\\theta$ convert $1/r^2$ into $\\cos^2\\theta / h^2$, and the third $\\cos\\theta$ accounts for tilted incidence on the horizontal floor.",
              "problem": "A $200\\text{ cd}$ uniform point lamp hangs $3.0\\text{ m}$ above a horizontal floor. Calculate horizontal illuminance $E_H$ at a floor point $3.0\\text{ m}$ sideways from the point directly beneath the lamp.",
              "answer": "**$7.86\\text{ lux}$**.",
              "walkthrough": "1. **Find the slant distance $r$ and cosine of the incidence angle:** We have $I = 200\\text{ cd}$, height $h = 3.0\\text{ m}$, and horizontal offset $d = 3.0\\text{ m}$. By the Pythagorean theorem, $r^2 = h^2 + d^2 = 3.0^2 + 3.0^2 = 9 + 9 = 18\\text{ m}^2$, so $r = \\sqrt{18} = 4.2426\\text{ m}$. The cosine is $\\cos\\theta = h / r = 3.0 / 4.2426 = 0.7071$ ($\\theta = 45^\\circ$).\n2. **Substitute into Lambert's horizontal cosine formula:** Using $E_H = (I / h^2)\\cos^3\\theta$, first compute $I / h^2 = 200 / 3.0^2 = 200 / 9 = 22.222\\text{ lux}$ (the brightness directly underneath the lamp). Next cube the cosine: $(0.7071)^3 = 0.3536$.\n3. **Multiply to obtain horizontal illuminance:** $E_H = 22.222 \\times 0.3536 = \\mathbf{7.86\\text{ lux}}$. (Cross-checking with $E_H = Ih / (h^2 + d^2)^{3/2}$ gives $600 / 18^{1.5} = 600 / 76.368 = 7.86\\text{ lux}$, confirming the result.)"
            },
            {
              "label": "Luminance (Surface Brightness) & Luminous Efficacy",
              "eq": "L = \\frac{I}{A\\cos\\alpha}\\;(\\text{cd/m}^2), \\quad \\eta_L = \\frac{\\Phi}{P}\\;(\\text{lm/W})",
              "vars": [
                [
                  "$L$",
                  "**luminance** (perceived surface brightness heading toward an observer's eye), measured in **candelas per square meter ($\\text{cd/m}^2$)** or **nits** ($1\\text{ nit} = 1\\text{ cd/m}^2$)"
                ],
                [
                  "$A\\cos\\alpha$",
                  "projected emitting or reflecting surface area seen from viewing angle $\\alpha$ ($\\text{m}^2$)"
                ],
                [
                  "$\\eta_L$",
                  "**luminous efficacy** (also called specific output): lumens of visible light produced per watt of electrical power consumed ($\\text{lm/W}$)"
                ],
                [
                  "$P$",
                  "electrical input power drawn by the lamp (including ballast or driver losses when total luminaire efficacy is specified, in watts)"
                ]
              ],
              "steps": [
                "To find luminous efficacy, divide total lamp output $\\Phi$ (in lumens) by electrical input power $P$ (in watts).",
                "To find luminance of a glowing panel or diffuser, divide intensity $I$ (in candelas) by the projected surface area $A\\cos\\alpha$ (in square meters); when viewing straight on ($\\alpha = 0^\\circ$), $\\cos 0^\\circ = 1$, so simply divide $I$ by $A$."
              ],
              "variations": [
                "**Illuminance ($E$) compared with luminance ($L$):** Illuminance (lux) describes light **arriving** onto a surface, whereas luminance ($\\text{cd/m}^2$) describes light **leaving or reflecting** off that surface toward your eye—luminance is what determines visual brightness and glare.",
                "**Matte (diffusely reflecting) surface:** For a matte surface of reflectance $\\rho_r$ ($0$ to $1$) receiving illuminance $E$ (lux), the reflected luminance is $L = \\rho_r E / \\pi$ in $\\text{cd/m}^2$."
              ],
              "example": "An $18\\text{ W}$ light-emitting diode (LED) bulb emitting $1{,}800\\text{ lm}$ has luminous efficacy $\\eta_L = 1{,}800 / 18 = 100\\text{ lm/W}$. If a lamp diffuser with area $A = 0.04\\text{ m}^2$ emits $140\\text{ cd}$ straight ahead ($\\alpha = 0^\\circ$), its luminance is $L = 140 / 0.04 = 3{,}500\\text{ cd/m}^2$ ($3{,}500\\text{ nits}$).",
              "trap": "Electrical efficiency is a dimensionless percentage, whereas **luminous efficacy** always carries units of **lumens per watt ($\\text{lm/W}$)**.",
              "problem": "An $18\\text{ W}$ LED emits $1{,}800\\text{ lm}$, and a diffuser of projected area $0.04\\text{ m}^2$ emits $140\\text{ cd}$ straight ahead. Find the lamp's luminous efficacy ($\\text{lm/W}$) and the diffuser's luminance ($\\text{cd/m}^2$).",
              "answer": "Efficacy $= \\mathbf{100\\text{ lm/W}}$; Luminance $= \\mathbf{3{,}500\\text{ cd/m}^2}$ (nits).",
              "walkthrough": "1. **Calculate luminous efficacy ($\\eta_L$):** Divide the lamp's total luminous flux $\\Phi = 1{,}800\\text{ lm}$ by its electrical input power $P = 18\\text{ W}$: $\\eta_L = 1{,}800\\text{ lm} / 18\\text{ W} = \\mathbf{100\\text{ lm/W}}$.\n2. **Calculate diffuser luminance ($L$):** Because the light is emitted straight ahead, viewing angle $\\alpha = 0^\\circ$ and $\\cos 0^\\circ = 1$, so projected area equals $A = 0.04\\text{ m}^2$. Divide luminous intensity $I = 140\\text{ cd}$ by $0.04\\text{ m}^2$: $L = 140 / 0.04 = \\mathbf{3{,}500\\text{ cd/m}^2}$ (equivalently $3{,}500\\text{ nits}$)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Lamp Types, Luminous Efficacy (lm/W) & Typical Board Exam Applications",
          "headers": [
            "Lamp Type",
            "Typical Efficacy (lm/W)",
            "Key Operating Feature & Exam Fact"
          ],
          "rows": [
            [
              "**Incandescent (Gas-Filled)**",
              "`10–18 lm/W`",
              "Heated tungsten filament; a `230 V, 100 W` gas-filled lamp outputs about $1{,}200\\text{ lm}$; low efficacy, instant start, and near-perfect Color Rendering Index (CRI $\\approx 100$)."
            ],
            [
              "**Tungsten Halogen**",
              "`18–25 lm/W`",
              "Halogen gas cycle redeposits evaporated tungsten back onto the filament, giving brighter output and longer life than standard incandescent bulbs."
            ],
            [
              "**Fluorescent (T8, T5, Compact Fluorescent / CFL)**",
              "`60–100 lm/W`",
              "Low-pressure mercury electric arc produces ultraviolet (UV) radiation; **inner white phosphor powder** converts UV into visible white light via secondary emission."
            ],
            [
              "**Metal Halide (High-Intensity Discharge / HID)**",
              "`75–110 lm/W`",
              "Crisp white light with strong color rendering; widely used in sports arenas, gyms, and commercial high-bays (requires warm-up and cool-down restrike time)."
            ],
            [
              "**High-Pressure Sodium (HPS)**",
              "`90–140 lm/W`",
              "Golden-orange light used for streets and highways; very long service life and effective fog penetration."
            ],
            [
              "**Low-Pressure Sodium (LPS)**",
              "`130–200 lm/W`",
              "Highest classical gas-discharge efficacy, emitting monochromatic yellow light ($589\\text{ nm}$) with virtually zero color rendering; suited to tunnels and security roadways."
            ],
            [
              "**Light-Emitting Diode (LED)**",
              "`90–160+ lm/W`",
              "Solid-state semiconductor electroluminescence; instant-on, ultra-long life (`50,000+ hours`), dominating modern homes, offices, and street lighting."
            ]
          ],
          "note": "Keep this classic lamp benchmark in mind: a `230 V, 100 W` gas-filled incandescent lamp outputs roughly **`1,200 lumens`** (about `12 lm/W`).",
          "problem": "Compare an incandescent lamp, a fluorescent tube, a high-pressure sodium (HPS) lamp, a low-pressure sodium (LPS) lamp, and an LED: which relies on inner white phosphor secondary emission, which gives monochromatic yellow tunnel light with the highest classical discharge efficacy, and roughly how many lumens does a `100 W` gas-filled incandescent lamp output?",
          "answer": "**Fluorescent** tubes use inner white phosphor powder for UV-to-visible secondary emission; **LPS** gives monochromatic yellow (`589 nm`, `130–200 lm/W`); a `230 V, 100 W` gas-filled incandescent lamp outputs roughly **`1,200 lumens`** (`~12 lm/W`).",
          "walkthrough": "1. **Identify the phosphor-coated tube:** A **fluorescent lamp** creates invisible ultraviolet (UV) light inside a low-pressure mercury arc and uses an inner coating of white phosphor powder to re-emit visible white light through secondary emission.\n2. **Identify the highest classical gas-discharge efficacy:** A **low-pressure sodium (LPS)** lamp reaches `130–200 lm/W` as pure monochromatic yellow (`589 nm`) light—ideal for tunnels where energy savings beat color rendering.\n3. **Recall the incandescent benchmark:** At roughly `12 lm/W`, a standard `100 W` gas-filled incandescent bulb emits approximately $100 \\times 12 = \\mathbf{1{,}200\\text{ lumens}}$."
        }
      ]
    },
    {
      "id": "illum-design",
      "heading": "2. Interior Lighting Design: Lumen Method, Room Cavity & Spacing",
      "lead": "When designing even illumination across an entire room rather than a single desk spot, engineers use the **Lumen (Flux) Method** to calculate the required number of luminaires and verify spacing uniformity.",
      "blocks": [
        {
          "type": "concept",
          "title": "Lumen Method, Room Index / RCR, Space-to-Height Ratio & Lighting Power",
          "body": "Not every lumen emitted by a ceiling bulb reaches the desktop work plane. Some light is absorbed inside the fixture housing or by dark walls and ceilings—captured by the **Coefficient of Utilization (CU)**—while dust accumulation and gradual lamp aging dim light output over months of service—captured by the **Maintenance Factor (MF)**.",
          "formulas": [
            {
              "label": "Lumen (Flux) Method: Required Number of Luminaires",
              "eq": "N = \\frac{E \\cdot A}{\\Phi_{\\text{lamp}} \\cdot n \\cdot \\text{CU} \\cdot \\text{MF}}",
              "vars": [
                [
                  "$N$",
                  "minimum required number of lighting fixtures (**luminaires**)—always round **up** to a clean symmetrical ceiling grid (such as $4 \\times 5 = 20$)"
                ],
                [
                  "$E, A$",
                  "target maintained illuminance (in lux or foot-candles) and room floor area $L \\times W$ ($\\text{m}^2$ with lux, or $\\text{ft}^2$ with foot-candles)"
                ],
                [
                  "$\\Phi_{\\text{lamp}}, n$",
                  "initial luminous flux per individual lamp ($\\text{lm}$) and number of lamps mounted inside each luminaire ($n$)"
                ],
                [
                  "$\\text{CU}$",
                  "**Coefficient of Utilization** ($0 < \\text{CU} < 1$): fraction of initial lamp lumens that actually reaches the work plane"
                ],
                [
                  "$\\text{MF}$",
                  "**Maintenance Factor** (also called Light Loss Factor, LLF; typically $0.80$ in clean air-conditioned rooms down to $0.40$ in dusty shops): accounts for dust, dirt, and lamp aging"
                ]
              ],
              "steps": [
                "Verify matching units: pair lux with square meters ($\\text{m}^2$), or pair foot-candles with square feet ($\\text{ft}^2$), then compute total required lumens on the work plane $E \\cdot A$.",
                "Compute the usable maintained lumens delivered by one fixture: multiply lumens per lamp ($\\Phi_{\\text{lamp}}$) by lamps per fixture ($n$), then multiply by $\\text{CU}$ and $\\text{MF}$.",
                "Divide $E \\cdot A$ by usable lumens per fixture and round **up** to the next integer (or symmetrical row-by-column grid)."
              ],
              "variations": [
                "**Depreciation Factor (DF) trap:** Some textbooks define **Depreciation Factor** as the reciprocal $\\text{DF} = 1 / \\text{MF} > 1$, which belongs in the **numerator**. Always inspect the number itself: a factor less than $1$ (such as $0.80$) goes in the **denominator**, while a factor greater than $1$ (such as $1.25$) goes in the **numerator**.",
                "**Checking delivered illuminance after rounding $N$:** Rearrange the formula to $E = \\frac{N \\cdot n \\cdot \\Phi_{\\text{lamp}} \\cdot \\text{CU} \\cdot \\text{MF}}{A}$."
              ],
              "example": "A $12\\text{ m} \\times 10\\text{ m}$ office ($A = 120\\text{ m}^2$) requires $E = 500\\text{ lux}$ using two-lamp luminaires ($n = 2$, $\\Phi_{\\text{lamp}} = 3{,}200\\text{ lm}$ each) with $\\text{CU} = 0.65$ and $\\text{MF} = 0.80$. Total needed flux is $500 \\times 120 = 60{,}000\\text{ lm}$. Each fixture delivers $3{,}200 \\times 2 \\times 0.65 \\times 0.80 = 3{,}328\\text{ usable lm}$. Dividing gives $N = 60{,}000 / 3{,}328 = 18.03$, so you must install at least $19$ (or a clean $4 \\times 5 = 20$) luminaires.",
              "trap": "Never place a depreciation factor greater than $1$ in the denominator! Always verify whether the given degradation factor is $< 1$ (**Maintenance / Light Loss Factor** $\\to$ denominator) or $> 1$ (**Depreciation Factor** $\\to$ numerator).",
              "problem": "A $12\\text{ m} \\times 10\\text{ m}$ office requires $500\\text{ lux}$ using 2-lamp luminaires ($3{,}200\\text{ lm/lamp}$), $\\text{CU} = 0.65$, and $\\text{MF} = 0.80$. Calculate the minimum required number of luminaires—and state where a **Depreciation Factor $> 1$** goes compared to a **Maintenance Factor $< 1$**.",
              "answer": "$18.03 \\to$ install **$19$** (or symmetrical $4\\times 5 = 20$) luminaires. Put $\\text{MF} < 1$ in the **denominator**, and $\\text{DF} = 1/\\text{MF} > 1$ in the **numerator**.",
              "walkthrough": "1. **Calculate total target lumens needed on the work plane:** First find floor area: $A = 12\\text{ m} \\times 10\\text{ m} = 120\\text{ m}^2$. Multiply by target illuminance $E = 500\\text{ lux}$: $E \\cdot A = 500 \\times 120 = 60{,}000\\text{ lm}$.\n2. **Calculate usable maintained lumens per luminaire:** Each fixture holds $n = 2$ lamps at $3{,}200\\text{ lm}$ each, giving $3{,}200 \\times 2 = 6{,}400\\text{ initial lm}$. Multiply by Coefficient of Utilization ($0.65$): $6{,}400 \\times 0.65 = 4{,}160\\text{ lm}$. Multiply by Maintenance Factor ($0.80$): $4{,}160 \\times 0.80 = 3{,}328\\text{ usable lm/fixture}$.\n3. **Divide and round up:** $N = 60{,}000 / 3{,}328 = 18.03$ fixtures. Rounding up gives a minimum of **$19$ luminaires** (in practice, designers lay out a symmetrical $4 \\times 5 = 20$ grid).\n4. **Placement of DF versus MF:** Dust and aging always require *more* fixtures than an ideal clean room, so any factor less than $1$ (**Maintenance Factor, MF**) divides in the **denominator**, whereas its reciprocal greater than $1$ (**Depreciation Factor, DF $= 1/\\text{MF}$**) multiplies in the **numerator**."
            },
            {
              "label": "Room Index ($K$) & Zonal Cavity Room Cavity Ratio (RCR)",
              "eq": "K = \\frac{L \\cdot W}{h_m (L + W)}, \\quad \\text{RCR} = \\frac{5\\,h_{rc}(L + W)}{L \\cdot W}",
              "diagram": {
                "id": "illum-room-cavity",
                "caption": "Zonal cavity room cross-section separating ceiling cavity, room cavity (height h_rc between luminaire plane and work plane), and floor cavity."
              },
              "vars": [
                [
                  "$K$",
                  "**Room Index** (used in British and IEC lighting tables): a wider, shallower room produces a larger $K$ and a higher Coefficient of Utilization"
                ],
                [
                  "$\\text{RCR}$",
                  "**Room Cavity Ratio** (used in the Illuminating Engineering Society, IES, Zonal Cavity Method; note $\\text{RCR} = 5 / K$): a wider, shallower room produces a smaller $\\text{RCR}$ and a higher Coefficient of Utilization"
                ],
                [
                  "$L, W$",
                  "room length and room width in meters or feet"
                ],
                [
                  "$h_m, h_{rc}$",
                  "vertical mounting height measured from the **work plane** (typically $0.75\\text{–}0.85\\text{ m}$ above the floor) up to the luminaire plane"
                ]
              ],
              "steps": [
                "Find the room cavity height $h_m = h_{rc}$ by subtracting desk work-plane height (and any pendant fixture suspension drop below the ceiling) from the total floor-to-ceiling height.",
                "Substitute $L$, $W$, and $h_m$ into Room Index $K$ or Room Cavity Ratio $\\text{RCR} = 5 / K$, then use that value to look up the fixture's Coefficient of Utilization in manufacturer tables."
              ],
              "variations": [
                "**Three stacked zones in the Zonal Cavity Method:** Every room is divided vertically into the **Ceiling Cavity** (above the luminaires), the **Room Cavity** (between the luminaires and the work plane), and the **Floor Cavity** (below the work plane down to the floor).",
                "**Fast arithmetic check:** The product of Room Index and Room Cavity Ratio always equals $5$ ($K \\times \\text{RCR} = 5$)."
              ],
              "example": "A $12\\text{ m} \\times 10\\text{ m}$ room has luminaires mounted $h_m = 2.5\\text{ m}$ above the desks. Floor area is $12 \\times 10 = 120\\text{ m}^2$, and $L + W = 22\\text{ m}$, so $h_m(L + W) = 2.5 \\times 22 = 55\\text{ m}^2$. Therefore $K = 120 / 55 = 2.182$, and $\\text{RCR} = 5 / 2.182 = 2.292$.",
              "trap": "Never plug the full floor-to-ceiling height in as $h_m$—always subtract the work-plane height (and any fixture suspension length) first.",
              "problem": "A room is $12\\text{ m} \\times 10\\text{ m}$ with luminaires mounted $2.5\\text{ m}$ above the desk work plane. Calculate both the Room Index $K$ and the IES Room Cavity Ratio (RCR).",
              "answer": "$K \\approx 2.18$; $\\text{RCR} \\approx 2.29$ (note $K \\times \\text{RCR} = 5$).",
              "walkthrough": "1. **Compute the numerator and denominator for Room Index $K$:** We have $L = 12\\text{ m}$, $W = 10\\text{ m}$, and mounting height above the work plane $h_m = 2.5\\text{ m}$. First multiply length by width: $L \\cdot W = 12 \\times 10 = 120\\text{ m}^2$. Next compute $h_m(L + W) = 2.5 \\times (12 + 10) = 2.5 \\times 22 = 55\\text{ m}^2$.\n2. **Divide to obtain Room Index $K$:** $K = 120 / 55 = 2.1818 \\approx \\mathbf{2.18}$.\n3. **Compute Room Cavity Ratio (RCR):** Using the exact identity $\\text{RCR} = 5 / K$, divide $5 / 2.1818 = 2.2917 \\approx \\mathbf{2.29}$. (Direct check: $5(2.5)(22) / 120 = 275 / 120 = 2.2917$.)"
            },
            {
              "label": "Space-to-Height Ratio (SHR) & Uniformity Check",
              "eq": "\\text{SHR} = \\frac{S}{h_m} \\le \\text{SHR}_{\\max}",
              "vars": [
                [
                  "$\\text{SHR}$",
                  "Space-to-Height Ratio: center-to-center spacing between adjacent fixtures divided by vertical mounting height above the work plane"
                ],
                [
                  "$S$",
                  "center-to-center distance between neighboring luminaires ($\\text{m}$ or $\\text{ft}$)"
                ],
                [
                  "$h_m$",
                  "vertical height from the work plane up to the luminaire plane (in the same unit as $S$)"
                ],
                [
                  "$\\text{SHR}_{\\max}$",
                  "manufacturer's maximum allowed spacing-to-mounting-height criterion (typically $1.0$ to $1.5$ for general interior fixtures)"
                ]
              ],
              "steps": [
                "Multiply the manufacturer's maximum Space-to-Height Ratio ($\\text{SHR}_{\\max}$) by mounting height $h_m$ to get the maximum allowable center-to-center spacing $S_{\\max} = \\text{SHR}_{\\max} \\times h_m$.",
                "Keep spacing between interior rows and columns at or below $S_{\\max}$, and position the outer perimeter rows at roughly half spacing ($S / 2$) from the walls so room edges stay evenly lit."
              ],
              "variations": [
                "**What happens if you exceed $\\text{SHR}_{\\max}$:** Spacing fixtures too far apart leaves bright hotspots directly underneath each fixture and dark valleys in between (non-uniform scalloped lighting).",
                "**Recommended task luminance contrast:** To prevent eye fatigue while keeping work clear, lighting standards recommend a **$10 : 3 : 1$** brightness ratio for **Task : Immediate Background : General Surroundings**."
              ],
              "example": "With mounting height $h_m = 2.5\\text{ m}$ and $\\text{SHR}_{\\max} = 1.5$, maximum allowed spacing is $S_{\\max} = 1.5 \\times 2.5 = 3.75\\text{ m}$. Choosing an actual layout spacing of $S = 3.0\\text{ m}$ gives $\\text{SHR} = 3.0 / 2.5 = 1.20 \\le 1.5$ (passes uniformity cleanly), with outer rows set $1.5\\text{ m}$ from the walls.",
              "trap": "Do not place outer rows a full spacing $S$ away from the walls—the standard wall margin is **$S / 2$** (or $S / 3$ if desks sit flush against the walls).",
              "problem": "Fixtures with $\\text{SHR}_{\\max} = 1.5$ are mounted $2.5\\text{ m}$ above the work plane. Find the maximum center-to-center spacing $S_{\\max}$ and the recommended spacing from the outer row to the wall.",
              "answer": "$S_{\\max} = 3.75\\text{ m}$; place outer rows roughly **$S/2$** (half spacing, $\\le 1.88\\text{ m}$) from walls.",
              "walkthrough": "1. **Rearrange the Space-to-Height Ratio (SHR) limit for spacing:** From $\\text{SHR} = S / h_m \\le \\text{SHR}_{\\max}$, multiply both sides by mounting height $h_m$ to get $S_{\\max} = \\text{SHR}_{\\max} \\cdot h_m$.\n2. **Substitute the given numbers:** Multiply $1.5 \\times 2.5\\text{ m} = \\mathbf{3.75\\text{ m}}$ maximum center-to-center distance between neighboring fixtures.\n3. **Apply the perimeter wall-margin rule:** Outer fixtures receive overlap from only one interior neighbor, so place the outer row at half spacing from the wall: $S_{\\max} / 2 = 3.75 / 2 = 1.875\\text{ m} \\approx \\mathbf{1.88\\text{ m}}$ (maximum)."
            },
            {
              "label": "Total Lighting Power & Lighting Power Density (LPD)",
              "eq": "P_{\\text{tot}} = N \\cdot P_{\\text{fix}}, \\quad \\text{LPD} = \\frac{P_{\\text{tot}}}{A}",
              "vars": [
                [
                  "$P_{\\text{tot}}$",
                  "total connected lighting power in the room in watts ($\\text{W}$) or kilowatts ($\\text{kW}$)"
                ],
                [
                  "$N, P_{\\text{fix}}$",
                  "installed luminaire count after rounding to a grid and total input wattage per luminaire (including lamp plus ballast or driver losses)"
                ],
                [
                  "$\\text{LPD}$",
                  "Lighting Power Density in watts per square meter ($\\text{W/m}^2$) or watts per square foot ($\\text{W/ft}^2$), checked against Philippine energy-efficiency codes under Republic Act (R.A.) 11285"
                ]
              ],
              "steps": [
                "Multiply the actual installed fixture count $N$ by total input wattage per luminaire $P_{\\text{fix}}$ (making sure ballast or driver watts are included if given separately).",
                "Divide total connected lighting power $P_{\\text{tot}}$ by floor area $A$ to obtain Lighting Power Density ($\\text{LPD}$) in $\\text{W/m}^2$."
              ],
              "variations": [
                "**Annual lighting energy consumption and bill:** Convert watts to kilowatts ($P_{\\text{tot}} / 1{,}000$), multiply by operating hours per day and operating days per year to get annual kilowatt-hours ($\\text{kWh}$), then multiply by the electricity rate in pesos per $\\text{kWh}$."
              ],
              "example": "Installing $N = 20$ LED ceiling troffers rated at $40\\text{ W}$ each inside a $120\\text{ m}^2$ office yields $P_{\\text{tot}} = 20 \\times 40 = 800\\text{ W}$ and $\\text{LPD} = 800 / 120 = 6.67\\text{ W/m}^2$.",
              "trap": "Always calculate Lighting Power Density using the **final installed fixture count** $N$ (for example, $20$ in a $4 \\times 5$ grid) and the **total system watts per fixture** (lamp plus driver/ballast), not just bare lamp watts.",
              "problem": "A $120\\text{ m}^2$ office installs $20$ LED troffers drawing $40\\text{ W}$ each (including driver). Find total lighting power and Lighting Power Density (LPD) in $\\text{W/m}^2$.",
              "answer": "$P_{\\text{tot}} = 800\\text{ W}$; $\\text{LPD} \\approx 6.67\\text{ W/m}^2$.",
              "walkthrough": "1. **Find total connected lighting power ($P_{\\text{tot}}$):** We have $N = 20$ installed LED fixtures drawing $P_{\\text{fix}} = 40\\text{ W}$ each (driver losses already included). Multiply: $P_{\\text{tot}} = 20 \\times 40\\text{ W} = \\mathbf{800\\text{ W}}$ ($0.80\\text{ kW}$).\n2. **Calculate Lighting Power Density (LPD):** Divide total lighting watts by floor area $A = 120\\text{ m}^2$: $\\text{LPD} = 800\\text{ W} / 120\\text{ m}^2 = 6.667\\text{ W/m}^2 \\approx \\mathbf{6.67\\text{ W/m}^2}$."
            },
            {
              "label": "Exterior Floodlighting Design: Required Lamp Count ($N$)",
              "eq": "N = \\frac{E \\cdot A \\cdot \\text{WLF}}{\\Phi \\cdot \\text{CBF} \\cdot \\text{MF}}",
              "vars": [
                [
                  "$N$",
                  "minimum number of floodlight projectors needed to illuminate an exterior facade, sign, or sports yard (always round **up** to the next whole fixture)"
                ],
                [
                  "$E, A$",
                  "target maintained illuminance (in lux for area in $\\text{m}^2$, or foot-candles for area in $\\text{ft}^2$) and total surface area $A$ being floodlit"
                ],
                [
                  "$\\text{WLF}$",
                  "**Waste Light Factor** (always **$> 1$**; typically $1.2$ for rectangular facades and up to $1.5$ for irregular shapes or statues): accounts for beam light that spills outside the target boundary"
                ],
                [
                  "$\\Phi$",
                  "initial total luminous flux emitted by each lamp (in lumens, $\\text{lm}$)"
                ],
                [
                  "$\\text{CBF}$",
                  "**Coefficient of Beam Factor** (also called Beam Utilization Factor, $0 < \\text{CBF} < 1$, commonly $0.3$ to $0.7$): fraction of lamp lumens actually aimed inside the useful projector beam"
                ],
                [
                  "$\\text{MF}$",
                  "**Maintenance Factor** ($0 < \\text{MF} < 1$, commonly $0.60$ to $0.80$ outdoors): accounts for dirt, weather haze, and gradual lamp aging"
                ]
              ],
              "steps": [
                "Match the area unit to the illuminance unit (lux with $\\text{m}^2$, or foot-candles with $\\text{ft}^2$), then multiply $E \\cdot A$ by the **Waste Light Factor ($\\text{WLF} > 1$)** in the numerator.",
                "Multiply lamp lumens $\\Phi$ by **Coefficient of Beam Factor ($\\text{CBF} < 1$)** and **Maintenance Factor ($\\text{MF} < 1$)** in the denominator.",
                "Divide numerator by denominator and round **up** to the next integer fixture count. As an everyday analogy (not a literal optical proof), shining a flashlight at a rectangular billboard wastes some glow past the edges (WLF), loses stray glow inside the reflector housing (CBF), and dims as dust coats the glass (MF)—unlike a simple flashlight, real projectors also overlap multiple beams for smooth uniformity."
              ],
              "variations": [
                "**Depreciation Factor swap:** If a problem gives a **Depreciation Factor ($\\text{DF} = 1/\\text{MF} > 1$)** instead of a Maintenance Factor ($< 1$), multiply $\\text{DF}$ in the **numerator** rather than dividing by it in the denominator."
              ],
              "example": "Floodlighting a $30\\text{ m} \\times 12\\text{ m}$ ($A = 360\\text{ m}^2$) rectangular facade to $E = 150\\text{ lux}$ with $\\text{WLF} = 1.2$, $\\Phi = 18{,}000\\text{ lm/lamp}$, $\\text{CBF} = 0.60$, and $\\text{MF} = 0.75$ gives numerator $150 \\times 360 \\times 1.2 = 64{,}800$ and denominator $18{,}000 \\times 0.60 \\times 0.75 = 8{,}100$, so $N = 64{,}800 / 8{,}100 = \\mathbf{8}$ floodlights.",
              "trap": "Check where every factor belongs by its size: **Waste Light Factor ($> 1$)** goes in the **numerator** (requiring *more* lamps to make up for edge spill), while **Coefficient of Beam Factor ($< 1$)** and **Maintenance Factor ($< 1$)** go in the **denominator**.",
              "problem": "A rectangular building facade measuring $30\\text{ m} \\times 12\\text{ m}$ must be floodlit to $150\\text{ lux}$. Each floodlight projector uses an $18{,}000\\text{ lm}$ lamp with Coefficient of Beam Factor $\\text{CBF} = 0.60$, Waste Light Factor $\\text{WLF} = 1.2$, and Maintenance Factor $\\text{MF} = 0.75$. How many projectors are required?",
              "answer": "**$8$ floodlight projectors**.",
              "walkthrough": "1. **Calculate the illuminated area and numerator:** The rectangular facade has area $A = 30\\text{ m} \\times 12\\text{ m} = 360\\text{ m}^2$. Multiply target illuminance ($150\\text{ lux}$), area ($360\\text{ m}^2$), and Waste Light Factor ($\\text{WLF} = 1.2$, because some beam light spills past the building edges): $150 \\times 360 = 54{,}000\\text{ lm}$, then $54{,}000 \\times 1.2 = 64{,}800\\text{ lm}$.\n2. **Calculate usable maintained lumens per floodlight (denominator):** Multiply initial lamp lumens ($18{,}000\\text{ lm}$) by Coefficient of Beam Factor ($0.60$): $18{,}000 \\times 0.60 = 10{,}800\\text{ lm}$. Multiply by Maintenance Factor ($0.75$): $10{,}800 \\times 0.75 = 8{,}100\\text{ usable lm/projector}$.\n3. **Divide to get projector count:** $N = \\frac{64{,}800}{8{,}100} = \\mathbf{8}$ floodlight projectors exactly (if a non-integer occurred, you would always round up to maintain at least $150\\text{ lux}$)."
            }
          ]
        }
      ]
    },
    {
      "id": "pec-wiring-sizing",
      "heading": "3. Philippine Electrical Code (PEC): Sizing, Voltage Drop, Derating & Rules",
      "lead": "The **Philippine Electrical Code (PEC 2017)** is the mandatory minimum electrical safety standard adopted by the Board of Electrical Engineering (BEE) under Republic Act (R.A.) 7920—master these exact multipliers, limits, and official definitions.",
      "blocks": [
        {
          "type": "concept",
          "title": "PEC Conductor Sizing, Motor Rules, Voltage Drop, Derating & Conduit Fill",
          "body": "Every sizing calculation in the Philippine Electrical Code (PEC 2017) balances two safety goals: preventing wire insulation from overheating during hours of continuous operation while permitting brief motor-starting current surges to pass without nuisance breaker trips.",
          "formulas": [
            {
              "label": "Continuous + Non-Continuous Load Sizing (PEC 125% Rule)",
              "eq": "I_{\\text{min}} = 1.25\\,I_{\\text{cont}} + 1.00\\,I_{\\text{non-cont}}",
              "vars": [
                [
                  "$I_{\\text{min}}$",
                  "minimum required conductor ampacity and overcurrent protective device (OCPD) rating for a branch circuit, feeder, or service ($\\text{A}$)"
                ],
                [
                  "$I_{\\text{cont}}$",
                  "**continuous load**: any load expected to carry its maximum current for **$3\\text{ hours}$ or more** (such as store lighting, office lighting, or electric space heaters)"
                ],
                [
                  "$I_{\\text{non-cont}}$",
                  "non-continuous load operating at peak current for less than $3\\text{ hours}$ ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Split the circuit's total current into continuous loads ($I_{\\text{cont}}$, running $3\\text{ hours}$ or longer) and non-continuous loads ($I_{\\text{non-cont}}$).",
                "Multiply the continuous portion by **$1.25$ ($125\\%$)** and add **$1.00$ ($100\\%$)** of the non-continuous portion.",
                "Select a wire ampacity and standard overcurrent protective device (OCPD) rating greater than or equal to $I_{\\text{min}}$. Notice that $1 / 1.25 = 0.80$, which is why standard breakers are loaded continuously to at most $80\\%$ of their rating."
              ],
              "variations": [
                "**Pure continuous load example:** A $25\\text{ A}$ continuous space heater requires a minimum branch circuit rating of $1.25 \\times 25 = 31.25\\text{ A}$.",
                "**Mixed motor and lighting feeders:** Multiply the single largest motor (and any continuous lighting load) by $125\\%$, while adding remaining motors and non-continuous loads at $100\\%$."
              ],
              "example": "A commercial feeder supplies $16\\text{ A}$ of continuous office lighting plus $10\\text{ A}$ of intermittent non-continuous receptacles. Multiplying the continuous portion gives $1.25 \\times 16 = 20.0\\text{ A}$, and adding the non-continuous $10.0\\text{ A}$ gives $I_{\\min} = 30.0\\text{ A}$.",
              "trap": "Under the Philippine Electrical Code, a load counts as **continuous** only if maximum current is expected to persist for **$3\\text{ hours}$ or more**—never multiply non-continuous loads by $1.25$.",
              "problem": "A commercial feeder carries $16\\text{ A}$ of continuous office lighting ($\\ge 3\\text{ h}$) plus $10\\text{ A}$ of non-continuous receptacles. Find the minimum required conductor ampacity under PEC 2017.",
              "answer": "**$30.0\\text{ A}$**.",
              "walkthrough": "1. **Separate continuous and non-continuous currents:** Under the Philippine Electrical Code (PEC 2017), the office lighting runs for $3\\text{ hours}$ or more, so $I_{\\text{cont}} = 16\\text{ A}$ gets the $125\\%$ ($1.25$) factor, while the intermittent receptacles ($I_{\\text{non-cont}} = 10\\text{ A}$) stay at $100\\%$ ($1.00$).\n2. **Substitute and compute each term:** Continuous term $= 1.25 \\times 16\\text{ A} = 20.0\\text{ A}$; non-continuous term $= 1.00 \\times 10\\text{ A} = 10.0\\text{ A}$.\n3. **Add to obtain minimum feeder ampacity:** $I_{\\min} = 20.0\\text{ A} + 10.0\\text{ A} = \\mathbf{30.0\\text{ A}}$."
            },
            {
              "label": "Single-Motor Branch & Multi-Motor Feeder Conductor Ampacity",
              "eq": "\\begin{aligned}I_{\\text{branch}} &= 1.25\\,\\text{FLA} \\\\I_{\\text{feeder}} &= 1.25\\,I_{\\max} + \\sum I_{\\text{rest}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{branch}}$",
                  "minimum conductor ampacity supplying a **single continuous-duty motor** ($\\text{A}$)"
                ],
                [
                  "$\\text{FLA}$",
                  "motor Full-Load Amperes taken from the **PEC Motor Full-Load Current Tables** (rather than just the motor nameplate, for sizing conductors and short-circuit protection)"
                ],
                [
                  "$I_{\\text{feeder}}$",
                  "minimum conductor ampacity for a **feeder supplying two or more motors** ($\\text{A}$)"
                ],
                [
                  "$I_{\\max}, \\sum I_{\\text{rest}}$",
                  "highest-rated motor full-load current (the only motor receiving the extra $+25\\%$) and the sum of all other motors' full-load currents at $100\\%$"
                ]
              ],
              "steps": [
                "For a **single motor**, multiply its Philippine Electrical Code table full-load current ($\\text{FLA}$) by **$1.25$ ($125\\%$)**.",
                "For **multiple motors on one feeder**, identify the single largest motor full-load current ($I_{\\max}$).",
                "Multiply **only $I_{\\max}$** by $1.25$, then add $100\\%$ of every other motor's full-load current (plus any lighting or receptacle loads using the $125\\% / 100\\%$ rule)."
              ],
              "variations": [
                "**When two motors tie for largest:** If a feeder serves two identical $20\\text{ A}$ motors, apply the $125\\%$ multiplier to **only one** of them and add the second at $100\\%$: $1.25(20) + 20 = 25 + 20 = 45\\text{ A}$."
              ],
              "example": "A feeder supplies three three-phase motors with table full-load currents of $28\\text{ A}$, $16\\text{ A}$, and $10\\text{ A}$. The branch circuit for the largest motor needs $1.25 \\times 28 = 35.0\\text{ A}$. The shared multi-motor feeder needs $1.25(28) + 16 + 10 = 35.0 + 26.0 = 61.0\\text{ A}$.",
              "trap": "Never multiply every motor on a multi-motor feeder by $125\\%$—under PEC Article 4.30, **only the single largest motor** receives the $125\\%$ multiplier.",
              "problem": "One feeder supplies three continuous-duty 3-phase motors with PEC table FLAs of $28\\text{ A}$, $16\\text{ A}$, and $10\\text{ A}$. Find the minimum branch conductor ampacity for the $28\\text{ A}$ motor alone and the minimum combined feeder ampacity.",
              "answer": "Single-motor branch: **$35.0\\text{ A}$**; multi-motor feeder: **$61.0\\text{ A}$**.",
              "walkthrough": "1. **Size the branch circuit for the $28\\text{ A}$ motor alone:** A single continuous-duty motor requires at least $125\\%$ of its Philippine Electrical Code table full-load current (FLA): $I_{\\text{branch}} = 1.25 \\times 28\\text{ A} = \\mathbf{35.0\\text{ A}}$.\n2. **Size the combined three-motor feeder:** Apply $125\\%$ strictly to the single largest motor ($28\\text{ A}$) and add the remaining two motors ($16\\text{ A}$ and $10\\text{ A}$) at $100\\%$. First sum the other motors: $16 + 10 = 26\\text{ A}$. Then add to the largest motor's $125\\%$ allowance: $I_{\\text{feeder}} = 35.0\\text{ A} + 26.0\\text{ A} = \\mathbf{61.0\\text{ A}}$."
            },
            {
              "label": "Motor Branch OCPD, Generator & Hermetic Compressor Multipliers",
              "eq": "\\begin{aligned}I_{\\text{CB}} &\\le 2.50\\,\\text{FLA}, \\quad I_{\\text{NTD fuse}} \\le 3.00\\,\\text{FLA} \\\\I_{\\text{gen/herm}} &\\ge 1.15\\,I_{\\text{rated}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{CB}}$",
                  "maximum inverse-time (thermal-magnetic) circuit breaker rating for squirrel-cage motor branch short-circuit and ground-fault protection (**$250\\%$** of table FLA)"
                ],
                [
                  "$I_{\\text{NTD fuse}}$",
                  "maximum non-time-delay fuse rating (**$300\\%$** of table FLA; a dual-element time-delay fuse uses **$175\\%$** of table FLA)"
                ],
                [
                  "$I_{\\text{gen/herm}}$",
                  "the **$115\\%$** PEC rule shared by both (1) conductors running from **generator terminals** to the first overcurrent device and (2) the branch **disconnecting means** for a **hermetic refrigerant motor-compressor**"
                ]
              ],
              "steps": [
                "For motor branch short-circuit and ground-fault protection (not thermal running overload), multiply the PEC table full-load current by $2.50$ for an inverse-time circuit breaker, $3.00$ for a non-time-delay fuse, or $1.75$ for a dual-element time-delay fuse.",
                "If that calculated value does not match a standard rating in PEC Table 2.40.1.6(A), the code permits stepping **up** to the next higher standard overcurrent protective device (OCPD) rating (for example, $84\\text{ A}$ steps up to $90\\text{ A}$).",
                "For generator terminal conductors or hermetic motor-compressor disconnects, multiply the rated nameplate current by **$1.15$ ($115\\%$)**."
              ],
              "variations": [
                "**Separate motor running overload protection:** Running overload relays use the motor's actual **nameplate** full-load current—typically **$125\\%$** for motors with service factor $\\ge 1.15$ or $40^\\circ\\text{C}$ temperature rise, and **$115\\%$** for all other motors.",
                "**Multi-motor feeder overcurrent device:** Start with the largest motor's branch short-circuit device rating and add the sum of the other motors' full-load currents—unlike single-motor branch rules, a feeder breaker never rounds **up** past that total (round **down** to the standard rating at or below the sum)."
              ],
              "example": "For a $28\\text{ A}$ squirrel-cage motor, the maximum inverse-time circuit breaker is $2.50 \\times 28 = 70\\text{ A}$ (a standard rating), and the maximum non-time-delay fuse is $3.00 \\times 28 = 84\\text{ A}$, which steps up to the next standard `90 A` fuse. For a $25\\text{ A}$ generator, lead ampacity must be at least $1.15 \\times 25 = 28.75\\text{ A}$.",
              "trap": "Keep the exact PEC percentages straight: **generator leads** and **hermetic compressor disconnects** use **$115\\%$** (not $125\\%$), whereas continuous-duty **motor branch conductors** use **$125\\%$**.",
              "problem": "For a $28\\text{ A}$ squirrel-cage motor, find the max inverse-time CB (`250%`) and max NTD fuse (`300%`, next standard size). Also state the PEC multiplier for **generator terminal leads** and **hermetic compressor disconnects**.",
              "answer": "Inverse-time CB: **$70\\text{ A}$**; NTD fuse: $84\\text{ A} \\to$ **$90\\text{ A}$** standard. Both generator leads and hermetic disconnects use **`115%`** (not `125%`).",
              "walkthrough": "1. **Size the inverse-time circuit breaker (CB):** Multiply the motor's table full-load current ($28\\text{ A}$) by $250\\%$ ($2.50$): $I_{\\text{CB}} = 2.50 \\times 28\\text{ A} = \\mathbf{70\\text{ A}}$. Because `70 A` is an exact standard circuit breaker size in PEC Table 2.40.1.6(A), select **`70 A`**.\n2. **Size the non-time-delay (NTD) fuse:** Multiply $28\\text{ A}$ by $300\\%$ ($3.00$): $I_{\\text{NTD}} = 3.00 \\times 28\\text{ A} = 84\\text{ A}$. Because `84 A` is not a standard fuse rating, PEC permits stepping up to the next standard rating, which is **`90 A`**.\n3. **Recall the $115\\%$ PEC pair:** Both conductors from generator terminals to the first overcurrent device (PEC Article 4.45) and the disconnecting means for a hermetic refrigerant motor-compressor (PEC Article 4.40) require at least **`115%`** of rated current."
            },
            {
              "label": "Branch & Feeder Voltage Drop (PEC 3% / 5% Limits)",
              "eq": "\\begin{aligned}V_{d,1\\phi} &= \\frac{2\\rho L I}{A}, \\quad V_{d,3\\phi} = \\frac{\\sqrt{3}\\,\\rho L I}{A} \\\\\\%V_d &= \\frac{V_d}{V_{\\text{nom}}}\\times 100\\% \\le 3\\%\\text{ branch},\\; 5\\%\\text{ total}\\end{aligned}",
              "diagram": {
                "id": "pec-voltage-drop-hierarchy",
                "caption": "Service-to-outlet wiring path illustrating Philippine Electrical Code (PEC) 3% feeder limit, 3% branch-circuit limit, and 5% combined total voltage drop cap."
              },
              "vars": [
                [
                  "$V_{d,1\\phi}, V_{d,3\\phi}$",
                  "line-to-line voltage drop in volts for single-phase circuits (factor **$2$** for outgoing and return wires) and balanced three-phase circuits (factor **$\\sqrt{3}$**)"
                ],
                [
                  "$L$",
                  "**one-way** circuit run length from panelboard to load in meters ($\\text{m}$)"
                ],
                [
                  "$\\rho, A$",
                  "conductor resistivity ($\\Omega\\cdot\\text{m}$; copper $\\approx 1.72\\times 10^{-8}$, aluminum $\\approx 2.82\\times 10^{-8}$) and conductor cross-sectional area ($\\text{m}^2$)"
                ],
                [
                  "$\\%V_d$",
                  "Philippine Electrical Code Informational Note guidelines: at most **$3\\%$** on a branch circuit alone or a feeder alone, and at most **$5\\%$** combined total (feeder plus branch) to the farthest outlet"
                ]
              ],
              "steps": [
                "Convert the conductor cross-sectional area from square millimeters to square meters ($A\\text{ in mm}^2 \\times 10^{-6}$), confirm one-way length $L$ in meters, and choose factor $2$ (single-phase) or $\\sqrt{3}$ (three-phase).",
                "Compute voltage drop $V_d$ (or use effective alternating-current impedance $V_{d,1\\phi} = 2 I L (R\\cos\\theta + X\\sin\\theta)$ when wire reactance and power factor are specified).",
                "Divide $V_d$ by nominal system voltage $V_{\\text{nom}}$, multiply by $100\\%$, and verify that a single branch or feeder stays within $3\\%$ and combined feeder plus branch stays within $5\\%$."
              ],
              "variations": [
                "**Sizing minimum wire area for a target voltage drop:** Rearrange to $A_{\\min,1\\phi} = \\frac{2\\rho L I}{V_d}$ or $A_{\\min,3\\phi} = \\frac{\\sqrt{3}\\,\\rho L I}{V_d}$, convert to $\\text{mm}^2$, and pick the next larger standard PEC metric wire size (`2.0, 3.5, 5.5, 8.0, 14, 22, 30 mm²` and up)."
              ],
              "example": "A single-phase $230\\text{ V}$ branch circuit carries $30\\text{ A}$ over a $40\\text{ m}$ one-way run using $8.0\\text{ mm}^2$ copper ($A = 8.0\\times 10^{-6}\\text{ m}^2$, $\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$). The numerator is $2(1.72\\times 10^{-8})(40)(30) = 4.128\\times 10^{-5}\\text{ V}\\cdot\\text{m}^2$. Dividing by $8.0\\times 10^{-6}\\text{ m}^2$ yields $V_d = 5.16\\text{ V}$, or $5.16 / 230 \\times 100\\% = 2.24\\% \\le 3\\%$ (passes).",
              "trap": "Always plug the **one-way** length $L$ into $2\\rho L I / A$—doubling $L$ manually AND keeping the factor of $2$ double-counts the return wire.",
              "problem": "A single-phase $230\\text{ V}$ branch circuit carries $30\\text{ A}$ over $40\\text{ m}$ one-way using $8.0\\text{ mm}^2$ copper ($\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$). Compute the voltage drop $V_d$ and percent drop, and check against PEC recommendations.",
              "answer": "$V_d = 5.16\\text{ V}$ ($2.24\\%$) — **passes** the $3\\%$ PEC branch-circuit recommendation.",
              "walkthrough": "1. **Convert units and choose the single-phase formula:** Because this is a single-phase circuit, use factor $2$ (for supply and return wires) with one-way length $L = 40\\text{ m}$, current $I = 30\\text{ A}$, copper resistivity $\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$, and wire area $A = 8.0\\text{ mm}^2 = 8.0\\times 10^{-6}\\text{ m}^2$.\n2. **Calculate voltage drop $V_d$ step by step:** Compute the numerator first: $2 \\times 1.72\\times 10^{-8} \\times 40 \\times 30 = 4.128\\times 10^{-5}\\text{ V}\\cdot\\text{m}^2$. Divide by $A = 8.0\\times 10^{-6}\\text{ m}^2$: $V_d = (4.128\\times 10^{-5}) / (8.0\\times 10^{-6}) = \\mathbf{5.16\\text{ V}}$.\n3. **Convert to percent and check the Philippine Electrical Code (PEC) limit:** Divide by nominal voltage $230\\text{ V}$: $\\%V_d = (5.16 / 230) \\times 100\\% = \\mathbf{2.24\\%}$. Because $2.24\\% \\le 3\\%$, the branch circuit **passes** the PEC voltage-drop recommendation."
            },
            {
              "label": "Ampacity Derating (Ambient Temperature & >3 Conductors)",
              "eq": "I_{\\text{adj}} = I_{\\text{table}} \\cdot f_{\\text{temp}} \\cdot f_{\\text{bundle}}",
              "vars": [
                [
                  "$I_{\\text{adj}}$",
                  "adjusted allowable conductor ampacity after applying heat derating factors ($\\text{A}$)"
                ],
                [
                  "$I_{\\text{table}}$",
                  "base ampacity from PEC Table 3.10.2.6, rated at a standard **$30^\\circ\\text{C}$** ambient temperature with at most **$3$** current-carrying conductors in a raceway"
                ],
                [
                  "$f_{\\text{temp}}$",
                  "ambient temperature correction factor (less than $1$ above $30^\\circ\\text{C}$; for instance, $0.88$ at $40^\\circ\\text{C}$ for $75^\\circ\\text{C}$-rated THWN insulation)"
                ],
                [
                  "$f_{\\text{bundle}}$",
                  "bundling adjustment factor applied when **more than $3$** current-carrying wires share one raceway (`4–6` wires: `80%`, `7–9` wires: `70%`, `10–20` wires: `50%`)"
                ]
              ],
              "steps": [
                "Look up the conductor's base ampacity $I_{\\text{table}}$ at $30^\\circ\\text{C}$ under its insulation temperature column ($60^\\circ\\text{C}$ TW, $75^\\circ\\text{C}$ THW/THWN, or $90^\\circ\\text{C}$ THHN).",
                "Count **only current-carrying conductors** in the raceway: never count the green equipment grounding conductor (EGC), and do not count a balanced three-phase neutral unless nonlinear harmonic loads dominate.",
                "Multiply $I_{\\text{table}} \\times f_{\\text{temp}} \\times f_{\\text{bundle}}$ to get adjusted ampacity $I_{\\text{adj}}$, and confirm the final current never exceeds the equipment terminal temperature rating ($60^\\circ\\text{C}$ or $75^\\circ\\text{C}$)."
              ],
              "variations": [
                "**Maximum wires without bundling derating:** Up to **`3`** current-carrying conductors may occupy a raceway with **zero** bundling derating ($f_{\\text{bundle}} = 1.00$).",
                "**Advantage of $90^\\circ\\text{C}$ THHN wire:** Even when panel terminals are rated at $75^\\circ\\text{C}$, PEC lets you start derating from the higher $90^\\circ\\text{C}$ ampacity column—as long as the final derated value stays at or below the $75^\\circ\\text{C}$ terminal ampacity."
              ],
              "example": "A $75^\\circ\\text{C}$ THWN wire rated $50\\text{ A}$ at $30^\\circ\\text{C}$ runs alongside $5$ other current-carrying wires (total $6$ current-carrying wires, giving $f_{\\text{bundle}} = 0.80$) inside a $40^\\circ\\text{C}$ boiler room ($f_{\\text{temp}} = 0.88$). Multiplying sequentially gives $50 \\times 0.88 = 44.0\\text{ A}$, and $44.0 \\times 0.80 = 35.2\\text{ A}$.",
              "trap": "Never include the green equipment grounding conductor (EGC) in the current-carrying conductor count for ampacity derating—it carries zero current during normal operation.",
              "problem": "A $75^\\circ\\text{C}$ THWN wire ($50\\text{ A}$ base at $30^\\circ\\text{C}$) runs with $6$ current-carrying conductors ($f_{\\text{bundle}} = 0.80$) plus 1 green EGC inside a $40^\\circ\\text{C}$ room ($f_{\\text{temp}} = 0.88$). Compute its adjusted ampacity.",
              "answer": "**$35.2\\text{ A}$** (the green EGC is excluded from the conductor count).",
              "walkthrough": "1. **Verify the conductor count and factors:** The green equipment grounding conductor (EGC) carries no normal load current and is excluded from derating. That leaves $6$ current-carrying conductors (in the `4–6` tier, $f_{\\text{bundle}} = 0.80$), with ambient temperature factor $f_{\\text{temp}} = 0.88$ and base ampacity $I_{\\text{table}} = 50\\text{ A}$.\n2. **Apply temperature and bundling multipliers step by step:** First apply temperature derating: $50\\text{ A} \\times 0.88 = 44.0\\text{ A}$. Next apply the conduit bundling factor: $44.0\\text{ A} \\times 0.80 = \\mathbf{35.2\\text{ A}}$."
            },
            {
              "label": "Conduit Fill Limit (PEC Chapter 9: 53% / 31% / 40% Rule)",
              "eq": "\\%\\text{Fill} = \\frac{\\sum A_{\\text{wire}}}{A_{\\text{conduit}}} \\times 100\\% \\le \\begin{cases} 53\\% & (1\\text{ wire}) \\\\ 31\\% & (2\\text{ wires}) \\\\ 40\\% & (\\ge 3\\text{ wires}) \\end{cases}",
              "vars": [
                [
                  "$\\%\\text{Fill}$",
                  "percentage of the conduit's internal cross-sectional area occupied by conductors (including their insulation jackets)"
                ],
                [
                  "$\\sum A_{\\text{wire}}$",
                  "sum of the total insulated cross-sectional areas of **every** conductor inside the pipe—including neutral and equipment grounding wires ($\\text{mm}^2$)"
                ],
                [
                  "$A_{\\text{conduit}}$",
                  "internal cross-sectional area of the conduit ($\\frac{\\pi}{4} D_{\\text{in}}^2$, in $\\text{mm}^2$)"
                ]
              ],
              "steps": [
                "Sum the total **insulated** cross-sectional areas of every conductor pulled through the conduit—hot wires, neutrals, and grounding conductors all occupy physical space.",
                "Divide that total wire area by the internal conduit area $A_{\\text{conduit}}$ and multiply by $100\\%$.",
                "Compare against the exact PEC Chapter 9 limits: **$53\\%$** for $1$ wire, **$31\\%$** for $2$ wires, and **$40\\%$** for $3$ or more wires (short conduit nipples up to $600\\text{ mm}$ long are permitted up to $60\\%$ fill)."
              ],
              "variations": [
                "**Why two wires get the strictest limit (`31%`):** Two round wires pulled side by side around a bend can wedge tightly across the inner diameter of the pipe (jamming), risking torn insulation. Three or more wires nest into a rounder bundle that slides around bends more easily."
              ],
              "example": "Four insulated wires of $24\\text{ mm}^2$ each (including the grounding wire) total $4 \\times 24 = 96\\text{ mm}^2$. Inside a $25\\text{ mm}$ electrical metallic tubing (EMT) conduit of internal area $342\\text{ mm}^2$, percent fill is $(96 / 342) \\times 100\\% = 28.07\\% \\approx 28.1\\%$, which safely passes the $40\\%$ ceiling for three or more wires.",
              "trap": "Keep the two conduit rules separate: for **ampacity derating**, exclude the grounding wire; for **conduit fill**, you **must include** both the grounding wire and the insulation thickness of every conductor.",
              "problem": "Four insulated wires ($24\\text{ mm}^2$ each, including ground) occupy a conduit of internal area $342\\text{ mm}^2$. Calculate percent conduit fill and compare it against PEC Chapter 9 ceilings for 1, 2, and 3+ wires.",
              "answer": "**$28.1\\%$** — **passes** the $40\\%$ limit for $3+$ wires (PEC limits: `53%` for 1, `31%` for 2, `40%` for 3+).",
              "walkthrough": "1. **Sum the total physical area of all four insulated wires:** Every conductor—including the equipment grounding wire—takes up physical room inside the conduit, so multiply $4 \\times 24\\text{ mm}^2 = 96\\text{ mm}^2$.\n2. **Divide by internal conduit area and express as a percentage:** Divide $96\\text{ mm}^2$ by $342\\text{ mm}^2$ to get $0.2807$, then multiply by $100\\%$: $\\%\\text{Fill} = 28.07\\% \\approx \\mathbf{28.1\\%}$.\n3. **Compare with PEC Chapter 9 limits:** For $1$ wire the limit is `53%`, for $2$ wires it is `31%`, and for $3$ or more wires it is `40%`. Because four wires fall in the `3+` category and $28.1\\% \\le 40\\%$, the conduit fill **passes** comfortably."
            }
          ]
        },
        {
          "type": "table",
          "caption": "PEC 2017 Core Numbers, Clearances, Grounding & Wiring Rules",
          "headers": [
            "PEC Category",
            "Exact Code Requirement / Value",
            "Exam Memory Anchor"
          ],
          "rows": [
            [
              "**Minimum Wire Sizes**",
              "General lighting branch circuit: **`2.0 mm²`**; Service drop or lateral: **`8.0 mm²` copper** (`14 mm²` aluminum); Stranded required in raceways: **`8.0 mm²` and larger**",
              "Remember `2.0` branch, `8.0` service and stranded."
            ],
            [
              "**Voltage Drop Limits**",
              "Branch circuit alone or feeder alone: **$\\le 3\\%$**; Combined feeder plus branch total: **$\\le 5\\%$**",
              "`3%` solo / `5%` combined total (PEC Informational Note)."
            ],
            [
              "**Conduit Fill & Derating**",
              "Conduit fill: **1 wire `53%`**, **2 wires `31%`**, **3+ wires `40%`**; Ampacity derating starts above **3** current-carrying wires (`4–6`: `80%`, `7–9`: `70%`)",
              "`53 / 31 / 40` fill; maximum `3` wires without bundling derating."
            ],
            [
              "**Grounding & Bonding**",
              "Single ground rod, pipe, or plate resistance **$\\le 25\\,\\Omega$**; Second supplemental rod spacing **$\\ge 1{,}800\\text{ mm}$**; Equipment grounding conductor (EGC) color: **Green**; connections must be **permanent and continuous**",
              "`25 ohms`, `1,800 mm`, Green = EGC."
            ],
            [
              "**Overhead Service Clearances**",
              "Roof `2,500 mm`; Pedestrian walkway / drip loop ($\\le 150\\text{ V}$) `3,000 mm`; Residential driveway ($\\le 300\\text{ V}$) `3,700 mm`; Over $300\\text{ V}$ `4,500 mm`; Public street / trucks `5,500 mm`; Railroad tracks `7,500 mm`; Windows `900 mm`; Swimming pool `6,900 mm`",
              "Step up cleanly: `2.5 -> 3.0 -> 3.7 -> 4.5 -> 5.5 -> 7.5 m`."
            ],
            [
              "**Underground Burial Depth**",
              "Direct-buried cable: **`600 mm`**; Approved direct-burial polyvinyl chloride (PVC) conduit: **`450 mm`**; Rigid metal conduit (RMC) or intermediate metal conduit (IMC): **`150 mm`**",
              "Stronger pipe allows a shallower trench: `600 / 450 / 150 mm`."
            ],
            [
              "**Receptacles & Panelboards**",
              "Kitchen countertop maximum height **`500 mm`**; Basin or bathtub horizontal maximum **`900 mm`**; Wall receptacle maximum height **`1,700 mm`**; Single-phase residential service feeder minimum rule **`55 A`** (or `60 A` standard)",
              "Kitchen `500 mm`, Bathroom `900 mm`, Wall `1,700 mm`."
            ],
            [
              "**General Lighting Loads**",
              "Dwelling unit **`24 VA/m²`**; Office **`28 VA/m²`**; Industrial **`16 VA/m²`**; Typical outlet estimates `100 VA` per lighting outlet, `180–200 VA` per convenience outlet; Dwelling lighting demand: **`100%`** of first `3,000 VA`, `35%` of remainder",
              "`24` Home, `28` Office, `16` Industrial; `100%` first `3,000 VA`."
            ],
            [
              "**Hazardous Locations**",
              "**Class I**: flammable gases or vapors (gasoline); **Class II**: combustible dust (flour mills, fireworks); **Class III**: easily ignitable fibers or flyings (textiles, sawmills)",
              "Gas (Class I) $\\to$ Dust (Class II) $\\to$ Fibers (Class III)."
            ],
            [
              "**Protection & Safety Signs**",
              "**Ground-Fault Circuit Interrupter (GFCI)** = shock protection (`4–6 mA`); **Arc-Fault Circuit Interrupter (AFCI)** = arcing fire protection; Over $600\\text{ V}$ sign: **`DANGER - HIGH VOLTAGE - KEEP OUT`**",
              "GFCI protects people, AFCI prevents fires; `10 A` is not a standard circuit breaker."
            ]
          ],
          "note": "PEC 2017 consists of **Part I** (wiring inside buildings plus watercraft) and **Part II** (outside supply and communication lines). It is enforced locally by the **Office of the Building Official (OBO)** Electrical Engineer, and an Electrical Permit requires **5 sets** of plans signed and sealed by a **Professional Electrical Engineer (PEE)**.",
          "problem": "Recall the exact PEC 2017 thresholds for: minimum lighting branch copper wire, single ground-rod max resistance and twin-rod spacing, direct-burial versus PVC versus RMC trench depths, and Class I / II / III hazardous locations.",
          "answer": "Minimum lighting wire: **`2.0 mm²`** (stranded/service: `8.0 mm²`); Ground rod: **$\\le 25\\,\\Omega$**, second rod **$\\ge 1{,}800\\text{ mm}$**; Burial depths: **`600 mm`** direct / **`450 mm`** PVC / **`150 mm`** RMC; Hazardous: **Class I** gases, **Class II** dust, **Class III** fibers.",
          "walkthrough": "1. **Wire and grounding rules:** General lighting branch circuits start at `2.0 mm²` copper (while service drops and stranded conductors in raceways start at `8.0 mm²`). A single ground rod must measure $25\\,\\Omega$ or less, and any supplemental rod must sit at least $1{,}800\\text{ mm}$ ($1.8\\text{ m}$) away.\n2. **Burial depth logic and hazardous classes:** Mechanical armor dictates trench depth—unprotected direct-buried cable needs the deepest cover (`600 mm`), nonmetallic PVC sits in the middle (`450 mm`), and heavy steel rigid metal conduit (RMC) needs the least (`150 mm`). Hazardous fuels step from lightest to heaviest: **Class I** gases/vapors, **Class II** combustible dust, and **Class III** ignitable fibers."
        },
        {
          "type": "table",
          "caption": "Official PEC Definitions (Exact Word-for-Word Exam Distinctions)",
          "headers": [
            "PEC Official Term",
            "Exact Plain-English Meaning Under PEC 2017",
            "Common Exam Mix-Up to Avoid"
          ],
          "rows": [
            [
              "**Approved**",
              "Acceptable to the **authority having jurisdiction (AHJ)** (in the Philippines, typically the Office of the Building Official).",
              "Do not confuse with Listed or Labeled, which come from testing laboratories."
            ],
            [
              "**Identified**",
              "Recognizable as **suitable for the specific purpose, function, use, environment, or application**.",
              "Focuses on **suitability** for a specific job rather than laboratory listing."
            ],
            [
              "**Listed**",
              "Equipment or materials included in a **published list** maintained by an accredited testing organization (such as Underwriters Laboratories or Bureau of Philippine Standards).",
              "Think of a **published catalog list** maintained by a testing laboratory."
            ],
            [
              "**Labeled**",
              "Equipment bearing an attached **label, symbol, or identifying mark** of a testing organization indicating compliance.",
              "Think of the physical **sticker or stamp** attached to the product."
            ],
            [
              "**Readily Accessible**",
              "Capable of being reached **quickly** for operation, renewal, or inspection without climbing, moving obstacles, or using portable ladders or tools.",
              "Plain **Accessible** allows ladders or locked panels; **Readily Accessible** means instant hands-on reach."
            ],
            [
              "**Grounded (Conductor)**",
              "A system or circuit conductor intentionally connected to earth—specifically the **white or gray neutral wire** that carries normal return current.",
              "Carries normal load return current and uses white or gray insulation."
            ],
            [
              "**Grounding (EGC / Electrode)**",
              "The safety path tying non-current-carrying metal enclosures to earth (**green equipment grounding conductor** plus the **grounding electrode** rod).",
              "Carries zero normal current—carries fault current only so the breaker trips safely."
            ],
            [
              "**Bonding**",
              "The **permanent joining of metallic parts** to form an electrically conductive path ensuring electrical continuity and safe fault-current capacity.",
              "Ties metal pipes, raceways, and boxes together so zero shock voltage develops between them."
            ],
            [
              "**Overcurrent vs. Overload**",
              "**Overcurrent** means **any** current above rated ampacity (covering overload, short circuit, and ground fault); **Overload** means operation above full-load rating **excluding** short circuits and ground faults.",
              "Overcurrent is the broad umbrella; overload is strictly sustained excess load current."
            ],
            [
              "**Dry / Damp / Wet Locations**",
              "**Dry**: not normally subject to dampness (though it may be **temporarily** subject to dampness or wetness, such as during building construction); **Damp**: protected from weather with moderate moisture (under canopies or in basements); **Wet**: underground, in concrete slabs, or directly exposed to weather and saturation.",
              "Classic exam trick: a **Dry** location is explicitly allowed to be **temporarily** wet during construction."
            ]
          ],
          "note": "Also lock in PEC rule phrasing: **Mandatory Rules** use **`shall`** or **`shall not`**; **Permissive Rules** use **`shall be permitted`** or **`shall not be required`**; **Fine Print Notes (FPNs)** and **Appendices** are strictly explanatory and **not enforceable**.",
          "problem": "Distinguish PEC official definitions of **Approved**, **Identified**, **Listed**, and **Labeled**, and explain why a building under construction can still be classified as a **Dry location**.",
          "answer": "**Approved** = acceptable to the AHJ (OBO); **Identified** = suitable for a specific use/environment; **Listed** = in a testing lab's published list; **Labeled** = bears an attached testing-lab mark. A **Dry location** is not normally subject to dampness, though it may be **temporarily** subject to dampness or wetness (as during construction).",
          "walkthrough": "1. **Separate the four official approval and suitability terms:** **Approved** refers strictly to acceptance by the local authority having jurisdiction (such as the Office of the Building Official). **Identified** refers to suitability for a specific purpose or environment. **Listed** means appearing in a testing organization's published catalog, while **Labeled** means carrying that organization's physical mark or sticker.\n2. **Apply the exact PEC Dry-location wording:** PEC Article 1.1 defines a **Dry location** as one not normally subject to dampness or wetness, explicitly noting that it may be **temporarily** subject to dampness or wetness—as occurs in an unroofed building during construction."
        },
        {
          "type": "table",
          "caption": "PEC Rule Categories, Grounding Conductors & Article 5.0 Hazardous Locations",
          "headers": [
            "PEC Topic",
            "Official Classification / Conductor",
            "Exact Rule, Role & Board-Exam Trap"
          ],
          "rows": [
            [
              "**Rule Categories**",
              "**Mandatory Rules** (`shall` / `shall not`)",
              "Strict, legally enforceable requirements that permit **no** deviation unless granted formal special permission by the authority having jurisdiction (AHJ)."
            ],
            [
              "**Rule Categories**",
              "**Permissive Rules** (`shall be permitted` / `shall not be required`)",
              "Options or alternatives explicitly allowed—never forced—by the code."
            ],
            [
              "**Rule Categories**",
              "**Explanatory Material** (Informational / Fine Print Notes, Appendices)",
              "Clarifying text and design tips that are **NOT enforceable**. Exam trap: **`\"Construction Rule\"` is NOT a PEC rule category!**"
            ],
            [
              "**Grounding Conductors**",
              "**Grounding Electrode Conductor (GEC)**",
              "Connects the system grounded conductor and/or equipment grounding bus at the service straight to the **earth grounding electrode** (ground rod, plate, water pipe, or concrete-encased rebar)."
            ],
            [
              "**Grounding Conductors**",
              "**Equipment Grounding Conductor (EGC)**",
              "**Green**, green-with-yellow stripe, or bare safety wire tying metal enclosures, frames, and conduits back to the panel so fault current trips the breaker quickly. Carries **zero** normal load current."
            ],
            [
              "**Grounding Conductors**",
              "**Grounded (Neutral) Conductor**",
              "**White or gray** insulated circuit wire intentionally bonded to earth at the service only. Unlike the EGC, it **carries normal return load current** every day."
            ],
            [
              "**Article 5.0 Hazard Classes**",
              "**Class I** (Gases/Vapors) · **Class II** (Dusts) · **Class III** (Fibers/Flyings)",
              "Class I covers flammable vapors/gases (gasoline, methane, paint booths); Class II covers combustible dusts (flour mills, coal, grain silos); Class III covers easily ignitable fibers or flyings (cotton lint, sawmills, textile plants)."
            ],
            [
              "**Article 5.0 Divisions**",
              "**Division 1** (normal) vs. **Division 2** (abnormal)",
              "**Division 1**: ignitable concentrations exist under **normal** daily operation (or frequent repair/maintenance). **Division 2**: hazardous fuels are normally sealed inside closed pipes/tanks and escape only during **abnormal** leaks, ruptures, or ventilation failure."
            ]
          ],
          "note": "Keep the three grounding conductors separate at a glance: **Neutral (Grounded)** = white/gray return current; **EGC** = green/bare metal-box fault path; **GEC** = thick wire tying the service panel down into the earth ground rod.",
          "problem": "Which of the following is **NOT** a PEC rule category: Mandatory Rule, Permissive Rule, Explanatory Note, or Construction Rule? Also distinguish **GEC**, **EGC**, and **Grounded (Neutral) Conductor**, and classify an enclosed tank room where flammable gasoline vapor escapes only if a pipe ruptures.",
          "answer": "**`\"Construction Rule\"`** is **NOT** a PEC rule category (the three are Mandatory, Permissive, and Explanatory). **GEC** runs from the service panel to the earth electrode; **EGC** (green/bare) bonds metal frames for fault current only; **Grounded (Neutral)** (white/gray) carries normal return current. Sealed gasoline piping that leaks only abnormally is **Class I, Division 2**.",
          "walkthrough": "1. **Identify the fake PEC rule category:** The Philippine Electrical Code (PEC) organizes text strictly into **Mandatory Rules** (`shall` / `shall not`), **Permissive Rules** (`shall be permitted` / `shall not be required`), and **Explanatory Notes** (Informational / Fine Print Notes and Appendices, non-mandatory). **`\"Construction Rule\"`** is a classic exam distractor and does not exist as a PEC rule category.\n2. **Separate the three grounding-system conductors:** The **Grounded (Neutral) Conductor** (white/gray) is an active circuit wire carrying normal return current back to the source. The **Equipment Grounding Conductor (EGC)** (green/bare) stays idle during normal use and only guides fault current from energized metal enclosures to trip the breaker. The **Grounding Electrode Conductor (GEC)** ties the service panel's grounding bus directly into the buried earth electrode (rod, plate, or rebar).\n3. **Classify the hazardous tank room under Article 5.0:** Gasoline produces flammable **vapors/gases**, placing it in **Class I**. Because the vapor is normally sealed inside closed pipes and escapes only during an **abnormal** pipe rupture or valve leak, the room is **Division 2**—making the full classification **Class I, Division 2**."
        },
        {
          "type": "concept",
          "title": "Substation Grounding Safety (IEEE Std 80: Step vs. Touch Potential)",
          "body": "During a high-voltage substation ground fault, thousands of amperes pour into the earth grid, raising the soil voltage in a steep funnel around the substation. **Step potential** is the voltage difference between a worker's **two feet spaced $1\\text{ m}$ apart** while walking. **Touch potential** is the voltage difference between a worker's **hand touching a grounded metal structure or fence** and their **feet standing $1\\text{ m}$ away**. Because touch-potential current flows across the **heart and chest**—and passes through two foot resistances in **parallel** instead of series—**touch potential is far more dangerous** than step potential. As an everyday analogy (not a literal insulating guarantee), spreading an $8\\text{–}15\\text{ cm}$ blanket of high-resistivity **crushed-rock gravel** across a switchyard works like laying a rough rubber mat underfoot to choke down shock current—the analogy stops short because wet or dusty gravel still conducts electricity, which is why engineers apply a thin-layer derating factor $C_s$.",
          "formulas": [
            {
              "label": "IEEE Std 80 Tolerable Step & Touch Potentials (50 kg Body)",
              "eq": "\\begin{aligned}E_{\\text{step},50} &= (1{,}000 + 6\\,C_s\\,\\rho_s)\\frac{0.116}{\\sqrt{t_s}} \\\\E_{\\text{touch},50} &= (1{,}000 + 1.5\\,C_s\\,\\rho_s)\\frac{0.116}{\\sqrt{t_s}}\\end{aligned}",
              "vars": [
                [
                  "$E_{\\text{step},50}, E_{\\text{touch},50}$",
                  "maximum tolerable step and touch voltages (in volts) before risking ventricular fibrillation in a $50\\text{ kg}$ person (Institute of Electrical and Electronics Engineers, IEEE Std 80; heavier $70\\text{ kg}$ benchmark uses $0.157$ instead of $0.116$)"
                ],
                [
                  "$1{,}000\\,\\Omega$",
                  "assumed internal electrical resistance of the human body hand-to-foot or foot-to-foot"
                ],
                [
                  "$\\rho_s, C_s$",
                  "electrical resistivity of the **crushed-rock surface layer** ($\\Omega\\cdot\\text{m}$; typically $2{,}500\\text{ to }3{,}000\\,\\Omega\\cdot\\text{m}$ when wet) and dimensionless surface-layer derating factor $C_s \\le 1$ (accounts for finite gravel thickness over lower-resistivity soil)"
                ],
                [
                  "$t_s$",
                  "duration of the fault shock in seconds (faster protective-relay clearing lowers $\\sqrt{t_s}$ and dramatically raises safe voltage limits)"
                ]
              ],
              "steps": [
                "Compute the safe body-current factor $0.116 / \\sqrt{t_s}$ first using the relay/breaker fault clearing time $t_s$ in seconds (for $50\\text{ kg}$ body weight; use $0.157 / \\sqrt{t_s}$ for $70\\text{ kg}$).",
                "Multiply the surface-layer derating factor $C_s$ by crushed-rock resistivity $\\rho_s$ to get the effective surface resistivity $C_s\\rho_s$.",
                "Add $6\\,C_s\\rho_s$ to $1{,}000\\,\\Omega$ for **step potential** (two feet in **series**: $3\\rho_s + 3\\rho_s = 6\\rho_s$), or add $1.5\\,C_s\\rho_s$ to $1{,}000\\,\\Omega$ for **touch potential** (two feet in **parallel**: $\\frac{1}{2}\\times 3\\rho_s = 1.5\\rho_s$), then multiply by $0.116 / \\sqrt{t_s}$."
              ],
              "variations": [
                "**Why crushed-rock gravel multiplies safety:** On bare damp soil ($\\rho_s = 100\\,\\Omega\\cdot\\text{m}, C_s = 1.0$) with $t_s = 0.5\\text{ s}$, tolerable touch voltage is only $1{,}150 \\times 0.16405 \\approx 188.7\\text{ V}$. Adding a wet crushed-rock layer ($\\rho_s = 2{,}500\\,\\Omega\\cdot\\text{m}, C_s = 0.80$) raises tolerable touch voltage nearly **$3.5\\times$** to **$656.2\\text{ V}$**!"
              ],
              "example": "For a $50\\text{ kg}$ worker during a $t_s = 0.5\\text{ s}$ fault on a wet crushed-rock yard ($\\rho_s = 2{,}500\\,\\Omega\\cdot\\text{m}, C_s = 0.80$), $C_s\\rho_s = 2{,}000\\,\\Omega\\cdot\\text{m}$ and $0.116 / \\sqrt{0.5} = 0.16405\\text{ A}$. Therefore $E_{\\text{step},50} = (1{,}000 + 12{,}000)(0.16405) = \\mathbf{2{,}132.6\\text{ V}}$, whereas $E_{\\text{touch},50} = (1{,}000 + 3{,}000)(0.16405) = \\mathbf{656.2\\text{ V}}$.",
              "trap": "Never swap the `6` and `1.5` foot-resistance coefficients: **step** puts two feet in **series** (`6`, higher tolerable voltage), while **touch** puts two feet in **parallel** (`1.5`, much **lower** tolerable voltage—so touch potential almost always governs substation grid safety).",
              "problem": "Using IEEE Std 80 for a $50\\text{ kg}$ person, find the tolerable **step** and **touch** potentials for fault duration $t_s = 0.5\\text{ s}$ on a wet crushed-rock substation yard ($\\rho_s = 2{,}500\\,\\Omega\\cdot\\text{m}$, $C_s = 0.80$). Compare touch potential against bare soil ($\\rho_s = 100\\,\\Omega\\cdot\\text{m}, C_s = 1.0$).",
              "answer": "Crushed rock: $E_{\\text{step},50} \\approx \\mathbf{2{,}132.6\\text{ V}}$, $E_{\\text{touch},50} \\approx \\mathbf{656.2\\text{ V}}$ (bare soil touch: **$188.7\\text{ V}$**—gravel raises tolerable touch voltage by **$3.48\\times$**).",
              "walkthrough": "1. **Compute the fault-duration current term and effective gravel resistivity:** With $t_s = 0.5\\text{ s}$, $\\sqrt{0.5} = 0.70711$, so $\\frac{0.116}{\\sqrt{0.5}} = 0.164049\\text{ A}$. For the wet crushed-rock layer, multiply $C_s \\cdot \\rho_s = 0.80 \\times 2{,}500 = 2{,}000\\,\\Omega\\cdot\\text{m}$.\n2. **Calculate tolerable Step Potential (two feet in series):** Add $6 \\times 2{,}000 = 12{,}000\\,\\Omega$ to the $1{,}000\\,\\Omega$ body resistance to get $13{,}000\\,\\Omega$ total. Multiply by $0.164049\\text{ A}$: $E_{\\text{step},50} = 13{,}000 \\times 0.164049 = \\mathbf{2{,}132.6\\text{ V}}$.\n3. **Calculate tolerable Touch Potential (two feet in parallel):** Add $1.5 \\times 2{,}000 = 3{,}000\\,\\Omega$ to $1{,}000\\,\\Omega$ to get $4{,}000\\,\\Omega$ total. Multiply by $0.164049\\text{ A}$: $E_{\\text{touch},50} = 4{,}000 \\times 0.164049 = \\mathbf{656.2\\text{ V}}$.\n4. **Compare against bare soil:** With no gravel ($\\rho_s = 100\\,\\Omega\\cdot\\text{m}, C_s = 1.0$), touch resistance is only $1{,}000 + 1.5(100) = 1{,}150\\,\\Omega$, giving $E_{\\text{touch},50} = 1{,}150 \\times 0.164049 = \\mathbf{188.7\\text{ V}}$. High-resistivity crushed rock increases the tolerable touch voltage by $4{,}000 / 1{,}150 = \\mathbf{3.48\\times}$ because it places extra electrical resistance directly in series with the human body."
            }
          ]
        }
      ]
    },
    {
      "id": "ph-power-laws",
      "heading": "4. Philippine Electrical Engineering & Power Sector Laws",
      "lead": "Four landmark Republic Acts govern who may design and operate electrical installations, how the Philippine power grid is unbundled, how large facilities conserve energy, and how electricity theft is prosecuted.",
      "blocks": [
        {
          "type": "concept",
          "title": "Quantitative Statutory Checks (R.A. 7920 & R.A. 7832)",
          "body": "Two quantitative legal checks appear alongside statutory recall questions on the board exam: checking practitioner license limits under the **New Electrical Engineering Law (Republic Act No. 7920)** and auditing utility system losses under the **Anti-Electricity and Electric Transmission Lines/Materials Pilferage Act (Republic Act No. 7832)**.",
          "formulas": [
            {
              "label": "R.A. 7920 Practitioner Licensing Scope & RME Ceiling",
              "eq": "S_{\\text{RME}} \\le 500\\text{ kVA}, \\quad V_{\\text{RME}} \\le 600\\text{ V}",
              "vars": [
                [
                  "$S_{\\text{RME}}, V_{\\text{RME}}$",
                  "maximum installation capacity (**`500 kVA`**) and voltage (**`600 V`**) that a **Registered Master Electrician (RME)** may install, wire, operate, and maintain independently"
                ],
                [
                  "$\\text{REE}$",
                  "**Registered Electrical Engineer**: authorized to supervise operation and maintenance of electrical installations of **any kilovolt-ampere capacity and any voltage**, supervise installation, testing, and commissioning, and teach electrical engineering subjects"
                ],
                [
                  "$\\text{PEE}$",
                  "**Professional Electrical Engineer**: highest license grade—only a **PEE** is authorized to **sign and seal electrical plans and specifications** (unlimited capacity and voltage)"
                ]
              ],
              "steps": [
                "Compute the facility's apparent power rating in kilovolt-amperes using $S = \\sqrt{3}\\,V_{LL}\\,I_L / 1{,}000$ for three-phase service (or $S = V I / 1{,}000$ for single-phase service).",
                "Check **both** statutory ceilings simultaneously: $S \\le 500\\text{ kVA}$ **and** $V \\le 600\\text{ V}$. If either ceiling is exceeded, a Registered Electrical Engineer (REE) or Professional Electrical Engineer (PEE) is required.",
                "Remember that regardless of how small a building's kVA load is, **signing and sealing electrical plans** (5 sets for an Electrical Permit) is reserved exclusively for a **Professional Electrical Engineer (PEE)**."
              ],
              "variations": [
                "**Code of Ethics legal timeline (verified PRC BEE resolutions):** Originally promulgated under **Board of Electrical Engineering (BEE) Resolution No. 22, Series of 1995**, revised under **Board Resolution No. 08, Series of 2011**, and **currently governed by PRC BEE Resolution No. 65, Series of 2024** (adopted September 27, 2024). Resolution No. 65 explicitly repeals the 2011 code and adds modern rules on social media conduct, intellectual property (IP), plagiarism, non-disclosure agreements (NDAs), diversity and inclusion, and environmental and global responsibility.",
                "**PEE Dry Seal and Optional Quick-Response (QR) Code (PRC BEE Resolution No. 07, Series of 2025, May 7, 2025):** Permits a PEE to affix an **optional QR Code** supplementary to the mandatory physical PEE dry seal required under R.A. 7920 Section 26 and Implementing Rules and Regulations (IRR) Rule 2—the QR code never replaces the physical dry seal.",
                "**R.A. 7920 statutory structure:** **Article III (Sections 10–30)** covers Examination and Registration, and the law defines an **Electric Plant** as an establishment or system for the production and modification of electric energy."
              ],
              "example": "A small three-phase $230\\text{ V}$ warehouse draws a maximum service current of $1{,}000\\text{ A}$. Its apparent power is $S = \\sqrt{3}(230)(1{,}000)/1{,}000 = 398.4\\text{ kVA}$. Because $398.4\\text{ kVA} \\le 500\\text{ kVA}$ and $230\\text{ V} \\le 600\\text{ V}$, a Registered Master Electrician is legally permitted to operate and maintain it.",
              "trap": "Both conditions—capacity **$\\le 500\\text{ kVA}$** **and** voltage **$\\le 600\\text{ V}$**—must hold simultaneously for an RME. Even a tiny $100\\text{ kVA}$ substation running at $13.8\\text{ kV}$ exceeds $600\\text{ V}$ and requires an REE or PEE.",
              "problem": "A 3-phase, $230\\text{ V}$ warehouse draws $1{,}000\\text{ A}$ max service current. Compute its kVA load to determine whether an RME may legally operate it alone under R.A. 7920—and identify who must sign and seal its electrical plans, and whether PRC BEE Res. No. 07, s. 2025 replaces the physical PEE dry seal.",
              "answer": "$S \\approx 398.4\\text{ kVA}$ ($\\le 500\\text{ kVA}$ and $230\\text{ V} \\le 600\\text{ V}$), so an **RME may operate/maintain it alone**. Only a **PEE** may sign & seal the 5 sets of electrical plans; **PRC BEE Res. No. 07, s. 2025** allows an optional QR code **supplementary to** (never replacing) the mandatory PEE dry seal.",
              "walkthrough": "1. **Compute the warehouse's three-phase apparent power in kVA:** Given $V_{LL} = 230\\text{ V}$ and $I_L = 1{,}000\\text{ A}$, use $S = \\sqrt{3}\\,V_{LL}\\,I_L / 1{,}000$. Multiply $1.73205 \\times 230 = 398.37\\text{ V}$, multiply by $1{,}000\\text{ A}$ to get $398{,}370\\text{ VA}$, and divide by $1{,}000$ to obtain $S = \\mathbf{398.4\\text{ kVA}}$.\n2. **Check both Registered Master Electrician (RME) limits under R.A. 7920:** Capacity $398.4\\text{ kVA}$ is at or below $500\\text{ kVA}$, and voltage $230\\text{ V}$ is at or below $600\\text{ V}$. Because both limits are satisfied, an **RME may legally operate and maintain the installation alone**.\n3. **Verify plan-sealing authority and PRC BEE Res. No. 07, s. 2025:** Only a **Professional Electrical Engineer (PEE)** may sign and seal the 5 sets of electrical plans for permitting. Under **PRC BEE Resolution No. 07, Series of 2025**, a PEE may add an **optional QR Code** purely as a supplement—it **never replaces** the mandatory physical dry seal required under R.A. 7920 Section 26."
            },
            {
              "label": "R.A. 7832 System Loss Formula & Statutory Cap Check",
              "eq": "\\%SL = \\frac{E_{\\text{in}} - E_{\\text{billed}}}{E_{\\text{in}}} \\times 100\\%",
              "vars": [
                [
                  "$\\%SL$",
                  "percentage distribution system loss, combining technical losses ($I^2R$ wire heating and transformer core losses) plus non-technical losses (electricity pilferage and metering errors)"
                ],
                [
                  "$E_{\\text{in}}$",
                  "total electrical energy purchased or generated and delivered into the utility's distribution grid ($\\text{kWh}$ or $\\text{MWh}$)"
                ],
                [
                  "$E_{\\text{billed}}$",
                  "total metered electrical energy billed to customers plus authorized utility company use ($\\text{kWh}$ or $\\text{MWh}$)"
                ]
              ],
              "steps": [
                "Subtract total billed energy ($E_{\\text{billed}}$) from total energy injected into the grid ($E_{\\text{in}}$) to determine lost energy.",
                "Divide lost energy by total **input energy $E_{\\text{in}}$** and multiply by $100\\%$ to get percent system loss ($\\%SL$).",
                "Compare against the statutory R.A. 7832 recoverable caps: phased down to **`9.5%`** for private distribution utilities and **`14%`** for electric cooperatives (noting that the Energy Regulatory Commission, ERC, has subsequently issued tighter regulatory caps)."
              ],
              "variations": [
                "**Who pays for excess system loss:** Any system loss exceeding the legal or ERC cap must be absorbed by the distribution utility as a financial penalty—it **cannot** be passed on to paying customers."
              ],
              "example": "A private utility injects $E_{\\text{in}} = 10{,}000\\text{ MWh}$ into its feeders and bills $E_{\\text{billed}} = 9{,}180\\text{ MWh}$. Lost energy is $10{,}000 - 9{,}180 = 820\\text{ MWh}$. Dividing by $10{,}000\\text{ MWh}$ and multiplying by $100\\%$ gives $\\%SL = 8.20\\%$, safely below the $9.5\\%$ statutory R.A. 7832 cap.",
              "trap": "Always divide lost energy by **total input energy ($E_{\\text{in}}$)**—never divide by billed energy ($E_{\\text{billed}}$).",
              "problem": "A private utility injects $10{,}000\\text{ MWh}$ into its distribution grid and bills $9{,}180\\text{ MWh}$. Calculate percent system loss and compare it against the statutory R.A. 7832 cap for private utilities versus electric cooperatives.",
              "answer": "**$8.20\\%$** — below the statutory R.A. 7832 cap (`9.5%` private utilities; `14%` electric cooperatives, subject to tighter ERC caps).",
              "walkthrough": "1. **Find the lost energy in megawatt-hours:** Subtract metered billed energy from total energy injected into the grid: $E_{\\text{lost}} = 10{,}000\\text{ MWh} - 9{,}180\\text{ MWh} = 820\\text{ MWh}$.\n2. **Divide by input energy $E_{\\text{in}}$ to get percent system loss:** $\\%SL = (820 / 10{,}000) \\times 100\\% = 0.0820 \\times 100\\% = \\mathbf{8.20\\%}$.\n3. **Compare with R.A. 7832 statutory ceilings:** Republic Act No. 7832 phases recoverable system-loss caps down to **`9.5%`** for private utilities and **`14%`** for electric cooperatives (subject to stricter later Energy Regulatory Commission caps). At $8.20\\%$, this utility sits below the $9.5\\%$ statutory cap."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Master Reference: The Four Landmark Philippine Electrical & Power Laws",
          "headers": [
            "Republic Act & Title",
            "Lead Agencies & Sectors",
            "Key Statutory Provisions & Numbers"
          ],
          "rows": [
            [
              "**R.A. 7920** (New Electrical Engineering Law, 1995)",
              "Professional Regulation Commission (PRC) & **Board of Electrical Engineering (BEE)**",
              "Defines 3 license grades: **PEE** (signs and seals plans, unlimited), **REE** (supervises operation and maintenance at any kVA/V), and **RME** ($\\le 500\\text{ kVA}$ and $\\le 600\\text{ V}$). **Article III (Sections 10–30)** governs Examination and Registration. **Code of Ethics timeline:** originally BEE Res. No. 22, s. 1995 $\\to$ revised Res. No. 08, s. 2011 $\\to$ **currently PRC BEE Res. No. 65, s. 2024** (Sept 27, 2024). **PRC BEE Res. No. 07, s. 2025** (May 7, 2025) allows an optional QR code supplementary to (never replacing) the mandatory PEE dry seal. Authorizes the **PEC**."
            ],
            [
              "**R.A. 9136** (EPIRA — Electric Power Industry Reform Act, 2001)",
              "Department of Energy (DOE), **Energy Regulatory Commission (ERC)**, **WESM**, **PSALM**, **TRANSCO/NGCP**, **NPC-SPUG**",
              "Unbundled the power industry into **4 sectors**: **1) Generation** (competitive, explicitly not a public utility), **2) Transmission** (regulated common carrier), **3) Distribution** (regulated common carrier), and **4) Supply** (competitive retail). **ERC** is the independent regulator; initial **Large/Contestable customer** threshold = **`1.0 MW`**; **WESM** = Wholesale Electricity Spot Market; **NPC-SPUG** = Small Power Utilities Group (missionary off-grid electrification)."
            ],
            [
              "**R.A. 11285** (Energy Efficiency and Conservation Act, 2019)",
              "**Department of Energy (DOE)** (lead), Local Government Units (LGUs), DPWH, DTI",
              "Mandates Energy Labeling, Minimum Energy Performance (**MEP**), Energy Conserving Design (**ECD**), and **Designated Establishments**: **Type 1** (`500,000–4,000,000 kWh/yr` $\\to$ Certified Energy Conservation Officer, **CECO**); **Type 2** (`> 4,000,000 kWh/yr` $\\to$ Certified Energy Manager, **CEM**, plus mandatory energy audit every **3 years**)."
            ],
            [
              "**R.A. 7832** (Anti-Electricity & Transmission Lines Pilferage Act, 1994)",
              "Distribution Utilities, Electric Cooperatives, Courts & ERC",
              "Criminalizes illegal power tapping, jumpers, meter tampering, and theft of transmission lines or materials. Defines **prima facie evidence** (broken meter seals, jumpers, reversed or tampered meters, unauthorized connections). Sets statutory recoverable **system loss caps** phased down to **`9.5%`** for private utilities and **`14%`** for electric cooperatives (subject to tighter ERC caps)."
            ]
          ],
          "note": "Lock in the **EPIRA 4-Sector Split** cleanly: **Competitive markets** = Generation + Supply; **Regulated common carriers (wires)** = Transmission + Distribution.",
          "problem": "Match each Philippine statute/resolution to its core scope: **R.A. 7920**, **PRC BEE Res. No. 65, s. 2024**, **R.A. 9136 (EPIRA)**, **R.A. 11285**, and **R.A. 7832**.",
          "answer": "**R.A. 7920** = EE licensing/practice & PEC authority; **PRC BEE Res. No. 65, s. 2024** = current EE Code of Ethics (repealing Res. 08 s. 2011; originally Res. 22 s. 1995); **R.A. 9136** = EPIRA 4-sector power unbundling; **R.A. 11285** = Energy Efficiency/Conservation (Type 1 CECO / Type 2 CEM); **R.A. 7832** = Anti-Pilferage & system loss caps.",
          "walkthrough": "1. **Profession and Ethics statutes:** **R.A. 7920** establishes PEE, REE, and RME licensing and authorizes the Philippine Electrical Code, while **PRC BEE Resolution No. 65, s. 2024** is the current governing Electrical Engineering Code of Ethics (superseding 2011 and originally 1995).\n2. **Power-industry statutes:** **R.A. 9136 (EPIRA)** restructures the industry into four sectors and creates ERC/WESM/PSALM; **R.A. 11285** mandates energy conservation, CECO/CEM officers, and 3-year audits; **R.A. 7832** criminalizes electricity and line pilferage while capping recoverable system losses."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "5. Deep-Cut Terms, PEC Traps & Power Law Tiebreakers",
      "lead": "Illumination, Philippine Electrical Code (PEC 2017), and Philippine Power Law exam items often hinge on exact legal wording and code exceptions. Review these fourteen explanations to handle every recurring distinction cleanly.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "14 High-Yield Illumination, PEC & Power Law Exam Deep Cuts",
          "items": [
            {
              "term": "PEC Part I vs. Part II & Mandatory 'Shall' vs. Fine Print Notes (FPN)",
              "tag": "PEC Structure",
              "meaning": "**Philippine Electrical Code (PEC) Part I** covers electrical installations **inside buildings**—plus **watercraft**, mobile homes, quarries, dockyards, airfields, substations, and industrial yards. **PEC Part II** covers installations **outside buildings** (overhead and underground supply and communication lines). Rules phrased with **`shall` or `shall not`** are **Mandatory**; **`shall be permitted`** is **Permissive**; **Fine Print Notes (FPNs)** and **Appendices** are informational only and **not enforceable**.",
              "application": "The PEC sets **minimum practical safeguarding standards** (aligned with International Electrotechnical Commission standard **IEC 60364-1 Section 131**)—following it makes an installation free from hazard, though not automatically convenient or sized for future load growth.",
              "twist": "PEC Part I explicitly excludes installations inside **railway rolling stock, aircraft, and automotive vehicles** (cars and trucks), even though **watercraft** are explicitly covered.",
              "problem": "Which installations are covered by PEC Part I versus PEC Part II, which vehicles are explicitly excluded from PEC Part I, and are Fine Print Notes (FPNs) legally enforceable?",
              "answer": "**Part I** covers buildings, yards, substations, and **watercraft**; **Part II** covers outside supply/communication lines. Excluded: **railway rolling stock, aircraft, and automotive vehicles**. **FPNs and Appendices** are informational only and **NOT enforceable**."
            },
            {
              "term": "Identified vs. Listed vs. Labeled vs. Approved (PEC Official Quartet)",
              "tag": "PEC Definitions",
              "meaning": "PEC Article 1.1 defines four distinct compliance words: **Approved** means acceptable to the Authority Having Jurisdiction (the Office of the Building Official Electrical Engineer); **Identified** means recognizable as suitable for a specific purpose, use, or environment; **Listed** means included in a testing organization's published list; **Labeled** means carrying an attached mark or symbol from a testing organization.",
              "application": "During building permit inspections, the building official verifies that circuit breakers and conductors are **listed and labeled** by an accredited laboratory and **identified** for wet, damp, or hazardous conditions before signing off the installation as **approved**.",
              "twist": "Anchor each term with one clear word: **Approved = Authority**; **Identified = Suitable**; **Listed = Published list**; **Labeled = Attached mark**.",
              "problem": "Match these four PEC legal words to one-word hooks: Approved, Identified, Listed, Labeled.",
              "answer": "**Approved** = Authority (AHJ/OBO); **Identified** = Suitable (for specific use); **Listed** = Published list (testing lab); **Labeled** = Attached mark/sticker."
            },
            {
              "term": "Grounded Conductor (Neutral) vs. Equipment Grounding Conductor (Green) vs. Bonding",
              "tag": "Grounding & Bonding",
              "meaning": "A **grounded conductor** (colored white or gray) is the circuit **neutral** that carries normal return load current back to the transformer. An **equipment grounding conductor (EGC)** (reserved color: **green**, green with yellow stripe, or bare) carries **zero** normal load current—it provides a low-impedance fault path so the circuit breaker trips instantly if a live wire touches a metal frame. **Bonding** permanently joins metal enclosures, conduits, and pipes together so no dangerous voltage difference can exist between them.",
              "application": "Every metal panelboard, motor frame, and conduit in a building connects to the equipment grounding conductor, and the neutral is bonded to the grounding system at **one single location only**—the **main service disconnect** (never re-bonded downstream inside subpanels).",
              "twist": "Lock in three high-frequency exam rules: equipment grounding conductor color is **Green**; all grounding connections must be **permanent and electrically continuous**; permanent joining of metallic parts is **Bonding**.",
              "problem": "What is the exact difference between a **grounded conductor**, an **equipment grounding conductor (EGC)**, and **bonding** under PEC?",
              "answer": "**Grounded conductor** (white/gray neutral) carries normal return current; **EGC** (green/bare) carries fault current only; **Bonding** permanently joins metal enclosures/pipes for fault continuity."
            },
            {
              "term": "Conduit Fill Paradox: Why 2 Wires Allow Only 31% While 3+ Allow 40%",
              "tag": "PEC Conduit Fill",
              "meaning": "PEC Chapter 9 limits total conductor cross-sectional area inside a conduit to **53% for 1 wire**, **31% for 2 wires**, and **40% for 3 or more wires**. Two wires receive the tightest cap because two round cables pulled around a $90^\\circ$ elbow tend to line up side by side straight across the pipe's inner diameter, wedging tightly and tearing insulation.",
              "application": "Three or more conductors naturally nest into a tighter triangular or circular cross-section that slides through bends more smoothly, safely allowing up to `40%` fill while keeping `60%` open air space for heat dissipation and pulling clearance.",
              "twist": "Memorize **`53% / 31% / 40%`** strictly in `1 / 2 / 3+` wire order—exams frequently test the unexpected dip to `31%` for two conductors.",
              "problem": "Why does PEC Chapter 9 cap conduit fill at `31%` for 2 conductors while allowing `40%` for 3 or more conductors?",
              "answer": "Two round conductors pulled around a bend can jam side-by-side across the pipe diameter and tear insulation, whereas 3+ conductors nest into a tighter triangular/round bundle."
            },
            {
              "term": "Single Ground Rod 25-Ohm Rule & 1,800 mm Twin-Rod Spacing",
              "tag": "PEC Grounding",
              "meaning": "Under PEC Article 2.50, a **single made grounding electrode** (rod, pipe, or plate) must achieve a resistance to ground of **$25\\,\\Omega$ or less**. If a single driven rod measures above $25\\,\\Omega$, you must install at least one supplemental electrode spaced at least **$1{,}800\\text{ mm}$ ($1.8\\text{ m}$ or $6\\text{ ft}$)** away.",
              "application": "Driving two ground rods closer than $1.8\\text{ m}$ causes their underground soil resistance zones to overlap, wasting copper without meaningfully lowering total resistance to earth.",
              "twist": "Memorize both code numbers together: **`25 ohms or less`** for one rod, and **`1,800 mm`** minimum separation when adding a second rod.",
              "problem": "What is the maximum resistance to ground for a single grounding rod under PEC Article 2.50, and how far apart must a supplemental second rod be driven?",
              "answer": "**$25\\,\\Omega$ or less** for a single rod; if above $25\\,\\Omega$, drive a supplemental electrode at least **$1{,}800\\text{ mm}$ ($1.8\\text{ m}$)** away."
            },
            {
              "term": "GFCI (Human Shock) vs. AFCI (Arc-Fault Fire) vs. Standard Breaker",
              "tag": "Branch Protection",
              "meaning": "A **standard circuit breaker** protects building wiring from sustained overloads and short circuits (`15–20 A` and higher—far too high to prevent fatal human electrocution). A **Ground-Fault Circuit Interrupter (GFCI)**—also called an earth-leakage circuit breaker (ELCB) or residual-current device (RCD)—detects a tiny **`4–6 mA`** current imbalance between hot and neutral and trips in milliseconds to **prevent electric shock**. An **Arc-Fault Circuit Interrupter (AFCI)** recognizes the erratic high-frequency current signature of **sparking or arcing damaged wires** inside walls to **prevent electrical fires**.",
              "application": "PEC requires GFCIs in wet or damp zones such as bathrooms, kitchen countertops, garages, outdoors, and near basins (within `900 mm`), and requires AFCIs in residential bedrooms and living areas.",
              "twist": "Pair each device directly with its hazard: **GFCI = human electric shock (`4–6 mA`)**; **AFCI = arcing-fault fire prevention**.",
              "problem": "How do a standard circuit breaker, a GFCI, and an AFCI differ in what hazard each one prevents?",
              "answer": "**Standard CB** prevents wire overloads/short circuits; **GFCI** (`4–6 mA` leak) prevents **fatal human electric shock**; **AFCI** detects erratic **arcing-fault waveforms** inside walls to prevent electrical fires."
            },
            {
              "term": "PEC Standard Ampere Ratings (Why 10 A Is NOT a Standard Inverse-Time CB!)",
              "tag": "PEC Table 2.40.1.6(A)",
              "meaning": "PEC Table 2.40.1.6(A) lists the standard ampere ratings for fuses and inverse-time circuit breakers beginning at **`15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100 A`** and extending all the way up to **`5,000 A` and `6,000 A`**. Additional smaller ratings (`1, 3, 6, 10 A`) plus `601 A` are standard for **fuses only**, not inverse-time circuit breakers.",
              "application": "When selecting a standard residential or commercial branch-circuit inverse-time breaker, the smallest listed breaker size in the table is **`15 A`** (paired with `2.0 mm²` minimum copper branch wire).",
              "twist": "Classic PEC multiple-choice trap: when asked which of `10 A`, `15 A`, `5,000 A`, and `6,000 A` is **not** a standard inverse-time circuit breaker size, the answer is **`10 A`**.",
              "problem": "Among `10 A`, `15 A`, `5,000 A`, and `6,000 A`, which ampere rating is NOT a standard inverse-time circuit breaker size in PEC Table 2.40.1.6(A)?",
              "answer": "**`10 A`** is NOT a standard inverse-time CB rating (CB ratings start at `15 A` and run through `5,000 A` and `6,000 A`; `10 A` is fuse-only)."
            },
            {
              "term": "PEC Hazardous Locations: Class I (Gases), Class II (Dust) & Class III (Fibers)",
              "tag": "Hazardous Locations",
              "meaning": "The Philippine Electrical Code classifies hazardous explosive locations strictly by the physical form of the flammable fuel in the air: **Class I** covers flammable **gases or vapors** (gasoline stations, spray-paint booths, distilleries); **Class II** covers combustible **dust** (grain elevators, flour mills, firework plants); **Class III** covers easily ignitable **fibers or flyings** (textile mills, paper plants, sawmills).",
              "application": "Each class divides further into **Division 1** (explosive concentrations present under **normal** daily operation) and **Division 2** (hazardous concentrations present only under **abnormal** leaks or equipment failures), mandating explosion-proof enclosures and conduit seals.",
              "twist": "Remember how hazardous-location equipment is approved: approval is based strictly on **ignitability, combustibility, and explosibility** of the atmosphere—never on general mechanical **durability**.",
              "problem": "Match PEC Hazardous Location Classes I, II, and III to their explosive fuels, and distinguish Division 1 from Division 2.",
              "answer": "**Class I** = flammable gases/vapors; **Class II** = combustible dust; **Class III** = ignitable fibers/flyings. **Division 1** = hazard present under normal operation; **Division 2** = hazard present only under abnormal leaks/failures."
            },
            {
              "term": "Fluorescent Phosphor Powder & Ideal 10 : 3 : 1 Luminance Ratio",
              "tag": "Illumination",
              "meaning": "Inside a fluorescent tube, the mercury-vapor electric arc emits primarily invisible **ultraviolet (UV) radiation**. The **white phosphor powder** coated inside the glass absorbs those UV photons and re-emits visible white light via **secondary emission (fluorescence)**. For visual comfort without glare or eye strain, lighting designers aim for a **$10 : 3 : 1$** luminance ratio across **Task : Immediate Background : General Surroundings**.",
              "application": "Keeping the work surface brightest (`10`), the desk and nearby wall moderate (`3`), and the wider room softer (`1`) focuses attention naturally without harsh contrast fatigue.",
              "twist": "Keep both facts locked in: fluorescent phosphor boosts visible light by **secondary emission**, and **`10 : 3 : 1`** always runs from brightest to dimmest (**Task : Background : Surroundings**).",
              "problem": "How does the white phosphor inside a fluorescent lamp produce visible light, and what does the ideal `10 : 3 : 1` lighting brightness ratio represent?",
              "answer": "Phosphor absorbs invisible UV from the mercury arc and re-emits visible light via **secondary emission (fluorescence)**. `10 : 3 : 1` is **Task : Immediate Background : General Surroundings**."
            },
            {
              "term": "Maintenance Factor (0.8 Good to 0.4 Dirty) & Zonal Cavity Model",
              "tag": "Lighting Design",
              "meaning": "**Maintenance Factor (MF)**—also called **Light Loss Factor (LLF)**—accounts for dust settling on fixtures and room surfaces combined with the gradual lumen decline of lamps over operating life. Typical values run from about **`0.8`** in clean air-conditioned offices down to **`0.4`** in dusty industrial workshops with infrequent cleaning. The **Zonal Cavity Method** divides a room vertically into three cavities (**Ceiling Cavity**, **Room Cavity**, and **Floor Cavity**) to determine effective reflectances and Coefficient of Utilization.",
              "application": "Designing an office with $\\text{MF} = 0.80$ intentionally provides $25\\%$ extra initial brightness on day one ($1 / 0.80 = 1.25$) so maintained illuminance still meets target lux after years of normal dust and bulb aging.",
              "twist": "Maintenance Factor depends on **dust, dirt, and lamp lumen depreciation** (`0.8` clean to `0.4` dirty)—it never depends on electricity tariffs or capital equipment cost.",
              "problem": "What physical effects does Maintenance Factor (MF) cover, what is its typical clean-to-dirty range, and what are the three cavities in the Zonal Cavity Method?",
              "answer": "MF covers **dust/dirt buildup** plus **lamp lumen depreciation over life** (typical range **`0.8` clean down to `0.4` dirty**). Zonal Cavity splits a room into **Ceiling**, **Room**, and **Floor** cavities."
            },
            {
              "term": "EPIRA (R.A. 9136) Four Unbundled Sectors: Regulated vs. Competitive",
              "tag": "Power Laws",
              "meaning": "Before 2001, the state-owned National Power Corporation (NPC) vertically integrated generation and transmission. **Republic Act No. 9136 (Electric Power Industry Reform Act, EPIRA)** unbundled the Philippine electric power industry into **four distinct sectors**: **1. Generation** (competitive, explicitly declared **not** a public utility), **2. Transmission** (regulated common carrier—assets owned by TRANSCO and operated by the National Grid Corporation of the Philippines, NGCP), **3. Distribution** (regulated common carrier—private utilities such as Meralco and electric cooperatives), and **4. Supply** (competitive retail electricity suppliers).",
              "application": "Unbundling itemizes Generation, Transmission, System Loss, Distribution, and Universal Charges transparently on monthly consumer bills and enables Retail Competition and Open Access (RCOA).",
              "twist": "Remember the clean 2-plus-2 split: **Wires (Transmission and Distribution) = Regulated natural monopolies**; **Energy (Generation and Supply) = Competitive markets**.",
              "problem": "Under R.A. 9136 (EPIRA), which two of the four power-industry sectors are regulated common carriers and which two are competitive?",
              "answer": "**Regulated common carriers (wires):** Transmission and Distribution. **Competitive (energy):** Generation (explicitly not a public utility) and Supply."
            },
            {
              "term": "WESM, ERC (1.0 MW Large Customer), PSALM & NPC-SPUG",
              "tag": "EPIRA Agencies",
              "meaning": "EPIRA created four core Philippine power institutions and market structures: **ERC** (Energy Regulatory Commission—the independent regulator that set the initial **`1.0 MW`** large/contestable customer threshold), **WESM** (**Wholesale Electricity Spot Market**—the real-time electricity trading exchange), **PSALM** (Power Sector Assets and Liabilities Management Corporation—manages privatization and debts of legacy NPC assets), and **NPC-SPUG** (**Small Power Utilities Group**—delivers **missionary electrification** to remote off-grid islands).",
              "application": "The **Universal Charge for Missionary Electrification (UC-ME)** itemized on Philippine electric bills directly subsidizes NPC-SPUG power stations serving remote off-grid communities.",
              "twist": "Lock in these exact expansions and figures: **WESM** = Wholesale Electricity Spot Market, **SPUG** = Small Power Utilities Group, and **ERC initial contestable/large customer threshold** = **`1.0 MW`**.",
              "problem": "Expand **WESM**, **NPC-SPUG**, and **PSALM**, and state the original ERC demand threshold defining a large (contestable) customer.",
              "answer": "**WESM** = Wholesale Electricity Spot Market; **SPUG** = Small Power Utilities Group (off-grid missionary electrification); **PSALM** = Power Sector Assets and Liabilities Management Corp.; Large customer threshold = **`1.0 MW`**."
            },
            {
              "term": "R.A. 11285 (EEC Act Type 1 / Type 2) vs. R.A. 7832 (Anti-Pilferage)",
              "tag": "Power Laws",
              "meaning": "**Republic Act No. 11285** (Energy Efficiency and Conservation Act of 2019) classifies major energy consumers into **Type 1 Designated Establishments** (`500,000` to `4,000,000 kWh/year`, required to appoint a Certified Energy Conservation Officer, **CECO**) and **Type 2 Designated Establishments** (over `4,000,000 kWh/year`, required to appoint a Certified Energy Manager, **CEM**, and undergo an **energy audit every 3 years**). **Republic Act No. 7832** (Anti-Pilferage Act of 1994) penalizes illegal jumpers, meter tampering, and stolen transmission hardware, treating broken seals or unauthorized bypasses as **prima facie evidence** of theft.",
              "application": "Large malls, factories, and campuses exceeding `4 GWh/year` employ DOE-accredited Certified Energy Managers under R.A. 11285, while utilities enforce meter-inspection powers and loss caps under R.A. 7832.",
              "twist": "Never swap the two statutes: **R.A. 11285 = Conservation, CECO/CEM, 3-Year Audits (`500k` / `4M kWh`)**; **R.A. 7832 = Power Theft, Prima Facie Evidence, System Loss Caps (`9.5%` / `14%`)**.",
              "problem": "Compare **R.A. 11285** (Type 1 versus Type 2 Designated Establishments) against **R.A. 7832** (Anti-Pilferage Act).",
              "answer": "**R.A. 11285**: Type 1 (`500k–4M kWh/yr` $\\to$ **CECO**), Type 2 (`> 4M kWh/yr` $\\to$ **CEM** + energy audit every **3 years**). **R.A. 7832**: criminalizes power/line theft, treats jumpers/broken seals as **prima facie evidence**, and sets statutory loss caps (`9.5%` private utilities / `14%` electric cooperatives)."
            },
            {
              "term": "PRC BEE Res. No. 65, s. 2024 (Code of Ethics) & Res. No. 07, s. 2025 (Optional QR Code)",
              "tag": "Current PRC Rules",
              "meaning": "The Philippine Electrical Engineering **Code of Ethics** developed through three official Board resolutions: originally issued under **BEE Resolution No. 22, Series of 1995**, revised under **Board Resolution No. 08, Series of 2011**, and **currently governed by PRC BEE Resolution No. 65, Series of 2024** (adopted September 27, 2024). Resolution No. 65 explicitly repeals the 2011 code and adds modern obligations covering social media conduct, intellectual property (IP), plagiarism, non-disclosure agreements (NDAs), diversity and inclusion, and environmental and global responsibility. Separately, **PRC BEE Resolution No. 07, Series of 2025** (May 7, 2025) authorizes an **optional Quick-Response (QR) Code** supplementary to the mandatory PEE dry seal under R.A. 7920 Section 26 and IRR Rule 2.",
              "application": "Licensed Professional Electrical Engineers (PEEs), Registered Electrical Engineers (REEs), and Registered Master Electricians (RMEs) are legally bound by the 2024 Code of Ethics across digital platforms, client confidentiality, and sustainability—and any PEE adding a verification QR code to plans must still stamp their physical dry seal.",
              "twist": "Watch two key exam traps: (1) Older reviewers still cite Res. No. 22, s. 1995—recognize it as the **original 1995** promulgation, **not** the current governing code (**Res. No. 65, s. 2024**); (2) Under Res. No. 07, s. 2025, the QR code is **optional and supplementary**—it **never replaces** the physical PEE dry seal.",
              "problem": "Trace the exact legal timeline of the Philippine EE Code of Ethics (1995, 2011, and current 2024 PRC BEE resolution), and state what **PRC BEE Res. No. 07, s. 2025** allows regarding PEE dry seals.",
              "answer": "Originally **BEE Res. No. 22, s. 1995** $\\to$ revised **Res. No. 08, s. 2011** $\\to$ **currently PRC BEE Res. No. 65, s. 2024** (adopted Sept 27, 2024; repeals 2011 code; adds social media, IP, plagiarism, NDA, diversity/inclusion, environmental/global duty). **Res. No. 07, s. 2025** (May 7, 2025) permits an **optional QR Code** supplementary to—never replacing—the mandatory PEE dry seal."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
