window.REE_BUILTIN_PACKS = window.REE_BUILTIN_PACKS || [];
window.REE_BUILTIN_PACKS.push({
  "id": "wave2_math_de_trig_adv",
  "title": "Wave 2 Math: Differential Equations, Trigonometry & Advanced Math",
  "shortTitle": "Wave 2: DE, Trig & Adv Math",
  "subject": "Mathematics",
  "weekTag": "Wave 2 Gap-Fill",
  "recommendedMinutes": 180,
  "description": "151 Python/SymPy-verified REE board-exam questions covering Differential Equations (108: classification, method selection, 1st/higher-order ODEs, Wronskian, Laplace, damping/RLC/mixing/cooling), Trigonometry (33: ambiguous case, identities, phase shift, oblique/spherical triangles, inverse trig), and Advanced Math (10: Gamma function, orthogonal unit vectors, De Moivre, infinite series).",
  "codes": {
    "Differential Equations, Advanced & Discrete Math": "Math 08–10",
    "Algebra, Trigonometry & Geometry": "Math 01–05"
  },
  "questions": [
    {
      "id": "w2m3-001",
      "number": 1,
      "subtopic": "DE Basics: Order & Degree",
      "category": "Concept/Twist",
      "twistType": "Hidden-Radical Degree Trap",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "What are the **order** and **degree** of the differential equation $\\sqrt[3]{y'' + 2y'} = (y')^4 - x^2 y$?",
      "choices": [
        "Order $1$, Degree $4$",
        "Order $2$, Degree $12$",
        "Order $2$, Degree $1$",
        "Order $2$, Degree $3$"
      ],
      "answerIndex": 2,
      "solution": "Cube both sides to clear the cube root on the derivative: $y'' + 2y' = \\left((y')^4 - x^2 y\\right)^3$. The highest derivative is $y''$ (order $2$), and its exponent after clearing radicals is $1$, so the **degree is $1$**.",
      "calculatorTip": "Always clear fractional powers on derivatives first, then read ONLY the exponent of the highest-order derivative.",
      "trap": "Choice D ($2, 3$) thinks cubing puts $y''$ to power $3$; Choice B ($2, 12$) reads $(y')^{12}$ on the lower derivative; Choice A ignores $y''$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Order & Degree"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Order & Degree",
        "Radical Clearing"
      ],
      "variantGroupId": "w2m3-de-ord-01"
    },
    {
      "id": "w2m3-002",
      "number": 2,
      "subtopic": "DE Basics: Order & Degree",
      "category": "Concept/Twist",
      "twistType": "Transcendental Derivative Degree Trap",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Classify the order and degree of $\\dfrac{d^2 y}{dx^2} + \\sin\\!\\left(\\dfrac{dy}{dx}\\right) = 3x$.",
      "choices": [
        "Order $2$, Degree undefined",
        "Order $1$, Degree $1$",
        "Order $2$, Degree $1$",
        "Order $2$, Degree $2$"
      ],
      "answerIndex": 0,
      "solution": "The highest derivative is $\\frac{d^2 y}{dx^2}$, so the **order is $2$**. However, $\\sin(y')$ cannot be written as a finite polynomial in the derivatives, so the **degree is undefined**.",
      "calculatorTip": "Degree is defined ONLY when the DE can be expressed as a polynomial in $y', y'', \\dots$; any $\\sin(y')$, $e^{y'}$, or $\\ln(y')$ makes degree undefined.",
      "trap": "Choice C ($2, 1$) assumes the exponent of $y''$ alone sets the degree; Choice B misses $y''$; Choice D guesses degree $2$ from the order.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Order & Degree"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Order & Degree",
        "Polynomial Requirement"
      ],
      "variantGroupId": "w2m3-de-ord-02"
    },
    {
      "id": "w2m3-003",
      "number": 3,
      "subtopic": "DE Basics: Order & Degree",
      "category": "Concept/Twist",
      "twistType": "Fractional Exponent Clearing",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Determine the order and degree of $\\left[1 + \\left(\\dfrac{dy}{dx}\\right)^2\\right]^{3/2} = k \\dfrac{d^2 y}{dx^2}$.",
      "choices": [
        "Order $2$, Degree $3$",
        "Order $2$, Degree $2$",
        "Order $2$, Degree $1$",
        "Order $1$, Degree $3$"
      ],
      "answerIndex": 1,
      "solution": "Square both sides to clear the $3/2$ power: $\\left[1 + (y')^2\\right]^3 = k^2 (y'')^2$. The highest derivative is $y''$ (**order $2$**), and its exponent is now **$2$** (**degree $2$**).",
      "calculatorTip": "When you see $(\\dots)^{3/2} = y''$, squaring both sides multiplies the $y''$ exponent by $2$, giving degree $2$.",
      "trap": "Choice C forgets to square $y''$ when clearing the $1/2$ root; Choice A reads the outer exponent $3$; Choice D misses $y''$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Order & Degree"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Order & Degree",
        "Curvature DE"
      ],
      "variantGroupId": "w2m3-de-ord-03"
    },
    {
      "id": "w2m3-004",
      "number": 4,
      "subtopic": "DE Basics: Order & Degree",
      "category": "Concept/Twist",
      "twistType": "Negative Derivative Power Clearing",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Find the order and degree of $y''' + 5x = \\dfrac{4}{y''}$.",
      "choices": [
        "Order $3$, Degree $-1$",
        "Order $3$, Degree $2$",
        "Order $2$, Degree $1$",
        "Order $3$, Degree $1$"
      ],
      "answerIndex": 3,
      "solution": "Multiply both sides by $y''$ to clear the negative power: $y'' y''' + 5x y'' = 4$. The highest derivative is $y'''$ (**order $3$**), and its exponent is **$1$** (**degree $1$**).",
      "calculatorTip": "Clear negative powers of derivatives by multiplying through by the denominator, then inspect ONLY the highest derivative.",
      "trap": "Choice B thinks multiplying by $y''$ raises $y'''$ to power $2$; Choice A uses the raw $-1$ exponent; Choice C picks the lower derivative.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Order & Degree"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Order & Degree",
        "Rational Clearing"
      ],
      "variantGroupId": "w2m3-de-ord-04"
    },
    {
      "id": "w2m3-005",
      "number": 5,
      "subtopic": "DE Basics: Order & Degree",
      "category": "Concept/Twist",
      "twistType": "Highest Exponent vs Highest Derivative",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "What are the order and degree of $\\left(\\dfrac{d^3 y}{dx^3}\\right)^2 - 7x\\left(\\dfrac{dy}{dx}\\right)^6 + 2y = 0$?",
      "choices": [
        "Order $3$, Degree $2$",
        "Order $2$, Degree $3$",
        "Order $6$, Degree $3$",
        "Order $3$, Degree $6$"
      ],
      "answerIndex": 0,
      "solution": "The highest-order derivative is $\\frac{d^3 y}{dx^3}$ (**order $3$**). Its own exponent is **$2$** (**degree $2$**). The exponent $6$ on $y'$ does not determine the degree.",
      "calculatorTip": "Ignore big exponents on lower derivatives—degree belongs strictly to the highest-order derivative.",
      "trap": "Choice D grabs the largest exponent $6$ from $(y')^6$; Choice C swaps order and degree/exponent; Choice B swaps $2$ and $3$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Order & Degree"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Order & Degree",
        "Distractor Exponent"
      ],
      "variantGroupId": "w2m3-de-ord-05"
    },
    {
      "id": "w2m3-006",
      "number": 6,
      "subtopic": "DE Basics: Linearity & Classification",
      "category": "Concept/Twist",
      "twistType": "Product of y and y' Nonlinearity",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Which of the following differential equations is **linear**?",
      "choices": [
        "$x^2 y'' + (\\sin x) y' + e^x y = \\ln x$",
        "$y' + \\sin y = x$",
        "$(y')^2 + 3y = e^x$",
        "$y'' + y y' = \\cos x$"
      ],
      "answerIndex": 0,
      "solution": "A DE is linear if $y$ and all its derivatives appear only to the 1st power, are not multiplied together, and are not inside nonlinear functions. In $x^2 y'' + (\\sin x) y' + e^x y = \\ln x$, all nonlinear functions act only on $x$, so it is **linear**.",
      "calculatorTip": "Check $y$ and its derivatives ONLY—coefficients like $x^2$, $\\sin x$, or $e^x$ are completely allowed in a linear ODE.",
      "trap": "Choice D has $y y'$ (product of $y$ and $y'$); Choice B has $\\sin y$; Choice C has $(y')^2$—all three are nonlinear.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Linearity & Classification"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linearity",
        "ODE Classification"
      ],
      "variantGroupId": "w2m3-de-lin-01"
    },
    {
      "id": "w2m3-007",
      "number": 7,
      "subtopic": "DE Basics: Linearity & Classification",
      "category": "Concept/Twist",
      "twistType": "ODE vs PDE Identification",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Which equation represents a **second-order linear partial differential equation (PDE)**?",
      "choices": [
        "$\\dfrac{d^2 y}{dx^2} + 4\\dfrac{dy}{dx} + 4y = 0$",
        "$u \\dfrac{\\partial u}{\\partial x} + \\dfrac{\\partial u}{\\partial t} = 0$",
        "$\\dfrac{\\partial u}{\\partial t} = k \\dfrac{\\partial u}{\\partial x}$",
        "$\\dfrac{\\partial^2 u}{\\partial t^2} = c^2 \\dfrac{\\partial^2 u}{\\partial x^2}$"
      ],
      "answerIndex": 3,
      "solution": "The 1D wave equation $\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\frac{\\partial^2 u}{\\partial x^2}$ has two independent variables ($x, t$), highest partial derivative order $2$, and is linear in $u$.",
      "calculatorTip": "Partial derivatives ($\\partial$) indicate a PDE; ordinary derivatives ($d$) indicate an ODE.",
      "trap": "Choice A is an ODE; Choice B is a 1st-order nonlinear PDE ($u u_x$); Choice C is a 1st-order linear PDE.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Linearity & Classification"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "ODE vs PDE",
        "Linearity"
      ],
      "variantGroupId": "w2m3-de-lin-02"
    },
    {
      "id": "w2m3-008",
      "number": 8,
      "subtopic": "DE Basics: Linearity & Classification",
      "category": "Concept/Twist",
      "twistType": "Two Meanings of Homogeneous",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "In the context of higher-order linear ODEs, why is $y'' + 3xy' - e^x y = 0$ called **homogeneous**, whereas $y'' + 3xy' - e^x y = x$ is **nonhomogeneous**?",
      "choices": [
        "It has no $y'$ term present",
        "All coefficient functions have the same degree in $x$",
        "Its right-hand forcing term is identically $0$",
        "Its coefficients are all constants"
      ],
      "answerIndex": 2,
      "solution": "For linear ODEs of any order, **homogeneous** means the forcing term $g(x)$ (the term independent of $y$ and its derivatives) is identically zero. Nonconstant coefficients like $3x$ or $e^x$ do not break homogeneity.",
      "calculatorTip": "Do not confuse 1st-order homogeneous ($M, N$ same degree in $x, y$) with linear homogeneous ($g(x) = 0$).",
      "trap": "Choice B describes 1st-order homogeneous DEs; Choice D describes constant-coefficient DEs; Choice A is unrelated.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Linearity & Classification"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Homogeneous Definition",
        "Linear ODE"
      ],
      "variantGroupId": "w2m3-de-lin-03"
    },
    {
      "id": "w2m3-009",
      "number": 9,
      "subtopic": "DE Basics: Linearity & Classification",
      "category": "Concept/Twist",
      "twistType": "1st-Order Homogeneous Degree Test",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Which 1st-order ODE is **homogeneous** (solvable via $y = vx$)?",
      "choices": [
        "$(x + y + 1)\\,dx + (2x - y)\\,dy = 0$",
        "$(x^2 + 3xy)\\,dx - (y^2 - x^2)\\,dy = 0$",
        "$(x^2 + y)\\,dx + (x - y^2)\\,dy = 0$",
        "$(x e^y + 1)\\,dx + x^2\\,dy = 0$"
      ],
      "answerIndex": 1,
      "solution": "In $(x^2 + 3xy)\\,dx - (y^2 - x^2)\\,dy = 0$, every single term ($x^2, 3xy, y^2, x^2$) has total degree $2$ in $x$ and $y$, so $M(tx, ty) = t^2 M(x, y)$ and $N(tx, ty) = t^2 N(x, y)$.",
      "calculatorTip": "Add the exponents of $x$ and $y$ in every term of $M$ and $N$; all sums must match.",
      "trap": "Choice C mixes degrees $2$ and $1$; Choice A has a constant $+1$ (degree $0$); Choice D has $e^y$ (not $e^{y/x}$).",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Linearity & Classification"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Homogeneous ODE",
        "Degree Test"
      ],
      "variantGroupId": "w2m3-de-lin-04"
    },
    {
      "id": "w2m3-010",
      "number": 10,
      "subtopic": "DE Basics: Linearity & Classification",
      "category": "Concept/Twist",
      "twistType": "Non-Constant Coefficient Linear Check",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "Classify the ODE $x^3 y''' - 2x y' + (\\cos x) y = \\tan x$.",
      "choices": [
        "1st-order linear nonhomogeneous ODE",
        "3rd-order linear homogeneous ODE",
        "3rd-order nonlinear nonhomogeneous ODE",
        "3rd-order linear nonhomogeneous ODE"
      ],
      "answerIndex": 3,
      "solution": "Highest derivative is $y'''$ (order $3$). Every $y$ term ($y''', y', y$) is 1st-degree and unmultiplied by other $y$ terms, so it is **linear**, and $\\tan x \\ne 0$ makes it **nonhomogeneous**.",
      "calculatorTip": "Variable coefficients in $x$ ($x^3$, $\\cos x$) and forcing terms ($\\tan x$) never make an equation nonlinear.",
      "trap": "Choice C mistakes $\\cos x$ or $\\tan x$ for nonlinearity; Choice B misses the nonzero RHS $\\tan x$; Choice A misreads order.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Basics: Linearity & Classification"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linearity",
        "Order Classification"
      ],
      "variantGroupId": "w2m3-de-lin-05"
    },
    {
      "id": "w2m3-011",
      "number": 11,
      "subtopic": "Eliminating Arbitrary Constants",
      "category": "Concept/Twist",
      "twistType": "Redundant Constant Trap",
      "sourceTag": "Wave 2 DE — Classification",
      "prompt": "What is the **minimum order** of the differential equation representing the family of curves $y = C_1 e^{x + C_2}$?",
      "choices": [
        "Order $3$",
        "Order $2$",
        "Order $0$",
        "Order $1$"
      ],
      "answerIndex": 3,
      "solution": "Rewrite $y = C_1 e^{x + C_2} = (C_1 e^{C_2}) e^x = C e^x$. Since $C_1 e^{C_2}$ collapses into **one** essential arbitrary constant $C$, differentiating once gives $y' = C e^x = y \\implies y' - y = 0$, which is **order $1$**.",
      "calculatorTip": "Always simplify constants first ($C_1 + C_2$, $C_1 e^{C_2}$, $\\ln(C_1 x^2)$) before counting how many derivatives you need.",
      "trap": "Choice B blindly counts two letters $C_1, C_2$ without noticing they merge into one constant; Choices A and D miscount.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Eliminating Arbitrary Constants"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Arbitrary Constants",
        "Redundant Constant"
      ],
      "variantGroupId": "w2m3-de-const-01"
    },
    {
      "id": "w2m3-012",
      "number": 12,
      "subtopic": "Eliminating Arbitrary Constants",
      "category": "Computation",
      "twistType": "Two-Constant Harmonic Family",
      "sourceTag": "Wave 2 DE — Elimination",
      "prompt": "Eliminate the arbitrary constants $C_1$ and $C_2$ from $y = C_1 \\cos(3x) + C_2 \\sin(3x)$.",
      "choices": [
        "$y'' + 9y = 0$",
        "$y'' + 3y = 0$",
        "$y' + 3y = 0$",
        "$y'' - 9y = 0$"
      ],
      "answerIndex": 0,
      "solution": "Differentiate twice: $y' = -3C_1\\sin(3x) + 3C_2\\cos(3x)$ and $y'' = -9C_1\\cos(3x) - 9C_2\\sin(3x) = -9y$. Thus **$y'' + 9y = 0$**.",
      "calculatorTip": "For $y = C_1\\cos(\\omega x) + C_2\\sin(\\omega x)$, the DE is always $y'' + \\omega^2 y = 0$.",
      "trap": "Choice D uses $-9y$ (which gives exponentials $e^{\\pm 3x}$); Choice B forgets to square $3$; Choice C has only 1st order.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Eliminating Arbitrary Constants"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Arbitrary Constants",
        "Harmonic Family"
      ],
      "variantGroupId": "w2m3-de-const-02"
    },
    {
      "id": "w2m3-013",
      "number": 13,
      "subtopic": "Eliminating Arbitrary Constants",
      "category": "Computation",
      "twistType": "Single-Constant Parabola Family",
      "sourceTag": "Wave 2 DE — Elimination",
      "prompt": "Form the differential equation of the family $y = C x^2 + x$ by eliminating the arbitrary constant $C$.",
      "choices": [
        "$y' - 2Cx - 1 = 0$",
        "$x y' - y + x = 0$",
        "$x y' - 2y + x = 0$",
        "$x y' + 2y - x = 0$"
      ],
      "answerIndex": 2,
      "solution": "Differentiate once: $y' = 2Cx + 1 \\implies 2C = \\frac{y' - 1}{x}$. Substitute $C = \\frac{y - x}{x^2}$: $y' = \\frac{2(y - x)}{x} + 1 \\implies x y' = 2y - 2x + x \\implies x y' - 2y + x = 0$.",
      "calculatorTip": "Solve the original equation for $C$ or differentiate and substitute $C$ out immediately.",
      "trap": "Choice B drops the factor $2$ from $x^2$; Choice A still contains $C$; Choice D has the wrong sign on $2y$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Eliminating Arbitrary Constants"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Arbitrary Constants",
        "Curve Family"
      ],
      "variantGroupId": "w2m3-de-const-03"
    },
    {
      "id": "w2m3-014",
      "number": 14,
      "subtopic": "Eliminating Arbitrary Constants",
      "category": "Computation",
      "twistType": "Geometric Circle Family",
      "sourceTag": "Wave 2 DE — Elimination",
      "prompt": "What differential equation describes all circles tangent to the $y$-axis at the origin, $x^2 + y^2 = 2Cx$?",
      "choices": [
        "$2xy\\,y' = y^2 - x^2$",
        "$2xy\\,y' = x^2 + y^2$",
        "$2xy\\,y' = x^2 - y^2$",
        "$x + y\\,y' = 0$"
      ],
      "answerIndex": 0,
      "solution": "Differentiate $x^2 + y^2 = 2Cx$ with respect to $x$: $2x + 2y y' = 2C \\implies C = x + y y'$. Substitute back: $x^2 + y^2 = 2x(x + y y') = 2x^2 + 2xy y'$, which rearranges to **$2xy\\,y' = y^2 - x^2$**.",
      "calculatorTip": "For implicit families $F(x,y) = C \\cdot G(x,y)$, isolate $C = F/G$ first and differentiate using the quotient rule.",
      "trap": "Choice C flips the sign of $y^2 - x^2$; Choice D differentiates $2Cx$ as $0$; Choice B forgets to subtract $2x^2$ from $x^2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Eliminating Arbitrary Constants"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Arbitrary Constants",
        "Geometric Family"
      ],
      "variantGroupId": "w2m3-de-const-04"
    },
    {
      "id": "w2m3-015",
      "number": 15,
      "subtopic": "Eliminating Arbitrary Constants",
      "category": "Computation",
      "twistType": "Exponential Roots Reverse-Build",
      "sourceTag": "Wave 2 DE — Elimination",
      "prompt": "Find the 2nd-order linear ODE whose general solution is $y = C_1 e^{2x} + C_2 e^{-x}$.",
      "choices": [
        "$y'' + y' - 2y = 0$",
        "$y'' + 3y' + 2y = 0$",
        "$y'' - y' - 2y = 0$",
        "$y'' - 3y' + 2y = 0$"
      ],
      "answerIndex": 2,
      "solution": "The characteristic roots are $r_1 = 2$ and $r_2 = -1$, so the characteristic polynomial is $(r - 2)(r + 1) = r^2 - r - 2 = 0$. Therefore the ODE is **$y'' - y' - 2y = 0$**.",
      "calculatorTip": "Build $(r - r_1)(r - r_2) = 0$ directly from the exponents $r_1, r_2$—no need to differentiate twice!",
      "trap": "Choice A corresponds to roots $-2, 1$; Choice D corresponds to $2, 1$; Choice B corresponds to $-2, -1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Eliminating Arbitrary Constants"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Arbitrary Constants",
        "Characteristic Polynomial"
      ],
      "variantGroupId": "w2m3-de-const-05"
    },
    {
      "id": "w2m3-016",
      "number": 16,
      "subtopic": "DE Method Selection",
      "category": "Concept/Twist",
      "twistType": "Sum-Inside-Square Substitution",
      "sourceTag": "Wave 2 DE — Method Selection",
      "prompt": "Which substitution transforms $\\dfrac{dy}{dx} = \\sec(x + y)$ into a **separable** equation?",
      "choices": [
        "$v = y^{-1}$",
        "$u = x + y$",
        "$u = \\sec y$",
        "$y = vx$"
      ],
      "answerIndex": 1,
      "solution": "Because $x + y$ appears inside $\\sec(\\cdot)$, the equation cannot be separated directly nor is it homogeneous. Setting $u = x + y$ gives $\\frac{du}{dx} = 1 + \\frac{dy}{dx} = 1 + \\sec u$, which is immediately separable.",
      "calculatorTip": "Whenever $dy/dx = f(ax + by + c)$, always substitute $u = ax + by + c$.",
      "trap": "Choice D ($y = vx$) only works when $dy/dx$ depends on $y/x$; Choice A is for Bernoulli; Choice C leaves $x$ trapped inside $\\sec(x+y)$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Method Selection"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Method Selection",
        "Linear-Combo Substitution"
      ],
      "variantGroupId": "w2m3-de-meth-01"
    },
    {
      "id": "w2m3-017",
      "number": 17,
      "subtopic": "DE Method Selection",
      "category": "Concept/Twist",
      "twistType": "Separable vs Exact vs Linear Priority",
      "sourceTag": "Wave 2 DE — Method Selection",
      "prompt": "What is the **fastest** valid method to solve $(1 + y^2)\\,dx + (1 + x^2)\\,dy = 0$?",
      "choices": [
        "Homogeneous substitution $y = vx$",
        "Bernoulli substitution $v = y^{1-n}$",
        "Integrating factor $\\mu(x) = e^{\\int P(x)\\,dx}$",
        "Separation of variables"
      ],
      "answerIndex": 3,
      "solution": "Dividing by $(1 + x^2)(1 + y^2)$ immediately separates the variables into $\\frac{dx}{1 + x^2} + \\frac{dy}{1 + y^2} = 0$, giving $\\tan^{-1}x + \\tan^{-1}y = C$.",
      "calculatorTip": "Always check Separation of Variables FIRST—if $M(x,y) = f_1(x)g_1(y)$ and $N(x,y) = f_2(x)g_2(y)$, separate in one step.",
      "trap": "Choice A fails because $1$ and $y^2$ have different degrees; Choices C and D are unnecessary and nonlinear in $y$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Method Selection"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Method Selection",
        "Separable ODE"
      ],
      "variantGroupId": "w2m3-de-meth-02"
    },
    {
      "id": "w2m3-018",
      "number": 18,
      "subtopic": "DE Method Selection",
      "category": "Concept/Twist",
      "twistType": "Bernoulli Identification",
      "sourceTag": "Wave 2 DE — Method Selection",
      "prompt": "Which substitution linearizes the differential equation $\\dfrac{dy}{dx} + \\dfrac{2}{x}y = x^2 y^4$?",
      "choices": [
        "$y = vx$",
        "$v = y^{-3}$",
        "$v = y^{-4}$",
        "$v = y^3$"
      ],
      "answerIndex": 1,
      "solution": "This matches the Bernoulli form $y' + P(x)y = Q(x)y^n$ with $n = 4$. The standard linearizing substitution is $v = y^{1 - n} = y^{1 - 4} = y^{-3}$.",
      "calculatorTip": "For Bernoulli $y' + P(x)y = Q(x)y^n$, always use $v = y^{1 - n}$ (NOT $y^n$ or $y^{-n}$).",
      "trap": "Choice D uses $y^{n-1} = y^3$; Choice C uses $y^{-n}$; Choice A fails because the equation is not homogeneous.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Method Selection"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Method Selection",
        "Bernoulli ODE"
      ],
      "variantGroupId": "w2m3-de-meth-03"
    },
    {
      "id": "w2m3-019",
      "number": 19,
      "subtopic": "DE Method Selection",
      "category": "Concept/Twist",
      "twistType": "Swap-Variable Linear ODE",
      "sourceTag": "Wave 2 DE — Method Selection",
      "prompt": "Consider $(y^2 + 1)\\,dx + (3xy - y^3)\\,dy = 0$. It is not exact ($M_y \\ne N_x$) and nonlinear in $y$. How should you solve it?",
      "choices": [
        "Use Bernoulli $v = y^{-2}$ in $dy/dx$",
        "Treat $x$ as the dependent variable: $\\dfrac{dx}{dy} + \\dfrac{3y}{y^2+1} x = \\dfrac{y^3}{y^2+1}$",
        "Separate variables directly into $f(x)\\,dx + g(y)\\,dy = 0$",
        "Use $y = vx$ because every term has the same degree"
      ],
      "answerIndex": 1,
      "solution": "Check exactness: $M_y = 2y \\ne 3y = N_x$, so it is not exact. However, $x$ appears only to the 1st power, so dividing by $(y^2+1)\\,dy$ yields $\\frac{dx}{dy} + \\frac{3y}{y^2+1}x = \\frac{y^3}{y^2+1}$, which is **linear in $x(y)$**.",
      "calculatorTip": "Always check $M_y = N_x$ first; when it fails and $x$ is linear, flip to $dx/dy + P(y)x = Q(y)$.",
      "trap": "Choice D fails because $+1$ and $-y^3$ have degrees $0$ and $3$; Choice A cannot put $dy/dx$ in Bernoulli form; Choice C cannot separate $3xy$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Method Selection"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Method Selection",
        "Linear in x"
      ],
      "variantGroupId": "w2m3-de-meth-04"
    },
    {
      "id": "w2m3-020",
      "number": 20,
      "subtopic": "DE Method Selection",
      "category": "Concept/Twist",
      "twistType": "Cauchy-Euler Identification",
      "sourceTag": "Wave 2 DE — Method Selection",
      "prompt": "Which method is specifically designed for the ODE $x^2 y'' - 3x y' + 4y = 0$ ($x > 0$)?",
      "choices": [
        "Integrating factor $\\mu(x) = e^{-3x}$",
        "Variation of parameters on $y_c = C_1 e^{4x}$",
        "Constant-coefficient characteristic equation $r^2 - 3r + 4 = 0$",
        "Cauchy–Euler substitution $y = x^m$ (or $x = e^t$)"
      ],
      "answerIndex": 3,
      "solution": "Each derivative $y^{(k)}$ is multiplied by $x^k$ ($x^2 y''$, $x y'$, $y$). This is a **Cauchy–Euler (equidimensional) ODE**, solved by trying $y = x^m$, which gives $m(m-1) - 3m + 4 = 0$.",
      "calculatorTip": "Spot Cauchy–Euler by matching the power of $x$ to the order of the derivative: $x^2 y''$, $x^1 y'$, $x^0 y$.",
      "trap": "Choice C forgets that $x^2$ and $x$ change the auxiliary equation from $r^2 - 3r + 4$ to $m(m-1) - 3m + 4$; Choices A and D apply to 1st-order or constant-coefficient ODEs.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Method Selection"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Method Selection",
        "Cauchy-Euler"
      ],
      "variantGroupId": "w2m3-de-meth-05"
    },
    {
      "id": "w2m3-021",
      "number": 21,
      "subtopic": "DE Method Selection",
      "category": "Concept/Twist",
      "twistType": "Non-Homogeneous Reduction to Homogeneous",
      "sourceTag": "Wave 2 DE — Method Selection",
      "prompt": "Why can $\\dfrac{dy}{dx} = \\dfrac{x + 2y - 3}{2x - y + 1}$ be solved by shifting coordinates $x = X + h$, $y = Y + k$?",
      "choices": [
        "The two lines are parallel, so $u = x + 2y$ works",
        "The numerator and denominator are already exact",
        "The lines $x + 2y - 3 = 0$ and $2x - y + 1 = 0$ intersect at a point $(h, k)$",
        "The equation is already linear in $y$"
      ],
      "answerIndex": 2,
      "solution": "Since the determinant $\\begin{vmatrix}1 & 2 \\\\ 2 & -1\\end{vmatrix} = -5 \\ne 0$, the two lines intersect at a unique point $(h, k)$. Shifting $x = X + h, y = Y + k$ eliminates the constants $-3$ and $+1$, making $\\frac{dY}{dX} = \\frac{X + 2Y}{2X - Y}$ homogeneous!",
      "calculatorTip": "Check the slope determinant first: if nonzero, shift to the intersection $(h,k)$; if zero (parallel lines), substitute $u = ax + by$.",
      "trap": "Choice A applies only when the lines are parallel (determinant $0$); Choices B and D misclassify the equation.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Method Selection"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Method Selection",
        "Coordinate Shift"
      ],
      "variantGroupId": "w2m3-de-meth-06"
    },
    {
      "id": "w2m3-022",
      "number": 22,
      "subtopic": "Exactness & Integrating Factors",
      "category": "Computation",
      "twistType": "Exactness Test Failure",
      "sourceTag": "Wave 2 DE — Exactness",
      "prompt": "Which of the following differential equations is **exact**?",
      "choices": [
        "$(x^2 + y)\\,dx + (y^2 - x)\\,dy = 0$",
        "$(e^x \\sin y)\\,dx + (e^x \\cos y + x)\\,dy = 0$",
        "$(2xy + \\cos x)\\,dx + (2x^2 - 3y^2)\\,dy = 0$",
        "$(2xy + \\cos x)\\,dx + (x^2 - 3y^2)\\,dy = 0$"
      ],
      "answerIndex": 3,
      "solution": "Test $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$: for Choice A, $M_y = 2x$ and $N_x = 2x$, so $M_y = N_x$ identically!",
      "calculatorTip": "Check $M_y$ vs $N_x$ mentally in 5 seconds before attempting any integration.",
      "trap": "Choice C has $M_y = 2x \\ne 4x = N_x$; Choice A has $M_y = 1 \\ne -1 = N_x$; Choice B has $M_y = e^x \\cos y \\ne e^x \\cos y + 1 = N_x$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Exactness & Integrating Factors"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exactness Test",
        "Partial Derivatives"
      ],
      "variantGroupId": "w2m3-de-exact-01"
    },
    {
      "id": "w2m3-023",
      "number": 23,
      "subtopic": "Exactness & Integrating Factors",
      "category": "Computation",
      "twistType": "Integrating Factor mu(x)",
      "sourceTag": "Wave 2 DE — Integrating Factor",
      "prompt": "Find an integrating factor $\\mu(x)$ that makes $(3xy + y^2)\\,dx + (x^2 + xy)\\,dy = 0$ exact.",
      "choices": [
        "$\\mu(x) = \\dfrac{1}{x}$",
        "$\\mu(x) = e^x$",
        "$\\mu(x) = x^2$",
        "$\\mu(x) = x$"
      ],
      "answerIndex": 3,
      "solution": "Here $M_y = 3x + 2y$ and $N_x = 2x + y$. Compute $\\frac{M_y - N_x}{N} = \\frac{x + y}{x(x + y)} = \\frac{1}{x}$ (a function of $x$ alone). Thus $\\mu(x) = e^{\\int (1/x)\\,dx} = x$.",
      "calculatorTip": "Check $\\frac{M_y - N_x}{N}$: if it depends only on $x$, use $\\mu(x) = e^{\\int \\frac{M_y - N_x}{N}\\,dx}$.",
      "trap": "Choice A flips the sign in $M_y - N_x$ (using $N_x - M_y$ over $N$); Choice B forgets the $\\ln x$ integral; Choice C over-integrates.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Exactness & Integrating Factors"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Integrating Factor",
        "Non-Exact ODE"
      ],
      "variantGroupId": "w2m3-de-exact-02"
    },
    {
      "id": "w2m3-024",
      "number": 24,
      "subtopic": "Exactness & Integrating Factors",
      "category": "Computation",
      "twistType": "Integrating Factor mu(y)",
      "sourceTag": "Wave 2 DE — Integrating Factor",
      "prompt": "Find an integrating factor $\\mu(y)$ that makes $y\\,dx + (2x - y e^y)\\,dy = 0$ exact.",
      "choices": [
        "$\\mu(y) = y$",
        "$\\mu(y) = y^2$",
        "$\\mu(y) = \\dfrac{1}{y}$",
        "$\\mu(y) = e^y$"
      ],
      "answerIndex": 0,
      "solution": "Here $M_y = 1$ and $N_x = 2$. Since $\\frac{M_y - N_x}{N}$ depends on both $x$ and $y$, test $\\frac{N_x - M_y}{M} = \\frac{2 - 1}{y} = \\frac{1}{y}$ (depends only on $y$). Therefore $\\mu(y) = e^{\\int (1/y)\\,dy} = y$.",
      "calculatorTip": "For $\\mu(y)$, remember the numerator flips to $N_x - M_y$ and you divide by $M$ (NOT $N$).",
      "trap": "Choice C uses $M_y - N_x$ instead of $N_x - M_y$; Choice D integrates $1$ instead of $1/y$; Choice B squares the factor.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Exactness & Integrating Factors"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Integrating Factor",
        "mu(y) Formula"
      ],
      "variantGroupId": "w2m3-de-exact-03"
    },
    {
      "id": "w2m3-025",
      "number": 25,
      "subtopic": "Exactness & Integrating Factors",
      "category": "Concept/Twist",
      "twistType": "Standard Linear Integrating Factor",
      "sourceTag": "Wave 2 DE — Integrating Factor",
      "prompt": "What is the integrating factor for the 1st-order linear ODE $x y' + 3y = x^2$ ($x > 0$)?",
      "choices": [
        "$\\mu(x) = e^{3x}$",
        "$\\mu(x) = 3\\ln x$",
        "$\\mu(x) = x^{-3}$",
        "$\\mu(x) = x^3$"
      ],
      "answerIndex": 3,
      "solution": "First divide by $x$ to put the ODE in standard form $y' + P(x)y = Q(x)$: $y' + \\frac{3}{x}y = x$. Here $P(x) = \\frac{3}{x}$, so $\\mu(x) = e^{\\int (3/x)\\,dx} = e^{3\\ln x} = x^3$.",
      "calculatorTip": "ALWAYS normalize the leading coefficient of $y'$ to $1$ before reading $P(x)$!",
      "trap": "Choice A forgets to divide by $x$ first (reading $P = 3$); Choice B forgets the exponential $e^{(\\dots)}$; Choice C drops a minus sign.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Exactness & Integrating Factors"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Integrating Factor",
        "Standard Form Trap"
      ],
      "variantGroupId": "w2m3-de-exact-04"
    },
    {
      "id": "w2m3-026",
      "number": 26,
      "subtopic": "Exactness & Integrating Factors",
      "category": "Concept/Twist",
      "twistType": "Exactness Symmetry Meaning",
      "sourceTag": "Wave 2 DE — Exactness",
      "prompt": "Why does the condition $\\dfrac{\\partial M}{\\partial y} = \\dfrac{\\partial N}{\\partial x}$ guarantee that $M\\,dx + N\\,dy = 0$ is exact on a simply connected domain?",
      "choices": [
        "It ensures $M = F_x$ and $N = F_y$ come from a single potential function $F(x,y)$ via $F_{xy} = F_{yx}$",
        "It guarantees $M$ and $N$ are both homogeneous of degree $1$",
        "It makes the equation separable into $M(x)\\,dx + N(y)\\,dy = 0$",
        "It forces the integrating factor $\\mu(x,y)$ to equal $0$"
      ],
      "answerIndex": 0,
      "solution": "If $dF = F_x\\,dx + F_y\\,dy = M\\,dx + N\\,dy$, then Clairaut's theorem on mixed partials requires $F_{xy} = F_{yx}$, which is $M_y = N_x$.",
      "calculatorTip": "Think of exactness as $M\\,dx + N\\,dy = dF(x,y)$—mixed partials of $F$ must match.",
      "trap": "Choice B confuses exactness with homogeneity; Choice C is a special case ($M_y = N_x = 0$); Choice D would annihilate the equation.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Exactness & Integrating Factors"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exactness Theory",
        "Clairaut Theorem"
      ],
      "variantGroupId": "w2m3-de-exact-05"
    },
    {
      "id": "w2m3-027",
      "number": 27,
      "subtopic": "Undetermined Coefficients & Variation of Parameters",
      "category": "Concept/Twist",
      "twistType": "Undetermined Coefficients Failure",
      "sourceTag": "Wave 2 DE — Higher-Order Methods",
      "prompt": "Why does the **Method of Undetermined Coefficients** fail for $y'' + 4y = \\tan(2x)$?",
      "choices": [
        "The homogeneous roots $r = \\pm 2j$ are purely imaginary",
        "Successive derivatives of $\\tan(2x)$ generate infinitely many linearly independent functions",
        "The right-hand side has period $\\pi/2$ instead of $\\pi$",
        "The equation is nonhomogeneous with constant coefficients"
      ],
      "answerIndex": 1,
      "solution": "Undetermined coefficients only works for polynomials, exponentials, $\\sin/\\cos$, and their finite products/sums—functions whose derivatives stay in a finite family. $\\tan(2x)$ produces $\\sec^2(2x)$, $\\sec^2(2x)\\tan(2x)$, etc., infinitely, so **Variation of Parameters** is required.",
      "calculatorTip": "If the forcing term is $\\tan x$, $\\sec x$, $\\csc x$, $\\ln x$, or $1/x$, immediately switch to Variation of Parameters.",
      "trap": "Choice A only triggers the $x$-multiplication rule if the RHS were $\\cos(2x)$ or $\\sin(2x)$; Choices C and D do not block undetermined coefficients.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Undetermined Coefficients & Variation of Parameters"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Undetermined Coefficients",
        "Method Failure"
      ],
      "variantGroupId": "w2m3-de-uc-01"
    },
    {
      "id": "w2m3-028",
      "number": 28,
      "subtopic": "Undetermined Coefficients & Variation of Parameters",
      "category": "Concept/Twist",
      "twistType": "Resonance / Modification Rule (Repeated Root)",
      "sourceTag": "Wave 2 DE — Higher-Order Methods",
      "prompt": "For $y'' - 4y' + 4y = e^{2x}$, what is the correct trial form for the particular solution $y_p$?",
      "choices": [
        "$y_p = (A x + B) e^{2x}$",
        "$y_p = A e^{2x}$",
        "$y_p = A x^2 e^{2x}$",
        "$y_p = A x e^{2x}$"
      ],
      "answerIndex": 2,
      "solution": "The characteristic equation $r^2 - 4r + 4 = (r - 2)^2 = 0$ has $r = 2$ as a **double root** (multiplicity $2$), so $y_c = (C_1 + C_2 x)e^{2x}$. Both $e^{2x}$ and $x e^{2x}$ already solve the homogeneous ODE, so we must multiply the trial $A e^{2x}$ by **$x^2$**, giving $y_p = A x^2 e^{2x}$.",
      "calculatorTip": "Multiply the naive trial by $x^s$, where $s$ is the multiplicity of the matching root in the characteristic equation.",
      "trap": "Choice B ($A e^{2x}$) and Choice D ($A x e^{2x}$) both collapse to $0$ when plugged into $(D-2)^2 y$; Choice A adds redundant $B e^{2x}$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Undetermined Coefficients & Variation of Parameters"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Undetermined Coefficients",
        "Modification Rule"
      ],
      "variantGroupId": "w2m3-de-uc-02"
    },
    {
      "id": "w2m3-029",
      "number": 29,
      "subtopic": "Undetermined Coefficients & Variation of Parameters",
      "category": "Concept/Twist",
      "twistType": "Undetermined Coefficients Sine Duplication",
      "sourceTag": "Wave 2 DE — Higher-Order Methods",
      "prompt": "For $y'' + 9y = 5\\cos(3x)$, what is the correct trial form for $y_p$?",
      "choices": [
        "$y_p = A\\cos(3x) + B\\sin(3x)$",
        "$y_p = x\\big(A\\cos(3x) + B\\sin(3x)\\big)$",
        "$y_p = A x \\cos(3x)$",
        "$y_p = x^2\\big(A\\cos(3x) + B\\sin(3x)\\big)$"
      ],
      "answerIndex": 1,
      "solution": "Here $y_c = C_1\\cos(3x) + C_2\\sin(3x)$ (roots $\\pm 3j$, multiplicity $1$). Since $\\cos(3x)$ duplicates $y_c$, multiply the full cosine–sine pair by $x$: $y_p = x(A\\cos 3x + B\\sin 3x)$.",
      "calculatorTip": "Always include BOTH $\\cos$ and $\\sin$ in the trial (even if the RHS has only one), and multiply by $x$ once for simple root resonance.",
      "trap": "Choice A duplicates $y_c$ and gives $0 = 5\\cos(3x)$; Choice C omits the $\\sin(3x)$ term; Choice D over-multiplies by $x^2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Undetermined Coefficients & Variation of Parameters"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Undetermined Coefficients",
        "Resonance Trial"
      ],
      "variantGroupId": "w2m3-de-uc-03"
    },
    {
      "id": "w2m3-030",
      "number": 30,
      "subtopic": "Undetermined Coefficients & Variation of Parameters",
      "category": "Concept/Twist",
      "twistType": "Variation of Parameters Formula",
      "sourceTag": "Wave 2 DE — Higher-Order Methods",
      "prompt": "In Variation of Parameters for $y'' + p(x)y' + q(x)y = g(x)$ with fundamental solutions $y_1, y_2$ and Wronskian $W$, what are $u_1'(x)$ and $u_2'(x)$ in $y_p = u_1 y_1 + u_2 y_2$?",
      "choices": [
        "$u_1' = \\dfrac{y_1' g(x)}{W},\\quad u_2' = \\dfrac{y_2' g(x)}{W}$",
        "$u_1' = \\dfrac{y_2 g(x)}{W},\\quad u_2' = -\\dfrac{y_1 g(x)}{W}$",
        "$u_1' = -\\dfrac{y_2 g(x)}{W},\\quad u_2' = \\dfrac{y_1 g(x)}{W}$",
        "$u_1' = -\\dfrac{y_1 g(x)}{W},\\quad u_2' = \\dfrac{y_2 g(x)}{W}$"
      ],
      "answerIndex": 2,
      "solution": "Solving the system $u_1' y_1 + u_2' y_2 = 0$ and $u_1' y_1' + u_2' y_2' = g(x)$ by Cramer's rule gives $u_1' = -\\frac{y_2 g(x)}{W}$ and $u_2' = \\frac{y_1 g(x)}{W}$, where $W = y_1 y_2' - y_2 y_1'$ and the leading coefficient of $y''$ must be $1$.",
      "calculatorTip": "Remember: $u_1'$ pairs with $-y_2$ (minus, opposite index) and $u_2'$ pairs with $+y_1$ (plus, opposite index).",
      "trap": "Choice B swaps the minus sign; Choice D puts $y_1$ in $u_1'$ and $y_2$ in $u_2'$; Choice A uses derivatives $y_1', y_2'$ in the numerators.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Undetermined Coefficients & Variation of Parameters"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Variation of Parameters",
        "Cramer's Rule"
      ],
      "variantGroupId": "w2m3-de-uc-04"
    },
    {
      "id": "w2m3-031",
      "number": 31,
      "subtopic": "First-Order ODEs: Separable",
      "category": "Computation",
      "twistType": "Separable IVP Exponential",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "Solve the initial value problem $\\dfrac{dy}{dx} = 3x^2 y$ with $y(0) = 2$, and find $y(1)$.",
      "choices": [
        "$4.437$",
        "$6.000$",
        "$5.437$",
        "$2.718$"
      ],
      "answerIndex": 2,
      "solution": "Separate variables: $\\frac{dy}{y} = 3x^2\\,dx \\implies \\ln|y| = x^3 + C_1 \\implies y = C e^{x^3}$. Using $y(0) = 2$ gives $C = 2$, so $y(1) = 2e^1 \\approx 5.437$.",
      "calculatorTip": "Compute `2 * e^(1^3) = 5.4366` directly after separating.",
      "trap": "Choice D ($2.718 = e$) drops the initial constant $C = 2$; Choice B ($6.000$) integrates $3x^2$ as $3x$ or multiplies $2 \\times 3$; Choice A ($4.437$) subtracts $1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Separable"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Separable ODE",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-sep-01"
    },
    {
      "id": "w2m3-032",
      "number": 32,
      "subtopic": "First-Order ODEs: Separable",
      "category": "Concept/Twist",
      "twistType": "Lost Equilibrium Solution Trap",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "When solving $\\dfrac{dy}{dx} = \\dfrac{(y - 2)^2}{x}$ with $y(1) = 2$ by separating variables, dividing by $(y - 2)^2$ fails at $y = 2$. What is the true solution to this IVP?",
      "choices": [
        "$y(x) = 2 + \\ln x$",
        "$y(x) = 2 - \\dfrac{1}{\\ln x}$",
        "No solution exists because $1/(y-2)^2$ blows up",
        "$y(x) = 2$ (constant equilibrium solution)"
      ],
      "answerIndex": 3,
      "solution": "Before dividing by $(y - 2)^2$, check $y - 2 = 0 \\implies y(x) = 2$: then $y' = 0$ and $\\frac{(2-2)^2}{x} = 0$, and $y(1) = 2$ is satisfied! Dividing by $(y-2)^2$ hides this valid equilibrium solution.",
      "calculatorTip": "Always test zeros of the $y$-factor $g(y) = 0$ BEFORE dividing in a separable ODE.",
      "trap": "Choice C assumes division by zero means no solution; Choice B blows up at $x = 1$; Choice A does not satisfy the ODE.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Separable"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Separable ODE",
        "Equilibrium Solution"
      ],
      "variantGroupId": "w2m3-de-sep-02"
    },
    {
      "id": "w2m3-033",
      "number": 33,
      "subtopic": "First-Order ODEs: Separable",
      "category": "Computation",
      "twistType": "Orthogonal Circle Trajectory",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "If $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$ with $y(3) = 4$, what is the positive value of $y(4)$?",
      "choices": [
        "$5.00$",
        "$3.74$",
        "$3.00$",
        "$2.65$"
      ],
      "answerIndex": 2,
      "solution": "Separate: $y\\,dy = -x\\,dx \\implies \\frac{y^2}{2} = -\\frac{x^2}{2} + C_1 \\implies x^2 + y^2 = C$. Plugging $(3, 4)$ gives $C = 9 + 16 = 25$. At $x = 4$, $16 + y^2 = 25 \\implies y = 3.00$.",
      "calculatorTip": "Recognize $dy/dx = -x/y$ immediately as circles $x^2 + y^2 = R^2$, so $R = \\sqrt{3^2+4^2} = 5$.",
      "trap": "Choice A ($5.00$) reports the radius $R$ instead of $y(4)$; Choice B ($\\sqrt{14}$) uses $25 - 11$; Choice D ($\\sqrt{7}$) uses $16 - 9$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Separable"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Separable ODE",
        "Implicit Circle"
      ],
      "variantGroupId": "w2m3-de-sep-03"
    },
    {
      "id": "w2m3-034",
      "number": 34,
      "subtopic": "First-Order ODEs: Separable",
      "category": "Computation",
      "twistType": "Exponential Split Separation",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "Solve $\\dfrac{dy}{dx} = e^{2x - y}$ given $y(0) = 0$, and compute $y(1)$ to three decimal places.",
      "choices": [
        "$0.717$",
        "$1.434$",
        "$1.000$",
        "$2.000$"
      ],
      "answerIndex": 1,
      "solution": "Split $e^{2x - y} = e^{2x} e^{-y}$, then separate: $e^y\\,dy = e^{2x}\\,dx \\implies e^y = \\frac{1}{2}e^{2x} + C$. At $(0,0)$, $1 = \\frac{1}{2} + C \\implies C = \\frac{1}{2}$. Thus $y(1) = \\ln\\!\\left(\\frac{e^2 + 1}{2}\\right) \\approx 1.434$.",
      "calculatorTip": "Rewrite $e^{ax + by} = e^{ax} e^{by}$ to separate exponents cleanly; check `ln((e^2+1)/2) = 1.434`.",
      "trap": "Choice C forgets the $\\frac{1}{2}$ from $\\int e^{2x}\\,dx$ and sets $C=0$; Choice D uses $e^y = e^{2x}$; Choice A divides by $2$ outside the $\\ln$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Separable"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Separable ODE",
        "Exponential Split"
      ],
      "variantGroupId": "w2m3-de-sep-04"
    },
    {
      "id": "w2m3-035",
      "number": 35,
      "subtopic": "First-Order ODEs: Separable",
      "category": "Computation",
      "twistType": "Logistic Growth Separation",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "A population obeys $\\dfrac{dy}{dt} = 2y\\!\\left(1 - \\dfrac{y}{4}\\right)$ with $y(0) = 1$. Find $y(1)$.",
      "choices": [
        "$3.524$",
        "$2.845$",
        "$1.422$",
        "$2.000$"
      ],
      "answerIndex": 1,
      "solution": "Use partial fractions: $\\left(\\frac{1}{y} + \\frac{1}{4 - y}\\right)dy = 2\\,dt \\implies \\ln\\left|\\frac{y}{4 - y}\\right| = 2t + C_1$. With $y(0) = 1$, $\\frac{y}{4 - y} = \\frac{1}{3}e^{2t}$, giving $y(t) = \\frac{4}{1 + 3e^{-2t}}$. At $t = 1$, $y(1) = \\frac{4}{1 + 3e^{-2}} \\approx 2.845$.",
      "calculatorTip": "For logistic $y' = r y(1 - y/K)$, use the shortcut $y(t) = \\frac{K}{1 + \\left(\\frac{K}{y_0}-1\\right)e^{-rt}}$.",
      "trap": "Choice D forgets the factor $2$ in $e^{-2t}$ and evaluates $4/(1+3e^{-1}) \\approx 1.90$ or guesses half of $K$; Choice A uses $e^{-2t}$ with wrong initial ratio; Choice C halves the answer.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Separable"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Separable ODE",
        "Logistic Equation"
      ],
      "variantGroupId": "w2m3-de-sep-05"
    },
    {
      "id": "w2m3-036",
      "number": 36,
      "subtopic": "First-Order ODEs: Homogeneous",
      "category": "Computation",
      "twistType": "Homogeneous y = vx Classic",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "Solve $\\dfrac{dy}{dx} = \\dfrac{x + y}{x}$ with $y(1) = 0$, and evaluate $y(e)$.",
      "choices": [
        "$2.718$",
        "$0.368$",
        "$5.437$",
        "$1.000$"
      ],
      "answerIndex": 0,
      "solution": "Let $y = vx$, so $y' = v + x v'$. Then $v + x v' = 1 + v \\implies x \\frac{dv}{dx} = 1 \\implies v = \\ln x + C$. Thus $y = x(\\ln x + C)$. Since $y(1) = 0$, $C = 0$, so $y(e) = e \\ln e = e \\approx 2.718$.",
      "calculatorTip": "With $y = vx$, $v$ cancels out cleanly leaving $\\int dv = \\int dx/x$.",
      "trap": "Choice D ($1.000$) evaluates $\\ln e$ without multiplying back by $x = e$; Choice C ($2e$) adds $C=1$; Choice B ($1/e$) flips the sign.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Homogeneous"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Homogeneous ODE",
        "y = vx"
      ],
      "variantGroupId": "w2m3-de-hom-01"
    },
    {
      "id": "w2m3-037",
      "number": 37,
      "subtopic": "First-Order ODEs: Homogeneous",
      "category": "Computation",
      "twistType": "Homogeneous Quadratic Ratio",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "Solve $\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{xy}$ with $y(1) = 2$ ($x > 0, y > 0$), and find $y(e)$.",
      "choices": [
        "$3.844$",
        "$4.706$",
        "$2.718$",
        "$6.658$"
      ],
      "answerIndex": 3,
      "solution": "Set $y = vx$: $v + x v' = \\frac{1 + v^2}{v} = \\frac{1}{v} + v \\implies x \\frac{dv}{dx} = \\frac{1}{v} \\implies \\frac{v^2}{2} = \\ln x + C$. At $(1, 2)$, $v(1) = 2$, so $C = 2$. Thus $y = x\\sqrt{2\\ln x + 4}$, and $y(e) = e\\sqrt{6} \\approx 6.658$.",
      "calculatorTip": "In $v\\,dv = dx/x$, don't forget the factor of $2$ when solving $v^2/2 = \\ln x + C$!",
      "trap": "Choice B ($e\\sqrt{3}$) drops the $2$ in $2\\ln x$; Choice A ($e\\sqrt{2}$) forgets $C = 2$; Choice C uses $y = x$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Homogeneous"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Homogeneous ODE",
        "y = vx"
      ],
      "variantGroupId": "w2m3-de-hom-02"
    },
    {
      "id": "w2m3-038",
      "number": 38,
      "subtopic": "First-Order ODEs: Homogeneous",
      "category": "Computation",
      "twistType": "Homogeneous Sign Check",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "Given $(x - y)\\,dx + x\\,dy = 0$ with $y(1) = 1$, find $y(e)$.",
      "choices": [
        "$5.437$",
        "$0.000$",
        "$-2.718$",
        "$2.718$"
      ],
      "answerIndex": 1,
      "solution": "Rewrite as $\\frac{dy}{dx} = \\frac{y - x}{x} = \\frac{y}{x} - 1$. With $y = vx$, $v + x v' = v - 1 \\implies x v' = -1 \\implies v = -\\ln x + C$. Since $v(1) = 1$, $C = 1$, so $y(x) = x(1 - \\ln x)$. At $x = e$, $y(e) = e(1 - 1) = 0$.",
      "calculatorTip": "Watch the sign when moving $(x - y)\\,dx$ to the right side: $x\\,dy = (y - x)\\,dx$, NOT $(x - y)\\,dx$.",
      "trap": "Choice A ($2e$) uses $+1$ instead of $-1$; Choice D ($e$) drops $\\ln x$; Choice C ($-e$) forgets $C = 1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Homogeneous"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Homogeneous ODE",
        "Sign Trap"
      ],
      "variantGroupId": "w2m3-de-hom-03"
    },
    {
      "id": "w2m3-039",
      "number": 39,
      "subtopic": "First-Order ODEs: Homogeneous",
      "category": "Computation",
      "twistType": "Homogeneous Trig Ratio",
      "sourceTag": "Wave 2 DE — 1st-Order",
      "prompt": "Solve $\\dfrac{dy}{dx} = \\dfrac{y}{x} + \\tan\\!\\left(\\dfrac{y}{x}\\right)$ with $y(1) = \\dfrac{\\pi}{6}$, and find the smallest positive value of $y(\\sqrt{2})$.",
      "choices": [
        "$1.571$",
        "$0.555$",
        "$1.111$",
        "$0.785$"
      ],
      "answerIndex": 2,
      "solution": "Substitute $y = vx$: $v + x v' = v + \\tan v \\implies \\cot v\\,dv = \\frac{dx}{x} \\implies \\ln|\\sin v| = \\ln x + C_1 \\implies \\sin(y/x) = C x$. At $(1, \\pi/6)$, $\\sin(\\pi/6) = \\frac{1}{2} = C$. At $x = \\sqrt{2}$, $\\sin(y/\\sqrt{2}) = \\frac{\\sqrt{2}}{2} \\implies \\frac{y}{\\sqrt{2}} = \\frac{\\pi}{4} \\implies y = \\frac{\\sqrt{2}\\pi}{4} \\approx 1.111$.",
      "calculatorTip": "Use **RAD** mode: $\\int \\cot v\\,dv = \\ln|\\sin v|$, then multiply $\\pi/4$ by $x = \\sqrt{2}$.",
      "trap": "Choice D ($\\pi/4 \\approx 0.785$) forgets to multiply $v = \\pi/4$ back by $x = \\sqrt{2}$; Choice A ($\\pi/2$) uses $\\sin v = 1$; Choice B halves the answer.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Homogeneous"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Homogeneous ODE",
        "Trig Ratio"
      ],
      "variantGroupId": "w2m3-de-hom-04"
    },
    {
      "id": "w2m3-040",
      "number": 40,
      "subtopic": "First-Order ODEs: Exact",
      "category": "Computation",
      "twistType": "Exact Potential Recovery",
      "sourceTag": "Wave 2 DE — Exact",
      "prompt": "Find the particular solution of $(2xy^3 + 4x)\\,dx + (3x^2 y^2 - 2y)\\,dy = 0$ passing through $(1, 1)$.",
      "choices": [
        "$2x^2 y^3 + 2x^2 - 2y^2 = 2$",
        "$x^2 y^3 + 2x^2 - y^2 = 2$",
        "$x^2 y^3 + 4x^2 - y^2 = 4$",
        "$x^2 y^3 + 2x^2 + y^2 = 4$"
      ],
      "answerIndex": 1,
      "solution": "Check exactness: $M_y = 6xy^2 = N_x$. Integrate $M$ w.r.t. $x$: $F(x,y) = x^2 y^3 + 2x^2 + g(y)$. Since $F_y = 3x^2 y^2 + g'(y) = 3x^2 y^2 - 2y$, we get $g'(y) = -2y \\implies g(y) = -y^2$. At $(1,1)$, $1 + 2 - 1 = 2$, so **$x^2 y^3 + 2x^2 - y^2 = 2$**.",
      "calculatorTip": "Differentiate your final $F(x,y)$ w.r.t. $x$ and $y$ to verify you recover $M$ and $N$ exactly.",
      "trap": "Choice C forgets to divide $4x$ by $2$ when integrating; Choice A doubles $x^2 y^3$ and $y^2$; Choice D flips the sign of $-y^2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Exact"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exact ODE",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-ex-01"
    },
    {
      "id": "w2m3-041",
      "number": 41,
      "subtopic": "First-Order ODEs: Exact",
      "category": "Computation",
      "twistType": "Exact Mixed-Term Double Counting Trap",
      "sourceTag": "Wave 2 DE — Exact",
      "prompt": "What is the general solution of $(e^x \\sin y - 2y)\\,dx + (e^x \\cos y - 2x)\\,dy = 0$?",
      "choices": [
        "$e^x \\sin y + e^x \\cos y - 2xy = C$",
        "$e^x \\cos y - 2xy = C$",
        "$e^x \\sin y - 2xy = C$",
        "$e^x \\sin y - 4xy = C$"
      ],
      "answerIndex": 2,
      "solution": "Since $M_y = e^x \\cos y - 2 = N_x$, the ODE is exact. Integrating $M$ w.r.t. $x$ gives $F(x,y) = e^x \\sin y - 2xy + g(y)$. Differentiating w.r.t. $y$ gives $F_y = e^x \\cos y - 2x + g'(y) = N$, so $g'(y) = 0$. Thus $e^x \\sin y - 2xy = C$.",
      "calculatorTip": "Never add $\\int M\\,dx + \\int N\\,dy$ blindly—cross-terms like $-2xy$ and $e^x\\sin y$ would be double-counted!",
      "trap": "Choice D double-counts $-2xy$ into $-4xy$; Choice A double-counts $e^x\\sin y$ and $e^x\\cos y$; Choice B uses $\\cos y$ instead of $\\sin y$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Exact"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exact ODE",
        "Double-Counting Trap"
      ],
      "variantGroupId": "w2m3-de-ex-02"
    },
    {
      "id": "w2m3-042",
      "number": 42,
      "subtopic": "First-Order ODEs: Exact",
      "category": "Computation",
      "twistType": "Integrating Factor Full Solve",
      "sourceTag": "Wave 2 DE — Exact",
      "prompt": "Solve $(3xy + y^2)\\,dx + (x^2 + xy)\\,dy = 0$ by finding its integrating factor $\\mu(x) = x$.",
      "choices": [
        "$x^3 y + \\dfrac{1}{2}x^2 y^2 = C$",
        "$3x^3 y + x^2 y^2 = C$",
        "$x^3 y + x^2 y^2 = C$",
        "$x^2 y + \\dfrac{1}{2}x y^2 = C$"
      ],
      "answerIndex": 0,
      "solution": "Multiplying by $\\mu(x) = x$ gives $(3x^2 y + x y^2)\\,dx + (x^3 + x^2 y)\\,dy = 0$, which is exact ($M_y = 3x^2 + 2xy = N_x$). Integrating $M$ w.r.t. $x$ yields $F(x,y) = x^3 y + \\frac{1}{2}x^2 y^2 = C$.",
      "calculatorTip": "After multiplying by $\\mu$, verify $M_{\\text{new},y} = N_{\\text{new},x}$ before integrating!",
      "trap": "Choice C omits the $\\frac{1}{2}$ from $\\int x\\,dx$; Choice B forgets to divide $3x^2$ by $3$; Choice D forgets to multiply by $\\mu = x$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Exact"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Integrating Factor",
        "Exact ODE"
      ],
      "variantGroupId": "w2m3-de-ex-03"
    },
    {
      "id": "w2m3-043",
      "number": 43,
      "subtopic": "First-Order ODEs: Exact",
      "category": "Computation",
      "twistType": "Exactness Parameter Reverse-Solve",
      "sourceTag": "Wave 2 DE — Exact",
      "prompt": "For what value of $k$ is $(4x^3 y + k y^2)\\,dx + (x^4 + 6xy - 1)\\,dy = 0$ exact?",
      "choices": [
        "$k = 2$",
        "$k = 3$",
        "$k = 12$",
        "$k = 6$"
      ],
      "answerIndex": 1,
      "solution": "Set $M_y = N_x$: $4x^3 + 2ky = 4x^3 + 6y \\implies 2k = 6 \\implies k = 3$.",
      "calculatorTip": "Differentiate $M$ w.r.t. $y$ (so $ky^2 \\to 2ky$) and equate directly to $N_x$.",
      "trap": "Choice D ($k=6$) forgets the exponent $2$ brought down from $y^2$; Choice A ($k=2$) divides $6$ by $3$; Choice C multiplies $6 \\times 2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Exact"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exactness Test",
        "Parameter Solve"
      ],
      "variantGroupId": "w2m3-de-ex-04"
    },
    {
      "id": "w2m3-044",
      "number": 44,
      "subtopic": "First-Order ODEs: Exact",
      "category": "Concept/Twist",
      "twistType": "Exact Differential Grouping",
      "sourceTag": "Wave 2 DE — Exact",
      "prompt": "The expression $\\dfrac{y\\,dx - x\\,dy}{y^2}$ is the exact differential of which function?",
      "choices": [
        "$\\dfrac{x}{y}$",
        "$\\dfrac{y}{x}$",
        "$\\tan^{-1}\\!\\left(\\dfrac{y}{x}\\right)$",
        "$\\ln\\!\\left(\\dfrac{x}{y}\\right)$"
      ],
      "answerIndex": 0,
      "solution": "By the quotient rule, $d\\!\\left(\\frac{x}{y}\\right) = \\frac{y\\,dx - x\\,dy}{y^2}$. (By contrast, $d(y/x) = \\frac{x\\,dy - y\\,dx}{x^2}$ and $d(\\tan^{-1}(y/x)) = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}$.)",
      "calculatorTip": "Memorize the three quotient-rule differentials: $d(x/y)$, $d(y/x)$, and $d(\\tan^{-1}(y/x))$.",
      "trap": "Choice B has $x^2$ in the denominator and opposite numerator signs; Choice D gives $\\frac{dx}{x} - \\frac{dy}{y}$; Choice C has $x^2 + y^2$ in the denominator.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Exact"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exact Differentials",
        "Quotient Rule"
      ],
      "variantGroupId": "w2m3-de-ex-05"
    },
    {
      "id": "w2m3-045",
      "number": 45,
      "subtopic": "First-Order ODEs: Linear",
      "category": "Computation",
      "twistType": "Linear ODE Constant-Coeff IVP",
      "sourceTag": "Wave 2 DE — 1st-Order Linear",
      "prompt": "Solve $\\dfrac{dy}{dx} + 2y = 6e^x$ with $y(0) = 1$, and evaluate $y(1)$.",
      "choices": [
        "$2.718$",
        "$5.572$",
        "$4.437$",
        "$5.301$"
      ],
      "answerIndex": 3,
      "solution": "Integrating factor is $\\mu = e^{2x}$. Multiplying gives $(e^{2x}y)' = 6e^{3x} \\implies e^{2x}y = 2e^{3x} + C \\implies y = 2e^x + C e^{-2x}$. Using $y(0) = 1$ gives $C = -1$, so $y(1) = 2e - e^{-2} \\approx 5.301$.",
      "calculatorTip": "Always check $e^{2x} \\cdot e^x = e^{3x}$ (add exponents, don't multiply!), then divide by $3$.",
      "trap": "Choice B ($2e + e^{-2}$) gets the sign of $C$ wrong; Choice A ($e$) drops the $2$ or $C$; Choice C ($2e - 1$) evaluates $e^{-2}$ as $1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Linear"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linear ODE",
        "Integrating Factor"
      ],
      "variantGroupId": "w2m3-de-lin1-01"
    },
    {
      "id": "w2m3-046",
      "number": 46,
      "subtopic": "First-Order ODEs: Linear",
      "category": "Computation",
      "twistType": "Linear ODE Leading-x Normalization",
      "sourceTag": "Wave 2 DE — 1st-Order Linear",
      "prompt": "Given $x\\dfrac{dy}{dx} + 2y = 4x^2$ with $y(1) = 2$ ($x > 0$), find $y(2)$.",
      "choices": [
        "$4.00$",
        "$5.00$",
        "$4.25$",
        "$8.25$"
      ],
      "answerIndex": 2,
      "solution": "Divide by $x$ first: $y' + \\frac{2}{x}y = 4x$. The integrating factor is $\\mu = e^{\\int (2/x)\\,dx} = x^2$. Thus $(x^2 y)' = 4x^3 \\implies x^2 y = x^4 + C$. From $y(1) = 2$, $C = 1$, so $y(x) = x^2 + \\frac{1}{x^2}$ and $y(2) = 4 + \\frac{1}{4} = 4.25$.",
      "calculatorTip": "Don't forget to divide the RHS ($4x^2 \\to 4x$) by $x$ as well when normalizing $y'$!",
      "trap": "Choice A ($4.00$) sets $C = 0$; Choice B ($5.00$) forgets to divide $C=1$ by $x^2$; Choice D forgets to divide $4x^2$ by $x$ before multiplying by $x^2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Linear"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linear ODE",
        "Leading Coefficient Trap"
      ],
      "variantGroupId": "w2m3-de-lin1-02"
    },
    {
      "id": "w2m3-047",
      "number": 47,
      "subtopic": "First-Order ODEs: Linear",
      "category": "Computation",
      "twistType": "Linear ODE Trig Integrating Factor",
      "sourceTag": "Wave 2 DE — 1st-Order Linear",
      "prompt": "Solve $\\dfrac{dy}{dx} - y\\tan x = \\sec x$ with $y(0) = 1$ on $(-\\pi/2, \\pi/2)$.",
      "choices": [
        "$y = \\sec x + \\tan x$",
        "$y = (x - 1)\\sec x$",
        "$y = (x + 1)\\cos x$",
        "$y = (x + 1)\\sec x$"
      ],
      "answerIndex": 3,
      "solution": "Here $P(x) = -\\tan x$, so $\\mu(x) = e^{-\\int \\tan x\\,dx} = e^{\\ln|\\cos x|} = \\cos x$. Multiplying gives $(y\\cos x)' = \\cos x \\sec x = 1 \\implies y\\cos x = x + C$. Since $y(0) = 1$, $C = 1$, giving $y = (x+1)\\sec x$.",
      "calculatorTip": "Recall $-\\int \\tan x\\,dx = +\\ln|\\cos x|$, so $\\mu(x) = \\cos x$ (not $\\sec x$!).",
      "trap": "Choice C forgets to divide by $\\cos x$ at the end; Choice A uses $\\mu = \\sec x$ (wrong sign); Choice B gets $C = -1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Linear"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linear ODE",
        "Trig Integrating Factor"
      ],
      "variantGroupId": "w2m3-de-lin1-03"
    },
    {
      "id": "w2m3-048",
      "number": 48,
      "subtopic": "First-Order ODEs: Linear",
      "category": "Computation",
      "twistType": "Linear ODE Clean Cancellation",
      "sourceTag": "Wave 2 DE — 1st-Order Linear",
      "prompt": "Solve $\\dfrac{dy}{dx} + \\dfrac{y}{x} = \\dfrac{\\sin x}{x}$ with $y\\!\\left(\\dfrac{\\pi}{2}\\right) = \\dfrac{2}{\\pi}$, and find $y(\\pi)$.",
      "choices": [
        "$\\dfrac{2}{\\pi}$",
        "$0$",
        "$\\dfrac{1}{\\pi}$",
        "$-\\dfrac{1}{\\pi}$"
      ],
      "answerIndex": 0,
      "solution": "The integrating factor is $\\mu = x$, so $(xy)' = \\sin x \\implies xy = -\\cos x + C$. Plugging $x = \\frac{\\pi}{2}, y = \\frac{2}{\\pi}$ gives $1 = 0 + C \\implies C = 1$. At $x = \\pi$, $\\pi\\,y(\\pi) = -\\cos\\pi + 1 = 2 \\implies y(\\pi) = \\frac{2}{\\pi}$.",
      "calculatorTip": "Notice $(xy)' = x y' + y$ directly—multiply the whole equation by $x$!",
      "trap": "Choice B uses $+\\cos x$ instead of $-\\cos x$; Choice C sets $C = 0$; Choice D drops $+C$ and gets $-\\cos\\pi$ wrong.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Linear"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linear ODE",
        "Product Rule"
      ],
      "variantGroupId": "w2m3-de-lin1-04"
    },
    {
      "id": "w2m3-049",
      "number": 49,
      "subtopic": "First-Order ODEs: Linear",
      "category": "Concept/Twist",
      "twistType": "Superposition in 1st-Order Linear ODE",
      "sourceTag": "Wave 2 DE — 1st-Order Linear",
      "prompt": "If $y_1(x)$ and $y_2(x)$ are two distinct solutions of $y' + P(x)y = Q(x)$ (with $Q(x) \\ne 0$), what does their difference $u(x) = y_1(x) - y_2(x)$ satisfy?",
      "choices": [
        "The Bernoulli equation $u' + P(x)u = Q(x)u^2$",
        "The same nonhomogeneous equation $u' + P(x)u = Q(x)$",
        "The doubled equation $u' + P(x)u = 2Q(x)$",
        "The homogeneous equation $u' + P(x)u = 0$"
      ],
      "answerIndex": 3,
      "solution": "By linearity, $(y_1 - y_2)' + P(x)(y_1 - y_2) = Q(x) - Q(x) = 0$. Thus the difference of any two solutions to a linear nonhomogeneous ODE always solves the **homogeneous** ODE.",
      "calculatorTip": "Subtracting two solutions cancels $Q(x)$, leaving $u' + P(x)u = 0$.",
      "trap": "Choice B forgets that $Q(x) - Q(x) = 0$; Choice C adds instead of subtracting; Choice A invents nonlinearity.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Linear"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linearity",
        "Superposition Principle"
      ],
      "variantGroupId": "w2m3-de-lin1-05"
    },
    {
      "id": "w2m3-050",
      "number": 50,
      "subtopic": "First-Order ODEs: Bernoulli & Substitution",
      "category": "Computation",
      "twistType": "Bernoulli n=2 Solve",
      "sourceTag": "Wave 2 DE — Bernoulli",
      "prompt": "Solve the Bernoulli equation $\\dfrac{dy}{dx} + y = e^{-x} y^2$ with $y(0) = 1$, and evaluate $y(1)$.",
      "choices": [
        "$0.736$",
        "$0.368$",
        "$1.543$",
        "$0.648$"
      ],
      "answerIndex": 3,
      "solution": "Divide by $y^2$ and set $v = y^{-1}$, so $v' = -y^{-2} y'$. The ODE becomes $-v' + v = e^{-x} \\implies v' - v = -e^{-x}$. With $\\mu = e^{-x}$, $(e^{-x}v)' = -e^{-2x} \\implies e^{-x}v = \\frac{1}{2}e^{-2x} + C$. At $x = 0, v = 1$, $C = \\frac{1}{2}$, so $v = \\frac{e^x + e^{-x}}{2} = \\cosh x$ and $y(1) = \\frac{1}{\\cosh(1)} \\approx 0.648$.",
      "calculatorTip": "Don't forget the minus sign in $v' = (1 - n)y^{-n} y'$ and remember to invert $y = 1/v$ at the end!",
      "trap": "Choice C ($1.543 = \\cosh 1$) forgets to invert $v$ back to $y = 1/v$; Choice B ($e^{-1}$) solves $y'+y=0$; Choice A drops $C$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Bernoulli & Substitution"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Bernoulli ODE",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-bern-01"
    },
    {
      "id": "w2m3-051",
      "number": 51,
      "subtopic": "First-Order ODEs: Bernoulli & Substitution",
      "category": "Computation",
      "twistType": "Bernoulli with Leading x",
      "sourceTag": "Wave 2 DE — Bernoulli",
      "prompt": "Solve $x\\dfrac{dy}{dx} + y = x^2 y^2$ with $y(1) = 1$, and find $y(1.5)$.",
      "choices": [
        "$2.000$",
        "$1.333$",
        "$0.750$",
        "$0.444$"
      ],
      "answerIndex": 1,
      "solution": "First divide by $x$: $y' + \\frac{1}{x}y = x y^2$. Set $v = y^{-1}$, so $v' - \\frac{1}{x}v = -x$. With $\\mu = \\frac{1}{x}$, $(v/x)' = -1 \\implies \\frac{v}{x} = -x + C$. From $y(1) = 1$, $v(1) = 1 \\implies C = 2$, so $v = 2x - x^2$ and $y(1.5) = \\frac{1}{3 - 2.25} = \\frac{4}{3} \\approx 1.333$.",
      "calculatorTip": "Normalize $y'$ to coefficient $1$ FIRST, then apply $v = y^{1-n}$ with $v' = (1-n)y^{-n}y'$.",
      "trap": "Choice C ($0.750$) reports $v(1.5)$ instead of $y = 1/v$; Choice D uses $+x$ instead of $-x$; Choice A forgets $x$ in $v/x$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Bernoulli & Substitution"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Bernoulli ODE",
        "Normalization"
      ],
      "variantGroupId": "w2m3-de-bern-02"
    },
    {
      "id": "w2m3-052",
      "number": 52,
      "subtopic": "First-Order ODEs: Bernoulli & Substitution",
      "category": "Computation",
      "twistType": "Bernoulli Fractional Power n=1/2",
      "sourceTag": "Wave 2 DE — Bernoulli",
      "prompt": "Solve $\\dfrac{dy}{dx} + 2y = 2x\\sqrt{y}$ with $y(0) = 1$, and evaluate $y(1)$.",
      "choices": [
        "$0.736$",
        "$0.271$",
        "$1.000$",
        "$0.541$"
      ],
      "answerIndex": 3,
      "solution": "Here $n = \\frac{1}{2}$, so set $v = y^{1/2}$ ($v' = \\frac{1}{2}y^{-1/2}y'$). Multiplying by $\\frac{1}{2}y^{-1/2}$ gives $v' + v = x$. With $\\mu = e^x$, $(e^x v)' = x e^x \\implies e^x v = (x - 1)e^x + C$. At $(0,1)$, $v(0) = 1 \\implies C = 2$, so $v(1) = 2e^{-1}$ and $y(1) = v(1)^2 = 4e^{-2} \\approx 0.541$.",
      "calculatorTip": "Remember $y = v^2$ (since $v = \\sqrt{y}$) at the very end!",
      "trap": "Choice A ($0.736 = 2e^{-1}$) forgets to square $v(1)$ back to $y$; Choice C forgets $x$; Choice B halves $y(1)$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Bernoulli & Substitution"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Bernoulli ODE",
        "Fractional Exponent"
      ],
      "variantGroupId": "w2m3-de-bern-03"
    },
    {
      "id": "w2m3-053",
      "number": 53,
      "subtopic": "First-Order ODEs: Bernoulli & Substitution",
      "category": "Computation",
      "twistType": "Linear-Combo u = x + y",
      "sourceTag": "Wave 2 DE — Substitution",
      "prompt": "Solve $\\dfrac{dy}{dx} = (x + y)^2$ with $y(0) = 0$, and find $y\\!\\left(\\dfrac{\\pi}{4}\\right)$.",
      "choices": [
        "$1.000$",
        "$-0.785$",
        "$0.215$",
        "$1.785$"
      ],
      "answerIndex": 2,
      "solution": "Let $u = x + y$, so $\\frac{du}{dx} = 1 + \\frac{dy}{dx} = 1 + u^2$. Separating gives $\\frac{du}{1 + u^2} = dx \\implies \\tan^{-1} u = x + C$. Since $u(0) = 0$, $C = 0 \\implies x + y = \\tan x \\implies y = \\tan x - x$. At $x = \\frac{\\pi}{4}$, $y = 1 - \\frac{\\pi}{4} \\approx 0.215$.",
      "calculatorTip": "Use **RAD** mode! And don't forget to subtract $x$ when solving $x + y = \\tan x$ for $y$.",
      "trap": "Choice A ($1.000$) gives $u = \\tan(\\pi/4)$ without subtracting $x$; Choice D adds $\\pi/4$; Choice B subtracts an extra $1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Bernoulli & Substitution"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Linear-Combo Substitution",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-sub-01"
    },
    {
      "id": "w2m3-054",
      "number": 54,
      "subtopic": "First-Order ODEs: Bernoulli & Substitution",
      "category": "Concept/Twist",
      "twistType": "Bernoulli Trivial Solution",
      "sourceTag": "Wave 2 DE — Bernoulli",
      "prompt": "When solving $y' + P(x)y = Q(x)y^n$ with $n > 1$ by dividing by $y^n$, what valid solution is temporarily discarded?",
      "choices": [
        "$y(x) = 1$ (the unit constant solution)",
        "$y(x) = x^{1-n}$",
        "$y(x) = 0$ (the trivial equilibrium solution)",
        "$y(x) = e^{-\\int P(x)\\,dx}$"
      ],
      "answerIndex": 2,
      "solution": "Dividing by $y^n$ assumes $y \\ne 0$. When $n > 1$, $y(x) \\equiv 0$ makes both $y' + P(x)y = 0$ and $Q(x)y^n = 0$, so $y = 0$ is always a valid solution that must be checked separately.",
      "calculatorTip": "Just like separable ODEs, dividing by $y^n$ can hide $y = 0$ whenever $n > 0$.",
      "trap": "Choice A does not satisfy the ODE unless $P=Q$; Choice D solves the homogeneous linear part; Choice B is a power guess.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "First-Order ODEs: Bernoulli & Substitution"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Bernoulli ODE",
        "Singular Solution"
      ],
      "variantGroupId": "w2m3-de-bern-04"
    },
    {
      "id": "w2m3-055",
      "number": 55,
      "subtopic": "Higher-Order ODEs: Characteristic Equation",
      "category": "Computation",
      "twistType": "Distinct Real Roots IVP",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "Solve $y'' - 5y' + 6y = 0$ with $y(0) = 1$ and $y'(0) = 5$, and find $y(1)$.",
      "choices": [
        "$45.48$",
        "$27.47$",
        "$12.56$",
        "$50.25$"
      ],
      "answerIndex": 0,
      "solution": "Characteristic equation $r^2 - 5r + 6 = (r - 2)(r - 3) = 0 \\implies r = 2, 3$, so $y = C_1 e^{2x} + C_2 e^{3x}$. Using $y(0) = C_1 + C_2 = 1$ and $y'(0) = 2C_1 + 3C_2 = 5$ gives $C_2 = 3, C_1 = -2$. Thus $y(1) = -2e^2 + 3e^3 \\approx 45.48$.",
      "calculatorTip": "Solve the $2\\times 2$ system for $C_1, C_2$ at $x=0$ before evaluating $e^2$ and $e^3$.",
      "trap": "Choice C uses $r = -2, -3$; Choice D swaps $C_1$ and $C_2$ ($3e^2 - 2e^3$ sign error or $2e^2 + 3e^3$); Choice B uses $C_1 = 1, C_2 = 1$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Characteristic Equation"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Characteristic Equation",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-char-01"
    },
    {
      "id": "w2m3-056",
      "number": 56,
      "subtopic": "Higher-Order ODEs: Characteristic Equation",
      "category": "Computation",
      "twistType": "Repeated Real Root IVP",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "Solve $y'' + 6y' + 9y = 0$ with $y(0) = 2$ and $y'(0) = -1$, and evaluate $y(1)$.",
      "choices": [
        "$0.0996$",
        "$140.60$",
        "$-0.2489$",
        "$0.3485$"
      ],
      "answerIndex": 3,
      "solution": "Characteristic equation $(r + 3)^2 = 0$ gives repeated root $r = -3$, so $y = (C_1 + C_2 x)e^{-3x}$. From $y(0) = 2 \\implies C_1 = 2$. Since $y' = (C_2 - 3C_1 - 3C_2 x)e^{-3x}$, $y'(0) = C_2 - 6 = -1 \\implies C_2 = 5$. Thus $y(1) = 7e^{-3} \\approx 0.3485$.",
      "calculatorTip": "For repeated root $r$, don't forget the product rule when computing $y'(0) = C_2 + r C_1$!",
      "trap": "Choice A ($2e^{-3} \\approx 0.0996$) omits $C_2 x$; Choice C ($-5e^{-3}$) sets $C_2 = -1$ without adding $3C_1$; Choice B uses $+3$ instead of $-3$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Characteristic Equation"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Repeated Roots",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-char-02"
    },
    {
      "id": "w2m3-057",
      "number": 57,
      "subtopic": "Higher-Order ODEs: Characteristic Equation",
      "category": "Computation",
      "twistType": "Complex Conjugate Roots IVP",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "Solve $y'' - 2y' + 5y = 0$ with $y(0) = 1$ and $y'(0) = 3$, and find $y(\\pi/4)$.",
      "choices": [
        "$4.387$",
        "$2.193$",
        "$1.000$",
        "$0.456$"
      ],
      "answerIndex": 1,
      "solution": "Roots of $r^2 - 2r + 5 = 0$ are $r = 1 \\pm 2j$, so $y = e^x(C_1\\cos 2x + C_2\\sin 2x)$. From $y(0) = 1 \\implies C_1 = 1$. Differentiating gives $y'(0) = C_1 + 2C_2 = 3 \\implies C_2 = 1$. At $x = \\pi/4$, $\\cos(\\pi/2) = 0$ and $\\sin(\\pi/2) = 1$, so $y(\\pi/4) = e^{\\pi/4} \\approx 2.193$.",
      "calculatorTip": "In $y'(0) = \\alpha C_1 + \\beta C_2$, remember both $\\alpha$ and $\\beta$! Use **RAD** mode.",
      "trap": "Choice D ($e^{-\\pi/4} \\approx 0.456$) flips the sign of $\\alpha = 1$; Choice C drops $e^x$; Choice A doubles $C_2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Characteristic Equation"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Complex Roots",
        "IVP"
      ],
      "variantGroupId": "w2m3-de-char-03"
    },
    {
      "id": "w2m3-058",
      "number": 58,
      "subtopic": "Higher-Order ODEs: Cauchy-Euler",
      "category": "Computation",
      "twistType": "Cauchy-Euler Repeated Root",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "Solve the Cauchy–Euler ODE $x^2 y'' - 3x y' + 4y = 0$ with $y(1) = 2$ and $y'(1) = 6$, and evaluate $y(e)$.",
      "choices": [
        "$7.39$",
        "$14.78$",
        "$29.56$",
        "$22.17$"
      ],
      "answerIndex": 2,
      "solution": "Try $y = x^m$: $m(m-1) - 3m + 4 = m^2 - 4m + 4 = (m - 2)^2 = 0$, giving repeated root $m = 2$. Thus $y = (C_1 + C_2 \\ln x)x^2$. From $y(1) = 2$, $C_1 = 2$; from $y'(1) = 2C_1 + C_2 = 6$, $C_2 = 2$. At $x = e$, $y(e) = (2 + 2\\ln e)e^2 = 4e^2 \\approx 29.56$.",
      "calculatorTip": "For a repeated Cauchy–Euler root $m$, the second independent solution is $x^m \\ln x$ (NOT $x^{m+1}$!).",
      "trap": "Choice B ($2e^2$) sets $C_2 = 0$; Choice D ($3e^2$) uses $C_2 = 1$; Choice A ($e^2$) uses $C_1 = 1, C_2 = 0$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Cauchy-Euler"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Cauchy-Euler",
        "Repeated Root"
      ],
      "variantGroupId": "w2m3-de-ce-01"
    },
    {
      "id": "w2m3-059",
      "number": 59,
      "subtopic": "Higher-Order ODEs: Cauchy-Euler",
      "category": "Concept/Twist",
      "twistType": "Cauchy-Euler Complex Roots",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "What is the general solution of $x^2 y'' + x y' + 4y = 0$ for $x > 0$?",
      "choices": [
        "$y = C_1 x^2 + C_2 x^{-2}$",
        "$y = C_1 \\cos(2\\ln x) + C_2 \\sin(2\\ln x)$",
        "$y = C_1 \\cos(2x) + C_2 \\sin(2x)$",
        "$y = C_1 \\cos(4\\ln x) + C_2 \\sin(4\\ln x)$"
      ],
      "answerIndex": 1,
      "solution": "The auxiliary equation is $m(m - 1) + m + 4 = m^2 + 4 = 0 \\implies m = \\pm 2j$. For complex Cauchy–Euler roots $\\alpha \\pm j\\beta$, the solution is $x^\\alpha [C_1\\cos(\\beta\\ln x) + C_2\\sin(\\beta\\ln x)]$, here with $\\alpha = 0, \\beta = 2$.",
      "calculatorTip": "Substituting $x = e^t$ turns $x^2 y'' + xy' + 4y = 0$ into $y_{tt} + 4y = 0$, whose solution in $t = \\ln x$ is $\\cos(2\\ln x), \\sin(2\\ln x)$.",
      "trap": "Choice C forgets $t = \\ln x$ and writes $\\cos(2x)$; Choice A uses real roots $\\pm 2$; Choice D forgets to take $\\sqrt{4} = 2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Cauchy-Euler"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Cauchy-Euler",
        "Complex Roots"
      ],
      "variantGroupId": "w2m3-de-ce-02"
    },
    {
      "id": "w2m3-060",
      "number": 60,
      "subtopic": "Higher-Order ODEs: Characteristic Equation",
      "category": "Concept/Twist",
      "twistType": "Zero Root Constant Term",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "What is the general solution of $y''' - y' = 0$?",
      "choices": [
        "$y = C_1 e^x + C_2 e^{-x}$",
        "$y = C_1 + C_2 e^x + C_3 e^{-x}$",
        "$y = (C_1 + C_2 x)e^x + C_3 e^{-x}$",
        "$y = C_1 + C_2 \\cos x + C_3 \\sin x$"
      ],
      "answerIndex": 1,
      "solution": "The characteristic equation is $r^3 - r = r(r - 1)(r + 1) = 0$, with roots $r = 0, 1, -1$. The root $r = 0$ contributes $C_1 e^{0\\cdot x} = C_1$, giving $y = C_1 + C_2 e^x + C_3 e^{-x}$.",
      "calculatorTip": "Never divide out $r$ from $r^3 - r = 0$ without keeping the root $r = 0$ (which gives the constant $C_1$!).",
      "trap": "Choice A drops the $r = 0$ constant $C_1$; Choice D confuses $r^2 - 1$ with $r^2 + 1$; Choice C invents a repeated root.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Characteristic Equation"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Characteristic Equation",
        "Zero Root"
      ],
      "variantGroupId": "w2m3-de-char-04"
    },
    {
      "id": "w2m3-061",
      "number": 61,
      "subtopic": "Higher-Order ODEs: Characteristic Equation",
      "category": "Computation",
      "twistType": "Fourth-Order Mixed Roots",
      "sourceTag": "Wave 2 DE — Higher-Order",
      "prompt": "Which function is the general solution of $y^{(4)} - 16y = 0$?",
      "choices": [
        "$y = C_1 e^{2x} + C_2 e^{-2x}$",
        "$y = (C_1 + C_2 x)e^{2x} + (C_3 + C_4 x)e^{-2x}$",
        "$y = C_1 e^{2x} + C_2 e^{-2x} + C_3 \\cos(2x) + C_4 \\sin(2x)$",
        "$y = C_1 \\cos(2x) + C_2 \\sin(2x) + C_3 x\\cos(2x) + C_4 x\\sin(2x)$"
      ],
      "answerIndex": 2,
      "solution": "Factor $r^4 - 16 = (r^2 - 4)(r^2 + 4) = 0$, giving two real roots $r = \\pm 2$ and two imaginary roots $r = \\pm 2j$. Combining all four gives $C_1 e^{2x} + C_2 e^{-2x} + C_3\\cos(2x) + C_4\\sin(2x)$.",
      "calculatorTip": "Factor $r^4 - a^4 = (r^2 - a^2)(r^2 + a^2)$ so you don't miss the $\\pm ja$ complex pair!",
      "trap": "Choice B is for $(r^2 - 4)^2 = 0$; Choice A misses the complex roots $\\pm 2j$; Choice D is for $(r^2 + 4)^2 = 0$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Higher-Order ODEs: Characteristic Equation"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Fourth-Order ODE",
        "Complex Roots"
      ],
      "variantGroupId": "w2m3-de-char-05"
    },
    {
      "id": "w2m3-062",
      "number": 62,
      "subtopic": "Wronskian & Linear Independence",
      "category": "Computation",
      "twistType": "April 2026 Lead: Wronskian of sin & cos",
      "sourceTag": "Wave 2 DE — April 2026 Lead",
      "prompt": "Compute the Wronskian $W(\\sin x, \\cos x)$.",
      "choices": [
        "$0$",
        "$1$",
        "$\\sin^2 x - \\cos^2 x$",
        "$-1$"
      ],
      "answerIndex": 3,
      "solution": "By definition, $W(y_1, y_2) = y_1 y_2' - y_2 y_1' = (\\sin x)(-\\sin x) - (\\cos x)(\\cos x) = -(\\sin^2 x + \\cos^2 x) = -1$. Since $W \\ne 0$, $\\sin x$ and $\\cos x$ are linearly independent.",
      "calculatorTip": "Watch the order of arguments: $W(\\sin x, \\cos x) = -1$, whereas $W(\\cos x, \\sin x) = +1$!",
      "trap": "Choice B ($+1$) swaps the columns of the Wronskian determinant; Choice C drops a minus sign; Choice A wrongly claims linear dependence.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Wronskian & Linear Independence"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Wronskian",
        "April 2026 Lead"
      ],
      "variantGroupId": "w2m3-de-wron-01"
    },
    {
      "id": "w2m3-063",
      "number": 63,
      "subtopic": "Wronskian & Linear Independence",
      "category": "Computation",
      "twistType": "Wronskian of Repeated-Root Pair",
      "sourceTag": "Wave 2 DE — Wronskian",
      "prompt": "Find the Wronskian $W(e^{3x}, x e^{3x})$.",
      "choices": [
        "$3e^{6x}$",
        "$0$",
        "$e^{6x}$",
        "$x e^{6x}$"
      ],
      "answerIndex": 2,
      "solution": "With $y_1 = e^{3x}$ ($y_1' = 3e^{3x}$) and $y_2 = x e^{3x}$ ($y_2' = (1 + 3x)e^{3x}$), $W = e^{3x}(1 + 3x)e^{3x} - x e^{3x}(3e^{3x}) = e^{6x}$.",
      "calculatorTip": "The $3x e^{6x}$ terms cancel cleanly, leaving $e^{6x} \\ne 0$ for all $x$.",
      "trap": "Choice A ($3e^{6x}$) forgets the $1$ in $(1+3x)$ or misapplies the product rule; Choice B guesses $0$; Choice D leaves $x$ uncancelled.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Wronskian & Linear Independence"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Wronskian",
        "Repeated Root"
      ],
      "variantGroupId": "w2m3-de-wron-02"
    },
    {
      "id": "w2m3-064",
      "number": 64,
      "subtopic": "Wronskian & Linear Independence",
      "category": "Computation",
      "twistType": "Wronskian Evaluation at x = 0",
      "sourceTag": "Wave 2 DE — Wronskian",
      "prompt": "What is the value of the Wronskian $W(e^{2x}, e^{-x})$ at $x = 0$?",
      "choices": [
        "$1$",
        "$-1$",
        "$-3$",
        "$3$"
      ],
      "answerIndex": 2,
      "solution": "$W(e^{2x}, e^{-x}) = e^{2x}(-e^{-x}) - e^{-x}(2e^{2x}) = -3e^x$. Evaluating at $x = 0$ gives $W(0) = -3$.",
      "calculatorTip": "Compute $W(0) = y_1(0)y_2'(0) - y_2(0)y_1'(0) = (1)(-1) - (1)(2) = -3$ directly at $x = 0$!",
      "trap": "Choice D ($3$) reverses the determinant subtraction; Choice B ($-1$) adds $2 + (-1)$ instead of $-1 - 2$; Choice A drops the derivatives.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Wronskian & Linear Independence"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Wronskian",
        "Determinant"
      ],
      "variantGroupId": "w2m3-de-wron-03"
    },
    {
      "id": "w2m3-065",
      "number": 65,
      "subtopic": "Wronskian & Linear Independence",
      "category": "Concept/Twist",
      "twistType": "Abel's Theorem Wronskian Decay",
      "sourceTag": "Wave 2 DE — Wronskian",
      "prompt": "For ANY two solutions $y_1, y_2$ of $y'' + 4y' + 7y = 0$ with $W(0) = 5$, what is $W(x)$ by **Abel's formula**?",
      "choices": [
        "$5$",
        "$5e^{-7x}$",
        "$5e^{4x}$",
        "$5e^{-4x}$"
      ],
      "answerIndex": 3,
      "solution": "Abel's theorem states that for $y'' + p(x)y' + q(x)y = 0$, $W(x) = W(x_0)e^{-\\int_{x_0}^x p(t)\\,dt}$. Here $p(x) = 4$ and $W(0) = 5$, so $W(x) = 5e^{-4x}$.",
      "calculatorTip": "Abel's formula depends ONLY on the $y'$ coefficient $p(x)$—never on $q(x)$!",
      "trap": "Choice C drops the minus sign in $e^{-\\int p(x)\\,dx}$; Choice B uses $q(x) = 7$ instead of $p(x) = 4$; Choice A assumes $W$ is constant.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Wronskian & Linear Independence"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Wronskian",
        "Abel's Formula"
      ],
      "variantGroupId": "w2m3-de-wron-04"
    },
    {
      "id": "w2m3-066",
      "number": 66,
      "subtopic": "Wronskian & Linear Independence",
      "category": "Concept/Twist",
      "twistType": "Linear Dependence Wronskian Criterion",
      "sourceTag": "Wave 2 DE — Wronskian",
      "prompt": "If $y_1$ and $y_2$ are two solutions of a linear homogeneous 2nd-order ODE $y'' + p(x)y' + q(x)y = 0$ (with $p, q$ continuous on $I$), what does $W(y_1, y_2)(x_0) = 0$ at a single point $x_0 \\in I$ imply?",
      "choices": [
        "The ODE must have constant coefficients",
        "$y_1$ and $y_2$ are linearly independent except at $x = x_0$",
        "$W(x) \\equiv 0$ everywhere on $I$, and $y_1, y_2$ are linearly dependent",
        "Both $y_1(x_0)$ and $y_2(x_0)$ must equal $0$"
      ],
      "answerIndex": 2,
      "solution": "By Abel's theorem, $W(x) = W(x_0)e^{-\\int_{x_0}^x p(t)\\,dt}$. Since the exponential is never zero, $W(x_0) = 0$ forces $W(x) \\equiv 0$ on the entire interval $I$, meaning $y_1, y_2$ are **linearly dependent**.",
      "calculatorTip": "For solutions of a linear homogeneous ODE on an interval, the Wronskian is either identically zero everywhere or never zero anywhere.",
      "trap": "Choice B treats $W(x_0)=0$ as a local fluke (which can happen for arbitrary non-ODE functions, but NEVER for ODE solutions on $I$); Choices A and D are false.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Wronskian & Linear Independence"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Wronskian",
        "Linear Independence"
      ],
      "variantGroupId": "w2m3-de-wron-05"
    },
    {
      "id": "w2m3-067",
      "number": 67,
      "subtopic": "Nonhomogeneous ODEs: Particular Solutions",
      "category": "Computation",
      "twistType": "Undetermined Coefficients Exponential",
      "sourceTag": "Wave 2 DE — Nonhomogeneous",
      "prompt": "Find a particular solution $y_p$ of $y'' - y = 4e^{3x}$.",
      "choices": [
        "$y_p = \\dfrac{1}{2}e^{3x}$",
        "$y_p = 4e^{3x}$",
        "$y_p = \\dfrac{1}{2}x e^{3x}$",
        "$y_p = \\dfrac{4}{3}e^{3x}$"
      ],
      "answerIndex": 0,
      "solution": "Since $r = 3$ is not a root of $r^2 - 1 = 0$, try $y_p = A e^{3x}$. Substituting gives $(9A - A)e^{3x} = 8A e^{3x} = 4e^{3x} \\implies A = \\frac{1}{2}$.",
      "calculatorTip": "Shortcut for $P(D)y = k e^{ax}$ when $P(a) \\ne 0$: $y_p = \\frac{k}{P(a)} e^{ax} = \\frac{4}{3^2 - 1}e^{3x} = \\frac{1}{2}e^{3x}$!",
      "trap": "Choice B skips dividing by $P(3) = 8$; Choice D divides by $3$ instead of $8$; Choice C unnecessarily multiplies by $x$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Nonhomogeneous ODEs: Particular Solutions"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Undetermined Coefficients",
        "Particular Solution"
      ],
      "variantGroupId": "w2m3-de-nh-01"
    },
    {
      "id": "w2m3-068",
      "number": 68,
      "subtopic": "Nonhomogeneous ODEs: Particular Solutions",
      "category": "Computation",
      "twistType": "Undetermined Coefficients Resonance",
      "sourceTag": "Wave 2 DE — Nonhomogeneous",
      "prompt": "Find a particular solution $y_p$ of $y'' + 4y = 12\\sin(2x)$.",
      "choices": [
        "$y_p = 3x\\cos(2x)$",
        "$y_p = -3\\sin(2x)$",
        "$y_p = -3x\\cos(2x)$",
        "$y_p = 3x\\sin(2x)$"
      ],
      "answerIndex": 2,
      "solution": "Because $\\sin(2x)$ solves the homogeneous equation $y'' + 4y = 0$, try $y_p = x(A\\cos 2x + B\\sin 2x)$. Then $y_p'' + 4y_p = -4A\\sin 2x + 4B\\cos 2x = 12\\sin 2x \\implies A = -3, B = 0$, so $y_p = -3x\\cos(2x)$.",
      "calculatorTip": "For $y'' + \\omega^2 y = k\\sin(\\omega x)$, resonance shifts phase by $90^\\circ$ to $- \\frac{k}{2\\omega} x\\cos(\\omega x)$.",
      "trap": "Choice D keeps $\\sin(2x)$ instead of shifting to $\\cos(2x)$; Choice B omits $x$ (which gives $0$); Choice A misses the minus sign.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Nonhomogeneous ODEs: Particular Solutions"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Undetermined Coefficients",
        "Resonance"
      ],
      "variantGroupId": "w2m3-de-nh-02"
    },
    {
      "id": "w2m3-069",
      "number": 69,
      "subtopic": "Nonhomogeneous ODEs: Particular Solutions",
      "category": "Computation",
      "twistType": "Polynomial Trial Constant Term Trap",
      "sourceTag": "Wave 2 DE — Nonhomogeneous",
      "prompt": "Determine the particular solution $y_p$ of $y'' - 3y' + 2y = 4x$.",
      "choices": [
        "$y_p = 2x$",
        "$y_p = 4x + 6$",
        "$y_p = 2x + 3$",
        "$y_p = 2x - 3$"
      ],
      "answerIndex": 2,
      "solution": "Try a full 1st-degree polynomial $y_p = Ax + B$. Substituting gives $-3A + 2(Ax + B) = 2Ax + (2B - 3A) = 4x$. Matching coefficients gives $2A = 4 \\implies A = 2$ and $2B - 6 = 0 \\implies B = 3$, so $y_p = 2x + 3$.",
      "calculatorTip": "Always include lower-degree terms ($+B$) in polynomial trials even when the RHS has only $4x$!",
      "trap": "Choice A ($2x$) omits $+B$ and leaves a leftover $-6$; Choice D gets the sign of $B$ wrong; Choice B forgets to divide by $2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Nonhomogeneous ODEs: Particular Solutions"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Undetermined Coefficients",
        "Polynomial Trial"
      ],
      "variantGroupId": "w2m3-de-nh-03"
    },
    {
      "id": "w2m3-070",
      "number": 70,
      "subtopic": "Nonhomogeneous ODEs: Particular Solutions",
      "category": "Computation",
      "twistType": "Variation of Parameters sec(x)",
      "sourceTag": "Wave 2 DE — Nonhomogeneous",
      "prompt": "Using Variation of Parameters, find a particular solution $y_p$ of $y'' + y = \\sec x$ on $(-\\pi/2, \\pi/2)$.",
      "choices": [
        "$y_p = \\cos x \\ln(\\cos x) + x\\sin x$",
        "$y_p = \\cos x \\ln(\\sec x) + x\\sin x$",
        "$y_p = -\\cos x \\ln(\\cos x) + x\\sin x$",
        "$y_p = x\\cos x + \\sin x \\ln(\\sin x)$"
      ],
      "answerIndex": 0,
      "solution": "With $y_1 = \\cos x, y_2 = \\sin x$, $W = 1$. Then $u_1' = -\\sin x \\sec x = -\\tan x \\implies u_1 = \\ln(\\cos x)$ and $u_2' = \\cos x \\sec x = 1 \\implies u_2 = x$. Hence $y_p = \\cos x \\ln(\\cos x) + x\\sin x$.",
      "calculatorTip": "Recall $\\int (-\\tan x)\\,dx = +\\ln|\\cos x|$ (since $\\int \\tan x\\,dx = -\\ln|\\cos x|$).",
      "trap": "Choice C uses $-\\ln(\\cos x) = \\ln(\\sec x)$ with a sign error; Choice B mixes up the sign of $\\int -\\tan x\\,dx$; Choice D swaps $\\cos x$ and $\\sin x$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Nonhomogeneous ODEs: Particular Solutions"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Variation of Parameters",
        "Nonhomogeneous ODE"
      ],
      "variantGroupId": "w2m3-de-nh-04"
    },
    {
      "id": "w2m3-071",
      "number": 71,
      "subtopic": "Nonhomogeneous ODEs: Particular Solutions",
      "category": "Computation",
      "twistType": "Variation of Parameters Repeated Root",
      "sourceTag": "Wave 2 DE — Nonhomogeneous",
      "prompt": "Find a particular solution $y_p$ of $y'' - 2y' + y = \\dfrac{e^x}{x}$ ($x > 0$).",
      "choices": [
        "$y_p = e^x \\ln x$",
        "$y_p = -x e^x \\ln x$",
        "$y_p = x^2 e^x \\ln x$",
        "$y_p = x e^x \\ln x$"
      ],
      "answerIndex": 3,
      "solution": "With $y_1 = e^x, y_2 = x e^x$, $W = e^{2x}$. By Variation of Parameters, $u_1' = -\\frac{x e^x (e^x/x)}{e^{2x}} = -1 \\implies u_1 = -x$ and $u_2' = \\frac{e^x (e^x/x)}{e^{2x}} = \\frac{1}{x} \\implies u_2 = \\ln x$. Thus $y_p = -x e^x + x e^x \\ln x$, and since $-x e^x$ is part of $y_c$, the simplified particular solution is $y_p = x e^x \\ln x$.",
      "calculatorTip": "Any part of $y_p$ that duplicates $y_c$ (like $-x e^x$) can be absorbed into $C_2 x e^x$.",
      "trap": "Choice A drops the factor $x$ from $y_2 = x e^x$; Choice C adds an extra $x$; Choice B flips the sign of $u_2'$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Nonhomogeneous ODEs: Particular Solutions"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Variation of Parameters",
        "Repeated Root"
      ],
      "variantGroupId": "w2m3-de-nh-05"
    },
    {
      "id": "w2m3-072",
      "number": 72,
      "subtopic": "Nonhomogeneous ODEs: Particular Solutions",
      "category": "Concept/Twist",
      "twistType": "Variation of Parameters Leading Coeff Trap",
      "sourceTag": "Wave 2 DE — Nonhomogeneous",
      "prompt": "When applying Variation of Parameters to $2y'' + 4y' + 2y = e^{-x}$, what must you do **before** plugging $g(x)$ into $u_1' = -y_2 g(x)/W$?",
      "choices": [
        "Nothing—$g(x) = e^{-x}$ works directly",
        "Multiply $W$ by $2$ and keep $g(x) = e^{-x}$",
        "Replace $g(x)$ by $2e^{-x}$",
        "Divide the entire ODE by $2$ so $g(x) = \\frac{1}{2}e^{-x}$"
      ],
      "answerIndex": 3,
      "solution": "The standard Variation of Parameters formulas require the normalized form $y'' + p(x)y' + q(x)y = g(x)$ with leading coefficient $1$. Dividing by $2$ gives $g(x) = \\frac{1}{2}e^{-x}$.",
      "calculatorTip": "Always normalize the leading coefficient of $y''$ to $1$ before reading $g(x)$ in Variation of Parameters!",
      "trap": "Choices A, B, and C all produce a wrong constant factor (off by $2$ or $4$) in $y_p$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Nonhomogeneous ODEs: Particular Solutions"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Variation of Parameters",
        "Normalization Trap"
      ],
      "variantGroupId": "w2m3-de-nh-06"
    },
    {
      "id": "w2m3-073",
      "number": 73,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Computation",
      "twistType": "First Shifting Theorem s -> s - a",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Find the Laplace transform $\\mathcal{L}\\{t^3 e^{-2t}\\}$.",
      "choices": [
        "$\\dfrac{6}{(s + 2)^4}$",
        "$\\dfrac{3}{(s + 2)^4}$",
        "$\\dfrac{6}{(s + 2)^3}$",
        "$\\dfrac{6}{(s - 2)^4}$"
      ],
      "answerIndex": 0,
      "solution": "Since $\\mathcal{L}\\{t^n\\} = \\frac{n!}{s^{n+1}}$, we have $\\mathcal{L}\\{t^3\\} = \\frac{3!}{s^4} = \\frac{6}{s^4}$. Multiplying by $e^{-2t}$ shifts $s \\to s + 2$, giving $\\frac{6}{(s + 2)^4}$.",
      "calculatorTip": "Remember: $e^{at}$ shifts $s \\to s - a$ (so $e^{-2t}$ shifts $s \\to s + 2$), and $n=3$ gives $3! = 6$ over power $n+1 = 4$.",
      "trap": "Choice D uses $s - 2$ (wrong shift sign); Choice B uses $3$ instead of $3! = 6$; Choice C uses power $3$ instead of $4$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "First Shifting"
      ],
      "variantGroupId": "w2m3-de-lap-01"
    },
    {
      "id": "w2m3-074",
      "number": 74,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Computation",
      "twistType": "Damped Cosine Laplace Transform",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Compute $\\mathcal{L}\\{e^{3t}\\cos(4t)\\}$.",
      "choices": [
        "$\\dfrac{s - 3}{(s - 3)^2 + 16}$",
        "$\\dfrac{s - 3}{(s - 3)^2 - 16}$",
        "$\\dfrac{4}{(s - 3)^2 + 16}$",
        "$\\dfrac{s + 3}{(s + 3)^2 + 16}$"
      ],
      "answerIndex": 0,
      "solution": "From $\\mathcal{L}\\{\\cos(4t)\\} = \\frac{s}{s^2 + 16}$, apply the first shifting theorem $s \\to s - 3$ everywhere (both numerator and denominator!) to get $\\frac{s - 3}{(s - 3)^2 + 16}$.",
      "calculatorTip": "Cosine puts $(s - a)$ in the numerator; sine puts $\\omega$ in the numerator.",
      "trap": "Choice C is $\\mathcal{L}\\{e^{3t}\\sin(4t)\\}$; Choice D shifts $s \\to s + 3$; Choice B uses $-16$ (which is $\\cosh$).",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "First Shifting"
      ],
      "variantGroupId": "w2m3-de-lap-02"
    },
    {
      "id": "w2m3-075",
      "number": 75,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Computation",
      "twistType": "Completing the Square Inverse Laplace",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Find the inverse Laplace transform $\\mathcal{L}^{-1}\\!\\left\\{\\dfrac{2s + 5}{s^2 + 4s + 13}\\right\\}$ ($t \\ge 0$).",
      "choices": [
        "$e^{-2t}\\!\\left(2\\cos 3t + 5\\sin 3t\\right)$",
        "$e^{2t}\\!\\left(2\\cos 3t + \\dfrac{1}{3}\\sin 3t\\right)$",
        "$e^{-2t}\\!\\left(2\\cos 3t + \\dfrac{1}{3}\\sin 3t\\right)$",
        "$e^{-2t}\\!\\left(2\\cos 3t + \\sin 3t\\right)$"
      ],
      "answerIndex": 2,
      "solution": "Complete the square: $s^2 + 4s + 13 = (s + 2)^2 + 3^2$. Rewrite the numerator in terms of $(s + 2)$: $2s + 5 = 2(s + 2) + 1 = 2(s + 2) + \\frac{1}{3}(3)$. Inverting term by term gives $e^{-2t}\\!\\left(2\\cos 3t + \\frac{1}{3}\\sin 3t\\right)$.",
      "calculatorTip": "Always divide the leftover constant ($1$) by $\\omega = 3$ so the $\\sin(3t)$ numerator matches $\\frac{\\omega}{(s+2)^2 + \\omega^2}$!",
      "trap": "Choice D forgets to divide $1$ by $\\omega = 3$; Choice B uses $e^{+2t}$; Choice A forgets to subtract $2(2)=4$ from $5$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Inverse Laplace",
        "Completing the Square"
      ],
      "variantGroupId": "w2m3-de-lap-03"
    },
    {
      "id": "w2m3-076",
      "number": 76,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Computation",
      "twistType": "Partial Fractions Inverse Laplace",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Find $\\mathcal{L}^{-1}\\!\\left\\{\\dfrac{5s - 2}{s(s + 2)}\\right\\}$ for $t \\ge 0$.",
      "choices": [
        "$-1 - 6e^{-2t}$",
        "$-1 + 6e^{-2t}$",
        "$1 + 6e^{-2t}$",
        "$-2 + 5e^{-2t}$"
      ],
      "answerIndex": 1,
      "solution": "Decompose $\\frac{5s - 2}{s(s + 2)} = \\frac{A}{s} + \\frac{B}{s + 2}$. Cover-up rule: $A = \\frac{-2}{2} = -1$ and $B = \\frac{5(-2) - 2}{-2} = \\frac{-12}{-2} = 6$. Inverting gives $-1 + 6e^{-2t}$.",
      "calculatorTip": "Use the Heaviside cover-up shortcut: plug $s=0$ for $A$ and $s=-2$ for $B$.",
      "trap": "Choice C flips the sign of $A$; Choice A flips the sign of $B$; Choice D skips partial fractions.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Inverse Laplace",
        "Partial Fractions"
      ],
      "variantGroupId": "w2m3-de-lap-04"
    },
    {
      "id": "w2m3-077",
      "number": 77,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Computation",
      "twistType": "Laplace Transform of 2nd-Order IVP",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Taking the Laplace transform of $y'' + 4y = 0$ with $y(0) = 2$ and $y'(0) = 6$ gives $Y(s) = \\mathcal{L}\\{y(t)\\}$ equal to:",
      "choices": [
        "$\\dfrac{2s^2 + 6}{s^2 + 4}$",
        "$\\dfrac{2s - 6}{s^2 + 4}$",
        "$\\dfrac{6s + 2}{s^2 + 4}$",
        "$\\dfrac{2s + 6}{s^2 + 4}$"
      ],
      "answerIndex": 3,
      "solution": "Using $\\mathcal{L}\\{y''\\} = s^2 Y(s) - s y(0) - y'(0)$, we get $s^2 Y(s) - 2s - 6 + 4Y(s) = 0 \\implies (s^2 + 4)Y(s) = 2s + 6 \\implies Y(s) = \\frac{2s + 6}{s^2 + 4}$.",
      "calculatorTip": "Remember: $y(0)$ is multiplied by $s$, while $y'(0)$ is NOT multiplied by $s$!",
      "trap": "Choice C swaps $y(0)$ and $y'(0)$; Choice B uses wrong signs; Choice A multiplies $y(0)$ by $s^2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "IVP Algebraic Form"
      ],
      "variantGroupId": "w2m3-de-lap-05"
    },
    {
      "id": "w2m3-078",
      "number": 78,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Computation",
      "twistType": "Unit Step Second Shifting",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "What is $\\mathcal{L}\\{(t - 2)^2 u(t - 2)\\}$, where $u(t - 2)$ is the unit step function?",
      "choices": [
        "$\\dfrac{2e^{2s}}{s^3}$",
        "$\\dfrac{2}{s^3}$",
        "$\\dfrac{e^{-2s}}{s^2}$",
        "$\\dfrac{2e^{-2s}}{s^3}$"
      ],
      "answerIndex": 3,
      "solution": "By the second shifting theorem, $\\mathcal{L}\\{f(t - a)u(t - a)\\} = e^{-as} F(s)$. Here $a = 2$ and $f(t) = t^2$, so $F(s) = \\frac{2}{s^3}$, giving $\\frac{2e^{-2s}}{s^3}$.",
      "calculatorTip": "Time delay by $a$ ($u(t-a)$) always multiplies the transform by $e^{-as}$ (negative exponent!).",
      "trap": "Choice A uses $+2s$ in the exponential; Choice B omits the delay factor $e^{-2s}$; Choice C transforms $t$ instead of $t^2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "Unit Step"
      ],
      "variantGroupId": "w2m3-de-lap-06"
    },
    {
      "id": "w2m3-079",
      "number": 79,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Concept/Twist",
      "twistType": "Initial Value Theorem",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "If $Y(s) = \\dfrac{3s + 7}{s^2 + 5s + 6}$, what is the initial value $y(0^+)$ using the Initial Value Theorem?",
      "choices": [
        "$0$",
        "$7$",
        "$3$",
        "$7/6$"
      ],
      "answerIndex": 2,
      "solution": "The Initial Value Theorem gives $y(0^+) = \\lim_{s \\to \\infty} s Y(s) = \\lim_{s \\to \\infty} \\frac{3s^2 + 7s}{s^2 + 5s + 6} = 3$.",
      "calculatorTip": "For $y(0^+)$, take $\\lim_{s\\to\\infty} s Y(s)$; for $y(\\infty)$, take $\\lim_{s\\to 0} s Y(s)$ (only if all poles of $sY(s)$ have negative real parts).",
      "trap": "Choice A evaluates $\\lim_{s\\to 0} sY(s) = 0$ (which is $y(\\infty)$, the Final Value); Choice D evaluates $Y(0)$; Choice B reads the constant $7$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "Initial Value Theorem"
      ],
      "variantGroupId": "w2m3-de-lap-07"
    },
    {
      "id": "w2m3-080",
      "number": 80,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Concept/Twist",
      "twistType": "Final Value Theorem Instability Trap",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Why can you **NOT** apply the Final Value Theorem $\\lim_{s \\to 0} s Y(s)$ to $Y(s) = \\dfrac{1}{s^2 + 9}$?",
      "choices": [
        "The inverse transform $y(t)$ is unbounded as $t \\to \\infty$",
        "$Y(s)$ has a zero at $s = 0$",
        "$s Y(s)$ has poles on the imaginary axis ($s = \\pm 3j$), so $\\lim_{t\\to\\infty} y(t)$ does not exist",
        "The numerator degree is smaller than the denominator degree"
      ],
      "answerIndex": 2,
      "solution": "Here $y(t) = \\frac{1}{3}\\sin(3t)$, which oscillates forever and has no limit as $t \\to \\infty$. The Final Value Theorem requires every pole of $s Y(s)$ to lie strictly in the left half-plane ($\\text{Re}(s) < 0$), whereas $\\pm 3j$ sit on the imaginary axis.",
      "calculatorTip": "Always check the poles of $s Y(s)$ BEFORE using the Final Value Theorem: any pole with $\\text{Re}(s) \\ge 0$ invalidates it!",
      "trap": "Choice B is false ($Y(0) = 1/9$); Choice D is actually required for properness; Choice A is false because $\\frac{1}{3}\\sin(3t)$ is bounded.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "Final Value Theorem Trap"
      ],
      "variantGroupId": "w2m3-de-lap-08"
    },
    {
      "id": "w2m3-081",
      "number": 81,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Concept/Twist",
      "twistType": "Frequency Differentiation Rule",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "Given $\\mathcal{L}\\{f(t)\\} = F(s)$, what is $\\mathcal{L}\\{t\\,f(t)\\}$?",
      "choices": [
        "$-F'(s)$",
        "$s F(s) - f(0)$",
        "$\\int_s^\\infty F(u)\\,du$",
        "$F'(s)$"
      ],
      "answerIndex": 0,
      "solution": "Differentiating $F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt$ w.r.t. $s$ brings down $-t$, so $F'(s) = -\\mathcal{L}\\{t\\,f(t)\\}$, hence $\\mathcal{L}\\{t\\,f(t)\\} = -F'(s)$.",
      "calculatorTip": "Multiplying by $t$ in time differentiates in $s$ with a minus sign; dividing by $t$ integrates in $s$.",
      "trap": "Choice D drops the minus sign; Choice B is $\\mathcal{L}\\{f'(t)\\}$; Choice C is $\\mathcal{L}\\{f(t)/t\\}$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "Frequency Differentiation"
      ],
      "variantGroupId": "w2m3-de-lap-09"
    },
    {
      "id": "w2m3-082",
      "number": 82,
      "subtopic": "Laplace Transforms & Inverse Laplace",
      "category": "Concept/Twist",
      "twistType": "Laplace Convolution Theorem",
      "sourceTag": "Wave 2 DE — Laplace",
      "prompt": "If $\\mathcal{L}\\{f(t)\\} = F(s)$ and $\\mathcal{L}\\{g(t)\\} = G(s)$, what is $\\mathcal{L}^{-1}\\{F(s)\\,G(s)\\}$?",
      "choices": [
        "$f(t)\\,g(t)$",
        "$(f * g)(t) = \\int_0^t f(\\tau)g(t - \\tau)\\,d\\tau$",
        "$\\int_0^t f(\\tau)g(\\tau)\\,d\\tau$",
        "$f'(t)\\,g(t) + f(t)\\,g'(t)$"
      ],
      "answerIndex": 1,
      "solution": "Multiplication in the $s$-domain corresponds to **convolution** in the $t$-domain: $\\mathcal{L}\\{(f * g)(t)\\} = F(s)G(s)$, where $(f * g)(t) = \\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau$.",
      "calculatorTip": "Never multiply $f(t)$ and $g(t)$ pointwise when inverting $F(s)G(s)$—always convolve!",
      "trap": "Choice A is the #1 Laplace trap (pointwise product); Choice C omits the $(t - \\tau)$ flip; Choice D is the product rule.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "Laplace Transforms & Inverse Laplace"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Laplace Transform",
        "Convolution Theorem"
      ],
      "variantGroupId": "w2m3-de-lap-10"
    },
    {
      "id": "w2m3-083",
      "number": 83,
      "subtopic": "DE Applications: Damping & Vibrations",
      "category": "Computation",
      "twistType": "Critical Damping Coefficient",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "A $4\\text{ kg}$ mass is attached to a spring with stiffness $k = 36\\text{ N/m}$. What damping coefficient $c$ produces **critical damping** ($m y'' + c y' + k y = 0$)?",
      "choices": [
        "$144\\text{ N}\\cdot\\text{s/m}$",
        "$12\\text{ N}\\cdot\\text{s/m}$",
        "$48\\text{ N}\\cdot\\text{s/m}$",
        "$24\\text{ N}\\cdot\\text{s/m}$"
      ],
      "answerIndex": 3,
      "solution": "Critical damping occurs when the discriminant $c^2 - 4mk = 0$, so $c_{\\text{cr}} = 2\\sqrt{mk} = 2\\sqrt{4 \\times 36} = 2(12) = 24\\text{ N}\\cdot\\text{s/m}$.",
      "calculatorTip": "Use $c_{\\text{cr}} = 2\\sqrt{mk}$ directly—no need to solve the characteristic equation from scratch.",
      "trap": "Choice B ($12$) forgets the factor of $2$; Choice C ($48$) uses $4\\sqrt{mk}$; Choice A ($144$) forgets the square root.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Damping & Vibrations"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Critical Damping",
        "Mechanical Vibration"
      ],
      "variantGroupId": "w2m3-de-damp-01"
    },
    {
      "id": "w2m3-084",
      "number": 84,
      "subtopic": "DE Applications: Damping & Vibrations",
      "category": "Concept/Twist",
      "twistType": "Damping Regime Classification",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "Classify the free response of $2y'' + 6y' + 10y = 0$.",
      "choices": [
        "Overdamped (two decaying exponentials, no oscillation)",
        "Underdamped (decaying oscillations)",
        "Critically damped (fastest non-oscillating decay)",
        "Undamped (purely sinusoidal, constant amplitude)"
      ],
      "answerIndex": 1,
      "solution": "Compute the discriminant $\\Delta = b^2 - 4ac = 6^2 - 4(2)(10) = 36 - 80 = -44 < 0$. Negative discriminant gives complex conjugate roots $r = -1.5 \\pm j\\sqrt{11}/2$, which means **underdamped** decaying oscillations.",
      "calculatorTip": "Check $c^2 - 4mk$: $>0 \\to$ overdamped, $=0 \\to$ critically damped, $<0 \\to$ underdamped.",
      "trap": "Choice A requires $\\Delta > 0$; Choice C requires $\\Delta = 0$; Choice D requires $c = 0$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Damping & Vibrations"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Damping Regimes",
        "Discriminant"
      ],
      "variantGroupId": "w2m3-de-damp-02"
    },
    {
      "id": "w2m3-085",
      "number": 85,
      "subtopic": "DE Applications: Damping & Vibrations",
      "category": "Concept/Twist",
      "twistType": "Series RLC Damping Condition",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "In a series $RLC$ circuit governed by $L q'' + R q' + \\frac{1}{C} q = 0$, what condition on $R$ guarantees an **overdamped** response?",
      "choices": [
        "$R > 2\\sqrt{\\dfrac{L}{C}}$",
        "$R = 2\\sqrt{\\dfrac{L}{C}}$",
        "$R < 2\\sqrt{\\dfrac{L}{C}}$",
        "$R > \\dfrac{1}{2}\\sqrt{\\dfrac{C}{L}}$"
      ],
      "answerIndex": 0,
      "solution": "The characteristic equation $L r^2 + R r + \\frac{1}{C} = 0$ has discriminant $R^2 - \\frac{4L}{C}$. For two distinct real roots (overdamped), $R^2 > \\frac{4L}{C} \\implies R > 2\\sqrt{L/C}$.",
      "calculatorTip": "Match $m \\leftrightarrow L$, $c \\leftrightarrow R$, $k \\leftrightarrow 1/C$ in $c > 2\\sqrt{mk}$!",
      "trap": "Choice C gives underdamped; Choice B gives critically damped; Choice D inverts $L/C$ and $2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Damping & Vibrations"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "RLC Circuit",
        "Overdamped"
      ],
      "variantGroupId": "w2m3-de-damp-03"
    },
    {
      "id": "w2m3-086",
      "number": 86,
      "subtopic": "DE Applications: Damping & Vibrations",
      "category": "Computation",
      "twistType": "Damped Natural Frequency",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "For a damped oscillator obeying $y'' + 4y' + 13y = 0$, what is the **damped angular frequency** $\\omega_d$ of its oscillations?",
      "choices": [
        "$9\\text{ rad/s}$",
        "$3\\text{ rad/s}$",
        "$3.61\\text{ rad/s}$",
        "$2\\text{ rad/s}$"
      ],
      "answerIndex": 1,
      "solution": "The characteristic equation $r^2 + 4r + 13 = 0$ has roots $r = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = -2 \\pm 3j$. The imaginary part gives the damped angular frequency $\\omega_d = 3\\text{ rad/s}$.",
      "calculatorTip": "Complete the square: $(r + 2)^2 + 3^2 = 0$, so $\\alpha = 2$ (decay rate) and $\\omega_d = 3$ (oscillation frequency).",
      "trap": "Choice C ($\\sqrt{13} \\approx 3.61$) is the undamped natural frequency $\\omega_n$; Choice D ($2$) is the decay rate $\\alpha$; Choice A ($9$) forgets $\\sqrt{9}$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Damping & Vibrations"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Damped Frequency",
        "Complex Roots"
      ],
      "variantGroupId": "w2m3-de-damp-04"
    },
    {
      "id": "w2m3-087",
      "number": 87,
      "subtopic": "DE Applications: Damping & Vibrations",
      "category": "Concept/Twist",
      "twistType": "Engineering Meaning of Critical Damping",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "Why are analog meter needles and vehicle shock absorbers typically designed near **critical damping** ($\\zeta = 1$)?",
      "choices": [
        "It returns the system to equilibrium in the shortest time without oscillating past zero",
        "It makes the steady-state oscillation amplitude constant",
        "It produces the largest resonant peak at $\\omega = \\omega_n$",
        "It eliminates all energy dissipation in the damper"
      ],
      "answerIndex": 0,
      "solution": "At $\\zeta = 1$, the decay rate is maximized without complex roots: an underdamped system ($\\zeta < 1$) overshoots and rings, while an overdamped system ($\\zeta > 1$) has a slower dominant exponential root $r_1$ closer to $0$.",
      "calculatorTip": "Critical damping ($\\zeta = 1$) = fastest return to zero with zero overshoot.",
      "trap": "Choice C describes low damping ($\\zeta \\ll 1$); Choice D describes undamped ($\\zeta = 0$); Choice B also describes $\\zeta = 0$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Damping & Vibrations"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Critical Damping",
        "Physical Intuition"
      ],
      "variantGroupId": "w2m3-de-damp-05"
    },
    {
      "id": "w2m3-088",
      "number": 88,
      "subtopic": "DE Applications: Damping & Vibrations",
      "category": "Concept/Twist",
      "twistType": "Negative Damping Instability",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "How does the solution of $y'' - 2y' + 5y = 0$ behave as $t \\to \\infty$?",
      "choices": [
        "Decays monotonically to zero without oscillating",
        "Oscillates with exponentially growing amplitude ($e^{+t}$ envelope)",
        "Oscillates with exponentially decaying amplitude ($e^{-t}$ envelope)",
        "Remains bounded with constant amplitude"
      ],
      "answerIndex": 1,
      "solution": "The characteristic roots are $r = 1 \\pm 2j$. Because the real part $+1 > 0$, the solution $e^{+t}(C_1\\cos 2t + C_2\\sin 2t)$ oscillates with **exponentially growing** amplitude.",
      "calculatorTip": "Check the sign of $\\text{Re}(r)$: negative $\\to$ decays, zero $\\to$ constant amplitude, positive $\\to$ blows up!",
      "trap": "Choice C assumes a $-t$ envelope; Choice A ignores the imaginary part $\\pm 2j$; Choice D assumes $\\text{Re}(r) = 0$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Damping & Vibrations"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Stability",
        "DE Solution Behavior"
      ],
      "variantGroupId": "w2m3-de-damp-06"
    },
    {
      "id": "w2m3-089",
      "number": 89,
      "subtopic": "DE Applications: Steady-State & Resonance",
      "category": "Concept/Twist",
      "twistType": "Transient vs Steady-State Split",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "A damped forced system has total response $y(t) = e^{-3t}(2\\cos 4t - \\sin 4t) + 5\\sin(2t - 0.4)$. Which part is the **steady-state** response?",
      "choices": [
        "$-e^{-3t}\\sin 4t + 5\\sin(2t - 0.4)$",
        "$5\\sin(2t - 0.4)$",
        "$e^{-3t}(2\\cos 4t - \\sin 4t)$",
        "$2e^{-3t}\\cos 4t$"
      ],
      "answerIndex": 1,
      "solution": "As $t \\to \\infty$, $e^{-3t} \\to 0$, so $e^{-3t}(2\\cos 4t - \\sin 4t)$ is the **transient** response (from $y_c$). The remaining persistent term $5\\sin(2t - 0.4)$ (from $y_p$) is the **steady-state** response.",
      "calculatorTip": "Transient = dies out as $t \\to \\infty$; Steady-state = survives as $t \\to \\infty$.",
      "trap": "Choice C is the transient part; Choices D and D mix transient terms into steady-state.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Steady-State & Resonance"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Transient vs Steady-State",
        "Solution Interpretation"
      ],
      "variantGroupId": "w2m3-de-ss-01"
    },
    {
      "id": "w2m3-090",
      "number": 90,
      "subtopic": "DE Applications: Steady-State & Resonance",
      "category": "Concept/Twist",
      "twistType": "Pure Resonance Condition",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "For an undamped oscillator $m y'' + k y = F_0 \\cos(\\omega t)$, at what driving frequency $\\omega$ does **pure resonance** ($y_p \\propto t\\sin(\\omega t)$) occur?",
      "choices": [
        "$\\omega = \\dfrac{k}{m}$",
        "$\\omega = 2\\pi\\sqrt{\\dfrac{k}{m}}$",
        "$\\omega = \\sqrt{\\dfrac{m}{k}}$",
        "$\\omega = \\sqrt{\\dfrac{k}{m}}$"
      ],
      "answerIndex": 3,
      "solution": "The natural angular frequency of $m y'' + k y = 0$ is $\\omega_0 = \\sqrt{k/m}$. When $\\omega = \\omega_0$, the forcing term matches the homogeneous solution, producing $y_p(t) = \\frac{F_0}{2m\\omega_0} t \\sin(\\omega_0 t)$ whose amplitude grows linearly with $t$.",
      "calculatorTip": "Resonance happens when driving angular frequency $\\omega$ equals natural angular frequency $\\omega_0 = \\sqrt{k/m}$.",
      "trap": "Choice A forgets the square root; Choice B multiplies by $2\\pi$ (mixing Hz and rad/s); Choice C inverts $k/m$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Steady-State & Resonance"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Resonance",
        "Natural Frequency"
      ],
      "variantGroupId": "w2m3-de-ss-02"
    },
    {
      "id": "w2m3-091",
      "number": 91,
      "subtopic": "DE Applications: Steady-State & Resonance",
      "category": "Concept/Twist",
      "twistType": "Near-Resonance Beats",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "When an undamped system $y'' + \\omega_0^2 y = F_0 \\cos(\\omega t)$ is driven at a frequency $\\omega$ very close to (but not equal to) $\\omega_0$, what behavior appears?",
      "choices": [
        "Beats: rapid oscillation at $\\frac{\\omega + \\omega_0}{2}$ modulated by a slow envelope at $\\frac{|\\omega - \\omega_0|}{2}$",
        "Exponential decay to zero",
        "Unbounded linear growth $t\\sin(\\omega_0 t)$",
        "A constant DC offset with no oscillation"
      ],
      "answerIndex": 0,
      "solution": "When $\\omega \\ne \\omega_0$, $y(t)$ is a superposition of $\\cos(\\omega t)$ and $\\cos(\\omega_0 t)$, which by sum-to-product identities forms **beats**—bounded amplitude waxing and waning slowly at the difference frequency.",
      "calculatorTip": "Pure resonance ($\\omega = \\omega_0$) grows linearly forever; near-resonance ($\\omega \\approx \\omega_0$) stays bounded and produces beats.",
      "trap": "Choice C requires exact $\\omega = \\omega_0$; Choice B requires damping; Choice D is false.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Steady-State & Resonance"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Beats",
        "Near-Resonance"
      ],
      "variantGroupId": "w2m3-de-ss-03"
    },
    {
      "id": "w2m3-092",
      "number": 92,
      "subtopic": "DE Applications: Steady-State & Resonance",
      "category": "Computation",
      "twistType": "Forced Steady-State Amplitude",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "Find the steady-state amplitude of $y(t)$ for the forced damped system $y'' + 2y' + 5y = 10\\cos(t)$.",
      "choices": [
        "$2.500$",
        "$5.000$",
        "$2.000$",
        "$2.236$"
      ],
      "answerIndex": 3,
      "solution": "Using phasor/undetermined coefficients at $\\omega = 1$: $H(j\\omega) = \\frac{1}{(5 - \\omega^2) + j(2\\omega)} = \\frac{1}{4 + j2}$. Thus the steady-state amplitude is $\\frac{10}{\\sqrt{4^2 + 2^2}} = \\frac{10}{\\sqrt{20}} = \\sqrt{5} \\approx 2.236$.",
      "calculatorTip": "Phasor shortcut: amplitude $= \\frac{F_0}{\\sqrt{(k - m\\omega^2)^2 + (c\\omega)^2}} = \\frac{10}{\\sqrt{(5-1)^2 + 2^2}} = \\sqrt{5}$.",
      "trap": "Choice C ($2.000$) divides by $5$ or takes only the real part $4$; Choice A ($2.500 = 10/4$) drops the damping term $2j$; Choice B divides $10$ by $2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Steady-State & Resonance"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Steady-State Amplitude",
        "Forced Vibration"
      ],
      "variantGroupId": "w2m3-de-ss-04"
    },
    {
      "id": "w2m3-093",
      "number": 93,
      "subtopic": "DE Applications: Steady-State & Resonance",
      "category": "Concept/Twist",
      "twistType": "Initial Conditions Independence in Steady-State",
      "sourceTag": "Wave 2 DE — Physical Applications",
      "prompt": "In a stable damped linear system ($c > 0, k > 0$), changing the initial position $y(0)$ and initial velocity $y'(0)$ affects:",
      "choices": [
        "Only the steady-state amplitude of $y_p(t)$",
        "Only the transient response $y_c(t)$, leaving the steady-state response $y_p(t)$ unchanged",
        "Both the steady-state frequency and amplitude",
        "The natural frequency $\\omega_0 = \\sqrt{k/m}$"
      ],
      "answerIndex": 1,
      "solution": "Initial conditions determine only the arbitrary constants $C_1, C_2$ in the homogeneous solution $y_c(t)$. Because $y_c(t) \\to 0$ as $t \\to \\infty$ when $c > 0$, the long-term steady-state $y_p(t)$ is completely independent of initial conditions.",
      "calculatorTip": "$C_1, C_2$ live strictly inside $y_c(t)$ (the transient), never inside $y_p(t)$!",
      "trap": "Choices A and C confuse $y_c$ with $y_p$; Choice D confuses initial conditions with system parameters $m, k$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Steady-State & Resonance"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Steady-State",
        "Initial Conditions"
      ],
      "variantGroupId": "w2m3-de-ss-05"
    },
    {
      "id": "w2m3-094",
      "number": 94,
      "subtopic": "DE Applications: RC & RL Circuits",
      "category": "Computation",
      "twistType": "RC Charging Time Constant",
      "sourceTag": "Wave 2 DE — Circuits",
      "prompt": "An uncharged $500\\,\\mu\\text{F}$ capacitor is connected in series with a $200\\,\\Omega$ resistor to a $12\\text{ V}$ DC source at $t = 0$. What is the capacitor voltage at $t = 0.1\\text{ s}$?",
      "choices": [
        "$7.59\\text{ V}$",
        "$6.00\\text{ V}$",
        "$12.00\\text{ V}$",
        "$4.41\\text{ V}$"
      ],
      "answerIndex": 0,
      "solution": "The ODE is $RC \\frac{dv_C}{dt} + v_C = 12$, with time constant $\\tau = RC = 200 \\times 500 \\times 10^{-6} = 0.1\\text{ s}$. Thus $v_C(t) = 12(1 - e^{-t/\\tau})$. At $t = \\tau = 0.1\\text{ s}$, $v_C = 12(1 - e^{-1}) \\approx 7.59\\text{ V}$.",
      "calculatorTip": "At one time constant $t = \\tau = RC$, a charging capacitor always reaches $63.2\\%$ of its final voltage.",
      "trap": "Choice D ($4.41\\text{ V} = 12 e^{-1}$) uses the discharging curve instead of charging; Choice C assumes instant charging; Choice B uses $50\\%$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: RC & RL Circuits"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "RC Circuit",
        "Time Constant"
      ],
      "variantGroupId": "w2m3-de-circ-01"
    },
    {
      "id": "w2m3-095",
      "number": 95,
      "subtopic": "DE Applications: RC & RL Circuits",
      "category": "Computation",
      "twistType": "RL Current Rise",
      "sourceTag": "Wave 2 DE — Circuits",
      "prompt": "A series $RL$ circuit has $R = 10\\,\\Omega$, $L = 0.5\\text{ H}$, and a $50\\text{ V}$ DC source switched on at $t = 0$ with $i(0) = 0$. Find the current $i(t)$ at $t = 0.05\\text{ s}$.",
      "choices": [
        "$1.84\\text{ A}$",
        "$5.00\\text{ A}$",
        "$3.16\\text{ A}$",
        "$4.32\\text{ A}$"
      ],
      "answerIndex": 2,
      "solution": "Solving $0.5 \\frac{di}{dt} + 10 i = 50$ gives $i(t) = \\frac{50}{10}(1 - e^{-t/\\tau}) = 5(1 - e^{-20t})$, with $\\tau = \\frac{L}{R} = \\frac{0.5}{10} = 0.05\\text{ s}$. At $t = 0.05\\text{ s} = \\tau$, $i = 5(1 - e^{-1}) \\approx 3.16\\text{ A}$.",
      "calculatorTip": "For an $RL$ circuit, $\\tau = L/R$ (NOT $RL$!).",
      "trap": "Choice A ($1.84\\text{ A} = 5e^{-1}$) uses decay instead of rise; Choice B ($5\\text{ A}$) is steady-state; Choice D evaluates at $t = 2\\tau$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: RC & RL Circuits"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "RL Circuit",
        "Time Constant"
      ],
      "variantGroupId": "w2m3-de-circ-02"
    },
    {
      "id": "w2m3-096",
      "number": 96,
      "subtopic": "DE Applications: RC & RL Circuits",
      "category": "Concept/Twist",
      "twistType": "RL Initial Current Slope",
      "sourceTag": "Wave 2 DE — Circuits",
      "prompt": "In a series $RL$ circuit ($L\\frac{di}{dt} + R i = V_s$) with $i(0) = 0$, what is the **initial rate of change** of current $\\left.\\dfrac{di}{dt}\\right|_{t=0^+}$?",
      "choices": [
        "$\\dfrac{R}{L} V_s$",
        "$\\dfrac{V_s}{R}$",
        "$0$",
        "$\\dfrac{V_s}{L}$"
      ],
      "answerIndex": 3,
      "solution": "At $t = 0^+$, $i(0^+) = 0$ because inductor current cannot jump instantaneously. Plugging $i = 0$ into $L\\frac{di}{dt} + R(0) = V_s$ gives $\\left.\\frac{di}{dt}\\right|_{0^+} = \\frac{V_s}{L}$.",
      "calculatorTip": "Read initial slopes directly from the ODE at $t = 0^+$ without even solving it!",
      "trap": "Choice B ($V_s/R$) is the steady-state current $i(\\infty)$; Choice C assumes $i$ starts flat; Choice A multiplies by $R$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: RC & RL Circuits"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "RL Circuit",
        "Initial Slope"
      ],
      "variantGroupId": "w2m3-de-circ-03"
    },
    {
      "id": "w2m3-097",
      "number": 97,
      "subtopic": "DE Applications: RC & RL Circuits",
      "category": "Computation",
      "twistType": "RC Discharge Time Solve",
      "sourceTag": "Wave 2 DE — Circuits",
      "prompt": "A $200\\,\\mu\\text{F}$ capacitor charged to $20\\text{ V}$ discharges through a $10\\text{ k}\\Omega$ resistor. How long does it take for the voltage to drop to $5\\text{ V}$?",
      "choices": [
        "$4.00\\text{ s}$",
        "$0.69\\text{ s}$",
        "$2.77\\text{ s}$",
        "$1.39\\text{ s}$"
      ],
      "answerIndex": 2,
      "solution": "Time constant $\\tau = RC = (10\\times 10^3)(200\\times 10^{-6}) = 2.0\\text{ s}$. From $v(t) = 20 e^{-t/2} = 5$, we get $e^{-t/2} = \\frac{1}{4} \\implies t = 2\\ln 4 \\approx 2.77\\text{ s}$.",
      "calculatorTip": "Dropping to $1/4$ of initial voltage takes two half-lives: $t = 2 \\cdot \\tau \\ln 2 = \\tau \\ln 4$.",
      "trap": "Choice D ($1.39\\text{ s} = 2\\ln 2$) is the time to drop to $10\\text{ V}$ (one half-life); Choice B uses $\\tau = 1\\text{ s}$; Choice A uses linear decay.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: RC & RL Circuits"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "RC Circuit",
        "Exponential Decay"
      ],
      "variantGroupId": "w2m3-de-circ-04"
    },
    {
      "id": "w2m3-098",
      "number": 98,
      "subtopic": "DE Applications: RC & RL Circuits",
      "category": "Computation",
      "twistType": "RL Source-Free Decay",
      "sourceTag": "Wave 2 DE — Circuits",
      "prompt": "An inductor ($L = 2\\text{ H}$) carrying $10\\text{ A}$ is suddenly shorted across an $8\\,\\Omega$ resistor ($2\\frac{di}{dt} + 8i = 0$). What is the current after $0.5\\text{ s}$?",
      "choices": [
        "$3.68\\text{ A}$",
        "$1.35\\text{ A}$",
        "$0.18\\text{ A}$",
        "$8.65\\text{ A}$"
      ],
      "answerIndex": 1,
      "solution": "Separating $2\\frac{di}{dt} = -8i \\implies \\frac{di}{dt} = -4i$, so $i(t) = 10 e^{-4t}$. At $t = 0.5\\text{ s}$, $i(0.5) = 10 e^{-2} \\approx 1.35\\text{ A}$.",
      "calculatorTip": "Compute $\\tau = L/R = 2/8 = 0.25\\text{ s}$, so $t = 0.5\\text{ s} = 2\\tau \\implies i = 10 e^{-2} = 1.35\\text{ A}$.",
      "trap": "Choice D ($8.65\\text{ A} = 10(1 - e^{-2})$) uses a charging curve; Choice C ($10 e^{-4}$) forgets $t=0.5$; Choice A ($10 e^{-1}$) uses $1\\tau$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: RC & RL Circuits"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "RL Circuit",
        "Source-Free Decay"
      ],
      "variantGroupId": "w2m3-de-circ-05"
    },
    {
      "id": "w2m3-099",
      "number": 99,
      "subtopic": "DE Applications: Mixing & Equilibrium",
      "category": "Computation",
      "twistType": "Constant-Volume Mixing Tank",
      "sourceTag": "Wave 2 DE — Mixing",
      "prompt": "A tank holds $100\\text{ L}$ of water with $10\\text{ kg}$ of dissolved salt. Brine containing $0.5\\text{ kg/L}$ of salt enters at $4\\text{ L/min}$, and the well-mixed solution leaves at $4\\text{ L/min}$. How much salt is in the tank after $25\\text{ min}$?",
      "choices": [
        "$14.72\\text{ kg}$",
        "$31.61\\text{ kg}$",
        "$50.00\\text{ kg}$",
        "$35.28\\text{ kg}$"
      ],
      "answerIndex": 3,
      "solution": "Rate in $= 0.5 \\times 4 = 2\\text{ kg/min}$; rate out $= \\frac{Q}{100} \\times 4 = 0.04 Q$. Thus $\\frac{dQ}{dt} + 0.04 Q = 2 \\implies Q(t) = 50 + C e^{-0.04t}$. Since $Q(0) = 10$, $C = -40$. At $t = 25$, $Q(25) = 50 - 40 e^{-1} \\approx 35.28\\text{ kg}$.",
      "calculatorTip": "Equilibrium salt is $C_{\\text{in}} \\times V = 0.5 \\times 100 = 50\\text{ kg}$, and $\\tau = V/r = 100/4 = 25\\text{ min}$!",
      "trap": "Choice C ($50\\text{ kg}$) is the $t \\to \\infty$ limit; Choice A ($14.72 = 40 e^{-1}$) forgets $50 - (\\dots)$; Choice B ($50(1-e^{-1})$) ignores the initial $10\\text{ kg}$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Mixing & Equilibrium"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Mixing Tank",
        "1st-Order Linear"
      ],
      "variantGroupId": "w2m3-de-mix-01"
    },
    {
      "id": "w2m3-100",
      "number": 100,
      "subtopic": "DE Applications: Mixing & Equilibrium",
      "category": "Computation",
      "twistType": "Variable-Volume Mixing Tank",
      "sourceTag": "Wave 2 DE — Mixing",
      "prompt": "A tank initially holds $50\\text{ L}$ of brine with $20\\text{ kg}$ of salt. Pure water enters at $5\\text{ L/min}$ while the mixture drains at $3\\text{ L/min}$. How much salt remains at $t = 25\\text{ min}$?",
      "choices": [
        "$14.14\\text{ kg}$",
        "$4.46\\text{ kg}$",
        "$7.07\\text{ kg}$",
        "$10.00\\text{ kg}$"
      ],
      "answerIndex": 2,
      "solution": "The volume grows as $V(t) = 50 + (5 - 3)t = 50 + 2t$. Since pure water enters, $\\frac{dQ}{dt} = -\\frac{3Q}{50 + 2t}$. Separating: $\\frac{dQ}{Q} = -\\frac{3\\,dt}{50 + 2t} \\implies Q(t) = 20\\left(\\frac{50}{50 + 2t}\\right)^{3/2}$. At $t = 25$, $Q = 20(0.5)^{3/2} \\approx 7.07\\text{ kg}$.",
      "calculatorTip": "When $r_{\\text{in}} \\ne r_{\\text{out}}$, always write $V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t$ in the denominator!",
      "trap": "Choice D ($10\\text{ kg}$) uses exponent $1$ instead of $3/2$; Choice B ($20 e^{-3(25)/50}$) assumes constant $V = 50\\text{ L}$; Choice A uses exponent $1/2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Mixing & Equilibrium"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Mixing Tank",
        "Variable Volume"
      ],
      "variantGroupId": "w2m3-de-mix-02"
    },
    {
      "id": "w2m3-101",
      "number": 101,
      "subtopic": "DE Applications: Mixing & Equilibrium",
      "category": "Concept/Twist",
      "twistType": "Mixing Tank Steady-State Limit",
      "sourceTag": "Wave 2 DE — Mixing",
      "prompt": "A $200\\text{ L}$ tank initially contains $50\\text{ kg}$ of salt. Brine with concentration $0.3\\text{ kg/L}$ flows in at $5\\text{ L/min}$ and well-mixed brine flows out at $5\\text{ L/min}$. Regardless of the initial salt, what is the **long-term equilibrium** salt mass $\\lim_{t\\to\\infty} Q(t)$?",
      "choices": [
        "$15\\text{ kg}$",
        "$150\\text{ kg}$",
        "$60\\text{ kg}$",
        "$50\\text{ kg}$"
      ],
      "answerIndex": 2,
      "solution": "At equilibrium $\\frac{dQ}{dt} = 0$, so rate in $=$ rate out: $(0.3)(5) = \\frac{Q_{\\text{eq}}}{200}(5) \\implies Q_{\\text{eq}} = 0.3 \\times 200 = 60\\text{ kg}$ (the tank concentration matches the incoming $0.3\\text{ kg/L}$).",
      "calculatorTip": "At steady state with equal flow rates, tank concentration simply equals incoming concentration!",
      "trap": "Choice D reports the initial salt $50\\text{ kg}$; Choice A multiplies $0.3 \\times 50$; Choice B uses $300\\text{ L}$ or wrong flow.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Mixing & Equilibrium"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Mixing Tank",
        "Equilibrium"
      ],
      "variantGroupId": "w2m3-de-mix-03"
    },
    {
      "id": "w2m3-102",
      "number": 102,
      "subtopic": "DE Applications: Mixing & Equilibrium",
      "category": "Computation",
      "twistType": "Mixing Tank Target Time",
      "sourceTag": "Wave 2 DE — Mixing",
      "prompt": "A $100\\text{ L}$ tank of pure water receives brine at $2\\text{ L/min}$ with concentration $1\\text{ kg/L}$ and drains at $2\\text{ L/min}$. How many minutes until the tank holds $90\\text{ kg}$ of salt?",
      "choices": [
        "$115.1\\text{ min}$",
        "$50.0\\text{ min}$",
        "$230.3\\text{ min}$",
        "$34.7\\text{ min}$"
      ],
      "answerIndex": 0,
      "solution": "Here $\\frac{dQ}{dt} = 2 - 0.02 Q$, giving $Q(t) = 100(1 - e^{-0.02t})$. Setting $100(1 - e^{-0.02t}) = 90$ gives $e^{-0.02t} = 0.1 \\implies t = \\frac{\\ln 10}{0.02} = 50\\ln 10 \\approx 115.1\\text{ min}$.",
      "calculatorTip": "To reach $90\\%$ of equilibrium always takes $\\tau \\ln(10) \\approx 2.303\\tau$, where $\\tau = V/r = 50\\text{ min}$.",
      "trap": "Choice B ($50\\text{ min}$) is $1\\tau$ ($63.2\\text{ kg}$); Choice D ($50\\ln 2$) is $50\\text{ kg}$; Choice C doubles the time.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Mixing & Equilibrium"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Mixing Tank",
        "Target Time"
      ],
      "variantGroupId": "w2m3-de-mix-04"
    },
    {
      "id": "w2m3-103",
      "number": 103,
      "subtopic": "DE Applications: Cooling, Growth & Decay",
      "category": "Computation",
      "twistType": "Newton Cooling Half-Excess Shortcut",
      "sourceTag": "Wave 2 DE — Cooling",
      "prompt": "An object at $100^\\circ\\text{C}$ is placed in a $20^\\circ\\text{C}$ room. After $10\\text{ min}$, its temperature is $60^\\circ\\text{C}$. What will its temperature be after $20\\text{ min}$?",
      "choices": [
        "$20^\\circ\\text{C}$",
        "$36^\\circ\\text{C}$",
        "$40^\\circ\\text{C}$",
        "$30^\\circ\\text{C}$"
      ],
      "answerIndex": 2,
      "solution": "By Newton's Law of Cooling, $T(t) - T_m = (T_0 - T_m)e^{-kt}$. Initial excess above room temperature is $100 - 20 = 80^\\circ\\text{C}$. After $10\\text{ min}$, excess is $60 - 20 = 40^\\circ\\text{C}$ (halved!). After another $10\\text{ min}$ ($t = 20$), the excess halves again to $20^\\circ\\text{C}$, so $T(20) = 20 + 20 = 40^\\circ\\text{C}$.",
      "calculatorTip": "Always apply exponential decay to the **temperature excess** $(T - T_m)$, NOT to $T$ directly!",
      "trap": "Choice A ($20^\\circ\\text{C}$) uses linear drop ($40^\\circ$ every $10\\text{ min}$); Choice D ($30^\\circ\\text{C}$) halves $60^\\circ\\text{C}$ directly; Choice B ($36^\\circ\\text{C}$) decays $T$ instead of $T - T_m$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Cooling, Growth & Decay"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Newton Cooling",
        "Temperature Excess"
      ],
      "variantGroupId": "w2m3-de-cool-01"
    },
    {
      "id": "w2m3-104",
      "number": 104,
      "subtopic": "DE Applications: Cooling, Growth & Decay",
      "category": "Computation",
      "twistType": "Newton Heating Equilibrium",
      "sourceTag": "Wave 2 DE — Cooling",
      "prompt": "A cold bar at $20^\\circ\\text{C}$ is placed in an $80^\\circ\\text{C}$ oven. After $5\\text{ min}$, it reaches $50^\\circ\\text{C}$. What is its temperature at $t = 15\\text{ min}$?",
      "choices": [
        "$77.5^\\circ\\text{C}$",
        "$72.5^\\circ\\text{C}$",
        "$65.0^\\circ\\text{C}$",
        "$75.0^\\circ\\text{C}$"
      ],
      "answerIndex": 1,
      "solution": "The temperature deficit below $80^\\circ\\text{C}$ starts at $80 - 20 = 60^\\circ\\text{C}$ and drops to $80 - 50 = 30^\\circ\\text{C}$ in $5\\text{ min}$ (halves every $5\\text{ min}$). At $t = 15\\text{ min}$ ($3$ half-lives), the deficit is $60 \\times (1/2)^3 = 7.5^\\circ\\text{C}$, so $T(15) = 80 - 7.5 = 72.5^\\circ\\text{C}$.",
      "calculatorTip": "Track the gap $|T_m - T|$: it halves every $5\\text{ min}$, so $60 \\to 30 \\to 15 \\to 7.5$.",
      "trap": "Choice D ($75^\\circ\\text{C}$) uses $t = 10\\text{ min}$ or wrong fraction; Choice C ($65^\\circ\\text{C}$) is $T(10)$; Choice A uses $4$ half-lives.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Cooling, Growth & Decay"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Newton Cooling",
        "Heating"
      ],
      "variantGroupId": "w2m3-de-cool-02"
    },
    {
      "id": "w2m3-105",
      "number": 105,
      "subtopic": "DE Applications: Cooling, Growth & Decay",
      "category": "Computation",
      "twistType": "Radioactive Half-Life from Remaining Fraction",
      "sourceTag": "Wave 2 DE — Growth & Decay",
      "prompt": "A radioactive isotope loses $25\\%$ of its mass in $10\\text{ years}$. What is its half-life?",
      "choices": [
        "$7.22\\text{ yr}$",
        "$24.09\\text{ yr}$",
        "$34.76\\text{ yr}$",
        "$20.00\\text{ yr}$"
      ],
      "answerIndex": 1,
      "solution": "Losing $25\\%$ leaves $75\\% = 0.75$ remaining: $0.75 = e^{-10k} \\implies k = -\\frac{\\ln 0.75}{10} \\approx 0.028768\\text{ yr}^{-1}$. The half-life is $t_{1/2} = \\frac{\\ln 2}{k} = \\frac{10\\ln 2}{\\ln(4/3)} \\approx 24.09\\text{ yr}$.",
      "calculatorTip": "Watch the wording: 'loses $25\\%$' means $0.75$ remains (NOT $0.25$!).",
      "trap": "Choice D ($20\\text{ yr}$) assumes linear loss ($25\\%$ in $10\\text{ yr} \\implies 50\\%$ in $20\\text{ yr}$); Choice A plugs $0.25$ instead of $0.75$; Choice C uses $\\ln 2$ wrongly.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Cooling, Growth & Decay"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Radioactive Decay",
        "Half-Life"
      ],
      "variantGroupId": "w2m3-de-decay-01"
    },
    {
      "id": "w2m3-106",
      "number": 106,
      "subtopic": "DE Applications: Cooling, Growth & Decay",
      "category": "Computation",
      "twistType": "Exponential Growth Tripling Time",
      "sourceTag": "Wave 2 DE — Growth & Decay",
      "prompt": "A bacteria culture grows at a rate proportional to its size and doubles in $3\\text{ hours}$. How many hours does it take to **triple**?",
      "choices": [
        "$6.00\\text{ h}$",
        "$4.50\\text{ h}$",
        "$9.00\\text{ h}$",
        "$4.75\\text{ h}$"
      ],
      "answerIndex": 3,
      "solution": "From $P(t) = P_0 2^{t/3} = 3 P_0$, take logs: $\\frac{t}{3} = \\frac{\\ln 3}{\\ln 2} \\implies t = 3\\frac{\\ln 3}{\\ln 2} \\approx 4.75\\text{ h}$.",
      "calculatorTip": "Skip solving for $k$: use $t_{\\text{triple}} = t_{\\text{double}} \\cdot \\frac{\\ln 3}{\\ln 2}$.",
      "trap": "Choice B ($4.50\\text{ h}$) uses linear scaling ($3 \\times 1.5$); Choice A ($6.00\\text{ h}$) is $4\\times$; Choice C ($9.00\\text{ h}$) is $8\\times$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Cooling, Growth & Decay"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Exponential Growth",
        "Doubling Time"
      ],
      "variantGroupId": "w2m3-de-decay-02"
    },
    {
      "id": "w2m3-107",
      "number": 107,
      "subtopic": "DE Applications: Cooling, Growth & Decay",
      "category": "Concept/Twist",
      "twistType": "Newton Cooling Rate-of-Change Behavior",
      "sourceTag": "Wave 2 DE — Cooling",
      "prompt": "Under Newton's Law of Cooling $\\frac{dT}{dt} = -k(T - T_m)$ ($k > 0$, $T_0 > T_m$), why does the temperature curve flatten out as $t \\to \\infty$?",
      "choices": [
        "The ambient temperature $T_m$ rises to meet $T$",
        "The constant $k$ decreases exponentially with time",
        "The second derivative $d^2T/dt^2$ is negative",
        "The cooling rate $|dT/dt|$ is proportional to $(T - T_m)$, which shrinks toward $0$ as $T \\to T_m$"
      ],
      "answerIndex": 3,
      "solution": "Because $\\frac{dT}{dt} = -k(T - T_m)$, the slope is steepest at $t = 0$ (largest gap $T_0 - T_m$) and approaches $0$ as $T \\to T_m$. Thus $T_m$ is a horizontal asymptote.",
      "calculatorTip": "Smaller temperature difference $(T - T_m)$ $\\implies$ slower heat transfer $\\implies$ flatter curve.",
      "trap": "Choice B is false ($k$ is constant); Choice A assumes a finite room heats up; Choice C has the wrong concavity ($T'' = k^2(T - T_m) > 0$).",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Cooling, Growth & Decay"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Newton Cooling",
        "Asymptotic Behavior"
      ],
      "variantGroupId": "w2m3-de-cool-03"
    },
    {
      "id": "w2m3-108",
      "number": 108,
      "subtopic": "DE Applications: Cooling, Growth & Decay",
      "category": "Concept/Twist",
      "twistType": "Orthogonal Trajectories Slope Rule",
      "sourceTag": "Wave 2 DE — Geometric Apps",
      "prompt": "To find the **orthogonal trajectories** of a family of curves whose differential equation is $\\dfrac{dy}{dx} = f(x, y)$, what differential equation must you solve?",
      "choices": [
        "$\\dfrac{dy}{dx} = -\\dfrac{1}{f(x, y)}$",
        "$\\dfrac{dy}{dx} = \\dfrac{1}{f(x, y)}$",
        "$\\dfrac{dx}{dy} = f(x, y)$",
        "$\\dfrac{dy}{dx} = -f(x, y)$"
      ],
      "answerIndex": 0,
      "solution": "Perpendicular curves have slopes that are negative reciprocals ($m_1 m_2 = -1$). Replacing $dy/dx$ with $-dx/dy$ (equivalently $dy/dx = -1/f(x,y)$) produces the orthogonal family.",
      "calculatorTip": "Remember: orthogonal = **negative reciprocal** slope, so flip AND negate $f(x,y)$!",
      "trap": "Choice B forgets the minus sign; Choice D forgets the reciprocal; Choice C swaps $dx$ and $dy$ without the minus sign.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Differential Equations",
        "DE Applications: Cooling, Growth & Decay"
      ],
      "prcTopic": "H. Differential Equations",
      "secondaryTags": [
        "Orthogonal Trajectories",
        "Geometric DE"
      ],
      "variantGroupId": "w2m3-de-geom-01"
    },
    {
      "id": "w2m3-109",
      "number": 109,
      "subtopic": "Trigonometry: Ambiguous Case (SSA)",
      "category": "Concept/Twist",
      "twistType": "SSA Two-Triangle Condition",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "In $\\triangle ABC$, given $A = 30^\\circ$, $a = 7$, and $b = 10$, how many distinct triangles can be formed?",
      "choices": [
        "$0$ triangles (impossible)",
        "$2$ triangles",
        "Infinitely many triangles",
        "$1$ triangle"
      ],
      "answerIndex": 1,
      "solution": "Compute the altitude from $C$: $h = b\\sin A = 10\\sin 30^\\circ = 5$. Since $h < a < b$ ($5 < 7 < 10$), side $a$ can swing to two positions, forming **$2$ distinct triangles** ($B \\approx 45.6^\\circ$ or $134.4^\\circ$).",
      "calculatorTip": "Compare $a$ to $h = b\\sin A$ and $b$: if $h < a < b$ (with acute $A$), there are $2$ triangles!",
      "trap": "Choice D assumes $\\sin^{-1}(0.7143)$ has only one acute answer; Choice A assumes $a < b$ is impossible; Choice C is false.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Ambiguous Case (SSA)"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "SSA Ambiguous Case",
        "Law of Sines"
      ],
      "variantGroupId": "w2m3-trig-ssa-01"
    },
    {
      "id": "w2m3-110",
      "number": 110,
      "subtopic": "Trigonometry: Ambiguous Case (SSA)",
      "category": "Concept/Twist",
      "twistType": "SSA Zero-Triangle Condition",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "In $\\triangle ABC$, given $A = 40^\\circ$, $a = 5$, and $b = 10$, how many triangles exist?",
      "choices": [
        "$2$ triangles",
        "$1$ obtuse triangle",
        "$1$ right triangle",
        "$0$ triangles (no solution)"
      ],
      "answerIndex": 3,
      "solution": "The minimum required length for side $a$ to reach the base is $h = b\\sin A = 10\\sin 40^\\circ \\approx 6.43$. Since $a = 5 < 6.43$, side $a$ is too short to close the triangle ($\\sin B = \\frac{10\\sin 40^\\circ}{5} \\approx 1.286 > 1$).",
      "calculatorTip": "If $\\frac{b\\sin A}{a} > 1$ in Law of Sines, `Math ERROR` means $0$ triangles!",
      "trap": "Choices A, B, and C all fail because $\\sin B > 1$ has no real angle.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Ambiguous Case (SSA)"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "SSA Ambiguous Case",
        "No Solution"
      ],
      "variantGroupId": "w2m3-trig-ssa-02"
    },
    {
      "id": "w2m3-111",
      "number": 111,
      "subtopic": "Trigonometry: Ambiguous Case (SSA)",
      "category": "Concept/Twist",
      "twistType": "SSA One-Triangle When a >= b",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "Given $A = 35^\\circ$, $a = 12$, and $b = 9$, why is there **only $1$ triangle** instead of $2$?",
      "choices": [
        "Because $a \\ge b$, the obtuse supplement $B' = 180^\\circ - B$ would force $A + B' > 180^\\circ$ (equivalently $a > b$ guarantees $A > B$)",
        "Because $\\sin B > 1$ for the obtuse case",
        "Because $A = 35^\\circ$ is too small for an obtuse angle $B'$",
        "Because $a = b\\sin A$ forms a right triangle"
      ],
      "answerIndex": 0,
      "solution": "Since $a = 12 > b = 9$, angle $B$ must be smaller than $A = 35^\\circ$ ($B \\approx 25.5^\\circ$). The obtuse supplement $B' = 180^\\circ - 25.5^\\circ = 154.5^\\circ$ gives $A + B' = 189.5^\\circ > 180^\\circ$, which is impossible.",
      "calculatorTip": "Whenever $a \\ge b$, there is ALWAYS exactly $1$ triangle!",
      "trap": "Choice D is false ($9\\sin 35^\\circ \\approx 5.16 \\ne 12$); Choice B is false ($\\sin B = \\sin B'$); Choice C gives the opposite reason.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Ambiguous Case (SSA)"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "SSA Ambiguous Case",
        "Unique Triangle"
      ],
      "variantGroupId": "w2m3-trig-ssa-03"
    },
    {
      "id": "w2m3-112",
      "number": 112,
      "subtopic": "Trigonometry: Ambiguous Case (SSA)",
      "category": "Computation",
      "twistType": "SSA Obtuse Second Angle",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "In $\\triangle ABC$ with $A = 30^\\circ$, $a = 6$, and $b = 10$, find the **obtuse** possible value of angle $B$.",
      "choices": [
        "$123.56^\\circ$",
        "$150.00^\\circ$",
        "$56.44^\\circ$",
        "$93.56^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "By the Law of Sines, $\\sin B = \\frac{10\\sin 30^\\circ}{6} = \\frac{5}{6} \\implies B_1 = \\arcsin(5/6) \\approx 56.44^\\circ$. The obtuse second triangle has $B_2 = 180^\\circ - 56.44^\\circ = 123.56^\\circ$ (valid since $30^\\circ + 123.56^\\circ = 153.56^\\circ < 180^\\circ$).",
      "calculatorTip": "Type `180 - arcsin(10*sin(30)/6)` in **DEG** mode.",
      "trap": "Choice C ($56.44^\\circ$) is the acute angle $B_1$; Choice B uses $180^\\circ - A$; Choice D subtracts $A$ from $B_2$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Ambiguous Case (SSA)"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "SSA Ambiguous Case",
        "Law of Sines"
      ],
      "variantGroupId": "w2m3-trig-ssa-04"
    },
    {
      "id": "w2m3-113",
      "number": 113,
      "subtopic": "Trigonometry: Ambiguous Case (SSA)",
      "category": "Computation",
      "twistType": "SSA Smaller Third Side",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "For $\\triangle ABC$ with $A = 30^\\circ$, $a = 6$, and $b = 10$, what is the **shorter** possible length of side $c$?",
      "choices": [
        "$11.98$",
        "$8.66$",
        "$6.00$",
        "$5.34$"
      ],
      "answerIndex": 3,
      "solution": "From $\\sin B = 5/6$, the obtuse branch gives $B_2 = 123.56^\\circ$, leaving $C_2 = 180^\\circ - 30^\\circ - 123.56^\\circ = 26.44^\\circ$. By Law of Sines, $c_2 = \\frac{6\\sin 26.44^\\circ}{\\sin 30^\\circ} = 12\\sin 26.44^\\circ \\approx 5.34$.",
      "calculatorTip": "The shorter side $c_2$ always corresponds to the obtuse $B_2$ (smaller $C_2$).",
      "trap": "Choice A ($11.98$) is the longer side $c_1$; Choice C uses $c = a$; Choice B uses $10\\cos 30^\\circ$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Ambiguous Case (SSA)"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "SSA Ambiguous Case",
        "Law of Sines"
      ],
      "variantGroupId": "w2m3-trig-ssa-05"
    },
    {
      "id": "w2m3-114",
      "number": 114,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Computation",
      "twistType": "Quadrant Sign Trap Double Angle",
      "sourceTag": "Wave 2 Trig — Identities",
      "prompt": "If $\\sin\\theta = -\\dfrac{3}{5}$ and $\\theta$ lies in Quadrant III, find $\\sin(2\\theta)$.",
      "choices": [
        "$\\dfrac{24}{25}$",
        "$-\\dfrac{7}{25}$",
        "$\\dfrac{7}{25}$",
        "$-\\dfrac{24}{25}$"
      ],
      "answerIndex": 0,
      "solution": "In Quadrant III, both $\\sin\\theta$ and $\\cos\\theta$ are negative, so $\\cos\\theta = -\\sqrt{1 - (-3/5)^2} = -\\frac{4}{5}$. Therefore $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = 2\\left(-\\frac{3}{5}\\right)\\left(-\\frac{4}{5}\\right) = +\\frac{24}{25}$.",
      "calculatorTip": "Two negatives multiply to a positive: in QIII ($180^\\circ < \\theta < 270^\\circ$), $2\\theta$ lies in QI/QII where $\\sin(2\\theta) > 0$!",
      "trap": "Choice D ($-24/25$) wrongly takes $\\cos\\theta = +4/5$; Choices C and D compute $\\cos(2\\theta)$ instead of $\\sin(2\\theta)$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Double-Angle Identity",
        "Quadrant Sign"
      ],
      "variantGroupId": "w2m3-trig-id-01"
    },
    {
      "id": "w2m3-115",
      "number": 115,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Computation",
      "twistType": "Exact Half-Angle Radical",
      "sourceTag": "Wave 2 Trig — Identities",
      "prompt": "Using the half-angle identity, what is the exact value of $\\cos(15^\\circ)$?",
      "choices": [
        "$\\dfrac{\\sqrt{3} + 1}{2}$",
        "$\\dfrac{\\sqrt{2 + \\sqrt{2}}}{2}$",
        "$\\dfrac{\\sqrt{6} + \\sqrt{2}}{4}$",
        "$\\dfrac{\\sqrt{6} - \\sqrt{2}}{4}$"
      ],
      "answerIndex": 2,
      "solution": "Using $\\cos(45^\\circ - 30^\\circ) = \\cos 45^\\circ \\cos 30^\\circ + \\sin 45^\\circ \\sin 30^\\circ = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4} \\approx 0.9659$.",
      "calculatorTip": "Check numerically: `cos(15) = 0.9659`, and `(sqrt(6)+sqrt(2))/4 = 0.9659`.",
      "trap": "Choice D is $\\sin(15^\\circ)$; Choice A exceeds $1$; Choice B is $\\cos(22.5^\\circ)$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Exact Values",
        "Sum-Difference Identity"
      ],
      "variantGroupId": "w2m3-trig-id-02"
    },
    {
      "id": "w2m3-116",
      "number": 116,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Computation",
      "twistType": "Quadratic Trig Equation Root Count",
      "sourceTag": "Wave 2 Trig — Equations",
      "prompt": "How many solutions does $2\\cos^2 x - \\sin x - 1 = 0$ have in the interval $[0, 2\\pi)$?",
      "choices": [
        "$2$ solutions",
        "$3$ solutions",
        "$4$ solutions",
        "$1$ solution"
      ],
      "answerIndex": 1,
      "solution": "Replace $\\cos^2 x = 1 - \\sin^2 x$: $2(1 - \\sin^2 x) - \\sin x - 1 = 0 \\implies 2\\sin^2 x + \\sin x - 1 = 0 \\implies (2\\sin x - 1)(\\sin x + 1) = 0$. Thus $\\sin x = \\frac{1}{2}$ ($x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}$) or $\\sin x = -1$ ($x = \\frac{3\\pi}{2}$), giving **$3$ solutions**.",
      "calculatorTip": "Convert $\\cos^2 x$ to $1 - \\sin^2 x$ so the whole equation is a quadratic in $\\sin x$.",
      "trap": "Choice A misses $\\sin x = -1$; Choice C double-counts $\\sin x = -1$ at $3\\pi/2$; Choice D misses the QII root $5\\pi/6$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Trig Equations",
        "Pythagorean Identity"
      ],
      "variantGroupId": "w2m3-trig-eq-01"
    },
    {
      "id": "w2m3-117",
      "number": 117,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Computation",
      "twistType": "Sum-to-Product Exact Simplification",
      "sourceTag": "Wave 2 Trig — Identities",
      "prompt": "Evaluate $\\sin 75^\\circ + \\sin 15^\\circ$ in exact radical form.",
      "choices": [
        "$\\dfrac{\\sqrt{6}}{4}$",
        "$\\dfrac{\\sqrt{2}}{2}$",
        "$\\dfrac{\\sqrt{6}}{2}$",
        "$\\sqrt{3}$"
      ],
      "answerIndex": 2,
      "solution": "Apply $\\sin A + \\sin B = 2\\sin\\frac{A+B}{2}\\cos\\frac{A-B}{2}$: $\\sin 75^\\circ + \\sin 15^\\circ = 2\\sin 45^\\circ \\cos 30^\\circ = 2\\left(\\frac{\\sqrt{2}}{2}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\sqrt{6}}{2}$.",
      "calculatorTip": "Quick check: `sin(75) + sin(15) = 1.2247` and `sqrt(6)/2 = 1.2247`.",
      "trap": "Choice B is $\\sin 45^\\circ$; Choice D omits $\\sin 45^\\circ$; Choice A divides by an extra $2$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Sum-to-Product",
        "Exact Values"
      ],
      "variantGroupId": "w2m3-trig-id-03"
    },
    {
      "id": "w2m3-118",
      "number": 118,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Concept/Twist",
      "twistType": "Double-Angle Quotient Identity",
      "sourceTag": "Wave 2 Trig — Identities",
      "prompt": "For $\\sin(2x) \\ne 0$, the expression $\\dfrac{1 - \\cos(2x)}{\\sin(2x)}$ simplifies identically to:",
      "choices": [
        "$\\cot x$",
        "$\\tan x$",
        "$\\tan(2x)$",
        "$2\\tan x$"
      ],
      "answerIndex": 1,
      "solution": "Substitute $\\cos(2x) = 1 - 2\\sin^2 x$ and $\\sin(2x) = 2\\sin x\\cos x$: $\\frac{1 - (1 - 2\\sin^2 x)}{2\\sin x\\cos x} = \\frac{2\\sin^2 x}{2\\sin x\\cos x} = \\tan x$.",
      "calculatorTip": "Test with $x = 30^\\circ$: `(1 - cos 60)/sin 60 = 0.5 / 0.8660 = 0.5774 = tan 30`!",
      "trap": "Choice A ($\\cot x$) corresponds to $\\frac{1 + \\cos(2x)}{\\sin(2x)}$; Choice D keeps the $2$; Choice C doubles the angle.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Trig Identities",
        "Double Angle"
      ],
      "variantGroupId": "w2m3-trig-id-04"
    },
    {
      "id": "w2m3-119",
      "number": 119,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Computation",
      "twistType": "Cofunction Complementary Angle",
      "sourceTag": "Wave 2 Trig — Equations",
      "prompt": "Find the acute angle $x$ (in degrees) if $\\sin(3x - 10^\\circ) = \\cos(2x + 20^\\circ)$.",
      "choices": [
        "$20^\\circ$",
        "$14^\\circ$",
        "$16^\\circ$",
        "$30^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "Since $\\sin\\alpha = \\cos\\beta$ for acute angles when $\\alpha + \\beta = 90^\\circ$, set $(3x - 10^\\circ) + (2x + 20^\\circ) = 90^\\circ \\implies 5x + 10^\\circ = 90^\\circ \\implies 5x = 80^\\circ \\implies x = 16^\\circ$.",
      "calculatorTip": "For $\\sin(\\alpha) = \\cos(\\beta)$ or $\\tan(\\alpha) = \\cot(\\beta)$, set $\\alpha + \\beta = 90^\\circ$.",
      "trap": "Choice A sets $5x = 100^\\circ$ (wrong sign on $+10^\\circ$); Choice D sets $3x - 10 = 2x + 20$; Choice B uses $70^\\circ/5$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Cofunction Identity",
        "Acute Angles"
      ],
      "variantGroupId": "w2m3-trig-eq-02"
    },
    {
      "id": "w2m3-120",
      "number": 120,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Computation",
      "twistType": "Harmonic Addition Maximum Value",
      "sourceTag": "Wave 2 Trig — Identities",
      "prompt": "What is the **maximum value** of $f(x) = 3\\sin x + 4\\cos x + 2$?",
      "choices": [
        "$7$",
        "$5$",
        "$6$",
        "$9$"
      ],
      "answerIndex": 0,
      "solution": "Combine $a\\sin x + b\\cos x = R\\sin(x + \\phi)$ with $R = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + 4^2} = 5$. Since the maximum of $5\\sin(x + \\phi)$ is $5$, the maximum of $f(x)$ is $5 + 2 = 7$.",
      "calculatorTip": "Never add $3 + 4 = 7$ as the amplitude—$\\sin x$ and $\\cos x$ peak $90^\\circ$ apart, so their combined amplitude is $\\sqrt{3^2 + 4^2} = 5$!",
      "trap": "Choice D ($9$) adds $3 + 4 + 2$ directly; Choice B ($5$) forgets the $+2$ vertical shift; Choice C uses $4 + 2$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Harmonic Addition",
        "Maximum Value"
      ],
      "variantGroupId": "w2m3-trig-id-05"
    },
    {
      "id": "w2m3-121",
      "number": 121,
      "subtopic": "Trigonometry: Identities & Equations",
      "category": "Concept/Twist",
      "twistType": "Dividing by Variable Trig Factor Trap",
      "sourceTag": "Wave 2 Trig — Equations",
      "prompt": "A student solves $\\sin(2x) = \\sin x$ on $[0, 2\\pi)$ by dividing both sides by $\\sin x$ to get $2\\cos x = 1$, finding only $x = \\frac{\\pi}{3}, \\frac{5\\pi}{3}$. Which valid solutions were lost?",
      "choices": [
        "$x = \\frac{\\pi}{2}$ and $x = \\frac{3\\pi}{2}$",
        "$x = 0$ and $x = \\pi$ (where $\\sin x = 0$)",
        "$x = \\frac{2\\pi}{3}$ and $x = \\frac{4\\pi}{3}$",
        "No solutions were lost; $\\sin x = 0$ is extraneous"
      ],
      "answerIndex": 1,
      "solution": "Always factor instead of dividing: $\\sin x(2\\cos x - 1) = 0$. Dividing by $\\sin x$ illegally discards $\\sin x = 0$, which gives $x = 0$ and $x = \\pi$ on $[0, 2\\pi)$.",
      "calculatorTip": "Never divide a trig equation by $\\sin x$ or $\\cos x$—move everything to one side and factor!",
      "trap": "Choice A gives $\\cos x = 0$; Choice C gives $\\cos x = -1/2$; Choice D ignores that $0 = 0$ satisfies $\\sin(2x) = \\sin x$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Identities & Equations"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Trig Equations",
        "Lost Root Trap"
      ],
      "variantGroupId": "w2m3-trig-eq-03"
    },
    {
      "id": "w2m3-122",
      "number": 122,
      "subtopic": "Trigonometry: Sinusoids & Phase Shift",
      "category": "Concept/Twist",
      "twistType": "Factored Phase Shift C/B Trap",
      "sourceTag": "Wave 2 Trig — Sinusoids",
      "prompt": "What are the **amplitude**, **period**, and **phase shift** of $y = 4\\sin\\!\\left(2x - \\dfrac{\\pi}{3}\\right) + 1$?",
      "choices": [
        "Amplitude $4$, Period $\\pi$, Phase shift $\\dfrac{\\pi}{6}$ right",
        "Amplitude $5$, Period $\\pi$, Phase shift $\\dfrac{\\pi}{3}$ left",
        "Amplitude $4$, Period $2\\pi$, Phase shift $\\dfrac{\\pi}{6}$ left",
        "Amplitude $4$, Period $\\pi$, Phase shift $\\dfrac{\\pi}{3}$ right"
      ],
      "answerIndex": 0,
      "solution": "Factor $B = 2$ out of the argument: $y = 4\\sin\\!\\left(2\\left(x - \\frac{\\pi}{6}\\right)\\right) + 1$. Thus amplitude $|A| = 4$, period $T = \\frac{2\\pi}{2} = \\pi$, and phase shift is $\\frac{C}{B} = \\frac{\\pi/3}{2} = \\frac{\\pi}{6}$ to the **right**.",
      "calculatorTip": "Always factor out $B$ in $A\\sin(Bx - C) = A\\sin(B(x - C/B))$ before reading the phase shift!",
      "trap": "Choice D forgets to divide $C = \\pi/3$ by $B = 2$; Choice C uses the wrong period and direction; Choice B adds the vertical shift $+1$ to amplitude.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Sinusoids & Phase Shift"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Phase Shift",
        "Sinusoidal Parameters"
      ],
      "variantGroupId": "w2m3-trig-sin-01"
    },
    {
      "id": "w2m3-123",
      "number": 123,
      "subtopic": "Trigonometry: Sinusoids & Phase Shift",
      "category": "Concept/Twist",
      "twistType": "Negative Coefficient Amplitude Trap",
      "sourceTag": "Wave 2 Trig — Sinusoids",
      "prompt": "What is the **amplitude** and **period** of $y = -3\\cos(4x)$?",
      "choices": [
        "Amplitude $3$, Period $8\\pi$",
        "Amplitude $-3$, Period $\\dfrac{\\pi}{2}$",
        "Amplitude $3$, Period $\\dfrac{\\pi}{2}$",
        "Amplitude $3$, Period $2\\pi$"
      ],
      "answerIndex": 2,
      "solution": "Amplitude is always non-negative: $|A| = |-3| = 3$ (the minus sign reflects the wave vertically). The period is $T = \\frac{2\\pi}{B} = \\frac{2\\pi}{4} = \\frac{\\pi}{2}$.",
      "calculatorTip": "Amplitude = $|A| \\ge 0$ (never negative!); Period of $\\sin/\\cos$ = $2\\pi/|B|$.",
      "trap": "Choice B leaves amplitude negative; Choice A multiplies $2\\pi \\times 4$ instead of dividing; Choice D ignores $B=4$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Sinusoids & Phase Shift"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Amplitude",
        "Period"
      ],
      "variantGroupId": "w2m3-trig-sin-02"
    },
    {
      "id": "w2m3-124",
      "number": 124,
      "subtopic": "Trigonometry: Sinusoids & Phase Shift",
      "category": "Concept/Twist",
      "twistType": "Tangent Period pi/B Trap",
      "sourceTag": "Wave 2 Trig — Sinusoids",
      "prompt": "What is the fundamental **period** of $y = 5\\tan(3x - \\pi)$?",
      "choices": [
        "$3\\pi$",
        "$\\dfrac{\\pi}{3}$",
        "$\\pi$",
        "$\\dfrac{2\\pi}{3}$"
      ],
      "answerIndex": 1,
      "solution": "The base period of $\\tan u$ and $\\cot u$ is $\\pi$ (not $2\\pi$). Therefore the period of $\\tan(Bx - C)$ is $\\frac{\\pi}{|B|} = \\frac{\\pi}{3}$.",
      "calculatorTip": "$\\sin, \\cos, \\sec, \\csc$ have period $2\\pi/B$; $\\tan$ and $\\cot$ have period $\\pi/B$!",
      "trap": "Choice D uses $2\\pi/3$; Choice A multiplies by $3$; Choice C ignores $B = 3$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Sinusoids & Phase Shift"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Tangent Period",
        "Sinusoidal Parameters"
      ],
      "variantGroupId": "w2m3-trig-sin-03"
    },
    {
      "id": "w2m3-125",
      "number": 125,
      "subtopic": "Trigonometry: Sinusoids & Phase Shift",
      "category": "Computation",
      "twistType": "AC Waveform Time Shift",
      "sourceTag": "Wave 2 Trig — Sinusoids",
      "prompt": "An AC voltage is given by $v(t) = 170\\sin\\!\\left(120\\pi t - \\dfrac{\\pi}{6}\\right)\\text{ V}$. What is the time shift (in milliseconds) relative to $170\\sin(120\\pi t)$?",
      "choices": [
        "$16.67\\text{ ms}$ lag",
        "$1.39\\text{ ms}$ lag",
        "$0.52\\text{ ms}$ lag",
        "$2.78\\text{ ms}$ lag"
      ],
      "answerIndex": 1,
      "solution": "Factor out $\\omega = 120\\pi$: $120\\pi\\left(t - \\frac{\\pi/6}{120\\pi}\\right) = 120\\pi\\left(t - \\frac{1}{720}\\right)$. Thus the wave lags by $\\Delta t = \\frac{1}{720}\\text{ s} \\approx 1.39\\text{ ms}$.",
      "calculatorTip": "Time shift $\\Delta t = \\frac{\\phi}{\\omega} = \\frac{\\pi/6}{120\\pi} = \\frac{1}{720}\\text{ s} = 1.39\\text{ ms}$.",
      "trap": "Choice A ($16.67\\text{ ms}$) is one full period $1/60\\text{ s}$; Choice D ($2.78\\text{ ms}$) uses $30^\\circ$ of $1/120\\text{ s}$; Choice C uses $\\pi/6$ directly in ms.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Sinusoids & Phase Shift"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Phase Shift",
        "AC Waveform"
      ],
      "variantGroupId": "w2m3-trig-sin-04"
    },
    {
      "id": "w2m3-126",
      "number": 126,
      "subtopic": "Trigonometry: Sinusoids & Phase Shift",
      "category": "Computation",
      "twistType": "Reconstructing Sinusoid from Max/Min/Period",
      "sourceTag": "Wave 2 Trig — Sinusoids",
      "prompt": "A sine wave $y = A\\sin(Bx) + D$ ($A, B > 0$) has a maximum of $10$, a minimum of $2$, and a period of $\\dfrac{\\pi}{2}$. Find $A, B,$ and $D$.",
      "choices": [
        "$A = 4,\\; B = 4,\\; D = 6$",
        "$A = 4,\\; B = \\dfrac{\\pi}{2},\\; D = 6$",
        "$A = 8,\\; B = 4,\\; D = 6$",
        "$A = 6,\\; B = 4,\\; D = 4$"
      ],
      "answerIndex": 0,
      "solution": "Vertical shift $D = \\frac{\\max + \\min}{2} = \\frac{10 + 2}{2} = 6$. Amplitude $A = \\frac{\\max - \\min}{2} = \\frac{10 - 2}{2} = 4$. Frequency $B = \\frac{2\\pi}{T} = \\frac{2\\pi}{\\pi/2} = 4$.",
      "calculatorTip": "Midline $D = (\\max + \\min)/2$, Amplitude $A = (\\max - \\min)/2$, $B = 2\\pi / T$.",
      "trap": "Choice C uses peak-to-peak $10 - 2 = 8$ as amplitude; Choice B sets $B = T$; Choice D swaps $A$ and $D$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Sinusoids & Phase Shift"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Sinusoidal Modeling",
        "Amplitude & Midline"
      ],
      "variantGroupId": "w2m3-trig-sin-05"
    },
    {
      "id": "w2m3-127",
      "number": 127,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Law of Cosines SAS",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "In $\\triangle ABC$, $b = 8$, $c = 10$, and $A = 60^\\circ$. Find side $a$.",
      "choices": [
        "$12.81$",
        "$9.17$",
        "$6.00$",
        "$15.62$"
      ],
      "answerIndex": 1,
      "solution": "By the Law of Cosines, $a^2 = b^2 + c^2 - 2bc\\cos A = 8^2 + 10^2 - 2(8)(10)\\cos 60^\\circ = 64 + 100 - 80 = 84$, so $a = \\sqrt{84} \\approx 9.17$.",
      "calculatorTip": "In **DEG** mode: `sqrt(8^2 + 10^2 - 2*8*10*cos(60)) = 9.165`.",
      "trap": "Choice D ($\\sqrt{244}$) uses $+2bc\\cos A$ instead of $-2bc\\cos A$; Choice C guesses $3$-$4$-$5$ scaling; Choice A omits the $2$ in $2bc\\cos A$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Law of Cosines",
        "SAS"
      ],
      "variantGroupId": "w2m3-trig-obl-01"
    },
    {
      "id": "w2m3-128",
      "number": 128,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Law of Cosines Largest Angle",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "A triangle has sides $5, 7,$ and $10$. Find its **largest** interior angle.",
      "choices": [
        "$111.80^\\circ$",
        "$104.48^\\circ$",
        "$90.00^\\circ$",
        "$68.20^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "The largest angle $C$ is opposite the longest side $c = 10$. By the Law of Cosines, $\\cos C = \\frac{5^2 + 7^2 - 10^2}{2(5)(7)} = \\frac{-26}{70} = -\\frac{13}{35} \\implies C = \\arccos(-13/35) \\approx 111.80^\\circ$.",
      "calculatorTip": "Negative $\\cos C$ automatically means $C$ is **obtuse** ($> 90^\\circ$)—no ambiguous case with $\\arccos$!",
      "trap": "Choice D ($68.20^\\circ$) drops the minus sign in $\\cos C$; Choice C assumes a right triangle; Choice B uses $2(7)(10)$ in the denominator.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Law of Cosines",
        "SSS"
      ],
      "variantGroupId": "w2m3-trig-obl-02"
    },
    {
      "id": "w2m3-129",
      "number": 129,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Heron's Area Formula",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "Find the area of a triangle with sides $a = 7$, $b = 8$, and $c = 9$.",
      "choices": [
        "$53.67$",
        "$26.83$",
        "$28.00$",
        "$13.42$"
      ],
      "answerIndex": 1,
      "solution": "Semiperimeter $s = \\frac{7 + 8 + 9}{2} = 12$. By Heron's formula, $K = \\sqrt{s(s-a)(s-b)(s-c)} = \\sqrt{12(5)(4)(3)} = \\sqrt{720} \\approx 26.83$.",
      "calculatorTip": "Check $s = (a+b+c)/2$ first, then compute $\\sqrt{s(s-a)(s-b)(s-c)}$.",
      "trap": "Choice C ($\\frac{1}{2}(7)(8)$) treats it as a right triangle; Choice A doubles the area; Choice D halves the area.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Heron's Formula",
        "Triangle Area"
      ],
      "variantGroupId": "w2m3-trig-obl-03"
    },
    {
      "id": "w2m3-130",
      "number": 130,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Navigation Bearings Right Angle",
      "sourceTag": "Wave 2 Trig — Bearings",
      "prompt": "A ship sails $20\\text{ km}$ on a bearing of $\\text{N }30^\\circ\\text{ E}$, then turns and sails $15\\text{ km}$ on a bearing of $\\text{S }60^\\circ\\text{ E}$. How far is the ship from its starting point?",
      "choices": [
        "$25.0\\text{ km}$",
        "$13.2\\text{ km}$",
        "$30.4\\text{ km}$",
        "$35.0\\text{ km}$"
      ],
      "answerIndex": 0,
      "solution": "At the turning point, the incoming path comes from $\\text{S }30^\\circ\\text{ W}$ and the outgoing path goes $\\text{S }60^\\circ\\text{ E}$, so the interior angle between the two legs is $30^\\circ + 60^\\circ = 90^\\circ$. By Pythagoras, $d = \\sqrt{20^2 + 15^2} = 25.0\\text{ km}$.",
      "calculatorTip": "Draw the N–S vertical line at the turn: $\\text{N }30^\\circ\\text{ E}$ back-bearing is $\\text{S }30^\\circ\\text{ W}$, plus $\\text{S }60^\\circ\\text{ E}$ gives $90^\\circ$.",
      "trap": "Choice D adds $20 + 15$; Choice B uses $60^\\circ$ as the interior angle; Choice C uses $120^\\circ$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Bearings",
        "Navigation"
      ],
      "variantGroupId": "w2m3-trig-bear-01"
    },
    {
      "id": "w2m3-131",
      "number": 131,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Double-Observation Elevation",
      "sourceTag": "Wave 2 Trig — Heights & Distances",
      "prompt": "From point $A$, the angle of elevation to the top of a tower is $30^\\circ$. Walking $40\\text{ m}$ directly toward the tower to point $B$, the angle of elevation becomes $45^\\circ$. Find the height of the tower.",
      "choices": [
        "$54.64\\text{ m}$",
        "$40.00\\text{ m}$",
        "$23.09\\text{ m}$",
        "$29.28\\text{ m}$"
      ],
      "answerIndex": 0,
      "solution": "Using the standard double-elevation formula $d = h(\\cot\\alpha - \\cot\\beta)$: $40 = h(\\cot 30^\\circ - \\cot 45^\\circ) = h(\\sqrt{3} - 1) \\implies h = \\frac{40}{\\sqrt{3} - 1} \\approx 54.64\\text{ m}$.",
      "calculatorTip": "Shortcut: $h = \\frac{d}{\\cot\\alpha - \\cot\\beta}$ whenever both observations are on the same side of the tower.",
      "trap": "Choice C uses $40\\tan 30^\\circ$; Choice B assumes $h = d$; Choice D uses $\\tan\\beta - \\tan\\alpha$ instead of $\\cot\\alpha - \\cot\\beta$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Angle of Elevation",
        "Heights & Distances"
      ],
      "variantGroupId": "w2m3-trig-elev-01"
    },
    {
      "id": "w2m3-132",
      "number": 132,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Mollweide's Equation Verification",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "In $\\triangle ABC$, $a = 14$, $b = 10$, $c = 8$, and $C = 34.05^\\circ$. Using **Mollweide's equation** $\\dfrac{a - b}{c} = \\dfrac{\\sin\\frac{A - B}{2}}{\\cos\\frac{C}{2}}$, find $A - B$.",
      "choices": [
        "$42.10^\\circ$",
        "$28.56^\\circ$",
        "$57.12^\\circ$",
        "$31.61^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "Compute $\\sin\\frac{A - B}{2} = \\frac{14 - 10}{8}\\cos\\!\\left(\\frac{34.05^\\circ}{2}\\right) = 0.5\\cos(17.02^\\circ) = 0.47809$. Taking $\\arcsin$ gives $\\frac{A - B}{2} = 28.56^\\circ$, so $A - B = 57.12^\\circ$.",
      "calculatorTip": "Don't forget to multiply $\\arcsin(\\dots)$ by $2$ because Mollweide's formula has $\\frac{A-B}{2}$ inside $\\sin$!",
      "trap": "Choice B ($28.56^\\circ$) forgets to multiply by $2$; Choices D and D use $\\sin(C/2)$ instead of $\\cos(C/2)$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Mollweide Equation",
        "Oblique Triangles"
      ],
      "variantGroupId": "w2m3-trig-obl-04"
    },
    {
      "id": "w2m3-133",
      "number": 133,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "Sector Area Radian Conversion Trap",
      "sourceTag": "Wave 2 Trig — Circular Measure",
      "prompt": "Find the area of a circular sector of radius $r = 12\\text{ cm}$ and central angle $\\theta = 120^\\circ$.",
      "choices": [
        "$8640\\text{ cm}^2$",
        "$301.59\\text{ cm}^2$",
        "$75.40\\text{ cm}^2$",
        "$150.80\\text{ cm}^2$"
      ],
      "answerIndex": 3,
      "solution": "Convert $\\theta$ to radians first: $\\theta = 120^\\circ \\times \\frac{\\pi}{180^\\circ} = \\frac{2\\pi}{3}\\text{ rad}$. Then $A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}(12)^2\\left(\\frac{2\\pi}{3}\\right) = 48\\pi \\approx 150.80\\text{ cm}^2$.",
      "calculatorTip": "In $s = r\\theta$ and $A = \\frac{1}{2}r^2\\theta$, $\\theta$ MUST be in **radians** (never degrees!).",
      "trap": "Choice B ($301.59$) forgets the $\\frac{1}{2}$ in $\\frac{1}{2}r^2\\theta$; Choice C halves the area; Choice A plugs $\\theta = 120^\\circ$ directly without converting to radians.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Sector Area",
        "Radian Trap"
      ],
      "variantGroupId": "w2m3-trig-circ-01"
    },
    {
      "id": "w2m3-134",
      "number": 134,
      "subtopic": "Trigonometry: Oblique Triangles & Bearings",
      "category": "Computation",
      "twistType": "SAS Triangle Area",
      "sourceTag": "Wave 2 Trig — Oblique Triangles",
      "prompt": "Find the area of $\\triangle ABC$ if $a = 12$, $b = 15$, and included angle $C = 42^\\circ$.",
      "choices": [
        "$120.44$",
        "$60.22$",
        "$66.88$",
        "$90.00$"
      ],
      "answerIndex": 1,
      "solution": "Use $K = \\frac{1}{2}ab\\sin C = \\frac{1}{2}(12)(15)\\sin 42^\\circ = 90\\sin 42^\\circ \\approx 60.22$.",
      "calculatorTip": "Use `0.5 * 12 * 15 * sin(42)` in **DEG** mode.",
      "trap": "Choice A ($120.44$) forgets the $\\frac{1}{2}$; Choice C uses $\\cos 42^\\circ$ instead of $\\sin 42^\\circ$; Choice D omits $\\sin 42^\\circ$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Oblique Triangles & Bearings"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Triangle Area",
        "SAS"
      ],
      "variantGroupId": "w2m3-trig-obl-05"
    },
    {
      "id": "w2m3-135",
      "number": 135,
      "subtopic": "Trigonometry: Inverse Trig & Principal Range",
      "category": "Concept/Twist",
      "twistType": "Inverse Cosine Principal Range Trap",
      "sourceTag": "Wave 2 Trig — Inverse Trig",
      "prompt": "What is the exact value of $\\arccos\\!\\left(\\cos\\left(\\dfrac{4\\pi}{3}\\right)\\right)$?",
      "choices": [
        "$\\dfrac{2\\pi}{3}$",
        "$\\dfrac{4\\pi}{3}$",
        "$-\\dfrac{2\\pi}{3}$",
        "$\\dfrac{\\pi}{3}$"
      ],
      "answerIndex": 0,
      "solution": "The principal range of $\\arccos$ is $[0, \\pi]$, so $\\arccos(\\cos x)$ does NOT equal $4\\pi/3 > \\pi$. Since $\\cos(4\\pi/3) = -1/2$, the unique angle in $[0, \\pi]$ with cosine $-1/2$ is $\\frac{2\\pi}{3}$.",
      "calculatorTip": "Remember principal ranges: $\\arcsin, \\arctan \\in [-\\pi/2, \\pi/2]$; $\\arccos \\in [0, \\pi]$.",
      "trap": "Choice B blindly cancels $\\arccos$ and $\\cos$; Choice C is outside $[0, \\pi]$; Choice D gives $+1/2$ instead of $-1/2$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Inverse Trig & Principal Range"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Inverse Trig",
        "Principal Range"
      ],
      "variantGroupId": "w2m3-trig-inv-01"
    },
    {
      "id": "w2m3-136",
      "number": 136,
      "subtopic": "Trigonometry: Inverse Trig & Principal Range",
      "category": "Concept/Twist",
      "twistType": "Inverse Sine Principal Range Trap",
      "sourceTag": "Wave 2 Trig — Inverse Trig",
      "prompt": "Evaluate $\\arcsin\\!\\left(\\sin\\left(\\dfrac{5\\pi}{6}\\right)\\right)$.",
      "choices": [
        "$\\dfrac{\\pi}{3}$",
        "$\\dfrac{5\\pi}{6}$",
        "$\\dfrac{\\pi}{6}$",
        "$-\\dfrac{\\pi}{6}$"
      ],
      "answerIndex": 2,
      "solution": "The principal range of $\\arcsin$ is $[-\\pi/2, \\pi/2]$. Since $\\sin(5\\pi/6) = 1/2$, the unique angle in $[-\\pi/2, \\pi/2]$ with sine $1/2$ is $\\frac{\\pi}{6}$.",
      "calculatorTip": "$\\arcsin(\\sin x) = x$ ONLY when $x \\in [-\\pi/2, \\pi/2]$!",
      "trap": "Choice B is outside $[-\\pi/2, \\pi/2]$; Choice D gives $-1/2$; Choice A gives $\\sqrt{3}/2$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Inverse Trig & Principal Range"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Inverse Trig",
        "Principal Range"
      ],
      "variantGroupId": "w2m3-trig-inv-02"
    },
    {
      "id": "w2m3-137",
      "number": 137,
      "subtopic": "Trigonometry: Inverse Trig & Principal Range",
      "category": "Computation",
      "twistType": "Trig of Inverse Trig Right Triangle",
      "sourceTag": "Wave 2 Trig — Inverse Trig",
      "prompt": "Evaluate $\\cos\\!\\left(\\arcsin\\!\\left(\\dfrac{5}{13}\\right)\\right)$ exactly.",
      "choices": [
        "$\\dfrac{8}{13}$",
        "$\\dfrac{13}{12}$",
        "$\\dfrac{5}{12}$",
        "$\\dfrac{12}{13}$"
      ],
      "answerIndex": 3,
      "solution": "Let $\\theta = \\arcsin(5/13) \\in (0, \\pi/2)$. In a $5$-$12$-$13$ right triangle, opposite $= 5$ and hypotenuse $= 13$, so adjacent $= 12$ and $\\cos\\theta = \\frac{12}{13}$.",
      "calculatorTip": "Draw a right triangle with opposite $= 5$, hypotenuse $= 13$, and read $\\cos\\theta = \\text{adj}/\\text{hyp}$.",
      "trap": "Choice C is $\\tan\\theta$; Choice A subtracts $13 - 5 = 8$ instead of using Pythagoras; Choice B is $\\sec\\theta$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Inverse Trig & Principal Range"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Inverse Trig",
        "Right Triangle"
      ],
      "variantGroupId": "w2m3-trig-inv-03"
    },
    {
      "id": "w2m3-138",
      "number": 138,
      "subtopic": "Trigonometry: Inverse Trig & Principal Range",
      "category": "Computation",
      "twistType": "Inverse Trig Negative Argument QII",
      "sourceTag": "Wave 2 Trig — Inverse Trig",
      "prompt": "Find the exact value of $\\tan\\!\\left(\\arccos\\!\\left(-\\dfrac{3}{5}\\right)\\right)$.",
      "choices": [
        "$-\\dfrac{4}{3}$",
        "$-\\dfrac{3}{4}$",
        "$\\dfrac{4}{5}$",
        "$\\dfrac{4}{3}$"
      ],
      "answerIndex": 0,
      "solution": "Since $\\arccos(-3/5)$ lies in Quadrant II ($\\pi/2 < \\theta < \\pi$), $\\cos\\theta = -3/5$ and $\\sin\\theta = +4/5 > 0$. Thus $\\tan\\theta = \\frac{4/5}{-3/5} = -\\frac{4}{3}$.",
      "calculatorTip": "$\\arccos(\\text{negative})$ is ALWAYS in Quadrant II, where $\\tan\\theta < 0$!",
      "trap": "Choice D drops the minus sign; Choice B reports $\\cot\\theta$; Choice C reports $\\sin\\theta$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Inverse Trig & Principal Range"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Inverse Trig",
        "Quadrant II"
      ],
      "variantGroupId": "w2m3-trig-inv-04"
    },
    {
      "id": "w2m3-139",
      "number": 139,
      "subtopic": "Trigonometry: Spherical Trigonometry",
      "category": "Computation",
      "twistType": "Spherical Excess & Triangle Area",
      "sourceTag": "Wave 2 Trig — Spherical",
      "prompt": "A spherical triangle on a sphere of radius $R = 10\\text{ m}$ has angles $A = 100^\\circ$, $B = 95^\\circ$, and $C = 85^\\circ$. Find its surface area.",
      "choices": [
        "$349.07\\text{ m}^2$",
        "$488.69\\text{ m}^2$",
        "$55.56\\text{ m}^2$",
        "$174.53\\text{ m}^2$"
      ],
      "answerIndex": 3,
      "solution": "Compute the spherical excess $E = (A + B + C) - 180^\\circ = (100^\\circ + 95^\\circ + 85^\\circ) - 180^\\circ = 100^\\circ$. The area is $K = \\frac{\\pi R^2 E}{180^\\circ} = \\frac{\\pi(100)(100)}{180} \\approx 174.53\\text{ m}^2$.",
      "calculatorTip": "Always subtract $180^\\circ$ to get $E$ first—never plug $A+B+C$ into the area formula!",
      "trap": "Choice B ($488.69$) uses $A+B+C = 280^\\circ$ instead of $E = 100^\\circ$; Choice A ($349.07$) divides by $90^\\circ$; Choice C omits $\\pi$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Spherical Trigonometry"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Spherical Trigonometry",
        "Spherical Excess"
      ],
      "variantGroupId": "w2m3-trig-sph-01"
    },
    {
      "id": "w2m3-140",
      "number": 140,
      "subtopic": "Trigonometry: Spherical Trigonometry",
      "category": "Computation",
      "twistType": "Napier's Rule Spherical Hypotenuse",
      "sourceTag": "Wave 2 Trig — Spherical",
      "prompt": "In a right spherical triangle ($C = 90^\\circ$) with sides $a = 40^\\circ$ and $b = 50^\\circ$, find the hypotenuse $c$ using Napier's rules.",
      "choices": [
        "$64.03^\\circ$",
        "$29.50^\\circ$",
        "$60.50^\\circ$",
        "$90.00^\\circ$"
      ],
      "answerIndex": 2,
      "solution": "By Napier's rule ($\\sin(\\text{middle}) = \\prod\\cos(\\text{opposite})$) with complement $\\bar{c} = 90^\\circ - c$: $\\sin(90^\\circ - c) = \\cos c = \\cos a \\cos b = \\cos 40^\\circ \\cos 50^\\circ \\approx 0.49240$. Thus $c = \\arccos(0.49240) \\approx 60.50^\\circ$.",
      "calculatorTip": "Spherical Pythagorean theorem: $\\cos c = \\cos a \\cos b$ (in **DEG** mode!).",
      "trap": "Choice A ($\\sqrt{40^2 + 50^2}$) uses flat Euclidean Pythagoras; Choice B uses $\\arcsin$ instead of $\\arccos$; Choice D assumes $a+b=90^\\circ \\implies c=90^\\circ$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Spherical Trigonometry"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Spherical Trigonometry",
        "Napier's Rules"
      ],
      "variantGroupId": "w2m3-trig-sph-02"
    },
    {
      "id": "w2m3-141",
      "number": 141,
      "subtopic": "Trigonometry: Spherical Trigonometry",
      "category": "Computation",
      "twistType": "Napier's Rule Side from Hypotenuse & Angle",
      "sourceTag": "Wave 2 Trig — Spherical",
      "prompt": "In a right spherical triangle ($C = 90^\\circ$) with $c = 60^\\circ$ and $A = 45^\\circ$, find side $a$.",
      "choices": [
        "$37.76^\\circ$",
        "$52.24^\\circ$",
        "$42.43^\\circ$",
        "$30.00^\\circ$"
      ],
      "answerIndex": 0,
      "solution": "By Napier's rules (or Spherical Law of Sines with $\\sin C = 1$), $\\sin a = \\sin c \\sin A = \\sin 60^\\circ \\sin 45^\\circ = \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{6}}{4} \\approx 0.61237 \\implies a \\approx 37.76^\\circ$.",
      "calculatorTip": "Use `arcsin(sin(60)*sin(45))` in **DEG** mode.",
      "trap": "Choice B ($52.24^\\circ$) is the complement $90^\\circ - a$; Choice C ($42.43^\\circ$) uses flat $60\\sin 45^\\circ$; Choice D uses $\\cos 60^\\circ$.",
      "path": [
        "Mathematics",
        "Algebra, Trigonometry & Geometry",
        "Trigonometry",
        "Trigonometry: Spherical Trigonometry"
      ],
      "prcTopic": "B. Trigonometry",
      "secondaryTags": [
        "Spherical Trigonometry",
        "Napier's Rules"
      ],
      "variantGroupId": "w2m3-trig-sph-03"
    },
    {
      "id": "w2m3-142",
      "number": 142,
      "subtopic": "Advanced Math: Gamma Function",
      "category": "Computation",
      "twistType": "April 2026 Lead: Gamma Factorial Ratio",
      "sourceTag": "Wave 2 Adv — April 2026 Lead",
      "prompt": "Evaluate $\\dfrac{\\Gamma(7)}{3\\,\\Gamma(4)}$.",
      "choices": [
        "$280$",
        "$20$",
        "$40$",
        "$120$"
      ],
      "answerIndex": 2,
      "solution": "For positive integers, $\\Gamma(n) = (n - 1)!$. Therefore $\\frac{\\Gamma(7)}{3\\,\\Gamma(4)} = \\frac{6!}{3 \\cdot 3!} = \\frac{720}{3 \\times 6} = \\frac{720}{18} = 40$.",
      "calculatorTip": "Remember the shift: $\\Gamma(n) = (n - 1)!$, NOT $n!$ — check $\\Gamma(7) = 6! = 720$ and $\\Gamma(4) = 3! = 6$.",
      "trap": "Choice D ($120$) omits the factor of $3$ in the denominator; Choice A ($280$) uses $7!/(3 \\cdot 4!) = 70$ or similar factorial shift error; Choice B divides $40$ by $2$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Gamma Function"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Gamma Function",
        "April 2026 Lead"
      ],
      "variantGroupId": "w2m3-adv-gam-01"
    },
    {
      "id": "w2m3-143",
      "number": 143,
      "subtopic": "Advanced Math: Gamma Function",
      "category": "Computation",
      "twistType": "Half-Integer Gamma Evaluation",
      "sourceTag": "Wave 2 Adv — Gamma Function",
      "prompt": "Find the exact value of $\\Gamma\\!\\left(\\dfrac{5}{2}\\right)$.",
      "choices": [
        "$\\dfrac{\\sqrt{\\pi}}{2}$",
        "$\\dfrac{15\\sqrt{\\pi}}{8}$",
        "$\\dfrac{3\\sqrt{\\pi}}{4}$",
        "$\\dfrac{3\\pi}{4}$"
      ],
      "answerIndex": 2,
      "solution": "Apply the recurrence $\\Gamma(x + 1) = x\\,\\Gamma(x)$ repeatedly: $\\Gamma\\!\\left(\\frac{5}{2}\\right) = \\frac{3}{2}\\,\\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{3}{2}\\cdot\\frac{1}{2}\\,\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\frac{3}{4}\\sqrt{\\pi}$.",
      "calculatorTip": "Always step down by $1$ BEFORE multiplying: $\\Gamma(5/2) = (3/2)(1/2)\\sqrt{\\pi}$.",
      "trap": "Choice B ($\\frac{15}{8}\\sqrt{\\pi}$) is $\\Gamma(7/2)$; Choice A is $\\Gamma(3/2)$; Choice D forgets the square root on $\\pi$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Gamma Function"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Gamma Function",
        "Half-Integer"
      ],
      "variantGroupId": "w2m3-adv-gam-02"
    },
    {
      "id": "w2m3-144",
      "number": 144,
      "subtopic": "Advanced Math: Gamma Function",
      "category": "Concept/Twist",
      "twistType": "Gamma Integral Recognition",
      "sourceTag": "Wave 2 Adv — Gamma Function",
      "prompt": "The improper integral $\\displaystyle\\int_0^\\infty t^4 e^{-t}\\,dt$ equals:",
      "choices": [
        "$6$",
        "$4$",
        "$120$",
        "$24$"
      ],
      "answerIndex": 3,
      "solution": "By definition, $\\Gamma(n) = \\int_0^\\infty t^{n-1} e^{-t}\\,dt$. Matching $n - 1 = 4$ gives $n = 5$, so the integral equals $\\Gamma(5) = 4! = 24$.",
      "calculatorTip": "In $\\int_0^\\infty t^k e^{-t}\\,dt$, the value is simply $k! = \\Gamma(k + 1)$.",
      "trap": "Choice C ($120 = 5!$) forgets the $+1$ shift between $k=4$ and $n=5$; Choice A is $3!$; Choice B skips the factorial.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Gamma Function"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Gamma Function",
        "Improper Integral"
      ],
      "variantGroupId": "w2m3-adv-gam-03"
    },
    {
      "id": "w2m3-145",
      "number": 145,
      "subtopic": "Advanced Math: Vector Algebra",
      "category": "Computation",
      "twistType": "April 2026 Lead: Orthogonal Unit Vector",
      "sourceTag": "Wave 2 Adv — April 2026 Lead",
      "prompt": "Find a unit vector orthogonal to both $\\mathbf{u} = 9\\mathbf{i} + 9\\mathbf{j}$ and $\\mathbf{v} = 9\\mathbf{i} + 9\\mathbf{k}$.",
      "choices": [
        "$\\dfrac{\\mathbf{i} + \\mathbf{j} + \\mathbf{k}}{\\sqrt{3}}$",
        "$\\dfrac{\\mathbf{i} - \\mathbf{j} + \\mathbf{k}}{\\sqrt{3}}$",
        "$\\mathbf{i} - \\mathbf{j} - \\mathbf{k}$",
        "$\\dfrac{\\mathbf{i} - \\mathbf{j} - \\mathbf{k}}{\\sqrt{3}}$"
      ],
      "answerIndex": 3,
      "solution": "Factor out $9$: $\\mathbf{u} = 9(1, 1, 0)$ and $\\mathbf{v} = 9(1, 0, 1)$. Compute the cross product $(1, 1, 0) \\times (1, 0, 1) = (1, -1, -1)$. Dividing by its magnitude $\\sqrt{1^2 + (-1)^2 + (-1)^2} = \\sqrt{3}$ gives $\\frac{\\mathbf{i} - \\mathbf{j} - \\mathbf{k}}{\\sqrt{3}}$.",
      "calculatorTip": "Quick dot-product check: $(1, -1, -1)\\cdot(1, 1, 0) = 0$ and $(1, -1, -1)\\cdot(1, 0, 1) = 0$!",
      "trap": "Choice B fails orthogonality with $\\mathbf{v}$ ($1 + 0 + 1 = 2 \\ne 0$); Choice A fails both dot products; Choice C is not a unit vector (magnitude $\\sqrt{3}$).",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Vector Algebra"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Cross Product",
        "April 2026 Lead"
      ],
      "variantGroupId": "w2m3-adv-vec-01"
    },
    {
      "id": "w2m3-146",
      "number": 146,
      "subtopic": "Advanced Math: Vector Algebra",
      "category": "Computation",
      "twistType": "Scalar Projection of Vector",
      "sourceTag": "Wave 2 Adv — Vector Algebra",
      "prompt": "Find the **scalar projection** of $\\mathbf{a} = 4\\mathbf{i} - 2\\mathbf{j} + 4\\mathbf{k}$ onto $\\mathbf{b} = 3\\mathbf{i} + 4\\mathbf{k}$.",
      "choices": [
        "$28.00$",
        "$5.60$",
        "$4.67$",
        "$1.12$"
      ],
      "answerIndex": 1,
      "solution": "Scalar projection of $\\mathbf{a}$ onto $\\mathbf{b}$ is $\\text{comp}_{\\mathbf{b}}\\mathbf{a} = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|} = \\frac{4(3) + (-2)(0) + 4(4)}{\\sqrt{3^2 + 4^2}} = \\frac{28}{5} = 5.60$.",
      "calculatorTip": "Divide $\\mathbf{a}\\cdot\\mathbf{b}$ by $|\\mathbf{b}|$ (the vector you project ONTO), NOT $|\\mathbf{a}|$!",
      "trap": "Choice C ($28/6 = 4.67$) divides by $|\\mathbf{a}| = 6$; Choice A forgets to divide by $|\\mathbf{b}|$; Choice D divides by $|\\mathbf{b}|^2 = 25$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Vector Algebra"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Vector Projection",
        "Dot Product"
      ],
      "variantGroupId": "w2m3-adv-vec-02"
    },
    {
      "id": "w2m3-147",
      "number": 147,
      "subtopic": "Advanced Math: Vector Algebra",
      "category": "Computation",
      "twistType": "Scalar Triple Product Volume",
      "sourceTag": "Wave 2 Adv — Vector Algebra",
      "prompt": "Find the volume of the parallelepiped spanned by $\\mathbf{a} = \\mathbf{i} + 2\\mathbf{j}$, $\\mathbf{b} = \\mathbf{j} + 3\\mathbf{k}$, and $\\mathbf{c} = 2\\mathbf{i} + \\mathbf{k}$.",
      "choices": [
        "$11$",
        "$13$",
        "$26$",
        "$6.5$"
      ],
      "answerIndex": 1,
      "solution": "Compute the absolute value of the $3\\times 3$ determinant: $\\left|\\det\\begin{pmatrix}1 & 2 & 0 \\\\ 0 & 1 & 3 \\\\ 2 & 0 & 1\\end{pmatrix}\\right| = |1(1 - 0) - 2(0 - 6) + 0| = 1 + 12 = 13$.",
      "calculatorTip": "Use your calculator's `MATRIX` mode `Det(MatA)` to compute $|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|$ in seconds.",
      "trap": "Choice A ($11$) drops the minus sign on $-2(-6)$; Choice D ($6.5$) divides by $2$ (tetrahedron is $V/6$, not $V/2$); Choice C doubles the volume.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Vector Algebra"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Scalar Triple Product",
        "Determinant"
      ],
      "variantGroupId": "w2m3-adv-vec-03"
    },
    {
      "id": "w2m3-148",
      "number": 148,
      "subtopic": "Advanced Math: Complex Numbers",
      "category": "Computation",
      "twistType": "De Moivre High Power",
      "sourceTag": "Wave 2 Adv — Complex Numbers",
      "prompt": "Evaluate $(1 + j)^8$ using De Moivre's Theorem.",
      "choices": [
        "$16$",
        "$8$",
        "$16j$",
        "$-16$"
      ],
      "answerIndex": 0,
      "solution": "Convert $1 + j$ to polar form: $r = \\sqrt{1^2 + 1^2} = \\sqrt{2}$, $\\theta = 45^\\circ$. By De Moivre's theorem, $(1 + j)^8 = (\\sqrt{2})^8 \\angle(8 \\times 45^\\circ) = 2^4 \\angle 360^\\circ = 16$.",
      "calculatorTip": "Verify in `CMPLX` mode: `(1+i)^2 = 2i`, so `(2i)^4 = 16`!",
      "trap": "Choice D ($-16$) uses $(1+j)^4 = -4$ and forgets to square the sign; Choice C uses $270^\\circ$ or $90^\\circ$; Choice B uses $r^8 = 8$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Complex Numbers"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "De Moivre Theorem",
        "Complex Power"
      ],
      "variantGroupId": "w2m3-adv-cmp-01"
    },
    {
      "id": "w2m3-149",
      "number": 149,
      "subtopic": "Advanced Math: Complex Numbers",
      "category": "Computation",
      "twistType": "Principal Value of j^j",
      "sourceTag": "Wave 2 Adv — Complex Numbers",
      "prompt": "What is the **principal value** of $j^j$ (where $j = \\sqrt{-1}$)?",
      "choices": [
        "$-1$",
        "$e^{-\\pi/2} \\approx 0.208$",
        "$j$",
        "$e^{\\pi/2} \\approx 4.810$"
      ],
      "answerIndex": 1,
      "solution": "Write the base in principal exponential form: $j = e^{j\\pi/2}$. Raising to power $j$ gives $j^j = \\left(e^{j\\pi/2}\\right)^j = e^{j^2 \\pi/2} = e^{-\\pi/2} \\approx 0.208$ (a purely real number!).",
      "calculatorTip": "Convert $z^w = e^{w\\ln z}$ using $\\ln j = j\\pi/2$!",
      "trap": "Choice D ($e^{\\pi/2}$) uses $j^2 = +1$; Choices A and D guess imaginary or integer values.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Complex Numbers"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Complex Exponents",
        "Euler Formula"
      ],
      "variantGroupId": "w2m3-adv-cmp-02"
    },
    {
      "id": "w2m3-150",
      "number": 150,
      "subtopic": "Advanced Math: Infinite Series",
      "category": "Computation",
      "twistType": "Power Series Radius of Convergence",
      "sourceTag": "Wave 2 Adv — Infinite Series",
      "prompt": "Find the radius of convergence $R$ of the power series $\\displaystyle\\sum_{n=0}^{\\infty} \\dfrac{(x - 2)^n}{3^n}$.",
      "choices": [
        "$R = 3$",
        "$R = \\dfrac{1}{3}$",
        "$R = 1$",
        "$R = 2$"
      ],
      "answerIndex": 0,
      "solution": "This is a geometric series with common ratio $r = \\frac{x - 2}{3}$. It converges when $|r| < 1 \\iff |x - 2| < 3$, so the radius of convergence is $R = 3$.",
      "calculatorTip": "For $\\sum c_n (x - a)^n$, the Ratio Test gives $R = \\lim_{n\\to\\infty}|c_n / c_{n+1}|$.",
      "trap": "Choice C ignores $3^n$; Choice D reports the center $a = 2$; Choice B inverts $R$.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Infinite Series"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Power Series",
        "Radius of Convergence"
      ],
      "variantGroupId": "w2m3-adv-ser-01"
    },
    {
      "id": "w2m3-151",
      "number": 151,
      "subtopic": "Advanced Math: Infinite Series",
      "category": "Concept/Twist",
      "twistType": "Harmonic Series Divergence Trap",
      "sourceTag": "Wave 2 Adv — Infinite Series",
      "prompt": "Why does the harmonic series $\\displaystyle\\sum_{n=1}^{\\infty} \\dfrac{1}{n}$ **diverge**, even though $\\lim_{n\\to\\infty} \\dfrac{1}{n} = 0$?",
      "choices": [
        "$\\lim_{n\\to\\infty} a_n = 0$ is only a necessary condition, not sufficient; the $p$-series with $p = 1 \\le 1$ diverges (Integral Test $\\int_1^\\infty \\frac{dx}{x} = \\infty$)",
        "The ratio test gives $L = 2 > 1$",
        "The terms do not alternate in sign",
        "The partial sums oscillate between $1$ and $2$"
      ],
      "answerIndex": 0,
      "solution": "The $n$-th term test can ONLY prove divergence (when $\\lim a_n \\ne 0$), never convergence. By the $p$-series test ($\\sum 1/n^p$), convergence requires $p > 1$; for $p = 1$, $\\int_1^\\infty \\frac{dx}{x} = \\ln\\infty = \\infty$.",
      "calculatorTip": "$\\lim a_n = 0$ is necessary for convergence, NEVER sufficient!",
      "trap": "Choice C is false (non-alternating $\\sum 1/n^2$ converges!); Choice B is false (Ratio Test gives $L = 1$, inconclusive); Choice D is false.",
      "path": [
        "Mathematics",
        "Differential Equations, Advanced & Discrete Math",
        "Advanced Math",
        "Advanced Math: Infinite Series"
      ],
      "prcTopic": "D. Probability, Statistics & Advanced Math (Complex/Vector/Series)",
      "secondaryTags": [
        "Infinite Series",
        "Convergence Tests"
      ],
      "variantGroupId": "w2m3-adv-ser-02"
    }
  ]
});
