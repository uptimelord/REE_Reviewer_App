window.REE_STUDY_GUIDES = window.REE_STUDY_GUIDES || [];
window.REE_STUDY_GUIDES.push({
  "id": "ee-01",
  "subject": "EE Professional Subjects",
  "code": "EE 01",
  "title": "Engineering Electromagnetism 1",
  "subtitle": "3D coordinate systems, vector operators, electrostatics, dielectrics, capacitors, magnetic fields, SI and CGS magnetic circuits, and core losses.",
  "examTag": "EE Professional Reference",
  "readMinutes": 30,
  "practiceHash": "#/EE%20Professional%20Subjects/Engineering%20Electromagnetism%201",
  "intro": "Electromagnetism explains how capacitors, cables, motors, and transformers store energy and create mechanical force. Each page starts with a focused problem—from field calculations to single-variable physical changes—followed by a step-by-step walkthrough, the governing formula, and common mistakes to avoid.",
  "sections": [
    {
      "id": "emag-coords-vectors",
      "heading": "1. Three Coordinate Systems & Vector Calculus Made Visual",
      "lead": "Instead of forcing round cables and spherical tanks into square boxes, engineers pick the three-dimensional (3D) coordinate system that matches the shape of the hardware.",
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
              "**Cartesian** (flat plates, rectangular boxes)",
              "$(x, y, z)$",
              "$dx\\,\\hat{a}_x + dy\\,\\hat{a}_y + dz\\,\\hat{a}_z$",
              "$dx\\,dy\\,dz$"
            ],
            [
              "**Cylindrical** (round wires, coaxial cables)",
              "$(\\rho, \\phi, z)$",
              "$d\\rho\\,\\hat{a}_\\rho + \\rho\\,d\\phi\\,\\hat{a}_\\phi + dz\\,\\hat{a}_z$",
              "$\\rho\\,d\\rho\\,d\\phi\\,dz$"
            ],
            [
              "**Spherical** (point charges, spherical shells)",
              "$(r, \\theta, \\phi)$",
              "$dr\\,\\hat{a}_r + r\\,d\\theta\\,\\hat{a}_\\theta + r\\sin\\theta\\,d\\phi\\,\\hat{a}_\\phi$",
              "$r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$"
            ]
          ],
          "vars": [
            [
              "$\\hat{a}_x, \\hat{a}_\\rho, \\hat{a}_r, \\dots$",
              "unit direction vectors (length $1$) pointing along each coordinate axis"
            ],
            [
              "$\\rho, \\phi, z$",
              "cylindrical coordinates: radial distance from the center axis ($\\rho$), angle around the circle ($\\phi$), and height along the axis ($z$)"
            ],
            [
              "$r, \\theta, \\phi$",
              "spherical coordinates: straight-line distance from the origin ($r$), tilt angle down from the top pole ($\\theta$), and spin angle around the equator ($\\phi$)"
            ]
          ],
          "note": "Always match your coordinate system to the physical symmetry of the object: use Cartesian for flat plates, Cylindrical for round wires and cables, and Spherical for point charges and balls.",
          "problem": "You need to integrate a field around a round coaxial cable and then around a spherical metal tank. Which coordinate system fits each geometry, and what is the differential volume element $dv$ for both?",
          "answer": "**Cylindrical** $(\\rho, \\phi, z)$ with $dv = \\rho\\,d\\rho\\,d\\phi\\,dz$ for the coaxial cable; **Spherical** $(r, \\theta, \\phi)$ with $dv = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$ for the spherical tank.",
          "walkthrough": "The goal is to pick coordinates whose surfaces match the boundaries of the hardware so your integration limits stay simple constants.\nFor the round coaxial cable, every surface sits at a fixed radial distance $\\rho$ from the center axis along length $z$, so **cylindrical coordinates** $(\\rho, \\phi, z)$ fit naturally. A tiny cylindrical volume box has side lengths $d\\rho$, arc length $\\rho\\,d\\phi$, and height $dz$, multiplying to give $dv = \\rho\\,d\\rho\\,d\\phi\\,dz$.\nFor the spherical metal tank, the wall sits at a fixed distance $r$ from the center point, so **spherical coordinates** $(r, \\theta, \\phi)$ fit naturally. Its tiny volume box has side lengths $dr$, polar arc $r\\,d\\theta$, and equatorial arc $r\\sin\\theta\\,d\\phi$, multiplying to give $dv = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$."
        },
        {
          "type": "concept",
          "title": "The Four Vector Operators (Gradient, Divergence, Curl & Laplacian)",
          "body": "The upside-down triangle $\\nabla$ (called the 'del' operator) is a compact tool for measuring how a field changes in three dimensions. As an everyday analogy—not a literal physical mechanism—you can picture a hilly landscape or flowing water to build intuition for what each operator measures: gradient finds the steepest uphill slope, divergence measures outward spreading, curl measures swirling rotation, and the Laplacian measures overall curvature.",
          "formulas": [
            {
              "label": "Gradient (Steepest Uphill Arrow)",
              "eq": "\\nabla V = \\frac{\\partial V}{\\partial x}\\hat{a}_x + \\frac{\\partial V}{\\partial y}\\hat{a}_y + \\frac{\\partial V}{\\partial z}\\hat{a}_z",
              "vars": [
                [
                  "$\\nabla V$",
                  "gradient vector pointing in the direction where $V$ increases fastest (in volts per meter, $\\text{V/m}$, when $V$ is electric voltage)"
                ],
                [
                  "$V$",
                  "scalar field (a plain-number map across space), such as electric potential in volts ($\\text{V}$)"
                ],
                [
                  "$\\frac{\\partial V}{\\partial x}, \\frac{\\partial V}{\\partial y}, \\frac{\\partial V}{\\partial z}$",
                  "partial derivatives: the slope along one axis while holding the other two coordinates constant"
                ],
                [
                  "$\\hat{a}_x, \\hat{a}_y, \\hat{a}_z$",
                  "unit direction vectors along the $x$-, $y$-, and $z$-axes"
                ]
              ],
              "steps": [
                "Differentiate $V$ with respect to $x$, treating $y$ and $z$ as fixed constants, to get the $\\hat{a}_x$ component.",
                "Repeat the same process with respect to $y$ (holding $x$ and $z$ constant) and with respect to $z$ (holding $x$ and $y$ constant).",
                "Substitute the given coordinates $(x, y, z)$ into all three components to write the final gradient vector."
              ],
              "variations": [
                "**Steepest rate of increase (magnitude):** Compute the vector length using $|\\nabla V| = \\sqrt{V_x^2 + V_y^2 + V_z^2}$.",
                "**Finding electric field from voltage:** Put a minus sign in front of the gradient, $\\mathbf{E} = -\\nabla V$, because the electric field points downhill toward lower voltage.",
                "**Directional derivative along a unit vector $\\hat{u}$:** Take the dot product $\\nabla V \\cdot \\hat{u}$ to find the slope in that specific direction."
              ],
              "example": "Given $V(x,y,z) = 3x^2 + 4y - 2z\\text{ V}$ at the point $(1, 2, 0)$: first take partial derivatives to get $\\partial V/\\partial x = 6x$, $\\partial V/\\partial y = 4$, and $\\partial V/\\partial z = -2$. Plugging in $x = 1$ yields $\\nabla V = 6\\hat{a}_x + 4\\hat{a}_y - 2\\hat{a}_z\\text{ V/m}$. Its magnitude is $\\sqrt{6^2 + 4^2 + (-2)^2} = \\sqrt{36 + 16 + 4} = \\sqrt{56} \\approx 7.48\\text{ V/m}$.",
              "problem": "An electrostatic region has potential $V(x,y,z) = 3x^2 + 4y - 2z\\text{ V}$. Find the gradient $\\nabla V$ and its magnitude at the point $(1, 2, 0)$.",
              "answer": "$\\nabla V = 6\\hat{a}_x + 4\\hat{a}_y - 2\\hat{a}_z\\text{ V/m}$; $|\\nabla V| \\approx 7.48\\text{ V/m}$.",
              "walkthrough": "We are given the scalar potential $V(x,y,z) = 3x^2 + 4y - 2z\\text{ V}$ and asked for its gradient at $(x, y, z) = (1, 2, 0)$. The Cartesian gradient formula applies directly because $V$ is written in $(x, y, z)$ coordinates.\nFirst, compute each partial derivative by differentiating with respect to one variable while holding the other two constant: $\\frac{\\partial V}{\\partial x} = 6x$, $\\frac{\\partial V}{\\partial y} = 4$, and $\\frac{\\partial V}{\\partial z} = -2$.\nNext, evaluate at $(1, 2, 0)$ by substituting $x = 1$: the $x$-component becomes $6(1) = 6\\text{ V/m}$, while the $y$- and $z$-components remain $4\\text{ V/m}$ and $-2\\text{ V/m}$. That gives the gradient vector $\\nabla V = 6\\hat{a}_x + 4\\hat{a}_y - 2\\hat{a}_z\\text{ V/m}$.\nFinally, find the magnitude by squaring and summing the three components: $|\\nabla V| = \\sqrt{6^2 + 4^2 + (-2)^2} = \\sqrt{36 + 16 + 4} = \\sqrt{56} \\approx 7.48\\text{ V/m}$."
            },
            {
              "label": "Divergence (Net Outward Spread)",
              "eq": "\\nabla \\cdot \\mathbf{A} = \\frac{\\partial A_x}{\\partial x} + \\frac{\\partial A_y}{\\partial y} + \\frac{\\partial A_z}{\\partial z}",
              "vars": [
                [
                  "$\\nabla \\cdot \\mathbf{A}$",
                  "divergence: a plain number (scalar) measuring the net outward spread of a vector field per unit volume at a point"
                ],
                [
                  "$\\mathbf{A}$",
                  "any three-dimensional vector field with components $(A_x, A_y, A_z)$"
                ],
                [
                  "$\\frac{\\partial A_x}{\\partial x}, \\frac{\\partial A_y}{\\partial y}, \\frac{\\partial A_z}{\\partial z}$",
                  "rates at which each vector component grows along its own matching coordinate axis"
                ]
              ],
              "steps": [
                "Read off the three scalar components $A_x$, $A_y$, and $A_z$ from the vector field $\\mathbf{A}$.",
                "Differentiate $A_x$ with respect to $x$, $A_y$ with respect to $y$, and $A_z$ with respect to $z$.",
                "Add the three resulting numbers together—dropping all unit vectors $\\hat{a}_x, \\hat{a}_y, \\hat{a}_z$—and substitute the given point $(x, y, z)$."
              ],
              "variations": [
                "**Solenoidal field check:** When $\\nabla \\cdot \\mathbf{A} = 0$, the field has zero net outward spread and forms closed loops only. Magnetic flux density always obeys $\\nabla \\cdot \\mathbf{B} = 0$ because isolated single magnetic poles do not exist.",
                "**Finding electric charge density:** Taking the divergence of electric flux density $\\mathbf{D}$ gives the local volume free charge density, $\\nabla \\cdot \\mathbf{D} = \\rho_v$."
              ],
              "example": "Given $\\mathbf{A} = 2x^2\\hat{a}_x + 3y\\hat{a}_y - z\\hat{a}_z$ at $(1, 0, 0)$: differentiate each component along its own axis to get $\\partial(2x^2)/\\partial x = 4x$, $\\partial(3y)/\\partial y = 3$, and $\\partial(-z)/\\partial z = -1$. Summing gives $4x + 3 - 1 = 4x + 2$. Evaluating at $x = 1$ produces $4(1) + 2 = 6$, a positive scalar indicating outward spread.",
              "trap": "Divergence always produces a plain number (a scalar), never a vector with $\\hat{a}_x$, $\\hat{a}_y$, or $\\hat{a}_z$.",
              "problem": "Compute the divergence $\\nabla \\cdot \\mathbf{A}$ of $\\mathbf{A} = 2x^2\\hat{a}_x + 3y\\hat{a}_y - z\\hat{a}_z$ at $(1, 0, 0)$, and state whether the result is a scalar or a vector.",
              "answer": "**$6$** (a plain scalar, indicating net outward spread from that point).",
              "walkthrough": "We are given the Cartesian vector field $\\mathbf{A} = 2x^2\\hat{a}_x + 3y\\hat{a}_y - z\\hat{a}_z$, so its three components are $A_x = 2x^2$, $A_y = 3y$, and $A_z = -z$.\nApply the Cartesian divergence formula by differentiating each component with respect to its matching coordinate: $\\frac{\\partial A_x}{\\partial x} = \\frac{\\partial}{\\partial x}(2x^2) = 4x$, $\\frac{\\partial A_y}{\\partial y} = \\frac{\\partial}{\\partial y}(3y) = 3$, and $\\frac{\\partial A_z}{\\partial z} = \\frac{\\partial}{\\partial z}(-z) = -1$.\nAdd the three derivatives together: $\\nabla \\cdot \\mathbf{A} = 4x + 3 - 1 = 4x + 2$. Substituting $x = 1$ at the point $(1, 0, 0)$ gives $4(1) + 2 = 6$. Because divergence is a dot product, the answer is always a **scalar** (no unit vectors remain)."
            },
            {
              "label": "Curl (Swirl / Rotation of a Field)",
              "eq": "\\nabla\\times\\mathbf{A}=\\begin{vmatrix}\\hat{a}_x&\\hat{a}_y&\\hat{a}_z\\\\\\partial_x&\\partial_y&\\partial_z\\\\A_x&A_y&A_z\\end{vmatrix}",
              "vars": [
                [
                  "$\\nabla \\times \\mathbf{A}$",
                  "curl vector pointing along the spin axis of the field's circulation according to the right-hand rule"
                ],
                [
                  "$\\partial_x, \\partial_y, \\partial_z$",
                  "compact notation for the partial derivative operators $\\partial/\\partial x$, $\\partial/\\partial y$, and $\\partial/\\partial z$"
                ],
                [
                  "$A_x, A_y, A_z$",
                  "the $x$-, $y$-, and $z$-components of vector field $\\mathbf{A}$"
                ]
              ],
              "steps": [
                "Set up the $3\\times 3$ determinant with unit vectors on row 1, partial derivatives $\\partial_x, \\partial_y, \\partial_z$ on row 2, and components $A_x, A_y, A_z$ on row 3.",
                "Expand along the top row, remembering the minus sign on the middle term: $(\\partial_y A_z - \\partial_z A_y)\\hat{a}_x - (\\partial_x A_z - \\partial_z A_x)\\hat{a}_y + (\\partial_x A_y - \\partial_y A_x)\\hat{a}_z$.",
                "Evaluate each derivative and substitute the given point $(x, y, z)$ to obtain the curl vector."
              ],
              "variations": [
                "**Conservative (irrotational) field check:** If $\\nabla \\times \\mathbf{A} = \\mathbf{0}$ everywhere, the field has no swirl. Every static electric field obeys $\\nabla \\times \\mathbf{E} = \\mathbf{0}$, which guarantees that the net voltage around any closed loop is zero.",
                "**Finding current density in magnetostatics:** Maxwell's equation $\\nabla \\times \\mathbf{H} = \\mathbf{J}$ links the curl of magnetic field intensity $\\mathbf{H}$ directly to electric current density $\\mathbf{J}$ in amperes per square meter ($\\text{A/m}^2$)."
              ],
              "example": "Given $\\mathbf{A} = -y\\hat{a}_x + x\\hat{a}_y$ (so $A_x = -y$, $A_y = x$, and $A_z = 0$): the $\\hat{a}_x$ and $\\hat{a}_y$ components are zero because $A_z = 0$ and nothing depends on $z$. The $\\hat{a}_z$ component is $(\\partial(x)/\\partial x - \\partial(-y)/\\partial y)\\hat{a}_z = (1 - (-1))\\hat{a}_z = 2\\hat{a}_z$.",
              "trap": "Never forget the minus sign in front of the middle $\\hat{a}_y$ cofactor when expanding the $3\\times 3$ determinant.",
              "problem": "Evaluate the curl $\\nabla \\times \\mathbf{A}$ of the vector field $\\mathbf{A} = -y\\hat{a}_x + x\\hat{a}_y$ (with $A_z = 0$), and determine whether this field can represent a static electric field.",
              "answer": "$\\nabla \\times \\mathbf{A} = 2\\hat{a}_z$; **no**, a static electric field must be irrotational ($\\nabla \\times \\mathbf{E} = \\mathbf{0}$).",
              "walkthrough": "Here the vector field components are $A_x = -y$, $A_y = x$, and $A_z = 0$. To test whether this field swirls—and whether it can be a static electric field—we expand the Cartesian curl determinant component by component.\nFor the $\\hat{a}_x$ component: $\\frac{\\partial A_z}{\\partial y} - \\frac{\\partial A_y}{\\partial z} = 0 - 0 = 0$. For the $\\hat{a}_y$ component: $-\\left(\\frac{\\partial A_z}{\\partial x} - \\frac{\\partial A_x}{\\partial z}\\right) = -(0 - 0) = 0$. Both vanish because $A_z = 0$ and neither $A_x$ nor $A_y$ depends on $z$.\nFor the $\\hat{a}_z$ component: $\\frac{\\partial A_y}{\\partial x} - \\frac{\\partial A_x}{\\partial y} = \\frac{\\partial}{\\partial x}(x) - \\frac{\\partial}{\\partial y}(-y) = 1 - (-1) = 2$. Therefore, $\\nabla \\times \\mathbf{A} = 2\\hat{a}_z$.\nBecause every static electric field must satisfy $\\nabla \\times \\mathbf{E} = \\mathbf{0}$, and here $2\\hat{a}_z \\neq \\mathbf{0}$, this swirling field **cannot** represent a static electric field."
            },
            {
              "label": "Laplacian, Poisson's & Laplace's Equations",
              "eq": "\\begin{aligned}\\nabla^2 V &= \\partial_x^2 V + \\partial_y^2 V + \\partial_z^2 V \\\\\\nabla^2 V &= -\\frac{\\rho_v}{\\varepsilon} \\;\\text{(Poisson)}, \\quad \\nabla^2 V = 0 \\;\\text{(Laplace)}\\end{aligned}",
              "vars": [
                [
                  "$\\nabla^2 V$",
                  "Laplacian of $V$ (defined as the divergence of the gradient, $\\nabla \\cdot (\\nabla V)$), measuring how sharply the voltage curves in space ($\\text{V/m}^2$)"
                ],
                [
                  "$\\partial_x^2 V, \\partial_y^2 V, \\partial_z^2 V$",
                  "second partial derivatives $\\frac{\\partial^2 V}{\\partial x^2}$, $\\frac{\\partial^2 V}{\\partial y^2}$, and $\\frac{\\partial^2 V}{\\partial z^2}$"
                ],
                [
                  "$\\rho_v$",
                  "volume free charge density at that point in coulombs per cubic meter ($\\text{C/m}^3$)"
                ],
                [
                  "$\\varepsilon$",
                  "total permittivity of the medium, $\\varepsilon = \\varepsilon_0 \\varepsilon_r$, in farads per meter ($\\text{F/m}$)"
                ]
              ],
              "steps": [
                "Compute the second partial derivative of $V$ separately with respect to $x$, $y$, and $z$.",
                "Add all three second derivatives together to obtain the scalar Laplacian $\\nabla^2 V$.",
                "Use Poisson's equation $\\nabla^2 V = -\\rho_v / \\varepsilon$ to find charge density, or check whether $\\nabla^2 V = 0$ (which satisfies Laplace's equation in a charge-free region)."
              ],
              "variations": [
                "**Testing Laplace's equation:** Substitute a proposed potential function $V(x, y, z)$ into $\\nabla^2 V$. If the three second derivatives cancel to $0$, the region contains zero free charge.",
                "**Solving directly for charge density $\\rho_v$:** Rearrange Poisson's equation to $\\rho_v = -\\varepsilon \\nabla^2 V$, keeping the leading minus sign."
              ],
              "example": "Given $V(x) = 10x^2\\text{ V}$ in empty space ($\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$): the first derivative is $dV/dx = 20x$, and the second derivative is $d^2V/dx^2 = 20\\text{ V/m}^2$. Since $V$ does not depend on $y$ or $z$, $\\nabla^2 V = 20\\text{ V/m}^2$. Rearranging Poisson's equation gives $\\rho_v = -\\varepsilon_0 \\nabla^2 V = -(8.854\\times 10^{-12})(20) = -1.771\\times 10^{-10}\\text{ C/m}^3 = -177.1\\text{ pC/m}^3$.",
              "trap": "Laplace's equation ($\\nabla^2 V = 0$) is simply the special case of Poisson's equation where $\\rho_v = 0$. Always keep the minus sign in $\\rho_v = -\\varepsilon \\nabla^2 V$.",
              "problem": "In empty space ($\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$), potential varies as $V(x) = 10x^2\\text{ V}$. Compute $\\nabla^2 V$ and use Poisson's equation to find the volume free charge density $\\rho_v$.",
              "answer": "$\\nabla^2 V = 20\\text{ V/m}^2$; $\\rho_v \\approx -177.1\\text{ pC/m}^3$.",
              "walkthrough": "We are given $V(x) = 10x^2\\text{ V}$ in free space with permittivity $\\varepsilon = \\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$. Because we want the charge density from a known potential, we first compute the Laplacian $\\nabla^2 V$ and then apply Poisson's equation.\nDifferentiate $V(x) = 10x^2$ twice with respect to $x$: the first derivative is $\\frac{\\partial V}{\\partial x} = 20x$, and the second derivative is $\\frac{\\partial^2 V}{\\partial x^2} = 20\\text{ V/m}^2$. Since $V$ has no $y$ or $z$ terms, both $\\frac{\\partial^2 V}{\\partial y^2}$ and $\\frac{\\partial^2 V}{\\partial z^2}$ are $0$, leaving $\\nabla^2 V = 20\\text{ V/m}^2$.\nNow rearrange Poisson's equation $\\nabla^2 V = -\\rho_v/\\varepsilon_0$ to solve for $\\rho_v$: $\\rho_v = -\\varepsilon_0 \\nabla^2 V = -(8.854\\times 10^{-12}\\text{ F/m})(20\\text{ V/m}^2) = -1.7708\\times 10^{-10}\\text{ C/m}^3$. Converting to picocoulombs ($1\\text{ pC} = 10^{-12}\\text{ C}$) gives $\\rho_v \\approx -177.1\\text{ pC/m}^3$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "The Two Big Integral Theorems (Divergence & Stokes's)",
          "body": "These two vector calculus theorems let you replace a tedious multi-face surface integral or closed-loop integral with a much simpler volume or flat-area integral.",
          "formulas": [
            {
              "label": "Divergence (Gauss's) Theorem",
              "eq": "\\oint_S \\mathbf{A}\\cdot d\\mathbf{S} = \\int_V (\\nabla \\cdot \\mathbf{A})\\,dv",
              "vars": [
                [
                  "$\\oint_S$",
                  "surface integral over a completely **closed surface** $S$ (such as a sealed box or sphere)"
                ],
                [
                  "$d\\mathbf{S}$",
                  "differential patch of surface area pointing straight outward from the enclosed volume ($\\text{m}^2$)"
                ],
                [
                  "$\\int_V \\dots dv$",
                  "volume integral over the three-dimensional region $V$ trapped inside surface $S$ ($\\text{m}^3$)"
                ],
                [
                  "$\\nabla \\cdot \\mathbf{A}$",
                  "scalar divergence of vector field $\\mathbf{A}$"
                ]
              ],
              "steps": [
                "Verify that the boundary surface $S$ is completely closed with no open holes.",
                "Calculate the scalar divergence $\\nabla \\cdot \\mathbf{A}$ everywhere inside the enclosed volume.",
                "Integrate $\\nabla \\cdot \\mathbf{A}$ over volume $V$. Whenever $\\nabla \\cdot \\mathbf{A}$ is a constant number, simply multiply that constant by the total volume $V$."
              ],
              "variations": [
                "**Constant divergence shortcut:** When $\\nabla \\cdot \\mathbf{A} = c$ (a constant everywhere in the region), the total outward flux simplifies immediately to $c \\times V$.",
                "**Classic theory question:** If a board question asks which theorem converts a closed-surface integral into a volume integral, the answer is always the **Divergence Theorem**."
              ],
              "example": "To find the outward flux of $\\mathbf{A} = 2x\\hat{a}_x + 3y\\hat{a}_y + 5z\\hat{a}_z$ through a $2\\text{ m}$ cube: compute the divergence $\\nabla \\cdot \\mathbf{A} = 2 + 3 + 5 = 10$ (constant everywhere) and the cube volume $V = 2^3 = 8\\text{ m}^3$. Multiplying gives total outward flux $= 10 \\times 8 = 80$.",
              "trap": "The Divergence Theorem applies strictly to a **closed** three-dimensional surface; never apply it to a flat, open sheet.",
              "problem": "Find the total outward flux of $\\mathbf{A} = 2x\\hat{a}_x + 3y\\hat{a}_y + 5z\\hat{a}_z$ through the closed surface of a $2\\text{ m}$ cube without integrating all six faces separately.",
              "answer": "**$80$**.",
              "walkthrough": "Because a $2\\text{ m}$ cube is a completely closed surface, the Divergence Theorem lets us replace six separate face integrals with a single volume integral of $\\nabla \\cdot \\mathbf{A}$.\nFirst, calculate the divergence of $\\mathbf{A} = 2x\\hat{a}_x + 3y\\hat{a}_y + 5z\\hat{a}_z$: $\\nabla \\cdot \\mathbf{A} = \\frac{\\partial(2x)}{\\partial x} + \\frac{\\partial(3y)}{\\partial y} + \\frac{\\partial(5z)}{\\partial z} = 2 + 3 + 5 = 10$.\nNext, calculate the volume of the cube: $V = (2\\text{ m})^3 = 8\\text{ m}^3$.\nBecause the divergence equals the constant value $10$ at every point inside the cube, pull $10$ out of the integral: $\\oint_S \\mathbf{A} \\cdot d\\mathbf{S} = \\int_V 10\\,dv = 10 \\times 8 = 80$."
            },
            {
              "label": "Stokes's Theorem",
              "eq": "\\oint_L \\mathbf{A}\\cdot d\\mathbf{l} = \\int_S (\\nabla \\times \\mathbf{A})\\cdot d\\mathbf{S}",
              "vars": [
                [
                  "$\\oint_L$",
                  "line integral around a **closed loop** $L$ (such as a wire ring or rectangular boundary)"
                ],
                [
                  "$d\\mathbf{l}$",
                  "differential step vector tracing along loop $L$ in meters ($\\text{m}$)"
                ],
                [
                  "$\\int_S$",
                  "surface integral over any **open surface** $S$ bounded by loop $L$ (like a soap film stretched across a wire rim)"
                ],
                [
                  "$\\nabla \\times \\mathbf{A}$",
                  "curl vector of field $\\mathbf{A}$"
                ]
              ],
              "steps": [
                "Choose the simplest flat open surface $S$ enclosed by the closed loop $L$.",
                "Find the curl $\\nabla \\times \\mathbf{A}$ and curl your right-hand fingers along the loop direction so your thumb points along the positive surface normal $d\\mathbf{S}$.",
                "Take the dot product $(\\nabla \\times \\mathbf{A}) \\cdot d\\mathbf{S}$ and integrate over the area of surface $S$."
              ],
              "variations": [
                "**Constant curl shortcut:** If the normal component $(\\nabla \\times \\mathbf{A}) \\cdot \\hat{n}$ is constant across a flat loop of area $A$, the closed-loop circulation equals that normal component multiplied by $A$.",
                "**Classic theory question:** If an exam asks which theorem converts a closed-loop line integral into an open-surface integral, the answer is always **Stokes's Theorem**."
              ],
              "example": "A field has uniform curl $\\nabla \\times \\mathbf{A} = 4\\hat{a}_z$ passing through a flat $3\\text{ m}^2$ loop in the $xy$-plane traced counterclockwise. By the right-hand rule, counterclockwise motion in the $xy$-plane gives surface area vector $\\mathbf{S} = 3\\hat{a}_z\\text{ m}^2$, so the circulation is $(4\\hat{a}_z) \\cdot (3\\hat{a}_z) = 12$.",
              "problem": "A vector field has uniform curl $\\nabla \\times \\mathbf{A} = 4\\hat{a}_z$ passing through a flat $3\\text{ m}^2$ loop in the $xy$-plane traced counterclockwise. Find the closed-loop circulation $\\oint_L \\mathbf{A}\\cdot d\\mathbf{l}$.",
              "answer": "**$12$**.",
              "walkthrough": "We are asked for the closed-loop line integral $\\oint_L \\mathbf{A} \\cdot d\\mathbf{l}$ and are given the uniform curl $\\nabla \\times \\mathbf{A} = 4\\hat{a}_z$ over a flat loop of area $A = 3\\text{ m}^2$ in the $xy$-plane. Stokes's Theorem converts this loop integral directly into the surface integral of the curl across the enclosed flat area.\nFirst, determine the direction of the surface normal using the right-hand rule: curling your right-hand fingers counterclockwise around the loop in the $xy$-plane makes your thumb point along $+\\hat{a}_z$, so the area vector is $\\mathbf{S} = 3\\hat{a}_z\\text{ m}^2$.\nBecause the curl is constant everywhere across the flat surface, take the dot product directly: $\\oint_L \\mathbf{A} \\cdot d\\mathbf{l} = (4\\hat{a}_z) \\cdot (3\\hat{a}_z) = 4 \\times 3 = 12$."
            }
          ]
        }
      ]
    },
    {
      "id": "emag-electrostatics",
      "heading": "2. Electrostatics: Electric Fields, Gauss's Law & Conductors",
      "lead": "Stationary electric charges exert forces on each other through an electric field ($\\mathbf{E}$), defined as the electric force felt per unit positive test charge.",
      "blocks": [
        {
          "type": "concept",
          "title": "Coulomb's Law (SI & CGS Units)",
          "body": "Two point charges push apart when they share the same sign and pull together when they have opposite signs, with a force that drops off with the square of the distance ($1/r^2$). Know both the modern International System of Units (SI) form and the older centimeter-gram-second (CGS) form tested in board review problems.",
          "formulas": [
            {
              "label": "Coulomb's Law in SI Units (Newtons)",
              "eq": "F_{\\text{SI}} = \\frac{|q_1 q_2|}{4\\pi\\varepsilon_0 \\varepsilon_r r^2}",
              "vars": [
                [
                  "$F_{\\text{SI}}$",
                  "magnitude of the electric push or pull between two point charges in newtons ($\\text{N}$)"
                ],
                [
                  "$q_1, q_2$",
                  "magnitudes of the two point charges in coulombs ($\\text{C}$); one electron carries elementary charge $e = 1.602 \\times 10^{-19}\\text{ C}$"
                ],
                [
                  "$\\varepsilon_0$",
                  "permittivity of free space, $8.854 \\times 10^{-12}\\text{ F/m}$, giving Coulomb's constant $k = 1/(4\\pi\\varepsilon_0) \\approx 8.988 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$"
                ],
                [
                  "$\\varepsilon_r$",
                  "relative permittivity (also called dielectric constant): $1$ for air or vacuum, and greater than $1$ for solid or liquid insulators"
                ],
                [
                  "$r$",
                  "center-to-center distance between the two charges in meters ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Convert both charges to coulombs ($1\\,\\mu\\text{C} = 10^{-6}\\text{ C}$ and $1\\text{ nC} = 10^{-9}\\text{ C}$) and convert distance $r$ to meters.",
                "Compute the numerator $|q_1 q_2|$ and divide by $4\\pi\\varepsilon_0 \\varepsilon_r r^2$ (or multiply $|q_1 q_2| / (\\varepsilon_r r^2)$ by $k = 8.988 \\times 10^9$).",
                "State the force direction from the charge signs: like signs repel (push apart), while opposite signs attract (pull together)."
              ],
              "variations": [
                "**Changing the surrounding medium:** Immersing the charges in an insulator such as oil or glass divides the force by $\\varepsilon_r$, weakening the push or pull.",
                "**Inverse-square distance scaling:** Doubling the separation $r$ reduces the force to $1/4$; halving $r$ multiplies the force by $4$.",
                "**Solving for separation $r$:** Rearrange the formula to $r = \\sqrt{|q_1 q_2| / (4\\pi\\varepsilon_0 \\varepsilon_r F)}$."
              ],
              "example": "Two charges $q_1 = 2\\,\\mu\\text{C}$ and $q_2 = 3\\,\\mu\\text{C}$ sit $r = 0.30\\text{ m}$ apart in air ($\\varepsilon_r = 1$). The charge product is $(2\\times 10^{-6})(3\\times 10^{-6}) = 6\\times 10^{-12}\\text{ C}^2$, and the denominator is $4\\pi(8.854\\times 10^{-12})(0.09) = 1.0014\\times 10^{-11}$. Dividing gives $F = 0.599\\text{ N}$ (repulsive).",
              "trap": "Always convert centimeters or millimeters to **meters** before squaring $r$ in the denominator.",
              "problem": "Two point charges $q_1 = 2\\,\\mu\\text{C}$ and $q_2 = 3\\,\\mu\\text{C}$ sit $0.30\\text{ m}$ apart in air ($\\varepsilon_r = 1$). Find the magnitude and direction of the electric force between them, and state what happens if the gap is filled with transformer oil ($\\varepsilon_r = 2.2$).",
              "answer": "**$0.599\\text{ N}$ repulsive** in air; filling with transformer oil divides the force by $2.2$ to **$0.272\\text{ N}$**.",
              "walkthrough": "We are given two positive point charges $q_1 = 2\\,\\mu\\text{C} = 2\\times 10^{-6}\\text{ C}$ and $q_2 = 3\\,\\mu\\text{C} = 3\\times 10^{-6}\\text{ C}$ separated by $r = 0.30\\text{ m}$ in air ($\\varepsilon_r = 1$). Because all quantities are in International System of Units (SI) form, we apply SI Coulomb's Law: $F = |q_1 q_2| / (4\\pi\\varepsilon_0 \\varepsilon_r r^2)$.\nFirst, multiply the charges: $|q_1 q_2| = (2\\times 10^{-6}\\text{ C})(3\\times 10^{-6}\\text{ C}) = 6.0\\times 10^{-12}\\text{ C}^2$. Next, compute $r^2 = (0.30\\text{ m})^2 = 0.09\\text{ m}^2$ and the full denominator: $4\\pi(8.854\\times 10^{-12}\\text{ F/m})(1)(0.09\\text{ m}^2) = 1.0014\\times 10^{-11}\\text{ F}\\cdot\\text{m}$.\nDividing gives $F_{\\text{air}} = \\frac{6.0\\times 10^{-12}}{1.0014\\times 10^{-11}} \\approx 0.599\\text{ N}$. Because both charges are positive, the force is **repulsive**.\nWhen transformer oil ($\\varepsilon_r = 2.2$) fills the space, $\\varepsilon_r$ enters the denominator and divides the force by $2.2$: $F_{\\text{oil}} = \\frac{0.5992\\text{ N}}{2.2} \\approx 0.272\\text{ N}$ (still repulsive)."
            },
            {
              "label": "Coulomb's Law in CGS Units (Dynes)",
              "eq": "F_{\\text{CGS}} = \\frac{|q_1 q_2|}{\\varepsilon_r r_{\\text{cm}}^2}",
              "vars": [
                [
                  "$F_{\\text{CGS}}$",
                  "electric force in **dynes** (where $1\\text{ N} = 10^5\\text{ dynes}$)"
                ],
                [
                  "$q_1, q_2$",
                  "charges in **statcoulombs (statC)** (where $1\\text{ C} \\approx 3 \\times 10^9\\text{ statC}$)"
                ],
                [
                  "$\\varepsilon_r$",
                  "relative permittivity (dimensionless; $1$ for air or vacuum)"
                ],
                [
                  "$r_{\\text{cm}}$",
                  "center-to-center distance between the charges in **centimeters** ($\\text{cm}$)"
                ]
              ],
              "steps": [
                "Confirm that charges are expressed in statcoulombs ($\\text{statC}$) and distance is in centimeters ($\\text{cm}$); in the centimeter-gram-second (CGS) electrostatic system, the $4\\pi\\varepsilon_0$ constant equals $1$ and disappears.",
                "Evaluate $F_{\\text{CGS}} = |q_1 q_2| / (\\varepsilon_r r_{\\text{cm}}^2)$ to obtain the force directly in dynes.",
                "If newtons are requested, divide the force in dynes by $10^5$."
              ],
              "variations": [
                "**Mixed SI and CGS problem:** Either convert coulombs to statcoulombs ($\\times 3\\times 10^9$) and meters to centimeters ($\\times 100$), or convert everything to SI and use the SI equation—both paths yield the same physical force.",
                "**Solving for relative permittivity $\\varepsilon_r$:** Rearrange to $\\varepsilon_r = |q_1 q_2| / (F_{\\text{CGS}} r_{\\text{cm}}^2)$."
              ],
              "example": "For $q_1 = 20\\text{ statC}$ and $q_2 = 30\\text{ statC}$ placed $5\\text{ cm}$ apart in oil ($\\varepsilon_r = 2$): the numerator is $20 \\times 30 = 600$ and the denominator is $2 \\times 5^2 = 2 \\times 25 = 50$, giving $F = 600 / 50 = 12\\text{ dynes}$.",
              "trap": "Never substitute meters or coulombs directly into the CGS formula without converting units first.",
              "problem": "In CGS units, charges $q_1 = 20\\text{ statC}$ and $q_2 = 30\\text{ statC}$ sit $5\\text{ cm}$ apart in oil ($\\varepsilon_r = 2$). Calculate the force in dynes (and convert to Newtons).",
              "answer": "**$12\\text{ dynes}$** ($1.2 \\times 10^{-4}\\text{ N}$).",
              "walkthrough": "The problem gives charges in statcoulombs ($q_1 = 20\\text{ statC}$, $q_2 = 30\\text{ statC}$), distance in centimeters ($r_{\\text{cm}} = 5\\text{ cm}$), and oil relative permittivity $\\varepsilon_r = 2$. Because every input is already in centimeter-gram-second (CGS) units, we use $F_{\\text{CGS}} = |q_1 q_2| / (\\varepsilon_r r_{\\text{cm}}^2)$ directly with no $4\\pi\\varepsilon_0$ factor.\nFirst, compute the numerator: $|q_1 q_2| = 20 \\times 30 = 600$. Next, compute the denominator: $\\varepsilon_r r_{\\text{cm}}^2 = 2 \\times 5^2 = 2 \\times 25 = 50$.\nDividing gives $F_{\\text{CGS}} = \\frac{600}{50} = 12\\text{ dynes}$. Finally, since $1\\text{ N} = 10^5\\text{ dynes}$, divide by $10^5$ to convert to newtons: $F_{\\text{SI}} = \\frac{12}{10^5} = 1.2 \\times 10^{-4}\\text{ N}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Standard Electric Fields & Conductors in Equilibrium",
          "body": "The electric field $\\mathbf{E}$ measures the electric force a $+1\\text{ C}$ test charge would experience at a given point. Master the four standard charge geometries below along with the fundamental rule of metal conductors in electrostatic equilibrium.",
          "formulas": [
            {
              "label": "Electric Field of a Point Charge",
              "eq": "E_{\\text{pt}} = \\frac{F}{q} = \\frac{|Q|}{4\\pi\\varepsilon_0 \\varepsilon_r r^2}",
              "vars": [
                [
                  "$E_{\\text{pt}}$",
                  "electric field strength in newtons per coulomb ($\\text{N/C}$) or volts per meter ($\\text{V/m}$), which are identical units"
                ],
                [
                  "$F, q$",
                  "electric force on a small test charge ($\\text{N}$) and the magnitude of that test charge ($\\text{C}$)"
                ],
                [
                  "$Q$",
                  "source point charge producing the field ($\\text{C}$)"
                ],
                [
                  "$r$",
                  "straight-line distance from source charge $Q$ to the test point ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Convert the source charge $Q$ to coulombs and the distance $r$ to meters.",
                "Calculate the field magnitude using $E = |Q| / (4\\pi\\varepsilon_0 \\varepsilon_r r^2)$.",
                "Assign the field direction: $\\mathbf{E}$ always points radially **away** from a positive source charge and radially **toward** a negative source charge."
              ],
              "variations": [
                "**Finding force from a known field:** Once you know $\\mathbf{E}$ at a point, the force on any charge $q$ placed there is simply $\\mathbf{F} = q\\mathbf{E}$.",
                "**Multiple point charges (superposition):** Calculate the electric field vector from each charge separately and add them as vectors."
              ],
              "example": "At $r = 2.0\\text{ m}$ from a $+4\\,\\mu\\text{C}$ point charge in air ($\\varepsilon_r = 1$): the denominator is $4\\pi(8.854\\times 10^{-12})(2.0^2) = 4.451\\times 10^{-10}$, so $E = (4\\times 10^{-6}) / (4.451\\times 10^{-10}) \\approx 8{,}988\\text{ V/m}$ pointing radially outward.",
              "problem": "Find the electric field magnitude and direction $2.0\\text{ m}$ away from a $+4\\,\\mu\\text{C}$ point charge in air.",
              "answer": "**$8{,}988\\text{ V/m}$**, pointing radially outward.",
              "walkthrough": "We are given a point source charge $Q = +4\\,\\mu\\text{C} = 4\\times 10^{-6}\\text{ C}$ at distance $r = 2.0\\text{ m}$ in air ($\\varepsilon_r = 1$). Apply the point-charge electric field formula $E = |Q| / (4\\pi\\varepsilon_0 \\varepsilon_r r^2)$.\nFirst, square the distance: $r^2 = (2.0\\text{ m})^2 = 4.0\\text{ m}^2$. Multiply out the denominator: $4\\pi(8.854\\times 10^{-12}\\text{ F/m})(1)(4.0\\text{ m}^2) = 4.4505\\times 10^{-10}\\text{ F}\\cdot\\text{m}$.\nNow divide the source charge by that denominator: $E = \\frac{4.0\\times 10^{-6}\\text{ C}}{4.4505\\times 10^{-10}\\text{ F}\\cdot\\text{m}} \\approx 8{,}988\\text{ V/m}$. Because the source charge is positive ($Q > 0$), a positive test charge would be pushed away, so $\\mathbf{E}$ points **radially outward**."
            },
            {
              "label": "Electric Field of an Infinite Line Charge",
              "eq": "E_{\\text{line}} = \\frac{\\rho_L}{2\\pi\\varepsilon_0 \\varepsilon_r \\rho}",
              "vars": [
                [
                  "$E_{\\text{line}}$",
                  "electric field pointing radially perpendicular to the wire ($\\text{V/m}$)"
                ],
                [
                  "$\\rho_L$",
                  "line charge density in coulombs per meter of wire length ($\\text{C/m}$)"
                ],
                [
                  "$\\rho$",
                  "shortest (perpendicular) distance from the line axis to the test point ($\\text{m}$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity of the surrounding medium"
                ]
              ],
              "steps": [
                "Find the perpendicular distance $\\rho$ from the wire axis to the test point in meters.",
                "Convert the line charge density $\\rho_L$ to coulombs per meter ($\\text{C/m}$).",
                "Substitute into $E = \\rho_L / (2\\pi\\varepsilon_0 \\varepsilon_r \\rho)$, noting that a line charge uses $2\\pi$ and the first power of $\\rho$ (not $\\rho^2$)."
              ],
              "variations": [
                "**Inverse-distance scaling:** Doubling your distance from a long charged wire cuts the field only in **half** ($1/\\rho$), which is much slower than a point charge's $1/r^2$ drop.",
                "**Line along the $z$-axis in 3D coordinates:** The perpendicular distance from the $z$-axis to a point $(x, y, z)$ is $\\rho = \\sqrt{x^2 + y^2}$, ignoring $z$ completely."
              ],
              "example": "A long straight wire carries $\\rho_L = 50\\text{ nC/m} = 50\\times 10^{-9}\\text{ C/m}$ in air. At $\\rho = 0.50\\text{ m}$, the denominator is $2\\pi(8.854\\times 10^{-12})(0.50) = 2.782\\times 10^{-11}$, giving $E = (50\\times 10^{-9}) / (2.782\\times 10^{-11}) \\approx 1{,}798\\text{ V/m}$.",
              "trap": "An infinite line charge has $2\\pi\\varepsilon_0 \\rho$ in the denominator (no square on $\\rho$), whereas a point charge has $4\\pi\\varepsilon_0 r^2$.",
              "problem": "A long straight wire carries $\\rho_L = 50\\text{ nC/m}$ in air. Compute the electric field $0.50\\text{ m}$ from the wire, and state how $E$ changes if you move to $1.00\\text{ m}$ away.",
              "answer": "**$1{,}798\\text{ V/m}$** at $0.50\\text{ m}$; doubling distance cuts $E$ in **half** to **$899\\text{ V/m}$** ($1/\\rho$ scaling).",
              "walkthrough": "We are given a long straight wire with line charge density $\\rho_L = 50\\text{ nC/m} = 50\\times 10^{-9}\\text{ C/m}$ in air ($\\varepsilon_r = 1$) at perpendicular distance $\\rho = 0.50\\text{ m}$. Because the charge is spread along an effectively infinite line, we apply $E_{\\text{line}} = \\rho_L / (2\\pi\\varepsilon_0 \\varepsilon_r \\rho)$.\nFirst, compute the denominator: $2\\pi(8.854\\times 10^{-12}\\text{ F/m})(1)(0.50\\text{ m}) = 2.7816\\times 10^{-11}\\text{ F}$. Dividing the line charge density by this value gives $E = \\frac{50\\times 10^{-9}\\text{ C/m}}{2.7816\\times 10^{-11}\\text{ F}} \\approx 1{,}798\\text{ V/m}$.\nNext, compare $\\rho = 1.00\\text{ m}$ with $\\rho = 0.50\\text{ m}$: the distance doubles. Because $E_{\\text{line}}$ is inversely proportional to the first power of $\\rho$, doubling the distance cuts the field exactly in half: $E(1.00\\text{ m}) = \\frac{1{,}797.55}{2} \\approx 899\\text{ V/m}$."
            },
            {
              "label": "Electric Field of an Infinite Flat Sheet of Charge",
              "eq": "E_{\\text{sheet}} = \\frac{\\rho_s}{2\\varepsilon_0 \\varepsilon_r}",
              "vars": [
                [
                  "$E_{\\text{sheet}}$",
                  "uniform electric field pointing straight away from a positive sheet or toward a negative sheet ($\\text{V/m}$)"
                ],
                [
                  "$\\rho_s$",
                  "surface charge density in coulombs per square meter ($\\text{C/m}^2$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity of the surrounding medium"
                ]
              ],
              "steps": [
                "Convert the surface charge density $\\rho_s$ to $\\text{C/m}^2$ (if total charge $Q$ and area $A$ are given instead, divide $\\rho_s = Q/A$ first).",
                "Divide $\\rho_s$ by $2\\varepsilon_0 \\varepsilon_r$, completely ignoring the distance from the sheet because an infinite sheet creates a uniform field.",
                "Direct the field perpendicular away from a positive sheet or perpendicular toward a negative sheet."
              ],
              "variations": [
                "**Two opposite parallel plates ($+\\rho_s$ and $-\\rho_s$):** Between the plates, the two sheet fields point in the same direction and add to $E = \\rho_s / (\\varepsilon_0 \\varepsilon_r)$ (the factor of $2$ cancels), while outside the plates they point in opposite directions and cancel to $0$.",
                "**Distance trap:** Moving ten times farther away from an ideal infinite flat sheet does not change $E$ at all."
              ],
              "example": "An infinite flat sheet in air ($\\varepsilon_r = 1$) carries $\\rho_s = 17.708\\text{ nC/m}^2 = 17.708\\times 10^{-9}\\text{ C/m}^2$. Since $2\\varepsilon_0 = 2(8.854\\times 10^{-12}) = 1.7708\\times 10^{-11}\\text{ F/m}$, dividing gives $E = (17.708\\times 10^{-9}) / (1.7708\\times 10^{-11}) = 1{,}000\\text{ V/m}$ at any distance.",
              "problem": "An infinite flat sheet in air carries uniform charge density $\\rho_s = 17.708\\text{ nC/m}^2$. Find $E$ at $0.2\\text{ m}$ from the sheet and at $2.0\\text{ m}$ from the sheet.",
              "answer": "**$1{,}000\\text{ V/m}$** at both distances (distance-independent).",
              "walkthrough": "We are given an infinite flat sheet in air ($\\varepsilon_r = 1$) with surface charge density $\\rho_s = 17.708\\text{ nC/m}^2 = 17.708\\times 10^{-9}\\text{ C/m}^2$, and asked for $E$ at two different distances ($0.2\\text{ m}$ and $2.0\\text{ m}$).\nApply the infinite-sheet formula $E_{\\text{sheet}} = \\rho_s / (2\\varepsilon_0 \\varepsilon_r)$. First compute the denominator: $2\\varepsilon_0 = 2(8.854\\times 10^{-12}\\text{ F/m}) = 1.7708\\times 10^{-11}\\text{ F/m}$.\nNow divide: $E = \\frac{17.708\\times 10^{-9}\\text{ C/m}^2}{1.7708\\times 10^{-11}\\text{ F/m}} = 1{,}000\\text{ V/m}$. Because distance never appears in the infinite-sheet equation, the field is completely uniform—equal to **$1{,}000\\text{ V/m}$** at both $0.2\\text{ m}$ and $2.0\\text{ m}$."
            },
            {
              "label": "Electric Field of a Uniformly Charged Insulating Sphere",
              "eq": "\\begin{aligned}E_{\\text{in}} &= \\frac{Q r}{4\\pi\\varepsilon_0 R^3} \\quad (r < R) \\\\E_{\\text{out}} &= \\frac{Q}{4\\pi\\varepsilon_0 r^2} \\quad (r \\ge R)\\end{aligned}",
              "vars": [
                [
                  "$E_{\\text{in}}, E_{\\text{out}}$",
                  "electric field inside ($r < R$) and outside ($r \\ge R$) a uniformly charged insulating sphere ($\\text{V/m}$)"
                ],
                [
                  "$Q$",
                  "total charge distributed evenly throughout the volume of the insulating sphere ($\\text{C}$)"
                ],
                [
                  "$R$",
                  "outer radius of the sphere ($\\text{m}$)"
                ],
                [
                  "$r$",
                  "radial distance measured from the sphere's **center** to the test point ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Compare your test distance $r$ (measured from the center) against the sphere's outer radius $R$.",
                "If the point is **inside** ($r < R$) an **insulating** sphere, use $E_{\\text{in}} = Qr / (4\\pi\\varepsilon_0 R^3)$, which grows linearly from $0$ at the center up to its peak at the surface.",
                "If the point is **outside** ($r \\ge R$), treat all the sphere's charge as if it were concentrated at the center: $E_{\\text{out}} = Q / (4\\pi\\varepsilon_0 r^2)$."
              ],
              "variations": [
                "**Metal conductor sphere (solid or hollow):** Inside any metal conductor in electrostatic equilibrium, **$E_{\\text{in}} = 0$ everywhere** because all excess charge moves to the outer surface. Outside ($r \\ge R$), its field is still $Q / (4\\pi\\varepsilon_0 r^2)$.",
                "**Peak electric field location:** For both insulating and conducting spheres, the electric field reaches its maximum right on the outer surface ($r = R$)."
              ],
              "example": "An insulating sphere of radius $R = 0.20\\text{ m}$ holds $Q = 8\\,\\mu\\text{C}$. Inside at $r = 0.10\\text{ m}$, $R^3 = 0.008\\text{ m}^3$, so $E_{\\text{in}} = (8\\times 10^{-6})(0.10) / [4\\pi(8.854\\times 10^{-12})(0.008)] \\approx 8.99\\times 10^5\\text{ V/m}$. Outside at $r = 0.40\\text{ m}$, $r^2 = 0.16\\text{ m}^2$, giving $E_{\\text{out}} = (8\\times 10^{-6}) / [4\\pi(8.854\\times 10^{-12})(0.16)] \\approx 4.49\\times 10^5\\text{ V/m}$.",
              "trap": "Always check whether the sphere is an **insulator** ($E_{\\text{in}}$ rises linearly with $r$) or a **metal conductor** ($E_{\\text{in}} = 0$ everywhere inside).",
              "problem": "A uniformly charged **insulating** sphere of radius $R = 0.20\\text{ m}$ holds total charge $Q = 8\\,\\mu\\text{C}$. Find $E$ at $r = 0.10\\text{ m}$ (inside) and $r = 0.40\\text{ m}$ (outside)—then state how the inside answer changes if the sphere were a **metal conductor**.",
              "answer": "Insulator: $E(0.10\\text{ m}) \\approx 8.99\\times 10^5\\text{ V/m}$ and $E(0.40\\text{ m}) \\approx 4.49\\times 10^5\\text{ V/m}$. Metal conductor: **$E_{\\text{in}} = 0$** everywhere inside, while $E_{\\text{out}}$ stays identical.",
              "walkthrough": "We are given a uniformly charged insulating sphere with total charge $Q = 8\\,\\mu\\text{C} = 8\\times 10^{-6}\\text{ C}$ and outer radius $R = 0.20\\text{ m}$. Because one test point lies inside ($r = 0.10\\text{ m} < R$) and the other lies outside ($r = 0.40\\text{ m} > R$), we apply the two regions of the insulating-sphere formula separately.\nFor the inside point ($r = 0.10\\text{ m}$), use $E_{\\text{in}} = Qr / (4\\pi\\varepsilon_0 R^3)$. Compute the numerator $Qr = (8\\times 10^{-6}\\text{ C})(0.10\\text{ m}) = 8.0\\times 10^{-7}\\text{ C}\\cdot\\text{m}$. Cube the radius $R^3 = (0.20\\text{ m})^3 = 0.008\\text{ m}^3$, giving the denominator $4\\pi(8.854\\times 10^{-12}\\text{ F/m})(0.008\\text{ m}^3) = 8.901\\times 10^{-13}\\text{ F}\\cdot\\text{m}^2$. Dividing yields $E_{\\text{in}} = \\frac{8.0\\times 10^{-7}}{8.901\\times 10^{-13}} \\approx 8.99\\times 10^5\\text{ V/m}$.\nFor the outside point ($r = 0.40\\text{ m}$), the entire charge acts like a point charge at the center: $E_{\\text{out}} = Q / (4\\pi\\varepsilon_0 r^2)$. With $r^2 = (0.40\\text{ m})^2 = 0.16\\text{ m}^2$, the denominator is $4\\pi(8.854\\times 10^{-12})(0.16) = 1.780\\times 10^{-11}$, so $E_{\\text{out}} = \\frac{8.0\\times 10^{-6}}{1.780\\times 10^{-11}} \\approx 4.49\\times 10^5\\text{ V/m}$.\nFinally, if the sphere were a **metal conductor** in electrostatic equilibrium, free electrons would push all excess charge onto the outer surface, making **$E_{\\text{in}} = 0$** everywhere inside while leaving $E_{\\text{out}}$ unchanged."
            }
          ],
          "bullets": [
            "**Metal Conductors in Equilibrium:** Whether solid or hollow, the electric field is **$E = 0$ everywhere inside** the conducting material, all excess charge sits on the outer surface, and the entire conductor stays at one constant voltage (an **equipotential** volume)."
          ]
        },
        {
          "type": "concept",
          "title": "Gauss's Law & Dielectric Polarization ($\\mathbf{D}$ and $\\mathbf{P}$)",
          "body": "Picture wrapping an imaginary sealed surface ($S$) around a group of charges. **Gauss's Law** states that the total outward electric flux ($\\Psi$) crossing that closed surface equals the exact net free charge enclosed inside ($Q_{\\text{enc}}$), no matter what shape the surface has.",
          "formulas": [
            {
              "label": "Gauss's Law (Integral & Point Forms)",
              "eq": "\\begin{aligned}\\Psi &= \\oint_S \\mathbf{D} \\cdot d\\mathbf{S} = Q_{\\text{enc}} \\\\\\nabla \\cdot \\mathbf{D} &= \\rho_v\\end{aligned}",
              "vars": [
                [
                  "$\\Psi$",
                  "total outward electric flux passing through the closed Gaussian surface in coulombs ($\\text{C}$)"
                ],
                [
                  "$\\mathbf{D}$",
                  "electric flux density in coulombs per square meter ($\\text{C/m}^2$); depends only on free charge, not on the insulating medium"
                ],
                [
                  "$Q_{\\text{enc}}$",
                  "net free charge strictly enclosed inside surface $S$ ($\\text{C}$)"
                ],
                [
                  "$\\rho_v$",
                  "volume free charge density ($\\text{C/m}^3$)"
                ]
              ],
              "steps": [
                "Choose a closed Gaussian surface $S$ that matches the geometry of the charge (a sphere around a point or ball, or a cylinder around a straight wire).",
                "Add up all free charges strictly **inside** that closed surface to find $Q_{\\text{enc}}$, ignoring any charges sitting outside.",
                "When symmetry makes $D$ constant across surface area $A$, divide to get $D = Q_{\\text{enc}} / A$, and then find the electric field via $E = D / (\\varepsilon_0 \\varepsilon_r)$."
              ],
              "variations": [
                "**Finding total flux alone:** You do not need the radius or shape of the closed surface at all—the total outward electric flux is simply $\\Psi = Q_{\\text{enc}}$.",
                "**Using $\\mathbf{E}$ in air or vacuum:** In free space where $\\mathbf{D} = \\varepsilon_0 \\mathbf{E}$, Gauss's Law takes the familiar form $\\oint_S \\mathbf{E} \\cdot d\\mathbf{S} = Q_{\\text{enc}} / \\varepsilon_0$."
              ],
              "example": "A closed sphere of radius $r = 0.50\\text{ m}$ encloses $Q_{\\text{enc}} = 6\\,\\mu\\text{C}$. Total outward flux is immediately $\\Psi = 6\\,\\mu\\text{C}$. The sphere's surface area is $A = 4\\pi(0.50)^2 = \\pi \\approx 3.1416\\text{ m}^2$, so $D = (6\\times 10^{-6}) / 3.1416 \\approx 1.91\\,\\mu\\text{C/m}^2$.",
              "trap": "Watch three classic rules: (1) the Gaussian surface must be completely closed; (2) the field inside the integral is the total field from both inside and outside charges; and (3) $Q_{\\text{enc}} = 0$ does not guarantee $\\mathbf{E} = \\mathbf{0}$ everywhere, because external flux entering one side can exit the opposite side.",
              "problem": "A closed sphere of radius $0.50\\text{ m}$ encloses a net free charge of $Q_{\\text{enc}} = 6\\,\\mu\\text{C}$. Find total outward electric flux $\\Psi$ and flux density $D$ on the sphere surface.",
              "answer": "$\\Psi = 6\\,\\mu\\text{C}$; $D \\approx 1.91\\,\\mu\\text{C/m}^2$.",
              "walkthrough": "We are given a closed spherical surface of radius $r = 0.50\\text{ m}$ enclosing net free charge $Q_{\\text{enc}} = 6\\,\\mu\\text{C} = 6\\times 10^{-6}\\text{ C}$.\nFirst, apply Gauss's Law directly: total outward electric flux equals the enclosed free charge regardless of the sphere's size, so $\\Psi = Q_{\\text{enc}} = 6\\,\\mu\\text{C}$.\nNext, calculate the surface area of the sphere: $A = 4\\pi r^2 = 4\\pi(0.50\\text{ m})^2 = 4\\pi(0.25\\text{ m}^2) = \\pi \\approx 3.1416\\text{ m}^2$.\nBy spherical symmetry, the flux density $D$ is uniform across the surface, so divide total flux by area: $D = \\frac{\\Psi}{A} = \\frac{6\\times 10^{-6}\\text{ C}}{3.1416\\text{ m}^2} \\approx 1.91\\times 10^{-6}\\text{ C/m}^2 = 1.91\\,\\mu\\text{C/m}^2$."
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
                  "polarization vector: the net dipole moment per unit volume created by tiny internal charge shifts inside an insulator ($\\text{C/m}^2$)"
                ],
                [
                  "$\\mathbf{E}$",
                  "electric field intensity inside the insulating material ($\\text{V/m}$)"
                ],
                [
                  "$\\chi_e$",
                  "electric susceptibility (dimensionless; $0$ in vacuum and equal to $\\varepsilon_r - 1$ in linear insulators)"
                ]
              ],
              "steps": [
                "Identify the material's relative permittivity $\\varepsilon_r$ (and susceptibility $\\chi_e = \\varepsilon_r - 1$) along with the internal electric field $E$.",
                "Compute the total electric flux density using $D = \\varepsilon_0 \\varepsilon_r E$.",
                "Compute the polarization using $P = \\varepsilon_0 \\chi_e E = \\varepsilon_0 (\\varepsilon_r - 1) E$, or verify by subtracting $P = D - \\varepsilon_0 E$."
              ],
              "variations": [
                "**Given $D$ instead of $E$:** First divide to get $E = D / (\\varepsilon_0 \\varepsilon_r)$, then find polarization via $P = D(1 - 1/\\varepsilon_r)$.",
                "**Empty space (vacuum):** Because there are no atoms to polarize in a vacuum, $\\varepsilon_r = 1$, $\\chi_e = 0$, $P = 0$, and $\\mathbf{D} = \\varepsilon_0 \\mathbf{E}$."
              ],
              "example": "A glass slab with $\\varepsilon_r = 5$ (so $\\chi_e = 5 - 1 = 4$) sits in $E = 2{,}000\\text{ V/m}$. First find $\\varepsilon_0 E = (8.854\\times 10^{-12})(2{,}000) = 17.708\\text{ nC/m}^2$. Multiplying by $\\varepsilon_r = 5$ gives $D = 88.54\\text{ nC/m}^2$, and multiplying by $\\chi_e = 4$ gives $P = 70.83\\text{ nC/m}^2$.",
              "problem": "A glass slab with $\\varepsilon_r = 5$ experiences a uniform internal electric field $E = 2{,}000\\text{ V/m}$. Compute the electric flux density $D$ and polarization $P$.",
              "answer": "$D = 88.54\\text{ nC/m}^2$; $P = 70.83\\text{ nC/m}^2$.",
              "walkthrough": "We are given a glass dielectric with relative permittivity $\\varepsilon_r = 5$ and internal electric field $E = 2{,}000\\text{ V/m}$, using free-space permittivity $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$.\nFirst, calculate the free-space term $\\varepsilon_0 E = (8.854\\times 10^{-12}\\text{ F/m})(2{,}000\\text{ V/m}) = 1.7708\\times 10^{-8}\\text{ C/m}^2 = 17.708\\text{ nC/m}^2$.\nNow multiply by $\\varepsilon_r = 5$ to get the electric flux density: $D = \\varepsilon_0 \\varepsilon_r E = 5(17.708\\text{ nC/m}^2) = 88.54\\text{ nC/m}^2$.\nNext, find the electric susceptibility $\\chi_e = \\varepsilon_r - 1 = 5 - 1 = 4$, and compute the polarization: $P = \\varepsilon_0 \\chi_e E = 4(17.708\\text{ nC/m}^2) = 70.83\\text{ nC/m}^2$. As a quick check, $\\varepsilon_0 E + P = 17.71 + 70.83 = 88.54\\text{ nC/m}^2 = D$."
            }
          ]
        }
      ]
    },
    {
      "id": "emag-potential-capacitance",
      "heading": "3. Voltage (Potential), Dipoles, Boundaries & Capacitance",
      "lead": "Electric potential (voltage) measures electrical energy per unit charge, while a capacitor is a pair of conductors designed to store energy in the electric field between them.",
      "blocks": [
        {
          "type": "concept",
          "title": "Electric Potential ($V$), Dipoles, Energy Density & Boundary Rules",
          "body": "As a helpful height analogy (not a literal physical hill), positive charges naturally move 'downhill' from higher voltage toward lower voltage. Mathematically, that means $\\mathbf{E} = -\\nabla V$, and constant-voltage shells (**equipotential surfaces**) always intersect electric field lines at exact $90^\\circ$ right angles.",
          "formulas": [
            {
              "label": "Electric Potential (Voltage) of a Point Charge",
              "eq": "V = \\frac{Q}{4\\pi\\varepsilon_0 \\varepsilon_r r}",
              "vars": [
                [
                  "$V$",
                  "electric potential (voltage) measured relative to zero at infinity, in volts ($\\text{V} = \\text{J/C}$)"
                ],
                [
                  "$Q$",
                  "source charge in coulombs ($\\text{C}$), keeping its $+$ or $-$ sign because potential is a signed scalar"
                ],
                [
                  "$r$",
                  "distance from source charge $Q$ to the evaluation point ($\\text{m}$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity of the medium"
                ]
              ],
              "steps": [
                "Convert $Q$ to coulombs (keeping its $+$ or $-$ sign) and distance $r$ to meters.",
                "Evaluate $V = Q / (4\\pi\\varepsilon_0 \\varepsilon_r r)$, noticing that distance $r$ is raised to the first power, not squared.",
                "When multiple point charges are present, calculate each scalar voltage $V_i$ and add them algebraically ($V_{\\text{tot}} = V_1 + V_2 + \\dots$) without any vector arrows."
              ],
              "variations": [
                "**Zero-potential point between opposite charges:** Set $V_1 + V_2 = 0$, which simplifies to $Q_1 / r_1 + Q_2 / r_2 = 0$, and solve for the location along the line between the charges.",
                "**Inside a conducting sphere:** Although the electric field is zero inside a charged metal sphere of radius $R$, the potential throughout its interior equals the constant surface voltage $V = Q / (4\\pi\\varepsilon_0 R)$."
              ],
              "example": "At $r = 1.5\\text{ m}$ from a $+5\\,\\mu\\text{C}$ charge in air ($\\varepsilon_r = 1$): the denominator is $4\\pi(8.854\\times 10^{-12})(1.5) = 1.6689\\times 10^{-10}$, so $V = (5\\times 10^{-6}) / (1.6689\\times 10^{-10}) \\approx 29{,}959\\text{ V}$ (nearly $30.0\\text{ kV}$).",
              "trap": "Potential drops as $1/r$ and is a signed scalar, whereas electric field drops as $1/r^2$ and is a vector.",
              "problem": "Find the electric potential $V$ (relative to infinity) at $r = 1.5\\text{ m}$ from a $+5\\,\\mu\\text{C}$ point charge in air.",
              "answer": "**$29{,}959\\text{ V}$** (approximately $30.0\\text{ kV}$).",
              "walkthrough": "We are given a positive point charge $Q = +5\\,\\mu\\text{C} = 5\\times 10^{-6}\\text{ C}$ and radial distance $r = 1.5\\text{ m}$ in air ($\\varepsilon_r = 1$). Because we want potential relative to infinity, we apply $V = Q / (4\\pi\\varepsilon_0 \\varepsilon_r r)$.\nFirst, compute the denominator using $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$: $4\\pi(8.854\\times 10^{-12}\\text{ F/m})(1)(1.5\\text{ m}) = 1.6689\\times 10^{-10}\\text{ F}$.\nNow divide the charge by this denominator: $V = \\frac{5.0\\times 10^{-6}\\text{ C}}{1.6689\\times 10^{-10}\\text{ F}} \\approx 29{,}959\\text{ V}$ (about $30.0\\text{ kV}$). Notice that potential depends on $1/r$ rather than $1/r^2$."
            },
            {
              "label": "Field-Voltage Link & Voltage Difference",
              "eq": "\\begin{aligned}\\mathbf{E} &= -\\nabla V \\\\V_{AB} &= V_A - V_B = -\\int_B^A \\mathbf{E} \\cdot d\\mathbf{l}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{E}$",
                  "electric field vector pointing from higher voltage toward lower voltage ($\\text{V/m}$)"
                ],
                [
                  "$V_{AB}$",
                  "voltage of point $A$ measured relative to point $B$ in volts ($\\text{V}$)"
                ],
                [
                  "$d\\mathbf{l}$",
                  "differential displacement step along the path from $B$ to $A$ ($\\text{m}$)"
                ]
              ],
              "steps": [
                "To find $\\mathbf{E}$ from a known voltage function $V(x,y,z)$, compute the gradient $\\nabla V$ and reverse every sign ($\\mathbf{E} = -\\nabla V$).",
                "In a uniform electric field pointing directly from $A$ to $B$ across distance $d$, the integral simplifies directly to $V_{AB} = E d$.",
                "To find the electrical work needed to move a charge $q$ across potential difference $V_{AB}$, multiply $W = q V_{AB}$ (where $1\\text{ electron-volt} = 1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$)."
              ],
              "variations": [
                "**Path independence:** Because static electric fields are conservative, the voltage difference $V_{AB}$ depends only on the start and end points, allowing you to integrate along whichever straight path is easiest.",
                "**Equipotential surfaces:** Moving a charge along a constant-voltage surface requires zero work ($W = 0$), and electric field lines always cross equipotentials at $90^\\circ$."
              ],
              "example": "A uniform field $E = 400\\text{ V/m}$ points from $A$ to $B$ across $d = 0.25\\text{ m}$. The voltage drop is $V_{AB} = (400)(0.25) = 100\\text{ V}$. Moving one electron ($e = 1.602\\times 10^{-19}\\text{ C}$) across $100\\text{ V}$ requires $W = (1.602\\times 10^{-19})(100) = 1.602\\times 10^{-17}\\text{ J}$ (or $100\\text{ eV}$).",
              "problem": "A uniform electric field $E = 400\\text{ V/m}$ points from point $A$ to point $B$ separated by $0.25\\text{ m}$. Find the voltage drop $V_{AB}$ and the work in Joules to move one electron across it.",
              "answer": "$V_{AB} = 100\\text{ V}$; work $= 1.602 \\times 10^{-17}\\text{ J}$ ($100\\text{ eV}$).",
              "walkthrough": "We are given a uniform electric field $E = 400\\text{ V/m}$ pointing directly from point $A$ to point $B$ over a straight distance $d = 0.25\\text{ m}$. Because $\\mathbf{E}$ is constant and aligned with the path from $A$ to $B$, point $A$ is at the higher potential and the line integral simplifies to $V_{AB} = E d$.\nSubstitute the values: $V_{AB} = (400\\text{ V/m})(0.25\\text{ m}) = 100\\text{ V}$.\nNext, calculate the work magnitude to move a single electron of elementary charge $e = 1.602\\times 10^{-19}\\text{ C}$ across this $100\\text{ V}$ difference: $W = e V_{AB} = (1.602\\times 10^{-19}\\text{ C})(100\\text{ V}) = 1.602\\times 10^{-17}\\text{ J}$ (which equals exactly $100\\text{ eV}$)."
            },
            {
              "label": "Electric Dipole Moment & Twisting Torque",
              "eq": "\\boldsymbol{\\tau} = \\mathbf{p} \\times \\mathbf{E}, \\quad \\mathbf{p} = q\\mathbf{d}",
              "vars": [
                [
                  "$\\boldsymbol{\\tau}$",
                  "twisting torque trying to rotate the dipole into alignment with $\\mathbf{E}$ ($\\text{N}\\cdot\\text{m}$), with magnitude $\\tau = pE\\sin\\theta$"
                ],
                [
                  "$\\mathbf{p}$",
                  "electric dipole moment pointing from $-q$ toward $+q$ ($\\text{C}\\cdot\\text{m}$)"
                ],
                [
                  "$q, \\mathbf{d}$",
                  "magnitude of one charge ($\\text{C}$) and separation vector pointing from $-q$ to $+q$ ($\\text{m}$)"
                ],
                [
                  "$\\mathbf{E}$",
                  "external uniform electric field ($\\text{V/m}$)"
                ]
              ],
              "steps": [
                "Calculate the dipole moment magnitude $p = qd$ if it is not already given.",
                "Identify the angle $\\theta$ between the dipole vector $\\mathbf{p}$ and the electric field vector $\\mathbf{E}$.",
                "Compute the torque magnitude using $\\tau = pE\\sin\\theta$."
              ],
              "variations": [
                "**Net translational force in a uniform field:** The forces $+q\\mathbf{E}$ on the positive end and $-q\\mathbf{E}$ on the negative end are equal in size and opposite in direction, so the net push is exactly **$0$**.",
                "**Maximum versus zero torque:** Torque is largest when $\\mathbf{p}$ is perpendicular to $\\mathbf{E}$ ($\\theta = 90^\\circ$, $\\sin 90^\\circ = 1$) and drops to zero when $\\mathbf{p}$ is aligned with or opposite to $\\mathbf{E}$ ($0^\\circ$ or $180^\\circ$)."
              ],
              "example": "A dipole with $p = 4\\times 10^{-9}\\text{ C}\\cdot\\text{m}$ sits at $\\theta = 30^\\circ$ to a uniform field $E = 5{,}000\\text{ V/m}$. First multiply $pE = (4\\times 10^{-9})(5{,}000) = 2.0\\times 10^{-5}\\text{ N}\\cdot\\text{m}$, then multiply by $\\sin 30^\\circ = 0.5$ to obtain $\\tau = 1.0\\times 10^{-5}\\text{ N}\\cdot\\text{m}$.",
              "problem": "An electric dipole with moment $p = 4\\times 10^{-9}\\text{ C}\\cdot\\text{m}$ sits at $30^\\circ$ to a uniform field $E = 5{,}000\\text{ V/m}$. Find the twisting torque and the net translational force on the dipole.",
              "answer": "Torque $\\tau = 1.0 \\times 10^{-5}\\text{ N}\\cdot\\text{m}$; net translational force $= \\mathbf{0}$.",
              "walkthrough": "We are given a dipole moment $p = 4\\times 10^{-9}\\text{ C}\\cdot\\text{m}$ angled at $\\theta = 30^\\circ$ relative to a uniform electric field $E = 5{,}000\\text{ V/m}$. Use the cross-product magnitude formula $\\tau = pE\\sin\\theta$.\nFirst, multiply $p$ and $E$: $pE = (4\\times 10^{-9}\\text{ C}\\cdot\\text{m})(5{,}000\\text{ V/m}) = 2.0\\times 10^{-5}\\text{ N}\\cdot\\text{m}$.\nNext, multiply by $\\sin 30^\\circ = 0.5$: $\\tau = (2.0\\times 10^{-5}\\text{ N}\\cdot\\text{m})(0.5) = 1.0\\times 10^{-5}\\text{ N}\\cdot\\text{m}$.\nFor the net translational force, because the field $\\mathbf{E}$ is uniform, the force $+q\\mathbf{E}$ on the positive charge and the force $-q\\mathbf{E}$ on the negative charge have equal magnitudes and opposite directions, so they cancel completely to **$0$**."
            },
            {
              "label": "Electrostatic Energy Density ($w_e$)",
              "eq": "w_e = \\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E} = \\frac{1}{2}\\varepsilon_0 \\varepsilon_r E^2",
              "vars": [
                [
                  "$w_e$",
                  "electrostatic energy stored per cubic meter of space in joules per cubic meter ($\\text{J/m}^3$)"
                ],
                [
                  "$\\mathbf{D}, \\mathbf{E}$",
                  "electric flux density ($\\text{C/m}^2$) and electric field intensity ($\\text{V/m}$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity of the medium"
                ]
              ],
              "steps": [
                "Identify the electric field magnitude $E$ (in $\\text{V/m}$) and the medium's relative permittivity $\\varepsilon_r$.",
                "Square $E$ first, then multiply by $\\frac{1}{2}\\varepsilon_0 \\varepsilon_r$ to obtain energy density in $\\text{J/m}^3$.",
                "If total stored energy $W$ inside a uniform region of volume $V$ is requested, multiply $W = w_e \\times V$."
              ],
              "variations": [
                "**When flux density $D$ is given instead of $E$:** Substitute $E = D / (\\varepsilon_0 \\varepsilon_r)$ to use the equivalent form $w_e = D^2 / (2\\varepsilon_0 \\varepsilon_r)$.",
                "**Breakdown ceiling in air:** Plugging in dry air's dielectric breakdown field ($E \\approx 3\\times 10^6\\text{ V/m}$) gives the maximum energy density air can store before sparking."
              ],
              "example": "Air ($\\varepsilon_r = 1$) carries a uniform field $E = 10^6\\text{ V/m}$. Squaring gives $E^2 = 10^{12}\\text{ V}^2/\\text{m}^2$, so $w_e = 0.5(8.854\\times 10^{-12})(1)(10^{12}) = 0.5(8.854) = 4.427\\text{ J/m}^3$.",
              "problem": "Air ($\\varepsilon_r = 1$) carries a uniform electric field $E = 10^6\\text{ V/m}$. Calculate the electrostatic energy density $w_e$ stored per cubic meter.",
              "answer": "**$4.427\\text{ J/m}^3$**.",
              "walkthrough": "We are given a uniform electric field $E = 10^6\\text{ V/m}$ in air ($\\varepsilon_r = 1$), with free-space permittivity $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$. Because we want energy stored per cubic meter directly from $E$, apply $w_e = \\frac{1}{2}\\varepsilon_0 \\varepsilon_r E^2$.\nFirst, square the electric field: $E^2 = (10^6\\text{ V/m})^2 = 10^{12}\\text{ V}^2/\\text{m}^2$.\nNext, notice how cleanly the powers of ten cancel when multiplying $\\varepsilon_0 E^2$: $(8.854\\times 10^{-12}\\text{ F/m})(10^{12}\\text{ V}^2/\\text{m}^2) = 8.854\\text{ J/m}^3$.\nFinally, multiply by $\\frac{1}{2}$ (and $\\varepsilon_r = 1$): $w_e = 0.5(8.854\\text{ J/m}^3) = 4.427\\text{ J/m}^3$."
            },
            {
              "label": "Dielectric Boundary Conditions ($E_t$ and $D_n$)",
              "eq": "\\begin{aligned}E_{t1} &= E_{t2} \\\\D_{n1} - D_{n2} &= \\rho_s \\;\\;(= 0 \\text{ if charge-free})\\end{aligned}",
              "vars": [
                [
                  "$E_{t1}, E_{t2}$",
                  "component of $\\mathbf{E}$ **parallel (tangential)** to the boundary in Material 1 and Material 2 ($\\text{V/m}$)"
                ],
                [
                  "$D_{n1}, D_{n2}$",
                  "component of $\\mathbf{D}$ **perpendicular (normal)** to the boundary in Material 1 and Material 2 ($\\text{C/m}^2$)"
                ],
                [
                  "$\\rho_s$",
                  "free surface charge density sitting directly on the boundary ($\\text{C/m}^2$; usually $0$ for clean dielectric interfaces)"
                ]
              ],
              "steps": [
                "Resolve the known electric field $\\mathbf{E}_1$ into two pieces: its tangential component parallel to the boundary ($E_{t1}$) and its normal component perpendicular to the boundary ($E_{n1}$).",
                "Copy the tangential component straight across unchanged: $E_{t2} = E_{t1}$.",
                "For a charge-free interface ($\\rho_s = 0$), equate normal flux densities $D_{n2} = D_{n1}$, which rearranges to $E_{n2} = (\\varepsilon_{r1} / \\varepsilon_{r2}) E_{n1}$."
              ],
              "variations": [
                "**Field refraction law:** At a charge-free dielectric boundary, electric field lines bend according to $\\tan\\theta_1 / \\tan\\theta_2 = \\varepsilon_{r1} / \\varepsilon_{r2}$, where both angles are measured from the normal line.",
                "**When surface charge $\\rho_s$ is present:** First compute $D_{n1} = \\varepsilon_0 \\varepsilon_{r1} E_{n1}$, subtract $\\rho_s$ to get $D_{n2}$, and then divide by $\\varepsilon_0 \\varepsilon_{r2}$ to get $E_{n2}$."
              ],
              "example": "At a charge-free boundary between air ($\\varepsilon_{r1} = 1$) and ceramic ($\\varepsilon_{r2} = 4$), suppose $E_{t1} = 30\\text{ V/m}$ and $E_{n1} = 80\\text{ V/m}$. Tangential field stays unchanged at $E_{t2} = 30\\text{ V/m}$, while the normal field scales down by the permittivity ratio: $E_{n2} = (1/4)(80) = 20\\text{ V/m}$.",
              "trap": "Tangential **$E$** stays continuous across a charge-free dielectric boundary, whereas normal **$D$** (not normal $E$) stays continuous.",
              "problem": "A charge-free boundary separates air ($\\varepsilon_{r1} = 1$) and ceramic ($\\varepsilon_{r2} = 4$). If the field on the air side has tangential component $E_{t1} = 30\\text{ V/m}$ and normal component $E_{n1} = 80\\text{ V/m}$, find $E_{t2}$ and $E_{n2}$ inside the ceramic.",
              "answer": "$E_{t2} = 30\\text{ V/m}$; $E_{n2} = 20\\text{ V/m}$.",
              "walkthrough": "We have a charge-free interface ($\\rho_s = 0$) between air ($\\varepsilon_{r1} = 1$) and ceramic ($\\varepsilon_{r2} = 4$), with air-side components $E_{t1} = 30\\text{ V/m}$ and $E_{n1} = 80\\text{ V/m}$. Apply the two electrostatic boundary conditions separately.\nFirst, tangential electric field is always continuous across any boundary, so $E_{t2} = E_{t1} = 30\\text{ V/m}$.\nSecond, because $\\rho_s = 0$, normal electric flux density is continuous: $D_{n2} = D_{n1}$. Substituting $D = \\varepsilon_0 \\varepsilon_r E$ gives $\\varepsilon_0 \\varepsilon_{r2} E_{n2} = \\varepsilon_0 \\varepsilon_{r1} E_{n1}$. Cancel $\\varepsilon_0$ from both sides and solve for $E_{n2}$: $E_{n2} = \\frac{\\varepsilon_{r1}}{\\varepsilon_{r2}} E_{n1} = \\frac{1}{4}(80\\text{ V/m}) = 20\\text{ V/m}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Standard Capacitance Formulas & Stored Energy",
          "body": "**Capacitance** ($C = Q/V$) measures how much electric charge a pair of conductors can store per volt applied across them. Master all four standard capacitor shapes along with the energy and dielectric-insertion rules below.",
          "formulas": [
            {
              "label": "Parallel-Plate Capacitor",
              "eq": "C_{\\text{plate}} = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}",
              "vars": [
                [
                  "$C_{\\text{plate}}$",
                  "capacitance in farads ($\\text{F} = \\text{C/V}$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and dielectric constant of the insulator between the plates"
                ],
                [
                  "$A$",
                  "overlapping area of one plate ($\\text{m}^2$)"
                ],
                [
                  "$d$",
                  "separation distance between the two plates ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Convert the plate area $A$ to square meters ($1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$) and the plate spacing $d$ to meters ($1\\text{ mm} = 10^{-3}\\text{ m}$).",
                "Multiply $\\varepsilon_0 \\varepsilon_r A$ and divide by $d$.",
                "Convert the result to standard prefix units: picofarads ($1\\text{ pF} = 10^{-12}\\text{ F}$), nanofarads ($1\\text{ nF} = 10^{-9}\\text{ F}$), or microfarads ($1\\,\\mu\\text{F} = 10^{-6}\\text{ F}$)."
              ],
              "variations": [
                "**Stacked (layered) dielectrics:** Two flat insulator layers stacked between the plates act like two capacitors in **series**, combining via $1/C_{\\text{tot}} = 1/C_1 + 1/C_2$.",
                "**Side-by-side dielectrics:** Two insulator slabs splitting the plate area side by side act like two capacitors in **parallel**, combining via $C_{\\text{tot}} = C_1 + C_2$.",
                "**Multi-plate capacitor with $N$ interleaved plates:** Interleaving $N$ metal plates forms $(N - 1)$ dielectric gaps in parallel, giving $C = (N - 1)\\varepsilon_0 \\varepsilon_r A / d$."
              ],
              "example": "Plates of area $A = 0.02\\text{ m}^2$ spaced $d = 1\\text{ mm} = 10^{-3}\\text{ m}$ apart with $\\varepsilon_r = 4$ have numerator $(8.854\\times 10^{-12})(4)(0.02) = 7.083\\times 10^{-13}\\text{ F}\\cdot\\text{m}$. Dividing by $10^{-3}\\text{ m}$ yields $C = 7.083\\times 10^{-10}\\text{ F} = 708.3\\text{ pF}$.",
              "problem": "Parallel metal plates of area $A = 0.02\\text{ m}^2$ sit $d = 1\\text{ mm}$ apart with a dielectric of $\\varepsilon_r = 4$. Compute the capacitance $C$.",
              "answer": "**$708.3\\text{ pF}$**.",
              "walkthrough": "We are given parallel plates of area $A = 0.02\\text{ m}^2$, dielectric constant $\\varepsilon_r = 4$, and separation $d = 1\\text{ mm}$. First convert the spacing to meters: $d = 1\\times 10^{-3}\\text{ m}$.\nSubstitute into the parallel-plate formula $C = \\varepsilon_0 \\varepsilon_r A / d$ using $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$.\nCalculate the numerator first: $(8.854\\times 10^{-12}\\text{ F/m})(4)(0.02\\text{ m}^2) = 7.0832\\times 10^{-13}\\text{ F}\\cdot\\text{m}$.\nNow divide by the spacing $d = 10^{-3}\\text{ m}$: $C = \\frac{7.0832\\times 10^{-13}\\text{ F}\\cdot\\text{m}}{10^{-3}\\text{ m}} = 7.0832\\times 10^{-10}\\text{ F}$. Converting to picofarads ($1\\text{ pF} = 10^{-12}\\text{ F}$) gives **$708.3\\text{ pF}$**."
            },
            {
              "label": "Coaxial Cable Capacitor",
              "eq": "C_{\\text{coax}} = \\frac{2\\pi\\varepsilon_0 \\varepsilon_r L}{\\ln(b/a)}",
              "vars": [
                [
                  "$C_{\\text{coax}}$",
                  "total capacitance of a coaxial cable of length $L$ ($\\text{F}$)"
                ],
                [
                  "$L$",
                  "axial length of the cable in meters ($\\text{m}$)"
                ],
                [
                  "$a, b$",
                  "outer radius of the inner conductor ($a$) and inner radius of the outer shield ($b$), both expressed in the same length unit"
                ],
                [
                  "$\\ln(b/a)$",
                  "natural logarithm (base $e$) of the radius ratio $b/a$"
                ]
              ],
              "steps": [
                "Confirm that $a$ and $b$ share the exact same length unit (diameters $D/d$ give the identical ratio because the factor of $2$ cancels).",
                "Evaluate the natural logarithm $\\ln(b/a)$ using your calculator's `ln` key, not base-10 `log`.",
                "Compute $C = 2\\pi\\varepsilon_0 \\varepsilon_r L / \\ln(b/a)$."
              ],
              "variations": [
                "**Capacitance per unit length ($C/L$):** Set $L = 1\\text{ m}$ to obtain capacitance per meter in $\\text{F/m}$ or $\\text{pF/m}$.",
                "**Solving for outer radius $b$:** Rearrange to $\\ln(b/a) = 2\\pi\\varepsilon_0 \\varepsilon_r L / C$, then exponentiate both sides to get $b = a\\,e^{2\\pi\\varepsilon_0 \\varepsilon_r L / C}$."
              ],
              "example": "A $10\\text{ m}$ coaxial cable with $a = 1\\text{ mm}$, $b = 4\\text{ mm}$, and polyethylene insulation ($\\varepsilon_r = 2.25$) has numerator $2\\pi(8.854\\times 10^{-12})(2.25)(10) = 1.2517\\times 10^{-9}\\text{ F}$ and denominator $\\ln(4/1) = \\ln(4) \\approx 1.3863$. Dividing yields $C \\approx 9.029\\times 10^{-10}\\text{ F} = 902.9\\text{ pF}$.",
              "trap": "Always use the natural logarithm $\\ln$ (never $\\log_{10}$), and check that the larger radius $b$ is in the numerator so $\\ln(b/a)$ is positive.",
              "problem": "A $10\\text{ m}$ coaxial cable has inner conductor radius $a = 1\\text{ mm}$, outer shield inner radius $b = 4\\text{ mm}$, and polyethylene insulation ($\\varepsilon_r = 2.25$). Find its total capacitance.",
              "answer": "**$902.9\\text{ pF}$**.",
              "walkthrough": "We are given a coaxial cable of length $L = 10\\text{ m}$, inner radius $a = 1\\text{ mm}$, outer radius $b = 4\\text{ mm}$, and polyethylene relative permittivity $\\varepsilon_r = 2.25$. Apply the cylindrical coaxial capacitance formula $C_{\\text{coax}} = 2\\pi\\varepsilon_0 \\varepsilon_r L / \\ln(b/a)$.\nFirst, compute the radius ratio and its natural logarithm: since both radii are in millimeters, $b/a = 4/1 = 4$, and $\\ln(4) \\approx 1.3863$.\nNext, compute the numerator with $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$: $2\\pi(8.854\\times 10^{-12}\\text{ F/m})(2.25)(10\\text{ m}) = 1.2517\\times 10^{-9}\\text{ F}$.\nFinally, divide the numerator by $\\ln(4)$: $C = \\frac{1.2517\\times 10^{-9}\\text{ F}}{1.3863} \\approx 9.029\\times 10^{-10}\\text{ F} = 902.9\\text{ pF}$."
            },
            {
              "label": "Concentric Spherical Capacitor",
              "eq": "C_{\\text{concentric}} = \\frac{4\\pi\\varepsilon_0 \\varepsilon_r}{\\frac{1}{a} - \\frac{1}{b}}",
              "vars": [
                [
                  "$C_{\\text{concentric}}$",
                  "capacitance between two nested spherical metal shells ($\\text{F}$)"
                ],
                [
                  "$a$",
                  "radius of the smaller inner sphere ($\\text{m}$)"
                ],
                [
                  "$b$",
                  "inner radius of the larger outer shell ($\\text{m}$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity and relative permittivity of the dielectric filling the gap"
                ]
              ],
              "steps": [
                "Convert both radii $a$ and $b$ strictly to **meters**.",
                "Evaluate the denominator $(1/a - 1/b)$ in $\\text{m}^{-1}$ (which is algebraically equal to $(b - a)/(ab)$).",
                "Divide $4\\pi\\varepsilon_0 \\varepsilon_r$ by $(1/a - 1/b)$ to get the capacitance in farads."
              ],
              "variations": [
                "**Product-over-difference form:** Writing $C = 4\\pi\\varepsilon_0 \\varepsilon_r \\dfrac{ab}{b - a}$ avoids taking two reciprocals on a calculator.",
                "**Limit as the outer shell moves to infinity ($b \\to \\infty$):** The $1/b$ term vanishes, reducing the formula directly to the isolated sphere capacitance $C = 4\\pi\\varepsilon_0 \\varepsilon_r a$."
              ],
              "example": "For air-filled concentric spheres with $a = 0.05\\text{ m}$ and $b = 0.10\\text{ m}$: the numerator is $4\\pi(8.854\\times 10^{-12}) = 1.1126\\times 10^{-10}\\text{ F/m}$, and the denominator is $1/0.05 - 1/0.10 = 20 - 10 = 10\\text{ m}^{-1}$. Dividing yields $C = 1.1126\\times 10^{-11}\\text{ F} \\approx 11.13\\text{ pF}$.",
              "problem": "Two air-filled concentric conducting spheres have inner radius $a = 0.05\\text{ m}$ and outer shell inner radius $b = 0.10\\text{ m}$. Calculate their capacitance.",
              "answer": "**$11.13\\text{ pF}$**.",
              "walkthrough": "We are given two air-filled ($\\varepsilon_r = 1$) concentric conducting spheres with radii $a = 0.05\\text{ m}$ and $b = 0.10\\text{ m}$. Apply the concentric spherical capacitor formula $C = 4\\pi\\varepsilon_0 \\varepsilon_r / (1/a - 1/b)$.\nFirst, compute the numerator: $4\\pi\\varepsilon_0 = 4\\pi(8.854\\times 10^{-12}\\text{ F/m}) = 1.1126\\times 10^{-10}\\text{ F/m}$.\nNext, evaluate each reciprocal in the denominator: $1/a = 1/0.05\\text{ m} = 20\\text{ m}^{-1}$ and $1/b = 1/0.10\\text{ m} = 10\\text{ m}^{-1}$, so $1/a - 1/b = 20 - 10 = 10\\text{ m}^{-1}$.\nDivide the numerator by the denominator: $C = \\frac{1.1126\\times 10^{-10}\\text{ F/m}}{10\\text{ m}^{-1}} = 1.1126\\times 10^{-11}\\text{ F}$, which rounds to **$11.13\\text{ pF}$**."
            },
            {
              "label": "Isolated Conducting Sphere Capacitance",
              "eq": "C_{\\text{sphere}} = 4\\pi\\varepsilon_0 \\varepsilon_r R",
              "vars": [
                [
                  "$C_{\\text{sphere}}$",
                  "self-capacitance of a single isolated conducting sphere relative to infinity ($\\text{F}$)"
                ],
                [
                  "$R$",
                  "radius of the conducting sphere in meters ($\\text{m}$)"
                ],
                [
                  "$\\varepsilon_0, \\varepsilon_r$",
                  "free-space permittivity ($8.854\\times 10^{-12}\\text{ F/m}$) and relative permittivity of the surrounding medium"
                ]
              ],
              "steps": [
                "Convert the sphere's radius $R$ to meters (if a diameter is given, divide by $2$ first).",
                "Multiply $4\\pi\\varepsilon_0 \\varepsilon_r R$.",
                "Use a quick mental check in air: $4\\pi\\varepsilon_0 \\approx 111.3\\text{ pF/m}$, so every $9\\text{ cm}$ of radius provides about $10\\text{ pF}$."
              ],
              "variations": [
                "**Capacitance of the Earth:** Substituting Earth's radius $R \\approx 6.37\\times 10^6\\text{ m}$ in air gives only about $709\\,\\mu\\text{F}$, showing just how large $1\\text{ F}$ truly is.",
                "**Solving for radius $R$:** Rearrange to $R = C / (4\\pi\\varepsilon_0 \\varepsilon_r)$."
              ],
              "example": "A conducting sphere of radius $R = 9\\text{ cm} = 0.09\\text{ m}$ in air has $4\\pi\\varepsilon_0 = 1.1126\\times 10^{-10}\\text{ F/m}$, so $C = (1.1126\\times 10^{-10})(0.09) = 1.001\\times 10^{-11}\\text{ F} \\approx 10.01\\text{ pF}$.",
              "problem": "Calculate the self-capacitance of an isolated conducting sphere of radius $R = 9\\text{ cm}$ in air.",
              "answer": "**$10.01\\text{ pF}$**.",
              "walkthrough": "We are given a single isolated conducting sphere in air ($\\varepsilon_r = 1$) with radius $R = 9\\text{ cm}$. First convert the radius into meters: $R = 0.09\\text{ m}$.\nBecause the second conductor sits effectively at infinity, apply the isolated-sphere formula $C_{\\text{sphere}} = 4\\pi\\varepsilon_0 \\varepsilon_r R$.\nCompute the constant factor $4\\pi\\varepsilon_0 = 4\\pi(8.854\\times 10^{-12}\\text{ F/m}) = 1.1126\\times 10^{-10}\\text{ F/m}$.\nNow multiply by $R = 0.09\\text{ m}$: $C = (1.1126\\times 10^{-10}\\text{ F/m})(0.09\\text{ m}) = 1.0014\\times 10^{-11}\\text{ F}$. Converting to picofarads ($1\\text{ pF} = 10^{-12}\\text{ F}$) gives **$10.01\\text{ pF}$**."
            },
            {
              "label": "Total Energy Stored in a Capacitor",
              "eq": "W = \\frac{1}{2}CV^2 = \\frac{1}{2}QV = \\frac{Q^2}{2C}",
              "vars": [
                [
                  "$W$",
                  "total electrostatic energy stored inside the capacitor's electric field in joules ($\\text{J}$)"
                ],
                [
                  "$C$",
                  "capacitance in farads ($\\text{F}$)"
                ],
                [
                  "$V$",
                  "voltage across the capacitor plates in volts ($\\text{V}$)"
                ],
                [
                  "$Q$",
                  "stored charge on one plate ($Q = CV$), in coulombs ($\\text{C}$)"
                ]
              ],
              "steps": [
                "Choose the energy form that uses your two given quantities directly: use $\\frac{1}{2}CV^2$ for $(C, V)$, use $\\frac{1}{2}QV$ for $(Q, V)$, or use $Q^2/(2C)$ for $(Q, C)$.",
                "Convert $C$ to farads, $Q$ to coulombs, and $V$ to volts before multiplying.",
                "Evaluate $W$ in joules and compute $Q = CV$ if charge is also requested."
              ],
              "variations": [
                "**Battery stays connected ($V$ constant) when inserting a dielectric ($\\varepsilon_r$):** Capacitance multiplies by $\\varepsilon_r$, so $W = \\frac{1}{2}CV^2$ **increases** by $\\varepsilon_r$.",
                "**Battery disconnected first ($Q$ constant) when inserting a dielectric ($\\varepsilon_r$):** Capacitance still multiplies by $\\varepsilon_r$, so $W = Q^2/(2C)$ **decreases** by $1/\\varepsilon_r$."
              ],
              "example": "A $C = 20\\,\\mu\\text{F}$ capacitor charged to $V = 100\\text{ V}$ stores $W = 0.5(20\\times 10^{-6})(100^2) = 0.5(20\\times 10^{-6})(10{,}000) = 0.10\\text{ J}$, and holds charge $Q = (20\\times 10^{-6})(100) = 2.0\\times 10^{-3}\\text{ C} = 2.0\\text{ mC}$.",
              "trap": "Before deciding whether stored energy rises or falls during a physical change, always check whether the battery is **connected** (constant $V$) or **disconnected** (constant $Q$).",
              "problem": "A $20\\,\\mu\\text{F}$ capacitor is charged to $100\\text{ V}$. Find its stored energy $W$ and charge $Q$.",
              "answer": "$W = 0.10\\text{ J}$; $Q = 2.0\\text{ mC}$.",
              "walkthrough": "We are given capacitance $C = 20\\,\\mu\\text{F} = 20\\times 10^{-6}\\text{ F}$ and voltage $V = 100\\text{ V}$. Because $C$ and $V$ are known directly, use $W = \\frac{1}{2}CV^2$ for energy and $Q = CV$ for charge.\nFirst, square the voltage: $V^2 = (100\\text{ V})^2 = 10{,}000\\text{ V}^2$. Multiply out the energy: $W = 0.5(20\\times 10^{-6}\\text{ F})(10{,}000\\text{ V}^2) = (10\\times 10^{-6})(10^4) = 0.10\\text{ J}$.\nNext, find the stored charge on each plate: $Q = CV = (20\\times 10^{-6}\\text{ F})(100\\text{ V}) = 2.0\\times 10^{-3}\\text{ C} = 2.0\\text{ mC}$."
            },
            {
              "label": "Dielectric Insertion: Source Connected vs. Source Disconnected",
              "eq": "\\begin{aligned}\\text{Fixed }V:\\quad C' &= \\varepsilon_r C,\\; Q' = \\varepsilon_r Q,\\; W' = \\varepsilon_r W \\\\\\text{Fixed }Q:\\quad C' &= \\varepsilon_r C,\\; V' = \\frac{V}{\\varepsilon_r},\\; W' = \\frac{W}{\\varepsilon_r}\\end{aligned}",
              "diagram": {
                "id": "emag-capacitor-dielectric",
                "caption": "Sliding a dielectric slab between parallel plates polarizes internal dipoles and multiplies capacitance by the relative permittivity, increasing energy at fixed voltage but reducing energy at fixed charge."
              },
              "vars": [
                [
                  "$C', Q', V', W'$",
                  "new capacitance, charge, voltage, and stored energy after completely filling the air gap with a dielectric of relative permittivity $\\varepsilon_r$"
                ],
                [
                  "$\\text{Fixed }V$",
                  "source stays connected across the plates, holding voltage constant by supplying extra charge as capacitance rises"
                ],
                [
                  "$\\text{Fixed }Q$",
                  "source is disconnected beforehand, trapping the existing charge on the isolated plates so $Q$ cannot change"
                ]
              ],
              "steps": [
                "First check whether the voltage source remains **connected** (holding $V$ constant) or was **disconnected** (holding $Q$ constant).",
                "In both cases, replacing air with a dielectric of constant $\\varepsilon_r$ multiplies the capacitance by $\\varepsilon_r$, so $C' = \\varepsilon_r C$.",
                "Pick the energy formula containing the constant variable: use $W = \\frac{1}{2}CV^2$ at fixed $V$ (energy rises by $\\varepsilon_r$), or use $W = Q^2/(2C)$ at fixed $Q$ (energy drops by $1/\\varepsilon_r$)."
              ],
              "variations": [
                "**Electric field inside the gap:** At fixed $V$ and fixed plate spacing $d$, the electric field $E = V/d$ stays **unchanged**. At fixed $Q$, voltage drops to $V/\\varepsilon_r$, so $E$ also drops to $E/\\varepsilon_r$.",
                "**Pulling the plates apart instead:** Doubling $d$ cuts $C$ in half. At fixed $V$, stored energy drops to half; at fixed $Q$, both voltage and stored energy **double** because your hand does mechanical work pulling the oppositely charged plates apart."
              ],
              "example": "An air capacitor stores $W = 0.12\\text{ J}$. Sliding glass ($\\varepsilon_r = 3$) into the gap triples capacitance to $C' = 3C$. With the battery connected ($V$ fixed), $W' = 3(0.12) = 0.36\\text{ J}$. With the battery disconnected ($Q$ fixed), $W' = 0.12 / 3 = 0.04\\text{ J}$ because the electric field pulls the slab inward and does mechanical work.",
              "trap": "Never guess whether stored energy rises or falls until you identify which quantity—voltage $V$ or charge $Q$—is held fixed.",
              "problem": "An air-filled parallel-plate capacitor stores $0.12\\text{ J}$. A glass slab ($\\varepsilon_r = 3$) is slid completely between the plates. Find the new stored energy if (a) the battery stays connected, and (b) the battery was disconnected beforehand.",
              "answer": "(a) Battery connected ($V$ fixed): **$0.36\\text{ J}$** ($3\\times$); (b) Battery disconnected ($Q$ fixed): **$0.04\\text{ J}$** ($1/3\\times$).",
              "walkthrough": "We start with an air-filled capacitor storing initial energy $W = 0.12\\text{ J}$, and fill the entire gap with glass of relative permittivity $\\varepsilon_r = 3$. In both cases, inserting the dielectric triples the capacitance: $C' = \\varepsilon_r C = 3C$.\nFor part (a), the battery stays connected, so voltage $V$ remains constant. Choose $W = \\frac{1}{2}CV^2$: replacing $C$ with $3C$ multiplies the stored energy by $3$, giving $W' = 3W = 3(0.12\\text{ J}) = 0.36\\text{ J}$. (The battery pushes extra charge onto the plates to supply this energy.)\nFor part (b), the battery is disconnected beforehand, so the charge $Q$ is trapped on the isolated plates. Choose $W = Q^2/(2C)$: replacing $C$ with $3C$ in the denominator divides the energy by $3$, giving $W' = W/3 = \\frac{0.12\\text{ J}}{3} = 0.04\\text{ J}$. (The remaining $0.08\\text{ J}$ went into mechanical work pulling the dielectric slab into the gap.)"
            }
          ]
        }
      ]
    },
    {
      "id": "emag-magnetostatics",
      "heading": "4. Magnetostatics: Moving Charges, Wires & Magnetic Fields",
      "lead": "Stationary charges create electric fields, whereas **moving** charges (electric currents) create **magnetic fields**—and magnetic fields exert force only on other moving charges or currents.",
      "blocks": [
        {
          "type": "concept",
          "title": "Lorentz Force, Velocity Selector, Wire Force & Motor Loop Torque",
          "body": "A magnetic force always pushes **sideways**—perpendicular to both the particle's velocity and the magnetic field. Because a sideways force never pushes along the direction of motion, a magnetic field can bend a particle's path into a curve, yet it can **never** speed it up, slow it down, or do mechanical work on it.",
          "formulas": [
            {
              "label": "Lorentz Force on a Moving Charge",
              "eq": "\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})",
              "vars": [
                [
                  "$\\mathbf{F}$",
                  "total electromagnetic force on the moving particle in newtons ($\\text{N}$)"
                ],
                [
                  "$q$",
                  "particle charge with its $+$ or $-$ sign ($\\text{C}$); both a proton and an electron have magnitude $|q| = 1.602\\times 10^{-19}\\text{ C}$"
                ],
                [
                  "$\\mathbf{E}$",
                  "electric field intensity ($\\text{V/m}$)"
                ],
                [
                  "$\\mathbf{v}$",
                  "particle velocity vector in meters per second ($\\text{m/s}$)"
                ],
                [
                  "$\\mathbf{B}$",
                  "magnetic flux density in teslas ($\\text{T} = \\text{Wb/m}^2$)"
                ]
              ],
              "steps": [
                "Check whether an electric field $\\mathbf{E}$ is present; when only a magnetic field $\\mathbf{B}$ exists, the force magnitude is $F_m = |q| v B \\sin\\theta$.",
                "Find the angle $\\theta$ between the velocity vector $\\mathbf{v}$ and the magnetic field $\\mathbf{B}$.",
                "Use the right-hand rule for $\\mathbf{v} \\times \\mathbf{B}$ to find the force direction for a positive charge, and reverse that direction if $q$ is negative."
              ],
              "variations": [
                "**Circular orbit radius:** When $\\mathbf{v}$ is perpendicular to $\\mathbf{B}$ (with $E = 0$), the magnetic force acts as the centripetal force $mv^2/r = |q|vB$, yielding orbit radius $r = mv / (|q|B)$.",
                "**Motion along field lines:** If $\\mathbf{v}$ is parallel or antiparallel to $\\mathbf{B}$ ($\\theta = 0^\\circ$ or $180^\\circ$), $\\sin\\theta = 0$, so the magnetic force is **$0$**."
              ],
              "example": "A proton ($q = 1.602\\times 10^{-19}\\text{ C}$) enters $B = 0.50\\text{ T}$ perpendicularly ($\\theta = 90^\\circ$) at $v = 2.0\\times 10^6\\text{ m/s}$ with $E = 0$. First multiply $vB = (2.0\\times 10^6)(0.50) = 1.0\\times 10^6\\text{ T}\\cdot\\text{m/s}$, then multiply by $q$ to get $F = 1.602\\times 10^{-13}\\text{ N}$.",
              "trap": "Because the magnetic force is always perpendicular to velocity $\\mathbf{v}$, it **always does zero work** ($W_m = 0$) and can never change a particle's kinetic energy or speed.",
              "problem": "A proton ($q = 1.602\\times 10^{-19}\\text{ C}$) enters a uniform $B = 0.50\\text{ T}$ field at $v = 2\\times 10^6\\text{ m/s}$ perpendicular to $\\mathbf{B}$ ($E = 0$). Find the magnetic force magnitude and the kinetic energy change caused by the magnetic field.",
              "answer": "$F = 1.602 \\times 10^{-13}\\text{ N}$; kinetic energy change $= \\mathbf{0}$ (magnetic force does zero work).",
              "walkthrough": "We are given a proton of charge $q = 1.602\\times 10^{-19}\\text{ C}$ moving at speed $v = 2\\times 10^6\\text{ m/s}$ perpendicular ($\\theta = 90^\\circ$) to a magnetic field $B = 0.50\\text{ T}$, with no electric field ($E = 0$). The Lorentz force equation reduces to $F = |q|vB\\sin\\theta$.\nFirst, multiply the speed, field, and sine factor: $vB\\sin 90^\\circ = (2\\times 10^6\\text{ m/s})(0.50\\text{ T})(1) = 1.0\\times 10^6\\text{ T}\\cdot\\text{m/s}$.\nNext, multiply by the proton's charge: $F = (1.602\\times 10^{-19}\\text{ C})(1.0\\times 10^6\\text{ T}\\cdot\\text{m/s}) = 1.602\\times 10^{-13}\\text{ N}$.\nFinally, because $\\mathbf{F}_m = q(\\mathbf{v} \\times \\mathbf{B})$ is always perpendicular to the direction of motion $\\mathbf{v}$, the magnetic force performs zero work ($\\mathbf{F}_m \\cdot d\\mathbf{l} = 0$), so the proton's speed and kinetic energy change by exactly **$0$**."
            },
            {
              "label": "Velocity Selector (Balanced E and B Fields)",
              "eq": "v = \\frac{E}{B} \\quad (\\mathbf{E} \\perp \\mathbf{B} \\perp \\mathbf{v})",
              "vars": [
                [
                  "$v$",
                  "exact particle speed that travels straight through without bending ($\\text{m/s}$)"
                ],
                [
                  "$E$",
                  "electric field strength ($\\text{V/m}$)"
                ],
                [
                  "$B$",
                  "magnetic flux density perpendicular to $\\mathbf{E}$ in teslas ($\\text{T}$)"
                ]
              ],
              "steps": [
                "Confirm that $\\mathbf{E}$, $\\mathbf{B}$, and $\\mathbf{v}$ are mutually perpendicular and oriented so the electric force $qE$ opposes the magnetic force $qvB$.",
                "Convert $E$ to volts per meter ($\\text{V/m}$) and $B$ to teslas ($\\text{T}$).",
                "Set $qE = qvB$, cancel charge $q$, and divide $v = E / B$."
              ],
              "variations": [
                "**Finding required $E$ or $B$:** Rearrange directly to $E = vB$ or $B = E/v$.",
                "**Faster versus slower particles:** Particles faster than $E/B$ experience a stronger magnetic push ($qvB > qE$) and curve toward the magnetic force; slower particles curve toward the electric force."
              ],
              "example": "With crossed fields $E = 5{,}000\\text{ V/m}$ and $B = 0.05\\text{ T}$, only particles traveling at $v = 5{,}000 / 0.05 = 100{,}000\\text{ m/s} = 1.0\\times 10^5\\text{ m/s}$ pass straight through, regardless of their charge or mass.",
              "problem": "Crossed perpendicular fields $E = 5{,}000\\text{ V/m}$ and $B = 0.05\\text{ T}$ form a velocity selector. What particle speed passes straight through undeflected, and does the answer depend on particle mass or charge?",
              "answer": "**$1.0 \\times 10^5\\text{ m/s}$**; independent of both charge $q$ and mass $m$.",
              "walkthrough": "For a charged particle to fly straight through crossed perpendicular electric and magnetic fields without curving, the electric force magnitude ($|q|E$) must exactly balance the opposing magnetic force magnitude ($|q|vB$).\nSet the two forces equal: $|q|E = |q|vB$. Notice that charge $|q|$ cancels from both sides—and mass $m$ never enters the equation—leaving $v = E / B$.\nSubstitute $E = 5{,}000\\text{ V/m}$ and $B = 0.05\\text{ T}$: $v = \\frac{5{,}000\\text{ V/m}}{0.05\\text{ T}} = 100{,}000\\text{ m/s} = 1.0\\times 10^5\\text{ m/s}$. Because neither $q$ nor $m$ remains in $v = E/B$, the selected speed is completely independent of particle charge and mass."
            },
            {
              "label": "Magnetic Force on a Straight Current Wire",
              "eq": "\\mathbf{F} = I\\mathbf{L} \\times \\mathbf{B}, \\quad F = I L B \\sin\\theta",
              "vars": [
                [
                  "$\\mathbf{F}, F$",
                  "sideways magnetic force acting on the conductor in newtons ($\\text{N}$)"
                ],
                [
                  "$I$",
                  "steady electric current flowing through the wire in amperes ($\\text{A}$)"
                ],
                [
                  "$\\mathbf{L}, L$",
                  "straight wire length inside the field, pointing in the direction of conventional current ($\\text{m}$)"
                ],
                [
                  "$\\mathbf{B}, B$",
                  "uniform magnetic flux density in teslas ($\\text{T}$)"
                ],
                [
                  "$\\theta$",
                  "angle between the wire current direction and the magnetic field lines"
                ]
              ],
              "steps": [
                "Convert wire length $L$ to meters, current $I$ to amperes, and flux density $B$ to teslas.",
                "Identify the angle $\\theta$ between the current vector and the magnetic field ($\\theta = 90^\\circ$ when they are perpendicular).",
                "Multiply $F = ILB\\sin\\theta$ and use the right-hand rule for $\\mathbf{L} \\times \\mathbf{B}$ to determine the push direction."
              ],
              "variations": [
                "**Force per unit length:** Divide both sides by $L$ to get $F/L = IB\\sin\\theta$ in newtons per meter ($\\text{N/m}$).",
                "**Force between two long parallel wires:** Wires carrying currents in the **same** direction attract each other, while **opposite** currents repel, with force per unit length $F/L = \\mu_0 I_1 I_2 / (2\\pi d)$."
              ],
              "example": "A $0.40\\text{ m}$ wire carrying $I = 15\\text{ A}$ perpendicular ($\\theta = 90^\\circ$) to $B = 0.80\\text{ T}$ has product $IL = (15)(0.40) = 6.0\\text{ A}\\cdot\\text{m}$, giving $F = (6.0)(0.80)(1) = 4.8\\text{ N}$.",
              "problem": "A $0.40\\text{ m}$ straight wire carries $15\\text{ A}$ perpendicular to a uniform $0.80\\text{ T}$ magnetic field. Find the sideways magnetic force on the wire.",
              "answer": "**$4.8\\text{ N}$**.",
              "walkthrough": "We are given a straight conductor of length $L = 0.40\\text{ m}$ carrying current $I = 15\\text{ A}$ at angle $\\theta = 90^\\circ$ (perpendicular) to a uniform magnetic field $B = 0.80\\text{ T}$. All inputs are already in International System of Units (SI) form, so apply $F = ILB\\sin\\theta$.\nFirst, multiply current by wire length: $IL = (15\\text{ A})(0.40\\text{ m}) = 6.0\\text{ A}\\cdot\\text{m}$.\nNext, multiply by the magnetic flux density $B = 0.80\\text{ T}$ and $\\sin 90^\\circ = 1$: $F = (6.0\\text{ A}\\cdot\\text{m})(0.80\\text{ T})(1) = 4.8\\text{ N}$."
            },
            {
              "label": "Torque on a Flat Current-Carrying Coil Loop",
              "eq": "\\boldsymbol{\\tau} = N I \\mathbf{A} \\times \\mathbf{B}, \\quad \\tau = N I A B \\sin\\alpha",
              "vars": [
                [
                  "$\\boldsymbol{\\tau}, \\tau$",
                  "twisting torque turning the current loop in newton-meters ($\\text{N}\\cdot\\text{m}$)"
                ],
                [
                  "$N$",
                  "number of wire turns wound around the coil"
                ],
                [
                  "$I$",
                  "electric current flowing through each turn ($\\text{A}$)"
                ],
                [
                  "$\\mathbf{A}, A$",
                  "flat area of one loop ($\\text{m}^2$), with area vector $\\mathbf{A}$ pointing **perpendicular** (normal) to the face of the coil"
                ],
                [
                  "$\\alpha$",
                  "angle between the coil's **area normal vector $\\mathbf{A}$** and the magnetic field $\\mathbf{B}$"
                ]
              ],
              "steps": [
                "Calculate the area $A$ of one loop in square meters (width times height for a rectangle, or $\\pi r^2$ for a circle).",
                "Carefully determine angle $\\alpha$ between the coil's **normal vector $\\mathbf{A}$** and $\\mathbf{B}$. If a problem instead gives the angle $\\beta$ between the flat coil plane and $\\mathbf{B}$, convert via $\\alpha = 90^\\circ - \\beta$ (so $\\sin\\alpha = \\cos\\beta$).",
                "Multiply $\\tau = NIAB\\sin\\alpha$ to obtain the torque in $\\text{N}\\cdot\\text{m}$."
              ],
              "variations": [
                "**Magnetic dipole moment of a coil:** Defining magnetic moment $m = NIA$ (in $\\text{A}\\cdot\\text{m}^2$) condenses the equation to $\\tau = mB\\sin\\alpha$.",
                "**Maximum torque orientation:** Torque reaches its maximum $\\tau_{\\max} = NIAB$ when $\\alpha = 90^\\circ$, which happens when the **flat face of the coil lies parallel** to $\\mathbf{B}$."
              ],
              "example": "A $50$-turn coil of area $A = 0.02\\text{ m}^2$ carrying $I = 4\\text{ A}$ in $B = 0.50\\text{ T}$ with its flat plane parallel to $\\mathbf{B}$ has normal angle $\\alpha = 90^\\circ$. Here $NI = 200\\text{ A-t}$ and $AB = 0.01\\text{ Wb}$, giving $\\tau = (200)(0.01)(1) = 2.0\\text{ N}\\cdot\\text{m}$.",
              "trap": "Torque is **maximum** when the flat plane of the coil is **parallel** to $\\mathbf{B}$, because the coil's normal arrow $\\mathbf{A}$ is then perpendicular ($90^\\circ$) to $\\mathbf{B}$.",
              "problem": "A $50$-turn flat coil of area $0.02\\text{ m}^2$ carries $4\\text{ A}$ inside a $0.50\\text{ T}$ field. Find the torque when the flat plane of the coil lies **parallel** to $\\mathbf{B}$, and when it lies **perpendicular** to $\\mathbf{B}$.",
              "answer": "**$2.0\\text{ N}\\cdot\\text{m}$** (maximum) when parallel to $\\mathbf{B}$; **$0$** when perpendicular to $\\mathbf{B}$.",
              "walkthrough": "We are given a flat coil with $N = 50$ turns, loop area $A = 0.02\\text{ m}^2$, current $I = 4\\text{ A}$, and uniform field $B = 0.50\\text{ T}$. The torque equation is $\\tau = NIAB\\sin\\alpha$, where $\\alpha$ is measured between the coil's **normal** vector $\\mathbf{A}$ and $\\mathbf{B}$—not between the flat plane and $\\mathbf{B}$.\nFirst, calculate the maximum torque factor $NIAB$: multiply $NI = (50)(4\\text{ A}) = 200\\text{ A-t}$ and $AB = (0.02\\text{ m}^2)(0.50\\text{ T}) = 0.01\\text{ Wb}$, so $NIAB = (200)(0.01) = 2.0\\text{ N}\\cdot\\text{m}$.\nWhen the flat plane of the coil lies **parallel** to $\\mathbf{B}$, its perpendicular normal vector sits at $\\alpha = 90^\\circ$ to $\\mathbf{B}$, giving $\\sin 90^\\circ = 1$ and $\\tau = 2.0(1) = 2.0\\text{ N}\\cdot\\text{m}$.\nWhen the flat plane lies **perpendicular** to $\\mathbf{B}$, its normal vector points straight along $\\mathbf{B}$ ($\\alpha = 0^\\circ$), so $\\sin 0^\\circ = 0$ and $\\tau = 0$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Ampere's Law & Standard Magnetic Fields ($H$ and $B$)",
          "body": "**Ampere's Circuital Law** states that summing the magnetic field intensity $H$ around any closed path equals the total electric current piercing through the interior of that loop ($I_{\\text{enc}}$). Use it to derive the magnetic fields of wires, solenoids, and toroids.",
          "formulas": [
            {
              "label": "Ampere's Law & Core Material Relation",
              "eq": "\\begin{aligned}\\oint \\mathbf{H} \\cdot d\\mathbf{l} &= I_{\\text{enc}} \\\\\\mathbf{B} &= \\mu_0 \\mu_r \\mathbf{H}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{H}$",
                  "magnetic field intensity: the magnetizing drive produced by current alone, in ampere-turns per meter ($\\text{A-t/m}$), independent of core material"
                ],
                [
                  "$I_{\\text{enc}}$",
                  "net electric current piercing through the closed Amperian loop ($\\text{A}$)"
                ],
                [
                  "$\\mathbf{B}$",
                  "magnetic flux density established inside the material, in teslas ($\\text{T}$)"
                ],
                [
                  "$\\mu_0$",
                  "permeability of free space, equal to $4\\pi \\times 10^{-7}\\text{ H/m}$"
                ],
                [
                  "$\\mu_r$",
                  "relative permeability of the material ($1$ for air or vacuum; hundreds to thousands for ferromagnetic iron and steel)"
                ]
              ],
              "steps": [
                "Choose a closed path that follows the magnetic field lines and count the net enclosed current $I_{\\text{enc}}$ (for an $N$-turn coil carrying current $I$, $I_{\\text{enc}} = NI$).",
                "Divide $I_{\\text{enc}}$ by the closed path length $l$ to obtain $H = I_{\\text{enc}} / l$ in $\\text{A-t/m}$.",
                "Multiply $H$ by $\\mu_0 \\mu_r$ to convert field intensity $H$ into magnetic flux density $B$ in teslas."
              ],
              "variations": [
                "**Finding $H$ from a known $B$:** Divide directly via $H = B / (\\mu_0 \\mu_r)$.",
                "**Multiple currents inside one loop:** Subtract currents flowing in opposite directions through the loop—only the algebraic **net** enclosed current enters Ampere's Law."
              ],
              "example": "A steel core with $\\mu_r = 500$ experiences $H = 200\\text{ A-t/m}$. Multiplying $\\mu_r H = (500)(200) = 100{,}000 = 10^5\\text{ A-t/m}$, then multiplying by $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$, yields $B = 4\\pi\\times 10^{-2} \\approx 0.1257\\text{ T}$.",
              "problem": "A steel core with relative permeability $\\mu_r = 500$ experiences magnetic field intensity $H = 200\\text{ A-t/m}$. Calculate the magnetic flux density $B$ inside the steel.",
              "answer": "**$0.1257\\text{ T}$**.",
              "walkthrough": "We are given a steel core with relative permeability $\\mu_r = 500$ under magnetic field intensity $H = 200\\text{ A-t/m}$, and we need the resulting magnetic flux density $B$. Use the constitutive magnetic relation $B = \\mu_0 \\mu_r H$ with free-space permeability $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$.\nFirst, multiply the relative permeability and field intensity: $\\mu_r H = (500)(200\\text{ A-t/m}) = 100{,}000\\text{ A-t/m} = 1.0\\times 10^5\\text{ A-t/m}$.\nNow multiply by $\\mu_0$: $B = (4\\pi\\times 10^{-7}\\text{ H/m})(1.0\\times 10^5\\text{ A-t/m}) = 4\\pi\\times 10^{-2}\\text{ T} \\approx 0.1257\\text{ T}$."
            },
            {
              "label": "Magnetic Field Around a Long Straight Wire",
              "eq": "H_{\\text{wire}} = \\frac{I}{2\\pi r}, \\quad B_{\\text{wire}} = \\frac{\\mu_0 \\mu_r I}{2\\pi r}",
              "vars": [
                [
                  "$H_{\\text{wire}}, B_{\\text{wire}}$",
                  "magnetic field intensity ($\\text{A-t/m}$) and magnetic flux density ($\\text{T}$) circling around the wire"
                ],
                [
                  "$I$",
                  "electric current flowing through the straight conductor ($\\text{A}$)"
                ],
                [
                  "$r$",
                  "radial distance measured from the **center** of the wire to the test point ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Find the radial distance $r$ from the **center** of the wire in meters; if a problem specifies distance from the outer surface, add the wire's own radius first.",
                "Divide $I$ by the circular path circumference $2\\pi r$ to get $H = I / (2\\pi r)$.",
                "Multiply by $\\mu_0 \\mu_r$ to obtain $B$ in teslas, and apply the right-hand thumb rule (thumb along $I$, fingers curl along $B$)."
              ],
              "variations": [
                "**Distance measured from the wire surface:** Add wire radius $a$ to surface clearance $d$ to get $r = a + d$.",
                "**Inside a solid round wire ($r < a$):** Only the fractional area $(r^2/a^2)$ of current is enclosed inside radius $r$, so $H_{\\text{in}} = I r / (2\\pi a^2)$ grows linearly from zero at the center."
              ],
              "example": "A wire of radius $1\\text{ cm}$ carries $I = 20\\text{ A}$ in air. At $4\\text{ cm}$ outside its surface, the center-to-point distance is $r = 1 + 4 = 5\\text{ cm} = 0.05\\text{ m}$. The circumference is $2\\pi(0.05) = 0.31416\\text{ m}$, giving $H = 20 / 0.31416 \\approx 63.66\\text{ A-t/m}$ and $B = (4\\pi\\times 10^{-7})(63.662) = 8.0\\times 10^{-5}\\text{ T} = 80\\,\\mu\\text{T}$.",
              "trap": "Always measure $r$ from the wire's **center axis**, never from its outer surface.",
              "problem": "A long straight wire of radius $1\\text{ cm}$ carries $20\\text{ A}$ in air. Find $H$ and $B$ at a point $4\\text{ cm}$ from the wire's **outer surface**.",
              "answer": "$H \\approx 63.66\\text{ A-t/m}$; $B = 80\\,\\mu\\text{T}$.",
              "walkthrough": "We are given a straight wire of radius $a = 1\\text{ cm}$ carrying $I = 20\\text{ A}$ in air ($\\mu_r = 1$), and asked for the field $4\\text{ cm}$ beyond the outer surface. Because Ampere's Law measures radius from the conductor's center axis, first add the wire radius to the surface distance: $r = 1\\text{ cm} + 4\\text{ cm} = 5\\text{ cm} = 0.05\\text{ m}$.\nCompute the circular Amperian path length: $2\\pi r = 2\\pi(0.05\\text{ m}) = 0.10\\pi \\approx 0.31416\\text{ m}$. Divide current by this circumference: $H = \\frac{20\\text{ A}}{0.31416\\text{ m}} \\approx 63.66\\text{ A-t/m}$.\nNow convert to magnetic flux density using $B = \\mu_0 H$ (notice how $2\\pi$ cancels cleanly against $4\\pi$): $B = \\frac{(4\\pi\\times 10^{-7}\\text{ H/m})(20\\text{ A})}{2\\pi(0.05\\text{ m})} = \\frac{2\\times 10^{-7}(20)}{0.05} = 8.0\\times 10^{-5}\\text{ T} = 80\\,\\mu\\text{T}$."
            },
            {
              "label": "Magnetic Field Inside a Long Solenoid",
              "eq": "H_{\\text{solenoid}} = \\frac{N I}{l}, \\quad B_{\\text{solenoid}} = \\frac{\\mu_0 \\mu_r N I}{l}",
              "diagram": {
                "id": "emag-right-hand-solenoid",
                "caption": "Curling your right-hand fingers along the coil current makes your thumb point along the nearly uniform magnetic field inside a long solenoid."
              },
              "vars": [
                [
                  "$H_{\\text{solenoid}}, B_{\\text{solenoid}}$",
                  "nearly uniform axial magnetic field intensity ($\\text{A-t/m}$) and flux density ($\\text{T}$) inside a long tightly wound coil"
                ],
                [
                  "$N$",
                  "total number of wire turns along the solenoid"
                ],
                [
                  "$I$",
                  "electric current flowing through the wire ($\\text{A}$)"
                ],
                [
                  "$l$",
                  "total axial length of the solenoid in meters ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Convert the solenoid length $l$ to meters and multiply total turns $N$ by current $I$ to find total ampere-turns.",
                "Divide $NI / l$ to obtain $H$ in $\\text{A-t/m}$—notice that the solenoid's cross-sectional radius does not affect the center field.",
                "Multiply $H$ by $\\mu_0 \\mu_r$ to obtain flux density $B$ in teslas."
              ],
              "variations": [
                "**When turns per meter ($n = N/l$) is given:** Substitute directly into $H = nI$ and $B = \\mu_0 \\mu_r n I$.",
                "**At the exact open end of a long solenoid:** Because field lines flare outward at the opening, the axial field at the open face drops to exactly **half** of the interior value: $B_{\\text{end}} = \\frac{1}{2}\\mu_0 \\mu_r NI / l$."
              ],
              "example": "An air-core solenoid ($\\mu_r = 1$) with $N = 400$ turns over $l = 0.25\\text{ m}$ carrying $I = 2.5\\text{ A}$ has $NI = 1{,}000\\text{ A-t}$. Dividing by $0.25\\text{ m}$ gives $H = 4{,}000\\text{ A-t/m}$, and multiplying by $\\mu_0 = 4\\pi\\times 10^{-7}$ yields $B \\approx 5.027\\times 10^{-3}\\text{ T} = 5.027\\text{ mT}$.",
              "problem": "An air-core solenoid has $400$ turns over length $0.25\\text{ m}$ and carries $2.5\\text{ A}$. Find $H$ and $B$ near the center of the solenoid.",
              "answer": "$H = 4{,}000\\text{ A-t/m}$; $B \\approx 5.027\\text{ mT}$.",
              "walkthrough": "We are given an air-core solenoid ($\\mu_r = 1$) with $N = 400$ turns, axial length $l = 0.25\\text{ m}$, and current $I = 2.5\\text{ A}$. Near the center of a long solenoid, the magnetic field is uniform and follows $H = NI / l$ and $B = \\mu_0 \\mu_r H$.\nFirst, multiply turns by current to find total magnetomotive drive: $NI = (400)(2.5\\text{ A}) = 1{,}000\\text{ A-t}$.\nDivide by the solenoid length: $H = \\frac{1{,}000\\text{ A-t}}{0.25\\text{ m}} = 4{,}000\\text{ A-t/m}$.\nFinally, multiply by free-space permeability $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$: $B = (4\\pi\\times 10^{-7}\\text{ H/m})(4{,}000\\text{ A-t/m}) = 1.6\\pi\\times 10^{-3}\\text{ T} \\approx 5.027\\times 10^{-3}\\text{ T} = 5.027\\text{ mT}$."
            },
            {
              "label": "Magnetic Field Inside a Donut-Shaped Toroid",
              "eq": "H_{\\text{toroid}} = \\frac{N I}{2\\pi r}, \\quad B_{\\text{toroid}} = \\frac{\\mu_0 \\mu_r N I}{2\\pi r}",
              "vars": [
                [
                  "$H_{\\text{toroid}}, B_{\\text{toroid}}$",
                  "circular magnetic field intensity ($\\text{A-t/m}$) and flux density ($\\text{T}$) confined inside the donut-shaped core"
                ],
                [
                  "$N, I$",
                  "total wire turns wound around the toroid and the current in each turn ($\\text{A}$)"
                ],
                [
                  "$r$",
                  "radial distance from the toroid's central hole to the chosen point inside the core ($\\text{m}$)"
                ]
              ],
              "steps": [
                "Confirm that the evaluation point lies **inside** the core material; outside the toroid (both in the center hole and beyond the outer wall), $H = 0$.",
                "Select the specific radius $r$ asked for—or compute the mean radius $r_m = (r_{\\text{in}} + r_{\\text{out}})/2$ when an average core field is requested.",
                "Evaluate $H = NI / (2\\pi r)$ and multiply by $\\mu_0 \\mu_r$ if flux density $B$ is needed."
              ],
              "variations": [
                "**Where the field is strongest inside the core:** Because $r$ sits in the denominator, $H$ is **strongest at the inner radius** (smallest circumference) and weakest at the outer radius.",
                "**Outside the toroid:** Any loop drawn in the center hole encloses zero wires, and any loop drawn outside the outer rim encloses equal incoming and outgoing currents (net $I_{\\text{enc}} = 0$), so $H = 0$ everywhere outside."
              ],
              "example": "A $300$-turn toroid carrying $I = 2.0\\text{ A}$ has $NI = 600\\text{ A-t}$. At mean radius $r = 0.10\\text{ m}$, $2\\pi r = 0.6283\\text{ m}$ and $H = 600 / 0.6283 \\approx 954.9\\text{ A-t/m}$. At inner radius $r = 0.08\\text{ m}$, $2\\pi r = 0.5027\\text{ m}$ and $H = 600 / 0.5027 \\approx 1{,}194\\text{ A-t/m}$ (stronger).",
              "trap": "Unlike a long straight solenoid, the magnetic field inside a toroid is **not** uniform—it peaks at the **inner** radius where $r$ is smallest.",
              "problem": "A $300$-turn toroid carries $2.0\\text{ A}$ with inner core radius $0.08\\text{ m}$ and mean radius $0.10\\text{ m}$. Find $H$ at the mean radius and at the inner radius, and state where the field is strongest.",
              "answer": "$H(0.10\\text{ m}) \\approx 954.9\\text{ A-t/m}$; $H(0.08\\text{ m}) \\approx 1{,}194\\text{ A-t/m}$ (**strongest at the inner radius**).",
              "walkthrough": "We are given a toroid with $N = 300$ turns carrying $I = 2.0\\text{ A}$, evaluated at two interior radii: mean radius $r_m = 0.10\\text{ m}$ and inner radius $r_{\\text{in}} = 0.08\\text{ m}$. By Ampere's Law inside a toroid, every circular path of radius $r$ encloses all $NI$ ampere-turns, giving $H = NI / (2\\pi r)$.\nFirst, multiply turns by current: $NI = (300)(2.0\\text{ A}) = 600\\text{ A-t}$.\nAt the mean radius ($r = 0.10\\text{ m}$), the circular path length is $2\\pi(0.10\\text{ m}) = 0.62832\\text{ m}$, so $H(0.10\\text{ m}) = \\frac{600\\text{ A-t}}{0.62832\\text{ m}} \\approx 954.9\\text{ A-t/m}$.\nAt the inner radius ($r = 0.08\\text{ m}$), the shorter path length is $2\\pi(0.08\\text{ m}) = 0.50265\\text{ m}$, giving $H(0.08\\text{ m}) = \\frac{600\\text{ A-t}}{0.50265\\text{ m}} \\approx 1{,}194\\text{ A-t/m}$. Because $r$ sits in the denominator, the magnetic field is always **strongest at the inner radius**."
            },
            {
              "label": "Magnetic Dipole ($1/R^3$) & Helmholtz Coils",
              "eq": "\\begin{aligned}B_{\\text{dipole}} &\\propto \\frac{m}{R^3} \\quad (\\text{far field}) \\\\B_{\\text{Helmholtz}} &= \\left(\\frac{4}{5}\\right)^{3/2}\\frac{\\mu_0 N I}{R} \\approx 0.7155\\,\\frac{\\mu_0 N I}{R}\\end{aligned}",
              "vars": [
                [
                  "$B_{\\text{dipole}}$",
                  "far-field magnetic flux density of a small bar magnet or tiny current loop ($\\text{T}$)"
                ],
                [
                  "$m$",
                  "magnetic dipole moment ($m = NIA$ for a flat current loop, in $\\text{A}\\cdot\\text{m}^2$)"
                ],
                [
                  "$R$",
                  "far-field distance from the dipole (top equation) or the common coil radius and spacing of Helmholtz coils (bottom equation), in meters ($\\text{m}$)"
                ],
                [
                  "$N, I$",
                  "turns **per individual coil** and current flowing in each of the two identical Helmholtz coils ($\\text{A}$)"
                ]
              ],
              "steps": [
                "For a far-field **magnetic dipole** scaling problem, compare distances using the inverse-cube ratio $(R_1 / R_2)^3$.",
                "For **Helmholtz coils** (two identical circular coils separated by a distance equal to their own radius $R$), substitute turns per coil $N$, current $I$, and radius $R$ into $B = (4/5)^{3/2} \\mu_0 NI / R$.",
                "Verify that both coils carry current in the **same** rotational direction so their magnetic fields add rather than cancel at the midpoint."
              ],
              "variations": [
                "**Dipole inverse-cube decay:** Doubling distance $R$ away from a magnetic dipole drops $B$ to $1/2^3 = 1/8$—much faster than the $1/r^2$ decay of a single electric charge.",
                "**Why engineers build Helmholtz coils:** Setting coil separation equal to coil radius ($d = R$) cancels the field's curvature at the center, creating a highly **uniform** magnetic field region for instrument calibration."
              ],
              "example": "Two Helmholtz coils each have $N = 100$ turns, radius and spacing $R = 0.10\\text{ m}$, and $I = 2.0\\text{ A}$. First compute $\\mu_0 NI / R = (4\\pi\\times 10^{-7})(100)(2.0)/0.10 = 2.5133\\times 10^{-3}\\text{ T}$, then multiply by $(4/5)^{3/2} = 0.71554$ to get $B \\approx 1.798\\text{ mT}$.",
              "problem": "Two identical Helmholtz coils ($N = 100$ turns each, radius and spacing $R = 0.10\\text{ m}$) carry $2.0\\text{ A}$ in the same sense. Compute the uniform center field $B$, and state what happens to a far-away magnetic dipole's field when distance $R$ doubles.",
              "answer": "Helmholtz $B \\approx 1.798\\text{ mT}$; doubling distance cuts a dipole field to **$1/8$** ($1/R^3$).",
              "walkthrough": "We are given a pair of Helmholtz coils with $N = 100$ turns per coil, radius and spacing $R = 0.10\\text{ m}$, and current $I = 2.0\\text{ A}$ in the same direction. Apply the midpoint Helmholtz equation $B = (4/5)^{3/2}\\mu_0 NI / R$.\nFirst, evaluate the geometric factor $(4/5)^{3/2} = (0.8)^{1.5} = 0.8\\sqrt{0.8} \\approx 0.71554$.\nNext, compute the magnetic factor $\\mu_0 NI / R = \\frac{(4\\pi\\times 10^{-7}\\text{ H/m})(100)(2.0\\text{ A})}{0.10\\text{ m}} = \\frac{2.5133\\times 10^{-4}}{0.10} = 2.5133\\times 10^{-3}\\text{ T}$.\nMultiply the two factors together: $B = (0.71554)(2.5133\\times 10^{-3}\\text{ T}) \\approx 1.798\\times 10^{-3}\\text{ T} = 1.798\\text{ mT}$.\nFor the far-field magnetic dipole, flux density decays with the cube of distance ($B \\propto 1/R^3$). Doubling $R$ multiplies the denominator by $2^3 = 8$, reducing the field to **$1/8$** of its original strength."
            }
          ]
        }
      ]
    },
    {
      "id": "emag-circuits-losses",
      "heading": "5. Magnetic Circuits (SI & CGS) & Core Losses",
      "lead": "As a practical Ohm's Law analogy—not a literal electric circuit—you can treat coil excitation as magnetic 'voltage' (magnetomotive force, MMF) driving magnetic 'current' (flux) against the core's magnetic 'resistance' (reluctance). Keep in mind that real magnetic flux does not flow like electrons, and iron cores saturate at high flux density.",
      "blocks": [
        {
          "type": "table",
          "caption": "Magnetic Circuits: SI (MKS) vs. CGS Side-by-Side",
          "headers": [
            "Quantity & Ohm's Analogy",
            "SI (MKS) Formula & Unit",
            "CGS Formula & Unit",
            "Exact Conversion"
          ],
          "rows": [
            [
              "**Magnetomotive Force, MMF ($\\mathcal{F}$)** (analogous to Voltage)",
              "$\\mathcal{F} = N I$ (Ampere-turns, **A-t**)",
              "$\\mathcal{F} = 0.4\\pi N I$ (**Gilberts, Gb**)",
              "$1\\text{ A-t} = 0.4\\pi\\text{ Gb}$"
            ],
            [
              "**Reluctance ($\\mathcal{R}$)** (analogous to Resistance)",
              "$\\mathcal{R} = \\dfrac{l}{\\mu_0 \\mu_r A}$ ($\\text{A-t/Wb}$)",
              "$\\mathcal{R} = \\dfrac{l_{\\text{cm}}}{\\mu_r A_{\\text{cm}^2}}$ ($\\text{Gb/Mx}$)",
              "Series: $\\mathcal{R}_{\\text{tot}} = \\mathcal{R}_{\\text{core}} + \\mathcal{R}_{\\text{gap}}$"
            ],
            [
              "**Magnetic Flux ($\\Phi$)** (analogous to Current)",
              "$\\Phi = \\dfrac{\\mathcal{F}}{\\mathcal{R}}$ (**Webers, Wb**)",
              "$\\Phi = \\dfrac{\\mathcal{F}}{\\mathcal{R}}$ (**Maxwells, Mx**)",
              "$1\\text{ Wb} = 10^8\\text{ Mx}$"
            ],
            [
              "**Flux Density ($B$)** (flux per unit area)",
              "$B = \\dfrac{\\Phi}{A}$ (**Teslas, T**)",
              "$B = \\dfrac{\\Phi}{A_{\\text{cm}^2}}$ (**Gauss, G**)",
              "$1\\text{ T} = 10^4\\text{ G}$"
            ],
            [
              "**Field Intensity ($H$)** (MMF per unit length)",
              "$H = \\dfrac{N I}{l}$ ($\\text{A-t/m}$)",
              "$H = \\dfrac{B}{\\mu_r}$ (**Oersteds, Oe**; in air, $H_{\\text{Oe}} = B_{\\text{G}}$)",
              "$1\\text{ A-t/m} = 4\\pi \\times 10^{-3}\\text{ Oe}$"
            ]
          ],
          "vars": [
            [
              "$N, I$",
              "number of wire turns in the coil and electric current in amperes ($\\text{A}$)"
            ],
            [
              "$l, A$",
              "mean magnetic path length ($\\text{m}$ in SI; $\\text{cm}$ in CGS) and core cross-sectional area ($\\text{m}^2$ in SI; $\\text{cm}^2$ in CGS)"
            ],
            [
              "$\\mu_r$",
              "relative permeability of the core steel (or $1$ across an air gap)"
            ]
          ],
          "note": "Remember the limit of this Ohm's Law analogy: magnetic flux is a static field pattern rather than moving particles, and unlike an ideal linear resistor, real iron cores lose permeability as they saturate at high flux density.",
          "problem": "Convert a magnetic flux of $2.5\\times 10^{-4}\\text{ Wb}$, a flux density of $0.80\\text{ T}$, and an MMF of $500\\text{ A-t}$ from SI units into CGS units (Maxwells, Gauss, and Gilberts).",
          "answer": "$25{,}000\\text{ Mx}$, $8{,}000\\text{ G}$, and $628.32\\text{ Gb}$.",
          "walkthrough": "We need to convert three magnetic quantities from International System of Units (SI) values into centimeter-gram-second (CGS) units using their exact conversion factors.\nFirst, convert magnetic flux using $1\\text{ Wb} = 10^8\\text{ Mx}$: $\\Phi = (2.5\\times 10^{-4}\\text{ Wb})(10^8\\text{ Mx/Wb}) = 2.5\\times 10^4\\text{ Mx} = 25{,}000\\text{ Mx}$.\nSecond, convert magnetic flux density using $1\\text{ T} = 10^4\\text{ G}$: $B = (0.80\\text{ T})(10^4\\text{ G/T}) = 8{,}000\\text{ G}$.\nThird, convert magnetomotive force (MMF) using $1\\text{ A-t} = 0.4\\pi\\text{ Gb} \\approx 1.25664\\text{ Gb}$: $\\mathcal{F} = (500\\text{ A-t})(0.4\\pi\\text{ Gb/A-t}) = 200\\pi\\text{ Gb} \\approx 628.32\\text{ Gb}$."
        },
        {
          "type": "concept",
          "title": "Magnetic Circuit Formulas (MMF, Reluctance with Air Gap, Flux & $B$)",
          "body": "Follow these three step-by-step formulas in order to solve any series steel-core and air-gap magnetic circuit problem in either International System of Units (SI) or centimeter-gram-second (CGS) units.",
          "formulas": [
            {
              "label": "Magnetomotive Force (MMF, SI & CGS)",
              "eq": "\\begin{aligned}\\mathcal{F}_{\\text{SI}} &= N I \\;\\;(\\text{A-t}) \\\\\\mathcal{F}_{\\text{CGS}} &= 0.4\\pi N I \\;\\;(\\text{Gilberts, Gb})\\end{aligned}",
              "vars": [
                [
                  "$\\mathcal{F}_{\\text{SI}}$",
                  "magnetomotive force (MMF) in SI units, expressed in ampere-turns ($\\text{A-t}$)"
                ],
                [
                  "$\\mathcal{F}_{\\text{CGS}}$",
                  "magnetomotive force in CGS units, expressed in gilberts ($\\text{Gb}$)"
                ],
                [
                  "$N$",
                  "number of wire turns in the energizing coil"
                ],
                [
                  "$I$",
                  "electric current flowing through the coil in amperes ($\\text{A}$)"
                ]
              ],
              "steps": [
                "Multiply coil turns $N$ by coil current $I$ to obtain the SI magnetomotive force (MMF) in ampere-turns ($\\text{A-t}$).",
                "If the problem uses CGS units (gilberts, maxwells, gauss, and centimeters), multiply $NI$ by $0.4\\pi$ (about $1.2566$) to obtain gilberts.",
                "When two coils are wound on the same core, add their MMFs if their fluxes aid each other, or subtract them if they oppose."
              ],
              "variations": [
                "**Converting gilberts back to ampere-turns:** Divide gilberts by $0.4\\pi$ (which is the same as multiplying by $0.7958$).",
                "**Solving for required coil current:** Once you compute total required MMF from $\\mathcal{F} = \\Phi \\mathcal{R}_{\\text{tot}}$, divide by turns to get $I = \\mathcal{F} / N$."
              ],
              "example": "A $250$-turn coil carrying $I = 2.0\\text{ A}$ develops $\\mathcal{F}_{\\text{SI}} = 250 \\times 2.0 = 500\\text{ A-t}$. Multiplying by $0.4\\pi$ converts this to CGS units: $\\mathcal{F}_{\\text{CGS}} = 0.4\\pi(500) = 200\\pi \\approx 628.32\\text{ Gb}$.",
              "problem": "A coil of $250$ turns carries $2.0\\text{ A}$. Express its magnetomotive force (MMF) in both SI (Ampere-turns) and CGS (Gilberts).",
              "answer": "$500\\text{ A-t}$ (SI) and $628.32\\text{ Gb}$ (CGS).",
              "walkthrough": "We are given a coil with $N = 250$ turns carrying steady current $I = 2.0\\text{ A}$, and asked for its magnetomotive force (MMF) in both International System of Units (SI) and centimeter-gram-second (CGS) units.\nFirst, compute SI magnetomotive force using $\\mathcal{F}_{\\text{SI}} = NI$: substitute $N = 250$ and $I = 2.0\\text{ A}$ to get $\\mathcal{F}_{\\text{SI}} = (250)(2.0\\text{ A}) = 500\\text{ A-t}$.\nNext, convert to CGS gilberts using $\\mathcal{F}_{\\text{CGS}} = 0.4\\pi NI$: substitute $NI = 500\\text{ A-t}$ to get $\\mathcal{F}_{\\text{CGS}} = (0.4\\pi)(500) = 200\\pi \\approx 628.32\\text{ Gb}$."
            },
            {
              "label": "Magnetic Reluctance ($\\mathcal{R}$) & Series Air Gap",
              "eq": "\\begin{aligned}\\mathcal{R}_{\\text{SI}} &= \\frac{l}{\\mu_0 \\mu_r A} \\\\\\mathcal{R}_{\\text{CGS}} &= \\frac{l_{\\text{cm}}}{\\mu_r A_{\\text{cm}^2}} \\\\\\mathcal{R}_{\\text{tot}} &= \\mathcal{R}_{\\text{core}} + \\mathcal{R}_{\\text{gap}}\\end{aligned}",
              "diagram": {
                "id": "emag-magnetic-circuit",
                "caption": "A steel core with a narrow air gap acts like two reluctances in series, where the air gap's low permeability dominates the total opposition to magnetic flux."
              },
              "vars": [
                [
                  "$\\mathcal{R}_{\\text{SI}}, \\mathcal{R}_{\\text{CGS}}$",
                  "magnetic reluctance (opposition to establishing flux) in $\\text{A-t/Wb}$ (SI) or $\\text{Gb/Mx}$ (CGS)"
                ],
                [
                  "$l, l_{\\text{cm}}$",
                  "mean magnetic path length of that section ($\\text{m}$ in SI; $\\text{cm}$ in CGS)"
                ],
                [
                  "$A, A_{\\text{cm}^2}$",
                  "cross-sectional area of that section ($\\text{m}^2$ in SI; $\\text{cm}^2$ in CGS)"
                ],
                [
                  "$\\mu_r$",
                  "relative permeability (typically $500$ to $5{,}000$ for steel, and exactly $1$ for an air gap)"
                ]
              ],
              "steps": [
                "Divide the magnetic path into uniform segments—typically the steel core and the air gap.",
                "Compute each segment's reluctance separately using its own length $l$, area $A$, and relative permeability $\\mu_r$ (remember $\\mu_r = 1$ in air).",
                "Add series reluctances together just like series resistors: $\\mathcal{R}_{\\text{tot}} = \\mathcal{R}_{\\text{core}} + \\mathcal{R}_{\\text{gap}}$."
              ],
              "variations": [
                "**Why tiny air gaps dominate:** Because air has $\\mu_r = 1$ while steel has $\\mu_r \\approx 1{,}000$ or higher, even a $1\\text{ mm}$ air gap commonly has more reluctance than the entire steel core.",
                "**Air-gap fringing correction:** When a problem notes fringing, widen the effective air-gap area $A_{\\text{gap}}$ (for example, by a stated percentage or by adding gap length $l_g$ to each cross-section edge)."
              ],
              "example": "A steel core ($l_c = 0.40\\text{ m}$, $\\mu_r = 1{,}000$, $A = 4\\times 10^{-4}\\text{ m}^2$) has a $1.0\\text{ mm}$ ($10^{-3}\\text{ m}$) air gap ($\\mu_r = 1$). Core reluctance is $\\mathcal{R}_c = 0.40 / (4\\pi\\times 10^{-7} \\times 1{,}000 \\times 4\\times 10^{-4}) = 7.958\\times 10^5\\text{ A-t/Wb}$, while gap reluctance is $\\mathcal{R}_g = 10^{-3} / (4\\pi\\times 10^{-7} \\times 1 \\times 4\\times 10^{-4}) = 1.989\\times 10^6\\text{ A-t/Wb}$, totaling $2.785\\times 10^6\\text{ A-t/Wb}$.",
              "trap": "In SI units, convert $\\text{cm}^2$ to $\\text{m}^2$ by multiplying by $10^{-4}$ (not $10^{-2}$). In CGS units, omit $\\mu_0$ completely.",
              "problem": "A steel core ($l_c = 0.40\\text{ m}$, $\\mu_r = 1{,}000$, $A = 4\\times 10^{-4}\\text{ m}^2$) has a $1.0\\text{ mm}$ air gap ($\\mu_r = 1$, same area). Compare the steel reluctance and air-gap reluctance, and explain what happens to total reluctance and flux if the air gap widens to $2.0\\text{ mm}$ at fixed coil MMF.",
              "answer": "$\\mathcal{R}_c \\approx 7.96\\times 10^5\\text{ A-t/Wb}$, $\\mathcal{R}_g \\approx 1.99\\times 10^6\\text{ A-t/Wb}$ ($2.5\\times$ larger than the steel!), total $\\mathcal{R}_{\\text{tot}} \\approx 2.79\\times 10^6\\text{ A-t/Wb}$. Doubling the gap to $2\\text{ mm}$ raises $\\mathcal{R}_{\\text{tot}}$ to $4.77\\times 10^6\\text{ A-t/Wb}$ and cuts flux by **$41.7\\%$**.",
              "walkthrough": "We are given a series magnetic circuit with steel length $l_c = 0.40\\text{ m}$ ($\\mu_r = 1{,}000$), an air gap of length $l_g = 1.0\\text{ mm} = 1.0\\times 10^{-3}\\text{ m}$ ($\\mu_r = 1$), and uniform area $A = 4\\times 10^{-4}\\text{ m}^2$. Apply $\\mathcal{R} = l / (\\mu_0 \\mu_r A)$ to each section using $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$.\nFirst, calculate the shared factor $\\mu_0 A = (4\\pi\\times 10^{-7}\\text{ H/m})(4\\times 10^{-4}\\text{ m}^2) = 5.0265\\times 10^{-10}\\text{ H}\\cdot\\text{m}$.\nFor the steel core: $\\mathcal{R}_c = \\frac{0.40\\text{ m}}{(1{,}000)(5.0265\\times 10^{-10})} = \\frac{0.40}{5.0265\\times 10^{-7}} = 7.958\\times 10^5\\text{ A-t/Wb}$.\nFor the $1.0\\text{ mm}$ air gap: $\\mathcal{R}_g = \\frac{1.0\\times 10^{-3}\\text{ m}}{(1)(5.0265\\times 10^{-10})} = 1.989\\times 10^6\\text{ A-t/Wb}$. Notice that the tiny air gap has $1.989\\times 10^6 / 7.958\\times 10^5 = 2.50$ times more reluctance than the entire steel core! Adding them gives $\\mathcal{R}_{\\text{tot},1} = 0.7958\\times 10^6 + 1.9894\\times 10^6 = 2.785\\times 10^6\\text{ A-t/Wb}$ (with the gap making up $71.4\\%$ of the total).\nIf the air gap doubles to $2.0\\text{ mm}$, $\\mathcal{R}_g$ doubles to $3.979\\times 10^6\\text{ A-t/Wb}$, raising total reluctance to $\\mathcal{R}_{\\text{tot},2} = 0.7958\\times 10^6 + 3.9789\\times 10^6 = 4.775\\times 10^6\\text{ A-t/Wb}$. At fixed magnetomotive force (MMF), flux scales as $1/\\mathcal{R}_{\\text{tot}}$, so the new flux fraction is $2.785 / 4.775 = 0.5833$—a reduction of $1 - 0.5833 = 41.7\\%$."
            },
            {
              "label": "Magnetic Flux ($\\Phi$) & Flux Density ($B$)",
              "eq": "\\begin{aligned}\\Phi &= \\frac{\\mathcal{F}}{\\mathcal{R}_{\\text{tot}}} \\;\\;(\\text{Wb or Mx}) \\\\B &= \\frac{\\Phi}{A} \\;\\;(\\text{T or G}, \\; 1\\text{ T} = 10^4\\text{ G})\\end{aligned}",
              "vars": [
                [
                  "$\\Phi$",
                  "total magnetic flux established in the core, in webers ($\\text{Wb}$, SI) or maxwells ($\\text{Mx}$, CGS), where $1\\text{ Wb} = 10^8\\text{ Mx}$"
                ],
                [
                  "$\\mathcal{F}, \\mathcal{R}_{\\text{tot}}$",
                  "applied magnetomotive force (MMF) and total series reluctance"
                ],
                [
                  "$B$",
                  "magnetic flux density in teslas ($\\text{T}$, SI) or gauss ($\\text{G}$, CGS), where $1\\text{ T} = 10^4\\text{ G}$"
                ],
                [
                  "$A$",
                  "cross-sectional area of the core ($\\text{m}^2$ in SI; $\\text{cm}^2$ in CGS)"
                ]
              ],
              "steps": [
                "Divide the applied magnetomotive force $\\mathcal{F}$ by the total series reluctance $\\mathcal{R}_{\\text{tot}}$ to find total flux $\\Phi$.",
                "Divide flux $\\Phi$ by the core cross-sectional area $A$ to find flux density $B$.",
                "Convert between SI and CGS units whenever requested using $1\\text{ Wb} = 10^8\\text{ Mx}$ and $1\\text{ T} = 10^4\\text{ G}$."
              ],
              "variations": [
                "**Reverse problem (finding current $I$ for a target $B$):** First compute $\\Phi = BA$, then find required MMF via $\\mathcal{F} = \\Phi \\mathcal{R}_{\\text{tot}}$ (or by summing $H_c l_c + H_g l_g$), and finally divide $I = \\mathcal{F} / N$.",
                "**Series core with unequal cross-sections:** Every series segment carries the exact same total flux $\\Phi$, while flux density $B = \\Phi / A$ becomes higher inside the narrower segment."
              ],
              "example": "Energizing the core-and-gap circuit above ($\\mathcal{R}_{\\text{tot}} = 2.7852\\times 10^6\\text{ A-t/Wb}$, $A = 4\\times 10^{-4}\\text{ m}^2$) with $\\mathcal{F} = 600\\text{ A-t}$ produces $\\Phi = 600 / (2.7852\\times 10^6) \\approx 2.1542\\times 10^{-4}\\text{ Wb} = 21{,}542\\text{ Mx}$, and $B = (2.1542\\times 10^{-4}) / (4\\times 10^{-4}) \\approx 0.5386\\text{ T} = 5{,}386\\text{ G}$.",
              "problem": "For the core-plus-gap circuit above ($\\mathcal{R}_{\\text{tot}} = 2.785\\times 10^6\\text{ A-t/Wb}$, $A = 4\\times 10^{-4}\\text{ m}^2$) energized by $\\mathcal{F} = 600\\text{ A-t}$, find the core flux $\\Phi$ (Wb and Mx) and flux density $B$ (T and G).",
              "answer": "$\\Phi \\approx 2.154\\times 10^{-4}\\text{ Wb}$ ($21{,}542\\text{ Mx}$); $B \\approx 0.5386\\text{ T}$ ($5{,}386\\text{ G}$).",
              "walkthrough": "We are given applied magnetomotive force (MMF) $\\mathcal{F} = 600\\text{ A-t}$, total series reluctance $\\mathcal{R}_{\\text{tot}} = 2.7852\\times 10^6\\text{ A-t/Wb}$ (carrying full precision from the previous card), and cross-sectional area $A = 4\\times 10^{-4}\\text{ m}^2$.\nFirst, calculate total magnetic flux using the magnetic Ohm's-Law relation $\\Phi = \\mathcal{F} / \\mathcal{R}_{\\text{tot}}$: $\\Phi = \\frac{600\\text{ A-t}}{2.7852\\times 10^6\\text{ A-t/Wb}} \\approx 2.1542\\times 10^{-4}\\text{ Wb}$. (Using the rounded $2.785\\times 10^6$ gives $2.1544\\times 10^{-4}\\text{ Wb}$.) Multiply by $10^8\\text{ Mx/Wb}$ to convert to CGS maxwells: $\\Phi = (2.1542\\times 10^{-4})(10^8) \\approx 21{,}542\\text{ Mx}$.\nNext, divide flux by core area to find flux density: $B = \\frac{\\Phi}{A} = \\frac{2.1542\\times 10^{-4}\\text{ Wb}}{4\\times 10^{-4}\\text{ m}^2} \\approx 0.5386\\text{ T}$. Multiply by $10^4\\text{ G/T}$ to convert to gauss: $B = (0.5386)(10^4) = 5{,}386\\text{ G}$."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Transformer & Motor Core Losses (Steinmetz Hysteresis Law)",
          "body": "When alternating current (AC) reverses a steel core's magnetic field 60 times every second, the iron wastes electrical energy as heat in two distinct ways: **hysteresis loss** ($P_h$, energy spent repeatedly flipping microscopic magnetic domains) and **eddy-current loss** ($P_e$, tiny circulating currents induced inside the conducting steel). Together they make up total **no-load iron core loss**.",
          "formulas": [
            {
              "label": "Total No-Load Iron Core Loss",
              "eq": "P_{\\text{core}} = P_h + P_e",
              "vars": [
                [
                  "$P_{\\text{core}}$",
                  "total iron core power lost as heat at no load in watts ($\\text{W}$)"
                ],
                [
                  "$P_h$",
                  "hysteresis loss ($\\text{W}$), which scales directly with frequency ($P_h \\propto f B_{\\max}^{1.6}$)"
                ],
                [
                  "$P_e$",
                  "eddy-current loss ($\\text{W}$), which scales with frequency squared and lamination thickness squared ($P_e \\propto f^2 B_{\\max}^2 t^2$)"
                ]
              ],
              "steps": [
                "Record the known hysteresis loss $P_h$ and eddy-current loss $P_e$ at the starting frequency $f_1$.",
                "When frequency changes to $f_2$ while peak flux density $B_{\\max}$ stays constant, scale $P_h$ linearly by $(f_2 / f_1)$ and scale $P_e$ quadratically by $(f_2 / f_1)^2$.",
                "Add the scaled hysteresis loss and eddy-current loss to obtain the new total core loss $P_{\\text{core}}$."
              ],
              "variations": [
                "**Separating $P_h$ and $P_e$ from two frequency tests:** Write $P_{\\text{core}} = k_h f + k_e f^2$, divide through by $f$ to obtain the straight-line form $P_{\\text{core}}/f = k_h + k_e f$, and solve the two linear equations for $k_h$ and $k_e$.",
                "**Reducing eddy-current loss with laminations:** Slicing a solid iron core into thin insulated sheets (**laminations** of thickness $t$) lowers eddy loss as $P_e \\propto t^2$, so halving lamination thickness cuts eddy-current heat to $1/4$."
              ],
              "example": "At $60\\text{ Hz}$, a transformer core has $P_h = 120\\text{ W}$ and $P_e = 45\\text{ W}$. Dropping frequency to $30\\text{ Hz}$ at fixed $B_{\\max}$ gives frequency ratio $30/60 = 0.5$: hysteresis loss halves to $120(0.5) = 60\\text{ W}$, eddy loss quarters to $45(0.5^2) = 11.25\\text{ W}$, and total core loss becomes $60 + 11.25 = 71.25\\text{ W}$.",
              "problem": "At $60\\text{ Hz}$, a transformer core has hysteresis loss $P_h = 120\\text{ W}$ and eddy-current loss $P_e = 45\\text{ W}$. Find total core loss at $30\\text{ Hz}$ if peak flux density $B_{\\max}$ is held constant—and state what happens to $P_e$ if lamination thickness $t$ is cut in half at $60\\text{ Hz}$.",
              "answer": "At $30\\text{ Hz}$ (fixed $B_{\\max}$): $P_{\\text{core}}' = 60 + 11.25 = \\mathbf{71.25\\text{ W}}$. Halving lamination thickness cuts $P_e$ to **$1/4$** ($11.25\\text{ W}$).",
              "walkthrough": "We are given baseline losses at $f_1 = 60\\text{ Hz}$ of $P_h = 120\\text{ W}$ and $P_e = 45\\text{ W}$, and asked for total core loss at $f_2 = 30\\text{ Hz}$ with peak flux density $B_{\\max}$ held constant.\nFirst, compute the frequency ratio: $f_2 / f_1 = 30\\text{ Hz} / 60\\text{ Hz} = 0.5$. Because $B_{\\max}$ is fixed, hysteresis loss scales linearly with frequency: $P_h' = P_h (f_2 / f_1) = 120(0.5) = 60.0\\text{ W}$.\nEddy-current loss scales with the square of frequency: $P_e' = P_e (f_2 / f_1)^2 = 45(0.5)^2 = 45(0.25) = 11.25\\text{ W}$.\nAdd the two new components to get total core loss at $30\\text{ Hz}$: $P_{\\text{core}}' = 60.0 + 11.25 = 71.25\\text{ W}$.\nFor the lamination change at $60\\text{ Hz}$, eddy-current loss scales with lamination thickness squared ($P_e \\propto t^2$). Halving the thickness ($t' = 0.5t$) multiplies $P_e$ by $(0.5)^2 = 0.25$, cutting eddy-current loss to **$1/4$** ($45 \\times 0.25 = 11.25\\text{ W}$)."
            },
            {
              "label": "Steinmetz Hysteresis Loss (SI & CGS erg/s to Watts)",
              "eq": "\\begin{aligned}P_h &= \\eta \\, f \\, B_{\\max}^{1.6} \\, V \\;\\;(\\text{SI: Watts}) \\\\P_{h,\\text{W}} &= 10^{-7} \\eta \\, f \\, B_{\\text{G}}^{1.6} \\, V_{\\text{cm}^3} \\;\\;(\\text{CGS to Watts})\\end{aligned}",
              "diagram": {
                "id": "emag-bh-hysteresis",
                "caption": "As alternating current cycles magnetic field intensity H, flux density B lags behind along a closed hysteresis loop whose enclosed area represents energy lost as heat per cycle."
              },
              "vars": [
                [
                  "$P_h, P_{h,\\text{W}}$",
                  "hysteresis power loss converted to watts ($\\text{W}$)"
                ],
                [
                  "$\\eta$",
                  "Steinmetz hysteresis coefficient, set by the grade of silicon steel"
                ],
                [
                  "$f$",
                  "alternating current (AC) frequency in hertz ($\\text{Hz}$)"
                ],
                [
                  "$B_{\\max}, B_{\\text{G}}$",
                  "peak magnetic flux density (in teslas for SI, or **gauss** for CGS)"
                ],
                [
                  "$V, V_{\\text{cm}^3}$",
                  "total volume of the iron core (in $\\text{m}^3$ for SI, or $\\text{cm}^3$ for CGS)"
                ]
              ],
              "steps": [
                "Check which unit system the inputs use: SI (teslas and $\\text{m}^3$) or CGS (gauss and $\\text{cm}^3$).",
                "Raise peak flux density $B_{\\max}$ to the $1.6$ power first, then multiply by $\\eta$, frequency $f$, and core volume $V$.",
                "Whenever the inputs are in **CGS** units (gauss and $\\text{cm}^3$), the raw product is in **ergs per second**—always multiply by **$10^{-7}$** to convert to **watts**."
              ],
              "variations": [
                "**Finding core volume from mass and density:** When core mass $m$ and steel density $\\rho$ (often around $7.8\\text{ g/cm}^3$) are given instead of volume, calculate $V = m / \\rho$ first.",
                "**Comparing two operating points by ratio:** When $\\eta$ and $V$ stay fixed, divide to get $P_{h2} / P_{h1} = (f_2 / f_1)(B_2 / B_1)^{1.6}$, which works cleanly in either SI or CGS units."
              ],
              "example": "A silicon-steel core has $\\eta = 0.002$, $f = 60\\text{ Hz}$, $B_{\\max} = 10{,}000\\text{ G}$, and $V = 2{,}000\\text{ cm}^3$. First compute $(10{,}000)^{1.6} = 2.5119\\times 10^6$. Multiplying $0.002 \\times 60 \\times (2.5119\\times 10^6) \\times 2{,}000 = 6.0285\\times 10^8\\text{ erg/s}$, and multiplying by $10^{-7}$ gives $60.29\\text{ W}$.",
              "trap": "The CGS Steinmetz formula ($B$ in gauss, $V$ in $\\text{cm}^3$) outputs **ergs per second**—forgetting the $10^{-7}$ factor makes your answer ten million times too large.",
              "problem": "A silicon-steel core has Steinmetz constant $\\eta = 0.002$, frequency $f = 60\\text{ Hz}$, peak flux density $B_{\\max} = 10{,}000\\text{ G}$, and volume $V = 2{,}000\\text{ cm}^3$. Compute hysteresis loss in Watts.",
              "answer": "**$60.29\\text{ W}$**.",
              "walkthrough": "We are given Steinmetz coefficient $\\eta = 0.002$, frequency $f = 60\\text{ Hz}$, peak flux density $B_{\\text{G}} = 10{,}000\\text{ G}$, and core volume $V_{\\text{cm}^3} = 2{,}000\\text{ cm}^3$. Because flux density is in gauss and volume is in cubic centimeters, we use the centimeter-gram-second (CGS) Steinmetz equation and convert ergs per second to watts by multiplying by $10^{-7}$.\nFirst, raise $B_{\\text{G}}$ to the $1.6$ power: $(10{,}000)^{1.6} = (10^4)^{1.6} = 10^{6.4} \\approx 2.5119\\times 10^6$.\nNext, multiply the remaining factors: $\\eta f V_{\\text{cm}^3} = (0.002)(60)(2{,}000) = 240$.\nMultiply both pieces to get power in ergs per second: $P_{h,\\text{erg/s}} = (240)(2.5119\\times 10^6) = 6.0285\\times 10^8\\text{ erg/s}$.\nFinally, convert to watts ($1\\text{ W} = 10^7\\text{ erg/s}$): $P_{h,\\text{W}} = (6.0285\\times 10^8)(10^{-7}) \\approx 60.29\\text{ W}$."
            },
            {
              "label": "Core Loss When Frequency Changes at Constant Supply Voltage ($V/f$ Shift)",
              "eq": "\\begin{aligned}B_{\\max} &\\propto \\frac{V}{f} \\\\P_h &\\propto f B_{\\max}^{1.6} \\propto \\frac{V^{1.6}}{f^{0.6}}, \\quad P_e \\propto f^2 B_{\\max}^2 \\propto V^2\\end{aligned}",
              "vars": [
                [
                  "$V, f$",
                  "applied root-mean-square (RMS) winding voltage ($\\text{V}$) and alternating current (AC) supply frequency ($\\text{Hz}$)"
                ],
                [
                  "$B_{\\max}$",
                  "peak core flux density, which rises whenever $f$ drops at fixed $V$ because transformer voltage obeys $E = 4.44 f N B_{\\max} A_c$"
                ],
                [
                  "$P_h, P_e$",
                  "hysteresis loss (increases when $f$ drops at fixed $V$) and eddy-current loss (remains independent of $f$ at fixed $V$)"
                ]
              ],
              "steps": [
                "Read the problem carefully to distinguish two cases: either **$B_{\\max}$ is held fixed** (so voltage scales with frequency), or **supply voltage $V$ is held fixed** while frequency $f$ changes.",
                "At **fixed voltage $V$**, substitute $B_{\\max} \\propto V/f$ into both loss laws: eddy-current loss becomes $P_e \\propto f^2(V/f)^2 = V^2$ (unchanged by frequency), while hysteresis loss becomes $P_h \\propto f(V/f)^{1.6} = V^{1.6} f^{-0.6}$ (increases as frequency drops).",
                "Scale directly with the ratio formulas $P_{h2}/P_{h1} = (V_2/V_1)^{1.6}(f_1/f_2)^{0.6}$ and $P_{e2}/P_{e1} = (V_2/V_1)^2$."
              ],
              "variations": [
                "**Running a $60\\text{ Hz}$ transformer on $50\\text{ Hz}$ at rated voltage:** Peak flux density rises by $60/50 = 1.20$ ($+20\\%$), eddy loss stays constant, and hysteresis loss rises by $(60/50)^{0.6} \\approx 1.116$ ($+11.6\\%$), while magnetic saturation can sharply spike magnetizing current.",
                "**Constant volts-per-hertz ($V/f$) variable-frequency drive (VFD):** Lowering $V$ in exact proportion to $f$ keeps $B_{\\max}$ constant, restoring the simpler fixed-flux rules $P_h \\propto f$ and $P_e \\propto f^2$."
              ],
              "example": "A $60\\text{ Hz}$ transformer with $P_h = 100\\text{ W}$ and $P_e = 50\\text{ W}$ is moved to a $50\\text{ Hz}$ supply at the same rated voltage. Since $V$ is unchanged, $P_e$ stays at $50.0\\text{ W}$. Meanwhile, $(60/50)^{0.6} = (1.20)^{0.6} \\approx 1.1156$, so $P_h' = 100(1.1156) = 111.6\\text{ W}$ and total core loss climbs from $150\\text{ W}$ to $161.6\\text{ W}$.",
              "trap": "Never use $P_h \\propto f$ and $P_e \\propto f^2$ when supply **voltage** stays fixed—lowering frequency at constant voltage raises flux density $B_{\\max}$ and actually increases hysteresis loss.",
              "problem": "A $60\\text{ Hz}$ transformer has $P_h = 100\\text{ W}$ and $P_e = 50\\text{ W}$ at rated voltage. If it is operated on a $50\\text{ Hz}$ supply at the **same rated voltage** (neglecting saturation), what happens to $B_{\\max}$, $P_h$, $P_e$, and total core loss?",
              "answer": "$B_{\\max}$ rises by **$20\\%$**; $P_e$ stays **$50.0\\text{ W}$**; $P_h$ rises to **$111.6\\text{ W}$**; total core loss rises from $150\\text{ W}$ to **$161.6\\text{ W}$**.",
              "walkthrough": "We are given a transformer operating at $f_1 = 60\\text{ Hz}$ with $P_{h1} = 100\\text{ W}$ and $P_{e1} = 50\\text{ W}$ (total $150\\text{ W}$), then moved to $f_2 = 50\\text{ Hz}$ at the **exact same voltage** ($V_2 = V_1$).\nFirst, use the transformer voltage equation $V \\approx 4.44 f N B_{\\max} A_c$ to see how peak flux density changes: holding $V$ constant forces $B_{\\max} \\propto 1/f$. Thus $B_{\\max,2} / B_{\\max,1} = f_1 / f_2 = 60 / 50 = 1.20$, meaning peak flux density rises by **$20\\%$**.\nNext, substitute $B_{\\max} \\propto V/f$ into eddy-current loss: $P_e \\propto f^2 B_{\\max}^2 \\propto f^2(V/f)^2 = V^2$. Because voltage did not change, frequency cancels out completely, and eddy-current loss stays at **$50.0\\text{ W}$**.\nNow substitute $B_{\\max} \\propto V/f$ into hysteresis loss: $P_h \\propto f B_{\\max}^{1.6} \\propto V^{1.6} f^{-0.6}$. Evaluate the scaling factor $(f_1 / f_2)^{0.6} = (1.20)^{0.6} \\approx 1.1156$, which raises hysteresis loss to $P_{h2} = 100(1.1156) \\approx 111.6\\text{ W}$.\nAdding both components gives the new total core loss: $P_{\\text{core},2} = 111.6 + 50.0 = 161.6\\text{ W}$ (up from $150\\text{ W}$)."
            }
          ]
        },
        {
          "type": "concept",
          "title": "Electromagnetic Induction: Faraday's & Lenz's Law",
          "body": "A steady magnet sitting motionless next to a coil induces zero voltage. Voltage appears only when the magnetic flux passing through the coil **changes** over time—and **Lenz's Law** guarantees that any induced current pushes back against that change so energy stays conserved. As an everyday analogy (not a literal mechanical brake), picture pushing a bicycle pump whose handle resists faster when you shove harder: you must put real mechanical work in to get electrical energy out.",
          "formulas": [
            {
              "label": "Faraday's Law & Lenz's Law (Induced Voltage)",
              "eq": "e = -N\\frac{d\\Phi}{dt} = -\\frac{d\\lambda}{dt}",
              "vars": [
                [
                  "$e$",
                  "instantaneous induced electromotive force (EMF, voltage) across the coil terminals in volts ($\\text{V}$)"
                ],
                [
                  "$N$",
                  "number of wire turns linked by the changing magnetic flux"
                ],
                [
                  "$\\frac{d\\Phi}{dt}$",
                  "rate at which magnetic flux per turn changes over time, in webers per second ($\\text{Wb/s}$; note $1\\text{ Wb/s} = 1\\text{ V}$)"
                ],
                [
                  "$\\lambda = N\\Phi$",
                  "total flux linkage of the coil in weber-turns ($\\text{Wb-turns}$)"
                ],
                [
                  "$-$",
                  "**Lenz's Law minus sign**: indicates that the induced voltage and any resulting current create a magnetic field that **opposes the change in flux** producing it"
                ]
              ],
              "steps": [
                "Find the change in magnetic flux per turn: $\\Delta\\Phi = \\Phi_{\\text{final}} - \\Phi_{\\text{initial}}$ in webers (keep the sign: negative if flux shrinks, positive if flux grows).",
                "Divide $\\Delta\\Phi$ by the elapsed time interval $\\Delta t$ in seconds to get the average rate of flux change.",
                "Multiply by $-N$ so the sign obeys **Lenz's Law**: a shrinking flux produces a positive induced voltage trying to prop the flux back up, while a growing flux produces an opposing negative voltage."
              ],
              "variations": [
                "**Why Lenz's Law is required by conservation of energy:** If the induced current instead *aided* the flux change, a tiny nudge on a magnet would trigger runaway flux, current, and free energy from nowhere—violating energy conservation. Opposition forces you to supply mechanical work when turning a loaded generator.",
                "**Average magnitude shortcut:** When a question asks only for the size of induced voltage across a time interval $\\Delta t$, compute $|e_{\\text{avg}}| = N |\\Delta\\Phi| / \\Delta t$."
              ],
              "example": "A $200$-turn coil experiences magnetic flux dropping smoothly from $0.015\\text{ Wb}$ to $0.005\\text{ Wb}$ in $0.02\\text{ s}$. Flux change is $\\Delta\\Phi = 0.005 - 0.015 = -0.010\\text{ Wb}$, rate is $-0.010 / 0.02 = -0.50\\text{ Wb/s}$, and multiplying by $-N = -200$ gives $e = +100\\text{ V}$.",
              "trap": "Lenz's Law opposes the **change** in magnetic flux—never the flux itself. If the flux is shrinking, the induced current actually creates extra flux in the **same** direction as the original field to fight the drop.",
              "problem": "A $200$-turn stationary coil is linked by a magnetic flux that decreases uniformly from $0.015\\text{ Wb}$ to $0.005\\text{ Wb}$ in $0.02\\text{ s}$. Compute the induced voltage $e$, and explain what the minus sign in **Lenz's Law** tells you about the direction of induced current if the coil terminals are closed.",
              "answer": "$e = \\mathbf{+100\\text{ V}}$; by **Lenz's Law**, the minus sign means the induced current creates magnetic flux in the **same direction** as the original field to oppose the decrease, conserving energy.",
              "walkthrough": "We are given a coil of $N = 200$ turns with initial flux $\\Phi_1 = 0.015\\text{ Wb}$, final flux $\\Phi_2 = 0.005\\text{ Wb}$, and elapsed time $\\Delta t = 0.02\\text{ s}$. Apply Faraday's and Lenz's Law in average-rate form: $e = -N(\\Delta\\Phi / \\Delta t)$.\nFirst, compute the flux change carefully with its sign: $\\Delta\\Phi = \\Phi_2 - \\Phi_1 = 0.005 - 0.015 = -0.010\\text{ Wb}$ (negative because the magnetic flux is shrinking).\nSecond, divide by elapsed time: $\\frac{\\Delta\\Phi}{\\Delta t} = \\frac{-0.010\\text{ Wb}}{0.02\\text{ s}} = -0.50\\text{ Wb/s}$.\nThird, multiply by $-N = -200$: $e = -200(-0.50\\text{ V}) = +100\\text{ V}$.\nThe minus sign expresses **Lenz's Law**: any induced current flowing around the closed coil sets up its own magnetic field opposing the *change* in flux. Because the original flux is decreasing here, the opposing push points in the same direction as the original field to resist the drop, ensuring electrical energy is never created for free."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Magnetic Material Classes, Natural Lodestone ($\\text{Fe}_3\\text{O}_4$) & Curie Temperature",
          "headers": [
            "Material Class",
            "Relative Permeability ($\\mu_r$)",
            "Field Response & Typical Examples",
            "Curie Temperature ($T_C$) / Key Fact"
          ],
          "rows": [
            [
              "**Diamagnetic**",
              "Slightly $< 1$ (e.g., $0.99999$)",
              "Weakly **repelled** by a magnet; copper, bismuth, silver, water, glass",
              "No Curie temperature (no permanent atomic dipoles)"
            ],
            [
              "**Paramagnetic**",
              "Slightly $> 1$ (e.g., $1.00002$)",
              "Weakly **attracted** by a magnet; aluminum, platinum, air, oxygen",
              "No Curie temperature; loses tiny alignment easily with heat"
            ],
            [
              "**Ferromagnetic**",
              "$\\gg 1$ ($100$ to $100{,}000+$)",
              "Strongly **attracted**; exhibits saturation and hysteresis; iron, nickel, cobalt, silicon steel, neodymium alloys",
              "Pure iron $\\approx 770^\\circ\\text{C}$; cobalt $\\approx 1{,}115^\\circ\\text{C}$; nickel $\\approx 358^\\circ\\text{C}$; NdFeB $\\approx 310^\\circ\\text{C}$"
            ],
            [
              "**Ferrimagnetic (incl. Lodestone)**",
              "$\\gg 1$ (high, lower conductivity)",
              "Strong net magnetization with low eddy-current loss; **lodestone** (naturally magnetized magnetite, **$\\text{Fe}_3\\text{O}_4$**) and ceramic ferrites",
              "Magnetite / **lodestone ($\\text{Fe}_3\\text{O}_4$)** $T_C \\approx 585^\\circ\\text{C}$; earliest natural compass magnet"
            ]
          ],
          "vars": [
            [
              "$\\mu_r$",
              "relative permeability showing how strongly a material concentrates or pushes away magnetic flux compared with empty space ($\\mu_r = 1$)"
            ],
            [
              "$\\text{Fe}_3\\text{O}_4$",
              "chemical formula of **magnetite**; naturally magnetized pieces found in rock are called **lodestone** (the first permanent magnet discovered by humans)"
            ],
            [
              "$T_C$",
              "**Curie temperature**: the critical temperature above which thermal vibration breaks up magnetic domain alignment, turning a ferromagnetic or ferrimagnetic material into an ordinary **paramagnetic** material"
            ]
          ],
          "note": "As an everyday analogy (not a literal microscopic mechanism), heating a magnet past its Curie temperature is like shaking a box of neatly lined-up toy compass needles until they point randomly in every direction—the strong net magnet disappears until it cools inside an external magnetizing field.",
          "problem": "Name the naturally occurring magnetic iron-oxide mineral (**lodestone**) with its chemical formula, compare relative permeability $\\mu_r$ for diamagnetic, paramagnetic, and ferromagnetic materials, and state what happens if a pure iron core ($T_C \\approx 770^\\circ\\text{C}$) or lodestone ($T_C \\approx 585^\\circ\\text{C}$) is heated above its Curie temperature.",
          "answer": "Lodestone is naturally magnetized magnetite (**$\\text{Fe}_3\\text{O}_4$**). Diamagnetic has $\\mu_r < 1$, paramagnetic has $\\mu_r$ slightly $> 1$, and ferromagnetic has $\\mu_r \\gg 1$. Above the **Curie temperature**, both iron and lodestone lose domain alignment and become **paramagnetic**.",
          "walkthrough": "Start by distinguishing the three baseline permeability bands relative to empty space ($\\mu_r = 1$). **Diamagnetic** materials such as copper and bismuth have $\\mu_r$ slightly below $1$ and weakly push magnetic field lines away. **Paramagnetic** materials such as aluminum and oxygen have $\\mu_r$ slightly above $1$ and weakly pull field lines in. **Ferromagnetic** materials such as iron, nickel, cobalt, and silicon steel have $\\mu_r \\gg 1$ because microscopic regions called domains line up together.\n**Lodestone** is the historic naturally magnetized form of **magnetite ($\\text{Fe}_3\\text{O}_4$)**, a ferrimagnetic mineral that behaves like a natural permanent magnet.\nEvery ferromagnetic and ferrimagnetic substance has a critical **Curie temperature ($T_C$)**: roughly $770^\\circ\\text{C}$ for pure iron and $585^\\circ\\text{C}$ for magnetite/lodestone ($\\text{Fe}_3\\text{O}_4$). Heating above $T_C$ injects enough random thermal vibration to scramble all aligned domains, dropping $\\mu_r$ sharply to slightly above $1$ so the material becomes ordinary **paramagnetic** and loses its permanent magnetization."
        },
        {
          "type": "table",
          "caption": "Maxwell's Four Equations (Differential Point Form & Integral Loop/Surface Form)",
          "headers": [
            "Equation Name",
            "Point (Differential) Form",
            "Integral Form",
            "Plain-English Physical Meaning"
          ],
          "rows": [
            [
              "**1. Gauss's Law (Electric, $E$)**",
              "$\\nabla \\cdot \\mathbf{D} = \\rho_v$",
              "$\\oint_S \\mathbf{D} \\cdot d\\mathbf{S} = Q_{\\text{enc}}$",
              "Electric flux starts on positive free charges and ends on negative free charges."
            ],
            [
              "**2. Gauss's Law (Magnetic, $B$)**",
              "$\\nabla \\cdot \\mathbf{B} = 0$",
              "$\\oint_S \\mathbf{B} \\cdot d\\mathbf{S} = 0$",
              "No isolated magnetic monopoles exist; every magnetic field line forms a closed loop."
            ],
            [
              "**3. Faraday's Law**",
              "$\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}$",
              "$\\oint_L \\mathbf{E} \\cdot d\\mathbf{l} = -\\frac{d\\Phi}{dt}$",
              "A changing magnetic field creates a swirling electric field (voltage) opposing that change."
            ],
            [
              "**4. Ampère–Maxwell Law**",
              "$\\nabla \\times \\mathbf{H} = \\mathbf{J}_c + \\frac{\\partial \\mathbf{D}}{\\partial t}$",
              "$\\oint_L \\mathbf{H} \\cdot d\\mathbf{l} = I_c + \\int_S \\frac{\\partial \\mathbf{D}}{\\partial t} \\cdot d\\mathbf{S}$",
              "Both real conduction current ($\\mathbf{J}_c$) and changing electric flux (**displacement current $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t$**) create swirling magnetic fields."
            ]
          ],
          "vars": [
            [
              "$\\mathbf{D}, \\mathbf{E}$",
              "electric flux density ($\\text{C/m}^2$) and electric field intensity ($\\text{V/m}$), linked by $\\mathbf{D} = \\varepsilon_0 \\varepsilon_r \\mathbf{E}$"
            ],
            [
              "$\\mathbf{B}, \\mathbf{H}$",
              "magnetic flux density ($\\text{T}$) and magnetic field intensity ($\\text{A-t/m}$), linked by $\\mathbf{B} = \\mu_0 \\mu_r \\mathbf{H}$"
            ],
            [
              "$\\mathbf{J}_c, \\mathbf{J}_d$",
              "conduction current density from moving charges ($\\text{A/m}^2$) and Maxwell's **displacement current density** $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t$ ($\\text{A/m}^2$)"
            ],
            [
              "$\\rho_v, Q_{\\text{enc}}$",
              "volume free charge density ($\\text{C/m}^3$) and total free charge enclosed inside closed surface $S$ ($\\text{C}$)"
            ]
          ],
          "note": "Together, equations 3 and 4 explain how radio waves, Wi-Fi, and light travel through empty space: a changing magnetic field generates an electric field, and that changing electric field generates a magnetic field back again—leapfrogging forward at the speed of light ($c = 1/\\sqrt{\\mu_0 \\varepsilon_0} \\approx 3 \\times 10^8\\text{ m/s}$).",
          "problem": "Which of Maxwell's four equations forbids isolated magnetic poles, which one contains Maxwell's **displacement current** addition, and what happens to Faraday's Law and Ampère–Maxwell's Law under completely steady direct current (DC)?",
          "answer": "Gauss's Law for Magnetism (**$\\nabla \\cdot \\mathbf{B} = 0$**) forbids magnetic monopoles. The **Ampère–Maxwell Law** contains displacement current density **$\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t$**. Under steady DC, all time derivatives vanish ($\\partial/\\partial t = 0$), reducing them to $\\nabla \\times \\mathbf{E} = \\mathbf{0}$ and $\\nabla \\times \\mathbf{H} = \\mathbf{J}_c$.",
          "walkthrough": "Inspect each of Maxwell's four equations by checking its operator and whether it contains a time derivative ($\\partial/\\partial t$).\nFirst, **Gauss's Law for Magnetism** states $\\nabla \\cdot \\mathbf{B} = 0$ (zero divergence everywhere). Because flux can never start or stop on a single isolated pole, magnetic monopoles do not exist and all magnetic flux lines form closed loops.\nSecond, **Ampère–Maxwell's Law** adds **displacement current density $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t$** beside conduction current density $\\mathbf{J}_c$ inside $\\nabla \\times \\mathbf{H} = \\mathbf{J}_c + \\partial\\mathbf{D}/\\partial t$, bridging charging capacitors and enabling electromagnetic waves in vacuum.\nThird, under steady **direct current (DC)** where nothing changes over time, every $\\partial/\\partial t$ term becomes exact zero: Faraday's Law drops to $\\nabla \\times \\mathbf{E} = \\mathbf{0}$ (conservative static electric fields), and Ampère–Maxwell's Law drops to the static Ampère's Law $\\nabla \\times \\mathbf{H} = \\mathbf{J}_c$ (electric and magnetic fields completely decouple)."
        },
        {
          "type": "table",
          "caption": "Electromagnetic Interface Boundary Conditions Between Medium 1 and Medium 2",
          "headers": [
            "Field Component",
            "General Boundary Rule",
            "Source-Free Rule ($\\rho_s = 0, K = 0$)",
            "Practical Engineering Consequence"
          ],
          "rows": [
            [
              "**Tangential Electric ($E_t$)**",
              "$E_{t1} = E_{t2}$",
              "$E_{t1} = E_{t2}$ (always continuous)",
              "Inside a perfect conductor ($E_{t2} = 0$), tangential $E$ vanishes right on the outer wall."
            ],
            [
              "**Normal Electric Flux ($D_n$)**",
              "$D_{n1} - D_{n2} = \\rho_s$",
              "$D_{n1} = D_{n2} \\implies \\varepsilon_{r1} E_{n1} = \\varepsilon_{r2} E_{n2}$",
              "Air voids ($\\varepsilon_r = 1$) inside solid cable insulation take $\\varepsilon_{r,\\text{ins}}$ times higher electric stress."
            ],
            [
              "**Normal Magnetic Flux ($B_n$)**",
              "$B_{n1} = B_{n2}$",
              "$B_{n1} = B_{n2}$ (always continuous)",
              "Flux crosses straight from a steel core into an air gap with the exact same tesla value ($B_{\\text{gap}} = B_{\\text{core}}$)."
            ],
            [
              "**Tangential Magnetic ($H_t$)**",
              "$H_{t1} - H_{t2} = K$",
              "$H_{t1} = H_{t2} \\implies \\frac{B_{t1}}{\\mu_{r1}} = \\frac{B_{t2}}{\\mu_{r2}}$",
              "Tangential magnetic flux stays mostly trapped inside high-$\\mu_r$ iron cores instead of leaking sideways into air."
            ]
          ],
          "vars": [
            [
              "$t, n$ subscripts",
              "**tangential** component (parallel to the flat interface) and **normal** component (perpendicular to the flat interface)"
            ],
            [
              "$\\rho_s$",
              "free surface charge density sitting directly on the interface in coulombs per square meter ($\\text{C/m}^2$)"
            ],
            [
              "$K$",
              "free surface current density (sheet current) flowing along the interface in amperes per meter ($\\text{A/m}$)"
            ]
          ],
          "note": "Memorize the difference between the two jump conditions: $D_n$ jumps only if free surface charge $\\rho_s$ sits on the boundary, and $H_t$ jumps only if a thin surface current sheet $K$ flows along the boundary. Both $E_t$ and $B_n$ are **always** continuous.",
          "problem": "A normal magnetic flux of $B_n = 1.0\\text{ T}$ passes straight from a steel pole ($\\mu_r = 2{,}000$) into an air gap ($\\mu_r = 1$). Find $H$ in both the steel and the air gap. Also, at a separate dielectric boundary with surface charge $\\rho_s = 10\\text{ nC/m}^2$, if $D_{n1} = 25\\text{ nC/m}^2$, find $D_{n2}$ and $E_{n2}$ in Medium 2 ($\\varepsilon_{r2} = 3$); and if a boundary carries sheet current $K = 50\\text{ A/m}$ with $H_{t1} = 120\\text{ A/m}$, find $H_{t2}$.",
          "answer": "$H_{\\text{core}} \\approx 397.9\\text{ A-t/m}$ vs. $H_{\\text{gap}} \\approx 795{,}775\\text{ A-t/m}$ ($2{,}000\\times$ larger in air); $D_{n2} = 15\\text{ nC/m}^2$ ($E_{n2} \\approx 564.7\\text{ V/m}$); $H_{t2} = 70\\text{ A/m}$.",
          "walkthrough": "Apply each boundary condition separately—keeping $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$ and $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$.\nFirst, across the steel-to-air boundary, normal magnetic flux density is always continuous: $B_{n,\\text{gap}} = B_{n,\\text{core}} = 1.0\\text{ T}$. Convert $B$ to $H$ using $H = B / (\\mu_0 \\mu_r)$: inside the steel ($\\mu_r = 2{,}000$), $H_{\\text{core}} = \\frac{1.0}{(4\\pi\\times 10^{-7})(2{,}000)} \\approx 397.89\\text{ A-t/m}$. Inside the air gap ($\\mu_r = 1$), $H_{\\text{gap}} = \\frac{1.0}{4\\pi\\times 10^{-7}} \\approx 795{,}775\\text{ A-t/m}$—exactly **$2{,}000$ times larger**, which explains why tiny air gaps dominate motor and inductor magnetizing current.\nSecond, apply $D_{n1} - D_{n2} = \\rho_s$ to get $D_{n2} = D_{n1} - \\rho_s = 25 - 10 = 15\\text{ nC/m}^2 = 1.5\\times 10^{-8}\\text{ C/m}^2$. Divide by $\\varepsilon_0 \\varepsilon_{r2} = (8.854\\times 10^{-12})(3) = 2.6562\\times 10^{-11}\\text{ F/m}$ to obtain $E_{n2} = \\frac{1.5\\times 10^{-8}}{2.6562\\times 10^{-11}} \\approx 564.7\\text{ V/m}$.\nThird, apply $H_{t1} - H_{t2} = K$ to get $H_{t2} = H_{t1} - K = 120 - 50 = 70\\text{ A/m}$."
        },
        {
          "type": "concept",
          "title": "Displacement Current, Poynting Vector, Wave Impedance & Skin Depth",
          "body": "These three formulas connect Maxwell's equations straight to practical alternating current (AC) capacitors, radio and power-line wave flow, and why high-frequency currents crowd onto the outer surface of wires.",
          "formulas": [
            {
              "label": "Displacement Current Density ($\\mathbf{J}_d$)",
              "eq": "\\mathbf{J}_d = \\frac{\\partial \\mathbf{D}}{\\partial t} = \\varepsilon_0 \\varepsilon_r \\frac{\\partial \\mathbf{E}}{\\partial t}, \\quad I_d = J_d A",
              "vars": [
                [
                  "$\\mathbf{J}_d$",
                  "displacement current density created by a time-varying electric field, in amperes per square meter ($\\text{A/m}^2$)"
                ],
                [
                  "$\\varepsilon_0 \\varepsilon_r$",
                  "total permittivity of the insulating dielectric between plates ($\\text{F/m}$)"
                ],
                [
                  "$\\frac{\\partial \\mathbf{E}}{\\partial t}$",
                  "time rate of change of electric field intensity ($\\text{V}/(\\text{m}\\cdot\\text{s})$); for a sine wave $E(t) = E_m \\sin(\\omega t)$, the peak rate is $\\omega E_m$"
                ],
                [
                  "$I_d, A$",
                  "total displacement current ($\\text{A}$) crossing flat dielectric cross-sectional area $A$ ($\\text{m}^2$)"
                ]
              ],
              "steps": [
                "Find the electric field inside the capacitor gap: $E(t) = V(t) / d$ in volts per meter.",
                "Differentiate $E(t)$ with respect to time $t$ (for a sinusoid of peak $E_m$ and frequency $f$, the peak derivative is $2\\pi f E_m$).",
                "Multiply by $\\varepsilon_0 \\varepsilon_r$ to obtain $J_d$, then multiply by plate area $A$ to verify that $I_d$ exactly equals the wire conduction current $I_c = C\\,dV/dt$."
              ],
              "variations": [
                "**Direct current (DC) limit:** For steady DC, $E$ is constant ($\\partial E/\\partial t = 0$), so both $J_d$ and $I_d$ fall to exact zero—confirming that a capacitor blocks steady DC.",
                "**Good conductor versus good dielectric:** At frequency $f$, the ratio of conduction current to displacement current is $\\sigma / (2\\pi f \\varepsilon)$; copper has $\\sigma / (\\omega\\varepsilon) \\gg 1$, while glass and dry air have $\\sigma / (\\omega\\varepsilon) \\ll 1$."
              ],
              "example": "A parallel-plate capacitor ($A = 0.05\\text{ m}^2$, $d = 2\\text{ mm}$, $\\varepsilon_r = 4$) carries $v(t) = 100\\sin(2\\pi\\cdot 60\\,t)\\text{ V}$. Peak field is $E_m = 100 / 0.002 = 50{,}000\\text{ V/m}$, $\\omega = 376.99\\text{ rad/s}$, giving $J_{d,m} = (376.99)(8.854\\times 10^{-12})(4)(50{,}000) \\approx 6.676\\times 10^{-4}\\text{ A/m}^2$ and peak $I_d = J_{d,m} A \\approx 33.38\\,\\mu\\text{A}$ (matching $I_c = \\omega C V_m$ with $C = 885.4\\text{ pF}$).",
              "trap": "Displacement current inside an ideal capacitor carries **zero moving electrons** across the insulator—it is purely a time-varying electric field sustaining magnetic field continuity.",
              "problem": "A parallel-plate capacitor ($A = 0.05\\text{ m}^2$, gap $d = 2\\text{ mm}$, dielectric $\\varepsilon_r = 4$) is connected to $v(t) = 100\\sin(2\\pi\\cdot 60\\,t)\\text{ V}$. Calculate the peak displacement current density $J_{d,m}$ and peak displacement current $I_{d,m}$, and verify it matches the wire conduction current $I_{c,m}$.",
              "answer": "$J_{d,m} \\approx 6.676 \\times 10^{-4}\\text{ A/m}^2$; $I_{d,m} \\approx \\mathbf{33.38\\,\\mu\\text{A}}$, matching $I_{c,m} = \\omega C V_m = 33.38\\,\\mu\\text{A}$ identically.",
              "walkthrough": "We are given plate area $A = 0.05\\text{ m}^2$, gap spacing $d = 2\\text{ mm} = 2\\times 10^{-3}\\text{ m}$, relative permittivity $\\varepsilon_r = 4$, peak voltage $V_m = 100\\text{ V}$, and frequency $f = 60\\text{ Hz}$ ($\\omega = 2\\pi(60) \\approx 376.99\\text{ rad/s}$).\nFirst, calculate peak electric field inside the gap: $E_m = \\frac{V_m}{d} = \\frac{100\\text{ V}}{0.002\\text{ m}} = 50{,}000\\text{ V/m}$. Because $E(t) = E_m\\sin(\\omega t)$, its peak time derivative is $\\omega E_m$.\nSecond, compute peak displacement current density using $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$: $J_{d,m} = \\varepsilon_0 \\varepsilon_r \\omega E_m = (8.854\\times 10^{-12})(4)(376.99)(50{,}000) \\approx 6.6758\\times 10^{-4}\\text{ A/m}^2$.\nThird, multiply by plate area $A = 0.05\\text{ m}^2$ to find peak displacement current: $I_{d,m} = J_{d,m} A = (6.6758\\times 10^{-4})(0.05) \\approx 3.3379\\times 10^{-5}\\text{ A} = 33.38\\,\\mu\\text{A}$.\nFinally, cross-check with circuit theory: $C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d} = \\frac{(8.854\\times 10^{-12})(4)(0.05)}{0.002} = 885.4\\text{ pF}$, so peak conduction current in the leads is $I_{c,m} = \\omega C V_m = (376.99)(885.4\\times 10^{-12})(100) \\approx 33.38\\,\\mu\\text{A}$—an exact match."
            },
            {
              "label": "Poynting Vector & Free-Space Wave Impedance ($\\eta_0$)",
              "eq": "\\begin{aligned}\\mathbf{S} &= \\mathbf{E} \\times \\mathbf{H} \\;\\;(\\text{W/m}^2) \\\\\\eta_0 &= \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\,\\Omega \\;\\;(= 120\\pi\\,\\Omega) \\\\S_{\\text{avg}} &= E_{\\text{rms}} H_{\\text{rms}} = \\frac{E_{\\text{rms}}^2}{\\eta_0}\\end{aligned}",
              "vars": [
                [
                  "$\\mathbf{S}, S_{\\text{avg}}$",
                  "instantaneous Poynting vector and time-average electromagnetic power density flowing per square meter ($\\text{W/m}^2$)"
                ],
                [
                  "$\\mathbf{E}, \\mathbf{H}$",
                  "electric field intensity ($\\text{V/m}$) and magnetic field intensity ($\\text{A/m}$), perpendicular to each other and to wave travel"
                ],
                [
                  "$\\eta_0$",
                  "intrinsic wave impedance of free space (vacuum or dry air), $\\sqrt{\\mu_0 / \\varepsilon_0} \\approx 376.73\\,\\Omega \\approx 377\\,\\Omega$ (often written $120\\pi\\,\\Omega$)"
                ]
              ],
              "steps": [
                "Compute the free-space intrinsic impedance ratio $E / H = \\eta_0 = \\sqrt{\\mu_0 / \\varepsilon_0} \\approx 377\\,\\Omega$.",
                "Use the right-hand rule on $\\mathbf{E} \\times \\mathbf{H}$ (fingers along $\\mathbf{E}$, curl toward $\\mathbf{H}$, thumb points along power travel $\\mathbf{S}$).",
                "For sinusoidal waves, make sure you use **root-mean-square (RMS)** values in $S_{\\text{avg}} = E_{\\text{rms}}^2 / \\eta_0$ (or include $\\frac{1}{2}$ if using peak amplitude: $S_{\\text{avg}} = E_m^2 / (2\\eta_0)$)."
              ],
              "variations": [
                "**Inside a lossless dielectric ($\\varepsilon_r, \\mu_r$):** Wave impedance drops to $\\eta = \\eta_0 \\sqrt{\\mu_r / \\varepsilon_r}$ (for non-magnetic glass with $\\varepsilon_r = 4$, $\\eta \\approx 377 / 2 = 188.5\\,\\Omega$).",
                "**Power hitting a receiving area $A$:** Multiply $P_{\\text{avg}} = S_{\\text{avg}} \\cdot A$."
              ],
              "example": "A uniform plane wave in free space has $E_{\\text{rms}} = 100\\text{ V/m}$ along $+\\hat{a}_x$ and $\\mathbf{H}$ along $+\\hat{a}_y$. With $\\eta_0 = 376.73\\,\\Omega$ ($\\approx 377\\,\\Omega$), $H_{\\text{rms}} = 100 / 376.73 \\approx 0.2654\\text{ A/m}$, average power density is $S_{\\text{avg}} = 100^2 / 376.73 \\approx 26.54\\text{ W/m}^2$ ($26.53\\text{ W/m}^2$ using rounded $377\\,\\Omega$), and $\\hat{a}_x \\times \\hat{a}_y = +\\hat{a}_z$.",
              "trap": "Always verify whether the prompt specifies **peak** $E_m$ (use $S_{\\text{avg}} = E_m^2 / (2\\eta_0)$) or **RMS** $E_{\\text{rms}}$ (use $S_{\\text{avg}} = E_{\\text{rms}}^2 / \\eta_0$). Missing the factor of $2$ doubles the answer.",
              "problem": "A uniform electromagnetic wave travels through free space ($\\eta_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 376.73\\,\\Omega \\approx 377\\,\\Omega$) with $E_{\\text{rms}} = 100\\text{ V/m}$ pointing along $+\\hat{a}_x$ and $\\mathbf{H}$ pointing along $+\\hat{a}_y$. Find $H_{\\text{rms}}$, average power density $S_{\\text{avg}}$, and the direction of power flow.",
              "answer": "$H_{\\text{rms}} \\approx 0.2654\\text{ A/m}$ ($0.2653\\text{ A/m}$ using $377\\,\\Omega$); $S_{\\text{avg}} \\approx \\mathbf{26.54\\text{ W/m}^2}$ ($26.53\\text{ W/m}^2$ using $377\\,\\Omega$); direction is **$+\\hat{a}_z$**.",
              "walkthrough": "We are given a uniform plane wave in free space with root-mean-square (RMS) electric field $E_{\\text{rms}} = 100\\text{ V/m}$ along $+\\hat{a}_x$ and magnetic field $\\mathbf{H}$ along $+\\hat{a}_y$.\nFirst, check free-space intrinsic impedance using $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$ and $\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ F/m}$: $\\eta_0 = \\sqrt{\\mu_0 / \\varepsilon_0} \\approx 376.73\\,\\Omega$ (commonly rounded to $377\\,\\Omega$ or $120\\pi\\,\\Omega$).\nSecond, find the magnetic field amplitude: $H_{\\text{rms}} = \\frac{E_{\\text{rms}}}{\\eta_0} = \\frac{100\\text{ V/m}}{376.73\\,\\Omega} \\approx 0.2654\\text{ A/m}$ (using $377\\,\\Omega$ gives $0.2653\\text{ A/m}$).\nThird, calculate average power density from the Poynting vector: $S_{\\text{avg}} = E_{\\text{rms}} H_{\\text{rms}} = \\frac{E_{\\text{rms}}^2}{\\eta_0} = \\frac{10{,}000}{376.73} \\approx 26.54\\text{ W/m}^2$ ($26.53\\text{ W/m}^2$ using rounded $377\\,\\Omega$).\nFourth, apply the cross-product direction rule to $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$: $\\hat{a}_x \\times \\hat{a}_y = +\\hat{a}_z$, so electromagnetic energy flows along **$+\\hat{a}_z$**."
            },
            {
              "label": "Skin Depth ($\\delta$) in AC Conductors",
              "eq": "\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} = \\frac{1}{\\sqrt{\\pi f \\mu_0 \\mu_r \\sigma}}",
              "vars": [
                [
                  "$\\delta$",
                  "skin depth in meters ($\\text{m}$): the depth below the conductor surface where alternating current (AC) density drops to $e^{-1} \\approx 36.8\\%$ of its surface value"
                ],
                [
                  "$f$",
                  "AC frequency in hertz ($\\text{Hz}$); at direct current (DC, $f = 0$), $\\delta \\to \\infty$ (uniform current across the whole wire)"
                ],
                [
                  "$\\mu = \\mu_0 \\mu_r$",
                  "absolute magnetic permeability of the conductor ($\\text{H/m}$; $\\mu_r \\approx 1$ for copper and aluminum, much larger for steel)"
                ],
                [
                  "$\\sigma$",
                  "electrical conductivity of the metal in siemens per meter ($\\text{S/m}$; annealed copper $\\approx 5.8 \\times 10^7\\text{ S/m}$, aluminum $\\approx 3.5 \\times 10^7\\text{ S/m}$)"
                ]
              ],
              "steps": [
                "Convert frequency $f$ to hertz, conductivity $\\sigma$ to $\\text{S/m}$, and check relative permeability $\\mu_r$ ($1$ for non-magnetic copper or aluminum).",
                "Multiply $\\pi f \\mu_0 \\mu_r \\sigma$ inside the denominator, take the square root, and take the reciprocal to obtain $\\delta$ in meters.",
                "For scaling questions on the same metal, remember $\\delta \\propto 1 / \\sqrt{f}$: quadrupling frequency cuts skin depth in **half**, raising high-frequency AC resistance."
              ],
              "variations": [
                "**Aluminum Conductor Steel-Reinforced (ACSR) insight:** At $60\\text{ Hz}$, aluminum ($\\sigma = 3.5\\times 10^7\\text{ S/m}$) has skin depth $\\delta \\approx 11.0\\text{ mm}$, so outer aluminum strands carry nearly all the current while the inner steel core supplies tensile strength.",
                "**Radio-frequency (RF) copper thickness:** At $1\\text{ MHz}$, copper's skin depth shrinks to just **$66.1\\,\\mu\\text{m}$**—thinner than a sheet of paper—which is why RF coils use hollow tubing or finely braided **Litz wire**."
              ],
              "example": "For annealed copper ($\\sigma = 5.8\\times 10^7\\text{ S/m}$, $\\mu_r = 1$) at $60\\text{ Hz}$: $\\pi(60)(4\\pi\\times 10^{-7})(5.8\\times 10^7) \\approx 1.3738\\times 10^4\\text{ m}^{-2}$, giving $\\delta = 1/\\sqrt{1.3738\\times 10^4} \\approx 8.53\\text{ mm}$. Quadrupling frequency to $240\\text{ Hz}$ halves skin depth to $4.27\\text{ mm}$.",
              "trap": "Because $\\delta$ shrinks as $1/\\sqrt{f}$ (not $1/f$), doubling frequency cuts skin depth to $0.707\\delta$—you must **quadruple** frequency to cut skin depth in **half**.",
              "problem": "Using $\\mu_r = 1$ and conductivity $\\sigma = 5.8 \\times 10^7\\text{ S/m}$, compute the skin depth $\\delta$ of annealed copper at (a) $60\\text{ Hz}$, (b) $240\\text{ Hz}$, and (c) $1\\text{ MHz}$—and compare with aluminum ($\\sigma = 3.5 \\times 10^7\\text{ S/m}$) at $60\\text{ Hz}$.",
              "answer": "Copper: (a) **$8.53\\text{ mm}$** at $60\\text{ Hz}$, (b) **$4.27\\text{ mm}$** at $240\\text{ Hz}$ (exact half), (c) **$66.1\\,\\mu\\text{m}$** at $1\\text{ MHz}$. Aluminum at $60\\text{ Hz}$: **$10.98\\text{ mm}$**.",
              "walkthrough": "Apply the conductor skin-depth formula $\\delta = 1 / \\sqrt{\\pi f \\mu_0 \\mu_r \\sigma}$ with $\\mu_0 = 4\\pi\\times 10^{-7}\\text{ H/m}$ and $\\mu_r = 1$.\nFor part (a), copper ($\\sigma = 5.8\\times 10^7\\text{ S/m}$) at $f = 60\\text{ Hz}$: evaluate the product inside the square root, $\\pi(60)(4\\pi\\times 10^{-7})(5.8\\times 10^7) \\approx 1.3738\\times 10^4\\text{ m}^{-2}$. Taking the square root gives $117.21\\text{ m}^{-1}$, and inverting gives $\\delta = \\frac{1}{117.21} \\approx 8.532\\times 10^{-3}\\text{ m} \\approx 8.53\\text{ mm}$.\nFor part (b), raising frequency $4\\times$ from $60\\text{ Hz}$ to $240\\text{ Hz}$ divides $\\delta$ by $\\sqrt{4} = 2$: $\\delta(240\\text{ Hz}) = \\frac{8.532\\text{ mm}}{2} \\approx 4.27\\text{ mm}$.\nFor part (c), at $1\\text{ MHz} = 10^6\\text{ Hz}$: the product inside the square root is $2.2897\\times 10^8\\text{ m}^{-2}$, whose reciprocal square root is $\\delta = \\frac{1}{15{,}132} \\approx 6.609\\times 10^{-5}\\text{ m} \\approx 66.1\\,\\mu\\text{m}$.\nFinally, for aluminum ($\\sigma = 3.5\\times 10^7\\text{ S/m}$) at $60\\text{ Hz}$: $\\pi(60)(4\\pi\\times 10^{-7})(3.5\\times 10^7) \\approx 8.290\\times 10^3\\text{ m}^{-2}$, yielding $\\delta = \\frac{1}{91.05} \\approx 10.98\\text{ mm}$ (slightly deeper than copper because aluminum has lower conductivity)."
            }
          ]
        }
      ]
    },
    {
      "id": "deep-cuts",
      "heading": "6. Deep-Cut Terms, Quirky Facts & Real-World Applications",
      "lead": "Electromagnetism board exams frequently test conceptual links between Maxwell's equations, transformer hardware, cable insulation, conductor Geometric Mean Radius (GMR), and advanced math—review these 14 deep cuts to turn theory items into fast, reliable points.",
      "blocks": [
        {
          "type": "deepcuts",
          "title": "14 High-Yield Electromagnetism Concepts, Hardware Rules & Exam Deep Cuts",
          "items": [
            {
              "term": "Electrostatic Shielding & Faraday Cage",
              "tag": "Electrostatics",
              "meaning": "Inside any solid or hollow metal conductor in **electrostatic equilibrium**, free electrons rearrange almost instantly until the internal electric field cancels to **exact zero ($\\mathbf{E}_{\\text{in}} = \\mathbf{0}$)**. As a result, the entire conductor sits at one constant voltage (an **equipotential** region), and **100% of any excess net charge resides strictly on the outer surface**.",
              "application": "Coaxial cable copper braids, shielded magnetic resonance imaging (MRI) rooms, avionics enclosures, and an airplane's aluminum skin all act as **Faraday cages**, guiding external static fields and lightning current around the outside shell so electronics and passengers inside stay safe.",
              "twist": "Watch two classic exam traps: first, $\\mathbf{E}_{\\text{in}} = \\mathbf{0}$ does **not** mean $V_{\\text{in}} = 0$—unless the metal is grounded, the interior stays at the **same constant voltage as the outer surface**. Second, a thin aluminum cage blocks static electric fields cleanly, whereas blocking steady low-frequency magnetic fields requires thick, high-permeability ($\\mu_r$) ferromagnetic shielding.",
              "problem": "Inside a hollow charged metal sphere in electrostatic equilibrium, what are the electric field $E_{\\text{in}}$ and electric potential $V_{\\text{in}}$—and does a thin aluminum box shield steady low-frequency magnetic fields as well as static electric fields?",
              "answer": "**$E_{\\text{in}} = 0$** everywhere inside, while **$V_{\\text{in}}$ equals the constant outer surface voltage** (not necessarily zero). Thin metal shields static electric fields cleanly, whereas steady magnetic fields require thick high-$\\mu_r$ ferromagnetic shielding."
            },
            {
              "term": "No Magnetic Monopoles ($\\nabla \\cdot \\mathbf{B} = 0$)",
              "tag": "Maxwell's Laws",
              "meaning": "Electric charges exist individually as isolated positive or negative poles ($\\nabla \\cdot \\mathbf{D} = \\rho_v$), whereas isolated single North or South magnetic poles have never been observed in nature. Every magnetic flux line must form a **continuous closed loop**, expressed mathematically by **Gauss's Law for Magnetism**: $\\nabla \\cdot \\mathbf{B} = 0$ (or in integral form, $\\oint_S \\mathbf{B} \\cdot d\\mathbf{S} = 0$).",
              "application": "If you cut a bar magnet in half, you do not isolate a North pole—you create **two smaller complete magnets**, each carrying both a North pole and a South pole. In every motor and transformer, magnetic flux leaving one pole face must always complete a closed path back through the core.",
              "twist": "Any vector field with zero divergence ($\\nabla \\cdot \\mathbf{B} = 0$) is called a **solenoidal** field. Whenever a board question asks which Maxwell equation forbids magnetic monopoles—or explains why net magnetic flux leaving any closed surface is always zero—choose **$\\nabla \\cdot \\mathbf{B} = 0$**.",
              "problem": "Which Maxwell equation states that isolated magnetic monopoles do not exist, and what is the technical name for any vector field whose divergence is zero?",
              "answer": "**$\\nabla \\cdot \\mathbf{B} = 0$** (Gauss's Law for Magnetism); any field with zero divergence is called **solenoidal**."
            },
            {
              "term": "Displacement Current ($\\varepsilon\\,\\partial\\mathbf{E}/\\partial t$)",
              "tag": "Maxwell's Laws",
              "meaning": "The original form of Ampere's Law worked only for steady direct current (DC) and broke down inside a charging capacitor, where no electrons physically cross the insulating gap. James Clerk Maxwell completed the law by adding **displacement current density** $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t = \\varepsilon\\,\\partial\\mathbf{E}/\\partial t$, showing that a **time-varying electric field** produces a curling magnetic field just like real moving charge does ($\\nabla \\times \\mathbf{H} = \\mathbf{J}_c + \\partial\\mathbf{D}/\\partial t$).",
              "application": "Displacement current explains how alternating current (AC) signals pass through capacitors—conduction current flows in the metal leads while an equal displacement current bridges the dielectric gap—and it is the exact mechanism that allows **electromagnetic waves** (radio, Wi-Fi, 5G, and light) to travel through empty space.",
              "twist": "In empty space, displacement current involves **zero moving electrons**; it arises purely from a changing electric field. Under steady **direct current (DC)**, $\\partial\\mathbf{E}/\\partial t = 0$, so displacement current drops to exact zero.",
              "problem": "No electrons cross the dielectric inside a charging AC capacitor, yet magnetic fields still wrap around the gap. What term did Maxwell add to Ampere's law to explain this, and what is its value for steady DC?",
              "answer": "**Displacement current density** $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t = \\varepsilon\\,\\partial\\mathbf{E}/\\partial t$; for steady direct current (DC), $\\partial\\mathbf{E}/\\partial t = 0$, so displacement current is **zero**."
            },
            {
              "term": "Skin Effect in High-Frequency AC Conductors",
              "tag": "AC Conductors",
              "meaning": "While steady direct current (DC) spreads uniformly across a wire's entire cross-section, **alternating current (AC) crowds toward the outer skin** of the conductor because changing internal magnetic flux induces opposing eddy currents in the center. The effective conduction thickness, called **skin depth** ($\\delta = 1/\\sqrt{\\pi f \\mu \\sigma}$), shrinks as frequency $f$ increases, reducing usable conductor area and raising effective AC resistance ($R_{\\text{AC}} > R_{\\text{DC}}$).",
              "application": "Even at $60\\text{ Hz}$, aluminum's skin depth is only about $11\\text{ mm}$. High-voltage overhead transmission lines take advantage of this by using **Aluminum Conductor Steel-Reinforced (ACSR)** cables—placing high-strength steel in the lightly used core and conductive aluminum strands on the outside—while high-frequency power supplies use finely braided **Litz wire** to minimize skin effect.",
              "twist": "Skin depth scales inversely with the square root of frequency ($\\delta \\propto 1/\\sqrt{f}$), so quadrupling frequency cuts skin depth in **half**. For steady **direct current (DC)** where $f = 0$, skin effect disappears completely.",
              "problem": "When AC frequency quadruples on a round conductor, how does skin depth $\\delta$ change, and why can ACSR overhead cables place a steel core at the center without severe extra AC resistance?",
              "answer": "Skin depth scales as $1/\\sqrt{f}$, so quadrupling $f$ cuts $\\delta$ in **half**. At $60\\text{ Hz}$, alternating current crowds toward the outer aluminum strands, leaving the center steel core carrying mechanical tension with very little current."
            },
            {
              "term": "Poynting Vector ($\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$)",
              "tag": "EM Power Flow",
              "meaning": "Named after physicist John Henry Poynting, the **Poynting vector $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$** points in the exact direction of electromagnetic power flow and gives power density in **watts per square meter ($\\text{W/m}^2$)**. By the cross-product right-hand rule, electromagnetic energy always travels perpendicular to both $\\mathbf{E}$ and $\\mathbf{H}$.",
              "application": "Unlike water flowing inside a pipe (a useful analogy for circuit current that stops matching field physics here), electrical energy from a power plant does **not** travel inside the copper atoms themselves. Instead, the wires guide the fields while the actual energy travels through the **electric and magnetic fields in the space surrounding the conductors**, pointing toward the load with only a small fraction entering the metal as $I^2 R$ heat.",
              "twist": "Always preserve the cross-product order **$\\mathbf{E} \\times \\mathbf{H}$**—reversing it to $\\mathbf{H} \\times \\mathbf{E}$ flips the power-flow direction backward. You can also verify its SI unit directly: $(\\text{V/m})(\\text{A/m}) = \\text{W/m}^2$.",
              "problem": "What does the Poynting vector $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$ measure, what are its SI units, and where does electromagnetic energy actually travel from a power plant to a load?",
              "answer": "It measures electromagnetic power flow direction and density in **$\\text{W/m}^2$**; energy travels in the **electric and magnetic fields surrounding the conductors** (guided by the wires), perpendicular to both $\\mathbf{E}$ and $\\mathbf{H}$."
            },
            {
              "term": "Diamagnetic vs. Paramagnetic vs. Ferromagnetic & Curie Temperature",
              "tag": "Magnetic Materials",
              "meaning": "Materials divide into three magnetic classes based on their relative permeability $\\mu_r$. **Diamagnetic** materials ($\\mu_r < 1$, such as copper, bismuth, and water) weakly **repel** magnetic fields. **Paramagnetic** materials ($\\mu_r$ slightly greater than $1$, such as aluminum and oxygen) weakly **attract** fields. **Ferromagnetic** materials ($\\mu_r \\gg 1$, ranging from hundreds to thousands, such as iron, nickel, cobalt, and silicon steel) align microscopic magnetic domains to amplify flux dramatically—until heated above their **Curie temperature ($T_C$)**, where thermal vibration destroys domain alignment and turns them ordinary **paramagnetic**.",
              "application": "Motors and transformers use **soft ferromagnetic** silicon steel for high permeability and low hysteresis loss, while permanent-magnet machines use **hard ferromagnetic** neodymium or alnico alloys. Thermal protection keeps rotor magnets safely below their Curie temperature (about $770^\\circ\\text{C}$ for pure iron and around $310^\\circ\\text{C}$ for neodymium alloys) so they never demagnetize.",
              "twist": "Keep the three permeability bands straight: $\\mu_r < 1$ is **diamagnetic**, $\\mu_r$ slightly above $1$ is **paramagnetic**, and $\\mu_r \\gg 1$ is **ferromagnetic** (showing hysteresis and saturation—all lost once temperature exceeds the **Curie temperature**).",
              "problem": "How do diamagnetic, paramagnetic, and ferromagnetic materials differ in $\\mu_r$, and what happens to a ferromagnetic core heated above its Curie temperature?",
              "answer": "**Diamagnetic** materials have $\\mu_r < 1$ (weakly repelled); **paramagnetic** materials have $\\mu_r$ slightly greater than $1$ (weakly attracted); **ferromagnetic** materials have $\\mu_r \\gg 1$ (strong domain alignment). Above the **Curie temperature**, ferromagnetic materials lose domain alignment and become **paramagnetic**."
            },
            {
              "term": "Transformer Core Losses: Silicon Steel vs. Thin Insulated Laminations",
              "tag": "Core Losses",
              "meaning": "Alternating magnetic flux heats iron cores through two separate physical mechanisms that require **two distinct engineering fixes**. **Hysteresis loss** ($P_h \\propto f B_{\\max}^{1.6}$) comes from repeatedly flipping magnetic domains and is reduced by using **silicon steel** (adding $3\\text{–}4\\%$ silicon narrows the $B$–$H$ hysteresis loop and raises electrical resistivity). **Eddy-current loss** ($P_e \\propto f^2 B_{\\max}^2 t^2$) comes from swirling induced currents inside the iron and is reduced by stacking **thin insulated laminations** of thickness $t$ parallel to the flux.",
              "application": "Power-transformer cores stack varnished silicon-steel sheets only $0.23\\text{–}0.35\\text{ mm}$ thick—halving sheet thickness $t$ cuts eddy-current heat loss to **$1/4$** because of $t^2$ scaling. At kilohertz switching frequencies (such as phone chargers and inverters), engineers switch to non-conducting ceramic **ferrite** cores to suppress eddy currents almost completely.",
              "twist": "Never swap which design feature fights which loss: **silicon steel** targets **hysteresis loss**, while **thin insulated laminations** target **eddy-current loss**. Likewise, remember the frequency scaling split: $P_h \\propto f$ while $P_e \\propto f^2$ at constant peak flux density.",
              "problem": "A transformer designer wants to cut hysteresis loss separately from eddy-current loss. Which core material or construction choice specifically targets each loss?",
              "answer": "**Silicon steel** (with a narrow hysteresis loop) reduces **hysteresis loss**, while **thin insulated laminations** stacked parallel to the magnetic flux reduce **eddy-current loss** ($P_e \\propto t^2$)."
            },
            {
              "term": "Permittivity ($\\varepsilon_r$) vs. Dielectric Breakdown Strength ($\\text{kV/mm}$)",
              "tag": "Dielectrics",
              "meaning": "These two insulator specifications measure completely different physical properties. **Relative permittivity ($\\varepsilon_r$, or dielectric constant)** indicates how much an insulator increases charge storage in a capacitor ($C = \\varepsilon_0 \\varepsilon_r A / d$). **Dielectric breakdown strength ($E_{\\text{br}}$, in $\\text{kV/mm}$ or $\\text{MV/m}$)** is the **maximum electric field** the material can withstand before an electrical arc punches through it.",
              "application": "Pure water has a very high relative permittivity ($\\varepsilon_r \\approx 80$) yet makes a poor high-voltage insulator, whereas transformer mineral oil ($\\varepsilon_r \\approx 2.2$), mica, and **cross-linked polyethylene (XLPE)** cable insulation excel because of their high **dielectric breakdown strength** ($15\\text{–}100\\text{ kV/mm}$). Dry air breaks down near **$3\\text{ kV/mm}$**, which triggers corona discharge around high-voltage lines.",
              "twist": "Never assume that a high $\\varepsilon_r$ means high breakdown voltage. The maximum safe voltage across a uniform flat insulator of thickness $d$ is **$V_{\\max} = E_{\\text{br}} \\cdot d$**—relative permittivity sets capacitance $C$, whereas dielectric strength sets the spark-over ceiling.",
              "problem": "Why does pure water ($\\varepsilon_r \\approx 80$) make a poor high-voltage insulator compared with mineral oil ($\\varepsilon_r \\approx 2.2$) or XLPE, and what sets the spark-over voltage of an insulator slab?",
              "answer": "Relative permittivity $\\varepsilon_r$ measures charge storage ($C$), whereas **dielectric breakdown strength ($E_{\\text{br}}$)** sets the spark-over ceiling ($V_{\\max} = E_{\\text{br}} \\cdot d$). Mineral oil and cross-linked polyethylene (XLPE) have far higher dielectric strength than water."
            },
            {
              "term": "Electrostatic & Magnetic Boundary Conditions",
              "tag": "Field Boundaries",
              "meaning": "When electromagnetic fields cross a boundary between two materials, four exact rules govern continuity. For electric fields, **tangential $E$ is always continuous** ($E_{t1} = E_{t2}$), while **normal $D$ jumps by any free surface charge density** ($D_{n1} - D_{n2} = \\rho_s$, staying continuous when $\\rho_s = 0$). For magnetic fields, **normal $B$ is always continuous** ($B_{n1} = B_{n2}$), while **tangential $H$ jumps by any surface current density $K$** ($H_{t1} - H_{t2} = K$, staying continuous when $K = 0$).",
              "application": "At the boundary between a steel core and an air gap inside an inductor or motor, normal flux density stays equal ($B_{\\text{gap}} = B_{\\text{core}}$). Because air has $\\mu_r = 1$ while steel has $\\mu_r \\gg 1$, the air-gap field intensity $H_{\\text{gap}} = B/\\mu_0$ jumps thousands of times higher than $H_{\\text{core}}$, storing almost all of the magnetic energy inside the air gap.",
              "twist": "Memorize the source-free continuous quartet **$E_t, D_n, B_n, H_t$** (when $\\rho_s = 0$ and $K = 0$). Watch the insulation-void trap: normal **$E$** is not continuous ($E_{n2} = (\\varepsilon_{r1}/\\varepsilon_{r2})E_{n1}$), so electric stress spikes inside tiny air bubbles ($\\varepsilon_r = 1$) trapped in solid cable insulation, causing partial discharge.",
              "problem": "Across a source-free boundary between two media ($\\rho_s = 0$, $K = 0$), which four field components remain continuous—and why do tiny air bubbles inside solid cable insulation fail first?",
              "answer": "**$E_t, D_n, B_n, H_t$** remain continuous. Because normal flux density $D_n$ is continuous, the normal electric field jumps by $E_{\\text{air}} = (\\varepsilon_{r,\\text{ins}}/1)E_{\\text{ins}}$, concentrating stress inside the air void until partial discharge occurs."
            },
            {
              "term": "Conformal Mapping & Cauchy–Riemann Analytic Condition",
              "tag": "DE / Adv Math",
              "meaning": "A complex function $w(z) = u(x, y) + j v(x, y)$ that is **analytic** (differentiable in the complex plane) satisfies the **Cauchy–Riemann equations**: $\\partial u/\\partial x = \\partial v/\\partial y$ and $\\partial u/\\partial y = -\\partial v/\\partial x$. Differentiating once more proves that both $u(x, y)$ and $v(x, y)$ **automatically satisfy two-dimensional Laplace's equation** ($\\nabla^2 u = 0$ and $\\nabla^2 v = 0$), and their constant-value contour curves intersect everywhere at exact **$90^\\circ$ angles** (angle-preserving, or **conformal**).",
              "application": "High-voltage engineers use conformal mapping to transform awkward two-dimensional geometries—such as off-center coaxial cables, sharp microstrip edges, or motor stator slots—onto simple parallel plates, immediately obtaining perpendicular **equipotential contours** ($u = \\text{constant}$) and **electric flux lines** ($v = \\text{constant}$).",
              "twist": "Whenever an exam links **analytic functions** or the **Cauchy–Riemann equations** to electrostatics, remember that $u$ and $v$ are **harmonic conjugates** satisfying the two-dimensional partial differential equation (PDE) $\\nabla^2 V = 0$ with mutually perpendicular field and voltage lines.",
              "problem": "When a complex function $w(z) = u(x,y) + jv(x,y)$ satisfies the Cauchy–Riemann equations, what PDE do $u$ and $v$ automatically obey, and at what angle do their contour families intersect?",
              "answer": "Both $u$ and $v$ obey **two-dimensional Laplace's equation** ($\\nabla^2 u = \\nabla^2 v = 0$), and their contour families (equipotentials and flux lines) intersect everywhere at **$90^\\circ$** (conformal mapping)."
            },
            {
              "term": "Bessel Function Roots in Cylindrical Waveguides",
              "tag": "DE / Adv Math",
              "meaning": "Solving Maxwell's wave equation inside a **round cylindrical metal waveguide** produces **Bessel's differential equation**, whose finite-at-center solutions are **Bessel functions of the first kind, $J_n(x)$** (decaying radial ripples—as a visual analogy, much like standing ripples on a circular drumhead). Because the tangential electric field must drop to zero at the conducting cylinder wall ($\\rho = a$), allowed propagation modes exist only at the **roots (zeros)** where $J_n(x) = 0$ for transverse magnetic (TM) modes or $J_n'(x) = 0$ for transverse electric (TE) modes.",
              "application": "Radar feeds, satellite dish horns, and circular microwave waveguides rely on exact tabulated Bessel roots—such as the first root $x_{01} \\approx 2.405$ of $J_0(x) = 0$ ($\\text{TM}_{01}$ mode) and $x'_{11} \\approx 1.841$ of $J_1'(x) = 0$ (dominant $\\text{TE}_{11}$ mode)—to set the **cutoff frequency** below which waves cannot propagate.",
              "twist": "For any real order $n \\ge 0$, the equation $J_n(x) = 0$ has **infinitely many strictly real, positive roots** (never only finitely many and never complex)—each higher root corresponds to a higher radial waveguide cutoff mode.",
              "problem": "In a cylindrical metal waveguide, what equation's roots determine allowed TM and TE cutoff modes, and how many positive real roots does $J_n(x) = 0$ have?",
              "answer": "Roots of **Bessel functions of the first kind** ($J_n(x) = 0$ for transverse magnetic, TM, modes and $J_n'(x) = 0$ for transverse electric, TE, modes); for $n \\ge 0$, $J_n(x) = 0$ has **infinitely many strictly real positive roots**."
            },
            {
              "term": "Composite Conductor GMR ($r' = 0.7788r$ & 3-Strand Vertical $1.7037r$)",
              "tag": "April 2026 Lead",
              "meaning": "Magnetic flux linking the inside of a solid round wire of physical radius $r$ adds an internal inductance term of $1/4$ to the external logarithm. Folding that internal flux into a single clean formula $\\frac{\\mu_0}{2\\pi}\\ln(D/r')$ defines the solid wire's **Geometric Mean Radius (GMR)** as $r' = e^{-1/4}r \\approx 0.7788r$. For a bundle of $N$ identical strands, the overall GMR is the $N^2$-th root of the product of all $N$ self-terms ($r'$) and all $N(N-1)$ center-to-center mutual distances ($d_{ij}$).",
              "application": "Power transmission engineers compute composite conductor GMR to find line inductance per kilometer. For example, three identical touching strands of radius $r$ stacked vertically have center-to-center distances $2r$ (adjacent pairs, counted twice each for $4$ factors) and $4r$ (top-to-bottom pair, counted twice for $2$ factors), giving $\\text{GMR} = [(0.7788r)^3 (2r)^4 (4r)^2]^{1/9} \\approx 1.7037r$ (larger than $1.4605r$ for a compact triangular bundle).",
              "twist": "Never substitute the physical radius $r$ for a strand's self-distance inside a GMR product—always use $r' = 0.7788r$ for each strand itself, and remember to count every off-diagonal pair $(i, j)$ **twice** (both $d_{ij}$ and $d_{ji}$).",
              "problem": "Why is a solid round wire's GMR $0.7788r$ smaller than its physical radius $r$, and what is the GMR of three identical touching strands stacked vertically?",
              "answer": "Internal magnetic flux linkages fold into the effective self-radius $r' = e^{-1/4}r \\approx 0.7788r$. For three vertical touching strands, $\\text{GMR} = [(0.7788r)^3(2r)^4(4r)^2]^{1/9} \\approx \\mathbf{1.7037r}$."
            },
            {
              "term": "Dielectric Charge Confinement vs. Conductor Spreading",
              "tag": "April 2026 Lead",
              "meaning": "When static electric charge is deposited onto a **metal conductor**, free electrons repel one another and redistribute across the entire outer surface within microseconds until the whole surface reaches one equal voltage. By contrast, when static charge is placed onto a **solid dielectric** (an electrical insulator), electrons are tightly bound to their parent atoms and can only polarize locally—so the deposited charge stays **confined to the region where it was placed**.",
              "application": "Electrostatic powder painting, industrial dust precipitators, photocopier drums, and high-voltage insulator surface-tracking tests all rely on static charge remaining localized on insulating surfaces rather than spreading away.",
              "twist": "Do not confuse the **polarized interior** of a dielectric (which has zero net free volume charge and only bound polarization charge at its boundaries) with **deposited static charge** on an insulator surface (which remains trapped locally where placed).",
              "problem": "What happens to a localized static charge placed on a solid dielectric compared with placing it on a copper sphere?",
              "answer": "On a **dielectric**, the charge remains **confined near the placement region** because there are no free electrons to carry it away; on a **copper sphere** (conductor), the charge spreads evenly over the entire outer surface."
            },
            {
              "term": "Coaxial Cable Optimal Stress Ratio ($b/a = e \\approx 2.718$)",
              "tag": "Cable Design",
              "meaning": "In a coaxial cable with inner conductor radius $a$, outer sheath inner radius $b$, and applied voltage $V$, the electric field is strongest right at the inner conductor surface ($r = a$), where $E_{\\max} = \\frac{V}{a\\ln(b/a)}$. Holding the outer sheath radius $b$ fixed and differentiating $a\\ln(b/a)$ to minimize peak stress $E_{\\max}$ yields the exact optimum $\\ln(b/a) = 1$, or **$b/a = e \\approx 2.718$**.",
              "application": "High-voltage (HV) coaxial power cables and gas-insulated substation busbars choose their conductor-to-sheath radius ratio close to $2.718$ so the insulation avoids premature breakdown from either a too-thin inner wire (sharp field crowding) or an overly thin insulation wall.",
              "twist": "Making the inner radius $a$ nearly equal to $b$ does **not** lower electric stress—it pinches the gap $(b - a) \\to 0$ and drives $E_{\\max} \\to \\infty$. Always use the natural logarithm $\\ln(b/a)$, never $\\log_{10}(b/a)$.",
              "problem": "For a fixed outer sheath radius $b$ and operating voltage $V$, what radius ratio $b/a$ minimizes peak electric stress $E_{\\max}$ in a coaxial cable?",
              "answer": "**$b/a = e \\approx 2.718$**, which minimizes peak stress at the inner conductor to $E_{\\max} = V/a = eV/b$."
            }
          ]
        }
      ]
    }
  ],
  "problemFirst": true
});
