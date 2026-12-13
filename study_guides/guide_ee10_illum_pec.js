window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-10",
  "subject": "EE Professional Subjects",
  "code": "EE 10",
  "title": "Illumination, PEC & Power Laws",
  "subtitle": "Photometry, point & Lumen-method lighting design, PEC 2017 wiring/sizing/grounding/definitions, and Philippine power laws & PRC BEE resolutions (R.A. 7920, Res. 65 s. 2024, Res. 07 s. 2025, EPIRA, R.A. 11285, R.A. 7832).",
  "examTag": "EE Professional Core",
  "readMinutes": 32,
  "practiceHash": "#/EE%20Professional%20Subjects/Illumination%2C%20PEC%20%26%20Power%20Laws",
  "intro": "EE 10 combines lighting calculations (Illumination), wiring safety rules (PEC 2017), and the laws and PRC Board resolutions governing Philippine electrical engineers and the power industry. Each page opens with a focused problem followed by the exact formula, code table, or legal rule.",
  "sections": [
    {
      "id": "illum-photometry",
      "heading": "1. Illumination Physics: Flux, Intensity, Illuminance, Luminance & Point Laws",
      "lead": "Lighting calculations become clear once you separate light **leaving a bulb** (lumens & candelas) from light **landing on a desk** (lux & foot-candles).",
      "blocks": [
        {
          "type": "concept",
          "title": "Core Photometric Quantities & Point-by-Point Lighting Laws",
          "body": "As a simple everyday analogy (not a literal fluid), picture a lightbulb as a garden sprinkler: **luminous flux ($\\Phi$)** is the total water sprayed per second (lumens), **luminous intensity ($I$)** is the spray strength in one specific direction (candelas), and **illuminance ($E$)** is how wet a patch of desk gets (lumens per square meter = lux).",
          "formulas": [
            {
              "label": "Solid Angle & Luminous Intensity (Candela)",
              "eq": "\\Omega = \\frac{A}{r^2}\\;(\\text{sr}), \\quad I = \\frac{\\Phi}{\\Omega}\\;(\\text{cd} = \\text{lm/sr})",
              "vars": [
                [
                  "$\\Omega$",
                  "solid angle (3D cone opening in **steradians**, sr); a full sphere equals **$4\\pi$ sr**, a hemisphere equals **$2\\pi$ sr**"
                ],
                [
                  "$A, r$",
                  "patch area on the sphere ($\\text{m}^2$) and distance from the lamp (m)"
                ],
                [
                  "$I$",
                  "luminous intensity / candle power in a given direction (**candela**, cd; older unit: $1\\text{ candlepower} = 0.981\\text{ cd}$)"
                ],
                [
                  "$\\Phi$",
                  "luminous flux radiated inside that cone (**lumens**, lm)"
                ]
              ],
              "steps": [
                "Compute the cone's solid angle $\\Omega = A / r^2$ in steradians (or use $4\\pi$ for a full sphere).",
                "Divide luminous flux $\\Phi$ (lumens) by $\\Omega$ (sr) to get intensity $I$ in candelas (cd), or rearrange $\\Phi = I\\,\\Omega$."
              ],
              "variations": [
                "**Unit trivia (Excel EE 10 Q22):** Solid angle is ALWAYS measured in **steradians (sr)**, and candle powers of two lamps are compared using a **photometer**!",
                "**Isotropic lamp total flux:** If a bulb emits $I$ candelas equally in all directions, total output is $\\Phi = 4\\pi I$ lumens."
              ],
              "example": "A beam illuminates a $4\\text{ m}^2$ spherical patch at radius $r = 2\\text{ m}$ with $\\Phi = 250\\text{ lm}$. Solid angle is $\\Omega = 4/2^2 = 1.0\\text{ sr}$, so luminous intensity is $I = 250 / 1.0 = 250\\text{ cd}$.",
              "trap": "Do not confuse flat 2D angle (**radians**, full circle $= 2\\pi$) with 3D cone **solid angle (steradians**, full sphere $= 4\\pi$).",
              "problem": "A lamp beam illuminates a $4.0\\text{ m}^2$ spherical patch at radius $2.0\\text{ m}$ with $250\\text{ lumens}$. Calculate the solid angle $\\Omega$ (in steradians) and luminous intensity $I$ (in candelas).",
              "answer": "$\\Omega = 1.0\\text{ sr}$; $I = 250\\text{ cd}$.",
              "walkthrough": "$\\Omega = A/r^2 = 4.0/2.0^2 = 1.0\\text{ sr}$; $I = \\Phi/\\Omega = 250/1.0 = 250\\text{ cd}$."
            },
            {
              "label": "Mean Spherical (MSCP) & Hemispherical Candle Power",
              "eq": "\\text{MSCP} = \\frac{\\Phi}{4\\pi}, \\quad \\text{MHSCP} = \\frac{\\Phi}{2\\pi}",
              "vars": [
                [
                  "$\\text{MSCP}$",
                  "Mean Spherical Candle Power: average intensity over a **full sphere** ($4\\pi\\text{ sr}$), in cd"
                ],
                [
                  "$\\text{MHSCP}$",
                  "Mean Hemispherical Candle Power: average intensity over **one half-sphere** ($2\\pi\\text{ sr}$, usually below the lamp), in cd"
                ],
                [
                  "$\\Phi$",
                  "total luminous flux emitted into that sphere or hemisphere (lm)"
                ]
              ],
              "steps": [
                "Check whether the problem specifies full-sphere average (**MSCP** $\\to 4\\pi$) or lower/upper half-sphere (**MHSCP** $\\to 2\\pi$).",
                "Divide total lumens $\\Phi$ by $4\\pi$ (or $2\\pi$), or multiply $\\text{MSCP} \\times 4\\pi$ to recover total lumens."
              ],
              "variations": [
                "**Reduction factor:** $\\text{Reduction Factor} = \\text{MSCP} / \\text{MHSCP}$ (also known as spherical reduction factor).",
                "**Efficacy from MSCP:** $\\text{lm/W} = \\frac{4\\pi \\times \\text{MSCP}}{P_{\\text{watts}}}$ (directly from Excel's Illumination Notes!)."
              ],
              "example": "A lamp emits $\\Phi = 1{,}600\\text{ lm}$ uniformly in all directions: $\\text{MSCP} = 1{,}600 / (4\\pi) \\approx 127.32\\text{ cd}$. If a reflector sends all $1{,}600\\text{ lm}$ downward into the lower hemisphere, $\\text{MHSCP} = 1{,}600 / (2\\pi) \\approx 254.65\\text{ cd}$.",
              "trap": "MSCP uses **$4\\pi$**, NOT $2\\pi$—using $2\\pi$ doubles the answer!",
              "problem": "A lamp emits $1{,}600\\text{ lm}$ uniformly in all directions. Find its Mean Spherical Candle Power (MSCP)—and find its Mean Hemispherical Candle Power (MHSCP) if a reflector directs all $1{,}600\\text{ lm}$ into the lower hemisphere.",
              "answer": "$\\text{MSCP} \\approx 127.32\\text{ cd}$; $\\text{MHSCP} \\approx 254.65\\text{ cd}$.",
              "walkthrough": "Full sphere is $4\\pi\\text{ sr}$: $\\text{MSCP} = 1{,}600/(4\\pi) = 127.32\\text{ cd}$. Hemisphere is $2\\pi\\text{ sr}$: $\\text{MHSCP} = 1{,}600/(2\\pi) = 254.65\\text{ cd}$."
            },
            {
              "label": "Illuminance ($E$) & Lux / Foot-Candle / Phot Conversions",
              "eq": "E = \\frac{\\Phi}{A}, \\quad 1\\text{ fc} = 10.764\\text{ lux}",
              "vars": [
                [
                  "$E$",
                  "illuminance: light landing per unit area (**lux** $= \\text{lm/m}^2$, **foot-candle** $= \\text{lm/ft}^2$, **phot** $= \\text{lm/cm}^2$)"
                ],
                [
                  "$\\Phi$",
                  "luminous flux striking the surface (lumens, lm)"
                ],
                [
                  "$A$",
                  "illuminated surface area ($\\text{m}^2$ for lux, $\\text{ft}^2$ for fc, $\\text{cm}^2$ for phot)"
                ]
              ],
              "steps": [
                "Match area unit to the requested illuminance unit: $\\text{lm/m}^2 = \\text{lux}$, $\\text{lm/ft}^2 = \\text{fc}$.",
                "To convert **foot-candles $\\to$ lux**, multiply by **$10.764$** (because $1\\text{ m}^2 = 10.7639\\text{ ft}^2$); to convert **lux $\\to$ fc**, divide by **$10.764$**."
              ],
              "variations": [
                "**Phot conversion:** $1\\text{ phot} = 1\\text{ lm/cm}^2 = 10{,}000\\text{ lux}$.",
                "**Board exam benchmark:** `100 fc` $\\approx$ **`1,076 lux`** (`1,075 lux` in rounded Excel choices—always multiply fc by $10.76$!)."
              ],
              "example": "If $\\Phi = 6{,}000\\text{ lm}$ lands evenly on a $20\\text{ m}^2$ work area: $E = 6{,}000 / 20 = 300\\text{ lux}$. Converting to foot-candles gives $300 / 10.764 \\approx 27.87\\text{ fc}$. (Conversely, $100\\text{ fc} \\approx 1{,}076\\text{ lux}$.)",
              "trap": "Remember **lux is always the BIGGER number** (`1 fc ~ 10.76 lux`) because a square meter is much larger than a square foot!",
              "problem": "If $6{,}000\\text{ lumens}$ strike a $20\\text{ m}^2$ work area evenly, find the illuminance in **lux** and convert it to **foot-candles (fc)**.",
              "answer": "$E = 300\\text{ lux} \\approx 27.87\\text{ fc}$.",
              "walkthrough": "$E = \\Phi/A = 6{,}000/20 = 300\\text{ lm/m}^2 = 300\\text{ lux}$. Divide by $10.764\\text{ lux/fc}$ to get $27.87\\text{ fc}$."
            },
            {
              "label": "Inverse-Square Law & Equal-Illumination Point",
              "eq": "E = \\frac{I}{r^2}, \\quad \\frac{I_1}{r_1^2} = \\frac{I_2}{r_2^2}",
              "vars": [
                [
                  "$E$",
                  "illuminance on a surface facing **straight toward** a point lamp (lux if $r$ in m; fc if $r$ in ft)"
                ],
                [
                  "$I, I_1, I_2$",
                  "luminous intensity of the point source(s) (cd)"
                ],
                [
                  "$r, r_1, r_2$",
                  "straight-line distance from each lamp to the surface (m or ft)"
                ]
              ],
              "steps": [
                "Check that the light strikes perpendicular ($\\theta = 0^\\circ$) to the surface.",
                "For distance scaling, remember $E \\propto 1/r^2$ (doubling distance cuts illuminance to **$1/4$**; tripling cuts it to **$1/9$**!).",
                "To find the equal-brightness balance point between two lamps spaced $D$ apart, solve $\\frac{I_1}{x^2} = \\frac{I_2}{(D - x)^2} \\implies \\frac{D - x}{x} = \\sqrt{\\frac{I_2}{I_1}}$."
              ],
              "variations": [
                "**Matching brightness with a stronger bulb:** $r_2 = r_1\\sqrt{I_2 / I_1}$—a stronger bulb goes **farther** away to give the same lux!",
                "**Shortcut for equal-illumination point:** $x = \\frac{D}{1 + \\sqrt{I_2 / I_1}}$ measured from Lamp 1."
              ],
              "example": "Two lamps of $5\\text{ cd}$ and $20\\text{ cd}$ sit $150\\text{ cm}$ apart. Equal illumination occurs at $x = 150 / (1 + \\sqrt{20/5}) = 150 / (1 + 2) = 50\\text{ cm}$ from the $5\\text{ cd}$ lamp (and $100\\text{ cm}$ from the $20\\text{ cd}$ lamp). Also, doubling distance from an $800\\text{ lux}$ spot drops it to $800 / 2^2 = 200\\text{ lux}$.",
              "trap": "Always check **which lamp** the answer choices measure distance from—`$50\\text{ cm}$ from $5\\text{ cd}$` vs `$50\\text{ cm}$ from $20\\text{ cd}$` are classic swapped-choice traps!",
              "problem": "Two point lamps of $5\\text{ cd}$ and $20\\text{ cd}$ stand $150\\text{ cm}$ apart. At what distance from the $5\\text{ cd}$ lamp does a photometer screen between them receive equal illuminance on both sides?",
              "answer": "**$50\\text{ cm}$ from the $5\\text{ cd}$ lamp** ($100\\text{ cm}$ from the $20\\text{ cd}$ lamp).",
              "walkthrough": "$x = D/(1 + \\sqrt{I_2/I_1}) = 150/(1 + \\sqrt{20/5}) = 150/3 = 50\\text{ cm}$ from the dimmer $5\\text{ cd}$ lamp."
            },
            {
              "label": "Lambert's Cosine Law (Horizontal & Vertical Surfaces)",
              "eq": "\\begin{aligned}E_H &= \\frac{I}{r^2}\\cos\\theta = \\frac{I}{h^2}\\cos^3\\theta \\\\E_V &= \\frac{I}{r^2}\\sin\\theta = \\frac{I}{h^2}\\cos^2\\theta\\sin\\theta\\end{aligned}",
              "vars": [
                [
                  "$E_H, E_V$",
                  "illuminance on a **horizontal** tabletop/road and on a **vertical** wall/signboard (lux or fc)"
                ],
                [
                  "$I$",
                  "lamp intensity aimed along the slanted ray at angle $\\theta$ (cd)"
                ],
                [
                  "$h, d$",
                  "mounting height directly above the floor ($h$) and horizontal offset along the floor ($d$); slant distance $r = \\sqrt{h^2 + d^2}$"
                ],
                [
                  "$\\theta$",
                  "angle between the vertical drop line and the slanted light ray ($\\cos\\theta = h/r$, $\\sin\\theta = d/r$)"
                ]
              ],
              "steps": [
                "Compute slant distance $r = \\sqrt{h^2 + d^2}$, then get $\\cos\\theta = h / r$ (and $\\sin\\theta = d / r$ if vertical).",
                "For a **horizontal** floor/desk, compute $E_H = (I / h^2)\\cos^3\\theta$ (or identically $I h / r^3$!).",
                "For a **vertical** wall facing the lamp, compute $E_V = (I / h^2)\\cos^2\\theta\\sin\\theta$ (or identically $I d / r^3$!)."
              ],
              "variations": [
                "**Zero-trig super-shortcut:** $E_H = \\frac{I\\,h}{(h^2 + d^2)^{3/2}}$ and $E_V = \\frac{I\\,d}{(h^2 + d^2)^{3/2}}$—no $\\tan^{-1}$ needed on your calculator!",
                "**Multiple lamps:** Compute $E_H$ from each lamp separately and simply **add** the scalar lux numbers together."
              ],
              "example": "A $200\\text{ cd}$ uniform lamp hangs $h = 3\\text{ m}$ above a floor. At a point $d = 3\\text{ m}$ sideways ($\\theta = 45^\\circ$, $\\cos 45^\\circ = 0.7071$): $E_H = (200 / 3^2)(0.7071)^3 \\approx 7.86\\text{ lux}$ (and $E_V$ on a facing vertical target is also $7.86\\text{ lux}$).",
              "trap": "Forgetting the **cube** on $\\cos^3\\theta$ when using height $h$ (instead of slant distance $r$) is the #1 illumination error: two powers of $\\cos\\theta$ convert $1/r^2$ into $\\cos^2\\theta / h^2$, and the third $\\cos\\theta$ comes from tilted incidence!",
              "problem": "A $200\\text{ cd}$ uniform point lamp hangs $3.0\\text{ m}$ above a horizontal floor. Calculate horizontal illuminance $E_H$ at a floor point $3.0\\text{ m}$ sideways from the point directly beneath the lamp.",
              "answer": "**$7.86\\text{ lux}$**.",
              "walkthrough": "With $h = 3\\text{ m}$ and $d = 3\\text{ m}$, $\\theta = 45^\\circ$ and $E_H = (I/h^2)\\cos^3\\theta = (200/9)(0.7071)^3 \\approx 7.86\\text{ lux}$ (equivalently $Ih/(h^2+d^2)^{3/2} = 600/18^{1.5} = 7.86\\text{ lux}$)."
            },
            {
              "label": "Luminance (Surface Brightness) & Luminous Efficacy",
              "eq": "L = \\frac{I}{A\\cos\\alpha}\\;(\\text{cd/m}^2), \\quad \\eta_L = \\frac{\\Phi}{P}\\;(\\text{lm/W})",
              "vars": [
                [
                  "$L$",
                  "**luminance** (perceived surface brightness, in **$\\text{cd/m}^2$** or **nits**; $1\\text{ nit} = 1\\text{ cd/m}^2$)"
                ],
                [
                  "$A\\cos\\alpha$",
                  "projected emitting area seen from viewing angle $\\alpha$ ($\\text{m}^2$)"
                ],
                [
                  "$\\eta_L$",
                  "**luminous efficacy** (specific output): how many lumens you get per electrical Watt consumed (**lm/W**)"
                ],
                [
                  "$P$",
                  "electrical power drawn by the lamp (and ballast/driver if system efficacy is asked, in W)"
                ]
              ],
              "steps": [
                "For luminous efficacy, divide total lamp output $\\Phi$ (lumens) by input power $P$ (Watts).",
                "For luminance of a glowing surface or globe, divide intensity $I$ (cd) by projected area $A\\cos\\alpha$ ($\\text{m}^2$)."
              ],
              "variations": [
                "**Illuminance ($E$, lux) vs. Luminance ($L$, $\\text{cd/m}^2$):** Illuminance measures light **arriving** on a surface; luminance measures light **leaving/reflecting** toward your eye (controls glare!).",
                "**Diffusely reflecting matte surface:** $L = \\frac{\\rho_r\\,E}{\\pi}$ ($\\text{cd/m}^2$), where $\\rho_r$ is surface reflectance (`0` to `1`)."
              ],
              "example": "An $18\\text{ W}$ LED outputs $1{,}800\\text{ lm}$: efficacy $\\eta_L = 1{,}800 / 18 = 100\\text{ lm/W}$. If a lamp diffuser with projected area $A = 0.04\\text{ m}^2$ emits $140\\text{ cd}$ straight ahead ($\\alpha = 0^\\circ$), its luminance is $L = 140 / 0.04 = 3{,}500\\text{ cd/m}^2$ (nits).",
              "trap": "Efficiency is dimensionless (%), whereas **luminous efficacy** always carries units of **lumens per Watt (lm/W)**!",
              "problem": "An $18\\text{ W}$ LED emits $1{,}800\\text{ lm}$, and a diffuser of projected area $0.04\\text{ m}^2$ emits $140\\text{ cd}$ straight ahead. Find the lamp's luminous efficacy ($\\text{lm/W}$) and the diffuser's luminance ($\\text{cd/m}^2$).",
              "answer": "Efficacy $= \\mathbf{100\\text{ lm/W}}$; Luminance $= \\mathbf{3{,}500\\text{ cd/m}^2}$ (nits).",
              "walkthrough": "$\\eta_L = 1{,}800/18 = 100\\text{ lm/W}$; $L = I/(A\\cos 0^\\circ) = 140/0.04 = 3{,}500\\text{ cd/m}^2$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Lamp Types, Luminous Efficacy (lm/W) & Typical Board Exam Applications",
          "headers": [
            "Lamp Type",
            "Typical Efficacy (lm/W)",
            "Key Operating Feature & Board Exam Fact"
          ],
          "rows": [
            [
              "**Incandescent (Gas-Filled)**",
              "`10–18 lm/W`",
              "Hot tungsten filament; $100\\text{ W}$ gas-filled lamp outputs $\\approx 1{,}200\\text{ lm}$; poor efficacy, instant-on, CRI $\\approx 100$."
            ],
            [
              "**Tungsten Halogen**",
              "`18–25 lm/W`",
              "Halogen gas cycle redeposits evaporated tungsten onto filament; brighter and longer life than standard incandescent."
            ],
            [
              "**Fluorescent (T8 / T5 / CFL)**",
              "`60–100 lm/W`",
              "Low-pressure mercury arc makes UV; **inner white phosphor powder** converts UV to visible white light (secondary emission)."
            ],
            [
              "**Metal Halide (HID)**",
              "`75–110 lm/W`",
              "Crisp white light with good CRI; popular for sports arenas, gyms, and commercial high-bays (needs warm-up/restrike time)."
            ],
            [
              "**High-Pressure Sodium (HPS)**",
              "`90–140 lm/W`",
              "Golden-orange street/highway lighting; very long life and strong fog penetration."
            ],
            [
              "**Low-Pressure Sodium (LPS)**",
              "`130–200 lm/W`",
              "Highest classical discharge efficacy, monochromatic yellow (`589 nm`, zero color rendering) for tunnels & security roads."
            ],
            [
              "**LED (Solid-State)**",
              "`90–160+ lm/W`",
              "Semiconductor electroluminescence; instant-on, ultra-long life (`50,000+ hr`), dominates modern offices, homes & streets."
            ]
          ],
          "note": "Remember Excel EE 10 Q28: a `230 V, 100 W` gas-filled incandescent lamp outputs roughly **`1,200 lumens`** (`~12 lm/W`).",
          "problem": "Compare an incandescent lamp, a fluorescent tube, a high-pressure sodium (HPS) lamp, a low-pressure sodium (LPS) lamp, and an LED: which relies on inner white phosphor secondary emission, which gives monochromatic yellow tunnel light with the highest classical discharge efficacy, and roughly how many lumens does a `100 W` gas-filled incandescent lamp output?",
          "answer": "**Fluorescent** tubes use inner white phosphor powder for UV-to-visible secondary emission; **LPS** gives monochromatic yellow (`589 nm`, `130–200 lm/W`); a `230 V, 100 W` gas-filled incandescent lamp outputs roughly **`1,200 lumens`** (`~12 lm/W`).",
          "walkthrough": "Rank classical/modern lamps by efficacy and CRI: incandescent (`10–18 lm/W`, CRI ~100), fluorescent (`60–100 lm/W`), metal halide (`75–110 lm/W`, crisp white), HPS (`90–140 lm/W`, golden street light), LPS (`130–200 lm/W`, zero color rendering), and LED (`90–160+ lm/W`, instant-on, long life)."
        }
      ]
    },
    {
      "id": "illum-design",
      "heading": "2. Interior Lighting Design: Lumen Method, Room Cavity & Spacing",
      "lead": "To light an entire room evenly instead of just one desk point, engineers use the **Lumen (Flux) Method** to count how many luminaires are needed.",
      "blocks": [
        {
          "type": "concept",
          "title": "Lumen Method, Room Index / RCR, Space-to-Height Ratio & Lighting Power",
          "body": "Not every lumen leaving a ceiling bulb reaches your desk: some gets trapped inside the fixture or absorbed by dark walls (**Coefficient of Utilization, CU**), and dust plus lamp aging gradually dim the light over months (**Maintenance Factor, MF**).",
          "formulas": [
            {
              "label": "Lumen (Flux) Method: Required Number of Luminaires",
              "eq": "N = \\frac{E \\cdot A}{\\Phi_{\\text{lamp}} \\cdot n \\cdot \\text{CU} \\cdot \\text{MF}}",
              "vars": [
                [
                  "$N$",
                  "required number of lighting fixtures (**luminaires**) — always round UP to a clean grid (e.g., $4\\times 5 = 20$)"
                ],
                [
                  "$E, A$",
                  "target maintained illuminance (lux or fc) and room floor area $L\\times W$ ($\\text{m}^2$ or $\\text{ft}^2$, matching $E$!)"
                ],
                [
                  "$\\Phi_{\\text{lamp}}, n$",
                  "initial lumens per individual lamp (lm) and number of lamps per luminaire ($n$)"
                ],
                [
                  "$\\text{CU}$",
                  "**Coefficient of Utilization** ($0 < \\text{CU} < 1$): fraction of initial lamp lumens actually reaching the work plane"
                ],
                [
                  "$\\text{MF}$",
                  "**Maintenance Factor** (also called Light Loss Factor, LLF; typically `0.8` clean down to `0.4` dirty): accounts for dust, dirt, and lamp lumen depreciation"
                ]
              ],
              "steps": [
                "Make sure $E$ and $A$ match units (`lux` with $\\text{m}^2$, OR `fc` with $\\text{ft}^2$).",
                "Multiply total lumens per fixture ($\\Phi_{\\text{lamp}} \\times n$) by $\\text{CU}$ and $\\text{MF}$.",
                "Divide $E \\cdot A$ by that usable-lumens-per-fixture denominator, then round UP to an even symmetrical layout."
              ],
              "variations": [
                "**Depreciation Factor (DF) trap:** Some older books define **Depreciation Factor** as $\\text{DF} = 1 / \\text{MF} > 1$ (putting DF in the **numerator**!). Always check its numerical value: if $< 1$ (like `0.75`), put it in the **denominator**; if $> 1$ (like `1.3`), put it in the **numerator**!",
                "**Solving for delivered illuminance $E$:** Rearrange to $E = \\frac{N \\cdot n \\cdot \\Phi_{\\text{lamp}} \\cdot \\text{CU} \\cdot \\text{MF}}{A}$."
              ],
              "example": "An office ($12\\text{ m} \\times 10\\text{ m} = 120\\text{ m}^2$) needs $E = 500\\text{ lux}$ using 2-lamp luminaires ($n = 2$, $\\Phi_{\\text{lamp}} = 3{,}200\\text{ lm}$ each), $\\text{CU} = 0.65$, and $\\text{MF} = 0.80$. Then $N = (500 \\times 120) / (3{,}200 \\times 2 \\times 0.65 \\times 0.80) = 60{,}000 / 3{,}328 \\approx 18.03 \\to$ install **$19$** (or a neat $4\\times 5 = 20$) luminaires.",
              "trap": "Never multiply by a factor $> 1$ in the denominator! Check whether the given factor is $< 1$ (**Maintenance / Light Loss Factor** $\\to$ denominator) or $> 1$ (**Depreciation Factor** $\\to$ numerator)!",
              "problem": "A $12\\text{ m} \\times 10\\text{ m}$ office requires $500\\text{ lux}$ using 2-lamp luminaires ($3{,}200\\text{ lm/lamp}$), $\\text{CU} = 0.65$, and $\\text{MF} = 0.80$. Calculate the minimum required number of luminaires—and state where a **Depreciation Factor $> 1$** goes compared to a **Maintenance Factor $< 1$**.",
              "answer": "$18.03 \\to$ install **$19$** (or symmetrical $4\\times 5 = 20$) luminaires. Put $\\text{MF} < 1$ in the **denominator**, and $\\text{DF} = 1/\\text{MF} > 1$ in the **numerator**.",
              "walkthrough": "$N = (500 \\times 120)/(3{,}200 \\times 2 \\times 0.65 \\times 0.80) = 60{,}000/3{,}328 = 18.03 \\to 19$ minimum (20 for a neat grid)."
            },
            {
              "label": "Room Index ($K$) & Zonal Cavity Room Cavity Ratio (RCR)",
              "eq": "K = \\frac{L \\cdot W}{h_m (L + W)}, \\quad \\text{RCR} = \\frac{5\\,h_{rc}(L + W)}{L \\cdot W}",
              "vars": [
                [
                  "$K$",
                  "**Room Index** (British/IEC method): bigger $K$ means a wider, shallower room with higher CU"
                ],
                [
                  "$\\text{RCR}$",
                  "**Room Cavity Ratio** (IES Zonal Cavity method; notice $\\text{RCR} = 5 / K$): smaller RCR means higher CU"
                ],
                [
                  "$L, W$",
                  "room length and width (m or ft)"
                ],
                [
                  "$h_m, h_{rc}$",
                  "mounting height from the **work plane** (typically `0.75–0.85 m` above floor) up to the luminaire plane"
                ]
              ],
              "steps": [
                "Subtract work-plane height (and fixture drop below ceiling, if suspended) from total ceiling height to get $h_m = h_{rc}$.",
                "Plug $L, W, h_m$ into $K$ (or $\\text{RCR} = 5 / K$) to look up the matching $\\text{CU}$ in the luminaire table."
              ],
              "variations": [
                "**Three cavities in Zonal Cavity Method:** Ceiling Cavity (above luminaires), **Room Cavity** (between luminaires and work plane), and Floor Cavity (below work plane to floor).",
                "**Quick sanity check:** $K \\times \\text{RCR} = 5$ always!"
              ],
              "example": "A room is $L = 12\\text{ m}$, $W = 10\\text{ m}$, with mounting height $h_m = 2.5\\text{ m}$ above desks: $K = (12 \\times 10) / [2.5(12 + 10)] = 120 / 55 \\approx 2.18$, and $\\text{RCR} = 5 / 2.18 \\approx 2.29$.",
              "trap": "Do NOT plug full floor-to-ceiling height as $h_m$—always subtract the desk/work-plane height (and pendant suspension drop)!",
              "problem": "A room is $12\\text{ m} \\times 10\\text{ m}$ with luminaires mounted $2.5\\text{ m}$ above the desk work plane. Calculate both the Room Index $K$ and the IES Room Cavity Ratio (RCR).",
              "answer": "$K \\approx 2.18$; $\\text{RCR} \\approx 2.29$ (note $K \\times \\text{RCR} = 5$).",
              "walkthrough": "$K = (12 \\times 10)/[2.5(12+10)] = 120/55 = 2.182$, and $\\text{RCR} = 5/K = 5/2.182 = 2.292$."
            },
            {
              "label": "Space-to-Height Ratio (SHR) & Uniformity Check",
              "eq": "\\text{SHR} = \\frac{S}{h_m} \\le \\text{SHR}_{\\max}",
              "vars": [
                [
                  "$\\text{SHR}$",
                  "Space-to-Height Ratio: center-to-center spacing between adjacent fixtures divided by mounting height above work plane"
                ],
                [
                  "$S$",
                  "center-to-center distance between neighboring luminaires (m or ft)"
                ],
                [
                  "$h_m$",
                  "vertical height from the work plane up to the luminaires (same unit as $S$)"
                ],
                [
                  "$\\text{SHR}_{\\max}$",
                  "manufacturer maximum allowed spacing criterion (typically `1.0–1.5` for general interior fixtures)"
                ]
              ],
              "steps": [
                "Compute maximum allowable center-to-center spacing $S_{\\max} = \\text{SHR}_{\\max} \\times h_m$.",
                "Space fixtures at $S \\le S_{\\max}$ between rows/columns, and place outer rows about **$S/2$** (half spacing) from walls to avoid dark corners!"
              ],
              "variations": [
                "**Exceeding $\\text{SHR}_{\\max}$:** Causes uneven bright pools under lamps and dark shadows between them (scalloping/spottiness).",
                "**Recommended task luminance contrast (Excel EE 10 Q33):** Optimal brightness ratio is **$10 : 3 : 1$** for **Task : Background : Surroundings**!"
              ],
              "example": "With $h_m = 2.5\\text{ m}$ and $\\text{SHR}_{\\max} = 1.5$, maximum allowed fixture spacing is $S_{\\max} = 1.5(2.5) = 3.75\\text{ m}$. Spacing fixtures $S = 3.0\\text{ m}$ apart gives $\\text{SHR} = 3.0 / 2.5 = 1.20 \\le 1.5$ (uniform lighting passes!).",
              "trap": "Remember the wall-margin rule: distance from the outer row of lamps to the wall should be **$S / 2$** (or $S/3$ if desks sit flush against the wall), NOT full $S$!",
              "problem": "Fixtures with $\\text{SHR}_{\\max} = 1.5$ are mounted $2.5\\text{ m}$ above the work plane. Find the maximum center-to-center spacing $S_{\\max}$ and the recommended spacing from the outer row to the wall.",
              "answer": "$S_{\\max} = 3.75\\text{ m}$; place outer rows roughly **$S/2$** (half spacing, $\\le 1.88\\text{ m}$) from walls.",
              "walkthrough": "$S_{\\max} = \\text{SHR}_{\\max} \\cdot h_m = 1.5(2.5) = 3.75\\text{ m}$. Using $S/2$ wall margins avoids dark strips along room perimeters."
            },
            {
              "label": "Total Lighting Power & Lighting Power Density (LPD)",
              "eq": "P_{\\text{tot}} = N \\cdot P_{\\text{fix}}, \\quad \\text{LPD} = \\frac{P_{\\text{tot}}}{A}",
              "vars": [
                [
                  "$P_{\\text{tot}}$",
                  "total connected lighting power in the room (W or kW)"
                ],
                [
                  "$N, P_{\\text{fix}}$",
                  "installed luminaire count and total input Watts per luminaire (lamp + ballast/driver!)"
                ],
                [
                  "$\\text{LPD}$",
                  "Lighting Power Density ($\\text{W/m}^2$ or $\\text{W/ft}^2$) checked against energy-efficiency codes (R.A. 11285 / DOE Guidelines)"
                ]
              ],
              "steps": [
                "Multiply the final rounded layout count $N$ by total Watts per fixture $P_{\\text{fix}}$ (include ballast/driver watts if stated).",
                "Divide $P_{\\text{tot}}$ by floor area $A$ to get $\\text{LPD}$ in $\\text{W/m}^2$."
              ],
              "variations": [
                "**Annual lighting energy cost:** $\\text{kWh} = (P_{\\text{tot}}/1{,}000) \\times (\\text{hours/day}) \\times (\\text{days/yr})$, then multiply by tariff in ₱/kWh."
              ],
              "example": "Installing $N = 20$ LED troffers rated $40\\text{ W}$ each in a $120\\text{ m}^2$ office gives $P_{\\text{tot}} = 20 \\times 40 = 800\\text{ W}$ and $\\text{LPD} = 800 / 120 \\approx 6.67\\text{ W/m}^2$.",
              "problem": "A $120\\text{ m}^2$ office installs $20$ LED troffers drawing $40\\text{ W}$ each (including driver). Find total lighting power and Lighting Power Density (LPD) in $\\text{W/m}^2$.",
              "answer": "$P_{\\text{tot}} = 800\\text{ W}$; $\\text{LPD} \\approx 6.67\\text{ W/m}^2$.",
              "walkthrough": "$P_{\\text{tot}} = 20(40) = 800\\text{ W}$ and $\\text{LPD} = 800/120 = 6.67\\text{ W/m}^2$."
            }
          ]
        }
      ]
    },
    {
      "id": "pec-wiring-sizing",
      "heading": "3. Philippine Electrical Code (PEC): Sizing, Voltage Drop, Derating & Rules",
      "lead": "The **Philippine Electrical Code (PEC 2017)** is the mandatory minimum safety standard adopted by the Board of Electrical Engineering (BEE/PRC) under R.A. 7920—master these exact multipliers and code definitions.",
      "blocks": [
        {
          "type": "concept",
          "title": "PEC Conductor Sizing, Motor Rules, Voltage Drop, Derating & Conduit Fill",
          "body": "Every sizing calculation in PEC protects insulation from melting over hours of heat while letting high motor-starting surges pass without nuisance trips:",
          "formulas": [
            {
              "label": "Continuous + Non-Continuous Load Sizing (PEC 125% Rule)",
              "eq": "I_{\\text{min}} = 1.25\\,I_{\\text{cont}} + 1.00\\,I_{\\text{non-cont}}",
              "vars": [
                [
                  "$I_{\\text{min}}$",
                  "minimum required branch-circuit, feeder, or service conductor ampacity AND overcurrent device rating (A)"
                ],
                [
                  "$I_{\\text{cont}}$",
                  "**continuous load**: any load expected to run at maximum current for **$3\\text{ hours}$ or more** (store lighting, space heaters, commercial loads)"
                ],
                [
                  "$I_{\\text{non-cont}}$",
                  "non-continuous load running less than $3\\text{ hours}$ at peak (A)"
                ]
              ],
              "steps": [
                "Separate total load current into continuous ($I_{\\text{cont}}$, $\\ge 3\\text{ hr}$) and non-continuous ($I_{\\text{non-cont}}$) parts.",
                "Multiply $I_{\\text{cont}}$ by **$125\\%$ ($1.25$)** and add **$100\\%$ ($1.00$)** of $I_{\\text{non-cont}}$.",
                "Pick a conductor ampacity and standard OCPD rating $\\ge I_{\\text{min}}$ (notice $1/1.25 = 80\\%$, which is why standard breakers are loaded to at most `80%` continuously!)."
              ],
              "variations": [
                "**Pure continuous load (e.g., $25\\text{ A}$ space heater — Excel PEC Q26):** $1.25 \\times 25 = 31.25\\text{ A}$ minimum branch circuit!",
                "**Motor + lighting/heater combo (Excel PEC Q16 & Q21):** Multiply the motor (or continuous load) by $125\\%$ and add the remaining load at $100\\%$ (or $125\\%$ if continuous)."
              ],
              "example": "A commercial feeder carries $16\\text{ A}$ of continuous office lighting plus $10\\text{ A}$ of intermittent non-continuous receptacles: $I_{\\text{min}} = 1.25(16) + 1.00(10) = 20 + 10 = 30.0\\text{ A}$.",
              "trap": "A load is only **continuous** under PEC if it runs at max current for **$3\\text{ hours}$ or more**—never multiply non-continuous loads by $1.25$!",
              "problem": "A commercial feeder carries $16\\text{ A}$ of continuous office lighting ($\\ge 3\\text{ h}$) plus $10\\text{ A}$ of non-continuous receptacles. Find the minimum required conductor ampacity under PEC 2017.",
              "answer": "**$30.0\\text{ A}$**.",
              "walkthrough": "$I_{\\min} = 1.25(16) + 1.00(10) = 20 + 10 = 30.0\\text{ A}$."
            },
            {
              "label": "Single-Motor Branch & Multi-Motor Feeder Conductor Ampacity",
              "eq": "\\begin{aligned}I_{\\text{branch}} &= 1.25\\,\\text{FLA} \\\\I_{\\text{feeder}} &= 1.25\\,I_{\\max} + \\sum I_{\\text{rest}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{branch}}$",
                  "minimum conductor ampacity supplying a **single continuous-duty motor** (A)"
                ],
                [
                  "$\\text{FLA}$",
                  "motor Full-Load Current from **PEC Motor Tables** (not just nameplate, for conductor/OCPD sizing!)"
                ],
                [
                  "$I_{\\text{feeder}}$",
                  "minimum conductor ampacity for a **feeder supplying two or more motors** (A)"
                ],
                [
                  "$I_{\\max}, \\sum I_{\\text{rest}}$",
                  "highest-rated motor FLA (gets the extra $+25\\%$) and sum of all remaining motors' FLAs (at $100\\%$ each)"
                ]
              ],
              "steps": [
                "For **one motor**, simply compute $1.25 \\times \\text{FLA}$.",
                "For **multiple motors on one feeder**, identify the **single largest motor FLA** ($I_{\\max}$).",
                "Take **$125\\%$ of $I_{\\max}$ ONLY**, then add **$100\\%$** of every other motor's FLA (plus any non-motor lighting/appliance loads per the 125%/100% rule)."
              ],
              "variations": [
                "**Tie for largest motor:** If two motors tie for the largest FLA (say two $20\\text{ A}$ motors), multiply ONLY **ONE** of them by $1.25$ and add the second at $1.00$ ($1.25(20) + 20 = 45\\text{ A}$!)."
              ],
              "example": "Three 3-phase motors on one feeder have FLAs of $28\\text{ A}$, $16\\text{ A}$, and $10\\text{ A}$. Single-motor branch for the largest needs $1.25(28) = 35.0\\text{ A}$. Combined feeder needs $1.25(28) + 16 + 10 = 35 + 26 = 61.0\\text{ A}$.",
              "trap": "NEVER multiply ALL motors on a multi-motor feeder by $125\\%$—ONLY the **single largest motor** gets $125\\%$!",
              "problem": "One feeder supplies three continuous-duty 3-phase motors with PEC table FLAs of $28\\text{ A}$, $16\\text{ A}$, and $10\\text{ A}$. Find the minimum branch conductor ampacity for the $28\\text{ A}$ motor alone and the minimum combined feeder ampacity.",
              "answer": "Single-motor branch: **$35.0\\text{ A}$**; multi-motor feeder: **$61.0\\text{ A}$**.",
              "walkthrough": "Single motor: $1.25(28) = 35.0\\text{ A}$. Multi-motor feeder applies $125\\%$ ONLY to the single largest motor: $1.25(28) + 16 + 10 = 61.0\\text{ A}$."
            },
            {
              "label": "Motor Branch OCPD, Generator & Hermetic Compressor Multipliers",
              "eq": "\\begin{aligned}I_{\\text{CB}} &\\le 2.50\\,\\text{FLA}, \\quad I_{\\text{NTD fuse}} \\le 3.00\\,\\text{FLA} \\\\I_{\\text{gen/herm}} &\\ge 1.15\\,I_{\\text{rated}}\\end{aligned}",
              "vars": [
                [
                  "$I_{\\text{CB}}$",
                  "maximum inverse-time (thermal-magnetic) circuit breaker rating for squirrel-cage motor branch short-circuit/ground-fault protection (**$250\\%$ FLA**)"
                ],
                [
                  "$I_{\\text{NTD fuse}}$",
                  "maximum non-time-delay fuse rating (**$300\\%$ FLA**; dual-element time-delay fuse is **$175\\%$ FLA**)"
                ],
                [
                  "$I_{\\text{gen/herm}}$",
                  "**$115\\%$** PEC rule for BOTH (1) conductor from **generator terminals** to first OCPD and (2) branch **disconnecting means** for a **hermetic motor-compressor**!"
                ]
              ],
              "steps": [
                "For motor branch short-circuit protection (NOT overload!), multiply table FLA by $2.50$ (inverse-time CB), $3.00$ (NTD fuse), or $1.75$ (time-delay fuse).",
                "If the result is not a standard ampere rating, PEC permits stepping up to the **next higher standard OCPD size** (e.g., $84\\text{ A} \\to 90\\text{ A}$).",
                "For generator leads or hermetic compressor disconnects, multiply rated current by **$1.15$ ($115\\%$)**."
              ],
              "variations": [
                "**Motor running overload protection (separate from branch CB!):** Uses **nameplate FLA**—typically **$125\\%$** for motors with service factor $\\ge 1.15$ (or $40^\\circ\\text{C}$ temp rise) and **$115\\%$** for all other motors.",
                "**Multi-motor feeder OCPD:** Largest motor's branch OCPD + sum of the other motors' FLAs (never exceeds next standard size **down**!)."
              ],
              "example": "For a $28\\text{ A}$ squirrel-cage motor: inverse-time CB max $= 2.50(28) = 70\\text{ A}$; NTD fuse $= 3.00(28) = 84\\text{ A} \\to 90\\text{ A}$ standard. For a $25\\text{ A}$ generator, lead ampacity $\\ge 1.15(25) = 28.75\\text{ A}$; for a $10\\text{ A}$ hermetic compressor, disconnect $\\ge 1.15(10) = 11.5\\text{ A}$.",
              "trap": "Notice the subtle rule split: **Generator leads** and **hermetic disconnects** use **$115\\%$** (NOT $125\\%$!), while motor **branch conductors** use **$125\\%$**!",
              "problem": "For a $28\\text{ A}$ squirrel-cage motor, find the max inverse-time CB (`250%`) and max NTD fuse (`300%`, next standard size). Also state the PEC multiplier for **generator terminal leads** and **hermetic compressor disconnects**.",
              "answer": "Inverse-time CB: **$70\\text{ A}$**; NTD fuse: $84\\text{ A} \\to$ **$90\\text{ A}$** standard. Both generator leads and hermetic disconnects use **`115%`** (not `125%`).",
              "walkthrough": "$2.50(28) = 70\\text{ A}$ (standard); $3.00(28) = 84\\text{ A} \\to 90\\text{ A}$ next standard rating. Remember `115%` pairs generator conductors (to first OCPD) and hermetic motor-compressor disconnects."
            },
            {
              "label": "Branch & Feeder Voltage Drop (PEC 3% / 5% Limits)",
              "eq": "\\begin{aligned}V_{d,1\\phi} &= \\frac{2\\rho L I}{A}, \\quad V_{d,3\\phi} = \\frac{\\sqrt{3}\\,\\rho L I}{A} \\\\\\%V_d &= \\frac{V_d}{V_{\\text{nom}}}\\times 100\\% \\le 3\\%\\text{ branch},\\; 5\\%\\text{ total}\\end{aligned}",
              "vars": [
                [
                  "$V_{d,1\\phi}, V_{d,3\\phi}$",
                  "line-to-line voltage drop for single-phase (factor **$2$** for go-and-return!) and balanced 3-phase (factor **$\\sqrt{3}$**!)"
                ],
                [
                  "$L$",
                  "**one-way** run length from panel to load (m)"
                ],
                [
                  "$\\rho, A$",
                  "wire resistivity ($\\Omega\\cdot\\text{m}$; Cu $\\approx 1.72\\times 10^{-8}$, Al $\\approx 2.82\\times 10^{-8}$) and conductor cross-sectional area ($\\text{m}^2$)"
                ],
                [
                  "$\\%V_d$",
                  "PEC Informational Note limits: **$\\le 3\\%$** for branch circuit OR feeder alone, and **$\\le 5\\%$** combined total (feeder + branch) to the farthest outlet!"
                ]
              ],
              "steps": [
                "Confirm one-way length $L$ (m), wire area $A$ ($\\text{mm}^2 \\times 10^{-6} = \\text{m}^2$), and whether circuit is $1\\phi$ (factor $2$) or $3\\phi$ (factor $\\sqrt{3}$).",
                "Compute $V_d$ (or use AC effective impedance $V_{d,1\\phi} = 2 I L (R\\cos\\theta + X\\sin\\theta)$ when reactance is given).",
                "Divide $V_d$ by nominal voltage $V_{\\text{nom}}$ and verify $\\le 3\\%$ (single branch/feeder) and $\\le 5\\%$ (combined total)."
              ],
              "variations": [
                "**Minimum wire area for target %VD:** $A_{\\min,1\\phi} = \\frac{2\\rho L I}{V_d}$ or $A_{\\min,3\\phi} = \\frac{\\sqrt{3}\\,\\rho L I}{V_d}$—then pick the next larger standard PEC wire size ($2.0, 3.5, 5.5, 8.0, 14, 22, 30\\text{ mm}^2\\dots$)."
              ],
              "example": "A 1-phase $230\\text{ V}$ branch circuit carries $30\\text{ A}$ over $L = 40\\text{ m}$ one-way using $8.0\\text{ mm}^2$ copper ($\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$): $V_d = 2(1.72\\times 10^{-8})(40)(30) / (8.0\\times 10^{-6}) = 5.16\\text{ V}$, so $\\%V_d = 5.16 / 230 \\times 100\\% = 2.24\\% \\le 3\\%$ (passes!).",
              "trap": "Never double-count the length $L$: plug **one-way** distance $L$ into $2\\rho L I / A$ because the factor of $2$ already accounts for the return wire!",
              "problem": "A single-phase $230\\text{ V}$ branch circuit carries $30\\text{ A}$ over $40\\text{ m}$ one-way using $8.0\\text{ mm}^2$ copper ($\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$). Compute the voltage drop $V_d$ and percent drop, and check against PEC recommendations.",
              "answer": "$V_d = 5.16\\text{ V}$ ($2.24\\%$) — **passes** the $3\\%$ PEC branch-circuit recommendation.",
              "walkthrough": "Factor $2$ accounts for both supply and return wires: $V_d = 2(1.72\\times 10^{-8})(40)(30)/(8.0\\times 10^{-6}) = 5.16\\text{ V}$, or $5.16/230 = 2.24\\% \\le 3\\%$."
            },
            {
              "label": "Ampacity Derating (Ambient Temperature & >3 Conductors)",
              "eq": "I_{\\text{adj}} = I_{\\text{table}} \\cdot f_{\\text{temp}} \\cdot f_{\\text{bundle}}",
              "vars": [
                [
                  "$I_{\\text{adj}}$",
                  "actual allowable conductor ampacity after heat corrections (A)"
                ],
                [
                  "$I_{\\text{table}}$",
                  "base ampacity from PEC Table 3.10.2.6 (rated at standard **$30^\\circ\\text{C}$** ambient with **$\\le 3$** current-carrying wires in a raceway)"
                ],
                [
                  "$f_{\\text{temp}}$",
                  "ambient temperature correction factor ($< 1$ when ambient $> 30^\\circ\\text{C}$; e.g., `0.88` at $40^\\circ\\text{C}$ for $75^\\circ\\text{C}$ THWN wire)"
                ],
                [
                  "$f_{\\text{bundle}}$",
                  "conduit/bundle adjustment when **more than 3** current-carrying conductors share one raceway (`4–6`: `80%`, `7–9`: `70%`, `10–20`: `50%`)"
                ]
              ],
              "steps": [
                "Read base ampacity $I_{\\text{table}}$ at $30^\\circ\\text{C}$ for the conductor's insulation rating ($60^\\circ\\text{C}$ TW, $75^\\circ\\text{C}$ THW/THWN, $90^\\circ\\text{C}$ THHN).",
                "Count ONLY **current-carrying conductors** (equipment grounding wire does NOT count; balanced 3-phase neutral usually does NOT count unless nonlinear/harmonic loads dominate!).",
                "Multiply $I_{\\text{table}} \\times f_{\\text{temp}} \\times f_{\\text{bundle}}$—and verify final $I_{\\text{adj}}$ does not exceed the terminal temperature rating ($60^\\circ\\text{C}$ or $75^\\circ\\text{C}$)!"
              ],
              "variations": [
                "**Excel EE 10 Q11 favorite:** Maximum number of current-carrying conductors in a raceway that requires **ZERO derating** ($f_{\\text{bundle}} = 1.00$) is **`3`**!",
                "**$90^\\circ\\text{C}$ THHN advantage:** You may start derating from the higher $90^\\circ\\text{C}$ column, as long as the final derated ampacity does not exceed the $75^\\circ\\text{C}$ terminal limit."
              ],
              "example": "A $75^\\circ\\text{C}$ THWN wire has $I_{\\text{table}} = 50\\text{ A}$ at $30^\\circ\\text{C}$. Installed with $6$ current-carrying wires ($f_{\\text{bundle}} = 0.80$) inside a $40^\\circ\\text{C}$ boiler room ($f_{\\text{temp}} = 0.88$): $I_{\\text{adj}} = 50 \\times 0.88 \\times 0.80 = 35.2\\text{ A}$.",
              "trap": "Do NOT count the green equipment grounding conductor toward the `> 3` conductor derating count!",
              "problem": "A $75^\\circ\\text{C}$ THWN wire ($50\\text{ A}$ base at $30^\\circ\\text{C}$) runs with $6$ current-carrying conductors ($f_{\\text{bundle}} = 0.80$) plus 1 green EGC inside a $40^\\circ\\text{C}$ room ($f_{\\text{temp}} = 0.88$). Compute its adjusted ampacity.",
              "answer": "**$35.2\\text{ A}$** (the green EGC is excluded from the conductor count).",
              "walkthrough": "Ignore the green EGC; 6 current-carrying wires fall in the `4–6` (`80%`) tier: $I_{\\text{adj}} = 50(0.88)(0.80) = 35.2\\text{ A}$."
            },
            {
              "label": "Conduit Fill Limit (PEC Chapter 9: 53% / 31% / 40% Rule)",
              "eq": "\\%\\text{Fill} = \\frac{\\sum A_{\\text{wire}}}{A_{\\text{conduit}}} \\times 100\\% \\le \\begin{cases} 53\\% & (1\\text{ wire}) \\\\ 31\\% & (2\\text{ wires}) \\\\ 40\\% & (\\ge 3\\text{ wires}) \\end{cases}",
              "vars": [
                [
                  "$\\%\\text{Fill}$",
                  "percentage of the conduit's internal cross-sectional area occupied by wires (INCLUDING their insulation!)"
                ],
                [
                  "$\\sum A_{\\text{wire}}$",
                  "sum of total insulated cross-sectional areas of ALL wires inside the pipe—INCLUDING ground and neutral! ($\\text{mm}^2$)"
                ],
                [
                  "$A_{\\text{conduit}}$",
                  "internal cross-sectional area of the conduit ($\\frac{\\pi}{4} D_{\\text{in}}^2$, in $\\text{mm}^2$)"
                ]
              ],
              "steps": [
                "Sum the **insulated** cross-sectional areas of EVERY wire pulled through the conduit (hot, neutral, AND ground all take physical space!).",
                "Divide by total internal conduit area $A_{\\text{conduit}}$ and multiply by $100\\%$.",
                "Compare against the exact PEC ceiling: **$53\\%$ for 1 wire**, **$31\\%$ for 2 wires**, **$40\\%$ for 3 or more wires** (nipples $\\le 600\\text{ mm}$ long allow up to $60\\%$!)."
              ],
              "variations": [
                "**Why 2 wires have the LOWEST limit (`31%`):** Two round cables lying side-by-side jam tightly across the conduit diameter during pulling, risking torn insulation!"
              ],
              "example": "Four insulated wires ($24\\text{ mm}^2$ each, total $96\\text{ mm}^2$) sit inside a $25\\text{ mm}$ EMT conduit with internal area $342\\text{ mm}^2$: $\\%\\text{Fill} = (96 / 342) \\times 100\\% \\approx 28.1\\% \\le 40\\%$ (passes easily!).",
              "trap": "For **ampacity derating**, ignore the ground wire; for **conduit fill**, you MUST INCLUDE the ground wire AND wire insulation area!",
              "problem": "Four insulated wires ($24\\text{ mm}^2$ each, including ground) occupy a conduit of internal area $342\\text{ mm}^2$. Calculate percent conduit fill and compare it against PEC Chapter 9 ceilings for 1, 2, and 3+ wires.",
              "answer": "**$28.1\\%$** — **passes** the $40\\%$ limit for $3+$ wires (PEC limits: `53%` for 1, `31%` for 2, `40%` for 3+).",
              "walkthrough": "All wires including ground and insulation count for conduit fill: $\\%\\text{Fill} = (4 \\times 24)/342 \\times 100\\% = 28.1\\% \\le 40\\%$."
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
              "General/lighting branch: **`2.0 mm²`**; Service drop/lateral: **`8.0 mm²` Cu** (`14 mm²` Al); Stranded in raceway: **`8.0 mm²` & larger**",
              "Remember `2.0` branch, `8.0` service & stranded!"
            ],
            [
              "**Voltage Drop Limits**",
              "Branch circuit OR feeder alone: **$\\le 3\\%$**; Combined feeder + branch total: **$\\le 5\\%$**",
              "3% solo / 5% total (PEC Informational Note)"
            ],
            [
              "**Conduit Fill & Derating**",
              "Fill: **1 wire `53%`**, **2 wires `31%`**, **3+ wires `40%`**; Derating starts at **$>3$** current-carrying wires (`4–6`: `80%`, `7–9`: `70%`)",
              "`53 / 31 / 40` fill; `3` max undereated wires"
            ],
            [
              "**Grounding & Bonding**",
              "Single rod/pipe/plate resistance **$\\le 25\\,\\Omega$**; 2nd rod spacing **$\\ge 1{,}800\\text{ mm}$**; EGC color: **Green**; all connections **permanent & continuous**",
              "`25 ohms`, `1,800 mm`, Green = EGC"
            ],
            [
              "**Overhead Service Clearances**",
              "Roof `2,500 mm`; Pedestrian/drip loop ($\\le 150\\text{ V}$) `3,000 mm`; Driveway ($\\le 300\\text{ V}$) `3,700 mm`; $>300\\text{ V}$ `4,500 mm`; Public street/trucks `5,500 mm`; Railroad `7,500 mm`; Windows `900 mm`; Pool `6,900 mm`",
              "Step up `2.5 -> 3.0 -> 3.7 -> 4.5 -> 5.5 -> 7.5 m`!"
            ],
            [
              "**Underground Burial Depth**",
              "Direct-buried cable: **`600 mm`**; PVC approved direct burial: **`450 mm`**; RMC / IMC steel conduit: **`150 mm`**",
              "Stronger pipe needs shallower trench (`600 / 450 / 150 mm`)"
            ],
            [
              "**Receptacles & Panelboards**",
              "Countertop max height **`500 mm`**; Basin/tub horizontal max **`900 mm`**; Wall receptacle max height **`1,700 mm`**; Single-phase residential service feeder $\\le$ **`55 A`** rule",
              "Kitchen `500 mm`, Bath `900 mm`, Floor `1,700 mm`"
            ],
            [
              "**General Lighting Loads**",
              "Residential **`24 VA/m²`**; Office **`28 VA/m²`**; Industrial **`16 VA/m²`**; Outlet estimate `100 VA`/LO, `180–200 VA`/CO; Dwelling demand: **`100%`** first `3,000 VA`, `35%` next",
              "`24` Home, `28` Office, `16` Industrial; `100%` first `3 kVA`"
            ],
            [
              "**Hazardous Locations**",
              "**Class I**: flammable gases/vapors (gasoline); **Class II**: combustible dust (flour/firecrackers); **Class III**: ignitable fibers/flyings (textile/sawmill)",
              "Gas (I) $\\to$ Dust (II) $\\to$ Fibers (III)"
            ],
            [
              "**Protection & Safety Signs**",
              "**GFCI** = electric shock protection (`4–6 mA`); **AFCI** = arcing-fault fire protection; $>600\\text{ V}$ sign: **`DANGER - HIGH VOLTAGE - KEEP OUT`**",
              "GFCI = people, AFCI = fire; `10 A` is NOT standard CB!"
            ]
          ],
          "note": "PEC 2017 consists of **Part I** (wiring inside buildings + watercraft) and **Part II** (outside electrical installations); enforced by the **Office of the Building Official (OBO) / EE**; Electrical Permit requires **5 sets** of plans signed & sealed by a **PEE**.",
          "problem": "Recall the exact PEC 2017 thresholds for: minimum lighting branch copper wire, single ground-rod max resistance and twin-rod spacing, direct-burial vs. PVC vs. RMC trench depths, and Class I / II / III hazardous locations.",
          "answer": "Min lighting wire: **`2.0 mm²`** (stranded/service: `8.0 mm²`); Ground rod: **$\\le 25\\,\\Omega$**, 2nd rod **$\\ge 1{,}800\\text{ mm}$**; Burial depths: **`600 mm`** direct / **`450 mm`** PVC / **`150 mm`** RMC; Hazardous: **Class I** gases, **Class II** dust, **Class III** fibers.",
          "walkthrough": "Use physical logic for trenches: bare cable needs deepest cover (`600 mm`), PVC sits middle (`450 mm`), and rigid steel conduit needs least (`150 mm`)."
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
              "Acceptable to the **authority having jurisdiction** (AHJ / Office of the Building Official).",
              "Do NOT confuse with Listed/Labeled (testing lab)!"
            ],
            [
              "**Identified**",
              "Recognizable as **suitable for the specific purpose, function, use, environment, or application**.",
              "About **suitability** for a specific job (not necessarily lab-listed!)."
            ],
            [
              "**Listed**",
              "Equipment/materials included in a **published list** maintained by an accredited testing organization (e.g., UL, BPS).",
              "Think **published catalog list** by a testing lab."
            ],
            [
              "**Labeled**",
              "Equipment with an attached **label, symbol, or identifying mark** of a testing organization showing compliance.",
              "Think physical **sticker/stamp** on the product."
            ],
            [
              "**Readily Accessible**",
              "Capable of being reached **quickly** without climbing, removing obstacles, or using portable ladders/tools.",
              "Plain **Accessible** allows ladders/doors; **Readily** = instant hands-on!"
            ],
            [
              "**Grounded (Conductor)**",
              "Intentionally connected to earth (the **white/gray neutral wire** that carries normal return current).",
              "Carries normal load current; white or gray insulation!"
            ],
            [
              "**Grounding (EGC / Electrode)**",
              "Safety path connecting non-current-carrying metal frames to earth (**green EGC** + **grounding electrode** rod).",
              "Carries fault current ONLY to trip the breaker safely!"
            ],
            [
              "**Bonding**",
              "**Permanent joining of metallic parts** to form an electrically conductive path ensuring safe fault-current continuity.",
              "Links metal enclosures/pipes together so zero voltage exists between them!"
            ],
            [
              "**Overcurrent vs. Overload**",
              "**Overcurrent** = ANY current above rated ampacity (includes overload, short circuit, AND ground fault); **Overload** = operation above rating **NOT** including short circuits/ground faults!",
              "Overcurrent is the big umbrella; overload is strictly sustained excess load."
            ],
            [
              "**Dry / Damp / Wet Locations**",
              "**Dry**: not normally subject to dampness (may be **temporarily** subject to dampness/wetness, e.g., during construction!); **Damp**: protected from weather, moderate moisture (under canopies/basements); **Wet**: underground, concrete slab, or exposed to weather/saturation.",
              "Classic Excel Q2 trap: **Dry** location may be **temporarily** wet during construction!"
            ]
          ],
          "note": "Also remember PEC rule wording: **Mandatory Rules** use **`shall`** or **`shall not`**; **Permissive Rules** use **`shall be permitted`** or **`shall not be required`**; **Fine Print Notes (FPN)** and **Appendices** are purely explanatory and **NOT enforceable**!",
          "problem": "Distinguish PEC official definitions of **Approved**, **Identified**, **Listed**, and **Labeled**, and explain why a building under construction can still be classified as a **Dry location**.",
          "answer": "**Approved** = acceptable to the AHJ (OBO); **Identified** = suitable for a specific use/environment; **Listed** = in a testing lab's published list; **Labeled** = bears an attached testing-lab mark. A **Dry location** is not normally subject to dampness, though it may be **temporarily** subject to dampness or wetness (as during construction).",
          "walkthrough": "Keep authority approval (**Approved**) separate from testing-lab listing/marking (**Listed/Labeled**) and job suitability (**Identified**). PEC Article 1.1 explicitly puts 'temporarily subject to dampness or wetness' under **Dry**."
        }
      ]
    },
    {
      "id": "ph-power-laws",
      "heading": "4. Philippine Electrical Engineering & Power Sector Laws",
      "lead": "Four landmark Republic Acts govern who may design and operate electrical systems, how the Philippine grid is structured, how large facilities conserve energy, and how power theft is punished.",
      "blocks": [
        {
          "type": "concept",
          "title": "Quantitative Statutory Checks (R.A. 7920 & R.A. 7832)",
          "body": "Two statutory formulas show up repeatedly alongside legal recall questions—practitioner license ceilings under **R.A. 7920** and utility system-loss audits under **R.A. 7832**:",
          "formulas": [
            {
              "label": "R.A. 7920 Practitioner Licensing Scope & RME Ceiling",
              "eq": "S_{\\text{RME}} \\le 500\\text{ kVA}, \\quad V_{\\text{RME}} \\le 600\\text{ V}",
              "vars": [
                [
                  "$S_{\\text{RME}}, V_{\\text{RME}}$",
                  "maximum installation capacity (**`500 kVA`**) and voltage (**`600 V`**) a **Registered Master Electrician (RME)** may install, wire, operate, and maintain alone"
                ],
                [
                  "$\\text{REE}$",
                  "**Registered Electrical Engineer**: supervises operation & maintenance of electrical equipment of **any kVA / any voltage**, supervises installation/testing/commissioning, and teaches EE subjects"
                ],
                [
                  "$\\text{PEE}$",
                  "**Professional Electrical Engineer**: highest grade—ONLY a **PEE** may **sign and seal electrical plans and specifications** (unlimited kVA & voltage!)"
                ]
              ],
              "steps": [
                "Compute the installation's total apparent power $S = \\sqrt{3} V_{LL} I_L$ (3-phase) or $S = V I$ (1-phase) in kVA.",
                "Compare BOTH $S$ against **`500 kVA`** AND voltage $V$ against **`600 V`** to determine whether an RME may handle operation/wiring alone or an REE/PEE is required.",
                "Remember: regardless of kVA size, **signing & sealing building electrical plans** for an Electrical Permit (5 sets) requires a **PEE**!"
              ],
              "variations": [
                "**EE Code of Ethics legal timeline (verified PRC BEE PDFs):** Originally promulgated under **BEE Res. No. 22, s. 1995**, revised under **Board Res. No. 08, s. 2011**, and **currently governed by PRC BEE Resolution No. 65, Series of 2024** (adopted September 27, 2024; explicitly repeals Res. No. 08, s. 2011; adds modern provisions on social media, IP, plagiarism, NDA, diversity/inclusion, and environmental & global responsibility).",
                "**PEE Dry Seal & Optional QR Code (PRC BEE Res. No. 07, s. 2025, May 7, 2025):** Authorizes an **optional QR Code** supplementary to the mandatory PEE dry seal under R.A. 7920 Sec. 26 & IRR Rule 2—it does **not** replace the physical dry seal!",
                "**R.A. 7920 statutory anchors:** **Article III (Sections 10–30)** covers Examination and Registration; **Electric Plant** = establishment/system for production and modification of electric energy."
              ],
              "example": "A small warehouse operates at $230\\text{ V}$, 3-phase with maximum service current $1{,}000\\text{ A}$: $S = \\sqrt{3}(230)(1{,}000)/1{,}000 \\approx 398.4\\text{ kVA}$. Since $398.4\\text{ kVA} \\le 500\\text{ kVA}$ AND $230\\text{ V} \\le 600\\text{ V}$, an RME is legally authorized to operate and maintain it!",
              "trap": "An installation must satisfy **BOTH** $\\le 500\\text{ kVA}$ **AND** $\\le 600\\text{ V}$ for an RME—even a $100\\text{ kVA}$ substation running at $13.8\\text{ kV}$ exceeds $600\\text{ V}$ and requires an REE/PEE!",
              "problem": "A 3-phase, $230\\text{ V}$ warehouse draws $1{,}000\\text{ A}$ max service current. Compute its kVA load to determine whether an RME may legally operate it alone under R.A. 7920—and identify who must sign and seal its electrical plans, and whether PRC BEE Res. No. 07, s. 2025 replaces the physical PEE dry seal.",
              "answer": "$S \\approx 398.4\\text{ kVA}$ ($\\le 500\\text{ kVA}$ and $230\\text{ V} \\le 600\\text{ V}$), so an **RME may operate/maintain it alone**. Only a **PEE** may sign & seal the 5 sets of electrical plans; **PRC BEE Res. No. 07, s. 2025** allows an optional QR code **supplementary to** (never replacing) the mandatory PEE dry seal.",
              "walkthrough": "$S = \\sqrt{3}(230)(1{,}000)/1{,}000 = 398.4\\text{ kVA}$. Because BOTH $S \\le 500\\text{ kVA}$ and $V \\le 600\\text{ V}$ hold, an RME qualifies for operation/maintenance. Plan signing/sealing always requires a PEE with a physical dry seal under R.A. 7920 Sec. 26."
            },
            {
              "label": "R.A. 7832 System Loss Formula & Statutory Cap Check",
              "eq": "\\%SL = \\frac{E_{\\text{in}} - E_{\\text{billed}}}{E_{\\text{in}}} \\times 100\\%",
              "vars": [
                [
                  "$\\%SL$",
                  "percentage system loss (technical $I^2R$ + core losses PLUS non-technical pilferage/meter error losses)"
                ],
                [
                  "$E_{\\text{in}}$",
                  "total electrical energy purchased/generated and injected into the distribution grid (kWh or MWh)"
                ],
                [
                  "$E_{\\text{billed}}$",
                  "total metered energy actually billed to customers (plus company use, in kWh or MWh)"
                ]
              ],
              "steps": [
                "Subtract total billed energy $E_{\\text{billed}}$ from total input energy $E_{\\text{in}}$ to get lost energy.",
                "Divide lost energy by $E_{\\text{in}}$ and multiply by $100\\%$ to get $\\%SL$.",
                "Compare against statutory R.A. 7832 caps (**`9.5%`** max recoverable cap phased in for Private Utilities; **`14%`** for Electric Cooperatives—and remember ERC has subsequently lowered regulatory caps further!)."
              ],
              "variations": [
                "**What utilities cannot pass on:** Any system loss **above** the legal/ERC cap must be absorbed by the distribution utility—it CANNOT be billed to paying customers!"
              ],
              "example": "A private utility injects $10{,}000\\text{ MWh}$ into its feeders and bills $9{,}180\\text{ MWh}$: $\\%SL = (10{,}000 - 9{,}180)/10{,}000 \\times 100\\% = 8.20\\%$, safely below the statutory `9.5%` R.A. 7832 cap.",
              "trap": "Always divide lost energy by **$E_{\\text{in}}$** (total input energy), NOT by $E_{\\text{billed}}$!",
              "problem": "A private utility injects $10{,}000\\text{ MWh}$ into its distribution grid and bills $9{,}180\\text{ MWh}$. Calculate percent system loss and compare it against the statutory R.A. 7832 cap for private utilities vs. electric cooperatives.",
              "answer": "**$8.20\\%$** — below the statutory R.A. 7832 cap (`9.5%` private utilities; `14%` electric cooperatives, subject to tighter ERC caps).",
              "walkthrough": "Always divide lost energy by input energy: $\\%SL = (10{,}000 - 9{,}180)/10{,}000 \\times 100\\% = 8.20\\%$."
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
              "PRC & **Board of Electrical Engineering (BEE)**",
              "3 grades: **PEE** (signs/seals plans, unlimited), **REE** (supervises ops/maint any kVA/V), **RME** ($\\le 500\\text{ kVA}$ & $\\le 600\\text{ V}$). **Art. III (Sec. 10–30)** = Exam & Registration. **Code of Ethics timeline:** originally BEE Res. No. 22, s. 1995 $\\to$ revised Res. No. 08, s. 2011 $\\to$ **currently PRC BEE Res. No. 65, s. 2024** (Sept 27, 2024). **PRC BEE Res. No. 07, s. 2025** (May 7, 2025) allows an optional QR code supplementary to (not replacing) the mandatory PEE dry seal. Authorizes **PEC**."
            ],
            [
              "**R.A. 9136** (EPIRA — Electric Power Industry Reform Act, 2001)",
              "DOE, **ERC**, **WESM**, **PSALM**, **TRANSCO/NGCP**, **NPC-SPUG**",
              "Unbundled power industry into **4 sectors**: **1) Generation** (competitive, not a public utility), **2) Transmission** (regulated common carrier), **3) Distribution** (regulated common carrier), **4) Supply** (competitive retail). **ERC** = independent regulator; **Large/Contestable customer** threshold = **`1.0 MW`** (originally); **WESM** = Wholesale Electricity Spot Market; **NPC-SPUG** = Small Power Utilities Group (missionary off-grid electrification)."
            ],
            [
              "**R.A. 11285** (Energy Efficiency & Conservation Act, 2019)",
              "**DOE** (lead), LGUs, DPWH, DTI",
              "Mandates Energy Labeling, Minimum Energy Performance (**MEP**), Energy Conserving Design (**ECD**), and **Designated Establishments**: **Type 1** (`500,000–4,000,000 kWh/yr` $\\to$ Certified Energy Conservation Officer, **CECO**); **Type 2** (`> 4,000,000 kWh/yr` $\\to$ Certified Energy Manager, **CEM** + energy audit every **3 years**)."
            ],
            [
              "**R.A. 7832** (Anti-Electricity & Transmission Lines Pilferage Act, 1994)",
              "Distribution Utilities, ECs, Courts & ERC",
              "Criminalizes illegal power tapping, jumpers, meter tampering, and theft of transmission lines/materials. Defines **prima facie evidence** (broken meter seals, jumpers, reversed/tampered meters, unauthorized connections). Sets statutory recoverable **system loss caps** (phased down to **`9.5%`** private utilities, **`14%`** electric cooperatives, subject to tighter ERC caps)."
            ]
          ],
          "note": "Memorize the **EPIRA 4-Sector Split** cleanly: **Competitive** = Generation + Supply; **Regulated Common Carriers** = Transmission + Distribution!",
          "problem": "Match each Philippine statute/resolution to its core scope: **R.A. 7920**, **PRC BEE Res. No. 65, s. 2024**, **R.A. 9136 (EPIRA)**, **R.A. 11285**, and **R.A. 7832**.",
          "answer": "**R.A. 7920** = EE licensing/practice & PEC authority; **PRC BEE Res. No. 65, s. 2024** = current EE Code of Ethics (repealing Res. 08 s. 2011; originally Res. 22 s. 1995); **R.A. 9136** = EPIRA 4-sector power unbundling; **R.A. 11285** = Energy Efficiency/Conservation (Type 1 CECO / Type 2 CEM); **R.A. 7832** = Anti-Pilferage & system loss caps.",
          "walkthrough": "Keep the four Republic Acts and two recent PRC BEE resolutions distinct: R.A. 7920/Res. 65 (2024)/Res. 07 (2025) govern the EE profession; EPIRA governs power industry structure; R.A. 11285 governs conservation audits; R.A. 7832 governs theft and system losses."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "5. Deep-Cut Terms, PEC Traps & Power Law Tiebreakers",
      "lead": "Illumination, PEC 2017, and Philippine Power Law items test exact statutory wording and code distinctions—use these 14 deep cuts to check every recurring rule.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "14 High-Yield Illumination, PEC & Power Law Exam Deep Cuts",
          "items": [
            {
              "term": "PEC Part I vs. Part II & Mandatory 'Shall' vs. Fine Print Notes (FPN)",
              "tag": "PEC Structure",
              "meaning": "**PEC Part I** regulates electrical installations **inside buildings** (plus **watercraft**, mobile homes, quarries, dockyards, airfields, substations, and yards). **PEC Part II** regulates installations **outside buildings** (overhead/underground supply & communication lines). Rules using **`shall` / `shall not`** are **Mandatory**; **`shall be permitted`** is **Permissive**; **Fine Print Notes (FPN)** and **Appendices** are informational only and **NOT enforceable**.",
              "application": "The PEC sets **minimum practical safeguarding requirements** (aligning with **IEC 60364-1 Section 131**)—compliance makes a building safe from hazard, though not necessarily convenient or sized for future expansion!",
              "twist": "Excel PEC Notes explicitly list what is **NOT covered** by PEC Part I: installations inside **railway rolling stock, aircraft, or automotive vehicles** (cars/trucks)—even though **watercraft** IS covered!",
              "problem": "Which installations are covered by PEC Part I vs. PEC Part II, which vehicles are explicitly excluded from PEC Part I, and are Fine Print Notes (FPNs) legally enforceable?",
              "answer": "**Part I** covers buildings, yards, substations, and **watercraft**; **Part II** covers outside supply/communication lines. Excluded: **railway rolling stock, aircraft, and automotive vehicles**. **FPNs and Appendices** are informational only and **NOT enforceable**."
            },
            {
              "term": "Identified vs. Listed vs. Labeled vs. Approved (PEC Official Quartet)",
              "tag": "PEC Definitions",
              "meaning": "PEC uses four legal words that students constantly mix up: **Approved** = acceptable to the Authority Having Jurisdiction (OBO/EE); **Identified** = recognizable as suitable for a specific use/environment; **Listed** = published on a testing lab's list; **Labeled** = bears an attached testing lab mark/label.",
              "application": "On building permit inspections, an OBO Electrical Engineer checks that breakers and wires are **listed & labeled** by an accredited lab and **identified** for wet/damp/hazardous zones before marking the installation **approved**.",
              "twist": "Quick 1-word hooks: **Approved = Authority (AHJ)**; **Identified = Suitable**; **Listed = Published list**; **Labeled = Attached mark**!",
              "problem": "Match these four PEC legal words to one-word hooks: Approved, Identified, Listed, Labeled.",
              "answer": "**Approved** = Authority (AHJ/OBO); **Identified** = Suitable (for specific use); **Listed** = Published list (testing lab); **Labeled** = Attached mark/sticker."
            },
            {
              "term": "Grounded Conductor (Neutral) vs. Equipment Grounding Conductor (Green) vs. Bonding",
              "tag": "Grounding & Bonding",
              "meaning": "A **grounded conductor** (white or gray) is the circuit **neutral** that carries normal return load current back to the transformer. An **equipment grounding conductor (EGC)** (reserved color: **green**, green-with-yellow, or bare) carries **zero** normal current—it only carries fault current back to the source to trip the breaker! **Bonding** permanently joins all metal enclosures and pipes together so no shock voltage can appear between them.",
              "application": "Every metal panelboard, motor frame, and conduit in a building is bonded to the EGC and tied to the neutral at ONE point only—the **main service disconnect** (never downstream in subpanels!).",
              "twist": "Excel PEC Q15, Q24–25: EGC color = **Green**; all grounding connections must be **permanent and electrically continuous**; permanent joining of metal parts = **Bonding**!",
              "problem": "What is the exact difference between a **grounded conductor**, an **equipment grounding conductor (EGC)**, and **bonding** under PEC?",
              "answer": "**Grounded conductor** (white/gray neutral) carries normal return current; **EGC** (green/bare) carries fault current only; **Bonding** permanently joins metal enclosures/pipes for fault continuity."
            },
            {
              "term": "Conduit Fill Paradox: Why 2 Wires Allow Only 31% While 3+ Allow 40%",
              "tag": "PEC Conduit Fill",
              "meaning": "PEC Chapter 9 caps conduit cross-sectional fill at **53% for 1 wire**, **31% for 2 wires**, and **40% for 3 or more wires**. Two wires get the strictest limit because two round wires pulled around a $90^\\circ$ bend jam side-by-side straight across the pipe's inner diameter, wedging tightly and stripping insulation!",
              "application": "When pulling three or more wires, the cables nest into a smoother triangular/circular bundle that slides past bends more cleanly—allowing up to `40%` fill while still leaving `60%` open air for heat dissipation.",
              "twist": "Memorize **`53% / 31% / 40%`** in strict `1 / 2 / 3+` wire order—exams love testing the dip at `2` conductors (`31%`)!",
              "problem": "Why does PEC Chapter 9 cap conduit fill at `31%` for 2 conductors while allowing `40%` for 3 or more conductors?",
              "answer": "Two round conductors pulled around a bend can jam side-by-side across the pipe diameter and tear insulation, whereas 3+ conductors nest into a tighter triangular/round bundle."
            },
            {
              "term": "Single Ground Rod 25-Ohm Rule & 1,800 mm Twin-Rod Spacing",
              "tag": "PEC Grounding",
              "meaning": "Under PEC Article 2.50, a **single grounding electrode** (rod, pipe, or plate) must achieve a resistance to earth of **$25\\,\\Omega$ or less**. If one rod measures above $25\\,\\Omega$, you MUST drive at least one supplemental electrode spaced at least **$1{,}800\\text{ mm}$ ($1.8\\text{ m}$ / $6\\text{ ft}$)** away!",
              "application": "Driving two ground rods closer than $1.8\\text{ m}$ overlaps their soil spheres of influence, wasting copper without lowering ground resistance effectively.",
              "twist": "Both numbers appear directly in Excel's EE 10 & PEC drills: **`25 ohms or less`** (single rod) and **`1,800 mm`** (minimum spacing between two rods)!",
              "problem": "What is the maximum resistance to ground for a single grounding rod under PEC Article 2.50, and how far apart must a supplemental second rod be driven?",
              "answer": "**$25\\,\\Omega$ or less** for a single rod; if above $25\\,\\Omega$, drive a supplemental electrode at least **$1{,}800\\text{ mm}$ ($1.8\\text{ m}$)** away."
            },
            {
              "term": "GFCI (Human Shock) vs. AFCI (Arc-Fault Fire) vs. Standard Breaker",
              "tag": "Branch Protection",
              "meaning": "A **standard circuit breaker** only protects wires from overheating/short circuits (`15–20 A+`, way too high to save a human heart!). A **GFCI** (Ground-Fault Circuit Interrupter, also called ELCB/RCD) spots a tiny **`4–6 mA`** leak between hot and neutral and trips in milliseconds to **prevent fatal electric shock**. An **AFCI** (Arc-Fault Circuit Interrupter) detects the erratic high-frequency current waveform of **sparking/arcing wires** inside walls to **prevent electrical fires**.",
              "application": "PEC mandates GFCIs in bathrooms, kitchens, garages, outdoors, and near pools (`within 900 mm` of basins), and AFCIs in residential bedrooms and living areas.",
              "twist": "Excel EE 10 Q4, Q7 & PEC Q29: **GFCI = Electric shock / ELCB**; **AFCI = Arcing fault waveform**!",
              "problem": "How do a standard circuit breaker, a GFCI, and an AFCI differ in what hazard each one prevents?",
              "answer": "**Standard CB** prevents wire overloads/short circuits; **GFCI** (`4–6 mA` leak) prevents **fatal human electric shock**; **AFCI** detects erratic **arcing-fault waveforms** inside walls to prevent electrical fires."
            },
            {
              "term": "PEC Standard Ampere Ratings (Why 10 A Is NOT a Standard Inverse-Time CB!)",
              "tag": "PEC Table 2.40.1.6(A)",
              "meaning": "PEC Table 2.40.1.6(A) lists standard ampere ratings for fuses and inverse-time circuit breakers starting at **`15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100 A`** ... all the way up to **`5,000 A` and `6,000 A`** (with additional fuse-only ratings `1, 3, 6, 10, 601 A` for fuses only!).",
              "application": "When sizing a general branch circuit or inverse-time breaker, the smallest standard breaker rating in the main table is **`15 A`** (paired with minimum `2.0 mm²` lighting wire).",
              "twist": "Classic Excel PEC Q23 trap: given choices `10 A, 15 A, 5000 A, 6000 A` for standard inverse-time CB ratings, **`10 A`** is the one NOT in the standard CB list!",
              "problem": "Among `10 A`, `15 A`, `5,000 A`, and `6,000 A`, which ampere rating is NOT a standard inverse-time circuit breaker size in PEC Table 2.40.1.6(A)?",
              "answer": "**`10 A`** is NOT a standard inverse-time CB rating (CB ratings start at `15 A` and run through `5,000 A` and `6,000 A`; `10 A` is fuse-only)."
            },
            {
              "term": "PEC Hazardous Locations: Class I (Gases), Class II (Dust) & Class III (Fibers)",
              "tag": "Hazardous Locations",
              "meaning": "PEC classifies explosive atmospheres strictly by the fuel floating in the air: **Class I** = flammable **gases or vapors** (gasoline stations, paint spray booths, distilleries); **Class II** = combustible **dust** (grain elevators, flour mills, firecracker/match plants); **Class III** = easily ignitable **fibers or flyings** (textile plants, paper mills, sawmills).",
              "application": "Each class is further split into **Division 1** (hazard present under **normal** daily operation) and **Division 2** (hazard present only under **abnormal** leak/failure conditions), requiring explosion-proof enclosures and conduit seals.",
              "twist": "Also watch Excel EE 10 Q19: hazardous-location equipment is approved based on **ignitability, combustibility, and explosibility**—NOT general **durability**!",
              "problem": "Match PEC Hazardous Location Classes I, II, and III to their explosive fuels, and distinguish Division 1 from Division 2.",
              "answer": "**Class I** = flammable gases/vapors; **Class II** = combustible dust; **Class III** = ignitable fibers/flyings. **Division 1** = hazard present under normal operation; **Division 2** = hazard present only under abnormal leaks/failures."
            },
            {
              "term": "Fluorescent Phosphor Powder & Ideal 10 : 3 : 1 Luminance Ratio",
              "tag": "Illumination",
              "meaning": "Inside a fluorescent tube, the mercury-vapor electric arc actually emits mostly invisible **ultraviolet (UV) radiation**; the **white phosphor powder** coated inside the glass absorbs UV photons and re-emits visible white light via **secondary emission (fluorescence)**! For visual comfort without eye strain, lighting designers target a **$10 : 3 : 1$** brightness ratio for **Task : Immediate Background : General Surroundings**.",
              "application": "Using proper task lighting on desks (`10`), softer desk/wall background (`3`), and ambient room surround (`1`) keeps the work object the clearest focal point without harsh blinding glare.",
              "twist": "Directly tested in Excel EE 10 Q26 & Q33: phosphor increases visible light via **secondary emissions**, and **`10 : 3 : 1`** is ALWAYS **Task / Background / Surroundings** (brightest to dimmest)!",
              "problem": "How does the white phosphor inside a fluorescent lamp produce visible light, and what does the ideal `10 : 3 : 1` lighting brightness ratio represent?",
              "answer": "Phosphor absorbs invisible UV from the mercury arc and re-emits visible light via **secondary emission (fluorescence)**. `10 : 3 : 1` is **Task : Immediate Background : General Surroundings**."
            },
            {
              "term": "Maintenance Factor (0.8 Good to 0.4 Dirty) & Zonal Cavity Model",
              "tag": "Lighting Design",
              "meaning": "**Maintenance Factor (MF)**—also called **Light Loss Factor (LLF)**—accounts for dust settling on lamps/walls AND the natural lumen drop of a bulb over its operating life, ranging from about **`0.8`** in clean air-conditioned offices down to **`0.4`** in dusty industrial shops with poor cleaning. The **Zonal Cavity Method** splits every room into three stacked spaces (**Ceiling Cavity**, **Room Cavity**, **Floor Cavity**) to compute accurate room reflectance and CU.",
              "application": "Designing with $\\text{MF} = 0.80$ over-lights a brand-new room by $25\\%$ on Day 1 so that after years of normal dust and bulb aging, brightness still meets the target lux!",
              "twist": "Remember Excel EE 10 Q29–30: MF covers **dust, dirt, and fall in lamp output over life**, with typical range **`0.8` (good) to `0.4` (dirty)**—and NEVER depends on capital cost!",
              "problem": "What physical effects does Maintenance Factor (MF) cover, what is its typical clean-to-dirty range, and what are the three cavities in the Zonal Cavity Method?",
              "answer": "MF covers **dust/dirt buildup** plus **lamp lumen depreciation over life** (typical range **`0.8` clean down to `0.4` dirty**). Zonal Cavity splits a room into **Ceiling**, **Room**, and **Floor** cavities."
            },
            {
              "term": "EPIRA (R.A. 9136) Four Unbundled Sectors: Regulated vs. Competitive",
              "tag": "Power Laws",
              "meaning": "Before 2001, the state-owned NPC controlled almost everything. **R.A. 9136 (EPIRA)** broke the electric power industry into **four distinct sectors**: **1. Generation** (competitive, explicitly declared **not** a public utility), **2. Transmission** (regulated common carrier—owned by TRANSCO, operated by NGCP), **3. Distribution** (regulated common carrier—private DUs like Meralco & electric cooperatives), and **4. Supply** (competitive retail electricity suppliers, RES).",
              "application": "Unbundling lets consumers see itemized charges (Generation, Transmission, System Loss, Distribution, Universal Charge) separately on their monthly electric bill and opens Retail Competition and Open Access (**RCOA**).",
              "twist": "Lock the 2+2 rule: **Wires (Transmission & Distribution) = Regulated natural monopolies**; **Energy (Generation & Supply) = Competitive markets**!",
              "problem": "Under R.A. 9136 (EPIRA), which two of the four power-industry sectors are regulated common carriers and which two are competitive?",
              "answer": "**Regulated common carriers (wires):** Transmission and Distribution. **Competitive (energy):** Generation (explicitly not a public utility) and Supply."
            },
            {
              "term": "WESM, ERC (1.0 MW Large Customer), PSALM & NPC-SPUG",
              "tag": "EPIRA Agencies",
              "meaning": "EPIRA established four key power-sector agencies and markets: **ERC** (Energy Regulatory Commission—independent rate/grid regulator setting the **`1.0 MW`** initial large/contestable customer threshold), **WESM** (**Wholesale Electricity Spot Market**—real-time power trading floor), **PSALM** (Power Sector Assets & Liabilities Management Corp—manages NPC privatization/debts), and **NPC-SPUG** (**Small Power Utilities Group**—handles **missionary electrification** for remote off-grid islands not connected to the main grid!).",
              "application": "When you pay the **Universal Charge for Missionary Electrification (UC-ME)** on your Philippine electric bill, it directly funds NPC-SPUG diesel/hybrid power plants serving off-grid islands.",
              "twist": "Directly tested in Excel EE 10 Q38–40: **WESM = Wholesale Electricity Spot Market**, **SPUG = Small Power Utilities Group**, **ERC Large Customer $\\ge$ `1.0 MW`**!",
              "problem": "Expand **WESM**, **NPC-SPUG**, and **PSALM**, and state the original ERC demand threshold defining a large (contestable) customer.",
              "answer": "**WESM** = Wholesale Electricity Spot Market; **SPUG** = Small Power Utilities Group (off-grid missionary electrification); **PSALM** = Power Sector Assets and Liabilities Management Corp.; Large customer threshold = **`1.0 MW`**."
            },
            {
              "term": "R.A. 11285 (EEC Act Type 1 / Type 2) vs. R.A. 7832 (Anti-Pilferage)",
              "tag": "Power Laws",
              "meaning": "**R.A. 11285** (Energy Efficiency and Conservation Act, 2019) designates heavy electricity users into **Type 1** (`500,000` to `4,000,000 kWh/yr` $\\to$ must appoint a Certified Energy Conservation Officer, **CECO**) and **Type 2** (`> 4,000,000 kWh/yr` $\\to$ must appoint a Certified Energy Manager, **CEM**, and undergo an **energy audit every 3 years**). **R.A. 7832** (Anti-Pilferage Act, 1994) punishes illegal jumpers, tampered meters, and stolen transmission hardware, treating broken seals or unauthorized bypasses as **prima facie evidence** of theft.",
              "application": "Industrial plants and malls over `4 GWh/yr` hire licensed engineers as CEMs under DOE rules, while distribution utilities conduct surprise meter inspections backed by R.A. 7832.",
              "twist": "Never mix the two laws: **R.A. 11285 = Conservation, CECO/CEM, Energy Audits (`500k` / `4M kWh`)**; **R.A. 7832 = Power Theft, Prima Facie Evidence, System Loss Caps (`9.5%` / `14%`)**!",
              "problem": "Compare **R.A. 11285** (Type 1 vs. Type 2 Designated Establishments) against **R.A. 7832** (Anti-Pilferage Act).",
              "answer": "**R.A. 11285**: Type 1 (`500k–4M kWh/yr` $\\to$ **CECO**), Type 2 (`> 4M kWh/yr` $\\to$ **CEM** + energy audit every **3 years**). **R.A. 7832**: criminalizes power/line theft, treats jumpers/broken seals as **prima facie evidence**, and sets statutory loss caps (`9.5%` DUs / `14%` ECs)."
            },
            {
              "term": "PRC BEE Res. No. 65, s. 2024 (Code of Ethics) & Res. No. 07, s. 2025 (Optional QR Code)",
              "tag": "Current PRC Rules",
              "meaning": "The Philippine EE **Code of Ethics** evolved through three official issuances: originally promulgated under **BEE Resolution No. 22, Series of 1995**, revised under **Board Resolution No. 08, Series of 2011**, and **currently governed by PRC BEE Resolution No. 65, Series of 2024** (adopted September 27, 2024), which explicitly repeals Res. No. 08, s. 2011 and adds modern provisions covering social media conduct, intellectual property, plagiarism, non-disclosure agreements (NDAs), diversity and inclusion, and environmental and global responsibility. Separately, **PRC BEE Resolution No. 07, Series of 2025** (May 7, 2025) permits an **optional QR Code** supplementary to the mandatory PEE dry seal under R.A. 7920 Sec. 26 and IRR Rule 2.",
              "application": "Practicing PEEs, REEs, and RMEs must follow the 2024 Code of Ethics across digital/social platforms, client confidentiality, and sustainability—and PEEs sealing plans with a QR code must still affix their physical dry seal.",
              "twist": "Two high-value distinctions: (1) Older review notes still cite Res. No. 22, s. 1995—know it as the **original 1995** promulgation, NOT the current governing code (**Res. No. 65, s. 2024**); (2) Under Res. No. 07, s. 2025, the QR code is **optional and supplementary**—it does **NOT** replace the mandatory PEE dry seal!",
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
