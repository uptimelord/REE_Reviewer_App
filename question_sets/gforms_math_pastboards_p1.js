window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "gforms_math_pastboards_p1",
  "title": "G-Forms Math Past Boards — Part 1 (Verified Practice)",
  "shortTitle": "G-Forms Math Pt 1",
  "subject": "Mathematics",
  "weekTag": "G-Forms Verified Practice",
  "recommendedMinutes": 180,
  "description": "133 independently Python-verified Mathematics practice problems curated from Telegram community Google Forms (GF-MATH-01 to GF-MATH-06), spanning Algebra & Trigonometry, Geometry & Conics, Calculus, Differential Equations, Probability & Statistics, and Advanced Math & Complex Numbers. Every calculation is independently asserted in Python and corrupted, duplicate, or ambiguous source items were quarantined. For practice and review only — never an official PRC board exam paper.",
  "codes": {
    "G-Forms Past Boards & Terms": "G-Forms Math"
  },
  "questions": [
    {
      "id": "gfma1-001",
      "number": 1,
      "subtopic": "Exponential Functions & Inequalities",
      "category": "Concept/Twist",
      "twistType": "Monotonic Composition Comparison",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q01)",
      "prompt": "Listed below are four functions denoted $g(x)$, each involving a real number $x$ and a constant $c > 1$. If $f(x) = 2^x$, which function yields the greatest value of $f(g(x))$ for all $x > 1$?",
      "choices": [
        "$g(x) = \\frac{c}{x}$",
        "$g(x) = cx$",
        "$g(x) = \\frac{x}{c}$",
        "$g(x) = c - x$"
      ],
      "answerIndex": 1,
      "solution": "Because $f(u) = 2^u$ is strictly increasing, $f(g(x)) = 2^{g(x)}$ is largest whenever the exponent $g(x)$ is largest. For any $c > 1$ and $x > 1$, multiplying two numbers greater than $1$ makes the product larger than either factor: $cx > c > \\frac{c}{x}$, $cx > c > c - x$, and $cx > x > \\frac{x}{c}$. Therefore $g(x) = cx$ always produces the largest value of $2^{g(x)}$, while the other three options shrink the exponent by dividing or subtracting. (Correct answer: Choice B.)",
      "calculatorTip": "Test quick sample numbers like $c = 2$ and $x = 3$: $cx = 6$ beats $c/x = 0.67$, $c - x = -1$, and $x/c = 1.5$.",
      "trap": "Choice A divides $c$ by $x > 1$, shrinking the exponent below $c$ instead of multiplying it. Choice C divides $x$ by $c > 1$, shrinking the exponent below $x$ rather than scaling it up. Choice D subtracts $x > 1$ from $c$, which is always smaller than $c$ and can even become negative.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-002",
      "number": 2,
      "subtopic": "Conic Sections",
      "category": "Concept/Twist",
      "twistType": "Eccentricity Classification",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q05)",
      "prompt": "A conic section whose eccentricity is less than one ($e < 1$) is known as:",
      "choices": [
        "A circle",
        "An ellipse",
        "A parabola",
        "A hyperbola"
      ],
      "answerIndex": 1,
      "solution": "In standard conic-section classification, eccentricity $e$ measures how elongated the curve is: $0 \\le e < 1$ defines **an ellipse** (with a circle being only the single limiting special case $e = 0$), $e = 1$ defines a parabola, and $e > 1$ defines a hyperbola. Only an ellipse encompasses general conics with eccentricity less than $1$. (Correct answer: Choice B.)",
      "calculatorTip": "Memorize the eccentricity ladder: $e = 0$ (circle), $0 < e < 1$ (ellipse), $e = 1$ (parabola), $e > 1$ (hyperbola).",
      "trap": "Choice A covers only the single special limiting case $e = 0$, failing for all $0 < e < 1$ (a circle is a non-degenerate special case of an ellipse). Choice C has eccentricity equal to exactly $1$ ($e = 1$), not less than $1$. Choice D has eccentricity strictly greater than $1$ ($e > 1$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-003",
      "number": 3,
      "subtopic": "Ratios & Rates",
      "category": "Computation",
      "twistType": "Direct Proportion",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q06)",
      "prompt": "If Rita can run around the block $5$ times in $20\\text{ minutes}$, how many times can she run around the block in an hour?",
      "choices": [
        "$100$",
        "$50$",
        "$15$",
        "$10$"
      ],
      "answerIndex": 2,
      "solution": "One hour equals $60\\text{ minutes}$, which is $\\frac{60}{20} = 3$ intervals of $20\\text{ minutes}$. At a steady pace of $5$ laps per $20\\text{ minutes}$, Rita completes $5 \\times 3 = 15$ laps in one hour. The other choices come from miscounting how many $20\\text{-minute}$ blocks fit in an hour or multiplying $5 \\times 20$. (Correct answer: Choice C.)",
      "calculatorTip": "Set up the direct ratio $\\frac{5\\text{ laps}}{20\\text{ min}} \\times 60\\text{ min} = 15\\text{ laps}$.",
      "trap": "Choice A multiplies $5 \\times 20 = 100$, mixing up division and multiplication. Choice B multiplies $5 \\times 10$ instead of scaling by $60/20 = 3$. Choice D doubles the laps (corresponding to $40\\text{ minutes}$) instead of tripling for $60\\text{ minutes}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-004",
      "number": 4,
      "subtopic": "Angular Measure & Mils",
      "category": "Computation",
      "twistType": "Radian-to-Mil Conversion",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q08)",
      "prompt": "Find the angle in mils subtended by a line $10\\text{ yards}$ long at a distance of $5{,}000\\text{ yards}$.",
      "choices": [
        "$4\\text{ mils}$",
        "$2.04\\text{ mils}$",
        "$2.5\\text{ mils}$",
        "$1\\text{ mil}$"
      ],
      "answerIndex": 1,
      "solution": "For a small subtended angle, $\\theta \\approx \\frac{s}{r} = \\frac{10}{5{,}000} = 0.002\\text{ rad}$ (exact $\\arctan(0.002) = 0.001999997\\text{ rad}$). Using the standard artillery/engineering mil definition of $6{,}400\\text{ mils} = 2\\pi\\text{ rad}$, we convert: $$\\theta_{\\text{mils}} = 0.002 \\times \\frac{6{,}400}{2\\pi} = \\frac{6.4}{\\pi} \\approx 2.0372\\text{ mils} \\approx 2.04\\text{ mils}$$ Using $1\\text{ rad} \\approx 1{,}000\\text{ mrad}$ would give $2.00$, not $1$, $2.5$, or $4$. (Correct answer: Choice B.)",
      "calculatorTip": "Remember $1\\text{ revolution} = 360^\\circ = 2\\pi\\text{ rad} = 6{,}400\\text{ mils}$, so multiply radians by $\\frac{3{,}200}{\\pi} \\approx 1{,}018.59$.",
      "trap": "Choice A doubles the actual subtended angle. Choice C overestimates the small-angle mil conversion by about $23\\%$. Choice D uses half the true subtended angle (as if the line were $5\\text{ yards}$ instead of $10\\text{ yards}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-005",
      "number": 5,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Product Rule Sign Competition",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q09)",
      "prompt": "A cone-shaped icicle is dripping from a roof. Its radius is decreasing at $0.2\\text{ cm/hr}$, while its length is increasing at $0.8\\text{ cm/hr}$. When the icicle is $4\\text{ cm}$ in radius and $20\\text{ cm}$ long, is its volume increasing or decreasing, and at what rate?",
      "choices": [
        "Increasing at $24\\text{ cm}^3/\\text{hr}$",
        "Decreasing at $24\\text{ cm}^3/\\text{hr}$",
        "Increasing at $20\\text{ cm}^3/\\text{hr}$",
        "Decreasing at $20\\text{ cm}^3/\\text{hr}$"
      ],
      "answerIndex": 3,
      "solution": "The volume of a right circular cone is $V = \\frac{1}{3}\\pi r^2 h$. Differentiating both sides with respect to time $t$ via the product rule gives $$\\frac{dV}{dt} = \\frac{\\pi}{3}\\left(2rh\\frac{dr}{dt} + r^2\\frac{dh}{dt}\\right)$$ Substituting $r = 4$, $h = 20$, $\\frac{dr}{dt} = -0.2$, and $\\frac{dh}{dt} = +0.8$: $$\\frac{dV}{dt} = \\frac{\\pi}{3}\\left[2(4)(20)(-0.2) + 4^2(0.8)\\right] = \\frac{\\pi}{3}(-32 + 12.8) = \\frac{\\pi}{3}(-19.2) = -6.4\\pi \\approx -20.11\\text{ cm}^3/\\text{hr}$$ The negative sign shows the volume is **decreasing** at approximately $20\\text{ cm}^3/\\text{hr}$. Dropping the negative sign on $\\frac{dr}{dt}$ or dropping the factor of $2$ in $\\frac{d(r^2)}{dt}$ leads to the wrong choices. (Correct answer: Choice D.)",
      "calculatorTip": "Enter $(\\pi/3) \\times (2 \\times 4 \\times 20 \\times (-0.2) + 4^2 \\times 0.8)$ directly to preserve the negative sign on $dr/dt$.",
      "trap": "Choice A gets both the direction (increasing vs. decreasing) and magnitude ($24$ vs. $20.1$) wrong. Choice B identifies the volume as decreasing, but miscomputes the magnitude as $24$ instead of $6.4\\pi \\approx 20.1$. Choice C gets the right rounded magnitude ($20$), but misses the negative sign showing the shrinking radius outweighs the lengthening tip.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-006",
      "number": 6,
      "subtopic": "Centroids by Integration",
      "category": "Computation",
      "twistType": "Parabolic Spandrel Centroid Formula",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q16)",
      "prompt": "The centroid of the area bounded by the parabola $y^2 = 4ax$ and the line $x = p$ coincides with the focus of the parabola. Find the value of $p$.",
      "choices": [
        "$\\frac{5}{3}a$",
        "$\\frac{3}{5}a$",
        "$\\frac{5}{2}a$",
        "$\\frac{2}{5}a$"
      ],
      "answerIndex": 0,
      "solution": "By symmetry about the $x$-axis, the centroid lies at $(\\bar{x}, 0)$. For the region bounded by $y = \\pm 2\\sqrt{ax}$ from $x = 0$ to $x = p$, $$A = \\int_0^p 4\\sqrt{ax}\\,dx = \\frac{8}{3}\\sqrt{a}\\,p^{3/2}, \\qquad M_y = \\int_0^p x \\cdot 4\\sqrt{ax}\\,dx = \\frac{8}{5}\\sqrt{a}\\,p^{5/2}$$ Dividing gives $\\bar{x} = \\frac{M_y}{A} = \\frac{3}{5}p$. Since the focus of $y^2 = 4ax$ is at $(a, 0)$, setting $\\bar{x} = a$ yields $\\frac{3}{5}p = a \\implies p = \\frac{5}{3}a$. Inverting the fraction or using the wrong parabolic centroid ratio gives the distractors. (Correct answer: Choice A.)",
      "calculatorTip": "Memorize the standard parabolic-segment centroid: $\\bar{x} = \\frac{3}{5}p$ from the vertex toward the bounding chord $x = p$.",
      "trap": "Choice B forgets to invert $\\frac{3}{5}$ when solving $\\frac{3}{5}p = a$ for $p$. Choice C inverts $\\frac{2}{5}$ instead of $\\frac{3}{5}$, measuring the centroid from the wrong end of the parabola. Choice D uses $1 - \\frac{3}{5} = \\frac{2}{5}$ (the distance from the chord $x = p$ rather than from the vertex) and fails to invert.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-007",
      "number": 7,
      "subtopic": "Trigonometry & Angles of Depression",
      "category": "Computation",
      "twistType": "Two-Right-Triangle Cotangent Difference",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q18)",
      "prompt": "Two stones are $1\\text{ mile}$ apart and lie on the same side and at the same level as the foot of a hill. The angles of depression of the two stones viewed from the top of the hill are $5^\\circ$ and $15^\\circ$, respectively. Find the height of the hill.",
      "choices": [
        "$409.01\\text{ m}$",
        "$309.01\\text{ m}$",
        "$109.01\\text{ m}$",
        "$209.01\\text{ m}$"
      ],
      "answerIndex": 3,
      "solution": "Let $h$ be the hill height. From the right triangles formed with the horizontal ground, the horizontal distances from the foot of the hill to the two stones are $d_1 = h\\cot 5^\\circ$ and $d_2 = h\\cot 15^\\circ$. Since the stones are $1\\text{ mile} \\approx 1{,}609\\text{ m}$ ($1{,}609.344\\text{ m}$) apart on the same side, $$h(\\cot 5^\\circ - \\cot 15^\\circ) = 1{,}609 \\implies h = \\frac{1{,}609}{11.43005 - 3.73205} = \\frac{1{,}609}{7.69800} \\approx 209.02\\text{ m}$$ (Truncated to $209.01\\text{ m}$ in the source past-board key; using exact $1{,}609.344\\text{ m/mi}$ gives $209.06\\text{ m}$, matching $209.01\\text{ m}$ uniquely; opposite-side placement would yield $106.14\\text{ m}$, which matches none of the choices.) (Correct answer: Choice D.)",
      "calculatorTip": "Ensure DEG mode, then compute $1609 / (1/\\tan 5^\\circ - 1/\\tan 15^\\circ) = 209.015\\text{ m}$ (matching the truncated source choice $209.01\\text{ m}$).",
      "trap": "Choice A is $200\\text{ m}$ too high above the actual hill height. Choice B is $100\\text{ m}$ too high above the cotangent-difference result. Choice C is $100\\text{ m}$ too low (even placing the stones on opposite sides of the hill yields $106.14\\text{ m}$, not $109.01\\text{ m}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-008",
      "number": 8,
      "subtopic": "Radius of Curvature",
      "category": "Computation",
      "twistType": "Implicit Differentiation & Curvature Formula",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q20)",
      "prompt": "Find the radius of curvature of the parabola $y^2 = 4x$ at the point $P(4, 4)$.",
      "choices": [
        "$20.36$",
        "$25.36$",
        "$27.36$",
        "$22.36$"
      ],
      "answerIndex": 3,
      "solution": "From $y^2 = 4x$, we have $y = 2x^{1/2}$ on the upper branch through $(4, 4)$. Differentiating twice gives $$y' = x^{-1/2}, \\qquad y'' = -\\frac{1}{2}x^{-3/2}$$ At $x = 4$, $y' = \\frac{1}{2}$ and $y'' = -\\frac{1}{16}$. Plugging into the radius of curvature formula: $$R = \\frac{\\left[1 + (y')^2\\right]^{3/2}}{|y''|} = \\frac{(1 + 1/4)^{3/2}}{1/16} = 16\\left(\\frac{5}{4}\\right)^{3/2} = 10\\sqrt{5} \\approx 22.36$$ The remaining options simply alter the tens/units digits by $\\pm 2$ to $+5$. (Correct answer: Choice D.)",
      "calculatorTip": "Alternatively treat $x = y^2/4$ as a function of $y$: $x' = y/2 = 2$ and $x'' = 1/2$, giving $R = (1 + 2^2)^{3/2} / (1/2) = 2(5^{3/2}) = 10\\sqrt{5} \\approx 22.36$ much faster!",
      "trap": "Choice A understates $10\\sqrt{5} \\approx 22.36$ by $2$ units. Choice B overstates $10\\sqrt{5} \\approx 22.36$ by $3$ units. Choice C overstates $10\\sqrt{5} \\approx 22.36$ by $5$ units.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-009",
      "number": 9,
      "subtopic": "Arithmetic & Decimal Division",
      "category": "Computation",
      "twistType": "Direct Division",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q21)",
      "prompt": "If Nannette cuts a length of ribbon that is $13.4\\text{ inches}$ long into $4$ equal pieces, how long will each piece be?",
      "choices": [
        "$3.25\\text{ in}$",
        "$3.35\\text{ in}$",
        "$3.15\\text{ in}$",
        "$3.45\\text{ in}$"
      ],
      "answerIndex": 1,
      "solution": "Dividing the total ribbon length equally by $4$ gives $$\\frac{13.4\\text{ in}}{4} = 3.35\\text{ in}$$ Checking by multiplication: $4 \\times 3.35 = 13.40\\text{ in}$. The other choices give totals of $13.00$, $12.60$, and $13.80\\text{ in}$ when multiplied by $4$. (Correct answer: Choice B.)",
      "calculatorTip": "Mental halving shortcut: half of $13.4$ is $6.7$, and half of $6.7$ is $3.35$.",
      "trap": "Choice A multiplies by $4$ to only $13.0\\text{ in}$, short by $0.4\\text{ in}$. Choice C multiplies by $4$ to only $12.6\\text{ in}$, short by $0.8\\text{ in}$. Choice D multiplies by $4$ to $13.8\\text{ in}$, exceeding $13.4\\text{ in}$ by $0.4\\text{ in}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-010",
      "number": 10,
      "subtopic": "Elimination of Arbitrary Constants",
      "category": "Computation",
      "twistType": "First-Order ODE Formation",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q22)",
      "prompt": "The equation $y^2 = cx$ (with arbitrary constant $c$) is a general solution of which differential equation?",
      "choices": [
        "$y' = \\frac{2y}{x}$",
        "$y' = \\frac{y}{2x}$",
        "$y' = \\frac{2x}{y}$",
        "$y' = \\frac{x}{2y}$"
      ],
      "answerIndex": 1,
      "solution": "Isolate the arbitrary constant first: $c = \\frac{y^2}{x}$. Differentiating $y^2 = cx$ implicitly with respect to $x$ gives $2yy' = c$. Substituting $c = \\frac{y^2}{x}$ eliminates the constant: $$2yy' = \\frac{y^2}{x} \\implies y' = \\frac{y}{2x}$$ The distractors either place the factor of $2$ in the numerator or invert the ratio $y/x$. (Correct answer: Choice B.)",
      "calculatorTip": "Quick check with $c = 1$: $y = x^{1/2}$ has $y' = \\frac{1}{2}x^{-1/2} = \\frac{x^{1/2}}{2x} = \\frac{y}{2x}$.",
      "trap": "Choice A puts the $2$ in the numerator instead of the denominator (this corresponds to $y = cx^2$, not $y^2 = cx$). Choice C inverts $y/x$ and misplaces the $2$ (this gives $y^2 = 2x^2 + C$, a hyperbola family). Choice D inverts $y/x$ (this gives $2y^2 = x^2 + C$ instead of $y^2 = cx$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-011",
      "number": 11,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Minimum Distance to a Parabola",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q23)",
      "prompt": "Find the minimum distance from the point $P(4, 2)$ to the parabola $y^2 = 8x$.",
      "choices": [
        "$3\\sqrt{3}$",
        "$3\\sqrt{2}$",
        "$2\\sqrt{2}$",
        "$2\\sqrt{3}$"
      ],
      "answerIndex": 2,
      "solution": "Any point on the parabola $y^2 = 8x$ can be written as $\\left(\\frac{y^2}{8}, y\\right)$. Minimize the squared distance $D^2$ from $(4, 2)$: $$D^2(y) = \\left(\\frac{y^2}{8} - 4\\right)^2 + (y - 2)^2$$ Setting the derivative equal to zero: $$\\frac{d(D^2)}{dy} = 2\\left(\\frac{y^2}{8} - 4\\right)\\left(\\frac{y}{4}\\right) + 2(y - 2) = \\frac{y^3}{16} - 2y + 2y - 4 = \\frac{y^3}{16} - 4 = 0$$ Thus $y^3 = 64 \\implies y = 4$, giving the closest point $Q(2, 4)$ on the parabola. The minimum distance is $$D = \\sqrt{(4 - 2)^2 + (2 - 4)^2} = \\sqrt{4 + 4} = 2\\sqrt{2}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Notice the $2y$ terms cancel cleanly! Always minimize $D^2$ rather than $\\sqrt{D^2}$ to avoid square-root derivatives.",
      "trap": "Choice A equals $\\sqrt{27} \\approx 5.20$, much larger than the actual distance $\\sqrt{8} = 2\\sqrt{2} \\approx 2.83$. Choice B swaps the coefficient and radicand of $2\\sqrt{2}$ (equals $\\sqrt{18} \\approx 4.24$). Choice D equals $\\sqrt{12} \\approx 3.46$, too large (corresponds to $\\Delta x^2 + \\Delta y^2 = 12$ instead of $8$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-012",
      "number": 12,
      "subtopic": "Circle Tangents & Horizon Distance",
      "category": "Computation",
      "twistType": "Tangent-Secant Horizon Geometry",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q26)",
      "prompt": "A transmitter with a height of $15\\text{ m}$ is located on top of a mountain that is $3.0\\text{ km}$ high. What is the farthest distance on the surface of the Earth that can be seen from the top? Take the radius of the Earth to be $6{,}400\\text{ km}$.",
      "choices": [
        "$196\\text{ km}$",
        "$225\\text{ km}$",
        "$205\\text{ km}$",
        "$152\\text{ km}$"
      ],
      "answerIndex": 0,
      "solution": "The line of sight to the horizon is tangent to Earth's sphere of radius $R = 6{,}400\\text{ km}$, forming a right triangle with hypotenuse $R + h$. Whether measured from the mountain peak ($h = 3.0\\text{ km}$) or the transmitter tip ($h = 3.015\\text{ km}$): $$d = \\sqrt{(R + h)^2 - R^2} = \\sqrt{2Rh + h^2}$$ For $h = 3.015\\text{ km}$, $d = \\sqrt{2(6{,}400)(3.015) + 3.015^2} = 196.47\\text{ km}$ (and surface arc $R\\arccos\\!\\left(\\frac{R}{R+h}\\right) = 196.41\\text{ km}$); for $h = 3.0\\text{ km}$, $d = 195.98\\text{ km}$. Both round cleanly to **$196\\text{ km}$**. (Correct answer: Choice A.)",
      "calculatorTip": "Use the quick horizon shortcut $d \\approx \\sqrt{2Rh} = \\sqrt{2(6400)(3.015)} \\approx 196.4\\text{ km}$ (since $h \\ll R$).",
      "trap": "Choice B overestimates the horizon distance by nearly $30\\text{ km}$ (corresponds to $h \\approx 4.0\\text{ km}$). Choice C overestimates the horizon distance by about $9\\text{ km}$ (corresponds to $h \\approx 3.3\\text{ km}$). Choice D underestimates the horizon distance (corresponds to $h \\approx 1.8\\text{ km}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-013",
      "number": 13,
      "subtopic": "Newton's Law of Cooling",
      "category": "Computation",
      "twistType": "Exponential Cooling Ratio",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q29)",
      "prompt": "Newton's law of cooling states that the rate of change of an object's temperature is directly proportional to the temperature difference between the object and its surroundings. If the air is at $30^\\circ\\text{C}$ and it takes $15\\text{ minutes}$ for an object to cool from $100^\\circ\\text{C}$ to $70^\\circ\\text{C}$, how long will it take to cool from $100^\\circ\\text{C}$ to $50^\\circ\\text{C}$?",
      "choices": [
        "$3.60\\text{ min}$",
        "$35.39\\text{ min}$",
        "$33.59\\text{ min}$",
        "$45.30\\text{ min}$"
      ],
      "answerIndex": 2,
      "solution": "Under Newton's law of cooling, $T(t) - T_a = (T_0 - T_a)e^{kt}$ with $T_a = 30^\\circ\\text{C}$ and $T_0 - T_a = 100 - 30 = 70^\\circ\\text{C}$. At $t = 15\\text{ min}$, $T(15) - 30 = 40^\\circ\\text{C}$, so $$e^{15k} = \\frac{40}{70} = \\frac{4}{7} \\implies k = \\frac{\\ln(4/7)}{15}$$ To reach $T = 50^\\circ\\text{C}$, the excess temperature drops to $50 - 30 = 20^\\circ\\text{C}$, so $$e^{kt} = \\frac{20}{70} = \\frac{2}{7} \\implies t = 15 \\cdot \\frac{\\ln(2/7)}{\\ln(4/7)} = 15 \\cdot \\frac{-1.25276}{-0.55962} \\approx 33.58\\text{ min}$$ (Rounding $k \\approx -0.0373\\text{ min}^{-1}$ midway gives $33.59\\text{ min}$, matching **$33.59\\text{ min}$** uniquely among the choices.) (Correct answer: Choice C.)",
      "calculatorTip": "On a scientific calculator, you don't even need to store $k$: compute $15 \\times \\ln(20/70) / \\ln(40/70) \\approx 33.58\\text{ min}$ directly (matching $33.59\\text{ min}$ uniquely).",
      "trap": "Choice A is off by a decimal place (far shorter than the $15\\text{ min}$ already needed to reach $70^\\circ\\text{C}$). Choice B transposes the digits of $33.59$ into $35.39$. Choice D overestimates the cooling time by nearly $12\\text{ minutes}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-014",
      "number": 14,
      "subtopic": "Work-Rate Word Problems",
      "category": "Computation",
      "twistType": "Harmonic Rate Combination & Unit Conversion",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q31)",
      "prompt": "Peter can finish a job in $2\\text{ hours}$ while John can finish it in $1.5\\text{ hours}$. How long will it take if they work together?",
      "choices": [
        "$52.10\\text{ mins}$",
        "$54.72\\text{ mins}$",
        "$51.43\\text{ mins}$",
        "$53.29\\text{ mins}$"
      ],
      "answerIndex": 2,
      "solution": "Add their individual work rates: $$\\frac{1}{t} = \\frac{1}{2} + \\frac{1}{1.5} = \\frac{1}{2} + \\frac{2}{3} = \\frac{7}{6}\\text{ jobs/hr}$$ Inverting gives $t = \\frac{6}{7}\\text{ hr}$. Converting hours to minutes: $$t = \\frac{6}{7} \\times 60 = \\frac{360}{7} \\approx 51.43\\text{ mins}$$ All other choices exceed $\\frac{360}{7}\\text{ mins}$. (Correct answer: Choice C.)",
      "calculatorTip": "Two-worker shortcut: $t = \\frac{ab}{a + b} = \\frac{2 \\times 1.5}{2 + 1.5} = \\frac{3}{3.5}\\text{ hr}$, then multiply by $60$ to get $51.43\\text{ mins}$.",
      "trap": "Choice A exceeds the exact combined time $\\frac{360}{7} \\approx 51.43\\text{ mins}$. Choice B exceeds the exact combined time by over $3\\text{ minutes}$. Choice D exceeds the exact combined time by nearly $2\\text{ minutes}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-015",
      "number": 15,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Sliding Ladder Implicit Differentiation",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q32)",
      "prompt": "One end of a $32\\text{-meter}$ ladder resting on a horizontal plane leans on a vertical wall. If the foot of the ladder is pushed toward the wall at the rate of $2\\text{ m/min}$, how fast is the top of the ladder rising when its foot is $10\\text{ m}$ from the wall?",
      "choices": [
        "$+0.896\\text{ m/min}$",
        "$+0.658\\text{ m/min}$",
        "$+0.986\\text{ m/min}$",
        "$+0.568\\text{ m/min}$"
      ],
      "answerIndex": 1,
      "solution": "By the Pythagorean theorem, $x^2 + y^2 = 32^2 = 1{,}024$. Differentiating with respect to time gives $$2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{x}{y}\\frac{dx}{dt}$$ When $x = 10\\text{ m}$, the height is $y = \\sqrt{32^2 - 10^2} = \\sqrt{924} \\approx 30.397\\text{ m}$. Because the foot is pushed **toward** the wall, $\\frac{dx}{dt} = -2\\text{ m/min}$, so $$\\frac{dy}{dt} = -\\frac{10}{\\sqrt{924}}(-2) = \\frac{20}{\\sqrt{924}} \\approx +0.658\\text{ m/min}$$ (Correct answer: Choice B.)",
      "calculatorTip": "Compute $10 \\times 2 / \\sqrt{32^2 - 10^2} = 0.65795\\text{ m/min}$; sign is positive because pushing the base inward raises the top.",
      "trap": "Choice A overstates the rising speed by about $36\\%$. Choice C transposes digits and severely overstates the rising speed. Choice D transposes the digits of $0.658$ into $0.568$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-016",
      "number": 16,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Astroid Ladder-Over-Wall Formula",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q33)",
      "prompt": "A wall $h\\text{ meters}$ high stands $2\\text{ m}$ away from a building. The shortest ladder that can reach the building with one end resting on the ground outside the wall is $6\\text{ m}$ long. How high is the wall in meters?",
      "choices": [
        "$2.44$",
        "$2.34$",
        "$2.14$",
        "$2.24$"
      ],
      "answerIndex": 3,
      "solution": "For a ladder leaning at angle $\\theta$ over a wall of height $h$ located at distance $a$ from a building, its length is $L(\\theta) = h\\csc\\theta + a\\sec\\theta$. Setting $L'(\\theta) = 0$ yields $\\tan^3\\theta = h/a$, which simplifies to the classic astroid minimum-length identity: $$L_{\\min}^{2/3} = h^{2/3} + a^{2/3}$$ Substituting $L_{\\min} = 6\\text{ m}$ and $a = 2\\text{ m}$: $$h^{2/3} = 6^{2/3} - 2^{2/3} = 3.30193 - 1.58740 = 1.71453 \\implies h = (1.71453)^{3/2} \\approx 2.244999\\text{ m} \\approx 2.24\\text{ m}$$ (Correct answer: Choice D.)",
      "calculatorTip": "Memorize $L_{\\min}^{2/3} = a^{2/3} + h^{2/3}$! Then $h = (6^{2/3} - 2^{2/3})^{3/2} = 2.245\\text{ m}$ takes 5 seconds on a calculator.",
      "trap": "Choice A gives $L_{\\min} \\approx 6.27\\text{ m}$, noticeably too tall. Choice B gives $L_{\\min} = (2^{2/3} + 2.34^{2/3})^{3/2} \\approx 6.13\\text{ m}$, slightly too tall. Choice C gives $L_{\\min} \\approx 5.85\\text{ m}$, slightly too short.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-017",
      "number": 17,
      "subtopic": "Solid Mensuration (Cylinders)",
      "category": "Computation",
      "twistType": "Lateral Lining vs. Base Lining",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q34)",
      "prompt": "A container is in the form of a right circular cylinder with an altitude of $6\\text{ in}$ and an inner radius of $2\\text{ in}$. If asbestos insulation $1\\text{ in}$ thick is inserted inside the container along its lateral surface, find the remaining volume capacity of the container.",
      "choices": [
        "$18.58\\text{ in}^3$",
        "$12.57\\text{ in}^3$",
        "$12.75\\text{ in}^3$",
        "$18.85\\text{ in}^3$"
      ],
      "answerIndex": 3,
      "solution": "Lining the **lateral surface** with $1\\text{ in}$ of insulation reduces the usable inside radius from $2\\text{ in}$ to $r = 2 - 1 = 1\\text{ in}$, while leaving the height unchanged at $h = 6\\text{ in}$. The remaining cylindrical capacity is $$V = \\pi r^2 h = \\pi (1)^2 (6) = 6\\pi \\approx 18.85\\text{ in}^3$$ Subtracting thickness from the top and bottom as well incorrectly drops the volume to $4\\pi = 12.57\\text{ in}^3$. (Correct answer: Choice D.)",
      "calculatorTip": "Read the phrase 'along its lateral surface' carefully—it changes only $r$ ($2 \\to 1$), not $h$ ($6$).",
      "trap": "Choice A transposes the decimal digits of $6\\pi \\approx 18.85$ into $18.58$. Choice B equals $4\\pi \\approx 12.57\\text{ in}^3$, which wrongly subtracts $1\\text{ in}$ from both the top and bottom bases ($h = 4$) in addition to the lateral wall. Choice C transposes the digits of the $4\\pi \\approx 12.57$ trap.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-018",
      "number": 18,
      "subtopic": "Percentages",
      "category": "Computation",
      "twistType": "Direct Percentage Computation",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q35)",
      "prompt": "What is $60\\%$ of $390$?",
      "choices": [
        "$180$",
        "$234$",
        "$190$",
        "$134$"
      ],
      "answerIndex": 1,
      "solution": "Convert $60\\%$ to $0.60$ and multiply: $$0.60 \\times 390 = 234$$ Quick sanity check: $50\\%$ of $390$ is $195$ and $10\\%$ is $39$, so $195 + 39 = 234$. Every other option is below $50\\%$ of $390$ ($195$). (Correct answer: Choice B.)",
      "calculatorTip": "Mental check: $60\\% = 50\\% + 10\\% \\implies 195 + 39 = 234$.",
      "trap": "Choice A is less than half of $390$ ($46.2\\%$, not $60\\%$). Choice C is even less than $50\\%$ of $390$ ($195$), so it cannot be $60\\%$. Choice D drops $100$ from the correct result $234$ (equals only $34.4\\%$ of $390$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-019",
      "number": 19,
      "subtopic": "Decimal Arithmetic",
      "category": "Computation",
      "twistType": "Complement Trap (Eaten vs. Left)",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q36)",
      "prompt": "Seven people are at the beach for a clambake and have dug $12.6\\text{ pounds}$ of clams. They eat the following amounts: $0.34\\text{ lb}$, $1.6\\text{ lb}$, $0.7\\text{ lb}$, $1.265\\text{ lb}$, $0.83\\text{ lb}$, $1.43\\text{ lb}$, and $0.49\\text{ lb}$. How many pounds of clams are left?",
      "choices": [
        "$7.892\\text{ pounds}$",
        "$6.655\\text{ pounds}$",
        "$5.945\\text{ pounds}$",
        "$4.566\\text{ pounds}$"
      ],
      "answerIndex": 2,
      "solution": "First add the seven amounts eaten: $$0.34 + 1.6 + 0.7 + 1.265 + 0.83 + 1.43 + 0.49 = 6.655\\text{ pounds}$$ Next subtract the amount eaten from the $12.6\\text{ pounds}$ dug: $$12.6 - 6.655 = 5.945\\text{ pounds}$$ Watch out: $6.655\\text{ pounds}$ is the total **eaten**, not what is **left**. (Correct answer: Choice C.)",
      "calculatorTip": "Check the thousandths digit first: only $1.265$ has a thousandths digit ($5$), so subtracting from $12.600$ MUST end in $5$.",
      "trap": "Choice A is an arithmetic error far above the true remainder $5.945\\text{ lb}$. Choice B is the total amount **eaten** ($6.655\\text{ lb}$), stopping one step before subtracting from $12.6\\text{ lb}$. Choice D is an arithmetic error that does not even end in the required thousandths digit $5$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-020",
      "number": 20,
      "subtopic": "Geometric Probability",
      "category": "Computation",
      "twistType": "Coin-on-Grid Complement",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q37)",
      "prompt": "In a carnival game, a player throws a coin of diameter $\\frac{3}{4}\\text{ inch}$ onto a table marked with a grid of $1\\text{-inch}$ squares. If the coin lands entirely inside a $1\\text{-inch}$ square, the player wins; otherwise, the player loses. Given that the coin hits the table, what is the probability that the player loses?",
      "choices": [
        "$\\frac{12}{13}$",
        "$\\frac{11}{12}$",
        "$\\frac{14}{15}$",
        "$\\frac{15}{16}$"
      ],
      "answerIndex": 3,
      "solution": "A coin of diameter $\\frac{3}{4}\\text{ in}$ (radius $\\frac{3}{8}\\text{ in}$) stays completely inside a $1\\text{-in} \\times 1\\text{-in}$ square if and only if its center lands at least $\\frac{3}{8}\\text{ in}$ away from all four edges. That leaves an inner winning square of side length $1 - 2\\left(\\frac{3}{8}\\right) = 1 - \\frac{3}{4} = \\frac{1}{4}\\text{ in}$. Thus $$P(\\text{win}) = \\frac{(1/4)^2}{1^2} = \\frac{1}{16} \\implies P(\\text{lose}) = 1 - \\frac{1}{16} = \\frac{15}{16}$$ (Correct answer: Choice D.)",
      "calculatorTip": "For a circle of diameter $d$ on a grid of side $s$, $P(\\text{win}) = \\left(\\frac{s - d}{s}\\right)^2$ and $P(\\text{lose}) = 1 - \\left(\\frac{s - d}{s}\\right)^2$.",
      "trap": "Choice A has denominator $13$, which cannot arise from squaring $(1 - 3/4) = 1/4$. Choice B has denominator $12$ instead of $4^2 = 16$. Choice C has denominator $15$ instead of $4^2 = 16$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-021",
      "number": 21,
      "subtopic": "Separable Differential Equations",
      "category": "Computation",
      "twistType": "Initial-Value Problem with Rational Division",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q38)",
      "prompt": "The differential equation $x(y - 1)\\,dx + (x + 1)\\,dy = 0$ has initial values $x = 1$, $y = 2$. Solve for the value of $y$ when $x = 2$.",
      "choices": [
        "$1.35$",
        "$1.55$",
        "$1.23$",
        "$1.45$"
      ],
      "answerIndex": 1,
      "solution": "Separate the variables: $$\\frac{dy}{y - 1} = -\\frac{x}{x + 1}\\,dx = \\left(-1 + \\frac{1}{x + 1}\\right)\\,dx$$ Integrating both sides gives $$\\ln|y - 1| = -x + \\ln|x + 1| + C$$ Applying the initial condition $(1, 2)$: $\\ln(1) = 0 = -1 + \\ln 2 + C \\implies C = 1 - \\ln 2$. At $x = 2$: $$\\ln(y - 1) = -2 + \\ln 3 + 1 - \\ln 2 = -1 + \\ln\\left(\\frac{3}{2}\\right) \\implies y = 1 + \\frac{3}{2}e^{-1} \\approx 1 + 0.5518 = 1.55$$ (Correct answer: Choice B.)",
      "calculatorTip": "Use definite-integral limits directly to skip $C$: $\\int_2^y \\frac{du}{u-1} = \\int_1^2 \\frac{-x}{x+1}\\,dx \\implies \\ln(y - 1) = -0.5945 \\implies y = 1 + e^{-0.5945} = 1.552$.",
      "trap": "Choice A is $0.20$ too low. Choice C underestimates $1 + 1.5e^{-1} \\approx 1.55$ by $0.32$. Choice D is $0.10$ too low.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-022",
      "number": 22,
      "subtopic": "Elimination of Arbitrary Constants",
      "category": "Computation",
      "twistType": "Second-Order Linear ODE Formation",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q39)",
      "prompt": "Find the differential equation whose general solution is $y = C_1 x + C_2 e^x$.",
      "choices": [
        "$(x - 1)y'' - xy' + y = 0$",
        "$(x + 1)y'' - xy' + y = 0$",
        "$(x - 1)y'' + xy' + y = 0$",
        "$(x + 1)y'' + xy' + y = 0$"
      ],
      "answerIndex": 0,
      "solution": "Differentiate $y = C_1 x + C_2 e^x$ twice: $$y' = C_1 + C_2 e^x, \\qquad y'' = C_2 e^x$$ From $y'' = C_2 e^x$, substitute $C_2 e^x = y''$ into $y'$ to get $C_1 = y' - y''$. Now plug both constants back into $y = C_1 x + C_2 e^x$: $$y = (y' - y'')x + y'' \\implies (x - 1)y'' - xy' + y = 0$$ Quick verification: substituting $y = x$ ($y'=1, y''=0$) gives $-x + x = 0$, and substituting $y = e^x$ ($y'=y''=e^x$) gives $(x - 1 - x + 1)e^x = 0$. The other three options fail $y = x$ or $y = e^x$. (Correct answer: Choice A.)",
      "calculatorTip": "Fastest board trick: plug the two basis functions $y = x$ and $y = e^x$ directly into the choices—only one vanishes for both!",
      "trap": "Choice B fails for $y = e^x$, giving $(x + 1 - x + 1)e^x = 2e^x \\neq 0$. Choice C fails for $y = x$, giving $x + x = 2x \\neq 0$. Choice D fails for both $y = x$ (gives $2x \\neq 0$) and $y = e^x$ (gives $(2x + 2)e^x \\neq 0$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-023",
      "number": 23,
      "subtopic": "Elimination of Arbitrary Constants",
      "category": "Computation",
      "twistType": "Geometric Family of Circles ODE",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q40)",
      "prompt": "Which of the following differential equations describes the family of all circles centered on the $y$-axis?",
      "choices": [
        "$xy'' - (y')^3 + y' = 0$",
        "$xy'' + (y')^3 - y' = 0$",
        "$xy'' + (y')^3 + y' = 0$",
        "$xy'' - (y')^3 - y' = 0$"
      ],
      "answerIndex": 3,
      "solution": "A circle centered on the $y$-axis at $(0, k)$ with radius $r$ has equation $x^2 + (y - k)^2 = r^2$ (two arbitrary constants $k$ and $r$). Differentiating once eliminates $r$: $$2x + 2(y - k)y' = 0 \\implies y - k = -\\frac{x}{y'}$$ Differentiating $x + (y - k)y' = 0$ a second time gives $$1 + (y')^2 + (y - k)y'' = 0$$ Substituting $y - k = -\\frac{x}{y'}$ yields $1 + (y')^2 - \\frac{x}{y'}y'' = 0$. Multiplying by $-y'$ produces $$xy'' - (y')^3 - y' = 0$$ Every other choice flips one or both signs. (Correct answer: Choice D.)",
      "calculatorTip": "Verify with a concrete circle $x^2 + y^2 = 25$ at $(3, 4)$: $y' = -3/4$ and $y'' = -25/64$, so $3(-25/64) - (-3/4)^3 - (-3/4) = (-75 + 27 + 48)/64 = 0$.",
      "trap": "Choice A has the wrong sign on $y'$; testing at $(3, 4)$ gives $-96/64 \\neq 0$. Choice B has the wrong sign on $(y')^3$; testing at $(3, 4)$ gives $-54/64 \\neq 0$. Choice C has both signs wrong; testing $x^2 + y^2 = 25$ at $(3, 4)$ gives $-150/64 \\neq 0$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-024",
      "number": 24,
      "subtopic": "Maxima & Minima",
      "category": "Computation",
      "twistType": "Trigonometric Extrema",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q41)",
      "prompt": "At what value of $x$ among the choices does $y = \\sin(2x)$ reach a maximum?",
      "choices": [
        "$\\pi$",
        "$\\frac{3\\pi}{2}$",
        "$\\frac{\\pi}{4}$",
        "$2\\pi$"
      ],
      "answerIndex": 2,
      "solution": "The sine function attains its maximum value of $+1$ when its argument equals $\\frac{\\pi}{2} + 2\\pi k$. Setting $2x = \\frac{\\pi}{2}$ gives $x = \\frac{\\pi}{4}$, where $y = \\sin\\!\\left(\\frac{\\pi}{2}\\right) = 1$ (and $y' = 2\\cos(2x) = 0$, $y'' = -4\\sin(2x) = -4 < 0$). At $\\pi$, $\\frac{3\\pi}{2}$, and $2\\pi$, $\\sin(2x)$ equals $0$. (Correct answer: Choice C.)",
      "calculatorTip": "Evaluate $\\sin(2x)$ in RAD mode at each option: only $x = \\pi/4$ outputs $1$; the other three all output $0$.",
      "trap": "Choice A gives $\\sin(2\\pi) = 0$, not the maximum $+1$. Choice B gives $\\sin(3\\pi) = 0$, not $+1$. Choice D gives $\\sin(4\\pi) = 0$, not $+1$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-025",
      "number": 25,
      "subtopic": "Definite Integrals (Wallis Formula)",
      "category": "Computation",
      "twistType": "Wallis Sine Power Reduction",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q42)",
      "prompt": "Evaluate the definite integral $$\\int_0^{\\pi/2} \\sin^5 x\\,dx$$",
      "choices": [
        "$0.33$",
        "$0.53$",
        "$0.23$",
        "$0.43$"
      ],
      "answerIndex": 1,
      "solution": "Apply Wallis's reduction formula for odd power $n = 5$: $$\\int_0^{\\pi/2} \\sin^5 x\\,dx = \\frac{4 \\cdot 2}{5 \\cdot 3 \\cdot 1} = \\frac{8}{15} \\approx 0.5333 \\approx 0.53$$ (Or rewrite $\\sin^5 x = (1 - \\cos^2 x)^2 \\sin x$ and substitute $u = \\cos x$ to integrate $\\int_0^1 (1 - 2u^2 + u^4)\\,du = 1 - \\frac{2}{3} + \\frac{1}{5} = \\frac{8}{15}$.) The other options underestimate $\\frac{8}{15}$ by $0.10$ to $0.30$. (Correct answer: Choice B.)",
      "calculatorTip": "In RAD mode, your calculator's $\\int$ key computes $\\int_0^{\\pi/2} (\\sin x)^5\\,dx = 0.5333$ directly.",
      "trap": "Choice A understates $\\frac{8}{15} \\approx 0.533$ by $0.20$ (equals $\\frac{1}{3}$, far below the exact Wallis product $\\frac{8}{15}$). Choice C severely understates $\\frac{8}{15} \\approx 0.533$. Choice D understates $\\frac{8}{15} \\approx 0.533$ by $0.10$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-026",
      "number": 26,
      "subtopic": "Vector Cross Product",
      "category": "Computation",
      "twistType": "Cross Product vs. Dot Product Trap",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q44)",
      "prompt": "Solve for the magnitude $|\\mathbf{u} \\times \\mathbf{v}|$ if $|\\mathbf{u}| = 9$, $|\\mathbf{v}| = 3$, and the angle between $\\mathbf{u}$ and $\\mathbf{v}$ is $85^\\circ$.",
      "choices": [
        "$31.897$",
        "$2.353$",
        "$2.989$",
        "$26.897$"
      ],
      "answerIndex": 3,
      "solution": "The magnitude of the cross product of two vectors is $$|\\mathbf{u} \\times \\mathbf{v}| = |\\mathbf{u}|\\,|\\mathbf{v}|\\,\\sin\\theta = (9)(3)\\sin 85^\\circ = 27(0.996195) \\approx 26.897$$ Notice that $2.353$ is the **dot product** $27\\cos 85^\\circ$, a classic trig-function swap trap. (Correct answer: Choice D.)",
      "calculatorTip": "Check DEG mode! Cross product uses $\\sin\\theta$ (maximum at $90^\\circ$, so near $27$ at $85^\\circ$); dot product uses $\\cos\\theta$.",
      "trap": "Choice A exceeds the maximum possible cross-product magnitude $|\\mathbf{u}||\\mathbf{v}| = 27$, which is impossible since $\\sin\\theta \\le 1$. Choice B computes the dot product $27\\cos 85^\\circ \\approx 2.353$ instead of the cross product $27\\sin 85^\\circ$. Choice C is nearly $10\\times$ too small (close to $\\sin 85^\\circ$ scaled by $3$ instead of $27$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Advanced Math & Complex"
      ]
    },
    {
      "id": "gfma1-027",
      "number": 27,
      "subtopic": "Parabolas (Suspension Cables)",
      "category": "Computation",
      "twistType": "Half-Span vs. Full-Span Substitution",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q45)",
      "prompt": "The suspension cable of a bridge of span $400\\text{ m}$ takes the form of a parabola. If the sag is $50\\text{ m}$, what is the equation of the parabola if its lowest point is at the origin?",
      "choices": [
        "$y^2 = 800x$",
        "$x^2 = 1{,}600y$",
        "$x^2 = 800y$",
        "$y^2 = 1{,}600x$"
      ],
      "answerIndex": 2,
      "solution": "An upward-opening parabola with vertex at the origin has standard form $x^2 = 4ay$. Because the total bridge span is $400\\text{ m}$ centered at the origin, the cable reaches the towers at $x = \\pm 200\\text{ m}$ where $y = 50\\text{ m}$. Substituting $(200, 50)$: $$200^2 = 4a(50) \\implies 4a = \\frac{40{,}000}{50} = 800 \\implies x^2 = 800y$$ Using the full span $x = 400$ or swapping $x$ and $y$ produces the distractors. (Correct answer: Choice C.)",
      "calculatorTip": "Always plug in **half the span** ($L/2$) for $x$: $4a = \\frac{(L/2)^2}{\\text{sag}} = \\frac{200^2}{50} = 800$.",
      "trap": "Choice A swaps $x$ and $y$, describing a sideways-opening parabola instead of an upward-opening hanging cable. Choice B doubles the latus rectum $4a$ to $1{,}600$ instead of $800$ (as if the sag were $25\\text{ m}$). Choice D both swaps $x$ and $y$ and uses the wrong parameter $1{,}600$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-028",
      "number": 28,
      "subtopic": "Parabolas (Suspension Cables)",
      "category": "Computation",
      "twistType": "Half-Span Scaling Check",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q46)",
      "prompt": "The suspension cable of a bridge of span $800\\text{ m}$ takes the form of a parabola. If the sag is $100\\text{ m}$, what is the equation of the parabola if its lowest point is at the origin?",
      "choices": [
        "$y^2 = 3{,}200x$",
        "$x^2 = 1{,}600y$",
        "$y^2 = 1{,}600x$",
        "$x^2 = 3{,}200y$"
      ],
      "answerIndex": 1,
      "solution": "With vertex at the origin and opening upward, the equation has the form $x^2 = 4ay$. At each end of the $800\\text{ m}$ span, $x = \\pm 400\\text{ m}$ and $y = 100\\text{ m}$. Substituting $(400, 100)$ gives $$400^2 = 4a(100) \\implies 4a = \\frac{160{,}000}{100} = 1{,}600 \\implies x^2 = 1{,}600y$$ Doubling both span and sag doubles $4a$ (from $800$ to $1{,}600$), whereas swapping variables turns the parabola sideways. (Correct answer: Choice B.)",
      "calculatorTip": "Plug $(x, y) = (400, 100)$ back into each candidate: only $400^2 = 160{,}000 = 1{,}600(100)$ holds.",
      "trap": "Choice A both uses the wrong orientation ($y^2 = 4ax$) and doubles $4a$ to $3{,}200$. Choice C describes a horizontal parabola opening along the $x$-axis rather than a vertical cable. Choice D doubles $4a$ to $3{,}200$ (which would correspond to a $50\\text{ m}$ sag instead of $100\\text{ m}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-029",
      "number": 29,
      "subtopic": "Trigonometry & Bearings",
      "category": "Computation",
      "twistType": "Right-Triangle Bearing Tangent vs. Cotangent",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q47)",
      "prompt": "A man on an observation tower sees a fire directly south of him. A boy on a second tower $20\\text{ km}$ directly east of the first tower observes the fire at a bearing of $\\text{S } 40^\\circ 15'\\text{ W}$. What is the distance from the first tower to the fire?",
      "choices": [
        "$16.93\\text{ km}$",
        "$26.20\\text{ km}$",
        "$15.26\\text{ km}$",
        "$23.62\\text{ km}$"
      ],
      "answerIndex": 3,
      "solution": "The two towers and the fire form a right triangle with the right angle at the first tower. The east–west leg between towers is $20\\text{ km}$, and the north–south leg from the first tower to the fire is $d$. Since the bearing from the second tower to the fire is $\\text{S } 40^\\circ 15'\\text{ W}$, the interior angle at the second tower between due south and the fire is $40^\\circ 15' = 40.25^\\circ$, with $20\\text{ km}$ opposite and $d$ adjacent: $$\\tan 40.25^\\circ = \\frac{20}{d} \\implies d = \\frac{20}{\\tan 40.25^\\circ} = \\frac{20}{0.84656} \\approx 23.62\\text{ km}$$ (Correct answer: Choice D.)",
      "calculatorTip": "Use the DMS button (`° ' ''`) in DEG mode: $20 / \\tan(40^\\circ 15') = 23.625\\text{ km}$.",
      "trap": "Choice A computes $20 \\tan 40.25^\\circ \\approx 16.93\\text{ km}$, swapping opposite and adjacent legs. Choice B computes $20 / \\cos 40.25^\\circ \\approx 26.20\\text{ km}$, misapplying cosine to the **opposite** leg $20\\text{ km}$ (the true hypotenuse from the second tower is $20 / \\sin 40.25^\\circ \\approx 30.95\\text{ km}$). Choice C computes $20 \\cos 40.25^\\circ \\approx 15.26\\text{ km}$, confusing adjacent/hypotenuse with tangent.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-030",
      "number": 30,
      "subtopic": "3D Analytic Geometry (Lines in Space)",
      "category": "Computation",
      "twistType": "Collinearity Parameter Match",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q48)",
      "prompt": "What value of $b$ makes the three points $(-2, -1, -3)$, $(-1, 0, -1)$, and $(a, b, 3)$ lie on the same straight line?",
      "choices": [
        "$4$",
        "$1$",
        "$2$",
        "$3$"
      ],
      "answerIndex": 2,
      "solution": "Find the direction vector from the first point to the second: $$\\mathbf{v} = (-1 - (-2),\\; 0 - (-1),\\; -1 - (-3)) = (1, 1, 2)$$ Writing the line parametrically from $(-2, -1, -3)$ gives $x = -2 + t$, $y = -1 + t$, $z = -3 + 2t$. For the third point, $z = 3 \\implies -3 + 2t = 3 \\implies t = 3$. Substituting $t = 3$ into $y$ gives $$b = -1 + 3 = 2$$ (And $a = -2 + 3 = 1$.) (Correct answer: Choice C.)",
      "calculatorTip": "Use symmetric ratios directly: $\\frac{b - (-1)}{0 - (-1)} = \\frac{3 - (-3)}{-1 - (-3)} \\implies b + 1 = \\frac{6}{2} = 3 \\implies b = 2$.",
      "trap": "Choice A adds $+1$ instead of $-1$ to $t = 3$. Choice B is the value of $a$ ($1$), not $b$ ($2$). Choice D equals the parameter $t = 3$ (forgetting to subtract $1$ from $b + 1 = 3$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-031",
      "number": 31,
      "subtopic": "Age Word Problems",
      "category": "Concept/Twist",
      "twistType": "Symbolic Age Translation",
      "sourceTag": "G-Forms · GF-MATH-01 (GF-MATH-01-Q49)",
      "prompt": "Joey will be $x$ years old $y$ years from now. How old is Joey now?",
      "choices": [
        "$y - x$",
        "$y + x$",
        "$x - y$",
        "$x + y$"
      ],
      "answerIndex": 2,
      "solution": "Let $A$ be Joey's current age. In $y$ years, Joey's age will be $A + y = x$. Solving for the present age gives $$A = x - y$$ Adding $y$ projects further into the future instead of stepping back to today, and $y - x$ gives a negative age. (Correct answer: Choice C.)",
      "calculatorTip": "Plug in everyday numbers: if Joey will be $x = 25$ years old in $y = 5$ years, Joey is $25 - 5 = 20$ now.",
      "trap": "Choice A reverses the subtraction order, giving the negative of Joey's true age. Choice B is equivalent to $x + y$, moving forward in time instead of backward. Choice D adds $y$ to the future age instead of subtracting $y$ to return to the present.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-032",
      "number": 32,
      "subtopic": "Conic Sections",
      "category": "Concept/Twist",
      "twistType": "Focus-Directrix Locus Definition",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q02)",
      "prompt": "The locus of a point that moves so that its distance from a fixed point and a fixed line is always equal is called a(n):",
      "choices": [
        "Ellipse",
        "Hyperbola",
        "Circle",
        "Parabola"
      ],
      "answerIndex": 3,
      "solution": "By definition, a **parabola** is the set of all points equidistant from a fixed point (the focus) and a fixed line (the directrix), giving eccentricity $e = \\frac{\\text{distance to focus}}{\\text{distance to directrix}} = 1$. Ellipses ($e < 1$) and hyperbolas ($e > 1$) have unequal ratios, while a circle keeps a constant distance from a single center. (Correct answer: Choice D.)",
      "calculatorTip": "Equal distance to focus and directrix $\\implies$ ratio $e = 1 \\implies$ parabola.",
      "trap": "Choice A requires the distance to the focus to be strictly **less** than the distance to the directrix ($e < 1$). Choice B requires the distance to the focus to be strictly **greater** than the distance to the directrix ($e > 1$). Choice C keeps a constant distance from a fixed center alone, without a directrix condition.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-033",
      "number": 33,
      "subtopic": "Percentages",
      "category": "Computation",
      "twistType": "Fraction-to-Percent Conversion",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q03)",
      "prompt": "Jerome ate $3\\text{ oz}$ of a $16\\text{-oz}$ ice cream pack. What percentage of the pack did he eat?",
      "choices": [
        "$18.75\\%$",
        "$16.75\\%$",
        "$19.50\\%$",
        "$17.25\\%$"
      ],
      "answerIndex": 0,
      "solution": "Divide the portion eaten by the whole pack and convert to a percentage: $$\\frac{3}{16} \\times 100\\% = 0.1875 \\times 100\\% = 18.75\\%$$ Knowing $\\frac{1}{16} = 6.25\\%$ immediately gives $3 \\times 6.25\\% = 18.75\\%$, ruling out the other choices. (Correct answer: Choice A.)",
      "calculatorTip": "Remember $\\frac{1}{8} = 12.5\\%$ and $\\frac{1}{16} = 6.25\\%$, so $\\frac{3}{16} = 12.5\\% + 6.25\\% = 18.75\\%$.",
      "trap": "Choice B underestimates $\\frac{3}{16} = 18.75\\%$ by $2.00$ percentage points. Choice C overestimates $\\frac{3}{16} = 18.75\\%$ by $0.75$ percentage points. Choice D underestimates $\\frac{3}{16} = 18.75\\%$ by $1.50$ percentage points.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-034",
      "number": 34,
      "subtopic": "Variation & Proportionality",
      "category": "Concept/Twist",
      "twistType": "Direct Variation Form",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q04)",
      "prompt": "Determine the equation that expresses the statement: '$F$ is directly proportional to $y$.' The symbols $a$, $b$, $c$, and $d$ denote constants.",
      "choices": [
        "$F = a$",
        "$F = ay$",
        "$F = cy^3 + a$",
        "$F = b$"
      ],
      "answerIndex": 1,
      "solution": "When one quantity $F$ is directly proportional to $y$ ($F \\propto y$), their ratio $F/y$ equals a constant of proportionality $a$, giving $F = ay$. Constant functions ($F = a$, $F = b$) do not depend on $y$ at all, and $cy^3 + a$ is neither linear nor passes through the origin. (Correct answer: Choice B.)",
      "calculatorTip": "Direct proportion $F \\propto y$ always means $F = (\\text{constant}) \\times y$ with zero added offset and power $1$ on $y$.",
      "trap": "Choice A makes $F$ a fixed constant independent of $y$. Choice C uses a cubic term $y^3$ plus an additive offset $a$, violating direct linear proportionality. Choice D also makes $F$ a fixed constant independent of $y$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-035",
      "number": 35,
      "subtopic": "Circles",
      "category": "Computation",
      "twistType": "Standard Circle Equation",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q06)",
      "prompt": "Find the equation of the circle with center at the origin that passes through the point $(-3, 4)$.",
      "choices": [
        "$x^2 + y^2 = 9$",
        "$x^2 + y^2 = 16$",
        "$x^2 + y^2 = 36$",
        "$x^2 + y^2 = 25$"
      ],
      "answerIndex": 3,
      "solution": "A circle centered at $(0, 0)$ has equation $x^2 + y^2 = r^2$. Substituting the boundary point $(-3, 4)$ determines $r^2$: $$r^2 = (-3)^2 + 4^2 = 9 + 16 = 25 \\implies x^2 + y^2 = 25$$ Using only $x^2 = 9$ or $y^2 = 16$ forgets to add both squared coordinates. (Correct answer: Choice D.)",
      "calculatorTip": "Recognize the $3\\text{–}4\\text{–}5$ right triangle right away: radius $r = 5$, so $r^2 = 25$.",
      "trap": "Choice A uses only $(-3)^2 = 9$, omitting $4^2 = 16$. Choice B uses only $4^2 = 16$, omitting $(-3)^2 = 9$. Choice C corresponds to radius $6$ ($r^2 = 36$), not $5$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-036",
      "number": 36,
      "subtopic": "Factorials & Combinatorics",
      "category": "Computation",
      "twistType": "Factorial Evaluation",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q07)",
      "prompt": "The value of $5!$ is equal to:",
      "choices": [
        "$120$",
        "$1$",
        "$25$",
        "$5$"
      ],
      "answerIndex": 0,
      "solution": "The factorial $n!$ multiplies all positive integers from $1$ up to $n$: $$5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$$ Squaring $5$ gives $25$ and $0! = 1! = 1$, neither of which equals $5!$. (Correct answer: Choice A.)",
      "calculatorTip": "Press `5`, then `SHIFT` + `x!` on your calculator to verify $5! = 120$ instantly.",
      "trap": "Choice B equals $0!$ or $1!$, not $5!$. Choice C computes $5^2 = 25$ instead of $5 \\times 4 \\times 3 \\times 2 \\times 1$. Choice D ignores the factorial operator completely.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-037",
      "number": 37,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Line-of-Sight Approach Rate",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q09)",
      "prompt": "A man is driving a car at $30\\text{ km/hr}$ toward the foot of a monument that is $6\\text{ m}$ high. At what rate is the distance between the car and the top of the monument changing when the car is $36\\text{ m}$ from the foot of the monument?",
      "choices": [
        "$12.52\\text{ km/hr}$",
        "$-29.59\\text{ km/hr}$",
        "$-52.80\\text{ km/hr}$",
        "$10.55\\text{ km/hr}$"
      ],
      "answerIndex": 1,
      "solution": "Let $x$ be the horizontal distance to the foot of the monument and $s$ be the slant distance to the top, so $s^2 = x^2 + 6^2$. Differentiating with respect to time gives $$s\\frac{ds}{dt} = x\\frac{dx}{dt} \\implies \\frac{ds}{dt} = \\frac{x}{\\sqrt{x^2 + 36}}\\frac{dx}{dt}$$ Because $\\frac{x}{\\sqrt{x^2 + 36}}$ is a dimensionless ratio, meters cancel out cleanly and $\\frac{ds}{dt}$ stays in $\\text{km/hr}$. With $x = 36\\text{ m}$ and $\\frac{dx}{dt} = -30\\text{ km/hr}$: $$\\frac{ds}{dt} = \\frac{36}{\\sqrt{36^2 + 6^2}}(-30) = \\frac{36}{\\sqrt{1{,}332}}(-30) \\approx -29.59\\text{ km/hr}$$ (Correct answer: Choice B.)",
      "calculatorTip": "Notice the height $6\\text{ m}$ is tiny compared to $36\\text{ m}$, so $\\cos\\theta = \\frac{36}{\\sqrt{1332}} \\approx 0.9864$ and the approach speed must be just under $-30\\text{ km/hr}$!",
      "trap": "Choice A is also positive and much smaller than $30\\cos\\theta \\approx 29.59\\text{ km/hr}$. Choice C exceeds the car's own speed of $30\\text{ km/hr}$ in magnitude, which is physically impossible since $|\\cos\\theta| \\le 1$. Choice D is positive (implying moving away) and far too small in magnitude.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-038",
      "number": 38,
      "subtopic": "Binomial Distribution",
      "category": "Computation",
      "twistType": "Exact Binomial Point Probability",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q11)",
      "prompt": "A secondary school is contacting its alumni asking for donations to help put up a new computer laboratory. Past records show that $80\\%$ of contacted alumni will make a contribution of at least $\\text{P}50.00$. If a random sample of $20$ alumni is selected, what is the probability that **exactly $15$** alumni will make a donation of at least $\\text{P}50.00$?",
      "choices": [
        "$0.167$",
        "$0.204$",
        "$0.576$",
        "$0.174$"
      ],
      "answerIndex": 3,
      "solution": "This is a Binomial experiment with $n = 20$ independent trials, success probability $p = 0.80$, and $k = 15$ successes: $$P(X = 15) = \\binom{20}{15}(0.80)^{15}(0.20)^{5} = 15{,}504(0.0351844)(0.00032) \\approx 0.17456$$ Truncating to three decimal places (standard in the source past-board key) matches **$0.174$**, whereas the other choices are well away from $0.1746$. (Correct answer: Choice D.)",
      "calculatorTip": "Compute `20 nCr 15 * 0.8^15 * 0.2^5` directly (or use `DIST -> Binomial PD` with $x = 15, N = 20, p = 0.8$).",
      "trap": "Choice A underestimates $P(X = 15) \\approx 0.1746$ by about $0.008$. Choice B is close to $P(X = 17) \\approx 0.2054$ rather than $P(X = 15)$. Choice C is over three times larger than the single-point probability $P(X = 15) \\approx 0.1746$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-039",
      "number": 39,
      "subtopic": "Elimination of Arbitrary Constants",
      "category": "Computation",
      "twistType": "Pencil of Lines ODE",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q12)",
      "prompt": "Determine the differential equation of the family of all straight lines passing through the fixed point $(h, k)$.",
      "choices": [
        "$(x - h)\\,dx - (y - k)\\,dy = 0$",
        "$(x + h)\\,dx - (y - k)\\,dy = 0$",
        "$(y - k)\\,dx - (x - h)\\,dy = 0$",
        "$(y - h) + (y - k) = \\frac{dy}{dx}$"
      ],
      "answerIndex": 2,
      "solution": "Every non-vertical line through $(h, k)$ has point-slope equation $y - k = m(x - h)$ with arbitrary slope $m$. Differentiating gives $\\frac{dy}{dx} = m$. Eliminating $m$ yields $$\\frac{y - k}{x - h} = \\frac{dy}{dx} \\implies (y - k)\\,dx - (x - h)\\,dy = 0$$ Pairing $(x - h)$ with $dx$ instead of $dy$ produces circles/hyperbolas rather than straight lines. (Correct answer: Choice C.)",
      "calculatorTip": "Test $y - k = 1 \\cdot (x - h)$ so $dy = dx$: only $(y - k)\\,dx - (x - h)\\,dy = (x - h)\\,dx - (x - h)\\,dx = 0$ holds!",
      "trap": "Choice A integrates to $(x - h)^2 - (y - k)^2 = C$, a family of hyperbolas instead of lines. Choice B integrates to $(x + h)^2 - (y - k)^2 = C$, also hyperbolas and shifted to $-h$. Choice D adds $(y - h)$ and $(y - k)$ instead of forming the slope ratio $\\frac{y - k}{x - h}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-040",
      "number": 40,
      "subtopic": "Geometric Probability",
      "category": "Computation",
      "twistType": "Radius vs. Diameter & Annulus Complement",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q13)",
      "prompt": "A point is chosen at random inside a circle having a diameter of $8\\text{ inches}$. What is the probability that the point is at least $1.5\\text{ in}$ away from the center of the circle?",
      "choices": [
        "$\\frac{5}{64}$",
        "$\\frac{5}{8}$",
        "$\\frac{55}{64}$",
        "$\\frac{12}{45}$"
      ],
      "answerIndex": 2,
      "solution": "A diameter of $8\\text{ in}$ means the outer radius is $R = 4\\text{ in}$. The excluded inner circle within $1.5\\text{ in}$ of the center has radius $r = 1.5 = \\frac{3}{2}\\text{ in}$. Because probability is proportional to area ($\\pi r^2$), $$P(\\text{distance} \\ge 1.5) = 1 - \\frac{\\pi r^2}{\\pi R^2} = 1 - \\left(\\frac{1.5}{4}\\right)^2 = 1 - \\left(\\frac{3}{8}\\right)^2 = 1 - \\frac{9}{64} = \\frac{55}{64}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Always halve the diameter first ($R = 4$), then compute $1 - (1.5/4)^2$ and hit the fraction key `S<=>D` to see `55/64`.",
      "trap": "Choice A is far too small (miscomputes the numerator when subtracting from $64$). Choice B uses linear radius ratios $1 - 1.5/4 = 5/8$ instead of squaring for circular areas. Choice D gives about $0.267$, nowhere near the true outer annulus share $55/64 \\approx 0.859$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-041",
      "number": 41,
      "subtopic": "Conic Sections (Ellipses)",
      "category": "Concept/Twist",
      "twistType": "Chord vs. Length Terminology",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q14)",
      "prompt": "In an ellipse, a chord that contains a focus and lies on a line perpendicular to the major axis is called a:",
      "choices": [
        "Focal width",
        "Minor axis",
        "Conjugate axis",
        "Latus rectum"
      ],
      "answerIndex": 3,
      "solution": "The focal chord of an ellipse (or any conic) perpendicular to the major/transverse axis is defined as the **latus rectum** (with length $\\frac{2b^2}{a}$). **Focal width** refers to the numerical **length** of that chord rather than the chord segment itself, while the minor axis passes through the center rather than a focus. (Correct answer: Choice D.)",
      "calculatorTip": "Remember the exact distinction: the geometric segment is the **latus rectum**; its length $\\frac{2b^2}{a}$ is the focal width.",
      "trap": "Choice A refers to the numerical length (measure) of the chord rather than the chord segment itself. Choice B passes through the center of the ellipse, not through a focus. Choice C belongs to a hyperbola (passing through the center perpendicular to the transverse axis), not an ellipse focal chord.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-042",
      "number": 42,
      "subtopic": "Area Between Curves",
      "category": "Computation",
      "twistType": "Inverse Area Parameter Solving",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q15)",
      "prompt": "Find the positive value of $c$ such that the area of the region bounded by the parabolas $y = x^2 - c^2$ and $y = c^2 - x^2$ is $576$.",
      "choices": [
        "$13$",
        "$6$",
        "$5$",
        "$8$"
      ],
      "answerIndex": 1,
      "solution": "The two parabolas intersect where $x^2 - c^2 = c^2 - x^2 \\implies x^2 = c^2 \\implies x = \\pm c$. On $[-c, c]$, $c^2 - x^2$ lies above $x^2 - c^2$, so the enclosed area is $$A = \\int_{-c}^{c} \\left[(c^2 - x^2) - (x^2 - c^2)\\right]\\,dx = 2\\int_{-c}^{c} (c^2 - x^2)\\,dx = 4\\left[c^2 x - \\frac{x^3}{3}\\right]_0^c = \\frac{8}{3}c^3$$ Setting $\\frac{8}{3}c^3 = 576$ gives $c^3 = \\frac{576 \\times 3}{8} = 216 \\implies c = \\sqrt[3]{216} = 6$. (Correct answer: Choice B.)",
      "calculatorTip": "Archimedes parabola shortcut: each half-region has area $\\frac{2}{3}(\\text{base})(\\text{height}) = \\frac{2}{3}(2c)(c^2) = \\frac{4}{3}c^3$, so doubling gives $\\frac{8}{3}c^3 = 576 \\implies c = 6$.",
      "trap": "Choice A gives an enclosed area of $\\frac{8}{3}(13^3) \\approx 5{,}859$, over $10\\times$ too big. Choice C gives an area of $\\frac{8}{3}(125) \\approx 333.3$, too small. Choice D gives an area of $\\frac{8}{3}(512) \\approx 1{,}365.3$, more than double $576$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-043",
      "number": 43,
      "subtopic": "Work-Rate Word Problems",
      "category": "Computation",
      "twistType": "Individual Time from Combined Time",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q16)",
      "prompt": "If Jim and Jerry work together, they can finish a job in $4\\text{ hours}$. If working alone takes Jim $10\\text{ hours}$ to finish the job, how many hours would it take Jerry to do the job alone?",
      "choices": [
        "$6.7$",
        "$5.6$",
        "$16$",
        "$6$"
      ],
      "answerIndex": 0,
      "solution": "Subtract Jim's rate from the combined rate to find Jerry's rate: $$\\frac{1}{J} = \\frac{1}{4} - \\frac{1}{10} = \\frac{5 - 2}{20} = \\frac{3}{20}\\text{ job/hr}$$ Inverting gives Jerry's solo time: $$J = \\frac{20}{3} \\approx 6.67\\text{ hours} \\approx 6.7\\text{ hours}$$ Simply subtracting $10 - 4 = 6$ ignores reciprocal rates. (Correct answer: Choice A.)",
      "calculatorTip": "Solo-time shortcut: $t_2 = \\frac{t_1 t_{\\text{both}}}{t_1 - t_{\\text{both}}} = \\frac{10 \\times 4}{10 - 4} = \\frac{40}{6} = 6.67\\text{ hr}$.",
      "trap": "Choice B gives $1/10 + 1/5.6 = 0.2786$, or $3.59\\text{ hr}$ together instead of $4\\text{ hr}$. Choice C far too slow: $1/10 + 1/16 = 13/80$, giving $6.15\\text{ hr}$ together instead of $4\\text{ hr}$. Choice D simply subtracts $10 - 4 = 6$ instead of subtracting work rates $\\frac{1}{4} - \\frac{1}{10}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-044",
      "number": 44,
      "subtopic": "Complex Numbers (Powers of i)",
      "category": "Computation",
      "twistType": "Modulo-4 Cyclic Power Reduction",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q18)",
      "prompt": "Simplify $i^{39}$, where $i = \\sqrt{-1}$.",
      "choices": [
        "$i$",
        "$-1$",
        "$-i$",
        "$1$"
      ],
      "answerIndex": 2,
      "solution": "Powers of $i$ repeat every $4$ steps: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, and $i^4 = 1$. Dividing the exponent by $4$ gives $39 = 4(9) + 3$ (remainder $3$), so $$i^{39} = (i^4)^9 \\cdot i^3 = 1^9 \\cdot (-i) = -i$$ Remainders $1$, $2$, and $0$ would yield $i$, $-1$, and $1$, respectively. (Correct answer: Choice C.)",
      "calculatorTip": "Divide the exponent by $4$ and read the decimal remainder: $.25 \\to i$, $.50 \\to -1$, $.75 \\to -i$, $.00 \\to 1$. Here $39/4 = 9.75 \\implies -i$.",
      "trap": "Choice A corresponds to remainder $1$ (such as $i^{37}$ or $i^{41}$), not remainder $3$. Choice B corresponds to remainder $2$ (such as $i^{38}$). Choice D corresponds to remainder $0$ (such as $i^{40}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Advanced Math & Complex"
      ]
    },
    {
      "id": "gfma1-045",
      "number": 45,
      "subtopic": "Derivatives & Kinematics",
      "category": "Computation",
      "twistType": "Minutes-to-Seconds Unit Conversion Trap",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q19)",
      "prompt": "If a rock is dropped, its distance below the starting point after $t\\text{ seconds}$ is given by $s = 16t^2$ (with $s$ in feet). Find the rate of change of distance after $1.5\\text{ minutes}$.",
      "choices": [
        "$2{,}880\\text{ ft/sec}$",
        "$281\\text{ ft/sec}$",
        "$800\\text{ ft/sec}$",
        "$288\\text{ ft/sec}$"
      ],
      "answerIndex": 0,
      "solution": "Differentiating $s(t) = 16t^2$ with respect to time $t$ (in seconds) gives the velocity $$v(t) = \\frac{ds}{dt} = 32t\\text{ ft/sec}$$ First convert the time to seconds: $t = 1.5\\text{ minutes} = 1.5 \\times 60 = 90\\text{ seconds}$. Substituting $t = 90$: $$v(90) = 32(90) = 2{,}880\\text{ ft/sec}$$ Watch the unit trap: forgetting a factor of $10$ yields $288\\text{ ft/sec}$. (Correct answer: Choice A.)",
      "calculatorTip": "Always match time units to the formula! Convert $1.5\\text{ min} \\times 60 = 90\\text{ s}$ before plugging into $32t$.",
      "trap": "Choice B is a small arithmetic slip near the off-by-10 distractor $288$. Choice C is unrelated to $32(90) = 2{,}880\\text{ ft/sec}$. Choice D drops a factor of $10$ (computing $32 \\times 9$ instead of $32 \\times 90$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-046",
      "number": 46,
      "subtopic": "Straight Lines",
      "category": "Concept/Twist",
      "twistType": "Slope-Intercept Form Sign Check",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q20)",
      "prompt": "Find the equation of the straight line with slope $3$ and $y$-intercept $-2$.",
      "choices": [
        "$y = -3x + 2$",
        "$y = 2x + 3$",
        "$y = 2x - 3$",
        "$y = 3x - 2$"
      ],
      "answerIndex": 3,
      "solution": "In slope-intercept form $y = mx + b$, $m$ is the slope and $b$ is the $y$-intercept. Substituting $m = 3$ and $b = -2$ directly gives $$y = 3x - 2$$ The other choices swap $m$ and $b$ or flip their signs. (Correct answer: Choice D.)",
      "calculatorTip": "Quick plug-in check: at $x = 0$, $y = -2$, and increasing $x$ by $1$ raises $y$ by $+3$.",
      "trap": "Choice A reverses both signs (giving slope $-3$ and $y$-intercept $+2$). Choice B swaps slope and intercept (giving slope $2$ and $y$-intercept $+3$). Choice C swaps slope and intercept (giving slope $2$ and $y$-intercept $-3$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-047",
      "number": 47,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Inscribed Rectangle Under a Line",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q23)",
      "prompt": "A rectangle with sides parallel to the coordinate axes has one vertex at the origin, one on the positive $x$-axis, one on the positive $y$-axis, and its fourth vertex in the first quadrant on the line $2x + y = 100$. What is the maximum possible area of the rectangle?",
      "choices": [
        "$1{,}250$",
        "$2{,}250$",
        "$1{,}988$",
        "$3{,}520$"
      ],
      "answerIndex": 0,
      "solution": "From $2x + y = 100$, express $y = 100 - 2x$. The rectangle's area is $$A(x) = xy = x(100 - 2x) = 100x - 2x^2$$ Setting the derivative to zero: $$A'(x) = 100 - 4x = 0 \\implies x = 25, \\qquad y = 100 - 2(25) = 50$$ Thus the maximum area is $A_{\\max} = 25 \\times 50 = 1{,}250$ (which is exactly half the area of the bounding triangle $\\frac{1}{2}(50)(100) = 2{,}500$). (Correct answer: Choice A.)",
      "calculatorTip": "Geometry shortcut: the largest axis-aligned rectangle inside a right triangle always has area equal to **half the triangle's area** $\\frac{1}{2} \\cdot \\frac{1}{2}(50)(100) = 1{,}250$!",
      "trap": "Choice B nearly equals the whole triangle area ($2{,}500$) rather than the maximum rectangle area ($1{,}250$). Choice C exceeds half the triangle area ($1{,}250$), the mathematical maximum. Choice D exceeds even the entire bounding triangle's area ($2{,}500$), which is geometrically impossible.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-048",
      "number": 48,
      "subtopic": "Point-to-Line Distance",
      "category": "Computation",
      "twistType": "Parallel Line at Given Distance from Origin",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q25)",
      "prompt": "Find the equation of a line that is $3\\text{ units}$ from the origin and parallel to $3x - 4y - 10 = 0$.",
      "choices": [
        "$3x - 4y - 15 = 0$",
        "$x - 3y + 15 = 0$",
        "$4x - 4y + 1 = 0$",
        "$3x + 4y - 5 = 0$"
      ],
      "answerIndex": 0,
      "solution": "Any line parallel to $3x - 4y - 10 = 0$ shares the same $x$- and $y$-coefficients: $3x - 4y + C = 0$. Using the perpendicular distance formula from the origin $(0, 0)$: $$d = \\frac{|3(0) - 4(0) + C|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|C|}{5} = 3 \\implies |C| = 15 \\implies C = \\pm 15$$ Among the choices, only $3x - 4y - 15 = 0$ is both parallel to the given line and $3\\text{ units}$ from the origin. (Correct answer: Choice A.)",
      "calculatorTip": "Check parallelism first! Only one choice even has the matching slope prefix $3x - 4y$ (slope $3/4$).",
      "trap": "Choice B has slope $1/3$ (not parallel) and lies $15/\\sqrt{10} \\approx 4.74\\text{ units}$ from the origin. Choice C has slope $+1$ (not parallel) and lies only $1/\\sqrt{32}\\text{ units}$ from the origin. Choice D has slope $-3/4$ (not parallel to $3/4$) and lies only $5/5 = 1\\text{ unit}$ from the origin.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-049",
      "number": 49,
      "subtopic": "Fraction Word Problems",
      "category": "Computation",
      "twistType": "Sequential Fractional Transfers",
      "sourceTag": "G-Forms · GF-MATH-02 (GF-MATH-02-Q28)",
      "prompt": "Joseph gave $\\frac{1}{4}$ of his candies to Joy, and Joy gave $\\frac{1}{5}$ of what she received to Tim. If Tim received $2$ candies, how many candies did Joseph have originally?",
      "choices": [
        "$30$",
        "$40$",
        "$50$",
        "$20$"
      ],
      "answerIndex": 1,
      "solution": "Let $N$ be Joseph's original number of candies. Joy received $\\frac{1}{4}N$, and Tim received $\\frac{1}{5}$ of Joy's share: $$\\frac{1}{5}\\left(\\frac{1}{4}N\\right) = \\frac{1}{20}N = 2 \\implies N = 2 \\times 20 = 40$$ Working backward confirms it: Joy had $5 \\times 2 = 10$ candies, so Joseph started with $4 \\times 10 = 40$ candies. (Correct answer: Choice B.)",
      "calculatorTip": "Work backward in one step: $2 \\times 5 \\times 4 = 40$.",
      "trap": "Choice A gives Tim $\\frac{30}{20} = 1.5$ candies instead of $2$. Choice C gives Tim $\\frac{50}{20} = 2.5$ candies instead of $2$. Choice D gives Joy $5$ candies and Tim only $1$ candy, half the given amount.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-050",
      "number": 50,
      "subtopic": "Algebraic Expansion",
      "category": "Computation",
      "twistType": "Distributive Property Check",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q02)",
      "prompt": "Which of these expressions is equal to $6(x - 3)$?",
      "choices": [
        "$6x - 18$",
        "$6x - 3$",
        "$x^6 - 36$",
        "$6x + 3$"
      ],
      "answerIndex": 0,
      "solution": "Apply the distributive property by multiplying $6$ across both terms inside the parentheses: $$6(x - 3) = 6(x) - 6(3) = 6x - 18$$ Leaving $-3$ unmultiplied or flipping the sign produces the wrong expressions. (Correct answer: Choice A.)",
      "calculatorTip": "Test $x = 3$: $6(3 - 3) = 0$. Only $6(3) - 18 = 0$ evaluates to $0$.",
      "trap": "Choice B distributes $6$ only to $x$, forgetting to multiply $-3$ by $6$. Choice C turns multiplication by $6$ into an exponent $x^6$ and miscomputes the constant. Choice D forgets to multiply $3$ by $6$ and flips the minus sign to a plus sign.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-051",
      "number": 51,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Corner-Wall Two-Sided Fencing",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q03)",
      "prompt": "What is the maximum rectangular area that can be fenced using $20\\text{ ft}$ of fencing along with two perpendicular corner sides of an existing wall?",
      "choices": [
        "$310\\text{ ft}^2$",
        "$100\\text{ ft}^2$",
        "$120\\text{ ft}^2$",
        "$250\\text{ ft}^2$"
      ],
      "answerIndex": 1,
      "solution": "Because two perpendicular corner walls already form two adjacent sides of the rectangle, the $20\\text{ ft}$ of fencing only needs to cover the remaining length $x$ and width $y$: $$x + y = 20 \\implies y = 20 - x$$ The enclosed area is $A(x) = x(20 - x) = 20x - x^2$. Setting $A'(x) = 20 - 2x = 0$ gives $x = 10\\text{ ft}$ and $y = 10\\text{ ft}$ (a square), yielding $$A_{\\max} = 10 \\times 10 = 100\\text{ ft}^2$$ (Correct answer: Choice B.)",
      "calculatorTip": "When fencing two sides of a rectangle with fixed sum $x + y = P$, the maximum area is always a square: $(P/2)^2 = 10^2 = 100\\text{ ft}^2$.",
      "trap": "Choice A is more than triple the maximum possible area with $20\\text{ ft}$ of fence. Choice C exceeds the AM–GM ceiling $(20/2)^2 = 100\\text{ ft}^2$. Choice D is impossible—even a $10 \\times 10$ square encloses only $100\\text{ ft}^2$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-052",
      "number": 52,
      "subtopic": "Conditional Probability",
      "category": "Computation",
      "twistType": "Bayes / Conditional Conditioning Base",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q04)",
      "prompt": "A hand-soap manufacturer conducted a consumer survey and found that $40\\%$ of consumers had seen an advertisement for the new soap, $20\\%$ had tried the new soap, and $15\\%$ had both seen an advertisement and tried the new soap. If a randomly selected consumer has seen an advertisement for the new soap, what is the probability that this consumer has tried the new soap?",
      "choices": [
        "$37.5\\%$",
        "$40\\%$",
        "$25\\%$",
        "$72\\%$"
      ],
      "answerIndex": 0,
      "solution": "Let $A$ be the event of seeing the ad ($P(A) = 0.40$) and $T$ be the event of trying the soap ($P(T) = 0.20$), with joint probability $P(A \\cap T) = 0.15$. We want the conditional probability of trying **given** that the consumer saw the ad: $$P(T \\mid A) = \\frac{P(A \\cap T)}{P(A)} = \\frac{0.15}{0.40} = \\frac{3}{8} = 0.375 = 37.5\\%$$ Conditioning on $P(T) = 0.20$ instead would compute the reversed probability $P(A \\mid T) = 75\\%$. (Correct answer: Choice A.)",
      "calculatorTip": "The word after 'If' or 'Given' ALWAYS goes in the denominator: $\\text{both} / \\text{given} = 15 / 40 = 0.375$.",
      "trap": "Choice B simply repeats $P(A) = 40\\%$ instead of computing $P(T \\mid A)$. Choice C subtracts $40\\% - 15\\% = 25\\%$ (those who saw the ad and did NOT try the soap) instead of dividing. Choice D is close to the reversed conditional probability $P(A \\mid T) = 15/20 = 75\\%$, conditioning on the wrong event.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-053",
      "number": 53,
      "subtopic": "Laws of Exponents",
      "category": "Computation",
      "twistType": "Zero Exponent Identity",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q05)",
      "prompt": "For $n \\neq 0$, which of the following is equal to $n^{-4} \\cdot n^{4}$?",
      "choices": [
        "$0$",
        "$1$",
        "$n$",
        "$-16n$"
      ],
      "answerIndex": 1,
      "solution": "When multiplying powers with the same base, add the exponents: $$n^{-4} \\cdot n^{4} = n^{-4 + 4} = n^0 = 1$$ Equivalently, $n^{-4} \\cdot n^{4} = \\frac{1}{n^4} \\cdot n^4 = 1$. Any nonzero base raised to the zero power equals $1$, not $0$. (Correct answer: Choice B.)",
      "calculatorTip": "Never confuse $n^0 = 1$ with $0$: multiplying any nonzero number by its reciprocal always cancels to $1$.",
      "trap": "Choice A falls into the classic trap of thinking $n^0 = 0$ instead of $n^0 = 1$. Choice C leaves the base $n^1$ instead of $n^0 = 1$. Choice D multiplies the exponents $(-4)(4) = -16$ into a coefficient instead of adding them.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-054",
      "number": 54,
      "subtopic": "Arithmetic Word Problems",
      "category": "Computation",
      "twistType": "Weighted Point Total",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q06)",
      "prompt": "Jason made $10$ two-point baskets and $2$ three-point baskets in Friday's basketball game and did not score any other points. How many points did he score?",
      "choices": [
        "$24$",
        "$22$",
        "$12$",
        "$26$"
      ],
      "answerIndex": 3,
      "solution": "Multiply each type of basket by its point value and add: $$\\text{Total points} = 10(2) + 2(3) = 20 + 6 = 26$$ Simply counting baskets ($10 + 2 = 12$) or multiplying the counts wrongly gives the distractors. (Correct answer: Choice D.)",
      "calculatorTip": "Check directly: $20 + 6 = 26$ points.",
      "trap": "Choice A treats all $12$ baskets as two-pointers ($12 \\times 2 = 24$), ignoring the extra point on each three-pointer. Choice B adds $2$ instead of $2 \\times 3 = 6$ to $20$. Choice C counts only the number of baskets ($10 + 2 = 12$) without weighting by $2$ and $3$ points.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-055",
      "number": 55,
      "subtopic": "Binomial Distribution",
      "category": "Computation",
      "twistType": "All-Successes Independent Power",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q07)",
      "prompt": "From past experience, it is known that $90\\%$ of one-year-old children can distinguish their mother's voice from the voice of a similar-sounding female. A random sample of $20$ one-year-olds is given this voice recognition test. Find the probability that **all $20$** children recognize their mother's voice.",
      "choices": [
        "$0.122$",
        "$0.500$",
        "$1.000$",
        "$0.222$"
      ],
      "answerIndex": 0,
      "solution": "With $n = 20$ independent children and recognition probability $p = 0.90$ each, the probability that every single child succeeds is $$P(X = 20) = \\binom{20}{20}(0.90)^{20}(0.10)^0 = (0.90)^{20} \\approx 0.12158 \\approx 0.122$$ Even though each child is $90\\%$ likely to pass, requiring $20$ straight successes drops the joint chance to about $12.2\\%$. (Correct answer: Choice A.)",
      "calculatorTip": "Enter `0.9 ^ 20 = 0.12158` directly—no combinations needed when $k = n$.",
      "trap": "Choice B assumes a $50/50$ chance instead of multiplying $0.90$ twenty times. Choice C claims certainty ($100\\%$), forgetting that each child has a $10\\%$ chance of missing. Choice D overstates $(0.9)^{20} \\approx 0.122$ by $0.10$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-056",
      "number": 56,
      "subtopic": "Percentages & Ratios",
      "category": "Computation",
      "twistType": "Part-to-Whole Percentage",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q10)",
      "prompt": "Gabby cuts a piece of rope into three pieces measuring $5\\text{ inches}$, $4\\text{ inches}$, and $3\\text{ inches}$. The longest piece of rope is approximately what percent of the original length before the rope was cut?",
      "choices": [
        "$55\\%$",
        "$33\\%$",
        "$42\\%$",
        "$50\\%$"
      ],
      "answerIndex": 2,
      "solution": "The original uncut length is the sum of all three pieces: $5 + 4 + 3 = 12\\text{ inches}$. The longest piece is $5\\text{ inches}$, so its share of the original rope is $$\\frac{5}{12} \\times 100\\% = 41.67\\% \\approx 42\\%$$ Note that $33\\%$ corresponds to the middle $4\\text{-inch}$ piece ($\\frac{4}{12} = 33.3\\%$). (Correct answer: Choice C.)",
      "calculatorTip": "Sum all parts first ($5 + 4 + 3 = 12$), then divide the largest part by the total: $5 / 12 = 41.67\\% \\approx 42\\%$.",
      "trap": "Choice A corresponds to $\\frac{5}{9} = 55.6\\%$, forgetting to add one of the shorter pieces to the denominator. Choice B computes $\\frac{4}{12} = 33.3\\%$ (the middle piece) or assumes $3$ equal pieces ($1/3$). Choice D corresponds to $6\\text{ in}$ out of $12\\text{ in}$, overstating the $5\\text{-in}$ piece.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-057",
      "number": 57,
      "subtopic": "Algebraic Operations",
      "category": "Computation",
      "twistType": "Subtracted-From Order & Sign Distribution",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q11)",
      "prompt": "What is the result when $6ab + 3b$ is subtracted from $-6ab - 3b$?",
      "choices": [
        "$12ab + 6b$",
        "$18ab$",
        "$0$",
        "$-12ab - 6b$"
      ],
      "answerIndex": 3,
      "solution": "In English, subtracting $A$ **from** $B$ means $B - A$. Placing parentheses carefully: $$(-6ab - 3b) - (6ab + 3b) = -6ab - 3b - 6ab - 3b = -12ab - 6b$$ Adding the two expressions instead of subtracting gives $0$, and reversing the subtraction order flips the signs to $+12ab + 6b$. (Correct answer: Choice D.)",
      "calculatorTip": "Always write 'subtract $A$ from $B$' as $(B) - (A)$ with parentheses around $A$ so you negate every term.",
      "trap": "Choice A reverses the order to $(6ab + 3b) - (-6ab - 3b) = 12ab + 6b$. Choice B incorrectly merges unlike terms $ab$ and $b$. Choice C adds the two opposite expressions instead of subtracting them.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-058",
      "number": 58,
      "subtopic": "Parabolas",
      "category": "Concept/Twist",
      "twistType": "Standard Vertex Identification",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q14)",
      "prompt": "Find the vertex of the parabola $x^2 = 8y$.",
      "choices": [
        "$(-2, 0)$",
        "$(0, 0)$",
        "$(0, 8)$",
        "$(2, 4)$"
      ],
      "answerIndex": 1,
      "solution": "Comparing $x^2 = 8y$ with the standard shifted vertex form $(x - h)^2 = 4p(y - k)$ gives $h = 0$, $k = 0$, and $4p = 8$ ($p = 2$). Therefore the vertex is at the origin **$(0, 0)$** (while the focus sits at $(0, 2)$). None of the other coordinates even match $h = 0, k = 0$. (Correct answer: Choice B.)",
      "calculatorTip": "No linear $x$ term and no constant term in $x^2 = 8y$ immediately tells you the vertex is $(0, 0)$.",
      "trap": "Choice A is not on the curve $x^2 = 8y$ since $(-2)^2 = 4 \\neq 0$. Choice C mistakenly puts the coefficient $8$ as the $y$-coordinate of the vertex (and $(0, 8)$ is not on the curve). Choice D does not even lie on the parabola ($2^2 = 4 \\neq 8(4) = 32$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-059",
      "number": 59,
      "subtopic": "Descriptive Statistics (Dispersion)",
      "category": "Concept/Twist",
      "twistType": "Robustness & Outlier Sensitivity",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q15)",
      "prompt": "Which of the following is a disadvantage of using the sample range to measure spread or dispersion?",
      "choices": [
        "The largest or the smallest observation (or both) may be a mistake or an outlier.",
        "It produces spreads that are too large.",
        "It produces very small spreads.",
        "The sample range is not measured in the same units as the data."
      ],
      "answerIndex": 0,
      "solution": "Because $\\text{Range} = x_{\\max} - x_{\\min}$ depends **solely** on the two extreme values and ignores every interior data point, a single recording error or outlier at either end can drastically distort the measured spread. Range **does** share the exact same units as the data, and it does not inherently guarantee a 'too small' or 'too large' value without outliers. (Correct answer: Choice A.)",
      "calculatorTip": "Remember the outlier vulnerability order: **Range** (most sensitive) $>$ **Standard Deviation** $>$ **IQR** (resistant).",
      "trap": "Choice B is overly broad; without outliers, the sample range of a small sample can actually **underestimate** population spread. Choice C is false; in fact, outliers tend to inflate the range rather than force it to be small. Choice D is false; subtracting two observations keeps the exact same units as the original data (unlike variance, which squares the units).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-060",
      "number": 60,
      "subtopic": "Independent Events",
      "category": "Concept/Twist",
      "twistType": "Gambler's Fallacy Check",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q16)",
      "prompt": "Jenny flipped a fair coin three times and got heads each time. What is the probability that she gets heads on the fourth flip?",
      "choices": [
        "$1$",
        "$0$",
        "$\\frac{1}{2}$",
        "$\\frac{1}{16}$"
      ],
      "answerIndex": 2,
      "solution": "Fair coin flips are **statistically independent**—a coin has no memory of previous outcomes. Regardless of getting three heads in a row earlier, the probability of heads on the fourth flip alone remains exactly $\\frac{1}{2}$. Note that $\\frac{1}{16} = \\left(\\frac{1}{2}\\right)^4$ is the joint probability of four heads **before** flipping starts, not the conditional chance of the fourth flip. (Correct answer: Choice C.)",
      "calculatorTip": "Watch the phrasing: 'gets heads on the 4th flip' (given 3 already happened) $= \\frac{1}{2}$; 'gets 4 heads in a row' (before starting) $= \\frac{1}{16}$.",
      "trap": "Choice A wrongly assumes a streak of heads guarantees another head. Choice B falls for the gambler's fallacy that tails is 'guaranteed' after three heads. Choice D computes the unconditional probability of four heads in a row $(1/2)^4 = 1/16$ instead of the single fourth flip.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-061",
      "number": 61,
      "subtopic": "Ratios & Proportions",
      "category": "Computation",
      "twistType": "Direct Ratio Scaling",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q17)",
      "prompt": "Oscar sold $2$ glasses of milk for every $5$ sodas he sold. If he sold $10$ glasses of milk, how many sodas did he sell?",
      "choices": [
        "$25$",
        "$45$",
        "$10$",
        "$20$"
      ],
      "answerIndex": 0,
      "solution": "Set up the direct proportion $\\frac{\\text{milk}}{\\text{sodas}} = \\frac{2}{5} = \\frac{10}{S}$. Cross-multiplying gives $$2S = 50 \\implies S = 25\\text{ sodas}$$ Equivalently, $10$ glasses of milk is $5$ times $2$, so sodas scale by $5$ as well: $5 \\times 5 = 25$. (Correct answer: Choice A.)",
      "calculatorTip": "Scale factor check: $2 \\to 10$ multiplies by $5$, so $5 \\to 5 \\times 5 = 25$.",
      "trap": "Choice B corresponds to $18$ glasses of milk instead of $10$. Choice C wrongly assumes a $1:1$ ratio between milk and sodas. Choice D uses a scale factor of $4$ instead of $10/2 = 5$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-062",
      "number": 62,
      "subtopic": "Quadratic Equations",
      "category": "Computation",
      "twistType": "Perfect Square Trinomial",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q18)",
      "prompt": "The square of a number added to $25$ equals $10$ times the number. What is the number?",
      "choices": [
        "$5$",
        "$10$",
        "$-5$",
        "$-10$"
      ],
      "answerIndex": 0,
      "solution": "Translate the sentence into an equation: $$x^2 + 25 = 10x \\implies x^2 - 10x + 25 = 0 \\implies (x - 5)^2 = 0 \\implies x = 5$$ Checking directly: $5^2 + 25 = 50$ and $10(5) = 50$. Testing $-5$ gives $+50 \\neq -50$. (Correct answer: Choice A.)",
      "calculatorTip": "Verify by back-substitution: $5^2 + 25 = 50 = 10(5)$ holds uniquely.",
      "trap": "Choice B gives $100 + 25 = 125 \\neq 100$. Choice C gives $(-5)^2 + 25 = +50$, whereas $10(-5) = -50$ (opposite signs). Choice D gives $100 + 25 = 125 \\neq -100$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-063",
      "number": 63,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Wharf-and-Boat Rope Pull",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q19)",
      "prompt": "A man on a wharf $3.60\\text{ m}$ above sea level pulls a rope tied to a raft at the rate of $0.60\\text{ m/sec}$. How fast is the raft approaching the wharf (as $\\frac{dx}{dt}$) when there is $6\\text{ m}$ of rope out?",
      "choices": [
        "$-1.75\\text{ m/sec}$",
        "$-0.12\\text{ m/sec}$",
        "$-0.75\\text{ m/sec}$",
        "$-0.22\\text{ m/sec}$"
      ],
      "answerIndex": 2,
      "solution": "Let $x$ be the horizontal distance from the wharf to the raft and $L$ be the length of rope out. By Pythagoras, $x^2 + 3.60^2 = L^2$. When $L = 6\\text{ m}$, $$x = \\sqrt{6^2 - 3.60^2} = \\sqrt{36 - 12.96} = \\sqrt{23.04} = 4.80\\text{ m}$$ Differentiating $x^2 + 3.60^2 = L^2$ with respect to time gives $x\\frac{dx}{dt} = L\\frac{dL}{dt}$. With $\\frac{dL}{dt} = -0.60\\text{ m/sec}$: $$\\frac{dx}{dt} = \\frac{L}{x}\\frac{dL}{dt} = \\frac{6}{4.80}(-0.60) = 1.25(-0.60) = -0.75\\text{ m/sec}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Notice the $3\\text{–}4\\text{–}5$ right triangle scaled by $1.2$ ($3.6\\text{–}4.8\\text{–}6.0$)! And the raft ALWAYS moves **faster** than the rope pull ($|\\frac{dx}{dt}| > |\\frac{dL}{dt}| = 0.60$).",
      "trap": "Choice A severely overstates $\\frac{6}{4.8}(0.60) = 0.75\\text{ m/sec}$. Choice B is five times slower than the rope pull, violating $|\\frac{dx}{dt}| > |\\frac{dL}{dt}|$. Choice D is slower than the rope pull ($0.60\\text{ m/sec}$), which is physically impossible since $L/x > 1$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-064",
      "number": 64,
      "subtopic": "Pythagorean Theorem",
      "category": "Computation",
      "twistType": "Diameter vs. Radius Trap",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q20)",
      "prompt": "From a stationary point directly in front of the center of a circular bull's-eye, Kim shoots two straight-line arrows. The first arrow nicks the edge of the bull's-eye, and the second strikes its center. Kim knows the second arrow traveled $20\\text{ meters}$. If the bull's-eye is $4\\text{ meters}$ wide, how far did the first arrow travel?",
      "choices": [
        "$22.5\\text{ m}$",
        "$20.1\\text{ m}$",
        "$19.9\\text{ m}$",
        "$24.0\\text{ m}$"
      ],
      "answerIndex": 1,
      "solution": "Because the shooting point is directly perpendicular to the center of the target, the two arrow paths and the radius of the bull's-eye form a right triangle. A width (diameter) of $4\\text{ m}$ means the radius from center to edge is $r = \\frac{4}{2} = 2\\text{ m}$. By the Pythagorean theorem, the first arrow's hypotenuse path is $$d = \\sqrt{20^2 + 2^2} = \\sqrt{404} \\approx 20.0998\\text{ m} \\approx 20.1\\text{ m}$$ The hypotenuse must be strictly longer than $20\\text{ m}$ (ruling out $19.9\\text{ m}$) and shorter than $20 + 2 = 22\\text{ m}$ (ruling out $22.5$ and $24.0\\text{ m}$). (Correct answer: Choice B.)",
      "calculatorTip": "Triangle inequality shortcut: the hypotenuse is strictly greater than $20\\text{ m}$ and strictly less than $20 + 2 = 22\\text{ m}$, which immediately isolates $20.1\\text{ m}$!",
      "trap": "Choice A exceeds even the triangle-inequality upper bound $20 + 2 = 22\\text{ m}$. Choice C is shorter than the perpendicular leg ($20\\text{ m}$), impossible for a right-triangle hypotenuse. Choice D simply adds the full diameter $20 + 4 = 24\\text{ m}$ instead of applying the Pythagorean theorem with radius $2\\text{ m}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-065",
      "number": 65,
      "subtopic": "Variation & Proportionality",
      "category": "Concept/Twist",
      "twistType": "Combined Direct & Inverse Variation",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q21)",
      "prompt": "Determine the equation that expresses that $G$ is directly proportional to $k$ and inversely proportional to $C$ and $z$. The symbols $a$, $b$, and $c$ represent constants.",
      "choices": [
        "$G = \\frac{a}{bc}$",
        "$G = \\frac{ck}{GG}$",
        "$G = \\frac{bc}{zk}$",
        "$G = \\frac{ck}{zC}$"
      ],
      "answerIndex": 3,
      "solution": "Direct proportionality puts $k$ in the numerator, while inverse proportionality to $C$ and $z$ puts their product $zC$ in the denominator. Multiplying by a proportionality constant $c$ yields $$G = \\frac{ck}{zC}$$ None of the other options places $k$ in the numerator and both $z$ and $C$ in the denominator. (Correct answer: Choice D.)",
      "calculatorTip": "Rule: 'directly proportional' $\\to$ numerator; 'inversely proportional' $\\to$ denominator; multiply by one constant.",
      "trap": "Choice A uses only constants $a, b, c$ and omits all three variables $k, C, z$. Choice B puts $GG$ in the denominator instead of $zC$. Choice C puts $k$ in the denominator (making $G$ inversely proportional to $k$) and omits the variable $C$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-066",
      "number": 66,
      "subtopic": "Complex Plane Loci",
      "category": "Concept/Twist",
      "twistType": "Modulus Distance Interpretation",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q22)",
      "prompt": "Describe the locus in the complex plane represented by $|z - i| = 2$.",
      "choices": [
        "Hyperbola",
        "Ellipse",
        "Circle",
        "Parabola"
      ],
      "answerIndex": 2,
      "solution": "Let $z = x + iy$. Then $|z - i| = |x + i(y - 1)| = \\sqrt{x^2 + (y - 1)^2} = 2$, which squares to $$x^2 + (y - 1)^2 = 4$$ Geometrically, $|z - z_0| = R$ is the set of all points at constant distance $R = 2$ from the fixed center $z_0 = i = (0, 1)$, which is a **circle**. (Correct answer: Choice C.)",
      "calculatorTip": "Recognize $|z - z_0| = R$ instantly as a circle centered at $z_0$ with radius $R$.",
      "trap": "Choice A requires a constant **difference** of distances to two points ($||z - z_1| - |z - z_2|| = 2a$). Choice B requires a constant **sum** of distances to two distinct foci ($|z - z_1| + |z - z_2| = 2a$). Choice D requires equal distance from a fixed point and a fixed line.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Advanced Math & Complex"
      ]
    },
    {
      "id": "gfma1-067",
      "number": 67,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Fixed-Sum Maximum Product",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q23)",
      "prompt": "Find the two numbers whose sum is $50$ and whose product is as large as possible.",
      "choices": [
        "$22,\\; 23$",
        "$23,\\; 25$",
        "$25,\\; 25$",
        "$20,\\; 30$"
      ],
      "answerIndex": 2,
      "solution": "Let the two numbers be $x$ and $50 - x$. Their product is $P(x) = x(50 - x) = 50x - x^2$. Differentiating and setting $P'(x) = 50 - 2x = 0$ gives $x = 25$ and $50 - x = 25$, yielding the maximum product $25 \\times 25 = 625$. Compare with $20 \\times 30 = 600$, while the middle options do not even sum to $50$. (Correct answer: Choice C.)",
      "calculatorTip": "For a fixed sum $S$, the product of two numbers is always maximized when the numbers are equal ($S/2$ and $S/2$).",
      "trap": "Choice A sums to $45$, failing the sum-$50$ constraint. Choice B sums to $48$, failing the constraint that the sum equals $50$. Choice D sums to $50$ but gives a smaller product ($600 < 625$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-068",
      "number": 68,
      "subtopic": "Percentages",
      "category": "Computation",
      "twistType": "Direct Percentage Calculation",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q24)",
      "prompt": "To pass a certain exam, candidates must answer $70\\%$ of the test questions correctly. If there are $70$ questions on the exam, how many questions must be answered correctly in order to pass?",
      "choices": [
        "$60$",
        "$56$",
        "$52$",
        "$49$"
      ],
      "answerIndex": 3,
      "solution": "Multiply the passing percentage by the total number of questions: $$0.70 \\times 70 = 49\\text{ questions}$$ Every other choice represents a higher passing score ($74.3\\%$, $80\\%$, or $85.7\\%$). (Correct answer: Choice D.)",
      "calculatorTip": "Mental shortcut: $70\\%$ of $70$ is just $7 \\times 7 = 49$.",
      "trap": "Choice A corresponds to $85.7\\%$, far above $70\\%$. Choice B corresponds to $80\\%$ ($0.80 \\times 70 = 56$), not $70\\%$. Choice C corresponds to $74.3\\%$, higher than the required $70\\%$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-069",
      "number": 69,
      "subtopic": "Percentage Word Problems",
      "category": "Computation",
      "twistType": "Replacement Keeps Total Constant",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q25)",
      "prompt": "A group consists of $n$ engineers and $n$ nurses. If two of the engineers are replaced by nurses, then $51\\%$ of the group members will be nurses. Find the value of $n$.",
      "choices": [
        "$80$",
        "$100$",
        "$55$",
        "$110$"
      ],
      "answerIndex": 1,
      "solution": "Initially the group has $2n$ people ($n$ engineers and $n$ nurses). Replacing $2$ engineers with $2$ nurses leaves the total size unchanged at $2n$, while the number of nurses rises to $n + 2$. Setting the new nurse percentage to $51\\%$: $$\\frac{n + 2}{2n} = 0.51 \\implies n + 2 = 1.02n \\implies 0.02n = 2 \\implies n = 100$$ Notice that $2$ people out of $200$ equals exactly the $+1\\%$ shift from $50\\%$ to $51\\%$. (Correct answer: Choice B.)",
      "calculatorTip": "Intuition shortcut: replacing $2$ members shifts the share by $+1\\%$ (from $50\\%$ to $51\\%$), so $1\\%$ of the group is $2$ people $\\implies$ total group $2n = 200 \\implies n = 100$!",
      "trap": "Choice A gives $\\frac{82}{160} = 51.25\\%$, above $51\\%$. Choice C gives $\\frac{57}{110} = 51.82\\%$, well above $51\\%$. Choice D gives $\\frac{112}{220} = 50.91\\%$, slightly below $51\\%$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-070",
      "number": 70,
      "subtopic": "Solid & Vector Geometry",
      "category": "Concept/Twist",
      "twistType": "Definition of a Plane Normal",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q27)",
      "prompt": "A normal to a given plane is:",
      "choices": [
        "Lying in the plane",
        "Oblique to the given plane",
        "Parallel to the plane",
        "Perpendicular to the plane"
      ],
      "answerIndex": 3,
      "solution": "By geometric definition, a **normal** line (or normal vector $\\mathbf{n}$) to a plane meets the plane at a $90^\\circ$ right angle—it is **perpendicular** to every line lying inside that plane. Parallel, oblique, or in-plane lines do not meet the plane orthogonally. (Correct answer: Choice D.)",
      "calculatorTip": "In math and physics, 'normal' always means **perpendicular ($90^\\circ$)** (just like normal force on a surface).",
      "trap": "Choice A lies flat inside the plane rather than standing at $90^\\circ$ to it. Choice B meets the plane at a non-$90^\\circ$ angle, contradicting orthogonality. Choice C never intersects the plane at $90^\\circ$ (its angle with the plane is $0^\\circ$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-071",
      "number": 71,
      "subtopic": "Cartesian Coordinate System",
      "category": "Concept/Twist",
      "twistType": "2D Quadrants vs. 3D Octants",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q28)",
      "prompt": "The plane rectangular coordinate system is divided into four parts that are known as:",
      "choices": [
        "Axes",
        "Octants",
        "Quadrants",
        "Coordinates"
      ],
      "answerIndex": 2,
      "solution": "The horizontal $x$-axis and vertical $y$-axis divide the 2D Cartesian plane into four regions called **quadrants** (I, II, III, IV). By contrast, **octants** are the eight regions of 3D space divided by the $xy$-, $yz$-, and $xz$-planes. (Correct answer: Choice C.)",
      "calculatorTip": "Match the Latin prefix: **quad**- = $4$ (2D plane), **oct**- = $8$ (3D space).",
      "trap": "Choice A are the boundary reference lines ($x$-axis and $y$-axis) that **create** the four regions. Choice B are the eight regions of 3D space, not the four regions of a 2D plane. Choice D are the numerical ordered pairs $(x, y)$ locating individual points, not the four planar regions.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-072",
      "number": 72,
      "subtopic": "Conic Sections (Classification)",
      "category": "Computation",
      "twistType": "Discriminant & Opposite-Sign Squared Terms",
      "sourceTag": "G-Forms · GF-MATH-03 (GF-MATH-03-Q29)",
      "prompt": "What curve is described by the equation $4x^2 - y^2 + 8x + 4y = 15$?",
      "choices": [
        "Hyperbola",
        "Circle",
        "Ellipse",
        "Parabola"
      ],
      "answerIndex": 0,
      "solution": "Group terms and complete the square: $$4(x^2 + 2x) - (y^2 - 4y) = 15 \\implies 4(x + 1)^2 - (y - 2)^2 = 15 + 4 - 4 = 15$$ Dividing by $15$ gives $\\frac{(x + 1)^2}{15/4} - \\frac{(y - 2)^2}{15} = 1$. Because $A = 4$ and $C = -1$ have opposite signs (discriminant $B^2 - 4AC = 0 - 4(4)(-1) = +16 > 0$) and the right-hand side is nonzero ($15 \\neq 0$, so non-degenerate), the curve is a **hyperbola**. (Correct answer: Choice A.)",
      "calculatorTip": "Fast conic check (when $B = 0$): $A$ and $C$ opposite signs $\\implies$ hyperbola; same sign and unequal $\\implies$ ellipse; equal $\\implies$ circle; one zero $\\implies$ parabola.",
      "trap": "Choice B requires equal squared coefficients ($A = C$, same sign), whereas here $A = 4$ and $C = -1$. Choice C requires $A$ and $C$ to have the **same** sign ($AC > 0$), whereas here $AC = -4 < 0$. Choice D requires one of the squared terms to be missing ($A = 0$ or $C = 0$ when $B = 0$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-073",
      "number": 73,
      "subtopic": "Percentages",
      "category": "Computation",
      "twistType": "Complement Percentage (NOT Oak)",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q01)",
      "prompt": "At the city park, $32\\%$ of the trees are oaks. If there are $400$ trees in the park, how many trees are **NOT** oak?",
      "choices": [
        "$272$",
        "$278$",
        "$312$",
        "$128$"
      ],
      "answerIndex": 0,
      "solution": "Since $32\\%$ of the trees are oaks, the remaining $100\\% - 32\\% = 68\\%$ are not oaks. Multiplying by the total number of trees: $$0.68 \\times 400 = 272\\text{ trees}$$ Watch out for $128 = 0.32 \\times 400$, which is the number of **oak** trees rather than non-oak trees. (Correct answer: Choice A.)",
      "calculatorTip": "Read the word **NOT** first! Compute $(1 - 0.32) \\times 400 = 0.68 \\times 400 = 272$ in one step.",
      "trap": "Choice B is off by $6$ from $68\\% \\times 400 = 272$. Choice C corresponds to $78\\%$ instead of $68\\%$ (an arithmetic subtraction slip). Choice D computes $32\\% \\times 400 = 128$, the count of **oak** trees instead of trees that are NOT oak.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-074",
      "number": 74,
      "subtopic": "Clock Problems",
      "category": "Computation",
      "twistType": "Relative Angular Speed of Clock Hands",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q02)",
      "prompt": "At what time after $5\\text{ o'clock}$ will the hour hand and the minute hand be perpendicular for the first time?",
      "choices": [
        "$5\\text{:}15$ and $25\\text{ seconds}$",
        "$5\\text{:}05$ and $34\\text{ seconds}$",
        "$5\\text{:}10$ and $54\\text{ seconds}$",
        "$5\\text{:}20$ and $14\\text{ seconds}$"
      ],
      "answerIndex": 2,
      "solution": "At $5\\text{:}00$, the hour hand leads the minute hand by $5 \\times 30^\\circ = 150^\\circ$. Each minute, the minute hand gains $6^\\circ - 0.5^\\circ = 5.5^\\circ$ on the hour hand. For the hands to become perpendicular ($90^\\circ$ apart) for the first time after $5\\text{:}00$, the gap must close from $150^\\circ$ to $90^\\circ$ (a net gain of $60^\\circ$): $$t = \\frac{60^\\circ}{5.5^\\circ/\\text{min}} = \\frac{120}{11}\\text{ min} = 10\\frac{10}{11}\\text{ min} \\approx 10\\text{ min } 54.55\\text{ sec}$$ Truncated to whole seconds (matching the past-board key), this is **$5\\text{:}10$ and $54\\text{ seconds}$**, while every other choice is roughly $5$ to $10$ minutes away. (Correct answer: Choice C.)",
      "calculatorTip": "Minute-space formula: $M = \\frac{12}{11}(5H \\pm 15)$ in minutes. For $H = 5$ (first right angle, minus sign): $M = \\frac{12}{11}(25 - 15) = \\frac{120}{11} = 10.909\\text{ min} = 10\\text{ min } 54.5\\text{ s}$.",
      "trap": "Choice A gives an angle of $|157.7^\\circ - 92.5^\\circ| \\approx 65^\\circ$, already well past $90^\\circ$. Choice B gives an angle of about $120^\\circ$, not yet closed down to $90^\\circ$. Choice D is near $5\\text{:}20$, where the hands are less than $40^\\circ$ apart.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-075",
      "number": 75,
      "subtopic": "Infinite Geometric Series",
      "category": "Computation",
      "twistType": "Bouncing Ball Up-and-Down Double Count",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q03)",
      "prompt": "A ball that bounces to $\\frac{2}{3}$ of the altitude from which it falls is dropped from a height of $18\\text{ ft}$. How far will it travel before coming to rest?",
      "choices": [
        "$9\\text{ ft}$",
        "$90\\text{ ft}$",
        "$19\\text{ ft}$",
        "$99\\text{ ft}$"
      ],
      "answerIndex": 1,
      "solution": "The ball falls $18\\text{ ft}$ initially, then travels **both up and down** on every subsequent bounce of heights $12, 8, \\frac{16}{3}, \\dots$: $$D = 18 + 2\\left(\\frac{18 \\cdot \\frac{2}{3}}{1 - \\frac{2}{3}}\\right) = 18 + 2\\left(\\frac{12}{1/3}\\right) = 18 + 2(36) = 90\\text{ ft}$$ Equivalently, use the closed-form bouncing-ball formula $D = H\\frac{1 + r}{1 - r} = 18\\frac{1 + 2/3}{1 - 2/3} = 18(5) = 90\\text{ ft}$. (Correct answer: Choice B.)",
      "calculatorTip": "Memorize $D = H\\left(\\frac{1 + r}{1 - r}\\right)$ for a dropped bouncing ball! Here $18 \\times \\frac{5/3}{1/3} = 18 \\times 5 = 90\\text{ ft}$.",
      "trap": "Choice A is even less than the initial drop height of $18\\text{ ft}$, which is impossible. Choice C barely exceeds the very first $18\\text{ ft}$ drop alone. Choice D overstates the exact infinite series sum $90\\text{ ft}$ by $9\\text{ ft}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-076",
      "number": 76,
      "subtopic": "Unit Conversions",
      "category": "Computation",
      "twistType": "Direct Linear Conversion",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q04)",
      "prompt": "If $1\\text{ inch}$ equals $2.54\\text{ centimeters}$, how many inches are there in $20.32\\text{ centimeters}$?",
      "choices": [
        "$9$",
        "$8$",
        "$10.2$",
        "$7.2$"
      ],
      "answerIndex": 1,
      "solution": "Divide the centimeter measurement by $2.54\\text{ cm/in}$: $$\\frac{20.32\\text{ cm}}{2.54\\text{ cm/in}} = 8\\text{ inches}$$ Quick check: $8 \\times 2.54 = 20.32\\text{ cm}$ exactly. (Correct answer: Choice B.)",
      "calculatorTip": "Check the last digit: $4 \\times 8 = 32$ ends in $2$, matching $20.32$ immediately!",
      "trap": "Choice A converts to $9 \\times 2.54 = 22.86\\text{ cm}$, over by $2.54\\text{ cm}$. Choice C converts to $10.2 \\times 2.54 = 25.91\\text{ cm}$, far too large. Choice D converts to only $7.2 \\times 2.54 = 18.29\\text{ cm}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-077",
      "number": 77,
      "subtopic": "Binomial Distribution",
      "category": "Computation",
      "twistType": "Cumulative Binomial ('Fewer Than Two')",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q05)",
      "prompt": "A certain hotel chain finds that $20\\%$ of reservations are canceled at the last minute. If $4$ independent reservations are made, what is the probability that **fewer than two** will cancel?",
      "choices": [
        "$0.8192$",
        "$0.3825$",
        "$0.7241$",
        "$0.5211$"
      ],
      "answerIndex": 0,
      "solution": "'Fewer than two' cancellations means either $0$ or $1$ cancellation ($X < 2$, so $X \\in \\{0, 1\\}$) with $n = 4$ and $p = 0.20$: $$P(X < 2) = P(X = 0) + P(X = 1) = \\binom{4}{0}(0.2)^0(0.8)^4 + \\binom{4}{1}(0.2)^1(0.8)^3$$ Computing both terms: $$P(X < 2) = 0.4096 + 4(0.2)(0.512) = 0.4096 + 0.4096 = 0.8192$$ Every other option misses this exact sum. (Correct answer: Choice A.)",
      "calculatorTip": "Notice $P(0)$ and $P(1)$ are both $0.4096$ because $4 \\times 0.2 = 0.8$! So $P(X < 2) = 2(0.8^4) = 0.8192$.",
      "trap": "Choice B is even less than $P(X = 0) = 0.4096$ alone. Choice C understates $0.4096 + 0.4096 = 0.8192$ by nearly $0.10$. Choice D understates $0.8192$ by nearly $0.30$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-078",
      "number": 78,
      "subtopic": "Related Rates",
      "category": "Computation",
      "twistType": "Chord-to-Arc Related Rate",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q06)",
      "prompt": "A chord of a circle of diameter $10\\text{ ft}$ is decreasing in length at $1\\text{ ft/min}$. Find the rate at which the smaller arc subtended by the chord is decreasing when the chord is $8\\text{ ft}$ long.",
      "choices": [
        "$\\frac{5}{3}\\text{ ft/min}$",
        "$\\frac{3}{5}\\text{ ft/min}$",
        "$3\\text{ ft/min}$",
        "$5\\text{ ft/min}$"
      ],
      "answerIndex": 0,
      "solution": "The circle's radius is $R = \\frac{10}{2} = 5\\text{ ft}$. Let $\\theta$ be the central angle subtending the smaller arc $s = R\\theta = 5\\theta$ (with $\\theta < \\pi$). The chord length is $c = 2R\\sin(\\theta/2) = 10\\sin(\\theta/2) = 10\\sin(s/10)$. Differentiating with respect to time: $$\\frac{dc}{dt} = \\cos\\!\\left(\\frac{s}{10}\\right)\\frac{ds}{dt} = \\cos\\!\\left(\\frac{\\theta}{2}\\right)\\frac{ds}{dt}$$ When $c = 8\\text{ ft}$, $\\sin(\\theta/2) = \\frac{8}{10} = \\frac{4}{5}$, so $\\cos(\\theta/2) = \\frac{3}{5}$ (from a $3\\text{–}4\\text{–}5$ right triangle). With $\\frac{dc}{dt} = -1\\text{ ft/min}$: $$\\frac{ds}{dt} = \\frac{-1}{3/5} = -\\frac{5}{3}\\text{ ft/min}$$ Thus the arc is decreasing at **$\\frac{5}{3}\\text{ ft/min}$** (faster than the chord, since the curved arc is longer than the straight chord). (Correct answer: Choice A.)",
      "calculatorTip": "Sanity check: an arc always shrinks **faster** than its straight chord, so $|\\frac{ds}{dt}| = \\frac{|\\frac{dc}{dt}|}{\\cos(\\theta/2)} > 1\\text{ ft/min}$ (ruling out $\\frac{3}{5}$ immediately!).",
      "trap": "Choice B multiplies by $\\cos(\\theta/2) = \\frac{3}{5}$ instead of dividing by it, making the arc shrink slower than the chord. Choice C uses the wrong factor ($3$ instead of $5/3$). Choice D equals the radius $R = 5$ instead of $1/\\cos(\\theta/2) = 5/3$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-079",
      "number": 79,
      "subtopic": "Fourier Series Symmetry",
      "category": "Concept/Twist",
      "twistType": "Harmonic Content to Waveform Symmetry",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q07)",
      "prompt": "A periodic function has zero average value over a cycle and its Fourier series consists of **only odd cosine terms**. What symmetry is possessed by this function?",
      "choices": [
        "Odd",
        "Even quarter-wave",
        "Even",
        "Odd quarter-wave"
      ],
      "answerIndex": 1,
      "solution": "Read the two harmonic clues together: (1) **Only cosine terms** ($b_n = 0$ for all $n$) means the waveform is **even** ($f(-t) = f(t)$); (2) **Only odd harmonics** (plus $a_0 = 0$) means it also has **half-wave symmetry** ($f(t + T/2) = -f(t)$). Combining even symmetry with half-wave symmetry is the exact definition of **even quarter-wave symmetry**. (Correct answer: Choice B.)",
      "calculatorTip": "Fourier symmetry cheat sheet: cosines only $\\to$ even; sines only $\\to$ odd; odd harmonics only $\\to$ half-wave; both $\\to$ quarter-wave!",
      "trap": "Choice A produces only **sine** terms ($a_n = 0$), not cosine terms. Choice C alone allows **both** even and odd cosine harmonics plus a nonzero DC term $a_0$; missing the half-wave constraint. Choice D produces only odd **sine** terms, not odd cosine terms.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Advanced Math & Complex"
      ]
    },
    {
      "id": "gfma1-080",
      "number": 80,
      "subtopic": "Linear Equation Word Problems",
      "category": "Computation",
      "twistType": "Price-Increase Budget Equation",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q08)",
      "prompt": "Liza thought she had the exact money to buy $10$ chocolate bars. However, the price per bar had increased by $50\\text{ centavos}$. Consequently, she was able to buy only $8$ bars and had $\\text{P}2$ left. How much money did Liza have?",
      "choices": [
        "$\\text{P}60$",
        "$\\text{P}30$",
        "$\\text{P}40$",
        "$\\text{P}80$"
      ],
      "answerIndex": 1,
      "solution": "Let $p$ (in pesos) be the original price per chocolate bar. Liza's total money is $10p$. At the new price $p + 0.50$, she buys $8$ bars and has $\\text{P}2$ left: $$10p = 8(p + 0.50) + 2 \\implies 10p = 8p + 4 + 2 \\implies 2p = 6 \\implies p = \\text{P}3$$ Therefore Liza originally had $10p = 10(3) = \\text{P}30$. Checking: at $\\text{P}3.50$ each, $8$ bars cost $\\text{P}28$, leaving exactly $\\text{P}2$ from $\\text{P}30$. (Correct answer: Choice B.)",
      "calculatorTip": "Plug choices back in! Try $\\text{P}30 \\implies$ original price $\\text{P}3.00 \\to$ new price $\\text{P}3.50 \\implies 8 \\times 3.50 + 2 = 30$. Instant match!",
      "trap": "Choice A implies original price $\\text{P}6.00$ and new price $\\text{P}6.50$, so $8$ bars cost $\\text{P}52$, leaving $\\text{P}8$ (not $\\text{P}2$). Choice C implies original price $\\text{P}4.00$ and new price $\\text{P}4.50$, so $8$ bars cost $\\text{P}36$, leaving $\\text{P}4$ (not $\\text{P}2$). Choice D implies original price $\\text{P}8.00$ and new price $\\text{P}8.50$, so $8$ bars cost $\\text{P}68$, leaving $\\text{P}12$ (not $\\text{P}2$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-081",
      "number": 81,
      "subtopic": "Decimal Arithmetic",
      "category": "Computation",
      "twistType": "Decimal Place-Value Alignment",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q09)",
      "prompt": "Fred walks $0.75\\text{ miles}$ to school, Raffy walks $1.3\\text{ miles}$, Fely walks $2.8\\text{ miles}$, and Beth walks $0.54\\text{ miles}$. What is the total distance the four walk to school?",
      "choices": [
        "$4.78\\text{ miles}$",
        "$5.63\\text{ miles}$",
        "$5.39\\text{ miles}$",
        "$4.13\\text{ miles}$"
      ],
      "answerIndex": 2,
      "solution": "Align the decimal points and add all four distances: $$0.75 + 1.30 + 2.80 + 0.54 = 5.39\\text{ miles}$$ Checking the hundredths column alone ($5 + 0 + 0 + 4 = 9$) immediately confirms the final digit must be $9$. (Correct answer: Choice C.)",
      "calculatorTip": "Check the hundredths digit ($0.05 + 0.04 = 0.09$)—only $5.39\\text{ miles}$ ends in $9$!",
      "trap": "Choice A underestimates the sum (already $4.1 + 1.29 = 5.39$) and has the wrong last digit. Choice B overestimates the sum by $0.24\\text{ miles}$ and has the wrong last digit. Choice D fails both the rough estimate ($1.3 + 2.8 = 4.1$ already, plus $1.29 > 5$) and the hundredths digit $9$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-082",
      "number": 82,
      "subtopic": "Similar Triangles",
      "category": "Computation",
      "twistType": "Shadow Proportion",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q10)",
      "prompt": "A $20\\text{-ft}$ light post casts a shadow $25\\text{ ft}$ long. At the same time, a nearby building casts a shadow $50\\text{ ft}$ long. How tall is the building?",
      "choices": [
        "$94\\text{ ft}$",
        "$62\\text{ ft}$",
        "$10\\text{ ft}$",
        "$40\\text{ ft}$"
      ],
      "answerIndex": 3,
      "solution": "Because the Sun's rays hit at the same angle, the light post and building form similar right triangles: $$\\frac{H}{50} = \\frac{20}{25} \\implies H = 20 \\times \\frac{50}{25} = 20 \\times 2 = 40\\text{ ft}$$ Since the building's shadow is exactly twice as long ($50\\text{ ft}$ vs. $25\\text{ ft}$), the building must be twice as tall ($40\\text{ ft}$). (Correct answer: Choice D.)",
      "calculatorTip": "Double the shadow ($25 \\to 50\\text{ ft}$) means double the height ($20 \\to 40\\text{ ft}$)!",
      "trap": "Choice A is far too tall for a $50\\text{-ft}$ shadow. Choice B does not match the $2:1$ shadow ratio (would require a $77.5\\text{-ft}$ shadow). Choice C halves the $20\\text{-ft}$ post instead of doubling it.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-083",
      "number": 83,
      "subtopic": "Trigonometric Ratios",
      "category": "Computation",
      "twistType": "3-4-5 Right Triangle Reciprocal Ratio",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q12)",
      "prompt": "The tangent of an acute angle of a right triangle is $0.75$. What is the cosecant of the angle?",
      "choices": [
        "$1.732$",
        "$1.333$",
        "$1.414$",
        "$1.667$"
      ],
      "answerIndex": 3,
      "solution": "Write $\\tan\\theta = 0.75 = \\frac{3}{4} = \\frac{\\text{opposite}}{\\text{adjacent}}$. This forms a $3\\text{–}4\\text{–}5$ right triangle with hypotenuse $\\sqrt{3^2 + 4^2} = 5$. Therefore $$\\sin\\theta = \\frac{3}{5} \\implies \\csc\\theta = \\frac{1}{\\sin\\theta} = \\frac{5}{3} \\approx 1.667$$ Notice that $1.333 = \\frac{4}{3}$ is the **cotangent** (not cosecant). (Correct answer: Choice D.)",
      "calculatorTip": "On a calculator: $1 / \\sin(\\arctan(0.75)) = 1.6667$.",
      "trap": "Choice A equals $\\sqrt{3} \\approx 1.732$, unrelated to a $3\\text{–}4\\text{–}5$ triangle. Choice B equals $\\frac{4}{3} = \\cot\\theta = 1/\\tan\\theta$, confusing cosecant with cotangent. Choice C equals $\\sqrt{2} = \\csc 45^\\circ$ (which requires $\\tan\\theta = 1$, not $0.75$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-084",
      "number": 84,
      "subtopic": "Conic Sections (Parabolas)",
      "category": "Concept/Twist",
      "twistType": "Axis vs. Latus Rectum Distinction",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q13)",
      "prompt": "The line passing through the focus and perpendicular to the directrix of a parabola is called its:",
      "choices": [
        "Axis",
        "Tangent line",
        "Secant line",
        "Latus rectum"
      ],
      "answerIndex": 0,
      "solution": "The line through the focus **perpendicular to the directrix** also passes through the vertex and cuts the parabola into two mirror-image halves—it is the **axis** (axis of symmetry) of the parabola. By contrast, the latus rectum is **parallel** to the directrix (perpendicular to the axis). (Correct answer: Choice A.)",
      "calculatorTip": "Check the orientation: **Axis** $\\perp$ directrix; **Latus rectum** $\\parallel$ directrix ($\\perp$ axis).",
      "trap": "Choice B touches the parabola at only one point and does not pass through the focus. Choice C is any line cutting a curve at two distinct points, with no focus or directrix requirement. Choice D passes through the focus **parallel** to the directrix (perpendicular to the axis), not perpendicular to the directrix.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-085",
      "number": 85,
      "subtopic": "Percentages & Discounts",
      "category": "Computation",
      "twistType": "Markdown Sale Price",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q15)",
      "prompt": "A shirt that regularly costs $\\text{Php } 340$ is marked down $15\\%$. What is the sale price of the shirt?",
      "choices": [
        "$\\text{Php } 295.00$",
        "$\\text{Php } 338.50$",
        "$\\text{Php } 190.00$",
        "$\\text{Php } 289.00$"
      ],
      "answerIndex": 3,
      "solution": "A $15\\%$ discount leaves $100\\% - 15\\% = 85\\%$ of the regular price: $$\\text{Sale price} = 340 \\times 0.85 = \\text{Php } 289.00$$ Equivalently, the discount is $10\\% + 5\\% = 34 + 17 = \\text{Php } 51$, and $340 - 51 = \\text{Php } 289.00$. (Correct answer: Choice D.)",
      "calculatorTip": "Multiply directly by the retained fraction $(1 - 0.15) = 0.85$: $340 \\times 0.85 = 289$.",
      "trap": "Choice A subtracts $\\text{Php } 45$ instead of the true $15\\%$ discount of $\\text{Php } 51$. Choice B subtracts only $\\text{Php } 1.50$ instead of $15\\%$ of $340$ ($\\text{Php } 51$). Choice C subtracts $\\text{Php } 150$ instead of $15\\%$ of $340$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-086",
      "number": 86,
      "subtopic": "Trigonometric Optimization",
      "category": "Concept/Twist",
      "twistType": "Symmetry Maximum of Triangle Sines",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q16)",
      "prompt": "If the product of the sines of the three interior angles of a triangle ($\\sin A \\sin B \\sin C$) is maximized, what is the ratio of its side lengths?",
      "choices": [
        "$1:1:3$",
        "$1:2:1$",
        "$1:2:2$",
        "$1:1:1$"
      ],
      "answerIndex": 3,
      "solution": "Because $\\ln(\\sin x)$ is strictly concave on $(0, \\pi)$ and $A + B + C = 180^\\circ$, Jensen's inequality (or Lagrange multipliers) proves that $\\sin A \\sin B \\sin C$ attains its unique maximum when all three angles are equal: $A = B = C = 60^\\circ$ (giving $\\left(\\frac{\\sqrt{3}}{2}\\right)^3 = \\frac{3\\sqrt{3}}{8} \\approx 0.6495$). By the Law of Sines, equal angles mean equal opposite sides, so the triangle is equilateral with side ratio **$1:1:1$**. (Correct answer: Choice D.)",
      "calculatorTip": "Quick check: equilateral ($60^\\circ\\text{–}60^\\circ\\text{–}60^\\circ$) gives $\\sin^3 60^\\circ = 0.650$, beating any unequal triangle (and $1:2:1$ and $1:1:3$ cannot even form valid triangles!).",
      "trap": "Choice A violates the triangle inequality ($1 + 1 < 3$, cannot form a triangle at all). Choice B violates the triangle inequality ($1 + 1 = 2$, degenerate flat segment with zero area). Choice C forms an isosceles triangle with smaller sine product ($\\approx 0.454 < 0.650$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-087",
      "number": 87,
      "subtopic": "Complex Logarithms",
      "category": "Computation",
      "twistType": "Base-10 Common Log vs. Natural Log of Complex Number",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q17)",
      "prompt": "Compute the principal value of the common (base-$10$) logarithm $\\log_{10}(3 - 2i)$.",
      "choices": [
        "$0.5570 - 0.2554i$",
        "$1.6575 + 0.8554i$",
        "$0.2575 - 0.3545i$",
        "$0.7580 + 0.7580i$"
      ],
      "answerIndex": 0,
      "solution": "Convert $z = 3 - 2i$ to polar form: modulus $r = \\sqrt{3^2 + (-2)^2} = \\sqrt{13} \\approx 3.60555$ and principal argument $\\theta = \\arctan\\!\\left(-\\frac{2}{3}\\right) \\approx -0.58800\\text{ rad}$ (in Quadrant IV). First compute the natural logarithm: $$\\ln(3 - 2i) = \\ln(\\sqrt{13}) + i\\theta = 1.28247 - 0.58800i$$ Converting from natural log to common log (divide by $\\ln 10 \\approx 2.30259$): $$\\log_{10}(3 - 2i) = \\frac{1.28247 - 0.58800i}{\\ln 10} = 0.5570 - 0.2554i$$ (Correct answer: Choice A.)",
      "calculatorTip": "Remember $\\log_{10}(z) = \\log_{10}(r) + i\\frac{\\theta_{\\text{rad}}}{\\ln 10}$! Make sure $\\theta$ is in **radians** (NOT degrees) before dividing by $\\ln 10$.",
      "trap": "Choice B has a positive imaginary part (impossible for Quadrant IV angle $\\theta < 0$) and wrong real part. Choice C uses neither $\\log_{10}\\sqrt{13} = 0.5570$ nor $-\\frac{0.5880}{\\ln 10} = -0.2554$. Choice D has a positive imaginary part and equal real/imaginary components, contradicting $3 - 2i$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Advanced Math & Complex"
      ]
    },
    {
      "id": "gfma1-088",
      "number": 88,
      "subtopic": "Linear Depreciation & Proportions",
      "category": "Computation",
      "twistType": "Straight-Line Accumulated Depreciation",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q23)",
      "prompt": "The value of a computer is depreciated uniformly over $5\\text{ years}$ for tax purposes, so at the end of $5\\text{ years}$ its book value is $0$. If a business paid $\\text{P}21{,}000$ for the computer, how much will it have depreciated after $2\\text{ years}$?",
      "choices": [
        "$\\text{P}10{,}500$",
        "$\\text{P}8{,}400$",
        "$\\text{P}8{,}200$",
        "$\\text{P}4{,}200$"
      ],
      "answerIndex": 1,
      "solution": "Under straight-line depreciation with zero salvage value, the annual depreciation charge is $$d = \\frac{\\text{P}21{,}000 - 0}{5\\text{ years}} = \\text{P}4{,}200/\\text{year}$$ After $2\\text{ years}$, total accumulated depreciation is $$D_2 = 2 \\times \\text{P}4{,}200 = \\text{P}8{,}400$$ Notice $\\text{P}4{,}200$ is only $1\\text{ year}$ of depreciation. (Correct answer: Choice B.)",
      "calculatorTip": "Compute $\\frac{2}{5} \\times 21{,}000 = 0.4 \\times 21{,}000 = 8{,}400$ directly.",
      "trap": "Choice A is half the purchase price ($2.5\\text{ years}$ of depreciation), not $2\\text{ years}$. Choice C is an arithmetic slip $\\text{P}200$ below $2 \\times 4{,}200 = 8{,}400$. Choice D is only **1 year** of depreciation ($\\text{P}21{,}000 / 5$), forgetting to multiply by $2\\text{ years}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-089",
      "number": 89,
      "subtopic": "Unit Conversions",
      "category": "Computation",
      "twistType": "Multiply vs. Divide Conversion Direction",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q24)",
      "prompt": "If $1\\text{ cm} = 0.39\\text{ in}$, approximately how many centimeters are there in $0.75\\text{ in}$?",
      "choices": [
        "$1.75$",
        "$0.52$",
        "$0.29$",
        "$1.92$"
      ],
      "answerIndex": 3,
      "solution": "Divide inches by the inches-per-centimeter factor: $$0.75\\text{ in} \\times \\frac{1\\text{ cm}}{0.39\\text{ in}} = \\frac{0.75}{0.39} \\approx 1.923\\text{ cm} \\approx 1.92\\text{ cm}$$ Since $0.75\\text{ in}$ is nearly twice $0.39\\text{ in}$ ($1\\text{ cm}$), the answer must be just under $2\\text{ cm}$. (Correct answer: Choice D.)",
      "calculatorTip": "Sanity check: $1\\text{ in} \\approx 2.54\\text{ cm}$, so $\\frac{3}{4}\\text{ in}$ must be close to $1.9\\text{ cm}$ (immediately ruling out $< 1\\text{ cm}$ answers).",
      "trap": "Choice A underestimates $0.75 / 0.39 \\approx 1.92$ by $0.17$. Choice B computes the inverted ratio $0.39 / 0.75 = 0.52$. Choice C multiplies $0.75 \\times 0.39 \\approx 0.29$ instead of dividing by $0.39$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-090",
      "number": 90,
      "subtopic": "Straight Lines",
      "category": "Concept/Twist",
      "twistType": "Parallel vs. Perpendicular Slopes",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q25)",
      "prompt": "When two non-vertical lines are parallel, the slope of one is:",
      "choices": [
        "The negative of the other",
        "The reciprocal of the other",
        "Equal to the other",
        "The negative reciprocal of the other"
      ],
      "answerIndex": 2,
      "solution": "Parallel lines point in the exact same direction and rise at the same rate per unit run, so their slopes are **equal** ($m_1 = m_2$). By contrast, **perpendicular** lines have negative reciprocal slopes ($m_1 m_2 = -1$). (Correct answer: Choice C.)",
      "calculatorTip": "Parallel: $m_1 = m_2$. Perpendicular: $m_1 = -1/m_2$ ($m_1 m_2 = -1$).",
      "trap": "Choice A reflects a line across an axis ($m_2 = -m_1$), producing intersecting lines unless both are horizontal. Choice B reflects a line across $y = x$ ($m_2 = 1/m_1$), not a parallel shift. Choice D is the condition for **perpendicular** lines ($m_1 m_2 = -1$), not parallel lines.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-091",
      "number": 91,
      "subtopic": "Distance-Rate-Time Problems",
      "category": "Computation",
      "twistType": "Minutes-to-Hours Unit Conversion",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q26)",
      "prompt": "Michael leaves for school at $7\\text{:}32\\text{ A.M.}$ and arrives $15\\text{ minutes}$ later. If he walks at a steady rate of $4.5\\text{ miles/hr}$, approximately what is the distance between his home and school?",
      "choices": [
        "$1.8\\text{ miles}$",
        "$1.9\\text{ miles}$",
        "$1.5\\text{ miles}$",
        "$1.1\\text{ miles}$"
      ],
      "answerIndex": 3,
      "solution": "Convert the travel time from minutes to hours: $t = \\frac{15}{60} = 0.25\\text{ hr}$. Multiply speed by time: $$d = rt = 4.5\\text{ miles/hr} \\times 0.25\\text{ hr} = 1.125\\text{ miles} \\approx 1.1\\text{ miles}$$ The departure time $7\\text{:}32\\text{ A.M.}$ is extra context that does not affect the distance. (Correct answer: Choice D.)",
      "calculatorTip": "Fifteen minutes is one quarter of an hour, so simply divide $4.5$ by $4$: $4.5 / 4 = 1.125 \\approx 1.1\\text{ miles}$.",
      "trap": "Choice A corresponds to $24\\text{ minutes}$ of walking instead of $15\\text{ minutes}$. Choice B overestimates $1.125\\text{ miles}$ by nearly $0.8\\text{ miles}$. Choice C corresponds to $20\\text{ minutes}$ ($\\frac{1}{3}\\text{ hr} \\times 4.5 = 1.5$), not $15\\text{ minutes}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-092",
      "number": 92,
      "subtopic": "Percentages",
      "category": "Computation",
      "twistType": "Decimal Place-Value Trap",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q27)",
      "prompt": "What percentage of $18{,}000$ is $234$?",
      "choices": [
        "$130\\%$",
        "$1{,}300\\%$",
        "$1.3\\%$",
        "$13\\%$"
      ],
      "answerIndex": 2,
      "solution": "Divide the part by the whole and multiply by $100\\%$: $$\\frac{234}{18{,}000} \\times 100\\% = 0.013 \\times 100\\% = 1.3\\%$$ Quick mental check: $1\\%$ of $18{,}000$ is $180$, so $234$ is just slightly above $1\\%$ ($1.3\\%$), immediately eliminating $13\\%$, $130\\%$, and $1{,}300\\%$. (Correct answer: Choice C.)",
      "calculatorTip": "Anchor on $1\\%$ first: $1\\%$ of $18{,}000 = 180$. Since $234$ is a bit more than $180$, the answer MUST be just over $1\\%$ ($1.3\\%$).",
      "trap": "Choice A is $100\\times$ too large ($130\\%$ of $18{,}000$ is $23{,}400$). Choice B is $1{,}000\\times$ too large ($1{,}300\\%$ of $18{,}000$ is $234{,}000$). Choice D is $10\\times$ too large ($13\\%$ of $18{,}000$ is $2{,}340$, not $234$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-093",
      "number": 93,
      "subtopic": "Descriptive Statistics (Mean)",
      "category": "Computation",
      "twistType": "Symmetric Arithmetic Mean",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q28)",
      "prompt": "Sam scored $96\\%$ on his first Calculus quiz, $74\\%$ on his second, and $85\\%$ on his third. What is his quiz average?",
      "choices": [
        "$95\\%$",
        "$85\\%$",
        "$96\\%$",
        "$75\\%$"
      ],
      "answerIndex": 1,
      "solution": "Add the three scores and divide by $3$: $$\\bar{x} = \\frac{96\\% + 74\\% + 85\\%}{3} = \\frac{255\\%}{3} = 85\\%$$ Notice the symmetry: $96\\%$ is $11$ points above $85\\%$ and $74\\%$ is $11$ points below $85\\%$, so the balance point is exactly $85\\%$. (Correct answer: Choice B.)",
      "calculatorTip": "Spotting symmetric deviations ($85 + 11$, $85 - 11$, $85$) gives the mean $85\\%$ with zero arithmetic!",
      "trap": "Choice A is far too close to the maximum score to balance out the $74\\%$ quiz. Choice C is the maximum score ($96\\%$), which cannot be the mean when lower scores exist. Choice D is nearly as low as the single lowest quiz ($74\\%$), far below the balance point.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-094",
      "number": 94,
      "subtopic": "Percentages",
      "category": "Computation",
      "twistType": "Decimal-Point Shift Trap",
      "sourceTag": "G-Forms · GF-MATH-04 (GF-MATH-04-Q29)",
      "prompt": "What is $20\\%$ of $96$?",
      "choices": [
        "$0.92$",
        "$1.92$",
        "$19.20$",
        "$0.09$"
      ],
      "answerIndex": 2,
      "solution": "Multiply $96$ by $0.20$ (or divide by $5$): $$0.20 \\times 96 = \\frac{96}{5} = 19.20$$ Since $20\\%$ of $100$ is $20$, $20\\%$ of $96$ must be just under $20$, eliminating every choice below $2$. (Correct answer: Choice C.)",
      "calculatorTip": "Anchor on $10\\%$: $10\\%$ of $96$ is $9.6$, so $20\\%$ is $2 \\times 9.6 = 19.20$.",
      "trap": "Choice A is less than $1\\%$ of $96$, far too small. Choice B equals $2\\%$ of $96$ (shifted one decimal place too far left), not $20\\%$. Choice D is off by more than two orders of magnitude.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-095",
      "number": 95,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Fuel-Optimal Boat Speed Against Current",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q03)",
      "prompt": "When the energy per hour required to drive a boat varies as the cube of its still-water speed, find the most economical still-water speed when going against a river current of $4\\text{ kph}$.",
      "choices": [
        "$5\\text{ kph}$",
        "$12\\text{ kph}$",
        "$8\\text{ kph}$",
        "$6\\text{ kph}$"
      ],
      "answerIndex": 3,
      "solution": "Let $v > 4$ be the boat's speed in still water. Going upstream against a $4\\text{ kph}$ current, its net ground speed is $v - 4$, so traveling a fixed distance $D$ takes time $t = \\frac{D}{v - 4}$. Total energy used is proportional to $$E(v) = k v^3 \\cdot \\frac{D}{v - 4} \\propto \\frac{v^3}{v - 4}$$ Differentiating and setting to zero: $$\\frac{d}{dv}\\!\\left(\\frac{v^3}{v - 4}\\right) = \\frac{3v^2(v - 4) - v^3}{(v - 4)^2} = \\frac{v^2(2v - 12)}{(v - 4)^2} = 0 \\implies v = 6\\text{ kph}$$ (General rule: for $v^n$ power law against current $c$, optimal speed is $\\frac{n}{n - 1}c = \\frac{3}{2}(4) = 6\\text{ kph}$.) Other speeds burn more total energy per kilometer. (Correct answer: Choice D.)",
      "calculatorTip": "Memorize the $n$-th-power current rule: $v_{\\text{opt}} = \\frac{n}{n - 1}c$. For cube law ($n = 3$), $v_{\\text{opt}} = 1.5c = 1.5(4) = 6\\text{ kph}$!",
      "trap": "Choice A barely creeps upstream at $1\\text{ kph}$ net speed, giving $5^3/1 = 125$ vs. the optimal $6^3/2 = 108$. Choice B gives $12^3/8 = 216$ energy units per km, double the optimal cost $108$. Choice C gives $8^3/4 = 128$ energy units per km, higher than the minimum $108$ at $6\\text{ kph}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-096",
      "number": 96,
      "subtopic": "Conic Sections",
      "category": "Concept/Twist",
      "twistType": "Two-Foci Constant Sum Definition",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q04)",
      "prompt": "The sum of the distances from two fixed foci to any point on the curve is constant for which curve?",
      "choices": [
        "Any conic",
        "Parabola",
        "Ellipse",
        "Hyperbola"
      ],
      "answerIndex": 2,
      "solution": "By its classic string-and-pins definition, an **ellipse** is the locus of all points $P$ such that the **sum** of distances to two fixed foci $F_1$ and $F_2$ is constant ($PF_1 + PF_2 = 2a$). A hyperbola keeps the **difference** of distances constant, while a parabola has only one focus and a directrix. (Correct answer: Choice C.)",
      "calculatorTip": "Pair the words: **sum** constant $\\to$ **Ellipse**; **difference** constant $\\to$ **Hyperbola**.",
      "trap": "Choice A is false because parabolas and hyperbolas do not have a constant sum of focal distances. Choice B has only one focus and keeps the distance to that focus equal to the distance to a directrix line. Choice D keeps the **difference** $|PF_1 - PF_2| = 2a$ constant, not the sum.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-097",
      "number": 97,
      "subtopic": "Order of Operations",
      "category": "Computation",
      "twistType": "PEMDAS Translation of Word Expression",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q06)",
      "prompt": "The area of a square whose side measures $4\\text{ units}$ is added to the difference of $11$ and $9$ divided by $2$. What is the total value?",
      "choices": [
        "$17$",
        "$5$",
        "$9$",
        "$16$"
      ],
      "answerIndex": 0,
      "solution": "Translate each phrase step by step following standard order of operations: the area of a square of side $4$ is $4^2 = 16$, and 'the difference of $11$ and $9$ divided by $2$' is $\\frac{11 - 9}{2} = \\frac{2}{2} = 1$. Adding the two values gives $$16 + \\frac{11 - 9}{2} = 16 + 1 = 17$$ Dividing the entire sum $(16 + 2)$ by $2$ mistakenly yields $9$. (Correct answer: Choice A.)",
      "calculatorTip": "Evaluate each noun phrase separately: area $= 4^2 = 16$, half-difference $= (11 - 9)/2 = 1$, sum $= 17$.",
      "trap": "Choice B uses the side length $4$ instead of the square's area $4^2 = 16$ ($4 + 1 = 5$). Choice C wrongly divides the entire sum $(16 + 2)$ by $2$ instead of dividing only the difference $(11 - 9)$ by $2$. Choice D computes only the square's area ($4^2 = 16$) and forgets to add $\\frac{11 - 9}{2} = 1$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-098",
      "number": 98,
      "subtopic": "Linear Equations & Perimeter",
      "category": "Computation",
      "twistType": "Asked for Width Not Length Trap",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q07)",
      "prompt": "The perimeter of a rectangle is $104\\text{ inches}$. Its width is $6\\text{ inches}$ less than $3$ times its length. Find the **width** of the rectangle.",
      "choices": [
        "$37.5\\text{ inches}$",
        "$15\\text{ inches}$",
        "$13.5\\text{ inches}$",
        "$14.5\\text{ inches}$"
      ],
      "answerIndex": 0,
      "solution": "Let $L$ be the length and $W = 3L - 6$ be the width. Using the perimeter formula $2(L + W) = 104 \\implies L + W = 52$: $$L + (3L - 6) = 52 \\implies 4L = 58 \\implies L = 14.5\\text{ inches}$$ Be sure to finish by solving for the **width** $W$: $$W = 3(14.5) - 6 = 43.5 - 6 = 37.5\\text{ inches}$$ Check: $2(14.5 + 37.5) = 2(52) = 104\\text{ inches}$. Stopping early at $L = 14.5\\text{ in}$ is the main trap! (Correct answer: Choice A.)",
      "calculatorTip": "Verify both constraints immediately: $L + W = 14.5 + 37.5 = 52 = 104/2$, and $3(14.5) - 6 = 37.5$.",
      "trap": "Choice B is close to the length $L$, nowhere near the width $W = 37.5\\text{ in}$. Choice C is an arithmetic slip $1\\text{ in}$ below the length $L = 14.5\\text{ in}$. Choice D is the **length** $L = 14.5\\text{ in}$, stopping one step short of finding the requested width $W$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-099",
      "number": 99,
      "subtopic": "Conic Sections",
      "category": "Concept/Twist",
      "twistType": "Tangent Line Property for Conics",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q10)",
      "prompt": "A tangent to a conic is a straight line that:",
      "choices": [
        "Passes inside a conic",
        "Touches the conic at only one point",
        "Touches the normal",
        "Is parallel to the normal"
      ],
      "answerIndex": 1,
      "solution": "Because every non-degenerate conic section (circle, ellipse, parabola, hyperbola) is a degree-$2$ curve, a line tangent to a conic meets it at a double root—meaning it **touches the conic at only one point** without cutting through its interior. By contrast, a tangent is perpendicular (not parallel) to the normal line. (Correct answer: Choice B.)",
      "calculatorTip": "Secant cuts at $2$ points; **tangent** touches at **1 point** (multiplicity $2$); normal is perpendicular to the tangent.",
      "trap": "Choice A describes a secant or chord cutting across the interior, not a tangent line. Choice C fails to define a tangent because almost every non-parallel line in the plane intersects the normal somewhere. Choice D is opposite to reality—the tangent and normal are **perpendicular**, not parallel.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-100",
      "number": 100,
      "subtopic": "Arithmetic Series",
      "category": "Computation",
      "twistType": "Sum of First n Odd Integers Identity",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q12)",
      "prompt": "Find the sum of the first $100$ positive odd numbers.",
      "choices": [
        "$10{,}000$",
        "$9{,}899$",
        "$5{,}000$",
        "$8{,}910$"
      ],
      "answerIndex": 0,
      "solution": "The first $100$ positive odd numbers are $1, 3, 5, \\dots, 199$ (arithmetic progression with $a_1 = 1$, $d = 2$, $n = 100$, and $a_{100} = 2(100) - 1 = 199$). Their sum is $$S_{100} = \\frac{n}{2}(a_1 + a_n) = \\frac{100}{2}(1 + 199) = 50 \\times 200 = 10{,}000$$ Equivalently, the sum of the first $n$ positive odd integers always equals $n^2 = 100^2 = 10{,}000$. (Correct answer: Choice A.)",
      "calculatorTip": "Remember the golden shortcut: $1 + 3 + 5 + \\dots + (2n - 1) = n^2$. Here $100^2 = 10{,}000$ in one second!",
      "trap": "Choice B is $101$ short of $100^2 = 10{,}000$. Choice C halves the correct sum (such as plugging $a_{100} = 99$ instead of $199$ into $\\frac{100}{2}(1 + 99) = 5{,}000$; note that the sum of only the first $50$ odd numbers up to $99$ is $50^2 = 2{,}500$). Choice D severely undercounts the arithmetic series sum $10{,}000$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-101",
      "number": 101,
      "subtopic": "Work-Rate Word Problems",
      "category": "Computation",
      "twistType": "Additional Workers vs. Total Workers",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q15)",
      "prompt": "A contractor has $50$ men of equal capacity who can finish a job in $30\\text{ days}$ working $8\\text{ hours}$ per day, but the contract expires in $20\\text{ days}$ (at the same daily hours). How many **additional** workers should the contractor add?",
      "choices": [
        "$20$",
        "$30$",
        "$25$",
        "$15$"
      ],
      "answerIndex": 2,
      "solution": "Because daily hours stay fixed at $8\\text{ hours/day}$, total work equals $\\text{men} \\times \\text{days}$: $$50\\text{ men} \\times 30\\text{ days} = 1{,}500\\text{ man-days}$$ To complete $1{,}500\\text{ man-days}$ in $20\\text{ days}$, the total crew required is $\\frac{1{,}500}{20} = 75\\text{ men}$. Since $50$ men are already on site, the contractor must add $$75 - 50 = 25\\text{ workers}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Inverse proportion shortcut: cutting time to $\\frac{2}{3}$ requires $\\frac{3}{2}$ as many men ($50 \\times 1.5 = 75$), so add $75 - 50 = 25$ men.",
      "trap": "Choice A brings the crew to $70$ men, delivering only $70 \\times 20 = 1{,}400 < 1{,}500\\text{ man-days}$. Choice B brings the crew to $80$ men ($1{,}600\\text{ man-days}$), overstaffing by $5$ workers. Choice D brings the crew to $65$ men ($1{,}300\\text{ man-days}$), falling short of the deadline.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-102",
      "number": 102,
      "subtopic": "Area Under a Curve (Trapezoid)",
      "category": "Computation",
      "twistType": "Bounded First-Quadrant Trapezoid Area",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q17)",
      "prompt": "Find the area bounded by the line $x - 2y + 10 = 0$, the $x$-axis, the $y$-axis, and the vertical line $x = 10$.",
      "choices": [
        "$50\\text{ sq. units}$",
        "$75\\text{ sq. units}$",
        "$25\\text{ sq. units}$",
        "$100\\text{ sq. units}$"
      ],
      "answerIndex": 1,
      "solution": "Solve the line equation for $y$: $2y = x + 10 \\implies y = \\frac{x + 10}{2}$. On the interval $x \\in [0, 10]$, the line rises from $y(0) = 5$ to $y(10) = 10$, staying above the $x$-axis. Integrating (or using the trapezoid area formula): $$A = \\int_0^{10} \\frac{x + 10}{2}\\,dx = \\left[\\frac{x^2}{4} + 5x\\right]_0^{10} = 25 + 50 = 75\\text{ sq. units}$$ Equivalently, trapezoid area $= \\frac{b_1 + b_2}{2}\\cdot h = \\frac{5 + 10}{2}(10) = 75\\text{ sq. units}$. (Correct answer: Choice B.)",
      "calculatorTip": "Trapezoid check: left height $y(0) = 5$, right height $y(10) = 10$, width $10 \\implies \\text{avg height } 7.5 \\times 10 = 75$.",
      "trap": "Choice A computes only the lower rectangle $5 \\times 10 = 50$, forgetting the upper triangle of area $25$. Choice C computes only the upper triangle $\\frac{1}{2}(10)(5) = 25$, forgetting the lower rectangle of area $50$. Choice D computes the full bounding rectangle $10 \\times 10 = 100$ instead of cutting diagonally from $y = 5$ to $y = 10$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-103",
      "number": 103,
      "subtopic": "Theory of Equations",
      "category": "Concept/Twist",
      "twistType": "Zero-Solution Terminology",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q18)",
      "prompt": "If all roots (solutions) of a homogeneous equation or system are zero, they are classified as a(n):",
      "choices": [
        "Hyperbolic solution",
        "Trivial solution",
        "Zeros of solution",
        "Extraneous roots"
      ],
      "answerIndex": 1,
      "solution": "In algebra and linear systems ($A\\mathbf{x} = \\mathbf{0}$), the all-zero solution ($x = 0$, or $\\mathbf{x} = \\mathbf{0}$) is universally called the **trivial solution**, because it satisfies any homogeneous equation automatically without revealing nontrivial structure. Extraneous roots, by contrast, are spurious values introduced during algebraic manipulation that fail the original equation. (Correct answer: Choice B.)",
      "calculatorTip": "All-zero root $\\to$ **trivial solution**; nonzero root of a homogeneous system $\\to$ **nontrivial solution**.",
      "trap": "Choice A is not a classification for zero roots (hyperbolic functions involve $\\sinh$/$\\cosh$). Choice C is an awkward non-standard phrase rather than the established mathematical term. Choice D are invalid candidate roots (such as from squaring both sides) that do **not** satisfy the original equation.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-104",
      "number": 104,
      "subtopic": "Graphical Data Displays",
      "category": "Concept/Twist",
      "twistType": "Histogram vs. Ogive & Bar Graph",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q19)",
      "prompt": "A graphical frequency representation composed of a series of adjacent rectangles constructed with class intervals (steps) as the base and class frequencies as the height is called a(n):",
      "choices": [
        "Frequency distribution",
        "Bar graph",
        "Ogive",
        "Histogram"
      ],
      "answerIndex": 3,
      "solution": "A **histogram** plots grouped numerical data using contiguous rectangles whose bases span each class interval (step) and whose heights equal the class frequencies (so area is proportional to frequency). An **ogive** plots cumulative frequency as a line curve, a frequency distribution is the underlying table/mapping, and a bar graph displays separated bars for discrete categories. (Correct answer: Choice D.)",
      "calculatorTip": "Adjacent rectangles on class intervals $\\to$ **Histogram**; cumulative step-up curve $\\to$ **Ogive**.",
      "trap": "Choice A refers to the numerical table or function assigning frequencies to classes, not specifically the rectangle plot. Choice B uses separated bars for qualitative/categorical labels rather than continuous numerical class-interval steps. Choice C is a cumulative frequency polygon (line curve), not a series of frequency rectangles.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-105",
      "number": 105,
      "subtopic": "Spherical Trigonometry & Navigation",
      "category": "Concept/Twist",
      "twistType": "Co-Latitude vs. Latitude Definition",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q20)",
      "prompt": "The angular distance of a point on the terrestrial sphere measured from the North Pole is called its:",
      "choices": [
        "Latitude",
        "Altitude",
        "Co-latitude",
        "Co-declination"
      ],
      "answerIndex": 2,
      "solution": "Latitude $\\phi$ measures angular distance north or south from the **equator** ($0^\\circ$ at the equator to $90^\\circ\\text{ N}$ at the North Pole). Therefore the complementary angle measured down from the **North Pole** ($90^\\circ - \\phi$) is called the **co-latitude**. Co-declination applies to the celestial sphere (stars), not the terrestrial Earth. (Correct answer: Choice C.)",
      "calculatorTip": "Earth (**terrestrial**) uses **latitude / co-latitude**; sky (**celestial**) uses **declination / co-declination**.",
      "trap": "Choice A is measured from the **equator**, not from the North Pole. Choice B is the elevation angle of a celestial object above the observer's local horizon. Choice D is the polar distance on the **celestial** sphere (from the celestial pole), not the terrestrial Earth.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-106",
      "number": 106,
      "subtopic": "Sequences & Progressions",
      "category": "Concept/Twist",
      "twistType": "AP vs. GP vs. HP Definitions",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q21)",
      "prompt": "A sequence of numbers in which successive terms differ by a constant is called a(n):",
      "choices": [
        "Geometric progression",
        "Infinite progression",
        "Arithmetic progression",
        "Harmonic progression"
      ],
      "answerIndex": 2,
      "solution": "When $a_{n+1} - a_n = d$ is constant for all consecutive terms, the sequence is an **arithmetic progression** (AP) with common difference $d$. Geometric progressions have a constant **ratio** ($a_{n+1}/a_n = r$), while harmonic progressions have reciprocals that form an AP. (Correct answer: Choice C.)",
      "calculatorTip": "Constant **difference** $\\to$ Arithmetic; constant **ratio** $\\to$ Geometric; constant reciprocal difference $\\to$ Harmonic.",
      "trap": "Choice A has a constant **ratio** between consecutive terms ($a_{n+1}/a_n = r$), not a constant difference. Choice B only specifies that a sequence continues without end, not how consecutive terms relate. Choice D has terms whose **reciprocals** ($1/a_n$) differ by a constant, not the terms themselves.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-107",
      "number": 107,
      "subtopic": "Platonic Solids",
      "category": "Concept/Twist",
      "twistType": "Regular Hexahedron Identification",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q23)",
      "prompt": "Each of the faces of a regular hexahedron is a:",
      "choices": [
        "Hexagon",
        "Square",
        "Triangle",
        "Rectangle"
      ],
      "answerIndex": 1,
      "solution": "The prefix **hexa**- means **six**, so a regular hexahedron is the Platonic solid with $6$ congruent regular faces—better known as a **cube**. Every face of a cube is a **square** (all sides equal and all angles $90^\\circ$). Don't let 'hexa-' trick you into picking hexagon! (Correct answer: Choice B.)",
      "calculatorTip": "Five Platonic solids: tetrahedron ($4$ triangles), **hexahedron/cube ($6$ squares)**, octahedron ($8$ triangles), dodecahedron ($12$ pentagons), icosahedron ($20$ triangles).",
      "trap": "Choice A is a six-sided polygon; 'hexahedron' counts $6$ **faces** (a cube), not $6$ edges per face. Choice C forms the faces of a regular tetrahedron, octahedron, or icosahedron—not a hexahedron. Choice D is too general because a non-square rectangle is not a regular polygon (unequal edges).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-108",
      "number": 108,
      "subtopic": "Indefinite Integration",
      "category": "Concept/Twist",
      "twistType": "Logarithmic Form Integral du/u",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q24)",
      "prompt": "The integral of any quotient whose numerator is the differential of its denominator is a:",
      "choices": [
        "Cologarithm",
        "Product",
        "Derivative",
        "Logarithm"
      ],
      "answerIndex": 3,
      "solution": "In calculus, if the numerator is $du$ and the denominator is $u$, the fundamental logarithmic integration rule gives $$\\int \\frac{du}{u} = \\ln|u| + C$$ Hence the result is a (natural) **logarithm** of the denominator. (Correct answer: Choice D.)",
      "calculatorTip": "Spot $\\int \\frac{f'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ immediately whenever the top is the derivative of the bottom.",
      "trap": "Choice A is the negative base-$10$ logarithm ($-\\log_{10} x$), not the standard indefinite integral $\\ln|u| + C$. Choice B does not describe $\\int \\frac{du}{u} = \\ln|u| + C$. Choice C is the reverse operation of integration, not the resulting function family.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-109",
      "number": 109,
      "subtopic": "Axioms of Equality",
      "category": "Concept/Twist",
      "twistType": "Reflexive vs. Symmetric vs. Transitive",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q25)",
      "prompt": "If $a = b$, then $b = a$. This illustrates which axiom of equality in algebra?",
      "choices": [
        "Symmetric axiom",
        "Replacement axiom",
        "Transitive axiom",
        "Reflexive axiom"
      ],
      "answerIndex": 0,
      "solution": "Swapping the two sides of an equation ($a = b \\implies b = a$) is the **symmetric axiom** of equality. By contrast, reflexive says $a = a$, transitive chains three terms ($a = b$ and $b = c \\implies a = c$), and replacement substitutes $b$ for $a$ inside another expression. (Correct answer: Choice A.)",
      "calculatorTip": "Equality trio: **Reflexive** ($a = a$, mirror self), **Symmetric** ($a = b \\to b = a$, swap sides), **Transitive** ($a = b = c \\to a = c$, chain).",
      "trap": "Choice B (substitution axiom) states that if $a = b$, then $b$ can replace $a$ in any expression or equation. Choice C requires three quantities: if $a = b$ and $b = c$, then $a = c$. Choice D states simply that every quantity equals itself ($a = a$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-110",
      "number": 110,
      "subtopic": "Correlation & Regression",
      "category": "Concept/Twist",
      "twistType": "Quantitative Measure vs. Mapping Definitions",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q26)",
      "prompt": "What term describes the statistical **measure** of the degree of relationship between two variables?",
      "choices": [
        "Equation",
        "Relation",
        "Correlation",
        "Function"
      ],
      "answerIndex": 2,
      "solution": "**Correlation** (quantified by the correlation coefficient $r \\in [-1, 1]$) measures both the strength and direction of the statistical relationship between two variables. By contrast, a relation, function, or equation describes a set-theoretic pairing or algebraic rule rather than a numerical measure of association. (Correct answer: Choice C.)",
      "calculatorTip": "Keyword check: '**measure** of relationship' $\\implies$ **Correlation** ($r$ close to $\\pm 1$ means strong linear link; $0$ means none).",
      "trap": "Choice A is a mathematical statement asserting equality between two expressions. Choice B is simply any set of ordered pairs $(x, y)$, without quantifying how strongly they move together. Choice D is a deterministic rule assigning exactly one output to each input, not a statistical measure of relationship strength.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-111",
      "number": 111,
      "subtopic": "Solid Geometry (Polyhedra)",
      "category": "Concept/Twist",
      "twistType": "General Prism vs. Special Cases",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q27)",
      "prompt": "What do you call a polyhedron in which two faces are congruent polygons lying in parallel planes and all remaining (lateral) faces are parallelograms?",
      "choices": [
        "Pyramid",
        "Cube",
        "Prism",
        "Parallelepiped"
      ],
      "answerIndex": 2,
      "solution": "That is the exact geometric definition of a **prism**: two congruent polygonal bases (triangles, pentagons, hexagons, etc.) in parallel planes joined by parallelogram lateral faces. A cube and parallelepiped are overly restrictive special cases requiring square or parallelogram bases, while a pyramid tapers to a single apex with triangular lateral faces. (Correct answer: Choice C.)",
      "calculatorTip": "Hierarchy check: Cube $\\subset$ Parallelepiped $\\subset$ **Prism** (the only one allowing **any** congruent polygonal base!).",
      "trap": "Choice A has only **one** polygonal base and triangular lateral faces meeting at a point (apex). Choice B is only a special case where all six faces are congruent squares. Choice D restricts the two parallel bases to be **parallelograms**, excluding triangular or pentagonal bases.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-112",
      "number": 112,
      "subtopic": "Venn Diagrams & Inclusion-Exclusion",
      "category": "Computation",
      "twistType": "Three-Set Inclusion-Exclusion ('ONLY' Region)",
      "sourceTag": "G-Forms · GF-MATH-05 (GF-MATH-05-Q29)",
      "prompt": "A survey of $500$ television viewers produced these results: $285$ watch football, $195$ watch hockey, $115$ watch basketball, $45$ watch football and basketball, $70$ watch football and hockey, $50$ watch hockey and basketball, and $50$ do not watch any of the three games. How many viewers watch basketball **ONLY**?",
      "choices": [
        "$40$",
        "$60$",
        "$50$",
        "$30$"
      ],
      "answerIndex": 0,
      "solution": "First find the union size: $|F \\cup H \\cup B| = 500 - 50 = 450$. Apply the 3-set inclusion–exclusion formula to solve for the triple overlap $x = |F \\cap H \\cap B|$: $$450 = 285 + 195 + 115 - 45 - 70 - 50 + x = 430 + x \\implies x = 20$$ Now isolate viewers who watch basketball **only** (subtracting both overlaps with basketball, then adding back $x$ once because it was subtracted twice): $$B_{\\text{only}} = 115 - 45 - 50 + 20 = 40$$ Check all $8$ disjoint regions: $F_{\\text{only}} = 190$, $H_{\\text{only}} = 95$, $B_{\\text{only}} = 40$, $FH_{\\text{only}} = 50$, $FB_{\\text{only}} = 25$, $HB_{\\text{only}} = 30$, all three $= 20$, none $= 50$; sum $= 500$! (Correct answer: Choice A.)",
      "calculatorTip": "Two-line formula: $x = |A \\cup B \\cup C| - \\sum\\text{singles} + \\sum\\text{pairs} = 450 - 595 + 165 = 20$; then $B_{\\text{only}} = 115 - 45 - 50 + 20 = 40$.",
      "trap": "Choice B adds $x = 20$ twice ($115 - 45 - 50 + 40 = 60$) instead of once. Choice C equals the count of viewers watching **none** of the three sports ($50$), not basketball only. Choice D equals $HB_{\\text{only}} = 50 - 20 = 30$ (hockey and basketball only), not basketball only.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Probability & Stats"
      ]
    },
    {
      "id": "gfma1-113",
      "number": 113,
      "subtopic": "Whole-Number Arithmetic",
      "category": "Computation",
      "twistType": "Odometer Subtraction Across Borrowing",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q02)",
      "prompt": "The drivers at F and M Trucking report their vehicle mileage each week. Ed's odometer read $20{,}907$ at the start of the week and $21{,}053$ at the end of the week. What is the total number of miles Ed drove that week?",
      "choices": [
        "$145\\text{ miles}$",
        "$1{,}046\\text{ miles}$",
        "$46\\text{ miles}$",
        "$146\\text{ miles}$"
      ],
      "answerIndex": 3,
      "solution": "Subtract the starting reading from the ending reading: $$21{,}053 - 20{,}907 = 146\\text{ miles}$$ Counting up confirms it cleanly: $20{,}907 + 93 = 21{,}000$, and $21{,}000 + 53 = 21{,}053$, giving $93 + 53 = 146\\text{ miles}$. (Correct answer: Choice D.)",
      "calculatorTip": "Bridge through $21{,}000$ in your head: $93$ miles to reach $21{,}000$, plus $53$ miles past it $= 146\\text{ miles}$.",
      "trap": "Choice A is off by $1$ ($20{,}907 + 145 = 21{,}052 \\neq 21{,}053$). Choice B forgets to borrow from the thousands digit when subtracting across $21{,}000$. Choice C drops $100\\text{ miles}$ (giving only $20{,}953$ instead of $21{,}053$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-114",
      "number": 114,
      "subtopic": "Division & Ceiling Rounding",
      "category": "Computation",
      "twistType": "Round-Up Ceiling Requirement",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q03)",
      "prompt": "Marvin helps his teachers plan a field trip for $125$ people, and each school bus holds at most $48$ people. What is the minimum number of school buses needed for the trip?",
      "choices": [
        "$3$",
        "$2$",
        "$4$",
        "$5$"
      ],
      "answerIndex": 0,
      "solution": "Divide total people by bus capacity: $$\\frac{125}{48} \\approx 2.604\\text{ buses}$$ Since $2$ buses hold only $2 \\times 48 = 96$ people (leaving $29$ people behind), we must round **up** to the next whole bus: $\\lceil 2.604 \\rceil = 3$ buses (capacity $3 \\times 48 = 144 \\ge 125$). Reserving $4$ or $5$ buses is more than the minimum required. (Correct answer: Choice A.)",
      "calculatorTip": "Capacity problems always use the **ceiling** function: any nonzero remainder forces $+1$ vehicle ($96 < 125 \\le 144 \\implies 3$).",
      "trap": "Choice B holds only $96$ people, leaving $29$ travelers with no seats. Choice C holds $192$ people, one extra bus beyond the minimum of $3$. Choice D holds $240$ people, two more buses than the minimum needed.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-115",
      "number": 115,
      "subtopic": "Curve Sketching & Concavity",
      "category": "Concept/Twist",
      "twistType": "Inflection Point Definition",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q04)",
      "prompt": "A point on a curve where the concavity changes (from concave up to concave down, or vice versa) is known as a(n):",
      "choices": [
        "Inflection point",
        "Minimal point",
        "Point of tangency",
        "Maximum point"
      ],
      "answerIndex": 0,
      "solution": "By definition, an **inflection point** is a point where a smooth curve transitions between concave upward ($f'' > 0$, slope increasing) and concave downward ($f'' < 0$, slope decreasing). At a local maximum or minimum, concavity stays strictly negative or positive rather than switching sign. (Correct answer: Choice A.)",
      "calculatorTip": "Link the derivative shifts: $f'$ changes sign $\\to$ **extremum** (max/min); $f''$ changes sign $\\to$ **inflection point**.",
      "trap": "Choice B is where the slope changes from negative to positive while the curve stays concave upward ($f'' > 0$). Choice C is simply any point where a tangent line touches a curve, regardless of concavity. Choice D is where the slope changes from positive to negative while the curve stays concave downward ($f'' < 0$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-116",
      "number": 116,
      "subtopic": "Unit Conversions",
      "category": "Computation",
      "twistType": "US Gallons to Liters Conversion",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q05)",
      "prompt": "Approximately how many liters of water will a $10\\text{-gallon}$ (US) container hold?",
      "choices": [
        "$42$",
        "$9$",
        "$41$",
        "$38$"
      ],
      "answerIndex": 3,
      "solution": "One US liquid gallon equals approximately $3.7854\\text{ liters}$. Multiplying by $10\\text{ gallons}$ gives $$10\\text{ gal} \\times 3.7854\\text{ L/gal} = 37.854\\text{ L} \\approx 38\\text{ L}$$ (Note: $42$ and $41$ are too high for US gallons, while $9$ divides instead of multiplying.) (Correct answer: Choice D.)",
      "calculatorTip": "Remember $1\\text{ US gal} \\approx 3.785\\text{ L}$ (on Casio fx-991EX, use `CONST/CONV` `gal(US) -> L`).",
      "trap": "Choice A overstates $37.85\\text{ L}$ by more than $4\\text{ liters}$. Choice B is far too small (since $1\\text{ gallon}$ is nearly $4\\text{ liters}$, $10\\text{ gallons}$ cannot be under $10\\text{ liters}$). Choice C overstates $37.85\\text{ L}$ by more than $3\\text{ liters}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-117",
      "number": 117,
      "subtopic": "Radicals & Number Systems",
      "category": "Concept/Twist",
      "twistType": "Surd vs. Radix vs. Index Terminology",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q08)",
      "prompt": "What do you call an indicated root (radical) that represents an irrational number, such as $\\sqrt{2}$ or $\\sqrt[3]{5}$?",
      "choices": [
        "Surd",
        "Radix",
        "Complex number",
        "Index"
      ],
      "answerIndex": 0,
      "solution": "A **surd** is an irrational root of a rational number left in radical form (like $\\sqrt{2}$ or $\\sqrt[3]{5}$, whereas $\\sqrt{4} = 2$ is rational and therefore not a surd). By contrast, a **radix** is the base of a number system (such as base $10$ or base $2$), and an **index** is the root order $n$ in $\\sqrt[n]{a}$. (Correct answer: Choice A.)",
      "calculatorTip": "Distinguish the radical terms: **Surd** = irrational radical; **Index** = root degree $n$; **Radix** = number-system base.",
      "trap": "Choice B is the base of a positional number system (e.g., radix $10$ for decimal, radix $2$ for binary). Choice C takes the form $a + bi$ with an imaginary component, whereas real surds like $\\sqrt{2}$ are purely real. Choice D is the small integer $n$ written above the radical sign in $\\sqrt[n]{a}$, not the irrational value itself.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-118",
      "number": 118,
      "subtopic": "Plane Geometry (Intersecting Lines)",
      "category": "Concept/Twist",
      "twistType": "Vertical Angles Terminology",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q09)",
      "prompt": "When two straight lines intersect, the pair of non-adjacent angles opposite each other are termed:",
      "choices": [
        "Vertical angles",
        "Inscribed angles",
        "Opposite angles",
        "Horizontal angles"
      ],
      "answerIndex": 0,
      "solution": "In standard Euclidean geometry, the two pairs of congruent angles across the vertex of two intersecting lines are officially called **vertical angles** (from sharing a common **vertex**, not because they point up-and-down). Plain 'opposite angles' typically refers to non-adjacent angles of a quadrilateral or polygon. (Correct answer: Choice A.)",
      "calculatorTip": "Remember 'vertical' in **vertical angles** comes from **vertex**—and vertical angles are always equal!",
      "trap": "Choice B are angles formed by two chords meeting on the circumference of a circle. Choice C generally describes non-adjacent interior angles in a polygon (such as a parallelogram), omitting 'vertically' for intersecting lines. Choice D is not a standard geometry classification for angles of intersecting lines.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-119",
      "number": 119,
      "subtopic": "Solids of Revolution (Ellipsoids)",
      "category": "Concept/Twist",
      "twistType": "Prolate vs. Oblate Spheroid",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q11)",
      "prompt": "When an ellipse is rotated about its **longer (major)** axis, the resulting ellipsoid of revolution is specifically called:",
      "choices": [
        "Spheroid",
        "Prolate",
        "Oblate",
        "Paraboloid"
      ],
      "answerIndex": 1,
      "solution": "Revolving an ellipse about its **longer (major)** axis stretches it into an elongated, rugby-ball shape called a **prolate** spheroid. Revolving it about its **shorter (minor)** axis flattens it into a pancake/Earth shape called an **oblate** spheroid. Plain 'spheroid' refers generically to both without distinguishing which axis was used. (Correct answer: Choice B.)",
      "calculatorTip": "Memory anchor: **Prolate** = **Pro**longed (football, spun on major axis); **Oblate** = flattened at poles like Earth (spun on minor axis).",
      "trap": "Choice A is the generic umbrella term covering both prolate and oblate ellipsoids without specifying the major-axis rotation. Choice C is formed by rotating an ellipse about its **shorter (minor)** axis, not its longer axis. Choice D is formed by revolving a **parabola** about its axis of symmetry, not an ellipse.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-120",
      "number": 120,
      "subtopic": "Polar Coordinates",
      "category": "Concept/Twist",
      "twistType": "Polar Coordinate Nomenclature",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q12)",
      "prompt": "In the polar coordinate system, the directed distance $r$ from the pole (origin) to a point is known as the:",
      "choices": [
        "Radius vector",
        "$x$-coordinate",
        "Polar angle",
        "$y$-coordinate"
      ],
      "answerIndex": 0,
      "solution": "A point in polar coordinates is specified by $(r, \\theta)$, where $r$—the distance from the pole to the point—is called the **radius vector** (or radial coordinate), and $\\theta$ is the **polar angle** measured from the polar axis. The $x$- and $y$-coordinates belong to the rectangular Cartesian system. (Correct answer: Choice A.)",
      "calculatorTip": "Polar pair $(r, \\theta)$: $r =$ **radius vector** (distance from pole); $\\theta =$ **polar angle** (direction from polar axis).",
      "trap": "Choice B is a rectangular Cartesian horizontal coordinate ($x = r\\cos\\theta$), not the radial distance from the pole. Choice C refers to the angle $\\theta$ measured from the polar axis, not the distance $r$. Choice D is a rectangular Cartesian vertical coordinate ($y = r\\sin\\theta$), not the radial distance from the pole.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-121",
      "number": 121,
      "subtopic": "Conic Sections (Hyperbolas)",
      "category": "Concept/Twist",
      "twistType": "Transverse vs. Conjugate Axis of Hyperbola",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q13)",
      "prompt": "The axis of a hyperbola that passes through its two foci (and vertices) is known as the:",
      "choices": [
        "Major axis",
        "Transverse axis",
        "Conjugate axis",
        "Minor axis"
      ],
      "answerIndex": 1,
      "solution": "For a hyperbola, the symmetry axis passing through the center, both vertices, and both foci is called the **transverse axis** (segment length $2a$). The perpendicular axis through the center is the **conjugate axis** ($2b$). By contrast, major and minor axes are terminology reserved for ellipses. (Correct answer: Choice B.)",
      "calculatorTip": "Match conic to axis names: **Ellipse** $\\to$ Major / Minor; **Hyperbola** $\\to$ **Transverse** (through foci) / **Conjugate** (perpendicular).",
      "trap": "Choice A is the focal axis name for an **ellipse**, not a hyperbola. Choice C is perpendicular to the line joining the foci and does not intersect the hyperbola branches. Choice D is the non-focal symmetry axis of an **ellipse**, not a hyperbola.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-122",
      "number": 122,
      "subtopic": "Conic Sections (Hyperbolas)",
      "category": "Concept/Twist",
      "twistType": "Conjugate Axis Parallel to Directrices",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q14)",
      "prompt": "The axis of a hyperbola that is **parallel** to its directrices is known as the:",
      "choices": [
        "Conjugate axis",
        "Minor axis",
        "Transverse axis",
        "Major axis"
      ],
      "answerIndex": 0,
      "solution": "The directrices of a hyperbola (e.g., $x = \\pm a/e$ for a horizontal hyperbola) are perpendicular to the transverse axis—which makes them **parallel** to the **conjugate axis** ($x = 0$, the $y$-axis). Major and minor axes belong to ellipses. (Correct answer: Choice A.)",
      "calculatorTip": "Picture $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$: directrices $x = \\pm a/e$ are vertical, parallel to the vertical **conjugate axis**!",
      "trap": "Choice B is ellipse terminology rather than hyperbola terminology. Choice C is **perpendicular** to the directrices (passing through the foci and vertices), not parallel. Choice D is ellipse terminology rather than hyperbola terminology.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-123",
      "number": 123,
      "subtopic": "Mathematical Notation",
      "category": "Concept/Twist",
      "twistType": "Solidus vs. Obelus Division Symbols",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q15)",
      "prompt": "The slanted slash symbol `'/'` used to denote division is formally called a(n):",
      "choices": [
        "Minus",
        "Solidus",
        "Obelus",
        "Modulus"
      ],
      "answerIndex": 1,
      "solution": "The slanted fraction/division stroke `'/'` is called a **solidus** (or virgule). Do not confuse it with the **obelus**, which is the traditional horizontal bar with two dots (`÷`) used in elementary arithmetic. (Correct answer: Choice B.)",
      "calculatorTip": "Remember the two division symbol names: `'/'` = **Solidus** (slash); `'÷'` = **Obelus**.",
      "trap": "Choice A is the subtraction sign `'-'`, not the division slash. Choice C is the name of the `'÷'` division sign, not the slanted `'/'` stroke. Choice D refers to absolute value/magnitude $|z|$ or remainder arithmetic ($\\bmod$), not the slash symbol.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-124",
      "number": 124,
      "subtopic": "Curve Sketching & Second Derivatives",
      "category": "Concept/Twist",
      "twistType": "Second Derivative Zero Condition",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q16)",
      "prompt": "In standard board-exam curve sketching, a point on a smooth curve where the second derivative $f''(x) = 0$ (and concavity transitions) is called a:",
      "choices": [
        "Point of intersection",
        "Minima",
        "Point of inflection",
        "Maxima"
      ],
      "answerIndex": 2,
      "solution": "Setting the second derivative equal to zero ($f''(x) = 0$) is the standard calculus test used to locate candidate **points of inflection**, where concavity reverses sign. (Rigorous note: $f''(x) = 0$ is necessary for a smooth inflection point, though one still checks that $f''$ actually changes sign—for instance $y = x^4$ has $y''(0) = 0$ at a minimum—making **Point of inflection** the only matching textbook concept among the four options.) (Correct answer: Choice C.)",
      "calculatorTip": "First-derivative test ($f' = 0$) finds candidate maxima/minima; second-derivative test ($f'' = 0$ with sign change) finds **points of inflection**.",
      "trap": "Choice A is simply where two curves meet ($f(x) = g(x)$), unrelated to the second derivative. Choice B typically occurs where $f'(x) = 0$ and $f''(x) > 0$ (concave upward). Choice D typically occurs where $f'(x) = 0$ and $f''(x) < 0$ (concave downward).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-125",
      "number": 125,
      "subtopic": "Asymptotic Approximations",
      "category": "Concept/Twist",
      "twistType": "Large-Factorial Asymptotic Formula",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q17)",
      "prompt": "To approximate the value of the factorial $n!$ in closed symbolic form when $n$ is very large, we use:",
      "choices": [
        "Matheson's formula",
        "Diophantine formula",
        "Richardson-Dushman formula",
        "Stirling's approximation formula"
      ],
      "answerIndex": 3,
      "solution": "**Stirling's approximation formula** estimates large factorials accurately via $$n! \\approx \\sqrt{2\\pi n}\\left(\\frac{n}{e}\\right)^n$$ (Even at $n = 10$, $\\sqrt{20\\pi}(10/e)^{10} \\approx 3{,}598{,}696$ is within $0.83\\%$ of $10! = 3{,}628{,}800$.) The Richardson–Dushman formula describes thermionic electron emission in physics, while Diophantine equations deal with integer solutions. (Correct answer: Choice D.)",
      "calculatorTip": "Memorize **Stirling's approximation**: $n! \\approx \\sqrt{2\\pi n}\\,(n/e)^n$ (and $\\ln(n!) \\approx n\\ln n - n$).",
      "trap": "Choice A is not a factorial approximation formula. Choice B refers to polynomial equations solved strictly in integers, not large-factorial asymptotics. Choice C is a physics equation for thermionic emission current density from heated metals, unrelated to $n!$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Advanced Math & Complex"
      ]
    },
    {
      "id": "gfma1-126",
      "number": 126,
      "subtopic": "Solid Geometry (Intersecting Planes)",
      "category": "Concept/Twist",
      "twistType": "Dihedral vs. Polyhedral Angle",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q18)",
      "prompt": "When two planes intersect each other, the amount of opening (divergence) between the two planes is expressed as a(n):",
      "choices": [
        "Polyhedral angle",
        "Reflex angle",
        "Dihedral angle",
        "Plane angle"
      ],
      "answerIndex": 2,
      "solution": "The prefix **di**- means **two**, so the angle formed between **two** intersecting half-planes along their common edge is called a **dihedral angle** (measured by the angle between two rays perpendicular to the edge, one in each plane). A **polyhedral angle** requires three or more planes meeting at a single vertex. (Correct answer: Choice C.)",
      "calculatorTip": "Prefix check: **Di**hedral = **2** planes meeting at a line; **Poly**hedral = **3+** planes meeting at a vertex.",
      "trap": "Choice A is formed by **three or more** planes intersecting at a single common vertex (like the corner of a pyramid). Choice B is simply any 2D angle strictly between $180^\\circ$ and $360^\\circ$. Choice D lies within a single flat plane between two rays (though a specific perpendicular plane angle is used to measure the dihedral opening).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-127",
      "number": 127,
      "subtopic": "Triangle Centers",
      "category": "Concept/Twist",
      "twistType": "Centroid vs. Circumcenter / Incenter / Orthocenter",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q19)",
      "prompt": "A median of a triangle is the segment connecting a vertex to the midpoint of the opposite side. For any triangle, the three medians intersect at a point called the:",
      "choices": [
        "Circumcenter",
        "Centroid",
        "Incenter",
        "Orthocenter"
      ],
      "answerIndex": 1,
      "solution": "The three medians of any triangle are always concurrent at the **centroid** (the triangle's geometric center of mass, which divides each median in a $2:1$ ratio from vertex to midpoint). Each of the other three triangle centers comes from a different family of lines. (Correct answer: Choice B.)",
      "calculatorTip": "Four classic triangle centers: **Medians** $\\to$ Centroid; **Altitudes** $\\to$ Orthocenter; **Angle bisectors** $\\to$ Incenter; **Perpendicular bisectors** $\\to$ Circumcenter.",
      "trap": "Choice A is the intersection of the three **perpendicular bisectors** of the sides (center of the circumscribed circle). Choice C is the intersection of the three interior **angle bisectors** (center of the inscribed circle). Choice D is the intersection of the three **altitudes** (perpendiculars dropped from vertices to opposite sides).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-128",
      "number": 128,
      "subtopic": "Polygons & Star Figures",
      "category": "Concept/Twist",
      "twistType": "Pentagram vs. Pentagon Terminology",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q20)",
      "prompt": "A five-pointed star polygon is also known as a:",
      "choices": [
        "Pentagon",
        "Quintagon",
        "Pentatron",
        "Pentagram"
      ],
      "answerIndex": 3,
      "solution": "Drawing all five diagonals of a regular pentagon forms a five-pointed star called a **pentagram** (from Greek pente = five and gramma = drawn figure). A **pentagon** is the ordinary convex five-sided polygon without star points. (Correct answer: Choice D.)",
      "calculatorTip": "**Pentagon** = 5-sided convex polygon; **Pentagram** = 5-pointed star formed by its diagonals.",
      "trap": "Choice A is an ordinary five-sided polygon, not a five-pointed star. Choice B is an informal Latin-Greek hybrid sometimes substituted for pentagon, not the five-pointed star. Choice C is not a standard geometric name for a five-pointed star.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Geometry & Conics"
      ]
    },
    {
      "id": "gfma1-129",
      "number": 129,
      "subtopic": "Derivatives & Antiderivatives",
      "category": "Concept/Twist",
      "twistType": "Constant Derivative Implies Linear Function",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q21)",
      "prompt": "If the derivative of a function is a nonzero constant ($f'(x) = m$), then the function is:",
      "choices": [
        "$1\\text{st}$ degree",
        "Logarithmic",
        "Sinusoidal",
        "Exponential"
      ],
      "answerIndex": 0,
      "solution": "Integrating a constant derivative $\\frac{dy}{dx} = m$ yields $y = mx + b$, which is a linear (**$1\\text{st}$ degree**) polynomial function (whose slope is the same everywhere). Exponential, logarithmic, and sinusoidal functions all have derivatives that vary continuously with $x$. (Correct answer: Choice A.)",
      "calculatorTip": "Differentiation drops polynomial degree by $1$: degree $1$ ($mx + b$) $\\to$ degree $0$ (constant $m$).",
      "trap": "Choice B has derivative $\\frac{d}{dx}\\ln x = \\frac{1}{x}$, which varies inversely with $x$. Choice C has a periodic oscillating derivative ($\\frac{d}{dx}\\sin x = \\cos x$), never constant. Choice D has a derivative proportional to itself ($\\frac{d}{dx}e^{kx} = ke^{kx}$), which is never constant for $k \\neq 0$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    },
    {
      "id": "gfma1-130",
      "number": 130,
      "subtopic": "First-Order Linear ODEs (Mixing Tank)",
      "category": "Computation",
      "twistType": "Variable-Volume Brine Tank Integrating Factor",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q23)",
      "prompt": "A tank initially holds $100\\text{ gallons}$ of salt solution in which $50\\text{ lbs}$ of salt has been dissolved. A pipe fills the tank with brine at $3\\text{ gpm}$ containing $2\\text{ lbs}$ of dissolved salt per gallon. Assuming uniform stirring, a drain pipe draws out the mixture at $2\\text{ gpm}$. Find the amount of salt in the tank at the end of $30\\text{ minutes}$.",
      "choices": [
        "$124.11\\text{ lbs}$",
        "$105.12\\text{ lbs}$",
        "$143.25\\text{ lbs}$",
        "$171.24\\text{ lbs}$"
      ],
      "answerIndex": 3,
      "solution": "Because inflow ($3\\text{ gpm}$) exceeds outflow ($2\\text{ gpm}$) by $1\\text{ gpm}$, the tank volume at time $t$ is $V(t) = 100 + t\\text{ gallons}$. Let $Q(t)$ be the pounds of salt in the tank; salt enters at $3 \\times 2 = 6\\text{ lb/min}$ and leaves at $2 \\cdot \\frac{Q}{100 + t}\\text{ lb/min}$: $$\\frac{dQ}{dt} + \\frac{2}{100 + t}Q = 6$$ Multiply by the integrating factor $\\mu(t) = \\exp\\!\\left(\\int \\frac{2}{100 + t}\\,dt\\right) = (100 + t)^2$: $$\\frac{d}{dt}\\!\\left[(100 + t)^2 Q\\right] = 6(100 + t)^2 \\implies (100 + t)^2 Q = 2(100 + t)^3 + C$$ At $t = 0$, $Q(0) = 50 \\implies 100^2(50) = 2(100^3) + C \\implies C = -1.5 \\times 10^6$. Thus $$Q(30) = 2(130) - \\frac{1.5 \\times 10^6}{130^2} = 260 - 88.7574 = 171.24\\text{ lbs}$$ (Correct answer: Choice D.)",
      "calculatorTip": "Always check whether volume is changing! Here $V(t) = 100 + (3 - 2)t = 100 + t$, giving integrating factor $(100 + t)^2$ and clean closed form $Q(t) = 2(100 + t) - \\frac{1.5 \\times 10^6}{(100 + t)^2}$.",
      "trap": "Choice A severely underestimates the salt accumulation (even neglecting dilution change would keep salt rising toward $2\\text{ lb/gal}$). Choice B is far too low (would correspond to less than $0.81\\text{ lb/gal}$ after $30\\text{ min}$ of $2\\text{ lb/gal}$ inflow). Choice C understates the exact integrating-factor result $260 - 88.76 = 171.24\\text{ lbs}$ by nearly $28\\text{ lbs}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-131",
      "number": 131,
      "subtopic": "Logistic Growth ODE",
      "category": "Computation",
      "twistType": "Jointly Proportional Logistic Epidemic",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q24)",
      "prompt": "An epidemic spreads at a rate jointly proportional to the number of infected people and the number of uninfected people. In an isolated town of $5{,}000$ inhabitants, $160$ people have the disease at the beginning of the week ($t = 0$) and $1{,}200$ have it at the end of the week ($t = 7\\text{ days}$). Approximately how many days does it take for $80\\%$ of the population to become infected?",
      "choices": [
        "$15\\text{ days}$",
        "$20\\text{ days}$",
        "$23\\text{ days}$",
        "$18\\text{ days}$"
      ],
      "answerIndex": 0,
      "solution": "The logistic ODE is $\\frac{dy}{dt} = ky(P - y)$ with carrying capacity $P = 5{,}000$. Separating variables via partial fractions gives the linear log-odds relationship: $$\\ln\\!\\left(\\frac{y}{P - y}\\right) = Pkt + C$$ Evaluate the log-odds $L(y) = \\ln\\!\\left(\\frac{y}{5{,}000 - y}\\right)$ at the three checkpoints ($80\\%$ of $5{,}000$ is $4{,}000$): $$L_0 = \\ln\\!\\left(\\frac{160}{4{,}840}\\right) = -3.40950, \\quad L_7 = \\ln\\!\\left(\\frac{1{,}200}{3{,}800}\\right) = -1.15268, \\quad L_{\\text{target}} = \\ln\\!\\left(\\frac{4{,}000}{1{,}000}\\right) = +1.38629$$ Since $L(t)$ grows linearly with time: $$t = 7 \\cdot \\frac{L_{\\text{target}} - L_0}{L_7 - L_0} = 7 \\cdot \\frac{1.38629 - (-3.40950)}{-1.15268 - (-3.40950)} = 7 \\cdot \\frac{4.79579}{2.25682} \\approx 14.88\\text{ days} \\approx 15\\text{ days}$$ (Correct answer: Choice A.)",
      "calculatorTip": "Logistic shortcut! Because $\\ln\\!\\left(\\frac{y}{P - y}\\right)$ is linear in $t$, use `STAT -> Linear Reg` with $(0, \\ln(160/4840))$ and $(7, \\ln(1200/3800))$, then predict $x$ at $\\ln(4) \\implies 14.88\\text{ days}$!",
      "trap": "Choice B overestimates by more than $5\\text{ days}$. Choice C overestimates by more than $8\\text{ days}$. Choice D overestimates the exact logistic time ($14.88\\text{ days}$) by more than $3\\text{ days}$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Differential Equations"
      ]
    },
    {
      "id": "gfma1-132",
      "number": 132,
      "subtopic": "Infinite Geometric Series",
      "category": "Computation",
      "twistType": "Nested Midpoint Squares Perimeter Sum",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q25)",
      "prompt": "Start with a square of side length $8\\text{ cm}$. A second square is formed by connecting the midpoints of the sides of the first square, a third by connecting the midpoints of the second square, and this process continues indefinitely. Find the sum of the **perimeters** of all the squares (in $\\text{cm}$).",
      "choices": [
        "$105.92$",
        "$1.09$",
        "$109.25$",
        "$102.95$"
      ],
      "answerIndex": 2,
      "solution": "The first square has side $s_1 = 8\\text{ cm}$ and perimeter $P_1 = 4(8) = 32\\text{ cm}$. Connecting midpoints cuts each corner into an isosceles right triangle with legs $\\frac{s_1}{2}$, so the next side is $s_2 = \\sqrt{(s_1/2)^2 + (s_1/2)^2} = \\frac{s_1}{\\sqrt{2}}$. Thus the perimeters form an infinite geometric series with common ratio $r = \\frac{1}{\\sqrt{2}} < 1$: $$S = \\frac{P_1}{1 - r} = \\frac{32}{1 - \\frac{1}{\\sqrt{2}}} = 32(2 + \\sqrt{2}) \\approx 32(3.41421) \\approx 109.25\\text{ cm}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Careful: for nested midpoint squares, **area** ratio is $r_A = \\frac{1}{2}$ (sum $= 2A_1$), while **perimeter** ratio is $r_P = \\frac{1}{\\sqrt{2}}$ (sum $= P_1(2 + \\sqrt{2})$)!",
      "trap": "Choice A scrambles the digits of $109.25$ into $105.92$. Choice B shifts the decimal point two places left from $109.25$ (smaller than even the first square's perimeter $32\\text{ cm}$!). Choice D scrambles the digits of $109.25$ into $102.95$.",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Algebra & Trig"
      ]
    },
    {
      "id": "gfma1-133",
      "number": 133,
      "subtopic": "Maxima & Minima (Optimization)",
      "category": "Computation",
      "twistType": "Regiomontanus Optimal Viewing Distance",
      "sourceTag": "G-Forms · GF-MATH-06 (GF-MATH-06-Q27)",
      "prompt": "A statue $3\\text{ m}$ high stands on a pedestal $4\\text{ m}$ high. If an observer's eye level is $1.5\\text{ m}$ above the ground, how far horizontally from the base should the observer stand so that the viewing angle subtended by the statue is a maximum (in meters)?",
      "choices": [
        "$3.51$",
        "$3.41$",
        "$3.71$",
        "$4.41$"
      ],
      "answerIndex": 2,
      "solution": "Measure heights relative to the observer's eye level ($1.5\\text{ m}$ above ground): the bottom of the statue is at $h_1 = 4 - 1.5 = 2.5\\text{ m}$ above eye level, and the top of the statue is at $h_2 = (4 + 3) - 1.5 = 5.5\\text{ m}$ above eye level. The subtended viewing angle at horizontal distance $x$ is $\\theta(x) = \\arctan(h_2/x) - \\arctan(h_1/x)$. Setting $\\theta'(x) = 0$: $$\\frac{-h_2}{x^2 + h_2^2} - \\frac{-h_1}{x^2 + h_1^2} = 0 \\implies (h_2 - h_1)(x^2 - h_1 h_2) = 0 \\implies x = \\sqrt{h_1 h_2}$$ Substituting $h_1 = 2.5\\text{ m}$ and $h_2 = 5.5\\text{ m}$: $$x = \\sqrt{2.5 \\times 5.5} = \\sqrt{13.75} \\approx 3.708\\text{ m} \\approx 3.71\\text{ m}$$ (Correct answer: Choice C.)",
      "calculatorTip": "Memorize Regiomontanus's geometric-mean shortcut: $x_{\\text{opt}} = \\sqrt{h_1 h_2}$ (always subtract eye height from both heights first!).",
      "trap": "Choice A understates $\\sqrt{13.75} \\approx 3.71\\text{ m}$ by $0.20\\text{ m}$. Choice B understates $\\sqrt{13.75} \\approx 3.71\\text{ m}$ by $0.30\\text{ m}$. Choice D overstates $\\sqrt{13.75} \\approx 3.71\\text{ m}$ (forgetting to subtract eye level $1.5\\text{ m}$ would give $\\sqrt{4 \\times 7} = 5.29\\text{ m}$).",
      "path": [
        "Mathematics",
        "G-Forms Past Boards & Terms",
        "Past Boards: Calculus"
      ]
    }
  ]
});
