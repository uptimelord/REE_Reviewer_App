window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-01",
  "subject": "EE Professional Subjects",
  "code": "EE 01",
  "title": "Engineering Electromagnetism 1",
  "subtitle": "3D coordinates, vector operators, electric fields, Gauss's law, capacitors, magnetic forces, SI/CGS magnetic circuits, and transformer core losses—taught from zero.",
  "examTag": "EE Professional Reference",
  "readMinutes": 30,
  "practiceHash": null,
  "intro": "Electromagnetism is the physics behind every capacitor, cable, motor, and transformer. Excel's EE 01 folder has 50 practice problems with zero notes—so this paper teaches the whole subject from scratch in simple everyday words, with one clean formula card, solving steps, common twists, and a verified worked example for every equation.",
  "sections": [
    {
      "id": "emag-coords-vectors",
      "heading": "1. Three Coordinate Systems & Vector Calculus Made Visual",
      "lead": "Instead of forcing round cables and spheres into square boxes, engineers pick the 3D coordinate system that matches the shape of the hardware.",
      "blocks": [
        {
          "type": "table",
          "caption": "Choosing the Right 3D Coordinate System (Tiny Step $d\\mathbf{l}$ & Tiny Box $dv$)",
          "headers": [
            "System & Best Shape",
            "Coordinates",
            "Tiny Step Vector $d\\mathbf{l}$",
            "Tiny Volume $dv$"
          ],
          "rows": [
            [
              "**Cartesian** (flat plates, boxes)",
              "$(x, y, z)$",
              "$dx\\,\\hat{a}_x + dy\\,\\hat{a}_y + dz\\,\\hat{a}_z$",
              "$dx\\,dy\\,dz$"
            ],
            [
              "**Cylindrical** (wires, coaxial cables)",
              "$(\\rho, \\phi, z)$",
              "$d\\rho\\,\\hat{a}_\\rho + \\rho\\,d\\phi\\,\\hat{a}_\\phi + dz\\,\\hat{a}_z$",
              "$\\rho\\,d\\rho\\,d\\phi\\,dz$"
            ],
            [
              "**Spherical** (point charges, spheres)",
              "$(r, \\theta, \\phi)$",
              "$dr\\,\\hat{a}_r + r\\,d\\theta\\,\\hat{a}_\\theta + r\\sin\\theta\\,d\\phi\\,\\hat{a}_\\phi$",
              "$r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$"
            ]
          ],
          "vars": [
            [
              "$\\hat{a}_x, \\hat{a}_\\rho, \\hat{a}_r, \\dots$",
              "unit direction arrows (length 1) pointing along each coordinate axis"
            ],
            [
              "$\\rho, \\phi, z$",
              "cylindrical distance from center axis ($\\rho$), angle around the circle ($\\phi$), height ($z$)"
            ],
            [
              "$r, \\theta, \\phi$",
              "spherical distance from origin ($r$), tilt angle down from top pole ($\\theta$), spin angle around equator ($\\phi$)"
            ]
          ],
          "note": "Always match the coordinates to the hardware shape: Cartesian for flat plates, Cylindrical for round wires/cables, Spherical for point charges and balls."
        },
        {
          "type": "concept",
          "title": "The Four Vector Operators (Gradient, Divergence, Curl & Laplacian)",
          "body": "The upside-down triangle $\\nabla$ ('del') is a shorthand tool that takes 3D slopes. As a mental analogy (not a literal mechanism), picture a hilly map or flowing water to see what each operator measures:",
          "formulas": [
            {
              "label": "Gradient (Steepest Uphill Arrow)",
              "eq": "\\nabla V = \\frac{\\partial V}{\\partial x}\\hat{a}_x + \\frac{\\partial V}{\\partial y}\\hat{a}_y + \\frac{\\partial V}{\\partial z}\\hat{a}_z",
              "vars": [
                [
                  "$\\nabla V$",
                  "gradient vector pointing in the direction of fastest increase (V/m if $V$ is voltage)"
                ],
                [
                  "$V$",
                  "plain number map (scalar field), such as electric voltage (V)"
                ],
                [
                  "$\\frac{\\partial V}{\\partial x}, \\frac{\\partial V}{\\partial y}, \\frac{\\partial V}{\\partial z}$",
                  "partial derivatives: slope along one axis while holding the other two constant"
                ],
                [
                  "$\\hat{a}_x, \\hat{a}_y, \\hat{a}_z$",
                  "unit direction arrows along the $x$, $y$, and $z$ axes"
                ]
              ],
              "steps": [
                "Take the derivative of $V$ with respect to $x$ (treating $y$ and $z$ as plain numbers) to get the $\\hat{a}_x$ piece.",
                "Repeat for $y$ (holding $x, z$ fixed) and for $z$ (holding $x, y$ fixed).",
                "Plug the given point $(x, y, z)$ into each piece to get the final arrow."
              ],
              "variations": [
                "Asked for **steepest rate of increase** (magnitude): compute $|\\nabla V| = \\sqrt{V_x^2 + V_y^2 + V_z^2}$.",
                "Asked for **electric field** from voltage: put a minus sign in front, $\\mathbf{E} = -\\nabla V$ (downhill).",
                "Asked for slope in a specific direction $\\hat{u}$: take the dot product $\\nabla V \\cdot \\hat{u}$."
              ],
              "example": "Given $V = 3x^2 + 4y - 2z$ (Volts) at $(1, 2, 0)$: $\\partial V/\\partial x = 6x = 6$, $\\partial V/\\partial y = 4$, $\\partial V/\\partial z = -2$. So $\\nabla V = 6\\hat{a}_x + 4\\hat{a}_y - 2\\hat{a}_z\\text{ V/m}$, with magnitude $\\sqrt{6^2 + 4^2 + (-2)^2} = \\sqrt{56} \\approx 7.48\\text{ V/m}$."
            },
            {
              "label": "Divergence (Net Outward Spread)",
              "eq": "\\nabla \\cdot \\mathbf{A} = \\frac{\\partial A_x}{\\partial x} + \\frac{\\partial A_y}{\\partial y} + \\frac{\\partial A_z}{\\partial z}",
              "vars": [
                [
                  "$\\nabla \\cdot \\mathbf{A}$",
                  "divergence: a plain number (scalar) measuring net outward flow from a tiny point"
                ],
                [
                  "$\\mathbf{A}$",
                  "any 3D arrow field with components $(A_x, A_y, A_z)$"
                ],
                [
                  "$\\frac{\\partial A_x}{\\partial x}, \\frac{\\partial A_y}{\\partial y}, \\frac{\\partial A_z}{\\partial z}$",
                  "how fast each component grows along its own axis"
                ]
              ],
              "steps": [
                "Read off the three components $A_x$, $A_y$, and $A_z$ from the vector field.",
                "Differentiate $A_x$ with respect to $x$, $A_y$ with respect to $y$, and $A_z$ with respect to $z$.",
                "Add the three plain numbers together (no $\\hat{a}_x, \\hat{a}_y, \\hat{a}_z$ arrows left!) and plug in the point."
              ],
              "variations": [
                "**Solenoidal field check:** $\\nabla \\cdot \\mathbf{A} = 0$ means zero net outward flow (closed loops only). For magnetism, $\\nabla \\cdot \\mathbf{B} = 0$ always (no single North or South magnetic pole exists!).",
                "**Finding charge density:** For electric flux density $\\mathbf{D}$, $\\nabla \\cdot \\mathbf{D} = \\rho_v$ gives the volume charge density at that point."
              ],
              "example": "Given $\\mathbf{A} = 2x^2\\hat{a}_x + 3y\\hat{a}_y - z\\hat{a}_z$ at $(1, 0, 0)$: $\\nabla \\cdot \\mathbf{A} = 4x + 3 - 1 = 4(1) + 3 - 1 = 6$ (positive, so arrows spread outward from that point).",
              "trap": "Divergence ALWAYS outputs a plain number (scalar), never a vector with $\\hat{a}_x, \\hat{a}_y, \\hat{a}_z$."
            },
            {
              "label": "Curl (Swirl / Rotation of a Field)",
              "eq": "\\nabla\\times\\mathbf{A}=\\begin{vmatrix}\\hat{a}_x&\\hat{a}_y&\\hat{a}_z\\\\\\partial_x&\\partial_y&\\partial_z\\\\A_x&A_y&A_z\\end{vmatrix}",
              "vars": [
                [
                  "$\\nabla \\times \\mathbf{A}$",
                  "curl vector: points along the spin axis of the field's swirl (right-hand rule)"
                ],
                [
                  "$\\partial_x, \\partial_y, \\partial_z$",
                  "shorthand for partial derivatives $\\partial/\\partial x$, $\\partial/\\partial y$, $\\partial/\\partial z$"
                ],
                [
                  "$A_x, A_y, A_z$",
                  "the $x$, $y$, and $z$ components of arrow field $\\mathbf{A}$"
                ]
              ],
              "steps": [
                "Write the $3\\times 3$ grid with unit arrows on row 1, $\\partial_x, \\partial_y, \\partial_z$ on row 2, and $A_x, A_y, A_z$ on row 3.",
                "Expand by the top row: $(\\partial_y A_z - \\partial_z A_y)\\hat{a}_x - (\\partial_x A_z - \\partial_z A_x)\\hat{a}_y + (\\partial_x A_y - \\partial_y A_x)\\hat{a}_z$.",
                "Plug in the given point $(x, y, z)$ to get the final swirl vector."
              ],
              "variations": [
                "**Conservative / irrotational check:** $\\nabla \\times \\mathbf{A} = \\mathbf{0}$ means zero swirl. Static electric fields satisfy $\\nabla \\times \\mathbf{E} = \\mathbf{0}$, so voltage around any closed loop is zero.",
                "**Finding current density:** In magnetostatics, $\\nabla \\times \\mathbf{H} = \\mathbf{J}$ gives electric current density ($\\text{A/m}^2$)."
              ],
              "example": "Given $\\mathbf{A} = -y\\hat{a}_x + x\\hat{a}_y$ (with $A_z = 0$): $x$- and $y$-terms are $0$; $z$-term is $(\\partial_x(x) - \\partial_y(-y))\\hat{a}_z = (1 - (-1))\\hat{a}_z = 2\\hat{a}_z$.",
              "trap": "Do not forget the minus sign in front of the middle $\\hat{a}_y$ determinant cofactor!"
            },
            {
              "label": "Laplacian, Poisson's & Laplace's Equations",
              "eq": "\\begin{aligned}\\nabla^2 V &= \\partial_x^2 V + \\partial_y^2 V + \\partial_z^2 V \\\\\\nabla^2 V &= -\\frac{\\rho_v}{\\varepsilon} \\;\\text{(Poisson)}, \\quad \\nabla^2 V = 0 \\;\\text{(Laplace)}\\end{aligned}",
              "vars": [
                [
                  "$\\nabla^2 V$",
                  "Laplacian ($\\nabla \\cdot (\\nabla V)$): measures how curved the voltage map is ($\\text{V/m}^2$)"
                ],
                [
                  "$\\partial_x^2 V, \\partial_y^2 V, \\partial_z^2 V$",
                  "second partial derivatives $\\frac{\\partial^2 V}{\\partial x^2}, \\frac{\\partial^2 V}{\\partial y^2}, \\frac{\\partial^2 V}{\\partial z^2}$"
                ],
                [
                  "$\\rho_v$",
                  "volume free charge density at that point ($\\text{C/m}^3$)"
                ],
                [
                  "$\\varepsilon$",
                  "total permittivity of the medium ($\\varepsilon = \\varepsilon_0 \\varepsilon_r$, in F/m)"
                ]
              ],
              "steps": [
                "Take the second partial derivative of $V$ with respect to $x$, $y$, and $z$ separately.",
                "Add all three results together to get $\\nabla^2 V$.",
                "Set $\\nabla^2 V = -\\rho_v / \\varepsilon$ to find charge density, or check if $\\nabla^2 V = 0$ (charge-free Laplace region)."
              ],
              "variations": [
                "**Verify Laplace's equation:** Plug a candidate voltage $V(x, y, z)$ into $\\nabla^2 V$; if the sum equals $0$, the region has zero free charge.",
                "**Solve for $\\rho_v$:** Rearrange Poisson's equation to $\\rho_v = -\\varepsilon \\nabla^2 V$ (note the minus sign!)."
              ],
              "example": "Given $V(x) = 10x^2\\text{ V}$ in empty space ($\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$): $\\partial^2 V/\\partial x^2 = 20\\text{ V/m}^2$, so $\\nabla^2 V = 20$. By Poisson's equation, $\\rho_v = -\\varepsilon_0(20) = -177.1\\text{ pC/m}^3$.",
              "trap": "Laplace's equation ($\\nabla^2 V = 0$) is just the special case of Poisson's equation where $\\rho_v = 0$—remember the minus sign in $\\rho_v = -\\varepsilon \\nabla^2 V$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "The Two Big Integral Theorems (Divergence & Stokes's)",
          "body": "These two theorems let you trade a hard surface or loop integral for a much easier volume or flat-area integral:",
          "formulas": [
            {
              "label": "Divergence (Gauss's) Theorem",
              "eq": "\\oint_S \\mathbf{A}\\cdot d\\mathbf{S} = \\int_V (\\nabla \\cdot \\mathbf{A})\\,dv",
              "vars": [
                [
                  "$\\oint_S$",
                  "integral over a completely **closed surface** $S$ (like a sealed box or balloon)"
                ],
                [
                  "$d\\mathbf{S}$",
                  "tiny patch of surface area pointing straight outward ($\\text{m}^2$)"
                ],
                [
                  "$\\int_V \\dots dv$",
                  "integral over the 3D **volume** $V$ trapped inside surface $S$ ($\\text{m}^3$)"
                ],
                [
                  "$\\nabla \\cdot \\mathbf{A}$",
                  "divergence of vector field $\\mathbf{A}$"
                ]
              ],
              "steps": [
                "Check that the surface $S$ is completely closed (no open holes).",
                "Compute the scalar divergence $\\nabla \\cdot \\mathbf{A}$ inside the enclosed volume.",
                "Integrate $\\nabla \\cdot \\mathbf{A}$ over volume $V$ (if $\\nabla \\cdot \\mathbf{A}$ is constant, simply multiply by total volume $V$)."
              ],
              "variations": [
                "**Constant divergence shortcut:** When $\\nabla \\cdot \\mathbf{A} = c$ (a plain number), total outward flux is simply $c \\times V$.",
                "**Concept question:** Exam asks which theorem turns a closed-surface integral into a volume integral—answer is always **Divergence Theorem**."
              ],
              "example": "Find outward flux of $\\mathbf{A} = 2x\\hat{a}_x + 3y\\hat{a}_y + 5z\\hat{a}_z$ through a $2\\text{ m}$ cube ($V = 2^3 = 8\\text{ m}^3$): $\\nabla \\cdot \\mathbf{A} = 2 + 3 + 5 = 10$, so total outward flux $= 10 \\times 8 = 80$.",
              "trap": "Only applies to a **closed** 3D surface; never use it on a flat open sheet."
            },
            {
              "label": "Stokes's Theorem",
              "eq": "\\oint_L \\mathbf{A}\\cdot d\\mathbf{l} = \\int_S (\\nabla \\times \\mathbf{A})\\cdot d\\mathbf{S}",
              "vars": [
                [
                  "$\\oint_L$",
                  "integral around a **closed loop** $L$ (like a wire ring or square boundary)"
                ],
                [
                  "$d\\mathbf{l}$",
                  "tiny step along the loop $L$ (m)"
                ],
                [
                  "$\\int_S$",
                  "integral over any **open surface** $S$ stretched across loop $L$ (like a soap film)"
                ],
                [
                  "$\\nabla \\times \\mathbf{A}$",
                  "curl of vector field $\\mathbf{A}$"
                ]
              ],
              "steps": [
                "Pick the simplest flat open surface $S$ bounded by the closed loop $L$.",
                "Find the curl $\\nabla \\times \\mathbf{A}$ and use the right-hand rule along the loop direction to pick the direction of $d\\mathbf{S}$.",
                "Dot $(\\nabla \\times \\mathbf{A})$ with $d\\mathbf{S}$ and integrate over the area $S$."
              ],
              "variations": [
                "**Constant curl shortcut:** If $(\\nabla \\times \\mathbf{A}) \\cdot \\hat{n}$ is constant over a flat loop of area $A$, circulation is simply $(\\text{curl normal component}) \\times A$.",
                "**Concept question:** Exam asks which theorem turns a closed-loop integral into an open-surface integral—answer is always **Stokes's Theorem**."
              ],
              "example": "A field has constant curl $\\nabla \\times \\mathbf{A} = 4\\hat{a}_z$ through a flat $3\\text{ m}^2$ loop in the $xy$-plane (counterclockwise, so $d\\mathbf{S}$ points along $+\\hat{a}_z$). Circulation around the loop $= 4 \\times 3 = 12$."
            }
          ]
        }
      ]
    },
    {
      "id": "emag-electrostatics",
      "heading": "2. Electrostatics: Electric Fields, Gauss's Law & Conductors",
      "lead": "Stationary electric charges push or pull on each other through an invisible force zone called the **electric field** ($\\mathbf{E}$, push per unit charge).",
      "blocks": [
        {
          "type": "concept",
          "title": "Coulomb's Law (SI & CGS Units)",
          "body": "Two point charges push apart if same sign and pull together if opposite signs, weakening with distance squared ($1/r^2$). Know both SI units and the older CGS units tested in Excel's EE 01 problems:",
          "formulas": [
            {
              "label": "Coulomb's Law in SI Units (Newtons)",
              "eq": "F_{\\text{SI}} = \\frac{|q_1 q_2|}{4\\pi\\varepsilon_0 \\varepsilon_r r^2}",
              "vars": [
                [
                  "$F_{\\text{SI}}$",
                  "magnitude of electric push or pull between charges (Newtons, N)"
                ],
                [
                  "$q_1, q_2$",
                  "the two point charges (Coulombs, C); 1 electron has charge $e = 1.602 \\times 10^{-19}\\text{ C}$"
                ],
                [
                  "$\\varepsilon_0$",
                  "permittivity of empty space $= 8.854 \\times 10^{-12}\\text{ F/m}$ ($1/(4\\pi\\varepsilon_0) \\approx 8.988 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$)"
                ],
                [
                  "$\\varepsilon_r$",
                  "relative permittivity / dielectric constant (`1` for air/vacuum, `> 1` for insulators)"
                ],
                [
                  "$r$",
                  "center-to-center distance between the two charges (m)"
                ]
              ],
              "steps": [
                "Convert both charges to Coulombs ($\\mu\\text{C} = 10^{-6}$, $\\text{nC} = 10^{-9}$) and distance $r$ to meters.",
                "Multiply $k = 1/(4\\pi\\varepsilon_0) \\approx 8.988 \\times 10^9$ by $|q_1 q_2|$, then divide by $\\varepsilon_r r^2$.",
                "State direction: same signs repel (push away); opposite signs attract (pull together)."
              ],
              "variations": [
                "**Medium scaling:** Immersing charges in oil or glass with $\\varepsilon_r$ divides the force by $\\varepsilon_r$ (force gets weaker).",
                "**Distance scaling:** Doubling $r$ cuts force to $1/4$; halving $r$ multiplies force by $4$.",
                "**Solving for distance $r$:** Rearrange to $r = \\sqrt{|q_1 q_2| / (4\\pi\\varepsilon_0 \\varepsilon_r F)}$."
              ],
              "example": "Two charges $q_1 = 2\\,\\mu\\text{C}$ and $q_2 = 3\\,\\mu\\text{C}$ sit $r = 0.3\\text{ m}$ apart in air ($\\varepsilon_r = 1$): $F = (2\\times 10^{-6})(3\\times 10^{-6}) / (4\\pi \\times 8.854\\times 10^{-12} \\times 0.3^2) \\approx 0.599\\text{ N}$ (repulsive).",
              "trap": "Always convert cm or mm to **meters** before squaring $r$!"
            },
            {
              "label": "Coulomb's Law in CGS Units (Dynes)",
              "eq": "F_{\\text{CGS}} = \\frac{|q_1 q_2|}{\\varepsilon_r r_{\\text{cm}}^2}",
              "vars": [
                [
                  "$F_{\\text{CGS}}$",
                  "electric force in **dynes** ($1\\text{ N} = 10^5\\text{ dynes}$)"
                ],
                [
                  "$q_1, q_2$",
                  "charges in **statCoulombs (statC)** ($1\\text{ C} \\approx 3 \\times 10^9\\text{ statC}$)"
                ],
                [
                  "$\\varepsilon_r$",
                  "relative permittivity / dielectric constant (dimensionless, `1` for air)"
                ],
                [
                  "$r_{\\text{cm}}$",
                  "distance between charges in **centimeters** (cm)"
                ]
              ],
              "steps": [
                "Make sure charges are in statC and distance is in cm (notice there is NO $4\\pi\\varepsilon_0$ constant in CGS!).",
                "Compute $F_{\\text{CGS}} = |q_1 q_2| / (\\varepsilon_r r_{\\text{cm}}^2)$ to get dynes.",
                "If the question asks for Newtons, divide dynes by $10^5$."
              ],
              "variations": [
                "**Mixed SI + CGS problem:** Convert Coulombs to statC ($\\times 3\\times 10^9$) and meters to cm ($\\times 100$), OR convert everything to SI and use the SI formula—both give the same answer.",
                "**Solving for $\\varepsilon_r$:** $\\varepsilon_r = |q_1 q_2| / (F_{\\text{CGS}} r_{\\text{cm}}^2)$."
              ],
              "example": "Charges $q_1 = 20\\text{ statC}$ and $q_2 = 30\\text{ statC}$ are $r = 5\\text{ cm}$ apart in oil ($\\varepsilon_r = 2$): $F = (20 \\times 30) / (2 \\times 5^2) = 600 / 50 = 12\\text{ dynes}$.",
              "trap": "Never plug meters or Coulombs directly into the CGS formula without converting!"
            }
          ]
        },
        {
          "type": "concept",
          "title": "Standard Electric Fields & Conductors in Equilibrium",
          "body": "The electric field $\\mathbf{E}$ is the push a $+1\\text{ C}$ test charge would feel at a location. Memorize the four standard charge shapes plus the golden rule of metal conductors:",
          "formulas": [
            {
              "label": "Electric Field of a Point Charge",
              "eq": "E_{\\text{pt}} = \\frac{F}{q} = \\frac{|Q|}{4\\pi\\varepsilon_0 \\varepsilon_r r^2}",
              "vars": [
                [
                  "$E_{\\text{pt}}$",
                  "electric field strength (N/C or V/m, which are identical units)"
                ],
                [
                  "$F, q$",
                  "force on a small test charge (N) and size of that test charge (C)"
                ],
                [
                  "$Q$",
                  "source charge creating the field (C)"
                ],
                [
                  "$r$",
                  "distance from source charge $Q$ to the test point (m)"
                ]
              ],
              "steps": [
                "Convert source charge $Q$ to Coulombs and distance $r$ to meters.",
                "Compute $E = |Q| / (4\\pi\\varepsilon_0 \\varepsilon_r r^2)$.",
                "Pick direction: points **away** from a positive $Q$, and **toward** a negative $Q$."
              ],
              "variations": [
                "**Force from field:** Once you know $E$, force on any charge $q$ placed there is simply $F = qE$.",
                "**Multiple point charges (superposition):** Find each $\\mathbf{E}_i$ separately and add them as arrows (vectors)."
              ],
              "example": "Find $E$ at $r = 2\\text{ m}$ from a $Q = 4\\,\\mu\\text{C}$ point charge in air: $E = (4\\times 10^{-6}) / (4\\pi \\times 8.854\\times 10^{-12} \\times 2^2) \\approx 8{,}988\\text{ V/m}$ pointing radially outward."
            },
            {
              "label": "Electric Field of an Infinite Line Charge",
              "eq": "E_{\\text{line}} = \\frac{\\rho_L}{2\\pi\\varepsilon_0 \\varepsilon_r \\rho}",
              "vars": [
                [
                  "$E_{\\text{line}}$",
                  "electric field pointing straight outward from the line (V/m)"
                ],
                [
                  "$\\rho_L$",
                  "line charge density: Coulombs per meter of wire length (C/m)"
                ],
                [
                  "$\\rho$",
                  "perpendicular distance from the line to the test point (m)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity"
                ]
              ],
              "steps": [
                "Find the perpendicular (shortest) distance $\\rho$ from the wire axis to your test point in meters.",
                "Convert $\\rho_L$ to C/m.",
                "Plug into $\\rho_L / (2\\pi\\varepsilon_0 \\varepsilon_r \\rho)$ (notice $2\\pi$ and $\\rho$ to the FIRST power, not squared!)."
              ],
              "variations": [
                "**Distance scaling:** Doubling distance from a long line cuts $E$ only in **half** ($1/\\rho$), unlike a point charge ($1/r^2$).",
                "**3D line along $z$-axis:** Distance from the $z$-axis to $(x, y, z)$ is $\\rho = \\sqrt{x^2 + y^2}$ (ignore $z$!)."
              ],
              "example": "A long wire carries $\\rho_L = 50\\text{ nC/m}$ in air. At $\\rho = 0.5\\text{ m}$ away: $E = (50\\times 10^{-9}) / (2\\pi \\times 8.854\\times 10^{-12} \\times 0.5) \\approx 1{,}798\\text{ V/m}$.",
              "trap": "Line charge has $2\\pi\\varepsilon_0 \\rho$ (no $r^2$!), while point charge has $4\\pi\\varepsilon_0 r^2$."
            },
            {
              "label": "Electric Field of an Infinite Flat Sheet of Charge",
              "eq": "E_{\\text{sheet}} = \\frac{\\rho_s}{2\\varepsilon_0 \\varepsilon_r}",
              "vars": [
                [
                  "$E_{\\text{sheet}}$",
                  "uniform electric field pointing straight away from the sheet (V/m)"
                ],
                [
                  "$\\rho_s$",
                  "surface charge density: Coulombs per square meter ($\\text{C/m}^2$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity"
                ]
              ],
              "steps": [
                "Convert surface charge density $\\rho_s$ to $\\text{C/m}^2$ (if given total charge $Q$ and area $A$, use $\\rho_s = Q/A$).",
                "Divide by $2\\varepsilon_0 \\varepsilon_r$—completely ignore the distance from the sheet!",
                "Point the field perpendicular away from a positive sheet (or toward a negative sheet)."
              ],
              "variations": [
                "**Two opposite parallel plates ($+\\rho_s$ and $-\\rho_s$):** Between the plates the two fields add up to $E = \\rho_s / \\varepsilon$ (factor of 2 cancels!), and outside the plates they cancel to $0$.",
                "**Distance trap:** Moving 10 times farther from an infinite sheet does NOT change $E$ at all!"
              ],
              "example": "An infinite sheet in air has $\\rho_s = 17.708\\text{ nC/m}^2$: $E = (17.708\\times 10^{-9}) / (2 \\times 8.854\\times 10^{-12}) = 1{,}000\\text{ V/m}$ at ANY distance from the sheet."
            },
            {
              "label": "Electric Field of a Uniformly Charged Insulating Sphere",
              "eq": "\\begin{aligned}E_{\\text{in}} &= \\frac{Q r}{4\\pi\\varepsilon_0 R^3} \\quad (r < R) \\\\E_{\\text{out}} &= \\frac{Q}{4\\pi\\varepsilon_0 r^2} \\quad (r \\ge R)\\end{aligned}",
              "vars": [
                [
                  "$E_{\\text{in}}, E_{\\text{out}}$",
                  "electric field inside ($r < R$) and outside ($r \\ge R$) the insulating ball (V/m)"
                ],
                [
                  "$Q$",
                  "total charge spread evenly throughout the insulating sphere (C)"
                ],
                [
                  "$R$",
                  "outer radius of the sphere (m)"
                ],
                [
                  "$r$",
                  "distance from the sphere's **center** to the test point (m)"
                ]
              ],
              "steps": [
                "Compare your test distance $r$ (from the center) against the sphere radius $R$.",
                "If **inside** ($r < R$) an **insulating** sphere, use $E_{\\text{in}} = Qr / (4\\pi\\varepsilon_0 R^3)$ (grows linearly from $0$ at the center).",
                "If **outside** ($r \\ge R$), treat the entire sphere as a point charge at its center: $E_{\\text{out}} = Q / (4\\pi\\varepsilon_0 r^2)$."
              ],
              "variations": [
                "**Metal conductor sphere (solid or hollow):** Inside a metal conductor in equilibrium, **$E_{\\text{in}} = 0$ everywhere**! All excess charge sits on the outer surface, and outside ($r \\ge R$) it still looks like a point charge $Q / (4\\pi\\varepsilon_0 r^2)$.",
                "**Maximum field location:** $E$ peaks right on the outer surface ($r = R$)."
              ],
              "example": "An insulating sphere has $Q = 8\\,\\mu\\text{C}$ and radius $R = 0.2\\text{ m}$. Inside at $r = 0.1\\text{ m}$: $E_{\\text{in}} = (8\\times 10^{-6})(0.1) / (4\\pi\\varepsilon_0 \\times 0.2^3) \\approx 8.988\\times 10^5\\text{ V/m}$. Outside at $r = 0.4\\text{ m}$: $E_{\\text{out}} = (8\\times 10^{-6}) / (4\\pi\\varepsilon_0 \\times 0.4^2) \\approx 4.494\\times 10^5\\text{ V/m}$.",
              "trap": "Read carefully whether the sphere is an **insulator** ($E_{\\text{in}} \\propto r$) or a **metal conductor** ($E_{\\text{in}} = 0$ everywhere inside!)."
            }
          ],
          "bullets": [
            "**Metal Conductors in Equilibrium:** Whether solid or hollow, **$E = 0$ everywhere inside** the metal, all excess charge pushes out to the outer surface, and the entire conductor sits at one single voltage (**equipotential**)."
          ]
        },
        {
          "type": "concept",
          "title": "Gauss's Law & Dielectric Polarization ($\\mathbf{D}$ and $\\mathbf{P}$)",
          "body": "Wrap an imaginary sealed bubble ($S$) around some charges. **Gauss's Law** says the total electric flux ($\\Psi$) poking out through that bubble equals the exact net free charge trapped inside ($Q_{\\text{enc}}$):",
          "formulas": [
            {
              "label": "Gauss's Law (Integral & Point Forms)",
              "eq": "\\begin{aligned}\\Psi &= \\oint_S \\mathbf{D} \\cdot d\\mathbf{S} = Q_{\\text{enc}} \\\\\\nabla \\cdot \\mathbf{D} &= \\rho_v\\end{aligned}",
              "vars": [
                [
                  "$\\Psi$",
                  "total electric flux passing outward through the closed bubble (Coulombs, C)"
                ],
                [
                  "$\\mathbf{D}$",
                  "electric flux density ($\\text{C/m}^2$); depends only on free charge, not the insulator material"
                ],
                [
                  "$Q_{\\text{enc}}$",
                  "net free charge enclosed inside the closed surface $S$ (C)"
                ],
                [
                  "$\\rho_v$",
                  "volume free charge density ($\\text{C/m}^3$)"
                ]
              ],
              "steps": [
                "Choose a closed Gaussian bubble $S$ that matches the shape (sphere around a ball, cylinder around a wire).",
                "Sum all free charges strictly **inside** the bubble to get $Q_{\\text{enc}}$ (ignore charges outside!).",
                "For symmetric shapes where $D$ is constant over area $A$, divide: $D = Q_{\\text{enc}} / A$ (and $E = D / \\varepsilon$)."
              ],
              "variations": [
                "**Finding total flux only:** You do NOT need the surface's radius or shape—total outward flux is simply $\\Psi = Q_{\\text{enc}}$!",
                "**Using $\\mathbf{E}$ in empty space:** When the whole region is air/vacuum, $\\oint_S \\mathbf{E} \\cdot d\\mathbf{S} = Q_{\\text{enc}} / \\varepsilon_0$."
              ],
              "example": "A spherical bubble of radius $r = 0.5\\text{ m}$ encloses $Q_{\\text{enc}} = 6\\,\\mu\\text{C}$. Total outward flux is $\\Psi = 6\\,\\mu\\text{C}$, and flux density on the sphere is $D = 6\\times 10^{-6} / (4\\pi \\times 0.5^2) \\approx 1.91\\,\\mu\\text{C/m}^2$.",
              "trap": "1) The Gaussian surface MUST be completely closed. 2) The $\\mathbf{E}$ in the integral is the total field from inside AND outside charges. 3) $Q_{\\text{enc}} = 0$ does NOT mean $\\mathbf{E} = 0$ everywhere—flux entering one side can exit the other!"
            },
            {
              "label": "Electric Flux Density ($\\mathbf{D}$) & Polarization ($\\mathbf{P}$)",
              "eq": "\\begin{aligned}\\mathbf{D} &= \\varepsilon_0 \\mathbf{E} + \\mathbf{P} = \\varepsilon_0 \\varepsilon_r \\mathbf{E} \\\\\\mathbf{P} &= \\varepsilon_0 \\chi_e \\mathbf{E}, \\quad \\varepsilon_r = 1 + \\chi_e\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{D}$",
                  "electric flux density ($\\text{C/m}^2$)"
                ],
                [
                  "$\\mathbf{P}$",
                  "polarization: tiny internal charge shift inside an insulator ($\\text{C/m}^2$)"
                ],
                [
                  "$\\mathbf{E}$",
                  "electric field intensity inside the insulator (V/m)"
                ],
                [
                  "$\\chi_e$",
                  "electric susceptibility (dimensionless; `0` in vacuum, $\\varepsilon_r - 1$ in insulators)"
                ]
              ],
              "steps": [
                "Identify $\\varepsilon_r$ (or susceptibility $\\chi_e = \\varepsilon_r - 1$) and the electric field $E$.",
                "Compute $D = \\varepsilon_0 \\varepsilon_r E$ for total flux density.",
                "Compute $P = \\varepsilon_0 \\chi_e E = \\varepsilon_0 (\\varepsilon_r - 1) E$ (or simply $P = D - \\varepsilon_0 E$)."
              ],
              "variations": [
                "**Given $D$, find $E$ and $P$:** First get $E = D / (\\varepsilon_0 \\varepsilon_r)$, then $P = D(1 - 1/\\varepsilon_r)$.",
                "**In empty space (vacuum):** $\\varepsilon_r = 1$ and $\\chi_e = 0$, so $P = 0$ and $\\mathbf{D} = \\varepsilon_0 \\mathbf{E}$."
              ],
              "example": "Glass with $\\varepsilon_r = 5$ ($\\chi_e = 4$) sits in $E = 2{,}000\\text{ V/m}$: $D = 5(8.854\\times 10^{-12})(2{,}000) = 88.54\\text{ nC/m}^2$, and $P = 4(8.854\\times 10^{-12})(2{,}000) = 70.83\\text{ nC/m}^2$."
            }
          ]
        }
      ]
    },
    {
      "id": "emag-potential-capacitance",
      "heading": "3. Voltage (Potential), Dipoles, Boundaries & Capacitance",
      "lead": "Voltage measures electrical 'height' (work per charge), and a capacitor is two conductors that store energy inside the electric field between them.",
      "blocks": [
        {
          "type": "concept",
          "title": "Electric Potential ($V$), Dipoles, Energy Density & Boundary Rules",
          "body": "Positive charges naturally roll 'downhill' from high voltage to low voltage (a height analogy)—so $\\mathbf{E}$ always points opposite to the uphill voltage gradient ($-\\nabla V$), and **equipotential surfaces** (constant-voltage shells) are always **perpendicular** to field lines.",
          "formulas": [
            {
              "label": "Electric Potential (Voltage) of a Point Charge",
              "eq": "V = \\frac{Q}{4\\pi\\varepsilon_0 \\varepsilon_r r}",
              "vars": [
                [
                  "$V$",
                  "electric potential / voltage relative to zero at infinity (Volts, V = J/C)"
                ],
                [
                  "$Q$",
                  "source charge with its $+$ or $-$ sign kept (C)"
                ],
                [
                  "$r$",
                  "distance from charge $Q$ to the point (m)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity"
                ]
              ],
              "steps": [
                "Convert $Q$ to Coulombs (keep its $+$ or $-$ sign!) and distance $r$ to meters.",
                "Plug into $V = Q / (4\\pi\\varepsilon_0 \\varepsilon_r r)$ (note $r$ to the FIRST power, not $r^2$!).",
                "For multiple charges, simply add their plain numbers $V_{\\text{tot}} = V_1 + V_2 + \\dots$ (no arrow math needed!)."
              ],
              "variations": [
                "**Zero-potential point between opposite charges:** Set $Q_1 / r_1 + Q_2 / r_2 = 0$ and solve for the position.",
                "**Conducting sphere:** Voltage everywhere **inside** a metal sphere equals the constant surface voltage $Q / (4\\pi\\varepsilon_0 R)$."
              ],
              "example": "Find voltage $r = 1.5\\text{ m}$ away from $Q = 5\\,\\mu\\text{C}$ in air: $V = (5\\times 10^{-6}) / (4\\pi \\times 8.854\\times 10^{-12} \\times 1.5) \\approx 29{,}959\\text{ V}$ (about $30.0\\text{ kV}$).",
              "trap": "Voltage drops as $1/r$ (scalar, keeps $\\pm$ sign), whereas electric field drops as $1/r^2$ (vector)."
            },
            {
              "label": "Field-Voltage Link & Voltage Difference",
              "eq": "\\begin{aligned}\\mathbf{E} &= -\\nabla V \\\\V_{AB} &= V_A - V_B = -\\int_B^A \\mathbf{E} \\cdot d\\mathbf{l}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{E}$",
                  "electric field pointing from high voltage to low voltage (V/m)"
                ],
                [
                  "$V_{AB}$",
                  "voltage of point $A$ relative to point $B$ (Volts, V)"
                ],
                [
                  "$d\\mathbf{l}$",
                  "tiny path step from $B$ to $A$ (m)"
                ]
              ],
              "steps": [
                "To get $\\mathbf{E}$ from $V(x,y,z)$: take the gradient $\\nabla V$ and flip every sign ($-\\nabla V$).",
                "To get voltage difference in a uniform field: multiply field strength by distance moved along the field ($V = Ed$).",
                "To find work needed to move charge $q$ from $B$ to $A$: multiply $W = q V_{AB}$ ($1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$)."
              ],
              "variations": [
                "**Path independence:** Because static $\\mathbf{E}$ is conservative, $V_{AB}$ depends ONLY on start and end points—pick the easiest straight path!",
                "**Equipotential surface:** Moving along a constant-voltage surface takes zero work ($W = 0$), and $\\mathbf{E}$ always crosses it at $90^\\circ$."
              ],
              "example": "A uniform field $E = 400\\text{ V/m}$ points from $A$ to $B$ over $0.25\\text{ m}$. Voltage drop is $V_{AB} = 400 \\times 0.25 = 100\\text{ V}$. Moving 1 electron across $100\\text{ V}$ changes its energy by $100\\text{ eV} = 100(1.602\\times 10^{-19}) = 1.602\\times 10^{-17}\\text{ J}$."
            },
            {
              "label": "Electric Dipole Moment & Twisting Torque",
              "eq": "\\boldsymbol{\\tau} = \\mathbf{p} \\times \\mathbf{E}, \\quad \\mathbf{p} = q\\mathbf{d}",
              "vars": [
                [
                  "$\\boldsymbol{\\tau}$",
                  "twisting torque trying to align the dipole with $\\mathbf{E}$ ($\\text{N}\\cdot\\text{m}$); magnitude $\\tau = pE\\sin\\theta$"
                ],
                [
                  "$\\mathbf{p}$",
                  "electric dipole moment pointing from $-q$ toward $+q$ ($\\text{C}\\cdot\\text{m}$)"
                ],
                [
                  "$q, \\mathbf{d}$",
                  "magnitude of one charge (C) and separation arrow from $-q$ to $+q$ (m)"
                ],
                [
                  "$\\mathbf{E}$",
                  "external uniform electric field (V/m)"
                ]
              ],
              "steps": [
                "Compute dipole moment $p = qd$ (if not already given).",
                "Find the angle $\\theta$ between dipole arrow $\\mathbf{p}$ and field $\\mathbf{E}$.",
                "Compute torque magnitude $\\tau = pE\\sin\\theta$."
              ],
              "variations": [
                "**Net translational force:** In a uniform field, the pulls on $+q$ and $-q$ cancel completely—net force is **$0$**!",
                "**Maximum vs. zero torque:** Torque is maximum when $\\mathbf{p} \\perp \\mathbf{E}$ ($90^\\circ$) and zero when $\\mathbf{p} \\parallel \\mathbf{E}$ ($0^\\circ$ or $180^\\circ$)."
              ],
              "example": "A dipole with $p = 4\\times 10^{-9}\\text{ C}\\cdot\\text{m}$ sits at $\\theta = 30^\\circ$ inside $E = 5{,}000\\text{ V/m}$: $\\tau = (4\\times 10^{-9})(5{,}000)\\sin 30^\\circ = 1.0\\times 10^{-5}\\text{ N}\\cdot\\text{m}$."
            },
            {
              "label": "Electrostatic Energy Density ($w_e$)",
              "eq": "w_e = \\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E} = \\frac{1}{2}\\varepsilon_0 \\varepsilon_r E^2",
              "vars": [
                [
                  "$w_e$",
                  "electric energy stored per cubic meter of space ($\\text{J/m}^3$)"
                ],
                [
                  "$\\mathbf{D}, \\mathbf{E}$",
                  "electric flux density ($\\text{C/m}^2$) and electric field (V/m)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity"
                ]
              ],
              "steps": [
                "Find the electric field magnitude $E$ (V/m) and the medium's $\\varepsilon_r$.",
                "Square $E$ and multiply by $\\frac{1}{2}\\varepsilon_0 \\varepsilon_r$ to get energy per cubic meter ($\\text{J/m}^3$).",
                "If asked for total stored energy $W$ in a uniform region of volume $V$, multiply $W = w_e \\times V$."
              ],
              "variations": [
                "**Given $D$ instead of $E$:** Use the equivalent form $w_e = D^2 / (2\\varepsilon_0 \\varepsilon_r)$.",
                "**Field breakdown limit:** Plug air's breakdown strength ($E \\approx 3\\times 10^6\\text{ V/m}$) to find maximum energy density air can hold."
              ],
              "example": "Air ($\\varepsilon_r = 1$) carries a uniform field $E = 10^6\\text{ V/m}$: $w_e = 0.5(8.854\\times 10^{-12})(10^6)^2 = 4.427\\text{ J/m}^3$."
            },
            {
              "label": "Dielectric Boundary Conditions ($E_t$ and $D_n$)",
              "eq": "\\begin{aligned}E_{t1} &= E_{t2} \\\\D_{n1} - D_{n2} &= \\rho_s \\;\\;(= 0 \\text{ if charge-free})\\end{aligned}",
              "vars": [
                [
                  "$E_{t1}, E_{t2}$",
                  "component of $\\mathbf{E}$ **parallel (tangential)** to the boundary in Material 1 and Material 2 (V/m)"
                ],
                [
                  "$D_{n1}, D_{n2}$",
                  "component of $\\mathbf{D}$ **perpendicular (normal)** to the boundary ($\\text{C/m}^2$)"
                ],
                [
                  "$\\rho_s$",
                  "free surface charge density sitting right on the boundary ($\\text{C/m}^2$; usually `0`)"
                ]
              ],
              "steps": [
                "Split the known field $\\mathbf{E}_1$ into two parts: parallel to the interface ($E_{t1}$) and perpendicular ($E_{n1}$).",
                "Copy the parallel part straight across unchanged: $E_{t2} = E_{t1}$.",
                "For a charge-free boundary ($\\rho_s = 0$), set $D_{n2} = D_{n1}$, which gives $E_{n2} = (\\varepsilon_{r1} / \\varepsilon_{r2}) E_{n1}$."
              ],
              "variations": [
                "**Snell-like refraction angle:** At a charge-free boundary, $\\tan\\theta_1 / \\tan\\theta_2 = \\varepsilon_{r1} / \\varepsilon_{r2}$ (angles measured from the normal!).",
                "**Surface charge present:** Compute $D_{n1} = \\varepsilon_0 \\varepsilon_{r1} E_{n1}$, subtract $\\rho_s$ to get $D_{n2}$, then divide by $\\varepsilon_0 \\varepsilon_{r2}$."
              ],
              "example": "A charge-free boundary separates air ($\\varepsilon_{r1} = 1$) and ceramic ($\\varepsilon_{r2} = 4$). If $E_{t1} = 30\\text{ V/m}$ and $E_{n1} = 80\\text{ V/m}$, then $E_{t2} = 30\\text{ V/m}$ and $E_{n2} = (1/4)(80) = 20\\text{ V/m}$.",
              "trap": "Tangential **$E$** is continuous, while normal **$D$** (NOT normal $E$!) is continuous across a charge-free boundary."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Standard Capacitance Formulas & Stored Energy",
          "body": "**Capacitance ($C = Q/V$)** measures how much charge a conductor pair holds per volt applied. Memorize all four classic board geometries plus the energy formula:",
          "formulas": [
            {
              "label": "Parallel-Plate Capacitor",
              "eq": "C_{\\text{plate}} = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}",
              "vars": [
                [
                  "$C_{\\text{plate}}$",
                  "capacitance (Farads, F = C/V)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and insulator dielectric constant"
                ],
                [
                  "$A$",
                  "overlapping area of one plate ($\\text{m}^2$)"
                ],
                [
                  "$d$",
                  "spacing gap between the two plates (m)"
                ]
              ],
              "steps": [
                "Convert plate area $A$ to $\\text{m}^2$ ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$) and gap $d$ to meters ($1\\text{ mm} = 10^{-3}\\text{ m}$).",
                "Multiply $\\varepsilon_0 \\varepsilon_r A$ and divide by $d$.",
                "Convert to convenient units ($\\text{pF} = 10^{-12}$, $\\text{nF} = 10^{-9}$, $\\mu\\text{F} = 10^{-6}$)."
              ],
              "variations": [
                "**Layered dielectrics (stacked flat):** Treat two slabs in series as two capacitors in series: $1/C_{\\text{tot}} = 1/C_1 + 1/C_2$.",
                "**Side-by-side dielectrics:** Treat as two capacitors in parallel: $C_{\\text{tot}} = C_1 + C_2$.",
                "**Multi-plate capacitor with $N$ plates:** Creates $(N - 1)$ dielectric gaps in parallel, so $C = (N - 1)\\varepsilon A / d$."
              ],
              "example": "Plates of area $A = 0.02\\text{ m}^2$ sit $d = 1\\text{ mm} = 10^{-3}\\text{ m}$ apart with $\\varepsilon_r = 4$: $C = (8.854\\times 10^{-12})(4)(0.02) / 10^{-3} = 708.3\\text{ pF}$."
            },
            {
              "label": "Coaxial Cable Capacitor",
              "eq": "C_{\\text{coax}} = \\frac{2\\pi\\varepsilon_0 \\varepsilon_r L}{\\ln(b/a)}",
              "vars": [
                [
                  "$C_{\\text{coax}}$",
                  "total capacitance of the cable length $L$ (F)"
                ],
                [
                  "$L$",
                  "length of the coaxial cable (m)"
                ],
                [
                  "$a, b$",
                  "inner conductor outer radius ($a$) and outer shield inner radius ($b$)—same unit for both!"
                ],
                [
                  "$\\ln(b/a)$",
                  "natural logarithm (base $e$) of the radius ratio $b/a$"
                ]
              ],
              "steps": [
                "Check that $a$ and $b$ are in the same units (or use diameters $D/d$—the ratio is identical!).",
                "Take the natural log $\\ln(b/a)$ (use `ln`, NOT base-10 `log`!).",
                "Compute $C = 2\\pi\\varepsilon_0 \\varepsilon_r L / \\ln(b/a)$."
              ],
              "variations": [
                "**Capacitance per unit length ($C/L$):** Simply set $L = 1\\text{ m}$ to get F/m (or pF/m).",
                "**Solving for outer radius $b$:** Rearrange to $\\ln(b/a) = 2\\pi\\varepsilon L / C$, then $b = a\\,e^{2\\pi\\varepsilon L / C}$."
              ],
              "example": "A $L = 10\\text{ m}$ coaxial cable has $a = 1\\text{ mm}$, $b = 4\\text{ mm}$, and polyethylene insulation ($\\varepsilon_r = 2.25$): $C = 2\\pi(8.854\\times 10^{-12})(2.25)(10) / \\ln(4) \\approx 902.9\\text{ pF}$.",
              "trap": "Always use natural log $\\ln$ (never $\\log_{10}$!), and make sure $b > a$ so $\\ln(b/a) > 0$."
            },
            {
              "label": "Concentric Spherical Capacitor",
              "eq": "C_{\\text{concentric}} = \\frac{4\\pi\\varepsilon_0 \\varepsilon_r}{\\frac{1}{a} - \\frac{1}{b}}",
              "vars": [
                [
                  "$C_{\\text{concentric}}$",
                  "capacitance between two nested metal spheres (F)"
                ],
                [
                  "$a$",
                  "radius of the smaller inner sphere (m)"
                ],
                [
                  "$b$",
                  "inner radius of the larger outer shell (m)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "permittivity of empty space and dielectric filling the gap"
                ]
              ],
              "steps": [
                "Convert both radii $a$ and $b$ strictly to **meters**.",
                "Compute the denominator $(1/a - 1/b)$ (equivalently $(b - a)/(ab)$).",
                "Divide $4\\pi\\varepsilon_0 \\varepsilon_r$ by $(1/a - 1/b)$."
              ],
              "variations": [
                "**Algebraic shortcut:** $C = 4\\pi\\varepsilon_0 \\varepsilon_r \\dfrac{ab}{b - a}$—often faster on a calculator.",
                "**Outer shell moves to infinity ($b \\to \\infty$):** $1/b \\to 0$, giving the isolated sphere formula $C = 4\\pi\\varepsilon_0 \\varepsilon_r a$."
              ],
              "example": "Air-filled concentric spheres with $a = 0.05\\text{ m}$ and $b = 0.10\\text{ m}$: $C = 4\\pi(8.854\\times 10^{-12}) / (1/0.05 - 1/0.10) = 1.1126\\times 10^{-10} / 10 \\approx 11.13\\text{ pF}$."
            },
            {
              "label": "Isolated Conducting Sphere Capacitance",
              "eq": "C_{\\text{sphere}} = 4\\pi\\varepsilon_0 \\varepsilon_r R",
              "vars": [
                [
                  "$C_{\\text{sphere}}$",
                  "self-capacitance of a single isolated metal ball relative to infinity (F)"
                ],
                [
                  "$R$",
                  "radius of the conducting sphere (m)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and surrounding medium constant"
                ]
              ],
              "steps": [
                "Convert the sphere's radius $R$ to meters (if given diameter, divide by 2 first!).",
                "Multiply $4\\pi\\varepsilon_0 \\varepsilon_r R$.",
                "Handy sanity check: in air, $4\\pi\\varepsilon_0 \\approx 111.3\\text{ pF/m}$, so every $9\\text{ cm}$ of radius gives about $10\\text{ pF}$."
              ],
              "variations": [
                "**Earth's capacitance:** Plug $R \\approx 6.37\\times 10^6\\text{ m}$ in air -> Earth itself is only about $709\\,\\mu\\text{F}$!",
                "**Solving for radius $R$:** $R = C / (4\\pi\\varepsilon_0 \\varepsilon_r)$."
              ],
              "example": "A metal ball of radius $R = 0.09\\text{ m}$ ($9\\text{ cm}$) in air: $C = 4\\pi(8.854\\times 10^{-12})(0.09) \\approx 10.01\\text{ pF}$."
            },
            {
              "label": "Total Energy Stored in a Capacitor",
              "eq": "W = \\frac{1}{2}CV^2 = \\frac{1}{2}QV = \\frac{Q^2}{2C}",
              "vars": [
                [
                  "$W$",
                  "total electrostatic energy stored inside the electric field (Joules, J)"
                ],
                [
                  "$C$",
                  "capacitance (Farads, F)"
                ],
                [
                  "$V$",
                  "voltage across the capacitor plates (Volts, V)"
                ],
                [
                  "$Q$",
                  "stored charge on one plate ($Q = CV$, Coulombs, C)"
                ]
              ],
              "steps": [
                "Pick the version matching your two known values: $(C, V) \\to \\frac{1}{2}CV^2$; $(Q, V) \\to \\frac{1}{2}QV$; $(Q, C) \\to Q^2/(2C)$.",
                "Convert $C$ to Farads, $Q$ to Coulombs, and $V$ to Volts.",
                "Calculate $W$ in Joules."
              ],
              "variations": [
                "**Battery stays connected** ($V$ fixed) when inserting a dielectric ($\\varepsilon_r$): $C$ multiplies by $\\varepsilon_r$, so $W = \\frac{1}{2}CV^2$ **increases** by $\\varepsilon_r$.",
                "**Battery disconnected first** ($Q$ fixed) when inserting a dielectric ($\\varepsilon_r$): $C$ multiplies by $\\varepsilon_r$, so $W = Q^2/(2C)$ **decreases** by $1/\\varepsilon_r$."
              ],
              "example": "A $C = 20\\,\\mu\\text{F}$ capacitor charged to $V = 100\\text{ V}$ stores $W = 0.5(20\\times 10^{-6})(100^2) = 0.10\\text{ J}$ (and holds charge $Q = CV = 2\\text{ mC}$).",
              "trap": "Always check whether the battery is **connected** (constant $V$) or **disconnected** (constant $Q$) before inserting a dielectric!"
            }
          ]
        }
      ]
    },
    {
      "id": "emag-magnetostatics",
      "heading": "4. Magnetostatics: Moving Charges, Wires & Magnetic Fields",
      "lead": "Stationary charges make electric fields; **moving** charges (electric currents) create **magnetic fields**—which push ONLY on other moving charges or currents.",
      "blocks": [
        {
          "type": "concept",
          "title": "Lorentz Force, Velocity Selector, Wire Force & Motor Loop Torque",
          "body": "A magnetic field always pushes **sideways** (perpendicular to BOTH velocity and field)—so it can curve a particle's path, but it can **NEVER** speed it up, slow it down, or do work on it!",
          "formulas": [
            {
              "label": "Lorentz Force on a Moving Charge",
              "eq": "\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})",
              "vars": [
                [
                  "$\\mathbf{F}$",
                  "total electromagnetic force on the particle (Newtons, N)"
                ],
                [
                  "$q$",
                  "particle charge with $+$ or $-$ sign (C); electron/proton $|q| = 1.602\\times 10^{-19}\\text{ C}$"
                ],
                [
                  "$\\mathbf{E}$",
                  "electric field intensity (V/m)"
                ],
                [
                  "$\\mathbf{v}$",
                  "particle velocity vector (m/s)"
                ],
                [
                  "$\\mathbf{B}$",
                  "magnetic flux density (Tesla, T = $\\text{Wb/m}^2$)"
                ]
              ],
              "steps": [
                "Check if an electric field $\\mathbf{E}$ is present; if only $\\mathbf{B}$ exists, the magnetic force magnitude is $F_m = |q| v B \\sin\\theta$.",
                "Find the angle $\\theta$ between velocity $\\mathbf{v}$ and magnetic field $\\mathbf{B}$.",
                "Use the right-hand rule for $\\mathbf{v} \\times \\mathbf{B}$ (flip the direction if $q$ is negative!)."
              ],
              "variations": [
                "**Circular orbit radius:** When $\\mathbf{v} \\perp \\mathbf{B}$ ($E = 0$), magnetic force provides centripetal force $mv^2/r = |q|vB$, giving orbit radius $r = mv / (|q|B)$.",
                "**Parallel motion:** If $\\mathbf{v}$ is parallel or opposite to $\\mathbf{B}$ ($\\theta = 0^\\circ$ or $180^\\circ$), magnetic force is **$0$**."
              ],
              "example": "A proton ($q = 1.602\\times 10^{-19}\\text{ C}$) moves at $v = 2\\times 10^6\\text{ m/s}$ perpendicular ($90^\\circ$) to $B = 0.5\\text{ T}$ with $E = 0$: $F = (1.602\\times 10^{-19})(2\\times 10^6)(0.5) = 1.602\\times 10^{-13}\\text{ N}$.",
              "trap": "Magnetic force is ALWAYS perpendicular to velocity, so it **always does zero work** ($W_m = 0$) and never changes a particle's speed!"
            },
            {
              "label": "Velocity Selector (Balanced E and B Fields)",
              "eq": "v = \\frac{E}{B} \\quad (\\mathbf{E} \\perp \\mathbf{B} \\perp \\mathbf{v})",
              "vars": [
                [
                  "$v$",
                  "exact particle speed that passes straight through undeflected (m/s)"
                ],
                [
                  "$E$",
                  "electric field strength (V/m)"
                ],
                [
                  "$B$",
                  "magnetic flux density perpendicular to $\\mathbf{E}$ (Tesla, T)"
                ]
              ],
              "steps": [
                "Verify $\\mathbf{E}$, $\\mathbf{B}$, and $\\mathbf{v}$ are mutually perpendicular so electric force $qE$ cancels magnetic force $qvB$.",
                "Convert $E$ to V/m and $B$ to Tesla.",
                "Divide $v = E / B$ (notice charge $q$ and mass $m$ completely cancel out!)."
              ],
              "variations": [
                "**Finding required $E$ or $B$:** Rearrange to $E = vB$ or $B = E/v$.",
                "**Particles moving faster or slower:** Faster particles ($v > E/B$) bend toward the magnetic force; slower ones bend toward the electric force."
              ],
              "example": "A velocity selector has $E = 5{,}000\\text{ V/m}$ and $B = 0.05\\text{ T}$: only particles moving at $v = 5{,}000 / 0.05 = 10^5\\text{ m/s}$ travel straight through—regardless of their charge or mass."
            },
            {
              "label": "Magnetic Force on a Straight Current Wire",
              "eq": "\\mathbf{F} = I\\mathbf{L} \\times \\mathbf{B}, \\quad F = I L B \\sin\\theta",
              "vars": [
                [
                  "$\\mathbf{F}, F$",
                  "sideways magnetic push on the wire (Newtons, N)"
                ],
                [
                  "$I$",
                  "steady electric current in the wire (Amperes, A)"
                ],
                [
                  "$\\mathbf{L}, L$",
                  "straight wire length inside the field, pointing in current direction (m)"
                ],
                [
                  "$\\mathbf{B}, B$",
                  "uniform magnetic flux density (Tesla, T)"
                ],
                [
                  "$\\theta$",
                  "angle between the wire current direction and $\\mathbf{B}$"
                ]
              ],
              "steps": [
                "Convert wire length $L$ to meters, current $I$ to Amperes, and $B$ to Tesla.",
                "Identify angle $\\theta$ between the wire and magnetic field lines ($90^\\circ$ if perpendicular).",
                "Multiply $F = ILB\\sin\\theta$ and find direction with right-hand rule ($\\mathbf{L} \\times \\mathbf{B}$)."
              ],
              "variations": [
                "**Force per unit length:** Divide both sides by $L$ to get $F/L = IB\\sin\\theta$ (N/m).",
                "**Two parallel wires:** Currents in the **same** direction attract; **opposite** directions repel, with $F/L = \\mu_0 I_1 I_2 / (2\\pi d)$."
              ],
              "example": "A $L = 0.4\\text{ m}$ wire carries $I = 15\\text{ A}$ perpendicular ($90^\\circ$) to $B = 0.8\\text{ T}$: $F = 15 \\times 0.4 \\times 0.8 \\times \\sin 90^\\circ = 4.8\\text{ N}$."
            },
            {
              "label": "Torque on a Flat Current-Carrying Coil Loop",
              "eq": "\\boldsymbol{\\tau} = N I \\mathbf{A} \\times \\mathbf{B}, \\quad \\tau = N I A B \\sin\\alpha",
              "vars": [
                [
                  "$\\boldsymbol{\\tau}, \\tau$",
                  "twisting torque turning the motor coil ($\\text{N}\\cdot\\text{m}$)"
                ],
                [
                  "$N$",
                  "number of wire turns wound in the coil"
                ],
                [
                  "$I$",
                  "current flowing through each turn (A)"
                ],
                [
                  "$\\mathbf{A}, A$",
                  "flat area of one loop ($\\text{m}^2$); arrow $\\mathbf{A}$ points **perpendicular** to the coil face"
                ],
                [
                  "$\\alpha$",
                  "angle between the **area normal arrow $\\mathbf{A}$** and $\\mathbf{B}$"
                ]
              ],
              "steps": [
                "Find the loop area $A$ in $\\text{m}^2$ (for a rectangle, width $\\times$ height; for a circle, $\\pi r^2$).",
                "Find angle $\\alpha$ between the coil's **normal arrow** $\\mathbf{A}$ and $\\mathbf{B}$ (if given angle $\\beta$ between the flat coil plane and $\\mathbf{B}$, then $\\alpha = 90^\\circ - \\beta$, so $\\sin\\alpha = \\cos\\beta$!).",
                "Multiply $\\tau = NIAB\\sin\\alpha$."
              ],
              "variations": [
                "**Magnetic dipole moment of a coil:** Define $m = NIA$ ($\\text{A}\\cdot\\text{m}^2$), then $\\tau = mB\\sin\\alpha$.",
                "**Maximum torque position:** Occurs when $\\alpha = 90^\\circ$ (flat coil plane is **parallel** to $\\mathbf{B}$), giving $\\tau_{\\max} = NIAB$."
              ],
              "example": "A $N = 50$-turn coil with area $A = 0.02\\text{ m}^2$ carries $I = 4\\text{ A}$ in $B = 0.5\\text{ T}$ with its flat plane parallel to $\\mathbf{B}$ ($\\alpha = 90^\\circ$): $\\tau = 50 \\times 4 \\times 0.02 \\times 0.5 \\times 1 = 2.0\\text{ N}\\cdot\\text{m}$.",
              "trap": "Torque is **MAXIMUM** when the flat plane of the loop is **parallel** to $\\mathbf{B}$ (because normal arrow $\\mathbf{A}$ is then perpendicular to $\\mathbf{B}$!)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Ampere's Law & Standard Magnetic Fields ($H$ and $B$)",
          "body": "**Ampere's Law** says walking around any closed loop adds up the magnetic field intensity $H$ equal to the total current poking through the loop ($I_{\\text{enc}}$):",
          "formulas": [
            {
              "label": "Ampere's Law & Core Material Relation",
              "eq": "\\begin{aligned}\\oint \\mathbf{H} \\cdot d\\mathbf{l} &= I_{\\text{enc}} \\\\\\mathbf{B} &= \\mu_0 \\mu_r \\mathbf{H}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{H}$",
                  "magnetic field intensity: magnetic 'push' from current alone (A-t/m, independent of metal)"
                ],
                [
                  "$I_{\\text{enc}}$",
                  "total net current piercing through the closed loop (Amperes, A)"
                ],
                [
                  "$\\mathbf{B}$",
                  "magnetic flux density inside the material (Tesla, T)"
                ],
                [
                  "$\\mu_0$",
                  "permeability of empty space $= 4\\pi \\times 10^{-7}\\text{ H/m}$"
                ],
                [
                  "$\\mu_r$",
                  "relative permeability of the core (`1` for air; hundreds to thousands for iron/steel)"
                ]
              ],
              "steps": [
                "Draw a closed loop following the magnetic field lines and count total enclosed current $I_{\\text{enc}}$ (for an $N$-turn coil, $I_{\\text{enc}} = NI$).",
                "Divide $I_{\\text{enc}}$ by the loop path length $l$ to get $H = I_{\\text{enc}} / l$.",
                "Multiply by $\\mu_0 \\mu_r$ to convert $H$ (A-t/m) into flux density $B$ (Tesla)."
              ],
              "variations": [
                "**Finding $H$ from $B$:** Divide $H = B / (\\mu_0 \\mu_r)$.",
                "**Opposing currents inside one loop:** Subtract opposite currents—only the **net** enclosed current counts!"
              ],
              "example": "A steel core ($\\mu_r = 500$) experiences $H = 200\\text{ A-t/m}$: $B = (4\\pi\\times 10^{-7})(500)(200) \\approx 0.1257\\text{ T}$."
            },
            {
              "label": "Magnetic Field Around a Long Straight Wire",
              "eq": "H_{\\text{wire}} = \\frac{I}{2\\pi r}, \\quad B_{\\text{wire}} = \\frac{\\mu_0 \\mu_r I}{2\\pi r}",
              "vars": [
                [
                  "$H_{\\text{wire}}, B_{\\text{wire}}$",
                  "magnetic field intensity (A-t/m) and flux density (T) circling the wire"
                ],
                [
                  "$I$",
                  "current flowing through the straight wire (A)"
                ],
                [
                  "$r$",
                  "radial distance from the **center** of the wire to the test point (m)"
                ]
              ],
              "steps": [
                "Find the radial distance $r$ from the wire's **center** in meters (if given distance from the surface, add the wire's radius!).",
                "Compute $H = I / (2\\pi r)$.",
                "Multiply by $\\mu_0 \\mu_r$ to get $B$ in Tesla (use right-hand thumb rule: thumb along $I$, fingers curl along $B$)."
              ],
              "variations": [
                "**Surface distance twist:** Wire radius $a$ plus distance $d$ from outer surface gives $r = a + d$.",
                "**Inside a solid wire ($r < a$):** Only the fraction $(r^2/a^2)I$ is enclosed, so $H_{\\text{in}} = I r / (2\\pi a^2)$ (grows linearly from center!)."
              ],
              "example": "A wire of radius $1\\text{ cm}$ carries $I = 20\\text{ A}$ in air. At $4\\text{ cm}$ from the wire's **surface**, $r = 1 + 4 = 5\\text{ cm} = 0.05\\text{ m}$: $H = 20 / (2\\pi \\times 0.05) \\approx 63.66\\text{ A-t/m}$, and $B = (4\\pi\\times 10^{-7})(63.66) = 8.0\\times 10^{-5}\\text{ T}$ ($80\\,\\mu\\text{T}$).",
              "trap": "Always measure $r$ from the wire's **center**, NOT its outer surface!"
            },
            {
              "label": "Magnetic Field Inside a Long Solenoid",
              "eq": "H_{\\text{solenoid}} = \\frac{N I}{l}, \\quad B_{\\text{solenoid}} = \\frac{\\mu_0 \\mu_r N I}{l}",
              "vars": [
                [
                  "$H_{\\text{solenoid}}, B_{\\text{solenoid}}$",
                  "nearly uniform field inside the long coil (A-t/m and T)"
                ],
                [
                  "$N$",
                  "total number of wire turns"
                ],
                [
                  "$I$",
                  "current in the wire (A)"
                ],
                [
                  "$l$",
                  "total axial length of the solenoid (m)"
                ]
              ],
              "steps": [
                "Convert solenoid length $l$ to meters and multiply total turns $N$ by current $I$.",
                "Divide $NI / l$ to get $H$ (A-t/m)—notice solenoid radius does NOT appear!",
                "Multiply by $\\mu_0 \\mu_r$ to get $B$ in Tesla."
              ],
              "variations": [
                "**Given turns per meter ($n = N/l$):** Simply use $H = nI$ and $B = \\mu_0 \\mu_r n I$.",
                "**At the exact open end of a long solenoid:** Field strength drops to exactly **half** the center value: $B_{\\text{end}} = \\frac{1}{2}\\mu_0 \\mu_r NI / l$."
              ],
              "example": "An air-core solenoid ($\\mu_r = 1$) has $N = 400$ turns over $l = 0.25\\text{ m}$ carrying $I = 2.5\\text{ A}$: $H = (400 \\times 2.5) / 0.25 = 4{,}000\\text{ A-t/m}$, and $B = (4\\pi\\times 10^{-7})(4{,}000) \\approx 5.027\\text{ mT}$."
            },
            {
              "label": "Magnetic Field Inside a Donut-Shaped Toroid",
              "eq": "H_{\\text{toroid}} = \\frac{N I}{2\\pi r}, \\quad B_{\\text{toroid}} = \\frac{\\mu_0 \\mu_r N I}{2\\pi r}",
              "vars": [
                [
                  "$H_{\\text{toroid}}, B_{\\text{toroid}}$",
                  "circular magnetic field inside the donut core (A-t/m and T)"
                ],
                [
                  "$N, I$",
                  "total wire turns wrapped around the donut and coil current (A)"
                ],
                [
                  "$r$",
                  "radial distance from the donut's center hole to the point inside the core (m)"
                ]
              ],
              "steps": [
                "Confirm the test point is **inside** the toroid core (outside the donut, $H = 0$!).",
                "Use the exact radius $r$ requested (mean radius $r_m = (r_{\\text{in}} + r_{\\text{out}})/2$ if asked for average field).",
                "Compute $H = NI / (2\\pi r)$ and multiply by $\\mu_0 \\mu_r$ for $B$."
              ],
              "variations": [
                "**Strongest vs. weakest spot inside the core:** Because $r$ is in the denominator, $H$ is **strongest at the inner radius** (smallest $r$) and weakest at the outer radius!",
                "**Outside the toroid (in the hole or outside the outer rim):** Enclosed net current is $0$, so $H = 0$."
              ],
              "example": "A toroid has $N = 300$ turns and $I = 2\\text{ A}$. At mean radius $r = 0.10\\text{ m}$: $H = 600 / (2\\pi \\times 0.10) \\approx 954.9\\text{ A-t/m}$. At its inner radius $r = 0.08\\text{ m}$: $H = 600 / (2\\pi \\times 0.08) \\approx 1{,}194\\text{ A-t/m}$ (stronger!).",
              "trap": "Inside a toroid, the field is NOT uniform—it is strongest at the **inner** radius (smallest $r$)."
            },
            {
              "label": "Magnetic Dipole ($1/R^3$) & Helmholtz Coils",
              "eq": "\\begin{aligned}B_{\\text{dipole}} &\\propto \\frac{m}{R^3} \\quad (\\text{far field}) \\\\B_{\\text{Helmholtz}} &= \\left(\\frac{4}{5}\\right)^{3/2}\\frac{\\mu_0 N I}{R} \\approx 0.7155\\,\\frac{\\mu_0 N I}{R}\\end{aligned}",
              "vars": [
                [
                  "$B_{\\text{dipole}}$",
                  "far-away magnetic field of a tiny bar magnet or tiny current loop (T)"
                ],
                [
                  "$m$",
                  "magnetic dipole moment ($m = NIA$ for a loop, $\\text{A}\\cdot\\text{m}^2$)"
                ],
                [
                  "$R$",
                  "distance from dipole (top equation) or coil radius/spacing of Helmholtz coils (bottom equation, in m)"
                ],
                [
                  "$N, I$",
                  "turns **per coil** and current in each of the two identical Helmholtz coils (A)"
                ]
              ],
              "steps": [
                "For a **magnetic dipole** scaling question: compare distances using the cube ratio $(R_1 / R_2)^3$.",
                "For **Helmholtz coils** (two identical circular coils spaced apart by their own radius $R$): plug $N$ (turns per coil), $I$, and $R$ into $0.7155\\,\\mu_0 NI / R$.",
                "Verify both coils carry current in the **same** direction so their fields add at the midpoint."
              ],
              "variations": [
                "**Dipole inverse-cube rule:** Doubling distance $R$ from a magnetic dipole reduces $B$ by $2^3 = 8\\times$ (much faster than $1/R^2$!).",
                "**Concept question on Helmholtz coils:** Exam asks what setup produces a very **uniform** magnetic field in the middle—answer is **Helmholtz coils** spaced by distance $d = R$."
              ],
              "example": "Two Helmholtz coils each have $N = 100$ turns, radius $R = 0.10\\text{ m}$ (spaced $0.10\\text{ m}$ apart), and $I = 2\\text{ A}$: $B = (4/5)^{3/2}(4\\pi\\times 10^{-7})(100)(2) / 0.10 \\approx 1.798\\text{ mT}$. For a magnetic dipole, doubling distance cuts $B$ to $1/2^3 = 1/8$."
            }
          ]
        }
      ]
    },
    {
      "id": "emag-circuits-losses",
      "heading": "5. Magnetic Circuits (SI & CGS) & Core Losses",
      "lead": "As a helpful Ohm's Law analogy (not a literal electrical circuit), think of coil current as magnetic 'voltage' (**MMF**) pushing magnetic 'current' (**Flux**) through the core's magnetic 'resistance' (**Reluctance**).",
      "blocks": [
        {
          "type": "table",
          "caption": "Magnetic Circuits: SI (MKS) vs. CGS Side-by-Side (Heavily Tested in EE 01!)",
          "headers": [
            "Quantity & Ohm's Analogy",
            "SI (MKS) Formula & Unit",
            "CGS Formula & Unit",
            "Exact Conversion"
          ],
          "rows": [
            [
              "**MMF ($\\mathcal{F}$)** (like Voltage)",
              "$\\mathcal{F} = N I$ (Ampere-turns, **A-t**)",
              "$\\mathcal{F} = 0.4\\pi N I$ (**Gilberts, Gb**)",
              "$1\\text{ A-t} = 0.4\\pi\\text{ Gb}$"
            ],
            [
              "**Reluctance ($\\mathcal{R}$)** (like Resistance)",
              "$\\mathcal{R} = \\dfrac{l}{\\mu_0 \\mu_r A}$ (A-t/Wb)",
              "$\\mathcal{R} = \\dfrac{l_{\\text{cm}}}{\\mu_r A_{\\text{cm}^2}}$ (Gb/Mx)",
              "Series: $\\mathcal{R}_{\\text{tot}} = \\mathcal{R}_{\\text{core}} + \\mathcal{R}_{\\text{gap}}$"
            ],
            [
              "**Flux ($\\Phi$)** (like Current)",
              "$\\Phi = \\dfrac{\\mathcal{F}}{\\mathcal{R}}$ (**Webers, Wb**)",
              "$\\Phi = \\dfrac{\\mathcal{F}}{\\mathcal{R}}$ (**Maxwells, Mx**)",
              "$1\\text{ Wb} = 10^8\\text{ Mx}$"
            ],
            [
              "**Flux Density ($B$)** (flux per area)",
              "$B = \\dfrac{\\Phi}{A}$ (**Tesla, T**)",
              "$B = \\dfrac{\\Phi}{A_{\\text{cm}^2}}$ (**Gauss, G**)",
              "$1\\text{ T} = 10^4\\text{ G}$"
            ],
            [
              "**Field Intensity ($H$)** (MMF per length)",
              "$H = \\dfrac{N I}{l}$ (A-t/m)",
              "$H = \\dfrac{B}{\\mu_r}$ (**Oersteds, Oe**; in air $H_{\\text{Oe}} = B_{\\text{G}}$!)",
              "$1\\text{ A-t/m} = 4\\pi \\times 10^{-3}\\text{ Oe}$"
            ]
          ],
          "vars": [
            [
              "$N, I$",
              "number of coil wire turns and coil current (Amperes, A)"
            ],
            [
              "$l, A$",
              "mean magnetic path length (m in SI, cm in CGS) and cross-sectional core area ($\\text{m}^2$ in SI, $\\text{cm}^2$ in CGS)"
            ],
            [
              "$\\mu_r$",
              "relative permeability of steel or air (`1` in an air gap)"
            ]
          ],
          "note": "Remember: the Ohm's Law picture is a calculation analogy—magnetic flux does not literally flow like electrons, and real iron cores saturate at high $B$."
        },
        {
          "type": "concept",
          "title": "Magnetic Circuit Formulas (MMF, Reluctance with Air Gap, Flux & $B$)",
          "body": "Use these three step-by-step cards to solve any series iron-core + air-gap problem in either SI or CGS units:",
          "formulas": [
            {
              "label": "Magnetomotive Force (MMF, SI & CGS)",
              "eq": "\\begin{aligned}\\mathcal{F}_{\\text{SI}} &= N I \\;\\;(\\text{A-t}) \\\\\\mathcal{F}_{\\text{CGS}} &= 0.4\\pi N I \\;\\;(\\text{Gilberts, Gb})\\end{aligned}",
              "vars": [
                [
                  "$\\mathcal{F}_{\\text{SI}}$",
                  "magnetomotive force in SI units (Ampere-turns, A-t)"
                ],
                [
                  "$\\mathcal{F}_{\\text{CGS}}$",
                  "magnetomotive force in CGS units (Gilberts, Gb)"
                ],
                [
                  "$N$",
                  "number of wire turns in the energizing coil"
                ],
                [
                  "$I$",
                  "current flowing through the coil (Amperes, A)"
                ]
              ],
              "steps": [
                "Multiply turns $N$ by current $I$ to get SI MMF in Ampere-turns (A-t).",
                "If the problem uses CGS units (Gilberts, Maxwells, Gauss, cm), multiply $NI$ by $0.4\\pi$ ($\\approx 1.2566$).",
                "If two coils sit on the same core, add their MMFs if aiding or subtract if opposing."
              ],
              "variations": [
                "**Converting Gilberts back to Ampere-turns:** Divide Gilberts by $0.4\\pi$ (or multiply by $0.7958$).",
                "**Solving for required coil current:** Once you find total required MMF $\\mathcal{F} = \\Phi \\mathcal{R}_{\\text{tot}}$, divide $I = \\mathcal{F} / N$."
              ],
              "example": "A coil has $N = 250$ turns carrying $I = 2\\text{ A}$: $\\mathcal{F}_{\\text{SI}} = 250 \\times 2 = 500\\text{ A-t}$, and in CGS units $\\mathcal{F}_{\\text{CGS}} = 0.4\\pi(500) = 628.32\\text{ Gilberts}$."
            },
            {
              "label": "Magnetic Reluctance ($\\mathcal{R}$) & Series Air Gap",
              "eq": "\\begin{aligned}\\mathcal{R}_{\\text{SI}} &= \\frac{l}{\\mu_0 \\mu_r A} \\\\\\mathcal{R}_{\\text{CGS}} &= \\frac{l_{\\text{cm}}}{\\mu_r A_{\\text{cm}^2}} \\\\\\mathcal{R}_{\\text{tot}} &= \\mathcal{R}_{\\text{core}} + \\mathcal{R}_{\\text{gap}}\\end{aligned}",
              "vars": [
                [
                  "$\\mathcal{R}_{\\text{SI}}, \\mathcal{R}_{\\text{CGS}}$",
                  "opposition to magnetic flux (A-t/Wb in SI; Gb/Mx in CGS)"
                ],
                [
                  "$l, l_{\\text{cm}}$",
                  "mean path length of that section (m in SI; cm in CGS)"
                ],
                [
                  "$A, A_{\\text{cm}^2}$",
                  "cross-sectional area of that section ($\\text{m}^2$ in SI; $\\text{cm}^2$ in CGS)"
                ],
                [
                  "$\\mu_r$",
                  "relative permeability (steel $\\approx 500\\text{--}5{,}000$; air gap $= 1$)"
                ]
              ],
              "steps": [
                "Split the magnetic path into separate uniform pieces (e.g., steel core and air gap).",
                "Compute each section's reluctance separately using its own length $l$, area $A$, and $\\mu_r$ (use $\\mu_r = 1$ for air!).",
                "Add series reluctances together: $\\mathcal{R}_{\\text{tot}} = \\mathcal{R}_{\\text{core}} + \\mathcal{R}_{\\text{gap}}$ (just like series resistors)."
              ],
              "variations": [
                "**Air-gap dominance:** Because air has $\\mu_r = 1$ while steel has $\\mu_r \\approx 1{,}000+$, even a tiny $1\\text{ mm}$ air gap usually has MORE reluctance than the entire steel core!",
                "**Fringing in an air gap:** If a problem mentions fringing, increase the effective air-gap area $A_{\\text{gap}}$ (e.g., by $+5\\%$ or by adding gap length $l_g$ to each side)."
              ],
              "example": "A steel core ($l_c = 0.40\\text{ m}$, $\\mu_r = 1{,}000$, $A = 4\\times 10^{-4}\\text{ m}^2$) has a $1\\text{ mm}$ ($10^{-3}\\text{ m}$) air gap ($\\mu_r = 1$): $\\mathcal{R}_c = 0.40 / (4\\pi\\times 10^{-7} \\times 1{,}000 \\times 4\\times 10^{-4}) \\approx 7.958\\times 10^5\\text{ A-t/Wb}$, while $\\mathcal{R}_g = 10^{-3} / (4\\pi\\times 10^{-7} \\times 1 \\times 4\\times 10^{-4}) \\approx 1.989\\times 10^6\\text{ A-t/Wb}$ ($2.5\\times$ larger than the whole steel core!). Total $\\mathcal{R}_{\\text{tot}} \\approx 2.785\\times 10^6\\text{ A-t/Wb}$.",
              "trap": "In SI, convert $\\text{cm}^2$ to $\\text{m}^2$ by multiplying by $10^{-4}$ (NOT $10^{-2}$!)—and in CGS, drop $\\mu_0$ completely!"
            },
            {
              "label": "Magnetic Flux ($\\Phi$) & Flux Density ($B$)",
              "eq": "\\begin{aligned}\\Phi &= \\frac{\\mathcal{F}}{\\mathcal{R}_{\\text{tot}}} \\;\\;(\\text{Wb or Mx}) \\\\B &= \\frac{\\Phi}{A} \\;\\;(\\text{T or G}, \\; 1\\text{ T} = 10^4\\text{ G})\\end{aligned}",
              "vars": [
                [
                  "$\\Phi$",
                  "total magnetic flux through the core (Webers, Wb in SI; Maxwells, Mx in CGS; $1\\text{ Wb} = 10^8\\text{ Mx}$)"
                ],
                [
                  "$\\mathcal{F}, \\mathcal{R}_{\\text{tot}}$",
                  "applied MMF and total series reluctance"
                ],
                [
                  "$B$",
                  "magnetic flux density (Tesla, T in SI; Gauss, G in CGS; $1\\text{ T} = 10^4\\text{ G}$)"
                ],
                [
                  "$A$",
                  "core cross-sectional area ($\\text{m}^2$ in SI; $\\text{cm}^2$ in CGS)"
                ]
              ],
              "steps": [
                "Divide total MMF $\\mathcal{F}$ by total series reluctance $\\mathcal{R}_{\\text{tot}}$ to find flux $\\Phi$.",
                "Divide flux $\\Phi$ by cross-sectional area $A$ to get flux density $B$.",
                "Convert between SI and CGS if needed: $1\\text{ Wb} = 10^8\\text{ Mx}$ and $1\\text{ T} = 10^4\\text{ G}$."
              ],
              "variations": [
                "**Reverse problem (given desired $B$, find current $I$):** First get $\\Phi = B A$, then $\\mathcal{F} = \\Phi \\mathcal{R}_{\\text{tot}}$ (or sum $H_c l_c + H_g l_g$), then $I = \\mathcal{F} / N$.",
                "**Series core with varying cross-section:** Flux $\\Phi$ is the **same** in every series section, while $B = \\Phi / A$ is higher in the narrower section."
              ],
              "example": "Continuing the core + gap above ($\\mathcal{R}_{\\text{tot}} = 2.785\\times 10^6\\text{ A-t/Wb}$, $A = 4\\times 10^{-4}\\text{ m}^2$) with $\\mathcal{F} = 600\\text{ A-t}$: $\\Phi = 600 / (2.785\\times 10^6) \\approx 2.154\\times 10^{-4}\\text{ Wb} = 21{,}542\\text{ Mx}$, and $B = (2.154\\times 10^{-4}) / (4\\times 10^{-4}) \\approx 0.5386\\text{ T} = 5{,}386\\text{ G}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Transformer & Motor Core Losses (Steinmetz Hysteresis Law)",
          "body": "When AC current flips a steel core's magnetism back and forth 60 times a second, the core wastes heat in two ways: **hysteresis loss** ($P_h$, magnetic domain flipping friction) and **eddy-current loss** ($P_e$, tiny swirling currents induced inside the iron). Together they form total **no-load core loss**:",
          "formulas": [
            {
              "label": "Total No-Load Iron Core Loss",
              "eq": "P_{\\text{core}} = P_h + P_e",
              "vars": [
                [
                  "$P_{\\text{core}}$",
                  "total iron core power wasted as heat at no load (Watts, W)"
                ],
                [
                  "$P_h$",
                  "hysteresis loss (W); scales linearly with frequency ($P_h \\propto f B_{\\max}^{1.6}$)"
                ],
                [
                  "$P_e$",
                  "eddy-current loss (W); scales with frequency squared ($P_e \\propto f^2 B_{\\max}^2 t^2$)"
                ]
              ],
              "steps": [
                "Identify the baseline hysteresis loss $P_h$ and eddy-current loss $P_e$ at the original frequency $f_1$.",
                "If frequency changes to $f_2$ at the **same** $B_{\\max}$, scale $P_h$ by $(f_2 / f_1)$ and scale $P_e$ by $(f_2 / f_1)^2$.",
                "Add the two new losses together to get total $P_{\\text{core}}$."
              ],
              "variations": [
                "**Separating $P_h$ and $P_e$ from two tests:** Write $P_{\\text{core}} = k_h f + k_e f^2$, divide by $f$ to get $P/f = k_h + k_e f$, and solve two linear equations for $k_h$ and $k_e$.",
                "**Cutting eddy-current loss:** Slicing the core into thin insulated sheets (**laminations** of thickness $t$) slashes $P_e \\propto t^2$ (half the thickness cuts $P_e$ to $1/4$!)."
              ],
              "example": "At $60\\text{ Hz}$, a transformer has $P_h = 120\\text{ W}$ and $P_e = 45\\text{ W}$ (total $P_{\\text{core}} = 165\\text{ W}$). At $30\\text{ Hz}$ with the same $B_{\\max}$: $P_h' = 120(30/60) = 60\\text{ W}$ and $P_e' = 45(30/60)^2 = 11.25\\text{ W}$, so $P_{\\text{core}}' = 71.25\\text{ W}$."
            },
            {
              "label": "Steinmetz Hysteresis Loss (SI & CGS erg/s to Watts)",
              "eq": "\\begin{aligned}P_h &= \\eta \\, f \\, B_{\\max}^{1.6} \\, V \\;\\;(\\text{SI: Watts}) \\\\P_{h,\\text{W}} &= 10^{-7} \\eta \\, f \\, B_{\\text{G}}^{1.6} \\, V_{\\text{cm}^3} \\;\\;(\\text{CGS to Watts})\\end{aligned}",
              "vars": [
                [
                  "$P_h, P_{h,\\text{W}}$",
                  "hysteresis power loss in Watts (W)"
                ],
                [
                  "$\\eta$",
                  "Steinmetz hysteresis constant (depends on the grade of silicon steel)"
                ],
                [
                  "$f$",
                  "AC supply frequency (Hz)"
                ],
                [
                  "$B_{\\max}, B_{\\text{G}}$",
                  "peak magnetic flux density (Tesla in SI; **Gauss** in CGS)"
                ],
                [
                  "$V, V_{\\text{cm}^3}$",
                  "total iron core volume ($\\text{m}^3$ in SI; $\\text{cm}^3$ in CGS)"
                ]
              ],
              "steps": [
                "Check which unit system the problem gives: SI (Tesla, $\\text{m}^3$) OR CGS (Gauss, $\\text{cm}^3$).",
                "Raise $B_{\\max}$ to the $1.6$ power first, then multiply by $\\eta$, $f$, and core volume $V$.",
                "If inputs were in **CGS** (Gauss and $\\text{cm}^3$), your raw answer is in **ergs/second**—multiply by **$10^{-7}$** to convert to **Watts**!"
              ],
              "variations": [
                "**Finding volume from mass & density:** If core mass $m$ (g or kg) and iron density $\\rho$ (e.g., $7.8\\text{ g/cm}^3$) are given, compute $V = m / \\rho$ first.",
                "**Ratio comparison (no $\\eta$ or $V$ needed):** $P_{h2} / P_{h1} = (f_2 / f_1)(B_2 / B_1)^{1.6}$—works in either SI or CGS!"
              ],
              "example": "A silicon-steel core has $\\eta = 0.002$, $f = 60\\text{ Hz}$, $B_{\\max} = 10{,}000\\text{ G}$, and $V = 2{,}000\\text{ cm}^3$: $P_h = 0.002 \\times 60 \\times (10{,}000)^{1.6} \\times 2{,}000 \\approx 6.029\\times 10^8\\text{ erg/s}$. Multiply by $10^{-7}$ to get $60.29\\text{ W}$!",
              "trap": "CGS Steinmetz ($B$ in Gauss, $V$ in $\\text{cm}^3$) gives **ergs/second**—forgetting $\\times 10^{-7}$ makes your answer ten million times too big!"
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "Electromagnetism board exams love concept questions linking Maxwell's laws, transformer hardware, cable physics, and advanced math—master these 11 deep cuts to turn tricky theory items into quick points.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "11 High-Yield Electromagnetism Concepts, Hardware Rules & Exam Deep Cuts",
          "items": [
            {
              "term": "Electrostatic Shielding & Faraday Cage",
              "tag": "Electrostatics",
              "meaning": "Inside any solid or hollow metal conductor in **electrostatic equilibrium**, free electrons shift instantly until the internal electric field cancels to **exact zero ($\\mathbf{E}_{\\text{in}} = \\mathbf{0}$)**, the whole metal sits at one flat voltage (**equipotential**), and **100% of any excess net charge lives strictly on the outer surface**.",
              "application": "Coaxial cable copper braids, shielded MRI rooms, avionics boxes, and an airplane's metal fuselage all act as **Faraday cages**, routing external static fields or lightning around the outside shell so electronics and passengers inside stay protected.",
              "twist": "Two classic traps: (1) $\\mathbf{E}_{\\text{in}} = \\mathbf{0}$ does **NOT** mean $V_{\\text{in}} = 0$—the inside sits at the **same constant voltage as the outer surface** (unless grounded!). (2) Thin metal cages block static electric fields cleanly, **but** blocking steady low-frequency magnetic fields takes thick high-$\\mu_r$ ferromagnetic shielding."
            },
            {
              "term": "No Magnetic Monopoles ($\\nabla \\cdot \\mathbf{B} = 0$)",
              "tag": "Maxwell's Laws",
              "meaning": "Electric charges exist alone as single positive or negative poles ($\\nabla \\cdot \\mathbf{D} = \\rho_v$), **but** isolated single North or South magnetic poles have never been observed. Every magnetic flux line MUST form a **closed loop**—giving **Gauss's Law for Magnetism**: $\\nabla \\cdot \\mathbf{B} = 0$ (or $\\oint_S \\mathbf{B} \\cdot d\\mathbf{S} = 0$).",
              "application": "Cut a bar magnet in half and you never get an isolated North pole—you get **two smaller complete magnets**, each with both North and South poles. In every motor and transformer core, flux leaving one pole face MUST always return through a closed iron path.",
              "twist": "Any field with zero divergence ($\\nabla \\cdot \\mathbf{B} = 0$) is called **solenoidal**! Whenever a board exam asks which Maxwell equation states that magnetic monopoles do not exist (or why net magnetic flux leaving any closed surface is always zero), pick **$\\nabla \\cdot \\mathbf{B} = 0$**."
            },
            {
              "term": "Displacement Current ($\\varepsilon\\,\\partial\\mathbf{E}/\\partial t$)",
              "tag": "Maxwell's Laws",
              "meaning": "Old Ampere's law worked only for steady DC currents and failed inside a charging capacitor where no real electrons cross the insulating gap. Maxwell fixed it by adding **displacement current density** $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t = \\varepsilon\\,\\partial\\mathbf{E}/\\partial t$, proving that a **changing electric field** creates a curling magnetic field just like real moving charge does ($\\nabla \\times \\mathbf{H} = \\mathbf{J}_c + \\partial\\mathbf{D}/\\partial t$).",
              "application": "Displacement current explains **how AC signals pass across capacitors** (real conduction current flows in the wires while equal displacement current bridges the dielectric gap) AND makes **electromagnetic waves** (radio, Wi-Fi, 5G, light) possible in empty space!",
              "twist": "In empty space, displacement current involves **zero moving electrons**—it is purely a time-varying electric field. For steady **DC**, $\\partial\\mathbf{E}/\\partial t = 0$, so displacement current drops to exact zero!"
            },
            {
              "term": "Skin Effect in High-Frequency AC Conductors",
              "tag": "AC Conductors",
              "meaning": "While steady DC flows evenly across a wire's entire cross-section, **AC current crowds toward the outer skin** of a conductor because changing internal magnetic flux induces opposing eddy currents in the core. The active layer thickness (**skin depth** $\\delta = 1/\\sqrt{\\pi f \\mu \\sigma}$) shrinks as frequency $f$ rises—shrinking the usable cross-section and **raising effective AC resistance ($R_{\\text{AC}} > R_{\\text{DC}}$)**.",
              "application": "Even at `60 Hz`, aluminum's skin depth is only about `11 mm`, so high-voltage overhead lines use **ACSR** (Aluminum Conductor Steel-Reinforced—putting strong steel in the underused core and conductive aluminum outside) or hollow/bundled conductors; high-frequency switch-mode transformers use braided **Litz wire** to defeat skin effect.",
              "twist": "Skin depth scales as **$1/\\sqrt{f}$**—quadrupling frequency cuts skin depth in **half** and roughly doubles high-frequency resistance! And remember: skin effect vanishes completely for **DC** ($f = 0$)."
            },
            {
              "term": "Poynting Vector ($\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$)",
              "tag": "EM Power Flow",
              "meaning": "Named after physicist John Henry Poynting, the **Poynting vector $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$** points in the exact **direction of electromagnetic energy flow** and gives power density in **$\\text{W/m}^2$**. By the right-hand rule, EM energy always travels perpendicular to BOTH $\\mathbf{E}$ and $\\mathbf{H}$.",
              "application": "Contrary to everyday intuition, electrical energy traveling from a power plant to your home does **NOT** move inside the copper atoms like water in a hose—the conductors act as guides while the actual energy rides in the **electric and magnetic fields surrounding the wires** ($\\mathbf{E} \\times \\mathbf{H}$ pointing toward the load, with a small part entering the wire as $I^2 R$ heat).",
              "twist": "Watch cross-product order: it is ALWAYS **$\\mathbf{E} \\times \\mathbf{H}$** (reversing to $\\mathbf{H} \\times \\mathbf{E}$ flips the sign backwards!), and verify the unit: $(\\text{V/m})(\\text{A/m}) = \\text{W/m}^2$."
            },
            {
              "term": "Diamagnetic vs. Paramagnetic vs. Ferromagnetic & Curie Temperature",
              "tag": "Magnetic Materials",
              "meaning": "Materials fall into three magnetic classes: **Diamagnetic** ($\\mu_r < 1$, e.g., copper, bismuth, water) weakly **repel** magnetic fields; **Paramagnetic** ($\\mu_r > 1$ slightly, e.g., aluminum, oxygen) weakly **attract** fields; **Ferromagnetic** ($\\mu_r \\gg 1$, hundreds to thousands, e.g., iron, nickel, cobalt, silicon steel) align microscopic magnetic domains to amplify flux enormously—until heated past their **Curie temperature ($T_C$)**, where thermal agitation destroys domain alignment and turns them plain **paramagnetic**!",
              "application": "Motors and transformers use **soft ferromagnetic** silicon steel (high $\\mu_r$, low hysteresis loss), permanent-magnet motors use **hard ferromagnetic** neodymium or alnico alloys, and thermal protection keeps magnet temperatures well below $T_C$ (about `770 °C` for iron; around `310 °C` for neodymium alloys) so rotors never lose their magnetism.",
              "twist": "Quick board recall: **$\\mu_r < 1$ = diamagnetic** (weakly repelled), **$\\mu_r$ slightly $> 1$ = paramagnetic** (weakly pulled), **$\\mu_r \\gg 1$ = ferromagnetic** (strong amplification, hysteresis, and saturation—all gone above the **Curie temperature**!)."
            },
            {
              "term": "Transformer Core Losses: Silicon Steel vs. Thin Insulated Laminations",
              "tag": "Core Losses",
              "meaning": "Alternating flux heats iron cores in two separate ways requiring **two separate fixes**. **Hysteresis loss ($P_h \\propto f B_{\\max}^{1.6}$)** comes from flipping magnetic domains back and forth—reduced by using **silicon steel** (`3–4%` silicon narrows the $B$–$H$ loop and raises resistivity). **Eddy-current loss ($P_e \\propto f^2 B_{\\max}^2 t^2$)** comes from induced swirling currents inside solid iron—reduced by stacking **thin insulated laminations** of thickness $t$ parallel to the flux.",
              "application": "Power-transformer cores use varnished silicon-steel sheets only `0.23–0.35 mm` thick—halving lamination thickness $t$ slashes eddy-current heat loss to **$1/4$** ($t^2$ scaling)! Above several kilohertz (phone chargers, inverters), engineers switch to non-conducting **ferrite** ceramic cores instead.",
              "twist": "NEVER mix up which hardware fix targets which loss: **Silicon steel $\\to$ cuts Hysteresis loss**; **Thin insulated laminations $\\to$ cuts Eddy-current loss**! Also remember the frequency split: $P_h \\propto f$ while $P_e \\propto f^2$."
            },
            {
              "term": "Permittivity ($\\varepsilon_r$) vs. Dielectric Breakdown Strength ($\\text{kV/mm}$)",
              "tag": "Dielectrics",
              "meaning": "These two insulator ratings measure totally different things: **Relative permittivity ($\\varepsilon_r$, dielectric constant)** tells how strongly an insulator boosts charge storage ($C = \\varepsilon_0 \\varepsilon_r A/d$), while **dielectric breakdown strength ($E_{\\text{br}}$, in $\\text{kV/mm}$ or $\\text{MV/m}$)** is the **maximum electric field** the material can survive before an electric spark (arc) punches straight through it!",
              "application": "Pure water has huge permittivity ($\\varepsilon_r \\approx 80$) yet makes a poor high-voltage insulator, whereas transformer mineral oil ($\\varepsilon_r \\approx 2.2$), mica, and XLPE cable insulation excel because of their high **dielectric strength** (`15–100 kV/mm`). Dry air breaks down around **$3\\text{ kV/mm}$**, causing corona glow around high-voltage lines.",
              "twist": "A high $\\varepsilon_r$ does **NOT** mean high breakdown voltage! Safe peak voltage across a flat insulator of thickness $d$ is **$V_{\\max} = E_{\\text{br}} \\cdot d$**—$\\varepsilon_r$ boosts capacitance $C$, while $E_{\\text{br}}$ sets the spark-over ceiling."
            },
            {
              "term": "Electrostatic & Magnetic Boundary Conditions",
              "tag": "Field Boundaries",
              "meaning": "When fields cross an interface between two media, four exact continuity laws apply: for electric fields, **tangential $E$ is continuous** ($E_{t1} = E_{t2}$) while **normal $D$ jumps by free surface charge** ($D_{n1} - D_{n2} = \\rho_s$, continuous if $\\rho_s = 0$); for magnetic fields, **normal $B$ is continuous** ($B_{n1} = B_{n2}$) while **tangential $H$ jumps by surface current $K$** ($H_{t1} - H_{t2} = K$, continuous if $K = 0$).",
              "application": "Across a steel-core-to-air-gap face in an inductor or motor, normal $B$ stays continuous ($B_{\\text{gap}} = B_{\\text{core}}$), forcing $H_{\\text{gap}} = B/\\mu_0$ to jump **thousands of times higher** than $H_{\\text{core}} = B/(\\mu_0 \\mu_r)$—which is why almost all stored magnetic energy lives inside the tiny air gap!",
              "twist": "Memorize the source-free quartet **$E_t, D_n, B_n, H_t$** (continuous when $\\rho_s = 0$ and $K = 0$). Watch the cable-void trap: normal **$E$** is NOT continuous across dielectrics ($E_{n2} = (\\varepsilon_{r1}/\\varepsilon_{r2})E_{n1}$), so electric stress spikes dangerously inside tiny air bubbles ($\\varepsilon_r = 1$) trapped in solid insulation!"
            },
            {
              "term": "Conformal Mapping & Cauchy–Riemann Analytic Condition",
              "tag": "DE / Adv Math",
              "meaning": "A complex function $w(z) = u(x, y) + j v(x, y)$ that is **analytic** (complex-differentiable) obeys the **Cauchy–Riemann equations** ($\\partial u/\\partial x = \\partial v/\\partial y$ and $\\partial u/\\partial y = -\\partial v/\\partial x$). Differentiating once more proves BOTH $u(x, y)$ and $v(x, y)$ **automatically solve 2D Laplace's equation** ($\\nabla^2 u = 0$, $\\nabla^2 v = 0$), and their level curves meet at exact **$90^\\circ$ angles** (**conformal / angle-preserving**).",
              "application": "Featured in the **DE / Adv Math Weekly Exam (Q43)**: engineers map tricky 2D high-voltage shapes (like eccentric coaxial cables, microstrip edges, or motor stator slots) conformally onto simple parallel plates—instantly obtaining perpendicular **equipotential contours** ($u = \\text{const}$) and **electric flux lines** ($v = \\text{const}$).",
              "twist": "Whenever an exam links **analytic functions** or **Cauchy–Riemann equations** to electrostatics, the key punchline is that $u$ and $v$ are **harmonic conjugates** automatically satisfying **2D Laplace's equation** ($\\nabla^2 V = 0$) with mutually orthogonal field and voltage lines!"
            },
            {
              "term": "Bessel Function Roots in Cylindrical Waveguides",
              "tag": "DE / Adv Math",
              "meaning": "Solving Maxwell's wave equation inside a **round cylindrical metal waveguide** leads to **Bessel's differential equation**, whose finite-at-center solutions are **Bessel functions of the first kind, $J_n(x)$** (decaying radial ripples, analogous to vibrations on a circular drumhead). Because tangential electric field must vanish on the metal wall ($\\rho = a$), allowed propagation modes occur ONLY at the **roots (zeros)** where $J_n(x) = 0$ (TM modes) or $J_n'(x) = 0$ (TE modes).",
              "application": "Featured in the **DE / Adv Math Weekly Exam (Q47)**: radar feeds, satellite dishes, and circular microwave waveguides use exact tabulated roots—such as the first zero $x_{01} \\approx 2.405$ of $J_0(x) = 0$ ($\\text{TM}_{01}$) and $x'_{11} \\approx 1.841$ of $J_1'(x) = 0$ (dominant $\\text{TE}_{11}$)—to design exact **cutoff frequencies** below which waves cannot travel.",
              "twist": "Direct math fact from **Q47**: for real order $n \\ge 0$, $J_n(x) = 0$ has **infinitely many strictly real positive roots** (never finite and never complex)—each root corresponds to a higher-order radial waveguide cutoff mode!"
            }
          ]
        }
      ]
    }
  ]
});
