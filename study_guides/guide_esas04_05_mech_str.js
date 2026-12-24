window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "esas-04-05",
  "subject": "ESAS",
  "code": "ESAS 04 & 05",
  "title": "Engineering Mechanics & Strength of Materials",
  "subtitle": "A plain-English guide to Statics (forces, moments, trusses, friction, centroids, and inertia), Dynamics (straight-line motion, projectiles, curved paths, energy, collisions, and rotation), and Strength of Materials (stress, strain, thermal effects, pressure vessels, shaft torsion, beams, Mohr's circle, and column buckling).",
  "examTag": "PRC BEE Res. 40, s. 2024 · ESAS 04 & 05",
  "readMinutes": 34,
  "practiceHash": "#/ESAS/Engineering%20Mechanics%20%26%20Strength%20of%20Materials",
  "intro": "Engineering Mechanics (ESAS 04) explains how external pushes, pulls, and twists either balance on stationary structures or accelerate moving machines. Strength of Materials (ESAS 05) looks inside those same metal bars, shafts, pipes, beams, and columns to show whether they stretch, twist, bend, or fail under load. Every card below provides plain-English variable keys, step-by-step solving rules, common exam variations, and fully worked solutions where every unit conversion and intermediate calculation is written out clearly.",
  "sections": [
    {
      "id": "statics-core",
      "heading": "1. Engineering Statics: Forces, Equilibrium, Friction, Centroids & Inertia",
      "lead": "In Engineering Statics, nothing speeds up and nothing begins to spin. Every push in one direction is balanced by an equal push in the opposite direction, and every clockwise twist is balanced by an equal counterclockwise twist.",
      "blocks": [
        {
          "type": "table",
          "caption": "Two-Dimensional Structural Supports, Reaction Counts & Distributed Load Shortcuts",
          "headers": [
            "Support or Load Type",
            "Unknown Reactions or Equivalent Resultant",
            "How It Behaves & Board-Exam Reminder"
          ],
          "rows": [
            [
              "**Roller, Rocker, or Smooth Surface**",
              "**1 unknown reaction** (normal force $N$ perpendicular to the surface)",
              "Prevents motion into the surface, while still allowing sideways rolling and free pivoting."
            ],
            [
              "**Pin or Hinge Support**",
              "**2 unknown reactions** (horizontal $R_x$ and vertical $R_y$)",
              "Blocks sliding in every direction, while still allowing the beam or bar to pivot freely."
            ],
            [
              "**Fixed or Cantilever Wall**",
              "**3 unknown reactions** (horizontal $R_x$, vertical $R_y$, and resisting moment $M$)",
              "Locks the beam completely against sliding and twisting—a classic board-exam count of 3 reactions."
            ],
            [
              "**Uniformly Distributed Load (UDL)** of intensity $w$ over length $L$",
              "Single resultant force **$w L$** placed at the midpoint **$L/2$**",
              "Equals the rectangular area under the load diagram ($w \\times L$), acting straight through the rectangle's center."
            ],
            [
              "**Triangular Distributed Load** rising from $0$ to $w$ over length $L$",
              "Single resultant force **$w L / 2$** placed **$L/3$ from the tall end**",
              "Equals the triangular area under the load diagram ($\\frac{1}{2} w L$), acting at the triangle's one-third centroid nearer the heavy side."
            ]
          ],
          "problem": "How many unknown reaction components act at a **roller**, a **pin or hinge**, and a **fixed cantilever wall** in two-dimensional statics, and where does the resultant of a triangular load act?",
          "answer": "**Roller = 1** (normal force only), **Pin or hinge = 2** ($R_x$ and $R_y$), and **Fixed wall = 3** ($R_x$, $R_y$, and resisting moment $M$). A triangular load's resultant ($\\frac{1}{2}wL$) acts **$L/3$ from the tall end**.",
          "walkthrough": "Each unknown reaction corresponds to a motion that the support blocks in a two-dimensional (2D) plane: a roller stops motion into the surface (1 reaction), a pin stops sideways and vertical sliding (2 reactions), and a fixed cantilever wall stops sliding and rotation (3 reactions).\nCounting unknowns tells you whether the three planar equilibrium equations ($\\sum F_x = 0$, $\\sum F_y = 0$, and $\\sum M = 0$) suffice to solve the structure (statically determinate). For a distributed load, replace the spread-out push with one force equal to the load area acting at its centroid—which for a triangle sits one-third of the length ($L/3$) from the tall end."
        },
        {
          "type": "concept",
          "title": "Resultants, Moments, Two-Dimensional Equilibrium & Friction",
          "body": "Begin every Statics problem by sketching a clean **Free-Body Diagram (FBD)**. Mentally cut the object free from the floor, walls, and cables around it, draw every external push or pull acting directly on the object, and replace each support with its unknown reaction arrows. Break angled forces into horizontal ($x$) and vertical ($y$) parts, and choose your moment pivot right where two unknown forces cross so both unknowns drop out of your equation automatically.",
          "formulas": [
            {
              "label": "Resultant of Two Forces (Parallelogram Law)",
              "eq": "R = \\sqrt{F_1^2 + F_2^2 + 2 F_1 F_2 \\cos\\theta}",
              "diagram": {
                "id": "mech-parallelogram-moment",
                "caption": "The parallelogram construction places two forces tail to tail to form their resultant diagonal, while the lever-arm sketch shows how only the perpendicular force component creates a turning moment about a pivot."
              },
              "vars": [
                [
                  "$R$",
                  "magnitude of the single combined resultant force that replaces both pulls, in newtons (N) or pounds (lb)"
                ],
                [
                  "$F_1, F_2$",
                  "magnitudes of the two concurrent forces pulling at the same point, in newtons (N) or pounds (lb)"
                ],
                [
                  "$\\theta$",
                  "angle measured directly between the two force tails ($0^\\circ$ means pointing the same way, and $180^\\circ$ means pointing directly opposite)"
                ]
              ],
              "steps": [
                "Verify that $\\theta$ is the angle between the two forces when drawn tail to tail. Watch the sign carefully: the Parallelogram Law uses a **plus sign** ($+ 2 F_1 F_2 \\cos\\theta$), whereas the triangle Law of Cosines uses a minus sign with the supplementary interior angle.",
                "Square both force magnitudes, compute the cross term $2 F_1 F_2 \\cos\\theta$ (remembering that $\\cos\\theta$ turns negative whenever $\\theta$ is wider than $90^\\circ$), sum everything inside the square root, and take the root to find $R$.",
                "Whenever three or more forces act at the same point, skip the Parallelogram Law and add rectangular components instead: compute $R_x = \\sum F_x$ and $R_y = \\sum F_y$, then combine them with $R = \\sqrt{R_x^2 + R_y^2}$."
              ],
              "variations": [
                "**Maximum and minimum resultant:** Two forces produce their largest combined pull ($F_1 + F_2$) when they pull together at $\\theta = 0^\\circ$, and their smallest combined pull ($|F_1 - F_2|$) when they fight directly opposite each other at $\\theta = 180^\\circ$.",
                "**Famous $120^\\circ$ equal-force shortcut:** Whenever two equal forces ($F_1 = F_2 = F$) meet at $\\theta = 120^\\circ$, their resultant magnitude is always exactly $R = F$, because $\\cos 120^\\circ = -0.5$ cancels one full $F^2$ term inside the square root.",
                "**Equilibrant force:** The single force needed to hold a system completely still has the exact same magnitude $R$ as the resultant, but points $180^\\circ$ in the opposite direction so the net force drops to zero."
              ],
              "example": "Picture two equal $100\\text{ N}$ guy wires pulling on the top of a utility pole at $\\theta = 120^\\circ$ apart (as an everyday analogy, think of two friends pulling ropes from the same crate corner at a wide angle so their sideways pulls partly cancel—keeping in mind that this formula strictly treats two concurrent forces acting at one point, not twisting forces). Squaring and adding gives $100^2 + 100^2 = 20{,}000$, while $2(100)(100)(-0.5) = -10{,}000$, leaving $R = \\sqrt{10{,}000} =$ **$100\\text{ N}$**.",
              "problem": "Two equal **$100\\text{ N}$** guy-wire tensions pull a pole at **$120^\\circ$** apart. Find the magnitude of their resultant force $R$.",
              "answer": "**$100\\text{ N}$**.",
              "walkthrough": "Given two concurrent forces $F_1 = 100\\text{ N}$ and $F_2 = 100\\text{ N}$ separated tail to tail by $\\theta = 120^\\circ$, the Parallelogram Law applies directly.\nSubstitute with units: $R = \\sqrt{(100\\text{ N})^2 + (100\\text{ N})^2 + 2(100\\text{ N})(100\\text{ N})\\cos 120^\\circ}$. First sum the squares: $100^2 + 100^2 = 10{,}000 + 10{,}000 = 20{,}000\\text{ N}^2$. Using $\\cos 120^\\circ = -0.5$, the cross term is $2(100)(100)(-0.5) = -10{,}000\\text{ N}^2$.\nCombine under the root: $20{,}000 - 10{,}000 = 10{,}000\\text{ N}^2$, so $R = \\sqrt{10{,}000} = 100\\text{ N}$. Sanity check: $100\\text{ N}$ sits cleanly between the minimum ($0\\text{ N}$ at $180^\\circ$) and maximum ($200\\text{ N}$ at $0^\\circ$)."
            },
            {
              "label": "Moment of a Force & Varignon's Theorem",
              "eq": "M_O = F d_\\perp = x F_y - y F_x",
              "vars": [
                [
                  "$M_O$",
                  "turning effect (moment or torque) about pivot point $O$, measured in newton-meters ($\\text{N}\\cdot\\text{m}$) or pound-feet ($\\text{lb}\\cdot\\text{ft}$), with counterclockwise (CCW) taken as positive"
                ],
                [
                  "$F$",
                  "magnitude of the applied force in newtons (N) or pounds (lb)"
                ],
                [
                  "$d_\\perp$",
                  "perpendicular lever-arm distance measured at a $90^\\circ$ right angle from pivot $O$ to the force's line of action, in meters (m) or feet (ft)"
                ],
                [
                  "$F_x, F_y$",
                  "horizontal and vertical components of force $F$ acting at coordinates $(x, y)$ measured from pivot $O$"
                ]
              ],
              "steps": [
                "Choose a consistent rotational sign convention at the start of the problem—normally **counterclockwise (CCW) is positive** and **clockwise (CW) is negative**—so every turning effect adds or subtracts cleanly.",
                "When a force pulls at an awkward angle, apply **Varignon's Theorem**: split the force into horizontal $F_x$ and vertical $F_y$, find the simple straight horizontal or vertical distance from the pivot to each component, and add their signed moments instead of hunting for a slanted perpendicular arm.",
                "Remember the zero-moment shortcut: any force whose line of action points straight through pivot $O$ has a perpendicular lever arm of zero ($d_\\perp = 0$) and produces **zero turning moment**."
              ],
              "variations": [
                "**Varignon's Theorem in plain words:** The turning moment of a combined force about any pivot point always equals the algebraic sum of the turning moments of its individual components about that exact same pivot.",
                "**Pure force couple:** Two equal, parallel, opposite forces separated by perpendicular distance $d$ create a pure twist $M = F d$ that produces the exact same turning effect about every point on the rigid body, making a couple a free vector.",
                "**Three-dimensional (3D) cross-product form:** In space statics, moment is computed with the vector cross product $\\vec{M}_O = \\vec{r} \\times \\vec{F}$, where the position vector $\\vec{r}$ from the pivot to the force must always come first because reversing the order flips the sign."
              ],
              "example": "As an everyday analogy, pushing a heavy door near its outer handle swings it easily, while pulling straight outward from the hinges turns it not at all (this mental picture illustrates perpendicular leverage, while rigid-body statics uses the exact formula $M_O = F d_\\perp$). When an $80\\text{ N}$ force pulls at $30^\\circ$ above a $2.0\\text{ m}$ horizontal wrench, the horizontal pull points straight through the bolt ($M = 0$), while the vertical pull $F_y = 80\\sin 30^\\circ = 40\\text{ N}$ creates $M = 40 \\times 2.0 =$ **$80\\text{ N}\\cdot\\text{m}$**.",
              "problem": "An **$80\\text{ N}$** force pulls at **$30^\\circ$** above the handle of a **$2.0\\text{ m}$** horizontal wrench. Use Varignon's Theorem to find torque about the bolt.",
              "answer": "**$80\\text{ N}\\cdot\\text{m}$**.",
              "walkthrough": "Given $F = 80\\text{ N}$ pulling at $30^\\circ$ above a horizontal handle of length $x = 2.0\\text{ m}$ ($y = 0$), Varignon's Theorem lets us split $F$ instead of finding a slanted lever arm.\nThe horizontal part $F_x = 80\\cos 30^\\circ = 69.28\\text{ N}$ runs straight through the bolt ($y = 0$), creating $0\\text{ N}\\cdot\\text{m}$ of moment. The vertical part is $F_y = 80\\sin 30^\\circ = 80(0.5) = 40\\text{ N}$, acting perpendicular to the $2.0\\text{ m}$ handle.\nMultiply force by perpendicular arm: $M_O = (2.0\\text{ m})(40\\text{ N}) = 80\\text{ N}\\cdot\\text{m}$ (counterclockwise positive if the handle extends right). Sanity check: this is exactly half the $90^\\circ$ peak ($160\\text{ N}\\cdot\\text{m}$), matching $\\sin 30^\\circ = 0.5$."
            },
            {
              "label": "Two-Dimensional Rigid-Body Equilibrium & Lami's Theorem",
              "eq": "\\begin{aligned} \\sum F_x &= 0, \\quad \\sum F_y = 0, \\quad \\sum M_O = 0 \\\\ \\frac{F_1}{\\sin\\alpha} &= \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma} \\end{aligned}",
              "vars": [
                [
                  "$\\sum F_x, \\sum F_y$",
                  "algebraic sums of all horizontal and vertical forces acting on the isolated free body, both equal to zero when the body does not accelerate"
                ],
                [
                  "$\\sum M_O$",
                  "algebraic sum of all turning moments about any chosen pivot point $O$, equal to zero when the body does not start rotating"
                ],
                [
                  "$\\alpha, \\beta, \\gamma$",
                  "angles located directly opposite forces $F_1$, $F_2$, and $F_3$ (each measured between the other two force arrows) in **Lami's Theorem**"
                ]
              ],
              "steps": [
                "Sketch a complete **Free-Body Diagram (FBD)** showing every applied load and replacing each support with its exact reaction arrows (1 for a roller, 2 for a pin, and 3 for a fixed wall).",
                "Write $\\sum M = 0$ first about the **pin support** (or whichever joint has the most unknown forces passing through it) so those unknowns have zero lever arm and disappear immediately, letting you solve the opposite reaction in one clean step.",
                "Apply $\\sum F_x = 0$ and $\\sum F_y = 0$ to solve the remaining reactions. Whenever an equilibrium problem has **exactly three concurrent forces** meeting at one point (such as a weight hanging from two angled ropes), jump straight to **Lami's Theorem**."
              ],
              "variations": [
                "**Three-force equilibrium rule:** Whenever a rigid body stays in equilibrium under exactly three non-parallel forces, their lines of action must be **concurrent** (all three lines meet at one shared point) and their vectors form a closed triangle.",
                "**Method of Joints for trusses:** Treat each truss pin as a small particle in equilibrium using $\\sum F_x = 0$ and $\\sum F_y = 0$, always starting at a joint that has at most **two** unknown bar forces.",
                "**Method of Sections for trusses:** When an exam asks for just one interior truss bar, slice cleanly through the truss (cutting at most **three** unknown bars) and take moments about the point where the other two cut bars intersect so your target bar solves in one equation."
              ],
              "example": "Imagine a $6.0\\text{ m}$ simply supported beam carrying a $1{,}200\\text{ N}$ load placed $2.0\\text{ m}$ from left pin $A$. Summing moments about pin $A$ removes $R_A$ and gives $R_B(6.0) = 1{,}200(2.0)$, so $R_B =$ **$400\\text{ N}$**; vertical force balance then gives $R_A = 1{,}200 - 400 =$ **$800\\text{ N}$**.",
              "problem": "A **$6.0\\text{ m}$** simply supported beam carries a **$1{,}200\\text{ N}$** point load located **$2.0\\text{ m}$** from left pin $A$. Find vertical support reactions $R_A$ and $R_B$.",
              "answer": "**$R_A = 800\\text{ N}$** and **$R_B = 400\\text{ N}$**.",
              "walkthrough": "Given a $6.0\\text{ m}$ beam with left pin $A$, right roller $B$, and a downward $1{,}200\\text{ N}$ load $2.0\\text{ m}$ from $A$, two-dimensional (2D) equilibrium applies (with $A_x = 0$ since no horizontal load acts).\nTaking counterclockwise (CCW) as positive, sum moments about pin $A$ so $R_A$ vanishes: $R_B(6.0\\text{ m}) - (1{,}200\\text{ N})(2.0\\text{ m}) = 0$. Multiply $1{,}200 \\times 2.0 = 2{,}400\\text{ N}\\cdot\\text{m}$, giving $R_B = 2{,}400 / 6.0 = 400\\text{ N}$ upward.\nThen vertical balance ($\\sum F_y = 0$) gives $R_A = 1{,}200 - 400 = 800\\text{ N}$ upward. Sanity check: the load is twice as close to $A$ ($2\\text{ m}$) as to $B$ ($4\\text{ m}$), so $A$ carries twice as much load, and $800 + 400 = 1{,}200\\text{ N}$."
            },
            {
              "label": "Static Friction, Kinetic Friction & Angle of Repose",
              "eq": "\\begin{aligned} f_s &\\le \\mu_s N, \\quad f_k = \\mu_k N \\\\ \\tan\\phi &= \\mu_s \\end{aligned}",
              "vars": [
                [
                  "$f_s, f_k$",
                  "static friction (for a stationary object; it self-adjusts up to the ceiling $\\mu_s N$) and kinetic friction (for a sliding object, fixed at $\\mu_k N$), in newtons (N)"
                ],
                [
                  "$\\mu_s, \\mu_k$",
                  "dimensionless coefficients of static and kinetic friction, where static grip is always stronger than sliding friction ($\\mu_s > \\mu_k$) and dry Coulomb friction does not depend on apparent contact area"
                ],
                [
                  "$N$",
                  "normal force pushing perpendicular to the contact surface in newtons (N); on a ramp tilted at angle $\\theta$ with no extra angled push, $N = m g \\cos\\theta$"
                ],
                [
                  "$\\phi$",
                  "angle of static friction, which also equals the **angle of repose**—the steepest ramp angle before a resting block begins to slide"
                ]
              ],
              "steps": [
                "Solve for the normal force $N$ first using equilibrium perpendicular to the surface ($\\sum F_\\perp = 0$). Watch carefully for any angled push pressing downward into the floor, which raises $N$, or an upward pull that lowers $N$.",
                "Calculate the **maximum possible static grip** (limiting friction) using $f_{s,\\max} = \\mu_s N$.",
                "Compare the applied sideways push $P$ with $f_{s,\\max}$. If $P \\le f_{s,\\max}$, the object stays completely at rest and actual static friction equals **$P$**—not $\\mu_s N$. Only when $P > f_{s,\\max}$ does the object break loose and slide with kinetic friction $f_k = \\mu_k N$."
              ],
              "variations": [
                "**Ramp slip check:** A block resting on an incline of angle $\\theta$ starts sliding on its own only if $\\tan\\theta > \\mu_s$. For example, on a $30^\\circ$ ramp with $\\mu_s = 0.50$, $\\tan 30^\\circ = 0.577$ exceeds $0.50$, so the block slips.",
                "**Pulling upward compared with pushing downward at angle $\\theta$:** Pulling slightly upward lifts part of the block's weight off the floor, reducing $N$ and lowering friction; pushing downward presses harder into the floor, increasing $N$ and making the block harder to budge.",
                "**Steady sliding down an incline:** If a block slides down a ramp at constant speed (zero acceleration), the downhill component of weight balances kinetic friction exactly, giving $\\mu_k = \\tan\\theta$ directly."
              ],
              "example": "A $100\\text{ kg}$ crate ($\\mu_s = 0.40$) rests on a flat warehouse floor, so its normal force is $981\\text{ N}$ and its maximum static grip is $f_{s,\\max} = 0.40(981) = 392.4\\text{ N}$. If you push sideways with only $250\\text{ N}$, the crate stays stationary and actual static friction equals just **$250\\text{ N}$** rather than $392.4\\text{ N}$.",
              "trap": "Never plug $f_s = \\mu_s N$ automatically before checking whether the object is actually on the verge of slipping! Whenever the applied push is smaller than $\\mu_s N$, friction only pushes back hard enough to match the applied force.",
              "problem": "**Decision Pair (Static Equilibrium versus Impending Motion):** A **$100\\text{ kg}$** crate ($\\mu_s = 0.40$) rests on a flat floor and is pushed sideways with **$250\\text{ N}$**. What is the actual friction force acting on the crate?",
              "answer": "**$250\\text{ N}$** (not $392.4\\text{ N}$).",
              "walkthrough": "Given $m = 100\\text{ kg}$, $\\mu_s = 0.40$, a flat floor, $g = 9.81\\text{ m/s}^2$, and a horizontal push $P = 250\\text{ N}$, always test $P$ against the maximum static grip $f_{s,\\max} = \\mu_s N$ before assuming slipping.\nStep 1: On a flat floor, $N = m g = (100\\text{ kg})(9.81\\text{ m/s}^2) = 981\\text{ N}$. Step 2: Maximum static friction is $f_{s,\\max} = 0.40 \\times 981\\text{ N} = 392.4\\text{ N}$.\nStep 3: Because $250\\text{ N} < 392.4\\text{ N}$, the crate stays still and horizontal equilibrium ($\\sum F_x = 0$) sets actual friction equal to the push: $f_s = 250\\text{ N}$ opposite $P$. Sanity check: $392.4\\text{ N}$ of friction against a $250\\text{ N}$ push would make the crate accelerate backward!"
            },
            {
              "label": "Belt & Capstan Friction",
              "eq": "\\frac{T_1}{T_2} = e^{\\mu \\theta}",
              "vars": [
                [
                  "$T_1$",
                  "tight-side (larger) tension force in the belt or rope, in newtons (N) or pounds (lb)"
                ],
                [
                  "$T_2$",
                  "slack-side (smaller) tension force in the belt or rope, in the same force unit as $T_1$"
                ],
                [
                  "$\\mu$",
                  "dimensionless coefficient of friction between the belt or rope and the drum or fixed post"
                ],
                [
                  "$\\theta$",
                  "total angle of contact wrap measured strictly in **radians (rad)**, where $1$ full turn equals $2\\pi\\text{ rad}$ and $180^\\circ$ equals $\\pi\\text{ rad}$"
                ]
              ],
              "steps": [
                "Convert the wrap angle from degrees or full turns into **radians (rad)** before touching the exponential function: multiply full turns by $2\\pi$, or multiply degrees by $\\pi / 180$.",
                "Compute the friction multiplier $e^{\\mu \\theta}$. Notice that the drum or post radius $R$ cancels out completely from the derivation—only the friction coefficient $\\mu$ and total wrap angle $\\theta$ matter.",
                "Place the **larger** tension in the numerator ($T_1$). To keep a hanging weight $W$ from slipping downward, friction helps your hand, so $W$ is the tight side ($P_{\\min} = W / e^{\\mu \\theta}$). To pull $W$ upward, friction fights your hand, so your pull becomes the tight side ($P_{\\max} = W e^{\\mu \\theta}$)."
              ],
              "variations": [
                "**Full stationary holding range:** A rope wrapped around a fixed post holds weight $W$ completely stationary for any pulling force $P$ inside the range $\\dfrac{W}{e^{\\mu \\theta}} \\le P \\le W e^{\\mu \\theta}$.",
                "**Power transmitted by a flat belt drive:** The net turning torque on a pulley of radius $R$ is $(T_1 - T_2) R$, and the transmitted mechanical power at belt speed $v_{\\text{belt}}$ is $P = (T_1 - T_2) v_{\\text{belt}}$.",
                "**Alternative board-book notation ($T_2 / T_1 = e^{\\mu\\beta}$):** Many reviewers swap the labels so **$T_2$** is the tight side, **$T_1$** is the slack side, and **$\\beta$** is the wrap angle in **radians**—writing **$T_2 / T_1 = e^{\\mu\\beta}$**. Always check which tension is larger and keep the contact angle strictly in radians!",
                "**Why extra wraps multiply grip dramatically:** Because the ratio grows exponentially with $\\theta$, even a modest friction coefficient of $\\mu = 0.20$ wrapped just $1.5$ full turns ($3\\pi\\text{ rad}$) multiplies your holding power by $6.59$ times—the exact reason dockworkers can hold a massive ship with a few turns of rope around a bollard."
              ],
              "example": "Wrapping a rope $1.5$ full turns ($\\theta = 1.5 \\times 2\\pi = 3\\pi \\approx 9.4248\\text{ rad}$) around a post with $\\mu_s = 0.20$ gives an exponential multiplier of $e^{0.20 \\times 9.4248} = e^{1.885} =$ **$6.59$**, so a hanging weight $W$ stays motionless for any pull between **$0.152\\,W$** and **$6.59\\,W$**.",
              "trap": "Never plug degrees (such as $180$ or $540$) directly into $e^{\\mu \\theta}$! Typing $e^{0.2 \\times 540}$ overflows your calculator because the formula is derived from calculus and strictly requires $\\theta$ in **radians**.",
              "problem": "A rope wraps **$1.5$ full turns** ($\\theta = 3\\pi\\text{ rad}$) around a fixed post ($\\mu_s = 0.20$). Find the holding ratio $e^{\\mu\\theta}$ and the safe pull range $P$ to keep weight $W$ stationary.",
              "answer": "Ratio **$6.59$**; safe range **$0.152\\,W \\le P \\le 6.59\\,W$**.",
              "walkthrough": "Given $1.5$ full rope turns around a post with $\\mu_s = 0.20$ holding weight $W$, capstan friction ($T_1 / T_2 = e^{\\mu \\theta}$) applies and requires $\\theta$ in radians.\nStep 1: Convert turns to radians: $\\theta = 1.5 \\times 2\\pi = 3\\pi \\approx 9.4248\\text{ rad}$. Step 2: Multiply $\\mu_s \\theta = 0.20 \\times 9.4248 = 1.8850$, then evaluate $e^{1.8850} = 6.586 \\approx 6.59$.\nStep 3: To keep $W$ from falling, $W$ is the tight side $T_1$, giving $P_{\\min} = W / 6.586 = 0.152\\,W$. To keep from lifting $W$, your pull is $T_1$, giving $P_{\\max} = 6.59\\,W$. Sanity check: the safe range spans symmetrically below and above $1.0\\,W$ by the exact factor $6.59$."
            },
            {
              "label": "Belt Friction & Power Transmission ($T_2 / T_1 = e^{\\mu\\beta}$)",
              "eq": "\\frac{T_2}{T_1} = e^{\\mu \\beta}, \\quad P = (T_2 - T_1) v",
              "vars": [
                [
                  "$T_2, T_1$",
                  "tight-side (larger) belt tension $T_2$ and slack-side (smaller) belt tension $T_1$, in newtons (N)"
                ],
                [
                  "$\\mu$",
                  "dimensionless static friction coefficient between the belt and pulley rim"
                ],
                [
                  "$\\beta$",
                  "angle of contact wrap on the **smaller** pulley (the one that slips first!), strictly in **radians (rad)**"
                ],
                [
                  "$P, v$",
                  "transmitted mechanical belt power in watts (W) and linear belt speed $v = r\\omega$ in meters per second (m/s)"
                ]
              ],
              "steps": [
                "Convert contact wrap angle $\\beta$ into **radians** ($180^\\circ = \\pi\\text{ rad}$), always using the **smaller pulley's** wrap angle when two pulleys have different sizes.",
                "Multiply the slack-side tension $T_1$ by $e^{\\mu\\beta}$ to find the maximum tight-side tension $T_2$ just before slipping starts.",
                "Subtract $(T_2 - T_1)$ and multiply by belt speed $v$ (in $\\text{m/s}$) to obtain power transmitted in watts (divide by $1{,}000$ for kilowatts)."
              ],
              "variations": [
                "**Same equation as capstan friction:** Whether a reviewer labels the tight side $T_1$ or $T_2$, the rule never changes: $\\dfrac{\\text{tight tension}}{\\text{slack tension}} = e^{\\mu \\times \\text{wrap angle (rad)}}$."
              ],
              "example": "A flat belt wraps $\\beta = \\pi\\text{ rad}$ ($180^\\circ$) around a pulley ($\\mu = 0.30$) at $v = 10\\text{ m/s}$ with slack tension $T_1 = 400\\text{ N}$. The grip factor is $e^{0.30\\pi} = 2.5663$, giving tight tension $T_2 = 1{,}026.5\\text{ N}$ and power $P = (1{,}026.5 - 400)(10) =$ **`6.27 kW`**.",
              "trap": "Always evaluate $e^{\\mu\\beta}$ with $\\beta$ in **radians**, and never plug $(T_2 + T_1)$ into the power formula—only the **net difference** $(T_2 - T_1)$ turns the pulley!",
              "problem": "A flat belt running at **$v = 10\\text{ m/s}$** wraps **$\\beta = 180^\\circ$ ($\\pi\\text{ rad}$)** around a pulley with **$\\mu = 0.30$**. If slack-side tension is **$T_1 = 400\\text{ N}$**, find the maximum tight-side tension $T_2$ and transmitted power $P$.",
              "answer": "**$T_2 = 1{,}026.5\\text{ N}$** and **$P = 6.27\\text{ kW}$**.",
              "walkthrough": "We are given belt speed $v = 10\\text{ m/s}$, wrap angle $\\beta = 180^\\circ = \\pi\\text{ rad} \\approx 3.1416\\text{ rad}$, friction coefficient $\\mu = 0.30$, and slack-side tension $T_1 = 400\\text{ N}$. Step 1: Compute the exponent $\\mu\\beta = 0.30 \\times 3.1416 = 0.9425$, then evaluate the exponential multiplier $e^{0.9425} = 2.5663$. Step 2: Multiply by the slack tension to find the tight-side tension at impending slip: $T_2 = 400 \\times 2.5663 = 1{,}026.53\\text{ N}$ (rounds to $1{,}026.5\\text{ N}$). Step 3: Find the net pulling force driving the pulley: $T_2 - T_1 = 1{,}026.53 - 400 = 626.53\\text{ N}$. Step 4: Multiply net force by linear belt speed to get power: $P = (626.53\\text{ N})(10\\text{ m/s}) = 6{,}265.3\\text{ W} = 6.27\\text{ kW}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Centroids, Area Moment of Inertia & Parallel-Axis Theorem",
          "body": "The **centroid** is the exact geometric center of a flat shape—as an everyday analogy, imagine balancing a uniform sheet of cardboard horizontally on the tip of a pencil, while remembering that the mathematical centroid depends purely on area geometry even without mass. The **area moment of inertia ($I$)** measures how far a beam's cross-sectional material sits away from its bending axis. Because height is cubed, pushing material farther from the middle stiffens a beam dramatically, which is why steel I-beams concentrate wide flanges at their top and bottom edges.",
          "formulas": [
            {
              "label": "Centroids & Center of Mass of Composite Shapes",
              "eq": "\\bar{x} = \\frac{\\sum A_i x_i}{\\sum A_i}, \\quad \\bar{y} = \\frac{\\sum A_i y_i}{\\sum A_i}",
              "vars": [
                [
                  "$\\bar{x}, \\bar{y}$",
                  "horizontal and vertical coordinates of the whole composite shape's centroid measured from your chosen reference origin"
                ],
                [
                  "$A_i$",
                  "area of simple sub-shape $i$, entered as a **negative** value whenever piece $i$ is a cut-out hole"
                ],
                [
                  "$x_i, y_i$",
                  "centroid coordinates of individual piece $i$, all measured from the exact same reference origin"
                ]
              ],
              "steps": [
                "Break any L-shaped, T-shaped, or perforated cross-section into familiar basic pieces such as rectangles, triangles, and circles.",
                "Pick one fixed coordinate origin (usually the bottom-left corner or an axis of symmetry), tabulate each piece's area $A_i$ and local center $(x_i, y_i)$, and give every cut-out hole a **negative** area $-A_i$.",
                "Compute the area-weighted averages $\\sum A_i x_i / \\sum A_i$ and $\\sum A_i y_i / \\sum A_i$. For separate point masses instead of flat areas, replace every area $A_i$ with mass $m_i$."
              ],
              "variations": [
                "**Right triangle:** Measured from the $90^\\circ$ corner, the centroid sits one-third along the base ($b/3$) and one-third up the height ($h/3$).",
                "**Semicircle of radius $r$:** Along the symmetry centerline, the centroid sits at height $\\dfrac{4r}{3\\pi}$ (approximately $0.4244\\,r$) above the flat diameter.",
                "**Trapezoid with parallel bottom base $b_1$, top base $b_2$, and height $h$:** Measured upward from bottom base $b_1$, the vertical centroid shortcut is $\\bar{y} = \\dfrac{h}{3}\\left(\\dfrac{b_1 + 2 b_2}{b_1 + b_2}\\right)$."
              ],
              "example": "A trapezoid has bottom base $b_1 = 4\\text{ m}$, top base $b_2 = 2\\text{ m}$, and height $h = 3\\text{ m}$. Using the trapezoid centroid shortcut from the wider bottom base gives $\\bar{y} = (3/3) \\times (4 + 4)/(4 + 2) = 8/6 =$ **$1.33\\text{ m}$**, sitting sensibly below the $1.50\\text{ m}$ midpoint because the lower half is wider.",
              "problem": "Find the vertical centroid height $\\bar{y}$ (measured from the longer base) of a trapezoid with bottom base **$b_1 = 4\\text{ m}$**, top base **$b_2 = 2\\text{ m}$**, and height **$h = 3\\text{ m}$**.",
              "answer": "**$1.33\\text{ m}$**.",
              "walkthrough": "Given bottom base $b_1 = 4\\text{ m}$, top base $b_2 = 2\\text{ m}$, and height $h = 3\\text{ m}$ (all in meters), apply the trapezoid centroid formula measured from $b_1$: $\\bar{y} = \\frac{h}{3} \\cdot \\frac{b_1 + 2 b_2}{b_1 + b_2}$.\nSubstitute the values: $\\bar{y} = \\frac{3}{3} \\cdot \\frac{4 + 2(2)}{4 + 2}$. Simplify each piece: $3 / 3 = 1\\text{ m}$, numerator $4 + 4 = 8\\text{ m}$, and denominator $4 + 2 = 6\\text{ m}$, yielding $\\bar{y} = 1 \\times (8 / 6) = 4 / 3 \\approx 1.33\\text{ m}$.\nSanity check: halfway up is $1.50\\text{ m}$, and because the bottom base is wider, the centroid sits below $1.50\\text{ m}$—matching a composite split of a $2 \\times 3$ rectangle plus a $2 \\times 3$ triangle: $[6(1.5) + 3(1.0)] / 9 = 12 / 9 = 1.33\\text{ m}$."
            },
            {
              "label": "Area Moment of Inertia of Basic Cross-Sections",
              "eq": "\\begin{aligned} I_{\\text{rect}} &= \\frac{b h^3}{12}, \\quad I_{\\text{tri}} = \\frac{b h^3}{36} \\\\ I_{\\text{circ}} &= \\frac{\\pi r^4}{4} = \\frac{\\pi D^4}{64} \\end{aligned}",
              "vars": [
                [
                  "$I$",
                  "centroidal area moment of inertia in $\\text{m}^4$, $\\text{mm}^4$, or $\\text{cm}^4$, always referenced to the axis passing through the shape's own centroid"
                ],
                [
                  "$b$",
                  "cross-section width running **parallel** to the bending axis (raised only to the first power)"
                ],
                [
                  "$h$",
                  "cross-section height standing **perpendicular** to the bending axis (gets **cubed** as $h^3$)"
                ],
                [
                  "$r, D$",
                  "radius and diameter of a solid circular cross-section (raised to the fourth power)"
                ]
              ],
              "steps": [
                "First locate the bending axis clearly: the dimension running parallel to that axis is $b$, and the dimension standing perpendicular to it is $h$—that perpendicular side is always the one that gets **cubed** ($h^3$).",
                "Select the matching centroidal denominator: divide by $12$ for a rectangle, by $36$ for a triangle, or use $\\pi D^4 / 64$ (equivalently $\\pi r^4 / 4$) for a solid circle.",
                "For a hollow tube or symmetric hollow box sharing the exact same centroid, simply subtract the empty inner inertia from the solid outer inertia: $I = I_{\\text{outer}} - I_{\\text{inner}}$."
              ],
              "variations": [
                "**Inertia about the base edge instead of the centroid:** For a rectangle about its bottom base, $I_b = \\dfrac{b h^3}{3}$; for a triangle about its bottom base, $I_b = \\dfrac{b h^3}{12}$.",
                "**Polar moment of inertia ($J$):** About an axis pointing straight out of the cross-section, $J = I_x + I_y$. For a solid circle, $J = \\dfrac{\\pi r^4}{2} = \\dfrac{\\pi D^4}{32}$, which governs circular shaft torsion.",
                "**Radius of gyration ($r_g$):** Defined as $r_g = \\sqrt{I / A}$, this length measures how effectively area is spread out and is used directly to compute column slenderness."
              ],
              "example": "A vertical rectangle $b = 6\\text{ cm}$ wide by $h = 10\\text{ cm}$ tall has $I_x = 6(10^3)/12 =$ **$500\\text{ cm}^4$**, slightly exceeding a solid $D = 10\\text{ cm}$ circle whose inertia is $I = \\pi(10^4)/64 =$ **$490.87\\text{ cm}^4$**.",
              "trap": "Never swap $b$ and $h$! Laying a $2\\text{ cm} \\times 10\\text{ cm}$ wooden joist flat instead of standing it upright cuts its bending stiffness by $(10 / 2)^2 = 25$ times.",
              "problem": "Compute the centroidal moment of inertia $I_x$ of a **$6\\text{ cm} \\times 10\\text{ cm}$** vertical rectangle, and compare it with a **$D = 10\\text{ cm}$** solid circular section.",
              "answer": "Rectangle: **$500\\text{ cm}^4$**; Circle: **$490.9\\text{ cm}^4$**.",
              "walkthrough": "Both shapes are $10\\text{ cm}$ tall and centered on the horizontal $x$-axis, so centroidal formulas apply directly in centimeters.\nFor the vertical rectangle ($b = 6\\text{ cm}$ parallel to the axis, $h = 10\\text{ cm}$ perpendicular), cube $h$ first: $10^3 = 1{,}000\\text{ cm}^3$. Then $I_x = b h^3 / 12 = 6(1{,}000) / 12 = 6{,}000 / 12 = 500\\text{ cm}^4$.\nFor the solid circle ($D = 10\\text{ cm}$), compute $D^4 = 10^4 = 10{,}000\\text{ cm}^4$, multiply by $\\pi$ to get $31{,}415.9\\text{ cm}^4$, and divide by $64$: $I = 490.87\\text{ cm}^4 \\approx 490.9\\text{ cm}^4$. Sanity check: despite smaller area ($60$ compared with $78.54\\text{ cm}^2$), the rectangle wins slightly because its full width reaches the top and bottom edges."
            },
            {
              "label": "Parallel-Axis Theorem (Steiner's Theorem / Transfer Formula)",
              "eq": "I = I_c + A d^2",
              "vars": [
                [
                  "$I$",
                  "area moment of inertia about any target axis parallel to the centroidal axis, in $\\text{cm}^4$ or $\\text{m}^4$"
                ],
                [
                  "$I_c$",
                  "moment of inertia specifically through the shape's **own centroid** (you must always start from this centroidal value)"
                ],
                [
                  "$A$",
                  "cross-sectional area of the shape, in $\\text{cm}^2$ or $\\text{m}^2$"
                ],
                [
                  "$d$",
                  "perpendicular transfer distance between the shape's centroidal axis and the new parallel axis, in cm or m"
                ]
              ],
              "steps": [
                "Calculate the shape's centroidal moment of inertia $I_c$ first—never start a transfer from an edge or arbitrary non-centroidal axis.",
                "Find the perpendicular distance $d = |y_{\\text{new}} - y_c|$ separating the shape's own centroid from the target parallel axis.",
                "Compute the transfer term $A d^2$ and add it to $I_c$. Because $A d^2$ is always positive, moving away from the centroid always **increases** $I$; the centroidal axis gives the minimum possible moment of inertia."
              ],
              "variations": [
                "**Built-up T-beams and I-beams:** First find the composite neutral axis $\\bar{y}$ of the whole beam, then sum $I_{\\text{total}} = \\sum (I_{c,i} + A_i d_i^2)$ over every flange and web piece using $d_i = |y_i - \\bar{y}|$.",
                "**Mass moment of inertia in Dynamics:** The exact same parallel-axis rule transfers rotational mass inertia of three-dimensional rigid bodies from the center of mass $G$ to any parallel hinge axis: $I_{\\text{mass}} = I_G + m d^2$.",
                "**Proving the rectangle base formula:** Shifting $I_c = \\frac{1}{12} b h^3$ by $d = h/2$ gives $I_{\\text{base}} = \\frac{1}{12} b h^3 + (b h)(h/2)^2 = \\frac{1}{12} b h^3 + \\frac{1}{4} b h^3 = \\frac{1}{3} b h^3$."
              ],
              "example": "Shifting the $6\\text{ cm} \\times 10\\text{ cm}$ rectangle ($I_c = 500\\text{ cm}^4$, area $A = 60\\text{ cm}^2$) downward by $d = 5\\text{ cm}$ to its bottom edge adds $A d^2 = 60(25) = 1{,}500\\text{ cm}^4$, producing $I_{\\text{base}} = 500 + 1{,}500 =$ **$2{,}000\\text{ cm}^4$**.",
              "trap": "You can never jump straight from one non-centroidal axis to another non-centroidal axis using $I_2 = I_1 + A d^2$! If given an edge inertia $I_1$, subtract $A d_1^2$ to return to the centroid $I_c$ first, then add $A d_2^2$ to reach the second axis.",
              "problem": "Shift the **$6\\text{ cm} \\times 10\\text{ cm}$** rectangle ($I_c = 500\\text{ cm}^4$, $A = 60\\text{ cm}^2$) by **$d = 5\\text{ cm}$** down to its base edge. Find $I_{\\text{base}}$.",
              "answer": "**$2{,}000\\text{ cm}^4$**.",
              "walkthrough": "Given $I_c = 500\\text{ cm}^4$ about the rectangle's centroid, area $A = 60\\text{ cm}^2$, and a parallel shift of $d = 5\\text{ cm}$ to its bottom edge, the Parallel-Axis Theorem ($I = I_c + A d^2$) applies directly because we start at the centroid.\nStep 1: Square the shift distance: $d^2 = (5\\text{ cm})^2 = 25\\text{ cm}^2$. Step 2: Multiply by area: $A d^2 = (60\\text{ cm}^2)(25\\text{ cm}^2) = 1{,}500\\text{ cm}^4$.\nStep 3: Add to centroidal inertia: $I_{\\text{base}} = 500 + 1{,}500 = 2{,}000\\text{ cm}^4$. Sanity check: shifting away from the centroid increased $I$, and the base-edge formula $b h^3 / 3 = 6(1{,}000) / 3 = 2{,}000\\text{ cm}^4$ matches exactly."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Hanging Cables: Parabolic (Bridge Load) versus Catenary (Self-Weight Wire)",
          "body": "Flexible cables—from suspension bridges to overhead electric transmission lines—cannot resist bending, so they carry loads purely in **tension**. When weight spreads uniformly per **horizontal** meter (like a flat bridge deck), the cable hangs in a **parabola**. When weight spreads uniformly along the **curved wire itself** (like a bare power conductor hanging under its own weight), it hangs in a **catenary** ($\\cosh$ curve).",
          "formulas": [
            {
              "label": "Parabolic Cable vs. Catenary Cable Sag & Tension",
              "eq": "\\begin{aligned} H &= \\frac{w L^2}{8 d}, \\quad T_{\\max} = \\sqrt{H^2 + \\left(\\frac{w L}{2}\\right)^2} \\quad (\\text{parabolic}) \\\\ y &= c\\cosh\\!\\left(\\frac{x}{c}\\right), \\quad c = \\frac{H}{w_0}, \\quad T_{\\max} = H + w_0 d \\quad (\\text{catenary}) \\end{aligned}",
              "vars": [
                [
                  "$H, T_{\\max}$",
                  "horizontal tension component (constant everywhere, equals tension at the lowest sag point!) and maximum cable tension occurring at the highest support tower, in newtons (N)"
                ],
                [
                  "$L, d$",
                  "horizontal span distance between equal-height supports and maximum vertical sag at midspan, both in meters (m)"
                ],
                [
                  "$w, w_0$",
                  "uniform load per horizontal meter ($w$, parabolic) or wire self-weight per meter of actual curved arc length ($w_0$, catenary), in $\\text{N/m}$"
                ],
                [
                  "$c$",
                  "catenary parameter $H / w_0$ in meters (m), giving the vertical height of the lowest point above the catenary directrix"
                ]
              ],
              "steps": [
                "Choose the cable model from how the load is distributed: uniform load per **horizontal** foot/meter (bridge deck or very shallow power span with sag $< 10\\%$ of span) uses the **parabolic** shortcut; heavy self-weight with deep sag uses the exact **catenary**.",
                "For a symmetric parabolic cable, compute lowest-point horizontal tension $H = w L^2 / (8 d)$, vertical support reaction $V = w L / 2$, and tower tension $T_{\\max} = \\sqrt{H^2 + V^2}$.",
                "For a symmetric catenary, measure $x$ horizontally from the lowest point ($x = L/2$ at a support): sag is $d = y - c = c[\\cosh(x/c) - 1]$, and maximum tower tension simplifies remarkably to $T_{\\max} = w_0 y = H + w_0 d$."
              ],
              "variations": [
                "**Parabolic cable arc length shortcut:** For shallow symmetric spans ($d/L < 0.1$), total wire length is approximately $s \\approx L + \\dfrac{8 d^2}{3 L}$.",
                "**Why sag-to-tension trades off on transmission lines:** Cutting sag $d$ in half **doubles** horizontal tension $H$ ($H \\propto 1/d$), which is why utility engineers leave controlled sag so conductors do not snap towers during cold weather or wind."
              ],
              "example": "A level $L = 100\\text{ m}$ span with sag $d = 5.0\\text{ m}$ and uniform load $w = 20\\text{ N/m}$ gives parabolic tension $H = 20(100^2)/(8\\cdot 5) =$ **`5,000 N`**, $V = 1{,}000\\text{ N}$, $T_{\\max} =$ **`5,099.0 N`**, and length $s \\approx$ **`100.67 m`**. By comparison, a catenary with $H = 5{,}000\\text{ N}$ and $w_0 = 20\\text{ N/m}$ ($c = 250\\text{ m}$) gives $d = 5.017\\text{ m}$ and $T_{\\max} = 5{,}100.3\\text{ N}$—agreeing within $0.4\\%$!",
              "trap": "Never use $H = w L^2 / (8 d)$ on a **deeply sagging** bare wire (where $d/L$ exceeds about $10\\%$), because extra wire hanging steeply near the towers adds more weight than a horizontal load counts—always switch to the exact catenary $\\cosh$ curve when sag is large.",
              "problem": "A **$100\\text{ m}$** level span carries **$w = 20\\text{ N/m}$** with midspan sag **$d = 5.0\\text{ m}$**. Using the **parabolic** model, find $H$, $T_{\\max}$, and approximate wire length $s$. Then check the **catenary** sag and $T_{\\max}$ for the same $H = 5{,}000\\text{ N}$ and $w_0 = 20\\text{ N/m}$.",
              "answer": "Parabolic: **$H = 5{,}000\\text{ N}$**, **$T_{\\max} = 5{,}099\\text{ N}$**, **$s \\approx 100.67\\text{ m}$**. Catenary check: **$d = 5.02\\text{ m}$**, **$T_{\\max} = 5{,}100\\text{ N}$**.",
              "walkthrough": "We are given level span $L = 100\\text{ m}$, uniform load $w = 20\\text{ N/m}$, and midspan sag $d = 5.0\\text{ m}$ (a shallow $5\\%$ sag-to-span ratio). Step 1 (Parabolic horizontal tension): $H = w L^2 / (8 d) = 20(100^2) / (8 \\times 5.0) = 200{,}000 / 40 = 5{,}000\\text{ N}$. Step 2 (Parabolic support tension): vertical reaction is $V = w L / 2 = 20(100)/2 = 1{,}000\\text{ N}$, so $T_{\\max} = \\sqrt{5{,}000^2 + 1{,}000^2} = \\sqrt{26{,}000{,}000} = 5{,}099.02\\text{ N}$ (about $5{,}099\\text{ N}$). Step 3 (Approximate length): $s \\approx 100 + 8(5.0^2)/(3 \\times 100) = 100 + 200/300 = 100.667\\text{ m}$. Step 4 (Catenary check at $x = 50\\text{ m}$): $c = H / w_0 = 5{,}000 / 20 = 250\\text{ m}$, so $d_{\\text{cat}} = 250[\\cosh(50/250) - 1] = 250(1.02007 - 1) = 5.017\\text{ m}$ and $T_{\\max,\\text{cat}} = 5{,}000 + 20(5.017) = 5{,}100.33\\text{ N}$—confirming that shallow transmission lines match the parabolic formula closely."
            }
          ]
        }
      ]
    },
    {
      "id": "dynamics-core",
      "heading": "2. Engineering Dynamics: Motion, Projectiles, Curves, Forces, Energy, Impact & Rotation",
      "lead": "Dynamics splits cleanly into two halves: Kinematics describes how an object moves using position, velocity, and acceleration, while Kinetics connects that motion to the forces, energy transfers, impacts, and torques causing it.",
      "blocks": [
        {
          "type": "concept",
          "title": "Rectilinear, Projectile & Curvilinear Motion (Kinematics)",
          "body": "Motion along a straight line uses three classic constant-acceleration formulas—or simple derivatives whenever position $x(t)$ is given as a changing formula of time. Projectile motion becomes easy once you separate it into two independent motions: steady horizontal coasting ($a_x = 0$) combined with vertical free fall ($a_y = -g$). Finally, rounding any curved bend always creates an inward **centripetal acceleration** $v^2 / r$ even when your speedometer needle never moves.",
          "formulas": [
            {
              "label": "Rectilinear Kinematics (Constant & Variable Acceleration)",
              "eq": "\\begin{aligned} v &= v_0 + a t, \\quad s = v_0 t + \\tfrac{1}{2}a t^2 \\\\ v^2 &= v_0^2 + 2 a s \\end{aligned}",
              "vars": [
                [
                  "$v_0, v$",
                  "initial and final straight-line velocities in meters per second (m/s); convert kilometers per hour (km/h) to m/s by dividing by $3.6$"
                ],
                [
                  "$a$",
                  "constant linear acceleration in $\\text{m/s}^2$; standard free-fall gravity is $g = 9.81\\text{ m/s}^2$ (or $32.2\\text{ ft/s}^2$)"
                ],
                [
                  "$s, t$",
                  "net straight-line displacement in meters (m) and elapsed time in seconds (s)"
                ]
              ],
              "steps": [
                "First verify whether acceleration is truly **constant**. If the problem hands you a polynomial such as $x = 4t^2 - 6t - 40$ or acceleration depending on time or position, switch to calculus: $v = dx/dt$ and $a = dv/dt = v\\,dv/dx$.",
                "For constant acceleration, list your three known quantities and one unknown from the five variables $(v_0, v, a, s, t)$, then pick whichever equation leaves out the single variable you neither know nor need.",
                "Commit to one sign convention (for example, positive upward or to the right, and negative downward or to the left) and attach signs consistently to velocity, acceleration, and displacement."
              ],
              "variations": [
                "**Average-velocity shortcut (no acceleration needed):** When acceleration is constant and you know $v_0$, $v$, and $t$, compute displacement straight away with $s = \\dfrac{v_0 + v}{2}\\,t$.",
                "**Net displacement compared with total distance:** If you throw a stone $10\\text{ m}$ straight up from a $30\\text{ m}$ cliff and it drops all the way to the canyon floor below, total path distance is $10 + 10 + 30 = 50\\text{ m}$, while net displacement is simply $30\\text{ m}$ downward ($-30\\text{ m}$).",
                "**Reading motion graphs:** The slope of a position–time ($x$–$t$) graph equals velocity, the slope of a velocity–time ($v$–$t$) graph equals acceleration, and the signed area under a velocity–time graph equals displacement."
              ],
              "example": "A car cruising at $v_0 = 10\\text{ m/s}$ speeds up steadily at $a = 2.0\\text{ m/s}^2$ for $t = 4.0\\text{ s}$. It gains $8.0\\text{ m/s}$ to reach $v =$ **$18\\text{ m/s}$** and covers $40 + 16 =$ **$56\\text{ m}$** along the road.",
              "problem": "A vehicle moving at **$10\\text{ m/s}$** accelerates uniformly at **$2.0\\text{ m/s}^2$** for **$4.0\\text{ s}$**. Find final speed $v$ and distance $s$.",
              "answer": "**$v = 18\\text{ m/s}$** and **$s = 56\\text{ m}$**.",
              "walkthrough": "Given $v_0 = 10\\text{ m/s}$, constant acceleration $a = 2.0\\text{ m/s}^2$, and $t = 4.0\\text{ s}$ (already in consistent meters and seconds), the uniform-acceleration kinematic formulas apply directly.\nStep 1: Final speed $v = v_0 + a t = 10 + (2.0)(4.0) = 10 + 8.0 = 18\\text{ m/s}$.\nStep 2: Distance $s = v_0 t + \\frac{1}{2} a t^2 = (10)(4.0) + 0.5(2.0)(4.0^2)$. Evaluate each piece: $10 \\times 4.0 = 40\\text{ m}$, $4.0^2 = 16$, and $0.5(2.0)(16) = 16\\text{ m}$, so $s = 40 + 16 = 56\\text{ m}$. Sanity check: average velocity is $(10 + 18)/2 = 14\\text{ m/s}$, and $14 \\times 4.0 = 56\\text{ m}$."
            },
            {
              "label": "Projectile Motion (Parabolic Trajectory)",
              "eq": "\\begin{aligned} T &= \\frac{2 v_0 \\sin\\theta}{g}, \\quad H = \\frac{v_0^2 \\sin^2\\theta}{2g} \\\\ R &= \\frac{v_0^2 \\sin(2\\theta)}{g} \\end{aligned}",
              "vars": [
                [
                  "$v_0, \\theta$",
                  "initial launch speed in meters per second (m/s) and launch angle measured upward from the horizontal"
                ],
                [
                  "$T, H, R$",
                  "total flight time in seconds (s), maximum height in meters (m), and horizontal range in meters (m)—valid strictly when launch and landing share the **same level elevation**"
                ],
                [
                  "$v_x, v_y$",
                  "horizontal velocity $v_0\\cos\\theta$ (stays completely constant with no air drag) and vertical velocity $v_0\\sin\\theta - g t$ (slows going up and speeds up coming down)"
                ]
              ],
              "steps": [
                "Break the initial launch speed immediately into horizontal speed $v_{x0} = v_0\\cos\\theta$ (which never changes during flight) and initial vertical speed $v_{y0} = v_0\\sin\\theta$.",
                "Check the landing height: if the projectile launches and lands at the **exact same level**, apply the three level-ground shortcuts for $T$, $H$, and $R$ directly.",
                "If the projectile launches off a **cliff, rooftop, or bridge** (different launch and landing heights), never use the level-ground $R$ or $T$ shortcuts—instead solve the general coordinate equations $x = (v_0\\cos\\theta) t$ and $y = (v_0\\sin\\theta) t - \\frac{1}{2} g t^2$."
              ],
              "variations": [
                "**Maximum range angle:** On flat ground with air drag neglected, launching at $\\theta = 45^\\circ$ makes $\\sin(2\\theta) = \\sin 90^\\circ = 1$, giving the farthest possible range $R_{\\max} = v_0^2 / g$. Complementary launch angles (such as $30^\\circ$ and $60^\\circ$) always land at the exact same horizontal range.",
                "**Horizontal throw off a bridge ($v_{y0} = 0$):** Fall time depends solely on vertical drop height ($t = \\sqrt{2 h / g}$), and the total impact speed combines constant horizontal speed with vertical fall speed through $v = \\sqrt{v_x^2 + (g t)^2}$ (for example, $30\\text{ m/s}$ sideways and $40\\text{ m/s}$ downward combine into $50\\text{ m/s}$).",
                "**Time-free trajectory equation:** Eliminating time $t$ gives the parabolic path directly as $y = x\\tan\\theta - \\dfrac{g x^2}{2 v_0^2 \\cos^2\\theta}$, which is ideal when a question asks whether a ball clears a wall at known distance $x$."
              ],
              "example": "A projectile launched over level ground at $v_0 = 40\\text{ m/s}$ and $\\theta = 30^\\circ$ ($g = 9.81\\text{ m/s}^2$) starts with $v_{y0} = 20\\text{ m/s}$ upward, stays aloft for $T =$ **$4.08\\text{ s}$**, peaks at $H =$ **$20.39\\text{ m}$**, and lands at range $R =$ **$141.25\\text{ m}$**.",
              "trap": "At the very top of a curved projectile path, only the vertical velocity hits zero ($v_y = 0$). The total speed is still $v = v_0\\cos\\theta$, and the downward acceleration is still $g = 9.81\\text{ m/s}^2$—never zero!",
              "problem": "A projectile launches over level ground at **$v_0 = 40\\text{ m/s}$** and **$\\theta = 30^\\circ$** ($g = 9.81\\text{ m/s}^2$). Find flight time $T$, peak height $H$, and range $R$.",
              "answer": "**$T = 4.08\\text{ s}$**, **$H = 20.39\\text{ m}$**, and **$R = 141.25\\text{ m}$**.",
              "walkthrough": "Given $v_0 = 40\\text{ m/s}$, $\\theta = 30^\\circ$, level ground, and $g = 9.81\\text{ m/s}^2$, the level-ground projectile formulas apply. First split speed: $v_{y0} = 40\\sin 30^\\circ = 20\\text{ m/s}$ and $v_{x0} = 40\\cos 30^\\circ = 34.64\\text{ m/s}$.\nStep 1 (Time): $T = 2 v_{y0} / g = 40 / 9.81 = 4.077\\text{ s} \\approx 4.08\\text{ s}$. Step 2 (Height): $H = v_{y0}^2 / (2 g) = 20^2 / 19.62 = 400 / 19.62 = 20.39\\text{ m}$.\nStep 3 (Range): with $2\\theta = 60^\\circ$ ($\\sin 60^\\circ = 0.86603$), $R = 40^2(0.86603) / 9.81 = 1{,}385.64 / 9.81 = 141.25\\text{ m}$. Sanity check: $v_{x0} T = 34.64 \\times 4.077 = 141.2\\text{ m}$ matches $R$."
            },
            {
              "label": "Curvilinear Motion, Centripetal Acceleration & Banked Curves",
              "eq": "\\begin{aligned} a_n &= \\frac{v^2}{r} = r\\omega^2, \\quad a = \\sqrt{a_t^2 + a_n^2} \\\\ \\tan\\theta &= \\frac{v^2}{g r} \\end{aligned}",
              "vars": [
                [
                  "$a_n$",
                  "normal (centripetal) acceleration pointing straight inward toward the center of curvature, in $\\text{m/s}^2$"
                ],
                [
                  "$a_t$",
                  "tangential acceleration ($dv / dt = r\\alpha$) that speeds up or slows down the object along its curved path; equals zero when speed is constant"
                ],
                [
                  "$v, r$",
                  "linear speed along the path in meters per second (m/s; divide km/h by $3.6$) and curve radius in meters (m)"
                ],
                [
                  "$\\theta$",
                  "ideal frictionless highway banking angle (or aircraft bank angle) where the tilted normal force alone keeps the vehicle on the curve"
                ]
              ],
              "steps": [
                "Convert speed and curve radius into matching units first: meters per second (m/s) with radius in meters (m) and $g = 9.81\\text{ m/s}^2$, or feet per second (ft/s) with radius in feet (ft) and $g = 32.2\\text{ ft/s}^2$.",
                "Compute the inward centripetal acceleration $a_n = v^2 / r$, and multiply by mass if you need the inward centripetal force $F_c = m v^2 / r$.",
                "For an **ideal frictionless banked turn** (zero sideways tire friction or zero aircraft sideslip), solve $\\tan\\theta = v^2 / (g r)$. For a **flat unbanked curve**, friction must supply all the inward grip, giving maximum safe speed $v_{\\max} = \\sqrt{\\mu_s g r}$."
              ],
              "variations": [
                "**Maximum speed on a flat unbanked road:** Setting static tire friction equal to required centripetal force ($\\mu_s m g = m v^2 / r$) cancels mass completely, leaving $v_{\\max} = \\sqrt{\\mu_s g r}$—a heavy truck and a light sedan have the same theoretical skid speed for the same tire friction.",
                "**Object whirled on a horizontal string:** The maximum speed before string tension reaches its breaking limit $T_{\\max}$ is $v_{\\max} = \\sqrt{T_{\\max} r / m}$.",
                "**Speeding up or braking while turning:** Because tangential acceleration $a_t$ and normal acceleration $a_n$ act at $90^\\circ$ to each other, combine them with the Pythagorean theorem: $a = \\sqrt{a_t^2 + a_n^2}$."
              ],
              "example": "A car rounding a $r = 60\\text{ m}$ curve at a steady $v = 20\\text{ m/s}$ experiences an inward acceleration of $a_n = 20^2 / 60 =$ **$6.67\\text{ m/s}^2$** and requires an ideal friction-free road banking angle of $\\theta = \\arctan(400 / 588.6) =$ **$34.20^\\circ$**.",
              "problem": "A car rounds a **$r = 60\\text{ m}$** curve at **$v = 20\\text{ m/s}$**. Compute inward normal acceleration $a_n$ and the ideal frictionless banking angle $\\theta$.",
              "answer": "**$a_n = 6.67\\text{ m/s}^2$** and **$\\theta = 34.2^\\circ$**.",
              "walkthrough": "Given $r = 60\\text{ m}$, steady speed $v = 20\\text{ m/s}$, and $g = 9.81\\text{ m/s}^2$ (consistent meters and seconds), curving bends velocity inward even at constant speed.\nStep 1: Compute $v^2 = 20^2 = 400\\text{ m}^2/\\text{s}^2$, then divide by $r$: $a_n = 400 / 60 = 6.667\\text{ m/s}^2 \\approx 6.67\\text{ m/s}^2$ inward.\nStep 2: For a friction-free bank, $\\tan\\theta = v^2 / (g r)$. Compute $g r = 9.81 \\times 60 = 588.6\\text{ m}^2/\\text{s}^2$, divide $400 / 588.6 = 0.6796$, and take $\\arctan(0.6796) = 34.20^\\circ$ ($34.2^\\circ$). Sanity check: since $a_n$ is about two-thirds of $g$, an angle below $45^\\circ$ makes physical sense."
            },
            {
              "label": "Banked Highway Curves With Friction (Maximum & Minimum Safe Speed)",
              "eq": "\\begin{aligned} \\tan(\\theta + \\phi_s) &= \\frac{v_{\\max}^2}{g R} \\quad (\\text{impending outer skid}) \\\\ \\tan(\\theta - \\phi_s) &= \\frac{v_{\\min}^2}{g R} \\quad (\\text{impending inward slide}) \\end{aligned}",
              "vars": [
                [
                  "$\\theta$",
                  "highway banking angle measured upward from the horizontal"
                ],
                [
                  "$\\phi_s$",
                  "angle of static tire friction, defined by $\\phi_s = \\arctan(\\mu_s)$"
                ],
                [
                  "$v_{\\max}, v_{\\min}$",
                  "highest safe speed before skidding outward up the bank, and slowest speed before sliding inward down a steep bank, in meters per second (m/s)"
                ],
                [
                  "$g, R$",
                  "gravitational acceleration ($9.81\\text{ m/s}^2$) and horizontal curve radius in meters (m)"
                ]
              ],
              "steps": [
                "First convert static tire friction coefficient $\\mu_s$ into the friction angle $\\phi_s = \\arctan(\\mu_s)$.",
                "Add the angles **$\\theta + \\phi_s$** when finding **maximum** safe speed (friction pulls inward down the slope to help hold the car on the turn).",
                "Subtract **$\\theta - \\phi_s$** only if a steep bank exceeds $\\phi_s$ and the problem asks for **minimum** speed to keep from sliding down; then solve $v = \\sqrt{g R \\tan(\\dots)}$."
              ],
              "variations": [
                "**Equivalent algebraic form without $\\phi_s$:** Expanding $\\tan(\\theta + \\phi_s)$ gives $v_{\\max} = \\sqrt{g R\\,\\dfrac{\\tan\\theta + \\mu_s}{1 - \\mu_s \\tan\\theta}}$.",
                "**Frictionless recovery check:** Setting $\\mu_s = 0$ ($\\phi_s = 0$) reduces both equations straight back to ideal banking $\\tan\\theta = v^2 / (g R)$."
              ],
              "example": "On an $R = 60\\text{ m}$ curve banked at $\\theta = 20^\\circ$ with tire friction $\\mu_s = 0.30$ ($\\phi_s = 16.70^\\circ$), ideal speed is $14.64\\text{ m/s}$, maximum speed jumps to $\\sqrt{9.81(60)\\tan 36.70^\\circ} =$ **`20.95 m/s`**, and minimum speed drops to **`5.83 m/s`**.",
              "trap": "Never add $\\mu_s$ directly onto $\\tan\\theta$ (`tan(theta) + mu_s`) while forgetting the denominator $(1 - \\mu_s\\tan\\theta)$! Either use the full tangent-sum fraction OR simply add the angles first via $\\tan(\\theta + \\phi_s)$.",
              "problem": "A **$R = 60\\text{ m}$** highway curve is banked at **$\\theta = 20^\\circ$** with static tire friction **$\\mu_s = 0.30$** ($g = 9.81\\text{ m/s}^2$). Find the ideal frictionless speed, the **maximum** safe speed $v_{\\max}$, and the **minimum** speed $v_{\\min}$.",
              "answer": "Ideal: **$14.64\\text{ m/s}$**; **$v_{\\max} = 20.95\\text{ m/s}$**; **$v_{\\min} = 5.83\\text{ m/s}$**.",
              "walkthrough": "We are given curve radius $R = 60\\text{ m}$, bank angle $\\theta = 20^\\circ$, static friction $\\mu_s = 0.30$, and $g = 9.81\\text{ m/s}^2$. First compute $g R = 9.81 \\times 60 = 588.6\\text{ m}^2/\\text{s}^2$ and the friction angle $\\phi_s = \\arctan(0.30) = 16.70^\\circ$. For ideal frictionless banking: $v_{\\text{ideal}} = \\sqrt{588.6 \\times \\tan 20^\\circ} = \\sqrt{588.6 \\times 0.36397} = \\sqrt{214.23} = 14.64\\text{ m/s}$. For **maximum** speed (about to skid up the bank), add the angles: $\\theta + \\phi_s = 20^\\circ + 16.70^\\circ = 36.70^\\circ$, so $\\tan 36.70^\\circ = 0.74538$, giving $v_{\\max} = \\sqrt{588.6 \\times 0.74538} = \\sqrt{438.73} = 20.95\\text{ m/s}$. For **minimum** speed (about to slide down the steep bank), subtract the angles: $\\theta - \\phi_s = 20^\\circ - 16.70^\\circ = 3.30^\\circ$, so $\\tan 3.30^\\circ = 0.05766$, giving $v_{\\min} = \\sqrt{588.6 \\times 0.05766} = \\sqrt{33.94} = 5.83\\text{ m/s}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Kinetics: Newton and D'Alembert, Work–Energy, Impulse–Restitution & Rotation",
          "body": "Pick your Kinetics tool by matching what the problem gives you and asks you to find. When a problem links **forces and acceleration**, use Newton's Second Law or D'Alembert's Principle. When it links **forces, distance, and speed**, Work–Energy is fastest. When it deals with **short impact times or collisions**, switch to Impulse–Momentum and Restitution. For **spinning flywheels, pulleys, and electric motors**, use Rotational Kinetics.",
          "formulas": [
            {
              "label": "Newton's Second Law & D'Alembert's Principle",
              "eq": "\\begin{aligned} \\sum F &= m a \\\\ \\sum F - m a &= 0 \\end{aligned}",
              "vars": [
                [
                  "$\\sum F$",
                  "net unbalanced force acting along the direction of acceleration, in newtons (N)"
                ],
                [
                  "$m$",
                  "mass of the accelerating body in kilograms (kg); in United States customary units, divide weight by gravity ($m = W / g$) to get mass in slugs"
                ],
                [
                  "$a$",
                  "linear acceleration pointing in the exact same direction as the net force $\\sum F$, in $\\text{m/s}^2$"
                ],
                [
                  "$-m a$",
                  "D'Alembert reversed effective (inertia) force drawn opposite to $\\vec{a}$ so you can write dynamic equilibrium equations just like a Statics problem"
                ]
              ],
              "steps": [
                "Draw a complete **Free-Body Diagram (FBD)** containing every real contact force and weight arrow (and, if you prefer D'Alembert's style, add a dashed inertia arrow $m a$ pointing opposite the acceleration).",
                "Write $\\sum F = m a$ along the direction of motion and $\\sum F_\\perp = 0$ perpendicular to the motion so you can solve the normal force first.",
                "Whenever the object slides across a rough surface, include kinetic friction $f_k = \\mu_k N$ pointing strictly opposite to the sliding velocity."
              ],
              "variations": [
                "**Frictionless inclined plane ($\\mu = 0$):** Mass cancels completely from $m g \\sin\\theta = m a$, leaving downhill acceleration $a = g\\sin\\theta$ regardless of how heavy the block is.",
                "**Rough inclined plane sliding downward:** Subtracting kinetic friction $\\mu_k m g \\cos\\theta$ from downhill weight gives $a = g(\\sin\\theta - \\mu_k \\cos\\theta)$.",
                "**Momentum statement of Newton's Second Law:** The formal Law of Acceleration states that the rate of change of momentum is directly proportional to the impressed force ($F = dp / dt$), which simplifies to $F = m a$ when mass stays constant."
              ],
              "example": "Pulling a sliding $20\\text{ kg}$ crate across a rough floor ($\\mu_k = 0.30$) with $90\\text{ N}$ produces $f_k = 0.30(196.2) = 58.86\\text{ N}$ of opposing friction, leaving $31.14\\text{ N}$ of net pull and an acceleration of $a = 31.14 / 20 =$ **$1.56\\text{ m/s}^2$**.",
              "problem": "A **$20\\text{ kg}$** crate slides on a floor ($\\mu_k = 0.30$) under a **$90\\text{ N}$** horizontal pull. Compute its acceleration $a$.",
              "answer": "**$1.56\\text{ m/s}^2$**.",
              "walkthrough": "Given $m = 20\\text{ kg}$ sliding horizontally across a floor ($\\mu_k = 0.30$) under pull $P = 90\\text{ N}$ with $g = 9.81\\text{ m/s}^2$, apply Newton's Second Law ($\\sum F_x = m a$).\nStep 1: Vertical equilibrium gives normal force $N = m g = (20\\text{ kg})(9.81\\text{ m/s}^2) = 196.2\\text{ N}$. Step 2: Kinetic friction opposing motion is $f_k = 0.30 \\times 196.2 = 58.86\\text{ N}$.\nStep 3: Net forward force is $\\sum F_x = 90 - 58.86 = 31.14\\text{ N}$, giving $a = 31.14 / 20 = 1.557\\text{ m/s}^2 \\approx 1.56\\text{ m/s}^2$. Sanity check: the $90\\text{ N}$ pull exceeds drag ($58.86\\text{ N}$), producing a moderate forward acceleration."
            },
            {
              "label": "Work–Energy Theorem & Conservation of Mechanical Energy",
              "eq": "\\begin{aligned} W_{\\text{net}} &= \\Delta KE = \\tfrac{1}{2}m(v_2^2 - v_1^2) \\\\ KE_1 + PE_1 &= KE_2 + PE_2 \\end{aligned}",
              "vars": [
                [
                  "$W_{\\text{net}}$",
                  "total mechanical work done by every force along the path ($W = F s \\cos\\theta$ for constant force), measured in joules (J)"
                ],
                [
                  "$KE$",
                  "kinetic energy of motion, $\\frac{1}{2} m v^2$ in joules (J); for a rolling or spinning rigid body, also add rotational kinetic energy $\\frac{1}{2} I \\omega^2$"
                ],
                [
                  "$PE$",
                  "stored potential energy in joules (J), combining gravitational height energy $m g h$ and elastic spring energy $\\frac{1}{2} k x^2$"
                ]
              ],
              "steps": [
                "First check whether friction or air drag steals energy. If the track, pendulum, or spring is **frictionless**, conserve total mechanical energy directly: $KE_1 + PE_1 = KE_2 + PE_2$.",
                "If sliding friction or an external motor force acts over distance $s$, include those work terms in the energy budget: $KE_1 + PE_1 + W_{\\text{other}} - f_k s = KE_2 + PE_2$.",
                "When lifting a flexible distributed object such as a hanging chain onto a table, lift its **center of gravity** through vertical rise $\\Delta h_{\\text{cg}}$: $W = m_{\\text{hanging}} g (\\frac{1}{2} L_{\\text{hanging}})$."
              ],
              "variations": [
                "**Hanging chain shortcut:** Only the portion hanging over the edge needs to be lifted, and its center of gravity sits halfway down that hanging piece, so the lifting work is simply $W = m_{\\text{hang}} g (L_{\\text{hang}} / 2)$.",
                "**Frictionless slide down any curved ramp:** Setting $m g h = \\frac{1}{2} m v^2$ cancels mass and gives final speed $v = \\sqrt{2 g h}$, completely independent of how steep or wavy the frictionless curve is.",
                "**Mechanical power:** Instantaneous mechanical power equals force times velocity along the direction of motion, $P = F v$ (in watts, where $1\\text{ W} = 1\\text{ J/s}$)."
              ],
              "example": "A $5.0\\text{ kg}$ block released from rest on a frictionless curved chute drops $h = 5.0\\text{ m}$ vertically. All of its initial gravitational potential energy turns into kinetic energy, giving bottom speed $v = \\sqrt{2(9.81)(5.0)} = \\sqrt{98.1} =$ **$9.90\\text{ m/s}$**.",
              "problem": "A **$5.0\\text{ kg}$** block starts from rest and slides down a frictionless curved ramp dropping **$h = 5.0\\text{ m}$** vertically. Find its bottom speed $v$.",
              "answer": "**$9.90\\text{ m/s}$**.",
              "walkthrough": "Given $m = 5.0\\text{ kg}$ starting from rest ($v_1 = 0$) and dropping vertically $h = 5.0\\text{ m}$ on a frictionless curved ramp ($g = 9.81\\text{ m/s}^2$), Conservation of Mechanical Energy beats Newton's Law because slope changes along the curve.\nSet initial potential energy $PE_1 = m g h = (5.0)(9.81)(5.0) = 245.25\\text{ J}$ equal to bottom kinetic energy $KE_2 = \\frac{1}{2} m v^2$. Mass $m$ cancels, giving $v^2 = 2 g h = 2(9.81)(5.0) = 98.1\\text{ m}^2/\\text{s}^2$.\nTake the square root: $v = \\sqrt{98.1} = 9.905\\text{ m/s} \\approx 9.90\\text{ m/s}$. Sanity check: dropping $5.0\\text{ m}$ in free fall takes roughly $1\\text{ s}$ and hits nearly $9.81\\text{ m/s}$, confirming $9.90\\text{ m/s}$."
            },
            {
              "label": "Impulse–Momentum & Conservation of Momentum",
              "eq": "\\begin{aligned} J &= F_{\\text{avg}} \\Delta t = m(v_2 - v_1) \\\\ m_1 v_{1i} + m_2 v_{2i} &= m_1 v_{1f} + m_2 v_{2f} \\end{aligned}",
              "vars": [
                [
                  "$J$",
                  "linear impulse (a vector with direction), measured in newton-seconds ($\\text{N}\\cdot\\text{s} = \\text{kg}\\cdot\\text{m/s}$)"
                ],
                [
                  "$F_{\\text{avg}}, \\Delta t$",
                  "average impact force in newtons (N) and brief collision contact time in seconds (s)"
                ],
                [
                  "$v_1, v_2$",
                  "signed velocities immediately before and after impact in meters per second (m/s)—pay close attention to positive and negative rebound signs"
                ]
              ],
              "steps": [
                "Choose one clear positive direction (for example, positive toward the wall or to the right) and attach a minus sign to every velocity pointing the opposite way.",
                "For a single object hitting a wall, floor, or bat, compute impulse $J = m(v_2 - v_1)$ first, then divide by contact duration $\\Delta t$ to find the average impact force $F_{\\text{avg}}$.",
                "For two colliding objects with negligible external impulse during the brief hit, conserve total system momentum: $m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}$."
              ],
              "variations": [
                "**Rebound sign rule:** When a ball hits a wall at $+20\\text{ m/s}$ and bounces straight back at $-15\\text{ m/s}$, the change in velocity is $\\Delta v = -15 - (+20) = -35\\text{ m/s}$—the speeds **add** because the wall must first halt the ball and then push it backward.",
                "**Perfectly inelastic (sticking) collision:** When two objects lock together after impact, they share one common final speed $v_f = (m_1 v_{1i} + m_2 v_{2i}) / (m_1 + m_2)$, while some kinetic energy converts into heat, sound, and permanent bending.",
                "**Recoil or explosion from rest:** Because total momentum starts at zero, the departing pieces carry equal and opposite momenta: $m_1 v_1 + m_2 v_2 = 0$."
              ],
              "example": "A $0.50\\text{ kg}$ ball flying at $+20\\text{ m/s}$ strikes a wall and rebounds at $-15\\text{ m/s}$ over $\\Delta t = 0.01\\text{ s}$. Its velocity changes by $-35\\text{ m/s}$, giving impulse $J = 0.50(-35) =$ **$-17.5\\text{ N}\\cdot\\text{s}$** and an average wall push of $17.5 / 0.01 =$ **$1{,}750\\text{ N}$**.",
              "trap": "Never drop the minus sign on a rebounding velocity! Computing $20 - 15 = 5\\text{ m/s}$ instead of $-15 - 20 = -35\\text{ m/s}$ underestimates the true impact force by a huge factor of $7$ times.",
              "problem": "A **$0.50\\text{ kg}$** ball traveling at **$+20\\text{ m/s}$** strikes a wall and rebounds at **$-15\\text{ m/s}$** during **$\\Delta t = 0.01\\text{ s}$**. Compute impulse $J$ and average impact force.",
              "answer": "**$J = -17.5\\text{ N}\\cdot\\text{s}$**; average force **$1{,}750\\text{ N}$**.",
              "walkthrough": "Given $m = 0.50\\text{ kg}$, incoming velocity $v_1 = 20\\text{ m/s}$ (positive toward the wall), rebound velocity $v_2 = -15\\text{ m/s}$ (negative opposite direction), and $\\Delta t = 0.01\\text{ s}$, apply Impulse–Momentum ($J = F_{\\text{avg}} \\Delta t = m(v_2 - v_1)$).\nStep 1: Signed velocity change is $\\Delta v = -15 - 20 = -35\\text{ m/s}$. Step 2: Impulse is $J = (0.50\\text{ kg})(-35\\text{ m/s}) = -17.5\\text{ N}\\cdot\\text{s}$.\nStep 3: Average force is $F_{\\text{avg}} = -17.5 / 0.01 = -1{,}750\\text{ N}$, giving magnitude $1{,}750\\text{ N}$ pushing back on the ball. Sanity check: reversing a fast ball in $0.01\\text{ s}$ demands a huge force—over $350$ times its $4.9\\text{ N}$ weight."
            },
            {
              "label": "Coefficient of Restitution ($e$) — Impact & Bouncing",
              "eq": "\\begin{aligned} e &= \\frac{v_{2f} - v_{1f}}{v_{1i} - v_{2i}} \\\\ h_n &= e^{2n} h_0 \\end{aligned}",
              "vars": [
                [
                  "$e$",
                  "dimensionless coefficient of restitution measuring bounciness ($0$ means perfectly plastic sticking together, $1$ means perfectly elastic bounce, and always $0 \\le e \\le 1$)"
                ],
                [
                  "$v_{2f} - v_{1f}$",
                  "relative speed of **separation** immediately after the two bodies bounce apart, in m/s"
                ],
                [
                  "$v_{1i} - v_{2i}$",
                  "relative speed of **approach** immediately before the two bodies collide, in m/s"
                ],
                [
                  "$h_0, h_n$",
                  "initial drop height and rebound height after the $n$-th bounce off a massive stationary floor, in meters (m)"
                ]
              ],
              "steps": [
                "For any one-dimensional (1D) head-on collision between two moving objects, write two simultaneous equations: (1) conservation of linear momentum, and (2) the restitution relation $v_{2f} - v_{1f} = e(v_{1i} - v_{2i})$.",
                "Keep your positive direction sign convention identical across all four velocities so approach and separation speeds combine with the right signs.",
                "Whenever a ball drops straight onto an immovable horizontal floor, skip momentum entirely and jump straight to the bounce-height shortcuts: $e = \\sqrt{h_1 / h_0}$ and $h_n = e^{2n} h_0$."
              ],
              "variations": [
                "**Perfectly elastic collision ($e = 1$):** Zero kinetic energy is lost during impact. When two equal-mass billiard balls collide head-on elastically, they simply **swap velocities** completely.",
                "**Perfectly inelastic or plastic collision ($e = 0$):** Relative separation speed is zero, meaning both objects stick together and move as one combined mass after impact.",
                "**Total distance traveled by an endlessly bouncing ball:** Summing the infinite geometric series of drops and rises yields $D_{\\text{total}} = h_0\\left(\\dfrac{1 + e^2}{1 - e^2}\\right)$."
              ],
              "example": "Dropping a rubber ball ($e = 0.80$) from $h_0 = 4.0\\text{ m}$ onto solid concrete reduces height by $e^2 = 0.64$ on every bounce: it reaches $2.56\\text{ m}$ after the first bounce and $h_2 = 0.64(2.56) = 0.4096(4.0) =$ **$1.64\\text{ m}$** after the second bounce.",
              "problem": "A rubber ball ($e = 0.80$) drops from **$h_0 = 4.0\\text{ m}$** onto concrete. What height does it reach after its **2nd bounce** ($h_2$)?",
              "answer": "**$1.64\\text{ m}$**.",
              "walkthrough": "Given $e = 0.80$, drop height $h_0 = 4.0\\text{ m}$, and $n = 2$ bounces off a fixed floor, use $h_n = e^{2n} h_0$ because losing speed by factor $e$ cuts rebound height by $e^2$ on every bounce.\nStep 1: Compute the single-bounce height factor $e^2 = (0.80)^2 = 0.64$, so bounce 1 reaches $h_1 = 0.64 \\times 4.0 = 2.56\\text{ m}$.\nStep 2: Multiply by $0.64$ again (equivalently $e^4 = 0.80^4 = 0.4096$): $h_2 = 0.4096 \\times 4.0\\text{ m} = 1.6384\\text{ m} \\approx 1.64\\text{ m}$. Sanity check: peaks step down steadily ($4.00\\text{ m}$, $2.56\\text{ m}$, $1.64\\text{ m}$), showing realistic impact energy loss."
            },
            {
              "label": "Rotational Kinematics & Kinetics (Torque & Power)",
              "eq": "\\begin{aligned} \\omega &= \\omega_0 + \\alpha t, \\quad v = r\\omega \\\\ \\tau &= I \\alpha, \\quad P = \\tau \\omega \\end{aligned}",
              "vars": [
                [
                  "$\\omega, \\alpha$",
                  "angular velocity in radians per second ($\\text{rad/s}$; convert revolutions per minute (RPM) using $\\omega = 2\\pi N / 60$) and angular acceleration in $\\text{rad/s}^2$"
                ],
                [
                  "$v, r$",
                  "linear speed at the wheel rim in meters per second (m/s) and wheel radius in meters (m); tangential rim acceleration is $a_t = r\\alpha$"
                ],
                [
                  "$\\tau, I$",
                  "net applied torque in newton-meters ($\\text{N}\\cdot\\text{m}$) and mass moment of inertia in $\\text{kg}\\cdot\\text{m}^2$ (solid disk $\\frac{1}{2} m R^2$, thin hoop $m R^2$, solid sphere $\\frac{2}{5} m R^2$)"
                ],
                [
                  "$P$",
                  "rotational mechanical power in watts (W), where $1\\text{ W} = 1\\text{ N}\\cdot\\text{m/s}$"
                ]
              ],
              "steps": [
                "Convert every rotational speed given in **revolutions per minute (RPM)** or full turns into **radians** first: $\\omega = 2\\pi N / 60$ and $\\theta = 2\\pi \\times \\text{revolutions}$.",
                "Apply the exact rotational counterparts of straight-line kinematics when $\\alpha$ is constant: $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$, and $\\theta = \\frac{\\omega_0 + \\omega}{2}\\,t$.",
                "Link rotation to kinetics using $\\tau = I\\alpha$ for torque, $KE_{\\text{rot}} = \\frac{1}{2} I \\omega^2$ for stored spin energy, and $P = \\tau \\omega$ for instantaneous mechanical power."
              ],
              "variations": [
                "**Solid right circular cone about its vertical symmetry axis:** Mass moment of inertia is $I = \\dfrac{3}{10} m R^2$ (for example, $m = 10\\text{ kg}$ and $R = 2\\text{ m}$ give $I = 0.3(10)(4) = 12\\text{ kg}\\cdot\\text{m}^2$).",
                "**Uniform slender rod of length $L$:** Spinning about its center gives $I_c = \\frac{1}{12} m L^2$, while pivoting about one end gives $I_{\\text{end}} = \\frac{1}{3} m L^2$.",
                "**Rolling down a ramp without slipping:** Total kinetic energy adds forward translation and spin together, $KE = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2$ with $v = R\\omega$. A solid cylinder always beats a hollow hoop of the same mass and radius down a hill because the cylinder has smaller $I$ and puts less energy into spinning."
              ],
              "example": "A generator rotor ($I = 4.0\\text{ kg}\\cdot\\text{m}^2$) ramps uniformly from rest to $\\omega = 10\\text{ rad/s}$ in $5.0\\text{ s}$, requiring angular acceleration $\\alpha = 10 / 5.0 =$ **$2.0\\text{ rad/s}^2$**, constant torque $\\tau = 4.0(2.0) =$ **$8.0\\text{ N}\\cdot\\text{m}$**, and peak power $P = 8.0(10) =$ **$80\\text{ W}$**.",
              "problem": "A generator rotor ($I = 4.0\\text{ kg}\\cdot\\text{m}^2$) accelerates uniformly from rest to **$\\omega = 10\\text{ rad/s}$** in **$5.0\\text{ s}$**. Find angular acceleration $\\alpha$, torque $\\tau$, and peak power $P$.",
              "answer": "**$\\alpha = 2.0\\text{ rad/s}^2$**, **$\\tau = 8.0\\text{ N}\\cdot\\text{m}$**, and **$P = 80\\text{ W}$**.",
              "walkthrough": "Given rotor inertia $I = 4.0\\text{ kg}\\cdot\\text{m}^2$, $\\omega_0 = 0$, $\\omega = 10\\text{ rad/s}$, and $t = 5.0\\text{ s}$ (already in radians and seconds), rotational kinematics and kinetics apply directly.\nStep 1: Angular acceleration is $\\alpha = (10 - 0) / 5.0 = 2.0\\text{ rad/s}^2$. Step 2: Required torque is $\\tau = I\\alpha = (4.0)(2.0) = 8.0\\text{ N}\\cdot\\text{m}$.\nStep 3: Peak power happens at maximum speed ($10\\text{ rad/s}$): $P = \\tau\\omega = (8.0)(10) = 80\\text{ W}$. Sanity check: spin energy gained is $\\frac{1}{2}(4.0)(10^2) = 200\\text{ J}$ in $5.0\\text{ s}$ ($40\\text{ W}$ average), and peak power is exactly twice average power for a linear ramp from rest."
            }
          ]
        }
      ]
    },
    {
      "id": "strength-axial-pressure",
      "heading": "3. Strength of Materials: Stress, Strain, Thermal Stress, Elastic Constants & Pressure Vessels",
      "lead": "Stress measures how tightly internal force is packed inside a cross-section (force divided by area), while strain measures fractional stretch or shortening. Clean Strength of Materials solutions come down to matching each load to the exact area resisting tension, shear, bearing, or internal pressure.",
      "blocks": [
        {
          "type": "concept",
          "title": "Simple Stresses, Axial Deformation, Thermal Stress, Elastic Constants & Pressure Vessels",
          "body": "Memorize the most practical unit shortcut in the International System of Units (SI): **one megapascal equals exactly one newton per square millimeter ($1\\text{ MPa} = 1\\text{ N/mm}^2$)**. Whenever you write forces in **newtons (N)** and dimensions in **millimeters (mm)**, your stress answers come out straight in **megapascals (MPa)** without juggling huge powers of ten.",
          "formulas": [
            {
              "label": "Axial Normal Stress, Direct Shear & Bearing Stress",
              "eq": "\\begin{aligned} \\sigma &= \\frac{P}{A}, \\quad \\tau = \\frac{V}{A_s} \\\\ \\sigma_b &= \\frac{P}{d \\, t} \\end{aligned}",
              "vars": [
                [
                  "$\\sigma$",
                  "axial normal stress—tension (positive) or compression (negative)—acting perpendicular to cross-sectional area $A$, in megapascals (MPa, where $1\\text{ MPa} = 1\\text{ N/mm}^2$)"
                ],
                [
                  "$\\tau$",
                  "direct shear stress created by a slicing force $V$ acting parallel to the sheared area $A_s$, in megapascals (MPa)"
                ],
                [
                  "$\\sigma_b$",
                  "bearing (crushing) stress where a cylindrical bolt or pin of diameter $d$ presses against a plate of thickness $t$, in megapascals (MPa)"
                ],
                [
                  "$\\text{FS}$",
                  "factor of safety (FS), always greater than $1$—for **ductile materials** (such as structural steel, which deform noticeably before breaking), $\\text{FS} = \\dfrac{\\sigma_y}{\\sigma_{\\text{allow}}}$ (yield strength divided by allowable working stress); for **brittle materials** (such as cast iron or concrete, which snap suddenly without yielding), $\\text{FS} = \\dfrac{\\sigma_{\\text{ult}}}{\\sigma_{\\text{allow}}}$ (ultimate strength divided by allowable working stress)"
                ]
              ],
              "steps": [
                "Match the failure mode to the exact stressed surface: **axial tension or compression** acts across a solid circle $A = \\frac{\\pi}{4} d^2$ (or $\\frac{\\pi}{4}(D^2 - d^2)$ for a hollow pipe), **punching shear** slices around the cylindrical rim of the punched slug $A_s = \\pi d t$, and **bearing** crushes the projected flat rectangle $A_b = d t$.",
                "Count the shear planes on bolted joints carefully: single shear cuts across one bolt cross-section ($A_s = \\frac{\\pi}{4} d^2$), whereas double shear slices two parallel planes at once ($A_s = 2 \\times \\frac{\\pi}{4} d^2$).",
                "Keep forces in **newtons (N)** and lengths in **millimeters (mm)** so every stress ratio lands directly in **megapascals (MPa)**."
              ],
              "variations": [
                "**Punching a round hole through a metal plate:** Set the punch stem's safe compressive load equal to the force needed to shear the plate slug: $\\sigma_c\\left(\\frac{\\pi}{4} d^2\\right) = \\tau_u(\\pi d t)$, which cancels $\\pi d$ and leaves $d_{\\min} = \\dfrac{4 t \\tau_u}{\\sigma_c}$.",
                "**Sizing a hollow compression column:** Set the ring cross-section area $A = \\frac{\\pi}{4}(D^2 - d^2) \\ge P / \\sigma_{\\text{allow}}$ and solve for the largest safe inner diameter $d$.",
                "**Multiple-limit design rule:** Whenever a design problem imposes two separate limits—such as maximum allowable stress and maximum allowable elongation—solve for the required diameter from both limits and always choose the **larger** diameter so both requirements stay safe.",
                "**Factor of safety (FS) — ductile versus brittle reference strength:** Always match the numerator to how the material fails: use **yield strength ($\\sigma_y$)** for ductile metals because permanent bending already makes a machine part unusable, and use **ultimate strength ($\\sigma_{\\text{ult}}$)** for brittle materials that fracture abruptly without yielding."
              ],
              "example": "A steel punch rated to $\\sigma_c = 800\\text{ MPa}$ in compression punches holes through a $t = 10\\text{ mm}$ plate with ultimate shear strength $\\tau_u = 350\\text{ MPa}$. Balancing punch crushing against plate shearing gives $d_{\\min} = 4(10)(350) / 800 = 14{,}000 / 800 =$ **$17.5\\text{ mm}$**.",
              "problem": "A steel punch rated to **$\\sigma_c = 800\\text{ MPa}$** punches a hole through a **$t = 10\\text{ mm}$** plate ($\\tau_u = 350\\text{ MPa}$). Find the minimum safe hole diameter $d_{\\min}$.",
              "answer": "**$17.5\\text{ mm}$**.",
              "walkthrough": "Given punch compressive rating $\\sigma_c = 800\\text{ MPa}$, plate thickness $t = 10\\text{ mm}$, and plate shear strength $\\tau_u = 350\\text{ MPa}$, units already match (megapascals and millimeters).\nAt $d_{\\min}$, punch stem compression ($\\sigma_c \\cdot \\frac{\\pi}{4} d^2$) equals plate slug rim shear ($\\tau_u \\cdot \\pi d t$). Cancel $\\pi d$ on both sides to get $\\frac{\\sigma_c d}{4} = \\tau_u t$, so $d_{\\min} = \\frac{4 t \\tau_u}{\\sigma_c}$.\nSubstitute: numerator $4(10)(350) = 14{,}000$, divided by $800$ gives $17.5\\text{ mm}$. Sanity check: any smaller hole shrinks punch face area ($d^2$) faster than shear perimeter ($d$), crushing the punch first."
            },
            {
              "label": "Hooke's Law, Axial Deformation & Hanging-Rod Self-Weight",
              "eq": "\\begin{aligned} \\sigma &= E \\varepsilon, \\quad \\delta = \\frac{P L}{A E} \\\\ \\delta_{\\text{self}} &= \\frac{W L}{2 A E} = \\frac{\\rho g L^2}{2 E} \\end{aligned}",
              "vars": [
                [
                  "$E$",
                  "Young's Modulus of Elasticity (stiffness against stretching), measured in gigapascals (GPa) or megapascals (MPa); typical structural steel is approximately $200\\text{ GPa} = 200{,}000\\text{ MPa}$"
                ],
                [
                  "$\\varepsilon$",
                  "dimensionless axial strain defined as change in length divided by original length ($\\delta / L$)"
                ],
                [
                  "$\\delta$",
                  "total axial elongation or shortening in meters (m) or millimeters (mm) caused by a constant axial force $P$"
                ],
                [
                  "$\\delta_{\\text{self}}$",
                  "extra elongation of a hanging uniform vertical rod caused by its own distributed weight $W = \\rho g A L$ (note the factor of $2$ in the denominator)"
                ]
              ],
              "steps": [
                "Lock into one consistent unit set before computing: use **newtons (N), millimeters (mm), $\\text{mm}^2$, and megapascals (MPa)** to get $\\delta$ directly in millimeters, OR use **newtons (N), meters (m), $\\text{m}^2$, and pascals (Pa)** to get $\\delta$ in meters.",
                "For a stepped bar made of segments joined end to end (in series), sum each section's individual stretch: $\\delta_{\\text{total}} = \\sum \\dfrac{P_i L_i}{A_i E_i}$.",
                "Whenever a heavy vertical rod hangs from a ceiling while carrying an end load $P$, add the self-weight stretch $\\delta_{\\text{self}} = \\dfrac{\\rho g L^2}{2 E}$ to the end-load stretch $\\delta_P = \\dfrac{P L}{A E}$."
              ],
              "variations": [
                "**Parallel composite column:** When a steel core and a surrounding cast-iron shell compress together under a rigid plate, both materials shorten by the exact same amount ($\\delta_1 = \\delta_2 = \\delta$), so total load is $P = \\delta\\left(\\dfrac{A_1 E_1}{L} + \\dfrac{A_2 E_2}{L}\\right)$.",
                "**Why self-weight stretch ignores cross-sectional area:** Expanding $W = \\rho g A L$ inside $W L / (2 A E)$ cancels area $A$ completely, leaving $\\delta_{\\text{self}} = \\rho g L^2 / (2 E)$—a thin wire and a thick rod of the same length and metal stretch the exact same amount under their own weight!",
                "**Proportional limit compared with yield point:** Hooke's law ($\\sigma = E \\varepsilon$) holds strictly inside the straight-line elastic region up to the proportional limit, just before permanent yielding begins."
              ],
              "example": "A $20\\text{ m}$ hanging steel rod ($d = 300\\text{ mm}$, density $\\rho = 7{,}850\\text{ kg/m}^3$, $E = 200\\text{ GPa}$) supporting a $10\\text{ kN}$ end load stretches $0.077\\text{ mm}$ from its own weight plus $0.014\\text{ mm}$ from the end load, for a combined elongation of **$0.091\\text{ mm}$**.",
              "problem": "A **$20\\text{ m}$** vertical steel rod ($d = 300\\text{ mm}$, $\\rho = 7{,}850\\text{ kg/m}^3$, $E = 200\\text{ GPa}$) supports a **$10\\text{ kN}$** end load. Find total elongation including self-weight.",
              "answer": "**$0.091\\text{ mm}$** ($0.077\\text{ mm}$ self-weight plus $0.014\\text{ mm}$ end load).",
              "walkthrough": "Convert inputs to base meters, newtons, and pascals: $L = 20\\text{ m}$, $d = 0.30\\text{ m}$, $\\rho = 7{,}850\\text{ kg/m}^3$, $E = 200 \\times 10^9\\text{ Pa}$, $P = 10{,}000\\text{ N}$, $g = 9.81\\text{ m/s}^2$. Total elastic stretch adds self-weight and end-load stretch.\nStep 1 (Self-weight): $\\delta_{\\text{self}} = \\rho g L^2 / (2 E) = [7{,}850(9.81)(400)] / (4.0 \\times 10^{11}) = 30{,}803{,}400 / (4.0 \\times 10^{11}) = 7.70 \\times 10^{-5}\\text{ m} = 0.077\\text{ mm}$.\nStep 2 (End load): Area $A = \\frac{\\pi}{4}(0.30^2) = 0.07069\\text{ m}^2$, so $\\delta_P = (10{,}000 \\times 20) / (0.07069 \\times 200 \\times 10^9) = 200{,}000 / (1.4137 \\times 10^{10}) = 0.014\\text{ mm}$. Total $= 0.077 + 0.014 = 0.091\\text{ mm}$ (self-weight dominates because the thick rod weighs about $109\\text{ kN}$)."
            },
            {
              "label": "Thermal Expansion & Constrained Thermal Stress",
              "eq": "\\begin{aligned} \\delta_T &= \\alpha L \\Delta T \\\\ \\sigma_T &= E \\alpha \\Delta T \\end{aligned}",
              "vars": [
                [
                  "$\\delta_T$",
                  "free, unrestrained thermal change in length in meters (m) or millimeters (mm)"
                ],
                [
                  "$\\alpha$",
                  "coefficient of linear thermal expansion per degree Celsius ($1/^\\circ\\text{C}$); structural steel is approximately $11.7 \\times 10^{-6}/^\\circ\\text{C}$"
                ],
                [
                  "$\\sigma_T$",
                  "axial thermal stress created **only** when expansion or contraction is physically blocked, in megapascals (MPa)"
                ],
                [
                  "$\\Delta T$",
                  "temperature change in degrees Celsius ($^\\circ\\text{C}$) or kelvin (K)"
                ]
              ],
              "steps": [
                "Inspect the supports before calculating a single number: if the metal bar is **free to expand** with an open end or sliding bearing, thermal stress is immediately **zero** ($\\sigma_T = 0$).",
                "If rigid walls clamp both ends with zero expansion gap, compute $\\sigma_T = E \\alpha \\Delta T$. Notice that bar length $L$ cancels out completely—a $1\\text{ m}$ bar and a $100\\text{ m}$ bar develop the exact same thermal stress for the same blocked temperature jump!",
                "Assign the stress sign from physical intuition: **blocked heating** makes the bar push outward against the walls, creating **compression**; **blocked cooling** makes the bar try to shrink away from the walls, creating **tension**."
              ],
              "variations": [
                "**Partial expansion gap $\\Delta_{\\text{gap}}$:** If the walls leave a small gap, only the blocked portion of expansion produces stress: $\\sigma_T = E\\left(\\alpha \\Delta T - \\dfrac{\\Delta_{\\text{gap}}}{L}\\right)$. If free growth $\\delta_T$ stays smaller than $\\Delta_{\\text{gap}}$, stress remains zero.",
                "**Total pushing force on the walls:** Multiply the induced thermal stress by cross-sectional area to find wall thrust: $P_T = \\sigma_T A = E A \\alpha \\Delta T$.",
                "**Real-world expansion joints:** Steel bridges sit on roller rockers and high-current copper busbars include flexible braided shunts specifically so thermal growth stays unblocked and thermal stress stays near zero."
              ],
              "example": "Abutting steel railroad rails ($\\alpha = 11.7 \\times 10^{-6}/^\\circ\\text{C}$, $E = 200{,}000\\text{ MPa}$) with zero expansion gap warm by $\\Delta T = 20^\\circ\\text{C}$. The blocked thermal strain of $2.34 \\times 10^{-4}$ creates a compressive stress of $\\sigma_T = (200{,}000)(2.34 \\times 10^{-4}) =$ **$46.8\\text{ MPa}$**.",
              "trap": "Do not get the sign or boundary condition backward: constrained **heating** causes **compressive** stress (not tensile), and **free** unrestrained heating causes **zero** stress!",
              "problem": "Abutting steel rails ($\\alpha = 11.7 \\times 10^{-6}/^\\circ\\text{C}$, $E = 200\\text{ GPa}$) with zero expansion gap warm by **$\\Delta T = +20^\\circ\\text{C}$**. Find the thermal stress magnitude and sign.",
              "answer": "**$46.8\\text{ MPa}$ compressive**.",
              "walkthrough": "Given $\\alpha = 11.7 \\times 10^{-6}/^\\circ\\text{C}$, $E = 200\\text{ GPa}$ (gigapascals), $\\Delta T = 20^\\circ\\text{C}$ warming, and zero expansion gap, blocked expansion converts fully into stress via $\\sigma_T = E \\alpha \\Delta T$ regardless of rail length.\nStep 1: Convert $E = 200\\text{ GPa} = 200{,}000\\text{ MPa}$ (megapascals). Step 2: Compute blocked thermal strain: $\\varepsilon_T = (11.7 \\times 10^{-6})(20) = 2.34 \\times 10^{-4}$.\nStep 3: Multiply $\\sigma_T = (200{,}000\\text{ MPa})(2.34 \\times 10^{-4}) = 46.8\\text{ MPa}$. Sign check: warming makes rails try to expand against each other, creating **compressive** stress ($-46.8\\text{ MPa}$)."
            },
            {
              "label": "Poisson's Ratio ($\\nu$) & Elastic Constants ($E, G, K$)",
              "eq": "\\begin{aligned} \\nu &= -\\frac{\\varepsilon_{\\text{lat}}}{\\varepsilon_{\\text{long}}} \\\\ E &= 2 G(1 + \\nu) = 3 K(1 - 2\\nu) \\end{aligned}",
              "vars": [
                [
                  "$\\nu$",
                  "Poisson's ratio—the dimensionless ratio of sideways thinning strain to lengthwise stretching strain (typical metals range from $0.25$ to $0.35$, with $0.50$ as the incompressible upper limit)"
                ],
                [
                  "$E$",
                  "Young's (elastic) modulus measuring stiffness under direct tension or compression, in gigapascals (GPa)"
                ],
                [
                  "$G$",
                  "shear modulus (modulus of rigidity) measuring resistance to twisting or shearing, in gigapascals (GPa); structural steel is roughly $80$ to $83\\text{ GPa}$"
                ],
                [
                  "$K$",
                  "bulk modulus measuring resistance to uniform all-around squeezing pressure, in gigapascals (GPa)"
                ]
              ],
              "steps": [
                "Understand why the minus sign sits in $\\nu = -\\varepsilon_{\\text{lat}} / \\varepsilon_{\\text{long}}$: pulling a metal bar longer creates positive lengthwise strain while making its diameter slightly thinner (negative lateral strain), so the minus sign keeps $\\nu$ positive.",
                "Apply $E = 2 G(1 + \\nu)$ whenever a problem links Young's modulus $E$, shear modulus $G$, and Poisson's ratio $\\nu$.",
                "Apply $E = 3 K(1 - 2\\nu)$ whenever bulk modulus $K$ appears. Notice how $1 - 2\\nu$ approaches zero as $\\nu$ approaches $0.50$, meaning nearly incompressible materials like rubber have an enormous bulk modulus $K$."
              ],
              "variations": [
                "**Direct three-constant identity without $\\nu$:** Eliminating Poisson's ratio between the two equations produces $E = \\dfrac{9 K G}{3 K + G}$.",
                "**Physical bounds on Poisson's ratio:** For ordinary isotropic engineering materials, $0 \\le \\nu < 0.50$—cork sits near $0$, structural steel sits near $0.30$, and soft rubber approaches $0.50$.",
                "**Volume change under simple tension:** Pulling a bar axially changes its fractional volume by $\\Delta V / V = \\varepsilon_{\\text{long}}(1 - 2\\nu)$, which explains why $\\nu = 0.50$ keeps volume constant."
              ],
              "example": "A metal with $E = 200\\text{ GPa}$ and $\\nu = 0.25$ has shear modulus $G = 200 / [2(1.25)] = 200 / 2.5 =$ **$80\\text{ GPa}$** and bulk modulus $K = 200 / [3(0.50)] = 200 / 1.5 =$ **$133.33\\text{ GPa}$**.",
              "problem": "A metal has **$E = 200\\text{ GPa}$** and Poisson's ratio **$\\nu = 0.25$**. Compute its shear modulus $G$ and bulk modulus $K$.",
              "answer": "**$G = 80\\text{ GPa}$** and **$K = 133.3\\text{ GPa}$**.",
              "walkthrough": "Given $E = 200\\text{ GPa}$ and $\\nu = 0.25$ for an isotropic metal, use $E = 2 G(1 + \\nu)$ and $E = 3 K(1 - 2\\nu)$; all moduli keep gigapascals (GPa).\nStep 1 (Shear modulus): Compute denominator $2(1 + 0.25) = 2(1.25) = 2.50$, so $G = 200 / 2.50 = 80\\text{ GPa}$.\nStep 2 (Bulk modulus): Compute $1 - 2(0.25) = 0.50$, multiply by $3$ to get $1.50$, so $K = 200 / 1.50 = 133.33\\text{ GPa}$ ($133.3\\text{ GPa}$). Sanity check: $G$ is $40\\%$ of $E$ (typical for metals), and $K$ stays positive because $\\nu < 0.50$."
            },
            {
              "label": "Thin-Walled Pressure Vessels (Hoop versus Longitudinal Stress)",
              "eq": "\\begin{aligned} \\sigma_h &= \\frac{p d}{2 t} = \\frac{p r}{t} \\\\ \\sigma_L &= \\frac{p d}{4 t} = \\sigma_{\\text{sphere}} \\end{aligned}",
              "diagram": {
                "id": "str-pressure-vessel",
                "caption": "A thin-walled pressurized cylinder carries circumferential hoop stress around its wall that is twice as large as the longitudinal stress pulling along its length, which explains why overpressurized cylinders split lengthwise."
              },
              "vars": [
                [
                  "$\\sigma_h$",
                  "hoop (circumferential or tangential) stress wrapping around the cylinder and trying to rip it open lengthwise, in megapascals (MPa)—always **twice** as large as $\\sigma_L$"
                ],
                [
                  "$\\sigma_L$",
                  "longitudinal (axial) stress pulling along the cylinder length and trying to blow the end caps off, in megapascals (MPa)"
                ],
                [
                  "$p$",
                  "internal **gauge** pressure (pressure above outside atmospheric pressure) inside the tank or pipe, in megapascals (MPa)"
                ],
                [
                  "$d, r, t$",
                  "inner (or mean) diameter, radius, and wall thickness in millimeters (mm) or meters (m); thin-wall theory applies when $r / t \\ge 10$ (equivalently $d / t \\ge 20$)"
                ]
              ],
              "steps": [
                "Identify the vessel shape first: a **thin cylinder** has two unequal wall stresses ($\\sigma_h = p d / (2 t)$ around the hoop and $\\sigma_L = p d / (4 t)$ along the length), whereas a **thin sphere** carries the same smaller stress in every direction ($\\sigma_{\\text{sphere}} = p d / (4 t)$).",
                "When calculating required wall thickness or safe pressure for a cylindrical tank with a single allowable stress limit, **always design using hoop stress $\\sigma_h = p d / (2 t)$** because it is twice as large and governs failure.",
                "Double-check whether the problem gives **diameter $d$** or **radius $r$** before plugging in: $\\sigma_h = p d / (2 t) = p r / t$, so swapping $d$ and $r$ makes your answer off by a factor of $2$."
              ],
              "variations": [
                "**Why pressurized pipes split down the side:** As an everyday analogy, think of a hot dog splitting down its length on a grill—circumferential tension pulls the side skin apart twice as hard as lengthwise tension pulls the tips off (keeping in mind that real sausage casings are soft and non-uniform, whereas metal vessel formulas strictly assume uniform thin elastic walls with $d/t \\ge 20$).",
                "**Why huge gas storage tanks are spheres:** At the exact same diameter, wall thickness, and pressure, a spherical tank develops only half the wall stress of a cylinder, which is why industrial liquefied petroleum gas (LPG) storage tanks are built as big spheres.",
                "**Welded or riveted seam efficiency $\\eta_j$:** When a joint is weaker than solid plate (say $\\eta_j = 0.80$), multiply allowable stress by $\\eta_j$ in the denominator: $t = \\dfrac{p d}{2 \\sigma_{\\text{allow}} \\eta_j}$."
              ],
              "example": "A cylindrical tank with diameter $d = 200\\text{ mm}$ ($r = 100\\text{ mm}$) and wall thickness $t = 10\\text{ mm}$ holding $p = 5.0\\text{ MPa}$ develops hoop stress $\\sigma_h = 5.0(200)/20 =$ **$50\\text{ MPa}$**, while its longitudinal stress is exactly half at **$25\\text{ MPa}$**.",
              "trap": "Never mix up **radius $r$** and **diameter $d$** between $p r / t$ and $p d / (2 t)$, and never use $p d / (4 t)$ to size a cylinder unless the question specifically asks about the circumferential end seam!",
              "problem": "**Decision Pair (Hoop versus Longitudinal Stress):** A thin-walled cylindrical tank ($d = 200\\text{ mm}$, wall thickness $t = 10\\text{ mm}$) holds internal pressure **$p = 5.0\\text{ MPa}$**. Compute both hoop stress $\\sigma_h$ and longitudinal stress $\\sigma_L$—and state which seam fails first.",
              "answer": "**$\\sigma_h = 50\\text{ MPa}$**, **$\\sigma_L = 25\\text{ MPa}$**; the **longitudinal seam** splits first because hoop stress is twice as large.",
              "walkthrough": "Given $d = 200\\text{ mm}$, $t = 10\\text{ mm}$, and internal pressure $p = 5.0\\text{ MPa}$, check thin-wall validity first: $d / t = 200 / 10 = 20 \\ge 20$, so thin-wall formulas apply and millimeters cancel directly.\nStep 1 (Hoop stress): $\\sigma_h = p d / (2 t) = (5.0)(200) / [2(10)] = 1{,}000 / 20 = 50\\text{ MPa}$.\nStep 2 (Longitudinal stress): $\\sigma_L = p d / (4 t) = (5.0)(200) / [4(10)] = 1{,}000 / 40 = 25\\text{ MPa}$ (matching a thin sphere). Because hoop stress pulls across the lengthwise seam with twice the stress ($50$ compared with $25\\text{ MPa}$), the **longitudinal seam** splits first."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Mechanical Load Classifications & Elastic-Limit Terms",
          "headers": [
            "Term / Load Type",
            "Plain-English Definition & Exam Cue"
          ],
          "rows": [
            [
              "**Static Load**",
              "Applied slowly and gradually from zero up to its maximum value and then remains constant over time (for example, the steady dead weight of a transformer resting on its concrete pad)."
            ],
            [
              "**Impact Load**",
              "Applied suddenly with an initial velocity, creating dynamic stresses and deformations significantly larger than an equivalent static load (for example, a falling weight hitting a beam)."
            ],
            [
              "**Repeated Load**",
              "Cycles repeatedly between zero and a peak value of the same sign—such as zero to peak tension and back to zero—creating a risk of fatigue over many cycles."
            ],
            [
              "**Fluctuating / Alternating Load**",
              "Varies continuously in magnitude or reverses back and forth between tension and compression over time (primary fatigue driver, such as a spinning shaft under bending)."
            ],
            [
              "**Elastic Limit**",
              "Greatest stress a material can withstand without experiencing permanent deformation after unloading (cross-reference the **ESAS 09–10** guide for the full stress–strain diagram)."
            ],
            [
              "**Modulus of Resilience (vs. Toughness)**",
              "Maximum elastic strain energy per unit volume a material can absorb without permanent deformation—the triangular area under the linear elastic region up to yield ($u_r = \\frac{1}{2}\\sigma_y \\varepsilon_y = \\frac{\\sigma_y^2}{2E}$)—compared with **Modulus of Toughness**, which is the entire area under the stress–strain curve up to fracture."
            ]
          ],
          "problem": "**Decision Pair (Static vs. Impact Load & Elastic Limit vs. Modulus of Resilience):** How does a **static load** differ from an **impact load**, and how does the **elastic limit** differ from the **modulus of resilience**?",
          "answer": "A **static load** builds slowly from zero and stays constant, whereas an **impact load** strikes suddenly with initial velocity and generates much higher peak stress and deformation. The **elastic limit** is the peak **stress** allowed without permanent deformation after unloading, whereas the **modulus of resilience** is the maximum elastic **strain energy per unit volume** absorbed without permanent deformation.",
          "walkthrough": "Compare each pair by what physically happens to the material and what units the quantity measures. For load rate: a **static load** ramps gradually from zero to its final value so the structure absorbs it calmly with no extra kinetic energy, whereas an **impact load** arrives suddenly with initial velocity, forcing the member to absorb both weight and moving energy at once—which drives peak dynamic stress and deflection far above the static case. For elastic behavior: the **elastic limit** is a **stress threshold** (measured in megapascals, MPa) marking the highest pull or push before permanent set remains after unloading (see **ESAS 09–10** for the complete stress–strain curve). By contrast, the **modulus of resilience** is an **energy-per-volume area** (the triangle $\\frac{1}{2}\\sigma_y \\varepsilon_y = \\sigma_y^2 / (2E)$ under the elastic line up to yield), whereas **modulus of toughness** measures the entire area all the way out to fracture."
        }
      ]
    },
    {
      "id": "strength-torsion-beams-buckling",
      "heading": "4. Torsion, Helical Springs, Beam Bending & Shear, Mohr's Circle & Column Buckling",
      "lead": "This section covers how circular motor shafts twist under torque, how coiled helical springs stretch, how loaded beams resist bending and transverse shear, how Mohr's circle reveals peak principal stresses, and when tall slender columns suddenly buckle sideways.",
      "blocks": [
        {
          "type": "concept",
          "title": "Shaft Torsion & Close-Coiled Helical Springs",
          "body": "Twisting a circular drive shaft creates **shear stress** that equals zero right along the center axis and rises smoothly to its peak on the outer skin. Because the central core carries almost no twisting stress, a **hollow shaft** delivers far more torque per kilogram of steel than a solid shaft. Surprisingly, stretching or compressing a coiled **helical spring** works mainly by twisting its round wire in torsion as well!",
          "formulas": [
            {
              "label": "Torsion Shear Stress in Circular Shafts",
              "eq": "\\begin{aligned} \\tau_{\\max} &= \\frac{T r}{J} = \\frac{16 T}{\\pi d^3} \\quad (\\text{solid}) \\\\ J_{\\text{hollow}} &= \\frac{\\pi}{32}(D^4 - d^4) \\end{aligned}",
              "vars": [
                [
                  "$\\tau_{\\max}$",
                  "maximum torsional shear stress occurring on the outer skin of the shaft, in pascals (Pa) or megapascals (MPa)"
                ],
                [
                  "$T$",
                  "applied twisting torque in newton-meters ($\\text{N}\\cdot\\text{m}$); remember that $1\\text{ kN}\\cdot\\text{m} = 1{,}000\\text{ N}\\cdot\\text{m} = 10^6\\text{ N}\\cdot\\text{mm}$"
                ],
                [
                  "$J$",
                  "polar moment of inertia of the circular cross-section: $\\frac{\\pi}{32} d^4$ for a solid shaft and $\\frac{\\pi}{32}(D^4 - d^4)$ for a hollow shaft"
                ],
                [
                  "$r, d, D$",
                  "outer radius, solid diameter (or inner hole diameter for a hollow shaft), and hollow outer diameter, in meters (m) or millimeters (mm)"
                ]
              ],
              "steps": [
                "Verify whether the shaft is **solid** ($\\tau_{\\max} = 16 T / (\\pi d^3)$) or **hollow** ($\\tau_{\\max} = 16 T D / [\\pi (D^4 - d^4)]$).",
                "Keep units strictly consistent—either meters, pascals (Pa), and newton-meters ($\\text{N}\\cdot\\text{m}$), OR millimeters, megapascals (MPa), and newton-millimeters ($\\text{N}\\cdot\\text{mm}$)—paying close attention to the third and fourth powers on diameter.",
                "To solve directly for the minimum safe diameter of a solid shaft under allowable shear stress $\\tau_{\\text{allow}}$, rearrange and take the cube root: $d = \\sqrt[3]{\\dfrac{16 T}{\\pi \\tau_{\\text{allow}}}}$."
              ],
              "variations": [
                "**Comparing hollow and solid shafts:** Allowable torque capacity scales directly with $\\tau_{\\text{allow}} (D^4 - d^4) / D$, letting you compare two shaft designs quickly without recalculating every constant.",
                "**Why hollow shafts save weight:** Inside a solid shaft, shear stress grows linearly from zero at the core to $\\tau_{\\max}$ at the outer surface ($\\tau = T r / J$). Removing the lightly stressed middle core cuts a lot of weight while giving up very little twisting strength.",
                "**Direct stress–twist shortcut (no torque needed):** Eliminating $T$ between $\\tau = T r / J$ and $\\theta = T L / (J G)$ gives $\\tau = \\dfrac{G r \\theta}{L} = \\dfrac{G d \\theta}{2 L}$ directly whenever twist angle $\\theta$ (in radians) is known."
              ],
              "example": "Applying torque $T = 1.0\\text{ kN}\\cdot\\text{m}$ ($1{,}000\\text{ N}\\cdot\\text{m}$) to a solid $d = 40\\text{ mm}$ ($0.040\\text{ m}$) steel shaft produces outer-surface shear stress $\\tau_{\\max} = 16(1{,}000) / [\\pi(0.040^3)] =$ **$79.58\\text{ MPa}$**.",
              "problem": "Applying torque **$T = 1.0\\text{ kN}\\cdot\\text{m}$** to a **$d = 40\\text{ mm}$** solid shaft produces what maximum torsional shear stress $\\tau_{\\max}$?",
              "answer": "**$79.6\\text{ MPa}$**.",
              "walkthrough": "Convert inputs to base International System of Units (meters and newtons): $d = 40\\text{ mm} = 0.040\\text{ m}$ and $T = 1.0\\text{ kN}\\cdot\\text{m} = 1{,}000\\text{ N}\\cdot\\text{m}$. For a solid circular shaft, $\\tau_{\\max} = 16 T / (\\pi d^3)$.\nStep 1: Numerator $16 T = 16(1{,}000) = 16{,}000\\text{ N}\\cdot\\text{m}$. Step 2: Cube $d$: $0.040^3 = 6.4 \\times 10^{-5}\\text{ m}^3$, then multiply by $\\pi$ to get denominator $\\pi d^3 = 2.0106 \\times 10^{-4}\\text{ m}^3$.\nStep 3: Divide $16{,}000 / (2.0106 \\times 10^{-4}) = 7.958 \\times 10^7\\text{ Pa} = 79.58\\text{ MPa}$ ($79.6\\text{ MPa}$). Sanity check in millimeters: $16(10^6) / [\\pi(64{,}000)] = 79.58\\text{ N/mm}^2 = 79.58\\text{ MPa}$."
            },
            {
              "label": "Angle of Twist ($\\theta$) & Shaft Power–Torque Link",
              "eq": "\\begin{aligned} \\theta &= \\frac{T L}{J G} \\quad (\\text{radians}) \\\\ P &= T \\omega = \\frac{2\\pi N T}{60} \\end{aligned}",
              "vars": [
                [
                  "$\\theta$",
                  "angle of twist over shaft length $L$, always produced in **radians (rad)**; multiply by $180 / \\pi$ to convert into degrees"
                ],
                [
                  "$L, G$",
                  "shaft length in meters (m) and shear modulus of rigidity in pascals (Pa) or gigapascals (GPa); structural steel is roughly $80$ to $83\\text{ GPa}$"
                ],
                [
                  "$P, N$",
                  "transmitted mechanical power in watts (W) and shaft rotation speed in **revolutions per minute (RPM)**"
                ]
              ],
              "steps": [
                "When a problem states motor power $P$ in watts (W) and rotational speed $N$ in revolutions per minute (RPM), extract shaft torque first using $T = \\dfrac{60 P}{2\\pi N}$ in newton-meters ($\\text{N}\\cdot\\text{m}$).",
                "If an allowable twist limit is given in **degrees** (such as $3^\\circ$), multiply by $\\pi / 180$ to convert it into **radians** before solving $\\theta = T L / (J G)$.",
                "To solve for the minimum diameter of a solid shaft meeting a maximum twist angle limit $\\theta_{\\text{rad}}$, take the fourth root: $d = \\sqrt[4]{\\dfrac{32 T L}{\\pi G \\theta_{\\text{rad}}}}$."
              ],
              "variations": [
                "**Twist per meter of shaft length:** Dividing both sides by $L$ gives $\\theta / L = T / (J G)$ in radians per meter (multiply by $180 / \\pi$ for degrees per meter).",
                "**Shafts in series compared with parallel:** Shafts joined end to end (in series) carry the same torque and their twist angles add ($\\theta_{\\text{total}} = \\sum T_i L_i / (J_i G_i)$); shafts coupled side by side (in parallel) twist through the exact same angle ($\\theta_1 = \\theta_2$) while splitting the applied torque ($T_1 + T_2 = T$).",
                "**Dual-criterion shaft design:** When a motor shaft must satisfy both a shear-stress limit and a maximum twist-angle limit, calculate required diameter $d$ from both criteria and always choose the **larger** diameter."
              ],
              "example": "Over length $L = 3.0\\text{ m}$ ($G = 80\\text{ GPa}$), the $d = 40\\text{ mm}$ steel shaft carrying $T = 1{,}000\\text{ N}\\cdot\\text{m}$ has $J = 2.513 \\times 10^{-7}\\text{ m}^4$ and twists through $\\theta = 3{,}000 / 20{,}106.2 = 0.1492\\text{ rad} =$ **$8.55^\\circ$**.",
              "trap": "Plugging degrees directly into $\\theta = T L / (J G)$ without multiplying by $\\pi / 180$ makes your answer off by an enormous factor of **$57.3$ times**!",
              "problem": "For the same **$d = 40\\text{ mm}$**, **$L = 3.0\\text{ m}$** steel shaft ($G = 80\\text{ GPa}$, $T = 1.0\\text{ kN}\\cdot\\text{m}$), find the angle of twist $\\theta$ in degrees.",
              "answer": "**$8.55^\\circ$** ($0.1492\\text{ rad}$).",
              "walkthrough": "Convert inputs to meters, newtons, and pascals: $d = 0.040\\text{ m}$, $L = 3.0\\text{ m}$, $G = 80 \\times 10^9\\text{ Pa}$, and $T = 1{,}000\\text{ N}\\cdot\\text{m}$. Formula $\\theta = T L / (J G)$ gives radians directly.\nStep 1: Compute $d^4 = 0.040^4 = 2.56 \\times 10^{-6}\\text{ m}^4$, so $J = \\frac{\\pi}{32}(2.56 \\times 10^{-6}) = 2.5133 \\times 10^{-7}\\text{ m}^4$.\nStep 2: Numerator $T L = 3{,}000\\text{ N}\\cdot\\text{m}^2$ and denominator $J G = (2.5133 \\times 10^{-7})(80 \\times 10^9) = 20{,}106.2\\text{ N}\\cdot\\text{m}^2$, giving $\\theta = 3{,}000 / 20{,}106.2 = 0.1492\\text{ rad}$.\nStep 3: Convert to degrees: $0.1492 \\times (180 / \\pi) = 8.55^\\circ$ (a sensible few-degree twist for a $3\\text{ m}$ shaft near $80$ megapascals (MPa) shear stress)."
            },
            {
              "label": "Close-Coiled Helical Spring Deflection",
              "eq": "\\delta = \\frac{64 P R^3 n}{G d^4}",
              "vars": [
                [
                  "$\\delta$",
                  "axial stretch or compression of the coiled helical spring, in meters (m) or millimeters (mm)"
                ],
                [
                  "$P$",
                  "axial force pulling or compressing the spring along its centerline, in newtons (N)"
                ],
                [
                  "$R, d$",
                  "mean coil radius measured from coil centerline to wire centerline, and solid wire diameter, both in meters (m)"
                ],
                [
                  "$n, G$",
                  "number of active coils (turns) and the spring wire's shear modulus of rigidity in pascals (Pa) or gigapascals (GPa)"
                ]
              ],
              "steps": [
                "Keep **mean coil radius $R$** and **wire diameter $d$** completely separate—notice that $R$ is **cubed** ($R^3$) in the numerator while wire diameter $d$ is raised to the **fourth power** ($d^4$) in the denominator.",
                "Convert $R$ and $d$ to meters, $P$ to newtons (N), and $G$ to pascals (Pa) so deflection $\\delta$ comes out in meters, then multiply by $1{,}000$ to express it in millimeters (mm).",
                "If a question asks for the spring rate (stiffness constant $k = P / \\delta$), invert the deflection ratio to get $k = \\dfrac{G d^4}{64 R^3 n}$ in newtons per meter (N/m)."
              ],
              "variations": [
                "**Maximum spring shear stress with Wahl correction factor:** Accounting for wire curvature and direct shear gives $\\tau_{\\max} = \\dfrac{16 P R}{\\pi d^3}\\left(\\dfrac{4 m - 1}{4 m - 4} + \\dfrac{0.615}{m}\\right)$, where spring index $m = 2 R / d = D / d$.",
                "**Springs in parallel compared with series:** Springs mounted side by side (in parallel) add stiffness ($k_{\\text{eq}} = k_1 + k_2$), whereas springs linked end to end (in series) add flexibility ($1 / k_{\\text{eq}} = 1 / k_1 + 1 / k_2$).",
                "**Cutting a coil spring in half:** Because stiffness $k$ is inversely proportional to coil count $n$, cutting a spring into two equal halves makes each half **twice as stiff** ($2 k$)."
              ],
              "example": "A steel helical spring with $n = 25$ active turns of $d = 15\\text{ mm}$ wire wound at mean radius $R = 100\\text{ mm}$ ($G = 83\\text{ GPa}$) carrying $P = 1.5\\text{ kN}$ deflects by $\\delta = 2{,}400 / 4{,}201.875 = 0.5712\\text{ m} =$ **$571.2\\text{ mm}$**.",
              "problem": "A steel helical spring ($n = 25$ coils, wire $d = 15\\text{ mm}$, coil radius $R = 100\\text{ mm}$, $G = 83\\text{ GPa}$) carries **$P = 1.5\\text{ kN}$**. Compute axial deflection $\\delta$.",
              "answer": "**$571.2\\text{ mm}$**.",
              "walkthrough": "Convert inputs to meters, newtons, and pascals: $n = 25$, wire $d = 0.015\\text{ m}$, coil radius $R = 0.10\\text{ m}$, $G = 83 \\times 10^9\\text{ Pa}$, and $P = 1{,}500\\text{ N}$. Close-coiled spring torsion gives $\\delta = 64 P R^3 n / (G d^4)$.\nStep 1 (Numerator): Cube $R^3 = 0.10^3 = 0.001\\text{ m}^3$, so $64(1{,}500)(0.001)(25) = 2{,}400\\text{ N}\\cdot\\text{m}^3$.\nStep 2 (Denominator): Raise $d^4 = 0.015^4 = 5.0625 \\times 10^{-8}\\text{ m}^4$, then multiply by $G$: $(83 \\times 10^9)(5.0625 \\times 10^{-8}) = 4{,}201.875\\text{ N}\\cdot\\text{m}^2$.\nStep 3: Divide $2{,}400 / 4{,}201.875 = 0.5712\\text{ m} = 571.2\\text{ mm}$—a realistic large deflection for $25$ wide $200\\text{ mm}$-diameter coils."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Beams (Bending & Shear), Mohr's Circle & Euler Column Buckling",
          "body": "As an everyday analogy, imagine bending a long foam pool noodle downward in the middle: the top surface wrinkles together in **compression**, the bottom surface stretches apart in **tension**, and the centerline in between keeps its exact original length as the **neutral axis** (while real steel and timber beams deform by tiny elastic amounts obeying linear stress distribution). Inside a loaded beam, bending stress is zero at the neutral axis while **transverse shear stress** reaches its peak right there! Next, **Mohr's circle** combines normal and shear stresses to expose the hidden maximum principal stresses on rotated planes, and **Euler's formula** predicts when tall, slender columns snap sideways in buckling.",
          "formulas": [
            {
              "label": "Beam Flexure (Bending Stress) & Section Modulus ($S$)",
              "eq": "\\begin{aligned} \\sigma &= \\frac{M y}{I}, \\quad \\sigma_{\\max} = \\frac{M c}{I} = \\frac{M}{S} \\\\ S_{\\text{rect}} &= \\frac{b h^2}{6} \\end{aligned}",
              "diagram": {
                "id": "str-beam-shear-moment",
                "caption": "For a simply supported beam carrying a center point load $P$, the Free-Body Diagram (FBD), Shear Force Diagram ($+P/2$ stepping to $-P/2$), and triangular Bending Moment Diagram align vertically to show that peak moment $M_{\\max} = PL/4$—which drives peak bending stress $\\sigma_{\\max} = M c / I$—occurs right where shear $V$ crosses zero."
              },
              "vars": [
                [
                  "$\\sigma, \\sigma_{\\max}$",
                  "bending normal stress at vertical distance $y$ from the neutral axis, reaching its peak at the farthest outer fiber $y = c$, in pascals (Pa) or megapascals (MPa)"
                ],
                [
                  "$M$",
                  "internal bending moment at the cross-section in newton-meters ($\\text{N}\\cdot\\text{m}$), which reaches its peak wherever internal shear force $V$ crosses zero"
                ],
                [
                  "$I, S$",
                  "centroidal area moment of inertia ($\\text{m}^4$) and **section modulus** $S = I / c$ ($\\text{m}^3$); for a rectangle $S = b h^2 / 6$, and for a solid circle $S = \\pi d^3 / 32$"
                ]
              ],
              "steps": [
                "Find the maximum internal bending moment $M_{\\max}$ along the beam span. Memorize the four classic shortcuts: simply supported beam with midpoint load ($P L / 4$), simply supported beam with uniformly distributed load ($w L^2 / 8$), cantilever with tip load ($P L$), and cantilever with uniformly distributed load ($w L^2 / 2$).",
                "Compute the section modulus $S = I / c$. For a solid rectangular cross-section, skip computing $I$ separately and use $S = b h^2 / 6$ straight away.",
                "Divide $M_{\\max}$ by $S$ (in consistent meters and newtons, or millimeters and newtons) to get peak outer-fiber bending stress $\\sigma_{\\max}$."
              ],
              "variations": [
                "**Shear–moment calculus link:** Because $dV / dx = -w(x)$ and $dM / dx = V(x)$, the **maximum bending moment always occurs right where the shear diagram $V$ crosses zero**.",
                "**Point of inflection (contraflexure):** The exact spot along a beam where bending moment equals zero ($M = 0$) and the beam's curvature flips from sagging (smiling) to hogging (frowning).",
                "**Unsymmetric cross-sections such as T-beams:** Because the neutral axis does not sit at mid-height, the top distance $c_{\\text{top}}$ and bottom distance $c_{\\text{bottom}}$ are unequal—always check both outer fibers, especially for brittle materials whose tension and compression limits differ!"
              ],
              "example": "A rectangular beam ($b = 100\\text{ mm}$, $h = 200\\text{ mm}$) resisting bending moment $M = 40\\text{ kN}\\cdot\\text{m}$ has section modulus $S = (0.10)(0.20^2)/6 = 6.667 \\times 10^{-4}\\text{ m}^3$, giving maximum outer-edge bending stress $\\sigma_{\\max} = 40{,}000 / (6.667 \\times 10^{-4}) =$ **$60.0\\text{ MPa}$**.",
              "problem": "A **$100\\text{ mm} \\times 200\\text{ mm}$** rectangular beam resists bending moment **$M = 40\\text{ kN}\\cdot\\text{m}$**. Find maximum bending stress $\\sigma_{\\max}$ and its location.",
              "answer": "**$60.0\\text{ MPa}$** at the **outer top and bottom edges**.",
              "walkthrough": "Convert inputs to meters and newtons: $b = 0.10\\text{ m}$, $h = 0.20\\text{ m}$, and $M = 40{,}000\\text{ N}\\cdot\\text{m}$. For a symmetric rectangle, section modulus $S = b h^2 / 6$ applies directly.\nStep 1: Square height $h^2 = 0.20^2 = 0.04\\text{ m}^2$, multiply $b h^2 = (0.10)(0.04) = 0.004\\text{ m}^3$, and divide by $6$ to get $S = 6.667 \\times 10^{-4}\\text{ m}^3$.\nStep 2: Divide moment by section modulus: $\\sigma_{\\max} = 40{,}000 / (6.667 \\times 10^{-4}) = 6.0 \\times 10^7\\text{ Pa} = 60.0\\text{ MPa}$. Because $\\sigma = M y / I$ grows linearly from the neutral axis, this peak occurs at the **outer top and bottom edges** ($y = 100\\text{ mm}$), while stress is zero at the neutral axis."
            },
            {
              "label": "Transverse Shear Stress in Beams",
              "eq": "\\begin{aligned} \\tau &= \\frac{V Q}{I b} \\\\ \\tau_{\\max,\\text{rect}} &= \\frac{3 V}{2 A}, \\quad \\tau_{\\max,\\text{circ}} = \\frac{4 V}{3 A} \\end{aligned}",
              "vars": [
                [
                  "$\\tau$",
                  "transverse (horizontal and vertical) shear stress at cut height $y$, in pascals (Pa) or megapascals (MPa)—equals zero at the top and bottom edges and reaches its **maximum at the neutral axis**"
                ],
                [
                  "$V$",
                  "internal vertical shear force acting across the beam section, in newtons (N)"
                ],
                [
                  "$Q$",
                  "first moment of area ($A' \\bar{y}'$) of the cross-sectional slice lying **beyond** cut height $y$, measured from the neutral axis, in $\\text{m}^3$"
                ],
                [
                  "$I, b$",
                  "centroidal moment of inertia of the entire cross-section ($\\text{m}^4$) and beam width $b$ measured right at the cut height (m)"
                ]
              ],
              "steps": [
                "If the beam has a solid **rectangular** cross-section, skip computing $Q$ and jump straight to the exact peak shear shortcut at the neutral axis: $\\tau_{\\max} = \\dfrac{3 V}{2 A} = 1.5\\,\\tau_{\\text{avg}}$.",
                "If the beam has a solid **circular** cross-section, jump straight to $\\tau_{\\max} = \\dfrac{4 V}{3 A} = 1.333\\,\\tau_{\\text{avg}}$ at the horizontal diameter.",
                "For built-up I-beams or T-beams, calculate $Q = A' \\bar{y}'$ for all area above the neutral axis and divide by $I \\cdot b_{\\text{web}}$. Because the vertical web is much narrower than the wide flanges, the thin web carries more than $90\\%$ of the vertical shear."
              ],
              "variations": [
                "**Exact opposite peak locations from bending:** At the top and bottom outer edges, bending stress $\\sigma$ reaches maximum while transverse shear $\\tau$ drops to zero. Right at the neutral axis, bending stress $\\sigma$ drops to zero while transverse shear $\\tau$ hits its maximum!",
                "**Horizontal shear flow ($q$):** Defined as $q = V Q / I$ in newtons per meter (N/m), shear flow tells engineers how closely to space nails, bolts, or welds holding built-up wooden or steel beams together so the layers do not slide past each other.",
                "**Thin-walled circular pipe in bending:** Maximum transverse shear at the neutral axis is approximately $\\tau_{\\max} \\approx 2 V / A$."
              ],
              "example": "When the $100\\text{ mm} \\times 200\\text{ mm}$ rectangular beam ($A = 0.020\\text{ m}^2$) resists vertical shear $V = 60\\text{ kN}$, average shear is $3.0\\text{ MPa}$ and maximum transverse shear right at the neutral axis is $1.5 \\times 3.0 =$ **$4.5\\text{ MPa}$**.",
              "problem": "**Decision Pair (Bending versus Shear Location):** The same **$100\\text{ mm} \\times 200\\text{ mm}$** beam carries vertical shear **$V = 60\\text{ kN}$**. Compute $\\tau_{\\max}$ and state where it peaks.",
              "answer": "**$4.5\\text{ MPa}$** at the **neutral axis** (opposite from bending).",
              "walkthrough": "Convert inputs to meters and newtons: $b = 0.10\\text{ m}$, $h = 0.20\\text{ m}$, and vertical shear $V = 60{,}000\\text{ N}$. For a rectangle, $\\tau = V Q / (I b)$ simplifies to $\\tau_{\\max} = 1.5 (V / A)$ at mid-height.\nStep 1: Cross-sectional area $A = (0.10)(0.20) = 0.020\\text{ m}^2$. Step 2: Average shear stress is $\\tau_{\\text{avg}} = 60{,}000 / 0.020 = 3.0 \\times 10^6\\text{ Pa} = 3.0\\text{ MPa}$.\nStep 3: Multiply by the rectangular peak factor $1.5$: $\\tau_{\\max} = 1.5(3.0) = 4.5\\text{ MPa}$ at the **neutral axis**, dropping to zero at the outer edges—opposite the $60.0\\text{ MPa}$ bending peak."
            },
            {
              "label": "Mohr's Circle — Principal Stresses & Maximum In-Plane Shear",
              "eq": "\\begin{aligned} \\sigma_{1,2} &= \\frac{\\sigma_x + \\sigma_y}{2} \\pm R \\\\ R &= \\sqrt{\\left(\\frac{\\sigma_x - \\sigma_y}{2}\\right)^2 + \\tau_{xy}^2} \\end{aligned}",
              "diagram": {
                "id": "str-mohrs-circle",
                "caption": "Mohr's circle maps normal and shear stresses onto a single circle centered at the average normal stress, placing the principal stresses on the horizontal axis where shear is zero and the maximum in-plane shear stress at the circle's top and bottom."
              },
              "vars": [
                [
                  "$\\sigma_1, \\sigma_2$",
                  "principal stresses—the maximum and minimum normal stresses occurring on rotated planes where shear stress is exactly zero, in megapascals (MPa)"
                ],
                [
                  "$\\sigma_x, \\sigma_y$",
                  "applied normal stresses on the original $x$ and $y$ faces in megapascals (MPa), taking tension as positive and compression as negative"
                ],
                [
                  "$\\tau_{xy}$",
                  "applied in-plane shear stress acting along the faces of the stress element, in megapascals (MPa)"
                ],
                [
                  "$C, R$",
                  "Mohr's circle center $C = (\\sigma_x + \\sigma_y) / 2$ (average normal stress) and radius $R$, which directly equals maximum in-plane shear stress $\\tau_{\\max}$"
                ]
              ],
              "steps": [
                "Assign stress signs carefully before computing: every **tensile** normal stress is positive, and every **compressive** normal stress is negative.",
                "Find the circle center $C = (\\sigma_x + \\sigma_y) / 2$, the half-difference $(\\sigma_x - \\sigma_y) / 2$, and the circle radius $R = \\sqrt{[(\\sigma_x - \\sigma_y) / 2]^2 + \\tau_{xy}^2}$.",
                "Read off all three critical answers straight from $C$ and $R$: $\\sigma_1 = C + R$, $\\sigma_2 = C - R$, and maximum in-plane shear stress $\\tau_{\\max} = R$."
              ],
              "variations": [
                "**Orientation of principal planes:** The rotation angle to the principal planes satisfies $\\tan(2\\theta_p) = \\dfrac{2\\tau_{xy}}{\\sigma_x - \\sigma_y}$. Always remember that angles plotted on Mohr's circle are **$2\\theta$**—double the physical angle $\\theta$ on the actual metal part!",
                "**Pure shear ($\\sigma_x = \\sigma_y = 0$ and $\\tau_{xy} = \\tau_0$):** The circle centers at zero with $\\sigma_1 = +\\tau_0$ and $\\sigma_2 = -\\tau_0$ tilted at $45^\\circ$ physically—the exact reason twisting a brittle piece of chalk snaps it cleanly along a $45^\\circ$ spiral!",
                "**Absolute three-dimensional (3D) maximum shear:** Whenever $\\sigma_1$ and $\\sigma_2$ share the same sign (both positive or both negative), include the zero out-of-plane stress $\\sigma_3 = 0$ so $\\tau_{\\text{abs}} = \\max(|\\sigma_1| / 2,\\, |\\sigma_2| / 2,\\, R)$.",
                "**Formal definition of plane stress ($xy$-plane):** A **state of plane stress in the $xy$-plane** is defined by all three stress components on the out-of-plane $z$-face equaling zero: **$\\sigma_z = \\tau_{xz} = \\tau_{yz} = 0$**. That leaves only the three in-plane stresses—$\\sigma_x$, $\\sigma_y$, and $\\tau_{xy}$—none of which are required to be zero."
              ],
              "example": "A stressed steel bracket with $\\sigma_x = 80\\text{ MPa}$, $\\sigma_y = 20\\text{ MPa}$, and $\\tau_{xy} = 40\\text{ MPa}$ has circle center $C = 50\\text{ MPa}$ and a clean 3-4-5 radius $R = \\sqrt{30^2 + 40^2} =$ **$50\\text{ MPa}$** ($\\tau_{\\max}$), yielding principal stresses $\\sigma_1 =$ **$100\\text{ MPa}$** and $\\sigma_2 =$ **$0\\text{ MPa}$**.",
              "problem": "A stressed bracket has **$\\sigma_x = 80\\text{ MPa}$**, **$\\sigma_y = 20\\text{ MPa}$**, and **$\\tau_{xy} = 40\\text{ MPa}$**. Find principal stresses $\\sigma_1, \\sigma_2$ and maximum in-plane shear $\\tau_{\\max}$.",
              "answer": "**$\\sigma_1 = 100\\text{ MPa}$**, **$\\sigma_2 = 0\\text{ MPa}$**, and **$\\tau_{\\max} = 50\\text{ MPa}$**.",
              "walkthrough": "Given plane stresses $\\sigma_x = 80\\text{ MPa}$ (positive tension), $\\sigma_y = 20\\text{ MPa}$ (positive tension), and $\\tau_{xy} = 40\\text{ MPa}$, Mohr's circle combines normal and shear stress to find peak stresses on rotated planes.\nStep 1 (Center): $C = (80 + 20) / 2 = 100 / 2 = 50\\text{ MPa}$. Step 2 (Radius): Half-difference is $(80 - 20) / 2 = 30\\text{ MPa}$, so $R = \\sqrt{30^2 + 40^2} = \\sqrt{900 + 1{,}600} = \\sqrt{2{,}500} = 50\\text{ MPa}$, giving $\\tau_{\\max} = 50\\text{ MPa}$.\nStep 3 (Principals): $\\sigma_1 = 50 + 50 = 100\\text{ MPa}$ and $\\sigma_2 = 50 - 50 = 0\\text{ MPa}$. Sanity check: $\\sigma_1 + \\sigma_2 = 100\\text{ MPa}$ equals $\\sigma_x + \\sigma_y = 80 + 20 = 100\\text{ MPa}$."
            },
            {
              "label": "Euler Column Buckling Load & Slenderness Ratio",
              "eq": "\\begin{aligned} P_{cr} &= \\frac{\\pi^2 E I_{\\min}}{L_e^2} \\\\ L_e &= K L, \\quad SR = \\frac{L_e}{r_{\\min}} \\end{aligned}",
              "diagram": {
                "id": "str-euler-buckling",
                "caption": "End supports change a column's buckled wave shape and effective length, so clamping both ends halves the effective length and multiplies the critical buckling load by four compared with pinned ends."
              },
              "vars": [
                [
                  "$P_{cr}$",
                  "critical axial compressive load at which a long slender column suddenly bows sideways (buckles), in newtons (N) or kilonewtons (kN)"
                ],
                [
                  "$E$",
                  "Young's modulus of elasticity in pascals (Pa) or gigapascals (GPa)—notice that elastic buckling depends on **stiffness $E$**, not on yield strength!"
                ],
                [
                  "$I_{\\min}$",
                  "smallest centroidal area moment of inertia of the cross-section in $\\text{m}^4$—an unbraced column always buckles about its weakest bending axis"
                ],
                [
                  "$L_e, SR$",
                  "effective buckling length $L_e = K L$ in meters (m) set by end supports, and dimensionless **slenderness ratio ($SR$)** $= L_e / r_{\\min}$, where $r_{\\min} = \\sqrt{I_{\\min} / A}$ is the minimum radius of gyration"
                ]
              ],
              "steps": [
                "Calculate the centroidal moment of inertia about both cross-sectional axes ($I_x$ and $I_y$) and always select the **smaller** one ($I_{\\min}$), unless lateral mid-height bracing specifically prevents buckling in that weak direction.",
                "Pick the theoretical effective-length factor $K$ matching the column's end supports from the table below to compute $L_e = K L$.",
                "Evaluate $P_{cr} = \\pi^2 E I_{\\min} / L_e^2$ in consistent meters, newtons, and pascals, and verify that critical stress $\\sigma_{cr} = P_{cr} / A = \\pi^2 E / SR^2$ stays below the material's proportional limit (confirming the column is truly slender enough for Euler's formula)."
              ],
              "variations": [
                "**Doubling column length ($2 L$):** Because $L_e$ is squared in the denominator ($P_{cr} \\propto 1 / L_e^2$), doubling a column's height slashes its safe buckling load down to **one-fourth**!",
                "**Fixed–fixed compared with pinned–pinned ends:** Clamping both ends prevents end rotation, cuts effective length in half ($K = 0.5$), and multiplies buckling load by **$4$ times**.",
                "**Why high-strength steel does not help slender columns:** Mild structural steel and expensive high-strength alloy steel share nearly the exact same stiffness ($E \\approx 200\\text{ GPa}$), so upgrading steel strength barely changes the elastic Euler buckling load at all—you must widen the cross-section ($I_{\\min}$) or shorten $L_e$ instead."
              ],
              "example": "A $4.0\\text{ m}$ pinned–pinned ($K = 1.0$) steel column with $E = 200\\text{ GPa}$ and $I_{\\min} = 2.0 \\times 10^{-6}\\text{ m}^4$ buckles at $P_{cr} = \\pi^2(200 \\times 10^9)(2.0 \\times 10^{-6}) / 4.0^2 = 3{,}947{,}842 / 16 =$ **$246.74\\text{ kN}$**.",
              "trap": "Watch out for the two most common buckling mistakes: (1) plugging in the strong-axis inertia $I_{\\max}$ instead of the weak-axis **$I_{\\min}$**, and (2) forgetting to **square** $K$ inside $L_e^2 = (K L)^2$!",
              "problem": "Find the critical Euler buckling load $P_{cr}$ of a **$4.0\\text{ m}$** pinned-pinned ($K = 1.0$) steel column with $E = 200\\text{ GPa}$ and $I_{\\min} = 2.0 \\times 10^{-6}\\text{ m}^4$.",
              "answer": "**$246.7\\text{ kN}$**.",
              "walkthrough": "Given $L = 4.0\\text{ m}$, pinned ends ($K = 1.0$, so $L_e = 1.0 \\times 4.0 = 4.0\\text{ m}$), $E = 200\\text{ GPa} = 200 \\times 10^9\\text{ Pa}$, and weak-axis $I_{\\min} = 2.0 \\times 10^{-6}\\text{ m}^4$, apply Euler's formula $P_{cr} = \\pi^2 E I_{\\min} / L_e^2$.\nStep 1 (Numerator): Multiply $E I_{\\min} = (200 \\times 10^9)(2.0 \\times 10^{-6}) = 400{,}000\\text{ N}\\cdot\\text{m}^2$, then multiply by $\\pi^2 \\approx 9.8696$ to get $3{,}947{,}842\\text{ N}\\cdot\\text{m}^2$.\nStep 2 (Denominator & Load): Square $L_e^2 = 4.0^2 = 16.0\\text{ m}^2$, then divide $P_{cr} = 3{,}947{,}842 / 16.0 = 246{,}740\\text{ N} = 246.74\\text{ kN}$ ($246.7\\text{ kN}$). Sanity check: yield strength never entered—slender buckling depends only on stiffness $E$, weak axis $I_{\\min}$, and $L_e$."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Euler Column Effective-Length Factor ($K$) & Relative Buckling Strength",
          "headers": [
            "Column End Conditions",
            "Theoretical Factor $K$",
            "Effective Length $L_e$",
            "Relative Buckling Load ($1 / K^2$)"
          ],
          "rows": [
            [
              "**Pinned – Pinned** (both ends hinged and free to pivot)",
              "$1.0$",
              "$1.0\\,L$",
              "$1\\times$ (standard baseline)"
            ],
            [
              "**Fixed – Fixed** (both ends rigidly clamped against rotation)",
              "$0.5$",
              "$0.5\\,L$",
              "**$4\\times$ stronger** than pinned–pinned"
            ],
            [
              "**Fixed – Pinned** (one end clamped, one end hinged)",
              "$0.7$ (exact $1 / \\sqrt{2}$)",
              "$0.707\\,L$",
              "**$2\\times$ stronger** than pinned–pinned"
            ],
            [
              "**Fixed – Free** (flagpole or cantilever free to sway at top)",
              "$2.0$",
              "$2.0\\,L$",
              "**$1/4$ as strong** (weakest case)"
            ]
          ],
          "problem": "**Decision Pair (Euler Column End Conditions):** Compared to a pinned–pinned column ($K = 1.0$), by what exact factor does the critical buckling load change if both ends are **fixed–fixed** ($K = 0.5$) versus **fixed–free cantilever** ($K = 2.0$)?",
          "answer": "**Fixed–fixed** is **$4\\times$ stronger** ($1 / 0.5^2 = 4$); **fixed–free** drops to **$1/4$ as strong** ($1 / 2^2 = 0.25$).",
          "walkthrough": "In Euler's buckling formula, $P_{cr} = \\frac{\\pi^2 E I_{\\min}}{(K L)^2} = \\frac{1}{K^2} \\cdot \\frac{\\pi^2 E I_{\\min}}{L^2}$, so keeping $E$, $I_{\\min}$, and $L$ fixed means buckling load scales strictly with $1 / K^2$.\nRelative to pinned–pinned ($K = 1.0$, factor $1$), fixed–fixed clamping gives $K = 0.5$, so $K^2 = 0.25$ and $1 / 0.25 = 4$ (**four times stronger**). A sway-free flagpole cantilever gives $K = 2.0$, so $K^2 = 4.0$ and $1 / 4.0 = 0.25$ (**one-fourth as strong**)—a full $16$-fold spread between the strongest and weakest support setups."
        },
        {
          "type": "table",
          "caption": "Standard Elastic Beam Deflections, Slopes & Peak Moments (Quick-Reference Table)",
          "headers": [
            "Beam Support & Load Type",
            "Peak Moment $M_{\\max}$",
            "Max Slope $\\theta_{\\max}$ (rad)",
            "Max Deflection $\\delta_{\\max}$"
          ],
          "rows": [
            [
              "**Cantilever**, end point load $P$",
              "$P L$ (at wall)",
              "$\\dfrac{P L^2}{2 E I}$ (at tip)",
              "**$\\dfrac{P L^3}{3 E I}$** (at tip)"
            ],
            [
              "**Cantilever**, full-span uniformly distributed load (UDL) $w$",
              "$\\dfrac{w L^2}{2}$ (at wall)",
              "$\\dfrac{w L^3}{6 E I}$ (at tip)",
              "**$\\dfrac{w L^4}{8 E I}$** (at tip)"
            ],
            [
              "**Simply supported**, midspan point load $P$",
              "$\\dfrac{P L}{4}$ (at center)",
              "$\\dfrac{P L^2}{16 E I}$ (at ends)",
              "**$\\dfrac{P L^3}{48 E I}$** (at center)"
            ],
            [
              "**Simply supported**, full-span UDL $w$",
              "$\\dfrac{w L^2}{8}$ (at center)",
              "$\\dfrac{w L^3}{24 E I}$ (at ends)",
              "**$\\dfrac{5 w L^4}{384 E I}$** (at center)"
            ]
          ],
          "problem": "A **$4.0\\text{ m}$** steel beam ($E = 200\\text{ GPa}$, $I = 8.0 \\times 10^{-6}\\text{ m}^4$) carries a **$P = 12\\text{ kN}$** point load plus a **$w = 3.0\\text{ kN/m}$** UDL. Compute max deflection for (1) a **cantilever** (tip point load + full UDL) and (2) a **simply supported** beam (midspan point load + full UDL).",
          "answer": "Cantilever: **$220\\text{ mm}$** ($160 + 60\\text{ mm}$). Simply supported: **$16.25\\text{ mm}$** ($10.0 + 6.25\\text{ mm}$).",
          "walkthrough": "First compute flexural rigidity $E I = (200 \\times 10^9\\text{ Pa})(8.0 \\times 10^{-6}\\text{ m}^4) = 1.60 \\times 10^6\\text{ N}\\cdot\\text{m}^2$, and list $L = 4.0\\text{ m}$ ($L^3 = 64\\text{ m}^3$, $L^4 = 256\\text{ m}^4$), $P = 12{,}000\\text{ N}$, and $w = 3{,}000\\text{ N/m}$. By linear **superposition**, add the point-load and UDL deflections separately. For the **cantilever**: tip point load gives $\\delta_P = P L^3 / (3 E I) = (12{,}000 \\times 64) / (3 \\times 1.60 \\times 10^6) = 768{,}000 / 4{,}800{,}000 = 0.160\\text{ m} = 160\\text{ mm}$; full UDL gives $\\delta_w = w L^4 / (8 E I) = (3{,}000 \\times 256) / (8 \\times 1.60 \\times 10^6) = 768{,}000 / 12{,}800{,}000 = 0.060\\text{ m} = 60\\text{ mm}$, totaling **$220\\text{ mm}$**. For the **simply supported beam**: midspan point load gives $P L^3 / (48 E I) = 160 / 16 = 10.0\\text{ mm}$, and full UDL gives $5 w L^4 / (384 E I) = (5 \\times 3{,}000 \\times 256) / (384 \\times 1.60 \\times 10^6) = 3{,}840{,}000 / 614{,}400{,}000 = 0.00625\\text{ m} = 6.25\\text{ mm}$, totaling **$16.25\\text{ mm}$**—showing a cantilever is $16\\times$ more flexible under a point load!"
        },
        {
          "type": "concept",
          "title": "Combined Loading: Eccentric Axial + Bending (Middle-Third Kern) & Shafts",
          "body": "Real machine parts and concrete footings rarely feel just one pure load at a time. When a vertical load $P$ lands off-center on a column or footing by eccentricity $e$, it produces **both** uniform compression ($P / A$) **and** bending ($M y / I$ with $M = P e$). Likewise, real motor shafts transmit **twisting torque ($T$)** while gears or pulleys also **bend** them ($M$), so designers combine both into a single **equivalent torque ($T_e$)** or **equivalent bending moment ($M_e$)**.",
          "formulas": [
            {
              "label": "Combined Axial + Bending Stress & Middle-Third Kern ($e \\le b/6$)",
              "eq": "\\begin{aligned} \\sigma &= \\frac{P}{A} \\pm \\frac{M y}{I}, \\quad M = P e \\\\ \\text{No tension (rect.):} &\\quad e \\le \\frac{b}{6} \\quad (\\text{middle third}) \\end{aligned}",
              "vars": [
                [
                  "$P, A$",
                  "axial force in newtons (N) and cross-sectional area in $\\text{m}^2$ (compression taken positive here for soil/masonry bearing checks)"
                ],
                [
                  "$e, M$",
                  "load eccentricity (offset distance from the centroidal axis) in meters (m), creating bending moment $M = P e$"
                ],
                [
                  "$I, y$",
                  "centroidal moment of inertia ($\\text{m}^4$) and distance from the neutral axis ($y = b/2$ at the extreme face of width $b$ along the bending direction)"
                ]
              ],
              "steps": [
                "Compute the uniform axial stress $P / A$ and the bending moment $M = P e$ caused by the off-center load.",
                "Compute the extreme-edge bending stress $M / S$ (for a rectangle of width $b$ along the eccentricity direction and perpendicular depth $t$, $S = t b^2 / 6$).",
                "Add $P/A + M/S$ for the maximum stress side and subtract $P/A - M/S$ for the minimum stress side. To keep **zero tension** across the whole rectangular base (vital for concrete and stone masonry!), keep $e \\le b / 6$ on either side—spanning a central width of $b / 3$, the **middle-third kern**."
              ],
              "variations": [
                "**Circular footing or column kern:** For a solid circular cross-section of diameter $d$, zero tension holds as long as eccentricity stays inside the middle quarter: $e \\le d / 8$.",
                "**Exact threshold at $e = b/6$:** At the edge of the middle third, bending stress $M/S = P(b/6) / (t b^2/6) = P/(t b) = P/A$, so one edge hits **zero stress** and the opposite edge **doubles** to $2 P / A$."
              ],
              "example": "A rectangular footing ($0.40\\text{ m} \\times 0.60\\text{ m}$, $A = 0.24\\text{ m}^2$, bending across the $0.60\\text{ m}$ side so $S = 0.024\\text{ m}^3$) carries $P = 120\\text{ kN}$ offset by $e = 0.08\\text{ m}$ (inside the kern limit $0.60/6 = 0.10\\text{ m}$). Uniform bearing is $500\\text{ kPa}$ and bending adds $\\pm 400\\text{ kPa}$, giving **$900\\text{ kPa}$** max and **$100\\text{ kPa}$** min (no uplift/tension!).",
              "trap": "Always divide by $6$ using the side dimension **$b$ running parallel to the eccentricity offset $e$**, NOT the perpendicular side! And remember the kern spans $\\pm b/6$ from the center, which is why its total width is $b/3$ (the middle third).",
              "problem": "A **$0.40\\text{ m} \\times 0.60\\text{ m}$** rectangular footing carries **$P = 120\\text{ kN}$** compression offset by **$e = 0.08\\text{ m}$** along the **$0.60\\text{ m}$** dimension. Check the middle-third kern limit and find maximum and minimum soil bearing stresses.",
              "answer": "Kern limit **$0.10\\text{ m}$** (safe, $0.08 \\le 0.10\\text{ m}$); **$\\sigma_{\\max} = 900\\text{ kPa}$** and **$\\sigma_{\\min} = 100\\text{ kPa}$** (all compression).",
              "walkthrough": "We have footing dimensions $t = 0.40\\text{ m}$ perpendicular to bending and $b = 0.60\\text{ m}$ along the eccentricity offset $e = 0.08\\text{ m}$, with compressive load $P = 120\\text{ kN}$. Step 1 (Kern check): For zero tension on a rectangle, the middle-third limit is $e_{\\max} = b / 6 = 0.60 / 6 = 0.10\\text{ m}$. Because $0.08\\text{ m} \\le 0.10\\text{ m}$, the entire footing stays in compression with no uplift. Step 2 (Section properties): Area is $A = 0.40 \\times 0.60 = 0.24\\text{ m}^2$, and section modulus is $S = t b^2 / 6 = 0.40(0.60^2) / 6 = 0.144 / 6 = 0.024\\text{ m}^3$. Step 3 (Stresses): Uniform axial bearing is $P / A = 120 / 0.24 = 500\\text{ kPa}$. Bending moment is $M = P e = 120 \\times 0.08 = 9.6\\text{ kN}\\cdot\\text{m}$, giving bending stress $M / S = 9.6 / 0.024 = 400\\text{ kPa}$. Combining gives $\\sigma_{\\max} = 500 + 400 = 900\\text{ kPa}$ and $\\sigma_{\\min} = 500 - 400 = 100\\text{ kPa}$ (both positive compression)."
            },
            {
              "label": "Combined Shaft Bending & Torsion (Equivalent Torque $T_e$ & Moment $M_e$)",
              "eq": "\\begin{aligned} T_e &= \\sqrt{M^2 + T^2}, \\quad \\tau_{\\max} = \\frac{16 T_e}{\\pi d^3} \\\\ M_e &= \\frac{1}{2}\\!\\left(M + \\sqrt{M^2 + T^2}\\right), \\quad \\sigma_{\\max} = \\frac{32 M_e}{\\pi d^3} \\end{aligned}",
              "vars": [
                [
                  "$M, T$",
                  "applied bending moment and twisting torque at the critical shaft cross-section, in matching units ($\\text{N}\\cdot\\text{m}$ or $\\text{kN}\\cdot\\text{m}$)"
                ],
                [
                  "$T_e, \\tau_{\\max}$",
                  "**equivalent torque** (from Mohr's circle maximum shear stress) and peak in-plane shear stress in pascals (Pa) or megapascals (MPa)"
                ],
                [
                  "$M_e, \\sigma_{\\max}$",
                  "**equivalent bending moment** (from Mohr's circle maximum principal normal stress) and peak normal stress in Pa or MPa"
                ],
                [
                  "$d$",
                  "solid circular shaft diameter in meters (m) or millimeters (mm)"
                ]
              ],
              "steps": [
                "Verify that both bending moment $M$ and twisting torque $T$ are in the exact same units ($\\text{N}\\cdot\\text{m}$ or $\\text{kN}\\cdot\\text{m}$).",
                "Compute $\\sqrt{M^2 + T^2}$ once—it immediately equals **equivalent torque $T_e$**, and inserting $T_e$ into the solid-shaft torsion formula $16 T_e / (\\pi d^3)$ gives $\\tau_{\\max}$.",
                "Compute **equivalent bending moment** $M_e = \\frac{1}{2}(M + T_e)$ and insert it into the solid-shaft flexure formula $32 M_e / (\\pi d^3)$ to get maximum principal normal stress $\\sigma_{\\max}$."
              ],
              "variations": [
                "**Which theory to design by:** For **ductile** steel shafts (which fail by yielding in shear), check $\\tau_{\\max}$ using $T_e$ (Maximum Shear Stress / Tresca theory); for **brittle** cast-iron shafts (which snap in tension), check $\\sigma_{\\max}$ using $M_e$ (Maximum Principal Stress / Rankine theory).",
                "**Direct Mohr's circle connection:** On a shaft outer fiber, $\\sigma_x = 32M/(\\pi d^3)$, $\\sigma_y = 0$, and $\\tau_{xy} = 16T/(\\pi d^3)$—plugging those straight into Mohr's circle produces $T_e$ and $M_e$ automatically!"
              ],
              "example": "A $d = 60\\text{ mm}$ solid steel shaft carries $M = 3.0\\text{ kN}\\cdot\\text{m}$ and $T = 4.0\\text{ kN}\\cdot\\text{m}$. Using the 3-4-5 triangle, $T_e = \\sqrt{3^2 + 4^2} =$ **`5.0 kN·m`** ($\\tau_{\\max} =$ **`117.9 MPa`**) and $M_e = \\frac{1}{2}(3 + 5) =$ **`4.0 kN·m`** ($\\sigma_{\\max} =$ **`188.6 MPa`**).",
              "trap": "Do NOT forget the factor of **$\\frac{1}{2}$** in $M_e = \\frac{1}{2}(M + \\sqrt{M^2 + T^2})$, and remember the different denominators: **$16 T_e / (\\pi d^3)$** for shear stress versus **$32 M_e / (\\pi d^3)$** for bending normal stress!",
              "problem": "A **$d = 60\\text{ mm}$** solid shaft carries a bending moment **$M = 3.0\\text{ kN}\\cdot\\text{m}$** and a torque **$T = 4.0\\text{ kN}\\cdot\\text{m}$**. Find the equivalent torque $T_e$, equivalent bending moment $M_e$, maximum shear stress $\\tau_{\\max}$, and maximum principal normal stress $\\sigma_{\\max}$.",
              "answer": "**$T_e = 5.0\\text{ kN}\\cdot\\text{m}$**, **$M_e = 4.0\\text{ kN}\\cdot\\text{m}$**, **$\\tau_{\\max} = 117.9\\text{ MPa}$**, and **$\\sigma_{\\max} = 188.6\\text{ MPa}$**.",
              "walkthrough": "Convert inputs to base meters and newtons: $M = 3{,}000\\text{ N}\\cdot\\text{m}$, $T = 4{,}000\\text{ N}\\cdot\\text{m}$, and $d = 0.060\\text{ m}$ ($d^3 = 2.16 \\times 10^{-4}\\text{ m}^3$, so $\\pi d^3 = 6.7858 \\times 10^{-4}\\text{ m}^3$). Step 1 (Equivalent torque): $T_e = \\sqrt{M^2 + T^2} = \\sqrt{3{,}000^2 + 4{,}000^2} = \\sqrt{25{,}000{,}000} = 5{,}000\\text{ N}\\cdot\\text{m} = 5.0\\text{ kN}\\cdot\\text{m}$. Step 2 (Max shear stress): $\\tau_{\\max} = 16 T_e / (\\pi d^3) = 16(5{,}000) / (6.7858 \\times 10^{-4}) = 80{,}000 / (6.7858 \\times 10^{-4}) = 1.1789 \\times 10^8\\text{ Pa} = 117.9\\text{ MPa}$. Step 3 (Equivalent moment): $M_e = \\frac{1}{2}(M + T_e) = \\frac{1}{2}(3{,}000 + 5{,}000) = 4{,}000\\text{ N}\\cdot\\text{m} = 4.0\\text{ kN}\\cdot\\text{m}$. Step 4 (Max normal stress): $\\sigma_{\\max} = 32 M_e / (\\pi d^3) = 32(4{,}000) / (6.7858 \\times 10^{-4}) = 128{,}000 / (6.7858 \\times 10^{-4}) = 1.8863 \\times 10^8\\text{ Pa} = 188.6\\text{ MPa}$."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "5. Glossary & High-Frequency Exam Contrasts",
      "lead": "Twelve high-yield Statics, Dynamics, and Strength of Materials concepts and traps drawn from engineering review banks and board exams, translated into clear everyday intuition and exact working rules.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "Mechanics & Strength of Materials Glossary",
          "intro": "Each entry unpacks a high-frequency exam pitfall into clear everyday intuition, connects it to practical electrical and structural engineering work, and spotlights the exact board-exam twist.",
          "items": [
            {
              "term": "Two Zero-Force Member Rules in Trusses (Instant Inspection)",
              "tag": "Statics / Trusses",
              "meaning": "You can spot unloaded dummy bars in seconds using two visual equilibrium rules. **Rule 1:** If only **two non-collinear** bars meet at a joint that has no external load and no support reaction, **both bars carry zero force**. **Rule 2:** If **three** bars meet at an unloaded joint and **two of them lie in a straight line**, the third angled bar carries **zero force**, while the two straight bars share equal force.",
              "application": "Electrical transmission-tower and roof-truss designers still build zero-force bars into real steel frames because those bars brace long compression chords against buckling and carry real force whenever wind gusts blow from a different direction.",
              "twist": "Never burn five minutes writing $\\sum F_x = 0$ and $\\sum F_y = 0$ for an entire truss before scanning for unloaded joints—crossing out zero-force bars first frequently shrinks a complicated truss down to just three active members.",
              "problem": "State the two instant visual rules for identifying **zero-force members** in a loaded truss.",
              "answer": "(1) Two non-collinear bars meeting at an unloaded joint mean **both bars carry zero force**; (2) Three bars meeting at an unloaded joint with two lying in a straight line mean **the third angled bar carries zero force**."
            },
            {
              "term": "Static Friction Is Self-Adjusting — Not Automatically $\\mu_s N$",
              "tag": "Friction Trap",
              "meaning": "The formula $\\mu_s N$ computes only the **maximum static grip ceiling (limiting friction)** right at the instant before sliding begins. Whenever your sideways push $P$ stays smaller than $\\mu_s N$, the floor pushes back only hard enough to match your push exactly ($f_s = P$), and the object never moves.",
              "application": "This self-adjusting rule explains why a heavy substation transformer resting on a flat concrete pad experiences zero horizontal friction when nobody pushes it, and resists small lateral nudges evenly without jumping backward.",
              "twist": "Board review banks test this trap repeatedly: on a $100\\text{ kg}$ crate with $\\mu_s = 0.40$ ($f_{s,\\max} = 392.4\\text{ N}$), pushing sideways with $250\\text{ N}$ produces exactly **$250\\text{ N}$** of static friction, never $392.4\\text{ N}$.",
              "problem": "Why is it wrong to plug $f_s = \\mu_s N$ automatically for a stationary block on a floor?",
              "answer": "Because $\\mu_s N$ is only the **maximum ceiling** right before slipping—actual static friction self-adjusts to equal the applied push whenever $P < \\mu_s N$."
            },
            {
              "term": "Why Dry Friction Ignores Contact Area & The Leaning Ladder Shortcut ($\\mu = 0.5\\cot\\theta$)",
              "tag": "Statics Classic",
              "meaning": "Classical dry Coulomb friction ($f = \\mu N$) depends solely on the surface roughness pair ($\\mu$) and the perpendicular normal force ($N$); it is completely **independent of apparent contact surface area**. Separately, balancing forces and moments on a uniform ladder leaning at angle $\\theta$ above the floor against a **smooth** vertical wall yields a handy minimum floor friction shortcut: **$\\mu_{\\min} = \\frac{1}{2}\\cot\\theta$**.",
              "application": "Workplace safety guidelines tell utility crews to pitch extension ladders near $75^\\circ$ (a 4-to-1 vertical-to-horizontal ratio) because $\\frac{1}{2}\\cot 75^\\circ \\approx 0.13$, staying comfortably below the floor's actual static grip even on smooth concrete.",
              "twist": "Keep two classic exam facts paired together: (1) dry friction ignores contact area and static friction always exceeds kinetic friction ($\\mu_s / \\mu_k > 1$); (2) a uniform ladder against a frictionless wall requires $\\mu = 0.5\\cot\\theta$, and if a problem makes the wall rough instead, wall friction pushes **upward** to oppose the ladder sliding down.",
              "problem": "Does dry friction depend on contact surface area, and what is the minimum friction $\\mu$ for a uniform ladder leaning at angle $\\theta$ against a smooth wall?",
              "answer": "Dry friction is **independent of contact area** ($f = \\mu N$). Minimum floor friction for a uniform ladder against a frictionless wall is **$\\mu = 0.5\\cot\\theta$**."
            },
            {
              "term": "Principle of Transmissibility (Rigid Bodies Only) & Support Counts",
              "tag": "Statics Foundations",
              "meaning": "The **Principle of Transmissibility** states that sliding an external force arrow anywhere forward or backward along its **same line of action** does not change the external equilibrium or overall motion of a **rigid** body. Alongside that rule, memorize the two-dimensional (2D) support reaction counts: a roller provides $1$ reaction, a pin or hinge provides $2$, and a fixed cantilever wall provides $3$.",
              "application": "Transmissibility lets structural engineers slide external cable tensions straight to convenient grid intersections when calculating overall support reactions on towers and rigid frames.",
              "twist": "Transmissibility **breaks down for internal stresses** in Strength of Materials! Pulling a steel bar from the back end compared with pushing it from the front end along the exact same line causes the same external motion, yet flips the metal inside from **tension** to **compression**.",
              "problem": "When does the Principle of Transmissibility apply, and when does it fail?",
              "answer": "It applies to **external reactions and overall motion of rigid bodies** when sliding a force along its line of action, but **fails** for internal stresses and deformable-body elongation."
            },
            {
              "term": "Projectile Peak Traps: Speed Is Not Zero, and Acceleration Stays $g$ Downward",
              "tag": "Dynamics Trap",
              "meaning": "At the very top of a parabolic arc launched at angle $\\theta$, only the **vertical velocity** pauses at zero ($v_y = 0$). The projectile is still flying sideways at $v = v_0\\cos\\theta$, and Earth's gravity never shuts off—its acceleration right at the peak remains **$g = 9.81\\text{ m/s}^2$ straight downward**.",
              "application": "Engineers rely on continuous downward acceleration and constant horizontal drift when modeling fire-monitor water jets, overhead cable-stringing launches, and ballistic paths.",
              "twist": "Many exam questions trap students into choosing 'acceleration equals zero at the top' or 'speed equals zero at the top.' Only an object thrown **straight up at $90^\\circ$** momentarily reaches zero speed at its peak, and even then its downward acceleration is still $g$.",
              "problem": "At the highest point of a parabolic projectile's trajectory, what are its speed and acceleration?",
              "answer": "Its speed equals the nonzero horizontal speed $v_x = v_0\\cos\\theta$ (only $v_y = 0$), and its acceleration remains **$g = 9.81\\text{ m/s}^2$ downward**."
            },
            {
              "term": "Constant Speed Does Not Mean Zero Acceleration (Circular Path Twist)",
              "tag": "Kinematics",
              "meaning": "Velocity is a **vector** combining both speed and direction. Driving at a steady $60\\text{ km/h}$ around a circular roundabout keeps your **speed** constant, yet your **direction** turns continuously—creating nonzero inward centripetal acceleration $a_n = v^2 / r$. Conversely, **zero acceleration** always guarantees constant velocity, meaning constant speed along a perfectly straight line.",
              "application": "This explains why steam-turbine blades and generator rotor windings endure huge continuous outward loads even when spinning at a perfectly steady $1{,}800$ revolutions per minute (RPM).",
              "twist": "Watch the logic direction carefully on true-or-false exam questions: 'If speed is constant, acceleration must be zero' is **false** because uniform circular motion has $a = v^2 / r \\ne 0$; meanwhile, 'If acceleration is zero, speed must be constant' is **true**.",
              "problem": "Can an object move at constant speed and still have non-zero acceleration?",
              "answer": "**Yes**—any curved path continuously changes the direction of velocity, producing inward centripetal acceleration $a_n = v^2 / r$."
            },
            {
              "term": "Free Thermal Expansion Means Zero Stress; Blocked Heating Means Compression",
              "tag": "Thermal Stress",
              "meaning": "Heating a metal bar makes it naturally want to grow longer by $\\delta_T = \\alpha L \\Delta T$. If nothing blocks that growth (such as a free end, an expansion gap, or a roller support), the bar simply lengthens with **zero internal stress**. Thermal stress ($\\sigma_T = E \\alpha \\Delta T$) develops **only** when rigid walls or clamps prevent that natural expansion or contraction.",
              "application": "Long copper busbars inside high-current switchboards use flexible braided copper shunts, and steel highway bridges rest on sliding rocker bearings specifically to keep thermal stress at zero across hot and cold weather.",
              "twist": "A famous exam false-statement trap claims that 'a material expanding freely under heating develops thermal stress'—that is completely **false**. Free expansion yields **zero** thermal stress, blocked **heating** creates **compressive** stress, and blocked **cooling** creates **tensile** stress.",
              "problem": "Contrast heating a freely expanding metal bar versus heating a rigidly clamped bar.",
              "answer": "Free expansion produces **zero thermal stress** (only free thermal strain $\\alpha \\Delta T$), whereas clamped heating blocks expansion and induces **compressive stress $\\sigma = -E \\alpha \\Delta T$**."
            },
            {
              "term": "Hanging Rod Self-Weight Elongation (Half the End-Load Rule)",
              "tag": "Axial Stress",
              "meaning": "In a uniform vertical rod hanging from a ceiling under its own total weight $W$, the very bottom tip supports zero weight while the top ceiling slice supports the full weight $W$. Because internal tension increases linearly from $0$ to $W$, the average axial tension along the rod is **$W / 2$**, producing exactly half the elongation of hanging the same weight $W$ at the bottom tip ($\\delta_{\\text{self}} = W L / (2 A E) = \\rho g L^2 / (2 E)$).",
              "application": "Engineers account for self-weight stretch when designing deep mine hoist cables, tall suspension-bridge hanger rods, and long vertical electrical riser busducts.",
              "twist": "Remember both companion facts together: (1) axial stress inside a hanging rod rises linearly from $0$ at the bottom tip to $\\rho g L$ at the top support, and (2) total self-weight stretch equals that of **half its weight** hung at the bottom end, independent of cross-sectional area.",
              "problem": "Why does a hanging uniform rod stretch half as much under its own weight $W$ as under an equal end load $W$?",
              "answer": "Internal tension varies linearly from $W$ at the top support down to $0$ at the bottom tip, giving an average axial force of $W / 2$ and stretch $\\delta_{\\text{self}} = W L / (2 A E)$."
            },
            {
              "term": "Punching Shear ($A_s = \\pi d t$) Compared with Punch Crushing ($A_c = \\frac{\\pi}{4} d^2$)",
              "tag": "Simple Stress",
              "meaning": "When a cylindrical steel punch cuts a round hole of diameter $d$ through a metal plate of thickness $t$, two different surfaces carry the load at the same time. The **punch stem** experiences axial **compression** across its solid circular face ($A_c = \\frac{\\pi}{4} d^2$), while the **metal plate** fails in **shear** around the cylindrical wall of the punched-out coin ($A_s = \\pi d t$, circumference times thickness).",
              "application": "Sheet-metal fabricators use this exact stress pair daily when sizing hole-punching dies for electrical panelboards and copper busbar bolt holes.",
              "twist": "Students frequently swap these two areas under exam pressure. Picture the little metal slug popping out of the plate: it shears along its cylindrical **side rim** ($\\pi d t$), whereas the steel punch pushes down through its flat circular **cross-section** ($\\frac{\\pi}{4} d^2$).",
              "problem": "Contrast the stressed area for punch **crushing** versus plate **punching shear**.",
              "answer": "Punch crushing acts on the solid circular cross-section **$A_c = \\frac{\\pi}{4} d^2$**, while plate punching shear acts around the cylindrical wall **$A_s = \\pi d t$**."
            },
            {
              "term": "Why Cylindrical Tanks Split Lengthwise (Hoop Equals Twice Longitudinal)",
              "tag": "Pressure Vessels",
              "meaning": "Inside a thin-walled pressurized pipe or boiler cylinder, circumferential **hoop stress** ($\\sigma_h = p d / (2 t)$) is **exactly twice** as large as lengthwise **longitudinal stress** ($\\sigma_L = p d / (4 t)$). When internal pressure rises past failure, the cylinder always rips open along a **longitudinal (lengthwise) seam** rather than snapping cleanly around its waist.",
              "application": "Power-plant boiler inspectors and hydro-penstock engineers inspect longitudinal weld seams far more strictly than circumferential welds, and industrial liquefied petroleum gas (LPG) tanks are built as spheres so wall stress drops to $p d / (4 t)$ everywhere.",
              "twist": "Never use $p d / (4 t)$ to calculate the maximum safe pressure of a cylinder unless the question specifically warns that a circumferential seam has less than half the plate strength—always design cylinders with **$\\sigma_h = p d / (2 t)$**.",
              "problem": "Why do over-pressurized cylindrical tanks split lengthwise along the cylinder rather than popping the end caps off?",
              "answer": "Circumferential hoop stress ($p d / (2 t)$) is **twice as large** as longitudinal stress ($p d / (4 t)$), so it rips the lengthwise seam open first."
            },
            {
              "term": "Beam Bending Compared with Transverse Shear Peaks (Opposite Locations)",
              "tag": "Beam Theory",
              "meaning": "Inside a horizontal loaded beam, **bending normal stress** ($\\sigma = M y / I$) equals **zero at the neutral axis** and hits its **maximum at the outer top and bottom edges**. Meanwhile, **transverse shear stress** ($\\tau = V Q / (I b)$) behaves in the exact opposite way: it equals **zero at the top and bottom edges** and reaches its **maximum right at the neutral axis**.",
              "application": "That exact split explains the shape of a structural steel **I-beam**: wide, thick flanges sit far out at the top and bottom to handle peak bending stress, while a tall, slender central web carries peak shear stress cleanly through the middle.",
              "twist": "Do not assume shear stress is uniform across a beam! On a rectangular timber beam, maximum shear right at the neutral axis is **$1.5$ times** the average shear ($3 V / (2 A)$), and on a solid circular beam in bending it is **$4 / 3$ times** the average shear ($4 V / (3 A)$).",
              "problem": "Where in a rectangular beam cross-section do bending stress and transverse shear stress each reach their maximum?",
              "answer": "**Bending stress** peaks at the **outer top and bottom edges** (and is zero at the neutral axis); **transverse shear stress** peaks at the **neutral axis** (and is zero at the outer edges)."
            },
            {
              "term": "Mohr's Circle Principal Planes (Zero Shear) & Weak-Axis Buckling ($I_{\\min}$)",
              "tag": "Failure Criteria",
              "meaning": "On the two **principal planes** located at the far left and far right ends of Mohr's circle ($\\sigma_1$ and $\\sigma_2$), **shear stress is always zero**, and maximum in-plane shear acts on planes rotated **$45^\\circ$ physically** ($90^\\circ$ on Mohr's circle) away from them. Separately, any unbraced slender column under compression always buckles about its **weakest cross-sectional axis ($I_{\\min}$)**.",
              "application": "Principal-plane theory explains why brittle cast-iron shafts twisted in pure torsion crack along a $45^\\circ$ spiral (maximum principal tension), while ductile steel shafts twist and shear flat across $90^\\circ$ (maximum shear stress).",
              "twist": "Keep two rapid-fire exam checks ready: (1) every angle on Mohr's circle is **$2\\theta$**, twice the actual physical angle $\\theta$; (2) an unbraced $50\\text{ mm} \\times 100\\text{ mm}$ rectangular column always buckles using $I_{\\min} = \\frac{1}{12}(100)(50^3)$, never $\\frac{1}{12}(50)(100^3)$.",
              "problem": "What is the shear stress on Mohr's Circle principal planes, and which moment of inertia governs column buckling?",
              "answer": "Shear stress is **zero** on principal planes, and an unbraced column always buckles about its **weakest axis ($I_{\\min}$)**."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
