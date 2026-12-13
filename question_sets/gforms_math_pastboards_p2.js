window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "gforms_math_pastboards_p2",
  "title": "G-Forms Math Past Boards & EDA/Numerical — Part 2 (Verified Practice)",
  "shortTitle": "G-Forms Math Pt 2",
  "subject": "Mathematics",
  "weekTag": "G-Forms Verified Practice",
  "recommendedMinutes": 120,
  "description": "100 independently verified Mathematics practice problems (from 141 raw candidates; 41 defective, mathematically unsound, ambiguous, or duplicate items quarantined) curated from Telegram community Google Forms (GF-MATH-07 through GF-MATH-14), covering Past Boards Algebra/Trig/Geometry & Advanced Math plus Numerical Methods & Engineering Data Analysis. Strictly for board-exam practice only — never an official PRC exam paper.",
  "codes": {
    "G-Forms Past Boards & Terms": "G-Forms Math Pt 2"
  },
  "questions": [
    {
      "id": "gfma2-001",
      "number": 1,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Computation",
      "twistType": "Right-Triangle Trig",
      "sourceTag": "G-Forms · GF-MATH-07 (GF-MATH-07-Q03)",
      "prompt": "From the top of a building, the angle of depression of the foot of a pole is $48^\\circ 10'$. From the foot of the building, the angle of elevation of the top of the pole is $18^\\circ 50'$. Both the building and the pole stand on level ground. If the height of the pole is $4\\text{ m}$, how high is the building?",
      "choices": [
        "$11.60\\text{ m}$",
        "$13.10\\text{ m}$",
        "$10.90\\text{ m}$",
        "$12.10\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Both triangles share the same horizontal ground distance $d$ between the foot of the building and the foot of the pole. First, use the smaller right triangle formed by the $4\\text{ m}$ pole and the elevation angle $18^\\circ 50'$: $$\\tan(18^\\circ 50') = \\frac{4}{d} \\implies d = \\frac{4}{\\tan(18^\\circ 50')} \\approx 11.7276\\text{ m}$$ Next, because the angle of depression from the building top equals the alternate-interior elevation angle at the foot of the pole ($48^\\circ 10'$), the building height $H$ is: $$H = d\\tan(48^\\circ 10') = 4\\,\\frac{\\tan(48^\\circ 10')}{\\tan(18^\\circ 50')} \\approx 13.1012\\text{ m} \\approx \\mathbf{13.10\\text{ m}}$$ (Correct answer: Choice B.)",
      "calculatorTip": "In DEGREE mode, type `4 * tan(48°10') / tan(18°50')` using the `° ' \"` DMS key—no need to convert minutes to decimals by hand!",
      "trap": "Choices D, C, and A result from rounding $d$ or the tangents too early (or misreading $48^\\circ 10'$ as $48.10^\\circ$ instead of $48 + 10/60 = 48.1667^\\circ$, which drops the result below $13.10\\text{ m}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-002",
      "number": 2,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Conic Locus Definition",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q04)",
      "prompt": "The locus of a point in a plane that moves so it is always equidistant from a fixed point is known as:",
      "choices": [
        "A hyperbola",
        "An ellipse",
        "A circle",
        "A parabola"
      ],
      "answerIndex": 2,
      "solution": "A **circle** is the set of all points $(x, y)$ in a plane lying at a constant distance $r$ (the radius) from one fixed center $(h, k)$, written $(x - h)^2 + (y - k)^2 = r^2$. Every point on the curve stays the exact same distance from that single fixed center. (Correct answer: Choice C.)",
      "calculatorTip": "One fixed point at constant distance = circle (in 2D) or sphere (in 3D); two fixed foci = ellipse (constant sum) or hyperbola (constant difference).",
      "trap": "Choice D (parabola) is equidistant from a point AND a line (directrix); Choice B (ellipse) keeps the sum of distances to two foci constant; Choice A (hyperbola) keeps the difference of distances to two foci constant.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-003",
      "number": 3,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Polar Sign Convention",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q05)",
      "prompt": "In the polar coordinate system, the polar angle $\\theta$ is positive when:",
      "choices": [
        "Measured clockwise",
        "Measured counterclockwise",
        "Measured at the terminal side of $\\theta$",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "By standard mathematical convention, polar angles start from the positive polar axis (the positive $x$-axis) and are **positive when measured counterclockwise** and negative when measured clockwise. (Correct answer: Choice B.)",
      "calculatorTip": "Picture an analog clock running backward: $0^\\circ$ at 3 o'clock, $+90^\\circ$ at 12 o'clock (counterclockwise = positive).",
      "trap": "Choice A (clockwise) gives a negative polar angle, Choice C merely names the ending ray rather than the direction of rotation, and Choice D fails because the counterclockwise rule is explicitly listed.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-004",
      "number": 4,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Plane Geometry Terms",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q07)",
      "prompt": "The planar region bounded by two concentric circles is called:",
      "choices": [
        "Circular disk",
        "Washer",
        "Annulus",
        "Ring"
      ],
      "answerIndex": 2,
      "solution": "In plane geometry, the flat donut-shaped region between two concentric circles of radii $R$ and $r$ ($R > r$) is formally called an **annulus**, with area $A = \\pi(R^2 - r^2)$. (Correct answer: Choice C.)",
      "calculatorTip": "Annulus area is simply outer circle minus inner circle: $A = \\pi(R^2 - r^2)$.",
      "trap": "Choice B (washer) is a mechanical hardware/calculus slang word rather than the formal Euclidean shape name; Choice D (ring) is colloquial or an algebraic structure; Choice A (circular disk) is a single solid circle with no hole.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-005",
      "number": 5,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Conic Locus Definition",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q08)",
      "prompt": "Which curve is defined as the set of all points in a plane the sum of whose distances from two fixed points is a constant (greater than the distance between the two points)?",
      "choices": [
        "Hyperbola",
        "Parabola",
        "Ellipse",
        "Circle"
      ],
      "answerIndex": 2,
      "solution": "An **ellipse** is the set of all points $P$ in a plane where $PF_1 + PF_2 = 2a$ (a constant greater than the distance $2c$ between the two foci $F_1$ and $F_2$). You can visualize this as pinning two ends of a slack string to two thumbtacks and tracing around them with a pencil pulled taut. (Correct answer: Choice C.)",
      "calculatorTip": "Sum of distances to two foci = **Ellipse** ($d_1 + d_2 = 2a$); absolute difference = **Hyperbola** ($|d_1 - d_2| = 2a$).",
      "trap": "Choice D (circle) uses only one center (the special case where the two foci merge); Choice A (hyperbola) keeps the difference of distances constant; Choice B (parabola) uses one focus and a straight directrix.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-006",
      "number": 6,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Curve Symmetry Test",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q09)",
      "prompt": "If an equation in $x$ and $y$ is unchanged when $-x$ is substituted for $x$, its curve is symmetric with respect to the:",
      "choices": [
        "Origin",
        "$x$-axis",
        "Line at $45^\\circ$ with the axis",
        "$y$-axis"
      ],
      "answerIndex": 3,
      "solution": "If replacing $x$ by $-x$ leaves the equation identical, then whenever a point $(x, y)$ lies on the curve, its horizontal mirror image $(-x, y)$ also lies on the curve. Flipping the $x$-sign while keeping $y$ fixed reflects across the **$y$-axis** (just like $y = x^2$). (Correct answer: Choice D.)",
      "calculatorTip": "Test with $y = x^2$: replacing $x$ with $-x$ keeps $y = (-x)^2 = x^2$, and that parabola is clearly symmetric about the **$y$-axis**!",
      "trap": "Choice B ($x$-axis symmetry) requires invariance when replacing $y$ with $-y$; Choice A (origin symmetry) requires invariance when replacing BOTH $x$ and $y$ with $-x$ and $-y$; Choice C ($y = x$ symmetry) requires invariance when swapping $x$ and $y$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-007",
      "number": 7,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Trigonometric Identity",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q12)",
      "prompt": "In general triangles, the expression $\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b} = \\dfrac{\\sin C}{c}$ is called:",
      "choices": [
        "Law of sines",
        "Law of cosines",
        "Pythagorean theorem",
        "Euler's formula"
      ],
      "answerIndex": 0,
      "solution": "The **law of sines** states that in any triangle (acute, right, or obtuse), the ratio of the sine of each interior angle to the length of its opposite side is constant: $$\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c} = \\frac{1}{2R}$$ where $R$ is the circumradius. (Correct answer: Choice A.)",
      "calculatorTip": "Use the Law of Sines whenever you have an angle-and-opposite-side pair (AAS, ASA, or SSA).",
      "trap": "Choice D (Euler's formula) relates complex exponentials ($e^{i\\theta} = \\cos\\theta + i\\sin\\theta$) or polyhedra ($V - E + F = 2$); Choice B (law of cosines) is $c^2 = a^2 + b^2 - 2ab\\cos C$; Choice C (Pythagorean theorem) holds only for right triangles ($c^2 = a^2 + b^2$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-008",
      "number": 8,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Circle Terminology",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q13)",
      "prompt": "A plane closed curve, all points of which are at the same distance from an interior point called the center, is a:",
      "choices": [
        "Chord",
        "Circle",
        "Radius",
        "Arc"
      ],
      "answerIndex": 1,
      "solution": "A **circle** is the complete closed plane curve whose points are all equidistant from its center. The other options describe only pieces or straight segments associated with a circle. (Correct answer: Choice B.)",
      "calculatorTip": "Read the exact shape noun: 'plane closed curve' immediately narrows it to the entire **circle**.",
      "trap": "Choice D (arc) is only an open portion of the circle; Choice C (radius) is a straight segment from the center to the curve; Choice A (chord) is a straight segment connecting two points on the curve.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-009",
      "number": 9,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Polygon Naming",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q14)",
      "prompt": "A polygon with fifteen sides is called a:",
      "choices": [
        "Pentadecagon",
        "Nonagon",
        "Decagon",
        "Dodecagon"
      ],
      "answerIndex": 0,
      "solution": "From Greek prefixes 'penta-' ($5$) plus 'deka-' ($10$), a $15$-sided polygon is a **pentadecagon** (sometimes spelled 'pentedecagon' in older review texts). (Correct answer: Choice A.)",
      "calculatorTip": "Break Greek names into parts: nona = $9$, deca = $10$, dodeca = $2 + 10 = 12$, pentadeca = $5 + 10 = 15$.",
      "trap": "Choice D (dodecagon) has $12$ sides; Choice C (decagon) has $10$ sides; Choice B (nonagon) has $9$ sides.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-010",
      "number": 10,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Polygon Definitions",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q15)",
      "prompt": "The sum of the lengths of the sides of a polygon is termed its:",
      "choices": [
        "Apothem",
        "Circumference",
        "Altitude",
        "Perimeter"
      ],
      "answerIndex": 3,
      "solution": "The **perimeter** of a polygon is the total boundary length obtained by adding the lengths of all its sides ($P = s_1 + s_2 + \\dots + s_n$). (Correct answer: Choice D.)",
      "calculatorTip": "Straight-sided polygon boundary = **perimeter**; smooth curved circle boundary = **circumference**.",
      "trap": "Choice B (circumference) applies specifically to circles/ellipses; Choice C (altitude) is a perpendicular height; Choice A (apothem) is the perpendicular distance from a regular polygon's center to a side.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-011",
      "number": 11,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Solid Geometry Terms",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q16)",
      "prompt": "A line that meets a plane but is not perpendicular to it, in relation to the plane, is:",
      "choices": [
        "Collinear",
        "Coplanar",
        "Parallel",
        "Oblique"
      ],
      "answerIndex": 3,
      "solution": "In 3D Euclidean geometry, a line intersecting a plane at an angle other than $90^\\circ$ (and not lying inside the plane) is called an **oblique** line relative to that plane. (Correct answer: Choice D.)",
      "calculatorTip": "Intersects at $90^\\circ$ = perpendicular/normal; intersects at any slanted angle $\\ne 90^\\circ$ = **oblique**.",
      "trap": "Choice C (parallel) means the line never meets the plane; Choice A (collinear) describes points lying on the same straight line; Choice B (coplanar) means lying entirely within the same plane.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-012",
      "number": 12,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Quadrilateral Hierarchy",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q17)",
      "prompt": "A convex quadrilateral whose opposite sides are equal is generally termed:",
      "choices": [
        "A parallelogram",
        "A rhombus",
        "A square",
        "A rectangle"
      ],
      "answerIndex": 0,
      "solution": "In Euclidean geometry, if both pairs of opposite sides of a convex quadrilateral are equal in length, then its opposite sides are automatically parallel—making it a **parallelogram** in general. No right angles or equal adjacent sides are guaranteed, so it need not be a rectangle, rhombus, or square. (Correct answer: Choice A.)",
      "calculatorTip": "Pick the **most general** family guaranteed by the given property: opposite sides equal $\\iff$ **parallelogram**.",
      "trap": "Choice C (square) additionally requires $90^\\circ$ angles and all four sides equal; Choice D (rectangle) requires $90^\\circ$ angles; Choice B (rhombus) requires all four sides equal.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-013",
      "number": 13,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Line Definitions",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q18)",
      "prompt": "A part of a line included between two points on the line is called:",
      "choices": [
        "A tangent",
        "A sector",
        "A secant",
        "A segment"
      ],
      "answerIndex": 3,
      "solution": "A **line segment** (or simply **segment**) is the finite piece of a straight line bounded by two endpoints $A$ and $B$. (Correct answer: Choice D.)",
      "calculatorTip": "Infinite both ways = line; one endpoint = ray; two endpoints = **segment**.",
      "trap": "Choice A (tangent) is a line touching a curve at one point; Choice C (secant) is a line cutting through a curve at two or more points; Choice B (sector) is a pie-slice area inside a circle.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-014",
      "number": 14,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Spherical Geometry",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q19)",
      "prompt": "The section of a sphere cut by a plane passing through its center is termed a:",
      "choices": [
        "Small circle",
        "Big circle",
        "Incircle",
        "Great circle"
      ],
      "answerIndex": 3,
      "solution": "Slicing a sphere with a plane through its center produces the largest possible cross-sectional circle (sharing the sphere's full radius $R$), formally called a **great circle** (like Earth's equator or lines of longitude). (Correct answer: Choice D.)",
      "calculatorTip": "Plane passes through sphere's center = **great circle**; plane misses the center = **small circle**.",
      "trap": "Choice A (small circle) is cut by a plane that does NOT pass through the center; Choice C (incircle) is inscribed inside a polygon; Choice B ('big circle') is not a standard geometry term.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-015",
      "number": 15,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Geometry Vocabulary",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q20)",
      "prompt": "Lines that pass through a common point are called:",
      "choices": [
        "Coplanar",
        "Concurrent",
        "Collinear",
        "Congruent"
      ],
      "answerIndex": 1,
      "solution": "Two or more lines that all intersect at one single shared point are called **concurrent** lines (such as the three medians or three altitudes of a triangle). (Correct answer: Choice B.)",
      "calculatorTip": "Watch the roots: co-**linear** = points on one line; co-**planar** = objects in one plane; con-**current** = lines meeting at one point.",
      "trap": "Choice C (collinear) refers to points lying on the same line; Choice A (coplanar) means lying in the same plane (parallel lines are coplanar without meeting); Choice D (congruent) means identical in shape and size.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-016",
      "number": 16,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Angle Classification",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q22)",
      "prompt": "An angle greater than $\\pi$ radians but less than $2\\pi$ radians is a:",
      "choices": [
        "Straight angle",
        "Related angle",
        "Obtuse angle",
        "Reflex angle"
      ],
      "answerIndex": 3,
      "solution": "Converting radians to degrees, $\\pi\\text{ rad} = 180^\\circ$ and $2\\pi\\text{ rad} = 360^\\circ$. Any angle strictly between $180^\\circ$ and $360^\\circ$ ($\\pi < \\theta < 2\\pi$) is a **reflex angle**. (Correct answer: Choice D.)",
      "calculatorTip": "Angle ladder: acute $(0, \\frac{\\pi}{2})$, right $(\\frac{\\pi}{2})$, obtuse $(\\frac{\\pi}{2}, \\pi)$, straight $(\\pi)$, **reflex** $(\\pi, 2\\pi)$.",
      "trap": "Choice A (straight angle) is exactly $\\pi$ radians ($180^\\circ$); Choice C (obtuse angle) lies between $\\frac{\\pi}{2}$ and $\\pi$ ($90^\\circ$ to $180^\\circ$); Choice B (related/reference angle) is always an acute angle between $0$ and $\\frac{\\pi}{2}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-017",
      "number": 17,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Geometry Vocabulary",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q23)",
      "prompt": "Points that lie on the same plane are called:",
      "choices": [
        "Congruent",
        "Collinear",
        "Concurrent",
        "Coplanar"
      ],
      "answerIndex": 3,
      "solution": "Points (or lines) that all lie within one single flat surface (plane) are called **coplanar**. Note that any three non-collinear points automatically determine a unique plane, while four or more points may or may not be coplanar. (Correct answer: Choice D.)",
      "calculatorTip": "Co-**planar** literally means 'together on one plane'.",
      "trap": "Choice B (collinear) means points lying on the same straight line; Choice C (concurrent) describes lines intersecting at a common point; Choice A (congruent) means identical geometric shapes.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-018",
      "number": 18,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Polar Equations",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q27)",
      "prompt": "The curve represented by the polar equation $r = 6$ is:",
      "choices": [
        "An ellipse",
        "A parabola",
        "A circle",
        "A line"
      ],
      "answerIndex": 2,
      "solution": "In polar coordinates, $r = \\sqrt{x^2 + y^2}$ is the distance from the origin. Squaring both sides of $r = 6$ gives $x^2 + y^2 = 36$, which is a **circle** of radius $6$ centered at the origin (for all angles $\\theta$). (Correct answer: Choice C.)",
      "calculatorTip": "Polar quick check: $r = c$ is a **circle** centered at the pole; $\\theta = c$ is a **line** through the pole.",
      "trap": "Choice D (a line through the origin) has the equation $\\theta = c$ (or $r\\cos\\theta = c$ for a vertical line), while Choice B (parabola) and Choice A (ellipse) require $r$ to vary with $\\theta$ via $r = \\frac{ed}{1 \\pm e\\cos\\theta}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-019",
      "number": 19,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Analytic Geometry Slopes",
      "sourceTag": "G-Forms · GF-MATH-08 (GF-MATH-08-Q28)",
      "prompt": "When two non-vertical, non-horizontal lines are perpendicular, the slope of one is:",
      "choices": [
        "Equal to the negative reciprocal of the other",
        "Equal to the other",
        "Equal to the negative of the other",
        "Equal to the reciprocal of the other"
      ],
      "answerIndex": 0,
      "solution": "Two oblique lines with slopes $m_1$ and $m_2$ have direction vectors $(1, m_1)$ and $(1, m_2)$. They are perpendicular when their dot product is zero: $1 + m_1 m_2 = 0 \\implies m_2 = -\\frac{1}{m_1}$, meaning one slope is the **negative reciprocal** of the other. (Note: the axis-aligned special case is a horizontal line $m = 0$ perpendicular to a vertical line with undefined slope.) (Correct answer: Choice A.)",
      "calculatorTip": "Perpendicular slopes satisfy $m_1 m_2 = -1$: flip the fraction AND flip the sign (e.g., $2/3 \\to -3/2$).",
      "trap": "Choice B ($m_1 = m_2$) gives parallel lines; Choice C ($m_2 = -m_1$) reflects a line across the axes (forming $90^\\circ$ only when $m_1 = \\pm 1$); Choice D ($m_2 = 1/m_1$) keeps both slopes the same sign instead of giving $m_1 m_2 = -1$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-020",
      "number": 20,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Linear Solver Naming",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q01)",
      "prompt": "Which of the following is another name for Jacobi's method?",
      "choices": [
        "Simultaneous method",
        "Diagonal method",
        "Simultaneous displacement method",
        "Displacement method"
      ],
      "answerIndex": 2,
      "solution": "Jacobi's iterative method for solving $A\\mathbf{x} = \\mathbf{b}$ computes every component of the new vector $\\mathbf{x}^{(k+1)}$ using ONLY old values from $\\mathbf{x}^{(k)}$, and then replaces all components at once—earning the name **method of simultaneous displacements**. (Correct answer: Choice C.)",
      "calculatorTip": "Pair the two classic names: **Jacobi** = simultaneous displacement; **Gauss-Seidel** = successive displacement.",
      "trap": "Choice D omits the key qualifier 'simultaneous' (which distinguishes Jacobi from Gauss-Seidel's successive displacement); Choices A and B are incomplete/non-standard names.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-021",
      "number": 21,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Iterative Linear Solvers",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q02)",
      "prompt": "The Gauss-Seidel method is most directly a modification of which of the following methods?",
      "choices": [
        "Jacobi's method",
        "Regula-Falsi method",
        "Newton-Raphson method",
        "Fixed-point iteration method"
      ],
      "answerIndex": 0,
      "solution": "The Gauss-Seidel method uses the exact same row-by-row linear rearrangement $x_i = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j \\ne i} a_{ij} x_j\\right)$ as **Jacobi's method**, with one key upgrade: each freshly updated $x_j^{(k+1)}$ is plugged in immediately rather than waiting for the end of the sweep. (Correct answer: Choice A.)",
      "calculatorTip": "Think of Gauss-Seidel as 'in-place Jacobi': same row equations, immediate reuse of updated unknowns.",
      "trap": "Choice D (fixed-point iteration) is the broad umbrella framework $\\mathbf{x}^{(k+1)} = \\mathbf{G}(\\mathbf{x}^{(k)})$ that includes both Jacobi and Gauss-Seidel rather than the specific linear solver Gauss-Seidel directly modifies; Choices C (Newton-Raphson) and B (Regula-Falsi) are nonlinear root-finding methods for $f(x) = 0$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-022",
      "number": 22,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Linear Solver Naming",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q04)",
      "prompt": "The Gauss-Seidel method is also termed the method of ________.",
      "choices": [
        "False positions",
        "Iterations",
        "Eliminations",
        "Successive displacement"
      ],
      "answerIndex": 3,
      "solution": "Because Gauss-Seidel updates $x_1, x_2, \\dots, x_n$ one after another and immediately feeds each updated value into the remaining equations of the same cycle, it is formally called the **method of successive displacements**. (Correct answer: Choice D.)",
      "calculatorTip": "**S**eidel = **S**uccessive displacement (one-by-one immediate update); Jacobi = simultaneous displacement.",
      "trap": "Choice C (eliminations) refers to direct methods like Gaussian elimination; Choice A (false positions) is Regula Falsi root-finding; Choice B (iterations) is a generic label for any iterative scheme rather than Gauss-Seidel's specific alternate name.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-023",
      "number": 23,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Direct vs Iterative",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q06)",
      "prompt": "Which of the following is an iterative method for solving linear systems?",
      "choices": [
        "Gauss Elimination",
        "Gauss-Seidel",
        "Gauss-Jordan",
        "LU Factorization"
      ],
      "answerIndex": 1,
      "solution": "**Gauss-Seidel** starts from an initial guess $\\mathbf{x}^{(0)}$ and repeatedly refines the approximation $\\mathbf{x}^{(k+1)} = -(D + L)^{-1}U\\mathbf{x}^{(k)} + (D + L)^{-1}\\mathbf{b}$ until convergence—making it an **iterative** method. The other three are **direct** methods that compute the exact solution (ignoring round-off) in a fixed finite number of arithmetic steps. (Correct answer: Choice B.)",
      "calculatorTip": "Watch the 'Gauss' trap: Gauss Elimination and Gauss-Jordan are **direct**; **Gauss-Seidel** is **iterative**!",
      "trap": "Choices C (Gauss-Jordan), A (Gauss Elimination), and D (LU Factorization) are all direct finite-step solvers, not iterative schemes.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-024",
      "number": 24,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Method Matching",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q07)",
      "prompt": "Which of the following methods is specifically employed for solving a system of linear equations?",
      "choices": [
        "Newton-Raphson",
        "Runge-Kutta",
        "Gauss-Seidel",
        "Simpson's Rule"
      ],
      "answerIndex": 2,
      "solution": "The **Gauss-Seidel** method solves systems of simultaneous linear equations $A\\mathbf{x} = \\mathbf{b}$ iteratively by solving each row for its diagonal unknown. (Correct answer: Choice C.)",
      "calculatorTip": "Map the big 4 numerical tasks: ODEs $\\to$ Runge-Kutta; roots $\\to$ Newton-Raphson; linear systems $\\to$ **Gauss-Seidel**; integrals $\\to$ Simpson's Rule.",
      "trap": "Choice B (Runge-Kutta) integrates ordinary differential equations; Choice A (Newton-Raphson) finds roots of nonlinear equations; Choice D (Simpson's Rule) approximates definite integrals.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-025",
      "number": 25,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Direct Linear Solvers",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q12)",
      "prompt": "The direct modification of the Gauss elimination method that eliminates entries both above and below each pivot is called:",
      "choices": [
        "Jacobi's Method",
        "Gauss-Jordan",
        "Gauss-Seidel",
        "Relaxation Method"
      ],
      "answerIndex": 1,
      "solution": "**Gauss-Jordan** elimination modifies standard Gaussian elimination by zeroing out elements both below AND above every pivot (converting the matrix to reduced row echelon / identity form), so the solution vector appears directly without a back-substitution pass. (Correct answer: Choice B.)",
      "calculatorTip": "Gauss Elimination $\\to$ upper triangular + back-substitution; **Gauss-Jordan** $\\to$ diagonal/identity directly.",
      "trap": "Choices C (Gauss-Seidel), A (Jacobi), and D (Relaxation / SOR) are all iterative methods rather than modifications of direct Gaussian elimination.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-026",
      "number": 26,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Direct vs Iterative",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q13)",
      "prompt": "Which of the following is NOT an iterative method?",
      "choices": [
        "Relaxation method",
        "Jacobi's method",
        "Gauss-Seidel method",
        "Gauss-Jordan method"
      ],
      "answerIndex": 3,
      "solution": "The **Gauss-Jordan method** is a **direct** elimination algorithm that transforms the augmented matrix $[A \\mid \\mathbf{b}]$ into $[I \\mid \\mathbf{x}]$ in a fixed finite number of row operations—no initial guess or iteration loop is involved. (Correct answer: Choice D.)",
      "calculatorTip": "Direct = Gauss Elimination, **Gauss-Jordan**, LU, Cholesky; Iterative = Jacobi, Gauss-Seidel, Relaxation (SOR).",
      "trap": "Choices B (Jacobi), C (Gauss-Seidel), and A (Relaxation / successive over-relaxation) are all iterative linear-system solvers.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-027",
      "number": 27,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Root-Finding Aliases",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q14)",
      "prompt": "The Newton-Raphson method is also called the ________.",
      "choices": [
        "Interval halving method",
        "Method of chords",
        "Method of linear interpolation",
        "Method of tangents"
      ],
      "answerIndex": 3,
      "solution": "At each step, Newton-Raphson draws the **tangent line** to $y = f(x)$ at the current point $(x_n, f(x_n))$ and takes its $x$-intercept $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ as the next root estimate—hence it is called the **method of tangents**. (Correct answer: Choice D.)",
      "calculatorTip": "Alias cheat sheet: Tangents = **Newton-Raphson**; Interval halving = Bisection; Chords = Secant; Linear interpolation = Regula Falsi.",
      "trap": "Choice B (method of chords) refers to the Secant method; Choice A (interval halving) is Bisection; Choice C (linear interpolation) is False Position (Regula Falsi).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-028",
      "number": 28,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Convergence Sensitivity",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q15)",
      "prompt": "The convergence of which of the following methods is notably sensitive to the starting value?",
      "choices": [
        "Gauss-Seidel method",
        "False position",
        "Newton-Raphson method",
        "All of these"
      ],
      "answerIndex": 2,
      "solution": "Because **Newton-Raphson** is an open method driven by local tangent slopes $x_{n+1} = x_n - f(x_n)/f'(x_n)$, a poor starting value $x_0$ can send iterates into divergence, oscillation, division by $f'(x_k) = 0$, or a different root altogether. (Correct answer: Choice C.)",
      "calculatorTip": "Open tangent method (**Newton-Raphson**) = fast locally, sensitive to $x_0$; linear Gauss-Seidel convergence depends on $\\rho(T_{\\text{GS}}) < 1$, NOT on $\\mathbf{x}^{(0)}$.",
      "trap": "Choice B (False Position) stays trapped inside a valid sign-changing bracket and always converges for continuous $f$; Choice A (linear Gauss-Seidel) converges from ANY starting vector whenever $\\rho(T_{\\text{GS}}) < 1$; therefore Choice D ('All of these') is false.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-029",
      "number": 29,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Initial Guess Count",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q17)",
      "prompt": "Which iterative root-finding method requires only a single initial guess?",
      "choices": [
        "Newton-Raphson method",
        "Secant method",
        "Method of false position",
        "Bisection method"
      ],
      "answerIndex": 0,
      "solution": "The **Newton-Raphson method** needs only **one** starting value $x_0$ because it obtains the local slope directly from the derivative $f'(x_0)$ at that single point. (Correct answer: Choice A.)",
      "calculatorTip": "1 guess = **Newton-Raphson** (uses $f'(x_0)$); 2 guesses = Bisection, False Position (bracket $[a, b]$), and Secant ($x_0, x_1$).",
      "trap": "Choices D (Bisection) and C (False Position) require two bracket endpoints $a$ and $b$ with opposite function signs, and Choice B (Secant) requires two starting points $x_0$ and $x_1$ to compute its finite-difference slope.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-030",
      "number": 30,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Quadratic Convergence",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q19)",
      "prompt": "Near a simple root, the error at any stage of the Newton-Raphson method is asymptotically proportional to:",
      "choices": [
        "The square root of the error in the previous stage",
        "The cube of the error in the previous stage",
        "The square of the error in the previous stage",
        "The error in the previous stage"
      ],
      "answerIndex": 2,
      "solution": "For a simple root $\\alpha$ where $f'(\\alpha) \\ne 0$, expanding $f$ in a Taylor series around $\\alpha$ gives: $$e_{n+1} \\approx \\frac{f''(\\alpha)}{2f'(\\alpha)}\\,e_n^2$$ So each new error is proportional to the **square of the previous error** (quadratic convergence, order $p = 2$), roughly doubling the number of accurate decimal digits on every step. (Note: at a repeated root with $f'(\\alpha) = 0$, unmodified Newton-Raphson slows to linear convergence.) (Correct answer: Choice C.)",
      "calculatorTip": "Quadratic convergence ($e_{n+1} \\propto e_n^2$): if error is $10^{-2}$, the next step is roughly $10^{-4}$, then $10^{-8}$!",
      "trap": "Choice D describes linear convergence (like Bisection or Jacobi); Choice B describes cubic methods (like Halley's method); Choice A would actually converge slower than linear.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-031",
      "number": 31,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Bisection Caveat",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q28)",
      "prompt": "Which of the following statements accurately applies to the bisection method for finding roots of functions?",
      "choices": [
        "Always converges faster than the Newton-Raphson method",
        "Guaranteed to work for all continuous functions",
        "Converges to high precision within a few iterations",
        "Requires no error in determining the sign of the function"
      ],
      "answerIndex": 3,
      "solution": "At every step, Bisection chooses which half of $[a, b]$ to discard purely by testing the **sign** of $f(c)$ at the midpoint $c = \\frac{a+b}{2}$. If round-off error or noisy evaluation flips the sign of $f(c)$, the algorithm throws away the half containing the root and can never recover—so it **requires no error in determining the sign of $f$**. (Correct answer: Choice D.)",
      "calculatorTip": "Don't fall for Choice B! $f(x) = x^2$ is continuous everywhere yet never changes sign, so Bisection cannot bracket its root at $x = 0$.",
      "trap": "Choice C is false because halving the bracket takes $\\lceil\\log_2((b-a)/\\varepsilon)\\rceil$ iterations (often 20–50 steps); Choice B is false because continuous functions without a sign change (like $x^2$ or $x^2 + 1$) cannot be bracketed; Choice A is false because Bisection ($p = 1$) is slower than Newton-Raphson ($p = 2$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-032",
      "number": 32,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Root-Finding Aliases",
      "sourceTag": "G-Forms · GF-MATH-09 (GF-MATH-09-Q30)",
      "prompt": "Which method is also known as the Regula Falsi method?",
      "choices": [
        "Newton's method",
        "Bisection method",
        "Secant method",
        "False position method"
      ],
      "answerIndex": 3,
      "solution": "'Regula falsi' is Latin for 'rule of false position', so the **false position method** is its direct English name. Like Bisection, it maintains a sign-changing bracket $[a, b]$, but instead of the midpoint it uses the $x$-intercept of the straight chord joining $(a, f(a))$ and $(b, f(b))$. (Correct answer: Choice D.)",
      "calculatorTip": "'Regula' = rule, 'falsi' = false $\\implies$ **False position method**.",
      "trap": "Choice B (Bisection) always cuts at the midpoint; Choice A (Newton's method) is the method of tangents; Choice C (Secant) uses an unbracketed chord without enforcing opposite signs.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-033",
      "number": 33,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Mathematical Logic Terms",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q01)",
      "prompt": "The statement 'If equals are added to equals, the sums are equal' is an example of a(n):",
      "choices": [
        "Axiom",
        "Postulate",
        "Corollary",
        "Theorem"
      ],
      "answerIndex": 0,
      "solution": "This is literally **Euclid's Common Notion 2**—a universal, self-evident rule accepted without proof across all of mathematics (algebra, arithmetic, geometry), which is called an **axiom**. (Correct answer: Choice A.)",
      "calculatorTip": "**Axiom** = universal self-evident truth (all math); **Postulate** = assumption specific to geometry; **Theorem** = proven statement; **Corollary** = immediate consequence of a theorem.",
      "trap": "Choice D (theorem) must be proved from earlier rules; Choice B (postulate) traditionally refers to geometry-specific assumptions (like the parallel postulate); Choice C (corollary) follows directly from an already-proved theorem.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-034",
      "number": 34,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Algebraic Properties",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q02)",
      "prompt": "Any nonzero number multiplied by ________ equals unity ($1$).",
      "choices": [
        "Itself",
        "Zero",
        "Infinity",
        "Its reciprocal"
      ],
      "answerIndex": 3,
      "solution": "For any nonzero number $a \\ne 0$, its multiplicative inverse—called **its reciprocal** ($\\frac{1}{a}$)—satisfies $a \\cdot \\frac{1}{a} = 1$ (unity). (Zero is excluded because $1/0$ is undefined.) (Correct answer: Choice D.)",
      "calculatorTip": "Additive inverse ($-a$) sums to $0$; multiplicative inverse (**reciprocal** $1/a$) multiplies to $1$.",
      "trap": "Choice C (infinity) is not a real number and does not produce $1$; Choice A (itself) gives $a^2$ (equal to $1$ only when $a = \\pm 1$); Choice B (zero) always gives $0$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-035",
      "number": 35,
      "subtopic": "Past Boards: DE & Advanced Math",
      "category": "Concept/Twist",
      "twistType": "Determinant Scaling",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q03)",
      "prompt": "If every element of a single column (or row) of a square matrix is multiplied by $m$, the determinant of the matrix will be:",
      "choices": [
        "Unchanged",
        "Dependent on matrix order $n$",
        "Multiplied by $m$",
        "None of these"
      ],
      "answerIndex": 2,
      "solution": "A determinant is **linear in each individual row and column**: factoring a scalar $m$ out of ONE row or ONE column simply pulls out a single factor of $m$, so the new determinant is **multiplied by $m$**. (By contrast, multiplying the entire $n \\times n$ matrix $A$ by $m$ scales all $n$ rows and yields $\\det(mA) = m^n \\det(A)$.) (Correct answer: Choice C.)",
      "calculatorTip": "Check on a $2\\times 2$ identity matrix: scaling row 1 by $m$ gives $\\det\\begin{pmatrix}m & 0\\\\0 & 1\\end{pmatrix} = m$ (not $m^2$!).",
      "trap": "Choice A (unchanged) applies to adding a multiple of one row to another row, not scaling a row; Choice B (depends on $n$) confuses scaling one row ($m\\det A$) with scaling the whole matrix ($m^n\\det A$); Choice D fails because Choice C is exact.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: DE & Advanced Math"
      ]
    },
    {
      "id": "gfma2-036",
      "number": 36,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Probability Foundations",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q04)",
      "prompt": "In probability theory, the set of all possible outcomes of a random experiment is termed:",
      "choices": [
        "A fuzzy set",
        "A set of random variables",
        "A set of random events",
        "A sample space"
      ],
      "answerIndex": 3,
      "solution": "The **sample space** (usually written $S$ or $\\Omega$) is the complete set of all elementary outcomes that can happen when an experiment is run—for example, $S = \\{1, 2, 3, 4, 5, 6\\}$ for one die roll. (Correct answer: Choice D.)",
      "calculatorTip": "Outcome = single element; **Sample space** = set of all outcomes; Event = any subset of the sample space.",
      "trap": "Choice C (events) are subsets of outcomes, not the base set of all outcomes itself; Choice B (random variables) are numerical functions mapping outcomes to real numbers; Choice A (fuzzy set) allows partial membership degrees in $[0, 1]$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-037",
      "number": 37,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Angle Classification",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q05)",
      "prompt": "An angle greater than a straight angle and less than two straight angles is called a(n):",
      "choices": [
        "Acute angle",
        "Right angle",
        "Reflex angle",
        "Obtuse angle"
      ],
      "answerIndex": 2,
      "solution": "One straight angle equals $180^\\circ$, and two straight angles equal $360^\\circ$ (a full revolution). An angle strictly between $180^\\circ$ and $360^\\circ$ is a **reflex angle**. (Correct answer: Choice C.)",
      "calculatorTip": "Straight angle = $180^\\circ$; two straight angles = $360^\\circ \\implies 180^\\circ < \\theta < 360^\\circ$ = **reflex angle**.",
      "trap": "Choice A (acute) is between $0^\\circ$ and $90^\\circ$; Choice B (right) is exactly $90^\\circ$; Choice D (obtuse) is between $90^\\circ$ and $180^\\circ$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-038",
      "number": 38,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Circle Terminology",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q06)",
      "prompt": "A line segment joining two points on a circle is called a(n):",
      "choices": [
        "Sector",
        "Tangent",
        "Chord",
        "Arc"
      ],
      "answerIndex": 2,
      "solution": "A **chord** is any straight line segment whose two endpoints both lie on the circumference of a circle. (The longest chord—one passing through the center—is the diameter.) (Correct answer: Choice C.)",
      "calculatorTip": "Straight segment between two points on a circle = **chord**; curved piece between them = **arc**.",
      "trap": "Choice D (arc) is the curved portion along the circumference, not a straight line segment; Choice B (tangent) touches the circle at only one point outside; Choice A (sector) is a wedge-shaped area bounded by two radii and an arc.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-039",
      "number": 39,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Circle Relationships",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q07)",
      "prompt": "Circles in the same plane having the same center but unequal radii are called:",
      "choices": [
        "Concyclic circles",
        "Encircles",
        "Tangent circles",
        "Concentric circles"
      ],
      "answerIndex": 3,
      "solution": "**Concentric circles** share the exact same center point while having different radii (like the rings of an archery target or ripples from a pebble dropped in water). (Correct answer: Choice D.)",
      "calculatorTip": "Con-**centric** literally means 'sharing one center'.",
      "trap": "Choice B ('encircles') is a verb, not a geometric class; Choice C (tangent circles) touch at one point and have different centers; Choice A (concyclic) describes points that all lie on the same circle.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-040",
      "number": 40,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Regular Polygon Anatomy",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q09)",
      "prompt": "In a regular polygon, the perpendicular line segment drawn from the center of the inscribed circle to any of the sides is called the:",
      "choices": [
        "Altitude",
        "Apothem",
        "Median",
        "Radius"
      ],
      "answerIndex": 1,
      "solution": "The **apothem** of a regular polygon is the perpendicular segment from the polygon's center to the midpoint of any side (its length equals the inscribed circle's radius $r$, and the polygon's area is $A = \\frac{1}{2}Pa$). (Correct answer: Choice B.)",
      "calculatorTip": "Regular polygon center $\\to$ **side** (perpendicular) = **apothem** ($r$); center $\\to$ **vertex** = **radius** ($R$).",
      "trap": "Choice D (radius of a regular polygon) goes from the center to a vertex (circumradius), not perpendicularly to a side; Choice A (altitude) is drawn from a vertex perpendicular to an opposite side; Choice C (median) joins a vertex to the midpoint of an opposite side.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-041",
      "number": 41,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Quadrilateral Definitions",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q10)",
      "prompt": "A quadrilateral with two and only two sides parallel is called a:",
      "choices": [
        "Rhombus",
        "General quadrilateral",
        "Parallelogram",
        "Trapezoid"
      ],
      "answerIndex": 3,
      "solution": "Under the standard exclusive definition used in engineering geometry, a **trapezoid** is a four-sided polygon with **exactly one pair** (two and only two) of parallel sides, called its bases. (Correct answer: Choice D.)",
      "calculatorTip": "0 parallel pairs = trapezium; **1 parallel pair = trapezoid**; 2 parallel pairs = parallelogram.",
      "trap": "Choices C (parallelogram) and A (rhombus) have TWO pairs of parallel sides (all four sides paired); Choice B (general quadrilateral) requires no parallel sides at all.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-042",
      "number": 42,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "Quadrilateral Hierarchy",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q12)",
      "prompt": "A rectangle with all sides equal is called a:",
      "choices": [
        "Rhombus",
        "Square",
        "Parallelogram",
        "Trapezoid"
      ],
      "answerIndex": 1,
      "solution": "A rectangle already has four $90^\\circ$ interior angles. Adding the condition that all four sides have equal length produces a **square** (which is simultaneously both a rectangle and a rhombus). (Correct answer: Choice B.)",
      "calculatorTip": "Rectangle ($90^\\circ$ angles) + Rhombus (equal sides) = **Square**.",
      "trap": "Choice A (rhombus) has equal sides without requiring $90^\\circ$ angles; Choice D (trapezoid) has only one pair of parallel sides; Choice C (parallelogram) requires neither equal adjacent sides nor right angles.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-043",
      "number": 43,
      "subtopic": "Past Boards: Algebra, Trig & Geometry",
      "category": "Concept/Twist",
      "twistType": "3D Coordinate Space",
      "sourceTag": "G-Forms · GF-MATH-10 (GF-MATH-10-Q29)",
      "prompt": "The rectangular coordinate system in three-dimensional space is divided into eight compartments, which are known as:",
      "choices": [
        "Axes",
        "Coordinates",
        "Octants",
        "Quadrants"
      ],
      "answerIndex": 2,
      "solution": "The three mutually perpendicular coordinate planes ($xy$-, $yz$-, and $xz$-planes) slice 3D space into $2^3 = 8$ regions called **octants** (corresponding to the $8$ sign combinations $(\\pm x, \\pm y, \\pm z)$). (Correct answer: Choice C.)",
      "calculatorTip": "2D plane $\\to 4$ **quad**rants ($2^2$); 3D space $\\to 8$ **oct**ants ($2^3$).",
      "trap": "Choice D (quadrants) are the $4$ regions of a 2D plane; Choice A (axes) are the three reference lines ($x, y, z$); Choice B (coordinates) are the ordered triples $(x, y, z)$ locating points.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra, Trig & Geometry"
      ]
    },
    {
      "id": "gfma2-044",
      "number": 44,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Jacobi vs Gauss-Seidel",
      "sourceTag": "G-Forms · GF-MATH-11 (GF-MATH-11-Q13)",
      "prompt": "How does the Jacobi method differ from the Gauss-Seidel method in solving systems of linear equations?",
      "choices": [
        "Jacobi updates all variables simultaneously using previous iteration values.",
        "Jacobi is faster and more stable than Gauss-Seidel in all cases.",
        "Jacobi requires the matrix to be symmetric, while Gauss-Seidel does not.",
        "Jacobi uses updated values immediately, while Gauss-Seidel uses old values only."
      ],
      "answerIndex": 0,
      "solution": "In **Jacobi's method**, every unknown $x_i^{(k+1)}$ is computed using ONLY the old vector $\\mathbf{x}^{(k)}$ from the previous iteration, so all variables update **simultaneously**. Gauss-Seidel, by contrast, overwrites each $x_i$ immediately and uses those fresh values for the remaining equations in the same sweep. (Correct answer: Choice A.)",
      "calculatorTip": "Jacobi = freeze old vector $\\mathbf{x}^{(k)}$ for the whole sweep; Gauss-Seidel = plug in new $x_i^{(k+1)}$ right away.",
      "trap": "Choice D swaps the two methods backward; Choice C is false because neither method requires symmetry (convergence depends on spectral radius $\\rho(T) < 1$); Choice B is false because Gauss-Seidel typically converges faster than Jacobi on standard diagonally dominant and SPD matrices.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-045",
      "number": 45,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Bisection Convergence",
      "sourceTag": "G-Forms · GF-MATH-11 (GF-MATH-11-Q17)",
      "prompt": "The Bisection Method is guaranteed to converge to a root on $[a, b]$ if:",
      "choices": [
        "The function is continuous on $[a, b]$ and $f(a)$ and $f(b)$ have opposite signs",
        "Any two starting points $a$ and $b$ are selected randomly",
        "The function is discontinuous at the midpoint of $[a, b]$",
        "The function is differentiable everywhere on $[a, b]$"
      ],
      "answerIndex": 0,
      "solution": "By the **Intermediate Value Theorem**, if $f(x)$ is **continuous** on $[a, b]$ and $f(a)\\cdot f(b) < 0$ (opposite signs), at least one root must lie inside $(a, b)$. Each bisection halves the bracket while preserving the sign change, so the interval width $(b-a)/2^n \\to 0$ guarantees convergence to a root. (Correct answer: Choice A.)",
      "calculatorTip": "Two checks lock in Bisection convergence: (1) continuous on $[a, b]$ AND (2) $f(a)f(b) < 0$.",
      "trap": "Choice C fails because a discontinuity (such as a step-function jump or the infinite discontinuity of $1/x$ on $[-1, 1]$) can switch sign without ever crossing zero; Choice D is neither necessary nor sufficient ($x^2 + 1$ is differentiable everywhere with no real root); Choice B fails if both random endpoints share the same sign.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-046",
      "number": 46,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Newton-Raphson Preconditions",
      "sourceTag": "G-Forms · GF-MATH-11 (GF-MATH-11-Q23)",
      "prompt": "What is the main requirement on $f(x)$ for the Newton-Raphson Method to work properly?",
      "choices": [
        "The function must be discontinuous near the root",
        "The function must be differentiable and continuous near the root",
        "The coefficient matrix must be symmetric",
        "The function must be strictly quadratic"
      ],
      "answerIndex": 1,
      "solution": "Newton-Raphson computes $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$, which directly evaluates the tangent slope $f'(x_n)$. Therefore $f(x)$ must be **differentiable (which guarantees continuity) near the root**—and in practice we also need $f'(x) \\ne 0$ at iterates so we never divide by zero. (Correct answer: Choice B.)",
      "calculatorTip": "No derivative $f'(x)$ = no tangent line = no Newton-Raphson! Check differentiability and $f'(x) \\ne 0$.",
      "trap": "Choice A (discontinuous) prevents differentiability; Choice C confuses scalar root-finding with symmetric linear systems; Choice D is far too restrictive because Newton-Raphson works on general polynomials, trig, exponential, and transcendental functions.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-047",
      "number": 47,
      "subtopic": "Past Boards: DE & Advanced Math",
      "category": "Concept/Twist",
      "twistType": "Fourier Series Basis",
      "sourceTag": "G-Forms · GF-MATH-11 (GF-MATH-11-Q25)",
      "prompt": "Which mathematical components are used to build a classical trigonometric Fourier Series?",
      "choices": [
        "Sine and cosine terms",
        "Logarithmic and hyperbolic functions",
        "Step and impulse functions",
        "Exponential and polynomial terms"
      ],
      "answerIndex": 0,
      "solution": "A classical Fourier series represents a periodic function $f(t)$ of period $T$ as a DC constant plus an infinite sum of harmonically related **sine and cosine terms**: $$f(t) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left[a_n\\cos(n\\omega_0 t) + b_n\\sin(n\\omega_0 t)\\right]$$ (Note: the equivalent complex form uses $e^{in\\omega_0 t} = \\cos(n\\omega_0 t) + i\\sin(n\\omega_0 t)$, never polynomials.) (Correct answer: Choice A.)",
      "calculatorTip": "Taylor series = powers/polynomials ($x^n$); **Fourier series** = **sines and cosines** ($\\sin n\\omega_0 t, \\cos n\\omega_0 t$).",
      "trap": "Choice D mixes in polynomial terms (Taylor series, not Fourier); Choice B (log/hyperbolic) are non-periodic and not orthogonal over a period; Choice C (step/impulse) are time-domain test signals, not the harmonic basis functions of Fourier series.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: DE & Advanced Math"
      ]
    },
    {
      "id": "gfma2-048",
      "number": 48,
      "subtopic": "Past Boards: DE & Advanced Math",
      "category": "Concept/Twist",
      "twistType": "Harmonic Symmetry",
      "sourceTag": "G-Forms · GF-MATH-11 (GF-MATH-11-Q27)",
      "prompt": "In Fourier Analysis, an odd-symmetric (zero-DC, $50\\%$ duty cycle) square wave is represented by:",
      "choices": [
        "Cosine terms only",
        "Even harmonics only",
        "A single sine wave",
        "Infinite odd harmonics"
      ],
      "answerIndex": 3,
      "solution": "An odd-symmetric square wave ($f(-t) = -f(t)$) switching between $+A$ and $-A$ has both odd symmetry (forcing all cosine terms $a_n = 0$) and half-wave symmetry $f(t + T/2) = -f(t)$ (forcing all even harmonics $b_{2k} = 0$). Its exact Fourier expansion is an infinite sine series of **odd harmonics**: $$f(t) = \\frac{4A}{\\pi}\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\cdots\\right)$$ (Correct answer: Choice D.)",
      "calculatorTip": "Odd + half-wave symmetry $\\implies a_n = 0$ and $b_{2k} = 0$, leaving **odd-harmonic sine terms only** ($n = 1, 3, 5, \\dots$) with amplitudes falling as $1/n$.",
      "trap": "Choice B (even harmonics only) violates half-wave symmetry; Choice C (single sine wave) cannot form sharp flat tops and vertical jumps; Choice A (cosine terms only) is strictly false for an odd-symmetric square wave because odd symmetry forces $a_n = 0$ for every $n \\ge 0$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: DE & Advanced Math"
      ]
    },
    {
      "id": "gfma2-049",
      "number": 49,
      "subtopic": "Past Boards: DE & Advanced Math",
      "category": "Concept/Twist",
      "twistType": "Signal Decomposition",
      "sourceTag": "G-Forms · GF-MATH-11 (GF-MATH-11-Q28)",
      "prompt": "Classical Fourier Series analysis is specifically useful for decomposing and analyzing:",
      "choices": [
        "Chemical reactions",
        "Periodic signals",
        "Discrete counting events",
        "Random signals"
      ],
      "answerIndex": 1,
      "solution": "Fourier analysis decomposes **periodic signals** (like distorted AC power waveforms, square waves, or vibrating harmonics) into a spectrum of discrete sinusoidal frequency components—making circuit steady-state and harmonic analysis straightforward. (The continuous Fourier Transform further extends this frequency-domain tool to non-periodic finite-energy signals.) (Correct answer: Choice B.)",
      "calculatorTip": "Repeating waveform in time $\\to$ **Fourier series** turns it into clean harmonic frequencies $f_0, 2f_0, 3f_0, \\dots$.",
      "trap": "Choice D (random noise) lacks deterministic periodic harmonics (analyzed via power spectral density/stochastic methods); Choice C (discrete events) uses discrete probability models like Poisson/Binomial; Choice A (chemical reactions) is modeled by stoichiometry and rate kinetics.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: DE & Advanced Math"
      ]
    },
    {
      "id": "gfma2-050",
      "number": 50,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Secant Method Setup",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q01)",
      "prompt": "The Secant Method requires:",
      "choices": [
        "Analytical derivative evaluation",
        "A symmetric matrix",
        "Two initial guesses",
        "None of the above"
      ],
      "answerIndex": 2,
      "solution": "The Secant update formula $x_{n+1} = x_n - f(x_n)\\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$ builds a straight secant line through the two previous points, so starting at $n = 1$ requires **two initial guesses** $x_0$ and $x_1$ (without needing opposite signs or an analytical derivative). (Correct answer: Choice C.)",
      "calculatorTip": "Secant replaces $f'(x_n)$ with a two-point slope, so you MUST feed it **two** starting values $x_0$ and $x_1$.",
      "trap": "Choice A is false because avoiding analytical derivatives is the whole point of Secant; Choice B applies to certain matrix factorizations (like Cholesky), not scalar root-finding; Choice D fails because Choice C is exact.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-051",
      "number": 51,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Correlation Interpretation",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q08)",
      "prompt": "What does a Pearson correlation coefficient of $r = +1$ indicate?",
      "choices": [
        "No linear relationship between variables",
        "Perfect negative linear relationship",
        "Weak positive correlation",
        "Perfect positive linear relationship"
      ],
      "answerIndex": 3,
      "solution": "Pearson's correlation coefficient $r$ always lies in $[-1, +1]$. When $r = +1$, every data point $(x_i, y_i)$ falls exactly on an upward-sloping straight line ($y = a + bx$ with $b > 0$), signifying a **perfect positive linear relationship**. (Correct answer: Choice D.)",
      "calculatorTip": "Correlation scale: $r = +1$ perfect upward line; $r = 0$ no linear trend; $r = -1$ perfect downward line.",
      "trap": "Choice A corresponds to $r = 0$; Choice B corresponds to $r = -1$; Choice C corresponds to a small positive value such as $r \\approx +0.1$ to $+0.3$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-052",
      "number": 52,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Correlation Interpretation",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q10)",
      "prompt": "What does a Pearson correlation coefficient of $r = 0.5$ imply?",
      "choices": [
        "Moderate negative correlation",
        "Moderate positive correlation",
        "No correlation",
        "Perfect positive correlation"
      ],
      "answerIndex": 1,
      "solution": "Because $r = +0.5$ is positive and sits midway between $0$ (no linear association) and $+1$ (perfect positive linear fit, with $r^2 = 0.25$ of variance explained), it represents a **moderate positive correlation**—as one variable increases, the other tends to increase with noticeable scatter. (Correct answer: Choice B.)",
      "calculatorTip": "Sign of $r$ sets direction ($+ =$ upward, $- =$ downward); $|r|$ around $0.4$–$0.6$ signals **moderate** linear strength.",
      "trap": "Choice C requires $r = 0$; Choice A requires a minus sign ($r = -0.5$); Choice D requires $r = +1.0$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-053",
      "number": 53,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q11)",
      "prompt": "Which type of data is best displayed using a bar graph?",
      "choices": [
        "Continuous probability density",
        "Continuous numerical data",
        "Time-series data",
        "Discrete categorical data"
      ],
      "answerIndex": 3,
      "solution": "A **bar graph** places gaps between rectangular bars to compare counts or measurements across **discrete categorical data** (such as equipment brands, feeder districts, or defect types). (Correct answer: Choice D.)",
      "calculatorTip": "Discrete named categories (separated bars) $\\to$ **Bar graph**; continuous binned numbers (touching bars) $\\to$ Histogram.",
      "trap": "Choice B (continuous numerical intervals) belongs in a histogram; Choice C (time-series trends) is best shown with a line graph; Choice A (continuous probability density) is drawn as a smooth PDF curve.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-054",
      "number": 54,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q13)",
      "prompt": "Which graph is most appropriate for displaying continuous numerical data grouped into intervals?",
      "choices": [
        "Line graph",
        "Pie chart",
        "Histogram",
        "Bar graph"
      ],
      "answerIndex": 2,
      "solution": "A **histogram** groups continuous numerical measurements into contiguous class intervals (bins) along the horizontal axis, using touching bars whose heights (or areas) reveal the shape, center, and spread of the frequency distribution. (Correct answer: Choice C.)",
      "calculatorTip": "Keyword trigger: 'continuous numerical data grouped into intervals' = **Histogram** every time.",
      "trap": "Choice A (line graph) tracks sequential trends over time; Choice D (bar graph) compares separated discrete categories; Choice B (pie chart) displays percentage shares of a categorical whole.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-055",
      "number": 55,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q14)",
      "prompt": "What does each 'slice' in a pie chart represent?",
      "choices": [
        "Part of the total percentage",
        "Independent random events",
        "Raw absolute frequency",
        "Elapsed time period"
      ],
      "answerIndex": 0,
      "solution": "A pie chart splits a full $360^\\circ$ circle ($100\\%$ total) into sectors whose central angles $\\theta_i = 360^\\circ \\cdot (f_i / N)$ are proportional to each category's share—so each slice represents a **part of the total percentage** (relative frequency). (Correct answer: Choice A.)",
      "calculatorTip": "A pie chart alone cannot tell you total sample size $N$—slices encode **relative percentages** summing to $100\\%$, not raw counts.",
      "trap": "Choice C fails because two datasets with counts $(5, 5)$ and $(500, 500)$ produce identical $50\\%$ pie slices; Choice D belongs on a line chart's horizontal axis; Choice B confuses descriptive charts with probability theory.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-056",
      "number": 56,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q15)",
      "prompt": "Which of the following graphs best shows trends over time?",
      "choices": [
        "Bar graph",
        "Line graph",
        "Pie chart",
        "Histogram"
      ],
      "answerIndex": 1,
      "solution": "A **line graph** plots ordered observations against time along the horizontal axis and connects consecutive points with segments, making upward/downward slopes, cycles, and trends over time immediately visible. (Correct answer: Choice B.)",
      "calculatorTip": "Time on the $x$-axis + spotting rises, dips, and trends $\\implies$ **Line graph**.",
      "trap": "Choice C (pie chart) gives a static snapshot of percentage shares; Choice D (histogram) aggregates values into frequency bins and discards time order; Choice A (bar graph) primarily compares discrete categories.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-057",
      "number": 57,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Convergence Order",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q16)",
      "prompt": "Per iteration near a simple root, compared to the Newton-Raphson method, the Secant Method:",
      "choices": [
        "Always fails",
        "Converges faster",
        "Converges slower",
        "Never converges"
      ],
      "answerIndex": 2,
      "solution": "Near a simple root, Newton-Raphson has **quadratic** convergence (order $p = 2$), whereas the Secant Method has **superlinear** convergence of golden-ratio order $p = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$. Because $1.618 < 2$, the Secant Method **converges slower** per iteration (trading a bit of per-step speed to avoid computing $f'(x)$). (Correct answer: Choice C.)",
      "calculatorTip": "Convergence speed ladder: Bisection ($p = 1$) < **Secant ($p \\approx 1.618$)** < Newton-Raphson ($p = 2$).",
      "trap": "Choice B reverses the orders ($1.618 < 2$ per iteration, though note Secant uses only $1$ function evaluation per step vs Newton's $2$); Choices A and D are false because Secant converges rapidly whenever started reasonably close to a simple root.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-058",
      "number": 58,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q18)",
      "prompt": "What kind of graph is best suited for showing how a single quantity is broken down into percentages of a whole?",
      "choices": [
        "Pie chart",
        "Line graph",
        "Histogram",
        "Bar graph"
      ],
      "answerIndex": 0,
      "solution": "A **pie chart** is specifically designed to display a **part-to-whole** breakdown, where all slices together represent $100\\%$ of the total quantity (such as budget shares or load composition by sector). (Correct answer: Choice A.)",
      "calculatorTip": "Phrase 'broken down into percentages of a whole' $\\implies$ **Pie chart**.",
      "trap": "Choice D (bar graph) emphasizes side-by-side category comparisons rather than summing visually to a closed $100\\%$ whole; Choice B (line graph) tracks trends over time; Choice C (histogram) shows frequency distributions across continuous bins.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-059",
      "number": 59,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Chart Selection",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q20)",
      "prompt": "Among the four options below, if you want to visually emphasize the relative proportional size of categories within a total, which graph should you choose?",
      "choices": [
        "Scatter plot",
        "Line graph",
        "Pie chart",
        "Histogram"
      ],
      "answerIndex": 2,
      "solution": "Among these four chart types, only a **pie chart** displays discrete categories as proportional slices of a $100\\%$ whole—the other three require numerical or ordered quantitative axes. (Correct answer: Choice C.)",
      "calculatorTip": "Eliminate by data type: histogram, line graph, and scatter plot all require quantitative/ordered axes, leaving **Pie chart** for categorical shares.",
      "trap": "Choice D (histogram) bins continuous numeric variables; Choice B (line graph) tracks continuous/time trends; Choice A (scatter plot) plots pairs of continuous numeric variables $(x, y)$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-060",
      "number": 60,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q22)",
      "prompt": "In a standard bar graph, the height of each vertical bar represents:",
      "choices": [
        "The overall mean of the dataset",
        "The value or frequency of that category",
        "The percentage change from the prior bar",
        "The running cumulative frequency"
      ],
      "answerIndex": 1,
      "solution": "Each bar in a vertical bar graph stands for one category, and its height directly encodes **the value or frequency (count) of that category** measured against the vertical scale. (Correct answer: Choice B.)",
      "calculatorTip": "Simple check: taller bar = bigger count or magnitude for that specific category.",
      "trap": "Choice C (percentage change) is not what standard bar heights plot; Choice D (cumulative frequency) is plotted by an ogive curve; Choice A (dataset mean) is a single summary number, not individual bar heights.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-061",
      "number": 61,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Histogram vs Bar Graph",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q23)",
      "prompt": "Visually, a histogram differs from a standard bar graph because:",
      "choices": [
        "Adjacent bars touch each other in a histogram",
        "Histograms display only unordered discrete categories",
        "Adjacent bars are separated by wide gaps in a histogram",
        "Histograms can only display percentages"
      ],
      "answerIndex": 0,
      "solution": "Because a histogram plots **continuous** intervals with no breaks between neighboring class boundaries (e.g., $60$–$70$, $70$–$80$, $80$–$90$), **adjacent bars touch each other** (unless an interval happens to have zero frequency). Standard bar graphs leave deliberate gaps between bars to emphasize distinct, separate categories. (Correct answer: Choice A.)",
      "calculatorTip": "Continuous scale $\\to$ **touching bars** (Histogram); separate categories $\\to$ gaps between bars (Bar graph).",
      "trap": "Choice C describes a bar graph (not a histogram); Choice B reverses the data type (histograms use continuous numerical intervals); Choice D is false because histograms routinely display raw counts, relative frequencies, or probability densities.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-062",
      "number": 62,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Bivariate Analysis",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q26)",
      "prompt": "What is the main use of a scatter plot?",
      "choices": [
        "Show proportional parts of a whole",
        "Display a single-variable frequency distribution",
        "Show correlation between two numerical variables",
        "Track sequential changes along a single time axis"
      ],
      "answerIndex": 2,
      "solution": "A **scatter plot** graphs paired measurements $(x_i, y_i)$ as dots on a 2D Cartesian plane so you can visually inspect the **correlation or association between two numerical variables** (linear vs nonlinear, positive vs negative, outliers). (Remember: a scatter plot reveals correlation, not proof of causation!) (Correct answer: Choice C.)",
      "calculatorTip": "Two paired quantitative measurements $(x, y)$ $\\to$ **Scatter plot** to check correlation.",
      "trap": "Choice A is a pie chart; Choice B is a histogram; Choice D is a line graph.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-063",
      "number": 63,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Applied Chart Selection",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q27)",
      "prompt": "Which graph would best display the trend in monthly sales across an entire year?",
      "choices": [
        "Pie chart",
        "Bar graph",
        "Line graph",
        "Histogram"
      ],
      "answerIndex": 2,
      "solution": "Monthly sales from January through December form an ordered **time series**. A **line graph** connects the $12$ monthly values in chronological order, making seasonal peaks, dips, and overall upward or downward trends easiest to read at a glance. (Correct answer: Choice C.)",
      "calculatorTip": "Months across a year = ordered time axis $\\implies$ **Line graph** highlights the trajectory best.",
      "trap": "Choice A (pie chart) destroys chronological order and becomes cluttered with $12$ slices; Choice B (bar graph) focuses on comparing separate categories rather than continuous month-to-month slope; Choice D (histogram) bins magnitudes and loses which month each sale occurred in.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-064",
      "number": 64,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Data Visualization",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q28)",
      "prompt": "A graph that displays individual data points $(x, y)$ without connecting lines to show relationships between two variables is called a:",
      "choices": [
        "Bar graph",
        "Histogram",
        "Line graph",
        "Scatter plot"
      ],
      "answerIndex": 3,
      "solution": "A **scatter plot** plots unconnected dots at each $(x, y)$ coordinate pair so clusters, linear trends, and outliers stand out clearly without artificial lines zigzagging between observations. (Correct answer: Choice D.)",
      "calculatorTip": "Unconnected $(x, y)$ dots showing two-variable relationship = **Scatter plot**.",
      "trap": "Choice C (line graph) explicitly connects sequential points with line segments; Choices A (bar graph) and B (histogram) use rectangular bars rather than individual coordinate points.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-065",
      "number": 65,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Chart Selection",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q29)",
      "prompt": "Which graph is best suited to compare quantities side by side among different discrete categories?",
      "choices": [
        "Scatter plot",
        "Bar graph",
        "Histogram",
        "Line graph"
      ],
      "answerIndex": 1,
      "solution": "A **bar graph** aligns separate bars along a common baseline, making it the clearest visual tool for comparing magnitudes across different discrete categories (like energy output by power plant type). (Correct answer: Choice B.)",
      "calculatorTip": "Comparing quantities across named categories $\\implies$ **Bar graph**.",
      "trap": "Choice D (line graph) implies continuous order/time between points; Choice A (scatter plot) compares two continuous numeric variables; Choice C (histogram) groups one continuous variable into touching numeric intervals.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-066",
      "number": 66,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Applied Chart Selection",
      "sourceTag": "G-Forms · GF-MATH-12 (GF-MATH-12-Q30)",
      "prompt": "What type of graph is best used to visualize student test scores grouped into score ranges (such as $60$–$69$, $70$–$79$, $80$–$89$)?",
      "choices": [
        "Histogram",
        "Scatter plot",
        "Line graph",
        "Pie chart"
      ],
      "answerIndex": 0,
      "solution": "Exam scores grouped into consecutive numerical ranges (class intervals) form a grouped frequency distribution—the textbook use case for a **histogram**, which shows where scores cluster and whether the distribution is symmetric or skewed. (Correct answer: Choice A.)",
      "calculatorTip": "Scores grouped into consecutive ranges/bins $\\implies$ **Histogram**.",
      "trap": "Choice D (pie chart) obscures distribution shape and skew; Choice C (line graph) is for ordered time trends; Choice B (scatter plot) requires two paired numerical variables per student.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-067",
      "number": 67,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Convergence Speed",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q01)",
      "prompt": "Which of the following numerical methods generally exhibits the fastest convergence order near a simple solution?",
      "choices": [
        "Jacobi Method",
        "Newton-Raphson Method",
        "Bisection Method",
        "Gauss-Seidel Method"
      ],
      "answerIndex": 1,
      "solution": "Near a simple root ($f'(\\alpha) \\ne 0$), the **Newton-Raphson Method** achieves **quadratic convergence** (order $p = 2$, roughly doubling correct digits per iteration). By contrast, Bisection, Gauss-Seidel, and Jacobi all converge only **linearly** (order $p = 1$). (Correct answer: Choice B.)",
      "calculatorTip": "Compare orders of convergence: **Newton-Raphson ($p = 2$)** beats linear methods ($p = 1$: Bisection, Jacobi, Gauss-Seidel).",
      "trap": "Choices C (Bisection, error halved each step), D (Gauss-Seidel, error scaled by $\\rho(T_{\\text{GS}})$), and A (Jacobi, error scaled by $\\rho(T_J)$) are all first-order linear methods.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-068",
      "number": 68,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Jacobi vs Gauss-Seidel Speed",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q02)",
      "prompt": "For typical diagonally dominant or tridiagonal linear systems, which iterative method generally converges slower: Jacobi or Gauss-Seidel?",
      "choices": [
        "Jacobi",
        "Both always require the exact same number of iterations",
        "Gauss-Seidel",
        "Depends only on the right-hand side vector"
      ],
      "answerIndex": 0,
      "solution": "By the **Stein-Rosenberg theorem**, for standard matrices with nonnegative Jacobi matrix $T_J \\ge 0$ (including classic tridiagonal systems where $\\rho(T_{\\text{GS}}) = \\rho(T_J)^2$), **Jacobi generally converges slower** than Gauss-Seidel—often needing roughly twice as many iterations—because Jacobi waits until the end of the sweep before using any newly improved values. (Note: rare non-monotone matrices exist where Jacobi converges while Gauss-Seidel diverges, which is why the stem carefully says 'generally'.) (Correct answer: Choice A.)",
      "calculatorTip": "For classic tridiagonal systems, $\\rho(T_{\\text{GS}}) = \\rho(T_J)^2 \\implies$ Gauss-Seidel cuts iteration count roughly in half, so **Jacobi** is generally slower.",
      "trap": "Choice C reverses the typical ranking; Choice D is false because asymptotic convergence rate depends on the iteration matrix $T$ (from $A$), not the right-hand side $\\mathbf{b}$; Choice B is false because immediate updates alter the spectral radius.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-069",
      "number": 69,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "In-Place Updating",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q04)",
      "prompt": "Which iterative method uses the newest available variable value immediately after computation within the same iteration?",
      "choices": [
        "Newton-Raphson Method",
        "Gauss-Seidel Method",
        "Bisection Method",
        "Jacobi Method"
      ],
      "answerIndex": 1,
      "solution": "In the **Gauss-Seidel Method**, as soon as $x_1^{(k+1)}$ is computed from row $1$, it is immediately substituted into row $2$ to compute $x_2^{(k+1)}$, and so on through row $n$—updating variables in place within the same sweep. (Correct answer: Choice B.)",
      "calculatorTip": "Immediate in-place variable reuse inside a linear-system sweep = **Gauss-Seidel**.",
      "trap": "Choice D (Jacobi) freezes all old values $\\mathbf{x}^{(k)}$ until every component for iteration $k+1$ has been calculated; Choices C (Bisection) and A (Newton-Raphson) are root-finding methods rather than sequential-update linear sweeps.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-070",
      "number": 70,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Bisection Bracketing",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q05)",
      "prompt": "In the Bisection Method, a necessary condition for the starting bracket $[a, b]$ (assuming neither endpoint is already a root) is:",
      "choices": [
        "Both endpoint values $f(a)$ and $f(b)$ must be negative",
        "Function values $f(a)$ and $f(b)$ must have opposite signs",
        "Both endpoint values $f(a)$ and $f(b)$ must be positive",
        "Derivatives $f'(a)$ and $f'(b)$ must exist at both endpoints"
      ],
      "answerIndex": 1,
      "solution": "To bracket a root with the Bisection Method, the function values at the endpoints must lie on opposite sides of the $x$-axis—meaning **$f(a)$ and $f(b)$ must have opposite signs** ($f(a)\\cdot f(b) < 0$). (Combined with continuity on $[a, b]$, this guarantees a root inside $(a, b)$.) (Correct answer: Choice B.)",
      "calculatorTip": "Always test $f(a)\\cdot f(b) < 0$ before doing a single bisection step!",
      "trap": "Choices C and A keep both endpoints on the same side of zero ($f(a)f(b) > 0$), so Bisection cannot tell which half contains a root; Choice D is false because Bisection never uses derivatives.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-071",
      "number": 71,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Method Purpose",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q06)",
      "prompt": "What is the main purpose of the Bisection Method?",
      "choices": [
        "To approximate a function's derivative",
        "To minimize truncation errors in numerical integration",
        "To find roots of an equation by repeatedly halving intervals",
        "To solve a system of linear equations"
      ],
      "answerIndex": 2,
      "solution": "The **Bisection Method** is a bracketing root-finder designed **to find roots of $f(x) = 0$ by repeatedly cutting a sign-changing interval $[a, b]$ in half** at $c = \\frac{a+b}{2}$ and keeping whichever sub-interval still brackets the sign change. (Correct answer: Choice C.)",
      "calculatorTip": "'Bi-section' literally means 'cut into two equal halves' to trap a root.",
      "trap": "Choice A is numerical differentiation (finite differences); Choice D is linear algebra solvers (Gauss-Seidel, Jacobi, Gaussian elimination); Choice B is numerical quadrature (Trapezoidal, Simpson's, Romberg).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-072",
      "number": 72,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Jacobi Update Rule",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q07)",
      "prompt": "In the Jacobi Method for linear systems, the unknown variables are updated:",
      "choices": [
        "Only one variable at a time based on maximum residual",
        "Sequentially in place within the same sweep",
        "Randomly at each step",
        "Simultaneously using previous iteration values"
      ],
      "answerIndex": 3,
      "solution": "In **Jacobi's Method**, every component $x_i^{(k+1)} = \\frac{1}{a_{ii}}\\left(b_i - \\sum_{j \\ne i} a_{ij} x_j^{(k)}\\right)$ depends strictly on the previous iterate $\\mathbf{x}^{(k)}$, so all variables are updated **simultaneously using previous iteration values**—a structure that also makes Jacobi easy to parallelize. (Correct answer: Choice D.)",
      "calculatorTip": "Jacobi = **simultaneous** (uses $\\mathbf{x}^{(k)}$ for all rows); Gauss-Seidel = sequential in place.",
      "trap": "Choice B describes Gauss-Seidel; Choice C is false because Jacobi is fully deterministic; Choice A describes Southwell's relaxation method, not Jacobi.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-073",
      "number": 73,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Derivative-Free Methods",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q09)",
      "prompt": "Which of the following root-finding methods does NOT require analytical derivative evaluation?",
      "choices": [
        "Newton-Raphson Method",
        "Secant Method",
        "Both Newton-Raphson and Secant Method",
        "None of the above"
      ],
      "answerIndex": 1,
      "solution": "The **Secant Method** eliminates the need to compute $f'(x)$ analytically by approximating the slope with the finite difference $\\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$ from the last two iterates. (Correct answer: Choice B.)",
      "calculatorTip": "Need derivative $f'(x)$? Yes for Newton-Raphson; **NO** for Secant (and Bisection / False Position).",
      "trap": "Choice A (Newton-Raphson) explicitly requires $f'(x_n)$ at every step, which automatically rules out Choice C ('Both') as well as Choice D ('None of the above').",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-074",
      "number": 74,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Open Method Risk",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q10)",
      "prompt": "What is the main weakness of the Secant Method?",
      "choices": [
        "It works only for symmetric functions",
        "It may fail to converge if initial guesses are poor",
        "It is always slower than Bisection",
        "It requires analytical derivative computation"
      ],
      "answerIndex": 1,
      "solution": "Because the Secant Method is an **open** (unbracketed) method, it does not maintain a sign-changing bracket around the root—so **it may diverge or divide by zero** (if $f(x_n) = f(x_{n-1})$) when started from poor initial guesses $x_0, x_1$. (Correct answer: Choice B.)",
      "calculatorTip": "Secant trade-off: faster than Bisection ($p \\approx 1.618$) and derivative-free, BUT unbracketed—so poor guesses can make it **diverge**.",
      "trap": "Choice D is false because avoiding derivatives is Secant's main advantage; Choice A is false because symmetry is never required; Choice C is false because Secant's superlinear order ($p \\approx 1.618$) beats Bisection's linear order ($p = 1$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-075",
      "number": 75,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Numerical Vocabulary",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q13)",
      "prompt": "In convergent iterative numerical methods, what is an 'iteration'?",
      "choices": [
        "A single step moving closer to the solution",
        "A closed-form exact analytical solution",
        "The final rounding check after solving",
        "Unstructured random guessing of values"
      ],
      "answerIndex": 0,
      "solution": "An **iteration** is one pass of the algorithm's update formula that takes the current approximation $x^{(k)}$ and produces the next refined estimate $x^{(k+1)}$—in a convergent method, **a single step moving closer to the true solution**. (Correct answer: Choice A.)",
      "calculatorTip": "One loop cycle $x^{(k)} \\to x^{(k+1)}$ = one **iteration**; stop when $|x^{(k+1)} - x^{(k)}|$ meets tolerance.",
      "trap": "Choice B describes analytical algebra, not numerical iteration; Choice D ignores the deterministic update rule; Choice C happens only after all iterations have finished.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-076",
      "number": 76,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Convergence Order",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q15)",
      "prompt": "What is the standard order (rate) of convergence of the Newton-Raphson Method near a simple root?",
      "choices": [
        "Linear",
        "Superlinear ($1 < p < 2$)",
        "Exponential",
        "Quadratic"
      ],
      "answerIndex": 3,
      "solution": "Near a simple root ($f'(\\alpha) \\ne 0$), the Newton-Raphson error satisfies $|e_{n+1}| \\approx C |e_n|^2$, which is **quadratic convergence** (order $p = 2$). (Note: at a multiple root of multiplicity $m > 1$, unmodified Newton-Raphson degrades to linear convergence.) (Correct answer: Choice D.)",
      "calculatorTip": "Order $p = 2$ (**Quadratic**) is Newton-Raphson's signature speed—digits of accuracy roughly double each step!",
      "trap": "Choice A (linear, $p = 1$) describes Bisection, Jacobi, and Gauss-Seidel; Choice B (superlinear $1 < p < 2$) describes the Secant Method ($p \\approx 1.618$); Choice C ('exponential') is not a standard numerical convergence order label.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-077",
      "number": 77,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Open Method Risk",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q17)",
      "prompt": "If the initial guess $x_0$ is very poor, the Newton-Raphson Method:",
      "choices": [
        "Always converges to the nearest root",
        "Guarantees a global solution across all roots",
        "May diverge",
        "Is guaranteed to converge faster"
      ],
      "answerIndex": 2,
      "solution": "Newton-Raphson is only **locally** convergent: if $x_0$ starts far from the root (for example near a flat local extremum or inflection point where tangent lines shoot far away), the sequence **may diverge** or enter a cycle instead of reaching the root. (Correct answer: Choice C.)",
      "calculatorTip": "Newton-Raphson = fast locally, NOT globally safe! A bad $x_0$ **may diverge** (for example $f(x) = \\arctan x$ diverges for $|x_0| > 1.392$).",
      "trap": "Choices A and B falsely claim global guaranteed convergence (only bracketing methods like Bisection guarantee convergence once bracketed); Choice D is backward because a bad guess adds iterations or causes divergence.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-078",
      "number": 78,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Finite-Difference Slope",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q18)",
      "prompt": "Which root-finding method approximates the derivative $f'(x_n)$ using a finite difference?",
      "choices": [
        "Secant Method",
        "Newton-Raphson Method",
        "Gauss-Seidel Method",
        "Bisection Method"
      ],
      "answerIndex": 0,
      "solution": "The **Secant Method** takes Newton-Raphson's formula $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ and replaces the exact derivative $f'(x_n)$ with the backward **finite-difference approximation** $$f'(x_n) \\approx \\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$$ (Correct answer: Choice A.)",
      "calculatorTip": "Plug $f'(x_n) \\approx \\frac{f(x_n)-f(x_{n-1})}{x_n-x_{n-1}}$ into Newton-Raphson and you literally derive the **Secant Method**!",
      "trap": "Choice D (Bisection) uses only signs at midpoints, never slope approximations; Choice B (Newton-Raphson) uses the exact analytical derivative $f'(x_n)$; Choice C (Gauss-Seidel) solves linear systems rather than approximating a derivative.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-079",
      "number": 79,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Method Selection",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q22)",
      "prompt": "When is the Newton-Raphson Method preferred over the Bisection Method?",
      "choices": [
        "When the function is discontinuous at the root",
        "When providing any initial guess is not allowed",
        "When faster convergence is needed and the derivative is readily available",
        "For all nonlinear equations regardless of derivative behavior"
      ],
      "answerIndex": 2,
      "solution": "Newton-Raphson shines **when faster (quadratic) convergence is needed and $f'(x)$ is easy to compute** (and a reasonable initial guess near a simple root is known). Instead of taking $30$–$50$ halving steps like Bisection, Newton-Raphson often hits $10$-digit precision in $4$–$6$ steps. (Correct answer: Choice C.)",
      "calculatorTip": "Pick **Newton-Raphson** for speed when $f'(x)$ is cheap and nonzero; pick **Bisection** when reliability matters or $f'(x)$ is messy.",
      "trap": "Choice A fails because Newton-Raphson requires differentiability (hence continuity); Choice B is false because Newton-Raphson DOES require an initial guess $x_0$; Choice D ignores cases where $f'(x) = 0$ or $f'(x)$ is undefined.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-080",
      "number": 80,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Guaranteed Convergence",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q23)",
      "prompt": "Among these root-finding methods, which one is globally guaranteed to converge once valid starting conditions ($f$ continuous with $f(a)f(b) < 0$) are satisfied?",
      "choices": [
        "Secant Method",
        "Bisection Method",
        "Newton-Raphson Method",
        "None of these"
      ],
      "answerIndex": 1,
      "solution": "Once $f$ is continuous on $[a, b]$ with opposite signs at the endpoints, the **Bisection Method** shrinks the root-containing bracket by exactly half every step ($|e_n| \\le \\frac{b-a}{2^n} \\to 0$), making convergence **mathematically guaranteed**. (Correct answer: Choice B.)",
      "calculatorTip": "Slow and steady wins on reliability: **Bisection** is the guaranteed-convergence workhorse.",
      "trap": "Choices A (Secant) and C (Newton-Raphson) are open methods that can still diverge unless started sufficiently close to a simple root (with no simple universal check like $f(a)f(b) < 0$); Choice D fails because Bisection is guaranteed.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-081",
      "number": 81,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Secant Formula Structure",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q24)",
      "prompt": "In its root-finding update step, the Secant Method replaces the true derivative $f'(x_n)$ with a:",
      "choices": [
        "Finite-difference slope between two iterates",
        "Random slope estimate",
        "Exact tangent-line slope at one point",
        "Symbolic analytical derivative"
      ],
      "answerIndex": 0,
      "solution": "The Secant Method substitutes the **finite-difference slope between two iterates**, $\\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$ (the slope of the secant line through $(x_{n-1}, f(x_{n-1}))$ and $(x_n, f(x_n))$), in place of $f'(x_n)$. (Correct answer: Choice A.)",
      "calculatorTip": "Secant line through 2 points $\\to$ rise over run $= \\frac{f(x_n) - f(x_{n-1})}{x_n - x_{n-1}}$ (**finite-difference slope**).",
      "trap": "Choice B is nonsensical; Choices C (exact tangent slope) and D (analytical derivative) both describe the true derivative $f'(x_n)$ used by Newton-Raphson, not what Secant replaces it with.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-082",
      "number": 82,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Speed vs Reliability",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q25)",
      "prompt": "Which root-finding method typically converges much faster than Bisection but is not always guaranteed to converge?",
      "choices": [
        "Newton-Raphson",
        "Bisection",
        "Gauss-Seidel",
        "Simpson's Rule"
      ],
      "answerIndex": 0,
      "solution": "**Newton-Raphson** offers quadratic convergence ($p = 2$, far faster than Bisection's linear halving), yet because it does not maintain a bracket around the root, it **is not globally guaranteed to converge** from every starting guess. (Correct answer: Choice A.)",
      "calculatorTip": "Fast ($p = 2$) + unbracketed risk = **Newton-Raphson**.",
      "trap": "Choice D (Simpson's Rule) is for numerical integration, not root-finding; Choice B (Bisection) cannot be faster than itself; Choice C (Gauss-Seidel) is a linear-system solver with linear convergence.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-083",
      "number": 83,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Superlinear Convergence",
      "sourceTag": "G-Forms · GF-MATH-13 (GF-MATH-13-Q28)",
      "prompt": "Which method converges at a superlinear rate ($p \\approx 1.618$), faster than linear but not quite quadratic?",
      "choices": [
        "Newton-Raphson",
        "Jacobi",
        "Secant",
        "Bisection"
      ],
      "answerIndex": 2,
      "solution": "Near a simple root, the **Secant Method** achieves convergence order equal to the golden ratio $\\phi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$—strictly **superlinear** ($1 < p < 2$), beating linear methods ($p = 1$) while stopping just short of Newton-Raphson's quadratic rate ($p = 2$). (Correct answer: Choice C.)",
      "calculatorTip": "Memorize the golden ratio $\\phi \\approx 1.618$ for the **Secant Method** ($1 < 1.618 < 2$).",
      "trap": "Choice A (Newton-Raphson) is full quadratic ($p = 2$); Choices D (Bisection) and B (Jacobi) are only linear ($p = 1$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-084",
      "number": 84,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Differentiability Requirement",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q01)",
      "prompt": "Which root-finding method explicitly requires evaluating the derivative of the function for its update formula?",
      "choices": [
        "Newton-Raphson Method",
        "Secant Method",
        "Bisection Method",
        "None of the above"
      ],
      "answerIndex": 0,
      "solution": "The **Newton-Raphson Method** directly uses $f'(x_n)$ in its formula $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$, so the function must be differentiable (with $f'(x_n) \\ne 0$) to compute each step. (Correct answer: Choice A.)",
      "calculatorTip": "See $f'(x_n)$ in the denominator $\\implies$ **Newton-Raphson** is the one that demands differentiability.",
      "trap": "Choice B (Secant) uses only two function values $f(x_n), f(x_{n-1})$ without differentiating; Choice C (Bisection) needs only continuity and a sign change; Choice D fails because Choice A is exact.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-085",
      "number": 85,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Database Normalization",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q02)",
      "prompt": "In relational data management and analysis, what is Data Normalization?",
      "choices": [
        "Encrypting database records to block unauthorized access",
        "Creating multiple duplicate copies of data for disaster backup",
        "Organizing data into structured tables to eliminate redundancy and inconsistencies",
        "Visualizing summary statistics with pie charts and bar graphs"
      ],
      "answerIndex": 2,
      "solution": "In relational database design, **data normalization** structures data into clean, linked tables following normal forms (1NF, 2NF, 3NF, BCNF) **to eliminate unnecessary duplication (redundancy) and update/insertion/deletion inconsistencies**. (Note: in statistics and machine learning, 'normalization' also refers to rescaling numeric features to a common range such as $[0, 1]$—here Choice C is the exact database-normalization definition.) (Correct answer: Choice C.)",
      "calculatorTip": "Database **normalization** = split cleanly into structured tables to remove redundant copies and anomalies.",
      "trap": "Choice B describes data replication/backup (which intentionally creates copies, the opposite of removing redundancy); Choice A is data encryption/security; Choice D is data visualization.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-086",
      "number": 86,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Database Normalization",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q04)",
      "prompt": "Which of the following is a direct violation of relational database normalization principles?",
      "choices": [
        "Using unique primary keys",
        "Storing repeating groups in a table",
        "Linking tables with valid foreign keys",
        "Avoiding unnecessary null entries"
      ],
      "answerIndex": 1,
      "solution": "**Storing repeating groups in a table** (such as cramming multiple phone numbers or item columns `Item1, Item2, Item3` into one row) breaks atomicity and directly violates **First Normal Form (1NF)**, the foundation of database normalization. (Correct answer: Choice B.)",
      "calculatorTip": "1NF rule #1: every cell holds ONE atomic value—NO **repeating groups**!",
      "trap": "Choices A (unique primary keys), D (handling nulls cleanly), and C (foreign keys linking normalized tables) are all standard good practices of normalized relational design, not violations.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-087",
      "number": 87,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Database Normal Forms",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q08)",
      "prompt": "Which relational normal form eliminates multi-valued attributes (forcing every column value to be atomic)?",
      "choices": [
        "Third Normal Form (3NF)",
        "Fourth Normal Form (4NF)",
        "Second Normal Form (2NF)",
        "First Normal Form (1NF)"
      ],
      "answerIndex": 3,
      "solution": "**First Normal Form (1NF)** requires every attribute domain to contain only indivisible (**atomic**) single values—explicitly removing **multi-valued attributes** (like storing `{Phone1, Phone2}` in a single cell) and repeating groups. (Correct answer: Choice D.)",
      "calculatorTip": "Normal-form ladder: **1NF** = atomic values (no multi-valued attributes); 2NF = no partial key dependencies; 3NF = no transitive dependencies; 4NF = no multi-valued dependencies.",
      "trap": "Do not confuse Choice B (4NF) with Choice D (1NF): **1NF** removes multi-valued **attributes** inside a cell, whereas **4NF** removes independent multi-valued **dependencies** ($X \\twoheadrightarrow Y$) in tables that are already in 1NF/BCNF! Choices C (2NF) and A (3NF) assume 1NF is already satisfied.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-088",
      "number": 88,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Load-Flow Trade-Off",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q11)",
      "prompt": "Compared to Gauss-Seidel on a nonlinear system (such as AC power-flow equations), the Newton-Raphson Method typically has:",
      "choices": [
        "The same number of iterations with simpler per-step arithmetic",
        "Fewer iterations but more computation time per iteration",
        "Completely random convergence behavior",
        "More iterations but less computation time per iteration"
      ],
      "answerIndex": 1,
      "solution": "In nonlinear systems like power-system load flow, **Newton-Raphson** converges quadratically—so it needs **fewer iterations**—but each iteration must assemble and solve a full Jacobian linear system $J\\Delta\\mathbf{x} = -\\mathbf{F}(\\mathbf{x})$, taking **more time per iteration** than Gauss-Seidel's simple one-variable-at-a-time updates. (Correct answer: Choice B.)",
      "calculatorTip": "Classic EE power-flow trade-off: **Newton-Raphson** = fewer iterations, heavier per step (Jacobian); **Gauss-Seidel** = more iterations, lighter per step.",
      "trap": "Choice D describes Gauss-Seidel relative to Newton-Raphson (backward!); Choice A ignores quadratic speed and Jacobian cost; Choice C is false because both methods are completely deterministic.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-089",
      "number": 89,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Database Design Trade-Off",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q12)",
      "prompt": "In database design, what is denormalization?",
      "choices": [
        "Encrypting normalized database tables for data security",
        "Combining tables for faster reads at higher redundancy",
        "Plotting relational database structures on a bar graph",
        "Splitting related records into even more separate tables"
      ],
      "answerIndex": 1,
      "solution": "**Denormalization** intentionally merges previously separated normalized tables (or adds redundant precomputed columns) to reduce expensive multi-table joins—**improving query read speed at the deliberate cost of extra redundancy** and harder write/update maintenance. (Correct answer: Choice B.)",
      "calculatorTip": "Normalization = split tables (less redundancy, safer writes); **Denormalization** = merge tables (faster reads, controlled redundancy).",
      "trap": "Choice D describes further normalization (the exact opposite of denormalization); Choice A is encryption; Choice C is graphing/visualization.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-090",
      "number": 90,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Iteration vs Work Cost",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q13)",
      "prompt": "Which iterative method generally requires the fewest iterations to converge, but more computational work per iteration?",
      "choices": [
        "Newton-Raphson",
        "Jacobi",
        "Gauss-Seidel",
        "Secant"
      ],
      "answerIndex": 0,
      "solution": "**Newton-Raphson** achieves quadratic convergence ($p = 2$, taking the **fewest iterations**), at the price of evaluating both $f$ and $f'$ (or forming and factoring an entire $n \\times n$ Jacobian matrix in multivariable problems), which demands **more computation per iteration**. (Correct answer: Choice A.)",
      "calculatorTip": "Fewest steps + heaviest step cost (derivative / Jacobian) = **Newton-Raphson**.",
      "trap": "Choices C (Gauss-Seidel) and B (Jacobi) perform lightweight scalar updates per step and converge only linearly (more iterations); Choice D (Secant) needs only $1$ function evaluation per step (less work per step) and converges slower ($p \\approx 1.618$) than Newton-Raphson.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-091",
      "number": 91,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Jacobi Bottleneck",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q16)",
      "prompt": "Which iterative method is typically slower to converge because it relies strictly on previous iteration values for all variable updates?",
      "choices": [
        "Secant",
        "Newton-Raphson",
        "Gauss-Seidel",
        "Jacobi"
      ],
      "answerIndex": 3,
      "solution": "The **Jacobi** method computes every unknown in iteration $(k+1)$ using strictly the older values from iteration $(k)$, holding back fresh information until the entire sweep finishes—which typically makes it **slower to converge** than Gauss-Seidel on standard systems. (Correct answer: Choice D.)",
      "calculatorTip": "Uses ONLY old values $\\mathbf{x}^{(k)}$ for every update $\\implies$ **Jacobi**.",
      "trap": "Choice C (Gauss-Seidel) immediately plugs in each updated component within the same sweep; Choices B (Newton-Raphson) and A (Secant) are fast nonlinear root-finders, not simultaneous linear-system sweeps.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-092",
      "number": 92,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Diagonal Dominance Risk",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q18)",
      "prompt": "If a system of linear equations is NOT diagonally dominant, which method among the choices might struggle to converge or diverge?",
      "choices": [
        "Newton-Raphson Method",
        "Secant Method",
        "Gauss-Seidel Method",
        "Bisection Method"
      ],
      "answerIndex": 2,
      "solution": "Strict diagonal dominance is a **sufficient** guarantee for the **Gauss-Seidel Method** to converge ($\\rho(T_{\\text{GS}}) < 1$). When a linear system lacks diagonal dominance, that guarantee no longer holds, so Gauss-Seidel **might** converge slowly or diverge (whenever $\\rho(T_{\\text{GS}}) \\ge 1$)—though it can still converge if $\\rho(T_{\\text{GS}}) < 1$ (for example, if $A$ is symmetric positive definite). (Correct answer: Choice C.)",
      "calculatorTip": "Notice the exact math nuance: losing diagonal dominance does NOT guarantee divergence, only that **Gauss-Seidel** might fail if $\\rho(T_{\\text{GS}}) \\ge 1$! Always rearrange rows to put largest coefficients on the diagonal first.",
      "trap": "Choices A (Newton-Raphson), B (Secant), and D (Bisection) are root-finding algorithms for nonlinear equations $f(x) = 0$, not matrix-splitting linear solvers governed by diagonal dominance.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-093",
      "number": 93,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Jacobian Linearization",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q19)",
      "prompt": "Which method works best for solving systems of nonlinear equations by linearizing the system around the current point at each step?",
      "choices": [
        "Bisection Method",
        "Newton-Raphson Method",
        "Gauss-Seidel Method",
        "Secant Method"
      ],
      "answerIndex": 1,
      "solution": "Multivariable **Newton-Raphson** applies a first-order Taylor **linearization around the current point** $\\mathbf{x}_k$: $$\\mathbf{F}(\\mathbf{x}_k) + J(\\mathbf{x}_k)(\\mathbf{x}_{k+1} - \\mathbf{x}_k) = \\mathbf{0}$$ solving this local linear Jacobian system at every step for quadratic convergence near a simple solution. (Correct answer: Choice B.)",
      "calculatorTip": "Nonlinear system + 'linearizing around a point' = tangent hyperplane / Jacobian = **Newton-Raphson**!",
      "trap": "Choice A (Bisection) only brackets 1D scalar equations; Choice D (Secant) uses two points for a 1D chord (its multivariable generalizations like Broyden's method do not use exact local linearization); Choice C (Gauss-Seidel) performs scalar coordinate updates rather than local Jacobian linearization.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-094",
      "number": 94,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Secant Linear Interpolation",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q20)",
      "prompt": "Which method approximates a root by assuming the function is approximately linear between two points and taking that line's $x$-intercept?",
      "choices": [
        "Gauss-Seidel",
        "Jacobi",
        "Newton-Raphson",
        "Secant"
      ],
      "answerIndex": 3,
      "solution": "The **Secant** method draws a straight line connecting $(x_{n-1}, f(x_{n-1}))$ and $(x_n, f(x_n))$—treating $f(x)$ as approximately linear between those **two points**—and sets $x_{n+1}$ to where that secant line crosses the $x$-axis. (Correct answer: Choice D.)",
      "calculatorTip": "Straight line through **two points** $(x_{n-1}, f_{n-1})$ and $(x_n, f_n)$ $\\implies$ **Secant**; tangent at **one point** $\\implies$ Newton-Raphson.",
      "trap": "Choice C (Newton-Raphson) uses the tangent line at a single point (requiring $f'(x_n)$); Choices A (Gauss-Seidel) and B (Jacobi) solve linear systems $A\\mathbf{x} = \\mathbf{b}$, not 1D root-finding curves.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-095",
      "number": 95,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Eigenvalue Deflation",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q22)",
      "prompt": "What is the main purpose of matrix deflation in numerical eigenvalue problems?",
      "choices": [
        "To reduce the size of an eigenvalue problem by removing already-known eigenvalues",
        "To rescale a matrix for unit-length input-output normalization",
        "To convert any sparse matrix directly into a diagonal matrix in one step",
        "To estimate only the trace of a matrix"
      ],
      "answerIndex": 0,
      "solution": "Once an algorithm like the Power Method finds the dominant eigenvalue $\\lambda_1$ and eigenvector $\\mathbf{v}_1$, **matrix deflation** removes $\\lambda_1$ so you can extract $\\lambda_2, \\lambda_3, \\dots$ one by one: specifically, **Wielandt or similarity deflation** **reduces the problem to a smaller $(n - 1) \\times (n - 1)$ matrix** containing only the remaining unknown eigenvalues (whereas Hotelling deflation $A - \\lambda_1 \\mathbf{v}_1 \\mathbf{v}_1^T$ stays $n \\times n$ while shifting $\\lambda_1$ to $0$). (Correct answer: Choice A.)",
      "calculatorTip": "Find $\\lambda_1$ (Power Method) $\\to$ **Deflate** (strip out $\\lambda_1$, shrink $n\\times n$ to $(n-1)\\times(n-1)$) $\\to$ repeat for $\\lambda_2$!",
      "trap": "Choice B describes vector/feature normalization; Choice C is false because deflation removes one eigenvalue at a time (and often destroys sparsity); Choice D is trivial because the trace is simply the sum of the diagonal entries $\\sum a_{ii}$ without deflation.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-096",
      "number": 96,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Eigenvalue Deflation",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q23)",
      "prompt": "After finding one eigenpair, a $3 \\times 3$ eigenvalue problem can be reduced to a $2 \\times 2$ matrix using which of the following methods?",
      "choices": [
        "Matrix Deflation",
        "Newton-Raphson Method",
        "Jacobi Iteration",
        "Gauss-Seidel Method"
      ],
      "answerIndex": 0,
      "solution": "**Matrix Deflation** transforms the $3 \\times 3$ matrix into block-triangular form using the known eigenpair $(\\lambda_1, \\mathbf{v}_1)$—Wielandt deflation zeroes one entire row (leaving its column nonzero), while similarity deflation zeroes the subdiagonal entries of column $1$ (leaving $\\lambda_1$ on the $(1, 1)$ diagonal). Dropping that first row and column leaves a **$2 \\times 2$ submatrix** whose eigenvalues are the exact remaining eigenvalues $\\lambda_2, \\lambda_3$. (Correct answer: Choice A.)",
      "calculatorTip": "Shrinking an $n \\times n$ eigenvalue matrix to $(n-1) \\times (n-1)$ after extracting $\\lambda_1$ = **Matrix Deflation**.",
      "trap": "Choices D (Gauss-Seidel) and C (Jacobi Iteration) solve $A\\mathbf{x} = \\mathbf{b}$ without changing matrix dimension; Choice B (Newton-Raphson) finds roots of nonlinear equations.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-097",
      "number": 97,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Sparse Linear Solvers",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q25)",
      "prompt": "For a large sparse linear system, which iterative method is often preferred over Jacobi in serial computation because of faster convergence when properly ordered?",
      "choices": [
        "Secant",
        "Jacobi",
        "Gauss-Seidel",
        "Bisection"
      ],
      "answerIndex": 2,
      "solution": "For large sparse linear systems (like finite-difference grids or power networks), **Gauss-Seidel** preserves sparsity, uses half the vector storage (updating in place), and—when rows are properly ordered (e.g., diagonally dominant or red-black ordering)—**converges roughly twice as fast as Jacobi** because it immediately reuses fresh estimates. (Correct answer: Choice C.)",
      "calculatorTip": "Large sparse $A\\mathbf{x} = \\mathbf{b}$ + faster serial convergence than Jacobi $\\implies$ **Gauss-Seidel**.",
      "trap": "Choice B (Jacobi) cannot be preferred over itself and typically converges slower in serial sweeps; Choices A (Secant) and D (Bisection) are 1D root-finders, not sparse linear-system solvers.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-098",
      "number": 98,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Eigenvalue Extraction",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q26)",
      "prompt": "Which eigenvalue algorithm is most commonly paired with matrix deflation to find successive eigenvalues?",
      "choices": [
        "Power method",
        "Bisection method",
        "Jacobi linear iteration",
        "Newton-Raphson method"
      ],
      "answerIndex": 0,
      "solution": "The **Power method** repeatedly multiplies a vector by $A$ ($\\mathbf{v}_{k+1} = A\\mathbf{v}_k / \\|A\\mathbf{v}_k\\|$) to isolate only the single largest-magnitude (dominant) eigenvalue $\\lambda_1$. Pairing it with **matrix deflation** strips away $\\lambda_1$ so the Power method can run again to extract $\\lambda_2$, then $\\lambda_3$, and so on. (Correct answer: Choice A.)",
      "calculatorTip": "**Power method** alone finds ONLY the dominant $\\lambda_1$; pair with **deflation** to peel off $\\lambda_2, \\lambda_3, \\dots$!",
      "trap": "Choices D (Newton-Raphson) and B (Bisection) are scalar root-finders (not paired with matrix deflation); Choice C (Jacobi linear iteration) solves $A\\mathbf{x} = \\mathbf{b}$ rather than finding dominant eigenpairs.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    },
    {
      "id": "gfma2-099",
      "number": 99,
      "subtopic": "Engineering Data Analysis",
      "category": "Concept/Twist",
      "twistType": "Unbiased Variance Estimator",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q27)",
      "prompt": "Why is Bessel's correction (dividing by $n - 1$ instead of $n$) applied when calculating sample variance $s^2$?",
      "choices": [
        "Because we are estimating population variance $\\sigma^2$ from a sample",
        "Because the formula only works for very large sample sizes",
        "Because population standard deviation increases with sample size",
        "Because the sample mean $\\bar{x}$ is a biased estimator of $\\mu$"
      ],
      "answerIndex": 0,
      "solution": "When **estimating an unknown population variance $\\sigma^2$ from a sample**, we measure deviations from the sample mean $\\bar{x}$ rather than the unknown true mean $\\mu$. Because $\\bar{x}$ sits right at the center of the sample itself, $\\sum (x_i - \\bar{x})^2$ is systematically smaller than $\\sum (x_i - \\mu)^2$ by a factor of $\\frac{n-1}{n}$: $$E\\!\\left[\\frac{1}{n}\\sum_{i=1}^n (X_i - \\bar{X})^2\\right] = \\frac{n - 1}{n}\\sigma^2$$ Dividing by $n - 1$ (**Bessel's correction**) cancels this downward bias so $E[s^2] = \\sigma^2$ is exactly unbiased! (Correct answer: Choice A.)",
      "calculatorTip": "Estimating $\\sigma^2$ from a sample uses $1$ degree of freedom to compute $\\bar{x}$, leaving $df = n - 1$ — use calculator key `sx` ($n-1$), NOT `σx` ($n$)!",
      "trap": "Choice C is false because population $\\sigma$ is fixed (independent of sample size); Choice D is a major trap because the sample mean $\\bar{x}$ IS unbiased ($E[\\bar{X}] = \\mu$)—the bias is in the variance sum around $\\bar{x}$; Choice B is backward because Bessel's correction matters MOST for small samples (as $n \\to \\infty$, $\\frac{n}{n-1} \\to 1$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Engineering Data Analysis"
      ]
    },
    {
      "id": "gfma2-100",
      "number": 100,
      "subtopic": "Numerical Methods & Analysis",
      "category": "Concept/Twist",
      "twistType": "Sufficient Convergence",
      "sourceTag": "G-Forms · GF-MATH-14 (GF-MATH-14-Q29)",
      "prompt": "In the Jacobi method for $A\\mathbf{x} = \\mathbf{b}$, under which of the following conditions will the method definitely converge from any initial guess?",
      "choices": [
        "When the linear system is inconsistent",
        "When the coefficient matrix is strictly diagonally dominant",
        "When the initial guess vector is zero",
        "When the coefficient matrix is symmetric"
      ],
      "answerIndex": 1,
      "solution": "If $A$ is **strictly diagonally dominant** ($|a_{ii}| > \\sum_{j \\ne i} |a_{ij}|$ in every row), then every diagonal entry is nonzero and the Jacobi iteration matrix $T_J = -D^{-1}(L + U)$ has infinity norm $$\\|T_J\\|_\\infty = \\max_i \\frac{\\sum_{j \\ne i} |a_{ij}|}{|a_{ii}|} < 1 \\implies \\rho(T_J) \\le \\|T_J\\|_\\infty < 1$$ which **strictly guarantees convergence** from any initial vector $\\mathbf{x}^{(0)}$. (Note: strict diagonal dominance is a **sufficient** guarantee; the exact necessary-and-sufficient condition is $\\rho(T_J) < 1$.) (Correct answer: Choice B.)",
      "calculatorTip": "Check every row: $|\\text{diagonal}| > \\sum |\\text{off-diagonals}|$ $\\implies$ strict diagonal dominance $\\implies$ Jacobi (and Gauss-Seidel) **definitely converges**!",
      "trap": "Choice A (inconsistent system) has no solution to converge to; Choice D (symmetric) fails even for symmetric positive definite matrices—e.g. $A$ with $1$ on the diagonal and $0.8$ off-diagonal is SPD yet has $\\rho(T_J) = 1.6 > 1$ (Jacobi diverges!); Choice C is false because starting at $\\mathbf{x}^{(0)} = \\mathbf{0}$ never rescues a matrix with $\\rho(T_J) \\ge 1$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Numerical Methods & Analysis"
      ]
    }
  ]
});
