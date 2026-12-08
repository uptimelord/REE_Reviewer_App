window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "top1_math08_10_de_adv_disc",
  "title": "Math 08–10: Differential Equations, Advanced & Discrete Math",
  "shortTitle": "Math 08–10: DE, Adv & Discrete",
  "subject": "Mathematics",
  "weekTag": "Top-1 Core Mastery",
  "recommendedMinutes": 55,
  "description": "30 Python-verified REE board-exam drills covering First/Higher-Order Differential Equations & Physical Applications (10), Advanced Engineering Math including Complex Analysis, Laplace, Fourier, PDEs, Bessel/Legendre & Matrices (12), and Discrete Mathematics (8).",
  "codes": {
    "Differential Equations, Advanced & Discrete Math": "Math 08–10"
  },
  "questions": [
    {
      "id": "m810-01",
      "number": 1,
      "subtopic": "DE Basics: Order & Degree",
      "category": "Concept/Twist",
      "twistType": "Hidden-Radical Degree Trap",
      "sourceTag": "Excel DE 1 / Board Core",
      "prompt": "Consider the ordinary differential equation $$\\left(\\frac{d^2 y}{dx^2}\\right)^3 + 4x\\left(\\frac{dy}{dx}\\right)^5 - y = \\sqrt{1 + \\frac{d^3 y}{dx^3}}$$ What are its **order** and **degree**?",
      "choices": [
        "Order $2$, Degree $5$",
        "Order $3$, Degree $2$",
        "Order $3$, Degree $1$",
        "Order $3$, Degree $6$"
      ],
      "answerIndex": 2,
      "solution": "Before reading the degree, you must clear the square root by squaring both sides: $$\\left[\\left(\\frac{d^2 y}{dx^2}\\right)^3 + 4x\\left(\\frac{dy}{dx}\\right)^5 - y\\right]^2 = 1 + \\frac{d^3 y}{dx^3}$$ The highest derivative present is $\\frac{d^3 y}{dx^3}$, so the **order is $3$**. Look ONLY at the exponent on that highest derivative $\\frac{d^3 y}{dx^3}$: after squaring, it sits cleanly to the **$1\\text{st}$ power**, so the **degree is $1$**!",
      "calculatorTip": "Two-step rule: (1) Clear all radicals/fractions on derivatives; (2) Find the highest derivative (Order), then read ONLY its own exponent (Degree).",
      "trap": "Choice B ($3, 2$) thinks squaring both sides raises $y'''$ to power $2$ (it actually cancels the $\\frac{1}{2}$ power down to $1$!); Choice D ($3, 6$) mistakenly reads the largest exponent $(y'')^6$ on a lower derivative; Choice A ignores $y'''$ inside the radical.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "DE Basics: Order & Degree"
      ]
    },
    {
      "id": "m810-02",
      "number": 2,
      "subtopic": "First-Order ODEs",
      "category": "Computation",
      "twistType": "Linear-Combo Substitution (u = ax+by+c)",
      "sourceTag": "Excel DE 1 / Board Core",
      "prompt": "Solve the initial value problem $\\dfrac{dy}{dx} = (x + y + 1)^2$ with $y(0) = -1$. What is the value of $y\\!\\left(\\dfrac{\\pi}{4}\\right)$?",
      "choices": [
        "$-0.7854$",
        "$0.0000$",
        "$0.2146$",
        "$1.7854$"
      ],
      "answerIndex": 0,
      "solution": "Substitute $u = x + y + 1$. Differentiating with respect to $x$ gives $\\frac{du}{dx} = 1 + \\frac{dy}{dx} = 1 + u^2$. Separate variables and integrate: $$\\frac{du}{1 + u^2} = dx \\implies \\tan^{-1}(u) = x + C$$ At $x = 0, y = -1$, we have $u(0) = 0 + (-1) + 1 = 0$, so $C = \\tan^{-1}(0) = 0$. Therefore $x + y + 1 = \\tan x \\implies y(x) = \\tan x - x - 1$. Evaluating at $x = \\frac{\\pi}{4}$: $$y\\!\\left(\\frac{\\pi}{4}\\right) = 1 - \\frac{\\pi}{4} - 1 = -\\frac{\\pi}{4} \\approx -0.7854$$",
      "calculatorTip": "Set calculator to **RAD** mode, then compute `tan(π/4) - π/4 - 1 = -0.7854`.",
      "trap": "Choice C ($0.2146 = 1 - \\pi/4$) forgets to subtract the $+1$ when solving $x + y + 1 = \\tan x$ for $y$; Choice D adds $\\pi/4$ instead of subtracting.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "First-Order ODEs"
      ]
    },
    {
      "id": "m810-03",
      "number": 3,
      "subtopic": "First-Order ODEs",
      "category": "Computation",
      "twistType": "Exactness Parameter Reverse-Solve",
      "sourceTag": "Excel DE 1 Notes",
      "prompt": "For what constant $k$ is the differential equation $(3x^2 y + k y^3)\\,dx + (x^3 + 6x y^2 - 2y)\\,dy = 0$ **exact**, and what is its general solution?",
      "choices": [
        "$k = 6$; $\\;x^3 y + 6x y^3 - y^2 = C$",
        "$k = 2$; $\\;x^3 y + 2x y^3 - y^2 = C$",
        "$k = 2$; $\\;x^3 y + 6x y^3 - y^2 = C$",
        "$k = 3$; $\\;x^3 y + 3x y^3 - 2y^2 = C$"
      ],
      "answerIndex": 1,
      "solution": "Set $M = 3x^2 y + k y^3$ and $N = x^3 + 6x y^2 - 2y$. For exactness, we need $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$: $$3x^2 + 3k y^2 = 3x^2 + 6y^2 \\implies 3k = 6 \\implies k = 2$$ Now integrate $M$ with respect to $x$ (holding $y$ fixed): $F(x,y) = x^3 y + 2x y^3 + g(y)$. Differentiating w.r.t. $y$ gives $F_y = x^3 + 6xy^2 + g'(y) = N$, so $g'(y) = -2y \\implies g(y) = -y^2$. Thus $x^3 y + 2xy^3 - y^2 = C$.",
      "calculatorTip": "Quick check: differentiate your chosen $F(x,y)$ w.r.t. $x$ and $y$—you must recover BOTH $M$ and $N$ identically!",
      "trap": "Choice A ($k = 6$) forgets the exponent `3` brought down when differentiating $k y^3$; Choice C finds $k = 2$ properly but accidentally copies the coefficient `6` from $N$ into $F(x,y)$ instead of integrating $6y^2$ to $2y^3$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "First-Order ODEs"
      ]
    },
    {
      "id": "m810-04",
      "number": 4,
      "subtopic": "First-Order ODEs",
      "category": "Computation",
      "twistType": "Linear Integrating Factor + Constant Division Trap",
      "sourceTag": "Excel DE 1 Questions",
      "prompt": "Solve the first-order linear ODE $x\\dfrac{dy}{dx} + 2y = 4x^2$ ($x > 0$) subject to $y(1) = 3$. What is the exact value of $y(2)$?",
      "choices": [
        "$3.50$",
        "$4.00$",
        "$6.00$",
        "$4.50$"
      ],
      "answerIndex": 3,
      "solution": "First divide through by $x$ to reach standard linear form: $$\\frac{dy}{dx} + \\frac{2}{x}\\,y = 4x$$ The integrating factor (Euler's multiplier) is $\\mu(x) = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = x^2$. Multiply the standard form by $x^2$: $$\\frac{d}{dx}(x^2 y) = 4x^3 \\implies x^2 y = x^4 + C \\implies y(x) = x^2 + \\frac{C}{x^2}$$ Applying $y(1) = 3$ gives $1 + C = 3 \\implies C = 2$. At $x = 2$: $y(2) = 2^2 + \\frac{2}{2^2} = 4 + 0.50 = 4.50$.",
      "calculatorTip": "Always check the leading term on $y'$ first! Here $x y' + 2y$ divided by $x$ gives $P(x) = 2/x \\implies \\mu = x^2$.",
      "trap": "Choice C ($6.00$) forgets to divide the integration constant $C = 2$ by $\\mu(x) = x^2$ (writing $y = x^2 + 2$ instead of $x^2 + 2/x^2$); Choice B ($4.00$) drops $C$ altogether!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "First-Order ODEs"
      ]
    },
    {
      "id": "m810-05",
      "number": 5,
      "subtopic": "First-Order ODEs",
      "category": "Computation",
      "twistType": "Bernoulli Linearization (n = 2)",
      "sourceTag": "Excel DE 1 Notes",
      "prompt": "A nonlinear first-order Bernoulli ODE is given by $\\dfrac{dy}{dx} + \\dfrac{1}{x}y = x^2 y^2$ ($x > 0$) with $y(1) = \\dfrac{1}{2}$. Using the Bernoulli substitution $v = y^{1-n}$, what is the exact value of $y(2)$?",
      "choices": [
        "$\\dfrac{1}{2}$",
        "$\\dfrac{2}{3}$",
        "$1$",
        "$2$"
      ],
      "answerIndex": 2,
      "solution": "Here $n = 2$, so set $v = y^{1-2} = y^{-1}$. Multiplying the standard Bernoulli formula by $(1 - n) = -1$ produces the linear ODE: $$\\frac{dv}{dx} - \\frac{1}{x}\\,v = -x^2$$ Its integrating factor is $\\mu(x) = e^{-\\ln x} = \\frac{1}{x}$, so $\\frac{d}{dx}\\!\\left(\\frac{v}{x}\\right) = -x \\implies \\frac{v}{x} = -\\frac{x^2}{2} + C \\implies v = Cx - \\frac{x^3}{2}$. Since $y(1) = \\frac{1}{2}$, we have $v(1) = 2 = C - \\frac{1}{2} \\implies C = \\frac{5}{2}$. At $x = 2$: $v(2) = \\frac{5}{2}(2) - \\frac{8}{2} = 5 - 4 = 1$, so $y(2) = \\frac{1}{v(2)} = 1$.",
      "calculatorTip": "Bernoulli shortcut: $y' + Py = Qy^n \\xrightarrow{v=y^{1-n}} v' + (1-n)Pv = (1-n)Q$. Don't forget to invert back $y = 1/v$ at the end!",
      "trap": "Forgetting the negative factor $(1 - n) = -1$ on BOTH $P(x)$ and $Q(x)$ flips the integrating factor from $1/x$ to $x$ and ruins the answer.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "First-Order ODEs"
      ]
    },
    {
      "id": "m810-06",
      "number": 6,
      "subtopic": "DE Physical Applications",
      "category": "EE Application",
      "twistType": "Ambient-Temp Subtraction & Total-Time Trap",
      "sourceTag": "Excel DE 2 Questions",
      "prompt": "Hot transformer insulating oil at $105^\\circ\\text{C}$ is placed in a test bay held at a constant ambient temperature $T_m = 25^\\circ\\text{C}$. After $12\\text{ minutes}$, the oil has cooled to $65^\\circ\\text{C}$. By Newton's Law of Cooling, how many **total minutes** from the start will it take to cool from $105^\\circ\\text{C}$ down to $35^\\circ\\text{C}$?",
      "choices": [
        "$21.0\\text{ min}$",
        "$24.0\\text{ min}$",
        "$27.5\\text{ min}$",
        "$36.0\\text{ min}$"
      ],
      "answerIndex": 3,
      "solution": "Always work with the **excess temperature** $\\Delta T = T - T_m$ above ambient $25^\\circ\\text{C}$: $$\\Delta T(0) = 105 - 25 = 80^\\circ\\text{C}, \\quad \\Delta T(12) = 65 - 25 = 40^\\circ\\text{C}$$ Notice the excess temperature cuts exactly in **half** every $12\\text{ minutes}$ ($k = \\frac{\\ln(40/80)}{12} = -\\frac{\\ln 2}{12}$). At $T = 35^\\circ\\text{C}$, the target excess is $\\Delta T = 35 - 25 = 10^\\circ\\text{C} = 80 \\times \\left(\\frac{1}{2}\\right)^3$, which takes $3$ halving intervals: $$t = 3 \\times 12 = 36.0\\text{ min}$$",
      "calculatorTip": "Formula check: `t = 12 × ln((35-25)/(105-25)) ÷ ln((65-25)/(105-25)) = 12 × ln(1/8) ÷ ln(1/2) = 36`.",
      "trap": "Choice A ($21.0\\text{ min}$) assumes a constant linear cooling rate; Choice B ($24.0\\text{ min}$) gives only the **additional** time after minute $12$ instead of total time; Choice C ($27.5\\text{ min}$) takes logs of raw temperatures ($35/105$ and $65/105$) without subtracting $T_m = 25^\\circ\\text{C}$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "DE Physical Applications"
      ]
    },
    {
      "id": "m810-07",
      "number": 7,
      "subtopic": "DE Physical Applications",
      "category": "Computation",
      "twistType": "Decayed vs. Remaining Fraction Trap",
      "sourceTag": "Excel DE 2 Questions",
      "prompt": "A radioactive isotope decays at a rate proportional to the amount present and has a half-life of $1{,}600\\text{ years}$. How long will it take for **one-quarter ($25\\%$)** of a given sample to **decay**?",
      "choices": [
        "$400.0\\text{ years}$",
        "$664.1\\text{ years}$",
        "$800.0\\text{ years}$",
        "$3{,}200.0\\text{ years}$"
      ],
      "answerIndex": 1,
      "solution": "If one-quarter ($25\\%$) **decays**, then three-quarters (**$75\\% = 0.75$**) **remains**! Using the direct half-life decay formula $N(t) = N_0\\,(0.5)^{t/t_{1/2}}$: $$0.75 = (0.5)^{t/1600} \\implies t = 1{,}600 \\cdot \\frac{\\ln(0.75)}{\\ln(0.5)} \\approx 664.06\\text{ years} \\approx 664.1\\text{ years}$$",
      "calculatorTip": "One-line calculator entry: `1600 × ln(0.75) ÷ ln(0.5) = 664.06` (no need to round intermediate $k$!).",
      "trap": "Choice D ($3{,}200\\text{ yr}$) is the #1 trap—plugging $0.25$ into $N/N_0$ solves for when $75\\%$ has decayed ($25\\%$ left) instead of $25\\%$ decayed! Choices A ($400$) and C ($800$) mistakenly assume linear decay.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "DE Physical Applications"
      ]
    },
    {
      "id": "m810-08",
      "number": 8,
      "subtopic": "DE Physical Applications",
      "category": "Computation",
      "twistType": "Mixing Tank Steady-State vs. Transient Trap",
      "sourceTag": "Excel DE 2 Questions",
      "prompt": "A $200\\text{ L}$ industrial tank initially holds $60\\text{ kg}$ of dissolved salt. Brine containing $0.10\\text{ kg/L}$ of salt enters at $5\\text{ L/min}$, and the well-stirred mixture leaves at the exact same rate of $5\\text{ L/min}$. How much salt is inside the tank after $40\\text{ minutes}$?",
      "choices": [
        "$34.72\\text{ kg}$",
        "$20.00\\text{ kg}$",
        "$22.07\\text{ kg}$",
        "$45.28\\text{ kg}$"
      ],
      "answerIndex": 0,
      "solution": "Because $r_{\\text{in}} = r_{\\text{out}} = 5\\text{ L/min}$, the liquid volume stays constant at $V = 200\\text{ L}$. Apply $\\frac{dQ}{dt} = \\text{Rate In} - \\text{Rate Out}$: $$\\frac{dQ}{dt} = (5)(0.10) - 5\\left(\\frac{Q}{200}\\right) = 0.50 - \\frac{Q}{40} \\implies \\frac{dQ}{dt} + \\frac{1}{40}Q = 0.50$$ With steady-state salt $Q_\\infty = 200(0.10) = 20\\text{ kg}$ and time constant $\\tau = 40\\text{ min}$: $$Q(t) = 20 + (60 - 20)e^{-t/40} = 20 + 40e^{-t/40}$$ At $t = 40\\text{ min}$: $Q(40) = 20 + 40e^{-1} \\approx 20 + 14.72 = 34.72\\text{ kg}$.",
      "calculatorTip": "Constant-volume shortcut: `Q(t) = V·c_in + (Q0 - V·c_in)·e^(-(r/V)t)`. Type `20 + 40 × e^(-1) = 34.715`.",
      "trap": "Choice C ($22.07\\text{ kg} = 60e^{-1}$) ignores the incoming salt (treating inflow as pure water); Choice D ($45.28\\text{ kg}$) uses $(1 - e^{-1})$ instead of $e^{-1}$; Choice B ($20.00\\text{ kg}$) is only the final $t \\to \\infty$ equilibrium.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "DE Physical Applications"
      ]
    },
    {
      "id": "m810-09",
      "number": 9,
      "subtopic": "Higher-Order Linear ODEs",
      "category": "Computation",
      "twistType": "Complex-Root IVP Derivative Trap",
      "sourceTag": "Excel DE 1 / Board Core",
      "prompt": "Solve the second-order initial value problem $y'' + 4y' + 13y = 0$ with $y(0) = 2$ and $y'(0) = 5$. What is the exact solution $y(t)$?",
      "choices": [
        "$y(t) = e^{2t}(2\\cos 3t + 3\\sin 3t)$",
        "$y(t) = e^{-2t}\\!\\left(2\\cos 3t + \\dfrac{5}{3}\\sin 3t\\right)$",
        "$y(t) = e^{-2t}(2\\cos 3t + 3\\sin 3t)$",
        "$y(t) = e^{-2t}(2\\cos 9t + 3\\sin 9t)$"
      ],
      "answerIndex": 2,
      "solution": "The characteristic equation is $r^2 + 4r + 13 = 0 \\implies (r + 2)^2 + 9 = 0 \\implies r = -2 \\pm 3j$. Thus the general solution is: $$y(t) = e^{-2t}(C_1\\cos 3t + C_2\\sin 3t)$$ At $t = 0$: $y(0) = C_1 = 2$. Differentiating with the product rule gives $y'(0) = -2C_1 + 3C_2$: $$-2(2) + 3C_2 = 5 \\implies 3C_2 = 9 \\implies C_2 = 3$$ Hence $y(t) = e^{-2t}(2\\cos 3t + 3\\sin 3t)$.",
      "calculatorTip": "Fast check at $t=0$: for $e^{\\alpha t}(C_1\\cos\\beta t + C_2\\sin\\beta t)$, remember **$y(0) = C_1$** and **$y'(0) = \\alpha C_1 + \\beta C_2$**!",
      "trap": "Choice B ($C_2 = 5/3$) forgets the product-rule term $\\alpha C_1 = -4$ in $y'(0) = \\alpha C_1 + \\beta C_2$; Choice A flips the sign on $\\alpha = -2$; Choice D forgets to take $\\sqrt{9} = 3$ for $\\beta$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Higher-Order Linear ODEs"
      ]
    },
    {
      "id": "m810-10",
      "number": 10,
      "subtopic": "Higher-Order Linear ODEs",
      "category": "EE Application",
      "twistType": "Repeated-Root RLC Critical Damping",
      "sourceTag": "Board Core / RLC ODE",
      "prompt": "A series RLC circuit satisfies $L\\dfrac{d^2 q}{dt^2} + R\\dfrac{dq}{dt} + \\dfrac{1}{C}q = E(t)$ with $L = 1\\text{ H}$, $R = 4\\,\\Omega$, and $C = 0.25\\text{ F}$. Which damping regime describes its natural response, and what is the correct complementary function $q_c(t)$?",
      "choices": [
        "Critically damped; $\\;q_c(t) = C_1 e^{-2t} + C_2 e^{2t}$",
        "Critically damped; $\\;q_c(t) = (C_1 + C_2 t)e^{-2t}$",
        "Overdamped; $\\;q_c(t) = C_1 e^{-t} + C_2 e^{-4t}$",
        "Underdamped; $\\;q_c(t) = e^{-2t}(C_1\\cos 2t + C_2\\sin 2t)$"
      ],
      "answerIndex": 1,
      "solution": "Substitute $L = 1$, $R = 4$, and $\\frac{1}{C} = \\frac{1}{0.25} = 4$ into the homogeneous ODE $q'' + 4q' + 4q = 0$. The characteristic equation is: $$r^2 + 4r + 4 = (r + 2)^2 = 0 \\implies r_1 = r_2 = -2$$ Equal real roots mean the circuit is **critically damped** (also verified by $R = 2\\sqrt{L/C} = 2\\sqrt{1/0.25} = 4\\,\\Omega$). For a repeated root $r = -2$, multiply the second independent term by $t$: $q_c(t) = (C_1 + C_2 t)e^{-2t}$.",
      "calculatorTip": "Check discriminant $b^2 - 4ac = R^2 - 4L/C = 16 - 16 = 0 \\implies$ **Critically damped** (repeated root $r = -R/(2L) = -2$).",
      "trap": "Choice A drops the required $t$ factor and introduces an unstable growing $+2t$ term; Choice D plugs $C = 0.25$ directly instead of $1/C = 4$ or misreads the zero discriminant!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Higher-Order Linear ODEs"
      ]
    },
    {
      "id": "m810-11",
      "number": 11,
      "subtopic": "Complex Numbers",
      "category": "Computation",
      "twistType": "Conjugate & De Moivre Double Check",
      "sourceTag": "Excel Adv Math 1",
      "prompt": "What is the **multiplicative inverse** $z^{-1}$ of $z = 3 - 4j$, and what is the exact value of $(1 - j)^8$ using De Moivre's Theorem?",
      "choices": [
        "$z^{-1} = 0.12 - 0.16j$; $\\;(1 - j)^8 = 16$",
        "$z^{-1} = 0.60 + 0.80j$; $\\;(1 - j)^8 = 16j$",
        "$z^{-1} = 0.12 + 0.16j$; $\\;(1 - j)^8 = -16$",
        "$z^{-1} = 0.12 + 0.16j$; $\\;(1 - j)^8 = 16$"
      ],
      "answerIndex": 3,
      "solution": "Multiply top and bottom of $1/(3 - 4j)$ by the conjugate $(3 + 4j)$: $$z^{-1} = \\frac{3 + 4j}{3^2 + (-4)^2} = \\frac{3 + 4j}{25} = 0.12 + 0.16j$$ Next convert $1 - j$ to polar form: $r = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$ and $\\theta = -45^\\circ$ (Q4). By De Moivre's Theorem: $$(1 - j)^8 = (\\sqrt{2})^8\\angle(8 \\times (-45^\\circ)) = 2^4\\angle(-360^\\circ) = 16\\angle 0^\\circ = 16$$",
      "calculatorTip": "In Casio `CMPLX` mode: type `(3-4i)⁻¹ = 3/25 + 4/25i` and `((1-i)²)⁴ = (-2i)⁴ = 16`!",
      "trap": "Choice A forgets to flip the sign of $-4j$ to $+4j$ in the conjugate; Choice B divides by $|z| = 5$ instead of $|z|^2 = 25$; Choice C drops a negative sign in $(-2j)^4 = +16$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Complex Numbers"
      ]
    },
    {
      "id": "m810-12",
      "number": 12,
      "subtopic": "Complex Numbers",
      "category": "Concept/Twist",
      "twistType": "Complex Trig Unboundedness & |e^(jw)| Trap",
      "sourceTag": "Apr 2025 Board Pattern",
      "prompt": "If a complex number $z$ satisfies $\\cos z = 3$, what is the exact value of $\\cos(2z)$? Also, for $w = 4 + 2j$, what is the modulus $|e^{jw}|$?",
      "choices": [
        "$\\cos(2z) = 17$; $\\;|e^{jw}| = e^{-2} \\approx 0.1353$",
        "$\\cos(2z) = 17$; $\\;|e^{jw}| = e^{2} \\approx 7.3891$",
        "$\\cos(2z) = 17$; $\\;|e^{jw}| = e^{4} \\approx 54.598$",
        "Undefined, because $\\cos z$ can never exceed $1$."
      ],
      "answerIndex": 0,
      "solution": "In complex analysis, $\\cos z$ is **unbounded** (so $\\cos z = 3$ is completely valid!) and STILL obeys the double-angle identity: $$\\cos(2z) = 2\\cos^2 z - 1 = 2(3^2) - 1 = 18 - 1 = 17$$ For $w = 4 + 2j$, expand $jw = j(4 + 2j) = -2 + 4j$: $$|e^{jw}| = |e^{-2} \\cdot e^{j4}| = e^{-2} \\cdot 1 = e^{-2} \\approx 0.1353$$",
      "calculatorTip": "Remember $|e^{a + jb}| = e^a$ (only the **real** part of the exponent sets the magnitude, because $|e^{jb}| = 1$ always!).",
      "trap": "Choice D falls for the real-number myth that $|\\cos z| \\le 1$; Choice B forgets $j^2 = -1$ in $j(2j) = -2$; Choice C grabs the real part $4$ of $w$ before multiplying by $j$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Complex Numbers"
      ]
    },
    {
      "id": "m810-13",
      "number": 13,
      "subtopic": "Complex Analysis",
      "category": "Computation",
      "twistType": "Cauchy–Riemann Sign Trap",
      "sourceTag": "Board Core / Complex Analysis",
      "prompt": "In a 2D charge-free electrostatic field, the potential is $u(x,y) = x^3 - 3xy^2$. Using the **Cauchy–Riemann equations**, which function $v(x,y)$ (with $v(0,0) = 0$) is its **harmonic conjugate** so that $f(z) = u + jv$ is analytic everywhere?",
      "choices": [
        "$v(x,y) = y^3 - 3x^2 y$",
        "$v(x,y) = 3x^2 y - y^3$",
        "$v(x,y) = 3x^2 y + y^3$",
        "$v(x,y) = x^3 + 3xy^2$"
      ],
      "answerIndex": 1,
      "solution": "By the Cauchy–Riemann equations, $v_y = u_x$ and $v_x = -u_y$. First compute $u_x = 3x^2 - 3y^2$ and integrate w.r.t. $y$: $$v(x,y) = \\int (3x^2 - 3y^2)\\,dy = 3x^2 y - y^3 + h(x)$$ Now differentiate w.r.t. $x$ and match $-u_y = -(-6xy) = +6xy$: $$v_x = 6xy + h'(x) = 6xy \\implies h'(x) = 0 \\implies h(x) = C$$ With $v(0,0) = 0$, $C = 0$, giving $v(x,y) = 3x^2 y - y^3$ (which matches $f(z) = z^3 = (x + jy)^3$!).",
      "calculatorTip": "Instant check: plug $(x,y)=(1,1)$ into $z^3 = (1+j)^3 = -2 + 2j$. Check $u(1,1) = 1 - 3 = -2$ and $v(1,1) = 3 - 1 = +2$!",
      "trap": "Choice A ($y^3 - 3x^2 y = -v$) flips the Cauchy–Riemann sign, giving the non-analytic conjugate $\\bar{z}^3$; Choice C ($3x^2 y + y^3$) is not even harmonic ($\\nabla^2 v = 12y \\ne 0$)!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Complex Analysis"
      ]
    },
    {
      "id": "m810-14",
      "number": 14,
      "subtopic": "Laplace Transforms",
      "category": "Computation",
      "twistType": "First-Shift Sign & Numerator Shift Trap",
      "sourceTag": "Excel Adv Math 2",
      "prompt": "Using the First-Shift Theorem, what is the exact Laplace transform $\\mathcal{L}\\!\\left\\{t^2 e^{-3t} + 4e^{2t}\\cos(5t)\\right\\}$?",
      "choices": [
        "$\\dfrac{1}{(s + 3)^3} + \\dfrac{4(s - 2)}{(s - 2)^2 + 25}$",
        "$\\dfrac{2}{(s - 3)^3} + \\dfrac{4(s + 2)}{(s + 2)^2 + 25}$",
        "$\\dfrac{2}{(s + 3)^3} + \\dfrac{4(s - 2)}{(s - 2)^2 + 25}$",
        "$\\dfrac{2}{(s + 3)^3} + \\dfrac{4s}{(s - 2)^2 + 25}$"
      ],
      "answerIndex": 2,
      "solution": "Apply linearity and $\\mathcal{L}\\{e^{at}g(t)\\} = G(s - a)$ to each term: (1) $\\mathcal{L}\\{t^2\\} = \\frac{2!}{s^3} = \\frac{2}{s^3}$; multiplying by $e^{-3t}$ shifts $s \\to s + 3$, giving $\\frac{2}{(s + 3)^3}$. (2) $\\mathcal{L}\\{4\\cos 5t\\} = \\frac{4s}{s^2 + 25}$; multiplying by $e^{2t}$ shifts **every** $s$ to $(s - 2)$, giving $\\frac{4(s - 2)}{(s - 2)^2 + 25}$.",
      "calculatorTip": "Remember the opposite-sign rule: $e^{-3t} \\to (s + 3)$ and $e^{+2t} \\to (s - 2)$, and shift **BOTH** the top $s$ and bottom $s$ in $\\cos$!",
      "trap": "Choice D is the classic board trap—shifting $(s - 2)$ in the denominator while leaving a bare $s$ in the numerator! Choice A drops $2! = 2$; Choice B reverses both shift signs.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Laplace Transforms"
      ]
    },
    {
      "id": "m810-15",
      "number": 15,
      "subtopic": "Laplace Transforms",
      "category": "Computation",
      "twistType": "Partial Fractions & Exponential Sign Check",
      "sourceTag": "Excel Adv Math 2",
      "prompt": "Find the inverse Laplace transform $f(t) = \\mathcal{L}^{-1}\\!\\left\\{\\dfrac{5s + 5}{s^2 - s - 6}\\right\\}$ and its initial value $f(0^+)$.",
      "choices": [
        "$f(t) = 4e^{3t} + e^{-2t}$; $\\;f(0^+) = 5$",
        "$f(t) = 4e^{-3t} + e^{2t}$; $\\;f(0^+) = 5$",
        "$f(t) = e^{3t} + 4e^{-2t}$; $\\;f(0^+) = 5$",
        "$f(t) = 5e^{3t} + 5e^{-2t}$; $\\;f(0^+) = 10$"
      ],
      "answerIndex": 0,
      "solution": "Factor the denominator $s^2 - s - 6 = (s - 3)(s + 2)$ and expand into partial fractions: $$\\frac{5s + 5}{(s - 3)(s + 2)} = \\frac{A}{s - 3} + \\frac{B}{s + 2}$$ By the Heaviside cover-up shortcut: $A = \\frac{5(3) + 5}{3 + 2} = \\frac{20}{5} = 4$ and $B = \\frac{5(-2) + 5}{-2 - 3} = \\frac{-5}{-5} = 1$. Invert term by term: $$f(t) = 4e^{3t} + e^{-2t}$$ At $t = 0^+$, $f(0^+) = 4 + 1 = 5$ (confirmed by Initial Value Theorem $\\lim_{s\\to\\infty} sF(s) = 5$).",
      "calculatorTip": "Verify instantly at $s = 5$: $(5(5)+5)/(25-5-6) = 30/14 = 15/7$, and $4/(5-3) + 1/(5+2) = 2 + 1/7 = 15/7$!",
      "trap": "Choice B flips the pole signs (remember $\\frac{1}{s - 3} \\leftrightarrow e^{+3t}$, NOT $e^{-3t}$!); Choice C swaps $A$ and $B$; Choice D fails the Initial Value Theorem check ($10 \\ne 5$).",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Laplace Transforms"
      ]
    },
    {
      "id": "m810-16",
      "number": 16,
      "subtopic": "Laplace Transforms",
      "category": "Computation",
      "twistType": "Missing First-Derivative Initial Term Trap",
      "sourceTag": "Board Core / Laplace IVP",
      "prompt": "A linear system satisfies the IVP $y'' + 4y' + 3y = 0$ with $y(0) = 1$ and $y'(0) = 5$. Taking the Laplace transform of the entire equation yields which exact expression for $Y(s) = \\mathcal{L}\\{y(t)\\}$?",
      "choices": [
        "$Y(s) = \\dfrac{s + 5}{s^2 + 4s + 3}$",
        "$Y(s) = \\dfrac{s + 1}{s^2 + 4s + 3}$",
        "$Y(s) = \\dfrac{5s + 1}{s^2 + 4s + 3}$",
        "$Y(s) = \\dfrac{s + 9}{s^2 + 4s + 3}$"
      ],
      "answerIndex": 3,
      "solution": "Apply the Laplace derivative rules $\\mathcal{L}\\{y''\\} = s^2 Y - s y(0) - y'(0)$ and $\\mathcal{L}\\{y'\\} = sY - y(0)$: $$[s^2 Y - s(1) - 5] + 4[sY - 1] + 3Y = 0$$ Group all $Y(s)$ terms on the left and move the constant/initial terms to the right: $$(s^2 + 4s + 3)Y(s) = s + 5 + 4 = s + 9 \\implies Y(s) = \\frac{s + 9}{s^2 + 4s + 3}$$",
      "calculatorTip": "Quick formula for $y'' + by' + cy = 0$: the numerator of $Y(s)$ is ALWAYS **$s\\,y(0) + y'(0) + b\\,y(0)$**! Here $s(1) + 5 + 4(1) = s + 9$.",
      "trap": "Choice A ($s + 5$) is the #1 mistake—forgetting the $-4y(0) = -4$ term inside $4\\mathcal{L}\\{y'\\} = 4[sY - y(0)]$; Choice C swaps $y(0)$ and $y'(0)$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Laplace Transforms"
      ]
    },
    {
      "id": "m810-17",
      "number": 17,
      "subtopic": "Fourier Series & Transforms",
      "category": "EE Application",
      "twistType": "Square-Wave 4V0/pi & Half-Wave Symmetry",
      "sourceTag": "Board Core / Power Electronics",
      "prompt": "A single-phase inverter outputs a symmetric $\\pm 120\\text{ V}$ square wave with odd symmetry ($v(-t) = -v(t)$) and half-wave symmetry ($v(t + T/2) = -v(t)$). What are the peak amplitudes of its **fundamental ($n = 1$)**, **2nd harmonic ($n = 2$)**, and **3rd harmonic ($n = 3$)** sine components?",
      "choices": [
        "$120.00\\text{ V},\\; 60.00\\text{ V},\\; 40.00\\text{ V}$",
        "$152.79\\text{ V},\\; 0\\text{ V},\\; 50.93\\text{ V}$",
        "$76.39\\text{ V},\\; 0\\text{ V},\\; 25.46\\text{ V}$",
        "$152.79\\text{ V},\\; 76.39\\text{ V},\\; 50.93\\text{ V}$"
      ],
      "answerIndex": 1,
      "solution": "The Fourier series of a symmetric $\\pm V_0$ square wave is: $$v(t) = \\frac{4V_0}{\\pi}\\!\\left(\\sin\\omega_0 t + \\frac{1}{3}\\sin 3\\omega_0 t + \\frac{1}{5}\\sin 5\\omega_0 t + \\cdots\\right)$$ Because of **half-wave symmetry**, **all even harmonics are strictly zero** ($b_2 = 0\\text{ V}$). Plugging $V_0 = 120\\text{ V}$: $$b_1 = \\frac{4(120)}{\\pi} \\approx 152.79\\text{ V}, \\qquad b_3 = \\frac{4(120)}{3\\pi} \\approx 50.93\\text{ V}$$",
      "calculatorTip": "Memorize $4/\\pi \\approx 1.2732$! Type `4 × 120 ÷ π = 152.79`, then divide by `3` to get `50.93`.",
      "trap": "Choice A assumes the fundamental peak cannot exceed the square wave's height $120\\text{ V}$ (it actually overshoots by $27.3\\%$!); Choice C uses $2V_0/\\pi$ instead of $4V_0/\\pi$; Choice D includes a nonexistent 2nd harmonic!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Fourier Series & Transforms"
      ]
    },
    {
      "id": "m810-18",
      "number": 18,
      "subtopic": "Fourier Series & Transforms",
      "category": "Concept/Twist",
      "twistType": "Gaussian Self-Transform & Time–Bandwidth Tradeoff",
      "sourceTag": "Board Deep Cut / Fourier",
      "prompt": "A telecom laser transmits a smooth **Gaussian pulse** $f(t) = e^{-4t^2}$. What is its exact **Fourier Transform** $F(\\omega) = \\int_{-\\infty}^{\\infty} f(t)e^{-j\\omega t}\\,dt$, and how does compressing the pulse to be **narrower in time** affect its frequency bandwidth?",
      "choices": [
        "$F(\\omega) = \\dfrac{\\sqrt{\\pi}}{2}\\,e^{-\\omega^2/16}$; its frequency spectrum becomes **narrower**.",
        "$F(\\omega) = \\dfrac{8}{16 + \\omega^2}$; its frequency spectrum becomes **wider**.",
        "$F(\\omega) = \\dfrac{\\sqrt{\\pi}}{2}\\,e^{-\\omega^2/16}$; its frequency spectrum becomes **wider**.",
        "$F(\\omega) = \\dfrac{\\sqrt{\\pi}}{2}\\,e^{-16\\omega^2}$; its frequency spectrum becomes **wider**."
      ],
      "answerIndex": 2,
      "solution": "The Fourier transform of a Gaussian pulse $e^{-at^2}$ ($a > 0$) is **another Gaussian**: $$\\mathcal{F}\\!\\left\\{e^{-at^2}\\right\\} = \\sqrt{\\frac{\\pi}{a}}\\,e^{-\\omega^2/(4a)}$$ Substituting $a = 4$ yields $\\sqrt{\\frac{\\pi}{4}}\\,e^{-\\omega^2/16} = \\frac{\\sqrt{\\pi}}{2}\\,e^{-\\omega^2/16}$. Because $a$ sits in the **denominator** of $\\omega^2/(4a)$, making the time pulse **narrower** (increasing $a$) slows the decay in $\\omega$, making the frequency spectrum **wider**!",
      "calculatorTip": "Lock in the two golden Gaussian facts: (1) **Gaussian $\\xrightarrow{\\mathcal{F}}$ Gaussian** with $\\sqrt{\\pi/a}\\,e^{-\\omega^2/(4a)}$; (2) **Narrower in time $\\implies$ Wider in frequency**!",
      "trap": "Choice A reverses the time–bandwidth tradeoff; Choice B gives the Lorentzian transform of a sharp two-sided exponential $e^{-4|t|}$ (NOT Gaussian $e^{-4t^2}$!); Choice D puts $4a = 16$ in the numerator instead of the denominator.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Fourier Series & Transforms"
      ]
    },
    {
      "id": "m810-19",
      "number": 19,
      "subtopic": "PDEs & Special Functions",
      "category": "EE Application",
      "twistType": "PDE Classification & Coax Wave Speed vs. Z0 Trap",
      "sourceTag": "Board Core / PDEs & Lines",
      "prompt": "Voltage signals on a lossless coaxial cable obey the 1D wave (telegrapher's) PDE $\\dfrac{\\partial^2 v}{\\partial x^2} = LC\\dfrac{\\partial^2 v}{\\partial t^2}$ with $L = 0.40\\,\\mu\\text{H/m}$ and $C = 62.5\\text{ pF/m}$. How is this PDE classified, and what is the wave propagation speed $v$?",
      "choices": [
        "Parabolic PDE; $\\;v = 2.0 \\times 10^8\\text{ m/s}$",
        "Hyperbolic PDE; $\\;v = 80.0\\text{ m/s}$",
        "Elliptic PDE; $\\;v = 5.0 \\times 10^{-9}\\text{ m/s}$",
        "Hyperbolic PDE; $\\;v = 2.0 \\times 10^8\\text{ m/s}$"
      ],
      "answerIndex": 3,
      "solution": "Rewrite as $v_{xx} - LC\\,v_{tt} = 0$: here $A = 1, B = 0, C_{\\text{pde}} = -LC$, so discriminant $B^2 - 4AC_{\\text{pde}} = +4LC > 0 \\implies$ **Hyperbolic PDE** (true for all wave equations!). Matching $v_{tt} = c^2 v_{xx}$ gives wave speed: $$v = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{(0.40\\times 10^{-6})(62.5\\times 10^{-12})}} = \\frac{1}{\\sqrt{25\\times 10^{-18}}} = 2.0 \\times 10^8\\text{ m/s}$$",
      "calculatorTip": "Watch units: $\\mu\\text{H} = 10^{-6}$, $\\text{pF} = 10^{-12}$. Type `1 ÷ √(0.4E-6 × 62.5E-12) = 2×10⁸ m/s`.",
      "trap": "Choice B ($80.0$) computes $\\sqrt{L/C} = 80\\,\\Omega$, which is the cable's **characteristic impedance $Z_0$**—NOT wave speed! Choice A confuses the Wave equation (Hyperbolic) with the Heat equation (Parabolic); Choice C forgets the reciprocal $1/\\sqrt{LC}$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "PDEs & Special Functions"
      ]
    },
    {
      "id": "m810-20",
      "number": 20,
      "subtopic": "PDEs & Special Functions",
      "category": "Concept/Twist",
      "twistType": "Legendre Ordinary Point & Bessel Roots Deep Cut",
      "sourceTag": "Board Deep Cut / Special Functions",
      "prompt": "Compare **Legendre's ODE** $(1 - x^2)y'' - 2xy' + n(n+1)y = 0$ and **Bessel's ODE** $x^2 y'' + xy' + (x^2 - n^2)y = 0$ (integer order $n \\ge 0$). Which statement is mathematically **TRUE**?",
      "choices": [
        "In Legendre's ODE, $x = 0$ is an **ordinary point** (while $x = \\pm 1$ are regular singular points), and Bessel's $J_n(x) = 0$ has **infinitely many strictly real roots**.",
        "In Legendre's ODE, $x = 0$ is a regular singular point, and Bessel's $J_n(x) = 0$ has at most $n$ real roots.",
        "In Legendre's ODE, $x = \\pm 1$ are ordinary points, and Bessel's $J_n(x) = 0$ has infinitely many purely imaginary roots.",
        "$x = 0$ is an ordinary point of BOTH Legendre's ODE and Bessel's ODE."
      ],
      "answerIndex": 0,
      "solution": "Divide Legendre's ODE by $(1 - x^2)$: the denominators vanish ONLY at $x = \\pm 1$ (**regular singular points**). At $x = 0$, $1 - 0^2 = 1 \\ne 0$, so **$x = 0$ is an ordinary point**! (By contrast, dividing Bessel's ODE by $x^2$ makes $x = 0$ a regular singular point.) Meanwhile, $J_n(x)$ behaves like a decaying cosine wave oscillating across zero forever, so **$J_n(x) = 0$ has infinitely many strictly real roots** (fixing the infinite ladder of circular waveguide modes!).",
      "calculatorTip": "Two-line deep-cut lock: **Legendre $\\to x=0$ ordinary, $x=\\pm 1$ regular singular**; **Bessel $\\to x=0$ regular singular, $J_n(x)=0$ has $\\infty$ strictly real roots**.",
      "trap": "Choice B confuses Bessel's $x=0$ singularity with Legendre and wrongly treats $J_n(x)$ like a degree-$n$ polynomial; Choice D forgets that $x^2$ in front of $y''$ makes $x = 0$ singular in Bessel's ODE!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "PDEs & Special Functions"
      ]
    },
    {
      "id": "m810-21",
      "number": 21,
      "subtopic": "Matrices & Eigenvalues",
      "category": "Computation",
      "twistType": "Determinant Scalar-Power k^n Trap",
      "sourceTag": "Excel Adv Math 1",
      "prompt": "Let $A$ and $B$ be invertible **$3 \\times 3$** matrices with $\\det(A) = 4$ and $\\det(B) = -5$. What is the exact value of $\\det\\!\\left(2 A B^{-1}\\right)$?",
      "choices": [
        "$-1.60$",
        "$-6.40$",
        "$-40.0$",
        "$-160.0$"
      ],
      "answerIndex": 1,
      "solution": "Use the three core determinant rules for an $n \\times n$ matrix (here $n = 3$): $\\det(kM) = k^n\\det(M)$, $\\det(PQ) = \\det(P)\\det(Q)$, and $\\det(B^{-1}) = 1/\\det(B)$: $$\\det\\!\\left(2 A B^{-1}\\right) = 2^3 \\cdot \\det(A) \\cdot \\frac{1}{\\det(B)} = 8 \\cdot 4 \\cdot \\left(-\\frac{1}{5}\\right) = -\\frac{32}{5} = -6.40$$",
      "calculatorTip": "Factoring scalar $k$ out of an $n \\times n$ determinant pulls out $k$ from **every single row** $\\implies k^n$! Here $2^3 \\times 4 \\div (-5) = -6.40$.",
      "trap": "Choice A ($-1.60$) pulls out $2^1$ instead of $2^3 = 8$; Choice D ($-160.0$) multiplies by $\\det(B) = -5$ instead of dividing by it; Choice C makes both errors!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Matrices & Eigenvalues"
      ]
    },
    {
      "id": "m810-22",
      "number": 22,
      "subtopic": "Matrices & Eigenvalues",
      "category": "Computation",
      "twistType": "Trace-Determinant Sign & Non-Triangular Diagonal Trap",
      "sourceTag": "Excel Adv Math 1",
      "prompt": "What are the exact **eigenvalues** $\\lambda_1, \\lambda_2$ of the $2 \\times 2$ state matrix $A = \\begin{bmatrix} 7 & -2 \\\\ 4 & 1 \\end{bmatrix}$?",
      "choices": [
        "$\\lambda = 7,\\; 1$",
        "$\\lambda = -5,\\; -3$",
        "$\\lambda = 5,\\; 3$",
        "$\\lambda = 9,\\; -1$"
      ],
      "answerIndex": 2,
      "solution": "Compute the trace and determinant: $$\\text{tr}(A) = 7 + 1 = 8, \\qquad \\det(A) = (7)(1) - (-2)(4) = 7 + 8 = 15$$ Form the $2 \\times 2$ characteristic equation $\\lambda^2 - \\text{tr}(A)\\,\\lambda + \\det(A) = 0$: $$\\lambda^2 - 8\\lambda + 15 = (\\lambda - 5)(\\lambda - 3) = 0 \\implies \\lambda = 5,\\; 3$$ Quick check: $5 + 3 = 8 = \\text{tr}(A)$ and $5 \\times 3 = 15 = \\det(A)$!",
      "calculatorTip": "Test multiple-choice answers in 3 seconds: add them (must equal trace `8`) and multiply them (must equal det `15`)!",
      "trap": "Choice A ($7, 1$) grabs the raw diagonal entries (valid ONLY for triangular/diagonal matrices!); Choice B ($-5, -3$) misses the minus sign in $-\\text{tr}(A)\\lambda$; Choice D ($9, -1$) computes $\\det(A) = 7 - 8 = -1$ by dropping the double negative!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Matrices & Eigenvalues"
      ]
    },
    {
      "id": "m810-23",
      "number": 23,
      "subtopic": "Propositional Logic",
      "category": "Concept/Twist",
      "twistType": "Contrapositive vs. Converse & Implication Negation Trap",
      "sourceTag": "Excel Discrete Math 03",
      "prompt": "A protection relay logic spec states ($p \\to q$): **\"If bus voltage drops below $90\\%$ ($p$), then the undervoltage relay trips ($q$).\"** Which statement is **logically equivalent** to $p \\to q$, and what is its **negation** $\\neg(p \\to q)$?",
      "choices": [
        "Converse ($q \\to p$); negation is $p \\to \\neg q$.",
        "Inverse ($\\neg p \\to \\neg q$); negation is $\\neg p \\land q$.",
        "Contrapositive ($\\neg q \\to \\neg p$); negation is $\\neg p \\to \\neg q$.",
        "Contrapositive ($\\neg q \\to \\neg p$); negation is $p \\land \\neg q$."
      ],
      "answerIndex": 3,
      "solution": "An implication $p \\to q$ is ALWAYS logically equivalent to its **contrapositive** $\\neg q \\to \\neg p$ (\"If the relay did NOT trip, then bus voltage did NOT drop below $90\\%$\"). Since $p \\to q \\equiv \\neg p \\lor q$, applying De Morgan's Law gives its **negation**: $$\\neg(p \\to q) \\equiv \\neg(\\neg p \\lor q) \\equiv p \\land \\neg q$$ In plain English, the ONLY way the rule is violated is when bus voltage drops below $90\\%$ **AND** the relay fails to trip!",
      "calculatorTip": "Truth-table anchor: $p \\to q$ is False in ONLY **one** row ($p = T, q = F$), so its negation is simply that exact broken-promise row: **$p \\land \\neg q$**!",
      "trap": "Choices A and B confuse converse ($q \\to p$) or inverse ($\\neg p \\to \\neg q$) with the original statement; Choice C wrongly thinks negating an 'if-then' gives another 'if-then'!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Propositional Logic"
      ]
    },
    {
      "id": "m810-24",
      "number": 24,
      "subtopic": "Propositional Logic",
      "category": "Concept/Twist",
      "twistType": "Tautology vs. Broken De Morgan & Contradiction",
      "sourceTag": "Excel Discrete Math 03",
      "prompt": "Which compound proposition below is a **tautology** (evaluates to **True** in every single row of its truth table)?",
      "choices": [
        "$(p \\to q) \\leftrightarrow (\\neg p \\lor q)$",
        "$\\neg(p \\land q) \\leftrightarrow (\\neg p \\land \\neg q)$",
        "$(p \\to q) \\leftrightarrow (q \\to p)$",
        "$(p \\lor q) \\land (\\neg p \\land \\neg q)$"
      ],
      "answerIndex": 0,
      "solution": "Check the implication equivalence: $p \\to q$ is False ONLY when $p = T, q = F$, and $\\neg p \\lor q$ is ALSO False ONLY when $p = T, q = F$. Because both sides match on all $4$ truth-table rows, their biconditional $(p \\to q) \\leftrightarrow (\\neg p \\lor q)$ is **ALWAYS True** (a **tautology**!).",
      "calculatorTip": "Fast kill test: plug $p = T, q = F$ into every choice—Choices B, C, and D immediately fail!",
      "trap": "Choice B is a broken De Morgan law (it forgets to flip $\\land$ to $\\lor$ inside $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$!); Choice C claims an implication equals its converse; Choice D is a **contradiction** (always False)!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Propositional Logic"
      ]
    },
    {
      "id": "m810-25",
      "number": 25,
      "subtopic": "Set Theory",
      "category": "Computation",
      "twistType": "3-Set Inclusion–Exclusion & Proper Subsets Trap",
      "sourceTag": "Excel Discrete Math 01–02",
      "prompt": "Among $100$ REE reviewees, $50$ reviewed DE ($D$), $45$ reviewed Advanced Math ($A$), $40$ reviewed Discrete Math ($M$), $20$ reviewed both $D$ and $A$, $18$ reviewed both $D$ and $M$, $12$ reviewed both $A$ and $M$, and $7$ reviewed all three. How many reviewees reviewed **none** of the three, and how many **proper subsets** does a $5$-element set have?",
      "choices": [
        "$8$ reviewees; $\\;32$ proper subsets",
        "$8$ reviewees; $\\;31$ proper subsets",
        "$15$ reviewees; $\\;31$ proper subsets",
        "$22$ reviewees; $\\;31$ proper subsets"
      ],
      "answerIndex": 1,
      "solution": "Apply the 3-set Inclusion–Exclusion Principle (add singles, subtract pairs, **add back** the triple overlap): $$|D \\cup A \\cup M| = 50 + 45 + 40 - 20 - 18 - 12 + 7 = 92$$ So $100 - 92 = 8$ reviewees reviewed **none** of the three. For a $5$-element set, total subsets $= |\\mathcal{P}(S)| = 2^5 = 32$; excluding the set itself leaves $2^5 - 1 = 31$ **proper subsets**.",
      "calculatorTip": "Alternating signs in Inclusion–Exclusion: `+ singles − pairs + triple`. Type `100 - (50+45+40-20-18-12+7) = 8` and `2^5 - 1 = 31`.",
      "trap": "Choice A ($32$) gives total subsets instead of **proper** subsets ($2^n - 1$); Choice C ($15$) omits the $+7$ triple overlap; Choice D ($22$) subtracts $7$ instead of adding it back!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Set Theory"
      ]
    },
    {
      "id": "m810-26",
      "number": 26,
      "subtopic": "Relations & Functions",
      "category": "Concept/Twist",
      "twistType": "Equivalence Relation vs. Partial Order Check",
      "sourceTag": "Excel Discrete Math 03",
      "prompt": "On the set $A = \\{1, 2, 3\\}$, consider the relation $R = \\{(1,1),\\; (2,2),\\; (3,3),\\; (1,2),\\; (2,1)\\}$. How is $R$ accurately classified?",
      "choices": [
        "An **equivalence relation** (reflexive, symmetric, and transitive), but NOT a partial order.",
        "A **partial order** (reflexive, antisymmetric, and transitive), but NOT an equivalence relation.",
        "Reflexive and symmetric ONLY (it fails transitivity).",
        "Symmetric and transitive ONLY (it fails reflexivity)."
      ],
      "answerIndex": 0,
      "solution": "Check every property directly on $A = \\{1, 2, 3\\}$: (1) **Reflexive:** $(1,1), (2,2), (3,3)$ are ALL in $R$ $\\to$ YES. (2) **Symmetric:** $(1,2)$ and $(2,1)$ both appear $\\to$ YES. (3) **Antisymmetric:** BOTH $(1,2)$ and $(2,1)$ appear with $1 \\ne 2$ $\\to$ NO (so NOT a partial order!). (4) **Transitive:** $(1,2)$ followed by $(2,1)$ gives $(1,1) \\in R$, and $(2,1)$ followed by $(1,2)$ gives $(2,2) \\in R$ $\\to$ YES! Thus $R$ is an **equivalence relation** partitioning $A$ into $\\{1,2\\}$ and $\\{3\\}$.",
      "calculatorTip": "Always check the sneaky transitive loop: $(a,b)$ and $(b,a)$ require $(a,a)$ and $(b,b)$ to be in $R$—here both are present!",
      "trap": "Choice B confuses symmetric with antisymmetric (having both $(1,2)$ and $(2,1)$ immediately kills antisymmetry!); Choice C misses that $(1,1)$ and $(2,2)$ already satisfy every transitive shortcut.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Relations & Functions"
      ]
    },
    {
      "id": "m810-27",
      "number": 27,
      "subtopic": "Relations & Functions",
      "category": "Concept/Twist",
      "twistType": "Integer Codomain Surjectivity Trap",
      "sourceTag": "Excel Discrete Math 03",
      "prompt": "Consider the function $f: \\mathbb{Z} \\to \\mathbb{Z}$ (mapping the set of integers to the set of integers) defined by $f(n) = 2n + 1$. How is $f$ classified?",
      "choices": [
        "Bijective (both one-to-one and onto).",
        "Surjective (onto) ONLY, not injective.",
        "Injective (one-to-one) ONLY, not surjective.",
        "Neither injective nor surjective."
      ],
      "answerIndex": 2,
      "solution": "**Injective test:** Suppose $f(a) = f(b) \\implies 2a + 1 = 2b + 1 \\implies a = b$, so every distinct integer input gives a unique output (**injective = YES**). **Surjective test:** Does $f(n) = 2n + 1$ hit EVERY integer in the codomain $\\mathbb{Z}$? No—$2n + 1$ is ALWAYS odd! For example, no integer $n$ gives $f(n) = 4$ (that would need $n = 1.5 \\notin \\mathbb{Z}$), so **surjective = NO**. Thus $f$ is **injective ONLY**.",
      "calculatorTip": "Always check the **domain and codomain sets**! $f(x) = 2x + 1$ is bijective on $\\mathbb{R} \\to \\mathbb{R}$, but ONLY injective on $\\mathbb{Z} \\to \\mathbb{Z}$!",
      "trap": "Choice A (bijective) is the #1 exam trap—students see a straight line $2n + 1$ and forget that the domain and codomain are restricted strictly to whole integers $\\mathbb{Z}$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Relations & Functions"
      ]
    },
    {
      "id": "m810-28",
      "number": 28,
      "subtopic": "Pigeonhole Principle",
      "category": "EE Application",
      "twistType": "Worst-Case Tie Without +1 Trap",
      "sourceTag": "Board Core / Discrete Math",
      "prompt": "A parts bin holds loose fuses of **$5$ different current ratings** ($1\\text{ A}, 2\\text{ A}, 5\\text{ A}, 10\\text{ A}, 15\\text{ A}$), with at least $20$ fuses of each rating mixed together. What is the **minimum number of fuses** a technician must grab blindly in the dark to **guarantee** getting at least **$4$ fuses of the same rating**?",
      "choices": [
        "$15$ fuses",
        "$20$ fuses",
        "$21$ fuses",
        "$16$ fuses"
      ],
      "answerIndex": 3,
      "solution": "Apply the Generalized Pigeonhole Principle with $k = 5$ categories (ratings) and target $m = 4$ identical fuses. In the absolute worst-case unlucky draw, you pull $m - 1 = 3$ fuses of **each** of the $5$ ratings without hitting $4$ of any one type ($5 \\times 3 = 15$ fuses). The very next fuse **MUST** complete a set of $4$: $$N_{\\min} = k(m - 1) + 1 = 5(4 - 1) + 1 = 16\\text{ fuses}$$",
      "calculatorTip": "Worst-case formula: `N_min = k × (m - 1) + 1 = 5 × 3 + 1 = 16`. Verify: `ceil(16/5) = 4`, while `ceil(15/5) = 3`!",
      "trap": "Choice A ($15$) stops right at the worst-case tie (`3, 3, 3, 3, 3`) without adding the final guaranteed `+1`; Choices B ($20 = km$) and C ($21 = km + 1$) forget to subtract $1$ from $m$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Pigeonhole Principle"
      ]
    },
    {
      "id": "m810-29",
      "number": 29,
      "subtopic": "Graph Theory",
      "category": "Computation",
      "twistType": "Outer-Face & Euler-Circuit Parity Trap",
      "sourceTag": "Board Core / Graph Theory",
      "prompt": "A connected **planar** substation network graph has $V = 8$ vertices, and every vertex has **degree $3$**. How many **edges $E$** and **faces $F$** (including the unbounded outer region) does it have, and does it contain an **Euler circuit**?",
      "choices": [
        "$E = 12,\\; F = 5$; No Euler circuit",
        "$E = 12,\\; F = 6$; No Euler circuit",
        "$E = 12,\\; F = 6$; Yes, because $E$ is even",
        "$E = 24,\\; F = 18$; No Euler circuit"
      ],
      "answerIndex": 1,
      "solution": "By the **Handshaking Lemma**, $\\sum \\deg(v) = 2E$, so $8(3) = 24 = 2E \\implies E = 12$ edges. By **Euler's planar formula** $V - E + F = 2$: $$F = 2 - V + E = 2 - 8 + 12 = 6\\text{ faces}$$ Finally, a connected graph has an **Euler circuit** (traversing every edge once and returning to start) if and only if **EVERY vertex has even degree**. Since all $8$ vertices have **odd** degree $3$, there is **NO Euler circuit**!",
      "calculatorTip": "Check all three tools: `E = (8×3)/2 = 12`, `F = 2 - 8 + 12 = 6`, and `deg = 3 (odd) -> NO Euler circuit`.",
      "trap": "Choice A ($F = 5$) forgets the unbounded outer face counted in $V - E + F = 2$; Choice C wrongly checks whether $E$ is even instead of checking whether every **vertex degree** is even; Choice D forgets to divide the degree sum by $2$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Graph Theory"
      ]
    },
    {
      "id": "m810-30",
      "number": 30,
      "subtopic": "Recurrence Relations",
      "category": "Computation",
      "twistType": "Repeated-Root Characteristic Polynomial Trap",
      "sourceTag": "Board Core / Recurrences",
      "prompt": "A discrete-time sequence satisfies the linear homogeneous recurrence relation $a_n = 4a_{n-1} - 4a_{n-2}$ ($n \\ge 2$) with $a_0 = 1$ and $a_1 = 6$. What is the exact closed-form formula for $a_n$, and what is $a_4$?",
      "choices": [
        "$a_n = (1 + 5n)\\,2^n$; $\\;a_4 = 336$",
        "$a_n = (1 + 3n)\\,2^n$; $\\;a_4 = 208$",
        "$a_n = (1 + 2n)\\,2^n$; $\\;a_4 = 144$",
        "$a_n = 2^n + 2n$; $\\;a_4 = 24$"
      ],
      "answerIndex": 2,
      "solution": "Move all terms left to form the characteristic equation: $$r^2 - 4r + 4 = (r - 2)^2 = 0 \\implies r_1 = r_2 = 2$$ For a **repeated root** $r = 2$, the general closed form is $a_n = (A + Bn)\\,2^n$. Plugging $n = 0$ gives $A = a_0 = 1$. Plugging $n = 1$ gives $(1 + B)(2) = 6 \\implies 1 + B = 3 \\implies B = 2$. Thus: $$a_n = (1 + 2n)\\,2^n \\implies a_4 = (1 + 8)(16) = 144$$ Verify step by step: $a_2 = 4(6) - 4(1) = 20$, $a_3 = 4(20) - 4(6) = 56$, $a_4 = 4(56) - 4(20) = 144$!",
      "calculatorTip": "On any board exam, crank out $a_2 = 20, a_3 = 56, a_4 = 144$ directly from the recurrence in 10 seconds and match the choice!",
      "trap": "Choice A ($B = 5$) forgets the multiplying factor $2^1 = 2$ when plugging $n = 1$ into $(A + Bn)2^n = 6$; Choice D forgets that $Bn$ ALSO gets multiplied by $2^n$!",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Recurrence Relations"
      ]
    }
  ]
});
