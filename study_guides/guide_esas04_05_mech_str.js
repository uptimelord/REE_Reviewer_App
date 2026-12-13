window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-04-05",
  "subject": "ESAS",
  "code": "ESAS 04 & 05",
  "title": "Engineering Mechanics & Strength of Materials",
  "subtitle": "Plain-English guide to Statics (forces, moments, trusses, friction, centroids, inertia), Dynamics (kinematics, projectiles, curves, energy, impact, rotation), and Strength of Materials (stress, strain, thermal, pressure vessels, torsion, beams, Mohr's circle, buckling).",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 04 & 05",
  "readMinutes": 34,
  "practiceHash": "#/ESAS/Engineering%20Mechanics%20%26%20Strength%20of%20Materials",
  "intro": "Engineering Mechanics (ESAS 04) tells you what forces and motions act on structures and machines, while Strength of Materials (ESAS 05) tells you whether those metal shafts, beams, pipes, and columns bend, stretch, twist, or snap under those loads. Every formula sits on its own crisp, zero-scroll card with plain-English symbol keys, step-by-step solving rules, exam variations, and Python-verified worked examples.",
  "sections": [
    {
      "id": "statics-core",
      "heading": "1. Engineering Statics: Forces, Equilibrium, Friction, Centroids & Inertia",
      "lead": "In Statics, nothing accelerates—every push balances an equal opposite push, and every clockwise twist balances an equal counterclockwise twist.",
      "blocks": [
        {
          "type": "table",
          "caption": "2D Structural Supports, Reaction Counts & Distributed Load Shortcuts",
          "headers": [
            "Support / Load",
            "Unknown Reactions / Resultant",
            "Board-Exam Reminder"
          ],
          "rows": [
            [
              "**Roller / Rocker / Smooth Surface**",
              "**1 reaction** ($N$, perpendicular to surface)",
              "Allows rolling sideways and free rotation."
            ],
            [
              "**Pin / Hinge**",
              "**2 reactions** ($R_x, R_y$)",
              "Blocks sliding in any direction; allows free rotation."
            ],
            [
              "**Fixed / Cantilever Wall**",
              "**3 reactions** ($R_x, R_y, M$)",
              "Blocks sliding AND twisting—classic Excel Mech1 Q23 (`3`)!"
            ],
            [
              "**Uniform Load ($w$ over length $L$)**",
              "Single load **$w L$** at midpoint **$L/2$**",
              "Area of a rectangle ($w \\times L$) at its center."
            ],
            [
              "**Triangular Load ($0$ to $w$ over $L$)**",
              "Single load **$w L / 2$** at **$L/3$ from thick end**",
              "Area of a triangle ($\\tfrac{1}{2} w L$) at its 1/3 centroid!"
            ]
          ],
          "problem": "How many unknown reaction components act at a **roller**, a **pin/hinge**, and a **fixed cantilever wall** in 2D statics—and where does the resultant of a triangular load act?",
          "answer": "**Roller = 1** (normal only), **Pin = 2** ($R_x, R_y$), **Fixed wall = 3** ($R_x, R_y, M$). A triangular load's resultant ($\\frac{1}{2}wL$) acts **$L/3$ from the tall end**.",
          "walkthrough": "Counting unknown reactions immediately tells you whether the 3 planar equilibrium equations ($\\sum F_x, \\sum F_y, \\sum M = 0$) are sufficient (statically determinate)."
        },
        {
          "type": "concept",
          "title": "Resultants, Moments, 2D Equilibrium & Friction (Dry + Belt)",
          "body": "Start every Statics problem by drawing a **Free-Body Diagram (FBD)**: isolate the object, draw every force arrow acting ON it, break angled forces into $x$ and $y$ pieces, and pick a clever pivot point (where two unknown forces cross!) for your moment equation so unknowns vanish automatically.",
          "formulas": [
            {
              "label": "Resultant of Two Forces (Parallelogram Law)",
              "eq": "R = \\sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \\cos\\theta}",
              "vars": [
                [
                  "$R$",
                  "magnitude of the single combined resultant force (N or lb)"
                ],
                [
                  "$F_1, F_2$",
                  "magnitudes of the two concurrent forces pulling at the same point"
                ],
                [
                  "$\\theta$",
                  "angle **between** the two force tails ($0^\\circ$ = same way, $180^\\circ$ = opposite)"
                ]
              ],
              "steps": [
                "Confirm $\\theta$ is the angle between the two forces when drawn tail-to-tail (Watch the sign: Parallelogram Law uses **`+ 2 F1 F2 cos θ`**, NOT minus!).",
                "Compute $R$ under the square root.",
                "For 3 or more forces, skip the parallelogram law—add components instead: $R_x = \\sum F_x$, $R_y = \\sum F_y$, $R = \\sqrt{R_x^2 + R_y^2}$."
              ],
              "variations": [
                "**Max & Min resultant:** Maximum ($F_1 + F_2$) occurs at $\\theta = 0^\\circ$; minimum ($|F_1 - F_2|$) occurs at $\\theta = 180^\\circ$.",
                "**Famous $120^\\circ$ shortcut (Excel Mech1 Q40):** Two equal forces ($F_1 = F_2 = F$) produce a resultant equal to $F$ ($R = F$) at **$\\theta = 120^\\circ$**!",
                "**Equilibrant force:** The single force that cancels all others has the **same magnitude $R$** but points **$180^\\circ$ opposite**."
              ],
              "example": "Two equal $100\\text{ N}$ guy wires pull a pole at $\\theta = 120^\\circ$ apart: $R = \\sqrt{100^2 + 100^2 + 2(100)(100)(-0.5)} = \\sqrt{10{,}000} =$ **`100 N`**.",
              "problem": "Two equal **$100\\text{ N}$** guy-wire tensions pull a pole at **$120^\\circ$** apart. Find the magnitude of their resultant force $R$.",
              "answer": "**$100\\text{ N}$**.",
              "walkthrough": "$R = \\sqrt{100^2 + 100^2 + 2(100)(100)\\cos 120^\\circ} = \\sqrt{10{,}000} = 100\\text{ N}$ (equal forces at $120^\\circ$ always produce $R = F$!)."
            },
            {
              "label": "Moment of a Force & Varignon's Theorem",
              "eq": "M_O = F d_\\perp = F_x y - F_y x",
              "vars": [
                [
                  "$M_O$",
                  "turning effect (torque/moment) about pivot point $O$ ($\\text{N}\\cdot\\text{m}$ or $\\text{lb}\\cdot\\text{ft}$); CCW usually `+`"
                ],
                [
                  "$F$",
                  "magnitude of the force (N)"
                ],
                [
                  "$d_\\perp$",
                  "**perpendicular** lever-arm distance from pivot $O$ to the force's line of action (m)"
                ],
                [
                  "$F_x, F_y$",
                  "horizontal and vertical components of $F$ acting at coordinates $(x, y)$ from $O$"
                ]
              ],
              "steps": [
                "Pick your sign convention (Counterclockwise = `+`, Clockwise = `-`).",
                "If the force is angled, apply **Varignon's Theorem**: split $F$ into $F_x$ and $F_y$ and add their individual moments—much easier than hunting for slanted $d_\\perp$!",
                "Any force whose line of action passes **straight through** pivot $O$ creates **$M = 0$**."
              ],
              "variations": [
                "**Varignon's Theorem statement:** The moment of a resultant force about any point equals the algebraic sum of the moments of its components about that same point.",
                "**Force couple:** Two equal, opposite, parallel forces separated by distance $d$ create a pure twist $M = F d$ that is the **same about EVERY point** (free vector!).",
                "**3D cross product:** $\\vec{M}_O = \\vec{r} \\times \\vec{F}$ (order matters—position vector $\\vec{r}$ ALWAYS comes first!)."
              ],
              "example": "An $80\\text{ N}$ force pulls at $30^\\circ$ above a $2.0\\text{ m}$ horizontal wrench: the horizontal part passes through the bolt ($M = 0$), while the vertical part $F_y = 80\\sin 30^\\circ = 40\\text{ N}$ gives $M = 40 \\times 2.0 =$ **`80 N·m`**.",
              "problem": "An **$80\\text{ N}$** force pulls at **$30^\\circ$** above the handle of a **$2.0\\text{ m}$** horizontal wrench. Use Varignon's Theorem to find torque about the bolt.",
              "answer": "**$80\\text{ N}\\cdot\\text{m}$**.",
              "walkthrough": "Only the perpendicular component $F_y = 80\\sin 30^\\circ = 40\\text{ N}$ creates moment: $M = 40(2.0) = 80\\text{ N}\\cdot\\text{m}$."
            },
            {
              "label": "2D Rigid-Body Equilibrium & Lami's Theorem",
              "eq": "\\begin{aligned} \\sum F_x &= 0, \\quad \\sum F_y = 0, \\quad \\sum M_O = 0 \\\\ \\frac{F_1}{\\sin\\alpha} &= \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma} \\end{aligned}",
              "vars": [
                [
                  "$\\sum F_x, \\sum F_y$",
                  "sum of all horizontal and vertical forces on the free body (must each be `0`)"
                ],
                [
                  "$\\sum M_O$",
                  "sum of all twisting moments about ANY chosen point $O$ (must be `0`)"
                ],
                [
                  "$\\alpha, \\beta, \\gamma$",
                  "angles directly **opposite** $F_1, F_2, F_3$ (between the other two forces) in **Lami's Theorem**"
                ]
              ],
              "steps": [
                "Draw the Free-Body Diagram replacing every support with its reaction arrows (roller = 1, pin = 2, fixed wall = 3).",
                "Take $\\sum M = 0$ right at the **pin support** first so both pin unknowns disappear, solving the other reaction in one line!",
                "Use $\\sum F_x = 0$ and $\\sum F_y = 0$ for the remaining reactions—or for exactly **3 concurrent forces** (like a hanging sign on two ropes), apply **Lami's Theorem** immediately."
              ],
              "variations": [
                "**Three non-parallel forces in equilibrium:** Must be **concurrent** (their lines of action meet at a single point) and form a closed force triangle.",
                "**Method of Joints (Trusses):** Treat each pin joint as a particle ($\\sum F_x = 0, \\sum F_y = 0$); start at a joint with at most **2 unknown bars**.",
                "**Method of Sections (Trusses):** Slice right through the target bar (cutting at most **3 bars**) and take moments about where the other two cut bars intersect!"
              ],
              "example": "A $6.0\\text{ m}$ simply supported beam carries a $1{,}200\\text{ N}$ load $2.0\\text{ m}$ from pin $A$: taking $\\sum M_A = 0$ gives $R_B(6) = 1{,}200(2) \\implies R_B =$ **`400 N`**, and $\\sum F_y = 0 \\implies R_A = 1{,}200 - 400 =$ **`800 N`**.",
              "problem": "A **$6.0\\text{ m}$** simply supported beam carries a **$1{,}200\\text{ N}$** point load located **$2.0\\text{ m}$** from left pin $A$. Find vertical support reactions $R_A$ and $R_B$.",
              "answer": "**$R_A = 800\\text{ N}$** and **$R_B = 400\\text{ N}$**.",
              "walkthrough": "$\\sum M_A = 0 \\implies 6 R_B = 1{,}200(2) \\implies R_B = 400\\text{ N}$; then $\\sum F_y = 0 \\implies R_A = 1{,}200 - 400 = 800\\text{ N}$."
            },
            {
              "label": "Static Friction, Kinetic Friction & Angle of Repose",
              "eq": "\\begin{aligned} f_s &\\le \\mu_s N, \\quad f_k = \\mu_k N \\\\ \\tan\\phi &= \\mu_s \\end{aligned}",
              "vars": [
                [
                  "$f_s, f_k$",
                  "static friction (stationary object; self-adjusts up to $\\mu_s N$) and kinetic/sliding friction (moving object)"
                ],
                [
                  "$\\mu_s, \\mu_k$",
                  "coefficients of static and kinetic friction (always **$\\mu_s > \\mu_k$**, independent of contact area!)"
                ],
                [
                  "$N$",
                  "normal force perpendicular to the contact surface (on an incline $\\theta$ with no extra tilt force, $N = mg\\cos\\theta$)"
                ],
                [
                  "$\\phi$",
                  "angle of friction = **angle of repose** (steepest ramp tilt before a resting block starts slipping)"
                ]
              ],
              "steps": [
                "Find normal force $N$ FIRST from $\\sum F_\\perp = 0$ (watch out if an angled push presses DOWN into the floor, increasing $N$!).",
                "Compute the **maximum possible static grip** $f_{s,\\max} = \\mu_s N$.",
                "Compare your applied push $P$ to $f_{s,\\max}$: if $P \\le f_{s,\\max}$, the block does **NOT** move and actual friction equals **$P$** (NOT $\\mu_s N$!); if $P > f_{s,\\max}$, it slides using $\\mu_k N$!"
              ],
              "variations": [
                "**Ramp sliding test:** A resting block slips down a ramp of angle $\\theta$ ONLY if $\\tan\\theta > \\mu_s$ (e.g., $\\tan 30^\\circ = 0.577 > 0.50 \\implies$ it slides!).",
                "**Pushing vs. Pulling at angle $\\theta$:** Pulling upward reduces $N$ (easier to move!); pushing downward increases $N$ (harder to move!).",
                "**Sliding down a ramp at constant speed:** $\\mu_k = \\tan\\theta$ directly."
              ],
              "example": "A $100\\text{ kg}$ crate ($\\mu_s = 0.4$) sits on a flat floor: max static friction is $f_{s,\\max} = 0.4(100)(9.81) = 392.4\\text{ N}$. If you push sideways with only $250\\text{ N}$, the crate stays still and actual static friction is **`250 N`** (NOT $392.4\\text{ N}$!).",
              "trap": "Classic Excel Mech1 Q8/Q26 trap: plugging $f_s = \\mu_s N$ automatically when the block is NOT about to slip! Always test $P$ against $\\mu_s N$ first.",
              "problem": "**Decision Pair (Static Equilibrium vs. Impending Motion):** A **$100\\text{ kg}$** crate ($\\mu_s = 0.40$) rests on a flat floor and is pushed sideways with **$250\\text{ N}$**. What is the actual friction force acting on the crate?",
              "answer": "**$250\\text{ N}$** (NOT $392.4\\text{ N}$!).",
              "walkthrough": "Check max static limit first: $f_{s,\\max} = 0.40(100)(9.81) = 392.4\\text{ N}$. Since $250\\text{ N} < 392.4\\text{ N}$, the crate stays at rest and friction simply matches the applied $250\\text{ N}$."
            },
            {
              "label": "Belt & Capstan Friction",
              "eq": "\\frac{T_1}{T_2} = e^{\\mu \\theta}",
              "vars": [
                [
                  "$T_1$",
                  "**tight-side** (larger) tension force in the belt or rope (N or lb)"
                ],
                [
                  "$T_2$",
                  "**slack-side** (smaller) tension force in the belt or rope"
                ],
                [
                  "$\\mu$",
                  "coefficient of friction between belt/rope and drum/peg"
                ],
                [
                  "$\\theta$",
                  "angle of contact wrap in **RADIANS** ($1\\text{ full turn} = 2\\pi\\text{ rad}$; $180^\\circ = \\pi\\text{ rad}$!)"
                ]
              ],
              "steps": [
                "Convert the wrap angle (degrees or number of turns) into **RADIANS** ($\\text{turns} \\times 2\\pi$, or $\\text{deg} \\times \\pi / 180$).",
                "Compute the exponential factor $e^{\\mu \\theta}$ (note: drum radius $R$ cancels out completely!).",
                "Put the **LARGER** tension on top ($T_1$): to keep a weight $W$ from **falling**, $W$ is $T_1$ ($P_{\\min} = W / e^{\\mu\\theta}$); to **pull $W$ UP**, $P$ is $T_1$ ($P_{\\max} = W e^{\\mu\\theta}$)."
              ],
              "variations": [
                "**Full holding range (Excel Mech1 Q7):** A rope wrapped around a peg holds weight $W$ at rest for any pull $P$ inside $\\dfrac{W}{e^{\\mu\\theta}} \\le P \\le W e^{\\mu\\theta}$.",
                "**Belt-drive power transmission:** Net torque is $(T_1 - T_2) R$ and transmitted power is $P = (T_1 - T_2) v_{\\text{belt}}$.",
                "**Exponential growth magic:** Even a modest $\\mu = 0.2$ wrapped $1.5$ turns ($3\\pi\\text{ rad}$) multiplies holding force by $6.59\\times$!"
              ],
              "example": "A rope wraps $1.5$ full turns ($\\theta = 1.5 \\times 2\\pi = 3\\pi\\text{ rad}$) around a peg ($\\mu_s = 0.20$): $e^{0.20 \\times 3\\pi} =$ **`6.59`**, so weight $W$ stays at rest for **`0.152 W ≤ P ≤ 6.59 W`**.",
              "trap": "NEVER plug degrees (like $180$ or $540$) into $e^{\\mu\\theta}$! Entering $e^{0.2 \\times 540}$ overflows your calculator—ALWAYS convert $\\theta$ to **radians**.",
              "problem": "A rope wraps **$1.5$ full turns** ($\\theta = 3\\pi\\text{ rad}$) around a fixed post ($\\mu_s = 0.20$). Find the holding ratio $e^{\\mu\\theta}$ and the safe pull range $P$ to keep weight $W$ stationary.",
              "answer": "Ratio **$6.59$**; safe range **$0.152\\,W \\le P \\le 6.59\\,W$**.",
              "walkthrough": "$e^{0.20(3\\pi)} = e^{1.885} = 6.59$; pull can be as small as $W/6.59 = 0.152\\,W$ to prevent lowering, or up to $6.59\\,W$ before lifting."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Centroids, Area Moment of Inertia & Parallel-Axis Theorem",
          "body": "The **centroid** is the exact geometric balancing point of a shape. The **moment of inertia ($I$)** (second moment of area) measures how far a beam's cross-sectional material sits from the bending axis—the farther out the material, the stiffer the beam (that is why I-beams put wide flanges far from the center!).",
          "formulas": [
            {
              "label": "Centroids & Center of Mass of Composite Shapes",
              "eq": "\\bar{x} = \\frac{\\sum A_i x_i}{\\sum A_i}, \\quad \\bar{y} = \\frac{\\sum A_i y_i}{\\sum A_i}",
              "vars": [
                [
                  "$\\bar{x}, \\bar{y}$",
                  "coordinates of the composite shape's centroid from your chosen reference origin"
                ],
                [
                  "$A_i$",
                  "area of piece $i$ (use **NEGATIVE** area for cut-out holes!)"
                ],
                [
                  "$x_i, y_i$",
                  "centroid coordinates of individual piece $i$ measured from the SAME origin"
                ]
              ],
              "steps": [
                "Break complex L-shapes, T-beams, or plates with holes into simple rectangles, triangles, and circles.",
                "List each piece's $A_i$ and $(x_i, y_i)$ from ONE fixed origin—give any **cut-out hole** a **negative** area $-A_i$.",
                "Compute the weighted average $\\sum A_i x_i / \\sum A_i$ (for discrete point masses, replace $A_i$ with $m_i$!)."
              ],
              "variations": [
                "**Right triangle:** Centroid sits **$b/3$** and **$h/3$** from the $90^\\circ$ corner.",
                "**Semicircle (radius $r$):** Centroid sits **$\\dfrac{4r}{3\\pi}$** (`0.4244 r`) above the flat diameter.",
                "**Trapezoid (parallel bases $b_1$ bottom, $b_2$ top, height $h$):** $\\bar{y} = \\dfrac{h}{3}\\left(\\dfrac{b_1 + 2 b_2}{b_1 + b_2}\\right)$ measured from base $b_1$!"
              ],
              "example": "A trapezoid has longer base $b_1 = 4\\text{ m}$, top base $b_2 = 2\\text{ m}$, and height $h = 3\\text{ m}$: measured from the longer base, $\\bar{y} = \\tfrac{3}{3}\\cdot\\dfrac{4 + 2(2)}{4 + 2} = \\dfrac{8}{6} =$ **`1.33 m`**.",
              "problem": "Find the vertical centroid height $\\bar{y}$ (measured from the longer base) of a trapezoid with bottom base **$b_1 = 4\\text{ m}$**, top base **$b_2 = 2\\text{ m}$**, and height **$h = 3\\text{ m}$**.",
              "answer": "**$1.33\\text{ m}$**.",
              "walkthrough": "$\\bar{y} = \\frac{h}{3}\\cdot\\frac{b_1 + 2b_2}{b_1 + b_2} = \\frac{3}{3}\\cdot\\frac{4 + 4}{6} = 8/6 = 1.33\\text{ m}$."
            },
            {
              "label": "Area Moment of Inertia of Basic Cross-Sections",
              "eq": "\\begin{aligned} I_{\\text{rect}} &= \\frac{b h^3}{12}, \\quad I_{\\text{tri}} = \\frac{b h^3}{36} \\\\ I_{\\text{circ}} &= \\frac{\\pi r^4}{4} = \\frac{\\pi D^4}{64} \\end{aligned}",
              "vars": [
                [
                  "$I$",
                  "centroidal area moment of inertia ($\\text{m}^4$, $\\text{mm}^4$, or $\\text{cm}^4$)—always about the shape's OWN centroid"
                ],
                [
                  "$b$",
                  "width **PARALLEL** to the bending axis"
                ],
                [
                  "$h$",
                  "height **PERPENDICULAR** to the bending axis (gets **CUBED**!)"
                ],
                [
                  "$r, D$",
                  "radius and diameter of a solid circular cross-section (4th power!)"
                ]
              ],
              "steps": [
                "Identify which axis the beam bends about—whichever side stands **perpendicular** to that axis is the one that gets **CUBED** ($h^3$)!",
                "Pick the matching centroidal formula: `/12` for rectangle, `/36` for triangle, `/64` (diameter) for circle.",
                "For a hollow circle or symmetric I-beam, subtract the cut-out inertia directly: $I = I_{\\text{outer}} - I_{\\text{inner}}$."
              ],
              "variations": [
                "**About the BASE instead of centroid:** Rectangle base $I_b = \\dfrac{b h^3}{3}$; Triangle base $I_b = \\dfrac{b h^3}{12}$.",
                "**Polar moment of inertia ($J$):** $J = I_x + I_y$ (for a solid circle, $J = \\dfrac{\\pi r^4}{2} = \\dfrac{\\pi D^4}{32}$, used in shaft torsion!).",
                "**Radius of gyration ($r_g$):** $r_g = \\sqrt{I / A}$ (used to calculate column slenderness!)."
              ],
              "example": "A $b = 6\\text{ cm}$ wide by $h = 10\\text{ cm}$ tall rectangle has $I_x = 6(10^3)/12 =$ **`500 cm⁴`**. A $D = 10\\text{ cm}$ solid circle has $I = \\pi(10^4)/64 =$ **`490.87 cm⁴`**.",
              "trap": "Never mix up $b$ and $h$! Turning a $2\\times 10$ plank flat instead of upright slashes its bending stiffness by $(10/2)^2 = 25\\times$.",
              "problem": "Compute the centroidal moment of inertia $I_x$ of a **$6\\text{ cm} \\times 10\\text{ cm}$** vertical rectangle, and compare it with a **$D = 10\\text{ cm}$** solid circular section.",
              "answer": "Rectangle: **$500\\text{ cm}^4$**; Circle: **$490.9\\text{ cm}^4$**.",
              "walkthrough": "Rectangle: $I_x = bh^3/12 = 6(10^3)/12 = 500\\text{ cm}^4$. Circle: $I = \\pi D^4/64 = \\pi(10^4)/64 = 490.87\\text{ cm}^4$."
            },
            {
              "label": "Parallel-Axis Theorem (Transfer Formula)",
              "eq": "I = I_c + A d^2",
              "vars": [
                [
                  "$I$",
                  "moment of inertia about ANY new axis parallel to the centroidal axis ($\\text{cm}^4$ or $\\text{m}^4$)"
                ],
                [
                  "$I_c$",
                  "moment of inertia specifically through the shape's **OWN CENTROID** (MUST start at centroid!)"
                ],
                [
                  "$A$",
                  "area of the shape ($\\text{cm}^2$ or $\\text{m}^2$)"
                ],
                [
                  "$d$",
                  "perpendicular distance between the centroidal axis and the new parallel axis"
                ]
              ],
              "steps": [
                "Find the shape's centroidal moment of inertia $I_c$ first (NEVER start from a non-centroidal axis!).",
                "Measure distance $d = |y_{\\text{new}} - y_c|$ from the shape's centroid to the target parallel axis.",
                "Add $A d^2$ (note: moving away from the centroid ALWAYS **increases** $I$; $I_c$ is the minimum possible!)."
              ],
              "variations": [
                "**Composite T-beam or I-beam:** First locate the composite neutral axis $\\bar{y}$, then sum $I_{\\text{tot}} = \\sum (I_{c,i} + A_i d_i^2)$ where $d_i = |y_i - \\bar{y}|$.",
                "**Mass moment of inertia (Dynamics):** Exact same transfer formula works for 3D rigid bodies: $I_{\\text{mass}} = I_G + m d^2$!",
                "**Checking rectangle base formula:** $I_{\\text{base}} = \\tfrac{1}{12}bh^3 + (bh)(h/2)^2 = \\tfrac{1}{3}bh^3$."
              ],
              "example": "Shifting the $6\\text{ cm} \\times 10\\text{ cm}$ rectangle ($I_c = 500\\text{ cm}^4$, $A = 60\\text{ cm}^2$) by $d = 5\\text{ cm}$ down to its base gives $I_{\\text{base}} = 500 + 60(5^2) =$ **`2,000 cm⁴`**.",
              "trap": "You can NEVER jump directly between two non-centroidal axes with $I_2 = I_1 + Ad^2$! Always go through the centroid $I_c$ first.",
              "problem": "Shift the **$6\\text{ cm} \\times 10\\text{ cm}$** rectangle ($I_c = 500\\text{ cm}^4$, $A = 60\\text{ cm}^2$) by **$d = 5\\text{ cm}$** down to its base edge. Find $I_{\\text{base}}$.",
              "answer": "**$2{,}000\\text{ cm}^4$**.",
              "walkthrough": "$I_{\\text{base}} = I_c + Ad^2 = 500 + 60(5^2) = 500 + 1{,}500 = 2{,}000\\text{ cm}^4$ (matches $bh^3/3$!)."
            }
          ]
        }
      ]
    },
    {
      "id": "dynamics-core",
      "heading": "2. Engineering Dynamics: Motion, Projectiles, Curves, Forces, Energy, Impact & Rotation",
      "lead": "Kinematics describes **how** things move (position, speed, acceleration); Kinetics connects that motion to the **forces and torques** causing it.",
      "blocks": [
        {
          "type": "concept",
          "title": "Rectilinear, Projectile & Curvilinear Motion (Kinematics)",
          "body": "Motion in a straight line uses three constant-acceleration formulas (or derivatives when $x(t)$ is a polynomial). Projectiles simply combine **constant horizontal speed** ($a_x = 0$) with **vertical free fall** ($a_y = -g$). Moving around a bend always creates an inward **centripetal acceleration** $v^2/r$, even when your speedometer stays fixed!",
          "formulas": [
            {
              "label": "Rectilinear Kinematics (Constant & Variable Acceleration)",
              "eq": "\\begin{aligned} v &= v_0 + a t, \\quad s = v_0 t + \\tfrac{1}{2}a t^2 \\\\ v^2 &= v_0^2 + 2 a s \\end{aligned}",
              "vars": [
                [
                  "$v_0, v$",
                  "initial and final velocities (m/s; convert km/h $\\div 3.6 = \\text{m/s}$!)"
                ],
                [
                  "$a$",
                  "constant acceleration ($\\text{m/s}^2$; free fall $g = 9.81\\text{ m/s}^2 = 32.2\\text{ ft/s}^2$)"
                ],
                [
                  "$s, t$",
                  "net displacement (m) and elapsed time (s)"
                ]
              ],
              "steps": [
                "Check if acceleration is **constant**—if given $x(t)$ or $v(t)$ as a polynomial (e.g., $x = 4t^2 - 6t - 40$), use calculus: $v = dx/dt$, $a = dv/dt = v\\,dv/dx$!",
                "List your 3 knowns and 1 unknown among $(v_0, v, a, s, t)$ and pick the formula missing the unused variable.",
                "Keep signs strictly consistent (`+` up or right, `-` down or left)."
              ],
              "variations": [
                "**Average-velocity shortcut (no $a$ needed):** $s = \\dfrac{v_0 + v}{2}\\,t$ (super fast when $v_0, v, t$ are given—like Excel Mech2 Q4!).",
                "**Displacement vs. Distance:** Throw a rock $10\\text{ m}$ up from a $30\\text{ m}$ cliff to the base below: total distance $= 50\\text{ m}$, but net **displacement** $= 30\\text{ m}$ downward (Excel Mech2 Q3!).",
                "**Motion graphs:** Slope of $x$–$t$ = velocity; slope of $v$–$t$ = acceleration; area under $v$–$t$ = displacement."
              ],
              "example": "A car at $v_0 = 10\\text{ m/s}$ accelerates uniformly at $a = 2\\text{ m/s}^2$ for $t = 4\\text{ s}$: final speed $v = 10 + 2(4) =$ **`18 m/s`** and distance $s = 10(4) + \\tfrac{1}{2}(2)(4^2) =$ **`56 m`**.",
              "problem": "A vehicle moving at **$10\\text{ m/s}$** accelerates uniformly at **$2.0\\text{ m/s}^2$** for **$4.0\\text{ s}$**. Find final speed $v$ and distance $s$.",
              "answer": "**$v = 18\\text{ m/s}$** and **$s = 56\\text{ m}$**.",
              "walkthrough": "$v = 10 + 2(4) = 18\\text{ m/s}$; $s = 10(4) + \\tfrac{1}{2}(2)(4^2) = 40 + 16 = 56\\text{ m}$."
            },
            {
              "label": "Projectile Motion (Parabolic Trajectory)",
              "eq": "\\begin{aligned} T &= \\frac{2 v_0 \\sin\\theta}{g}, \\quad H = \\frac{v_0^2 \\sin^2\\theta}{2g} \\\\ R &= \\frac{v_0^2 \\sin(2\\theta)}{g} \\end{aligned}",
              "vars": [
                [
                  "$v_0, \\theta$",
                  "launch speed (m/s) and launch angle above horizontal"
                ],
                [
                  "$T, H, R$",
                  "total flight time (s), max height (m), and horizontal range (m) on **level ground**"
                ],
                [
                  "$v_x, v_y$",
                  "horizontal velocity $v_0\\cos\\theta$ (stays **CONSTANT**!) and vertical velocity $v_0\\sin\\theta - gt$"
                ]
              ],
              "steps": [
                "Split initial speed immediately into $v_{x0} = v_0\\cos\\theta$ (never changes!) and $v_{y0} = v_0\\sin\\theta$.",
                "If launching and landing at the **SAME elevation**, use the fast level-ground formulas for $T, H, R$.",
                "If launching off a **cliff or bridge** (different heights!), NEVER use $R$ or $T$ shortcuts—use $x = (v_0\\cos\\theta) t$ and $y = (v_0\\sin\\theta) t - \\tfrac{1}{2}g t^2$ instead!"
              ],
              "variations": [
                "**Maximum range angle:** On flat ground with no air drag, $\\theta = 45^\\circ$ maximizes range $R_{\\max} = v_0^2/g$; complementary angles (like $30^\\circ$ and $60^\\circ$) give the **exact same range**!",
                "**Horizontal throw off a bridge ($v_{y0} = 0$):** Fall time depends ONLY on height ($t = \\sqrt{2h/g}$), and impact total speed is $v = \\sqrt{v_x^2 + (gt)^2}$ (Excel Mech2 Q19: $30$ & $40 \\to 50\\text{ m/s}$!).",
                "**Path equation (no $t$):** $y = x\\tan\\theta - \\dfrac{g x^2}{2 v_0^2 \\cos^2\\theta}$."
              ],
              "example": "A projectile launches on level ground at $v_0 = 40\\text{ m/s}$ and $\\theta = 30^\\circ$ ($g = 9.81\\text{ m/s}^2$): flight time $T =$ **`4.08 s`**, peak height $H =$ **`20.39 m`**, and range $R =$ **`141.25 m`**.",
              "trap": "At the top peak of a parabolic trajectory, $v_y = 0$, NOT total speed ($v = v_0\\cos\\theta$)! And acceleration is STILL **$g$ downward**, NEVER zero!",
              "problem": "A projectile launches over level ground at **$v_0 = 40\\text{ m/s}$** and **$\\theta = 30^\\circ$** ($g = 9.81\\text{ m/s}^2$). Find flight time $T$, peak height $H$, and range $R$.",
              "answer": "**$T = 4.08\\text{ s}$**, **$H = 20.4\\text{ m}$**, **$R = 141.3\\text{ m}$**.",
              "walkthrough": "$T = 2(40)\\sin 30^\\circ / 9.81 = 4.08\\text{ s}$; $H = (20)^2/(2\\times 9.81) = 20.39\\text{ m}$; $R = 40^2\\sin 60^\\circ / 9.81 = 141.25\\text{ m}$."
            },
            {
              "label": "Curvilinear Motion, Centripetal Acceleration & Banked Curves",
              "eq": "\\begin{aligned} a_n &= \\frac{v^2}{r} = r\\omega^2, \\quad a = \\sqrt{a_t^2 + a_n^2} \\\\ \\tan\\theta &= \\frac{v^2}{g r} \\end{aligned}",
              "vars": [
                [
                  "$a_n$",
                  "normal (centripetal) acceleration pointing straight toward the center of curvature ($\\text{m/s}^2$)"
                ],
                [
                  "$a_t$",
                  "tangential acceleration ($dv/dt = r\\alpha$, changes speed along the path; `0` if constant speed)"
                ],
                [
                  "$v, r$",
                  "linear speed (m/s; remember km/h $\\div 3.6$!) and curve radius (m)"
                ],
                [
                  "$\\theta$",
                  "ideal frictionless banking angle for a highway curve or banking airplane"
                ]
              ],
              "steps": [
                "Convert speed to consistent units (m/s with $r$ in m, or ft/s with $r$ in ft and $g = 32.2\\text{ ft/s}^2$).",
                "Compute inward centripetal acceleration $a_n = v^2 / r$ and required inward force $F_c = m v^2 / r$.",
                "For an **ideal banked turn** (no friction / no aircraft sideslip), use $\\tan\\theta = v^2 / (g r)$; for a **flat unbanked road**, max safe speed is $v_{\\max} = \\sqrt{\\mu_s g r}$."
              ],
              "variations": [
                "**Flat (unbanked) road max speed (Excel Mech2 Q47):** Friction supplies centripetal force $\\mu_s mg = mv^2/r \\implies v_{\\max} = \\sqrt{\\mu_s g r}$ (independent of car mass!).",
                "**Whirling string in horizontal circle:** Max speed before snapping tension $T_{\\max}$ is $v_{\\max} = \\sqrt{T_{\\max} r / m}$.",
                "**Changing speed on a curve:** Total acceleration magnitude combines both perpendicular pieces: $a = \\sqrt{a_t^2 + a_n^2}$."
              ],
              "example": "A vehicle rounds a $r = 60\\text{ m}$ curve at $v = 20\\text{ m/s}$: inward acceleration is $a_n = 20^2 / 60 =$ **`6.67 m/s²`**, and the ideal friction-free bank angle is $\\theta = \\arctan(400 / (9.81 \\times 60)) =$ **`34.20°`**.",
              "problem": "A car rounds a **$r = 60\\text{ m}$** curve at **$v = 20\\text{ m/s}$**. Compute inward normal acceleration $a_n$ and the ideal frictionless banking angle $\\theta$.",
              "answer": "**$a_n = 6.67\\text{ m/s}^2$** and **$\\theta = 34.2^\\circ$**.",
              "walkthrough": "$a_n = v^2/r = 400/60 = 6.67\\text{ m/s}^2$; $\\tan\\theta = v^2/(gr) = 6.67/9.81 \\implies \\theta = 34.20^\\circ$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Kinetics: Newton/D'Alembert, Work–Energy, Impulse–Restitution & Rotation",
          "body": "Pick the fastest Kinetics tool for what the question gives you: **Forces + Acceleration** $\\to$ Newton/D'Alembert; **Forces + Distance + Speed** $\\to$ Work–Energy; **Forces + Time / Collisions** $\\to$ Impulse–Momentum & Restitution; **Spinning flywheels/motors** $\\to$ Rotational Kinetics.",
          "formulas": [
            {
              "label": "Newton's Second Law & D'Alembert's Principle",
              "eq": "\\sum F = m a \\iff \\sum F - m a = 0",
              "vars": [
                [
                  "$\\sum F$",
                  "net unbalanced force along the acceleration direction (N)"
                ],
                [
                  "$m$",
                  "mass of the accelerating body (kg; in US units, $m = W / g$ in slugs!)"
                ],
                [
                  "$a$",
                  "linear acceleration in the same direction as $\\sum F$ ($\\text{m/s}^2$)"
                ],
                [
                  "$-m a$",
                  "**D'Alembert reversed effective (inertia) force** added opposite to $\\vec{a}$ to treat dynamics like a Statics equilibrium problem!"
                ]
              ],
              "steps": [
                "Draw the FBD with every real contact/gravity force (and optionally the dashed inertia arrow $ma$ pointing opposite $\\vec{a}$).",
                "Sum forces along the motion axis ($\\sum F = m a$) and perpendicular to it ($\\sum F_\\perp = 0$).",
                "If moving across a rough surface, remember to use kinetic friction $f_k = \\mu_k N$ opposing the velocity."
              ],
              "variations": [
                "**Smooth incline ($\\\\mu = 0$):** Acceleration straight down the slope is simply $a = g\\sin\\theta$ (independent of mass!).",
                "**Rough incline sliding down:** $a = g(\\sin\\theta - \\mu_k \\cos\\theta)$.",
                "**Newton's 2nd Law in momentum form (Excel Mech1 Q17):** 'Rate of change of momentum is directly proportional to the impressed force' ($F = dp/dt$ — **Law of Acceleration**)."
              ],
              "example": "A $20\\text{ kg}$ crate sliding on a floor ($\\mu_k = 0.30$) is pulled horizontally by $90\\text{ N}$: kinetic friction is $f_k = 0.30(20)(9.81) = 58.86\\text{ N}$, so $a = (90 - 58.86)/20 =$ **`1.56 m/s²`**.",
              "problem": "A **$20\\text{ kg}$** crate slides on a floor ($\\mu_k = 0.30$) under a **$90\\text{ N}$** horizontal pull. Compute its acceleration $a$.",
              "answer": "**$1.56\\text{ m/s}^2$**.",
              "walkthrough": "Kinetic friction $f_k = 0.30(20)(9.81) = 58.86\\text{ N}$; $a = (90 - 58.86)/20 = 1.56\\text{ m/s}^2$."
            },
            {
              "label": "Work–Energy Theorem & Conservation of Mechanical Energy",
              "eq": "\\begin{aligned} W_{\\text{net}} &= \\Delta KE = \\tfrac{1}{2}m(v_2^2 - v_1^2) \\\\ KE_1 + PE_1 &= KE_2 + PE_2 \\end{aligned}",
              "vars": [
                [
                  "$W_{\\text{net}}$",
                  "total work done by ALL forces along the path ($W = F s \\cos\\theta$, in Joules)"
                ],
                [
                  "$KE$",
                  "kinetic energy $\\tfrac{1}{2} m v^2$ (for rolling/spinning bodies, add rotational $\\tfrac{1}{2}I\\omega^2$!)"
                ],
                [
                  "$PE$",
                  "potential energy: gravitational $m g h$ plus elastic spring $\\tfrac{1}{2} k x^2$"
                ]
              ],
              "steps": [
                "Ask: are there any friction/drag losses? If **NO** (smooth track, pendulum, ideal spring), set $KE_1 + PE_1 = KE_2 + PE_2$ directly!",
                "If friction or an outside push IS present, use $KE_1 + PE_1 + W_{\\text{other}} - f_k s = KE_2 + PE_2$.",
                "For lifting a distributed object (like a hanging chain onto a table!), lift its **center of gravity** by $\\Delta h_{\\text{cg}}$: $W = m_{\\text{hanging}} g (\\tfrac{1}{2} L_{\\text{hanging}})$!"
              ],
              "variations": [
                "**Hanging chain shortcut (Excel Mech1 Q15):** Only the hanging fraction needs lifting, and its midpoint rises half its hanging length ($W = m_{\\text{hang}} g (L_{\\text{hang}}/2)$).",
                "**Frictionless slide down any curved ramp:** Mass cancels out, giving $v = \\sqrt{2 g h}$ regardless of ramp curvature!",
                "**Power:** Instantaneous mechanical power is $P = F v$ (force times speed along motion)."
              ],
              "example": "A $5\\text{ kg}$ block released from rest slides down a smooth curved ramp dropping $h = 5.0\\text{ m}$ vertically: $mgh = \\tfrac{1}{2}mv^2 \\implies v = \\sqrt{2(9.81)(5.0)} =$ **`9.90 m/s`**.",
              "problem": "A **$5.0\\text{ kg}$** block starts from rest and slides down a frictionless curved ramp dropping **$h = 5.0\\text{ m}$** vertically. Find its bottom speed $v$.",
              "answer": "**$9.90\\text{ m/s}$**.",
              "walkthrough": "$mgh = \\tfrac{1}{2}mv^2 \\implies v = \\sqrt{2gh} = \\sqrt{2(9.81)(5.0)} = 9.90\\text{ m/s}$ (independent of mass or curve shape!)."
            },
            {
              "label": "Impulse–Momentum & Conservation of Momentum",
              "eq": "\\begin{aligned} J &= F_{\\text{avg}} \\Delta t = m(v_2 - v_1) \\\\ m_1 v_{1i} + m_2 v_{2i} &= m_1 v_{1f} + m_2 v_{2f} \\end{aligned}",
              "vars": [
                [
                  "$J$",
                  "linear impulse ($\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$, vector!)"
                ],
                [
                  "$F_{\\text{avg}}, \\Delta t$",
                  "average impact force (N) and collision contact duration (s)"
                ],
                [
                  "$v_1, v_2$",
                  "signed velocities BEFORE and AFTER impact (watch `+` vs. `-` rebound sign!)"
                ]
              ],
              "steps": [
                "Pick ONE positive direction (`+` right) and stick a minus sign on any velocity moving the opposite way!",
                "For single-object impact against a wall or bat, compute $J = m(v_2 - v_1)$ and divide by $\\Delta t$ for average force.",
                "For two colliding bodies with no external impulse, conserve total momentum: $m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}$."
              ],
              "variations": [
                "**Rebound sign trap:** A ball bouncing straight back flips sign ($v_2 = -15$, $v_1 = +20$), so $\\Delta v = -15 - 20 = -35\\text{ m/s}$ (magnitudes **ADD**, not subtract!).",
                "**Sticking (perfectly inelastic) collision:** Both masses share one final speed $v_f = (m_1 v_{1i} + m_2 v_{2i}) / (m_1 + m_2)$, and kinetic energy is LOST to heat/deformation.",
                "**Recoil / Explosion from rest:** Initial momentum $= 0$, so $m_1 v_1 + m_2 v_2 = 0$."
              ],
              "example": "A $0.5\\text{ kg}$ ball flying at $+20\\text{ m/s}$ hits a wall and rebounds at $-15\\text{ m/s}$ during $\\Delta t = 0.01\\text{ s}$: $J = 0.5(-15 - 20) =$ **`-17.5 N·s`**, giving average wall force $17.5 / 0.01 =$ **`1,750 N`**.",
              "trap": "Never forget the minus sign on a bouncing velocity! Subtracting $20 - 15 = 5$ instead of $-15 - 20 = -35$ misses the true impact force by $7\\times$!",
              "problem": "A **$0.50\\text{ kg}$** ball traveling at **$+20\\text{ m/s}$** strikes a wall and rebounds at **$-15\\text{ m/s}$** during **$\\Delta t = 0.01\\text{ s}$**. Compute impulse $J$ and average impact force.",
              "answer": "**$J = -17.5\\text{ N}\\cdot\\text{s}$**; average force **$1{,}750\\text{ N}$**.",
              "walkthrough": "Watch direction signs! $\\Delta v = -15 - 20 = -35\\text{ m/s} \\implies J = 0.50(-35) = -17.5\\text{ N}\\cdot\\text{s}$; $F_{\\text{avg}} = 17.5/0.01 = 1{,}750\\text{ N}$."
            },
            {
              "label": "Coefficient of Restitution ($e$) — Impact & Bouncing",
              "eq": "\\begin{aligned} e &= \\frac{v_{2f} - v_{1f}}{v_{1i} - v_{2i}} \\\\ h_n &= e^{2n} h_0 \\end{aligned}",
              "vars": [
                [
                  "$e$",
                  "coefficient of restitution (`0` = sticks together/plastic, `1` = perfectly elastic bounce; always $0 \\le e \\le 1$)"
                ],
                [
                  "$v_{2f} - v_{1f}$",
                  "relative speed of **separation** right after impact"
                ],
                [
                  "$v_{1i} - v_{2i}$",
                  "relative speed of **approach** right before impact"
                ],
                [
                  "$h_0, h_n$",
                  "drop height and rebound height after the $n$-th bounce off a fixed floor"
                ]
              ],
              "steps": [
                "Set up TWO equations for 1D two-body collisions: (1) Momentum conservation, and (2) $v_{2f} - v_{1f} = e(v_{1i} - v_{2i})$.",
                "Keep signs strictly consistent for every velocity (right = `+`, left = `-`).",
                "For a ball dropped onto a stationary floor, jump straight to $e = \\sqrt{h_1 / h_0}$ and $h_n = e^{2n} h_0$!"
              ],
              "variations": [
                "**Perfectly elastic ($e = 1$):** Kinetic energy is conserved; equal masses in a head-on hit simply **swap velocities**!",
                "**Perfectly inelastic / plastic ($e = 0$):** Separation speed $= 0$ (objects stick together).",
                "**Total distance traveled by bouncing ball:** $D_{\\text{tot}} = h_0\\left(\\dfrac{1 + e^2}{1 - e^2}\\right)$ (geometric series shortcut!)."
              ],
              "example": "A rubber ball ($e = 0.80$) is dropped from $h_0 = 4.0\\text{ m}$ onto a concrete floor: after $n = 2$ bounces, it rebounds to $h_2 = (0.80)^{2(2)}(4.0) = 0.4096 \\times 4.0 =$ **`1.64 m`**.",
              "problem": "A rubber ball ($e = 0.80$) drops from **$h_0 = 4.0\\text{ m}$** onto concrete. What height does it reach after its **2nd bounce** ($h_2$)?",
              "answer": "**$1.64\\text{ m}$**.",
              "walkthrough": "Each bounce multiplies height by $e^2$, so after $n=2$ bounces $h_2 = e^{2n} h_0 = (0.80)^4(4.0) = 1.64\\text{ m}$."
            },
            {
              "label": "Rotational Kinematics & Kinetics (Torque & Power)",
              "eq": "\\begin{aligned} \\omega &= \\omega_0 + \\alpha t, \\quad v = r\\omega \\\\ \\tau &= I \\alpha, \\quad P = \\tau \\omega \\end{aligned}",
              "vars": [
                [
                  "$\\omega, \\alpha$",
                  "angular speed ($\\text{rad/s}$; convert $\\text{RPM} \\times \\tfrac{2\\pi}{60}$!) and angular acceleration ($\\text{rad/s}^2$)"
                ],
                [
                  "$v, r$",
                  "rim linear speed (m/s) and wheel radius (m); tangential rim acceleration is $a_t = r\\alpha$"
                ],
                [
                  "$\\tau, I$",
                  "net applied torque ($\\text{N}\\cdot\\text{m}$) and mass moment of inertia ($\\text{kg}\\cdot\\text{m}^2$; solid disk $I = \\tfrac{1}{2}mR^2$, hoop $mR^2$, solid sphere $\\tfrac{2}{5}mR^2$)"
                ],
                [
                  "$P$",
                  "rotational mechanical power (Watts = $\\text{N}\\cdot\\text{m/s}$)"
                ]
              ],
              "steps": [
                "Convert ALL speeds in **RPM** or revolutions into **radians** first ($\\omega = 2\\pi N / 60$, $\\theta = 2\\pi \\times \\text{revs}$).",
                "Use the exact rotational twins of straight-line kinematics: $\\theta = \\omega_0 t + \\tfrac{1}{2}\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$, and $\\theta = \\tfrac{\\omega_0 + \\omega}{2} t$.",
                "Apply $\\tau = I \\alpha$ for torque, $KE_{\\text{rot}} = \\tfrac{1}{2} I \\omega^2$ for spin energy, and $P = \\tau \\omega$ for power."
              ],
              "variations": [
                "**Solid cone about vertical symmetry axis (Excel Mech1 Q5):** $I = \\dfrac{3}{10} m R^2$ (for $m=10, R=2 \\implies I = 12$!).",
                "**Uniform slender rod of length $L$:** About center $I_c = \\tfrac{1}{12} m L^2$; about one end $I_{\\text{end}} = \\tfrac{1}{3} m L^2$.",
                "**Rolling without slipping:** Total $KE = \\tfrac{1}{2} m v^2 + \\tfrac{1}{2} I \\omega^2$ with $v = R\\omega$ (solid cylinder beats hollow hoop down a ramp because it has smaller $I$!)."
              ],
              "example": "A generator rotor ($I = 4.0\\text{ kg}\\cdot\\text{m}^2$) spins up from rest to $\\omega = 10\\text{ rad/s}$ in $t = 5\\text{ s}$: $\\alpha = 10/5 =$ **`2.0 rad/s²`**, torque $\\tau = 4(2) =$ **`8.0 N·m`**, and peak power $P = 8(10) =$ **`80 W`**.",
              "problem": "A generator rotor ($I = 4.0\\text{ kg}\\cdot\\text{m}^2$) accelerates uniformly from rest to **$\\omega = 10\\text{ rad/s}$** in **$5.0\\text{ s}$**. Find angular acceleration $\\alpha$, torque $\\tau$, and peak power $P$.",
              "answer": "**$\\alpha = 2.0\\text{ rad/s}^2$**, **$\\tau = 8.0\\text{ N}\\cdot\\text{m}$**, **$P = 80\\text{ W}$**.",
              "walkthrough": "$\\alpha = 10/5 = 2.0\\text{ rad/s}^2$; $\\tau = I\\alpha = 8.0\\text{ N}\\cdot\\text{m}$; $P = \\tau\\omega = 8.0(10) = 80\\text{ W}$."
            }
          ]
        }
      ]
    },
    {
      "id": "strength-axial-pressure",
      "heading": "3. Strength of Materials: Stress, Strain, Thermal Stress, Elastic Constants & Pressure Vessels",
      "lead": "Stress measures how tightly internal forces pack inside a cross-section (force per unit area), while strain measures fractional stretch. Keep track of which area resists tension, shear, or pressure!",
      "blocks": [
        {
          "type": "concept",
          "title": "Simple Stresses, Axial Deformation, Thermal Stress, Elastic Constants & Pressure Vessels",
          "body": "Memorize the golden SI stress shortcut: **$1\\text{ MPa} = 1\\text{ N/mm}^2$**! Plugging forces in **Newtons** and dimensions in **millimeters** gives stresses straight in **MPa** with zero messy powers of $10$.",
          "formulas": [
            {
              "label": "Axial Normal Stress, Direct Shear & Bearing Stress",
              "eq": "\\begin{aligned} \\sigma &= \\frac{P}{A}, \\quad \\tau = \\frac{V}{A_s} \\\\ \\sigma_b &= \\frac{P}{d \\, t} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma$",
                  "axial normal stress—tension (`+`) or compression (`-`), acting **perpendicular** to area $A$ (MPa = $\\text{N/mm}^2$)"
                ],
                [
                  "$\\tau$",
                  "direct shear stress—sliding/slicing force $V$ acting **parallel** to shear area $A_s$ (MPa)"
                ],
                [
                  "$\\sigma_b$",
                  "bearing (crushing) stress where a bolt/pin of diameter $d$ presses against a plate of thickness $t$"
                ],
                [
                  "$\\text{FS}$",
                  "Factor of Safety $= \\sigma_{\\text{ult}} / \\sigma_{\\text{allow}}$ (always $> 1$)"
                ]
              ],
              "steps": [
                "Identify the failure plane carefully: **Axial** pulls straight across $A = \\tfrac{\\pi}{4}d^2$ (or $\\tfrac{\\pi}{4}(D^2 - d^2)$ for hollow tubes); **Punching shear** slices around the hole rim $A_s = \\pi d t$; **Bearing** crushes projected rectangle $A_b = d t$.",
                "Count single vs. double shear on bolted joints: double shear puts **2** cross-sections in parallel ($A_s = 2 \\times \\tfrac{\\pi}{4}d^2$!).",
                "Convert forces to **N** and areas to **$\\text{mm}^2$** so $\\text{N/mm}^2 = \\text{MPa}$ pops out instantly."
              ],
              "variations": [
                "**Punching a circular hole (Excel Str Q25):** Set punch compression force equal to plate shear force: $\\sigma_c \\left(\\tfrac{\\pi}{4}d^2\\right) = \\tau_u (\\pi d t) \\implies d_{\\min} = \\dfrac{4 t \\tau_u}{\\sigma_c}$!",
                "**Hollow column sizing (Excel Str Q8):** $A = \\tfrac{\\pi}{4}(D^2 - d^2) \\ge P / \\sigma_{\\text{allow}}$—solve for inner diameter $d$.",
                "**Allowable design rule:** Whenever TWO limits exist (e.g., max stress AND max elongation), compute required diameter from BOTH and pick the **LARGER** diameter!"
              ],
              "example": "A steel punch rated to $\\sigma_c = 800\\text{ MPa}$ punches a hole through a $t = 10\\text{ mm}$ plate ($\\tau_u = 350\\text{ MPa}$): minimum safe hole diameter is $d_{\\min} = 4(10)(350) / 800 =$ **`17.5 mm`**.",
              "problem": "A steel punch rated to **$\\sigma_c = 800\\text{ MPa}$** punches a hole through a **$t = 10\\text{ mm}$** plate ($\\tau_u = 350\\text{ MPa}$). Find the minimum safe hole diameter $d_{\\min}$.",
              "answer": "**$17.5\\text{ mm}$**.",
              "walkthrough": "Equate punch crushing force ($\\sigma_c \\cdot \\frac{\\pi}{4}d^2$) to plate punching shear ($\\tau_u \\cdot \\pi d t$): $d_{\\min} = 4 t \\tau_u / \\sigma_c = 4(10)(350)/800 = 17.5\\text{ mm}$."
            },
            {
              "label": "Hooke's Law, Axial Deformation & Hanging-Rod Self-Weight",
              "eq": "\\begin{aligned} \\sigma &= E \\varepsilon, \\quad \\delta = \\frac{P L}{A E} \\\\ \\delta_{\\text{self}} &= \\frac{W L}{2 A E} = \\frac{\\rho g L^2}{2 E} \\end{aligned}",
              "vars": [
                [
                  "$E$",
                  "Young's Modulus of Elasticity (same units as stress! Steel $\\approx 200\\text{ GPa} = 200{,}000\\text{ MPa}$)"
                ],
                [
                  "$\\varepsilon$",
                  "axial strain $\\delta / L$ (dimensionless stretch per unit length)"
                ],
                [
                  "$\\delta$",
                  "total axial elongation or shortening (m or mm) under constant axial force $P$"
                ],
                [
                  "$\\delta_{\\text{self}}$",
                  "elongation of a hanging uniform rod under its **own weight** $W = \\rho g A L$ (note the factor **`2`**!)"
                ]
              ],
              "steps": [
                "Keep units locked: use **N, mm, $\\text{mm}^2$, MPa** (gives $\\delta$ in mm!) OR **N, m, $\\text{m}^2$, Pa** (gives $\\delta$ in m!).",
                "For a stepped bar (segments in series), sum elongations: $\\delta_{\\text{tot}} = \\sum \\dfrac{P_i L_i}{A_i E_i}$.",
                "If a vertical hanging rod also stretches under its own weight, **ADD** $\\delta_{\\text{self}} = \\dfrac{\\rho g L^2}{2 E}$ to $\\delta_{\\text{load}} = \\dfrac{P L}{A E}$!"
              ],
              "variations": [
                "**Parallel composite column (Excel Str Q15):** Both steel core and iron shell shorten equally ($\\delta_1 = \\delta_2 = \\delta$), so total load is $P = \\delta \\left(\\dfrac{A_1 E_1}{L} + \\dfrac{A_2 E_2}{L}\\right)$!",
                "**Self-weight diameter independence:** Notice $\\delta_{\\text{self}} = \\rho g L^2 / (2 E)$ does NOT depend on cross-sectional area $A$—and equals half the stretch of weight $W$ hung at the bottom tip!",
                "**Proportional limit vs. Yield point:** Hooke's law ($\\sigma = E\\varepsilon$) strictly holds only inside the linear elastic region up to the proportional limit."
              ],
              "example": "A $20\\text{ m}$ hanging steel rod ($d = 300\\text{ mm}$, $\\rho = 7{,}850\\text{ kg/m}^3$, $E = 200\\text{ GPa}$) holds $P = 10\\text{ kN}$: self-weight stretch $= 7{,}850(9.81)(20^2)/(2 \\times 200\\times 10^9) = 0.077\\text{ mm}$, load stretch $= 0.014\\text{ mm} \\to$ total **`0.091 mm`**.",
              "problem": "A **$20\\text{ m}$** vertical steel rod ($d = 300\\text{ mm}$, $\\rho = 7{,}850\\text{ kg/m}^3$, $E = 200\\text{ GPa}$) supports a **$10\\text{ kN}$** end load. Find total elongation including self-weight.",
              "answer": "**$0.091\\text{ mm}$** ($0.077\\text{ mm}$ self-weight + $0.014\\text{ mm}$ end load).",
              "walkthrough": "Self-weight stretches half as much as an equal end load: $\\delta_{\\text{self}} = \\rho g L^2/(2E) = 0.077\\text{ mm}$, plus $\\delta_P = PL/(AE) = 0.014\\text{ mm} \\to 0.091\\text{ mm}$."
            },
            {
              "label": "Thermal Expansion & Constrained Thermal Stress",
              "eq": "\\begin{aligned} \\delta_T &= \\alpha L \\Delta T \\\\ \\sigma_T &= E \\alpha \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$\\delta_T$",
                  "free unrestrained thermal change in length (m or mm)"
                ],
                [
                  "$\\alpha$",
                  "coefficient of linear thermal expansion ($1/^\\circ\\text{C}$; steel $\\approx 11.7 \\times 10^{-6}/^\\circ\\text{C}$)"
                ],
                [
                  "$\\sigma_T$",
                  "axial thermal stress induced ONLY when expansion/contraction is **BLOCKED** (MPa)"
                ],
                [
                  "$\\Delta T$",
                  "temperature change ($^\\circ\\text{C}$ or K)"
                ]
              ],
              "steps": [
                "FIRST check the boundary condition: Is the bar **free to expand**? If YES $\\implies \\sigma_T =$ **`0`** (zero stress!) immediately!",
                "If the bar is **rigidly clamped at both ends** (no expansion gap), compute $\\sigma_T = E \\alpha \\Delta T$ (notice length $L$ cancels out completely!).",
                "Assign the sign carefully: **Constrained HEATING** pushes against the walls $\\implies$ **COMPRESSION**; **Constrained COOLING** pulls on the walls $\\implies$ **TENSION**!"
              ],
              "variations": [
                "**Small expansion gap $\\Delta_{\\text{gap}}$ present:** Only the **blocked** portion causes stress: $\\sigma_T = E\\left(\\alpha \\Delta T - \\dfrac{\\Delta_{\\text{gap}}}{L}\\right)$ (if $\\delta_T \\le \\Delta_{\\text{gap}}$, stress is still $0$!).",
                "**Total axial force on walls:** Multiply stress by cross-sectional area: $P_T = \\sigma_T A = E A \\alpha \\Delta T$.",
                "**Why railroad tracks & busbars use expansion joints:** Giving room for $\\delta_T$ prevents giant compressive thermal stresses from buckling rails in summer heat."
              ],
              "example": "Abutting steel railroad rails ($\\alpha = 11.7 \\times 10^{-6}/^\\circ\\text{C}$, $E = 200{,}000\\text{ MPa}$) with zero expansion gap warm by $\\Delta T = 20^\\circ\\text{C}$: $\\sigma_T = (200{,}000)(11.7 \\times 10^{-6})(20) =$ **`46.8 MPa` (compression)**.",
              "trap": "Constrained **heating** causes **COMPRESSIVE** stress (not tensile!), and **free** heating causes **ZERO** stress (classic Excel Str Q23!).",
              "problem": "Abutting steel rails ($\\alpha = 11.7 \\times 10^{-6}/^\\circ\\text{C}$, $E = 200\\text{ GPa}$) with zero expansion gap warm by **$\\Delta T = +20^\\circ\\text{C}$**. Find the thermal stress magnitude and sign.",
              "answer": "**$46.8\\text{ MPa}$ compressive**.",
              "walkthrough": "$\\sigma_T = E\\alpha\\Delta T = (200{,}000)(11.7\\times 10^{-6})(20) = 46.8\\text{ MPa}$ (blocked heating always induces compression)."
            },
            {
              "label": "Poisson's Ratio ($\\nu$) & Elastic Constants ($E, G, K$)",
              "eq": "\\begin{aligned} \\nu &= -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{long}}} \\\\ E &= 2 G(1 + \\nu) = 3 K(1 - 2\\nu) \\end{aligned}",
              "vars": [
                [
                  "$\\nu$",
                  "Poisson's ratio (sideways thinning divided by lengthwise stretching; typical metals $0.25$–$0.35$, max limit $0.50$)"
                ],
                [
                  "$E$",
                  "Young's (elastic) modulus for axial tension/compression (GPa)"
                ],
                [
                  "$G$",
                  "Shear modulus / modulus of rigidity for twisting/shear (GPa; steel $\\approx 80$–$83\\text{ GPa}$)"
                ],
                [
                  "$K$",
                  "Bulk modulus for all-around hydrostatic pressure squeezing (GPa)"
                ]
              ],
              "steps": [
                "Remember why the minus sign sits in $\\nu = -\\varepsilon_{\\text{lat}}/\\varepsilon_{\\text{long}}$: pulling a bar longer (`+` axial strain) makes its diameter thinner (`-` lateral strain), keeping $\\nu$ positive!",
                "Use $E = 2 G(1 + \\nu)$ to convert between Young's modulus $E$, shear modulus $G$, and Poisson's ratio $\\nu$.",
                "Use $E = 3 K(1 - 2\\nu)$ whenever bulk modulus $K$ is involved (notice $K \\to \\infty$ as $\\nu \\to 0.5$ for incompressible rubber!)."
              ],
              "variations": [
                "**Direct 3-constant identity (no $\\nu$):** $E = \\dfrac{9 K G}{3 K + G}$.",
                "**Physical bounds on $\\nu$:** For ordinary isotropic solids, $0 \\le \\nu < 0.5$ (cork $\\approx 0$, steel $\\approx 0.30$, rubber $\\approx 0.50$).",
                "**Volume strain under uniaxial tension:** $\\Delta V / V = \\varepsilon_{\\text{long}}(1 - 2\\nu)$."
              ],
              "example": "For a metal with $E = 200\\text{ GPa}$ and $\\nu = 0.25$: shear modulus $G = 200 / [2(1.25)] =$ **`80 GPa`**, and bulk modulus $K = 200 / [3(0.50)] =$ **`133.33 GPa`**.",
              "problem": "A metal has **$E = 200\\text{ GPa}$** and Poisson's ratio **$\\nu = 0.25$**. Compute its shear modulus $G$ and bulk modulus $K$.",
              "answer": "**$G = 80\\text{ GPa}$** and **$K = 133.3\\text{ GPa}$**.",
              "walkthrough": "$G = E/[2(1+\\nu)] = 200/2.5 = 80\\text{ GPa}$; $K = E/[3(1-2\\nu)] = 200/1.5 = 133.33\\text{ GPa}$."
            },
            {
              "label": "Thin-Walled Pressure Vessels (Hoop vs. Longitudinal Stress)",
              "eq": "\\begin{aligned} \\sigma_h &= \\frac{p d}{2 t} = \\frac{p r}{t} \\\\ \\sigma_L &= \\frac{p d}{4 t} = \\sigma_{\\text{sphere}} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma_h$",
                  "**hoop (circumferential / tangential)** stress trying to split a cylinder lengthwise (MPa)—**TWICE $\\sigma_L$!**"
                ],
                [
                  "$\\sigma_L$",
                  "**longitudinal (axial)** stress trying to pop the cylinder ends off (MPa)"
                ],
                [
                  "$p$",
                  "internal **gauge** pressure inside the tank or pipe (MPa)"
                ],
                [
                  "$d, r, t$",
                  "inner (or mean) diameter, radius, and wall thickness (valid for thin walls, $r/t \\ge 10$ or $d/t \\ge 20$)"
                ]
              ],
              "steps": [
                "Check vessel shape: **Cylinder** has TWO different wall stresses ($\\sigma_h = pd/(2t)$ and $\\sigma_L = pd/(4t)$); **Sphere** has ONE stress everywhere ($\\sigma_s = pd/(4t)$).",
                "When sizing a cylindrical tank for a single allowable stress limit, **ALWAYS use HOOP stress $\\sigma_h = pd/(2t)$** because it is $2\\times$ larger and controls failure!",
                "Watch radius vs. diameter carefully: $\\sigma_h = pr/t = pd/(2t)$!"
              ],
              "variations": [
                "**Why hot dogs & burst pipes split lengthwise:** Hoop stress wraps around the circumference and pulls the lengthwise seam apart with **twice** the stress of the end caps!",
                "**Spherical tank advantage:** A sphere has only half the wall stress of a same-diameter cylinder at the same pressure (that is why huge LPG storage balls are spherical!).",
                "**With riveted/welded joint efficiency $\\eta_j$:** Divide allowable stress by joint efficiency: $t = \\dfrac{p d}{2 \\sigma_{\\text{allow}} \\eta_j}$."
              ],
              "example": "A cylindrical tank with mean radius $r = 100\\text{ mm}$ ($d = 200\\text{ mm}$) and wall thickness $t = 10\\text{ mm}$ holds $p = 5\\text{ MPa}$: hoop stress $\\sigma_h = 5(200)/[2(10)] =$ **`50 MPa`**, while longitudinal stress is half that, **`25 MPa`**.",
              "trap": "Never confuse **radius $r$** with **diameter $d$** in $pd/(2t)$ vs. $pr/t$—and never design a cylinder using $pd/(4t)$ unless specifically asked for longitudinal stress!",
              "problem": "**Decision Pair (Hoop vs. Longitudinal Stress):** A thin-walled cylindrical tank ($d = 200\\text{ mm}$, wall thickness $t = 10\\text{ mm}$) holds internal pressure **$p = 5.0\\text{ MPa}$**. Compute both hoop stress $\\sigma_h$ and longitudinal stress $\\sigma_l$—and state which seam fails first.",
              "answer": "**$\\sigma_h = 50\\text{ MPa}$**, **$\\sigma_l = 25\\text{ MPa}$**; the **longitudinal seam** splits first because hoop stress is $2\\times$ larger.",
              "walkthrough": "$\\sigma_h = pd/(2t) = 5(200)/20 = 50\\text{ MPa}$; $\\sigma_l = pd/(4t) = 25\\text{ MPa}$ (same formula as a thin sphere!)."
            }
          ]
        }
      ]
    },
    {
      "id": "strength-torsion-beams-buckling",
      "heading": "4. Torsion, Helical Springs, Beam Bending/Shear, Mohr's Circle & Column Buckling",
      "lead": "How shafts twist under motor torque, how beams resist bending and shear, how combined stresses transform on Mohr's circle, and when tall slender columns suddenly snap sideways.",
      "blocks": [
        {
          "type": "concept",
          "title": "Shaft Torsion & Close-Coiled Helical Springs",
          "body": "Twisting a circular motor shaft creates **shear stress** that is zero at the centerline and peaks at the outer skin (making **hollow shafts** far more weight-efficient than solid ones!). Even a coiled **helical spring** works mainly by twisting its wire in torsion!",
          "formulas": [
            {
              "label": "Torsion Shear Stress in Circular Shafts",
              "eq": "\\begin{aligned} \\tau_{\\max} &= \\frac{T r}{J} = \\frac{16 T}{\\pi d^3} \\quad (\\text{solid}) \\\\ J_{\\text{hollow}} &= \\frac{\\pi}{32}(D^4 - d^4) \\end{aligned}",
              "vars": [
                [
                  "$\\tau_{\\max}$",
                  "maximum shear stress at the outer surface of the shaft (Pa or MPa)"
                ],
                [
                  "$T$",
                  "applied twisting torque ($\\text{N}\\cdot\\text{m}$; remember $1\\text{ kN}\\cdot\\text{m} = 10^6\\text{ N}\\cdot\\text{mm}$!)"
                ],
                [
                  "$J$",
                  "polar moment of inertia ($\\tfrac{\\pi}{32}d^4$ solid, $\\tfrac{\\pi}{32}(D^4 - d^4)$ hollow)"
                ],
                [
                  "$r, d, D$",
                  "outer radius, solid/inner diameter, and hollow outer diameter"
                ]
              ],
              "steps": [
                "Confirm whether the shaft is **solid** ($\\tau_{\\max} = 16 T / (\\pi d^3)$) or **hollow** ($\\tau_{\\max} = 16 T D / [\\pi(D^4 - d^4)]$).",
                "Use SI meters + Pa + $\\text{N}\\cdot\\text{m}$ (OR mm + MPa + $\\text{N}\\cdot\\text{mm}$) consistently—especially watch the **$d^3$** and **$D^4$** powers!",
                "To solve for minimum safe diameter of a solid shaft: $d = \\sqrt[3]{\\dfrac{16 T}{\\pi \\tau_{\\text{allow}}}}$."
              ],
              "variations": [
                "**Hollow vs. Solid replacement (Excel Str Q18):** Ratio of allowable torque scales with $\\tau_{\\text{allow}} (D^4 - d^4) / D$!",
                "**Zero stress at center:** Inside a solid shaft, shear stress rises linearly from $0$ at the core to $\\tau_{\\max}$ at the outer rim ($\\tau = Tr/J$): removing the lazy core saves mass with little strength loss!",
                "**Combined stress + twist problem (Excel Str Q10/Q12):** Eliminate $T$ by combining $\\tau = Tr/J$ and $\\theta = TL/(JG)$ into $\\tau = \\dfrac{G r \\theta}{L} = \\dfrac{G d \\theta}{2 L}$!"
              ],
              "example": "Applying $T = 1\\text{ kN}\\cdot\\text{m}$ ($1{,}000\\text{ N}\\cdot\\text{m}$) to a $d = 40\\text{ mm}$ ($0.04\\text{ m}$) solid shaft induces $\\tau_{\\max} = 16(1{,}000) / [\\pi(0.04^3)] =$ **`79.58 MPa`** ($7.96 \\times 10^7\\text{ N/m}^2$).",
              "problem": "Applying torque **$T = 1.0\\text{ kN}\\cdot\\text{m}$** to a **$d = 40\\text{ mm}$** solid shaft produces what maximum torsional shear stress $\\tau_{\\max}$?",
              "answer": "**$79.6\\text{ MPa}$**.",
              "walkthrough": "$\\tau_{\\max} = 16T / (\\pi d^3) = 16(1{,}000)/[\\pi(0.04^3)] = 79.58\\text{ MPa}$."
            },
            {
              "label": "Angle of Twist ($\\theta$) & Shaft Power–Torque Link",
              "eq": "\\begin{aligned} \\theta &= \\frac{T L}{J G} \\quad (\\text{radians}) \\\\ P &= T \\omega = \\frac{2\\pi N T}{60} \\end{aligned}",
              "vars": [
                [
                  "$\\theta$",
                  "angle of twist over shaft length $L$—**ALWAYS IN RADIANS**! (Multiply by $180/\\pi$ for degrees)"
                ],
                [
                  "$L, G$",
                  "shaft length (m) and shear modulus of rigidity (Pa; steel $\\approx 80$–$83\\text{ GPa}$)"
                ],
                [
                  "$P, N$",
                  "transmitted mechanical power (Watts) and shaft speed in **RPM**"
                ]
              ],
              "steps": [
                "If given motor power $P$ (W) and speed $N$ (RPM), first extract torque $T = \\dfrac{60 P}{2\\pi N}$ ($\\text{N}\\cdot\\text{m}$).",
                "If an allowable twist limit is given in **degrees** (like $3^\\circ$), convert it to **RADIANS** ($\\times \\pi / 180$) BEFORE solving $\\theta = TL/(JG)$!",
                "To find minimum diameter for a twist limit on a solid shaft: $d = \\sqrt[4]{\\dfrac{32 T L}{\\pi G \\theta_{\\text{rad}}}}$."
              ],
              "variations": [
                "**Twist per unit length:** $\\theta / L = T / (J G)$ ($\\text{rad/m}$; convert to $^\\circ/\\text{m}$ via $\\times 180/\\pi$).",
                "**Shafts in series vs. parallel:** Series shafts share the same $T$ and twists add ($\\theta = \\sum T_i L_i / (J_i G_i)$); parallel shafts twist equally ($\\theta_1 = \\theta_2$) and share torque ($T_1 + T_2 = T$).",
                "**Dual-criterion shaft design:** Compute $d$ from shear stress ($\\tau_{\\max}$) AND from twist ($\\theta_{\\max}$), then pick the **LARGER** $d$!"
              ],
              "example": "Continuing the $d = 40\\text{ mm}$, $L = 3.0\\text{ m}$ shaft ($G = 80\\text{ GPa}$, $T = 1{,}000\\text{ N}\\cdot\\text{m}$): $J = \\pi(0.04^4)/32 = 2.513 \\times 10^{-7}\\text{ m}^4$, so $\\theta = 3{,}000 / (2.513 \\times 10^{-7} \\times 80 \\times 10^9) = 0.1492\\text{ rad} =$ **`8.55°`**.",
              "trap": "Plugging degrees straight into $\\theta = TL/(JG)$ without $\\times \\pi/180$ makes the answer off by a huge factor of **$57.3\\times$**!",
              "problem": "For the same **$d = 40\\text{ mm}$**, **$L = 3.0\\text{ m}$** steel shaft ($G = 80\\text{ GPa}$, $T = 1.0\\text{ kN}\\cdot\\text{m}$), find the angle of twist $\\theta$ in degrees.",
              "answer": "**$8.55^\\circ$** ($0.1492\\text{ rad}$).",
              "walkthrough": "$J = \\pi(0.04^4)/32 = 2.513\\times 10^{-7}\\text{ m}^4$; $\\theta = TL/(JG) = 3{,}000/(2.513\\times 10^{-7} \\times 80\\times 10^9) = 0.1492\\text{ rad} = 8.55^\\circ$."
            },
            {
              "label": "Close-Coiled Helical Spring Deflection",
              "eq": "\\delta = \\frac{64 P R^3 n}{G d^4}",
              "vars": [
                [
                  "$\\delta$",
                  "axial stretch or compression of the coiled spring (m or mm)"
                ],
                [
                  "$P$",
                  "axial load pulling or compressing the spring (N)"
                ],
                [
                  "$R, d$",
                  "**mean coil radius** (center of coil to center of wire!) and **wire diameter** (m)"
                ],
                [
                  "$n, G$",
                  "number of active coils/turns and wire shear modulus of rigidity (Pa)"
                ]
              ],
              "steps": [
                "Keep **coil radius $R$** and **wire diameter $d$** completely separate—notice $R$ is **CUBED** ($R^3$) while wire $d$ is to the **4th power** ($d^4$)!",
                "Convert $R$ and $d$ to meters (with $P$ in N and $G$ in Pa) to get $\\delta$ in meters, then $\\times 1{,}000$ for mm.",
                "Spring stiffness constant is simply $k = P / \\delta = \\dfrac{G d^4}{64 R^3 n}$."
              ],
              "variations": [
                "**Spring shear stress with Wahl factor (Excel Str Q11):** $\\tau_{\\max} = \\dfrac{16 P R}{\\pi d^3}\\left(\\dfrac{4m - 1}{4m - 4} + \\dfrac{0.615}{m}\\right)$, where spring index $m = 2R/d = D/d$.",
                "**Springs in parallel vs. series:** Parallel springs add stiffness ($k_{\\text{eq}} = k_1 + k_2$); series springs add flexibility ($1/k_{\\text{eq}} = 1/k_1 + 1/k_2$).",
                "**Cutting a spring in half:** Cutting $n$ in half makes the remaining half **TWICE as stiff** ($2k$)!"
              ],
              "example": "A spring with $n = 25$ turns of $d = 15\\text{ mm}$ wire ($R = 100\\text{ mm}$, $G = 83\\text{ GPa}$) under $P = 1.5\\text{ kN}$ stretches $\\delta = 64(1{,}500)(0.10^3)(25) / [(83\\times 10^9)(0.015^4)] =$ **`571.2 mm`**.",
              "problem": "A steel helical spring ($n = 25$ coils, wire $d = 15\\text{ mm}$, coil radius $R = 100\\text{ mm}$, $G = 83\\text{ GPa}$) carries **$P = 1.5\\text{ kN}$**. Compute axial deflection $\\delta$.",
              "answer": "**$571.2\\text{ mm}$**.",
              "walkthrough": "$\\delta = 64 P R^3 n / (G d^4) = 64(1{,}500)(0.10^3)(25)/[(83\\times 10^9)(0.015^4)] = 0.5712\\text{ m} = 571.2\\text{ mm}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Beams (Bending & Shear), Mohr's Circle & Euler Column Buckling",
          "body": "When a beam sags downward under load, its top fibers squeeze in **compression**, its bottom fibers stretch in **tension**, and the **neutral axis** in between has zero bending stress—yet **maximum transverse shear**! Mohr's circle combines normal + shear stresses into principal peaks, and Euler's formula predicts sudden sideways buckling of tall slender columns.",
          "formulas": [
            {
              "label": "Beam Flexure (Bending Stress) & Section Modulus ($S$)",
              "eq": "\\begin{aligned} \\sigma &= \\frac{M y}{I}, \\quad \\sigma_{\\max} = \\frac{M c}{I} = \\frac{M}{S} \\\\ S_{\\text{rect}} &= \\frac{b h^2}{6} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma, \\sigma_{\\max}$",
                  "bending normal stress at distance $y$ from the neutral axis, peaking at outer fiber $y = c$ (Pa or MPa)"
                ],
                [
                  "$M$",
                  "internal bending moment at the beam section ($\\text{N}\\cdot\\text{m}$)—peaks where shear $V = 0$!"
                ],
                [
                  "$I, S$",
                  "centroidal moment of inertia ($\\text{m}^4$) and **section modulus** $S = I / c$ ($\\text{m}^3$; rectangle $bh^2/6$, circle $\\pi d^3/32$)"
                ]
              ],
              "steps": [
                "Find the maximum bending moment $M_{\\max}$ along the beam (Simply supported mid-point load: $PL/4$; uniform load: $wL^2/8$; cantilever tip load: $PL$; cantilever uniform load: $wL^2/2$).",
                "Compute section modulus $S = I / c$ (for a symmetric rectangle, skip $I$ and use $S = b h^2 / 6$ directly!).",
                "Divide $M_{\\max}$ by $S$ to get maximum outer-fiber bending stress $\\sigma_{\\max}$."
              ],
              "variations": [
                "**Shear–Moment calculus link:** $dV/dx = -w(x)$ and $dM/dx = V(x)$, so **maximum bending moment ALWAYS occurs where shear $V$ crosses zero**!",
                "**Point of inflection (contraflexure):** Spot on a beam where bending moment $M = 0$ and curvature flips from smiling (sagging) to frowning (hogging).",
                "**Unsymmetric beams (e.g., T-beam):** Distances $c_{\\text{top}}$ and $c_{\\text{bot}}$ differ—check BOTH outer fibers!"
              ],
              "example": "A rectangular beam ($b = 100\\text{ mm}$, $h = 200\\text{ mm}$) carries $M = 40\\text{ kN}\\cdot\\text{m}$: $S = (0.10)(0.20^2)/6 = 6.667 \\times 10^{-4}\\text{ m}^3$, so $\\sigma_{\\max} = 40{,}000 / (6.667 \\times 10^{-4}) =$ **`60.0 MPa`**.",
              "problem": "A **$100\\text{ mm} \\times 200\\text{ mm}$** rectangular beam resists bending moment **$M = 40\\text{ kN}\\cdot\\text{m}$**. Find maximum bending stress $\\sigma_{\\max}$ and its location.",
              "answer": "**$60.0\\text{ MPa}$** at the **outer top and bottom edges**.",
              "walkthrough": "$S = bh^2/6 = (0.10)(0.20^2)/6 = 6.667\\times 10^{-4}\\text{ m}^3$; $\\sigma_{\\max} = M/S = 40{,}000/(6.667\\times 10^{-4}) = 60.0\\text{ MPa}$ (bending is zero at the neutral axis!)."
            },
            {
              "label": "Transverse Shear Stress in Beams",
              "eq": "\\begin{aligned} \\tau &= \\frac{V Q}{I b} \\\\ \\tau_{\\max,\\text{rect}} &= \\frac{3 V}{2 A}, \\quad \\tau_{\\max,\\text{circ}} = \\frac{4 V}{3 A} \\end{aligned}",
              "vars": [
                [
                  "$\\tau$",
                  "transverse (horizontal/vertical) shear stress at height $y$ (Pa or MPa); zero at top/bottom edges, **MAX at neutral axis!**"
                ],
                [
                  "$V$",
                  "internal vertical shear force at the beam cross-section (N)"
                ],
                [
                  "$Q$",
                  "first moment of area ($A'\\bar{y}'$) of the slice **beyond** height $y$ about the neutral axis ($\\text{m}^3$)"
                ],
                [
                  "$I, b$",
                  "full cross-section moment of inertia ($\\text{m}^4$) and beam width $b$ right at the cut height (m)"
                ]
              ],
              "steps": [
                "If the beam cross-section is a solid **rectangle**, jump straight to $\\tau_{\\max} = \\dfrac{3 V}{2 A} = 1.5\\tau_{\\text{avg}}$ (at the neutral axis!).",
                "If the beam is a solid **circle**, jump straight to $\\tau_{\\max} = \\dfrac{4 V}{3 A} = 1.333\\tau_{\\text{avg}}$ (at the neutral axis!).",
                "For I-beams or T-beams, compute $Q = A'\\bar{y}'$ above the neutral axis and divide by $I \\cdot b_{\\text{web}}$ (the thin web carries $>90\\%$ of shear!)."
              ],
              "variations": [
                "**Opposite peaks to bending:** At the outer top/bottom edges, bending $\\sigma$ is **MAX** and shear $\\tau = 0$; at the neutral axis, bending $\\sigma = 0$ and shear $\\tau$ is **MAX**!",
                "**Horizontal shear flow ($q$):** $q = V Q / I$ (N/m)—used to space nails/bolts holding built-up wooden or steel beams together!",
                "**Thin-walled tube:** $\\tau_{\\max} \\approx 2 V / A$ at the neutral axis."
              ],
              "example": "A rectangular beam ($b = 100\\text{ mm}$, $h = 200\\text{ mm}$, $A = 0.02\\text{ m}^2$) resists vertical shear $V = 60\\text{ kN}$: max shear stress at the neutral axis is $\\tau_{\\max} = 1.5(60{,}000) / 0.02 =$ **`4.5 MPa`** (50% higher than average shear $3.0\\text{ MPa}$!).",
              "problem": "**Decision Pair (Bending vs. Shear Location):** The same **$100\\text{ mm} \\times 200\\text{ mm}$** beam carries vertical shear **$V = 60\\text{ kN}$**. Compute $\\tau_{\\max}$ and state where it peaks.",
              "answer": "**$4.5\\text{ MPa}$** at the **neutral axis** (opposite from bending!).",
              "walkthrough": "For a rectangle, $\\tau_{\\max} = 1.5(V/A) = 1.5(60{,}000/0.02) = 4.5\\text{ MPa}$ at the neutral axis (and drops to $0$ at outer top/bottom edges)."
            },
            {
              "label": "Mohr's Circle — Principal Stresses & Max In-Plane Shear",
              "eq": "\\begin{aligned} \\sigma_{1,2} &= \\frac{\\sigma_x + \\sigma_y}{2} \\pm R \\\\ R &= \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma_1, \\sigma_2$",
                  "**principal stresses** (maximum and minimum normal stresses on rotated planes where shear $= 0$, MPa)"
                ],
                [
                  "$\\sigma_x, \\sigma_y$",
                  "applied normal stresses on $x$ and $y$ faces (`+` tension, `-` compression)"
                ],
                [
                  "$\\tau_{xy}$",
                  "applied in-plane shear stress (MPa)"
                ],
                [
                  "$C, R$",
                  "Mohr's circle center $C = \\tfrac{\\sigma_x + \\sigma_y}{2}$ and radius $R = \\tau_{\\max,\\text{in-plane}}$"
                ]
              ],
              "steps": [
                "Assign signs strictly: tension is `+`, compression is `-`.",
                "Compute circle center $C = (\\sigma_x + \\sigma_y) / 2$ and radius $R = \\sqrt{[(\\sigma_x - \\sigma_y)/2]^2 + \\tau_{xy}^2}$.",
                "Read off $\\sigma_1 = C + R$, $\\sigma_2 = C - R$, and maximum in-plane shear stress $\\tau_{\\max} = R$!"
              ],
              "variations": [
                "**Principal plane orientation:** $\\tan(2\\theta_p) = \\dfrac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}$ (remember: angles on Mohr's circle are **$2\\theta$**, twice the real physical angle $\\theta$!).",
                "**Pure shear ($\\sigma_x = \\sigma_y = 0, \\tau_{xy} = \\tau_0$):** Circle centers at $0$ with $\\sigma_1 = +\\tau_0, \\sigma_2 = -\\tau_0$ at $45^\\circ$ (why brittle chalk twisted in torsion snaps on a **$45^\\circ$ helix**!).",
                "**Absolute 3D max shear:** If $\\sigma_1$ and $\\sigma_2$ share the SAME sign (both positive or both negative), include $\\sigma_3 = 0$: $\\tau_{\\text{abs}} = \\max(|\\sigma_1|/2, |\\sigma_2|/2, R)$!"
              ],
              "example": "A steel bracket experiences $\\sigma_x = 80\\text{ MPa}$, $\\sigma_y = 20\\text{ MPa}$, $\\tau_{xy} = 40\\text{ MPa}$: center $C = 50\\text{ MPa}$ and radius $R = \\sqrt{30^2 + 40^2} =$ **`50 MPa`** ($\\tau_{\\max}$), giving principal stresses $\\sigma_1 =$ **`100 MPa`** and $\\sigma_2 =$ **`0 MPa`**.",
              "problem": "A stressed bracket has **$\\sigma_x = 80\\text{ MPa}$**, **$\\sigma_y = 20\\text{ MPa}$**, and **$\\tau_{xy} = 40\\text{ MPa}$**. Find principal stresses $\\sigma_1, \\sigma_2$ and max in-plane shear $\\tau_{\\max}$.",
              "answer": "**$\\sigma_1 = 100\\text{ MPa}$**, **$\\sigma_2 = 0\\text{ MPa}$**, **$\\tau_{\\max} = 50\\text{ MPa}$**.",
              "walkthrough": "Center $C = (80+20)/2 = 50\\text{ MPa}$; radius $R = \\tau_{\\max} = \\sqrt{30^2 + 40^2} = 50\\text{ MPa}$; $\\sigma_{1,2} = 50 \\pm 50$."
            },
            {
              "label": "Euler Column Buckling Load & Slenderness Ratio",
              "eq": "\\begin{aligned} P_{cr} &= \\frac{\\pi^2 E I_{\\min}}{L_e^2} \\\\ L_e &= K L, \\quad SR = \\frac{L_e}{r_{\\min}} \\end{aligned}",
              "vars": [
                [
                  "$P_{cr}$",
                  "critical axial compressive load at which a long slender column suddenly snaps sideways (N or kN)"
                ],
                [
                  "$E$",
                  "Young's modulus of elasticity (Pa) — notice buckling depends on **stiffness $E$**, NOT yield strength!"
                ],
                [
                  "$I_{\\min}$",
                  "**SMALLEST** centroidal moment of inertia of the cross-section ($\\text{m}^4$)—columns ALWAYS buckle about their weakest axis!"
                ],
                [
                  "$L_e = K L$",
                  "effective buckling length (m) set by end supports; $r_{\\min} = \\sqrt{I_{\\min}/A}$ is minimum radius of gyration"
                ]
              ],
              "steps": [
                "Check BOTH cross-section axes ($I_x$ and $I_y$) and pick the **SMALLER** one ($I_{\\min}$)—unless lateral bracing blocks that weak axis!",
                "Pick the end-support factor $K$ from the table below to get $L_e = K L$.",
                "Plug into $P_{cr} = \\pi^2 E I_{\\min} / L_e^2$ and check that critical stress $\\sigma_{cr} = P_{cr}/A = \\pi^2 E / SR^2$ stays below proportional limit (valid for long slender columns)."
              ],
              "variations": [
                "**Doubling column length ($2L$):** Cuts critical buckling load to **$1/4$** ($P_{cr} \\propto 1/L_e^2$)!",
                "**Fixed-fixed vs. Pinned-pinned:** Clamping both ends cuts $L_e$ in half ($K = 0.5$), multiplying buckling capacity by **$4\\times$**!",
                "**Why high-strength steel doesn't help long columns:** Because $E \\approx 200\\text{ GPa}$ is virtually identical for mild and high-strength steel, Euler buckling load barely changes!"
              ],
              "example": "A pinned-pinned ($K = 1.0$) steel column of length $L = 4.0\\text{ m}$ ($E = 200\\text{ GPa}$, $I_{\\min} = 2.0 \\times 10^{-6}\\text{ m}^4$) buckles at $P_{cr} = \\pi^2(200 \\times 10^9)(2.0 \\times 10^{-6}) / 4.0^2 =$ **`246.74 kN`**.",
              "trap": "Two fatal buckling traps: (1) using $I_{\\max}$ instead of **$I_{\\min}$**, and (2) forgetting to **square** $K$ inside $L_e^2 = (K L)^2$!",
              "problem": "Find the critical Euler buckling load $P_{cr}$ of a **$4.0\\text{ m}$** pinned-pinned ($K = 1.0$) steel column with $E = 200\\text{ GPa}$ and $I_{\\min} = 2.0 \\times 10^{-6}\\text{ m}^4$.",
              "answer": "**$246.7\\text{ kN}$**.",
              "walkthrough": "$P_{cr} = \\pi^2 E I_{\\min} / (KL)^2 = \\pi^2(200\\times 10^9)(2.0\\times 10^{-6})/16 = 246.74\\text{ kN}$ (always use the weak-axis $I_{\\min}$!)."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Euler Column Effective-Length Factor ($K$) & Relative Strength",
          "headers": [
            "Column End Conditions",
            "Theoretical $K$",
            "Effective Length $L_e$",
            "Relative Buckling Load ($1/K^2$)"
          ],
          "rows": [
            [
              "**Pinned – Pinned** (both ends hinged)",
              "$1.0$",
              "$L$",
              "$1\\times$ (baseline)"
            ],
            [
              "**Fixed – Fixed** (both ends clamped)",
              "$0.5$",
              "$0.5 L$",
              "**$4\\times$ stronger!**"
            ],
            [
              "**Fixed – Pinned** (one clamped, one hinged)",
              "$0.7$ (exact $1/\\sqrt{2}$)",
              "$0.707 L$",
              "**$2\\times$ stronger**"
            ],
            [
              "**Fixed – Free** (flagpole / cantilever)",
              "$2.0$",
              "$2 L$",
              "**$1/4\\times$ (weakest!)**"
            ]
          ],
          "problem": "**Decision Pair (Euler Column End Conditions):** Compared to a pinned–pinned column ($K = 1.0$), by what exact factor does the critical buckling load change if both ends are **fixed–fixed** ($K = 0.5$) versus **fixed–free cantilever** ($K = 2.0$)?",
          "answer": "**Fixed–fixed** is **$4\\times$ stronger** ($1/0.5^2$); **fixed–free** drops to **$1/4$ as strong** ($1/2^2$).",
          "walkthrough": "Because $P_{cr} \\propto 1/(KL)^2$, halving effective length quadruples buckling strength while doubling effective length cuts buckling strength by $4\\times$."
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "5. Glossary & High-Frequency Exam Contrasts",
      "lead": "Twelve high-yield Statics, Dynamics, and Strength of Materials conceptual twists pulled directly from Excel's review banks and board exams.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Mechanics & Strength of Materials Glossary",
          "intro": "Each card turns a classic exam pitfall into plain everyday intuition, links it to real engineering practice, and highlights the exact board-exam twist.",
          "items": [
            {
              "term": "Two Zero-Force Member Rules in Trusses (2-Second Inspection)",
              "tag": "Statics / Trusses",
              "meaning": "**Rule 1:** If ONLY **two non-collinear** bars meet at an unloaded joint (no external load or support reaction there), **BOTH bars carry ZERO force**. **Rule 2:** If **three** bars meet at an unloaded joint and **two lie in a straight line**, the third angled bar carries **ZERO force** (while the two straight bars share equal force).",
              "application": "Transmission-tower and roof-truss designers still keep zero-force members in place to prevent compression chords from buckling and to handle wind gusts coming from unexpected angles.",
              "twist": "Never waste 5 minutes writing $\\sum F_x, \\sum F_y$ for an entire truss before checking unloaded joints—canceling zero-force members first often collapses a scary truss down to 3 bars!",
              "problem": "State the two instant visual rules for identifying **zero-force members** in a loaded truss.",
              "answer": "(1) Two non-collinear unloaded members at a joint $\\to$ **both are zero**; (2) Three members with two collinear and no load at the joint $\\to$ **the third angled member is zero**."
            },
            {
              "term": "Static Friction Is Self-Adjusting — NOT Automatically $\\mu_s N$!",
              "tag": "Friction Trap",
              "meaning": "The formula $\\mu_s N$ gives ONLY the **maximum ceiling (limiting friction)** right before motion starts. Whenever the applied push is smaller than $\\mu_s N$, static friction matches the push **exactly** ($f_s = P$) and nothing moves!",
              "application": "Explains why a parked substation transformer doesn't slide backward under static friction on a flat pad—friction only pushes as hard as needed to resist an actual lateral push.",
              "twist": "Excel Mech1 Q8, Q26 & Mech2 Q23 test this exact trap repeatedly: on a $100\\text{ kg}$ crate ($\\mu_s = 0.4 \\implies f_{s,\\max} = 392.4\\text{ N}$), a $250\\text{ N}$ push yields **$250\\text{ N}$** of static friction, NOT $392.4\\text{ N}$!",
              "problem": "Why is it wrong to plug $f_s = \\mu_s N$ automatically for a stationary block on a floor?",
              "answer": "Because $\\mu_s N$ is only the **maximum limit** right before slipping—actual static friction self-adjusts to equal the applied push whenever $P < \\mu_s N$."
            },
            {
              "term": "Why Friction Ignores Contact Area & The Leaning Ladder Shortcut ($\\mu = 0.5\\cot\\theta$)",
              "tag": "Statics Classic",
              "meaning": "Dry Coulomb friction ($f = \\mu N$) depends ONLY on surface roughness ($\\mu$) and normal force ($N$)—it is **completely independent of apparent contact area**. Separately, a uniform ladder leaning at angle $\\theta$ against a **smooth** vertical wall needs minimum floor friction **$\\mu_{\\min} = \\tfrac{1}{2}\\cot\\theta$** to keep from slipping!",
              "application": "Safety rules require setting utility extension ladders at roughly $75^\\circ$ (4-to-1 ratio) so $\\tfrac{1}{2}\\cot 75^\\circ \\approx 0.13$, staying well below the floor's grip even on smooth concrete.",
              "twist": "Two favorite Excel Mech1 items: (1) Friction is **independent** of contact area (and $\\mu_s / \\mu_k > 1$ always!); (2) Ladder against a smooth wall $\\implies \\mu = \\mathbf{0.5\\cot\\theta}$ (and if the ground is smooth while the wall is rough, wall friction pushes **UPWARD**!).",
              "problem": "Does dry friction depend on contact surface area, and what is the minimum friction $\\mu$ for a uniform ladder leaning at angle $\\theta$ against a smooth wall?",
              "answer": "Dry friction is **independent of contact area** ($f = \\mu N$). Minimum floor friction for a uniform ladder against a frictionless wall is **$\\mu = 0.5\\cot\\theta$**."
            },
            {
              "term": "Principle of Transmissibility (Rigid Bodies Only!) & Support Counts",
              "tag": "Statics Foundations",
              "meaning": "The **Principle of Transmissibility** says sliding a force anywhere along its **same line of action** does not change the external equilibrium or motion of a **RIGID** body. Meanwhile, 2D supports lock in exact reaction counts: roller = `1`, pin/hinge = `2`, fixed/cantilever = `3`.",
              "application": "Lets structural engineers slide external cable pulls straight to convenient grid intersections when solving whole-truss support reactions.",
              "twist": "Transmissibility fails for **internal stresses (Strength of Materials)**! Pulling a bar from the back vs. pushing from the front along the same line gives the same external motion, yet flips internal stress from **tension** to **compression**!",
              "problem": "When does the Principle of Transmissibility apply, and when does it fail?",
              "answer": "It applies to **external reactions on rigid bodies** (sliding a force along its line of action), but **fails** for internal stresses or deformable-body elongation."
            },
            {
              "term": "Projectile Peak Traps: Speed $\\neq 0$, Acceleration $= g$ Downward",
              "tag": "Dynamics Trap",
              "meaning": "At the very top of a parabolic flight launched at angle $\\theta$, only the **vertical velocity** hits zero ($v_y = 0$). The object is STILL flying sideways at $v = v_0\\cos\\theta$, and gravity NEVER turns off—its acceleration at the peak is STILL **$g$ straight downward**!",
              "application": "Used in analyzing water-jet fire monitors, ballistic relays, and overhead cable-launch trajectories.",
              "twist": "Excel Mech2 Q17 & Q18 punish students who pick 'acceleration = 0 at the top' or 'speed = 0 at the top'—only a ball thrown **straight vertically ($90^\\circ$)** has zero speed at the peak, and even then $a = g$ downward!",
              "problem": "At the highest point of a parabolic projectile's trajectory, what are its speed and acceleration?",
              "answer": "Horizontal speed $v_x = v_0\\cos\\theta \\ne 0$ (only $v_y = 0$), and acceleration stays **$g = 9.81\\text{ m/s}^2$ downward**."
            },
            {
              "term": "Constant Speed $\\neq$ Zero Acceleration (Circular Path Twist)",
              "tag": "Kinematics",
              "meaning": "Velocity is a **vector** (speed + direction). Driving at a steady $60\\text{ km/h}$ around a circular roundabout keeps **speed** constant, yet the **direction** keeps turning—producing nonzero inward centripetal acceleration $a_n = v^2/r$! Only **zero acceleration** guarantees constant velocity (and constant speed in a straight line).",
              "application": "Explains why rotating turbine blades and generator rotor windings experience huge centrifugal stresses even when spinning at a perfectly constant $1{,}800\\text{ RPM}$.",
              "twist": "Excel Mech2 Q15 & Q16 trap: 'If speed is constant, acceleration MUST be zero' is **FALSE** (uniform circular motion has $a = v^2/r \\ne 0$!), whereas 'If acceleration is zero, speed MUST be constant' is **TRUE**!",
              "problem": "Can an object move at constant speed and still have non-zero acceleration?",
              "answer": "**Yes**—any curved path changes velocity direction continuously, creating inward centripetal acceleration $a_n = v^2/r$."
            },
            {
              "term": "Free Thermal Expansion = ZERO Stress; Blocked Heating = Compression",
              "tag": "Thermal Stress",
              "meaning": "Heating a metal bar makes it **want** to grow by $\\delta_T = \\alpha L \\Delta T$. If nothing stops it (free end, expansion joint, sliding bearing), it simply gets longer with **ZERO internal stress**. Stress ($\\sigma_T = E\\alpha\\Delta T$) appears **ONLY** when walls or clamps block that natural growth!",
              "application": "Long copper busbars in high-current switchboards use flexible braided shunts, and steel bridges sit on roller rockers purely to keep thermal stress at zero.",
              "twist": "Excel Str Q23's exact wrong-statement trap: 'If a material expands freely due to heating, it will develop thermal stresses' — **FALSE!** Free expansion = **zero** thermal stress; constrained **heating** = **compressive** stress; constrained **cooling** = **tensile** stress.",
              "problem": "Contrast heating a freely expanding metal bar versus heating a rigidly clamped bar.",
              "answer": "Free expansion produces **zero thermal stress** (only strain $\\alpha\\Delta T$); clamped heating blocks expansion and induces **compressive stress $\\sigma = -E\\alpha\\Delta T$**."
            },
            {
              "term": "Hanging Rod Self-Weight Elongation (Half the End-Load Rule)",
              "tag": "Axial Stress",
              "meaning": "In a uniform vertical rod hanging from a ceiling under its own weight $W$, the bottom tip supports $0$ weight while the top ceiling slice supports the full $W$—so the average axial load along the rod is **$W/2$**, producing half the stretch of hanging $W$ at the bottom tip ($\\delta = WL/(2AE) = \\rho g L^2/(2E)$).",
              "application": "Governs vertical stretch in deep mine hoist cables, tall suspension-bridge hangers, and vertical riser busducts.",
              "twist": "Excel Str Q23 confirms TWO true facts about a hanging rod: (1) stress grows linearly from $0$ at the bottom to $\\rho g L$ at the top; (2) self-weight elongation equals that of **HALF its weight** hung at the bottom end!",
              "problem": "Why does a hanging uniform rod stretch half as much under its own weight $W$ as under an equal end load $W$?",
              "answer": "Internal tension varies linearly from $W$ at the top to $0$ at the bottom (average force $W/2$), so $\\delta_{\\text{self}} = WL/(2AE)$."
            },
            {
              "term": "Punching Shear ($A_s = \\pi d t$) vs. Punch Crushing ($A_c = \\tfrac{\\pi}{4}d^2$)",
              "tag": "Simple Stress",
              "meaning": "When a steel cylinder punches a round hole of diameter $d$ through a metal plate of thickness $t$, the **punch body** feels **compressive** stress across its circular face ($A_c = \\tfrac{\\pi}{4}d^2$), while the **plate** fails in **shear** around the cylindrical wall of the punched slug ($A_s = \\pi d t$ — circumference times thickness!).",
              "application": "Used daily in sheet-metal fabrication of electrical panelboards and busbar bolt-hole punching dies.",
              "twist": "Students constantly swap the two areas! Remember: the slug pops out along its **side wall** (perimeter $\\pi d \\times t$), whereas the punch stem carries axial compression on its **end circle** ($\\tfrac{\\pi}{4}d^2$).",
              "problem": "Contrast the stressed area for punch **crushing** versus plate **punching shear**.",
              "answer": "Punch crushing acts on the circular cross-section **$A_c = \\frac{\\pi}{4}d^2$**; plate punching shear acts around the cylindrical wall **$A_s = \\pi d t$**."
            },
            {
              "term": "Why Cylindrical Tanks Split Lengthwise (Hoop = 2× Longitudinal)",
              "tag": "Pressure Vessels",
              "meaning": "Inside a thin pressurized pipe or boiler cylinder, circumferential **hoop stress** ($\\sigma_h = pd/(2t)$) is **EXACTLY TWICE** the lengthwise **longitudinal stress** ($\\sigma_L = pd/(4t)$). When overpressurized, the cylinder rips open along a **longitudinal (lengthwise) seam**—never cleanly around the middle!",
              "application": "Explains why steel penstocks and welded gas pipelines inspect longitudinal weld seams far more strictly than circumferential butt welds, and why boilers need twice the hoop reinforcement.",
              "twist": "Never use $pd/(4t)$ to find the maximum allowable pressure of a cylinder (unless explicitly told a circumferential seam is weaker than half the plate strength)—always use **$\\sigma_h = pd/(2t)$**!",
              "problem": "Why do over-pressurized cylindrical tanks split lengthwise along the cylinder rather than popping the end caps off?",
              "answer": "Circumferential hoop stress ($pd/2t$) is **$2\\times$ larger** than longitudinal stress ($pd/4t$)."
            },
            {
              "term": "Beam Bending vs. Transverse Shear Peaks (Opposite Locations!)",
              "tag": "Beam Theory",
              "meaning": "Inside a loaded horizontal beam, **bending normal stress** ($\\sigma = My/I$) is **$0$ at the neutral axis** and hits **MAXIMUM at the outer top & bottom edges**. Meanwhile, **transverse shear stress** ($\\tau = VQ/(Ib)$) does the exact opposite: **$0$ at the outer top & bottom edges** and **MAXIMUM right at the neutral axis**!",
              "application": "That is why steel **I-beams** put thick wide flanges at the top and bottom (to fight peak bending $\\sigma$) and a thin vertical web through the middle (to carry peak shear $\\tau$ efficiently).",
              "twist": "On a rectangular timber beam, maximum shear is **$1.5\\times$** average shear ($3V/(2A)$), NOT $V/A$—and on a solid circular shaft in bending, maximum transverse shear is **$4V/(3A)$** at the centerline!",
              "problem": "Where in a rectangular beam cross-section do bending stress and transverse shear stress each reach their maximum?",
              "answer": "**Bending** peaks at the **outer top/bottom fibers** ($0$ at neutral axis); **transverse shear** peaks at the **neutral axis** ($0$ at outer fibers)."
            },
            {
              "term": "Mohr's Circle Principal Planes (Zero Shear) & Weak-Axis Buckling ($I_{\\min}$)",
              "tag": "Failure Criteria",
              "meaning": "On the two **principal planes** found at the left and right tips of Mohr's circle ($\\sigma_1, \\sigma_2$), **shear stress is ALWAYS ZERO**—and maximum in-plane shear acts on planes rotated **$45^\\circ$ physically** ($90^\\circ$ on Mohr's circle) away from the principal planes. Separately, an unbraced slender column ALWAYS buckles about its **weakest axis ($I_{\\min}$)**.",
              "application": "Explains why brittle cast-iron shafts twisted in pure torsion fracture cleanly on a $45^\\circ$ spiral (maximum principal tension), whereas ductile steel shafts shear flat across $90^\\circ$ (maximum shear).",
              "twist": "Two rapid-fire checks: (1) Angles on Mohr's circle are **$2\\theta$** (double the real physical angle); (2) An unbraced rectangular $50\\times 100\\text{ mm}$ column ALWAYS buckles using $I_{\\min} = \\tfrac{1}{12}(100)(50^3)$, NOT $\\tfrac{1}{12}(50)(100^3)$!",
              "problem": "What is the shear stress on Mohr's Circle principal planes, and which moment of inertia governs column buckling?",
              "answer": "Shear stress is **zero** on principal planes; an unbraced column always buckles about its **weak axis ($I_{\\min}$)**."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
