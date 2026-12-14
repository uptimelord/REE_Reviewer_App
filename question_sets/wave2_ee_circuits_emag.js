window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_ee_circuits_emag",
  "title": "Wave 2 Mastery: Electromagnetism & Electric Circuits 1–2",
  "shortTitle": "Wave 2 · Emag & Circuits 1–2",
  "subject": "EE Professional Subjects",
  "weekTag": "Wave 2 · Gap Closure",
  "recommendedMinutes": 180,
  "description": "181 Python-verified REE board items (109 Concept/Twist + 72 Computation) covering Engineering Electromagnetism (72), Electric Circuits 1: DC & Network Theorems (66), and Electric Circuits 2: AC, Transients & Polyphase (43), including April 2026 board audit leads.",
  "codes": {
    "Engineering Electromagnetism 1": "EE 01",
    "DC Circuits & Network Theorems": "EE 02–03",
    "AC, Transients & Polyphase": "EE 04–05"
  },
  "questions": [
    {
      "id": "w2ee1-001",
      "number": 1,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Method Selection",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "coordinates",
        "cylindrical"
      ],
      "variantGroupId": "vg-emag-coord-01",
      "prompt": "You must compute the electric flux leaving a long, straight coaxial cable of finite length $L$ and outer radius $\\rho = b$. Which coordinate system and differential surface element $d\\mathbf{S}$ on the curved outer sheath make the integral simplest?",
      "choices": [
        "Cylindrical coordinates with $d\\mathbf{S} = d\\rho\\,dz\\,\\hat{a}_\\phi$",
        "Spherical coordinates with $d\\mathbf{S} = r^2\\sin\\theta\\,d\\theta\\,d\\phi\\,\\hat{a}_r$",
        "Cylindrical coordinates with $d\\mathbf{S} = \\rho\\,d\\phi\\,dz\\,\\hat{a}_\\rho$",
        "Cartesian coordinates with $d\\mathbf{S} = dx\\,dy\\,\\hat{a}_z$"
      ],
      "answerIndex": 2,
      "solution": "A coaxial cable has axial symmetry along $z$ and constant radius $\\rho = b$, so cylindrical coordinates keep all integration limits constant. On a constant-$\\rho$ cylindrical wall, the outward normal is $\\hat{a}_\\rho$ and the patch area is arc length $(\\rho\\,d\\phi)$ times height $(dz)$. Using $d\\rho\\,dz\\,\\hat{a}_\\phi$ describes a flat meridional slice, while spherical $r^2\\sin\\theta\\,d\\theta\\,d\\phi\\,\\hat{a}_r$ fits a sphere and Cartesian $dx\\,dy\\,\\hat{a}_z$ fits a flat end cap.",
      "calculatorTip": "Always multiply angle differentials by their metric scale factor: $\\rho\\,d\\phi$ in cylindrical, $r\\,d\\theta$ and $r\\sin\\theta\\,d\\phi$ in spherical.",
      "trap": "Forgetting the $\\rho$ factor in $\\rho\\,d\\phi\\,dz$ makes the integral dimensionally wrong (length instead of area).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-002",
      "number": 2,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Vector Operator Identity",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "divergence",
        "curl"
      ],
      "variantGroupId": "vg-emag-vec-01",
      "prompt": "In electrostatics, the electric field is conservative ($\\mathbf{E} = -\\nabla V$). What does the vector identity $\\nabla \\times (\\nabla V) \\equiv \\mathbf{0}$ guarantee about any static electric field?",
      "choices": [
        "The electric field $\\mathbf{E}$ must be perpendicular to all equipotential surfaces.",
        "The scalar potential $V$ must be constant along every coordinate axis.",
        "The divergence of $\\mathbf{E}$ is always zero everywhere in space.",
        "The curl of $\\mathbf{E}$ is always zero, so closed-loop line integrals vanish."
      ],
      "answerIndex": 3,
      "solution": "Taking the curl of any gradient identically yields zero: $\\nabla \\times \\mathbf{E} = -\\nabla \\times (\\nabla V) = \\mathbf{0}$, which by Stokes's theorem means $\\oint \\mathbf{E}\\cdot d\\mathbf{l} = 0$. Divergence is $\\nabla\\cdot\\mathbf{E} = \\rho_v/\\varepsilon_0$, which is nonzero wherever charge exists. Constant $V$ is false because $\\nabla V$ can be nonzero while its curl is zero. While $\\mathbf{E}$ is indeed normal to equipotentials, that comes from the directional derivative of $V$, not from $\\nabla \\times (\\nabla V) = \\mathbf{0}$.",
      "calculatorTip": "Remember the two zero-identities: $\\nabla \\times (\\nabla V) = \\mathbf{0}$ (irrotational) and $\\nabla \\cdot (\\nabla \\times \\mathbf{A}) = 0$ (solenoidal).",
      "trap": "Confusing curl-free ($\\nabla\\times\\mathbf{E}=\\mathbf{0}$) with divergence-free ($\\nabla\\cdot\\mathbf{E}=0$) leads to falsely assuming $\\rho_v = 0$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-003",
      "number": 3,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Physical Meaning of Divergence",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "divergence",
        "gauss"
      ],
      "variantGroupId": "vg-emag-vec-02",
      "prompt": "If the divergence of a vector field $\\mathbf{D}$ is strictly negative ($\\nabla \\cdot \\mathbf{D} < 0$) at a point $P$, what is physically located at point $P$?",
      "choices": [
        "A circulating vortex of electric flux with zero net charge",
        "A net negative free charge density acting as a flux sink",
        "A net positive free charge density acting as a flux source",
        "A perfect conductor in electrostatic equilibrium with zero field"
      ],
      "answerIndex": 1,
      "solution": "By Gauss's law in point form, $\\nabla \\cdot \\mathbf{D} = \\rho_v$. Negative divergence means more flux enters an infinitesimal volume around $P$ than leaves it, which requires a net negative free volume charge density ($\\rho_v < 0$, a sink). Positive divergence indicates a positive charge source, curl ($\\nabla\\times$) measures circulation rather than divergence, and a conductor in equilibrium has $\\mathbf{E}=\\mathbf{0}$ and $\\rho_v=0$ inside.",
      "calculatorTip": "Positive divergence = source ($+\\rho_v$); negative divergence = sink ($-\\rho_v$); zero divergence = solenoidal.",
      "trap": "Mistaking negative divergence for field lines pointing away from $P$ reverses the sign of $\\rho_v$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-004",
      "number": 4,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Stokes's Theorem Domain",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "stokes",
        "curl"
      ],
      "variantGroupId": "vg-emag-vec-03",
      "prompt": "Stokes's theorem converts a closed line integral $\\oint_C \\mathbf{H}\\cdot d\\mathbf{l}$ into a surface integral $\\iint_S (\\nabla \\times \\mathbf{H})\\cdot d\\mathbf{S}$. Which requirement must the surface $S$ satisfy?",
      "choices": [
        "It must be an open surface bounded by the closed contour $C$.",
        "It must be perpendicular to $\\mathbf{H}$ at every point on $C$.",
        "It must be a flat planar surface lying strictly in the $xy$-plane.",
        "It must be a closed surface enclosing the entire current loop."
      ],
      "answerIndex": 0,
      "solution": "Stokes's theorem relates a closed 1D boundary loop $C$ to any smooth open 2D cap $S$ whose rim is $C$, with orientation given by the right-hand rule. A closed surface has no boundary loop $C$ (and belongs to the Divergence theorem). The open surface $S$ does not need to be flat or perpendicular to $\\mathbf{H}$—any cap bounded by $C$ gives the same flux of $\\nabla\\times\\mathbf{H}$.",
      "calculatorTip": "Divergence theorem: closed surface $S$ enclosing 3D volume $V$. Stokes's theorem: closed loop $C$ bounding open 2D surface $S$.",
      "trap": "Applying Stokes's theorem to a closed surface makes the boundary $C$ vanish and gives zero trivially.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-005",
      "number": 5,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Laplacian Equation Selection",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "laplace",
        "poisson"
      ],
      "variantGroupId": "vg-emag-vec-04",
      "prompt": "Inside the insulating dielectric between two coaxial capacitor plates, there is no free volume charge ($\\rho_v = 0$). Which partial differential equation governs the electric potential $V$ inside that dielectric?",
      "choices": [
        "Laplace's equation, $\\nabla^2 V = 0$",
        "Poisson's equation, $\\nabla^2 V = -\\rho_v/\\varepsilon$",
        "Wave equation, $\\nabla^2 V = \\mu\\varepsilon\\,\\partial^2 V/\\partial t^2$",
        "Ampere's point law, $\\nabla \\times \\mathbf{H} = \\mathbf{J}$"
      ],
      "answerIndex": 0,
      "solution": "Poisson's equation $\\nabla^2 V = -\\rho_v/\\varepsilon$ reduces to Laplace's equation $\\nabla^2 V = 0$ whenever the region is charge-free ($\\rho_v = 0$). Using Poisson's equation with nonzero $\\rho_v$ assumes free space charge inside the dielectric, the wave equation applies to time-varying propagation rather than electrostatics, and Ampere's law governs magnetic fields from current density.",
      "calculatorTip": "Zero free charge in electrostatics ($\\rho_v = 0$) immediately simplifies Poisson's equation to $\\nabla^2 V = 0$.",
      "trap": "Forgetting that capacitor dielectrics are charge-free ($\\rho_v = 0$) leads to unnecessary Poisson terms.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-006",
      "number": 6,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Reversed Unknown (Coordinate Transformation)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "cylindrical",
        "unit-vectors"
      ],
      "variantGroupId": "vg-emag-coord-02",
      "prompt": "At a point $P$ in the first quadrant where $x = y > 0$, a uniform vector field points strictly along $+\\hat{a}_x$. What are its cylindrical components $(A_\\rho, A_\\phi)$ at $P$?",
      "choices": [
        "$A_\\rho = 0$ and $A_\\phi = +A$",
        "$A_\\rho = +A/\\sqrt{2}$ and $A_\\phi = +A/\\sqrt{2}$",
        "$A_\\rho = +A$ and $A_\\phi = 0$",
        "$A_\\rho = +A/\\sqrt{2}$ and $A_\\phi = -A/\\sqrt{2}$"
      ],
      "answerIndex": 3,
      "solution": "At $x = y > 0$, the azimuth angle is $\\phi = 45^\\circ$. Projecting $\\hat{a}_x$ onto cylindrical unit vectors gives $\\hat{a}_x = \\cos\\phi\\,\\hat{a}_\\rho - \\sin\\phi\\,\\hat{a}_\\phi$. Thus $A_\\rho = A\\cos 45^\\circ = +A/\\sqrt{2}$ and $A_\\phi = -A\\sin 45^\\circ = -A/\\sqrt{2}$. Taking $+A/\\sqrt{2}$ for $A_\\phi$ misses the clockwise tilt of $\\hat{a}_x$ relative to $\\hat{a}_\\phi$, while $(A,0)$ or $(0,A)$ ignores the $45^\\circ$ angle.",
      "calculatorTip": "Memorize $\\hat{a}_x = \\cos\\phi\\,\\hat{a}_\\rho - \\sin\\phi\\,\\hat{a}_\\phi$; check the sign of $A_\\phi$ by seeing if $+x$ points clockwise ($-\\hat{a}_\\phi$) or counterclockwise ($+\\hat{a}_\\phi$).",
      "trap": "Dropping the minus sign on $\\sin\\phi\\,\\hat{a}_\\phi$ is the most common coordinate-conversion error.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-007",
      "number": 7,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Solenoidal Field Condition",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "divergence",
        "solenoidal"
      ],
      "variantGroupId": "vg-emag-vec-05",
      "prompt": "For a static vector field $\\mathbf{F} = (k x)\\hat{a}_x + (3y)\\hat{a}_y - (5z)\\hat{a}_z$ to be solenoidal everywhere, what must the constant $k$ equal?",
      "choices": [
        "$k = 8$",
        "$k = -2$",
        "$k = 2$",
        "$k = 0$"
      ],
      "answerIndex": 2,
      "solution": "A vector field is solenoidal when its divergence is identically zero: $\\nabla \\cdot \\mathbf{F} = \\frac{\\partial(kx)}{\\partial x} + \\frac{\\partial(3y)}{\\partial y} + \\frac{\\partial(-5z)}{\\partial z} = k + 3 - 5 = 0$, which requires $k = 2$. Choosing $k = -2$ gives $\\nabla\\cdot\\mathbf{F} = -4$, $k = 8$ flips the sign of $5$, and $k = 0$ leaves $\\nabla\\cdot\\mathbf{F} = -2$.",
      "calculatorTip": "Solenoidal means $\\nabla \\cdot \\mathbf{F} = 0$; just sum the three partial derivatives and set to zero.",
      "trap": "Confusing solenoidal (zero divergence) with irrotational (zero curl) wastes time computing a $3\\times 3$ determinant.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-008",
      "number": 8,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Concept/Twist",
      "twistType": "Spherical Angle Convention",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "spherical",
        "coordinates"
      ],
      "variantGroupId": "vg-emag-coord-03",
      "prompt": "In IEEE/engineering spherical coordinates $(r, \\theta, \\phi)$, what does the angle $\\theta = 90^\\circ$ represent geometrically?",
      "choices": [
        "The $xz$-plane (prime meridian)",
        "The horizontal $xy$-plane",
        "The positive $z$-axis (north pole)",
        "The negative $z$-axis (south pole)"
      ],
      "answerIndex": 1,
      "solution": "In engineering spherical coordinates, $\\theta$ is the colatitude (polar angle) measured downward from the $+z$-axis ($0 \\le \\theta \\le 180^\\circ$). Thus $\\theta = 0^\\circ$ is the $+z$-axis, $\\theta = 90^\\circ$ is the horizontal $xy$-plane, and $\\theta = 180^\\circ$ is the $-z$-axis. The $xz$-plane corresponds to $\\phi = 0^\\circ$ or $180^\\circ$.",
      "calculatorTip": "Think of $\\theta$ as tilt from the $+z$ pole ($0^\\circ$ top, $90^\\circ$ equator, $180^\\circ$ bottom) and $\\phi$ as compass spin around $z$.",
      "trap": "Treating $\\theta$ as latitude from the equator instead of colatitude from $+z$ swaps $\\sin\\theta$ and $\\cos\\theta$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-009",
      "number": 9,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Computation",
      "twistType": "Cross-Product Unit Vector",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "vectors",
        "cross-product",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-vec-06",
      "prompt": "Find a unit vector orthogonal to both $\\mathbf{A} = 4\\hat{a}_x + 4\\hat{a}_y$ and $\\mathbf{B} = 4\\hat{a}_x + 4\\hat{a}_z$.",
      "choices": [
        "$\\frac{1}{\\sqrt{3}}(\\hat{a}_x - \\hat{a}_y - \\hat{a}_z)$",
        "$\\frac{1}{\\sqrt{2}}(\\hat{a}_y - \\hat{a}_z)$",
        "$\\frac{1}{\\sqrt{3}}(\\hat{a}_x + \\hat{a}_y - \\hat{a}_z)$",
        "$\\frac{1}{\\sqrt{3}}(\\hat{a}_x - \\hat{a}_y + \\hat{a}_z)$"
      ],
      "answerIndex": 0,
      "solution": "The cross product $\\mathbf{A}\\times\\mathbf{B}$ is orthogonal to both vectors: $\\mathbf{A}\\times\\mathbf{B} = (4\\cdot 4 - 0)\\hat{a}_x - (4\\cdot 4 - 0)\\hat{a}_y + (0 - 4\\cdot 4)\\hat{a}_z = 16\\hat{a}_x - 16\\hat{a}_y - 16\\hat{a}_z$. Its magnitude is $16\\sqrt{1^2+(-1)^2+(-1)^2} = 16\\sqrt{3}$, giving $\\hat{u} = \\frac{1}{\\sqrt{3}}(\\hat{a}_x - \\hat{a}_y - \\hat{a}_z)$. Checking dot products confirms $\\mathbf{A}\\cdot\\hat{u} = 0$ and $\\mathbf{B}\\cdot\\hat{u} = 0$, whereas the other options fail at least one dot-product test.",
      "calculatorTip": "Always verify your unit vector by taking dot products with both original vectors—both must equal zero.",
      "trap": "Forgetting the minus sign on the $\\hat{a}_y$ cofactor in a $3\\times 3$ determinant flips the middle sign to $+\\hat{a}_y$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-010",
      "number": 10,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Computation",
      "twistType": "Gradient Magnitude",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gradient",
        "potential"
      ],
      "variantGroupId": "vg-emag-vec-07",
      "prompt": "Given the electric potential field $V(x,y,z) = 2x^2y - 5z\\text{ V}$, determine the magnitude of the electric field $|\\mathbf{E}|$ at point $P(2, -1, 3)\\text{ m}$.",
      "choices": [
        "$13.00\\text{ V/m}$",
        "$12.37\\text{ V/m}$",
        "$5.00\\text{ V/m}$",
        "$11.31\\text{ V/m}$"
      ],
      "answerIndex": 1,
      "solution": "Compute $\\mathbf{E} = -\\nabla V$: $\\frac{\\partial V}{\\partial x} = 4xy = 4(2)(-1) = -8$, $\\frac{\\partial V}{\\partial y} = 2x^2 = 2(4) = 8$, and $\\frac{\\partial V}{\\partial z} = -5$. Thus $\\mathbf{E} = 8\\hat{a}_x - 8\\hat{a}_y + 5\\hat{a}_z\\text{ V/m}$, with magnitude $\\sqrt{8^2 + (-8)^2 + 5^2} = \\sqrt{153} = 12.37\\text{ V/m}$. Dropping the $z$-term gives $\\sqrt{128} = 11.31\\text{ V/m}$, dropping $y$ or miscomputing $4xy$ changes the sum, and $5.00\\text{ V/m}$ keeps only the $z$-component.",
      "calculatorTip": "Magnitude $|\\mathbf{E}| = |\\nabla V|$ is unaffected by the minus sign in $\\mathbf{E} = -\\nabla V$, so compute partial derivatives cleanly first.",
      "trap": "Evaluating $V$ at $P$ before differentiating gives a constant whose gradient is zero.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-011",
      "number": 11,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Computation",
      "twistType": "Cylindrical Divergence",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "divergence",
        "cylindrical"
      ],
      "variantGroupId": "vg-emag-vec-08",
      "prompt": "In cylindrical coordinates, $\\mathbf{D} = 3\\rho z\\,\\hat{a}_\\rho + 2z^2\\,\\hat{a}_z\\text{ C/m}^2$. Find the volume charge density $\\rho_v = \\nabla \\cdot \\mathbf{D}$ at point $P(\\rho=2\\text{ m}, \\phi=45^\\circ, z=1\\text{ m})$.",
      "choices": [
        "$7.0\\text{ C/m}^3$",
        "$4.0\\text{ C/m}^3$",
        "$10.0\\text{ C/m}^3$",
        "$12.0\\text{ C/m}^3$"
      ],
      "answerIndex": 2,
      "solution": "In cylindrical coordinates, $\\nabla\\cdot\\mathbf{D} = \\frac{1}{\\rho}\\frac{\\partial(\\rho D_\\rho)}{\\partial\\rho} + \\frac{1}{\\rho}\\frac{\\partial D_\\phi}{\\partial\\phi} + \\frac{\\partial D_z}{\\partial z}$. Here $\\rho D_\\rho = 3\\rho^2 z$, so $\\frac{1}{\\rho}\\frac{\\partial(3\\rho^2 z)}{\\partial\\rho} = \\frac{6\\rho z}{\\rho} = 6z$. Adding $\\frac{\\partial(2z^2)}{\\partial z} = 4z$ gives $\\nabla\\cdot\\mathbf{D} = 10z$. At $z=1\\text{ m}$, $\\rho_v = 10.0\\text{ C/m}^3$. Forgetting the extra $\\rho$ inside $\\frac{\\partial(\\rho D_\\rho)}{\\partial\\rho}$ yields $3z + 4z = 7.0\\text{ C/m}^3$.",
      "calculatorTip": "In cylindrical divergence, ALWAYS multiply $D_\\rho$ by $\\rho$ before differentiating with respect to $\\rho$, then divide by $\\rho$.",
      "trap": "Treating $\\nabla\\cdot\\mathbf{D}$ like Cartesian $\\partial D_\\rho/\\partial\\rho + \\partial D_z/\\partial z$ misses a factor of $2$ on the $\\rho$-term.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-012",
      "number": 12,
      "subtopic": "Vector Calculus & Coordinate Systems",
      "category": "Computation",
      "twistType": "Closed-Cylinder Flux",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gauss",
        "cylindrical"
      ],
      "variantGroupId": "vg-emag-coord-04",
      "prompt": "An electric flux density field is $\\mathbf{D} = 4\\rho\\,\\hat{a}_\\rho\\text{ C/m}^2$. Calculate the total outward electric flux $\\Psi$ leaving a closed circular cylinder of radius $\\rho = 2\\text{ m}$ and height $0 \\le z \\le 3\\text{ m}$.",
      "choices": [
        "$75.4\\text{ C}$",
        "$201.1\\text{ C}$",
        "$150.8\\text{ C}$",
        "$301.6\\text{ C}$"
      ],
      "answerIndex": 3,
      "solution": "Because $\\mathbf{D}$ has only an $\\hat{a}_\\rho$ component, flux through the top and bottom flat end caps ($\\pm\\hat{a}_z$) is zero. On the curved wall at $\\rho = 2\\text{ m}$, $D_\\rho = 4(2) = 8\\text{ C/m}^2$ and the lateral area is $2\\pi\\rho h = 2\\pi(2)(3) = 12\\pi\\text{ m}^2$. Thus $\\Psi = 8 \\times 12\\pi = 96\\pi = 301.6\\text{ C}$. Using $D_\\rho = 4$ instead of $8$ gives $150.8\\text{ C}$, using $\\pi\\rho^2$ area gives $201.1\\text{ C}$, and omitting $2$ in $2\\pi\\rho h$ gives $75.4\\text{ C}$.",
      "calculatorTip": "Check end caps first: if $\\mathbf{D}$ has no $\\hat{a}_z$ component, the top and bottom disks contribute zero flux.",
      "trap": "Using $2\\pi\\rho$ without multiplying by height $h$ or forgetting to evaluate $\\rho=2$ inside $D_\\rho$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Vector Calculus & Coordinate Systems"
      ]
    },
    {
      "id": "w2ee1-013",
      "number": 13,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "Cause-Effect (Gauss's Law)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gauss",
        "symmetry"
      ],
      "variantGroupId": "vg-emag-elec-01",
      "prompt": "A point charge $+Q$ sits at the exact center of a hollow spherical Gaussian surface of radius $R$. If the radius of the imaginary Gaussian sphere is doubled to $2R$, how do the total outward flux $\\Psi$ and the electric field $E$ on the surface change?",
      "choices": [
        "Both $\\Psi$ and $E$ drop to one-fourth of their original values.",
        "$\\Psi$ doubles, while $E$ drops to one-half ($E/2$).",
        "$\\Psi$ stays unchanged, while $E$ drops to one-half ($E/2$).",
        "$\\Psi$ stays unchanged, while $E$ drops to one-fourth ($E/4$)."
      ],
      "answerIndex": 3,
      "solution": "By Gauss's law, total outward flux $\\Psi = Q_{\\text{enc}}$ depends only on the enclosed charge $+Q$, not on the Gaussian surface radius $R$. Meanwhile, the surface area grows by $4\\times$ ($4\\pi R^2$), so by Coulomb's inverse-square law $E = Q/(4\\pi\\varepsilon_0 R^2)$ drops to $1/4$ when $R$ doubles. Dropping $\\Psi$ with $R$ confuses flux with flux density $D$, and $E/2$ treats a 3D point charge like an infinite line charge.",
      "calculatorTip": "Total flux $\\Psi$ is radius-independent; flux density $D = \\Psi/\\text{Area}$ scales as $1/R^2$ for a sphere and $1/\\rho$ for a line.",
      "trap": "Confusing electric flux $\\Psi$ (constant) with electric flux density $D$ (decreases with area) when expanding a Gaussian surface.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-014",
      "number": 14,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "Conductor Equilibrium",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "conductor",
        "shielding"
      ],
      "variantGroupId": "vg-emag-elec-02",
      "prompt": "A solid neutral copper sphere is placed inside a uniform external electric field $\\mathbf{E}_0$. Once electrostatic equilibrium is reached, what are the electric field $\\mathbf{E}$ and net volume charge density $\\rho_v$ deep inside the copper?",
      "choices": [
        "$\\mathbf{E} = \\mathbf{E}_0$ and $\\rho_v = 0$ everywhere inside the metal",
        "$\\mathbf{E} = -\\mathbf{E}_0$ and $\\rho_v \\neq 0$ inside the metal",
        "$\\mathbf{E} = \\mathbf{0}$ and $\\rho_v = 0$ everywhere inside the metal",
        "$\\mathbf{E} = \\mathbf{0}$ and $\\rho_v \\neq 0$ distributed uniformly inside"
      ],
      "answerIndex": 2,
      "solution": "Free electrons in the copper redistribute onto the outer surface until their induced field exactly cancels $\\mathbf{E}_0$ inside, leaving $\\mathbf{E} = \\mathbf{0}$ throughout the conductor interior. By Gauss's point law $\\rho_v = \\varepsilon_0\\nabla\\cdot\\mathbf{E} = 0$, zero internal field forces zero net charge density inside—all induced charge resides strictly on the outer surface.",
      "calculatorTip": "Electrostatic equilibrium in a conductor means: (1) $\\mathbf{E}_{\\text{in}} = \\mathbf{0}$, (2) $\\rho_{v,\\text{in}} = 0$, (3) surface is equipotential, (4) $\\mathbf{E}_{\\text{out}}$ is normal to surface.",
      "trap": "Thinking induced charges spread through the volume of a metal rather than sitting purely on its outer skin.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-015",
      "number": 15,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "CGS vs SI Electrostatic Units",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "coulomb",
        "units"
      ],
      "variantGroupId": "vg-emag-elec-03",
      "prompt": "In the electrostatic CGS (esu) system, two identical point charges separated by $1\\text{ cm}$ in vacuum repel each other with a force of $1\\text{ dyne}$. What is the magnitude of each charge?",
      "choices": [
        "$1\\text{ statC}$ ($1\\text{ esu}$)",
        "$1\\text{ coulomb}$",
        "$1\\text{ franklin/m}$",
        "$1\\text{ abcoulomb}$"
      ],
      "answerIndex": 0,
      "solution": "In CGS-esu, Coulomb's law has $k_e = 1$ dimensionless, so $F = q_1 q_2 / r^2$. Setting $F = 1\\text{ dyne}$ and $r = 1\\text{ cm}$ defines the unit charge as $1\\text{ statcoulomb}$ (also called $1\\text{ esu}$ or $1\\text{ franklin}$, where $1\\text{ C} \\approx 3\\times 10^9\\text{ statC}$). One coulomb is the SI unit, $1\\text{ abcoulomb} = 10\\text{ C}$ is the electromagnetic CGS (emu) unit, and franklin/m is not a charge unit.",
      "calculatorTip": "CGS-esu uses $k_e = 1$ with dynes, cm, and statcoulombs; $1\\text{ C} \\approx 3\\times 10^9\\text{ statC}$.",
      "trap": "Mixing up statcoulomb (esu) with abcoulomb (emu, $1\\text{ abC} = 10\\text{ C}$).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-016",
      "number": 16,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "Field vs Potential Zeroes",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "potential",
        "superposition"
      ],
      "variantGroupId": "vg-emag-elec-04",
      "prompt": "Two equal and opposite point charges $+q$ and $-q$ lie at $x = +a$ and $x = -a$. At the origin $(0,0,0)$ midway between them, which statement is true about the electric potential $V$ and electric field $\\mathbf{E}$?",
      "choices": [
        "Both $V \\neq 0$ and $\\mathbf{E} \\neq \\mathbf{0}$ at the midpoint",
        "$V = 0$, while $\\mathbf{E} \\neq \\mathbf{0}$ pointing toward $-q$",
        "Both $V = 0$ and $\\mathbf{E} = \\mathbf{0}$ at the midpoint",
        "$V \\neq 0$, while $\\mathbf{E} = \\mathbf{0}$ by symmetry"
      ],
      "answerIndex": 1,
      "solution": "Potential is a scalar: $V = \\frac{q}{4\\pi\\varepsilon_0 a} + \\frac{-q}{4\\pi\\varepsilon_0 a} = 0$ at the origin. Electric field is a vector: $+q$ pushes a test charge toward $-x$ (away from $+q$) and $-q$ also pulls it toward $-x$ (toward $-q$), so their fields add constructively rather than canceling. Having $\\mathbf{E} = \\mathbf{0}$ with $V \\neq 0$ occurs midway between two **like** charges ($+q$ and $+q$).",
      "calculatorTip": "Midpoint of $+q, -q$: $V = 0, E \\neq 0$. Midpoint of $+q, +q$: $E = 0, V \\neq 0$.",
      "trap": "Assuming $V = 0$ at a point forces $\\mathbf{E} = -\\nabla V = \\mathbf{0}$—a single zero value does not make the spatial slope zero.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-017",
      "number": 17,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "Infinite Line vs Sheet Scaling",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "line-charge",
        "sheet-charge"
      ],
      "variantGroupId": "vg-emag-elec-05",
      "prompt": "An infinitely long straight wire with uniform linear charge density $\\rho_L$ produces an electric field $E_1$ at radial distance $\\rho = 1\\text{ m}$. If you move to $\\rho = 3\\text{ m}$, how does $E$ compare to an infinite uniform sheet of charge $\\rho_S$ moved from $z = 1\\text{ m}$ to $z = 3\\text{ m}$?",
      "choices": [
        "Both fields drop to $1/9$ by the inverse-square law.",
        "Both the line-charge field and the infinite-sheet field drop to $1/3$ of their values.",
        "The line-charge field drops to $E_1/3$, while the infinite-sheet field stays constant.",
        "The line-charge field drops to $E_1/9$, while the infinite-sheet field drops to $1/3$."
      ],
      "answerIndex": 2,
      "solution": "From Gauss's law: a point charge scales as $1/r^2$, an infinite line charge has cylindrical area $2\\pi\\rho L$ so $E = \\rho_L/(2\\pi\\varepsilon_0\\rho) \\propto 1/\\rho$ (drops to $1/3$), and an infinite flat sheet has constant Gaussian cap area $2A$ so $E = \\rho_S/(2\\varepsilon_0)$ is completely independent of distance $z$. Applying $1/r^2$ to lines or sheets ignores their infinite extent.",
      "calculatorTip": "Distance scaling of $E$: Point $\\propto 1/r^2$, Infinite Line $\\propto 1/\\rho$, Infinite Sheet $\\propto r^0$ (constant).",
      "trap": "Blindly applying the $1/r^2$ point-charge law to infinite line or sheet charge distributions.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-018",
      "number": 18,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "Work in Conservative Field",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "potential",
        "work"
      ],
      "variantGroupId": "vg-emag-elec-06",
      "prompt": "A $+2\\,\\mu\\text{C}$ charge is moved inside a static electric field from point $A$ (at $V_A = 120\\text{ V}$) along a winding semicircular detour to point $B$ (at $V_B = 40\\text{ V}$). How does the work done by an external agent compare to moving it along a straight line from $A$ to $B$?",
      "choices": [
        "Positive ($+160\\,\\mu\\text{J}$), because moving to lower potential requires external energy.",
        "Zero along any curved path that returns to the same radius.",
        "Larger by $\\pi/2$ along the semicircle because the path is longer.",
        "Identical ($-160\\,\\mu\\text{J}$), because the electrostatic field is conservative."
      ],
      "answerIndex": 3,
      "solution": "Electrostatic fields are conservative ($\\nabla \\times \\mathbf{E} = \\mathbf{0}$), so work depends solely on endpoint potentials: $W_{\\text{ext}} = Q(V_B - V_A) = (2\\,\\mu\\text{C})(40 - 120)\\text{ V} = -160\\,\\mu\\text{J}$ regardless of path shape. Moving a positive charge to a lower potential lets the field do positive work, so an external agent does negative work ($-160\\,\\mu\\text{J}$). Path length only matters for non-conservative fields.",
      "calculatorTip": "For electrostatic work, ignore the path geometry: $W_{\\text{ext}} = Q(V_{\\text{final}} - V_{\\text{initial}})$.",
      "trap": "Multiplying field by arc length or reversing $(V_A - V_B)$ flips the sign of external work.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-019",
      "number": 19,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Concept/Twist",
      "twistType": "Faraday Cage / Hollow Cavity",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gauss",
        "cavity"
      ],
      "variantGroupId": "vg-emag-elec-07",
      "prompt": "A hollow uncharged metal shell encloses an off-center $+10\\,\\mu\\text{C}$ charge inside its cavity. Where does the induced $+10\\,\\mu\\text{C}$ outer-surface charge distribute on the outside of the spherical shell?",
      "choices": [
        "Concentrated on the outer side closest to the off-center $+10\\,\\mu\\text{C}$ charge",
        "Uniformly over the outer sphere, independent of cavity position",
        "Strictly on the inner cavity wall with zero charge on the outer surface",
        "Zero on the outer surface because the metal shell shields the exterior"
      ],
      "answerIndex": 1,
      "solution": "The inner cavity wall acquires $-10\\,\\mu\\text{C}$ distributed non-uniformly to cancel the off-center charge's field inside the metal ($\\mathbf{E}=0$). Since the shell is isolated and neutral, $+10\\,\\mu\\text{C}$ is left on the outer surface; because no field penetrates the metal wall from inside, the outer surface sees only an equipotential sphere and spreads $+10\\,\\mu\\text{C}$ uniformly. A grounded shell would drain the outer $+10\\,\\mu\\text{C}$ to earth.",
      "calculatorTip": "An ungrounded hollow conductor shields the **outside** from knowing where the inner charge sits, though it still reveals the total enclosed charge.",
      "trap": "Confusing an ungrounded shell (outer charge $+Q$ uniform) with a grounded shell (outer charge $0$).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-020",
      "number": 20,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Computation",
      "twistType": "Coulomb Force Magnitude",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "coulomb",
        "force"
      ],
      "variantGroupId": "vg-emag-elec-08",
      "prompt": "Two point charges $q_1 = +4\\,\\mu\\text{C}$ and $q_2 = -6\\,\\mu\\text{C}$ are separated by $30\\text{ cm}$ in air. Calculate the magnitude of the electrostatic force between them.",
      "choices": [
        "$2.40\\text{ N}$ (attractive)",
        "$0.24\\text{ N}$ (attractive)",
        "$0.72\\text{ N}$ (attractive)",
        "$2.40\\text{ N}$ (repulsive)"
      ],
      "answerIndex": 0,
      "solution": "Using $F = \\frac{|q_1 q_2|}{4\\pi\\varepsilon_0 r^2} = \\frac{(8.988\\times 10^9)(4\\times 10^{-6})(6\\times 10^{-6})}{0.30^2} = 2.40\\text{ N}$. Because the charges have opposite signs, the force is attractive. Forgetting to square $r = 0.30\\text{ m}$ yields $0.72\\text{ N}$, calling it repulsive ignores opposite signs, and misplacing a power of $10$ yields $0.24\\text{ N}$.",
      "calculatorTip": "Use $k_e \\approx 8.988\\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$ and convert $\\text{cm} \\to \\text{m}$ before squaring $r$.",
      "trap": "Forgetting to square the distance $r$ in the denominator is the #1 Coulomb's law arithmetic slip.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-021",
      "number": 21,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Computation",
      "twistType": "Infinite Line Charge Field",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "line-charge",
        "gauss"
      ],
      "variantGroupId": "vg-emag-elec-09",
      "prompt": "An infinitely long straight conductor in air carries a uniform linear charge density $\\rho_L = 50\\text{ nC/m}$. What is the electric field intensity $E$ at a radial distance of $25\\text{ cm}$ from the line?",
      "choices": [
        "$14.38\\text{ kV/m}$",
        "$1.80\\text{ kV/m}$",
        "$3.60\\text{ kV/m}$",
        "$7.19\\text{ kV/m}$"
      ],
      "answerIndex": 2,
      "solution": "For an infinite line charge, $E = \\frac{\\rho_L}{2\\pi\\varepsilon_0\\rho} = \\frac{50\\times 10^{-9}}{2\\pi(8.854\\times 10^{-12})(0.25)} = 3595.0\\text{ V/m} = 3.60\\text{ kV/m}$. Dividing by $4\\pi\\varepsilon_0$ instead of $2\\pi\\varepsilon_0$ halves the answer to $1.80\\text{ kV/m}$, squaring $\\rho = 0.25$ quadruples it to $14.38\\text{ kV/m}$, and using $2k_e\\rho_L/\\rho$ with an extra factor of $2$ gives $7.19\\text{ kV/m}$.",
      "calculatorTip": "Shortcut: $\\frac{1}{2\\pi\\varepsilon_0} = 2 k_e \\approx 1.7975\\times 10^{10}$, so $E_{\\text{line}} = \\frac{2 k_e \\rho_L}{\\rho}$.",
      "trap": "Using $1/(4\\pi\\varepsilon_0)$ instead of $1/(2\\pi\\varepsilon_0)$ or squaring $\\rho$ like a point charge.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-022",
      "number": 22,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Computation",
      "twistType": "Reversed Unknown (Gauss Q)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gauss",
        "sphere"
      ],
      "variantGroupId": "vg-emag-elec-10",
      "prompt": "The radial electric field at $r = 0.50\\text{ m}$ outside a charged conducting sphere of radius $0.20\\text{ m}$ in air is measured as $E = 1{,}800\\text{ V/m}$ outward. Find the total net charge $Q$ on the sphere.",
      "choices": [
        "$+8.0\\text{ nC}$",
        "$+50.1\\text{ nC}$",
        "$+100.1\\text{ nC}$",
        "$+25.0\\text{ nC}$"
      ],
      "answerIndex": 1,
      "solution": "Outside a spherically symmetric conductor, Gauss's law gives $E = \\frac{Q}{4\\pi\\varepsilon_0 r^2}$, using the measurement radius $r = 0.50\\text{ m}$. Solving for $Q$: $Q = E(4\\pi\\varepsilon_0 r^2) = \\frac{1800(0.50)^2}{8.988\\times 10^9} = 50.1\\text{ nC}$. Plugging in the sphere radius $0.20\\text{ m}$ instead of $0.50\\text{ m}$ yields $+8.0\\text{ nC}$, forgetting to square $0.50$ gives $+100.1\\text{ nC}$, and halving gives $+25.0\\text{ nC}$.",
      "calculatorTip": "Always plug the **Gaussian measurement radius** $r$ into $E = Q/(4\\pi\\varepsilon_0 r^2)$, not the physical conductor radius $a$.",
      "trap": "Using the sphere's physical radius $a = 0.20\\text{ m}$ when $E$ was measured at $r = 0.50\\text{ m}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-023",
      "number": 23,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Computation",
      "twistType": "Work Moving Charge",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "potential",
        "work"
      ],
      "variantGroupId": "vg-emag-elec-11",
      "prompt": "A stationary $+5\\,\\mu\\text{C}$ charge sits at the origin in air. How much external work is required to slowly bring a $+2\\,\\mu\\text{C}$ charge from $r_A = 0.50\\text{ m}$ inward to $r_B = 0.20\\text{ m}$?",
      "choices": [
        "$+0.270\\text{ J}$",
        "$+0.150\\text{ J}$",
        "$+0.090\\text{ J}$",
        "$-0.270\\text{ J}$"
      ],
      "answerIndex": 0,
      "solution": "External work equals $W = q_2(V_B - V_A) = \\frac{q_1 q_2}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_B} - \\frac{1}{r_A}\\right) = (8.988\\times 10^9)(5\\times 10^{-6})(2\\times 10^{-6})(5 - 2) = +0.270\\text{ J}$. Since both charges are positive, pushing them closer requires positive external work (ruling out $-0.270\\text{ J}$). Using $1/(r_A - r_B) = 1/0.30$ instead of $(1/r_B - 1/r_A)$ gives $0.300\\text{ J}$ or $0.150\\text{ J}$, and squaring distances gives $0.090\\text{ J}$.",
      "calculatorTip": "Potential difference between two radii uses $(1/r_B - 1/r_A)$, NEVER $1/(r_B - r_A)$ or $(1/r_B^2 - 1/r_A^2)$.",
      "trap": "Writing $1/(r_A - r_B)$ instead of $(1/r_B - 1/r_A)$ is a classic algebra trap.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-024",
      "number": 24,
      "subtopic": "Electrostatics & Gauss's Law",
      "category": "Computation",
      "twistType": "Electric Dipole Potential",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "dipole",
        "potential"
      ],
      "variantGroupId": "vg-emag-elec-12",
      "prompt": "An electric dipole at the origin has dipole moment $\\mathbf{p} = 4\\text{ nC}\\cdot\\text{m}\\,\\hat{a}_z$ in free space. Compute the electric potential $V$ at $(r = 0.50\\text{ m}, \\theta = 60^\\circ)$.",
      "choices": [
        "$+36.0\\text{ V}$",
        "$+124.5\\text{ V}$",
        "$+143.8\\text{ V}$",
        "$+71.9\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Far-field dipole potential is $V = \\frac{p\\cos\\theta}{4\\pi\\varepsilon_0 r^2} = \\frac{(4\\times 10^{-9})\\cos 60^\\circ (8.988\\times 10^9)}{0.50^2} = +71.9\\text{ V}$. Using $\\sin 60^\\circ$ instead of $\\cos 60^\\circ$ gives $+124.5\\text{ V}$, forgetting to square $r = 0.50$ gives $+36.0\\text{ V}$, and omitting $\\cos 60^\\circ$ gives $+143.8\\text{ V}$.",
      "calculatorTip": "Dipole potential falls off as $1/r^2$ (faster than a point charge's $1/r$) and vanishes on the equatorial plane $\\theta = 90^\\circ$.",
      "trap": "Using $1/r$ instead of $1/r^2$ or $\\sin\\theta$ instead of $\\cos\\theta$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Electrostatics & Gauss's Law"
      ]
    },
    {
      "id": "w2ee1-025",
      "number": 25,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Dielectric Charge Confinement (April 2026 Lead)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "dielectric",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-diel-01",
      "prompt": "When a localized static electric charge is placed onto the surface of a solid dielectric material, what happens to that charge compared to placing it on a metal conductor?",
      "choices": [
        "It immediately sinks to the geometric center of the dielectric block.",
        "It neutralizes instantaneously by inducing an equal free current throughout the volume.",
        "It spreads uniformly over the entire outer surface within microseconds.",
        "It stays confined near the placement region because dielectrics lack free electrons."
      ],
      "answerIndex": 3,
      "solution": "Unlike conductors that have abundant free electrons to redistribute charge until the surface is equipotential, ideal dielectrics have tightly bound electrons that only polarize locally. Thus, deposited surface charge remains confined to the placement region. Uniform spreading describes a conductor, sinking to the center violates electrostatics, and free neutralization current requires conductivity.",
      "calculatorTip": "Key distinction: conductors allow free charge migration to an equipotential surface; dielectrics lock deposited charge in place.",
      "trap": "Assuming static charge spreads evenly across an insulator's surface just like it does on copper.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-026",
      "number": 26,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Boundary Conditions (Oblique Incidence)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "boundary",
        "dielectric"
      ],
      "variantGroupId": "vg-emag-diel-02",
      "prompt": "An electric field crosses a charge-free interface from air ($\\varepsilon_{r1} = 1$) into transformer oil ($\\varepsilon_{r2} = 2.2$) at an angle $\\theta_1$ to the normal. Which pair of field components is strictly continuous across the boundary?",
      "choices": [
        "Both $D_n$ and $D_t$ (total vector $\\mathbf{D}$)",
        "Tangential $E_t$ and normal $D_n$",
        "Normal $E_n$ and tangential $D_t$",
        "Both $E_n$ and $E_t$ (total vector $\\mathbf{E}$)"
      ],
      "answerIndex": 1,
      "solution": "At a charge-free dielectric-dielectric boundary ($\\rho_S = 0$), $\\nabla\\times\\mathbf{E}=\\mathbf{0}$ forces tangential $E_{t1} = E_{t2}$ and $\\nabla\\cdot\\mathbf{D}=0$ forces normal $D_{n1} = D_{n2}$. Consequently, $E_n$ jumps by $\\varepsilon_{r1}/\\varepsilon_{r2}$ and $D_t$ jumps by $\\varepsilon_{r2}/\\varepsilon_{r1}$, bending the field lines away from the normal inside the higher-$\\varepsilon_r$ oil.",
      "calculatorTip": "Mnemonic: **$E_t$** and **$D_n$** are continuous across any charge-free dielectric interface.",
      "trap": "Reversing which component is continuous makes you predict higher $E_n$ in the higher-$\\varepsilon_r$ medium, which is backwards.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-027",
      "number": 27,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Cause-Effect (Fixed Voltage Dielectric Insertion)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "capacitor",
        "energy"
      ],
      "variantGroupId": "vg-emag-diel-03",
      "prompt": "An air-filled parallel-plate capacitor remains **connected** to a constant $100\\text{ V}$ DC battery while a glass slab ($\\varepsilon_r = 5$) is slid completely between the plates. What happens to capacitance $C$, plate charge $Q$, and stored energy $W$?",
      "choices": [
        "$C$, $Q$, and $W$ all increase by $5\\times$.",
        "$C$ drops to $1/5$, while $Q$ and $W$ both increase $5\\times$.",
        "$C$ increases $5\\times$, $Q$ stays constant, and $W$ drops to $1/5$.",
        "$C$ increases $5\\times$, $Q$ increases $5\\times$, and $W$ stays constant."
      ],
      "answerIndex": 0,
      "solution": "Because the battery stays connected, plate voltage $V = 100\\text{ V}$ is held fixed. Inserting the $\\varepsilon_r = 5$ slab multiplies capacitance by $5$ ($C' = 5C$). With $V$ fixed, $Q' = C'V = 5Q$ (the battery supplies extra charge) and $W' = \\frac{1}{2}C'V^2 = 5W$. Constant $Q$ and $W/5$ describe the **disconnected** case instead.",
      "calculatorTip": "Connected battery = fixed $V$ (use $W = \\frac{1}{2}CV^2$, so $W \\propto C$). Disconnected = fixed $Q$ (use $W = Q^2/(2C)$, so $W \\propto 1/C$).",
      "trap": "Using $W = Q^2/(2C)$ when the battery is still connected wrongly predicts that stored energy drops.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-028",
      "number": 28,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Coaxial Cable Optimal Geometry",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "coaxial",
        "breakdown"
      ],
      "variantGroupId": "vg-emag-diel-04",
      "prompt": "In a high-voltage coaxial cable with fixed outer sheath radius $b$ and applied voltage $V$, peak electric stress occurs at the inner conductor surface $r = a$. Which ratio $b/a$ minimizes this peak electric field $E_{\\max}$?",
      "choices": [
        "$b/a = \\sqrt{2} \\approx 1.414$",
        "$b/a = \\pi \\approx 3.142$",
        "$b/a = e \\approx 2.718$",
        "$b/a = 2.000$"
      ],
      "answerIndex": 2,
      "solution": "Peak stress at the inner conductor is $E_{\\max} = \\frac{V}{a\\ln(b/a)}$. Differentiating $a\\ln(b/a)$ with respect to $a$ for fixed $b$ and setting to zero gives $\\ln(b/a) - 1 = 0 \\implies b/a = e \\approx 2.718$. Making $a$ too small concentrates stress around a sharp needle; making $a$ too close to $b$ shrinks the insulation thickness $(b-a)$.",
      "calculatorTip": "Optimal coaxial cable stress ratio is $b/a = e \\approx 2.718$, where $E_{\\max} = V/a = eV/b$.",
      "trap": "Assuming making the inner conductor as thick as possible ($a \\to b$) minimizes stress ignores that insulation gap $b-a$ collapses to zero.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-029",
      "number": 29,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Parallel-Plate Fringing & Area Scaling",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "capacitor",
        "geometry"
      ],
      "variantGroupId": "vg-emag-diel-05",
      "prompt": "A parallel-plate capacitor has capacitance $C_0$. If the plate area is doubled AND the plate separation is halved while keeping the same dielectric, what is the new capacitance?",
      "choices": [
        "$4C_0$",
        "$2C_0$",
        "$C_0$",
        "$C_0/4$"
      ],
      "answerIndex": 0,
      "solution": "Capacitance is $C = \\varepsilon A / d$. Doubling $A$ multiplies $C$ by $2$, and halving $d$ multiplies $C$ by another $2$, giving $C' = \\varepsilon (2A)/(d/2) = 4C_0$. Getting $C_0$ cancels the two factors by mistake, $2C_0$ applies only one change, and $C_0/4$ inverts the formula.",
      "calculatorTip": "Write ratios cleanly: $C'/C_0 = (A'/A_0)(d_0/d') = (2)(2) = 4$.",
      "trap": "Treating $d$ as directly proportional to $C$ instead of inversely proportional.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-030",
      "number": 30,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Electric Energy Density",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "energy-density",
        "dielectric"
      ],
      "variantGroupId": "vg-emag-diel-06",
      "prompt": "Two capacitors have identical geometry and carry the same electric field strength $E$, but Capacitor 1 uses air ($\\varepsilon_r = 1$) while Capacitor 2 uses ceramic ($\\varepsilon_r = 10$). How does the electrostatic energy density $w_e$ inside the ceramic compare to air?",
      "choices": [
        "Equal in both because $E$ is the same",
        "$100\\times$ higher in the ceramic ($w_e \\propto \\varepsilon^2 E^2$)",
        "$10\\times$ lower in the ceramic ($w_e = \\frac{1}{2}E^2/\\varepsilon$)",
        "$10\\times$ higher ($w_e = \\frac{1}{2}\\varepsilon E^2$)"
      ],
      "answerIndex": 3,
      "solution": "Electrostatic energy density is $w_e = \\frac{1}{2}\\mathbf{D}\\cdot\\mathbf{E} = \\frac{1}{2}\\varepsilon_0\\varepsilon_r E^2$. At the same $E$, energy density scales linearly with $\\varepsilon_r$, so ceramic stores $10\\times$ more energy per cubic meter than air. By contrast, if $D$ were held constant instead of $E$, $w_e = D^2/(2\\varepsilon)$ would be $10\\times$ lower in the ceramic.",
      "calculatorTip": "Keep both forms handy: $w_e = \\frac{1}{2}\\varepsilon E^2$ (fixed $E$) and $w_e = \\frac{D^2}{2\\varepsilon}$ (fixed $D$).",
      "trap": "Forgetting whether $E$ or $D$ is held constant reverses whether high-$\\varepsilon_r$ raises or lowers energy density.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-031",
      "number": 31,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Concept/Twist",
      "twistType": "Polarization Vector Direction",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "polarization",
        "dielectric"
      ],
      "variantGroupId": "vg-emag-diel-07",
      "prompt": "Inside a linear, isotropic dielectric ($\\chi_e = \\varepsilon_r - 1 > 0$) placed in an electric field $\\mathbf{E}$, how do the polarization vector $\\mathbf{P}$ and electric flux density $\\mathbf{D}$ relate to $\\mathbf{E}$?",
      "choices": [
        "$\\mathbf{P}$ points opposite to $\\mathbf{E}$ so that $\\mathbf{D} = \\varepsilon_0\\mathbf{E} - \\mathbf{P}$.",
        "$\\mathbf{P} = \\varepsilon_0\\chi_e\\mathbf{E}$ and $\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P}$ in the same direction.",
        "$\\mathbf{P}$ is perpendicular to $\\mathbf{E}$ and contributes zero to $\\mathbf{D}$.",
        "$\\mathbf{P} = \\varepsilon_0\\mathbf{E}/\\varepsilon_r$, making $\\mathbf{D}$ smaller than $\\varepsilon_0\\mathbf{E}$."
      ],
      "answerIndex": 1,
      "solution": "In a linear isotropic dielectric, electric dipoles align with $\\mathbf{E}$, producing $\\mathbf{P} = \\varepsilon_0(\\varepsilon_r - 1)\\mathbf{E} = \\varepsilon_0\\chi_e\\mathbf{E}$ in the same direction as $\\mathbf{E}$. Adding polarization to free-space flux gives $\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P} = \\varepsilon_0\\varepsilon_r\\mathbf{E}$.",
      "calculatorTip": "Always check the constitutive chain: $\\mathbf{D} = \\varepsilon_0\\mathbf{E} + \\mathbf{P} = \\varepsilon_0(1 + \\chi_e)\\mathbf{E} = \\varepsilon_0\\varepsilon_r\\mathbf{E}$.",
      "trap": "Confusing the internal depolarizing field (which opposes $\\mathbf{E}$) with the polarization vector $\\mathbf{P}$ (which points along $\\mathbf{E}$).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-032",
      "number": 32,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Computation",
      "twistType": "Reversed Unknown (Series Capacitors)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "capacitors",
        "series",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-diel-08",
      "prompt": "Two capacitors are connected in series to yield an equivalent capacitance of $6.0\\,\\mu\\text{F}$. If one capacitor is $C_1 = 10.0\\,\\mu\\text{F}$, find the capacitance $C_2$ of the second capacitor.",
      "choices": [
        "$16.0\\,\\mu\\text{F}$",
        "$4.0\\,\\mu\\text{F}$",
        "$15.0\\,\\mu\\text{F}$",
        "$3.75\\,\\mu\\text{F}$"
      ],
      "answerIndex": 2,
      "solution": "For series capacitors, $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} \\implies \\frac{1}{C_2} = \\frac{1}{6.0} - \\frac{1}{10.0} = \\frac{4}{60} \\implies C_2 = 15.0\\,\\mu\\text{F}$. Adding $6.0+10.0=16.0\\,\\mu\\text{F}$ or subtracting $10.0-6.0=4.0\\,\\mu\\text{F}$ treats them like parallel capacitors, while $3.75\\,\\mu\\text{F}$ computes $6\\parallel 10$ instead of solving for $C_2$.",
      "calculatorTip": "Series equivalent capacitance is ALWAYS smaller than the smallest individual capacitor, so $C_2$ must exceed $6.0\\,\\mu\\text{F}$.",
      "trap": "Using $C_1 C_2/(C_1+C_2)$ with $6.0$ and $10.0$ directly gives $3.75\\,\\mu\\text{F}$ instead of solving for the missing branch.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-033",
      "number": 33,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Computation",
      "twistType": "Coaxial Cable Capacitance",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "coaxial",
        "capacitance"
      ],
      "variantGroupId": "vg-emag-diel-09",
      "prompt": "A coaxial cable has an inner conductor radius $a = 2\\text{ mm}$, an outer shield inner radius $b = 8\\text{ mm}$, and polyethylene insulation ($\\varepsilon_r = 2.5$). Calculate its capacitance per meter of length.",
      "choices": [
        "$200.7\\text{ pF/m}$",
        "$100.3\\text{ pF/m}$",
        "$50.2\\text{ pF/m}$",
        "$40.1\\text{ pF/m}$"
      ],
      "answerIndex": 1,
      "solution": "Coaxial capacitance per unit length is $C/L = \\frac{2\\pi\\varepsilon_0\\varepsilon_r}{\\ln(b/a)} = \\frac{2\\pi(8.854\\times 10^{-12})(2.5)}{\\ln(8/2)} = 100.3\\text{ pF/m}$. Omitting $\\varepsilon_r = 2.5$ gives $40.1\\text{ pF/m}$, using $\\log_{10}(4)$ instead of $\\ln(4)$ inflates the result to $231\\text{ pF/m}$, and halving or doubling $2\\pi$ gives $50.2\\text{ pF/m}$ or $200.7\\text{ pF/m}$.",
      "calculatorTip": "Remember natural log $\\ln(b/a)$ in coaxial $C/L$ and $L/L$, never base-10 $\\log(b/a)$.",
      "trap": "Using $\\log_{10}(b/a)$ instead of $\\ln(b/a)$ introduces a $\\ln(10) \\approx 2.303$ error.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-034",
      "number": 34,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Computation",
      "twistType": "Dielectric Boundary Stress",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "boundary",
        "dielectric"
      ],
      "variantGroupId": "vg-emag-diel-10",
      "prompt": "An electric field crosses a charge-free boundary from Material 1 ($\\varepsilon_{r1} = 1.5$) into Material 2 ($\\varepsilon_{r2} = 4.5$). If the normal component in Material 1 is $E_{n1} = 30\\text{ kV/m}$, find the normal component $E_{n2}$ in Material 2.",
      "choices": [
        "$10.0\\text{ kV/m}$",
        "$15.0\\text{ kV/m}$",
        "$90.0\\text{ kV/m}$",
        "$30.0\\text{ kV/m}$"
      ],
      "answerIndex": 0,
      "solution": "Continuity of normal flux density gives $D_{n1} = D_{n2} \\implies \\varepsilon_0(1.5)E_{n1} = \\varepsilon_0(4.5)E_{n2}$. Thus $E_{n2} = \\frac{1.5}{4.5}(30) = 10.0\\text{ kV/m}$. Multiplying by $4.5/1.5$ gives $90.0\\text{ kV/m}$ (wrongly scaling $E_n$ up in higher $\\varepsilon_r$), $30.0\\text{ kV/m}$ wrongly treats $E_n$ as continuous, and $15.0\\text{ kV/m}$ divides by $2$ instead of $3$.",
      "calculatorTip": "In a charge-free stack, normal $E$ is always **smaller** inside the higher-$\\varepsilon_r$ layer ($E_{n1}/E_{n2} = \\varepsilon_{r2}/\\varepsilon_{r1}$).",
      "trap": "Multiplying by $\\varepsilon_{r2}/\\varepsilon_{r1}$ instead of $\\varepsilon_{r1}/\\varepsilon_{r2}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-035",
      "number": 35,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Computation",
      "twistType": "Stored Energy in Capacitor",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "capacitor",
        "energy"
      ],
      "variantGroupId": "vg-emag-diel-11",
      "prompt": "A parallel-plate capacitor has plate area $A = 0.04\\text{ m}^2$, plate spacing $d = 1.0\\text{ mm}$, and a dielectric with $\\varepsilon_r = 4.0$. If charged to $500\\text{ V}$, how much energy is stored?",
      "choices": [
        "$708.3\\,\\mu\\text{J}$",
        "$354.2\\,\\mu\\text{J}$",
        "$177.1\\,\\mu\\text{J}$",
        "$44.3\\,\\mu\\text{J}$"
      ],
      "answerIndex": 2,
      "solution": "First compute $C = \\frac{\\varepsilon_0\\varepsilon_r A}{d} = \\frac{(8.854\\times 10^{-12})(4.0)(0.04)}{0.001} = 1.417\\text{ nF}$. Then $W = \\frac{1}{2}CV^2 = 0.5(1.417\\times 10^{-9})(500)^2 = 177.1\\,\\mu\\text{J}$. Omitting the $\\frac{1}{2}$ factor gives $354.2\\,\\mu\\text{J}$, omitting $\\varepsilon_r = 4$ gives $44.3\\,\\mu\\text{J}$, and using $CV^2$ without $\\frac{1}{2}$ while doubling gives $708.3\\,\\mu\\text{J}$.",
      "calculatorTip": "Remember the $\\frac{1}{2}$ in $W = \\frac{1}{2}CV^2$—it represents the triangular area under the linear $Q$-vs-$V$ charging curve.",
      "trap": "Forgetting $\\frac{1}{2}$ in $W = \\frac{1}{2}CV^2$ or failing to convert $d = 1\\text{ mm}$ to $10^{-3}\\text{ m}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-036",
      "number": 36,
      "subtopic": "Dielectrics, Boundary Conditions & Capacitance",
      "category": "Computation",
      "twistType": "Coaxial Peak Electric Stress",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "coaxial",
        "breakdown"
      ],
      "variantGroupId": "vg-emag-diel-12",
      "prompt": "A single-core coaxial cable with inner conductor radius $a = 5\\text{ mm}$ and outer sheath radius $b = 15\\text{ mm}$ operates at $20\\text{ kV}$ DC. Calculate the maximum electric field stress $E_{\\max}$ in the insulation.",
      "choices": [
        "$2.00\\text{ MV/m}$",
        "$8.38\\text{ MV/m}$",
        "$1.21\\text{ MV/m}$",
        "$3.64\\text{ MV/m}$"
      ],
      "answerIndex": 3,
      "solution": "Peak stress occurs at $r = a$: $E_{\\max} = \\frac{V}{a\\ln(b/a)} = \\frac{20{,}000}{0.005\\ln(15/5)} = 3.64\\text{ MV/m}$. Using the uniform-field approximation $V/(b-a)$ underestimates stress at $2.00\\text{ MV/m}$, evaluating at $r = b$ gives $E_{\\min} = 1.21\\text{ MV/m}$, and using $\\log_{10}(3)$ instead of $\\ln(3)$ gives $8.38\\text{ MV/m}$.",
      "calculatorTip": "Check that $E_{\\max} > V/(b-a) > E_{\\min}$; cylindrical geometry always concentrates stress near the inner conductor.",
      "trap": "Using $V/(b-a)$ ignores radial $1/r$ field concentration and dangerously underestimates peak insulation stress.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Dielectrics, Boundary Conditions & Capacitance"
      ]
    },
    {
      "id": "w2ee1-037",
      "number": 37,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Unit Definition (April 2026 Lead)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "units",
        "tesla",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-mag-01",
      "prompt": "In the SI system, the **tesla** ($\\text{T}$) is the standard unit for which electromagnetic quantity?",
      "choices": [
        "Magnetic field intensity ($\\mathbf{H}$)",
        "Magnetomotive force (MMF)",
        "Total magnetic flux ($\\Phi$)",
        "Magnetic flux density ($\\mathbf{B}$)"
      ],
      "answerIndex": 3,
      "solution": "One tesla equals one weber per square meter ($1\\text{ T} = 1\\text{ Wb/m}^2$), which is the SI unit of magnetic flux density $\\mathbf{B}$. Magnetic field intensity $\\mathbf{H}$ is measured in $\\text{A/m}$ (or $\\text{A}\\cdot\\text{t/m}$), total magnetic flux $\\Phi$ is in webers ($\\text{Wb}$), and MMF is in ampere-turns ($\\text{A}\\cdot\\text{t}$).",
      "calculatorTip": "Keep $\\mathbf{B}$ (Tesla = $\\text{Wb/m}^2$) and $\\mathbf{H}$ ($\\text{A/m}$) strictly separate: $\\mathbf{B} = \\mu\\mathbf{H}$.",
      "trap": "Confusing magnetic flux density $\\mathbf{B}$ (Tesla) with magnetic field intensity $\\mathbf{H}$ ($\\text{A/m}$).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-038",
      "number": 38,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Left-Hand Motor Rule (April 2026 Lead)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "lorentz",
        "motor-rule",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-mag-02",
      "prompt": "When applying Fleming's left-hand rule to a current-carrying motor conductor placed in a magnetic field, what physical quantity does the **thumb** indicate when the forefinger points along the flux and the middle finger points along conventional current?",
      "choices": [
        "Direction of the induced back-EMF in the armature",
        "Direction of the mechanical force (motion) on the conductor",
        "Direction of the magnetomotive force around the stator pole",
        "Direction of the magnetic flux density $\\mathbf{B}$"
      ],
      "answerIndex": 1,
      "solution": "Fleming's **left-hand rule** applies to motors: **F**orefinger = **F**ield ($\\mathbf{B}$, N to S), **M**iddle finger = conventional current ($I$), and **Th**umb = **Th**rust (force/motion $\\mathbf{F} = I\\mathbf{L}\\times\\mathbf{B}$). Fleming's **right-hand rule** is used for generators to find induced EMF/current from motion.",
      "calculatorTip": "Mnemonic: Left = Motor (Thumb = Thrust/Force); Right = Generator (Middle = induced Current).",
      "trap": "Using the right-hand generator rule on a motor problem reverses the predicted direction of rotation.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-039",
      "number": 39,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Magnetic Work & Speed",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "lorentz",
        "charge"
      ],
      "variantGroupId": "vg-emag-mag-03",
      "prompt": "An electron enters a region of uniform static magnetic field $\\mathbf{B}$ with velocity $\\mathbf{v}$ perpendicular to $\\mathbf{B}$ (and $\\mathbf{E} = \\mathbf{0}$). How does the magnetic force affect the electron's speed and kinetic energy?",
      "choices": [
        "Speed and kinetic energy remain constant because $\\mathbf{F}_m$ is always perpendicular to $\\mathbf{v}$.",
        "Kinetic energy doubles every half-revolution due to centripetal work.",
        "Speed decreases exponentially as magnetic flux opposes the electron's motion.",
        "Both speed and kinetic energy increase linearly with time along the spiral."
      ],
      "answerIndex": 0,
      "solution": "The magnetic Lorentz force $\\mathbf{F}_m = q(\\mathbf{v}\\times\\mathbf{B})$ is always orthogonal to velocity $\\mathbf{v}$, so instantaneous power $\\mathbf{F}_m\\cdot\\mathbf{v} = 0$. Therefore, a static magnetic field performs zero work, curving the path into a circle while keeping speed and kinetic energy strictly constant.",
      "calculatorTip": "Static $\\mathbf{B}$ changes **direction** only; only an electric field $\\mathbf{E}$ can change a particle's speed/kinetic energy.",
      "trap": "Treating centripetal magnetic force like an accelerating electric force.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-040",
      "number": 40,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Parallel Current-Carrying Wires",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "ampere",
        "force"
      ],
      "variantGroupId": "vg-emag-mag-04",
      "prompt": "Two long parallel busbars carry DC currents in **opposite** directions (one outgoing, one return). What is the magnetic force between the two busbars?",
      "choices": [
        "Attractive, pulling the two busbars together",
        "Zero, because opposite currents cancel their net magnetic field everywhere",
        "Repulsive, pushing the two busbars apart",
        "Twisting torque only, with zero net translational force"
      ],
      "answerIndex": 2,
      "solution": "By the right-hand rule and $\\mathbf{F} = I\\mathbf{L}\\times\\mathbf{B}$, currents in the **same** direction attract, while currents in **opposite** directions repel. Between the busbars, the magnetic fields of opposite currents add in the same direction, creating higher magnetic pressure between them that pushes them apart (critical during short-circuit faults).",
      "calculatorTip": "Same-direction currents attract; opposite-direction currents (like a 2-wire feeder under fault) repel violently.",
      "trap": "Confusing electric charges (like repels, opposite attracts) with parallel currents (like attracts, opposite repels).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-041",
      "number": 41,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Ampere's Law Symmetry Limits",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "ampere",
        "symmetry"
      ],
      "variantGroupId": "vg-emag-mag-05",
      "prompt": "Although Ampere's circuital law $\\oint \\mathbf{H}\\cdot d\\mathbf{l} = I_{\\text{enc}}$ is always valid in magnetostatics, why can it NOT be used alone to solve for $\\mathbf{H}$ at an arbitrary point near a short, finite-length straight wire?",
      "choices": [
        "The magnetic field of a finite wire has nonzero divergence ($\\nabla\\cdot\\mathbf{B} \\neq 0$).",
        "Ampere's law fails unless the wire carries an alternating current.",
        "A finite wire has zero enclosed current when surrounded by an Amperian loop.",
        "Lack of translational symmetry prevents pulling $H$ outside the closed line integral."
      ],
      "answerIndex": 3,
      "solution": "Ampere's law always holds, but to solve for $H$ algebraically you need a closed loop where $H$ is constant and parallel to $d\\mathbf{l}$. A finite wire lacks infinite translational symmetry, so $H$ varies along any loop and end effects exist—you must use the Biot-Savart law instead. Note that $\\nabla\\cdot\\mathbf{B}=0$ always holds.",
      "calculatorTip": "Use Ampere's law for **infinite** wires, coaxial cables, infinite sheets, long solenoids, and toroids; use **Biot-Savart** for finite segments and loops.",
      "trap": "Applying $H = I/(2\\pi\\rho)$ to a short finite wire segment ignores the missing end contributions.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-042",
      "number": 42,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Coaxial Cable External Magnetic Field",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "ampere",
        "coaxial"
      ],
      "variantGroupId": "vg-emag-mag-06",
      "prompt": "A coaxial cable carries $+I$ on the inner conductor and $-I$ returning on the outer cylindrical shield. Outside the outer shield ($\\rho > c$), what is the magnetic field intensity $H$?",
      "choices": [
        "Zero, because $I_{\\text{enc}} = +I - I = 0$",
        "$I/(2\\pi\\rho)$, identical to a single wire",
        "Equal to the field inside the insulation at $\\rho = b$",
        "Nonzero and proportional to $\\mu_r$ of the dielectric"
      ],
      "answerIndex": 0,
      "solution": "Drawing an Amperian circle of radius $\\rho > c$ encloses both $+I$ and $-I$, so $I_{\\text{enc}} = 0$. By axial symmetry, $H(2\\pi\\rho) = 0 \\implies H = 0$ outside the coaxial cable, which is why coaxial cables neither radiate significant magnetic interference nor experience external magnetic coupling.",
      "calculatorTip": "In a balanced coax ($+I$ core, $-I$ shield), $\\mathbf{H}$ and $\\mathbf{B}$ exist **only** inside the conductors and the dielectric space between them.",
      "trap": "Forgetting to include the return shield current $-I$ in $I_{\\text{enc}}$ for $\\rho > c$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-043",
      "number": 43,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Solenoid Field Dependence",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "solenoid",
        "ampere"
      ],
      "variantGroupId": "vg-emag-mag-07",
      "prompt": "An air-core long solenoid of length $L$ and $N$ turns carries current $I$. If you double the length $L$ while keeping the total number of turns $N$ and current $I$ unchanged, what happens to the central magnetic flux density $B$?",
      "choices": [
        "It doubles ($2B$) because the solenoid is twice as long.",
        "It drops to $B/2$ because turns per meter $n = N/L$ halves.",
        "It drops to one-fourth ($B/4$) because area and length both scale.",
        "It stays unchanged because $N$ and $I$ did not change."
      ],
      "answerIndex": 1,
      "solution": "Inside a long solenoid, $B = \\mu_0 n I = \\mu_0 \\frac{N}{L} I$. Doubling $L$ with fixed $N$ and $I$ halves the turn density $n = N/L$, so $B$ drops to $B/2$. Keeping $B$ unchanged confuses total turns $N$ with turns per meter $n$.",
      "calculatorTip": "Solenoid formula uses **turns per meter** $n = N/L$: $H = nI = NI/L$.",
      "trap": "Forgetting to divide $N$ by $L$ when $L$ changes.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-044",
      "number": 44,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Concept/Twist",
      "twistType": "Gauss's Law for Magnetism",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "maxwell",
        "monopole"
      ],
      "variantGroupId": "vg-emag-mag-08",
      "prompt": "What does Maxwell's equation $\\nabla \\cdot \\mathbf{B} = 0$ (or $\\oint_S \\mathbf{B}\\cdot d\\mathbf{S} = 0$) physically assert?",
      "choices": [
        "A changing magnetic field cannot induce an electric field.",
        "Magnetic field lines always begin on north poles and end on south poles.",
        "Magnetic monopoles do not exist; magnetic flux lines always form closed loops.",
        "Magnetic flux density is always zero outside a permanent magnet."
      ],
      "answerIndex": 2,
      "solution": "Zero divergence of $\\mathbf{B}$ means no net magnetic flux ever originates or terminates at a point—magnetic monopoles do not exist, and every $\\mathbf{B}$ line closes on itself (passing right through the magnet from S to N internally and N to S externally). Lines do not terminate on poles.",
      "calculatorTip": "$\\nabla\\cdot\\mathbf{B} = 0$ is the mathematical statement that magnetic flux lines are always closed loops.",
      "trap": "Thinking $\\mathbf{B}$ lines stop at the south pole of a magnet instead of continuing internally back to the north pole.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-045",
      "number": 45,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Computation",
      "twistType": "Busbar Short-Circuit Force",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "ampere",
        "force"
      ],
      "variantGroupId": "vg-emag-mag-09",
      "prompt": "Two long parallel busbars spaced $15\\text{ cm}$ apart carry $1{,}500\\text{ A}$ each in opposite directions. Calculate the repulsive force per meter of busbar length.",
      "choices": [
        "$0.45\\text{ N/m}$",
        "$1.5\\text{ N/m}$",
        "$6.0\\text{ N/m}$",
        "$3.0\\text{ N/m}$"
      ],
      "answerIndex": 3,
      "solution": "Force per unit length between two parallel conductors is $F/L = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{2\\times 10^{-7} (1500)(1500)}{0.15} = 3.0\\text{ N/m}$. Using $\\mu_0/(2\\pi) = 4\\times 10^{-7}$ doubles the answer to $6.0\\text{ N/m}$, using $10^{-7}$ halves it to $1.5\\text{ N/m}$, and multiplying by $0.15$ instead of dividing gives $0.45\\text{ N/m}$.",
      "calculatorTip": "Memorize $\\frac{\\mu_0}{2\\pi} = 2\\times 10^{-7}\\text{ N/A}^2$ so $F/L = 2\\times 10^{-7}\\frac{I_1 I_2}{d}$.",
      "trap": "Confusing $\\mu_0 = 4\\pi\\times 10^{-7}$ with $\\mu_0/(2\\pi) = 2\\times 10^{-7}$ adds a factor of $2$ error.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-046",
      "number": 46,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Computation",
      "twistType": "Interior Conductor Field",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "ampere",
        "coaxial"
      ],
      "variantGroupId": "vg-emag-mag-10",
      "prompt": "A solid cylindrical copper conductor of radius $a = 4.0\\text{ mm}$ carries a uniformly distributed DC current $I = 20\\text{ A}$. Compute the magnetic field intensity $H$ inside the copper at $\\rho = 2.0\\text{ mm}$.",
      "choices": [
        "$1,591.5\\text{ A/m}$",
        "$397.9\\text{ A/m}$",
        "$795.8\\text{ A/m}$",
        "$198.9\\text{ A/m}$"
      ],
      "answerIndex": 1,
      "solution": "Inside a solid wire of uniform current density, enclosed current scales with area: $I_{\\text{enc}} = I\\left(\\frac{\\rho}{a}\\right)^2 = 20\\left(\\frac{2}{4}\\right)^2 = 5\\text{ A}$. Then $H = \\frac{I_{\\text{enc}}}{2\\pi\\rho} = \\frac{5}{2\\pi(0.002)} = 397.9\\text{ A/m}$. Using full $I = 20\\text{ A}$ gives $1{,}591.5\\text{ A/m}$, evaluating at the surface $\\rho=4\\text{ mm}$ gives $795.8\\text{ A/m}$, and cubing $\\rho/a$ gives $198.9\\text{ A/m}$.",
      "calculatorTip": "Inside a solid DC wire, $H(\\rho) = \\frac{I\\rho}{2\\pi a^2}$ rises **linearly** from $0$ at the center to its peak at $\\rho = a$.",
      "trap": "Forgetting to scale $I_{\\text{enc}}$ by $(\\rho/a)^2$ when the Amperian loop is inside the conductor.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-047",
      "number": 47,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Computation",
      "twistType": "Velocity Selector Condition",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "lorentz",
        "velocity-selector"
      ],
      "variantGroupId": "vg-emag-mag-11",
      "prompt": "In a crossed-field velocity selector, a uniform magnetic field $B = 0.40\\text{ T}$ is perpendicular to an electric field $E$. What electric field $E$ allows an ion moving at $v = 2.5\\times 10^5\\text{ m/s}$ (perpendicular to both $\\mathbf{E}$ and $\\mathbf{B}$) to pass undeflected?",
      "choices": [
        "$100\\text{ kV/m}$",
        "$16.0\\text{ kV/m}$",
        "$625\\text{ kV/m}$",
        "$1.60\\text{ kV/m}$"
      ],
      "answerIndex": 0,
      "solution": "For zero net Lorentz force, $qE = qvB \\implies E = vB = (2.5\\times 10^5)(0.40) = 1.0\\times 10^5\\text{ V/m} = 100\\text{ kV/m}$. Notice the result is independent of charge $q$ and mass $m$. Dividing $v/B$ gives $625\\text{ kV/m}$, dividing $B/v$ gives $1.6\\times 10^{-6}\\text{ kV/m}$ (scaled to $1.60$), and misplacing a decimal gives $16.0\\text{ kV/m}$.",
      "calculatorTip": "Undeflected velocity selector condition is simply $v = E/B \\implies E = vB$.",
      "trap": "Dividing $v/B$ instead of multiplying $vB$—always check units: $(\\text{m/s})(\\text{Wb/m}^2) = \\text{V/m}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-048",
      "number": 48,
      "subtopic": "Magnetostatics & Ampere's Law",
      "category": "Computation",
      "twistType": "Current Loop Torque",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "torque",
        "motor"
      ],
      "variantGroupId": "vg-emag-mag-12",
      "prompt": "A 50-turn rectangular coil of area $0.02\\text{ m}^2$ carries $4.0\\text{ A}$ in a uniform $0.60\\text{ T}$ magnetic field. If the normal to the coil plane makes a $30^\\circ$ angle with $\\mathbf{B}$, compute the magnetic torque on the coil.",
      "choices": [
        "$0.024\\text{ N}\\cdot\\text{m}$",
        "$2.40\\text{ N}\\cdot\\text{m}$",
        "$1.20\\text{ N}\\cdot\\text{m}$",
        "$2.08\\text{ N}\\cdot\\text{m}$"
      ],
      "answerIndex": 2,
      "solution": "Torque on a planar coil is $\\tau = NIAB\\sin\\theta$, where $\\theta = 30^\\circ$ is the angle between the coil **normal** and $\\mathbf{B}$: $\\tau = 50(4.0)(0.02)(0.60)\\sin 30^\\circ = 1.20\\text{ N}\\cdot\\text{m}$. Using $\\cos 30^\\circ$ gives $2.08\\text{ N}\\cdot\\text{m}$, dropping $\\sin 30^\\circ$ gives maximum torque $2.40\\text{ N}\\cdot\\text{m}$, and forgetting $N=50$ gives $0.024\\text{ N}\\cdot\\text{m}$.",
      "calculatorTip": "Check the angle definition: $\\theta$ is between $\\mathbf{B}$ and the **normal** to the coil ($\\tau \\propto \\sin\\theta$); if given the angle to the coil **plane** $\\alpha$, use $\\cos\\alpha$.",
      "trap": "Mixing up the angle to the coil normal vs. the angle to the coil plane swaps $\\sin 30^\\circ$ and $\\cos 30^\\circ$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetostatics & Ampere's Law"
      ]
    },
    {
      "id": "w2ee1-049",
      "number": 49,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "CGS vs SI Magnetic Units",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "cgs",
        "magnetic-circuits"
      ],
      "variantGroupId": "vg-emag-mc-01",
      "prompt": "In the CGS electromagnetic system, magnetomotive force is measured in **gilberts** ($\\text{Gb}$) and magnetic flux density in **gauss** ($\\text{G}$). Which conversions to SI units are exact?",
      "choices": [
        "$1\\text{ A}\\cdot\\text{t} = 0.4\\pi\\text{ Gb}$ and $1\\text{ T} = 10^4\\text{ G}$",
        "$1\\text{ A}\\cdot\\text{t} = 0.4\\pi\\text{ Oe}$ and $1\\text{ T} = 10^3\\text{ G}$",
        "$1\\text{ Gb} = 0.4\\pi\\text{ A}\\cdot\\text{t}$ and $1\\text{ Wb} = 10^4\\text{ Mx}$",
        "$1\\text{ A}\\cdot\\text{t} = 4\\pi\\text{ Gb}$ and $1\\text{ T} = 10^8\\text{ G}$"
      ],
      "answerIndex": 0,
      "solution": "Exact SI–CGS conversions: $1\\text{ A}\\cdot\\text{t} = 0.4\\pi\\text{ Gb} \\approx 1.257\\text{ Gb}$, $1\\text{ T} = 10^4\\text{ G}$, and $1\\text{ Wb} = 10^8\\text{ Mx}$ (maxwells). Putting $0.4\\pi$ on the wrong side inverts the MMF conversion, $10^8$ applies to $\\text{Wb}\\to\\text{Mx}$ rather than $\\text{T}\\to\\text{G}$, and Oersted ($\\text{Oe}$) is CGS magnetic field intensity $H$ ($1\\text{ Oe} = 1\\text{ Gb/cm}$).",
      "calculatorTip": "Memorize the triad: $1\\text{ Wb} = 10^8\\text{ Mx}$, $1\\text{ T} = 10^4\\text{ G}$, $1\\text{ A}\\cdot\\text{t} = 0.4\\pi\\text{ Gb}$.",
      "trap": "Applying the $10^8$ factor from Weber-to-Maxwell onto Tesla-to-Gauss ($10^4$).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-050",
      "number": 50,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Air-Gap Reluctance Dominance",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "reluctance",
        "air-gap"
      ],
      "variantGroupId": "vg-emag-mc-02",
      "prompt": "A laminated silicon-steel core ($\\mu_r = 4{,}000$) has a mean path length of $40\\text{ cm}$ and a tiny $1\\text{ mm}$ air gap cut across it. Why does the $1\\text{ mm}$ air gap consume most of the coil's MMF?",
      "choices": [
        "Eddy currents in the air gap oppose the applied magnetomotive force.",
        "Air has zero magnetic permeability, blocking all flux from crossing the gap.",
        "Magnetic flux density drops to zero inside the gap while steel saturates.",
        "Air has $\\mu_r = 1$, giving $4{,}000\\times$ higher reluctance per mm than steel."
      ],
      "answerIndex": 3,
      "solution": "Reluctance is $\\mathcal{R} = \\frac{l}{\\mu_0\\mu_r A}$. Even though the gap is $400\\times$ shorter than the steel path ($1\\text{ mm}$ vs $400\\text{ mm}$), air's $\\mu_r = 1$ is $4{,}000\\times$ smaller than steel's $\\mu_r = 4{,}000$, making $\\mathcal{R}_{\\text{gap}} = 10\\mathcal{R}_{\\text{core}}$. Thus the air gap dominates total reluctance and sets the inductance.",
      "calculatorTip": "Compare effective air-equivalent lengths: $l_{\\text{gap}}$ vs $l_{\\text{iron}}/\\mu_r$. Here $1\\text{ mm}$ vs $400/4000 = 0.1\\text{ mm}$!",
      "trap": "Assuming a $1\\text{ mm}$ gap is negligible because it is $<1\\%$ of the core length ignores the $\\mu_r$ factor in the denominator.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-051",
      "number": 51,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "GMR Physical Meaning (April 2026 Lead)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gmr",
        "inductance",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-mc-03",
      "prompt": "In transmission-line inductance calculations, why is a solid round conductor's Geometric Mean Radius (GMR) $r' = e^{-1/4}r \\approx 0.7788r$ smaller than its physical radius $r$?",
      "choices": [
        "Stranding increases the effective outer diameter by $1/0.7788$.",
        "Internal flux linkages inside the conductor increase total inductance compared to surface-only current, requiring a smaller effective radius $r'$ in $\\ln(D/r')$.",
        "Magnetic permeability of copper is $0.7788\\mu_0$, reducing external flux.",
        "Skin effect forces all 60 Hz current strictly to the center axis of the wire."
      ],
      "answerIndex": 1,
      "solution": "At low frequency with uniform current density, internal magnetic flux inside $0 < \\rho < r$ links only a fraction of the current, adding an internal inductance of $\\frac{\\mu_0}{8\\pi}$ per meter ($0.5\\times 10^{-7}\\text{ H/m}$). Folding that internal term into the external $\\ln(D/r)$ formula via $\\frac{1}{4} = \\ln(e^{1/4})$ replaces $r$ with $r' = r e^{-1/4} \\approx 0.7788r$. Copper has $\\mu_r \\approx 1$, and skin effect pushes current outward (not inward).",
      "calculatorTip": "GMR $r' = 0.7788r$ folds internal flux linkage cleanly into $\\frac{\\mu_0}{2\\pi}\\ln(D/r')$.",
      "trap": "Using physical radius $r$ instead of $r' = 0.7788r$ omits internal conductor inductance.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-052",
      "number": 52,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Core Loss Separation (Hysteresis vs Eddy)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "core-loss",
        "steinmetz"
      ],
      "variantGroupId": "vg-emag-mc-04",
      "prompt": "A transformer core operates at constant peak flux density $B_m$. If the supply frequency $f$ is doubled while adjusting voltage to keep $B_m$ fixed, how do hysteresis loss $P_h$ and eddy-current loss $P_e$ change?",
      "choices": [
        "$P_h$ stays constant, while $P_e$ doubles ($\\propto f$).",
        "Both $P_h$ and $P_e$ double ($\\propto f$).",
        "$P_h$ doubles ($\\propto f$), while $P_e$ quadruples ($\\propto f^2$).",
        "$P_h$ quadruples ($\\propto f^2$), while $P_e$ doubles ($\\propto f$)."
      ],
      "answerIndex": 2,
      "solution": "By Steinmetz's and eddy-current laws at fixed $B_m$: $P_h = k_h f B_m^x$ scales linearly with $f$ (each cycle traces the B–H loop once, so $2\\times$ cycles/sec $= 2\\times$ loss), whereas $P_e = k_e f^2 B_m^2 t^2$ scales with $f^2$ because induced eddy voltage $\\propto f$ and loss $V^2/R \\propto f^2$.",
      "calculatorTip": "At fixed $B_m$ ($V/f$ constant): $P_h \\propto f$ and $P_e \\propto f^2$.",
      "trap": "Forgetting that **voltage must also double** to keep $B_m$ constant—at fixed $V$, $B_m \\propto 1/f$ so $P_e$ actually stays constant!",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-053",
      "number": 53,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Lamination Purpose in Cores",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "eddy-current",
        "laminations"
      ],
      "variantGroupId": "vg-emag-mc-05",
      "prompt": "Why are transformer and motor iron cores built from thin, insulated silicon-steel laminations stacked parallel to the magnetic flux rather than from a single solid iron block?",
      "choices": [
        "To eliminate the B–H hysteresis loop area completely",
        "To increase total air-gap reluctance and lower magnetizing current",
        "To reduce copper $I^2R$ winding resistance by cooling the slots",
        "To break up eddy-current paths and cut $P_e \\propto t^2$"
      ],
      "answerIndex": 3,
      "solution": "Eddy-current loss scales with the square of lamination thickness ($P_e \\propto t^2$). Slicing the core into thin insulated sheets parallel to $\\mathbf{B}$ confines eddy currents to tiny loops with high resistance, slashing $P_e$. Silicon addition also boosts resistivity and narrows the hysteresis loop, but laminating specifically targets eddy currents.",
      "calculatorTip": "If lamination thickness $t$ is halved ($t \\to t/2$), eddy-current loss drops to $1/4$ ($P_e \\propto t^2$).",
      "trap": "Thinking laminations eliminate hysteresis loss—hysteresis depends on core volume and material, not sheet thickness.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-054",
      "number": 54,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Inductance Scaling with Turns",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "inductance",
        "turns"
      ],
      "variantGroupId": "vg-emag-mc-06",
      "prompt": "A coil of $N$ turns wound on a linear magnetic core has self-inductance $L$. If you rewind the same core with $3N$ turns, how does the new inductance $L'$ compare?",
      "choices": [
        "$3L$ ($L \\propto N$)",
        "$\\sqrt{3}L$",
        "$9L$",
        "$L/3$"
      ],
      "answerIndex": 2,
      "solution": "Self-inductance is $L = N\\Phi/I = N(NI/\\mathcal{R})/I = N^2/\\mathcal{R}$. Tripling the turns triples the flux per ampere AND triples the number of turns linking that flux, giving $L' = 3^2 L = 9L$.",
      "calculatorTip": "Inductance scales with the **square** of turns: $L = N^2 / \\mathcal{R}$.",
      "trap": "Assuming $L \\propto N$ forgets that the extra turns also multiply the MMF $NI$ driving the flux.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-055",
      "number": 55,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Concept/Twist",
      "twistType": "Stacking Factor & Fringing Effect",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "magnetic-circuits",
        "fringing"
      ],
      "variantGroupId": "vg-emag-mc-07",
      "prompt": "In a laminated core with an air gap, why is the effective iron area $A_{\\text{iron}} = k_s A_{\\text{gross}}$ slightly smaller than the gross cross-section, while the effective air-gap area $A_{\\text{gap}}$ is slightly larger?",
      "choices": [
        "Hysteresis shrinks the iron area while permeability $k_s > 1$ expands the gap.",
        "Varnish insulation between laminations reduces iron area ($k_s < 1$), while flux fringing bulges outward in the gap.",
        "Eddy currents push flux to the center of the iron while compressing it inward in the air gap.",
        "Skin effect forces flux out of the iron laminations into the surrounding air."
      ],
      "answerIndex": 1,
      "solution": "Inter-laminar varnish/oxide occupies $5\\%$–$10\\%$ of the gross stack thickness, so net steel area is $k_s A_{\\text{gross}}$ ($k_s \\approx 0.90$–$0.95$). Across the air gap, magnetic flux lines bulge outward (fringing), increasing effective gap area roughly by adding gap length $g$ to each cross-sectional dimension.",
      "calculatorTip": "Stacking factor $k_s < 1$ shrinks **iron** area; fringing enlarges **air-gap** area.",
      "trap": "Applying the stacking factor to the air gap or forgetting fringing slightly overestimates gap flux density.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-056",
      "number": 56,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Computation",
      "twistType": "Composite Conductor GMR (April 2026 Lead)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "gmr",
        "transmission-line",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-mc-08",
      "prompt": "Three identical solid round strands of radius $r$ are stacked vertically in contact (touching in a straight line). Using $r' = e^{-1/4}r \\approx 0.7788r$ for each strand, compute the overall Geometric Mean Radius (GMR) of the 3-strand conductor.",
      "choices": [
        "$1.7037r$",
        "$2.1773r$",
        "$1.9037r$",
        "$1.4605r$"
      ],
      "answerIndex": 0,
      "solution": "Center-to-center distances are $2r$ between adjacent strands and $4r$ between outer strands. Taking the $9$th root of all $3\\times 3 = 9$ self and mutual terms: $\\text{GMR} = \\left[(r')^3 (2r)^4 (4r)^2\\right]^{1/9} = r\\left[(0.7788)^3 \\cdot 16 \\cdot 16\\right]^{1/9} = 1.7037r$. Triangular (bundled-3) arrangement gives $1.4605r$, a 4-strand or mispowered root gives $1.9037r$, and 7-strand bundled gives $2.1773r$.",
      "calculatorTip": "Count all $N^2 = 9$ pairs for $N=3$ strands: $3$ self terms ($r'$), $4$ adjacent pairs ($2r$), and $2$ end-to-end pairs ($4r$).",
      "trap": "Forgetting to double-count mutual distances ($d_{12}$ and $d_{21}$) or omitting the $r' = 0.7788r$ self-term.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-057",
      "number": 57,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Computation",
      "twistType": "Self-Inductance from Flux Linkages (April 2026 Lead)",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "inductance",
        "flux",
        "april2026-lead"
      ],
      "variantGroupId": "vg-emag-mc-09",
      "prompt": "Coil 1 has $N_1 = 600$ turns and carries $I_1 = 4.0\\text{ A}$, producing a leakage flux $\\Phi_{11} = 0.30\\text{ mWb}$ that links only Coil 1 and a mutual flux $\\Phi_{12} = 0.90\\text{ mWb}$ that links both Coil 1 and Coil 2. Calculate the self-inductance $L_1$ of Coil 1.",
      "choices": [
        "$90\\text{ mH}$",
        "$45\\text{ mH}$",
        "$135\\text{ mH}$",
        "$180\\text{ mH}$"
      ],
      "answerIndex": 3,
      "solution": "Self-inductance $L_1$ depends on the **total** flux linking Coil 1 per ampere: $\\Phi_1 = \\Phi_{11} + \\Phi_{12} = 0.30 + 0.90 = 1.20\\text{ mWb}$. Thus $L_1 = \\frac{N_1 \\Phi_1}{I_1} = \\frac{600(1.20\\times 10^{-3})}{4.0} = 0.180\\text{ H} = 180\\text{ mH}$. Using only $\\Phi_{12}$ gives $135\\text{ mH}$, using only $\\Phi_{11}$ gives $45\\text{ mH}$, and subtracting $\\Phi_{12} - \\Phi_{11}$ gives $90\\text{ mH}$.",
      "calculatorTip": "Total flux produced by Coil 1 is $\\Phi_1 = \\Phi_{11} + \\Phi_{12}$; both leakage and mutual flux link Coil 1 itself.",
      "trap": "Leaving out leakage flux $\\Phi_{11}$ when computing self-inductance $L_1$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-058",
      "number": 58,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Computation",
      "twistType": "Air-Gap Magnetic Circuit Current",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "magnetic-circuits",
        "mmf"
      ],
      "variantGroupId": "vg-emag-mc-10",
      "prompt": "A series magnetic circuit has an iron path of length $0.30\\text{ m}$ ($\\mu_r = 2{,}000$), a $0.50\\text{ mm}$ air gap, and uniform cross-section. A $500$-turn coil must establish $B = 1.0\\text{ T}$ in the gap (neglect fringing). Find the required DC coil current $I$.",
      "choices": [
        "$0.24\\text{ A}$",
        "$2.07\\text{ A}$",
        "$1.03\\text{ A}$",
        "$0.80\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "Total MMF is $NI = H_c l_c + H_g l_g = \\frac{B}{\\mu_0}\\left(\\frac{l_c}{\\mu_r} + l_g\\right) = \\frac{1.0}{4\\pi\\times 10^{-7}}\\left(\\frac{0.30}{2000} + 0.0005\\right) = 517.3\\text{ A}\\cdot\\text{t}$. Dividing by $N = 500$ gives $I = 1.03\\text{ A}$. Neglecting the iron path gives $0.80\\text{ A}$, neglecting the air gap gives $0.24\\text{ A}$, and forgetting $l_c/\\mu_r$ gives an inflated current.",
      "calculatorTip": "Factor out $B/\\mu_0$ to compute series MMF in one line: $NI = \\frac{B}{\\mu_0}\\left(\\frac{l_c}{\\mu_r} + l_g\\right)$.",
      "trap": "Neglecting the tiny $0.50\\text{ mm}$ air gap underestimates the required current by more than $4\\times$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-059",
      "number": 59,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Computation",
      "twistType": "Steinmetz Hysteresis Scaling",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "core-loss",
        "steinmetz"
      ],
      "variantGroupId": "vg-emag-mc-11",
      "prompt": "A transformer core has a hysteresis loss of $200\\text{ W}$ at $50\\text{ Hz}$ and peak flux density $B_m = 1.0\\text{ T}$. Using a Steinmetz exponent $n = 1.6$, predict the hysteresis loss at $60\\text{ Hz}$ and $B_m = 1.2\\text{ T}$.",
      "choices": [
        "$288.0\\text{ W}$",
        "$321.3\\text{ W}$",
        "$345.6\\text{ W}$",
        "$385.5\\text{ W}$"
      ],
      "answerIndex": 1,
      "solution": "By Steinmetz's law $P_h \\propto f B_m^{1.6}$: $P_h' = 200\\left(\\frac{60}{50}\\right)\\left(\\frac{1.2}{1.0}\\right)^{1.6} = 200(1.2)(1.3388) = 321.3\\text{ W}$. Squaring $B_m$ ($n=2$) gives $345.6\\text{ W}$, using $n=1$ gives $288.0\\text{ W}$, and squaring $f$ gives $385.5\\text{ W}$.",
      "calculatorTip": "Always check the Steinmetz exponent $n$ (usually $1.6$ unless stated otherwise) and keep $f$ linear for hysteresis.",
      "trap": "Squaring $f$ (eddy-current rule) or squaring $B_m$ instead of raising $B_m$ to $1.6$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-060",
      "number": 60,
      "subtopic": "Magnetic Circuits, Inductance & Core Losses",
      "category": "Computation",
      "twistType": "Core Loss Separation",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "core-loss",
        "eddy-current"
      ],
      "variantGroupId": "vg-emag-mc-12",
      "prompt": "At constant peak flux density $B_m$, a laminated core has total core loss of $300\\text{ W}$ at $50\\text{ Hz}$ and $800\\text{ W}$ at $100\\text{ Hz}$. Find the hysteresis loss $P_h$ and eddy-current loss $P_e$ at $50\\text{ Hz}$.",
      "choices": [
        "$P_h = 200\\text{ W},\\; P_e = 100\\text{ W}$",
        "$P_h = 250\\text{ W},\\; P_e = 50\\text{ W}$",
        "$P_h = 100\\text{ W},\\; P_e = 200\\text{ W}$",
        "$P_h = 150\\text{ W},\\; P_e = 150\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "At fixed $B_m$, total core loss is $P_c = Af + Bf^2 \\implies P_c/f = A + Bf$. At $50\\text{ Hz}$: $300/50 = 6 = A + 50B$. At $100\\text{ Hz}$: $800/100 = 8 = A + 100B$. Subtracting gives $50B = 2 \\implies B = 0.04$ and $A = 4$. Thus at $50\\text{ Hz}$, $P_h = 4(50) = 200\\text{ W}$ and $P_e = 0.04(50)^2 = 100\\text{ W}$. Swapping $P_h$ and $P_e$ fails the $100\\text{ Hz}$ check ($200 + 800 = 1000\\text{ W} \\neq 800\\text{ W}$).",
      "calculatorTip": "Divide total core loss by $f$ first ($P_c/f = A + Bf$) to turn the quadratic into a quick two-point line.",
      "trap": "Splitting $300\\text{ W}$ evenly ($150/150$) or swapping $P_h$ and $P_e$ without verifying at $100\\text{ Hz}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Magnetic Circuits, Inductance & Core Losses"
      ]
    },
    {
      "id": "w2ee1-061",
      "number": 61,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Lenz's Law Polarity",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "faraday",
        "lenz"
      ],
      "variantGroupId": "vg-emag-wave-01",
      "prompt": "A north pole of a bar magnet moves downward toward a horizontal copper ring. Viewed from above the ring, in which direction does the induced current flow?",
      "choices": [
        "Counterclockwise, opposing the approaching north pole",
        "Zero current, because copper is non-magnetic",
        "Clockwise, creating a downward south pole to pull the magnet in",
        "Alternating clockwise and counterclockwise during the downward approach"
      ],
      "answerIndex": 0,
      "solution": "By Lenz's law, induced current opposes the **change** in magnetic flux. As the downward north flux increases, the ring generates an upward-pointing magnetic field (a north pole on its top face) to repel the approaching magnet. By the right-hand rule, thumb up corresponds to counterclockwise current viewed from above.",
      "calculatorTip": "Lenz's law always opposes the **change** in flux—not the flux itself (if the magnet pulls away, the ring switches to clockwise to attract it back).",
      "trap": "Confusing copper's non-magnetic permeability ($\\mu_r \\approx 1$) with inability to carry induced eddy currents.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-062",
      "number": 62,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Transformer vs Motional EMF",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "faraday",
        "emf"
      ],
      "variantGroupId": "vg-emag-wave-02",
      "prompt": "In a stationary power transformer, the magnetic core flux varies sinusoidally while the copper coils are bolted rigid. Which term in Faraday's law generates the secondary terminal voltage?",
      "choices": [
        "Motional EMF ($\\oint (\\mathbf{v}\\times\\mathbf{B})\\cdot d\\mathbf{l}$)",
        "Transformer EMF ($-\\iint \\frac{\\partial\\mathbf{B}}{\\partial t}\\cdot d\\mathbf{S}$)",
        "Displacement current EMF ($\\frac{\\partial\\mathbf{D}}{\\partial t}$)",
        "Electrostatic contact potential between copper and steel"
      ],
      "answerIndex": 1,
      "solution": "Total induced EMF combines transformer EMF (stationary loop, time-varying $\\mathbf{B}$) and motional EMF (moving conductor in $\\mathbf{B}$). Since transformer windings have zero velocity ($\\mathbf{v} = \\mathbf{0}$), motional EMF is zero and the entire voltage comes from $\\partial\\mathbf{B}/\\partial t$.",
      "calculatorTip": "Stationary windings + AC flux = Transformer EMF; rotating armature in DC field = Motional EMF.",
      "trap": "Applying $Blv$ (motional EMF) to a stationary transformer winding.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-063",
      "number": 63,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Displacement Current Role",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "maxwell",
        "displacement-current"
      ],
      "variantGroupId": "vg-emag-wave-03",
      "prompt": "Why did James Clerk Maxwell add the displacement current density $\\mathbf{J}_d = \\frac{\\partial\\mathbf{D}}{\\partial t}$ to Ampere's circuital law?",
      "choices": [
        "To explain why static electric fields have zero curl",
        "To account for free electron drift inside copper wires at DC",
        "To preserve current continuity across a charging capacitor and enable electromagnetic wave propagation",
        "To eliminate magnetic monopoles from Gauss's magnetic law"
      ],
      "answerIndex": 2,
      "solution": "Without $\\partial\\mathbf{D}/\\partial t$, Ampere's law $\\nabla\\times\\mathbf{H} = \\mathbf{J}$ gives $\\nabla\\cdot\\mathbf{J} = 0$, which fails across the insulating gap of an AC-charging capacitor where conduction current $J = 0$. Adding $\\mathbf{J}_d = \\partial\\mathbf{D}/\\partial t$ makes total current continuous and couples time-varying $\\mathbf{E}$ and $\\mathbf{H}$ into self-sustaining EM waves.",
      "calculatorTip": "Inside an ideal capacitor dielectric at AC: conduction current $I_c = 0$, displacement current $I_d = C\\frac{dV}{dt} = I_{\\text{wire}}$.",
      "trap": "Thinking displacement current involves actual electrons jumping across the capacitor dielectric.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-064",
      "number": 64,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Skin Depth Scaling",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "skin-effect",
        "ac-resistance"
      ],
      "variantGroupId": "vg-emag-wave-04",
      "prompt": "At $60\\text{ Hz}$, the skin depth of copper is about $8.5\\text{ mm}$. If you increase the operating frequency by $100\\times$ to $6{,}000\\text{ Hz}$, what happens to the skin depth $\\delta$ and the conductor's effective AC resistance?",
      "choices": [
        "$\\delta$ drops to $1/100$ ($0.085\\text{ mm}$), decreasing AC resistance.",
        "$\\delta$ stays at $8.5\\text{ mm}$ because copper conductivity is constant.",
        "$\\delta$ increases $10\\times$ ($85\\text{ mm}$), decreasing AC resistance.",
        "$\\delta$ drops to $0.85\\text{ mm}$, raising AC resistance."
      ],
      "answerIndex": 3,
      "solution": "Skin depth is $\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} \\propto \\frac{1}{\\sqrt{f}}$. Multiplying frequency by $100$ shrinks $\\delta$ by $\\sqrt{100} = 10\\times$ (to $0.85\\text{ mm}$), crowding current into a thinner outer shell and raising effective AC resistance.",
      "calculatorTip": "Remember $\\delta \\propto 1/\\sqrt{f\\mu\\sigma}$: higher frequency, higher permeability (steel), or higher conductivity = shallower skin depth.",
      "trap": "Scaling skin depth linearly with $1/f$ instead of $1/\\sqrt{f}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-065",
      "number": 65,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Poynting Vector Power Flow",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "poynting",
        "waves"
      ],
      "variantGroupId": "vg-emag-wave-05",
      "prompt": "A DC coaxial cable delivers power from a battery to a load resistor. According to the Poynting vector $\\mathbf{S} = \\mathbf{E} \\times \\mathbf{H}$, through which region does the electrical energy actually flow from source to load?",
      "choices": [
        "Through the dielectric space between the two conductors",
        "Zero Poynting flux exists at DC because frequency is zero",
        "Outside the outer shield in the surrounding room air",
        "Strictly inside the solid copper core along the center axis"
      ],
      "answerIndex": 0,
      "solution": "Inside the dielectric between the conductors, $\\mathbf{E}$ points radially (core to shield) and $\\mathbf{H}$ circles azimuthally, so $\\mathbf{S} = \\mathbf{E}\\times\\mathbf{H}$ points axially toward the load even at DC! Outside the coax $\\mathbf{H}=0$ so $\\mathbf{S}=\\mathbf{0}$, and inside the copper $\\mathbf{E}$ only points axially to supply $I^2R$ Joule heat radially inward.",
      "calculatorTip": "Energy travels in the $\\mathbf{E}$ and $\\mathbf{H}$ fields of the **dielectric**, guided by the conductors.",
      "trap": "Assuming $\\mathbf{S} = \\mathbf{0}$ at DC—static crossed $\\mathbf{E}$ and $\\mathbf{H}$ fields still carry steady DC power.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-066",
      "number": 66,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Wave Velocity & Permittivity",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "waves",
        "velocity"
      ],
      "variantGroupId": "vg-emag-wave-06",
      "prompt": "An electromagnetic wave enters a lossless non-magnetic cable insulation ($\\mu_r = 1$) with relative permittivity $\\varepsilon_r = 2.25$. How does its propagation speed $v$ compare to the speed of light $c$ in vacuum?",
      "choices": [
        "$v = c \\approx 3.0\\times 10^8\\text{ m/s}$",
        "$v = c / 1.5 \\approx 2.0\\times 10^8\\text{ m/s}$",
        "$v = c / 2.25 \\approx 1.33\\times 10^8\\text{ m/s}$",
        "$v = 1.5c \\approx 4.5\\times 10^8\\text{ m/s}$"
      ],
      "answerIndex": 1,
      "solution": "Phase velocity in a lossless medium is $v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}} = \\frac{c}{\\sqrt{1 \\times 2.25}} = \\frac{c}{1.5} = 2.0\\times 10^8\\text{ m/s}$. Dividing by $\\varepsilon_r = 2.25$ directly forgets the square root, and multiplying by $1.5$ exceeds the speed of light.",
      "calculatorTip": "Refractive index is $n = \\sqrt{\\mu_r\\varepsilon_r}$; wave speed slows by $\\sqrt{\\varepsilon_r}$, never $\\varepsilon_r$ itself.",
      "trap": "Forgetting the square root on $\\varepsilon_r$ in $v = c/\\sqrt{\\varepsilon_r}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-067",
      "number": 67,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Concept/Twist",
      "twistType": "Lossless TEM Wave Impedance",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "waves",
        "impedance"
      ],
      "variantGroupId": "vg-emag-wave-07",
      "prompt": "For a uniform plane wave propagating in free space ($\\eta_0 \\approx 377\\,\\Omega$), how are the electric field magnitude $E$ and magnetic field magnitude $H$ related?",
      "choices": [
        "$H/E = 377\\,\\Omega$ in free space.",
        "$\\mathbf{E}$ and $\\mathbf{H}$ are parallel, with $E \\cdot H = 377\\text{ W/m}^2$.",
        "$\\mathbf{E}$ and $\\mathbf{H}$ are perpendicular and in phase, with $E/H = \\eta_0 \\approx 377\\,\\Omega$.",
        "$\\mathbf{E}$ leads $\\mathbf{H}$ by $90^\\circ$, with $E/H = 377\\,\\Omega$."
      ],
      "answerIndex": 2,
      "solution": "In a lossless dielectric or free space, intrinsic impedance $\\eta = \\sqrt{\\mu/\\varepsilon}$ is purely real ($\\eta_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 120\\pi \\approx 377\\,\\Omega$), so $\\mathbf{E}$ and $\\mathbf{H}$ oscillate **in phase**, mutually perpendicular to each other and to propagation, with $E/H = \\eta_0$. A $45^\\circ$ phase lead of $\\mathbf{E}$ over $\\mathbf{H}$ occurs in good conductors, not free space.",
      "calculatorTip": "Free-space intrinsic impedance $\\eta_0 = 120\\pi \\approx 377\\,\\Omega$: real (in-phase) and $E = \\eta_0 H$.",
      "trap": "Inverting the ratio to $H/E = 377$ or assuming a $90^\\circ$ phase shift in lossless space.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-068",
      "number": 68,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Computation",
      "twistType": "Faraday Induced EMF",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "faraday",
        "emf"
      ],
      "variantGroupId": "vg-emag-wave-08",
      "prompt": "A $200$-turn coil links a magnetic flux that reverses linearly from $+6.0\\text{ mWb}$ to $-2.0\\text{ mWb}$ in $4.0\\text{ ms}$. Calculate the magnitude of the induced EMF.",
      "choices": [
        "$200\\text{ V}$",
        "$40\\text{ V}$",
        "$100\\text{ V}$",
        "$400\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Total flux change is $\\Delta\\Phi = \\Phi_2 - \\Phi_1 = -2.0 - 6.0 = -8.0\\text{ mWb}$. By Faraday's law, $|e| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right| = 200\\frac{8.0\\times 10^{-3}}{4.0\\times 10^{-3}} = 400\\text{ V}$. Subtracting $6 - 2 = 4\\text{ mWb}$ instead of $6 - (-2) = 8\\text{ mWb}$ gives $200\\text{ V}$, using only $-2\\text{ mWb}$ gives $100\\text{ V}$, and misplacing $\\text{ms}$ gives $40\\text{ V}$.",
      "calculatorTip": "When flux reverses sign, $\\Delta\\Phi = |\\Phi_1| + |\\Phi_2|$—never subtract the magnitudes.",
      "trap": "Computing $6 - 2 = 4\\text{ mWb}$ instead of $6 - (-2) = 8\\text{ mWb}$ loses half the induced voltage.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-069",
      "number": 69,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Computation",
      "twistType": "Motional EMF",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "faraday",
        "motional-emf"
      ],
      "variantGroupId": "vg-emag-wave-09",
      "prompt": "A straight metal rod of length $1.5\\text{ m}$ slides at $12\\text{ m/s}$ perpendicular to both its own axis and a uniform $0.80\\text{ T}$ magnetic field. What motional EMF appears across its ends?",
      "choices": [
        "$18.0\\text{ V}$",
        "$14.4\\text{ V}$",
        "$1.44\\text{ V}$",
        "$9.6\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "With $\\mathbf{v}$, $\\mathbf{B}$, and $\\mathbf{L}$ mutually perpendicular, $e = BLv = (0.80)(1.5)(12) = 14.4\\text{ V}$. Omitting $L = 1.5$ gives $9.6\\text{ V}$, omitting $B = 0.80$ gives $18.0\\text{ V}$, and shifting a decimal gives $1.44\\text{ V}$.",
      "calculatorTip": "Motional EMF $e = BLv\\sin\\theta$ is maximized when all three vectors are mutually perpendicular.",
      "trap": "Forgetting to check whether $\\mathbf{v}$, $\\mathbf{B}$, and $\\mathbf{L}$ are orthogonal (if any two are parallel, $e = 0$).",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-070",
      "number": 70,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Computation",
      "twistType": "AC Displacement Current",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "displacement-current",
        "maxwell"
      ],
      "variantGroupId": "vg-emag-wave-10",
      "prompt": "A $250\\text{ pF}$ air-dielectric parallel-plate capacitor is connected to an RF source $v(t) = 100\\sin(2\\pi\\times 10^7 t)\\text{ V}$. Calculate the peak displacement current $I_{d,\\text{max}}$ between the plates.",
      "choices": [
        "$3.14\\text{ A}$",
        "$0.16\\text{ A}$",
        "$0.25\\text{ A}$",
        "$1.57\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Displacement current in a capacitor equals the terminal charging current: $i_d(t) = C\\frac{dv}{dt} = \\omega C V_m\\cos(\\omega t)$. Thus $I_{d,\\text{max}} = (2\\pi\\times 10^7)(250\\times 10^{-12})(100) = 0.5\\pi = 1.57\\text{ A}$. Using $f$ instead of $\\omega = 2\\pi f$ gives $0.25\\text{ A}$, doubling gives $3.14\\text{ A}$, and misconverting $\\text{pF}$ ($10^{-12}$) gives $0.16\\text{ A}$.",
      "calculatorTip": "You do not need plate area $A$ or spacing $d$ when $C$ is given: $I_d = C\\frac{dV}{dt} = \\omega C V_m$ at peak.",
      "trap": "Using frequency $f$ in $\\text{Hz}$ instead of angular frequency $\\omega = 2\\pi f$ drops a $2\\pi$ factor.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-071",
      "number": 71,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Computation",
      "twistType": "Poynting Power Intensity",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "poynting",
        "waves"
      ],
      "variantGroupId": "vg-emag-wave-11",
      "prompt": "A uniform plane electromagnetic wave in free space ($\\eta_0 \\approx 377\\,\\Omega$) carries an average power density of $1{,}200\\text{ W/m}^2$. Find the RMS electric field strength $E_{\\text{rms}}$.",
      "choices": [
        "$475.6\\text{ V/m}$",
        "$3.18\\text{ V/m}$",
        "$672.4\\text{ V/m}$",
        "$951.2\\text{ V/m}$"
      ],
      "answerIndex": 2,
      "solution": "Average Poynting power density is $S_{\\text{avg}} = \\frac{E_{\\text{rms}}^2}{\\eta_0} = \\frac{E_m^2}{2\\eta_0}$. Solving for $E_{\\text{rms}} = \\sqrt{S_{\\text{avg}}\\eta_0} = \\sqrt{1200 \\times 376.7} = 672.4\\text{ V/m}$. Computing peak $E_m = \\sqrt{2}E_{\\text{rms}}$ gives $951.2\\text{ V/m}$, dividing $S/\\eta_0$ gives $3.18\\text{ V/m}$, and halving $E_m$ gives $475.6\\text{ V/m}$.",
      "calculatorTip": "Watch whether the question asks for $E_{\\text{rms}} = \\sqrt{S_{\\text{avg}}\\eta_0}$ or peak $E_m = \\sqrt{2S_{\\text{avg}}\\eta_0}$.",
      "trap": "Using $E_m^2/(2\\eta_0)$ when the problem asks for $E_{\\text{rms}}$ introduces an extra $\\sqrt{2}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-072",
      "number": 72,
      "subtopic": "Faraday's Law, Maxwell's Equations & EM Waves",
      "category": "Computation",
      "twistType": "Copper Skin Depth",
      "sourceTag": "EE 01 · Electromagnetism",
      "prcTopic": "A. Electromagnetism",
      "secondaryTags": [
        "skin-effect",
        "waves"
      ],
      "variantGroupId": "vg-emag-wave-12",
      "prompt": "Copper has conductivity $\\sigma = 5.8\\times 10^7\\text{ S/m}$ and $\\mu_r = 1$. Calculate the skin depth $\\delta$ in copper at $f = 1.0\\text{ MHz}$.",
      "choices": [
        "$66.1\\,\\mu\\text{m}$",
        "$132.2\\,\\mu\\text{m}$",
        "$660.9\\,\\mu\\text{m}$",
        "$46.7\\,\\mu\\text{m}$"
      ],
      "answerIndex": 0,
      "solution": "Skin depth in a good conductor is $\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} = \\frac{1}{\\sqrt{\\pi(10^6)(4\\pi\\times 10^{-7})(5.8\\times 10^7)}} = 66.1\\,\\mu\\text{m}$. Inserting an extra $2$ inside the square root gives $46.7\\,\\mu\\text{m}$, omitting a factor of $4$ inside the root doubles it to $132.2\\,\\mu\\text{m}$, and misplacing a power of $100$ gives $660.9\\,\\mu\\text{m}$.",
      "calculatorTip": "At $1\\text{ MHz}$ in copper, $\\delta \\approx 66\\,\\mu\\text{m}$; you can scale any frequency from this anchor using $\\delta \\propto 1/\\sqrt{f}$.",
      "trap": "Putting $\\omega = 2\\pi f$ instead of $\\pi f$ inside $\\sqrt{\\pi f \\mu \\sigma}$ shrinks $\\delta$ by $\\sqrt{2}$.",
      "path": [
        "EE Professional Subjects",
        "Engineering Electromagnetism 1",
        "Faraday's Law, Maxwell's Equations & EM Waves"
      ]
    },
    {
      "id": "w2ee1-073",
      "number": 73,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Concept/Twist",
      "twistType": "Wire Scaling (April 2026 Lead)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wire-resistance",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c1-wire-01",
      "prompt": "A cylindrical copper wire of resistance $R$ is replaced by another copper wire having half the length ($L/2$) and half the diameter ($D/2$). What is the resistance of the new wire?",
      "choices": [
        "$R$",
        "$R/2$",
        "$4R$",
        "$2R$"
      ],
      "answerIndex": 3,
      "solution": "Wire resistance is $R = \\rho L / A \\propto L / D^2$. Halving length multiplies $R$ by $1/2$, while halving diameter reduces cross-sectional area $A = \\frac{\\pi}{4}D^2$ to $1/4$, which multiplies $R$ by $4$. Thus $R' = R\\frac{1/2}{(1/2)^2} = 2R$. Getting $R$ forgets to square the diameter ratio, $R/2$ ignores diameter change, and $4R$ forgets that length also halved.",
      "calculatorTip": "Always write $R'/R = (L'/L)(D/D')^2$ when length and diameter change independently (no stretching).",
      "trap": "Confusing independent wire replacement ($L/2, D/2 \\implies 2R$) with constant-volume wire drawing ($R \\propto L^2 \\propto 1/D^4$).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-074",
      "number": 74,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Concept/Twist",
      "twistType": "Constant-Volume Wire Drawing",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wire-resistance",
        "stretching"
      ],
      "variantGroupId": "vg-c1-wire-02",
      "prompt": "A solid copper rod of resistance $R_0$ is drawn through a die until its length triples ($L' = 3L_0$) with no loss of copper volume. How does its new resistance $R'$ compare to $R_0$?",
      "choices": [
        "$3R_0$",
        "$R_0/3$",
        "$9R_0$",
        "$27R_0$"
      ],
      "answerIndex": 2,
      "solution": "Because copper volume $V = A L$ stays constant during drawing, tripling $L$ forces cross-sectional area $A$ to shrink to $A_0/3$. Since $R = \\rho L/A = \\rho L^2 / V$, resistance scales with $L^2$: $R' = 3^2 R_0 = 9R_0$. Getting $3R_0$ ignores area shrinkage, $27R_0$ cubes the factor, and $R_0/3$ inverts the scaling.",
      "calculatorTip": "For constant-volume stretching/drawing: $R_2/R_1 = (L_2/L_1)^2 = (A_1/A_2)^2 = (D_1/D_2)^4$.",
      "trap": "Applying $R \\propto L$ without accounting for the simultaneous $1/3$ drop in cross-sectional area.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-075",
      "number": 75,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Concept/Twist",
      "twistType": "Joule's Law of Heating (April 2026 Lead)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "joule-law",
        "heating",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c1-wire-03",
      "prompt": "According to Joule's law of electrical heating, for a fixed resistor $R$ carrying steady DC current over a fixed time $t$, the heat energy $H$ produced is directly proportional to which quantity?",
      "choices": [
        "The square of the current ($I^2$)",
        "The square root of the current ($\\sqrt{I}$)",
        "The first power of the current ($I$)",
        "The reciprocal of resistance ($1/R$) at fixed current"
      ],
      "answerIndex": 0,
      "solution": "Joule's law states $H = I^2 R t$, so at fixed $R$ and $t$, heat scales with $I^2$. Doubling current quadruples heat loss (which is why HV transmission lowers $I$ to slash $I^2R$ line losses). Scaling linearly with $I$ confuses heat with charge $Q = It$, and $1/R$ applies only when **voltage** $V$ is fixed ($V^2 t/R$), not when current $I$ is fixed.",
      "calculatorTip": "At fixed $I$: $H = I^2Rt \\propto I^2 R$. At fixed $V$: $H = (V^2/R)t \\propto V^2/R$.",
      "trap": "Using $V^2/R$ intuition when current $I$ is the fixed variable.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-076",
      "number": 76,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Concept/Twist",
      "twistType": "Temperature Coefficient Sign",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "temperature-coefficient",
        "semiconductor"
      ],
      "variantGroupId": "vg-c1-wire-04",
      "prompt": "Pure copper has a positive temperature coefficient of resistance ($\\alpha_{20} \\approx +0.00393\\text{ }^\\circ\\text{C}^{-1}$), whereas a carbon resistor or NTC thermistor has a negative $\\alpha$. Why does copper's resistance rise with temperature while carbon's falls?",
      "choices": [
        "Copper expands in length more than carbon, while carbon shrinks when heated.",
        "Hotter lattice vibrations scatter electrons in copper; heat frees carriers in carbon.",
        "Carbon's resistivity is independent of temperature below $100^\\circ\\text{C}$.",
        "Copper's free electron density drops to zero at $234.5^\\circ\\text{C}$, while carbon's stays constant."
      ],
      "answerIndex": 1,
      "solution": "Metals like copper already have a fixed, huge sea of conduction electrons, so rising temperature increases thermal lattice vibrations (phonon scattering) and raises $\\rho$ ($\\alpha > 0$). In semiconductors/carbon, thermal energy excites exponentially more charge carriers across the band gap, outweighing scattering and lowering $\\rho$ ($\\alpha < 0$).",
      "calculatorTip": "Metals = positive $\\alpha$ (copper $T_0 = 234.5^\\circ\\text{C}$); Carbon/Semiconductors/Electrolytes = negative $\\alpha$.",
      "trap": "Assuming all resistive materials increase in resistance when heated.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-077",
      "number": 77,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Concept/Twist",
      "twistType": "Circular Mil Definition",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "circular-mils",
        "wires"
      ],
      "variantGroupId": "vg-c1-wire-05",
      "prompt": "A round conductor has diameter $d = 0.050\\text{ in}$. Why do North American/PEC wire tables express its area in **circular mils** ($\\text{CM}$) rather than square mils?",
      "choices": [
        "Circular mils automatically include the insulation thickness.",
        "One circular mil equals $\\pi/4$ square inches, eliminating unit prefixes.",
        "Area in CM equals $d_{\\text{mils}}^2$ directly without needing $\\pi/4$.",
        "Circular mils measure circumference rather than cross-sectional area."
      ],
      "answerIndex": 2,
      "solution": "By definition, $1\\text{ CM}$ is the area of a circle of diameter $1\\text{ mil}$ ($0.001\\text{ in}$), which equals $\\frac{\\pi}{4}\\text{ sq mil}$. Therefore, any round wire's area in CM is simply $A_{\\text{CM}} = d_{\\text{mils}}^2 = 50^2 = 2{,}500\\text{ CM}$ without multiplying by $\\pi/4$.",
      "calculatorTip": "Convert diameter in inches to mils ($\\times 1{,}000$), then square it: $A_{\\text{CM}} = d_{\\text{mils}}^2$.",
      "trap": "Multiplying $d_{\\text{mils}}^2$ by $\\pi/4$ gives **square mils**, not circular mils.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-078",
      "number": 78,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Concept/Twist",
      "twistType": "Inferred Zero-Resistance Temperature",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "temperature-coefficient",
        "copper"
      ],
      "variantGroupId": "vg-c1-wire-06",
      "prompt": "In the linear resistance-temperature formula $\\frac{R_2}{R_1} = \\frac{T_0 + T_2}{T_0 + T_1}$ for annealed copper ($T_0 = 234.5^\\circ\\text{C}$), what does $T_0 = 234.5^\\circ\\text{C}$ represent?",
      "choices": [
        "The magnitude of the extrapolated temperature ($-234.5^\\circ\\text{C}$) where copper's linear $R$-vs-$T$ line hits zero",
        "The melting point of annealed copper in degrees Celsius",
        "The exact superconducting transition temperature of copper",
        "The maximum safe operating temperature of PVC-insulated copper wire"
      ],
      "answerIndex": 0,
      "solution": "Extrapolating copper's straight-line $R(T)$ curve downward hits the $R=0$ axis at $-234.5^\\circ\\text{C}$. Using $T_0 = 234.5^\\circ\\text{C}$ gives $\\alpha_T = \\frac{1}{T_0 + T}$ at any reference temperature $T$, bypassing $\\alpha$ conversions. Copper is not a superconductor at $-234.5^\\circ\\text{C}$ and melts at $1{,}085^\\circ\\text{C}$.",
      "calculatorTip": "Use $\\frac{R_2}{R_1} = \\frac{234.5 + T_2}{234.5 + T_1}$ for annealed copper whenever $\\alpha$ is not given at $T_1$.",
      "trap": "Using $\\alpha_{20} = 0.00393$ directly with $(T_2 - T_1)$ when $T_1 \\neq 20^\\circ\\text{C}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-079",
      "number": 79,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Computation",
      "twistType": "Motor Winding Temperature Rise",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "temperature-coefficient",
        "copper"
      ],
      "variantGroupId": "vg-c1-wire-07",
      "prompt": "A copper motor field winding measures $4.00\\,\\Omega$ at $25^\\circ\\text{C}$. After running under load, its resistance rises to $4.80\\,\\Omega$. Using $T_0 = 234.5^\\circ\\text{C}$ for copper, find the hot winding temperature.",
      "choices": [
        "$82.4^\\circ\\text{C}$",
        "$76.9^\\circ\\text{C}$",
        "$50.9^\\circ\\text{C}$",
        "$75.9^\\circ\\text{C}$"
      ],
      "answerIndex": 1,
      "solution": "Using $\\frac{R_2}{R_1} = \\frac{234.5 + T_2}{234.5 + T_1}$: $\\frac{4.80}{4.00} = 1.20 = \\frac{234.5 + T_2}{259.5}$. Thus $234.5 + T_2 = 1.20(259.5) = 311.4 \\implies T_2 = 76.9^\\circ\\text{C}$. Applying $\\alpha_{20} = 0.00393$ from $T_1 = 25^\\circ\\text{C}$ gives $75.9^\\circ\\text{C}$ (slightly off because $\\alpha_{25} \\neq \\alpha_{20}$), using $\\Delta T = 25(1.2)$ gives $30^\\circ\\text{C}$/$55^\\circ\\text{C}$, and multiplying $234.5$ instead of $259.5$ gives $50.9^\\circ\\text{C}$.",
      "calculatorTip": "Check reasonableness: $+20\\%$ resistance in copper always means roughly $+50^\\circ\\text{C}$ temperature rise ($25 + 51.9 = 76.9^\\circ\\text{C}$).",
      "trap": "Using $\\alpha_{20}$ as if it were $\\alpha_{25}$, or adding $20\\%$ directly to $25^\\circ\\text{C}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-080",
      "number": 80,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Computation",
      "twistType": "Circular-Mil Wire Resistance",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "circular-mils",
        "wires"
      ],
      "variantGroupId": "vg-c1-wire-08",
      "prompt": "A $1{,}000\\text{-ft}$ copper conductor ($\\rho = 10.4\\,\\Omega\\cdot\\text{CM/ft}$) has a round diameter of $0.080\\text{ in}$. Calculate its DC resistance.",
      "choices": [
        "$2.069\\,\\Omega$",
        "$0.130\\,\\Omega$",
        "$1.276\\,\\Omega$",
        "$1.625\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Convert diameter to mils: $d = 0.080\\text{ in} = 80\\text{ mils}$, so $A = d^2 = 80^2 = 6{,}400\\text{ CM}$. Then $R = \\rho\\frac{L}{A} = \\frac{10.4(1000)}{6400} = 1.625\\,\\Omega$. Multiplying $A$ by $\\pi/4$ gives $2.069\\,\\Omega$ (mixing square mils with $\\Omega\\cdot\\text{CM/ft}$), forgetting to square $80$ gives $0.130\\,\\Omega$, and multiplying by $\\pi/4$ in the numerator gives $1.276\\,\\Omega$.",
      "calculatorTip": "With $\\rho$ in $\\Omega\\cdot\\text{CM/ft}$, NEVER use $\\pi/4$—just square the diameter in mils.",
      "trap": "Multiplying $d_{\\text{mils}}^2$ by $\\pi/4$ when using $\\rho$ in $\\Omega\\cdot\\text{CM/ft}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-081",
      "number": 81,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Computation",
      "twistType": "Reversed Unknown (Wire Length)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wire-resistance",
        "metric"
      ],
      "variantGroupId": "vg-c1-wire-09",
      "prompt": "How many meters of $1.0\\text{-mm}$ diameter copper wire ($\\rho = 1.72\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$) are needed to wind a resistor of exactly $2.00\\,\\Omega$?",
      "choices": [
        "$365.3\\text{ m}$",
        "$91.3\\text{ m}$",
        "$22.8\\text{ m}$",
        "$182.7\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Cross-sectional area is $A = \\frac{\\pi}{4}d^2 = \\frac{\\pi}{4}(1.0\\times 10^{-3})^2 = 7.854\\times 10^{-7}\\text{ m}^2$. Solving $R = \\rho L/A$ for $L$: $L = \\frac{R A}{\\rho} = \\frac{2.00(7.854\\times 10^{-7})}{1.72\\times 10^{-8}} = 91.3\\text{ m}$. Using radius $1.0\\text{ mm}$ instead of diameter $1.0\\text{ mm}$ quadruples area to $365.3\\text{ m}$, dividing by $4$ gives $22.8\\text{ m}$, and doubling gives $182.7\\text{ m}$.",
      "calculatorTip": "Watch diameter vs radius: $A = \\pi r^2 = \\frac{\\pi}{4}d^2$. Here $d = 1.0\\text{ mm} \\implies r = 0.5\\text{ mm}$.",
      "trap": "Plugging diameter $d = 1.0\\text{ mm}$ into $\\pi r^2$ inflates area and length by $4\\times$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-082",
      "number": 82,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Computation",
      "twistType": "Shifting Temperature Coefficient",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "temperature-coefficient"
      ],
      "variantGroupId": "vg-c1-wire-10",
      "prompt": "A metal alloy has a temperature coefficient of resistance $\\alpha_{20} = 0.00400\\text{ }^\\circ\\text{C}^{-1}$ at $20^\\circ\\text{C}$. What is its temperature coefficient $\\alpha_{50}$ referenced to $50^\\circ\\text{C}$?",
      "choices": [
        "$0.00455\\text{ }^\\circ\\text{C}^{-1}$",
        "$0.00333\\text{ }^\\circ\\text{C}^{-1}$",
        "$0.00357\\text{ }^\\circ\\text{C}^{-1}$",
        "$0.00400\\text{ }^\\circ\\text{C}^{-1}$"
      ],
      "answerIndex": 2,
      "solution": "Use $\\alpha_2 = \\frac{1}{\\frac{1}{\\alpha_1} + (T_2 - T_1)} = \\frac{1}{250 + (50 - 20)} = \\frac{1}{280} = 0.00357\\text{ }^\\circ\\text{C}^{-1}$. Subtracting $(50-20)$ instead of adding gives $0.00455$, assuming $\\alpha$ is constant gives $0.00400$, and adding $50$ instead of $30$ gives $0.00333$.",
      "calculatorTip": "Higher reference temperature $T_2 > T_1$ ALWAYS produces a **smaller** $\\alpha$ because the denominator $R(T)$ is larger.",
      "trap": "Treating $\\alpha$ as constant across different reference temperatures or subtracting $\\Delta T$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-083",
      "number": 83,
      "subtopic": "DC Wires, Resistivity & Temperature Coefficient",
      "category": "Computation",
      "twistType": "Two-Wire Feeder Joule Loss",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "joule-law",
        "feeder"
      ],
      "variantGroupId": "vg-c1-wire-11",
      "prompt": "A $500\\text{-m}$ two-wire DC feeder uses conductors rated at $0.40\\,\\Omega/\\text{km}$ each and delivers $30\\text{ A}$ to a load. Calculate the total $I^2R$ power lost in the feeder.",
      "choices": [
        "$360\\text{ W}$",
        "$12.0\\text{ W}$",
        "$180\\text{ W}$",
        "$720\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "A $500\\text{-m}$ **two-wire** feeder has $500\\text{ m}$ outgoing plus $500\\text{ m}$ return $= 1{,}000\\text{ m} = 1.0\\text{ km}$ of total conductor length. Thus $R_{\\text{loop}} = 1.0\\text{ km} \\times 0.40\\,\\Omega/\\text{km} = 0.40\\,\\Omega$, and $P_{\\text{loss}} = I^2 R_{\\text{loop}} = 30^2(0.40) = 360\\text{ W}$. Using only one conductor ($500\\text{ m}$) halves the loss to $180\\text{ W}$, doubling unnecessarily gives $720\\text{ W}$, and forgetting to square $I$ gives $12.0\\text{ W}$.",
      "calculatorTip": "Always multiply route distance by $2$ for a two-wire DC feeder before computing loop resistance.",
      "trap": "Forgetting the return conductor in a two-wire DC feeder cuts calculated loss and voltage drop in half.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "DC Wires, Resistivity & Temperature Coefficient"
      ]
    },
    {
      "id": "w2ee1-084",
      "number": 84,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Concept/Twist",
      "twistType": "Series vs Parallel Bulb Brightness",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "power",
        "bulbs"
      ],
      "variantGroupId": "vg-c1-ohm-01",
      "prompt": "Two incandescent lamps rated `100 W, 220 V` and `40 W, 220 V` are wired in **series** across a $220\\text{ V}$ supply. Which lamp glows brighter, and why?",
      "choices": [
        "The `100 W` lamp, because a higher wattage rating always draws more power.",
        "Both glow equally because they share the same series current.",
        "The `100 W` lamp, because its lower resistance takes a larger fraction of $220\\text{ V}$.",
        "The `40 W` lamp, because its higher hot resistance takes more $I^2R$ power."
      ],
      "answerIndex": 3,
      "solution": "From $R = V_{\\text{rated}}^2 / P_{\\text{rated}}$, the `40 W` lamp has $2.5\\times$ higher hot resistance ($1{,}210\\,\\Omega$) than the `100 W` lamp ($484\\,\\Omega$). Wired in series, both carry the exact same current $I$, so $P = I^2R$ is $2.5\\times$ larger on the `40 W` lamp. In **parallel**, the `100 W` lamp would glow brighter because $V$ is shared ($P = V^2/R$).",
      "calculatorTip": "Series = same $I \\implies$ higher $R$ (lower W rating) wins. Parallel = same $V \\implies$ lower $R$ (higher W rating) wins.",
      "trap": "Assuming a `100 W` bulb always outshines a `40 W` bulb ignores that its rated power only holds at full $220\\text{ V}$ across it.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-085",
      "number": 85,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Concept/Twist",
      "twistType": "Loaded Voltage Divider Twist",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "voltage-divider",
        "loading"
      ],
      "variantGroupId": "vg-c1-ohm-02",
      "prompt": "An unloaded resistive voltage divider has two equal $10\\text{ k}\\Omega$ resistors across $20\\text{ V}$, giving $V_{\\text{out}} = 10\\text{ V}$. If you connect a $10\\text{ k}\\Omega$ load resistor in parallel with the bottom resistor, what happens to $V_{\\text{out}}$?",
      "choices": [
        "It drops below $10\\text{ V}$ (to $6.67\\text{ V}$) because the load lowers the bottom equivalent resistance.",
        "It drops to $5.0\\text{ V}$ because the load splits the $10\\text{ V}$ output in half.",
        "It rises above $10\\text{ V}$ (to $13.3\\text{ V}$) because total current increased.",
        "It stays at $10\\text{ V}$ because the top resistor was not changed."
      ],
      "answerIndex": 0,
      "solution": "The $10\\text{ k}\\Omega$ load parallels the bottom $10\\text{ k}\\Omega$ resistor, dropping the lower leg to $10\\parallel 10 = 5\\text{ k}\\Omega$. By voltage division, $V_{\\text{out}} = 20\\frac{5}{10+5} = 6.67\\text{ V}$. Assuming $V_{\\text{out}}$ stays $10\\text{ V}$ treats the divider like an ideal voltage source, and $5.0\\text{ V}$ ignores the top $10\\text{ k}\\Omega$ drop.",
      "calculatorTip": "A resistive divider is NOT a stiff voltage source—adding a load $R_L$ lowers the bottom leg to $R_2 \\parallel R_L$ and sags $V_{\\text{out}}$.",
      "trap": "Forgetting to parallel $R_L$ with $R_2$ before applying the voltage-divider ratio.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-086",
      "number": 86,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Concept/Twist",
      "twistType": "Wheatstone Bridge Null Condition",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wheatstone-bridge",
        "null"
      ],
      "variantGroupId": "vg-c1-ohm-03",
      "prompt": "In a DC Wheatstone bridge with arms $R_1, R_2, R_3, R_x$, the galvanometer across the middle reads exactly zero current ($I_g = 0$). If you double the battery voltage from $6\\text{ V}$ to $12\\text{ V}$, what happens to the bridge balance?",
      "choices": [
        "The bridge unbalances because node voltages double.",
        "The bridge stays balanced ($I_g = 0$) because balance depends only on resistance ratios $R_1/R_2 = R_3/R_x$.",
        "Galvanometer current doubles unless $R_x$ is also doubled.",
        "Balance shifts only if the battery has nonzero internal resistance."
      ],
      "answerIndex": 1,
      "solution": "At balance, the two middle nodes are at the exact same potential ($V_A = V_B$), which requires $R_1/R_2 = R_3/R_x$ (or $R_1 R_x = R_2 R_3$). This ratio is completely independent of the excitation voltage and source internal resistance! Raising $V_s$ only increases off-null sensitivity, never shifting the null point.",
      "calculatorTip": "Wheatstone bridge null ($R_1 R_x = R_2 R_3$) is independent of supply voltage, source resistance, and meter resistance.",
      "trap": "Thinking a higher supply voltage or battery internal resistance shifts the Wheatstone null point.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-087",
      "number": 87,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Concept/Twist",
      "twistType": "Current Divider Shortcut",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "current-divider",
        "parallel"
      ],
      "variantGroupId": "vg-c1-ohm-04",
      "prompt": "Total current $I_T$ splits between two parallel branches $R_1 = 2\\,\\Omega$ and $R_2 = 8\\,\\Omega$. Which branch carries $80\\%$ of $I_T$, and why?",
      "choices": [
        "Both carry $50\\%$ because parallel branches share the same voltage.",
        "The $8\\,\\Omega$ branch, because higher resistance takes a larger share of $I_T$.",
        "The $2\\,\\Omega$ branch, because current divider puts the opposite resistor in the numerator ($\\frac{8}{2+8}$).",
        "The $2\\,\\Omega$ branch carries $20\\%$ while the $8\\,\\Omega$ branch carries $80\\%$."
      ],
      "answerIndex": 2,
      "solution": "Parallel branches share the same voltage $V$, so $I \\propto 1/R$ (more current takes the path of **least** resistance). For two resistors, $I_1 = I_T\\frac{R_2}{R_1+R_2} = I_T\\frac{8}{10} = 80\\%$. Putting $R_1$ in the numerator confuses current division with voltage division.",
      "calculatorTip": "Two-branch current divider uses the **other** resistor on top: $I_1 = I_T\\frac{R_2}{R_1+R_2}$.",
      "trap": "Putting $R_1$ in the numerator (like a voltage divider) gives the exact opposite current split.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-088",
      "number": 88,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Concept/Twist",
      "twistType": "Open vs Short Circuit Fault",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "faults",
        "ohms-law"
      ],
      "variantGroupId": "vg-c1-ohm-05",
      "prompt": "In a series string of three resistors powered by a $12\\text{ V}$ battery, Resistor $R_2$ suddenly burns out into an **open circuit**. What voltage appears across the open terminals of $R_2$, and what is the voltage across $R_1$?",
      "choices": [
        "$V_{R2} = 0\\text{ V}$ and $V_{R1} = 12\\text{ V}$",
        "$V_{R2} = 0\\text{ V}$ and $V_{R1} = 0\\text{ V}$",
        "Both $V_{R2}$ and $V_{R1}$ remain at $4\\text{ V}$",
        "$V_{R2} = 12\\text{ V}$ and $V_{R1} = 0\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "An open circuit forces series current $I = 0$ everywhere in the loop. With $I = 0$, intact resistors $R_1$ and $R_3$ have $V = IR = 0\\text{ V}$ across them. By KVL, the entire $12\\text{ V}$ battery voltage appears across the open break at $R_2$.",
      "calculatorTip": "Open circuit in a series loop: $I = 0$, intact $R$ drops $= 0\\text{ V}$, full source voltage appears across the open.",
      "trap": "Assuming an open component has $0\\text{ V}$ across it—an open has $I=0$, NOT $V=0$ (a **short** has $V=0$).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-089",
      "number": 89,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Concept/Twist",
      "twistType": "Power Rating & Parallel Resistors",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "power",
        "resistors"
      ],
      "variantGroupId": "vg-c1-ohm-06",
      "prompt": "A $100\\,\\Omega, 1\\text{ W}$ resistor and a $400\\,\\Omega, 1\\text{ W}$ resistor are connected in **parallel** across a variable DC voltage source. As you slowly raise the voltage, which resistor reaches its $1\\text{ W}$ power limit first?",
      "choices": [
        "The $100\\,\\Omega$ resistor, because $P = V^2/R$ is $4\\times$ higher at equal $V$.",
        "Neither can exceed $0.5\\text{ W}$ because they split the source power.",
        "The $400\\,\\Omega$ resistor, because larger resistance always heats up faster.",
        "Both reach $1\\text{ W}$ at the exact same voltage since both are rated $1\\text{ W}$."
      ],
      "answerIndex": 0,
      "solution": "In parallel, both resistors see the same voltage $V$. Power is $P = V^2/R$, so the $100\\,\\Omega$ resistor hits $1\\text{ W}$ at $V = \\sqrt{100(1)} = 10\\text{ V}$, whereas the $400\\,\\Omega$ resistor can handle up to $V = \\sqrt{400(1)} = 20\\text{ V}$.",
      "calculatorTip": "Max safe voltage in parallel is set by the **smallest** resistor ($V_{\\max} = \\sqrt{P_{\\text{rated}} R}$); max safe current in series is set by the **largest** resistor ($I_{\\max} = \\sqrt{P_{\\text{rated}}/R}$).",
      "trap": "Confusing series current limit (largest $R$ overheats first) with parallel voltage limit (smallest $R$ overheats first).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-090",
      "number": 90,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Computation",
      "twistType": "Voltage Divider Sizing (April 2026 Lead)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "voltage-divider",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c1-ohm-07",
      "prompt": "A two-resistor unloaded voltage divider has a total series resistance of $80.0\\,\\Omega$ and must produce an output voltage equal to $15\\%$ of the input voltage. What two resistor values ($R_{\\text{top}}$ and $R_{\\text{bottom}}$) are required?",
      "choices": [
        "$70.0\\,\\Omega$ and $10.0\\,\\Omega$",
        "$68.0\\,\\Omega$ and $12.0\\,\\Omega$",
        "$65.0\\,\\Omega$ and $15.0\\,\\Omega$",
        "$12.0\\,\\Omega$ and $68.0\\,\\Omega$"
      ],
      "answerIndex": 1,
      "solution": "For $V_{\\text{out}}/V_{\\text{in}} = R_{\\text{bottom}}/(R_{\\text{top}} + R_{\\text{bottom}}) = 0.15$ with total resistance $80.0\\,\\Omega$: $R_{\\text{bottom}} = 0.15(80.0) = 12.0\\,\\Omega$, and $R_{\\text{top}} = 80.0 - 12.0 = 68.0\\,\\Omega$. Taking $15\\,\\Omega$ directly forgets to multiply by $80/100$, and $(12.0, 68.0)$ swaps top and bottom (giving $85\\%$ output instead of $15\\%$).",
      "calculatorTip": "Compute $R_{\\text{bottom}} = (\\text{fraction})\\times R_{\\text{total}}$, then $R_{\\text{top}} = R_{\\text{total}} - R_{\\text{bottom}}$.",
      "trap": "Swapping $R_{\\text{top}}$ and $R_{\\text{bottom}}$ gives $85\\%$ of $V_{\\text{in}}$ instead of $15\\%$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-091",
      "number": 91,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Computation",
      "twistType": "Series-Parallel Branch Voltage (April 2026 Lead)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "series-parallel",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c1-ohm-08",
      "prompt": "A $6.0\\,\\Omega$ resistor and a $3.0\\,\\Omega$ resistor are connected in parallel, and this parallel pair is wired in series with an $8.0\\,\\Omega$ resistor across a $20\\text{ V}$ DC source. Find the voltage across the $6.0\\,\\Omega$ resistor.",
      "choices": [
        "$16.0\\text{ V}$",
        "$2.0\\text{ V}$",
        "$6.0\\text{ V}$",
        "$4.0\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "First combine the parallel pair: $R_p = 6.0\\parallel 3.0 = \\frac{6(3)}{6+3} = 2.0\\,\\Omega$. Total resistance is $R_T = 2.0 + 8.0 = 10.0\\,\\Omega$, so source current is $I = 20/10.0 = 2.0\\text{ A}$. The voltage across the parallel pair (both the $6.0\\,\\Omega$ and $3.0\\,\\Omega$ branches) is $V_p = I R_p = 2.0(2.0) = 4.0\\text{ V}$. Splitting $4.0\\text{ V}$ again or using $16.0\\text{ V}$ (the $8.0\\,\\Omega$ drop) are common slips.",
      "calculatorTip": "Parallel branches always share the exact same voltage—find $V_p = V_s \\frac{R_p}{R_p + R_s}$ in one voltage-divider step.",
      "trap": "Trying to divide $V_p$ between the $6.0\\,\\Omega$ and $3.0\\,\\Omega$ resistors as if they were in series.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-092",
      "number": 92,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Computation",
      "twistType": "Reversed Unknown (Parallel Power)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "parallel",
        "power"
      ],
      "variantGroupId": "vg-c1-ohm-09",
      "prompt": "A $60\\,\\Omega$ heater is connected in parallel with an unknown resistor $R_x$ across a $120\\text{ V}$ DC line. If the total power drawn from the line is $600\\text{ W}$, find $R_x$.",
      "choices": [
        "$36\\,\\Omega$",
        "$24\\,\\Omega$",
        "$40\\,\\Omega$",
        "$120\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "Power in the $60\\,\\Omega$ heater is $P_1 = V^2/R_1 = 120^2/60 = 240\\text{ W}$. Since total parallel power is $600\\text{ W}$, the unknown resistor must dissipate $P_x = 600 - 240 = 360\\text{ W}$. Thus $R_x = V^2/P_x = 120^2/360 = 40\\,\\Omega$. Reporting $24\\,\\Omega$ gives $R_{\\text{eq}}$ instead of $R_x$, and $36\\,\\Omega$ subtracts $60 - 24$ directly.",
      "calculatorTip": "In parallel across a fixed voltage $V$, **powers add directly** ($P_T = P_1 + P_x$), which is faster than solving $R_{\\text{eq}}$.",
      "trap": "Stopping after computing $R_{\\text{eq}} = V^2/P_T = 24\\,\\Omega$ instead of extracting $R_x$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-093",
      "number": 93,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Computation",
      "twistType": "Wheatstone Bridge Unknown",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wheatstone-bridge"
      ],
      "variantGroupId": "vg-c1-ohm-10",
      "prompt": "A Wheatstone bridge is balanced when $R_1 = 120\\,\\Omega$, $R_2 = 300\\,\\Omega$ (adjacent to $R_1$ in the top-bottom ratio arm), and $R_3 = 180\\,\\Omega$ (opposite $R_2$, forming $R_1/R_2 = R_3/R_x$). Calculate $R_x$.",
      "choices": [
        "$450\\,\\Omega$",
        "$200\\,\\Omega$",
        "$600\\,\\Omega$",
        "$72\\,\\Omega$"
      ],
      "answerIndex": 0,
      "solution": "From the balance ratio $\\frac{R_1}{R_2} = \\frac{R_3}{R_x}$, solve $R_x = R_3\\frac{R_2}{R_1} = 180\\left(\\frac{300}{120}\\right) = 450\\,\\Omega$. Inverting the ratio gives $180(120/300) = 72\\,\\Omega$, and pairing $120\\cdot 300 / 180$ gives $200\\,\\Omega$.",
      "calculatorTip": "Cross-multiply opposite arms of the bridge diamond: product of opposite pairs is equal.",
      "trap": "Inverting the ratio $R_2/R_1$ gives $72\\,\\Omega$ instead of $450\\,\\Omega$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-094",
      "number": 94,
      "subtopic": "Ohm's Law, Power & Series-Parallel Dividers",
      "category": "Computation",
      "twistType": "Loaded Battery Terminal Voltage",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "internal-resistance",
        "ohms-law"
      ],
      "variantGroupId": "vg-c1-ohm-11",
      "prompt": "A $12.6\\text{ V}$ battery with internal resistance $r_i = 0.08\\,\\Omega$ supplies a $0.52\\,\\Omega$ starter load. Calculate the terminal voltage $V_t$ under load.",
      "choices": [
        "$10.66\\text{ V}$",
        "$10.92\\text{ V}$",
        "$1.68\\text{ V}$",
        "$12.60\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Total loop resistance is $R_T = r_i + R_L = 0.08 + 0.52 = 0.60\\,\\Omega$, so current is $I = 12.6/0.60 = 21.0\\text{ A}$. Terminal voltage is $V_t = E - I r_i = 12.6 - 21.0(0.08) = 10.92\\text{ V}$ (equivalently $I R_L = 21.0\\times 0.52$). Neglecting $r_i$ gives $12.60\\text{ V}$, dividing by $R_L$ instead of $R_T$ gives $10.66\\text{ V}$, and computing $I r_i$ alone gives the internal drop $1.68\\text{ V}$.",
      "calculatorTip": "Use the voltage divider directly: $V_t = E\\frac{R_L}{r_i + R_L}$.",
      "trap": "Computing $I = E/R_L$ instead of $E/(r_i + R_L)$ overestimates current and internal drop.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Ohm's Law, Power & Series-Parallel Dividers"
      ]
    },
    {
      "id": "w2ee1-095",
      "number": 95,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "KCL & KVL Conservation Foundations",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "kcl",
        "kvl"
      ],
      "variantGroupId": "vg-c1-nm-01",
      "prompt": "Kirchhoff's Current Law (KCL) and Kirchhoff's Voltage Law (KVL) are direct circuit consequences of which two fundamental laws of physics?",
      "choices": [
        "Both KCL and KVL from Ohm's law in linear resistors",
        "KCL from Faraday's law; KVL from Ampere's law",
        "KCL from conservation of energy; KVL from conservation of charge",
        "KCL from charge conservation; KVL from energy conservation"
      ],
      "answerIndex": 3,
      "solution": "In a lumped-element node, charge cannot pile up, so $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ (conservation of charge). Around any closed loop in a conservative field ($\\oint \\mathbf{E}\\cdot d\\mathbf{l} = 0$), work per unit charge sums to zero, so $\\sum V = 0$ (conservation of energy). Note that KCL and KVL hold even for **nonlinear** elements—they do not depend on Ohm's law.",
      "calculatorTip": "Mnemonic: **C**urrent = **C**harge; **V**oltage = energy per unit charge (conservative field).",
      "trap": "Thinking KCL/KVL fail in nonlinear diode circuits—only superposition/Thevenin require linearity; KCL/KVL always hold for lumped circuits.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-096",
      "number": 96,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "Method Selection (Nodal vs Mesh)",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "nodal",
        "mesh",
        "method-selection"
      ],
      "variantGroupId": "vg-c1-nm-02",
      "prompt": "A planar DC network has $6$ meshes, $4$ nodes (including the reference node), and three current sources. Which systematic method requires the fewest simultaneous equations?",
      "choices": [
        "Mesh analysis ($6$ mesh-current equations)",
        "Y–$\\Delta$ reduction followed by $6$ KVL loops",
        "Nodal analysis ($3$ equations since $N - 1 = 3$)",
        "Superposition solved separately for each of the $6$ meshes"
      ],
      "answerIndex": 2,
      "solution": "Nodal analysis needs $N - 1 = 4 - 1 = 3$ equations (and current sources plug straight into KCL without supernodes!). Mesh analysis would need $6$ equations (and current sources create supermeshes). Always compare $(N-1)$ vs number of meshes $M$ and check source types before starting.",
      "calculatorTip": "Pick **Nodal** when $(N-1) < M$ or when current sources dominate; pick **Mesh** when $M < (N-1)$ or when voltage sources dominate.",
      "trap": "Blindly starting mesh analysis on a high-mesh, few-node circuit doubles the algebra.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-097",
      "number": 97,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "Supernode Rule",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "nodal",
        "supernode"
      ],
      "variantGroupId": "vg-c1-nm-03",
      "prompt": "When performing nodal analysis, an ideal $12\\text{ V}$ voltage source is connected between two **non-reference** nodes $V_1$ and $V_2$. How do you handle this branch?",
      "choices": [
        "Convert the $12\\text{ V}$ source to a $12\\text{ A}$ current source in parallel with $1\\,\\Omega$.",
        "Ignore the $12\\text{ V}$ source current and set $V_1 + V_2 = 12\\text{ V}$.",
        "Form a supernode enclosing $V_1, V_2$ for KCL plus $V_1 - V_2 = 12\\text{ V}$.",
        "Replace the $12\\text{ V}$ source with a short circuit and solve KCL at $V_1$ and $V_2$ separately."
      ],
      "answerIndex": 2,
      "solution": "An ideal voltage source between two non-reference nodes has unknown current, so you cannot write individual KCL equations at $V_1$ and $V_2$. Grouping them into a **supernode** eliminates the unknown source current from the combined KCL equation, while the source itself supplies the second equation $V_+ - V_- = 12\\text{ V}$.",
      "calculatorTip": "Every voltage source between two non-reference nodes gives two things: (1) one combined KCL supernode equation, and (2) one voltage-difference equation.",
      "trap": "Trying to write KCL at $V_1$ alone without a variable for the ideal voltage source's current.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-098",
      "number": 98,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "Supermesh Rule",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "mesh",
        "supermesh"
      ],
      "variantGroupId": "vg-c1-nm-04",
      "prompt": "In mesh analysis, a $5\\text{ A}$ independent current source lies on the shared boundary between Mesh 1 and Mesh 2 (with $i_1$ and $i_2$ both clockwise, and the $5\\text{ A}$ arrow pointing in the same direction as $i_2$). What two equations replace the individual mesh KVL equations?",
      "choices": [
        "One outer supermesh KVL plus the constraint $i_2 - i_1 = 5\\text{ A}$.",
        "Two separate KVL equations assuming $0\\text{ V}$ across the $5\\text{ A}$ current source.",
        "One combined KVL around the supermesh, plus $i_1 + i_2 = 5\\text{ A}$.",
        "Set $i_1 = 5\\text{ A}$ and $i_2 = 5\\text{ A}$ directly."
      ],
      "answerIndex": 0,
      "solution": "An ideal current source has an unknown voltage across it, so you combine Mesh 1 and Mesh 2 into a **supermesh** (bypassing the current source branch) for one KVL equation, and use the current source branch for the constraint: $i_2$ aligns with the $5\\text{ A}$ arrow while $i_1$ opposes it, giving $i_2 - i_1 = 5\\text{ A}$.",
      "calculatorTip": "Check arrow alignment in the shared branch: $(\\text{aligned mesh}) - (\\text{opposing mesh}) = I_{\\text{source}}$.",
      "trap": "Assuming an ideal current source has $0\\text{ V}$ across it or getting the sign of $i_2 - i_1$ backwards.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-099",
      "number": 99,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "Planar vs Non-Planar Mesh Limit",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "mesh",
        "topology"
      ],
      "variantGroupId": "vg-c1-nm-05",
      "prompt": "Which circuit analysis method is strictly limited to **planar** circuits (circuits that can be drawn on a flat sheet with no crossing wires)?",
      "choices": [
        "Nodal analysis",
        "Mesh analysis",
        "Superposition",
        "Kirchhoff's Current Law (KCL)"
      ],
      "answerIndex": 1,
      "solution": "Mesh analysis defines meshes as 'window panes' of a flat drawing, so it only applies to planar circuits (for non-planar 3D circuits like a cube, you must use general loop currents or nodal analysis). Nodal analysis, KCL, and superposition work on any circuit topology, planar or non-planar.",
      "calculatorTip": "Nodal analysis works on ALL circuits (2D or 3D); standard Mesh analysis requires a planar layout.",
      "trap": "Thinking nodal analysis also fails on non-planar circuits.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-100",
      "number": 100,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "Ideal Meter Insertion Error",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "meters",
        "kcl",
        "kvl"
      ],
      "variantGroupId": "vg-c1-nm-06",
      "prompt": "An ideal ammeter and an ideal voltmeter are used to measure current through and voltage across a resistor $R$. What are their ideal internal resistances, and what happens if they are accidentally swapped?",
      "choices": [
        "Ideal ammeter $= \\infty\\,\\Omega$, ideal voltmeter $= 0\\,\\Omega$; swapping opens the circuit.",
        "Ideal ammeter $= 1\\,\\Omega$, ideal voltmeter $= 1\\text{ k}\\Omega$; swapping only halves the reading.",
        "Both should equal $R$ for maximum power transfer during measurement.",
        "Ideal ammeter $= 0\\,\\Omega$ (in series), ideal voltmeter $= \\infty\\,\\Omega$ (in parallel); swapping shorts the supply through the ammeter."
      ],
      "answerIndex": 3,
      "solution": "An ammeter goes in **series** and must drop zero voltage ($R_A \\to 0\\,\\Omega$); a voltmeter goes in **parallel** and must draw zero current ($R_V \\to \\infty\\,\\Omega$). Connecting a near-zero-ohm ammeter in parallel across a voltage source creates a dangerous short circuit!",
      "calculatorTip": "Ammeter = Series = $0\\,\\Omega$ ideal. Voltmeter = Parallel = $\\infty\\,\\Omega$ ideal.",
      "trap": "Placing an ammeter in parallel with a load or source blows the meter fuse (or worse).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-101",
      "number": 101,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Concept/Twist",
      "twistType": "Dependent Source in Nodal/Mesh",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "dependent-source",
        "nodal"
      ],
      "variantGroupId": "vg-c1-nm-07",
      "prompt": "When a circuit contains a dependent source such as $4v_x$ or $2i_x$, what extra step is required when writing nodal or mesh equations?",
      "choices": [
        "Ignore the dependent source until after finding all passive node voltages.",
        "Treat the dependent source as an independent constant equal to $1\\text{ V}$ or $1\\text{ A}$.",
        "Deactivate the dependent source by shorting voltage sources and opening current sources.",
        "Express $v_x$ or $i_x$ in terms of the chosen node voltages or mesh currents."
      ],
      "answerIndex": 3,
      "solution": "You CANNOT deactivate a dependent source during nodal/mesh analysis—it responds to the circuit's own variables. Write the standard nodal/mesh equations treating it like a source, then add one constraint equation expressing $v_x$ or $i_x$ in terms of the node voltages or mesh currents.",
      "calculatorTip": "Always substitute the controlling variable ($v_x, i_x$) into the node/mesh matrix before solving.",
      "trap": "Zeroing out a dependent source as if it were an independent source.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-102",
      "number": 102,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Computation",
      "twistType": "DC Feeder Voltage Drop (April 2026 Lead)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "kcl",
        "feeder",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c1-nm-08",
      "prompt": "A $2{,}400\\text{ V}$ DC feeder has a total loop resistance of $0.08\\,\\Omega/\\text{km}$ and serves three loads along its length: $40\\text{ A}$ at $3\\text{ km}$, $30\\text{ A}$ at $5\\text{ km}$, and $20\\text{ A}$ at $8\\text{ km}$ from the source. Find the voltage at the $5\\text{ km}$ load.",
      "choices": [
        "$2370.4\\text{ V}$",
        "$2,364.0\\text{ V}$",
        "$2,378.4\\text{ V}$",
        "$2,350.4\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "By KCL, Segment 1 ($0\\to 3\\text{ km}$, $\\Delta L = 3\\text{ km}$) carries all three loads: $I_1 = 40+30+20 = 90\\text{ A}$, dropping $\\Delta V_1 = 90(3\\times 0.08) = 21.6\\text{ V}$ (so Load 1 gets $2{,}378.4\\text{ V}$). Segment 2 ($3\\to 5\\text{ km}$, $\\Delta L = 2\\text{ km}$) carries $I_2 = 30+20 = 50\\text{ A}$, dropping $\\Delta V_2 = 50(2\\times 0.08) = 8.0\\text{ V}$. Thus $V_B = 2400 - 21.6 - 8.0 = 2370.4\\text{ V}$. Using $5\\text{ km}$ instead of $\\Delta L = 2\\text{ km}$ for Segment 2 gives $2{,}350.4\\text{ V}$, and stopping at Load 1 gives $2{,}378.4\\text{ V}$.",
      "calculatorTip": "Draw the feeder segments with **incremental** lengths ($3\\text{ km}, 2\\text{ km}, 3\\text{ km}$) and cumulative currents ($90\\text{ A}, 50\\text{ A}, 20\\text{ A}$).",
      "trap": "Multiplying Segment 2 current by total distance $5\\text{ km}$ instead of incremental distance $5 - 3 = 2\\text{ km}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-103",
      "number": 103,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Computation",
      "twistType": "Two-Node KCL Solution",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "nodal",
        "kcl"
      ],
      "variantGroupId": "vg-c1-nm-09",
      "prompt": "In a two-node circuit (reference node at $0\\text{ V}$): Node $1$ connects to a $+24\\text{ V}$ source through $2\\,\\Omega$, to ground through $2\\,\\Omega$, and to Node $2$ through $2\\,\\Omega$. Node $2$ connects to ground through $2\\,\\Omega$ and receives $11\\text{ A}$ from an independent current source. Find $V_1$ and $V_2$.",
      "choices": [
        "$V_1 = 18\\text{ V},\\; V_2 = 14\\text{ V}$",
        "$V_1 = 14\\text{ V},\\; V_2 = 18\\text{ V}$",
        "$V_1 = 10\\text{ V},\\; V_2 = 16\\text{ V}$",
        "$V_1 = 12\\text{ V},\\; V_2 = 12\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Write KCL at Node $1$: $\\frac{V_1-24}{2} + \\frac{V_1}{2} + \\frac{V_1-V_2}{2} = 0 \\implies 3V_1 - V_2 = 24$. Write KCL at Node $2$: $\\frac{V_2-V_1}{2} + \\frac{V_2}{2} = 11 \\implies -V_1 + 2V_2 = 22$. Solving gives $5V_1 = 70 \\implies V_1 = 14\\text{ V}$ and $V_2 = 3(14)-24 = 18\\text{ V}$. Plugging $(14,18)$ back into KCL confirms $-5+7-2=0$ and $2+9=11$.",
      "calculatorTip": "Multiply each KCL equation by the LCM of its denominators immediately to clear fractions before solving.",
      "trap": "Sign error on the shared branch $(V_1 - V_2)/2$ vs $(V_2 - V_1)/2$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-104",
      "number": 104,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Computation",
      "twistType": "Two-Mesh KVL Current",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "mesh",
        "kvl"
      ],
      "variantGroupId": "vg-c1-nm-10",
      "prompt": "A two-mesh circuit has Mesh $1$ ($24\\text{ V}$ source driving clockwise $i_1$ through $3\\,\\Omega$ and shared $6\\,\\Omega$) and Mesh $2$ (clockwise $i_2$ through shared $6\\,\\Omega$, $4\\,\\Omega$, and a $4\\text{ V}$ source opposing $i_2$). Find the current $i_{\\text{shared}} = i_1 - i_2$ downward through the $6\\,\\Omega$ resistor.",
      "choices": [
        "$6.0\\text{ A}$",
        "$4.0\\text{ A}$",
        "$2.0\\text{ A}$",
        "$3.2\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "Mesh $1$ KVL: $(3+6)i_1 - 6i_2 = 24 \\implies 9i_1 - 6i_2 = 24$. Mesh $2$ KVL: $-6i_1 + (6+4)i_2 = -4 \\implies -6i_1 + 10i_2 = -4$. Solving gives $i_1 = 4.0\\text{ A}$ and $i_2 = 2.0\\text{ A}$. Therefore, downward current in the shared $6\\,\\Omega$ branch is $i_1 - i_2 = 4.0 - 2.0 = 2.0\\text{ A}$. Reporting $i_1$ alone gives $4.0\\text{ A}$, and adding $i_1+i_2$ gives $6.0\\text{ A}$.",
      "calculatorTip": "In standard clockwise meshes, the self-resistance is positive ($R_{11}$) and the mutual resistance is negative ($-R_{12}$).",
      "trap": "Setting the opposing $4\\text{ V}$ source as $+4$ instead of $-4$ on the RHS of Mesh $2$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-105",
      "number": 105,
      "subtopic": "Kirchhoff's Laws, Nodal & Mesh Analysis",
      "category": "Computation",
      "twistType": "Circuit with Dependent Source",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "dependent-source",
        "nodal"
      ],
      "variantGroupId": "vg-c1-nm-11",
      "prompt": "At a single non-reference node of voltage $V_x$, a $14\\text{ A}$ independent current source enters the node, a $5.0\\,\\Omega$ resistor connects to ground, and a voltage-controlled current source of value $0.50 V_x$ (in amperes, with $V_x$ in volts) **leaves** the node. Find $V_x$.",
      "choices": [
        "$70.0\\text{ V}$",
        "$28.0\\text{ V}$",
        "$20.0\\text{ V}$",
        "$10.0\\text{ V}$"
      ],
      "answerIndex": 2,
      "solution": "Apply KCL at the node (sum leaving $=$ sum entering): $\\frac{V_x}{5.0} + 0.50 V_x = 14 \\implies (0.20 + 0.50)V_x = 14 \\implies 0.70 V_x = 14 \\implies V_x = 20.0\\text{ V}$. Ignoring the dependent source gives $14(5) = 70.0\\text{ V}$, flipping its sign to leaving-vs-entering gives $0.20 - 0.50 = -0.30$ (unphysical), and misadding $0.2+0.5$ as $1.4$ gives $10.0\\text{ V}$.",
      "calculatorTip": "Keep dependent sources on the **variable** side of KCL—never treat them as constants or delete them.",
      "trap": "Dropping the dependent source $0.50V_x$ gives $70.0\\text{ V}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Kirchhoff's Laws, Nodal & Mesh Analysis"
      ]
    },
    {
      "id": "w2ee1-106",
      "number": 106,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Balanced Y-Delta Shortcut",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "balanced"
      ],
      "variantGroupId": "vg-c1-yd-01",
      "prompt": "Three identical $30\\,\\Omega$ resistors are connected in Delta ($\\Delta$). If you convert this balanced network to an equivalent Wye ($Y$), what is each Wye branch resistance $R_Y$?",
      "choices": [
        "$30\\,\\Omega$ ($R_Y = R_\\Delta$)",
        "$10\\,\\Omega$ ($R_Y = R_\\Delta / 3$)",
        "$90\\,\\Omega$ ($R_Y = 3 R_\\Delta$)",
        "$15\\,\\Omega$ ($R_Y = R_\\Delta / 2$)"
      ],
      "answerIndex": 1,
      "solution": "For balanced networks, $R_Y = R_\\Delta / 3 = 30/3 = 10\\,\\Omega$ (and inversely $R_\\Delta = 3R_Y$). Intuitively, between any two terminals in a Wye you pass through $2R_Y$ in series, whereas in a Delta you have $R_\\Delta \\parallel 2R_\\Delta = \\frac{2}{3}R_\\Delta$; equating $2R_Y = \\frac{2}{3}R_\\Delta$ yields $R_Y = R_\\Delta/3$. Multiplying by $3$ reverses the direction ($Y\\to\\Delta$).",
      "calculatorTip": "Mnemonic: **Y** looks smaller/thinner ($R_Y = R_\\Delta/3$); **$\\Delta$** is bigger ($R_\\Delta = 3R_Y$).",
      "trap": "Multiplying by $3$ instead of dividing by $3$ when converting $\\Delta \\to Y$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-107",
      "number": 107,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Unbalanced Delta-to-Wye Rule",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "unbalanced"
      ],
      "variantGroupId": "vg-c1-yd-02",
      "prompt": "When converting an unbalanced Delta ($R_a, R_b, R_c$) into an equivalent Wye ($R_1, R_2, R_3$), how is each Wye resistor $R_k$ computed?",
      "choices": [
        "Product of all three Delta resistors divided by the opposite Delta resistor",
        "Sum of the two adjacent Delta resistors divided by $3$",
        "Sum of pairwise products $(R_a R_b + R_b R_c + R_c R_a)$ divided by the opposite Delta resistor",
        "Product of the two adjacent Delta resistors divided by the sum $(R_a + R_b + R_c)$"
      ],
      "answerIndex": 3,
      "solution": "For $\\Delta \\to Y$, each Wye leg equals the **product of the two adjacent Delta branches** touching that node, divided by the **sum of all three Delta branches**: $R_1 = \\frac{R_b R_c}{R_a+R_b+R_c}$. The sum of pairwise products divided by the opposite resistor is the inverse $Y \\to \\Delta$ formula.",
      "calculatorTip": "$\\Delta\\to Y$: (product of adjacent) / (sum of all 3). $Y\\to\\Delta$: (sum of pairwise products) / (opposite).",
      "trap": "Using the opposite Delta resistor in the numerator instead of the two adjacent ones.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-108",
      "number": 108,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Equipotential Bridge Symmetry",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "symmetry",
        "bridge"
      ],
      "variantGroupId": "vg-c1-yd-03",
      "prompt": "In a balanced bridge network where $R_1/R_2 = R_3/R_4$, a $50\\,\\Omega$ resistor $R_5$ bridges the two middle nodes. Why can you simply **remove** $R_5$ (or replace it with a short) when finding total input resistance?",
      "choices": [
        "The two middle nodes sit at equal potential, so zero current flows in $R_5$.",
        "$R_5$ is in parallel with the source, so it does not affect series current.",
        "Removing $R_5$ always halves the equivalent resistance regardless of balance.",
        "The $50\\,\\Omega$ bridge resistor absorbs all source current and isolates the right half."
      ],
      "answerIndex": 0,
      "solution": "By symmetry/balance ($R_1 R_4 = R_2 R_3$), the middle nodes sit at identical voltage ($\\Delta V = 0$), so $I_5 = 0$. A branch carrying zero current can be opened (removed) or shorted without changing any node voltage or total input resistance—skipping a messy $\\Delta\\to Y$ conversion!",
      "calculatorTip": "Always check $R_1 R_4 = R_2 R_3$ on a bridge BEFORE doing $\\Delta\\to Y$; if balanced, delete the middle resistor!",
      "trap": "Doing a full $\\Delta\\to Y$ conversion on a balanced bridge wastes 3 minutes of exam time.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-109",
      "number": 109,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Reversed Unknown (Y to Delta)",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "reversed"
      ],
      "variantGroupId": "vg-c1-yd-04",
      "prompt": "A balanced Wye bank of three $15\\,\\Omega$ resistors is to be replaced by an equivalent Delta bank using three identical resistors $R_\\Delta$. What value must each $R_\\Delta$ have?",
      "choices": [
        "$5\\,\\Omega$",
        "$30\\,\\Omega$",
        "$45\\,\\Omega$",
        "$15\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "Converting $Y \\to \\Delta$ multiplies balanced resistance by $3$: $R_\\Delta = 3 R_Y = 3(15) = 45\\,\\Omega$. Dividing by $3$ gives $5\\,\\Omega$ (going the wrong way $\\Delta\\to Y$), $30\\,\\Omega$ doubles instead of tripling, and $15\\,\\Omega$ assumes no factor change.",
      "calculatorTip": "Verify terminal-to-terminal resistance: in Y it is $2(15)=30\\,\\Omega$; in $\\Delta$ it is $45\\parallel 90 = 30\\,\\Omega$. Match!",
      "trap": "Dividing by $3$ instead of multiplying by $3$ when going from Y to $\\Delta$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-110",
      "number": 110,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Folding Symmetry in Symmetric Grid",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "symmetry",
        "equipotential"
      ],
      "variantGroupId": "vg-c1-yd-05",
      "prompt": "A symmetric resistor diamond has two identical upper paths and two identical lower paths between input $A$ and output $B$. When folding the bottom half onto the top half along the line of symmetry, how do overlapping resistors combine?",
      "choices": [
        "Overlapping resistors $R$ lie in parallel, giving $R/2$.",
        "Overlapping identical resistors $R$ lie in series, becoming $2R$.",
        "Folding symmetry only applies to capacitors, never resistors.",
        "Overlapping resistors cancel each other to $0\\,\\Omega$."
      ],
      "answerIndex": 0,
      "solution": "Points mirrored across the horizontal $A$–$B$ axis are at equal potential. Connecting equipotential nodes places each mirrored resistor pair in **parallel**, reducing $R \\parallel R = R/2$ and cutting the network in half.",
      "calculatorTip": "Folding symmetry (mirror axis along $A$–$B$): mirrored nodes are equipotential $\\implies$ mirrored resistors parallel to $R/2$.",
      "trap": "Adding mirrored resistors in series ($2R$) instead of parallel ($R/2$) when folding.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-111",
      "number": 111,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Resistor Cube Diagonal Symmetry",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "symmetry",
        "cube"
      ],
      "variantGroupId": "vg-c1-yd-06",
      "prompt": "Twelve identical $12\\,\\Omega$ resistors form the edges of a 3D cube. What is the fastest way to find the equivalent resistance between two **body-diagonal** opposite corners?",
      "choices": [
        "Multiply $12\\,\\Omega$ by $3$ edges in series to get $36\\,\\Omega$.",
        "Group the three equipotential corners 1 step from A and three 1 step from B, giving $R/3 + R/6 + R/3 = \\frac{5}{6}R = 10\\,\\Omega$.",
        "Apply planar mesh analysis to all $6$ faces of the cube.",
        "Treat the cube as two $6\\,\\Omega$ Delta banks in series."
      ],
      "answerIndex": 1,
      "solution": "By 3-fold symmetry around the body diagonal, the $3$ edges leaving corner $A$ carry $I/3$ each ($R/3$), then split into $6$ middle edges carrying $I/6$ each ($R/6$), and recombine into $3$ edges entering corner $B$ ($R/3$). Total $R_{AB} = \\frac{1}{3}R + \\frac{1}{6}R + \\frac{1}{3}R = \\frac{5}{6}R = 10\\,\\Omega$.",
      "calculatorTip": "Classic cube results for edge $R$: body-diagonal $= \\frac{5}{6}R$; face-diagonal $= \\frac{3}{4}R$; adjacent edge $= \\frac{7}{12}R$.",
      "trap": "Trying to write 6 face meshes on a non-planar 3D cube.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-112",
      "number": 112,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Concept/Twist",
      "twistType": "Delta-to-Wye Power Equivalence",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "power"
      ],
      "variantGroupId": "vg-c1-yd-07",
      "prompt": "When an unbalanced Delta resistor network is replaced by its exact Wye equivalent between terminals $A, B, C$, which statement is true about total power dissipated?",
      "choices": [
        "Individual resistor powers match one-to-one between Wye and Delta branches.",
        "The Wye network always dissipates $1/3$ as much power as the Delta.",
        "Power equivalence holds only for balanced loads.",
        "Total power dissipated inside the equivalent Wye equals total power dissipated in the original Delta."
      ],
      "answerIndex": 3,
      "solution": "Because terminal voltages and terminal currents at $A, B, C$ are identical for both networks, total power entering the 3-terminal black box is identical in both! However, individual internal resistor powers do NOT match one-to-one.",
      "calculatorTip": "Terminal equivalence ($Y \\leftrightarrow \\Delta$) preserves **all** terminal voltages, terminal currents, and **total** power.",
      "trap": "Assuming each Wye resistor dissipates the same power as a single Delta resistor.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-113",
      "number": 113,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Computation",
      "twistType": "Unbalanced Delta-to-Wye Conversion",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "unbalanced"
      ],
      "variantGroupId": "vg-c1-yd-08",
      "prompt": "An unbalanced Delta network has branches $R_a = 20\\,\\Omega$ (between $B$–$C$), $R_b = 30\\,\\Omega$ (between $A$–$C$), and $R_c = 50\\,\\Omega$ (between $A$–$B$). Find the equivalent Wye resistor $R_1$ connected to terminal $A$.",
      "choices": [
        "$15.0\\,\\Omega$",
        "$6.0\\,\\Omega$",
        "$75.0\\,\\Omega$",
        "$10.0\\,\\Omega$"
      ],
      "answerIndex": 0,
      "solution": "The two Delta branches adjacent to terminal $A$ are $R_b = 30\\,\\Omega$ and $R_c = 50\\,\\Omega$, and the sum is $20 + 30 + 50 = 100\\,\\Omega$. Thus $R_1 = \\frac{R_b R_c}{R_a + R_b + R_c} = \\frac{30(50)}{100} = 15.0\\,\\Omega$. Computing $R_a R_c/100 = 10.0\\,\\Omega$ gives $R_2$ (at $B$), $R_a R_b/100 = 6.0\\,\\Omega$ gives $R_3$ (at $C$), and $75.0\\,\\Omega$ divides by $R_a$ instead of the sum.",
      "calculatorTip": "Draw the Wye inside the Delta: the two Delta sides touching corner $A$ form the numerator of $R_A$.",
      "trap": "Putting the opposite side $R_a$ in the numerator instead of the two adjacent sides.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-114",
      "number": 114,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Computation",
      "twistType": "Unbalanced Wye-to-Delta Conversion",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "unbalanced"
      ],
      "variantGroupId": "vg-c1-yd-09",
      "prompt": "An unbalanced Wye network has $R_1 = 10\\,\\Omega$, $R_2 = 20\\,\\Omega$, and $R_3 = 30\\,\\Omega$. Calculate the equivalent Delta resistor $R_a$ located **opposite** to $R_1$.",
      "choices": [
        "$55\\,\\Omega$",
        "$110\\,\\Omega$",
        "$36.7\\,\\Omega$",
        "$18.3\\,\\Omega$"
      ],
      "answerIndex": 1,
      "solution": "Sum of pairwise products is $P = R_1 R_2 + R_2 R_3 + R_3 R_1 = 10(20) + 20(30) + 30(10) = 200 + 600 + 300 = 1{,}100\\,\\Omega^2$. Dividing by the **opposite** Wye branch $R_1 = 10\\,\\Omega$ gives $R_a = \\frac{1100}{10} = 110\\,\\Omega$. Dividing by $R_2 = 20\\,\\Omega$ gives $55\\,\\Omega$ ($R_b$), dividing by $R_3 = 30\\,\\Omega$ gives $36.7\\,\\Omega$ ($R_c$), and dividing by $R_1+R_2+R_3 = 60$ gives $18.3\\,\\Omega$.",
      "calculatorTip": "For $Y\\to\\Delta$, compute the common numerator $P = R_1 R_2 + R_2 R_3 + R_3 R_1$ once, then divide by the opposite leg.",
      "trap": "Dividing $P$ by an adjacent leg instead of the opposite leg, or dividing by $R_1+R_2+R_3$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-115",
      "number": 115,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Computation",
      "twistType": "Unbalanced Bridge Resistance",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "wye-delta",
        "bridge"
      ],
      "variantGroupId": "vg-c1-yd-10",
      "prompt": "An unbalanced bridge between terminals $A$ and $B$ has $R_{AC} = 10\\,\\Omega$, $R_{AD} = 10\\,\\Omega$, $R_{CD} = 5\\,\\Omega$, $R_{CB} = 13\\,\\Omega$, and $R_{DB} = 28\\,\\Omega$. Calculate the equivalent resistance $R_{AB}$.",
      "choices": [
        "$13.4\\,\\Omega$",
        "$10.0\\,\\Omega$",
        "$15.0\\,\\Omega$",
        "$14.0\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Convert the left Delta ($A$-$C$-$D$: $10, 10, 5\\,\\Omega$, sum $= 25\\,\\Omega$) into a Wye: $R_A = \\frac{10(10)}{25} = 4.0\\,\\Omega$, $R_C = \\frac{10(5)}{25} = 2.0\\,\\Omega$, and $R_D = 2.0\\,\\Omega$. Adding the right arms gives $(2+13) = 15\\,\\Omega$ in parallel with $(2+28) = 30\\,\\Omega$, which equals $15\\parallel 30 = 10.0\\,\\Omega$. Thus $R_{AB} = 4.0 + 10.0 = 14.0\\,\\Omega$. Removing $R_{CD}$ falsely assumes balance and gives $(10+13)\\parallel(10+28) = 14.3\\,\\Omega$, while forgetting $R_A = 4.0\\,\\Omega$ gives $10.0\\,\\Omega$.",
      "calculatorTip": "Verify first that $10(28) \\neq 10(13)$ (unbalanced), so you MUST convert one Delta ($A$-$C$-$D$ or $B$-$C$-$D$) to Wye.",
      "trap": "Treating an unbalanced bridge as balanced by deleting the middle $5\\,\\Omega$ resistor.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-116",
      "number": 116,
      "subtopic": "Wye–Delta Transformations & Symmetry",
      "category": "Computation",
      "twistType": "Balanced Bridge Shortcut",
      "sourceTag": "EE 02 · DC Circuits",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "symmetry",
        "bridge"
      ],
      "variantGroupId": "vg-c1-yd-11",
      "prompt": "A bridge network between $A$ and $B$ has $R_{AC} = 6\\,\\Omega$, $R_{AD} = 12\\,\\Omega$, $R_{CB} = 9\\,\\Omega$, $R_{DB} = 18\\,\\Omega$, and a $100\\,\\Omega$ resistor $R_{CD}$ across the middle. Find $R_{AB}$.",
      "choices": [
        "$20.0\\,\\Omega$",
        "$12.5\\,\\Omega$",
        "$10.0\\,\\Omega$",
        "$15.0\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "Check the bridge balance ratio: $R_{AC} R_{DB} = 6(18) = 108$ and $R_{AD} R_{CB} = 12(9) = 108$. Because it is balanced, zero current flows in the $100\\,\\Omega$ middle branch and it can be removed! Thus $R_{AB} = (6 + 9)\\parallel(12 + 18) = 15\\parallel 30 = 10.0\\,\\Omega$.",
      "calculatorTip": "Check $R_{AC}R_{DB} = R_{AD}R_{CB}$ in 3 seconds before touching any $\\Delta\\to Y$ formulas.",
      "trap": "Trying to do $\\Delta\\to Y$ algebra when the bridge is already balanced wastes time and invites arithmetic errors.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Wye–Delta Transformations & Symmetry"
      ]
    },
    {
      "id": "w2ee1-117",
      "number": 117,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Deactivating Independent Sources",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "superposition",
        "sources"
      ],
      "variantGroupId": "vg-c1-sup-01",
      "prompt": "When applying the superposition theorem to find the contribution of one source in a linear DC circuit, how must the other **independent** voltage and current sources be deactivated?",
      "choices": [
        "Replace independent voltage sources with short circuits ($0\\text{ V}$) and independent current sources with open circuits ($0\\text{ A}$).",
        "Replace both voltage and current sources with short circuits.",
        "Replace independent voltage sources with open circuits and independent current sources with short circuits.",
        "Deactivate dependent sources as well, leaving only passive resistors."
      ],
      "answerIndex": 0,
      "solution": "Setting an independent voltage source to $0\\text{ V}$ forces zero potential difference across its terminals (a **short circuit**). Setting an independent current source to $0\\text{ A}$ forces zero current through its branch (an **open circuit**). Dependent sources must ALWAYS remain active during superposition.",
      "calculatorTip": "Voltage = $0\\text{ V} \\to$ Short; Current = $0\\text{ A} \\to$ Open; Dependent sources = NEVER turn off.",
      "trap": "Opening a voltage source or shorting a current source destroys the circuit's topology.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-118",
      "number": 118,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Why Power Cannot Be Superposed",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "superposition",
        "power"
      ],
      "variantGroupId": "vg-c1-sup-02",
      "prompt": "A $10\\,\\Omega$ resistor carries $I_1 = 2\\text{ A}$ due to Source 1 alone and $I_2 = 3\\text{ A}$ (in the same direction) due to Source 2 alone. Why is the total power NOT $P_1 + P_2 = 40 + 90 = 130\\text{ W}$?",
      "choices": [
        "Total power is actually $P_1 - P_2 = 50\\text{ W}$ by energy conservation.",
        "Power $P = I^2R$ is a nonlinear (quadratic) function of current, so you must superpose $I = I_1 + I_2$ first ($250\\text{ W}$).",
        "Power is a vector quantity that cancels between two sources.",
        "Superposition only fails when resistors are connected in parallel."
      ],
      "answerIndex": 1,
      "solution": "Superposition applies strictly to **linear** responses (voltages and currents). Here total current is $I = 2 + 3 = 5\\text{ A}$, so actual power is $P = (2+3)^2(10) = 250\\text{ W} \\neq 40 + 90 = 130\\text{ W}$ (missing the $2 I_1 I_2 R = 120\\text{ W}$ cross-term). Always superpose $V$ or $I$ first, then compute $P$ at the very end.",
      "calculatorTip": "Superpose **voltages and currents**, NEVER powers!",
      "trap": "Adding $P_1 + P_2$ directly omits the cross-term $2I_1 I_2 R$ (or even overestimates if $I_1, I_2$ oppose).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-119",
      "number": 119,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Dependent Sources Under Superposition",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "superposition",
        "dependent-source"
      ],
      "variantGroupId": "vg-c1-sup-03",
      "prompt": "A linear circuit contains two independent sources ($V_s, I_s$) and one dependent current source ($2i_x$). How many separate sub-circuits must be solved when using superposition?",
      "choices": [
        "One sub-circuit, because dependent sources invalidate superposition.",
        "Two sub-circuits, deactivating $2i_x$ in both.",
        "Two sub-circuits (one for $V_s$ alone, one for $I_s$ alone), keeping $2i_x$ active in both.",
        "Three sub-circuits, turning off $2i_x$ in the first two and solving $2i_x$ alone in the third."
      ],
      "answerIndex": 2,
      "solution": "Superposition sums the responses to **independent** sources only. Dependent sources are passive-like linear elements controlled by circuit variables, so they stay active in every sub-circuit and do NOT get their own turn.",
      "calculatorTip": "Number of superposition passes = number of **independent** sources; dependent sources stay on in every pass.",
      "trap": "Turning off a dependent source or trying to solve it as a third independent pass.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-120",
      "number": 120,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Homogeneity / Scaling Property",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "linearity",
        "homogeneity"
      ],
      "variantGroupId": "vg-c1-sup-04",
      "prompt": "In a linear resistive network driven by a single source $V_s$, setting $V_s = 1\\text{ V}$ produces an output current $I_{\\text{out}} = 0.25\\text{ A}$. If you want $I_{\\text{out}} = 4.0\\text{ A}$, what source voltage $V_s$ is required?",
      "choices": [
        "$4.0\\text{ V}$",
        "$64.0\\text{ V}$",
        "Cannot be determined without knowing every resistor value",
        "$16.0\\text{ V}$ (homogeneity: $I_{\\text{out}} \\propto V_s$)"
      ],
      "answerIndex": 3,
      "solution": "Linear circuits obey homogeneity: scaling the single input by $k$ scales all voltages and currents by $k$. To scale $I_{\\text{out}}$ from $0.25\\text{ A}$ to $4.0\\text{ A}$ ($16\\times$), scale $V_s$ from $1\\text{ V}$ to $16.0\\text{ V}$—the basis of the 'assumed $1\\text{ A}$ / unit-output' ladder shortcut!",
      "calculatorTip": "For any single-source linear ladder, assume $I_{\\text{out}} = 1\\text{ A}$ at the load, work backwards to $V_s'$, then scale by $V_{\\text{actual}}/V_s'$.",
      "trap": "Assuming you must know internal resistor values to scale a single-source linear circuit.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-121",
      "number": 121,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Source Transformation Internal Power",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "source-transformation",
        "power"
      ],
      "variantGroupId": "vg-c1-sup-05",
      "prompt": "A $12\\text{ V}$ source in series with $4\\,\\Omega$ is transformed into a $3\\text{ A}$ current source in parallel with $4\\,\\Omega$, and both drive an external $8\\,\\Omega$ load. While the load gets identical voltage and current, what happens to the **internal** power dissipated inside the $4\\,\\Omega$ resistor?",
      "choices": [
        "It is identical ($4\\text{ W}$) in both models by equivalence.",
        "It differs: $4\\,\\Omega$ dissipates $4\\text{ W}$ in the voltage-source model vs $16\\text{ W}$ in the current-source model.",
        "It is zero in the current-source model because current sources are lossless.",
        "It is $16\\text{ W}$ in the voltage-source model and $4\\text{ W}$ in the current-source model."
      ],
      "answerIndex": 1,
      "solution": "Source transformation preserves **external terminal** behavior ($V_L = 8\\text{ V}, I_L = 1\\text{ A}, P_L = 8\\text{ W}$), NOT internal power! In the series model, $I_{4\\Omega} = 1\\text{ A} \\implies P_{4\\Omega} = 1^2(4) = 4\\text{ W}$. In the parallel model, $V_{4\\Omega} = 8\\text{ V} \\implies P_{4\\Omega} = 8^2/4 = 16\\text{ W}$.",
      "calculatorTip": "Source transformation (and Thevenin/Norton) is valid **only** at the external terminals—never compute internal source power or efficiency from an equivalent model.",
      "trap": "Assuming internal resistor loss is preserved across a source transformation.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-122",
      "number": 122,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Ideal Source Transformation Limit",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "source-transformation",
        "ideal-sources"
      ],
      "variantGroupId": "vg-c1-sup-06",
      "prompt": "Can an ideal $10\\text{ V}$ voltage source with **zero** series resistance ($R_s = 0\\,\\Omega$) be transformed into an equivalent finite current source in parallel with a resistor?",
      "choices": [
        "No, because $I_s = V_s/R_s \\to \\infty$ and $R_p = 0$ is undefined.",
        "Yes, any voltage source can be transformed regardless of $R_s$.",
        "Yes, it becomes a $0\\text{ A}$ source in parallel with $0\\,\\Omega$.",
        "Yes, it becomes a $10\\text{ A}$ source in parallel with $1\\,\\Omega$."
      ],
      "answerIndex": 0,
      "solution": "Source transformation requires a **finite, nonzero** series/parallel resistance ($0 < R_s < \\infty$). With $R_s = 0$, $I_s = V_s/0$ blows up; similarly, an ideal current source ($R_p = \\infty$) has no finite voltage-source equivalent.",
      "calculatorTip": "Only **practical** sources ($V_s$ in series with $R>0$, or $I_s$ in parallel with $R<\\infty$) can be transformed.",
      "trap": "Trying to convert an ideal $0\\,\\Omega$ voltage source or $\\infty\\,\\Omega$ current source.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-123",
      "number": 123,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Concept/Twist",
      "twistType": "Polarity in Source Transformation",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "source-transformation",
        "polarity"
      ],
      "variantGroupId": "vg-c1-sup-07",
      "prompt": "When converting a current source $I_s$ in parallel with $R$ into an equivalent voltage source $V_s = I_s R$ in series with $R$, where must the positive ($+$) terminal of $V_s$ point?",
      "choices": [
        "Toward the reference ground node",
        "Away from the terminal where the current-source arrow $I_s$ points",
        "Toward the terminal where the current-source arrow $I_s$ points",
        "Always upward regardless of the arrow direction"
      ],
      "answerIndex": 2,
      "solution": "The current-source arrow pushes conventional current **out** of the positive terminal, so the $+$ terminal of $V_s = I_s R$ must face the same direction as the arrow of $I_s$. Flipping the polarity reverses every sign in the rest of the circuit.",
      "calculatorTip": "Arrow head = $+$ terminal of the equivalent voltage source.",
      "trap": "Reversing the $+$ and $-$ polarity when transforming a downward-pointing current source.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-124",
      "number": 124,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Computation",
      "twistType": "Superposition Current Calculation",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "superposition"
      ],
      "variantGroupId": "vg-c1-sup-08",
      "prompt": "A node $X$ connects to a $24\\text{ V}$ voltage source via $4.0\\,\\Omega$, to ground via a load $R_L = 4.0\\,\\Omega$, and to a $4.0\\text{ A}$ current source pointing **out** of node $X$ (to ground). Using superposition, find the downward current through $R_L$.",
      "choices": [
        "$5.0\\text{ A}$",
        "$2.0\\text{ A}$",
        "$3.0\\text{ A}$",
        "$1.0\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Pass 1 ($24\\text{ V}$ active, $4.0\\text{ A}$ opened): $I_1 = \\frac{24}{4.0+4.0} = 3.0\\text{ A}$ downward through $R_L$. Pass 2 ($4.0\\text{ A}$ active, $24\\text{ V}$ shorted): the $4.0\\text{ A}$ source pulls current **upward** from the parallel $4.0\\,\\Omega\\parallel 4.0\\,\\Omega$ pair, drawing $I_2 = 4.0\\left(\\frac{4}{4+4}\\right) = 2.0\\text{ A}$ upward through $R_L$. Superposing: $I = 3.0 - 2.0 = 1.0\\text{ A}$ downward. Adding $3.0+2.0=5.0\\text{ A}$ ignores the outward arrow.",
      "calculatorTip": "Always mark the positive reference direction of the target variable before starting Pass 1 and Pass 2.",
      "trap": "Adding both contributions when the second source drives current in the opposite direction.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-125",
      "number": 125,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Computation",
      "twistType": "Power After Superposition",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "superposition",
        "power"
      ],
      "variantGroupId": "vg-c1-sup-09",
      "prompt": "Across a $4.0\\,\\Omega$ resistor, Source $A$ alone produces $+6.0\\text{ V}$ and Source $B$ alone produces $-2.0\\text{ V}$ (with the same reference polarity). Compute the actual power dissipated in the $4.0\\,\\Omega$ resistor when both sources act together.",
      "choices": [
        "$4.0\\text{ W}$",
        "$10.0\\text{ W}$",
        "$16.0\\text{ W}$",
        "$8.0\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "Superpose voltage first: $V_{\\text{net}} = +6.0 + (-2.0) = +4.0\\text{ V}$. Actual power is $P = V_{\\text{net}}^2/R = 4.0^2/4.0 = 4.0\\text{ W}$. Adding individual powers $P_A + P_B = 9.0 + 1.0 = 10.0\\text{ W}$ is invalid because power is quadratic, and subtracting $9.0 - 1.0 = 8.0\\text{ W}$ is equally invalid.",
      "calculatorTip": "Superpose voltage or current algebraically first, then square once at the end for power.",
      "trap": "Computing $P_1 + P_2 = 10.0\\text{ W}$ violates linearity because $P \\propto V^2$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-126",
      "number": 126,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Computation",
      "twistType": "Linearity Scaling to Target Power",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "linearity",
        "homogeneity"
      ],
      "variantGroupId": "vg-c1-sup-10",
      "prompt": "In a single-source linear resistive network, a $10\\text{ V}$ input produces $0.40\\text{ A}$ in a $5.0\\,\\Omega$ load resistor. What input voltage $V_s$ is needed to deliver $45\\text{ W}$ to that same $5.0\\,\\Omega$ load?",
      "choices": [
        "$225\\text{ V}$",
        "$112.5\\text{ V}$",
        "$15\\text{ V}$",
        "$75\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "First find the required load current from $P_L = I_L^2 R_L$: $I_L = \\sqrt{45/5.0} = 3.0\\text{ A}$. By homogeneity, current scales linearly with $V_s$: $V_s = 10\\left(\\frac{3.0}{0.40}\\right) = 75\\text{ V}$. Scaling $V_s$ directly by the power ratio $45/0.8 = 56.25$ or forgetting the square root on power gives wrong answers ($225\\text{ V}$ or $112.5\\text{ V}$).",
      "calculatorTip": "Convert target **power** into target **current or voltage** first, because only $V$ and $I$ scale linearly with the source.",
      "trap": "Scaling $V_s$ linearly with power instead of $\\sqrt{\\text{power}}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-127",
      "number": 127,
      "subtopic": "Superposition, Linearity & Source Transformation",
      "category": "Computation",
      "twistType": "Source Transformation Reduction",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "source-transformation"
      ],
      "variantGroupId": "vg-c1-sup-11",
      "prompt": "A $20\\text{ V}$ source in series with $5.0\\,\\Omega$ is connected in parallel with an upward $3.0\\text{ A}$ current source, a $20\\,\\Omega$ shunt resistor, and a $6.0\\,\\Omega$ load resistor (all sharing the same top node and ground). Find the load current through the $6.0\\,\\Omega$ resistor.",
      "choices": [
        "$0.40\\text{ A}$",
        "$2.80\\text{ A}$",
        "$2.00\\text{ A}$",
        "$3.50\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "Transform the $20\\text{ V}, 5.0\\,\\Omega$ branch into a $20/5.0 = 4.0\\text{ A}$ upward source in parallel with $5.0\\,\\Omega$. Now combine the parallel current sources ($4.0 + 3.0 = 7.0\\text{ A}$) and parallel resistors ($5.0\\parallel 20 = 4.0\\,\\Omega$). Transform back to $7.0(4.0) = 28\\text{ V}$ in series with $4.0\\,\\Omega$, giving $I_L = \\frac{28}{4.0 + 6.0} = 2.80\\text{ A}$. Subtracting $4.0 - 3.0 = 1.0\\text{ A}$ gives $0.40\\text{ A}$.",
      "calculatorTip": "Chain source transformations to merge parallel sources into one, then convert to a single Thevenin branch facing the load.",
      "trap": "Reversing the $4.0\\text{ A}$ arrow direction subtracts instead of adds ($4.0 - 3.0$).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Superposition, Linearity & Source Transformation"
      ]
    },
    {
      "id": "w2ee1-128",
      "number": 128,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Thevenin Resistance with Dependent Sources",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "thevenin",
        "dependent-source"
      ],
      "variantGroupId": "vg-c1-th-01",
      "prompt": "A linear one-port network contains both independent sources and a **dependent** voltage source ($3i_x$). Why can you NOT find $R_{\\text{th}}$ simply by deactivating independent sources and combining resistors in series/parallel?",
      "choices": [
        "Thevenin's theorem does not exist when dependent sources are present.",
        "You must deactivate the dependent source too, then multiply by $3$.",
        "The dependent source remains active and alters the port's $V/I$ ratio, so you must apply a $1\\text{ V}$ or $1\\text{ A}$ test source.",
        "Dependent sources make $R_{\\text{th}}$ always equal to zero."
      ],
      "answerIndex": 2,
      "solution": "With independent sources turned off, a dependent source still responds to any current or voltage you apply at the port! Therefore, you must apply a test source ($V_{\\text{test}} = 1\\text{ V}$ and find $I_{\\text{test}}$, or $I_{\\text{test}} = 1\\text{ A}$ and find $V_{\\text{test}}$) to compute $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$. Alternatively, find $V_{oc}$ and $I_{sc}$ and take $R_{\\text{th}} = V_{oc}/I_{sc}$.",
      "calculatorTip": "Two safe ways for $R_{\\text{th}}$ with dependent sources: (1) Test source $V_t/I_t$ (independent sources off), or (2) $V_{oc}/I_{sc}$.",
      "trap": "Blindly combining resistors while ignoring a dependent source gives the wrong $R_{\\text{th}}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-129",
      "number": 129,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Efficiency at Maximum Power Transfer",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "max-power",
        "efficiency"
      ],
      "variantGroupId": "vg-c1-th-02",
      "prompt": "A DC source with fixed Thevenin resistance $R_{\\text{th}}$ delivers maximum power to a variable load $R_L$ when $R_L = R_{\\text{th}}$. What is the power transfer **efficiency** $\\eta = P_L/P_{\\text{total}}$ at that operating point, and why don't electric utilities run at $R_L = R_{\\text{th}}$?",
      "choices": [
        "$\\eta = 100\\%$; utilities always match $R_L = R_{\\text{th}}$ for minimum line loss.",
        "$\\eta = 25\\%$; three-fourths is lost in the load.",
        "$\\eta = 75\\%$; utilities run $R_L \\ll R_{\\text{th}}$ instead.",
        "$\\eta = 50\\%$; half the energy is wasted as heat inside $R_{\\text{th}}$, so utilities run $R_L \\gg R_{\\text{th}}$ for high efficiency."
      ],
      "answerIndex": 3,
      "solution": "When $R_L = R_{\\text{th}}$, half of $V_{\\text{th}}$ drops across $R_{\\text{th}}$ and half across $R_L$, so $P_{\\text{internal}} = P_L$ and efficiency is $\\eta = \\frac{R_L}{R_L + R_{\\text{th}}} = 50\\%$. Power grids cannot afford to burn $50\\%$ of generated energy in line/generator resistance, so they operate with $R_L \\gg R_{\\text{th}}$ ($\\eta > 95\\%$).",
      "calculatorTip": "Max power ($R_L = R_{\\text{th}}$) gives $\\eta = 50\\%$; high efficiency requires $R_L \\gg R_{\\text{th}}$.",
      "trap": "Confusing maximum power transfer ($50\\%$ efficiency) with maximum efficiency ($100\\%$ as $R_L \\to \\infty$).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-130",
      "number": 130,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Reversed Max Power Twist (Varying R_th)",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "max-power",
        "twist"
      ],
      "variantGroupId": "vg-c1-th-03",
      "prompt": "Suppose the load resistor $R_L = 10\\,\\Omega$ is **fixed**, and you are allowed to adjust the source's internal resistance $R_{\\text{th}}$. Which value of $R_{\\text{th}}$ delivers the **most** power to the fixed $10\\,\\Omega$ load?",
      "choices": [
        "$R_{\\text{th}} \\to \\infty$",
        "$R_{\\text{th}} = 20\\,\\Omega$",
        "$R_{\\text{th}} = 0\\,\\Omega$ (as small as possible, NOT $10\\,\\Omega$)",
        "$R_{\\text{th}} = 10\\,\\Omega$ (matching $R_L$)"
      ],
      "answerIndex": 2,
      "solution": "In $P_L = \\frac{V_{\\text{th}}^2 R_L}{(R_{\\text{th}} + R_L)^2}$, when $R_L$ is **fixed** and $R_{\\text{th}}$ is varied, shrinking $R_{\\text{th}}$ strictly increases $P_L$—maximum power occurs at $R_{\\text{th}} = 0\\,\\Omega$! The $R_L = R_{\\text{th}}$ theorem applies ONLY when $R_L$ is the variable and $R_{\\text{th}}$ is fixed.",
      "calculatorTip": "Read carefully: varying $R_L$ (fixed $R_{\\text{th}}$) $\\implies R_L = R_{\\text{th}}$; varying $R_{\\text{th}}$ (fixed $R_L$) $\\implies R_{\\text{th}} = 0$.",
      "trap": "Blindly setting $R_{\\text{th}} = R_L$ when $R_{\\text{th}}$ is the adjustable resistor cuts load power to $25\\%$ of what $R_{\\text{th}}=0$ gives.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-131",
      "number": 131,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Norton Edge Cases",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "norton",
        "thevenin"
      ],
      "variantGroupId": "vg-c1-th-04",
      "prompt": "A Thevenin equivalent circuit has $V_{\\text{th}} = 12\\text{ V}$ and $R_{\\text{th}} = 0\\,\\Omega$. What is its Norton equivalent?",
      "choices": [
        "$I_N = 12\\text{ A}$ in parallel with $1\\,\\Omega$.",
        "It has no finite Norton equivalent because $I_N = V_{\\text{th}}/R_{\\text{th}} \\to \\infty$.",
        "$I_N = 0\\text{ A}$ in parallel with $\\infty\\,\\Omega$.",
        "$I_N = 12\\text{ A}$ in parallel with $0\\,\\Omega$."
      ],
      "answerIndex": 1,
      "solution": "An ideal voltage source ($R_{\\text{th}} = 0$) maintains $12\\text{ V}$ even into a short circuit ($I_{sc} \\to \\infty$), so it has no finite Norton equivalent. Conversely, an ideal current source ($R_N = \\infty$) has no finite Thevenin equivalent ($V_{oc} \\to \\infty$).",
      "calculatorTip": "Thevenin–Norton duality requires $0 < R_{\\text{th}} < \\infty$.",
      "trap": "Writing $I_N = 12\\text{ A}$ when $R_{\\text{th}} = 0\\,\\Omega$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-132",
      "number": 132,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Millman's Theorem Use Case",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "millman",
        "parallel-branches"
      ],
      "variantGroupId": "vg-c1-th-05",
      "prompt": "You have four practical DC batteries ($E_1, r_1$ through $E_4, r_4$) connected in **parallel** across a single common bus. Which theorem gives the common bus voltage in one direct fraction without writing a matrix?",
      "choices": [
        "Millman's theorem: $V_{\\text{bus}} = \\frac{\\sum (E_k / r_k)}{\\sum (1/r_k)}$",
        "Mesh analysis with $4$ simultaneous KVL equations",
        "Maximum power transfer theorem",
        "Reciprocity theorem"
      ],
      "answerIndex": 0,
      "solution": "Millman's theorem is simply KCL at the common bus after converting each $(E_k, r_k)$ branch to a Norton current $E_k/r_k$ in parallel with conductance $1/r_k$, yielding $V_{\\text{bus}} = \\frac{\\sum E_k G_k}{\\sum G_k}$ in one step.",
      "calculatorTip": "Use Millman's theorem whenever parallel voltage-source branches share two common nodes (like parallel batteries or 3-phase Y neutral shift!).",
      "trap": "Averaging $\\frac{1}{4}\\sum E_k$ without weighting by each branch's conductance $1/r_k$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-133",
      "number": 133,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Reciprocity Theorem Condition",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "reciprocity",
        "linearity"
      ],
      "variantGroupId": "vg-c1-th-06",
      "prompt": "In a single-source linear **passive** resistor network, moving an ideal voltage source $V_s$ from Branch $1$ to Branch $2$ produces the exact same current in Branch $1$ as previously flowed in Branch $2$. When does this Reciprocity theorem FAIL?",
      "choices": [
        "When the circuit is non-planar",
        "When you use a current source instead of a voltage source",
        "When dependent sources or nonlinear elements exist",
        "When the resistors have different values"
      ],
      "answerIndex": 2,
      "solution": "Reciprocity requires a linear, bilateral, **passive** network (no dependent sources, no diodes/op-amps). Dependent sources break bilateral symmetry ($R_{ij} \\neq R_{ji}$). It works for both voltage-source/ammeter pairs and current-source/voltmeter pairs, even in non-planar networks.",
      "calculatorTip": "Reciprocity = passive linear bilateral circuits only (no dependent sources!).",
      "trap": "Applying reciprocity to a circuit with dependent sources.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-134",
      "number": 134,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Concept/Twist",
      "twistType": "Negative Thevenin Resistance Meaning",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "thevenin",
        "dependent-source"
      ],
      "variantGroupId": "vg-c1-th-07",
      "prompt": "When computing $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$ for an active circuit containing a dependent source, you obtain $R_{\\text{th}} = -4\\,\\Omega$. What does the negative sign mean?",
      "choices": [
        "Maximum power transfer occurs at $R_L = +4\\,\\Omega$.",
        "It is valid with dependent sources; the port supplies power to a test voltage.",
        "The circuit must be replaced by a $4\\,\\Omega$ resistor with reversed battery polarity.",
        "You definitely made an algebra sign error because resistance can never be negative."
      ],
      "answerIndex": 1,
      "solution": "Active circuits with dependent sources can exhibit negative incremental resistance ($R_{\\text{th}} < 0$), meaning the dependent source delivers power outward when a test voltage is applied. (Note: the $R_L = R_{\\text{th}}$ max-power theorem does not apply to $R_{\\text{th}} < 0$ because $R_L = |R_{\\text{th}}|$ would make total loop resistance zero and blow up current!)",
      "calculatorTip": "Negative $R_{\\text{th}}$ is physically possible **only** when dependent sources are present.",
      "trap": "Assuming negative $R_{\\text{th}}$ is always an arithmetic mistake.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-135",
      "number": 135,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Computation",
      "twistType": "Thevenin Equivalent at Terminals",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "thevenin"
      ],
      "variantGroupId": "vg-c1-th-08",
      "prompt": "A $30\\text{ V}$ DC source feeds a $6.0\\,\\Omega$ resistor in series with a $12.0\\,\\Omega$ shunt resistor to ground. From the midpoint between the $6.0\\,\\Omega$ and $12.0\\,\\Omega$ resistors, a $4.0\\,\\Omega$ resistor leads out to terminal $a$ (with terminal $b$ at ground). Find $V_{\\text{th}}$ and $R_{\\text{th}}$ across $a$–$b$.",
      "choices": [
        "$V_{\\text{th}} = 20.0\\text{ V},\\; R_{\\text{th}} = 8.0\\,\\Omega$",
        "$V_{\\text{th}} = 10.0\\text{ V},\\; R_{\\text{th}} = 8.0\\,\\Omega$",
        "$V_{\\text{th}} = 30.0\\text{ V},\\; R_{\\text{th}} = 4.0\\,\\Omega$",
        "$V_{\\text{th}} = 20.0\\text{ V},\\; R_{\\text{th}} = 22.0\\,\\Omega$"
      ],
      "answerIndex": 0,
      "solution": "At open circuit ($a$–$b$ open), zero current flows through the $4.0\\,\\Omega$ output resistor, so $V_{\\text{th}} = 30\\left(\\frac{12}{6+12}\\right) = 20.0\\text{ V}$. Shorting the $30\\text{ V}$ source places $6.0\\,\\Omega$ in parallel with $12.0\\,\\Omega$ ($6\\parallel 12 = 4.0\\,\\Omega$), in series with the $4.0\\,\\Omega$ output resistor: $R_{\\text{th}} = 4.0 + 4.0 = 8.0\\,\\Omega$. Adding $6+12+4 = 22.0\\,\\Omega$ treats parallel as series.",
      "calculatorTip": "At open circuit, any series resistor leading to the open port carries zero current and drops $0\\text{ V}$—but it STILL adds to $R_{\\text{th}}$!",
      "trap": "Forgetting to include the $4.0\\,\\Omega$ output resistor in $R_{\\text{th}}$ because it dropped $0\\text{ V}$ in $V_{\\text{th}}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-136",
      "number": 136,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Computation",
      "twistType": "Maximum DC Power Transfer",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "max-power",
        "thevenin"
      ],
      "variantGroupId": "vg-c1-th-09",
      "prompt": "A DC network has open-circuit voltage $V_{\\text{th}} = 24\\text{ V}$ and short-circuit current $I_N = 4.0\\text{ A}$. What load resistor $R_L$ draws maximum power, and what is that maximum power $P_{\\max}$?",
      "choices": [
        "$R_L = 6.0\\,\\Omega,\\; P_{\\max} = 48.0\\text{ W}$",
        "$R_L = 12.0\\,\\Omega,\\; P_{\\max} = 21.3\\text{ W}$",
        "$R_L = 6.0\\,\\Omega,\\; P_{\\max} = 96.0\\text{ W}$",
        "$R_L = 6.0\\,\\Omega,\\; P_{\\max} = 24.0\\text{ W}$"
      ],
      "answerIndex": 3,
      "solution": "First find $R_{\\text{th}} = V_{\\text{th}}/I_N = 24/4.0 = 6.0\\,\\Omega$. Maximum power occurs at $R_L = R_{\\text{th}} = 6.0\\,\\Omega$, giving $P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}} = \\frac{24^2}{4(6.0)} = 24.0\\text{ W}$. Omitting the factor of $4$ gives $96.0\\text{ W}$ ($V_{\\text{th}}^2/R_{\\text{th}}$), and using $2$ instead of $4$ gives total source power $48.0\\text{ W}$ instead of load power.",
      "calculatorTip": "Remember the **$4$** in the denominator: $P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{1}{4} V_{\\text{th}} I_N$.",
      "trap": "Forgetting the $4$ in $V_{\\text{th}}^2/(4R_{\\text{th}})$ overestimates maximum load power by $4\\times$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-137",
      "number": 137,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Computation",
      "twistType": "Thevenin Resistance with Dependent Source",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "thevenin",
        "dependent-source"
      ],
      "variantGroupId": "vg-c1-th-10",
      "prompt": "With independent sources deactivated, a one-port network consists of a $3.0\\,\\Omega$ resistor from terminal $a$ to Node $X$, a $6.0\\,\\Omega$ resistor from Node $X$ to ground (carrying downward current $i_x$), and a dependent current source $2i_x$ leaving Node $X$ to ground. Find $R_{\\text{th}}$ across $a$–ground.",
      "choices": [
        "$3.0\\,\\Omega$",
        "$15.0\\,\\Omega$",
        "$5.0\\,\\Omega$",
        "$9.0\\,\\Omega$"
      ],
      "answerIndex": 2,
      "solution": "Apply a test current $I_{\\text{test}}$ into terminal $a$. By KCL at Node $X$, $I_{\\text{test}} = i_x + 2i_x = 3i_x \\implies i_x = I_{\\text{test}}/3$. Then $V_X = 6i_x = 2I_{\\text{test}}$, and $V_{\\text{test}} = 3I_{\\text{test}} + V_X = 5I_{\\text{test}}$, giving $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}} = 5.0\\,\\Omega$. Ignoring $2i_x$ gives $3+6=9.0\\,\\Omega$, and setting $i_x = I_{\\text{test}}$ gives $15.0\\,\\Omega$.",
      "calculatorTip": "With a current-controlled source, injecting $I_{\\text{test}}$ at the port often solves KCL in one line.",
      "trap": "Adding $3 + 6 = 9.0\\,\\Omega$ without applying a test source ignores the $2i_x$ feedback.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-138",
      "number": 138,
      "subtopic": "Thevenin, Norton & Maximum Power Transfer",
      "category": "Computation",
      "twistType": "Millman's Theorem Bus Voltage",
      "sourceTag": "EE 03 · Network Theorems",
      "prcTopic": "B. Electric Circuits 1 (DC & Network Theorems)",
      "secondaryTags": [
        "millman",
        "parallel-branches"
      ],
      "variantGroupId": "vg-c1-th-11",
      "prompt": "Three DC power supplies are wired in parallel onto a common unloaded bus: Supply $1$ ($12.0\\text{ V}, 0.25\\,\\Omega$), Supply $2$ ($15.0\\text{ V}, 0.50\\,\\Omega$), and Supply $3$ ($10.5\\text{ V}, 0.25\\,\\Omega$). Find the common bus voltage using Millman's theorem.",
      "choices": [
        "$12.5\\text{ V}$",
        "$12.0\\text{ V}$",
        "$11.8\\text{ V}$",
        "$13.0\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "Convert each resistance to conductance $G = 1/r$: $G_1 = 4\\text{ S}$, $G_2 = 2\\text{ S}$, $G_3 = 4\\text{ S}$ (sum $= 10\\text{ S}$). Then $V_{\\text{bus}} = \\frac{E_1 G_1 + E_2 G_2 + E_3 G_3}{G_1+G_2+G_3} = \\frac{12(4) + 15(2) + 10.5(4)}{10} = \\frac{48+30+42}{10} = 12.0\\text{ V}$. Taking the unweighted average $(12+15+10.5)/3$ gives $12.5\\text{ V}$, and weighting by $r$ instead of $1/r$ gives $13.0\\text{ V}$.",
      "calculatorTip": "Weight each supply voltage by its **conductance** $1/r_k$—stiffer (lower-$r$) supplies pull the bus voltage harder.",
      "trap": "Taking a simple arithmetic mean or weighting by resistance $r_k$ instead of $1/r_k$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "DC Circuits & Network Theorems",
        "Thevenin, Norton & Maximum Power Transfer"
      ]
    },
    {
      "id": "w2ee1-139",
      "number": 139,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Concept/Twist",
      "twistType": "Admittance Susceptance Sign",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "admittance",
        "susceptance"
      ],
      "variantGroupId": "vg-c2-ac-01",
      "prompt": "A two-terminal AC load has admittance $Y = 0.40 + j0.50\\text{ S}$. Is this load **inductive** or **capacitive**, and why?",
      "choices": [
        "Capacitive, because $Y = 1/Z$ flips the sign of the imaginary part so $+jB$ means leading current.",
        "Resistive, because $G = 0.40\\text{ S}$ is positive.",
        "Inductive, because $+j$ in any complex quantity always represents an inductor.",
        "Inductive, because susceptance $B = \\omega L > 0$."
      ],
      "answerIndex": 0,
      "solution": "For impedance $Z = R + jX$, $+jX$ is inductive and $-jX$ is capacitive. Taking the reciprocal $Y = 1/Z = G + jB$ flips the sign of the imaginary part: an inductive load ($Z = R + jX_L$) has **negative** susceptance ($Y = G - jB_L$), whereas a capacitive load ($Z = R - jX_C$) has **positive** susceptance ($Y = G + jB_C$) because capacitor current leads voltage.",
      "calculatorTip": "Sign rule: Impedance $Z$: $+j =$ inductive, $-j =$ capacitive. Admittance $Y$: $+j =$ capacitive, $-j =$ inductive.",
      "trap": "Treating $Y = 0.40 + j0.50\\text{ S}$ as inductive just because $+j$ is positive.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-140",
      "number": 140,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Concept/Twist",
      "twistType": "AC vs DC Disadvantages (Skin & Proximity)",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "skin-effect",
        "ac-vs-dc"
      ],
      "variantGroupId": "vg-c2-ac-02",
      "prompt": "Compared to steady DC power, why does a $60\\text{ Hz}$ sinusoidal current experience a slightly higher effective conductor resistance in thick busbars?",
      "choices": [
        "AC current reverses direction, causing electrons to collide with protons at $120\\text{ Hz}$.",
        "Inductive reactance $X_L$ converts directly into $I^2 X_L$ real heat.",
        "Copper's DC resistivity $\\rho$ doubles automatically when frequency exceeds $0\\text{ Hz}$.",
        "Skin effect and proximity effect push AC current toward the outer surface, shrinking the effective cross-section."
      ],
      "answerIndex": 3,
      "solution": "Time-varying magnetic flux inside and around thick conductors induces eddy currents that oppose current flow in the core (skin effect) and crowd current away from adjacent return conductors (proximity effect), reducing effective conducting area and raising $R_{\\text{AC}} > R_{\\text{DC}}$. Reactive $I^2 X_L$ is oscillating reactive power, not heat.",
      "calculatorTip": "At $60\\text{ Hz}$, skin effect is noticeable for thick busbars and large conductors ($>\\text{250 MCM}$); ACSR puts steel in the center where AC current barely flows.",
      "trap": "Confusing inductive reactance $X_L$ (which causes voltage drop, not heat) with $R_{\\text{AC}}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-141",
      "number": 141,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Concept/Twist",
      "twistType": "Multi-Harmonic & DC+AC RMS",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "rms",
        "harmonics"
      ],
      "variantGroupId": "vg-c2-ac-03",
      "prompt": "A current waveform consists of a $3\\text{ A}$ DC offset plus a $60\\text{ Hz}$ sinusoid of peak value $4\\sqrt{2}\\text{ A}$: $i(t) = 3 + 4\\sqrt{2}\\sin(\\omega t)\\text{ A}$. What is its true RMS value?",
      "choices": [
        "$8.66\\text{ A}$ ($3 + 4\\sqrt{2}$)",
        "$7.0\\text{ A}$ ($I_{\\text{DC}} + I_{\\text{AC,rms}}$)",
        "$5.0\\text{ A}$ (root-sum-of-squares)",
        "$4.0\\text{ A}$ (DC component averages out over a cycle)"
      ],
      "answerIndex": 2,
      "solution": "Because DC and AC sinusoids of different frequencies are **orthogonal** over a full period, their mean-square powers add: $I_{\\text{rms}} = \\sqrt{I_{\\text{DC}}^2 + I_{\\text{AC,rms}}^2} = \\sqrt{3^2 + 4^2} = 5.0\\text{ A}$. Adding $3 + 4 = 7.0\\text{ A}$ directly ignores orthogonality, and dropping the DC term ignores its $I_{\\text{DC}}^2 R$ heating.",
      "calculatorTip": "For any sum of DC and distinct-frequency sinusoids, take the root-sum-of-squares of their individual RMS values.",
      "trap": "Adding DC and AC RMS values arithmetically ($3 + 4 = 7$) instead of in quadrature ($\\sqrt{3^2+4^2} = 5$).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-142",
      "number": 142,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Concept/Twist",
      "twistType": "Form Factor & Crest Factor",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "waveforms",
        "rms"
      ],
      "variantGroupId": "vg-c2-ac-04",
      "prompt": "For a pure sinusoidal AC wave, what are the exact values of the **form factor** ($V_{\\text{rms}}/V_{\\text{avg,half-cycle}}$) and **crest factor** ($V_{\\text{peak}}/V_{\\text{rms}}$)?",
      "choices": [
        "Form factor $= \\frac{\\pi}{2\\sqrt{2}} \\approx 1.111$; Crest factor $= \\sqrt{2} \\approx 1.414$",
        "Form factor $= 1.000$; Crest factor $= 2.000$",
        "Form factor $= \\sqrt{2} \\approx 1.414$; Crest factor $= 1.111$",
        "Form factor $= 1.571$; Crest factor $= 1.111$"
      ],
      "answerIndex": 0,
      "solution": "For a sine wave of peak $V_m$: $V_{\\text{rms}} = V_m/\\sqrt{2} \\approx 0.7071V_m$, and half-cycle average $V_{\\text{avg}} = 2V_m/\\pi \\approx 0.6366V_m$. Thus Form Factor $= \\frac{0.7071}{0.6366} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.111$, and Crest (Peak) Factor $= \\frac{V_m}{V_m/\\sqrt{2}} = \\sqrt{2} \\approx 1.414$.",
      "calculatorTip": "Mnemonic: **F**orm Factor $= 1.11$ (RMS/avg); **C**rest Factor $= 1.414$ (peak/RMS). For a square wave, both equal $1.0$.",
      "trap": "Swapping form factor ($1.11$) and crest factor ($1.414$).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-143",
      "number": 143,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Concept/Twist",
      "twistType": "Phasor Domain Differentiation",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "phasors",
        "impedance"
      ],
      "variantGroupId": "vg-c2-ac-05",
      "prompt": "In sinusoidal steady-state at angular frequency $\\omega$, why does replacing $\\frac{d}{dt}$ with $j\\omega$ turn an inductor's $v = L\\frac{di}{dt}$ into $V = j\\omega L I$?",
      "choices": [
        "$j$ represents the DC resistance of the inductor winding.",
        "Differentiating $e^{j\\omega t}$ multiplies by $j\\omega$, advancing phase by $+90^\\circ$ (voltage leads current).",
        "Phasor transformation only works when $\\omega = 1\\text{ rad/s}$.",
        "Integrating $e^{j\\omega t}$ multiplies by $j\\omega$, delaying phase by $-90^\\circ$."
      ],
      "answerIndex": 1,
      "solution": "Representing $i(t) = \\text{Re}(I e^{j\\omega t})$, differentiating with respect to $t$ pulls down a factor of $j\\omega$, so $\\mathbf{V} = j\\omega L \\mathbf{I}$. Multiplying by $j = 1\\angle +90^\\circ$ means inductor voltage **leads** inductor current by $90^\\circ$.",
      "calculatorTip": "ELI the ICE man: in an inductor ($L$), $E$ leads $I$ ($+j\\omega L$); in a capacitor ($C$), $I$ leads $E$ ($1/(j\\omega C) = -j/(\\omega C)$).",
      "trap": "Writing $Z_C = +j/(\\omega C)$ instead of $-j/(\\omega C)$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-144",
      "number": 144,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Computation",
      "twistType": "Admittance to Series Impedance",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "admittance",
        "impedance"
      ],
      "variantGroupId": "vg-c2-ac-06",
      "prompt": "A two-terminal AC network has input admittance $Y = 0.40 + j0.50\\text{ S}$. Calculate its equivalent series impedance $Z = R + jX$.",
      "choices": [
        "$0.976 + j1.220\\,\\Omega$",
        "$2.500 - j2.000\\,\\Omega$",
        "$0.400 - j0.500\\,\\Omega$",
        "$0.976 - j1.220\\,\\Omega$"
      ],
      "answerIndex": 3,
      "solution": "Invert the complex admittance: $Z = \\frac{1}{0.40 + j0.50} = \\frac{0.40 - j0.50}{0.40^2 + 0.50^2} = \\frac{0.40 - j0.50}{0.41} = 0.976 - j1.220\\,\\Omega$. Keeping $+j$ misses the conjugate sign flip, and taking $1/0.40 - j/0.50 = 2.500 - j2.000\\,\\Omega$ illegally inverts real and imaginary parts separately.",
      "calculatorTip": "Never invert $G$ and $B$ separately ($1/G + j/B$ is WRONG); multiply top and bottom by $G - jB$ or use calculator `1 / (0.4+0.5i)` in CMPLX mode.",
      "trap": "Taking $R = 1/G$ and $X = 1/B$ gives $2.5 - j2.0\\,\\Omega$—completely wrong for series-to-parallel conversion.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-145",
      "number": 145,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Computation",
      "twistType": "Series RLC Phasor Current",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "phasors",
        "impedance"
      ],
      "variantGroupId": "vg-c2-ac-07",
      "prompt": "A $120\\angle 0^\\circ\\text{ V}$ ($60\\text{ Hz}$) source feeds a series circuit with $R = 12.0\\,\\Omega$, $X_L = 20.0\\,\\Omega$, and $X_C = 11.0\\,\\Omega$. Find the phasor current $\\mathbf{I}$.",
      "choices": [
        "$8.0\\angle -36.87^\\circ\\text{ A}$",
        "$8.0\\angle +36.87^\\circ\\text{ A}$",
        "$10.0\\angle 0^\\circ\\text{ A}$",
        "$3.6\\angle -68.96^\\circ\\text{ A}$"
      ],
      "answerIndex": 0,
      "solution": "Net reactance is $X = X_L - X_C = 20.0 - 11.0 = +9.0\\,\\Omega$ (inductive), so $Z = 12.0 + j9.0 = 15.0\\angle +36.87^\\circ\\,\\Omega$. Dividing gives $\\mathbf{I} = \\frac{120\\angle 0^\\circ}{15.0\\angle +36.87^\\circ} = 8.0\\angle -36.87^\\circ\\text{ A}$ (lagging). Taking $+36.87^\\circ$ forgets that dividing flips the impedance angle sign, and adding $X_L + X_C = 31\\,\\Omega$ gives $3.6\\text{ A}$.",
      "calculatorTip": "Since $X_L > X_C$, the circuit is inductive and current MUST **lag** voltage (negative angle).",
      "trap": "Adding $X_L + X_C$ instead of subtracting $X_L - X_C$, or forgetting to negate the impedance angle when dividing.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-146",
      "number": 146,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Computation",
      "twistType": "Half-Wave Rectified Sine RMS",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "rms",
        "waveforms"
      ],
      "variantGroupId": "vg-c2-ac-08",
      "prompt": "A $100\\sin(\\omega t)\\text{ V}$ sinusoid passes through an ideal half-wave rectifier diode. What are the DC average voltage $V_{\\text{DC}}$ and the true RMS voltage $V_{\\text{rms}}$ of the rectified output?",
      "choices": [
        "$V_{\\text{DC}} = 31.8\\text{ V},\\; V_{\\text{rms}} = 70.7\\text{ V}$",
        "$V_{\\text{DC}} = 63.7\\text{ V},\\; V_{\\text{rms}} = 70.7\\text{ V}$",
        "$V_{\\text{DC}} = 50.0\\text{ V},\\; V_{\\text{rms}} = 70.7\\text{ V}$",
        "$V_{\\text{DC}} = 31.8\\text{ V},\\; V_{\\text{rms}} = 50.0\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "For a half-wave rectified sinusoid (nonzero for half the cycle): $V_{\\text{DC}} = \\frac{V_m}{\\pi} = \\frac{100}{\\pi} = 31.8\\text{ V}$ and $V_{\\text{rms}} = \\frac{V_m}{2} = \\frac{100}{2} = 50.0\\text{ V}$. Values $(63.7\\text{ V}, 70.7\\text{ V})$ belong to a **full-wave** rectified sine ($2V_m/\\pi$ and $V_m/\\sqrt{2}$).",
      "calculatorTip": "Half-wave sine: $V_{\\text{DC}} = V_m/\\pi$, $V_{\\text{rms}} = V_m/2$. Full-wave sine: $V_{\\text{DC}} = 2V_m/\\pi$, $V_{\\text{rms}} = V_m/\\sqrt{2}$.",
      "trap": "Using full-wave $V_m/\\sqrt{2} = 70.7\\text{ V}$ for a half-wave rectified signal.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-147",
      "number": 147,
      "subtopic": "AC Sinusoids, Phasors, Impedance & Admittance",
      "category": "Computation",
      "twistType": "Sine-to-Cosine Phase Angle",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "phasors",
        "phase-angle"
      ],
      "variantGroupId": "vg-c2-ac-09",
      "prompt": "A load has terminal voltage $v(t) = 170\\cos(377t + 20^\\circ)\\text{ V}$ and current $i(t) = 10\\sin(377t + 80^\\circ)\\text{ A}$. Find the phase angle of $\\mathbf{V}$ relative to $\\mathbf{I}$ and state the load power factor.",
      "choices": [
        "$v$ leads $i$ by $60^\\circ$; $\\text{pf} = 0.500\\text{ lagging}$",
        "$i$ leads $v$ by $60^\\circ$; $\\text{pf} = 0.500\\text{ leading}$",
        "$v$ leads $i$ by $30^\\circ$; $\\text{pf} = 0.866\\text{ lagging}$",
        "$i$ leads $v$ by $30^\\circ$; $\\text{pf} = 0.866\\text{ leading}$"
      ],
      "answerIndex": 2,
      "solution": "Convert both to the same reference function using $\\sin(\\theta) = \\cos(\\theta - 90^\\circ)$: $i(t) = 10\\cos(377t + 80^\\circ - 90^\\circ) = 10\\cos(377t - 10^\\circ)$. Comparing $+20^\\circ$ vs $-10^\\circ$, voltage leads current by $20^\\circ - (-10^\\circ) = 30^\\circ$ (current lags voltage), so $\\text{pf} = \\cos 30^\\circ = 0.866\\text{ lagging}$. Comparing $80^\\circ$ and $20^\\circ$ directly without converting $\\sin$ to $\\cos$ falsely gives $60^\\circ$ leading.",
      "calculatorTip": "NEVER subtract angles between $\\cos$ and $\\sin$ directly—convert $\\sin(\\dots)$ to $\\cos(\\dots - 90^\\circ)$ first!",
      "trap": "Subtracting $80^\\circ - 20^\\circ = 60^\\circ$ without aligning $\\sin$ and $\\cos$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "AC Sinusoids, Phasors, Impedance & Admittance"
      ]
    },
    {
      "id": "w2ee1-148",
      "number": 148,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Concept/Twist",
      "twistType": "Complex Power Conjugate Rule",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "complex-power",
        "conjugate"
      ],
      "variantGroupId": "vg-c2-pow-01",
      "prompt": "Why is AC complex power defined as $S = \\mathbf{V}\\mathbf{I}^*$ (using the complex conjugate of current) rather than $\\mathbf{V}\\mathbf{I}$?",
      "choices": [
        "Because RMS magnitudes must be doubled when computing complex power.",
        "So that lagging (inductive) current gives positive reactive power $+Q$ and $S = P + jQ$ matches impedance angle $\\theta_V - \\theta_I$.",
        "To make capacitive loads have positive $+Q$ and inductive loads have negative $-Q$.",
        "Because multiplying $\\mathbf{V}$ and $\\mathbf{I}$ without conjugation yields zero real power."
      ],
      "answerIndex": 1,
      "solution": "In an inductive load, $\\mathbf{V}$ leads $\\mathbf{I}$ so $\\theta_V - \\theta_I > 0$. Without conjugating $\\mathbf{I}$, $\\mathbf{V}\\mathbf{I}$ would add the angles ($\\theta_V + \\theta_I$) instead of subtracting them! Conjugating $\\mathbf{I}$ gives $\\theta_S = \\theta_V - \\theta_I$, making $Q > 0$ for lagging (inductive) loads and $Q < 0$ for leading (capacitive) loads.",
      "calculatorTip": "Always check the sign: Inductive/Lagging = $+Q$ (absorbs vars); Capacitive/Leading = $-Q$ (supplies vars).",
      "trap": "Computing $\\mathbf{V}\\mathbf{I}$ without $\\mathbf{I}^*$ flips the sign of $Q$ when $\\theta_V = 0$ and fails whenever $\\theta_V \\neq 0$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-149",
      "number": 149,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Concept/Twist",
      "twistType": "PF Correction Source vs Load Current",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "pf-correction",
        "capacitor"
      ],
      "variantGroupId": "vg-c2-pow-02",
      "prompt": "A lagging inductive motor load is connected across a $240\\text{ V}, 60\\text{ Hz}$ feeder. When you add a shunt power-factor-correction capacitor bank in **parallel** at the motor terminals, what changes and what stays the same?",
      "choices": [
        "Motor current drops while feeder current stays unchanged.",
        "Both motor real power $P$ and motor shaft torque decrease as power factor improves.",
        "Feeder current and feeder $I^2R$ loss drop, while motor current, motor $P$, and motor $Q$ stay unchanged.",
        "Total real power $P$ drawn from the feeder drops by the capacitor's kVAR rating."
      ],
      "answerIndex": 2,
      "solution": "Because terminal voltage $V$ is fixed, the parallel capacitor does not alter the motor's own voltage, current, real power $P$, or reactive power $Q_m$. Instead, the capacitor supplies leading reactive current locally, canceling part of the motor's lagging var demand so the **upstream feeder** carries less total current and less $I^2R$ loss.",
      "calculatorTip": "Shunt PF capacitor reduces **upstream** feeder kVA, current, and line loss—it never reduces the motor's own kW or motor current.",
      "trap": "Thinking a shunt capacitor reduces the motor's internal current or reduces real kW billing (it reduces kVA/kVAR demand).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-150",
      "number": 150,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Concept/Twist",
      "twistType": "AC Maximum Power Transfer (General vs Resistive)",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "max-power",
        "ac-circuits"
      ],
      "variantGroupId": "vg-c2-pow-03",
      "prompt": "An AC source has Thevenin impedance $Z_{\\text{th}} = 3 + j4\\,\\Omega$. Compare the maximum-power condition for a **fully variable complex load** $Z_L = R_L + jX_L$ versus a **purely resistive variable load** $Z_L = R_L$ ($X_L = 0$).",
      "choices": [
        "Complex load: $Z_L = 3 - j4\\,\\Omega$ ($Z_{\\text{th}}^*$); Purely resistive load: $R_L = |Z_{\\text{th}}| = 5\\,\\Omega$.",
        "Purely resistive load cannot absorb real power when $X_{\\text{th}} \\neq 0$.",
        "Both cases require $R_L = 3\\,\\Omega$ regardless of $X_L$.",
        "Complex load: $Z_L = 3 + j4\\,\\Omega$; Purely resistive load: $R_L = 4\\,\\Omega$."
      ],
      "answerIndex": 0,
      "solution": "If both $R_L$ and $X_L$ are adjustable, set $Z_L = Z_{\\text{th}}^* = 3 - j4\\,\\Omega$ (conjugate match cancels $j4$ reactance and matches $R_L = R_{\\text{th}} = 3\\,\\Omega$). If $X_L$ is locked at $0$ (purely resistive $R_L$), differentiating $P_L = \\frac{V_{\\text{th}}^2 R_L}{(R_{\\text{th}}+R_L)^2 + X_{\\text{th}}^2}$ gives $R_L = \\sqrt{R_{\\text{th}}^2 + X_{\\text{th}}^2} = |Z_{\\text{th}}| = 5\\,\\Omega$.",
      "calculatorTip": "Two AC max-power rules: free $Z_L \\implies Z_L = Z_{\\text{th}}^*$; purely resistive $R_L \\implies R_L = |Z_{\\text{th}}|$.",
      "trap": "Setting $R_L = R_{\\text{th}} = 3\\,\\Omega$ when $X_L = 0$ leaves $j4\\,\\Omega$ uncancelled and delivers less than maximum power.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-151",
      "number": 151,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Concept/Twist",
      "twistType": "Why Correct to ~0.95 Instead of 1.00",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "pf-correction",
        "economics"
      ],
      "variantGroupId": "vg-c2-pow-04",
      "prompt": "Industrial plants typically correct power factor to $0.95$–$0.97$ lagging rather than exactly $1.00$. Why?",
      "choices": [
        "Utilities penalize unity power factor more heavily than $0.70$ lagging.",
        "At unity power factor, real power $P$ drops to zero.",
        "Capacitors cannot operate at unity power factor without overheating.",
        "Near unity, each extra $1\\%$ PF gain requires disproportionately large, costly capacitor kVAR and risks leading PF at light load."
      ],
      "answerIndex": 3,
      "solution": "Because $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$ and $\\tan\\theta$ flattens out near $\\theta = 0$, going from $0.95$ to $1.00$ needs a huge capacitor block for tiny kVA reduction, and during light-load hours a fixed bank would push the plant into over-excited **leading** PF (causing overvoltage).",
      "calculatorTip": "Diminishing returns of $\\tan\\theta$ near $0^\\circ$ plus light-load overvoltage make $0.95$–$0.97$ lagging the sweet spot.",
      "trap": "Assuming capacitor kVAR per $0.05$ PF step is linear.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-152",
      "number": 152,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Concept/Twist",
      "twistType": "Transformer Unity-PF Capacity Logic",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "complex-power",
        "transformer"
      ],
      "variantGroupId": "vg-c2-pow-05",
      "prompt": "A $50\\text{ kVA}$ transformer currently supplies $25\\text{ kW}$ at $0.75$ lagging power factor. Why can it supply **less than** $25\\text{ kW}$ of additional unity-PF load ($50 - 25 = 25\\text{ kW}$) before hitting $50\\text{ kVA}$?",
      "choices": [
        "Adding a unity-PF load increases the existing load's reactive power $Q$.",
        "The existing load also draws $22.05\\text{ kVAR}$ of reactive power, so $S = \\sqrt{(25 + P_{\\text{add}})^2 + 22.05^2}$ hits $50\\text{ kVA}$ earlier.",
        "Transformers cannot mix lagging loads and unity-PF loads on the same bus.",
        "Transformer kVA capacity drops to $75\\%$ whenever power factor is lagging."
      ],
      "answerIndex": 1,
      "solution": "Apparent power $S = \\sqrt{P^2 + Q^2}$ adds real and reactive powers in **quadrature**, not arithmetically! With $Q_1 = 25\\tan(\\arccos 0.75) = 22.05\\text{ kVAR}$ fixed on the bus, $(25 + P_{\\text{add}})^2 + 22.05^2 = 50^2$ limits $P_{\\text{add}}$ to $19.87\\text{ kW}$ (not $25\\text{ kW}$).",
      "calculatorTip": "Always add $P_{\\text{total}} = P_1 + P_2$ and $Q_{\\text{total}} = Q_1 + Q_2$ separately, then check $S = \\sqrt{P_{\\text{total}}^2 + Q_{\\text{total}}^2} \\le S_{\\text{rated}}$.",
      "trap": "Subtracting kW directly from kVA ($50 - 25 = 25\\text{ kW}$) ignores the $22.05\\text{ kVAR}$ quadrature leg.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-153",
      "number": 153,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Computation",
      "twistType": "Reactive Power from Admittance (April 2026 Lead)",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "reactive-power",
        "admittance",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-pow-06",
      "prompt": "An AC current of $I = 4.0\\text{ A}$ (RMS) flows into a two-terminal load whose admittance is $Y = 0.30 + j0.40\\text{ S}$. Compute the reactive power $Q$ absorbed by the load.",
      "choices": [
        "$+25.6\\text{ var}$",
        "$-6.4\\text{ var}$",
        "$-25.6\\text{ var}$",
        "$+19.2\\text{ var}$"
      ],
      "answerIndex": 2,
      "solution": "Complex power is $S = |I|^2 Z = |I|^2 / Y^* = \\frac{4.0^2}{0.30 - j0.40} = 16\\left(\\frac{0.30 + j0.40}{0.25}\\right)$? Careful: $Z = 1/Y = \\frac{0.30 - j0.40}{0.30^2 + 0.40^2} = 1.20 - j1.60\\,\\Omega$. Thus $Q = I^2 X = 4.0^2(-1.60) = -25.6\\text{ var}$ (negative because $+j0.40\\text{ S}$ is capacitive!). Using $+25.6\\text{ var}$ flips the capacitive sign, and using $I^2 B$ directly gives $+6.4\\text{ var}$ or $-6.4\\text{ var}$.",
      "calculatorTip": "Given $I$ and $Y$: convert $Z = 1/Y$ first, then $S = I^2 Z = I^2 R + j I^2 X$. (Only use $V^2 Y^*$ when **voltage** $V$ is given!)",
      "trap": "Plugging $I^2 B$ instead of $V^2 B$ or forgetting the minus sign in $Z = 1/(G+jB)$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-154",
      "number": 154,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Computation",
      "twistType": "Power Factor Correction Capacitor Sizing",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "pf-correction",
        "kvar",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-pow-07",
      "prompt": "A $500\\text{ kVA}$ industrial load operates at $0.70$ lagging power factor. How many capacitive kVAR must be added in parallel to raise the power factor to $0.95$ lagging?",
      "choices": [
        "$357.1\\text{ kVAR}$",
        "$242.0\\text{ kVAR}$",
        "$193.6\\text{ kVAR}$",
        "$115.0\\text{ kVAR}$"
      ],
      "answerIndex": 1,
      "solution": "Real power stays constant at $P = S\\cdot\\text{pf}_1 = 500(0.70) = 350\\text{ kW}$. Initial reactive power is $Q_1 = P\\tan(\\arccos 0.70) = 357.1\\text{ kVAR}$; target reactive power is $Q_2 = P\\tan(\\arccos 0.95) = 115.0\\text{ kVAR}$. Required capacitor bank: $Q_C = Q_1 - Q_2 = 242.0\\text{ kVAR}$. Reporting $357.1\\text{ kVAR}$ corrects all the way to unity ($1.00$), and $115.0\\text{ kVAR}$ is the remaining $Q_2$.",
      "calculatorTip": "Always anchor on constant real power $P = S_1 \\cdot \\text{pf}_1$, then compute $Q_C = P(\\tan\\theta_1 - \\tan\\theta_2)$.",
      "trap": "Multiplying $S_1 = 500\\text{ kVA}$ by $(\\tan\\theta_1 - \\tan\\theta_2)$ instead of $P = 350\\text{ kW}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-155",
      "number": 155,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Computation",
      "twistType": "Additional Unity-PF Load Capacity (April 2026 Lead)",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "complex-power",
        "transformer",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-pow-08",
      "prompt": "A $100\\text{ kVA}$ transformer already carries a $60\\text{ kW}$ load at $0.80$ lagging power factor. How many additional kilowatts of purely resistive (unity-PF) load can be added before the transformer reaches its $100\\text{ kVA}$ rating?",
      "choices": [
        "$25.00\\text{ kW}$",
        "$40.00\\text{ kW}$",
        "$89.30\\text{ kW}$",
        "$29.30\\text{ kW}$"
      ],
      "answerIndex": 3,
      "solution": "The existing load has $S_1 = 60/0.80 = 75\\text{ kVA}$ and $Q_1 = 60\\tan(\\arccos 0.80) = 45\\text{ kVAR}$. Because the added load is unity-PF ($Q_{\\text{add}} = 0$), total $Q = 45\\text{ kVAR}$ stays fixed. At $S_{\\max} = 100\\text{ kVA}$, $P_{\\text{total}} = \\sqrt{100^2 - 45^2} = 89.30\\text{ kW}$, so $P_{\\text{add}} = 89.30 - 60 = 29.30\\text{ kW}$. Subtracting $100 - 60 = 40.00\\text{ kW}$ or $100 - 75 = 25.00\\text{ kW}$ adds scalars instead of vectors.",
      "calculatorTip": "Draw the power triangle: $Q = 45\\text{ kVAR}$ is fixed, $S = 100\\text{ kVA}$ is the hypotenuse, so $P_{\\text{total}} = \\sqrt{S^2 - Q^2}$.",
      "trap": "Subtracting $100\\text{ kVA} - 75\\text{ kVA} = 25\\text{ kW}$ underestimates capacity because the new load adds at $0^\\circ$, not at $\\arccos(0.8)$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-156",
      "number": 156,
      "subtopic": "Complex Power, Reactive Power & PF Correction",
      "category": "Computation",
      "twistType": "Maximum AC Power Transfer",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "max-power",
        "ac-circuits"
      ],
      "variantGroupId": "vg-c2-pow-09",
      "prompt": "An AC source with $V_{\\text{th}} = 100\\text{ V}_{\\text{rms}}$ and $Z_{\\text{th}} = 6.0 + j8.0\\,\\Omega$ feeds a fully adjustable complex load $Z_L = R_L + jX_L$. Find the maximum average power $P_{\\max}$ deliverable to the load.",
      "choices": [
        "$416.7\\text{ W}$",
        "$312.5\\text{ W}$",
        "$250.0\\text{ W}$",
        "$156.3\\text{ W}$"
      ],
      "answerIndex": 0,
      "solution": "For maximum power transfer, choose $Z_L = Z_{\\text{th}}^* = 6.0 - j8.0\\,\\Omega$. The $+j8.0$ and $-j8.0$ reactances cancel completely, leaving $P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{100^2}{4(6.0)} = 416.7\\text{ W}$. Using $|Z_{\\text{th}}| = 10\\,\\Omega$ in $V^2/(4|Z|)$ gives $250.0\\text{ W}$ (which isn't even the resistive-only max power, $312.5\\text{ W}$!).",
      "calculatorTip": "Once $Z_L = Z_{\\text{th}}^*$, reactance vanishes and $P_{\\max} = V_{\\text{th,rms}}^2 / (4 R_{\\text{th}})$ just like DC!",
      "trap": "Plugging $|Z_{\\text{th}}| = 10\\,\\Omega$ instead of $R_{\\text{th}} = 6\\,\\Omega$ into $V^2/(4R)$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Complex Power, Reactive Power & PF Correction"
      ]
    },
    {
      "id": "w2ee1-157",
      "number": 157,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Concept/Twist",
      "twistType": "Dot Convention Sign Rule",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "dot-convention"
      ],
      "variantGroupId": "vg-c2-mut-01",
      "prompt": "Two magnetically coupled coils have mutual inductance $M$. If current $i_1$ **enters** the dotted terminal of Coil $1$ and current $i_2$ **leaves** the dotted terminal of Coil $2$, what is the sign of the mutual voltage term $M\\frac{di}{dt}$ relative to the self-inductance drop $L\\frac{di}{dt}$?",
      "choices": [
        "Always $+M$ in series and $-M$ in parallel.",
        "Opposing ($-M$), since one enters and one leaves a dot.",
        "Zero, because currents in opposite dot directions cancel $M$ to zero.",
        "Aiding ($+M$), because both currents are positive."
      ],
      "answerIndex": 1,
      "solution": "By the dot convention: if both currents **enter** (or both **leave**) their respective dotted terminals, their fluxes aid and the mutual term has the **same sign** ($+M$) as the self term. If one enters a dot and the other leaves a dot, their fluxes oppose and the mutual term is **negative** ($-M$).",
      "calculatorTip": "Same dot side (both enter OR both leave) $= +M$ (aiding). Opposite dot sides (one in, one out) $= -M$ (opposing).",
      "trap": "Thinking 'both leave' gives $-M$—both leaving is identical to both entering ($+M$, aiding)!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-158",
      "number": 158,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Concept/Twist",
      "twistType": "Coupling Coefficient Bounds",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "coupling"
      ],
      "variantGroupId": "vg-c2-mut-02",
      "prompt": "Can two coils with self-inductances $L_1 = 40\\text{ mH}$ and $L_2 = 10\\text{ mH}$ physically have a mutual inductance of $M = 25\\text{ mH}$?",
      "choices": [
        "Yes, if the coils are connected series-aiding.",
        "Yes, because $25\\text{ mH}$ is less than $L_1 = 40\\text{ mH}$.",
        "No, because $M$ can never exceed the smaller inductance $L_2 = 10\\text{ mH}$.",
        "No, since $M_{\\max} = \\sqrt{L_1 L_2} = 20\\text{ mH}$ ($k \\le 1$)."
      ],
      "answerIndex": 3,
      "solution": "Stored magnetic energy $W = \\frac{1}{2}L_1 i_1^2 + \\frac{1}{2}L_2 i_2^2 \\pm M i_1 i_2$ must remain $\\ge 0$ for all currents, which requires $M \\le \\sqrt{L_1 L_2} = \\sqrt{40\\times 10} = 20\\text{ mH}$ (coupling coefficient $k = M/\\sqrt{L_1 L_2} \\le 1$). Note that $M$ CAN exceed the smaller $L_2$ ($20 > 10$), just never $\\sqrt{L_1 L_2}$.",
      "calculatorTip": "Physical upper bound: $k = \\frac{M}{\\sqrt{L_1 L_2}} \\le 1 \\implies M \\le \\sqrt{L_1 L_2}$.",
      "trap": "Assuming $M \\le L_2$ (too strict) or $M \\le L_1$ (violates energy conservation).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-159",
      "number": 159,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Concept/Twist",
      "twistType": "Reflected Impedance Sign",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "reflected-impedance"
      ],
      "variantGroupId": "vg-c2-mut-03",
      "prompt": "In a coupled-coil transformer where the secondary has total loop impedance $Z_2 = R_2 + j\\omega L_2$ (inductive), what kind of reactance does the reflected impedance $Z_r = \\frac{\\omega^2 M^2}{Z_2}$ add to the primary?",
      "choices": [
        "Purely resistive ($+R$) with zero reactive component",
        "Negative resistance ($-R$) that supplies power to the primary",
        "Capacitive ($-j$), because $1/Z_2$ conjugates the angle",
        "Inductive ($+j$) reactance, because $M$ is inductive"
      ],
      "answerIndex": 2,
      "solution": "Reflected impedance is $Z_r = \\frac{\\omega^2 M^2}{R_2 + j\\omega L_2} = \\frac{\\omega^2 M^2 (R_2 - j\\omega L_2)}{R_2^2 + \\omega^2 L_2^2}$. Because $Z_2$ is in the denominator, an inductive secondary reflects a **capacitive** ($-j$) reactance back into the primary, reducing total primary reactance! Also note $Z_r$ is independent of the dot placement.",
      "calculatorTip": "Reflected impedance $Z_r = \\omega^2 M^2 / Z_2$ always flips the sign of the secondary's reactance AND ignores dot orientation.",
      "trap": "Thinking an inductive secondary reflects $+j$ reactance back to the primary.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-160",
      "number": 160,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Concept/Twist",
      "twistType": "Parallel Coupled Coils Trap",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "parallel"
      ],
      "variantGroupId": "vg-c2-mut-04",
      "prompt": "Two coupled coils ($L_1, L_2, M$) are connected in **parallel** (aiding). Why is the equivalent inductance $L_{\\text{eq}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 - 2M}$ NOT simply $(L_1+M)\\parallel(L_2+M)$?",
      "choices": [
        "Because in parallel, the two coils carry different currents $i_1 \\neq i_2$, whereas $(L_1+M)$ assumes $i_1 = i_2$.",
        "Because parallel aiding coils always have $L_{\\text{eq}} = L_1 + L_2 + 2M$.",
        "Because $M^2$ must be added in the numerator instead of subtracted.",
        "Because mutual inductance $M$ becomes zero when coils are wired in parallel."
      ],
      "answerIndex": 0,
      "solution": "In **series**, $i_1 = i_2 = i$, giving $L_{\\text{eq}} = L_1 + L_2 \\pm 2M$. In **parallel**, $v_1 = v_2 = v$ while $i_1 \\neq i_2$, so solving the $2\\times 2$ inductance matrix gives $L_{\\text{eq}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}$ ($-2M$ for aiding, $+2M$ for opposing).",
      "calculatorTip": "Series aiding/opposing: $L_1 + L_2 \\pm 2M$. Parallel aiding/opposing: $\\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}$.",
      "trap": "Using $L_1 + L_2 + 2M$ or $(L_1+M)\\parallel(L_2+M)$ for parallel coupled coils.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-161",
      "number": 161,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Concept/Twist",
      "twistType": "T-Equivalent Circuit for Coupled Coils",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "t-equivalent"
      ],
      "variantGroupId": "vg-c2-mut-05",
      "prompt": "When converting two conductively-connected coupled coils (both currents entering dots) into a conductively-coupled T-equivalent network ($L_a, L_b$ in the top arms and $L_c$ in the shunt leg), what are the three inductances?",
      "choices": [
        "$L_a = L_1 - 2M,\\; L_b = L_2 - 2M,\\; L_c = 2M$",
        "$L_a = L_1 + M,\\; L_b = L_2 + M,\\; L_c = -M$",
        "$L_a = L_1,\\; L_b = L_2,\\; L_c = M$",
        "$L_a = L_1 - M,\\; L_b = L_2 - M,\\; L_c = M$"
      ],
      "answerIndex": 3,
      "solution": "In the T-equivalent (aiding dots): $L_a = L_1 - M$, $L_b = L_2 - M$, and shunt $L_c = M$. Check: loop 1 self-inductance $= L_a + L_c = (L_1 - M) + M = L_1$, loop 2 $= L_b + L_c = L_2$, and shared shunt $= M$! (Note: one arm can even be negative if $M > L_1$, which is valid mathematically.)",
      "calculatorTip": "Verify any T-equivalent by checking $L_a + L_c = L_1$, $L_b + L_c = L_2$, and $L_c = \\pm M$.",
      "trap": "Writing $L_1 + M$ and $L_2 + M$ for aiding coils doubles-counts $M$ in the self-inductance check.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-162",
      "number": 162,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Computation",
      "twistType": "Mutual Inductance from Aiding & Opposing (April 2026 Lead)",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-mut-06",
      "prompt": "Two coils connected in series-aiding have a total inductance of $52.0\\text{ mH}$, and when one coil is reversed (series-opposing) the total inductance drops to $20.0\\text{ mH}$. Find the mutual inductance $M$.",
      "choices": [
        "$16.0\\text{ mH}$",
        "$36.0\\text{ mH}$",
        "$8.0\\text{ mH}$",
        "$18.0\\text{ mH}$"
      ],
      "answerIndex": 2,
      "solution": "Since $L_{\\text{aid}} = L_1 + L_2 + 2M = 52.0\\text{ mH}$ and $L_{\\text{opp}} = L_1 + L_2 - 2M = 20.0\\text{ mH}$, subtracting eliminates $(L_1+L_2)$: $L_{\\text{aid}} - L_{\\text{opp}} = 4M = 32.0\\text{ mH} \\implies M = 8.0\\text{ mH}$. Dividing by $2$ instead of $4$ gives $16.0\\text{ mH}$, and averaging $(52+20)/2 = 36.0\\text{ mH}$ gives $(L_1+L_2)$ instead of $M$.",
      "calculatorTip": "Remember the factor of **$4$**: $M = \\frac{L_{\\text{aid}} - L_{\\text{opp}}}{4}$, while $L_1 + L_2 = \\frac{L_{\\text{aid}} + L_{\\text{opp}}}{2}$.",
      "trap": "Dividing $(L_{\\text{aid}} - L_{\\text{opp}})$ by $2$ instead of $4$ doubles $M$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-163",
      "number": 163,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Computation",
      "twistType": "Coupling Coefficient",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "coupling"
      ],
      "variantGroupId": "vg-c2-mut-07",
      "prompt": "Two coupled coils have self-inductances $L_1 = 40\\text{ mH}$ and $L_2 = 90\\text{ mH}$, with mutual inductance $M = 45\\text{ mH}$. Calculate the coefficient of coupling $k$.",
      "choices": [
        "$0.75$",
        "$0.89$",
        "$0.50$",
        "$0.69$"
      ],
      "answerIndex": 0,
      "solution": "Coefficient of coupling is $k = \\frac{M}{\\sqrt{L_1 L_2}} = \\frac{45}{\\sqrt{40\\times 90}} = \\frac{45}{60} = 0.75$. Dividing by the arithmetic mean $(40+90)/2 = 65$ gives $0.69$, dividing by $L_2 = 90$ gives $0.50$, and forgetting the square root gives an unphysical ratio.",
      "calculatorTip": "Use the **geometric mean** $\\sqrt{L_1 L_2}$ in the denominator of $k = M/\\sqrt{L_1 L_2}$.",
      "trap": "Using the arithmetic mean $(L_1+L_2)/2$ instead of $\\sqrt{L_1 L_2}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-164",
      "number": 164,
      "subtopic": "Mutual Inductance & Coupled Coils",
      "category": "Computation",
      "twistType": "Stored Energy in Coupled Coils",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "mutual-inductance",
        "energy"
      ],
      "variantGroupId": "vg-c2-mut-08",
      "prompt": "Two coils ($L_1 = 0.40\\text{ H}, L_2 = 0.80\\text{ H}, M = 0.30\\text{ H}$) carry $i_1 = 5.0\\text{ A}$ **entering** the dotted terminal of Coil $1$ and $i_2 = 2.0\\text{ A}$ **leaving** the dotted terminal of Coil $2$. Find the total magnetic energy stored.",
      "choices": [
        "$6.6\\text{ J}$",
        "$3.6\\text{ J}$",
        "$9.6\\text{ J}$",
        "$0.6\\text{ J}$"
      ],
      "answerIndex": 1,
      "solution": "Because $i_1$ enters a dot and $i_2$ leaves a dot, the mutual term is negative: $W = \\frac{1}{2}L_1 i_1^2 + \\frac{1}{2}L_2 i_2^2 - M i_1 i_2 = 0.5(0.40)(25) + 0.5(0.80)(4) - 0.30(5.0)(2.0) = 5.0 + 1.6 - 3.0 = 3.6\\text{ J}$. Using $+M i_1 i_2$ gives $9.6\\text{ J}$, omitting $M$ gives $6.6\\text{ J}$, and putting an extra $\\frac{1}{2}$ on $M i_1 i_2$ gives $5.1\\text{ J}$.",
      "calculatorTip": "Notice there is NO $\\frac{1}{2}$ in front of $M i_1 i_2$ (because the two mutual terms $\\frac{1}{2}M i_1 i_2 + \\frac{1}{2}M i_2 i_1$ combine into $M i_1 i_2$).",
      "trap": "Multiplying $M i_1 i_2$ by $\\frac{1}{2}$ or using $+M$ when one current leaves its dot.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Mutual Inductance & Coupled Coils"
      ]
    },
    {
      "id": "w2ee1-165",
      "number": 165,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Concept/Twist",
      "twistType": "Inductor & Capacitor Continuity at t=0+",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "transients",
        "initial-conditions"
      ],
      "variantGroupId": "vg-c2-tr-01",
      "prompt": "In a switching transient at $t = 0$, which quantities CANNOT change instantaneously (absent impulses) across the switching instant $0^- \\to 0^+$?",
      "choices": [
        "Capacitor voltage $v_C$ and inductor current $i_L$",
        "Both voltage and current of an inductor",
        "Resistor voltage $v_R$ and capacitor current $i_C$",
        "Capacitor current $i_C$ and inductor voltage $v_L$"
      ],
      "answerIndex": 0,
      "solution": "Because $i_C = C\\frac{dv_C}{dt}$ and $v_L = L\\frac{di_L}{dt}$, an instantaneous jump in $v_C$ or $i_L$ would require infinite current or infinite voltage. Thus $v_C(0^+) = v_C(0^-)$ and $i_L(0^+) = i_L(0^-)$, while $i_C, v_L,$ and $v_R$ CAN jump instantaneously at $t = 0^+$.",
      "calculatorTip": "Continuity rule: $v_C(0^+) = v_C(0^-)$ and $i_L(0^+) = i_L(0^-)$. Everything else can jump!",
      "trap": "Assuming inductor voltage $v_L$ or capacitor current $i_C$ stays continuous across a switch closing.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-166",
      "number": 166,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Concept/Twist",
      "twistType": "DC Steady-State vs Initial State",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "transients",
        "steady-state"
      ],
      "variantGroupId": "vg-c2-tr-02",
      "prompt": "After a DC circuit has reached steady state ($t \\to \\infty$), how do ideal inductors and ideal capacitors behave?",
      "choices": [
        "Inductor acts as an open circuit; capacitor acts as a short circuit.",
        "Inductor acts as a short circuit ($v_L = 0$); capacitor acts as an open circuit ($i_C = 0$).",
        "Both act as open circuits at DC steady state.",
        "Both act as short circuits at DC steady state."
      ],
      "answerIndex": 1,
      "solution": "At DC steady state, all time derivatives are zero: $v_L = L\\frac{di_L}{dt} = 0$ (short circuit) and $i_C = C\\frac{dv_C}{dt} = 0$ (open circuit). By contrast, an **uncharged** capacitor at $t = 0^+$ acts momentarily like a short ($v_C = 0$), and an unenergized inductor at $t = 0^+$ acts momentarily like an open ($i_L = 0$).",
      "calculatorTip": "DC steady state ($t\\to\\infty$): $L \\to$ short, $C \\to$ open. Unenergized at $t=0^+$: $L \\to$ open, $C \\to$ short.",
      "trap": "Confusing $t=0^+$ unenergized behavior with $t\\to\\infty$ steady-state behavior.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-167",
      "number": 167,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Concept/Twist",
      "twistType": "Second-Order RLC Damping Regimes",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "rlc-transient",
        "damping"
      ],
      "variantGroupId": "vg-c2-tr-03",
      "prompt": "In a source-free series RLC circuit, $\\alpha = \\frac{R}{2L}$ is the Neper frequency and $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ is the undamped resonant frequency. Which condition produces an **underdamped** (oscillatory) transient?",
      "choices": [
        "$\\alpha = \\omega_0$ (exact critical boundary)",
        "$R = \\infty$ (open circuit)",
        "$\\alpha > \\omega_0$ (large $R$, so $R > 2\\sqrt{L/C}$)",
        "$\\alpha < \\omega_0$ (small $R$, so $R < 2\\sqrt{L/C}$)"
      ],
      "answerIndex": 3,
      "solution": "When $\\alpha < \\omega_0$, the characteristic roots $s = -\\alpha \\pm \\sqrt{\\alpha^2 - \\omega_0^2}$ are complex conjugates, giving damped sinusoidal oscillations at $\\omega_d = \\sqrt{\\omega_0^2 - \\alpha^2}$. $\\alpha > \\omega_0$ is overdamped (two decaying exponentials), and $\\alpha = \\omega_0$ is critically damped (fastest non-oscillatory decay).",
      "calculatorTip": "Series RLC: $\\alpha = R/(2L)$ so small $R$ gives $\\alpha < \\omega_0$ (oscillatory). Parallel RLC: $\\alpha = 1/(2RC)$ so **large** $R$ gives $\\alpha < \\omega_0$!",
      "trap": "Applying the series-RLC 'small $R$ = underdamped' rule to a **parallel** RLC circuit (where small $R$ means heavy damping!).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-168",
      "number": 168,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Concept/Twist",
      "twistType": "Series vs Parallel Resonance Impedance",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "resonance",
        "impedance"
      ],
      "variantGroupId": "vg-c2-tr-04",
      "prompt": "At the exact resonant frequency $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$, how do a **series** RLC circuit and an ideal **parallel** RLC circuit behave at their input terminals?",
      "choices": [
        "Both show minimum impedance $Z = R$ at resonance.",
        "Both show purely reactive impedance at resonance.",
        "Series RLC shows minimum impedance ($Z = R$, max current); parallel RLC shows maximum impedance ($Z = R$, min line current).",
        "Series RLC shows maximum impedance while parallel RLC shows minimum impedance."
      ],
      "answerIndex": 2,
      "solution": "At $f = f_0$, $X_L = X_C$: in **series**, $+jX_L$ and $-jX_C$ cancel to give minimum $Z = R$ (max current, voltage magnification $Q V_s$ across $L$ and $C$). In **parallel**, $+jB_C$ and $-jB_L$ cancel to give minimum admittance $Y = 1/R$, i.e. maximum impedance $Z = R$ (min line current, current magnification $Q I_s$ inside the $L$–$C$ tank).",
      "calculatorTip": "Series resonance = acceptor (min $Z$, max $I$, voltage gain $Q$). Parallel resonance = rejector (max $Z$, min $I$, current gain $Q$).",
      "trap": "Mixing up series voltage magnification with parallel current magnification.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-169",
      "number": 169,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Concept/Twist",
      "twistType": "Resonance Bandwidth & Quality Factor Q",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "resonance",
        "quality-factor"
      ],
      "variantGroupId": "vg-c2-tr-05",
      "prompt": "A series RLC bandpass circuit resonates at $f_0 = 10\\text{ kHz}$ with quality factor $Q = 25$. If you double the resistance $R$ while keeping $L$ and $C$ unchanged, what happens to $f_0$, $Q$, and bandwidth $BW$?",
      "choices": [
        "$f_0$ doubles, $Q$ doubles, and $BW$ stays constant.",
        "$f_0$ stays $10\\text{ kHz}$, $Q$ doubles to $50$, and $BW$ halves.",
        "$f_0$ stays $10\\text{ kHz}$, $Q$ halves to $12.5$, $BW$ doubles.",
        "Both $f_0$ and $BW$ halve."
      ],
      "answerIndex": 2,
      "solution": "Resonant frequency $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ is independent of $R$. In a series RLC circuit, $Q = \\frac{\\omega_0 L}{R}$, so doubling $R$ halves $Q$ (from $25$ to $12.5$), which doubles the half-power bandwidth $BW = f_0/Q = R/(2\\pi L)$.",
      "calculatorTip": "For **series** RLC: $BW = \\frac{R}{2\\pi L}$ and $Q = \\frac{f_0}{BW}$—higher $R$ means lower $Q$ and wider bandwidth.",
      "trap": "Thinking $R$ shifts $f_0$ or that higher $R$ sharpens (narrows) a series resonance peak.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-170",
      "number": 170,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Computation",
      "twistType": "First-Order RC Transient with Initial Charge",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "rc-transient",
        "time-constant"
      ],
      "variantGroupId": "vg-c2-tr-06",
      "prompt": "A $50\\,\\mu\\text{F}$ capacitor initially charged to $v_C(0^-) = 4.0\\text{ V}$ is connected at $t = 0$ through a $10\\text{ k}\\Omega$ resistor to a $24\\text{ V}$ DC source. Find $v_C(t)$ at $t = 0.50\\text{ s}$.",
      "choices": [
        "$12.64\\text{ V}$",
        "$15.17\\text{ V}$",
        "$20.00\\text{ V}$",
        "$16.64\\text{ V}$"
      ],
      "answerIndex": 3,
      "solution": "Time constant is $\\tau = RC = (10\\times 10^3)(50\\times 10^{-6}) = 0.50\\text{ s}$. Using the universal step-response formula $v_C(t) = v_C(\\infty) + [v_C(0^+) - v_C(\\infty)]e^{-t/\\tau}$: $v_C(0.50) = 24 + (4.0 - 24)e^{-1} = 24 - 20(0.3679) = 16.64\\text{ V}$. Ignoring the initial $4.0\\text{ V}$ gives $24(1-e^{-1}) = 15.17\\text{ V}$, and subtracting $4$ wrongly gives $12.64\\text{ V}$.",
      "calculatorTip": "Always use the general template $x(t) = x(\\infty) + [x(0^+) - x(\\infty)]e^{-t/\\tau}$—it handles nonzero initial conditions automatically.",
      "trap": "Using $V_s(1 - e^{-t/\\tau})$ when the capacitor starts with a nonzero initial voltage $4.0\\text{ V}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-171",
      "number": 171,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Computation",
      "twistType": "RL Current Rise",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "rl-transient",
        "time-constant"
      ],
      "variantGroupId": "vg-c2-tr-07",
      "prompt": "A $30\\text{ V}$ DC source is switched at $t = 0$ onto a series $R$-$L$ coil with $R = 6.0\\,\\Omega$ and $L = 0.30\\text{ H}$ (initially zero current). Compute the coil current at $t = 0.10\\text{ s}$.",
      "choices": [
        "$4.32\\text{ A}$",
        "$3.16\\text{ A}$",
        "$5.00\\text{ A}$",
        "$0.68\\text{ A}$"
      ],
      "answerIndex": 0,
      "solution": "Time constant is $\\tau = L/R = 0.30/6.0 = 0.050\\text{ s}$, and steady-state current is $I_\\infty = 30/6.0 = 5.0\\text{ A}$. At $t = 0.10\\text{ s} = 2\\tau$, $i_L(0.10) = 5.0(1 - e^{-2}) = 5.0(0.8647) = 4.32\\text{ A}$. Evaluating at $1\\tau$ gives $3.16\\text{ A}$, computing $5e^{-2}$ gives $0.68\\text{ A}$, and $5.00\\text{ A}$ is the $t\\to\\infty$ limit.",
      "calculatorTip": "For RL circuits, $\\tau = L/R_{\\text{th}}$ (not $RL$!); check $t/\\tau = 2$ before punching $e^{-t/\\tau}$.",
      "trap": "Multiplying $R \\times L$ instead of $L/R$ for $\\tau$, or computing $I_\\infty e^{-t/\\tau}$ instead of $I_\\infty(1 - e^{-t/\\tau})$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-172",
      "number": 172,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Computation",
      "twistType": "Series RLC Resonant Frequency (April 2026 Lead)",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "resonance",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-tr-08",
      "prompt": "A series RLC circuit has $R = 10\\,\\Omega$, $L = 0.10\\text{ H}$, and $C = 40\\,\\mu\\text{F}$. Calculate its resonant frequency $f_0$ in hertz.",
      "choices": [
        "$159.2\\text{ Hz}$",
        "$79.58\\text{ Hz}$",
        "$500.0\\text{ Hz}$",
        "$39.79\\text{ Hz}$"
      ],
      "answerIndex": 1,
      "solution": "Resonant frequency is $f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{(0.10)(40\\times 10^{-6})}} = \\frac{1}{2\\pi(0.002)} = 79.58\\text{ Hz}$. Notice $R = 10\\,\\Omega$ does not affect $f_0$. Forgetting $2\\pi$ gives $\\omega_0 = 500.0\\text{ rad/s}$, and miscalculating $\\sqrt{4\\times 10^{-6}}$ gives $39.79\\text{ Hz}$ or $159.2\\text{ Hz}$.",
      "calculatorTip": "Keep $\\omega_0 = 1/\\sqrt{LC}$ (rad/s) and $f_0 = \\omega_0/(2\\pi)$ (Hz) strictly distinct.",
      "trap": "Reporting $\\omega_0 = 500\\text{ rad/s}$ without dividing by $2\\pi$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-173",
      "number": 173,
      "subtopic": "RL/RC/RLC Transients & Resonance",
      "category": "Computation",
      "twistType": "Resonance Q and Bandwidth",
      "sourceTag": "EE 04 · AC Circuits & Resonance",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "resonance",
        "quality-factor",
        "bandwidth"
      ],
      "variantGroupId": "vg-c2-tr-09",
      "prompt": "A series RLC circuit has $R = 5.0\\,\\Omega$, $L = 25\\text{ mH}$, and $C = 10\\,\\mu\\text{F}$. Find its quality factor $Q$ and half-power bandwidth $BW$ in hertz.",
      "choices": [
        "$Q = 0.10,\\; BW = 31.83\\text{ Hz}$",
        "$Q = 10.0,\\; BW = 31.83\\text{ Hz}$",
        "$Q = 10.0,\\; BW = 200.0\\text{ Hz}$",
        "$Q = 20.0,\\; BW = 15.92\\text{ Hz}$"
      ],
      "answerIndex": 1,
      "solution": "First find $\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{(0.025)(10\\times 10^{-6})}} = 2{,}000\\text{ rad/s}$ ($f_0 = 318.31\\text{ Hz}$). Then $Q = \\frac{\\omega_0 L}{R} = \\frac{2000(0.025)}{5.0} = 10.0$, and $BW = \\frac{f_0}{Q} = \\frac{318.31}{10.0} = 31.83\\text{ Hz}$ (equivalently $\\frac{R}{2\\pi L}$). Reporting $R/L = 200.0$ gives $\\text{rad/s}$ instead of $\\text{Hz}$, and inverting $Q$ gives $0.10$.",
      "calculatorTip": "Quick check: $BW(\\text{Hz}) = \\frac{R}{2\\pi L}$ does not even require finding $C$ or $f_0$!",
      "trap": "Confusing angular bandwidth $\\Delta\\omega = R/L$ (rad/s) with cyclic bandwidth $BW = R/(2\\pi L)$ (Hz).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "RL/RC/RLC Transients & Resonance"
      ]
    },
    {
      "id": "w2ee1-174",
      "number": 174,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Concept/Twist",
      "twistType": "Unbalanced 3-Phase Connection (April 2026 Lead)",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "3-phase",
        "unbalanced",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-3p-01",
      "prompt": "To supply an **unbalanced** three-phase load so that each phase receives a stable, fixed phase voltage regardless of load imbalance, which connection is used?",
      "choices": [
        "4-wire Wye ($Y$) with solid neutral",
        "3-wire floating-neutral Wye ($Y$)",
        "3-wire Wye with an open neutral fuse",
        "Open-Delta ($V$–$V$) without neutral"
      ],
      "answerIndex": 0,
      "solution": "In a **4-wire Wye** system, the neutral wire ties the load star point directly to the source neutral, carrying the unbalanced neutral current $I_N = I_A + I_B + I_C$ and locking every phase voltage at $V_L/\\sqrt{3}$. Removing the neutral (3-wire floating Y) causes severe **neutral shift** and overvoltage on lightly loaded phases.",
      "calculatorTip": "4-wire Wye = stable phase voltages under unbalanced single-phase loads; 3-wire Y = floating neutral shifts when unbalanced.",
      "trap": "Using a 3-wire floating Wye for unbalanced single-phase lighting loads risks burning out equipment on the lightly loaded phase.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-175",
      "number": 175,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Zero Reading (April 2026 Lead)",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "two-wattmeter",
        "power-factor",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-3p-02",
      "prompt": "In the two-wattmeter method measuring a balanced 3-phase load, Wattmeter $1$ reads $+40\\text{ kW}$ while Wattmeter $2$ reads **exactly zero** ($0\\text{ kW}$). What is the load's power factor?",
      "choices": [
        "$\\text{pf} = 1.00$ ($\\theta = 0^\\circ$)",
        "$\\text{pf} = 0.866$ ($\\theta = \\pm 30^\\circ$)",
        "$\\text{pf} = 0.50$ ($\\theta = \\pm 60^\\circ$)",
        "$\\text{pf} = 0.00$ ($\\theta = \\pm 90^\\circ$)"
      ],
      "answerIndex": 2,
      "solution": "From $W_1 = V_L I_L \\cos(30^\\circ - \\theta)$ and $W_2 = V_L I_L \\cos(30^\\circ + \\theta)$, one wattmeter reads zero when $30^\\circ + \\theta = 90^\\circ \\implies \\theta = 60^\\circ$ (or $-60^\\circ$), giving $\\text{pf} = \\cos(\\pm 60^\\circ) = 0.50$. At $\\text{pf}=1.0$, $W_1 = W_2$; at $\\text{pf}=0.866$, $W_1 = 2W_2$; at $\\text{pf}=0$, $W_1 = -W_2$.",
      "calculatorTip": "Two-wattmeter landmarks: $\\text{pf}=1 \\implies W_1=W_2$; $\\text{pf}=0.866 \\implies W_1=2W_2$; $\\text{pf}=0.5 \\implies$ one is $0$; $\\text{pf}<0.5 \\implies$ one is negative; $\\text{pf}=0 \\implies W_1=-W_2$.",
      "trap": "Assuming $W_2 = 0$ means zero load power or $\\text{pf} = 0$—total power is still $W_1 + W_2 = 40\\text{ kW}$ at $\\text{pf} = 0.50$!",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-176",
      "number": 176,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Negative Reading Anomaly",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "two-wattmeter",
        "power-factor"
      ],
      "variantGroupId": "vg-c2-3p-03",
      "prompt": "When testing a lightly loaded 3-phase induction motor ($\\text{pf} = 0.30$ lagging) with two wattmeters, one wattmeter deflects **downscale** (negative). How do you obtain the true total 3-phase real power $P_T$?",
      "choices": [
        "Discard the downscale reading and take $P_T = W_1$ alone.",
        "Swap two supply phases to force both wattmeters positive.",
        "Reverse the coil leads and ADD both positive readings ($W_1 + |W_2|$).",
        "Reverse the potential (or current) coil leads of the negative-reading wattmeter, record it as $-W_2$, and compute $P_T = W_1 - |W_2|$."
      ],
      "answerIndex": 3,
      "solution": "Whenever $\\text{pf} < 0.50$ ($|\\theta| > 60^\\circ$), $\\cos(30^\\circ + |\\theta|)$ turns negative. Reversing one coil on the downscale meter lets you read its magnitude $|W_2|$ upscale, which MUST be **subtracted** from $W_1$: $P_T = W_1 + (-|W_2|)$. Adding $|W_2|$ overestimates real power.",
      "calculatorTip": "When $\\text{pf} < 0.5$: reverse one coil to read $|W_2|$, then **subtract** ($P_T = W_1 - |W_2|$)!",
      "trap": "Adding $|W_2|$ after reversing the wattmeter coil leads.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-177",
      "number": 177,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Concept/Twist",
      "twistType": "Delta vs Wye Power Ratio (3x Rule)",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "3-phase",
        "wye-delta"
      ],
      "variantGroupId": "vg-c2-3p-04",
      "prompt": "Three identical impedance coils $Z$ are first connected in **Wye** across a balanced $400\\text{ V}$ 3-phase line and draw $6\\text{ kW}$. If the same three coils are reconnected in **Delta** across the same $400\\text{ V}$ line, how much power do they draw?",
      "choices": [
        "$10.39\\text{ kW}$ ($\\sqrt{3}\\times$ the Wye power)",
        "$6\\text{ kW}$ (unchanged)",
        "$18\\text{ kW}$ ($3\\times$ the Wye power)",
        "$2\\text{ kW}$ ($1/3$ of the Wye power)"
      ],
      "answerIndex": 2,
      "solution": "In Wye, each coil sees phase voltage $V_p = V_L/\\sqrt{3}$. Reconnecting in Delta places full line voltage $V_L$ ($\\sqrt{3}\\times$ higher) across each coil, increasing each coil's power by $(\\sqrt{3})^2 = 3\\times$: $P_\\Delta = 3 P_Y = 3(6) = 18\\text{ kW}$ (and line current also triples!).",
      "calculatorTip": "Same three impedances on the same 3-phase line: $P_\\Delta = 3 P_Y$ and $I_{L,\\Delta} = 3 I_{L,Y}$.",
      "trap": "Multiplying by $\\sqrt{3}$ instead of $3$, or dividing by $3$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-178",
      "number": 178,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Concept/Twist",
      "twistType": "Two-Wattmeter Applicability to Unbalanced Loads",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "two-wattmeter",
        "blondel"
      ],
      "variantGroupId": "vg-c2-3p-05",
      "prompt": "According to Blondel's theorem, when does the two-wattmeter method accurately measure **total real power** $P_T = W_1 + W_2$ even if the 3-phase load is **unbalanced**?",
      "choices": [
        "In any 3-wire 3-phase system (balanced or unbalanced), as long as there is no fourth neutral wire.",
        "Only when the load is strictly balanced and purely resistive.",
        "Only when the power factor exceeds $0.50$.",
        "Only in a 4-wire Wye system with heavy neutral current."
      ],
      "answerIndex": 0,
      "solution": "Blondel's theorem states that $N - 1$ wattmeters measure true total real power in any $N$-wire system. Thus $2$ wattmeters measure exact $P_T = W_1 + W_2$ for ANY **3-wire** load (balanced or unbalanced, $\\Delta$ or floating $Y$). However, the $\\tan\\theta = \\sqrt{3}\\frac{W_1-W_2}{W_1+W_2}$ power-factor formula requires a **balanced** load.",
      "calculatorTip": "Two-wattmeter $P_T = W_1 + W_2$ works for ANY 3-wire load (balanced or unbalanced); PF formula requires balanced!",
      "trap": "Using two wattmeters on a **4-wire** unbalanced system (missing the 3rd wattmeter omits neutral-path power).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-179",
      "number": 179,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Computation",
      "twistType": "Two-Wattmeter Power & PF (April 2026 Lead)",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "two-wattmeter",
        "power-factor",
        "april2026-lead"
      ],
      "variantGroupId": "vg-c2-3p-06",
      "prompt": "Two wattmeters connected to a balanced 3-phase load read $W_1 = 20\\text{ kW}$ and $W_2 = 40\\text{ kW}$. Find the total 3-phase real power $P_T$ and the load power factor.",
      "choices": [
        "$P_T = 20\\text{ kW},\\; \\text{pf} = 0.866$",
        "$P_T = 60\\text{ kW},\\; \\text{pf} = 0.500$",
        "$P_T = 60\\text{ kW},\\; \\text{pf} = 0.945$",
        "$P_T = 60\\text{ kW},\\; \\text{pf} = 0.866$"
      ],
      "answerIndex": 3,
      "solution": "Total real power is $P_T = W_1 + W_2 = 20 + 40 = 60\\text{ kW}$. Power factor angle satisfies $\\tan\\theta = \\sqrt{3}\\frac{W_2 - W_1}{W_2 + W_1} = \\sqrt{3}\\frac{20}{60} = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$, so $\\text{pf} = \\cos 30^\\circ = 0.866$. Forgetting $\\sqrt{3}$ gives $\\tan\\theta = 1/3$ ($\\text{pf} = 0.949$), and confusing $W_2 = 2W_1$ with $W_1 = 0$ gives $0.500$.",
      "calculatorTip": "Quick landmark: whenever one wattmeter reads **twice** the other ($W_2 = 2W_1$, both positive), $\\text{pf} = \\cos 30^\\circ = 0.866$!",
      "trap": "Omitting $\\sqrt{3}$ in $\\tan\\theta = \\sqrt{3}\\frac{W_1 - W_2}{W_1 + W_2}$.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-180",
      "number": 180,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Computation",
      "twistType": "Balanced Delta Load Current & Power",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "3-phase",
        "delta"
      ],
      "variantGroupId": "vg-c2-3p-07",
      "prompt": "Three identical impedances $Z_\\Delta = 16.0 + j12.0\\,\\Omega$ are connected in **Delta** across a balanced $440\\text{ V}$ (line-to-line) 3-phase supply. Calculate the line current $I_L$ and total real power $P_T$.",
      "choices": [
        "$I_L = 38.11\\text{ A},\\; P_T = 29.04\\text{ kW}$",
        "$I_L = 38.11\\text{ A},\\; P_T = 23.23\\text{ kW}$",
        "$I_L = 12.70\\text{ A},\\; P_T = 7.74\\text{ kW}$",
        "$I_L = 22.00\\text{ A},\\; P_T = 23.23\\text{ kW}$"
      ],
      "answerIndex": 1,
      "solution": "In Delta, phase voltage equals line voltage ($V_p = 440\\text{ V}$) and $|Z_\\Delta| = \\sqrt{16^2+12^2} = 20.0\\,\\Omega$. Phase current is $I_p = 440/20.0 = 22.00\\text{ A}$, so line current is $I_L = \\sqrt{3} I_p = 38.11\\text{ A}$. Total real power is $P_T = 3 I_p^2 R_p = 3(22.0)^2(16.0) = 23.23\\text{ kW}$ (or $\\sqrt{3} V_L I_L \\cos\\theta$). Using $22.0\\text{ A}$ as $I_L$ forgets $\\sqrt{3}$, and dividing by $\\sqrt{3}$ treats Delta as Wye ($7.74\\text{ kW}$).",
      "calculatorTip": "In Delta: $V_p = V_L$ and $I_L = \\sqrt{3}I_p$; always compute per-phase $I_p$ first, then scale by $\\sqrt{3}$ for $I_L$ and $3$ for $P_T$.",
      "trap": "Dividing $V_L$ by $\\sqrt{3}$ for a Delta load gives Wye values ($1/3$ of true power).",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    },
    {
      "id": "w2ee1-181",
      "number": 181,
      "subtopic": "Three-Phase Systems & Two-Wattmeter Method",
      "category": "Computation",
      "twistType": "Unbalanced 4-Wire Wye Neutral Current",
      "sourceTag": "EE 05 · Transients & Polyphase",
      "prcTopic": "C. Electric Circuits 2 (AC, Transients & Polyphase)",
      "secondaryTags": [
        "3-phase",
        "unbalanced",
        "neutral-current"
      ],
      "variantGroupId": "vg-c2-3p-08",
      "prompt": "A balanced $381\\text{ V}$ line-to-line ($220\\text{ V}$ phase-to-neutral, positive ABC sequence) 4-wire Wye supply feeds three purely resistive loads: $R_A = 11.0\\,\\Omega$, $R_B = 22.0\\,\\Omega$, and $R_C = 22.0\\,\\Omega$. Find the magnitude of the neutral return current $|\\mathbf{I}_N|$.",
      "choices": [
        "$40.0\\text{ A}$",
        "$17.3\\text{ A}$",
        "$0.0\\text{ A}$",
        "$10.0\\text{ A}$"
      ],
      "answerIndex": 3,
      "solution": "Phase currents are $\\mathbf{I}_A = 220/11\\angle 0^\\circ = 20\\angle 0^\\circ\\text{ A}$, $\\mathbf{I}_B = 10\\angle -120^\\circ\\text{ A}$, and $\\mathbf{I}_C = 10\\angle +120^\\circ\\text{ A}$. Since $10\\angle -120^\\circ + 10\\angle +120^\\circ = -10\\angle 0^\\circ$, neutral current is $\\mathbf{I}_N = \\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C = 20 - 10 = 10.0\\text{ A}$. Adding magnitudes $20+10+10 = 40.0\\text{ A}$ ignores the $120^\\circ$ phasor angles, and $0.0\\text{ A}$ falsely assumes balanced phases.",
      "calculatorTip": "Always add $\\mathbf{I}_A + \\mathbf{I}_B + \\mathbf{I}_C$ as **phasors**, never as scalar magnitudes!",
      "trap": "Adding $20 + 10 + 10 = 40\\text{ A}$ without $120^\\circ$ phase angles.",
      "path": [
        "EE Professional Subjects",
        "DC & AC Circuits, Transients & Polyphase",
        "AC, Transients & Polyphase",
        "Three-Phase Systems & Two-Wattmeter Method"
      ]
    }
  ]
});
